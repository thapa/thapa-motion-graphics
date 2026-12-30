// 88 beats a minute, swung: a scene is four beats, and the wall of pictures lands on sixths of a beat.
export const B = 60 / 88, b = n => n * B, A = [0, b(4), b(12) - 2.25, b(12), b(16), b(20), b(24), b(27), b(31), b(37), b(41)];
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)), S = (i, list) => list.map(([t, ...r]) => [A[i] + t, ...r]);
export default { style: 'photo-collage', bpm: 88, seed: 3,
  parts: [[0, 'thin'], [b(4), 'build'], [b(8), 'full'], [b(16), 'build'], [b(20), 'thin'], [b(24), 'build'], [b(26.5), 'hush'], [b(27), 'rest'], [b(31), 'full'], [b(40.5), 'hush'], [b(41), 'home']],
  cues: [
    ...S(0, [[.2, 'tap', { i: 1 }], [.32, 'tap', { i: 2 }], ...seq(4, i => [.5 + i * .11, 'stamp', { i }]), ...[1.12, 1.26, 1.36, 1.42, 1.48, 1.62].map((t, i) => [t, 'knock', { i, g: i ? .17 : .26 }]), [1.5, 'air', { d: .22, g: .05, up: 0 }], [2.3, 'air', { d: .42, g: .24 }]]),
    ...S(1, [[.03, 'stamp', { i: 0, g: .3 }], [.2, 'stamp', { i: 2, g: .36 }], [.42, 'knock', { i: 3 }], [.54, 'knock', { i: 4, g: .13 }], [.5, 'pen', { d: 1.5, g: .15 }], [1.5, 'air', { d: 1.5, g: .07 }], ...seq(15, i => [b(10 / 3 + i / 6), 'slap', { i, g: i % 3 ? .12 : .19 }])]), ...S(2, [[1.94, 'tear', { d: .28 }]]),
    ...S(3, [[.06, 'tap', { i: 4 }], [.24, 'pen', { d: .46, g: .16, pan: [-.5, -.2] }], [.58, 'pen', { d: .46, g: .15, pan: [-.3, 0] }], [.3, 'slap', { i: 20, g: .24 }], ...seq(14, i => [b(4 / 6 + i / 6), 'slap', { i: i + 21, g: i % 3 ? .08 : .13 }]), [1.2, 'tap', { i: 5 }]]),
    ...S(4, [...seq(4, i => [.08 + i * .12, 'tap', { i, g: .06 }]), ...seq(8, i => [b(5 / 6 + i / 6), 'slap', { i: i + 40, g: i % 2 ? .1 : .15 }]), [.76, 'pen', { d: .28, g: .11 }], [2.34, 'air', { d: .34, g: .1 }]]),
    ...S(5, [[.05, 'dots', { d: .7 }], [.12, 'tap', { i: 1 }], [.42, 'tap', { i: 2 }], [.76, 'tap', { i: 3 }], [1.1, 'tap', { i: 6 }], [1.25, 'wipe', { d: .78 }]]),
    ...S(6, [[.03, 'knock', { i: 2, g: .12 }], [.64, 'press'], [1.3, 'air', { d: .8, g: .2 }]]), ...S(7, [[.32, 'lamp']]),
    ...[0, 1, 2].flatMap(n => S(8, [[b(n * 2) + .03, 'slap', { i: n * 5 + 2, g: .28 }], [b(n * 2) + .16, 'slap', { i: n * 5 + 3, g: .13 }], [b(n * 2) + .3, 'slap', { i: n * 5 + 4, g: .13 }], [b(n * 2) + .35, 'pen', { d: .33, g: .12, pan: [-.5, -.1] }]])),
    ...S(9, [[.1, 'riffle', { d: 2.1 }], [.3, 'tap', { i: 2 }], [.6, 'tap', { i: 5 }]]), ...S(10, seq(4, i => [.08 + i * .2625, 'block', { i, g: .22 }])), [A[10] + 1.13, 'tap', { i: 3, g: .06 }]] };
