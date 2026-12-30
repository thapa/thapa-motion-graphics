// Example for Pixel type: two thoughts in six seconds, sixteen places. The little console on legs and all its places are made for this example.
import * as X from '/styles/pixel-type/style.js';
const { C, E, p, spring, lerp, clamp, hash, noise, rr, circle, PI } = X;
// 110 beats a minute: eleven beats are six seconds. The sticker hops on every beat, the places change in the rhythm long, long, short
const BEAT = 6 / 11, HALF = BEAT / 2, LONG = 1.5 * HALF, STEPS = [LONG, LONG, HALF, LONG, LONG, HALF, LONG, LONG, HALF, LONG, LONG, HALF, LONG, LONG, HALF, HALF, HALF];
// a swap falls just before a frame, or the motion blur would mix both places into one picture
const start = n => n && Math.round(STEPS.slice(0, n).reduce((a, b) => a + b, 0) * 60) / 60 - .006, PAD = start(7), PRESS = start(8), OUTSIDE = start(9), HOME = start(16);

// ---- the sticker: a small game console on legs, drawn in a box from -1 to 1. me: what it is doing now
const me = { press: 0, walk: 0, hat: 0, lent: 0 };
function pal(k, edge) {
  const line = (c, w, ...q) => { k.strokeStyle = c; k.lineWidth = w; k.beginPath(); for (let i = 0; i < q.length; i += 2) k[i ? 'lineTo' : 'moveTo'](q[i], q[i + 1]); k.stroke(); };
  const box = (c, x, y, w, h, r, more = 0) => { k.fillStyle = k.strokeStyle = c; k.lineWidth = more; rr(k, x, y, w, h, r); k.fill(); if (more) k.stroke(); };
  const foot = s => { const q = me.walk + (s > 0 ? PI : 0); return [s * .27 + Math.sin(q) * .2, .9 - Math.max(0, Math.cos(q)) * .16]; }, wave = Math.sin(me.walk) * .14, y = -1.02 - (1 - me.hat) * .5;
  const all = (dark, m) => { for (const s of [-1, 1]) { const [a, b] = foot(s); line(dark || '#13245f', .15 + m, s * .27, .45, a, b); line(dark || '#0a1233', .2 + m, a - .02, b + .02, a + .15, b + .02); }
    line(dark || '#4c86f8', .15 + m, -.55, .02, -.86, .2 + wave); line(dark || '#4c86f8', .15 + m, .55, .02, .84, -.2 - wave); box(dark || '#6ea2ff', -.62, -1, 1.24, 1.56, .2, m);
    if (me.hat > .02) { box(dark || C.ice, -.36, y - .3, .72, .36, .16, m); box(dark || '#b9d2ff', -.62, y - .04, 1.24, .13, .06, m); if (!dark) box(C.blue, -.36, y - .13, .72, .1, .01); } };
  k.lineCap = k.lineJoin = 'round'; if (edge) all('#ffffff', .2); all(null, 0);
  box('#4c86f8', -.62, .38, 1.24, .18, .1); box('#13245f', -.48, -.84, .96, .74, .12); box('#0a1233', -.42, -.78, .84, .62, .06);
  // its face is on the screen, in square dots
  for (const s of [-1, 1]) { box(C.ice, s * .2 - .07, -.66, .14, me.press > .3 ? .07 : .2, 0); box(C.ice, s * .16 - .045, -.34, .09, .07, 0); } box(C.ice, -.12, -.29, .24, .07, 0);
  box(C.ice, -.42, .1, .34, .12, .02); box(C.ice, -.31, -.01, .12, .34, .02); k.fillStyle = '#0a2fa8'; circle(k, .27, .17, .19); k.fill();
    if (!me.lent) { k.fillStyle = C.spot; circle(k, .27, .17 - .05 * (1 - me.press), .15); k.fill(); } }

// ---- things made of square dots, and rows of them that all run to the left, because the sticker walks to the right
const ART = {
  heart: '.###...###.|#####.#####|###########|###########|###########|.#########.|..#######..|...#####...|....###....|.....#.....',
    tent: '......#......|.....###.....|....#####....|...###.###...|..###...###..|.###.....###.|###.......###',
  cloud: '......####......|....########....|..############..|.##############.|################|################|.##############.',
    boat: '.....#.......|.....##......|.....###.....|.....####....|.....#####...|.....######..|.....#.......|#############|.###########.|..#########..',
  bird: '##...##|..#.#..|...#...', pine: '......#......|.....###.....|....#####....|...#######...|....#####....|...#######...|..#########..|...#######...|..#########..|.###########.|#############|.....###.....|.....###.....' };
const size = n => { const r = ART[n].split('|'); return [r[0].length, r.length]; }, paths = {};
const pix = (k, n, x, y, cell, color) => { const P = paths[n] ||= (() => { const P = new Path2D(); ART[n].split('|').forEach((r, j) => [...r].forEach((c, i) => c === '#' && P.rect(i, j, 1.02, 1.02))); return P; })();
  k.save(); k.translate(x, y); k.scale(cell, cell); k.fillStyle = color; k.fill(P); k.restore(); };
// y is the line they stand on; go: how far the row has run; each one may stand a little higher or lower (rough) or hop (jump)
const row = (k, S, names, y, cell, gap, go, color, { rough = 0, jump = 0 } = {}) => { const w = 14 * cell + gap, n0 = Math.floor(go / w);
  for (let n = n0; (n - n0 - 1) * w < S.W; n++) { const a = names[Math.floor(hash(n * 3.7 + y) * names.length)], [aw, ah] = size(a);
  pix(k, a, Math.round(n * w - go + (w - aw * cell) / 2), Math.round((y - ah * cell + (hash(n + y) - .5) * rough - (n & 1 ? jump : 0)) / cell) * cell, cell, color); } };
const disc = (k, x, y, r, c, color) => { k.fillStyle = color; k.beginPath(); for (let j = -Math.ceil(r / c); j <= r / c; j++) { const w = Math.round(Math.sqrt(Math.max(0, r * r - (j * c) ** 2)) / c) * c;
  k.rect(x - w, y + j * c, w * 2, c + .5); } k.fill(); };
const DAY = ['#071a5e', '#0a2fa8', '#1c62f3', '#5f92ff', '#a9c5ff', '#e8f0ff'], NIGHT = ['#030a26', '#071a5e', '#0a2fa8', '#1c62f3', '#8db3ff', '#e8f0ff'];

// ---- the places. u: seconds since it came, run: how far things have run, quick at first. sun: draws the sun, between what is far and what is near
const run = (u, t, v = 300) => t * v * .18 - (1 - E.out3(clamp(u / .35))) * v * .06;
function road(k, S, u, t, day, sun) { X.coarse(k, 0, 0, S.W, S.H, 8, (x, y) => { const h = .46 + noise(x * 5 + t * .8) * .03, d = y - .47; if (y < h) return day ? .5 + y * .9 : .1 + y * .5;
  if (d < .004) return day ? .3 : .55; const z = .16 / d, c = .5 + Math.sin(t * 1.7) * .16 * (1 - d * 1.9) ** 2, w = d * 1.05 + .012, a = Math.abs(x - c), s = Math.floor(z * 6 + t * 16) & 1;
  return a < w * .04 ? (s ? .98 : .12) : a < w ? .12 + d * .12 : a < w * 1.16 ? (s ? .98 : .4) : (s ? .46 : .3) + (day ? .16 : 0); }, { ramp: day ? DAY : NIGHT }); sun?.(); }
const land = (k, S, t, sky, hills, ramp = DAY, grain = 8) => X.coarse(k, 0, 0, S.W, S.H, grain, (x, y) => { let q = sky(x, y);
  hills.forEach(([f, v]) => { const e = f(x); if (y > e) q = v - Math.min(.12, (y - e) * .5) + (y - e < .02 ? .12 : 0); }); return q; }, { ramp });
const hill = (b, a, f, t, v) => x => b + noise(x * f + t * v + b * 40) * a, peak = (b, a, f, t, v) => x => { const q = x * f + t * v, i = Math.floor(q), m = Math.abs(q - i - .5) * 2;
  return b - a * (1 - m) * (.55 + .45 * hash(i + b * 9)); };
const P = {
  rings(k, S, u, t, m) { const c = [C.blue, '#0f45cf', '#3f7bf7', '#0b37b4']; for (let i = 13; i >= 0; i--) { const r = (i + (t * 2 / 3) % 1) * 140, n = ((i - Math.floor(t * 2 / 3)) % 4 + 4) % 4; k.fillStyle = c[n];
    k.fillRect(m.x - r, m.y - r, r * 2, r * 2); } },
  cards(k, S, u, t) { X.fill(k, S, '#06206f'); const w = S.tall ? 340 : 400, W = w * 1.08, H = w * 1.42, names = ['house', 'tree', 'key', 'cloud', 'note', 'film'];
    for (let r = 0; r < S.H / H + 1; r++) { const go = run(u, t, 260 + 60 * r) + r * 120, n0 = Math.floor(go / W); for (let n = n0; (n - n0 - 1) * W < S.W; n++) { const h = hash(n * 3 + r * 17);
    X.card(k, n * W - go + w / 2, r * H + w * .3, w, names[Math.floor(h * 6)], Math.floor(hash(n + r * 7) * 3), { title: 'level', no: String(10 + Math.floor(h * 80)), big: .56 }); } } },
  race: (k, S, u, t) => road(k, S, u, t, 0),
  hearts(k, S, u, t) { X.fill(k, S, C.ice); for (let r = 0; r * 330 < S.H + 200; r++) row(k, S, ['heart'], r * 330 + 200, 24, 40, run(u, t, 240) * (1 + .12 * (r % 3)) + r * 130, [C.blue, C.pale, C.deep][r % 3]); },
  face(k, S, u, t, m) { X.fill(k, S); X.portrait(k, S, t, { x: m.x, y: m.y + 40, h: S.tall ? 1900 : 2100, turn: Math.cos(-.9 + u * 3), size: 16, keep: [m.x, m.y, m.h * .7] }); },
  maze(k, S, u, t) { X.fill(k, S, C.night); const c = 120, go = run(u, t, 240), n0 = Math.floor(go / c); k.lineCap = 'square'; for (const [w, col] of [[30, C.blue], [16, C.night]]) { k.strokeStyle = col; k.lineWidth = w;
    k.beginPath(); for (let n = n0; (n - n0 - 1) * c < S.W; n++) for (let j = 0; j * c < S.H + c; j++) { const x = n * c - go, y = j * c; k.moveTo(x, y);
    hash(n * 7.1 + j * 13.3) > .5 ? k.lineTo(x + c, y) : k.lineTo(x, y + c); } k.stroke(); } k.fillStyle = C.ice; for (let n = n0; (n - n0 - 1) * c < S.W; n++) for (let j = 0; j * c < S.H; j++) k.fillRect(n * c - go + 52,
    j * c + 52, 16, 16); },
  stars(k, S, u, t, m) { X.fill(k, S, C.black); for (let i = 0; i < 260; i++) { const a = Math.floor(hash(i) * 90) / 90 * PI * 2, q = (hash(i + 500) + t * .4) % 1, r = 90 + q * q * 1500;
    for (let j = 0; j < 7; j++) { const R = r + j * (10 + q * 34), s = 5 + q * 22; k.fillStyle = [C.white, C.pale, C.blue, C.deep][i % 4]; k.fillRect(m.x + Math.cos(a) * R - s / 2, m.y + Math.sin(a) * R - s / 2, s, s);
    } } },
  // a giant pad: the cross, and the warm button that will be the sun
  pad(k, S, u, t, m, sun, on) { X.fill(k, S, on ? C.blue : C.ice); const x = S.W * (S.tall ? .27 : .2) + (on ? 0 : (1 - E.out3(clamp(u / .3))) * 70), y = S.H * (S.tall ? .22 : .37), c = on ? C.ice : C.ink,
    r = S.tall ? 62 : 84; k.fillStyle = c; k.fillRect(x - r * 3, y - r, r * 6, r * 2); k.fillRect(x - r, y - r * 3, r * 2, r * 6);
    for (let j = 0; j < 12; j++) for (let i = 0; i < 40; i++) k.fillRect(i * 60 - (t * 200) % 60, S.H * (S.tall ? .84 : .9) + j * 30, 22 - j, 14);
      if (on) for (const [d, col] of [[0, C.deep], [.09, C.blue]]) if (u > d) disc(k, sun.x, sun.y, 180 + (u - d) * 5200, 24, col); disc(k, sun.x, sun.y + 16, sun.r + 26, 12, on ? C.ink : C.pale); sun(); },
  press(k, S, u, t, m, sun) { P.pad(k, S, u, t, m, sun, 1); },
  hills(k, S, u, t, m, sun) { land(k, S, t, (x, y) => .55 + y * .6, []); sun(); row(k, S, ['cloud'], S.H * .2, 16, 260, run(u, t, 120), C.white, { rough: 120 });
    const f = [hill(.56, .1, 2.4, t, .5), hill(.7, .1, 1.8, t, .9)]; [[C.blue, 0], [C.deep, 1]].forEach(([c, n]) => { k.fillStyle = c;
    for (let x = 0; x < S.W; x += 12) { const y = Math.round(f[n](x / S.W) * S.H / 12) * 12; k.fillRect(x, y, 12.5, S.H); } }); row(k, S, ['pine'], S.H * (S.tall ? 1.04 : .92), 38, S.tall ? 40 : 300, run(u, t, 460), C.ink,
    { rough: 160 }); },
  forest(k, S, u, t, m, sun) { X.fill(k, S, C.ice); sun(); row(k, S, ['pine'], S.H * .62, 22, -40, run(u, t, 100), '#a9c5ff', { rough: 90 }); row(k, S, ['pine'], S.H * .82, 34, -60, run(u, t, 220), C.blue, { rough: 80 });
    row(k, S, ['pine'], S.H * 1.12, 50, 160, run(u, t, 440), C.ink); },
  sea(k, S, u, t, m, sun) { X.fill(k, S, C.pale); sun(); for (let j = 0; j < 14; j++) { const y = S.H * .5 + j * j * (S.tall ? 5.2 : 3) + j * 12, c = 18 + j * 3, go = run(u, t, 120 + j * 60);
    if (j === 2) row(k, S, ['boat'], y + 14, S.tall ? 17 : 19, 300, go, C.white); k.fillStyle = [C.blue, C.deep, '#3f7bf7'][j % 3];
    for (let x = -((go % c) + c) % c; x < S.W; x += c) k.fillRect(x, y + Math.round(Math.sin((x + go) * .012 + j) * 1.4) * c * .6, c + .6, S.H); } },
  peaks(k, S, u, t, m, sun) { X.fill(k, S, C.night); X.sheet(k, S, t, { a: .4 }); sun(); [[.62, .42, 3.4, 1, C.deep, C.pale],
    [.86, .6, 2.2, 1.3, C.blue, C.white]].forEach(([b, a, f, v, c, snow]) => { const F = peak(b, a, f, run(u, t, 300) / S.W, v), g = 14; for (let x = 0; x < S.W; x += g) { const y = Math.round(F(x / S.W) * S.H / g) * g;
    k.fillStyle = c; k.fillRect(x, y, g + .5, S.H); k.fillStyle = snow; const s = S.H * (b - .24 * a) - y; if (s > 0) k.fillRect(x, y, g + .5, Math.min(s, 170) * (.6 + .4 * hash(Math.floor(x / 42)))); } });
    row(k, S, ['pine'], S.H * 1.05, S.tall ? 40 : 24, 30, run(u, t, 620), C.ink); },
  sky(k, S, u, t, m, sun) { X.fill(k, S, '#3f7bf7'); sun(); row(k, S, ['cloud'], S.H * .3, 18, 120, run(u, t, 160), '#a9c5ff', { rough: 160 });
    row(k, S, ['bird'], S.H * .4, 12, 180, run(u, t, 420), C.ink, { rough: 260, jump: 30 * Math.sin(t * 9) }); row(k, S, ['cloud'], S.H * .72, 40, 60, run(u, t, 380), C.white, { rough: 150 });
    row(k, S, ['cloud'], S.H * 1.05, 60, -60, run(u, t, 620), C.ice, { rough: 60 }); },
  way(k, S, u, t, m, sun) { road(k, S, u, t, 1, sun); row(k, S, ['pine'], S.H * .5, 9, 60, run(u, t, 90), C.deep); },
  camp(k, S, u, t, m, sun) { X.night(k, S, t, { grain: 8, moon: [S.tall ? .76 : .84, S.tall ? .2 : .26, S.tall ? .09 : .055], hills: [.52, .64, .8] });
    row(k, S, ['tent'], S.H * (S.tall ? .57 : .62), S.tall ? 22 : 28, S.tall ? 90 : 260, run(u, t, 240), C.pale); row(k, S, ['pine'], S.H * 1.04, 44, S.tall ? 60 : 420, run(u, t, 460), '#020714'); sun(); } };
// 1. the game, seen from inside. 2. the day outside
const ORDER = [P.rings, P.cards, P.race, P.hearts, P.stars, P.face, P.maze, P.pad, P.press, P.hills, P.forest, P.sea, P.peaks, P.sky, P.way, P.camp, P.rings];

// ---- the words: white square dots on one solid dark edge, so they can be read on every place
const words = (k, u, s, o) => { for (const [i, j] of [[-2, -2], [0, -2], [2, -2], [-2, 0], [2, 0], [-2, 2], [0, 2], [2, 2], [0, 4], [2, 4], [-2, 4]]) X.say(k, u, s,
  { ...o, x: o.x + i * o.cell, y: o.y + j * o.cell, color: C.ink }); X.say(k, u, s, o); };

export default { title: 'press start', dur: 6, fps: 60, shutter: .5, async setup() { await X.load({ mark: pal }); },
  draw(k, t, S) {
    const { W, H, tall } = S, m = { x: W / 2, y: tall ? 830 : 480, h: tall ? 400 : 330 }, out = t >= OUTSIDE - .04, beat = t / BEAT % 1;
    // What waits: the sticker in the middle. It hops on the beat, presses its button in the first thought, and walks with a hat on in the second
    Object.assign(me, { press: out ? 0 : Math.max(0, 1 - Math.abs(beat - .08) / .2), walk: out ? t * PI * 2 / BEAT : 0, hat: out ? spring(t - OUTSIDE, 2.4, 9) * (1 - p(t, 5.6, 5.8, E.in3)) : 0,
      lent: t > OUTSIDE && t < 5.8 });
    // What is carried across: the warm button. The giant one is pressed, stays where it is and is the sun. It crosses the sky while the places change, then goes home into the sticker
    const day = p(t, OUTSIDE, 5.6, E.lin), home = p(t, 5.45, 5.8, E.io3), px = m.h / 2.36, [x0, y0] = tall ? [.73, .22] : [.79, .37], come = (1 - E.out3(clamp((t - PAD) / .3))) * 70;
    const sun = () => { if (home) return; disc(k, sun.x, sun.y, sun.r * 1.22, 12, 'rgba(255,178,60,.3)'); disc(k, sun.x, sun.y, sun.r, 12, C.spot); };
    sun.x = lerp(lerp(x0, .2, day) * W + come, m.x + .27 * px, home); sun.y = lerp((y0 - Math.sin(day * PI) * (tall ? .1 : .22)) * H + 22 * p(t, PRESS, PRESS + .06) * (1 - p(t, PRESS + .1, OUTSIDE)), m.y + .22 * px, home);
      sun.r = lerp(lerp(tall ? 150 : 190, 125, p(t, OUTSIDE, OUTSIDE + .3, E.io3)), .15 * px, home);
    // What changes: the place, every .27 to .41 s, and what is in it is already running to the left when it comes. Only a new thought spreads out from the sticker in squares, over the old one
    const place = ORDER.findLastIndex((_, i) => t >= start(i)); X.stage(k, S, t, [0, OUTSIDE, HOME], (n, u) => { const i = clamp(place, [0, 9, 16][n], [8, 15, 16][n]); ORDER[i](k, S, t - start(i), t, m, sun); },
      { x: m.x, y: m.y, pre: .08, post: .16, cell: 90 });
    X.mark(k, m.x, m.y, m.h, { hop: beat < .56 ? beat / .56 : 0 }); if (home > 0 && home < 1) disc(k, sun.x, sun.y, sun.r, 6, C.spot);
    // What waits: the words. The first line is wiped off just before the hand-over, the second one switches on just after it
    const o = { x: W / 2, y: tall ? 1240 : 890, cell: tall ? 12.2 : 14, lead: 20 }, gap = tall ? '\n' : ' ';
    if (t < OUTSIDE - .06) words(k, t, 'press' + gap + 'start', { ...o, out: OUTSIDE - .24 }); else words(k, t - OUTSIDE + .06, 'go' + gap + 'outside', { ...o, out: 5.7 - OUTSIDE });
  } };
