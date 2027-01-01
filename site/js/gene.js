// Where things are on the chromosomes of site/js/genome.js. Kept apart so that the tour can use it without drawing anything.
const { sin, cos, PI } = Math; export const TALL = 2.55 / 249, STEP = 3.3 * PI / 180, ROUND = 6.2, MID = 3.6, THICK = .047, FOOT = .05; // metres for a million letters; degrees between pairs; the curve they stand on; half the width of one
/** Where the light on a chromosome is: pair 1..23, copy 0 or 1, place in millions of letters, turn about its axis (0 faces the eye). */
export const spot = (LEN) => (n, copy, mb, turn = 0, out = .012) => { const i = n - 1, a = (i - 11) * STEP, x = sin(a) * ROUND, z = MID - cos(a) * ROUND, s = copy ? .064 : -.064, q = -a + turn, r = THICK + out; return [x + cos(a) * s + sin(q) * r, FOOT + (LEN[i] - mb) * TALL, z + sin(a) * s + cos(q) * r]; };
// what is found. The places are those of the real genes (GRCh38), in millions of letters
export const FOUND = { heart: [14, 1, 23.4], carrier: [12, 0, 102.8], clot: [1, 1, 169.5], drug: [10, 0, 94.8] };
const SIZE = { 0: 249, 9: 133.8, 11: 133.3, 13: 107 }; /** The same place, for a label a little above it. */
export const label = (k, up = .09) => { const [x, y, z] = spot(SIZE)(...FOUND[k]); return [x, y + up, z]; };
