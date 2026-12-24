/* Floor 10, Don't Come in Last: the data. src/flat-map.js is the app that draws it.
   The floor is a town and seven races, and the book never puts the races on one map. So this is a sheet, like a race program: the town
   in the middle, because every race starts and ends at the garages there, and one panel round it for each track. Every panel has its own scale.
   The factory and the apartment building are drawn from the side, because the way through them goes up and down. The rest is from above.
   Units are the sheet's own. x runs right, y runs up.
   conf: b = the book says where, w = worked out from the book's directions, g = a guess in the right area. */
const UU = 10, P2 = (x, y) => `${(x * UU).toFixed(1)} ${(-y * UU).toFixed(1)}`, poly = (a, z) => 'M' + a.map(p => P2(...p)).join('L') + (z ? 'z' : '');
const disc = (x, y, r) => `M${P2(x - r, y)}a${r * UU} ${r * UU} 0 1 0 ${2 * r * UU} 0a${r * UU} ${r * UU} 0 1 0 ${-2 * r * UU} 0z`, bx = (x0, y0, x1, y1) => poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], true);
const curve = a => { let d = 'M' + P2(...a[0]); for (let i = 0; i < a.length - 1; i++) { const p = a[i - 1] || a[i], q = a[i], r = a[i + 1], s = a[i + 2] || r; d += `C${P2(q[0] + (r[0] - p[0]) / 6, q[1] + (r[1] - p[1]) / 6)} ${P2(r[0] - (s[0] - q[0]) / 6, r[1] - (s[1] - q[1]) / 6)} ${P2(...r)}`; } return d; };
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647, D = Math.PI / 180, at = (deg, r, o = [0, 0]) => [o[0] + r * Math.sin(deg * D), o[1] + r * Math.cos(deg * D)]; // a compass bearing and a distance
const blob = (x, y, rx, ry, s, n = 30) => { const q = rnd(s * 977), o = q() * 6; return Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, k = .93 + .07 * Math.sin(3 * a + o) + (q() - .5) * .08; return [x + k * rx * Math.cos(a), y + k * ry * Math.sin(a)]; }); };
const track = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return (s, o = 0) => [a[0] + dx * s - dy / l * o, a[1] + dy * s + dx / l * o]; }; // s runs 0 to 1 from start to finish, o is to the driver's left
const strip = (t, a, b, w, s) => { const q = rnd(s), n = 40, e = k => Array.from({ length: n + 1 }, (_, i) => t(a + (b - a) * i / n, k * (w + (q() - .5) * w * .22))); return [...e(1), ...e(-1).reverse()]; };

// The roundabout. Doors are numbered by the last result, and counting starts on one side of the path into town. The bugbears' door, 8, is on Carl's
// right when he comes out of 7, so the numbers run anticlockwise. Beaten teams' doors follow the living ones, latest loss first.
const RB = [-15, 0], TEAM = { pig: 'One Fine Pig', jug: 'The Jugglers', dom: 'Lady Dominators', fox: 'The Wild Hunt', gir: 'Girth the Trouble', spa: 'Team Sparkles', us: 'Carl & Donut', lov: 'Team Free Love', tra: 'Trauco Triplets', fla: 'Team Flamengo', new: 'New team' };
const DOORS = [[6, 'pig jug dom fox gir spa us lov', 'tra'], [22, 'spa jug lov fox dom pig us', 'gir tra'], [32, 'us spa dom lov pig new', 'jug fox gir tra'], [40, 'us spa dom lov pig fla', 'jug fox gir tra'], [51, 'us dom fla lov spa', 'pig jug fox gir tra'], [66, 'spa lov fla us', 'dom pig jug fox gir tra'], [77, 'spa us fla', 'lov dom pig jug fox gir tra']].map(([ch, a, b]) => {
  const live = a.split(' '), all = [...live, ...b.split(' ')]; return { ch, n: live.length, all: all.map((k, i) => ({ k, no: i < live.length ? i + 1 : 0, deg: 90 - 360 / (all.length + 1) * (i + 1) })) }; });
const doorsAt = c => DOORS.filter(d => d.ch <= c).pop(), door = (k, r = 10.5) => DOORS.filter(d => d.all.some(h => h.k === k)).map(d => [d.ch, ...at(d.all.find(h => h.k === k).deg, r, RB)]), ours = c => door('us').filter(d => d[0] <= c).pop().slice(1);
const GATE = [-5.6, 0], ARCH = [2.2, 0], SQ = [6, 0];
// Hungry Eyes. Three streets are described: temples on the left with shops among them, one of shops, and one of bars
const STR = { temple: [[7, 2.5], [22.5, 12.6]], shops: [[6, -3.5], [9.5, -14]], bars: [[9, -.6], [29, -5.2]] };
const VANQ = [13.2, 9.6], CWU = [24, 13.4], HAIR = [19, -6], LOLLI = [24.4, -7.3], MEAT = [22.2, -4.9], ERIS = [17.2, 8], MARKET = [6.4, -9.4], OUT = [11.6, -10.6];

// Heat 1, 53 km, nearly straight. Heat 2, 10 km, two roads. Heat 3, 30 km, straight down
const H1 = track([-60, 80], [-14, 20]), H2 = track([64, 84], [22, 20]), H3 = track([4, 94], [4, 20]);
const M1 = .07, X1 = .93, gap = s => .45 + 3 * Math.sin(2 * Math.PI * s) ** 2, road2 = k => Array.from({ length: 61 }, (_, i) => H2(i / 60, k * gap(i / 60)));
const L2 = s => H2(s, gap(s)), R2 = s => H2(s, -gap(s)); // Carl's road is the left one
// Heat 4. The tubes are east of Upano in the book, so the jungle goes north of it and the slum south
const UP = [-92, 0], S4 = [-92, 66], FORK = [-92, 61.5], TEMP = [-91, 40], CLIFF = [-98.5, 37], TREE = [-99, 27.5], SVIL = [-96.5, 23], NVIL = [-75, 48], RIV = [[-122, 21], [-113, 17], [-104, 18.4], [-95.6, 15.8], [-86, 18.6], [-76, 15.6], [-62, 19]], FORD = [-95.6, 15.8], PIT = [-92, 9];
const JROUTE = [S4, FORK, [-92.4, 54], [-92, 47.5], [-96.6, 42], CLIFF, [-100.4, 32], TREE, SVIL, [-96.4, 19], FORD, [-94.4, 12], PIT];
const house4 = (i, side) => [UP[0] + side * 3.1, 7.4 - i * 1.02], RUIN = [-92, -8.4], OURS4 = house4(3, 1);
// the water park, second half of heat 4
const PS = [-80, 1], BRAM = [-62.4, 2.6], HUB = [-58.4, 1], SPLASH = [-57.6, 7.2], WAVE = [-51.4, 13.4], LOOP = [-47.4, 5.6], LAZY = [[-55.4, -10.6], [-51.6, -7], [-48, -10.8], [-44, -7.2], [-41.6, -9.8], [-39, -6]], CAMP4 = [-48, -10.8], SATAN = [-40.6, 15.4], FIN4 = [-36.4, -2], COAST = [-52, 18.6];
const TUBE = [PS, [-77, 2.4], [-74, .4], [-70.6, 3.6], [-67, 1.4], BRAM], WALLY = -13.6;
// Heat 5, from the side. Rooms as x0, y0, x1, y1
const F0 = -12, R5 = { bay: [40, F0, 53, 4], vat: [53, F0, 67, 12], coil: [67, F0, 77, -2], dust: [67, 2, 77, 12], doll: [77, 9, 86, 17], shut: [77, -1, 86, 9], melt: [86, F0, 103, 18], crate: [103, F0, 114, 27], last: [114, F0, 119.6, -4] };
const S5 = [36.4, F0 + .6], FIN5 = [121.6, F0 + .6], HOLE5 = [81.6, 9];
// Heats 6 and 7, from the side: seven floors of the building, eight units each
const G0 = -88, fl = n => G0 + 8 * (n - 1), BL = [-22, 30], ROOF = fl(8), APT = { 712: [-2, 12, 7], 728: [18, 29, 7], 614: [-2, 12, 6], 634: [18, 29, 6], a5: [-2, 12, 5], a4: [-2, 12, 4], 411: [18, 29, 4], 310: [-2, 12, 3], 214: [-2, 12, 2], 223: [12, 18, 2], 231: [18, 29, 2], 130: [18, 29, 1] };
const LIFT = -13, STAIR = -18, SHAFT = 6.4, FIN6 = [-20.6, G0 + 1], GRID7 = [1.6, G0 + 1];

const HOODS = [
  { id: 'ring', name: 'The roundabout', x: RB[0] - 10, y: RB[1] - 10, w: 20, h: 20, at: [[RB[0], RB[1]]], ch: 12, col: '#7ed957', conf: 'b', shape: disc(...RB, 10.4), why: [[12, 'The ring of garages, their numbers and the path into town are all described. The size is a guess.']], notes: [
    [12, 'A round street with nine garage doors, eight with the numbers from the last race and one with a red skull. Blue sky, a red sun, cut grass and tall trees behind. It smells like a suburb.'],
    [12, 'Nobody can be attacked out on the street. A car can leave its garage here, but there is nowhere to drive it.'],
    [12, 'The only way out is a short path between door 1 and the skull.'],
    [23, 'The garages themselves are not covered by the safe rules, only the street and the driveways.'],
    [33, 'Three skulls more since the start, and door 6 is empty until a new team is found.'],
    [53, 'There are ten doors now, because two teams died in heat 3 and one was replaced. The beaten teams\' doors stand in the order they went out, so the freshest one is nearest.'],
    [59, 'Shortly before a race a road opens on the far side, and the next track is standing there behind it.'],
    [84, 'Every door has an X on it but Carl\'s.']] },
  { id: 'vill', lab: [[5, 'Hungry Eyes'], [14, 'Hungry Eyes Vendor Village']], x: 1, y: -15, w: 30, h: 31, at: [[23.6, 4.4]], ch: 5, get col() { return CH >= 84 ? '#4a4a5a' : '#ff00d4'; }, conf: 'b', shape: bx(1.4, -15, 31, 16.4), why: [[5, 'The road signs and the GPS put it by the finish line.'], [14, 'Which street is on the left and what stands next to what come from the book. The lengths and angles are a guess.']], notes: [
    [5, 'A dot on the GPS next to the finish line, and a lot of colored lights.'],
    [14, 'It is night here, whatever the sky says over the garages. The whole town is pink, teal and purple neon, like an eighties film about the future.'],
    [14, 'Streets go off in every direction, full of racers, stalls and gremlins. Every team on the floor uses the same town, and there is one way back to each roundabout.'],
    [14, 'No safe rules in the square, and food may be poisoned even where the rules do apply. The game will not say what is in anything.'],
    [33, 'It can only be visited between races.'],
    [35, 'Emptier than before. The stalls are all still here and a lot of the racers are not.'],
    [84, 'Empty. Even the food carts have gone.']] },
  { id: 'h1', name: 'Heat 1', x: -62, y: 16, w: 52, h: 66, at: [H1(.42, 8.6)], out: 1, ch: 3, col: '#3f7fd0', conf: 'b', shape: poly(strip(H1, -.05, 1, 5.6, 11), true), why: [[3, 'The length, the surface and the caves are read out at the start. The GPS shows a nearly straight line.']], notes: [
    [3, 'The Caves of the Screeching Death Manatees. Paved and mostly flat, 53 km, six hours allowed, and nothing to do but reach the end.'],
    [3, 'Black night, stars, thin sick trees and the glint of water on both sides.'],
    [5, 'Slimy water lies right up to the road inside the cave. The manatees further in have been torn in half by the team in front.'],
    [5, 'It takes nearly four hours, towing a minivan.']] },
  { id: 'h2', name: 'Heat 2', x: 18, y: 16, w: 50, h: 72, at: [H2(.42, -8.6)], out: 1, ch: 17, col: '#9ab6c9', conf: 'b', shape: poly(strip(H2, -.05, 1, 5.6, 12), true), why: [[17, 'The GPS map shows two roads of the same length, with a monster about halfway along each and close to one another.']], notes: [
    [17, 'Paved, rolling hills, 10 km, three hours allowed. Each team gets one of two roads and has to stay on it.'],
    [17, 'Rain so loud that people have to shout.'],
    [18, 'Hail too, and it gets heavier as the clock runs. What falls at the start is already as big as a two-story house.'],
    [21, 'Each road had one engineer to rescue. Both are lost.']] },
  { id: 'h3', name: 'Heat 3', x: -6, y: 16, w: 20, h: 80, at: [H3(.36, -8.4)], out: 1, ch: 30, col: '#57b947', conf: 'b', shape: poly(strip(H3, -.04, 1, 6.2, 13), true), why: [[30, 'One straight road, all downhill. The finish can be made out from the start.']], notes: [
    [30, 'Paved, 30 km, only twenty minutes allowed. It drops away like a ski ramp, about 30 degrees by Carl\'s guess.'],
    [30, 'A hundred metres from edge to edge, with nothing but green grass on either side. It is drawn far too wide here.'],
    [30, 'Tens of thousands of painted skulls with tentacles are going the same way.'],
    [32, 'Two teams die on it.']] },
  { id: 'jung', name: 'Heat 4, the jungle', x: -122, y: 10, w: 62, h: 60, at: [[-104, 58]], out: 1, ch: 40, col: '#1f9d3f', conf: 'b', shape: poly(blob(-91, 38.5, 30.5, 28.6, 14), true), why: [[40, 'Straight ahead of the start line.'], [41, 'The GPS gives the straight line to the pit stop, 35 km, and this panel is drawn to that.'], [44, 'North of Upano because the book has the black tubes to the east of town and more town where the jungle should carry on.']], notes: [
    [40, 'Fog, and a wide dirt track that splits just before the trees.'],
    [41, 'More than forty ways through to the pit stop. The shorter ones are worse.'],
    [41, 'The rain is acid and the air is poison. Every team rides in a bubble that keeps the air out but not the rain.'],
    [42, 'So dark and tight that the path is hardly as wide as the truck. Three other heats are on the same trails.'],
    [43, 'Two villages of cannibals, north and south, at war with one another.'],
    [47, 'Teams swap tracks at the pit stop. Prepotente gets the second half of this one, and Carl does not.']] },
  { id: 'upa', name: 'Upano', x: -100, y: -12, w: 16, h: 21, at: [[-96.4, -3]], ch: 44, col: '#e8a020', conf: 'b', shape: poly(blob(-92, -1.4, 7.8, 11, 15), true), why: [[44, 'The arch, the long street and the way through to the old town are described from the driver\'s seat.']], notes: [
    [33, 'The one pit stop of the next race will be in a lost jungle city with this name.'],
    [44, 'All the garages from four roundabouts, stood along one wide street. The doors have to stay open and the safe rooms are shut.'],
    [44, 'A two hour clock starts when you park, and you cannot leave before it runs out.'],
    [44, 'Black tubes tower up to the east, with cliffs across from them. Straight on there should be more jungle, but the city never stops.'],
    [47, 'It is the pit stop for four different tracks at once: the jungle, the tubes, the cliffs and the endless city.']] },
  { id: 'park', name: 'Heat 4, Satan\'s Water Park', x: -81, y: -15, w: 46, h: 36, at: [[-68, 13.4]], out: 1, ch: 47, col: '#19b8e6', conf: 'b', shape: poly([[-81.6, -5], [-78, 9], [-66, 9.6], [-60, 21], [-37, 22.6], [-33.4, 14], [-33.4, -8], [-38, -15], [-62, -15], [-66, -5]], true), why: [[47, 'The tubes stand to the east of Upano.'], [48, 'What comes after what is from the GPS map and the drive. The loop is just north of the slow river, and the splash pad is on the left coming in.']], notes: [
    [47, 'Carl\'s second half of heat 4. The first place team goes in nearly an hour ahead of him.'],
    [48, 'Dozens of water slides down to a park at the bottom. A slide with a roof on it is the wrong one: those end inside the owner.'],
    [48, 'At ground level there are several ways to the exit, and the quick ones are the dangerous ones.'],
    [49, 'Full of gingers with chainsaws, penguins who throw water spells, a few pixies, and little shrews with drills for heads.'],
    [50, 'Most of it is wreckage by the time Carl leaves.']] },
  { id: 'slum', name: 'The eternal slum', x: -112, y: -48, w: 40, h: 34, at: [[-92, -31]], out: 1, ch: 47, col: '#8a7a9a', conf: 'w', shape: poly(blob(-92, -30.6, 19, 16.4, 16), true), why: [[44, 'Opposite the way they came in, the city just carries on.'], [47, 'This is the track in that direction.']], notes: [
    [47, 'Another of the four tracks that meet at Upano, and very like the third floor to look at.'],
    [47, 'Elle and Imani draw it for the second half of their race.'],
    [48, 'It has its own copy of the chieftain Carl is after, the Red Menace of Tinker Town.'],
    [50, 'There he turns out to be an orangutan, and he has an engineer tied up.']] },
  { id: 'cliff', name: 'The desert', x: -124, y: -12, w: 20, h: 21, at: [[-113, -2]], out: 1, ch: 47, col: '#d9843b', conf: 'w', shape: poly(blob(-113.4, -1.6, 9.8, 10.4, 17), true), why: [[44, 'The cliffs are on the other side of town from the tubes.']], notes: [
    [44, 'Seen from the pit stop as a row of cliffs.'],
    [47, 'A track that runs along the foot of them, through desert. The gingers here drive dune buggies.'],
    [47, 'Florin and Chris raced the first half here. Chris stays on it, and Florin goes to the water park with Carl.']] },
  { id: 'fact', name: 'Heat 5, the factory', x: 38, y: F0, w: 84, h: 44, at: [[60, 24]], out: 1, ch: 59, col: '#ff7a1a', conf: 'b', shape: 'M' + P2(38.6, F0 - 1.4) + 'L' + [[38.6, 9], [52, 9], [52, 15], [86, 21], [102.4, 21], [102.4, 30], [115, 30], [115, -1.4], [121, -1.4], [121, F0 - 1.4]].map(p => P2(...p)).join('L') + 'z', why: [[59, 'It stands at the end of the road from the roundabout.'], [62, 'Drawn from the side. The order of the rooms and the three levels are from the book, and the lengths are a guess.']], notes: [
    [51, 'Announced as the Gasworks Screw Factory, Steel Mill and Doll Workshop, with a promise that it is not a front for anything.'],
    [59, 'Several stories of rust under black cloud, with a flickering neon sign that denies having any drugs.'],
    [62, 'Twelve heats go in at the same moment. The front door is wide enough for a whole heat side by side. In by the receiving bay, out by shipping.'],
    [62, 'It is 20 km through, and half an hour is allowed. The middle has no floor, only molten metal.'],
    [63, 'Hot enough to kill without the bubble. The workers are knockers, tiny round-faced people in yellow hard hats.'],
    [67, 'Eighteen teams of the sixty come out.']] },
  { id: 'flat', name: 'Heats 6 and 7, the L\'Engle Building', x: BL[0], y: G0, w: BL[1] - BL[0], h: 58, at: [[4, ROOF + 3.4]], out: 1, ch: 73, col: '#f5d76e', conf: 'b', shape: bx(BL[0], G0, BL[1], ROOF), why: [[67, 'From the top floor to the bottom for heat 6, and back up for heat 7.'], [73, 'Seven floors, drawn from the side. Which floor each apartment is on, and which ones lie over each other on Carl\'s way down, are from the book. The rest of the layout is a guess.']], notes: [
    [67, 'An ordinary apartment building. The racers are shrunk to fit it, and every team left on the floor is in it at once.'],
    [73, 'Carl\'s truck is about as long as a toy brick. There is no track, just a lobby to get to.'],
    [74, 'Every apartment is what the game thinks would have happened to a crawler\'s family if one thing had gone differently.'],
    [74, 'The people in them are shells with their eyes sewn shut and crossed out.'],
    [75, 'Break one open and it is full of beetles that nothing can kill. They are getting out into the halls.'],
    [76, 'A fire in one apartment does not spread to the next, but the beetles do.'],
    [80, 'For heat 7 everyone starts in the lobby, three times bigger than before.'],
    [83, 'There is now a hole from the lobby to the roof.']] },
];

const PLACES = [
  // the roundabout
  { id: 'gar', kind: 'home', name: 'Carl\'s garage', x: 0, y: 0, ch: 1, big: 1, f: 11, conf: 'b', plan: 'gar', move: [[1, ...H1(-.03)], ...door('us')], also: [[...OURS4, 0, 44, 47]], get why() { return CH < 6 ? [[1, 'The big door opens straight on to the start of the first race.']] : [[6, 'The number on the door is Carl\'s place in the last race, so it moves round the street.'], [44, 'For the pit stop it stands in Upano, next to Elle and Imani\'s.']]; }, notes: [
    [1, 'A checkered tile floor, corrugated metal walls, a roll-up door at the front and chains across the ceiling. Like a small plane hangar.'],
    [1, 'Two gremlins fight each other for the job of looking after whatever Carl will race. Hedy gets it, and the other one blows up.'],
    [2, 'A spinning wheel picks the vehicle: a Big Shot Chicken food truck, about twenty feet long, with a big plastic tommy gun on the roof.'],
    [6, 'Damage is put right between races as long as the gremlin is alive. First upgrade: legs like a spider\'s, for when wheels will not do.'],
    [7, 'The safe room is through a door in the wall, as always, but there is a ten hour limit on being in it. Killing things buys more.'],
    [12, 'Door 7 on the roundabout.'],
    [22, 'Door 7 again, and last this time. The audience picks the upgrade, and picks a talking pet throne.'],
    [32, 'Door 1.'],
    [33, 'What is left of the truck comes home in a wheelbarrow, still talking.'],
    [40, 'Three new upgrades: a gyro so it cannot tip over, a shield, and tires that grip anything and change size.'],
    [44, 'At the pit stop the door has to stay open, so Mongo and the shark stand guard over Hedy.'],
    [51, 'Door 1 again.'],
    [52, 'A shield that floats, a heat sink, rockets, and one Golden upgrade that lets the truck drive upside down and fold itself thin.'],
    [66, 'Door 4, last once more. The audience gives the GPS a body.'],
    [77, 'Door 2.'],
    [78, 'The last upgrade makes the rockets strong enough to reach the roof of a building. Whatever is in the garage goes down to the next floor with the winner.'],
    [87, 'Donut opens two dead teams\' garages with Dwight\'s keys and moves the bear and the giant dog in here.']] },
  { id: 'lov', kind: 'camp', lab: [[12, 'The bugbears\' driveway']], x: 0, y: 0, ch: 12, gone: 77, f: 11, conf: 'b', move: door('lov', 6.2), why: [[12, 'Outside whichever door Team Free Love has. The first time it is the one on Carl\'s right.']], notes: [
    [12, 'Radoslav and Jasha sit here in lawn chairs with a paddling pool and a cooler of beer that never runs out. Three of the cans are always peach.'],
    [12, 'This is where the neighbours meet between races, whoever tried to kill whom.'],
    [24, 'Jasha pours a drink on the ground for the sluggalos.'],
    [53, 'Osvaldo\'s team drink here now.'],
    [71, 'Nobody waves. Both sides know what the next race means.'],
    [76, 'While Samantha kept the two of them talking, Carl had swapped one peach can for a bomb. The cooler goes back into the van before each race.']] },
  { id: 'dom', kind: 'gate', name: 'Lady Dominators\' garage', x: 0, y: 0, ch: 12, gone: 66, conf: 'b', move: door('dom').filter(d => d[0] < 66), why: [[12, 'The number on the door is their place in the last race.']], notes: [
    [12, 'The team the fox wants dead first: two womantaurs and the half mantaur they keep.'],
    [13, 'The third one waves from the back in a black rubber suit. He is a mantaur cut in half from head to foot, and he has to be Corcunda, the partner Dong Quixote has been looking for.'],
    [24, 'Dong hammers on the door. The women laugh at him from the other side, and the quest counts that as a reunion.'],
    [59, 'Carl\'s side come to break in. They are heard, and the car drives out before they can start.']] },
  { id: 'pigs', kind: 'gate', name: 'One Fine Pig\'s garage', x: 0, y: 0, ch: 12, conf: 'b', move: door('pig'), also: [[...house4(8, 1), 0, 45, 47]], why: [[12, 'Door 1 after the first race.'], [53, 'The nearest of the beaten teams\' doors, because it is the newest.']], notes: [
    [12, 'Tigrans, and lucky so far.'],
    [45, 'At the pit stop: Carl punches dents in their truck, they shoot through two walls, and their own gremlin is crushed by their shield.'],
    [46, 'Donut holds them still by talking while Carl puts a silent trap down on each side of the truck.'],
    [47, 'Both of them step out, one after the other.'],
    [53, 'Winning a race gives you a key to one dead team\'s garage, and Carl uses his here. The truck is no good to him. He has come for Penelope the pig.']] },
  { id: 'port', kind: 'gate', name: 'The path into town', x: GATE[0], y: GATE[1], ch: 12, conf: 'b', why: [[12, 'Between door 1 and the skull. The town can be seen through it.']], notes: [
    [12, 'A paved footpath to an arched portal, too narrow for a truck. You can see neon through it.'],
    [14, 'It comes out on the main square. Every other roundabout uses the same portal to get home.']] },
  // Hungry Eyes
  { id: 'sq', kind: 'sign', name: 'The main square', x: SQ[0], y: SQ[1], ch: 14, big: 1, f: 12, conf: 'b', why: [[14, 'Where the portal comes out, with the streets leading off it.']], notes: [
    [14, 'No safe rules out here. Street stalls, shouting, and three rude camels from another heat.'],
    [71, 'About five hundred crawlers stand here to say goodbye. Two hundred of them are leaving through a robot vacuum cleaner. There is tea and there are cookies.'],
    [72, 'Elle plays her husband\'s favourite song, and the whole crowd lets a spy know that he was found out days ago.'],
    [73, 'In the end 227 crawlers go, on top of Li Na.']] },
  { id: 'vanq', kind: 'club', name: 'Club Vanquisher', x: VANQ[0], y: VANQ[1], ch: 14, conf: 'b', why: [[14, 'The temple in the middle of the group, on the left as you come in.']], notes: [
    [14, 'A row of temples, all covered in flashing lights. The middle one is the way in to the club, and Carl is banned for life.'],
    [35, 'They walk past it on the way up the street.']] },
  { id: 'cwu', kind: 'shop', lab: [[14, 'A blank shop front'], [35, 'C&W&U'], [37, 'Chicken and Waffles and Upgrades']], x: CWU[0], y: CWU[1], ch: 14, big: 1, conf: 'b', plan: 'cwu', planCh: 37, why: [[14, 'On a street with some of the temples and shops.'], [35, 'At the far end of it.']], notes: [
    [14, 'No sign, only a note that C&W&U will open soon and does illegal modifications.'],
    [23, 'A gremlin hands Carl a dirty drawing on the shop\'s paper. Under it is a message from Akuma, the war mage: come alone once the place opens.'],
    [35, 'Open, with its lights on.'],
    [37, 'A fifties diner run by imps. Push the jukebox and there is a corridor behind it, then a counter for upgrades with a dead imp on it.'],
    [37, 'Behind the poster of the yak is a trapped door, and Akuma is behind that with a milkshake.'],
    [38, 'Elle freezes part of him and breaks it. He then explains the Pineapple Cabaret.'],
    [39, 'Every drink here is labelled and gives a buff. Prepotente leaves with about two hundred sodas.']] },
  { id: 'eris', kind: 'mob', name: 'Eris on a food cart', x: ERIS[0], y: ERIS[1], ch: 35, conf: 'w', why: [[35, 'In the street, just past the temple with the club in it.']], notes: [
    [35, 'Time stops and the goddess of chaos is sitting on a meat cart, with a toy Jesus on her shoulder.'],
    [35, 'She offers a deal and tosses a coin with five sides. Carl grabs it out of the air, and that makes it a swirl on his palm and the result a lottery.'],
    [36, 'She leaves Imani with a very small and very violent tooth fairy for good.']] },
  { id: 'hair', kind: 'club', name: 'The Hairpin', x: HAIR[0], y: HAIR[1], ch: 14, big: 1, conf: 'b', plan: 'desp', planCh: 85, why: [[14, 'In the middle of the street of bars.']], notes: [
    [14, 'The brightest sign in town, a neon racing car. The way in to the Desperado Club is at the back.'],
    [14, 'Carl\'s friends keep away from it.'],
    [55, 'Three of the strippers are sent into the club to find a way out through the casino. There is no Nothing left on the wheel.'],
    [59, 'All three have vanished somewhere off the floor. They had gone to see Hamed, who runs the club now.'],
    [79, 'Pontiff goes in and finds the Nothing back on the wheel, in quotation marks.'],
    [80, 'He jumps in to test it, and takes a message with him.'],
    [84, 'About thirty crawlers meet out here with a race still running.'],
    [85, 'Inside, it is all changed. A jazz band, tables, and guards who would sooner not. The casino is gold leaf and murals, and the man at the wheel will sell them the Nothing.'],
    [85, 'Chris goes, and Britney jumps in after him.'],
    [86, 'Nearly everything in the casino is a mimic: the tables, the chairs, the chandelier and the man.'],
    [87, 'With the mimics dead the wheel still works. Louis and the rest go through it, about twenty of them.']] },
  { id: 'loll', kind: 'shop', name: 'The Lollipop', x: LOLLI[0], y: LOLLI[1], ch: 14, big: 1, conf: 'b', plan: 'loll', planCh: 15, why: [[14, 'Next door to the Hairpin.']], notes: [
    [14, 'A neon gremlin waving a lollipop, and a karaoke sign.'],
    [15, 'Packed with racers. Carl\'s friends have the table at the very back. No safe rules in here either.'],
    [39, 'Some songs in the book have a secret mark. Sing one well enough and a guild opens.'],
    [54, 'Carl and Donut put their names down.'],
    [57, 'They get through the song while the whole bar fights round them, and the ceiling burns. Donut fails. For Carl a door lights up in the side wall.'],
    [79, 'Closed.']] },
  { id: 'guild', kind: 'shop', name: 'Stage Performance Guild', x: LOLLI[0] + 3.4, y: LOLLI[1] - 2.2, ch: 57, conf: 'b', plan: 'thea', planCh: 58, why: [[57, 'Through the side wall of the Lollipop, for anyone who sang well enough.']], notes: [
    [57, 'A hidden guild.'],
    [58, 'A dusty theater with red velvet seats for about five hundred, and one lamp shining on the stage.'],
    [58, 'The guildmaster is Porky, the other half of Corcunda. He is lying on the stage with his zipper stuck.']] },
  { id: 'meat', kind: 'sign', name: 'The meat stall', x: MEAT[0], y: MEAT[1], ch: 14, gone: 84, conf: 'b', why: [[14, 'Right outside the Lollipop.']], notes: [
    [14, 'The sign only says meat. Jurgen eats two sticks of it and is sick on the sidewalk.']] },
  { id: 'merc', kind: 'shop', name: 'Mercenary market', x: MARKET[0], y: MARKET[1], ch: 6, conf: 'g', why: [[6, 'Somewhere in Hungry Eyes. The book never says which street.']], notes: [
    [6, 'Hedy says there is a place in town that hires out drivers and guards, up to three for each race.'],
    [26, 'All that is left for heat 3 is two ghouls.'],
    [33, 'The price has gone up, because Carl\'s last two hires died.'],
    [34, 'A toad, a badger and a fire fairy, sold as a set.'],
    [71, 'Pontiff, who used to be a stripper and drove for One Fine Pig\'s side in heat 2.'],
    [73, 'And Nester, who can sense empty space through walls.']] },
  { id: 'out', kind: 'sign', name: 'Outreach Guild', x: OUT[0], y: OUT[1], ch: 78, conf: 'g', why: [[78, 'In Hungry Eyes. The street is not given.']], notes: [
    [78, 'Where crawlers take their exit deals. It opens after heat 6 and shuts when heat 7 starts.'],
    [79, 'A long line. Of 989 crawlers left alive, 715 plan to go in and not come back out.'],
    [79, 'By the end the line is gone and fewer than three hundred are left.']] },
  // heat 1
  { id: 's1', kind: 'flag', name: 'Start of heat 1', x: H1(0)[0], y: H1(0)[1], ch: 2, f: 9, conf: 'b', why: [[2, 'Outside the garage door.']], notes: [
    [2, 'A black road in the dark, and shapes driving and walking up to a line.'],
    [3, 'A checkered line across the road. Carl counts six rivals. One of them, a tangle of thorns with a unicorn\'s head sticking out, has not even moved.']] },
  { id: 'mouth', kind: 'mob', name: 'The cave mouth', x: H1(M1)[0], y: H1(M1)[1], ch: 3, big: 1, f: 9, conf: 'w', why: [[3, 'A few minutes from the start. The road runs straight in.']], notes: [
    [3, 'A minivan is on its side across the road just inside, on fire.'],
    [3, 'The biggest manatee Carl has seen has the ladybug that hit it, and eats it.'],
    [4, 'With their mount dead the Trauco Triplets blow up. That is the one loss a heat can afford.'],
    [4, 'Donut kills the manatee, Miss Talulah, level 90, and is asked whether the audience should vote on it.'],
    [5, 'Carl builds a trailer so the bugbears can be towed. Team Sparkles drive right over it.']] },
  { id: 'f1', kind: 'flag', name: 'The great finish line', x: H1(1)[0], y: H1(1)[1], ch: 5, big: 1, f: 9, conf: 'b', why: [[5, 'Beyond the far end of the cave, next to Hungry Eyes on the GPS.']], notes: [
    [5, 'Dozens of roads come out of the dark and run together under one checkered arch, with spotlights waving over it.'],
    [5, 'Metal stands on both sides with nobody in them. Five hundred fans bought tickets, and one came.'],
    [5, 'Seventh of the eight teams that get here.'],
    [6, 'Crossing it takes you straight to your own driveway.']] },
  // heat 2
  { id: 's2', kind: 'flag', name: 'Start of heat 2', x: H2(0)[0], y: H2(0)[1], ch: 17, f: 7, conf: 'b', plan: 'grid', planCh: 18, why: [[17, 'The start of both roads.']], notes: [
    [17, 'Carl has spot 7 and the left road. Bucket Boy is driving, and has never driven.'],
    [18, 'Eight teams wait two by two under one long awning. Then the hail takes the awning off.']] },
  { id: 'bel', kind: 'x', name: 'The burning Bel Air', x: H2(.012, 2.3)[0], y: H2(.012, 2.3)[1], ch: 18, conf: 'b', why: [[18, 'In the ditch on the left of the start line.']], notes: [
    [18, 'Dwight the unicorn shoots Girth the Trouble before the race is a second old. Their car goes straight up and comes down here.']] },
  { id: 'hill', kind: 'sign', name: 'The hilltop', x: L2(.45)[0], y: L2(.45)[1], ch: 19, conf: 'b', why: [[19, 'The road stops being useful here: the next dip has a boss in it.']], notes: [
    [19, 'One Fine Pig and the Lady Dominators have parked at the top and are looking down. The half mantaur is asleep in the back of the car.'],
    [20, 'The other four teams stand on a hill of their own across the way.']] },
  { id: 'poc', kind: 'boss', name: 'Prison Pocket', x: L2(.51)[0], y: L2(.51)[1], ch: 20, big: 1, f: 7, conf: 'b', plan: 'val', why: [[20, 'In the dip, right in the middle of Carl\'s road. The GPS had it about halfway.']], notes: [
    [20, 'Province boss, level 170, a kangaroo about twenty feet tall. No vehicle gets past until it is dead.'],
    [20, 'Its young have drowned or starved and it wants new ones for its pouch. One of them is a man in a dead one\'s skin.'],
    [20, 'It heals fast. The inside of the pouch is the only weak place.'],
    [21, 'Carl puts the skin on, is stuffed into the pouch, leaves two bombs at the bottom and phases out. He cannot take the skin off for twelve hours.']] },
  { id: 'fou', kind: 'boss', name: 'Party Foul', x: R2(.51)[0], y: R2(.51)[1], ch: 20, conf: 'b', why: [[20, 'On the other road, about a hundred metres from the first one.']], notes: [
    [20, 'The same kind of monster, and the two of them stare at each other.'],
    [20, 'It eats one of the three razor foxes.'],
    [21, 'Killed the same way, by the fox Chiyome, and first.']] },
  { id: 'f2', kind: 'flag', name: 'Finish of heat 2', x: H2(1)[0], y: H2(1)[1], ch: 22, f: 7, conf: 'b', why: [[22, 'Close enough to the garages to limp home.']], notes: [
    [22, 'Carl\'s side did nearly all the work and are the last ones over it.']] },
  // heat 3
  { id: 's3', kind: 'flag', name: 'Start of heat 3', x: H3(0)[0], y: H3(0)[1], ch: 30, f: 8, conf: 'b', plan: 'ramp', why: [[30, 'The top of the slope.']], notes: [
    [30, 'Seven teams side by side in the order they finished last time, so Carl is on the end.'],
    [30, 'For the first ninety seconds nothing can hurt anybody.'],
    [30, 'Gluteus Maxx is driving. He has taken something of Samantha\'s for his nerves, twice.'],
    [31, 'It ends in one straight charge, with Carl second and the unicorn already far ahead on a rocket.']] },
  { id: 'goo', kind: 'mob', name: 'Where the slime came down', x: H3(.17, 2.2)[0], y: H3(.17, 2.2)[1], ch: 31, conf: 'w', why: [[31, 'After the shields drop, on the far side of the road from Carl.']], notes: [
    [31, 'Carl\'s missiles cover Team Sparkles in green slime, and Carl goes by.'],
    [32, 'The ones meant for One Fine Pig burst early and hit the razor foxes\' bear as well.']] },
  { id: 'fire', kind: 'sign', name: 'The wall of fire', x: H3(.24, -1.6)[0], y: H3(.24, -1.6)[1], ch: 31, conf: 'w', why: [[31, 'Along the right of the truck as the skulls close in.']], notes: [
    [31, 'Two waves of skulls, each about twenty feet high, come at the road from both sides. Donut puts up a wall of flame a mile long.'],
    [32, 'More than ten thousand dead, and she does not even go up a level.']] },
  { id: 'lost', kind: 'x', name: 'The Wild Hunt and the Jugglers', x: H3(.62)[0], y: H3(.62)[1], ch: 32, conf: 'g', why: [[32, 'Somewhere behind Carl on the slope, blinded by slime and skulls.']], notes: [
    [32, 'The third wave comes up through the road and down from the sky. Neither team reaches cover.'],
    [33, 'Their mounts did live. The bear and the giant dog walk over the finish line by themselves and disappear.']] },
  { id: 'pasta', kind: 'sign', name: 'The pasta tunnel', x: H3(.87, -.7)[0], y: H3(.87, -.7)[1], ch: 32, conf: 'w', why: [[32, 'Over the last stretch, up to just short of the big skull.']], notes: [
    [32, 'Donut conjures raw cannelloni tubes, fifteen feet high and a foot thick, end to end down the road.'],
    [32, 'The skulls get in at every gap between them.']] },
  { id: 'tem', kind: 'gate', lab: [[30, 'A blue and yellow dome'], [32, 'The skull of Tem']], x: H3(.985)[0], y: H3(.985)[1], ch: 30, big: 1, f: 8, conf: 'b', why: [[30, 'At the bottom, right across the road.']], notes: [
    [30, 'Donut can just make it out from the start. The skull creatures are all heading for it.'],
    [32, 'A beetle\'s skull three stories high, from something that lived in the Nothing. It blocks the finish line.'],
    [32, 'Carl breaks it feet first off the hood of the truck, as Dwight shoots and all three vehicles leave the ground.'],
    [32, 'They cross the line in the air together. Carl is given first place.']] },
  // heat 4, the jungle
  { id: 's4', kind: 'flag', name: 'Start of heat 4', x: S4[0], y: S4[1], ch: 40, f: 9, conf: 'b', why: [[40, 'Out in the open in front of the trees.']], notes: [
    [40, 'Six teams. The sixth is new and it is crawlers: Osvaldo and Filipe on Bruna, a six-legged armored gnu.'],
    [42, 'The unicorn opens fire again as the light changes, and hits the gnu.']] },
  { id: 'fork', kind: 'sign', name: 'The three ways in', x: FORK[0], y: FORK[1], ch: 42, conf: 'b', why: [[40, 'The track splits just before the trees.']], notes: [
    [42, 'The bugbears go right, on to the long safe road.'],
    [42, 'Team Sparkles, One Fine Pig and Osvaldo go left. Carl goes straight on behind the Lady Dominators.']] },
  { id: 'merge', kind: 'sign', name: 'A side road', x: -92.2, y: 51.6, ch: 42, conf: 'w', why: [[42, 'Joins the middle path not far into the trees.']], notes: [
    [42, 'The giant hot dog car of the Bleak Congregation bursts out of it and blocks the way.'],
    [42, 'Elle and Imani come out of it just behind Carl. A trap on their way has already swallowed another crawler team.']] },
  { id: 'temp', kind: 'sign', name: 'Temple of the Exploding Snake Goddess', x: TEMP[0], y: TEMP[1], ch: 41, conf: 'w', why: [[41, 'On the straight line to the pit stop, part of the way along.']], notes: [
    [41, 'In the way of the shortest route. The plan is to turn off before it, and nobody in the book ever sees it.']] },
  { id: 'clif', kind: 'sign', name: 'A cliff', x: CLIFF[0], y: CLIFF[1], ch: 42, conf: 'g', why: [[42, 'Somewhere ahead on Carl\'s route.']], notes: [
    [42, 'Carl asks if Imani\'s truck can manage it, and she has a kit for going up and down walls. The book skips the climb.']] },
  { id: 'tree', kind: 'gate', name: 'The cannibals\' arch', x: TREE[0], y: TREE[1], ch: 43, conf: 'b', why: [[43, 'Over the path, on the edge of the southern village.']], notes: [
    [43, 'A living tree bent right over the road and tied down, hung with skeletons and dried heads. About a hundred cannibals are standing on it.'],
    [43, 'Donut swipes them off with one giant paw. The tree springs back up and throws the rest.']] },
  { id: 'svil', kind: 'boss', name: 'The southern village', x: SVIL[0], y: SVIL[1], ch: 43, big: 1, conf: 'b', why: [[43, 'Just past the arch. The path goes through the middle.']], notes: [
    [43, 'Great Rusty, cannibal chieftain, neighborhood boss, level 99. He takes the driver\'s soul by looking at her, and Donut blows him up.'],
    [43, 'Killing him sets off a quest nobody wanted: find and kill Maurice, chieftain in the north, or never finish the race.']] },
  { id: 'nvil', kind: 'camp', name: 'The northern village', x: NVIL[0], y: NVIL[1], ch: 43, conf: 'g', why: [[43, 'North of the other one. That is all the book gives.']], notes: [
    [43, 'Maurice\'s people. They are at war with the south, and with the south leaderless they will march on Upano.'],
    [47, 'Every track has a Maurice of its own, so the quest goes with Carl when he changes track. He never sees this place.']] },
  { id: 'riv', kind: 'gate', name: 'The river', x: FORD[0], y: FORD[1], ch: 41, conf: 'b', why: [[41, 'Between Carl and the pit stop, with no bridge.'], [44, 'They reach it after the village.']], notes: [
    [41, 'Its name on the map is a hope that the piranhas have not learned to fly.'],
    [44, 'They have. The truck\'s shield cooks them, level 50 and all.'],
    [44, 'Shallow enough to drive across with the tires at full size. Donut turns it to salt water behind them.']] },
  // Upano
  { id: 'pit', kind: 'gate', name: 'The pit stop arch', x: PIT[0], y: PIT[1], ch: 44, big: 1, f: 11, conf: 'b', plan: 'ups', why: [[44, 'Over the road where the jungle ends.']], notes: [
    [44, 'A neon sign in the middle of a jungle.'],
    [44, 'Carl is fourth of his heat to get here. Two of the garages are already boarded up.']] },
  { id: 'over', kind: 'x', name: 'Where the mercenaries died', x: UP[0] + 1, y: 5.6, ch: 44, conf: 'b', why: [[44, 'In the street, a step outside Carl\'s open door.']], notes: [
    [44, 'Finley carries his two friends out to find a healer. One Fine Pig\'s truck hits all three, backs up, and goes over them again.']] },
  { id: 'ruin', kind: 'shop', name: 'The old town', x: RUIN[0], y: RUIN[1], ch: 44, conf: 'b', why: [[44, 'Through a doorway where the garage street stops.']], notes: [
    [44, 'Falling down buildings and huts.'],
    [47, 'Bat people sell buckets of something horrible here. Half a potion bottle of it lets you breathe in poisoned air for about half an hour, and the crawlers decide to call it splooge.']] },
  // the water park
  { id: 'ps', kind: 'flag', name: 'Way into the park', x: PS[0], y: PS[1], ch: 48, f: 8, conf: 'b', why: [[48, 'Round the corner from the garages, through an arch.']], notes: [
    [48, 'The line for the second half. Carl leaves forty minutes behind Florin.'],
    [48, 'Nobody is allowed to drive, so the dead toad does. She has no head.']] },
  { id: 'tube', kind: 'sign', name: 'The slides', x: TUBE[2][0], y: TUBE[2][1], ch: 48, conf: 'b', why: [[48, 'The first half of the park.']], notes: [
    [48, 'Dozens of them. The covered ones all end up inside Satan.'],
    [49, 'The right one starts as a tube and opens into a wide half pipe, less steep than Carl feared, with water up to half the height of the wheels.'],
    [49, 'It lets out through a clump of brambles.']] },
  { id: 'hub', kind: 'gate', name: 'The trick floor', x: HUB[0], y: HUB[1], ch: 49, big: 1, conf: 'b', why: [[49, 'The middle of the park, where you choose a path. Everyone has to cross it.']], notes: [
    [49, 'The ground drops out from under any racer who drives over it.'],
    [49, 'Below are the pipes: a long loop in the dark with demons, baby hedgehogs and a garden gnome borough boss. It costs about an hour, and then you come up where you went in.'],
    [49, 'Carl turns right instead, climbs the wall on spider legs and goes round. One of his zombie drivers falls out and sets it off.'],
    [51, 'The bugbears were warned, and still end up down there.']] },
  { id: 'spl', kind: 'sign', name: 'Toddler splash pad', x: SPLASH[0], y: SPLASH[1], ch: 48, conf: 'b', why: [[48, 'On the map of the ground level.'], [49, 'On the left where the slide comes out.']], notes: [
    [48, 'One of the paths on the map.'],
    [49, 'Spikes shoot up out of it at random. The pixies cheer when one of them is hit.']] },
  { id: 'wave', kind: 'sign', name: 'The wave pool', x: WAVE[0], y: WAVE[1], ch: 48, conf: 'g', why: [[48, 'Another of the paths. Nothing more is said about where it is.']], notes: [
    [48, 'Named on the map and never seen.']] },
  { id: 'coas', kind: 'sign', name: 'The roller coaster', x: COAST[0], y: COAST[1], ch: 49, conf: 'g', why: [[49, 'On the ground, some way off from the slides.']], notes: [
    [49, 'Satan rolls over and it comes apart with the riders on it. Florin had been using that path.']] },
  { id: 'loop', kind: 'sign', lab: [[48, 'The loop-the-loop'], [50, 'The loop, knocked over']], x: LOOP[0], y: LOOP[1], ch: 48, big: 1, conf: 'b', why: [[48, 'It takes up most of the bottom of the park, just north of the slow river.']], notes: [
    [48, 'The fastest way to the exit and plainly the worst.'],
    [50, 'Florin and Team Sparkles are nearly round it when Satan butts it over. It comes down right by the finish.']] },
  { id: 'lazy', kind: 'gate', name: 'The River of Sloth', x: LAZY[0][0], y: LAZY[0][1], ch: 48, conf: 'b', why: [[48, 'Just south of the loop.'], [49, 'Its way in is along the wall from the middle.']], notes: [
    [48, 'The slowest path. Rafts carry you round, and you wait.'],
    [50, 'Donut freezes the whole river. The truck drives over the ice, dragging every spare weapon Carl owns on chains.']] },
  { id: 'gcamp', kind: 'boss', name: 'The season ticket camp', x: CAMP4[0], y: CAMP4[1], ch: 48, conf: 'b', why: [[48, 'Exactly halfway along the slow river, so Carl has to come this way.']], notes: [
    [48, 'The gingers of this track are called season pass holders.'],
    [50, 'Maurice is here, bald and big. Donut calls up every rodent in the park, and a wave of drill-headed shrews goes through him.'],
    [50, 'The quest is done. The engineer who came with it was somewhere on the ice.']] },
  { id: 'satan', kind: 'boss', name: 'Satan', x: SATAN[0], y: SATAN[1], ch: 48, big: 1, conf: 'b', why: [[48, 'Lying by the exit, right across the park from the way in.']], notes: [
    [48, 'A hedgehog the size of a hill with an English accent. He owns the park. Country boss, and he cannot be hurt.'],
    [48, 'He is not there to be fought. He comments, and now and then he pokes somebody.'],
    [49, 'Slides are plugged into him all over, so when he rolls over they all bend.']] },
  { id: 'f4', kind: 'flag', name: 'Finish of heat 4', x: FIN4[0], y: FIN4[1], ch: 50, big: 1, f: 8, conf: 'b', why: [[50, 'Straight off the river, under a checkered arch.']], notes: [
    [50, 'Donut\'s call for rodents reaches Lucienne too. She is on the hood of Carl\'s truck when it crosses, and nobody may cross outside their own vehicle.'],
    [51, 'First place again. The garages are in sight from here.'],
    [51, 'The bugbears tow in the unicorn, who is spinning in circles outside the exit.']] },
  // heat 5
  { id: 's5', kind: 'flag', name: 'Start of heat 5', x: S5[0], y: S5[1], ch: 62, f: 9, conf: 'b', why: [[59, 'At the end of the road from the roundabout.']], notes: [
    [62, 'Carl is two spots along from the Lady Dominators, with Osvaldo in between and the bugbears on his other side.'],
    [63, 'Four of the five shoot off. Dwight stays on the line.']] },
  { id: 'bay', kind: 'sign', name: 'Receiving bay', x: 46.5, y: -7, ch: 63, conf: 'b', why: [[63, 'The first room, through the front gate.']], notes: [
    [63, 'As big as a stadium, dark, with a red glow at the far end. Dozens of heaps of metal balls reach the ceiling, fifteen metres up.'],
    [63, 'About a dozen doors on the far side. Ten have conveyor belts running up through them, and two bigger ones do not.'],
    [63, 'Carl follows the Lady Dominators up one of the belts on the left.']] },
  { id: 'vat', kind: 'mob', name: 'The vats', x: 60, y: -8.4, ch: 63, conf: 'b', why: [[63, 'The second room. The belts come in above the vats.']], notes: [
    [63, 'Each belt ends over a pot of molten metal. The next one starts about ninety metres further on, a little lower, and is running the wrong way.'],
    [63, 'Bruna and the bugbears take the doors without belts and go round on the floor.']] },
  { id: 'coil', kind: 'gate', name: 'The coil room', x: 72, y: -7, ch: 63, conf: 'b', why: [[63, 'The third room, for anyone who does not make the jump.']], notes: [
    [63, 'Hot metal is wound into huge coils in here. Carl jumps so as not to see it.']] },
  { id: 'dust', kind: 'sign', name: 'The white room', x: 72, y: 7, ch: 63, big: 1, conf: 'b', why: [[63, 'Up at the top of the second belt.']], notes: [
    [63, 'Heaps of white powder like giant anthills, and five ways out. In a few seconds everything is white and nobody can see.'],
    [63, 'It is cocaine, made for toddlers.'],
    [64, 'It knocks Prepotente\'s dragon out of the air.']] },
  { id: 'doll', kind: 'mob', name: 'Doll packing', x: 80.4, y: 14, ch: 64, big: 1, conf: 'b', why: [[64, 'After the white room.'], [65, 'On the third floor of the building.']], notes: [
    [64, 'Much too bright, stacked to the roof with crates, with one narrow way between them.'],
    [64, 'There is a big hole in the floor, and the truck floats over it before anyone sees.'],
    [64, 'The crates break open. The dolls inside are small elementals, and shields do not stop them.']] },
  { id: 'hole', kind: 'x', name: 'The sealed room', x: HOLE5[0], y: 1.4, ch: 64, conf: 'b', why: [[64, 'Straight under the hole, ten metres down.']], notes: [
    [64, 'The Lady Dominators\' car is lying here on its side, and dolls are taking it apart.'],
    [64, 'Donut jumps down and brings back only the half mantaur.']] },
  { id: 'melt', kind: 'boss', name: 'The river of metal', x: 94.4, y: 5, ch: 65, big: 1, f: 11, conf: 'b', why: [[65, 'Three stories high and full width, from the balcony outside doll packing.']], notes: [
    [62, 'The GPS promises bosses who live in the metal.'],
    [65, 'No floor at all. The tracks run along the ceiling and both side walls, crossing each other, and everything between them is spikes.'],
    [65, 'Slag elementals, neighborhood bosses, level 75, jump up out of the river and throw it. Kill one and it grows back.'],
    [65, 'Any cold metal knocks them off for a while.'],
    [65, 'Upside down, in the back of the truck, the two halves of Corcunda are put back together. That lets his old god Grull find him.']] },
  { id: 'crate', kind: 'mob', name: 'The room of screws', x: 108.4, y: -4, ch: 66, big: 1, conf: 'b', why: [[66, 'After the river of metal. The ceiling is higher, and there is a single way out.']], notes: [
    [66, 'Thousands of crates, and screws all over the floor. Everyone still alive is stuck at one door, two vehicles wide, with a wreck in it.'],
    [66, 'Grull walks through the wall behind them, ankle deep in the metal he lets in.'],
    [66, 'Dong Quixote rides out against him on Corcunda\'s back, with every screw in the room flying at his lance. Grull takes them both and goes.']] },
  { id: 'f5', kind: 'flag', name: 'Finish of heat 5', x: FIN5[0], y: FIN5[1], ch: 66, big: 1, f: 9, conf: 'b', why: [[66, 'One more room and you are out.']], notes: [
    [66, 'Fourth, and last of those still alive, with fifteen seconds to go.']] },
  { id: 'roof', kind: 'sign', name: 'Over the roof', x: 70, y: 18.4, ch: 67, conf: 'b', why: [[67, 'Up the front wall, along the top and down to the finish.']], notes: [
    [67, 'How Dwight won. He never went inside, and nobody else out of sixty teams thought of it.']] },
  // heats 6 and 7
  { id: 'a712', kind: 'ring', name: 'Apartment 712', x: 5, y: fl(7) + 3, ch: 73, big: 1, f: 11, conf: 'b', plan: 'a712', planCh: 74, why: [[73, 'Seventh floor. The race starts in an air duct over it.']], notes: [
    [73, 'The start line is inside the duct. Prepotente\'s heat is in another duct, and Florin\'s is squeezed into a sewer pipe one behind the other.'],
    [73, 'Nobody may finish without passing through seven rings, one to a floor. Six can be any ring on that floor, and one is chosen for you.'],
    [74, 'The home of Tran\'s parents, if his father had lived. His is the only photo with eyes.'],
    [74, 'Ring one is on the floor under the kitchen table.']] },
  { id: 'a614', kind: 'ring', name: 'Apartment 614', x: 5, y: fl(6) + 3, ch: 74, conf: 'b', why: [[74, 'Straight below 712, through a hole in the carpet.']], notes: [
    [74, 'They land on a big bed. There is a beach outside the window, six floors up.'],
    [74, 'Ring two is halfway up the bathroom wall, and there is a sheepdog between it and the bedroom.']] },
  { id: 'a5', kind: 'ring', name: 'Annabeth\'s apartment', x: 5, y: fl(5) + 3, ch: 75, conf: 'b', why: [[75, 'Straight below the bathroom of 614.']], notes: [
    [75, 'They fall into another bathroom, with a woman in it. The ring is the drain of the kitchen sink.'],
    [75, 'A false ring in the hallway would have frozen them for a minute. More fakes turn up lower down.']] },
  { id: 'a4', kind: 'ring', name: 'Archie Mu\'s home', x: 5, y: fl(4) + 3, ch: 75, conf: 'b', why: [[75, 'Below that, on the fourth floor.']], notes: [
    [75, 'His wife and son, if they had never split up. Ring four is under the boy\'s bed.'],
    [75, 'His mother notices her own eyes in the middle of it.']] },
  { id: 'a310', kind: 'ring', name: 'Apartment 310', x: 5, y: fl(3) + 3, ch: 75, big: 1, conf: 'b', plan: 'a310', why: [[75, 'Third floor, reached through the floor above.']], notes: [
    [75, 'Imani\'s family, if she had never moved away. She is here too, thin and tired, on the phone for an ambulance.'],
    [75, 'Ring five is on the barred window. The shells burst while the truck is climbing to it.'],
    [76, 'Carl waits for Elle and Imani, and they all drop out together.'],
    [76, 'Imani says it was good to see. The man on the floor is her uncle, and he would have died whether she left or not.']] },
  { id: 'a214', kind: 'ring', name: 'Apartment 214', x: 5, y: fl(2) + 3, ch: 76, conf: 'b', why: [[76, 'Straight below 310.']], notes: [
    [76, 'No apartment at all, but a dormitory in some children\'s home, with bunk beds as far as you can see. Carl grew up in places like it.'],
    [76, 'About ten rings, and all but one are traps. The real one is under a bed. Elle and Imani take it, but it is no use to Carl.']] },
  { id: 'a231', kind: 'ring', name: 'Apartment 231', x: 23.5, y: fl(2) + 3, ch: 73, conf: 'b', why: [[73, 'Second floor. This is the ring that was chosen for Carl.'], [76, 'Across the hall from 214 and some way down it.']], notes: [
    [73, 'Every crawler team has a different one.'],
    [76, 'Carl and Donut\'s own building. A neighbour lives here with Gravy Boat, the orange cat, asleep on his tree.'],
    [76, 'Ring six is in the laundry room, the only real one of three in a row.']] },
  { id: 'a130', kind: 'ring', name: 'Apartment 130', x: 23.5, y: fl(1) + 3, ch: 76, big: 1, conf: 'b', why: [[76, 'First floor.'], [77, 'They drop through the hallway above and land at its door.']], notes: [
    [76, 'Jurgen calls for help from here. Prepotente has got off their mount and will not get back on.'],
    [77, 'His mother, if she had left home. She is a concert pianist, in New York and alone.'],
    [77, 'The last ring is in the entrance hall. Carl drinks the splooge and goes in on foot to fetch him.']] },
  { id: 'a728', kind: 'room', name: 'Apartment 728', x: 23.5, y: fl(7) + 3, ch: 74, conf: 'b', why: [[74, 'Seventh floor.']], notes: [
    [74, 'Louis meets himself here, slimmer and with a diploma. It is what would have come of a kinder word at a funeral.']] },
  { id: 'a634', kind: 'room', name: 'Apartments 634 and 411', x: 23.5, y: fl(6) + 3, ch: 75, conf: 'b', also: [[23.5, fl(4) + 3]], why: [[75, 'Sixth and fourth floors.']], notes: [
    [75, 'A monkey lives in one and a turtle in the other. Shells as well.']] },
  { id: 'lift', kind: 'gate', name: 'The lift', x: LIFT, y: fl(6), ch: 73, conf: 'b', why: [[73, 'Out of order, stuck between the fifth floor and the sixth.']], notes: [
    [73, 'The shaft looks like the fastest way down, and so like a trap. Osvaldo is going to try it.'],
    [76, 'On the second floor its door has been blown open, and there are beetles inside.']] },
  { id: 'stair', kind: 'gate', name: 'The stairs', x: STAIR, y: fl(6) + 3, ch: 73, conf: 'w', why: [[73, 'One of the ways down that the GPS can see.']], notes: [
    [73, 'There are also the sewer pipes, and plenty of gaps inside the walls.'],
    [75, 'Somebody has blown a hole in the door, high up, and there is a line to get through.']] },
  { id: 'van', kind: 'x', name: 'The bugbears\' van', x: 13.4, y: G0 + 1, ch: 76, conf: 'b', why: [[76, 'Somewhere close to the finish.'], [77, 'In the hallway between 130 and the lobby.']], notes: [
    [76, 'Carl cannot tell whether he is ahead or last, and he wants to go back for a friend. He sets off the bomb in the beer.'],
    [77, 'They were only a little way short of the finish line. Osvaldo had not been ahead at all.']] },
  { id: 'f6', kind: 'flag', name: 'The lobby', x: -8, y: G0 + 2.4, ch: 77, big: 1, f: 11, conf: 'b', plan: 'lob', planCh: 80, why: [[73, 'The finish line is the lobby.']], notes: [
    [77, 'Second, behind a unicorn who slept through all of it.'],
    [80, 'The start of heat 7. Every heat has a metal awning round the edge of the room, and each one still has its own roundabout behind it.'],
    [80, 'Three teams to a heat and only the winners live. Chris is against Elle and Imani. Louis and Britney are against Florin and Lucia.'],
    [82, 'Dwight dies as the light changes.'],
    [83, 'Carl blows a hole through every ceiling up to the roof. Osvaldo is gone at once, and comes down again dead.'],
    [83, 'Donut flattens a car of crawlers who try to run for it.'],
    [87, 'Quiet when they come back. The giant Imani from 310 is sitting on the floor with her dog.']] },
  { id: 'exit', kind: 'down', name: 'The way out', x: SHAFT, y: ROOF + 1, ch: 83, big: 1, f: 11, conf: 'b', why: [[83, 'On the roof, right over the hole.']], notes: [
    [83, 'A bunch of portals to the next floor instead of a finish line.'],
    [83, 'Osvaldo hits it at full speed and bounces off: his mount is still alive, so he may not leave without her. Britney kills him while he is stunned.'],
    [87, 'Carl switches on the rockets and goes straight up.']] },
  // off the sheet
  { id: 'rest', kind: 'world', name: 'Everyone else\'s tracks', x: -64, y: -46, ch: 2, out: 1, big: 1, conf: 'g', why: [[2, 'There are far too many to draw, and the book never says where any of them are.']], notes: [
    [2, 'About 1,800 teams of crawlers, each in a race of its own against eight others.'],
    [22, 'Most of the bosses in heat 2 were only city bosses. Zhang, Li Na and Tran had a province boss as well.'],
    [33, 'In heat 4 the heats start to share. Prepotente and Louis have a water park.'],
    [47, 'Tran\'s pit stop is made of candy, and others are at a shopping mall with no end.'],
    [51, 'Li Na\'s race started with twenty-four teams and five got through.'],
    [62, 'Heat 5 also has an infected gravity well and a zoo with something wrong with it.'],
    [67, 'From now on there is only one track, and everyone is on it.']] },
  { id: 'pine', kind: 'world', name: 'The Pineapple Cabaret', x: 82, y: -44, ch: 23, out: 1, big: 1, f: 11, conf: 'w', why: [[23, 'Not on this floor.'], [38, 'A pocket world joined on to floor 17.']], notes: [
    [23, 'The war mages say they can smuggle people into it.'],
    [38, 'Two former crawlers, Herot and Menerva, built it in secret as a refuge for NPCs. Anyone inside it when a floor collapses counts as lost, but does not die.'],
    [38, 'It has been overrun, and the mages want fighters to clear it. No one who worships a god may go in.'],
    [55, 'Two ways to reach it. One is the wheel in the casino. The other is to be sucked up by a cleaner bot and sold in the shop, because Herot buys every one that is listed.'],
    [61, 'Li Na goes first, by robot.'],
    [67, 'A flower opens on her cactus. She is alive and it is safe to send more.'],
    [73, 'Another 227 follow, with Tran, Zhang and Bautista among them.'],
    [82, 'Pontiff has left the game through the casino, and he is not dead.'],
    [87, 'Chris, Britney, Louis and about twenty more have gone that way too.']] },
];

const STORY = [
  [1, 'Straight out of the exit interview and into a garage, with five minutes before a race nobody has explained. 5,501 crawlers are still in the dungeon. Donut becomes an Assassin of Sekhmet.', 'gar'],
  [2, 'They choose a machine over an animal, and the wheel gives them a chicken truck. Do not come in last is the only rule that matters.', 'gar'],
  [3, 'Off into the dark. Prepotente works out that killing more than one rival team means racing friends later on.', 's1'],
  [4, 'So when the bugbears\' van is burning in the mouth of the cave, they stop and put it out.', 'mouth'],
  [5, 'They tow it all the way. Seventh.', 'f1'],
  [6, 'Every surviving team gets an upgrade. Ten hours until the next race, and Donut will have to drive it.', 'gar'],
  [7, 'Mordecai is a floating reaper with one burning eye, and he frightens everybody with prophecies.', 'gar'],
  [9, 'Donut has claws that cut anything, on one paw only.', 'gar'],
  [10, 'Carl inherits a dead naga\'s entire house, as a heap in the living room.', 'gar'],
  [12, 'They meet the neighbours: hippies with beer, and three fox ninjas with a plan to kill the team from door 3.', 'lov'],
  [13, 'Dong\'s lost partner is on that team, and a quest starts at once.', 'dom'],
  [14, 'Into Hungry Eyes for the first time.', 'sq'],
  [15, 'The friends compare vehicles in the karaoke bar. Elle\'s only fan is under the table.', 'loll'],
  [17, 'Bucket Boy gets a driving lesson with ten minutes to go. Tran and Li Na are in the same heat.', 's2'],
  [18, 'Hail like houses, and one team is dead before the light has finished changing.', 'bel'],
  [20, 'Both roads are blocked by the same kind of kangaroo.', 'poc'],
  [21, 'Carl goes in dressed as one of its young. It works, and the other cars leave him lying there.', 'poc'],
  [22, 'Last over the line. Only the team that died saves them.', 'f2'],
  [23, 'The announcement for floor 11: it is a parade that ends in an arena. A gremlin passes Carl a note from Akuma.', 'gar'],
  [24, 'The other half of Corcunda will have to be found too, and the prize is that Carl may send two people of his choice to that arena.', 'dom'],
  [28, 'They are pulled out to be on the caprids\' show, at the bottom of the sea. Carl tells the galaxy that the dungeon\'s gods are getting loose.'],
  [29, 'Harbinger comes to shoot him, and the AI turns Harbinger inside out.'],
  [30, 'The third start, at the top of a very long hill. The driver is on something.', 's3'],
  [32, 'Skulls from the sides, the road and the sky. They win in mid-air, upside down, and two teams are dead behind them.', 'tem'],
  [33, 'A new team will fill the empty door, and it could be crawlers.', 'gar'],
  [35, 'Eris stops time in the street and tosses a coin for what happens to Carl.', 'eris'],
  [38, 'Akuma talks, once Elle has started breaking bits off him. There may be a way out for some of them.', 'cwu'],
  [39, 'To reach the other half of Corcunda somebody will have to sing.', 'loll'],
  [40, 'The new team is Osvaldo and Filipe.', 's4'],
  [43, 'Straight through the cannibals. The driver loses her soul and they gain a quest.', 'svil'],
  [44, 'Pit stop. Their three mercenaries are run over in the street.', 'over'],
  [45, 'Carl loses his temper in somebody else\'s garage.', 'pigs'],
  [47, 'His traps finish One Fine Pig. Everyone changes track.', 'pit'],
  [49, 'A headless toad drives them down the slides, and then a dead camel does.', 'tube'],
  [50, 'Over the ice, through Maurice, and first across the line with a rival splattered on the windshield.', 'f4'],
  [51, 'One of the children in Lucia\'s head turns out to belong to a man whose spell Carl has just used.', 'f4'],
  [53, 'Carl spends his key on a pig.', 'pigs'],
  [55, 'Li Na is poisoned, silent and killing everyone she races. Carl thinks of somewhere to send her.', 'loll'],
  [57, 'He sings, in a bar fight, on fire, and gets every note.', 'loll'],
  [58, 'The other half of Corcunda says yes, on condition that he gets to kick Dong Quixote.', 'guild'],
  [59, 'Too late to break into the garage. Splash Zone and two others have disappeared.', 'dom'],
  [61, 'Li Na leaves in a cleaner bot.', 'pine'],
  [62, 'Dong is dying of a curse, so the joining will have to happen during the race.', 's5'],
  [64, 'Donut fetches one half out of a wrecked car.', 'hole'],
  [65, 'The two halves are pressed together upside down over a river of steel.', 'melt'],
  [66, 'Dong Quixote and Corcunda charge a god, and that is the last of them. The quest is won.', 'crate'],
  [67, 'Dwight wins the heat by going over the roof. Li Na\'s cactus has flowered.', 'roof'],
  [69, 'A meeting in the pet stables, where gods cannot listen. Carl\'s plan for the next floor makes nearly everyone angry.', 'gar'],
  [72, 'The spy is caught at the farewell in the square, in front of hundreds of people.', 'sq'],
  [73, 'Li Na and 227 more are on their way to the Cabaret.', 'pine'],
  [73, 'The last track is an apartment building, and they are the size of a toy.', 'a712'],
  [75, 'Down through three families in a row. The beetles come out.', 'a310'],
  [76, 'Carl kills two friends so that he can go back for another.', 'van'],
  [77, 'They talk Prepotente down from his mother\'s piano and get to the lobby second.', 'a130'],
  [78, 'Fewer than a thousand crawlers left, and only one team in each heat may live through the next race.', 'gar'],
  [79, 'Most of them take the deal. Osvaldo will not.', 'out'],
  [80, 'The final heats go up, and friends have been put against friends.', 'f6'],
  [81, 'Scolopendra wakes and makes the first of nine attacks.', 'f6'],
  [82, 'Carl is a dachshund. The light changes, and in under a minute nearly all of it is over.', 'f6'],
  [83, 'Osvaldo is dead, and theirs is the only team left in the heat.', 'exit'],
  [84, 'They do not leave. They turn round and go back for the others.', 'hair'],
  [85, 'About thirty crawlers and one small dog walk into the casino.', 'hair'],
  [86, 'It is a trap, and the furniture is alive.', 'hair'],
  [87, 'Chris, Britney and Louis are gone, somewhere. Carl and Donut drive back into the lobby and go up through the roof.', 'exit'],
];

const RULES = [
  [1, 'You need a vehicle or a mount. Nobody may walk.'],
  [2, 'Seven races, called heats. About 1,800 teams of up to four crawlers, each starting against eight other teams.'],
  [2, 'The last team over the line dies. So does its garage gremlin.'],
  [2, 'No one may drive two heats in a row. Touching the wheel or the pedals counts as driving.'],
  [2, 'You may shoot at other vehicles but not steal them, and spells that move things do not work on vehicles.'],
  [2, 'First place picks three upgrades or one Golden one. The last team still alive gets whatever the audience votes for. Everyone gets a Golden one after heat 4.'],
  [3, 'Rivals are fixed. If a heat loses more than one team it is topped up from other heats, and that can mean other crawlers.'],
  [4, 'A team is out when its mount dies or its machine is wrecked for good. A broken one can be towed.'],
  [5, 'Heat 1, first to last: One Fine Pig, the Jugglers, the Lady Dominators, the Wild Hunt, Girth the Trouble, Team Sparkles, Carl and Donut, Team Free Love. Out: the Trauco Triplets.'],
  [6, 'Up to three mercenaries can ride along, and a mercenary can drive.'],
  [14, 'Some monsters here can be sent to an arena on floor 11 by an audience vote, or a person from outside is sent in their place.'],
  [20, 'Engineers are hidden on the tracks. Get one home and he joins your garage.'],
  [21, 'Heat 2, first to last: Team Sparkles, the Jugglers, Team Free Love, the Wild Hunt, the Lady Dominators, One Fine Pig, Carl and Donut. Out: Girth the Trouble.'],
  [32, 'Heat 3, first to last: Carl and Donut, Team Sparkles, the Lady Dominators, Team Free Love, One Fine Pig. Out: the Wild Hunt and the Jugglers.'],
  [40, 'From heat 4 on each vehicle has a bubble round it that keeps the air safe. Lose the vehicle and you lose the bubble, but you are still in if you can get over the line without it.'],
  [40, 'If your vehicle still runs, you cannot cross the line outside it or leave a member of the team behind.'],
  [40, 'The winner of a heat also gets a key to one beaten team\'s garage.'],
  [47, 'In heat 4 each team is dealt a track for the second half, and quests move with it.'],
  [51, 'Heat 4, first to last: Carl and Donut, the Lady Dominators, Team Flamengo, Team Free Love, Team Sparkles. Out: One Fine Pig.'],
  [51, 'From heat 5 on bubbles can be stolen. Touch another for more than five seconds and one of you may drive off with both.'],
  [66, 'Heat 5, first to last: Team Sparkles, Team Free Love, Team Flamengo, Carl and Donut. Out: the Lady Dominators.'],
  [67, 'Heats 6 and 7 share one track, down and then back, with two hours between them and no safe room until the last one starts.'],
  [77, 'Heat 6, first to last: Team Sparkles, Carl and Donut, Team Flamengo. Out: Team Free Love.'],
  [68, 'Heat 7 is three teams to a heat, and only the first one lives.'],
  [81, 'Scolopendra will attack nine times. The first can change anyone into something else. For crawlers it lasts until they leave the floor.'],
  [83, 'Heat 7: Carl and Donut are the only ones left. Out: Team Sparkles and Team Flamengo.'],
].sort((a, b) => a[0] - b[0]);

const CHECKS = [
  [2, 'sum', '5,501 crawlers in 1,800 teams is about three to a team, which fits teams of four with some gaps. Each heat has one of those teams in it, so there are about 1,800 races.'],
  [3, 'fits', 'Flat out the truck does about 112 km an hour. The 53 km would take 28 minutes, and Carl guesses about 25 with a little of it already behind him.'],
  [2, 'fits', 'The announcer says nearly 15,000 took a deal. 20,221 left floor 9 and 5,501 arrived, so 14,720 did.'],
  [13, 'odd', 'Chapter 12 ends as door 3 starts to open. The next page opens door 2, and the same women come out. It has to be 3: that is where they finished, and a few pages later their door is 3 again.'],
  [12, 'fits', 'Door 8 is on Carl\'s right as he walks out of 7, so the numbers go round anticlockwise. The path into town comes between 1 and the skull, which closes the ring.'],
  [18, 'fits', 'The start of heat 2 is two by two in finishing order. That puts 1, 3, 5 and 7 down the left and 2, 4, 6 and 8 down the right, and those turn out to be exactly the teams on each road.'],
  [30, 'fits', 'The line for heat 3 is in the exact order of the last result, with Carl at the end.'],
  [30, 'sum', 'If the road really drops at 30 degrees the whole way, the finish is 15 km lower than the start.'],
  [44, 'fits', 'Twenty-four garages at the pit stop. Four heats share it, and a heat has six teams by now.'],
  [44, 'odd', 'The GPS plans the river first and the southern village after it. On the day they go through the village and then come to the river. The map follows the drive.'],
  [49, 'odd', 'The camel who dies at the pit stop is a dromedary, with one hump. When Carl gets the body out it is called a Bactrian, with two.'],
  [53, 'fits', 'The street should have ten doors, and it does. Nine at the start, two teams lost in heat 3 and one new door to make up for it. Count the living and the beaten after any heat and it comes out right.'],
  [63, 'fits', 'The briefing warns of gaps up to a hundred metres. The jump between the belts is about ninety.'],
  [66, 'fits', 'Everything is on the clock: twenty minutes left in the doll room, ten in the river of metal, five in the room of screws, and over the line with fifteen seconds.'],
  [67, 'fits', 'Sixty teams went into the factory. Twelve heats of five is sixty.'],
  [73, 'sum', 'The race is given as 25 km for something their size. If a truck twenty feet long is now as long as a four-stud brick, that is about 130 metres of real floor.'],
  [79, 'fits', 'There are 989 crawlers left and 715 mean to go, which leaves the 274 that Carl counts.'],
  [80, 'fits', 'They are three times bigger for heat 7, so each is roughly as big as a computer mouse. Three toy bricks end to end come to that. A beetle that looked like a bear should now look like a wolf, and it does.'],
].sort((a, b) => a[0] - b[0]);

// [chapter, path, path...] The last path of the last entry is where Carl is.
const h = (f, a, b, n = 8) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n)), HOME = c => ours(c), OUTR = c => { const p = ours(c), q = [RB[0] + (p[0] - RB[0]) * .5, RB[1] + (p[1] - RB[1]) * .5]; return [p, q]; }, RC = [RB[0] + 2, 0], TOWNIN = [RC, GATE, ARCH, SQ];
const BUG = c => door('lov', 6.2).filter(d => d[0] <= c).pop().slice(1), DOMD = c => door('dom', 6.2).filter(d => d[0] <= c).pop().slice(1), PIGD = c => door('pig').filter(d => d[0] <= c).pop().slice(1);
const NEARL = [LOLLI[0] - 1, LOLLI[1] + 1.4], ROUTE = [
  [1, [H1(-.03)]], [2, [H1(-.03)]], [3, h(H1, -.03, M1, 3)], [5, h(H1, M1, 1)], [6, [H1(1), HOME(6)]],
  [12, [...OUTR(12), BUG(12)]], [14, [BUG(12), ...TOWNIN, STR.bars[0], MEAT]], [15, [MEAT, NEARL]], [17, [H2(0, .5)]], [19, h(L2, 0, .45)], [21, h(L2, .45, .51, 2)], [22, [...h(L2, .51, 1), HOME(22)]],
  [24, [HOME(22), DOMD(22)]], [25, [HOME(22)]], [30, [H3(0, -1.1)]], [31, h(s => H3(s, -1.1), 0, .3, 3)], [32, [...h(s => H3(s, -.7), .3, 1, 4), HOME(32)]], [33, [HOME(32)]],
  [35, [...OUTR(32), ...TOWNIN, STR.temple[0], ERIS]], [37, [ERIS, CWU]], [39, [CWU, STR.temple[0], STR.bars[0], NEARL]],
  [40, [S4]], [42, JROUTE.slice(0, 5)], [43, JROUTE.slice(4, 9)], [44, [...JROUTE.slice(8), [UP[0], 5], OURS4]], [45, [OURS4, [UP[0], .8], house4(8, 1)]], [47, [house4(8, 1), [UP[0], -.8], RUIN]],
  [48, [PS]], [49, [...TUBE, [-60, 1.2], [-58.8, WALLY + .4], [-56.6, WALLY + .6], LAZY[0]]], [50, [...LAZY, FIN4]], [51, [FIN4, [-28.5, -3.4]]], [52, [HOME(51)]], [53, [HOME(51), RB, PIGD(51)]],
  [54, [PIGD(51), ...TOWNIN, STR.bars[0], NEARL]], [58, [NEARL, [LOLLI[0] + 3.4, LOLLI[1] - 2.2]]], [59, [NEARL, STR.bars[0], SQ, ARCH, GATE, RC, DOMD(51)]], [60, [HOME(51)]],
  [62, [S5]], [63, [S5, [44, F0 + .7], [51, F0 + 1], [56, 1.4], [60, 1.4], [65.4, .8], [67.4, 2.8], [72, 2.8]]], [64, [[72, 2.8], [76.6, 3.4], [77.4, 9.7], [80.2, 9.7]]], [65, [[80.2, 9.7], [84.4, 9.7], [87, 12], [87, 17.4], [100, 17.4]]], [66, [[100, 17.4], [103.6, 17], [109, 3], [112.4, F0 + .8], FIN5]], [67, [HOME(66)]],
  [71, [...OUTR(66), ...TOWNIN]], [73, [[8, fl(8) - .7]]], [74, [[8, fl(8) - .7], [5.6, fl(7) + .8], [5.6, fl(6) + .8], [9.4, fl(6) + 3]]], [75, [[9.4, fl(6) + 3], [9.4, fl(5) + .8], [4, fl(5) + 3], [4, fl(4) + .8], [6.8, fl(4) + 1.6], [6.8, fl(3) + .8], [1, fl(3) + 4.4]]],
  [76, [[1, fl(3) + 4.4], [6.4, fl(3) + .8], [6.4, fl(2) + .8], [15, fl(2) + .8], [23, fl(2) + .8]]], [77, [[23, fl(2) + .8], [16.6, fl(2) + .8], [16.6, fl(1) + .8], [21, fl(1) + .8], [13, fl(1) + .7], FIN6]], [78, [HOME(77)]],
  [79, [...OUTR(77), ...TOWNIN, STR.bars[0], [HAIR[0], HAIR[1] + 1.6]]], [80, [GRID7]], [84, [GRID7, ...OUTR(77).reverse(), ...TOWNIN, STR.bars[0], [HAIR[0], HAIR[1] + 1.6]]], [85, [[HAIR[0], HAIR[1] + 1.6], HAIR]], [87, [[HAIR[0], HAIR[1] + 1.6], STR.bars[0], SQ, ARCH, GATE, RC, HOME(77)]], [87, [GRID7, [SHAFT, G0 + 1.4], [SHAFT, ROOF + 1]]],
];

const chk = (x, y, w, h, n = 10) => { let d = ''; for (let j = 0; j * n < h; j++) for (let i = 0; i * n < w; i++) if ((i + j) % 2) d += `M${x + i * n} ${y + j * n}h${Math.min(n, w - i * n)}v${Math.min(n, h - j * n)}h${-Math.min(n, w - i * n)}z`; return `<path class="chk10" d="${d}"/>`; };
const seat = (x, y, w, h, t) => box(x, y, w, h, 'f') + txt(x + w / 2, y + h / 2 + 4, t);
const PLANS = {
  gar: { w: 340, h: 214, get cap() { return CH < 7 ? 'From above. The tiles, the big door, the chains and the corner the gremlins start in are from the book. The rest is a guess.' : 'From above. The door to the safe room is in here somewhere. Where it stands is a guess.'; }, svg: () => {
    let s = box(30, 26, 280, 160, 'room') + chk(34, 30, 272, 152) + '<rect class="door" x="96" y="20" width="148" height="9"/>' + '<path class="dash" d="M60 30V182M280 30V182M30 70H310M30 140H310"/>';
    s += CH < 2 ? '' : box(132, 46, 76, 116, 'truck10') + box(138, 50, 64, 24, 'cab10') + '<path class="gun10" d="M170 44V104"/><circle class="gun10b" cx="170" cy="92" r="9"/>' + txt(170, 126, 'chicken truck') + txt(170, 140, 'twenty feet');
    s += '<circle class="gt" cx="54" cy="164" r="5"/><circle class="gt" cx="68" cy="172" r="5"/>' + txt(76, 164, CH < 2 ? 'two gremlins' : 'Hedy', 'start');
    if (CH >= 7) s += '<rect class="door" x="306" y="92" width="8" height="28"/>' + txt(300, 110, 'safe room', 'end');
    return s + txt(170, 14, 'roll-up door') + txt(170, 206, 'corrugated metal walls'); } },
  grid: { w: 340, h: 268, cap: 'From above. Which team stands on which spot is from the book, and it fits the two roads.', svg: () => {
    const t = ['One Fine Pig', 'The Jugglers', 'Dominators', 'The Wild Hunt', 'Girth', 'Sparkles', 'Carl', 'Team Free Love']; let s = '<path class="road10p" d="M106 246V60Q106 34 74 6M234 246V60Q234 34 266 6"/>' + box(40, 62, 260, 186, 'awn10');
    t.forEach((n, i) => { const x = i % 2 ? 180 : 52, y = 70 + (i >> 1) * 44; s += `<rect class="${i === 6 ? 'us10' : i === 4 ? 'dead10' : 'f'}" x="${x}" y="${y}" width="108" height="34" rx="3"/>` + txt(x + 54, y + 21, (i + 1) + ' ' + n); });
    return s + '<path class="ditch10" d="M22 66V246"/>' + txt(18, 262, 'ditch', 'start') + txt(170, 262, 'awning, for a minute') + txt(62, 26, 'left road', 'end') + txt(278, 26, 'right road', 'start'); } },
  val: { w: 340, h: 196, cap: 'From above. The two hilltops, the two dips and the hundred metres between the monsters are from the book.', svg: () => {
    let s = '<path class="hill10p" d="M20 24Q90 0 160 26Q92 52 20 24zM184 24Q254 0 326 26Q258 52 184 24zM34 24Q90 8 146 25M198 24Q254 8 312 25"/><path class="road10p" d="M90 4V194M254 4V194"/>';
    s += '<circle class="boss10" cx="90" cy="106" r="17"/><circle class="boss10" cx="254" cy="106" r="17"/><path class="dash" d="M110 106H234"/>' + txt(172, 100, 'about 100 m') + txt(90, 140, 'Prison Pocket') + txt(254, 140, 'Party Foul');
    s += '<rect class="us10" x="82" y="28" width="16" height="22" rx="2"/>' + txt(90, 62, 'Carl') + ['pig', 'dom'].map((_, i) => `<rect class="f" x="${50 + i * 64}" y="22" width="14" height="20" rx="2"/>`).join('') + [214, 236, 262, 284].map(x => `<rect class="f" x="${x}" y="22" width="13" height="19" rx="2"/>`).join('');
    return s + txt(20, 14, 'hill', 'start') + txt(326, 14, 'hill', 'end') + txt(254, 62, 'the other four') + txt(172, 178, 'nobody gets past until they are dead'); } },
  ramp: { w: 340, h: 206, get cap() { return 'From the side. The slope, the length and the skull at the bottom are from the book.' + (CH >= 32 ? ' Where each thing happened is a guess.' : ''); }, svg: () => {
    const p = s => [24 + s * 270, 26 + s * 140]; let q = '<path class="grass10p" d="M0 26H24L294 166H340V206H0z"/><path class="road10p" d="M0 26H24L294 166H340"/>' + `<path class="skull10" d="M284 166Q280 132 306 128Q330 132 330 166z"/>`;
    const tag = (s, t, dy = -12, a = 'start') => `<path class="tick10" d="M${p(s).map(v => v.toFixed(1)).join(' ')}v${dy + 4}"/>` + txt(p(s)[0] + (a === 'start' ? 4 : 0), p(s)[1] + dy, t, a);
    q += txt(34, 18, 'start', 'start') + txt(306, 122, CH < 32 ? 'dome' : 'skull') + txt(80, 122, '30 km') + txt(80, 136, 'about 30 degrees');
    if (CH >= 31) q += tag(.12, 'shields drop', -14) + tag(.26, 'wall of fire', -14); if (CH >= 32) q += tag(.52, 'third wave', -14) + `<path class="pasta10" d="M${p(.68).join(' ')}L${p(.95).join(' ')}"/>` + txt(p(.72)[0] + 6, p(.72)[1] - 14, 'pasta', 'start');
    return q + txt(300, 194, 'garages, just past the line', 'end'); } },
  cwu: { w: 340, h: 236, cap: 'From above. The jukebox, the corridor with a corner in it, the counter and the door behind the poster are from the book. Sizes are a guess.', svg: () => {
    let s = box(12, 118, 196, 106, 'room') + box(24, 126, 130, 14, 'f') + [0, 1, 2].map(i => box(28 + i * 44, 186, 30, 24, 'f')).join('') + '<rect class="door" x="86" y="220" width="30" height="8"/><rect class="juke10" x="196" y="150" width="16" height="22" rx="3"/>';
    s += box(212, 152, 56, 18, 'hall') + box(250, 98, 18, 72, 'hall') + box(168, 34, 100, 64, 'room') + box(178, 62, 66, 12, 'f') + '<path class="x10" d="M206 64l10 8m0 -8l-10 8"/><rect class="door x" x="188" y="30" width="26" height="8"/>' + box(168, 4, 70, 28, 'dark');
    return s + txt(92, 164, 'the diner') + txt(88, 137, 'counter') + txt(190, 186, 'jukebox') + txt(276, 140, 'corridor', 'start') + txt(222, 54, 'upgrades') + txt(204, 21, 'Akuma') + txt(160, 38, 'yak poster', 'end') + txt(230, 90, 'dead imp') + txt(101, 214, ''); } },
  loll: { w: 340, h: 214, get cap() { return CH < 57 ? 'From above. The stage, the bar and the crowded table at the very back are from the book. The arrangement is a guess.' : 'From above. The guild door is in the side wall, the one that did not burn. The arrangement is a guess.'; }, svg: () => {
    let s = box(14, 14, 312, 186, 'room') + box(22, 58, 54, 96, 'stage10') + box(82, 22, 30, 24, 'f') + box(120, 22, 150, 14, 'f') + '<rect class="door" x="150" y="196" width="36" height="8"/>';
    s += [[122, 84], [176, 74], [130, 146], [188, 134], [232, 92]].map(([x, y]) => `<circle class="tab10" cx="${x}" cy="${y}" r="10"/>`).join('') + '<ellipse class="tab10 us10" cx="290" cy="158" rx="22" ry="16"/>';
    if (CH >= 57) s += '<path class="fire10" d="M22 58q8 -14 14 0q8 -20 14 0q8 -12 14 0q6 -10 12 0"/><rect class="port10" x="322" y="70" width="8" height="30"/>' + txt(316, 88, 'guild', 'end');
    return s + txt(49, 110, 'stage') + txt(97, 38, 'DJ') + txt(195, 33, 'bar') + txt(290, 132, 'Carl\'s friends') + txt(168, 184, 'way in'); } },
  thea: { w: 340, h: 210, cap: 'From above. The aisle, the seats, the stairs at the side of the stage and the bed behind it are from the book.', svg: () => {
    let s = box(20, 10, 300, 190, 'room') + box(60, 42, 220, 40, 'stage10') + box(60, 14, 220, 24, 'dark'); let d = ''; for (let r = 0; r < 7; r++) for (let c = 0; c < 22; c++) if (c !== 10 && c !== 11) d += `M${44 + c * 11.6} ${100 + r * 12}h8v7h-8z`;
    return s + `<path class="seat10" d="${d}"/><circle class="lamp10" cx="170" cy="62" r="15"/><path class="stair" d="M284 48h16M284 56h16M284 64h16M284 72h16"/><rect class="door" x="154" y="196" width="32" height="8"/>` + txt(170, 66, 'Porky') + txt(170, 30, 'mattress and a lamp') + txt(94, 66, 'stage') + txt(170, 148, 'aisle'); } },
  ups: { w: 340, h: 258, cap: 'From above. The arch, the number of houses, who is next to whom and the doorway at the end are from the book. Carl is one door further in than Elle and Imani, and nobody says how far that is.', svg: () => {
    let s = '<rect class="road10f" x="138" y="0" width="64" height="222"/><path class="arch10" d="M130 14H210"/>'; const nm = { l0: 'Sparkles', l2: 'bugbears', r2: 'Elle & Imani', r3: 'Carl', r8: 'One Fine Pig', r9: 'camels' };
    for (let i = 0; i < 12; i++) for (const k of ['l', 'r']) { const x = k === 'l' ? 104 : 208, y = 24 + i * 16.2, n = nm[k + i]; s += `<rect class="${k + i === 'r3' ? 'us10' : n ? 'f' : 'house10'}" x="${x}" y="${y}" width="28" height="13" rx="2"/>` + (n ? txt(k === 'l' ? 98 : 242, y + 10, n, k === 'l' ? 'end' : 'start') : ''); }
    s += '<path class="x10" d="M176 70l12 12m0 -12l-12 12"/>' + box(120, 226, 100, 28, 'dark') + '<rect class="door" x="154" y="220" width="32" height="8"/>';
    return s + txt(170, 10, 'jungle') + txt(170, 244, 'the old town') + txt(18, 130, 'cliffs', 'start') + txt(322, 212, 'tubes', 'end'); } },
  a712: { w: 340, h: 216, cap: 'From above. The rooms run into one another, and what is in them is from the book. The arrangement is a guess.', svg: () => {
    let s = box(14, 12, 312, 190, 'room') + box(204, 12, 122, 100, 'hall') + box(212, 18, 108, 16, 'f') + '<circle class="pot10" cx="250" cy="26" r="7"/>' + box(228, 62, 60, 34, 'f') + '<circle class="ring10p" cx="258" cy="79" r="11"/>';
    s += box(30, 132, 96, 36, 'warm') + box(30, 16, 70, 10, 'f') + box(150, 152, 50, 16, 'f') + '<rect class="door" x="284" y="198" width="28" height="8"/><path class="dash" d="M170 24L176 118L246 86"/><circle class="us10" cx="170" cy="22" r="6"/>';
    return s + txt(78, 154, 'couch, asleep') + txt(30, 42, 'television, very loud', 'start') + txt(175, 146, 'photos') + txt(302, 30, 'stove') + txt(258, 110, 'ring under the table') + txt(158, 24, 'duct', 'end') + txt(298, 192, 'front door') + txt(40, 86, 'crosses on every wall', 'start'); } },
  a310: { w: 340, h: 200, cap: 'From above. The counter, the couch, the man on the floor and the window are from the book. The arrangement is a guess.', svg: () => {
    let s = box(14, 14, 312, 172, 'room') + box(22, 22, 90, 18, 'f') + box(196, 40, 96, 26, 'warm') + '<rect class="glass" x="222" y="10" width="46" height="8"/><circle class="ring10p" cx="245" cy="14" r="9"/>' + '<ellipse class="man10" cx="196" cy="118" rx="40" ry="14"/>' + box(258, 118, 68, 68, 'hall') + '<rect class="door" x="254" y="138" width="8" height="22"/>';
    s += [[128, 84], [152, 72], [178, 88], [226, 92], [138, 140], [170, 150]].map(([x, y]) => `<circle class="shell10" cx="${x}" cy="${y}" r="7"/>`).join('') + '<path class="dash" d="M70 38L108 120L196 104L245 66V24"/>';
    if (CH >= 76) s += '<circle class="hole10p" cx="150" cy="118" r="10"/>' + txt(140, 122, 'out', 'end');
    return s + txt(67, 35, 'counter') + txt(244, 57, 'couch') + txt(272, 34, 'ring five', 'start') + txt(196, 122, 'uncle') + txt(292, 166, 'bedroom') + txt(60, 174, 'eight people'); } },
  lob: { w: 340, h: 250, get cap() { return 'From above. What is in the room and that Carl faces the mailboxes are from the book, and so is the row across from him. Only some of the awnings are drawn.' + (CH >= 83 ? ' The hole is in the ceiling.' : ''); }, svg: () => {
    let s = box(14, 12, 312, 220, 'room') + box(110, 8, 120, 9, 'mail10'); const aw = (x, y, w, h, c) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`; let i;
    for (i = 0; i < 9; i++) s += aw(48 + i * 30, 206, 24, 22, i === 5 ? 'us10' : 'awn10') + aw(48 + i * 30, 20, 24, 22, i > 2 && i < 6 ? 'f' : 'awn10'); for (i = 0; i < 5; i++) s += aw(300, 48 + i * 30, 22, 24, 'awn10') + aw(40, 48 + i * 30, 20, 24, 'awn10');
    s += '<rect class="door" x="10" y="184" width="8" height="26"/><rect class="door x" x="322" y="52" width="8" height="18"/><rect class="door x" x="322" y="120" width="8" height="18"/>' + (CH >= 83 ? '<circle class="hole10p" cx="176" cy="122" r="34"/>' + txt(176, 126, 'open to the roof') : '');
    if (CH >= 82) s += '<path class="x10" d="M205 192l10 10m0 -10l-10 10"/>'; if (CH >= 83) s += '<path class="x10" d="M150 160l10 10m0 -10l-10 10"/>' + txt(166, 176, 'Osvaldo', 'start');
    return s + txt(236, 10, 'mailboxes', 'start') + txt(150, 56, 'three NPC teams') + txt(150, 68, 'then Elle and Chris') + txt(150, 80, 'then Louis and Florin') + txt(232, 200, 'Carl', 'start') + txt(24, 246, 'street door', 'start') + txt(296, 64, 'lift', 'end') + txt(296, 132, 'stairs', 'end'); } },
  desp: { w: 340, h: 262, get cap() { return CH < 86 ? 'From above. The band in the corner, the small dance floor, the door to the casino and what is in it are from the book. The arrangement is a guess.' : 'From above. The striped things were mimics.'; }, svg: () => {
    const m = CH >= 86 ? 'mim10' : 'f'; let s = box(12, 138, 220, 112, 'room') + box(12, 10, 316, 112, 'room') + box(232, 160, 94, 60, 'dark') + '<rect class="door" x="106" y="246" width="32" height="8"/><rect class="door" x="150" y="118" width="32" height="24"/><rect class="door x" x="228" y="178" width="8" height="22"/>';
    s += box(20, 146, 52, 34, 'stage10') + '<ellipse class="tab10" cx="126" cy="196" rx="28" ry="20"/>' + [[88, 160], [188, 160], [196, 200], [70, 224], [190, 232]].map(([x, y]) => `<circle class="tab10" cx="${x}" cy="${y}" r="7"/>`).join('');
    s += '<rect class="mur10" x="60" y="10" width="190" height="6"/>' + [24, 46, 68, 90, 112].map(x => `<rect class="${m}" x="${x}" y="24" width="14" height="12" rx="2"/>`).join('') + `<rect class="${m}" x="40" y="66" width="52" height="24" rx="3"/><rect class="${m}" x="252" y="30" width="60" height="10" rx="2"/><circle class="wheel10" cx="180" cy="62" r="18"/><path class="wheel10b" d="M180 62L174 45M180 62L186 45"/>` + '<path class="stair" d="M282 70h28M282 78h28M282 86h28M282 94h28"/>';
    return s + txt(46, 167, 'band') + txt(126, 200, 'dancing') + txt(280, 194, 'Hamed\'s office') + txt(122, 242, 'from the Hairpin') + txt(66, 82, 'roulette') + txt(180, 96, 'the wheel') + txt(282, 54, 'slots') + txt(296, 110, 'stairs down') + txt(155, 30, 'mural', 'start') + txt(66, 50, 'chairs') + (CH >= 85 ? '<path class="port10" d="M170 104h20v8h-20z"/>' : ''); } },
};

// Drawing that never changes, worked out once
const SCENE = (() => {
  const q = rnd(4711), S = {}, dots = (n, f, r0, r1) => { let d = ''; for (let i = 0; i < n; i++) { const p = f(); if (p) d += disc(p[0], p[1], r0 + q() * (r1 - r0)); } return d; };
  const inBlob = (poly0, n, f) => { const xs = poly0.map(p => p[0]), ys = poly0.map(p => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), e = Math.max(...ys); let d = '', k = 0; while (k < n) { const x = a + q() * (b - a), y = c + q() * (e - c); let ins = false; for (let i = 0, j = poly0.length - 1; i < poly0.length; j = i++) if ((poly0[i][1] > y) !== (poly0[j][1] > y) && x < (poly0[j][0] - poly0[i][0]) * (y - poly0[i][1]) / (poly0[j][1] - poly0[i][1]) + poly0[i][0]) ins = !ins; k++; if (ins) d += f(x, y); } return d; };
  // heat 1
  S.stars = dots(60, () => H1(-.04 + q() * .1, (q() - .5) * 10), .04, .1) + dots(26, () => H1(.945 + q() * .05, (q() - .5) * 10), .04, .1);
  S.dead = Array.from({ length: 16 }, () => { const [x, y] = H1(-.03 + q() * .09, (q() < .5 ? -1 : 1) * (1.6 + q() * 3)); return `M${P2(x, y)}l0 -8m0 3l-3 -4m3 6l3 -5`; }).join('');
  S.cave = poly(strip(H1, M1, X1, 5.1, 21), true); S.pool = poly(strip(H1, M1 + .012, X1 - .01, 3.1, 22), true);
  S.teeth = Array.from({ length: 70 }, (_, i) => { const s = M1 + .02 + (X1 - M1 - .04) * i / 70, k = i % 2 ? 1 : -1, a = H1(s, k * (4.7 - q() * .3)), b = H1(s + .006, k * (3.6 - q() * .5)), c = H1(s + .012, k * 4.7); return poly([a, b, c]); }).join('');
  S.fan = Array.from({ length: 30 }, (_, i) => { const a = i * 12 + q() * 5; return poly([at(a, 1 + q(), [H1(1)[0], H1(1)[1]]), at(a + (q() - .5) * 8, 5 + q() * 2, [H1(1)[0], H1(1)[1]])]); }).join('');
  // heat 2
  S.hill = Array.from({ length: 58 }, () => { const [x, y] = H2(.02 + q() * .95, (q() - .5) * 9.6), w = 6 + q() * 12; return `M${P2(x, y)}q${w / 2} ${-w * .7} ${w} 0`; }).join('');
  S.hail = dots(120, () => { const s = .01 + q() ** .8 * .95; return H2(s, (q() - .5) * 10); }, .05, .34);
  // heat 3
  S.grass = Array.from({ length: 240 }, () => { const [x, y] = H3(-.03 + q() * 1.02, (q() < .5 ? -1 : 1) * (1.9 + q() * 4)); return `M${P2(x, y)}l1.5 -4l1.5 4`; }).join('');
  S.skull = dots(210, () => H3(q() ** .9 * .97, (q() - .5) * 3), .08, .2);
  // heat 4
  const jb = blob(-91, 38.5, 30.5, 28.6, 14), sb = blob(-92, -30.6, 19, 16.4, 16), db = blob(-113.4, -1.6, 9.8, 10.4, 17);
  S.tree = inBlob(jb, 900, (x, y) => { const r = .5 + q() * .6; return disc(x, y, r); });
  S.ways = Array.from({ length: 26 }, (_, i) => { const k = (i - 12.5) / 12.5, w = 26 * k; return curve([FORK, [FORK[0] + w * .35, 57], [FORK[0] + w * (.7 + q() * .3) + (q() - .5) * 4, 47 + (q() - .5) * 5], [FORK[0] + w * (.7 + q() * .35) + (q() - .5) * 6, 35 + (q() - .5) * 6], [FORK[0] + w * (.5 + q() * .3) + (q() - .5) * 5, 24 + (q() - .5) * 3], [FORK[0] + w * .22, 14], PIT]); }).join('');
  S.slum = inBlob(sb, 520, (x, y) => bx(Math.round(x * .8) / .8, Math.round(y) + .06, Math.round(x * .8) / .8 + .5 + q() * .5, Math.round(y) + .8));
  S.cliffs = Array.from({ length: 9 }, (_, i) => { const y = -9.6 + i * 2; return curve([[-121 + q() * 2, y], [-117, y + q() * 1.4], [-112.6, y - q()], [-107 - q() * 2, y + q()]]); }).join('');
  S.dune = 'M' + P2(-119, 7) + 'L' + [[-114, 5.6], [-112, 1], [-114.4, -4], [-110, -9.6]].map(p => P2(...p)).join('L');
  S.ruin = Array.from({ length: 34 }, () => { const x = RUIN[0] + (q() - .5) * 11, y = RUIN[1] + 1.6 - q() * 3.6; return bx(x, y, x + .5 + q() * .5, y + .4 + q() * .5); }).join('');
  // the slides: open ones run to the park, covered ones end in Satan
  S.tubes = Array.from({ length: 9 }, (_, i) => { const y = 1 + (i - 3) * 1.15; return curve([[-79.6, .8 + i * .16], [-76 + q(), y + 1.4], [-71 + q() * 2, y + (q() - .5) * 5 + 1], [-65, y + 4 + q() * 3], [-57, 15 + q() * 5], [-48, 17.8 + q() * 3], [SATAN[0] - 4 + q() * 4, SATAN[1] + (q() - .5) * 4]]); });
  S.spikes = Array.from({ length: 34 }, (_, i) => { const a = 10 + i * 5.2; return poly([at(a - 90, 4.2, [SATAN[0], SATAN[1] - 1]), at(a - 90, 5.6 + q() * .5, [SATAN[0], SATAN[1] - 1])]); }).join('');
  S.gin = dots(60, () => { const i = q() * 5 | 0, t = q(), a = LAZY[i], b = LAZY[i + 1] || a; return [a[0] + (b[0] - a[0]) * t + (q() - .5) * .8, a[1] + (b[1] - a[1]) * t + (q() - .5) * .8]; }, .13, .2);
  // heat 5
  S.balls = [42.4, 45.6, 48.4, 51].map(x => { let d = ''; for (let r = 0; r < 9; r++) for (let c = 0; c < 9 - r; c++) d += disc(x + (c - (8 - r) / 2) * .31, F0 + .3 + r * 1.62, .17); return d; }).join('');
  S.dust = [68.6, 70.8, 73.6, 75.6].map(x => `M${P2(x - 1.1, 2.1)}Q${P2(x, 8)} ${P2(x + 1.1, 2.1)}z`).join('');
  S.boxes = []; for (const [x0, y0, x1, n, h] of [[77.5, 9.1, 80, 3, 5], [83, 9.1, 85.6, 3, 5], [103.6, F0 + .1, 108, 4, 9], [110, F0 + .1, 113.6, 3, 6]]) for (let c = 0; c < n; c++) for (let r = 0; r < h - (c * 2) % 3; r++) S.boxes.push([x0 + (x1 - x0) * c / n, y0 + r * 1.3, x0 + (x1 - x0) * c / n + (x1 - x0) / n - .12, y0 + r * 1.3 + 1.18]);
  S.boxes = S.boxes.map(b => bx(...b)).join('');
  S.wave = y => { let d = `M${P2(86, y)}`; for (let i = 0; i < 17; i++) d += 'q5 -4 10 0'; return d + `V${(-F0 * UU).toFixed(1)}H${86 * UU}z`; };
  S.spk = Array.from({ length: 33 }, (_, i) => poly([[86.4 + i * .5, 18], [86.65 + i * .5, 17.5], [86.9 + i * .5, 18]])).join('');
  S.bugs = dots(120, () => { const f = [5, 3, 3, 2, 4, 1][q() * 6 | 0]; return [BL[0] + 2 + q() * (BL[1] - BL[0] - 4), fl(f) + .4 + q() * 7]; }, .1, .2);
  // town
  S.wood = Array.from({ length: 74 }, (_, i) => { const p = at(i * 360 / 74 + q() * 4, 9.9 + q() * .9, RB); return Math.abs(p[1]) < 1 && p[0] > RB[0] ? '' : disc(p[0], p[1], .5 + q() * .3); }).join('');
  S.shop = Object.entries(STR).map(([k, [a, b]]) => { const t = track(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = l / 1.9 | 0; return [1, -1].map(m => Array.from({ length: n }, (_, i) => { const s = (i + .12) / n, e = (i + .88) / n, w = .9 + q() * .5; return poly([t(s, m * 1), t(e, m * 1), t(e, m * (1 + w)), t(s, m * (1 + w))], true); })).flat(); });
  S.lane = [[7, 4.6, 6, 15.4], [1.8, 6, -.2, 12], [3.6, -4.6, 2.4, -14], [10.6, 2.4, 29, 5.6], [10, -4.8, 26.4, -13.6]].map(([a, b, c, d]) => poly([[a, b], [c, d]])).join('');
  return S; })();

const MAP = {
  key: 'floor10-ch', max: 87, U: UU, focus: 6, minor: .6, hoodMin: .3, hoodStep: 12, cap: 80, min: 2, tiny: .55, hoodHead: 'Tracks and areas', note: 'Each track has its own scale. Drag, scroll or pinch, and tap anything.', source: 'Paraphrased from A Parade of Horribles, book 8. An unofficial fan project.',
  views: [{ id: 'all', label: 'All', ch: 17, get box() { return CH < 23 ? [-66, -46, 74, 90] : CH < 40 ? [-66, -48, 98, 97] : CH < 59 ? [-124, -50, 98, 97] : CH < 73 ? [-124, -50, 123, 97] : [-124, -92, 123, 97]; } }, { id: 'town', label: 'Town', ch: 12, box: [-27, -16, 32, 17] }, { id: 'h1', label: 'Heat 1', ch: 1, box: [-68, 12, -6, 86] }, { id: 'h2', label: 'Heat 2', ch: 17, box: [12, 14, 74, 90] }, { id: 'h3', label: 'Heat 3', ch: 30, box: [-10, 14, 18, 99] }, { id: 'h4', label: 'Heat 4', ch: 40, box: [-124, -48, -30, 70] }, { id: 'h5', label: 'Heat 5', ch: 59, box: [33, -16, 124, 34] }, { id: 'h67', label: 'Heats 6, 7', ch: 73, box: [-26, -92, 34, -26] },
    // no button for these: they only frame the chapters that need them
    { id: 'go', label: '', ch: 999, box: [-67, 73, -53, 89] }, { id: 'jun', label: '', ch: 999, box: [-123, 6, -60, 70] }, { id: 'upa', label: '', ch: 999, box: [-106, -13, -78, 11] }, { id: 'par', label: '', ch: 999, box: [-83, -17, -31, 25] }, { id: 'near', label: '', ch: 999, box: [-32, -18, 4, 24] }],
  region: CH => CH < 3 ? 'go' : CH < 6 ? 'h1' : CH < 12 ? 'near' : CH < 17 ? 'town' : CH < 23 ? 'h2' : CH < 30 ? 'town' : CH < 33 ? 'h3' : CH < 40 ? 'town' : CH < 44 ? 'jun' : CH < 48 ? 'upa' : CH < 52 ? 'par' : CH < 62 ? 'town' : CH < 67 ? 'h5' : CH < 73 ? 'town' : CH < 78 ? 'h67' : CH < 80 ? 'town' : CH < 84 ? 'h67' : CH < 87 ? 'town' : 'h67',
  early: () => null,
  hoodKind: o => ({ ring: 'Home between races', vill: 'The town', upa: 'Pit stop', slum: 'Another track', cliff: 'Another track' })[o.id] || 'Track',
  legend: CH => 'The book never puts the races on one map, so this sheet is arranged like a race program: the garages and the town in the middle, and a panel for each track around them. Every panel has its own scale, and where a panel sits means nothing.' + (CH >= 12 ? ' The doors on the roundabout change with every result.' : '') + (CH >= 44 ? ' In the panels round Upano, up is north. That is the only place the book gives a compass direction.' : '') + (CH >= 59 ? ' The factory is drawn from the side.' : '') + (CH >= 73 ? ' So is the building.' : '') + ' The dashed line is Carl. Trees, hail, stalls and side roads are only texture.',
  labels: CH => [...(CH >= 12 ? doorsAt(CH).all.filter(t => CH < 84 && !['us', 'pig', CH < 66 ? 'dom' : ''].includes(t.k)).map(t => [...at(t.deg, 12.6, RB), TEAM[t.k], 0, 1.15]) : []), ...(CH >= 14 ? [[13.6, 4.4, 'temples and shops', 0, 1.6], [9.8, -5.6, 'shops', 0, 1.6], [14.8, -4.3, 'bars', 0, 1.6]] : []),
    ...(CH >= 3 ? [[...H1(.5, 0), CH >= 5 ? 'the caves' : '53 km', 0, .9]] : []), ...(CH >= 18 ? [[...L2(.25), 'left road', 0, .9], [...R2(.25), 'right road', 0, .9]] : []), ...(CH >= 41 ? [[-78, 33, 'forty other ways through', 0, .9]] : []), ...(CH >= 44 ? [[-92, 2.4, 'garages', 0, 2.4]] : []),
    ...(CH >= 49 ? [[-60, WALLY - .7, 'outer wall', 0, 1.2]] : []), ...(CH >= 59 ? [[45.5, 11.2, 'neon sign', 0, 1]] : []), ...(CH >= 73 ? [7, 6, 5, 4, 3, 2].map(n => [BL[0] - 2.2, fl(n) + 4, 'floor ' + n, 0, .9]) : []), ...(CH >= 73 ? [[BL[0] - 2.2, fl(1) + 4, 'floor 1', 0, .9]] : [])],
  under(CH) {
    let s = ''; const p = (c, d) => { s += `<path class="${c}" d="${d}"/>`; };
    // which finish goes home to which garages
    if (CH >= 5) p('link10', poly([H1(1), at(-10, 10.6, RB)])); if (CH >= 22) p('link10', poly([H2(1), [6, 12], at(35, 10.8, RB)])); if (CH >= 32) p('link10', poly([H3(1), at(18, 10.6, RB)])); if (CH >= 51) p('link10', poly([FIN4, at(262, 10.8, RB)]));
    if (CH >= 59) p('link10', curve([at(125, 10.6, RB), [4, -17], [28, -16.6], S5])); if (CH >= 78) p('link10', poly([at(185, 10.6, RB), [-18, -20], [-27.6, -28], [-27.6, G0 + 1], FIN6])); else if (CH >= 73) p('link10', poly([at(185, 10.6, RB), [-14, -24], [-6, ROOF + .4]]));
    if (CH < 12) { const g = (a, b) => H1(-.03 - b / 77, a); p(CH < 2 ? 'fl10' : 'fl10', poly([g(-2.4, -.6), g(2.4, -.6), g(2.4, 4), g(-2.4, 4)], true)); let c = ''; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) c += poly([g(-2.4 + i * .6, -.6 + j * .575), g(-1.8 + i * .6, -.6 + j * .575), g(-1.8 + i * .6, -.025 + j * .575), g(-2.4 + i * .6, -.025 + j * .575)], true); p('chkm10', c); p('doorm10', poly([g(-1.7, -.6), g(1.7, -.6)])); if (CH === 2) p('road10', poly([H1(-.022), H1(.03)])); }
    if (CH >= 3) { p('night10', poly(strip(H1, -.05, 1, 5.6, 11), true)); p('glint10', S1(H1)); p('star10', SCENE.stars); p('dead10m', SCENE.dead); if (CH >= 5) { p('rock10', SCENE.cave); p('pool10', SCENE.pool); p('teeth10', SCENE.teeth); p('side10', SCENE.fan); } else { p('rock10', poly(strip(H1, M1, M1 + .1, 5.1, 21), true)); p('pool10', poly(strip(H1, M1 + .012, M1 + .1, 3.1, 22), true)); } p('road10', poly(h(H1, -.03, 1))); }
    if (CH >= 17) { p('wet10', poly(strip(H2, -.05, 1, 5.6, 12), true)); p('hill10', SCENE.hill); p('road10', poly(road2(1)) + poly(road2(-1))); if (CH >= 18) p('hail10', SCENE.hail); }
    if (CH >= 30) { p('green10', poly(strip(H3, -.04, 1, 6.2, 13), true)); p('grass10', SCENE.grass); p('wide10', poly([H3(-.03), H3(1)])); p('skull10m', SCENE.skull); }
    if (CH >= 40) {
      p('jung10', poly(blob(-91, 38.5, 30.5, 28.6, 14), true)); p('open10', poly([[S4[0] - 5, 68], [S4[0] + 5, 68], [S4[0] + 3.4, 62], [S4[0] - 3.4, 62]], true)); if (CH >= 41) { p('ways10', SCENE.ways); p('river10', curve(RIV)); } p('tree10', SCENE.tree); p('road10', poly([[S4[0], 68], S4, FORK])); p('path10', curve([FORK, [-98, 60], [-108, 55]]) + curve([FORK, [-86, 60], [-78, 56]]) + curve(CH >= 43 ? JROUTE.slice(1) : JROUTE.slice(1, 6))); }
    if (CH >= 44) {
      p('mud10', poly(blob(-92, -1.4, 7.8, 11, 15), true)); p('street10', poly([[UP[0], 9], [UP[0], -5]])); for (let i = 0; i < 12; i++) for (const k of [-1, 1]) { const [x, y] = house4(i, k); p(i === 3 && k > 0 ? 'house10 us10m' : 'house10', bx(x - .8, y - .38, x + .8, y + .38)); } p('ruin10', SCENE.ruin); p('line10', bx(UP[0] - .5, -5.4, UP[0] + .5, -5.1)); }
    if (CH >= 47) { p('slum10', SCENE.slum); p('slumb10', poly(blob(-92, -30.6, 19, 16.4, 16), true)); p('sand10', poly(blob(-113.4, -1.6, 9.8, 10.4, 17), true)); p('cliff10', SCENE.cliffs); p('path10', SCENE.dune); }
    return s;
  },
  over(CH) {
    let s = ''; const p = (c, d) => { s += `<path class="${c}" d="${d}"/>`; }, word = (x, y, t, c = 'num10') => { s += `<text class="${c}" x="${(x * UU).toFixed(1)}" y="${(-y * UU + 3.4).toFixed(1)}">${t}</text>`; };
    const flag = (f, s0, w = 1.4) => { const a = f(s0, -w), b = f(s0, w); p('chq10', poly([a, b])); p('chq10b', poly([a, b])); };
    if (CH >= 3) { flag(H1, 0); if (CH >= 5) flag(H1, 1, 2.4); }
    if (CH >= 17) { flag(H2, 0, 1.6); flag(H2, 1, 1.6); } if (CH === 17) p('awn10m', poly([H2(-.02, -1.8), H2(-.02, 1.8), H2(.012, 1.8), H2(.012, -1.8)], true)); if (CH >= 18) p('burn10', disc(...H2(.012, 2.3), .7));
    if (CH >= 30) { flag(H3, 0, 1.6); flag(H3, 1, 1.8); }
    if (CH >= 31) { p('goo10', poly(blob(...H3(.17, 2.2), 1, .7, 31), true)); p('fire10m', poly(Array.from({ length: 23 }, (_, i) => H3(.2 + i * .0036, -1.6 - (i % 2) * .7)))); }
    if (CH >= 32) for (let i = 0; i < 6; i++) p('pasta10m', poly([H3(.76 + i * .034, -.7), H3(.786 + i * .034, -.7)])); if (CH >= 30) p('tem10' + (CH >= 32 ? ' off10' : ''), `M${P2(H3(.985)[0] - 2, H3(.985)[1])}q3 -22 20 -22t20 22z`);
    if (CH >= 40) flag(track(S4, FORK), 0, 2.4);
    if (CH >= 43) { p('arch10m', `M${P2(TREE[0] - 1.5, TREE[1])}q15 -22 30 0`); p('hut10', Array.from({ length: 11 }, (_, i) => disc(SVIL[0] + 1.7 * Math.cos(i * 2.1) * (1 + i % 3 * .3), SVIL[1] + 1.1 * Math.sin(i * 2.1) * (1 + i % 3 * .25), .32)).join('')); }
    if (CH >= 44) p('neon10', `M${P2(PIT[0] - 1.6, PIT[1])}q16 -18 32 0`);
    if (CH >= 47) {
      const show = CH >= 48; p('water10', poly([[-81.6, -5], [-78, 9], [-66, 9.6], [-60, 21], [-37, 22.6], [-33.4, 14], [-33.4, -8], [-38, -15], [-62, -15], [-66, -5]], true)); SCENE.tubes.forEach((d, i) => p('tube10 u' + i % 3, d));
      if (show) { p('half10', curve(TUBE)); p('half10b', curve(TUBE)); p('blob10', disc(SATAN[0], SATAN[1] - 1, 4.4)); p('spine10', SCENE.spikes); p('eye10', disc(SATAN[0] - 2, SATAN[1] - 2.4, .3) + disc(SATAN[0] - 3.9, SATAN[1] - 2.6, .4)); p('path10', curve([BRAM, HUB, [-53, 4], LOOP]) + curve([HUB, SPLASH]) + curve([HUB, [-55, 8], WAVE]) + curve([HUB, [-57, -5], LAZY[0]]) + curve([LOOP, [-42, 1.4], FIN4]));
        p('pool10', poly(blob(...SPLASH, 1.9, 1.2, 32), true) + poly(blob(...WAVE, 3, 1.7, 33), true)); p(CH >= 50 ? 'ice10' : 'lazy10', curve(LAZY)); p('path10', poly([LAZY[5], FIN4])); p('gin10', SCENE.gin);
        if (CH < 50) { p('loop10', disc(LOOP[0], LOOP[1] + 1, 3.7)); p('loop10b', disc(LOOP[0], LOOP[1] + 1, 3.1)); } else { p('loop10 off10', `M${P2(LOOP[0] - 3, LOOP[1] - 2)}q14 -34 40 -22M${P2(LOOP[0] + 4, LOOP[1] - 1)}q26 4 34 30M${P2(-38.6, 1.8)}q14 -4 20 8`); }
        flag((a, o) => [PS[0], PS[1] + o], 0, 1.4); flag((a, o) => [FIN4[0], FIN4[1] + o], 0, 1.4); }
      if (CH >= 49) { p('wall10', poly([[-62, WALLY], [-36.6, WALLY]])); p('trap10', disc(...HUB, 1.7)); p('coas10', curve([[-56, 17.4], [-54, 20.4], [-52, 17], [-50, 20.4], [-48.4, 17.6]])); } }
    if (CH >= 59) {
      const known = CH >= 62; p('fact10', 'M' + P2(39, F0) + 'L' + [[39, 8.4], [52.4, 8.4], [52.4, 14.4], [86, 20.4], [101.8, 20.4], [101.8, 29.4], [114.4, 29.4], [114.4, -2], [120.4, -2], [120.4, F0]].map(q => P2(...q)).join('L') + 'z'); p('stack10', bx(56, 15.2, 57.4, 21) + bx(60, 16, 61.4, 23) + bx(92, 20.4, 93.6, 27)); p('sign10', bx(40, 9, 51, 10.2)); word(45.5, 9.6, 'NO COCAINE IN HERE', 'neont10');
      if (known) { p('road10', poly([[33, F0], [40, F0]])); flag((a, o) => [S5[0], F0 + .6 + o], 0, .9); Object.values(R5).forEach((r, i) => { if (CH >= [63, 63, 63, 63, 64, 64, 62, 66, 66][i]) p('room10', bx(...r)); }); p('metal10', SCENE.wave(F0 + 1.8)); }
      if (CH >= 63) { p('ball10', SCENE.balls); p('belt10', poly([[50.6, F0 + .4], [53, -3], [56, .8], [59.6, .8]]) + poly([[65.2, .2], [67.2, 2.3], [70, 2.3]])); p('pot10m', [[60.6, 0], [64.6, 0]].map(([x]) => `M${P2(x - 1.7, -5)}V${(-F0 * UU).toFixed(1)}H${((x + 1.7) * UU).toFixed(1)}V${(5 * UU)}z`).join('')); p('hot10', bx(58.95, -6.2, 62.25, -5.4) + bx(62.95, -6.2, 66.25, -5.4)); p('coil10', [69.4, 72, 74.6].map(x => disc(x, F0 + 1.6, 1.3) + disc(x, F0 + 1.6, .8) + disc(x, F0 + 1.6, .35)).join('')); p('coke10', SCENE.dust); p('dash10', poly([[60, 1.4], [65.2, .8]])); }
      if (CH >= 64) { p('crate10', SCENE.boxes.split('z').slice(0, CH >= 66 ? undefined : 27).join('z') + 'z'); p('void10', bx(HOLE5[0] - 1.1, 8.6, HOLE5[0] + 1.1, 9.4)); p('burn10', disc(HOLE5[0], .2, .8)); }
      if (CH >= 65) { p('spk10', SCENE.spk); p('rail10', poly([[86.6, 13], [86.6, 17.4], [101, 17.4]]) + poly([[87.6, 8], [94, 11.4], [102.6, 8.4]]) + poly([[87.6, 3], [95, 5.8], [102.6, 2.4]])); p('slag10', [[90, -9.4], [97, -8.6], [100, 7], [92, 15.6]].map(([x, y]) => poly(blob(x, y, 1, 1.3, 40 + x | 0), true)).join('')); }
      if (CH >= 66) { p('metal10', `M${P2(103, F0)}V${(-(F0 + 1.6) * UU).toFixed(1)}q30 2 52 16z`); p('void10', bx(113.6, F0, 114.4, F0 + 2.6)); p('road10', poly([[119.6, F0], [123, F0]])); flag((a, o) => [FIN5[0], F0 + .8 + o], 0, 1); }
      if (CH >= 67) p('over10', poly([S5, [38, F0 + .6], [38, 11], [51.4, 11], [51.4, 15.8], [86, 21.6], [100.8, 21.6], [100.8, 30.8], [116, 30.8], [116, -.8], [121.4, -.8], FIN5])); }
    if (CH >= 73) {
      p('wallb10', bx(BL[0], G0, BL[1], ROOF)); for (let n = 1; n <= 7; n++) p('flr10', poly([[BL[0], fl(n)], [BL[1], fl(n)]]));
      for (const [k, [a, b, n]] of Object.entries(APT)) { const c = { 712: 73, 231: 73, 614: 74, 728: 74, 634: 75, 411: 75, a5: 75, a4: 75, 310: 75, 214: 76, 223: 76, 130: 76 }[k]; if (CH >= c) p('apt10' + (k === '223' ? ' bad10' : ''), bx(a + .25, fl(n) + .5, b - .25, fl(n) + 7.2)); }
      p('shaft10', bx(LIFT - 1.5, G0, LIFT + 1.5, ROOF - .3)); p('car10', bx(LIFT - 1.2, fl(6) - 1.8, LIFT + 1.2, fl(6) + 1.8)); let z = ''; for (let n = 1; n <= 7; n++) z += poly([[STAIR - 1.6, fl(n)], [STAIR + 1.6, fl(n) + 4], [STAIR - 1.6, fl(n) + 8]]); p('steps10', z); p('duct10', bx(-3, fl(8) - 1.4, 29.6, fl(8) - .2)); p('door10', bx(BL[0] - .2, G0, BL[0] + .3, G0 + 3));
      if (CH >= 75 && CH < 87) p('bug10', SCENE.bugs); if (CH >= 80) p('awn10m', [-10, -7.4, -4.8, -2.2, .4, 3, 8.4, 11].map(x => bx(x, G0 + .2, x + 2, G0 + 2)).join('')); if (CH >= 83) { p('blast10', poly([[SHAFT - 1.9, G0 + .4], [SHAFT - 1.4, fl(3)], [SHAFT - 2.1, fl(5)], [SHAFT - 1.5, ROOF + .5], [SHAFT + 1.7, ROOF + .5], [SHAFT + 2, fl(5) + 2], [SHAFT + 1.3, fl(3)], [SHAFT + 1.9, G0 + .4]], true)); p('glow10', disc(SHAFT - 1.5, ROOF + 1.4, .7) + disc(SHAFT + .2, ROOF + 2, .7) + disc(SHAFT + 1.8, ROOF + 1.3, .7)); } }
    // the town goes on top, because every track ends there
    if (CH >= 12) {
      const d = doorsAt(CH); p('lawn10', disc(...RB, 9.4)); p('wood10', SCENE.wood); p('tar10', disc(...RB, 5.6)); p('tarx10', poly([[RB[0] + 5.4, 0], GATE])); if (CH >= 59 && CH < 67 || CH >= 72 && CH < 74 || CH >= 78) p('exitr10', poly([at(CH < 67 ? 125 : 185, 5.4, RB), at(CH < 67 ? 125 : 185, 10.6, RB)]));
      d.all.forEach(t => { const c = track(at(t.deg, 6.4, RB), at(t.deg, 9.2, RB)), x = CH >= 84 && t.k !== 'us'; p('drive10', poly([at(t.deg, 5.4, RB), at(t.deg, 6.6, RB)])); p('gdoor10' + (t.k === 'us' ? ' us10m' : t.no ? '' : ' skull10d'), poly([c(0, -1.25), c(0, 1.25), c(1, 1.25), c(1, -1.25)], true)); const m = at(t.deg, 7.7, RB); if (x || t.no) word(...m, x ? 'X' : t.no); else p('bone10', disc(m[0], m[1] + .12, .72) + bx(m[0] - .42, m[1] - 1, m[0] + .42, m[1] - .3) + 'M' + P2(m[0] - .3, m[1] + .1) + 'm-1.8 0a1.8 1.8 0 1 1 3.6 0a1.8 1.8 0 1 1 -3.6 0M' + P2(m[0] + .3, m[1] + .1) + 'm-1.8 0a1.8 1.8 0 1 1 3.6 0a1.8 1.8 0 1 1 -3.6 0'); }); }
    if (CH >= 14) {
      const dim = CH >= 84 ? ' off10' : ''; p('nite10', bx(1.4, -15, 31, 16.4)); p('lane10', SCENE.lane + Object.values(STR).map(([a, b]) => poly([a, b])).join('')); p('sq10', bx(SQ[0] - 2.6, SQ[1] - 2.8, SQ[0] + 2.8, SQ[1] + 2.8)); SCENE.shop.forEach((l, k) => l.forEach((q, i) => p('neon10s n' + (i * 7 + k * 3) % 4 + dim, q)));
      p('neon10' + dim, `M${P2(ARCH[0], ARCH[1] - 1)}q-9 -10 0 -20M${P2(GATE[0], GATE[1] - 1)}q9 -10 0 -20`); p('link10', poly([GATE, ARCH])); if (CH >= 57) p('burnt10', bx(LOLLI[0] - 1.5, LOLLI[1] - 1, LOLLI[0] + 1.5, LOLLI[1] + 1)); if (CH >= 71 && CH < 74) p('crowd10', CROWD); if (CH >= 78 && CH < 80) p('queue10', curve([OUT, [9.4, -6], [7.4, -3], SQ])); }
    return s;
  },
};
function S1(t) { let d = ''; const q = rnd(77); for (let i = 0; i < 34; i++) { const [x, y] = t(-.04 + q() * .1, (q() < .5 ? -1 : 1) * (1.2 + q() * 3.8)); d += `M${P2(x, y)}h${(2 + q() * 4).toFixed(1)}`; } return d; }
const CROWD = (() => { const q = rnd(505); let d = ''; for (let i = 0; i < 150; i++) d += disc(SQ[0] + (q() - .5) * 5, SQ[1] + (q() - .5) * 5.2, .1); return d; })();
