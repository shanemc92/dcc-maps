"""Smoke test for the flat maps (floors 1, 2, 3 and 5 to 11) and the menu.

Steps each map through every chapter and every place on it, and fails on a script error, on any chapter
tag later than the slider, or on a place that shows before its chapter. Taps the map and its buttons at every
chapter too, and plays the replay from start to end. Then follows the menu links.

    python3 tests/smoke_flat.py     # set CHROME=/path/to/chrome to use a system browser
"""
import asyncio
import os
import pathlib
import re
import sys

from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent

FLOORS = (('floor-1.html', 1, 27),
          ('floor-2.html', 28, 47),
          ('floor-3.html', 1, 26),
          ('floor-5.html', 1, 34),
          ('floor-6.html', 1, 75),
          ('floor-7.html', 1, 9),
          ('floor-8.html', 1, 73),
          ('floor-9.html', 1, 88),
          ('floor-10.html', 1, 87),
          ('floor-11.html', 88, 99))

READ = '''() => {
  const pane = document.getElementById('pane'), tab = t => document.getElementById('t-' + t).click(), out = [];
  const tags = () => [...pane.querySelectorAll('[data-c]')].map(e => +e.dataset.c);
  for (const t of ['story', 'rules', 'places']) { tab(t); out.push([t, pane.innerText, tags()]); }
  for (const id of [...pane.querySelectorAll('[data-id]')].map(e => e.dataset.id)) {
    tab('places'); pane.querySelector(`[data-id="${id}"]`).click(); out.push([id, pane.innerText, tags()]);
  }
  return out;
}'''


# tap every marker on screen and press every button on the map
TAP = '''() => {
  const svg = document.getElementById('map'); let n = 0;
  for (const b of document.querySelectorAll('.tools button, .mapbtns button')) if (!b.hidden && b.id !== 'bPlay') b.click(); // PLAY tests that one
  for (const m of document.querySelectorAll('.mk[data-id] .hit')) {
    const b = m.getBoundingClientRect(), o = { clientX: b.left + b.width / 2, clientY: b.top + b.height / 2, bubbles: true, pointerId: 1, pointerType: 'mouse' };
    if (!b.width || !svg.contains(document.elementFromPoint(o.clientX, o.clientY))) continue;
    svg.dispatchEvent(new PointerEvent('pointerdown', o)); svg.dispatchEvent(new PointerEvent('pointerup', o)); n++;
  }
  const ok = !n || document.getElementById('t-info').getAttribute('aria-selected') === 'true';
  document.getElementById('bReset').click(); return ok;
}'''


# a clock the test turns by hand, so that a replay of five minutes takes a second or two
CLOCK = '''(() => {
  let now = 1000, id = 0; const wait = new Map();
  performance.now = () => now; window.requestAnimationFrame = f => { wait.set(++id, f); return id; }; window.cancelAnimationFrame = i => wait.delete(i);
  window.frame = ms => { now += ms; const l = [...wait.values()]; wait.clear(); l.forEach(f => f(now)); };
})()'''
# play it all: it must stop by itself, show nothing past the slider, keep Carl on screen and put everything back when it closes
PLAY = '''past => {
  const $ = id => document.getElementById(id), bad = new Set(), max = +$('ch').value, seen = new Set(); let lost = 0, n = 0;
  const saved = JSON.stringify(localStorage), at = $('cho').textContent; $('bPlay').click(); if (past) $('ppast').click();
  while ($('pplay').textContent === 'Pause' && n++ < 60000) {
    window.frame(50); const step = $('pch').textContent;
    if (!seen.has(step)) { seen.add(step); if (!past) for (const e of document.querySelectorAll('#pane [data-c]')) if (+e.dataset.c > max) bad.add('shows ' + e.textContent); }
    const me = [...document.querySelectorAll('.mk.me')].filter(g => g.style.display !== 'none').map(g => g.getAttribute('transform').match(/-?[\\d.]+/g).map(Number));
    const map = $('map').getBoundingClientRect(), low = Math.min(map.height, $('playbar').getBoundingClientRect().top - map.top);
    lost = !me.length || me.some(([x, y]) => x >= 0 && y >= 0 && x <= map.width && y <= low) ? 0 : lost + 1; if (lost > 14) bad.add('Carl is off the screen at ' + step);
    if ($('cho').textContent !== at) bad.add('the slider moved');
  }
  const [i, all] = $('pstep').textContent.split(' / '); if (i !== all || seen.size !== +all) bad.add('stopped at ' + $('pstep').textContent);
  $('pclose').click(); if ($('cho').textContent !== at || JSON.stringify(localStorage) !== saved) bad.add('the chapter was not put back');
  return [seen.size, [...bad]];
}'''


async def main():
    problems = []
    async with async_playwright() as p:
        opts = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {}
        browser = await p.chromium.launch(**opts)
        page = await browser.new_page(viewport={'width': 1280, 'height': 800}, reduced_motion='reduce')
        page.on('pageerror', lambda e: problems.append('script error: %s' % e))
        cards = 0
        for name, first, chapters in FLOORS:
            await page.goto((ROOT / name).as_uri())
            for ch in range(first, chapters + 1):
                await page.fill('#ch', str(ch))
                if not await page.evaluate(TAP):
                    problems.append('%s ch%d a tap on the map opened nothing' % (name, ch))
                # every tab, then every card listed under Places, read in one go because floor 6 has thousands of them
                for where, text, tags in await page.evaluate(READ):
                    if where not in ('story', 'rules', 'places'):
                        cards += 1
                    # floor 7 steps through the epilogue instead of chapters, so there only the tags count
                    named = [] if name == 'floor-7.html' else re.findall(r'\b[Cc]h ?(\d+)', text)
                    for n in tags + named:
                        if int(n) > ch:
                            problems.append('%s ch%d %s shows Ch %s' % (name, ch, where, n))
        # the replay, on a wide screen and on a phone, up to a chapter in the middle and then past it
        plays = 0
        for size in ({'width': 1280, 'height': 800}, {'width': 390, 'height': 780}):
            for name, first, chapters in FLOORS:
                p2 = await browser.new_page(viewport=size)
                p2.on('pageerror', lambda e: problems.append('script error in the replay: %s' % e))
                await p2.add_init_script(CLOCK)
                await p2.goto((ROOT / name).as_uri())
                await p2.fill('#ch', str((first + chapters) // 2))
                for past in (False, True):
                    steps, bad = await p2.evaluate(PLAY, past)
                    plays += steps
                    problems += ['%s replay at %d wide: %s' % (name, size['width'], b) for b in bad]
                await p2.close()
        await page.goto((ROOT / 'index.html').as_uri())
        for name in ('floor-1.html', 'floor-2.html', 'floor-3.html', 'floor-4.html', 'floor-5.html', 'floor-6.html', 'floor-7.html', 'floor-8.html', 'floor-9.html', 'floor-10.html', 'floor-11.html'):
            await page.click('a[href="%s"]' % name)
            if not page.url.endswith(name):
                problems.append('menu link to %s is broken' % name)
            await page.click('a[href="index.html"]')
        await browser.close()
    print('cards opened: %d, replay steps: %d' % (cards, plays))
    for line in problems:
        print('FAIL ' + line)
    if problems:
        sys.exit(1)
    print('OK')


if __name__ == '__main__':
    asyncio.run(main())
