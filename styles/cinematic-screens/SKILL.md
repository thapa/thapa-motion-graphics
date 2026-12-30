---
name: cinematic-screens
description: 3D style of thapa-motion-graphics. A product filmed like a feature film, with deep dark places, one hot light, glossy screens floating in the black and a camera with real focus. Short lines whose last word burns. Read only after the main menu, when this style was picked.
---

# Cinematic screens

**Feeling:** the trailer for a product. Dark, confident, expensive.
**The eye follows** the hot light: on the burning word, along a screen's edge, then on the one button that matters.

## Look

- Near-black everywhere. **One hot colour** (orange by default) for the light, the edge of a screen, the emphasised word and the main button. Green for good news, pink for bad news, only inside the product.
- A deep place opens and closes the film: `aisle`, an endless corridor of machines. It starts cold and blue, and turns warm when the product arrives.
- Screens are dark glass cards with a glowing edge on one side, always slightly turned, never flat to the camera.
- Real focus: one thing is sharp, the rest is soft. Bloom on the lights, a little colour split only during a cut.

## Lettering

One regular-weight grotesque, white, with the last word burning from pale to deep orange: `Get one *answer*`. Letters arrive scattered and out of focus and lock into place (`title`). In product scenes the line sits low, at the side, with `hush` behind it. Four words or fewer once the product is on screen.

## Movement

- The camera never stops: slow pushes, small arcs, a roll of two or three degrees. No fast spins.
- Screens drift apart in depth, so they slide past each other as the camera moves.
- Inside the product something is always happening: bars grow, a message arrives, a pointer presses, a number counts.
- Focus moves from one thing to the next to say "now look here".

## In and out

Every scene has both, and the next one is arriving while the last one leaves.

- **In:** the light comes on, focus arrives, a screen slides in from the depth.
- **Out:** focus falls away, the light goes off from near to far, the camera moves past and leaves it behind. Lines fade letter by letter.
- **Across:** the camera move. It starts in one place and ends in the next, so the dip to black falls in the middle of a move and never between two standing pictures.

## Scene changes

Light changes the scene: the aisle switches on from far to near, a screen's glow fills the frame, focus falls away and the next thing sharpens. Quick dip to black between places.

## Rhythm and ending

2 to 3 s for a thought, 22 to 32 s in all, with 16 to 24 new pictures in ten seconds. The opening is the quickest part, two or three a second: glimpses, light, a detail. After that each place is seen in two or three shots (wide, close, over the edge) before the film moves on. One long hold is allowed, for the line that matters most. Statement, question, answer, product in three steps (each a short line of the same shape), the place again but warm, then the last page, which stays in the place and does not go to an empty black. Hold 2 s.

**The last page asks something** (see "The last page" in the main skill). For example, something in the place is still dark or empty and could be theirs, and the light finds it: an empty name plate, a free berth, one machine without a label. The question burns beside it, then the name, what the person does, and one address. Find a new one for every film.

**Sound:** a trailer that keeps its voice down, at 70 to 76 bpm. A low pulse opens slowly, brass swells into every change, and a heartbeat starts when the product appears. Each scene brings its own chord, and `full` scenes get a little brighter one after another. Touches: `place` when a place opens, `breath` ending exactly on a cut, `cut`, `lamps` for lights coming on row by row, `gather` for letters locking into place, `notice` for the phone, `card` for a screen sliding in, `bars`, `gauge`, `line`, `type`, `tick` for small interface moves, `press` for the button, one `bell` for the good result, `drift` for the camera. For places and doors: `strike` (a far tower bell, once for every hour of the time in the words), `switch` with `on: 1` or `0` for one lamp, `flicker` for a lamp that needs a few tries, `chime` for a doorbell. The pulse stops (`rest`) for the last line, and the chord opens to major on the name.

## Parts

`load()` then `setup(S)`. `stage(k, t, { show, at, look, roll, fov, focus, aperture, bloom, split, vig, back, dim, sweep, fog })` takes one picture: `focus` is the distance that is sharp, `aperture` how soft the rest gets.
`panel(w, h, px)` makes a screen: `.paint(q => ...)` draws on it, `.set({ rim, from, alpha, radius, edge, hot })` lights it, `.mesh` is placed like any 3D object. `phone()` is a phone with such a screen. `aisle().set(t, { warm, power })` is the corridor. `add(...)` puts things in the scene.
`ui` draws product parts: `ground`, `card`, `glass`, `tag`, `button`, `face`, `tie`, `gauge`, `heat`, `pointer`, `line`. Then `title`, `hush`, `word`, `mono`, `wide`, and `THREE`.

## Make it a new film

- **Use the real product.** Ask for screenshots, or rebuild its screens from its true wording and say it is a rebuild. Never invent features or figures. Sample data must look like sample data.
- Build a new place that belongs to the subject: a parcel depot, a greenhouse at night, a harbour, a library, a station platform. Repeating parts running into the dark is what makes it deep.
- Brand colour: `load({ hot, pale, deep })`, one colour in three strengths. The aisle and the edges follow.
- Do not reuse the sample's aisle, its dashboard layout or its three-step lines.

## Faults already met

- **Learn speed, ins and outs from `example/film.js`, and the parts from `sample/film.js`.** In the example the line waits low in the middle through three glimpses in a second and a half, a falling shutter and three views of one shop; the light under the shutter turns warm and brings in the second line. The sample is older and too slow, and some of its scenes have no in or out.
- A cut counts as one new picture, a camera move of half a second as two or three. A strong blur or a short light ramp right after a cut adds one more. If a film is too fast, take those out first.
- `focus` and `aperture` blur only `panel`s. To put a whole place out of focus, draw the stage into `layer(S)` and blur that, as the example does after each cut.
- `hot` stronger than 1 turns flat yellow. Use a darker orange for the lamp and a separate white bulb.
- `stage` paints its own black: two stages at once need a layer. A panel seen from behind shows its picture mirrored. If things behind a panel shine through as dark blocks, set `mesh.renderOrder = 2`.
- **Dark pictures look alike.** Another camera position is not enough at night: seven views of one dark building counted as one picture. Give each its own light: a bright window filling the frame, a lit sign, a black shape against a moonlit sky, the hot light along a wall.
- **Bright stripes flicker.** A camera that runs past a row of lit signs, windows or shelves in under a second makes every spot of the picture flash, and the board refuses it. Start close on one of them and draw back.
- **The words wait for the camera.** When the last picture is one long pull back, the thing it shows still crosses the place where the words will stand. Start the line when that place is free, about a second in, or the two lie on top of each other.
- **Vertical camera moves count double.** A bright thing that already fills a narrow picture changes all of it with every step back. Start further away, far enough that its name can be read whole, and make the way shorter than in the wide version.
- **Bright pages burn out.** Paint a soft grey over white websites (multiply, about 70%), and lay the words on a dark band over the whole width: a round dark patch shows as a smudge on white.
- **In vertical, fill the space under the words**: a glass table with the screen mirrored in it, and a few things of that shop standing close to the camera. A phone must stand on the table, not sink through it.
- **Do not open on black.** Start the first line at a negative time (`start: -.55`) and give the place a little light from frame 0, because the first frame is also the cover. The last scene needs its glow in the first frames too.
- Everything looks soft when `aperture` is high and several screens stand at different depths. The sample uses .1 for wide views and .9 to 1.8 for close ones. Lower it before moving things.
- Labels under 26 drawing pixels cannot be read on a phone. In the vertical film bring one card close, do not shrink the whole dashboard.
- A line over a busy screen needs `hush`, or an empty corner.
- Too much yellow in the hot light looks cheap. Keep it orange to red, or the brand's own colour.
