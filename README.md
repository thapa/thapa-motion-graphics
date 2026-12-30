# Thapa Motion Graphics

A skill for Claude Code that makes short motion-graphics videos, about 6 to 40 seconds long, with their own music and sound. Every film comes in landscape and vertical, for Instagram, LinkedIn and X.

You choose from 18 styles. Each one has its own lettering, movement and sound.

## Install

```bash
npx skills add thapa/thapa-motion-graphics -g -a claude-code
```

Then start a new Claude Code session. The `-g` makes the skill available in all your projects. Leave it out to install it only in the project you are in.

You also need these on your computer:

- [Node.js](https://nodejs.org) 20 or newer
- [ffmpeg](https://ffmpeg.org/download.html)
- Google Chrome or Microsoft Edge

## Use

Type `/thapa-motion-graphics`, or just ask:

- "Make me a video about my bakery"
- "A 15 second reel that shows my work"
- "Which styles are there?"

The skill then goes step by step, and waits for your answer each time:

1. **Topic:** what is the video about?
2. **Style:** the four styles that fit best, moving in the chat.
3. **Idea:** three ideas to choose from.
4. **Scenes:** every scene as a picture, with its words, before any video is made.
5. **Preview:** a quick version with sound, to check the speed.
6. **Final files:** both videos, a cover picture and captions to paste.

You can also combine two styles in one video.

## 2D styles

<table>
<tr>
<td width="50%" valign="top"><img src=".github/previews/dot-and-ribbon.webp" width="100%" alt="Dot and ribbon: a short moving preview"><br><b>Dot and ribbon</b> · Calm<br>Warm paper, one hot colour. A dot travels, grows into the scene change and unrolls into a ribbon.</td>
<td width="50%" valign="top"><img src=".github/previews/logo-as-a-letter.webp" width="100%" alt="Logo as a letter: a short moving preview"><br><b>Logo as a letter</b> · Quick<br>A round logo never leaves the middle while words, patterns and landscapes snap into place around it. Fast.</td>
</tr>
<tr>
<td width="50%" valign="top"><img src=".github/previews/typed-screen.webp" width="100%" alt="Typed screen: a short moving preview"><br><b>Typed screen</b> · Quick<br>Everything happens on one old bulging monitor. Sentences are typed, bent and broken into tiny signs. Dry and sharp.</td>
<td width="50%" valign="top"><img src=".github/previews/halftone-brand.webp" width="100%" alt="Halftone brand: a short moving preview"><br><b>Halftone brand</b> · Quick<br>One blue. Real places printed in fine dots spin past a small mark, then the product unfolds from it, card by card. The most complete one.</td>
</tr>
<tr>
<td width="50%" valign="top"><img src=".github/previews/photo-collage.webp" width="100%" alt="Photo collage: a short moving preview"><br><b>Photo collage</b> · Lively<br>Many real photos on white paper, a giant word things climb on, and one marker line that leads the eye. Warm and quick.</td>
<td width="50%" valign="top"><img src=".github/previews/pop-logo.webp" width="100%" alt="Pop logo: a short moving preview"><br><b>Pop logo</b> · Lively<br>An engraved mark is pinned to the middle while loud flat worlds snap past behind it. Very fast, then suddenly calm.</td>
</tr>
<tr>
<td width="50%" valign="top"><img src=".github/previews/soft-mascots.webp" width="100%" alt="Soft mascots: a short moving preview"><br><b>Soft mascots</b> · Lively<br>Small glowing characters with two dot eyes on bright colour that melts into white. Each one is a feeling or a task. Warm and quick.</td>
<td width="50%" valign="top"><img src=".github/previews/blueprint-lines.webp" width="100%" alt="Blueprint lines: a short moving preview"><br><b>Blueprint lines</b> · Quick<br>Fine drafting lines on paper or deep green-black. Buildings, plans and maps draw themselves around a mark that stays put. Exact and quick.</td>
</tr>
<tr>
<td width="50%" valign="top"><img src=".github/previews/icon-family.webp" width="100%" alt="Icon family: a short moving preview"><br><b>Icon family</b> · Lively<br>Everyday things that all have the same two eyes, in one very bright colour with black and white. Funny, warm and very clear.</td>
<td width="50%" valign="top"><img src=".github/previews/pixel-type.webp" width="100%" alt="Pixel type: a short moving preview"><br><b>Pixel type</b> · Quick<br>One strong blue and a sticker that never leaves the middle. Letters and pictures are built from square dots, and the whole world changes around it. Bright and quick.</td>
</tr>
<tr>
<td width="50%" valign="top"><img src=".github/previews/molten-light.webp" width="100%" alt="Molten light: a short moving preview"><br><b>Molten light</b> · Quick<br>One hot colour of light on black, as silk, hair, glass and liquid, with a small mark and few words. The fastest pictures, the quietest feeling.</td>
<td width="50%" valign="top"><img src=".github/previews/spotlight-stage.webp" width="100%" alt="Spotlight stage: a short moving preview"><br><b>Spotlight stage</b> · Lively<br>A black stage, two soft beams and one white figure that presents everything. Cards fan out behind it, and bright app pages come in between. Sure and quick.</td>
</tr>
<tr>
<td width="50%" valign="top"><img src=".github/previews/desktop-companion.webp" width="100%" alt="Desktop companion: a short moving preview"><br><b>Desktop companion</b> · Calm<br>A small helper with a face lives on somebody's computer, among real clouds, windows that work and two talking arrows. Warm, and the calmest of the 2D styles.</td>
<td width="50%" valign="top"><img src=".github/previews/hero-cartoon.webp" width="100%" alt="Hero cartoon: a short moving preview"><br><b>Hero cartoon</b> · Lively<br>A small glowing hero with a big face in a deep night world, teased by everyday things that all have faces, until it has had enough. Loud, funny and warm.</td>
</tr>
</table>

## 3D styles

<table>
<tr>
<td width="50%" valign="top"><img src=".github/previews/dotted-world.webp" width="100%" alt="Dotted world: a short moving preview"><br><b>Dotted world</b> · Lively<br>Solid 3D objects seen only as points of light on a fine grid, in deep blue air. Words are typed behind a bright block. Precise.</td>
<td width="50%" valign="top"><img src=".github/previews/halftone-objects.webp" width="100%" alt="Halftone objects: a short moving preview"><br><b>Halftone objects</b> · Quick<br>Real 3D objects printed as dots in black, one electric blue and white. They float around big words while a four-part mark fills up step by step. Bold and modern.</td>
</tr>
<tr>
<td width="50%" valign="top"><img src=".github/previews/neon-edge.webp" width="100%" alt="Neon edge: a short moving preview"><br><b>Neon edge</b> · Calm<br>Nearly everything is black. One light runs round the thing that matters, on flat frames and on dark screens in space. Late and sharp.</td>
<td width="50%" valign="top"><img src=".github/previews/cinematic-screens.webp" width="100%" alt="Cinematic screens: a short moving preview"><br><b>Cinematic screens</b> · Lively<br>A product filmed like a feature film: dark places, one hot light, glossy screens and real camera focus.</td>
</tr>
</table>

**Quick, Lively and Calm** say how often the picture changes.

Not built yet: Travel cartoon (2D), Product depth (3D), A world per beat (3D), Real objects (3D).

## Update

```bash
npx skills update thapa-motion-graphics -g
```

<details>
<summary>Install with git instead</summary>

Mac, Linux or Git Bash:

```bash
git clone https://github.com/thapa/thapa-motion-graphics.git ~/.claude/skills/thapa-motion-graphics
```

Windows PowerShell:

```powershell
git clone https://github.com/thapa/thapa-motion-graphics.git "$HOME\.claude\skills\thapa-motion-graphics"
```

</details>

## Good to know

- The films are drawn in Chrome on your own computer and joined by ffmpeg. A finished video takes a few minutes.
- It was built and tested on Windows 11. Mac and Linux should work, but have not been tested yet.
- The brands, people and stories in the previews are invented.
- The fonts are open fonts under the SIL Open Font License, and 3D uses [three.js](https://threejs.org) under the MIT License. Their licence texts are beside the files.

## Licence

[MIT](LICENSE). You may use, change and share this skill, also for paid work, as long as you keep the copyright notice. The fonts and three.js keep their own licences.
