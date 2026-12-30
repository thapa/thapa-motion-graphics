// Shared drawing helpers only. No look lives here: colour, type, light and movement belong to each style.
export const FORMATS = { wide: { W: 1920, H: 1080 }, tall: { W: 1080, H: 1920 }, feed: { W: 1080, H: 1350 } };
let SC = 1; export const setScale = s => SC = s;
export const PI = Math.PI, TAU = PI * 2, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, mix = lerp;
export const E = {
  lin: x => x, in2: x => x * x, out2: x => 1 - (1 - x) ** 2, io2: x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2, in3: x => x ** 3, out3: x => 1 - (1 - x) ** 3, io3: x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2,
  out4: x => 1 - (1 - x) ** 4, in4: x => x ** 4, io4: x => x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2, outExpo: x => x >= 1 ? 1 : 1 - 2 ** (-10 * x), inExpo: x => x <= 0 ? 0 : 2 ** (10 * x - 10), ioExpo: x => x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? 2 ** (20 * x - 10) / 2 : (2 - 2 ** (-20 * x + 10)) / 2,
  back: x => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2, backBig: x => 1 + 3.4 * (x - 1) ** 3 + 2.4 * (x - 1) ** 2, ss: x => x * x * (3 - 2 * x) };
// p(t, from, to, ease): 0 before, 1 after
export const p = (t, a, b, e = E.out3) => e(clamp((t - a) / (b - a)));
// scene(t, from, to): one scene with an in and an out. come goes 0 to 1 while it arrives, go 0 to 1 while it leaves, t counts from its start. It is still on while it leaves, so the next one, starting at `to`, overlaps it
export const scene = (t, from, to, { lead = .7, tail = .5 } = {}) => ({ on: t >= from && t < to + tail, t: t - from, come: p(t, from, from + lead, E.out4), go: p(t, to, to + tail, E.io3) });
// turns(t, from, step): the picture behind a held sentence is swapped every `step` seconds. i = which picture now, t = seconds since it appeared, all = seconds since the first. A list as step gives each its own length: turns(t, 2, [.4, .4, .2, .2])
// A swap waits for the next frame of a 60 fps film, so blur never mixes the old picture into the new one
export const turns = (t, from, step) => { const all = Math.max(0, t - from), seen = Math.max(0, Math.floor(t * 60 + .01) / 60 - from); if (!Array.isArray(step)) { const i = Math.floor(seen / step + 1e-6); return { i, t: Math.max(0, all - i * step), all }; } let i = 0, a = 0; while (i < step.length - 1 && seen >= a + step[i] - 1e-6) a += step[i++]; return { i, t: Math.max(0, all - a), all }; };
// spring(t since start): settles on 1, overshoots like something with weight. f = speed, d = how fast it calms
export const spring = (t, f = 3.2, d = 7) => t <= 0 ? 0 : 1 - Math.exp(-d * t) * (Math.cos(TAU * f * t) + d / (TAU * f) * Math.sin(TAU * f * t));
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise = x => { const i = Math.floor(x), f = x - i; return lerp(hash(i), hash(i + 1), f * f * (3 - 2 * f)) * 2 - 1; };
export const hex = c => { if (Array.isArray(c)) return c; const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, rgba = (c, a = 1) => { const v = hex(c); return `rgba(${v[0] | 0},${v[1] | 0},${v[2] | 0},${a})`; }, mixc = (a, b, t) => { a = hex(a); b = hex(b); return a.map((v, i) => lerp(v, b[i], t)); };
export const blur = (k, px) => { k.filter = px > .15 ? `blur(${(px * SC).toFixed(2)}px)` : 'none'; };
export const circle = (k, x, y, r) => { k.beginPath(); k.arc(x, y, Math.max(0, r), 0, TAU); };
export const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
export function at(k, x, y, { s = 1, sx = s, sy = s, r = 0, a = 1 } = {}, f) { if (a <= 0 || !sx || !sy) return; k.save(); k.globalAlpha *= clamp(a); k.translate(x, y); if (r) k.rotate(r); if (sx !== 1 || sy !== 1) k.scale(sx, sy); f(k); k.restore(); }
export const font = (k, f, track = 0) => { k.font = f; k.letterSpacing = track + 'px'; k.textBaseline = 'alphabetic'; };
// '*word*' marks the emphasised words. Returns words with their style flag, lines split on \n.
export const runs = s => s.split('\n').map(l => { let em = false; return l.split(' ').filter(Boolean).map(w => { let on = em; if (w.startsWith('*')) { on = em = true; w = w.slice(1); } const m = w.match(/\*([.,!?:;]*)$/); if (m) { em = false; w = w.replace(/\*([.,!?:;]*)$/, '$1'); } return { w, em: on }; }); });
export async function face(name, url, desc = {}) { const f = new FontFace(name, `url(${url})`, desc); await f.load(); document.fonts.add(f); }
// a spare canvas for masks, blurred layers and cut-outs, at true pixel size
export function layer(S) { const c = document.createElement('canvas'); c.width = S.px[0]; c.height = S.px[1]; const k = c.getContext('2d'); return { c, k, clear() { k.setTransform(1, 0, 0, 1, 0, 0); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; k.filter = 'none'; k.clearRect(0, 0, c.width, c.height); k.setTransform(S.scale, 0, 0, S.scale, 0, 0); return k; }, put(to, a = 1, blurPx = 0) { to.save(); to.globalAlpha *= a; blur(to, blurPx); to.drawImage(c, 0, 0, S.W, S.H); to.restore(); } }; }
export function grainTile(n = 256, seed = 7) { const c = document.createElement('canvas'); c.width = c.height = n; const k = c.getContext('2d'), d = k.createImageData(n, n); for (let i = 0; i < n * n; i++) { const v = hash(i * 1.37 + seed) * 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; } k.putImageData(d, 0, 0); return c; }
export function grain(k, S, tile, t, a = .05) { k.save(); k.setTransform(1, 0, 0, 1, 0, 0); k.globalAlpha = a; k.globalCompositeOperation = 'overlay'; const f = Math.floor(t * 24), ox = Math.floor(hash(f) * tile.width), oy = Math.floor(hash(f + 9) * tile.height); k.translate(-ox, -oy); k.fillStyle = k.createPattern(tile, 'repeat'); k.fillRect(0, 0, S.px[0] + tile.width, S.px[1] + tile.height); k.restore(); }
