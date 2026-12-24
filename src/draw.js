/* Drawing helpers for the flat maps' data files. build.py puts this in front of src/floor-N.js. */
const D = Math.PI / 180;
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647; // random numbers from a fixed seed, so nothing ever changes
const at = (deg, r, o = [0, 0]) => [o[0] + r * Math.sin(deg * D), o[1] + r * Math.cos(deg * D)]; // a compass bearing and a distance
const blob = (x, y, rx, ry, s, n = 30) => { // a wobbly outline
  const q = rnd(s * 977), o = q() * 6;
  return Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, k = .93 + .07 * Math.sin(3 * a + o) + (q() - .5) * .08; return [x + k * rx * Math.cos(a), y + k * ry * Math.sin(a)]; });
};
// SVG paths from map units: U is how many pixels a unit is, n how many decimals to keep
const pen = (U, n = 1) => {
  const P2 = (x, y) => `${(x * U).toFixed(n)} ${(-y * U).toFixed(n)}`, poly = (a, close) => 'M' + a.map(p => P2(...p)).join('L') + (close ? 'z' : '');
  const bx = (x0, y0, x1, y1) => poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], true); // by its corners
  return {
    P2, poly, bx,
    rect: (x, y, w, h) => bx(x - w / 2, y - h / 2, x + w / 2, y + h / 2), // by its middle
    disc: (x, y, r) => `M${P2(x - r, y)}a${r * U} ${r * U} 0 1 0 ${2 * r * U} 0a${r * U} ${r * U} 0 1 0 ${-2 * r * U} 0z`,
    curve: a => { let d = 'M' + P2(...a[0]); for (let i = 0; i < a.length - 1; i++) { const p = a[i - 1] || a[i], q = a[i], r = a[i + 1], s = a[i + 2] || r; d += `C${P2(q[0] + (r[0] - p[0]) / 6, q[1] + (r[1] - p[1]) / 6)} ${P2(r[0] - (s[0] - q[0]) / 6, r[1] - (s[1] - q[1]) / 6)} ${P2(...r)}`; } return d; }, // smooth, through every point
  };
};
