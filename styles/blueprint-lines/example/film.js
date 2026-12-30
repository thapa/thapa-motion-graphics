// Example for Blueprint lines: two thoughts in six seconds, eighteen drawings. The house and all its drawings are made for this example.
import * as B from '/styles/blueprint-lines/style.js';
const { E, p, lerp, clamp, turns, hash, box, PI, TAU } = B, P = B.on(false), D = B.on(true);
// every movement here: a soft start, quickest in the middle, a long quiet end
const soft = x => 1 - (1 - x ** 1.6) ** 4;

// ---- the house in metres. A roof is a drawing of its own, because a box has no slopes
const roof = (x, y, z, w, d, turned) => ({ x, y, z, w: turned ? d : w, d: turned ? w : d, h: d / 2, draw: (k, g, o) => {
  const [a, b] = turned ? [y, x] : [x, y], Q = (u, v, h) => turned ? o.P(b + v, a + u, z + h) : o.P(a + u, b + v, z + h), m = d / 2, v = .45;
  const face = (...q) => { k.beginPath(); q.forEach((c, i) => k[i ? 'lineTo' : 'moveTo'](...Q(...c))); k.closePath(); k.fill(); k.stroke(); }, line = (c, e) => { k.moveTo(...Q(...c)); k.lineTo(...Q(...e)); };
  k.fillStyle = g.bg; k.lineWidth = o.lw; o.dash(o.s * 26); face([w, 0, 0], [w, d, 0], [w, m, m]); k.fillStyle = g.wash; face([-v, d + v, -v], [w + v, d + v, -v], [w + v, m, m], [-v, m, m]);
  k.fillStyle = g.bg; face([w + v, m, m], [w + v, d + v, -v], [w + v, d + v, -v - .25], [w + v, m, m - .25]); face([w + v, m, m], [w + v, 0, 0], [w + v, 0, -.25], [w + v, m, m - .25]);
  k.lineWidth = o.lw * .55; k.beginPath(); for (let i = 1; i < 12; i++) line([-v, m + (m + v) * i / 12, m - (m + v) * i / 12], [w + v, m + (m + v) * i / 12, m - (m + v) * i / 12]);
    for (let i = 1; i < 4; i++) line([w, m - i * .5, m - i * .5 - .3], [w, m + i * .5, m - i * .5 - .3]); k.stroke(); } });
const pane = (q, u, v, w, h, n = 2) => q.grid(u, v, w, h, n, 2).rect(u - .1, v - .14, w + .2, .1);
const HOUSE = [
  box(0, 0, 0, 9, 6, 5, { left: q => { pane(q, .7, .8, 1.5, 1.5); q.rect(3.2, 0, 1.2, 2.3).rect(3.4, 1.3, .8, .7).ring(4.2, 1.05, .06); pane(q, 5.4, .8, 2.7, 1.5, 4);
    for (const u of [.7, 3.1, 5.4, 7]) pane(q, u, 3.2, 1.2, 1.3); q.line(0, 2.7, 9, 2.7).line(0, .3, 9, .3); }, right: q => { pane(q, .8, .8, 1.6, 1.5); pane(q, 3.6, .8, 1.6, 1.5); pane(q, .8, 3.2, 1.6, 1.3);
    pane(q, 3.6, 3.2, 1.6, 1.3); q.line(0, 2.7, 6, 2.7).line(0, .3, 6, .3); } }), roof(0, 0, 5, 9, 6),
    box(1.6, 3.6, 6.6, .9, .9, 2.4, { top: q => q.rect(.2, .2, .5, .5), left: q => q.grid(0, 0, .9, 2.4, 2, 9), right: q => q.grid(0, 0, .9, 2.4, 2, 9) }),
  box(9, 1.4, 0, 5, 4, 2.6, { left: q => q.grid(.7, 0, 3.4, 2.1, 1, 8), right: q => pane(q, 1.1, .9, 1.8, 1.1, 3) }), roof(9, 1.4, 2.6, 5, 4), box(2.7, 6, 0, 2.2, 1.6, .3, { left: q => q.line(0, .15, 2.2, .15) }),
    B.cyl(2.9, 7.4, .3, .08, 2.1), B.cyl(4.7, 7.4, .3, .08, 2.1), box(2.6, 6, 2.4, 2.4, 1.7, .16, { top: q => q.hatch(0, 0, 2.4, 1.7, .25) }),
  ...B.car(9.6, 7.4), ...B.car(15.4, 2.6), ...[[-2, 1.5], [-2.3, 5], [-1.6, 9], [7.4, 10], [15.6, 7.8], [12.4, -1.8], [6, -2.2], [1, 12.4], [14.2, 11.4]].flatMap(([x, y], i) => B.tree(x, y, .7 + hash(i) * .25,
    1.5 + hash(i + 5) * .6)), ...B.table(1.2, 9.8), ...B.lamp(8.4, 11.6), ...B.lamp(-.4, 11), ...B.pawn(5.2, 9.4), ...B.pawn(5.9, 9), ...B.pawn(9, 13.4),
  B.fence(-4, -3.6, 22), B.fence(-4, -3.6, 15, 'y'), B.fence(-4, 11.4, 6.6), B.fence(5.6, 11.4, 3.2), ...[0, 1, 2].map(i => box(9.2 + i * 2.1, 10, 0, 1.6, 1, .4, { top: q => q.hatch(0, 0, 1.6, 1, .2) }))];
const YARD = q => { q.grid(-26, -24, 60, 60, 60, 60).grid(3, 7.6, 1.6, 3.8, 2, 8).line(-14, 13.2, 26, 13.2).line(-14, 17, 26, 17); for (let i = -6; i < 13; i++) q.line(i * 2, 15.1, i * 2 + 1.1, 15.1); };
const STREET = [-3, -2, -1, 0, 1, 2, 3].flatMap(i => [-3, -2, -1, 0, 1, 2, 3].flatMap(j => { if (Math.abs(i - j) > 4) return []; const x = i * 7.6, y = j * 7, n = hash(i * 5 + j * 11.3), w = 4 + n, h = 2.4 + n * 2,
  r = n > .5; return [box(x, y, 0, r ? 3.6 : w, r ? w : 3.6, h, { left: q => q.grid(.5, .9, 1, 1, 2, 2).rect(2, 0, .8, 1.8), right: q => q.grid(.6, .9, 1, 1, 2, 2).grid(2.1, .9, 1, 1, 2, 2) }), roof(x, y, h, w, 3.6, r),
  ...B.tree(x - 1.4, y + 4.6, .8, 1.3), ...(n > .35 ? B.car(x + 1.4, y + 4.5) : B.tree(x + 5, y + 4.8, .7, 1.2))]; }));

// ---- one plan for both shapes. The mark has the room in the middle
const COLS = [-9.3, -7.2, -5, -3.1, -1.25, 1.25, 3.3, 5.1, 7.3, 9.4], KINDS = ['hatch', 'rows', 'tiles', 'hatch', 'desks', 'cols', 'hatch', 'stairs', 'split', 'shelf', 'cross'];
const ROOMS = COLS.slice(1).flatMap((x1, c) => { const ys = [-9.2]; if (c === 4) ys.push(-7, -4.8, -3.1, -1.25, 1.25, 3, 4.9, 7.2, 9.2);
  else while (ys.at(-1) < 8.4) ys.push(ys.at(-1) + 1.3 + hash(c * 9 + ys.length * 3.3) * 1.9); return ys.slice(1).map((y1,
  i) => ({ x0: COLS[c], x1, y0: ys[i], y1, c, kind: c === 4 && i === 4 ? '' : KINDS[(c * 4 + i * 3) % 11] })); });

// ---- a cut through the house: floors, stairs, cellar, earth. What is cut is solid. Metres from the mark, up is plus
const PEOPLE = [[-3.2, -1.6], [-1.75, -1.6], [2.95, 1.6], [1.2, -4.7]], SLABS = [[-9, -1.95, 11.4, .35], [5.4, -1.95, 5, .35], [-6.4, 1.3, 8.8, .3], [5.4, 1.3, 1, .3], [-6.4, 4.2, 12.8, .25], [-6.4, -1.6, .3, 5.8],
  [6.1, -1.6, .3, 5.8], [-2.3, -1.6, .16, 2.9], [2.2, 1.6, .16, 2.6], [-3.6, -5, 9.4, .3], [-3.6, -4.7, .3, 2.75], [5.5, -4.7, .3, 2.75]];
function cutaway(k, S, g, u, e, t) { const s = S.tall ? 146 : 132, cx = S.W / 2, cy = S.H / 2, lw = B.pen(S), R = (x, y, w, h) => k.rect(cx + x * s, cy - (y + h) * s, w * s, h * s),
  L = (...q) => { for (let i = 0; i < q.length; i += 2) k[i ? 'lineTo' : 'moveTo'](cx + q[i] * s, cy - q[i + 1] * s); };
  B.shine(k, g, 0, cy + 1.95 * s, S.W, S.H, { t, step: 13, lw: lw * .9 }); k.lineWidth = lw; k.strokeStyle = g.line; k.fillStyle = g.wash; k.beginPath();
    L(-8.2, 3.2, 0, 9.4, 8.2, 3.2, 8.2, 2.8, 0, 8.9, -8.2, 2.8, -8.2, 3.2); k.fill(); k.stroke(); k.fillStyle = g.bg; k.beginPath(); R(-3.3, -4.7, 8.8, 2.75); k.fill();
  k.setLineDash([e * s * 6, s * 9]); k.lineWidth = lw * .8; k.beginPath(); for (let i = 0; i < 15; i++) L(2.4 + i * .2, -1.6 + i * .207, 2.4 + i * .2, -1.6 + (i + 1) * .207, 2.6 + i * .2, -1.6 + (i + 1) * .207);
    L(2.4, -.6, 5.4, 2.5); for (let i = 0; i < 15; i += 2) L(2.5 + i * .2, -1.4 + i * .207, 2.5 + i * .2, -.5 + i * .207);
  R(-5.4, -1.6, 2, .45); R(-5.6, -1.6, .25, .85); R(-3.4, -1.6, .25, .7); R(-5.35, -1.15, .95, .2); R(-4.35, -1.15, .95, .2); for (let i = 0; i < 5; i++) R(-6, -.3 + i * .3, 1.1 - i * .12, .22); L(-3.9, 1.3, -3.9, .35);
    L(-4.3, 0, -4.1, .35, -3.7, .35, -3.5, 0, -4.3, 0); R(1, -1.6, 1.1, .9); R(1.1, -.6, .4, .12); R(.8, .2, 1.4, .8); L(1.5, .2, 1.5, 1);
  R(3.3, 1.6, 2.5, .45); R(3.2, 1.6, .15, 1.1); R(3.5, 2.05, .6, .22); R(5, 3.1, .7, .7); for (let i = 0; i < 4; i++) R(-5.6 + i * .7, 1.6, .65, 2.1); R(-1.9, 1.6, 2.2, .7); L(-1.7, 2.3, -1.7, 2.9, -1.4, 2.9);
    R(.9, 1.6, .8, 2.1); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) R(-3 + i * .56, -4.6 + j * .75, .46, .62); for (let i = -5; i < 6; i++) L(i, 4.45, i, 8.6 - Math.abs(i) * .76); L(-5, 5.4, 5, 5.4);
    k.stroke(); k.setLineDash([]);
  for (const [x, y, w, h] of SLABS) { k.fillStyle = g.line; k.beginPath(); w > h ? R(x, y, w * e, h) : R(x, y, w, h * e); k.fill(); }
  for (const [x, y] of PEOPLE) { k.fillStyle = g.bg; k.lineWidth = lw; B.rr(k, cx + (x - .17) * s, cy - (y + 1.35) * s, .34 * s, 1.35 * s, .17 * s); k.fill(); k.stroke();
    B.circle(k, cx + x * s, cy - (y + 1.55) * s, .15 * s); k.fill(); k.stroke(); } }
// ---- a brick wall with one window; rows of bricks slide in from both sides
function bricks(k, S, g, u, e, t) { const { W, H } = S, cx = W / 2, cy = H / 2, w = S.tall ? 640 : 700, h = S.tall ? 860 : 500, bw = 236, bh = 86, lw = B.pen(S); k.lineWidth = lw; k.strokeStyle = g.line;
  for (let j = -12; j < 12; j++) for (let i = -6; i < 6; i++) { const n = hash(i * 7.7 + j * 3.1), x = cx + (i + (j % 2 ? .5 : 0)) * bw + (j % 2 ? 1 : -1) * (1 - e) * 170, y = cy + j * bh; if (y > H || y < -bh) continue;
    k.save(); if (n > .72) { k.fillStyle = g.wash; k.fillRect(x, y, bw - 12, bh - 12); } else if (n < .3) B.shine(k, g, x, y, bw - 12, bh - 12, { t, step: 9 }); k.strokeRect(x, y, bw - 12, bh - 12); k.restore(); }
  B.knock(k, g, cx, cy - 22, w + 58, h + 178); for (let i = 0; i < 17; i++) k.strokeRect(cx - w / 2 - 24 + i * (w + 54) / 17, cy - h / 2 - 104, (w + 54) / 17 - 7, 88 * e);
    k.strokeRect(cx - w / 2 - 24, cy + h / 2 + 10, w + 48, 44); for (const i of [0, 16, 26]) k.strokeRect(cx - w / 2 + i, cy - h / 2 + i, w - i * 2, h - i * 2);
  k.fillStyle = g.hi; k.fillRect(cx - w / 2 + 26, cy - h / 2 + 26, w - 52, (h - 52) * e); k.strokeStyle = g.bg; k.lineWidth = lw * 2; k.beginPath();
    for (const i of [-8, 8]) { k.moveTo(cx + i, cy - h / 2 + 26); k.lineTo(cx + i, cy + h / 2 - 26);
    k.moveTo(cx - w / 2 + 26, cy + i); k.lineTo(cx + w / 2 - 26, cy + i); } k.stroke(); }
// ---- a round stair seen from above, with the mark in its eye
function spiral(k, S, g, u, e, t) { k.translate(S.W / 2, S.H / 2); k.strokeStyle = g.line; [[1060, 1440, 60], [700, 1040, 44], [390, 680, 28],
  [125, 370, 16]].forEach(([r0, r1, n], j) => { const a0 = t * (j % 2 ? .22 : -.22) + j, m = Math.ceil(n * e); for (let i = 0; i < m; i++) { const a = a0 + i / n * TAU, b = a + TAU / n; k.beginPath();
  k.arc(0, 0, r0, a, b); k.arc(0, 0, r1, b, a, true); k.closePath(); k.lineWidth = B.pen(S) * .9; if (i % 2) { k.fillStyle = j === 2 ? g.hi : g.wash; k.fill(); } k.stroke();
  if (i % 2) for (let c = 1; c < 7; c++) { k.lineWidth = B.pen(S) * .5; const q = lerp(a, b, c / 7); k.beginPath(); k.moveTo(Math.cos(q) * r0, Math.sin(q) * r0); k.lineTo(Math.cos(q) * r1, Math.sin(q) * r1); k.stroke();
  } } }); }
// ---- the ground it stands on: plots, measuring lines, height lines
function land(k, S, g, u, e, t) { const cx = S.W / 2, cy = S.H / 2; k.fillStyle = g.wash; k.fillRect(0, 0, S.W, S.H); B.terrain(k, S, g, { t, seed: 3, a: .7, size: 210, pan: [t * 60, 0] });
  B.survey(k, S, g, [-690, -230, 230, 690].map(x => cx + x), [-730, -390, -190, 190, 390, 730].map(y => cy + y), { e, a: .5 });
  for (let i = -2; i < 3; i++) for (let j = -3; j < 4; j++) { const n = hash(i * 3.7 + j * 9.1), w = 330 + n * 90, h = 250 + hash(n * 9) * 80, x = cx + i * 460 - w / 2, y = cy + j * 350 - h / 2;
    if (y > S.H || y < -h || n < .12) continue; k.fillStyle = g.bg; k.fillRect(x, y, w, h * e); B.plot(k, S, g, x, y, w, h, { t, e, seed: i * 3 + j + 9, fill: 1, lit: n > .62 ? 1 : 0 }); } }
const LAYERS = [{ wash: 1, draw: q => { for (let i = 1; i < 6; i++) q.ring(3, 3, i * .56, 40); } }, { draw: q => q.hatch(0, 0, 6, 6, .24) },
  { wash: 1, draw: q => q.rect(.5, .5, 5, 5).rect(.65, .65, 4.7, 4.7).line(3.4, .65, 3.4, 2.2).line(3.4, 3.1, 3.4, 5.35).line(.65, 3.4, 2, 3.4).line(2.8, 3.4, 5.35, 3.4).grid(3.6, 3.6, 1.6, 1.6, 5, 5).rect(1, 1, 1.4,
  1.8) }];

// ---- one line that is a house: [across, up], 0 to 1 between the edges of the picture. wins: the windows inside it
const arch = Array.from({ length: 49 }, (_, i) => [.54 - .37 * Math.cos(i / 48 * PI), .3 + .74 * Math.sin(i / 48 * PI)]);
const HOMES = [
  { kind: 'rows', pts: [[0, 0], [.12, 0], [.12, .3], [.23, .52], [.34, .3], [.38, .3], [.38, .62], [.35, .62], [.61, 1.03], [.69, .9], [.69, 1.02], [.74, 1.02], [.74, .82], [.87, .62], [.84, .62], [.84, 0], [1, 0]],
    wins: [[.17, 0, .12, .22], [.385, 0, .05, .23], [.62, .1, .08, .2], [.73, .1, .08, .2], [.42, .53, .06, .12], [.62, .44, .08, .16], [.73, .44, .08, .16], [.57, .7, .08, .13]] },
  { kind: 'tiles', pts: [[0, .44], [.07, .62], [.16, .4], [.25, .62], [.35, .4], [.35, .66], [.48, 1.02], [.61, .66], [.61, .5], [.71, .78], [.81, .5], [.81, .7], [.91, .98], [1, .72]],
    wins: [[.03, .08, .08, .2], [.2, .08, .1, .2], [.39, .53, .06, .13], [.51, .53, .06, .13], [.65, .1, .12, .3], [.85, .1, .1, .2], [.85, .45, .1, .2]] },
  { kind: 'hatch', pts: [[0, 0], [.2, 0], [.55, 1.04], [.9, 0], [1, 0]], wins: [[.47, .6, .16, .16], [.62, 0, .1, .34], [.31, 0, .1, .22]] },
  { kind: 'cols', pts: [[0, 0], [.07, 0], [.07, .3], [.29, .3], [.29, .58], [.37, .58], [.37, .84], [.52, .84], [.52, 1.03], [.71, 1.03], [.71, .7], [.87, .7], [.87, .34], [.95, .34], [.95, 0], [1, 0]],
    wins: [[.1, .06, .16, .15], [.32, .36, .09, .12], [.4, .64, .1, .12], [.62, .1, .2, .2], [.62, .42, .2, .2], [.55, .78, .13, .15]] },
  { kind: 'hatch', pts: [[0, 0], [.17, 0], ...arch.slice(0, 23), [.52, 1.03], [.52, 1.12], [.56, 1.12], [.56, 1.03], ...arch.slice(26), [.91, 0], [1, 0]],
    wins: [[.24, .08, .07, .34], [.34, .08, .07, .5], [.6, .08, .07, .5], [.7, .08, .07, .45], [.8, .08, .06, .34]] },
  { kind: 'rows', pts: [[0, .2], [.06, .2], [.06, .56], [.14, .56], [.14, .2], [.26, .2], [.26, .5], [.33, .8], [.52, 1.04], [.71, .8], [.78, .5], [.78, .28], [.98, .28], [.98, 0], [1, 0]],
    wins: [[.62, 0, .12, .36], [.31, 0, .1, .3], [.45, .62, .14, .18], [.82, .06, .12, .14]] },
  { kind: 'tiles', pts: [[0, 0], [.1, 0], [.1, .58], [.34, .36], [.34, 1.02], [.57, .72], [.57, 1.02], [.78, .72], [.78, 1.02], [.96, .72], [.96, 0], [1, 0]],
    wins: [[.15, .08, .16, .2], [.36, 0, .065, .23], [.62, .1, .12, .4], [.79, .1, .12, .4], [.37, .56, .1, .16], [.6, .6, .14, .1]] },
  { kind: '', pts: [[0, 0], [1, 0]], wins: [] }];
const upto = (q, u) => { const d = q.map((c, i) => i ? Math.hypot(c[0] - q[i - 1][0], c[1] - q[i - 1][1]) : 0); let L = d.reduce((a, b) => a + b) * u, i = 1; while (i < q.length - 1 && L > d[i]) L -= d[i++];
  const v = Math.min(1, L / d[i]); return [...q.slice(0, i), [lerp(q[i - 1][0], q[i][0], v), lerp(q[i - 1][1], q[i][1], v)]]; };
// e: how far the pen has come. bold: the line itself in colour. clear: 0 draws the line alone, without house and earth. lit: windows and earth in colour, so two houses on one ground are far apart
function oneLine(k, S, g, t, home, e, { bold = 1, clear = 1, lit = 0 } = {}) {
  const { W, H } = S, [y0, y1] = S.tall ? [1250, 490] : [738, 40], lw = B.pen(S), X = x => x * W, Y = y => lerp(y0, y1, y);
  const q = upto(home.pts.map(c => [X(c[0]), Y(c[1])]), e), end = q.at(-1), stroke = () => { k.beginPath(); q.forEach((c, i) => k[i ? 'lineTo' : 'moveTo'](c[0], c[1])); };
  if (clear) { k.save(); stroke(); k.lineTo(end[0], H + 200); k.lineTo(-200, H + 200); k.closePath(); k.clip(); k.fillStyle = g.bg; k.fillRect(0, 0, W, H);
    // the front of the house: one great room of the style, seen through the outline
    if (home.kind) B.rooms(k, g, [{ x0: -1, y0: -1, x1: 24, y1: y0 / 80, kind: home.kind }], { X: a => a * 80, Y: a => a * 80, s: S.tall ? 62 : 56, lw: lw * 1.3, t, H });
    // the earth under it, in layers that creep
    for (let j = 0; y0 + j * 88 < H + 60; j++) {
      k.beginPath(); for (let x = -40; x <= W + 40; x += 40) k.lineTo(x, y0 + j * 88 + (j ? Math.sin(x / 270 + j * 2.3 + home.pts.length + t * .7) * 30 : 0));
      k.strokeStyle = g.line; k.lineWidth = lw * .8; k.stroke(); k.lineTo(W + 40, H + 90); k.lineTo(-40, H + 90); k.fillStyle = j % 2 ? (lit && (!S.tall || j === 1) ? g.hi : g.wash) : g.bg; k.fill();
      if (j % 2 === 0) { k.save(); k.clip(); B.shine(k, g, -20, y0 + j * 88 - 40, W + 40, 210, { t: t + j, step: 14, lw: lw * 1.1, color: g.hi, low: .4 }); k.restore(); } }
    for (const [x, y, w, h] of home.wins) { const a = X(x), b = Y(y + h), c = w * W, d = (y0 - y1) * h; k.fillStyle = lit ? g.hi : g.wash; k.fillRect(a, b, c, d); k.strokeStyle = lit ? g.bg : g.line; k.lineWidth = lw;
      k.beginPath(); k.rect(a, b, c, d); k.rect(a + 9, b + 9, c - 18, d - 18); k.moveTo(a + c / 2, b); k.lineTo(a + c / 2, b + d); k.moveTo(a, b + d * .4); k.lineTo(a + c, b + d * .4); k.stroke(); }
    k.restore(); }
  k.save(); k.lineJoin = k.lineCap = 'round'; k.strokeStyle = g.hi; k.lineWidth = lw * lerp(1, 5, bold); stroke(); k.stroke();
  if (e < .99) for (const [r, c] of [[20, g.hi], [17, g.bg], [11, g.hi]]) { k.fillStyle = c; B.circle(k, ...end, r); k.fill(); }
  k.restore(); }

// ---- the drawings. Each gets u, the seconds since it came, and e, how much of it is drawn: it always comes half drawn
const iso = (list, size, at, flat) => (k, S, g, u, e) => { const s = size * (S.tall ? .92 : 1);
  B.iso(k, g, list, { x: S.W / 2 + at[0] * s, y: S.H / 2 + at[1] * s, s, lw: B.pen(S) * .9, flat, grow: (A, i) => (e - i / list.length * .45) / .55 });
  B.dial(k, g, S.W / 2, S.H / 2, S.tall ? 235 : 210, u, { e, lw: B.pen(S) }); };
const house = iso(HOUSE, 84, [-2.7, -3.7], YARD), street = iso(STREET, 48, [0, 0]);
const plan = (k, S, g, u, e, t) => B.rooms(k, g, ROOMS, { X: a => S.W / 2 + a * 122, Y: a => S.H / 2 + a * 122, s: 122, lw: B.pen(S), t, H: S.H,
  shift: r => (r.c % 2 ? 1 : -1) * (1 - e) * 420, lit: r => hash(r.x0 + r.y0 * 3) > .82 ? 1 : 0 });
const sheets = (k, S, g, u, e) => { B.survey(k, S, g, [.04, .5, .96].map(x => x * S.W), [S.H / 2], { a: .5 });
  B.stack(k, g, LAYERS, { x: S.W / 2, y: S.H / 2, s: S.tall ? 150 : 158, open: e, gap: S.tall ? 3.1 : 2.1, lw: B.pen(S), grow: () => e }); };
const front = (k, S, g, u, e, t) => { B.terrain(k, S, g, { t, seed: 5, a: .5 }); oneLine(k, S, g, t, HOMES[0], e, { bold: .35 }); };
const line = i => (k, S, g, u, e, t) => { if (i % 2) B.survey(k, S, g, [.1, .3, .7, .9].map(x => x * S.W), [.1, .3, .5].map(y => y * S.H), { a: .4 }); else B.terrain(k, S, g, { t, seed: i, a: .6 });
  oneLine(k, S, g, t, HOMES[i], i ? e * 1.1 - .1 : 1, { lit: i % 2 }); };
// all seven outlines sink back into the one line they came from
const fold = (k, S, g, u, e, t) => { const q = 1 - p(u, 0, .4, E.io2); B.stripes(k, g, 0, 0, S.W, S.tall ? 1250 : 738, { t, seed: 4, a: .55, step: 11 });
  HOMES.slice(0, 7).forEach(h => oneLine(k, S, g, t, { pts: h.pts.map(c => [c[0], c[1] * q]) }, 1, { bold: .1, clear: 0 })); oneLine(k, S, g, t, HOMES[7], 1); k.fillStyle = g.line;
    k.fillRect(-40, (S.tall ? 1250 : 738) + 5, S.W + 80, S.H); };

// ---- what changes, in order: ground, seconds, drawing. Paper and dark never change twice within half a second
const CUTS = [
  // 1. "Every house starts": the same house in nine kinds of drawing. The last one is its front, and a pen goes round it
  [P, .4, house], [D, .3, plan], [D, .3, spiral], [P, .4, cutaway], [P, .3, land], [D, .3, street], [D, .4, bricks], [P, .3, sheets], [P, .3, front],
  // 2. "as one line.": the outline of that front is carried across, then the same line draws six other houses and sinks flat
  [D, .3, line(0)], [D, .4, line(1)], [P, .3, line(2)], [P, .3, line(3)], [D, .4, line(4)], [D, .3, line(5)], [P, .3, line(6)], [P, .4, fold],
  // out: the first house already begins again, so the last picture leads into the first one
  [P, .3, (k, S, g, u) => house(k, S, g, u, first(u - .3))]];
const STEPS = CUTS.map(c => c[1]), first = u => lerp(.2, 1, p(u, -.3, .3, E.io2));

export default { title: 'one line', dur: 6, fps: 60, shutter: .45, async setup() { await B.load(); },
  draw(k, t, S) {
    const { W, H, tall } = S, cx = W / 2, cy = H / 2, now = turns(t + .006, 0, STEPS), [g, , drawing] = CUTS[now.i], lw = B.pen(S);
    // What changes: the drawing, every .3 to .4 s. Each one comes half drawn, is finished in .3 s and is pushed towards us, always the same way.
    // The .006 above puts every swap just before a frame; on the frame itself the motion blur would mix two drawings
    const e = now.i ? lerp(.5, 1, p(now.t, 0, .28)) : first(now.t), z = 1 + .05 * E.out2(clamp(now.t / .4)) + .03 * now.t;
    B.ground(k, S, g); k.save(); k.translate(cx, cy); k.scale(z, z); k.translate(-cx, -cy); drawing(k, S, g, now.t, e, t); k.restore();
    // What waits: the mark, for the whole film
    B.knock(k, g, cx, cy, 172, 164); B.aim(k, g, cx, cy, 196, 188, { len: 26, lw: lw * 1.4 }); B.mark(k, cx, cy + 2, tall ? 56 : 50, g.line);
    // What waits: the words, in two rooms of their own. At 3 s the second line pushes the first one up and out, and each room takes its new width
    const size = tall ? 168 : 212, pad = tall ? 64 : 76, h = size * 1.36, wide = s => k.measureText(s.replaceAll('*', '')).width + pad * 2;
    const room = (a, b, right, top, wait) => {
      const roll = p(t, 2.94 + wait, 3.4 + wait, soft), open = p(t, wait, .5 + wait, soft) * (1 - p(t, 5.46 + wait, 5.9 + wait, E.io3)); if (open <= 0) return;
      B.type(k, size); const w = lerp(wide(a), wide(b), roll);
      k.save(); k.translate(right ? W - w * open : w * (open - 1), top); k.fillStyle = g.bg; k.fillRect(-12, -12, w + 24, h + 24);
      k.strokeStyle = g.line; k.lineWidth = lw; k.strokeRect(-12, -12, w + 24, h + 24); k.strokeRect(0, 0, w, h); k.beginPath(); k.rect(0, 0, w, h); k.clip();
      B.head(k, g, 9, a, { x: pad, y: size * 1.03 - roll * h, size }); B.head(k, g, 9, b, { x: pad, y: size * 1.03 + (1 - roll) * h, size }); k.restore(); };
    room('Every *house*', 'as *one*', 0, tall ? 240 : 0, 0); room('starts', '*line.*', 1, tall ? 1536 - h : H - h, .08);
  } };
