// Small helpers for writing shots.
import { HALL as H, B, CAMPUS as C } from '../plan.js'; export { H, B, C };
/** The guide at x, z, turned towards a point. */
export const at = (x, z, tx, tz, o = {}) => ({ at: [x, z, Math.atan2(tx - x, tz - z)], ...o });
/** A camera that circles a point. a0, a1 in degrees from south, turning east. */
export const orbit = (x, y, z, r, h, a0, a1, o = {}) => (u) => { const e = u * u * (3 - 2 * u) * .5 + u * .5, a = (a0 + (a1 - a0) * e) * Math.PI / 180, R = r + (o.r1 ?? 0) * e, hh = h + (o.h1 ?? 0) * e; return [x + Math.sin(a) * R, y + hh, z + Math.cos(a) * R, x, y + (o.dy ?? 0), z, o.fov ?? 46]; };
/** Bars that compare figures. rows: [name, value shown, length 0..1, colour] */
export const bars = (title, rows, note = '') => { const h = 22 + rows.length * 24 + (note ? 16 : 0); return { svg: `<svg viewBox="0 0 330 ${h}" role="img" aria-label="${title}"><text x="0" y="13" class="t">${title}</text>${rows.map(([n, v, k, c], i) => `<g transform="translate(0 ${22 + i * 24})"><rect y="11" width="${Math.max(1.5, k * 328).toFixed(1)}" height="6" rx="1.5" fill="${c ?? 'var(--gold)'}"/><text y="8">${n}</text><text x="328" y="8" text-anchor="end" class="v">${v}</text></g>`).join('')}${note ? `<text x="0" y="${h - 3}" class="n">${note}</text>` : ''}</svg>` }; };
export const DOC = 'Documented: ', EST = 'Worked out by us', CO = 'The company’s figure: ';
