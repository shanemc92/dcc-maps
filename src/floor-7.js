/* Floor 7, the Great Race: the data. src/flat-map.js is the app that draws it.
   The floor only exists in the epilogue of book 5, and it is over in minutes. So the slider steps through the clues in the
   book and then through the epilogue in three parts (MAP.names), with one last step for what book 6 adds, and every fact is a [step, text] pair.
   Units are metres. x runs east, y runs north, and 0,0 is the string of portals in the middle. The side view is drawn off to the
   east: side(x, height above the lowest room). The book gives the size of one room, the four-foot step between rooms and the
   order of things. How wide the corkscrew is and how many rooms are in a turn are guesses.
   conf: b = the book says where, w = worked out from the book's directions, g = a guess. */
const UU = 6, SX = 230, RAD = 24, TURN = 24, STEP = 1.22, CLUE = 1, SEEN = 6, RULED = 7, GONE = 8;
const P2 = (x, y) => `${(x * UU).toFixed(1)} ${(-y * UU).toFixed(1)}`, side = (x, h, big) => [SX + x, h, big];
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const ang = i => (-90 - i * 360 / TURN) * Math.PI / 180, ring = (i, r = RAD) => [r * Math.cos(ang(i)), r * Math.sin(ang(i))]; // room 0 is at the south, and the next is to its right as you face out
const spot = i => { const [x] = ring(i); return side(x, i * STEP + 1.3); };

// The invented part: nodes joined by tubes. From above they lie round the outside of the corkscrew, from the side they hang under it.
const NODES = [], MAZE7 = [];
{ const q = rnd(70207), link = (a, b, f) => MAZE7.push([[a, f(a, b, .33)], [f(a, b, .67), b]]), sag = r => (a, b, u) => [a[0] + (b[0] - a[0]) * u + (q() - .5) * r, a[1] + (b[1] - a[1]) * u + (q() - .5) * r];
  const pol = (r, d) => [r * Math.cos(d * Math.PI / 180), r * Math.sin(d * Math.PI / 180)], start = [-15.5, -49.5], out = [36, 45, 55].map((r, k) => Array.from({ length: 9 }, (_, i) => pol(r + q() * 3, -62 - (i + (k % 2) * .5) * 34 - q() * 8)));
  NODES.push(start, ...out.flat()); [out[1][0], out[2][0], out[0][0], out[1][1]].forEach(n => link(start, n, sag(8)));
  out.forEach((row, k) => row.forEach((n, i) => { if (i < 8) link(n, row[i + 1], (a, b, u) => { const p = sag(5)(a, b, u), l = Math.hypot(...p), w = 36 + k * 9.5; return [p[0] / l * w * 1.06, p[1] / l * w * 1.06]; }); if (k < 2 && q() > .25) link(n, out[k + 1][i], sag(9)); }));
  const top = [SX + 10, -10.2], rows = [-17, -25, -33].map(h => Array.from({ length: 6 }, (_, i) => [SX - 40 + i * 16 + (q() - .5) * 7, h + (q() - .5) * 3.4])), end = [SX, -42];
  NODES.push(...rows.flat()); [2, 3, 4, 5].forEach(i => link(top, rows[0][i], sag(5)));
  rows.forEach((row, k) => row.forEach((n, i) => { if (k < 2) { link(n, rows[k + 1][i], sag(7)); if (i < 5) link(n, rows[k + 1][i + 1], sag(7)); if (i && q() > .4) link(n, rows[k + 1][i - 1], sag(7)); } else link(n, end, sag(6)); })); }

const HOODS = [];
const PLACES = [
  { id: 'way', kind: 'stairs', x: 0, y: 0, move: [[1, 0, 0], [6, ...spot(45).slice(0, 2)]], ch: 1, big: 1, lab: [[1, 'Nothing seen yet'], [6, 'The rest of the grid']], conf: 'g', why: [[1, 'Nobody has been here, so there is nothing to place.'], [6, 'Every room after Carl\'s is higher up the corkscrew. How far it goes is not said.']], notes: [
    [1, 'The showrunners are redesigning this floor because the crawlers are doing too well.'],
    [2, 'It has a name now, the Great Race. The floor that was meant to be here has moved to number eight.'],
    [6, 'Crawlers do not arrive on stairs. They drop straight into glass rooms.']] },
  { id: 'pol', kind: 'room', x: ring(0)[0], y: ring(0)[1], ch: 6, big: 1, also: [side(0, 1.3, 1)], lab: [[6, 'Pole Position Chamber'], [8, 'Where it broke']], conf: 'b', why: [[6, 'The very bottom of the corkscrew. Nothing is below it, and nothing is to its left.']], plan: 'room', f: 16, notes: [
    [6, 'Clear glass and no bigger than Carl\'s old living room. Carl, Donut and Prepotente have it to themselves.'],
    [6, 'The showrunners try everything to stop them: freezing, slowing, teleports, four armed gnolls. The AI cancels every one.'],
    [6, 'The glass floor is as slippery as ice. No chat and no magic until the race starts.'],
    [6, 'Prepotente checks the back wall with a thermometer and wets one spot with a potion.'],
    [8, 'He pushes the enchanted stick into the wet glass, says goodbye to his mother, and taps it once with the hammer.']] },
  { id: 'nxt', kind: 'room', x: ring(1)[0], y: ring(1)[1], ch: 6, also: [spot(1)], lab: [[6, 'Next in line']], conf: 'b', why: [[6, 'To the right, curving away, and about four feet higher.']], f: 16, notes: [[6, 'Everyone else is in a glass box too, one after another up into the dark.']] },
  { id: 'aga', kind: 'room', x: ring(52, RAD)[0], y: ring(52, RAD)[1], ch: 6, also: [spot(52)], lab: [[6, 'Agatha']], conf: 'g', why: [[6, 'Above, at the edge of what they can see. Which room is a guess.']], f: 16, notes: [[6, 'Carl is not certain, but it looks like her shopping cart.']] },
  { id: 'bar', kind: 'gate', x: ring(0, RAD + 3.4)[0], y: ring(0, RAD + 3.4)[1], ch: 6, lab: [[6, 'Glass bars and a timer']], conf: 'b', why: [[6, 'The fourth wall of the room, opposite the light.']], f: 16, notes: [
    [6, 'Thick glass rods from floor to ceiling, like a cell. The timer over them is at eight minutes.'],
    [6, 'Something pulls gently towards them, all the time.'],
    [7, 'The timer jumps from two minutes to nothing. The announcer wants the race under way before Prepotente is ready.']] },
  { id: 'chu', kind: 'sign', x: ring(0, RAD + 12)[0], y: ring(0, RAD + 12)[1], ch: 6, big: 1, also: [side(3, -9)], lab: [[6, 'The first tunnel'], [7, 'Starting chute']], conf: 'b', why: [[6, 'Just past the bars, round, and curving down into the dark like a waterslide.']], f: 16, notes: [
    [7, 'Each room was going to slide to the chute in turn and tip its crawlers in, lowest first.']] },
  { id: 'por', kind: 'down', x: 0, y: 5, ch: 6, big: 1, also: [side(0, 16, 1)], lab: [[6, 'Portals to floor 8']], conf: 'b', why: [[6, 'Straight up and down the middle of the corkscrew, right behind the back wall.']], f: 16, notes: [
    [6, 'Hundreds of stairwells with no stairs: glowing balls on a line, like beads, too bright to look at. You can walk into one from any side.'],
    [7, 'Getting to them was supposed to mean going all the way round through the maze.'],
    [8, 'Every crawler on the floor is sucked in at once.']] },
  { id: 'maz', kind: 'sign', x: NODES[19][0], y: NODES[19][1], ch: 7, big: 1, also: [[...NODES[33], 1]], lab: [[7, 'The maze']], conf: 'g', why: [[7, 'Somewhere past the chute. Nobody ever saw it, so its shape here is invented.']], f: 26, notes: [
    [7, 'Several hundred kilometres of twisting glass tube. Every path reaches the exit and there are no dead ends, but you can never turn back.'],
    [7, 'Tubes meet at nodes, some with hundreds of ways on. Each way is marked with its danger, what is in it and how far it is to the next node.']] },
  { id: 'nod', kind: 'safe', x: NODES[10][0], y: NODES[10][1], ch: 7, also: [NODES[37]], lab: [[7, 'A node with a safe room']], conf: 'g', why: [[7, 'Safe rooms were to be at the nodes. This one only shows the idea.']], f: 20, notes: [
    [7, 'Pit stops, the announcer calls them.']] },
  { id: 'zer', kind: 'sign', x: NODES[21][0], y: NODES[21][1], ch: 7, also: [NODES[41]], lab: [[7, 'A zero tube']], conf: 'g', why: [[7, 'Most big nodes were to have one. This one only shows the idea.']], f: 20, notes: [
    [7, 'A path with no danger at all, and only one party ever gets to use it. That is what a good place on the grid was worth.']] },
  { id: 'glo', kind: 'camp', out: 1, x: 0, y: 92, ch: 8, big: 1, lab: [[8, 'Globe room']], conf: 'g', why: [[8, 'Between floors, so it is not really anywhere. Drawn off to the north.']], plan: 'globe', f: 22, notes: [
    [8, 'A round, dark marble room, the same kind they stood in between floors four and five.'],
    [8, 'The globe is Earth. Each party leader has ninety seconds to pick a country, or part of one, to start floor 8 in.'],
    [8, 'Only Donut can reach it. She aims for the Bahamas and misses.']] },
];

const STORY = [
  [1, 'With a week of floor 6 left, the daily announcement says this one is being redesigned.', 'way'],
  [2, 'It gets a name.', 'way'],
  [3, 'Sponsors send Donut two odd little gifts marked with a seven.', 'way'],
  [4, 'Prepotente spends thirty hunter hands on something called Pole Position.', 'way'],
  [5, 'Prepotente takes over the party for one day and leads Carl and Donut down early. He says waiting will not matter.', 'way'],
  [6, 'They drop into a glass room at the front of the grid, with every other crawler stacked up behind them.', 'pol'],
  [6, 'The way out of the floor is a few feet away, on the wrong side of the glass.', 'por'],
  [7, 'Prepotente gets to work on the wall. The announcer rushes through the rules to beat him.', 'pol'],
  [8, 'One tap. The wall shatters, then every wall on the floor, and everyone falls into the portals.', 'por'],
  [8, 'The floor lasted less than ten minutes. Donut picks where they go next.', 'glo'],
];

const RULES = [
  [1, 'Going down in the last six hours of floor 6 gives no head start, but does give a good starting place. Go too early and you start at the back.'],
  [2, 'The Great Race was thrown together in a hurry with the Valtay\'s money. There will be no more hints.'],
  [3, 'Two sponsor gifts meant for Donut, a little hammer and a metal stick, are each marked with a seven. They are enchanted, and do nothing.'],
  [3, 'The stick is named after someone called Cascadia. The only one with any link to the crawl works for the showrunners.'],
  [4, 'The masquerade\'s prize counter had one seventh floor boon, Pole Position, for thirty hunter hands. Prepotente bought it at once.'],
  [6, 'The floor is due to last twenty days.'],
  [6, 'Cascadia is the voice of the daily announcements, and this floor is her work.'],
  [6, 'It is all built like one of those glass drops that survives a hammer but explodes if you snap its tail.'],
  [6, 'It is based on a fairy tale about a boy in a maze whose tunnels seal behind him. He dies, a god revives him, and he starts again.'],
  [6, 'Prepotente read the tale in the description of his mother\'s boots. It was five times longer than it needed to be.'],
  [7, 'A path closes for a while once ten crawlers or one party have been through. A zero tube closes for good.'],
  [7, 'Some paths have sums or puzzles in them.'],
  [7, 'The portals do the pulling. It drags everyone through the tubes.'],
  [9, 'The engineers get some of the blame. They copied the tale so closely that the same trick broke it. The boy in the story needed thousands of years to find it.'],
  [9, 'Donut\'s new class for the race was Viper Queen, which she had for a few minutes. She keeps the poison spit.'],
  [9, 'Mordecai was a slime while the floor was open, all ten minutes of it.'],
];

const CHECKS = [
  [6, 'sum', 'Each room is about four feet above the last, so a few hundred rooms already make a tower over 300 metres tall. With nearly 60,000 crawlers alive the full stack could run for miles.'],
  [6, 'odd', 'The portals are behind the back wall, but the pull is towards the bars at the front. It must come round through the tubes.'],
  [8, 'fits', 'The rooms are lined up lowest first, and the tail of a glass drop is its weak end. The front of the grid was the one place this could work.'],
  [8, 'fits', 'Carl was told in Ch 75 that everyone would start this floor at the same moment. They finished it at the same moment too.'],
];

const S = (...h) => h.map(p => side(...p).slice(0, 2));
const ROUTE = [
  [6, [[1.1, -RAD - .6]], S([1.1, .7])],
  [8, [[1.1, -RAD - .6], [0, -12], [0, 5]], S([1.1, .7], [0, 5])],
];

const PLANS = {
  room: { w: 340, h: 212, cap: 'From above. The four sides are from the book. The room is about the size of a living room, and its exact shape is a guess.', svg: () =>
    '<path class="glow7" d="M60 0H280V34H60z"/>' + [94, 132, 170, 208, 246].map(x => `<circle class="port7" cx="${x}" cy="16" r="10"/>`).join('') + box(92, 44, 156, 104, 'pane7') + Array.from({ length: 13 }, (_, i) => `<circle class="gt" cx="${98 + i * 12}" cy="150" r="3.6"/>`).join('') + '<path class="tube7" d="M142 158Q142 200 96 212M198 158Q198 200 166 212"/>' + (CH >= 8 ? '<path class="crack7" d="M170 45L160 62L172 74M170 45L186 60L180 80M170 45L142 58L136 76M170 45L204 56L216 78"/>' : '') + '<circle class="gem" cx="170" cy="46" r="5"/>'
    + txt(170, 34, 'the light') + txt(170, 66, CH >= 8 ? '' : 'the wet spot') + txt(170, 104, 'Carl, Donut, Prepotente') + txt(256, 154, 'bars, with the|timer above', 'start') + txt(154, 190, 'tunnel down') + txt(84, 98, 'next room, four|feet higher', 'end') + txt(256, 98, 'nothing here', 'start') },
  globe: { w: 340, h: 180, cap: 'From the side.', svg: () =>
    '<path class="room" d="M20 166V96Q20 14 170 14T320 96V166z"/>' + '<path class="stair" d="M96 166v-6h8v-6h8v-6h8v-6h8v-6h8"/>' + box(136, 134, 92, 32, 'hall') + '<circle class="globe7" cx="182" cy="86" r="34"/><path class="beam" d="M150 74Q182 88 214 74M148 90Q182 104 216 90M182 52Q160 86 182 120M182 52Q204 86 182 120"/>'
    + txt(182, 90, 'Earth') + txt(182, 154, 'platform') + txt(86, 142, 'about|ten steps', 'end') + txt(268, 154, 'marble') },
};

const MAP = {
  key: 'floor7-ch', max: 9, names: ['Ch 37', 'Ch 56', 'Ch 62', 'Ch 67', 'Ch 75', 'Epilogue', 'Epilogue, the rules', 'Epilogue, the end', 'Told in book 6'], U: UU, focus: 16, minor: 1.6, cap: 140, min: 1.2, tiny: 0, hoodHead: '', source: 'Paraphrased from the epilogue of The Butcher\'s Masquerade, book 5. An unofficial fan project.',
  note: 'Above looks down, Side looks north. Drag, pinch, tap anything.',
  views: [{ id: 'side', label: 'Side', ch: 6, box: [SX - 48, -44, SX + 48, 82] }, { id: 'top', label: 'Above', ch: 6, box: [-62, -62, 62, 40] }, { id: 'room', label: 'Room', ch: 6, box: [-12, -42, 12, -14] }],
  region: () => 'side',
  early: CH => CH < SEEN ? [-30, -30, 30, 30] : null,
  hoodKind: () => '',
  legend: CH => CH < SEEN ? 'There is nothing to draw until the epilogue. The clues in the book are listed above.' : 'Side looks at the corkscrew of glass rooms from the front, and Above looks down on it. The step between rooms and the order are from the book. How wide it is, how many rooms go into a turn and how far apart the portals are, are guesses.' + (CH >= RULED ? ' The tubes past the first bend are invented, because nobody got that far.' : ''),
  labels: CH => CH < SEEN ? [] : [[SX - 45, 70, 'rooms go on up', 1, .3], [SX - 44, -40, 'portals go on down', 1, .3], ...(CH >= GONE ? [[0, -58, 'All of it is dust now', 0, .3]] : [])],
  under: () => '',
  over(CH) {
    if (CH < SEEN) return '<circle class="void7" cx="0" cy="0" r="90"/>';
    let s = ''; const off = CH >= GONE ? ' gone7' : '', p = (c, d) => { s += `<path class="${c}${off}" d="${d}"/>`; };
    const box3 = (i, r0, r1, w) => { const a = ang(i), d = w / 2, [c, n] = [Math.cos(a), Math.sin(a)]; return 'M' + [[r0, -d], [r1, -d], [r1, d], [r0, d]].map(([r, t]) => P2(r * c - t * n, r * n + t * c)).join('L') + 'z'; };
    // from above: one full turn, with the turns over it as fainter edges
    s += `<circle class="glow7" cx="0" cy="0" r="${13 * UU}"/>`; for (let i = 0; i < 5; i++) s += `<circle class="port7" cx="0" cy="0" r="${(5 - i) * UU * .9}"/>`;
    for (let i = TURN - 1; i > 0; i--) p('pane7 dim', box3(i, RAD - 2.6, RAD + 2.6, 5.4));
    p('pane7', box3(0, RAD - 2.6, RAD + 2.6, 5.4));
    const tube = (a, b, c, d) => `M${P2(...a)}C${P2(...b)} ${P2(...c)} ${P2(...d)}`;
    p('tube7', tube([-1.6, -RAD - 3.4], [-1.6, -36], [-6, -44], [-16, -48]) + tube([1.6, -RAD - 3.4], [1.6, -38], [-3, -47], [-15, -51]));
    // from the side: far half first, then the portals, then the near half
    const N = 66, cell = i => { const [x, y] = ring(i), h = i * STEP, w = 2.7 * Math.abs(Math.sin(ang(i))) + 1.3; return [y, `M${P2(SX + x - w, h)}h${2 * w * UU}v${-2.5 * UU}h${-2 * w * UU}z`]; };
    const cells = Array.from({ length: N }, (_, i) => [i, ...cell(i)]), fade = i => i > 58 ? ' f3' : i > 46 ? ' f2' : i > 30 ? ' f1' : '';
    cells.filter(c => c[1] > .01).forEach(c => p('pane7 far' + fade(c[0]), c[2]));
    s += `<path class="glow7" d="M${P2(SX - 6, 84)}H${((SX + 6) * UU).toFixed(1)}V${(46 * UU).toFixed(1)}H${((SX - 6) * UU).toFixed(1)}z"/>`;
    for (let h = 80; h > -46; h -= 5.2) s += `<circle class="port7" cx="${SX * UU}" cy="${(-h * UU).toFixed(1)}" r="${2.1 * UU}"/>`;
    cells.filter(c => c[1] <= .01).forEach(c => p('pane7' + fade(c[0]), c[2]));
    p('tube7', tube([SX - 1.7, 0], [SX - 1.7, -6], [SX + 2, -10], [SX + 10, -12]) + tube([SX + 1.7, 0], [SX + 1.7, -4], [SX + 5, -7.4], [SX + 10, -8.4]));
    if (CH >= RULED) { p('maze7', MAZE7.map(([m, n]) => tube(...m, ...n)).join('')); NODES.forEach(([x, y]) => { s += `<circle class="node7${off}" cx="${(x * UU).toFixed(1)}" cy="${(-y * UU).toFixed(1)}" r="${1.1 * UU}"/>`; }); }
    if (CH >= GONE) { const q = rnd(911); let d = ''; for (let i = 0; i < 420; i++) { const left = i % 2, x = left ? (q() - .5) * 118 : SX + (q() - .5) * 92, y = left ? (q() - .5) * 110 - 6 : q() * 118 - 40, z = .4 + q() * 1.1; d += `M${P2(x, y)}l${(z * UU).toFixed(1)} ${((q() - .5) * z * UU).toFixed(1)}l${(-z * UU * .5).toFixed(1)} ${(z * UU * .6).toFixed(1)}z`; } s += `<path class="dust7" d="${d}"/><circle class="marble7" cx="0" cy="${-92 * UU}" r="${14 * UU}"/><circle class="globe7" cx="0" cy="${-92 * UU}" r="${5 * UU}"/>`; }
    return s;
  },
};
