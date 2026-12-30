// Sample film for Logo as a letter. "tempo", its mark and the story are invented for this sample.
import * as L from '/styles/logo-as-a-letter/style.js';
const { C, ON, E, p, spring, lerp, clamp, at, PI, TAU } = L; let A;
const NOISE = ['reviews widget loading', 'chat box waiting', 'image 4.2 MB', 'pop-up on page load', 'unused app still running', 'font not found', '3 trackers added', 'slider loading', 'old theme code', 'cart is slow', 'video on autoplay', 'badge app loading'];
const FIX = ['Remove unused apps', 'Shrink the big images', 'Load the chat box last'], B = .42;
export default { title: 'tempo', dur: 13.2, fps: 60, shutter: .6, async setup(S) { await L.load(); L.setup3d(S); A = L.layer(S); },
  draw(k, t, S) {
    const { W, H, tall } = S, cx = W / 2, cy = H / 2, R = Math.min(W, H), m0 = R * .118, look = L.tick(t, B / 2, 0), hold = { ...look }, M = (pal, r = m0, o = {}) => L.mark(k, cx, cy, r, { ...hold, pal, ...o });
    // the opening burst: the mark stays put, the world behind it changes on every beat
    if (t < .42) { const g = p(t, 0, .3, E.out4); L.night(k, S, cx, cy, 1); L.rays(k, S, cx, cy, t, 1); L.ticks(k, cx, cy, R * lerp(.35, 1.02, g), t, { ang: -2.4 + t * 5 }); const s = spring(t - .1, 2, 9); s > 0 ? M(ON.night, lerp(15, m0, s)) : (k.fillStyle = C.hot, L.circle(k, cx, cy, 15 * p(t, 0, .06)), k.fill()); }
    else if (t < .735) L.wall(k, S, t - .4, { bg: C.ink, pal: { o: '#2b292a', a: '#0f0e0f', d: C.hot }, big: { ...hold, pal: ON.hotmark }, size: R * .105 });
    else if (t < 1.05) { L.fill(k, S, C.hot); L.slices(k, S, q => L.mark(q, cx, cy, R * .46, { ...L.tick(t, B * 1.6, .3), pal: ON.hot }), (1 - p(t, .735, .935, E.outExpo)) * 330, A); }
    else if (t < 1.365) L.tunnel(k, S, cx, cy, t - 1.05, { lean: [.62, .3], speed: .8 });
    else if (t < 1.68) { L.fill(k, S, C.paper); const xh = R * .54, w = L.measure('tempo', .16), o = w.l[4], x0 = cx - (o.x + .5) * xh + lerp(-90, 0, E.out2((t - 1.365) / .3)); w.l.forEach(q => L.stick(k, q.c, x0 + q.x * xh, cy + xh / 2, xh, C.hot, .16)); M(ON.paper); }
    // four words, one mark
    else if (t < 1.68 + B * 4) { const i = Math.floor((t - 1.68) / B), u = t - 1.68 - i * B, w = ['slow', 'load', 'flow', 'sold'][i], at0 = [2, 1, 2, 1][i], xh = tall ? W * .86 / L.measure(w).w : 330, set = [[C.paper, C.ink, ON.paper], [C.hot, C.ink, ON.hot], [null, C.paper, ON.night], [null, C.ink, ON.peach]][i]; if (i === 2) L.night(k, S); else if (i === 3) L.peach(k, S); else L.fill(k, S, set[0]); L.word(k, u, w, at0, { x: cx, y: cy, xh, color: set[1], pal: set[2], beat: B, seed: i * PI / 4 }); }
    // the mark turns out to be an object
    else if (t < 5.04) { const u = t - 3.36, o = p(u, .04, .75, E.outExpo) * (1 - p(u, 1.3, 1.66, E.io3)); L.night(k, S, cx - o * W * .1, cy, 1.5); L.cone3d(k, S, { open: o, turn: [lerp(0, .13, o), lerp(0, .56 + u * .16, o)], spin: u * 1.1 + (1 - o) * 1.4, zoom: lerp(.42, tall ? .74 : .93, o), x: -.12 * o, y: 0 }); }
    // the noise, and the short list that answers it
    else if (t < 8.4) { const u = t - 5.04, g = spring(u - .42, 1.25, 8) * (1 - p(u, 3.12, 3.34, E.in3)), r = lerp(m0, R * (tall ? .455 : .405), g); L.fill(k, S, C.ink); L.rows(k, S, u, NOISE, { size: tall ? 32 : 31, dim: lerp(1, .42, clamp(g)), hot: [4, 2] });
      const s = clamp(g * 1.3 - .2); if (g < .03) M(ON.hotmark); else { k.fillStyle = C.hot; L.circle(k, cx, cy, r); k.fill(); k.fillStyle = C.paper; L.circle(k, cx + (1 - s) * r * .05, cy, r * .925); k.fill(); L.mark(k, cx, cy - r * .56 * s, lerp(m0 * .7, r * .125, s), { ...hold, pal: { o: C.hot, a: C.paper, d: C.ink } });
        at(k, cx, cy, { s: r / (R * .405), a: p(g, .75, .95) }, k => { L.ui(k, 62); k.textAlign = 'center'; k.fillStyle = C.ink; k.fillText('Three fixes', 0, -88); k.textAlign = 'left'; FIX.forEach((f, i) => { const y = 4 + i * 84, c = u - .84 - i * .21, x = -256; L.check(k, x, y, 23, c, c); L.ui(k, 41, 400); k.fillStyle = C.ink; k.fillText(f, x + 48, y + 14); }); }); } }
    // it rises
    else if (t < 9.24) { const u = t - 8.4, z = p(u, .64, .84, E.in4), y = lerp(H * .5, H * .455, E.out2(clamp(u / .72))), r = R * .16; k.save(); k.translate(cx, y); k.scale(1 + z * 7, 1 + z * 7); k.translate(-cx, -y); L.dunes(k, S, u, cx, y); L.mark(k, cx, y, r, { ...L.tick(t, B, .3), pal: { o: L.own('#fff4ea'), a: L.own('#120a0b'), d: C.hot, tint: L.own('#ffd0ae') } }); k.restore(); const g = p(u, .66, .84, E.in3); if (g > 0) { k.fillStyle = C.hot; L.circle(k, cx, y, g * Math.hypot(W, H) * .6); k.fill(); } }
    else if (t < 9.66) { const u = t - 9.24; L.wall(k, S, u + .05, { bg: C.hot, pal: { o: '#190906', a: C.hot, d: '#190906' }, alt: { o: C.paper, a: C.hot, d: '#190906' }, big: { ...hold, pal: { o: C.paper, a: C.hot, d: C.ink } }, size: R * .088, zoom: 1 + (1 - E.outExpo(clamp(u / .3))) * .4 }); }
    else if (t < 10.08) { const u = t - 9.66; L.fill(k, S, C.paper); L.ticks(k, cx, cy, R * lerp(.86, 1.06, E.out3(u / .42)), t, { ang: 1 + u * 4, base: 'rgba(20,14,12,.24)' }); M(ON.paper); }
    // the name, and a long quiet hold with the mark still ticking
    else { const u = t - 10.08, w = L.measure('tempo'), xh = tall ? W * .84 / w.w : 268, o = E.outExpo(clamp((u - .34) / .42)), my = cy - R * .035, mx = lerp(cx, cx + (w.w / 2 - .5) * xh, o), drop = p(u, 0, .34, E.outExpo), r = lerp(R * .2, xh / 2, drop); L.night(k, S, mx, my, 1.1, .55);
      w.l.forEach((q, i) => { if (i === 4) return; const e = E.outExpo(clamp((u - .34 - (3 - i) * .055) / .4)); if (e <= 0) return; const x1 = cx - w.w / 2 * xh + q.x * xh; k.save(); k.beginPath(); k.rect(0, 0, mx, H); k.clip(); k.globalAlpha *= clamp(e * 1.5); L.stick(k, q.c, lerp(mx - q.w * xh * .5, x1, e), my + xh / 2, xh, C.paper); k.restore(); });
      L.mark(k, mx, my, r, { ...L.tick(t, B * 1.5, PI / 4), pal: ON.night }); L.tagline(k, u - 1.05, 'a faster store *in* *three* *fixes*', { x: cx, y: my + xh * 1.22, size: tall ? 50 : 46 }); }
    L.paperGrain(k, S, t, .07);
  } };
