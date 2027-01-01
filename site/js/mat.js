// The one material nearly everything wears: a sheet of surfaces, the shape's own colour, and a few patterns cut out by the shader.
import * as THREE from 'three'; import { wire, shadowMat, U, LITE } from './light.js'; import { at } from './unpack.js';
const SCALE = [1, .5, .3, .6, .3, .15, .2, 3, 4, 3, 3, 2.5, 2.5, 1, 1, 1.2, 2, .6, .25, 1.5, .1, .1, 1, .3, .03, .03, .01, .1], N = SCALE.length; // metres across each tile
export async function sheets(half = LITE) {
  const S = half ? 512 : 1024, A = new Uint8Array(S * S * 4 * N), B = new Uint8Array(S * S * 4 * N), cv = new OffscreenCanvas(S, S), cx = cv.getContext('2d', { willReadFrequently: true }); cx.globalCompositeOperation = 'copy';
  const pics = await Promise.all(Array.from({ length: N * 2 }, async (_, i) => createImageBitmap(await (await fetch(at(`tex/s/${String(i >> 1).padStart(2, '0')}${i & 1 ? 'n' : 'a'}.webp`))).blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none', resizeWidth: S, resizeHeight: S })));
  // Read each picture back through WebGL, so that the alpha stays as it was drawn.
  const gl = new OffscreenCanvas(S, S).getContext('webgl2'), t = gl.createTexture(), fb = gl.createFramebuffer(); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.bindTexture(gl.TEXTURE_2D, t); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  pics.forEach((p, i) => { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, p); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.readPixels(0, 0, S, S, gl.RGBA, gl.UNSIGNED_BYTE, (i & 1 ? B : A).subarray((i >> 1) * S * S * 4, ((i >> 1) + 1) * S * S * 4)); p.close(); }); gl.getExtension('WEBGL_lose_context')?.loseContext();
  for (const [k, d] of [['uTa', A], ['uTn', B]]) { const x = new THREE.DataArrayTexture(d, S, S, N); x.format = THREE.RGBAFormat; x.type = THREE.UnsignedByteType; x.wrapS = x.wrapT = THREE.RepeatWrapping; x.minFilter = THREE.LinearMipmapLinearFilter; x.magFilter = THREE.LinearFilter; x.generateMipmaps = true; x.anisotropy = LITE ? 4 : 12; x.needsUpdate = true; U[k].value = x; }
}
const VD = `attribute vec4 aC,aS;varying vec4 vC;varying vec3 vS;varying vec2 vT;flat varying int vL;flat varying float vH;
#ifdef USE_INSTANCING
attribute float aI;
#endif
flat varying float vI;`;
const V = `vC=aC;vT=uv;vL=int(aS.x*255.+.5);vS=vec3(aS.yz,aS.w*255.);vH=aC.a;vI=-1.;
#ifdef USE_INSTANCING
vI=aI;vH=fract(aC.a+fract(sin(dot(instanceMatrix[3].xyz,vec3(12.99,78.2,37.7)))*43758.5));
#endif
`;
// How much of a pattern is solid at a point, worked out so that it fades to an even grey far away. p in metres; f: size of a dot of the picture in metres.
const PAT = `
float bandA(float x,float w,float f){x=abs(fract(x)-.5);return clamp((w*.5-x)/max(f,1e-5)+.5,0.,1.);}
float cover(int k,vec2 p,out vec2 sl){sl=vec2(0.);vec2 fw=fwidth(p);float f=max(fw.x,fw.y);
 if(k==40){float s=.0062;vec2 q=p/s;q.x+=.5*mod(floor(q.y),2.);vec2 c=fract(q)-.5;float d=length(c)*s;float a=clamp((d-.00225)/max(f,1e-5)+.5,0.,1.);return mix(a,.52,smoothstep(.0012,.0045,f));}
 if(k==41){float s=.011;vec2 q=p/s;vec2 r=vec2(1.,1.7320508),h=r*.5;vec2 a=mod(q,r)-h,b=mod(q-h,r)-h;vec2 g=dot(a,a)<dot(b,b)?a:b;g=abs(g);float d=max(dot(g,normalize(r)),g.x);float e=clamp((d*s-.43*s)/max(f,1e-5)+.5,0.,1.);return mix(e,.27,smoothstep(.002,.008,f));}
 if(k==42){vec2 q=vec2(p.x+p.y,p.x-p.y)/.0762;vec2 w=vec2(.052);vec2 g=f*13.*vec2(1.);float a=max(bandA(q.x,w.x,g.x),bandA(q.y,w.y,g.y));return mix(a,.10,smoothstep(.012,.05,f));}
 if(k==43){float a=max(bandA(p.x/.030,.17,f/.030),bandA(p.y/.100,.06,f/.100));return mix(a,.23,smoothstep(.006,.03,f));}
 if(k==44){float a=max(bandA(p.x/.05,.08,f/.05),bandA(p.y/.10,.05,f/.10));return mix(a,.12,smoothstep(.01,.05,f));}
 if(k==45){vec2 q=p/vec2(.022,.0075);q.x+=.5*mod(floor(q.y),2.);vec2 c=abs(fract(q)-.5)*vec2(.022,.0075);float d=max(c.x-.0085,c.y-.0021);float a=clamp(d/max(f,1e-5)+.5,0.,1.);return mix(a,.55,smoothstep(.0015,.006,f));}
 return 1.;}`;
const FD = `uniform highp sampler2DArray uTa,uTn;uniform sampler2D uTl,uAct;uniform vec2 uActN;uniform vec4 uPulse;varying vec4 vC;varying vec3 vS;varying vec2 vT;flat varying int vL;flat varying float vH;flat varying float vI;
const float SC[${N}]=float[${N}](${SCALE.map(s => (1 / s).toFixed(5)).join(',')});vec4 tA=vec4(.5),tN=vec4(.5,.5,1.,.5);float eM=0.;vec3 eC=vec3(1.);
mat3 tang(vec3 p,vec3 n,vec2 uv){vec3 a=dFdx(p),b=dFdy(p);vec2 s=dFdx(uv),t=dFdy(uv);vec3 c=cross(b,n),d=cross(n,a),T=c*s.x+d*t.x,B=c*s.y+d*t.y;float q=max(dot(T,T),dot(B,B));return mat3(T*(q==0.?0.:inversesqrt(q)),B*(q==0.?0.:inversesqrt(q)),n);}
${PAT}`;
const SURF = `
 {vec3 lin=vC.rgb*vC.rgb*(vC.rgb*.305306+.682171)+vC.rgb*.0125229;diffuseColor.rgb=lin;
 if(vL<40){float k=SC[vL];vec3 q=vec3(vT*k,float(vL));tA=texture(uTa,q);tN=texture(uTn,q);diffuseColor.rgb*=tA.rgb*2.;
  if(vL>=7&&vL<=12){vec3 b=texture(uTa,vec3(mat2(.8,.6,-.6,.8)*vT*k*.137+.3,float(vL))).rgb,c=texture(uTa,vec3(mat2(.6,-.8,.8,.6)*vT*k*.61+.7,float(vL))).rgb;float q=vL==7?.5:vL==9?.7:.85;diffuseColor.rgb=lin*(1.+((tA.rgb-.5)*1.1+(c-.5)*.7+(b-.5)*.8)*q);}}
 else if(vL<50){vec2 sl;float c=cover(vL,vT,sl);float j=fract(ign(gl_FragCoord.xy)+uJit*7.);if(c<=j*.998+.001)discard;}
 else if(vL==60){vec4 l=texture(uTl,vT);if(l.a<.35)discard;diffuseColor.rgb*=l.rgb;}
 #ifdef SHEEN_DUST
 #endif
 diffuseColor.rgb=min(diffuseColor.rgb,vec3(.94));}`;
const ROUGH = `roughnessFactor=clamp(vS.x+(tA.a-.5)*1.1,.04,1.);`, METAL = `metalnessFactor=vL==3?vS.y*.6:vS.y;`;
const NORM = `if(vL<40){vec3 m=vec3(tN.xy*2.-1.,0.);m.z=sqrt(max(.05,1.-dot(m.xy,m.xy)));float fade=1.;normal=normalize(tang(-vViewPosition,normal,vT)*m);gAO=tN.z;}`;
// Lamps: 0..127 steady; above that a pattern of blinking, 8 to each kind. uAct gives each rack its own load, so that a whole hall can beat together.
const EMIT = `{float e=vS.z;float load=.6;vec3 tint=vec3(0.);if(vI>=0.&&uActN.x>1.){vec4 a=texelFetch(uAct,ivec2(int(vI)%int(uActN.x),int(vI)/int(uActN.x)),0);load=a.a;tint=a.rgb;}
 if(e>=127.5){int k=int((e-127.5)/8.);float s=mod(e-128.,8.)/7.,h=vH*61.,T=uTime;float b=1.;
  if(k==2){b=step(.42,fract(sin(floor(T*(7.+5.*vH)+h)*91.7)*43758.5))*(.25+.75*load);}
  else if(k==3){b=.35+.65*smoothstep(.0,.25,sin(T*2.2+h));}
  else if(k==4){b=load*(.75+.25*step(.3,fract(sin(floor(T*11.+h)*37.7)*9758.5)));}
  else if(k==5){b=step(.985,vH);}
  else if(k==6){b=.7+.3*sin(T*.9+vT.x*3.+vT.y*2.);}
  else if(k==7){b=.15+.85*load;}
  eM=s*s*26.*b;}
 else if(e>0.){float q=e/127.;eM=q*q*40.;}
 vec3 base=vL==60?diffuseColor.rgb*1.1:diffuseColor.rgb;totalEmissiveRadiance=base*eM*uLit;diffuseColor.rgb*=eM>.5?.25:1.;
 if(dot(tint,vec3(1.))>0.)totalEmissiveRadiance+=tint*(.012+.11*pow(1.-abs(dot(normalize(vViewPosition),normal)),4.));}`;
const mk = (o = {}) => wire(new THREE.MeshStandardMaterial({ roughness: .5, metalness: 0, ...o }), { key: 'surf' + (o.side || 0), vdecl: VD, vert: V, decl: FD, surf: SURF, rough: ROUGH, metal: METAL, norm: NORM, emit: EMIT });
export const surface = mk(), surface2 = mk({ side: THREE.DoubleSide });
/** One copy for each sheet of labels. */
export function surfaceWith(labels, two) { const m = mk(two ? { side: THREE.DoubleSide } : {}); const f = m.onBeforeCompile; m.onBeforeCompile = (s) => { f(s); s.uniforms.uTl = { value: labels }; }; m.userData.tex = [labels]; return m; }
export const surfaceShadow = shadowMat({ vdecl: 'attribute vec4 aS;flat varying int vL;', vert: 'vQ=uv;vL=int(aS.x*255.+.5);', fdecl: 'flat varying int vL;' + PAT, frag: 'if(vL>=50)discard;if(vL>=40){vec2 s;if(cover(vL,vQ,s)<ign(gl_FragCoord.xy))discard;}' });
