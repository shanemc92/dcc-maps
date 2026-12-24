/* Floor 6, the Hunting Grounds: the data. src/flat-map.js is the app that draws it.
   Every fact is a [chapter, text] pair and the chapter is what gates it.
   Units are kilometres. x runs east, y runs north. The book gives the size of the floor, where the city, the river's ends, the main
   road, the hot springs and the castle are, and a handful of distances. Everything else is fitted around those.
   The castle is drawn a second time, floor by floor, off to the east: iso(south to north, east to west, floor).
   conf: b = the book says where, w = worked out from the book's directions and distances, g = a guess inside the right area. */
const UU = 2.2;
const { P2, poly } = pen(UU);
const smooth = (a, n = 8) => { // a smooth line through the points
  const o = []; for (let i = 0; i < a.length - 1; i++) { const [p, q, r, s] = [a[i - 1] || a[i], a[i], a[i + 1], a[i + 2] || a[i + 1]];
    for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(k => .5 * (2 * q[k] + (r[k] - p[k]) * t + (2 * p[k] - 5 * q[k] + 4 * r[k] - s[k]) * t2 + (3 * q[k] - p[k] - 3 * r[k] + s[k]) * t3))); } }
  o.push(a[a.length - 1]); return o;
};
const within = ([x, y], a) => { let r = false; for (let i = 0, j = a.length - 1; i < a.length; j = i++) { const [p, q] = a[i], [s, t] = a[j]; if ((q > y) !== (t > y) && x < (s - p) * (y - q) / (t - q) + p) r = !r; } return r; };

// The river, from the north-east corner to the south-west, about 500 km as it winds. FORT is the wide reach.
const RIVER = smooth([[291, 402], [276, 386], [258, 380], [247, 362], [252, 342], [241, 326], [235, 304], [222, 289], [210, 285], [201, 296], [199, 315], [190, 327], [179, 326], [168, 317], [160, 311.6], [146, 304], [133, 298], [125, 282], [114, 267], [102, 255], [97, 238], [94, 220], [84, 205], [73, 194], [69, 177], [68, 159], [59, 144], [52, 130], [51, 112], [45, 95], [37, 80], [26, 68], [17, 52]]);
// The edge of the world. The size is the book's and the coastline is made up.
const EAST = smooth([[291, 402], [305, 380], [303, 352], [312, 326], [301, 296], [313, 268], [305, 238], [316, 206], [308, 172], [320, 140], [314, 108], [331, 76], [322, 44], [312, 14], [286, 6], [252, 14], [224, 5], [192, 16], [160, 6], [128, 17], [96, 8], [64, 20], [38, 28], [17, 52]]);
const WEST = smooth([[17, 52], [24, 84], [22, 112], [37, 140], [29, 170], [43, 198], [36, 230], [51, 256], [47, 288], [62, 314], [58, 344], [74, 366], [72, 394], [98, 404], [118, 420], [146, 416], [170, 426], [198, 417], [222, 423], [250, 412], [272, 416], [291, 402]]);
const WORLD = [...EAST, ...WEST];
const LAKES = [[104, 336, 5, 3], [208, 372, 6, 3.4], [116, 172, 7, 4], [168, 214, 6, 4], [226, 196, 8, 4.4], [150, 92, 7, 3.6], [282, 214, 5, 3.4]];
const TRIBS = [[[104, 336], [118, 318], [133, 298]], [[208, 372], [226, 368], [247, 362]], [[116, 172], [92, 176], [69, 177]], [[168, 214], [140, 238], [108, 260]], [[226, 196], [232, 240], [222, 289]], [[150, 92], [100, 104], [45, 95]], [[282, 214], [266, 262], [241, 326]], [[62, 250], [80, 246], [97, 238]]].map(t => smooth(t, 6));

const ZOC = [160, 372], MON = [160.4, 310.3], BRI = [160, 311.6], FOR = [185, 326.6], ALU = [186, 317], FOU = [186, 285], CLR = [211, 282.6], LIN = [279, 62], CAS = [300, 26];
// The brambles start north of Zockau. The front is drawn at 3.4 km an hour, the speed that puts it where the book says it is late on.
const FRONT = [[52, 2], [55, 12], [56, 140], [57, 157], [58, 160], [60, 343], [62, 356], [63, 372], [66, 380], [71, 388], [74, 397]], SEEDS = [[150, 409], [182, 408]];

// The castle, floor by floor. s runs from its south side (0) to its north side (1), e from its east side to its west side.
const CX = 760, FY = -40, HW = 128, HH = 36, GAP = 56;
const iso = (s, e, f, big) => [CX + (s * 1.16 + e * .84 - 1) * HW, FY + f * GAP + (e - s) * HH, big];
const plate = (f, a = 0, b = 1, c = 0, d = 1) => poly([iso(a, c, f), iso(a, d, f), iso(b, d, f), iso(b, c, f)], true);
const spot = (s, e, f) => { const [x, y] = iso(s, e, f); return { x, y }; };

const HOODS = [
  { id: 'kap', x: 60, y: 300, w: 100, h: 100, ch: 5, col: '#7a7f45', lab: [[5, 'City side'], [10, 'Kapok district']], conf: 'b', why: [[5, 'A river splits the floor between the city\'s half and the jungle\'s.'], [9, 'The river runs from the north-east corner to the south-west, so this is the north and west.']],
    shape: poly([...WEST, ...RIVER], true), at: [[86, 318]], notes: [
    [5, 'Half of this world was city before Scolopendra\'s attack. The jungle has swallowed the ruins since.'],
    [8, 'The sky is lower here, so nothing gets far off the ground.'],
    [10, 'Home of the bugbears, the ursine and the bush elves.'],
    [15, 'Old buildings still show through the leaves by the river.']] },
  { id: 'lia', x: 160, y: 100, w: 140, h: 140, ch: 5, col: '#1f8a2c', lab: [[5, 'Jungle side'], [8, 'Liana district']], conf: 'b', why: [[5, 'Across the river from the city.'], [9, 'So the south and east.']],
    shape: poly([...EAST, ...RIVER.slice().reverse()], true), at: [[236, 150]], notes: [
    [5, 'It belonged to the high elves, and mostly still does.'],
    [8, 'The changelings from the last floor are hiding in a village deep in the woods here.'],
    [9, 'Most crawlers are heading this way. Better the elves than the hunters.'],
    [13, 'With the other bridges down, Point Mongo is the only way over for some distance.'],
    [51, 'The high elves care about this side of the river and nothing else.']] },
  { id: 'elf', x: 250, y: 6, w: 70, h: 80, ch: 5, col: '#e8f0f4', name: 'High elf lands', conf: 'w', why: [[5, 'Around the elf city in the far south-east, in the thickest jungle.'], [62, 'The border is a few hours from the castle by wagon.']],
    shape: poly([[262, 13], [262, 40], [268, 56], [283, 66], [300, 71], [330, 72], [331, 76], [322, 44], [312, 14], [286, 6]], true), at: [[309, 58]], notes: [
    [5, 'They attack everyone on sight, hunters included.'],
    [52, 'There are stairs in a town near the border.'],
    [58, 'The elves have destroyed every other town around their castle.'],
    [62, 'Two stairwells stand on their own in the woods. A third is locked inside the castle.'],
    [70, 'Mantis nymphs swarm the stairwells in the woods.']] },
  { id: 'val', x: 130, y: 385, w: 60, h: 35, ch: 5, col: '#e6e04a', name: 'Training valley', conf: 'b', why: [[5, 'Below the city, near the northern edge of the map.']],
    shape: poly([[122, 392], [136, 381], [160, 378], [186, 381], [200, 392], [196, 410], [170, 421], [146, 412], [128, 412]], true), at: [[161, 398]], notes: [
    [5, 'Open ground full of low-level monsters, so the hunters can warm up while they wait.'],
    [51, 'Two of the fifty Odious Creepers are up here, where no crawler can reach them.'],
    [52, 'The brambles start here.']] },
  { id: 'din', x: 128, y: 250, w: 50, h: 50, ch: 24, col: '#ff4fc3', name: 'Low jungle', conf: 'w', why: [[22, 'South of Point Mongo, as seen from the air.'], [24, 'A wide swath. The next town south is on its edge.']],
    shape: poly(smooth([[136, 296], [150, 302], [168, 300], [177, 288], [174, 268], [162, 252], [146, 250], [133, 262], [129, 280], [136, 296]], 6), true), at: [[152, 276]], notes: [
    [24, 'Dinosaur country. Kiwi and her pack hunt out of here.'],
    [28, 'Big Tina is with them when she has not run off.']] },
];

const PLACES = [
  { id: 'way', kind: 'stairs', x: 116.6, y: 253, ch: 1, lab: [[1, 'Way in']], conf: 'g', why: [[1, 'Just outside a medium-sized dryad settlement.'], [10, 'It is one of the more southern towns, the kind with monkeys in the trees, so it is drawn on the jungle side. How far south is a guess.']], notes: [
    [1, 'First a stop in a stadium, where everyone is told the rules. The hunt starts 30 hours later.'],
    [2, 'Then a trail in the rain. The door they came through turns out to be a portable toilet.']] },
  { id: 'dry', kind: 'camp', x: 117.4, y: 251.5, ch: 2, big: 1, lab: [[2, 'First dryad settlement']], conf: 'g', why: [[2, 'At the end of the trail.'], [9, 'South of Point Mongo, distance unknown.']], notes: [
    [2, 'Part tidy German village, part treehouses, inside a ten-foot bamboo wall. A Club Vanquisher spire stands against the back wall.'],
    [2, 'Mushroom men guard the gate. They are called funeral bells and they are level 95.'],
    [2, 'Invisible night weasels, some hunter\'s pets, attack at the gate.'],
    [4, 'No Desperado Club. A caravan stops here in the mornings and carries on south.'],
    [5, 'From here Bomo teleports Carl and Donut straight to the middle of Zockau.']] },
  { id: 'lar', kind: 'camp', x: 112, y: 234, ch: 3, lab: [[3, 'Meeting point']], conf: 'g', why: [[3, 'A large settlement a few hours south of the first one.']], notes: [[3, 'Katia sets off to join Meadow Lark, Bautista and the flying house here before the hunt starts.']] },
  { id: 'zoc', kind: 'castle', x: ZOC[0], y: ZOC[1], ch: 1, big: 1, lab: [[1, 'Zockau']], conf: 'b', why: [[1, 'All the way to the north.'], [5, 'Near the edge of the map, looking over a clear valley.'], [9, 'About 60 km from the bridge at the end of its main road.']], plan: 'zoc', planCh: 5, notes: [
    [1, 'The only named city, and the hunters\' base. Until the hunt starts they cannot leave it. At least one unguarded stairwell is inside.'],
    [5, 'Whoever runs the hunters kills its leader and takes over, so its guards attack crawlers on sight.'],
    [5, 'Carl and Donut arrive by teleport in the park and blow up the row of pubs.'],
    [6, 'It takes 34 hunters. The way into the Desperado Club is buried, with hunters shut inside.'],
    [38, 'It has only a few real safe rooms. Frightened hunters are drifting back to hide in them.'],
    [55, 'The brambles reach it.'],
    [68, 'Empty. Bomo loots what the hunters left in the safe room.']] },
  { id: 'cre', kind: 'elite', x: SEEDS[0][0], y: SEEDS[0][1], ch: 51, lab: [[51, 'The last two creepers'], [52, 'Where the brambles start']], conf: 'b', why: [[51, 'At the very northern tip of the map.']], also: [[...SEEDS[1], 0, 51]], notes: [
    [51, 'Every one of the fifty has to die before sunset. These two are left to the hunters, who stay indoors.'],
    [52, 'The quest fails, and a ten-metre wall of thorns starts growing from here.']] },
  { id: 'mir', kind: 'camp', x: 163, y: 367, ch: 6, lab: [[6, 'Miriam\'s cart']], conf: 'w', why: [[6, 'In the trees just outside the city, a quarter of a mile from the park.']], notes: [[6, 'Miriam Dom, Prepotente and Bianca scoop them up and head down the road.']] },
  { id: 'bug', kind: 'camp', x: 159.5, y: 351, ch: 7, big: 1, lab: [[7, 'Bugbear settlement']], conf: 'w', why: [[7, 'An hour and a half from Zockau by cart.'], [9, 'About 40 km short of the bridge, which leaves 20 from the city.']], notes: [
    [7, 'Looted already. Two buildings are bombed out and someone has dug up the graveyard.'],
    [7, 'Whataburger is a true safe room.'],
    [7, 'The next town down the road is in the same state.']] },
  { id: 'bri', kind: 'gate', x: BRI[0], y: BRI[1], ch: 9, lab: [[9, 'The one bridge left']], conf: 'b', why: [[9, 'Where the main road crosses the river, about 60 km from Zockau.']], notes: [
    [9, 'Carl asks for every other bridge on the floor to be knocked down.'],
    [10, 'Covered, wooden, two carts wide. The river is about 250 feet across, with steep banks.'],
    [13, 'Signet and her fighters come to collect them on the far side.']] },
  { id: 'mon', kind: 'camp', x: MON[0], y: MON[1], ch: 9, big: 1, lab: [[9, 'Large ursine settlement'], [11, 'Point Mongo']], conf: 'b', why: [[9, 'Just across the river from the end of the city\'s road.'], [13, 'Its north gate opens on the bridge.']], plan: 'mon', planCh: 10, notes: [
    [9, 'Very big and, Miriam warns, very peculiar. It is where she started.'],
    [10, 'Very clean and very religious. No magic in the street, no singing outside a temple, and above all no dinosaurs.'],
    [10, 'Mayor Elmer takes Donut for a monkey, gets a shove down the river bank and dies. Donut is mayor.'],
    [11, 'Named after Mongo. Carl arms its fifty or so guards with missiles and traps all six entrances.'],
    [12, 'The first pub in from the south gate is a safe room, a sandwich shop called Eegees.'],
    [20, 'Nearly able to look after itself.'],
    [22, 'Hunters shell it with a trebuchet. Whole blocks are flattened.'],
    [28, 'Big Tina is the one who keeps attacking it.']] },
  { id: 'kiw', kind: 'boss', x: 160, y: 306.5, ch: 11, bossCh: 99, pre: 'mob', lab: [[11, 'Kiwi\'s clearing']], conf: 'w', why: [[11, 'A small clearing just outside the southernmost gate.']], notes: [
    [11, 'About forty velociraptors, all female. Kiwi, the pink one, leads them.'],
    [12, 'She takes a liking to Mongo. Something far bigger is standing in the trees behind her pack.']] },
  { id: 'cam', kind: 'elite', x: 167.5, y: 322.5, ch: 15, lab: [[15, 'Signet\'s camp']], conf: 'w', why: [[14, 'North from the bridge, away from the road and the river.'], [15, 'Then north-east about a mile from the bank, still on the city side.']], notes: [
    [15, 'A small clearing around an all-tree: white bark, eight feet tall, with a ring of white flowers. About seventy fighters are here.'],
    [15, 'New quest: retake Fort Freedom, her mother\'s palace.'],
    [25, 'All-trees are one tree. Its roots run under the whole district, and near each outcrop it protects its people. A spell thrown at them goes back to whoever cast it.']] },
  { id: 'tre', kind: 'mob', x: 161.6, y: 311.25, ch: 22, lab: [[22, 'Trebuchet clearing']], conf: 'b', why: [[22, 'About one and a half kilometres north-east of Point Mongo.']], notes: [
    [22, 'Two Dream elves are lobbing gas-filled rocks at the town. Carl fires Samantha at them.'],
    [24, 'The trebuchet is light and no bigger than a surfboard, so it comes with them. A pile of old masonry is the ammunition.']] },
  { id: 'all', kind: 'elite', x: 178, y: 330.5, ch: 24, lab: [[24, 'Second all-tree']], conf: 'w', why: [[24, 'About three hours\' walk north of Point Mongo.'], [25, 'Half an hour from the river at Fort Freedom.']], notes: [
    [24, 'Signet\'s force gathers here. Three orcs from the Skull Empire turn up first.'],
    [25, 'The elves\' castle stands in the middle of a grove of these.']] },
  { id: 'for', kind: 'castle', x: FOR[0], y: FOR[1], ch: 15, big: 1, lab: [[15, 'Fort Freedom']], conf: 'w', why: [[15, 'In the river, somewhere up this way.'], [25, 'Upstream of Point Mongo, a quarter of a mile off the north shore, where the river is at least a mile and a half wide.']], plan: 'fort', planCh: 25, notes: [
    [14, 'Once a naiad palace. The confederacy that threw Signet\'s family out holds it now.'],
    [25, 'Nearly all under water, like a skyscraper after a flood. One rampart has lost a wall.'],
    [25, 'Signet splits her force between the two shores.'],
    [27, 'Its boss, a level 65 frog-like borough boss, is dragged out onto the bank and blown up.'],
    [28, 'Retaken, and in ruins. On the south shore every one of Signet\'s fighters is dead. Big Tina found them.']] },
  { id: 'nvl', kind: 'camp', x: 183, y: 334, ch: 29, lab: [[29, 'A small village']], conf: 'w', why: [[29, 'A few miles north of Fort Freedom. They go south instead.']], notes: [[29, 'Never visited.']] },
  { id: 'alu', kind: 'safe', x: ALU[0], y: ALU[1], ch: 29, big: 1, lab: [[29, 'Alucarda'], [35, 'Ruins of Alucarda']], conf: 'w', why: [[29, 'A few hours\' walk south from the river.']], plan: 'alu', notes: [
    [29, 'A small dryad village of treehouses. Its mayor is Lucia Mar.'],
    [30, 'Carl is whisked away on the doorstep of the safe room, leaving Donut and Samantha there.'],
    [35, 'Mantises, the Nebular Sin Patrol, Lucia and Carl all fight over it. A big bomb ends the argument. Only the safe room is left.'],
    [37, 'The replay shows Donut beating Lucia in a burning treehouse and killing the bigger dog.']] },
  { id: 'fer', kind: 'camp', x: 185.4, y: 306, ch: 39, lab: [[39, 'Ferdinand Peak']], conf: 'w', why: [[39, 'On the way south from Alucarda.']], notes: [[39, 'A small ursine town. Donut\'s, by the usual method.']] },
  { id: 'nip', kind: 'camp', x: 187, y: 296, ch: 39, lab: [[39, 'Nipton']], conf: 'w', why: [[39, 'Further south, after Ferdinand Peak.']], notes: [[39, 'Another small ursine town, and Carl\'s. The shops are poor.']] },
  { id: 'fou', kind: 'x', x: FOU[0], y: FOU[1], ch: 39, big: 1, lab: [[39, 'Prepotente Town Number Four']], conf: 'w', why: [[39, 'A day\'s fighting south of Alucarda.'], [44, 'About 25 km west of the clearing where Miriam is stuck.']], notes: [
    [39, 'A dark little ursine town behind a wall of living vines, with a clock tower and two temples. Nearly everyone in it is in pieces.'],
    [39, 'The nearest pub is an ice hockey bar with nobody left in it. It has a door to the guild, but it is not a safe room.'],
    [44, 'Big Tina did it. She used to be a bear cub who loved ballet.'],
    [44, 'She is a vampire now, and the severed limbs have started to crawl.'],
    [45, 'She is sorting the pieces into an army in the main street. Carl leaves her a rack of missiles.']] },
  { id: 'ynt', kind: 'camp', x: 194, y: 284.4, ch: 45, lab: [[45, 'Small dryad settlement'], [46, 'Burnt dryad settlement']], conf: 'w', why: [[45, 'The first of two towns between Number Four and Miriam.']], notes: [
    [45, 'Its people worship Diwata, whose shrine Carl fell through. The bar is the Y-Not Lounge.'],
    [46, 'Donut kills the mayor with a fireball. Half the town burns, and it is hers.']] },
  { id: 'sev', kind: 'camp', x: 202, y: 282.6, ch: 46, lab: [[46, 'Prepotente Number Seven']], conf: 'w', why: [[46, 'About twenty minutes on by chariot, and ten short of Miriam.']], notes: [[46, 'They stop only for a potion.']] },
  { id: 'sie', kind: 'boss', x: 208.5, y: 283.5, ch: 46, lab: [[46, 'Sierra']], conf: 'w', why: [[46, 'In the air about two kilometres short of Miriam.']], notes: [[46, 'A level 65 neighborhood boss: a flying reptile the size of a giraffe, and a vampire.']] },
  { id: 'clr', kind: 'elite', x: CLR[0], y: CLR[1], ch: 44, big: 1, lab: [[44, 'Where Miriam is stuck'], [47, 'Miriam\'s clearing']], conf: 'w', why: [[44, 'About 25 km from Number Four and a kilometre south of the big bend in the river.']], notes: [
    [44, 'Prepotente is frozen solid with an arm around her, and the sun comes up in ten hours.'],
    [47, 'The dinosaurs\' vampirism began with her. She stays, and dies at sunrise, to end it.'],
    [49, 'Kiwi\'s pack comes hunting. A potion puts Kiwi, and so all of them, on Donut\'s side.'],
    [49, 'Prepotente flies off to kill creepers.']] },
  { id: 'bel', kind: 'camp', x: 214, y: 279, ch: 50, lab: [[50, 'The Belching Termite']], conf: 'g', why: [[50, 'The nearest town to the clearing with a way into the guild. Which side of it is a guess.']], notes: [[50, 'Another of Prepotente\'s towns, with a temple of Diwata in the middle. The pub has two dinosaurs in it.']] },
  { id: 'cr1', kind: 'mob', x: 217, y: 276, ch: 51, lab: [[51, 'First creeper']], conf: 'g', why: [[48, 'The nearest one is about five miles from the clearing. The direction is not said.']], notes: [[51, 'Level 138. They kill it with the trebuchet from a mile away, with Donut up a tree calling the shots.']] },
  { id: 'gra', kind: 'mob', x: 238, y: 254, ch: 51, lab: [[51, 'The elves\' patrol']], conf: 'w', why: [[51, 'About twenty miles south-east of the first creeper.']], notes: [
    [51, 'High elves on white stags have killed the second creeper first.'],
    [51, 'Queen Imogen\'s pet speaks for her from the back of a white rhino. It is Ferdinand, the cat from next door, and he nearly kills Mongo.']] },
  { id: 'tin', kind: 'boss', x: 243, y: 247.5, ch: 52, lab: [[52, 'Big Tina']], conf: 'w', why: [[52, 'In the woods just short of the settlement.']], notes: [
    [52, 'A level 80 city boss: an allosaurus in a tutu, with a tiara and a dead wand. She is Kiwi\'s daughter.'],
    [54, 'Her mother talks her out of eating them.']] },
  { id: 'std', kind: 'down', x: 245, y: 245, ch: 52, big: 1, lab: [[52, 'Dryad settlement with stairs']], conf: 'g', why: [[52, 'Large, and close to the high elves\' border by Carl\'s account. They can only have come a few hours from the patrol, so it is drawn just past it.']], notes: [
    [52, 'Other crawlers took it days ago, and there is a stairwell in the middle of town.'],
    [55, 'Signet is waiting at the edge of town with bad news about the brambles.'],
    [56, 'Edgar the tortoise sends his map of the elves\' castle.']] },
  { id: 'cha', kind: 'camp', x: 262, y: 168, ch: 8, lab: [[8, 'Changeling village']], conf: 'g', why: [[8, 'Deep in the woods on the elves\' side of the river. Even their friends do not know where.']], notes: [
    [8, 'The refugees from the last floor are hiding here.'],
    [54, 'The brambles will get here days before the floor ends.'],
    [62, 'Evacuated. The children are in the guild\'s rooms.']] },
  { id: 'kat', kind: 'camp', x: 222, y: 62, ch: 15, lab: [[15, 'Katia\'s group']], conf: 'g', why: [[15, 'A few hundred miles from Carl in the middle of the forest, near the edge of the Skull Empire\'s territory.']], notes: [
    [15, 'Katia, Elle, Imani, Louis and the rest, with the flying house.'],
    [21, 'They raid a druid town looking for Eva, who has just left.'],
    [36, 'They turn back to help Carl, and flying reptiles stop them half way.']] },
  { id: 'hot', kind: 'sign', x: 47, y: 47, ch: 21, big: 1, lab: [[21, 'Hot springs']], conf: 'b', why: [[21, 'In the south-west corner of the map.']], notes: [
    [21, 'Turned up too high by a patch, which cooked everyone in the water.'],
    [21, 'The lava tubes under them are awake too.']] },
  { id: 'bus', kind: 'camp', x: 47, y: 88, ch: 50, lab: [[50, 'Bush elf village']], conf: 'w', why: [[50, 'Eva had been in the hot springs, so the south-west is likely.'], [51, 'The next creeper is 15 miles west of here, right against the edge of the map.']], notes: [
    [50, 'Eva\'s crew are inside, fighting two creepers.'],
    [51, 'Eva slips away again. Most of her crew are dead or have left her.']] },
  { id: 'rai', kind: 'camp', x: 254, y: 66, ch: 60, lab: [[60, 'The last raid'], [61, 'Diwata\'s hedge']], conf: 'w', why: [[60, 'Two hours ahead of the brambles.'], [62, 'West of the settlement where everyone meets.']], notes: [
    [60, 'Fifteen hunters are holding a town with a big temple and an ice cream shop.'],
    [61, 'The last of them runs into the temple and bursts. The goddess Diwata climbs out of him, and she is Vrah\'s mother.'],
    [61, 'She leaves a two-storey hedge where the temple was.']] },
  { id: 'lin', kind: 'down', x: LIN[0], y: LIN[1], ch: 62, big: 1, lab: [[62, 'Li Na\'s settlement']], conf: 'w', why: [[62, 'East of the last raid, right on the high elves\' border.']], notes: [
    [62, 'The meeting point. Thousands of crawlers are leaving down its stairwell.'],
    [62, 'The brambles are due four and a half hours after they arrive.'],
    [63, 'The elves\' wagons pick up the performers at the border.']] },
  { id: 'cas', kind: 'castle', x: CAS[0], y: CAS[1], ch: 5, big: 1, lab: [[5, 'High elf city'], [20, 'High elf castle'], [74, 'Where the castle stood']], conf: 'b', why: [[5, 'All the way to the south-east.'], [64, 'Against a rocky bluff in the very corner of the map.']], plan: 'cube', planCh: 56, notes: [
    [5, 'Powerful magic users who attack anyone who comes near.'],
    [20, 'The Butcher\'s Masquerade will be here. Its host, Queen Imogen, is a country boss.'],
    [56, 'A plain white cube, 150 metres on a side, with a thin tower at each corner. It could be a sugar cube.'],
    [56, 'The Castle view shows it floor by floor.'],
    [64, 'It is not stone. The whole thing is white wood, carved all over with acorns.'],
    [73, 'The Sledge\'s spell sends it to the ninth floor with everything that belongs to it.'],
    [74, 'What is left is a square pit as wide as the castle and as deep as its cellars.']] },
  { id: 'pit', kind: 'boss', x: CAS[0] - .6, y: CAS[1] - .5, ch: 74, big: 1, lab: [[74, 'The pit']], conf: 'b', why: [[74, 'The hole where the cellars were.']], plan: 'pit', notes: [
    [74, 'Crawlers, hunters, elves and mantises all fall into it together. Four teams go in and one may leave.'],
    [74, 'Diwata, who is really Circe Took, is in one far corner. Imogen is in another.'],
    [74, 'Donut\'s laundry spell strips the goddess off Circe, and her own children finish her.'],
    [75, 'Forty-odd crawlers are still standing near the end, out of seventy or so at the party. Not one hunter gets out.'],
    [75, 'Two baby ogres turn up in the pile. The Popovs have found a way out of the dungeon.']] },
  { id: 'dow', kind: 'down', x: CAS[0] + .3, y: CAS[1] + .3, ch: 75, lab: [[75, 'The stairs']], conf: 'b', why: [[62, 'In the castle\'s cellars, locked until the queen is dead.'], [75, 'About thirty feet from where Carl wakes up.']], notes: [
    [75, 'The brambles close over the pit but leave a dome around the stairs.'],
    [75, 'Carl, Donut and Prepotente go down as a party.']] },

  // the castle view
  { id: 'que', kind: 'boss', ...spot(.5, .55, 7), ch: 56, big: 1, bossCh: 64, pre: 'sign', lab: [[56, 'Throne room, 7th floor'], [64, 'The queen\'s ballroom, 7th floor']], conf: 'b', why: [[56, 'The big room in the middle of the top floor.'], [64, 'Picked out on the diagram the book prints before this chapter.']], f: 95, notes: [
    [56, 'Off limits to guests.'],
    [64, 'She attends from here, alone with her guards. She can hurt the guests in the other ballrooms and they cannot touch her.'],
    [64, 'Queen Imogen is level 145. Under the magic she is someone from Earth, the twin of someone Florin lost.'],
    [71, 'Once she arrives, every ballroom is sealed.']] },
  { id: 'spa', kind: 'sign', ...spot(.3, .3, 6), ch: 70, big: 1, lab: [[70, 'Elves\' spa, 6th floor']], conf: 'g', why: [[70, 'On the sixth floor. Where on it is a guess.']], f: 95, notes: [[70, 'Little tunnels run all round it and into the changing room, which is how Louis works out that they are for the cat.']] },
  { id: 'str', kind: 'sign', ...spot(.93, .5, 5), ch: 64, big: 1, lab: [[64, 'Top of the grand stairs, 5th floor']], conf: 'w', why: [[64, 'A giant staircase climbs from the front entrance to the fifth floor and stops. Which side the front is on is a guess.']], f: 95, notes: [
    [64, 'Visitors go no higher.'],
    [70, 'The cat tunnels cross over near here on the way to the security room.']] },
  { id: 'bra', kind: 'club', ...spot(.24, .55, 4), ch: 56, big: 1, lab: [[56, 'Ballroom A, crawlers, 4th floor']], conf: 'b', why: [[56, 'By the southern entrance, on the fourth floor.']], plan: 'ball', planCh: 64, f: 95, notes: [
    [56, 'Both ballrooms look the same, and the guests see each other as if they shared one room.'],
    [64, 'No spells and no inventory in here. Anyone who starts a fight falls into the Nothing.'],
    [65, 'Signet is suddenly on the guest list.'],
    [71, 'An explosion below takes out part of the floor. The seal holds, and mantises churn under everyone\'s feet.'],
    [72, 'Signet breaks the seal on purpose, on herself.'],
    [73, 'Mantises pour up through the floor.']] },
  { id: 'sec', kind: 'gate', ...spot(.5, .5, 3), ch: 64, big: 1, lab: [[64, 'Security room, 3rd floor'], [71, 'Blown-up security room']], conf: 'b', why: [[64, 'In the very middle of the castle, on the third floor.']], f: 95, notes: [
    [64, 'Four small soul crystals run the rules in the four ballrooms. A bigger one runs the illusion that joins them.'],
    [70, 'Samantha gets in through the cat tunnels and finds the guards already dead.'],
    [71, 'Diwata comes for the crystals. Samantha bites down on them.']] },
  { id: 'brb', kind: 'club', ...spot(.78, .5, 2), ch: 56, big: 1, lab: [[56, 'Ballroom B, hunters, 2nd floor']], conf: 'b', why: [[56, 'On the far side of the castle from the crawlers, on the second floor.']], f: 95, notes: [
    [56, 'All the hunters left on the floor will be in here.'],
    [71, 'Part of its ceiling comes down.'],
    [73, 'The raptors arrive through the floor.']] },
  { id: 'saa', kind: 'camp', ...spot(.24, .55, 1), ch: 56, big: 1, lab: [[56, 'Attendants\' room A, 1st floor']], conf: 'b', why: [[56, 'Three floors below the crawlers\' ballroom.']], f: 95, notes: [
    [56, 'For the pets and helpers of the crawlers who perform.'],
    [64, 'What is put on the stage down here also appears on the stage upstairs.'],
    [64, 'Performers climb a long twisting stair straight from here to the fourth floor.'],
    [70, 'Samantha starts her climb from here.']] },
  { id: 'sab', kind: 'camp', ...spot(.78, .5, 1), ch: 56, big: 1, lab: [[56, 'Attendants\' room B, 1st floor']], conf: 'b', why: [[56, 'Directly below the hunters\' ballroom.']], f: 95, notes: [
    [56, 'The same, for the hunters.'],
    [64, 'Donut makes a fuss until her dinosaurs are kept in this one.'],
    [73, 'Now it is clear why. The hunters are one hole away.'],
    [75, 'Donut explains the trick: a hole cast on one stage opens on all of them.']] },
  { id: 'dun', kind: 'gate', ...spot(.62, .35, -.15), ch: 56, big: 1, lab: [[56, 'Dungeon and secret way in']], conf: 'w', why: [[56, 'On the levels below ground.']], f: 95, notes: [
    [56, 'There are several floors under the cube.'],
    [64, 'Trolls live in the caves in the rock around it. Signet is hiding down here.'],
    [65, 'The changelings are meant to come in this way.']] },
  { id: 'lst', kind: 'down', ...spot(.4, .65, -.15), ch: 62, big: 1, lab: [[62, 'Locked stairwell']], conf: 'w', why: [[62, 'Somewhere in the cellars.']], f: 95, notes: [[62, 'Locked, which is how they know the queen is a boss.'], [71, 'It will still be there if the castle is not.']] },
  { id: 'tow', kind: 'sign', ...spot(0, 1, 8.1), ch: 56, big: 1, lab: [[56, 'Sentry towers']], conf: 'b', why: [[56, 'One at each corner.'], [64, 'Their only doors are on the third floor.']], f: 95, notes: [
    [56, 'The castle\'s only visible defence, now that the moat is empty.'],
    [64, 'Open at the top, each with a few guards who throw magic, and a stair just wide enough for two.'],
    [70, 'Changelings take two of them.'],
    [71, 'The Sledge crashes the flying house into the other two.']] },
  { id: 'des', kind: 'club', x: 164, y: 374.5, ch: 5, lab: [[5, 'The Desperado Club'], [6, 'Buried club entrance']], conf: 'b', why: [[5, 'At the end of the row of pubs in Zockau.'], [58, 'Other towns have doors to the same club.']], plan: 'desp', planCh: 58, f: 8, notes: [
    [5, 'Three storeys of neon.'],
    [6, 'Its front bar collapses. The hunters inside are stuck there.'],
    [58, 'Crawlers are only let into the top floor now. Donut blackmails the door for another way down, behind the last stall in the women\'s bathroom.'],
    [58, 'The Hunting Grounds level is bigger and smarter, with its own guild hall and the Silk Pavilion market.'],
    [58, 'Hunters are trapped on this level, and more on the flooded one below.']] },
];

const STORY = [
  [1, 'About 85,000 crawlers arrive. Somewhere in the north, hunters are waiting to be let loose on them.', 'way'],
  [2, 'They land by a walled dryad town in the rain, and a hunter\'s pets attack them at the gate.', 'dry'],
  [5, 'Carl does not wait for the hunt. He teleports into the hunters\' city and bombs their pubs.', 'zoc'],
  [6, 'They run for the trees. Miriam Dom picks them up.', 'mir'],
  [7, 'She takes them to a looted bugbear town.', 'bug'],
  [9, 'Carl sees the whole map for the first time and has all the bridges broken but one.', 'bri'],
  [10, 'They drive to that bridge. The town on the far side loses its mayor.', 'mon'],
  [11, 'Point Mongo gets its name, some missiles, and a visit from Kiwi\'s pack.', 'kiw'],
  [15, 'Signet leads them to her camp. She wants her mother\'s palace back.', 'cam'],
  [16, 'Back in town, with two of her were-castors as guards.', 'mon'],
  [22, 'Dream elves shell the town. Samantha goes out to deal with it.', 'tre'],
  [24, 'They walk north to join the assault.', 'all'],
  [27, 'Fort Freedom falls, at a price.', 'for'],
  [29, 'They cross the river and walk south into a village that belongs to Lucia Mar.', 'alu'],
  [30, 'Carl is taken away to a convention.', 'alu'],
  [35, 'He comes back into a three-way ambush, and destroys the village.', 'alu'],
  [39, 'A day of fighting south, through two small towns, ends in a third full of the dead.', 'fou'],
  [45, 'They leave Big Tina\'s undead army behind and race to save Miriam.', 'ynt'],
  [47, 'Miriam dies at dawn.', 'clr'],
  [49, 'Donut gains a pack of raptors. Prepotente leaves on his own.', 'clr'],
  [51, 'Fifty creepers have to die in a day. Carl uses a siege engine.', 'cr1'],
  [51, 'The high elves come out of the woods, with Ferdinand.', 'gra'],
  [52, 'The quest fails and the brambles begin.', 'cre'],
  [55, 'Everyone has to move south-east, towards the castle.', 'std'],
  [58, 'A detour through the Desperado Club to find the changelings.', 'des'],
  [60, 'Four raids on the scattered hunters. This is the last.', 'rai'],
  [62, 'The survivors gather at the elves\' border.', 'lin'],
  [64, 'Into the castle by the tradesmen\'s door.', 'cas'],
  [65, 'The party starts.', 'bra'],
  [70, 'Outside, elves, mantises and changelings fight for the towers.', 'tow'],
  [71, 'The security room explodes under the dance floor.', 'sec'],
  [72, 'Donut sings. Signet ends the party.', 'bra'],
  [73, 'The raptors drop in on the hunters, and the castle vanishes.', 'sab'],
  [74, 'Everyone left falls into the pit and fights.', 'pit'],
  [75, 'The queen is dead and the stairs are open.', 'dow'],
];

const RULES = [
  [1, 'The floor lasts 17 days. For the first 30 hours the hunters are shut in Zockau.'],
  [1, 'Hunters are paying visitors, here to kill crawlers.'],
  [1, 'There are 2,344 stairwells. The floor is laid out much like floor 3, but hundreds of years of jungle have grown over the ruins.'],
  [5, 'The map is the same every time: a city in the north, a high elf city in the far south-east, and a river between their two halves. Only the monsters change.'],
  [5, 'Naiads live in the river. Stay out of the water.'],
  [8, 'The Butcher\'s Masquerade is a party for the top 50 crawlers and their guests, at the end of the floor.'],
  [8, 'Kill a hunter and you get a hand as a trophy. A prize counter will take them at the end of the floor.'],
  [8, 'Crawlers can form guilds, with shared rooms that open from any safe room.'],
  [9, 'Caravans keep the main roads clear of traps.'],
  [11, 'Kill a mayor and the town is yours, taxes and guards included. Hunters cannot be mayors, except in Zockau.'],
  [15, 'The hunters have split the map between them. The Hive has the south-west corner, the Dream has the country around Point Mongo, the Skull Empire has the south-east, and the unaffiliated stay near Zockau.'],
  [48, 'World quest: kill all fifty Odious Creepers, scattered over the whole floor, before sunset.'],
  [51, 'There are creepers in every corner of the map except the south-east, where the high elves are.'],
  [52, 'The brambles cover everything except safe rooms and a small space around each stairwell.'],
  [52, 'Safe rooms are now rationed. Ten hours when full, and only killing fills it up again.'],
  [56, 'The party is thirty hours before the end and lasts four or five. Crawlers leave by the castle\'s south door and hunters by the north.'],
  [64, 'If nobody breaks the peace all evening, the queen gets a wish from the goddess Apito. If anyone does, the seal breaks for everyone.'],
  [71, 'After the queen arrives nobody can enter or leave until the party ends or the seal breaks.'],
];

const CHECKS = [
  [9, 'fits', 'A shape 400-odd km by 300-odd km, with its corners rounded off, comes to about 100,000 square kilometres. The outline here is __AREA__ thousand.'],
  [9, 'odd', 'The floor is said to be shaped like Iceland. The area matches, but Iceland is wide and this is tall. A guidebook in Ch 5 calls it round.'],
  [9, 'sum', 'Corner to corner the river\'s ends are about 450 km apart, so at 500 km it only bends a little. The river here is __RIVER__ km, because it has more bends in it than that allows.'],
  [9, 'fits', 'An hour and a half by cart puts the bugbear town about 20 km from Zockau. Forty more to the bridge makes the sixty Miriam says.'],
  [10, 'odd', 'The road runs south and the river it crosses flows from north to south. It has to be running at an angle here, and it is drawn that way.'],
  [15, 'odd', 'Katia is a few hundred miles away, on a map 250 miles tall. From Point Mongo the far south is under 200.'],
  [24, 'fits', 'Three and a half hours on foot from Point Mongo is about 15 to 20 km, which leaves room for the river to grow from 250 feet to a mile and a half.'],
  [46, 'odd', 'Miriam says she is 25 km east of Number Four. When they set off they turn west, and she tells them to keep going west. The map follows her first message, because the big bend in the river fits it.'],
  [52, 'odd', 'At 4.5 km an hour for nearly six days the brambles would cover over 600 km. The floor is not that long. They would be at the castle in under four days.'],
  [52, 'odd', 'Carl says this settlement is close to the elves\' border, but he was near the river a day earlier. The border has to be far to the south for the brambles to reach it when they do.'],
  [55, 'odd', 'The brambles are expected to need over a day from Zockau to the river. Sixty kilometres at 4.5 an hour is thirteen hours.'],
  [62, 'fits', 'With eight hours to the party the brambles are 4.5 hours off. With five to go they are 1.5 hours off. Both give the same moment.'],
  [62, 'odd', 'The meeting point is a large settlement when they arrive and a small town three hours later. The timings say it is one place, so the map shows one.'],
  [64, 'fits', 'The plan notes, the tortoise\'s map and the printed diagram agree: hunters on the second floor, crawlers on the fourth, the queen on the seventh.'],
  [73, 'fits', 'The raptors were moved to the room under the hunters nine chapters before anyone needed to know.'],
  [75, 'fits', 'The party starts thirty hours before the end and runs for a few hours. The stairs open with more than twenty left.'],
];

const S = (...h) => h.map(p => iso(...p).slice(0, 2));
const ROUTE = [ // [chapter, path on the map, path in the castle]
  [2, [[116.6, 253], [117.4, 251.5]]],
  [5, [[159, 373], [161, 371]]],
  [6, [[161, 371], [163, 367]]],
  [7, [[163, 367], [160, 362], [159.5, 351]]],
  [10, [[159.5, 351], [160.6, 330], BRI, MON]],
  [11, [MON, [160, 306.5], MON]],
  [15, [MON, BRI, [160.5, 317], [167.5, 322.5]]],
  [16, [[167.5, 322.5], [160.5, 317], BRI, MON]],
  [24, [MON, [161.6, 311.25], [162, 319], [170, 327], [178, 330.5]]],
  [25, [[178, 330.5], [184, 329]]],
  [29, [[184, 329], [185.4, 323.8], ALU]],
  [39, [ALU, [185.4, 306], [187, 296], FOU]],
  [45, [FOU, [194, 284.4]]],
  [46, [[194, 284.4], [202, 282.6], [208.5, 283.5]]],
  [47, [[208.5, 283.5], CLR]],
  [50, [CLR, [214, 279]]],
  [51, [[214, 279], [217, 277], [228, 266], [238, 254]]],
  [52, [[238, 254], [243, 247.5]]],
  [55, [[243, 247.5], [245, 245]]],
  [60, [[245, 245], [243, 206], [250, 150], [246, 104], [254, 66]]],
  [62, [[254, 66], LIN]],
  [63, [LIN, [285, 46], [294, 33]]],
  [64, [[294, 33], CAS], S([.1, 1.12, 1], [.24, .7, 1], [.24, .55, 1], [.24, .55, 4])],
  [73, [CAS], S([.24, .55, 4], [.3, .5, 4])],
  [74, [CAS, [CAS[0] - .6, CAS[1] - .5]]],
  [75, [[CAS[0] - .6, CAS[1] - .5], [CAS[0] + .3, CAS[1] + .3]]],
];

const PLANS = {
  zoc: { w: 340, h: 226, cap: 'The hedge, the row of seven pubs and who is at each end are from the book. Left and right are a guess.', svg: () =>
    box(96, 10, 148, 84, 'park6') + box(154, 38, 32, 28, 'down') + '<circle class="gt" cx="212" cy="34" r="6"/>' + box(6, 100, 328, 26, 'hall') + box(8, 134, 24, 40, 'safe6') + Array.from({ length: 5 }, (_, i) => box(38 + i * 34, 134, 28, 44, 'f')).join('') + box(210, 134, 52, 50, 'warm') + box(268, 134, 66, 72, 'club6')
    + [[264, 146], [204, 146], [136, 146], [68, 146]].map(p => `<circle class="gem" cx="${p[0] + 1}" cy="${p[1]}" r="4"/>`).join('') + box(6, 206, 256, 14, 'hall')
    + txt(170, 58, 'stairs') + txt(212, 20, 'statue') + txt(120, 84, 'hedge') + txt(170, 117, 'street') + txt(6, 190, 'Scuttlebutt,|the safe room', 'start') + txt(236, 160, 'Ladies|Love It') + txt(301, 166, 'Desperado|Club') + txt(130, 160, 'five more pubs') + txt(296, 220, 'yellow: bombs') },
  mon: { w: 340, h: 236, cap: 'The bridge, the north gate, six entrances and the row of churches are from the book. The streets are decoration, and so is where each building stands.', svg: () =>
    '<path class="river6" d="M0 34Q90 4 170 30T340 22"/>' + box(158, 8, 22, 46, 'warm') + '<path class="room" d="M52 62H288L312 100V180L270 212H82L34 178V98z"/>' + box(161, 62, 16, 150, 'hall') + box(38, 128, 272, 12, 'hall') + box(160, 57, 18, 9, 'door') + box(160, 207, 18, 9, 'door') + box(30, 128, 8, 14, 'door') + box(308, 128, 8, 14, 'door') + box(86, 58, 14, 8, 'door') + box(240, 58, 14, 8, 'door')
    + box(184, 78, 34, 18, 'safe6') + box(56, 150, 90, 14, 'patch2') + box(268, 84, 28, 24, 'patch2') + box(198, 156, 34, 22, 'club6') + (CH >= 22 ? box(66, 78, 30, 26, 'burn6') + box(104, 84, 26, 30, 'burn6') : '')
    + txt(214, 30, 'covered bridge', 'start') + txt(201, 110, 'Galleon\'s Lap') + txt(101, 180, 'a row of churches') + txt(282, 124, 'Hellik') + txt(215, 194, 'Club Vanquisher') + txt(169, 230, 'south gate, and the jungle') + (CH >= 22 ? txt(98, 96, 'shelled') : '') },
  fort: { w: 340, h: 214, cap: 'Looking across the river from west to east. Not to scale: the water is over a mile and a half wide.', svg: () =>
    '<path class="bank6" d="M0 0H86L70 214H0z"/><path class="bank6" d="M340 0H292L300 214H340z"/><path class="water6" d="M86 0H292L300 214H70z"/>' + box(4, 98, 74, 9, 'hall') + '<path class="stair" d="M74 90V116"/><path class="room" d="M112 70H166V136H112z"/>' + [[106, 64], [158, 64], [106, 128], [158, 128]].map(p => box(p[0], p[1], 14, 14, p[1] > 100 && p[0] > 140 ? 'dark' : 'f')).join('') + '<path class="glass" d="M110 92h5v22h-5z"/>'
    + Array.from({ length: 9 }, (_, i) => `<circle class="gem" cx="${22 + (i * 29) % 52}" cy="${26 + i * 20}" r="2.6"/>`).join('')
    + txt(140, 108, 'Fort|Freedom') + txt(36, 16, 'north shore') + txt(40, 122, 'paved trail') + txt(88, 86, 'arch') + txt(132, 156, 'stained glass window') + txt(150, 40, 'a quarter of a mile') + txt(314, 100, 'south|shore') + txt(240, 108, 'naiads') + txt(34, 206, 'traps') },
  alu: { w: 340, h: 226, cap: 'Two ways in, a pub up a tree in the middle, and a temple. Where each stands is a guess.', svg: () =>
    '<path class="room" d="M40 20H300L322 120L292 206H54L20 120z"/>' + box(160, 14, 20, 9, 'door') + box(160, 201, 20, 9, 'door') + box(162, 24, 16, 176, 'hall') + box(188, 38, 64, 32, 'safe6') + `<circle class="${CH >= 35 ? 'burn6' : 'tree6'}" cx="124" cy="104" r="28"/>` + '<path class="stair" d="M94 124Q112 150 142 132"/>' + box(206, 116, 60, 48, 'patch2') + `<circle class="tree6" cx="72" cy="58" r="16"/><circle class="tree6" cx="74" cy="168" r="18"/><circle class="tree6" cx="280" cy="188" r="12"/>` + (CH >= 35 ? '<path class="field" d="M184 88h8M188 82v14"/>' : '')
    + txt(220, 56, 'Aloe Mana') + txt(220, 84, 'safe room') + txt(124, 100, 'treehouse|pub') + txt(236, 144, 'temple of|Diwata') + txt(170, 12, 'from the river') + txt(170, 222, 'south') },
  cube: { w: 340, h: 236, cap: 'From above. The front door is assumed to be in the north side, away from the cliff.', svg: () =>
    '<path class="rock6" d="M0 236V206L60 196L150 204L250 190L300 176L306 90L322 0H340V236z"/>' + box(76, 22, 188, 164, 'moat6') + box(90, 36, 160, 136, 'cube6') + [[90, 36], [250, 36], [90, 172], [250, 172]].map(c => `<circle class="cube6" cx="${c[0]}" cy="${c[1]}" r="10"/>`).join('') + box(156, 32, 28, 8, 'door') + box(156, 168, 28, 8, 'door') + box(86, 90, 8, 24, 'door x') + box(100, 128, 140, 34, 'club6') + box(100, 46, 140, 34, 'warm')
    + txt(170, 16, 'north entrance, hunters leave here') + txt(170, 67, 'hunters\' side') + txt(170, 108, 'where the elves live') + txt(170, 149, 'crawlers\' side') + txt(170, 186, 'south entrance') + txt(170, 224, 'cliff, and the edge of the map') + (CH >= 64 ? txt(72, 106, 'goods|entrance', 'end') : '') + txt(278, 34, 'tower', 'start') },
  ball: { w: 340, h: 238, cap: 'Ballroom A. The stage on the right, the prize counter opposite it, the buffet in a corner and four pillars are from the book. The other ballroom is the same.', svg: () =>
    box(10, 12, 320, 206, 'room') + box(262, 24, 60, 182, 'club6') + '<path class="field" d="M262 24Q256 40 262 56T262 88T262 120T262 152T262 184T262 206"/>' + box(18, 86, 14, 66, 'patch2') + box(20, 22, 70, 13, 'gold6') + box(20, 44, 70, 13, 'dark') + box(104, 78, 110, 84, 'dance6') + [[96, 70], [222, 70], [96, 170], [222, 170]].map(c => `<circle class="gt" cx="${c[0]}" cy="${c[1]}" r="7"/>`).join('') + box(238, 100, 14, 40, 'warm') + box(150, 213, 34, 9, 'door') + box(106, 8, 26, 8, 'door') + '<circle class="tree6w" cx="159" cy="120" r="17"/>' + (CH >= 71 ? '<path class="burn6" d="M26 170L66 162L92 186L82 212L20 212z"/>' : '')
    + txt(292, 116, 'stage') + txt(36, 170, CH >= 71 ? 'hole' : '', 'start') + txt(38, 118, 'prize|counter', 'start') + txt(96, 33, 'gold trays: crawlers', 'start') + txt(96, 55, 'black trays: hunters', 'start') + txt(159, 154, 'dance floor, white tree overhead') + txt(244, 94, 'judges') + txt(167, 234, 'way in, guarded') },
  pit: { w: 340, h: 230, cap: 'From above, as wide as the castle was. Who was in which corner is a guess, except that the goddess and the queen were in far corners.', svg: () =>
    '<path class="thorn6" d="M0 0H340V230H0z"/>' + box(60, 14, 220, 200, 'dark') + '<circle class="field" cx="96" cy="50" r="22"/><circle class="field" cx="246" cy="180" r="22"/><circle class="gt" cx="140" cy="92" r="6"/>' + box(168, 112, 20, 20, 'down') + '<path class="dash" d="M178 122m-30 0a30 30 0 1 0 60 0a30 30 0 1 0-60 0"/><path class="beam" d="M134 86L112 64"/>'
    + txt(96, 86, 'Diwata, who|is Circe') + txt(246, 148, 'Queen Imogen') + txt(134, 112, 'Carl') + txt(178, 148, 'the stairs') + txt(178, 168, 'space the brambles leave') + txt(170, 228, 'brambles on every side') },
  desp: { w: 340, h: 250, cap: 'One club, three levels, seen from the side. Each level is one floor of the dungeon. Only the bathroom stair and the rooms named are from the book.', svg: () =>
    box(20, 12, 300, 60, 'room') + box(20, 82, 300, 84, 'room') + box(20, 176, 300, 60, 'room') + box(28, 24, 44, 44, 'patch2') + box(28, 100, 44, 62, 'patch2') + box(28, 188, 44, 44, 'patch2') + '<path class="stair" d="M50 62v52l0 84"/>' + box(80, 24, 232, 44, 'f') + box(80, 100, 60, 28, 'warm') + box(80, 132, 60, 30, 'f') + box(146, 100, 76, 62, 'club6') + box(228, 100, 84, 28, 'safe6') + box(228, 132, 84, 30, 'f') + box(80, 188, 232, 44, 'water6') + box(312, 32, 10, 24, 'door') + box(312, 206, 10, 20, 'door x')
    + txt(196, 50, 'the level crawlers know') + txt(50, 22, 'women\'s room') + txt(110, 118, 'bar') + txt(110, 151, 'kitchen') + txt(184, 135, 'casino') + txt(270, 118, 'Silk Pavilion') + txt(270, 151, 'guild hallway') + txt(196, 94, 'Hunting Grounds level') + txt(196, 214, 'Larracos level, flooded') + txt(50, 247, 'no entry') },
};

const LEN = a => a.reduce((s, p, i) => i ? s + Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) : 0, 0), AREA = a => Math.abs(a.reduce((s, p, i) => { const q = a[(i + 1) % a.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
CHECKS.forEach(c => { c[2] = c[2].replace('__AREA__', Math.round(AREA(WORLD) / 1000)).replace('__RIVER__', Math.round(LEN(RIVER) / 10) * 10); });
// Trees, thicker towards the castle. Decoration, fixed seed.
const TREES = (() => { const r = rnd(60617), o = ['', '']; for (let i = 0; i < 2600; i++) { const x = 12 + r() * 322, y = 4 + r() * 424, z = r(); if (z > .22 + .78 * Math.exp(-Math.hypot(x - CAS[0], y - CAS[1]) / 190) || !within([x, y], WORLD) || (Math.hypot((x - 161) / 36, (y - 399) / 19) < 1) || Math.hypot(x - ZOC[0], y - ZOC[1]) < 7 || Math.hypot(x - CAS[0], y - CAS[1]) < 5) continue; const w = 1.1 + r() * 1.1; o[x > 200 && y < 160 ? 1 : 0] += `M${P2(x - w, y)}Q${P2(x - w, y + w * 1.5)} ${P2(x, y + w * 1.5)}T${P2(x + w, y)}`; } return o; })();
const BRIDGES = [12, 40, 66, 96, 128, 142, 158, 176, 196, 214, 232, 250].map(i => [i, RIVER[Math.min(i, RIVER.length - 2)], RIVER[Math.min(i, RIVER.length - 2) + 1]]);

const MAP = {
  key: 'floor6-ch', max: 75, U: UU, focus: 26, minor: 3.2, hoodMin: .5, cap: 40, min: .5, hoodHead: 'Regions', note: 'On the map, north is up. Drag, pinch, tap anything.', source: 'Paraphrased from The Butcher\'s Masquerade, book 5. An unofficial fan project.',
  views: [{ id: 'all', label: 'Map', ch: 5, box: [6, -4, 336, 432] }, { id: 'riv', label: 'River', ch: 9, box: [146, 268, 224, 340] }, { id: 'elf', label: 'Elf lands', ch: 52, box: [238, 0, 334, 84] }, { id: 'cas', label: 'Castle', ch: 56, box: [CX - 150, FY - 40, CX + 150, FY + 8.6 * GAP + 24] }],
  region: CH => CH < 10 ? 'all' : CH < 21 ? 'riv' : CH === 21 ? 'all' : CH < 48 ? 'riv' : CH === 56 ? 'cas' : CH < 60 ? 'all' : CH < 64 ? 'elf' : CH < 74 ? 'cas' : 'elf',
  me: CH => CH === 33 || CH === 34 ? 'Carl' : 'Carl & Donut',
  early: CH => CH < 5 ? [86, 222, 200, 388] : CH > 4 && CH < 9 ? [104, 326, 216, 428] : CH > 73 ? [286, 14, 314, 38] : null,
  hoodKind: o => ({ kap: 'District', lia: 'District', elf: 'Territory', val: 'Valley', din: 'Hunting territory' })[o.id],
  legend: CH => (CH < 9 ? 'A rough layout. The book has given directions so far, but no distances.' : 'Drawn to scale in kilometres. The size of the floor, the river\'s two ends and the main road are from the book. The coastline, trees, streams, lakes and the exact bends of the river are decoration.') + (CH >= 9 ? ' Broken marks on the river are bridges. The book says there are at least a dozen but not where.' : '') + (CH >= 52 ? ' The dark edge is the brambles. They are drawn growing at 3.4 km an hour, not 4.5, because only that puts them in the right place at the right time.' + (CH >= 74 ? ' The gap they leave around the castle is really about 30 metres.' : '') : '') + (CH >= 56 ? ' Castle shows the seven floors stacked up, south on the left. The maze on each floor is decoration.' : ''),
  labels: CH => [...(CH >= 15 ? [[30, 92, 'The Hive\'s ground', 1, .5], [146, 319, 'The Dream\'s ground', 0, 1], [176, 354, 'Unaffiliated hunters', 1, 1], [238, 92, 'Skull Empire\'s ground', 0, .5]] : []), ...(CH >= 10 ? [[199.5, 307, 'The river', 0, 1]] : []), ...(CH >= 56 ? [...[1, 2, 3, 4, 5, 6, 7].map(f => [CX - HW - 15, FY + f * GAP, String(f), 0, .4]), [CX - 92, FY + GAP * 1 + 44, 'South', 0, .4], [CX + 92, FY + GAP * 1 - 42, 'North', 0, .4]] : [])],
  under(CH, { maze }) {
    let s = ''; const p = (c, d) => { s += `<path class="${c}" d="${d}"/>`; };
    if (CH >= 5) p('land6', poly(WORLD, true));
    if (CH >= 56) { // the castle, a plate for each floor
      const M = maze(7717, 15), G = CH >= 74 ? ' gone' : '';
      const col = (s2, e) => p('mast6' + G, poly([iso(s2, e, 3), iso(s2, e, 8.1)]));
      p('rock6' + G, plate(-.35, -.18, 1.18, -.18, 1.18));
      for (const f of [-.15, 1, 2, 3, 4, 5, 6, 7]) {
        if (f === 1) p('ground6', plate(1, -.22, 1.22, -.22, 1.22));
        p('plate6' + (f < 1 ? ' low' : '') + G, plate(f)); s += `<path class="maze6${G}" transform="matrix(${1.16 * HW * UU / 100} ${HH * UU / 100} ${.84 * HW * UU / 100} ${-HH * UU / 100} ${(CX - HW) * UU} ${-(FY + f * GAP) * UU})" d="${M}"/>`;
        if (f === 1) { p('ra6' + G, plate(1, .08, .4, .33, .77)); p('rb6' + G, plate(1, .62, .94, .28, .72)); }
        if (f === 2) p('rb6' + G, plate(2, .62, .94, .28, .72));
        if (f === 3 && CH >= 64) p('rs6' + (CH >= 71 ? ' hit' : '') + G, plate(3, .42, .58, .42, .58));
        if (f === 4) p('ra6' + G, plate(4, .08, .4, .33, .77));
        if (f === 7) p('rq6' + G, plate(7, .32, .68, .33, .77));
      }
      for (const [a, b] of [[0, 0], [0, 1], [1, 0], [1, 1]]) col(a, b);
      if (CH >= 64) { p('grand6' + G, poly([iso(.97, .5, 1), iso(.93, .5, 5)])); p('twist6' + G, poly(smooth([iso(.12, .72, 1), iso(.16, .78, 1.7), iso(.08, .72, 2.4), iso(.16, .78, 3.2), iso(.12, .72, 4)].map(a => a.slice(0, 2)), 6))); }
      if (CH >= 70) p('cat6' + G, poly([iso(.3, .4, 1), iso(.3, .3, 3), iso(.3, .3, 5), iso(.62, .35, 5), iso(.55, .5, 3)]));
      if (CH >= 71 && CH < 74) p('burst6', poly([iso(.4, .4, 4), iso(.34, .55, 4), iso(.5, .5, 3), iso(.66, .45, 2.05), iso(.7, .6, 2.05), iso(.54, .56, 3)], true));
      if (CH >= 73) p('hole6' + G, poly([iso(.78, .5, 1), iso(.78, .5, 2)]));
    }
    return s;
  },
  over(CH) {
    let s = ''; const p = (c, d) => { s += `<path class="${c}" d="${d}"/>`; };
    p('tree', TREES[0]);
    if (CH < 5) return s; // the outline and the river come with the guidebook in Ch 5
    p('tree deep', TREES[1]);
    if (CH >= 9) { TRIBS.forEach(t => p('trib', poly(t))); LAKES.forEach(([x, y, a, b]) => p('lake', `M${P2(x - a, y)}a${a * UU} ${b * UU} 0 1 0 ${2 * a * UU} 0a${a * UU} ${b * UU} 0 1 0 ${-2 * a * UU} 0z`)); }
    p('river', poly(RIVER));
    if (CH >= 25) p('lake', poly(smooth([[176, 325.2], [181, 327.7], [186, 327.6], [190.5, 326.2], [186.5, 324.6], [181, 324.3], [176, 325.2]], 6), true));
    if (CH >= 9) {
      p('road', poly(smooth([ZOC, [160, 360], [159.5, 351], [160.6, 330], BRI, [160.2, 300], [166, 268], [172, 240], [178, 214]], 6)));
      BRIDGES.forEach(([, a, b]) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * 3, ny = (b[0] - a[0]) / l * 3; p('span' + (CH >= 10 ? ' brk' : ''), poly([[a[0] - nx, a[1] - ny], [a[0] + nx, a[1] + ny]])); });
      p('span', poly([[159.7, 312.4], [160.2, 310.9]]));
    }
    if (CH >= 21) p('steam', [[40, 44], [46, 40], [54, 44], [52, 52], [42, 53]].map(([x, y]) => `M${P2(x, y)}q3 -4 0 -8t0 -8`).join(''));
    if (CH >= 64 || CH >= 20) p('grove', [[-6, 3], [-7, -4], [-2, 7], [4, 7], [7, 1]].map(([a, b]) => `M${P2(CAS[0] + a, CAS[1] + b)}v-5m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0`).join(''));
    const f = [...FRONT].reverse().find(x => x[0] <= CH);
    if (f) {
      const R = f[1], d = SEEDS.map(([x, y]) => `M${P2(x - R, y)}a${R * UU} ${R * UU} 0 1 0 ${2 * R * UU} 0a${R * UU} ${R * UU} 0 1 0 ${-2 * R * UU} 0z`).join('');
      s += `<clipPath id="w6"><path d="${poly(WORLD, true)}"/></clipPath><g clip-path="url(#w6)" class="bram">${CH < 74 ? `<path class="thorne" d="${d}"/><path class="thorn" d="${d}"/>` : `<path class="thorn full" d="${poly(WORLD, true)}M${P2(CAS[0] - 1.5, CAS[1])}a${1.5 * UU} ${1.5 * UU} 0 1 0 ${3 * UU} 0a${1.5 * UU} ${1.5 * UU} 0 1 0 ${-3 * UU} 0z"/>`}</g>`; // by Ch 74 only the castle's clearing is left
    }
    return s;
  },
};
