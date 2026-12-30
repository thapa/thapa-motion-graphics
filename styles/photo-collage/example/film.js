// Example for Photo collage. Two thoughts, one marker line. The words wait, the photographs do not: three new ones land every half second.
// 1. "Keep the small days." The giant word waits on white paper, things climb on it, photos pile up along every edge.
// 2. "They add up." The words wait on a scribbled patch, and every half second the wall behind them is papered over with more and smaller photos.
import * as T from '/styles/photo-collage/style.js';
const { E, TAU, p, spring, lerp, hash, land, photo, cut, marker } = T;
// bright and dark in turn, so a new photo always stands out from the one it lands on
const PHOTOS = ['shop-cap', 'windows-feed', 'blinds', 'reader', 'shop-cone', 'street', 'stairs-feed', 'lights',
  'shelf', 'door-feed', 'shop-orb', 'friends', 'bench', 'books', 'dome-feed', 'chair-feed', 'shop-halo', 'table', 'lights-feed', 'bed-on', 'rings-feed', 'reader-feed'];
const BRIGHT = ['shop-cap', 'blinds', 'shop-orb', 'dome-feed', 'shelf', 'shop-cone']; // the first round of the wall: the black letters are still leaving in front of it
const CUTS = ['cut-ball', 'cut-books', 'cut-cup', 'cut-edge', 'cut-lean', 'cut-read'];
// WALL: the wall starts. TEAR: it is torn away. FIRST: the first photo of thought 1, below 0 because it already lands at the end of the film, so the end leads into the beginning
const DUR = 6.6, WALL = 2.84, TEAR = 6.04, FIRST = -.5;

// ---- where photos may land in thought 1, in landing order: [x, y, w, h]. They hang over all four edges and leave the middle white for the word
const EDGE = {
  wide: [[250, 40, 560, 330], [1300, 1045, 600, 330], [1640, 50, 580, 350], [180, 1030, 520, 350], [820, 30, 580, 310], [1800, 1010, 460, 380], [20, 520, 250, 460], [1230, 40, 540, 320], [720, 1050, 580, 320], [1905, 500, 250, 480]],
  tall: [[180, 160, 460, 430], [900, 1785, 460, 430], [900, 165, 460, 430], [180, 1785, 460, 430], [540, 120, 440, 400], [540, 1805, 440, 400], [-5, 950, 190, 540], [1085, 1150, 190, 540]] };
function edges(k, S, v) {
  const L = EDGE[S.tall ? 'tall' : 'wide'];
  for (let n = 0; n < 24; n++) {
    const starts = FIRST + (n < 6 ? n * .04 : Math.floor(n / 3 - 1) * .5 + (n % 3) * .08), u = v - starts, [x, y, w, h] = L[n % L.length], j = q => hash(n * 3 + q) - .5; // j: a little disorder, always the same
    if (u <= 0) break;
    photo(k, PHOTOS[n % PHOTOS.length], x + j(0) * 90 + (x < S.W / 2 ? 6 : -6) * u, y + j(1) * 30, w * (1 + j(2) * .3), h, { s: land(u), bw: n % 4 === 2, zoom: 1.02 + .02 * u });
  } }

// ---- the wall of thought 2: 6, 12, 28, 66 photos, each round laid over the last one within two frames, so it reads as one change. The last two rounds are only a sprinkle
// a round: [columns, rows, share of the places that get a photo, seconds after WALL]
const ROUNDS = {
  wide: [[3, 2, 1, 0], [4, 3, 1, .6], [7, 4, 1, 1.1], [11, 6, 1, 1.6], [13, 8, .28, 2.1], [15, 9, .2, 2.6]],
  tall: [[2, 3, 1, 0], [3, 4, 1, .6], [4, 7, 1, 1.1], [6, 11, 1, 1.6], [8, 13, .28, 2.1], [9, 15, .2, 2.6]] };
function wall(k, S, t) {
  ROUNDS[S.tall ? 'tall' : 'wide'].forEach(([cols, rows, share, after], r) => { const w = S.W / cols, h = S.H / rows;
    for (let i = 0; i < cols * rows; i++) {
      const col = i % cols, row = Math.floor(i / cols), dx = (col + .5) * w - S.W / 2, dy = (row + .5) * h - S.H / 2, turn = (Math.atan2(dy, dx) / TAU + 1.25) % 1;
      const u = t - WALL - after - turn * .024, j = q => hash(i * 5 + r * 31 + q) - .5, drift = 1 + u * .003;
      if (u <= 0 || hash(i * 7 + r * 13) > share) continue;
      const id = r ? PHOTOS[(col * 5 + row * 3 + r * 8) % PHOTOS.length] : BRIGHT[i]; // 5 across, 3 down: the same photo never comes back near itself
      photo(k, id, S.W / 2 + dx * drift + j(0) * w * .3, S.H / 2 + dy * drift + j(1) * h * .3, w * (1.25 + j(2) * .3), h * (1.25 + j(3) * .3), { s: lerp(1, land(u), .5), bw: r && (col + row * 2 + r) % 4 === 1 });
    } }); }

// something drops onto a letter or the patch, sits there and rocks a little
function climb(k, id, x, y, h, u, flip = 1, r = 0) {
  if (u <= 0) return; const e = spring(u, 2.4, 8.5);
  cut(k, id, x, y - (1 - e) * 240, h, { r: r + (1 - e) * .4 + Math.sin(u * 2.2 + h) * .014, flip }); }

let torn; // the wall is drawn here while it is torn into strips
export default { title: 'Keep the small days', dur: 6.6, fps: 60, shutter: .4,
  async setup(S) { torn = T.layer(S); await T.setup(S, { base: '/styles/photo-collage/sample/assets/', photos: PHOTOS, cuts: CUTS }); },
  draw(k, t, S) {
    const { W, H, tall } = S, cx = W / 2, cy = H / 2, v = t > 4 ? t - DUR : t; // v = the clock of thought 1. It starts before 0, at the end of the film
    T.paper(k, S);

    // ---- thought 1: photos along the edges, then the giant word, then what climbs on it
    if (v < WALL + .7) edges(k, S, Math.min(v, WALL + .3));
    if (t > WALL && t < TEAR) wall(k, S, t);
    if (v > -.3 && v < WALL + .4) {
      const out = WALL - .05, go = p(v, out, out + .32, E.in3), z = 1 + v * .01;
      const inD = ['reader', 'lights', 'street'][Math.floor(Math.max(0, v) / .8) % 3], fill = { 0: [inD, 'low', .46, { fy: .5 }] }; // the photo inside the D changes too
      k.save(); k.translate(cx, cy); k.scale(z, z); k.translate(-cx, -cy);
      const row = (s, y, w, o = {}) => T.giant(k, v, s, { x: cx, y, w, start: -.22, step: .06, out, ...o });
      const drop = (id, x, y, h, at, flip) => climb(k, id, x + go * (x - cx) * .5, y + go * 1500, h, v - at, flip, go * .7);
      if (!tall) { const y = 852, [d, a, Y, s] = row('DAYS', y, 1440, { fill }), top = d.top;
        drop('cut-ball', Y.c, top + 150, 300, .85); drop('cut-edge', s.c + 20, top + 78, 330, 1.05); drop('cut-lean', s.x + s.w + 48, y + 6, 370, 1.25);
        drop('cut-books', d.x - 30, y + 6, 104, 1.45); drop('cut-cup', d.x - 34, y - 94, 84, 1.65); drop('cut-read', a.c, y - 150, 210, 1.9, -1); }
      else { const w = 850, up = row('DA', 1010, w, { broad: 1.55, fill }), low = row('YS', 1010 + up.cap + 34, w, { broad: 1.55, start: -.1, seed: 5 }), y = low[0].base;
        drop('cut-edge', up[1].c + 142, up[1].top + 80, 320, .85); drop('cut-ball', low[0].c, low[0].top + 140, 290, 1.05); drop('cut-lean', low[1].x + low[1].w - 10, y + 6, 340, 1.25);
        drop('cut-books', up[0].x + 30, y + 40, 100, 1.45); drop('cut-cup', up[0].x + 26, y - 56, 84, 1.65); }
      k.translate(0, -p(v, out - .1, out + .16, E.in3) * 900); // the small line leaves first, so the giant letters never run over it
      T.say(k, v, 'Keep the small', { x: tall ? 118 : 246, y: tall ? 490 : 312, size: tall ? 98 : 114, base: 'serif', align: 'left', start: -.14, step: .06, spread: .3 }); k.restore(); }

    // ---- carried across: one marker line. It underlines the word, runs on round the page while the photos change below it, and ends where the patch for the next words begins
    const line = tall
      ? [[130, 1574], [420, 1560], [760, 1566], [985, 1440], [1015, 1050], [900, 640], [560, 520], [210, 640], [170, 960]]
      : [[270, 905], [700, 888], [1240, 898], [1640, 850], [1790, 600], [1640, 330], [1180, 220], [700, 280], [540, 540]];
    const rest = tall ? .25 : .34, g = rest * p(t, 1.55, 2.15, E.io2) + (1 - rest) * p(t, 2.42, 3.06, E.io2), from = p(t, 2.8, 3.3, E.io2);
    // ---- thought 2: a patch scribbled with the same marker, white words on it
    const words = q => {
      const w = tall ? 930 : 1120, h = tall ? 580 : 440, s = p(t, 2.98, 3.28, E.io2), o = { base: 'serif', color: '#fff', step: .1, spread: .3, x: cx };
      marker(q, line, g, 44, { from, seed: 3, dry: .3 });
      // two scribbles and one broad stroke: a single scribble lets photos show through behind the words
      T.scribble(q, cx, cy, w, h, s, { seed: 2 }); T.scribble(q, cx + 10, cy, w * .92, h * .86, s, { seed: 5 }); marker(q, [[cx - w * .4, cy], [cx, cy], [cx + w * .4, cy]], s, h * .55, { dry: 0 });
      if (tall) { T.say(q, t, 'They', { ...o, y: cy - 22, size: 190, start: 3.16 }); T.say(q, t, 'add up.', { ...o, y: cy + 158, size: 190, start: 3.24 }); }
      else T.say(q, t, 'They add up.', { ...o, y: cy + 52, size: 164, start: 3.16 });
      climb(q, 'cut-edge', cx + w * .27, cy - h * .3, 270, t - 3.5); climb(q, 'cut-read', cx - w * .3, cy - h * .24, 230, t - 3.68, -1); };
    if (t < TEAR) return words(k);

    // ---- out: wall and words are torn away in strips, up and down in turn, and the first photos of thought 1 are already landing on the paper below
    const q = torn.clear(), N = tall ? 5 : 8, w = W / N; wall(q, S, t); words(q);
    for (let i = 0; i < N; i++) { const o = p(t, TEAR + i * .015, TEAR + .3 + i * .015, E.io4);
      if (o < 1) k.drawImage(torn.c, i * w * S.scale, 0, w * S.scale, H * S.scale, i * w, (i % 2 ? 1 : -1) * o * H * 1.02, w + 1, H); }
  } };
