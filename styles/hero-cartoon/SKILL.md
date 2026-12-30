---
name: hero-cartoon
description: 2D style of thapa-motion-graphics. A small, warm, glowing hero in a deep night-coloured world, up against everyday troubles that all have faces. Loud, funny, quick, with a joke at the end. Read only after the main menu, when this style was picked.
---

# Hero cartoon

**Feeling:** a very short cartoon you watch twice. Big feelings, kind humour, a hero you are for from the first second.
**The eye follows** the only warm thing in the picture. Everything else is cooler or darker than the hero.

## Look

- One deep night colour fills the room: walls, floor and furniture are the same hue, only a little lighter or darker. The hero stands in its own glow.
- Everything is a rounded solid thing: light from the upper left, a big soft shade lower right, a thin cream line of light on the left edge. `solid()` does all three. No outlines, no flat icons.
- **Everything that is in the way has a face.** Big white eyes, tall dark pupils with two lights, coloured lids, thick brows, a drawn mouth. The mood is in the lids and brows.
- Three distances: near troubles large and blurred, cut off by the frame; the middle ones sharp and touching the hero; far ones smaller and a little soft.
- Once in the film everything turns: the night becomes hot rays round a ragged cloud, and the hero fills the frame.
- The last place is rich: a whole room with twenty things in it, and the troubles of the story lie about in it, beaten or asleep.

## Lettering

Almost none. Two or three signs in the whole film, one or two words each, heavy capitals on a flat board, lower or upper left. The story must work with all of them covered. If the topic needs sentences, choose another style.

## Movement

- Stretch before, squash after. Everything that lands is flat for a tenth of a second and rings out (`kick` in the sample).
- What hangs on the hero (cap, handle, hair) follows late.
- The hero looks at a thing before it arrives. Eyes first, then head, then body.
- Troubles arrive one to a beat, each from another side, and shake the hero a little.
- Never at rest: breathing, blinking, dust in the light.

## In and out

- **In:** the hero is born out of a thing of the topic (a sign, a light, a drop) that squeezes thin and pops open with sparks, or falls in and lands. Troubles fly in from outside the frame, turning, and ring out. Signs wipe open from their left edge.
- **Out:** troubles are thrown out of the frame or smashed by a ragged star. Signs close from the left. The hero leaves by rocket: crouch, stretch, gone.
- **Across:** the hero turns into its own flat colour, the colour fills everything, and a cloud-shaped hole opens in it on the next place (`hole`). Or a fast pan with the same hero in both pictures. Never a plain cut between two places, except when the hero shot out of the frame and flies into the next.

## Rhythm and ending

Measured on the source: 21 new pictures in ten seconds (17 to 26 is right), one or two in the first three, then more and more: 5 to 9 in every two seconds in the middle, and almost none in the last two. 12 to 18 s in all, 120 to 130 bpm. The slow start is part of the joke: a quiet hero alone in the dark, two looks, one wave. Then the first bump.

Story in five steps: alone, too much, enough, gone, and then something it forgot.

**The last page asks something** (see "The last page" in the main skill). In this style it is a joke that also asks: the hero has won, and one thing in the room looks at it, unimpressed. The sample's hero wakes the one it wanted to let sleep and the sign says "STILL UP?". For a real film the person's name or button takes the place of that sign. Find a new joke for every film.

**Sound:** a tiny cartoon orchestra. Parts: `dark`, `tiptoe` (plucked strings and a walking tuba), `crowd` (the same, fuller), `hold` (a string that tightens), `win`, `fly`, `lullaby`, `oops`, `hush`. Every action has its own sound exactly on it: `born`, `look`, `hello`, `gasp`, `moan`, `grr`, `cheer`, `gulp` for the hero (a voice without words), `fall`, `drop`, `buzz`, `land` with `i`, `ring`, `clink`, `heavy` for the troubles, `turn`, `burst`, `crouch`, `launch`, `smash` with `i`, `whip`, `sign`, and `snore`, `blinks`, `frown`, `sweat` for the end. A breath of silence before the first bump, before the launch and before the last look.

## Parts

`load()`, `setup(S)`, `paint({ hero, night, floor, block, edge, glow, win, cap, sign, sign2, wipe })` takes the person's colours in one call. `hero(k, x, y, s, { look, lid, brow, ba, mouth, shut, happy, hl, hr, sx, sy, r, legs, cap, sweat, flat, body })`, `critter(k, kind, x, y, s, { mood, look, soft, r })`, `solid`, `eyes`, `mouth`, `room`, `win`, `flight`, `trail`, `bang`, `feathers`, `sparks`, `moonMark`, `hole`, `sign`, `glow`, `dust`, `kf` for values with marks in time.
Moods: `mean`, `smug`, `plain`, `bored`, `scared`, `asleep`, `peek`, `yell`. Mouths: `smile`, `laugh`, `grin`, `grit`, `oh`, `wavy`, `smirk`, `frown`, `sleep`, `flat`.

Vertical: the hero at 65% of the height, troubles above and below it instead of left and right, signs at 17% and 75%.

## Make it a new film

- **Draw a new hero for the topic.** `body` is one closed outline, what is drawn on it, and what sits on its head: the example does it in ten lines with a school bag. The pillow with the nightcap belongs to the sample. The hero is what the person sells or stands for, never a person.
- **Draw the troubles of this topic** in `BODY`, six or seven, each a thing with one clear outline. A dentist gets a toffee and a drill, a bookkeeper a stack of receipts.
- Hero in the person's warm colour, or their strongest one; the night in its opposite. If their colour is cool, turn it round: a cool hero in a dark red or brown room.
- Change the order and the places. A shop front, a forest, a drawer from inside. The sample's room, crowd, burst, flight and bedroom are not a recipe: keep two or three of these parts at most and build the others new.
- What flies as confetti comes from the topic (feathers in the sample).

## Faults already met

- **Flashing.** Stars, rays, confetti and speed lines in one place pass the limit fast. Let every hit fall somewhere else in the frame, keep the moon out of the flight path, turn rays slowly, keep confetti in the colours of the ground, and use a darker colour for the wipe before a dark room.
- Confetti over the face hides the only thing that matters: draw it behind the hero, and in front only outside `clear`.
- A heavy thing on the head must leave the eyes free.
- Wings that beat at real speed flicker. Slow and see-through looks right.
- A face low on the body collides with pockets and seams. `face` in `body` moves it up.
- Only the hero is warm. One orange trouble in the crowd and the eye is lost.
- Never use anyone's mascot, and never a hero with antennae in a dark violet room: that is the source's own.
