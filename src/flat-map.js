/* The app behind the flat maps. Each src/floor-N.js defines HOODS, PLACES, STORY, RULES, CHECKS, ROUTE, PLANS and
   MAP (settings, views and any drawing of its own); build.py puts that file in front of this one. Plain SVG, no libraries.
   A place can have a second marker (also: [[x, y, big]]) for a second view, and a list of positions by chapter if it travels (move: [[ch, x, y]], where also can add [x, y, big, from, to]). A hood can have its own outline (shape) instead of a rectangle.
   Its marker comes off the map from chapter gone, and the card stays in the list. Every fact is a [chapter, text] pair. conf: b = the book says where, w = worked out, g = a guess in the right area. */
const KIND = { stairs: 'Way in', sign: 'Landmark', guild: 'Tutorial guild (safe zone)', mob: 'Encounter', safe: 'Safe room', boss: 'Boss room', x: 'Body', gate: 'Barrier', camp: 'Camp', elite: 'Elite\'s home', club: 'Club', down: 'Stairwell down', castle: 'Castle', bub: 'Another bubble', room: 'Glass room', world: 'The rest of the world', home: 'Garage', flag: 'Start or finish line', ring: 'Ring to drive through', shop: 'Bar, shop or guild', float: 'Parade float', god: 'God' };
const CONF = { b: 'The book says where', w: 'Worked out from the book', g: 'Right area, exact spot is a guess' };

// helpers for the room plans in the data files
const box = (x, y, w, h, c = 'f') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;
const txt = (x, y, t, a = 'middle') => t.split('|').map((s, i) => `<text x="${x}" y="${y + i * 12}" text-anchor="${a}">${s}</text>`).join('');
const $ = id => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };
const MIN = MAP.first || 1; // floor 2 starts partway through its book
let CH = MIN, TAB = 'story', SEL = null, REGION = '', view = { k: 1, x: 0, y: 0 }, anim = 0;
const { max: MAX, U } = MAP;
{ const s = +store.get(MAP.key); if (s >= MIN && s <= MAX) CH = Math.floor(s); }
const svg = $('map'), world = $('world');
const upto = a => a.filter(n => n[0] <= CH), last = a => { const u = upto(a); return u.length ? u[u.length - 1][1] : ''; };
const cn = c => MAP.names ? MAP.names[c - 1] : MAP.epilogue && c === MAP.max ? 'Epilogue' : 'Ch ' + c; // a floor with no chapters of its own names its steps
const kindOf = p => p.bossCh > CH ? p.pre || 'mob' : p.kind; // a boss room is not marked as one until the book says so
const alsoOf = p => (p.also || []).filter(a => CH >= (a[3] || 1) && CH <= (a[4] || MAX));
const nameOf = p => p.name || last(p.lab), byId = {};
PLACES.forEach(p => byId['p:' + p.id] = p); HOODS.forEach(h => byId['h:' + h.id] = h);
const pt = ([x, y]) => (x * U).toFixed(2) + ' ' + (-y * U).toFixed(2), line = a => 'M' + a.map(pt).join('L'), geo = { line, U, maze };

// A made-up maze for texture inside a neighborhood (depth-first, fixed seed, so it never changes)
function maze(seed, n = 9, U = 100) {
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
  me: '<circle r="7" fill="#fff"/><circle r="5" fill="#efc443" stroke="#000" stroke-width="1.5"/>',
};

function draw() {
  const { line } = geo, over = MAP.over(CH, geo);
  let h = '';
  HOODS.forEach(n => { if (n.ch > CH) return; const id = 'h:' + n.id;
    if (n.shape) { h += `<g class="hood${SEL === id ? ' on' : ''}" data-id="${id}"><path class="sh" style="fill:${n.col}" d="${n.shape}"/></g>`; return; }
    h += `<g class="hood${n.conf === 'g' ? ' gs' : ''}${SEL === id ? ' on' : ''}" data-id="${id}" transform="translate(${n.x * U} ${-(n.y + (n.h || 1)) * U})"><rect x="3.5" y="3.5" width="${(n.w || 1) * U - 7}" height="${(n.h || 1) * U - 7}" fill="${n.col}"/>${n.tex === undefined ? `<path d="${MAZE[n.id]}"/>` : n.tex}</g>`; });
  let r = ''; const segs = ROUTE.filter(s => s[0] <= CH), now = segs.length ? segs[segs.length - 1][0] : 0;
  segs.forEach(s => s.slice(1).forEach(a => { if (a.length > 1) r += `<path class="rt${s[0] === now ? ' now' : ''}" d="${line(a)}"/>`; }));
  world.innerHTML = MAP.under(CH, geo) + h + over + r;
  // markers and labels keep their size on screen
  const m = [], add = (id, x, y, html, label, o = {}) => m.push({ id, x: x * U, y: -y * U, html, label, ...o });
  MAP.labels(CH).forEach(([x, y, t, side, min]) => add('', x, y, '', t, { cls: 'area', pr: 5, side, min }));
  HOODS.forEach(n => { if (n.ch <= CH) for (const [x, y] of n.at || [[n.x + (n.w || 1) / 2, n.y + (n.h || 1) - .13 * 100 / U]]) add('h:' + n.id, x, y, '', nameOf(n) + (n.conf === 'g' ? ' ?' : ''), { cls: 'hl', pr: 6 }); });
  PLACES.forEach(p => { if (p.ch <= CH && !(CH >= p.gone)) for (const [x, y, big] of [[p.x, p.y, p.big], ...alsoOf(p)]) add('p:' + p.id, x, y, GL[kindOf(p)], nameOf(p) + (p.conf === 'g' ? ' ?' : ''), { pr: big ? 7 : 3, nw: p.ch === CH }); });
  if (segs.length) { for (const e2 of segs[segs.length - 1].slice(1)) { const q = e2[e2.length - 1]; add('', q[0], q[1], GL.me, 'Carl & Donut', { cls: 'me', pr: 8, me: 1 }); } }
  else if (CH === 1) add('', PLACES[0].x + .02, PLACES[0].y - .02, GL.me, 'Carl & Donut', { cls: 'me', pr: 8, me: 1 });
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
  const tiny = view.k < (MAP.tiny || 0); // zoomed out past the floor itself: keep only the bubbles and Carl
  for (const o of MARKS) { const own = byId[o.id] || {}; o.off = !o.me && o.cls !== 'area' && (tiny && !own.out || view.k < (own.min || 0)); o.g.style.display = o.off ? 'none' : ''; if (o.off) continue; o.sx = view.x + o.x * view.k; o.sy = view.y + o.y * view.k; 
    const s = far && o.pr < 7 && o.html && o.id !== SEL ? .62 : far ? .85 : 1; o.g.setAttribute('transform', `translate(${o.sx.toFixed(1)} ${o.sy.toFixed(1)})`);
    const gl = o.g.querySelector('.gl'); if (gl) gl.setAttribute('transform', `scale(${s})`); o.r = o.html ? 11 * s : 0;
    if (o.html && o.sx > -20 && o.sy > -20 && o.sx < W + 20 && o.sy < H + 20) used.push([o.sx - o.r + 2, o.sy - o.r + 2, o.sx + o.r - 2, o.sy + o.r - 2]); }
  const order = [...MARKS].sort((a, b) => (b.id === SEL && !!SEL) - (a.id === SEL && !!SEL) || b.pr - a.pr);
  for (const o of order) {
    if (o.off) continue;
    let spot = null; const w = o.w, r = o.r + 4;
    const min = o.cls === 'area' ? o.min || .6 : o.cls === 'hl' ? MAP.hoodMin || 1 : o.pr >= 7 ? 0 : MAP.minor;
    if (o.sx > 0 && o.sy > 0 && o.sx < W && o.sy < H && (view.k >= min || (SEL && o.id === SEL))) {
      const c = o.html ? [[r, 0], [-r - w, 0], [-w / 2, -r - 10], [-w / 2, r + 10], [r - 4, -r - 6], [-r - w + 4, r + 6], [r - 4, r + 6], [-r - w + 4, -r - 6]] : o.side ? [[8, 0]] : o.cls === 'hl' ? [[-w / 2, 0], [-w / 2, (MAP.hoodStep || 37) * view.k], [-w / 2, 2 * (MAP.hoodStep || 37) * view.k]] : [[-w / 2, 0]];
      for (const [dx, dy] of c) { const b = [o.sx + dx, o.sy + dy - 10, o.sx + dx + w, o.sy + dy + 9];
        if (b[0] < 2 || b[2] > W - 2 || b[1] < 2 || b[3] > H - 2) continue;
        if (used.some(u => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1])) continue; spot = [dx, dy]; used.push(b); break; }
    }
    if (spot) { o.t.style.display = ''; o.t.setAttribute('transform', `translate(${spot[0].toFixed(1)} ${spot[1].toFixed(1)})`); } else o.t.style.display = 'none';
  }
}

function fly(x0, y0, x1, y1, now) { // bounds in miles
  const W = svg.clientWidth, H = svg.clientHeight, pad = W < 600 ? 14 : 36, k = Math.min((W - 2 * pad) / ((x1 - x0) * U), (H - 2 * pad - 30) / ((y1 - y0) * U), (MAP.cap || 600) / U);
  const to = { k, x: W / 2 - (x0 + x1) / 2 * U * k, y: H / 2 + 12 + (y0 + y1) / 2 * U * k }, from = { ...view }, t0 = performance.now(); cancelAnimationFrame(anim);
  if (now || matchMedia('(prefers-reduced-motion:reduce)').matches) { view = to; place(); return; }
  const step = t => { const u = Math.min(1, (t - t0) / 450), e = 1 - (1 - u) ** 3; view = { k: from.k + (to.k - from.k) * e, x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e }; place(); if (u < 1) anim = requestAnimationFrame(step); };
  anim = requestAnimationFrame(step);
}
const go = (v, now) => fly(...(MAP.early(CH) || MAP.views.find(x => x.id === v).box), now), F = MAP.focus;
const region = () => MAP.region(CH);
const near = a => { const x = (svg.clientWidth / 2 - view.x) / view.k / U, y = (view.y - svg.clientHeight / 2) / view.k / U; return a.reduce((m, p) => Math.hypot(p[0] - x, p[1] - y) < Math.hypot(m[0] - x, m[1] - y) ? p : m); }; // of a place's markers, the one closest to what is on screen

function select(id, move) {
  const o = byId[id]; if (!o || o.ch > CH) return; SEL = id; TAB = 'info'; draw(); panel(); $('pane').scrollTop = 0;
  if (move) { const H = id[0] === 'h', w = H ? o.w || 1 : 0, h = H ? o.h || 1 : 0, [px, py] = near([[o.x, o.y], ...alsoOf(o)]), x = px + w / 2, y = py + h / 2, f = px === o.x && py === o.y && o.f || F, fx = Math.max(f, w * .75), fy = Math.max(f * .8, h * .75); fly(x - fx, y - fy, x + fx, y + fy); }
}

const li = ([c, t], go) => `<li${go ? ` class="go" data-id="p:${go}"` : ''}>${c === CH ? '<i class="nwb">New</i>' : ''}<b data-c="${c}">${cn(c)}</b>${t}</li>`;
function panel() {
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', b.id === 't-' + TAB));
  document.querySelectorAll('[data-view]').forEach(b => { b.hidden = CH < +b.dataset.ch; });
  let h = '';
  if (TAB === 'story') {
    const nw = PLACES.filter(p => p.ch === CH);
    if (nw.length) h += `<div class="newbox"><b>New ${MAP.names ? 'here' : 'in ' + cn(CH)}</b><div class="chips">${nw.map(p => `<button class="chip" data-id="p:${p.id}">${nameOf(p)}</button>`).join('')}</div></div>`;
    h += '<h3>Carl and Donut so far</h3><ul class="facts">' + upto(STORY).reverse().map(s => li(s, s[2])).join('') + '</ul>';
    h += `<p class="src">${MAP.source}</p>`;
  } else if (TAB === 'info') {
    const o = byId[SEL];
    if (!o || o.ch > CH) h = '<h2>Tap the map</h2><p>Pick a marker or a neighborhood to see what the book says about it.</p>';
    else {
      const n = upto(o.notes), more = o.notes.length - n.length, isH = SEL[0] === 'h';
      h = `<h2>${nameOf(o)}</h2><div class="kind">${isH ? MAP.hoodKind(o) : (o.bossCh > CH && !o.pre ? 'Unexplored' : KIND[kindOf(o)])} - first seen <span data-c="${o.ch}">${cn(o.ch)}</span></div>`;
      if (o.plan && CH >= (o.planCh || o.ch)) { const p = PLANS[o.plan]; h += `<figure class="plan"><svg viewBox="0 0 ${p.w} ${p.h}" role="img" aria-label="Sketch plan">${p.svg()}</svg><figcaption>${p.cap}</figcaption></figure>`; }
      h += `<p class="pos"><b class="c${o.conf}">${CONF[o.conf]}</b>${upto(o.why).map(w => w[1]).join(' ')}</p>`;
      h += '<ul class="facts">' + n.map(x => li(x)).join('') + '</ul>' + (more ? `<p class="hid">${more} more note${more > 1 ? 's' : ''} unlock${more > 1 ? '' : 's'} ${MAP.names ? 'later' : 'in later chapters'}</p>` : '');
    }
  } else if (TAB === 'places') {
    const row = (id, o, c) => `<button class="prow" data-id="${id}"><span class="ic">${c}</span><span>${nameOf(o)}</span><span class="chp" data-c="${o.ch}">${cn(o.ch)}</span></button>`;
    const ic = k => `<svg width="24" height="24" viewBox="-12 -12 24 24">${GL[k]}</svg>`;
    for (const [t, ks] of [['Castles', ['castle']], ['Stairs', ['stairs', 'down']], ['Bosses', ['boss']], ['Safe rooms', ['safe']], ['Tutorial guilds', ['guild']], ['Garages', ['home']], ['Start and finish lines', ['flag']], ['Rings', ['ring']], ['Floats', ['float']], ['Gods', ['god']], ['Bars, shops and guilds', ['shop']], ['Everything else', ['elite', 'club', 'camp', 'sign', 'gate', 'mob', 'x', 'bub', 'room', 'world']]]) {
      const l = PLACES.filter(p => p.ch <= CH && ks.includes(kindOf(p))); if (l.length) h += `<h3>${t}</h3>` + l.map(p => row('p:' + p.id, p, ic(kindOf(p)))).join('');
    }
    const l = HOODS.filter(p => p.ch <= CH); if (l.length) h += '<h3>' + MAP.hoodHead + '</h3>' + l.map(p => row('h:' + p.id, p, `<i style="background:${p.col}"></i>`)).join('');
  } else {
    h = '<h2>How the floor works</h2><ul class="facts">' + upto(RULES).map(r => li(r)).join('') + '</ul>';
    const c = upto(CHECKS), nm = { fits: ['Adds up', '#5b2a86'], odd: ['Does not add up', '#a8044f'], sum: ['The sums', '#7a5a00'] };
    if (c.length) h += '<h3>Do the book\'s numbers fit?</h3><ul class="facts">' + c.map(x => `<li><span class="badge" style="background:${nm[x[1]][1]}">${nm[x[1]][0]}</span><b data-c="${x[0]}">${cn(x[0])}</b>${x[2]}</li>`).join('') + '</ul>';
    h += '<h3>How to read the map</h3><p>' + MAP.legend(CH) + ' A <b class="conf">?</b> marks a guessed spot, and every card says how its position was found.</p>';
  }
  $('pane').innerHTML = h;
}

function setCh(n, fit) {
  CH = Math.max(MIN, Math.min(MAX, n)); store.set(MAP.key, CH); $('ch').value = CH; $('cho').textContent = cn(CH);
  PLACES.forEach(p => { if (p.move && p.ch <= CH) [, p.x, p.y] = upto(p.move).pop(); });
  if (SEL && byId[SEL].ch > CH) SEL = null;
  const r = region() + (MAP.early(CH) || ''); if (r !== REGION || fit) { REGION = r; draw(); panel(); go(region(), fit); } else { draw(); panel(); }
}
$('ch').min = MIN; $('ch').max = MAX; if (MAP.note) document.querySelector('.note').textContent = MAP.note;
document.querySelector('.tools').insertBefore(MAP.views.reduce((f, v) => { const b = document.createElement('button'); b.textContent = v.label; b.dataset.view = v.id; b.dataset.ch = v.ch; b.hidden = true; f.append(b); return f; }, document.createDocumentFragment()), $('bReset'));
$('ch').oninput = e => setCh(+e.target.value); $('chm').onclick = () => setCh(CH - 1); $('chp').onclick = () => setCh(CH + 1);
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { TAB = b.id.slice(2); panel(); $('pane').scrollTop = 0; });
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => go(b.dataset.view));
$('bCarl').onclick = () => { const [x, y] = near(MARKS.filter(m => m.me).map(m => [m.x / U, -m.y / U])); fly(x - F, y - F * .8, x + F, y + F * .8); };
$('bReset').onclick = () => { SEL = null; draw(); panel(); go(region()); };
$('pane').onclick = e => { const t = e.target.closest('[data-id]'); if (t) select(t.dataset.id, true); };
const zoom = (f, cx = svg.clientWidth / 2, cy = svg.clientHeight / 2) => { cancelAnimationFrame(anim); const k = Math.max((MAP.min || 12) / U, Math.min((MAP.cap || 600) * 2.4 / U, view.k * f)), g = k / view.k; view = { k, x: cx - (cx - view.x) * g, y: cy - (cy - view.y) * g }; place(); };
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
