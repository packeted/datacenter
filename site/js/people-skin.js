// What people are made of: skin that lets light in, wet eyes, soft-edged hair, cloth, and the things they wear. All of it goes through the shared light (light.js).
import * as THREE from 'three'; import { wire, shadowMat } from './light.js';
/** Bones in every figure. The bone picture holds this frame's bones, then last frame's (so that the picture knows what moved), then one block of notes about the figure. */
export const NB = 55;
const VD = `attribute vec4 aK;varying vec2 vT;flat varying int vKd;varying vec3 vP0,vB;varying float vAo;flat varying vec3 vHatC,vVestC;
`;
// aK: how far a point has to go in under a hat, under a vest, what it is made of, how much light reaches it. Notes: [hat on, vest on], [middle of the hat], [colour of the hat], [colour of the vest].
const TUCK = `mat4 note=getBoneMatrix(float(${NB * 2}));{float h=aK.x*note[0].x,v=aK.y*note[0].y;transformed+=(note[1].xyz-transformed)*h*.5;vec3 in1=transformed-vec3(0.,min(transformed.y,note[1].y-.42),0.);transformed-=in1/max(length(in1),.01)*v*.016;}`;
const VERT = `vT=uv;vKd=int(aK.z*255.+.5);vAo=aK.w;${TUCK}vHatC=note[2].xyz;vVestC=note[3].xyz;vB=position;`;
const PREV = `vec3 before=transformed;
#include <skinning_vertex>
`;
const AFTER = `{vec4 s=bindMatrix*vec4(before,1.);vP0=(getBoneMatrix(skinIndex.x+${NB}.)*s*skinWeight.x+getBoneMatrix(skinIndex.y+${NB}.)*s*skinWeight.y+getBoneMatrix(skinIndex.z+${NB}.)*s*skinWeight.z+getBoneMatrix(skinIndex.w+${NB}.)*s*skinWeight.w).xyz;}`;
/** Height of the hem side of the vest's drawing: the hip joint of the two skeletons, near enough the same. */
const HIP = '.86';
const DECL = `uniform sampler2D uC,uNm;uniform mat4 uPVp;uniform float uHasN;varying vec2 vT;flat varying int vKd;varying vec3 vP0,vB;varying float vAo;flat varying vec3 vHatC,vVestC;vec4 tC=vec4(1.),tM=vec4(.5,.5,0.,.25);float kSkin=0.;
mat3 tangP(vec3 p,vec3 n,vec2 uv){vec3 a=dFdx(p),b=dFdy(p);vec2 s=dFdx(uv),t=dFdy(uv);vec3 c=cross(b,n),d=cross(n,a),T=c*s.x+d*t.x,B=c*s.y+d*t.y;float q=max(dot(T,T),dot(B,B));return mat3(T*(q==0.?0.:inversesqrt(q)),B*(q==0.?0.:inversesqrt(q)),n);}
float soft(float a){float w=fwidth(a)*.75+.06;float c=clamp((a-.42)/w*.5+.5,0.,1.);return c;}
float line1(float x,float w){float f=fwidth(x)+1e-5;return clamp((w-abs(x))/f+.5,0.,1.);}float rough1=-1.;vec2 slope=vec2(0.);
// The vest, drawn from where a point lies on the body: lime cloth, silver tape with its stitching, a zip, pockets, a fine knitted mesh.
vec3 vest(){vec3 p=vB;float y=p.y-${HIP},x=p.x;bool bind=vT.x>.5;vec3 c=vVestC;rough1=.82;if(bind){rough1=.7;return c*vec3(.62,.6,.55);}
 float fw=max(fwidth(x),fwidth(y)),far=smoothstep(.0006,.0022,fw);vec2 q=vec2(atan(p.x,p.z)*.17,y)/.0026;q.x+=.5*mod(floor(q.y),2.);vec2 g=fract(q)-.5;float hole=(1.-smoothstep(.22,.36,length(g)))*(1.-far);c*=1.-.3*hole-.035*far;
 float t1=line1(y-.155,.026),t2=line1(y-.285,.026),brace=line1(abs(x)-.098,.025)*step(.285,y),tape=max(max(t1,t2),brace);
 float s1=min(min(abs(abs(y-.155)-.0235),abs(abs(y-.285)-.0235)),y>.31?abs(abs(abs(x)-.098)-.0225):1.);
 float front=step(0.,p.z);float zip=line1(x,.0085)*front,teeth=line1(x,.0026)*front;
 vec2 pk=vec2(abs(x)-.095,y-.085);float box=max(abs(pk.x)-.058,abs(pk.y)-.055);float seam=line1(box,.0009)+line1(pk.y-.043,.0008)*step(abs(pk.x),.058);seam=min(seam,1.)*front*(1.-tape);
 c*=1.-.35*seam;c=mix(c,c*.72,zip*(1.-teeth)*.6);
 if(tape>0.){vec2 h=vec2(atan(p.x,p.z)*.17+y,atan(p.x,p.z)*.17-y)/.0042;vec2 e=abs(fract(h)-.5);float d=smoothstep(.40,.47,max(e.x,e.y))*(1.-smoothstep(.0008,.003,fw));vec3 sv=vec3(.52,.54,.55)*(1.-.18*d);sv*=1.-.3*(line1(s1,.0006)*(1.-far*.6));c=mix(c,sv,tape);rough1=mix(rough1,.34,tape);}
 c=mix(c,vec3(.03),teeth*.85);return c;}`;
const SURF = `{tC=texture(uC,vT);tM=texture(uNm,vT);float dn=fract(ign(gl_FragCoord.xy)+uJit*7.);
 if(vKd==2){if(soft(tC.a)<=dn*.98+.01)discard;}
 kSkin=vKd==1||vKd==0?tM.b:0.;diffuseColor.rgb=tC.rgb;
 if(vKd==4){diffuseColor.rgb*=vAo;}
 if(vKd==3){diffuseColor.rgb*=.92;}
 if(vKd==5)diffuseColor.rgb=vest();
 if(vKd==6){diffuseColor.rgb=vHatC;rough1=.3;}
 if(vKd==9){diffuseColor.rgb=vec3(.022,.023,.026);rough1=.42;}
 if(vKd==8){diffuseColor.rgb=tC.rgb;rough1=vT.x<.7?.16:.75;}
 if(vKd==7){vec3 V=normalize(vViewPosition);float f=1.-abs(dot(normalize(vNormal),V));float a=.05+.8*pow(f,3.);if(a<dn)discard;diffuseColor.rgb=vec3(.30,.33,.34);rough1=.08;}
}`;
const ROUGH = `{float g=uHasN>.5?tM.a:.22;roughnessFactor=vKd==3?.07:vKd==4?.3:vKd==2?.58:mix(.86,clamp(.60-g*.45,.34,.62),kSkin);if(rough1>0.)roughnessFactor=rough1;}`;
const NORM = `if(vKd<3||vKd==4){vec3 m=vec3(tM.xy*2.-1.,0.);if(vKd==2)m.xy=vec2(0.);m.xy*=mix(1.,.8,kSkin);m.z=sqrt(max(.1,1.-dot(m.xy,m.xy)));normal=normalize(tangP(-vViewPosition,normal,vT)*m);}
 gTrans=kSkin>.4?.0001:0.;gAO=vKd==4?vAo:1.;`;
// Light that goes into skin comes out again a little way off: reddish past the edge of the shade, and less hard over small bumps.
const SKIN = `
 if(kSkin>.05&&uSunCol.g>0.&&nl>-.45){vec3 gN2=inverseTransformDirection(nonPerturbedNormal,viewMatrix);float g2=dot(nonPerturbedNormal,uSunV);float s2=sunShade(vW+gN2*.012+uSunW*.022,gN2,1.);vec3 w=vec3(.38,.2,.14);vec3 l=clamp((mix(nl,g2,.6)+w)/(1.+w),0.,1.);l=l*l*(1.+w*.35);vec3 sA=mix(vec3(sh),vec3(s2),vec3(.75,.5,.38));vec3 want=l*sA,have=vec3(max(nl,0.)*sh);reflectedLight.directDiffuse=max(reflectedLight.directDiffuse+diffuseColor.rgb*uSunCol*(want-have)*.3183*kSkin,0.);reflectedLight.directSpecular*=mix(1.,.75,kSkin);}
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
