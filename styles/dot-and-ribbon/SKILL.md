---
name: dot-and-ribbon
description: 2D style of thapa-motion-graphics. Warm paper, near-black type, one hot colour. A single dot of that colour travels, grows into the scene change, and unrolls into a ribbon. Friendly and quick. Read only after the main menu, when this style was picked.
---

# Dot and ribbon

**Feeling:** a friendly product film on good paper. Warm, quick, tidy, a little playful.
**The eye follows** the dot. It is never decoration: it presses, carries, covers or opens something.

## Look

- Ground `#f8f5ee` paper with a barely visible dot grid. Ink near-black. **One** hot colour (`C.accent`, amber by default). `D.load({ accent, deep, ... })` changes it: `deep` is the same colour darker, for words still arriving. With a cool accent also pass `pulse`, three warm or green colours for the glow at the end, or it turns muddy.
- Two big soft glows of the hot colour breathe in opposite corners while words land, then fade so the paper is clean.
- One dark surface only (a screen, a card, a reply strip): deep black tubes with a cold rim of light. It makes the hot colour burn.
- Small interface pieces are white cards with soft shadows and coloured tags.
- Four extra colours appear once, behind the mark, near the end (`aurora`).

## Lettering

Heavy grotesque, plus a serif italic for the turn: `Where did your *morning go?*`. Words rise from below with a slight tilt, arrive in the hot colour and cool to ink, and the line re-centres as each one lands. Names are spelled letter by letter out of a small blur. Two sizes per film: large lines and small interface text. Nothing on screen under about 26 px at 1080.

## Movement

- Springs with weight: things overshoot once and settle. Squash on arrival.
- The camera pushes into a spot just before the dot grows from it.
- Characters or marks have eyes: they look at what matters and blink two or three times in a film. `mark()` draws the sample's own character; for a client, use their logo file and leave out the eyes.

## In and out

Every scene has both, and the next one is arriving while the last one leaves.

- **In:** things spring up out of the dot, or are uncovered by the opening paper. Words rise in one after another.
- **Out:** things shrink back into a dot with a small squash, are carried off by the ribbon, or fall out of focus. Words sink away in the order they came.
- **Across:** the dot. The last thing of one scene becomes the first of the next, and the new colour is already growing while the old scene leaves.

## Scene changes (use three or four, not all)

1. **Dot fills:** the dot springs up where the pointer or word is, holds a beat, then covers the frame.
2. **Paper opens:** a clean circle led by three pale rings opens inside the colour.
3. **Ribbon:** the colour becomes one thick curved band that crosses the frame, carries one object past, and leaves by its tail.
4. **Focus:** one row lifts out and the rest falls out of focus.
5. **Button on colour:** the full colour with one white button that shrinks back to a dot.

## Rhythm and ending

A new thought about every 2 s, 15 to 25 s in all, with 11 to 17 new pictures in ten seconds: the paper is calm, and the dot or the ribbon brings a quick run of them at each change. Start in motion. End on clean paper: mark and name in one line, one italic line below, one dark pill with the action. Hold 2 s or more with a blink and one last set of arcs.

**The last page asks something** (see "The last page" in the main skill). For example, the ribbon draws a row of things and leaves one gap, and the dot waits in it. The question comes first, the pill with the action closes the gap. Find a new one for every film.

**Sound:** a small warm room at about 96 to 108 bpm. Wooden mallets carry a short tune, soft electric keys hold it, finger snaps and a shaker keep time. Touches: `word` for each arriving word, `pop` for things that land, `drop` then `grow` when the dot takes the frame, `swish` for the ribbon, `ring` or `bell` with the arcs, `ping` for a notice, `type`, `click`. Drop to `rest` for the one button on full colour, `hush` before the name.

## Parts (`style.js`)

`ground` `glow` `aurora` · `line` `letters` `text` `widthOf` · `mark` `blinks` `arcs` `tile` · `dark` `laptop` `icon` `cursor` `notice` · `dot` `cover` `open` `ribbon` · `panel` `tag` `row` `search` `button` `shadow` · `say` (stacked lines that always fit) `eyes` `picture` `photo` (a real picture on a card, with name and price) `hops` (the dot jumping, with a trail) `picker`. Each has a comment above it, and the sample shows every one in use.

## Make it a new film

- Change the hot colour to suit the topic. Coral, leaf green, cobalt and tomato all work on this paper. Avoid pale colours: the ribbon must be strong.
- **Bring in pictures.** `photo` cards of real products, places or work make this style far richer than icons do.
- A ribbon can move: change its four points over time and let objects ride on it. A device or store page is `dark` inside a rounded frame.
- The device scene is optional. A receipt, a calendar page, a parcel, a shop shelf or a phone can be the thing the dot visits. Draw it with the same dark surface and soft shadow.
- Give the dot a job from the story: a sale, a message, a minute lost, a coin.
- Do not reuse the sample's order (question, meet, laptop, ribbon, list, strip, button, name), its cat, or its words.

## Faults already met

- The sample film is older than the rule in "In and out": its last second stands still. Let the arcs and the blink go on to the end.
- The ribbon must already be entering as the colour clears, or there is an empty half second.
- A glow behind a small object has to stay tight, or the text beside it turns muddy.
- On vertical, set long lines as two lines, and put side labels above the object.
