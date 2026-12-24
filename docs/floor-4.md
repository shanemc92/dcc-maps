# Floor 4: the Iron Tangle

How the 3D map in `floor-4.html` works. See the [README](../README.md) for the rest.

## What it does

- **Chapter slider.** Every line, station, note and crew position is tagged with the chapter that first reveals it, from chapter 1 to the epilogue. Move the slider, or use - and +, and the map and every tab update together. Notes from later chapters show only as a count ("3 more notes unlock in later chapters"). Your chapter is remembered.
- **A 3D map you can read.** Lines spiral in towards the Abyss at the centre, starting at station 11 on the outside and counting inwards, with dots for every fifth station, rings for the stairwell stations, and a marker and a label for every place the book goes to. Every line has a soft neon glow, thinned out towards the centre where they crowd together. Drag to spin, pinch or scroll to zoom, and tap a line, station, yard or crew pin to open its card. **Top** looks straight down, **Side** looks across the map from low down so you can see the lines drop towards the pit, **Carl** centres on the party and **Reset** puts everything back to the defaults.
- **The same markers as the other floors.** A green tick is a safe room, a white square with an arrow is a stairwell, a pink diamond is a boss, a pink dot is a station with monsters, a purple badge is a club and a teal block is a trainyard. A marker can change as the book explains the place: 131 is a safe room until chapter 8 and a club after it. `src/kinds.js` holds the set for every map.
- **New this chapter.** Step forward a chapter and anything new glows on the map for a few seconds, gets a **New** tag in every tab, and is listed at the top of the Story tab so you can tap straight to it.
- **Play the routes.** **Play** animates a crew's journey stop by stop, with a caption for each step. Pick one crew or **Everyone at once**, change the speed, follow the pin with the camera, and step back or forward. It stops at your chapter unless you tick **Past my chapter**. If a group splits up, its members show as separate pins until they meet again. The lines the crew is riding stay bright while every other line fades back, so the route is easy to follow; the path so far is a bold dashed trail, and a ring marks the pin. The play bar has a **Trail** switch for that trail (it is the same as **Crew trails** in the **View** tab). Selecting a line fades the rest the same way, and the fading can be switched off in the **View** tab.
- **Two map styles.** **Swirl**, the default, winds every line in from the yards on the rim to the pit, each at its own rate and some the other way round, so the Tangle reads like Carl's spirograph gone untidy ("a chaotic mess", ch30), while still crossing at the book's transfers and keeping the shapes the book gives particular lines. From chapter 30 the five named trains form the Syndicate logo, a chain of overlapping rings of different sizes (Mordecai's map). **Hand-drawn** draws each line on its own. Switch between them in the **View** tab.
- **Unnamed yards, assumed.** The book names yards A, B, C, D, E, F, H, M and Q. At the Epilogue the other eight (G, I to L, N to P) are filled in, drawn fainter and marked with a "?" and "assumed", because Carl sees the yards evenly spaced round the rim (ch25).
- **Two scales.** **Schematic** spaces stations evenly so you can read it. **Scaled distance** spaces them by the travel times and distances the book gives, on a log scale, with rings at 10, 100, 1,000 and 10,000 km. The Rules tab explains where the book's numbers do not add up.
- **Crews stand out.** Crew pins sit on top of the map with a dark halo and a white rim, keep a readable size when you zoom out, and any station label that would cover one fades back. Yellow is kept for Carl's party, so the map's own markers are neutral.
- **Station numbers.** The Rules tab has a cheat sheet of what each number means on every colored line: 10, 11, the stairwells, the primes, numbers ending in 0 or 5, 60, 75 and 433 to 436. Each one appears once the book has explained it, and tapping it rings every matching station on the map.
- **Zoom.** The **-** and **+** buttons do the same as pinch or scroll.
- **Key.** The **Key** button in the corner of the map opens a legend for the symbols, adding each one as the book introduces it.
- **Honest about guesses.** The book gives station numbers, transfers and some distances, but no map. Every card says how its position was found, in the same three grades as the other floors. Anything placed without the book saying where also gets a **?** on its label and a dashed outline. The View tab can hide all of them.
- **Your notes.** Add a note to any station, line or crew from its card. Notes show as yellow tags on the map and as a list in the Story tab, with **Copy all notes** to get them out.
- **Labels.** The **Labels** button cycles through all labels, main places only, station numbers only, crews only, and none.

## The tabs

The first four are the same as on every other floor. People and View are extra.

| Tab | What is in it |
|---|---|
| Story | What is new this chapter, where every crew is, and everything the map has revealed so far, newest first. Tap an entry to fly to it. |
| Info | The card for whatever you tapped: what it is, when it first appears, the train type for a line, every fact so far, any guess flagged, and your note. |
| Places | Every place known so far, sorted by marker, with a search box. The **Lines** switch shows every colored line and named train with its train type: tap to select, or untick to hide. |
| Rules | How the Tangle works as learned so far, the station-number cheat sheet, and a check that flags where the book pays something off, never explains it, or contradicts itself. |
| People | Who is who, with the chapter they first appear, their role, notes on what they do and say, and a button to show them on the map. |
| View | Swirl or hand-drawn map style, 3D or flat, schematic or scaled, which layers and crews to show, fading other lines when one is selected or a route is playing, and a slow auto-spin. |

![Playing the party's route at chapter 5: the Yellow line they are riding stays bright and the other lines fade back, with the walkthrough bar over the map](walkthrough.jpg)

## On a phone

<img src="phone.jpg" alt="The map on a phone at chapter 8, with the Story tab below" width="300" align="right">

The panel moves below the map, and the walkthrough bar sits between the two so it never covers the map. Buttons are sized for fingers.

Served over HTTPS, the page installs as an app: Chrome, Edge and Android offer to install it, and on iPhone and iPad use Share, then Add to Home Screen. A small network-first service worker keeps a copy, so the installed app opens offline. When you are online it always loads the newest version.

<br clear="right">
