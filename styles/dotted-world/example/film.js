// Example for Dotted world, seven seconds. The words are calm and stand in one place; the light and the camera behind them never rest.
import * as D from '/styles/dotted-world/style.js';
const { G, E, p, lerp, clamp, hash, PI, box, cyl, solid, stone, group } = D;
const HOME = [0, .32, .02], GROUND = -3.2, FLOOR = .56, OVER = 2.85, END = 6.4; // the window the lamp becomes, the street, the height of a floor; when the hand-over and the way out begin
const glowing = () => new G.MeshBasicMaterial({ color: 0xffffff });

// ---- a lantern in parts. The glowing box in the middle has the shape of a window, because it becomes one
function lantern() {
  const M = stone(), lamp = solid(new G.BoxGeometry(.8, 1.2, .8), glowing()); lamp.castShadow = false;
  const roof = group(
    solid(box(2.3, .24, 2.3), M, [0, 1.16, 0]), solid(cyl(.42, 1.45, .85, 4), M, [0, 1.7, 0], [0, PI / 4, 0]), solid(cyl(.5, .5, .2, 40), M, [0, 2.2, 0]),
    solid(cyl(.3, .3, .3, 40), M, [0, 2.42, 0]), solid(new G.TorusGeometry(.46, .1, 16, 48), M, [0, 2.95, 0]));
  const foot = group(solid(cyl(.62, .62, .2, 40), M, [0, -.82, 0]), solid(box(2.3, .26, 2.3), M, [0, -1.05, 0]), solid(box(1.7, .26, 1.7), M, [0, -1.3, 0]));
  const posts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, z]) => Object.assign(solid(box(.2, 2.1, .2, .04), M), { corner: [x, z] })), shell = group(roof, foot, ...posts);
  return { all: group(lamp, shell), shell, lamp, pose(apart, spin) { // apart: 0 whole, 1 hanging in the air in pieces, 4 gone
    shell.rotation.y = spin; roof.position.y = apart * .62; roof.rotation.y = apart * .6; foot.position.y = -apart * .5; foot.rotation.y = -apart * .5;
    posts.forEach(o => { const d = .95 + apart * .5; o.position.set(o.corner[0] * d, .05, o.corner[1] * d); });
  } };
}

// ---- a city: four rows of towers, each with its own width, height and roof. Every window can be lit alone
function tower(i, j) {
  const n = i * 7 + j * 31 + 40, first = !i && !j, M = stone(.45), g = new G.Group(), w = first ? 1.5 : 1.15 + .4 * hash(n),
    h = first ? 5.4 : j < 0 ? 1.2 + .9 * hash(n + 1) : 1.9 + j * 1.2 + 2.1 * hash(n + 1), top = GROUND + h;
  const put = (geo, y, r = 0) => g.add(solid(geo, M, [0, y, -.67], [0, r, 0])), roof = first ? 3 : Math.floor(hash(n + 2) * 4);
  put(box(w, h, 1.3, .03), GROUND + h / 2); put(box(w * .72, .5, .95, .03), top + .25);
  if (roof === 0) put(cyl(.02, w * .5, .8, 4), top + .9, PI / 4);
  if (roof === 1) put(cyl(.3, .3, .6, 32), top + .8); if (roof === 2) put(new G.SphereGeometry(w * .34, 32, 20), top + .5);
  if (roof === 3) { put(box(w * .42, .5, .6, .03), top + .7); put(cyl(.03, .05, 1.1, 12), top + 1.4); }
  // a floor has three windows in front, or two wide ones, and two on each side: x, y, z, turned, width
  const wide = !first && hash(n + 5) < .4, floors = []; for (let y = HOME[1] + Math.floor((top - .3 - HOME[1]) / FLOOR) * FLOOR; y > GROUND + .25; y -= FLOOR) floors.push(y);
  const wins = floors.flatMap(y => [...(wide ? [-.25, .25] : [-.31, 0, .31]).map(c => [c * w, y, 0, 0, wide ? 1.7 : 1]), ...[-1, 1].flatMap(s => [-.35, -.95].map(z => [s * w / 2, y, z, PI / 2, 1]))]);
  const m = new G.InstancedMesh(new G.BoxGeometry(.24, .36, .05), glowing(), wins.length), o = new G.Object3D(); m.frustumCulled = false; g.add(m);
  wins.forEach(([x, y, z, r, s], a) => { o.position.set(x, y, z); o.rotation.y = r; o.scale.x = s; o.updateMatrix(); m.setMatrixAt(a, o.matrix); m.setColorAt(a, new G.Color(0)); });
  g.position.set(i * 1.8 + (j % 2 ? .9 : 0) + (first ? 0 : hash(n + 3) * .3 - .15), 0, -j * 2.1); return { g, m, wins, n, far: Math.hypot(g.position.x, g.position.z) };
}
function city() {
  const towers = [-1, 0, 1, 2].flatMap(j => [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => tower(i, j))), c = new G.Color();
  // u = seconds since the city began: towers rise and windows light up from the middle outwards. lit = how many are on, 0 to 1; those near the limit blink slowly
  return { all: group(...towers.map(q => q.g)), pose(u, lit, t) { for (const { g, m, wins, n, far } of towers) {
    g.position.y = -7 * (1 - p(u, far * .015, .4 + far * .03, E.out4));
    wins.forEach(([, y], a) => {
      const wait = .12 + far * .035 + Math.abs(y - HOME[1]) * .05 + hash(n * 9 + a) * .12,
        on = clamp((lit + .06 * Math.sin(t * 3 + a * 2.4) - hash(n * 5 + a * 3)) * 12);
      m.setColorAt(a, c.setScalar(p(u, wait, wait + .1) * on * (.75 + .25 * hash(a + n))));
    });
    m.instanceColor.needsUpdate = true;
  } } };
}

// ---- what changes behind the words, one row for each look. t = when it starts, d = how long the move to it takes: 0 is a quiet cut to another side of the same thing.
// at, look = camera; sun, lum = where the light stands and how strong; spin, apart = the lantern; lit = windows on.
// The slow turn round the object (in draw) never stops, so a cut lands on a picture that already moves
const LOOKS = [
  { at: [0, 0, 2.62], look: [0, 0, 0], sun: [-6, 3, 3], lum: 0, spin: 0, apart: 0, lit: .5, turn: 0 }, // only the lamp
  { t: 0, d: .34, at: [1.2, -.5, 6.6], look: [0, .62, 0], sun: [-6, 3, 3], lum: 3.4, spin: .5 }, // the lantern round it
  { t: .98, d: 0, at: [-1.6, -2, 4.6], look: [0, .95, 0], sun: [7, 2, 3], lum: 3.6, spin: .4 }, // close, from below, light from the other side
  { t: 1.8, d: .38, at: [-.6, 1.9, 8.4], look: [0, .45, 0], lum: 3.4, spin: 1.35, apart: 1 }, // it comes apart
  { t: OVER, d: .4, at: [-.8, .5, 10.5], look: [0, .3, 0], sun: [8, 4, 1], lum: 2.6, spin: 1.8, apart: 4, turn: -.2 }, // the city stands where the lantern was
  { t: 4.15, d: 0, at: [-3, 6, 8.6], look: [0, -.3, -1.4], sun: [-8, 4, 1.5], lum: 3.2, lit: .8 }, // from above, more windows
  { t: 5, d: 0, at: [2.4, -2, 6.2], look: [0, .9, -.6], sun: [8, 3, 2.5], lit: .9, turn: -.3 }, // from the street
  { t: 5.55, d: .4, at: [2.3, -1.9, 6], sun: [-3, 6, 1], lum: 3.6 }, // the light climbs over to the other side
  { t: END, d: .44, at: [HOME[0], HOME[1], .81], look: HOME, lum: 0, lit: -.1, turn: -.315 }, // every window goes out but one: the lamp again
];
const between = (A, B, x) => Array.isArray(A) ? A.map((v, i) => lerp(v, B[i], x)) : lerp(A, B, x);
const look = t => LOOKS.slice(1).reduce((q, { t: from, d, ...to }) => {
  const x = d ? p(t, from, from + d, E.io3) : +(t >= from - 1e-6);
  return x ? { ...q, ...Object.fromEntries(Object.entries(to).map(([n, v]) => [n, between(q[n], v, x)])) } : q;
}, LOOKS[0]);

let lamp, town, glow;
export default { title: 'Small lights', dur: 7, fps: 60, shutter: .45,
  async setup(S) { await D.load(); D.setup(S); lamp = lantern(); town = city(); glow = new G.PointLight('#fff', 3, 9, 1.6); D.add(lamp.all, town.all, glow); },
  draw(k, t, S) {
    const { W, H, tall } = S, cx = W / 2, cy = H * (tall ? .46 : .5), q = look(t);
    const start = p(t, 0, .34, E.io3), over = p(t, OVER, OVER + .4, E.io3), end = p(t, END, END + .44, E.io3);
    // carried across: the lamp. Its lantern opens and leaves, it shrinks into its place and is the first window of the city
    const home = HOME.map(v => v * over); lamp.pose(q.apart, q.spin); lamp.shell.visible = over < 1;
    lamp.all.position.set(...home); lamp.all.scale.setScalar(lerp(1, .3, over)); lamp.lamp.rotation.y = q.spin * (1 - over); lamp.lamp.scale.z = lerp(1, .2, over);
    glow.position.set(home[0], home[1], .7 * over); glow.intensity = lerp(3, 1.2, over) * start * (1 - end); town.pose(t - OVER, q.lit, t);
    // the camera stands further back on a tall picture, and walks slowly round the object all the time
    const back = tall ? lerp(1.42, lerp(1.25, 1.42, over), start) : 1;
    const [x, y, z] = q.at.map((v, i) => (v - q.look[i]) * back), a = q.turn + t * .045, at = [q.look[0] + x * Math.cos(a) + z * Math.sin(a), q.look[1] + y, q.look[2] + z * Math.cos(a) - x * Math.sin(a)];
    // the edge of light sinks below, comes back above with the city, and sinks again before the clip starts over
    const level = lerp(.15, 1, start) * (1 - .68 * p(t, OVER, OVER + .2, E.io2) + .68 * p(t, OVER + .2, OVER + .4, E.io2))
      * lerp(1, .15, p(t, END, END + .3, E.io2));
    const top = t > OVER + .2 && t < END + .4 ? 1 : 0;
    const words = Math.max(p(t, .05, .3) - p(t, OVER + .1, OVER + .3), p(t, 3.2, 3.5) - p(t, END + .05, END + .25)), quiet = [cx, cy + (tall ? 60 : 0), (tall ? 440 : 760) * words, (tall ? 280 : 150) * words];
    D.world(k, t, { light: { level, top, planes: 1 - over, fan: over }, show: [lamp.all, ...(t > OVER ? [town.all] : [])], camera: { at, look: q.look }, sun: q.sun, lum: q.lum, amb: .06, pools: .4, quiet });
    // what waits: one line in one place, typed, read, eaten, and the next one in the same place
    const size = tall ? 262 : 226, line = { x: cx, y: cy + size * (tall ? .05 : .3), size, align: 'center', lh: 1.05, outCps: 40 };
    D.type(k, t, tall ? 'Small\nlights' : 'Small lights', { ...line, start: .1, cps: 20, out: OVER });
    D.type(k, t, tall ? 'make a\n*city.*' : 'make a *city.*', { ...line, start: 3.2, cps: 18, tone: 2, out: END - .05 });
  } };
