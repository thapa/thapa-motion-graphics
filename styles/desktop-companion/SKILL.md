---
name: desktop-companion
description: 2D style of thapa-motion-graphics. A small paper helper with a face lives on somebody's computer: real-looking skies, a dotted sheet of paper, a whole desktop with windows that are alive, two arrows that talk, one line read with a marker. Read only after the main menu, when this style was picked.
---

# Desktop companion

**Feeling:** friendly, clever and a little old-fashioned. Someone kind has moved into your computer. Warm, never cold or technical.
**The eye follows** the helper and its small bright arrow. The black arrow is the person, the bright one is the helper: they point at the same things.

## Look

- Three grounds take turns: **a sky** (large, real clouds, one strong colour), **warm white paper** with a fine grid of dots, and **a desktop** with a silky wallpaper. Now and then two square black cards on the paper.
- **One helper with a simple shape and a face**: folded planes in three shades of the brand colour, white eyes that are `^ ^` or round, two small hands on a pill that holds its line, and three little coloured things that move under or over it.
- One main colour (helper, buttons, second reply) with its light tint, plus pink, yellow and green for small things only. `paint({ main, light, deep, second })` takes the person's colours in one call, before `setup`.
- **Things from an old desk** float in the first sky: a cassette, a floppy disc, an old phone, name stickers. Drawn with shine and shadow, each a little turned.
- **Windows show real work**: every row, button and track has real words. Three different kinds at once (a drawing, a dark tool, a table), one of them cut by the edge of the picture.
- Very soft long shadows, thin light borders, glass where a sky is behind it.

## Lettering

Instrument Sans Regular, very tight, 150 to 260 px for the one big line. Words in windows 20 to 33 px. The name stickers are handwritten (Nothing You Could Do). In the scene with the tool parts the word is Outfit Regular: a word on a drawing board, not in a page.

## Movement

- **Typing**: a caret, one letter every .085 s, the two or three newest stand in pale bright boxes. While the first line is typed the sky changes its colour every .11 s and ends in the film's own.
- **Words come one by one**, blurred at first and then sharp, and the line grows from its middle.
- Small things pop with one overshoot, 75 ms apart, and then float.
- The arrows travel in long soft curves, stop where something happens, and a label rolls out of the bright one.
- The wallpaper takes another hue on every beat while the desktop is seen.
- Nothing on paper stands still: dots drift, the helper rocks and blinks, arrows breathe.

## In and out

- **In:** the helper springs up from below with a stretch; windows rise a little and settle, .35 beat apart; black cards slide in **in two steps**, one from below and one from above; tool parts come in turning.
- **Out:** the sky closes to a circle round the place where the helper will be; cards drop out, one up and one down; a pill sinks out of the frame while its line runs back up.
- **Across:** a circle that opens from paper to desktop; **one window of the desktop flies to the middle and stays**, while the wallpaper fades to paper; the giant page pulls back until it is a small note window; the sky slides up from below as a sheet with round corners.
- Between windows on paper the whole place moves sideways, then back the other way.

## Rhythm and ending

Measured on the source: 11 new pictures in ten seconds (9 to 14 is right), but **eight in the first three seconds**. It starts like a firework and then takes its time. A window stays about 2.5 s, a promise about 1.8 s. One or two real rests are part of it. 30 to 40 s for a whole film, 12 is the least that shows it. 138 bpm.

Story: the small moment everybody knows, the helper says hello, the desktop, three windows with one question and one answer each, three promises in the sky, a crew or a choice, the tool parts with a word that changes, one line worth reading, one job, the name.

**The last page asks something** (see "The last page" in the main skill). The mark draws itself, the name is typed, a question appears word by word under it, and the bright arrow adds a few words of its own: "What were you doing before this?" and "I kept it open" in the sample. If the person wants an address, the arrow's label holds it.

**Sound:** a friendly machine at 138 bpm. Round electric keys in warm chords, a soft kick on every beat like a finger on a table, wooden plucks, a little air on the half beats. Parts: `wake`, `hello`, `desk`, `sky`, `work`, `think`, `end`. Touches: `keys` with `n` letters, `turn` with `i` (a new sky), `pop` with `i`, `push`, `word` with `n` and `step`, `hey` (the bright arrow), `rise` (the helper), `open`, `win` with `i`, `click`, `chime`, `bubble` with `i`, `slide` with `side`, `hang` with `i`, `slab`, `pick` with `i`, `marker` with `d`, `ring`, `draw`. The level stays even: no big hits in this style.

## Parts

`load()`, `setup(S)` (works the skies and the wallpaper out, about a second), `paint(colours)`, `cast(fn, strokes)` puts your own helper everywhere, and its line drawing in place of the mark.
`sky(k, S, name, t, { z, cloud })` with rose, violet, berry, sea, sun, day; `skyTo` from one to the next; `dusk` (evening with one big cloud); `paper`; `silk(k, S, i, alpha)`; `menubar`; `dock`; `win(k, x, y, w, h, title, u, draw)`.
`helper(k, x, y, s, { t, pill, n, open, look, shut })`, `eyes`, `mate(k, i, ...)` (eight colours and hats), `mark(k, x, y, s, u)`, `pointer`, `arrow(k, x, y, { label, w, n })`, `thing(k, kind, ...)`, `sticker`, `ball`.
`typed`, `wordy`, `say`, `pageText(k, lines, x, y, size, { hit, u })`, `bubble`, `glassPill`, `black`, `dots`, `tools`, and window contents `chart`, `editor`, `table`. `kf` for paths.

Vertical: windows full width one under another, chat bubbles under the window instead of beside it, black cards stacked, the page with shorter lines of its own.

## Make it a new film

- **Draw a new helper**: which small thing would live on this person's screen? A tea cup, a stamp, a key, a loaf. One shape, three shades, a face, something that moves. Ten lines. The kite belongs to the source, the paper boat to the sample, the cup to the example.
- **Draw its windows from the person's real work**: their product, their plan, their pictures. Never invent results for a real business. The sea chart, the film cutter and the tour table belong to the sample.
- The first line is what the viewer says to themself on a normal day, not the name of the product.
- The example is only six seconds, so nearly all of it is opening: 20 pictures in ten seconds, quicker than a whole film may be. Learn its ins and outs, and take the calm middle from the sample.
- **Change the order and leave parts out.** Of page, ring, cards, promises and tool parts take two or three. The example starts inside the page.
- Choose one evening or one day sky as the film's own, and let the others only pass by.

## Faults already met

- **A frozen video.** Many small parts that each throw a soft shadow overload the graphics chip, and the recording stops moving. Draw a thing once and use it as a picture (`thing` and `sticker` do). The same goes for a new helper: one shadow for the whole shape.
- **Flashing skies.** When skies change quickly, only the colour may move: `style.js` brings them all to the same brightness, and `skyTo` finishes the new one on its own layer. Two half-transparent skies drawn one over the other dip dark in the middle, ten times a second.
- Clouds from plain noise look like fur or marble. They need round heaps in several sizes, light from above and a darker underside.
- Dots on paper that are too pale leave the page empty.
- A pill that shares a setting with the eyes: `open` belongs to the eyes, `room` to the pill.
- Too much bass. The source is warm in the middle; the kick is only felt.
- The helper hides what the arrows point at. It sits on the frame of a window, never inside it.
