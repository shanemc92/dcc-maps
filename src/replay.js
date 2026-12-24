/* The replay behind the Play button: Carl's route, chapter by chapter, on the map as it was in each one.
   It stops at the chapter you have read up to unless you tick Past my chapter. The slider and the saved chapter stay yours the whole time.
   Its state is PL, which flat-map.js declares, because the map asks it where Carl is. PL.legs is only set while he is moving.
   It is a block of its own so that its names cannot clash with a floor's; the map calls PL.play, PL.relimit and PL.replay. */
(() => {
const LEAD = .5; // seconds for the camera to get into place before he sets off
const slow = matchMedia('(prefers-reduced-motion:reduce)');
const pathsAt = c => ROUTE.filter(r => r[0] === c).map(r => r.slice(1));
const stops = () => [...new Set([...STORY, ...ROUTE].map(e => e[0]))].filter(c => c <= (PL.past ? MAX : PL.user)).sort((a, b) => a - b);

function caption() { // the chapter's story, or else what the book says there about the place nearest to where he ends up
  const s = STORY.filter(e => e[0] === CH); if (s.length) return s.map(e => e[1]).join(' ');
  const end = pathsAt(CH).pop()[0].slice(-1)[0], far = p => Math.hypot(p.x - end[0], p.y - end[1]), l = PLACES.filter(p => p.ch <= CH && !(CH >= p.gone) && p.notes.some(n => n[0] === CH)).sort((a, b) => far(a) - far(b));
  return l.length ? nameOf(l[0]) + ': ' + l[0].notes.find(n => n[0] === CH)[1] : 'On the move.';
}

function show(i, moving) { // step i, with Carl about to set off or already there
  PL.i = i; CH = PL.steps[i]; const legs = pathsAt(CH);
  PL.legs = moving && !slow.matches && legs.some(l => l.some(p => p.length > 1)) ? legs : null;
  if (PL.legs) leg(0); PL.t = 0;
  refresh(); if (TAB === 'story') $('pane').scrollTop = 0;
  const c = caption(); PL.read = 1.2 + c.length / 28; // seconds, enough to read it
  $('pch').textContent = cn(CH); $('pcap').textContent = c; count(); track();
}
const leg = n => { PL.n = n; PL.u = PL.took = 0; PL.wait = LEAD; PL.at = PL.legs[n].map(p => p[0]); if (!n) PL.g.innerHTML = ''; };
const count = () => { $('pstep').textContent = `${PL.i + 1} / ${PL.steps.length}`; };
const button = () => { $('pplay').textContent = PL.playing ? 'Pause' : 'Play'; };

function track() { // the camera: the chapter's own view, or the whole way there if he starts or ends up outside it
  if (!PL.follow) return; const [x0, y0, x1, y1] = MAP.early(CH) || MAP.views.find(v => v.id === region()).box, mx = (x1 - x0) * .08, my = (y1 - y0) * .08;
  const inside = ([x, y]) => x > x0 - mx && x < x1 + mx && y > y0 - my && y < y1 + my, me = MARKS.filter(m => m.me).map(m => [m.x / U, -m.y / U]), legs = pathsAt(CH);
  if (PL.legs) PL.way = PL.legs[PL.n].find(p => inside(p[p.length - 1])) || PL.legs[PL.n][0];
  const way = PL.legs ? PL.way : !me.length || me.some(inside) ? [] : legs.length ? legs[legs.length - 1][0] : me, wide = !way.every(inside);
  const key = [wide ? way : region(), MAP.early(CH), $('playbar').offsetHeight].join(); if (key === PL.key) return; PL.key = key; // the bar grows with its caption, and takes the room from the map
  if (!wide) { go(region()); return; }
  const X = way.map(p => p[0]), Y = way.map(p => p[1]), a = [Math.min(...X), Math.max(...X)], b = [Math.min(...Y), Math.max(...Y)], w = Math.max((a[1] - a[0]) * .65, F), h = Math.max((b[1] - b[0]) * .65, F * .8), x = (a[0] + a[1]) / 2, y = (b[0] + b[1]) / 2;
  fly(x - w, y - h, x + w, y + h);
}

const reach = p => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
function part(p, u) { // the first u of a path, 0 to 1
  let left = reach(p) * u; const out = [p[0]];
  for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d >= left) { const k = d ? left / d : 1; out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); break; } left -= d; out.push(b); }
  return out;
}
function run() {
  const e = PL.u < .5 ? 2 * PL.u * PL.u : 1 - (2 - 2 * PL.u) ** 2 / 2, now = PL.legs[PL.n].map(p => part(p, e)); PL.at = now.map(p => p[p.length - 1]);
  PL.g.innerHTML = PL.trail ? [...PL.legs.slice(0, PL.n).flat(), ...now].filter(p => p.length > 1).map(p => `<path class="rt now" d="${line(p)}"/>`).join('') : '';
  MARKS.filter(m => m.me).forEach((m, i) => { if (PL.at[i]) { m.x = PL.at[i][0] * U; m.y = -PL.at[i][1] * U; } }); place();
}
function tick(now) {
  if (!PL.on || !PL.playing) { return; } PL.frame = requestAnimationFrame(tick);
  const real = PL.last ? Math.min(.1, (now - PL.last) / 1000) : 0, dt = real * PL.speed; PL.last = now;
  if (!PL.legs) { PL.t += dt; if (PL.t > PL.read) next(); return; }
  if ((PL.wait -= real) > 0) return;
  if (!PL.took) PL.took = Math.max(.7, Math.min(3.5, reach(PL.follow ? PL.way : PL.legs[PL.n][0]) * U * view.k / 240)); // about the same speed on screen, whatever the scale
  PL.t += dt; PL.u = Math.min(1, PL.u + dt / PL.took); run(); if (PL.u < 1) return;
  if (PL.n + 1 < PL.legs.length) { leg(PL.n + 1); draw(); } else { PL.legs = null; PL.read = Math.max(PL.read, PL.t + .9); draw(); }
  track();
}
const play = on => { cancelAnimationFrame(PL.frame); if (on) { PL.last = 0; PL.frame = requestAnimationFrame(tick); } PL.playing = on; button(); };
function next() {
  if (PL.i + 1 < PL.steps.length) { show(PL.i + 1, true); return; }
  play(false); $('pcap').textContent = PL.past || PL.user === MAX ? 'The end of the route.' : `That's as far as ${cn(PL.user)}. Tick "Past my chapter" or move the slider to keep going.`;
}
function relimit() { PL.steps = stops(); if (PL.i >= PL.steps.length) { play(false); show(PL.steps.length - 1); } else count(); } // you have read further, or less far
function replay(on) {
  PL.on = on; PL.legs = null; $('playbar').hidden = !on; for (const e of [$('stage'), document.body]) e.classList.toggle('playing', on); $('bPlay').textContent = on ? 'Stop' : 'Play'; resized();
  if (!on) { play(false); setCh(PL.user, true); return; }
  PL.user = CH; PL.past = $('ppast').checked = false; PL.follow = $('pfollow').checked = true; PL.key = ''; SEL = null; TAB = 'story'; PL.steps = stops(); show(0, true); play(true);
}

Object.assign(PL, { play, relimit, replay });
$('bPlay').onclick = () => replay(!PL.on); $('pclose').onclick = () => replay(false);
$('pplay').onclick = () => { const on = !PL.playing; if (on && !PL.legs && PL.i + 1 >= PL.steps.length) show(0, true); play(on); };
$('pprev').onclick = () => { play(false); show(Math.max(0, PL.i - 1)); }; $('pnext').onclick = () => { play(false); show(Math.min(PL.steps.length - 1, PL.i + 1)); };
$('pspeed').onchange = e => { PL.speed = +e.target.value; }; PL.speed = +$('pspeed').value; // some browsers remember the last pick
$('pfollow').onchange = e => { PL.follow = e.target.checked; PL.key = ''; track(); };
$('ptrail').onchange = e => { PL.trail = e.target.checked; draw(); if (PL.legs) run(); }; PL.trail = $('ptrail').checked;
$('ppast').onchange = e => { PL.past = e.target.checked; relimit(); };
})();
