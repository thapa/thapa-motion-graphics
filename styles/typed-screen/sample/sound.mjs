// Written in the film's own seconds and moved onto 88 beats a minute by `stretch`. The hum stops half a beat before the turn.
import { toVideo } from '../../../core/time.mjs';
const b = n => n * 60 / 88, stretch = [[0, 0], [1.62, b(2.5)], [2.75, b(4)], [5.35, b(8)], [7.55, b(11)], [8.6, b(12.5)], [10.75, b(16)], [13.25, b(20)], [15, b(23)], [16.95, b(26)], [18.6, b(26) + 1.75]], v = t => toVideo(stretch, t);
// n letters from second t: their speed is stretched along with the picture
const keys = (t, n, cps, g) => [v(t), 'keys', { n, cps: n / (v(t + n / cps) - v(t)), ...(g ? { g } : {}) }], at = (t, name, o) => [v(t), name, o], seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export default { style: 'typed-screen', bpm: 88, seed: 2, stretch,
  parts: [[0, 'thin'], [b(4), 'build'], [b(8), 'full'], [b(10.5), 'hush'], [b(12.5), 'rest'], [b(16), 'build'], [b(20), 'rest'], [b(23), 'full'], [b(25.75), 'hush'], [b(26), 'home']],
  cues: [keys(.1, 17, 26), at(.92, 'roll', { d: .52 }), at(1.44, 'chatter', { d: .18, down: 1 }), at(1.62, 'relay'), ...seq(11, i => at(1.67 + i * .045, 'measure', { i })), at(2.18, 'zap', { d: .16, g: .2 }),
    at(2.75, 'relay', { g: .3 }), keys(2.91, 20, 11, .24), ...[.65, 1.3, 1.95].map(u => at(2.75 + u, 'zap')), at(5.35, 'relay'), at(5.37, 'chatter', { d: .26 }), keys(5.45, 15, 30), at(5.85, 'roll', { d: .3, g: .08 }), ...seq(12, i => at(6.083 + i * .0917, 'window', { i })), at(7.28, 'chatter', { d: .2, down: 1 }),
    at(7.55, 'boom'), at(8.52, 'focus', { d: .7 }), keys(8.82, 23, 26), at(10.4, 'erase', { n: 14, cps: 50 }), at(10.75, 'relay', { g: .26 }), ...seq(9, i => at(10.85 + (i + 1) / 14, 'line', { i })), keys(10.95, 12, 17, .24), at(11.7, 'error'), at(12.02, 'pick'),
    at(13.25, 'flame', { d: .85 }), keys(13.33, 17, 26), at(13.87, 'blow'), at(15, 'glow'), keys(15.16, 24, 26), at(16.95, 'relay'), at(16.97, 'chatter', { d: .22 }), keys(17.03, 18, 34, .17), at(17.55, 'pick')] };
