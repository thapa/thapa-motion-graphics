# Sound

Every film makes its own sound from numbers, so there is no licence to clear. Each style has its own instruments and its own touches in `styles/<id>/sound.mjs`: that is half of why two styles feel different. Never borrow another style's music.

## Match the character first

The music is judged before the pictures are. Before writing a note, say in one line how the film moves, then make the sound agree on five points: how fast it **feels** (a film that glides wants half speed, one deep hit a bar, even when the ticks run fast), how much **space** there is between hits, where the **biggest hit** falls (on the moment the product or main point appears, with a thinner sound before it), how **bright** it is, and whether the chords are **warm or dark**. A steady drum on every beat under slow, gliding pictures is the usual mismatch.

## Pick the beat first

Choose the tempo before writing scene times, then put every scene change on a beat: `const b = n => n * 60 / BPM`. Cuts that land on the beat make plain pictures feel directed. Cuts that miss it make good pictures feel loose. A calm style without a beat (Dotted world) is the exception: there, the chord changes at the cut.

Words change on whole beats. The pictures swapped behind them change on half and quarter beats, so quick films need no quicker music. Not every swap makes a sound: give the first and the last of a run a touch, and let the drums carry the ones between.

If a finished film misses the beat, `onBeat(pairs, film)` in `core/time.mjs` stretches time a little between scenes. Keep each stretch under about 25%.

## sound.mjs in the film's folder

- `parts`: `[second, mood]`. `thin` for the hook, `build` for the context, `full` for the content, `rest` for a scene that must be read or felt, `hush` for the held breath before the landing, `home` for the ending: it plays the chord everything was heading to.
- `cues`: `[second, touch, { options }]`. One for each thing that lands, opens, types, presses or passes. `node core/studio.mjs touches <style>` lists them. A guest style's touch is written `'dotted-world:light'`.
- `seed`: another number gives another tune in the same style. **Change it for every film**, or films by the same person will share a melody.
- `key`: moves the whole film up or down in semitones.

## What makes it sound made, not added

- The touch and the thing it belongs to start on the same frame. A sweep that leads into something ends on it.
- Scenes are heard coming and going: a soft rise that is full when the thing has landed, a soft fall when it leaves, moving to the side it leaves by.
- Not everything speaks. If two things happen together, only the one the eye follows makes a sound.
- Repeated things climb or vary (`i`), never repeat exactly.
- Leave one real silence, just before the name or the main point.
- Let the ending ring at least 2.5 s.

## Check

`node core/studio.mjs sound <folder>` makes only the sound, in seconds. `node core/listen.mjs <file>` shows how deep to bright it is and its level every half second: steps of 10 dB and more mean there is space, a flat line means a wall of sound. You can measure sound but not hear it: say so, and ask the person to play it once with the volume up. `render` checks loudness, peaks, length, black frames and stretches where nothing moves.
