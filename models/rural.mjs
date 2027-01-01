import { model } from '../tools/kit.mjs';
import { pickup, paint } from './_cars.mjs';
export const models = { pickup_a: model(() => pickup(paint.white, { chrome: 0 })), pickup_b: model(() => pickup(paint.red, { chrome: 1, reg: 'KVT-4408' })) };
