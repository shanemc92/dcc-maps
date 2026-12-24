/* Floor 2: the data. src/flat-map.js is the app that draws it. The floor starts partway through book 1, so chapters run from 28 to 47.
   Every fact is a [chapter, text] pair and the chapter is what gates it.
   Positions are in miles: x runs east from the main hallway, y runs north. A quadrant is taken as a mile square, as on floor 1.
   conf: b = the book says where, w = worked out from the book's directions and distances, g = a guess inside the right area. */
const HOODS = [
  { id: 'kob', name: 'Kobolds', x: -1, y: 1, ch: 30, col: '#a8602a', conf: 'w', why: [[30, 'Where they land, in the middle of the quadrant.'], [37, 'Next to the stairwell\'s quadrant, on its north side: Carl plans to cut north out of there to get back to it.']], notes: [
    [30, 'Danger dingoes with painted faces patrol in pairs, and kobolds are close behind. Carl and Donut back out rather than find the nest.'],
    [41, 'Kobolds here are armoured chihuahuas in chainmail made of ring pulls, riding the dingoes with lances.'],
    [45, 'Metal music at painful volume leads straight to the boss.'],
    [46, 'The boss\'s map fills it in. The freed dingoes run for the main hallway and are never seen again.']] },
  { id: 'min', name: 'Mind Horrors', x: 0, y: 1, ch: 30, col: '#6a5a9a', conf: 'g', why: [[30, 'Just off the main hallway from the first quadrant, in the wrong direction for the stairs. Across the hallway is a guess.'], [37, 'The storm shelter in it is about three quarters of a mile from Mordecai\'s guild, which fits here.']], notes: [
    [30, 'Level 4 floating brains trailing tentacles. They hurt Carl\'s head before he can see them, and do nothing to Donut. A punch bursts them.'],
    [37, 'Brandon, Chris and Yolanda clear it. The boss was a giant blimp in an abandoned warehouse, and it stayed in its room. The wood for the Meadow Lark train comes from there.']] },
  { id: 'clu', name: 'Clurichauns', x: -1, y: 0, ch: 32, col: '#4f8f3a', conf: 'w', why: [[32, 'The quadrant with the stairwell.'], [37, 'It touches the kobolds\' quadrant to the north. The hallway along that edge leads in from the main hallway, and the way to the stairs is a left turn off it. That only works if the main hallway is on the east side.']], notes: [
    [32, 'Small, sick, green-overalled bottlers with slingshots, all working for a moonshine pyramid scheme. Level 3.'],
    [32, 'Touch one and you catch the Taint: for five minutes nothing can heal you.'],
    [32, 'They clear the outer ring of halls first. Donut raises the dead ones so Carl can practise with a slingshot.'],
    [35, 'The boss\'s map shows at least fifty grubs already moving in.'],
    [37, 'Five thousand grubs, the most a quadrant can hold.'],
    [39, 'The first grubs turn into pupae.'],
    [47, 'By now it belongs to the brindled vespas, the hornets that hatch from them.']] },
  { id: 'sou', name: 'Not explored', x: -1, y: -1, ch: 37, col: '#5b5148', conf: 'b', why: [[37, 'South of the clurichauns. Carl and Donut never go there.']], notes: [
    [37, 'Thousands of grubs come crawling out of this direction.']] },
];

const PLACES = [
  { id: 'sta', kind: 'stairs', x: -.5, y: 1.46, ch: 30, big: 1, lab: [[30, 'Where they land']], conf: 'b', why: [[30, 'In the middle of a quadrant, not at the end of a main hallway like last time.']], notes: [
    [30, 'White floors, cinderblock walls and orange-tinted lichen. The walls crack when punched but will not break.'],
    [30, 'They are first down of their group, with two hours left on floor 1.']] },
  { id: 'gru', kind: 'x', x: -.4, y: 1.4, ch: 30, lab: [[30, 'First grubs']], conf: 'w', why: [[30, 'Round the first corner.']], notes: [
    [30, 'A level 2 brindle grub, flattened by a shopping cart. Agatha is a few hours ahead of them.'],
    [30, 'Grubs eat the dead and grow. Carl starts stamping on bodies until their X goes off the map.']] },
  { id: 'she', kind: 'safe', x: .08, y: 1.2, ch: 30, big: 1, lab: [[30, 'Storm shelter']], conf: 'w', why: [[30, 'Right off the main hallway, just inside the next quadrant.'], [37, 'About three quarters of a mile from Mordecai\'s guild.']], notes: [
    [30, 'A cavernous unstaffed safe room with French signs, about fifty dusty cots, showers and no food. There is a mailbox that will not open for Carl. Donut\'s book club posts her a spellbook there, one a floor.'],
    [31, 'The Meadow Lark group move in here. Only six more people come down from the Waffle House. The other 24 stay behind.'],
    [37, 'Its doors are too narrow for the train they have built, so they put it together in the hallway.']] },
  { id: 'stw', kind: 'down', x: -.32, y: .74, ch: 30, big: 1, lab: [[30, 'Stairwell to floor 3']], conf: 'w', why: [[30, 'Shows up at once in the fog on the zoomed-out map, to the north-east. Later directions put it south of here instead, and the map follows those.'], [32, 'With a guild and a safe room just beyond it.'], [37, 'Left off the northern edge hallway, two junctions in.'], [39, 'A quarter of a mile from the chicken restaurant.']], plan: 'stair', planCh: 40, notes: [
    [30, 'After floor 1, simply knowing where it is comes as a huge relief.'],
    [40, 'A large round room with a very high ceiling. The stairs are a hole as wide as a tunnel, with no railing and light pouring out of it.'],
    [40, 'Carl baits the rage elemental into the hole and teleports away. A monster that goes down the stairs dissolves, so it does.'],
    [41, 'The 36 surviving residents go down in home-made carts, with Imani last.'],
    [44, 'The rules change: from now on mindless monsters can stand on stairs safely.'],
    [47, 'They camp beside it for the last hour. Agatha wheels her cart straight past them and down.'],
    [47, 'Carl, Donut and Mongo go down with six hours left.']] },
  { id: 'gui', kind: 'guild', x: -.22, y: .62, ch: 32, big: 1, lab: [[32, 'Tutorial guild'], [35, 'Mordecai\'s guild']], conf: 'w', why: [[32, 'Just beyond the stairwell.'], [35, 'A few hundred metres from the boss room.'], [40, 'Round the corner at the far end of the hallway out of the stairwell room, about 500 feet away.']], notes: [
    [35, 'Mordecai, now seven feet tall, in the same room as ever.'],
    [35, 'Zev, their new publicist, visits in a suit full of water.'],
    [37, 'When they open the door to leave, a waist-high heap of grubs falls in.'],
    [47, 'Mongo slips out and has to be found, twice.']] },
  { id: 'sa2', kind: 'safe', x: -.46, y: .58, ch: 32, lab: [[32, 'Another safe room']], conf: 'g', why: [[32, 'Just beyond the stairwell, near the guild.']], notes: [[32, 'Seen on the map. Nobody is shown going in.']] },
  { id: 'dic', kind: 'mob', x: -.13, y: .5, ch: 32, lab: [[32, 'Dice game']], conf: 'g', why: [[32, 'Just off the main hallway, at the start of the outer ring.']], notes: [[32, 'Three clurichauns playing dice in a wide torch-lit room. The first pamphlets and jugs of moonshine come from here.']] },
  { id: 'fil', kind: 'mob', x: -.57, y: .33, ch: 32, lab: [[32, 'Filling room'], [34, 'Krakaren\'s filling room']], conf: 'w', why: [[32, 'Just outside the boss room, and separate from the stairwell.']], plan: 'krak', planCh: 34, notes: [
    [32, 'Dozens of clurichauns bottling moonshine from a bathtub fed by a pipe in the ceiling. Two laminak fairies guard the door at the far end.'],
    [33, 'Donut talks the whole room into following her two rooms away, into Carl\'s ambush.'],
    [33, 'Two pedal-powered blenders in a corner are the clue. The recipe with them, moonshine and one laminak, protects against everything the boss spreads.'],
    [33, 'Bars drop across the way out while they are looting.']] },
  { id: 'kra', kind: 'boss', x: -.7, y: .26, ch: 32, bossCh: 32, big: 1, lab: [[32, 'Boss room'], [34, 'Krakaren\'s lair']], conf: 'g', why: [[32, 'Next door to the filling room.'], [35, 'A few hundred metres from the guild.']], plan: 'krak', planCh: 34, notes: [
    [33, 'The door looks like a community center\'s, with a cheerful slogan and a poster for a chickenpox party.'],
    [33, 'The first boss who does not wait to be visited.'],
    [34, 'Neighborhood boss, level 10. One octopus arm after another comes through the wall.'],
    [35, 'Burned out by moonshine. The body is twenty feet tall, with a small still in the corner and half the room taken up by a cage of dead grubs.'],
    [37, 'There were 750 of them, says Mordecai.'],
    [37, 'It was a trap of sorts: every one of those bodies called more grubs.']] },
  { id: 'swa', kind: 'mob', x: -.55, y: -.12, ch: 37, lab: [[37, 'Grub swarm']], conf: 'w', why: [[37, 'Coming from the south.']], notes: [
    [37, 'The dungeon makes between one and fifteen grubs for each body. They have no attack at level 2, but there are thousands.'],
    [40, 'At level 3 they grow a whip tail. After that they become pupae the size of a person.']] },
  { id: 'par', kind: 'camp', x: 0, y: 1.0, ch: 37, lab: [[37, 'The Meadow Lark train']], conf: 'w', why: [[37, 'In the main hallway, a few alleys north of where Carl comes out.']], notes: [
    [37, 'Ten cars on wheelchair wheels carry 39 people, chained together and pulled by Imani and Chris.']] },
  { id: 'rag', kind: 'mob', x: -.055, y: .94, ch: 38, big: 1, lab: [[38, 'Rage elemental']], conf: 'w', why: [[38, 'In the hallway along the northern edge, about a hundred feet from the safe room.']], notes: [
    [38, 'Jack pees on the wall. The penalty is a level 93 monster from floor 13. Yolanda dies here.'],
    [38, 'It flips gravity, so Carl runs for the door along the ceiling.'],
    [39, 'It cannot get into the safe room, and it does not leave either. A swarm of grubs distracts it for less than a minute.'],
    [40, 'Hit someone inside the safe room and it is thrown out into the main hallway. It is back in about 75 to 120 seconds.']] },
  { id: 'chi', kind: 'safe', x: -.12, y: .97, ch: 37, big: 1, lab: [[37, 'Unknown safe room'], [38, 'Big Shot Chicken']], conf: 'w', why: [[37, 'On the hallway a few metres from the quadrant\'s northern edge, just in from the main hallway.'], [38, 'A hundred feet from where the elemental appears.'], [39, 'A quarter of a mile from the stairwell.']], notes: [
    [38, 'A grubby chicken restaurant with a Bopca behind the counter and 20 free rooms.'],
    [40, 'Five hours of building in here turns the chopper into a rolling bomb launcher.']] },
  { id: 'pup', kind: 'mob', x: -.46, y: .78, ch: 39, lab: [[39, 'Pupae'], [47, 'Vespas']], conf: 'w', why: [[39, 'Near the stairs, a quarter of a mile from the chicken restaurant.']], notes: [
    [39, 'Fifteen pupae, a little under ten hours from hatching.'],
    [40, 'They fill the last hallway and ring the stairwell room.'],
    [47, 'Donut kills the hornet that grabs Mongo in this hallway, and he finally bonds with her.']] },
  { id: 'toa', kind: 'safe', x: -.9, y: 1.72, ch: 41, big: 1, lab: [[41, 'Mana toast kitchen']], conf: 'w', why: [[41, 'Deep in the kobold quadrant, along its back side.']], notes: [
    [41, 'An unstaffed industrial kitchen with a walk-in freezer, showers, and a bolted-down toaster that gives one slice of mana toast each.'],
    [41, 'Somebody has just been here. The floor is wet and the toilet paper is gone.'],
    [44, 'Back here after Maestro\'s show.']] },
  { id: 'ken', kind: 'boss', x: -.62, y: 1.78, ch: 45, big: 1, lab: [[45, 'Kobold fighting pits']], conf: 'g', why: [[45, 'Somewhere in the quadrant. They simply follow the noise.']], plan: 'kenn', notes: [
    [45, 'A dog pound with Portuguese signs, turned into a kennel and a pit.'],
    [45, 'Ralph, neighborhood boss, level 11, is a furious gerbil. Feeding the caged dingoes wins them over, which is the trick to this room.'],
    [46, 'The far cages are a reward room, ten of them, with a key that works once. Donut picks a chick-sized dinosaur and names him Mongo.']] },
  { id: 'mon', kind: 'sign', x: 0, y: .55, ch: 47, lab: [[47, 'Mongo, lost']], conf: 'g', why: [[47, 'Huddled in the main hallway, after running out of the guild.']], notes: [[47, 'He cries when he is lost, is delighted to be found, and bites Donut on the nose.']] },
];

const STORY = [
  [28, 'Between floors, Carl and Donut are taken off the planet to appear on Odette\'s talk show.'],
  [29, 'Odette takes off the costume and offers advice. Nothing on this floor has been seen yet.'],
  [30, 'They land in the middle of a quadrant and see the stairwell on the map straight away.', 'sta'],
  [30, 'They back off from the dingoes and settle into a storm shelter.', 'she'],
  [31, 'Floor 1 collapses. The Meadow Lark group make it to the shelter. Only six days for this floor.', 'she'],
  [32, 'They clear the moonshine quadrant around the stairs.', 'dic'],
  [33, 'Donut leads a roomful of bottlers to their deaths. Then the boss comes out.', 'fil'],
  [34, 'Krakaren\'s arms come through the walls while Carl and Donut fight drunk.', 'kra'],
  [35, 'The boss burns. They find Mordecai\'s guild just past the stairs.', 'gui'],
  [37, 'Thousands of grubs close in. They fight through to meet the Meadow Lark train.', 'par'],
  [38, 'Jack breaks the bathroom rule and a rage elemental appears. The survivors get into a chicken restaurant.', 'rag'],
  [39, 'Besieged, they watch the pupae clocks run down.', 'chi'],
  [40, 'Carl races the elemental to the stairwell and drops it down the hole.', 'stw'],
  [41, 'Meadow Lark go down to floor 3. Carl and Donut head for the kobolds.', 'toa'],
  [42, 'They are pulled out again, for Maestro\'s show.'],
  [43, 'Frank and Maggie are on it too. They leave with a potion that can find any crawler, however far off.'],
  [44, 'Halfway through the floor. The stairs rule Carl used is changed the same night.', 'toa'],
  [45, 'They win over the kobolds\' dingoes and beat a gerbil.', 'ken'],
  [46, 'Donut chooses Mongo.', 'ken'],
  [47, 'Days of training end with Mongo bonded. They go down with six hours left.', 'stw'],
];

const RULES = [
  [28, 'Crawlers can be pulled out to appear on shows between floors. Producers\' trailers are safe, but have rules of their own.'],
  [30, 'Built like floor 1: a maze of quadrants with a boss each, and main hallways between them. The monsters are a little harder.'],
  [30, 'Brindle grubs clean up here, where floor 1 had rats. They get stronger as they eat.'],
  [31, 'Crawlers expected about ten days. They get six, the legal minimum, because fewer people than hoped came down.'],
  [31, 'Peeing anywhere but a bathroom now summons a rage elemental from floor 13. It kills your whole party.'],
  [32, 'Main hallways are narrower than on floor 1 and the ground is rougher. Inside a quadrant the floor is cracked and full of sharp stones.'],
  [33, 'Bosses can leave their rooms.'],
  [35, 'The whole floor has only three City areas.'],
  [36, 'Production companies may borrow crawlers mid-floor too, as a rule no more than twice a floor.'],
  [37, 'Every body can create between one and fifteen grubs, up to 5,000 in a quadrant. It stops people camping in one spot.'],
  [39, 'Safe rooms still have free bedrooms here.'],
  [39, 'New rule: all safe rooms close an hour before the floor collapses.'],
  [39, 'The rage elemental penalty lasts for this floor only.'],
  [40, 'A monster that hits someone in a safe room is teleported away, not killed.'],
  [44, 'Halfway through, half the hornets are removed, and each new grub has only an even chance of reaching the pupa stage.'],
  [44, 'Somewhere on this floor a city boss, a see-through blob as big as a house, kills a whole team from Africa but for one man. Its room is a set of tubes like a sewer.'],
  [44, 'Zev says floors 3, 6, 9, 12, 15 and 18 are linked. They come into being at the same time and carry on with or without crawlers.'],
  [46, 'Reward rooms hold things you cannot get from loot boxes. Usually you may take one.'],
  [47, 'A pet that has not bonded by the end of the floor is left behind.'],
];

const CHECKS = [
  [31, 'sum', 'About 1.29 million crawlers remain on floor 2. Just over two million were alive as floor 1 ended, so about a third died in that last moment, as Carl says.'],
  [37, 'odd', 'On arrival the stairwell is north-east of the kobold quadrant (Ch 30). Now the kobolds are north of the stairwell. Both cannot be right. The map follows the later version, because the escort route depends on it.'],
  [37, 'fits', 'Heading in along the northern edge, the turn for the stairs is a left. So they are walking west, and the main hallway is on the east side.'],
  [37, 'sum', '750 grubs and 85 clurichauns died. At up to fifteen new grubs a body that could be 12,525, so the 5,000 limit is what holds.'],
  [37, 'fits', 'Ten cars of four seats, less one empty seat in the last car, makes 39 passengers.'],
  [37, 'fits', 'Storm shelter to guild is given as three quarters of a mile. On this layout it is about two thirds.'],
  [40, 'fits', 'The stairs are a quarter of a mile from the restaurant, and there is room for the two junctions and 200 metres of hallway that Carl describes in between.'],
  [40, 'sum', 'At 25 miles an hour, a quarter of a mile takes 36 seconds.'],
  [40, 'odd', 'Carl turns left into the last hallway, but which way he was facing before that is not clear. The bends drawn here are one way to make it work.'],
];

// Carl and Donut's route. Bends inside a quadrant are made up; the order and the ends are not.
const ROUTE = [
  [30, [[-.5, 1.46], [-.4, 1.4], [-.32, 1.55], [-.18, 1.42], [-.2, 1.1], [0, 1.1], [0, 1.2], [.08, 1.2]]],
  [32, [[.08, 1.2], [0, 1.2], [0, .5], [-.13, .5], [-.14, .14], [-.86, .12], [-.88, .84], [-.7, .62], [-.57, .33]]],
  [33, [[-.57, .33], [-.4, .3], [-.38, .42], [-.4, .3], [-.57, .33]]],
  [35, [[-.57, .33], [-.7, .26], [-.57, .33], [-.36, .46], [-.22, .62]]],
  [37, [[-.22, .62], [-.1, .7], [0, .7], [0, 1.0], [0, .94], [-.055, .94]]],
  [38, [[-.055, .94], [-.12, .97]]],
  [40, [[-.12, .97], [-.12, .94], [-.34, .94], [-.46, .92], [-.46, .74], [-.32, .74], [-.225, .74]]],
  [41, [[-.225, .74], [-.32, .74], [-.33, .94], [-.42, 1.1], [-.74, 1.34], [-.9, 1.72]]],
  [45, [[-.9, 1.72], [-.8, 1.84], [-.62, 1.78]]],
  [47, [[-.62, 1.78], [-.4, 1.3], [-.2, 1.1], [0, 1.1], [0, .7], [-.22, .62], [0, .7], [0, .55], [0, .94], [-.34, .94], [-.46, .92], [-.46, .74], [-.32, .74]]],
];

const PLANS = {
  krak: { w: 340, h: 220, cap: 'The two rooms become one arena once the fight starts. Where each arm breaks through is a guess. Only the first came by the door.', svg: () =>
    box(10, 20, 186, 150, 'room') + box(204, 20, 124, 150, 'room') + box(194, 78, 12, 34, 'door x') + box(24, 168, 34, 8, 'door') + '<ellipse class="f" cx="100" cy="98" rx="30" ry="17"/><path class="beam" d="M100 90V52H300V60"/>' + box(152, 26, 14, 22) + box(170, 26, 14, 22) + box(210, 112, 60, 52, 'dash') + box(292, 60, 22, 20, 'warm') + '<circle class="vine" cx="296" cy="112" r="23"/><path class="vine2" d="M276 100Q240 86 200 94T150 116M278 90Q236 58 196 60M280 126Q236 148 188 138"/>'
    + txt(100, 134, 'moonshine tub') + txt(140, 62, 'pedal|blenders') + txt(14, 192, 'way in, barred|in the fight', 'start') + txt(240, 140, 'cage of|750 grubs') + txt(303, 54, 'still') + txt(296, 152, 'Krakaren') + txt(103, 14, 'filling room') + txt(266, 14, 'boss room') + txt(200, 126, 'door') },
  stair: { w: 340, h: 210, cap: 'The end of the chase, with Carl coming in from the left. The hallway on the far side leads to the guild.', svg: () =>
    box(4, 88, 96, 26, 'hall') + box(240, 88, 96, 26, 'hall') + '<circle class="room" cx="170" cy="101" r="80"/>' + box(142, 84, 56, 34, 'down') + '<path class="stair" d="M190 90h-10v7h-10v7h-10v7"/><ellipse class="oil" cx="112" cy="101" rx="20" ry="9"/>' + Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.283 + .22; return `<circle class="pupa" cx="${(170 + 68 * Math.cos(a)).toFixed(1)}" cy="${(101 + 68 * Math.sin(a)).toFixed(1)}" r="6"/>`; }).join('')
    + txt(170, 136, 'the hole') + txt(112, 88, 'oil') + txt(170, 62, 'pupae all round') + txt(48, 82, 'scorched hall') + txt(288, 82, '500 feet') + txt(288, 130, 'then the guild|round the corner') },
  kenn: { w: 340, h: 240, cap: 'Three rows of cages, with the arena behind the middle one. The size of each part is a guess.', svg: () =>
    box(20, 112, 300, 118, 'room') + [36, 136, 236].map(x => box(x + 14, 116, 40, 110, 'hall') + Array.from({ length: 6 }, (_, i) => box(x, 118 + i * 18, 12, 15) + box(x + 56, 118 + i * 18, 12, 15)).join('')).join('') + box(154, 226, 32, 8, 'door') + '<path class="room" d="M70 104V52Q70 10 170 10T270 52V104z"/>' + box(148, 102, 44, 11, 'door x') + '<circle class="ringo" cx="170" cy="66" r="24"/>' + Array.from({ length: 7 }, (_, i) => box(112 + i * 17, 16, 13, 13, 'patch2')).join('') + box(76, 46, 18, 46, 'warm')
    + txt(170, 70, 'pit') + txt(170, 44, 'reward cages') + txt(86, 42, 'bones') + txt(170, 172, 'kennels') + txt(170, 98, 'barn doors') + txt(70, 172, 'dingoes') + txt(270, 172, 'dingoes') + txt(196, 238, 'way in', 'start') },
};

const MAP = {
  key: 'floor2-ch', first: 28, max: 47, U: 100, focus: .42, minor: 2.4, hoodHead: 'Quadrants', source: 'Paraphrased from Dungeon Crawler Carl, book 1. An unofficial fan project.',
  views: [{ id: 'all', label: 'All', ch: 30, box: [-1.12, -.42, 1.12, 2.12] }, { id: 'stairs', label: 'Stairs', ch: 32, box: [-1.02, -.02, .22, 1.24] }],
  region: CH => CH >= 32 && CH < 41 ? 'stairs' : 'all',
  early: CH => CH < 32 ? [-1.12, .55, 1.12, 2.1] : null,
  hoodKind: o => o.id === 'sou' ? 'Quadrant, never visited' : 'Quadrant, taken as a mile square',
  legend: () => 'Quadrants are drawn as mile squares, borrowed from floor 1, since this book never gives their size here. The maze lines and the bends in the route are decoration. Hallways are drawn far wider than they are.',
  labels: CH => CH < 30 ? [[0, 1.3, 'Not on the floor yet: they are off the planet']] : [[.05, .7, 'Main hallway', 1]],
  under: () => '',
  over(CH, { line }) {
    if (CH < 30) return '';
    let s = ''; const seg = (c, a) => { s += `<path class="${c}" d="${line(a)}"/>`; };
    seg('fogart', [[0, CH >= 37 ? -.4 : .3], [0, 2.1]]); seg('fogart', [[-1.1, 2], [1.1, 2]]); if (CH >= 32) seg('fogart', [[0, 0], [1.1, 0]]);
    seg('art', [[0, CH >= 32 ? .45 : 1], [0, 1.25]]);
    if (CH >= 37) seg('hall2', [[0, .94], [CH >= 40 ? -.46 : -.36, .94]]);
    if (CH >= 40) { seg('hall2', [[-.46, .94], [-.46, .74], [-.225, .74], [-.225, .64]]); seg('burn', [[-.12, .94], [-.46, .94], [-.46, .74], [-.36, .74]]); }
    return s;
  },
};
