/* Floor 5, the Bubbles: the data for bubble 543. src/flat-map.js is the app that draws it.
   Every fact is a [chapter, text] pair and the chapter is what gates it.
   Units are kilometres. x runs east, y runs north, and 0,0 is the middle of the bowl. The rings are measured off the diagram
   the book opens with, at its stated width of 15 km. The side view is a slice from west to east, drawn below the map: side(x, height above the sea).
   conf: b = the book says where, w = worked out from the book's directions and distances, g = a guess inside the right area. */
const SY = -300, side = (x, h, big) => [x, SY + h, big], UU = 30;
const R = { sea: 7.5, land: 6.13, tomb: 4.32, air: 2.31 }, BOWL = 8.93, TOP = BOWL + 5, FLOOR = -1.5;
const TOWN = [-1.59, 1.59]; // Hump Town's middle, where it backs onto the north-west wall of the bowl

// path helpers, in world pixels
const { P2, disc: circle } = pen(UU, 2), disc = (r, x = 0, y = 0) => circle(x, y, r);
const S2 = (x, h) => P2(x, SY + h), annulus = (a, b) => disc(a) + disc(b);
const mirror = (a, close = true) => 'M' + [...a, ...a.slice().reverse().map(([x, h]) => [-x, h])].map(p => S2(...p)).join('L') + (close ? 'z' : ''); // half an outline, mirrored left to right
const DOME = `M${S2(-R.sea, 0)}A${R.sea * UU} ${TOP * UU} 0 0 1 ${S2(R.sea, 0)}`;
const TOMB = [[0, BOWL], [1.9, BOWL], [2.31, 9.02], [2.42, 9.3], [2.55, 9.25], [2.72, 8], [3, 6], [3.35, 4], [3.8, 1.9], [R.tomb, 0], [3.5, -.8]]; // the outer slope is a guess: only its height and its two widths are given

const B = BOWL + .12; // standing on the bowl, in the side view
const HOODS = [
  { id: 'air', name: 'Air', x: -2.31, y: -2.31, w: 4.62, h: 4.62, ch: 1, col: '#d9d21c', conf: 'b', why: [[1, 'The middle ring of the book\'s own diagram: the bowl on top of the tomb, and all the sky over it.']],
    shape: disc(R.air) + DOME + 'z', at: [[-1.0, -1.75], side(-3.4, 10.7)], notes: [
    [1, 'Where Carl, Donut and Katia start. A stony desert in a bowl, blinding hot, with a daily sandstorm and two camel towns. The castle is somewhere overhead.'],
    [2, 'Almost a circle, a little over three miles from edge to edge.'],
    [3, 'Mostly hard-packed sand an inch or two deep over bare stone. The ground steps up and down because it is the roof of a building.'],
    [3, 'A day is 24 hours and only two of them are dark. The storm starts four hours before sunset and blows for two.'],
    [6, 'A second sun joins the first for eight hours and the heat becomes dangerous. The lizards give way to packs of fast little dune scythes.'],
    [8, 'The surface is just under nine kilometres above the sea.'],
    [8, 'Carl\'s new gauge also puts it about 92 kilometres below the Earth\'s own sea level.'],
    [10, 'After dark, fist-sized Night Frights crawl out of the dunes, latch on and explode.'],
    [15, 'The ceiling is about five kilometres above the bowl.'],
    [16, 'Second quadrant to fall.'],
    [17, 'With their queen dead, the big lizards vanish.'],
    [29, 'Half of the bowl breaks off, taking the Bactrian side with it.'],
    [34, 'Every crawler who started here lives. No other quadrant can say that.']] },
  { id: 'lan', name: 'Land', x: -6.13, y: -6.13, w: 12.26, h: 12.26, ch: 1, col: '#3f8a35', conf: 'b', why: [[1, 'The third ring of the diagram: an island beach running all the way round the foot of the tomb.']],
    shape: annulus(R.land, R.tomb) + mirror([[0, 0], [R.land, 0], [6.35, FLOOR]]), at: [[0, -5.25], side(-5.35, .75)], notes: [
    [1, 'Somewhere far below, around the foot of the tower.'],
    [2, 'Gwendolyn Duet\'s side. Giant snakes and spiders, scorpion people, birds with chainsaws. Three villages, not counting the castle.'],
    [2, 'A coral reef rings the island, close enough to see from the shore.'],
    [20, 'The storm here blows round the island in a circle, with a lot of lightning, and combs the sand into rings like lanes on a track.'],
    [20, 'The sea has pulled back and left the reef dry.'],
    [20, 'The scorpion people in the villages are friendly enough. The ones that come out at night have been through the Nothing and are not.'],
    [22, 'Third quadrant to fall.']] },
  { id: 'tom', name: 'Tomb', x: -4.32, y: -4.32, w: 8.64, h: 8.64, ch: 1, col: '#9a5a26', conf: 'b', why: [[1, 'The second ring of the diagram: everything inside the tower the bowl sits on.']],
    shape: annulus(R.tomb, R.air) + mirror(TOMB), at: [[0, -3.35], side(-.9, 6.9)], notes: [
    [1, 'The Necropolis of Anser, a hollow mountain of carved stone. Its reliefs show something like a burning pterodactyl.'],
    [1, 'Cave mouths all over the bowl lead down into it, each closed by a barrier until your own castle falls. Objects pass through. People do not.'],
    [6, 'Its map makes the Iron Tangle look simple.'],
    [7, 'Built for the emperor Anser, whose wife and court were sealed in with him alive.'],
    [7, 'A maze with a different trap in every hallway. Crawlers start at the top. The Crypt of Anser, with the stairs, is at the bottom.'],
    [8, 'Near the top the tunnels are tight. In the lower half the rooms are much bigger, and many open only in the ceiling and the floor.'],
    [10, 'Water starts to fill it from below once the sea castle falls. Walls slide about inside, and the ways out seem to have closed.'],
    [12, 'The camels and the glabers built it, as slaves.'],
    [14, 'Straight under the town its roof is a honeycomb of sealed rooms.'],
    [15, 'Flooded to the top.'],
    [20, 'From the outside it is shaped like a volcano, covered in carvings, with no two stones alike. Chainsaw birds nest all over its sides.'],
    [22, 'Opening the drain empties half of it. The rest has to wait until the submarine stops pumping.'],
    [25, 'The flood has drowned nearly everything that lived here, but set off only about half of the traps.'],
    [29, 'The last connection is at the bottom of a side ladder about a mile long.'],
    [29, 'Last quadrant to fall. Nobody who started here survives.'],
    [33, 'Dry at last. Anser turns out to be the skeleton of a goose in a gold crown.']] },
  { id: 'sea', name: 'Sea', x: -7.5, y: -7.5, w: 15, h: 15, ch: 1, col: '#2f7fb0', conf: 'b', why: [[1, 'The outer ring of the diagram: water between the island and the wall of the bubble.']],
    shape: annulus(R.sea, R.land) + ['M' + S2(R.land, 0) + 'L' + S2(6.35, FLOOR) + 'L' + S2(6.8, FLOOR) + 'Q' + S2(7.5, FLOOR) + ' ' + S2(7.5, 0) + 'z', 'M' + S2(-R.land, 0) + 'L' + S2(-6.35, FLOOR) + 'L' + S2(-6.8, FLOOR) + 'Q' + S2(-7.5, FLOOR) + ' ' + S2(-7.5, 0) + 'z'].join(''), at: [[0, -6.82], side(6.85, .75)], notes: [
    [1, 'Somewhere far below, outside the bowl.'],
    [2, 'Sharks and jellyfish, and no castle in sight.'],
    [9, 'First quadrant to fall.'],
    [12, 'Half the sea drains away, into the tomb.'],
    [22, 'Not wide, but very deep.'],
    [25, 'Big blue jellyfish drift around the submarine and do no harm unless touched. The small white ones are the ones to fear.'],
    [26, 'The bottom is almost exactly 1,500 metres down.'],
    [29, 'When the bubble pops only the upper part goes. The water and the island stay.'],
    [30, 'What is left of the wall stands forty or fifty feet above the water.'],
    [34, 'The only quadrant with anything left to fight.']] },
];

const PLACES = [
  { id: 'sta', kind: 'stairs', x: -2.03, y: 1.0, ch: 1, lab: [[1, 'Way in']], conf: 'w', why: [[1, 'Against the bowl\'s wall, with the town about 300 metres ahead and to the left. The town backs onto the north-west wall, so this is a little further round to the south.']], notes: [
    [1, 'They step out into a sandstorm with twenty feet of visibility. The door behind them is gone.']] },
  { id: 'cav', kind: 'gate', x: -1.86, y: 1.17, ch: 1, lab: [[1, 'Cave mouth']], conf: 'w', why: [[1, 'On the short walk from the wall to the town.']], f: .4, notes: [
    [1, 'A sloped way down into the tomb, closed by a shimmering barrier. A ball rolls straight through it and sets off a trap.']] },
  { id: 'hum', kind: 'camp', x: -1.35, y: 1.55, ch: 1, big: 1, f: .5, lab: [[1, 'Hump Town']], conf: 'b', why: [[1, 'Mordecai puts it against the north-west curve of the bowl.']], also: [side(-1.75, BOWL + .12, 1)], plan: 'town', notes: [
    [1, 'Home of the Dromedarians, one-humped camels, stuck in a three-way stalemate with the Bactrians and the gnomes. The town lives on its brothels, and the toll at the gate is gold, drugs or pleasure.'],
    [1, 'A twenty-foot wall of riveted metal with lookout boxes, built against the stone. Streets run in nested half circles, like a rainbow.'],
    [1, 'Striped sails run from the top of City Hall to both walls whenever a storm comes, then get rolled up again.'],
    [2, 'The gnomes will not bomb it, because of something it keeps in City Hall.'],
    [2, 'Changelings live here too, refugees from a village the gnomes bombed.'],
    [4, 'The lookout boxes hide four-barrelled guns that can hit a plane, but not the castle.'],
    [7, 'Some of the camels are changelings. They want the ghost in the tomb.'],
    [8, 'There used to be a third camel town. It tried shooting down Ruckus.'],
    [10, 'Every morning the camels had to prove their prisoner was alive. Now they cannot.'],
    [10, 'New quest: save the town before the gnomes flatten it.'],
    [12, 'Mostly intact after the airship comes down. A big piece has landed on the west end.'],
    [13, 'Frenzied gerbils in their thousands get as far as Weird Shit Alley.'],
    [15, 'Its sail tears away in the storm and the town fills with sand.'],
    [34, 'The camels are still rebuilding when the floor ends.']] },
  { id: 'hal', kind: 'sign', x: -1.455, y: 1.455, ch: 1, f: .35, lab: [[1, 'City Hall'], [7, 'Ruins of City Hall']], conf: 'b', why: [[1, 'The middle of the second ring of streets.'], [6, 'Its back door faces the inns, two alleys away.']], plan: 'hall', planCh: 6, notes: [
    [1, 'The biggest building in town. Dromedarians only.'],
    [2, 'About four storeys, plus two more of rolled-up sail.'],
    [6, 'Two guards on the inside of every door. Under a trap door in the guard room is a low chamber on the roof of the tomb, cut in two by the quadrant barrier.'],
    [6, 'The prisoner is Wynne, favourite uncle of the gnome commander, chained just past the barrier. Five crawlers from the tomb side kill him before Carl can stop it.'],
    [6, 'Carl takes the map of the necropolis from the table on his side.'],
    [7, 'It burns down as they escape. The camels hang the sails without it.'],
    [10, 'Part of the tomb slides shut over the chamber.']] },
  { id: 'toe', kind: 'camp', x: -1.62, y: 1.475, ch: 1, f: .35, lab: [[1, 'The Toe'], [13, 'Ruins of the Toe']], conf: 'w', why: [[1, 'On Hump Street, the innermost ring.'], [12, 'At the west end of town.']], notes: [
    [1, 'Mordecai\'s inn of choice, and the crawlers\' meeting place.'],
    [4, 'Not a real safe room, but its door still opens on their personal space.'],
    [13, 'Flattened by a piece of the airship, with the rest of its block. The front door still works.']] },
  { id: 'wsa', kind: 'safe', x: -1.392, y: 1.731, ch: 1, f: .35, lab: [[1, 'Weird Shit Alley']], conf: 'b', why: [[1, 'Against the far wall, on the north-east side of town.']], notes: [
    [1, 'Exactly what it sounds like, according to the camel on the door.'],
    [7, 'Holds the only real safe room in town, a bar, so everyone without a personal space has to brave it.'],
    [34, 'Carl shelters here. By now the street is unrecognisable.']] },
  { id: 'des', kind: 'club', x: -1.52, y: 1.565, ch: 1, f: .35, lab: [[1, 'The Desperado Club']], conf: 'w', why: [[1, 'On Hump Street, with the inns.'], [2, 'One street over from the telescope house.']], notes: [
    [1, 'The same shared club as on earlier floors. Every door to it, in any quadrant or bubble, leads to the same place.'],
    [7, 'Carl meets the tomb crawlers here, since they cannot meet anywhere else.'],
    [32, 'The heart of the rescue. The Gate is handed from one group to the next inside, so it never has to cross the outside world.']] },
  { id: 'ska', kind: 'sign', x: -1.60, y: 1.345, ch: 2, f: .35, lab: [[2, 'Telescope house']], conf: 'g', why: [[2, 'One street closer to the wall than Hump Street, close to City Hall. Which side is a guess.']], notes: [
    [2, 'Home of Skarn, a changeling orphan taken in by one of the camels. He charges a coin a look. From the roof Carl sees the whole bowl and gets his first good view of the gnomes\' castle.'],
    [9, 'Donut steals the telescope and forgets to mention she left no money.']] },
  { id: 'bac', kind: 'camp', x: 1.55, y: -1.6, ch: 2, big: 1, lab: [[2, 'The other town'], [3, 'Bactrian town'], [4, 'Bactrian ruins'], [29, 'Fallen half of the bowl']], conf: 'w', why: [[2, 'A mirror of Hump Town against the opposite wall.'], [3, 'About three miles away over the dunes, to the south.']], also: [side(1.7, BOWL + .12)], notes: [
    [2, 'The two-humped camels\' town.'],
    [3, 'Carl and Donut set out for it, but a gnome bomber finds them first.'],
    [4, 'Bombed flat by the Wasteland. Three flares go up from it just before.'],
    [13, 'One safe room is still usable. The way into the Club Vanquisher has caved in.'],
    [15, 'One bactrian is left alive in the ruins. The archers find an intact gnome biplane and drag it to the edge.'],
    [16, 'It had been holding Sausage, the pet pig of the commander\'s daughter.'],
    [29, 'The side of the bowl it stood on drops away.']] },
  { id: 'dev', kind: 'mob', x: -.72, y: .55, ch: 3, lab: [[3, 'Thorny devil and bomber']], conf: 'g', why: [[3, 'Among the dunes on the way south, before the Bactrian town comes into view.']], notes: [
    [3, 'A level 34 spiked lizard the size of a grizzly bear. The noise of the fight brings a gnome plane.'],
    [3, 'The plane drops two rusty metal eggs that fail to open. The goose in the near one is a neighborhood boss, killed by the fall, and it leaves a map of the area.']] },
  { id: 'ruc', kind: 'boss', x: -.79, y: 1.5, ch: 8, bossCh: 8, lab: [[8, 'Ruckus\'s roost']], conf: 'b', why: [[8, 'Roosts near the town every night.'], [9, 'About half a mile east of town, on top of a dune.']], notes: [
    [8, 'A giant chainsaw bird, half machine, that circles the tomb all day and wrecks anything Gwen builds.'],
    [9, 'Level 55 borough boss, left over from the submarine captain. The first homing rocket bursts early. The next three bring it down.']] },
  { id: 'hil', kind: 'sign', x: 0, y: 0, ch: 9, lab: [[9, 'The big dune']], conf: 'b', why: [[9, 'A raised dune near the center of the bowl.']], notes: [
    [9, 'Carl fires at Ruckus from near here, about a mile and a half away.'],
    [11, 'The gnomes\' striped balloon lands just short of it to collect the prisoner.']] },
  { id: 'was', kind: 'castle', x: .55, y: .55, ch: 1, big: 1, lab: [[1, 'The gnomes\' castle'], [2, 'The Wasteland'], [12, 'Where the Wasteland broke up']], conf: 'w', why: [[1, 'A speck against the top of the dome, far to one side.'], [4, 'Usually right over the bowl, and over the water at the edge of the bubble while the daily storm blows.'], [10, 'Around three miles up when it drops its bombs.'], [12, 'Two and a half kilometres up when it is hit.']], also: [side(.55, BOWL + 3.2, 1)], notes: [
    [1, 'A tiny speck, brushing the ceiling. The stairs these crawlers need are in it.'],
    [2, 'A jagged slab of ground about three football fields wide, hanging from five colossal balloons, with ballistas, planes and a very ordinary house in the middle.'],
    [4, 'Bombs the Bactrian town off the map.'],
    [10, 'Nearly back over the middle of the bowl by sunrise, and Hump Town is next.'],
    [12, 'The bombs on its belly are its weak spot. Carl\'s second salvo sets them off, and the whole thing blows apart to the north. Pieces fall on the bowl, the land and the sea.'],
    [12, 'All that is left is the house, on one balloon.']] },
  { id: 'hou', kind: 'castle', x: -.2, y: 2.65, move: [[12, -.2, 2.65], [15, -.5, .6], [16, -.86, 2.02]], ch: 12, big: 1, lab: [[12, 'The commander\'s house'], [28, 'The Twister\'s landing spot']], conf: 'b', why: [[12, 'Drifting north past the lip of the bowl, right up at the ceiling.'], [15, 'Pressed against the top of the dome, near its center.'], [17, 'It comes down on the edge of the bowl, about half a mile east of Hump Town.']], also: [[...side(-.5, TOP - .25, 1), 12, 15], [...side(-.86, B, 0), 16]], plan: 'house', planCh: 16, notes: [
    [12, 'An ordinary human house on a scrap of garden. It is still the air castle, and only Commandant Kane and his daughter are left in it.'],
    [15, 'Carl floats up to it on a biplane\'s emergency balloon and climbs down the net.'],
    [16, 'Commandant Kane is dead on the kitchen table. Denise, a level 53 feral goose and borough boss, cuts the magic that holds the house up.'],
    [16, 'She dies in the waste disposal on the way down, and the throne room, which is the main bedroom, counts as taken.'],
    [17, 'The stairs are in the bedroom closet. A soul crystal in a little clamshell feeds the balloon, and opening or closing the shell makes it rise or settle, so the crawlers now own a flying house.'],
    [20, 'It cannot leave the bowl with the stairs on board, so the crew cut the top floor off and leave it here.'],
    [28, 'Its crew have named it the Twister.'],
    [29, 'Riding out the storm beside the puppy tears its net to pieces.'],
    [33, 'Flown to Elle and Imani\'s bubble full of changelings, and sent down a floor through the Gate.']] },
  { id: 'bal', kind: 'mob', x: -.28, y: .3, ch: 11, lab: [[11, 'Balloon pickup']], conf: 'w', why: [[11, 'On the way to the big dune, a little short of it.']], notes: [
    [11, 'Carl arrives with a stand-in for Wynne and rides up in the gnomes\' oldest balloon.'],
    [12, 'They jump from about 500 metres when the Wasteland opens fire.']] },
  { id: 'hol', kind: 'gate', x: -1.0, y: 1.32, ch: 12, lab: [[12, 'Hole in the roof']], conf: 'w', why: [[12, 'About a quarter of a mile from Hump Town.']], notes: [
    [12, 'Carl lands hard enough to break through the tomb\'s roof, and stands on the quadrant barrier while sand pours past him.']] },
  { id: 'chr', kind: 'mob', x: -1.565, y: 1.52, ch: 14, f: .35, lab: [[14, 'Hole in the street']], conf: 'g', why: [[14, 'In a street of Hump Town. Which one is not said.']], also: [side(-1.55, BOWL - .42)], notes: [
    [14, 'Chris turns up from the sea with Maggie My\'s mind riding in his head. Donut drops them both through the street into a sealed room in the tomb.'],
    [15, 'Half full of water and pitch black, with solid rock all round.'],
    [29, 'They get out and start killing the last tomb crawlers, then climb back to the top.'],
    [34, 'Back on the bowl, hidden in the sand by the stairs. Carl pulls Maggie out of Chris\'s head and Mongo eats her.']] },
  { id: 'exi', kind: 'down', x: -1.25, y: 1.42, ch: 25, big: 1, f: .5, lab: [[25, 'Stairwell in the bedroom']], conf: 'w', why: [[25, 'Dragged from where the house landed to just outside Hump Town.']], notes: [
    [25, 'The top floor of the house, on its own in the sand.'],
    [29, 'Opens, with the other three, when the bubble pops.'],
    [34, 'The box buried in the sand ten metres away is a copy, there to be watched. Carl, Donut, Mongo and Chris leave from here.']] },
  { id: 'sli', kind: 'mob', x: -.6, y: .82, ch: 34, lab: [[34, 'The chain']], conf: 'w', why: [[34, 'Comes down half a mile from the stairwell. The direction is a guess.']], notes: [
    [34, 'A demon the size of a small town swings a chain with links as big as trucks. It splits the bowl again and cuts deep into the tomb.']] },

  { id: 'san', kind: 'castle', x: -4.62, y: 0, ch: 2, big: 1, lab: [[2, 'Sandcastle of the Mad Dune Mage'], [22, 'Where the sandcastle stood']], conf: 'w', why: [[2, 'Built against the side of the tomb.'], [20, 'Facing its door, the north tower stands on the left. So you are looking east, and the castle is on the west side. Nothing says so outright.']], also: [side(-4.62, .22, 1)], plan: 'castle', planCh: 21, notes: [
    [2, 'Four rings of wall in front of it.'],
    [7, 'The first wall is sand and the second is seashell. Each has to be broken in its own way.'],
    [15, 'All four walls are down. The front door is sealed by magic.'],
    [20, 'About three storeys, with a thin tower either side and a dry moat. For most of the day it is solid sand with a stairwell buried in it.'],
    [20, 'Lightning on the towers turns its inside to glass and opens the door, but only while the storm lasts.'],
    [20, 'It is built around the tomb\'s main drain. A panel round the side opens it, and would wash the castle away.'],
    [21, 'Ghazi the glass mage lives in the basement, on top of a living pool of sand that will not let him out. The rooms above are glass, empty and brittle.'],
    [22, 'The thing in the basement is a level 52 borough boss. The castle caves in, then the drain washes it out to sea with Carl and Donut inside.'],
    [23, 'Gwen\'s team start digging out the stairwell, which lies right under the path of the drain.'],
    [24, 'The stairwell is clear. The moment someone steps in, everything the mage turned to glass turns back.']] },
  { id: 'tow', kind: 'sign', x: -4.92, y: .16, ch: 20, lab: [[20, 'Lightning towers']], conf: 'w', why: [[20, 'At either end of the castle\'s front, one north and one south.']], notes: [
    [20, 'Each has a heavy cable at its base. One reaches the door. The other is far too long for that.'],
    [23, 'All that is left standing.'],
    [29, 'Wired to the drain, they send a lightning strike through the flooded tomb. It turns the beach to glass for 200 feet around.']] },
  { id: 'lnd', kind: 'camp', x: -5.75, y: .5, ch: 20, lab: [[20, 'Landing circle']], conf: 'g', why: [[20, 'On the beach, within a walk of the castle walls.']], notes: [[20, 'A ring of red rocks where the flying house sets down.']] },
  { id: 'was2', kind: 'mob', x: -6.52, y: -.05, ch: 22, lab: [[22, 'Washed out to sea']], conf: 'w', why: [[22, 'In the path of the drain.'], [23, 'About a quarter of a mile off shore.']], also: [side(-6.52, -.15)], notes: [
    [22, 'They stop sinking at 150 metres down.'],
    [23, 'Concierge sharks turn up for the bodies. Carl gets away in a plastic kayak from the house\'s garage.']] },
  { id: 'cut', kind: 'camp', x: -1.58, y: 4.95, ch: 20, lab: [[20, 'The first village']], conf: 'w', why: [[20, 'Somewhere on the land ring.'], [24, 'About a mile less of a walk than Pandinus. Which way round the island is a guess.']], notes: [
    [20, 'One of the three land villages. The flying house was in Katia\'s inventory until a rule change threw it out, on top of a pub called Cuttlefish Point. They are all banned.']] },
  { id: 'pan', kind: 'camp', x: .02, y: 5.2, ch: 23, big: 1, lab: [[23, 'Pandinus']], conf: 'g', why: [[23, 'A quarter turn round the island from the castle. North or south is not said, so north is a guess.'], [29, 'The side of the island facing away from here is the one that loses its cliff, which fits Pandinus being to the north.']], notes: [
    [23, 'A village of pazuzu, half human and half scorpion, dressed for the end of the world.'],
    [25, 'Smaller than Hump Town. Several inns and taverns and a Club Vanquisher, but no Desperado Club.'],
    [27, 'They come out of the Gate just outside, with a wall of sea water that knocks over the town\'s metal wall and a guard tower.'],
    [29, 'Orthrus stands right over it. A statue shaken off the tomb crushes a house.']] },
  { id: 'dog', kind: 'elite', x: 0, y: 6.75, ch: 29, big: 1, lab: [[29, 'Orthrus']], conf: 'w', why: [[29, 'Back legs in the sea by Pandinus, belly against the tomb, front paws over the bowl.']], notes: [
    [29, 'A lost two-headed puppy that fills almost half the bubble. He followed when they used the Gate.'],
    [29, 'If he dies, his late master\'s father, the fire god Emberus, burns everyone here.'],
    [30, 'Donut lures him over the rim with a scroll that stinks.']] },

  { id: 'aku', kind: 'castle', x: 6.55, y: 0, ch: 9, big: 1, lab: [[9, 'The sea castle'], [14, 'The Akula'], [26, 'Where the Akula was']], conf: 'w', why: [[9, 'The Ruckus notes say the captain docked against an underwater way into the tomb.'], [23, 'On the opposite side of the sea ring from the sandcastle.'], [25, '500 metres down, nose jammed into the foot of the tomb.']], also: [side(6.72, -.5, 1)], plan: 'akula', planCh: 25, notes: [
    [7, 'Gwen has seen two crawlers in a small submarine.'],
    [9, 'The castle is probably a giant submarine, brought here by Chaindrive, a bugbear treasure hunter. He is long dead.'],
    [14, 'It is. When the bridge fell it fired a torpedo into the tomb, and the sea poured in after it.'],
    [14, 'Three escape tubes, one to each of the other quadrants.'],
    [20, 'Until it stops pumping, the tomb cannot be drained dry.'],
    [25, 'The size of a small aircraft carrier. The tower on top has been torn off, which leaves a way in.'],
    [25, 'The whole submarine is the pump: the sea goes in through the torpedo tubes and out into the tomb.'],
    [26, 'The ghost has killed Henrik\'s changelings on the bridge. The second watch is on his body.'],
    [26, 'Something pulls it out of the hole and drags it to the bottom.']] },
  { id: 'gat', kind: 'gate', x: 6.3, y: .3, ch: 34, big: 1, lab: [[34, 'The real Gate']], conf: 'w', why: [[34, 'Under water against the tomb wall, by the shelf where the Akula was parked.']], also: [side(6.3, -.62)], notes: [
    [34, 'Katia sets it here while everyone watches the copy on the bowl. It opens inside Larracos, the city on the ninth floor.'],
    [34, 'For twenty minutes the sea pours through, with bombs and a pack of frenzied sharks.'],
    [34, 'She leaves by the tomb\'s own stairwell, just beside it.']] },
  { id: 'lus', kind: 'boss', x: 6.95, y: -1.3, ch: 26, big: 1, lab: [[26, 'Lusca']], conf: 'g', why: [[26, 'On the sea floor, 1,500 metres down. She swims in circles round the whole ring, so where on it is a guess.']], also: [side(6.95, -1.38)], notes: [
    [26, 'Level 82 city boss: part shark, part octopus, bigger than the submarine, with a mouth full of young.'],
    [27, 'She swallows the Akula with everyone in it. Carl\'s shield breaks her jaw open and a giant buzz saw does the rest, straight through her brain.'],
    [27, 'With no other way up, Carl uses the Gate of the Feral Gods on the sea bed.']] },

  { id: 'gla', kind: 'camp', x: .75, y: SY + 8.45, ch: 7, big: 1, lab: [[7, 'Glaber village']], conf: 'w', why: [[7, 'At the top of the tomb. How far down, and under which part of the bowl, is not said.']], notes: [
    [7, 'Where the tomb crawlers start: a cavern of Nude Glabers, undead mole rats with uncomfortably human bodies. Dozens of paths lead out.'],
    [15, 'The tomb crawlers are stuck in safe rooms up here, with the whole maze under water.'],
    [23, 'Dead glabers wash out of the drain, drowned, so perhaps not undead after all.']] },
  { id: 'mid', kind: 'camp', x: -.45, y: SY + 4.6, ch: 8, lab: [[8, 'Lower town']], conf: 'w', why: [[8, 'About halfway down to the crypt.']], notes: [[8, 'Marked on the map Katia copies out for the tomb crawlers.'], [25, 'With the drain open the water stands at about this height.']] },
  { id: 'cry', kind: 'castle', x: 2.6, y: SY - .45, ch: 7, big: 1, lab: [[7, 'Crypt of Anser']], conf: 'w', why: [[7, 'At the very bottom of the tomb.'], [9, 'The submarine docked right beside the main chamber, so it has to be low down and near the sea.'], [34, 'A way in to its stairs is close to the shelf where the Akula was parked.']], notes: [
    [7, 'The tomb\'s castle. Its guardian is Quetzalcoatlus, Anser\'s wife, now a ghost that moves through walls and screams.'],
    [9, 'Treasure hunters came for the Gate of the Feral Gods, said to be buried in the tomb.'],
    [15, 'The Gate is not here. Its three parts are in three different hands.'],
    [21, 'The mage\'s letters say a banished goddess has taken over the ghost.'],
    [24, 'They have it wrong. She was in a doll in his own castle the whole time.'],
    [29, 'A lightning strike through the water ends it, with one crawler left alive to make the connection and none after.'],
    [33, 'A sarcophagus, a goose skeleton and a crown.']] },
  { id: 'dra', kind: 'gate', x: -3.75, y: SY + .22, ch: 20, lab: [[20, 'Main drain']], conf: 'b', why: [[20, 'Behind the sandcastle, which is built around its mouth.']], notes: [
    [20, 'A panel up against the tomb wall opens it.'],
    [23, 'The blast reaches right across the beach and into the sea.'],
    [29, 'A cable from here to the lightning towers makes the whole flooded tomb live.'],
    [30, 'Turned on again and left running.']] },

  { id: 'cac', kind: 'bub', out: 1, x: 26.8, y: 0, ch: 30, lab: [[30, 'Cactus world']], conf: 'g', why: [[30, 'On the left of the second pair they pass, flying towards the glow. Only the general direction, east, is known.']], f: 14, notes: [[30, 'Popped. A single enormous cactus. The puppy stops to pee on it.']] },
  { id: 'moo', kind: 'bub', out: 1, x: 26.8, y: -15.4, ch: 30, lab: [[30, 'Half-moon world']], conf: 'g', why: [[30, 'On the right of the same pair.']], f: 14, notes: [[30, 'Popped. A curved concrete structure.']] },
  { id: 'b18', kind: 'bub', out: 1, x: 66.9, y: 7.7, ch: 30, big: 1, lab: [[30, 'Bubble 18']], conf: 'w', why: [[30, 'Due east by the heat. How many bubbles away is a guess.']], f: 16, notes: [
    [30, 'Emberus the fire god stands outside it, pounding on the wall. The world inside is turning to lava.'],
    [30, 'Nobody in it has died yet, which the dungeon calls ridiculous.'],
    [31, 'He leaves the moment he finds the puppy.'],
    [32, 'Too hot to walk in. One crawler who can fly takes the last crystal to its slot in the wall, which is what pops this bubble.']] },
  { id: 'for', kind: 'bub', out: 1, x: 53.5, y: 15.4, ch: 31, lab: [[31, 'Forest world']], conf: 'g', why: [[31, 'On the way to bubble 18. No direction given.']], f: 14, notes: [[31, 'Popped and heavily wooded. The puppy hides against it after Quan Ch, another crawler, attacks him for a prize.']] },
  { id: 'sou', kind: 'bub', out: 1, x: 53.5, y: 0, ch: 31, big: 1, lab: [[31, 'The Soulless Prophet']], conf: 'w', why: [[31, 'Just a few miles short of the fire god.'], [33, 'Under an hour from bubble 543 by chariot.']], f: 14, notes: [
    [31, 'A dark, rocky, popped world. Carl and Donut fall out of the sky into a flat valley in its land quadrant, a quarter of a mile from a stairwell standing in the open.'],
    [32, 'The stairwell is a hole in a loose metal tray about ten feet square. They push it to the safe room, a hatch in the ground a quarter of a mile further on, and run the start of the rescue from there.'],
    [32, 'The safe room is a pub called the All-Seeing Spleen, kept by a cyclops. The nearest Desperado Club is a crater over, a long walk.'],
    [33, 'They climb out over the rim and drop into the fog.']] },
];

const STORY = [
  [1, 'They land in bubble 543 in a sandstorm and find Hump Town, a camel town against the wall of a great stone bowl.', 'hum'],
  [1, 'Each bubble has four castles. All four must fall before anyone can leave.', 'was'],
  [2, 'From a rooftop, Carl sees the whole bowl, the other town, and the gnomes\' flying castle.', 'ska'],
  [3, 'They set out for the other town. A lizard and a bomber turn them back.', 'dev'],
  [4, 'The gnomes bomb the Bactrian town out of existence.', 'bac'],
  [6, 'They break into City Hall. The gnome prisoner under it dies, and with him the town\'s protection.', 'hal'],
  [7, 'In the club they meet the tomb crawlers, who start at the top of a maze of traps.', 'gla'],
  [9, 'Carl shoots down Ruckus. Moments later someone takes the sea castle.', 'ruc'],
  [10, 'The tomb begins to fill with water, and Hump Town has until morning.', 'gla'],
  [11, 'They trick their way onto the gnomes\' balloon.', 'bal'],
  [12, 'The Wasteland blows up. Its commander\'s house survives and drifts to the ceiling.', 'was'],
  [13, 'Thousands of frenzied gerbils spill from the wreckage and swarm the town.', 'hum'],
  [14, 'Chris arrives from the sea with Maggie in his head. Donut drops them into the tomb.', 'chr'],
  [15, 'They ride a biplane\'s balloon five kilometres up to the house.', 'hou'],
  [16, 'A furious goose brings the house down. The air castle falls, literally.', 'hou'],
  [19, 'A death on a show outside the dungeon gets them held for questioning. They come back through the club to find five days gone.', 'des'],
  [20, 'After five days away, Carl and Donut fly the house down to the beach.', 'lnd'],
  [21, 'Lightning opens the sandcastle and they go in through a hallway of glass.', 'san'],
  [22, 'The mage\'s castle falls, and the drain fires them out into the sea.', 'was2'],
  [23, 'They paddle ashore and walk a quarter of the way round the island to Pandinus.', 'pan'],
  [25, 'They dive 500 metres to the Akula to turn off its pumps.', 'aku'],
  [26, 'The submarine is torn loose and dragged to the bottom.', 'lus'],
  [27, 'They kill Lusca from the inside and escape through the Gate.', 'pan'],
  [28, 'Something enormous has come through behind them, and outside a fire god is wrecking every bubble that has popped.', 'pan'],
  [29, 'The Gate has let in a giant puppy. In a lightning storm the last tomb crawlers finish the quadrant, and bubble 543 pops.', 'dog'],
  [30, 'They lead the puppy out between the bubbles, towards the fire god.', 'b18'],
  [31, 'With the plane falling out of the sky, Carl swears himself to the fire god and calls him down. Grandfather and puppy are reunited.', 'sou'],
  [32, 'They pass the Gate from bubble to bubble to get trapped crawlers out.', 'des'],
  [33, 'About 1,500 crawlers are saved. Carl and Donut drive home across the floor between the bubbles.', 'exi'],
  [33, 'The Twister and the changelings go through a gate to the sixth floor.', 'hou'],
  [34, 'Maggie comes for the box on the bowl, which is a copy. Carl gets her out of Chris.', 'exi'],
  [34, 'The real Gate opens under the sea and floods a city four floors down. Then they go down the stairs.', 'gat'],
];

const RULES = [
  [1, 'The floor is 1,172 separate bubbles, side by side like a sheet of bubble wrap. No two are alike.'],
  [1, 'You have 15 days.'],
  [1, 'About 150 crawlers share each bubble, split over four quadrants: land, sea, air and underground.'],
  [1, 'Every quadrant has one castle, and the stairs down are in its throne room. Take the room or kill the quadrant\'s boss and the castle is yours.'],
  [1, 'You cannot leave your own quadrant until its castle falls. After that you can go and help in the others.'],
  [1, 'No stairwell opens until all four castles have fallen. Then the bubble pops, and you can walk out of it. Other bubbles stay shut until they pop too.'],
  [4, 'Safe rooms only protect while a crawler is inside, and an inn without a Bopca behind the bar may not be one at all.'],
  [4, 'Lucia Mar has a bubble with a huge stepped pyramid in the middle. Prepotente and Miriam Dom are on a ledge round the inside of a hollow sphere.'],
  [5, 'Elle and Imani are in a sea full of lashed-together boats. The sea castle is an oil rig, the land castle an oil refinery, and the air castle a cloud that rains acid.'],
  [6, 'Day and night belong to each bubble. The sky is only a picture on its wall.'],
  [7, 'Bautista is underground in his bubble, in a giant ant colony.'],
  [10, 'The order matters. Taking one castle can change another quadrant completely.'],
  [15, 'The Gate of the Feral Gods comes in three parts, two watches and a winding box. Together they open a door between two places, and when it shuts something terrible comes through.'],
  [20, 'You can carry a stairwell about, but not out of its quadrant.'],
  [20, 'For the last few days here the suns change over: about 16 hours of dark a day, and storms twice as long.'],
  [23, 'Set a watch to a time and it stands for a place. The Gate only goes one way, and stays open about twenty minutes or until all three parts have gone through. Then the end it was opened from leads into the Nothing until something comes out.'],
  [23, 'The box on its own, with a jolt of electricity, opens a door straight into the Nothing, where the banished gods are.'],
  [28, 'A god cannot see or get into a bubble that has not popped.'],
  [28, 'Elle and Imani\'s bubble has only just popped when the fire god walks straight through it, flattening an elf village and setting two oil rigs on fire.'],
  [29, 'Each castle has a cheat, a quick way to kill everything in it: the bombs under the Wasteland, the drain behind the sandcastle, a lightning cable for the tomb.'],
  [30, 'Outside is the Lacuna: flat, dark ground a few hundred feet below the water line, with each bubble sunk into its own dip like an egg in a carton. At their widest, bubbles are about a quarter of a mile apart.'],
  [30, 'On his way across, the puppy soaks bubble 331 and topples the Sounder Tower, which is 298.'],
  [32, 'To rescue a trapped group, someone opens the Gate inside their bubble and they step out in Hump Town. The feral god stays shut in behind them, so nobody else may be left there. They need a way into the Desperado Club, and everyone has to be in one quadrant.'],
  [33, 'Li Jun and Li Na\'s bubble started almost dry and slowly filled to the top. When it popped, the water drowned crawlers walking about outside.'],
  [33, 'Two feral gods got loose: a giant turkey, and a cloud of insects around bubble 801 on the far side.'],
  [34, 'Safe rooms shut for good with an hour to go.'],
];

const CHECKS = [
  [1, 'sum', '1,172 bubbles with four castles each is 4,688, so "over 4,000" is right. At about 150 crawlers a bubble that is roughly 175,000 people.'],
  [1, 'fits', 'The pictures and the text agree on the order. From the inside out: air, tomb, land, sea.'],
  [2, 'fits', 'The bowl is a little over three miles across. Measured off the book\'s diagram at 15 km for the whole bubble, it comes to 2.9 miles.'],
  [3, 'fits', 'Three miles between the towns matches two towns against opposite walls.'],
  [8, 'odd', 'The bowl is 8.9 km above the sea. At the scale of the book\'s own side view it would be about 5.6 km. The side view here goes by the number.'],
  [8, 'fits', 'Two hours of dusk after the storm and two of night make the four hours Carl counts to the gnomes\' morning check.'],
  [9, 'odd', 'Carl wants to go west to get a mile and a half from Ruckus, but the town is already against the north-west wall. He ends up near the center, which is south-east.'],
  [9, 'odd', 'An earlier chapter calls the Spit and Swallow a safe room. Later the only real one in town is in Weird Shit Alley.'],
  [12, 'odd', 'In Ch 11 the Wasteland heads south from the center to get over Hump Town. The town is in the north-west, and a chapter later the airship is north again. The map keeps it north.'],
  [15, 'fits', 'Five kilometres from bowl to ceiling is what both the text and the diagram say.'],
  [20, 'fits', 'Its north tower is on the left as you face the door, so the sandcastle is on the west side of the island. The submarine is later found opposite, so it is on the east.'],
  [25, 'sum', 'Diving 500 metres at five metres a second takes 100 seconds.'],
  [26, 'odd', 'The sea floor at 1.5 km down and the ceiling at 13.9 km up make the bubble 15.4 km tall and 15 km wide, so nearly round. But a round one would be only about 9 km wide at the water, too narrow for these rings. The dome here is drawn widest at the water line.'],
  [28, 'sum', 'On the first evening a camel says the suns change over in eleven days. That leaves 3 days and 20 hours on the clock, exactly what it reads when the first long storm blows in.'],
  [30, 'odd', 'The stink spell lasts just over nine minutes, and about three have gone when they enter the ravine. At 400 km an hour that is 20 km, yet they have already passed two pairs of 15 km bubbles.'],
  [33, 'sum', 'Bubble 18 is a few miles past the Soulless Prophet. Driving back from there in under an hour means keeping up roughly 60 km an hour on this layout.'],
  [34, 'sum', 'The level falls 23 minutes after the last gate opens, and a gate stays open for 20. Three minutes to spare.'],
];

const L = (...h) => h.map(p => [p[0], SY + p[1]]);
const ROUTE = [ // [chapter, path from above, path from the side]
  [1, [[-2.03, 1.0], [-1.86, 1.17], [-1.78, 1.32], [-1.37, 1.36], [-1.62, 1.475]], L([-1.75, B])],
  [3, [[-1.62, 1.475], [-1.37, 1.36], [-.9, .85], [-.68, .5], [-.98, .92], [-1.37, 1.36], [-1.62, 1.475]], L([-1.75, B], [-.7, B], [-1.75, B])],
  [6, [[-1.62, 1.475], [-1.455, 1.455]], L([-1.75, B], [-1.75, BOWL - .1])],
  [9, [[-1.455, 1.455], [-1.37, 1.36], [-1.05, .35], [-.5, -.78], [-1.0, .4], [-1.37, 1.36], [-1.62, 1.475]], L([-1.75, B], [-.5, B], [-1.75, B])],
  [11, [[-1.62, 1.475], [-1.37, 1.36], [-.28, .3]], L([-1.75, B], [-.28, B])],
  [12, [[-.28, .3], [-.6, .85], [-1.0, 1.32]], L([-.28, B], [-.6, BOWL + .5], [-1, BOWL])],
  [13, [[-1.0, 1.32], [-1.37, 1.36], [-1.54, 1.49]], L([-1, BOWL], [-1.75, B])],
  [15, [[-1.54, 1.49], [-1.37, 1.36], [0, -.1], [1.4, -1.4], [.7, -.5], [.1, .05], [-.5, .6]], L([-1.75, B], [1.5, B], [.3, TOP - .1], [-.5, TOP - .25])],
  [16, [[-.5, .6], [-.86, 2.02]], L([-.5, TOP - .25], [-.86, B])],
  [17, [[-.86, 2.02], [-1.2, 1.6], [-1.37, 1.36], [-1.54, 1.49]], L([-.86, B], [-1.75, B])],
  [20, [[-1.37, 1.36], [-2.6, 1.7], [-4.7, 1.6], [-5.75, .5], [-4.95, 0]], L([-1.75, B], [-2.5, BOWL + .9], [-4.4, 3.5], [-5.6, .15], [-4.95, .12])],
  [21, [[-4.95, 0], [-4.62, 0]], L([-4.95, .12], [-4.62, .12])],
  [22, [[-4.62, 0], [-6.52, -.05]], L([-4.62, .12], [-6.1, .05], [-6.52, -.15])],
  [23, [[-6.52, -.05], [-5.9, .3], [-5.1, 1.7], [-4.0, 3.35], [-2.35, 4.7], [-1.58, 5.05], [.02, 5.2]], L([-6.52, -.15], [-6, .05])],
  [25, [[.02, 5.2], [2.2, 6.7], [5.2, 4.9], [6.75, 2], [6.55, 0]], L([6.75, .5], [6.75, 0], [6.72, -.5])],
  [26, [[6.55, 0], [6.95, -1.3]], L([6.72, -.5], [6.95, -1.38])],
  [27, [[6.95, -1.3], [.02, 5.2]], L([6.95, -1.38], [6, .1])],
  [29, [[.02, 5.2], [-2.35, 4.7], [-4.0, 3.35], [-5.1, 1.7], [-5.05, .1]], L([-5.1, .1])],
  [30, [[-5.05, .1], [-6.9, -1.2], [-6.2, -5], [-1, -6.4], [3, -3], [13.4, 0], [20, -2.5], [21, -6.4], [26.8, -7.7], [33.6, -5.5]]],
  [31, [[33.6, -5.5], [36, 0], [44, 1.2], [47, 7.4], [51, 7.2], [53.5, 0]]],
  [33, [[53.5, 0], [46.8, -7.9], [33.4, -7.7], [20.1, -7.7], [13.4, 0], [7.4, 0], [2, 1.2], [-1.2, 1.42]]],
  [34, [[-1.2, 1.42], [-1.392, 1.731], [-1.25, 1.42]], L([-1.4, B])],
];

const arc = (cx, cy, r, c) => `<path class="${c}" d="M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}"/>`;
const PLANS = {
  town: { w: 340, h: 232, cap: 'Turned so the tomb wall is at the bottom, which puts the gate to the south-east at the top. The rings, the wall and City Hall are from the book. Exact plots are not.', svg: () =>
    `<path class="room" d="M20 196A150 150 0 0 1 320 196z"/><path class="fe" d="M62 196A108 108 0 0 1 278 196z"/><path class="ff" d="M106 196A64 64 0 0 1 234 196z"/>` + arc(170, 196, 129, 'dash') + arc(170, 196, 86, 'dash') + box(8, 196, 324, 14, 'hall') + box(146, 96, 48, 36, 'warm') + box(154, 42, 32, 8, 'door') + box(158, 150, 24, 14, 'club5') + box(46, 180, 32, 13, 'safe5')
    + txt(170, 118, 'City Hall') + txt(170, 36, 'gate') + txt(170, 71, 'homes and barracks') + txt(82, 134, 'shops,|guilds') + txt(258, 134, 'shops,|guilds') + txt(170, 180, 'club, inns') + txt(232, 172, 'the Toe') + '<circle class="gt" cx="222" cy="184" r="5"/>' + txt(84, 174, 'Weird Shit Alley') + txt(170, 224, 'the wall of the bowl') },
  hall: { w: 340, h: 212, cap: 'Seen from the side. The street doors are at either end of the ground floor.', svg: () =>
    '<path class="stripe5" d="M170 6L196 44H144z"/>' + box(70, 44, 200, 26, 'room') + box(70, 72, 200, 34, 'room') + box(70, 108, 200, 38, 'room') + box(58, 100, 12, 4, 'f') + box(270, 100, 12, 4, 'f') + box(66, 118, 7, 28, 'door') + box(267, 118, 7, 28, 'door') + box(214, 112, 46, 34, 'patch2') + box(20, 146, 300, 5, 'hall') + box(196, 156, 110, 30, 'lich') + box(228, 144, 14, 8, 'door x') + '<path class="field5" d="M262 154V188"/><path class="stair" d="M130 146l8-8 8-8 8-8 8-14"/><circle class="gem" cx="284" cy="172" r="5"/>'
    + txt(108, 93, 'offices') + txt(48, 98, 'balcony', 'end') + txt(237, 126, 'guard|room') + txt(222, 176, 'the map') + txt(284, 204, 'prisoner') + txt(100, 134, 'hall') + txt(58, 136, 'front', 'end') + txt(282, 136, 'back', 'start') + txt(190, 174, 'on the roof of the tomb', 'end') },
  castle: { w: 340, h: 250, cap: 'The left side is the ground floor from above, the right side the basement. Only the turns at the first junction and the order of the basement rooms are given.', svg: () =>
    box(64, 18, 24, 172, 'glassy') + box(18, 18, 118, 22, 'glassy') + box(8, 44, 52, 62, 'glassy') + box(94, 44, 48, 40, 'glassy') + '<circle class="ringo" cx="34" cy="76" r="14"/><circle class="gem" cx="34" cy="76" r="4"/><path class="stair" d="M104 76l8-8 8-8 8-8"/>' + box(60, 190, 32, 9, 'door') + '<circle class="gt" cx="20" cy="194" r="7"/><circle class="gt" cx="132" cy="194" r="7"/><path class="beam" d="M20 194Q40 180 60 192M20 188Q76 160 132 188"/>'
    + '<circle class="room" cx="256" cy="196" r="24"/>' + box(196, 76, 120, 92, 'room') + box(238, 166, 36, 8, 'door') + box(228, 26, 56, 42, 'room') + box(246, 68, 20, 8, 'door x') + box(246, 38, 20, 20, 'down') + '<path class="ooze" d="M206 90Q226 78 236 104Q262 92 262 120Q240 140 222 128Q202 126 206 90z"/>'
    + txt(76, 120, 'hall') + txt(34, 122, 'statue and|fountain') + txt(118, 98, 'up and|down') + txt(76, 214, 'front door') + txt(20, 214, 'north|tower') + txt(132, 214, 'south|tower') + txt(256, 200, 'way down') + txt(256, 156, 'the mage\'s lab') + txt(256, 20, 'stairwell') },
  akula: { w: 360, h: 206, cap: 'Seen from the side, nose to the tomb. Rooms are in the order they are swum through. How long each stretch is, is a guess.', svg: () =>
    '<path class="rock5" d="M0 0H26L40 206H0z"/><path class="room" d="M20 96Q34 58 96 56H300Q352 70 356 100Q340 140 290 144H92Q36 138 20 96z"/>' + box(44, 74, 60, 34, 'warm') + '<path class="glass" d="M33 78h8v24h-8z"/>' + box(50, 112, 52, 22, 'f') + box(56, 58, 44, 13, 'patch2') + box(110, 72, 46, 38, 'fe') + box(162, 82, 22, 26, 'patch2') + box(190, 84, 40, 22, 'fe') + box(236, 86, 26, 14, 'f') + '<circle class="ringo" cx="278" cy="84" r="17"/>' + box(262, 48, 32, 14, 'door x') + box(92, 148, 180, 9, 'hall') + box(104, 82, 6, 20, 'door') + box(156, 86, 6, 18, 'door') + box(184, 86, 6, 18, 'door')
    + txt(74, 94, 'bridge') + txt(76, 126, 'pumps') + txt(78, 40, 'escape tubes') + '<path class="beam" d="M78 44V58"/>' + txt(133, 94, 'gun|room') + txt(174, 34, 'airlock') + '<path class="beam" d="M174 38V82"/>' + txt(210, 98, 'mess') + txt(278, 124, 'way in, where the|tower was torn off') + txt(182, 172, 'torpedo tubes, now pumping') + txt(182, 190, 'the captain\'s room and the stairwell open off the bridge') },
  house: { w: 340, h: 236, cap: 'Upstairs above, downstairs below. The bedroom is at the right-hand end and the girl\'s room is over the kitchen. The rest is a guess.', svg: () =>
    box(24, 14, 292, 88, 'room') + box(24, 54, 220, 14, 'hall') + box(244, 14, 72, 88, 'warm') + box(292, 40, 22, 26, 'down') + box(240, 53, 7, 17, 'door x') + box(28, 18, 66, 34, 'pink5') + box(98, 18, 142, 34, 'f') + box(28, 70, 90, 28, 'f') + box(162, 70, 78, 28, 'f') + '<path class="stair" d="M126 98l6-8 6-8 6-8"/>'
    + box(24, 126, 220, 92, 'room') + box(250, 126, 66, 92, 'room') + box(28, 130, 92, 40, 'patch2') + box(124, 130, 22, 88, 'hall') + box(152, 130, 88, 84, 'f') + box(125, 214, 20, 8, 'door') + box(28, 174, 92, 40, 'f') + '<path class="stair" d="M126 190l6-8 6-8 6-8"/>'
    + txt(61, 38, 'Bonnie') + txt(280, 90, 'main bedroom') + txt(303, 34, 'closet') + txt(169, 38, 'the other small bedroom') + txt(72, 88, 'bath') + txt(200, 88, 'linen') + txt(74, 154, 'kitchen') + txt(196, 176, 'living room') + txt(283, 176, 'garage') + txt(135, 234, 'front door') },
};

// Hexagonal packing, one bubble 15 km across and a quarter of a mile apart. Which are popped is a guess unless a marker says so.
const PITCH = 15.4, OPEN = { '0,0': 1, '26.8,0': 1, '26.8,-15.4': 1, '53.5,15.4': 1, '53.5,0': 1 };
const BUBS = []; for (let c = -1; c <= 6; c++) for (let r = -2; r <= 2; r++) { const x = +(c * 13.38).toFixed(1), y = +(r * PITCH + (c & 1 ? PITCH / 2 : 0)).toFixed(1); if (y > -24 && y < 24) BUBS.push([x, y]); }
// How high the water stands inside the tomb. The start and the halfway line are from the book, the steps between are a guess.
const FLOOD = [[10, 1.4], [11, 3], [12, 5.2], [13, 7], [14, 8.25], [22, 4.5], [30, 2.2], [33, null]];
const across = h => { for (let i = 3; i < TOMB.length; i++) { const [a, b] = [TOMB[i - 1], TOMB[i]]; if (h <= a[1] && h >= b[1]) return a[0] + (b[0] - a[0]) * (a[1] - h) / (a[1] - b[1]); } return 0; };

const MAP = {
  key: 'floor5-ch', max: 34, U: UU, focus: 1.1, minor: 3, hoodMin: .7, cap: 1300, min: 6, tiny: .42, hoodHead: 'Quadrants', source: 'Paraphrased from The Gate of the Feral Gods, book 4. An unofficial fan project.',
  note: 'From above, north is up. Side looks north. Drag, pinch, tap anything.',
  views: [{ id: 'top', label: 'Above', ch: 1, box: [-7.9, -7.7, 7.9, 7.7] }, { id: 'bowl', label: 'Bowl', ch: 1, box: [-2.7, -2.5, 2.7, 2.5] }, { id: 'town', label: 'Town', ch: 1, box: [-2.15, 1.02, -1.05, 1.98] }, { id: 'side', label: 'Side', ch: 1, box: [-7.9, SY - 1.9, 7.9, SY + 14.3] }, { id: 'lac', label: 'Outside', ch: 30, box: [-10, -20, 86, 20] }],
  region: CH => CH < 2 ? 'top' : CH < 20 || CH === 34 ? 'bowl' : CH < 25 || (CH > 26 && CH < 30) ? 'top' : CH < 27 ? 'side' : 'lac',
  early: () => null,
  me: CH => [[26, 27], [29, 29]].some(([a, b]) => CH >= a && CH <= b) ? 'Carl' : 'Carl & Donut',
  hoodKind: () => 'Quadrant',
  legend: CH => 'Drawn to scale in kilometres, from the diagram the book opens with. Above is the view looking down, Side is a slice from west to east. Dunes, waves, carvings and tomb passages are decoration, and so is the exact slope of the mountain.' + (CH >= 10 ? ' The blue inside the tomb is the flood. The book gives it a start, a high point and a halfway line, and the steps between are a guess.' : '') + (CH >= 30 ? ' Outside, only the size and spacing of the bubbles are from the book. The pattern they sit in is a guess.' : ''),
  labels: CH => [...(CH >= 8 ? [[...side(4.3, 9.5).slice(0, 2), '8.9 km up'], [...side(-7.1, .4).slice(0, 2), 'sea level']] : []), ...(CH >= 15 ? [[...side(3, TOP).slice(0, 2), 'ceiling, 13.9 km']] : []), ...(CH >= 26 ? [[...side(3.6, FLOOR - .3).slice(0, 2), 'sea floor, 1.5 km down']] : []), ...(CH >= 2 ? [[.9, -2.48, 'The bowl, 3 miles across']] : []), ...(CH >= 30 ? [[0, 8.9, 'Bubble 543', 0, .1], [40, -33, 'The Lacuna', 0, .1]] : [])],
  under(CH) {
    let s = '';
    if (CH >= 30) for (const [x, y] of BUBS) if (x || y) s += `<path class="bub${OPEN[x + ',' + y] ? ' pop' : ''}${x === 66.9 && y === 7.7 ? ' hot' : ''}" d="${disc(7.5, x, y)}"/>`;
    return s;
  },
  over(CH) {
    let s = ''; const p = (c, d) => { s += `<path class="${c}" d="${d}"/>`; }, q = rnd(5431), LOST = CH >= 29;
    // from above: storm rings on the land, waves, carvings on the tomb, dunes in the bowl
    if (CH >= 20) for (const r of [4.6, 4.9, 5.2, 5.5, 5.8]) p('lane', disc(r));
    if (CH >= 2) p('reef', disc(6.2));
    let d = ''; for (let i = 0; i < 46; i++) { const a = i / 46 * 2 * Math.PI, u = .12 * (i % 3); d += `M${P2(Math.cos(a) * (2.62 + u), Math.sin(a) * (2.62 + u))}L${P2(Math.cos(a) * 4.2, Math.sin(a) * 4.2)}`; } p('carve', d + disc(3, 0, 0) + disc(3.6, 0, 0));
    d = ''; for (let i = 0; i < 90; i++) { const x = q() * 4.4 - 2.2, y = q() * 4.4 - 2.2, w = .07 + q() * .1; if (Math.hypot(x, y) > 2.08 || Math.hypot(x - TOWN[0], y - TOWN[1]) < .42) continue; d += `M${P2(x - w, y)}Q${P2(x, y + w * .8)} ${P2(x + w, y)}`; } p('dune', d);
    // Hump Town: rings of streets facing the middle of the bowl
    const [tx, ty] = TOWN, half = r => `M${P2(tx - r * .7071, ty - r * .7071)}A${r * UU} ${r * UU} 0 0 0 ${P2(tx + r * .7071, ty + r * .7071)}`;
    p('wall5', half(.32) + 'z'); p('street', half(.235)); p('street', half(.14));
    if (CH >= 3 && !LOST) { p('wall5' + (CH >= 4 ? ' dead' : ''), `M${P2(1.55 - .19, -1.62 - .25)}A${.31 * UU} ${.31 * UU} 0 0 1 ${P2(1.55 + .23, -1.62 + .27)}z`); }
    if (LOST) { p('gone', `M${P2(-.55, -2.24)}L${P2(-.1, -1.5)}L${P2(.3, -1.1)}L${P2(.55, -.55)}L${P2(1.1, -.3)}L${P2(1.5, .1)}L${P2(2.28, .35)}A${R.air * UU} ${R.air * UU} 0 0 1 ${P2(-.55, -2.24)}z`); p('slide', `M${P2(.5, -2.6)}L${P2(1.6, -5.6)}L${P2(4.9, -3.4)}L${P2(2.6, -.6)}z`); }
    if (CH >= 34) p('crack', `M${P2(-.9, .2)}L${P2(-.6, .82)}L${P2(-.1, 1.3)}L${P2(.25, 2.28)}`);
    if (CH >= 20 && CH < 22) p('wall5', `M${P2(-4.35, -.16)}L${P2(-4.35, .16)}L${P2(-4.85, .16)}L${P2(-4.85, -.16)}z`);
    if (CH >= 2 && CH < 23) for (const r of [.55, .72, .89, 1.06]) p('ward', `M${P2(-4.32, r)}A${r * UU} ${r * UU} 0 0 0 ${P2(-4.32, -r)}`);
    // the slice
    if (CH < 29) p('glassw', DOME); else p('glassw off', DOME);
    p('glassw', `M${S2(-7.5, CH >= 29 ? .06 : 0)}L${S2(-7.5, 0)}Q${S2(-7.5, FLOOR)} ${S2(-6.8, FLOOR)}L${S2(6.8, FLOOR)}Q${S2(7.5, FLOOR)} ${S2(7.5, 0)}`);
    p('level', `M${S2(-7.9, 0)}L${S2(-6.13, 0)}M${S2(6.13, 0)}L${S2(7.9, 0)}`);
    const f = [...FLOOD].reverse().find(x => x[0] <= CH);
    if (f && f[1]) { const w = across(f[1]), foot = TOMB.filter(t => t[0] > w && t[1] < f[1] && t[1] >= 0); p('flood', mirror([[w - .12, f[1]], ...foot.map(t => [t[0] - .12, t[1]]), [3.4, -.75]])); }
    if (CH >= 6) { // passages: tight above, big rooms joined by shafts below
      let a = '', b = ''; const z = rnd(9973);
      for (let h = 8.55; h > 4.7; h -= .34) { const w = across(h) - .35; let x = -w; while (x < w - .25) { const l = .2 + z() * .7; a += `M${S2(x, h)}L${S2(Math.min(w, x + l), h)}`; if (z() > .35) a += `v${(.34 * UU).toFixed(1)}`; x += l + .12; } }
      if (CH >= 8) for (let h = 4.1; h > .4; h -= .95) { const w = across(h) - .5; for (let x = -w; x < w - .7; x += 1.25) { b += `M${S2(x, h)}h${.85 * UU}v${.55 * UU}h${-.85 * UU}z`; if (z() > .3) b += `M${S2(x + .42, h - .55)}v${.4 * UU}`; } }
      p('pass', a); if (b) p('hallw', b);
    }
    p('cryptw', CH >= 7 ? `M${S2(2.1, -.2)}h${UU}v${.5 * UU}h${-UU}z` : '');
    if (CH >= 20) p('drain', `M${S2(-4.3, .22)}L${S2(-1, .22)}`);
    if (CH >= 14) p('breach', `M${S2(6.25, -.5)}L${S2(3.1, -.45)}`);
    if (CH >= 8) p('rule', `M${S2(2.6, BOWL)}h${.45 * UU}`);
    if (CH >= 14 && CH < 26) p('sub5', `M${S2(6.25, -.5)}Q${S2(6.35, -.4)} ${S2(6.7, -.4)}Q${S2(7.15, -.42)} ${S2(7.2, -.5)}Q${S2(7.1, -.6)} ${S2(6.7, -.6)}Q${S2(6.35, -.6)} ${S2(6.25, -.5)}z`);
    if (LOST) p('gone', `M${S2(.75, BOWL + .02)}L${S2(2.35, BOWL + .5)}L${S2(2.72, 8.9)}L${S2(2.9, 6.9)}L${S2(2.1, 7.7)}L${S2(1.5, 8)}z`);
    return s;
  },
};
