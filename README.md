# dcc-maps

Spoiler-gated maps of the dungeon floors in *Dungeon Crawler Carl* by Matt Dinniman. Pick a floor, set the chapter you have read up to, and the map shows only what the book has revealed by then. Each map is one HTML file that works offline, and nothing leaves your browser.

An unofficial fan project. See [Disclaimer](#disclaimer).

![The floor menu, with the cover of each book](docs/menu.jpg)

**Use it:** https://shanemc92.github.io/dcc-maps/

| Page | Floor | Book | Kind |
|---|---|---|---|
| `index.html` | Menu | | |
| `floor-1.html` | 1, the maze | 1, *Dungeon Crawler Carl*, chapters 1 to 27 | Flat map |
| `floor-2.html` | 2 | 1, *Dungeon Crawler Carl*, chapters 28 to 47 | Flat map |
| `floor-3.html` | 3, the Over City | 2, *Carl's Doomsday Scenario* | Flat map |
| `floor-4.html` | 4, the Iron Tangle | 3, *The Dungeon Anarchist's Cookbook* | 3D map ([details](docs/floor-4.md)) |
| `floor-5.html` | 5, the Bubbles | 4, *The Gate of the Feral Gods* | Flat map, from above and from the side |
| `floor-6.html` | 6, the Hunting Grounds | 5, *The Butcher's Masquerade* | Flat map, and the castle floor by floor |
| `floor-7.html` | 7, the Great Race | 5, *The Butcher's Masquerade*, epilogue | Flat map, from the side and from above |
| `floor-8.html` | 8, the Ghosts of Earth | 6, *The Eye of the Bedlam Bride* | Flat map on the real coastline |
| `floor-9.html` | 9, Faction Wars | 7, *This Inevitable Ruin* | Flat map, with the city, the base and the trenches to scale |
| `floor-10.html` | 10, Don't Come in Last | 8, *A Parade of Horribles*, chapters 1 to 87 | Flat map, one panel for each race |
| `floor-11.html` | 11, A Parade of Horribles | 8, *A Parade of Horribles*, chapter 88 to the end | Flat map, with the 3 km road and the arena to one scale |

> **Spoilers.** Every map opens at the first chapter of its floor and never shows anything past the chapter you pick. The screenshots stop at chapter 8, or chapter 15 for floor 6, 14 for floor 10 and 91 for floor 11.

## The flat maps

![The floor 3 map at chapter 8](docs/floor-3.jpg)

- **Chapter slider.** Every place, note and rule is tagged with the chapter that first reveals it. Your chapter is remembered for each floor.
- **Play.** Plays the story back chapter by chapter: Carl walks his route while the map changes round him, with a line of story for each step. It stops at your chapter unless you tick Past my chapter, and your place on the slider is left alone.
- **Tabs.** Story lists what has happened and where. Info is the card for whatever you tapped. Places lists everything on the map. Rules explains how the floor works, and checks the book's own distances and timings against each other.
- **How sure each position is.** Every card says whether the book states where a place is, whether it was worked out from directions and distances, or whether it is a guess. Guesses are marked with a **?**.
- **Room plans.** Cards for the main rooms and buildings include a sketch plan, with anything guessed said in the caption.
- **Parts, not a whole world.** These floors are huge, and the books show small parts of them. Floors 1 and 3 each draw two areas and shorten the road between them. Floor 2 is one small group of quadrants. Floor 5 draws one bubble to scale, and later the few around it. Floor 6 is the one whole world, drawn in kilometres. Floor 7 lasts a few minutes at the end of book 5, so its slider steps through the clues and the epilogue instead of chapters. Floor 8 is set on Earth, so it uses the real coast of Cuba and Florida, to scale in kilometres. Floor 9 is drawn in miles from the map printed in book 7, and the slices change color as they change hands. Floor 10 is seven races and a town, and the book never puts them on one map, so each race has a panel of its own around the town, at its own scale. The factory and the apartment building are drawn from the side. Floor 11 is one long road and an arena, and the book gives a size for both, so they share a scale. The order of the floats and the resort inside the centipede have panels of their own.

![The floor 5 map at chapter 8, seen from the side](docs/floor-5.jpg)

![The floor 6 map at chapter 15](docs/floor-6.jpg)

![The floor 8 map at chapter 7](docs/floor-8.jpg)

![The floor 9 map at chapter 1](docs/floor-9.jpg)

![The floor 10 map at chapter 14, in Hungry Eyes](docs/floor-10.jpg)

![The floor 11 map at chapter 91, at the start of the parade](docs/floor-11.jpg)

## How accurate is it?

The data comes from a close read of the books. Facts are paraphrased and tagged by the chapter they first appear in. Four books print a diagram: the bubble in book 4, which the floor 5 map is measured from, the seven castle floors in book 5, one floor of the Desperado Club in book 6, and the starting positions in book 7, which the floor 9 map is measured from. On floor 8, places the book names and that really exist sit at their real coordinates. Treat the rest as schematics. Street patterns, maze lines and the turns in a route are decoration. If you spot a mistake, open an issue with the floor and chapter.

## Where the data goes

Nowhere. Your chapters and settings stay in this browser's `localStorage`, under keys starting `tangle-` for floor 4 and `floor1-ch`, `floor2-ch`, `floor3-ch`, `floor5-ch`, `floor6-ch`, `floor7-ch`, `floor8-ch`, `floor9-ch`, `floor10-ch` and `floor11-ch` for the others. There are no external scripts, fonts or analytics, and the Content Security Policy blocks every request except to the page's own site, which the service worker needs. It also lists the hash of each script in the page, so the browser runs those and nothing else.

Served over HTTPS, the site installs as an app and opens offline.

## Build from source

The pages in the root are build outputs, so edit `src/` and rebuild:

```sh
npm install        # esbuild and three.js, for floor 4
python3 build.py
```

| Path | What it is |
|---|---|
| `src/floor-1.js`, `-2`, `-3`, `-5` to `-11` | The data for each flat map. Every fact is a `[chapter, text]` pair, and the chapter is what gates it. |
| `src/flat-map.js`, `.html`, `.css` | The app those ten share. |
| `src/replay.js` | Their Play button. |
| `src/floor-1.css`, `-2`, `-3`, `-5` to `-11` | Colours for each floor, taken from the book's cover. |
| `src/kinds.js` | The markers and what they mean, for every map. |
| `src/draw.js` | Drawing helpers the flat maps' data files share. |
| `src/floor-4.js`, `src/floor-4.html` | The Iron Tangle: data, app and markup. |
| `src/base.css`, `src/fonts/` | Styles and fonts every page uses. |
| `src/menu.html`, `src/menu.css` | The menu. |
| `assets/` | Icons and small book covers. |
| `manifest.webmanifest`, `sw.js` | Install and offline support. |

To add a flat map, write `src/floor-N.js` and `src/floor-N.css`, then add a line to `build.py`, `sw.js`, `src/menu.html` and `tests/smoke_flat.py`.

### Test

```sh
pip install playwright && playwright install chromium
python3 tests/smoke_flat.py       # floors 1, 2, 3 and 5 to 11, and the menu
python3 tests/smoke_floor_4.py    # floor 4
```

Both step through every chapter, tap the maps, play the routes to the end, and fail on a script error or on anything shown before its chapter.

The CI workflow runs the shared static checks: a gitleaks scan, no off-origin scripts or stylesheets, and a CSP meta tag in `index.html`.

## Deployment

Copy the HTML files, `manifest.webmanifest`, `sw.js` and `assets/` to any static host. `_headers` (Netlify, Cloudflare Pages) and `.htaccess` (Apache) send the same CSP as the meta tag in each page, plus `frame-ancestors` and the usual hardening headers. The one difference is that the script hashes are only in the meta tag, because they differ per page. If you change the policy, change it in `build.py` and both files, or the stricter one wins. For GitHub Pages, serve the `main` branch from the root (`.nojekyll` is included).

## Disclaimer

This is an unofficial fan project. It is not affiliated with or endorsed by Matt Dinniman, his publishers, or anyone involved with Dungeon Crawler Carl. The world, names and story belong to their owners. The map paraphrases facts so readers can follow along, and reproduces no text from the books. Small cover pictures identify which book each map follows. If you hold rights and want something changed or removed, open an issue.

## Licence

The code is MIT. See [LICENSE](LICENSE). The licence covers this project's code only, not the book's names, story or cover art. The small cover pictures in `assets/covers/` belong to the publisher and are there to show which book each map is from. Delete them and rebuild, and the pages work without them.

The pages include the Bowlby One and Overpass fonts (SIL Open Font License 1.1), floor 4 includes three.js (MIT), and floor 8 includes coastline data from Natural Earth (public domain). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
