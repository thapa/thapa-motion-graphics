// Example for Soft mascots. Two thoughts, one sun. The sun never leaves the middle of its sentence, only its face changes.
// Everything else, the colour and the crowd, is a new picture every .4 s. Read PICTURES first: it is the whole film as a list.
import * as M from '/styles/soft-mascots/style.js';
const { BODY, HUE, E, TAU, PI, p, pop, scene, turns, at, clamp, lerp, hash } = M;

// ---- characters drawn for this topic: closed outlines in a box of 2 x 2, each one readable in plain black
const rays = (n, r, q) => { const P = new Path2D(); for (let i = 0; i <= 360; i++) { const a = i / 360 * TAU, d = r + q * ((1 + Math.cos(a * n)) / 2) ** .9; P[i ? 'lineTo' : 'moveTo'](Math.sin(a) * d, -Math.cos(a) * d); } P.closePath(); return P; };
HUE.lilac = ['#d6c8ff', '#a98bff']; HUE.teal = ['#19c3b2', '#05a79b'];
BODY.sun = { hue: 'sun', eye: [.21, .02], path: rays(11, .74, .22) };
BODY.pillow = { hue: 'lilac', eye: [.2, .02], path: new Path2D('M-1-.5Q-1.12-.7-.9-.64Q0-.52.9-.64Q1.12-.7 1-.5Q.9 0 1 .5Q1.12.7.9.64Q0 .52-.9.64Q-1.12.7-1 .5Q-.9 0-1-.5Z') };
BODY.clock = { hue: 'sky', eye: [.22, .14], path: new Path2D('M-.376-.455A.72.72 0 0 1-.07-.577L-.07-.66A.07.07 0 0 1 .07-.66L.07-.577A.72.72 0 0 1 .376-.455L.438-.533L.225-.699A.34.34 0 0 1 .761-.281L.548-.447L.486-.369A.72.72 0 0 1 .535.622A.13.13 0 0 1 .338.776A.72.72 0 0 1-.338.776A.13.13 0 0 1-.535.622A.72.72 0 0 1-.486-.369L-.548-.447L-.761-.281A.34.34 0 0 1-.225-.699L-.438-.533Z') };
BODY.mug = { hue: 'coral', eye: [.2, .06], path: new Path2D('M-.64-.62Q-.64-.74-.52-.74L.52-.74Q.64-.74.64-.62L.64-.44C.92-.48 1.14-.3 1.14-.02C1.14.3.92.5.62.46C.56.72.4.88.18.88L-.18.88C-.46.88-.64.62-.64.32ZM.64-.22L.64.22C.8.24.92.14.92-.02C.92-.18.8-.26.64-.22Z') };
BODY.balloon = { hue: 'red', eye: [.22, -.16], path: new Path2D('M-.1.74C-.5.6-.84.14-.84-.22C-.84-.7-.46-1 0-1C.46-1 .84-.7.84-.22C.84.14.5.6.1.74L.2.9Q.22.96.14.96L-.14.96Q-.22.96-.2.9Z') };
BODY.cone = { hue: 'amber', eye: [.2, -.46], path: new Path2D('M-.62-.06C-.86-.08-.84-.38-.66-.4C-.64-.84-.32-1.08 0-1.08C.32-1.08.64-.84.66-.4C.84-.38.86-.08.62-.06L.13.94Q0 1.12-.13.94Z') };

// ---- the crowd: rows above and below the sentence that run off both sides. Every picture travels the same way, quick at first and then slower, so a run of swaps feels like one movement.
// away: 0 in place, 1 ducked out of the nearest edge
const rows = ({ S, u, away }, { up = [], down = [], step, size, push = 20 }, each) => [...up, ...down].forEach((y, r) => {
  const run = u * 26 + push * E.out3(clamp(u / .5)) + (r % 2) * step / 2, top = r < up.length, duck = away * (top ? -1 : 1) * (S.tall ? 760 : 560);
  for (let j = Math.floor(run / step) - 1; j * step - run < S.W + step; j++) {
    const n = j + r * 5 + 40, q = pop(u + .24 - hash(n) * .07); // already half popped up in its first frame
    each(j * step - run, y + duck, size * lerp(1, q.s, .28), n, q.squash * .6, top);
  } });
const pick = (v, n) => Array.isArray(v) ? v[n % v.length] : v;
// one of them: hops on the beat and looks at the sun. name, mood and hue may be lists
const one = (c, name, mood, { hue, r = 0, ...o } = {}) => (x, y, z, n, squash, top) => {
  const hop = Math.abs(Math.sin((c.T / .4 + n * .5) * PI)) * 8, look = [clamp((c.S.W / 2 - x) / 500, -1, 1), top ? .9 : -.9];
  M.puff(c.k, c.S, pick(name, n), x, y - hop, z, { t: c.T, seed: n, squash, look, mood: pick(mood, n), hue: pick(hue, n), r: r * (n % 2 ? 1 : -1), ...o }); };
// standing on a bar of its own colour, dancing up and down
const bar = c => (x, y, z, n, q, top) => {
  const name = pick(M.NAMES, n), Y = y + (top ? -1 : 1) * (hash(n) * 130 - 40 + Math.sin(c.T * 8 + n * 2) * 13);
  c.k.fillStyle = HUE[BODY[name].hue][0]; M.rr(c.k, x - 118, top ? -200 : Y + 20, 236, top ? Y + 180 : c.S.H, 44); c.k.fill();
  one(c, name, ['happy', 'wink', 'love'])(x, Y, z, n, q, top); };
// a balloon with its string
const string = c => (x, y, z, n, q, top) => {
  c.k.strokeStyle = 'rgba(255,255,255,.8)'; c.k.lineWidth = 4; c.k.beginPath(); c.k.moveTo(x, y + z * .8); c.k.quadraticCurveTo(x + 24, y + z * 1.2, x, y + z * 1.5); c.k.stroke();
  one(c, 'balloon', 'happy', { hue: ['red', 'pink', 'sun', 'leaf'], r: .08 })(x, y, z, n, q, top); };
const outline = c => (x, y, z, n) => M.face1(c.k, pick(['mug', 'sprout', 'clock', 'cloud', 'drop', 'heart'], n), x, y, z, pick(['sleepy', 'plain', 'sleepy', 'sad'], n));
// a wall of coloured squares with a clear band through the middle for the sentence
function wall({ k, S, u, T }, hue, moods, shift) {
  const [cols, all, n] = S.tall ? [4, 7, 2] : [5, 3, 1], h = S.H / all; // n rows stay visible above and below the band
  M.squares(k, S, T, { cols, rows: all, shift, mood: (a, b) => pick(moods, a + b), grow: () => T - u - .36 }); M.sky(k, 0, n * h, S.W, S.H - 2 * n * h, HUE[hue][1], { white: .25 }); }
// the alarm: broad rings run out from the sun to every edge
function rings({ k, S, u }) { k.strokeStyle = 'rgba(255,255,255,.11)'; k.lineWidth = 90; for (let n = 0; n < 7; n++) { M.circle(k, S.W / 2, S.H / 2, 60 + (n + u * .3) * 190); k.stroke(); } }

// ---- the film as a list: [ground, face of the sun, crowd]. Two sets of numbers: wide, tall
const at2 = (c, wide, tall) => c.S.tall ? tall : wide;
const PICTURES = [
  // Monday
  ['violet', 'sleepy', c => rows(c, at2(c, { up: [80], down: [905, 1060], step: 470, size: 235 }, { up: [70, 300], down: [1620, 1840], step: 500, size: 245 }), one(c, ['pillow', 'pillow', 'cloud'], 'sleepy', { r: .07 }))],
  ['red', 'wow', c => { rings(c); rows(c, at2(c, { up: [165], down: [915], step: 350, size: 165, push: 8 }, { up: [95, 365], down: [1570, 1840], step: 330, size: 142, push: 8 }), one(c, 'clock', 'wow', { r: Math.sin(c.T * 70) * .06 })); }],
  ['night', 'sleepy', c => rows(c, at2(c, { up: [70, 260], down: [820, 1010], step: 235, size: 76 }, { up: [55, 235, 415], down: [1490, 1670, 1850], step: 225, size: 76 }), outline(c))],
  ['sky', 'sad', c => {
    rows(c, at2(c, { down: [850, 1040], step: 250, size: 110 }, { down: [1530, 1700, 1870], step: 240, size: 112 }), one(c, 'drop', 'plain', { hue: '#a9d6ff' }));
    rows(c, at2(c, { up: [40], step: 470, size: 290 }, { up: [30, 280], step: 470, size: 280 }), one(c, 'cloud', 'sad', { hue: '#dcecff' })); }],
  ['coral', 'wink', c => rows(c, at2(c, { up: [160], down: [915], step: 390, size: 180 }, { up: [90, 360], down: [1580, 1845], step: 370, size: 150, push: 8 }), one(c, 'mug', ['plain', 'wink'], { hue: ['lilac', 'sun', 'teal'], r: .1 }))],
  ['squares', 'happy', c => wall(c, 'violet', ['plain', 'sleepy', 'wow'], 2)],
  ['pink', 'plain', c => rows(c, at2(c, { up: [70], down: [1030], step: 640, size: 320 }, { up: [165], down: [1740], step: 640, size: 340 }), one(c, ['mug', 'star', 'clock', 'pillow'], 'plain', { near: 1 }))],
  // Friday
  ['leaf', 'wow', c => rows(c, at2(c, { up: [150], down: [930], step: 330, size: 170 }, { up: [95, 365], down: [1570, 1840], step: 330, size: 148 }), one(c, ['flower', 'tulip', 'heart'], 'happy', { r: .1 }))],
  ['charcoal', 'wink', c => rows(c, at2(c, { up: [160], down: [920], step: 370, size: 150, push: 8 }, { up: [90, 360], down: [1575, 1840], step: 360, size: 135, push: 8 }), one(c, ['cone', 'star', 'heart', 'cloud', 'balloon'], ['happy', 'wink', 'love'], { r: .15, sticker: 1 }))],
  ['sky', 'love', c => rows(c, at2(c, { up: [140], down: [890], step: 310, size: 170 }, { up: [60, 345], down: [1575, 1860], step: 330, size: 160 }), string(c))],
  ['squares', 'happy', c => wall(c, 'coral', ['happy', 'wink', 'love'], 5)],
  ['white', 'happy', c => rows(c, at2(c, { up: [190], down: [890], step: 262, size: 118 }, { up: [310], down: [1610], step: 262, size: 118 }), bar(c))],
  ['violet', 'love', c => rows(c, at2(c, { up: [70], down: [1030], step: 640, size: 320 }, { up: [165], down: [1740], step: 640, size: 340 }), one(c, ['flower', 'heart', 'cloud', 'balloon', 'cone'], 'happy', { near: 1 }))],
  ['#0f6bff', 'happy', c => rows(c, at2(c, { down: [935], step: 240, size: 190 }, { down: [1640, 1840], step: 260, size: 190 }), one(c, ['tulip', 'star', 'heart', 'flower', 'mushroom', 'cloud', 'sprout'], ['happy', 'plain']))]];

const STEP = [...Array(13).fill(.4), .54, 9], FRIDAY = 7 * .4, NIGHT = 13 * .4 + .54;
export default { title: 'Monday has a face', dur: 6, fps: 60, shutter: .45,
  async setup() { await M.load(); },
  draw(k, t, S) {
    const { W, H, tall } = S, cx = W / 2, cy = H / 2, q = turns(t, 0, STEP), i = q.i % 14, [ground, mood, crowd] = PICTURES[i];
    // the last .26 s is already picture 0 of the next round: its clock runs on through the loop
    const u = q.i ? q.t : t + this.dur - NIGHT, T = q.i === 14 ? t - this.dur : t;

    const flat = { night: M.C.night, charcoal: '#2b2c31', white: '#ffffff' }[ground];
    if (flat) { k.fillStyle = flat; k.fillRect(0, 0, W, H); } else if (ground !== 'squares') M.sky(k, 0, 0, W, H * (tall ? 1.45 : 1.2), HUE[ground]?.[1] || ground); // drawn longer than the picture, so the colour is still strong behind white words

    // inside a thought the pictures are swapped on the beat. Between two thoughts the old crowd ducks out of the edges while the new one is already coming up through it
    const leave = X => p(t, X - .06, X + .22, E.io2), first = i === 0 || i === 7, away = first ? 1 - p(u, -.1, .34, E.out4) : i === 6 ? leave(FRIDAY) : i === 13 ? leave(NIGHT) : 0;
    if (first && u < .24) PICTURES[i ? 6 : 13][2]({ k, S, u: u + (i ? .4 : .54), T: t, away: leave(i ? FRIDAY : NIGHT) });
    crowd({ k, S, u, T, away });

    // the sun waits: same place, same size, a new face with every picture. Both thoughts share it: it hops from Monday into Friday, and at the end it falls asleep and is Monday again
    const z = tall ? 225 : 200, hop = Math.sin(p(t, FRIDAY - .12, FRIDAY + .4, E.io2) * PI) * (tall ? 30 : 60), look = [Math.sin(i * 2.3) * .9, Math.cos(i * 1.7) * .8];
    M.puff(k, S, 'sun', cx, cy - hop, z, { t: T, mood, look, squash: pop(u + .1).squash * .7, shut: mood === 'wow' ? 0 : undefined, sticker: ground === 'charcoal' ? 1 : 0 });

    // the words wait too: they stand on both sides of the sun (above and below it in tall), so it is a part of the sentence. They pop up from below and drop away
    const color = ground === 'white' ? M.C.ink : '#fff', em = ground === 'white' ? HUE.pink[1] : i === 4 || i === 10 ? M.C.ink : '#ffe34f'; // yellow cannot be read on orange
    const say = (sc, s, late, [x, y, align, size]) => { const o = sc.go; if (sc.on && o < 1) at(k, cx + x, cy + y + o * 130 + Math.sin(t * 2.4 + y) * 5, { s: 1 - o * .4, a: (1 - o) * 1.6 }, () => M.say(k, sc.t - late, s, { x: 0, y: 0, size, align, gap: .07, color, em })); };
    const [a, b, b2] = tall ? [[0, -254, 'center', 196], [0, 368, 'center', 166], [0, 368, 'center', 196]] : [[-240, 58, 'right', 168], [240, -28, 'left', 168], [240, 58, 'left', 168]];
    const mon = scene(t, 0, FRIDAY - .28, { tail: .26 }), fri = scene(t, FRIDAY - .03, NIGHT - .28, { tail: .26 });
    say(mon, '*Monday*', 0, a); say(mon, tall ? 'has a face.' : 'has a\nface.', .1, b); say(fri, 'So does', 0, a); say(fri, '*Friday.*', .12, b2);
  } };
