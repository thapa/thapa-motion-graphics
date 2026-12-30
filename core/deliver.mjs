// What the person gets besides the scenes: the moving preview, the cover picture and the words to post. Called by studio.mjs.
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'; import { execFileSync, spawnSync } from 'node:child_process'; import path from 'node:path'; import { capture, ROOT } from './capture.mjs'; import { video } from './video.mjs';
export const SHAPE = { wide: 'landscape', tall: 'vertical', feed: 'feed' };
export const nameOf = st => (st.title || 'film').replace(/[^\p{L}\p{N} _-]/gu, ' ').replace(/\s+/g, ' ').trim() || 'film';
const ff = (a, o) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: ['ignore', 'ignore', 'pipe'], ...o });

// A half-size video with sound. Under the picture runs a strip with the scene number and the second, so the person can say "scene 3 is too slow at 6 s"
export async function preview({ dir, st, fmt, say }) {
  const to = path.join(dir, 'preview'), bare = path.join(to, `.${fmt}.mp4`); mkdirSync(to, { recursive: true }); let v = 1, out; do out = path.join(to, `${nameOf(st)} ${SHAPE[fmt]} preview ${v++}.mp4`); while (existsSync(out));
  const q = await video({ dir, fmt, out: bare, draft: true, say }), text = (s, x, more = '') => `drawtext=fontfile=core/fonts/InstrumentSans-Regular.ttf:text='${s}':fontcolor=white:fontsize=20:x=${x}:y=h-31${more}`;
  const strip = ['pad=iw:ih+44:0:0:color=0x1c1c1c', ...st.scenes.map((s, i) => text(`Scene ${i + 1}`, 18, `:enable='gte(t,${s.from})*lt(t,${s.to})'`)), text("%{eif\\:floor(t)\\:d}.%{eif\\:floor(mod(t*10\\,10))\\:d} s", 130), text('Preview, half size', 'w-tw-18', ':alpha=.6')].join(',');
  ff(['-i', bare, '-vf', strip, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', out], { cwd: ROOT });
  // every scene change as a strip of eight frames, a tenth of a second apart, to look at before the person sees anything
  const cuts = st.scenes.slice(1).map(s => s.from), sheet = path.join(to, `changes-${fmt}.jpg`), w = fmt === 'wide' ? 240 : 135;
  if (cuts.length) { const pick = cuts.map((c, i) => `[0:v]trim=start=${Math.max(0, c - .35).toFixed(3)}:duration=0.8,setpts=PTS-STARTPTS,fps=10,scale=${w}:-2,tile=8x1:padding=4:color=0x333333[c${i}]`); ff(['-i', bare, '-filter_complex', pick.join(';') + ';' + cuts.map((_, i) => `[c${i}]`).join('') + (cuts.length > 1 ? `vstack=inputs=${cuts.length}[o]` : 'null[o]'), '-map', '[o]', '-frames:v', '1', '-q:v', '3', sheet]); }
  const move = spawnSync(process.execPath, [path.join(ROOT, 'core/motion.mjs'), bare, '--quiet'], { encoding: 'utf8' }).stdout.trim(); rmSync(bare, { force: true });
  return { ...q, file: out, sheet: cuts.length ? sheet : null, move }; }

// The cover: one moment of the film at full size. Instagram shows only the middle 3:4 of it on the profile page
export const coverAt = st => Number.isFinite(st.cover) ? st.cover : (st.scenes[0].look?.at(-1) ?? st.scenes[0].from + .8 * (st.scenes[0].to - st.scenes[0].from));
export async function cover({ dir, st, fmt, out, scale = 1 }) { const tmp = out.replace(/\.jpg$/, '-%03d.jpg'); await capture({ dir, fmt, scale, times: [coverAt(st)], n: 12, out: tmp }); const made = tmp.replace('%03d', '001'); ff(['-i', made, '-q:v', '2', out]); rmSync(made, { force: true }); return out; }

// The words to post. The limits are where each app cuts the text off
const long = s => [...String(s || '')].length, links = /https?:\/\/\S+/g;
export function postFaults(st) { const p = st.post || {}, bad = [], tags = s => (String(s || '').match(/#[\p{L}\p{N}_]+/gu) || []).length;
  for (const k of ['instagram', 'linkedin', 'x', 'alt']) if (!String(p[k] || '').trim()) bad.push(`post.${k} is empty.`); if (bad.length) return bad;
  if (long(p.x.replace(links, 'x'.repeat(23))) > 280) bad.push(`The X text has ${long(p.x.replace(links, 'x'.repeat(23)))} characters, 280 fit.`); if (long(p.instagram.split('\n')[0]) > 125) bad.push('The first line for Instagram is longer than 125 characters: the rest hides behind "more".'); if (long(p.instagram) > 2200) bad.push('The Instagram text is over 2200 characters.');
  if (long(p.linkedin.split('\n')[0]) > 200) bad.push('The first line for LinkedIn is longer than 200 characters: the rest hides behind "see more".'); if (long(p.linkedin) > 3000) bad.push('The LinkedIn text is over 3000 characters.'); for (const [k, n] of [['instagram', 5], ['linkedin', 3], ['x', 1]]) if (tags(p[k]) > n) bad.push(`${k}: ${tags(p[k])} hashtags, ${n} are enough.`); return bad; }
export const postText = st => ['INSTAGRAM', st.post.instagram, '', 'LINKEDIN', st.post.linkedin, '', 'X', st.post.x, '', 'DESCRIPTION OF THE VIDEO (for people who cannot see it: paste it in the "alt text" field)', st.post.alt, ''].join('\n');
export function writePosts(dir, st, file) { mkdirSync(path.dirname(file), { recursive: true }); writeFileSync(file, postText(st)); return file; }
