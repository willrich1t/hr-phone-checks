/* ============================================================================
   HYPE RIVALS: the GPU kit, building blocks for looks beyond today's board (match renderer wave, goal item 7,
   "headroom", 12 Dec 2026). LAB ONLY: nothing in the game loads this file. A block enters the board only after the
   owner approves a look drawn with it, and then through plan D5 (a layer with its own blend draws into its own target,
   parity proving any shortcut). It is never a D17 step: headroom adds look, it never lowers one.
   Doc: docs/specs/2026-12-11-match-renderer/headroom-kit.md.

   Four blocks on the trimmed engine's own exports (HypeRivalsPixi, js/vendor/pixi-8.23.0.min.js): no Filter system,
   no eval, no WebAssembly, WebGL 2 and WebGL 1, no allocation in a frame's draw path.
   - kit.particles(): GPU particles. A particle is written once, when it is emitted, and its whole flight is computed
     in the vertex shader from its spawn time, seed and velocity (drag, gravity, sway, spin, flutter, fade). A frame
     costs one clock uniform and one draw for the layer. Instanced where the context has it (WebGL 2, or WebGL 1 with
     ANGLE_instanced_arrays), four vertices a particle otherwise. Looping particles (dust, embers, fireflies) cost the
     CPU nothing after they are written.
   - kit.lights(): additive procedural lights: radial lights, floor pools, cone spotlights whose origin is off frame,
     sheen bands. Sweeps and flicker run in the shader; all of a layer's lights are one draw. relight() dims the board
     and lets the lights bring it back (a light map multiplied over the scene).
   - kit.glow(): a glow layer. What is drawn into it (particles, lights) gets a soft halo: drawn again at half the
     screen's density, blurred with a dual-filter (Kawase) chain at 1/4 and 1/8, added back over the scene. The halo
     never takes the board or the performers.
   - kit.post(): the shader kit, one pass over the finished scene: grade (exposure, contrast, saturation, warmth),
     vignette, shockwave ripples, heat haze, zoom punch and flash. With nothing on, the scene draws straight to the
     screen and the pass costs nothing; a grade that only darkens is one multiply inside the scene's render.
   - SHAPE.GLINT: a mote that draws its own soft halo in its shader, for sparse glowing things (fireflies): the look of
     the glow layer for a few dozen points without its passes.
   Reduce Motion (D-162: it takes decoration only): particles draw nothing, sweeps and flicker stand still, ripples,
   haze, zoom and flash are off; grades, still lights and halos stay.

   Units: a layer draws in the stage's units (CSS pixels in the demo, the Stage's own in the game) through the global
   projection PixiJS hands every render, so it lands right on the screen and in a render texture alike.
   ========================================================================== */
(function(){
'use strict';
const VERSION=1;

/* ---- GLSL ----
   PixiJS compiles a program without "#version 300 es" as GLSL ES 1.00 on WebGL 1 and 2 alike, mapping in, out, texture
   and finalColor (its addProgramDefines), so one text serves both contexts. */

const SHAPE=Object.freeze({SOFT:0,STAR:1,CONFETTI:2,COIN:3,STREAK:4,RING:5,MOTE:6,GLINT:7});
const LOOP=16;
/* the glow chain's blur in device pixels (GlowLayer at scale 0.5: two dual-filter steps down and two up), whatever the
   density: the sigma a particle layer's halo option draws with unless told */
const GLOW_SIGMA=8.5;

const PART_VERTEX=`in vec2 aCorner;
in vec4 aA;
in vec4 aB;
in vec4 aC;
in vec4 aD;
in vec4 aColor;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
uniform vec4 uClock;
#ifdef HALO
uniform vec4 uHalo;
out vec4 vHalo;
#endif
out vec2 vUV;
out vec4 vColor;
out vec4 vShape;
void main(void){
  float code=aD.w;
  float loop=step(15.5,code);
  float shape=code-16.0*loop;
  float life=aA.w;
  float age=uClock.x-aA.z;
  if(loop>0.5&&age>=0.0)age=mod(age,life);
  if(age<0.0||age>life){gl_Position=vec4(2.0,2.0,2.0,1.0);vUV=vec2(0.0);vColor=vec4(0.0);vShape=vec4(0.0);return;}
  float k=aB.w;
  float e=exp(-k*age);
  float m=k>0.0001?(1.0-e)/k:age;
  float g=k>0.0001?(age-m)/k:0.5*age*age;
  vec2 p=aA.xy+aB.xy*m+vec2(0.0,aB.z*g);
  float seed=aD.x;
  p.x+=aD.y*sin(seed*6.2831853+age*(1.7+seed*2.3));
  float u=age/life;
  float size=mix(aC.x,aC.y,u);
  vec2 c=aCorner;
  float shade=1.0;
  vec2 ax;
  vec2 ay;
  vec2 hw=vec2(size);
  if(shape>3.5&&shape<4.5){
    vec2 v=aB.xy*e+vec2(0.0,aB.z*m);
    float sp=length(v);
    ax=sp>0.001?v/sp:vec2(1.0,0.0);
    ay=vec2(-ax.y,ax.x);
    hw=vec2(size*(1.0+sp*aC.w),size*0.22);
    c=c*hw;
  }else{
    float ang=aC.z+aC.w*age;
    float cs=cos(ang);
    float sn=sin(ang);
    ax=vec2(cs,sn);
    ay=vec2(-sn,cs);
    float flip=aD.z>0.0?cos(aD.z*age+seed*6.2831853):1.0;
    shade=abs(flip);
    float grow=shape>6.5?3.5:1.0;
    c=vec2(c.x*size*flip*grow,c.y*size*grow);
  }
  vUV=aCorner;
#ifdef HALO
  /* THE HALO IN THE PARTICLE'S OWN DRAW: what the glow chain (GlowLayer) adds round each particle it is given (the
     particle drawn at half density, blurred by about uHalo.y device pixels, added at uHalo.x), as one gaussian of the
     particle's own energy, so a look needs no glow pass. The shape's energy, centre and spread in its own square
     (q, -1 to 1 across) are the formulas' integrals: the star's as the glow's source drew it (at half density its rays
     are twice as wide), the streak's and the ring's exact. The quad grows to hold three sigmas of it. */
  {
    vec2 h=max(hw*uClock.z,vec2(0.001));
    float sg=uHalo.y;
    vec2 g=vec2(1.0);
    if(shape>4.5){
      float st2=(sg/h.x)*(sg/h.x)+0.0061728;
      vHalo=vec4(uHalo.x*sqrt(0.0061728/st2),0.5/st2,0.5/st2,0.8);
      g=vec2(max(1.0,0.8+3.0*sqrt(st2)));
    }else{
      float E=1.5;float mx=0.2639;vec2 vr=vec2(0.1609,0.2);
      if(shape<1.5){float k=0.175*h.x;E=0.845*(0.2244+4.0*(1.0-exp(-k))/max(k,0.001));vr=vec2(0.055+0.4/(k+1.3));mx=0.0;}
      vec2 s2=(sg/h)*(sg/h)+vr;
      vHalo=vec4(uHalo.x*E/(6.2831853*sqrt(s2.x*s2.y)),0.5/s2.x,0.5/s2.y,mx);
      g=max(vec2(1.0),vec2(abs(mx),0.0)+3.0*sqrt(s2));
    }
    c*=g;
    vUV=aCorner*g;
  }
#endif
  p+=ax*c.x+ay*c.y;
  mat3 mt=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((mt*vec3(p,1.0)).xy,0.0,1.0);
  float fade=smoothstep(0.0,0.06,u)*(1.0-smoothstep(0.72,1.0,u));
  float tw=shape>5.5?0.55+0.45*sin(age*(2.0+seed*4.0)+seed*40.0):1.0;
  float a=aColor.a*fade*tw*uClock.w;
  vColor=vec4(aColor.rgb*a,a);
  vShape=vec4(shape,size*uClock.z,shade,seed);
}`;

/* Every shape is drawn by its formula at the pixel it lands on, so it is crisp at any density (no sprite texture to
   enlarge); edges are anti-aliased over one device pixel from the particle's size in device pixels (vShape.y). */
const PART_FRAGMENT=`in vec2 vUV;
in vec4 vColor;
in vec4 vShape;
#ifdef HALO
in vec4 vHalo;
#endif
void main(void){
  vec2 q=vUV;
  float s=vShape.x;
  float px=max(vShape.y,1.0);
  float a=0.0;
  vec3 tint=vec3(1.0);
  vec3 spec=vec3(0.0);
  if(s<0.5){
    float r2=dot(q,q);
    a=max(0.0,1.0-r2);
    a*=a;
  }else if(s<1.5){
    vec2 b=abs(q);
    float core=exp(-dot(q,q)*14.0);
    float rays=exp(-b.x*px*0.35)*max(0.0,1.0-b.y)+exp(-b.y*px*0.35)*max(0.0,1.0-b.x);
    a=min(1.0,core+rays);
  }else if(s<2.5){
    vec2 b=abs(q)-vec2(1.0,0.5);
    float d=max(b.x,b.y)*px*0.5;
    a=clamp(0.5-d,0.0,1.0);
    tint=vec3(0.5+0.5*vShape.z);
  }else if(s<3.5){
    float r=length(q);
    a=clamp((1.0-r)*px*0.5+0.5,0.0,1.0);
    float rim=smoothstep(0.66,0.78,r);
    tint=vec3((0.72+0.4*vShape.z)*(1.0-0.3*rim));
    float band=q.x*0.7+q.y*0.7;
    spec=vec3(smoothstep(0.82,1.0,vShape.z)*exp(-band*band*10.0)*0.8);
  }else if(s<4.5){
    a=smoothstep(-1.0,0.5,q.x)*(1.0-smoothstep(0.75,1.0,q.x))*max(0.0,1.0-q.y*q.y);
  }else if(s<5.5){
    float x=(length(q)-0.8)*9.0;
    a=exp(-x*x);
  }else if(s<6.5){
    a=exp(-dot(q,q)*5.0);
  }else{
    float d2=dot(q,q);
    float r2=d2*12.25;
    a=exp(-r2*5.0)+0.22*exp(-r2*0.55)*(1.0-d2);
  }
#ifdef HALO
  a*=step(max(abs(q.x),abs(q.y)),1.0);
  float hl;
  if(s>4.5){float d=length(q)-vHalo.w;hl=vHalo.x*exp(-d*d*vHalo.y);}
  else{float dx=q.x-vHalo.w;hl=vHalo.x*exp(-dx*dx*vHalo.y-q.y*q.y*vHalo.z);}
  finalColor=vec4(vColor.rgb*tint+spec*vColor.a,vColor.a)*a+vColor*hl;
#else
  finalColor=vec4(vColor.rgb*tint+spec*vColor.a,vColor.a)*a;
#endif
}`;

/* Lights. kind 0 radial, 1 cone from an origin, 2 pool (a squashed radial with a firmer edge), 3 sheen band. */
const LIGHT_VERTEX=`in vec2 aCorner;
in vec4 aL0;
in vec4 aL1;
in vec4 aL2;
in vec4 aL3;
in vec4 aColor;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
uniform vec4 uClock;
out vec2 vLocal;
out vec4 vInfo;
out vec4 vColor;
void main(void){
  float kind=aL1.w;
  float t=uClock.x;
  float on=aL3.z>0.0?clamp((t-aL3.y)/aL3.z,0.0,1.0):1.0;
  float ang=aL0.z+aL2.x*sin(aL2.y*t*uClock.y+aL2.z);
  float fl=aL2.w*uClock.y;
  float flick=1.0-fl*(0.5+0.5*sin(t*19.0+aL2.z*7.0))*(0.5+0.5*sin(t*6.1+aL2.z*3.0));
  vec2 dir=vec2(-sin(ang),cos(ang));
  vec2 per=vec2(dir.y,-dir.x);
  float L=aL0.w;
  vec2 p;
  vec2 loc;
  vec4 info=vec4(kind,aL1.x,aL1.y,L);
  if(kind<0.5||(kind>1.5&&kind<2.5)){
    float sq=kind<0.5?1.0:aL1.x;
    loc=vec2(aCorner.x*2.0-1.0,aCorner.y);
    p=aL0.xy+vec2(loc.x*L,loc.y*L*sq);
  }else if(kind<1.5){
    float grow=L*tan(aL1.x);
    float w=(aL3.x+aCorner.x*grow)*(1.0+aL1.y*2.0);
    loc=vec2(aCorner.x,aCorner.y*w);
    p=aL0.xy+dir*(aCorner.x*L)+per*loc.y;
    info.y=grow;
    info.w=aL3.x;
  }else{
    loc=vec2(aCorner.x,aCorner.y*0.5+0.5);
    p=aL0.xy+vec2(loc.x*L,loc.y*aL3.x);
    float cyc=fract(t*aL2.y*max(uClock.y,0.0)+aL2.z);
    info.y=cyc;
    info.w=aL3.x/L;
  }
  mat3 mt=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((mt*vec3(p,1.0)).xy,0.0,1.0);
  vLocal=loc;
  vInfo=info;
  float a=aColor.a*aL1.z*on*flick*uClock.w;
  if(kind>2.5)a*=uClock.y;
  vColor=vec4(aColor.rgb*a,a);
}`;
const LIGHT_FRAGMENT=`in vec2 vLocal;
in vec4 vInfo;
in vec4 vColor;
void main(void){
  float kind=vInfo.x;
  float a;
  if(kind<0.5){
    float r2=dot(vLocal,vLocal);
    a=max(0.0,1.0-r2);
    a=a*a*a;
  }else if(kind<1.5){
    float s=vLocal.x;
    float w=vInfo.w+s*vInfo.y;
    float t=abs(vLocal.y)/max(w,0.001);
    float soft=max(vInfo.z,0.001);
    float edge=1.0-smoothstep(1.0-soft,1.0+soft,t);
    float reach=smoothstep(0.0,0.06,s)*(1.0-smoothstep(0.45,1.0,s));
    a=edge*reach*(0.7+0.3*(1.0-min(t*t,1.0)));
  }else if(kind<2.5){
    float r=length(vLocal);
    a=1.0-smoothstep(1.0-max(vInfo.z,0.001),1.0,r);
    a*=0.55+0.45*(1.0-r*r);
  }else{
    float x=vLocal.x+(1.0-vLocal.y)*vInfo.w*0.6;
    float pos=vInfo.y*2.2-0.6;
    float d=(x-pos)/max(vInfo.z,0.001);
    a=exp(-d*d);
  }
  finalColor=vColor*a;
}`;

/* A picture drawn over the stage's rectangle (the glow's halo, the light map): stage units, the global projection. */
const BLIT_VERTEX=`in vec2 aPosition;
in vec2 aUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
out vec2 vUV;
void main(void){
  mat3 mt=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((mt*vec3(aPosition,1.0)).xy,0.0,1.0);
  vUV=aUV;
}`;
const BLIT_FRAGMENT=`in vec2 vUV;
uniform sampler2D uTexture;
uniform vec4 uTint;
void main(void){
  finalColor=texture(uTexture,vUV)*uTint;
}`;

/* The post pass when its grade only darkens (exposure, warmth, vignette; every channel's factor at most 1): a multiply
   over the stage drawn at the end of the scene's own render, so no render texture and no full-screen fetch. */
const MUL_FRAGMENT=`in vec2 vUV;
uniform vec4 uMul;
uniform vec4 uFx;
uniform vec4 uShape;
void main(void){
  vec2 v=(vUV-0.5)*vec2(uShape.x,1.0)*1.25;
  float k=mix(1.0,1.0-smoothstep(0.35,0.95,length(v)),uFx.x);
  finalColor=vec4(uMul.rgb*k,1.0);
}`;

/* A pass between render textures, or from one to the screen: a quad in clip space. uPass.x is +1 into a render
   texture (rows as an image's, top first) and -1 onto the screen (GL's rows, bottom first), so vUV's v is 0 at the
   top of the picture either way. */
const PASS_VERTEX=`in vec2 aPos;
uniform vec4 uPass;
out vec2 vUV;
void main(void){
  vUV=aPos;
  vec2 c=aPos*2.0-1.0;
  gl_Position=vec4(c.x,c.y*uPass.x,0.0,1.0);
}`;
/* Dual filter (Kawase) blur, down and up: uPass.zw is half a source texel. */
const DOWN_FRAGMENT=`in vec2 vUV;
uniform sampler2D uTexture;
uniform vec4 uPass;
void main(void){
  vec2 h=uPass.zw;
  vec4 s=texture(uTexture,vUV)*4.0;
  s+=texture(uTexture,vUV-h);
  s+=texture(uTexture,vUV+h);
  s+=texture(uTexture,vUV+vec2(h.x,-h.y));
  s+=texture(uTexture,vUV-vec2(h.x,-h.y));
  finalColor=s*0.125;
}`;
const UP_FRAGMENT=`in vec2 vUV;
uniform sampler2D uTexture;
uniform vec4 uPass;
void main(void){
  vec2 h=uPass.zw;
  vec4 s=texture(uTexture,vUV+vec2(-h.x*2.0,0.0));
  s+=texture(uTexture,vUV+vec2(-h.x,h.y))*2.0;
  s+=texture(uTexture,vUV+vec2(0.0,h.y*2.0));
  s+=texture(uTexture,vUV+vec2(h.x,h.y))*2.0;
  s+=texture(uTexture,vUV+vec2(h.x*2.0,0.0));
  s+=texture(uTexture,vUV+vec2(h.x,-h.y))*2.0;
  s+=texture(uTexture,vUV+vec2(0.0,-h.y*2.0));
  s+=texture(uTexture,vUV+vec2(-h.x,-h.y))*2.0;
  finalColor=s/12.0;
}`;

/* The post pass. Three programs from one text: GRADE (one fetch: grade, vignette, flash), WARP (ripples and haze move
   the fetch) and ZOOM (WARP plus a radial blur of 10 fetches toward the punch's centre, only while a punch runs). */
const POST_FRAGMENT=`in vec2 vUV;
uniform sampler2D uTexture;
uniform vec4 uGrade;
uniform vec4 uFx;
uniform vec4 uFlash;
uniform vec4 uRip0;
uniform vec4 uRip1;
uniform vec4 uShape;
uniform vec4 uHaze;
uniform vec4 uClock;
vec3 grade(vec3 c){
  c*=uGrade.x;
  c=(c-0.5)*uGrade.y+0.5;
  float l=dot(c,vec3(0.2126,0.7152,0.0722));
  c=mix(vec3(l),c,uGrade.z);
  c*=vec3(1.0+uGrade.w*0.09,1.0+uGrade.w*0.01,1.0-uGrade.w*0.1);
  return c;
}
#ifdef WARP
vec2 ripple(vec2 uv,vec4 R,inout float glint){
  if(R.w<=0.0)return vec2(0.0);
  vec2 d=(uv-R.xy)*vec2(uShape.x,1.0);
  float r=length(d);
  float x=(r-R.z)/uShape.y;
  float band=exp(-x*x);
  glint+=band*R.w*6.0;
  vec2 n=r>0.0001?d/r:vec2(0.0);
  return n*(-x*band*R.w)/vec2(uShape.x,1.0);
}
#endif
void main(void){
  vec2 uv=vUV;
  float glint=0.0;
#ifdef WARP
  uv+=ripple(vUV,uRip0,glint);
  uv+=ripple(vUV,uRip1,glint);
  if(uFx.w>0.0){
    vec2 hz=smoothstep(uHaze.xy,uHaze.xy+vec2(0.04,0.08),vUV)*(1.0-smoothstep(uHaze.zw-vec2(0.04,0.02),uHaze.zw,vUV));
    float m=hz.x*hz.y*smoothstep(uHaze.y,uHaze.w,vUV.y);
    float t=uClock.x;
    uv.x+=sin(vUV.y*95.0-t*7.0)*sin(vUV.x*40.0+t*3.1)*uFx.w*0.004*m;
    uv.y+=sin(vUV.y*60.0-t*5.0)*uFx.w*0.003*m;
  }
#endif
#ifdef ZOOM
  vec2 dz=(uv-uShape.zw)*uFx.z*0.012;
  vec4 c=vec4(0.0);
  for(int i=0;i<10;i++){c+=texture(uTexture,uv-dz*float(i));}
  c*=0.1;
#else
  vec4 c=texture(uTexture,uv);
#endif
  vec3 col=grade(c.rgb);
  col+=vec3(glint*0.35);
  vec2 v=(vUV-0.5)*vec2(uShape.x,1.0)*1.25;
  col*=mix(1.0,1.0-smoothstep(0.35,0.95,length(v)),uFx.x);
  col+=uFlash.rgb*uFx.y;
  finalColor=vec4(col,1.0);
}`;

/* ---- helpers ---- */
const clamp01=v=>v<0?0:v>1?1:v;
/* a small fast generator with a seed, so a scene's emissions are the same every run (the lab compares arms) */
function rng(seed){let s=seed>>>0||1;return ()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
const span=(r,v)=>Array.isArray(v)?v[0]+(v[1]-v[0])*r():(v||0);
/* 0xRRGGBB and an alpha 0 to 1, as the four bytes unorm8x4 reads (r first in memory) */
function rgba(hex,a){
  const r=(hex>>16)&255,g=(hex>>8)&255,b=hex&255,al=Math.round(clamp01(a==null?1:a)*255);
  return (r|(g<<8)|(b<<16)|(al<<24))>>>0;
}

/* ---- the GPU timer: EXT_disjoint_timer_query(_webgl2), where the browser gives it (desktop Chrome does; most phone
   browsers do not). One query a block a frame, never nested; results are read frames later and thrown away when the
   GPU reports a disjoint period. ms(name) is a rolling mean, or -1 with no timer. ---- */
class GpuTimer{
  constructor(gl,gl2){
    this.gl=gl;this.gl2=gl2;
    this.ext=gl2?gl.getExtension('EXT_disjoint_timer_query_webgl2'):gl.getExtension('EXT_disjoint_timer_query');
    this.on=!!this.ext;this.open=null;this.pending=[];this.free=[];this.sums=new Map();this.seen=new Map();this.tick=0;this.epoch=0;
  }
  /* answers true when it opened a query: only that caller ends it (a layer drawn inside the glow's pass is timed as
     the glow's) */
  begin(name){
    if(!this.on||this.open)return false;
    const gl=this.gl,x=this.ext;
    const q=this.free.pop()||(this.gl2?gl.createQuery():x.createQueryEXT());
    if(!q)return false;
    if(this.gl2)gl.beginQuery(x.TIME_ELAPSED_EXT,q);else x.beginQueryEXT(x.TIME_ELAPSED_EXT,q);
    this.open={q,name,epoch:this.epoch};
    return true;
  }
  end(){
    if(!this.open)return;
    const gl=this.gl,x=this.ext;
    if(this.gl2)gl.endQuery(x.TIME_ELAPSED_EXT);else x.endQueryEXT(x.TIME_ELAPSED_EXT);
    this.pending.push(this.open);this.open=null;
  }
  /* once a frame, after the frame's draws */
  collect(){
    this.tick++;
    if(!this.on||this.pending.length===0)return;
    const gl=this.gl,x=this.ext;
    const disjoint=gl.getParameter(x.GPU_DISJOINT_EXT);
    let i=0;
    for(;i<this.pending.length;i++){
      const p=this.pending[i];
      const ready=this.gl2?gl.getQueryParameter(p.q,gl.QUERY_RESULT_AVAILABLE):x.getQueryObjectEXT(p.q,x.QUERY_RESULT_AVAILABLE_EXT);
      if(!ready)break;
      /* a query begun before the last reset() belongs to what was drawing then: let go unread */
      if(!disjoint&&p.epoch===this.epoch){
        const ns=this.gl2?gl.getQueryParameter(p.q,gl.QUERY_RESULT):x.getQueryObjectEXT(p.q,x.QUERY_RESULT_EXT);
        const a=this.sums.get(p.name);
        if(a){a[0]+=ns/1e6;a[1]++;}else this.sums.set(p.name,[ns/1e6,1]);
        this.seen.set(p.name,this.tick);
      }
      this.free.push(p.q);
    }
    if(i>0)this.pending.splice(0,i);
    /* a GPU far behind (the cloud's software one): the oldest waits are let go, never the whole queue */
    while(this.pending.length>192){const p=this.pending.shift();if(this.gl2)gl.deleteQuery(p.q);else x.deleteQueryEXT(p.q);}
  }
  /* the mean since the last reset(); a block not timed in the last 60 frames has no time (it is not drawing) */
  ms(name){const a=this.sums.get(name);return a==null||this.tick-(this.seen.get(name)||0)>60?-1:a[0]/a[1];}
  /* a new reading: what was asked before this (the cloud's GPU answers seconds late) is not counted */
  reset(){this.epoch++;this.sums.clear();this.seen.clear();}
  lost(){this.open=null;this.pending.length=0;this.free.length=0;}
}

/* ============================================================================
   The kit: one a renderer. kit.time(nowMs) once a frame before its renders; kit.frame holds that frame's counts.
   ========================================================================== */
class Kit{
  constructor(P,renderer,options){
    const o=options||{};
    this.P=P;this.renderer=renderer;this.gl=renderer.gl;
    this.gl2=renderer.context.webGLVersion===2;
    this.instancing=this.gl2||!!renderer.context.extensions.vertexAttribDivisorANGLE;
    this.reduceMotion=o.reduceMotion===true;
    this.t0=typeof o.epochMs==='number'?o.epochMs:performance.now();
    this.now=0;
    this.frame={draws:0,instances:0,passes:0,uploads:0,uploadBytes:0,targets:0};this.targetsMade=0;
    this.timer=new GpuTimer(this.gl,this.gl2);
    this.timing=o.timing!==false;
    this.layers=[];
    /* the stage's size in its units and its density, for the quads over the stage and the passes' targets */
    this.w=Math.max(1,renderer.screen.width);this.h=Math.max(1,renderer.screen.height);this.res=renderer.resolution||1;this.size=1;
    this.state={normal:this._state('normal'),add:this._state('add'),multiply:this._state('multiply'),none:this._state('none',false)};
    /* the clip-space quad of every pass */
    this.passBuf=new P.Buffer({data:new Float32Array([0,0,1,0,1,1,0,1]),usage:P.BufferUsage.VERTEX});
    this.quadIdx=new P.Buffer({data:new Uint16Array([0,1,2,0,2,3]),usage:P.BufferUsage.INDEX});
    this.passGeom=new P.Geometry({attributes:{aPos:{buffer:this.passBuf,format:'float32x2'}},indexBuffer:this.quadIdx,topology:'triangle-list'});
    /* the stage rectangle (the glow's halo and the light map are drawn over it) */
    this.blitData=new Float32Array(16);
    this.blitBuf=new P.Buffer({data:this.blitData,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    this.blitGeom=new P.Geometry({attributes:{aPosition:{buffer:this.blitBuf,format:'float32x2',stride:16,offset:0},aUV:{buffer:this.blitBuf,format:'float32x2',stride:16,offset:8}},indexBuffer:this.quadIdx,topology:'triangle-list'});
    this._blitRect();
    this.local=new P.UniformGroup({uTransformMatrix:{value:new P.Matrix(),type:'mat3x3<f32>'}});
    this.passUniforms=new P.UniformGroup({uPass:{value:new Float32Array([1,0,0,0]),type:'vec4<f32>'}});
    this.blitUniforms=new P.UniformGroup({uTint:{value:new Float32Array([1,1,1,1]),type:'vec4<f32>'}});
    this.programs={};
    this.blitShader=this._shader('blit',BLIT_VERTEX,BLIT_FRAGMENT,{localUniforms:this.local,blit:this.blitUniforms,uTexture:P.Texture.WHITE.source});
    this.downShader=this._shader('kawase-down',PASS_VERTEX,DOWN_FRAGMENT,{pass:this.passUniforms,uTexture:P.Texture.WHITE.source});
    this.upShader=this._shader('kawase-up',PASS_VERTEX,UP_FRAGMENT,{pass:this.passUniforms,uTexture:P.Texture.WHITE.source});
    /* one reusable options object for each kind of call, so a frame allocates nothing */
    this.drawOpts={geometry:null,shader:null,state:null,size:6,start:0,instanceCount:1};
    this.passRoot=new P.Container();
    this.passJob=null;
    this.passRoot.addChild(new P.RenderContainer({render:r=>this._runPass(r)}));
    this.renderOpts={container:this.passRoot,target:null,clear:true,clearColor:[0,0,0,0]};
  }
  _state(mode,blend){const s=new this.P.State();s.blend=blend!==false;s.blendMode=mode;s.culling=false;s.depthTest=false;return s;}
  _shader(name,vertex,fragment,resources){
    const P=this.P;
    const program=this.programs[name]||(this.programs[name]=new P.GlProgram({name:'hr-kit-'+name,vertex,fragment,preferredVertexPrecision:'highp',preferredFragmentPrecision:'highp'}));
    return new P.Shader({glProgram:program,resources});
  }
  _blitRect(){
    const d=this.blitData,w=this.w,h=this.h;
    d.set([0,0,0,0, w,0,1,0, w,h,1,1, 0,h,0,1]);
    this.blitBuf.update();
  }
  /* once a frame, before the frame's renders */
  time(nowMs){
    /* a frame's time can be a little before the kit was made (requestAnimationFrame hands the frame's start): never
       before the kit's own start */
    this.now=Math.max(this.now,(nowMs-this.t0)/1000);
    const f=this.frame;f.draws=0;f.instances=0;f.passes=0;f.uploads=0;f.uploadBytes=0;f.targets=0;
    const r=this.renderer,w=Math.max(1,r.screen.width),h=Math.max(1,r.screen.height),res=r.resolution||1;
    if(w!==this.w||h!==this.h||res!==this.res){this.w=w;this.h=h;this.res=res;this.size++;this._blitRect();for(const l of this.layers)l._resize?.();}
  }
  /* once a frame, after its renders: GPU timings come back here */
  collect(){if(this.timing)this.timer.collect();}
  /* A draw of the kit's own, inside a render (r is the renderer PixiJS hands a RenderContainer). */
  _draw(r,geometry,shader,state,size,instances){
    const o=this.drawOpts;
    shader.groups[100]=r.globalUniforms.bindGroup;
    o.geometry=geometry;o.shader=shader;o.state=state;o.size=size;o.start=0;o.instanceCount=instances;
    r.encoder.draw(o);
    this.frame.draws++;
  }
  /* A pass: shader over the whole of target (a RenderTexture, or null for the screen), as its own render. */
  pass(shader,state,target,clear){
    const o=this.renderOpts;
    this.passJob=shader;this.passState=state;
    const u=this.passUniforms.uniforms.uPass;
    u[0]=target?1:-1;
    o.target=target||this.renderer.view.renderTarget;o.clear=clear!==false;
    if(target){o.clearColor=PASS_CLEAR;}else{o.clearColor=SCREEN_CLEAR;}
    this.renderer.render(o);
    this.passJob=null;
    this.frame.passes++;
  }
  _runPass(r){
    const s=this.passJob;if(!s)return;
    this._draw(r,this.passGeom,s,this.passState,6,1);
  }
  /* A render texture over the stage at a share of its density (its units stay the stage's, so a layer draws into it
     as onto the screen). Whether a target still fits is asked of kit.size (the stage's size and density when it was
     made), never of the texture's width: PixiJS rounds the pixels when it binds the target, so on a screen whose CSS
     width times the density is not whole (375 x 1.5, 374 x 1.625) the width reads back as 374.15 and a check against
     it made the targets again every frame (the owner's Nubia, 12 Dec). */
  target(scale){
    const P=this.P;
    this.frame.targets++;this.targetsMade++;
    return P.RenderTexture.create({width:this.w,height:this.h,resolution:this.res*scale,antialias:false});
  }
  /* Programs compiled and drawn once each, into a 4x4 target, before they are needed (rivals-shader-warm-off-screen:
     weak Android web views ANR'd on first-use compiles). Call while the match is searched for. */
  warm(){
    const P=this.P,rt=P.RenderTexture.create({width:4,height:4,resolution:1}),timing=this.timing;
    this.timing=false;
    try{
      this.pass(this.downShader,this.state.none,rt,true);
      this.pass(this.upShader,this.state.none,rt,true);
      for(const l of this.layers)l._warm?.(rt);
    }finally{rt.destroy(true);this.timing=timing;}
  }
  particles(options){const l=new ParticleLayer(this,options||{});this.layers.push(l);return l;}
  lights(options){const l=new LightLayer(this,options||{});this.layers.push(l);return l;}
  glow(options){const l=new GlowLayer(this,options||{});this.layers.push(l);return l;}
  post(options){const l=new PostPass(this,options||{});this.layers.push(l);return l;}
  /* what a frame report or a lab row would carry */
  report(){
    const out={draws:this.frame.draws,passes:this.frame.passes,targetsMade:this.targetsMade,uploads:this.frame.uploads,uploadBytes:this.frame.uploadBytes,
      instancing:this.instancing,gl2:this.gl2,timer:this.timer.on,gpuMs:{}};
    for(const l of this.layers){const ms=this.timer.ms(l.name);if(ms>=0)out.gpuMs[l.name]=Math.round(ms*1000)/1000;}
    const all=this.timer.ms('frame');if(all>=0)out.frameGpuMs=Math.round(all*1000)/1000;
    return out;
  }
  destroy(){for(const l of this.layers.slice())l.destroy();this.layers.length=0;}
}
const PASS_CLEAR=[0,0,0,0],SCREEN_CLEAR=[0,0,0,1];
let layerIds=0;
/* a draw of a layer's programs into the warm target, through a container of its own (a layer's view stays where it is) */
function warmDraw(kit,rt,draw){
  const P=kit.P,root=new P.Container();
  root.addChild(new P.RenderContainer({render:draw}));
  try{kit.renderer.render({container:root,target:rt,clear:true,clearColor:PASS_CLEAR});}
  finally{root.destroy({children:true});}
}

/* ============================================================================
   PARTICLES
   options: capacity (default 4096; at most 16383 on the path without instancing), blend 'add' | 'normal', name.
   burst(preset, x, y, overrides) writes particles once; loop(preset, box) writes particles that live forever.
   A preset (fields optional, a [min, max] pair or a number):
     n, shape (SHAPE.*), angle (radians, 0 = right, -PI/2 = up), spread (half angle), speed (units/s), gravity
     (units/s^2, down), drag (1/s), life (s), size (half size, units), sizeEnd (a factor of size at the end of life),
     spin (rad/s), angle0 (rad), flip (rad/s, flutter of confetti and coins), sway (units), stretch (streaks: s per
     unit/s), colors ([0xRRGGBB]), alpha, delay (s), box ([w, h] around x, y), radius (a disc around x, y).
   ========================================================================== */
const P_FLOATS=17,P_BYTES=P_FLOATS*4;
class ParticleLayer{
  constructor(kit,o){
    const P=kit.P;
    this.kit=kit;this.name=o.name||'particles'+(++layerIds);
    this.instanced=kit.instancing&&o.instanced!==false;
    this.capacity=Math.max(16,Math.min(this.instanced?65536:16383,o.capacity|0||4096));
    this.blend=o.blend==='normal'?'normal':'add';
    this.random=rng(o.seed||0x5eed);
    this.alpha=1;
    this.next=0;this.used=0;this.lastEnd=0;this.loops=0;
    this.dirtyLo=Infinity;this.dirtyHi=-1;
    const per=this.instanced?1:4;
    this.data=new Float32Array(this.capacity*per*(this.instanced?P_FLOATS:P_FLOATS+2));
    this.u32=new Uint32Array(this.data.buffer);
    this.stride=this.instanced?P_BYTES:P_BYTES+8;
    this.buf=new P.Buffer({data:this.data,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    const st=this.stride,ins=this.instanced,off=ins?0:8;
    const at=(offset,format)=>({buffer:this.buf,format,stride:st,offset:off+offset,instance:ins});
    const attributes={aA:at(0,'float32x4'),aB:at(16,'float32x4'),aC:at(32,'float32x4'),aD:at(48,'float32x4'),aColor:at(64,'unorm8x4')};
    if(ins){
      this.corner=new P.Buffer({data:new Float32Array([-1,-1,1,-1,1,1,-1,1]),usage:P.BufferUsage.VERTEX});
      attributes.aCorner={buffer:this.corner,format:'float32x2'};
      this.geom=new P.Geometry({attributes,indexBuffer:kit.quadIdx,topology:'triangle-list',instanceCount:1});
    }else{
      attributes.aCorner={buffer:this.buf,format:'float32x2',stride:st,offset:0};
      const idx=new Uint16Array(this.capacity*6);
      for(let i=0;i<this.capacity;i++){const v=i*4,k=i*6;idx[k]=v;idx[k+1]=v+1;idx[k+2]=v+2;idx[k+3]=v;idx[k+4]=v+2;idx[k+5]=v+3;}
      this.idx=new P.Buffer({data:idx,usage:P.BufferUsage.INDEX});
      this.geom=new P.Geometry({attributes,indexBuffer:this.idx,topology:'triangle-list'});
    }
    this.clock=new P.UniformGroup({uClock:{value:new Float32Array([0,1,1,1]),type:'vec4<f32>'}});
    /* halo: {strength, sigma (device px)}: the glow drawn inside each particle's own draw (the star, streak and ring
       shapes), in place of a GlowLayer over the layer (the same halo, no render texture and no pass) */
    const halo=o.halo&&o.halo.strength>0?o.halo:null;
    if(halo){
      this.haloU=new P.UniformGroup({uHalo:{value:new Float32Array([halo.strength,halo.sigma||GLOW_SIGMA,0,0]),type:'vec4<f32>'}});
      this.shader=kit._shader('particles-halo','#define HALO 1\n'+PART_VERTEX,'#define HALO 1\n'+PART_FRAGMENT,{localUniforms:kit.local,clock:this.clock,halo:this.haloU});
    }else this.shader=kit._shader('particles',PART_VERTEX,PART_FRAGMENT,{localUniforms:kit.local,clock:this.clock});
    this.view=new P.RenderContainer({render:r=>this._render(r)});
    this.view.label='hr-kit-'+this.name;
  }
  /* Nothing to draw: no particle alive and no loop (an idle board draws nothing new for this layer). */
  idle(){return this.kit.reduceMotion||(this.loops===0&&this.kit.now>this.lastEnd)||this.used===0;}
  _write(slot,x,y,t0,life,vx,vy,g,drag,s0,s1,a0,spin,seed,sway,flip,code,color){
    const ins=this.instanced,F=this.data,U=this.u32,n=ins?1:4;
    for(let k=0;k<n;k++){
      const b=ins?slot*P_FLOATS:(slot*4+k)*(P_FLOATS+2),o=ins?b:b+2;
      if(!ins){F[b]=k===0||k===3?-1:1;F[b+1]=k<2?-1:1;}
      F[o]=x;F[o+1]=y;F[o+2]=t0;F[o+3]=life;
      F[o+4]=vx;F[o+5]=vy;F[o+6]=g;F[o+7]=drag;
      F[o+8]=s0;F[o+9]=s1;F[o+10]=a0;F[o+11]=spin;
      F[o+12]=seed;F[o+13]=sway;F[o+14]=flip;F[o+15]=code;
      U[o+16]=color;
    }
    if(slot<this.dirtyLo)this.dirtyLo=slot;
    if(slot>this.dirtyHi)this.dirtyHi=slot;
  }
  _emit(p,x,y,o,loop){
    const R=this.random,kit=this.kit,now=kit.now;
    const get=k=>o&&o[k]!==undefined?o[k]:p[k];
    const n=Math.max(0,Math.round(span(R,get('n'))))|0;
    if(n===0)return 0;
    const shape=get('shape')|0,colors=get('colors')||[0xffffff],alpha=get('alpha')??1;
    const box=get('box'),radius=get('radius')||0,angle=get('angle')??-Math.PI/2,spread=get('spread')??Math.PI;
    const sizeEnd=get('sizeEnd')??1,stretch=get('stretch')||0;
    const code=shape+(loop?LOOP:0);
    let wrote=0;
    for(let i=0;i<n;i++){
      if(!loop&&this.loops>0&&this.next<this.loops)this.next=this.loops;
      if(this.next>=this.capacity){this.next=loop?this.capacity:this.loops;if(this.next>=this.capacity)break;}
      const slot=this.next++;
      let px=x,py=y;
      if(box){px+=(R()-0.5)*box[0];py+=(R()-0.5)*box[1];}
      if(radius>0){const a=R()*Math.PI*2,d=Math.sqrt(R())*radius;px+=Math.cos(a)*d;py+=Math.sin(a)*d;}
      const a=angle+(R()*2-1)*spread,sp=span(R,get('speed'));
      const life=Math.max(0.05,span(R,get('life'))),delay=span(R,get('delay'));
      const s0=span(R,get('size'));
      const t0=loop?now-R()*life:now+delay;
      const color=rgba(colors[(R()*colors.length)|0],alpha);
      this._write(slot,px,py,t0,life,Math.cos(a)*sp,Math.sin(a)*sp,span(R,get('gravity')),span(R,get('drag')),
        s0,s0*sizeEnd,span(R,get('angle0'))||R()*6.2832,shape===SHAPE.STREAK?stretch:span(R,get('spin')),
        R(),span(R,get('sway')),span(R,get('flip')),code,color);
      if(!loop&&t0+life>this.lastEnd)this.lastEnd=t0+life;
      wrote++;
    }
    if(loop)this.loops=Math.max(this.loops,this.next);
    this.used=Math.max(this.used,this.next);
    return wrote;
  }
  /* Particles that fly once. Under Reduce Motion nothing is written (decoration). Answers how many were written. */
  burst(preset,x,y,overrides){
    if(this.kit.reduceMotion)return 0;
    return this._emit(preset,x,y,overrides,false);
  }
  /* Particles that live forever, each on its own cycle (written at the start of the layer, before any burst; a burst
     never overwrites them). */
  loop(preset,x,y,overrides){
    if(this.next>this.loops){this.next=this.loops;}
    return this._emit(preset,x,y,overrides,true);
  }
  /* Every particle gone (bursts and loops). */
  clear(){this.next=0;this.used=0;this.loops=0;this.lastEnd=0;this.dirtyLo=Infinity;this.dirtyHi=-1;this.data.fill(0);this.buf.update();}
  live(){
    /* the lab's count of particles drawn this moment (walks the slots: for a lab row, not for a frame) */
    const now=this.kit.now,F=this.data,st=this.instanced?P_FLOATS:(P_FLOATS+2)*4,o=this.instanced?0:2;
    let n=0;
    for(let i=0;i<this.used;i++){const b=i*st+o,code=F[b+15];if(code>=15.5){n++;continue;}const age=now-F[b+2];if(age>=0&&age<=F[b+3])n++;}
    return n;
  }
  _upload(){
    if(this.dirtyHi<0)return;
    const per=this.instanced?P_BYTES:(P_BYTES+8)*4;
    const lo=this.dirtyLo*per,hi=(this.dirtyHi+1)*per;
    this.buf.update(hi-lo,lo);
    this.kit.frame.uploads++;this.kit.frame.uploadBytes+=hi-lo;
    this.dirtyLo=Infinity;this.dirtyHi=-1;
  }
  _render(r,force){
    const kit=this.kit;
    if(!force&&(this.idle()||this.alpha<=0))return;
    this._upload();
    const c=this.clock.uniforms.uClock;
    c[0]=kit.now;c[1]=kit.reduceMotion?0:1;c[2]=(kit.drawRes||kit.res);c[3]=this.alpha;
    const timed=kit.timing&&kit.timer.begin(this.name);
    if(this.instanced)kit._draw(r,this.geom,this.shader,kit.state[this.blend],6,this.used);
    else kit._draw(r,this.geom,this.shader,kit.state[this.blend],this.used*6,1);
    if(timed)kit.timer.end();
    kit.frame.instances+=this.used;
  }
  _warm(rt){
    /* the program and its blend drawn once into the warm target (a particle of its own when the layer has none) */
    const keep=this.used;
    if(keep===0){this._write(0,1,1,-1,1e9,0,0,0,0,1,1,0,0,0,0,0,SHAPE.SOFT,0xffffffff);this.used=1;}
    warmDraw(this.kit,rt,r=>this._render(r,true));
    if(keep===0){this._write(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);this.used=0;}
  }
  destroy(){
    const i=this.kit.layers.indexOf(this);if(i>=0)this.kit.layers.splice(i,1);
    this.view.destroy();this.geom.destroy();this.buf.destroy();this.corner?.destroy();this.idx?.destroy();
  }
}

/* The presets the demo draws with. Sizes are half sizes in the stage's units. Each is a look for the owner to approve
   or refuse, none is in the game. */
const PRESETS=Object.freeze({
  confetti:{n:[500,600],shape:SHAPE.CONFETTI,angle:-Math.PI/2,spread:0.55,speed:[420,880],gravity:[260,340],drag:[1.3,1.9],
    life:[3.2,4.6],size:[3.2,5.2],sizeEnd:1,spin:[-6,6],flip:[5,12],sway:[6,16],
    colors:[0xff5a7a,0xffd34d,0x5ad1ff,0x9dff6a,0xc27bff,0xffffff]},
  sparkles:{n:[60,80],shape:SHAPE.STAR,spread:Math.PI,speed:[40,220],gravity:[40,90],drag:[1.5,2.5],life:[0.7,1.4],
    size:[5,11],sizeEnd:0.2,spin:[-2,2],colors:[0xfff3c4,0xffe08a,0xffffff]},
  coins:{n:[40,52],shape:SHAPE.COIN,angle:-Math.PI/2,spread:0.7,speed:[380,620],gravity:[900,1100],drag:[0.2,0.4],
    life:[1.3,1.8],size:[6,8],sizeEnd:1,spin:[0,0],flip:[8,16],colors:[0xffc63a]},
  sparks:{n:[70,90],shape:SHAPE.STREAK,spread:Math.PI,speed:[260,720],gravity:[300,500],drag:[2.2,3.2],life:[0.45,0.9],
    size:[4,6],sizeEnd:0.3,stretch:0.012,colors:[0xfff1b0,0xffb347,0xffffff]},
  ring:{n:1,shape:SHAPE.RING,spread:0,speed:0,life:0.55,size:[10,10],sizeEnd:16,colors:[0xfff4d8],alpha:0.85},
  dust:{n:[90,110],shape:SHAPE.MOTE,spread:Math.PI,speed:[3,10],gravity:[-4,4],drag:0,life:[5,9],size:[1.3,2.6],
    sizeEnd:1,sway:[4,10],colors:[0xfff6dc,0xfff0c8],alpha:0.75},
  fireflies:{n:[36,44],shape:SHAPE.GLINT,spread:Math.PI,speed:[6,18],gravity:[-6,6],drag:0,life:[6,10],size:[2.2,3.6],
    sizeEnd:1,sway:[8,20],colors:[0xd8ff7a,0xfff29a],alpha:0.95},
  embers:{n:[50,70],shape:SHAPE.SOFT,angle:-Math.PI/2,spread:0.4,speed:[30,70],gravity:[-20,-8],drag:0.2,life:[2.5,4.5],
    size:[1.6,3],sizeEnd:0.2,sway:[6,14],colors:[0xffa040,0xffd070,0xff6a30],alpha:0.9},
});

/* ============================================================================
   LIGHTS
   add(light) answers the light's index; set(i, light) changes one (a write, not a frame cost). Fields:
     kind 'radial' | 'cone' | 'pool' | 'sheen'; x, y (origin; a cone's sits off frame); angle (rad, 0 = straight down,
     positive turns toward -x); reach (radius, or a cone's length, or a sheen's width); spread (a cone's half angle,
     rad) or squash (a pool's height over width); soft (edge, 0 to 1); width (a cone's width at its origin, a sheen's
     height); intensity; color (0xRRGGBB); alpha; sweep [amplitude rad, rate rad/s, phase]; flicker (0 to 1);
     fadeIn (s, from now).
   ========================================================================== */
const L_FLOATS=17,L_BYTES=L_FLOATS*4,KIND={radial:0,cone:1,pool:2,sheen:3};
class LightLayer{
  constructor(kit,o){
    const P=kit.P;
    this.kit=kit;this.name=o.name||'lights'+(++layerIds);
    this.capacity=Math.max(4,Math.min(1024,o.capacity|0||64));
    this.instanced=kit.instancing&&o.instanced!==false;
    this.count=0;this.alpha=1;this.dirty=false;
    const per=this.instanced?1:4,fl=this.instanced?L_FLOATS:L_FLOATS+2;
    this.data=new Float32Array(this.capacity*per*fl);this.u32=new Uint32Array(this.data.buffer);
    this.stride=fl*4;
    this.buf=new P.Buffer({data:this.data,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    const ins=this.instanced,st=this.stride,off=ins?0:8;
    const at=(offset,format)=>({buffer:this.buf,format,stride:st,offset:off+offset,instance:ins});
    const attributes={aL0:at(0,'float32x4'),aL1:at(16,'float32x4'),aL2:at(32,'float32x4'),aL3:at(48,'float32x4'),aColor:at(64,'unorm8x4')};
    if(ins){
      this.corner=new P.Buffer({data:new Float32Array([0,-1,1,-1,1,1,0,1]),usage:P.BufferUsage.VERTEX});
      attributes.aCorner={buffer:this.corner,format:'float32x2'};
      this.geom=new P.Geometry({attributes,indexBuffer:kit.quadIdx,topology:'triangle-list',instanceCount:1});
    }else{
      attributes.aCorner={buffer:this.buf,format:'float32x2',stride:st,offset:0};
      const idx=new Uint16Array(this.capacity*6);
      for(let i=0;i<this.capacity;i++){const v=i*4,k=i*6;idx[k]=v;idx[k+1]=v+1;idx[k+2]=v+2;idx[k+3]=v;idx[k+4]=v+2;idx[k+5]=v+3;}
      this.idx=new P.Buffer({data:idx,usage:P.BufferUsage.INDEX});
      this.geom=new P.Geometry({attributes,indexBuffer:this.idx,topology:'triangle-list'});
    }
    this.clock=new P.UniformGroup({uClock:{value:new Float32Array([0,1,1,1]),type:'vec4<f32>'}});
    this.shader=kit._shader('lights',LIGHT_VERTEX,LIGHT_FRAGMENT,{localUniforms:kit.local,clock:this.clock});
    this.view=new P.RenderContainer({render:r=>this._render(r)});
    this.view.label='hr-kit-'+this.name;
    /* relight: the light map, drawn into its own target and multiplied over the scene below this layer's view */
    this.ambient=null;this.mapRT=null;
    this.mapView=new P.RenderContainer({render:r=>this._renderMap(r)});
    this.mapRoot=new P.Container();this.mapRoot.addChild(new P.RenderContainer({render:r=>this._render(r,true)}));
    this.mapOpts={container:this.mapRoot,target:null,clear:true,clearColor:[0,0,0,1]};
    this.mapUniforms=new P.UniformGroup({uTint:{value:new Float32Array([1,1,1,1]),type:'vec4<f32>'}});
    this.mapShader=kit._shader('blit',BLIT_VERTEX,BLIT_FRAGMENT,{localUniforms:kit.local,blit:this.mapUniforms,uTexture:P.Texture.WHITE.source});
  }
  idle(){return this.count===0||this.alpha<=0;}
  add(light){if(this.count>=this.capacity)return -1;const i=this.count++;this.set(i,light);return i;}
  set(i,L){
    if(!(i>=0&&i<this.count))return;
    const ins=this.instanced,F=this.data,U=this.u32,n=ins?1:4,kind=KIND[L.kind]??0,sw=L.sweep||NO_SWEEP;
    const color=rgba(L.color==null?0xffffff:L.color,L.alpha==null?1:L.alpha);
    const t0=this.kit.now;
    for(let k=0;k<n;k++){
      const b=ins?i*L_FLOATS:(i*4+k)*(L_FLOATS+2),o=ins?b:b+2;
      if(!ins){F[b]=k===0||k===3?0:1;F[b+1]=k<2?-1:1;}
      F[o]=L.x||0;F[o+1]=L.y||0;F[o+2]=L.angle||0;F[o+3]=L.reach||100;
      F[o+4]=kind===KIND.pool?(L.squash??0.35):(L.spread??0.2);F[o+5]=L.soft??0.25;F[o+6]=L.intensity??1;F[o+7]=kind;
      F[o+8]=sw[0]||0;F[o+9]=sw[1]||0;F[o+10]=sw[2]||0;F[o+11]=L.flicker||0;
      F[o+12]=L.width||0;F[o+13]=t0;F[o+14]=L.fadeIn||0;F[o+15]=0;
      U[o+16]=color;
    }
    this.dirty=true;
  }
  clear(){this.count=0;this.dirty=true;}
  /* relight(color): the board below this layer dimmed to color (0xRRGGBB), and brought back where the lights fall;
     relight(null) ends it. The layer's mapView goes where the dimming starts (over the board, under the effects). */
  relight(color,strength){
    if(color==null){this.ambient=null;if(this.mapRT){this.mapRT.destroy(true);this.mapRT=null;}return;}
    const c=this.mapOpts.clearColor;
    c[0]=((color>>16)&255)/255;c[1]=((color>>8)&255)/255;c[2]=(color&255)/255;c[3]=1;
    this.ambient=color;this.mapGain=strength??1;
  }
  /* before the scene's render: the light map, when relit */
  prepare(){
    if(this.ambient==null)return;
    const kit=this.kit;
    /* the map is soft light: one texel a stage unit is plenty (half the density on a 2x screen, a third on a 3x) */
    if(!this.mapRT||this.mapSize!==kit.size){
      this.mapRT?.destroy(true);this.mapRT=kit.target(Math.min(0.5,1/Math.max(1,kit.res)));this.mapSize=kit.size;
    }
    this.mapOpts.target=this.mapRT;
    kit.renderer.render(this.mapOpts);
    kit.frame.passes++;
  }
  _renderMap(r){
    if(this.ambient==null||!this.mapRT)return;
    const kit=this.kit;
    this.mapShader.resources.uTexture=this.mapRT.source;
    kit._draw(r,kit.blitGeom,this.mapShader,kit.state.multiply,6,1);
  }
  _upload(){
    if(!this.dirty)return;
    const per=this.instanced?L_BYTES:(L_BYTES+8)*4;
    this.buf.update(this.count*per,0);
    this.kit.frame.uploads++;this.kit.frame.uploadBytes+=this.count*per;
    this.dirty=false;
  }
  _render(r,forMap,force){
    const kit=this.kit;
    if(!force&&this.idle())return;
    this._upload();
    const c=this.clock.uniforms.uClock;
    c[0]=kit.now;c[1]=kit.reduceMotion?0:1;c[2]=1;c[3]=forMap?(this.mapGain||1):this.alpha;
    const timed=kit.timing&&!forMap&&kit.timer.begin(this.name);
    if(this.instanced)kit._draw(r,this.geom,this.shader,kit.state.add,6,this.count);
    else kit._draw(r,this.geom,this.shader,kit.state.add,this.count*6,1);
    if(timed)kit.timer.end();
    kit.frame.instances+=this.count;
  }
  _warm(rt){
    const keep=this.count;
    if(keep===0)this.add({kind:'radial',x:1,y:1,reach:2});
    warmDraw(this.kit,rt,r=>this._render(r,false,true));
    warmDraw(this.kit,rt,r=>{this.kit._draw(r,this.kit.blitGeom,this.mapShader,this.kit.state.multiply,6,1);});
    if(keep===0)this.clear();
  }
  destroy(){
    const i=this.kit.layers.indexOf(this);if(i>=0)this.kit.layers.splice(i,1);
    this.view.destroy();this.mapView.destroy();this.mapRoot.destroy({children:true});this.mapRT?.destroy(true);
    this.geom.destroy();this.buf.destroy();this.corner?.destroy();this.idx?.destroy();
  }
}
const NO_SWEEP=[0,0,0];

/* ============================================================================
   GLOW
   options: scale (the source's share of the screen's density, default 0.5), strength (default 1), name.
   glow.add(layer) draws that particle or light layer into the glow's source too (the layer still draws itself
   crisply where it sits in the scene); glow.prepare() before the scene's render; glow.view is the halo, put it over
   the layers it belongs to.
   ========================================================================== */
class GlowLayer{
  constructor(kit,o){
    const P=kit.P;
    this.kit=kit;this.name=o.name||'glow'+(++layerIds);
    this.scale=o.scale||0.5;this.strength=o.strength??1;
    this.sources=[];this.rt=[];
    this.root=new P.Container();
    this.root.addChild(new P.RenderContainer({render:r=>{for(const l of this.sources)l._render(r);}}));
    this.opts={container:this.root,target:null,clear:true,clearColor:[0,0,0,0]};
    this.uniforms=new P.UniformGroup({uTint:{value:new Float32Array([1,1,1,1]),type:'vec4<f32>'}});
    this.shader=kit._shader('blit',BLIT_VERTEX,BLIT_FRAGMENT,{localUniforms:kit.local,blit:this.uniforms,uTexture:P.Texture.WHITE.source});
    this.view=new P.RenderContainer({render:r=>this._render(r)});
    this.view.label='hr-kit-'+this.name;
    this.ready=false;
  }
  add(layer){if(this.sources.indexOf(layer)<0)this.sources.push(layer);return this;}
  idle(){if(this.strength<=0)return true;for(const l of this.sources)if(!l.idle())return false;return true;}
  _targets(){
    const kit=this.kit,s=this.scale;
    if(this.rt.length&&this.rtSize===kit.size)return;
    for(const t of this.rt)t.destroy(true);
    this.rtSize=kit.size;
    /* the source and its way back up at scale; the chain's two smaller steps at scale/2 and scale/4 */
    this.rt=[kit.target(s),kit.target(s/2),kit.target(s/4),kit.target(s/2),kit.target(s)];
    for(const t of this.rt){const st=t.source.style;st.scaleMode='linear';st.addressMode='clamp-to-edge';st.update();}
  }
  prepare(){
    this.ready=false;
    if(this.idle())return;
    const kit=this.kit;
    this._targets();
    const t=this.rt;
    const timed=kit.timing&&kit.timer.begin(this.name);
    /* the sources at the glow's density, then down twice and up twice */
    kit.drawRes=kit.res*this.scale;
    this.opts.target=t[0];kit.renderer.render(this.opts);kit.frame.passes++;
    kit.drawRes=0;
    const u=kit.passUniforms.uniforms.uPass;
    const step=(src,dst,shader)=>{
      u[2]=0.5/src.source.pixelWidth;u[3]=0.5/src.source.pixelHeight;
      kit.downShader.resources.uTexture=src.source;kit.upShader.resources.uTexture=src.source;
      kit.pass(shader,kit.state.none,dst,true);
    };
    step(t[0],t[1],kit.downShader);
    step(t[1],t[2],kit.downShader);
    step(t[2],t[3],kit.upShader);
    step(t[3],t[4],kit.upShader);
    if(timed)kit.timer.end();
    this.ready=true;
  }
  _render(r){
    if(!this.ready)return;
    const kit=this.kit,u=this.uniforms.uniforms.uTint,s=this.strength;
    u[0]=s;u[1]=s;u[2]=s;u[3]=s;
    this.shader.resources.uTexture=this.rt[4].source;
    kit._draw(r,kit.blitGeom,this.shader,kit.state.add,6,1);
  }
  _warm(rt){warmDraw(this.kit,rt,r=>{this.kit._draw(r,this.kit.blitGeom,this.shader,this.kit.state.add,6,1);});}
  destroy(){
    const i=this.kit.layers.indexOf(this);if(i>=0)this.kit.layers.splice(i,1);
    for(const t of this.rt)t.destroy(true);this.rt.length=0;
    this.view.destroy();this.root.destroy({children:true});
  }
}

/* ============================================================================
   POST: the shader kit
   post.grade({exposure, contrast, saturation, warmth, vignette}) holds until changed (all 1, 1, 1, 0, 0 is none);
   post.ripple(x, y, {strength, speed, life, width}), post.punch(x, y, {strength, life}), post.flash(color, {amount,
   life}) and post.haze(x0, y0, x1, y1, amount) (amount 0 ends it) play from now.
   Each frame: const target = post.begin(); render the scene into target (null: straight to the screen); post.end().
   post.view goes last in the scene: when the grade only darkens (exposure, warmth and vignette, no contrast,
   saturation, flash, ripple, haze or zoom), begin() answers null and the view multiplies the grade over the scene in
   the scene's own render, with no render texture and no full-screen fetch (same pixels, a fraction of the cost).
   ========================================================================== */
class PostPass{
  constructor(kit,o){
    const P=kit.P;
    this.kit=kit;this.name=o.name||'post';
    this.g={exposure:1,contrast:1,saturation:1,warmth:0,vignette:0};
    this.rips=[{x:0,y:0,t0:-1,life:0,strength:0,speed:0,width:0},{x:0,y:0,t0:-1,life:0,strength:0,speed:0,width:0}];
    this.ripNext=0;
    this.pun={x:0,y:0,t0:-1,life:0,strength:0};
    this.fl={color:0xffffff,t0:-1,life:0,amount:0};
    this.hz={x0:0,y0:0,x1:0,y1:0,amount:0};
    this.u=new P.UniformGroup({
      uGrade:{value:new Float32Array([1,1,1,0]),type:'vec4<f32>'},
      uFx:{value:new Float32Array(4),type:'vec4<f32>'},
      uFlash:{value:new Float32Array(4),type:'vec4<f32>'},
      uRip0:{value:new Float32Array(4),type:'vec4<f32>'},
      uRip1:{value:new Float32Array(4),type:'vec4<f32>'},
      uShape:{value:new Float32Array([1,0.03,0.5,0.5]),type:'vec4<f32>'},
      uHaze:{value:new Float32Array(4),type:'vec4<f32>'},
      uClock:{value:new Float32Array(4),type:'vec4<f32>'},
      uMul:{value:new Float32Array([1,1,1,1]),type:'vec4<f32>'},
    });
    const res=()=>({pass:kit.passUniforms,post:this.u,uTexture:P.Texture.WHITE.source});
    this.shaders={
      grade:kit._shader('post-grade',PASS_VERTEX,POST_FRAGMENT,res()),
      warp:kit._shader('post-warp',PASS_VERTEX,'#define WARP 1\n'+POST_FRAGMENT,res()),
      zoom:kit._shader('post-zoom',PASS_VERTEX,'#define WARP 1\n#define ZOOM 1\n'+POST_FRAGMENT,res()),
    };
    this.mulShader=kit._shader('post-multiply',BLIT_VERTEX,MUL_FRAGMENT,{localUniforms:kit.local,post:this.u});
    /* post.view: the last child of the scene; it draws the multiply when the grade only darkens */
    this.view=new P.RenderContainer({render:r=>this._renderMul(r)});
    this.view.label='hr-kit-'+this.name;
    this.rt=null;this.on=false;this.cheap=false;this.variant='grade';
  }
  grade(g){Object.assign(this.g,g||{});return this;}
  ripple(x,y,o){
    if(this.kit.reduceMotion)return;
    const r=this.rips[this.ripNext];this.ripNext=(this.ripNext+1)%this.rips.length;
    r.x=x;r.y=y;r.t0=this.kit.now;r.life=o?.life??0.8;r.strength=o?.strength??0.035;r.speed=o?.speed??0.9;r.width=o?.width??0.045;
  }
  punch(x,y,o){if(this.kit.reduceMotion)return;const p=this.pun;p.x=x;p.y=y;p.t0=this.kit.now;p.life=o?.life??0.35;p.strength=o?.strength??0.6;}
  flash(color,o){if(this.kit.reduceMotion)return;const f=this.fl;f.color=color??0xffffff;f.t0=this.kit.now;f.life=o?.life??0.22;f.amount=o?.amount??0.55;}
  haze(x0,y0,x1,y1,amount){const h=this.hz;h.x0=x0;h.y0=y0;h.x1=x1;h.y1=y1;h.amount=amount||0;}
  /* what this frame needs: null when nothing is on (the scene goes straight to the screen) */
  _update(){
    const kit=this.kit,now=kit.now,w=kit.w,h=kit.h,U=this.u.uniforms,rm=kit.reduceMotion;
    const g=this.g;
    U.uGrade[0]=g.exposure;U.uGrade[1]=g.contrast;U.uGrade[2]=g.saturation;U.uGrade[3]=g.warmth;
    let warp=false,zoom=false;
    const fx=U.uFx;fx[0]=g.vignette;fx[1]=0;fx[2]=0;fx[3]=0;
    for(let i=0;i<2;i++){
      const r=this.rips[i],R=i?U.uRip1:U.uRip0,age=now-r.t0;
      if(!rm&&r.t0>=0&&age>=0&&age<r.life){
        const k=age/r.life;
        R[0]=r.x/w;R[1]=r.y/h;R[2]=age*r.speed;R[3]=r.strength*(1-k)*(1-k);warp=true;
      }else R[3]=0;
    }
    const p=this.pun,pa=now-p.t0;
    if(!rm&&p.t0>=0&&pa>=0&&pa<p.life){const k=pa/p.life;fx[2]=p.strength*Math.sin(Math.PI*Math.min(1,k*1.6))*(1-k);U.uShape[2]=p.x/w;U.uShape[3]=p.y/h;zoom=fx[2]>0.001;warp=true;}
    const f=this.fl,fa=now-f.t0;
    if(!rm&&f.t0>=0&&fa>=0&&fa<f.life){const k=fa/f.life;fx[1]=f.amount*(1-k)*(1-k);U.uFlash[0]=((f.color>>16)&255)/255;U.uFlash[1]=((f.color>>8)&255)/255;U.uFlash[2]=(f.color&255)/255;}
    const hz=this.hz;
    if(!rm&&hz.amount>0){fx[3]=hz.amount;U.uHaze[0]=hz.x0/w;U.uHaze[1]=hz.y0/h;U.uHaze[2]=hz.x1/w;U.uHaze[3]=hz.y1/h;warp=true;}
    U.uShape[0]=w/h;U.uShape[1]=0.035;
    U.uClock[0]=now;
    const graded=g.exposure!==1||g.contrast!==1||g.saturation!==1||g.warmth!==0||g.vignette!==0||fx[1]>0;
    this.variant=zoom?'zoom':warp?'warp':'grade';
    /* a grade that only darkens each channel is a multiply: drawn by post.view inside the scene's render */
    const w0=g.warmth,M=U.uMul;
    M[0]=g.exposure*(1+w0*0.09);M[1]=g.exposure*(1+w0*0.01);M[2]=g.exposure*(1-w0*0.1);
    this.cheap=!this.force&&!warp&&!zoom&&fx[1]<=0&&g.contrast===1&&g.saturation===1&&Math.max(M[0],M[1],M[2])<=1;
    /* the lab's bench holds one program on to price it (post.force = 'grade' | 'warp' | 'zoom') */
    if(this.force){this.variant=this.force;if(this.force==='zoom'&&fx[2]<0.001){fx[2]=0.3;U.uShape[2]=0.5;U.uShape[3]=0.5;}return true;}
    return graded||warp||zoom;
  }
  /* the target the scene renders into this frame, or null for the screen */
  begin(){
    const kit=this.kit;
    this.on=this._update();
    if(!this.on||this.cheap)return null;
    if(!this.rt||this.rtSize!==kit.size){
      this.rt?.destroy(true);this.rt=kit.target(1);this.rtSize=kit.size;
      const st=this.rt.source.style;st.scaleMode='linear';st.addressMode='clamp-to-edge';st.update();
    }
    return this.rt;
  }
  end(){
    if(!this.on||this.cheap)return;
    const kit=this.kit,s=this.shaders[this.variant];
    s.resources.uTexture=this.rt.source;
    const timed=kit.timing&&kit.timer.begin(this.name);
    kit.pass(s,kit.state.none,null,true);
    if(timed)kit.timer.end();
  }
  _renderMul(r){
    if(!this.on||!this.cheap)return;
    const kit=this.kit,timed=kit.timing&&kit.timer.begin(this.name);
    kit._draw(r,kit.blitGeom,this.mulShader,kit.state.multiply,6,1);
    if(timed)kit.timer.end();
  }
  idle(){return !this._update();}
  _warm(rt){
    const kit=this.kit;
    warmDraw(kit,rt,r=>{kit._draw(r,kit.blitGeom,this.mulShader,kit.state.multiply,6,1);});
    for(const k of Object.keys(this.shaders)){this.shaders[k].resources.uTexture=kit.P.Texture.WHITE.source;kit.pass(this.shaders[k],kit.state.none,rt,true);}
  }
  destroy(){
    const i=this.kit.layers.indexOf(this);if(i>=0)this.kit.layers.splice(i,1);
    this.rt?.destroy(true);this.rt=null;this.view.destroy();
  }
}

globalThis.HypeRivalsGpuKit=Object.freeze({VERSION,SHAPE,PRESETS,create:(P,renderer,options)=>new Kit(P,renderer,options),
  _glsl:Object.freeze({PART_VERTEX,PART_FRAGMENT,LIGHT_VERTEX,LIGHT_FRAGMENT,BLIT_VERTEX,BLIT_FRAGMENT,PASS_VERTEX,DOWN_FRAGMENT,UP_FRAGMENT,POST_FRAGMENT,MUL_FRAGMENT})});
})();
