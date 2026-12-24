"""Build index.html (floor 4), floor-1.html and menu.html from src/.

Bundles src/main.js (with three.js) using esbuild for index.html. The other two
pages are plain scripts. Each page gets its script, styles, fonts and favicon
inlined, so every one is self-contained.

    npm install
    python3 build.py
"""
import base64
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
OUT_JS = os.path.join(ROOT, 'build', 'bundle.js')

# Mirrors _headers and .htaccess, minus frame-ancestors (ignored in a meta tag).
CSP = ("default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; "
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
    subprocess.run([esbuild, os.path.join(SRC, 'main.js'), '--bundle', '--format=iife', '--minify',
                    '--legal-comments=eof', '--log-level=warning', '--outfile=' + OUT_JS], check=True)
    js = read('build', 'bundle.js')
    if '</script' in js.lower():
        sys.exit('bundle contains "</script", which would break the inline script tag')
    return js


def styles(*extra):
    css = (read('src', 'style.css')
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


def write_page(name, title, description, body, css, js=''):
    body = (body.replace('__COVER_1__', cover(1, 'Dungeon Crawler Carl'))
            .replace('__COVER_3__', cover(3, "The Dungeon Anarchist's Cookbook")))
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
    with open(os.path.join(ROOT, name), 'w', newline='\n') as fh:
        fh.write(html)
    print('%s: %d bytes' % (name, len(html.encode())))


def main():
    write_page('index.html', 'Iron Tangle 3D Map',
               'Spoiler-gated 3D map of the Iron Tangle, floor 4 of Dungeon Crawler Carl book 3.',
               read('src', 'body.html'), styles(), bundle())
    write_page('floor-1.html', 'Floor 1 Map - Dungeon Crawler Carl',
               'Spoiler-gated map of floor 1 of the World Dungeon, from Dungeon Crawler Carl book 1.',
               read('src', 'floor-1.html'), styles('floor-1.css'), read('src', 'floor-1.js'))
    write_page('menu.html', 'Dungeon Crawler Carl floor maps',
               'Menu of spoiler-gated maps for the floors of the World Dungeon in Dungeon Crawler Carl.',
               read('src', 'menu.html'), styles('menu.css'))


if __name__ == '__main__':
    main()
