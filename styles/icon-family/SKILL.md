---
name: icon-family
description: 2D style of thapa-motion-graphics. A family of solid little things that all have the same two eyes, in one very bright colour with black and warm white. The mark stays in the exact middle while photos, lists, dials, printed sheets and walls of tiles change around it. Warm, funny, very clear. Read only after the main menu, when this style was picked.
---

# Icon family

**Feeling:** everyday things that are glad to see you. Friendly, quick, never childish.
**The eye follows** the mark in the exact middle. It has a face, and where it looks, we look.

## Look

- One very bright colour, near black, warm white, and a dark slate for lists. Full screens of the bright colour, then full screens of black. No gradients on the drawings.
- The family: solid shapes with one or two thin gaps and **the same two upright slot eyes on everybody**. A shape must be clear as a silhouette first. The eyes come last.
- The mark is one more member of the family, but it is the only one that is always in the middle.
- Real things around them: an old black and white photograph, a printed sheet, a big dial, a phone seen from very near, a wall of tiles.
- On black, rings of sewing stitches turn slowly behind everything (`stitches`). Swap them for something of the topic.

## Lettering

One friendly grotesque, medium weight, tight. Words are as big as the things. In the first scene family members stand between the words as if they were letters (`belt`). Text on objects belongs to the object: a news band, a row in a list, the title of a sheet, one letter per tile.

## Movement

- Everybody blinks in their own time and leans a little from side to side (`open`, `r`). They all look towards the middle, or towards what comes next.
- The mark nods on the beat. It turns only when it is a knob or a button.
- Lists step one row per beat: a gentle start, quick in the middle, a soft stop (`steps`). Rows of words glide slowly.
- Use motion blur (`shutter: .7`). A number or a lit button never changes in one frame: it rolls, grows or fades over.
- Tiles turn over in a wave that starts at the mark, then disappear one by one.

## In and out

Every scene has both, and the next one is arriving while the last one leaves. Only the very first picture has no In, because its words must be readable at once, and the last one has no Out.

- **In:** things come out from behind the mark and pop into place with one small bounce, one after another. A list unfolds from the mark, a dial grows round it, a phone rises from below, tiles come out ring by ring. Words float up one by one.
- **Out:** everything goes back behind the mark. The list folds up, the phone drops away, tiles vanish one by one until little more than the letters is left. Words leave upwards in the order they came. A photo or a printed sheet folds into a small tile with its words still on it.
- **Across:** the mark, which never leaves and never jumps. It blinks at the change, opens its eyes in the new place, and may be something else there: a knob, a button, the picture in a newspaper.
- **Words never cross words.** Give `say` the seconds that are `left`, so the old line is gone before the new one floats up in that place. Only grounds, tiles and things may overlap.

## Scene changes

There are no hard cuts. A scene behaves like an app on a phone: it opens out of a rounded tile behind the mark, or the old one folds back into that tile and the next is already waiting underneath. On the beat the old things are all back behind the mark and the new ones start to spring out.

- Play the film with `stage(k, S, t, cuts, scene, top, { x, y, size, fold, zoom, plain })`. `scene(n, u)` draws everything but the mark, `top(n, u)` draws the mark, which keeps its size. In `fold` list the cuts where the old scene folds away (good for photos and printed sheets), in `zoom` the ones where the picture inside grows with its tile. Mix both kinds.
- In each scene make `z = life(u, len)`: `z(late)` pops things out and takes them back, `z.slow(late)` does the same without the bounce.
- The mark never jumps: place and size come from `glide`, its eyes from `lids`, which close on every cut.
- At the end the whole bright screen folds into the mark's own tile and becomes the icon.

## Rhythm and ending

**The mark waits, the place does not.** A thought stays 1 to 2 s, and round the mark the picture is another one every .3 to .5 s: 21 to 32 new pictures in ten seconds, quickest in the first three, at 116 bpm. 12 to 20 s in all. A list or a row of steps goes .4 s a step. End on black: the screen becomes the icon, the icon steps aside, the name comes letter by letter, then three words.

**The last page asks something** (see "The last page" in the main skill). For example, in the row of things one is only an empty outline, and the mark turns to look at it. The question comes first, then the name. Find a new one for every film.

**Sound:** a funk band made of things from the kitchen, at 112 to 120 bpm, a little swung. A cardboard box for a drum, two spoons, a washboard, a rubber band for a bass, bottles blown like an organ, a thumb piano for the tune. The drum keeps one count from the first frame to the last, so every scene change goes on a whole beat, and the name goes on a beat you can divide by four. Every thing in the family has a sound of its own material: `thing` takes `what` as `tin`, `glass`, `rubber`, `cloth`, `wood`, `wool`, `iron` or `spring`, and `crowd` brings many at once. Round every change: `tuck` when things go back behind the mark, `cut` on the beat, `unfold` when the next scene springs open, or `lid` instead of both when the old scene folds shut. All of them take the time of the cut. Other touches: `blink` only where a blink can be seen, `row` for each step of a list, `words`, `photo`, `tv`, `strip` for a headline, `dial` with `ding` when it stops, `paper`, `step` with a rising `i`, `flip` and `fall` for the wall of tiles, `jump`, `fold` when the screen becomes the icon, `slide`, `letter`. Leave one beat of `hush` before the name, with nothing in it but a `blink`.

## Parts

`load({ hot, icons, mark })`, then draw on `k` directly.
Family: `who(k, name, x, y, size, { c, e, look, o, r })`, `FAMILY` (13 names), `ICON` (the drawings), `open` (blinking).
Words: `belt`, `say`, `text`, `width`.
In and out: `stage`, `life`, `glide`, `lids`, `steps`, `soft`.
Places: `fill`, `picture` and `grey` in setup then `photo` (with `tv` for television lines), `stitches`, `dial`, `wall` (tiles, letters, five tones), `rows` with `pickRow`, `leaflet` with `print` (a sheet of real small print, painted once in setup), `phone`, `bar`.

## Make it a new film

- **Draw a new family.** 8 to 12 things from the topic's own world, in a box from -100 to 100, one colour, `cut()` for the gaps, and say where the eyes go. Pass them to `load({ icons })`. A dentist gets a brush, a mirror and a tooth, not a kettle.
- **Draw a new mark** with room for the eyes. Best is the person's own logo, if two slots fit in it. The holes of the button were already eyes: look for something like that.
- The brand colour goes to `hot`. If it is dark or dull, make it brighter for this film.
- Write real small print for the sheet. People stop the video and read it.
- Photos must show the topic. Use theirs, or ask before generating any.
- Do not reuse the sample's button, its kettle, its excuses list or its timer.

## Faults already met

- The mark is black by itself, so on a black scene only its eyes are left. In `top`, give it the bright colour (`c`) and dark eyes (`e`) there.
- Eyes in another size or place for one icon break the family at once. Never scale them by hand.
- In vertical, words inside the ring of icons must be in two short lines or they run into the icons.
- A long word next to the big dial slides behind it. Two or three letters fit on each side.
- A blurred photo looks empty. Keep `soft` under 3 and add `tv`.
- A thing that is already in its place on the first frame of a scene, or still there on the last, makes the film look unfinished. Look at frames .1 s before and after every cut.
- Do not swap many tiles between black and white quickly: that counts as flashing.
- A long list that unfolds from the mark can flash, because dark words race over a bright ground. Fade the words in when the list is more than half open, and the far rows after that.
