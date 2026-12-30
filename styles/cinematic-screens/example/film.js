// Example for Cinematic screens, six and a half seconds. A small shop at night: the line waits, low and in the middle,
// while the camera and the light change behind it. Shop and screen are invented.
import { layer, hex } from '/core/kit.js';
import * as M from '/styles/cinematic-screens/style.js';
const { C, E, p, lerp, clamp, hash, mixc, rgba, ui, rr, circle, PI, THREE: T } = M;

const COLD = '#cfe2f5', HERO = [0, 2.5, -8.45], HALF = 1.85, STEP = 1.2; // HERO = the lamp that stays on. Half the width of the shop, the length of a shelf
const OVER = 2.55, DUR = 6.5; // when the hand-over begins, and the end

const tone = (c, v = 1) => new T.Color(...hex(c).map(n => n / 255 * v)); // a colour at a strength
const metal = (c, roughness, metalness, more) => new T.MeshStandardMaterial({ color: tone(c), roughness, metalness, ...more });
const glowing = () => new T.MeshBasicMaterial({ color: 0 });
const block = (w, h, d, m, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; };
const turned = pts => new T.LatheGeometry(pts.map(q => new T.Vector2(...q)), 28);

// ---- the place: shelves run into the dark on both sides, lamps hang down the middle, a counter waits at the end
function shop() {
  const bottle = [[0, 0], [.06, 0], [.06, .2], [.024, .27], [.022, .34], [0, .34]];
  const jar = [[0, 0], [.08, 0], [.085, .02], [.085, .14], [.066, .16], [.074, .165], [.074, .2], [0, .2]];
  const kinds = { // one instanced mesh for each kind of thing, so a thousand things cost seven
    board: [new T.BoxGeometry(STEP, .03, .42), metal('#2b2e33', .35, .7)],
    post: [new T.BoxGeometry(.04, 3, .44), metal('#33373d', .5, .6)],
    tag: [new T.BoxGeometry(.1, .045, .006), metal('#c9ccd2', .6, 0)],
    bottle: [turned(bottle), metal('#ffffff', .22, .45)],
    jar: [turned(jar), metal('#ffffff', .28, .4)],
    tin: [new T.CylinderGeometry(.062, .062, .16, 24).translate(0, .08, 0), metal('#ffffff', .3, .75)],
    carton: [new T.BoxGeometry(.13, .24, .1).translate(0, .12, 0), metal('#ffffff', .7, .05)],
  };
  const list = Object.fromEntries(Object.keys(kinds).map(n => [n, []]));
  const bay = (x, z, turn, n) => {
    const base = new T.Matrix4().makeRotationY(turn).setPosition(x, 0, z);
    const put = (kind, lx, y, lz, shade = 1) => list[kind].push([base.clone().multiply(new T.Matrix4().makeTranslation(lx, y, lz)), shade]);
    put('post', -STEP / 2, 1.5, 0);
    for (let l = 0; l < 6; l++) {
      const y = .25 + l * .48; put('board', 0, y, 0);
      for (let q = 0; q < 6; q++) { // things stand in threes of one kind and one shade
        const id = n * 71 + l * 13 + q, three = Math.floor(q / 3), kind = ['bottle', 'jar', 'tin', 'carton', 'bottle'][Math.floor(hash(n * 7 + l * 3 + three) * 5)];
        if (hash(id + .5) < .06) continue; // a gap here and there
        put(kind, -.49 + q * .195, y + .015, .07 + hash(id) * .05, .12 + .75 * hash(n * 5 + l * 9 + three * 3) ** 2);
        if (q % 2) put('tag', -.4 + q * .19, y, .214);
      }
    }
  };
  for (let i = 0; i < 9; i++) { bay(-HALF - .2, -i * STEP - .6, PI / 2, i); bay(HALF + .2, -i * STEP - .6, -PI / 2, i + 20); }
  for (let i = -2; i <= 2; i++) bay(i * STEP, -10.6, 0, i + 50);

  const solid = new T.Group(), below = new T.Group(), wood = metal('#191a1d', .5, .4);
  const twin = (g, m, items, group) => { // an instanced mesh with its places and shades
    const o = new T.InstancedMesh(g, m, items.length); o.frustumCulled = false; group.add(o);
    items.forEach(([mat, s], i) => { o.setMatrixAt(i, mat); o.setColorAt(i, new T.Color(s, s, s * 1.04)); });
  };
  for (const group of [solid, below]) { // the floor is black glass: the same room upside down, seen through it
    for (const n in kinds) twin(...kinds[n], list[n], group);
    group.add(block(2.3, .95, .7, wood, 0, .475, -8.95), block(2.45, .05, .82, metal('#3b3f45', .25, .8), 0, .97, -8.95)); // the counter
    group.add(block(.5, .03, .18, wood, 0, 1.01, -9.1), block(.08, .3, .05, wood, 0, 1.12, -9.1)); // the foot of the screen
  }
  below.scale.y = -1;
  const floor = new T.Mesh(new T.PlaneGeometry(8, 13), metal('#0c0c0e', .4, .6, { transparent: true, opacity: .8 }));
  floor.rotation.x = -PI / 2; floor.position.set(0, .002, -6);
  const all = new T.Group(); all.add(solid, below, floor, block(8, .1, 13, wood, 0, 3.4, -6));
  for (let i = 0; i < 9; i++) all.add(block(4.4, .1, .1, wood, 0, 3.28, -i * STEP - .1));

  // lamps: a dark dome, a glowing mouth, a white-hot bulb. The last one is HERO
  const dome = turned([[.03, .3], [.07, .28], [.09, .2], [.3, .06], [.34, 0], [.33, 0], [.28, .055], [.05, .19]]);
  const lamps = [-.9, -2.8, -4.7, -6.6, HERO[2]].map(z => {
    const g = new T.Group(), glow = glowing(), core = glowing(), light = new T.PointLight('#fff', 0, 14, 1.3);
    const mouth = new T.Mesh(new T.CircleGeometry(.27, 40), glow); mouth.rotation.x = PI / 2; mouth.position.y = .05; light.position.y = -.5;
    g.add(new T.Mesh(dome, metal('#101114', .5, .5, { side: T.DoubleSide })), mouth, new T.Mesh(new T.SphereGeometry(.1, 24, 16), core));
    g.add(block(.012, .9, .012, wood, 0, .72, 0), light); g.position.set(0, HERO[1], z); all.add(g);
    return { glow, core, light };
  });
  return { all, set(f) { lamps.forEach((l, i) => { // f(n) = [colour, how bright it looks, how much it lights]
    const [c, v, power] = f(i), deep = c === C.hot ? mixc(C.hot, C.deep, .5) : c;
    l.glow.color.copy(tone(deep, v * .8)); l.core.color.copy(tone(mixc(c, '#fff4e6', .75), v * 1.6)); l.light.color.copy(tone(deep)); l.light.intensity = v * power;
  }); } };
}

// ---- the front of the shop from the street, with a shutter of slats. Light behind it shows through every gap
function front() {
  const all = new T.Group(), shutter = new T.Group(), wall = metal('#24262a', .8, .1), o = new T.Object3D();
  const slats = new T.InstancedMesh(new T.BoxGeometry(3.7, .098, .02), metal('#7d838c', .6, .35), 30); slats.frustumCulled = false;
  for (let i = 0; i < 30; i++) { o.position.set(0, .06 + i * .108, 0); o.rotation.x = -.22; o.updateMatrix(); slats.setMatrixAt(i, o.matrix); }
  shutter.add(slats, block(3.7, .09, .06, metal('#9aa0a8', .3, .8), 0, 0, .01)); shutter.position.z = .55;
  const behind = new T.Mesh(new T.PlaneGeometry(3.7, 3.1).translate(0, 1.55, 0), glowing()), strip = block(3.7, .05, .02, glowing(), 0, 0, .6); behind.position.z = .5;
  const moon = new T.DirectionalLight(tone(C.cold), 1), street = new T.Mesh(new T.PlaneGeometry(14, 7), metal('#1b1d20', .62, .5));
  moon.position.set(-4, 5, 6); street.rotation.x = -PI / 2; street.position.set(0, 0, 4);
  all.add(shutter, behind, strip, moon, street, block(4, 6, .4, wall, -3.8, 3, .75), block(4, 6, .4, wall, 3.8, 3, .75), block(3.7, 3.4, .4, wall, 0, 4.8, .75));
  return { all, set({ down, up, c, v }) { // the shutter comes down, light climbs behind it, the strip under it
    shutter.position.y = lerp(3.05, .05, down); behind.scale.y = Math.max(.001, up); behind.material.color.copy(tone(c, 1.05 * up)); strip.material.color.copy(tone(c, v));
  } };
}

// ---- the screen on the counter: a small shop of its own that never closes
const thing = (q, kind, x, y, s, c) => { // a bottle, a jar, a carton
  const part = (px, py, w, h, r) => { rr(q, x + s * px, y + s * py, s * w, s * h, s * r); q.fill(); }; q.fillStyle = c;
  if (kind === 0) { part(-.2, -.5, .4, .9, .1); part(-.07, -.85, .14, .4, .04); }
  else if (kind === 1) { part(-.32, -.25, .64, .65, .12); part(-.27, -.42, .54, .13, .04); }
  else part(-.28, -.5, .56, .9, .03);
};
function screenPicture(q, t) {
  const bar = (x, y, w, h, a) => { rr(q, x, y, w, h, h / 2); q.fillStyle = `rgba(255,255,255,${a})`; q.fill(); };
  ui.glass(q, 0, 0, 1440, 920, { r: 0, warm: 1.2 }); circle(q, 92, 88, 26); q.fillStyle = C.hot; q.fill(); ui.tag(q, 'open', 1220, 104, 46, C.hot);
  bar(150, 76, 130, 22, .16); bar(330, 76, 90, 22, .16); bar(460, 76, 110, 22, .16);
  for (let i = 0; i < 8; i++) { // one after the other the things are bought: the card lights up and is ticked
    const x = 64 + i % 4 * 334, y = 164 + Math.floor(i / 4) * 356, turn = [5, 2, 0, 7, 3, 6].indexOf(i), since = turn < 0 ? -1 : t - 3.2 - (turn + 1) * .55;
    const on = since >= 0, just = on ? 1 - clamp(since / .6) : 0;
    ui.card(q, x, y, 310, 330, { r: 26, fill: rgba(mixc('#1d1d21', C.hot, .1 * on + .16 * just), 1), line: on ? rgba(C.hot, .9) : 'rgba(255,255,255,.1)', lw: on ? 5 : 2 });
    thing(q, i % 3, x + 155, y + 150, 170, on ? C.pale : '#6d6f76'); bar(x + 30, y + 272, 130, 20, .22);
    if (!on) continue;
    q.strokeStyle = C.hot; q.lineWidth = 10; q.lineCap = q.lineJoin = 'round';
    q.beginPath(); q.moveTo(x + 236, y + 280); q.lineTo(x + 252, y + 296); q.lineTo(x + 280, y + 264); q.stroke();
  }
}

// ---- the shots. t = when it starts. at and look go from the first to the second value while it lasts, so every picture
// is already moving when it appears, always inwards. back = how much further away in the tall shape
const LAMP = { at: [.35, 1.62, -7.5], look: [0, 2.42, -8.5] }, SHOTS = [
  { t: 0, at: [LAMP.at, [.45, 1.61, -7.48]], look: [LAMP.look, LAMP.look], fov: 44, roll: .1 }, // a light
  { t: .4, at: [[-.8, 1.5, -2.0], [-.82, 1.495, -2.02]], look: [[-2.05, 1.39, -2.75], [-2.05, 1.39, -2.765]], fov: 32, roll: -.05 }, // a detail
  { t: .8, at: [[.3, 1.2, .3], [.24, 1.26, -.1]], look: [[0, 1.75, -8], [0, 1.75, -8]], fov: 48, roll: .05 }, // the place
  { t: 1.5, at: [[-.45, 1.0, 3.35], [-.25, 1.02, 3.08]], look: [[0, 1.02, 0], [0, 1.04, 0]], fov: 44, roll: -.03 }, // from the street
  { t: 3, at: [[-.35, 1.35, -2.2], [-.18, 1.45, -3.5]], look: [[0, 1.72, -8.9], [0, 1.74, -8.9]], fov: 40, roll: .02 }, // wide: one lamp, one screen
  { t: 3.9, at: [[-.68, 1.75, -7.2], [-.55, 1.73, -7.27]], look: [[-.02, 1.5, -8.9], [.02, 1.51, -8.9]], fov: 40, roll: .03, back: 1.25 }, // close
  { t: 4.7, at: [[-1.15, 1.62, -8.35], [-1.08, 1.64, -8.32]], look: [[.7, 1.6, -9.5], [.77, 1.64, -9.54]], fov: 46, roll: -.04 }, // over the edge
];
let room, face, screen, film;

export default { title: 'The light stays on', dur: 6.5, fps: 60, shutter: .5,
  async setup(S) {
    await M.load(); M.setup(S); film = layer(S); room = shop(); face = front(); screen = M.panel(1.44, .92, 1440).set({ radius: .04 });
    screen.mesh.position.set(0, 1.66, -8.9); screen.mesh.rotation.x = -.1; screen.mesh.renderOrder = 2; M.add(room.all, face.all, screen.mesh);
  },
  draw(k, t, S) {
    const { W, H, tall } = S, i = SHOTS.findLastIndex(s => t >= s.t - 1e-6), q = SHOTS[i], u = t - q.t; // which shot, and how long it has been on
    const x = clamp(u / ((SHOTS[i + 1]?.t ?? DUR) - q.t)), go = (a, b) => a.map((n, j) => lerp(n, b[j], x)), hot = t >= OVER;
    // way out: from over the edge the camera rises to the lamp of the very first picture, so the film goes round
    const up = i === 6 ? p(t, 6, 6.36, E.io3) : 0, lower = tall ? .25 * (i ? up : 1) : 0;
    const look = go(...q.look).map((n, j) => lerp(n, LAMP.look[j], up) - (j === 1 ? lower : 0));
    const at = go(...q.at).map((n, j) => lerp(n, LAMP.at[j], up)).map((n, j) => tall && q.back ? lerp(look[j], n, q.back) : n);

    // first thought, what changes: a light, a detail, the place, and the light leaves lamp by lamp, near to far.
    // second thought, what changes: wide, close, over the edge, with one warm lamp and one screen left
    const leaves = n => n > 1 ? 1 : 1 - p(t, 1 + n * .08, 1.08 + n * .08, E.in2), warm = i > 3 ? .75 + .25 * p(t, 3, 3.8, E.out3) : 1;
    room.set(n => i === 0 || i > 3 ? [C.hot, n < 4 ? 0 : warm, i === 4 ? 18 : 10] : [COLD, hot ? 0 : n > 2 ? 1 : i === 1 ? .75 : leaves(n), 6.5]);
    // carried across: the light under the shutter. It is cold when the shutter comes down, turns hot and climbs behind the slats
    const down = p(t, 1.55, 2.35, E.io3), climb = p(t, OVER, OVER + .34, E.io2);
    face.set({ down: down * .985, up: climb, c: hot ? C.hot : COLD, v: hot ? 2 * p(t, OVER, OVER + .2) : down });
    screen.paint(g => screenPicture(g, i ? t : t + DUR)); screen.set({ rim: i === 6 ? .9 : 1.3, from: [-.6, 1] });
    // after a cut the colours stand apart and the picture is soft for a moment, then it is sharp
    const cut = i ? 1 - p(u, 0, .14) : 0, show = i === 3 ? [face.all, room.all] : i > 3 || !i ? [room.all, screen.mesh] : [room.all];
    const lens = { fov: tall ? q.fov * 1.32 : q.fov, roll: lerp(q.roll, .1, up), split: cut * .018 + .002, focus: i === 6 ? 1.7 : null, aperture: i === 6 ? 1.1 : .3 };
    M.stage(film.clear(), t, { show, at, look, ...lens }); film.put(k, 1, cut * 3);

    // what waits: one line, low in the middle, and the next one in the same place
    const y = H * (tall ? .69 : .77), size = tall ? 164 : 148, line = { x: W / 2, y, size };
    M.hush(k, W / 2, y + (tall ? size * .35 : -size * .3), W * (tall ? .7 : .46), size * (tall ? 2 : 1.5), .75);
    M.title(k, t, tall ? 'The shop\nis *closed.*' : 'The shop is *closed.*', { ...line, start: -.2, out: OVER, spread: .3 });
    M.title(k, t, tall ? 'The light\n*stays on.*' : 'The light *stays on.*', { ...line, start: 2.86, out: 5.9, spread: .34, seed: 4 });
  } };
