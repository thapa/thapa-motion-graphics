// 100 beats a minute. Doors fall on dotted beats; the music stops when the visitor turns round.
const b = n => n * .6, seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)), S3 = b(9), S5 = b(20), S6 = b(25);
export default { style: 'blueprint-lines', bpm: 100, seed: 3,
  parts: [[0, 'thin'], [b(3.5), 'build'], [b(9), 'full'], [b(13.5), 'hush'], [b(14), 'rest'], [b(16.5), 'full'], [b(20), 'rest'], [b(22.5), 'full'], [b(25), 'build'], [b(28.5), 'full'], [b(30), 'rest'], [b(33), 'hush'], [b(33.5), 'home']],
  cues: [[0, 'word', { g: .3 }], [.05, 'line', { d: .7, g: .1 }], [1.0, 'line', { d: .8, g: .07 }],
    [b(3.5), 'ground', { dark: 1 }], [b(3.5) + .05, 'draw', { d: 1.0, n: 26 }], [b(6), 'ground', { dark: 0 }], [b(6) + .04, 'line', { d: .42 }], [b(6) + .5, 'aim'],
    [S3, 'ground', { dark: 1 }], [S3 - .04, 'slide', { d: .55 }], [S3 + .3, 'aim'], [S3 + .675, 'steps', { d: 1.9 }], ...[.9, 1.35, 1.8, 2.25].map((u, i) => [S3 + u, 'door', { i }]), [S3 + 2.6, 'stop'], [S3 + 2.92, 'steps', { d: 1.4, every: .15, speed: .72, g: .07 }],
    [b(16.5), 'ground', { dark: 0 }], [b(16.5) + .02, 'word', { i: 0 }], ...seq(3, i => [b(16.5) + .18 + i * .07, 'chip', { i }]), ...seq(3, i => [b(16.5) + .4 + i * .1, 'strike', { i }]), [b(18.25), 'ground', { dark: 1 }], [b(18.25) + .02, 'word', { i: 2 }], ...seq(3, i => [b(18.25) + .18 + i * .07, 'chip', { i: i + 2 }]),
    [S5, 'lift', { d: .72 }], [S5 + .02, 'stamp', { g: .3 }], [S5 + .32, 'line', { d: .45, g: .1 }], [S5 + 1.36, 'strike', { g: .1 }], ...seq(3, i => [S5 + 1.44 + i * .16, 'chip', { i: i * 2 }]), [S5 + 1.5, 'path', { d: .95 }], [S5 + 2.4, 'arrive'],
    [S6, 'ground', { dark: 1 }], ...seq(4, i => [S6 + .02 + i * .07, 'sheet', { i }]), [S6 + .28, 'breath', { d: .8, g: .14 }], [S6 + 1.0, 'aim'], [b(28.5), 'ground', { dark: 0, g: .24 }], ...seq(5, i => [b(28.5) + .08 + i * .15, 'chip', { i, g: .1 }]), [b(30), 'ground', { dark: 1 }], [b(30), 'breath', { d: 1.7, g: .12 }], [b(30) + .12, 'line', { d: .5, g: .08 }],
    [b(33.5), 'ground', { dark: 0, g: .2 }], [b(33.5) + .15, 'line', { d: .55, g: .09 }], [b(33.5) + .82, 'aim', { g: .1 }]] };
