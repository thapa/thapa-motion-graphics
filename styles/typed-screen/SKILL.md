---
name: typed-screen
description: 2D style of thapa-motion-graphics. Everything happens on one old bulging monitor, black or white. Sentences are typed, bent, measured and broken into a grid of tiny signs, then put back together. Dry, sharp, a little funny. Read only after the main menu, when this style was picked.
---

# Typed screen

**Feeling:** late at night in front of a screen. Dry humour, exact words.
**The eye follows** the cursor. It is always where the next thing will happen.

## Look

- One monitor for the whole film: a bulging glass, scan bands and a fine shimmer. Scenes are **either white or black**, and the switch between them is part of the rhythm.
- One picture idea at a time, in the middle. Colour is rare and hot: a flame, an eye, a ring of light, one orange button.
- Thin red boxes with small green corners and tiny coordinates, as if the screen were measuring its own letters.
- Pictures dissolve into a grid of small signs and come back (`resolve`, or `sym` and `cell` in `screen`).

## Lettering

One medium grotesque for everything, and a small monospaced face for figures and logs. No italics and no second voice: the joke is in the wording. Lower case is fine. Very large single words are drawn on the sign grid.

## Movement

- Words are typed at 11 to 34 letters a second. Slow typing means someone is thinking.
- Numbers roll like a counter (`roll`). Words bend on a bowl (`bend`) with every letter boxed.
- The same sentence keeps typing while the box around it changes: search, chat, forum, command line.
- Windows pile up faster than they can be read.
- The whole screen leans a few degrees when an interface is shown, and creeps closer all the time.

## In and out

Every scene has both, and the next one is arriving while the last one leaves.

- **In:** typed, rolled, or resolved out of signs.
- **Out:** deleted faster than it was typed, scattered into signs, or the window is closed. The cut between black and white is allowed, on the beat, and the sentence on it is already being typed or deleted.
- **Across:** the sentence, or the blinking cursor in the same place. While a line is being read the screen creeps closer and the cursor blinks, so it is never still.

## Scene changes

The picture breaks into coarse signs and the next one resolves out of them, in five steps. Or a hard cut from black to white. Never a slide.

## Rhythm and ending

**The sentence waits, the screen does not.** A line stays 1.5 to 2.5 s so it can be read, and in that time everything round it is swapped every .25 to .4 s: 25 to 39 new pictures in ten seconds, from the first second on. The pace drops only in the last third. 12 to 18 s in all.

- The same sentence goes on typing, letter by letter, while the window round it changes four to six times.
- The picture behind a short line goes blurred, sharp, signs, dark, one after the other, and the line never moves.
- Pages pile up within a second, one every tenth of a second, until they cover the sentence.
- A word is seen from far too close, then whole, then in signs: three pictures in .7 s.

How to build a run, tested: `const { i, t: u, all } = turns(t, from, .28)` picks the picture, and the sentence is typed with `all`, outside anything that is scaled, so it stands in exactly the same place through all of them. Going from box to box, change the distance each time (scale 1, then 1.9, then 1.2, then 2.3) and put a bright picture between two boxes: `ask` is always dark, so one box after another at the same size hardly shows, and words in it are always white. Best run so far: one short line over an eye out of focus, the eye sharp, the eye in coarse signs, a flame, the eye in fine signs, the eye from very close, .28 s each.

One word alone in the middle of the film as a pause, half a second and no more. End on white, the name typed small and then selected with a thin box.

**The last page asks something** (see "The last page" in the main skill). For example, the last sentence stays unfinished with the caret blinking, so that the viewer finishes it in their head. Find a new one for every film.

**Sound:** one machine left on at night, at 84 to 92 bpm. A mains hum in tune with the bass, a dry slow drum machine, a small chip melody. Touches: `keys` with the same number of letters and speed as `typed()`, `relay` for every change between black and white, `chatter` while the picture turns into signs, `roll` for the counter, `measure` for the boxes, `zap` when the box around the sentence changes, `window` for each page, `boom` for the giant word, `focus`, `line`, `error`, `pick`, `flame` then `blow`, `glow` for the ring. Put a `hush` of half a beat before the giant word: the hum stops too, and that is the loudest moment of the film.

## Parts

`load()` then `setup(S)`. Everything is painted inside `screen(k, t, q => { ... }, { ...LIGHT or ...DARK, bulge, sym, cell, letters, bands, moire, gain, glow, tilt })`. Fill a little past the frame, because the glass bends the edges inwards.
`typed`, `roll`, `bend`, `pick` (selection box), `arrow`, `ask` (`search`, `chat`, `forum`, `shell`), `page` (six invented web pages), `flame`, `halo`, `eye`, `picture` (any photo, best through signs), `resolve`, `word`, `mono`, `wide`.
Words that must stay perfectly sharp are drawn on `k` after `screen`.

## Make it a new film

- A new sentence that is typed again and again, and new boxes for it: a calendar, an invoice, a map search, a booking form.
- A new hot picture instead of the flame and the eye. A match, a traffic light, a sun, a red pen. Draw it bright on black, big and simple.
- The brand colour goes to `hot` through `load({ hot: '#...' })`, and to nothing else.
- Do not reuse the sample's blank page, its log, or the giant BUT.

## Faults already met

- **Learn speed, ins and outs from `example/film.js`, and the parts from `sample/film.js`.** In the example the sentence waits at one spot, drawn straight on the frame, while a new picture stands behind it every .36 s; the last page of the pile grows into the next thought. The sample is older and too slow, and some of its scenes have no in or out.
- `ask()` paints its own ground over everything. To have a picture round the field, clip to the field and call it inside that. Its field fits letters of about 69 px: scale it by size / 69.
- `page()` has its bars where a full-screen sentence stands. Behind a line, draw pages without words and leave the headline place empty.
- `resolve()` counts as a second picture. Use it for an arrival, not for every swap, or the film runs too fast.
- `typed()` hides the cursor once a line is fully deleted. Draw an empty line, `typed(k, t, '', …)`, to keep it blinking.
- Black to white changes count as flashes. Keep at least .4 s between two of them. The sample passes the check in both shapes.
- Too much `moire` hides small text. Below 30 px keep it under .3.
- Signs smaller than `cell` 12 turn to grey mush after the video is compressed.
- Coloured rings need a black middle at least as wide as the words.
