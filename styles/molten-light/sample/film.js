// Sample film for Molten light. "molt" is an invented glass studio.
import * as X from '/styles/molten-light/style.js';
const { C, E, p, lerp, clamp, light, mark, say, HOLE } = X, G = [...HOLE, 0, 0];
// one world after another. Every gap is a little longer than the last, like a wheel that runs down
const B = [0, .18, .36, .55, .75, .95, 1.16, 1.37, 1.59, 1.82, 2.07, 2.31, 2.56, 2.83, 3.15, 3.5, 3.86, 4.34, 4.68, 4.95, 5.23, 5.53, 5.98, 6.34, 6.76, 7.18, 7.58, 7.98, 9.7];
const STEPS = ['light the oven', 'melt the sand', 'gather it hot', 'keep it turning', 'breathe in', 'let it cool', 'hold the light', 'do it again'];
export default { title: 'molt', dur: 9.7, fps: 60, shutter: .6, async setup(S) { await X.load(); X.setup(S); },
  draw(k, t, S) { const { W, H, tall } = S, cx = W / 2, cy = H / 2, i = Math.max(0, B.findLastIndex(b => t >= b - 1e-6)), u = t - B[i], len = B[i + 1] - B[i], M = tall ? 128 : 124, F = tall ? 104 : 112, rx = cx + M * .66;
    // how a world comes and goes: it is still pushing in when it appears and has settled a moment later
    const push = Math.exp(-u * 9), z = 1 + (i < 10 ? .14 : .26) * push, T = u * (i < 10 ? 1.2 : 1.9) + .5 * (1 - push), o = { x: cx, y: cy, t: T, z, turn: .07 * push }, L = (n, q = {}) => light(k, n, { ...o, ...q, t: T + (q.t || 0) });
    let tone = 'white', mx = cx, my = cy, soft = 0;
    if (i === 0) L('lip', { dx: .10 * push });
    else if (i === 1) L('weave', { t: .4 });
    else if (i === 2) L('tubes', { P: [tall ? .62 : .66, 0, 0, 0], Q: G });
    else if (i === 3) L('fur');
    else if (i === 4) L('cloth', { t: 1 });
    else if (i === 5) L('stroke', { P: [tall ? .74 : .8, 0, 0, 0], Q: G });
    else if (i === 6) L('strands', { t: 1 });
    else if (i === 7) L('flutes', { P: [0, 0, 0, 0], t: .6 });
    else if (i === 8) { L('lens'); tone = 'ink'; }
    else if (i === 9) { L('ribbon', { t: .3 }); tone = 'ink'; }
    // ---- the four words, while the heat rises
    else if (i < 14) { const j = i - 10, w = ['sand.', 'fire.', 'breath.', 'glass.'][j], q = t - B[10], lv = [.42, -.12, -.72, -1.35], a = lerp(j ? lv[j - 1] : 1.7, lv[j], E.out3(clamp(u / .34))) - u * .22; light(k, 'rise', { x: cx, y: cy, t: q, P: [a, 0, 0, 0] }); tone = j === 3 ? 'ink' : 'white'; say(k, w, rx, cy, F, { on: E.out2(clamp(u / .2)), off: E.in2(clamp((u - len + .07) / .07)), color: j === 3 ? C.ink : C.white }); }
    else if (i === 14) L('veil', { dy: -.08 * push });
    // ---- what comes out of it
    else if (i === 15) { X.fill?.(k, S); k.fillStyle = C.black; k.fillRect(0, 0, W, H); const q = E.out3(clamp(u / .5)), s = lerp(tall ? 1500 : 1180, tall ? 1120 : 900, q), a = tall ? 250 : 236, x0 = cx - a / 2, y0 = cy - a / 2; X.window2(k, S, cx - s * .10, cy + s * .02, s, q => { for (let r = -5; r <= 5; r++) for (let c = -5; c <= 5; c++) { const x = x0 + c * a + (r % 2 ? 40 : -30) * u, y = y0 + r * a; if (x > W || y > H || x < -a || y < -a) continue; if (!r && !c) { q.fillStyle = C.hot; q.fillRect(x0, y0, a, a); } else X.piece(q, x, y, a + 1, a + 1, Math.abs(c * 5 + r * 7 + 60), u); } }, { w: .46 }); }
    // ---- the search field pours out of one drop
    else if (i === 16) { L('relief', { P: [0, (1 - E.out4(clamp(u / .4))) * .8, 0, 0], z: 1 }); const e = E.out4(clamp(u / .34)), h = tall ? 150 : 200, full = tall ? 820 : 1160, w = lerp(h, full, e), x = tall ? cx - w * .5 : cx - lerp(h / 2, 420, e), y = cy - h / 2; if (!tall) { const bx = lerp(cx - h / 2, 70, e); X.pill(k, bx, y, h, h, { a: e }); X.icon(k, 'side', bx + h / 2, cy, 74, C.ink, 2); const b2 = lerp(cx - h / 2, 310, e); X.pill(k, b2, y, h * 1.7, h, { a: e }); k.save(); k.globalAlpha = e; X.icon(k, 'back', b2 + h * .48, cy, 70, C.ink, 2.2); X.icon(k, 'next', b2 + h * 1.2, cy, 70, 'rgba(10,8,7,.35)', 2.2); k.restore(); } const px = tall ? x : lerp(cx - h / 2, 690, e), pw = tall ? w : lerp(h, W - 690 - 70, e); X.pill(k, px, y, pw, h, { tint: .7 }); k.save(); k.globalAlpha = e; X.icon(k, 'again', px + pw - h * .5, cy, tall ? 52 : 66, C.ink, 2.2); k.restore(); const str = 'my first glass', n = Math.floor(clamp((u - .12) / .3) * str.length), sub = str.slice(0, n), fs = tall ? 76 : 100, tx = cx + M * .62; mx = tall ? lerp(cx, px + h * .56, e) : cx; const X0 = tall ? mx + M * .56 : tx; say(k, sub, X0, cy, fs, { color: C.ink }); k.fillStyle = C.hot; k.fillRect(X0 + X.wide(k, sub, fs) + 10, cy - fs * .5, 5, fs); tone = 'ink'; }
    else if (i === 17) L('silk', { dx: .1 * push });
    // ---- how it is done, line by line
    else if (i < 21) { const j = i - 18, sel = 2 + j + E.out4(clamp(u / .26)) - (j ? 0 : 1) * (1 - E.out4(clamp(u / .26))) * 1 + 0; light(k, ['glow', 'melt', 'glow'][j], { x: cx, y: cy, t: T + j * 2, z, P: [.8, 0, 0, 0], turn: 0 }); X.column(k, STEPS, sel, rx, cy, tall ? 64 : 96, { a: 1 }); }
    else if (i === 21) L('threads', { P: [lerp(.30, 1.02, E.io2(clamp(u / .46))), 0, tall ? .575 : .47, 0], Q: G, z: 1, turn: tall ? .06 : .12 });
    else if (i === 22) L('discs', { dx: .06 * push });
    // ---- the page. Day turns into night
    else if (i < 25) { const n = i - 23, a = n ? 1 : E.out4(clamp(u / .4)), tt = t - B[23]; light(k, 'relief', { x: cx, y: cy, t: tt * 1.2, P: [1, tall ? .52 : lerp(.1, .62, E.out3(clamp(tt / .4))) - .34 * E.in2(clamp((tt - .4) / .6)), 1, 0], Q: [n, 0, 0, 0] }); const px = cx, py = tall ? cy : cy + lerp(520, 0, a) * 0; X.phone(k, px, py, tall ? 1.5 : 1.62, { mid: tall, foot: tall ? (q, x, y, w, s) => [0, 5, 2, 3, 7, 10].forEach((g, j) => X.piece(q, x + (j % 3) * w / 3 + 3 * s, y + Math.floor(j / 3) * 190 * s + 3 * s, w / 3 - 6 * s, 184 * s, g, t)) : null, dark: n, name: 'Molt', handle: '@molt', lines: ['A hot glass studio. Come and', 'make your first one.'], facts: [['pin', 'The old bakery'], ['cal', 'Open late']], clock: n ? '9:41' : '6:12', tall: 1250, cover: (q, x, y, w, h, s) => { q.save(); q.globalAlpha = .62; q.globalCompositeOperation = 'multiply'; q.drawImage(BAN(S), x - w * .05, y, w * (tall ? 1.1 : .6), h * (tall ? 1.7 : 1)); q.restore(); if (tall) return; mark(q, x + w * .60, y + h * .60, h * .42, { tone: 'ink' }); X.type(q, h * .40, 500); q.fillStyle = C.ink; q.fillText('molt', x + w * .71, y + h * .735); } }); tone = 'ink'; }
    else if (i === 25) { L('folds', { P: [1, 0, 0, 0] }); tone = 'ink'; }
    else if (i === 26) L('melt', { P: [1 - E.in2(clamp(u / len)) * .85, 0, 0, 0], t: 8 });
    // ---- the name between two walls of light
    else { const g = E.out3(clamp(u / .75)), e = E.io4(clamp((u - .34) / .42)), full = M * 1.14 + X.wide(k, 'molt', F * 1.5, 500), x0 = cx - full / 2; light(k, 'flutes', { x: cx, y: cy, t: u * 1.5, P: [1, g - .05 * Math.max(0, u - .7), 1.3, 0] }); mx = lerp(cx, x0 + M * .5, e); soft = Math.sin(clamp((u - .34) / .42) * Math.PI) * 5; say(k, 'molt', mx + M * .74, cy, F * 1.5, { on: clamp((u - .5) / .3) }); say(k, 'Come and make one.', cx, cy + (tall ? 190 : 170), tall ? 46 : 44, { on: E.out2(clamp((u - .95) / .4)), align: 'center', color: rgba2(.72) }); }
    if (i < 10) { const on = i ? 1 : .82 + .18 * clamp(u / .1), off = i === 9 ? E.in2(clamp((u - len + .1) / .1)) : 0; say(k, 'What is glass?', tall ? cx : rx, tall ? cy + 170 : cy, tall ? 96 : 100, { align: tall ? 'center' : 'left', color: tone === 'ink' ? C.ink : C.white, on, off }); }
    mark(k, mx, my, M * (1 + .10 * push * (i > 0 && i < 28 ? 1 : 0)), { tone, soft }); } };
const rgba2 = a => a > 0 ? '#c9b9ae' : '#fff';
// the picture at the top of the page: a still of the relief on paper, its right side worn away
let ban; const BAN = S => { if (ban) return ban; const c = document.createElement('canvas'); c.width = 700; c.height = 520; const k = c.getContext('2d'), q = document.createElement('canvas').getContext('2d'); q.canvas.width = S.W; q.canvas.height = S.H; light(q, 'relief', { t: 3, P: [2, 0, 0, 0] }); k.drawImage(q.canvas, 0, 0, 1050, 780, 0, 0, 700, 520); k.globalCompositeOperation = 'destination-in'; const p2 = new Path2D('M0 0H610C560 60 640 130 570 200C520 260 600 320 520 380C480 430 520 470 470 520H0z'); k.fill(p2); return ban = c; };
