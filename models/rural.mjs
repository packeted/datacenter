import { model } from '../tools/kit.mjs';
import { pickup, wagon, van, paint } from './_cars.mjs';
export const models = { pickup_a: model(() => pickup(paint.white, {})), suv_a: model(() => wagon(paint.black, { kind: 'suv', chrome: 1 })), suv_b: model(() => wagon(paint.silver, { kind: 'cross', clad: 1 })), sedan_a: model(() => wagon(paint.blue, { kind: 'sedan' })), van_a: model(() => van(paint.white, { name: ['LLANO', 'MECHANICAL &amp; CONTROLS'] })) };
