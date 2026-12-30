---
name: logo-as-a-letter
description: 2D style of thapa-motion-graphics with one or two moments of real 3D. A round logo never leaves the frame while words, patterns, landscapes and objects snap into place around it, one per beat. Fast and graphic. Read only after the main menu, when this style was picked.
---

# Logo as a letter

**Feeling:** a poster that keeps changing. Bold, exact, fast, confident.
**The eye follows** the round mark. It stays in the middle and everything else is built around it.

## Check first

It needs a mark that can stand for a letter o, or a round object from the story (a clock, a coin, a button, a wheel, a plate). Put a client's logo file in a round frame; never redraw it. If neither exists, recommend another style. Choose words that contain an o where the mark can sit.

## Look

- Hard, flat grounds that swap whole: paper `#f0efe9`, hot orange, ink black, a warm night with a glow behind the mark, one peach gradient. `ON` holds how the mark is coloured on each. For a brand colour call `load({ hot: '#17a673' })`: every ground, glow, mark, the cone and the landscape follow it. Pass any warm colour you add yourself through `own(colour)` so it follows too.
- Grain at about .07, no more.
- Patterns are made from the mark itself: a wall of small marks, a tunnel of its own rings, a ring of ticks, giant slices.
- One drawn landscape with the mark as its sun or moon. One moment of real 3D where the mark turns out to be an object.

## Lettering

Drawn from circles and sticks in one stroke width (`stick`, `measure`, `word`), so the mark is always exactly one letter. Lower case. Small text is a plain grotesque with one hot phrase. Add missing letters to the alphabet in the same way: circles, sticks, and nothing else.

## Movement

- **The mark ticks.** On every beat it turns and lands clean, like a clock (`tick`). It never drifts.
- Letters shoot out from behind the mark and it slides to its place in the word.
- Big shapes slide, then lock with no bounce.

## In and out

Every scene has both, and the next one is arriving while the last one leaves.

- **In:** letters come out from behind the mark, shapes slide and lock.
- **Out:** the word slides back behind the mark, or the mark turns and the ground goes with it.
- **Across:** the mark, always in its place. In the bursts a ground may be cut on the beat, that is the style. The slow scenes that carry the message always have a full in and out, never a cut on both sides.

## Scene changes

Straight cuts on the beat, because the mark in the same place holds the film together. Now and then a full circle of colour covers the frame, or the camera pushes through the mark.

## Rhythm and ending

Bursts, then rest. An opening burst of three to five grounds of about a third of a second (one beat, then steps of three quarter-beats), four words of about .42 s, then a scene of 1.5 to 2 s to breathe and carry the message, then a short second burst. 28 to 44 new pictures in ten seconds: even in the scene that breathes, something large changes round the mark every half second. 10 to 16 s in all. End: the name forms from behind the mark, one small line pops in word by word, and the mark keeps ticking for 2.5 s.

**The message lives in the slow scenes.** The bursts are energy only, so never put something people must read there.

**Flashing is this style's risk.** Order the grounds from dark to light instead of jumping back and forth, keep patterns nearly still, and run `core/flash.mjs` after every change to a burst. Rays, tunnels, big letters that slide far and big rotating marks are the usual cause.

**The last page asks something** (see "The last page" in the main skill). For example, the small line is a question with a gap in it, and the mark ticks in the gap as the missing letter. Find a new one for every film.

**Sound:** a machine in perfect time at about 135 to 145 bpm. One beat is one word; a quarter beat is the grid for every cut. Touches: `ticks` wherever the mark turns, `ground` on each new ground, `word`, `open` and `close` around the 3D moment, `chatter` for noise, `lock`, `check`, `letter`. The kick stops for the 3D moment and the landscape, returns for the last burst, and a `hush` of half a beat comes before the name.

## Parts (`style.js`)

`load({ hot })` `own` · `mark` `tick` · `measure` `stick` `word` `tagline` `ui` · `fill` `night` `peach` `paperGrain` · `ticks` `rays` `tunnel` `slices` `wall` `rows` `check` · `setup3d` `cone3d` `dunes`.

## Make it a new film

- Pick a different landscape and a different 3D object: a sea with the mark as moon, a city at night, a stack of coins, a spool, a bell, a turntable. `cone3d` and `dunes` belong to the sample.
- The noise scene (`rows`) should be the viewer's own noise, in their words, or not be there.
- Do not reuse the sample's order, words, circle card or dunes.

## Faults already met

- **Learn speed, ins and outs from `example/film.js`, and the parts from `sample/film.js`.** In the example the mark stands in the exact middle through the burst, then becomes the sun on a horizon, and every new sky opens out of it. The sample is older and too slow, and some of its scenes have no in or out.
- `word()` centres the word, so the mark slides sideways. In a burst keep the mark still and build the letters round it, as the example does with `letters()`.
- Start the letters about .06 s before the cut. Letters that start exactly on it leave one frame of bare ground, which counts as a flash.
- Put the grounds in order from dark to light, with one drop back to night. Jumping between them at random flashes.
- `ON.hotmark` loses its ring on a hot ground. Use `ON.ink` there.
- On vertical, size words from the frame width: `xh = W * .86 / measure(w).w`.
- Rotating 3D rings show their inside: light it, or it goes black.
- Draw landscapes as layered shapes in 2D. A raymarched version had jagged edges.
