// Sound of Molten light: no music, no drum. One round warm knock for every new light, like a finger on a hollow glass, and silence between them. The gaps grow, so the ear hears a wheel running down.
import { filter, hz } from '../../core/sound.mjs';
const TAU = Math.PI * 2, ROOT = 69, SCALE = [0, 2, 4, 7, 9, 12], ORDER = [[0, 2, 1, 3, 2, 4, 3, 1], [0, 3, 1, 4, 2, 5, 3, 2], [2, 0, 3, 1, 4, 3, 5, 1]];
export const moods = ['still', 'home'], master = { loud: -15.6, room: .4, hall: .35, fade: .8, air: -13 };
let order = ORDER[0];
// one knock. f: its note; body rings a quarter of a second, the skin of it is gone at once
function knock(T, t, m, { g = .5, dec = 24, pan = 0, hl = .03, low = .62, to = 'fx' } = {}) { const f = hz(m), F = filter(), G = filter(); T.put(to, t, .75, x => { const b = 1 + .05 * Math.exp(-x * 60); return G(Math.sin(TAU * f * b * x) * Math.exp(-x * dec) + low * Math.sin(TAU * f * .5 * x) * Math.exp(-x * dec * .8) + .20 * Math.sin(TAU * f * 2.76 * x) * Math.exp(-x * dec * 2.6) + .10 * Math.sin(TAU * f * 5.1 * x) * Math.exp(-x * 70) + .055 * Math.sin(TAU * 118 * x) * Math.exp(-x * 26) + .03 * Math.sin(TAU * 52 * x) * Math.exp(-x * 14) + F(T.nz(), 780, 1.3).bp * 1.1 * Math.exp(-x * 90), 2300, .6).lp * Math.min(1, x * 420); }, { g, pan, rm: .22, hl }); }
const air = (T, t, d, { g = .05, lo = 240, hi = 900, top = .5, pan = [0, 0], hl = .2 } = {}) => T.swish(t, d, { g, lo, hi, top, q: .8, pan, hl, rm: .1 });
export function music(T, { parts, key }) { order = T.pick(ORDER); for (const q of parts) { if (q.mood !== 'home') continue; const R = ROOT + key, len = Math.max(.8, q.to - q.from - .9); [0, 7, 12, 16].forEach((m, i) => T.put('music', q.from, len + .8, x => { const f = hz(R - 5 + m); return (Math.sin(TAU * f * x) + .3 * Math.sin(TAU * f * 2 * x) * Math.exp(-x * 2)) * Math.min(1, x / .05) * Math.exp(-x * 1.5) * (x < len ? 1 : Math.max(0, 1 - (x - len) / .8)); }, { g: .016, pan: i * .4 - .6, hl: .4 })); } }
export const touch = {
  // every world: i counts them, g falls a little when many come close together
  world: (T, t, { i = 0, g = .5, key }) => knock(T, t, ROOT + key + SCALE[order[i % 8]], { g, pan: ((i * 5) % 7 - 3) * .07 }),
  word: (T, t, { i = 0, g = .5, key }) => knock(T, t, ROOT + key + SCALE[i % 6], { g, dec: 18, hl: .05 }),
  // the last one: deep, with the room round it
  name: (T, t, { g = .62, key }) => { knock(T, t, ROOT + key - 5, { g, dec: 7, low: 1.2, hl: .25 }); knock(T, t + .001, ROOT + key + 7, { g: g * .4, dec: 9, hl: .4 }); },
  line: (T, t, { i = 0, g = .36, key }) => knock(T, t, ROOT + key + SCALE[(i + 1) % 6], { g, dec: 19 }),
  // small ones
  type: (T, t, { d = .3, n = 12, g = .05, key }) => { for (let j = 0; j < n; j++) knock(T, t + d * j / n, ROOT + key + 12 + (j * 7) % 5, { g: g * (.7 + .3 * T.rnd()), dec: 60, low: .2, pan: .1 + .3 * j / n }); },
  flow: (T, t, { d = .5, g = .04, side = .4 }) => air(T, t, d, { g, pan: [-side, side] }), rise: (T, t, { d = 1.2, g = .06 }) => air(T, t, d, { g, lo: 180, hi: 1100, top: .92 }), write: (T, t, { d = .5, g = .05 }) => air(T, t, d, { g, lo: 420, hi: 1300, top: .7, pan: [-.5, .5] }), dim: (T, t, { d = .45, g = .05 }) => air(T, t, d, { g, lo: 160, hi: 700, top: .12 }) };
