// The world full of dogs that one person asks for: a small park on a square of ground, and the dogs that live in it. It is shown growing as the model writes it.
// Dogs: modelled in models/dogs.mjs (one soft skin over 24 bones). Here they are made to move: feet are put where a walking, trotting or galloping dog puts them, and the legs are bent to reach.
import * as THREE from 'three'; import { MeshoptDecoder } from '../lib/meshopt_decoder.module.js'; import { wire, shadowMat, U } from './light.js'; import { bytes } from './assets.js'; import { sin, cos, PI, TAU, max, min, abs, hypot, sqrt, floor, exp, atan2, clamp, lerp, smooth, rng } from './util.js';

// ==== the coat ====
const COAT = {
  vdecl: 'attribute vec4 aC,aK;varying vec4 vCo;varying vec3 vR,vRn,vP0;flat varying int vKi;varying vec3 vFu;flat varying vec4 vNo,vNp;',
  vert: 'vR=position;vRn=normal;vCo=aC;vKi=int(aK.x*255./32.+.5);vFu=aK.yzw;{mat4 no=getBoneMatrix(48.);vNo=no[0];vNp=no[1];}',
  after: '{vec4 s=vec4(before,1.);vP0=(modelMatrix*((getBoneMatrix(skinIndex.x+24.)*skinWeight.x+getBoneMatrix(skinIndex.y+24.)*skinWeight.y+getBoneMatrix(skinIndex.z+24.)*skinWeight.z+getBoneMatrix(skinIndex.w+24.)*skinWeight.w)*s)).xyz;}',
  decl: `uniform mat4 uPVp;varying vec4 vCo;varying vec3 vR,vRn,vP0;flat varying int vKi;varying vec3 vFu;flat varying vec4 vNo,vNp;float hgt=0.,eyeL=0.,coatK=0.;vec3 wetN;
   float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n31(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
   float spot(vec3 p){vec3 i=floor(p);float d=9.;for(int k=0;k<27;k++){vec3 o=vec3(k%3,(k/3)%3,k/9)-1.,c=i+o;vec3 q=c+.2+.6*vec3(h31(c),h31(c+7.7),h31(c+15.1));float r=.18+.3*h31(c+3.3);d=min(d,length(p-q)-r);}return d;}
   vec3 bumpN(vec3 p,vec3 n,float h){vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a);float dt=dot(a,r1);vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(dt)*n-g);}`,
  // vNo: clay (1 = not yet painted), how high the picture of it has come, glow, wet. vNp: water line in the world, seed
  surf: `{vec3 c=vCo.rgb;c=c*(c*(c*.305306+.682171)+.0125229);if(vR.y>vNo.y)discard;
   if(vKi==0){coatK=1.;vec3 f=normalize(vec3(0.,-.45,-1.)),p=vR-f*dot(vR,f)*.88;float a=n31(p*300.),b=n31(p*130.+5.),d=n31(vR*26.);hgt=(a*.6+b)*.0016*vFu.x;c*=1.+((a-.5)*.34+(b-.5)*.36)*(.35+vFu.x*.8)+(d-.5)*.14;
    if(vFu.y>.5){vec3 q=vR*17.;q+=(vec3(n31(vR*60.),n31(vR*60.+9.),n31(vR*60.+19.))-.5)*.35;float s=spot(q);c=mix(vec3(.012,.011,.012),c,smoothstep(-.03,.03,s));}
    c*=mix(1.,.55,vNo.w);}
   if(vKi==1){float s=sign(vR.x);vec3 n=normalize(vRn);float d=dot(n,normalize(vec3(s*.42,.06,.9)));c=mix(vec3(.010,.007,.006),vec3(.085,.032,.012),smoothstep(.62,.70,d)*(1.-smoothstep(.84,.88,d)));eyeL=1.;}
   if(vKi==3)c*=.9;
   c=mix(c,vec3(.34,.35,.37),vNo.x);if(vNo.x>.5&&vKi==1)c=vec3(.2);diffuseColor.rgb=c;}`,
  rough: 'roughnessFactor=vKi==0?mix(.78,.4,vNo.w*.8):vKi==1?.06:vKi==2?.28:vKi==3?.32:vKi==4?.55:.3;roughnessFactor=mix(roughnessFactor,.55,vNo.x);', metal: 'metalnessFactor=vKi==5?.9*(1.-vNo.x):0.;',
  norm: 'if(vKi==0)normal=bumpN(-vViewPosition,normal,hgt);gAO=mix(1.,vCo.a*vCo.a,.9);',
  // soft light caught in the ends of the hair; a small light in each eye; the bright edge where it is being drawn
  emit: `{float fr=1.-abs(dot(normalize(vViewPosition),normal));totalEmissiveRadiance+=coatK*(diffuseColor.rgb*.5+.02)*fr*fr*fr*(.55+.45*inverseTransformDirection(normal,viewMatrix).y)*(1.-.7*vNo.x)*(1.-vNo.w);
   if(eyeL>.5){vec3 r=reflect(-normalize(vViewPosition),normal);totalEmissiveRadiance+=vec3(1.3)*smoothstep(.955,.975,dot(r,normalize(vec3(-.35,.62,.70))))*(1.-vNo.x);}
   float e=1.-smoothstep(0.,.03,vNo.y-vR.y);totalEmissiveRadiance+=vec3(.25,.85,1.)*(e*3.+.25*vNo.z)*step(vNo.y,8.);
   if(vW.y<vNp.x){float q=clamp((vNp.x-vW.y)*2.5,0.,1.);totalEmissiveRadiance+=diffuseColor.rgb*caust(vW.xz,uTime)*1.6*q;}}`, key: 'dogcoat' };
/** Light that waves throw on what is under them. */
const CAUST = 'float caust(vec2 p,float t){p*=2.6;float c=0.;vec2 i=p;for(int n=0;n<3;n++){float q=t*.9*(1.-.3/float(n+1));i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x));c+=1./length(vec2(p.x/(sin(i.x+q)/.35+1e-3),p.y/(cos(i.y+q)/.35+1e-3))*.35+.08);}return pow(clamp(c*.09,0.,1.3),2.5);}';
COAT.decl += CAUST;
function coat() { const m = wire(new THREE.MeshStandardMaterial({ roughness: .8 }), COAT), f = m.onBeforeCompile; m.onBeforeCompile = (s) => { f(s); s.vertexShader = s.vertexShader.replace('#include <skinning_vertex>', 'vec3 before=transformed;\n#include <skinning_vertex>'); s.fragmentShader = s.fragmentShader.replace('gV=vec2(0.);', 'gV=(uPVp*vec4(vP0,1.)).xy/(uPVp*vec4(vP0,1.)).w*.5-(uPVp*vec4(vW,1.)).xy/(uPVp*vec4(vW,1.)).w*.5;'); }; return m; }

// ==== the bones ====
const N = 24, B = Object.fromEntries(['pelvis', 'loin', 'chest', 'neck', 'head', 'jaw', 'earL', 'earR', 't0', 't1', 't2', 't3', 'fLu', 'fLl', 'fLp', 'fRu', 'fRl', 'fRp', 'hLu', 'hLl', 'hLp', 'hRu', 'hRl', 'hRp'].map((b, i) => [b, i]));
class Bones extends THREE.Skeleton { constructor() { super([], []); const d = this.d = new Float32Array(16 * 16 * 4); this.boneMatrices = d; this.boneTexture = new THREE.DataTexture(d, 16, 16, THREE.RGBAFormat, THREE.FloatType); } update() { } pose() { } }
// turns as 3 x 3, row by row
const I3 = [1, 0, 0, 0, 1, 0, 0, 0, 1], rx = (a) => { const s = sin(a), c = cos(a); return [1, 0, 0, 0, c, -s, 0, s, c]; }, ry = (a) => { const s = sin(a), c = cos(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; }, rz = (a) => { const s = sin(a), c = cos(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; }, mm = (a, b) => { const o = []; for (let i = 0; i < 9; i += 3) for (let j = 0; j < 3; j++) o.push(a[i] * b[j] + a[i + 1] * b[j + 3] + a[i + 2] * b[j + 6]); return o; }, mv = (a, v) => [a[0] * v[0] + a[1] * v[1] + a[2] * v[2], a[3] * v[0] + a[4] * v[1] + a[5] * v[2], a[6] * v[0] + a[7] * v[1] + a[8] * v[2]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = (a) => hypot(a[0], a[1], a[2]), unit = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** The shortest turn that takes direction a to direction b. */
const turn = (a, b) => { a = unit(a); b = unit(b); const v = cross(a, b), c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2], k = 1 / (1 + max(c, -.999)), [x, y, z] = v; return [x * x * k + c, x * y * k - z, x * z * k + y, x * y * k + z, y * y * k + c, y * z * k - x, x * z * k - y, y * z * k + x, z * z * k + c]; };
const LEGS = ['hL', 'hR', 'fL', 'fR'];
/** Everything that says how a dog is holding itself. Lengths are shares of its height, so that one way of moving fits all. */
const still = () => ({ y: 0, z: 0, pitch: 0, roll: 0, yaw: 0, flex: 0, bend: 0, neck: 0, neckY: 0, head: 0, headY: 0, headR: 0, jaw: .2, ears: 0, flap: 0, tail: 0, curl: 0, wag: 0, wagA: 0, feet: LEGS.map(() => ({ x: 0, y: 0, z: 0, a: 0 })) });
const blend = (P) => { const o = still(); for (const k in o) if (k !== 'feet') o[k] = 0; let W = 0; for (const [p, w] of P) { if (w <= 0) continue; W += w; for (const k in o) if (k !== 'feet') o[k] += p[k] * w; p.feet.forEach((f, i) => { for (const k in f) o.feet[i][k] += f[k] * w; }); } const q = 1 / (W || 1); for (const k in o) if (k !== 'feet') o[k] *= q; for (const f of o.feet) for (const k in f) f[k] *= q; return o; };

// ---- ways of moving. f: where in the stride, 0 to 1; S: length of a stride in heights
/** One foot: on the ground it goes back as the body goes on; then it is lifted, folded and carried forward. */
function step(t, duty, stride, lift, land, leave, fold, ahead = 0) {
  const f = t - Math.floor(t);
  const reach = stride * duty;
  if (f < duty) {
    const u = f / duty;
    const a = lerp(land, leave, u * u * (1.6 - 0.6 * u));
    return { x: 0, y: 0, z: reach * (0.5 - u) + ahead, a };
  }
  const u = (f - duty) / (1 - duty);
  const go = u * u * (3 - 2 * u) - 0.054 * Math.sin(TAU * u);
  const y = lift * Math.sin(PI * u ** 0.8) * (1 - 0.25 * u);
  const z = reach * (go - 0.5 + 0.06 * Math.sin(PI * u)) + ahead;
  const a = u < 0.38
    ? lerp(leave, fold, smooth(0, 0.38, u))
    : lerp(fold, land, smooth(0.38, 0.97, u));
  return { x: 0, y, z, a };
}
export const GAITS = {
  walk: { S: 1.12, f(t) { const p = still(), d = .62, w = [0, .5, .25, .75].map(k => t - k); p.feet = w.map((f, i) => i < 2 ? step(f, d, 1.12, .07, -.18, .42, .75) : step(f, d, 1.12, .09, -.16, .35, 1.25)); p.y = -.012 + .008 * cos(TAU * 2 * (t - .05)); p.roll = .03 * sin(TAU * (t + .1)); p.yaw = .045 * sin(TAU * (t + .3)); p.bend = -p.yaw * 2; p.neck = .06 * cos(TAU * 2 * (t - .18)); p.head = p.neck * -.4; p.jaw = .35; p.tail = .05; return p; } },
  trot: { S: 1.72, f(t) { const p = still(), d = .40, w = [0, .5, .5, 0].map(k => t - k); p.feet = w.map((f, i) => i < 2 ? step(f, d, 1.72, .15, -.22, .6, .95, -.02) : step(f, d, 1.72, .17, -.22, .45, 1.5, .03)); p.y = .012 - .03 * cos(TAU * 2 * (t - .2)); p.pitch = -.015; p.roll = .025 * sin(TAU * (t + .05)); p.yaw = .05 * sin(TAU * (t + .28)); p.bend = -p.yaw * 1.9; p.neck = -.05 + .035 * cos(TAU * 2 * (t - .1)); p.jaw = .75; p.tail = .25; p.ears = .12 * sin(TAU * 2 * (t - .12)); return p; } },
  gallop: { S: 2.95, f(t) { const p = still(), S = 2.95, hit = [0, .085, .52, .42], c = (k) => cos(TAU * (t - k)); p.feet = hit.map((h, i) => i < 2 ? step(t - h, .25, S, .24, -.42, .75, 1.05, .10) : step(t - h, .25, S, .22, -.3, .6, 1.9, .05)); const fl = c(.90); p.flex = .46 * fl + .05; p.pitch = -p.flex * .5 - .10 * c(.16); p.y = .035 + .055 * cos(TAU * 2 * (t - .37)) + .02 * fl; p.z = .05 * fl; p.neck = .30 + .16 * c(.62); p.head = -.06 + .10 * c(.60); p.jaw = .95; p.tail = .18 + .32 * c(.55); p.curl = .10 * c(.72); p.ears = -.25 + .5 * c(.68); p.flap = .22 + .25 * c(.5); return p; } },
  swim: { S: 1.1, f(t) { const p = still(), w = [0, .5, .25, .75]; p.feet = w.map((k, i) => { const a = TAU * (t - k), h = i < 2; return { x: 0, y: (h ? .16 : .24) + .13 * sin(a), z: (h ? -.1 : .14) + (h ? .2 : .26) * cos(a), a: .7 + .55 * sin(a + .7) }; }); p.pitch = -.16; p.y = .02 * sin(TAU * 2 * t); p.roll = .05 * sin(TAU * t); p.yaw = .05 * sin(TAU * (t + .25)); p.bend = -p.yaw * 1.5; p.neck = -.34; p.head = .22; p.jaw = .5; p.tail = .1; p.curl = .02; p.wag = .25 * sin(TAU * (t + .1)); p.ears = .1; return p; } } };
/** Standing, looking about a little. T: seconds */
function stand(T, seed = 0) { const p = still(), s = (w, k = 0) => sin(T * w + seed * 7 + k); p.y = .004 * s(2.1); p.flex = .012 * s(2.1, .6); p.headY = .34 * smooth(-.35, .35, s(.43)) - .17 + .08 * s(.9); p.neckY = p.headY * .5; p.headR = .05 * s(.37, 2); p.neck = .05 * s(.51, 1); p.jaw = .45 + .18 * s(9); p.tail = .28; p.wag = .42 * s(10.5); p.wagA = .5; p.bend = .03 * s(10.5, .8); p.ears = .08 * s(.8, 3) + .3 * max(0, s(.61) - .96) * 25 * s(40); return p; }
/** long: length of the trunk in heights, for the slope of the back */
function sit(T, seed = 0, long = .8) { const p = stand(T, seed); p.y = -.33; p.z = -.02; p.pitch = -Math.asin(min(.72, .43 / long)); p.flex = .06; p.neck = .44 + .05 * sin(T * .51 + seed); p.head = .1; p.tail = .62; p.curl = -.12; for (const i of [0, 1]) Object.assign(p.feet[i], { z: .30, x: i ? -.05 : .05, a: -1.22, y: .02 }); for (const i of [2, 3]) Object.assign(p.feet[i], { z: -.05 }); return p; }
/** Front down, back up: come and play. */
function bow(T, seed = 0, long = .8) { const p = stand(T, seed); p.pitch = min(.36, .27 / long); p.flex = -.1; p.y = .0; p.z = -.06; p.neck = -.62; p.head = -.05; p.tail = .75; p.wag *= 1.5; for (const i of [2, 3]) Object.assign(p.feet[i], { z: .34, a: -.9, y: .02 }); return p; }

// ==== one dog ====
export class Dog {
  constructor(K, id) { const d = this.d = K.head.dogs[id]; this.id = id; this.sk = new Bones; const m = this.mesh = new THREE.SkinnedMesh(K.geo(id), K.coat); m.skeleton = this.sk; m.bindMode = THREE.DetachedBindMode; m.frustumCulled = false; m.boundingSphere = new THREE.Sphere(new THREE.Vector3, 7); m.name = id; this.M = Array.from({ length: N }, () => [I3, [0, 0, 0]]); this.P = still(); this.note = { clay: 0, up: 9, glow: 0, wet: 0, water: -99 }; this.at = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, k: 1, sy: 1 }; this.fresh = true; this.lift = [0, 0, 0, 0]; this.floor = null;
    // measures of each leg
    this.leg = LEGS.map(k => { const [A, E, W, F] = d.legs[k], h = k[0] === 'h'; return { A, E, W, F, l1: len(sub(E, A)), l2: len(sub(W, E)), s: h ? -1 : 1, b: B[k + 'u'] }; }); }
  /** Bend it to the pose and write its bones. floor(i, x, z): height of the ground under foot i, over the height the dog stands at, in its own measure. */
  write(p = this.P) {
    const d = this.d, V = d.piv, k = d.wh, M = this.M, set = (b, par, R) => { const q = M[par]; M[b] = [mm(q[0], R), add(q[1], mv(q[0], sub(V[b], V[par])))]; return M[b]; };
    M[B.pelvis] = [mm(mm(ry(p.yaw), rx(p.pitch)), rz(p.roll)), add(V[0], [0, p.y * k, p.z * k])]; set(B.loin, B.pelvis, mm(rx(p.flex * .5), ry(p.bend * .5))); const ch = set(B.chest, B.loin, mm(mm(rx(p.flex * .5), ry(p.bend * .5)), rz(-p.roll * 1.4)));
    const cp = p.pitch + p.flex; const nk = set(B.neck, B.chest, mm(ry(p.neckY), rx(p.neck - cp * .6))); set(B.head, B.neck, mm(mm(ry(p.headY), rx(p.head - p.neck - cp * .4)), rz(p.headR))); set(B.jaw, B.head, rx((clamp(p.jaw, -.05, 1.25) - 1) * d.jaw)); set(B.earL, B.head, mm(rz(p.flap), rx(-p.ears))); set(B.earR, B.head, mm(rz(-p.flap), rx(-p.ears)));
    for (let i = 0; i < 4; i++) { const w = p.wag * (i ? .55 : 1) * (1 - i * .1); set(B.t0 + i, i ? B.t0 + i - 1 : B.pelvis, mm(ry(w), rx(i ? p.curl : p.tail - p.pitch * .5))); }
    for (let i = 0; i < 4; i++) { const L = this.leg[i], f = p.feet[i], par = M[i < 2 ? B.pelvis : B.chest], T = add(L.F, [f.x * k, max(f.y * k, 0) + this.lift[i], f.z * k]); let A = add(par[1], mv(par[0], sub(L.A, V[i < 2 ? B.pelvis : B.chest]))); if (i > 1) A = add(A, mv(par[0], [0, .02 * k * clamp(f.z * 3, -1, 1), clamp(f.z, -.5, .5) * .16 * k])); const R3 = rx(f.a), W = add(T, mv(R3, sub(L.W, L.F))); let D = sub(W, A), l = len(D); const mx = (L.l1 + L.l2) * .997, mn = abs(L.l1 - L.l2) * 1.05 + .01; const l0 = clamp(l, mn, mx); if (l0 !== l) { D = unit(D).map(v => v * l0); l = l0; } const W2 = add(A, D), a = (L.l1 ** 2 - L.l2 ** 2 + l * l) / (2 * l), h = sqrt(max(0, L.l1 ** 2 - a * a)), u = unit(D), b = unit(cross([1, 0, 0], u)).map(v => v * L.s), E = add(add(A, u, a), b, h); M[L.b] = [turn(sub(L.E, L.A), sub(E, A)), A]; M[L.b + 1] = [turn(sub(L.W, L.E), sub(W2, E)), E]; M[L.b + 2] = [R3, W2]; }
    // into the picture that the shader reads: this moment, and the one before
    const o = this.sk.d, g = this.at, Rt = mm(mm(ry(g.yaw), rx(g.pitch)), rz(g.roll)), s = g.k * d.size, sh = 1 / sqrt(max(g.sy, .01)); o.copyWithin(N * 16, 0, N * 16);
    for (let b = 0; b < N; b++) { const [R, t] = M[b], q = mm(Rt, [R[0] * s * sh, R[1] * s * sh, R[2] * s * sh, R[3] * s * g.sy, R[4] * s * g.sy, R[5] * s * g.sy, R[6] * s * sh, R[7] * s * sh, R[8] * s * sh]), v = mv(Rt, [t[0] * s * sh, t[1] * s * g.sy, t[2] * s * sh]), e = b * 16, c = mv(q, V[b]); for (let j = 0; j < 3; j++) { o[e + j * 4] = q[j]; o[e + j * 4 + 1] = q[3 + j]; o[e + j * 4 + 2] = q[6 + j]; } o[e + 12] = v[0] + g.x - c[0]; o[e + 13] = v[1] + g.y - c[1]; o[e + 14] = v[2] + g.z - c[2]; o[e + 15] = 1; }
    if (this.fresh) { o.copyWithin(N * 16, 0, N * 16); this.fresh = false; } const n = this.note; o.set([n.clay, n.up, n.glow, n.wet, n.water, 0, 0, 0], N * 32); this.sk.boneTexture.needsUpdate = true;
  }
  /** Where a place on a bone now is, in the park. */
  where(b, p) { const o = this.sk.d, e = B[b] * 16; return [0, 1, 2].map(j => o[e + j] * p[0] + o[e + 4 + j] * p[1] + o[e + 8 + j] * p[2] + o[e + 12 + j]); }
}
/** Fetch the dogs. */
export async function kennel() {
  await MeshoptDecoder.ready; const b = await bytes('data/dogpack.bin'), n = new DataView(b).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), at = 4 + n, G = {}, K = { head, coat: coat(), shadow: shadowMat({ vdecl: '', vert: '' }) };
  K.geo = (id) => { if (G[id]) return G[id]; const d = head.dogs[id], v = new Uint8Array(d.n * 32), i = new Uint8Array(d.i * 4); MeshoptDecoder.decodeVertexBuffer(v, d.n, 32, new Uint8Array(b, at + d.V[0], d.V[1])); MeshoptDecoder.decodeIndexBuffer(i, d.i, 4, new Uint8Array(b, at + d.I[0], d.I[1])); const g = new THREE.BufferGeometry(), f = new THREE.InterleavedBuffer(new Float32Array(v.buffer), 8), s8 = new THREE.InterleavedBuffer(new Int8Array(v.buffer), 32), u8 = new THREE.InterleavedBuffer(v, 32), A = THREE.InterleavedBufferAttribute; g.setAttribute('position', new A(f, 3, 0)); g.setAttribute('normal', new A(s8, 3, 12, true)); g.setAttribute('skinIndex', new A(u8, 4, 16)); g.setAttribute('skinWeight', new A(u8, 4, 20, true)); g.setAttribute('aC', new A(u8, 4, 24, true)); g.setAttribute('aK', new A(u8, 4, 28, true)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(new Uint32Array(i.buffer)), 1)); return G[id] = g; };
  K.make = (id) => new Dog(K, id); return K;
}
export const POSE = { stand, sit, bow, blend, still };

// ==== the park ====
// The next few functions are also what the screen shows while the world is being written (D.code), so they are laid out to be read.
const WATER = -0.05;
const LAKE = { x: 1.35, z: 3.0, rx: 2.35, rz: 1.8, deep: 0.84 };
const HILLS = [
  [-2.9, -2.9, 1.5, 1.0],
  [3.0, -3.1, 1.3, 0.6],
  [0.4, -4.4, 1.2, 0.35],
  [-3.9, 3.6, 0.9, 0.2],
];

function wave(x, z) {
  return Math.sin(x * 2.1 + z * 1.3) * Math.cos(z * 1.9 - x);
}

function lakeAt(x, z) {
  const u = (x - LAKE.x) / LAKE.rx;
  const v = (z - LAKE.z) / LAKE.rz;
  const edge = Math.hypot(u, v) + 0.07 * wave(x, z);
  return smooth(1.02, 0.42, edge);
}

function hillAt(x, z) {
  let y = 0.03 * wave(x * 1.3, z * 1.3);
  for (const [hx, hz, r, h] of HILLS) {
    const d = Math.hypot(x - hx, z - hz) / r;
    y += h * Math.exp(-d * d);
  }
  return y;
}

function groundHeight(x, z) {
  const lake = lakeAt(x, z);
  return hillAt(x, z) * (1 - lake) - LAKE.deep * lake;
}

function dogHeight(x, z, floats) {
  const ground = groundHeight(x, z);
  return Math.max(ground, WATER - floats);
}

function ballAt(from, to, u, hops) {
  const k = 1 - (1 - u) ** 1.5;
  const x = lerp(from.x, to.x, k);
  const z = lerp(from.z, to.z, k);
  let y = groundHeight(x, z) + 0.06, t = u;
  for (const [length, height] of hops) {
    if (t < length) {
      const s = t / length;
      return { x, y: y + 4 * height * s * (1 - s), z };
    }
    t -= length;
  }
  return { x, y, z };
}

const HALF = 4.6, POW = 4.5, BASE = -1.22; // half the width of the park, how square its corners are, its underside
const rim = (x, z) => (abs(x) ** POW + abs(z) ** POW) ** (1 / POW) / HALF; // 1 on the edge
const PATH = [[-2.75, 4.9], [-2.5, 3.5], [-2.05, 2.3], [-1.2, 1.35], [0, .95], [1.4, .82], [2.7, .6], [3.8, .2], [4.9, .1]];
const SPOT = { launcher: [-2.55, .12], house: [-3.5, -.62], tunnel: [-3.3, 2.45], poodle: [-.42, .42], bar: [.25, -.42] };
/** A smooth line through points, closed or not: [[x, z, along], ...] */
function line(P, closed, n = 16) { const o = [], N = P.length, at = (i) => closed ? P[(i + N) % N] : P[clamp(i, 0, N - 1)]; for (let i = 0; i < (closed ? N : N - 1); i++) for (let s = 0; s < n; s++) { const t = s / n, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), q = (k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3); o.push([q(0), q(1)]); } o.push([...at(closed ? 0 : N - 1)].slice(0, 2)); let L = 0; o.forEach((p, i) => { if (i) L += hypot(p[0] - o[i - 1][0], p[1] - o[i - 1][1]); p[2] = L; }); return o; }
const PL = line(PATH, false); const pathAt = (x, z) => { let d = 9, a = 0; for (let i = 0; i < PL.length - 1; i++) { const [x0, z0, s0] = PL[i], [x1, z1, s1] = PL[i + 1], dx = x1 - x0, dz = z1 - z0, t = clamp(((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz)), e = hypot(x - x0 - dx * t, z - z0 - dz * t); if (e < d) { d = e; a = lerp(s0, s1, t); } } return [d, a / PL.at(-1)[2]]; };

/** When each thing comes, in shares of the whole. */
const AT = { grid: [0, .07], hill: [.07, .15], soil: [.13, .24], dig: [.25, .31], fill: [.30, .38], grass: [.38, .50], path: [.44, .53], tree: [.45, .60], thing: [.52, .61], flower: [.55, .62], dog: .62, paint: [.685, .735], wake: .745, others: [.775, .805, .835, .865, .895], fly: .92 };
const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float n21(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fb2(vec2 p){return n21(p)*.55+n21(p*2.3+7.)*.3+n21(p*5.1+3.)*.15;}`;
const POP = 'uniform float uK;float pop(float t0,float w){float u=clamp((uK-t0)/w,0.,1.);return u<=0.?0.:1.-exp(-5.5*u)*cos(u*9.);}';
/** Turn a picture colour into light. */
const LIN = 'vec3 lin(vec3 c){return c*(c*(c*.305306+.682171)+.0125229);}';

// ---- making shapes: points, outward directions, colours, and for each thing where it stands and when it comes
const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }, tone = (c, k) => c.map(v => clamp(v * k, 0, 255)), mixc = (a, b, t) => a.map((v, i) => lerp(v, b[i], clamp(t)));
class Shape {
  P = []; N = []; C = []; G = []; X = []; I = []; o = [0, 0, 0]; r = 0; t0 = 0; wind = 0; rough = .8; kind = 0; glow = 0;
  /** The next things stand here, turned by r, and come at t0. */
  stand(x, z, r = 0, t0 = 0, y = groundHeight(x, z)) { this.o = [x, y, z]; this.r = r; this.t0 = t0; this.wind = 0; this.kind = 0; this.rough = .8; this.glow = 0; return this; }
  v(p, n, c, ao = 1) { const s = sin(this.r), k = cos(this.r), o = this.o; this.P.push(o[0] + p[0] * k + p[2] * s, o[1] + p[1], o[2] - p[0] * s + p[2] * k); this.N.push(n[0] * k + n[2] * s, n[1], -n[0] * s + n[2] * k); this.C.push(c[0], c[1], c[2], clamp(ao) * 255); this.G.push(...o, this.t0); this.X.push(clamp(this.wind) * 255, this.rough * 255, clamp(this.glow) * 255, this.kind * 25); return this.P.length / 3 - 1; }
  tri(a, b, c) { this.I.push(a, b, c); } quad(a, b, c, d) { this.I.push(a, b, c, a, c, d); }
  /** A ball pushed out of shape by f(direction) -> share of its radius. col(direction, place) */
  blob(c, r, n, f, col, flat = [1, 1, 1]) { const g = BALL[n] ??= (() => { const q = new THREE.IcosahedronGeometry(1, n), m = new Map, P = q.attributes.position, V = [], I = []; for (let i = 0; i < P.count; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map(v => v.toFixed(4)).join(); if (!m.has(k)) { m.set(k, V.length); V.push([P.getX(i), P.getY(i), P.getZ(i)]); } I.push(m.get(k)); } return { V, I }; })(); const at = (d) => { const k = r * f(d); return [c[0] + d[0] * k * flat[0], c[1] + d[1] * k * flat[1], c[2] + d[2] * k * flat[2]]; }, b = this.P.length / 3; for (const d of g.V) { const a = unit(cross(abs(d[1]) < .9 ? [0, 1, 0] : [1, 0, 0], d)), e = cross(d, a), p = at(d), h = .03, n = unit(cross(sub(at(unit(add(d, a, h))), p), sub(at(unit(add(d, e, h))), p))); const [q, ao] = col(d, p, n); this.v(p, n, q, ao); } for (let i = 0; i < g.I.length; i += 3) this.tri(b + g.I[i], b + g.I[i + 1], b + g.I[i + 2]); return this; }
  /** A round bar through points, r(0..1) thick. */
  rod(P, r, c, n = 8, cap = true) { const R = typeof r === 'function' ? r : () => r, K = P.length, b = this.P.length / 3; let up = [1, 0, 0]; for (let i = 0; i < K; i++) { const d = unit(sub(P[min(K - 1, i + 1)], P[max(0, i - 1)])); if (i === 0 && abs(d[0]) > .9) up = [0, 1, 0]; const e = unit(cross(d, up)), f = cross(e, d); up = f; const t = i / (K - 1), q = typeof c === 'function' ? c(t) : c; for (let j = 0; j <= n; j++) { const a = TAU * j / n, m = add(e.map(v => v * cos(a)), f, sin(a)); this.v(add(P[i], m, R(t)), m, q, 1); } } for (let i = 0; i < K - 1; i++) for (let j = 0; j < n; j++) { const a = b + i * (n + 1) + j; this.quad(a, a + n + 1, a + n + 2, a + 1); } if (cap) for (const [i, s] of [[0, -1], [K - 1, 1]]) { const d = unit(sub(P[min(K - 1, i + 1)], P[max(0, i - 1)])).map(v => v * s), q = typeof c === 'function' ? c(i ? 1 : 0) : c, m = this.v(add(P[i], d, R(i ? 1 : 0) * .25), d, q), k = []; for (let j = 0; j <= n; j++) { const o3 = (b + i * (n + 1) + j); k.push(o3); } const e0 = k.map(o3 => { const l = this.P.length / 3; for (let z = 0; z < 3; z++) { this.P.push(this.P[o3 * 3 + z]); } const N3 = this.N.length; const s0 = sin(this.r), k0 = cos(this.r); this.N.push(d[0] * k0 + d[2] * s0, d[1], -d[0] * s0 + d[2] * k0); for (let z = 0; z < 4; z++) { this.C.push(this.C[o3 * 4 + z]); this.G.push(this.G[o3 * 4 + z]); this.X.push(this.X[o3 * 4 + z]); } return l; }); for (let j = 0; j < n; j++) s > 0 ? this.tri(m, e0[j], e0[j + 1]) : this.tri(m, e0[j + 1], e0[j]); } return this; }
  /** A box with soft edges. turn: [x, y, z] angles */
  box(c, d, col, r = .012, turn) { const [w, h, l] = d.map(v => v / 2), T = turn ? mm(mm(ry(turn[1]), rx(turn[0])), rz(turn[2])) : null; r = min(r, w, h, l); const S = [-1, -.72, .72, 1]; for (let f = 0; f < 6; f++) { const ax = f >> 1, s = f & 1 ? 1 : -1, u = (ax + 1) % 3, v = (ax + 2) % 3, H = [w, h, l], b = this.P.length / 3; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const e = [0, 0, 0]; e[ax] = s; e[u] = i < 1 ? -1 : i > 2 ? 1 : 0; e[v] = j < 1 ? -1 : j > 2 ? 1 : 0; const n = unit([0, 1, 2].map(k => k === ax ? s * 1 : e[k] * 1)), p = [0, 0, 0]; p[ax] = s * (H[ax] - r + r * n[ax]); p[u] = (i < 2 ? -1 : 1) * (H[u] - r) + r * (e[u] ? n[u] : 0); p[v] = (j < 2 ? -1 : 1) * (H[v] - r) + r * (e[v] ? n[v] : 0); this.v(add(c, T ? mv(T, p) : p), T ? mv(T, n) : n, col); } for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const a = b + j * 4 + i; s > 0 ? this.quad(a, a + 1, a + 5, a + 4) : this.quad(a, a + 4, a + 5, a + 1); } } return this; }
  /** Leaves laid over a ball: small pointed ovals that take the ball's own direction, so that the whole crown is lit softly. */
  leaves(c, r, f, n, size, col, R, flat = [1, 1, 1]) { for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, a = i * 2.39996 + R() * .6, q = sqrt(max(0, 1 - y * y)), d = [q * cos(a), y, q * sin(a)], k = r * f(d) * R.r(.97, 1.09), p = [c[0] + d[0] * k * flat[0], c[1] + d[1] * k * flat[1], c[2] + d[2] * k * flat[2]], t = unit(add(add(cross(d, unit([R() - .5, R() - .5, R() - .5])), d, R.r(.1, .7)), [0, -.25, 0])), b = unit(cross(t, d)), s = size * R.r(.7, 1.25), g = col(d, R()), ao = .72 + .28 * clamp(d[1] * .6 + .6), e = this.v(add(p, t, -s * .5), d, tone(g, .8), ao * .8), m = this.v(add(add(p, b, s * .34), d, s * .1), d, g, ao), h = this.v(add(p, t, s * .62), d, tone(g, 1.1), ao), l = this.v(add(add(p, b, -s * .34), d, s * .1), d, g, ao); this.quad(e, m, h, l); } return this; }
  geo() { const g = new THREE.BufferGeometry(), F = THREE.Float32BufferAttribute; g.setAttribute('position', new F(this.P, 3)); g.setAttribute('normal', new F(this.N, 3)); g.setAttribute('aC', new THREE.BufferAttribute(Uint8Array.from(this.C), 4, true)); g.setAttribute('aG', new F(this.G, 4)); g.setAttribute('aX', new THREE.BufferAttribute(Uint8Array.from(this.X), 4, true)); g.setIndex(this.I); return g; }
}
const BALL = {};
const lump = (s, a) => (d) => 1 + a * (sin(d[0] * 4.1 + s) * sin(d[1] * 3.7 + s * 2.1) * sin(d[2] * 4.3 + s * .7) * 1.4 + .35 * sin(d[0] * 9 + s * 3) * sin(d[1] * 8.3) * sin(d[2] * 9.1 + s));

// ---- everything that stands still
function furnish() {
  const S = new Shape, R = rng(11), T = (a, b = R()) => lerp(a[0], a[1], b), bark = rgb('#6b4f3a');
  const crown = (c, r, s, pal, n, flat = [1, .86, 1], size = .075) => { const f = lump(s, .13), [lo, mi, hi] = pal.map(rgb), col = (d, q = .5) => mixc(mixc(lo, mi, smooth(-.9, .3, d[1] + (q - .5) * .5)), hi, smooth(.25, 1.1, d[1] + (q - .5) * .7)); S.kind = 1; S.wind = .5; S.rough = .75; S.blob(c, r * .97, 2, f, (d) => [tone(col(d), .62), .7], flat); S.leaves(c, r, f, n, size, col, R, flat); };
  const GREEN = [['#2c5a2b', '#4f8a38', '#9cc255'], ['#2a5838', '#47843f', '#8ab84e'], ['#3a6328', '#6a9a36', '#b9cc5c']], PINK = ['#a8506e', '#e38fae', '#ffd3de'], AUT = ['#8a4a1e', '#d08a2e', '#f2c658'];
  const oak = (x, z, k, t, pal = GREEN[R.i(3)]) => { S.stand(x, z, R() * 6, t); S.wind = .05; S.kind = 2; const h = .62 * k; S.rod([[0, -.05, 0], [.01, .12 * k, 0], [.03 * k, h * .6, .01], [.0, h * 1.15, 0]], (u) => lerp(.085, .05, u) * k * (1 + .5 * (1 - u) ** 6), bark, 9); S.rod([[.01, h * .7, 0], [.16 * k, h * 1.15, .05 * k]], (u) => lerp(.035, .02, u) * k, bark, 6); S.rod([[.01, h * .62, 0], [-.17 * k, h * 1.1, -.04 * k]], (u) => lerp(.035, .02, u) * k, bark, 6); const s = R() * 9; crown([0, h + .42 * k, 0], .43 * k, s, pal, 620); crown([.30 * k, h + .2 * k, .1 * k], .27 * k, s + 1, pal, 300); crown([-.29 * k, h + .24 * k, .06 * k], .28 * k, s + 2, pal, 300); crown([.02 * k, h + .26 * k, .28 * k], .26 * k, s + 3, pal, 280); crown([-.03 * k, h + .24 * k, -.27 * k], .25 * k, s + 4, pal, 220); };
  const birch = (x, z, k, t, pal = GREEN[2]) => { S.stand(x, z, R() * 6, t); S.kind = 6; S.wind = .1; const h = 1.05 * k; S.rod([[0, -.05, 0], [.02, h * .5, .01], [-.02 * k, h, 0], [0, h * 1.3, .01]], (u) => lerp(.045, .018, u) * k, rgb('#e4e0d6'), 8); const s = R() * 9; crown([0, h * .98, 0], .25 * k, s, pal, 320, [1, 1.1, 1], .06); crown([.03 * k, h * 1.32, 0], .20 * k, s + 1, pal, 240, [1, 1.25, 1], .06); crown([.14 * k, h * .82, .05 * k], .15 * k, s + 2, pal, 130, [1, .9, 1], .06); crown([-.14 * k, h * .9, -.03 * k], .15 * k, s + 3, pal, 130, [1, .9, 1], .06); };
  const pine = (x, z, k, t) => { S.stand(x, z, R() * 6, t); S.kind = 2; S.rod([[0, -.05, 0], [0, .4 * k, 0]], .05 * k, rgb('#5a4332'), 8); S.kind = 1; S.wind = .3; const n = 5; for (let i = 0; i < n; i++) { const y = (.26 + i * .235) * k, r = (.40 - i * .068) * k, h = .36 * k, N = 30, b = S.P.length / 3, s = R() * 6; const lo = rgb('#1f4a38'), hi = rgb('#4f8a5a'), ti = rgb('#8fbf7a'); for (let q = 0; q <= 3; q++) for (let j = 0; j <= N; j++) { const a = TAU * j / N, sc = 1 + .12 * cos(a * 9 + s) * q / 3, rr = r * (1 - (1 - q / 3) ** 1.25) * sc, yy = y + h * (1 - q / 3) ** 1.15 - .055 * k * (q / 3) ** 3 * (1 + .5 * cos(a * 9 + s)); S.v([rr * cos(a), yy, rr * sin(a)], unit([cos(a), .75, sin(a)]), q === 3 ? ti : mixc(hi, lo, 1 - q / 3), .55 + .45 * q / 3); } for (let q = 0; q < 3; q++) for (let j = 0; j < N; j++) { const a = b + q * (N + 1) + j; S.quad(a, a + 1, a + N + 2, a + N + 1); } const c = S.v([0, y + h * .25, 0], [0, -1, 0], tone(lo, .5), .4), d = []; for (let j = 0; j <= N; j++) { const a = TAU * j / N, sc = 1 + .12 * cos(a * 9 + s); d.push(S.v([r * sc * cos(a), y - .055 * k * (1 + .5 * cos(a * 9 + s)), r * sc * sin(a)], [0, -1, 0], tone(lo, .6), .5)); } for (let j = 0; j < N; j++) S.tri(c, d[j], d[j + 1]); } };
  const bush = (x, z, k, t, pal = GREEN[1]) => { S.stand(x, z, R() * 6, t); const s = R() * 9; crown([0, .12 * k, 0], .22 * k, s, pal, 240, [1, .8, 1], .06); crown([.17 * k, .08 * k, .04], .15 * k, s + 1, pal, 130, [1, .8, 1], .06); crown([-.15 * k, .08 * k, .05], .16 * k, s + 2, pal, 130, [1, .8, 1], .06); };
  const stone = (x, z, r, t, y = groundHeight(x, z)) => { S.stand(x, z, R() * 6, t, y); S.kind = 5; S.rough = .85; const c = tone(rgb('#8f8d88'), R.r(.85, 1.1)), s = R() * 20; S.blob([0, r * .25, 0], r, 2, lump(s, .22), (d) => [c, .6 + .4 * clamp(d[1] + .6)], [1, .62, R.r(.8, 1.2)]); };
  let k = 0; const tt = () => lerp(AT.tree[0], AT.tree[1] - .04, (k++ * .381966) % 1);
  oak(-3.15, -2.75, 1.3, tt()); oak(-1.45, -3.6, 1.1, tt(), GREEN[2]); oak(3.35, -3.25, 1.22, tt()); oak(3.95, -1.35, .95, tt(), PINK); oak(-4.0, 1.15, .85, tt(), AUT); birch(-3.95, -1.75, 1.1, tt()); birch(-2.3, -4.05, 1.05, tt()); birch(2.45, -2.75, .9, tt()); pine(.45, -3.95, 1.25, tt()); pine(1.45, -3.6, 1, tt()); pine(-4.05, -3.85, 1.15, tt()); pine(4.05, -2.3, .9, tt());
  for (const [x, z, q, p] of [[-3.75, 3.95, 1, 1], [-2.15, -2.7, .9, 0], [2.25, -3.95, 1, 1], [4.15, .95, .8, 2], [-.55, -3.85, .8, 2], [-1.35, 4.1, .7, 1], [-4.15, .15, .7, 0], [4.2, -.45, .6, 1]]) bush(x, z, q, tt(), GREEN[p]);
  for (const [x, z, r] of [[-.98, 2.15, .15], [-1.12, 2.38, .09], [3.75, 1.75, .17], [3.98, 1.98, .1], [.35, 1.34, .10], [3.0, 1.32, .11], [-.95, 4.25, .13], [3.9, 4.0, .16], [-2.0, -2.15, .2], [-1.75, -2.3, .11], [1.0, -2.95, .14], [4.1, 3.1, .12]]) stone(x, z, r, .33 + R() * .05, max(groundHeight(x, z), WATER - .05));
  // rail fence round the back
  { const q = []; const F = (a) => { const c = cos(a), s = sin(a), r = HALF * .953 / (abs(c) ** POW + abs(s) ** POW) ** (1 / POW); return [r * c, r * s]; }; for (let i = 0; i <= 24; i++) { const a = -PI * 1.03 + PI * 1.05 * i / 24; q.push(F(a)); } const L = line(q, false, 8), tot = L.at(-1)[2], n = 21, pos = []; for (let i = 0, j = 0; i <= n; i++) { const d = tot * i / n; while (j < L.length - 2 && L[j + 1][2] < d) j++; const t = (d - L[j][2]) / (L[j + 1][2] - L[j][2] || 1); pos.push([lerp(L[j][0], L[j + 1][0], t), lerp(L[j][1], L[j + 1][1], t)]); } const w = rgb('#a98963'); pos.forEach(([x, z], i) => { const t = AT.thing[0] + .05 * i / n; S.stand(x, z, R() * .4, t); S.kind = 2; S.box([0, .15, 0], [.055, .36, .055], tone(w, R.r(.85, 1.05)), .014); S.box([0, .335, 0], [.07, .02, .07], tone(w, 1.1), .008); if (i < n) { const [x1, z1] = pos[i + 1], y0 = groundHeight(x, z), y1 = groundHeight(x1, z1), dx = x1 - x, dz = z1 - z, l = hypot(dx, dz), a = atan2(dx, dz); S.stand(x, z, 0, t + .004); S.kind = 2; for (const h of [.13, .255]) S.box([dx / 2, h + (y1 - y0) / 2, dz / 2], [.022, .04, l + .03], tone(w, R.r(.9, 1.12)), .008, [-atan2(y1 - y0, l), a, 0]); } }); }
  // kennel
  { const [x, z] = SPOT.house; S.stand(x, z, 1.0, AT.thing[0] + .01); S.kind = 2; const w = rgb('#d9b27c'), t = rgb('#f1ead9'), roof = rgb('#b8402f'), dk = rgb('#2a1d16'); const W = .62, D = .74, H = .46; for (let i = 0; i < 5; i++) { const y = .05 + (i + .5) * H / 5; for (const s of [1, -1]) S.box([s * W / 2, y, 0], [.03, H / 5 - .006, D], tone(w, .94 + .1 * (i % 2)), .006); S.box([0, y, -D / 2], [W, H / 5 - .006, .03], tone(w, .97), .006); } for (const s of [1, -1]) { for (let i = 0; i < 5; i++) { const y = .05 + (i + .5) * H / 5; S.box([s * (W / 2 - .085), y, D / 2], [.17, H / 5 - .006, .03], tone(w, .94 + .1 * ((i + 1) % 2)), .006); } S.box([s * (W / 2), .05 + H / 2, D / 2 + .01], [.045, H + .02, .045], t, .01); } S.box([0, .035, 0], [W + .05, .05, D + .05], tone(w, .7), .01); S.box([0, H * .86 + .02, D / 2], [.30, .12, .03], w, .006);
    S.kind = 0; S.box([0, .3, -.02], [W - .06, H, D - .12], dk, .01); const Y = .05 + H, pk = .27; for (const s of [1, -1]) { const a = atan2(pk, W / 2 + .06), l = hypot(pk, W / 2 + .06); for (let i = 0; i < 6; i++) S.box([s * (W / 2 + .06) * (1 - (i + .5) / 6), Y + pk * (i + .5) / 6 + .012, .01], [l / 6 + .018, .024, D + .16], tone(roof, .88 + .14 * (i % 2)), .008, [0, 0, -s * a - s * .05]); } const g = S.P.length / 3; for (const zz of [D / 2 + .012, -D / 2 - .012]) { const q = zz > 0 ? 1 : -1, a = S.v([-W / 2, Y, zz], [0, 0, q], w), b = S.v([W / 2, Y, zz], [0, 0, q], w), c = S.v([0, Y + pk * .86, zz], [0, 0, q], w); q > 0 ? S.tri(a, b, c) : S.tri(a, c, b); } S.box([0, Y + pk + .018, .01], [.05, .035, D + .18], tone(roof, .7), .012); bone(S, [0, Y + .10, D / 2 + .03], .075, t); }
  // the machine that throws the ball
  { const [x, z] = SPOT.launcher; S.stand(x, z, PI / 2, AT.thing[0] + .035); S.rough = .35; const b = rgb('#2f8f9a'), c = rgb('#f2efe6'), o = rgb('#f08a3c'), d = rgb('#33383d'); S.box([0, .13, -.02], [.21, .2, .27], b, .035); S.box([0, .245, -.02], [.17, .05, .22], c, .02); for (const [u, v] of [[-.09, .1], [.09, .1], [-.09, -.13], [.09, -.13]]) S.rod([[u, -.02, v], [u * .9, .06, v * .9]], .016, d, 7); S.rod([[0, .15, .06], [0, .235, .2]], (u) => .058, d, 14); S.rod([[0, .225, .185], [0, .248, .222]], .066, o, 14); S.rod([[0, .26, -.05], [0, .31, -.05], [0, .37, -.05]], (u) => lerp(.05, .105, u * u), o, 16, false); S.rod([[0, .37, -.05], [0, .362, -.05], [0, .30, -.05]], (u) => lerp(.098, .03, u), tone(o, .55), 16); S.glow = .7; S.blob([.06, .272, .07], .012, 1, () => 1, () => [rgb('#8dff9a'), 1]); S.glow = 0; }
  // a bar to jump, and a pair of poles
  { const [x, z] = SPOT.bar; S.stand(x, z, .05, AT.thing[0] + .05); S.rough = .4; const w = rgb('#f3f1ec'), r = rgb('#d8433a'); for (const s of [1, -1]) { S.rod([[0, 0, s * .42], [0, .42, s * .42]], .02, w, 8); S.blob([0, .435, s * .42], .03, 1, () => 1, () => [r, 1]); S.box([0, .012, s * .42], [.2, .024, .07], r, .01); S.rod([[0, .2, s * .42], [0, .2, s * .385]], .018, r, 8); } for (let i = 0; i < 7; i++) S.rod([[0, .215, -.4 + i * .8 / 7], [0, .215, -.4 + (i + 1) * .8 / 7]], .0135, i % 2 ? w : r, 8, i % 6 === 0); }
  // tunnel of cloth on hoops
  { const [x, z] = SPOT.tunnel; S.stand(x, z, 0, AT.thing[0] + .055); S.rough = .6; const L = 1.05, r = .235, A = 22, a = rgb('#2f6fc4'), b = rgb('#f2c230'), n = 21; for (const io of [1, -1]) { const B0 = S.P.length / 3; for (let i = 0; i <= n; i++) for (let j = 0; j <= A; j++) { const t = -.32 + (PI + .64) * j / A, q = r * (1 + .05 * abs(sin(PI * i / 3))) - (io < 0 ? .008 : 0), c = floor((i - .01) / 3) % 2 ? a : b; S.v([q * cos(t), .155 + q * sin(t), -L / 2 + L * i / n], [io * cos(t), io * sin(t), 0], io > 0 ? c : tone(c, .55), io > 0 ? 1 : .6); } for (let i = 0; i < n; i++) for (let j = 0; j < A; j++) { const e = B0 + i * (A + 1) + j; io > 0 ? S.quad(e, e + 1, e + A + 2, e + A + 1) : S.quad(e, e + A + 1, e + A + 2, e + 1); } } for (const e of [-L / 2, L / 2]) { const P = []; for (let j = 0; j <= 20; j++) { const t = -.34 + (PI + .68) * j / 20; P.push([r * cos(t), .155 + r * sin(t), e]); } S.rod(P, .016, rgb('#e9e6df'), 7); } }
  // landing stage
  { const x = 2.05, z0 = 1.32, w = rgb('#b08a5e'); for (let i = 0; i < 12; i++) { S.stand(x, z0 + i * .108, 0, AT.thing[0] + .03 + i * .0025, .045); S.kind = 2; S.box([R.r(-.008, .008), 0, 0], [.52, .028, .094], tone(w, R.r(.86, 1.12)), .008, [0, R.r(-.02, .02), 0]); } for (const s of [1, -1]) for (const z of [.12, .62, 1.14]) { S.stand(x + s * .25, z0 + z, 0, AT.thing[0] + .025, 0); S.kind = 2; S.rod([[0, -.8, 0], [0, z > 1 ? .2 : .09, 0]], .03, tone(w, .7), 9); } S.stand(x, z0 + .6, 0, AT.thing[0] + .027, .015); S.kind = 2; for (const s of [1, -1]) S.box([s * .2, 0, 0], [.04, .035, 1.26], tone(w, .7), .008); }
  // bench, lamp, bowls
  { S.stand(1.15, -2.35, .02, AT.thing[0] + .045); S.kind = 2; const w = rgb('#b9875a'), m = rgb('#3a4046'); for (let i = 0; i < 3; i++) S.box([0, .2, -.06 + i * .07], [.72, .022, .058], tone(w, 1 + .06 * (i % 2)), .008); for (let i = 0; i < 2; i++) S.box([0, .29 + i * .075, -.115 - i * .016], [.72, .056, .02], tone(w, 1.03), .008, [-.2, 0, 0]); S.kind = 0; S.rough = .4; for (const s of [1, -1]) { S.rod([[s * .29, 0, .09], [s * .29, .19, .07], [s * .29, .19, -.1], [s * .29, .40, -.15]], .014, m, 7); S.rod([[s * .29, 0, -.14], [s * .29, .19, -.09]], .014, m, 7); }
    for (const [x, z] of [[-1.5, 1.95], [3.3, -.15]]) { S.stand(x, z, 0, AT.thing[0] + .05); S.rough = .4; S.rod([[0, 0, 0], [0, .03, 0]], .055, m, 12); S.rod([[0, 0, 0], [0, .86, 0]], (u) => lerp(.02, .015, u), m, 8); S.rod([[0, .86, 0], [0, .875, 0], [0, .99, 0]], (u) => lerp(.03, .055, u), m, 8); S.glow = .85; S.blob([0, .94, 0], .056, 2, () => 1, () => [rgb('#ffdfa0'), 1], [1, 1.1, 1]); S.glow = 0; S.rod([[0, .99, 0], [0, 1.0, 0], [0, 1.045, 0]], (u) => lerp(.075, .012, u), m, 10); }
    S.stand(-2.85, -.95, 0, AT.thing[0] + .03); S.rough = .3; for (const [x, c] of [[0, '#d8402f'], [.19, '#3f7fd0']]) { S.rod([[x, 0, 0], [x, .05, 0]], (u) => lerp(.082, .07, u), rgb(c), 16, false); S.rod([[x, .05, 0], [x, .049, 0], [x, .022, 0]], (u) => lerp(.07, .05, u), rgb('#dfe3e4'), 16); } }
  // stones of the path
  for (let i = 0; i < 46; i++) { const u = (i + .5) / 46, j = floor(u * (PL.length - 1)), [x, z] = PL[j], q = PL[j + 1], a = atan2(q[0] - x, q[1] - z), e = (i % 2 ? 1 : -1) * R.r(.05, .15), px = x + cos(a) * e, pz = z - sin(a) * e; if (rim(px, pz) > .97) continue; S.stand(px, pz, R() * 6, lerp(AT.path[0], AT.path[1], u)); S.kind = 5; const c = tone(rgb('#b5aca0'), R.r(.86, 1.1)); S.blob([0, .004, 0], R.r(.085, .125), 1, lump(R() * 9, .2), (d) => [c, .9], [1, .15, R.r(.75, 1)]); }
  // water lilies and reeds
  for (const [x, z, r] of [[.0, 2.75, .1], [.2, 2.62, .075], [.12, 2.93, .06], [3.05, 3.55, .1], [2.86, 3.72, .08], [3.15, 3.75, .065], [2.72, 2.05, .07]]) { S.stand(x, z, R() * 6, .39 + R() * .03, WATER + .006); S.rough = .35; const c = tone(rgb('#4f9a4a'), R.r(.85, 1.15)), m = S.v([0, .004, 0], [0, 1, 0], tone(c, 1.15)), q = []; for (let j = 0; j <= 16; j++) { const a = .25 + (TAU - .5) * j / 16; q.push(S.v([r * cos(a), .008, r * sin(a)], unit([-cos(a) * .15, 1, -sin(a) * .15]), c)); } for (let j = 0; j < 16; j++) S.tri(m, q[j + 1], q[j]); if (r > .09) { S.kind = 1; for (const [n, h, l] of [[7, .25, .055], [6, .8, .045]]) for (let j = 0; j < n; j++) { const a = TAU * j / n + h, d = [cos(a), 0, sin(a)], up = unit([d[0], h, d[2]]), sd = [-d[2], 0, d[0]], p0 = [0, .012, 0], t = add(p0, up, l), nn = unit([-d[0] * h, 1, -d[2] * h]); const a0 = S.v(p0, nn, rgb('#d9608a')), a1 = S.v(add(add(p0, up, l * .55), sd, .014), nn, rgb('#f7a9c2')), a2 = S.v(t, nn, rgb('#ffe3ea')), a3 = S.v(add(add(p0, up, l * .55), sd, -.014), nn, rgb('#f7a9c2')); S.quad(a0, a1, a2, a3); } S.kind = 0; S.blob([0, .022, 0], .011, 1, () => 1, () => [rgb('#f6c637'), 1]); } }
  for (let c = 0; c < 5; c++) { const [x, z] = [[-.72, 3.1], [-.62, 3.45], [3.52, 2.5], [3.42, 2.2], [-.55, 2.6]][c]; for (let i = 0; i < 9; i++) { const px = x + R.r(-.13, .13), pz = z + R.r(-.13, .13), h = R.r(.28, .5), l = R.r(-.05, .05); S.stand(px, pz, R() * 6, .39 + R() * .04); S.kind = 1; S.wind = .7; S.rod([[0, 0, 0], [l * .4, h * .5, 0], [l, h, l * .5]], (u) => lerp(.007, .004, u), (u) => mixc(rgb('#4d7a3a'), rgb('#9ab558'), u), 4, false); if (i % 3 === 0) { S.kind = 0; S.rod([[l, h * .98, l * .5], [l * 1.1, h + .07, l * .55]], .014, rgb('#6e4526'), 7); } } }
  // small clouds
  for (const [x, y, z, k] of [[-2.9, 3.15, -2.9, 1], [2.3, 3.5, -3.4, .85], [3.9, 2.9, -1.2, .6]]) { S.stand(x, z, 0, .48 + .02 * k, y); S.kind = 3; S.rough = 1; for (const [a, b, c, r] of [[0, 0, 0, .34], [.36, -.05, .06, .25], [-.36, -.06, .02, .26], [.14, .12, -.1, .26], [-.15, .1, .1, .24], [.6, -.1, 0, .15], [-.6, -.1, .03, .16]]) S.blob([a * k, b * k, c * k], r * k, 3, lump(a * 9 + k, .07), (d) => [mixc(rgb('#c9d6ea'), rgb('#fbfbfa'), smooth(-.7, .3, d[1])), 1], [1, .8, .9]); }
  return S.geo();
}
/** The shape of a bone, on a sign. */
function bone(S, c, k, col) { S.box(c, [k * 1.5, k * .38, .02], col, .008); for (const s of [1, -1]) for (const t of [1, -1]) S.blob([c[0] + s * k * .78, c[1] + t * k * .2, c[2]], k * .29, 1, () => 1, () => [col, 1], [1, 1, .4]); }

const THING = {
  vdecl: 'attribute vec4 aC,aG,aX;varying vec4 vCo,vXx;varying vec3 vLo;flat varying int vKi;' + POP,
  vert: `vCo=aC;vXx=aX;vKi=int(aX.w*10.2+.5);vLo=position-aG.xyz;{float e=pop(aG.w,.03),e2=pop(aG.w+.004,.034);vec3 q=position-aG.xyz;transformed=aG.xyz+q*vec3(e2,e,e2);if(vKi==3)transformed+=vec3(sin(uTime*.07+aG.x)*.5,sin(uTime*.23+aG.z)*.04,0.);
    float w=aX.x*min(1.,max(q.y,0.)*1.2);transformed.xz+=w*vec2(sin(uTime*1.5+aG.x*2.+position.y*2.)+.35*sin(uTime*4.1+position.x*7.),cos(uTime*1.2+aG.z*2.)*.6+.3*sin(uTime*4.7+position.z*8.))*.022;}`,
  decl: 'varying vec4 vCo,vXx;varying vec3 vLo;flat varying int vKi;' + NOISE + LIN,
  surf: `{vec3 c=lin(vCo.rgb);if(vKi==2){float a=n21(vec2(vLo.y*9.,(vLo.x+vLo.z)*60.)),b=n21(vec2((vLo.x-vLo.z)*9.,vLo.y*90.));c*=.82+.2*a+.16*b;}
   if(vKi==5){float n=fb2(vLo.xz*16.+vLo.y*9.);c*=.72+.56*n;vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);c=mix(c,vec3(.10,.17,.045),smoothstep(.72,.95,wn.y+n*.3-.15)*.55*step(.1,vCo.a));}
   if(vKi==6){float b=n21(vec2(atan(vLo.x,vLo.z)*2.,vLo.y*26.));c=mix(vec3(.05,.045,.04),c,smoothstep(.2,.3,b));}
   if(vKi==1)c*=.9+.2*n21(vLo.xz*9.+vLo.y*5.);diffuseColor.rgb=c;if(vKi==1)gTrans=.9;}`,
  rough: 'roughnessFactor=vXx.y;', norm: 'if(vKi==1&&!gl_FrontFacing){normal=-normal;nonPerturbedNormal=-nonPerturbedNormal;}gAO=vCo.a*vCo.a;',
  emit: 'totalEmissiveRadiance=diffuseColor.rgb*(vXx.z*vXx.z*7.);if(vKi==3)totalEmissiveRadiance+=vec3(.20,.24,.30)*.8;', key: 'dogthing' };
