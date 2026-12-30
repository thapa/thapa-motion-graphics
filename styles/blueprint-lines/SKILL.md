---
name: blueprint-lines
description: 2D style of thapa-motion-graphics. Fine drafting lines on warm paper or deep green-black. Buildings, floor plans, maps and layers draw themselves around a mark that stays in the middle. Calm, exact, quick cuts. Read only after the main menu, when this style was picked.
---

# Blueprint lines

**Feeling:** a good architect explaining something with one pen. Calm, exact, sure of itself.
**The eye follows** the brand's mark. It stays in the middle of the picture while whole drawings appear and vanish around it. In scenes with a journey, a dotted path takes over.

## Look

- Two grounds only: warm paper `#f4f1ea` and deep green-black `#1f231d`. One quiet accent, used on one or two words and one shape.
- Everything is drawn with lines of 1 to 2 px. Almost nothing is filled. The one solid thing is the mark.
- **The drawing runs off every edge.** A plan, a map or a building is the ground we stand on, so close that parts of it are cut off. Never a small plan with a headline above it. Words stand in one of its rooms, in a cleared corner, or in a solid label beside the mark.
- Faint contour lines alone do not fill a picture. Every scene needs a second, stronger layer: walls, striped plots, sheets, tiles.
- The mark sits in a cleared box, so no line ever touches it (`knock`, then `mark`).
- Lots of real detail. The building has sills, vents, doors, cars and people. A plain cube looks like a placeholder.
- Height rings, contour maps and measured edges fill the quiet areas, faint.

## Lettering

One geometric sans in regular weight, sentence case, never bold. Small labels, room names and measures are monospaced. Emphasis is colour only. In the big two-word scenes the words go to opposite corners at about 300 px.

## Movement

- Lines draw themselves from one end to the other, .3 to .6 s, many at once with a small delay (`grow`).
- Drawings drift a few pixels. Nothing bounces, spins or fades slowly.
- Words come up one after another in about .3 s.
- A dotted walker shows a path. Turning it back shows a problem.
- Whole columns of rooms slide in from above and below and lock into place (`rooms` with `shift`). They leave the same way and uncover the next ground.
- Light travels slowly across hatching and stripes, so a still drawing is never dead.

## In and out

Every scene has both, and the next one is arriving while the last one leaves.

- **In:** the drawing draws itself, rooms slide in and lock, words come up.
- **Out:** in the last third of a second the lines run back or the rooms slide away and the words go down. Then comes the cut.
- **Across:** the mark, in the exact centre. Paper and dark may still change with a hard cut, but the new drawing is already drawing itself on its first frame. Light keeps travelling over the hatching, so no drawing stands still for more than half a second.

## Scene changes

Hard cuts, often from paper to dark and back on the same drawing. The mark does not move through any of them. That is what makes hard cuts feel smooth.

## Rhythm and ending

**The mark and the words wait, the drawing does not.** A line stays 1 to 2 s, and behind it the drawing is another one every .3 to .5 s: plan, section, detail, map, route, wall of rooms, paper then dark. 24 to 38 new pictures in ten seconds, as quick in the first second as in the middle, 10 to 18 s in all. A drawing held for 2 s while it slowly completes itself is the usual way to lose this style: show it already half drawn, finish it in .3 s, go on. It ends on paper: the mark slides left for the first time and the name comes out from behind it.

**The last page asks something** (see "The last page" in the main skill). For example, on the plan one room is still empty and its door stands open. The walker stops in front of it, the question stands there, and only then does the mark slide aside for the name. Find a new one for every film.

**Sound:** a quiet drawing room, at 92 to 104 bpm. A pencil keeps the time (long, short, short), knuckles on a wooden table are the drum, wooden bars play the tune over a plucked low string. Touches: `ground` at every change between paper and dark, with `dark: 1` or `0`; `draw` while a building appears, `line` for one long stroke, `strike` for crossing out; `slide` when rooms come in, `lift` when they leave; `steps` for the walker, `door` for each door with a rising `i`, `stop` when the way ends; `path` then `arrive` when it succeeds; `word`, `chip`, `sheet`, `stamp`, `aim`, `breath`. Put a `hush` of half a beat where the visitor turns round.

## Parts

`load({ accent })`. `on(dark)` gives the colours of a ground; pass it to everything as `g`. `ground`, `head` (a line of words), `around` (a sentence with the mark in its middle), `note` (small mono label), `mark` (replace with the brand's own), `knock`.
Drawings: `rings`, `terrain`, `waves`, `iso` with `box`, `cyl`, `ball`, `tree`, `lamp`, `vent`, `car`, `pawn`, `table`, `fence`; `plan` (walls and doors that open), `trail` (the walker), `dim` (a measure), `hatch`, `cut` (card with a cut corner), `aim`, `dial`, `stack` (lifted layers with labels; `tag: 'above'` puts the labels over the corner in a vertical film), `wall` (sliding tiles of small drawings).
For a picture that fills the screen: `rooms` (a list of rooms with a kind of drawing in each: `cols`, `rows`, `tiles`, `hatch`, `stairs`, `desks`, `split`, `cross`, `shelf`), `gate` (a door in it), `shine` (hatching with light passing over), and on a map `plot`, `stripes`, `survey` (measuring lines) and `pill` (the solid label that opens beside the mark). Give landscape and vertical their own list of rooms.
A `box` takes drawings for each of its faces: `q.line`, `q.rect`, `q.grid`, `q.ring`, `q.hatch`, in metres. Lines behind other things are hidden for you.

## Make it a new film

- Draw the topic's own place or object: a workshop, a kitchen, a van, a warehouse, a street, a garden, a body, a machine. Thirty to sixty boxes make a rich one.
- Use a new idea for the middle of the film. The sample's floor plan with six doors belongs to the sample.
- The person's own logo goes where `mark` is, in one colour, about 90 px wide.
- Do not reuse the sample's shop, the crossed doors, or the See, Choose, Pay map.

## Faults already met

- **Learn speed, ins and outs from `example/film.js`, and the parts from `sample/film.js`.** In the example the mark waits in the exact centre and the words in two cleared boxes, while eighteen large drawings pass behind them, each already half drawn when it appears; the outline of one house becomes the one line of the next thought. The sample is older and too slow, and some of its scenes have no in or out.
- **Two fine line drawings on the same ground look alike**, to the eye and to the pace check. Give one of every pair a solid part over at least 15% of the picture: cut walls filled dark, lit windows, one coloured shape. Swapping paper and dark more often is not the way, see the last line.
- `iso` has boxes only. The example shows a sloped roof as an item with its own `draw`.
- `head` can fade but not roll. For rolling lines clip to the word box, as the example does.
- A small plan or map in the middle of an empty picture. This is the fault people notice first.
- A fence or wall that passes behind the mark makes it hard to read. Clear a box about three times its width.
- In a vertical film the mark lands on different words than in landscape. Check every scene in both shapes.
- Labels below 24 px vanish on a phone.
- Paper to dark is a big change of light. Keep .5 s or more between two of them.
