// The knocks are the cuts: the same list of moments as in film.js.
const B = [0, .18, .36, .55, .75, .95, 1.16, 1.37, 1.59, 1.82, 2.07, 2.31, 2.56, 2.83, 3.15, 3.5, 3.86, 4.34, 4.68, 4.95, 5.23, 5.53, 5.98, 6.34, 6.76, 7.18, 7.58, 7.98];
export default { style: 'molten-light', bpm: 100, seed: 2, parts: [[0, 'still'], [7.98, 'home']],
  cues: [...B.map((t, i) => i === 27 ? [t, 'name'] : i > 9 && i < 14 ? [t, 'word', { i: i - 10 }] : i > 17 && i < 21 ? [t, 'line', { i: i - 18, g: .44 }] : [t, 'world', { i, g: i < 10 ? .36 + i * .012 : .5 }]),
    [2.07, 'rise', { d: 1.05 }], [3.15, 'flow', { d: .35 }], [3.98, 'type', { d: .3, n: 14 }], [4.34, 'flow', { d: .35, side: -.4 }], [5.53, 'write', { d: .45 }], [7.58, 'dim'], [8.46, 'type', { d: .26, n: 4, g: .09 }], [8.94, 'type', { d: .4, n: 9, g: .03 }]] };
