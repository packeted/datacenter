// The plan of the whole place, in metres: pure numbers, read by the world, by the modelling scripts and by the light baker, so that they can never disagree.
// Axes: +x is east, +z is south, y is up. The hero building, number 1, stands at 0, 0 with its entrance to the east.
// Sources: building and yards are scaled from the August 2024 site plan in the Stargate Abilene air permit (docs/evidence/site-and-power.md). Rooms inside are worked out.
export const FT = .3048;
/** Figures the whole story uses. Everything here is explained in docs/NUMBERS.md. */
export const N = { name: 'Mesquite Flat', buildings: 8, halls: 32, racksPerHall: 128, gpusPerRack: 72, rackKW: 227, hallMW: 31.25, bldgMW: 125, itMW: 1000, peakMW: 1200, pue: 1.2, pueYear: 1.1, racks: 4096, gpus: 294912, chillersPerBldg: 80, gensPerHall: 24 };

/** One building. Outline of the real one: four wings round a core, 24.2 ft high. */
export const B = {
  H: 7.6, parapet: .6, // the permit says 24.2 ft; shadows in aerial pictures say 8.0 to 8.5 m to the top of the parapet
  wings: { A: [11.2, -165.4, 91.1, -42.7], B: [11.2, 42.9, 91.1, 165.4], C: [-91.1, 42.9, -11.2, 165.4], D: [-91.1, -165.4, -11.2, -42.7] }, // x0 z0 x1 z1
  core: [-23.8, -48.1, 23.8, 48.3], headE: [23.8, -18.7, 55.5, 18.7], headW: [-40.2, -18.7, -23.8, 18.7],
  gens: { n: 24, x: 111.6, z0: -174.9, dz: 6.1, len: 14, w: 4 },      // centre of each unit; rows also at mirrored x and z
  pads: { x: 98.6, n: 24, z0: -171.5, dz: 5.95 },
  fence: { x: 121.8, z: 178.6, r: 12 }, lane: { x: 126.5, z: 188.6, w: 7.3 },
  chill: { n: 40, z: 206.5, x0: -131.8, dx: 6.76, len: 13.9, w: 2.2, pipe: 195.6 }, // as built: 40 north and 40 south, long side north-south, pipes between them and the wall
  bridge: { z0: -193.4, bay: 9.15, n: 13, into: [-76, -125] }, // the pipe bridge down each court: first frame, bay, number of bays, and where it goes into the wings. Ours: not published
  tanks: [[-20.5, 96], [-20.5, 101.5], [20.5, 96], [20.5, 101.5]].flatMap(([x, z]) => [[x * .24, z + 50], [x * .24, -z - 50]]), // eight silver tanks in the two courts
  plot: [-136, -219, 136, 219],
};
/** The outline of the building as one loop, clockwise seen from above, starting at the north-east wing. */
export const outline = (() => { const { A, B: b, C, D } = B.wings, [cx0, cz0, cx1, cz1] = B.core, [, hz0, ex, hz1] = B.headE, [wx] = B.headW; return [[A[0], A[1]], [A[2], A[1]], [A[2], A[3]], [cx1, A[3]], [cx1, hz0], [ex, hz0], [ex, hz1], [cx1, hz1], [cx1, b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]], [b[0], cz1], [C[2], cz1], [C[2], C[3]], [C[0], C[3]], [C[0], C[1]], [cx0, C[1]], [cx0, hz1], [wx, hz1], [wx, hz0], [cx0, hz0], [cx0, D[3]], [D[0], D[3]], [D[0], D[1]], [D[2], D[1]], [D[2], cz0], [A[0], cz0]]; })();

/** Where things stand. Positions of the eight buildings and the big substation follow the real campus as mapped by OpenStreetMap contributors (ODbL); roads, gate and the rest are laid out by us. */
export const CAMPUS = {
  buildings: [[0, 0], [-288, 3], [-581, 4], [-868, 8], [-120, -675], [-410, -672], [-1399, 169], [-1709, 173]].map(([x, z], i) => ({ n: i + 1, x, z })),
  rising: [[-60, 560], [-370, 560]].map(([x, z], i) => ({ n: 9 + i, x, z })),           // the two being built
  land: [-2050, -1080, 436, 1000],
  road: { x: 452, w: 7.4 },                                                              // the county road, north to south
  gate: { x: 322, z: 0 },                                                                // the gatehouse
  // centre lines of campus roads: [x0, z0, x1, z1, width]
  roads: [[452, 0, 164, 0, 8.4], [164, -318, 164, 257, 8], [436, -318, -1145, -318, 8], [164, 257, -1145, 257, 8], [-136, -318, -136, 257, 7.3], [-431, -318, -431, 257, 7.3], [-722, -318, -722, 257, 7.3], [-1010, -318, -1010, 257, 7.3], [-1145, -560, -1145, 470, 8], [-265, -318, -265, -865, 7.3], [-600, -318, -600, -865, 7.3], [-600, -865, 60, -865, 7.3], [60, -865, 60, -318, 7.3], [-1145, 400, -1875, 400, 7.3], [-1875, 400, -1875, -90, 7.3], [-1875, -90, -1145, -90, 7.3], [-1553, -90, -1553, 400, 7.3], [164, 257, 300, 257, 7.3], [-560, 257, -560, 800, 9], [-215, 257, -215, 800, 9], [120, 257, 120, 800, 9], [-560, 800, 120, 800, 9]],
  substation: [-952, -658, -648, -464], battery: [196, -296, 312, -206], gas: [78, -872, 262, -470], water: [196, 96, 300, 190], visitors: [186, 24, 300, 74], staff: [186, -150, 306, -50],
  ponds: [[240, 330, 62, 44], [330, 440, 74, 52], [-900, 420, 90, 46]],                  // x z half-width half-depth
  workers: [-1080, 300, -640, 372], laydown: [-545, 272, 105, 336], dirt: [-556, 262, 116, 796],
  farm: [948, -96], tank: [2600, 1500], turbines: [[-2600, -2900], [-1900, -3300], [-1150, -3050], [-400, -3500], [420, -3200], [1300, -3600], [-3300, -2300], [-3900, -1500], [2200, -3100], [-2300, -4300], [-900, -4600], [700, -4700]],
  line345: [[-792, -735], [-1188, -740], [-1555, -860], [-1924, -1130], [-2298, -1410], [-2676, -1690], [-3051, -1970], [-3799, -2530]],
  line138: [[3600, -395], [2658, -401], [1735, -406], [1215, -409], [696, -412], [167, -415], [-362, -418], [-700, -430]],
};

/** Inside the north-east wing (A). All in world metres. */
const xc = 44; export const HALL = {
  xc, x0: 31.5, x1: 56.5, z0: -112.5, z1: -47, h: 6.6, floor: 0,
  avenue: 2.1,                                    // half the width of the cold aisle between the two rows of GPU racks
  rackW: .6, rackD: 1.2, cduW: 1.2, groups: 8,    // each row: eight groups of eight racks and a coolant unit
  rowZ: -51.6, bay: 14.4, gapAt: 2,               // first rack's north... rows run north from here; a cross aisle after every second group
  hot: 2, cold: 2.7,
  trayY: 3.0, busY: 3.25, pipeY: 3.9, lampY: 4.9,
};
/** Every rack position in the hall: { k: 'gpu' | 'cdu' | 'net' | 'cpu' | 'sto', x, z, ry, n, row, g } ry turns the front (+z) towards the aisle it breathes from. */
export const racks = (() => {
  const H = HALL, out = []; let n = 0; const fronts = [H.avenue, H.avenue + H.rackD + H.hot + H.rackD, H.avenue + 2 * H.rackD + H.hot + H.cold]; // distance from the centre line to each row's front face
  for (const s of [-1, 1]) for (let g = 0; g < H.groups; g++) { const z0 = H.rowZ - Math.floor(g / 2) * H.bay - (g % 2) * 6; for (let i = 0; i < 8; i++) out.push({ k: 'gpu', x: xc + s * (fronts[0] + .6), z: z0 - .3 - i * .6, ry: s < 0 ? Math.PI / 2 : -Math.PI / 2, n: n++, row: s < 0 ? 0 : 1, g, i }); out.push({ k: 'cdu', x: xc + s * (fronts[0] + .6), z: z0 - 5.4, ry: s < 0 ? Math.PI / 2 : -Math.PI / 2, n: -1, row: s < 0 ? 0 : 1, g, i: 8 }); }
  // the quieter rows behind: ordinary servers, storage and network
  for (const s of [-1, 1]) for (const r of [1, 2]) for (let b = 0; b < 4; b++) for (let i = 0; i < 20; i++) { const face = r === 1 ? -s : s; out.push({ k: r === 1 ? (i % 10 > 6 ? 'net' : 'cpu') : i % 5 === 4 ? 'net' : 'sto', x: r === 1 ? xc + s * (fronts[1] - .6) : xc + s * (fronts[2] + .6), z: H.rowZ - b * H.bay - .3 - i * .6, ry: (r === 1 ? s : -s) * Math.PI / 2, n: -1, row: s * (r + 1), g: b, i, face }); }
  return out;
})();
/** Rooms you can enter: [x0, z0, x1, z1, height]. They share one big box of worked-out light. */
export const ROOMS = {
  lobby: [40.6, -18.4, 55.2, 18.4, 6.3], secure: [33.5, -9, 40.3, 9, 3.6], corridor0: [21.6, -1.8, 33.2, 1.8, 3.3], ops: [21.6, 2.1, 33.2, 18.4, 4.2], corridorA: [17.6, -42.8, 21.3, 1.8, 3.3], meet: [6.2, -40, 17.3, -20, 4.2],
  corridorB: [11.5, -46.8, 90.8, -43, 3.3], hall: [HALL.x0, HALL.z0, HALL.x1, HALL.z1, 6.9], gallery: [11.5, -112.5, 31.2, -47.1, 6.9], battery: [56.8, -112.5, 69.6, -47.1, 5], elec: [69.9, -112.5, 90.8, -47.1, 6.9],
};
export const LIGHTBOX = [5.8, -.1, -113, 91.2, 7.1, 18.8]; // x0 y0 z0 x1 y1 z1
/** Openings between rooms: [x, z, width, height, along, sill]. along 'x' means the wall runs along x. */
export const DOORS = {
  portal1: [40.45, -3.2, 1.5, 2.5, 'z'], portal2: [40.45, 3.2, 1.5, 2.5, 'z'], inner: [33.35, 0, 1.8, 2.4, 'z'], opsWin: [28.2, 1.95, 8, 1.5, 'x', .95], opsDoor: [22.6, 1.95, 1.05, 2.2, 'x'], turnA: [21.45, 0, 3.4, 3.1, 'z'], meetWin: [17.45, -30, 9, 1.6, 'z', .9], meetDoor: [17.45, -23, 1.05, 2.2, 'z'],
  toB: [19.45, -42.9, 3.5, 3.1, 'x'], hall: [HALL.xc, -46.95, 2.6, 2.7, 'x'], gallery: [21, -46.95, 2.6, 2.7, 'x'], battery: [63, -46.95, 1.9, 2.5, 'x'], elec: [80, -46.95, 2.6, 2.7, 'x'], galHall: [31.35, -109, 1.9, 2.5, 'z'], batElec: [69.75, -60, 1.9, 2.5, 'z'], glass: [55.3, 0, 21.8, 5.8, 'z', .05],
  ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => ['fan' + i, [31.35, -51.4 - i * 5.9, 4.3, 4, 'z', .1]])),
};
/** Where a technician stands, at the last AI rack of a group. */
export const TECH = [42.45, -99.2];
