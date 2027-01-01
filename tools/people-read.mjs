// Reading the Rocketbox people (Microsoft, MIT): figures with face shapes, recorded movements, TGA pictures.
// All men share one skeleton and all women another, and the movements were recorded on those same two, so nothing has to be fitted.
import fs from 'node:fs'; import path from 'node:path'; import { load, THREE } from './fbx.mjs';
export { THREE }; export const RB = path.resolve(import.meta.dirname, '../assets/rb');

// The bones we keep: [name, parent]. Face bones are left out (face shapes move the face), the collar bones hang on the chest
// and the thighs on the pelvis, so that turning the head or the back does not drag them along.
const limb = (s) => [[`${s}_Clavicle`, 'Spine2'], [`${s}_UpperArm`, `${s}_Clavicle`], [`${s}_Forearm`, `${s}_UpperArm`], [`${s}_Hand`, `${s}_Forearm`],
  ...[0, 1, 2, 3, 4].flatMap((f) => [[`${s}_Finger${f}`, `${s}_Hand`], [`${s}_Finger${f}1`, `${s}_Finger${f}`], [`${s}_Finger${f}2`, `${s}_Finger${f}1`]])];
const leg = (s) => [[`${s}_Thigh`, 'Pelvis'], [`${s}_Calf`, `${s}_Thigh`], [`${s}_Foot`, `${s}_Calf`], [`${s}_Toe0`, `${s}_Foot`]];
export const TREE = [['Root', null], ['Pelvis', 'Root'], ['Spine', 'Pelvis'], ['Spine1', 'Spine'], ['Spine2', 'Spine1'], ['Neck', 'Spine2'], ['Head', 'Neck'], ['LEye', 'Head'], ['REye', 'Head'], ...limb('L'), ...limb('R'), ...leg('L'), ...leg('R')];
export const BONES = TREE.map((b) => b[0]), BI = Object.fromEntries(BONES.map((b, i) => [b, i])), PARENT = TREE.map((b) => b[1] == null ? -1 : BI[b[1]]);
const own = (rig) => rig === 'Bip01' ? 'Root' : rig.replace(/^Bip01_/, ''), keep = (rig) => BI[own(rig)] ?? BI.Head;

// The face shapes we keep. Several of the library's shapes may add up to one of ours.
const V = (n, s) => [n, [`AA_VI_${s}`]], A = (n, ...s) => [n, s.map((x) => 'AK_' + x)];
export const SHAPES = [V('PP', '01_PP'), V('FF', '02_FF'), V('TH', '03_TH'), V('DD', '04_DD'), V('KK', '05_KK'), V('CH', '06_CH'), V('SS', '07_SS'), V('NN', '08_nn'), V('RR', '09_RR'), V('AA', '10_aa'), V('E', '11_E'), V('I', '12_I'), V('O', '13_O'), V('U', '14_U'),
  A('blinkL', '09_EyeBlinkLeft'), A('blinkR', '10_EyeBlinkRight'), A('browDown', '01_BrowDownLeft', '02_BrowDownRight'), A('browIn', '03_BrowInnerUp'), A('browOutL', '04_BrowOuterUpLeft'), A('browOutR', '05_BrowOuterUpRight'), A('smileL', '44_MouthSmileLeft'), A('smileR', '45_MouthSmileRight'),
  A('squint', '19_EyeSquintLeft', '20_EyeSquintRight'), A('cheek', '07_CheekSquintLeft', '08_CheekSquintRight'), A('lidsUp', '17_EyeLookUpLeft', '18_EyeLookUpRight'), A('lidsDown', '11_EyeLookDownLeft', '12_EyeLookDownRight'), A('wide', '21_EyeWideLeft', '22_EyeWideRight'), A('jaw', '25_JawOpen'), A('press', '36_MouthPressLeft', '37_MouthPressRight')];

const v3 = () => new THREE.Vector3();
/** One figure, in metres, y up, facing +z: corner points welded, weights on our bones, face shapes as offsets. */
export function avatar(name) {
  const g = load(`${RB}/${name}/${name}_facial.fbx`); g.updateMatrixWorld(true); let mesh; g.traverse((o) => { if (o.isSkinnedMesh) mesh = o; });
  const G = mesh.geometry, { position: P, normal: N, uv: U, skinIndex: SI, skinWeight: SW } = G.attributes, n = P.count, bm = mesh.bindMatrix, map = mesh.skeleton.bones.map((b) => keep(b.name));
  const world = BONES.map(() => null); mesh.skeleton.bones.forEach((b, i) => { const k = BI[own(b.name)]; if (k !== undefined) world[k] = mesh.skeleton.boneInverses[i].clone().invert(); }); world[0] ??= g.getObjectByName('Bip01').matrixWorld.clone();
  for (const m of world) for (const e of [12, 13, 14]) m.elements[e] /= 100;
  const mats = [].concat(mesh.material).map((m) => m.name.toLowerCase()), group = new Uint8Array(n); for (const q of G.groups.length ? G.groups : [{ start: 0, count: n, materialIndex: 0 }]) group.fill(q.materialIndex, q.start, q.start + q.count);
  const dict = Object.fromEntries(Object.entries(mesh.morphTargetDictionary ?? {}).map(([k, i]) => [k.replace('blendShape1.', ''), i])), src = SHAPES.map(([id, parts]) => parts.map((p) => { const i = dict[p]; if (i === undefined) throw new Error(`${name}: no shape ${p}`); return G.morphAttributes.position[i]; }));
  const o = { name, mats, world, pos: [], nor: [], uv: [], si: [], sw: [], mat: [], idx: [], shapes: SHAPES.map(() => []) }, seen = new Map(), a = v3(), b = v3(), rot = new THREE.Matrix3().setFromMatrix4(bm);
  for (let i = 0; i < n; i++) {
    a.fromBufferAttribute(P, i).applyMatrix4(bm).divideScalar(100); b.fromBufferAttribute(N, i).applyMatrix3(rot).normalize(); const u = U.getX(i), v = U.getY(i), k = [a.x.toFixed(4), a.y.toFixed(4), a.z.toFixed(4), b.x.toFixed(2), b.y.toFixed(2), b.z.toFixed(2), u.toFixed(4), v.toFixed(4), group[i]].join();
    let j = seen.get(k); if (j === undefined) {
      seen.set(k, j = o.pos.length / 3); o.pos.push(a.x, a.y, a.z); o.nor.push(b.x, b.y, b.z); o.uv.push(u, v); o.mat.push(group[i]); const W = new Map(); for (let q = 0; q < 4; q++) { const w = SW.getComponent(i, q), c = map[SI.getComponent(i, q)]; if (w > 0) W.set(c, (W.get(c) || 0) + w); }
      const L = [...W].sort((p, q) => q[1] - p[1]).slice(0, 4), s = L.reduce((t, q) => t + q[1], 0); while (L.length < 4) L.push([0, 0]); o.si.push(...L.map((q) => q[0])); o.sw.push(...L.map((q) => q[1] / s));
      src.forEach((S, q) => { a.set(0, 0, 0); for (const t of S) a.add(b.fromBufferAttribute(t, i)); a.applyMatrix3(rot).divideScalar(100); o.shapes[q].push(a.x, a.y, a.z); });
    } o.idx.push(j);
  } return o;
}
/** A recorded movement as frames of [position, turn] of each of our bones against its parent (30 a second). */
export function movement(name) {
  const g = load(`${RB}/anim/${name}.fbx`), T = {}; for (const t of g.animations[0].tracks) { const [b, k] = t.name.split('.'); (T[b] ??= {})[k] = t.values; }
  const need = []; g.traverse((o) => { if (o.isBone && T[o.name]) need.push(o); }); const n = T.Bip01.position.length / 3, W = new Map(need.map((b) => [b.name, new THREE.Matrix4()])), L = new THREE.Matrix4(), p = v3(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), inv = new THREE.Matrix4(), frames = [], rig = BONES.map((b) => b === 'Root' ? 'Bip01' : 'Bip01_' + b);
  for (let f = 0; f < n; f++) {
    for (const b of need) { const t = T[b.name]; p.fromArray(t.position, f * 3).divideScalar(100); q.fromArray(t.quaternion, f * 4); L.compose(p, q, one); const M = W.get(b.name), up = W.get(b.parent?.name); up ? M.multiplyMatrices(up, L) : M.copy(L); }
    frames.push(rig.map((r, i) => { const M = W.get(r); if (!M) throw new Error(`${name}: no bone ${r}`); const up = PARENT[i] < 0 ? null : W.get(rig[PARENT[i]]), R = up ? inv.copy(up).invert().multiply(M) : M, P2 = v3(), Q2 = new THREE.Quaternion(), S = v3(); R.decompose(P2, Q2, S); return [P2, Q2]; }));
  } return frames;
}
/** TGA to raw RGBA, top row first (kinds 2, 3 and 10). */
export function tga(f) {
  const b = fs.readFileSync(f), kind = b[2], w = b.readUInt16LE(12), h = b.readUInt16LE(14), B = b[16] / 8, top = b[17] & 32, o = Buffer.alloc(w * h * 4); let p = 18 + b[0] + (b[1] ? b.readUInt16LE(5) * (b[7] / 8) : 0), i = 0;
  const put = (q) => { const d = ((top ? i / w | 0 : h - 1 - (i / w | 0)) * w + i % w) * 4; if (B === 1) o[d] = o[d + 1] = o[d + 2] = b[q]; else { o[d] = b[q + 2]; o[d + 1] = b[q + 1]; o[d + 2] = b[q]; } o[d + 3] = B === 4 ? b[q + 3] : 255; i++; };
  if (kind !== 10) for (; i < w * h; p += B) put(p); else while (i < w * h) { const c = b[p++], k = (c & 127) + 1; if (c & 128) { for (let j = 0; j < k; j++) put(p); p += B; } else for (let j = 0; j < k; j++, p += B) put(p); }
  return { data: o, w, h };
}
