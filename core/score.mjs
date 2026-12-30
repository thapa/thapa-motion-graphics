// Turns a film's sound.mjs into one sound file. The leading style writes the music and owns the touches; a guest style's touch is called as 'guest-id:name'.
import { existsSync, readFileSync } from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { tape } from './sound.mjs';
const ROOT = path.join(import.meta.dirname, '..'), load = f => import(pathToFileURL(f).href + '?' + Date.now());
export const length = dir => +(readFileSync(path.join(dir, 'film.js'), 'utf8').match(/dur:\s*([\d.]+)/)?.[1] || (() => { throw Error('In film.js write the length as a plain number, like dur: 18.4'); })());
export async function score(dir, out, only) {
  const f = path.join(dir, 'sound.mjs'); if (!existsSync(f)) throw Error('No sound.mjs in ' + dir); const S = (await load(f)).default, dur = length(dir), style = {}, get = async id => style[id] ??= await load(path.join(ROOT, 'styles', id, 'sound.mjs')), lead = await get(S.style), T = tape(dur, S.seed ?? 1), beat = 60 / S.bpm;
  const parts = S.parts.map(([from, mood], i) => ({ from, mood, i, to: S.parts[i + 1]?.[0] ?? dur })); const bad = parts.find(q => !lead.moods.includes(q.mood)); if (bad) throw Error(`Unknown mood "${bad.mood}". ${S.style} has: ${lead.moods.join(', ')}`);
  if (only !== 'touches') lead.music(T, { parts, beat, dur, key: S.key ?? 0 });
  if (only !== 'music') for (const [t, name, o = {}] of S.cues) { const [id, k] = name.includes(':') ? name.split(':') : [S.style, name], s = await get(id); if (!s.touch[k]) throw Error(`Unknown touch "${name}". ${id} has: ${Object.keys(s.touch).join(', ')}`); s.touch[k](T, t, { key: S.key ?? 0, beat, ...o }); }
  return T.finish(out, lead.master); }
