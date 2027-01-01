// Every AI rack on the campus as one small light, lying on the roof above its real place. Shows at a glance what 4,096 racks are doing.
import * as THREE from 'three'; import { wire, U } from './light.js'; import { racks, CAMPUS as C, B } from './plan.js'; import { clamp, smooth, min, max, floor } from './util.js';
const R = racks.filter(r => r.k === 'gpu'), N = R.length * 4 * 8, GOLD = [1, .66, .2], BLUE = [.28, .62, 1];
export function swarm(W) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 2, 1, 0, 3, 2]); const P = new Float32Array(N * 4), Q = new Float32Array(N * 4); let n = 0;
  C.buildings.forEach((b, bi) => { for (const [h, sx, sz] of [[0, 1, 1], [1, 1, -1], [2, -1, -1], [3, -1, 1]]) for (const r of R) { const x = b.x + sx * (r.x + (r.x - 44) * 1.9 + 7), z = b.z + sz * r.z * 1.0 - sz * (r.z + 80) * -.55; P.set([x, B.H + .35, z, bi], n * 4); Q.set([h, r.n / 128, (Math.sin(n * 12.9898) * 43758.5453 % 1 + 1) % 1, r.row], n * 4); n++; } });
  g.setAttribute('aP', new THREE.InstancedBufferAttribute(P, 4)); g.setAttribute('aQ', new THREE.InstancedBufferAttribute(Q, 4)); g.instanceCount = N;
  const u = { uM: { value: 0 }, uU: { value: 0 }, uSt: { value: 0 }, uJob: { value: new Float32Array(8) }, uDim: { value: new Float32Array(8).fill(1) }, uBad: { value: new THREE.Vector4(-1, -1, 0, 0) } };
  const m = wire(new THREE.MeshStandardMaterial({ roughness: 1 }), { key: 'swarm', vdecl: 'attribute vec4 aP,aQ;uniform vec3 uCamW;varying vec4 vQ;varying float vB,vD;', vert: '{float d=distance(uCamW,aP.xyz);float k=max(1.,d*.0016/.62);vec2 s=vec2(.85,.44)*mix(1.,k,.75);transformed=vec3(position.x*s.x,position.y,position.z*s.y)+aP.xyz;vQ=aQ;vB=aP.w;vD=d;}', decl: 'varying vec4 vQ;varying float vB,vD;uniform float uM,uU,uSt,uJob[8],uDim[8];uniform vec4 uBad;float hs(float x){return fract(sin(x)*43758.5453);}', surf: 'diffuseColor.rgb=vec3(.02);',
    emit: `{int b=int(vB+.5);float j=uJob[b],id=vB*4.+vQ.x+vQ.y*.97,T=uTime;vec3 gold=vec3(1.,.60,.16),blue=vec3(.22,.58,1.);
    float cyc=fract(uSt),work=smoothstep(.0,.06,cyc)*(1.-smoothstep(.66,.72,cyc)),swap=smoothstep(.70,.76,cyc)*(1.-smoothstep(.93,.99,cyc));
    float tr=.16+.84*work*(.72+.28*hs(floor(T*9.)+vQ.z*91.))+.5*swap*smoothstep(.55,1.,sin((vQ.y*3.+vB*1.7-T*5.)*3.));
    float fl=T*(.5+vQ.z)+vQ.z*77.,inf=.10+.95*step(.42,hs(floor(fl)+vQ.z*31.))*smoothstep(0.,.1,fract(fl))*(1.-smoothstep(.72,1.,fract(fl)));
    vec3 c=mix(blue*inf,gold*tr,j);
    if(uM>.5&&uM<1.5){float q=hs(id*17.);c=mix(vec3(0.),vec3(1.,.72,.34)*(.75+.25*sin(T*1.3+vQ.z*40.)),smoothstep(0.,.08,uU*1.15-(vB/8.*.8+q*.16)));}
    if(uM>1.5&&uM<2.5){float q=hs(floor(T*.9+vQ.z*3.)*.37+vQ.z*13.);c=(.35+.65*q)*mix(mix(vec3(1.,.5,.2),vec3(.5,.85,1.),hs(vQ.z*5.3)),vec3(.8,1.,.5),hs(vQ.z*9.1)*.6);}
    if(uBad.x>=0.&&abs(vB-uBad.x)<.5&&abs(vQ.x-uBad.y)<.5){float r=abs(vQ.y*128.-uBad.z);if(r<.6)c=vec3(2.4,.08,.04)*(.55+.45*sin(T*8.));else if(uBad.w>0.)c*=1.-.85*uBad.w;}
    totalEmissiveRadiance=c*uDim[b]*3.4/(1.+.0006*vD);}` }, u);
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.visible = false; W.out.root.add(o); let mode = null, t = 0; const J = u.uJob.value, D = u.uDim.value, want = new Float32Array(8), wd = new Float32Array(8).fill(1), set = (j, d = 1) => { for (let i = 0; i < 8; i++) { want[i] = typeof j === 'function' ? j(i) : j; wd[i] = typeof d === 'function' ? d(i) : d; } };
  W.ticks.add((dt) => { if (!o.visible) return; const k = min(1, dt * 1.6); for (let i = 0; i < 8; i++) { J[i] += (want[i] - J[i]) * k; D[i] += (wd[i] - D[i]) * k; } const sp = mode === 'step' ? 1 / 5.2 : mode === 'fail' ? (u.uBad.value.w > .5 ? 0 : 1 / 4) : 1 / 3.4; u.uSt.value = (u.uSt.value + dt * sp) % 1; if (mode === 'fail') { t += dt; u.uBad.value.set(0, 0, 44, t > 3.2 && t < 6.5 ? 1 : 0); if (t > 7.4) u.uBad.value.x = t < 9 ? 0 : -1; } if (mode === 'swap') { set((i) => (i + floor(W.t / 3.2)) % 8 < 5 ? 1 : 0); } });
  /** What the campus is doing. null takes the lights away. */
  W.swarm = (k, v = 0) => {
    if (!k) { o.visible = false; mode = null; u.uBad.value.x = -1; return; } const fresh = mode !== k; mode = k; o.visible = true; if (k === 'wake') { u.uM.value = 1; u.uU.value = v * 1.25; return; } u.uM.value = k === 'on' || k === 'off' ? 1 : k === 'deal' ? 2 : 0; u.uU.value = k === 'on' ? 2 : 0; if (!fresh) return; u.uBad.value.x = -1; t = 0;
    if (k === 'both') set((i) => i < 5 ? 1 : 0); else if (k === 'train1') set((i) => i < 5 ? 1 : 0, (i) => i ? .25 : 1); else if (k === 'infer1') set((i) => i === 1 ? 0 : i < 5 ? 1 : 0, (i) => i === 1 ? 1 : .25); else if (k === 'infer') set(0); else if (k === 'swap') set((i) => i < 5 ? 1 : 0); else set(1); if (W.frozen !== undefined || W.still) { J.set(want); D.set(wd); }
  }; W.swarmStep = () => u.uSt.value; W.swarmNow = () => { J.set(want); D.set(wd); };
}
