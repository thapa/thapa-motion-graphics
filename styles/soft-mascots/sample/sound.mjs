// 110 beats a minute, every scene starts on a beat. The band is quiet while the shop sleeps and stops for one beat before the name.
const b = n => n * 60 / 110, seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export default { style: 'soft-mascots', bpm: 110, seed: 4,
  parts: [[0, 'thin'], [b(4), 'rest'], [b(8), 'full'], [b(20), 'full'], [b(22), 'full'], [b(25), 'build'], [b(28), 'full'], [b(31), 'build'], [b(34), 'hush'], [b(35), 'home']],
  cues: [[.05, 'snore'], [.95, 'snore', { d: .55 }], [1.62, 'hello', { i: 4, mood: 'wow', g: .2, d: .3 }],
    [b(4) + .12, 'note', { g: .26 }], ...seq(3, i => [b(4) + .39 + i * .27, 'note', { i, dull: 1, g: .3 }]), [b(4) + 1.32, 'sigh', { g: .17 }],
    [b(8), 'swell', { d: .3 }], [b(8) + .02, 'hello', { i: 2, g: .15 }], ...seq(5, i => [b(8) + .28 + i * b(.5), 'letter', { i, g: .24 }]),
    ...seq(3, i => [b(12) + i * .09, 'key', { i }]), [b(12) + .27, 'hello', { i: 3 }], [b(12) + .5, 'hop', { i: 2 }], [b(14), 'key', { i: 2, g: .36 }], [b(14), 'roll', { d: .44, g: .26 }], [b(14) + .42, 'bump'], [b(14) + .45, 'hello', { i: 0, mood: 'wow', g: .17, d: .28 }], [b(16), 'hello', { i: 4, mood: 'love' }], [b(16), 'star', { i: 2 }], [b(16) + .1, 'ring', { d: .75 }], [b(16) + .8, 'hello', { i: 6, mood: 'love', g: .12, d: .26 }], [b(18), 'hello', { i: 1, mood: 'wow', g: .1 }], ...seq(5, i => [b(18) + .2 + i * .1, 'star', { i }]),
    [b(20), 'hey', { g: .24 }], [b(20.75), 'hey', { i: 1, g: .15 }], [b(20) + .14, 'hop'], [b(20) + .75, 'hello', { i: 5, g: .15 }], [b(21.5), 'hey', { g: .18 }],
    [b(22), 'crowd', { n: 15, d: .32 }], [b(22) + .18, 'bump', { g: .4 }], [b(25), 'crowd', { n: 14, d: .4, g: .08 }], [b(25), 'swell', { d: .35, g: .1 }], [b(28), 'peel'], ...seq(5, i => [b(28) + .03 + i * .115, 'stick', { i }]), ...seq(5, i => [b(28) + .08 + i * .13, 'stick', { i: i + 1, g: .2 }]),
    ...seq(7, i => [b(31) + .06 + Math.abs(i - 3) * .05, 'rise', { i, g: .045 }]), [b(31) + .3, 'rise', { i: 4, d: .55, g: .15 }], [b(31) + .85, 'hello', { i: 6, mood: 'love', g: .16, d: .3 }], [b(34) + .1, 'swell', { d: .45, g: .12 }],
    [b(35), 'hello', { i: 4, mood: 'wow', g: .12 }], [b(35) + .3, 'swell', { d: .4, g: .1 }], ...seq(5, i => [b(35) + .46 + i * .055, 'letter', { i, g: .15 }]), ...seq(7, i => [b(35) + .95 + i * .1, 'hello', { i: [0, 2, 1, 4, 3, 6, 5][i], g: .075, d: .16, mood: ['happy', 'wink', 'love'][i % 3] }])] };
