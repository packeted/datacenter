// The modelling kit. Every shape in the world is made with these few tools, in metres, y up, and baked into site/data by tools/build.mjs.
// A shape is a G: points, normals, uv (in metres), colour, surface. Shapes move with .at() .rx() .ry() .rz() .mirror(), and join with join([...]).
// The same function is called once for each level of detail. Q.level is 0 (close), 1 (across a room) or 2 (far). Small parts drop out by themselves.
import { ShapeUtils, Vector2 } from 'three';
export const { sin, cos, PI, abs, min, max, hypot, sqrt, floor, ceil, round, atan2, tan } = Math, TAU = PI * 2;
export const Q = { level: 0, small: 0, seg: 1, bevel: true };
/** Level of detail for what is built next. small: anything whose longest side is under this many metres is left out. */
export function setLevel(n, scale = 1) { Q.level = n; Q.n = 0; Q.small = [0, .045, .22][n] * scale; Q.seg = [1, .55, .34][n]; Q.bevel = n === 0; }
export function rng(seed = 1) { let s = seed * 2654435761 >>> 0 || 1; const f = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; f.r = (a, b) => a + (b - a) * f(); f.i = (n) => floor(f() * n); f.pick = (a) => a[floor(f() * a.length)]; for (let i = 0; i < 5; i++) f(); return f; }
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => min(b, max(a, x));

// Surfaces. Each is a layer of the shared surface sheet (tools/tex.mjs); the colour comes from the shape.
export const LAYER = { plain: 0, paint: 1, brushed: 2, galv: 3, cast: 4, plastic: 5, rubber: 6, concrete: 7, polished: 8, precast: 9, asphalt: 10, gravel: 11, soil: 12, rust: 13, plate: 14, rib: 15, carpet: 16, tile: 17, fabric: 18, wood: 19, pcb: 20, braid: 21, insul: 22, copper: 23, dieA: 24, dieB: 25, hbm: 26, fin: 27,
  // patterns cut out by the shader, not in the sheet
  perf: 40, hex: 41, chain: 42, grate: 43, wire: 44, slot: 45, glass: 50, label: 60 };
const hexc = (h) => { if (Array.isArray(h)) return h; const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
/** A surface: M('paint', '#d8dadb', { r: roughness, m: metalness, e: glow 0..1, led: blink pattern 1..8, t: texture scale }). Call it with a number to get a lighter or darker one. */
export function M(layer, col = '#808080', o = {}) { const D = { plain: [.6, 0], paint: [.42, 0], brushed: [.34, 1], galv: [.48, .9], cast: [.62, .6], plastic: [.46, 0], rubber: [.72, 0], concrete: [.86, 0], polished: [.22, 0], precast: [.88, 0], asphalt: [.92, 0], gravel: [.95, 0], soil: [.96, 0], rust: [.9, .1], plate: [.42, .85], rib: [.45, 0], carpet: [.96, 0], tile: [.88, 0], fabric: [.94, 0], wood: [.5, 0], pcb: [.5, 0], braid: [.6, 0], insul: [.55, .2], copper: [.3, 1], dieA: [.12, .55], dieB: [.12, .55], hbm: [.25, .1], fin: [.35, 1], glass: [.05, 0], label: [.5, 0], perf: [.5, .4], hex: [.5, .4], chain: [.45, .9], grate: [.5, .85], wire: [.4, .9], slot: [.5, .4] }[layer]; if (!D) throw new Error('no surface ' + layer);
  const c = hexc(col), m = (k) => M(layer, c.map(v => clamp(v * k, 0, 255)), o); m.L = LAYER[layer]; m.c = c; m.r = o.r ?? D[0]; m.m = o.m ?? D[1]; m.e = o.led ? 128 + o.led * 8 + round((o.e ?? .5) * 7) : round(sqrt(clamp(o.e ?? 0)) * 127); m.t = o.t ?? 1; return m; }

export class G {
  constructor() { this.P = []; this.N = []; this.U = []; this.C = []; this.S = []; this.I = []; this.ph = (Q.n = (Q.n ?? 0) + 1) * 97 % 251 + 2; } // ph: when its lamps blink
  get n() { return this.P.length / 3; }
  v(x, y, z, nx, ny, nz, u, v, m, k = 1) { this.P.push(x, y, z); this.N.push(nx, ny, nz); this.U.push(u * m.t, v * m.t); this.C.push(clamp(m.c[0] * k, 0, 255), clamp(m.c[1] * k, 0, 255), clamp(m.c[2] * k, 0, 255), m.e > 127 ? this.ph : 255); this.S.push(m.L, round(m.r * 255), round(m.m * 255), m.e); return this.n - 1; }
  tri(a, b, c) { this.I.push(a, b, c); } quad(a, b, c, d) { this.I.push(a, b, c, a, c, d); }
  add(g) { if (!g) return this; if (Array.isArray(g)) { g.forEach(x => this.add(x)); return this; } const o = this.n; for (const k of ['P', 'N', 'U', 'C', 'S']) { const a = this[k], b = g[k]; for (let i = 0; i < b.length; i++) a.push(b[i]); } for (let i = 0; i < g.I.length; i++) this.I.push(g.I[i] + o); return this; }
  clone() { const g = new G(); for (const k of ['P', 'N', 'U', 'C', 'S', 'I']) g[k] = this[k].slice(); for (let i = 3; i < g.S.length; i += 4) if (g.S[i] > 127) g.C[i] = (g.C[i] + g.ph * 37) % 251 + 2; return g; }
  map(f, nf) { const P = this.P, N = this.N; for (let i = 0; i < P.length; i += 3) { const p = f(P[i], P[i + 1], P[i + 2]); P[i] = p[0]; P[i + 1] = p[1]; P[i + 2] = p[2]; if (nf) { const q = nf(N[i], N[i + 1], N[i + 2]); N[i] = q[0]; N[i + 1] = q[1]; N[i + 2] = q[2]; } } return this; }
  at(x = 0, y = 0, z = 0) { return this.map((a, b, c) => [a + x, b + y, c + z]); }
  rx(a) { const s = sin(a), c = cos(a), f = (x, y, z) => [x, y * c - z * s, y * s + z * c]; return this.map(f, f); }
  ry(a) { const s = sin(a), c = cos(a), f = (x, y, z) => [x * c + z * s, y, -x * s + z * c]; return this.map(f, f); }
  rz(a) { const s = sin(a), c = cos(a), f = (x, y, z) => [x * c - y * s, x * s + y * c, z]; return this.map(f, f); }
  scale(x, y = x, z = x) { const k = [1 / x, 1 / y, 1 / z]; this.map((a, b, c) => [a * x, b * y, c * z], (a, b, c) => { const v = [a * k[0], b * k[1], c * k[2]], l = hypot(...v) || 1; return v.map(q => q / l); }); if (x * y * z < 0) this.flip(); return this; }
  mirror(ax = 'x') { return this.scale(ax === 'x' ? -1 : 1, ax === 'y' ? -1 : 1, ax === 'z' ? -1 : 1); }
  flip() { for (let i = 0; i < this.I.length; i += 3) { const t = this.I[i + 1]; this.I[i + 1] = this.I[i + 2]; this.I[i + 2] = t; } return this; }
  tint(k) { for (let i = 0; i < this.C.length; i++) if (i % 4 < 3) this.C[i] = clamp(this.C[i] * (Array.isArray(k) ? k[i % 4] : k), 0, 255); return this; }
  /** Darken by position: f(x,y,z) gives 0..1. For the insides of deep things. */
  shade(f) { for (let i = 0; i < this.n; i++) { const k = f(this.P[i * 3], this.P[i * 3 + 1], this.P[i * 3 + 2]); for (let j = 0; j < 3; j++) this.C[i * 4 + j] *= k; } return this; }
  box() { const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let i = 0; i < this.P.length; i++) { a[i % 3] = min(a[i % 3], this.P[i]); b[i % 3] = max(b[i % 3], this.P[i]); } return [a, b]; }
  /** Stand it on the ground. */
  up() { const [a] = this.box(); return this.P.length ? this.at(0, -a[1], 0) : this; }
}
export const join = (...a) => new G().add(a.flat(9).filter(Boolean)), none = new G();
/** Copies of a shape: each place is [x,y,z] or [x,y,z,turn about y]. */
export const many = (g, at) => join(at.map(([x, y, z, a]) => { const h = g.clone(); if (a) h.ry(a); return h.at(x, y, z); }));
export const row = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const tiny = (...d) => max(...d.map(abs)) < Q.small, seg = (n, lo = 5) => max(lo, round(n * Q.seg));

/** A box round its own middle. b: bevel in metres (left out further away). faces: string of sides to leave out, from 'lrbtfk' (left right bottom top front(+z) back). */
export function box(w, h, d, m, o = {}) {
  if (tiny(w, h, d)) return new G(); const g = new G(), X = w / 2, Y = h / 2, Z = d / 2, skip = o.no || ''; let b = Q.bevel && o.b !== 0 ? min(o.b ?? min(.004, .12 * min(w, h, d)), X, Y, Z) : 0; const x = X - b, y = Y - b, z = Z - b, V = (...a) => g.v(...a), F = [];
  const face = (c, f) => { if (skip.includes(c)) { F.push(null); return; } F.push(f()); };
  face('r', () => [V(X, -y, z, 1, 0, 0, -z, -y, m), V(X, -y, -z, 1, 0, 0, z, -y, m), V(X, y, -z, 1, 0, 0, z, y, m), V(X, y, z, 1, 0, 0, -z, y, m)]);
  face('l', () => [V(-X, -y, -z, -1, 0, 0, -z, -y, m), V(-X, -y, z, -1, 0, 0, z, -y, m), V(-X, y, z, -1, 0, 0, z, y, m), V(-X, y, -z, -1, 0, 0, -z, y, m)]);
  face('t', () => [V(-x, Y, z, 0, 1, 0, -x, -z, m), V(x, Y, z, 0, 1, 0, x, -z, m), V(x, Y, -z, 0, 1, 0, x, z, m), V(-x, Y, -z, 0, 1, 0, -x, z, m)]);
  face('b', () => [V(-x, -Y, -z, 0, -1, 0, -x, -z, m), V(x, -Y, -z, 0, -1, 0, x, -z, m), V(x, -Y, z, 0, -1, 0, x, z, m), V(-x, -Y, z, 0, -1, 0, -x, z, m)]);
  face('f', () => [V(-x, -y, Z, 0, 0, 1, -x, -y, m), V(x, -y, Z, 0, 0, 1, x, -y, m), V(x, y, Z, 0, 0, 1, x, y, m), V(-x, y, Z, 0, 0, 1, -x, y, m)]);
  face('k', () => [V(x, -y, -Z, 0, 0, -1, -x, -y, m), V(-x, -y, -Z, 0, 0, -1, x, -y, m), V(-x, y, -Z, 0, 0, -1, x, y, m), V(x, y, -Z, 0, 0, -1, -x, y, m)]);
  F.forEach(f => f && g.quad(...f)); if (!b || skip) return g; const [R, L, T, B, A, K] = F;
  g.quad(A[1], R[0], R[3], A[2]); g.quad(L[1], A[0], A[3], L[2]); g.quad(R[1], K[0], K[3], R[2]); g.quad(K[1], L[0], L[3], K[2]); // uprights
  g.quad(A[3], A[2], T[1], T[0]); g.quad(R[3], R[2], T[2], T[1]); g.quad(K[3], K[2], T[3], T[2]); g.quad(L[3], L[2], T[0], T[3]); // top edges
  g.quad(B[3], B[2], A[1], A[0]); g.quad(B[2], B[1], R[1], R[0]); g.quad(B[1], B[0], K[1], K[0]); g.quad(B[0], B[3], L[1], L[0]); // bottom edges
  g.tri(A[2], R[3], T[1]); g.tri(R[2], K[3], T[2]); g.tri(K[2], L[3], T[3]); g.tri(L[2], A[3], T[0]); g.tri(R[0], A[1], B[2]); g.tri(K[0], R[1], B[1]); g.tri(L[0], K[1], B[0]); g.tri(A[0], L[1], B[3]); return g;
}
/** A box given by its two corners. */
export const block = (x0, y0, z0, x1, y1, z1, m, o) => box(abs(x1 - x0), abs(y1 - y0), abs(z1 - z0), m, o).at((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
/** An upright cylinder standing on y = 0. r2: radius at the top. b: bevel. open: no ends. */
export function cyl(r, h, m, o = {}) { if (tiny(r * 2, h, (o.r2 ?? r) * 2)) return new G(); const r2 = o.r2 ?? r, b = Q.bevel && !o.open ? min(o.b ?? .08 * min(r, h), .006) : 0, p = []; if (!o.open) p.push([0, 0]); if (b) p.push([r - b, 0], [r, b], [r2, h - b], [r2 - b, h]); else p.push([r, 0], [r2, h]); if (!o.open) p.push([0, h]); return lathe(p, m, o.seg ?? clamp(round(14 + r * 40), 12, 64), o); }
/** Turn a profile [[radius, height], ...] round the y axis. Corners sharper than 35 degrees stay sharp. */
export function lathe(p, m, n = 24, o = {}) { const g = new G(), S = o.exact ? n : seg(n, 6), a0 = o.a0 ?? 0, a1 = o.a1 ?? TAU; let L = 0; const nrm = []; for (let i = 0; i < p.length - 1; i++) { const dx = p[i + 1][0] - p[i][0], dy = p[i + 1][1] - p[i][1], l = hypot(dx, dy) || 1; nrm.push([dy / l, -dx / l]); }
  for (let i = 0; i < p.length - 1; i++) { const A = p[i], B = p[i + 1], n0 = nrm[i], pv = nrm[i - 1], nx = nrm[i + 1], sm = (q) => q && q[0] * n0[0] + q[1] * n0[1] > .8 ? [(q[0] + n0[0]) / 2, (q[1] + n0[1]) / 2] : n0, na = sm(pv), nb = sm(nx), l = hypot(B[0] - A[0], B[1] - A[1]), R = max(A[0], B[0]), flat = abs(n0[1]) > .9, r0 = []; if (l < 1e-7) continue;
    for (let j = 0; j <= S; j++) { const t = a0 + (a1 - a0) * j / S, c = cos(t), s = sin(t), uv = (q, k) => flat ? [q[0] * c, q[0] * s] : [t * R, L + k]; r0.push(g.v(A[0] * c, A[1], A[0] * s, na[0] * c, na[1], na[0] * s, ...uv(A, 0), m), g.v(B[0] * c, B[1], B[0] * s, nb[0] * c, nb[1], nb[0] * s, ...uv(B, l), m)); }
    for (let j = 0; j < S; j++) { const a = r0[j * 2], b = r0[j * 2 + 1], c = r0[j * 2 + 3], d = r0[j * 2 + 2]; if (B[0] > 1e-7) g.tri(a, b, c); if (A[0] > 1e-7) g.tri(a, c, d); } L += l; } return g; }
/** Round the corners of a path: radius R at each bend. */
export function bends(pts, R = .1, k = 6) { const o = [pts[0]], n = max(2, round(k * Q.seg + .4)); for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], u = a.map((v, j) => v - b[j]), w = c.map((v, j) => v - b[j]), lu = hypot(...u), lw = hypot(...w), d = min(R, lu * .49, lw * .49); if (lu < 1e-6 || lw < 1e-6) continue; const p = b.map((v, j) => v + u[j] / lu * d), q = b.map((v, j) => v + w[j] / lw * d); for (let s = 0; s <= n; s++) { const t = s / n; o.push(b.map((v, j) => (1 - t) ** 2 * p[j] + 2 * t * (1 - t) * v + t * t * q[j])); } } o.push(pts.at(-1)); return o; }
/** A smooth curve through the points. */
export function curve(pts, k = 8) { const o = [], n = max(2, round(k * Q.seg)), P = (i) => pts[clamp(i, 0, pts.length - 1)]; for (let i = 0; i < pts.length - 1; i++) for (let s = 0; s < n; s++) { const t = s / n, [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)]; o.push(b.map((v, j) => .5 * (2 * v + (c[j] - a[j]) * t + (2 * a[j] - 5 * v + 4 * c[j] - d[j]) * t * t + (3 * v - a[j] - 3 * c[j] + d[j]) * t ** 3))); } o.push(pts.at(-1)); return o; }
/** A round tube along a path. R: bend radius (makes corners round); smooth: 1 for a curve through the points. r may be a function of 0..1. */
export function tube(pts, r, m, o = {}) { const rr = typeof r === 'function' ? r : () => r; if (2 * rr(.5) < Q.small * .28) return new G(); let p = o.smooth ? curve(pts, o.k ?? 8) : o.R ? bends(pts, o.R, o.k ?? 6) : pts; p = p.filter((q, i) => !i || hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1], q[2] - p[i - 1][2]) > 1e-6); const n = o.seg ?? clamp(round(10 + rr(.5) * 60), 8, 40), S = seg(n, 4), g = new G(), N = p.length; if (N < 2) return g; let L = 0, T = 0; for (let i = 1; i < N; i++) T += hypot(...p[i].map((v, j) => v - p[i - 1][j]));
  const dir = (i) => { const a = p[max(0, i - 1)], b = p[min(N - 1, i + 1)], d = b.map((v, j) => v - a[j]), l = hypot(...d) || 1; return d.map(v => v / l); }; let d = dir(0), up = abs(d[1]) < .9 ? [0, 1, 0] : [1, 0, 0]; const X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], U = (a) => { const l = hypot(...a) || 1; return a.map(v => v / l); }; let e = U(X(d, up)), f = X(e, d);
  for (let i = 0; i < N; i++) { if (i) L += hypot(...p[i].map((v, j) => v - p[i - 1][j])); d = dir(i); e = U(X(d, f)); f = X(e, d); const q = rr(L / T); for (let j = 0; j <= S; j++) { const t = TAU * j / S, c = cos(t), s = sin(t), nx = e.map((v, k) => v * c + f[k] * s); g.v(p[i][0] + nx[0] * q, p[i][1] + nx[1] * q, p[i][2] + nx[2] * q, ...nx, t * q, L, m); } }
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j; g.quad(a, a + S + 1, a + S + 2, a + 1); }
  if (!o.open) for (const [i, sg] of [[0, -1], [N - 1, 1]]) { const D = dir(i).map(v => v * sg), c = g.v(...p[i], ...D, 0, 0, m), b = i * (S + 1), k = []; for (let j = 0; j <= S; j++) { const o3 = (b + j) * 3; k.push(g.v(g.P[o3], g.P[o3 + 1], g.P[o3 + 2], ...D, g.N[o3] * rr(0), g.N[o3 + 2] * rr(0), m)); } for (let j = 0; j < S; j++) sg > 0 ? g.tri(c, k[j + 1], k[j]) : g.tri(c, k[j], k[j + 1]); } return g; }
/** Push a flat outline [[x, y], ...] out along z, from 0 to d. holes: more outlines. b: bevel on the front edge. */
export function slab(poly, d, m, o = {}) { const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]); if (tiny(max(...xs) - min(...xs), max(...ys) - min(...ys), d)) return new G(); const g = new G(), ar = (P) => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0), C = ar(poly) < 0 ? [...poly].reverse() : poly, H = (o.holes || []).map(h => ar(h) > 0 ? [...h].reverse() : h), v2 = (P) => P.map(p => new Vector2(...p)), T = ShapeUtils.triangulateShape(v2(C), H.map(v2)), all = [...C, ...H.flat()];
  for (const [z, nz] of [[d, 1], [0, -1]]) { if (o.no?.includes(nz > 0 ? 'f' : 'k')) continue; const b = g.n; all.forEach(p => g.v(p[0], p[1], z, 0, 0, nz, p[0], p[1], m)); T.forEach(t => nz > 0 ? g.tri(b + t[0], b + t[1], b + t[2]) : g.tri(b + t[0], b + t[2], b + t[1])); }
  if (!o.no?.includes('s')) for (const P of [C, ...H]) { let L = 0; const E = P.map((p, i) => { const q = P[(i + 1) % P.length], dx = q[0] - p[0], dy = q[1] - p[1], l = hypot(dx, dy) || 1; return [dy / l, -dx / l, l]; }); P.forEach((p, i) => { const q = P[(i + 1) % P.length], n = E[i], pr = E[(i + P.length - 1) % P.length], nx = E[(i + 1) % P.length], sm = (k) => k[0] * n[0] + k[1] * n[1] > .8 ? [(k[0] + n[0]) / 2, (k[1] + n[1]) / 2] : n, a = sm(pr), b = sm(nx); if (n[2] < 1e-7) return; g.quad(g.v(p[0], p[1], d, a[0], a[1], 0, L, d, m), g.v(p[0], p[1], 0, a[0], a[1], 0, L, 0, m), g.v(q[0], q[1], 0, b[0], b[1], 0, L + n[2], 0, m), g.v(q[0], q[1], d, b[0], b[1], 0, L + n[2], d, m)); L += n[2]; }); } return g; }
export const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], disc = (x, y, r, n = 20) => row(max(6, round(n * Q.seg)), (i) => [x + r * cos(TAU * i / max(6, round(n * Q.seg))), y + r * sin(TAU * i / max(6, round(n * Q.seg)))]);
export const rrect = (x0, y0, x1, y1, r, n = 4) => [[x1 - r, y1 - r, 0], [x0 + r, y1 - r, 1], [x0 + r, y0 + r, 2], [x1 - r, y0 + r, 3]].flatMap(([x, y, q]) => row(max(1, round(n * Q.seg)) + 1, (i) => { const k = max(1, round(n * Q.seg)), a = (q + i / k) * PI / 2; return [x + r * cos(a), y + r * sin(a)]; }));
/** A flat sheet facing +z (w by h), or facing up with flat: 1. Two-sided with two: 1. cut: size of the pieces, for light that changes across it. */
export function plane(w, h, m, o = {}) { if (tiny(w, h)) return new G(); const g = new G(), a = o.cut ? max(1, ceil(w / o.cut)) : 1, b = o.cut ? max(1, ceil(h / o.cut)) : 1; for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) { const x = (i / a - .5) * w, y = (j / b - .5) * h; g.v(x, y, 0, 0, 0, 1, x, y, m); } for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const k = j * (a + 1) + i; g.quad(k, k + 1, k + a + 2, k + a + 1); } if (o.two) g.add(g.clone().ry(PI).at(0, 0, -.001)); return o.flat ? g.rx(-PI / 2) : g; }
/** Rolled steel: kind 'I', 'C', 'L' or 'T', h high, w wide, along x for length len, round its middle. */
export function steel(kind, len, h, w, m, t = .012) { const H = h / 2, W = w / 2, s = { I: [[-W, -H], [W, -H], [W, -H + t], [t / 2, -H + t], [t / 2, H - t], [W, H - t], [W, H], [-W, H], [-W, H - t], [-t / 2, H - t], [-t / 2, -H + t], [-W, -H + t]], C: [[-W, -H], [W, -H], [W, -H + t], [-W + t, -H + t], [-W + t, H - t], [W, H - t], [W, H], [-W, H]], L: [[-W, -H], [W, -H], [W, -H + t], [-W + t, -H + t], [-W + t, H], [-W, H]], T: [[-t / 2, -H], [t / 2, -H], [t / 2, H - t], [W, H - t], [W, H], [-W, H], [-W, H - t], [-t / 2, H - t]] }[kind]; if (Q.level > 1) return box(len, h, kind === 'I' ? w * .5 : w, m); return slab(s, len, m).at(0, 0, -len / 2).ry(PI / 2); }
/** A bar between two points, of square section a (or a by b). */
export function bar(p, q, a, m, b = a) { const d = q.map((v, i) => v - p[i]), L = hypot(...d); if (max(a, b) < Q.small * .2) return new G(); const g = box(a, L, b, m, { b: Q.level ? 0 : undefined }), yaw = atan2(d[0], d[2]), pit = atan2(hypot(d[0], d[2]), d[1]); return g.rx(pit).ry(yaw).at(...p.map((v, i) => (v + q[i]) / 2)); }
/** A ladder-type cable tray along x. */
export function tray(len, w, h, m, step = .3) { return join(box(len, h, .012, m).at(0, 0, w / 2), box(len, h, .012, m).at(0, 0, -w / 2), Q.level < 2 && row(floor(len / step) + 1, i => box(.03, .02, w, m, { b: 0 }).at(-len / 2 + i * step, -h / 2 + .012, 0))); }
/** Bolts: hexagon heads at the given places, standing on +z. */
export const bolts = (at, r, m, h = r * .7) => Q.level ? new G() : join(at.map(([x, y, z = 0]) => lathe([[0, h], [r * .86, h], [r, h * .8], [r, 0]].reverse(), m, 6, { exact: 1 }).rx(PI / 2).at(x, y, z)));
/** Louvres in a w by h opening, facing +z. */
export function louvre(w, h, m, o = {}) { const p = o.pitch ?? .09, n = max(2, round(h / p)), q = h / n, d = o.d ?? .06, fr = o.frame ?? .04, back = o.back ?? m(.18), L = Q.level > 1 ? [plane(w, h, m(.62)).at(0, 0, d * .4)] : [plane(w, h, back), row(n, i => slab([[0, 0], [d, -q * .55], [d, -q * .55 + .004], [0, q * .28]], w - .004, m, { no: 'fk' }).ry(-PI / 2).at((w - .004) / 2, -h / 2 + (i + .72) * q, 0))]; return join(L, fr && [box(w + fr * 2, fr, d + .01, m).at(0, h / 2 + fr / 2, d / 2), box(w + fr * 2, fr, d + .01, m).at(0, -h / 2 - fr / 2, d / 2), box(fr, h, d + .01, m).at(-w / 2 - fr / 2, 0, d / 2), box(fr, h, d + .01, m).at(w / 2 + fr / 2, 0, d / 2)]); }
/** Blades of an axial fan of radius r, turning about y. Give it its own node to make it turn. */
export function fan(r, n, m, hub = .22) { const rh = r * hub, g = new G(), ns = max(2, round(7 * Q.seg)), nc = max(1, round(4 * Q.seg)); if (r < Q.small) return g; for (let b = 0; b < n; b++) { const a0 = TAU * b / n; for (const sd of [1, -1]) { const s = g.n; for (let i = 0; i <= ns; i++) for (let j = 0; j <= nc; j++) { const t = i / ns, q = lerp(rh * .95, r * .97, t), ch = r * lerp(.42, .36, t) * (t > .9 ? 1 - (t - .9) * 3 : 1), u = j / nc - .5, pitch = lerp(.95, .42, t), cam = (.25 - u * u) * ch * .28, a = a0 + (u * ch * cos(pitch) + .12 * r * t * t) / q, y = -u * ch * sin(pitch) + cam, nn = [-sin(a) * sin(pitch), cos(pitch), cos(a) * sin(pitch)].map(v => v * sd); g.v(q * cos(a), y + sd * .0015, q * sin(a), ...nn, t * r, u * ch, m); } for (let i = 0; i < ns; i++) for (let j = 0; j < nc; j++) { const k = s + i * (nc + 1) + j; sd > 0 ? g.quad(k, k + 1, k + nc + 2, k + nc + 1) : g.quad(k, k + nc + 1, k + nc + 2, k + 1); } } } return g.add(lathe([[0, -r * .1], [rh * .9, -r * .1], [rh, -r * .07], [rh, r * .06], [rh * .8, r * .1], [0, r * .11]], m(.9), 24)); }

// Words and signs: drawn into one sheet for each bundle by tools/build.mjs.
export const signs = { list: [], key: new Map() };
/** A flat printed label facing +z, w by h metres. html-free: lines of text, or an SVG body in a box of 1000 by 1000*h/w. o: { bg, fg, size (share of the height), weight, font, align, svg, r, m, e, px (dots across) } */
export function label(w, h, text, o = {}) { if (max(w, h) < Q.small * 1.3) return new G(); const k = JSON.stringify([w, h, text, o]); let i = signs.key.get(k); if (i === undefined) { i = signs.list.length; signs.list.push({ w, h, text, o }); signs.key.set(k, i); } const m = M('label', '#ffffff', { r: o.r ?? .5, m: o.m ?? 0, e: o.e ?? 0 }), g = new G(); // uv are filled in once the sheet is laid out
  g.v(-w / 2, -h / 2, 0, 0, 0, 1, 0, 0, m); g.v(w / 2, -h / 2, 0, 0, 0, 1, 1, 0, m); g.v(w / 2, h / 2, 0, 0, 0, 1, 1, 1, m); g.v(-w / 2, h / 2, 0, 0, 0, 1, 0, 1, m); g.quad(0, 1, 2, 3); for (let q = 0; q < 4; q++) { g.U[q * 2] += 2 + i * 4; } return g; }

// What a bundle holds. Each model is a function called once for each level, returning a G, or { part: G, ... } when parts move by themselves.
export const model = (fn, o = {}) => ({ fn, ...o });
