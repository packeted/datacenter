// Only for checking how the indoor pieces fit together. Deleted when done.
import { model, box, block, join, C, M, plane, many } from './_inside.mjs'; import { models as O } from './overhead.mjs'; import { models as P } from './plant_in.mjs'; import { models as R } from './rooms.mjs';
const o = (n, l, x = 0, y = 0, z = 0, a = 0) => { const p = O[n].fn(l); const G = p.P ? p : join(Object.values(p).map(q => q.P ? q : q.g.clone().at(...q.pivot))); return G.ry(a).at(x, y, z); }, rack = M('paint', '#222427'), PI = Math.PI;
export const models = { w_fan: P.fanwall, w_sp: R.spine,  hall: model((l) => join(
  [-3, 3].map(zc => [o('pipe_hot', l, 0, 0, zc), [-1.42, 1.42].map(x => o('busway', l, x, 0, zc, x < 0 ? PI : 0)), [-1, 1].map(s => [o('tray_net', l, s * 1.85, 0, zc, s < 0 ? PI : 0), o(s < 0 ? 'tray_yellow' : 'tray_fibre', l, s * 1.95, 0, zc, s < 0 ? PI : 0), o('contain', l, s * 1, 0, zc)]), o('contain_roof', l, 0, 0, zc),
    Array.from({ length: 10 }, (_, i) => [-1, 1].map(s => block(s * 1, .01, zc + 3 - i * .6 - .003, s * 2.2, 2.3, zc + 3 - i * .6 - .597, rack)))]),
  [6, 3.6, 1.2, -1.2, -3.6, -6].map(z => o('strut', l, 0, 0, z)), o('contain_door', l, 0, 0, 6.06), o('lamp_line', l, 3.55, 4.9, 2), o('lamp_line', l, 3.55, 4.9, -2), o('lamp_line', l, 0, 4.9, 2), block(-5, -.02, -7, 5, 0, 8, M('polished', '#a09d97')), block(-5, 6.6, -7, 5, 6.7, 8, M('rib', '#3a3d40')))) };
