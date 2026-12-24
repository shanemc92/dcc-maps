"""Build every page from src/.

index.html is the menu. floor-1, 2, 3 and 5 to 11 are flat maps that share one small app. floor-4.html is the 3D Iron Tangle, bundled with three.js by esbuild.
Each page gets its script, styles, fonts, covers and favicon inlined.

    npm install
    python3 build.py
"""
import base64
import hashlib
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
IN_JS = os.path.join(ROOT, 'build', 'floor-4-in.js')
OUT_JS = os.path.join(ROOT, 'build', 'bundle.js')

# Mirrors _headers and .htaccess, minus frame-ancestors (ignored in a meta tag). SCRIPTS becomes the hash of each script
# in the page, so a browser runs those and nothing else. The header files cannot do that, because every page's scripts differ.
CSP = ("default-src 'none'; script-src SCRIPTS; style-src 'unsafe-inline'; "
       "font-src data:; img-src 'self' data:; manifest-src 'self'; worker-src 'self'; "
       "connect-src 'self'; base-uri 'none'; form-action 'none'")


def read(*parts, mode='r'):
    with open(os.path.join(ROOT, *parts), mode) as fh:
        return fh.read()


def b64(*parts):
    return base64.b64encode(read(*parts, mode='rb')).decode()


def bundle():
    esbuild = os.path.join(ROOT, 'node_modules', '.bin', 'esbuild')
    if not os.path.exists(esbuild):
        sys.exit('esbuild not found: run "npm install" first')
    os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
    # the shared markers go in front, as they do on the flat maps (imports can stand anywhere at the top level)
    with open(IN_JS, 'w', newline='\n') as fh:
        fh.write(read('src', 'kinds.js') + read('src', 'floor-4.js'))
    subprocess.run([esbuild, IN_JS, '--bundle', '--format=iife', '--minify',
                    '--legal-comments=eof', '--log-level=warning', '--outfile=' + OUT_JS], check=True)
    js = read('build', 'bundle.js')
    if '</script' in js.lower():
        sys.exit('bundle contains "</script", which would break the inline script tag')
    return js


def styles(*extra):
    css = (read('src', 'base.css')
           .replace('__FONT_BOWLBY__', b64('src', 'fonts', 'bowlby-one-latin-400-normal.woff2'))
           .replace('__FONT_OVERPASS_400__', b64('src', 'fonts', 'overpass-latin-400-normal.woff2'))
           .replace('__FONT_OVERPASS_700__', b64('src', 'fonts', 'overpass-latin-700-normal.woff2')))
    return css + ''.join(read('src', name) for name in extra)


def cover(book, title):
    """Small cover thumbnail as an inline image, or nothing if the file has been removed."""
    path = os.path.join('assets', 'covers', 'book-%d.webp' % book)
    if not os.path.exists(os.path.join(ROOT, path)):
        return ''
    return f'<img class="cover" src="data:image/webp;base64,{b64(path)}" alt="Cover of {title}">'


# Every book with a floor in it. The pages ask for a cover as __COVER_n__, the menu through its styles.
BOOKS = {1: 'Dungeon Crawler Carl', 2: "Carl's Doomsday Scenario", 3: "The Dungeon Anarchist's Cookbook",
         4: 'The Gate of the Feral Gods', 5: "The Butcher's Masquerade", 6: 'The Eye of the Bedlam Bride',
         7: 'This Inevitable Ruin', 8: 'A Parade of Horribles'}


def cover_styles():
    """The menu shows some covers twice, so there each one is a background and is only in the page once."""
    paths = {n: os.path.join('assets', 'covers', 'book-%d.webp' % n) for n in BOOKS}
    return ''.join(f'.b{n} .cover{{display:block;background-image:url(data:image/webp;base64,{b64(p)})}}' for n, p in paths.items() if os.path.exists(os.path.join(ROOT, p)))


def write_page(name, title, description, body, css, js=''):
    for n, book in BOOKS.items():
        if f'__COVER_{n}__' in body:
            body = body.replace(f'__COVER_{n}__', cover(n, book))
    if '</script' in js.lower():
        sys.exit(name + ': script contains "</script", which would break the inline script tag')
    script = f'<script>{js}</script>\n' if js else ''
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="{CSP}">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#000000">
<meta name="description" content="{description}">
<title>{title}</title>
<link rel="icon" href="data:image/png;base64,{b64('assets', 'favicon-64.png')}">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="assets/icon-192.png">
<style>{css}</style>
</head>
<body>
{body}
{script}<script>if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{{}});</script>
</body>
</html>
"""
    hashes = [base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() for s in re.findall(r'<script>(.*?)</script>', html, re.S)]
    html = html.replace('script-src SCRIPTS', 'script-src ' + ' '.join(f"'sha256-{h}'" for h in hashes), 1)
    with open(os.path.join(ROOT, name), 'w', newline='\n') as fh:
        fh.write(html)
    print('%s: %d bytes' % (name, len(html.encode())))


def flat_page(floor, book, name, description):
    """A flat map: the markers, the drawing helpers and src/floor-N.js (data) in front of src/flat-map.js (the app) and src/replay.js (its Play button), with its cover's colours on top."""
    body = (read('src', 'flat-map.html').replace('__COVER__', f'__COVER_{book}__').replace('__THE__', f'Floor {floor}')
            .replace('__NAME__', name).replace('__SUB__', f'Dungeon Crawler Carl book {book}'))
    js = "(function(){'use strict';\n" + ''.join(read('src', f) for f in ('kinds.js', 'draw.js', f'floor-{floor}.js', 'flat-map.js', 'replay.js')) + '})();'
    write_page(f'floor-{floor}.html', f'{name} - floor {floor} map', description, body,
               styles('flat-map.css', f'floor-{floor}.css'), js)


def main():
    write_page('index.html', 'Dungeon Crawler Carl floor maps',
               'Spoiler-gated maps for the floors of the World Dungeon in Dungeon Crawler Carl.',
               read('src', 'menu.html'), styles('menu.css') + cover_styles())
    flat_page(1, 1, 'The Maze',
              'Spoiler-gated map of floor 1 of the World Dungeon, from Dungeon Crawler Carl book 1.')
    flat_page(2, 1, 'The Second Floor',
              'Spoiler-gated map of floor 2 of the World Dungeon, from Dungeon Crawler Carl book 1.')
    flat_page(3, 2, 'The Over City',
              'Spoiler-gated map of the Over City, floor 3 of the World Dungeon, from Dungeon Crawler Carl book 2.')
    flat_page(5, 4, 'The Bubbles',
              'Spoiler-gated map of bubble 543, floor 5 of the World Dungeon, from Dungeon Crawler Carl book 4.')
    flat_page(6, 5, 'The Hunting Grounds',
              'Spoiler-gated map of the Hunting Grounds, floor 6 of the World Dungeon, from Dungeon Crawler Carl book 5.')
    flat_page(7, 5, 'The Great Race',
              'Spoiler-gated map of the Great Race, floor 7 of the World Dungeon, from the epilogue of Dungeon Crawler Carl book 5.')
    flat_page(8, 6, 'The Ghosts of Earth',
              'Spoiler-gated map of the Ghosts of Earth, floor 8 of the World Dungeon, from Dungeon Crawler Carl book 6.')
    flat_page(9, 7, 'Faction Wars',
              'Spoiler-gated map of Faction Wars, floor 9 of the World Dungeon, from Dungeon Crawler Carl book 7.')
    flat_page(10, 8, "Don't Come in Last",
              'Spoiler-gated map of floor 10 of the World Dungeon, the seven races, from Dungeon Crawler Carl book 8.')
    flat_page(11, 8, 'A Parade of Horribles',
              'Spoiler-gated map of floor 11 of the World Dungeon, the parade and the arena, from Dungeon Crawler Carl book 8.')
    write_page('floor-4.html', 'The Iron Tangle - floor 4 map',
               'Spoiler-gated 3D map of the Iron Tangle, floor 4 of Dungeon Crawler Carl book 3.',
               read('src', 'floor-4.html'), styles(), bundle())


if __name__ == '__main__':
    main()
