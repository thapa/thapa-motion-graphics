---
name: photo-collage
description: 2D style of thapa-motion-graphics. Many real photographs on white paper, one giant black word that cut-outs climb on, and a single marker line that leads the eye from scene to scene. Warm, quick, human. Read only after the main menu, when this style was picked.
---

# Photo collage

**Feeling:** a scrapbook made by someone with taste. Busy pictures, quiet paper.
**The eye follows** the marker line, then the photo that lands last.

## Pictures come first

This style is its photographs. It needs **12 to 20 photos and 5 to 12 cut-outs**, so settle that before anything else: follow the picture rule in the main skill and `references/pictures.md` (ask before generating, or give prompts and the folder). Mix near and far, bright and dark, wide and tall. About one in four is shown in black and white. If they have fewer than eight pictures and do not want more, recommend another style.

## Look

- White paper `#fdfdfd`, black ink, **one marker colour** (blue by default). A pale grey table or a soft grey room for one or two later scenes. The photos bring every other colour.
- Photos have hard corners, no frame, no shadow, and overlap freely. Slight tilt only when they are pinned around a sentence.
- Cut-outs stand, sit, lean and hang on the letters. Give each one a reason to be where it is: feet on a baseline, hand on an edge.
- Large areas stay empty. A crowded wall is followed by a nearly blank page.

## Lettering

Five voices, never more than two in one line: `wide` for the giant word (once or twice a film), `serif` for bold small statements, `ital` for the soft word, `sans` for plain speech, `bold` for the marker-coloured grotesque that overlaps the serif. `caps` are the tiny spaced words around the giant one. In `say` the asterisks mark the soft word: `*they want* the evening.`

## Movement

- Photos **land**: there at once, a touch too big, settled in a quarter of a second, one after another about every tenth of a second. They never fade in.
- Letters stamp in one at a time, then things drop onto them.
- Words in a sentence arrive far apart and close up.
- The marker draws at a hand's speed and is a little dry at the edges.
- Everything that has landed keeps drifting very slowly.

## In and out

Every scene has both, and the next one is arriving while the last one leaves.

- **In:** photos land, letters are stamped, the marker draws.
- **Out:** the pile is pushed off, torn away in strips, dropped below the edge, or the next photo lands on top of it. Letters are peeled off or knocked over. Nothing simply disappears.
- **Across:** the marker or the camera, which is already leaving for the next wall. Between photos the pile keeps drifting: a wall that stands still for more than half a second looks like a slide.

## Scene changes

The marker leaves the frame and the camera goes with it. Paper strips clear a wall. A switch is pressed and its colour fills the screen. A dotted print wipes into the real photo. Hard cuts to white are fine between two ideas.

## Rhythm and ending

2 to 3 s a scene, with something new every .3 to .5 s inside it (20 to 32 new pictures in ten seconds), 20 to 32 s in all. One full-frame photograph with white words carries the takeaway and is the only long hold. End on white paper with the name printed by black blocks, then hold 2 s.

**The last page asks something** (see "The last page" in the main skill). For example, one frame among the photos is empty, with the tape already on it. The question is written beside it by hand. Find a new one for every film.

**Sound:** a swing trio in a small room at 84 to 92 bpm: upright bass, brushes, short warm piano chords with little answers in the right hand. A scene is four beats, and pictures land on sixths of a beat, so a wall of photos becomes a drum fill. Touches: `slap` for every photo (give each its own `i`), `stamp` for giant letters, `knock` for things landing on them, `pen` exactly as long as the line, `tap` for words, `dots` and `wipe` for the print, `tear` for the strips, `press` for the switch, `lamp` when a light comes on, `riffle` under the ribbon, `block` for the name. The full-frame photo is `rest`: one chord ringing, nothing else.

## Parts

`load()`, then `await setup(S, { base: '/p/assets/', photos: [...jpg names], cuts: [...png names], marker: '#hex' })` loads the pictures.
`photo(k, id, x, y, w, h, { r, s, bw, fx, fy, zoom })`, with `land(seconds since it arrived)` as `s`. `cut(k, id, x, y, h, { r, flip, hang })` stands on its feet at x, y.
`giant` (returns where each letter stands, and takes a photo inside a letter with `fill`), `say`, `word`, `marker`, `under`, `scribble`, `thread` (dotted line to a pinned photo), `stipple` (dotted print that clears into the photo), `toggle`, `full`, `ribbon` (draw it twice, behind and in front of the words), `blocks`, `paper`, `greyRoom`.

## Make it a new film

- A new giant word from this story, and **objects that belong to it**: a bakery gets loaves and a rolling pin, a gym gets a kettlebell and a rope.
- Pick five or six parts, not all of them, in a new order. The switch only fits a story about something turning on.
- Set `marker` to their brand colour. It must be strong on white: no yellow or pale tones.
- Do not reuse the sample's lamps, its wooden figures or its lines.

## Faults already met

- **Learn speed, ins and outs from `example/film.js`, and the parts from `sample/film.js`.** In the example the giant word waits while photos land along the edges and small things climb on it; the marker line underlines it, runs round the page and becomes the patch for the next words, while the wall behind fills with more and smaller photos. The sample is older and too slow, and some of its scenes have no in or out.
- `giant` with `out` sends its letters upwards. A small line above it must leave about .1 s earlier.
- Let one round of photos land together, within .03 s. Spread out, it counts as two pictures.
- On a wall of small photos choose them by column and row (`col * 5 + row * 3`), or the same photo stands in one column.
- `scribble` leaves gaps that photos shine through. Under words use two and one broad stroke.
- A sound must move the way the picture does. When the giant word leaves upwards, use `air`, not `fall`.
- **Sliding a busy page sideways fails the flash check.** Let the words leave first, then move only the line, over at least 2 s. Swap pictures by piling them up, not by panning.
- A dark photo makes a black dotted print. Use a bright one with one clear shape.
- On a phone the giant word needs two rows, with `broad` near 1.5.
- Photos fanned around a sentence cover it on a phone. Give them the lower half.
