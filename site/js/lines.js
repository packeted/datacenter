// What is said in a shot, and how it is broken up for the strip below the picture. Used by the page and by the recording tools.
export const lineOf = (s) => Array.isArray(s.say) ? s.say : s.say ? [s.say] : [];
/** Long sentences are shown in two or three parts, broken at a comma or a joining word. */
export function split(x, lim = 118) { x = x.trim(); if (x.length <= lim) return x ? [x] : []; const mid = x.length / 2; let b = -1, w = 1e9; for (const m of x.matchAll(/[,;:] |\s(?=and |but |which |because |so |while |until |then |where |before |after |from |to |in |on |with |for )/g)) { const p = m.index + (/[,;:]/.test(m[0][0]) ? 1 : 0), d = Math.abs(p - mid) * (/[,;:]/.test(m[0][0]) ? .6 : 1); if (d < w && p > 28 && x.length - p > 24) { w = d; b = p; } } return b < 0 ? [x] : [...split(x.slice(0, b), lim), ...split(x.slice(b), lim)]; }
/** All the captions of a shot, in order. */
export const parts = (s) => lineOf(s).flatMap(x => x.split(/(?<=[.!?]["”]?)\s+/)).flatMap(x => split(x));
