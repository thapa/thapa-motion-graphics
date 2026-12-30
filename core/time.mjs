// Moves scene changes onto the beat. pairs = [[film second, video second], ...]: between two pairs time is stretched a little, so keep each stretch under about 25%.
// A new film does not need this: choose the tempo first and put the changes on beats from the start.
const go = (P, t, a, b) => { let i = 0; while (i < P.length - 2 && t >= P[i + 1][a]) i++; const u = P[i], v = P[i + 1]; return u[b] + (t - u[a]) * (v[b] - u[b]) / (v[a] - u[a]); };
export const toFilm = (P, t) => go(P, t, 1, 0), toVideo = (P, t) => go(P, t, 0, 1);
export const onBeat = (P, film) => ({ ...film, draw: (k, t, S) => film.draw(k, toFilm(P, t), S) });
