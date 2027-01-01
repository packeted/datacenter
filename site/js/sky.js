// The sky: a photographed panorama for looks and soft light, with the sun set where the hour puts it.
import * as THREE from 'three'; import { U } from './light.js'; import { texture, json } from './assets.js'; import { sin, cos, PI, TAU } from './util.js';
/** The hours of the tour. az: compass bearing of the sun (north = -z, east = +x). el: its height. */
export const HOURS = {
  morning: { pic: 'day', sky: [1.75, 1.8, 1.9], az: 118, el: 34, sun: [11.2, 10.2, 8.7], k: 1.05, ground: [.26, .20, .14], env: .74, bounce: [.20, .155, .11], haze: { c: [.60, .72, .92], s: [.8, .66, .48], d: .00013, h: .006 }, ex: 1 },
  noon: { pic: 'clear', sky: [1.7, 1.8, 1.95], az: 190, el: 52, sun: [12.2, 11.6, 10.4], k: 1, ground: [.30, .23, .16], env: .7, bounce: [.25, .19, .135], haze: { c: [.60, .74, .98], s: [.5, .47, .4], d: .00011, h: .006 }, ex: 1 },
  late: { pic: 'late', sky: [1.5, 1.5, 1.5], az: 262, el: 17, sun: [12, 8.2, 4.7], k: 1.05, ground: [.24, .17, .11], env: .8, bounce: [.17, .11, .07], haze: { c: [.66, .64, .66], s: [1.9, 1.2, .6], d: .00018, h: .006 }, ex: 1 },
  sunset: { pic: 'sunset', nt: .35, sky: [1.1, 1.1, 1.15], az: 268, el: 4, sun: [7.4, 3.2, 1.15], k: 1.05, ground: [.14, .09, .07], env: .85, bounce: [.06, .035, .025], haze: { c: [.48, .38, .38], s: [2, .9, .35], d: .0002, h: .006 }, ex: 1 },
  dusk: { pic: 'dusk', tint: [.42, .52, .74], sat: .84, nt: 1, ev: -.55, az: 275, el: 2, lit: [275, 24], sun: [.02, .02, .03], k: 1, ground: [.03, .03, .035], env: 1, bounce: [0, 0, 0], haze: { c: [.085, .09, .13], s: [.05, .03, .02], d: .0002, h: .006 }, ex: 1 },
  night: { pic: 'night', nt: 1, ev: .4, az: 150, el: 40, sun: [.05, .06, .09], k: 1, ground: [.004, .004, .005], env: 1, bounce: [0, 0, 0], haze: { c: [.008, .010, .016], s: [0, 0, 0], d: .0001, h: .006 }, ex: 1 },
};
const VS = 'out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
export class Sky {
  constructor(gfx) { this.g = gfx; this.pm = new THREE.PMREMGenerator(gfx.r); this.cache = {}; this.rt = new THREE.WebGLRenderTarget(4096, 2048, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false }); this.rt.texture.wrapS = THREE.RepeatWrapping; this.lo = new THREE.WebGLRenderTarget(1024, 512, { type: THREE.HalfFloatType, depthBuffer: false }); this.lo.texture.mapping = THREE.EquirectangularReflectionMapping; }
  run(fs, u, rt) { const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: u, vertexShader: VS, fragmentShader: 'precision highp float;in vec2 vUv;layout(location=0) out vec4 o;' + fs, depthTest: false, depthWrite: false }); this.g.pass(m, rt); m.dispose(); }
  async load(pic) { this.info ??= await json('data/sky.json'); return this.cache[pic] ??= await texture(`tex/sky_${pic}.webp`, { clamp: 1, nomip: 1 }); }
  async set(name) {
    const o = typeof name === 'string' ? HOURS[name] : name, t = await this.load(o.pic), i = this.info[o.pic]; this.now = name; const az = o.az * PI / 180; { const a = (o.lit?.[0] ?? o.az) * PI / 180, e = (o.lit?.[1] ?? o.el) * PI / 180; U.uSunW.value.set(sin(a) * cos(e), sin(e), -cos(a) * cos(e)).normalize(); } this.sun = o.sun; U.uSunCol.value.set(...o.sun);
    const rot = i.u - (az / TAU + .5), u = { t: { value: t }, k: { value: o.k ?? 1 }, tint: { value: new THREE.Vector3(...(o.tint || [1, 1, 1])) }, rot: { value: 0 }, gr: { value: new THREE.Vector3(...o.ground) }, lim: { value: 40 }, sat: { value: o.sat ?? 1.18 } };
    const fs = (r) => `uniform sampler2D t;uniform float k,rot,lim,sat;uniform vec3 tint,gr;void main(){vec2 v=vec2(fract(vUv.x+rot${r}),vUv.y);float y=v.y*2.-1.;vec3 q=texture(t,vec2(v.x,clamp(y,.0005,.9995))).rgb;q*=q;q=q/max(1.-q,.02);q=min(q,vec3(lim))*k*tint;q=max(mix(vec3(dot(q,vec3(.3,.59,.11))),q,sat),0.);if(y<0.)q=mix(q*.6,gr*k*1.5,smoothstep(0.,-.06,y));o=vec4(q,1.);}`;
    this.run(fs(''), u, this.rt); this.run(fs('-.25'), { ...u, lim: { value: 14 }, rot: { value: rot + .5 } }, this.lo); // a standard environment map runs the other way round from ours
    this.env?.dispose(); this.env = this.pm.fromEquirectangular(this.lo.texture); this.g.scene.environment = this.env.texture; const c = this.g.mComp.uniforms; c.sky.value = this.rt.texture; c.skyK.value.set(1, rot, 0, 0); c.skyT.value.set(...(o.sky ?? [1, 1, 1])); c.stars.value = 0; c.moon.value.w = 0;
    U.uNt.value = o.nt ?? 0; this.ev = o.ev ?? 2.5; U.uEnvK.value = o.env; this.env0 = o.env; U.uBounce.value.set(...o.bounce); const h = o.haze; U.uFogC.value.set(...h.c); U.uFogS.value.set(...h.s); U.uFog.value.set(h.d, h.h, 0, 0); this.fog = [h.d, h.h]; this.g.noSun = Math.max(...o.sun) < .015; this.g.shFresh = true; this.g.snap = 4;
  }
}
