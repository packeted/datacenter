// A figure's bones: recorded movements mixed together, then the parts that are worked out on the spot: where the head and eyes look, an arm that points,
// hands that reach, feet that stay where they stand. Everything is worked out in the world's own metres; y is up, a figure at yaw 0 faces +z, its left is +x.
import { MeshoptDecoder } from '../lib/meshopt_decoder.module.js'; import { bytes } from './assets.js'; import { sin, cos, PI, hypot, sqrt, abs, min, max, floor, exp, atan2, acos, clamp, smooth } from './util.js';
export const wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2));
/** Bones in order, parents first (the same order as in people.json). */
const side = (s) => [`${s}_Clavicle`, `${s}_UpperArm`, `${s}_Forearm`, `${s}_Hand`, ...[0, 1, 2, 3, 4].flatMap((f) => [`${s}_Finger${f}`, `${s}_Finger${f}1`, `${s}_Finger${f}2`])], leg = (s) => [`${s}_Thigh`, `${s}_Calf`, `${s}_Foot`, `${s}_Toe0`];
export const BONES = ['Root', 'Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'LEye', 'REye', ...side('L'), ...side('R'), ...leg('L'), ...leg('R')], N = BONES.length, BI = Object.fromEntries(BONES.map((b, i) => [b, i]));
const { Spine1, Spine2, Neck, Head, LEye, REye } = BI, ARM = { l: BI.L_Clavicle, r: BI.R_Clavicle }, LEG = [BI.L_Thigh, BI.R_Thigh]; export { LEG };

// ---- turns as four numbers in a long list ----
const mul = (o, k, a, i, b, j) => { const x = a[i], y = a[i + 1], z = a[i + 2], w = a[i + 3], X = b[j], Y = b[j + 1], Z = b[j + 2], W = b[j + 3]; o[k] = w * X + x * W + y * Z - z * Y; o[k + 1] = w * Y - x * Z + y * W + z * X; o[k + 2] = w * Z + x * Y - y * X + z * W; o[k + 3] = w * W - x * X - y * Y - z * Z; };
const spin = (q, i, x, y, z, o) => { const a = q[i], b = q[i + 1], c = q[i + 2], w = q[i + 3], tx = 2 * (b * z - c * y), ty = 2 * (c * x - a * z), tz = 2 * (a * y - b * x); o[0] = x + w * tx + b * tz - c * ty; o[1] = y + w * ty + c * tx - a * tz; o[2] = z + w * tz + a * ty - b * tx; return o; };
const unit = (q, i) => { const l = 1 / (hypot(q[i], q[i + 1], q[i + 2], q[i + 3]) || 1); for (let k = 0; k < 4; k++) q[i + k] *= l; };
const mix = (q, i, p, j, t) => { const s = q[i] * p[j] + q[i + 1] * p[j + 1] + q[i + 2] * p[j + 2] + q[i + 3] * p[j + 3] < 0 ? -t : t; for (let k = 0; k < 4; k++) q[i + k] = q[i + k] * (1 - t) + p[j + k] * s; unit(q, i); };
const about = (x, y, z, a, o) => { const s = sin(a / 2); o[0] = x * s; o[1] = y * s; o[2] = z * s; o[3] = cos(a / 2); return o; };
/** The shortest turn from one direction to another. */
const between = (a, b, o) => { const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; if (d < -.9999) return about(0, 1, 0, PI, o); o[0] = a[1] * b[2] - a[2] * b[1]; o[1] = a[2] * b[0] - a[0] * b[2]; o[2] = a[0] * b[1] - a[1] * b[0]; o[3] = 1 + d; unit(o, 0); return o; };
const norm = (v) => { const l = hypot(v[0], v[1], v[2]) || 1; v[0] /= l; v[1] /= l; v[2] /= l; return v; }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** A turn from its three axes (columns). */
const frame = (x, y, z, o) => { const t = x[0] + y[1] + z[2]; if (t > 0) { const s = .5 / sqrt(t + 1); o[3] = .25 / s; o[0] = (y[2] - z[1]) * s; o[1] = (z[0] - x[2]) * s; o[2] = (x[1] - y[0]) * s; } else if (x[0] > y[1] && x[0] > z[2]) { const s = 2 * sqrt(1 + x[0] - y[1] - z[2]); o[3] = (y[2] - z[1]) / s; o[0] = .25 * s; o[1] = (y[0] + x[1]) / s; o[2] = (z[0] + x[2]) / s; } else if (y[1] > z[2]) { const s = 2 * sqrt(1 + y[1] - x[0] - z[2]); o[3] = (z[0] - x[2]) / s; o[0] = (y[0] + x[1]) / s; o[1] = .25 * s; o[2] = (z[1] + y[2]) / s; } else { const s = 2 * sqrt(1 + z[2] - x[0] - y[1]); o[3] = (x[1] - y[0]) / s; o[0] = (z[0] + x[2]) / s; o[1] = (z[1] + y[2]) / s; o[2] = .25 * s; } return o; };

// ---- recorded movements ----
export async function moves(sex) {
  await MeshoptDecoder.ready; const b = await bytes(`data/people_moves_${sex}.bin`), n = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), at = 4 + n;
  for (const c of Object.values(H.clips)) { const un = (r, k) => { const o = new Uint8Array(k * 8); MeshoptDecoder.decodeVertexBuffer(o, k, 8, new Uint8Array(b, at + r[0], r[1])); return new Int16Array(o.buffer); }; c.Q = un(c.q, c.n * N); c.P = un(c.p, c.n * 2); c.rate = (c.n - 1) / c.secs; }
  return H.clips;
}
const QK = 1 / 32767, PK = 1 / 8192;
/** A pose being mixed: turns of all bones against their parents, where the hips are, where the lower back starts. */
class Pose {
  q = new Float64Array(N * 4); p = new Float64Array(6); w = new Float64Array(N); pw = 0;
  clear() { this.q.fill(0); this.p.fill(0); this.w.fill(0); this.pw = 0; }
  add(c, t, W, ox = 0, oz = 0, mask = null) {
    if (W <= 0) return; const f = clamp(t / c.secs) * (c.n - 1), i = min(c.n - 2, floor(f)), k = f - i, { Q, P } = c, n = c.n, q = this.q; for (let b = 0; b < N; b++) { const m = mask ? W * mask[b] : W; if (m <= 0) continue; const j = (b * n + i) * 4, o = b * 4; const x = Q[j] + (Q[j + 4] - Q[j]) * k, y = Q[j + 1] + (Q[j + 5] - Q[j + 1]) * k, z = Q[j + 2] + (Q[j + 6] - Q[j + 2]) * k, w = Q[j + 3] + (Q[j + 7] - Q[j + 3]) * k, s = (q[o] * x + q[o + 1] * y + q[o + 2] * z + q[o + 3] * w < 0 ? -m : m) * QK; q[o] += x * s; q[o + 1] += y * s; q[o + 2] += z * s; q[o + 3] += w * s; this.w[b] += m; }
    const m = mask ? W * mask[0] : W; for (let s = 0; s < 2; s++) for (let e = 0; e < 3; e++) { const j = (s * n + i) * 4 + e; this.p[s * 3 + e] += (P[j] + (P[j + 4] - P[j]) * k) * PK * m; } this.p[0] += ox * m; this.p[2] += oz * m; this.pw += m;
  }
  done() { for (let b = 0; b < N; b++) unit(this.q, b * 4); if (this.pw) for (let i = 0; i < 6; i++) this.p[i] /= this.pw; }
}
/** How a pointing hand is held: bend of each finger joint, thumb first. */
const POINT = [[.25, .35, .5], [.02, .06, .05], [1.25, 1.55, .9], [1.35, 1.55, .9], [1.4, 1.5, .9]], OPEN = [[.1, .1, .1], [.1, .12, .1], [.14, .16, .1], [.2, .2, .12], [.26, .22, .14]];

export class Rig {
  /** rest: how the figure stood when it was made, [x, y, z, turn] of each bone against its parent. */
  constructor(rest, parent, scale = 1) {
    this.par = parent; this.s = scale; this.lp = new Float64Array(N * 3); this.P = new Float64Array(N * 3); this.Q = new Float64Array(N * 4); this.iq = new Float64Array(N * 4); this.ip = new Float64Array(N * 3); this.pose = new Pose(); this.rest = rest;
    const q = new Float64Array(N * 4); rest.forEach((r, b) => { this.lp.set(r.slice(0, 3), b * 3); q.set(r.slice(3), b * 4); }); this.rq = q; this.x = this.y = this.z = this.yaw = 0; this.pose.q.set(q); this.pose.p.set([...rest[0].slice(0, 3), ...rest[2].slice(0, 3)]); this.fk(0, N, 1); // standing as made, at the middle of the world: what the skin is fastened to
    for (let b = 0; b < N; b++) { this.iq.set([-this.Q[b * 4], -this.Q[b * 4 + 1], -this.Q[b * 4 + 2], this.Q[b * 4 + 3]], b * 4); this.ip.set(this.P.subarray(b * 3, b * 3 + 3), b * 3); }
    this.out = new Float32Array((N * 2 + 1) * 16); const len = (b) => hypot(...rest[b].slice(0, 3)); this.arm = { l: [len(ARM.l + 2), len(ARM.l + 3)], r: [len(ARM.r + 2), len(ARM.r + 3)] }; this.leg = LEG.map((t) => [len(t + 1), len(t + 2)]);
    this.pinky = { l: Math.sign(rest[ARM.l + 4 + 12][2] - rest[ARM.l + 4 + 3][2]), r: Math.sign(rest[ARM.r + 4 + 12][2] - rest[ARM.r + 4 + 3][2]) }; // which way across the hand the little finger lies
    this.gaze = { k: 0, yaw: 0, pitch: 0, vy: 0, vp: 0, on: false, eye: [0, 0], jx: 0, jy: 0, next: 0 }; this.aim = { l: { k: 0, d: [0, -1, 0] }, r: { k: 0, d: [0, -1, 0] } }; this.grip = { l: { k: 0, to: null }, r: { k: 0, to: null } }; this.foot = [0, 1].map(() => ({ on: false, x: 0, z: 0, a: 0, ox: 0, oz: 0, oa: 0, step: null, lift: 0 })); this.t = 0; this.fresh = true;
  }
  /** Bones a .. b-1 from their parents. */
  fk(a, b, s = this.s) {
    const { P, Q, lp, par, pose } = this, v = [0, 0, 0]; for (let i = a; i < b; i++) { const k = i * 4, j = i * 3; if (!i) { const y = [0, sin(this.yaw / 2), 0, cos(this.yaw / 2)]; mul(Q, 0, y, 0, pose.q, 0); spin(y, 0, pose.p[0] * s, pose.p[1] * s, pose.p[2] * s, v); P[0] = this.x + v[0]; P[1] = this.y + v[1]; P[2] = this.z + v[2]; continue; } const p = par[i]; mul(Q, k, Q, p * 4, pose.q, k); if (i === 2) spin(Q, p * 4, pose.p[3] * s, pose.p[4] * s, pose.p[5] * s, v); else spin(Q, p * 4, lp[j] * s, lp[j + 1] * s, lp[j + 2] * s, v); P[j] = P[p * 3] + v[0]; P[j + 1] = P[p * 3 + 1] + v[1]; P[j + 2] = P[p * 3 + 2] + v[2]; }
  }
  at(b) { return [this.P[b * 3], this.P[b * 3 + 1], this.P[b * 3 + 2]]; }
  /** Turn a bone in the world; its children follow when they are worked out next. */
  turn(b, q) { mul(this.Q, b * 4, q, 0, this.Q, b * 4); unit(this.Q, b * 4); }
  axis(b, x, y, z) { return spin(this.Q, b * 4, x, y, z, [0, 0, 0]); }

  /** Where to look: a point in the world, or null. */
  solve(dt, look, lively) {
    const T = [0, 0, 0, 1]; this.t += dt; this.fk(0, 5); const lean = this.lean ?? 0; if (abs(lean) > 1e-3) { about(0, 1, 0, lean * .4, T); this.turn(Spine1, T); this.child(Spine2); about(0, 1, 0, lean * .6, T); this.turn(Spine2, T); } this.child(Neck); this.child(Head); this.face(dt, look, lively); this.arms(dt); this.fk(LEG[0], N);
  }
  child(b) { const a = this.par[b]; mul(this.Q, b * 4, this.Q, a * 4, this.pose.q, b * 4); const v = spin(this.Q, a * 4, this.lp[b * 3] * this.s, this.lp[b * 3 + 1] * this.s, this.lp[b * 3 + 2] * this.s, [0, 0, 0]); for (let k = 0; k < 3; k++) this.P[b * 3 + k] = this.P[a * 3 + k] + v[k]; }
  face(dt, look, lively) {
    const G = this.gaze, T = [0, 0, 0, 1], up = [0, 1, 0], f = this.axis(Head, 0, 1, 0), y0 = atan2(f[0], f[2]), p0 = Math.asin(clamp(f[1], -1, 1)), body = this.yaw + (this.lean ?? 0) * .7; const E = this.at(Head); E[1] += .1 * this.s; let ty = y0, tp = p0; const nod = (this.nod ?? 0), tilt = this.tilt ?? 0;
    if (look) { const d = [look[0] - E[0], look[1] - E[1], look[2] - E[2]], far = hypot(d[0], d[2]); let a = wrap(atan2(d[0], d[2]) - body); if (abs(a) > 2.2) a = clamp(a, -.6, .6) * 0; ty = body + clamp(a, -1.25, 1.25); tp = clamp(atan2(d[1], far), -.75, .7); } G.k += ((look ? 1 : 0) - G.k) * (1 - exp(-dt * 4.5));
    // The head comes round like a weight on a spring; it starts from where the recording has it.
    if (this.fresh || !(G.k > .002) || !(abs(G.yaw) + abs(G.pitch) < 99)) { G.yaw = y0; G.pitch = p0; G.vy = G.vp = 0; this.eyes = null; } if (look) { const w = 7.2, h = min(dt, .033); for (let t = dt; t > 1e-5; t -= h) { const e = min(h, t); G.vy += (wrap(ty - G.yaw) * w * w - 2 * w * .92 * G.vy) * e; G.vp += ((tp - G.pitch) * w * w - 2 * w * .92 * G.vp) * e; G.yaw += G.vy * e; G.pitch += G.vp * e; } }
    const dy = wrap(G.yaw - y0) * G.k * .9, dp = (G.pitch - p0) * G.k * .8 - nod; const part = (b, k) => { about(0, 1, 0, dy * k, T); this.turn(b, T); const g = this.axis(b, 0, 1, 0), r = norm(cross(up, [g[0], 0, g[2]])); about(r[0], r[1], r[2], -dp * k, T); this.turn(b, T); }; part(Neck, .42); this.child(Head); part(Head, .58); if (tilt) { const g = this.axis(Head, 0, 1, 0); about(g[0], g[1], g[2], tilt, T); this.turn(Head, T); }
    // Eyes get there first, and are never quite still.
    if (this.t > G.next) { G.next = this.t + .4 + Math.random() * 1.9; const r = look ? .022 : .09; G.jx = (Math.random() - .5) * 2 * r; G.jy = (Math.random() - .5) * 1.2 * r; } const k = 1 - exp(-dt * 30);
    for (const [e, b] of [[0, LEye], [1, REye]]) { this.child(b); const g = this.axis(Head, 0, 1, 0), h0 = atan2(g[0], g[2]), q0 = Math.asin(clamp(g[1], -1, 1)), p = this.at(b); let a = G.jx, c = G.jy - q0 * .5; if (look) { const d = [look[0] - p[0], look[1] - p[1], look[2] - p[2]]; a += clamp(wrap(atan2(d[0], d[2]) - h0), -.55, .55); c = G.jy + clamp(atan2(d[1], hypot(d[0], d[2])) - q0, -.4, .35); } const s = this.eyes ??= [[0, 0], [0, 0]]; s[e][0] += (a - s[e][0]) * k; s[e][1] += (c - s[e][1]) * k; const o = h0 + s[e][0], u = q0 + s[e][1], want = [sin(o) * cos(u), sin(u), cos(o) * cos(u)]; this.turn(b, between(this.axis(b, 1, 0, 0), want, T)); } this.lids = (this.eyes[0][1] + this.eyes[1][1]) / 2; this.fresh = false;
  }
  /** Shoulder to hand: bend the elbow so that the hand comes to where it is wanted. hand: turn for it, or null to leave it. */
  reach(s, to, k, hand, out = .5) {
    const c = ARM[s], u = c + 1, f = c + 2, h = c + 3, T = [0, 0, 0, 1], S = this.at(u), [a0, b0] = this.arm[s], a = a0 * this.s, b = b0 * this.s, d = [to[0] - S[0], to[1] - S[1], to[2] - S[2]]; let L = hypot(...d); const D = norm([...d]); L = clamp(L, abs(a - b) + .02, (a + b) * .9995); const sg = s === 'l' ? 1 : -1, yaw = this.yaw, pole = norm([cos(yaw) * sg * out, -1, -sin(yaw) * sg * out]), ca = clamp((a * a + L * L - b * b) / (2 * a * L), -1, 1), sa = sqrt(1 - ca * ca), pd = dot(pole, D), e = norm([pole[0] - D[0] * pd, pole[1] - D[1] * pd, pole[2] - D[2] * pd]), E = [0, 1, 2].map((i) => S[i] + D[i] * a * ca + e[i] * a * sa), H = [0, 1, 2].map((i) => S[i] + D[i] * L), keep = [u, f, h].map((q) => this.Q.slice(q * 4, q * 4 + 4));
    this.turn(u, between(this.axis(u, 1, 0, 0), norm([E[0] - S[0], E[1] - S[1], E[2] - S[2]]), T)); this.child(f); this.turn(f, between(this.axis(f, 1, 0, 0), norm([H[0] - E[0], H[1] - E[1], H[2] - E[2]]), T));
    if (hand) { // share the twist of the wrist with the forearm, as the two bones in it do
      const x = this.axis(f, 1, 0, 0), z = spin(hand, 0, 0, 0, 1, [0, 0, 0]), zf = this.axis(f, 0, 0, 1), flat = (v) => { const q = dot(v, x); return norm([v[0] - x[0] * q, v[1] - x[1] * q, v[2] - x[2] * q]); }, a1 = flat(zf), b1 = flat(z), an = atan2(dot(cross(a1, b1), x), dot(a1, b1)); about(x[0], x[1], x[2], clamp(an, -2.2, 2.2) * .75, T); this.turn(f, T); this.child(h); this.Q.set(hand, h * 4); } else this.child(h);
    if (k < 1) { mix(this.Q, u * 4, keep[0], 0, 1 - k); this.child2(f); mix(this.Q, f * 4, keep[1], 0, 1 - k); this.child2(h); mix(this.Q, h * 4, keep[2], 0, 1 - k); }
  }
  /** Where a bone starts, leaving its turn alone. */
  child2(b) { const a = this.par[b], v = spin(this.Q, a * 4, this.lp[b * 3] * this.s, this.lp[b * 3 + 1] * this.s, this.lp[b * 3 + 2] * this.s, [0, 0, 0]); for (let k = 0; k < 3; k++) this.P[b * 3 + k] = this.P[a * 3 + k] + v[k]; }
  arms(dt) {
    for (const s of ['l', 'r']) {
      const c = ARM[s], A = this.aim[s], G = this.grip[s], sg = s === 'l' ? 1 : -1; A.k = clamp(A.k + (A.on ? dt / .55 : -dt / .6)); G.k = clamp(G.k + (G.to ? dt / .6 : -dt / .6)); const k = smooth(0, 1, A.k), g = smooth(0, 1, G.k); let bend = null, bk = 0;
      if (k > 0 && A.at) { const S = this.at(c); let d = norm([A.at[0] - S[0], A.at[1] - S[1], A.at[2] - S[2]]); /* not further back or across than an arm goes */ const far = hypot(d[0], d[2]), a = clamp(sg * wrap(atan2(d[0], d[2]) - this.yaw - (this.lean ?? 0)), -.55, 1.75), yw = this.yaw + (this.lean ?? 0) + a * sg; if (far > .05) d = [sin(yw) * far, d[1], cos(yw) * far]; d[1] = max(d[1], -.8); norm(d); A.d = A.d ? norm([0, 1, 2].map((i) => A.d[i] + (d[i] - A.d[i]) * (A.k < .05 ? 1 : 1 - exp(-dt * 9)))) : d; }
      if (k > 0) { const d = A.d, T = [0, 0, 0, 1]; about(cos(this.yaw) * 0 + sin(this.yaw), 0, cos(this.yaw), sg * k * clamp(d[1] * .5 + .1, 0, .45), T); this.turnAll(c, T); }
      else this.turnAll(c, null); this.fkArm(c);
      const shape = A.hold === 'open' ? OPEN : POINT;
      if (k > 0) { const d = A.d, S = this.at(c + 1), [a, b] = this.arm[s], r = (a + b) * this.s * (A.hold === 'open' ? .9 : .965), sway = [sin(this.t * 1.7) * .006, sin(this.t * 2.3 + 1) * .006, 0], to = [0, 1, 2].map((i) => S[i] + d[i] * r + sway[i]); const side = [cos(this.yaw) * sg, 0, -sin(this.yaw) * sg], roll = A.hold === 'open' ? [side[0] * -.35, -.9, side[2] * -.35] : [side[0] * .75, -.85, side[2] * .75], ps = this.pinky[s]; const qd = dot(roll, d), z = norm([roll[0] - d[0] * qd, roll[1] - d[1] * qd, roll[2] - d[2] * qd]).map((v) => v * ps), y = cross(z, d); this.reach(s, to, k, frame(d, y, z, [0, 0, 0, 1]), .6); bend = shape; bk = k; }
      if (g > 0 && G.at) { const t = G.at, ps = this.pinky[s], yw = this.yaw - sg * (G.in ?? .35), tap = G.tap ? sin(this.t * 9 + sg) * .004 : 0, x = norm([sin(yw), -(G.dip ?? .25), cos(yw)]), side = [cos(this.yaw) * sg, 0, -sin(this.yaw) * sg], qd = dot(side, x), z = norm([side[0] - x[0] * qd, side[1] - x[1] * qd, side[2] - x[2] * qd]).map((v) => v * ps), y = cross(z, x); this.reach(s, [t[0] - x[0] * .15 * this.s, t[1] - x[1] * .15 * this.s + .02 + tap, t[2] - x[2] * .15 * this.s], g, frame(x, y, z, [0, 0, 0, 1]), .9); if (G.tap) { bend = G.tap; bk = g; } }
      this.fingers(c + 4, bend, bk, sg, G.tap && g > 0);
    }
  }
  turnAll(c, q) { this.child(c); if (q) this.turn(c, q); }
  fkArm(c) { this.child(c + 1); this.child(c + 2); this.child(c + 3); }
  /** Fingers from the recording, bent towards a given shape of the hand. */
  fingers(a, bend, k, sg, typing) { const T = [0, 0, 0, 1], keep = this.pose.q; for (let f = 0; f < 5; f++) for (let j = 0; j < 3; j++) { const b = a + f * 3 + j; if (k > 0) { const i = b * 4, R = this.rq, t = typing && j < 2 && f ? max(0, sin(this.t * (7.3 + f * 1.9) + f * 2.1 + sg * 1.3) * sin(this.t * (1.7 + f * .31) + f)) * .28 : 0; about(0, 0, 1, bend[f][j] + t - (j || !f ? .1 : .12), T); const q = [0, 0, 0, 1]; mul(q, 0, R, i, T, 0); const o = keep.slice(i, i + 4); mix(o, 0, q, 0, k); const a2 = this.par[b]; mul(this.Q, i, this.Q, a2 * 4, o, 0); this.child2(b); } else this.child(b); } }

  /** Feet: while one stands on the ground it stays there, whatever the mixing of movements does. want: 1 left down, 2 right down. */
  plant(dt, want, still) {
    const o = this.foot; for (let f = 0; f < 2; f++) {
      const t = LEG[f], a = t + 2, e = t + 3, F = o[f], A = this.at(a), E = this.at(e), yaw = atan2(E[0] - A[0], E[2] - A[2]), down = !!(want & (1 << f)), other = o[1 - f]; F.lift = 0;
      if (F.step) { const s = F.step; s.t += dt / s.T; const k = smooth(0, 1, s.t); F.ox = s.ox * (1 - k); F.oz = s.oz * (1 - k); F.oa = s.oa * (1 - k); F.lift = sin(PI * clamp(s.t)) * (.02 + min(.05, hypot(s.ox, s.oz) * .25)); if (s.t >= 1) { F.step = null; F.on = true; F.x = E[0]; F.z = E[2]; F.a = yaw; } }
      else if (down) { if (!F.on) { F.on = true; F.x = E[0] + F.ox; F.z = E[2] + F.oz; F.a = yaw + F.oa; } F.ox = F.x - E[0]; F.oz = F.z - E[2]; F.oa = wrap(F.a - yaw); const d = hypot(F.ox, F.oz); if (d > .5) { F.on = false; F.ox = F.oz = F.oa = 0; } else if (still && !other.step && (d > .035 || abs(F.oa) > .16)) F.step = { t: 0, T: .3 + d * .5, ox: F.ox, oz: F.oz, oa: F.oa }; else if (!still && d > .16) { F.on = false; } }
      else { F.on = false; const k = exp(-dt / .07); F.ox *= k; F.oz *= k; F.oa *= k; }
      if (abs(F.ox) + abs(F.oz) + abs(F.oa) + F.lift > 1e-4) { const c = cos(F.oa), s = sin(F.oa), x = A[0] - E[0], z = A[2] - E[2]; this.stand(f, [E[0] + F.ox + x * c + z * s, A[1] + F.lift, E[2] + F.oz + z * c - x * s], F.oa); }
    }
  }
  stand(f, to, turn) {
    const t = LEG[f], T = [0, 0, 0, 1], H = this.at(t), K = this.at(t + 1), [a0, b0] = this.leg[f], a = a0 * this.s, b = b0 * this.s, d = [to[0] - H[0], to[1] - H[1], to[2] - H[2]], L = clamp(hypot(...d), abs(a - b) + .02, (a + b) * .9995), D = norm([...d]), foot = this.Q.slice((t + 2) * 4, (t + 2) * 4 + 4), toe = this.Q.slice((t + 3) * 4, (t + 3) * 4 + 4); let p = [K[0] - H[0], K[1] - H[1], K[2] - H[2]]; const fw = [sin(this.yaw) * .04, 0, cos(this.yaw) * .04]; p = [p[0] + fw[0], p[1], p[2] + fw[2]]; const q = dot(p, D), n = norm([p[0] - D[0] * q, p[1] - D[1] * q, p[2] - D[2] * q]), ca = clamp((a * a + L * L - b * b) / (2 * a * L), -1, 1), sa = sqrt(1 - ca * ca), E = [0, 1, 2].map((i) => H[i] + D[i] * a * ca + n[i] * a * sa), Z = [0, 1, 2].map((i) => H[i] + D[i] * L);
    this.turn(t, between(this.axis(t, 1, 0, 0), norm([E[0] - H[0], E[1] - H[1], E[2] - H[2]]), T)); this.child(t + 1); this.turn(t + 1, between(this.axis(t + 1, 1, 0, 0), norm([Z[0] - E[0], Z[1] - E[1], Z[2] - E[2]]), T)); this.child2(t + 2); about(0, 1, 0, turn, T); mul(this.Q, (t + 2) * 4, T, 0, foot, 0); this.child2(t + 3); mul(this.Q, (t + 3) * 4, T, 0, toe, 0);
  }
  /** The matrices the picture needs: this frame's, and the last one's behind them. */
  write(first) {
    const { out, P, Q, iq, ip, s } = this, n = N * 16, q = [0, 0, 0, 1]; if (!first) out.copyWithin(n, 0, n);
    for (let b = 0; b < N; b++) { mul(q, 0, Q, b * 4, iq, b * 4); const [x, y, z, w] = q, o = b * 16, j = b * 3, l = 2 / (x * x + y * y + z * z + w * w), xx = x * x * l, yy = y * y * l, zz = z * z * l, xy = x * y * l, xz = x * z * l, yz = y * z * l, wx = w * x * l, wy = w * y * l, wz = w * z * l, X = ip[j], Y = ip[j + 1], Z = ip[j + 2]; const a = (1 - yy - zz) * s, b1 = (xy + wz) * s, c = (xz - wy) * s, d = (xy - wz) * s, e = (1 - xx - zz) * s, f = (yz + wx) * s, g = (xz + wy) * s, h = (yz - wx) * s, i = (1 - xx - yy) * s; out[o] = a; out[o + 1] = b1; out[o + 2] = c; out[o + 4] = d; out[o + 5] = e; out[o + 6] = f; out[o + 8] = g; out[o + 9] = h; out[o + 10] = i; out[o + 12] = P[j] - a * X - d * Y - g * Z; out[o + 13] = P[j + 1] - b1 * X - e * Y - h * Z; out[o + 14] = P[j + 2] - c * X - f * Y - i * Z; out[o + 15] = 1; }
    if (first) out.copyWithin(n, 0, n);
  }
}
