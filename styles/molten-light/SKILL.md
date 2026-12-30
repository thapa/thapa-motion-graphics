---
name: molten-light
description: 2D style of thapa-motion-graphics. One hot colour of light on black, painted as silk, hair, fluted glass, smoke and liquid. Small white mark and a few quiet words in the exact middle while the light behind them becomes something else twenty times. Sensual, precise, no music, only knocks. Read only after the main menu, when this style was picked.
---

# Molten light

**Feeling:** looking into an oven. Heat, silence, great care.
**The eye follows** the small mark in the exact middle. It hardly ever moves. Everything else is light.

## Look

- One hot colour and what heat does to it: black, rust, the colour itself, light, warm white, and once in a while paper. Nothing else, apart from small pictures of what is made.
- Every world is **one idea about light, filling the whole picture**: a lip, a ribbon of fibres, cloth, hair, strands, fluted glass, tubes, folds, a lens, discs, silk, liquid. Never two in one picture, never a small drawing in a black field.
- Two kinds of detail in every world: a large slow shape, and a grain so fine that it can only be seen up close (hair, dashes, sand). Without the grain it looks like a gradient.
- Dark worlds and light worlds take turns in groups, not one by one.
- Things of the real world come once each: a glass search field, a list, a telephone that is cut off by the lower edge.

## Lettering

One quiet sans in medium weight, tight, white on dark and nearly black on light. Words stand **right beside the mark** as if it were their first letter, on one line with it. A line of 1 to 4 words. A soft edge uncovers them from left to right.

## Movement

- Every world is still pushing in when it appears: a little too large, a little turned, and it settles inside a third of a second (`push = exp(-u * 9)`), then keeps flowing slowly.
- The mark takes a small breath with every new world and does nothing else.
- Lists step one line at a time and stop softly. What is not on is smaller in light, and slightly out of focus.

## In and out

- **In:** worlds cut in on the knock, but arrive moving. Words are wiped in from the left. The glass field pours sideways out of the mark and is then written in. The phone comes up from below. The light grows out of the lower edge (`rise`).
- **Out:** words are wiped away in the last .08 s before the next knock, never cut off standing. The last hot world cools down to almost black (`melt`), and that dark is where the name comes from.
- **Across:** the mark. It never leaves, never jumps, and is the first letter, the icon in the search field, the face on the phone and the name at the end.

## Rhythm and ending

**A wheel that runs down.** One new world every .18 s at first, then .2, .25, .3, .35, .5. 45 to 52 new pictures in ten seconds, 18 of them in the first three. 6 to 12 s in all. The question stands still through the first ten worlds, then three or four single words while the heat rises, then what it is, how it is done, where to find it. The ending is slow: two walls of fluted light part, the mark steps aside, the name comes, then one line. Hold it two seconds.

**The last page asks something** (see "The last page" in the main skill). For example, when the two walls of light part, there is an empty shape between them. The question stands in it before the name does. Find a new one for every film.

**Sound:** no music and no drum. One round, warm knock for every new world, like a finger on a hollow glass, dark above 1 kHz, silence between them. The gaps grow. Moods: `still`, `home` (the name). Touches: `world` (give `i`, they walk up and down a scale), `word`, `line`, `name` on the last one, and quiet ones under them: `rise`, `flow`, `type`, `write`, `dim`. Every cut has a knock, and there is no knock without a cut.

## Parts

`load({ hot, path, hole, logo })`, `setup(S)`, then draw on `k`.
Light: `light(k, name, { t, x, y, z, turn, dx, dy, P, Q })` with `lip, ribbon, flutes, weave, folds, fur, lens, stroke, strands, tubes, rise, veil, silk, glow, relief, discs, threads, melt, cloth, satin`. What `P` does stands above each world in `style.js`.
Words: `say`, `column`, `wide`. Mark: `mark(k, x, y, h, { tone: 'white' | 'ink' | 'hot' })`.
Things: `pill` (glass that shows the light behind it, blurred), `icon`, `phone`, `window2` (the mark as a window onto many pictures), `piece` and `card` (small pictures of glass; draw your own).

## Make it a new film

- **Their colour goes to `hot`.** It works with any strong colour. Dull or very dark ones need to be made brighter for this film.
- **Their logo goes to `logo`** as a file and is used as a stencil in white, black and hot. If it can be drawn as one line, give that line as `path` as well: `stroke`, `tubes` and `threads` then follow their mark instead of the sample's.
- Choose 12 to 16 worlds, not all twenty, in another order, and write two new ones for the topic: water, wood grain, steam, brushed metal, paper, skin. One function of `p` that returns `heat(brightness)`.
- Do not reuse the sample's looped drop, its search for a first glass, its eight steps or its name.

## Faults already met

- The source flashes faster than is safe. Light and dark worlds one after another in the first second must be grouped (paper, paper, middle, dark, dark). `flash.mjs` decides, and the busiest moments stay a little calmer than the source on purpose.
- `threads` breaks into pieces when the line has a sharp corner. Use it only for a round line, else `tubes` or `stroke`.
- A white word over a bright fold cannot be read. Move the world with `dx`, `dy` or `turn` until the middle is calm, or take `ink`.
- The question starts at the mark, so it needs half the width: at most 21 letters at 96 px in landscape. In vertical it goes under the mark.
- In vertical the telephone takes `mid: true` (everything centred under the mark) and `foot`, which draws their pictures in the lower half. Without that, half the screen is empty.
- `rise` begins on black. After a light world that is one flash, so put a dark world before it.
