// 140 beats a minute, felt at half speed: a bar is four beats and the deep hit falls on the first. The numbers are the same beats as in film.js, so a sound sits exactly on the movement it belongs to.
const b = n => n * 60 / 140, len = (a, c) => (c - a) * 60 / 140, seq = (L, f) => L.map(f);
export default { style: 'neon-edge', bpm: 140, seed: 4,
  parts: [[0, 'thin'], [b(8), 'thin'], [b(16), 'hush'], [b(20), 'build'], [b(23.5), 'hush'], [b(24), 'full'], [b(40), 'rest'], [b(44), 'full'], [b(52), 'full'], [b(56), 'rest'], [b(63.5), 'hush'], [b(64), 'home']],
  cues: [
    // the clock turns, the wave takes it, the line is written behind it
    [0, 'scene', { g: .5 }], [b(.7), 'come', { d: len(.7, 1.5), g: .07 }], [b(1.4), 'hop', { i: 0, g: .14 }], [b(2.5), 'dots', { d: len(2.5, 6.6), n: 130, g: .07 }], [b(5.5), 'blur', { d: len(5.5, 7.4), g: .07 }], [b(9.4), 'go', { d: len(9.4, 10.6) }],
    // the choices: in, three glides, closer, through
    [b(10.3), 'come', { d: len(10.3, 12), g: .09, side: .8 }], [b(9.8), 'run', { d: len(9.8, 12), g: .05, from: -.3, to: .3 }], ...seq([12, 13.4, 14.8], (q, i) => [b(q + .15), 'run', { d: .5, g: .045, from: .5, to: -.5, up: i * 2 }]), ...seq([12.6, 14, 15.45], (q, i) => [b(q), 'hop', { i: i + 1, g: .15 }]), [b(16.2), 'grow', { d: len(16.2, 17.7), g: .26 }], [b(17.4), 'go', { d: .6, g: .09 }],
    // the spark falls in and lights the sign
    [b(18), 'come', { d: len(18, 19.7), g: .07, side: .7 }], [b(18.2), 'blur', { d: .5, g: .05 }], [b(20), 'ignite', { d: 1.1, g: .17 }], [b(20.3), 'blur', { d: .6, g: .06 }],
    // the first screen comes up with the first deep hit, the card lifts, grows and is the second screen
    [b(23), 'come', { d: len(23, 24.6), g: .16, side: -.3 }], [b(24), 'scene', { g: .34 }], [b(23.6), 'run', { d: 1.2, g: .05, from: -.9, to: .4 }], [b(25.8), 'blur', { g: .05 }], [b(26.9), 'lift', { d: len(26.9, 28.6), g: .1 }], [b(27), 'run', { d: 1.3, g: .045, from: .4, to: -.5, up: 7 }], [b(30.3), 'go', { d: .5, g: .05, side: -.4 }], [b(30.6), 'grow', { d: len(30.6, 31.9), g: .16 }],
    [b(32), 'bars', { n: 26, d: len(32, 33.4), g: .045 }], [b(33.4), 'press', { g: .2 }], [b(33.5), 'bars', { n: 26, d: len(33.5, 36), fall: 1, g: .045 }], [b(32.9), 'blur', { g: .05 }], [b(36), 'good', { g: .055 }], [b(38.1), 'go', { d: .5, g: .05 }], [b(39.1), 'go', { d: len(39.1, 41), g: .14, side: -.9 }],
    // the key slides in from there
    [b(39.4), 'come', { d: len(39.4, 40.6), g: .1, side: .9 }], [b(41.3), 'hop', { i: 1, g: .12 }], [b(41.5), 'blur', { g: .05 }], [b(42.7), 'hop', { i: 3, g: .12 }], [b(43.6), 'press', { g: .26 }], [b(44.3), 'go', { d: .5, g: .06 }], [b(45), 'come', { d: len(45, 46.4), g: .09, side: .4 }], [b(45.1), 'run', { d: .9, g: .045 }],
    ...seq([47.9, 49.1], (q, i) => [b(q), 'hop', { i: 2 + i * 2, g: .15 }]), ...seq([47.5, 48.7], q => [b(q), 'drag', { d: .4, g: .05 }]), [b(51.3), 'go', { d: len(51.3, 53), g: .13, side: -.9 }],
    // the corner, one minute past, the whole picture
    [b(51.6), 'come', { d: len(51.6, 52.8), g: .11, side: .9 }], [b(51.8), 'run', { d: 1.6, g: .055, from: .8, to: -.2 }], [b(54.6), 'hop', { i: 0, g: .13 }], [b(54.9), 'good', { g: .055 }], [b(57.2), 'go', { d: .5, g: .06 }], [b(57.4), 'grow', { d: len(57.4, 58.7), g: .15 }], [b(58), 'run', { d: 1.8, g: .05, from: -.8, to: .8 }], [b(58.4), 'blur', { d: .9, g: .07 }],
    // the light closes round the button
    [b(62.7), 'go', { d: .6, g: .07 }], [b(63), 'come', { d: len(63, 64.4), g: .12, side: 0 }], [b(64), 'ignite', { d: 1.1, g: .15 }], [b(64), 'scene', { g: .4 }], [b(65.5), 'blur', { d: .5, g: .05 }], [b(66), 'run', { d: 1.5, g: .04, from: -.4, to: .4, up: 12, bright: .7 }]] };
