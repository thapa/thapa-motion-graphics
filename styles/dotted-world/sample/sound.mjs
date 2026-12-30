// No beat to follow here: each scene brings its own chord, and the typing keeps the time.
const say = (t, n, cps, out, outCps = 44) => [[t, 'type', { n, cps }], ...(out ? [[out, 'erase', { n, cps: outCps }]] : [])];
export default { style: 'dotted-world', bpm: 76, seed: 2,
  parts: [[0, 'thin'], [4, 'build'], [9, 'rest'], [11.1, 'full'], [15.9, 'full'], [20.6, 'rest'], [23.9, 'home']],
  cues: [[0, 'dawn'], ...say(.12, 13, 15, 3.72), ...say(1.55, 11, 17, 3.6), [4, 'print', { d: 1.2 }], ...say(4.7, 21, 26, 8.55, 60), ...say(5.6, 14, 22, 8.4, 60), [6.1, 'apart'], [6.6, 'turn'], [8.8, 'dawn', { d: .8, g: .06 }], ...say(9.12, 9, 14, 10.78, 34),
    [11.1, 'heavy', { g: .3 }], ...say(11.6, 25, 24, 15.45, 70), ...[0, 1, 2, 3, 4].map(i => [12.1 + i * .42, 'light', { i }]), [15.9, 'pass', { d: 1.6 }], ...say(16.35, 12, 19, 20.1, 50), ...say(17.05, 38, 32, 19.9, 90), [18.4, 'pass', { d: 1.8, g: .07, pan: [.6, -.6] }],
    [21.2, 'heavy'], ...say(21.0, 18, 24, 23.45, 70), ...say(21.8, 20, 26, 23.3, 90), [21.0, 'turn', { d: 1.4 }], [23.9, 'dawn'], ...say(24.05, 32, 26), ...[0, 1, 2, 3, 4, 5, 6].map(i => [24.85 + i * .13, 'close', { i }])] };
