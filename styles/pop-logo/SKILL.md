---
name: pop-logo
description: 2D style of thapa-motion-graphics. The brand's mark is pinned to the exact middle, engraved like an old print and outlined like a sticker, while twenty-five flat, loud worlds snap past behind it. One pop colour, black and cream, thick black type. Cheeky, very fast, then a sudden calm. Read only after the main menu, when this style was picked.
---

# Pop logo

**Feeling:** someone flips through a book of ideas with one finger on the logo. Cheeky, sure of itself, very fast, then calm.
**The eye follows** the mark in the exact middle. Same place, same size, always.

## Look

- One loud colour, near black, a very dark shade of the loud colour, cream and a pale blush. Flat full grounds. Only skies are blended.
- The mark is the richest drawing in the film: engraved, with lines that get thicker in the shade, two or three tones, and a white outline on dark or loud grounds. On light grounds only a thin dark line.
- Every world is one clear idea a child could name: a dock, three keys, a list, a sky, a sea at night, neon lines, orbits, a ring of friends, a phone, a wall of cut-out letters.
- The mark belongs to each of them: it is the last key, the row that is lit, the app in the dock, the sun of the orbits, the face on the phone.
- Small signs are solid and round, each in a colour of its own.

## Lettering

One bold grotesque. Short things people really say, right beside the mark, as if it said them. Letters switch on from left to right in .16 s. Once or twice words are bigger than the picture and run along its upper and lower edge (`tape`), and once they are cut out of newspapers (`ransom`). One screen has small type like a machine (`mono`).

## Movement

- **Snap, settle, hold.** Everything reaches its place within .2 to .3 s with a long soft landing (`E.out4`), and then hardly moves. No bounce, no drifting camera.
- Keys go down one after another and up together. A dock swells where a hand passes. A list rolls one row.
- The mark never moves until the very end.

## In and out

- **In:** a world cuts in on its knock with its parts already on their way: docks and pills open sideways out of the mark, rings open from .6 to 1, columns roll into place, words switch on.
- **Out:** the next knock takes it. That is the style, and it works because the mark stays and because inside each world everything has landed. Two worlds leave by themselves: the lit sea goes dark, and the wall of letters crumbles and falls, letter by letter.
- **Across:** the mark, in every single frame.
- **At the end** it moves for the first time: up, while the name comes under it.

## Rhythm and ending

A knock and a new world every .18 to .25 s, then .3, .4, .5: 25 to 27 new pictures in ten seconds, 13 to 15 in the first three. 6 to 12 s in all, and **the last quarter stands still**: name, one line or two, a row of small signs, a last short line in the loud colour. That calm is what makes the speed before it feel good.

**The last page asks something** (see "The last page" in the main skill). For example, in the row of small signs one is an empty outline, and the last loud line asks about it. Find a new one for every film.

**Sound:** no tune, no beat. One dry knock of wood and paper for every world, a deep one under every second or third, silence round them. Moods: `bare`, `low` (a floor that is only felt), `home` (a dark chord after the last hit). Touches: `hit` and `deep` (give `i`), `last` for the name, `roll` before a big one, `crumble` for falling letters, and small ones: `key`, `type`, `slide`, `lift`, `dot`. The last hit dies away for two seconds. Do not fill that silence.

## Parts

`load({ pop, wine, blush, cream, logo, dark })`, `setup(S)`, then draw on `k`.
Mark: `mark(k, x, y, h, { tone: 'pop' | 'ink', line })`, `ink` for the loud ground. Grounds: `fill`, `sky` (`dawn`, `dusk`, `blaze`), `world` (`sea`, `neon`, `orbit`, `halo`).
Words: `say`, `tape`, `column`, `ransom`, `mono`. Things: `dock`, `keys`, `ring`, `rows`, `phone`, `bar`, `seat`, `tile`, `sign`, lists `FRIENDS` and `PLACES`.
For vertical: words go under the mark, and `dock`, `keys` and pills take `stand: true` and become upright.

## Make it a new film

- **Their logo goes to `logo`** (transparent PNG or SVG), and `dark` is their version for coloured grounds if they have one. It gets the white outline by itself. Never redraw or engrave a client's logo. A plain flat logo works, but then the worlds must be richer.
- For someone without a logo, draw one thing of their trade and engrave it: `example/film.js` shows how to do that as an SVG, with dashed strokes as hatching.
- Their colour goes to `pop`. Give `wine` as a very dark shade of it and `blush` as a very pale one, and the skies follow.
- Choose 15 to 20 worlds and make at least four that only this topic has. A plumber gets pipes, a map of leaks and a tap, not a sea.
- Write what their customers really say for the words beside the mark.
- Do not reuse the sample's shell, its lighthouse, its list of voice notes or its lines.

## Faults already met

- A mark drawn too finely turns to grey at 190 px. Few lines, broad ones, and look at it at its real size.
- White signs need a dark tile. In a `ring` with `round: true` the tiles are white, so give them signs in strong colours as in `PLACES`. `FRIENDS` go without `round`.
- In vertical a wide dock leaves two thirds of the picture empty. Stand it up.
- An empty dark world with only the mark looks like a mistake unless a word stands beside it.
- Do not add a camera drift to make it "alive". Stillness after the snap is the style.
