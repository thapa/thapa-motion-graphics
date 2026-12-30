---
name: soft-mascots
description: 2D style of thapa-motion-graphics. Small glowing characters with two dot eyes on bright colour that melts into white. Each one stands for a feeling, a task or a feature. Warm, quick, funny without jokes. Read only after the main menu, when this style was picked.
---

# Soft mascots

**Feeling:** a small friendly crew that wants to help. Warm, quick, never loud.
**The eye follows** a pair of eyes. Characters look at whatever matters next, so the viewer does too.

## Look

- Every scene has one strong colour at the top that melts into white at the bottom. The next scene has a clearly different colour.
- Characters are one simple rounded shape in one colour, lighter towards the edge, with a fine white outline. Two dark oval eyes and nothing else: no mouth, arms or legs.
- Close up, the lower edge melts into the background and only the top keeps a line of light (`near: 1`).
- White rounded cards, keys, pills, rings and envelopes for them to live in. They lean over edges and sit on top.
- In sheets, walls and sticker scenes the rows run off every edge and some characters are cut in half. A neat group in the middle looks like a menu.
- Two or three scenes break the pattern: a black sheet of outline faces, stickers on charcoal, a wall of colour squares, bars on plain white.

## Lettering

One heavy round sans, thickened a little more, white on colour. One phrase in light yellow. On white grounds the words are nearly black and the phrase takes a character's colour. Large: 130 to 190 px.

## Movement

- Characters pop in with a small squash and settle in about .4 s (`pop`). They breathe and blink on their own.
- Mood changes carry the story: sleepy, plain, happy, wow, sad, wink, love. Change a mood on a beat.
- Words pop up from below, one after another.
- No sliding panels and no camera moves.

## In and out

Every scene has both, and the next one is arriving while the last one leaves.

- **In:** characters pop up with a small squash, or roll and hop in from the edge. Words pop up from below.
- **Out:** they duck below the edge, hop off, or shrink with a small squash. Words drop away. A character looks towards the place it leaves by.
- **Across:** a character, in the same place and a new mood. The ground may change with a hard cut on the beat, but never under a full scene that has not begun to leave. Breathing, blinking and looking about go on all the time, words sway a little: nobody and nothing freezes.

## Scene changes

Hard cuts with a new colour. Where possible a character is in the same place before and after the cut.

## Rhythm and ending

**A character waits in the middle, the world does not.** A thought stays 1.5 to 2 s, and in that time the colour, the crowd or the thing it sits in changes every .3 to .5 s: 21 to 33 new pictures in ten seconds, quickest in the first three, 10 to 18 s in all. The same face in the same place makes this feel lively and not nervous. A list of pictures is .35 s an item, a list of words .6 s. It ends on bright blue: one character, then the name letter by letter, then the whole crew pops up along the bottom and looks at it.

**The last page asks something** (see "The last page" in the main skill). For example, the crew leaves one place free in the row, moves up to make room, and looks at it, then at the viewer. Find a new one for every film.

**Sound:** a small band of soft creatures, at 104 to 118 bpm. Plucked strings strum, a round bass slides into its notes, snaps and fingertips are the drums. Voices never use a word: `hello` gives each character its own note with `i`, and `mood` (`happy`, `wow`, `sad`, `love`, `sleepy`, `wink`) must match its face. Also `snore`, `sigh`, `note` (`dull: 1` for bad news), `letter`, `key`, `hop`, `roll` then `bump` for a big one rolling in, `ring`, `star` with a rising `i`, `hey`, `crowd` when many appear, `peel` and `stick` for stickers, `rise` for bars, `swell`. Not every character speaks: only the one the eye is on. One beat of `hush` before the name.

## Parts

`load()`. `ground(k, S, 'sky')` or any colour of the person's, `puff(k, S, name, x, y, size, { t, mood, look, near, hue, r, squash, sticker })`, `pop(u)`, `blink`, `say`, `text`, `card`, `note` (card with a character in it), `letter` (envelope with a character), `bubble`, `ring`, `label` (sticker with words), `squares`, `rise` (bars), `face1` (outline only).
Eight shapes: `sprout`, `flower`, `heart`, `cloud`, `mushroom`, `star`, `drop`, `tulip`. Any of them can take any colour with `hue`.

## Make it a new film

- **Draw new characters for the topic** in `BODY`: one closed outline in a box of 2 x 2, with where the eyes go. A bakery gets a loaf, a croissant and a cherry. A bank gets a coin, a key and an umbrella. The outline alone must be recognisable.
- Every character needs a job in the story. If it can be removed without losing anything, remove it.
- The person's colour becomes the first and last ground.
- Do not reuse the sample's email story, its envelopes or its "hey hey" scene.

## Faults already met

- **Learn speed, ins and outs from `example/film.js`, and the parts from `sample/film.js`.** In the example the sun waits in the middle of its sentence while ground, crowd and mood change every .4 s, and it hops from one thought into the next while the old crowd ducks out of the edges. The sample is older and too slow, and some of its scenes have no in or out.
- Yellow words cannot be read on orange or pink. Use ink there.
- `ground()` fades to white by the middle. For white words low in the picture draw `sky` taller than the frame, 1.2 times in landscape and 1.45 in vertical.
- Keep movement inside one picture small, about 30 px. Big pops and drifting crowds count as extra pictures and make the film too fast.
- A blink can fall on the one mood that matters: pass `shut: 0`. `drop`, `sprout` and `tulip` have low eyes that get cut off at the bottom edge.
- A new body needs `hue` as the name of a `HUE` family, not a colour value.
- Do not give every picture a crowd above and a crowd below. Change the layout too: a wall of squares, one giant neighbour, a ring.
- White words need the strong part of the colour. Keep them in the upper half, or use nearly black.
- Two long leaves on top read as a rabbit. Check each outline in plain black before giving it eyes.
- A card or envelope that covers the eyes kills the character. Its top edge belongs well below them.
- Thickened letters touch each other. `wide` gives them the extra space.
- Do not copy anyone's mascots. The person's own mascot can be used if they send it.
