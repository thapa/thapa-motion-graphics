---
name: halftone-brand
description: 2D style of thapa-motion-graphics. A whole brand film in one blue. Real places printed in fine dots run past a small mark, slower and slower like a wheel, then the product is shown in clean cards, trees, boards, charts and phones on waves of dots. Confident, complete, made for launches and product stories. Read only after the main menu, when this style was picked.
---

# Halftone brand

**Feeling:** a young company that has thought of everything. Big, clear, optimistic.
**The eye follows** the small mark in the middle. In the first part the world turns round it, in the second it becomes a part of everything the product does.

## Look

- One strong blue with its family: night, navy, blue, pale blue, ice. No other colour anywhere, not even in photographs.
- **Everything that is not type or a card is printed in dots.** Places are printed over a full picture, so detail stays and the dots are only seen up close. Rings, waves and glows are nothing but dots that get larger and smaller.
- Real places and things with depth, sky and weather: a peak, a bridge, a lighthouse, a building site, gears. Shown from low down, the subject beside the middle, so the mark stands on calm sky.
- Flat worlds between them: squared paper with a measure, a ring chart, a night chart, giant cut-off words, the mark so near that it is only a shape.
- Product things are clean: white or navy sheets with round corners, one thin sign, one line of text, a soft blue shadow.

## Lettering

One modern grotesque in medium weight, tight. Navy on ice, white on blue. Words come up from under their own line letter after letter (`lift`). One word in a sentence may be searched for on a drum (`roll`). What a person writes is typed, with the bar.

## Movement

- **First the wheel, then the machine.** In the wheel each picture comes a little too near and settles, while the mark turns by one step with every hit. In the machine nothing cuts: one thing turns into the next.
- Things start from rest, are quickest in the middle and land long (`soft`). A press is always shown: pointer, dip, thin ring.
- The camera steps back to show more, or closes in to change the subject. Waves never stop flowing, slowly.

## In and out

- **In:** a card slides in or rises, rows and chips land one by one on the beat, a line draws itself, a tree grows its branches from the mark, letters rise.
- **Out, and across at the same time:** the word it was looking for becomes a disc that floods the picture. A card folds into a button. The button grows a tree. The branches fly up and are the heads of a board. A card becomes the whole page. The chart turns out to be on a phone. Day turns to night out of a switch. Everything runs into the mark. One word of the line becomes a key, and the key becomes the page.
- Plan these hand-overs before anything else. **Every scene must be the inside, the outside or a part of the one before it.** If a scene needs a cut, it is in the wrong place.
- Only the wheel cuts, on its clicks.

## Rhythm and ending

The wheel: about 23 pictures in six seconds, gaps from .18 s growing to .5 s, 17 or 18 in the first three seconds. Then a beat at 120 to 125 bpm carries the rest: a new picture every beat or two, 28 to 32 in ten seconds over the whole film. Every scene change sits on a beat. 18 to 28 s in all: this is the longest style, for a story with a product in it. Before the end the two-line thought, the name typed, then three or four words on blue waves.

**The last page asks something** (see "The last page" in the main skill). For example, the line is typed with one word missing and the caret goes on blinking in the gap, on the blue waves. Find a new one for every film.

**Sound:** the wheel has only clicks, metal and wood, a little heavier each time. Then a round, deep house beat walks in under the first sentence, is complete when the product appears, and grows to the last word. It stops at once. Moods: `wheel`, `enter`, `full`, `lift` (thinner, for the name), `end` (one last hit). Touches: `wheel` (give `i` and `w`, its weight), `type`, `press`, `slide`, `open`, `pop`, `card`, `climb`, `flick` for a switch, `gather`, `fall`, `key`.

## Parts

`load({ logo, ink, flat, blue, navy, night, ice, mist })`, `setup(S)`, then draw on `k`.
Places: `place(k, name, { t, zoom, off })` with `peak, bridge, light, wind, rocket, site, temple, arches, gears, parts`, and `shot(name, w, h, { x, y, zoom })` for small pictures. They are built in `places.js` as lit 3D scenes; add your own there.
Dots: `rings`, `waves`, `deep`, `bands`. Mark: `mark`, `bloom`, `close`, `plan`.
Words: `lift`, `say`, `roll`, `typed`, `giant`.
Product: `sheet`, `chip`, `sign`, `pointer`, `ping`, `donut`, `graph`, `climb`, `pills`, `dock`, `tiles`, `phone`, `board`, `tree`, `toggle`.

## Make it a new film

- **Show their product, not ours.** Rebuild their real screens with `sheet`, `board`, `phone` from what they give you. Real names, real numbers, or none.
- Their logo goes to `logo`; `ink` is the version for light grounds. With `flat: true` a logo of one colour is tinted white, navy or blue. Only do that if their rules allow it.
- Their colour goes to `blue`, with a very dark `navy` and `night` and a pale `ice` and `mist` of the same hue. The dots, waves and places follow. Charts use `SHADES`: give `donut` its own `cols`.
- **Build at least three new places for the topic** in `places.js`: a harbour, a kitchen, a stadium, a greenhouse. A photograph of theirs can also be printed. Ask before generating any.
- One story in one sentence, and one object that is in every scene (in the sample: a treehouse). Without it this style turns into a list of features.
- Do not reuse the sample's nut, its treehouse, its board or its order of hand-overs.

## Faults already met

- The mark disappears on snow, stone and cloud. Put it over sky, and take navy on light places.
- Dark and light pictures in turn flash. The order of the wheel was searched with that in mind: first a run of blue, then dark, then light. Check `flash.mjs` whenever the order changes.
- Steam and cloud made of balls look like rocks. Use many soft pictures.
- Rings that start at the mark swallow it. Leave a calm field round it.
- Thick petals make the flower look like a machine part. Thin outlines, the brightest inside.
- Every place has two cameras in `places.js`, one for each shape. In vertical, look further up, so the mark stands on sky there too, and keep dark things such as a train or a crane from passing behind it.
- Things that keep moving behind words should move slowly. The wheel is fast, the machine is calm: if `motion.mjs` gives a middle above 2.1, slow the parts, rings and waves, not the changes.
- The mark travels first, the word starts when it has arrived. Together they cross each other.
- A dense chart seen from very near flickers. Keep its blocks pale until the camera has stepped back.
- When a flat blue becomes waves, let the waves grow in. In one frame it is a jump.
- In vertical, cards go under each other, the board gets its name under its sign, and only one phone is shown, larger.
