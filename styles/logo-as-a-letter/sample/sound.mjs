// 143 bpm: one beat is .42 s, and every cut in film.js is a multiple of a quarter of it.
const B = .42;
export default { style: 'logo-as-a-letter', bpm: 60 / B, seed: 3,
  parts: [[0, 'thin'], [1.68, 'full'], [3.36, 'rest'], [5.04, 'build'], [6.72, 'full'], [8.4, 'rest'], [9.24, 'full'], [9.87, 'hush'], [10.08, 'home']],
  cues: [[0, 'ticks', { to: 1.5, every: B / 2, g: .14 }], [.42, 'ground', { i: 0, g: .4 }], [.735, 'ground', { i: 1, g: .55 }], [1.05, 'ground', { i: 2, g: .4 }], [1.365, 'ground', { i: 3, g: .5 }], ...[0, 1, 2, 3].map(i => [1.68 + i * B, 'word', { i }]), [3.36, 'rise', { d: .6, g: .12 }],
    [3.38, 'open'], [3.57, 'ticks', { to: 4.9, every: B / 2, g: .17, hl: .35 }], [5.04, 'close'], [5.04, 'chatter', { d: .5, n: 34 }], [5.5, 'lock'], ...[0, 1, 2].map(i => [5.92 + i * B / 2, 'check', { i }]), [8.12, 'glide', { d: .4, g: .16 }], [8.4, 'ticks', { to: 9.1, every: B / 2, g: .2, hl: .3 }], [8.4, 'glide', { d: .85 }],
    [9.24, 'rise', { d: .5, g: .16 }], [9.24, 'ground', { i: 1, g: .5 }], [9.66, 'ground', { i: 3, g: .4 }], ...[0, 1, 2, 3].map(i => [10.44 + i * .055, 'letter', { i }]), [10.71, 'ticks', { to: 12.9, every: B * 1.5, g: .15, fade: .8, hl: .5 }], ...[0, 1, 2, 3, 4, 5].map(i => [11.15 + i * .1, 'tick', { i, g: .06 }])] };
