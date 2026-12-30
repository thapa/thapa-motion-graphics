// Logo as a letter, the example. A burst of four words, then one line that stays. The mark is the o in every word: it waits, and everything round it is swapped on the beat.
import * as L from '/styles/logo-as-a-letter/style.js';
const { C, ON, E, p, lerp, clamp, mixc, rgba, circle, at, hash, PI } = L;
// a word lasts one beat, a pattern three quarter-beats. SKY: the moments a new sky opens. LEAVE: the line goes
const B = .44, Q = .33, WALL = B, SLOW = WALL + Q, NEST = SLOW + B, NOW = NEST + Q, GLOW = NOW + B, STAY = GLOW + .62;
const SKY = [STAY + .56, STAY + 1.08, STAY + 1.6, STAY + 2.12], LEAVE = STAY + 2.76, END = 6;

// ---- the mark of this film: a ring as thick as a letter o, a leaf in it like an eye, one dot.
// (the style's own word() and wall() can only draw the style's own mark, so this film has both again)
function leaf(k, x, y, a, b) { // a = half its length, b = half its height
  const R = (a * a + b * b) / (2 * b), w = Math.asin(a / R);
  k.beginPath(); k.arc(x, y + R - b, R, -PI / 2 - w, -PI / 2 + w); k.arc(x, y - R + b, R, PI / 2 - w, PI / 2 + w); k.closePath();
}
const disc = (k, x, y, r, c) => { k.fillStyle = c; circle(k, x, y, r); k.fill(); };
function mark(k, x, y, r, turn, pal, open = 1) {
  at(k, x, y, { s: r, r: turn }, () => { disc(k, 0, 0, 1, pal.o); disc(k, 0, 0, .73, pal.a); k.fillStyle = pal.o; leaf(k, 0, 0, .75, .45 * open); k.fill(); disc(k, 0, 0, .19, pal.d); });
}
// it ticks like a clock: half a turn on every beat, and it always lands lying down
const BEATS = [0, WALL, SLOW, NEST, NOW, GLOW, STAY, ...SKY, LEAVE + .1], turn = t => BEATS.reduce((sum, b) => sum + p(t, b, b + .26, E.outExpo), 0) * PI;
// the letters of a word come out from behind the mark (out 0 to 1) and go back behind it. x, y is the mark. A word without an o starts at x, y and comes out of `from`
function letters(k, word, x, y, xh, color, out, from = null) {
  if (out <= 0) return; const m = L.measure(word), o = m.l[word.indexOf('o')], c = o ? o.x + .5 : 0;
  m.l.forEach(q => { if (q === o || q.c === ' ') return;
    const home = x + (q.x + q.w / 2 - c) * xh, x0 = from ? from.x : lerp(x, home, .1), y0 = from ? from.y : y;
    at(k, lerp(x0, home, out), lerp(y0, y, out) + xh / 2, { a: clamp(out * 1.6 - .1) }, () => L.stick(k, q.c, -q.w / 2 * xh, 0, xh, color)); });
}

// ---- worlds made from the mark. u = seconds since the world appeared
function hot(k, S, u) { // hot ground with a giant mark turning in it. The film ends on it and begins on it
  const c = rgba(mixc(C.hot, '#000000', .11)); L.fill(k, S, C.hot); mark(k, S.W / 2, S.H / 2, S.far * (.42 + u * .1), u * .5 + .5, { o: c, a: C.hot, d: C.hot });
}
function wall(k, S, u) { // small marks that all turn, one after another from the middle
  const s = S.r * .62, nx = Math.ceil(S.W / s / 2) + 1, ny = Math.ceil(S.H / s / 2) + 1; L.fill(k, S, C.hot);
  at(k, S.W / 2, S.H / 2, { s: 1.12 - u * .3 }, () => { for (let j = -ny; j <= ny; j++) for (let i = -nx; i <= nx; i++) {
    const d = Math.hypot(i, j), a = ((i + j) & 1) * PI / 2 + PI / 2 * p(u, d * .008, d * .008 + .24, E.io3), rare = hash(i * 31 + j * 17) > .9;
    if (d > 2.6) mark(k, i * s, j * s, s * .44, a, rare ? { o: C.paper, a: C.hot, d: C.ink } : { o: C.ink, a: C.hot, d: C.paper }); } });
}
function nest(k, S, u) { // eyes in eyes, growing slowly
  L.fill(k, S, C.ink); for (let i = -1; i < 8; i++) { const r = S.far * .62 * 1.75 ** (u * .9 - i); if (r < S.r) break;
    at(k, S.W / 2, S.H / 2, { s: r, r: i * PI / 4 + u * .5 }, () => { disc(k, 0, 0, 1, C.paper); k.fillStyle = C.ink; leaf(k, 0, 0, 1, .62); k.fill(); }); }
}
// the sea: the word stands on the horizon, the mark is its o and the sun, and the glints are the leaf of the mark. The first sky is the light of `glow`
const SKIES = [
  { sea: ['#3a1410', '#0b0506'], glint: '#ff7a45', ink: C.paper, a: '#1b0c0a', d: C.hot },
  { sky: ['#2c1a45', '#a23a52'], sea: ['#6d2747', '#1d1030'], glint: '#ff9a6a', ink: C.paper, a: '#3b1c44', d: C.hot },
  { sky: ['#d8381a', '#ff7a3c'], sea: ['#c2300f', '#6a1408'], glint: '#ffc79a', ink: C.paper, a: '#b82c10', d: C.ink },
  { sky: ['#f6a36c', '#fbd9b8'], sea: ['#f08a58', '#c9502a'], glint: '#fff0dc', ink: C.ink, a: '#f9c8a0', d: C.hot },
  { sky: ['#e9e4da', '#fbf6ec'], sea: ['#f0c9ad', '#e98a5c'], glint: '#ffffff', halo: '#f7a27a', ink: C.ink, a: '#f6f0e6', d: C.hot }];
function sea(k, S, w, m, t, hy, out) {
  const { W, H } = S, down = (a, b, c) => { const g = k.createLinearGradient(0, a, 0, b); g.addColorStop(0, c[0]); g.addColorStop(1, c[1]); return g; };
  if (w.sky) { k.fillStyle = down(0, hy, w.sky); k.fillRect(0, 0, W, hy + 2); for (let i = 5; i > 0; i--) disc(k, m.x, m.y, m.r * (1.2 + i * 1.1 + .2 * Math.sin(t * 2.4 - i * .8)), rgba(w.halo || w.glint, .09)); }
  else { L.night(k, S, m.x, m.y, 1.5); L.rays(k, S, m.x, m.y, t, 1.2); L.ticks(k, m.x, m.y, Math.max(W, H) * lerp(.4, .8, p(t, GLOW, GLOW + .5)), t, { ang: (t - GLOW) * 3 }); }
  k.save(); k.beginPath(); k.rect(0, hy, W, H); k.clip(); k.fillStyle = down(hy, H, w.sea); k.fillRect(0, hy, W, H);
  at(k, 0, hy * 1.8, { sx: 1, sy: -.8, a: .2 }, () => { letters(k, 'moment', m.x, m.y, m.r * 2, w.ink, out); disc(k, m.x, m.y, m.r, w.glint); }); // the word in the water
  for (let j = 0; j < 17; j++) { // rows of glints, larger and quicker towards us, brightest under the sun
    const f = (j + .6) / 17, y = hy + (H - S.hy) * f ** 1.7, gap = lerp(34, 250, f), slip = t * lerp(14, 70, f) * (j & 1 ? 1 : -1);
    for (let i = Math.floor(-slip / gap) - 1; i * gap + slip < W + gap; i++) {
      const x = (i + (j & 1) * .5) * gap + slip, sun = Math.exp(-(((x - m.x) / (m.r * (1.1 + f * 2.4))) ** 2)), l = gap * (.2 + .22 * hash(i * 7 + j * 31) + sun * .16);
      k.fillStyle = rgba(w.glint, .16 + sun * .8); leaf(k, x, y, l, Math.min(l, lerp(1.6, 12, f) * (.7 + sun * .7))); k.fill(); } }
  k.restore();
}

export default { title: 'stay a moment', dur: 6, fps: 60, shutter: .5,
  async setup(S) {
    await L.load(); const m = L.measure('moment'); S.far = Math.hypot(S.W, S.H);
    S.big = S.tall ? 250 : 400; S.r = S.big / 2; // the burst: letters as large as the mark in the middle allows
    // the line: letter height, horizon, left edge, the place of its o
    S.xh = S.tall ? S.W * .86 / m.w : 176; S.hy = S.H * (S.tall ? .56 : .66); S.left = (S.W - m.w * S.xh) / 2; S.ox = S.left + (m.l[1].x + .5) * S.xh;
  },
  draw(k, t, S) {
    const { W, H, big, r, xh } = S, cx = W / 2, cy = H / 2;
    // the mark: in the middle for the whole burst, on the horizon while the line stays, then back in the middle
    const go = p(t, STAY - .1, STAY + .4, E.io3) * (1 - p(t, LEAVE, LEAVE + .5, E.io3)), m = { x: lerp(cx, S.ox, go), y: lerp(cy, S.hy - xh / 2, go), r: lerp(r, xh / 2, go) };
    const put = (pal, open) => mark(k, m.x, m.y, m.r, turn(t), pal, open);
    // the letters of a burst are already on their way when the ground is cut, so no bare ground flashes up between two words
    const say = (word, from) => letters(k, word, cx, cy, big, C.ink, p(t, from - .06, from + .16, E.outExpo));

    // One, the burst. Waits: the mark. Changes: words and patterns in turn, from dark to light, so the cuts do not flash
    if (t < WALL) { hot(k, S, t); k.lineWidth = big * .135; // the o rolls on to the right
      for (let i = 5; i > 0; i--) { k.strokeStyle = rgba(C.ink, p(t, .05 * i, .1 + .05 * i) * (.85 - i * .13)); circle(k, cx + i * big * (.5 + t * .2), cy, r - big * .0675); k.stroke(); }
      say('go', .06); put(ON.hot); }
    else if (t < SLOW) { wall(k, S, t - WALL); put(ON.ink); }
    else if (t < NEST) { const u = t - SLOW; L.peach(k, S); // a giant mark rolls by, tone on tone
      mark(k, cx - W * .1 + u * 90, cy, S.far * .36, .9 + u * .5, { o: C.dawn[1], a: rgba(mixc(C.dawn[0], C.dawn[1], .4)), d: C.dawn[1] }); say('slow', SLOW); put(ON.peach); }
    else if (t < NOW) { nest(k, S, t - NEST); put(ON.hotmark); }
    else if (t < GLOW) { const u = t - NOW; L.fill(k, S, C.paper);
      L.ticks(k, cx, cy, Math.max(W, H) * (.62 + u * .1), t, { ang: u * 5, base: 'rgba(20,14,12,.3)', rings: [.42, .56, .72, .9] }); say('now', NOW); put(ON.paper); }
    else {
      // Two, the line. Carried across: the mark and its light. `glow` goes back behind the mark while the sea rises, and the line comes out of it.
      // Waits: the line. Changes: with every tick a new sky opens out of the mark, from night to day
      const i = SKY.filter(s => t >= s).length, w = SKIES[i], open = i ? p(t, SKY[i - 1], SKY[i - 1] + .42, E.io2) : 1, hy = lerp(H + 40, S.hy, p(t, GLOW + .34, STAY + .4, E.io3));
      // the upper line comes first and goes last, so the two never cross
      const first = p(t, STAY + .14, STAY + .62, E.out4) * (1 - p(t, LEAVE - .2, LEAVE + .08, E.in3)), second = p(t, STAY + .28, STAY + .75, E.out4) * (1 - p(t, LEAVE - .34, LEAVE - .08, E.in3));
      const world = w => { sea(k, S, w, m, t, hy, second); letters(k, 'moment', m.x, m.y, m.r * 2, w.ink, second); letters(k, 'stay a', S.left, S.hy - xh * 2.48, xh, w.ink, first, m); };
      if (open < 1) world(SKIES[i - 1]); k.save(); if (open < 1) { circle(k, m.x, m.y, m.r + S.far * open); k.clip(); } world(w); k.restore();
      if (t < STAY) letters(k, 'glow', cx, cy, big, C.paper, p(t, GLOW - .06, GLOW + .16, E.outExpo) * (1 - p(t, STAY - .24, STAY, E.in3)));
      // out: the letters are behind the mark again, the hot ground opens out of it, and it returns to the middle, ready to say go
      const shut = p(t, LEAVE, LEAVE + .42, E.io3); if (shut > 0) { k.save(); circle(k, m.x, m.y, m.r + S.far * shut); k.clip(); hot(k, S, t - END); k.restore(); }
      put(shut > 0 ? ON.hot : { o: w.ink, a: w.a, d: w.d }, .86 + .14 * Math.cos((t - STAY) * 4));
    }
    L.paperGrain(k, S, t, .07);
  } };
