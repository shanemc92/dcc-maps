/* Floor 1 map: data first, then the app. Plain SVG, no libraries.
   Every fact is a [chapter, text] pair and the chapter is what gates it.
   Positions are in miles: x runs east from Carl's entrance, y runs north.
   conf: b = the book says where, w = worked out from the book's directions and distances, g = a guess inside the right area. */
const MAX = 27;
const CX = 13, CY = -8, R = .955; // the boss maze: a quarter turn is a mile and a half (ch21, ch22), so the radius is 1.5 / (pi / 2)
const at = (deg, r = R) => [CX + r * Math.sin(deg * Math.PI / 180), CY + r * Math.cos(deg * Math.PI / 180)]; // clockwise from north

const HOODS = [
  { id: 'gob', name: 'Goblins', x: 0, y: 0, ch: 15, col: '#4f8f3a', conf: 'b', why: [[15, 'Directly west of the Hoarder\'s neighborhood, right where Carl came in.']], notes: [
    [15, 'Runs north from the main corridor, behind the alley with the neon sign. Level 2 goblins, level 5 Bomb Bards, engineers, and two level 7 shamankas.'],
    [15, 'Rory the shamanka says goblins, gnolls, rat-kin and a few others are kings of this borough.'],
    [18, 'With the chieftain dead and the workshop wrecked, Carl leaves by the north before the rest of the clan gets back.']] },
  { id: 'hoa', name: 'Scatterers', x: 1, y: 0, ch: 12, col: '#9a6b35', conf: 'b', why: [[12, 'The map the boss dropped covers about a square mile.'], [15, 'The south-east corner of its square.']], notes: [
    [8, 'Rats and giant cockroaches, more of them the closer you get to the nest.'],
    [12, 'The Neighborhood Map fills in about a square mile at once, with several tutorial guilds and hardly any monsters left.'],
    [15, 'Monsters do not come back once a neighborhood boss is dead, though the ones next door start to wander in.']] },
  { id: 'sli', name: 'Slimes', x: 1, y: 1, ch: 15, col: '#3f9a7a', conf: 'w', why: [[15, 'They start near the northern edge of the Hoarder\'s neighborhood, so this is the next one north.']], notes: [
    [15, 'Even a level 2 green slime eats through Carl\'s glove and jacket sleeve. He turns back and gives the whole neighborhood a wide berth.']] },
  { id: 'rot', name: 'Rot stickers', x: 0, y: 1, ch: 19, col: '#6a5a86', conf: 'w', why: [[19, 'Carl heads north out of the goblins into the next neighborhood over (ch18), and rests halfway through it.']], notes: [
    [19, 'Small black blobs that run along the walls and ceilings, stick to you and explode. About half a mile from the safe room to the next main corridor.'],
    [20, 'Halls too narrow and bumpy for the chopper.']] },
  { id: 'lla', name: 'Bad llamas', x: 0, y: -1, ch: 15, col: '#a8482e', conf: 'w', why: [[15, 'Across the main corridor from the goblins. Donut points south to it from the goblins\' alley.']], notes: [
    [8, 'The first one gallops out of a thin alley spitting lava, and drops the meth.'],
    [16, 'Donut tells the goblins where the drugs came from: one neighborhood over, across the road. They ride out to raid it.']] },
  { id: 'vin', name: 'Vine creepers', x: 3, y: 1, ch: 20, col: '#5f8a2c', conf: 'g', why: [[20, 'Frank puts it about three miles east of the rot sticker safe room. Exact block unknown, and Frank lies about plenty.']], notes: [
    [20, 'Frank says the whole block round this rest area is overrun with thorny plants that eat people.']] },
  { id: 'dem', name: 'Cleared: skin-suit demon', x: CX + 1, y: CY, ch: 22, col: '#7d4660', conf: 'g', why: [[22, 'One of the "next two quadrants" the Meadow Lark group cleared. Which side it lies on is a guess.']], notes: [
    [22, 'Its neighborhood boss was a giant demon man in a suit made of skin, killed by the others from Brandon\'s group.']] },
  { id: 'cry', name: 'Cleared: floating crystal', x: CX + 1, y: CY + 1, ch: 22, col: '#4a6f96', conf: 'g', why: [[22, 'The second cleared quadrant. Which side it lies on is a guess.']], notes: [
    [22, 'Its boss was a floating crystal. It shattered after a few hits from Brandon\'s hammer, which is where all four got their star.']] },
  { id: 'tro', name: 'Troglodytes', x: CX, y: CY + 1, ch: 22, col: '#3d8a8a', conf: 'w', why: [[22, 'The area after the two cleared quadrants, next to the Taco Bell.'], [23, 'Carl heads north from the camp, then turns a corner into it.']], notes: [
    [22, 'Lizard creatures that jump, bite and poison. Brandon\'s group left them alone after he nearly died.'],
    [23, 'Troglodyte Pygmies (level 2), Bashers (3) and Virtuosos (4), whose tongues reach nearly fifteen feet.']] },
  { id: 'axe', name: 'Axebeaks', x: CX + 1, y: CY - 2, ch: 27, col: '#8a7a35', conf: 'w', why: [[27, 'Far to the south-east on the zoomed-out map, on the edge of the arena.']], notes: [
    [27, 'Nobody has been here. The Borough Field Guide from the boss fills in what lives in each quadrant: this one is level 2 to 5 axebeaks.']] },
];

const PLACES = [
  { id: 'ent', kind: 'stairs', x: 0, y: 0, ch: 1, big: 1, lab: [[1, 'The way in']], conf: 'b', why: [[1, 'Less than a hundred feet from Carl\'s building in Seattle.'], [15, 'On the very western edge of the map. His apartment was a little over half a mile from Puget Sound.']], plan: 'hall', planCh: 2, notes: [
    [1, 'A spotlight bursts out of the ground where a thrift store stood, warm air pouring out. Carl sees another beam about a mile off and a few more across the city.'],
    [2, 'An ornate iron staircase wide enough for twenty people side by side, down to a marble floor and carved double doors about thirty feet tall and as wide.'],
    [2, 'The doors open on the main corridor and slam shut behind him.']] },
  { id: 'sig', kind: 'sign', x: .1, y: .035, ch: 2, lab: [[2, 'Neon sign and alley']], conf: 'w', why: [[2, 'About a hundred metres down the main corridor, by the first side alley.'], [15, 'It is the way into the goblins, who lie north of the corridor.']], plan: 'hall', notes: [
    [2, 'A blinking neon arrow reads "Da Tutorial Guild". It is a trap: a goblin Murder Dozer roars out of the dark alley.'],
    [15, 'Still blinking when Carl comes back on purpose, this time with a Goblin Pass.']] },
  { id: 'gu1', kind: 'guild', x: .3, y: -.1, ch: 2, big: 1, lab: [[2, 'Mordecai\'s guild']], conf: 'w', why: [[2, 'Past the alley to a three-way junction, then right, just before the next junctions.'], [15, 'Heading east, a right turn is south, and Donut points south from the goblins\' alley to where the dozer blew up.']], plan: 'guild', notes: [
    [2, 'A plain wooden door in the green-lit side hall, with the real Tutorial Guild sign above it.'],
    [3, 'One room about the size of a classroom, one way in and out. A safe zone.'],
    [3, 'The Murder Dozer\'s boiler blows up about thirty metres down the hall and scorches the whole stretch.'],
    [8, 'From now on any tutorial guild Carl and Donut enter takes them back to this same room.']] },
  { id: 'llm', kind: 'mob', x: .66, y: -.05, ch: 8, lab: [[8, 'Bad llama alley']], conf: 'w', why: [[8, 'A thin, pitch-black alley off the main corridor, several junctions east.'], [15, 'The llamas live across the corridor from the goblins.']], notes: [
    [8, 'Donut fires blind down the alley and a level 3 bad llama comes galloping out.']] },
  { id: 'sa1', kind: 'safe', x: 1.5, y: .1, ch: 8, big: 1, lab: [[8, 'Safe room'], [9, 'Tally\'s safe room']], conf: 'w', why: [[8, 'Right beside the round cavern.'], [12, 'Less than 200 metres from the body, which lies on the edge of the main corridor.']], plan: 'fast', planCh: 9, notes: [
    [9, 'A whole fast food restaurant from somewhere that writes in what looks like Polish, playground and all. The windows show solid wall.'],
    [9, 'Run by Tally, a Bopca Protector. Free rooms, and he cooks anything.'],
    [14, 'Carl and Donut watch the first episode here.']] },
  { id: 'hoa', kind: 'boss', x: 1.66, y: .22, ch: 8, big: 1, lab: [[8, 'Round cavern'], [11, 'The Hoarder\'s lair']], conf: 'w', why: [[8, 'Just past the safe room entrance.'], [10, 'A couple of curves of the halls from the safe room door.']], plan: 'hoard', planCh: 11, bossCh: 11, notes: [
    [10, 'A large round room, about 1,500 square feet, behind a grimy door with an old notice in Spanish.'],
    [11, 'Neighborhood boss, level 7. The room is packed to the ceiling with rubbish. The door re-forms and bars itself until someone wins.'],
    [12, 'Drops the Neighborhood Map.']] },
  { id: 'gu2', kind: 'guild', x: 1.42, y: .36, ch: 12, lab: [[12, 'Tutorial guild']], conf: 'g', why: [[12, 'About a quarter of a mile from the lair, direction not given.']], notes: [
    [12, 'The closest of several in this neighborhood. Opens on Mordecai\'s room.']] },
  { id: 'reb', kind: 'x', x: 1.38, y: .03, ch: 12, lab: [[12, 'Rebecca W\'s body']], conf: 'w', why: [[12, 'On the very edge of the neighborhood, by the main corridor, less than 200 metres from the safe room. Drawn on the southern side, but the eastern corridor would fit too.']], notes: [
    [12, 'An X twice the normal size, pulsing: a dead crawler.'],
    [13, 'Leaning against a wall just off the main corridor, shot by Crawler Frank Q and stripped of everything but an apple core.']] },
  { id: 'sli', kind: 'mob', x: 1.55, y: 1.03, ch: 15, lab: [[15, 'First slimes']], conf: 'w', why: [[15, 'Near the northern edge of the Hoarder\'s neighborhood.']], notes: [[15, 'Where Carl loses a glove and a sleeve, and turns back.']] },
  { id: 'wor', kind: 'sign', x: .4, y: .48, ch: 15, big: 1, lab: [[15, 'Goblin workshop'], [18, 'Wrecked workshop']], conf: 'g', why: [[15, 'North from the alley, a few turns in. Exact spot not given.']], plan: 'shop', notes: [
    [15, 'A large room with a huge steam engine, six Murder Dozers, a mountain of coal and the boss room door at the far end.'],
    [16, 'Carl trades the meth for a steam-powered Copper Chopper with a sidecar. The goblins ride off to raid the llamas.'],
    [17, 'Carl and Donut strip it, then send a cart of black powder into the boss room.'],
    [18, 'The north side is a fifteen-foot wall of burning coal, which cuts off the lair.']] },
  { id: 'chi', kind: 'boss', x: .4, y: .64, ch: 15, big: 1, lab: [[15, 'Another boss room'], [17, 'Goblin chieftain\'s lair']], conf: 'w', why: [[15, 'Beyond the door at the end of the workshop.'], [18, 'The burning coal by the boss room door fills the workshop\'s north side, so the lair is to the north.']], plan: 'shop', notes: [
    [15, 'On the minimap it is almost the same shape as the Hoarder\'s room.'],
    [18, 'Boss killed from several rooms away. The room also held babies, pregnant goblins and old ones. The Neighborhood Map is out of reach behind the fire.']] },
  { id: 'sa2', kind: 'safe', x: .5, y: 1.5, ch: 19, big: 1, lab: [[19, 'Waiting-room safe room']], conf: 'w', why: [[19, 'Halfway through the rot stickers\' neighborhood, about half a mile from the next main corridor.']], plan: 'wait', notes: [
    [19, 'A dingy waiting room, like a small bus station. No attendant, and one experience cookie each per day.'],
    [20, 'Frank Q and Maggie My try to shoot Carl and Donut here. Violence in a safe room freezes the attacker for about 100 seconds.']] },
  { id: 'rat', kind: 'x', x: .43, y: 1.74, ch: 20, lab: [[20, 'Booby-trapped rat']], conf: 'g', why: [[20, 'Somewhere on the run from the safe room to the main corridor.']], notes: [
    [20, 'Carl hides lit dynamite in a dead rat\'s inventory, for anyone who stops to loot it.'],
    [21, 'He gets no notice that it ever went off.']] },
  { id: 'cho', kind: 'sign', x: .45, y: 2, ch: 20, lab: [[20, 'Chopper\'s first ride']], conf: 'w', why: [[20, 'The closest main corridor to the safe room. North, since they came in from the south.']], notes: [
    [20, 'Carl and Donut reach the wide corridor, unpack the chopper and head east.']] },
  { id: 'fra', kind: 'safe', x: 3.5, y: 1.55, ch: 20, lab: [[20, 'Restaurant rest area']], conf: 'g', why: [[20, 'About three miles east of the rot sticker safe room, according to Frank.']], notes: [
    [20, 'A rest area with a restaurant. Frank says the block is now overrun with creeping plants.']] },
  { id: 'wal', kind: 'gate', x: 4, y: 2, ch: 21, big: 1, lab: [[21, 'The wall']], conf: 'w', why: [[21, 'One junction east along the main corridor. Carl reckons Lake Washington is overhead.']], notes: [
    [21, 'The corridor stops dead, with only north and south to choose from. Proof that the floor does not really circle the planet.'],
    [21, 'They go south, roughly under the I-5, for a short time until passages east start again.']] },
  { id: 'res', kind: 'mob', x: 6.3, y: -2, ch: 21, lab: [[21, 'Scat Thug restroom']], conf: 'g', why: [[21, 'Somewhere on the hours of driving. No distance given.']], notes: [
    [21, 'A bathroom just off the main corridor. Knee-high raccoon-headed Scat Thugs, level 3, wait about twenty feet in.'],
    [21, 'Carl learns that the faster you drive, the less of the map you see.']] },
  { id: 'goa', kind: 'sign', x: 9, y: -2, ch: 21, big: 1, lab: [[21, 'Spray-painted sign']], conf: 'b', why: [[21, 'The sign puts the stairs two crossroads east and three south.']], notes: [
    [21, 'Red paint, only hours old: two crossroads east, three south, stairs and people. Dead chilly goats lie in the halls beside it.'],
    [22, 'The farthest west Brandon and Chris went. The others split off here and kept going towards Seattle. None came back.']] },
  { id: 'tee', kind: 'sign', x: CX, y: CY + R, ch: 21, big: 1, lab: [[21, 'T-junction']], conf: 'b', why: [[21, 'Where the sign\'s directions end. The stairwell is directly south, and the east and west roads curve away round a huge circle.']], notes: [
    [21, 'An arrow on the floor points left, which is east. A second sign says the camp is a mile and a half on, and not to go deeper.']] },
  { id: 'por', kind: 'gate', x: at(15)[0], y: at(15)[1], ch: 21, lab: [[21, 'Half-open portcullis']], conf: 'b', why: [[21, 'About a quarter of a mile round from the T-junction, on the right.']], notes: [
    [21, 'A rounded gate lifted halfway, looking in on another ring. Something the size of the hall rolls past.'],
    [22, 'Three more like it on the way to the camp. They look like doors but are shielded: arrows bounce off, and a finger meets something like thick clay.']] },
  { id: 'cam', kind: 'camp', x: at(90)[0], y: at(90)[1], ch: 22, big: 1, lab: [[22, 'Meadow Lark camp']], conf: 'b', why: [[22, 'A full quarter turn round the circle from the T-junction, at the end of another main corridor.']], plan: 'arena', planCh: 26, notes: [
    [22, 'About forty people, most of them elderly residents of an eldercare home in Wenatchee, camped by a drawbridge.'],
    [22, 'The only real way in: a short bridge and a gate about three times the size of the others, then a round courtyard with three exits.'],
    [22, 'Most of the firefighters, police and others who came down with them went in first. The gates shut, and about five minutes later they were gone.']] },
  { id: 'ram', kind: 'stairs', x: CX + 1.3, y: CY, ch: 22, lab: [[22, 'Meadow Lark\'s way in']], conf: 'w', why: [[22, 'Just round the corner from the camp, off the corridor that meets the circle there.']], notes: [
    [22, 'The entrance opened in the street outside the home in Wenatchee. The stairs turned into a long, easy ramp for Agatha\'s shopping cart, then for the wheelchairs.'],
    [23, 'The people who fell in at the start died near here. Rats have eaten what was left.']] },
  { id: 'waf', kind: 'safe', x: CX + 1.8, y: CY - .28, ch: 22, lab: [[22, 'Waffle House safe room']], conf: 'g', why: [[22, 'About a mile from the camp, direction not given.']], notes: [
    [22, 'A Waffle House from Alabama. Holds thirty and is full. Those inside have voted to stay.'],
    [27, 'Chris runs back to tell them the way down is open.']] },
  { id: 'can', kind: 'safe', x: CX + 1.62, y: CY + 1.15, ch: 22, lab: [[22, 'Candy machine room']], conf: 'g', why: [[22, 'Nearer than the Taco Bell. No direction given.']], notes: [
    [22, 'Nothing but a vending machine: one foul sweet a day, for +1 dexterity for ten minutes.']] },
  { id: 'jui', kind: 'boss', x: CX + .5, y: CY + 1.6, ch: 23, big: 1, lab: [[23, 'The gym'], [24, 'The Juicer\'s gym']], conf: 'g', why: [[23, 'Somewhere in the troglodytes\' neighborhood.']], plan: 'gym', planCh: 24, bossCh: 24, notes: [
    [23, 'A long rectangle with a smaller room at the entrance, behind automatic glass doors. Open 24 hours.'],
    [24, 'Neighborhood boss, level 9: a bodybuilder merged with a troglodyte, throwing flaming weights.'],
    [25, 'Drops another Neighborhood Map. Carl takes every weight and bench he can lift.']] },
  { id: 'gu3', kind: 'guild', x: CX + .78, y: CY + 1.42, ch: 25, lab: [[25, 'Tutorial guild']], conf: 'g', why: [[25, 'Near the gym. Brandon mentions a couple in the area (ch22).']], notes: [
    [25, 'Mordecai\'s room again. He will not say what the borough boss is, only that there are always clues.']] },
  { id: 'tac', kind: 'safe', x: CX + .8, y: CY + 2.12, ch: 22, big: 1, lab: [[22, 'Taco Bell safe room']], conf: 'g', why: [[22, 'Next to the lizards, farther on than the candy machine.']], notes: [
    [22, 'A Taco Bell from Peru with full facilities, coffee and good beer.'],
    [26, 'Run by Sebastian, another Bopca. Carl and Donut watch the third episode here.']] },
  { id: 'sta', kind: 'down', x: CX, y: CY, ch: 21, big: 1, lab: [[21, 'Stairwell to floor 2']], conf: 'b', why: [[21, 'Directly south of the T-junction, in the middle of the circle.']], plan: 'arena', planCh: 26, notes: [
    [21, 'A white square on the minimap, just in range from the T-junction.'],
    [22, 'Mistress Tiatha, Brandon\'s guide, says every borough and city boss has a stairwell for the first four or five floors.'],
    [26, 'A bright light in the middle of the dome, behind a red forcefield until the boss is dead.'],
    [27, 'It is a long ramp rather than stairs. At the bottom is a carved door like the one at the way in.']] },
  { id: 'bos', kind: 'boss', x: at(225, .56)[0], y: at(225, .56)[1], ch: 21, big: 1, lab: [[21, 'Borough boss'], [26, 'The Ball of Swine']], conf: 'b', why: [[21, 'It rolls round the rings of the maze, so this is just a spot inside.']], plan: 'arena', planCh: 26, notes: [
    [21, 'Pink, fleshy, fast, and as big as the hall it rolls through. The walls shake.'],
    [26, 'Borough boss, level 15: dozens of tusklings in evening wear packed into one rolling ball. Walls rise and sink to steer it.'],
    [26, 'It is jammed against the ceiling with a fort made of goblin tables and gym equipment, and bursts.'],
    [27, 'Drops the Borough Field Guide, which names the monsters in the quadrants round the arena.']] },
];

const STORY = [
  [1, 'Every building is pulled into the ground. Carl and Donut, freezing, head for the nearest light.', 'ent'],
  [2, 'Down the stairs, into a goblin trap, and through the right-hand hall to the real tutorial guild.', 'gu1'],
  [3, 'Carl kills the Murder Dozer\'s crew and dives back into the guild as it explodes.', 'gu1'],
  [8, 'East along the main corridor. A bad llama, then off into the back halls, hours of rats and Scatterers.', 'llm'],
  [9, 'First safe room: Tally\'s restaurant.', 'sa1'],
  [10, 'The cockroach nest next door gets a stick of dynamite.', 'hoa'],
  [11, 'It is a boss room. The Hoarder dies.', 'hoa'],
  [12, 'The boss\'s map shows the whole neighborhood, and a body on its edge.', 'gu2'],
  [13, 'Rebecca W was killed by another crawler, Frank Q.', 'reb'],
  [14, 'The first episode airs and the stairs open. None nearby.', 'sa1'],
  [15, 'Slimes to the north, so back to the start and into the goblins, pass in hand. Carl works out the grid.', 'wor'],
  [16, 'A chopper for two baggies of llama meth.', 'wor'],
  [17, 'A cart bomb for the goblin chieftain.', 'chi'],
  [18, 'North, away from what they did.', 'chi'],
  [19, 'Rest among the rot stickers.', 'sa2'],
  [20, 'Frank and Maggie attack. A run to the main corridor, and the chopper.', 'cho'],
  [21, 'East to a wall, south, then hours east to a painted sign and a giant circle.', 'goa'],
  [22, 'The Meadow Lark group: forty people who cannot get past the borough boss.', 'cam'],
  [23, 'Signs painted over, then north into the troglodytes.', 'jui'],
  [24, 'The Juicer.', 'jui'],
  [25, 'Mordecai hints, and Carl starts looking for clues.', 'gu3'],
  [26, 'Six crawlers and Agatha go through the big gate.', 'bos'],
  [27, 'The way down is open.', 'sta'],
];

const RULES = [
  [1, 'There are 150,000 ways in worldwide, open for one hour, and 75,000 ways down to floor 2. The count halves on each floor.'],
  [1, 'Crawlers get five days before the floor is destroyed with everything left on it.'],
  [2, 'Main corridors are as wide and tall as the thirty-foot entrance doors, like a two-lane road tunnel, and lit by torches. Side halls range from road width with a fifteen-foot ceiling to tight alleys, and glow with green lichen.'],
  [4, 'Your map only shows where you have been, about twenty metres either side.'],
  [4, 'Mordecai says the floor is almost the size of the planet\'s surface but is not all connected, so nobody walks to China.'],
  [5, 'Safe rooms show on the map as soon as you are close enough, explored or not.'],
  [8, 'There is a bathroom door about every quarter of a mile. Each is a different real-world door that opens on the same tiny room.'],
  [8, 'Tutorial guilds are scattered about, but always lead you back to your own guide.'],
  [9, 'Safe rooms are real places lifted whole from the surface and set into the rock.'],
  [12, 'Bosses run Neighborhood, Borough, City, Province, Country, Floor. The last three do not appear on the first three floors.'],
  [14, 'Zoomed right out, the map covers a little over a square mile. In normal view, a quarter of that.'],
  [14, 'The stairs down only appear after the first episode, about thirty hours after the doors close.'],
  [15, 'The floor is a grid of equal squares with main corridors as the borders. Each square holds four neighborhoods, twisty and maze-like inside.'],
  [15, 'It is a squeezed, tidier copy of the city overhead.'],
  [21, 'The emptier the land above, the emptier the floor: fewer guilds, no people, though bathrooms and rest areas carry on.'],
  [22, 'Borough and city bosses have a stairwell on the early floors. Others are scattered at random.'],
  [25, 'Most stairs are not guarded, according to Mordecai.'],
];

const CHECKS = [
  [15, 'fits', 'The start area. Three neighborhoods fall into one square: the Hoarder in the south-east corner, goblins to her west, slimes to her north.'],
  [19, 'fits', 'Rot stickers, north of the goblins, fill the last corner. Halfway through a mile-wide neighborhood leaves half a mile to the next corridor, which is what Carl reads off his map.'],
  [14, 'sum', 'At 75,000 stairwells for about 200 million square miles, that is one for every 2,700 square miles or so, or roughly 50 miles apart. Carl is right to worry.'],
  [11, 'odd', 'The Hoarder\'s room is about 1,500 square feet (ch10), which is a circle some 13 metres across. She lands twenty metres in front of Carl.'],
  [21, 'fits', 'Frank\'s rest area is about three miles east (ch20), and the wall comes after one junction. With squares two miles wide the wall is about four miles in, so there is room for it.'],
  [21, 'fits', 'Seattle really is only about three or four miles wide between Puget Sound and Lake Washington, which matches the wall.'],
  [22, 'odd', 'Mordecai says stairs are not guarded until floor 4 (ch4). Mistress Tiatha says borough and city bosses have them from the start, and this one does.'],
  [22, 'odd', 'The size of the circle does not settle. A quarter turn of a mile and a half makes it nearly two miles across, but the stairwell is in range of a map that shows about a square mile (ch14).'],
  [27, 'odd', 'With the walls down the arena is called the size of a quadrant (ch26) and fits on the zoomed-out map with its neighbors showing, which points to about one mile. The map here follows the painted sign.'],
  [25, 'fits', 'About a hundred miles (ch22) at about twenty miles an hour (ch21) is five hours. Carl gets an achievement for riding over five hours.'],
];

// Carl and Donut's route. Turns inside a neighborhood are made up; the order and the ends are not.
const ROUTE = [
  [2, [[0, 0], [.1, 0], [.3, 0], [.3, -.1]]],
  [8, [[.3, -.1], [.3, 0], [.66, 0], [.98, 0], [1.08, .16], [1.12, .5], [1.28, .56], [1.3, .24], [1.5, .1]]],
  [10, [[1.5, .1], [1.6, .12], [1.66, .22]]],
  [12, [[1.66, .22], [1.56, .34], [1.42, .36]]],
  [13, [[1.42, .36], [1.36, .2], [1.38, .03], [1.5, .1]]],
  [15, [[1.5, .1], [1.72, .5], [1.55, 1.03], [1.62, .6], [1.46, 0], [.1, 0], [.1, .16], [.22, .3], [.4, .48]]],
  [17, [[.4, .48], [.3, .4], [.2, .5]]],
  [18, [[.2, .5], [.18, .8], [.26, 1]]],
  [19, [[.26, 1], [.24, 1.25], [.5, 1.5]]],
  [20, [[.5, 1.5], [.43, 1.74], [.45, 2]]],
  [21, [[.45, 2], [3.96, 2], [3.96, -2], [6.3, -2], [9, -2], [CX, -2], at(0), at(8), at(15)]],
  [22, [at(15), at(30), at(45), at(60), at(75), at(90)]],
  [23, [at(90), [CX + 1.3, CY], [CX + 1.12, CY + .7], [CX + .9, CY + 1.2], [CX + .5, CY + 1.6]]],
  [25, [[CX + .5, CY + 1.6], [CX + .78, CY + 1.42]]],
  [26, [[CX + .78, CY + 1.42], [CX + .8, CY + 2.12], [CX + 1.05, CY + 1.2], [CX + 1.2, CY + .5], at(90), at(90, .7), at(75, .56)]],
  [27, [at(75, .56), [CX, CY]]],
];

const KIND = { stairs: 'Way in', sign: 'Landmark', guild: 'Tutorial guild (safe zone)', mob: 'Encounter', safe: 'Safe room', boss: 'Boss room', x: 'Body', gate: 'Barrier', camp: 'Camp', down: 'Stairwell down' };
const CONF = { b: 'The book says where', w: 'Worked out from the book', g: 'Right area, exact spot is a guess' };
const VIEWS = { start: [-.35, -1.1, 4.35, 2.35], drive: [3.4, -5.2, 9.6, 2.4], spiral: [CX - 1.3, CY - 1.4, CX + 2.35, CY + 2.45], all: [-.4, CY - 2.1, CX + 2.4, 2.4] };

/* ---------- room plans (shown on the Info card) ---------- */
const box = (x, y, w, h, c = 'f') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;
const txt = (x, y, t, a = 'middle') => t.split('|').map((s, i) => `<text x="${x}" y="${y + i * 12}" text-anchor="${a}">${s}</text>`).join('');
const PLANS = {
  hall: { w: 340, h: 190, cap: 'The first corridor. East is right. Left and right turns are as Carl runs.', svg: () =>
    box(48, 62, 292, 40, 'hall') + box(104, 6, 14, 56, 'dark') + box(196, 6, 12, 56, 'dark') + box(190, 102, 24, 88, 'hall lich') + box(214, 158, 126, 18, 'hall lich') + box(112, 158, 78, 18, 'hall lich')
    + [8, 16, 24, 32].map(x => box(x, 62, 6, 40, 'f')).join('') + box(44, 62, 5, 40, 'door') + box(212, 132, 5, 14, 'door') + txt(26, 52, 'stairs') + txt(66, 118, 'doors,|30 ft') + txt(122, 20, 'neon sign,|~100 m in', 'start') + txt(212, 20, 'tight, dark', 'start') + txt(262, 86, 'main corridor, torches') + txt(222, 122, 'side hall, lichen', 'start') + txt(222, 144, 'real tutorial guild', 'start') },
  guild: { w: 340, h: 200, cap: 'About the size of a classroom. Which wall holds the door is not given.', svg: () =>
    box(20, 16, 300, 168, 'room') + box(20, 70, 10, 44, 'warm') + box(34, 128, 62, 34) + box(60, 20, 90, 8) + box(28, 36, 8, 26) + box(158, 180, 26, 6, 'door') + '<ellipse class="f" cx="240" cy="92" rx="52" ry="32"/>' + box(222, 144, 56, 20)
    + txt(68, 96, 'fireplace') + txt(65, 149, 'bed') + txt(105, 44, 'shelves') + txt(240, 90, 'oval carpet,|scattered chairs') + txt(250, 158, 'desk') + txt(170, 174, 'only door') },
  fast: { w: 340, h: 230, cap: 'Three doors in all. The arrangement of the pieces is a guess.', svg: () =>
    box(10, 14, 214, 202, 'room') + box(224, 92, 106, 20, 'hall') + Array.from({ length: 10 }, (_, i) => box(228 + i * 10, 78, 9, 13) + box(228 + i * 10, 113, 9, 13)).join('') + box(14, 18, 206, 34) + box(14, 58, 130, 8) + box(18, 124, 78, 80) + box(104, 212, 34, 6, 'door') + box(104, 11, 34, 6, 'door x') + box(222, 94, 5, 16, 'door')
    + txt(60, 40, 'kitchen') + txt(172, 32, 'personal space|door (locked)') + txt(80, 82, 'counter, three screens above') + txt(57, 158, 'playground:|slide, tunnels,|ball pit') + txt(160, 140, 'booths') + txt(168, 206, 'way in') + txt(278, 70, 'rooms,') + txt(278, 142, 'ten a side') },
  hoard: { w: 340, h: 200, cap: 'Round, about 1,500 square feet, ceiling nearly as high as the main corridor.', svg: () =>
    '<circle class="room" cx="190" cy="100" r="88"/>' + box(30, 90, 74, 20, 'hall lich') + box(100, 88, 6, 24, 'door') + [[150, 45, 20], [220, 40, 24], [252, 96, 22], [215, 150, 26], [150, 152, 18], [180, 95, 14]].map(c => `<circle class="f" cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`).join('')
    + txt(64, 80, 'halls to the|') + txt(64, 126, 'safe room') + txt(190, 78, 'rubbish piles,|15 ft and up') + txt(238, 124, 'boss rises here') },
  shop: { w: 340, h: 250, cap: 'North is up. The lair behind it matches the Hoarder\'s room in size and shape. Which far corner the coal was in is a guess.', svg: () =>
    '<circle class="room" cx="170" cy="46" r="42"/>' + box(40, 92, 260, 140, 'room') + box(156, 86, 28, 7, 'door') + box(44, 112, 38, 92) + box(86, 176, 16, 24, 'warm') + Array.from({ length: 6 }, (_, i) => box(262, 100 + i * 21, 32, 17)).join('') + '<path class="dark" d="M44 96h70l-18 14H44z"/>' + box(130, 140, 34, 16) + box(180, 160, 34, 16) + box(140, 188, 34, 16) + box(156, 229, 28, 6, 'door')
    + txt(170, 44, 'chieftain\'s|lair') + txt(63, 152, 'steam|engine') + txt(108, 212, 'powder', 'start') + txt(118, 108, 'coal', 'start') + txt(252, 136, 'six Murder|Dozers', 'end') + txt(170, 134, 'work tables') + txt(170, 246, 'way in') },
  wait: { w: 340, h: 190, cap: 'Like a small bus station waiting room. Positions along the walls are a guess, apart from the row of cots.', svg: () =>
    box(16, 16, 230, 158, 'room') + box(246, 78, 78, 24, 'hall') + box(256, 56, 26, 20) + box(288, 56, 26, 20) + Array.from({ length: 7 }, (_, i) => box(24 + i * 31, 22, 27, 40, i < 5 ? 'f' : 'dash')).join('') + box(60, 150, 90, 8) + box(180, 118, 34, 18) + box(16, 92, 5, 26, 'door')
    + txt(100, 78, 'five curtained cots') + txt(214, 78, 'two empty') + txt(105, 142, 'three screens') + txt(197, 114, 'cookies') + txt(30, 108, 'exit', 'start') + txt(286, 118, 'bathrooms') },
  gym: { w: 340, h: 190, cap: 'A small front room, then a long rectangle. Smaller than the other boss rooms.', svg: () =>
    box(10, 58, 76, 74, 'room') + box(86, 16, 244, 158, 'room') + box(8, 82, 5, 28, 'door') + box(30, 66, 38, 14) + box(80, 86, 12, 22, 'dash') + box(324, 30, 5, 128, 'glass') + box(276, 60, 26, 60) + box(110, 28, 30, 18) + box(160, 28, 30, 18) + box(110, 140, 30, 18) + box(160, 140, 30, 18) + box(200, 84, 30, 18) + box(222, 14, 26, 5, 'door')
    + txt(48, 98, 'desk,|turnstile') + txt(48, 150, 'sliding|glass doors') + txt(150, 76, 'machines') + txt(289, 48, 'boss,') + txt(289, 136, 'weight rack') + txt(318, 90, 'mirror', 'end') + txt(236, 34, 'store room') },
  arena: { w: 340, h: 300, cap: 'Boss maze. How many rings there are is a guess: walls rise and sink during the fight, then all drop.', svg: () =>
    [132, 106, 80, 54].map((r, i) => `<circle class="${i ? 'ringp' : 'ringo'}" cx="150" cy="150" r="${r}"/>`).join('') + '<circle class="field" cx="150" cy="150" r="26"/>' + box(143, 143, 14, 14, 'down') + box(272, 138, 22, 24, 'door') + '<circle class="room" cx="256" cy="150" r="17"/>' + box(294, 140, 40, 20, 'hall') + box(140, 0, 20, 18, 'hall')
    + [15, 33, 51, 69].map(a => `<circle class="gt" cx="${150 + 132 * Math.sin(a * Math.PI / 180)}" cy="${150 - 132 * Math.cos(a * Math.PI / 180)}" r="4"/>`).join('') + box(96, 192, 16, 16, 'dash')
    + txt(150, 190, 'stairs behind|a forcefield') + txt(236, 182, 'courtyard,|three exits') + txt(312, 132, 'bridge') + txt(166, 12, 'T-junction', 'start') + txt(250, 46, 'four small|gates', 'start') + txt(104, 224, '15 ft switch|square') },
};

/* ---------- app ---------- */
const $ = id => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };
let CH = 1, TAB = 'story', SEL = null, REGION = '', view = { k: 1, x: 0, y: 0 }, anim = 0;
{ const s = +store.get('floor1-ch'); if (s >= 1 && s <= MAX) CH = Math.floor(s); }
const U = 100, svg = $('map'), world = $('world');
const upto = a => a.filter(n => n[0] <= CH), last = a => { const u = upto(a); return u.length ? u[u.length - 1][1] : ''; };
const kindOf = p => p.bossCh > CH ? 'mob' : p.kind; // a boss room is not marked as one until the book says so
const nameOf = p => p.name || last(p.lab), byId = {};
PLACES.forEach(p => byId['p:' + p.id] = p); HOODS.forEach(h => byId['h:' + h.id] = h);
const pt = ([x, y]) => (x * U).toFixed(1) + ' ' + (-y * U).toFixed(1), line = a => 'M' + a.map(pt).join('L');

// A made-up maze for texture inside a neighborhood (depth-first, fixed seed, so it never changes)
function maze(seed, n = 9) {
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, seen = new Set([0]), st = [0]; let d = '';
  while (st.length) {
    const c = st[st.length - 1], x = c % n, y = c / n | 0;
    const o = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n && !seen.has(b * n + a));
    if (!o.length) { st.pop(); continue; }
    const [a, b] = o[rnd() * o.length | 0], g = U / n; d += `M${(x + .5) * g} ${(y + .5) * g}L${(a + .5) * g} ${(b + .5) * g}`; seen.add(b * n + a); st.push(b * n + a);
  }
  return d;
}
const MAZE = Object.fromEntries(HOODS.map((h, i) => [h.id, maze(4242 + i * 977)]));

const GL = {
  stairs: '<rect x="-9" y="-9" width="18" height="18" rx="3" fill="#ffb35c" stroke="#000" stroke-width="2"/><path d="M-5 5v-3h3v-3h3v-3h4" fill="none" stroke="#000" stroke-width="2"/>',
  down: '<rect x="-10" y="-10" width="20" height="20" fill="#fff" stroke="#000" stroke-width="2"/><path d="M0 -5V4M-4 1L0 5L4 1" fill="none" stroke="#000" stroke-width="2.4"/>',
  guild: '<circle r="9" fill="#ffd400" stroke="#000" stroke-width="2"/><path d="M-4 4V-1L0 -5L4 -1V4z" fill="#000"/>',
  safe: '<circle r="9" fill="#3fd06a" stroke="#000" stroke-width="2"/><path d="M-4 0L-1 3L4 -3" fill="none" stroke="#000" stroke-width="2.4"/>',
  boss: '<path d="M0 -11L11 0L0 11L-11 0z" fill="#ec2a23" stroke="#000" stroke-width="2"/><path d="M0 -5V2M0 4.5V6" stroke="#fff" stroke-width="2.6"/>',
  mob: '<circle r="6" fill="#ec2a23" stroke="#000" stroke-width="2"/>',
  x: '<path d="M-6 -6L6 6M6 -6L-6 6" stroke="#000" stroke-width="6"/><path d="M-6 -6L6 6M6 -6L-6 6" stroke="#ff7b74" stroke-width="3"/>',
  sign: '<rect x="-8" y="-6" width="16" height="12" rx="2" fill="#c9d3d8" stroke="#000" stroke-width="2"/><path d="M-4 0H4" stroke="#000" stroke-width="2"/>',
  gate: '<rect x="-7" y="-7" width="14" height="14" fill="#8a8f96" stroke="#000" stroke-width="2"/><path d="M-2.5 -6V6M2.5 -6V6" stroke="#000" stroke-width="1.6"/>',
  camp: '<circle r="9" fill="#4aa3ff" stroke="#000" stroke-width="2"/><path d="M-5 4L0 -5L5 4z" fill="#000"/>',
  me: '<circle r="7" fill="#fff"/><circle r="5" fill="#ffd400" stroke="#000" stroke-width="1.5"/>',
};

function draw() {
  const art = [], seg = (c, a) => art.push(`<path class="${c}" d="${line(a)}"/>`);
  if (CH >= 15) { // the grid Carl works out
    for (const x of [2]) seg('fogart', [[x, -2], [x, 2.3]]);
    for (const y of [-2, 0, 2]) seg('fogart', [[0, y], [4, y]]);
  }
  if (CH >= 21) {
    seg('fogart', [[4, -2], [4, 2.3]]);
    for (const x of [9, 11, 13, 15]) seg('fogart', [[x, x === 13 ? CY + R : CY - 2], [x, -1.7]]);
    if (CH >= 22) seg('fogart', [[13, CY - R], [13, CY - 2]]);
    for (const y of [-2, -4, -6]) seg('fogart', [[8.6, y], [15.3, y]]);
    seg('fogart', [[8.6, CY], [CX - R, CY]]); seg('fogart', [[CX + R, CY], [15.3, CY]]); seg('fogart', [[8.6, CY - 2], [15.3, CY - 2]]);
  }
  const known = [];
  if (CH >= 2) known.push([[0, 0], [CH >= 8 ? 2 : .75, 0]]);
  if (CH >= 20) known.push([[.2, 2], [CH >= 21 ? 4 : 1.2, 2]]);
  if (CH >= 21) known.push([[4, 2.02], [4, -2], [4.5, -2]], [[8.6, -2], [13, -2], [13, CY + R]]);
  if (CH >= 22) known.push([[CX + R, CY], [CX + 2, CY]]);
  known.forEach(a => seg('art', a));
  let h = '';
  HOODS.forEach(n => { if (n.ch > CH) return; const id = 'h:' + n.id;
    h += `<g class="hood${n.conf === 'g' ? ' gs' : ''}${SEL === id ? ' on' : ''}" data-id="${id}" transform="translate(${n.x * U} ${-(n.y + 1) * U})"><rect x="3.5" y="3.5" width="${U - 7}" height="${U - 7}" fill="${n.col}"/><path d="${MAZE[n.id]}"/></g>`; });
  let e = `<path class="edge" d="${line([[0, 2.35], [0, -2.1]])}"/>`;
  if (CH < 15) e = '';
  if (CH >= 21) {
    e += `<path class="wallx" d="${line([[4.06, 2.3], [4.06, -1.93]])}"/>`;
    e += `<path class="brk" d="${line([[4.5, -2], [8.6, -2]])}"/>`;
    e += `<circle class="ringo" cx="${CX * U}" cy="${-CY * U}" r="${R * U}"/>` + [.77, .59, .41].map(r => `<circle class="ringp" cx="${CX * U}" cy="${-CY * U}" r="${r * U}"/>`).join('');
    (CH >= 22 ? [15, 33, 51, 69] : [15]).forEach(a => { const [x, y] = at(a); e += `<circle class="gt" cx="${x * U}" cy="${-y * U}" r="2.2"/>`; });
    if (CH >= 26) e += `<circle class="field" cx="${CX * U}" cy="${-CY * U}" r="${.16 * U}"/>`;
  }
  let r = ''; const segs = ROUTE.filter(s => s[0] <= CH), now = segs.length ? segs[segs.length - 1][0] : 0;
  segs.forEach(s => { r += `<path class="rt${s[0] === now ? ' now' : ''}" d="${line(s[1])}"/>`; });
  world.innerHTML = h + art.join('') + e + r;
  // markers and labels keep their size on screen
  const m = [], add = (id, x, y, html, label, o = {}) => m.push({ id, x: x * U, y: -y * U, html, label, ...o });
  if (CH >= 15) { add('', 0, 1.6, '', 'Map edge (Puget Sound above)', { cls: 'area', pr: 5, dy: 0, side: 1 }); }
  if (CH >= 21) { add('', 4.06, -.6, '', 'Lake Washington above', { cls: 'area', pr: 5, side: 1 }); add('', 6.55, -2.32, '', 'About 100 miles east, shortened', { cls: 'area', pr: 9 }); }
  HOODS.forEach(n => { if (n.ch <= CH) add('h:' + n.id, n.x + .5, n.y + .87, '', nameOf(n) + (n.conf === 'g' ? ' ?' : ''), { cls: 'hl', pr: 6 }); });
  PLACES.forEach(p => { if (p.ch <= CH) add('p:' + p.id, p.x, p.y, GL[kindOf(p)], nameOf(p) + (p.conf === 'g' ? ' ?' : ''), { pr: p.big ? 7 : 3, nw: p.ch === CH }); });
  if (segs.length) { const e2 = segs[segs.length - 1][1], q = e2[e2.length - 1]; add('', q[0], q[1], GL.me, 'Carl & Donut', { cls: 'me', pr: 8, me: 1 }); }
  else if (CH === 1) add('', .02, -.02, GL.me, 'Carl & Donut', { cls: 'me', pr: 8, me: 1 });
  const L = $('marks'); L.innerHTML = '';
  MARKS = m.map(o => {
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'mk ' + (o.cls || '') + (o.nw ? ' nw' : '') + (SEL && o.id === SEL ? ' on' : '')); if (o.id) g.dataset.id = o.id;
    const w = o.label.length * (o.cls === 'hl' || o.cls === 'me' ? 7.9 : 6.7) + 12;
    g.innerHTML = (o.html ? `<circle class="hit" r="20"/><g class="gl">${o.html}</g>` : '') + `<g class="tx"><rect x="0" y="-10" width="${w}" height="19" rx="4"/><text y="4.2" x="${w / 2}" text-anchor="middle">${o.label.replace('&', '&amp;')}</text></g>`;
    L.appendChild(g); return { ...o, g, t: g.querySelector('.tx'), w };
  });
  place();
}
let MARKS = [];

function place() { // pan and zoom, then give each label the first free side; labels with no room are dropped
  world.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.k})`);
  const W = svg.clientWidth, H = svg.clientHeight, used = [];
  // corners taken by buttons
  for (const el of document.querySelectorAll('.tools,.mapbtns')) { const a = el.getBoundingClientRect(), b = svg.getBoundingClientRect(); used.push([a.left - b.left, a.top - b.top, a.right - b.left, a.bottom - b.top]); }
  const far = view.k < 1.05;
  for (const o of MARKS) { o.sx = view.x + o.x * view.k; o.sy = view.y + o.y * view.k; 
    const s = far && o.pr < 7 && o.html && o.id !== SEL ? .62 : far ? .85 : 1; o.g.setAttribute('transform', `translate(${o.sx.toFixed(1)} ${o.sy.toFixed(1)})`);
    const gl = o.g.querySelector('.gl'); if (gl) gl.setAttribute('transform', `scale(${s})`); o.r = o.html ? 11 * s : 0;
    if (o.html && o.sx > -20 && o.sy > -20 && o.sx < W + 20 && o.sy < H + 20) used.push([o.sx - o.r + 2, o.sy - o.r + 2, o.sx + o.r - 2, o.sy + o.r - 2]); }
  const order = [...MARKS].sort((a, b) => (b.id === SEL && !!SEL) - (a.id === SEL && !!SEL) || b.pr - a.pr);
  for (const o of order) {
    let spot = null; const w = o.w, r = o.r + 4;
    const min = o.cls === 'area' ? .6 : o.cls === 'hl' ? 1.0 : o.pr >= 7 ? 0 : 1.6;
    if (o.sx > 0 && o.sy > 0 && o.sx < W && o.sy < H && (view.k >= min || (SEL && o.id === SEL))) {
      const c = o.html ? [[r, 0], [-r - w, 0], [-w / 2, -r - 10], [-w / 2, r + 10], [r - 4, -r - 6], [-r - w + 4, r + 6], [r - 4, r + 6], [-r - w + 4, -r - 6]] : o.side ? [[8, 0]] : o.cls === 'hl' ? [[-w / 2, 0], [-w / 2, .37 * U * view.k], [-w / 2, .74 * U * view.k]] : [[-w / 2, 0]];
      for (const [dx, dy] of c) { const b = [o.sx + dx, o.sy + dy - 10, o.sx + dx + w, o.sy + dy + 9];
        if (b[0] < 2 || b[2] > W - 2 || b[1] < 2 || b[3] > H - 2) continue;
        if (used.some(u => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1])) continue; spot = [dx, dy]; used.push(b); break; }
    }
    if (spot) { o.t.style.display = ''; o.t.setAttribute('transform', `translate(${spot[0].toFixed(1)} ${spot[1].toFixed(1)})`); } else o.t.style.display = 'none';
  }
}

function fly(x0, y0, x1, y1, now) { // bounds in miles
  const W = svg.clientWidth, H = svg.clientHeight, pad = W < 600 ? 14 : 36, k = Math.min((W - 2 * pad) / ((x1 - x0) * U), (H - 2 * pad - 30) / ((y1 - y0) * U), 6);
  const to = { k, x: W / 2 - (x0 + x1) / 2 * U * k, y: H / 2 + 12 + (y0 + y1) / 2 * U * k }, from = { ...view }, t0 = performance.now(); cancelAnimationFrame(anim);
  if (now || matchMedia('(prefers-reduced-motion:reduce)').matches) { view = to; place(); return; }
  const step = t => { const u = Math.min(1, (t - t0) / 450), e = 1 - (1 - u) ** 3; view = { k: from.k + (to.k - from.k) * e, x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e }; place(); if (u < 1) anim = requestAnimationFrame(step); };
  anim = requestAnimationFrame(step);
}
const go = (v, now) => fly(...(v === 'start' && CH < 15 ? [-.3, -.45, CH < 8 ? .8 : 1.95, CH < 8 ? .4 : .75] : VIEWS[v]), now);
const region = () => CH < 21 ? 'start' : CH === 21 ? 'all' : 'spiral';

function select(id, move) {
  const o = byId[id]; if (!o || o.ch > CH) return; SEL = id; TAB = 'info'; draw(); panel(); $('pane').scrollTop = 0;
  if (move) { const x = id[0] === 'h' ? o.x + .5 : o.x, y = id[0] === 'h' ? o.y + .5 : o.y; fly(x - .75, y - .6, x + .75, y + .6); }
}

const li = ([c, t], go) => `<li${go ? ` class="go" data-id="p:${go}"` : ''}>${c === CH ? '<i class="nwb">New</i>' : ''}<b>Ch ${c}</b>${t}</li>`;
function panel() {
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', b.id === 't-' + TAB));
  document.querySelectorAll('[data-view]').forEach(b => { b.hidden = CH < 21; });
  let h = '';
  if (TAB === 'story') {
    const nw = PLACES.filter(p => p.ch === CH);
    if (nw.length) h += `<div class="newbox"><b>New in Ch ${CH}</b><div class="chips">${nw.map(p => `<button class="chip" data-id="p:${p.id}">${nameOf(p)}</button>`).join('')}</div></div>`;
    h += '<h3>Carl and Donut so far</h3><ul class="facts">' + upto(STORY).reverse().map(s => li(s, s[2])).join('') + '</ul>';
    h += '<p class="src">Paraphrased from Dungeon Crawler Carl, book 1. An unofficial fan project.</p>';
  } else if (TAB === 'info') {
    const o = byId[SEL];
    if (!o || o.ch > CH) h = '<h2>Tap the map</h2><p>Pick a marker or a neighborhood to see what the book says about it.</p>';
    else {
      const n = upto(o.notes), more = o.notes.length - n.length, isH = SEL[0] === 'h';
      h = `<h2>${nameOf(o)}</h2><div class="kind">${isH ? 'Neighborhood, about a square mile' : (o.bossCh > CH ? 'Unexplored room' : KIND[o.kind])} - first seen Ch ${o.ch}</div>`;
      if (o.plan && CH >= (o.planCh || o.ch)) { const p = PLANS[o.plan]; h += `<figure class="plan"><svg viewBox="0 0 ${p.w} ${p.h}" role="img" aria-label="Sketch plan">${p.svg()}</svg><figcaption>${p.cap}</figcaption></figure>`; }
      h += `<p class="pos"><b class="c${o.conf}">${CONF[o.conf]}</b>${upto(o.why).map(w => w[1]).join(' ')}</p>`;
      h += '<ul class="facts">' + n.map(x => li(x)).join('') + '</ul>' + (more ? `<p class="hid">${more} more note${more > 1 ? 's' : ''} unlock${more > 1 ? '' : 's'} in later chapters</p>` : '');
    }
  } else if (TAB === 'places') {
    const row = (id, o, c) => `<button class="prow" data-id="${id}"><span class="ic">${c}</span><span>${nameOf(o)}</span><span class="chp">Ch ${o.ch}</span></button>`;
    const ic = k => `<svg width="24" height="24" viewBox="-12 -12 24 24">${GL[k]}</svg>`;
    for (const [t, ks] of [['Stairs', ['stairs', 'down']], ['Bosses', ['boss']], ['Safe rooms', ['safe']], ['Tutorial guilds', ['guild']], ['Everything else', ['camp', 'sign', 'gate', 'mob', 'x']]]) {
      const l = PLACES.filter(p => p.ch <= CH && ks.includes(kindOf(p))); if (l.length) h += `<h3>${t}</h3>` + l.map(p => row('p:' + p.id, p, ic(kindOf(p)))).join('');
    }
    const l = HOODS.filter(p => p.ch <= CH); if (l.length) h += '<h3>Neighborhoods</h3>' + l.map(p => row('h:' + p.id, p, `<i style="background:${p.col}"></i>`)).join('');
  } else {
    h = '<h2>How the floor works</h2><ul class="facts">' + upto(RULES).map(r => li(r)).join('') + '</ul>';
    const c = upto(CHECKS), nm = { fits: ['Adds up', '#1f6f6c'], odd: ['Does not add up', '#a3261f'], sum: ['The sums', '#7a5a00'] };
    if (c.length) h += '<h3>Do the book\'s numbers fit?</h3><ul class="facts">' + c.map(x => `<li><span class="badge" style="background:${nm[x[1]][1]}">${nm[x[1]][0]}</span><b>Ch ${x[0]}</b>${x[2]}</li>`).join('') + '</ul>';
    h += '<h3>How to read the map</h3><p>' + (CH >= 15 ? 'One grid square is drawn as two miles, since each neighborhood is about one. ' : '') + 'The maze lines and the route\'s twists inside a neighborhood are decoration. Corridors are drawn far wider than they are. A <b class="conf">?</b> marks a guessed spot, and every card says how its position was found.</p>';
  }
  $('pane').innerHTML = h;
}

function setCh(n, fit) {
  CH = Math.max(1, Math.min(MAX, n)); store.set('floor1-ch', CH); $('ch').value = CH; $('cho').textContent = 'Ch ' + CH;
  if (SEL && byId[SEL].ch > CH) SEL = null;
  const r = region() + (CH < 8 ? 'a' : CH < 15 ? 'b' : ''); if (r !== REGION || fit) { REGION = r; draw(); panel(); go(region(), fit); } else { draw(); panel(); }
}
$('ch').max = MAX;
$('ch').oninput = e => setCh(+e.target.value); $('chm').onclick = () => setCh(CH - 1); $('chp').onclick = () => setCh(CH + 1);
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { TAB = b.id.slice(2); panel(); $('pane').scrollTop = 0; });
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => go(b.dataset.view));
$('bCarl').onclick = () => { const o = MARKS.find(m => m.me), x = o.x / U, y = -o.y / U; fly(x - .75, y - .6, x + .75, y + .6); };
$('bReset').onclick = () => { SEL = null; draw(); panel(); go(region()); };
$('pane').onclick = e => { const t = e.target.closest('[data-id]'); if (t) select(t.dataset.id, true); };
const zoom = (f, cx = svg.clientWidth / 2, cy = svg.clientHeight / 2) => { cancelAnimationFrame(anim); const k = Math.max(.25, Math.min(14, view.k * f)), g = k / view.k; view = { k, x: cx - (cx - view.x) * g, y: cy - (cy - view.y) * g }; place(); };
$('bIn').onclick = () => zoom(1.5); $('bOut').onclick = () => zoom(1 / 1.5);
svg.addEventListener('wheel', e => { e.preventDefault(); const b = svg.getBoundingClientRect(); zoom(Math.exp(-e.deltaY * .0015), e.clientX - b.left, e.clientY - b.top); }, { passive: false });
const P = new Map(); let moved = 0;
svg.addEventListener('pointerdown', e => { if (!P.size) moved = 0; P.set(e.pointerId, [e.clientX, e.clientY]); svg.setPointerCapture(e.pointerId); cancelAnimationFrame(anim); });
svg.addEventListener('pointermove', e => {
  const p = P.get(e.pointerId); if (!p) return; const q = [e.clientX, e.clientY], b = svg.getBoundingClientRect();
  if (P.size === 1) { view.x += q[0] - p[0]; view.y += q[1] - p[1]; moved += Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]); P.set(e.pointerId, q); if (moved > 4) place(); }
  else { const o = [...P].find(([i]) => i !== e.pointerId)[1], d = Math.hypot(p[0] - o[0], p[1] - o[1]) || 1; P.set(e.pointerId, q); moved = 99; zoom(Math.hypot(q[0] - o[0], q[1] - o[1]) / d, (q[0] + o[0]) / 2 - b.left, (q[1] + o[1]) / 2 - b.top); }
});
const up = e => { const had = P.delete(e.pointerId); if (had && !P.size && moved <= 6 && e.type === 'pointerup') { const el = document.elementFromPoint(e.clientX, e.clientY), t = el && el.closest('[data-id]'); if (t) select(t.dataset.id); } };
svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-controls', 'pane'));
let rs = 0; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => go(region(), true), 120); });
setCh(CH, true);
