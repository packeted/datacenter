// Security, offices, loading dock and network rooms.
import { net } from './_rooms_net.mjs'; import { sec } from './_rooms_sec.mjs'; import { dock } from './_rooms_dock.mjs';
export const models = { ...net, ...sec, ...dock };
