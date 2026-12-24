/* Floor 3, the Over City: the data. src/flat-map.js is the app that draws it.
   Every fact is a [chapter, text] pair and the chapter is what gates it.
   Positions are roughly in city blocks: x runs east, y runs north. The two long roads are shortened.
   conf: b = the book says where, w = worked out from the book's directions and distances, g = a guess inside the right area. */
const DEPOT = [30.3, 15], KM = 7.7 / 3; // the second stairwell is 3 km due east of town (ch23), so that road sets the scale outside the walls

// A few roofs in a district, from a fixed seed so they never move
const roofs = (w, h, U, seed, cls, skip = () => false, x0 = 0, y0 = 0) => {
  let s = seed, d = ''; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) for (const [a, b] of [[.12, .12], [.53, .12], [.12, .53], [.53, .53]]) {
    const p = rnd(), q = rnd(); if (p < .16 || skip(x0 + x + a, y0 + y + b)) continue;
    d += `M${((x0 + x + a) * U).toFixed(1)} ${(-(y0 + y + b) * U).toFixed(1)}h${((.24 + .12 * p) * U).toFixed(1)}v${(-(.24 + .12 * q) * U).toFixed(1)}h${(-(.24 + .12 * p) * U).toFixed(1)}z`;
  }
  return `<path class="${cls}" d="${d}"/>`;
};
const UU = 34, ring = (x, y, r, c) => `<circle class="${c}" cx="${x * UU}" cy="${y * UU}" r="${r * UU}"/>`;

const HOODS = [
  { id: 'vil', name: 'Small village', x: -4, y: -1.5, w: 4, h: 3, ch: 2, col: '#7a5a34', conf: 'b', why: [[2, 'Right outside Mordecai\'s door.']],
    tex: `<g transform="translate(0 ${3 * UU})">${roofs(4, 3, UU, 77, 'roof')}</g>`, notes: [
    [2, 'Dozens of medieval-style shops on streets of wooden slats, with smoke rising through the gaps and a red sun on a painted ceiling.'],
    [2, 'Mostly dwarves live here, with some humans, orcs and elves.'],
    [3, 'One of hundreds of small villages scattered through the ruins. None of them have names: the system only grades them by size, and this one is small.'],
    [3, 'Level 75 swordsman guards at the gate, on duty only while the sun is up.'],
    [13, 'Three bars. Mordecai has been thrown out of two.']] },
  { id: 'cir', name: 'Grimaldi\'s circus', x: 6.8, y: 7, w: 3, h: 3, ch: 6, col: '#a8324a', conf: 'w', why: [[5, 'A few streets from the lemur street, on the side the giraffe came from.'], [6, 'Four blocks from the pub. Which compass direction is not given.']],
    tex: ring(1.5, 1.3, .5, 'top') + ring(.85, 1.75, .42, 'top') + ring(2.15, 1.75, .42, 'top') + [[.4, .7], [.8, .5], [2.2, .5], [2.6, .8], [.4, 2.4], [2.6, 2.4], [1.5, 2.55], [1.1, 2.5], [2, 2.5]].map(p => ring(p[0], p[1], .14, 'tent')).join(''), notes: [
    [5, 'Big tents in a park. Donut sees them from the rooftops, with giraffes walking about.'],
    [6, 'Three huge tents, a dozen or so smaller ones, wagons and cages, behind a five-foot wall of rock, wood and bone with wire beyond it.'],
    [6, 'Ten-foot posters line the freak show. The one of Tsarina Signet is crossed out, with "traitor" painted over it.'],
    [6, 'About a thousand lemurs and clowns pull back inside it at sunset. Mortar crews fire at anyone near.'],
    [7, 'Tsarina Signet attacks it every night. It can no longer move from this spot.'],
    [9, 'Slow organ music comes from a steam calliope the size of a coach, right outside the big top.'],
    [12, 'Gone by morning. The tents and bodies have vanished, and there is a stairwell in the middle of the park.']] },
  { id: 'twn', name: 'Medium skyfowl settlement', x: 24, y: 13, w: 8, h: 6, ch: 12, col: '#c08a2e', conf: 'b', why: [[12, '34 kilometres from the small village by the sign at its gate (ch3).']],
    tex: `<g transform="translate(0 ${6 * UU})">${roofs(8, 6, UU, 4321, 'roof')}</g>`, notes: [
    [12, 'Easily four times the size of the first village, with much bigger buildings. A little over half the people are skyfowl, eagle-headed and winged.'],
    [14, 'Many buildings keep their ground floors empty and do business upstairs, where the fliers come in. A wall or fence with gates runs round it.'],
    [14, 'Dozens of shops, several potion stores, no spell store.'],
    [14, 'Dead women turn up in its alleys every morning, and nobody knows where they come from.'],
    [18, 'Governed by a magistrate, Featherfall.'],
    [20, 'Punching a guard makes Carl a wanted man here. From now on he can only move about at night.'],
    [22, 'Killing the acting magistrate makes Carl the new one, though nobody takes any notice.'],
    [23, 'Miss Quill had an apartment of her own in town. Daniel Bautista has cleared out her thousand stuffed toys.'],
    [24, 'The centre of a magical explosion that Carl and Donut manage to bottle.']] },
  { id: 'slu', name: 'Cleared neighborhood', x: 18.5, y: 14.3, w: 3, h: 2.6, ch: 18, col: '#4a6f6a', conf: 'w', why: [[18, 'West of the settlement. How far is not given.']], tex: '', notes: [
    [18, 'Especially run-down, perhaps slums before the cataclysm. Daniel Bautista has already killed its boss, a two-headed whale called the Divider.'],
    [18, 'City elves bring down unnatural darkness and send in Shambling Berserkers, sewn together from body parts.']] },
];

const PLACES = [
  { id: 'gui', kind: 'guild', x: -2.6, y: -.2, ch: 1, big: 1, lab: [[1, 'Mordecai\'s guild']], conf: 'g', why: [[1, 'At the end of a golden hall with a painted night sky.'], [2, 'It lets them out into the village, though where in it is not said.']], notes: [
    [1, 'The same room as ever. Mordecai is now an incubus.'],
    [1, 'Donut picks Former Child Actor, which makes him their manager: he now appears in any safe room they enter.'],
    [2, 'Carl becomes a Primal and a Compensated Anarchist. The door that opened on a hall now opens on a street.']] },
  { id: 'gat', kind: 'gate', x: 0, y: 0, ch: 3, big: 1, lab: [[3, 'Village gate']], conf: 'w', why: [[3, 'At the end of the street from Mordecai\'s door. The wide road out starts here.']], notes: [
    [3, 'A waist-high gate and two guards. Beyond it, mossy, slumping buildings in rolling fog.'],
    [3, 'A discoloured rock hides a signpost only crawlers can open. It gives the settlement at 34 kilometres and the closest stairs at six.']] },
  { id: 'lem', kind: 'mob', x: 4.6, y: 2.6, ch: 4, lab: [[4, 'Lemur ambush']], conf: 'w', why: [[4, 'On the road out of the village, about three blocks from the pub.']], notes: [
    [4, 'Knife-throwing circus lemurs in skull masks fill an old building, then a giraffe carries in more.'],
    [6, 'Three crawlers from one family, the Bautistas, lie dead in the street. One wears a wooden anklet, which Donut takes.']] },
  { id: 'pug', kind: 'safe', x: 8.2, y: 3, ch: 4, big: 1, lab: [[4, 'The Belly-Rubbed Pug']], conf: 'w', why: [[4, 'About three blocks from the ambush, some fifty metres down a dead-end alley.'], [6, 'Four blocks from the circus.']], notes: [
    [4, 'A pub and safe room run by Gordo the Bopca, at the end of a small tangle of alleys. A stilt clown waits in the last street.'],
    [4, 'Mordecai arrives here drunk, twenty minutes after they left him.'],
    [7, 'A spider with an eyeball for a body has webbed off a street nearby, so they take the long way in.'],
    [8, 'Its newsletter warns of a big battle nearby.']] },
  { id: 'bas', kind: 'sign', x: 7.7, y: 5.6, ch: 6, lab: [[6, 'Collapsed basement']], conf: 'w', why: [[6, 'About a block and a half from the circus, on the way back to the pub.']], notes: [
    [6, 'A mortar brings the house down on them and drops them twelve feet through the street into an old cellar, below the level of the city.'],
    [6, 'Signet is standing outside when they climb out.'],
    [7, 'Six mold lions attack from the rooftops here.']] },
  { id: 'sig', kind: 'elite', x: 11.4, y: 4.7, ch: 7, big: 1, lab: [[7, 'Signet\'s building']], conf: 'g', why: [[7, 'A tall white building she points out from two blocks short of the pub.'], [12, 'Carl runs about a mile and a half to get back to it from the circus.']], notes: [
    [7, 'Home of Tsarina Signet, tattooed half-naiad and the only one of the circus to escape. She picked it to be near the vine.'],
    [8, 'She knocks out Carl and Donut, and brings them here. The ground floor is a shell with three broken walls.'],
    [12, 'Street urchins, the floor\'s cleaners, swarm in at night to clear up a barricade. Mongo holds them off while Donut sleeps.']] },
  { id: 'hea', kind: 'boss', x: 10.6, y: 6.6, ch: 8, lab: [[8, 'Heather the Bear']], conf: 'w', why: [[8, 'In the road between Signet\'s building and the circus.'], [9, 'A large crossing with a two-storey building on each corner, a few streets from the circus.']], notes: [
    [9, 'Neighborhood boss, level 19: a worm-ridden circus bear on roller skates. Carl beats her alone.'],
    [9, 'Signet watches from an upstairs window and uses the blood to bring her tattoos to life.']] },
  { id: 'tent', kind: 'boss', x: 8.3, y: 8.75, ch: 6, big: 1, bossCh: 10, pre: 'sign', lab: [[6, 'The big tents'], [9, 'The big top']], conf: 'b', why: [[6, 'In the middle of the circus.']], plan: 'top', planCh: 10, notes: [
    [9, 'Protected by old magic: Signet and her creatures cannot get in. A Big Top Ticket lets Carl through, safe as long as he stays out of the rings.'],
    [10, 'You enter through the mouth of a giant clown face. Inside, everyone goes on performing.'],
    [10, 'Roots thick as pythons run into the bleachers. By the seats Apollon the strongman sells cones of live worms.'],
    [10, 'Ringmaster Grimaldi, level 85 city boss, is a vine that fills the center ring up to the roof.'],
    [11, 'Carl gets Grimaldi and Signet talking instead of pulling the tent down. She goes in, and the quest ends.']] },
  { id: 'st1', kind: 'down', x: 8.3, y: 8.1, ch: 12, big: 1, lab: [[12, 'Stairwell under the circus']], conf: 'b', why: [[12, 'Right in the middle of the park where the circus stood.']], notes: [
    [12, 'Hidden until the quest was done, and probably under Grimaldi all along. Mordecai says many stairwells now work like that.'],
    [21, 'Still the only way down they know, half a day\'s walk from the settlement.']] },
  { id: 'gu2', kind: 'guild', x: 25.5, y: 17.5, ch: 12, big: 1, lab: [[12, 'Tutorial guild']], conf: 'g', why: [[12, 'A small, plain building one street over from a busy market.']], notes: [[12, 'Every medium settlement has one (ch3). It opens on Mordecai\'s room.']] },
  { id: 'clu', kind: 'club', x: 28.4, y: 17.9, ch: 12, big: 1, lab: [[12, 'The Desperado Club']], conf: 'w', why: [[12, 'Its tower shows from the street by the guild.'], [16, 'A few blocks from the inn.'], [24, 'Three blocks from the guards\' depot.']], plan: 'club', planCh: 15, notes: [
    [12, 'A spinning dagger sign on a tower, far too modern for the town.'],
    [15, 'Six storeys of 1920s concrete taking up a whole street. The front room is this town\'s own pub. Past the red door is one shared club for the whole floor.'],
    [15, 'You leave by the door you came in, so it is no shortcut.'],
    [16, 'The Silk Road market is inside. Pustule the hobgoblin sells explosives at the back.'],
    [24, 'The members\' rooms are out of reach of the blast.'],
    [25, 'The door to them vanishes when the safe rooms shut.']] },
  { id: 'nar', kind: 'safe', x: 26.7, y: 15.6, ch: 14, big: 1, lab: [[14, 'The One-Eyed Narwhal']], conf: 'w', why: [[14, 'A few blocks from the guild, off the main roads.'], [16, 'A few blocks from the club.']], notes: [
    [14, 'A small, shabby inn and safe room kept by Fitz, a human. Four rooms at 20 gold. No eagles in this street.'],
    [14, 'GumGum the orc drinks here and has a quest nobody wants.'],
    [17, 'A body is dropped on its roof in the night.'],
    [21, 'Katia joins the party here.']] },
  { id: 'luc', kind: 'sign', x: 25, y: 16.3, ch: 14, lab: [[14, 'Lucky\'s General Goods']], conf: 'g', why: [[14, 'One of the town\'s shops. No location given.']], notes: [[14, 'The first of five general stores Donut sells to.']] },
  { id: 'dis', kind: 'boss', x: 21.6, y: 18.9, ch: 14, lab: [[14, 'The Dispenser']], conf: 'g', why: [[14, 'Out in the ruins, a day\'s hunting from town. No direction given.']], notes: [[14, 'Neighborhood boss: a giant manta-like thing that blends into the side of a building. It lasts under a minute.']] },
  { id: 'gum', kind: 'x', x: 23.6, y: 18.2, ch: 14, lab: [[14, 'GumGum\'s pile']], conf: 'g', why: [[14, 'In the street just outside a town gate, on the way back from hunting. Which gate is not said.']], notes: [
    [14, 'GumGum carries the women found dead in the alleys out here, where the street urchins clear them away. About fifteen today.']] },
  { id: 'all', kind: 'x', x: 27.6, y: 16.8, ch: 16, lab: [[16, 'GumGum\'s alley']], conf: 'w', why: [[16, 'A side alley between the club and the inn.']], notes: [
    [16, 'Mongo bolts into a dark alley and finds GumGum dead under three krasue, flying heads that trail their insides, and an elf in uniform.'],
    [17, 'She carries a pass signed by the magistrate, and a mysterious letter.']] },
  { id: 'mag', kind: 'boss', x: 30, y: 16.2, ch: 18, bossCh: 22, pre: 'sign', big: 1, lab: [[18, 'Magistrate\'s building'], [23, 'Ruins of the magistrate\'s building']], conf: 'w', why: [[18, 'No spot given, only that it is one of the biggest in town.'], [20, 'Two blocks from the elves\' temple.'], [22, 'Across the street from the guards\' depot.']], plan: 'mall', notes: [
    [18, 'Nothing on the ground or second floor, so there is no way up without wings. A skyfowl shopping mall on the third, the magistrate\'s offices and home above.'],
    [18, 'Miss Quill guards the office. She says the magistrate only comes out at night.'],
    [18, 'They teleport to the landing from the roof of a knife shop across the way, and leave by rope.'],
    [21, 'By night the alley beside it is full of Shadow Leaks, level 14 ghosts. The house next to it has trellises to climb.'],
    [22, 'Three sticks of hobgoblin dynamite take out the south end, half of the building, along with Miss Quill, who was really in charge.'],
    [22, 'Behind the offices is a room of hanging bodies: the krasue\'s nest. Featherfall has been dead all along.'],
    [23, 'The whole building falls down.']] },
  { id: 'poo', kind: 'x', x: 19.4, y: 15.5, ch: 18, lab: [[18, 'The Divider\'s pool']], conf: 'w', why: [[18, 'In the cleared neighborhood west of town.']], notes: [
    [18, 'An empty swimming pool in half a gym, with a bloated boss in it. Carl falls in with his own dynamite.']] },
  { id: 'sa2', kind: 'safe', x: 20.7, y: 15, ch: 18, lab: [[18, 'Bare safe room']], conf: 'w', why: [[18, 'Round the corner from the pool.']], notes: [[19, 'No food and no frills. They go from here to their interview and back.']] },
  { id: 'tem', kind: 'sign', x: 28.1, y: 14.4, ch: 20, big: 1, lab: [[20, 'Elves\' temple'], [21, 'Burnt temple']], conf: 'w', why: [[20, 'Two blocks from the magistrate\'s building, on a street of homes in a poorer part of town.']], notes: [
    [20, 'The Apito Education Center, front for the 201st Security Group: twelve city elves who think skyfowl are angels.'],
    [20, 'A brawl with the elves, the guards and the dwarf family next door ends in a boom jug. The temple and the home beside it burn down.'],
    [21, 'The neighbors\' boy says women from out of town were brought here, then led off by a female skyfowl.']] },
  { id: 'dep', kind: 'sign', x: DEPOT[0], y: DEPOT[1], ch: 21, big: 1, lab: [[21, 'Guards\' depot']], conf: 'w', why: [[21, 'On the same street as the magistrate\'s building.'], [23, 'Across the street from it.'], [25, 'Turning right out of its door is due east, so the door faces north.']], plan: 'depot', planCh: 24, notes: [
    [21, 'The town\'s swordsmen walk in here at sunset.'],
    [23, 'A plain, square, two-storey warehouse. Hundreds of empty suits of armour stand in rows, recharging.'],
    [24, 'Upstairs is Remex, Miss Quill\'s dead husband, wired to a soul crystal.'],
    [24, 'The crystal is the center of the explosion. Carl traps it in a glass case.'],
    [25, 'Remex starts to go off as well. The upper floor gives way.'],
    [26, 'Carl\'s last charge does go off after they leave. It breaks hundreds of guards open, and their stored power soaks up most of the blast.']] },
  { id: 'eas', kind: 'gate', x: 32, y: 15.4, ch: 25, lab: [[25, 'Way out east']], conf: 'w', why: [[25, 'They run due east from the depot and out of town.']], notes: [[25, 'The first magical pulse after they set off hits as they leave. It sets off a crawler\'s enchanted arrows and kills him.']] },
  { id: 'st2', kind: 'down', x: DEPOT[0] + 3 * KM, y: 15.4, ch: 23, big: 1, lab: [[23, 'Eastern stairwell']], conf: 'b', why: [[23, 'Three kilometres due east of town, says Daniel Bautista. Crawlers leave notes about stairwells in the bars.']], notes: [
    [25, 'Inside a small, run-down building. Katia goes through its wall.'],
    [25, 'Everyone goes down with less than three minutes left, two days and eighteen hours before the floor collapses.'],
    [26, 'They need not have gone. The blast was far weaker than it should have been.']] },
];

const STORY = [
  [1, 'Out of the green room and into Mordecai\'s guild. Donut makes him her manager.', 'gui'],
  [2, 'Carl picks his race and class, and the door opens on the Over City.', 'gui'],
  [3, 'A walk through the village to the gate, and out into the ruins.', 'gat'],
  [4, 'Circus lemurs, a giraffe and a stilt clown chase them to a pub.', 'pug'],
  [5, 'Back out over the rooftops to look for the circus.', 'lem'],
  [6, 'The circus is digging in for a battle. A mortar drops a house on them.', 'bas'],
  [7, 'Tsarina Signet, six mold lions, and a promise to come back.', 'bas'],
  [8, 'Signet takes them both, and holds Donut to make Carl help.', 'sig'],
  [9, 'Carl beats Heather the Bear, and Signet\'s tattoos storm the circus.', 'hea'],
  [10, 'Into the big top, alone, with a ticket.', 'tent'],
  [11, 'A deal, a mouthful of worms, and a peace between two old lovers.', 'tent'],
  [12, 'Mongo saves Donut. The circus is gone, and they walk to the settlement.', 'gu2'],
  [13, 'Loot, and a plan for the Desperado Club.', 'gu2'],
  [14, 'The Narwhal, the shops, a quick boss, and GumGum\'s quest.', 'gum'],
  [15, 'The Desperado Club.', 'clu'],
  [16, 'The Silk Road market. Then GumGum is found dead in an alley.', 'all'],
  [17, 'Clues at the inn, and a body on the roof.', 'nar'],
  [18, 'No luck at the magistrate\'s office. An ambush at the pool.', 'mag'],
  [19, 'An interview goes badly wrong when a royal yacht in orbit fires on the wrong trailer.', 'sa2'],
  [20, 'The elves\' temple burns.', 'tem'],
  [21, 'Katia arrives. By night, the roof of the magistrate\'s building.', 'mag'],
  [22, 'The krasue\'s nest.', 'mag'],
  [23, 'The building falls. Explosives go up round the guards\' depot.', 'dep'],
  [24, 'Remex tells his story, and a clock starts.', 'dep'],
  [25, 'Twenty minutes to run east.', 'st2'],
  [26, 'On Odette\'s show they learn what the explosion really did.', 'dep'],
];

const RULES = [
  [1, 'The training floors are over. A game guide in a crawler\'s party teleports to any safe room they use.'],
  [2, 'Eight days on this floor.'],
  [3, 'The Over City is about the size of Arizona, some 300,000 square kilometres, and all connected. Most of it is ruins, with hundreds of small villages between.'],
  [3, 'In the story it is the top layer of a city built inside a volcano. The next layer down, the Hunting Grounds, is floor 6.'],
  [3, 'Where you left floor 2 has nothing to do with where you arrive. Crawlers from all over the world are mixed together.'],
  [3, 'Villages come in five sizes: tiny, small, medium, large and extra-large. Every medium one has a tutorial guild. There are none in the ruins. A village has no name unless someone kills the mayor and picks one.'],
  [3, 'Safe rooms and bathrooms are scattered through the ruins as before. In villages, the inns are the safe rooms.'],
  [3, 'Guards protect villages by day. At night only the main streets are safe, and the ruins get worse.'],
  [3, 'Village guards know one penalty, death. They are slow, and they will not follow you into the ruins.'],
  [3, 'Buried signposts at the big crossings show the way to settlements, safe rooms and stairs.'],
  [4, 'The sky is a painted ceiling, high enough for four-storey buildings and more.'],
  [6, 'The streets are wood, and there are rooms below them.'],
  [7, 'Elites belong to stories of their own and can walk between the city floors. The important ones move on to floor 6 when this floor ends.'],
  [12, 'Street urchins come out at night to clear away the dead and any rubbish left lying about.'],
  [12, 'Some stairwells stay hidden until a quest is finished.'],
  [13, 'Guides have a town of their own that crawlers cannot reach.'],
  [15, 'There are two members\' clubs, the Desperado Club and Club Vanquisher. Joining one shuts you out of the other.'],
  [15, 'The Desperado Club is on floors 4 and 5 as well, but harder to find.'],
  [17, 'A druid spell has been making the supposedly indestructible floorboards vanish. Anyone who drops through falls off the map.'],
  [18, 'Skyfowl ruled the whole Over City before the cataclysm. Now each of their towns looks after itself. The old capital is down on floor 9.'],
  [23, 'Crawlers share stairwell locations on notes left in the bars.'],
  [24, 'When the blast is announced, crawlers inside its radius have a minute to reach a safe room. After that every safe room in the area is shut.'],
];

const CHECKS = [
  [3, 'odd', 'Mordecai points east down the wide road to the bigger settlement. The signpost he shows Carl points north to it. The map splits the difference.'],
  [3, 'fits', 'If there are about 300 villages in 300,000 square kilometres, each has about 1,000 to itself, which puts them some 30 kilometres apart. The next settlement is 34 away.'],
  [3, 'odd', 'The signpost gives the closest stairs as six kilometres away. Nobody ever looks for them.'],
  [8, 'fits', 'The sign said 34 kilometres, and there are a good 30 to go from near the pub, so the pub is about four from the village.'],
  [8, 'odd', 'Those four kilometres took twenty minutes, fight included (ch4). That is a run, not a walk.'],
  [12, 'odd', 'Signet says she lives where she does to be close to the vine (ch7). Carl has to run about a mile and a half to get back there from the circus.'],
  [12, 'fits', 'Mordecai called it about half a day to the settlement (ch3). They leave after dawn and arrive with plenty of light left.'],
  [24, 'odd', 'The quest puts the blast at 45 square kilometres, then says 45 kilometres. The first is a circle about 3.8 kilometres in radius. The second would cover some 6,400 square kilometres.'],
  [25, 'fits', 'If the blast covers 45 square kilometres, the eastern stairwell, three out, is just inside the edge. They have to go down it, not just reach it.'],
];

const ROUTE = [
  [1, [[-2.6, -.2], [-2.55, -.2]]],
  [3, [[-2.6, -.2], [-2, 0], [0, 0]]],
  [4, [[0, 0], [2, 1], [4.6, 2.6], [5, 3.4], [6, 3.5], [6.5, 2.9], [7.5, 3.4], [8.2, 3]]],
  [5, [[8.2, 3], [7.4, 3.6], [6.6, 3.1]]],
  [6, [[6.6, 3.1], [6, 4.4], [6.7, 6.3], [7.7, 5.6]]],
  [7, [[7.7, 5.6], [8.4, 4.4], [8.2, 3]]],
  [8, [[8.2, 3], [9.4, 3.7], [11.4, 4.7], [11, 5.8], [10.6, 6.6]]],
  [9, [[10.6, 6.6], [9.9, 7.4], [9, 8]]],
  [10, [[9, 8], [8.3, 8.75]]],
  [12, [[8.3, 8.75], [9.6, 7.4], [11.4, 4.7], [9, 5.4], [6.4, 6.4], [6.1, 10.5], [12.5, 12.6], [20, 16], [24, 16.8], [25.5, 17.5]]],
  [14, [[25.5, 17.5], [26, 16.4], [26.7, 15.6], [25, 16.3], [24, 16.8], [22.6, 17.8], [21.6, 18.9], [23.6, 18.2]]],
  [15, [[23.6, 18.2], [24, 16.8], [26, 17], [28.4, 17.9]]],
  [16, [[28.4, 17.9], [27.8, 17.3], [27.6, 16.8], [26.7, 15.6]]],
  [18, [[26.7, 15.6], [28.6, 16.3], [30, 16.2], [27, 16.6], [24, 16.8], [21.6, 16.2], [19.4, 15.5], [20.7, 15]]],
  [20, [[20.7, 15], [22, 16.2], [24, 16.8], [26, 15], [28.1, 14.4]]],
  [21, [[28.1, 14.4], [28.2, 16.2], [28.4, 17.9], [26.7, 15.6], [29.2, 15.6], [30, 16.2]]],
  [23, [[30, 16.2], [30.3, 15.6], DEPOT]],
  [25, [DEPOT, [30.4, 15.4], [32, 15.4], [DEPOT[0] + 3 * KM, 15.4]]],
];

const lev = (y, h, c = 'room') => box(70, y, 200, h, c);
const PLANS = {
  top: { w: 340, h: 220, cap: 'Three tents in one, each with a ring and a pole. Where the performers and seats are is a guess. All three poles have to break to bring it down.', svg: () =>
    [[80, 0], [170, 0], [260, 0]].map(c => `<circle class="room" cx="${c[0]}" cy="96" r="74"/>`).join('') + box(20, 60, 300, 72, 'patch') + [[80, 30], [170, 36], [260, 30]].map(c => `<circle class="ringo" cx="${c[0]}" cy="96" r="${c[1]}"/>`).join('')
    + '<circle class="vine" cx="170" cy="96" r="33"/><path class="vine2" d="M150 118Q120 150 96 160M192 118Q230 150 250 158M140 90Q115 84 112 60M200 88Q226 80 228 60"/>' + [80, 170, 260].map(x => `<circle class="gt" cx="${x}" cy="96" r="5"/>`).join('') + box(160, 168, 20, 30, 'hall') + box(152, 196, 36, 10, 'door')
    + txt(170, 78, 'the vine') + txt(80, 84, 'ring') + txt(260, 84, 'ring') + txt(170, 216, 'clown-face way in') + txt(52, 156, 'bleachers') + txt(278, 118, 'flimsiest pole') },
  club: { w: 340, h: 250, cap: 'Nine doors lead off the dance floor. Their order round the room is a guess. Only the front pub belongs to this town.', svg: () =>
    box(110, 206, 120, 38, 'room') + box(60, 74, 220, 124, 'room') + box(158, 198, 24, 8, 'door x') + box(158, 242, 24, 5, 'door') + box(100, 104, 140, 62, 'patch2') + box(60, 8, 120, 58, 'hall')
    + Array.from({ length: 7 }, (_, i) => box(68 + i * 15, 16, 11, 12)).join('') + [[108, 66, 24, 8], [212, 66, 24, 8], [252, 66, 24, 8], [52, 92, 8, 22], [52, 126, 8, 22], [52, 160, 8, 22], [280, 92, 8, 22], [280, 126, 8, 22], [280, 160, 8, 22]].map((d, i) => box(...d, i > 5 ? 'door x' : 'door')).join('')
    + txt(170, 228, 'town pub') + txt(170, 138, 'dance floor') + txt(118, 46, 'Silk Road market') + txt(224, 58, 'jobs') + txt(276, 58, 'staff only') + txt(48, 106, 'rest-|rooms', 'end') + txt(48, 140, 'strip|club', 'end') + txt(48, 174, 'strip|club', 'end') + txt(292, 106, 'casino|(shut)', 'start') + txt(292, 140, 'Hunting|Grounds', 'start') + txt(292, 174, 'Guild-|O-Rama', 'start') },
  mall: { w: 340, h: 230, cap: 'Seen from the side. From outside it passes for a row of separate houses.', svg: () =>
    lev(30, 48) + lev(82, 48) + box(70, 130, 8, 84, 'f') + box(262, 130, 8, 84, 'f') + box(166, 130, 8, 84, 'f') + box(20, 214, 300, 5, 'hall') + box(62, 100, 9, 26, 'door') + '<path class="stair" d="M210 126l10-10 10-10 10-10 8-14"/>' + box(238, 58, 26, 18) + box(214, 34, 4, 44, 'door x') + Array.from({ length: 5 }, (_, i) => box(86 + i * 22, 110, 16, 18)).join('')
    + txt(140, 58, 'living quarters') + txt(242, 48, 'Miss Quill') + txt(212, 24, 'magically locked office') + txt(130, 100, 'skyfowl mall') + txt(58, 100, 'landing', 'end') + txt(58, 112, 'entrance', 'end') + txt(278, 104, 'stairs', 'start') + txt(118, 176, 'nothing on the|lower two floors') + txt(300, 208, 'street') },
  depot: { w: 340, h: 200, cap: 'Seen from the side. Two floors, one pair of double doors, a trap door in the corner.', svg: () =>
    box(60, 24, 220, 70, 'room') + box(60, 98, 220, 78, 'room') + box(20, 176, 300, 5, 'hall') + box(54, 130, 8, 46, 'door') + box(72, 92, 22, 8, 'door x') + '<path class="beam" d="M180 66V112L90 140M180 112L130 140M180 112V140M180 112L230 140M180 112L268 140M184 62L252 72"/><circle class="gem" cx="180" cy="60" r="7"/><circle class="f" cx="258" cy="74" r="9"/>' + Array.from({ length: 12 }, (_, i) => box(84 + i * 16, 146, 8, 28)).join('')
    + txt(180, 46, 'soul crystal') + txt(258, 56, 'Remex') + txt(98, 86, 'trap door', 'start') + txt(180, 134, 'hundreds of swordsmen, recharging') + txt(48, 124, 'double|doors', 'end') },
};

const inHood = (x, y, CH) => HOODS.some(h => h.id !== 'slu' && x > h.x - .4 && x < h.x + h.w + .1 && y > h.y - .4 && y < h.y + h.h + .1);
const MAP = {
  key: 'floor3-ch', max: 26, epilogue: true, U: UU, focus: 3.2, minor: 1.25, hoodHead: 'Districts', source: 'Paraphrased from Carl\'s Doomsday Scenario, book 2. An unofficial fan project.',
  views: [{ id: 'ruins', label: 'Circus', ch: 12, box: [-4.3, -2, 13, 10.8] }, { id: 'town', label: 'Town', ch: 12, box: [18, 12, 33.2, 20] }, { id: 'all', label: 'All', ch: 12, box: [-4.5, -2, 39.8, 25] }],
  region: CH => CH < 12 ? 'ruins' : CH === 12 || CH >= 23 ? 'all' : 'town',
  early: CH => CH < 4 ? [-4.5, -2, 3, 2.6] : null,
  hoodKind: o => ({ vil: 'Village', cir: 'Park and circus', twn: 'Town', slu: 'Neighborhood in the ruins' })[o.id],
  legend: CH => 'Streets, roofs and ruined buildings are decoration. Blocks are drawn at one rough scale' + (CH >= 12 ? ', and the long roads are shortened: a dashed road is mostly missing. Town districts are drawn much larger than the roads around them.' : '.') + (CH >= 24 ? ' The dashed ring is the blast at the road\'s scale, reading it as 45 square kilometres.' : ''),
  labels: CH => [...(CH >= 3 ? [[1.2, -1.2, 'The ruins', 1]] : []), ...(CH >= 12 ? [[16.2, 12.9, '34 km between the two, shortened']] : []), ...(CH >= 23 ? [[35.3, 16.2, '3 km']] : []), ...(CH >= 24 ? [[DEPOT[0], DEPOT[1] + 3.785 * KM - .5, 'Edge of the blast']] : [])],
  under(CH, { U }) {
    let s = ''; const skip = (x, y) => inHood(x, y, CH);
    if (CH >= 3) s += roofs(CH >= 4 ? 18 : 7, CH >= 4 ? 14 : 5, U, 991, 'ruin', (x, y) => skip(x, y) || (CH < 4 && x < 0), -4, -3);
    if (CH >= 12) s += roofs(17, 14, U, 551, 'ruin', skip, 18, 9);
    return s;
  },
  over(CH, { line, U }) {
    let s = ''; const road = (a, c = '') => { s += `<path class="road ${c}" d="${line(a)}"/>`; };
    if (CH >= 3) road(CH >= 4 ? [[0, 0], [2, 1], [4.6, 2.6], [5.8, 5], [6.1, 10.5]] : [[0, 0], [2, 1], [3, 1.6]]);
    if (CH >= 12) { road([[6.1, 10.5], [12.5, 12.6]]); road([[12.5, 12.6], [19.6, 15.9]], 'brk'); road([[19.6, 15.9], [24, 16.8]]); }
    if (CH >= 23) { road([[32, 15.4], [33.4, 15.4]]); road([[33.4, 15.4], [DEPOT[0] + 3 * KM, 15.4]], 'brk'); }
    if (CH >= 24) s += `<circle class="blast" cx="${DEPOT[0] * U}" cy="${-DEPOT[1] * U}" r="${(3.785 * KM * U).toFixed(1)}"/>`;
    return s;
  },
};
