// Sample film for Dot and ribbon. The story, the name and the character are invented for this sample.
import sound from './sound.mjs'; import { onBeat } from '/core/time.mjs'; import * as D from '/styles/dot-and-ribbon/style.js';
const { C, E, p, spring, lerp, clamp, at, blur, PI, TAU } = D;
const ROWS = [
  { ic: 'mail', name: 'Maya, homepage banner', sub: 'Email, 9:02', tag: 'Needs a reply', kind: 'hot' }, { ic: 'cal', name: 'Kickoff call moved', sub: 'Calendar, 9:10', tag: 'New time', kind: 'blue' },
  { ic: 'chat', name: 'Lunch on Friday?', sub: 'Team chat, 9:14', tag: 'No rush', kind: 'grey' }, { ic: 'mail', name: 'Invoice 114', sub: 'Email, 9:20', tag: 'Paid', kind: 'green' }, { ic: 'call', name: 'Voice note from Sam', sub: 'Calls, 9:31', tag: 'No rush', kind: 'grey' }];
export default onBeat(sound.stretch, { title: 'Purr', dur: 18.9, fps: 60, shutter: .55, setup: () => D.load(),
  draw(k, t, S) {
    const { W, H, u, tall } = S, cx = W / 2, cy = H / 2, big = tall ? 104 : 136, amber = () => { k.fillStyle = C.accent; k.fillRect(0, 0, W, H); };
    // 1. the question ------------------------------------------------------------
    if (t < 4.62) { const g = t < 2.2 ? p(t, 0, .5) * (1 - p(t, 1.35, 2.15, E.io2)) + (t < .5 ? 1 - p(t, 0, .5) : 0) : p(t, 2.2, 2.6) * (1 - p(t, 3.0, 3.9, E.io2)) * .75; D.ground(k, S, t, g, p(t, 1.6, 2.2)); }
    if (t < 2.4) { if (tall) { D.line(k, t, 'Where did your', { x: cx, y: cy - 70, size: big, start: .1, out: 1.8 }); D.line(k, t, '*morning go?*', { x: cx, y: cy + 66, size: big, start: .62, out: 1.92 }); } else D.line(k, t, 'Where did your *morning go?*', { x: cx, y: cy, size: big, start: .1, gap: .19, out: 1.82 }); return; }
    // 2. meet the character: name and mark on one line ---------------------------
    if (t < 4.62) {
      const sz = tall ? 118 : 172, wm = D.widthOf(k, 'Meet', sz), wn = D.widthOf(k, 'Purr', sz), ms = sz * .94, g = sz * .3, full = wm + g * 2 + ms + wn, o = p(t, 2.78, 3.12, E.io3), x0 = lerp(cx - wm / 2, cx - full / 2, o), z = p(t, 4.0, 4.42, E.in2), mx = lerp(x0 + wm + g + ms / 2, cx, p(t, 4.05, 4.4, E.io3));
      at(k, cx, cy, { s: 1 + z * 1.5, a: 1 - p(t, 4.14, 4.44, E.io2) }, k => { k.translate(-cx, -cy); const soft = z * 30 + p(t, 4.0, 4.12) * 6; D.letters(k, t, 'Meet', { x: x0, y: cy, size: sz, start: 2.4, hot: C.deep, soft }); D.letters(k, t, 'Purr', { x: x0 + wm + g * 2 + ms, y: cy, size: sz, start: 3.0, soft }); });
      D.arcs(k, t - 3.38, mx, cy - ms * .25, ms * .62, { w: 9 * u, n: 3 }); D.arcs(k, t - 3.86, mx, cy - ms * .25, ms * (.62 + z * .5), { w: 9 * u, n: 2 });
      const e = spring(t - 2.86, 1.8, 6.5), til = spring(t - 4.12, 1.6, 8), wob = Math.sin((t - 3.35) * 17) * .1 * p(t, 3.35, 3.45) * (1 - p(t, 3.7, 4.05));
      if (t < 4.12) { if (t > 2.86) D.mark(k, mx, cy + (1 - Math.min(1, e)) * ms * .55, ms * lerp(.4, 1, e), { sq: (1 - e) * .8, r: wob, blink: D.blinks(t, [3.3, 3.98]) }); }
      else if (t < 4.3) D.tile(k, mx, lerp(cy, cy - 6, til), lerp(ms * 1.1, 300 * u, til), { r: Math.sin(t * 9) * .03 }); if (t < 4.3) return;
    }
    // 3. the device rises, the mark docks, everything else circles it -------------
    if (t < 6.98) {
      const up = spring(t - 4.3, 1.15, 6.2), lw = tall ? 800 : 930, ly = lerp(H + lw * .55, cy + (tall ? 60 : 10), up), push = p(t, 6.42, 6.92, E.in3), cur = [cx - lw * .055, ly - lw * .03];
      if (t >= 4.62) D.ground(k, S, t, 0, 1); D.glow(k, cx, cy + 40, Math.max(W, H) * (.2 + .36 * p(t, 4.42, 5.3)), p(t, 4.42, 5) * .98); D.glow(k, cx, cy + 60, Math.max(W, H) * .3, p(t, 4.6, 5.4) * .5);
      at(k, cur[0], cur[1], { s: 1 + push * 1.1 }, k => { k.translate(-cur[0], -cur[1]);
        const orb = ['mail', 'chat', 'cal', 'call'].map((n, i) => { const s = 4.72 + i * .1, e = spring(t - s, 1.2, 6), a = -.35 + i * TAU / 4 + (t - 4.7) * .62 + (1 - e) * -1.7, d = Math.sin(a), rx = lw * (tall ? .56 : .7) * lerp(.3, 1, e), ry = lw * (tall ? .56 : .3); return { n, x: cx + Math.cos(a) * rx, y: ly + d * ry + lw * .1, d, s: 104 * u * (1 + d * .28) * e, a: clamp((t - s) / .15) }; });
        const ico = q => q.a > 0 && D.icon(k, q.n, q.x, q.y, q.s, { a: q.a, r: Math.sin(t * 1.3 + q.d) * .12, soft: q.d < -.4 ? 2 : 0 }); orb.filter(q => q.d < 0).forEach(ico);
        D.laptop(k, cx, ly, lw, (k, w, h) => { const off = p(t, 5.45, 5.7, E.in2), dock = p(t, 4.42, 4.72, E.io3); D.tile(k, 0, lerp(cy - 6 - ly, 0, dock), 300 * u * lerp(1, .68, dock), { a: 1 - off, scale: 1 - off * .4, blink: D.blinks(t, [5.0]), look: [Math.sin(t * 2.2), 0] }); });
        orb.filter(q => q.d >= 0).forEach(ico);
        const ts = tall ? 78 : 66; D.line(k, t, 'One place', { x: tall ? cx : cx - lw * .73, y: tall ? cy - 470 : cy - 170, size: ts, start: 4.86, gap: .13 }); D.line(k, t, '*Every message*', { x: tall ? cx : cx + lw * .75, y: tall ? cy - 380 : cy - 170, size: ts, start: 5.16, gap: .13 });
        if (t > 5.35) { const m = p(t, 5.35, 5.85, E.out4), x = lerp(cur[0] + 420, cur[0], m), y = lerp(cur[1] + 300, cur[1], m); D.cursor(k, x, y, 52, { a: p(t, 5.35, 5.5), halo: p(t, 5.75, 6.05) }); D.notice(k, cur[0] + 70, cur[1] + 74, 62, { ic: 'mail', name: 'Maya', say: 'needs a reply', pop: spring(t - 5.88, 1.8, 8) }); }
      });
      const d1 = spring(t - 6.34, 2, 8) * 44 * u, grow = p(t, 6.5, 6.86, E.in4); if (t > 6.34) D.dot(k, cur[0], cur[1], lerp(d1, D.cover(S, ...cur), grow)); if (t < 6.86) return; amber();
      D.open(k, S, W * .92, H * .75, p(t, 6.86, 7.04, E.in2) * Math.hypot(W, H) * 1.02); return;
    }
    // 4. the colour becomes a ribbon and carries one moment past -------------------
    if (t < 9.95) {
      D.ground(k, S, t, 0, 1); const R = tall ? [[-260, 1500], [500, 1460], [640, 960], [1300, 420]] : [[-260, 880], [820, 850], [1010, 590], [2130, -120]], rw = tall ? 300 : 322, s1 = p(t, 6.84, 7.4, E.io3), s0 = p(t, 8.18, 8.72, E.io3);
      if (s0 < 1) D.ribbon(k, R, s0 * 1.02, s1, rw);
      const c = spring(t - 7.22, 1.35, 7), go = p(t, 8.16, 8.4, E.io3), cw = (tall ? 900 : 860), ch = tall ? 440 : 372, x = cx + (tall ? 0 : 16), y = cy + 12;
      if (t > 7.2 && go < 1) { D.glow(k, x - 40, y, cw * .68, .5 * clamp(c) * (1 - go), '#7f86ff'); at(k, x, y, { sx: lerp(.12, 1, c) * lerp(1, .92, go), sy: lerp(.12, 1, c) * lerp(1, .4, go), a: clamp((t - 7.2) / .12) * (1 - go) }, k => { blur(k, clamp(1 - (t - 7.2) / .16) * 16 + go * 14); D.shadow(k, cw, ch, 46, { a: .4, b: 50, y: 24, c: '#1b1230' }, k => { k.fillStyle = '#060607'; k.fill(); }); k.filter = 'none'; D.dark(k, -cw / 2, -ch / 2, cw, ch, 46, 1.25); D.cursor(k, -cw * .22, -ch * .1, 66, { halo: p(t, 7.35, 7.7) * 1 }); D.notice(k, -cw * .13, ch * .15, 82, { ic: 'mail', name: 'Maya', say: 'needs a reply', pop: spring(t - 7.5, 1.7, 8) }); }); }
      if (t > 8.24) list(k, t, S, cx, cy); return;
    }
    // 5. one row matters: the rest falls out of focus ------------------------------
    if (t < 11.72) { D.ground(k, S, t, 0, 1); list(k, t, S, cx, cy); return; }
    // 6. one button on the colour --------------------------------------------------
    if (t < 13.5) {
      amber(); const e = spring(t - 11.74, 1.35, 7), h = tall ? 132 : 146, w1 = D.widthOf(k, 'Take your morning back', h * .37) + h * 1.75, c = p(t, 12.86, 13.16, E.io3), w = lerp(w1, h, c), o = p(t, 13.2, 13.5, E.in3);
      if (o > 0) { k.save(); D.shadow(k, 0, 0, 0, {}, () => {}); k.restore(); } at(k, cx, cy, { s: lerp(.55, 1, e) * (1 + .05 * Math.sin(p(t, 12.6, 12.86) * PI)) }, k => D.button(k, w, h, 'Take your morning back', { showText: 1 - p(t, 12.84, 12.95), arrow: 0, sh: 1 - o }));
      if (o > 0) D.dot(k, cx, cy, lerp(h / 2, D.cover(S, cx, cy), o), C.ground); return;
    }
    // 7. the mark alone, calling ---------------------------------------------------
    D.ground(k, S, t, 0, p(t, 13.5, 14)); const m = p(t, 15.0, 15.42, E.io4), big2 = tall ? 330 : 290, nm = tall ? 190 : 210, nw = D.widthOf(k, 'Purr', nm), sm = nm * .92, gap = nm * .24, lock = sm + gap + nw, ny = cy - (tall ? 90 : 70), e = spring(t - 13.56, 1.15, 6), ms = lerp(big2, sm, m), mx = lerp(cx, cx - lock / 2 + sm / 2, m), my = lerp(cy, ny, m) + (1 - Math.min(1, e)) * big2 * .5;
    const au = p(t, 14.0, 14.5) * (1 - p(t, 14.85, 15.9, E.io2)); D.aurora(k, cx - m * 160, cy, 330 * u * lerp(.5, 1.4, p(t, 14, 15.4, E.out2)), .66 * au);
    for (const d of [0, PI]) D.arcs(k, t - 14.05, cx, cy, 190 * u, { dir: d, span: .5, w: 16 * u, n: 3, gap: .11, life: .62, reach: .9 }), D.arcs(k, t - 14.5, cx, cy, 190 * u, { dir: d, span: .5, w: 16 * u, n: 2, gap: .14, life: .62, reach: .9 });
    const ring = Math.sin((t - 14.05) * 24) * .16 * p(t, 14.05, 14.12) * (1 - p(t, 14.5, 14.95)); D.mark(k, mx, my, ms * lerp(.25, 1, e), { sq: (1 - e) * .9 + Math.sin(m * PI) * .12, r: ring, blink: Math.max(1 - p(t, 13.86, 13.98), D.blinks(t, [14.8, 16.4, 17.7])), look: [Math.sin((t - 15.4) * 1.5) * p(t, 15.5, 15.8), 0] });
    D.letters(k, t, 'Purr', { x: cx - lock / 2 + sm + gap, y: ny + nm * .04, size: nm, start: 15.16, gap: .06 }); D.line(k, t, '*Only what needs you*', { x: cx, y: ny + nm * .82, size: tall ? 74 : 70, start: 15.5, gap: .12 });
    const b = spring(t - 16.05, 1.6, 8); if (t > 16.05) at(k, cx, ny + nm * 1.42, { s: lerp(.4, 1, b), a: clamp((t - 16.05) / .1) }, k => { const s = 34; k.fillStyle = C.ink; const w = D.widthOf(k, 'sample film', s) + 62; D.rr(k, -w / 2, -34, w, 68, 34); k.fill(); D.text(k, 'sample film', 0, 12, s, { c: '#fff', align: 'center' }); }); D.arcs(k, t - 16.6, cx - lock / 2 + sm / 2, ny - sm * .25, sm * .6, { w: 9 * u });
  } });
// the list, the row that lifts, and the dark strip it turns into
function list(k, t, S, cx, cy) {
  const { tall } = S, w = tall ? 940 : 1010, h = 124, gap = 24, sh = 136, lift = p(t, 10.15, 10.55, E.io3), top = cy - (sh + ROWS.length * (h + gap)) / 2 + 10, rowY = i => top + sh / 2 + sh / 2 + gap + h / 2 + i * (h + gap), shift = (cy - rowY(0)) * lift, hint = 'Search your messages', say = hint.slice(0, Math.floor(clamp((t - 8.55) / .85) * hint.length)), far = lift * 9;
  const e = spring(t - 8.3, 1.4, 8);
  at(k, cx, top + sh / 2 + shift, { s: lerp(.5, 1, e), a: clamp((t - 8.3) / .12) * (1 - lift * .55) }, k => { blur(k, far); D.panel(k, w, sh, sh / 2); D.search(k, w, sh, say, t < 9.75 && (t * 2 % 1 < .6 || t < 9.45)); });
  ROWS.forEach((r, i) => { if (!i) return; const s = 8.72 + i * .16, e = spring(t - s, 1.35, 7); if (t < s) return; at(k, cx, rowY(i) + (1 - e) * 170 + shift + lift * 14, { s: lerp(.42, 1, e), a: clamp((t - s) / .12) * (1 - lift * .5) }, k => { blur(k, clamp(1 - (t - s) / .2) * 8 + far); D.panel(k, w, h, 30, { sh: { a: .1, b: 22, y: 8 } }); D.row(k, w, h, r); }); });
  const e0 = spring(t - 8.72, 1.35, 7), d = p(t, 10.6, 10.88, E.io3), ew = lerp(w * (1 + .1 * lift), tall ? 980 : 1330, d), eh = lerp(h * (1 + .06 * lift), tall ? 300 : 158, d), y = rowY(0) + shift, grow = lerp(1, 1.0, d);
  if (t > 8.72) { if (lift) for (const [sx, sy, a] of [[.66, .30, .5], [.585, .17, .9]]) { k.save(); k.translate(cx, y); k.scale(1, sy / sx * (tall ? 1.7 : 1)); D.glow(k, 0, 0, ew * sx, a * lift); k.restore(); }
    at(k, cx, y + (1 - e0) * 170, { s: lerp(.42, 1, e0) * grow, a: clamp((t - 8.72) / .12) }, k => { blur(k, clamp(1 - (t - 8.72) / .2) * 8); D.panel(k, ew, eh, lerp(30, tall ? 60 : eh / 2, d), { fill: D.rgba(D.mixc('#ffffff', '#121110', d)), edge: D.rgba(C.accent, lift * .9 * (1 - d) + .0), sh: { a: .16 } }); if (d < 1) { k.save(); k.globalAlpha *= 1 - p(t, 10.58, 10.72); D.row(k, w * (1 + .1 * lift), h * (1 + .06 * lift), ROWS[0]); k.restore(); }
      if (d > .4) { const a = p(t, 10.76, 10.95); k.globalAlpha *= a; const L = -ew / 2, by = tall ? 74 : 0, ty = tall ? -62 : 0; D.icon(k, 'mail', L + 88, ty, 76, { shadow: false }); D.text(k, '“Thursday at 3 works.”', L + 148, ty + 2, tall ? 46 : 44, { c: '#fff' }); D.text(k, 'Reply to Maya', L + 148, ty + 42, 28, { c: '#a9a49a', w: 400 });
        const right = ew / 2 - 34, hot = p(t, 11.0, 11.2), pr = Math.sin(p(t, 11.3, 11.46) * PI), bw = 176, bh = 90; at(k, right - bw / 2, by, { s: 1 - pr * .08 }, k => { k.fillStyle = C.accent; D.rr(k, -bw / 2, -bh / 2, bw, bh, bh / 2); k.save(); k.shadowColor = D.rgba(C.accent, .8 * hot); k.shadowBlur = 40; k.fill(); k.restore(); D.text(k, 'Send', 0, 14, 40, { align: 'center' }); }); at(k, right - bw - 16 - 75, by, {}, k => { k.fillStyle = '#34312d'; D.rr(k, -75, -bh / 2, 150, bh, bh / 2); k.fill(); D.text(k, 'Edit', 0, 14, 40, { c: '#fff', align: 'center' }); }); } }); }
  if (t > 9.75) { const a = p(t, 9.75, 10.2, E.io3), b = p(t, 10.85, 11.2, E.io3), pr = Math.sin(p(t, 11.3, 11.46) * PI), send = [cx + (tall ? 980 : 1330) / 2 - 34 - 66, cy + (tall ? 74 : 0) + 8], x = lerp(lerp(cx + w * .62, cx + w * .33, a), send[0], b), yy = lerp(lerp(cy + 380, cy + 26, a), send[1], b); D.cursor(k, x, yy, 54, { a: p(t, 9.75, 9.88), press: pr }); const g = p(t, 11.42, 11.7, E.in3); if (t > 11.42) D.dot(k, send[0], send[1], lerp(0, D.cover(S, ...send), g) + spring(t - 11.42, 2, 9) * 30); }
}
