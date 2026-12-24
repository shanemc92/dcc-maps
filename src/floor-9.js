/* Floor 9, Faction Wars: the data. src/flat-map.js is the app that draws it.
   Book 7 prints a map of the starting positions. The castles, the borders between the slices and the river are measured off that
   picture (px() below turns its pixels into miles). The picture has no scale, so the scale comes from three distances in the text.
   Units are miles, x runs east, y runs north, and 0,0 is the bottom of Larracos. The city is drawn at its real size, which is tiny.
   conf: b = the book says where, w = worked out from the book's directions, g = a guess in the right area. */
const UU = 10, { P2, poly, disc, rect } = pen(UU, 3);
const arc = (a, b, r, o) => { const n = Math.max(1, Math.ceil(Math.abs(b - a) / 3)); return Array.from({ length: n + 1 }, (_, i) => at(a + (b - a) * i / n, r, o)); };
const px = (x, y) => [(x - 600) / 9, (885 - y) / 9], RIM = 83, HOLE = .28, TOWN = .5;

// Castles 1 to 9, and the borders before each of them, all read off the printed map
const [C1, C2, C3, C4, C5, C6, C7, C8, C9] = [[592, 430], [739, 665], [832, 773], [777, 942], [818, 1125], [648, 1202], [335, 1172], [316, 902], [350, 630]].map(p => px(...p));
const BORDER = [[[530, 712], [375, 390], [330, 290]], [[640, 710], [750, 370], [790, 280]], [[755, 725], [1200, 395]], [[760, 865], [1200, 740]], [[755, 990], [1200, 1195]], [[680, 1065], [1030, 1615]], [[545, 1065], [330, 1520]], [[450, 940], [0, 1115]], [[465, 830], [0, 570]]].map(b => {
  const p = b.map(q => px(...q)), f = p[0], n = Math.hypot(...f), [u, v] = p.slice(-2), l = Math.hypot(v[0] - u[0], v[1] - u[1]); let e = [...v];
  while (Math.hypot(...e) < RIM) e = [e[0] + (v[0] - u[0]) / l * .25, e[1] + (v[1] - u[1]) / l * .25];
  return [[f[0] / n * TOWN, f[1] / n * TOWN], ...p.slice(0, -1), e]; });
const bear = p => (Math.atan2(p[0], p[1]) / D + 360) % 360, span = (a, b) => (b - a + 360) % 360;
const slice = i => { const a = BORDER[i - 1], b = BORDER[i % 9], ra = bear(a[a.length - 1]), ta = bear(a[0]); return [...a, ...arc(ra, ra + span(ra, bear(b[b.length - 1])), RIM), ...[...b].reverse(), ...arc(ta + span(ta, bear(b[0])), ta, TOWN)]; };
const inside = (p, i) => { const s = slice(i); let c = false; for (let a = 0, b = s.length - 1; a < s.length; b = a++) if ((s[a][1] > p[1]) !== (s[b][1] > p[1]) && p[0] < (s[b][0] - s[a][0]) * (p[1] - s[a][1]) / (s[b][1] - s[a][1]) + s[a][0]) c = !c; return c; };
const foot = (p, [a, b]) => { const d = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return [a[0] + d[0] * t, a[1] + d[1] * t]; };
const NG = foot(C3, BORDER[2].slice(1)), SG = foot(C3, BORDER[3].slice(1)); // where the two border gates are: the nearest point of each border to the base

// Who owns each slice, from which chapter, and their colours. The book gives four of the colours.
const OWN = { bone: ['Bone Clan', '#e2d2ae'], ops: ['Operatics', '#26b59b'], pp: ['Princess Posse', '#ff2a9d'], naga: ['Blood Sultanate', '#e0303a'], prism: ['The Prism', '#a78bff'], dream: ['The Dream', '#f0c93c'], lemig: ['Lemig Sortion', '#b98042'], mad: ['The Madness', '#6cc9ff'], reav: ['The Reavers', '#a3b0ba'], ret: ['Team Retribution', '#3fd06a'], war: ['War Mage Rebellion', '#d9762a'] };
const HOLD = { 1: [[1, 'bone'], [62, 'ret'], [85, 'pp']], 2: [[1, 'ops'], [35, 'bone'], [62, 'ret'], [85, 'pp']], 3: [[1, 'pp']], 4: [[1, 'naga'], [55, 'pp']], 5: [[1, 'prism'], [27, 'pp'], [39, 'dream'], [84, 'pp']], 6: [[1, 'dream'], [84, 'pp']], 7: [[1, 'lemig'], [19, 'mad'], [68, 'pp']], 8: [[1, 'mad'], [68, 'pp']], 9: [[1, 'reav'], [80, 'pp']], city: [[1, 'ret'], [68, 'war'], [77, 'ret'], [85, 'pp']], town: [[1, 'ret'], [10, 'pp'], [79, 'ret'], [85, 'pp']] };
const owner = k => OWN[HOLD[k].filter(h => h[0] <= CH).pop()[1]];
const lands = (i, at, notes, why) => ({ id: 's' + i, lab: HOLD[i].map(([c, o]) => [c, i + '. ' + OWN[o][0]]), x: at[0] - 9, y: at[1] - 9, w: 18, h: 18, at: [at], out: 1, ch: 1, get col() { return owner(i)[1]; }, conf: 'b', shape: poly(slice(i), true), why: why || [[1, 'From the map printed at the front of the book.']], notes });

// Larracos from above. Level 66 is the top ring and level 1 the bottom one.
const lev = n => .03 + (HOLE - .03) * n / 66, FALL = 14, ringAt = (n, deg) => at(deg, lev(n) + .002);
const COLL = [134, 254], NEST = at(176, .298), CLOCK = at(146, .325), DAGDA = at(138, .335), POSS = at(315, .487), TENT = [.022, -.02];
const SKUNK = at(62, 77.2), DOCK = at(63, 77.8), LAKE = [C3[0] + .13, C3[1] - .07], BAIT = [C3[0] + .06, C3[1] - .035], BARR = [C3[0], C3[1] + .1], PARLEY = [C3[0], C3[1] + .47], CAMP = .3;
// the southern front, turned to lie along the border: s(along, out) with out counted from the border towards the nagas
const SA = Math.atan2(BORDER[3][2][1] - BORDER[3][1][1], BORDER[3][2][0] - BORDER[3][1][0]), sf = (a, o) => [SG[0] + a * Math.cos(SA) + o * Math.sin(SA), SG[1] + a * Math.sin(SA) - o * Math.cos(SA)];
const NA = Math.atan2(BORDER[2][2][1] - BORDER[2][1][1], BORDER[2][2][0] - BORDER[2][1][0]), nf = (a, o) => [NG[0] + a * Math.cos(NA) - o * Math.sin(NA), NG[1] + a * Math.sin(NA) + o * Math.cos(NA)];
const M = .000621, TR = [-125 * M, 125 * M, 225 * M, 325 * M]; // the trenches: 250 metres of no man's land, then 100 metres apart
// the far side of the map
const EDGE = [C8[0] - 1.9, C8[1] + 2.47], BEAM = [EDGE[0] - .6, EDGE[1] + .8], FIELD = [C8[0] + 3.7, C8[1] + .2], SHED = [C8[0] + .35, C8[1] - .25], DROP = [-32.5, 31.6], YAR = [C9[0] - 1, C9[1] + .1], PILE = [C6[0] - .8, C6[1] - .5], STAND = [-20.5, 22.5];
const WOODS = [[-38.2, 6.6, 6.35, 72], [-33.5, 33.6, 4.6, 73], [9.5, -41.5, 5.2, 74]];
const patch = (x, y, r, s) => { const q = rnd(s * 977), n = 26, o = q() * 6; return Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, k = r * (.93 + .07 * Math.sin(3 * a + o) + (q() - .5) * .07); return [x + k * Math.cos(a), y + k * Math.sin(a)]; }); };

const HOODS = [
  lands(1, [-3.5, 41], [[1, 'Slice one of nine. The orcs of the Skull Empire play as the Bone Clan.'], [14, 'The only mountains on the floor, and the only castle that was here before the war.'], [14, 'It has the most rivers and lakes too. The big fast river rises here and ends up in Larracos.'], [56, 'Florin\'s battalion lines up along the river. A small orc garrison sits on the other bank.'], [60, 'The river bank opens and a tank the size of a mining truck jumps across, with the orc warlord inside it.'], [61, 'The mountain has blown up. Rock and ash come down for miles.'], [62, 'The warlord is dead and the NPCs get everything he had.'], [77, 'The lava has cooled in the river bed, so what is still coming out runs off in other directions.']]),
  lands(2, [20, 40], [[1, 'Slice two. The Operatic Collective, a race of blobs.'], [14, 'Rolling hills. A hundred thousand enemy troops are massing on this side of the Posse\'s northern border.'], [35, 'One of their own tanks has blown up in the middle of the army and killed their warlord. The orcs inherit the land.'], [45, 'Florin is three kilometres in and nobody is stopping him.'], [56, 'The Posse\'s soldiers have moved right through it to the river on the far side.']]),
  lands(3, [44, 21], [[1, 'Slice three, and home. The map marks it for Carl as soon as the war is announced.'], [12, 'Grass, white and yellow flowers, and a big orange sun straight overhead.'], [14, 'Flat, with a few hills. The small lake by the base is about the only water in it.'], [15, 'The outer forest is new this season, and full of leftover monsters from other floors.'], [20, 'The two borders that matter are each about ten miles from the base.'], [35, 'The dwarves have old tunnels under the whole floor, big enough for their digging machines.']]),
  lands(4, [44, -2], [[1, 'Slice four. The nagas, who call themselves the Blood Sultanate.'], [14, 'Ten thousand troops and a line of artillery wait on the Posse\'s side of it.'], [22, 'Flat by the border, then small hills behind the naga trenches.'], [55, 'Won. The warlord is dead, and her land is split between Donut and Katia.'], [56, 'Miles of gently rolling hills. The Posse fills them with traps and keeps its line on the old trenches instead.']]),
  lands(5, [39, -34], [[1, 'Slice five. The Prism, led by Empress D\'Nadia of the saccathians.'], [22, 'Most of her army is up at the front, between the Posse and her castle.'], [27, 'She is dead, and the Posse owns the place without being able to keep it.'], [28, 'Carl leaves one Madness soldier sitting in the throne room on purpose. If he stays six hours it goes to the Dream.'], [39, 'It has gone to the Dream.']]),
  lands(6, [5, -42.5], [[1, 'Slice six. The Dream, who are elves and very rich.'], [14, 'Their long range artillery is lent out to both fronts.'], [62, 'Three gods are loose in here.'], [66, 'Donut rolls the whole pile of people out of here in a ball.'], [84, 'The last of the attacking teams is gone.']]),
  lands(7, [-27, -41], [[1, 'Slice seven. The Lemig Sortion.'], [17, 'Their base is the high elf castle from floor 6, which came down here with some of its people.'], [19, 'Out before the war has properly started. The Madness get the land.'], [68, 'Now it belongs to the Posse, like the rest of the Madness\'s land.']]),
  lands(8, [-48, -8], [[1, 'Slice eight. The Madness, run by a race of surgeons.'], [63, 'Flat prairie with woods above the castle. Thousands of traps shine in the grass.'], [68, 'Won.']]),
  lands(9, [-42, 40], [[1, 'Slice nine. The Reavers, who are nearly all machine.'], [18, 'Their border with Shanty Town has a bar on it.'], [61, 'Woods, on fire from the falling rock.'], [79, 'Hills and plains under gray ash. The traps are already cleared and there is nobody left.'], [80, 'Won.']]),
  { id: 'town', lab: [[1, 'Shanty Town'], [73, 'Shanty Town, flattened'], [85, 'Shanty Town, moved away']], x: -.5, y: -.5, w: 1, h: 1, at: [at(62, .41), at(238, .41)], ch: 1, get col() { return owner('town')[1]; }, conf: 'b', shape: disc(0, 0, TOWN) + disc(0, 0, HOLE), why: [[1, 'A ring round the city, named on the printed map.'], [14, 'It touches all nine slices. Its width is a guess: the book only calls it tiny.']], notes: [
    [1, 'The game mentions it once: the rules for the city do not count here.'],
    [9, 'Huts, right round the top of the hole. It sprang up on its own soon after the flood, bigger than in any other season. Food markets, temples, and one door into Club Vanquisher.'],
    [10, 'Ferdinand trades the job of mayor for a bowler hat. The Posse owns the town now.'],
    [14, 'Attackers can come in from any side without using the gates.'],
    [18, 'Two splash towers up so far.'],
    [29, 'Shaped like a donut, so it could be hit from anywhere. So far nobody has bothered.'],
    [56, 'The third front. Li Na\'s battalion and some Semeru dwarves ring the edge of the hole.'],
    [69, 'The lava is coming in from the north, slowly.'],
    [73, 'Two gods have fought all over it. Only the Nest and Li Na\'s tower are left standing.'],
    [77, 'Donut\'s spell came down here. Nobody wants to talk about what it looks like.'],
    [79, 'Handed back to the NPCs on purpose. Mordecai thinks it can be joined on to the city.'],
    [85, 'Gone to floor 12 along with Larracos.']] },
  { id: 'pit', lab: [[1, 'Larracos, City of Dreams'], [70, 'Larracos under siege'], [85, 'The pit']], x: -.28, y: -.28, w: .56, h: .56, at: [at(75, .1)], ch: 1, get col() { return CH >= 85 ? '#33262e' : owner('city')[1]; }, conf: 'b', shape: disc(0, 0, HOLE), why: [[1, 'In the middle of all nine slices.'], [71, 'Carl jumps from ring 50 and has about a hundred metres to go sideways to reach the top edge. That makes the hole about half a mile across. Nothing in the book gives the size outright.']], notes: [
    [1, 'A city built down the sides of a funnel. It was full of sea water until a few days ago.'],
    [5, 'The bottom is still under water.'],
    [8, 'Sixty-six levels, counted from the bottom up. Each one is a wide ring with a street, joined by ramps like the ones off a motorway. Every other ramp down is rigged with explosives.'],
    [8, 'The water got up to level 39. Now it covers level 3.'],
    [8, 'One waterfall comes over the edge and goes down it in steps.'],
    [68, 'The war mages have the castle. When their half hour is up they get the city\'s towers as well.'],
    [71, 'More than a hundred towers open fire. Lava is coming over the edge.'],
    [77, 'Taken back. The towers have stopped.'],
    [85, 'The whole city has gone to floor 12.'],
    [86, 'What is left is a huge hole with a few safe room doors in its sides.']] },
];

const PLACES = [
  { id: 'cas', kind: 'castle', x: 0, y: 0, ch: 1, big: 1, out: 1, f: .12, lab: [[1, 'Larracos'], [85, 'The bottom of the pit']], conf: 'b', why: [[1, 'The castle everyone is here to take. It is at the very bottom, so it is the middle of the map.']], plan: 'fun', planCh: 1, notes: [
    [1, 'Team Retribution holds it. They are the NPCs, and they are finished with being scenery.'],
    [1, 'Nobody may attack the city until only four teams are left. Then whoever holds the throne room for six hours wins.'],
    [5, 'Built by the Semeru dwarves, and still under water. Samantha is sure her child is somewhere inside.'],
    [7, 'It stands on the thick roots the dwarves dug down to. They took that as a warning, and capped it.'],
    [68, 'War mages have walked in.'],
    [69, 'It is still under water. They can breathe it.'],
    [75, 'The water round it is turned to acid, then a digging machine knocks a hole in the floor and lets it out.'],
    [77, 'Li Na goes through it like a storm and the war mages leave by a portal.'],
    [78, 'Living wood cased in carved stone and gems, once. The wood has rotted, the roof is gone and the stones hardly hang together.'],
    [78, 'The war mages say they only came for the Scavenger\'s Daughter, who was hidden in here.'],
    [85, 'A dwarf finishes mending the statue in front. It is Ysalte, the dead goddess of the city, with a pickaxe on her shoulder.'],
    [86, 'Only a mat of dead roots as thick as elephants\' trunks, over a hole that goes a long way down.']] },
  { id: 'c1', kind: 'castle', x: C1[0], y: C1[1], ch: 1, out: 1, f: 14, lab: [[1, 'Bone Clan castle'], [14, 'The King\'s Point'], [61, 'The King\'s Point, blown up']], conf: 'b', why: [[1, 'From the printed map.'], [14, 'On top of a small rocky mountain.']], notes: [
    [1, 'Home of the orcs. King Rust and his son Stalwart run the team.'],
    [14, 'Built long ago and hard to reach. Lava runs round it now and then.'],
    [59, 'Louis\'s first bombs are for this place.'],
    [60, 'The bombs crack its shields so the dwarves below can stir up the lava. There was one more shield than anybody knew about, and the pressure has nowhere to go.'],
    [61, 'The mountain blows its top off. The throne room is still there, out in the open air, and the NPCs are standing in it.'],
    [86, 'Emberus is waiting in the crater.']] },
  { id: 'c2', kind: 'castle', x: C2[0], y: C2[1], ch: 1, out: 1, f: 14, lab: [[1, 'Operatic castle']], conf: 'b', why: [[1, 'From the printed map.']], notes: [
    [1, 'Home of the blobs.'],
    [35, 'It belongs to the orcs now, who were the nearest ally.'],
    [39, 'Boomer talks loudly about taking it. That is a code, and the real target is the nagas.']] },
  { id: 'c3', kind: 'castle', x: C3[0], y: C3[1], ch: 1, big: 1, out: 1, f: .5, lab: [[1, 'Princess Posse base'], [13, 'The FUPA']], conf: 'b', why: [[1, 'From the printed map.'], [12, 'On a small hill above a lake.'], [20, 'About ten miles from the border on each side.']], plan: 'fup', planCh: 13, notes: [
    [1, 'Nothing here yet but a mark on the map.'],
    [12, 'Hundreds of former crawlers are building a wall round it. There are watchtowers, and a door twenty feet high that was hung badly.'],
    [13, 'The Fortress of Unyielding Power and Authority. Donut wants a word about the initials.'],
    [13, 'Long halls with murder holes run in to a throne room twenty feet square, with no throne. An ogre with bombs under his clothes is waiting outside the flag room. He dies before he can use them.'],
    [29, 'It has grown round the bait shop, and is five or six times the size of the Prism\'s castle.'],
    [30, 'One way in. Everyone still inside defends it from the front step.'],
    [40, 'Pink now.'],
    [55, 'Under it, Justice Light has built one long trap for anybody who comes for the throne.'],
    [59, 'Thousands of Dream soldiers appear outside.'],
    [65, 'Demons are getting up out of the dead, mostly among the attackers.'],
    [86, 'The small trap in the middle of the big one was never meant for the throne room. It reaches into more than one world at a time.'],
    [87, 'Justice Light stays behind and cuts a piece of string.']] },
  { id: 'c4', kind: 'castle', x: C4[0], y: C4[1], ch: 1, out: 1, f: 10, lab: [[1, 'Naga castle'], [55, 'Empty naga castle']], conf: 'b', why: [[1, 'From the printed map.'], [22, 'About eight miles from the Posse\'s border, and oddly close to Shanty Town. Every other team built as far from the edges as they could.']], notes: [
    [1, 'Home of the Blood Sultanate.'],
    [22, 'Built on solid rock so nobody can dig up into it. Their ruler, the Sepsis Whore, has never once been caught in here.'],
    [45, 'Prepotente has already killed most of the army in its barracks, all on his own.'],
    [47, 'The sluggalos drive in circles on the grass a mile north of it.'],
    [48, 'Elle and Imani walk in with some of the dancers. Almost empty. The guards that are left all worship Emberus.'],
    [50, 'They have the throne room. The ruler and her guards have gone to a god\'s temple, by magic, to wait it out.']] },
  { id: 'c5', kind: 'castle', x: C5[0], y: C5[1], ch: 1, out: 1, f: 10, lab: [[1, 'Prism castle'], [27, 'Former Prism castle']], conf: 'b', why: [[1, 'From the printed map.'], [25, 'Just under thirty miles by air from the southern trenches.']], plan: 'pri', planCh: 25, notes: [
    [1, 'Home of the saccathians.'],
    [25, 'More of a small warehouse than a castle, with three guards outside. Everyone else is at the front.'],
    [26, 'D\'Nadia dies in her throne room. Mongo gets the credit.'],
    [28, 'Her rhinoceros guard works for Carl now. They take what they can carry and leave traps behind.']] },
  { id: 'c6', kind: 'castle', x: C6[0], y: C6[1], ch: 1, out: 1, f: 12, lab: [[1, 'Dream castle'], [63, 'Dream castle, flattened']], conf: 'b', why: [[1, 'From the printed map.']], notes: [
    [1, 'Home of the elves. Epitome Tagg is their warlord.'],
    [59, 'Nearly the whole army has jumped to the FUPA. A god called Meatus turns up beside the empty castle, and a second god comes after him.'],
    [61, 'NPCs come up through the floor and take the throne room.'],
    [63, 'It falls down under three fighting gods. Whoever is in the throne room holds on.'],
    [79, 'Tran\'s battalion stands guard round what is left while the clock runs.'],
    [84, 'Everyone is called off. Tagg dies in a tent at the bottom of Larracos instead.']] },
  { id: 'c7', kind: 'castle', x: C7[0], y: C7[1], ch: 1, out: 1, f: 10, lab: [[1, 'Lemig castle'], [17, 'The Sugar Cube']], conf: 'b', why: [[1, 'From the printed map.']], plan: 'lem', planCh: 17, notes: [
    [1, 'Home of the Lemig Sortion. Their warlord is a big furry caterpillar.'],
    [17, 'The white high elf castle from floor 6. Carl wakes up in the queen\'s ballroom near the top, and nearly everyone else in it is dead.'],
    [18, 'Three teams argue about it in her private kitchen.'],
    [19, 'The caterpillar kills himself and his team is out. The ceasefire goes with him.']] },
  { id: 'c8', kind: 'castle', x: C8[0], y: C8[1], ch: 1, out: 1, f: 8, lab: [[1, 'Madness castle'], [68, 'Madness castle, burning']], conf: 'b', why: [[1, 'From the printed map.'], [63, 'Five kilometres from the edge of the woods.']], plan: 'mad', planCh: 67, notes: [
    [1, 'Home of the Viceroys, who like to take people apart to see how they work.'],
    [8, 'Their leader, Architect Houston, has an operating theater next to the throne room. No spy has ever got into it.'],
    [64, 'Hundreds of missiles land on it and its shield goes out.'],
    [67, 'About as big as a supermarket, with the barracks buried in the ground around it. Carl gets in through a roller door at the back.'],
    [68, 'Houston dies on his own operating table. Burcu, whom Carl was trying to save, dies next to it.'],
    [68, 'That leaves four teams, so the last phase begins.']] },
  { id: 'c9', kind: 'castle', x: C9[0], y: C9[1], ch: 1, out: 1, f: 8, lab: [[1, 'Reaver castle'], [80, 'Reaver castle, gone']], conf: 'b', why: [[1, 'From the printed map.']], plan: 'rea', planCh: 79, notes: [
    [1, 'Home of the machine people.'],
    [59, 'Something big is flying in circles above it.'],
    [63, 'It is a bleached drake, a kind of dragon that works with gravity. Boomer starts his attack on the front door.'],
    [66, 'The drake tears Louis\'s airship in half, and he comes down right on top of the castle.'],
    [68, 'He is alone in there with a lot of small robot dogs.'],
    [79, 'Their warlord, Fang, is almost all machine and can change his shape. It looks like nobody is home.'],
    [79, 'The castle could be a plastic toy fortress with the front snapped off. Inside, the halls keep moving.'],
    [80, 'The robot dogs had small nuclear bombs in them. One or two go off, and the castle comes down in pieces.'],
    [80, 'Fang had been hiding inside the drake.']] },
];

PLACES.push(
  // Larracos
  { id: 'all', gone: 85, min: 14, kind: 'stairs', x: ringAt(9, 108)[0], y: ringAt(9, 108)[1], ch: 1, big: 1, f: .12, lab: [[1, 'Muddy alley']], conf: 'w', why: [[1, 'One of the lowest levels, because it had only just been drained.'], [8, 'When Carl comes down through level 9 he sees it is the part where they began. Which side of the ring is a guess.']], notes: [
    [1, 'Stone walls, a swollen door and a very dead shark. Donut lands in it face first.'],
    [1, 'There is a broken railing at the end, and then the drop.']] },
  { id: 'bot', gone: 85, min: 14, kind: 'safe', x: ringAt(9, 80)[0], y: ringAt(9, 80)[1], ch: 2, f: .12, lab: [[2, 'Safe room']], conf: 'g', why: [[2, 'Close to where they landed.'], [8, 'Level 9 has a few bars that are true safe rooms.']], notes: [
    [2, 'They open a wall of boxes in the guild. Donut gets a camouflage suit that she does not appreciate.'],
    [5, 'Louis, Katia and others landed much higher up, at the college.']] },
  { id: 'col', gone: 85, min: 14, kind: 'sign', x: ringAt(50, 197)[0], y: ringAt(50, 197)[1], ch: 7, big: 1, f: .2, lab: [[7, 'College of Larracos']], conf: 'w', why: [[7, 'About three quarters of the way up the funnel.'], [8, 'It takes up a third of level 50. From here the waterfall is across the way, so it is on the opposite side from the river.']], notes: [
    [7, 'Tall colored towers, an observatory and a lecture hall with a glass ceiling, all untouched by the flood.'],
    [7, 'The safe room is a round cafeteria at the top of a white tower wrapped in flowers. A long spiral stair goes down to the courtyard.'],
    [7, 'The arts district starts right outside the gates.'],
    [70, 'The NPCs still hold it. Dwarves are fighting at the front gate, and city tower number 22 is about to switch on next door.'],
    [71, 'Everyone is stuck in here once the towers start.']] },
  { id: 'lv4', gone: 85, min: 14, kind: 'sign', x: ringAt(35, 292)[0], y: ringAt(35, 292)[1], ch: 8, f: .2, lab: [[8, 'Trap guild']], conf: 'w', why: [[8, 'On level 35, where the buildings get rougher. Which side is a guess.']], notes: [[8, 'Open, although the shop beside it is not.'], [8, 'Above it, level 49 is homes and 45 is clothes shops.']] },
  { id: 'pic', gone: 85, min: 14, kind: 'sign', x: ringAt(9, FALL)[0], y: ringAt(9, FALL)[1], ch: 8, big: 1, f: .12, lab: [[8, 'Piccadilly Theater'], [71, 'Piccadilly, bombed']], conf: 'b', why: [[8, 'On level 9, right under the waterfall.']], notes: [
    [8, 'The waterfall lands on its roof. One stone frog swallows all of it and the next one spits it over the edge.'],
    [8, 'Being cleaned up for one last show. The balcony is shut because of jellyfish.'],
    [70, 'The machine that makes the war mages\' ghouls is inside. Donut can only see it reflected in the building opposite.'],
    [71, 'Carl drops everything he has on it from above. The ghouls stop, and so does a good part of the lower city.']] },
  { id: 'des', gone: 85, min: 14, kind: 'club', x: ringAt(4, 300)[0], y: ringAt(4, 300)[1], ch: 8, big: 1, f: .1, lab: [[8, 'Desperado Club']], conf: 'w', why: [[8, 'On level 4, just above the water. Which side is a guess.']], plan: 'des', notes: [
    [8, 'A square concrete box on pillars. The way in is a bar called the Headlamp Colonnade.'],
    [9, 'A panel behind the kitchen leads to the manager\'s office. He is really Juice Box, who runs the NPC army.'],
    [10, 'Carl and Donut are banned, so Louis marries Juice Box in the bar by the door.'],
    [36, 'Carl is pulled into an office in the club to talk to a liaison.'],
    [37, 'A hyena bartender they last saw on floor 4 comes in. It is the AI, and it answers to nobody now.'],
    [76, 'The merchant who has the Gate of the Feral Gods is in the hidden market downstairs.'],
    [82, 'The sluggalos have got it back.']] },
  { id: 'fal', gone: 85, min: 14, kind: 'sign', x: at(FALL, HOLE - .004)[0], y: at(FALL, HOLE - .004)[1], ch: 8, f: .2, lab: [[8, 'Waterfall'], [70, 'Dry waterfall'], [71, 'Lava coming in']], conf: 'w', why: [[8, 'Across the way from the college. It has to be on the north side, where the river comes in on the printed map.']], notes: [
    [8, 'It drops one level, runs in a channel, and drops again.'],
    [56, 'The river from the orcs\' mountains feeds it.'],
    [70, 'It has stopped.'],
    [71, 'The rim cracks and lava spreads over levels 66 and 65 on this side.'],
    [74, 'It has been turned to fill the upper rings first. That buys the college some time.'],
    [77, 'Mostly frozen.']] },
  { id: 'jum', gone: 85, min: 14, kind: 'sign', x: ringAt(64, 162)[0], y: ringAt(64, 162)[1], ch: 71, f: .2, lab: [[71, 'Where Carl lands']], conf: 'w', why: [[71, 'Level 64, the third ring down, on the side away from the lava.']], notes: [[71, 'He goes straight up from the college with a potion, runs across thin air and falls short, onto somebody\'s tin roof. Then it is up a pipe and over the rooftops with a tower shooting at him.'], [71, 'Level 65 is shops, and 66 is barracks.']] },
  { id: 'dig', min: 14, kind: 'sign', x: ringAt(3, 262)[0], y: ringAt(3, 262)[1], ch: 78, f: .1, lab: [[78, 'Digging machine'], [85, 'The digger\'s hole']], conf: 'w', why: [[78, 'It has taken out a piece of levels 2 and 3, off to one side of the castle.']], notes: [[78, 'A box as big as a god, covered in spinning wheels and drills. It let the water out, and now it is parked.'], [86, 'Gone to floor 12 with everything else.']] },
  { id: 'ten', min: 14, kind: 'camp', x: TENT[0], y: TENT[1], ch: 78, big: 1, f: .1, lab: [[78, 'Hospital tent']], conf: 'w', why: [[78, 'Beside the castle at the very bottom.']], notes: [
    [78, 'Bucket Boy, who used to work at the strip club, runs it now.'],
    [82, 'Kiwi gives birth to Mongo\'s twins. They have beaks and fur.'],
    [84, 'Louis gets a new heart and lungs, from the body that was meant for Samantha. Mongo eats the old ones, which had Epitome Tagg in them.'],
    [86, 'Still standing after the city has gone. The goddess of childbirth comes for Katia here, and the CEO who was driving her does not leave.'],
    [86, 'Katia is human again, and pregnant, and gone. That sends her up to the surface, where the children are.']] },
  { id: 'dwn', min: 14, kind: 'down', x: -.03, y: -.028, ch: 85, big: 1, f: .12, lab: [[85, 'Stairwells to floor 10']], conf: 'b', also: [[.036, .03], [-.034, .024], [.006, -.044], [.046, -.008]], why: [[84, 'Rosetta says there will be several, in a ring round where the castle is.'], [86, 'And there are. How many is a guess.']], notes: [[85, 'They open about ten seconds after the war is won.'], [86, 'Everyone still here goes down one of these.'], [87, 'Carl and Donut are the last to leave, with a minute on the clock.']] },
  // Shanty Town
  { id: 'pos', gone: 85, min: 14, kind: 'sign', x: POSS[0], y: POSS[1], ch: 18, f: .2, lab: [[18, 'Possum Envy']], conf: 'w', why: [[18, 'A bar right on the edge of the Reavers\' border.']], notes: [[18, 'Lucia Mar is in there drinking, with her dog. A recruiter nearly loses his head.']] },
  { id: 'clk', gone: 85, min: 14, kind: 'sign', x: CLOCK[0], y: CLOCK[1], ch: 40, big: 1, f: .15, lab: [[40, 'Clock tower']], conf: 'w', why: [[50, 'In sight of the Temple of the Dagda.'], [57, 'Round the bend from the Nest.'], [40, 'Somewhere in the ring. The side is a guess.']].sort((a, b) => a[0] - b[0]), notes: [
    [40, 'Nearly finished.'],
    [50, 'It is a synergy tower, which needs somebody inside with the right kind of magic.'],
    [50, 'Li Na is up there with wires hanging off the hands of the clock. It carries her aura as far as the wires reach.'],
    [73, 'Still standing when almost nothing else is.'],
    [76, 'She builds a net of chains from it, all across the wreck of the town.']] },
  { id: 'dag', gone: 85, min: 14, kind: 'club', x: DAGDA[0], y: DAGDA[1], ch: 50, big: 1, f: .12, lab: [[50, 'Temple of the Dagda'], [57, 'Burnt temple']], conf: 'w', why: [[50, 'A small plain building among the shacks, close enough to the clock tower to run wires to it.']], plan: 'van', notes: [
    [50, 'Harp music, stained glass and a huge pot of stew. The back door is the way into Club Vanquisher. There are only two on this floor, and the other is down in the city.'],
    [51, 'They get into the lobby with a disguise and some cherry cobbler. Li Na\'s aura comes in along the wires, and the guards who come running tear themselves apart.'],
    [52, 'Upstairs, past the shops and guilds, one carved door leads to every temple there is. The address they want is 453.'],
    [53, 'It is a trap. The god himself is at the table.'],
    [54, 'Carl sets off his bombs while he cannot die. It throws him and the naga princess back out through the door, and one of the slugs finishes her with a hatchet.'],
    [55, 'Dozens of gods walk out behind them. A hidden map maker shows the way out, through a toilet stall in the temple.'],
    [57, 'Still smoking. Carl is banned from this club as well.']] },
  { id: 'nes', gone: 85, min: 14, kind: 'sign', x: NEST[0], y: NEST[1], ch: 50, big: 1, f: .2, lab: [[50, 'Where the Nest will go'], [56, 'The Nest']], conf: 'w', why: [[50, 'Right on the edge of the hole.'], [70, 'Carl can see it above him from the college, and Donut can jump straight down to there. So it is on the college\'s side.'], [71, 'The lava is over on the other side.']], plan: 'nes', planCh: 56, notes: [
    [50, 'The most expensive tower on the list. It only works in the next phase.'],
    [56, 'Gray granite, and the tallest thing on the floor outside the city. From the top Donut can see the whole battlefield, and the whole battlefield can see her.'],
    [59, 'She shoots from up here for hours.'],
    [61, 'It makes the very worst class of spells stronger. Donut knows several.'],
    [71, 'Lucia Mar has got in, and the guards on the lower floors are dead. Donut turns the stairs into a ramp and rolls barrels down it.'],
    [72, 'The fight ends outside the front door. Rend saves Mongo and kills the dog.'],
    [75, 'Down to a few percent, with a net round it that will not let Donut out.'],
    [76, 'She casts the one they hoped she would not have to. It works.'],
    [79, 'Ferdinand is in charge of mending it.']] },
  { id: 'bri', gone: 85, min: 14, kind: 'sign', x: at(150, .312)[0], y: at(150, .312)[1], ch: 57, f: .12, lab: [[57, 'Brig']], conf: 'b', why: [[57, 'At the foot of the clock tower, just outside the burnt temple.']], notes: [[57, 'Full of prisoners until Li Na came by. One is left.'], [58, 'The last naga offers Earth a treaty and five huge ships. Carl kills him.']] },
  { id: 'har', gone: 78, min: 14, kind: 'mob', x: at(184, .53)[0], y: at(184, .53)[1], ch: 70, big: 1, f: .3, lab: [[70, 'Harpocrates']], conf: 'w', why: [[70, 'At the edge of town, a few hundred metres from the Nest. He came up from the Dream\'s land, which is this side.']], notes: [
    [70, 'The god of silence, enormous and very angry. Two changelings dressed as temple ogres stand in front of him, and he will not step over them.'],
    [71, 'Up close he is taller than the Nest.'],
    [72, 'Li Na throws a potion at him and he is hers.'],
    [73, 'He beats another feral god to death with a ball made of about eighty thousand people. They are fine.'],
    [77, 'He goes, promising that Donut will pay for this.']] },
  // home
  { id: 'bai', min: 12, kind: 'safe', x: BAIT[0], y: BAIT[1], ch: 12, big: 1, f: .3, lab: [[12, 'Bait Shop'], [32, 'Bait shop, buried']], conf: 'w', why: [[12, 'By the lake at the bottom of the hill, close enough for the castle to be built round it. The direction is a guess.']], notes: [
    [12, 'A wooden shack with a safe room behind the door. Everything else is going to be built round it.'],
    [29, 'Now it is inside the castle. Somebody from the Reavers must have used this door before the Posse had it, so they can come in through it too.'],
    [32, 'Pulled down on purpose before somebody sends a bomb through.']] },
  { id: 'lak', min: 12, kind: 'sign', x: LAKE[0], y: LAKE[1], ch: 12, f: .3, lab: [[12, 'Small lake']], conf: 'w', why: [[12, 'Just past the bait shop.']], notes: [[12, 'They are cutting a channel up to it.'], [14, 'The only water worth the name in the Posse\'s slice.']] },
  { id: 'hos', min: 12, kind: 'camp', x: C3[0] - .1, y: C3[1] - .06, ch: 16, f: .3, lab: [[16, 'Field hospital']], conf: 'g', why: [[16, 'Inside the base, and not in a safe room.']], notes: [[16, 'Carl and Katia both go under here, to deal with what is inside their heads.'], [17, 'Katia is still in her bed. Carl is not in his.']] },
  { id: 'bar', min: 12, kind: 'sign', x: BARR[0], y: BARR[1], ch: 30, f: .3, lab: [[30, 'Barracks']], conf: 'w', why: [[30, 'Across from the castle\'s only door.'], [31, 'On the lip of the hill, to spoil a straight shot at that door.']], notes: [
    [30, 'New, and covered in murals. Reaver paratroopers are at the bottom of the hill behind it, and Donut sends Tina over the top.'],
    [31, 'The robots at the bottom are priming their own bombs. Carl sets them all off at once.']] },
  { id: 'arm', min: 12, kind: 'mob', x: C3[0] + .08, y: C3[1] + CAMP + .31, ch: 32, big: 1, f: .5, lab: [[32, 'The northern army'], [35, 'Where the army was']], conf: 'w', why: [[32, 'About half a kilometre from the edge of camp, on the north side.']], notes: [
    [32, 'So many of them that they fill the horizon. King Rust has come in person, on a swamp yak.'],
    [34, 'His head comes off and they all charge.'],
    [35, 'A former crawler called Volteeg fills his own tank with explosives and sets it off in the middle. More than ten thousand die, and the blobs\' warlord with them.']] },
  { id: 'par', min: 12, kind: 'sign', x: PARLEY[0], y: PARLEY[1], ch: 33, big: 1, f: .3, lab: [[33, 'Parley']], conf: 'w', why: [[33, 'At the end of the one road out, halfway to the enemy.']], notes: [
    [33, 'Donut rides out on a white rhinoceros. The king is crying.'],
    [34, 'He says his daughter is about to blow up everything, dungeon and all. Then Rosetta comes up out of the ground with a whip that he will remember.'],
    [35, 'The ground opens and they all drop into a tunnel as wide as a road.']] },
  // the northern and southern fronts
  { id: 'ngt', kind: 'gate', x: NG[0], y: NG[1], ch: 14, out: 1, f: 3, lab: [[14, 'Northern gate'], [56, 'Northern gate, open country']], conf: 'w', why: [[14, 'One of two places where armies may cross. It is where the enemy is camped.'], [20, 'About ten miles from the base. Drawn at the nearest point on the border.']], notes: [
    [14, 'A gap one kilometre wide. A hundred thousand troops are waiting for it to open.'],
    [20, 'Florin and Katia are in the trenches here.'],
    [27, 'It is not going to hold.'],
    [29, 'It breaks. The army goes round Florin and heads for the FUPA.'],
    [46, 'This time Florin is the one going north.']] },
  { id: 'sgt', kind: 'gate', x: SG[0], y: SG[1], ch: 14, out: 1, f: 1, lab: [[14, 'Southern gate'], [21, 'No man\'s land']], conf: 'w', why: [[14, 'The other crossing, into the nagas\' land.'], [20, 'About ten miles from the base over gently rolling plains. Drawn at the nearest point on the border.']], plan: 'tre', planCh: 21, notes: [
    [14, 'Ten thousand on the other side, with artillery.'],
    [21, 'Two hundred and fifty metres of mud, traps and fog between the front trenches. About a thousand living bombs come rolling out of the smoke, each as big as a small car.'],
    [23, 'Two thousand go over the top, with music and flashing lights to blind the other side.'],
    [24, 'They use trench scrolls to dig right into the enemy line.'],
    [25, 'Won.'],
    [56, 'Tran still holds this line, although the land in front of it now belongs to the Posse.']] },
  { id: 'ptr', min: 14, kind: 'camp', x: sf(-.16, TR[0])[0], y: sf(-.16, TR[0])[1], ch: 21, f: .35, lab: [[21, 'Posse trenches']], conf: 'w', why: [[21, 'On the home side of the gap, with fallback lines behind.']], notes: [[21, 'Twelve feet deep, with scaffolding to shoot from. Tran runs the place.'], [22, 'The lines behind it are joined by tunnels that can be dropped.']] },
  { id: 'mid', min: 14, kind: 'mob', x: sf(.1, TR[2])[0], y: sf(.1, TR[2])[1], ch: 25, f: .35, lab: [[25, 'The middle trench']], conf: 'b', why: [[22, 'The enemy has three trenches, each about a hundred metres behind the last.'], [25, 'The second of the three.']], notes: [[25, 'Two spies fill it with water, turn the water to acid and hide it with an illusion. Then the enemy retreats into it.']] },
  { id: 'art', min: 6, kind: 'mob', x: sf(.1, .85)[0], y: sf(.1, .85)[1], ch: 22, f: .8, lab: [[22, 'Dream artillery'], [29, 'Wrecked artillery']], conf: 'w', why: [[22, 'On small hills just south of the naga trenches. The distance is a guess.']], notes: [[22, 'About forty big catapults that can hit anything in the Posse\'s slice, and dozens of small ones for the trenches.'], [29, 'Smashed, after the assault.']] },
  { id: 'zeb', min: 6, kind: 'camp', x: sf(-.1, 1.35)[0], y: sf(-.1, 1.35)[1], ch: 22, f: .8, lab: [[22, 'Zebra riders']], conf: 'w', why: [[22, 'On another hill, further south.']], notes: [[22, 'Fifty of them in reserve, and twenty tanks nearby that never move.']] },
  // the woods
  { id: 'bur', gone: 32, kind: 'safe', x: DOCK[0], y: DOCK[1], ch: 15, f: 2.5, lab: [[15, 'Buried safe room']], conf: 'w', why: [[15, 'About 1.5 miles from the skunks, found while looking for a place to hide an airship. Which way is a guess.']], notes: [[15, 'The door is underground. Imani\'s team found it.']] },
  { id: 'sku', gone: 32, kind: 'mob', x: SKUNK[0], y: SKUNK[1], ch: 15, f: 2.5, lab: [[15, 'Skunk ball']], conf: 'w', why: [[15, 'In the woods along the rim, on the Posse\'s side. Where along the edge is a guess.']], notes: [[15, 'A ball of angry animals twenty feet high, left over from another floor, going round and round. It is full of skunks. Donut finds out.']] },
  { id: 'a52', kind: 'camp', x: DOCK[0], y: DOCK[1], ch: 32, big: 1, f: 3, lab: [[32, 'Area 52']], conf: 'w', why: [[32, 'In the woods, with a safe room of its own. The buried safe room was found while looking for this base, so it is drawn as the same spot.']], notes: [
    [32, 'A second, secret base for the airships.'],
    [59, 'Carl and Samantha leave from here with Louis. Two of the children have stowed away.'],
    [60, 'Most of the missiles are fired from here, fifteen hundred of them.'],
    [61, 'The airship limps back on three propellers to be mended.']] },
  // the big day
  { id: 'psh', kind: 'safe', x: C5[0] + .1, y: C5[1] - .5, ch: 29, f: 3, lab: [[29, 'Shack with a safe room']], conf: 'b', why: [[29, 'Just south of the Prism\'s castle.']], notes: [[29, 'Much like the bait shop at home. Carl and Donut use it to get back in one step, and leave a landmine at the door.']] },
  { id: 'rvl', kind: 'mob', x: DROP[0], y: DROP[1], ch: 61, out: 1, f: 6, lab: [[61, 'War mages']], conf: 'w', why: [[61, 'In the Reavers\' woods, where Elle was waiting with the portal.']], notes: [
    [61, 'The orc warlord drops in with a crowd of his own war mages, and they are killing him.'],
    [62, 'They take the Gate of the Feral Gods out of Elle\'s hand and go. The portal is still open, so Carl and Elle go through.'],
    [63, 'It lets out a feral god called Yarilo, and stays shut after that.'],
    [64, 'Yarilo only wants a word with Samantha.']] },
  { id: 'yar', kind: 'mob', x: YAR[0], y: YAR[1], ch: 66, f: 5, lab: [[66, 'Yarilo gives up']], conf: 'b', why: [[66, 'Louis sees him sitting a mile west of the castle.']], notes: [[66, 'He has stopped chasing Samantha.'], [69, 'A war mage gets to him first. Now he fights for them.']] },
  { id: 'edg', kind: 'sign', x: EDGE[0], y: EDGE[1], ch: 63, big: 1, f: 6, lab: [[63, 'Edge of the woods']], conf: 'w', why: [[63, 'Five kilometres from the castle, at the edge of the woods above it.']], notes: [
    [63, 'Carl and Elle come out of the portal here and call the others in.'],
    [64, 'They have been seen, and half the army is coming.'],
    [65, 'Three thousand soldiers arrive behind them. Carl\'s mind is attacked from every side, and he finds he is standing on a root.'],
    [65, 'Then a goddess casts a spell. Nearly everyone on the floor freezes and flies off to the south-east.']] },
  { id: 'bea', kind: 'sign', x: BEAM[0], y: BEAM[1], ch: 64, f: 5, lab: [[64, 'Rainbow light']], conf: 'w', why: [[64, 'About a mile deeper into the woods.']], notes: [[64, 'Osvaldo\'s memorial crystal has lit up on its own and he cannot put it away. The trees grow where it shines on them.']] },
  { id: 'cor', kind: 'mob', x: FIELD[0], y: FIELD[1], ch: 64, f: 6, lab: [[64, 'The second force'], [65, 'Field of bodies']], conf: 'w', why: [[64, 'Ten kilometres from Carl, coming from Shanty Town with the castle in between.']], notes: [
    [64, 'Bodi\'s battalion is here to draw the enemy out, and to seed the field with something for Donut.'],
    [65, 'The seeds are dead bodies, thousands of them. The enemy has gone the other way, so they are wasted.'],
    [69, 'Not wasted after all. Donut rolls the ball here and brings the skins to life, to look for enemies inside it.']] },
  { id: 'pil', gone: 70, kind: 'mob', x: PILE[0], y: PILE[1], ch: 66, big: 1, out: 1, f: 6, lab: [[66, 'The pile']], conf: 'b', why: [[66, 'Next to the Dream\'s castle, where the goddess is.'], [65, 'Carl points south-east from the woods.']].sort((a, b) => a[0] - b[0]), notes: [
    [66, 'Everyone who was out of doors, friend and enemy, stacked in a heap and wide awake. Carl guesses eighty thousand.'],
    [66, 'Donut turns the heap into one enormous ball and drives it away. She gets two gods in it by accident.']] },
  { id: 'shd', kind: 'safe', x: SHED[0], y: SHED[1], ch: 69, f: 3, lab: [[69, 'Safe room by the castle']], conf: 'w', why: [[69, 'Just down the hill from the Madness\'s castle.']], notes: [[69, 'A small building. From here it is one door to the college in Larracos, and a good thing too.']] },
  { id: 'esp', kind: 'safe', x: STAND[0], y: STAND[1], ch: 82, f: 6, lab: [[82, 'Espresso stand']], conf: 'g', why: [[82, 'The nearest safe room to the Reavers\' castle, in the middle of nowhere.']], notes: [[82, 'They have to dig the door out of the ash and earth. Then it is one step to the bottom of Larracos.']] },
  { id: 'emb', kind: 'mob', x: C1[0] + 1.6, y: C1[1] - 1.4, ch: 84, big: 1, out: 1, f: 10, lab: [[84, 'Emberus']], conf: 'b', why: [[84, 'On the far side of the map.'], [86, 'In the volcano, where Carl expected him to be.']], notes: [
    [84, 'Samantha has let slip that she had a part in the death of his son. He has come for her, and in sixty-six minutes he will burn the floor.'],
    [86, 'Carl throws her to him, to buy a few minutes.'],
    [87, 'She talks him into dropping her in the crater.'],
    [87, 'He sets the floor on fire.']] },
  { id: 'out', kind: 'world', x: -56, y: 60, ch: 11, out: 1, big: 1, f: 14, lab: [[11, 'Outside the dungeon']], conf: 'b', why: [[11, 'Not on this floor. Parked here so you can tap it.']], notes: [
    [11, 'Fifty thousand former crawlers have come in, on an old garbage ship they turned into a liner. The other eight teams got about 150,000 hired soldiers between them.'],
    [19, 'On Christmas morning Carl was given a switch that would have ended the AI and everybody with it. There was a second one, and he used that. It sets the AI free.'],
    [34, 'An orc princess is flying at the station that can blow the whole thing up. Carl already knows that the bomb is dead.'],
    [68, 'Rosetta has done what she came to do. The ship outside has a yacht to shoot down, and the money will buy two very big ships.'],
    [82, 'Warships in orbit are shooting at each other.'],
    [86, 'Victory is running the Syndicate now, for the moment. Katia is on the surface.'],
    [88, 'The yacht was full of orc children. The captain who shot it writes poems and feels nothing.'],
    [88, 'The former crawlers are back on their ship, with weapons that should only work near the center of the galaxy. They mean to carry on.'],
    [88, 'A star has blown up in a mantis system. At a fuel station by the way into our system, a goddess has walked in off the road.']] },
  { id: 'und', kind: 'world', x: 55, y: -40, ch: 85, out: 1, big: 1, f: 14, lab: [[85, 'The floors below']], conf: 'b', why: [[85, 'Not on this floor. Parked here so you can tap it.']], plan: 'dee', notes: [
    [85, 'Larracos and Shanty Town land on floor 12, on a hill above miles of cotton fields, where the gods hold court. The people in it get to live.'],
    [86, 'It came down on somebody\'s nuns, and now there are zombies.'],
    [87, 'The Nothing is a place between the floors where unwanted things are kept. Justice Light has broken it, and it is draining into three floors at once.'],
    [87, 'On floor 18, Scolopendra has woken up.'],
    [88, 'Floor 10 is a race. You pick something to ride, and you do not want to come in last.']] },
);

const STORY = [
  [1, 'They land in a wet alley near the bottom of Larracos with sixty hours of ceasefire on the clock.', 'all'],
  [1, 'Eight of the other teams have agreed to kill Carl and Donut\'s team and the NPCs first. Donut takes the NPCs\' offer of a truce.'],
  [2, 'A wall of boxes in the guild, and a new class for Donut.', 'bot'],
  [5, 'Carl has a pet. It is round, it giggles and it has one tooth.', 'bot'],
  [6, 'Louis has won an airship. Any safe room with sky above it can be its hangar.'],
  [7, 'Out through the college, to sign people up on the way down.', 'col'],
  [8, 'Forty-six levels on foot with a dwarf called Arief for a guide.', 'pic'],
  [9, 'Juice Box is waiting behind a bar. She wants the alliance sealed with a wedding.', 'des'],
  [10, 'Louis is married, and the Posse owns Shanty Town.', 'des'],
  [12, 'First look at home: a shack, a lake and hundreds of strangers building a wall for them.', 'bai'],
  [13, 'The castle, its name, and the first attempt on their lives in it.', 'c3'],
  [14, 'The war map. A hundred thousand on one border and ten thousand on the other.', 'c3'],
  [15, 'A ball of skunks in the woods at the edge of the map.', 'sku'],
  [16, 'Carl lies down in the hospital to get the spider out of his head.', 'hos'],
  [17, 'He wakes up in another team\'s castle. The spider has been busy.', 'c7'],
  [19, 'The Lemigs are out, and the war starts nearly a day early.', 'c7'],
  [20, 'Back home, then ten miles south with the shooting already going on.', 'sgt'],
  [21, 'The front line.', 'ptr'],
  [23, 'Over the top.', 'sgt'],
  [25, 'The trench is theirs, and nobody is watching the Prism\'s castle. Louis flies them there.', 'c5'],
  [27, 'The Prism are out.', 'c5'],
  [29, 'Home through a shack, just in time to be attacked from the inside.', 'psh'],
  [31, 'The base is still theirs. That was the small fight.', 'bar'],
  [33, 'The orc king wants to talk.', 'par'],
  [35, 'The king is dead, the blobs are out, and Carl is in a tunnel. Then he is not.', 'par'],
  [37, 'A drink with the AI.', 'des'],
  [39, 'The other teams are not friends any more. Time to go after the nagas.'],
  [42, 'All the warlords in one room, on camera.'],
  [45, 'Carl comes back in Shanty Town and runs for the temple.', 'clk'],
  [51, 'Into Club Vanquisher.', 'dag'],
  [54, 'The princess is dead.', 'dag'],
  [55, 'The nagas are out, and Donut and Katia are free of an old curse.', 'dag'],
  [56, 'Two hours until anything goes. The Nest is finished.', 'nes'],
  [58, 'One last naga.', 'bri'],
  [59, 'Four attacks at once. Carl\'s is the Madness, and he hitches a lift with the bombs.', 'a52'],
  [61, 'The mountain goes up with them right above it. Carl jumps into the Reavers\' woods.', 'rvl'],
  [62, 'The orcs are out, and somebody has stolen the gate.', 'rvl'],
  [63, 'Through the portal to the woods above the Madness.', 'edg'],
  [66, 'Almost everybody he knows has flown off into a pile on the other side of the map. He goes on with a stripper, a shark, a slug and a yak.', 'c8'],
  [68, 'The Madness are out. Li Jun has died leading a god away from Donut.', 'c8'],
  [69, 'The city is open, and the war mages are already in the throne room.', 'shd'],
  [70, 'One door to the college, with thirteen minutes to go.', 'col'],
  [71, 'Lucia Mar is in Donut\'s tower. Carl jumps.', 'nes'],
  [73, 'Up to the top, because he does not want to be anywhere else.', 'nes'],
  [76, 'Donut ends it for two armies at once.', 'nes'],
  [78, 'Down at the bottom, sweeping up.', 'cas'],
  [79, 'Out again to fetch Louis.', 'c9'],
  [80, 'The Reavers are out.', 'c9'],
  [82, 'Two babies, and a warlord hiding in Louis\'s chest.', 'ten'],
  [84, 'Emberus is here and there is an hour left. Katia eats the orchid.', 'ten'],
  [85, 'The city leaves with the people in it, and the Princess Posse have won Faction Wars.', 'cas'],
  [86, 'Katia is gone.', 'ten'],
  [87, 'Down to floor 10.', 'dwn'],
  [88, 'Carl\'s lawyer has some offers. He turns them down.'],
];

const RULES = [
  [1, 'Ten teams: nine attackers in slices round the city, and the NPCs in the middle.'],
  [1, 'A team is out if its warlords die, or if somebody holds its throne room for six hours.'],
  [1, 'While the ceasefire lasts, the whole city works like a safe room.'],
  [1, 'The city stays shut to attackers until four teams are left. After that, six hours in its throne room wins. The NPCs win if they hold on for a week.'],
  [1, 'The floor lasts thirty days, or ninety hours after somebody wins.'],
  [1, 'There are 293 stairwells. They open when the war is won, or when thirty hours are left.'],
  [1, 'Anyone who has not joined an army by the end of the ceasefire can be made to fight for one.'],
  [6, 'An airship can park above any safe room that has open sky over it.'],
  [12, 'Once the fighting starts nobody can hide in a safe room. Time inside runs down, and killing tops it up again.'],
  [13, 'Eighteen scouts a team may cross the borders during the ceasefire. A watchtower that spots one sends it home.'],
  [14, 'Second phase, 180 hours: no attack magic, no teleports and no calling gods. Armies may only cross a border at its gate, which is a kilometre wide.'],
  [20, 'Each side can put out ten pieces of armor at a time.'],
  [20, 'From here on every throne room is shown on the map.'],
  [28, 'Land you cannot walk to from your own can be lost in six hours, just by an enemy standing in it.'],
  [50, 'Synergy towers need somebody in them whose magic matches. The town may only have a handful.'],
  [56, 'Third phase: everything is allowed. Borders stop meaning anything.'],
  [61, 'When a war mage dies, its head explodes about ten minutes later.'],
  [65, 'No long teleports for an hour after the goddess\'s spell.'],
  [68, 'Last phase. There can only be one winner, and when a team loses now, all of its soldiers die on the spot.'],
  [68, 'Whoever has the throne room of Larracos gets the city\'s towers, after half an hour.'],
  [77, 'A ring lets Li Na mark her enemies. Until every one of them is dead she cannot heal.'],
  [84, 'If the floor burns before somebody wins, nobody leaves.'],
  [85, 'One spell can move a whole city down to floor 12. A team that leaves the floor has lost, but its people are alive. That is how both sides get to win.'],
];

const CHECKS = [
  [8, 'sum', 'The rim is 300 to 400 feet above level 50, which is about twenty feet to a level. Sixty-six of them make a hole some 1,400 feet deep.'],
  [25, 'sum', 'The printed map has no scale. The book gives ten miles from the base to either border, about eight from the border to the naga castle, and just under thirty from the trenches to the Prism. At nine printed dots to the mile they come out as 9 and 8, 9, and 32.'],
  [56, 'odd', 'The orcs are said to have the most rivers and lakes. Now theirs is the only river on the floor.'],
  [22, 'fits', 'The naga castle is the closest of the nine to Larracos on the printed map, as the book says.'],
  [29, 'fits', 'From the Prism\'s land the way to Shanty Town is north-west, on the map and in the book.'],
  [32, 'sum', 'From Shanty Town to the base is 28 miles on this scale. The book says half an hour in a tracked vehicle, so it had better be a fast one.'],
  [63, 'odd', 'The printed map has trees only along the top and bottom edges. The book puts woods within a few miles of at least four of the castles, so there are extra woods here.'],
  [56, 'fits', 'The river does run along the border between slices one and two on the printed map.'],
  [65, 'fits', 'From the woods above the Madness, Carl points south-east to the Dream\'s castle. It is almost exactly south-east.'],
  [69, 'odd', 'The ball rolls from the Dream\'s castle to the field by the Madness in something like a quarter of an hour. That is 47 miles here.'],
  [69, 'fits', 'The war mage sent after Yarilo flies west from Larracos. The Reavers are north-west.'],
  [71, 'sum', 'A hundred metres sideways over sixteen levels means the sides slope at about 45 degrees. That is where the size of the hole comes from: roughly half a mile across.'],
  [85, 'sum', '32,429 crawlers when the floor opened and 20,221 when it closed. Of the fifty thousand who came to help, about 28,000 are left.'],
].sort((a, b) => a[0] - b[0]);

// Where Carl went. Donut is usually with him, except on the day of the big attack, when she is up in the Nest.
const spiral = (n0, n1, a0, a1, k = 60) => Array.from({ length: k + 1 }, (_, i) => ringAt(n0 + (n1 - n0) * i / k, a0 + (a1 - a0) * i / k));
const TOP = ringAt(50, 197), ALLEY = ringAt(9, 108), BOT = ringAt(9, 80), CLUB = ringAt(4, 300), WAYDOWN = spiral(50, 4, 254, 254 + 720 + 46);
const ROUTE = [
  [1, [ALLEY, ringAt(8, 106)]], [2, [ALLEY, BOT]],
  [7, [TOP, ringAt(50, 214), ringAt(50, 254)]], [8, WAYDOWN], [9, [CLUB, [CLUB[0] - .008, CLUB[1]]]],
  [12, [BAIT, [C3[0] + .02, C3[1] - .03], [C3[0], C3[1] + .025]]], [13, [[C3[0], C3[1] + .025], C3]],
  [15, [C3, at(56, 48), SKUNK, DOCK]],
  [16, [DOCK, at(59, 50), C3, [C3[0] - .1, C3[1] - .06]]],
  [17, [C7, [C7[0] + .05, C7[1]]]],
  [19, [[C3[0] - .1, C3[1] - .06], C3]],
  [20, [C3, [C3[0] + .5, C3[1] - 2.5], [C3[0] + 1.3, C3[1] - 5.2], sf(-.16, -.5)]],
  [21, [sf(-.16, -.5), sf(-.12, TR[0])]],
  [23, [sf(-.12, TR[0]), sf(-.06, 0)]], [24, [sf(-.06, 0), sf(-.02, TR[1])]],
  [25, [sf(-.02, TR[1]), sf(-.05, -.04), [31, -4], [32, -17], [27, -26], C5]],
  [28, [C5, [C5[0] + .1, C5[1] - .5]]], [29, [BAIT, C3]],
  [30, [C3, [C3[0], C3[1] + .03]]], [31, [[C3[0], C3[1] + .03], BARR, [C3[0] + .01, C3[1] + .17]]], [32, [[C3[0] + .01, C3[1] + .17], C3]],
  [33, [C3, [C3[0] + .04, C3[1] + .12], [C3[0] - .01, C3[1] + .3], PARLEY]],
  [35, [PARLEY, [PARLEY[0] + .01, PARLEY[1] - .02]]],
  [36, [CLUB, [CLUB[0] - .008, CLUB[1]]]], [39, [[C3[0] + .05, C3[1] + .06], C3]],
  [40, [at(120, .36), at(130, .35)]], [45, [at(120, .36), at(140, .36), CLOCK]], [50, [CLOCK, DAGDA]],
  [56, [DAGDA, at(150, .345), at(166, .33), NEST]], [57, [NEST, at(164, .32), at(150, .312)]],
  [59, [DOCK, [50, 42], [28, 47], [8, 47]]], [60, [[8, 47], [2, 49.5], [-6, 50.5]]], [61, [[-6, 50.5], [-15, 46], [-26, 37], DROP]],
  [63, [EDGE, [EDGE[0] + .1, EDGE[1] - .15]]], [67, [EDGE, [C8[0] - 1.1, C8[1] + 1.2], [C8[0] - .1, C8[1] + .1]]], [68, [[C8[0] - .1, C8[1] + .1], C8]],
  [69, [C8, [C8[0] + .5, C8[1]], [C8[0] + .9, C8[1] + .05], SHED]],
  [70, [TOP, ringAt(50, 180)]], [71, [ringAt(50, 180), ringAt(64, 162), at(166, .275), at(168, .3), NEST]],
  [78, [NEST, at(200, .3), ...spiral(66, 2, 200, 560, 40), [.012, .012]]],
  [79, [at(315, .52), [-9, 10], [-19, 19.5], [C9[0] + .25, C9[1] - .2]]],
  [81, [[C9[0] + .25, C9[1] - .2], [-24, 25.4], STAND]], [82, [TENT, [TENT[0] - .004, TENT[1] - .004]]],
  [87, [TENT, [.006, -.044]]],
];

const PLANS = {
  fun: { w: 340, h: 300, get cap() { return CH < 8 ? 'From the side. All they know so far is that it is a funnel, and wet at the bottom.' : CH < 71 ? 'From the side, with the levels the book names. The slope is not given.' : CH < 85 ? 'From the side, with the levels the book names. The slope is worked out from Carl\'s jump.' : CH < 86 ? 'The city has gone to floor 12.' : 'What is left, from the side.'; }, svg: () => {
    const y = n => 268 - n / 66 * 220, hw = n => 14 + n / 66 * 118, gone = CH >= 85; let s = `<path class="ground9" d="M0 48H38L156 268V292H184V268L302 48H340V300H0z"/>`;
    if (!gone) for (let n = 1; n <= 66; n++) s += `<path class="ring9p" d="M${(170 - hw(n)).toFixed(1)} ${y(n).toFixed(1)}h7M${(170 + hw(n)).toFixed(1)} ${y(n).toFixed(1)}h-7"/>`;
    const lab = (n, t, m) => { const x = m === 'r' ? 170 + hw(n) : 170 - hw(n), d = m === 'l' ? -1 : 1; return `<path class="tick9" d="M${x} ${y(n)}h${d * 7}"/>` + txt(x + d * 10, y(n) + 4, t, d < 0 ? 'end' : 'start'); }; // i = inside on the left, l and r = out in the rock
    const wet = CH < 76 ? (CH < 8 ? 6 : 3) : 0; if (wet) s += `<path class="wet9" d="M${170 - hw(wet)} ${y(wet)}H${170 + hw(wet)}L184 268H156z"/>`;
    if (!gone) s += '<path class="cas9" d="M158 268V255H162V259H166V252H174V259H178V255H182V268z"/>';
    if (CH >= 8 && CH < 70) s += '<path class="fall9" d="M340 46H' + [56, 46, 36, 27, 18, 9, 3].map(n => `${(170 + hw(n) - 5).toFixed(1)}V${y(n).toFixed(1)}`).join('H') + '"/>';
    if (CH >= 71 && !gone) s += `<path class="lava9p" d="M340 40H${170 + hw(66)}L${170 + hw(CH >= 73 ? 58 : 65)} ${y(CH >= 73 ? 58 : 65)}h-8L${170 + hw(66) - 10} 48"/>`;
    if (CH >= 56 && !gone) s += '<path class="nest9" d="M26 48V8h8V48z"/>' + txt(40, 14, 'the Nest', 'start');
    if (CH >= 86) return s + '<path class="root9" d="M150 270q10 -8 20 0t20 0M152 276q9 -7 18 0t18 0"/><rect class="down" x="128" y="246" width="12" height="12"/><rect class="down" x="200" y="246" width="12" height="12"/><path class="dash" d="M170 280V300"/>' + txt(170, 236, 'stairwells') + txt(170, 150, 'no city') + txt(200, 296, 'a long way down', 'start');
    if (gone) return s + txt(170, 150, 'gone');
    if (CH >= 8) s += lab(66, '66, the top', 'i') + lab(50, '50, college', 'i') + lab(39, '39, high water', 'i') + lab(9, '9, theater', 'l') + lab(3, CH < 76 ? '3, water now' : '3, drained', 'l') + lab(49, '49, homes', 'r') + lab(45, '45, clothes', 'r') + lab(35, '35, trap guild', 'r') + lab(4, '4, Desperado', 'r');
    if (CH >= 71) s += `<circle class="gt" cx="${170 - hw(64) + 5}" cy="${y(64)}" r="4"/>` + txt(170 - hw(64) + 14, y(64) + 18, 'Carl lands on 64', 'start');
    return s + txt(170, 288, 'castle'); } },
  fup: { w: 340, h: 268, get cap() { return CH < 29 ? 'From above. The halls, the three rooms and the shack are from the book. How they are arranged is a guess.' : 'From above, once it has grown. The one door, the hangar and the long corridor of doors are from the book. The walls are a guess.'; }, svg: () => {
    const big = CH >= 29; let s = `<path class="hill9p" d="M${big ? 8 : 40} 150Q${big ? 10 : 44} 66 170 62T${big ? 332 : 296} 150T170 244T${big ? 8 : 40} 150z"/>`;
    s += (big ? box(40, 82, 260, 142, 'hall') + box(56, 98, 228, 110, 'room') : box(96, 92, 128, 118, 'hall') + box(110, 106, 100, 90, 'room'));
    s += box(142, 164, 56, 32, 'warm9') + box(118, 130, 44, 24, 'f') + box(172, 130, 34, 24, 'f') + '<path class="dash" d="M112 112H208M112 122H208"/>' + `<rect class="door" x="156" y="${big ? 78 : 88}" width="28" height="8"/>`;
    s += txt(170, 184, 'throne room') + txt(140, 146, 'flag room') + txt(189, 146, 'desk') + txt(170, 120, 'murder holes');
    if (!big) s += box(250, 206, 34, 20, 'f') + '<ellipse class="wet9" cx="314" cy="226" rx="20" ry="13"/>' + txt(267, 220, 'shack') + txt(314, 252, 'lake') + '<path class="dash" d="M224 196L250 208"/>' + txt(170, 82, 'the big door');
    else { s += (CH < 32 ? box(222, 166, 54, 34, 'f') + '<path class="tick9" d="M228 172v22M236 172v22M244 172v22M252 172v22M260 172v22M268 172v22"/>' + txt(249, 214, 'bait shop, and its doors') : '<path class="gone9p" d="M222 166h54v34h-54z"/>' + txt(249, 186, 'filled in')) + box(66, 164, 58, 34, 'glass') + txt(95, 178, 'hangar') + txt(95, 190, 'on the roof') + box(118, 26, 104, 22, 'f') + txt(170, 41, 'barracks') + '<path class="dash" d="M170 78V52"/>' + txt(252, 41, 'lip of the hill', 'start') + '<ellipse class="wet9" cx="318" cy="240" rx="17" ry="11"/>'; }
    if (CH >= 55) s += '<path class="trap9" d="M20 256H320M60 256l6 -10l6 10M120 256l6 -10l6 10M180 256l6 -10l6 10M240 256l6 -10l6 10"/>' + txt(170, 240, 'trap tunnels underneath');
    return s; } },
  tre: { w: 340, h: 208, cap: 'From above, to scale from top to bottom. The gap is a kilometre wide, and only the middle of it is drawn. The distances are from the book.', svg: () => {
    const zig = (y, n, c) => { let d = `M10 ${y}`; for (let i = 0; i < n; i++) d += `l${320 / n / 2} -5l${320 / n / 2} 5`; return `<path class="${c}" d="${d}"/>`; };
    let s = box(4, 4, 332, 200, 'mud9') + zig(24, 12, 'our9') + zig(40, 12, 'our9') + '<path class="our9" d="M60 24V40M130 24V40M210 24V40M280 24V40"/>' + ['M10 134H330', 'M10 164H330', 'M10 194H330'].map((d, i) => `<path class="${CH >= 25 && i === 1 ? 'acid9' : 'foe9'}" d="${d}"/>`).join('') + '<path class="dash" d="M4 87H336"/>';
    if (CH >= 23) s += [104, 146, 188, 232, 276].map((x, i) => `<circle class="crat9" cx="${x}" cy="${112 - i % 2 * 9}" r="9"/>` + (CH >= 24 ? `<path class="our9" d="M${x} ${112 - i % 2 * 9}V134"/>` : '')).join('');
    return s + txt(170, 18, 'Posse trenches') + txt(170, 66, '250 metres of no man\'s land') + txt(326, 84, 'border', 'end') + txt(14, 129, 'front trench', 'start') + txt(14, 159, CH >= 25 ? 'middle trench, full of acid' : 'middle trench, 100 metres on', 'start') + txt(14, 189, 'officers and hospital', 'start'); } },
  pri: { w: 340, h: 170, cap: 'From above. A few rooms, one front door and a painting on the wall are from the book. The rest is a guess.', svg: () => box(70, 24, 200, 116, 'room') + box(170, 24, 100, 70, 'warm9') + box(70, 24, 100, 50, 'f') + '<rect class="door" x="96" y="136" width="26" height="8"/><rect class="door" x="166" y="76" width="8" height="16"/>' + txt(220, 62, 'throne room') + txt(220, 76, 'no throne') + txt(120, 52, 'store') + txt(170, 122, 'hall, with a painting') + txt(109, 158, 'way in') },
  lem: { w: 340, h: 176, cap: 'Near the top of the castle. The ballroom and the kitchen off to the side of it are from the book.', svg: () => box(20, 20, 210, 134, 'room') + box(230, 52, 92, 70, 'f') + '<rect class="door" x="226" y="78" width="8" height="18"/><rect class="door" x="16" y="70" width="8" height="24"/><rect class="door" x="100" y="150" width="30" height="8"/><circle class="blood9" cx="122" cy="86" r="34"/><circle class="gt" cx="122" cy="86" r="5"/>' + box(246, 80, 60, 14, 'hall') + txt(122, 44, 'the queen\'s ballroom') + txt(122, 140, 'cracked walls') + txt(134, 90, 'Carl', 'start') + txt(276, 68, 'kitchen') + txt(276, 91, 'long table') },
  mad: { w: 340, h: 236, cap: 'From above. The rooms and what is next to what are from the book. The proportions are a guess.', svg: () => {
    let s = box(10, 14, 320, 206, 'room') + box(18, 22, 304, 58, 'hall') + box(18, 116, 118, 96, 'warm9'); const o = [[204, 118], [262, 118], [292, 146], [292, 184], [262, 212], [204, 212], [174, 184], [174, 146]];
    s += `<path class="tile9" d="M${o.map(p => p.join(' ')).join('L')}z"/><path class="tile9 in" d="M210 130H256L278 151V179L256 200H210L188 179V151z"/>`;
    s += [30, 58, 86, 114, 142].map(x => box(x, 28, 20, 12, 'f')).join('') + [[212, 142], [250, 142], [212, 176], [250, 176]].map(([x, y], i) => `<rect class="${CH >= 68 && i < 3 ? 'blood9' : 'f'}" x="${x - 10}" y="${y - 6}" width="22" height="13" rx="2"/>`).join('') + '<circle class="crane9" cx="233" cy="166" r="10"/>';
    s += '<rect class="door" x="230" y="10" width="44" height="8"/><rect class="door" x="60" y="112" width="24" height="8"/><rect class="door" x="220" y="114" width="26" height="8"/><rect class="door x" x="6" y="88" width="8" height="22"/>';
    return s + txt(252, 34, 'roller door') + txt(98, 56, 'buggies and guards') + txt(170, 102, 'white tiled hall') + txt(77, 168, 'throne room') + txt(233, 230, 'operating theater, with seats round it') + txt(20, 102, 'front', 'start'); } },
  rea: { w: 340, h: 196, cap: 'The broken front, looking in. The honeycomb of small passages and the one that leads to the throne room are from the book.', svg: () => {
    let s = box(14, 12, 312, 152, 'room'), hx = (x, y, r, c) => `<path class="${c}" d="M${Array.from({ length: 6 }, (_, i) => `${(x + r * Math.cos((30 + 60 * i) * D)).toFixed(1)} ${(y + r * Math.sin((30 + 60 * i) * D)).toFixed(1)}`).join('L')}z"/>`;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 13; c++) { const x = 34 + c * 23 + (r % 2 ? 11.5 : 0), y = 30 + r * 20; if (x < 318 && !(r === 2 && (c === 8 || c === 9)) && !(r === 3 && (c === 7 || c === 8))) s += hx(x, y, 12, r === 0 && c === 6 ? 'hexy9' : (r * 5 + c * 3) % 7 === 0 ? 'hexs9' : 'hex9'); }
    return s + '<path class="hexb9" d="M208 62L232 56L252 68V96L232 106L204 98z"/><path class="gone9p" d="M4 178L30 164H310L338 178"/>' + txt(172, 8 + 0, '') + txt(172, 184, 'one big empty room in front, with no wall left') + txt(228, 86, 'opening') + txt(172, 156, 'yellow: the way to the throne room'); } },
  van: { w: 340, h: 300, cap: 'From the temple at the bottom to the carved door at the top, in the order the book goes through them. The shapes are a guess.', svg: () =>
    box(96, 246, 148, 44, 'hall') + '<circle class="pot9" cx="170" cy="270" r="9"/>' + (CH >= 51 ? box(130, 212, 80, 26, 'f') + box(40, 130, 260, 74, 'room') + '<rect class="lava9p" x="250" y="150" width="44" height="30"/><path class="stair" d="M60 130h36M60 125h36M60 120h36M60 115h36M60 110h36"/>' + txt(170, 229, 'vestibule') + txt(150, 168, 'lobby, with hunting trophies') + txt(272, 168, 'fire') : '') + (CH >= 52 ? box(40, 66, 220, 40, 'hall') + box(110, 62, 40, 14, 'f') + box(156, 62, 40, 14, 'f') + box(204, 62, 40, 14, 'f') + box(256, 20, 66, 86, 'room') + '<path class="port9" d="M276 26h28v22h-28z"/>' + box(276, 62, 28, 9, 'f') + txt(130, 94, 'shops, then guilds') + txt(289, 58, 'desk') + txt(248, 36, 'door to every temple', 'end') : '') + (CH >= 55 ? box(156, 62, 40, 14, 'warm9') + txt(176, 56, 'hidden map guild') : '')
    + txt(170, 258, 'temple of the Dagda') + txt(196, 274, 'stew', 'start') + '<rect class="door" x="156" y="242" width="28" height="7"/><rect class="door" x="156" y="286" width="28" height="7"/>' + (CH >= 55 ? '<rect class="f" x="104" y="262" width="18" height="18"/>' + txt(92, 276, 'stall, the way out', 'end') : '') },
  des: { w: 340, h: 176, cap: 'From the side. The pillars, the sign, the bar and the way through the kitchen are from the book.', svg: () => '<path class="wet9" d="M0 158H340V176H0z"/><path class="ring9p" d="M0 156H340"/>' + [70, 120, 220, 270].map(x => box(x - 5, 112, 10, 44, 'hall')).join('') + box(50, 44, 240, 68, 'room') + '<path class="sign9" d="M170 10V34M160 24L170 36L180 24"/>' + box(60, 60, 104, 52, 'f') + box(166, 60, 40, 52, 'hall') + (CH >= 9 ? '<path class="dash" d="M206 94H232"/>' + box(232, 66, 52, 46, 'warm9') + txt(258, 86, 'back') + txt(258, 98, 'office') : '') + txt(112, 84, 'Headlamp') + txt(112, 96, 'Colonnade') + txt(186, 90, 'kitchen') + txt(170, 172, 'water, just below level 4') + txt(188, 22, 'half the sign works', 'start') },
  nes: { w: 340, h: 286, get cap() { return CH < 71 ? 'From the side. Gray granite, four small towers round it and Donut at the top.' : 'The stairs have folded flat, which is what she calls the Donkey Kong.'; }, svg: () => {
    let s = '<path class="ground9" d="M0 256H236L276 286H0z"/>' + box(120, 36, 74, 220, 'gran9') + box(110, 24, 94, 14, 'gran9') + [58, 88, 212, 231].map(x => box(x - 5, 222, 10, 34, 'gran9')).join('');
    for (let i = 0; i < 8; i++) s += CH < 71 ? `<path class="stair" d="M${i % 2 ? 188 : 126} ${248 - i * 26}l${(i % 2 ? -1 : 1) * 62} -26"/>` : `<path class="ramp9" d="M${i % 2 ? 188 : 126} ${248 - i * 26}l${(i % 2 ? -1 : 1) * 62} -26"/>` + `<circle class="barrel9" cx="${157 + (i % 3 - 1) * 12}" cy="${231 - i * 26 + (i % 2 ? 1 : -1) * (i % 3 - 1) * 5}" r="4.5"/>`;
    s += '<circle class="gt" cx="157" cy="17" r="6"/><rect class="door" x="146" y="250" width="22" height="7"/><path class="shot9" d="M163 15L330 4M163 17L330 40"/>';
    return s + txt(212, 20, 'Donut', 'start') + txt(212, 98, 'mages on the', 'start') + txt(212, 110, 'lower floors', 'start') + txt(66, 212, 'deflector towers') + txt(256, 252, 'the hole', 'start') + (CH >= 71 && CH < 73 ? '<circle class="foe9c" cx="176" cy="176" r="5"/>' + txt(212, 180, 'Lucia Mar', 'start') : ''); } },
  dee: { w: 340, h: 250, get cap() { return CH < 87 ? 'Where the city went. Only the floors the book talks about are named.' : 'Where the Nothing is draining to, from the messages at the end of the book.'; }, svg: () => {
    let s = ''; for (let f = 9; f <= 18; f++) { const y = 12 + (f - 9) * 23, hot = f === 12 && CH >= 85 || CH >= 87 && [15, 18].includes(f); s += box(70, y, 186, 17, hot ? 'warm9' : 'f') + txt(60, y + 12.5, String(f), 'end'); }
    const n = (f, t) => txt(163, 12 + (f - 9) * 23 + 12.5, t); s += n(9, CH >= 87 ? 'on fire' : 'here') + n(12, 'halls of the gods') + n(15, 'Sheol') + n(18, 'Scolopendra') + '<path class="up9" d="M262 20q34 34 0 70M270 84l-9 6l4 -11"/>' + txt(292, 60, 'Larracos', 'start'); if (CH >= 87) s += n(16, 'one empty room, with a mirror') + n(17, 'still running') + '<path class="void9" d="M8 90Q-6 160 10 236L30 236Q16 160 30 90z"/><path class="up9" d="M32 104L66 92M32 160H66M32 222H66"/>'; if (CH >= 88) s += n(10, 'a race');
    return s + (CH >= 87 ? txt(20, 80, 'Nothing') : ''); } },
};

// The land: the river, the mountains, and grass, hills and trees for texture (fixed seed, so it never changes)
const RIVER = [[-1.6, 46.8], [1.8, 44.4], [2.2, 41], [6.2, 38.6], [8.6, 35.6], [8.9, 31.6], [7.6, 28.4], [6.9, 24], [5.6, 19.8], [6.7, 15.5], [5.2, 11.2], [4.4, 6.6], [2.1, 3.6], [.9, 1.4], at(FALL, TOWN), at(FALL, HOLE)];
const flow = a => { let d = `M${P2(...a[0])}`; for (let i = 1; i < a.length - 1; i++) d += `Q${P2(...a[i])} ${P2((a[i][0] + a[i + 1][0]) / 2, (a[i][1] + a[i + 1][1]) / 2)}`; return d + `L${P2(...a[a.length - 1])}`; };
const SCENE = (() => {
  const q = rnd(90917); let grass = '', hill = '', peak = '', snow = '', tree = '';
  const far = ([x, y], d) => [C1, C2, C3, C4, C5, C6, C7, C8, C9].every(c => Math.hypot(c[0] - x, c[1] - y) > d) && Math.hypot(x, y) > 5;
  for (let i = 0; i < 1500; i++) {
    const p = at(q() * 360, 4 + q() ** .6 * 70), [x, y] = p, s = 1 + (Math.hypot(x, y) - 20) / 90, k = q();
    if (WOODS.some(w => Math.hypot(w[0] - x, w[1] - y) < w[2] + .6)) continue;
    const mt = inside(p, 1) && y > 27, hl = inside(p, 2) || inside(p, 4) || inside(p, 9);
    if (mt) { if (k < .42 && far(p, 3.2)) { const h = (1.4 + q() * 2.1) * s, w = h * (.7 + q() * .3); peak += poly([[x - w, y - h * .4], [x - w * .1, y + h * .6], [x + w * .25, y + h * .2], [x + w, y - h * .4]]); snow += poly([[x - w * .1, y + h * .6], [x + w * .08, y + h * .02], [x + w * .3, y - h * .35]]); } }
    else if (hl && k < .2 && far(p, 1.8)) { const w = (1.2 + q() * 1.4) * s; hill += `M${P2(x - w, y)}q${w * UU} ${-w * 9} ${2 * w * UU} 0`; }
    else if (k > .52 && far(p, 1.4)) { const h = .55 * s; grass += poly([[x - h * .8, y + h * .5], [x, y], [x, y + h]]) + poly([[x, y], [x + h * .8, y + h * .5]]); }
  }
  const pine = (x, y, h) => { tree += poly([[x - h * .42, y], [x, y + h], [x + h * .42, y]], true); };
  WOODS.forEach(([x, y, r]) => { for (let i = 0; i < r * r * 5.5; i++) { const a = q() * 2 * Math.PI, d = Math.sqrt(q()) * r * .93; pine(x + d * Math.cos(a), y + d * Math.sin(a) - .3, .5 + q() * .4); } });
  for (let i = 0; i < 1150; i++) { const a = q() * 360, n = Math.abs((a + 180) % 360 - 180) < 22; if (n && q() < .5) continue; const [x, y] = at(a, 75 + Math.sqrt(q()) * 7.4); pine(x, y - .6, 1.5 + q() * 1.3); }
  return { grass, hill, peak, snow, tree };
})();
const CITY = (() => { // the 66 rings, the huts of Shanty Town and the lights of the lower rings
  const q = rnd(6609); let rings = '', huts = '', lamps = '', guns = '';
  for (let n = 1; n <= 66; n++) rings += disc(0, 0, lev(n));
  for (let i = 0; i < 760; i++) { const a = q() * 360, r = HOLE + .016 + Math.sqrt(q()) * (TOWN - HOLE - .026), c = at(a, r); if ([NEST, CLOCK, DAGDA].some(p => Math.hypot(p[0] - c[0], p[1] - c[1]) < .013) || Math.abs(span(FALL, a) - 180) > 178.4) continue; const w = .003 + q() * .005, h = .003 + q() * .004, t = -a * D; huts += poly([[-w, -h], [w, -h], [w, h], [-w, h]].map(([u, v]) => [c[0] + u * Math.cos(t) - v * Math.sin(t), c[1] + u * Math.sin(t) + v * Math.cos(t)]), true); }
  for (let i = 0; i < 620; i++) { const n = 4 + Math.floor(q() ** .7 * 62), a = q() * 360; if (n > 48 && n < 54 && a > COLL[0] && a < COLL[1]) continue; lamps += disc(...at(a, lev(n) + .0018), .0008); }
  for (let i = 0; i < 108; i++) guns += disc(...at(q() * 360, lev(6 + q() * 60)), .0024);
  return { rings, huts, lamps, guns };
})();
const COLLEGE = (() => { const q = rnd(505), o = [[], [], []]; for (let i = 0; i < 46; i++) { const a = COLL[0] + 3 + q() * (COLL[1] - COLL[0] - 6); o[i % 3].push(disc(...at(a, lev(50) + .002 + q() * .012), .0022 + q() * .0022)); } return o.map(a => a.join('')); })();
const TRAPS = (() => { const q = rnd(6363); let d = ''; for (let i = 0; i < 420; i++) { const t = q(), w = (q() + q() - 1) * 3.6, [x, y] = [EDGE[0] + (C8[0] - EDGE[0]) * t, EDGE[1] + (C8[1] - EDGE[1]) * t]; d += disc(x + w * .8 + (q() - .5) * .8, y + w * .6 + (q() - .5) * .8, .022); } return d; })();
const DEAD = (() => { const q = rnd(6464); let d = ''; for (let i = 0; i < 170; i++) { const [x, y] = [FIELD[0] + (q() + q() - 1) * 1.1, FIELD[1] + (q() + q() - 1) * 1.6]; d += poly([[x - .05, y - .05], [x + .05, y + .05]]) + poly([[x + .05, y - .05], [x - .05, y + .05]]); } return d; })();
const FIRES = (n, o, w, h, s, r = .09) => { const q = rnd(s); let d = ''; for (let i = 0; i < n; i++) d += disc(o[0] + (q() - .5) * w, o[1] + (q() - .5) * h, r); return d; };

const MAP = {
  key: 'floor9-ch', max: 88, epilogue: true, U: UU, focus: 1.1, minor: .8, hoodMin: .2, hoodStep: 34, cap: 2600, min: 2, tiny: .85, hoodHead: 'Land', note: 'North is up. Drag, scroll or pinch, and tap anything.', source: 'Paraphrased from This Inevitable Ruin, book 7. An unofficial fan project.',
  views: [{ id: 'floor', label: 'Battlefield', ch: 1, box: [-52, -47, 60, 60] }, { id: 'city', label: 'Larracos', ch: 1, box: [-.53, -.52, .53, .52] }, { id: 'base', label: 'The base', ch: 12, box: [C3[0] - .42, C3[1] - .32, C3[0] + .42, C3[1] + .72] }, { id: 'south', label: 'Trenches', ch: 21, box: [SG[0] - .5, SG[1] - .5, SG[0] + .5, SG[1] + .34] }, { id: 'mad', label: 'The Madness', ch: 63, box: [C8[0] - 6.5, C8[1] - 2.5, C8[0] + 5.5, C8[1] + 6.5] },
    // no button for these: they only frame the chapters that need them
    { id: 'home', label: '', ch: 999, box: [10, -3, 42, 30] }, { id: 'pit', label: '', ch: 999, box: [-.09, -.085, .09, .085] }, { id: 'reav', label: '', ch: 999, box: [-46, 14, 4, 57] }, { id: 'wild', label: '', ch: 999, box: [8, -13, 90, 52] }],
  region: CH => CH < 2 ? 'floor' : CH < 12 ? 'city' : CH < 14 ? 'base' : CH < 15 ? 'floor' : CH < 17 ? 'wild' : CH < 20 ? 'floor' : CH < 21 ? 'home' : CH < 25 ? 'south' : CH < 29 ? 'floor' : CH < 35 ? 'base' : CH < 36 ? 'floor' : CH < 39 ? 'city' : CH < 40 ? 'floor' : CH < 56 ? 'city' : CH < 57 ? 'floor' : CH < 59 ? 'city' : CH < 60 ? 'wild' : CH < 63 ? 'floor' : CH < 66 ? 'mad' : CH < 67 ? 'floor' : CH < 70 ? 'mad' : CH < 79 ? 'city' : CH < 81 ? 'reav' : CH < 82 ? 'reav' : CH < 84 ? 'pit' : CH < 85 ? 'floor' : CH < 88 ? 'pit' : 'floor',
  early: () => null,
  me: CH => [[17, 18], [36, 37], [40, 40], [45, 55], [57, 72]].some(([a, b]) => CH >= a && CH <= b) ? 'Carl' : 'Carl & Donut',
  hoodKind: o => ({ town: 'The ring round the city', pit: 'The city in the middle' })[o.id] || 'Slice ' + o.id[1] + ' of the floor',
  legend: CH => 'The castles, borders and river are measured off the map printed in the book, at nine printed dots to the mile. The color of a slice is whoever owns it at this chapter. The book gives pink for the Posse, green for the NPCs' + (CH >= 67 ? ', light blue for the Madness' : '') + (CH >= 68 ? ' and brownish orange for the war mages' : '') + ', and the other colors are made up. Larracos is drawn at its real size, so zoom in or use the button. Grass, hills, trees and huts are only texture.' + (CH >= 21 ? ' Trenches are to scale.' : '') + (CH >= 66 ? ' The dotted track is the ball.' : ''),
  labels: CH => [[-6, 64, 'Mountains', 0, .4], [33, 65, 'Forest', 0, .4], [...at(215, 78), 'Forest', 0, .4], ...(CH >= 14 ? [[8.9, 29, 'River', 1, .9]] : []), ...(CH >= 7 ? [[...at(238, lev(50) + .012), 'level 50', 0, 30]] : []), ...(CH >= 8 ? [[...at(330, lev(66) - .008), 'level 66', 0, 30], [...at(40, lev(35)), 'level 35', 0, 40]] : []), ...(CH >= 12 && CH < 87 ? [[C3[0] - .24, C3[1] + .22, 'Palisade', 0, 30]] : []), ...(CH >= 33 && CH < 87 ? [[C3[0] - .01, C3[1] + .38, 'the one road', 1, 40]] : []), ...(CH >= 21 ? [[...sf(.24, 0), 'border', 0, 30], [...sf(.3, TR[1] + .03), 'front trench', 0, 40], [...sf(.3, TR[3] + .03), 'officers and hospital', 0, 40]] : [])],
  under(CH) {
    let s = ''; const p = (c, d) => { s += `<path class="${c}" d="${d}"/>`; };
    p('field9', disc(0, 0, RIM)); p('peak9', SCENE.peak); p('snow9', SCENE.snow); p('hill9', SCENE.hill); p('grass9', SCENE.grass);
    WOODS.forEach((w, i) => { if (CH >= [62, 61, 62][i]) p('wood9', poly(patch(...w), true)); });
    return s;
  },
  over(CH) {
    let s = ''; const p = (c, d) => { s += `<path class="${c}" d="${d}"/>`; }, has = CH < 85;
    s += '<clipPath id="wd9"><path d="' + disc(0, 0, RIM) + disc(0, 0, 74.4) + '" clip-rule="evenodd"/>' + WOODS.map((w, i) => CH >= [62, 61, 62][i] ? `<path d="${poly(patch(w[0], w[1], w[2] + .7, w[3]), true)}"/>` : '').join('') + '</clipPath>';
    s += `<g clip-path="url(#wd9)"><path class="tree9" d="${SCENE.tree}"/></g>`;
    p('rim9', disc(0, 0, RIM)); BORDER.forEach(b => p('bord9', poly(b)));
    // the river, and later the lava in it
    const riv = CH >= 61 ? 'river9 dry9' : 'river9'; if (CH >= 1) p(riv, flow(RIVER)); if (CH >= 14 && CH < 61) p('lake9', poly(patch(-6.5, 44, 1.3, 81), true) + poly(patch(5.2, 47.6, 1, 82), true) + poly(patch(-4, 33.5, 1.1, 83), true));
    if (CH >= 61) { p('ash9', disc(C1[0], C1[1], 15) + disc(C1[0], C1[1], 9)); const n = CH < 69 ? 9 : CH < 71 ? 15 : 16; p(CH >= 77 ? 'lava9 cold9' : 'lava9', CH >= 71 ? flow(RIVER) : poly(RIVER.slice(0, n))); p('lava9', flow([C1, [-3.4, 48], [-3.6, 45.4]]) + (CH >= 77 ? flow([C1, [-5, 48.4], [-9.5, 45], [-12, 41.5], [-13.4, 37]]) + flow([C1, [3.4, 52.6], [8.6, 50.2], [12.6, 45.4]]) : '')); p('crater9', poly(patch(C1[0], C1[1], 1.5, 91), true)); }
    // home
    if (CH >= 12) {
      p('hillc9', disc(C3[0], C3[1], .165) + disc(C3[0], C3[1], .13)); p('lake9', poly(patch(LAKE[0], LAKE[1], .042, 84), true)); p('chan9', poly([[LAKE[0] - .036, LAKE[1] + .01], [BAIT[0] + .03, BAIT[1] - .035], [C3[0] - .1, C3[1] - .12]]));
      p('pal9', poly(arc(CH < 20 ? 250 : 0, 359, CAMP, C3)) + (CH < 20 ? '' : disc(C3[0], C3[1], CAMP))); if (CH >= 40) p('wall9', disc(C3[0], C3[1], CAMP - .035)); p('watch9', [20, 75, 130, 190, 245, 310].map(a => disc(...at(a, CAMP - .015, C3), .009)).join(''));
      const k = CH >= 29 ? 1.75 : 1; p(CH >= 40 ? 'keep9 pink9' : 'keep9', rect(C3[0], C3[1], .05 * k, .042 * k)); if (CH < 29) p('keep9', rect(BAIT[0], BAIT[1], .012, .009)); if (CH >= 30) p('keep9', rect(BARR[0], BARR[1], .075, .018));
      if (CH >= 33) { p('road9', poly([[C3[0] + .05, C3[1] + .06], [C3[0] + .052, C3[1] + .12], [C3[0], C3[1] + .22], PARLEY, [C3[0], C3[1] + .62]])); }
      if (CH >= 32 && CH < 35) p('camp9', FIRES(130, [C3[0], C3[1] + .71], 1.5, .2, 77, .006));
      if (CH >= 60 && CH < 85) p('scar9', disc(C3[0] - .05, C3[1] + .4, .09) + disc(C3[0] + .2, C3[1] + .3, .06) + disc(C3[0] - .28, C3[1] + .12, .05));
    }
    // the two fronts
    if (CH >= 14 && CH < 29) p('camp9', FIRES(80, nf(0, 1.6), 5, 2.2, 14)); if (CH >= 14 && CH < 25) p('camp9', FIRES(18, sf(0, 1.8), 2.4, 1.2, 15));
    if (CH >= 20) [-.09, -.2].forEach(o => p('our9', poly([nf(-.32, o), nf(.32, o)])));
    if (CH >= 21) {
      p('mud9', poly([sf(-.31, TR[0]), sf(.31, TR[0]), sf(.31, TR[1]), sf(-.31, TR[1])], true)); const zig = o => poly(Array.from({ length: 27 }, (_, i) => sf(-.31 + i * .62 / 26, o + (i % 2 ? .006 : 0)))); p('our9', zig(TR[0]) + zig(TR[0] - .06) + zig(TR[0] - .13) + [-.24, -.08, .06, .2].map(a => poly([sf(a, TR[0]), sf(a + .02, TR[0] - .13)])).join(''));
      p('foe9', TR.slice(1).filter((_, i) => CH < 25 || i !== 1).map(o => poly([sf(-.31, o), sf(.31, o)])).join('')); if (CH >= 25) p('acid9', poly([sf(-.31, TR[2]), sf(.31, TR[2])])); if (CH >= 23) p('crat9', [[-.2, .03], [-.09, .05], [.03, .04], [.15, .055], [.25, .03]].map(a => disc(...sf(...a), .012)).join(''));
      p('gate9', poly([sf(-.31, -.02), sf(-.31, .02)]) + poly([sf(.31, -.02), sf(.31, .02)]));
    }
    // the far side of the map
    if (CH >= 63 && CH < 68) p('trap9m', TRAPS); if (CH >= 64 && CH < 87) p('dead9', DEAD); if (CH >= 64 && CH < 69) p('beam9', poly([BEAM, [BEAM[0] - .9, BEAM[1] + 9], [BEAM[0] + .9, BEAM[1] + 9]], true));
    if (CH >= 60) p('scar9', poly(patch(C6[0], C6[1], 2.4, 92), true)); if (CH === 66) p('pile9', poly(patch(PILE[0], PILE[1], .7, 93), true));
    if (CH >= 66) p('track9', flow(CH < 69 ? [PILE, [-8, -27], [-20, -12], [-26, -4.5], FIELD] : [PILE, [-8, -27], [-20, -12], [-26, -4.5], FIELD, [-20, -2.6], [-9, -2.2], at(200, .6)]));
    if (CH >= 80) p('scar9', poly(patch(C9[0], C9[1], 1.6, 94), true));
    // the city
    if (!has) { p('void9m', disc(0, 0, HOLE)); p('ringp9', [15, 30, 45, 60].map(n => disc(0, 0, lev(n))).join('')); p('bare9', disc(0, 0, TOWN) + disc(0, 0, HOLE)); }
    else {
      p('hole9', disc(0, 0, HOLE)); p('rings9', CITY.rings); p('lamps9', CITY.lamps); p('ringb9', disc(0, 0, HOLE)); if (CH < 76) p('wet9', disc(0, 0, lev(CH < 8 ? 6 : 3)));
      if (CH >= 7) { p('coll9', poly([...arc(COLL[0], COLL[1], lev(50) - .001), ...arc(COLL[1], COLL[0], lev(50) + .016)], true)); COLLEGE.forEach((d, i) => p('tow9 t' + i, d)); }
      if (CH >= 8 && CH < 70) { let d = ''; [66, 57, 48, 39, 30, 22, 15, 9, 4].forEach((n, i, l) => { if (i) d += poly([at(FALL + (i % 2 ? 0 : 3), lev(l[i - 1])), at(FALL + (i % 2 ? 0 : 3), lev(n)), at(FALL + (i % 2 ? 3 : 0), lev(n))]); }); p('fall9', d); }
      if (CH >= 9) p(CH >= 73 ? 'huts9 flat9' : 'huts9', CITY.huts);
      if (CH >= 71) p(CH >= 77 ? 'lavac9 cold9' : 'lavac9', poly([...arc(FALL - 42, FALL + 38, lev(CH >= 73 ? 57 : 65)), ...arc(FALL + 38, FALL - 42, HOLE + .002)], true)); if (CH >= 71 && CH < 77) p('guns9', CITY.guns); if (CH >= 71) p('scar9', disc(...ringAt(9, FALL), .022));
      if (CH >= 78) p('void9m', poly([...arc(240, 285, .014), ...arc(285, 240, lev(3) + .003)], true));
      p('keep9', rect(0, 0, .016, .013));
      if (CH >= 56) { p('glow9', disc(NEST[0], NEST[1], .014)); p('keep9', rect(NEST[0], NEST[1], .013, .013) + [[-.02, .012], [.022, .01], [-.018, -.016], [.02, -.018]].map(([a, b]) => rect(NEST[0] + a, NEST[1] + b, .005, .005)).join('')); }
      if (CH >= 40) p('keep9', rect(CLOCK[0], CLOCK[1], .009, .009)); if (CH === 76 || CH === 77) p('blood9m', disc(0, 0, TOWN) + disc(0, 0, HOLE));
      if (CH === 74 || CH === 75) p('pile9', disc(...ringAt(20, 200), .03));
    }
    if (CH >= 86) { const q = rnd(86); let d = ''; for (let i = 0; i < 26; i++) { const a = q() * 360, b = a + 120 + q() * 100; d += `M${P2(...at(a, .02))}Q${P2(q() * .01, q() * .01)} ${P2(...at(b, .02))}`; } p('root9', d); }
    if (CH >= 84) p('heat9', disc(C1[0], C1[1], 22) + disc(C1[0], C1[1], 12)); if (CH >= 87) p('burn9', disc(0, 0, RIM));
    return s;
  },
};
