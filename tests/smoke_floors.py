"""Smoke test for floor-1.html and menu.html.

Steps floor 1 through every chapter and every place on it, and fails on a script error, on any chapter
tag later than the slider, or on a place that shows before its chapter. Then follows the menu links.

    python3 tests/smoke_floors.py     # set CHROME=/path/to/chrome to use a system browser
"""
import asyncio
import os
import pathlib
import re
import sys

from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent


async def main():
    problems = []
    async with async_playwright() as p:
        opts = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {}
        browser = await p.chromium.launch(**opts)
        page = await browser.new_page(viewport={'width': 1280, 'height': 800})
        page.on('pageerror', lambda e: problems.append('script error: %s' % e))
        await page.goto((ROOT / 'floor-1.html').as_uri())
        cards = 0
        for ch in range(1, 28):
            await page.fill('#ch', str(ch))

            async def check(where):
                for n in re.findall(r'\b[Cc]h ?(\d+)', await page.inner_text('#pane')):
                    if int(n) > ch:
                        problems.append('ch%d %s shows Ch %s' % (ch, where, n))
            for tab in ('story', 'rules', 'places'):
                await page.click('#t-' + tab)
                await check(tab)
            for ident in await page.locator('#pane [data-id]').evaluate_all('es=>es.map(e=>e.dataset.id)'):
                await page.click('#t-places')
                await page.click('#pane [data-id="%s"]' % ident)
                await check(ident)
                cards += 1
        await page.goto((ROOT / 'menu.html').as_uri())
        for name in ('floor-1.html', 'index.html'):
            await page.click('a[href="%s"]' % name)
            if not page.url.endswith(name):
                problems.append('menu link to %s is broken' % name)
            await page.click('a[href="menu.html"]')
        await browser.close()
    print('cards opened: %d' % cards)
    for line in problems:
        print('FAIL ' + line)
    if problems:
        sys.exit(1)
    print('OK')


if __name__ == '__main__':
    asyncio.run(main())
