---
name: pixel-type
description: 2D style of thapa-motion-graphics. One strong blue, a sticker that never leaves the middle, and pictures and letters built from square dots. The whole world changes around the sticker on every beat. Bright, quick, clever. Read only after the main menu, when this style was picked.
---

# Pixel type

**Feeling:** a clever small tool with a good sense of humour. Bright, quick, exact.
**The eye follows** the sticker. It sits in the exact middle of the picture from the first frame to the last, and everything else changes around it.

## Look

- One blue does the work: pure blue, deep blue, night blue, pale blue, ice white. Then black for two or three scenes. One warm spot, used only for the thing that matters.
- Flat blue is a room, not an empty page. Something always reaches the edges: a band of words, a wave, a wall of cards, a landscape.
- Pictures are made of square dots. A landscape at a coarse grain (`night`), a wave (`wave`), a dark liquid (`pour`), a face made of typed signs (`portrait`).
- The sticker is the only thing drawn smoothly, with a thick white outline. That is why it stands out everywhere.
- Every scene is a different kind of place: words, list, wave, terminal, portrait, cards, blocks, night, dock, shelves. Never the same one twice.

## Lettering

Our own pixel alphabet, drawn in `style.js` (`word`, `say`, `belt`). Square cells for sentences, round dots for giant words and for the name. Lower case for names, a capital only at the start of a sentence. A small monospaced face for labels and the terminal, nothing else.
Sentences are short: two to six words. Give `say` a width (`w`) so no line can run off the picture.

## Movement

- The sticker hops once on each beat (`hop`). It does not slide about.
- Letters appear cell by cell from the left, all within .4 s, and are wiped away from the right before the scene ends (`out` in `say`).
- Lists step up one row per beat: a gentle start, quick in the middle, a soft stop (`steps`). Rows of cards and blocks drift slowly in opposite directions.
- Use motion blur (`shutter: .7`). It is what makes fast rows look smooth.
- Cards change their colour by turning over (`turn`), each at its own moment. Dots grow and shrink, they never fade.
- The camera does not move. The world does.

## In and out

Every scene has both, and the next one is arriving while the last one leaves. Only the very first picture has no In, because its words must be readable at once, and the last one has no Out.

- **In:** the new place switches on square by square, spreading outwards from the sticker. Rows, belts and blocks rush in from the side with blur and settle, each row a little after the one before. Cards turn over from their edge, the big portrait turns to face us, hills rise, a bar opens out of the sticker. Sentences switch on cell by cell from the left.
- **Out:** rows rush off, cards turn back to their edge, the portrait turns away, hills sink and the moon goes up, the bar closes into the sticker, a terminal scrolls away, a sentence is wiped off from the right.
- **Across:** the sticker, in the same place and still hopping, so a change feels like a new costume. One place can also become the next: dark dots run down the blue until they are the dark screen of the terminal (`pour`).
- **Words never cross words.** Start the wipe about .2 s before the change (`out` in `say`) and the new sentence just after it. Only grounds, dots and rows may overlap.

## Scene changes

There are no hard cuts. A change starts .1 s before the beat and is over about .4 s after it.

- Play the film with `stage(k, S, t, cuts, (n, u) => ..., { x, y })`. It runs both scenes at once round a cut. `spread` does the same for a change inside a scene.
- In each scene make `z = life(u, len)`. For rows, belts and blocks use `z.rush(late, away)` times the width, for everything else `z(late)`. Give each thing a slightly later start.
- The sticker never jumps: place and size come from `glide`.

## Rhythm and ending

**The sticker waits, the place does not.** Words stay 1 to 2 s, and behind the sticker the place is another one every .25 to .4 s (half a beat at 112 bpm): 26 to 41 new pictures in ten seconds, from the first second on. 10 to 18 s in all. The first picture is giant words with no introduction. It ends on black: the sticker moves aside for the first time and types the name, then one line below it.

**The last page asks something** (see "The last page" in the main skill). For example, one slot blinks like a game that waits for the next player, and the question is about who that is. Find a new one for every film.

**Sound:** a pocket game with a real acorn for a drum, at 108 to 116 bpm. Stepped bass, thin game chords, noise for snare and hats, bright and dry, in a major key. A hollow wooden knock falls on every beat by itself: that is the sticker hopping, so the picture must hop on the beat too. The drum keeps one count from the first frame to the last, so every scene change goes on a whole beat, and the name goes on a beat you can divide by four. Round every change use three: `rush` (rows running off, it ends on the cut), `cut` on the beat (`i` changes its note) and `spread` (the next place switching on). All three take the time of the cut. Other touches: `type` for words that switch on cell by cell (same length as in the picture), `keys` for the terminal, `row` for each step of a list, `card`, `flip` for a wall of cards, `block`, `wave` for a voice that mumbles, `drain` when it all runs out, `scan` for the portrait, `throw` with `land` for something that flies in an arch, `tick` with a rising `i` for a row of days, `bubble`, `shelf`, `yes`, `no`, `slide`, `name` for the name letter by letter, `hop` for one lone knock. Leave one beat of `hush` before the name, with only `hop` in it. If the new sticker is made of something else, change the note and hardness of `acorn` in `sound.mjs`.

## Parts

`load({ blue, mark })`, then draw on `k` directly.
Words: `word`, `say`, `belt` (endless band), `mono`, `len`, `fit`.
In and out: `stage`, `spread`, `life`, `glide`, `turn`, `steps`, `ease`.
Places: `fill`, `sheet` (field of dots), `wave`, `pour`, `night` (hills, moon, stars, and your own coarse drawing through `over`), `portrait`, `terminal`, `glass`.
Things: `mark` (the sticker), `sign` (13 small signs on an 11 x 11 grid), `card`, `block`, `tile`, `balloon`, `soft` (a glow).

## Make it a new film

- **Draw a new sticker.** An animal, a tool or a fruit that belongs to the topic, with a thick white outline and one warm detail. Pass its drawing to `load({ mark })`. It is the star, so give it an hour, not a minute.
- Use the person's colour as `blue` if it is strong and full. The other tones are mixed from it.
- Find the topic's own places: a till roll, a keyboard, a street at night, a calendar, a map in dots.
- Draw the signs the topic needs on the same small grid.
- Do not reuse the sample's squirrel, its acorn, its lost files or its flying nut.

## Faults already met

- **Learn speed, ins and outs from `example/film.js`, and the parts from `sample/film.js`.** In the example the sticker hops in the middle and the words stand still through sixteen places; the orange start button stays where it was pressed and becomes the sun. The sample is older and too slow, and some of its scenes have no in or out.
- `stage` belongs between thoughts. Inside a thought swap places plainly: `stage` on every swap flashes and doubles the pace.
- Movement inside a place counts too. Keep rows and rings slow and their shapes large, or the film gets too fast.
- Words that stand while places change need a solid dark edge under them: see the example.
- For a day sky use `coarse`; `night` has only its own colours.
- A line wider than 88% of the picture gets cut at both sides. Set `w`, or break it in two.
- `y` in `say` and `word` is the line the letters stand on, and capitals reach 14 cells above it. With a cell of 12, put `y` at least 170 px under the sticker's feet, or it stands on the words.
- The sticker covers words that pass through the middle. Leave a gap in the list, the terminal and the blocks.
- White letters over a wave are hard to read. Put them below it, or leave a band free (`band` in `portrait`).
- When the big `portrait` grows, give it `room`, or its signs jump sideways every few frames.
- A thing that is already in its place on the first frame of a scene, or still there on the last, makes the film look unfinished. Look at frames .1 s before and after every cut.
- Cells smaller than 5 px turn to mush on a phone.
- Cards that keep turning over between dark and white count as flashing. Let each card turn less than once a beat.
