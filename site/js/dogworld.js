// The world full of dogs that one person asks for: a small park on a square of ground, and the dogs that live in it. It is shown growing as the model writes it.
// Dogs: modelled in models/dogs.mjs (one soft skin over 24 bones). Here they are made to move: feet are put where a walking, trotting or galloping dog puts them, and the legs are bent to reach.
import * as THREE from 'three'; import { MeshoptDecoder } from '../lib/meshopt_decoder.module.js'; import { wire, shadowMat, U, LITE } from './light.js'; import { bytes } from './assets.js'; import { sin, cos, PI, TAU, max, min, abs, hypot, sqrt, floor, exp, atan2, clamp, lerp, smooth, rng } from './util.js';

// ==== the coat ====
const COAT = {
  vdecl: 'attribute vec4 aC,aK;varying vec4 vCo;varying vec3 vR,vRn,vP0;flat varying int vKi;varying vec3 vFu;flat varying vec4 vNo,vNp;',
  vert: 'vR=position;vRn=normal;vCo=aC;vKi=int(aK.x*255./32.+.5);vFu=aK.yzw;{mat4 no=getBoneMatrix(48.);vNo=no[0];vNp=no[1];}',
  after: '{vec4 s=vec4(before,1.);vP0=(modelMatrix*((getBoneMatrix(skinIndex.x+24.)*skinWeight.x+getBoneMatrix(skinIndex.y+24.)*skinWeight.y+getBoneMatrix(skinIndex.z+24.)*skinWeight.z+getBoneMatrix(skinIndex.w+24.)*skinWeight.w)*s)).xyz;}',
  decl: `uniform mat4 uPVp;varying vec4 vCo;varying vec3 vR,vRn,vP0;flat varying int vKi;varying vec3 vFu;flat varying vec4 vNo,vNp;float hgt=0.,eyeL=0.,coatK=0.,clayK=0.;vec3 wetN;
   float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n31(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
   float spot(vec3 p){vec3 i=floor(p);float d=9.;for(int k=0;k<27;k++){vec3 o=vec3(k%3,(k/3)%3,k/9)-1.,c=i+o;vec3 q=c+.2+.6*vec3(h31(c),h31(c+7.7),h31(c+15.1));float r=.18+.3*h31(c+3.3);d=min(d,length(p-q)-r);}return d;}
   vec3 bumpN(vec3 p,vec3 n,float h){vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a);float dt=dot(a,r1);vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(dt)*n-g);}`,
  // vNo: painted up to this height, drawn up to this height, glow, wet. vNp: height of the water in the world
  surf: `{vec3 c=vCo.rgb;c=c*(c*(c*.305306+.682171)+.0125229);if(vR.y>vNo.y)discard;
   if(vKi==0){coatK=1.;vec3 f=normalize(vec3(0.,-.45,-1.)),p=vR-f*dot(vR,f)*.88;float a=n31(p*300.),b=n31(p*130.+5.),d=n31(vR*26.);hgt=(a*.6+b)*.0016*vFu.x;c*=1.+((a-.5)*.34+(b-.5)*.36)*(.35+vFu.x*.8)+(d-.5)*.14;
    if(vFu.y>.5){vec3 q=vR*17.;q+=(vec3(n31(vR*60.),n31(vR*60.+9.),n31(vR*60.+19.))-.5)*.35;float s=spot(q);c=mix(vec3(.012,.011,.012),c,smoothstep(-.03,.03,s));}
    c*=mix(1.,.55,vNo.w);}
   if(vKi==1){float s=sign(vR.x);vec3 n=normalize(vRn);float d=dot(n,normalize(vec3(s*.42,.06,.9)));c=mix(vec3(.010,.007,.006),vec3(.085,.032,.012),smoothstep(.62,.70,d)*(1.-smoothstep(.84,.88,d)));eyeL=1.;if(vNp.y+vNp.z>0.){eyeL=0.;c=vNp.yzw*mix(.16,1.,smoothstep(-.34,-.20,n.y));}}
   if(vKi==3)c*=.9;
   clayK=step(vNo.x,vR.y);c=mix(c,vKi==1?vec3(.2):vec3(.34,.35,.37),clayK);diffuseColor.rgb=c;}`,
  rough: 'roughnessFactor=vKi==0?mix(.78,.4,vNo.w*.8):vKi==1?mix(.75,.06,eyeL):vKi==2?.28:vKi==3?.32:vKi==4?.55:.3;roughnessFactor=mix(roughnessFactor,.55,clayK);', metal: 'metalnessFactor=vKi==5?.9*(1.-clayK):0.;',
  norm: 'if(vKi==0)normal=bumpN(-vViewPosition,normal,hgt);gAO=mix(1.,vCo.a*vCo.a,.9);',
  // soft light caught in the ends of the hair; a small light in each eye; the bright edge where it is being drawn
  emit: `{float fr=1.-abs(dot(normalize(vViewPosition),normal));totalEmissiveRadiance+=coatK*(diffuseColor.rgb*.5+.02)*fr*fr*fr*(.55+.45*inverseTransformDirection(normal,viewMatrix).y)*(1.-.7*clayK)*(1.-vNo.w);
   if(eyeL>.5){vec3 r=reflect(-normalize(vViewPosition),normal);totalEmissiveRadiance+=vec3(1.3)*smoothstep(.955,.975,dot(r,normalize(vec3(-.35,.62,.70))))*(1.-clayK);}
   float e=(1.-smoothstep(0.,.03,vNo.y-vR.y))*step(vNo.y,8.)+(1.-smoothstep(0.,.02,abs(vNo.x-vR.y)))*step(vNo.x,8.)*step(.001,vNo.x);totalEmissiveRadiance+=vec3(.25,.85,1.)*(e*2.5+.3*vNo.z);
   if(vW.y<vNp.x){float q=clamp((vNp.x-vW.y)*2.5,0.,1.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.35,1.,.8)*(.22+caust(vW.xz,uTime)*2.3)*q;}}`, key: 'dogcoat', nocut: 1 };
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
  constructor(K, id) { const d = this.d = K.head.dogs[id]; this.id = id; this.sk = new Bones; const m = this.mesh = new THREE.SkinnedMesh(K.geo(id), K.coat); m.skeleton = this.sk; m.bindMode = THREE.DetachedBindMode; m.frustumCulled = false; m.boundingSphere = new THREE.Sphere(new THREE.Vector3, 7); m.name = id; this.M = Array.from({ length: N }, () => [I3, [0, 0, 0]]); this.P = still(); this.note = { paint: 9, up: 9, glow: 0, wet: 0, water: -99 }; this.at = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, k: 1, sy: 1 }; this.fresh = true; this.lift = [0, 0, 0, 0]; this.floor = null;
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
    if (this.fresh) { o.copyWithin(N * 16, 0, N * 16); this.fresh = false; } const n = this.note; o.set([n.paint, n.up, n.glow, n.wet, n.water, ...(n.lid ?? [0, 0, 0])], N * 32); this.sk.boneTexture.needsUpdate = true;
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
/** Curled up and breathing slowly. T: seconds. */
function doze(T) { const p = still(), b = sin(T * 1.25), q = .5 + .5 * b; p.y = -.545 + .006 * q; p.z = 0; p.pitch = .02; p.roll = .12; p.flex = .10 + .012 * q; p.bend = .78; p.neck = .62; p.head = .32; p.neckY = .55; p.headY = .42; p.headR = .22; p.ears = -.1 + .05 * max(0, sin(T * .43)) ** 30; p.flap = .1; p.jaw = .0; p.tail = -.55; p.curl = -.05; p.wag = .42 + .05 * max(0, sin(T * .31 + 2)) ** 20 * sin(T * 9); for (const i of [0, 1]) Object.assign(p.feet[i], { z: .30, x: i ? .02 : .10, a: -.95, y: .03 }); for (const i of [2, 3]) Object.assign(p.feet[i], { z: i === 2 ? .20 : .12, x: .06, a: -.8, y: .03 }); return p; }
export const GROUND = (x, z) => groundHeight(x, z), POSE = { stand, sit, bow, doze, blend, still };

// ==== the park ====
// The next few functions are also what the screen shows while the world is being written (D.code), so they are laid out to be read.
const WATER = -0.13;
const LAKE = { x: 1.35, z: 3.75, rx: 2.4, rz: 2.35, deep: 0.93 };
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
const SPOT = { launcher: [-2.55, .12], house: [-3.48, -.72], tunnel: [-3.3, 2.45], poodle: [2.05, 2.2], bar: [.25, -.42] };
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
  { const [x, z] = SPOT.house; S.stand(x, z, 1.0, AT.thing[0] + .01); S.kind = 2; const w = rgb('#d9b27c'), t = rgb('#f1ead9'), roof = rgb('#b8402f'), dk = rgb('#2a1d16'); const W = .74, D = .86, H = .56; for (let i = 0; i < 5; i++) { const y = .05 + (i + .5) * H / 5; for (const s of [1, -1]) S.box([s * W / 2, y, 0], [.03, H / 5 - .006, D], tone(w, .94 + .1 * (i % 2)), .006); S.box([0, y, -D / 2], [W, H / 5 - .006, .03], tone(w, .97), .006); } for (const s of [1, -1]) { for (let i = 0; i < 5; i++) { const y = .05 + (i + .5) * H / 5; S.box([s * (W / 2 - .1), y, D / 2], [.2, H / 5 - .006, .03], tone(w, .94 + .1 * ((i + 1) % 2)), .006); } S.box([s * (W / 2), .05 + H / 2, D / 2 + .01], [.045, H + .02, .045], t, .01); } S.box([0, .035, 0], [W + .05, .05, D + .05], tone(w, .7), .01); S.box([0, H * .9 + .02, D / 2], [.36, .12, .03], w, .006);
    S.kind = 0; S.box([0, .05 + H / 2, -.02], [W - .06, H - .01, D - .12], dk, .01); const Y = .05 + H, pk = .31; for (const s of [1, -1]) { const a = atan2(pk, W / 2 + .06), l = hypot(pk, W / 2 + .06); for (let i = 0; i < 6; i++) S.box([s * (W / 2 + .06) * (1 - (i + .5) / 6), Y + pk * (i + .5) / 6 + .012, .01], [l / 6 + .018, .024, D + .16], tone(roof, .88 + .14 * (i % 2)), .008, [0, 0, -s * a - s * .05]); } const g = S.P.length / 3; for (const zz of [D / 2 + .012, -D / 2 - .012]) { const q = zz > 0 ? 1 : -1, a = S.v([-W / 2, Y, zz], [0, 0, q], w), b = S.v([W / 2, Y, zz], [0, 0, q], w), c = S.v([0, Y + pk * .86, zz], [0, 0, q], w); q > 0 ? S.tri(a, b, c) : S.tri(a, c, b); } S.box([0, Y + pk + .018, .01], [.05, .035, D + .18], tone(roof, .7), .012); bone(S, [0, Y + .10, D / 2 + .03], .075, t); }
  // the machine that throws the ball
  { const [x, z] = SPOT.launcher; S.stand(x, z, PI / 2, AT.thing[0] + .035); S.rough = .35; const b = rgb('#2f8f9a'), c = rgb('#f2efe6'), o = rgb('#f08a3c'), d = rgb('#33383d'); S.box([0, .13, -.02], [.21, .2, .27], b, .035); S.box([0, .245, -.02], [.17, .05, .22], c, .02); for (const [u, v] of [[-.09, .1], [.09, .1], [-.09, -.13], [.09, -.13]]) S.rod([[u, -.02, v], [u * .9, .06, v * .9]], .016, d, 7); S.rod([[0, .15, .06], [0, .235, .2]], (u) => .058, d, 14); S.rod([[0, .225, .185], [0, .248, .222]], .066, o, 14); S.rod([[0, .26, -.05], [0, .31, -.05], [0, .37, -.05]], (u) => lerp(.05, .105, u * u), o, 16, false); S.rod([[0, .37, -.05], [0, .362, -.05], [0, .30, -.05]], (u) => lerp(.098, .03, u), tone(o, .55), 16); S.glow = .7; S.blob([.06, .272, .07], .012, 1, () => 1, () => [rgb('#8dff9a'), 1]); S.glow = 0; }
  // a bar to jump, and a pair of poles
  { const [x, z] = SPOT.bar; S.stand(x, z, .05, AT.thing[0] + .05); S.rough = .4; const w = rgb('#f3f1ec'), r = rgb('#d8433a'); for (const s of [1, -1]) { S.rod([[0, 0, s * .34], [0, .42, s * .34]], .02, w, 8); S.blob([0, .435, s * .34], .03, 1, () => 1, () => [r, 1]); S.box([0, .012, s * .34], [.2, .024, .07], r, .01); S.rod([[0, .2, s * .34], [0, .2, s * .3]], .018, r, 8); } for (let i = 0; i < 7; i++) S.rod([[0, .215, -.32 + i * .64 / 7], [0, .215, -.32 + (i + 1) * .64 / 7]], .0135, i % 2 ? w : r, 8, i % 6 === 0); }
  // tunnel of cloth on hoops
  { const [x, z] = SPOT.tunnel; S.stand(x, z, 0, AT.thing[0] + .055); S.rough = .6; const L = 1.05, r = .30, A = 22, a = rgb('#2f6fc4'), b = rgb('#f2c230'), n = 21; for (const io of [1, -1]) { const B0 = S.P.length / 3; for (let i = 0; i <= n; i++) for (let j = 0; j <= A; j++) { const t = -.32 + (PI + .64) * j / A, q = r * (1 + .05 * abs(sin(PI * i / 3))) - (io < 0 ? .008 : 0), c = floor((i - .01) / 3) % 2 ? a : b; S.v([q * cos(t), .175 + q * sin(t), -L / 2 + L * i / n], [io * cos(t), io * sin(t), 0], io > 0 ? c : tone(c, .55), io > 0 ? 1 : .6); } for (let i = 0; i < n; i++) for (let j = 0; j < A; j++) { const e = B0 + i * (A + 1) + j; io > 0 ? S.quad(e, e + 1, e + A + 2, e + A + 1) : S.quad(e, e + A + 1, e + A + 2, e + 1); } } for (const e of [-L / 2, L / 2]) { const P = []; for (let j = 0; j <= 20; j++) { const t = -.34 + (PI + .68) * j / 20; P.push([r * cos(t), .175 + r * sin(t), e]); } S.rod(P, .016, rgb('#e9e6df'), 7); } }
  // landing stage
  { const x = 2.05, z0 = 1.32, w = rgb('#b08a5e'); for (let i = 0; i < 12; i++) { S.stand(x, z0 + i * .108, 0, AT.thing[0] + .03 + i * .0025, .0); S.kind = 2; S.box([R.r(-.008, .008), 0, 0], [.52, .028, .094], tone(w, R.r(.86, 1.12)), .008, [0, R.r(-.02, .02), 0]); } for (const s of [1, -1]) for (const z of [.12, .62, 1.14]) { S.stand(x + s * .25, z0 + z, 0, AT.thing[0] + .025, 0); S.kind = 2; S.rod([[0, -.8, 0], [0, z > 1 ? .16 : .045, 0]], .03, tone(w, .7), 9); } S.stand(x, z0 + .6, 0, AT.thing[0] + .027, -.03); S.kind = 2; for (const s of [1, -1]) S.box([s * .2, 0, 0], [.04, .035, 1.26], tone(w, .7), .008); }
  // bench, lamp, bowls
  { S.stand(.75, -2.75, .02, AT.thing[0] + .045); S.kind = 2; const w = rgb('#b9875a'), m = rgb('#3a4046'); for (let i = 0; i < 3; i++) S.box([0, .2, -.06 + i * .07], [.72, .022, .058], tone(w, 1 + .06 * (i % 2)), .008); for (let i = 0; i < 2; i++) S.box([0, .29 + i * .075, -.115 - i * .016], [.72, .056, .02], tone(w, 1.03), .008, [-.2, 0, 0]); S.kind = 0; S.rough = .4; for (const s of [1, -1]) { S.rod([[s * .29, 0, .09], [s * .29, .19, .07], [s * .29, .19, -.1], [s * .29, .40, -.15]], .014, m, 7); S.rod([[s * .29, 0, -.14], [s * .29, .19, -.09]], .014, m, 7); }
    for (const [x, z] of [[-4.02, .62], [-.05, -2.6]]) { S.stand(x, z, 0, AT.thing[0] + .05); S.rough = .4; S.rod([[0, 0, 0], [0, .03, 0]], .055, m, 12); S.rod([[0, 0, 0], [0, .86, 0]], (u) => lerp(.02, .015, u), m, 8); S.rod([[0, .86, 0], [0, .875, 0], [0, .99, 0]], (u) => lerp(.03, .055, u), m, 8); S.glow = .85; S.blob([0, .94, 0], .056, 2, () => 1, () => [rgb('#ffdfa0'), 1], [1, 1.1, 1]); S.glow = 0; S.rod([[0, .99, 0], [0, 1.0, 0], [0, 1.045, 0]], (u) => lerp(.075, .012, u), m, 10); }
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
  emit: 'totalEmissiveRadiance=diffuseColor.rgb*(vXx.z*vXx.z*7.);if(vKi==3)totalEmissiveRadiance+=vec3(.10,.13,.18)*.6;', key: 'dogthing', nocut: 1 };

// ---- the ground: first lines, then hills, earth, the hole for the lake, grass
const sg = Math.sign, edgeR = (a) => HALF / (abs(cos(a)) ** POW + abs(sin(a)) ** POW) ** (1 / POW), outward = (x, z) => unit([sg(x) * abs(x) ** (POW - 1), 0, sg(z) * abs(z) ** (POW - 1)]), onto = (u, v) => { const m = max(abs(u), abs(v)), r = m ? HALF / (abs(u / m) ** POW + abs(v / m) ** POW) ** (1 / POW) : 0; return [u * r, v * r]; };
const GRASS = `vec3 grassC(vec2 p){float a=fb2(p*.9+3.),b=n21(p*6.);vec3 c=mix(vec3(.050,.135,.022),vec3(.150,.270,.035),smoothstep(.25,.75,a));c=mix(c,vec3(.30,.36,.06),smoothstep(.62,.9,b)*.35);return c;}`;
const BUMP = 'vec3 bumpN(vec3 p,vec3 n,float h){vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a);float dt=dot(a,r1);vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(dt)*n-g);}';
function ground() {
  const n = 150, P = [], N = [], H = [], D = [], M = [], I = [], e = .01, hl = (x, z) => hillAt(x, z) * (1 - lakeAt(x, z)), bs = (x, z) => -LAKE.deep * lakeAt(x, z), put = (x, z, nx, ny, nz, side, along) => { const [pd, pa] = pathAt(x, z); P.push(x, 0, z); N.push(nx, ny, nz); H.push(hl(x, z), bs(x, z)); D.push((hl(x + e, z) - hl(x - e, z)) / 2 / e, (hl(x, z + e) - hl(x, z - e)) / 2 / e, (bs(x + e, z) - bs(x - e, z)) / 2 / e, (bs(x, z + e) - bs(x, z - e)) / 2 / e); M.push(min(pd, 1), pa, along, side); return P.length / 3 - 1; };
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) put(...onto(i / n * 2 - 1, j / n * 2 - 1), 0, 1, 0, 0, 0); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; I.push(a, a + n + 1, a + n + 2, a, a + n + 2, a + 1); }
  const E = 360, K = 9, b0 = P.length / 3; let L = 0, lx = 0, lz = 0; for (let i = 0; i <= E; i++) { const a = -TAU * i / E, r = edgeR(a), x = r * cos(a), z = r * sin(a), g = outward(x, z); if (i) L += hypot(x - lx, z - lz); lx = x; lz = z; for (let j = 0; j <= K; j++) put(x, z, g[0], 0, g[2], max(1e-4, j / K), L); } for (let i = 0; i < E; i++) for (let j = 0; j < K; j++) { const a = b0 + i * (K + 1) + j; I.push(a, a + 1, a + K + 2, a, a + K + 2, a + K + 1); }
  const g = new THREE.BufferGeometry(), F = THREE.Float32BufferAttribute; g.setAttribute('position', new F(P, 3)); g.setAttribute('normal', new F(N, 3)); g.setAttribute('aH', new F(H, 2)); g.setAttribute('aD', new F(D, 4)); g.setAttribute('aM', new F(M, 4)); g.setIndex(I); return g;
}
const span = ([a, b], s, o) => `((uK-${a.toFixed(3)})/${(b - a).toFixed(3)}*${s.toFixed(3)}+${o < 0 ? '(' + o.toFixed(3) + ')' : o.toFixed(3)})`, fx4 = (v) => `(${v.toFixed(4)})`;
const SOD = {
  vdecl: 'attribute vec2 aH;attribute vec4 aD,aM;uniform float uHill,uDig;varying vec4 vM;varying vec3 vL;varying float vTop;',
  vnorm: 'if(aM.w<=0.)objectNormal=normalize(vec3(-(aD.x*uHill+aD.z*uDig),1.,-(aD.y*uHill+aD.w*uDig)));',
  vert: `vTop=aH.x*uHill+aH.y*uDig;transformed.y=mix(vTop,${fx4(BASE)},aM.w);{float q=max(0.,aM.w-.86)/.14;transformed.xz*=1.-.022*q*q;}vM=aM;vL=transformed;`,
  decl: 'uniform float uK,uWl,uWet;uniform vec4 uDog[9];varying vec4 vM;varying vec3 vL;varying float vTop;float lineK=0.,edgeK=0.,hgt=0.;' + NOISE + GRASS + CAUST + BUMP + `float shoreA(vec2 p){vec2 q=(p-vec2(${fx4(LAKE.x)},${fx4(LAKE.z)}))/vec2(${fx4(LAKE.rx)},${fx4(LAKE.rz)});return smoothstep(1.16,.9,length(q)+.07*sin(p.x*2.1+p.y*1.3)*cos(p.y*1.9-p.x));}`,
  surf: `{float r0=length(vL.xz)/5.7,nz=fb2(vL.xz*2.3+17.),side=step(1e-5,vM.w);vec2 gp=(side>.5?vec2(vM.z,vL.y):vL.xz)*3.;vec2 ga=abs(fract(gp-.5)-.5)/max(fwidth(gp),vec2(1e-4));float ln=clamp(1.35-min(ga.x,ga.y),0.,1.);
   float soil=${span(AT.soil, 1.16, -.03)},lim=r0+nz*.14;
   if(lim>soil){float gf=uK/${fx4(AT.grid[1])}*1.15;float a=ln*smoothstep(gf,gf-.12,r0);if(a<.02||a<fract(ign(gl_FragCoord.xy)+uJit*7.)*.98)discard;lineK=(.75+2.*smoothstep(.1,0.,gf-r0)*step(gf,1.1))*(side>.5?.55:1.);diffuseColor.rgb=vec3(.01,.03,.04);}
   else{edgeK=smoothstep(.018,0.,soil-lim)*step(soil,1.12);float s1=n21(vL.xz*21.),s2=n21(vL.xz*57.+9.);vec3 c=vec3(.235,.135,.072)*(.72+.34*nz+.22*s1);c*=.88+.24*s2;hgt=(s1*.5+s2*.5)*.012;float wl=uWl,y=vL.y,gf=${span(AT.grass, 1.2, -.02)};
    if(side<.5){c=mix(c,vec3(.52,.40,.235)*(.84+.2*s2+.14*nz),shoreA(vL.xz)*smoothstep(.24,.06,y)*smoothstep(${fx4(AT.dig[0])},${fx4(AT.dig[1])},uK));
     float gm=smoothstep(0.,.07,gf-r0-nz*.16)*smoothstep(${fx4(WATER + .035)},${fx4(WATER + .10)},y+(s1-.5)*.05),pf=${span(AT.path, 1.05, 0)},pd=smoothstep(.235,.175,vM.x+(s1-.5)*.07+(nz-.5)*.06)*smoothstep(0.,.03,pf-vM.y);
     c=mix(c,grassC(vL.xz)*(.72+.38*s2),gm);hgt=mix(hgt,s2*.01,gm);c=mix(c,vec3(.42,.315,.20)*(.8+.3*s1+.12*s2),pd*smoothstep(${fx4(WATER + .02)},${fx4(WATER + .06)},y));
     if(y<wl+.03){float d=wl-y;c*=mix(1.,.62,smoothstep(-.03,.0,d));if(d>0.){float q=caust(vL.xz,uTime);c=mix(c,vec3(.20,.20,.13)*(.7+.5*s1),smoothstep(.1,.7,d)*.6);c*=.78+q*1.5*smoothstep(0.,.12,d)*smoothstep(1.3,.3,d);}}
     for(int i=0;i<9;i++){vec2 q=vL.xz-uDog[i].xy;float z=uDog[i].z;if(z>0.)c*=1.-.5*uDog[i].w*exp(-dot(q,q)/(z*z));}
    }else{float d=vTop-y,wv=(n21(vec2(vM.z*1.7,2.))-.5)*.14+(n21(vec2(vM.z*6.,4.))-.5)*.05,a=fb2(vec2(vM.z*5.,y*13.)),b=fb2(vec2(vM.z*11.,y*17.)+7.);
     c=mix(vec3(.105,.058,.032),vec3(.235,.135,.072),smoothstep(.10,.20,d+wv));c=mix(c,vec3(.38,.245,.125),smoothstep(-.50,-.56,y+wv*1.5));c=mix(c,vec3(.20,.195,.19),smoothstep(-.88,-.92,y+wv*1.2));c*=.78+.3*a+.16*b;float pb=n21(vec2(vM.z*13.,y*17.)+31.);c=mix(c,vec3(.34,.32,.29)*(.7+.5*b),smoothstep(.80,.86,pb)*step(y,-.18));hgt=smoothstep(.74,.9,pb)*.006+b*.004;
     float gm=smoothstep(0.,.07,gf-r0-nz*.16)*step(${fx4(WATER + .06)},vTop);c=mix(c,grassC(vL.xz)*(.55+.5*b),gm*smoothstep(.075,.045,d+(n21(vec2(vM.z*34.,1.))-.5)*.06));}
    diffuseColor.rgb=c;}}`,
  rough: 'roughnessFactor=mix(.93,.45,smoothstep(uWl+.03,uWl,vL.y)*step(vM.w,0.)*uWet);', norm: 'if(lineK<=0.)normal=bumpN(-vViewPosition,normal,hgt);',
  emit: 'totalEmissiveRadiance=vec3(.10,.62,.95)*lineK*.8+vec3(.12,.7,1.)*edgeK*(.35+.65*step(vM.w,0.));', key: 'dogsod', nocut: 1 };

// ---- grass and flowers
const TWO = 'if(!gl_FrontFacing){normal=-normal;nonPerturbedNormal=-nonPerturbedNormal;}';
const patch = (x, z) => .5 + .5 * sin(x * 1.9 + 1.3) * sin(z * 2.3 + .4);
function grassAt(x, z, edge = .045) { const y = groundHeight(x, z); return rim(x, z) < .985 && y > WATER + .05 + edge * .4 && pathAt(x, z)[0] > .2 + edge && hypot(x - SPOT.house[0], z - SPOT.house[1]) > .5 && hypot(x - SPOT.launcher[0], z - SPOT.launcher[1]) > .15; }
const inst = (g, o) => { for (const k in o) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(o[k]), 4)); g.instanceCount = o.aO.length / 4; return g; };
function meadow(count) {
  const g = new THREE.InstancedBufferGeometry(), P = [], I = []; for (let b = 0; b < 6; b++) { const a = b * 2.4, q = P.length / 4, r = b ? .028 : 0, h = [1, .8, .9, .65, .75, .6][b]; P.push(a, r, -1, 0, a, r, 1, 0, a, r, -.72, .5 * h, a, r, .72, .5 * h, a, r, 0, h); I.push(q, q + 1, q + 3, q, q + 3, q + 2, q + 2, q + 3, q + 4); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(P.length / 4 * 3), 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(P.length / 4 * 3).map((_, i) => +(i % 3 === 1)), 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(P, 4)); g.setIndex(I); const R = rng(5), aO = [], aV = []; let n = 0;
  for (let t = 0; n < count && t < count * 6; t++) { const x = R.r(-HALF, HALF), z = R.r(-HALF, HALF); if (!grassAt(x, z, R.r(.02, .07))) continue; aO.push(x, groundHeight(x, z) - .004, z, R() * TAU); aV.push(R.r(.75, 1.15) * (.75 + .6 * patch(x, z)), R(), AT.grass[0] + .012 + .1 * hypot(x, z) / 5.7 + R() * .02, R.r(.2, 1)); n++; } return inst(g, { aO, aV });
}
const BLADE = {
  vdecl: 'attribute vec4 aB,aO,aV;varying vec3 vBl;varying vec2 vG;uniform vec4 uDog[9];' + POP, vnorm: 'objectNormal=normalize(vec3(.25*cos(aB.x+aO.w),1.,.25*sin(aB.x+aO.w)));',
  vert: `{float e=pop(aV.z,.03),h=.078*aV.x*e,a=aB.x+aO.w,y=aB.w;vec2 o=vec2(cos(a),sin(a)),s=vec2(-o.y,o.x);float sw=sin(uTime*1.6+aO.x*1.7+aO.z*1.1)+.4*sin(uTime*3.7+aO.x*5.);vec3 q=vec3(0.);q.xz=o*(aB.y+y*y*(.35+.3*aV.w)*h)+s*aB.z*.0062*aV.x*(1.-y*.3)*step(.01,e);q.y=y*h;q.xz+=vec2(.8,.35)*sw*y*y*h*.22;
    for(int i=0;i<9;i++){vec2 d=aO.xz-uDog[i].xy;float z=uDog[i].z*.8+1e-3,k=uDog[i].w*exp(-dot(d,d)/(z*z));q.y*=1.-.45*k;q.xz+=d*k*.10;}
    transformed=aO.xyz+q;vBl=vec3(y,aV.y,aV.w);vG=aO.xz;}`,
  decl: 'varying vec3 vBl;varying vec2 vG;' + NOISE + GRASS, surf: 'diffuseColor.rgb=grassC(vG)*mix(.55,1.5,vBl.x)*(.85+.3*vBl.y);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.35,1.1,.6),vBl.x*vBl.z*.5);gTrans=.8;', rough: 'roughnessFactor=.75;', norm: TWO + 'gAO=mix(.55,1.,vBl.x);', key: 'dogblade', nocut: 1 };
function blossoms(count) {
  const S = new Shape, g = new THREE.InstancedBufferGeometry(), w = [255, 255, 255]; S.rod([[0, 0, 0], [.004, .05, 0], [0, .1, 0]], .0045, [96, 150, 62], 4, false); for (let j = 0; j < 7; j++) { const a = TAU * j / 7, d = [cos(a), 0, sin(a)], t = [-d[2], 0, d[0]], n = unit([-d[0] * .3, 1, -d[2] * .3]), q = (u, v, y) => S.v(add(add(add([0, .1, 0], d, u), t, v), [0, y, 0]), n, w); S.quad(q(.006, 0, 0), q(.024, -.011, .007), q(.036, 0, .009), q(.024, .011, .007)); } S.blob([0, .104, 0], .010, 1, () => 1, () => [[246, 196, 52], 1], [1, .6, 1]);
  const q = S.geo(); for (const k of ['position', 'normal', 'aC']) g.setAttribute(k, q.attributes[k]); g.setIndex(q.index); const R = rng(8), aO = [], aV = [], pal = ['#ffffff', '#ffffff', '#f7d13e', '#e8503a', '#7a6ae0', '#f08ab8', '#4f8fe8'], spots = Array.from({ length: 26 }, () => [R.r(-4.2, 4.2), R.r(-4.2, 4.2), R.i(pal.length)]); let n = 0;
  for (let t = 0; n < count && t < count * 9; t++) { const [cx, cz, p] = spots[R.i(spots.length)], a = R() * TAU, d = sqrt(R()) * .5, x = cx + d * cos(a), z = cz + d * sin(a); if (!grassAt(x, z, .09)) continue; const c = rgb(pal[p]).map(v => (v / 255) ** 2.2); aO.push(x, groundHeight(x, z), z, R() * TAU); aV.push(c[0], c[1], c[2], lerp(AT.flower[0], AT.flower[1] - .03, R())); n++; } return inst(g, { aO, aV });
}
const BLOOM = {
  vdecl: 'attribute vec4 aC,aO,aV;varying vec3 vCo;' + POP + LIN, vert: '{float e=pop(aV.w,.03),s=sin(aO.w),c=cos(aO.w);vec3 q=position*(.85+.5*fract(aO.w*7.3))*e;q.xz=mat2(c,-s,s,c)*q.xz;float sw=sin(uTime*1.6+aO.x*1.7+aO.z*1.1);q.xz+=vec2(.8,.35)*sw*q.y*q.y*1.4;transformed=aO.xyz+q;vCo=aC.g>.99?aV.rgb:lin(aC.rgb);}',
  decl: 'varying vec3 vCo;', surf: 'diffuseColor.rgb=vCo*.92;gTrans=.6;', rough: 'roughnessFactor=.6;', norm: TWO, key: 'dogbloom', nocut: 1 };

// ---- the lake: laid over the finished solid picture, so that what is on its bed shows through
function lake(g, K) {
  const P = [], N = [], I = [], n = 84, id = new Map, top = (i, j) => { const k = i * 999 + j; if (!id.has(k)) { const [x, z] = onto(i / n * 2 - 1, j / n * 2 - 1); P.push(x, WATER, z); N.push(0, 1, 0); id.set(k, P.length / 3 - 1); } return id.get(k); }, low = (i, j) => groundHeight(...onto(i / n * 2 - 1, j / n * 2 - 1)) < WATER + .02;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (low(i, j) || low(i + 1, j) || low(i, j + 1) || low(i + 1, j + 1)) I.push(top(i, j), top(i, j + 1), top(i + 1, j + 1), top(i, j), top(i + 1, j + 1), top(i + 1, j));
  const E = 720; let pr = null; for (let i = 0; i <= E; i++) { const a = -TAU * i / E, r = edgeR(a), x = r * cos(a), z = r * sin(a), y = groundHeight(x, z), q = outward(x, z); if (y < WATER) { const b = P.length / 3; P.push(x, WATER, z, x, y, z); N.push(...q, ...q); if (pr !== null) I.push(pr, pr + 1, b + 1, pr, b + 1, b); pr = b; } else pr = null; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); geo.setIndex(I); const C = g.C;
  const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, depthTest: false, depthWrite: false, uniforms: { dT: C.dT, cT: C.cT, PVi: C.PVi, P: C.P, V: C.V, px: C.px, uTime: U.uTime, uCamW: U.uCamW, uSunW: U.uSunW, uSunCol: U.uSunCol, uEnvK: U.uEnvK, ...K },
    vertexShader: 'out vec3 vW,vL,vN;uniform float uWl;void main(){vec3 p=position;p.y=min(p.y,uWl);vL=p;vN=mat3(modelMatrix)*normal;vW=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
    fragmentShader: `precision highp float;layout(location=0) out vec4 o;in vec3 vW,vL,vN;uniform highp sampler2D dT;uniform sampler2D cT;uniform mat4 PVi,P,V;uniform vec2 px;uniform vec3 uCamW,uSunW,uSunCol;uniform float uTime,uWl,uEnvK;uniform vec4 uRing[12];${NOISE}
     vec3 at(vec2 u,float d){vec4 p=PVi*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}
     vec2 slope(vec2 p){vec2 s=vec2(0.);float t=uTime;s+=vec2(1.,.35)*cos(p.x*9.+p.y*3.2+t*1.3)*.020;s+=vec2(-.4,1.)*cos(-p.x*4.1+p.y*11.+t*1.7)*.016;s+=vec2(.8,-.7)*cos(p.x*17.-p.y*14.+t*2.6)*.010;s+=(vec2(n21(p*9.+t*.35),n21(p*9.+31.-t*.3))-.5)*.05;
      for(int i=0;i<12;i++){vec4 r=uRing[i];if(r.w<=0.)continue;vec2 d=p-r.xy;float l=length(d)+1e-4,f=l-r.z*.42,e=exp(-f*f*90.)*exp(-r.z*1.5)*r.w;s+=d/l*cos(f*46.)*e*.42;}return s;}
     vec3 room(vec3 r){float t=9./max(r.y,.02);vec2 q=r.xz*t-vec2(0.,1.);float a=smoothstep(7.5,4.,abs(q.x))*smoothstep(4.5,1.5,abs(q.y));return vec3(.10,.15,.22)*smoothstep(-.1,1.,r.y)+vec3(1.25,1.3,1.35)*a*.55+vec3(.3,.4,.5)*pow(1.-abs(r.y),4.)*.35;}
     void main(){vec2 u=gl_FragCoord.xy*px;float d=texture(dT,u).r;if(gl_FragCoord.z>d)discard;vec3 v=normalize(vW-uCamW);if(dot(v,vN)>0.)discard;bool top=vN.y>.5;vec3 n=vN;vec3 s0=at(u,d);float h0=vL.y+s0.y-vW.y;
      if(top){vec2 s=slope(vL.xz);n=normalize(vec3(-s.x,1.,-s.y));vec2 du=s*clamp(length(s0-vW),0.,.6)*.55/max(length(vW-uCamW)*.35,.3),u2=clamp(u+du*vec2(1.,-1.),.001,.999);float d2=texture(dT,u2).r;if(d2>gl_FragCoord.z){u=u2;d=d2;}}
      vec3 s=at(u,d);float L=min(length(s-vW),9.);if(v.y>.001)L=min(L,max(0.,(uWl-vL.y)/v.y));vec3 c=texture(cT,u).rgb;
      float sun=max(uSunW.y,0.)*dot(uSunCol,vec3(.33));vec3 T=exp(-L*vec3(.42,.15,.12));c=c*T+vec3(.010,.085,.105)*(.35*sun+.55*uEnvK)*(1.-exp(-L*vec3(.40,.52,.60)))*1.6;
      float cs=max(dot(-v,n),0.),F=.02+.98*pow(1.-cs,5.);vec3 r=reflect(v,n);r.y=abs(r.y);
      if(top){vec3 R=room(r);float st=.07;vec3 q=vW;for(int i=0;i<18;i++){q+=r*st;st*=1.16;vec4 k=P*V*vec4(q,1.);vec2 w=k.xy/k.w*.5+.5;if(w.x<0.||w.y<0.||w.x>1.||w.y>1.)break;float dd=texture(dT,w).r;if(dd>=1.)continue;float zs=-(V*vec4(at(w,dd),1.)).z;if(zs<k.w-.01&&zs>k.w-.35){vec2 b=smoothstep(.5,.42,abs(w-.5));R=mix(R,texture(cT,w).rgb,b.x*b.y);break;}}
       c=mix(c,R,clamp(F*1.5,0.,1.));c+=uSunCol*pow(max(dot(reflect(-uSunW,n),-v),0.),420.)*1.6;
       float dv=uWl-h0,fm=n21(vL.xz*14.+uTime*.3),fo=smoothstep(.045,.0,dv+(fm-.5)*.03)+.5*smoothstep(.012,.0,abs(dv-.075-.012*sin(uTime*1.1+vL.x*3.))+(fm-.35)*.02);c=mix(c,vec3(.75,.84,.86)*(.3*sun+.35*uEnvK),clamp(fo,0.,1.)*.75);}
      else{c=mix(c,room(r)*.8,clamp(F*.8+.015,0.,1.));c+=vec3(.55,.85,.95)*smoothstep(.016,.004,uWl-vL.y)*(.16*sun+.15*uEnvK);}
      o=vec4(c,1.);}` });
  const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.name = 'lake'; return m;
}

// ---- butterflies and birds, which fly by themselves in the shader
function flyers(moth, n) {
  const S = new Shape, g = new THREE.InstancedBufferGeometry(), W = [255, 255, 255], UP = [0, 1, 0], R = rng(moth ? 21 : 4), aO = [], aV = [];
  if (moth) { for (const s of [1, -1]) { const V = [[0, 0, .012], [s * .030, 0, .034], [s * .040, 0, .016], [s * .022, 0, -.002], [s * .030, 0, -.022], [s * .012, 0, -.030], [0, 0, -.012]].map((p, i) => { S.wind = .01 + abs(p[0]) * 20; return S.v(p, UP, i === 1 || i === 2 || i === 4 ? [150, 150, 150] : W); }); for (let i = 1; i < 6; i++) s > 0 ? S.tri(V[0], V[i], V[i + 1]) : S.tri(V[0], V[i + 1], V[i]); } S.wind = 0; S.rod([[0, 0, -.02], [0, .002, 0], [0, 0, .02]], .003, [40, 34, 38], 5); }
  else { const b = [92, 138, 190], k = [58, 88, 138]; S.blob([0, 0, 0], .05, 2, () => 1, (d) => [d[1] < -.1 ? [250, 246, 240] : b, 1], [.72, .66, 1.7]); S.blob([0, .018, .085], .034, 2, () => 1, () => [b, 1]); S.rod([[0, .014, .11], [0, .01, .142]], (u) => lerp(.011, .002, u), [240, 170, 60], 6); const q = [[-.014, .004, -.07], [.014, .004, -.07], [.034, 0, -.165], [0, 0, -.145], [-.034, 0, -.165]].map(p => S.v(p, UP, k)); S.tri(q[0], q[1], q[3]); S.tri(q[1], q[2], q[3]); S.tri(q[0], q[3], q[4]); for (const s of [1, -1]) { const V = []; for (const [x, f, e] of [[.03, .045, -.05], [.11, .05, -.045], [.19, .025, -.05], [.25, -.03, -.045]]) { S.wind = x * 3.9; V.push(S.v([s * x, .012, f], UP, b), S.v([s * x, .008, e], UP, k)); } for (let i = 0; i < 3; i++) { const [a, c, d, e] = [V[i * 2], V[i * 2 + 1], V[i * 2 + 2], V[i * 2 + 3]]; s > 0 ? S.quad(a, d, e, c) : S.quad(a, c, e, d); } } }
  const q = S.geo(); for (const k of ['position', 'normal', 'aC', 'aX']) g.setAttribute(k, q.attributes[k]); g.setIndex(q.index); const pal = ['#ff9a3c', '#5aa8ff', '#ffe066', '#ff8ac0', '#ffffff', '#b58cff'];
  for (let i = 0; i < n; i++) if (moth) { let x, z; do { x = R.r(-3.9, 3.9); z = R.r(-3, 4); } while (!grassAt(x, z, .1)); aO.push(x, groundHeight(x, z) + R.r(.2, .42), z, R.r(.35, .8)); aV.push(...rgb(pal[i % 6]).map(v => (v / 255) ** 2.2), R() * 9); } else { aO.push(.2, 2.75 + i * .17, -.9, 2.9 + i * .22); aV.push(1, 1, 1, i * .42 + R() * .2); } return inst(g, { aO, aV });
}
const WING = (moth) => ({
  vdecl: 'attribute vec4 aC,aX,aO,aV;varying vec3 vCo;uniform mat4 uPVp;varying vec2 vMo;' + POP + LIN + `
   vec3 way(float t){${moth ? 'return aO.xyz+vec3(sin(t*.9+aV.w)*aO.w+.16*sin(t*2.7+aV.w*3.),.07*sin(t*2.1+aV.w)+.05*sin(t*5.3),cos(t*.7+aV.w*2.)*aO.w+.14*cos(t*2.3+aV.w));' : 'float a=t*.34+aV.w;return aO.xyz+vec3(cos(a)*aO.w,.14*sin(a*3.+aV.w),sin(a)*aO.w*.82);'}}
   vec3 fly(float t){vec3 p=position${moth ? '*.68' : '*.78'};float f=${moth ? 'sin(t*21.+aV.w*7.)*1.05+.25' : '(sin(t*12.+aV.w*5.)*.55)*smoothstep(-.25,.45,sin(t*.8+aV.w*3.))+.16'},s=sign(p.x),l=abs(p.x);if(aX.x>0.){${moth ? 'p.x=s*l*cos(f);p.y+=l*sin(f);' : 'float b=f*min(1.,l*9.);p.x=s*l*cos(b*.8);p.y+=l*sin(b)*(.6+l*2.2);'}}
    vec3 a=way(t),b=way(t+.05),d=b-a;${moth ? 'd.y*=.3;' : ''}d=normalize(d+vec3(1e-5));vec3 r=normalize(cross(vec3(0.,1.,0.),d)),u=cross(d,r);${moth ? '' : 'u=normalize(u+r*.4);r=normalize(cross(u,d));'}return a+(r*p.x+u*p.y+d*p.z)*pop(${fx4(AT.fly)}+.04*fract(aV.w*3.7),.03);}`,
  vert: 'transformed=fly(uTime);{vec4 a=uPVp*modelMatrix*vec4(fly(uTime-.0167),1.),b=uPVp*modelMatrix*vec4(transformed,1.);vMo=a.xy/a.w*.5-b.xy/b.w*.5;}vCo=lin(aC.rgb)*aV.rgb;',
  decl: 'varying vec3 vCo;varying vec2 vMo;', surf: 'diffuseColor.rgb=vCo;' + (moth ? 'gTrans=.8;' : ''), rough: 'roughnessFactor=.7;', norm: TWO, emit: moth ? 'totalEmissiveRadiance+=vCo*.12;' : '', key: 'dogfly' + +moth, nocut: 1 });

// ==== where the dogs go ====
/** A way round the park. W: [x, z, speed, { hold: seconds, pose, jump }]. tall: height of the dog, which says how long its strides are. Everything is worked out beforehand, so that any moment can be asked for. */
class Route {
  constructor(W, tall, { open = false, period, fit } = {}) {
    const n = 24, P = this.P = line(W, !open, n), N = P.length, q = (i) => W[floor(i / n) % W.length], spd = P.map((_, i) => { const a = q(i)[2], b = (open && i >= N - 1 ? q(i) : W[(floor(i / n) + 1) % W.length] ?? q(i))[2], t = i % n / n; return max(.12, sqrt(lerp(a * a, b * b, t))); }); this.tall = tall; this.open = open; this.v = spd;
    const wr = (a) => a - TAU * Math.round(a / TAU), yaw = P.map((_, i) => { const a = P[i ? i - 1 : open ? 0 : N - 2], b = P[i < N - 1 ? i + 1 : open ? N - 1 : 1]; return atan2(b[0] - a[0], b[1] - a[1]); }); for (let i = 1; i < N; i++) yaw[i] = yaw[i - 1] + wr(yaw[i] - yaw[i - 1]); this.yaw = yaw; this.bend = P.map((p, i) => { const a = max(0, i - 2), b = min(N - 1, i + 2); return (yaw[b] - yaw[a]) / max(.02, P[b][2] - P[a][2]); });
    const T = [0], Q = [0], K = this.K = []; let t = 0, f = 0; this.holds = []; const hold = (i) => { const o = i % n === 0 ? q(i)[3] : null; if (o?.hold && (i < N - 1 || open)) { K.push([t, i]); this.holds.push({ a: t, b: t + o.hold, pose: o.pose ?? 'stand' }); t += o.hold; } }; for (let i = 0; i < N; i++) { K.push([t, i]); Q[i] = f; hold(i); if (this.holds.at(-1)?.b === t) K.push([t, i]); if (i < N - 1) { const d = P[i + 1][2] - P[i][2], v = (spd[i] + spd[i + 1]) / 2; t += d / v; f += d / (Route.stride(v / tall) * tall); } }
    // strides are stretched a little so that the round ends where it began, and so that a leap comes at the right moment of a stride
    const J = W.findIndex(w => w[3]?.jump); this.J = null; if (J >= 0) { const i0 = J * n - 9, i1 = J * n + 9, a = Q[i0], b = Q[i1], up = max(1, Math.round(a - .34)) + .34, rest = max(1, Math.round(f - b + .46)) - .46; for (let i = 0; i < N; i++) Q[i] = i <= i0 ? Q[i] * up / a : i < i1 ? up + .12 * (P[i][2] - P[i0][2]) / (P[i1][2] - P[i0][2]) : up + .12 + (Q[i] - b) * rest / (f - b); this.J = [i0, i1]; } else if (!open) { const m = max(1, Math.round(f)) / f; for (let i = 0; i < N; i++) Q[i] *= m; } if (fit) { const q = fit / t; K.forEach(k => k[0] *= q); for (let i = 0; i < N; i++) spd[i] /= q; t = fit; } this.Q = Q; this.T = t; if (period && period > t) { this.pad = period - t; this.T = period; } else this.pad = 0;
  }
  static stride(u) { return u < 2 ? GAITS.walk.S : u < 4.1 ? lerp(GAITS.walk.S, GAITS.trot.S, smooth(1.7, 2.6, u)) : lerp(GAITS.trot.S, GAITS.gallop.S, smooth(3.6, 5, u)); }
  at(t) { const K = this.K; t = this.open ? clamp(t, 0, this.T) : t - this.T * floor(t / this.T); const tt = this.pad ? max(0, t - this.pad) : t; let a = 0, b = K.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (K[m][0] <= tt) a = m; else b = m; } const dt = K[b][0] - K[a][0], s = dt > 1e-6 ? clamp((tt - K[a][0]) / dt) : 0, i = K[a][1], j = K[b][1], L = (A, k) => k === undefined ? lerp(A[i], A[j], s) : lerp(A[i][k], A[j][k], s), h = this.holds.find(h => tt >= h.a && tt <= h.b) ?? (this.pad && t < this.pad + .0 ? { a: -1, b: this.pad, pose: 'stand' } : null), o = { t, x: L(this.P, 0), z: L(this.P, 1), yaw: L(this.yaw), f: L(this.Q), bend: L(this.bend), v: i === j ? 0 : L(this.v), leap: 0, hold: h ? { pose: h.pose, k: min(smooth(0, .3, tt - h.a), smooth(0, .22, h.b - tt)) } : null }; if (this.J) { const e = lerp(i, j, s), [p, q] = this.J; if (e > p && e < q) o.leap = (this.P[i][2] + (this.P[j][2] - this.P[i][2]) * s - this.P[p][2]) / (this.P[q][2] - this.P[p][2]); } return o; }
  /** The moment at which point number w is reached. */
  when(w) { return this.K.find(k => k[1] === w * 24)[0] + this.pad; }
}
const WAYS = {
  collie: [[-1.98, .14, 0, { hold: .9 }], [-2.1, -.2, .8], [-1.84, -.5, .9], [-1.42, -.5, 0, { hold: 1.25, pose: 'bow' }], [-.5, -.45, 2.3], [.25, -.42, 2.6, { jump: 1 }], [1.6, -.5, 2.9], [2.62, -.66, 2.1], [3.12, -.36, 1.2], [2.85, .08, 1.25], [1.8, .3, 1.5], [.4, .32, 1.55], [-.9, .26, 1.4]],
  dalmatian: [[-1.45, -1.08, 0, { hold: .5 }], [-.4, -1.1, 2.3], [.9, -1.08, 2.9], [2.1, -1.08, 2.6], [2.72, -1.45, 1.9], [2.2, -1.9, 1.8], [.9, -2.0, 1.8], [-.6, -1.85, 1.7], [-1.75, -1.5, 1.2]],
  dachshund: [[-3.3, 1.6, 1.7], [-3.3, 2.45, 1.8], [-3.3, 3.2, 1.7], [-2.95, 3.62, 1.5], [-2.4, 3.35, 1.7], [-2.18, 2.5, 1.9], [-2.38, 1.65, 1.7], [-2.9, 1.2, 1.5]],
  // the corgi herds the dachshunds: the same round and the same time, but beside the tunnel, which is too low for its ears
  corgi: [[-2.80, 1.7, 1.75], [-2.78, 2.45, 1.8], [-2.86, 3.15, 1.7], [-2.72, 3.66, 1.5], [-2.3, 3.4, 1.7], [-2.14, 2.5, 1.9], [-2.3, 1.65, 1.7], [-2.64, 1.28, 1.5]],
  golden: [[-1.25, 1.9, 1], [-1.12, 2.55, .72], [-.35, 3.2, .62], [.9, 3.5, .6], [2.1, 3.42, .6], [3.1, 2.85, .65], [3.72, 2.05, .9], [3.82, 1.3, 1.6], [2.9, .92, 2.4], [1.5, 1.0, 2.6], [.2, 1.1, 2.4], [-.8, 1.3, 1.5]],
  // the mistake and its mending: in from the left, a stroll along the bottom, and out again on the right
  stroll: [[-.3, 1.02, .9], [-1.05, 1.45, .85], [-1.3, 2.2, .75], [-1.0, 3.05, .62], [-.2, 3.62, .5], [.7, 3.86, .44], [1.7, 3.88, .42], [2.65, 3.72, .42], [3.0, 3.32, .4], [2.5, 3.0, .4], [1.4, 3.0, .42], [.5, 3.12, .42], [.25, 3.5, .4], [.8, 3.84, .42], [1.7, 3.86, .44], [2.6, 3.55, .6], [3.25, 2.8, .66], [3.72, 2.05, .85], [3.82, 1.3, 1.4], [2.9, .92, 2.0], [1.5, 1.0, 2.2]],
};
const HOPS = [[.52, .95], [.24, .34], [.13, .12], [.07, .035]];

// ==== the whole ====
/** The source that the screen shows being written. All of it is used above, word for word. */
function source() { const num = (v) => JSON.stringify(v).replace(/"/g, ''), T = [`const WATER = ${WATER};`, `const LAKE = { x: ${LAKE.x}, z: ${LAKE.z}, rx: ${LAKE.rx}, rz: ${LAKE.rz}, deep: ${LAKE.deep} };`, 'const HILLS = [', ...HILLS.map(h => '  ' + num(h).replace(/,/g, ', ') + ','), '];', '']; for (const f of [wave, lakeAt, hillAt, groundHeight, dogHeight, ballAt, step]) T.push(...f.toString().split('\n'), ''); return T.slice(0, -1); }

export async function dogworld(W) {
  const g = W.g, K = await kennel(), group = new THREE.Group(), off = []; group.name = 'dogworld'; const v = (x) => ({ value: x }), uK = v(1), uHill = v(1), uDig = v(1), uWl = v(WATER), uWet = v(1), uDog = v(Array.from({ length: 9 }, () => new THREE.Vector4)), uRing = v(Array.from({ length: 12 }, () => new THREE.Vector4)), uni = { uK, uHill, uDig, uWl, uWet, uDog };
  const std = (part, o = {}) => wire(new THREE.MeshStandardMaterial({ roughness: .9, ...o }), part, uni), mesh = (geo, mat, name, sh, far = 1) => { const m = new THREE.Mesh(geo, mat); m.name = name; m.frustumCulled = false; group.add(m); if (sh) { g.cast(m, sh, far); off.push(() => { const i = g.casters.indexOf(m); if (i >= 0) g.casters.splice(i, 1); sh.dispose?.(); }); } off.push(() => { geo.dispose(); mat.dispose(); }); return m; }, dbl = { side: THREE.DoubleSide };
  mesh(ground(), std(SOD), 'ground', shadowMat({ vdecl: SOD.vdecl.replace(/varying[^;]*;/g, ''), vert: SOD.vert.replace('vTop=', 'float vTop=').replace('vM=aM;vL=transformed;', '') + 'vQ=vec2(length(position.xz)/5.7,0.);', fdecl: 'uniform float uK;', frag: `if(vQ.x>${span(AT.soil, 1.16, -.1)})discard;` }, uni));
  mesh(furnish(), std(THING, dbl), 'things', shadowMat({ vdecl: THING.vdecl.replace(/(flat )?varying[^;]*;/g, ''), vert: THING.vert.replace('vCo=aC;vXx=aX;vKi=int(aX.w*10.2+.5);vLo=position-aG.xyz;', 'int vKi=int(aX.w*10.2+.5);') }, uni), 1);
  const grass = mesh(meadow(LITE ? 2600 : 5000), std(BLADE, dbl), 'grass'), bloom = mesh(blossoms(330), std(BLOOM, dbl), 'flowers'), moths = mesh(flyers(true, 11), std(WING(true), dbl), 'butterflies'), birds = mesh(flyers(false, 5), std(WING(false), dbl), 'birds');
  // the lake belongs to the pictures laid over the solid one; it follows the park about by itself
  const water = lake(g, { uWl, uRing }); g.fx.add(water); const shown = () => { if (!group.visible || uK.value < AT.fill[0]) return false; for (let p = group.parent; p; p = p.parent) { if (!p.visible) return false; if (p === g.scene) return true; } return snapping; }; let snapping = false; Object.defineProperty(water, 'visible', { get: shown, set() { } }); water.updateMatrixWorld = function () { this.matrixWorld.copy(group.matrixWorld); }; off.push(() => { water.removeFromParent(); water.geometry.dispose(); water.material.dispose(); });
  // dogs
  const dogs = {}, tall = (d) => d.d.wh * d.d.size; for (const id of ['collie', 'golden', 'dachshund', 'corgi', 'dalmatian', 'poodle', 'pup1', 'pup2']) { const d = dogs[id] = K.make(id.startsWith('pup') ? 'dachshund' : id); group.add(d.mesh); g.cast(d.mesh, K.shadow, 1); off.push(() => { const i = g.casters.indexOf(d.mesh); if (i >= 0) g.casters.splice(i, 1); d.mesh.geometry.dispose(); d.sk.boneTexture.dispose(); }); } off.push(() => { K.coat.dispose(); K.shadow.dispose(); });
  const R = {}; R.collie = new Route(WAYS.collie, tall(dogs.collie)); for (const id of ['golden', 'dachshund']) R[id] = new Route(WAYS[id], tall(dogs[id])); R.corgi = new Route(WAYS.corgi, tall(dogs.corgi), { fit: R.dachshund.T }); R.pup = new Route(WAYS.dachshund, tall(dogs.dachshund) * .64); R.dalmatian = new Route(WAYS.dalmatian, tall(dogs.dalmatian), { period: R.collie.T }); R.stroll = new Route(WAYS.stroll, tall(dogs.golden), { open: true }); const fire = R.collie.when(3) + 1.0, grab = R.collie.when(7) + .1, cyc = R.collie.T;
  // the ball, and drops and bubbles
  const ball = mesh(new THREE.SphereGeometry(.043, 24, 16), std({ decl: 'varying vec3 vB;', vdecl: 'varying vec3 vB;', vert: 'vB=position/.043;', surf: 'float s=abs(vB.y-.62*sin(atan(vB.x,vB.z)*2.)*sqrt(max(0.,1.-vB.y*vB.y))*1.1);diffuseColor.rgb=mix(vec3(.9),vec3(.55,.78,.05),smoothstep(.07,.11,s));', rough: 'roughnessFactor=.85;', emit: 'totalEmissiveRadiance+=diffuseColor.rgb*.12;', key: 'dogball', nocut: 1 }), 'ball', plain(), 1);
  const ND = 56, drops = Array.from({ length: ND }, () => ({ n: 9, life: 0 })), dg = new THREE.InstancedBufferGeometry(); { const q = new THREE.IcosahedronGeometry(1, 2); dg.setAttribute('position', q.attributes.position); dg.setAttribute('normal', q.attributes.normal); dg.setAttribute('aO', new THREE.InstancedBufferAttribute(new Float32Array(ND * 4), 4)); dg.instanceCount = ND; } mesh(dg, std({ vdecl: 'attribute vec4 aO;', vert: 'transformed=aO.xyz+position*aO.w;', surf: 'diffuseColor.rgb=vec3(.25,.42,.48);', rough: 'roughnessFactor=.12;', emit: '{float f=1.-abs(dot(normalize(vViewPosition),normal));totalEmissiveRadiance+=vec3(.5,.85,.95)*(.05+pow(f,2.5)*.9);}', key: 'dogdrop', nocut: 1 }), 'drops'); let nd = 0, nr = 0, bubT = 0, ringT = 0, last = {};
  const rnd = rng(77), drop = (p, vx, vy, vz, size, kind, life) => Object.assign(drops[nd = (nd + 1) % ND], { x: p[0], y: p[1], z: p[2], vx, vy, vz, size, kind, life, n: 0 }), ring = (x, z, k) => uRing.value[nr = (nr + 1) % 12].set(x, z, 0, k), splash = (x, z, k) => { for (let i = 0; i < 12 * k; i++) { const a = rnd() * TAU, r = rnd.r(.3, .9); drop([x + cos(a) * .1, WATER + .02, z + sin(a) * .1], cos(a) * r, rnd.r(.9, 1.9) * k, sin(a) * r, rnd.r(.007, .018), 1, 1.2); } ring(x, z, 1.3 * k); };
  const S = { k: 1, clock: .8, bug: 0, bugTo: 0, story: null, driven: false, T: 0 }, D = { group, dogs, code: source(), AT, /* the mistake, and the line that mends it */ fix: { file: 'dogworld.js', line: source().indexOf('  return Math.max(ground, WATER - floats);') + 1, before: '  return ground;', after: '  return Math.max(ground, WATER - floats);' }, routes: R };
  /** k: how much has been written, 0 to 1. */
  D.stage = (k) => { k = S.k = clamp(k); uK.value = k; uHill.value = smooth(...AT.hill, k); uDig.value = smooth(...AT.dig, k); const f = smooth(...AT.fill, k); uWl.value = lerp(-LAKE.deep - .06, WATER, f); uWet.value = f; grass.visible = k > AT.grass[0]; bloom.visible = k > AT.flower[0]; moths.visible = birds.visible = k > AT.fly; if (k < AT.wake) S.clock = .8; };
  /** One dog strolls along the bottom of the lake (true), or swims as it should (false). now: without the change being seen. */
  D.bug = (on, now) => { S.bugTo = on ? 1 : 0; if (now) S.bug = S.bugTo; };
  const look = (d, p, to, w) => { const a = d.at, dx = to[0] - a.x, dz = to[2] - a.z; let q = atan2(dx, dz) - a.yaw; q -= TAU * Math.round(q / TAU); const e = atan2(to[1] - a.y - d.d.top * d.d.size * .8, hypot(dx, dz)); w *= smooth(2.9, 1.9, abs(q)); q = clamp(q, -1.25, 1.25); p.neckY = lerp(p.neckY, q * .5, w); p.headY = lerp(p.headY, q * .5, w); p.head = lerp(p.head, p.head - clamp(e, -.6, .7) * .7, w); };
  /** Put one dog where it is at a moment, in the right pose. */
  const place = (id, a, k, o = {}) => {
    const d = dogs[id], q_ = o.small ?? 1, L = tall(d) * q_, A = d.at, z = d.d.size * q_, half = d.d.bl / 2 * z, sy = sin(a.yaw), cy = cos(a.yaw), gh = o.ground ?? groundHeight, T = S.T, seed = o.seed ?? 0, u = a.v / L, ws = 1 - smooth(.12, .9, u), wk = 1 - smooth(1.7, 2.6, u), wg = smooth(3.5, 4.7, u), yf = gh(a.x + sy * half, a.z + cy * half), yb = gh(a.x - sy * half, a.z - cy * half), bed = (yf + yb) / 2, tilt = atan2(yb - yf, half * 2);
    let p = blend([[stand(T, seed), ws], [GAITS.walk.f(a.f), (1 - ws) * wk], [GAITS.trot.f(a.f), (1 - ws) * (1 - wk) * (1 - wg)], [GAITS.gallop.f(a.f), (1 - ws) * (1 - wk) * wg]]); const long = d.d.bl / d.d.wh; if (a.hold && a.hold.pose !== 'stand') p = blend([[p, 1 - a.hold.k], [POSE[a.hold.pose](T, seed, long), a.hold.k]]); if (o.pose) p = o.pose(T, seed, long);
    const turnK = clamp(a.bend * L, -1.4, 1.4) * (1 - ws); p.bend += turnK * .30 * long; p.neckY += turnK * .25; p.headY += turnK * .15; p.roll -= clamp(a.bend * a.v * a.v * .05, -.3, .3); A.x = a.x; A.z = a.z; A.yaw = a.yaw; A.pitch = tilt; A.y = bed; A.k = k; A.sy = 1 + (1 - k) * .0; A.roll = 0; const n = d.note; n.wet = 0; n.water = -99; n.glow = o.glow ?? 0; d.lift.fill(0);
    // a dog that floats: its back at the surface, its head held up
    if (o.swims !== undefined) { const fl = WATER - .70 * L, deep = smooth(.01, .10, fl - bed), sw = deep * (1 - o.bug); A.y = lerp(bed, max(bed, dogHeight(a.x, a.z, .70 * L)), 1 - o.bug); if (sw > 0) { p = blend([[p, 1 - sw], [GAITS.swim.f(a.f * 1.25), sw]]); A.pitch = tilt * (1 - sw); } const below = o.bug * smooth(-.1, .2, WATER - bed - L); if (below > 0) { p.ears = lerp(p.ears, -.9 + .25 * sin(T * 1.9), below * .8); p.flap += below * (.5 + .2 * sin(T * 1.6)); p.wag += below * .5 * sin(T * 4.2); p.tail += below * .35; p.neck += below * .06; p.jaw = lerp(p.jaw, .45 + .3 * sin(T * 3.1), below); } n.wet = clamp(smooth(-.02, .25, WATER - bed)); n.water = o.wy; o.out.swim = sw; o.out.under = below; }
    if (a.leap) { const q = 4 * a.leap * (1 - a.leap); A.y += q * .27; A.pitch += lerp(-.34, .36, a.leap) * smooth(0, .15, a.leap) * smooth(1, .85, a.leap); const t0 = smooth(0, .3, a.leap) * smooth(.8, .45, a.leap), t1 = smooth(.3, .6, a.leap) * smooth(1, .85, a.leap); for (const i of [2, 3]) { p.feet[i].y += .26 * t0; p.feet[i].a = lerp(p.feet[i].a, 1.5, t0 * .8); } for (const i of [0, 1]) { p.feet[i].y += .30 * t1; p.feet[i].a = lerp(p.feet[i].a, .9, t1 * .8); } }
    else if (!o.flat) { const c = cos(tilt), t = Math.tan(tilt); for (let i = 0; i < 4; i++) { const f = d.leg[i].F, fz = (f[2] + p.feet[i].z * d.d.wh) * z * c, fx = (f[0] + p.feet[i].x * d.d.wh) * z; d.lift[i] = clamp((gh(a.x + sy * fz + cy * fx, a.z + cy * fz - sy * fx) - (bed - fz * t)) / z, -.06, .09) * (1 - (o.out?.swim ?? 0)); } }
    o.then?.(d, p); d.P = p; d.write(p); d.mesh.visible = k > .001; return d;
  };
  const grow = (i) => { const u = clamp((S.k - AT.others[i]) / .035); return u <= 0 ? 0 : 1 - exp(-5.5 * u) * cos(u * 9); }, flash = (i) => 1 - smooth(0, .05, S.k - AT.others[i]), V = new THREE.Vector3, lips = (d) => d.where('jaw', add(d.d.mouth, [0, -.008, -.004]));
  const scene = (dt) => {
    // after a jump in time nothing is left over from before it
    { const n = [S.clock, S.story ?? -1]; if (S.was && (abs(n[0] - S.was[0]) > .5 || abs(n[1] - S.was[1]) > .5)) { for (const id in dogs) dogs[id].fresh = true; for (const p of drops) p.n = p.life; for (const r of uRing.value) r.w = 0; last = {}; } S.was = n; }
    const c = S.clock, k = S.k, out = S.out ??= {}; V.set(0, uWl.value, 0).applyMatrix4(group.matrixWorld); const wy = V.y; let bp = null, bs = k > AT.wake ? 1 : 0; const t = c - cyc * floor(c / cyc), lp = WAYS.collie;
    // the ball is thrown, bounces, is caught, comes back in the mouth and is dropped into the machine
    const gun = [SPOT.launcher[0] + .24, groundHeight(...SPOT.launcher) + .25, SPOT.launcher[1]], cup = [SPOT.launcher[0] - .05, gun[1] + .13, SPOT.launcher[1]], held = t < .32 || t >= grab; if (t >= fire && t < grab) { const u = (t - fire) / (grab - fire), b = ballAt({ x: gun[0], z: gun[2] }, { x: 2.94, z: -.62 }, u, HOPS); bp = [b.x, b.y + .2 * (1 - u) ** 6, b.z]; ball.rotation.set(t * 9, t * 3, -t * 14); }
    const aw = k >= AT.wake - .012, ca = aw ? R.collie.at(c) : { ...R.collie.at(.8), hold: null, v: 0 }, Y1 = dogs.collie.d.top * 1.04, n = dogs.collie.note; n.up = k < AT.dog ? 0 : k < AT.paint[0] - .005 ? lerp(-.01, Y1, smooth(AT.dog, AT.paint[0] - .005, k)) : 9; n.paint = k < AT.paint[0] ? 0 : k < AT.paint[1] ? lerp(0, Y1, smooth(...AT.paint, k)) : 9;
    place('collie', ca, k < AT.dog ? 0 : 1, { seed: 1, then: (d, p) => { if (!aw) { Object.assign(p, stand(.35, 0), { wag: 0, jaw: .1, headY: 0, neckY: 0, bend: 0, headR: 0, flex: 0, y: 0 }); return; } if (bp) look(d, p, bp, .8 * smooth(0, .25, t - fire) * smooth(0, .2, grab - t)); if (held) p.jaw = .62; if (t < .9) { p.neck += .12; p.head += .1; } if (t > grab - .22 && t < grab + .2) { const q = sin(PI * clamp((t - grab + .22) / .42)); p.neck += .95 * q; p.head += .25 * q; } } });
    if (held) { bp = lips(dogs.collie); } else if (t < .62) { const a = lips(dogs.collie), u = (t - .32) / .3; bp = [lerp(a[0], cup[0], u), lerp(a[1], cup[1], u * u) + .12 * sin(PI * u), lerp(a[2], cup[2], u)]; } else if (t < fire) bs = 0; ball.visible = bs > 0; if (bp) ball.position.set(...bp); const eye = bp ?? cup;
    { const g0 = grow(0), st = S.story; let a; if (st !== null) a = R.stroll.at(st); else a = R.golden.at(c + 7.2); place('golden', a, g0, { seed: 2, swims: 1, bug: S.bug, wy, out, glow: flash(0) }); const d = dogs.golden, on = g0 > .5, bed = groundHeight(a.x, a.z), wet = on && WATER - bed > .16; if (dt > 0) { const nose = d.where('head', d.d.nose), under = on && nose[1] < WATER - .03; if (under) { bubT += dt; while (bubT > .09) { bubT -= .09; if (rnd() < .62) drop(add(nose, [rnd.r(-.02, .02), .01, rnd.r(-.02, .02)]), rnd.r(-.05, .05), .05, rnd.r(-.05, .05), rnd.r(.006, .022), 2, 6); } } if (wet && !under) { ringT += dt; if (ringT > .3) { ringT = 0; ring(a.x + sin(a.yaw) * .18, a.z + cos(a.yaw) * .18, .55); } if (rnd() < dt * 5 * (out.swim ?? 0)) drop([nose[0] + rnd.r(-.12, .12), WATER + .01, nose[2] + rnd.r(-.12, .12)], rnd.r(-.2, .2), rnd.r(.3, .7), rnd.r(-.2, .2), rnd.r(.005, .01), 1, .8); } if (last.wet !== undefined && last.wet !== wet && on) splash(a.x + sin(a.yaw) * .2, a.z + cos(a.yaw) * .2, .8); if (last.under && !under && wet) splash(nose[0], nose[2], 1); last.wet = wet; last.under = under; } }
    place('corgi', R.corgi.at(c + 1.1 - R.dachshund.T * .42), grow(1), { seed: 3, glow: flash(1) }); place('dalmatian', R.dalmatian.at(c), grow(2), { seed: 4, glow: flash(2), then: (d, p) => look(d, p, eye, .6) }); const duck = (w) => (d, p) => { const q = w * smooth(-2.98, -3.18, d.at.x) * smooth(.95, .6, abs(d.at.z - 2.4)); p.neck += .55 * q; p.head -= .4 * q; }; place('dachshund', R.dachshund.at(c + 1.1), grow(3), { seed: 5, glow: flash(3), then: duck(1) }); for (const i of [1, 2]) place('pup' + i, R.pup.at((c + 1.1) * R.pup.T / R.dachshund.T - (.18 + i * .40) * R.pup.T / R.dachshund.T + .02 * sin(S.T * 1.3 + i * 2)), grow(3) * (.66 - i * .03), { seed: 6 + i, glow: flash(3), small: .64 }); // her two puppies, who have to take more steps
    { const [x, z] = SPOT.poodle, e = grow(4), G = dogs.golden.at; place('poodle', { x, z, yaw: -.12, v: 0, f: 0, bend: 0 }, e, { seed: 6, flat: 1, ground: () => .014, pose: sit, glow: flash(4), then: (d, p) => { const near = hypot(G.x - x, G.z - z) < 2.6 && G.z > 2.2; look(d, p, near ? [G.x, G.y + .2, G.z] : bp ?? [x - 2, .5, z + 3], .75); } }); }
    let i = 0; for (const id in dogs) { const d = dogs[id], A = d.at, e = groundHeight(A.x, A.z), q = uDog.value[i++]; q.set(A.x, A.z, (tall(d) * .62 + d.d.bl * d.d.size * .12) * (id.startsWith('pup') ? .64 : 1), min(1, A.k * 1.7) * smooth(.35, 0, A.y - e) * (e > WATER ? 1 : .5)); }
    for (const r of uRing.value) if (r.w > 0) { r.z += dt; if (r.z > 3) r.w = 0; }
    const o = dg.attributes.aO; drops.forEach((p, i) => { let s = 0; if (p.n < p.life) { p.n += dt; if (p.kind === 1) { p.vy -= 5.2 * dt; if (p.y < WATER - .01 && p.vy < 0) p.n = p.life; } else { p.vy = min(.5, p.vy + dt * 1.1); p.vx *= 1 - dt; p.x += sin(p.n * 9 + i) * .05 * dt; if (p.y > WATER - .012) { p.n = p.life; if (rnd() < .4) ring(p.x, p.z, .3); } } p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; s = p.size * smooth(0, .08, p.n); } o.setXYZW(i, p.x ?? 0, p.y ?? 0, p.z ?? 0, p.n < p.life ? s : 0); }); o.needsUpdate = true;
  };
  D.tick = (dt, t) => { S.T += dt; S.over = S.driven && S.end ? (S.over ?? 0) + dt : 0; if (S.driven) S.driven = false; else { if (S.k >= AT.wake - .012) S.clock += dt * smooth(AT.wake - .012, AT.wake + .02, S.k); S.story = null; S.bug += clamp(S.bugTo - S.bug, -dt * .9, dt * .9); } scene(dt); };
  /** What the tour shows. Everything follows from the part of the story (mode) and how far along it is (u). */
  const PACE = [[0, 0], [.08, .07], [.2, .155], [.31, .25], [.43, .385], [.56, .60], [.66, .70], [.72, .75], [.9, .93], [1, 1]], along = (u) => { let i = 1; while (i < PACE.length - 1 && PACE[i][0] < u) i++; const [a, b] = PACE[i - 1], [c, d] = PACE[i]; return lerp(b, d, clamp((u - a) / (c - a))); };
  D.secs = { grow: 19, bug: 17, fix: 14, done: 15 };
  D.run = (mode, u) => { u = clamp(u); S.end = u >= 1 && (mode === 'grow' || mode === 'done'); const over = S.end ? S.over ?? 0 : 0; /* these two go on by themselves once they have been shown, so that the dogs never freeze */ const s = D.secs[mode] * u; S.driven = true; S.story = null; S.bug = S.bugTo = 0; if (mode === 'grow') { const k = along(u); D.stage(k); S.clock = .8 + max(0, u - .715) * D.secs.grow + over; return; } D.stage(1); if (mode === 'bug') { S.clock = 21 + s; S.story = s; S.bug = S.bugTo = 1; } else if (mode === 'fix') { S.clock = 38 + s; S.story = D.secs.bug + s; S.bug = S.bugTo = 1 - smooth(.5, .62, u); } else S.clock = 52 + s + over; };
  // the light and the fineness of shadows suit a small thing seen close; they are put back when it is not in view
  const mine = () => { let p = group; while (p && p !== g.scene) { if (!p.visible) return false; p = p.parent; } return !!p; }, guard_ = () => { const on = mine(); if (on === !!S.keep) return; const rad = g.mAO.uniforms.rad; if (on) { S.keep = { rad: rad.value, sp: g.splits, ex: g.exposure }; rad.value = .55; g.exposure = .6; g.splits = [5.5, 17, 60, 460]; } else { rad.value = S.keep.rad; g.splits = S.keep.sp; g.exposure = S.keep.ex; S.keep = null; } g.shFresh = true; }, guard = () => { guard_(); if (S.keep) g.mOut.uniforms.ad.value.w = 1.15; }; W.ticks?.add(guard); D.guard = guard; off.push(() => { W.ticks?.delete(guard); if (S.keep) { group.visible = false; guard(); } });
  D.dispose = () => { group.removeFromParent(); off.forEach(f => f()); };
  D.tris = group.children.reduce((n, m) => n + (m.geometry?.index?.count ?? m.geometry?.attributes.position.count ?? 0) / 3 * (m.geometry?.instanceCount < 1e9 ? m.geometry.instanceCount : 1), 0); D.stage(1); D.S = S; group.updateMatrixWorld(true); scene(0); return D;
}
const plain = () => shadowMat();
