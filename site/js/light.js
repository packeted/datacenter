// Light shared by every surface: the sun with soft shadows at four ranges, sky light outdoors, worked-out light from lamps indoors, mirrors, haze.
import * as THREE from 'three';
const V2 = THREE.Vector2, V3 = THREE.Vector3, V4 = THREE.Vector4, M4 = THREE.Matrix4, v = (x) => ({ value: x }), four = (C) => [new C, new C, new C, new C];
export const U = {
  uSunW: v(new V3(.4, .6, .3)), uSunV: v(new V3()), uSunCol: v(new V3(3, 2.8, 2.5)), uSh0: v(null), uSh1: v(null), uSh2: v(null), uSh3: v(null), uShM: v(four(M4)), uShK: v(four(V4)), uShN: v(4),
  uEnvK: v(1), uTime: v(0), uJit: v(0), uFogC: v(new V3(.5, .55, .6)), uFogS: v(new V3(1, .9, .7)), uFog: v(new V4(.0002, .01, 0, 0)), uCamW: v(new V3()), uBounce: v(new V3(.1, .09, .07)), uPVp: v(new M4),
  uV0: v(null), uV1: v(null), uV2: v(null), uVo: v(new V3), uVs: v(new V3(1, 1, 1)), uVk: v(0), uVt: v(new V3(1, 1, 1)), uVx: v([new THREE.Vector4(55.5, -42.8, 300, 19), new THREE.Vector4(23.9, -42.8, 55.5, -18.6), new THREE.Vector4(-60, -200, 11.2, -48.2), new THREE.Vector4(90.93, -200, 300, 200)]), // places inside the box that are really out of doors
  // the room's light: origin, 1/size, strength, tint
  uPr: v(null), uPrP: v(new V3), uPr0: v(new V3), uPr1: v(new V3), uPrK: v(0), // the mirror picture of a room: where it was taken, the box it shows, strength
  uMir: v(null), uMirK: v(new V4(0, 0, 0, 0)), uFeet: v(Array.from({ length: 8 }, () => new V4)), uFeetK: v(new Float32Array(8)), uPx: v(new V2), // the floor's own reflection: height of the floor, strength, roughest lod
  uTa: v(null), uTn: v(null), uTl: v(null), uAct: v(null), uLm: v(null), uLmB: v(new V4(0, 0, 1, 1)), uNt: v(0), uActN: v(new V2(1, 1)), uPulse: v(new V4(0, 0, 0, 0)), uGhost: v(0), uCut: v(new V4(95, 9, 168, 0)), uLit: v(1), uInv: v(new M4),
};
export const LITE = globalThis.matchMedia?.('(pointer:coarse)').matches ?? false; const TAPS = LITE ? 6 : 10;
/** Whether the graphics chip can compare depths by itself. Some phones answer "in shadow" to everything; there the shader compares. */
export const CMP = !LITE || (() => { try { const g = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('webgl2'), p = g.createProgram(), S = (t, s) => { const h = g.createShader(t); g.shaderSource(h, '#version 300 es\nprecision highp float;' + s); g.compileShader(h); g.attachShader(p, h); }; S(g.VERTEX_SHADER, 'void main(){gl_PointSize=4.;gl_Position=vec4(0.,0.,0.,1.);}'); S(g.FRAGMENT_SHADER, 'uniform highp sampler2DShadow t;out vec4 o;void main(){o=vec4(texture(t,vec3(.5,.5,.3)),0.,0.,1.);}'); g.linkProgram(p); g.useProgram(p); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.DEPTH_COMPONENT16, 1, 1, 0, g.DEPTH_COMPONENT, g.UNSIGNED_SHORT, new Uint16Array([65535])); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE], [g.TEXTURE_COMPARE_FUNC, g.LEQUAL]]) g.texParameteri(g.TEXTURE_2D, k, v); g.drawArrays(g.POINTS, 0, 1); const o = new Uint8Array(4); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, o); g.getExtension('WEBGL_lose_context')?.loseContext(); return o[3] < 9 || o[0] > 127; } catch { return true; } })();
export const SHADOW = `
uniform highp ${CMP ? 'sampler2DShadow' : 'sampler2D'} uSh0,uSh1,uSh2,uSh3;uniform mat4 uShM[4];uniform vec4 uShK[4];uniform float uJit;uniform int uShN;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
${CMP ? 'float tapSh(int i,vec3 p){return i==0?texture(uSh0,p):i==1?texture(uSh1,p):i==2?texture(uSh2,p):texture(uSh3,p);}' : 'float tapSh(int i,vec3 p){return step(p.z,i==0?texture(uSh0,p.xy).r:i==1?texture(uSh1,p.xy).r:i==2?texture(uSh2,p.xy).r:texture(uSh3,p.xy).r);}'}
float sunShade(vec3 w,vec3 n,float ndl){
 for(int i=0;i<uShN;i++){vec4 k=uShK[i];vec3 o=w+n*k.z*(1.6-ndl);vec3 p=(uShM[i]*vec4(o,1.)).xyz*.5+.5;
  if(p.x>.006&&p.y>.006&&p.x<.994&&p.y<.994&&p.z<1.){float a=(ign(gl_FragCoord.xy)+uJit)*6.2831853,s=0.;float R=k.w;for(int j=0;j<${TAPS};j++){float r=sqrt((float(j)+.5)/${TAPS}.)*R,t=a+float(j)*2.39996;vec2 q=clamp(p.xy+vec2(cos(t),sin(t))*r,.003,.997);s+=tapSh(i,vec3(q,p.z-.00012));}return s/${TAPS}.;}}
 return 1.;}`;
export const HAZE = `
uniform vec3 uFogC,uFogS,uCamW,uSunW;uniform vec4 uFog;
vec4 haze(vec3 w){vec3 d=w-uCamW;float L=length(d);d/=max(L,1e-4);float h=uCamW.y,k=uFog.y,dy=d.y*k;float a=uFog.x*exp(-k*max(h,-20.))*(abs(dy*L)<1e-3?L:(1.-exp(-dy*L))/dy);float f=1.-exp(-max(a,0.));float s=max(dot(d,uSunW),0.);vec3 c=uFogC+uFogS*(pow(s,6.)*.35+pow(s,48.)*.6);return vec4(c,clamp(f,0.,.985));}`;
/** Light in a room, held as direction and strength at points half a metre or so apart (see tools/bake.cpp). */
const ROOM = `
uniform highp sampler3D uV0,uV1,uV2;uniform vec3 uVo,uVs,uVt;uniform float uVk;uniform vec4 uVx[4];
float inRoom(vec3 w){if(uVk<=0.)return 0.;for(int i=0;i<4;i++)if(w.x>uVx[i].x&&w.x<uVx[i].z&&w.z>uVx[i].y&&w.z<uVx[i].w)return 0.;vec3 q=(w-uVo)*uVs;return all(greaterThan(q,vec3(0.)))&&all(lessThan(q,vec3(1.)))?1.:0.;}
float sh1(vec4 s,vec3 n){float L=max(s.x,1e-5);vec3 g=s.yzw;float m=min(length(g)/L,1.999)*.5;vec3 d=g/max(length(g),1e-6);float q=.5*(1.+dot(d,n)),p=1.+2.*m,a=(1.-m)/(1.+m);return L*(a+(1.-a)*(p+1.)*pow(max(q,0.),p));}
vec3 roomLight(vec3 w,vec3 n){vec3 q=(w+n*.22-uVo)*uVs;return vec3(sh1(texture(uV0,q),n),sh1(texture(uV1,q),n),sh1(texture(uV2,q),n))*uVt*uVk;}`;
const FRAG = `
layout(location=1) out highp vec4 gN;layout(location=2) out lowp vec4 gA;layout(location=3) out mediump vec2 gV;
varying vec3 vW;uniform vec3 uSunV,uSunCol,uBounce,uSunW,uCamW;uniform float uEnvK,uTime,uGhost,uLit,uNt;uniform vec4 uCut,uLmB;uniform sampler2D uLm;
uniform samplerCube uPr;uniform vec3 uPrP,uPr0,uPr1;uniform float uPrK;uniform sampler2D uMir;uniform vec4 uMirK,uFeet[8];uniform float uFeetK[8];uniform vec2 uPx;
float gTrans=0.,gAO=1.,gIn=0.;
vec3 boxed(vec3 w,vec3 d){vec3 a=(uPr1-w)/d,b=(uPr0-w)/d,m=max(a,b);float t=min(min(m.x,m.y),m.z);return w+d*max(t,0.)-uPrP;}
float rnd1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
`;
/** With the roof off (uCut.w is how high it has gone), everything above the walls is cut away. The roof itself, known by standing exactly that high, thins out as it rises. */
const CUT = (v) => `if(uCut.w>0.){if(abs(vUp-uCut.w)<.004){if(smoothstep(.25,.9,sqrt(uCut.w/46.))>fract(ign(gl_FragCoord.xy)+uJit*7.))discard;}else if(${v}.y>uCut.y&&abs(${v}.x)<uCut.x&&abs(${v}.z)<uCut.z&&(abs(${v}.x)>11.3||abs(${v}.z)<48.4))discard;}`;
/** Hook a standard material to the shared light. parts: {vdecl, vert (sets transformed / objectNormal), decl, surf (sets diffuseColor ...), rough, metal, norm, emit} */
export function wire(m, parts = {}, uni = {}) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, uni); const N = parts.world ?? '\n#ifdef USE_INSTANCING\nvW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nvW=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif\n';
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;flat varying float vUp;uniform float uTime;\n' + (parts.vdecl || '')).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + (parts.vnorm || '')).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (parts.vert || '')).replace('#include <project_vertex>', '#include <project_vertex>\n' + N + 'vUp=modelMatrix[3].y;\n' + (parts.after || ''));
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nflat varying float vUp;\n' + FRAG + ROOM + SHADOW + '\n' + (parts.decl || ''))
      .replace('#include <map_fragment>', '' + (parts.nocut ? '' : CUT('vW')) + (parts.surf || '')).replace('#include <color_fragment>', '').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (parts.rough || '')).replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + (parts.metal || ''))
      .replace('#include <normal_fragment_maps>', (parts.norm || '') + `
        {vec3 dx=dFdx(normal),dy=dFdy(normal);float va=min(.18,.35*(dot(dx,dx)+dot(dy,dy)));roughnessFactor=sqrt(min(1.,roughnessFactor*roughnessFactor+va));}`).replace('#include <emissivemap_fragment>', parts.emit || '')
      .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
        vec3 wN=inverseTransformDirection(normal,viewMatrix);gIn=inRoom(vW);if(wN.y>.9&&abs(vW.y)<.06)for(int i=0;i<8;i++)if(uFeetK[i]>.01){vec2 fa=uFeet[i].xy,fb=uFeet[i].zw-fa,fp=vW.xz-fa;float fd=length(fp-fb*clamp(dot(fp,fb)/max(dot(fb,fb),1e-5),-.3,1.35));gAO*=1.-uFeetK[i]*(.6*exp(-fd*fd*300.)+.24*exp(-fd*fd*16.));}float nl=dot(normal,uSunV);float sh=0.;if(nl>-.35&&uSunCol.g>0.)sh=sunShade(vW,inverseTransformDirection(nonPerturbedNormal,viewMatrix),clamp(nl,0.,1.));
        {IncidentLight d2;d2.direction=uSunV;d2.color=uSunCol*sh;d2.visible=true;RE_Direct(d2,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
         if(gTrans>0.)reflectedLight.directDiffuse+=diffuseColor.rgb*uSunCol*sh*gTrans*(.35*max(0.,-nl)+.12*max(0.,.6+nl))*.3183;}`)
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
        if(gIn>0.){vec3 e=roomLight(vW,wN);iblIrradiance=e*gAO;float l=dot(e,vec3(.3,.6,.1));radiance*=0.;if(uPrK>0.){vec3 rv=reflect(-geometryViewDir,normal);rv=normalize(mix(rv,normal,pow4(material.roughness)));vec3 rd=inverseTransformDirection(rv,viewMatrix);rd=normalize(boxed(vW+wN*.02,rd+vec3(1e-5)));radiance=textureLod(uPr,envMapRotation*rd,roughnessToMip(material.roughness)).rgb*uPrK*mix(gAO,1.,.4);}else radiance=e*.3183*gAO;}
        else{iblIrradiance*=gAO*uEnvK;iblIrradiance+=uBounce*(.6-.4*wN.y)*gAO*3.1416;if(uNt>0.){vec3 lm=texture(uLm,(vW.xz+wN.xz*.8-uLmB.xy)*uLmB.zw).rgb;iblIrradiance+=lm*lm*smoothstep(9.6,4.6,vW.y)*(.22+.78*max(wN.y,0.)+.3*(1.-abs(wN.y)))*uNt*13.*gAO;}radiance*=gAO*uEnvK;}
        if(uMirK.y>0.&&wN.y>.9&&abs(vW.y-uMirK.x)<.02){vec2 q=gl_FragCoord.xy*uPx+(wN.xz)*.06*vec2(1.,1.);float lod=clamp(roughnessFactor*uMirK.z-.4,.5,6.);vec2 mt=exp2(lod)*vec2(1.1,2.6)/vec2(textureSize(uMir,0));float ma=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy+uMirK.w,vec2(.06711056,.00583715))));vec3 ms=vec3(0);for(int i=0;i<7;i++){float fi=float(i);float mr=sqrt((fi+.5)/7.);ma+=2.39996;ms+=min(textureLod(uMir,vec2(q.x,1.-q.y)+mt*mr*vec2(cos(ma),sin(ma)),lod).rgb,vec3(60.));}radiance=ms/7.*uMirK.y;}`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
        vec3 amb=reflectedLight.indirectDiffuse+reflectedLight.indirectSpecular;float lt=dot(outgoingLight,vec3(.3,.6,.1));gl_FragColor=vec4(min(max(outgoingLight,0.),vec3(400.)),clamp(dot(amb,vec3(.3,.6,.1))/max(lt,1e-4),0.,1.));gN=vec4(normal,(uMirK.y>0.&&wN.y>.9&&abs(vW.y-uMirK.x)<.02)?1.:roughnessFactor);gA=vec4(sqrt(clamp(diffuseColor.rgb,0.,1.)),metalnessFactor*.49+(gTrans>0.?.501:0.));gV=vec2(0.);`)
      .replace('#include <tonemapping_fragment>', '').replace('#include <colorspace_fragment>', '').replace('#include <fog_fragment>', '').replace('#include <premultiplied_alpha_fragment>', '').replace('#include <dithering_fragment>', '');
  };
  m.customProgramCacheKey = () => parts.key || JSON.stringify(parts).length + (parts.surf || '').slice(0, 80); return m;
}
/** What draws a thing into the shadow map. */
export function shadowMat(parts = {}, uni = {}, side = THREE.DoubleSide) { return new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, uJit: U.uJit, uCut: U.uCut, ...uni }, side, vertexShader: `#include <common>\n#include <skinning_pars_vertex>\n#include <morphtarget_pars_vertex>\nuniform float uTime;varying vec2 vQ;varying vec3 vSw;flat varying float vUp;${parts.vdecl || ''}\nvoid main(){vec3 objectNormal=normal;vec3 transformed=position;vQ=vec2(0);${parts.vnorm || ''}${parts.vert || ''}\n#include <skinbase_vertex>\n#include <skinning_vertex>\n#ifdef USE_INSTANCING\ntransformed=(instanceMatrix*vec4(transformed,1.)).xyz;\n#endif\nvSw=(modelMatrix*vec4(transformed,1.)).xyz;vUp=modelMatrix[3].y;gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);}`, fragmentShader: `uniform float uJit;uniform vec4 uCut;varying vec2 vQ;varying vec3 vSw;flat varying float vUp;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}${parts.fdecl || ''}\nvoid main(){${CUT('vSw')}${parts.frag || ''}gl_FragColor=vec4(1.);}` }); }
export const plainShadow = shadowMat();
