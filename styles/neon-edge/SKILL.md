---
name: neon-edge
description: 3D style of thapa-motion-graphics. Nearly everything is black. One light runs along rounded borders, warm on one side and violet on the other, on flat frames and on dark screens tilted in space. Late, sharp, expensive. Read only after the main menu, when this style was picked.
---

# Neon edge

**Feeling:** a city from a car at night. Late, quiet, sharp.
**The eye follows** the lit frame. Whatever it goes round is what matters now. It hops, grows, tilts and finally holds the name.

## Look

- Black, truly black, for at least 80% of every picture. No grey panels and no coloured backgrounds.
- One light on a thin rounded border: cream and amber at the top left, violet and blue at the lower right, pink between. It is brightest in two opposite places and thin elsewhere, and it moves.
- A soft glow around the light, never a filled disc. When a border leaves the picture, its glow leaves with it.
- Black is not the same as empty. A row of choices runs past both edges, a screen is so close that three of its sides are cut off, a wave of dots crosses the whole height. Small things alone in the middle belong to one or two quiet scenes.
- Product screens are dark slabs in real space, seen at an angle. Their pictures are dim and only their edges are lit. One card may lift out and get its own light.
- Colour comes from the light and from small pictures on the screens. Green and red only for figures.

## Lettering

One technical sans in medium weight, white. Newest letters are still pink and out of focus. The important phrase keeps the warm to violet light in it. Captions sit in the black beside or below a screen, never across its edge.

## Movement

Smooth and clean is half of this style. It glides, it never hops.

- Everything starts softly, is quickest in the middle and has a long quiet end: `G.glide` for things that travel, `G.land` for things that arrive, `G.leave` for things that go. No springs, no overshoot, no jump in one frame.
- Nothing ever stands completely still. A line that has landed keeps sinking back or coming closer by a hair (`view`), the light keeps creeping round its frame, the camera keeps drifting.
- Give a camera, a frame or a light one curve through the whole film (`track`), not one move per scene. Then there is no point where it stops and starts again.
- Letters float up one by one out of a blur, .6 s each, close behind one another (`say`).
- The frame glides along a row or a column of choices, and the picture comes closer all the while (`row`, `column`).
- A huge figure breaks into points of light as a wave passes (`dotWord`), and one figure rolls over into the next (`roll`).

## In and out

Every scene has both, and the next one is arriving while the last one leaves.

- **In:** the light draws itself round a frame from its two bright points (`neon` with `on`). Letters float up. A screen rises from below while the camera comes down to it. A spark falls in and the mark grows out of it.
- **Out:** letters float on and dissolve in the order they came. The frame opens past the edge of the picture. The camera slides away sideways. The light is wiped off again (`off`).
- **Across:** the light. It is the same light all the way through and only changes shape: a word's frame, the rim of a screen, a key, a corner, the whole picture, a button (`morph`). One card can grow until it is the next screen.
- **Words never cross words.** Let light and objects of two scenes overlap, but start a new line only when the old one is gone from that place, about half a second after its `out`.

## Scene changes

There are no cuts. At any moment something of the old scene or something of the new one is moving, and the picture is never completely black for more than .2 s. Plan each change as: what leaves, what stays lit, what arrives, and which way they move. If the camera leaves to the right, the next thing comes in from the right.

## Rhythm and ending

2 to 4 s a scene, 26 to 34 s in all, slower than most styles: 7 to 12 new pictures in ten seconds, bunched where a screen arrives, with long glides between. The opening is quiet and nearly empty, and the first product screen is the moment the film opens up. It ends with the light closing round a pill with the last words, under the mark and name.

**The last page asks something** (see "The last page" in the main skill). For example, the light runs round the pill and stops just before it closes. Inside stands a question or an invitation. It closes when the address arrives. Find a new one for every film.

**Sound:** a warm, wide room late at night. Written at 132 to 146 bpm but felt at half that: one long deep hit on the first beat of a bar, then space. Very fine ticks run far above it, never two alike. Chords are warm and open, major, with a soft plucked line and long echoes. **Space is the character**: the level should fall and rise by 10 dB and more within a bar. Moods: `thin` (chord, a bell, a few ticks, no deep hits) for the start, `build` to lead in, `full` from the first product screen, `rest` for a breath, `home` for the name, `hush` before both the first screen and the name. The deep hit and the arrival of the first screen fall on the same beat.
Touches: `come` and `go` for every scene that arrives and leaves, with the same length as the move and `side` towards the edge it uses. `run` is an electric hum that follows the light, so give it the same length and direction. `hop` when the frame reaches its next word, `grow` when it becomes the edge of the picture, `ignite` when the name lights up, `dots` for the wave, `blur` for letters, `scene` for a landing, `lift` for a card, `bars` (`fall: 1` when a figure drops), `good`, `press`, `drag`, `out`.

## Parts

`load()`, then `setup(S)` for the screens. Every picture starts with `begin(k, S)` and finishes with `end(k, S, t)`, which adds the glow.
Time: `G.glide`, `G.land`, `G.leave` are the curves; `track(t, [[time, value or [values]], …])` is one smooth curve through many moments; `view(k, { x, y, z }, draw)` slides or scales a whole flat scene with its glow.
`frame(x, y, w, h, r)` gives a border, `neon(k, border, { run, on, off, a, base, spread, twin, w })` lights it. `run` is where the light is, from 0 to 1 around the border; `on` draws it, `off` wipes it away. `morph(a, b, u)` is the border between two borders.
`say` (with `out`), `text`, `roll`, `dotWord` (with `turn`), `row` and `column` (with `each`, so every choice arrives by itself), `sign`, `glowSign`, `halo`, `lit` (the light as a colour for shapes), `lightLayer` (draw there and it glows).
Screens: `screen(w, h, px)`, `.paint(q => ...)`, `.set({ lamp, low })`, `.rim()` gives its border as the camera sees it, ready for `neon`. `shoot(k, S, { show, at, look, roll, aper, focus })` films them. `ui` has `slab`, `chip`, `card` and `badge`.

## Make it a new film

- Paint the person's real product on the screens, from their screenshots or rebuilt from them. Big text only: it is seen at an angle.
- The light may take the person's colours through `load({ ring: [...] })`. Keep it going from warm to cool.
- Find the topic's own row of choices. The joke or the point is in which one the frame picks.
- Do not reuse the sample's clock, its Wait, Pray, Hide, Ship row, or its deploy screens.

## Faults already met

- Soft discs of colour look cheap. Keep `halo` under .3 and larger than 700 px, and place it where a light really is.
- Captions across a lit edge cannot be read. Move the camera's look point down to lift the screen above them.
- When a card lifts out, the focus must go with it (`focus` is its distance to the camera), or the one thing that matters is the blurred one.
- A first version had good single pictures but felt like slides: only one scene was drawn at a time, so each was there at once and cut off at once. Draw every scene that is on the way in or out, not only the current one.
- Springs and quick hops looked nervous beside this light. Glide.
- A steady drum on every beat and dark minor chords made it heavy. The room, the warmth and the silence between two deep hits are what make it expensive.
- Overlapping two scenes put new words on top of old ones. Only light and objects may overlap.
- In a vertical film a wide screen shows only a part. Let the camera travel along it, from the cause to the result.
- Black needs a trace of moving grain, or the glow shows stripes in the finished video.
