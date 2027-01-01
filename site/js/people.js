// The people: the guide and the staff. const P = await people(gfx); const g = await P.make('guide'); g.place(x, y, z, yaw); ... P.update(dt) in every frame.
// How it all fits together, the names of the movements and the licence of the figures: docs/PEOPLE.md.
import * as THREE from 'three'; import { MeshoptDecoder } from '../lib/meshopt_decoder.module.js'; import { bytes, json, texture } from './assets.js'; import { Rig, moves, wrap, N, LEG } from './people-rig.js'; import { U } from './light.js'; import { personSkin, personShadow, NB } from './people-skin.js'; import { sin, cos, PI, hypot, abs, min, max, exp, atan2, clamp, lerp, smooth, sign } from './util.js';
const V3 = THREE.Vector3, arr = (p) => p == null ? null : p.isVector3 ? [p.x, p.y, p.z] : p; export const now = () => performance.now() / 1000;
const UPPER = new Float32Array(N).map((_, b) => b < 2 ? 0 : b === 2 ? .15 : b === 3 ? .5 : b < 47 ? 1 : 0); // how far a gesture made while walking goes down the body
const WEAR = { hat: 'hat', vest: 'vest', glasses: 'glasses', badge: 'badge' };

export async function people(gfx) {
  const info = await json('data/people.json'), banks = {}, kits = {}, all = new Set(); let gear = null;
  const bank = (s) => banks[s] ??= moves(s), kit = (id) => kits[id] ??= loadKit(id), gearSkin = () => gear ??= loadGear();
  async function skins(name, gloss) { const [c, n] = await Promise.all([texture(`tex/p_${name}.webp`, { srgb: 1 }), texture(`tex/p_${name}_n.webp`)]); return { near: personSkin(c, n, { gloss }), far: personSkin(c, n, { near: false, gloss }), shade: personShadow(c) }; }
  async function loadGear() { return skins('gear', true); }
  async function loadKit(id) {
    await MeshoptDecoder.ready; const b = await bytes(`data/people_${id}.bin`), n = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), at = 4 + n, un = (r, k, s) => { const o = new Uint8Array(k * s); MeshoptDecoder.decodeVertexBuffer(o, k, s, new Uint8Array(b, at + r[0], r[1])); return o; };
    const shape = (p) => { const v = un(p.V, p.n, 24), d = new DataView(v.buffer), n = p.n, P = new Float32Array(n * 3), M = new Float32Array(n * 3), U = new Float32Array(n * 2), K = new Uint8Array(n * 4), SI = new Uint8Array(n * 4), SW = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { const o = i * 24, k = d.getUint8(o + 11); for (let e = 0; e < 3; e++) { P[i * 3 + e] = d.getInt16(o + e * 2, true) * p.q; M[i * 3 + e] = d.getInt8(o + 8 + e) / 127; } K.set([k === 4 ? 0 : v[o + 6], v[o + 7], k, k === 4 ? v[o + 6] : 255], i * 4); for (let e = 0; e < 2; e++) U[i * 2 + e] = (d.getUint16(o + 12 + e * 2, true) / 65535 - .25) * 2; for (let e = 0; e < 4; e++) { SI[i * 4 + e] = v[o + 16 + e]; SW[i * 4 + e] = v[o + 20 + e]; } }
      const g = new THREE.BufferGeometry(), I = new Uint8Array(p.i * 4); MeshoptDecoder.decodeIndexBuffer(I, p.i, 4, new Uint8Array(b, at + p.I[0], p.I[1])); g.setIndex(new THREE.BufferAttribute(Uint16Array.from(new Uint32Array(I.buffer)), 1)); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(M, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setAttribute('aK', new THREE.BufferAttribute(K, 4, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4, true));
      if (p.M) { const mp = [], mn = []; for (const r of p.M) { const s = new Int16Array(un(r, n, 12).buffer), a = new Float32Array(n * 3), c = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let e = 0; e < 3; e++) { a[i * 3 + e] = s[i * 6 + e] * p.mq; c[i * 3 + e] = s[i * 6 + 3 + e] / 8000; } mp.push(new THREE.BufferAttribute(a, 3)); mn.push(new THREE.BufferAttribute(c, 3)); } g.morphAttributes.position = mp; g.morphAttributes.normal = mn; g.morphTargetsRelative = true; }
      g.boundingSphere = new THREE.Sphere(new V3(0, .95, 0), 1.35); return { g, name: p.name, sheet: p.sheet }; };
    return { ...H, lod: H.lod.map((l) => l.map(shape)), gear: Object.fromEntries(Object.entries(H.gear).map(([k, l]) => [k, l.map(shape)])), skins: await Promise.all(H.sheets.map((s) => skins(`${id}_${s}`, H.sheets.length > 1))) };
  }

  const P = {
    info, all, now,
    /** A new person. id: a name from people.json. o: { scale, wear } */
    async make(id, o = {}) { const k = await kit(id), c = await bank(k.sex), G = Object.keys(k.gear).length ? await gearSkin() : null; await bank(k.sex); const p = new Person(gfx, info, k, c, G, { ...info.figures[id], id, ...o }); all.add(p); gfx.scene.add(p.group); return p; },
    remove(p) { all.delete(p); p.dispose(); },
    update(dt) { for (const p of all) p.update(dt); this.tread(); },
    /** Tell the floors where the nearest feet are, so that each shoe darkens the ground it stands on. */
    tread() { const e = gfx.eye, F = U.uFeet.value, K = U.uFeetK.value, near = [...all].filter(p => p.group.visible).map(p => [p, hypot(e[0] - p.rig.x, e[1] - p.rig.y - 1, e[2] - p.rig.z)]).filter(q => q[1] < 30).sort((a, b) => a[1] - b[1]); for (let i = 0; i < 8; i++) { const q = near[i >> 1]; if (!q) { K[i] = 0; continue; } const r = q[0].rig, a = r.at(LEG[i & 1] + 2), t = r.at(LEG[i & 1] + 3), up = max(0, min(a[1] - .1, t[1] - .025) - r.y); F[i].set(a[0], a[2], t[0], t[2]); K[i] = clamp(1 - up / .14) * clamp((30 - q[1]) / 6); } },
  }; return P;
}

class Bones extends THREE.Skeleton { constructor(rig) { super([], []); const W = 32, H = Math.ceil((NB * 2 + 1) * 4 / W), d = new Float32Array(W * H * 4); rig.out = d.subarray(0, (NB * 2 + 1) * 16); this.note = d.subarray(NB * 2 * 16, NB * 2 * 16 + 16); this.boneMatrices = d; this.boneTexture = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.FloatType); } update() { } pose() { } }
const pick = (a, not) => { const l = a.filter((x) => x !== not); return l[Math.random() * l.length | 0] ?? a[0]; };

export class Person {
  constructor(gfx, info, kit, clips, gear, o) {
    this.g = gfx; this.id = o.id; this.sex = kit.sex; this.clips = clips; this.scale = o.scale ?? 1; this.rig = new Rig(info.rest[kit.sex], info.parent, this.scale); this.bones = new Bones(this.rig); this.shapes = Object.fromEntries(info.shapes.map((s, i) => [s, i])); this.w = new Float32Array(info.shapes.length); this.face = Array.from(this.w); this.group = new THREE.Group(); this.group.name = o.id; this.kinds = {}; for (const [k, c] of Object.entries(clips)) (this.kinds[c.kind] ??= []).push(k);
    this.meshes = []; this.ball = new THREE.Sphere(new V3, 1.3); const add = (q, skin, lv, near, tag) => { const m = new THREE.SkinnedMesh(q.g, near ? skin.near : skin.far); m.name = tag ?? q.name; m.bind(this.bones, new THREE.Matrix4()); m.boundingSphere = new THREE.Sphere(new V3(0, .95, 0), 1.35); m.morphTargetInfluences = q.g.morphAttributes.position ? this.face : undefined; m.userData.ball = this.ball; m.userData.lv = lv; m.userData.tag = tag; gfx.cast(m, skin.shade, 2); this.group.add(m); this.meshes.push(m); };
    kit.lod.forEach((l, i) => l.forEach((q) => add(q, kit.skins[q.sheet], [i], i === 0))); if (gear) for (const [k, l] of Object.entries(kit.gear)) l.forEach((q, i) => add(q, gear, l.length === 1 ? [0, 1, 2] : i ? [1, 2] : [0], i === 0, k));
    { const n = this.bones.note, c = (h, at) => new THREE.Color(h).toArray(n, at); n.set(kit.hat ?? [0, 1.7, .03], 4); c(o.hatColor ?? '#e9eae6', 8); c(o.vestColor ?? '#c9e227', 12); } this.pl = []; this.v = 0; this.phase = Math.random(); this.walk = 0; this.path = null; this.mode = 'stand'; this.t = Math.random() * 9; this.blink = 1 + Math.random() * 3; this.lookAt = null; this.seed = Math.random(); this.worn = {}; this.frame = Math.random() * 8 | 0; this.mood = .12; this.wear(o.wear ?? {}); this.place(0, 0, 0, 0); this.play('idle', { fade: 0 });
  }
  /** Stand here at once. yaw: 0 faces +z, a quarter turn faces +x. */
  place(x, y, z, yaw = this.rig.yaw) { const r = this.rig; r.x = x; r.y = y; r.z = z; r.yaw = yaw; this.path = null; this.v = 0; this.turning = null; r.fresh = true; r.foot.forEach((f) => { f.on = false; f.step = null; f.ox = f.oz = f.oa = 0; }); this.first = true; this.end?.(); return this; }
  get at() { return new V3(this.rig.x, this.rig.y, this.rig.z); } get yaw() { return this.rig.yaw; }
  /** Put on or take off: { hat, vest, glasses, badge }, each true or false. */
  wear(o) { Object.assign(this.worn, o); const n = this.bones.note; n[0] = this.worn.hat ? 1 : 0; n[1] = this.worn.vest ? 1 : 0; this.show(this.lv ?? 0); return this; }
  show(lv) { this.lv = lv; for (const m of this.meshes) { const t = m.userData.tag; m.visible = m.userData.lv.includes(lv) && (!t || !!this.worn[t] && !(lv === 2 && /glasses|badge/.test(t)) && !(t === 'badge' && this.worn.vest)); } }

  // ---- movements ----
  /** Start a recorded movement by name. fade: seconds to change over. once: go back to standing at its end. then: what to play after it. */
  play(name, { fade = .45, rate = 1, at = 0, once, then } = {}) {
    const c = this.clips[name]; if (!c) throw new Error(`no movement called ${name}`); for (const p of this.pl) p.to = 0; const last = this.pl.at(-1); this.pl.push({ name, c, t: at * c.secs, w: fade ? 0 : 1, to: 1, fade: fade || 1e-3, rate, once: once ?? (c.kind === 'once' || c.kind === 'pass'), then }); if (!fade) this.pl.splice(0, this.pl.length - 1); this.mode = c.kind === 'sit' || name === 'sit_down' ? 'sit' : /^crouch/.test(name) && name !== 'crouch_up' ? 'crouch' : 'stand'; this.doing = name; return this;
  }
  /** Back to quiet standing. */
  rest(fade = .6) { return this.play(this.talking && this.gestures !== false ? pick(this.kinds.talk, this.doing) : this.listening ? pick(this.kinds.listen, this.doing) : pick(this.kinds.idle, this.doing), { fade, at: Math.random() * .5 }); }
  listen(on = true) { this.listening = on; if (!this.talking && this.mode === 'stand') this.rest(.6); return this; }
  ended(p) { const { rig } = this, c = p.c; if (c.shift) { const [a, b] = c.shift, s = sin(rig.yaw), k = cos(rig.yaw), q = this.scale; rig.x += (a * k + b * s) * q; rig.z += (b * k - a * s) * q; for (const o of this.pl) { o.ox = (o.ox ?? 0) - a; o.oz = (o.oz ?? 0) - b; } const next = p.then ?? { sit_down: 'sit', stand_up: 'idle', crouch_down: 'crouch', crouch_up: 'idle' }[p.name]; this.play(next, { fade: .25 }); return; } if (p.then) this.play(p.then); else this.rest(); }

  // ---- getting about ----
  /** Walk along points ([x, y, z] or Vector3); resolves on arrival. face: which way to look at the end, as a yaw or a point. */
  walkTo(points, speed = 1.25, { face } = {}) {
    const r = this.rig, L = [[r.x, r.y, r.z], ...points.map(arr)], pts = [L[0]]; // round the corners
    for (let i = 1; i < L.length; i++) { const a = pts.at(-1), b = L[i], c = L[i + 1]; if (!c) { pts.push(b); break; } const d1 = hypot(b[0] - a[0], b[2] - a[2]), d2 = hypot(c[0] - b[0], c[2] - b[2]), k = min(.9, d1 * .45, d2 * .45); if (k < .05) continue; const p = a.map((v, e) => b[e] + (v - b[e]) * k / d1), q = c.map((v, e) => b[e] + (v - b[e]) * k / d2); for (let s = 0; s <= 8; s++) { const t = s / 8; pts.push(p.map((v, e) => lerp(lerp(v, b[e], t), lerp(b[e], q[e], t), t))); } }
    const at = [0]; for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2])); this.end?.(); if (at.at(-1) < .05) return Promise.resolve(this); if (this.mode !== 'stand') this.rest(.3);
    return new Promise((ok) => { this.end = () => { this.end = null; ok(this); }; this.path = { pts, at, L: at.at(-1), s: 0, speed, face }; const d = this.along(min(.4, this.path.L)), a = wrap(atan2(d[0] - r.x, d[2] - r.z) - r.yaw); if (abs(a) > .9 && this.v < .2) this.spin(r.yaw + a, true); });
  }
  along(s) { const { pts, at } = this.path; let i = 1; while (i < pts.length - 1 && at[i] < s) i++; const k = clamp((s - at[i - 1]) / (at[i] - at[i - 1] || 1)); return pts[i - 1].map((v, e) => lerp(v, pts[i][e], k)); }
  stop() { if (this.path) { const p = this.path; p.L = min(p.L, p.s + this.v * .45 + .05); } return this; }
  get walking() { return !!this.path; }
  /** Turn on the spot to a yaw (or to face a point); resolves when done. */
  turnTo(to) { const p = arr(to), yaw = p ? typeof p === 'number' ? p : atan2(p[0] - this.rig.x, p[2] - this.rig.z) : this.rig.yaw; return this.spin(yaw); }
  spin(yaw, thenWalk) { const a = wrap(yaw - this.rig.yaw); if (abs(a) < .12) { return Promise.resolve(this); } const s = a > 0 ? 'l' : 'r', d = abs(a) * 180 / PI, k = [60, 90, 120, 180].reduce((b, x) => abs(x - d) < abs(b - d) ? x : b), name = `turn_${s}${k}`, c = this.clips[name]; return new Promise((ok) => { this.turning?.ok?.(); this.turning = { from: this.rig.yaw, by: a, c, t: 0, rate: clamp(c.secs / (.75 + abs(a) * .5), .9, 1.5), ok: () => ok(this), thenWalk }; this.play(name, { fade: .18, rate: this.turning.rate }); this.pl.at(-1).once = false; }); }

  // ---- looking, pointing, reaching ----
  /** Keep the eyes and the head on a point; a function is asked anew in every frame; null lets go. */
  look(target) { this.lookAt = typeof target === 'function' ? target : arr(target); return this; }
  /** Point at something. hand: 'l' or 'r' (or left out: the nearer one). null puts the arm down. The head glances there first. hold: 'open' shows with a flat hand. */
  point(target, hand, { hold = 'point', glance = 1.5, turn = true } = {}) {
    const A = this.rig.aim; if (target == null) { A.l.on = A.r.on = false; this.lean = 0; this.glance = null; return this; } const t = arr(target), r = this.rig, a = wrap(atan2(t[0] - r.x, t[2] - r.z) - r.yaw), s = hand?.[0] ?? (a > 0 ? 'l' : 'r'), o = s === 'l' ? 'r' : 'l', sg = s === 'l' ? 1 : -1;
    A[s].at = t; A[s].on = true; A[s].hold = hold; A[o].on = false; this.glance = { at: t, until: this.t + glance }; if (turn && !this.path && this.mode === 'stand' && (a * sg > 1.5 || a * sg < -.7)) this.spin(r.yaw + a - sg * .75); this.leanTo = t; return this;
  }
  /** Put the hands somewhere, as on a keyboard or a panel: two points, or null. tap: fingers move as in typing. */
  hands(left, right, { tap = false, dip = .25, inward = .35 } = {}) { for (const [s, p] of [['l', left], ['r', right]]) { const G = this.rig.grip[s]; G.to = arr(p); if (p) { G.at = G.to; G.dip = dip; G.in = inward; G.tap = tap ? [[.25, .2, .2], [.45, .5, .3], [.45, .52, .3], [.48, .5, .3], [.5, .48, .3]] : null; } } return this; }

  // ---- speaking ----
  /** track: [[seconds, mouth shape, strength], ...]. start: when it began on the clock of now(), or an audio element, or a function giving the seconds since the start. */
  speak(track, start = now(), { gestures = true } = {}) { if (!track?.length) return this.hush(); const clock = typeof start === 'function' ? start : start?.currentTime !== undefined ? () => start.currentTime : () => now() - start; this.say = { track, clock, i: 0, end: track.at(-1)[0] + .15, level: 0, last: -9 }; this.talking = true; this.gestures = gestures; if (gestures && this.mode === 'stand' && !this.turning) this.play(pick(this.kinds.talk, this.doing), { fade: .7, at: Math.random() * .5 }); return this; }
  hush() { if (!this.say) return this; this.say = null; this.talking = false; if (this.mode === 'stand' && this.clips[this.doing]?.kind === 'talk') this.rest(.9); return this; }
  mouth(dt) {
    const w = this.w, S = this.shapes, k = (n, v) => { w[S[n]] += v; }; w.fill(0); this.t += dt; let loud = 0;
    if (this.say) { const q = this.say, T = q.clock() + .02, L = q.track; if (T > q.end) this.hush(); else { if (L[q.i]?.[0] > T) q.i = 0; while (q.i < L.length - 1 && L[q.i + 1][0] <= T) q.i++; const a = L[q.i], b = L[q.i + 1] ?? a, f = T < a[0] ? 0 : clamp((T - a[0]) / max(1e-3, b[0] - a[0])); if (T >= a[0] - .1) { for (const [q, e] of [[a, 1 - f], [b, f]]) if (q[1] in S) { k(q[1], q[2] * e * (q[1] === 'U' ? 1.25 : 1)); if (q[1] === 'U') k('O', q[2] * e * .3); } loud = a[2] * (1 - f) + b[2] * f; }
      // A stressed word: the brows go up and the head dips a little.
      const soft = q.level += (loud - q.level) * (1 - exp(-dt * 5)); if (loud > soft + .28 && this.t - q.last > .55) { q.last = this.t; q.hit = { t: 0, brow: Math.random() < .45 ? .25 + Math.random() * .45 : 0, nod: .015 + Math.random() * .04, tilt: (Math.random() - .5) * .05 }; } } }
    const H = this.say?.hit; let nod = 0, tilt = 0, brow = 0; if (H) { H.t += dt; const e = smooth(0, .14, H.t) * (1 - smooth(.18, .62, H.t)); nod = H.nod * e; tilt = H.tilt * smooth(0, .3, H.t) * (1 - smooth(.5, 1.4, H.t)); brow = H.brow * smooth(0, .12, H.t) * (1 - smooth(.3, .8, H.t)); } const R = this.rig; R.nod = (R.nod ?? 0) + (nod - (R.nod ?? 0)) * (1 - exp(-dt * 22)) + 0; R.tilt = (R.tilt ?? 0) + (tilt + (this.tilt ?? 0) + sin(this.t * .37 + this.seed * 9) * .012 - (R.tilt ?? 0)) * (1 - exp(-dt * 7));
    k('browIn', brow * .8); k('browOutL', brow * .7); k('browOutR', brow * .6); const sm = this.mood + .05 * sin(this.t * .5 + this.seed * 20); k('smileL', max(0, sm)); k('smileR', max(0, sm * .9)); k('cheek', max(0, sm) * .5);
    this.blink -= dt; if (this.blink < -.24) this.blink = Math.random() < .14 ? .1 : 1.6 + Math.random() * 3.6; const b = this.blink < 0 ? (-this.blink < .07 ? -this.blink / .07 : 1 - smooth(.1, .24, -this.blink)) : 0; k('blinkL', b); k('blinkR', b); const l = R.lids ?? 0; k('lidsUp', clamp(l * 2, 0, .8) * (1 - b)); k('lidsDown', clamp(.1 - l * 2, 0, .9) * (1 - b)); k('squint', .1);
    const f = this.face, q = 1 - exp(-dt * 62); for (let i = 0; i < w.length; i++) { const e = i < 14 ? q : 1; f[i] += (w[i] * (i < 14 ? 1 : 1) - f[i]) * e; if (abs(f[i]) < .002) f[i] = 0; }
  }

  // ---- every frame ----
  drive(dt) { // along the path
    const r = this.rig, p = this.path; if (!p || this.turning) { this.v = max(0, this.v - dt * 3); return; } const left = p.L - p.s, top = min(p.speed, sqrt2(left)); this.v += clamp(top - this.v, -dt * 3.2, dt * 2.6); this.v = max(this.v, left > .02 ? .06 : 0); p.s = min(p.L, p.s + this.v * dt); const a = this.along(p.s), d = this.along(min(p.L, p.s + .35)); r.x = a[0]; r.z = a[2]; r.y += (a[1] - r.y) * min(1, dt * 12); if (left > .36) { const y = atan2(d[0] - a[0], d[2] - a[2]), e = wrap(y - r.yaw); r.yaw += clamp(e * min(1, dt * 7), -dt * 3.4, dt * 3.4); }
    if (left < .012) { this.path = null; const f = p.face, e = this.end; if (f != null) this.turnTo(f).then(() => e?.()); else e?.(); }
  }
  update(dt) {
    dt = min(dt, .1); const g = this.g, r = this.rig, eye = g.eye, d = hypot(eye[0] - r.x, eye[1] - r.y - 1, eye[2] - r.z) / (g.near ?? 1), lv = this.only ?? (d < 7 ? 0 : d < 22 ? 1 : 2); if (lv !== this.lv) this.show(lv); this.owed = (this.owed ?? 0) + dt; this.frame++; const seen = g.sees(r.x, r.y + .9, r.z, 1.4), every = this.first ? 1 : seen ? d > 45 ? 3 : d > 24 ? 2 : 1 : d > 12 ? 6 : 2; if (this.frame % every) { if (!this.still) { this.still = true; const o = r.out; o.copyWithin(N * 16, 0, N * 16); this.bones.boneTexture.needsUpdate = true; } return; } dt = this.owed; this.owed = 0; this.still = false;
    this.drive(dt); const q = r.pose, L = this.clips; q.clear();
    for (const p of this.pl) { p.w = p.to > p.w ? min(p.to, p.w + dt / p.fade) : max(p.to, p.w - dt / p.fade); p.t += dt * p.rate; } const top = this.pl.at(-1); { const s = top.c.secs; if (top.t >= s - (top.once && !top.c.shift ? .45 : 0) && top.once && !top.over) { top.over = true; this.ended(top); } else if (top.c.kind !== 'turn' && !top.once && top.t >= s) { if (/idle|talk|listen/.test(top.c.kind) && top.to) { top.t = min(top.t, s); this.rest(.5); } } } for (const p of this.pl) if (!p.once && p.c.kind !== 'turn' && !/idle|talk|listen/.test(p.c.kind)) p.t %= p.c.secs; this.pl = this.pl.filter((p) => p.w > 0 || p.to);
    if (this.turning) { const T = this.turning; T.t += dt * T.rate; const f = clamp(T.t / T.c.secs) * (T.c.n - 1), i = min(T.c.n - 2, f | 0); r.yaw = T.from + T.by * lerp(T.c.turn[i], T.c.turn[i + 1], f - i); if (T.t >= T.c.secs * .97) { r.yaw = T.from + T.by; this.turning = null; T.ok(); this.rest(T.thenWalk ? .3 : .45); } }
    // Walking: two recorded paces in step with each other, mixed for the speed, and the stride fitted to the ground covered.
    const s = this.scale, A = L.walk_slow, B = L.walk_fast, goal = this.path?.speed ?? this.pace ?? 1.25, m = clamp((goal / s - A.speed) / (B.speed - A.speed)), stride = lerp(A.stride, B.stride, m) * s, full = goal; this.pace = goal; const w = clamp(this.v / full); this.walk = smooth(0, 1, w) * .5 + w * .5; if (this.v > .01) this.phase = (this.phase + dt * max(this.v, full * .6) / stride) % 1; else this.phase = A.land;
    const W = this.walk, sum = this.pl.reduce((a, p) => a + p.w, 0) || 1, busy = this.pl.reduce((a, p) => a + (/talk|once|loop/.test(p.c.kind) ? p.w : 0), 0) / sum; let bits = 0, still = W < .02 && !this.turning && this.mode !== 'sit';
    const keep = this.mask ??= new Float32Array(N), walkM = this.mask2 ??= new Float32Array(N); for (let b = 0; b < N; b++) { walkM[b] = W * (1 - UPPER[b] * busy * .8); keep[b] = 1 - walkM[b]; }
    const feet = [0, 0]; const vote = (c, t, k) => { const f = c.feet.length > 1 ? +c.feet[Math.round(clamp(t / c.secs) * (c.n - 1))] : 3; if (f & 1) feet[0] += k; if (f & 2) feet[1] += k; };
    for (const p of this.pl) { const k = p.w / sum; if (!k) continue; q.add(p.c, min(p.t, p.c.secs), k, p.ox ?? 0, p.oz ?? 0, W > 0 ? keep : null); vote(p.c, p.t, k * (1 - W)); } if (W > 0) for (const [c, k] of [[A, 1 - m], [B, m]]) { const t = ((this.phase + c.land - A.land + 1) % 1) * c.secs; q.add(c, t, k, 0, 0, walkM); vote(c, t, k * W); } q.done(); bits = (feet[0] > .5 ? 1 : 0) | (feet[1] > .5 ? 2 : 0);
    // Face, then the whole body from the hips out.
    this.mouth(dt); let look = this.glance && this.t < this.glance.until ? this.glance.at : typeof this.lookAt === 'function' ? arr(this.lookAt()) : this.lookAt; const lean = r.aim.l.on || r.aim.r.on ? clamp(wrap(atan2(this.leanTo[0] - r.x, this.leanTo[2] - r.z) - r.yaw) * .3, -.35, .35) : 0; r.lean = (r.lean ?? 0) + (lean - (r.lean ?? 0)) * (1 - exp(-dt * 4)); r.solve(dt, look); if (lv < 2) r.plant(dt, bits, still);
    r.write(this.first); this.first = false; this.bones.boneTexture.needsUpdate = true; this.group.position.set(r.x, r.y, r.z); this.group.rotation.y = r.yaw; this.ball.center.set(r.x, r.y + .9, r.z); 
  }
  dispose() { const g = this.g; for (const m of this.meshes) { const i = g.casters.indexOf(m); if (i >= 0) g.casters.splice(i, 1); } this.bones.boneTexture.dispose(); this.group.removeFromParent(); }
}
/** The speed from which a walker can still stop softly in this distance. */
const sqrt2 = (left) => Math.sqrt(max(0, left) * 2 * 1.5);
