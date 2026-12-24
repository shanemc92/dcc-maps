"""Smoke test for floor-4.html.

Loads the page in headless Chromium and checks that:
  - it loads without script errors,
  - no tab, card, label or key entry ever cites a later chapter, or uses a name before the chapter that introduces it (spoiler gate),
  - every walkthrough route plays to the end without errors,
  - while a route plays, the lines it is not riding fade out, and they come back when it closes.

    pip install playwright && playwright install chromium
    python3 tests/smoke_floor_4.py            # set CHROME=/path/to/chrome to use a system browser
"""
import asyncio
import os
import pathlib
import re
import sys

from playwright.async_api import async_playwright

PAGE = (pathlib.Path(__file__).resolve().parent.parent / 'floor-4.html').as_uri()
TABS = ['story', 'info', 'places', 'rules', 'people', 'view']
# names the book holds back, with the chapter they first appear in
NAMES = {'Krakaren': 10, 'Kravyad': 11, 'Abyss': 11, 'Dismember': 12, 'Trainyard': 14, 'Widget': 17, 'mimic': 17, 'Employee line': 17, 'Tizquick': 21, 'Vermillion': 21, 'Mindaro': 26, 'Zomp': 26}
TAGS = "()=>[...document.querySelectorAll('#pane b,#pane .chp,#pane h3')].map(e=>e.textContent)"
# Faded lines show up in the DOM as an inline opacity on their label (a clear label has none)
_OP = "const op=n=>{const e=[...document.querySelectorAll('#labels .lbl.line')].find(x=>x.dataset.full===n);return e?e.style.opacity:null;};"
RIDING = "()=>{" + _OP + "return op('Yellow')===''&&op('Red')!==null&&op('Red')!==''&&parseFloat(op('Red'))<.3;}"
# at one chapter: open every card from the Places tab (both lists), and collect the text of all of it, the key and the map labels
SWEEP = """()=>{const out=[],pane=document.getElementById('pane'),tab=t=>document.getElementById('t-'+t).click(),text=()=>pane.innerHTML.replace(/<[^>]+>/g,' ');let n=0;
 document.getElementById('keyp').hidden&&document.getElementById('bKey').click();out.push(['key',document.getElementById('keyp').innerText]);document.getElementById('bKey').click();
 out.push(['labels',[...document.querySelectorAll('#labels .lbl')].filter(e=>e.style.display!=='none').map(e=>e.dataset.full||e.textContent).join(' | ')]);
 for(const t of ['story','places','rules','people','view']){tab(t);out.push([t,text()]);}
 for(const l of ['0','1']){tab('places');pane.querySelector('[data-pl="'+l+'"]').click();const ids=[...pane.querySelectorAll(l==='0'?'.prow':'.nm')].map(b=>b.dataset.f);
  for(const id of ids){tab('places');pane.querySelector('[data-f="'+id+'"]').click();out.push([id,text()]);n++;}}
 pane.querySelector('[data-clear]').click();tab('places');pane.querySelector('[data-pl="0"]').click();return [n,out];}"""
ALL_CLEAR = "()=>[...document.querySelectorAll('#labels .lbl.line')].every(e=>e.style.opacity==='')"


async def main():
    problems = []
    async with async_playwright() as p:
        opts = {'args': ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']}
        if os.environ.get('CHROME'):
            opts['executable_path'] = os.environ['CHROME']
        browser = await p.chromium.launch(**opts)
        page = await browser.new_page(viewport={'width': 1280, 'height': 800})
        page.on('pageerror', lambda e: problems.append('script error: %s' % e))
        await page.goto(PAGE)
        await page.wait_for_selector('#load', state='detached', timeout=20000)

        for ch in range(1, 36):
            await page.fill('#ch', str(ch))
            await page.dispatch_event('#ch', 'input')
            for tab in TABS:
                await page.click('#t-' + tab)
                for text in await page.evaluate(TAGS):
                    for n in re.findall(r'\bCh (\d+)\b', text):
                        if int(n) > ch:
                            problems.append('ch%d %s tab shows Ch %s' % (ch, tab, n))

        # every card and list at every chapter
        cards = 0
        for ch in range(1, 36):
            await page.fill('#ch', str(ch))
            await page.dispatch_event('#ch', 'input')
            n, texts = await page.evaluate(SWEEP)
            cards += n
            for where, text in texts:
                for a, b in re.findall(r'\b[Cc]h ?(\d+)(?:-(\d+))?\b', text):
                    if max(int(a), int(b or 0)) > ch:
                        problems.append('ch%d %s cites ch %s' % (ch, where, b or a))
                for name, first in NAMES.items():
                    if ch < first and name.lower() in text.lower():
                        problems.append('ch%d %s says "%s" too early' % (ch, where, name))

        await page.click('#bPlay')
        await page.click('#ppast')
        modes = await page.locator('#pcrew option').evaluate_all('os=>os.map(o=>o.value)')
        for mode in modes:
            await page.select_option('#pcrew', mode)
            if await page.inner_text('#pplay') == 'Pause':
                await page.click('#pplay')
            total = int((await page.inner_text('#pstep')).split('/')[1])
            for _ in range(total - 1):
                await page.click('#pnext')
            if not (await page.inner_text('#pstep')).startswith('%d /' % total):
                problems.append('walkthrough %s did not reach the end' % mode)
        # Carl's third stop rides Yellow: Red's label must fade out, Yellow's stay clear, and closing restores both
        await page.select_option('#pcrew', 'carl')
        for _ in range(2):
            await page.click('#pnext')
        try:
            await page.wait_for_function(RIDING, timeout=20000)
        except Exception:
            problems.append('route play did not fade the lines it is not riding')
        await page.click('#pclose')
        try:
            await page.wait_for_function(ALL_CLEAR, timeout=20000)
        except Exception:
            problems.append('closing the walkthrough left lines faded')

        # station-number cheat sheet: every entry lights up, and the key and side view open without errors
        await page.click('#t-rules')
        nums = await page.locator('[data-num]').evaluate_all('es=>es.map(e=>e.dataset.num)')
        for k in nums:
            await page.click('[data-num="%s"]' % k)
            if not await page.locator('[data-num="%s"].on' % k).count():
                problems.append('station number %s did not highlight' % k)
        await page.click('[data-numclear]')
        await page.click('#bKey')
        if await page.locator('#keyp li').count() < 10:
            problems.append('the key is missing symbols at the last chapter')
        await page.click('#keyx')
        await page.click('#bSide')

        # the hand-drawn layout loads cleanly, and Reset brings back the default swirl
        # the ch30 underside layer must not show its toggle before ch30
        for ch, want in ((29, False), (30, True)):
            await page.fill('#ch', str(ch))
            await page.dispatch_event('#ch', 'input')
            await page.click('#t-view')
            if bool(await page.locator('[data-v="under"]').count()) != want:
                problems.append('ch%d: underside toggle %s' % (ch, 'missing' if want else 'shown too early'))
        await page.evaluate("()=>localStorage.setItem('tangle-layout','hand')")
        await page.reload()
        await page.wait_for_selector('#load', state='detached', timeout=20000)
        await page.click('#t-view')
        if not await page.locator('[data-layout="hand"][aria-pressed="true"]').count():
            problems.append('the hand-drawn layout did not load')
        await page.click('#bReset')
        await page.wait_for_selector('#load', state='detached', timeout=20000)
        if await page.evaluate("()=>localStorage.getItem('tangle-layout')") != 'swirl':
            problems.append('Reset did not bring back the swirl layout')
        await browser.close()

    print('cards opened: %d' % cards)
    print('walkthrough routes checked: %s' % ', '.join(modes))
    for line in problems:
        print('FAIL ' + line)
    if problems:
        sys.exit(1)
    print('OK')


if __name__ == '__main__':
    asyncio.run(main())
