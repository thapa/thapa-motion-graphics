---
name: dotted-world
description: 3D style of thapa-motion-graphics. Solid objects seen only as points of light on a fine grid, in deep blue air with one glowing edge. Words are typed behind a bright block that runs ahead of them. Calm and precise. Read only after the main menu, when this style was picked.
---

# Dotted world

**Feeling:** quiet, deep, exact. A lesson told by someone who knows the subject.
**The eye follows** the bright block that types the words, then the object the words are about.

## Look

- Near-black navy air with light pouring in from **one edge**: white, pale blue, strong blue, indigo, navy. Bottom edge for the first scenes, top edge later, so the film feels like it is going down into something, or rising.
- Glass shapes lie in that light. One kind per scene: `planes`, `chevron`, `fan`, or `arc` for a curved road. `burst` is bent light through slats, for the opening.
- Objects are real 3D geometry, drawn as a fixed grid of small signs that change with brightness: dot, small plus, full plus, ring. The far side falls to black. **Light every object from one side**: evenly lit ones go flat.
- Behind an object, sometimes one giant faint italic numeral or symbol (`numeral`).
- White type. The only strong colours are the block's blues.

## Lettering

A regular-weight grotesque, with a condensed serif italic for the turn: `Same *key.*`. Always typed (`type`): a solid block covers the next few letters, shows them faintly inside, and leaves clean words behind. The same block eats them on the way out. Three sizes: very large for two or three words, large for a heading, small for the line under it. Vary the place: centre, left of the object, bottom right.

## Movement

- Everything turns or drifts slowly, always. Objects come apart along clean lines and hang there.
- An object can be printed from the bottom up (`rev`), with a bright line where it is being made.
- The first line may start giant and pull back to small.
- No bounce on objects. Weight, not play.

## In and out

Every scene has both, and the next one is arriving while the last one leaves.

- **In:** lines are typed, objects are printed from the bottom up or swim up out of the dark.
- **Out:** the words are eaten letter by letter, the object comes apart or dims.
- **Across:** the light. It moves to its next place while the old object is still leaving and the new one is already forming.

## Scene changes

Words are eaten, the object fades (`dim`), the light changes edge or shape, and the next object is already arriving. Quiet cuts, never wipes or flashes.

## Rhythm and ending

3 to 5 s for a thought, 25 to 45 s in all: this style explains. **Calm words, busy light**: 17 to 26 new pictures in ten seconds. Within one thought the object is made, turns, comes close, comes apart and is lit from another side, so something large is different every half second. An object that only turns slowly on the spot for 3 s is too little. End with a field of small objects drifting around one line, then hold 2.5 s or more.

**The last page asks something** (see "The last page" in the main skill). For example, in the field of small objects one place is free, only its outline glows. The one line asks about it. Find a new one for every film.

**Sound:** a deep, still place, without a beat to follow. Each scene brings one slow chord, with glass notes like points of light. Touches: `type` and `erase` for every line, with the same number of letters and speed as the picture, `print` while an object is made, `apart`, `light` for things that switch on one by one, `heavy`, `turn`, `pass`, `close`, `dawn` when the light changes. It resolves from minor to major on the last line.

## Parts

`style.js`: `load`, `setup(S)` (call both), `add(...objects)`, `world(k, t, { light, show, camera, sun, amb, lum, rev, dim, numeral, seed, quiet })` draws air and objects, `type`, `widthOf`, `sweep`, `small`, `numeral`. For building: `solid`, `box`, `cyl`, `group`, `stone`, `hole`, `lamp`, `G` (three.js).
`objects.js`: `padlock`, `key`, `town`, `rings`, as examples of the right amount of detail.

`quiet: [x, y, half width, half height]` makes the grid step back behind words. Use it whenever small text sits on an object.

## Make it a new film

- **Build new objects for the topic**, from big simple volumes, strong steps and open gaps. Detail smaller than about 40 px disappears. Ideas: bridge, water tank, scales, dam, ladder, satellite, bakery oven, stadium, gears, staircase, ship.
- The numeral must be a true number from the story, or absent.
- For a brand colour call `setup(S, { hue })`: 0 is blue, .5 violet, -.55 teal, 1.1 plum. The air and the typing block turn together. Stay between those: warm air loses the calm.
- Do not reuse the sample's padlock, keys, street or vault, or its order.

## Faults already met

- **Learn speed, ins and outs from `example/film.js`, and the parts from `sample/film.js`.** In the example one typed line waits in the centre while the lantern is lit, seen from below, comes apart and becomes a city; its lamp shrinks into the first lit window, and the camera leaves through that window. The sample is older and too slow, and some of its scenes have no in or out.
- A cut counts as one new picture, a camera move of half a second as two or three. If a film is too fast, take out short light changes first.
- `dim` and `rev` act on everything at once; no single object can fade. `light.top` is a switch: lower `level`, flip it, raise it again. `level` near 0 still leaves a white band at the lit edge.
- `pools` at 1 makes glowing things patchy, about .4 is right. Shadows reach about 7 units from the centre.
- An `InstancedMesh` with no instances crashes. Give it at least one.
- Light on a face seen square-on turns it into one flat tone. Turn the object, or lower `amb`.
- Two words at the giant size is the limit on vertical. Check with `widthOf`.
- In a type line, put full stops inside the asterisks: `*door.*`.
