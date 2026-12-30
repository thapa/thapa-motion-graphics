---
name: spotlight-stage
description: 2D style of thapa-motion-graphics. A black stage with two soft beams, one white figure that presents everything, big white words that climb out of a line, cards that fan out from behind the figure, and bright app pages in between. Read only after the main menu, when this style was picked.
---

# Spotlight stage

**Feeling:** a launch on a stage. Dark, sure of itself, quick, with a wink. Something is presented to you by someone.
**The eye follows** the white figure. It stands in the light in every stage scene, and words, cards and questions come out of it or from behind it.

## Look

- Nearly black, a little lighter at the top. Two soft grey beams from above, crossing behind the figure and swaying slowly. No other decoration on the stage.
- **One figure, one solid white shape** with a few dark gaps: head and arm, one tool held out. The tool is the point: it lights, waters, conducts, pours.
- **One accent colour** in the whole film: the button, the numbers, the pill, what the tool gives off. Green ticks for "done" are the only other colour of the graphics. The pictures on the cards may be as colourful as they like, they are the reason for the black.
- Between the stage scenes, **bright pages**: a real-looking app or page with real words in every row, soft grey ground, white cards with large soft shadows. Dark, bright, dark, bright.
- Cards are tall (about 9:16) with round corners. One of them grows into the main thing, and then its own colours, very large and very soft, become the ground (`aura`).

## Lettering

Inter Bold, very tight, white on black and near-black on bright. Headlines of three to six words, 120 to 200 px, on one or two lines. A small line in Regular under a name. In a row of words a tiny picture may stand before a word (`chip`).

## Movement

- **Letters climb out of an invisible line one after another**, in a wave, 20 ms apart. They leave together, upwards, quickly.
- Cards shoot out from behind the figure one every 45 ms, middle first, and settle in a fan. Then each keeps playing: another picture about every beat, always travelling a little inside its frame.
- The camera pans with blur between places, pulls back to show that the question field was part of a whole app, and leans in while someone types.
- A thin ring of light runs outward when something important lands.
- A press on the button gives a crown of short sparks.
- Even a scene that waits keeps moving: beams sway, the figure breathes, the camera leans in.

## In and out

- **In:** letters out of a line; cards from behind the figure; rows of a page from below, one after another; the figure with a ring of light.
- **Out:** letters up and away; cards sink and go dark; the figure opens into the question field; the lights go out.
- **Across:** a sign of the scene before becomes the tool in the figure's hand (in the sample an equals sign turns into the lamplighter's pole while the black opens behind it); a card grows into the next ground; or a whip pan, down to the stage and sideways to a page. Never two pans of the same direction in a row.

## Rhythm and ending

Measured on the source: 25 new pictures in ten seconds (20 to 30 is right), four in the first three seconds, then in waves: 7 to 9 in two seconds when the cards come, 2 to 4 while something is typed. The typing is the rest of this style. 25 to 50 s for a whole film, 12 is the least that shows it. 140 bpm.

Story: what you have now, the figure, what it can do (the crowd of cards), a question typed, the answer, the work step by step, the result, a second harder question with numbered advice, the crowd again with the promise, the name.

**The last page asks something** (see "The last page" in the main skill). The figure stands alone in the light with the name, and the pill holds a question the viewer can answer at once, not an address: "Which room is darkest?" in the sample. If the person wants an address, it goes small under the pill.

**Sound:** a dark hall at 140 bpm. A very deep slow bass, big soft hits far below, and a small dry wooden click on every half beat that keeps the time. Parts: `sum` (plucked, light), `show` (full), `type` (only the pad, it holds its breath), `page` (lighter, with plucks), `end`, `hush`. Touches: `hit`, `soft`, `beam` with `i`, `lamp`, `words` with `n` letters, `leave`, `pop` with `i`, `fan`, `sink`, `whip`, `open`, `keys` with `d`, `press`, `rows`, `swap`, `tick` with `i`, `draw`, `shrink`. The biggest hits belong to: the figure appears, the cards come, the result, the name.

## Parts

`load(pictures)`, `setup(S)`, `paint({ accent })` takes the person's colour in one call, `cast(fn)` puts your own figure everywhere the figure appears.
`stage(k, S, t, { light })`, `halo`, `sparks`, `rise(k, words, x, y, size, u, { out, align, max })`, `say`, `figure`, `pic`, `fan(k, x, y, u, list, { tall, sink, t })` (eleven lists of pictures, a picture may also be a function that draws), `chip`, `field`, `pointer`, `app`, `step`, `aura`, `badge`, `pill`, `glass`, `report` (figures and a line), `plan` (a room from above), `icon`, `tile`, `kf`.

Vertical: headline at 17 and 23%, the figure in the middle with the cards round it, field and panels full width, the name under the figure and not beside it.

## Make it a new film

- **Draw a new figure**: who would present this topic on a stage? A baker with a peel, a postman with a letter, a diver with a lamp. Ten lines, one outline, a tool held out to the upper or lower right. The lamplighter belongs to the sample, the gardener to the example, and a conductor with a baton to the source.
- Cards show the person's real work, products or photos: at least six different ones, eleven is better. Their pictures come first (see "Pictures" in the main skill).
- Bright pages are the person's own product, rebuilt from its real words, or a page that could exist. Never invent figures for a real business: leave `report` out if they gave none.
- **Change the order.** The example starts inside the question. Others could start with the crowd of cards, or with the result. Of sum, app, steps, reveal and advice take two or three.
- The advice panel should be a picture of the topic (a room from above, a recipe, a route), a line chart only when there are real figures.

## Faults already met

- **Flashing** when a bright field on black is followed within a second by a white page and a dark panel. Let the page fade in while the camera already pulls back, and keep the field smaller than the panel round it.
- **Bright photos in a row.** When a light photo becomes both the card and the glow behind it, darken the glow to about .6 and the cards that slide in beside it to about .3. Otherwise that one moment flashes over most of the picture.
- Pale cards that fan out right after a white field do the same. Wait two beats.
- Bright pictures behind white side words: choose dark or strong ones.
- A name that touches the tool of the figure. Leave a hand's width.
- Beams with a visible lower edge look like paper. They must fade before they end.
- A stage with nothing moving is dead within half a second.
- Everything too small in a big black room: the name fills four fifths of the width, the field three quarters.
