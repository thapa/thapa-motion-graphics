---
name: halftone-objects
description: 3D style of thapa-motion-graphics. Real lit 3D objects printed as a dense screen of dots in black, one electric blue and milk white. They float and turn at the edges while a four-part mark in the middle fills up step by step. Bold, modern, print-like. Read only after the main menu, when this style was picked.
---

# Halftone objects

**Feeling:** a very good poster that has started to move. Bold, calm, sure of itself.
**The eye follows** the four-part mark in the middle. One part lights up with every step, so everyone knows how far we are.

## Look

- Three tones only: black, one electric blue, milk white. No greys except small labels on black.
- Objects are true 3D things with a light on them, then printed in dots: black turns to blue, blue turns to white. A bright dotted edge separates them from the ground. Wool, metal and wire must look different.
- Objects are big, and most of them are cut by the edge of the picture. They stand around the words, never under them in the middle.
- The ground changes with the step: black, blue, milk, blue, milk. A faint field of small crosses lives on black.
- Something flat and sharp beside the dots: a chat, a list, a ticket, a sheet of tiles. That contrast makes the dots look rich.

## Lettering

One tight modern grotesque in semi-bold for everything that is said, and a small monospaced face for numbers, times and labels. Sentences are two to five words. Colour of words: milk on black and blue, blue or black on milk.

## Movement

- Objects turn slowly and drift a little, each at its own speed. Balls may hop. Inside a scene nothing races; the speed is kept for the change of scene.
- Everything starts gently and settles slowly (`soft`), with motion blur (`shutter: .7`). Nothing appears in one frame, not even a number: the old one rolls out while the new one rolls in.
- The steps sit on a drum that rolls to the next word (`wheel`). The word in front is flat, the others lean back and fade.
- Letters arrive one by one, blue first and then white (`say`).
- The mark turns a quarter when a new part lights up.
- One scene is pure motion: streaks turning round the mark over the whole picture (`swirl`).
- Flat panels lean in space and slowly straighten (`lean`).

## In and out

Every scene has both, and the next one is arriving while the last one leaves. Only the very first picture has no In, because its words must be readable at once, and the last one has no Out.

- **In:** the new ground opens out of the mark as a disc with a halftone edge. The objects grow out of the mark, fly to their places and settle in about .7 s, each a little after the one before. Then the words arrive letter by letter.
- **Out:** in the last third of a second the whole scene is pulled into the mark, faster and faster, objects, words and all. Big flat things leave in a way that suits them: the ground of a planet sinks, a panel swings shut, a board of tiles shrinks and turns, a list closes like a drawer, a court flies away, strips of paper rush off up and down.
- **Across:** the mark. It never jumps, it turns through the change, and one more part of it may light up. The drum of steps comes back between the scenes, one word further each time.
- **Words never cross words.** The old line goes into the mark with its scene, and the new one starts to type only after the beat, inside the open disc. Only grounds and objects may overlap.

## Scene changes

There are no hard cuts, and the mark is where every change happens. The disc starts to open .1 s before the beat and has covered the picture about a third of a second after it.

- Play the film with `stage(k, S, t, cuts, (n, u) => ..., { x, y })`. It runs both scenes at once round a cut and draws the disc.
- In each scene make `z = life(u, len)`. `z(late)` is 0 before a thing is there, 1 when it is, and 0 again before the cut. Put objects through `pull(things, x, y, z)`, words and flat things through `about(k, x, y, z(), f)`, and give each thing a slightly later start.
- The mark never jumps. Get its place and size from `glide`, its turn from `spin`, and draw it at those numbers in every scene.
- Keep a scene at least 1.4 s long, or there is no time to read between the two movements.
- At the end the four parts open until each one is a window onto an earlier scene, then close into the mark again.

## Rhythm and ending

**The mark waits, the object does not.** About 1 s for each step on the drum, 1 to 2 s for the scenes between them, and inside each of them a new picture every .25 to .4 s: closer, turned, inside out, another ground. 25 to 39 new pictures in ten seconds, 12 to 20 s in all, at 124 bpm. It ends on black: a huge object rises like a planet with its edge lit, above it the mark, the name, and one line.

**The last page asks something** (see "The last page" in the main skill). For example, one of the parts of the mark stays dark until the question has been asked. It lights up on the beat of the name. Find a new one for every film.

**Sound:** a deep club heard through a print shop, at 120 to 126 bpm. A round drum on every beat, a low bass and an organ beside it, and paper for everything thin: hats, claps and clicks. The drum keeps one count from the first frame to the last, so every scene change goes on a whole beat, and the name goes on a beat you can divide by four. The four parts of the mark are the four notes of one chord: `part` with `i` from 0 to 3 plays each new note over the ones already there, so the fourth step makes the chord whole. Use it every time a part lights up. Round every change use three: `gather` (the scene is drawn in, it ends on the cut), `cut` on the beat (`dark: 1` when the ground turns black) and `bloom` (the next one opens). All three take the time of the cut. Other touches: `wheel` when the drum of words rolls, `notch` for each row, `turn` for a big object that turns (same length as in the picture), `rise` for the planet, `type` (same speed as `say`), `send`, `good`, `no`, `hit` and `bounce` for a ball, `tile`, `point`, `swirl` with `person` for everyone who arrives, `slip`, `open`, `tick`. Leave one beat of `hush` before the name, with only something that bounces in it. For another subject, replace `hit` and `bounce` with the sound its object makes.

## Parts

`load()`, then `setup(S)` for the 3D part.
Print: `print(k, [{ o: 'ball', x, y, s, r: [x, y, z] }], { pitch, tones, gain, light, depth })` with places in pixels. `view(k, 'court', { from, look, roll, fov, more })` for one big place with its own camera. `swirl(k, t, x, y)`. `tones` are the dark, middle and light colour, so on blue the dark one is nearly black and the middle one is the ground.
Things in `THING`: `ball`, `planet` (the ball from very near), `racket`, `cup`, `court`.
Building new things: `mesh`, `group`, `tube`, `THREE`, and `skin({ base, fuzz, freq, metal, gloss, rim, amb })`.
Mark: `mark(k, x, y, size, { on, c, off, r })`, `leaf` for the windows.
In and out: `stage`, `life`, `pull`, `about`, `glide`, `spin`, `soft`.
Words: `say`, `text`, `mono`, `wheel`, `width`.
Flat things: `lean`, `slip`, `dash`, `code`, `sign`, `field`, `horizon`, `glow`, `fill`.

## Make it a new film

- **Build two or three new things** that belong to the topic and add them to `THING`: a loaf and a whisk, a camera, a running shoe, a plant. Simple solid shapes with one clear detail work best. About 2 units wide.
- **The mark has four parts because the film has four steps.** With three steps, draw a mark with three. If the person has a logo that splits into parts, use that.
- The brand colour goes to `blue`. It must be strong and not too light, or white dots will not show on it.
- Choose the flat things from the topic: a menu, a boarding pass, a playlist, a shift plan.
- Do not reuse the sample's tennis things, its club, its hours or its match slips.

## Faults already met

- Words over a lit object cannot be read. Turn the light behind the object, or put the object further out.
- An object that is all middle tone disappears on a blue ground. Turn up `rim`, or use darker `tones`.
- Dots under 6 px turn into grey mush in a compressed video. Over 9 px small objects lose their shape.
- White paper with stripes that all rushes in over the same spot flashes. Bring each strip in from its own side.
- The turned drum words are only decoration. The word in front must be enough.
- In vertical, use a second object low in the picture, or the lower half is empty.
- A thing that is already in its place on the first frame of a scene, or still there on the last, makes the film look unfinished. Look at frames .1 s before and after every cut.
- For very big objects set `depth` to 150, or the lit horizon and the object do not meet.
