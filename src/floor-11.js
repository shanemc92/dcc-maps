/* Floor 11, A Parade of Horribles: the data. src/flat-map.js is the app that draws it.
   The road and the arena are drawn to one scale, because the book gives a size for both: the route is 3 km, and the arena is a dozen football fields.
   One unit is 10 m there. Two panels sit in the empty corners at scales of their own: the order of the floats, and the resort inside the centipede.
   The road runs from bottom left to top right only because that fits a screen. The book gives no compass direction.
   conf: b = the book says where, w = worked out from the book's directions, g = a guess in the right area. */
const UU = 10, P2 = (x, y) => `${(x * UU).toFixed(1)} ${(-y * UU).toFixed(1)}`, poly = (a, z) => 'M' + a.map(p => P2(...p)).join('L') + (z ? 'z' : '');
const disc = (x, y, r) => `M${P2(x - r, y)}a${r * UU} ${r * UU} 0 1 0 ${2 * r * UU} 0a${r * UU} ${r * UU} 0 1 0 ${-2 * r * UU} 0z`, bx = (x0, y0, x1, y1) => poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], true);
const curve = a => { let d = 'M' + P2(...a[0]); for (let i = 0; i < a.length - 1; i++) { const p = a[i - 1] || a[i], q = a[i], r = a[i + 1], s = a[i + 2] || r; d += `C${P2(q[0] + (r[0] - p[0]) / 6, q[1] + (r[1] - p[1]) / 6)} ${P2(r[0] - (s[0] - q[0]) / 6, r[1] - (s[1] - q[1]) / 6)} ${P2(...r)}`; } return d; };
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647, D = Math.PI / 180, at = (deg, r, o = [0, 0]) => [o[0] + r * Math.sin(deg * D), o[1] + r * Math.cos(deg * D)]; // a compass bearing and a distance
const blob = (x, y, rx, ry, s, n = 30) => { const q = rnd(s * 977), o = q() * 6; return Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, k = .93 + .07 * Math.sin(3 * a + o) + (q() - .5) * .08; return [x + k * rx * Math.cos(a), y + k * ry * Math.sin(a)]; }); };

// The road. d is the distance walked, 0 to 300, and o is to the walker's left. "Mostly straight", so it bends a little
const TILT = 35 * D, RX = Math.cos(TILT), RY = Math.sin(TILT), LEN = 300;
const road = (d, o = 0) => { const u = o + (d > 0 && d < LEN ? 2.2 * Math.sin(d / LEN * 3 * Math.PI) : 0); return [d * RX - u * RY, d * RY + u * RX]; };
const along = (a, b, o = 0, n = 90) => Array.from({ length: n + 1 }, (_, i) => road(a + (b - a) * i / n, o));
const car = (d, o, l, w = .32) => poly([road(d - l / 2, o - w / 2), road(d + l / 2, o - w / 2), road(d + l / 2, o + w / 2), road(d - l / 2, o + w / 2)], true);
// The arena. A dozen football fields come to a circle about 285 m across. The road meets it at a bearing of 235 degrees from its middle
const RA = 14.2, RO = 17.6, AC = [(LEN + RO) * RX, (LEN + RO) * RY], ar = (deg, r) => at(deg, r, AC), DOOR = road(LEN), GATEIN = ar(235, RA - .6);
const JUDGE = 279, BAY = i => (3 - i) * 10; // garage i, 1 to 5, across the bottom of the road
const GAR = road(-13, BAY(5)), SAFE = road(-21.5, BAY(5)), PARK = ar(214, 9.6), SPIRAL = Array.from({ length: 61 }, (_, i) => ar(236 + i * 6.9, 8.4 - i * .083)), HEAD = SPIRAL[0], SEAT = ar(322, 15.9), END = ar(238, 10.9), SIDE = [98, 104, 110, 116, 122, 128, 134];
// The line-up panel, five strips of road going right. The club panel, a slice through the centipede
const LP = [-24, 120, 114, 198], ROW = i => 189.5 - i * 14.6, CP = [128, -16, 274, 66];

const HOODS = [
  { id: 'bays', name: 'The garages', x: -34, y: -34, w: 38, h: 46, at: [road(-13, 27)], ch: 88, col: '#6a12d8', conf: 'g', shape: poly([road(-26, 26), road(-5, 26), road(-5, -26), road(-26, -26)], true), why: [[88, 'Every group has a garage at the start of the route. How they stand to one another is a guess.']], notes: [
    [88, 'The garages from floor 10, joined together until there are five, one for each group of floats.'],
    [90, 'Everybody is told to go to the staging area when the ninety minutes are up.']] },
  { id: 'road', lab: [[88, 'The parade route'], [89, 'The yellow brick road']], x: 60, y: 40, w: 110, h: 80, at: [road(118, 8)], out: 1, ch: 88, col: '#f5d000', conf: 'b', shape: poly([...along(0, LEN, 3.4), ...along(LEN, 0, -3.4)], true), why: [[88, 'Three kilometres, from the garages to the arena.'], [89, 'Nearly straight on the screens. The bends here are a guess.']], notes: [
    [88, 'Three kilometres, with spectators on both sides who are not allowed to attack.'],
    [89, 'It is on every screen there is: yellow bricks through a grass plain with no end to it.'],
    [91, 'People stand along both edges in a knee-high fog, about ten deep, all the way to the arena. Rags, bare dirty arms, and a big round carnival mask on every head, the babies included.'],
    [91, 'They are called horribles. They make no sound, and the game says they are not really here.'],
    [92, 'The story is told as the floats go along. In the middle of it the crowd falls down dead, the masks break, and everyone gets up again as the monster on the mask.'],
    [92, 'One of them, a troll, turns out to be a copy of a troll that died in a crawl long ago.']] },
  { id: 'lines', name: 'The line-up', x: LP[0], y: LP[1], w: LP[2] - LP[0], h: LP[3] - LP[1], at: [[45, 201.4]], ch: 88, col: '#ff00d4', conf: 'b', shape: bx(...LP), why: [[88, 'The five themes are listed in this order.'], [92, 'They pass the judges in the same order.']], notes: [
    [88, 'Five groups, front of the parade at the top. Everything moves to the right.'],
    [88, 'Resolution, Decision, Betrayal, Destruction, Vengeance. Nobody is told why.'],
    [92, 'They are the five parts of the AI\'s own life story. It tells four, one to a float, and says the last one has not been written.'],
    [92, 'This panel is not to the scale of the road. Real spaces between the floats are not given.']] },
  { id: 'arena', name: 'The arena', x: AC[0] - RO, y: AC[1] - RO, w: 2 * RO, h: 2 * RO, at: [ar(0, 20)], out: 1, ch: 88, col: '#ff3b3b', conf: 'b', shape: disc(...AC, RO), why: [[88, 'At the end of the route.'], [93, 'A dozen football fields make a circle about 285 m across, and it is drawn that size on the same scale as the road. That it is round is a guess.']], notes: [
    [88, 'It is meant to stand for the crawl itself. Monsters killed on floor 10 will be here, or the people voted in to take their places, and a floor boss.'],
    [91, 'Donut can see it from the start of the road.'],
    [93, 'Hard dirt, a white tree in the middle, and thousands of monsters still popping in. Some are fighting each other already.'],
    [93, 'The stand-ins run about in masks of the monsters they replace, a hundred to one against them. Panthers pull down a woman, and under the mask she is an orc.'],
    [94, 'The monsters back away from the centipede.'],
    [95, 'About a third of them die in the second attack.'],
    [96, 'The trucks and animals of floor 10 still have all their upgrades, and they mow down everything that is left.'],
    [98, 'Nothing is left in it but crawlers, their friends and hundreds of masks.']] },
  { id: 'club', name: 'Club Scolopendra', x: CP[0], y: CP[1], w: CP[2] - CP[0], h: CP[3] - CP[1], at: [[236, 45]], ch: 95, col: '#a8401f', conf: 'w', shape: bx(...CP), why: [[95, 'Inside the centipede. The rooms are in the order Carl goes through them, and the lobby is on a lower level. Sizes are a guess.']], notes: [
    [95, 'The resort for rich tourists. It lies on floor 18, inside the sleeping boss, and it has come along with her.'],
    [95, 'It used to be luxury. Now it is blood, orange webs and screaming.'],
    [97, 'When the centipede melts there is nothing left to be inside of.'],
    [99, 'The tourists died with it and came back to life, as they always do. Nobody outside can say how, or where they are.']] },
];

const PLACES = [
  { id: 'gar', kind: 'home', name: 'Carl\'s garage', x: GAR[0], y: GAR[1], ch: 88, big: 1, f: 12, conf: 'b', plan: 'gar', why: [[88, 'Where Carl and Donut land. Group five.']], notes: [
    [88, 'Much bigger than it was. The truck is mended, and next to it stand One Fine Pig\'s truck, the bear and the black dog that Donut took from dead teams.'],
    [88, 'A flash, and it grows again. Prepotente and Jurgen are in it now with their tapir, an ice-cream truck, a set of airport stairs on wheels, a battered pickup and a crowd of gremlins and engineers.'],
    [88, 'It counts as a safe room on this floor.'],
    [89, 'Fifty emergency gremlins do the building.'],
    [90, 'Donut grows thousands of dahlias, black, gold, magenta and white, and every inch of everything gets some.'],
    [98, 'Whoever is not a crawler goes back this way to get out. What will not drive is left behind.']] },
  { id: 'safe', kind: 'safe', name: 'The safe room', x: SAFE[0], y: SAFE[1], ch: 89, min: .35, f: 12, conf: 'b', why: [[89, 'Through a door in the garage.']], notes: [
    [89, 'The screen shows the galaxy\'s tunnels, then Earth, then the yellow road with a clock on it.'],
    [89, 'Mordecai has no body this time. He is a spirit that lives in things, and at the moment he is the kitchen table.'],
    [89, 'Donut\'s prize for the floor she skipped is a spell that can shut off somebody\'s class, gods included. It will not work before floor 12.'],
    [90, 'Carl has left the party, so he gets one room of his own, with its own door.'],
    [95, 'It does not keep Scolopendra out. Bucket Boy is hit by the worms in here, and a healer reaches him in time.']] },
  { id: 'start', kind: 'flag', name: 'Start of the parade', x: road(2)[0], y: road(2)[1], ch: 88, big: 1, out: 1, f: 14, conf: 'b', plan: 'clock', why: [[88, 'The garages open on to it.']], notes: [
    [88, 'Ninety minutes to get here with something worth looking at.'],
    [91, 'No sun and no shadows. The fog covers the grass and stops in a neat line where the bricks begin.'],
    [92, 'Chaco comes by on a giant donkey to lead them off, and sad cello music starts up.']] },
  { id: 'girl', kind: 'sign', name: 'The girl in the goblin mask', x: road(9, -1.4)[0], y: road(9, -1.4)[1], ch: 91, min: .5, f: 6, conf: 'w', why: [[91, 'Next to Carl\'s truck while it waits at the back of the line.']], notes: [
    [91, 'About eight, arms too long, in a bright green mask with tusks. She scratches her leg with her shoe.'],
    [91, 'The game says that she no longer exists, and that nobody remembers her name or her face. She was what some call a Primal, and the AI says that it is made out of her and everybody else in the crowd.'],
    [92, 'She falls with the rest of them when the story gets to the war.']] },
  { id: 'ship', kind: 'sign', name: 'The airship', x: 0, y: 0, ch: 91, gone: 94, min: .5, f: 9, conf: 'b', move: [[91, ...road(15, 2.6)], [92, ...road(JUDGE - 2, 2.8)]], why: [[91, 'Over the back of the parade.'], [92, 'It opens over the stands.']], notes: [
    [91, 'A troop carrier taken in Faction Wars, a plain grey box with fans. It is on Florin\'s float list but keeps near Carl. Donut is cross that nobody put flowers on it.'],
    [92, 'It is full of sluggalos, and they come out over the judges.'],
    [93, 'Its work is done and it goes back to the garages.']] },
  { id: 'stand', kind: 'sign', name: 'The judging stands', x: road(JUDGE, -2.4)[0], y: road(JUDGE, -2.4)[1], ch: 88, big: 1, out: 1, f: 8, conf: 'b', why: [[88, 'Near the end of the route, and the arena is not far past them.'], [92, 'On both sides of the road. The exact distance is a guess.']], notes: [
    [88, 'Anything a team wants to perform should start here.'],
    [92, 'The people in these seats are not horribles. They are tourists who were voted into the arena, too many for it to hold, so some are tied up here in masks.'],
    [92, 'Team one gets a C from the AI, and then it breaks all their legs.'],
    [92, 'Prepotente stops his tapir between the stands and sings the song he never got to sing in the bar. The tapir does the drums.'],
    [92, 'Carl speaks last. Revenge is for the one who hurt you, he says, and vengeance is for everybody who watched. Then the slugs fall on them.']] },
  { id: 'lam', kind: 'god', name: 'Lamashtu, with the microphone', x: road(JUDGE + 3, 3.2)[0], y: road(JUDGE + 3, 3.2)[1], ch: 92, min: .5, f: 8, conf: 'b', why: [[92, 'She leaves the road by the stands and waits there while the floats go by.']], notes: [
    [92, 'A donkey taller than the tapir, with the feet of a crow. She was a goddess until the AI beat her. She is level 125 now, half of what she had.'],
    [92, 'Chaco was told to read the speech and cannot do it. His wings are torn off, and the AI climbs into Grigori the fleshmancer and speaks for itself.'],
    [92, 'Carl heals Chaco on the way past without taking his eyes off the AI.'],
    [93, 'Chaco is on his feet again.'],
    [99, 'Grigori gets his own mind back and Chaco disappears. The slugs stop their truck for a word with the donkey, and she follows the other animals to the garage.']] },
  { id: 'door', kind: 'gate', name: 'The arena door', x: DOOR[0], y: DOOR[1], ch: 92, big: 1, f: 9, conf: 'b', why: [[92, 'At the end of the road.'], [93, 'There is room to park side by side in front of it, but how much is a guess.']], notes: [
    [92, 'A giant screen hangs over it, mostly showing the AI\'s face.'],
    [93, 'White metal, and tall enough for Godzilla. The parade stops being a line and pulls up side by side in front of it.'],
    [93, 'Carl and Donut say goodbye here, in case. He makes a speech, the door opens, and the truck scrapes it on the way in.'],
    [96, 'Donut\'s jumping spell brings the two of them out of the club and back to this spot.']] },
  { id: 'rv', kind: 'camp', name: 'The RV', x: 0, y: 0, ch: 93, min: .5, f: 7, conf: 'w', move: [[93, ...road(LEN - 1.8, 3.6)], [96, ...ar(152, 11.6)]], why: [[93, 'With the others outside the door.'], [96, 'It drives in with the rest and ends up beside One Fine Pig\'s truck.']], notes: [
    [93, 'Everyone but Carl is told to meet here.'],
    [95, 'All the other crawlers and all the mercenaries squeeze in before the second attack. Prepotente wears a memorial crystal that protects one shelter and whoever is in it.'],
    [95, 'It works. The animals outside are not covered: Donut saves Gonk, and Sweety the tapir dies.'],
    [96, 'Prepotente and Jurgen fight back to back on top of it. The explosion breaks it in half, so there is no shelter from the third attack.']] },
  { id: 'tree', kind: 'sign', name: 'The white tree', x: AC[0], y: AC[1], ch: 92, big: 1, f: 12, conf: 'b', plan: 'tree', why: [[92, 'It grows up out of the arena while the parade comes closer.'], [93, 'In the very middle.']], notes: [
    [92, 'A shadow at first, then a tree with something on top that has tentacles.'],
    [93, 'Hundreds of feet high.'],
    [94, 'The centipede climbs round it, and next to her it is a twig. It starts to split.'],
    [95, 'It comes down, and both bosses are in a heap.']] },
  { id: 'krak', kind: 'boss', name: 'Krakaren Prime', x: 0, y: 0, ch: 93, gone: 98, min: .5, f: 9, conf: 'b', move: [[93, AC[0] + .9, AC[1] + .9], [95, ...ar(18, 5.4)], [96, ...SEAT]], why: [[93, 'On top of the tree.'], [96, 'In the seats. Which side is a guess.']], notes: [
    [93, 'Too high to see from the door, but Carl knows the voice. She last turned up on floor 18.'],
    [94, 'The floor boss, level 235. A green mist comes down from her.'],
    [95, 'The worms take half her health.'],
    [96, 'Taranis has pulled her apart. She has two tentacles left and is lying among the horribles, who do not move.'],
    [97, 'He takes her away with him, because there may be a piece of his mother in her.'],
    [98, 'She is not dead, so there is no floor boss prize.']] },
  { id: 'seats', kind: 'sign', name: 'The seats', x: ar(62, 15.9)[0], y: ar(62, 15.9)[1], ch: 93, min: .6, f: 9, conf: 'b', why: [[93, 'All round the dirt, in smoke.']], notes: [
    [93, 'Full of horribles who only watch. Carl works out what they have in common with every goblin and god he has met: all of them are drops from the same sea of Primal minds.'],
    [98, 'They stand up all at once. Fog comes in, and when it goes they have gone too.']] },
  { id: 'park', kind: 'sign', name: 'Where the truck pulls up', x: PARK[0], y: PARK[1], ch: 94, min: .5, f: 7, conf: 'w', why: [[94, 'Right beside the centipede, after driving in from the door.']], notes: [
    [94, 'Slugs are driving, the fryer is on, one of them is burning, and Penny the pig is eating a chicken sandwich.'],
    [94, 'Penny was fed a biscuit that gives a pet a mind. She can type now. Carl has killed towns full of people, and this is what feels like going too far.'],
    [94, 'He straps her to his chest, puts his father\'s gun to her head, and shouts for Taranis, the god who is in love with her. Then he runs at the centipede.'],
    [96, 'The truck drives round and round by itself, on fire, firing Dwight\'s missiles at Krakaren.'],
    [98, 'It stops in the end, with ten or so slugs still in it.']] },
  { id: 'scol', kind: 'boss', lab: [[94, 'Scolopendra'], [97, 'A puddle of Scolopendra'], [98, 'Sexy Scolopendra']], x: 0, y: 0, ch: 94, big: 1, f: 12, conf: 'b', move: [[94, ...HEAD], [97, ...ar(238, 8.2)]], why: [[94, 'Round the foot of the tree. Which way her head points is a guess.'], [97, 'Right in front of Carl and Donut.']], notes: [
    [94, 'The boss of the whole dungeon, level 500, and longer than an aircraft carrier. A brown and red centipede with yellow legs and no more thoughts than an animal.'],
    [94, 'Carl\'s first pick for the arena. She arrives already loading her second attack.'],
    [96, 'Emberus bursts out through her middle and leaves a hole there. It hardly hurts her.'],
    [97, 'With less than ten seconds to go before the third attack her mouth opens, and Carl throws in a metal ball with a pet biscuit on it. She drops to the ground as a lump of jelly no bigger than a small elephant.'],
    [98, 'She gets up as big as a person, level 1, with a human face, large lips and a red bow.'],
    [98, 'She was meant to be a pet in a box. Donut grabbed the other kind of biscuit, the kind Penny had, so she is a crawler and she has joined the party.']] },
  { id: 'tar', kind: 'god', name: 'Taranis', x: ar(192, 7.8)[0], y: ar(192, 7.8)[1], ch: 95, gone: 98, min: .5, f: 9, conf: 'w', why: [[95, 'Standing over the centipede, as near to the pig as he can get.']], notes: [
    [95, 'The god of lightning. He is the reason for the pig: he will do anything for her, and he is also the backup, since lightning is what hurts a centipede like this.'],
    [96, 'The pig lands at his feet, and a moment later she takes the fire that was meant for Carl. He looks up and sees who threw it.'],
    [96, 'He turns his wrist, and his brother is dead. Then he puts the pig back together.'],
    [97, 'He was going to kill Carl. The pig speaks up for him, after breaking it off with the god over a lie.'],
    [97, 'He leaves with Krakaren in one hand and Samantha in the other. Samantha says she will see them later.'],
    [98, 'He also took the crystal off Prepotente\'s neck.']] },
  { id: 'khep', kind: 'god', name: 'Khepri', x: ar(286, 11)[0], y: ar(286, 11)[1], ch: 95, gone: 98, min: .5, f: 9, conf: 'g', why: [[95, 'Outside, where Donut can see him.'], [96, 'Off to one side.']], notes: [
    [95, 'Carl\'s second pick. A sun god with the head of a bug, and he has done nothing.'],
    [96, 'Carl blamed him to get him here. Come near him with the right charm on and nothing can hurt you for ninety seconds.'],
    [96, 'The blast knocks him flat.'],
    [97, 'Taranis sends him home.']] },
  { id: 'blast', kind: 'x', name: 'Where Emberus died', x: ar(30, 1.4)[0], y: ar(30, 1.4)[1], ch: 96, min: .5, f: 9, conf: 'b', why: [[96, 'Above the middle of the centipede.']], notes: [
    [96, 'He comes up out of her, no longer man-sized, burning, half his face gone, screaming for Carl.'],
    [96, 'He sees his brother lift a hand and asks him not to. He could be hurt for one more second.'],
    [96, 'Everybody is thrown to the walls.'],
    [98, 'Carl finds an amber crystal in the dirt with the god\'s name on it.']] },
  { id: 'pig', kind: 'sign', name: 'One Fine Pig\'s truck', x: ar(143, 12.4)[0], y: ar(143, 12.4)[1], ch: 96, min: .6, f: 7, conf: 'g', why: [[96, 'On its side, next to the RV.']], notes: [
    [96, 'Tipid drove it through the monsters, racing Rosetta on the bear.'],
    [96, 'The blast put it on its side with him in it.'],
    [98, 'He has lost both his legs.']] },
  { id: 'wreck', kind: 'x', name: 'The ice-cream truck and the pickup', x: ar(66, 12.6)[0], y: ar(66, 12.6)[1], ch: 96, min: .6, f: 7, conf: 'w', why: [[96, 'Against the far wall.']], notes: [
    [96, 'The pickup is where Jamal drove it into the wall. The shark gets out and fights on foot, with Samantha on his head, until the blast throws him here as well and smashes his legs.'],
    [98, 'The ice-cream truck is in pieces beside it. Hedy was driving it, and she is dead.']] },
  { id: 'luc', kind: 'camp', name: 'Lucia and Florin', x: ar(40, 11)[0], y: ar(40, 11)[1], ch: 96, gone: 98, min: .6, f: 7, conf: 'g', why: [[96, 'At the far end of the arena.']], notes: [
    [96, 'She hangs in the air with Florin in her arms. He is close to dead, and their tuk-tuk is burning.'],
    [97, 'The two of them have swapped pockets too.']] },
  { id: 'tank', kind: 'sign', name: 'The tank', x: ar(168, 12)[0], y: ar(168, 12)[1], ch: 96, min: .6, f: 7, conf: 'g', why: [[96, 'Somewhere with a clear shot at Krakaren.']], notes: [
    [96, 'One of only two machines that still work after the blast. It fires on Krakaren with a spell on the gun, and she hardly notices.'],
    [98, 'A tentacle came down on it. Sarah Hayse and the three crawlers inside are dead, and Makana is the last one left of his group.']] },
  { id: 'eris', kind: 'god', name: 'Eris', x: ar(250, 9.6)[0], y: ar(250, 9.6)[1], ch: 97, gone: 98, min: .5, f: 7, conf: 'b', why: [[97, 'Leaning over Carl, wherever he has landed.']], notes: [
    [97, 'Taranis\'s sister. She stops the world twice.'],
    [97, 'The first time she is not to be seen, and every crawler\'s inventory changes places with the nearest one\'s. Carl has thousands of hats, and Donut has the bombs.'],
    [97, 'The second time she stands over him with snakes\' tails where her legs should be. She says that the AI is losing its grip on the gods, and that he is chaos in person.'],
    [97, 'Her hint is about doors: a way out is also a way in. And the coin she tossed on floor 10 has until the end of floor 12 to land.']] },
  { id: 'end', kind: 'camp', name: 'Where they sit it out', x: END[0], y: END[1], ch: 98, min: .5, f: 7, conf: 'w', why: [[98, 'Next to the jelly, across from the garages\' side.']], notes: [
    [98, 'Donut is back in the party, and Carl keeps asking until all the crawlers are in it together.'],
    [98, 'There is a dart in his leg that he never felt. It is a tag from the Kyryap, whatever that is, and it says that he has been claimed.'],
    [98, 'He has decided to stay on floor 12 until everybody else in the dungeon is out.'],
    [98, 'Donut tells him not to get mad.']] },
  { id: 'exits', kind: 'down', name: 'The way to floor 12', x: ar(116, 12.6)[0], y: ar(116, 12.6)[1], ch: 98, big: 1, f: 9, conf: 'g', why: [[98, 'A row of portals along one side of the arena. The book does not say which side.']], notes: [
    [98, 'They open although neither boss is dead. The AI decides that this counts.'],
    [98, 'Lucia is first, carrying Florin. A girl of about five is holding on to her leg, and nobody but Carl sees the child.']] },

  // the line-up
  { id: 'f1', kind: 'float', name: '1 Resolution', x: -19, y: ROW(0), ch: 88, big: 1, f: 40, conf: 'b', also: [[...road(44), 0, 91, 91], [...road(LEN - 3.4, 2.7), 0, 92, 93]], why: [[88, 'Spot number one.']], notes: [
    [88, 'Florin and Lucia, with Ajib and his crew.'],
    [90, 'They cannot agree what the word means, so they do not mean to try very hard.'],
    [92, 'Paper flowers and drawings of their families on Ajib\'s flatbed. The tuk-tuk was too small. One of the girls in Lucia\'s head has drawn her grandfather and her cat.'],
    [92, 'Part one of the story. The first people in the galaxy were a lot like us: families, wars, hatred of anyone different. In the end they agreed that it could not go on.']] },
  { id: 'f2', kind: 'float', name: '2 Decision', x: -19, y: ROW(1), ch: 88, big: 1, f: 40, conf: 'b', also: [[...road(38), 0, 91, 91], [...road(LEN - 3.4, 1.4), 0, 92, 93]], why: [[88, 'Second on the list.']], notes: [
    [88, 'Donut thinks it is the worst of the five. She jokes about a giant menu.'],
    [90, 'They build a giant menu.'],
    [92, 'As many vehicles and animals as Carl\'s side, all hung with cloth and banners. The AI finds it stupid and likes it.'],
    [92, 'Part two. They would let themselves die out over a hundred generations and pour their minds into one. It needed every last person, so anyone who ran was hunted.']] },
  { id: 'f3', kind: 'float', name: '3 Betrayal', x: -19, y: ROW(2), ch: 88, big: 1, f: 40, conf: 'b', also: [[...road(30), 0, 91, 91], [...road(LEN - 3.4, .1), 0, 92, 93]], why: [[88, 'Spot number three, says Elle.']], notes: [
    [88, 'Elle and Imani, with three crawlers from China.'],
    [90, 'Elle wanted heads on spikes. Imani said that was more Carl\'s sort of thing. Bodi drives.'],
    [92, 'Dummies watch television on it, with black and red smoke pouring off the sets. At the tail of it the five of them hold up signs for the people at home. Elle\'s has a drawing of a finger.'],
    [92, 'The AI laughs out loud. This one is its favorite.'],
    [92, 'Part three. The shared mind was turned into a weapon to wipe out everything alive. Some who had been ready to join it changed sides.']] },
  { id: 'f4', kind: 'float', name: '4 Destruction', x: -19, y: ROW(3), ch: 88, big: 1, f: 40, conf: 'b', also: [[...road(23), 0, 91, 91], [...road(LEN - 3.4, -1.2), 0, 92, 93]], why: [[88, 'Fourth on the list.']], notes: [
    [88, 'Donut says that they should have given this one to Carl.'],
    [90, 'Makana, Sarah Hayse and another group from China, with a tank and an old RV.'],
    [90, 'The plan is to turn up with every gun out.'],
    [92, 'They fire everything at once, and a lava man goes off in the sky like a firework.'],
    [92, 'Part four. One last war, and an attack in nine parts. One person came out of it, the Apothecary, and life came back because she took the worst of the last blow herself.']] },
  { id: 'f5', kind: 'float', name: '5 Vengeance', x: -19, y: ROW(4), ch: 88, big: 1, out: 1, f: 40, conf: 'b', plan: 'float', planCh: 90, also: [[...road(17.6), 0, 91, 91], [...road(JUDGE + 13), 0, 92, 92], [...road(LEN - 3.4, -2.6), 0, 93, 93]], why: [[88, 'Last in line.']], notes: [
    [88, 'Carl, Donut, Prepotente and Jurgen. Donut is in charge, and starts from the idea that it means the same as revenge.'],
    [90, 'Five vehicles, three giant animals and a marching band of pets. The tapir goes in front. The chicken truck comes last of all, with a stage on its roof in place of the tommy gun.'],
    [90, 'All the mercenaries get hats. Samantha cannot roll in hers.'],
    [92, 'The stair truck carries the head of the Midnight Epicure in black flowers, for hope. The ice-cream truck carries the real heads of the warlords of floor 9.'],
    [92, 'The last stage falls open on the Unwashed, a tree upside down with smoking eyes. It stands for the end that comes to everybody.'],
    [92, 'Part five of the story is not written yet.'],
    [93, 'Carl pulls one more rope. Under the tree is the missile launcher from Dwight the unicorn.']] },

  // inside the centipede
  { id: 'cham', kind: 'sign', name: 'The dark chamber', x: 149, y: 23, ch: 95, gone: 97, f: 24, conf: 'b', why: [[95, 'Deep inside, where Carl\'s spell runs out.']], notes: [
    [95, 'Carl and the pig go through the side of the centipede like a bullet and stop in here. It is black, wet and has no air, and the hole closes up behind them.'],
    [95, 'He has a potion, but a second one would poison the pig. He finds her a magic ring for breathing instead. It goes through a nipple.']] },
  { id: 'back', kind: 'gate', name: 'A door on the end of a tube', x: 176, y: 33.4, ch: 95, gone: 97, f: 24, conf: 'b', why: [[95, 'The club\'s wall is about fifty metres from where they stop.']], notes: [
    [95, 'Carl turns himself into slime, with the pig somewhere in it, and oozes round the organs and under the door.'],
    [95, 'Emberus is already inside. Carl hoped that the club would shut out the next attack, and it does not.']] },
  { id: 'web', kind: 'x', name: 'The woman in the web', x: 189, y: 34, ch: 95, gone: 97, f: 24, conf: 'b', why: [[95, 'In the first hallway.']], notes: [
    [95, 'Cerni Pinta, who made her money collecting medical debts, is on holiday here with her three husbands, room 422. Somebody has been skinning her. She begs Carl to kill her.'],
    [95, 'Then the attack comes. A wheel spins for each of them. Carl and Penny land on green, she lands on red, and the worms are quick.']] },
  { id: 'snare', kind: 'gate', name: 'A snare trap', x: 204, y: 34, ch: 95, gone: 97, f: 24, conf: 'b', why: [[95, 'In the middle of the same hallway, before the stairs.']], notes: [
    [95, 'Level 13, set by something called the Kyryap. Carl switches it off.']] },
  { id: 'rooms', kind: 'sign', name: 'The guest rooms', x: 214, y: 17.6, ch: 95, gone: 97, f: 24, conf: 'b', why: [[95, 'A long hallway between the first stairs and the lobby.']], notes: [
    [95, 'Numbered doors on both sides, and some are smashed. The suites behind them are far too big to fit.'],
    [95, 'Everything is scorched and wet, the lights flicker, and there is orange web all over.']] },
  { id: 'lob', kind: 'god', name: 'Emberus in the lobby', x: 214, y: 1.6, ch: 95, gone: 97, big: 1, f: 24, conf: 'b', plan: 'lob', why: [[95, 'A wide room in the center, down a flight of stairs.']], notes: [
    [95, 'The size of a man in here: about fifty, bald, sockets full of fire, a thick scar on his head, dead guests all round him.'],
    [95, 'Every time the centipede rolls, so does the room. A cheerful recording says that this is normal.'],
    [95, 'He wants to know who killed his son. Carl puts the pig down on the floor and names Khepri, which is a lie.'],
    [95, 'Then Carl gives up his faith on the spot and says that he did it too.'],
    [96, 'Donut appears where the pig was. A bolt in one eye, a bolt in the other, and the god can be hurt for fifteen seconds and cannot walk.'],
    [96, 'He throws enough fire at Carl to kill him outright. The patch on Carl\'s jacket hands it to somebody else in his party, and Penny is the only one in it. That is why he left Donut\'s.']] },
];

const STORY = [
  [88, 'They land in a garage that has grown. Of the 203 who reached this floor, 23 are playing it. The others took a deal.', 'gar'],
  [88, 'Chaco reads the rules out over the speaker, and forgets to switch it off before he says that he is going to die.', 'gar'],
  [88, 'Donut becomes an Elite Gurkha Warrior. Their theme is Vengeance.', 'f5'],
  [89, 'Every screen in the galaxy changes to an empty yellow road and a clock.', 'safe'],
  [90, 'The float is ready. Carl leaves the Royal Court of Princess Donut, and she does not like it.', 'gar'],
  [91, 'Out on to the road at the back of the line, between two silent crowds in masks.', 'girl'],
  [92, 'The parade sets off. The AI takes over the microphone and tells its own story, one part for each float.', 'lam'],
  [92, 'Prepotente throws away the script and sings. Carl tells the galaxy that vengeance is on its way, and it starts to rain slugs.', 'stand'],
  [93, 'Forty-five minutes left, and a goodbye at the door. Carl drives in and uses his first pick on the boss of the whole dungeon.', 'door'],
  [94, 'She winds herself round the tree. If she dies, or is left behind, everything she has goes off at once, so they are down to plan C.', 'scol'],
  [94, 'Carl asks Emberus to meet him inside her, straps on a pig and runs.', 'park'],
  [95, 'Through the centipede\'s side, round her insides and into the resort. The second attack lets him live and eats the woman next to him.', 'web'],
  [95, 'Emberus is waiting in the lobby. Carl calls in Khepri, gives up his religion and insults the god\'s dead son.', 'lob'],
  [96, 'Donut swaps places with the pig and shoots out the god\'s eyes.', 'lob'],
  [96, 'Emberus hits the pig by mistake, in front of the god who loves her. Taranis kills him, and the blast wrecks nearly everything.', 'blast'],
  [97, 'Thirty seconds to the next attack, and Eris swaps everybody\'s inventory. Donut finds the ball and the biscuit in Carl\'s mess, and Carl does not miss.', 'scol'],
  [97, 'Eris gloats, Taranis forgives, and the gods go home with Krakaren and Samantha.', 'tar'],
  [98, 'They have won, more or less. Nineteen crawlers are left, and the doors to floor 12 are open.', 'exits'],
  [98, 'The jelly takes shape. It was the wrong biscuit.', 'scol'],
  [99, 'The crawlers have gone, and the galaxy still has to watch. The contest of the gods starts in an hour. The AI says that it is taking over everything and that only the winner could stop it.', 'lam'],
  [99, 'On the news, a historian says that the old nine attacks had names, and that this parade was the second.'],
  [99, 'Louis did not get to the Cabaret. He, Chris and Britney are in Sheol, floor 15, with leeches on them to stay alive and demons who want soldiers.'],
];

const RULES = [
  [88, 'Three hours and fifteen minutes until the floor collapses.'],
  [88, 'Ninety minutes to build a procession out of anything in the garage, the safe room or your pockets. It can be as long as you like.'],
  [88, 'The crowd may not attack you on the road.'],
  [88, 'After the road comes the arena. The stairs open when the floor boss dies.'],
  [88, 'Vehicles no longer mend themselves, and what is in them no longer fills up again.'],
  [88, 'No leaderboard with fewer than thirty crawlers alive, and no bounties.'],
  [90, 'Garage gremlins can leave the garage now.'],
  [93, 'Carl may put two names of his own choosing into the arena, and he has not used either yet.'],
  [94, 'Scolopendra is a dungeon boss, a kind that nobody has ever got as far as. If she dies, or a floor collapses on her, all her attacks that are left go off together.'],
  [94, 'If she is beaten, later floors stop collapsing by the clock and the contest of the gods starts at once. Twelve hours after somebody wins that, the whole dungeon closes.'],
  [94, 'The only way out is through the door on floor 18, and floors cannot be skipped. Floor 15 may be the exception. It has cut itself off.'],
  [94, 'Deals are offered once more, on the way in to floor 12, and never again.'],
  [95, 'The second attack hits each person with a chance of 30%. Safe rooms do not help. Game guides are left alone.'],
  [97, 'The third would have been 40%.'],
  [98, 'Beating Scolopendra has only put the rest of her attacks on hold. Leaving her behind anywhere still counts as killing her.'],
  [98, 'No floor after this one has a clock until the contest of the gods is over.'],
  [99, 'The contest is open to gods, crawlers, and outside minds like the AI. Whoever wins will be stronger than the AI is.'],
];

const CHECKS = [
  [88, 'fits', 'Carl\'s lawyer sees 203 arrivals, 172 deals and a few still to come. Twenty-three stay, so it was 180 deals in the end.'],
  [90, 'fits', 'Carl counts five vehicles and three giant animals. The names add up to that: chicken, ice-cream, stairs, pickup and One Fine Pig\'s, then the tapir, the bear and the dog.'],
  [91, 'sum', 'Ten deep on both sides for 3 km, at half a metre each, is about 120,000 people.'],
  [92, 'fits', 'In the first race of floor 10 Donut was asked if the audience should vote on the manatee. There is a manatee mask in the front row of the stands.'],
  [93, 'fits', 'The floor starts with 195 minutes. Take off 90 for building, and with 45 left at the arena door the parade took an hour. That is 3 km at a slow walk, with stops.'],
  [93, 'sum', 'A dozen American football fields are about 64,000 square metres, which is a circle 285 m across.'],
  [94, 'fits', 'The biggest aircraft carriers are about 330 m long and she is longer. She could not lie straight in an arena that size, and the first thing she does is coil up.'],
  [95, 'fits', 'Twenty-two crawlers in the RV and Carl in the centipede make twenty-three.'],
  [95, 'fits', 'The wheel gives everyone a 30% chance of worms, and Elle says that a third of the monsters died of it.'],
  [97, 'odd', 'Her head is the size of a stadium in this chapter. The whole of her was only a bit longer than a ship before, and the arena would not have room for that head.'],
  [98, 'fits', 'Twenty-three crawlers came in. Sarah Hayse and the three in the tank died, and Carl counts nineteen. He leaves out Penny, who makes twenty.'],
  [98, 'fits', 'There are 45 minutes on the clock at the door and 30 after the win. The whole fight takes a quarter of an hour.'],
  [98, 'odd', 'Penny is crawler number 12,953,454 and Scolopendra is 12,953,456. The book never says who has the number between them.'],
  [99, 'fits', 'The historian\'s names for attacks two, three and four are A Parade of Horribles, This Inevitable Ruin and Bedlam. Those are books 8, 7 and 6, counting down.'],
];

// [chapter, path, path...] The last path of the last entry is where Carl is.
const ROUTE = [
  [88, [GAR]], [89, [GAR, SAFE]], [90, [SAFE, GAR]], [91, [GAR, road(-4, BAY(5)), road(-1, -6), road(1), road(7.8)]], [92, along(7.8, JUDGE + 1.8)], [93, [...along(JUDGE + 1.8, LEN - 5, 0, 6), road(LEN - 2.8, -2.7), DOOR, GATEIN]],
  [94, [GATEIN, ar(226, 11.6), PARK]], [95, [[129.4, 24], [149, 23], [160, 28], [170, 24], [175, 33.4], [189, 34], [204, 34], [216, 34], [220, 21], [240, 21], [250, 21], [246, 7], [226, 3]]],
  [96, [DOOR, GATEIN]], [97, [GATEIN, END]], [98, [END]], [99, [END, ar(170, 9), ar(122, 11.6)]],
].map(([c, a]) => [c, a]);

const PLANS = {
  gar: { w: 340, h: 226, get cap() { return CH < 90 ? 'From above. What stands next to what is from the book. The rest of the arrangement is a guess.' : 'From above. The second door is Carl\'s own room. The arrangement is a guess.'; }, svg: () => {
    let s = box(24, 20, 292, 176, 'room') + '<rect class="door" x="312" y="76" width="9" height="66"/><rect class="door" x="20" y="50" width="8" height="26"/>';
    const c = CH < 90 ? 'f' : 'bloom11'; [['chicken|truck', 0], ['One Fine|Pig\'s truck', 1], ['bear', 2], ['dog', 3]].forEach(([n, i]) => { s += `<rect class="${i ? c : 'us11'}" x="${60 + i * 62}" y="34" width="54" height="62" rx="3"/>` + txt(87 + i * 62, n.includes('|') ? 62 : 69, n); });
    [['ice cream', 0], ['stairs', 1], ['pickup', 2], ['tapir', 3]].forEach(([n, i]) => { s += `<rect class="${c}" x="${60 + i * 62}" y="122" width="54" height="62" rx="3"/>` + txt(87 + i * 62, 157, n); });
    if (CH >= 90) s += '<rect class="door x" x="20" y="130" width="8" height="26"/>' + txt(34, 118, 'Carl', 'start');
    return s + txt(34, 90, 'safe|room', 'start') + txt(170, 113, 'gremlins and engineers') + txt(316, 212, 'out to the parade', 'end'); } },
  clock: { w: 340, h: 150, get cap() { return 'The floor\'s clock, 195 minutes from left to right.' + (CH < 93 ? '' : CH < 98 ? ' The parade took an hour.' : ' The parade took an hour and the arena a quarter of one.'); }, svg: () => {
    const X = m => 16 + m * 1.58, bar = (a, b, c) => `<rect class="${c}" x="${X(a)}" y="58" width="${X(b) - X(a)}" height="26"/>`; let s = bar(0, 195, 'dark') + bar(0, CH < 89 ? 1 : CH < 91 ? CH === 89 ? 15 : 88 : 90, 'build11');
    if (CH >= 93) s += bar(90, 150, 'walk11') + txt(X(120), 75, 'parade'); if (CH >= 98) s += bar(150, 165, 'red11') + bar(165, 185, 'warm') + txt(X(157), 50, 'arena') + txt(X(189), 104, '10 left', 'end'); else if (CH >= 93) s += txt(X(150), 104, '45 left at the door');
    s += '<path class="tick11" d="' + [0, 90, 195].map(m => `M${X(m)} 52v38`).join('') + '"/>'; return s + txt(X(0), 44, 'arrive', 'start') + txt(X(195), 44, CH < 98 ? 'collapse' : '', 'end') + txt(X(45), 75, 'build') + txt(X(90), 122, '90 minutes: the parade leaves') + (CH >= 98 ? txt(X(195), 142, '30 left after the win', 'end') : ''); } },
  float: { w: 340, h: 216, get cap() { return CH < 92 ? 'From the side. The chicken truck, with the last stage of the parade on its roof.' : CH < 93 ? 'From the side. The flowers have fallen away from the Unwashed. How it is built is a guess.' : 'From the side. What was under it all along.'; }, svg: () => {
    let s = '<rect class="us11" x="60" y="118" width="190" height="62" rx="4"/><path class="cab11" d="M250 180V128H282L298 152V180z"/><circle class="tire11" cx="100" cy="184" r="14"/><circle class="tire11" cx="262" cy="184" r="14"/><rect class="f" x="52" y="108" width="206" height="10"/><rect class="dark" x="116" y="130" width="70" height="26"/>' + txt(151, 147, 'chicken');
    if (CH < 92) s += '<path class="tri11" d="M155 16L232 108H78z"/><path class="dots11" d="M155 34L214 104M155 34L96 104M132 62H178M112 86H198"/>' + txt(155, 82, 'dahlias');
    else if (CH < 93) s += '<path class="black11" d="M150 108V62M150 62Q126 52 116 22M150 62Q146 40 148 14M150 62Q174 54 190 24M150 78Q176 74 204 50M150 84Q124 80 100 54"/><path class="blood11" d="M150 104V66M128 34V58M178 40V60"/><circle class="eye11" cx="142" cy="72" r="4"/><circle class="eye11" cx="158" cy="72" r="4"/>' + txt(262, 40, 'the Unwashed') + txt(262, 54, 'roots up');
    else s += '<rect class="gun11" x="92" y="78" width="126" height="22" rx="3"/><path class="tick11" d="M92 85H218M92 92H218"/><path class="post11" d="M155 100V110"/>' + txt(155, 68, 'missile launcher');
    return s + txt(290, 206, 'front', 'end') + (CH < 93 ? txt(20, 112, 'Carl and|Donut', 'start') : txt(20, 112, 'Carl', 'start')); } },
  tree: { w: 340, h: 244, get cap() { return CH < 94 ? 'From the side. Only the height, hundreds of feet, is from the book.' : CH < 95 ? 'From the side. The coil and the splitting wood are from the book.' : CH < 97 ? 'From the side. The tree is down and the bosses are on top of each other, until one is thrown into the seats.' : 'From the side. What is left.'; }, svg: () => {
    let s = '<path class="dirt11" d="M0 214H340V244H0z"/>';
    if (CH < 95) s += '<path class="white11" d="M170 214V60M170 120Q140 104 126 72M170 104Q202 92 216 60M170 84Q152 66 150 42M170 76Q188 62 194 40"/>' + (CH >= 93 ? '<path class="krak11" d="M150 40Q132 24 112 34M160 34Q152 12 136 6M172 32V4M184 34Q194 12 210 8M192 40Q214 26 232 38"/><ellipse class="krakb11" cx="172" cy="40" rx="26" ry="15"/>' + txt(262, 26, 'Krakaren|Prime') : txt(172, 32, 'something'));
    else s += '<path class="white11" d="M170 214V176L160 168M196 208L262 186M150 206L84 190M206 212L250 212"/>' + (CH < 96 ? '<ellipse class="krakb11" cx="222" cy="172" rx="24" ry="14"/><path class="krak11" d="M206 164Q190 144 176 150M232 162Q244 142 258 148"/>' + txt(262, 136, 'Krakaren Prime') : '');
    if (CH >= 94 && CH < 97) s += (CH < 95 ? [196, 170, 146] : [198, 180]).map((y, i) => `<path class="bug11" d="M${112 + i * 10} ${y}Q170 ${y + 22} ${228 - i * 10} ${y - 4}"/><path class="bugl11" d="M${112 + i * 10} ${y}Q170 ${y + 22} ${228 - i * 10} ${y - 4}"/>`).join('') + txt(56, 180, 'Scolopendra'); if (CH >= 97) s += CH < 98 ? '<ellipse class="goo11" cx="110" cy="210" rx="26" ry="9"/>' + txt(110, 192, 'jelly') : '';
    return s + (CH >= 93 && CH < 95 ? txt(40, 236, 'packed dirt') : ''); } },
  lob: { w: 340, h: 196, get cap() { return CH < 96 ? 'From above. Carl puts the pig down, then steps sideways out of the way. The rest is a guess.' : 'From above. Donut is in the pig\'s place, and the pig is outside with Taranis. The fire goes to Carl and lands on the pig.'; }, svg: () => {
    let s = box(24, 18, 292, 142, 'room') + '<path class="stair" d="M36 30H62M36 38H62M36 46H62M36 54H62"/>' + txt(49, 72, 'stairs') + '<circle class="body11" cx="286" cy="42" r="6"/><circle class="body11" cx="262" cy="140" r="6"/><circle class="body11" cx="118" cy="38" r="6"/><circle class="body11" cx="296" cy="112" r="6"/>';
    s += '<circle class="ember11" cx="232" cy="88" r="17"/>' + txt(232, 122, 'Emberus') + '<circle class="us11" cx="96" cy="128" r="8"/>' + txt(96, 152, 'Carl');
    s += CH < 96 ? '<circle class="pig11" cx="104" cy="88" r="10"/>' + txt(104, 72, 'Penny') + '<path class="dash" d="M118 88H210"/>' : '<circle class="cat11" cx="104" cy="88" r="7"/>' + txt(104, 72, 'Donut') + '<path class="bolt11" d="M114 86L214 84M114 92L214 93"/><path class="fire11" d="M216 98L108 126"/>' + txt(166, 78, 'two bolts');
    return s + txt(170, 184, CH < 96 ? 'the lobby, dead guests all round' : 'fifteen seconds'); } },
};

// Drawing. Everything here is texture around the facts above, with fixed seeds so that it never changes
const SC = (() => {
  const q = rnd(4711), o = {}, any = (r, k = 1) => { const a = q() * 360, d = Math.sqrt(q()) * r * k; return ar(a, d); };
  o.grass = ''; for (let i = 0; i < 420; i++) { const d = q() * LEN, k = (q() < .5 ? -1 : 1) * (4 + q() * 13), [x, y] = road(d, k); o.grass += `M${P2(x, y)}l${(q() * 4 - 2).toFixed(1)} -${(5 + q() * 6).toFixed(1)}`; }
  o.mobs = ['', '', '']; for (let i = 0; i < 330; i++) { const [x, y] = any(RA - .8); if (Math.hypot(x - AC[0], y - AC[1]) > 2) o.mobs[i % 3] += disc(x, y, .1 + q() * .09); }
  o.masks = ['', '', '', '']; for (let i = 0; i < 170; i++) { const [x, y] = any(RA - .6); o.masks[i % 4] += disc(x, y, .12); }
  o.legs = ''; for (let i = 2; i < SPIRAL.length - 1; i++) { const a = SPIRAL[i - 1], b = SPIRAL[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / l, (a[0] - b[0]) / l], c = SPIRAL[i]; for (const k of [-1, 1]) o.legs += `M${P2(c[0] + n[0] * k * 1.1, c[1] + n[1] * k * 1.1)}L${P2(c[0] + n[0] * k * 1.95 + .1, c[1] + n[1] * k * 1.95 + .1)}`; }
  o.wood = ''; for (let i = 0; i < 26; i++) { const [x, y] = any(7.5), a = q() * 6.3, l = .5 + q() * 1.6; o.wood += `M${P2(x, y)}L${P2(x + l * Math.cos(a), y + l * Math.sin(a))}`; }
  o.limbs = ''; for (let i = 0; i < 11; i++) { const a = i * 33 + q() * 20; o.limbs += `M${P2(...AC)}L${P2(...ar(a, 1.6 + q()))}L${P2(...ar(a + 14, 3.2 + q() * 1.8))}`; }
  o.arms = ''; for (let i = 0; i < 9; i++) { const c = ar(150, 11), a = q() * 6.3; const [x, y] = any(12); o.arms += curve([[x, y], [x + .9 * Math.cos(a), y + .9 * Math.sin(a)], [x + 1.6 * Math.cos(a + .6), y + 1.6 * Math.sin(a + .6)]]); if (!c) break; }
  o.organs = ''; for (let i = 0; i < 26; i++) { const x = 133 + q() * 38, y = -8 + q() * 52; if (Math.hypot(x - 149, y - 23) > 12 && ((x - 201) / 64) ** 2 + ((y - 25) / 32) ** 2 < 1) o.organs += poly(blob(x, y, 2 + q() * 3, 2 + q() * 3, 30 + i, 14), true); }
  o.webs = [[189, 34], [198, 19], [226, 20], [244, 17], [206, 36]].map(([x, y]) => [0, 60, 120, 180, 240, 300].map(a => `M${P2(x, y)}L${P2(...at(a, 3, [x, y]))}`).join('') + poly([0, 60, 120, 180, 240, 300].map(a => at(a, 2, [x, y])), true)).join('');
  return o;
})();
const T11 = (x, y, t, c = 'word11') => `<text class="${c}" x="${(x * UU).toFixed(1)}" y="${(-y * UU + 4).toFixed(1)}">${t}</text>`;
// what is in each float, front first: [name, length, class, chapter it is known from]. Before that it is only an outline
const TRAIN = [[['tuk-tuk', 7, 'v11', 92], ['flatbed', 15, 'v11', 92]], [['menu', 18, 'v11 cloth11', 90], ['', 9, 'v11 ghost11', 92], ['', 9, 'v11 ghost11', 92], ['', 9, 'v11 ghost11', 92]], [['truck', 11, 'v11', 92], ['TVs', 17, 'v11', 92], ['signs', 9, 'v11 ghost11', 92]], [['tank', 13, 'v11', 90], ['RV', 13, 'v11', 90]],
  [['tapir', 7, 'v11 dahl11', 90], ['stairs', 9, 'v11 dahl11', 90], ['pickup', 9, 'v11 dahl11', 90], ['dog', 5.5, 'v11 dahl11', 90], ['pig truck', 10.5, 'v11 dahl11', 90], ['bear', 6, 'v11 dahl11', 90], ['ice cream', 11, 'v11 dahl11', 90], ['pets', 8, 'v11 ghost11', 90], ['chicken', 12, 'v11 us11', 90]]];
// the same trains at their real size on the road: [chapter, float, distance of the front, side]. Side by side at the door
const QUEUE = [[91, 0, 45], [91, 1, 39.6], [91, 2, 31.4], [91, 3, 24.4], [91, 4, 18.6], [92, 0, LEN - 2, 2.7], [92, 1, LEN - 2, 1.4], [92, 2, LEN - 2, .1], [92, 3, LEN - 2, -1.2], [92, 4, JUDGE + 12.6], [93, 0, LEN - 2, 2.7], [93, 1, LEN - 2, 1.4], [93, 2, LEN - 2, .1], [93, 3, LEN - 2, -1.2], [93, 4, LEN - 2, -2.6]];
const convoy = (i, d, o = 0) => { let x = d; return TRAIN[i].map(([n, l, c0, k]) => { const c = CH < k ? 'v11 ghost11' : c0, a = x - l / 20, f = car(a, o, l / 10, n === 'signs' || n === 'pets' ? .5 : .42); x -= l / 10 + .45; return [c, f]; }); };

const MAP = {
  key: 'floor11-ch', first: 88, max: 99, epilogue: true, U: UU, focus: 12, minor: .24, hoodMin: .1, hoodStep: 5, cap: 80, min: 1, tiny: .16, hoodHead: 'Areas', note: 'The road and the arena share one scale. Drag, scroll or pinch, and tap anything.', source: 'Paraphrased from A Parade of Horribles, book 8. An unofficial fan project.',
  views: [{ id: 'all', label: 'All', ch: 88, box: [-32, -34, 280, 230] }, { id: 'bay', label: 'Garages', ch: 88, box: [-36, -36, 14, 16] }, { id: 'line', label: 'The line-up', ch: 88, box: [LP[0] - 2, LP[1] - 2, LP[2] + 2, LP[3] + 30] }, { id: 'jud', label: 'The stands', ch: 92, box: [226, 156, 252, 178] }, { id: 'are', label: 'Arena', ch: 92, box: [AC[0] - 20, AC[1] - 19, AC[0] + 20, AC[1] + 22] }, { id: 'clu', label: 'The club', ch: 95, box: [CP[0] - 2, CP[1] - 2, CP[2] + 2, CP[3] + 26] },
    { id: 'go', label: '', ch: 999, box: [-14, -12, 38, 30] }],
  region: CH => CH < 90 ? (CH < 89 ? 'all' : 'bay') : CH < 91 ? 'line' : CH < 92 ? 'go' : CH < 93 ? 'jud' : CH < 95 ? 'are' : CH < 96 ? 'clu' : CH < 99 ? 'are' : 'all',
  early: () => null,
  hoodKind: o => ({ bays: 'Where it starts', road: 'The route', lines: 'Panel, own scale', arena: 'Where it ends', club: 'Panel, own scale' })[o.id],
  legend: CH => 'The road and the arena are drawn to one scale, 3 km from the garages to the arena door. The line-up' + (CH >= 95 ? ' and the inside of the centipede are panels at scales' : ' is a panel at a scale') + ' of their own. The road only slants because that fits a screen: no compass direction is given.' + (CH >= 91 ? ' The dots along the road are the crowd.' : '') + ' The dashed line is Carl. Grass, monsters and masks are only texture.',
  labels: CH => [[...road(150, -7), '3 km', 0, .1], ...TRAIN.flatMap((r, i) => { let x = 109; return r.map(([n, l, , k]) => { const c = x - l / 2; x -= l + 1.6; return n && CH >= k ? [c, ROW(i) - 6.2, n, 0, .5] : null; }).filter(Boolean); }),
    ...(CH >= 91 ? [[-9.5, ROW(4) + 7.2, 'airship', 0, .5]] : []), ...(CH >= 95 && CH < 97 ? [[152, 57.6, 'the gut', 0, .4], [262, 34, 'upper hall', 0, .4], [262, -1, 'lobby', 0, .4]] : []), ...(CH >= 98 ? [[...ar(100, 10.6), 'portals', 0, 1.4]] : [])],
  under() { return ''; },
  over(CH) {
    let s = ''; const p = (c, d) => { s += `<path class="${c}" d="${d}"/>`; };
    // garages
    for (let i = 1; i <= 5; i++) { const o = BAY(i), q = (d, k) => road(d, o + k), w = i === 5 ? 4.6 : 3.9; p(i === 5 ? 'bay11 ours11' : 'bay11', poly([q(-20, -w), q(-6, -w), q(-6, w), q(-20, w)], true)); p('lane11', poly([q(-6, 0), road(-2.6, o * .55), road(.4)])); p('mouth11', poly([q(-6, -2), q(-6, 2)])); s += T11(...q(-18, 0), i, 'num11'); }
    { const o = BAY(5), q = (d, k) => road(d, o + k); ['us11w', 'v11w', 'v11w', 'v11w'].forEach((c, i) => p(c + (CH >= 90 ? ' fl11w' : ''), poly([q(-9.4, -3.4 + i * 1.9), q(-7, -3.4 + i * 1.9), q(-7, -2.2 + i * 1.9), q(-9.4, -2.2 + i * 1.9)], true))); if (CH >= 89) p('room11', poly([q(-23, -2.4), q(-20, -2.4), q(-20, 2.4), q(-23, 2.4)], true)); if (CH >= 90) p('room11', poly([q(-22.4, 3), q(-20, 3), q(-20, 4.6), q(-22.4, 4.6)], true)); }
    // the road
    if (CH >= 89) p('grass11', SC.grass);
    if (CH >= 91 && CH < 98) p('fog11', poly(along(0, LEN, 3.6)) + poly(along(0, LEN, -3.6)) + poly(along(0, LEN, 2)) + poly(along(0, LEN, -2)));
    if (CH < 89) p('plan11', poly(along(0, LEN))); else { p('brick11', poly(along(0, LEN))); p('brick11b', poly(along(0, LEN))); p('brick11c', poly(along(0, LEN, .3)) + poly(along(0, LEN, -.3))); }
    if (CH >= 91 && CH < 98) for (let r = 0; r < 6; r++) for (const k of [-1, 1]) p(`crowd11 ${CH < 92 ? 'm' : 'n'}${(r * 2 + (k > 0 ? 1 : 0)) % 5}`, poly(along(1.6 + r * .13, LEN - 6, k * (1.05 + r * .3))));
    if (CH >= 92) { p('fore11', poly([road(LEN - 5.6, .7), road(LEN - 4.6, 3.6), road(LEN, 3.6), road(LEN, -3.6), road(LEN - 4.6, -3.6), road(LEN - 5.6, -.7)], true)); }
    QUEUE.filter(e => e[0] === CH).forEach(([, i, d, o]) => convoy(i, d, o).forEach(([c, f]) => p(c + ' small11', f)));
    // judges
    for (const k of [-1, 1]) { const a = [road(JUDGE - 3, k * 1.5), road(JUDGE + 3, k * 1.5), road(JUDGE + 3, k * 3), road(JUDGE - 3, k * 3)]; p(CH < 92 ? 'stand11 ghost11' : 'stand11', poly(a, true)); if (CH >= 92) p('step11', [1.85, 2.2, 2.55].map(o => poly([road(JUDGE - 3, k * o), road(JUDGE + 3, k * o)])).join('')); if (CH >= 92) { const q = rnd(90 + k); let d = '', e = ''; for (let i = 0; i < 26; i++) { const c = road(JUDGE - 2.8 + q() * 5.6, k * (1.65 + q() * 1.2)); if (i % 2) d += disc(...c, .1); else e += disc(...c, .05 + q() * .09); } p('mask11 m0', d); p('blood11', e); } }
    if (CH >= 92) p('banner11', poly([road(JUDGE, -1.5), road(JUDGE, 1.5)]));
    // the arena
    p(CH < 91 ? 'wall11 ghost11' : 'wall11', disc(...AC, RO) + disc(...AC, RA)); p(CH < 93 ? 'dirt11 dim11' : 'dirt11', disc(...AC, RA));
    if (CH >= 93) p('tier11', [15, 15.8, 16.6].map(r => disc(...AC, r)).join('')); if (CH >= 93 && CH < 98) [14.7, 15.4, 16.2, 17].forEach((r, i) => p(`crowd11 n${i}`, disc(...AC, r)));
    p('gate11', poly([road(LEN - .1, -1.2), road(LEN + RO - RA + .5, -1.2), road(LEN + RO - RA + .5, 1.2), road(LEN - .1, 1.2)], true)); if (CH >= 92) p('door11', poly([road(LEN, -1.7), road(LEN, 1.7)])); if (CH >= 93) p('door11', poly([road(LEN, 1.7), road(LEN + 1, 3.1)]) + poly([road(LEN, -1.7), road(LEN + 1, -3.1)]));
    if (CH >= 93) { if (CH < 97) SC.mobs.slice(0, CH < 95 ? 3 : CH < 96 ? 2 : 1).forEach((m, i) => p('mob11 n' + i, m)); SC.masks.slice(0, CH < 95 ? 2 : 4).forEach((m, i) => p('mask11 m' + i, m)); }
    if (CH >= 92 && CH < 95) { p('limb11', SC.limbs); p('trunk11', disc(...AC, 1.1)); } else if (CH >= 95) p('wood11', SC.wood);
    if (CH >= 94 && CH < 97) { p('leg11', SC.legs); p('bug11', poly(SPIRAL)); p('bug11b', poly(SPIRAL)); p('head11', disc(...HEAD, 1.45)); p('jaw11', curve([ar(232, 8.9), ar(226, 9.2), ar(222, 8.4)]) + curve([ar(232, 7.4), ar(226, 7), ar(222, 7.7)])); }
    if (CH >= 96) { p('burn11', poly(blob(...ar(30, 1.4), 4.6, 4.2, 9), true)); if (CH < 97) p('hole11', poly(blob(...ar(30, 1.4), 2.4, 2.1, 12), true)); p('ray11', Array.from({ length: 22 }, (_, i) => poly([ar(i * 16.4, 6 + i % 3), ar(i * 16.4, 11 + i % 4 * .8)])).join('')); p('arm11', SC.arms); }
    if (CH >= 96 && CH < 98) p('krak11', disc(...SEAT, 1.3) + curve([SEAT, ar(314, 15), ar(309, 15.8), ar(305, 14.9)]) + curve([SEAT, ar(330, 15.2), ar(334, 14), ar(339, 14.6)]));
    if (CH === 97) p('goo11', poly(blob(...ar(238, 8.2), .7, .55, 5, 18), true));
    if (CH >= 98) { SIDE.forEach(b => p('port11', disc(...ar(b, 13.2), .55))); p('fogall11', disc(...AC, 15.9)); }
    // panel: the line-up
    p('panel11', bx(...LP));
    TRAIN.forEach((r, i) => { const y = ROW(i); p('strip11', bx(LP[0] + 2, y - 4.6, LP[2] - 2, y + 4.6)); p('stripb11', poly([[LP[0] + 2, y - 4.6], [LP[2] - 2, y - 4.6]]) + poly([[LP[0] + 2, y + 4.6], [LP[2] - 2, y + 4.6]])); let x = 109;
      if (CH >= 90) r.forEach(([n, l, c0, k]) => { const c = CH < k ? 'v11 ghost11' : c0; if (n && n !== 'signs' || CH >= 92) p(c, bx(x - l, y - 2.8, x, y + 2.8)); if (n === 'menu') p('ink11', poly([[x - l + 3, y + 1.4], [x - 3, y + 1.4]]) + poly([[x - l + 3, y], [x - 6, y]]) + poly([[x - l + 3, y - 1.4], [x - 4, y - 1.4]])); if (n === 'TVs' && CH >= k) [0, 1, 2].forEach(m => { p('set11', bx(x - l + 2.4 + m * 4.6, y - 1.2, x - l + 5.4 + m * 4.6, y + 1.2)); p('smoke11 ' + (m % 2 ? 'm1' : 'n2'), curve([[x - l + 3.9 + m * 4.6, y + 1.4], [x - l + 3.2 + m * 4.6, y + 3], [x - l + 4.6 + m * 4.6, y + 4.4]])); }); if (n === 'tank') p('barrel11', poly([[x - 5, y], [x + 4, y]])); if (n === 'pets') [0, 1, 2, 3, 4].forEach(k => p('mask11 m' + k % 4, disc(x - l + 1.4 + k * 1.3, y + (k % 2 ? 1 : -1), .6))); x -= l + 1.6; }); });
    if (CH >= 91) p('v11 ghost11', bx(-19, ROW(4) + 5.2, 0, ROW(4) + 9));
    // panel: inside the centipede
    if (CH >= 95) {
      const off = CH >= 97 ? ' off11' : ''; p('lead11', poly([ar(200, 7), [CP[2] - 6, CP[3] + 6], [CP[2] - 12, CP[3]]])); p('panel11', bx(...CP)); p('flesh11' + off, (b => curve([...b, b[0]]))(blob(201, 25, 71, 39, 21, 22))); p('organ11' + off, SC.organs); p('gut11' + off, curve([[132, 47], [150, 51], [170, 46], [196, 50], [224, 47], [250, 50], [269, 44]])); p('gutb11' + off, curve([[166, 46], [170, 41], [175, 34]]));
      p('cave11' + off, poly(blob(149, 23, 10, 8, 33, 20), true)); p('clubw11' + off, bx(175, -6, 256, 41)); p('hall11' + off, bx(177, 30, 222, 38)); p('hall11' + off, bx(188, 13.4, 254, 24)); p('hall11' + off, bx(190, -4, 250, 8)); p('stairs11' + off, poly([[216, 31], [218.4, 31], [218.4, 28], [220.8, 28], [220.8, 25], [223.2, 25], [223.2, 22]]) + poly([[250, 15], [250, 12], [247.6, 12], [247.6, 9], [245.2, 9], [245.2, 6]]));
      let d = ''; for (let i = 0; i < 9; i++) d += bx(191 + i * 6.8, 21.4, 194 + i * 6.8, 23.8) + bx(191 + i * 6.8, 13.6, 194 + i * 6.8, 16); p('doors11' + off, d); if (CH < 97) p('web11', SC.webs); if (CH === 96) p('burst11', poly([[226, 2], [222, 14], [228, 27], [221, 41], [226, 58], [232, 58], [230, 41], [236, 27], [230, 14], [234, 2]], true));
      if (CH >= 97) s += T11(201, 24, CH < 99 ? 'gone with the centipede' : 'gone, but the guests are not', 'gone11'); }
    return s;
  },
};
