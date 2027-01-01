// What people are made of: skin that lets light in, wet eyes, soft-edged hair, cloth, and the things they wear. All of it goes through the shared light (light.js).
import * as THREE from 'three'; import { wire, shadowMat } from './light.js';
/** Bones in every figure. The bone picture holds this frame's bones, then last frame's (so that the picture knows what moved), then one block of notes about the figure. */
export const NB = 55;
const VD = `attribute vec4 aK;varying vec2 vT;flat varying int vKd;varying vec3 vP0;varying float vAo;flat varying vec4 vNote;
`;
// aK: how far a point has to go in under a hat, under a vest, what it is made of, how much light reaches it. Notes: [hat on, vest on, hair tint, seed].
const TUCK = `mat4 note=getBoneMatrix(float(${NB * 2}));{float h=aK.x*note[0].x,v=aK.y*note[0].y;transformed+=(note[1].xyz-transformed)*h*.5-normal*v*.02;}`;
const VERT = `vT=uv;vKd=int(aK.z*255.+.5);vAo=aK.w;${TUCK}vNote=note[0];`;
const PREV = `vec3 before=transformed;
#include <skinning_vertex>
`;
const AFTER = `{vec4 s=bindMatrix*vec4(before,1.);vP0=(getBoneMatrix(skinIndex.x+${NB}.)*s*skinWeight.x+getBoneMatrix(skinIndex.y+${NB}.)*s*skinWeight.y+getBoneMatrix(skinIndex.z+${NB}.)*s*skinWeight.z+getBoneMatrix(skinIndex.w+${NB}.)*s*skinWeight.w).xyz;}`;
const DECL = `uniform sampler2D uC,uNm;uniform mat4 uPVp;uniform float uHasN;varying vec2 vT;flat varying int vKd;varying vec3 vP0;varying float vAo;flat varying vec4 vNote;vec4 tC=vec4(1.),tM=vec4(.5,.5,0.,.25);float kSkin=0.;
mat3 tangP(vec3 p,vec3 n,vec2 uv){vec3 a=dFdx(p),b=dFdy(p);vec2 s=dFdx(uv),t=dFdy(uv);vec3 c=cross(b,n),d=cross(n,a),T=c*s.x+d*t.x,B=c*s.y+d*t.y;float q=max(dot(T,T),dot(B,B));return mat3(T*(q==0.?0.:inversesqrt(q)),B*(q==0.?0.:inversesqrt(q)),n);}
float soft(float a){float w=fwidth(a)*.75+.06;float c=clamp((a-.42)/w*.5+.5,0.,1.);return c;}`;
const SURF = `{tC=texture(uC,vT);tM=texture(uNm,vT);float dn=fract(ign(gl_FragCoord.xy)+uJit*7.);
 if(vKd==2){if(soft(tC.a)<=dn*.98+.01)discard;}
 kSkin=vKd==1||vKd==0?tM.b:0.;diffuseColor.rgb=tC.rgb;
 if(vKd==4){diffuseColor.rgb*=vAo;}
 if(vKd==3){diffuseColor.rgb*=.92;}
}`;
const ROUGH = `{float g=uHasN>.5?tM.a:.22;roughnessFactor=vKd==3?.07:vKd==4?.3:vKd==2?.58:mix(.86,clamp(.60-g*.45,.34,.62),kSkin);}`;
const NORM = `if(vKd!=3){vec3 m=vec3(tM.xy*2.-1.,0.);if(vKd==2)m.xy=vec2(0.);m.xy*=mix(1.,.8,kSkin);m.z=sqrt(max(.1,1.-dot(m.xy,m.xy)));normal=normalize(tangP(-vViewPosition,normal,vT)*m);}
 gTrans=kSkin>.4?.0001:0.;gAO=vKd==4?vAo:1.;`;
// Light that goes into skin comes out again a little way off: reddish past the edge of the shade, and less hard over small bumps.
const SKIN = `
 if(kSkin>.05&&uSunCol.g>0.&&nl>-.45){vec3 gN2=inverseTransformDirection(nonPerturbedNormal,viewMatrix);float g2=dot(nonPerturbedNormal,uSunV);float s2=sunShade(vW+gN2*.012+uSunW*.022,gN2,1.);vec3 w=vec3(.46,.2,.12);vec3 l=clamp((mix(nl,g2,.6)+w)/(1.+w),0.,1.);l=l*l*(1.+w*.35);vec3 sA=mix(vec3(sh),vec3(s2),vec3(.85,.5,.35));vec3 want=l*sA,have=vec3(max(nl,0.)*sh);reflectedLight.directDiffuse=max(reflectedLight.directDiffuse+diffuseColor.rgb*uSunCol*(want-have)*.3183*kSkin,0.);reflectedLight.directSpecular*=mix(1.,.75,kSkin);}
#include <lights_fragment_maps>`;
// A light in each eye, as from a window behind whoever looks, and the shade of the upper lid.
const LAST = `if(vKd==3){float up=smoothstep(.62,-.1,dot(inverseTransformDirection(normal,viewMatrix),vec3(0.,1.,0.)));outgoingLight*=mix(.35,1.,up);vec3 r=reflect(-normalize(vViewPosition),normal);float c=smoothstep(.985,.993,dot(r,normalize(vec3(-.32,.52,.79))))+.35*smoothstep(.992,.997,dot(r,normalize(vec3(.38,.12,.92))));outgoingLight+=c*dot(iblIrradiance,vec3(.3,.6,.1))*.55;}
#include <opaque_fragment>`;
const MOVE = `gV=(uPVp*vec4(vP0,1.)).xy/(uPVp*vec4(vP0,1.)).w*.5-(uPVp*vec4(vW,1.)).xy/(uPVp*vec4(vW,1.)).w*.5;`;
/** One surface: its colour picture and its relief picture. near: with the finer light of skin. */
export function personSkin(color, relief, { near = true, gloss = false, two = false } = {}) {
  const uni = { uC: { value: color }, uNm: { value: relief }, uHasN: { value: gloss ? 1 : 0 } }, m = wire(new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0, side: two ? THREE.DoubleSide : THREE.FrontSide }), { key: 'person' + (near ? 1 : 0) + (two ? 2 : 0), vdecl: VD, vert: VERT, after: AFTER, decl: DECL, surf: SURF, rough: ROUGH, norm: NORM }, uni), f = m.onBeforeCompile;
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', LAST); f(s);
    s.vertexShader = s.vertexShader.replace('#include <skinning_vertex>', PREV); s.fragmentShader = s.fragmentShader.replace('gV=vec2(0.);', MOVE); if (near) s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_maps>', SKIN);
  }; return m;
}
/** What draws a person into the shadow map: with the open mouth, the hat and the holes in the hair. */
export const personShadow = (color) => shadowMat({ vdecl: 'attribute vec4 aK;flat varying int vKd;', vert: `vQ=uv;vKd=int(aK.z*255.+.5);${TUCK}\n#include <morphtarget_vertex>\n`, fdecl: 'uniform sampler2D uC;flat varying int vKd;', frag: 'if(vKd==2&&texture2D(uC,vQ).a<.45)discard;if(vKd==7)discard;' }, { uC: { value: color } });
