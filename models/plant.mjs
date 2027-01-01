// The building site: machines (_machines.mjs), materials and teaching pieces (_materials.mjs).
import { model } from '../tools/kit.mjs';
import * as K from './_machines.mjs';
const big = { lod: [45, 170, 1e9] }, mach = { lod: [28, 110, 2500] };
export const models = { crawlercrane: model(K.crawlercrane, { lod: [60, 260, 1e9] }), rtcrane: model(K.rtcrane, big), excavator: model(K.excavator, mach), dozer: model(K.dozer, mach), motorgrader: model(K.motorgrader, mach), roller: model(K.roller, mach), mixer: model(K.mixer, mach), concretepump: model(K.concretepump, big), telehandler: model(K.telehandler, mach), boomlift: model(K.boomlift, big), scissorlift: model(K.scissorlift, mach), dumptruck: model(K.dumptruck, mach), watertruck: model(K.watertruck, mach) };
