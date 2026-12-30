// Typed screen, the example. Two short thoughts in six seconds: the sentence waits in one place, everything behind it is swapped about three times a second.
import * as T from '/styles/typed-screen/style.js';
import { turns } from '/core/kit.js';
const { C, E, p, spring, lerp, clamp, hash, rgba, blur, circle, rr, at, screen, typed, PI } = T;
const ONE = 'what was I looking for', TWO = 'it was the first tab';
// the pile begins, the pages start to go back, one page's time, the first tab is reached, the end
const PILE = 2.14, FLIP = 3.18, STEP = .35, HOME = FLIP + 5 * STEP, END = 6.2;

// ---- small drawing helpers
const disc = (q, x, y, r, c) => { q.fillStyle = c; circle(q, x, y, r); q.fill(); };
const ring = (q, x, y, r, w, c) => { q.strokeStyle = c; q.lineWidth = w; circle(q, x, y, r); q.stroke(); };
const box = (q, x, y, w, h, r, c) => { q.fillStyle = c; rr(q, x, y, w, h, r); q.fill(); };
const shade = (gradient, stops) => { stops.forEach(s => gradient.addColorStop(...s)); return gradient; };
function wave(q, w, h, y, a, s, c) {
  q.fillStyle = c; q.beginPath(); q.moveTo(0, h);
  for (let i = 0; i <= 40; i++) q.lineTo(w * i / 40, h * (y + a * Math.sin(i * .21 + s) + a * .4 * Math.sin(i * .47 + s * 2)));
  q.lineTo(w, h); q.fill();
}
// the whole picture out of focus, inside the glass
const soften = (q, px) => { q.save(); q.setTransform(1, 0, 0, 1, 0, 0); blur(q, px); q.drawImage(q.canvas, 0, 0); q.restore(); };
// a soft dark place in the middle, so a white sentence reads on any picture
function dim(q, S, a) {
  const R = S.W * .62, g = shade(q.createRadialGradient(0, 0, 0, 0, 0, R), [[0, `rgba(0,0,0,${a})`], [.6, `rgba(0,0,0,${a * .7})`], [1, 'rgba(0,0,0,0)']]);
  at(q, S.W / 2, S.H / 2, { sx: 1, sy: S.tall ? .5 : .42 }, () => { q.fillStyle = g; q.fillRect(-R, -R, R * 2, R * 2); });
}

// ---- invented web pages without a word: a ground, then one large shape that is always moving (u = seconds, m = the shorter side). ink = the colour a sentence needs on it
const wide = (w, h) => w > h;
const SITES = {
  dunes: { ground: ['#ffb84d', '#e4571a'], ink: C.ink, draw(q, w, h, m, u) {
    disc(q, w * .77, h * .34, m * .19, '#fff4d6'); wave(q, w, h, .74, .05, u * 1.4, '#c2440f'); wave(q, w, h, .87, .06, 2 - u * 2, '#7c220a'); } },
  planet: { ground: ['#070b22', '#1a2c86'], ink: C.white, draw(q, w, h, m, u) {
    const R = w * .72, y = h * (.76 - u * .06) + R, g = q.createRadialGradient(w / 2, y, R * .86, w / 2, y, R * 1.12);
    q.fillStyle = shade(g, [[0, '#03050f'], [.5, '#0a1440'], [.54, '#dce8ff'], [.6, '#3f6dff'], [1, 'rgba(26,44,134,0)']]); q.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) disc(q, w * hash(i), h * .66 * hash(i + 60), m * .0016 * (1 + 2 * hash(i + 9)), '#cfd8ff'); } },
  poster: { ground: ['#f3efe4', '#e2dbc9'], ink: C.ink, draw(q, w, h, m, u) {
    disc(q, w * .15, h * (.1 + u * .04), m * (wide(w, h) ? .3 : .24), '#e0342f'); ring(q, w * .86, h * .86, m * (.27 + u * .05), m * .11, '#14532f');
    q.fillStyle = '#101012'; q.fillRect(w * .42, h * (.78 - u * .1), m * .08, h); } },
  rings: { ground: ['#260c4c', '#b02c86'], ink: C.white, draw(q, w, h, m, u) {
    for (let i = 9; i > 0; i--) disc(q, w * .84, h * .88, m * (.13 * i + u * .1), i % 2 ? '#d23f90' : '#3a1168'); } },
  sea: { ground: ['#0f5a46', '#052a22'], ink: C.white, draw(q, w, h, m, u) {
    disc(q, w * .8, h * .3, m * .15, '#c8f5dc'); ['#1d8a69', '#5fd3a3', '#0f5a46', '#c8f5dc'].forEach((c, i) => wave(q, w, h, .74 + i * .07, .035, i * .8 + u * 2, c)); } },
  night: { ground: ['#1d1a2e', '#08080d'], ink: C.white, draw(q, w, h, m, u) {
    const y = h * (wide(w, h) ? .4 : .58);
    q.save(); q.beginPath(); q.rect(0, 0, w, h); q.arc(w * .82 - m * (.1 + u * .04), y - m * .04, m * .215, 0, PI * 2); q.clip('evenodd'); disc(q, w * .82, y, m * .24, '#f4e9d2'); q.restore();
    for (let i = 0; i < 180; i++) { const row = i / 30 | 0; disc(q, w * (i % 30) / 29, h * (.78 + row * .05), m * .0035 * (2 + row), '#8a7cff'); } } },
  lines: { ground: ['#f4f4f2', '#dcdcda'], ink: C.ink, draw(q, w, h, m, u) {
    ring(q, w * .88, h * (wide(w, h) ? .4 : .62), m * (.19 + u * .05), m * .13, C.ink); q.strokeStyle = C.ink; q.lineWidth = m * .006;
    for (let i = 0; i < 16; i++) { q.beginPath();
      for (let j = 0; j <= 60; j++) q.lineTo(w * j / 60, h * (.78 + i * .018 + .05 * Math.sin(j * .11 + i * .14 + u * 2) + .025 * Math.sin(j * .23 - i * .1))); q.stroke(); } } } };
function site(q, name, x, y, w, h, u) {
  const { ground, ink, draw } = SITES[name], m = Math.min(w, h), left = w * (wide(w, h) ? .272 : .185), soft = rgba(ink, .6);
  q.save(); q.beginPath(); q.rect(x, y, w, h); q.clip(); q.translate(x, y);
  q.fillStyle = shade(q.createLinearGradient(0, 0, 0, h), [[0, ground[0]], [1, ground[1]]]); q.fillRect(0, 0, w, h); draw(q, w, h, m, u);
  disc(q, w * .14, h * .075, m * .016, ink); for (let i = 0; i < 4; i++) box(q, w * (.46 + i * .07), h * .07, w * .045, m * .01, 9, soft); box(q, w * .77, h * .05, w * .09, m * .05, m, ink);
  box(q, left, h * .565, w * .3, m * .012, 9, soft); box(q, left, h * .595, w * .22, m * .012, 9, soft); box(q, left, h * .635, m * .2, m * .062, m, ink); q.restore();
}
// the same page in a small window
function pane(q, name, x, y, w, h, u) {
  const b = w * .055; q.save(); q.shadowColor = 'rgba(0,0,0,.6)'; q.shadowBlur = 40; q.shadowOffsetY = 18; box(q, x, y - b, w, h + b, b * .35, '#26262b'); q.restore();
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => disc(q, x + b * (.6 + i * .5), y - b / 2, b * .15, c)); site(q, name, x, y, w, h, u);
}

// ---- the first tab: a search field with a sun coming up behind it. The film starts here and comes back here
function first(q, S, u) {
  const { W, H, tall, x0, y0, size } = S, z = size / 69, w = (tall ? 1150 : 1400) / z, R = W * (tall ? 1 : .6), y = H / 2 + R * (.96 - u * .05), g = q.createRadialGradient(W / 2, y, 0, W / 2, y, R * 1.55);
  q.fillStyle = shade(g, [[0, '#fff0c4'], [.32, '#ffbf62'], [.52, C.hot], [.59, '#c43a0c'], [.64, '#6a1a0a'], [1, C.night]]); q.fillRect(-W * .2, -H * .2, W * 1.4, H * 1.4);
  at(q, x0, y0, { s: z }, () => { rr(q, -46, -76, w + 4, 120, 60); q.clip(); T.ask(q, 'search', { x: 0, y: 0, w, title: '' }); }); // ask paints its own dark ground, so only its field is let through
}
const TABS = ['first', 'night', 'lines', 'rings', 'poster', 'planet'];
const bar = S => S.tall ? { x: 26, y: 236, w: 146, h: 96 } : { x: 60, y: 66, w: 252, h: 86 };
function tabs(q, S, n, on) { // n tabs are open, `on` is the lit one
  const b = bar(S), all = [-300, -300, S.W + 600, 300 + b.y + b.h]; q.save(); q.beginPath(); q.rect(...all); q.clip(); q.fillStyle = '#121215'; q.fillRect(...all);
  TABS.slice(0, n).forEach((name, i) => {
    const x = b.x + i * b.w, y = b.y + b.h / 2, lit = clamp(1 - Math.abs(i - on)), { ground: [c, c2], ink } = SITES[name] || { ground: ['#3a1a12', C.hot], ink: C.white };
    box(q, x, b.y, b.w - 10, b.h + 30, 18, '#232329'); q.globalAlpha = lit; box(q, x, b.y, b.w - 10, b.h + 30, 18, c); q.globalAlpha = 1;
    disc(q, x + 34, y, 15, c2); box(q, x + 62, y - 5, b.w - (S.tall ? 98 : 130), 10, 5, rgba(lit > .5 ? ink : C.white, .6)); }); q.restore();
}

// ---- a wall of open pages, and one hot glass that hunts across it
function hunt(q, S, x, y, r, z, u) {
  const wx = S.W / 2 - x - 60 * u, wy = S.H / 2 - y, side = 2480;
  at(q, x, y, { s: z * (1 + u * .35) }, () => {
    q.save(); T.picture(q, S.wall, wx, wy, side, side, { a: .36 }); circle(q, 0, 0, r); q.clip(); T.picture(q, S.wall, wx * 2.2, wy * 2.2, side * 2.2, side * 2.2);
    q.fillStyle = shade(q.createRadialGradient(-r * .2, -r * .25, r * .3, 0, 0, r), [[0, 'rgba(255,255,255,.1)'], [.7, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.75)']]); q.fillRect(-r, -r, r * 2, r * 2); q.restore();
    const grip = shade(q.createLinearGradient(0, -r * .13, 0, r * .13), [[0, '#ffd0a0'], [.3, C.hot], [1, '#6e1d05']]);
    q.save(); q.rotate(PI / 4); box(q, r * 1.04, -r * .13, r * 2.4, r * .26, r * .13, grip); q.restore();
    const rim = shade(q.createConicGradient(-2.4, 0, 0), [[0, '#ffe2c0'], [.16, C.hot], [.5, '#8a2706'], [.62, '#ff9a4d'], [.8, C.hot], [1, '#ffe2c0']]);
    ring(q, 0, 0, r, r * .15, rim); ring(q, 0, 0, r * .93, r * .012, 'rgba(255,240,220,.7)');
  });
}
// ---- the question mark the sentence forgot, measured by the screen
function query(q, x, y, s, turn) {
  at(q, x, y, { r: turn }, () => {
    q.font = `700 ${s}px TS`; q.textAlign = 'center';
    q.fillStyle = shade(q.createLinearGradient(0, -s * .4, 0, s * .4), [[0, '#ffd08a'], [.45, C.hot], [1, '#c23a08']]); q.fillText('?', 0, s * .36); q.textAlign = 'left';
    T.pick(q, -s * .27, -s * .39, s * .54, s * .56); T.pick(q, -s * .1, s * .19, s * .2, s * .2, 1, C.pick); });
  T.arrow(q, [x - s * .5, y - s * .2], [x + s * .1, y + s * .28], s * .2); T.arrow(q, [x + s * .1, y + s * .28], [x + s * .7, y - s * .3], s * .16);
}

// ---- One. Waits: the sentence. Changes: the search page, then the lens and the question mark, five swaps. Out: it is deleted while pages pile up over the lens
const LAND = { // where the seven pages of the pile land, the last one on the sentence
  wide: [[.14, .07], [.86, .93], [.52, .02], [.18, .95], [.9, .1], [.53, 1.02], [.5, .59]],
  tall: [[.2, .1], [.82, .9], [.86, .2], [.14, .8], [.3, .3], [.7, .72], [.5, .55]] };
const LANDS = ['night', 'rings', 'sea', 'poster', 'planet', 'dunes', 'planet'];
function looking(k, t, S, glass) {
  const { W, H, tall, size, full } = S, m = Math.min(W, H), { i, t: u } = turns(t, 0, [.44, .36, .36, .36, .36, 9]), push = 1 + u * .3, pw = tall ? 760 : 820;
  const shots = [
    { paint: q => { first(q, S, END - HOME + u); tabs(q, S, 1, 0); } },
    { paint: q => { hunt(q, S, W * .56, H / 2, m * .52, 1.1, u); soften(q, 34); }, glow: .3 },
    { paint: q => hunt(q, S, W * .24, H * .3, m * .4, 1, u) },
    { paint: q => query(q, W / 2 + size, H * .6, H * (tall ? 1.7 : 2.1) * push, -.12), bulge: .3 },
    { paint: q => query(q, W / 2, H / 2, H * (tall ? .74 : 1.1) * push, .05), sym: 1, cell: 24, gain: 1.7, glow: .3 },
    { paint: q => hunt(q, S, W * .76, H * .66, m * .46, 1.05, u), sym: 1 - p(t, PILE + .1, PILE + .7, E.lin), cell: 15, gain: 1.6 }];
  const { paint, ...signs } = shots[i], grow = p(t, PILE + .56, FLIP, E.io3);
  screen(k, t, q => { paint(q); if (i) dim(q, S, .55);
    LAND[S.fmt === 'wide' ? 'wide' : 'tall'].forEach(([x, y], j) => { const a = t - PILE - j * .08; if (a < 0) return; // each page comes from its nearest edge, the last one grows until it is the place we are in
      const from = [x * W - pw / 2, y * H - pw * .3 + (1 - spring(a, 2, 9)) * (y < .5 ? -260 : 260), pw, pw * .6]; pane(q, LANDS[j], ...from.map((v, d) => lerp(v, full[d], j === 6 ? grow : 0)), a); });
    if (grow > 0) at(q, 0, -(full[1] + 80) * (1 - grow), {}, () => tabs(q, S, 6, 5)); }, { ...glass, ...signs });
  return C.white;
}
// ---- Two. Waits: the new sentence, typed from the place the old one was deleted to. Carried across: the last page of the pile, and the cursor. Changes: one tab back at a time, until only the first is left
function found(k, t, S, glass) {
  const { W, H, tall, x0, y0, size, full } = S, { i, t: u } = turns(t, FLIP, [STEP, STEP, STEP, STEP, STEP, 9]), n = 5 - i, b = bar(S), ink = n ? SITES[TABS[n]].ink : C.white;
  const look = !n ? T.resolve(u, 0, .16, { big: 44, small: 14 }) : TABS[n] === 'rings' ? { sym: 1, cell: 26, gain: 1.4 } : ink === C.ink ? { bands: 1, moire: .8 } : {};
  screen(k, t, q => {
    if (n) at(q, W / 2 - (i ? 90 * (1 - p(u, 0, STEP)) : 0), H / 2, { s: 1 + u * .16 }, () => site(q, TABS[n], full[0] - W / 2, full[1] - H / 2, full[2], full[3], u)); else first(q, S, u);
    tabs(q, S, n + 1, i ? n + 1 - p(u, 0, .16) : 5); if (n) return;
    const a = p(u, .15, .5, E.io3) * (1 - p(t, END - .5, END - .2)); // the screen measures what it found
    T.pick(q, b.x - 12, b.y - 14, b.w + 14, b.h + 24, a); T.arrow(q, [x0 + size * 3, y0 - size * 1.3], [b.x + b.w * .6, b.y + b.h + 24], tall ? -90 : 60, a, 'rgba(255,255,255,.9)', 3.4); }, { ...glass, ...look });
  return ink;
}

export default { title: 'The first tab', dur: 6.2, fps: 60, shutter: .4,
  async setup(S) {
    await T.load(); T.setup(S); S.wall = document.createElement('canvas'); S.wall.width = S.wall.height = 4000; const q = S.wall.getContext('2d'), names = Object.keys(SITES).slice(0, 6), b = bar(S);
    S.size = S.tall ? 86 : 108; S.x0 = S.W / 2 - T.wide(q, ONE, S.size) / 2; S.y0 = S.H / 2 + S.size * .34; // both sentences begin exactly here
    S.full = [-S.W * .13, b.y + b.h, S.W * 1.26, S.H * 1.13 - b.y - b.h]; // a page as large as the screen, and a little past it
    q.fillRect(0, 0, 4000, 4000); q.translate(2000, 2000); q.rotate(-.13); // the wall of pages is painted once
    for (let j = -4; j < 5; j++) for (let i = -4; i < 4; i++) pane(q, names[(i * 2 + j * 3 + 40) % 6], i * 760 + (j & 1) * 300, j * 540, 700, 440, 0);
  },
  draw(k, t, S) {
    const glass = { ground: '#050507', bulge: .2, bands: .5, moire: .35, glow: .16 }, ink = (t < FLIP ? looking : found)(k, t, S, glass);
    // the sentence comes last and straight on the frame: never scaled, always sharp, always in the same place
    const line = { x: S.x0, y: S.y0, size: S.size, color: ink }; k.save(); if (ink === C.white) { k.shadowColor = 'rgba(0,0,0,.8)'; k.shadowBlur = 24 * S.scale; }
    if (t < FLIP - .16) typed(k, t, ONE, { ...line, start: -.05, cps: 24, out: FLIP - .54, outCps: 66 });
    else if (t < END - .3) typed(k, t, TWO, { ...line, start: FLIP - .16, cps: 26, out: END - .65, outCps: 60 });
    else typed(k, t - .15, '', line); // typed() hides the cursor after deleting. An empty line keeps it blinking, and it is lit when the loop closes
    k.restore();
  } };
