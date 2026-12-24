/* What the markers mean and how they are drawn. Every map uses this file: build.py puts it in front of flat-map.js and floor-4.js.
   Marker colours follow the crawlers' own minimap: safe rooms green, guilds yellow, bodies an X, stairwells a white square. */
const KIND = { stairs: 'Way in', sign: 'Landmark', guild: 'Tutorial guild (safe zone)', mob: 'Encounter', safe: 'Safe room', boss: 'Boss room', x: 'Body', gate: 'Barrier', camp: 'Camp', elite: 'Elite\'s home', club: 'Club', down: 'Stairwell down', castle: 'Castle', bub: 'Another bubble', room: 'Glass room', world: 'The rest of the world', home: 'Garage', flag: 'Start or finish line', ring: 'Ring to drive through', shop: 'Bar, shop or guild', float: 'Parade float', god: 'God', yard: 'Trainyard', portal: 'Portal', pit: 'Burning pit' };
const CONF = { b: 'The book says where', w: 'Worked out from the book', g: 'Right area, exact spot is a guess' };
// the Places tab lists markers under these headings, in this order
const GROUPS = [['Castles', ['castle']], ['Stairs', ['stairs', 'down']], ['Bosses', ['boss']], ['Safe rooms', ['safe']], ['Tutorial guilds', ['guild']], ['Garages', ['home']], ['Start and finish lines', ['flag']], ['Rings', ['ring']], ['Floats', ['float']], ['Gods', ['god']], ['Bars, shops and guilds', ['shop']], ['Trainyards', ['yard']], ['Everything else', ['elite', 'club', 'camp', 'sign', 'gate', 'mob', 'x', 'bub', 'room', 'world', 'portal']]];
const GL = {
  stairs: '<rect x="-9" y="-9" width="18" height="18" rx="3" fill="#ffb35c" stroke="#000" stroke-width="2"/><path d="M-5 5v-3h3v-3h3v-3h4" fill="none" stroke="#000" stroke-width="2"/>',
  down: '<rect x="-10" y="-10" width="20" height="20" fill="#fff" stroke="#000" stroke-width="2"/><path d="M0 -5V4M-4 1L0 5L4 1" fill="none" stroke="#000" stroke-width="2.4"/>',
  guild: '<circle r="9" fill="#efc443" stroke="#000" stroke-width="2"/><path d="M-4 4V-1L0 -5L4 -1V4z" fill="#000"/>',
  safe: '<circle r="9" fill="#3fd06a" stroke="#000" stroke-width="2"/><path d="M-4 0L-1 3L4 -3" fill="none" stroke="#000" stroke-width="2.4"/>',
  boss: '<path d="M0 -11L11 0L0 11L-11 0z" fill="#e0116f" stroke="#000" stroke-width="2"/><path d="M0 -5V2M0 4.5V6" stroke="#fff" stroke-width="2.6"/>',
  mob: '<circle r="6" fill="#e0116f" stroke="#000" stroke-width="2"/>',
  x: '<path d="M-6 -6L6 6M6 -6L-6 6" stroke="#000" stroke-width="6"/><path d="M-6 -6L6 6M6 -6L-6 6" stroke="#ff7dbb" stroke-width="3"/>',
  sign: '<rect x="-8" y="-6" width="16" height="12" rx="2" fill="#c9d3d8" stroke="#000" stroke-width="2"/><path d="M-4 0H4" stroke="#000" stroke-width="2"/>',
  gate: '<rect x="-7" y="-7" width="14" height="14" fill="#8a8f96" stroke="#000" stroke-width="2"/><path d="M-2.5 -6V6M2.5 -6V6" stroke="#000" stroke-width="1.6"/>',
  camp: '<circle r="9" fill="#4aa3ff" stroke="#000" stroke-width="2"/><path d="M-5 4L0 -5L5 4z" fill="#000"/>',
  elite: '<circle r="9" fill="#fff" stroke="#000" stroke-width="2"/><path d="M-5 0H5M0 -5V5" stroke="#000" stroke-width="2.6"/>',
  club: '<circle r="10" fill="#8a4fff" stroke="#000" stroke-width="2"/><path d="M0 -6V6M-4 -2H4" stroke="#fff" stroke-width="2.2"/>',
  castle: '<path d="M-10 9V-8H-5V-4H-2.5V-8H2.5V-4H5V-8H10V9z" fill="#ff2a9d" stroke="#000" stroke-width="2"/><path d="M0 9V3" stroke="#fff" stroke-width="4"/>',
  bub: '<circle r="8" fill="#8fd6e0" stroke="#000" stroke-width="2"/><path d="M-4 -1A4.5 4.5 0 0 1 0 -5" fill="none" stroke="#fff" stroke-width="2"/>',
  room: '<rect x="-8" y="-7" width="16" height="14" fill="#8fe3ff" fill-opacity=".55" stroke="#000" stroke-width="2"/><path d="M-5 3L1 -4M-1 4L4 -2" stroke="#fff" stroke-width="1.6"/>',
  world: '<circle r="9" fill="#0b2a33" stroke="#000" stroke-width="2"/><path d="M-8 0H8M0 -8Q-6 0 0 8Q6 0 0 -8M-6 -4.6H6M-6 4.6H6" fill="none" stroke="#19dfe6" stroke-width="1.3"/>',
  home: '<path d="M-10 9V-2L0 -10L10 -2V9z" fill="#ffd23a" stroke="#000" stroke-width="2"/><path d="M-5 9V1H5V9M-5 4H5" fill="none" stroke="#000" stroke-width="2"/>',
  flag: '<path d="M-8 -8H8V5H-8z" fill="#fff" stroke="#000" stroke-width="2"/><path d="M-8 -8h4v4h4v-4h4v4h4v4h-4v-4h-4v4h-4v-4h-4zM-8 1h4v4h-4zM0 1h4v4h-4z" fill="#000"/>',
  ring: '<circle r="8" fill="#0008" stroke="#000" stroke-width="6"/><circle r="8" fill="none" stroke="#ff9dff" stroke-width="3"/>',
  shop: '<circle r="9" fill="#ff00d4" stroke="#000" stroke-width="2"/><path d="M-5 -5H5L0 0.5zM0 0V5M-3 5H3" fill="#fff" stroke="#fff" stroke-width="1.4"/>',
  float: '<g fill="#ff00d4" stroke="#000" stroke-width="1.4"><circle cy="-5.5" r="4.4"/><circle cx="5.2" cy="-1.7" r="4.4"/><circle cx="3.2" cy="4.5" r="4.4"/><circle cx="-3.2" cy="4.5" r="4.4"/><circle cx="-5.2" cy="-1.7" r="4.4"/></g><circle r="3.4" fill="#ffd23a" stroke="#000"/>',
  god: '<circle r="10" fill="#fff" stroke="#000" stroke-width="2"/><path d="M2 -8L-5 1.5H-.5L-2 8L5 -1.5H.5z" fill="#6a12d8"/>',
  yard: '<rect x="-10" y="-7" width="20" height="14" rx="2" fill="#1f6f6c" stroke="#000" stroke-width="2"/><path d="M-7 -2.5H7M-7 2.5H7" stroke="#35c9bd" stroke-width="2" stroke-dasharray="3 1.6"/>',
  portal: '<ellipse rx="6.5" ry="10" fill="#0b2a33" stroke="#000" stroke-width="4"/><ellipse rx="6.5" ry="10" fill="none" stroke="#35c9bd" stroke-width="2.2"/><ellipse rx="2.6" ry="5" fill="#35c9bd"/>',
  pit: '<circle r="9.5" fill="#3a0d04" stroke="#000" stroke-width="2"/><circle r="6.6" fill="#ff5a1f"/><circle r="3" fill="#ffd23a"/>',
  me: '<circle r="7" fill="#fff"/><circle r="5" fill="#efc443" stroke="#000" stroke-width="1.5"/>',
};
