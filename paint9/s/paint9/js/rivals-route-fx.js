/* ============================================================================
   HYPE RIVALS: the Trick and spawn effects, a module of rivals.js (performance pass A1-3, 2026-11-02).
   TrickFx and SpawnFx: what a Trick (its aim, impact and after-state) and a body's entrance end draw on the match
   board's canvas and in a card's dialog. They are pure presentation that neither first screen runs, so they are not in
   rivals.js, which every launch downloads before its first screen. rivals.js asks for this file at init on every
   launch, a first visit's too, again behind its first screen's pictures, and when a match or a card dialog finds it
   missing, through the preloader (ensureRouteModule), at the content address the core-script manifest names under
   `modules` and under its SRI digest. It defines one install function and its generation, and nothing else: install
   reads none of rivals.js's names and answers the two engines, which rivals.js holds from then on (fxModuleAdopt).
   Until then, and for good when it cannot be had, a match and a card dialog draw without them (owner,
   2026-11-02). The code is rivals.js's own, moved as it was. Edit it as part of rivals.js: any edit of this file moves
   its marker, RIVALS_ROUTE_FX_Vn, here and in ROUTE_MODULES, so a copy of one deploy never runs beside rivals.js from
   another.
   ========================================================================== */
(function(){
'use strict';
const modules=globalThis.__HYPE_RIVALS_ROUTE_MODULES__||(globalThis.__HYPE_RIVALS_ROUTE_MODULES__={});
modules.fx=function install(app){
/* ---- TRICK EFFECTS ----
   Owner, 2026-10-23: "Doesn't make sense to show explosion effect when you use a freeze trick ... Let's get more
   creative with different types of tricks and have engaging and high fidelity animations/effect when applying them."
   Every Trick used to land the same way: the crosshair on a body or the dial on a stage, then the one amber blast.
   Each of the fourteen now has an aim, an impact and an after-state of its own, approved on the owner's canvas
   proposal the same day ("I approve all. Implement them";                                              holds it).
   This is the drawing side alone. A factory takes a scene -- the board measured in design units, a stage column
   about 120 wide, so the effect keeps its proportions on any screen -- and answers what to draw at time t, where TA
   is the card arriving and TI the Trick landing, the game's one-second entrance. A frame is a function of t and the
   board and of nothing else, so the particles are seeded and the same moment always draws the same picture. Match
   decides t from the projection and draws it over the board (syncTrickFx, paintTrickFx). Nothing here touches the
   document, so the file still evaluates in the sandboxes that have none. */
const TrickFx=(()=>{
  const TAU=Math.PI*2;
  /* while a Trick draws on the park board (S.park): its figures are the park's own, so the engine draws no card tile
     (no ghost, no flying copy, no exit); set by wrap() around each draw */
  let NO_TILES=false;
  const clamp=(v,a,b)=>v<a?a:v>b?b:v;
  const lerp=(a,b,u)=>a+(b-a)*u;
  const inv=(a,b,v)=>clamp((v-a)/(b-a),0,1);
  const eo=u=>1-Math.pow(1-u,3);
  const eio=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
  const eback=u=>{const c1=1.9,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2);};
  const bell=u=>u<=0||u>=1?0:Math.sin(Math.PI*u);
  const damp=(k,f,d)=>k<0?0:Math.exp(-k*d)*Math.sin(k*f);
  const dampc=(k,f,d)=>k<0?0:Math.exp(-k*d)*Math.cos(k*f);
  const dragPos=(x0,v,d,k)=>x0+v*(1-Math.exp(-d*Math.max(0,k)))/d;
  const ball=(x0,y0,vx,vy,g,k)=>[x0+vx*k,y0+vy*k+.5*g*k*k];
  function rng(seed){let s=seed>>>0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const lob=(a,b,u,h)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)-Math.sin(Math.PI*u)*h];
  const TA=.32, TI=1.32;
  /* When the hold a Freeze draws on its bodies ends early: the seconds after the impact at which the last body it
     took left the board (S.bodiesGone, Match.trickFxBodiesGone), and Infinity while one stands -- and always in a
     card's dialog, whose body never leaves. The Show Time clock keeps running under a Freeze, so a body can bow out
     frozen, and its ice, its mist and its shatter end with it (owner, 2026-11-03). */
  const goneAt=S=>Number.isFinite(S&&S.bodiesGone)?Math.max(0,S.bodiesGone):Infinity;

  /* the drawing kit */
  function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
  function rrPerim(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+w/2,y);ctx.lineTo(x+w-r,y);ctx.arcTo(x+w,y,x+w,y+r,r);ctx.lineTo(x+w,y+h-r);ctx.arcTo(x+w,y+h,x+w-r,y+h,r);ctx.lineTo(x+r,y+h);ctx.arcTo(x,y+h,x,y+h-r,r);ctx.lineTo(x,y+r);ctx.arcTo(x,y,x+r,y,r);ctx.lineTo(x+w/2,y);}
  const perim=(w,h,r)=>2*(w+h)-8*r+TAU*r;
  /* The corner of the body an overlay lies on. The box an overlay is drawn in carries it (r.r): on the board the
     tile's own, 16% of its side as its ring and its cut-out round; in a card's dialog the card's own (a kit face rounds
     at 10%, CardDialogFx). What an overlay lays over a body -- a frost, a splash's wet sheen, a ring round its edge --
     keeps that body's corners (owner, 2026-11-01: "The corner radius of snow overlay is higher than the card itself":
     every overlay rounded at 20% of the side, twice the dialog card's own corner). */
  const corner=r=>r.r!=null?r.r:r.w*.16;
  /* A soft light: its colour at full strength a in the middle, fading evenly to nothing at r. Since 2026-11-25 (the
     park board's Tricks, built on the iPhone speed work of the same day: "make each radial gradient once into a
     picture at its size") it is one picture per colour (GLOWS), made the first time that colour shines, handed to the
     GPU as a bitmap as soon as the browser has made one, and drawn at the light's size with its strength as the
     alpha: the same fall-off, as the colour is the same at both ends of the gradient and only its alpha runs. A board
     with no document (a sandbox) or a colour past the first GLOW_MAX draws the gradient as before. */
  const GLOWS=new Map(),GLOW_PX=128,GLOW_MAX=96;
  /* PICTURES LOST (the park board's, 2026-12-03): when iOS ends WebKit's GPU process, every ImageBitmap it held draws
     nothing from then on, and the park board tells (the 'rivals-pictures-lost' event). Every picture this engine keeps
     is let go then, each made again the next time it is drawn: the glows, the small pictures, the props, the rounded
     boxes' glows, the Spotlight's dimming, the words and the cards (forgetPictures). Until 2026-12-05 only the glows
     were. The owner's iPhone 13, in the native app: "Sometimes the spotlight is rectangular instead of round with soft
     edges": the Spotlight's dimming ring, lost, drew nothing in the square round its pool while the four boxes round
     that square still darkened the board, a hard lit square on every Spotlight after a loss until the app was opened
     again; a Trick's props, words and card drew nothing the same way. */
  try{ globalThis.addEventListener('rivals-pictures-lost',()=>forgetPictures()); }catch(_){ }
  /* CPU_2D (2026-11-26, the Galaxy A50 at 13 fps at the busiest moment): these pictures are drawn many times a
     frame, and on Chrome Android a picture taken from a GPU canvas was the slow kind of source (the park board's kept
     pictures, rivals-route-park.js settle). Painted on a willReadFrequently canvas, its bitmap is a plain picture.
     The same pixels. */
  const CPU_2D={willReadFrequently:true};
  /* THE GPU SURFACE (the match renderer wave, 2026-12-12). Where a board's effects draw on a layer of the page's one
     WebGL scene (the park effects' canvas under the figures, rivals-route-parkfx.js), the context this engine is
     handed is the Surface's Painter, which takes an off-screen canvas only as one the Surface made: its canvases
     carry a version that every drawing on them moves, so a picture is uploaded again only when it was painted
     again, and one made any other way is refused in the suites. canvases(make) hands this engine the Surface's
     maker, once a page (the park effects, from the first board of the page that has a GPU Surface); every picture
     kept here is let go and made again through it the next time it is drawn. To a 2D context they are the same
     canvases, asked for the same way (CPU_2D): the same pixels on every board. */
  let MAKE=null;
  const canvasOf=doc=>MAKE?MAKE(1,1):doc.createElement('canvas');
  /* the entry draws from its bitmap once one is made (ok, when given, says whether the bitmap drew what was painted;
     else the entry keeps its canvas) */
  function settle(e,c,ok){ if(MAKE){ e.raw=ok||true; return; } bitmapOf(e,c,ok); }
  /* A PICTURE THE SURFACE HAS IS NOT SENT AGAIN (24 Dec 2026, the lab's list of what a Trick sends up): the bitmap is
     for a browser's own 2D canvas. The GPU Surface keeps a picture by the canvas or the bitmap it was handed, so each
     picture made here went up as its canvas and, a frame or two later, once more as its bitmap, after a copy of it on
     the page's thread. There the entry keeps its canvas (raw; both are drawn alike, heldInMemory), and becomes a bitmap
     at its first draw on a 2D context of the browser's own (a later board on today's canvases). */
  const had=(ctx,e)=>{ if(e.raw&&typeof ctx.list!=='number'){ const ok=e.raw; e.raw=null; bitmapOf(e,e.img,ok===true?null:ok); } return e; };
  function bitmapOf(e,c,ok){ if(typeof createImageBitmap==='function'){ try{ createImageBitmap(c).then(b=>{ if(!ok||ok(b))e.img=b; else{ try{ b.close(); }catch(_){ } } },()=>{}); }catch(_){ } } }
  /* the alpha of one pixel of a picture, read on a 1 x 1 canvas of the processor (255 where nothing can read it: a
     sandbox's canvas) */
  let PROBE=null;
  function alphaAt(doc,img,x,y){
    if(PROBE===null){ let g=null; try{ const c=doc.createElement('canvas'); c.width=c.height=1; g=c.getContext&&c.getContext('2d',CPU_2D); }catch(_){ g=null; } PROBE=g&&typeof g.getImageData==='function'?g:false; }
    if(!PROBE)return 255;
    try{ const g=PROBE; g.setTransform(1,0,0,1,0,0); g.globalAlpha=1; g.globalCompositeOperation='source-over'; g.clearRect(0,0,1,1); g.drawImage(img,x,y,1,1,0,0,1,1); return g.getImageData(0,0,1,1).data[3]; }
    catch(_){ return 0; }
  }
  function glowPic(ctx,rgb){
    let e=GLOWS.get(rgb); if(e)return had(ctx,e).img;
    if(GLOWS.size>=GLOW_MAX)return null;
    const doc=ctx.canvas&&ctx.canvas.ownerDocument; if(!doc||typeof doc.createElement!=='function')return null;
    const c=canvasOf(doc); c.width=c.height=GLOW_PX; const x=c.getContext&&c.getContext('2d',CPU_2D); if(!x)return null;
    const h=GLOW_PX/2, g=x.createRadialGradient(h,h,0,h,h,h); g.addColorStop(0,'rgba('+rgb+',1)'); g.addColorStop(1,'rgba('+rgb+',0)'); x.fillStyle=g; x.beginPath(); x.arc(h,h,h,0,TAU); x.fill();
    e={img:c}; GLOWS.set(rgb,e); settle(e,c); return c;
  }
  /* Small pictures painted once (2026-11-25, the speed check on the test Xiaomi: a Popcorn Blast's kernels drew seven
     arcs each and a Stink Cloud's puffs made a radial gradient each, on every frame, some 850 canvas calls a frame): a
     kernel at its size step, a puff's three layers at its size step, each painted the first time it is drawn onto a
     canvas k device px a unit, settled to a bitmap as the glows are, then drawn with drawImage: the same shapes, colours
     and layers. A board with no document, or past PIC_MAX pictures, paints them as before. */
  const PICS=new Map(),PIC_MAX=160;
  function pic(ctx,key,half,k,paint){ let e=PICS.get(key); if(e)return had(ctx,e);
    if(PICS.size>=PIC_MAX)return null;
    const doc=ctx.canvas&&ctx.canvas.ownerDocument; if(!doc||typeof doc.createElement!=='function')return null;
    const n=Math.max(2,Math.ceil(2*half*k)), c=canvasOf(doc); c.width=c.height=n; const x=c.getContext&&c.getContext('2d',CPU_2D); if(!x)return null;
    x.translate(n/2,n/2); x.scale(k,k); try{ paint(x); }catch(_){ return null; }
    e={img:c,half:n/2/k}; PICS.set(key,e); settle(e,c); return e; }
  const picAt=(ctx,e)=>ctx.drawImage(e.img,-e.half,-e.half,2*e.half,2*e.half);
  /* A Trick's props as pictures (2026-11-27, the park board's speed check round 19 on a Galaxy A50: Tricks at 15 frames
     a second, 22 with the engine's pictures not drawn; in the cloud, Startle Horn's horn and stars, Amp Up's speaker and
     notes and Stink Cloud's bomb and flies were its most painted shapes): a prop of one shape (its key) is painted once
     at the resolution it is drawn at and drawn as a picture where it would have been painted: the same shapes and
     colours. A prop drawn at one size (crisp), upright and unstretched, is painted at exactly that resolution and copied
     pixel for pixel to the whole device pixel nearest its place (as crisp as painting it there); any other is painted at
     or above its
     resolution in eighth-octave steps (drawn down by less than a tenth) under the transform it would have had. A prop
     fading is drawn as one picture at its alpha (its parts no longer show through each other). Kept for the PROP_MAX
     most recently drawn; a board with no document paints it as before (false). */
  const PROPS=new Map(),PROP_MAX=320;
  function propAt(ctx,key,half,paint,crisp){
    const m=ctx.getTransform?ctx.getTransform():null; if(!m)return false;
    const ma=m.a, mb=m.b, mc=m.c, md=m.d;
    const px=Math.sqrt(Math.max(ma*ma+mb*mb,mc*mc+md*md)); if(!(px>0))return false;
    const flat=!!crisp&&Math.abs(mb)<1e-9&&Math.abs(mc)<1e-9&&Math.abs(ma-md)<1e-9&&ma>0;
    const lv=flat?'='+ma.toFixed(4):'@'+Math.ceil(Math.log2(px)*8-1e-6);
    const e=propEntry(ctx,key+lv,flat?ma:Math.pow(2,Math.ceil(Math.log2(px)*8-1e-6)/8),half,paint); if(!e)return false;
    if(flat){ ctx.setTransform(1,0,0,1,Math.round(m.e)-e.n/2,Math.round(m.f)-e.n/2); ctx.drawImage(e.img,0,0); ctx.setTransform(ma,mb,mc,md,m.e,m.f); return true; }
    ctx.drawImage(e.img,-e.half,-e.half,2*e.half,2*e.half); return true;
  }
  /* a prop's picture painted k device px a unit, kept by its id (key and level), the most recently drawn last */
  function propEntry(ctx,id,k,half,paint){ let e=PROPS.get(id);
    if(e){ PROPS.delete(id); PROPS.set(id,e); return had(ctx,e); }
    const doc=ctx.canvas&&ctx.canvas.ownerDocument; if(!doc||typeof doc.createElement!=='function')return null;
    const n=Math.max(2,2*Math.ceil(half*k)), c=canvasOf(doc); c.width=c.height=n; const x=c.getContext&&c.getContext('2d',CPU_2D); if(!x)return null;
    x.translate(n/2,n/2); x.scale(k,k); try{ paint(x); }catch(_){ return null; }
    e={img:c,half:n/2/k,n}; PROPS.set(id,e); settle(e,c);
    if(PROPS.size>PROP_MAX)PROPS.delete(PROPS.keys().next().value);
    return e; }
  /* Blurred shadows painted on the processor (2026-11-28, the park board's speed check round 31 on a Galaxy A50: a
     calmed board's Tricks ran 34 frames a second as drawn and 41 with no shadow or filter drawn, and the only drawings
     casting a blurred shadow on every frame were the aim's dial and the Snowball Fight's sight). A phone's GPU draws a
     blurred shadow in passes of its own, off the canvas and back, so a drawing that casts one is painted here instead:
     on a small scratch canvas on the processor, under the same transform moved by whole device pixels and at the same
     alpha, then copied onto the canvas pixel for pixel. The same pixels: the canvas lays each draw over what is there,
     and the drawing's draws laid over each other first and then over the canvas come to the same. A canvas whose draws
     are not simply laid over (a blend, a filter or a shadow of its own), one with no document, or a drawing over
     CPU_MAX pixels is drawn on the canvas as before (false). x0..y1 is the drawing's box in the canvas's units, pad
     its blur's reach in device pixels. */
  /* (2026-11-29, round 38's recording on the A50 with Tricks playing: copying the scratch canvas was the page's costliest
     drawImage, 31 ms a second for the dials alone, as the copy sends the whole scratch canvas, which only ever grew to
     the largest drawing painted on it.) The scratch canvases now take turns (SCR_N; a frame's next copy never paints
     over the one before) and each is only as large as the drawing, in 16 px steps. */
  /* (2026-11-29, round 40 on the A50, the lighter look of fx V18 against this, each pair in one stretch: fx V18 had
     both glows as two wider, fainter strokes of the same line on the canvas itself, and with Tricks playing it read
     9% slower than the processor's copy; its fewer pieces read 10% faster. So the dial and the sight are painted here
     again, and the pieces stay as few as fx V18 made them. A wide line on the phone's GPU costs more than the copy.) */
  /* (THE GPU SURFACE, 12 Dec 2026: a canvas the Surface holds as a layer of its scene keeps the scratch canvas it was
     handed and shows it when the scene is next drawn, with the pixels it holds by then; a scratch canvas painted
     twice in one frame of such a canvas would show its second drawing twice. There the scratch canvases go by the
     frame, a set of their own: the context says which list its canvas is recording (ctx.list, the Surface's Painter;
     the number moves when the canvas is cleared whole, where a frame starts), each drawing of a frame takes the next
     canvas, one more is made when a frame has more drawings than there are, and the next frame starts again at the
     first. Past SCR_MAX a drawing is drawn on the canvas itself (false). A 2D context has no list, and its scratch
     canvases take turns as before.) */
  const SCR=[], SCR_N=4; let scrAt=0; const CPU_MAX=640*640;
  const SCRF=[], SCR_MAX=24; let scrFor=null, scrList=-1, scrN=0;
  function viaCpu(ctx,x0,y0,x1,y1,pad,paint,box){
    const m=ctx.getTransform?ctx.getTransform():null, cv=ctx.canvas; if(!m||!cv)return false;
    if(ctx.globalCompositeOperation!=='source-over'||(ctx.filter&&ctx.filter!=='none')||ctx.shadowBlur>0||ctx.shadowOffsetX||ctx.shadowOffsetY)return false;
    let X0=Infinity,Y0=Infinity,X1=-Infinity,Y1=-Infinity;
    for(let i=0;i<4;i++){ const u=i&1?x1:x0, v=i&2?y1:y0, X=m.a*u+m.c*v+m.e, Y=m.b*u+m.d*v+m.f; if(X<X0)X0=X; if(X>X1)X1=X; if(Y<Y0)Y0=Y; if(Y>Y1)Y1=Y; }
    X0=Math.max(0,Math.floor(X0-pad)); Y0=Math.max(0,Math.floor(Y0-pad)); X1=Math.min(cv.width,Math.ceil(X1+pad)); Y1=Math.min(cv.height,Math.ceil(Y1+pad));
    const W=X1-X0, H=Y1-Y0; if(!(W>0&&H>0))return true; if(W*H>CPU_MAX)return false;
    const li=typeof ctx.list==='number'?ctx.list:-1; let s;
    if(li>=0){
      if(scrFor!==cv||scrList!==li){ scrFor=cv; scrList=li; scrN=0; }
      if(scrN>=SCR_MAX)return false;
      s=SCRF[scrN]; if(!s){ const doc=cv.ownerDocument; if(!doc||typeof doc.createElement!=='function')return false; const c=canvasOf(doc), g=c.getContext&&c.getContext('2d',CPU_2D); if(!g)return false; s=SCRF[scrN]={c,g}; }
      scrN++;
    } else {
      s=SCR[scrAt]; if(!s){ const doc=cv.ownerDocument; if(!doc||typeof doc.createElement!=='function')return false; const c=canvasOf(doc), g=c.getContext&&c.getContext('2d',CPU_2D); if(!g)return false; s=SCR[scrAt]={c,g}; }
      scrAt=(scrAt+1)%SCR_N;
    }
    const c=s.c, g=s.g, cw=Math.ceil(W/16)*16, ch=Math.ceil(H/16)*16;
    if(c.width!==cw||c.height!==ch){ c.width=cw; c.height=ch; } else{ g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,W,H); }
    g.save(); g.setTransform(m.a,m.b,m.c,m.d,m.e-X0,m.f-Y0); g.globalAlpha=ctx.globalAlpha; g.lineJoin=ctx.lineJoin; g.miterLimit=ctx.miterLimit;
    let ok=true; try{ paint(g); }catch(_){ ok=false; } g.restore(); if(!ok)return false;
    ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1;
    /* (box: only this part of what was painted, in the canvas's pixels) */
    const l=box?Math.max(X0,box[0]):X0, t=box?Math.max(Y0,box[1]):Y0, w=(box?Math.min(X1,box[2]):X1)-l, h=(box?Math.min(Y1,box[3]):Y1)-t;
    if(w>0&&h>0)ctx.drawImage(c,l-X0,t-Y0,w,h,l,t,w,h); ctx.restore(); return true;
  }
  /* a blur's reach in device pixels (the canvas's shadow is a Gaussian of half the blur, drawn out to three of those) */
  const blurPad=b=>Math.ceil(1.5*b)+3;
  const fontsOf=ctx=>{ const d=ctx.canvas&&ctx.canvas.ownerDocument; return d&&d.fonts&&d.fonts.status||''; };
  /* The device transform when it only scales evenly and moves (the park board's), else null */
  const flatOf=ctx=>{ const m=ctx.getTransform?ctx.getTransform():null; return m&&Math.abs(m.b)<1e-9&&Math.abs(m.c)<1e-9&&Math.abs(m.a-m.d)<1e-9&&m.a>0?m:null; };
  /* A rounded box's glow as pictures (2026-11-27, the park board's speed check round 20 on a Galaxy A50: Spotlight with
     Grand Parade the slowest Tricks, 12 frames a second; in the cloud, drawn the phone's way, the soft glow round the
     three stages' outlines during the Parade's aim, blurred afresh on every frame, was the Parade's largest cost). The
     glow is the canvas shadow of rr(x,y,w,h,r) stroked lw wide: painted once for each blur (shadowBlur in half-pixel
     steps) round a small box with the same corners, line and place within a device pixel, then laid round the real box
     in eight pieces: the four corners as painted, the four sides drawn out from a strip of the small box's middle, where
     a side's glow is the same all along, each piece on whole device pixels. Only the glow: the caller strokes the line
     after it, as the canvas draws a shadow and then its line. col is opaque; the glow is drawn at alpha a (the line's
     own alpha, as its shadow is). A board with no document, or one drawn turned or stretched, draws nothing (false). */
  const RRG=new Map(),RRG_MAX=96;
  function rrGlow(ctx,x,y,w,h,r,lw,col,blur,a){
    const m=flatOf(ctx); if(!m||!(blur>0))return false;
    const k=m.a, X=x*k+m.e, Y=y*k+m.f, W=w*k, H=h*k, B=Math.max(.5,Math.round(blur*2)/2), L=lw*k, R=r*k;
    const M=Math.ceil(1.5*B)+3, P=Math.ceil(L/2+M)+2, reach=Math.ceil(R+L/2+M)+2, fx=X-Math.floor(X), fy=Y-Math.floor(Y);
    const n=Math.max(0,Math.floor(W-(2*reach+8))), q=Math.max(0,Math.floor(H-(2*reach+8))), wm=W-n, hm=H-q;
    const key=[R.toFixed(3),L.toFixed(3),B,fx.toFixed(3),fy.toFixed(3),wm.toFixed(3),hm.toFixed(3),col].join('|');
    let e=RRG.get(key);
    if(e){ RRG.delete(key); RRG.set(key,e); had(ctx,e); }
    else{
      const doc=ctx.canvas&&ctx.canvas.ownerDocument; if(!doc||typeof doc.createElement!=='function')return false;
      const PW=Math.ceil(fx+wm)+2*P, PH=Math.ceil(fy+hm)+2*P, c=canvasOf(doc); c.width=PW; c.height=PH;
      const g=c.getContext&&c.getContext('2d',CPU_2D); if(!g)return false;
      /* the line itself drawn well off the picture and only its shadow brought onto it (a shadow's offset is in device
         pixels, whatever the transform) */
      const off=PW+PH+64; rr(g,fx+P-off,fy+P,wm,hm,R); g.lineWidth=L; g.strokeStyle=col; g.shadowColor=col; g.shadowBlur=B; g.shadowOffsetX=off; g.stroke();
      const cx=[0,Math.ceil(fx+P+reach),Math.floor(fx+P+wm-reach),PW], cy=[0,Math.ceil(fy+P+reach),Math.floor(fy+P+hm-reach),PH];
      e={img:c,cx,cy,ok:cx[2]-cx[1]>=4&&cy[2]-cy[1]>=4};
      RRG.set(key,e); settle(e,c);
      if(RRG.size>RRG_MAX)RRG.delete(RRG.keys().next().value);
    }
    if(!e.ok&&(n||q))return false;
    const ox=Math.floor(X)-P, oy=Math.floor(Y)-P, cx=e.cx, cy=e.cy, ga=ctx.globalAlpha;
    ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=ga*Math.min(1,a);
    if(!e.ok) ctx.drawImage(e.img,ox,oy);
    else for(let i=0;i<3;i++) for(let j=0;j<3;j++){ if(i===1&&j===1)continue;
      /* a side's middle is drawn out from its inner columns (rows), all alike; a corner as painted */
      const sx=i===1&&n?cx[1]+1:cx[i], sw=i===1&&n?cx[2]-cx[1]-2:cx[i+1]-cx[i], sy=j===1&&q?cy[1]+1:cy[j], sh=j===1&&q?cy[2]-cy[1]-2:cy[j+1]-cy[j];
      const dx=ox+cx[i]+(i===2?n:0), dw=cx[i+1]-cx[i]+(i===1?n:0), dy=oy+cy[j]+(j===2?q:0), dh=cy[j+1]-cy[j]+(j===1?q:0);
      if(sw>0&&sh>0&&dw>0&&dh>0) ctx.drawImage(e.img,sx,sy,sw,sh,dx,dy,dw,dh); }
    ctx.restore(); return true;
  }
  /* The Spotlight's dimming as a picture (the same round): the board darkened all over but for a pool round the aim,
     the dark rising from none at r0 to full at r1 (its radial gradient). Painted once as a ring of that gradient at full
     dark, it is drawn round the pool on whole device pixels at the dark's alpha, and the rest of the board is filled
     with the dark in four boxes that meet it on those pixels. The same pixels as the gradient, the ring drawn down or
     up from its picture. Not for a board with its own outline (a card's dialog: S.fillBoard) or one drawn turned.
     THE RING DRAWS OR THE GRADIENT DOES (2026-12-05, the owner's iPhone 13: the Spotlight's pool a hard lit square):
     the four boxes darken the board right up to the square the ring is drawn in, so a ring that draws nothing leaves
     that square undimmed, a lit rectangle with hard edges round the aim. Its picture is kept only when its corner,
     full dark as painted, reads full: on its canvas as soon as it is painted (a canvas WebKit gave no pixels, past its
     canvas memory, draws nothing and reads empty), and on its bitmap when that is made (else the canvas is drawn).
     Until one is kept the board is darkened with the gradient itself, as wherever this picture cannot be, and a
     failed one is tried again only after DIM_RETRY draws. The pictures the phone drops later are let go at the loss
     (forgetPictures). */
  let DIM=null, DIM_SKIP=0; const DIM_R=256, DIM_PAD=8, DIM_RETRY=90;
  function dimPool(ctx,cx,cy,r0,r1,rgb,dark,x0,y0,x1,y1){
    const m=flatOf(ctx); if(!m)return false;
    if(!DIM){ const doc=ctx.canvas&&ctx.canvas.ownerDocument; if(!doc||typeof doc.createElement!=='function')return false;
      if(DIM_SKIP>0){ DIM_SKIP--; return false; }
      const N=2*(DIM_R+DIM_PAD), c=canvasOf(doc); c.width=c.height=N; const g=c.getContext&&c.getContext('2d',CPU_2D); if(!g)return false;
      const h=N/2, gr=g.createRadialGradient(h,h,DIM_R*r0/r1,h,h,DIM_R); gr.addColorStop(0,'rgba('+rgb+',0)'); gr.addColorStop(1,'rgba('+rgb+',1)'); g.fillStyle=gr; g.fillRect(0,0,N,N);
      if(alphaAt(doc,c,0,0)<250){ c.width=c.height=0; DIM_SKIP=DIM_RETRY; return false; }
      DIM={img:c,rgb,r01:r0/r1}; settle(DIM,c,b=>alphaAt(doc,b,0,0)>=250); }
    had(ctx,DIM);
    if(DIM.rgb!==rgb||Math.abs(DIM.r01-r0/r1)>1e-9)return false;
    const k=m.a, X=cx*k+m.e, Y=cy*k+m.f, Rd=r1*k, s=Rd/DIM_R;
    const qx0=Math.floor(X-Rd)-1, qy0=Math.floor(Y-Rd)-1, qx1=Math.ceil(X+Rd)+1, qy1=Math.ceil(Y+Rd)+1;
    if(Math.max(qx1-X,X-qx0,qy1-Y,Y-qy0)/s>DIM_R+DIM_PAD)return false;
    const bx0=x0*k+m.e, by0=y0*k+m.f, bx1=x1*k+m.e, by1=y1*k+m.f, h=DIM_R+DIM_PAD;
    ctx.save(); ctx.setTransform(1,0,0,1,0,0);
    ctx.fillStyle='rgba('+rgb+','+dark+')';
    const my0=Math.max(qy0,by0), my1=Math.min(qy1,by1);
    if(qy0>by0) ctx.fillRect(bx0,by0,bx1-bx0,Math.min(qy0,by1)-by0);
    if(by1>qy1) ctx.fillRect(bx0,Math.max(qy1,by0),bx1-bx0,by1-Math.max(qy1,by0));
    if(qx0>bx0&&my1>my0) ctx.fillRect(bx0,my0,Math.min(qx0,bx1)-bx0,my1-my0);
    if(bx1>qx1&&my1>my0) ctx.fillRect(Math.max(qx1,bx0),my0,bx1-Math.max(qx1,bx0),my1-my0);
    /* the ring inside the board only, as the gradient filled it */
    ctx.beginPath(); ctx.rect(bx0,by0,bx1-bx0,by1-by0); ctx.clip();
    ctx.globalAlpha*=Math.min(1,dark);
    ctx.drawImage(DIM.img,h+(qx0-X)/s,h+(qy0-Y)/s,(qx1-qx0)/s,(qy1-qy0)/s,qx0,qy0,qx1-qx0,qy1-qy0);
    ctx.restore(); return true;
  }
  function glow(ctx,x,y,r,rgb,a){ if(!(a>0.003)||!(r>.5))return;
    const p=glowPic(ctx,rgb); if(p){ const ga=ctx.globalAlpha; ctx.globalAlpha=ga*Math.min(1,a); ctx.drawImage(p,x-r,y-r,2*r,2*r); ctx.globalAlpha=ga; return; }
    const g=ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,'rgba('+rgb+','+a+')'); g.addColorStop(1,'rgba('+rgb+',0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill(); }
  function ring(ctx,x,y,r,lw,col,a){ if(!(a>0.003)||!(r>0)||!(lw>0))return; ctx.save(); ctx.globalAlpha*=a; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.lineWidth=lw; ctx.strokeStyle=col; ctx.stroke(); ctx.restore(); }
  function dialRing(ctx,x,y,r,lw){ ctx.save(); ctx.lineCap='round'; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.strokeStyle='rgba(6,6,20,.55)'; ctx.lineWidth=lw+1.6; ctx.stroke(); ctx.restore(); }
  function dialArc(ctx,x,y,r,p,col,lw){ ctx.save(); ctx.lineCap='round'; ctx.beginPath(); ctx.arc(x,y,r,-Math.PI/2,-Math.PI/2+TAU*p); ctx.strokeStyle=col; ctx.lineWidth=lw; ctx.shadowColor=col; ctx.shadowBlur=6; ctx.stroke(); ctx.restore(); }
  function dialPaint(ctx,x,y,r,p,col,lw){ dialRing(ctx,x,y,r,lw); if(p>0) dialArc(ctx,x,y,r,p,col,lw); }
  /* An aim's dial: its arc's glow painted on the processor (viaCpu). Since 2026-11-29 (round 38's recording on the A50:
     the dials' copies the costliest drawImage of the page) its dark ring is drawn on the canvas itself and only the lit
     arc with its glow is painted on the processor, in the box of the arc as far as it has run (its ends, the quarter
     turns it passes, half its width round them; viaCpu adds the glow's reach). The same pixels: the canvas lays the
     arc over the ring, and the arc laid over the ring first and then over the canvas comes to the same. */
  function dial(ctx,x,y,r,p,col,lw){ lw=lw||2.6; if(!(p>0)){ dialPaint(ctx,x,y,r,p,col,lw); return; }
    dialRing(ctx,x,y,r,lw);
    const a0=-Math.PI/2, a1=a0+TAU*Math.min(1,p); let x0=Math.min(Math.cos(a0),Math.cos(a1)), x1=Math.max(Math.cos(a0),Math.cos(a1)), y0=Math.min(Math.sin(a0),Math.sin(a1)), y1=Math.max(Math.sin(a0),Math.sin(a1));
    for(let q=0;q<4;q++){ const a=q*Math.PI/2; if(a>a0&&a<a1||a+TAU>a0&&a+TAU<a1){ x0=Math.min(x0,Math.cos(a)); x1=Math.max(x1,Math.cos(a)); y0=Math.min(y0,Math.sin(a)); y1=Math.max(y1,Math.sin(a)); } }
    if(typeof ctx.list==='number'&&dialParts(ctx,x,y,r,p,col,lw))return;
    const h=lw/2+.5; if(viaCpu(ctx,x+x0*r-h,y+y0*r-h,x+x1*r+h,y+y1*r+h,blurPad(6),g=>dialArc(g,x,y,r,p,col,lw)))return; dialArc(ctx,x,y,r,p,col,lw); }
  /* THE DIAL REPAINTS ONLY ITS TIP (24 Dec 2026, the lab's list of what a Trick sends up): the arc was painted whole and
     sent up at every frame of an aim, 100 KB of picture at a time, though all of it but the end that runs is what the
     frame before had. On the GPU Surface a dial that stands still (its place inside a pixel, its size and its colour
     are the key, asked for a third time) is painted once as far as DIAL_END, and that picture is laid by whole pixels
     up to a cut a few degrees behind the tip; only the box D round the arc from the cut to the tip is painted and sent.
     The same arc: a point of it is seen no further than reach (half its line and three sigmas of its glow), the cut lies
     across it (down where it runs level, level where it runs down, never under 45 degrees to it), so past D, 1.5
     reaches round that piece, the picture and the arc of the moment have the same points in reach; and D is painted
     with the glow's three sigmas more on each side, as a shadow takes only what is on its canvas. Not to the bit: the
     browser cuts an arc into pieces by its length, so the edge of today's own line stirred by up to 66 levels of 255
     from a frame to the next; the picture stands still and is as near to it as that. A small dial (its far side in
     reach of a cut), or one drawn faded, turned or stretched, is painted whole as before. */
  const DIALS=new Map(), DIALS_MAX=16, DIAL_STEP=10, DIAL_END=310;
  function dialParts(ctx,x,y,r,p,col,lw){
    const m=flatOf(ctx), cv=ctx.canvas; if(!m||!cv||ctx.globalAlpha!==1)return false;
    const k=m.a, R=r*k, reach=lw*k/2+9, far=Math.ceil(1.5*reach)+1; if(R<4*reach)return false;
    const X=x*k+m.e, Y=y*k+m.f, cx=Math.floor(X), cy=Math.floor(Y), key=[(X-cx).toFixed(3),(Y-cy).toFixed(3),R.toFixed(3),(lw*k).toFixed(3),col].join('|');
    let e=DIALS.get(key); if(e)DIALS.delete(key); else e={img:null,h:0,n:0}; DIALS.set(key,e);
    if(DIALS.size>DIALS_MAX)DIALS.delete(DIALS.keys().next().value);
    /* the tip and the cut, in degrees from the top */
    const tip=360*Math.min(1,p), cut=Math.min(DIAL_END,Math.floor((tip-5)/DIAL_STEP)*DIAL_STEP); if(++e.n<3||cut<=0)return false;
    const h=Math.ceil(R+reach)+3;
    if(!e.img){
      const doc=cv.ownerDocument; if(!doc||typeof doc.createElement!=='function')return false;
      const c=canvasOf(doc); c.width=c.height=2*h; const g=c.getContext&&c.getContext('2d',CPU_2D); if(!g)return false;
      g.setTransform(k,0,0,k,h-cx+m.e,h-cy+m.f); dialArc(g,x,y,r,DIAL_END/360,col,lw); e.img=c;
    }
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
    const at=d=>{ const a=d/360*TAU, u=x+r*Math.sin(a), v=y-r*Math.cos(a); if(u<x0)x0=u; if(u>x1)x1=u; if(v<y0)y0=v; if(v>y1)y1=v; };
    at(cut); at(tip); for(let d=90;d<360;d+=90)if(d>cut&&d<tip)at(d);
    const D=[Math.floor(x0*k+m.e)-far,Math.floor(y0*k+m.f)-far,Math.ceil(x1*k+m.e)+far,Math.ceil(y1*k+m.f)+far];
    /* (the tip first: the processor's way may refuse) */
    if(!viaCpu(ctx,x0,y0,x1,y1,far+10,g=>dialArc(g,x,y,r,p,col,lw),D))return false;
    const a=cut/360*TAU, Sx=Math.floor(X+R*Math.sin(a)), Sy=Math.floor(Y-R*Math.cos(a)), ov=Math.ceil(reach)+1, L=cx-h, T=cy-h, E=cx+h, B=cy+h;
    ctx.save(); ctx.setTransform(1,0,0,1,0,0);
    const put=(l,t,q,b)=>{ if(q>l&&b>t)ctx.drawImage(e.img,l-L,t-T,q-l,b-t,l,t,q-l,b-t); };
    /* a piece of the picture less D: over it, under it, and on either side */
    const less=(l,t,q,b)=>{ if(!(q>l&&b>t))return; if(D[0]>=q||D[2]<=l||D[1]>=b||D[3]<=t){ put(l,t,q,b); return; }
      const s=Math.max(t,D[1]), w=Math.min(b,D[3]); put(l,t,q,s); put(l,w,q,b); put(l,s,Math.max(l,D[0]),w); put(Math.min(q,D[2]),s,q,w); };
    if(cut<45)less(cx-ov,T,Sx,cy);
    else if(cut<135){ less(cx-ov,T,E,Math.min(cy,Sy)); less(cx,cy,E,Sy); }
    else{ less(cx-ov,T,E,cy);
      if(cut<225)less(Sx,cy,E,B);
      else{ less(cx,cy,E,B); less(L,Math.max(Sy,cy),cx,B); less(L,Sy,cx-ov,cy); } }
    ctx.restore(); return true;
  }
  function sparkle(ctx,x,y,s,a,col){ if(!(a>0)||!(s>0))return; ctx.save(); ctx.globalAlpha*=a; ctx.fillStyle=col||'#fff'; ctx.beginPath(); ctx.moveTo(x,y-s); ctx.quadraticCurveTo(x,y,x+s,y); ctx.quadraticCurveTo(x,y,x,y+s); ctx.quadraticCurveTo(x,y,x-s,y); ctx.quadraticCurveTo(x,y,x,y-s); ctx.fill(); ctx.restore(); }
  function starPath(ctx,x,y,r1,r2,n,rot){ ctx.beginPath(); for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n-Math.PI/2, r=i%2?r2:r1; ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);} ctx.closePath(); }
  function burst(ctx,x,y,r1,r2,n,rot,seed,fill,stroke){ const R=rng(seed); ctx.beginPath(); for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n, r=(i%2?r2:r1)*(.82+R()*.36); ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);} ctx.closePath(); ctx.fillStyle=fill; ctx.fill(); if(stroke){ctx.lineWidth=2; ctx.lineJoin='round'; ctx.strokeStyle=stroke; ctx.stroke();} }
  function drop(ctx,x,y,vx,vy,r,col){ const a=Math.atan2(vy,vx), L=r*(1+Math.min(2.2,Math.hypot(vx,vy)/170)); ctx.save(); ctx.translate(x,y); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0,0,L,r,0,0,TAU); ctx.fillStyle=col; ctx.fill(); ctx.restore(); }
  function blob(ctx,x,y,r,n,seed){ const R=rng(seed), pts=[]; for(let i=0;i<n;i++){const a=i/n*TAU, q=r*(.7+R()*.55); pts.push([x+Math.cos(a)*q,y+Math.sin(a)*q]);} ctx.beginPath(); ctx.moveTo((pts[n-1][0]+pts[0][0])/2,(pts[n-1][1]+pts[0][1])/2); for(let i=0;i<n;i++){const p0=pts[i], p1=pts[(i+1)%n]; ctx.quadraticCurveTo(p0[0],p0[1],(p0[0]+p1[0])/2,(p0[1]+p1[1])/2);} ctx.closePath(); }
  function withA(ctx,a,fn){ if(!(a>0.003))return; ctx.save(); ctx.globalAlpha*=a; fn(); ctx.restore(); }
  /* Many small pieces with fewer canvas calls (2026-11-29, the park board's speed check round 38 on a Galaxy A50:
     Tricks playing at 36 frames a second, 40 against 50 with the Tricks' own pictures left out, and a phone pays for
     every canvas call; a Grand Parade's 120 confetti each took a save, an alpha, a translate, a rotate, a scale, a
     colour, a fill and a restore). base(ctx) saves the canvas once and reads its transform and alpha into plain numbers
     (each field of a DOMMatrix is a call of its own); place() then sets a piece's whole transform in one call,
     M x T(x,y) x R(rot) x S(sx,sy), the transform the translate, rotate and scale made, so the same pixels; home() puts
     the transform and alpha back before anything else is drawn, and done() restores the canvas once. A canvas without
     getTransform (a sandbox) gets null, and its pieces draw as before. */
  function base(ctx){ const m=typeof ctx.getTransform==='function'?ctx.getTransform():null; if(!m)return null; ctx.save();
    return {a:m.a,b:m.b,c:m.c,d:m.d,e:m.e,f:m.f,ga:ctx.globalAlpha,op:ctx.globalCompositeOperation,mv:false,al:-1,fs:null}; }
  function place(ctx,B,x,y,rot,sx,sy){ const c=Math.cos(rot), s=Math.sin(rot); B.mv=true;
    ctx.setTransform((B.a*c+B.c*s)*sx,(B.b*c+B.d*s)*sx,(B.c*c-B.a*s)*sy,(B.d*c-B.b*s)*sy,B.a*x+B.c*y+B.e,B.b*x+B.d*y+B.f); }
  function alphaOf(ctx,B,a){ if(a!==B.al){ ctx.globalAlpha=B.ga*a; B.al=a; } }
  function fillOf(ctx,B,col){ if(col!==B.fs){ ctx.fillStyle=col; B.fs=col; } }
  function home(ctx,B){ if(B.mv){ ctx.setTransform(B.a,B.b,B.c,B.d,B.e,B.f); B.mv=false; } if(B.al!==-1){ ctx.globalAlpha=B.ga; B.al=-1; } B.fs=null; }
  function done(ctx,B){ if(B)ctx.restore(); }
  /* a confetto, a droplet, a kernel and an ice crystal, each as its draw function above draws it, in fewer calls */
  function confettoAt(ctx,B,x,y,w,h,rot,flip,col,a){ if(!(a>0.003))return; place(ctx,B,x,y,rot,1,Math.max(.15,Math.abs(flip))); alphaOf(ctx,B,a); fillOf(ctx,B,col); ctx.fillRect(-w/2,-h/2,w,h); }
  function dropAt(ctx,B,x,y,vx,vy,r,col,a){ if(!(a>0.003))return; const ang=Math.atan2(vy,vx), L=r*(1+Math.min(2.2,Math.hypot(vx,vy)/170));
    place(ctx,B,x,y,ang,1,1); alphaOf(ctx,B,a); ctx.beginPath(); ctx.ellipse(0,0,L,r,0,0,TAU); fillOf(ctx,B,col); ctx.fill(); }
  function popcornAt(ctx,B,x,y,s,rot,a){ if(!(s>.05)||!(a>0.003))return; const q=Math.round(s*5)/5, e=q>0?(PICS.get('pop:'+q)||pic(ctx,'pop:'+q,q*1.64+.5,8,c=>paintPopcorn(c,q))):null;
    if(!e){ home(ctx,B); drawPopcorn(ctx,x,y,s,rot,a); return; }
    place(ctx,B,x,y,rot,s/q,s/q); alphaOf(ctx,B,a); picAt(ctx,e); }
  /* the crystal's six-point star (starPath's, at unit size and no turn), made once; place() turns and sizes it */
  let STAR6=null;
  /* a crisp prop at (x,y) on a canvas that only scales evenly and moves: its picture copied to the whole device pixel
     nearest its place, as propAt does under translate(x,y) (false when the canvas turns or stretches, or there is no
     picture) */
  function propFlatAt(ctx,B,key,half,paint,x,y,a){ if(!(Math.abs(B.b)<1e-9&&Math.abs(B.c)<1e-9&&Math.abs(B.a-B.d)<1e-9&&B.a>0))return false;
    const e=propEntry(ctx,key+'='+B.a.toFixed(4),B.a,half,paint); if(!e)return false;
    B.mv=true; ctx.setTransform(1,0,0,1,Math.round(B.a*x+B.c*y+B.e)-e.n/2,Math.round(B.b*x+B.d*y+B.f)-e.n/2); alphaOf(ctx,B,a); ctx.drawImage(e.img,0,0); return true; }
  function star6(){ if(STAR6!==null)return STAR6||null; if(typeof Path2D!=='function'){ STAR6=false; return null; }
    const P=new Path2D(); for(let i=0;i<12;i++){ const a=i*Math.PI/6-Math.PI/2, r=i%2?.55:1.9; P.lineTo(Math.cos(a)*r,Math.sin(a)*r); } P.closePath(); STAR6=P; return P; }
  function crystalAt(ctx,B,x,y,s,rot,a){ if(!(a>0.003))return; const P=star6(); if(!P){ home(ctx,B); ctx.globalCompositeOperation=B.op; drawCrystal(ctx,x,y,s,rot,a); return; }
    place(ctx,B,x,y,rot,s,s); ctx.globalAlpha=B.ga*a; ctx.globalCompositeOperation=B.op; ctx.fillStyle='#EAFBFF'; ctx.fill(P);
    ctx.setTransform(B.a,B.b,B.c,B.d,B.e,B.f); B.mv=false; ctx.globalCompositeOperation='lighter';
    const r=s*3, g=r>.5?glowPic(ctx,'150,220,255'):null; if(g){ ctx.globalAlpha=B.ga*a*.5; ctx.drawImage(g,x-r,y-r,2*r,2*r); } else glow(ctx,x,y,r,'150,220,255',.5);
    B.al=-2; B.fs=null; }
  /* Words painted once (2026-11-25, round 8 of the speed check on the test Xiaomi: an Amp Up's rate and a Cut Zone's
     chips set a font, measured and drew their text, the chips with a shadow, on every frame): each word, its colour and
     size at the board's resolution is one picture made the first time it shows (again once the fonts have loaded), then
     drawn with drawImage. A floating word lands on a whole device pixel, as crisp as the text it was. A board with no
     document, or turned or stretched, draws the text as before. */
  const TEXTS=new Map();
  const devPx=ctx=>{ const m=ctx.getTransform?ctx.getTransform():null; return m?{m,px:Math.hypot(m.a,m.b)||1,flat:Math.abs(m.b)<1e-6&&Math.abs(m.c)<1e-6&&Math.abs(m.a-m.d)<1e-6&&m.a>0}:null; };
  function textPic(ctx,key,txt,font,w,h,s,paint){
    const doc=ctx.canvas&&ctx.canvas.ownerDocument; if(!doc||typeof doc.createElement!=='function')return null;
    const id=key+'|'+Math.round(s*8)+'|'+(doc.fonts&&doc.fonts.status||''); let e=TEXTS.get(id); if(e)return had(ctx,e);
    const c=canvasOf(doc), x=c.getContext&&c.getContext('2d',CPU_2D); if(!x)return null;
    x.font=font; const tw=x.measureText(txt).width||0, W=2*Math.ceil((tw+w)*s/2), H=2*Math.ceil(h*s/2);
    c.width=Math.max(2,W); c.height=Math.max(2,H); x.setTransform(s,0,0,s,c.width/2,c.height/2); x.font=font;
    try{ paint(x,tw); }catch(_){ return null; }
    e={img:c,W:c.width,H:c.height,s}; TEXTS.set(id,e); settle(e,c);
    if(TEXTS.size>24)TEXTS.delete(TEXTS.keys().next().value);
    return e;
  }
  function floatText(ctx,txt,x,y,a,col,size){ if(!(a>0.003))return; const font='800 '+(size||11)+'px "Baloo 2", Nunito, sans-serif', d=devPx(ctx);
    const P=d&&d.flat&&txt?textPic(ctx,'f|'+col+'|'+(size||11)+'|'+txt,txt,font,8,(size||11)*1.6+6,d.px,x2=>{ x2.textAlign='center'; x2.textBaseline='middle'; x2.lineJoin='round'; x2.lineWidth=3; x2.strokeStyle='rgba(20,10,34,.9)'; x2.strokeText(txt,0,0); x2.fillStyle=col; x2.fillText(txt,0,0); }):null;
    if(P){ const m=d.m, X=m.a*x+m.c*y+m.e, Y=m.b*x+m.d*y+m.f; ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha*=Math.min(1,a); ctx.drawImage(P.img,Math.round(X-P.W/2),Math.round(Y-P.H/2)); ctx.restore(); return; }
    withA(ctx,a,()=>{ ctx.font=font; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.lineJoin='round'; ctx.lineWidth=3; ctx.strokeStyle='rgba(20,10,34,.9)'; ctx.strokeText(txt,x,y); ctx.fillStyle=col; ctx.fillText(txt,x,y); }); }
  /* A body in flight, drawn the way its tile is: the art inside its ring of dark. */
  function ghostTile(ctx,img,x,y,size,rot,alpha){ if(NO_TILES)return; withA(ctx,alpha,()=>{ ctx.translate(x,y); ctx.rotate(rot); const h=size/2; rr(ctx,-h,-h,size,size,size*.16); ctx.fillStyle='#0e0a24'; ctx.fill(); if(img&&img.complete&&img.naturalWidth>0){ const i=size*.09; ctx.save(); rr(ctx,-h+i,-h+i,size-2*i,size-2*i,size*.1); ctx.clip(); ctx.drawImage(img,-h+i,-h+i,size-2*i,size-2*i); ctx.restore(); } ctx.lineWidth=1; ctx.strokeStyle='rgba(4,6,14,.55)'; rr(ctx,-h,-h,size,size,size*.16); ctx.stroke(); }); }
  /* A body the effect carries itself, with no tile left to move: turned and squashed about its middle, as paintTrickFx
     draws a tile in flight. */
  function flyTile(ctx,img,x,y,size,rot,sx,sy){ if(NO_TILES)return; ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.scale(sx,sy); ghostTile(ctx,img,0,0,size,0,1); ctx.restore(); }
  /* A body that ends where it lands -- its transit Cut took the last of its Show Time -- leaves the way the board draws
     a death: the curtain call of its bow-out ghost (fxbow, about a pivot low on the card, with the violet ring and the
     four-spark puff), and over it the gold ring and confetti of a Finale, or the frost ring and the snowflake of a
     Finale the Freeze denied (exit.finale, exit.denied). k is the time since it landed; it is over in .9s. */
  const BOW=[[0,1,1,0,0,1],[.22,.96,.86,.04,0,1],[.55,1.06,1.02,-.1,-4,1],[1,.85,.85,-.36,3,0]], PUFF=['#FFE9A8','#DDB6FF','#8ff0e6','#FFD1E0'], CONFETTI=['#FFE9A8','#5FC0FF','#FF8FB0','#8ce85f'];
  function ovburst(k,d){ const u=k/d; if(!(u>=0&&u<1))return null; return u<.6?[lerp(.35,1.12,eo(u/.6)),lerp(.9,.55,eo(u/.6))]:[lerp(1.12,1.3,eo((u-.6)/.4)),lerp(.55,0,eo((u-.6)/.4))]; }
  function drawExit(ctx,img,x,y,size,k,exit){ if(NO_TILES)return; if(!(k>=0&&k<.9))return;
    const p=clamp(k/.55,0,1); let i=1; while(i<BOW.length-1&&p>BOW[i][0])i++;
    const A=BOW[i-1], B=BOW[i], q=eo(inv(A[0],B[0],p)), f=j=>lerp(A[j],B[j],q), piv=size*.38, h=size/2;
    withA(ctx,f(5),()=>{ ctx.translate(x,y+piv); ctx.scale(f(1),f(2)); ctx.translate(0,f(3)*size-piv); ctx.rotate(f(4)*Math.PI/180); ghostTile(ctx,img,0,0,size,0,1);
      if(exit&&exit.denied){ const a=ctx.globalAlpha, n=size*.09; rr(ctx,-h+n,-h+n,size-2*n,size-2*n,size*.1); ctx.clip(); ctx.globalCompositeOperation='saturation'; ctx.globalAlpha=a*.65; ctx.fillStyle='#808080'; ctx.fillRect(-h,-h,size,size); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=a*.14; ctx.fillStyle='#000'; ctx.fillRect(-h,-h,size,size); } });
    let b=ovburst(k,.5); if(b) ring(ctx,x,y,size*.6*b[0],size*.06,'rgba(221,182,255,.6)',b[1]);
    for(let j=0;j<4;j++){ const u=(k-j*.045)/.55; if(u<0||u>=1)continue; const c=PUFF[j]; withA(ctx,1-eo(u),()=>{ ctx.fillStyle=c; ctx.shadowColor=c; ctx.shadowBlur=size*.18; ctx.beginPath(); ctx.arc(x+size*(j*.15-.22),y-size*(.08+1.4*eo(u)),size*.05,0,TAU); ctx.fill(); }); }
    if(exit&&exit.finale){ b=ovburst(k,.6); if(b) withA(ctx,1,()=>{ ctx.shadowColor='rgba(252,217,122,.85)'; ctx.shadowBlur=size*.35; ring(ctx,x,y,size*.7*b[0],size*.08,'#FCD97A',b[1]); });
      for(let j=0;j<6;j++){ const u=(k-j*.025)/.7; if(u<0||u>=1)continue; const a=j*TAU/6; withA(ctx,1-eo(u),()=>{ ctx.translate(x+Math.sin(a)*size*.59,y-Math.cos(a)*size*.59-eo(u)*size*1.4); ctx.rotate(a); ctx.fillStyle=CONFETTI[j%4]; ctx.fillRect(-size*.065,-size*.1,size*.13,size*.2); }); } }
    if(exit&&exit.denied){ const u=clamp(k/.55,0,1), s=u<.6?lerp(.5,1.16,eo(u/.6)):lerp(1.16,1,eo((u-.6)/.4));
      withA(ctx,1,()=>{ ctx.shadowColor='rgba(143,216,255,.8)'; ctx.shadowBlur=size*.35; ring(ctx,x,y,size*.7*s,size*.08,'#8FD8FF',Math.min(1,u/.6)*(1-inv(.8,.9,k))); });
      b=ovburst(k,.5); if(b) withA(ctx,b[1],()=>{ ctx.translate(x,y); ctx.scale(b[0],b[0]); ctx.font='800 '+(size*.68).toFixed(1)+'px "Baloo 2", Nunito, sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.shadowColor='rgba(10,60,110,.85)'; ctx.shadowBlur=2; ctx.fillStyle='#EAF7FF'; ctx.fillText('\u2744',0,0); }); }
  }
  /* A body cut out where it lands (owner, 2026-11-09, the card exits canvas 54hqD31LC6FZv1f87Tq53v): the board's cut
     exit (Match.spawnActExit, .ax-cut in rivals.css) drawn here, for a body the toll of its move ended, once the Trick or
     the trait that moved it has flown it to a free spot on the stage it was moved to. A squash and a white flash, the
     slash in the colour of whoever cut it (exit.col), the card split on its diagonal and the halves falling away, five
     sparks along the cut. k is the time since it landed; it is over in .85s. */
  function drawCutExit(ctx,img,x,y,size,k,exit){ if(NO_TILES)return; if(!(k>=0&&k<.85))return;
    const h=size/2, sl=clamp((k-.05)/.1,0,1), sp=clamp((k-.15)/.62,0,1), e=1-(1-sp)*(1-sp), col=exit&&exit.col||'#FF6F9A';
    if(sp<=0){ const sq=k<.05?k/.05:1-(k-.05)/.1; ctx.save(); ctx.translate(x,y+h); ctx.scale(1+.1*sq,1-.12*sq); ctx.translate(-x,-y-h); ghostTile(ctx,img,x,y,size,0,1); ctx.restore();
      withA(ctx,.5*(k<.05?k/.05:1-sl),()=>{ rr(ctx,x-h,y-h,size,size,size*.16); ctx.fillStyle='#fff'; ctx.fill(); }); }
    else for(const sg of [-1,1]){ ctx.save(); ctx.translate(x+sg*size*.16*e,y+sg*size*.1*e+size*.55*sp*sp); ctx.rotate(sg*.28*e); ctx.beginPath();
      if(sg<0){ ctx.moveTo(-h-2,-h-2); ctx.lineTo(h+2,-h-2); ctx.lineTo(-h-2,h+2); } else { ctx.moveTo(h+2,-h-2); ctx.lineTo(h+2,h+2); ctx.lineTo(-h-2,h+2); }
      ctx.closePath(); ctx.clip(); ghostTile(ctx,img,0,0,size,0,1-sp); ctx.restore(); }
    const fade=1-clamp((k-.17)/.18,0,1);
    if(sl>0&&fade>0) withA(ctx,fade,()=>{ const L=size*.82, x0=x+L*.55, y0=y-L*.55; ctx.lineCap='round'; ctx.shadowColor=col; ctx.shadowBlur=size*.35; ctx.strokeStyle=col; ctx.lineWidth=size*.11;
      ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x0-2*L*.55*sl,y0+2*L*.55*sl); ctx.stroke(); ctx.shadowBlur=0; ctx.strokeStyle='#fff'; ctx.lineWidth=size*.045; ctx.stroke(); });
    if(k>.15&&k<.6){ const u=(k-.15)/.45; for(let i=0;i<5;i++){ const t=(i+.5)/5-.5, px=x-t*size*.9, py=y+t*size*.9, sg=i%2?1:-1, d=size*(.25+.5*u);
      withA(ctx,1-u,()=>{ ctx.fillStyle=i%2?'#fff':col; ctx.beginPath(); ctx.arc(px+sg*d*.7,py+sg*d*.7,size*.045,0,TAU); ctx.fill(); }); } }
  }
  /* How a body its move ended leaves where it lands: cut out, or the flourish of a Finale it fired (S.ended). */
  const endExit=exit=>exit&&exit.cut?drawCutExit:drawExit;
  /* The seconds a Cut Zone takes on each tick, as the chip the board prints for a Cut. */
  function zoneChip(ctx,txt,x,y,k){ if(!txt||k<0||k>1)return; let op,ty,sc;
    if(k<.17){const u=k/.17; op=u; ty=lerp(-.3,-.64,u); sc=lerp(.5,1.1,u);} else if(k<.44){const u=(k-.17)/.27; op=1; ty=lerp(-.64,-.86,u); sc=lerp(1.1,1,u);} else {const u=(k-.44)/.56; op=1-u; ty=lerp(-.86,-1.3,u); sc=lerp(1,.94,u);}
    const big=.85, font='800 '+(11*big)+'px "Baloo 2", Nunito, sans-serif', pad=3.5*big, hh=17*big, d=devPx(ctx);
    /* the chip as one picture at its largest (1.1), its shadow as wide on the screen at its hold (1) as it was drawn */
    const P=d?textPic(ctx,'z|'+txt,txt,font,pad*2+8,hh+8,d.px*1.1,(x2,tw)=>{ const w=pad*2+tw; x2.shadowColor='rgba(0,0,0,.6)'; x2.shadowBlur=4.4; x2.shadowOffsetY=1.1; rr(x2,-w/2,-hh/2,w,hh,4.5*big);
      x2.fillStyle='#C9F27A'; x2.fill(); x2.shadowColor='transparent'; x2.fillStyle='#1f3306'; x2.textBaseline='middle'; x2.textAlign='center'; x2.fillText(txt,0,1*big); }):null;
    ctx.save(); ctx.translate(x,y+ty*hh*1.5); ctx.scale(sc,sc); ctx.globalAlpha*=op;
    if(P){ ctx.drawImage(P.img,-P.W/2/P.s,-P.H/2/P.s,P.W/P.s,P.H/P.s); ctx.restore(); return; }
    ctx.font=font; const tw=ctx.measureText(txt).width, w=pad*2+tw;
    ctx.shadowColor='rgba(0,0,0,.6)'; ctx.shadowBlur=4; ctx.shadowOffsetY=1; rr(ctx,-w/2,-hh/2,w,hh,4.5*big);
    ctx.fillStyle='#C9F27A'; ctx.fill(); ctx.shadowColor='transparent'; ctx.fillStyle='#1f3306'; ctx.textBaseline='middle'; ctx.textAlign='center'; ctx.fillText(txt,0,1*big); ctx.restore(); }

  /* props */
  function drawLamp(ctx,x,y,ang,a,on){ withA(ctx,a,()=>{ ctx.translate(x,y);
    ctx.fillStyle='#141a3d'; ctx.beginPath(); ctx.ellipse(0,9,9,3,0,0,TAU); ctx.fill();
    ctx.strokeStyle='#26306a'; ctx.lineWidth=2.4; ctx.beginPath(); ctx.moveTo(0,8); ctx.lineTo(0,2); ctx.stroke();
    ctx.rotate(ang);
    const g=ctx.createLinearGradient(0,-7,0,7); g.addColorStop(0,'#5b82f0'); g.addColorStop(1,'#1c2c78'); ctx.fillStyle=g; rr(ctx,-11,-6.5,19,13,3.5); ctx.fill();
    ctx.fillStyle='#121a46'; rr(ctx,-13,-4,3,8,1.2); ctx.fill();
    ctx.fillStyle='#2a3a8a'; ctx.beginPath(); ctx.moveTo(8,-6.5); ctx.lineTo(13,-10); ctx.lineTo(13,-7); ctx.lineTo(8,-4); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(8,6.5); ctx.lineTo(13,10); ctx.lineTo(13,7); ctx.lineTo(8,4); ctx.closePath(); ctx.fill();
    ctx.fillStyle=on?'#FFF6D2':'#9aa3c8'; ctx.beginPath(); ctx.ellipse(8.5,0,2.4,5.6,0,0,TAU); ctx.fill();
    if(on){ ctx.globalCompositeOperation='lighter'; glow(ctx,9,0,14,'255,240,200',.8); }
  }); }
  function drawBalloon(ctx,x,y,sc,rot,st,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.scale(sc*(1-st*.4),sc*(1+st));
    const g=ctx.createRadialGradient(-3,-5,1,0,0,13); g.addColorStop(0,'#FFB8C8'); g.addColorStop(.45,'#F2547A'); g.addColorStop(1,'#B81E48'); ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(0,0,10,12,0,0,TAU); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.ellipse(0,0,10,12,0,0,TAU); ctx.clip(); ctx.fillStyle='rgba(90,215,255,.5)'; ctx.beginPath(); ctx.ellipse(0,8,12,7,0,0,TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle='rgba(255,255,255,.8)'; ctx.beginPath(); ctx.ellipse(-4,-6,2.3,3.6,-.5,0,TAU); ctx.fill();
    ctx.fillStyle='#B81E48'; ctx.beginPath(); ctx.moveTo(-2.6,14); ctx.lineTo(2.6,14); ctx.lineTo(0,11); ctx.closePath(); ctx.fill();
  }); }
  function drawDrip(ctx,x,y,k,len,a){ if(k<0||!(a>0))return; withA(ctx,a,()=>{ ctx.fillStyle='rgba(160,232,255,.95)'; ctx.strokeStyle='rgba(160,232,255,.85)'; ctx.lineWidth=1.6; ctx.lineCap='round';
    if(k<.6){ const L=len*eo(Math.min(1,k/.5)); ctx.beginPath(); ctx.moveTo(x,y-1); ctx.lineTo(x,y+L); ctx.stroke(); ctx.beginPath(); ctx.arc(x,y+L,1.7,0,TAU); ctx.fill(); }
    else { const kk=k-.6, L2=len*(1-Math.min(1,kk/.3)); if(L2>0){ctx.beginPath(); ctx.moveTo(x,y-1); ctx.lineTo(x,y+L2*.6); ctx.stroke();} if(kk<.5){ ctx.beginPath(); ctx.ellipse(x,y+len+kk*40+kk*kk*500,1.6,2.4,0,0,TAU); ctx.fill(); } }
  }); }
  function drawWave(ctx,x,y,s,fd,a,t){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.scale(fd*s,s);
    ctx.beginPath(); ctx.moveTo(-34,0); ctx.bezierCurveTo(-30,-26,-14,-56,10,-60); ctx.bezierCurveTo(28,-62,40,-46,32,-34); ctx.bezierCurveTo(26,-26,16,-30,18,-40); ctx.bezierCurveTo(10,-34,4,-18,30,0); ctx.closePath();
    const g=ctx.createLinearGradient(0,-62,0,0); g.addColorStop(0,'#86ECFB'); g.addColorStop(.45,'#22AEDD'); g.addColorStop(1,'#0B5F93'); ctx.fillStyle=g; ctx.fill();
    ctx.fillStyle='rgba(4,50,90,.45)'; ctx.beginPath(); ctx.ellipse(22,-40,5,6,.3,0,TAU); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.95)'; ctx.lineWidth=3; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-16,-48); ctx.bezierCurveTo(-6,-58,14,-64,28,-54); ctx.bezierCurveTo(36,-48,36,-40,31,-35); ctx.stroke();
    ctx.fillStyle='#fff'; for(let i=0;i<6;i++){ const u=i/5; ctx.beginPath(); ctx.arc(lerp(-12,30,u)+Math.sin(t*9+i)*1.2,-50-Math.sin(u*Math.PI)*12-2,1.3+(i%2)*.6,0,TAU); ctx.fill(); }
    ctx.strokeStyle='rgba(255,255,255,.45)'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(-22,-14); ctx.bezierCurveTo(-14,-30,-4,-38,8,-40); ctx.stroke();
  }); }
  function drawLifeRing(ctx,x,y,rot,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); for(let i=0;i<8;i++){ ctx.beginPath(); ctx.arc(0,0,7.2,i/8*TAU,(i+1)/8*TAU); ctx.arc(0,0,3.4,(i+1)/8*TAU,i/8*TAU,true); ctx.closePath(); ctx.fillStyle=i%2?'#FFFFFF':'#FF6A3D'; ctx.fill(); } ctx.strokeStyle='rgba(60,20,10,.5)'; ctx.lineWidth=.8; ctx.beginPath(); ctx.arc(0,0,7.2,0,TAU); ctx.stroke(); }); }
  function drawSnowball(ctx,x,y,r,rot,a){ withA(ctx,a,()=>{ const g=ctx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'#FFFFFF'); g.addColorStop(.7,'#E6F3FB'); g.addColorStop(1,'#B9D6EA'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill(); ctx.translate(x,y); ctx.rotate(rot); ctx.strokeStyle='rgba(150,185,215,.55)'; ctx.lineWidth=1; for(let i=0;i<3;i++){ ctx.beginPath(); ctx.arc(0,0,r*(.35+i*.2),i*1.7,i*1.7+1.2); ctx.stroke(); } }); }
  const flakeStyle=ctx=>{ ctx.strokeStyle='rgba(228,248,255,.95)'; ctx.lineWidth=1.8; ctx.lineCap='round'; ctx.shadowColor='rgba(140,215,255,.9)'; ctx.shadowBlur=6; };
  const flakeArm=(ctx,R)=>{ ctx.beginPath(); ctx.moveTo(0,-R*.55); ctx.lineTo(0,-R); ctx.moveTo(0,-R*.8); ctx.lineTo(-4,-R*.8-4); ctx.moveTo(0,-R*.8); ctx.lineTo(4,-R*.8-4); ctx.stroke(); };
  function flakeSight(ctx,R){ flakeStyle(ctx); for(let i=0;i<6;i++){ ctx.rotate(TAU/6); flakeArm(ctx,R); } }
  /* THE SIGHT BY ITS ARMS (24 Dec 2026, the lab's list of what a Trick sends up): the sight turns and closes in on every
     frame, so on the GPU Surface its picture, about 380 pixels a side with its glow blurred on the page's thread, was
     painted and sent up afresh at each frame of the aim, 33 MB in a second. Its six arms are one arm turned: that arm
     is painted once for each unit of the sight's size, at the resolution it is drawn at, and drawn six times, its
     length brought from the nearest unit to the size of the moment (by 2% at most). It is painted at the strength the
     sight stands at (FLAKE_A), as a line and the glow under it fade each by itself on a canvas. */
  const FLAKE_A=.95;
  function flakeArms(ctx,R){
    const m=ctx.getTransform(), k=Math.hypot(m.a,m.b), Q=Math.max(1,Math.round(R)); if(!(k>0))return false;
    const e=propEntry(ctx,'arm|'+Q+'|'+k.toFixed(3),k,Q*.225+5+blurPad(6)/k,g=>{ g.translate(0,Q*.775); g.globalAlpha=FLAKE_A; flakeStyle(g); flakeArm(g,Q); }); if(!e)return false;
    const h=e.half*R/Q; for(let i=0;i<6;i++){ ctx.rotate(TAU/6); ctx.drawImage(e.img,-h,-R*.775-h,2*h,2*h); }
    return true; }
  /* the Snowball Fight's sight, its glow painted on the processor (viaCpu) */
  function drawFlakeSight(ctx,x,y,R,rot,a){ let done=false; if(typeof ctx.list==='number')withA(ctx,a/FLAKE_A,()=>{ ctx.translate(x,y); ctx.rotate(rot); done=flakeArms(ctx,R); }); if(done)return;
    withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); const e=R+6; if(!viaCpu(ctx,-e,-e,e,e,blurPad(6),g=>flakeSight(g,R)))flakeSight(ctx,R); }); }
  function drawFrostEdge(ctx,r,f){ if(!(f>0))return; ctx.save(); rr(ctx,r.x,r.y,r.w,r.h,corner(r)); ctx.clip(); const cx=r.x+r.w/2, cy=r.y+r.h/2; const g=ctx.createRadialGradient(cx,cy,r.w*.2,cx,cy,r.w*.78); g.addColorStop(0,'rgba(230,248,255,0)'); g.addColorStop(1,'rgba(238,251,255,'+(.85*f)+')'); ctx.fillStyle=g; ctx.fillRect(r.x,r.y,r.w,r.h); ctx.restore(); }
  function drawFrost(ctx,r,f,br,k){ if(!(f>0))return; drawFrostEdge(ctx,r,f); ctx.save(); rr(ctx,r.x,r.y,r.w,r.h,corner(r)); ctx.clip(); const cx=r.x+r.w/2, cy=r.y+r.h/2, grow=eo(inv(0,.35,k));
    ctx.strokeStyle='rgba(255,255,255,'+(.85*f)+')'; ctx.lineWidth=1; ctx.lineCap='round';
    for(const b of br){ const L=b.L*grow*(r.w/46); ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(b.a)*L,cy+Math.sin(b.a)*L);
      for(const fr of [b.b1,b.b2]){ const px=cx+Math.cos(b.a)*L*fr, py=cy+Math.sin(b.a)*L*fr, l2=L*.34*(1.1-fr); ctx.moveTo(px,py); ctx.lineTo(px+Math.cos(b.a+.75)*l2,py+Math.sin(b.a+.75)*l2); ctx.moveTo(px,py); ctx.lineTo(px+Math.cos(b.a-.75)*l2,py+Math.sin(b.a-.75)*l2); }
      ctx.stroke(); }
    ctx.restore(); }
  function drawCrystal(ctx,x,y,s,rot,a){ withA(ctx,a,()=>{ starPath(ctx,x,y,s*1.9,s*.55,6,rot); ctx.fillStyle='#EAFBFF'; ctx.fill(); ctx.globalCompositeOperation='lighter'; glow(ctx,x,y,s*3,'150,220,255',.5); }); }
  /* the ice spikes in one path, filled and stroked once (2026-11-29, round 38's A50: a fill and a stroke each): the
     sixteen stand round a ring of radius 24 or more, each 6.4 wide at its foot and 9.4 from the next, so none touches
     another and the pixels are the same */
  function drawSpikes(ctx,x,y,R,n,p,t){ let any=false; ctx.beginPath(); for(let j=0;j<n;j++){ const q=clamp((p-j/n)*n*1.2,0,1); if(q<=0)continue; const L=11*eback(q), a=j/n*TAU-Math.PI/2+Math.sin(t*3)*.02; const ca=Math.cos(a), sa=Math.sin(a), px=-sa, py=ca;
      ctx.moveTo(x+ca*R+px*3.2,y+sa*R+py*3.2); ctx.lineTo(x+ca*(R+L),y+sa*(R+L)); ctx.lineTo(x+ca*R-px*3.2,y+sa*R-py*3.2); ctx.closePath(); any=true; }
    if(!any)return; ctx.fillStyle='rgba(168,232,255,.95)'; ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.lineWidth=.8; ctx.stroke(); }
  function drawShard(ctx,x,y,rot,L,w,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); const g=ctx.createLinearGradient(-2,0,L,0); g.addColorStop(0,'#FFFFFF'); g.addColorStop(1,'#8FDCFF'); ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(-2,0); ctx.lineTo(0,-w/2); ctx.lineTo(L,0); ctx.lineTo(0,w/2); ctx.closePath(); ctx.fill(); }); }
  function drawIceChunk(ctx,x,y,s,rot,a,sh){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-s*.5,-s*.4); ctx.lineTo(s*.45,-s*.5*sh-.2*s); ctx.lineTo(s*.55,s*.35); ctx.lineTo(-s*.3,s*.5); ctx.closePath(); ctx.fillStyle='rgba(175,228,255,.75)'; ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.lineWidth=.9; ctx.stroke(); }); }
  const CRACKS=(()=>{ const R=rng(91), out=[]; for(let i=0;i<5;i++){ let px=.3+R()*.4, py=.3+R()*.4; const pts=[[px,py]]; const a0=R()*TAU; for(let j=0;j<4;j++){ const a=a0+(R()-.5)*1.2; px+=Math.cos(a)*.16; py+=Math.sin(a)*.16; pts.push([px,py]); } out.push(pts); } return out; })();
  function drawIceBlock(ctx,r,s,al,k,crack){ withA(ctx,al,()=>{ ctx.scale(s,s); const x=r.x-5,y=r.y-6,w=r.w+10,h=r.h+12;
    rr(ctx,x,y,w,h,7); const g=ctx.createLinearGradient(x,y,x+w,y+h); g.addColorStop(0,'rgba(222,248,255,.62)'); g.addColorStop(.45,'rgba(140,215,255,.36)'); g.addColorStop(1,'rgba(90,170,240,.5)'); ctx.fillStyle=g; ctx.fill(); ctx.lineWidth=1.6; ctx.strokeStyle='rgba(235,252,255,.95)'; ctx.stroke();
    ctx.save(); rr(ctx,x,y,w,h,7); ctx.clip();
    ctx.fillStyle='rgba(255,255,255,.3)'; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+w*.55,y); ctx.lineTo(x,y+h*.45); ctx.closePath(); ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.14)'; ctx.beginPath(); ctx.moveTo(x+w,y+h*.35); ctx.lineTo(x+w,y+h); ctx.lineTo(x+w*.45,y+h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=.8; ctx.beginPath(); ctx.moveTo(x+w*.55,y); ctx.lineTo(x+w*.3,y+h*.55); ctx.lineTo(x+w,y+h*.35); ctx.stroke();
    const u=((k*.8)%1.4)/1.4; ctx.save(); ctx.translate(x+w*(-.4+u*1.8),y+h/2); ctx.rotate(.6); const gb=ctx.createLinearGradient(-8,0,8,0); gb.addColorStop(0,'rgba(255,255,255,0)'); gb.addColorStop(.5,'rgba(255,255,255,.6)'); gb.addColorStop(1,'rgba(255,255,255,0)'); ctx.fillStyle=gb; ctx.fillRect(-8,-h,16,h*2); ctx.restore();
    if(crack>0){ ctx.strokeStyle='rgba(255,255,255,.95)'; ctx.lineWidth=1.1; for(const pts of CRACKS){ const m=Math.max(1,Math.round(crack*(pts.length-1))); ctx.beginPath(); for(let j=0;j<=m;j++){ const px=x+w*pts[j][0], py=y+h*pts[j][1]; j?ctx.lineTo(px,py):ctx.moveTo(px,py);} ctx.stroke(); } }
    ctx.restore(); }); }
  function drawGlove(ctx,x,y,sg,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.scale(sg,1);
    ctx.fillStyle='#0F5F66'; rr(ctx,-14,-6.5,7,13,2); ctx.fill();
    const g=ctx.createLinearGradient(0,-10,0,10); g.addColorStop(0,'#55E3D3'); g.addColorStop(1,'#167F86'); ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(2,1,10.5,9.5,0,0,TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-1,-7.5,5.5,3.6,-.3,0,TAU); ctx.fill();
    ctx.strokeStyle='rgba(8,40,46,.85)'; ctx.lineWidth=1.1; ctx.beginPath(); ctx.ellipse(2,1,10.5,9.5,0,0,TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(8,-6); ctx.quadraticCurveTo(11,1,8,8); ctx.stroke();
    starPath(ctx,1,2,4,1.7,5,0); ctx.fillStyle='#FFD54A'; ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.4)'; ctx.beginPath(); ctx.ellipse(-1,-3,3.5,2,-.4,0,TAU); ctx.fill();
  }); }
  function drawSpring(ctx,x0,x1,y,a){ withA(ctx,a,()=>{ const n=7; ctx.strokeStyle='#C9D3E6'; ctx.lineWidth=1.8; ctx.lineJoin='round'; ctx.beginPath(); ctx.moveTo(x0,y); for(let i=1;i<=n*2;i++){ ctx.lineTo(lerp(x0,x1,i/(n*2)), y+(i===n*2?0:(i%2?-5:5))); } ctx.stroke(); ctx.fillStyle='#2a2f4a'; rr(ctx,x0-3,y-8,6,16,2); ctx.fill(); }); }
  function drawBouquet(ctx,x,y,s,rot,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.scale(s,s);
    ctx.strokeStyle='#3fae4a'; ctx.lineWidth=1.6; for(const dx of [-4,0,4]){ ctx.beginPath(); ctx.moveTo(0,12); ctx.lineTo(dx,-4); ctx.stroke(); }
    ctx.fillStyle='#FFF3D6'; ctx.beginPath(); ctx.moveTo(-8,-1); ctx.lineTo(8,-1); ctx.lineTo(0,15); ctx.closePath(); ctx.fill(); ctx.strokeStyle='#E7B84A'; ctx.lineWidth=1; ctx.stroke();
    const fl=[[-6,-7,'#FF8A3D'],[6,-7,'#FFC93C'],[0,-11,'#FF4F6E'],[-3,-3,'#FFE07A'],[4,-2,'#FF6FA0']];
    for(const [fx,fy,c] of fl){ ctx.fillStyle=c; for(let i=0;i<5;i++){ ctx.beginPath(); ctx.arc(fx+Math.cos(i/5*TAU)*2.4,fy+Math.sin(i/5*TAU)*2.4,2.1,0,TAU); ctx.fill(); } ctx.fillStyle='#FFE89A'; ctx.beginPath(); ctx.arc(fx,fy,1.4,0,TAU); ctx.fill(); }
    ctx.fillStyle='#FF7A2E'; ctx.beginPath(); ctx.ellipse(-3,6,3,1.8,.5,0,TAU); ctx.ellipse(3,6,3,1.8,-.5,0,TAU); ctx.fill();
  }); }
  function drawPetal(ctx,x,y,s,rot,flip,col,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.scale(1,Math.max(.18,Math.abs(flip))); ctx.beginPath(); ctx.ellipse(0,0,s,s*1.7,0,0,TAU); ctx.fillStyle=col; ctx.fill(); ctx.strokeStyle='rgba(0,0,0,.12)'; ctx.lineWidth=.6; ctx.beginPath(); ctx.moveTo(0,-s*1.4); ctx.lineTo(0,s*1.4); ctx.stroke(); }); }
  function drawPetalRing(ctx,x,y,R,n,p,t,cols){ for(let j=0;j<n;j++){ const q=clamp((p-j/n)*n*1.3,0,1); if(q<=0)continue; const a=j/n*TAU-Math.PI/2+t*.5; const px=x+Math.cos(a)*R, py=y+Math.sin(a)*R;
    withA(ctx,1,()=>{ ctx.translate(px,py); ctx.rotate(a+Math.PI/2); const s=eback(q); ctx.scale(s,s); ctx.beginPath(); ctx.moveTo(0,4); ctx.bezierCurveTo(-6,0,-4,-9,0,-11); ctx.bezierCurveTo(4,-9,6,0,0,4); ctx.fillStyle=cols[j%4]; ctx.fill(); ctx.fillStyle='rgba(255,255,255,.45)'; ctx.beginPath(); ctx.ellipse(-1.4,-5,1.2,3,0,0,TAU); ctx.fill(); });
    glow(ctx,px,py,9,'255,220,140',.25*q); } }
  function paintPopcorn(ctx,s){ const pts=[[-1.6,.2],[1.5,-.6],[0,-1.8],[.4,1.4],[-.6,-.6]]; ctx.fillStyle='#F4CE6A'; ctx.beginPath(); ctx.arc(.3,.9,s*.8,0,TAU); ctx.fill(); ctx.fillStyle='#FFF7E2'; for(const [px,py] of pts){ ctx.beginPath(); ctx.arc(px*s*.55,py*s*.55,s*.62,0,TAU); ctx.fill(); } ctx.strokeStyle='rgba(150,100,30,.35)'; ctx.lineWidth=.6; ctx.beginPath(); ctx.arc(0,-.4*s,s*.6,0,TAU); ctx.stroke(); }
  /* a kernel at its size, to a fifth of a unit, painted once (pic) */
  function drawPopcorn(ctx,x,y,s,rot,a){ if(!(s>.05))return; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); const q=Math.round(s*5)/5;
    const e=q>0?pic(ctx,'pop:'+q,q*1.64+.5,8,c=>paintPopcorn(c,q)):null; if(e){ if(q!==s) ctx.scale(s/q,s/q); picAt(ctx,e); } else paintPopcorn(ctx,s); }); }
  function drawBucket(ctx,x,y,sx,sy,rot,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.scale(sx,sy);
    ctx.fillStyle='rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0,13,11,3,0,0,TAU); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.moveTo(-14,-12); ctx.lineTo(14,-12); ctx.lineTo(10,12); ctx.lineTo(-10,12); ctx.closePath(); ctx.clip(); for(let i=-4;i<4;i++){ ctx.fillStyle=i%2?'#FFF4EA':'#E8343F'; ctx.fillRect(i*4.4,-14,4.4,28); } ctx.restore();
    for(const [px,py,s] of [[-7,-15,3.4],[0,-18,3.8],[7,-15,3.4],[-3,-21,3],[4,-21,3],[0,-13,3]]) drawPopcorn(ctx,px,py,s,px*.3,1);
    ctx.strokeStyle='#C0262F'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.ellipse(0,-12,14.5,3,0,0,TAU); ctx.stroke();
  }); }
  function drawHorn(ctx,x,y,ang,bulb,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(ang); const q=Math.round(bulb*32)/32;
    if(!propAt(ctx,'horn:'+q,28,c=>paintHorn(c,q))) paintHorn(ctx,bulb); }); }
  function paintHorn(ctx,bulb){
    const gb=ctx.createRadialGradient(-17,-3,1,-15,0,10*bulb); gb.addColorStop(0,'#FF9A9A'); gb.addColorStop(1,'#B3202A'); ctx.fillStyle=gb; ctx.beginPath(); ctx.arc(-15,0,8.5*bulb,0,TAU); ctx.fill();
    const br=ctx.createLinearGradient(0,-11,0,11); br.addColorStop(0,'#FFE8A0'); br.addColorStop(.5,'#D49A2E'); br.addColorStop(1,'#8E5A16'); ctx.fillStyle=br;
    ctx.fillRect(-8,-2.2,10,4.4);
    ctx.beginPath(); ctx.moveTo(2,-2.6); ctx.quadraticCurveTo(14,-3,21,-11); ctx.lineTo(21,11); ctx.quadraticCurveTo(14,3,2,2.6); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#5a3508'; ctx.beginPath(); ctx.ellipse(21,0,2.6,10.5,0,0,TAU); ctx.fill();
    ctx.strokeStyle='rgba(255,246,210,.7)'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(4,-1.6); ctx.quadraticCurveTo(14,-2.2,20,-9); ctx.stroke();
  }
  function drawSpeaker(ctx,x,y,s,pulse,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.scale(s,s);
    glow(ctx,0,0,40,'255,205,100',.35*pulse);
    /* its cabinet and tweeter one picture; the woofer's rim, cone and dust cap (which swell with the beat) three
       pictures of their own, each drawn at its size this frame round the woofer's middle */
    if(propAt(ctx,'spk',23,paintCabinet)){ const wr=9.5*(1+.09*pulse);
      for(const [key,r0,s] of [['spk:rim',11.1,(wr+1.6)/11.1],['spk:cone',9.5,wr/9.5],['spk:cap',3,1+.15*pulse]]){ ctx.save(); ctx.translate(0,6); ctx.scale(s,s);
        const ok=propAt(ctx,key,r0+1,c=>paintWoofer(c,key,r0)); ctx.restore(); if(!ok){ paintWoofer2(ctx,pulse); return; } } return; }
    paintCabinet(ctx); paintWoofer2(ctx,pulse); }); }
  function paintCabinet(ctx){
    const g=ctx.createLinearGradient(0,-20,0,20); g.addColorStop(0,'#55331d'); g.addColorStop(1,'#22130a'); ctx.fillStyle=g; rr(ctx,-15,-21,30,42,4); ctx.fill(); ctx.strokeStyle='#E7B84A'; ctx.lineWidth=1.6; ctx.stroke();
    ctx.fillStyle='#E7B84A'; ctx.beginPath(); ctx.arc(0,-11,5.4,0,TAU); ctx.fill(); ctx.fillStyle='#1b1b1b'; ctx.beginPath(); ctx.arc(0,-11,4,0,TAU); ctx.fill(); ctx.fillStyle='#F5DE94'; ctx.beginPath(); ctx.arc(0,-11,1.5,0,TAU); ctx.fill();
  }
  /* one part of the woofer at its rest size r0, round 0,0 (the rim's gold disc, the cone's gradient, the dust cap) */
  function paintWoofer(ctx,key,r0){
    if(key==='spk:cone'){ const cg=ctx.createRadialGradient(0,0,1,0,0,r0); cg.addColorStop(0,'#4a4a4a'); cg.addColorStop(1,'#161616'); ctx.fillStyle=cg; }
    else ctx.fillStyle=key==='spk:rim'?'#E7B84A':'#F5DE94';
    ctx.beginPath(); ctx.arc(0,0,r0,0,TAU); ctx.fill();
  }
  function paintWoofer2(ctx,pulse){
    const wr=9.5*(1+.09*pulse); ctx.fillStyle='#E7B84A'; ctx.beginPath(); ctx.arc(0,6,wr+1.6,0,TAU); ctx.fill(); const cg=ctx.createRadialGradient(0,6,1,0,6,wr); cg.addColorStop(0,'#4a4a4a'); cg.addColorStop(1,'#161616'); ctx.fillStyle=cg; ctx.beginPath(); ctx.arc(0,6,wr,0,TAU); ctx.fill(); ctx.fillStyle='#F5DE94'; ctx.beginPath(); ctx.arc(0,6,3*(1+.15*pulse),0,TAU); ctx.fill();
  }
  function drawNote(ctx,x,y,a,col){ withA(ctx,a,()=>{ ctx.translate(x,y); if(!propAt(ctx,'note:'+col,14,c=>paintNote(c,col),true)) paintNote(ctx,col); }); }
  function paintNote(ctx,col){ ctx.fillStyle=col; ctx.strokeStyle=col; ctx.lineWidth=1.5; ctx.beginPath(); ctx.ellipse(0,0,3.3,2.4,-.4,0,TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(2.9,-.6); ctx.lineTo(2.9,-12); ctx.quadraticCurveTo(6,-9,7,-6); ctx.stroke(); }
  function paintBomb(ctx){ const g=ctx.createRadialGradient(-3,-3,1,0,0,10); g.addColorStop(0,'#9ad152'); g.addColorStop(.6,'#4c7a1e'); g.addColorStop(1,'#22380f'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,9,0,TAU); ctx.fill(); ctx.fillStyle='#333'; rr(ctx,-3,-12,6,4,1); ctx.fill(); ctx.strokeStyle='#8a6a3a'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(0,-12); ctx.quadraticCurveTo(4,-17,8,-15); ctx.stroke(); ctx.fillStyle='rgba(255,255,255,.45)'; ctx.beginPath(); ctx.ellipse(-3.5,-3.5,2.2,1.4,-.6,0,TAU); ctx.fill(); }
  function drawBomb(ctx,x,y,rot,t,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); if(!propAt(ctx,'bomb',19,paintBomb)) paintBomb(ctx);
    ctx.globalCompositeOperation='lighter'; glow(ctx,8,-15,6+2*Math.sin(t*50),'255,170,60',.9); sparkle(ctx,8,-15,3+1.5*Math.sin(t*37),1,'#FFF1B0'); }); }
  const STINK_L=[[0,0,.6],[-.52,.16,.46],[.54,.12,.48],[-.22,-.36,.44],[.26,-.34,.42],[0,.3,.5]];
  /* a puff's three layers (its shadow, its body, its shine), each laid over the last at the puff's alpha as before */
  function paintPuff(ctx,r,layer){
    if(layer===0){ ctx.fillStyle='rgba(58,96,18,.55)'; ctx.beginPath(); for(const [lx,ly,lr] of STINK_L){ ctx.moveTo(lx*r+lr*r,ly*r+r*.12); ctx.arc(lx*r,ly*r+r*.12,lr*r,0,TAU);} ctx.fill(); return; }
    if(layer===1){ const g=ctx.createRadialGradient(-r*.25,-r*.4,r*.05,0,0,r*1.05); g.addColorStop(0,'#F1FFB8'); g.addColorStop(.45,'#B4E65A'); g.addColorStop(1,'#6C9F2C'); ctx.fillStyle=g;
      ctx.beginPath(); for(const [lx,ly,lr] of STINK_L){ ctx.moveTo(lx*r+lr*r,ly*r); ctx.arc(lx*r,ly*r,lr*r,0,TAU);} ctx.fill(); return; }
    ctx.fillStyle='rgba(255,255,235,.5)'; ctx.beginPath(); ctx.ellipse(-r*.28,-r*.44,r*.2,r*.1,-.5,0,TAU); ctx.fill(); }
  /* the puffs' size steps: each puff is painted at the next step up and drawn down to its size (at most halved) */
  const STINK_R=[6,12,24,48];
  function drawStinkPuff(ctx,x,y,r,a,rot){ if(!(a>.003)||!(r>1))return; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot);
    const R0=STINK_R.find(q=>q>=r)||0, ls=R0?[0,1,2].map(l=>pic(ctx,'puff:'+R0+':'+l,R0*1.2,3,c=>paintPuff(c,R0,l))):null;
    if(ls&&ls[0]&&ls[1]&&ls[2]){ ctx.scale(r/R0,r/R0); for(const e of ls) picAt(ctx,e); return; }
    for(let l=0;l<3;l++) paintPuff(ctx,r,l); }); }
  function drawFly(ctx,x,y,k,a){ withA(ctx,a,()=>{ ctx.translate(x,y); const f=Math.round(Math.abs(Math.sin(k*70))*8)/8; if(!propAt(ctx,'fly:'+f,5,c=>paintFly(c,f),true)) paintFly(ctx,f); }); }
  function paintFly(ctx,f){ ctx.fillStyle='rgba(225,240,255,.75)'; ctx.beginPath(); ctx.ellipse(-1.8,-1.6,2,1.1*f+.3,-.5,0,TAU); ctx.ellipse(1.8,-1.6,2,1.1*f+.3,.5,0,TAU); ctx.fill(); ctx.fillStyle='#141414'; ctx.beginPath(); ctx.arc(0,0,1.7,0,TAU); ctx.fill(); }
  function drawMagnet(ctx,x,y,s,rot,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.scale(s,s);
    glow(ctx,0,-8,30,'90,230,255',.25);
    ctx.beginPath(); ctx.moveTo(-14,-10); ctx.lineTo(-14,2); ctx.arc(0,2,14,Math.PI,0,true); ctx.lineTo(14,-10); ctx.lineTo(6.5,-10); ctx.lineTo(6.5,2); ctx.arc(0,2,6.5,0,Math.PI,false); ctx.lineTo(-6.5,-10); ctx.closePath();
    const g=ctx.createLinearGradient(-14,0,14,0); g.addColorStop(0,'#FF6CC4'); g.addColorStop(.5,'#E0298F'); g.addColorStop(1,'#A80E64'); ctx.fillStyle=g; ctx.fill(); ctx.strokeStyle='rgba(60,0,40,.7)'; ctx.lineWidth=1; ctx.stroke();
    ctx.fillStyle='#EEF2FA'; ctx.fillRect(-14,-11,7.5,6); ctx.fillRect(6.5,-11,7.5,6); ctx.strokeRect(-14,-11,7.5,6); ctx.strokeRect(6.5,-11,7.5,6);
    ctx.strokeStyle='rgba(255,255,255,.55)'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.arc(0,2,11,Math.PI*.95,Math.PI*.6,true); ctx.stroke();
  }); }
  function drawBolt(ctx,a,b,seed,alpha,thin){ if(!(alpha>0))return; const R=rng(seed*7919+13), n=9, dx=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dx,dy)||1, nx=-dy/L, ny=dx/L; const pts=[a]; for(let i=1;i<n;i++){ const u=i/n, o=(R()-.5)*(thin?6:14); pts.push([a[0]+dx*u+nx*o,a[1]+dy*u+ny*o]); } pts.push(b);
    withA(ctx,alpha,()=>{ ctx.globalCompositeOperation='lighter'; ctx.lineJoin='round'; ctx.lineCap='round'; for(const [w,c] of [[thin?2:4,'rgba(80,220,255,.7)'],[thin?.8:1.4,'#F2FEFF']]){ ctx.lineWidth=w; ctx.strokeStyle=c; ctx.beginPath(); pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke(); } }); }
  function drawSwirl(ctx,x,y,r,rot,a,rgb){ withA(ctx,a,()=>{ ctx.strokeStyle='rgba('+(rgb||'110,235,255')+',1)'; ctx.lineWidth=1.8; ctx.lineCap='round'; for(let i=0;i<3;i++){ ctx.beginPath(); for(let j=0;j<=14;j++){ const u=j/14, ang=rot+i*TAU/3+u*2.4, rad=r*(.35+.65*u); const px=x+Math.cos(ang)*rad, py=y+Math.sin(ang)*rad*.9; j?ctx.lineTo(px,py):ctx.moveTo(px,py);} ctx.stroke(); } }); }
  function drawIcicles(ctx,r,f){ const xs=[.2,.42,.62,.82], ls=[7,5,8,5]; ctx.save(); ctx.fillStyle='rgba(225,247,255,.95)'; for(let i=0;i<4;i++){ const x=r.x+r.w*xs[i], L=ls[i]*eo(f); ctx.beginPath(); ctx.moveTo(x-2.6,r.y+r.h-1); ctx.lineTo(x+2.6,r.y+r.h-1); ctx.lineTo(x,r.y+r.h+L); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  function edgeFrost(ctx,h,a){ if(!(a>0))return; const d=16; const sides=[[h.x,h.y,h.x,h.y+d,0,0,h.w,d],[h.x,h.y+h.h,h.x,h.y+h.h-d,0,h.h-d,h.w,d],[h.x,h.y,h.x+d,h.y,0,0,d,h.h],[h.x+h.w,h.y,h.x+h.w-d,h.y,h.w-d,0,d,h.h]];
    for(const s of sides){ const g=ctx.createLinearGradient(s[0],s[1],s[2],s[3]); g.addColorStop(0,'rgba(240,250,255,'+a+')'); g.addColorStop(1,'rgba(240,250,255,0)'); ctx.fillStyle=g; ctx.fillRect(h.x+s[4],h.y+s[5],s[6],s[7]); } }
  function drawVortex(ctx,x,y,r,rot,a){ withA(ctx,a,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,x,y,r*1.1,'200,235,255',.45); ctx.lineCap='round'; for(let i=0;i<4;i++){ for(const [w,c] of [[3.2,'rgba(170,220,255,.5)'],[1.4,'rgba(255,255,255,.95)']]){ ctx.lineWidth=w; ctx.strokeStyle=c; ctx.beginPath(); for(let j=0;j<=16;j++){ const u=j/16, ang=rot+i*TAU/4+u*2.6, rad=r*(.15+.85*u); const px=x+Math.cos(ang)*rad, py=y+Math.sin(ang)*rad; j?ctx.lineTo(px,py):ctx.moveTo(px,py);} ctx.stroke(); } } }); }
  function drawDrum(ctx,x,y,s,ph,flash,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.scale(s,s);
    const lift=Math.abs(Math.sin(ph*Math.PI)), lift2=Math.abs(Math.sin((ph+.5)*Math.PI));
    for(const [side,l] of [[-1,lift],[1,lift2]]){ ctx.save(); ctx.translate(side*33,-24); ctx.rotate(side*(-.9+l*.7)); ctx.strokeStyle='#EBD7A8'; ctx.lineWidth=2.4; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,24); ctx.stroke(); ctx.fillStyle='#E7B84A'; ctx.beginPath(); ctx.arc(0,26,3.8,0,TAU); ctx.fill(); ctx.restore(); }
    const sg=ctx.createRadialGradient(0,0,18,0,0,29); sg.addColorStop(0,'#E33A4E'); sg.addColorStop(1,'#8E1328'); ctx.fillStyle=sg; ctx.beginPath(); ctx.arc(0,0,28,0,TAU); ctx.fill();
    ctx.strokeStyle='#E7B84A'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(0,0,27,0,TAU); ctx.stroke();
    ctx.strokeStyle='#F5DE94'; ctx.lineWidth=1.2; ctx.beginPath(); for(let i=0;i<=16;i++){ const ang=i/16*TAU, rad=i%2?20.5:26; ctx.lineTo(Math.cos(ang)*rad,Math.sin(ang)*rad);} ctx.stroke();
    const fg=ctx.createRadialGradient(-5,-6,2,0,0,20); fg.addColorStop(0,'#FFFBEC'); fg.addColorStop(1,'#E5CC97'); ctx.fillStyle=fg; ctx.beginPath(); ctx.arc(0,0,19.5,0,TAU); ctx.fill(); ctx.strokeStyle='#E7B84A'; ctx.lineWidth=2.2; ctx.stroke();
    starPath(ctx,0,0,7,3,5,0); ctx.fillStyle='#E7B84A'; ctx.fill();
    if(flash>0){ ctx.globalCompositeOperation='lighter'; glow(ctx,0,0,30,'255,240,190',.8*flash); }
  }); }
  function drawConfetto(ctx,x,y,w,h,rot,flip,col,a){ withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.scale(1,Math.max(.15,Math.abs(flip))); ctx.fillStyle=col; ctx.fillRect(-w/2,-h/2,w,h); }); }
  /* A ribbon's edges are smooth curves through points 10 units apart (2026-11-25, the speed check: a polyline through
     points 5 apart, some 400 canvas calls a frame for the Grand Parade's two) */
  function curveThrough(ctx,P,dy,first){ const n=P.length; if(first)ctx.moveTo(P[0][0],P[0][1]+dy); else ctx.lineTo(P[0][0],P[0][1]+dy);
    for(let i=1;i<n-1;i++) ctx.quadraticCurveTo(P[i][0],P[i][1]+dy,(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2+dy);
    ctx.lineTo(P[n-1][0],P[n-1][1]+dy); }
  function drawRibbon(ctx,hx,yc,amp,phase,t,a,c1,c2){ if(!(a>0))return; const tail=hx-320, step=10, w=13, top=[], bot=[];
    const pt=x=>{ const u=(x-tail)/320, y=yc+amp*Math.sin(x*.032+phase+t*3.4), tw=w*(.25+.75*Math.abs(Math.cos(x*.045+t*2.6)))*Math.min(1,u*2.4+.15); top.push([x,y-tw/2]); bot.push([x,y+tw/2]); };
    let x=Math.max(-30,tail); for(;x<hx;x+=step) pt(x); pt(hx);
    if(top.length<2)return;
    withA(ctx,a,()=>{ const g=ctx.createLinearGradient(tail,0,hx,0); g.addColorStop(0,c2); g.addColorStop(1,c1); ctx.fillStyle=g; ctx.beginPath(); curveThrough(ctx,top,0,true); curveThrough(ctx,bot.slice().reverse(),0,false); ctx.closePath(); ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,.55)'; ctx.lineWidth=1.2; ctx.beginPath(); curveThrough(ctx,top,1.5,true); ctx.stroke(); }); }

  /* The fourteen. Each answers {dur, tile(a,t,m), overlay(ctx,t,a,r,m), draw(ctx,t,'under'|'over')}, or null while
     there is nothing it can draw yet (a body it is aimed at that has no tile). An overlay draws about the body's
     middle in r, its box {x,y,w,h} and its corner r.r (corner()).
     The scene (Match.trickFxScene): S.caster and S.victims ('you'|'rival'); S.dir, -1 when the victims hold the top
     half; S.col, the caster's telegraph colour; S.stage, the stage the Trick acts on, and S.st, every stage as
     {x,y,w,h,mid,r,open}, each half {x,y,w,h} (in a card's dialog a half also says foot, the room under its last
     line, where Blizzard's drift settles: CardDialogFx); S.W and S.H, the board (on the park board the whole screen, whose
     corner is S.x0, S.y0); S.aim, the body a unit Trick is aimed at, or the one Magnet Beam
     takes; S.from and S.dest, where a body that is moved starts and lands; S.hold, the seconds a Freeze or a Startle
     holds; S.zone, the seconds a field stands; S.fillBoard, where the board is not the whole canvas (a card's
     dialog: its rounded box, CardDialogFx), what paints the whole board with the fill set; and the act lists, each
     act a tile {uid,side,stage,cx,cy,size}. A
     body is compared by uid and never by object: the scene is rebuilt on every frame from the tiles the board has. */
  const FX={};
  /* THE LIGHTER LOOK (2026-11-29, the owner after round 39 of the park board's speed check on a Galaxy A50: "You can
     change the visuals for the tricks a bit to make them lightweight"). For every phone alike: Big Splash, Blizzard,
     Popcorn Blast, Stink Cloud, Startle Horn and Spotlight throw fewer and a little larger pieces (drops, mist, puffs,
     kernels, flakes, gusts, flies, waves, sparkles), and the Amp's bars are 8 not 12. Rounds 40 and 41 read each Trick
     alone against its drawing before, in pairs on the A50: those gained (Big Splash and Blizzard 6 to 7%, the Amp 4%),
     while Grand Parade, Freeze Pop, Water Balloon, Snowball Toss and Magnet Beam read no faster with fewer pieces, so
     they keep their full drawing. Its glows drawn as wider, fainter strokes instead of painted on the processor read
     9% slower in round 40, so the dial and the sight keep theirs (viaCpu). */
  /* WHAT A TRICK LAYS UNDER THE BODIES, AND WHERE (2026-11-28, the park board's speed check round 35 on a Galaxy A50:
     each Trick alone, the phone cool, Big Splash 38 frames a second, Water Balloon 40 and Magnet Beam 45 against 56 with
     none, their frames 2.5 to 4.7 ms longer than their script alone explains; the park board's canvas under its
     figures, sized to the Trick's whole reach, was the board's own size for the two splashes and two thirds of it for
     the Magnet, cleared and laid over the floors on every frame for a puddle at one performer's feet or a trail that
     shows for 0.7 s of the Magnet's 3.3). A Trick that draws under the bodies ('under') says where: under(t) is the box, in these units,
     that all it draws there at time t stays inside (its shapes' reach, their lines' half widths and a unit to spare),
     null while it draws nothing there. The park board sizes and shows that canvas by it (rivals-route-parkfx.js
     ctUnder); the drawing itself is unchanged. */
  const growBox=(b,q)=>b?[Math.min(b[0],q[0]),Math.min(b[1],q[1]),Math.max(b[2],q[2]),Math.max(b[3],q[3])]:q;

  FX.spotlight_flick=S=>{
    const v=S.aim; if(!v)return null;
    const c=[v.cx,v.cy], st=S.st[v.stage];
    const lamp=[st.x+st.w/2+20, S.caster==='you'?st.y+st.h-30:st.y+26];
    const R=rng(14), gl=Array.from({length:5},(_,i)=>({a:i/5*TAU+R()*.5,d:22+R()*16,t:.06+R()*.35,s:3.5+R()*2.8}));
    const pool=t=>{const sw=1-eo(inv(TA,TA+.72,t)); return [c[0]+Math.sin(t*5.2)*34*sw, c[1]+Math.cos(t*3.1)*20*sw];};
    return {dur:TI+2.1,
      tile(a,t,m){ if(a.uid!==v.uid)return; const k=t-TI; if(k>=0){ m.white=.95*(1-inv(0,.38,k)); m.dx+=Math.sin(k*95)*2*(1-inv(0,.5,k)); m.desat=.4*(1-inv(.3,1.8,k)); } else if(t>TA) m.white=.14*eo(inv(TA,TI,t)); },
      draw(ctx,t,L){ if(L!=='over'||t<TA)return; const k=t-TI, p=inv(TA,TI,t);
        const P=t<TI?pool(t):c, pr=t<TI?lerp(46,30,eo(p)):30;
        const dark=t<TI?.5*eo(inv(TA,TA+.3,t)):.5*(1-inv(.25,.8,k));
        /* (the whole screen, from its own corner, S.x0 and S.y0: measured from the board's, the dark had begun on a hard line
           over the stages and left the names and the clock bright, 2026-12-25) */
        const bx=(S.x0||0)-10, by=(S.y0||0)-10;
        if(dark>0&&(S.fillBoard||!dimPool(ctx,P[0],P[1],pr*.75,pr*2.3,'6,3,22',dark,bx,by,bx+S.W+20,by+S.H+20))){ const g=ctx.createRadialGradient(P[0],P[1],pr*.75,P[0],P[1],pr*2.3); g.addColorStop(0,'rgba(6,3,22,0)'); g.addColorStop(1,'rgba(6,3,22,'+dark+')'); ctx.fillStyle=g; if(S.fillBoard)S.fillBoard(ctx); else ctx.fillRect(bx,by,S.W+20,S.H+20); }
        const ang=Math.atan2(P[1]-lamp[1],P[0]-lamp[0]);
        const beam=t<TI?.55*eo(inv(TA,TA+.25,t)):(k<.09?1:(k<.32?((Math.floor(k*42)%2)?.15:.7)*(1-k/.32):0));
        if(beam>0){ const nx=-Math.sin(ang), ny=Math.cos(ang), w1=t<TI?pr:34; withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter';
          const g=ctx.createLinearGradient(lamp[0],lamp[1],P[0],P[1]); g.addColorStop(0,'rgba(255,246,214,'+(.6*beam)+')'); g.addColorStop(1,'rgba(255,232,170,'+(.16*beam)+')'); ctx.fillStyle=g;
          ctx.beginPath(); ctx.moveTo(lamp[0]+nx*5,lamp[1]+ny*5); ctx.lineTo(P[0]+nx*w1,P[1]+ny*w1); ctx.lineTo(P[0]-nx*w1,P[1]-ny*w1); ctx.lineTo(lamp[0]-nx*5,lamp[1]-ny*5); ctx.closePath(); ctx.fill();
          glow(ctx,P[0],P[1],w1*1.2,'255,240,205',.42*Math.min(1,beam/.55)); }); }
        /* (its dial on its target, as every aimed Trick's: the light searches for it, the dial does not; owner,
           2026-12-03, of the dial swaying past the stage's rail with the light: "Wrong target positioning") */
        if(t<TI) dial(ctx,c[0],c[1],v.size*.5+9,p,S.col,2.2);
        const la=k<.5?1:1-inv(.5,.85,k); drawLamp(ctx,lamp[0],lamp[1],ang,la*eo(inv(TA,TA+.15,t)),beam>.3);
        if(k>=0&&k<.75){ const a=1-inv(0,.75,k), g1=eo(inv(0,.12,k)); withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter';
          glow(ctx,c[0],c[1],12+58*g1,'255,250,232',.95*a);
          ctx.save(); ctx.translate(c[0],c[1]); ctx.scale(1,.07); glow(ctx,0,0,190*g1,'160,212,255',.85*a); ctx.restore();
          ctx.translate(c[0],c[1]); ctx.rotate(k*1.4); ctx.fillStyle='rgba(255,250,236,'+(.9*a)+')';
          for(let i=0;i<8;i++){ const Lr=(i%2?30:56)*g1*(1-.35*inv(.12,.75,k)); ctx.rotate(TAU/8); ctx.beginPath(); ctx.moveTo(-1.7,0); ctx.lineTo(0,-Lr); ctx.lineTo(1.7,0); ctx.closePath(); ctx.fill(); } }); }
        for(const g of gl){ const u=inv(g.t,g.t+.5,k); if(u>0&&u<1) sparkle(ctx,c[0]+Math.cos(g.a)*g.d,c[1]+Math.sin(g.a)*g.d-u*6,g.s*bell(u)*1.6,1,'#FFF6D8'); }
      }};
  };

  FX.water_balloon=S=>{
    const v=S.aim; if(!v)return null;
    const c=[v.cx,v.cy], from=S.launch(v.stage,-16), T0=TA+.42, R=rng(21);
    const drops=Array.from({length:30},()=>{const a=-Math.PI/2+(R()-.5)*Math.PI*1.55, sp=80+R()*190; return {vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-30,r:1.5+R()*2.4,d:R()*.05,col:['#C8F5FF','#6FD6FF','#EFFFFF','#3EC1F0'][Math.floor(R()*4)]};});
    const shreds=Array.from({length:5},(_,i)=>{const a=-Math.PI/2+(i-2)*.7+(R()-.5)*.3, sp=120+R()*90; return {vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,w:R()*TAU,s:3+R()*2.5};});
    const drips=[-.3,-.1,.15,.33].map(x=>({x,t0:.15+R()*.35,len:5+R()*6}));
    return {dur:TI+2.6,
      under(t){ const k=t-TI; if(!(k>0)||k>=2.5)return null; const bx=c[0], by=c[1]+v.size/2+4; return [bx-34,by-10,bx+34,by+10]; },
      tile(a,t,m){ if(a.uid!==v.uid)return; const k=t-TI; if(k>=0&&k<.9){ const s=dampc(k,26,8); m.sy*=1-.22*s; m.sx*=1+.15*s; m.dy+=S.dir*4*Math.max(0,s); } },
      overlay(ctx,t,a,r){ if(a.uid!==v.uid)return; const k=t-TI; if(k<0)return; const wet=1-inv(.4,2.3,k);
        ctx.save(); rr(ctx,r.x,r.y,r.w,r.h,corner(r)); ctx.clip();
        ctx.fillStyle='rgba(80,200,255,'+(.26*wet)+')'; ctx.fillRect(r.x,r.y,r.w,r.h);
        const sp=eo(inv(0,.09,k)), sa=.6*(1-inv(.3,1.8,k)); if(sa>0&&sp>0){ ctx.fillStyle='rgba(160,236,255,'+sa+')'; blob(ctx,0,-r.h*.05,13*sp,9,77); ctx.fill(); }
        ctx.fillStyle='rgba(255,255,255,'+(.24*wet)+')'; ctx.beginPath(); ctx.moveTo(r.x+r.w*.15,r.y); ctx.lineTo(r.x+r.w*.38,r.y); ctx.lineTo(r.x,r.y+r.h*.42); ctx.lineTo(r.x,r.y+r.h*.18); ctx.closePath(); ctx.fill();
        ctx.restore();
        for(const d of drips) drawDrip(ctx,d.x*r.w,r.y+r.h,k-d.t0,d.len,wet); },
      draw(ctx,t,L){ const k=t-TI;
        if(L==='under'){ if(k>0){ const pa=1-inv(1.6,2.5,k), bx=c[0], by=c[1]+v.size/2+4; withA(ctx,pa,()=>{ ctx.fillStyle='rgba(110,215,255,.32)'; ctx.beginPath(); ctx.ellipse(bx,by,22*eo(inv(.1,.6,k)),5*eo(inv(.1,.6,k)),0,0,TAU); ctx.fill();
            for(let i=0;i<2;i++){ const kk=k-.2-i*.45; if(kk<0)continue; const u=(kk%.9)/.9; ctx.strokeStyle='rgba(200,245,255,'+(.6*(1-u))+')'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.ellipse(bx,by,8+24*u,2+6*u,0,0,TAU); ctx.stroke(); } }); }
          return; }
        if(t>=TA&&t<TI){ const p=inv(TA,TI,t);
          for(let i=0;i<2;i++){ const u=((t-TA)*2+i*.5)%1; ring(ctx,c[0],c[1],8+24*u,1.6,'#8CE1FF',.7*(1-u)); }
          dial(ctx,c[0],c[1],v.size*.5+9,p,S.col);
          let pos=from, u=0; if(t>T0){ u=inv(T0,TI,t); pos=lob(from,c,u,70); }
          if(t>T0){ const sx=lerp(from[0],c[0],u), sy=lerp(from[1],c[1],u)+10; ctx.fillStyle='rgba(0,0,0,'+(.25*(1-.5*bell(u)))+')'; ctx.beginPath(); ctx.ellipse(sx,sy,8*(1-.4*bell(u)),3,0,0,TAU); ctx.fill(); }
          const vx=c[0]-from[0], vy=(c[1]-from[1])-Math.cos(Math.PI*u)*70*Math.PI;
          const rot=t>T0?Math.atan2(vy,vx)+Math.PI/2:Math.sin(t*26)*.14;
          drawBalloon(ctx,pos[0],pos[1],1+.35*bell(u),rot,t>T0?.18:Math.sin(t*30)*.05,eo(inv(TA,TA+.15,t)));
        }
        if(k>=0&&k<1.2){
          withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,c[0],c[1],34*eo(inv(0,.1,k)),'170,235,255',.7*(1-inv(0,.3,k))); });
          ring(ctx,c[0],c[1],6+40*eo(inv(0,.35,k)),2.4*(1-inv(0,.35,k))+.4,'#DFF8FF',1-inv(.05,.4,k));
          { const B=base(ctx); for(const d of drops){ const kk=k-d.d; if(kk<0)continue; const a=1-inv(.45,.95,kk); if(a<=0)continue; const P=ball(c[0],c[1],d.vx,d.vy,560,kk); if(B) dropAt(ctx,B,P[0],P[1],d.vx,d.vy+560*kk,d.r,d.col,a); else withA(ctx,a,()=>drop(ctx,P[0],P[1],d.vx,d.vy+560*kk,d.r,d.col)); } done(ctx,B); }
          for(const s of shreds){ const a=1-inv(.3,.7,k); if(a<=0)continue; const P=ball(c[0],c[1],s.vx,s.vy,420,k); withA(ctx,a,()=>{ ctx.translate(P[0],P[1]); ctx.rotate(s.w+k*12); ctx.fillStyle='#F0466E'; ctx.beginPath(); ctx.moveTo(-s.s,-s.s*.4); ctx.lineTo(s.s*.6,-s.s*.7); ctx.lineTo(s.s,s.s*.5); ctx.lineTo(-s.s*.3,s.s*.6); ctx.closePath(); ctx.fill(); }); }
        }
      }};
  };

  FX.big_splash=S=>{
    const v=S.aim; if(!v)return null;
    const c=[v.cx,v.cy], st=S.st[v.stage], fd=c[0]>=st.x+st.w/2?1:-1;
    const wb=[c[0]-fd*30, c[1]+v.size/2+4], R=rng(33);
    const drops=Array.from({length:28},()=>{const a=-Math.PI/2+(R()-.5)*1.9, sp=150+R()*260; return {vx:Math.cos(a)*sp*.8,vy:Math.sin(a)*sp,r:2.1+R()*3.9,d:R()*.08,col:['#D6F7FF','#5FD3FF','#FFFFFF','#2FB4E6'][Math.floor(R()*4)]};});
    const mist=Array.from({length:5},()=>({ox:(R()-.5)*34,oy:-R()*34,r:16+R()*18,d:R()*.15}));
    const ringFrom=[wb[0]+fd*8,wb[1]-60], ringTo=[c[0]+fd*16,c[1]+v.size/2+10];
    const drips=[-.32,-.14,.05,.22,.36].map(x=>({x,t0:.1+R()*.4,len:6+R()*7}));
    const near=new Set(S.victimActs(v.stage).filter(a=>a.uid!==v.uid).map(a=>a.uid));
    return {dur:TI+2.9,
      under(t){ const k=t-TI; let b=t>=TA&&t<TI+.2?[c[0]-38,c[1]-31,c[0]+38,c[1]+39]:null;
        if(k>0&&k<2.9){ const bx=c[0], by=c[1]+v.size/2+4; b=growBox(b,[bx-53,by-15,bx+53,by+15]); } return b; },
      tile(a,t,m){ const k=t-TI; if(k<0)return; if(a.uid===v.uid){ const s=dampc(k,22,6); m.sy*=1-.34*s; m.sx*=1+.2*s; m.white=.45*(1-inv(0,.3,k)); }
        else if(near.has(a.uid)){ const sg=Math.sign(a.cx-c[0])||1; m.rot+=.12*sg*damp(k,20,5); m.dx+=sg*3*damp(k,20,5); } },
      overlay(ctx,t,a,r){ if(a.uid!==v.uid)return; const k=t-TI; if(k<0)return; const wet=1-inv(.6,2.7,k);
        ctx.save(); rr(ctx,r.x,r.y,r.w,r.h,corner(r)); ctx.clip(); ctx.fillStyle='rgba(70,190,255,'+(.42*wet)+')'; ctx.fillRect(r.x,r.y,r.w,r.h);
        ctx.fillStyle='rgba(255,255,255,'+(.26*wet)+')'; ctx.beginPath(); ctx.moveTo(r.x+r.w*.1,r.y); ctx.lineTo(r.x+r.w*.4,r.y); ctx.lineTo(r.x,r.y+r.h*.5); ctx.lineTo(r.x,r.y+r.h*.2); ctx.closePath(); ctx.fill(); ctx.restore();
        for(const d of drips) drawDrip(ctx,d.x*r.w,r.y+r.h,k-d.t0,d.len,wet); },
      draw(ctx,t,L){ const k=t-TI, p=inv(TA,TI,t);
        if(L==='under'){
          if(t>=TA&&t<TI+.2){ const a=t<TI?eo(p):1-inv(0,.2,k); drawSwirl(ctx,c[0],c[1]+4,10+26*eo(p),t*5,.55*a,'120,220,255'); }
          if(k>0){ const pa=1-inv(2.1,2.9,k), bx=c[0], by=c[1]+v.size/2+4; withA(ctx,pa,()=>{ ctx.fillStyle='rgba(90,200,255,.34)'; ctx.beginPath(); ctx.ellipse(bx,by,36*eo(inv(.05,.5,k)),8*eo(inv(.05,.5,k)),0,0,TAU); ctx.fill();
            for(let i=0;i<3;i++){ const kk=k-.15-i*.35; if(kk<0)continue; const u=(kk%1.05)/1.05; ctx.strokeStyle='rgba(210,248,255,'+(.65*(1-u))+')'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.ellipse(bx,by,10+40*u,3+9*u,0,0,TAU); ctx.stroke(); } }); }
          return; }
        if(t>=TA&&t<TI){ dial(ctx,c[0],c[1],v.size*.5+9,p,S.col);
          let x=wb[0], s=eback(inv(TA,TI-.22,t))*.95; const a=eo(inv(TA,TA+.15,t));
          if(t>TI-.22){ const u=inv(TI-.22,TI,t); x+=fd*22*eo(u); s*=1+.18*u; }
          drawWave(ctx,x,wb[1],s,fd,a,t);
          if(s>.2) drawLifeRing(ctx,x+fd*8*s,wb[1]-62*s,Math.sin(t*6)*.3,a);
        }
        if(k>=0&&k<.18){ drawWave(ctx,wb[0]+fd*22,wb[1],1.12*(1-k/.18*.4),fd,1-k/.18,t); }
        if(k>=0&&k<1.5){
          withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,c[0],c[1],60*eo(inv(0,.12,k)),'180,238,255',.8*(1-inv(0,.4,k))); });
          for(let i=0;i<2;i++){ const kk=k-i*.12; if(kk<0)continue; const u=eo(inv(0,.9,kk)); withA(ctx,1-inv(.2,.9,kk),()=>{ ctx.strokeStyle='#F2FDFF'; ctx.lineWidth=3*(1-u)+.6; ctx.beginPath(); ctx.ellipse(c[0],c[1]+v.size/2,10+64*u,3+16*u,0,0,TAU); ctx.stroke(); }); }
          for(const mi of mist){ const u=inv(mi.d,mi.d+.7,k); if(u<=0||u>=1)continue; glow(ctx,c[0]+mi.ox*(1+u),c[1]+mi.oy-u*14,mi.r*(.6+.7*u),'245,252,255',.5*(1-u)); }
          { const B=base(ctx); for(const d of drops){ const kk=k-d.d; if(kk<0)continue; const a=1-inv(.6,1.2,kk); if(a<=0)continue; const P=ball(c[0],c[1]-6,d.vx,d.vy,700,kk); if(B) dropAt(ctx,B,P[0],P[1],d.vx,d.vy+700*kk,d.r,d.col,a); else withA(ctx,a,()=>drop(ctx,P[0],P[1],d.vx,d.vy+700*kk,d.r,d.col)); } done(ctx,B); }
        }
        if(k>=0){ const u=inv(0,.6,k); let P=lob(ringFrom,ringTo,eo(u),40); if(k>.6) P=[ringTo[0],ringTo[1]+Math.sin((k-.6)*4.5)*1.8]; drawLifeRing(ctx,P[0],P[1],k<.6?u*7:Math.sin((k-.6)*3)*.25,1-inv(2.2,2.9,k)); }
      }};
  };

  FX.snowball_toss=S=>{
    const v=S.aim; if(!v)return null;
    const c=[v.cx,v.cy], from=S.launch(v.stage,14), T0=TA+.42, R=rng(41), FREEZE=Math.min(S.hold>0?S.hold:2,goneAt(S));
    const puffs=Array.from({length:9},()=>({a:R()*TAU,d:4+R()*14,r:8+R()*10,dr:R()*.1}));
    const chunks=Array.from({length:16},()=>{const a=-Math.PI/2+(R()-.5)*Math.PI*1.8, sp=70+R()*150; return {vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:1.3+R()*2.3};});
    const branches=Array.from({length:6},(_,i)=>({a:i/6*TAU+R()*.5,L:16+R()*12,b1:.4+R()*.15,b2:.68+R()*.12}));
    const frost=k=>k<0?0:eo(inv(0,.32,k))*(1-inv(FREEZE,FREEZE+.45,k));
    return {dur:TI+FREEZE+.9, cover:'frost', coverUntil:TI+FREEZE+.45,
      tile(a,t,m){ if(a.uid!==v.uid)return; const k=t-TI; if(k<0)return; const s=dampc(k,24,9), f=frost(k); m.sx*=1+.08*s; m.sy*=1-.1*s; m.rot+=.06*damp(k,20,7); m.tint='#BFE8FF'; m.tintA=.22*f; m.desat=.35*f; },
      overlay(ctx,t,a,r){ if(a.uid!==v.uid)return; const k=t-TI, f=frost(k); if(f>0) drawFrost(ctx,r,f,branches,k); if(k>FREEZE){ drawDrip(ctx,-r.w*.2,r.y+r.h,k-FREEZE-.1,6,1); drawDrip(ctx,r.w*.22,r.y+r.h,k-FREEZE-.25,5,1); } },
      draw(ctx,t,L){ if(L!=='over')return; const k=t-TI;
        if(t>=TA&&t<TI){ const p=inv(TA,TI,t);
          drawFlakeSight(ctx,c[0],c[1],lerp(44,29,eo(p)),t*1.2,FLAKE_A*eo(inv(TA,TA+.15,t)));
          dial(ctx,c[0],c[1],v.size*.5+9,p,S.col);
          let pos=from, u=0; if(t>T0){ u=inv(T0,TI,t); pos=lob(from,c,u,60); for(let i=1;i<=9;i++){ const uu=u-i*.05; if(uu<0)break; const q=lob(from,c,uu,60); glow(ctx,q[0],q[1],3.4,'235,250,255',.6*(1-i/10)); } }
          const rad=t<T0?lerp(4,9,eo(inv(TA,T0,t))):9*(1+.3*bell(u));
          if(t<T0) for(let i=0;i<7;i++){ const ang=i/7*TAU+t*2, d=22*(1-inv(TA,T0,t))+rad; glow(ctx,pos[0]+Math.cos(ang)*d,pos[1]+Math.sin(ang)*d,2.6,'240,250,255',.85); }
          drawSnowball(ctx,pos[0],pos[1],rad,t*9,eo(inv(TA,TA+.12,t)));
        }
        if(k>=0&&k<1.1){
          for(const pf of puffs){ const u=inv(pf.dr,pf.dr+.6,k); if(u<=0||u>=1)continue; glow(ctx,c[0]+Math.cos(pf.a)*pf.d*(1+u),c[1]+Math.sin(pf.a)*pf.d*(1+u)-u*6,pf.r*(.6+.8*eo(u)),'250,253,255',.75*(1-u)); }
          ring(ctx,c[0],c[1],5+34*eo(inv(0,.28,k)),2.6*(1-inv(0,.3,k))+.3,'#FFFFFF',1-inv(.05,.32,k));
          for(const ch of chunks){ const a=1-inv(.4,.8,k); if(a<=0)continue; const P=ball(c[0],c[1],ch.vx,ch.vy,460,k); withA(ctx,a,()=>{ ctx.fillStyle='#F4FBFF'; ctx.beginPath(); ctx.arc(P[0],P[1],ch.r,0,TAU); ctx.fill(); }); }
        }
        const f=frost(k); if(f>.5&&k<FREEZE){ const u=(k*1.3)%1; sparkle(ctx,c[0]+14,c[1]-12,3.5*bell(u),f,'#FFFFFF'); sparkle(ctx,c[0]-13,c[1]+10,3*bell((u+.5)%1),f,'#E6F8FF'); }
      }};
  };

  FX.freeze_pop=S=>{
    const v=S.aim; if(!v)return null;
    const c=[v.cx,v.cy], R=rng(52), SHAT=S.hold>.3?S.hold:6, HOLD=SHAT-.25;
    /* A body that bows out before the thaw takes its ice with it: the mist under it fades as it goes and nothing
       shatters where it stood. The impact is still drawn whole. */
    const GONE=goneAt(S), MIST=Math.min(SHAT,GONE+.3), BREAKS=SHAT<GONE;
    const crystals=Array.from({length:12},(_,i)=>({a:i/12*TAU,ph:R()*TAU,s:2.4+R()*1.6}));
    const shards=Array.from({length:12},(_,i)=>({a:i/12*TAU+(R()-.5)*.3,sp:170+R()*120,L:9+R()*8,w:2.4+R()*1.6,rot:(R()-.5)*8}));
    const chunks=Array.from({length:10},()=>({ox:(R()-.5)*44,oy:(R()-.5)*44,vx:(R()-.5)*120,vy:-60-R()*100,s:5+R()*6,rot:(R()-.5)*9,sh:R()}));
    return {dur:TI+(BREAKS?SHAT+.9:Math.max(.6,MIST)), cover:'frost', coverUntil:TI+Math.min(SHAT,GONE),
      tile(a,t,m){ if(a.uid!==v.uid)return; const k=t-TI;
        if(t>=TA&&k<0){ m.tint='#BFE8FF'; m.tintA=.18*inv(TA,TI,t); }
        if(k>=0&&k<SHAT){ const s=dampc(k,30,9); m.tint='#9FDBFF'; m.tintA=.24; m.desat=.5; m.sx*=1-.06*s; m.sy*=1-.06*s; }
        if(k>=SHAT){ const s=dampc(k-SHAT,22,7); m.sx*=1+.08*s; m.sy*=1+.08*s; m.tint='#9FDBFF'; m.tintA=.24*(1-inv(SHAT,SHAT+.3,k)); } },
      overlay(ctx,t,a,r){ if(a.uid!==v.uid)return; const k=t-TI;
        if(t>=TA&&k<0) drawFrostEdge(ctx,r,.45*inv(TA,TI,t));
        if(k>=0&&k<SHAT){ const s=k<.18?lerp(1.35,1,eback(k/.18)):1; drawIceBlock(ctx,r,s,eo(inv(0,.07,k)),k,k>HOLD?inv(HOLD,SHAT,k):0); } },
      draw(ctx,t,L){ if(L!=='over')return; const k=t-TI;
        if(t>=TA&&t<TI){ const p=inv(TA,TI,t);
          glow(ctx,c[0],c[1],52,'170,225,255',.2*p);
          dial(ctx,c[0],c[1],31,p,S.col,2);
          { const B=base(ctx); for(const cr of crystals){ const rad=lerp(80,37,eo(p))+Math.sin(t*6+cr.ph)*3, ang=cr.a+t*2.6, x=c[0]+Math.cos(ang)*rad, y=c[1]+Math.sin(ang)*rad, a=.9*eo(inv(TA,TA+.2,t)); if(B) crystalAt(ctx,B,x,y,cr.s,ang,a); else drawCrystal(ctx,x,y,cr.s,ang,a); } done(ctx,B); }
          drawSpikes(ctx,c[0],c[1],34,16,p,t);
        }
        if(k>=0&&k<.6){
          if(k<.07) drawSpikes(ctx,c[0],c[1],lerp(34,24,k/.07),16,1,t);
          withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,c[0],c[1],48,'210,245,255',.85*(1-inv(0,.25,k))); });
          const rr_=18+72*eo(inv(0,.45,k)); ring(ctx,c[0],c[1],rr_,4*(1-inv(0,.45,k))+.6,'#E6FAFF',1-inv(.1,.5,k));
          { const B=base(ctx); for(let i=0;i<10;i++){ const a=i/10*TAU+.3, x=c[0]+Math.cos(a)*rr_, y=c[1]+Math.sin(a)*rr_; if(B) crystalAt(ctx,B,x,y,2.2,a,1-inv(.1,.5,k)); else drawCrystal(ctx,x,y,2.2,a,1-inv(.1,.5,k)); } done(ctx,B); }
          for(const s of shards){ const a=1-inv(.25,.55,k); if(a<=0)continue; const d=dragPos(26,s.sp,5,k); drawShard(ctx,c[0]+Math.cos(s.a)*d,c[1]+Math.sin(s.a)*d,s.a+s.rot*k,s.L,s.w,a); }
        }
        if(k>0&&k<MIST){ const fade=k<GONE?1:1-inv(GONE,GONE+.3,k); for(let i=0;i<6;i++){ const ph=((k*.7)+i/6)%1; glow(ctx,c[0]+Math.sin(i*2.1+k*.8)*14,c[1]+v.size/2+4+ph*20,4+ph*8,'235,248,255',.3*(1-ph)*inv(0,.3,k)*fade); } }
        if(BREAKS&&k>=SHAT&&k<SHAT+.8){ const kk=k-SHAT; for(const ch of chunks){ const a=1-inv(.35,.75,kk); if(a<=0)continue; const P=ball(c[0]+ch.ox*.5,c[1]+ch.oy*.5,ch.vx,ch.vy,620,kk); drawIceChunk(ctx,P[0],P[1],ch.s,ch.rot*kk,a,ch.sh); }
          ring(ctx,c[0],c[1],20+20*eo(inv(0,.3,kk)),1.4,'#E6FAFF',1-inv(0,.3,kk)); }
      }};
  };

  /* Shove and Magnet Beam move a body to another stage, and the board has already seated it there by the time the
     impact is drawn: S.from is where it stood, S.dest the tile it has become, and the frames in between are flown
     here, with the tile itself kept out of sight (paintTrickFx). Before the impact the destination is the stage the
     engine will choose (trickFxScene), so the arrows point where the body is about to go. */
  FX.shove=S=>{
    const v=S.aim, dr=S.dest; if(!v||!dr)return null;
    /* far: the punch drives the body towards another stage; moved: and it goes there (S.ko: the Shove's own Cut ended it
       where it stood, so it is knocked out that way and flies nowhere: the board's knockout launches it, Match.exitKoWay
       and the park board's exit) */
    const o=S.from?[S.from.cx,S.from.cy]:[v.cx,v.cy], vs0=S.from?S.from.size:v.size, d=[dr.cx,dr.cy], far=Math.hypot(d[0]-o[0],d[1]-o[1])>4, moved=far&&!S.ko;
    const sg=far?Math.sign(d[0]-o[0])||1:1, rest=o[0]-sg*(vs0/2+13), base=o[0]-sg*(vs0/2+34), hit=o[0]-sg*(vs0/2-1);
    /* The glove punches the way the body goes (owner, 2026-11-09): from the left towards a stage on the right, from the
       right towards a stage on the left. A body that stays where it is (no other open stage, or a card's dialog, which
       has none) is punched across its stage from the other half instead: a player's own card from above, a rival's card
       from below (down). Until then a body that stayed was always punched from the left. A body the Shove's own Cut
       knocks out is punched the way its aim pointed, towards the stage it was to be sent to, so the glove never swings
       round at the impact (owner, 2026-11-30: "punching gloves side was correct though, from the right, the card movement
       was wrong, to the right instead of left"). A body at the edge of the board leaves the glove no room behind it, so
       the rig swings round the body towards the open half of the board and punches on that slant. */
    const down=(v.side||S.victims)==='you', ax=far?1:0, ay=far?0:down?1:-1;
    const room=sg>0?o[0]-vs0/2:S.W-(o[0]+vs0/2), tilt=!far?ay*Math.PI/2:room>=40?0:(o[1]<S.H/2?-1:1)*sg*clamp((40-room)/40,0,1)*1.15;
    const rig=(ctx,fn)=>{ if(!tilt)return fn(); ctx.save(); ctx.translate(o[0],o[1]); ctx.rotate(tilt); ctx.translate(-o[0],-o[1]); fn(); ctx.restore(); };
    const F0=TI+.04, F1=TI+.62, R=rng(61);
    const dust=Array.from({length:8},()=>({vx:(R()-.5)*110,vy:-8-R()*24,r:4+R()*4}));
    /* (on the park board the body is flown by the board's own effects, eased in and out: its speed lines keep to it) */
    const flightU=t=>{ const u=inv(F0,F1,t); return S.park?(u<.5?2*u*u:1-2*(1-u)*(1-u)):1-(1-u)*(1-u); };
    const at=t=>{ const u=flightU(t); return [lerp(o[0],d[0],u), lerp(o[1],d[1],u)-Math.sin(Math.PI*u)*44]; };
    const gloveX=t=>{ if(t<TI) return rest-sg*14*eo(inv(TA,TI,t)); const k=t-TI; if(k<.06) return lerp(rest-sg*14,hit,k/.06); if(k<.16) return hit; return rest+(hit-rest)*dampc(k-.16,16,5); };
    const img=S.art(v), end=moved&&S.ended;
    return {dur:TI+2.2,
      under(t){ if(!moved)return null; let b=null;
        if(t>=F0&&t<F1+.1){ for(let i=4;i>=1;i--){ const tt=t-i*.035; if(tt<F0)continue; const u=flightU(tt), P=at(tt), m=lerp(vs0,dr.size,u)*.71+2; b=growBox(b,[P[0]-m,P[1]-m,P[0]+m,P[1]+m]); }
          const P=at(t); b=growBox(b,[P[0]-61,P[1]-61,P[0]+61,P[1]+61]); }
        const kk=t-F1; if(kk>=0&&kk<.9){ const x=d[0]-sg*16, y=d[1]+dr.size/2; b=growBox(b,[x-12,y-12,x+12,y+12]); }
        return b; },
      tile(a,t,m){ if(a.uid!==v.uid)return; if(end){ if(a.uids.length<2)m.hide=true; return; } if(t<TI){ if(t>TA){ const j=Math.sin(t*70)*.9*inv(TA,TI,t); m.dx+=ax*j; m.dy+=ay*j; } return; }
        if(!moved){ const s=dampc(t-TI-.06,24,7); m.sx*=1+.08*s; m.sy*=1-.12*s; m.dx+=(far?sg:0)*4*damp(t-TI-.06,18,6); m.dy+=ay*4*damp(t-TI-.06,18,6); return; }
        if(t<F1){ const u=flightU(t), P=at(t); m.cx=P[0]; m.cy=P[1]; m.size=lerp(vs0,dr.size,u); m.rot+=sg*TAU*u; if(t<F0+.05){ m.sx*=.8; } }
        else { m.cx=d[0]; m.cy=d[1]; m.size=dr.size; const s=dampc(t-F1,24,7); m.sy*=1-.2*s; m.sx*=1+.12*s; } },
      draw(ctx,t,L){ const k=t-TI;
        if(L==='under'){ if(moved&&t>=F0&&t<F1+.1){ const fade=1-inv(F1,F1+.1,t); for(let i=4;i>=1;i--){ const tt=t-i*.035; if(tt<F0)continue; const u=flightU(tt), P=at(tt); ghostTile(ctx,img,P[0],P[1],lerp(vs0,dr.size,u),sg*TAU*u,.26/i*fade); }
            const P=at(t), Q=at(Math.max(F0,t-.04)), ang=Math.atan2(P[1]-Q[1],P[0]-Q[0]); withA(ctx,.55*fade,()=>{ ctx.strokeStyle='#fff'; ctx.lineWidth=1.4; ctx.lineCap='round'; for(let i=-2;i<=2;i++){ const ox=-Math.sin(ang)*i*7, oy=Math.cos(ang)*i*7, Ls=30-Math.abs(i)*3; ctx.beginPath(); ctx.moveTo(P[0]+ox-Math.cos(ang)*26,P[1]+oy-Math.sin(ang)*26); ctx.lineTo(P[0]+ox-Math.cos(ang)*(26+Ls),P[1]+oy-Math.sin(ang)*(26+Ls)); ctx.stroke(); } }); }
          const kk=t-F1; if(moved&&kk>=0&&kk<.9){ const by=d[1]+dr.size/2; withA(ctx,1-inv(.2,.9,kk),()=>{ ctx.strokeStyle='rgba(30,20,40,.55)'; ctx.lineWidth=2; ctx.lineCap='round'; for(const oy of [-3,3]){ ctx.beginPath(); ctx.moveTo(d[0]-sg*8,by+oy*.4+1); ctx.lineTo(d[0]-sg*(8+16*eo(inv(0,.15,kk))),by+oy*.4+1); ctx.stroke(); } }); }
          return; }
        /* A body its transit Cut ended has no tile left to move (trickFxScene): the punch carries its art across here,
           to a free spot, and it is cut out where it lands. */
        if(end){ if(t<F1){ const u=flightU(t), P=at(t); flyTile(ctx,img,P[0],P[1],lerp(vs0,dr.size,u),sg*TAU*u,t<F0+.05?.8:1,1); } else endExit(S.ended)(ctx,img,d[0],d[1],dr.size,t-F1,S.ended); }
        if(t>=TA&&t<TI){ const p=inv(TA,TI,t); dial(ctx,o[0],o[1],vs0*.5+9,p,S.col);
          if(moved){ const from=[o[0]+sg*(vs0/2+8),o[1]], to=[d[0]-sg*(dr.size/2+6),d[1]], ang=Math.atan2(to[1]-from[1],to[0]-from[0]);
            for(let i=0;i<4;i++){ const u=(i+((t*2.2)%1))/4; const x=lerp(from[0],to[0],u), y=lerp(from[1],to[1],u); withA(ctx,.9*p*bell(u),()=>{ ctx.translate(x,y); ctx.rotate(ang); ctx.lineWidth=4.2; ctx.strokeStyle='rgba(40,16,0,.75)'; ctx.lineJoin='round'; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-4,-6); ctx.lineTo(3,0); ctx.lineTo(-4,6); ctx.stroke(); ctx.lineWidth=2.4; ctx.strokeStyle='#FFD54A'; ctx.stroke(); }); } }
        }
        const ga=(t<TA?0:eo(inv(TA,TA+.15,t)))*(1-inv(TI+.6,TI+.9,t));
        rig(ctx,()=>{
        if(ga>0){ const gx=gloveX(t), gy=o[1]+(t<TI?Math.sin(t*60)*1.1*inv(TA,TI,t):0); drawSpring(ctx,base,gx-sg*9,o[1],ga); drawGlove(ctx,gx,gy,sg,ga); }
        if(k>=0&&k<.5){ const sc=eback(inv(0,.12,k)), a=1-inv(.25,.5,k), px=o[0]-sg*(vs0/2), py=o[1];
          withA(ctx,a,()=>{ burst(ctx,px,py,26*sc,14*sc,12,.2,7,'#FFD54A','#3a1600'); burst(ctx,px,py,15*sc,8*sc,10,.5,9,'#FF8A3D',null);
            ctx.strokeStyle='#FFF4C2'; ctx.lineWidth=2; ctx.lineCap='round'; for(let i=0;i<7;i++){ const ang=i/7*TAU+.3, r0=28*sc, r1=r0+10*eo(inv(0,.2,k)); ctx.beginPath(); ctx.moveTo(px+Math.cos(ang)*r0,py+Math.sin(ang)*r0); ctx.lineTo(px+Math.cos(ang)*r1,py+Math.sin(ang)*r1); ctx.stroke(); } }); }
        });
        const kk=t-F1; if(moved&&kk>=0&&kk<.8){ const by=d[1]+dr.size/2-2; for(const q of dust){ const u=inv(0,.8,kk), x=d[0]+dragPos(0,q.vx,4,kk), y=by+dragPos(0,q.vy,4,kk); glow(ctx,x,y,q.r*(1+1.4*u),'214,196,170',.6*(1-u)); } }
      }};
  };

  FX.encore_flowers=S=>{
    const v=S.aim; if(!v)return null;
    const c=[v.cx,v.cy], from=S.launch(v.stage,-22), T0=TA+.4, R=rng(71);
    const PC=['#FF8A3D','#FFC93C','#FF6FA0','#FFE07A','#FFFFFF','#FF4F6E'];
    const petals=Array.from({length:32},()=>{const a=R()*TAU, sp=60+R()*110; return {vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-50,ph:R()*TAU,sw:5+R()*6,col:PC[Math.floor(R()*PC.length)],s:2.4+R()*2,spin:(R()-.5)*10};});
    const rays=Array.from({length:12},(_,i)=>({a:i/12*TAU,L:50+R()*20}));
    return {dur:TI+2.5,
      under(t){ const k=t-TI; return t>=TA&&k<1.4?[c[0]-72,c[1]-72,c[0]+72,c[1]+72]:null; },
      tile(a,t,m){ if(a.uid!==v.uid)return; const k=t-TI; if(k>=0){ m.dy-=9*bell(inv(0,.38,k)); const s=dampc(k,18,6); m.sx*=1+.1*s; m.sy*=1+.1*s; } else if(t>TA) m.white=.12*inv(TA,TI,t); },
      overlay(ctx,t,a,r){ if(a.uid!==v.uid)return; const k=t-TI; if(k<0||k>.75)return; const P=perim(r.w,r.h,corner(r)), u=eo(inv(0,.65,k));
        withA(ctx,bell(inv(0,.75,k)),()=>{ rrPerim(ctx,r.x,r.y,r.w,r.h,corner(r)); ctx.setLineDash([P*.2,P]); ctx.lineDashOffset=-P*u; ctx.lineWidth=3.2; ctx.strokeStyle='#FFF6C8'; ctx.shadowColor='#FFE07A'; ctx.shadowBlur=8; ctx.stroke(); }); },
      draw(ctx,t,L){ const k=t-TI;
        if(L==='under'){ if(t>=TA&&k<1.4){ const a=t<TI?.5*eo(inv(TA,TI,t)):.8*(1-inv(.2,1.4,k)); glow(ctx,c[0],c[1],46+(k>0?20*eo(inv(0,.4,k)):0),'255,214,120',a*.6);
            if(k>=0) withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; ctx.translate(c[0],c[1]); ctx.rotate(k*.5); ctx.fillStyle='rgba(255,220,130,'+(.5*bell(inv(0,1.3,k)))+')'; for(const ry of rays){ ctx.save(); ctx.rotate(ry.a); ctx.beginPath(); ctx.moveTo(-3.2,0); ctx.lineTo(0,-ry.L*eo(inv(0,.3,k))); ctx.lineTo(3.2,0); ctx.closePath(); ctx.fill(); ctx.restore(); } }); }
          return; }
        if(t>=TA&&t<TI){ const p=inv(TA,TI,t);
          ring(ctx,c[0],c[1],v.size/2+12,1.4,S.col,.7*eo(inv(TA,TA+.15,t)));
          drawPetalRing(ctx,c[0],c[1],v.size/2+12,8,p,t,PC);
          for(let i=0;i<5;i++){ const ph=((t-TA)*1.4+i/5)%1; sparkle(ctx,c[0]+Math.sin(i*2.4)*18,c[1]+10-ph*38,2.6*bell(ph),1,'#FFE9A8'); }
          if(t>T0){ const u=inv(T0,TI,t), P=lob(from,c,u,60); drawBouquet(ctx,P[0],P[1],.85+.25*bell(u),u*5,1); } else drawBouquet(ctx,from[0],from[1],.85,Math.sin(t*12)*.1,eo(inv(TA,TA+.15,t)));
        }
        if(k>=0){ const pa=1-inv(1.5,2.3,k); if(pa>0) for(const pe of petals){ const x=c[0]+dragPos(0,pe.vx,3.2,k)+Math.sin(k*5+pe.ph)*pe.sw*inv(0,.4,k), y=c[1]+dragPos(0,pe.vy,3.2,k)+28*Math.max(0,k-.15); drawPetal(ctx,x,y,pe.s,pe.ph+pe.spin*k,Math.cos(k*7+pe.ph),pe.col,pa); }
          for(let i=0;i<6;i++){ const u=inv(.05+i*.06,.55+i*.06,k); if(u>0&&u<1) sparkle(ctx,c[0]+Math.cos(i*1.1)*(24+u*8),c[1]+Math.sin(i*1.1)*(24+u*8),3.4*bell(u),1,'#FFF1B8'); } }
      }};
  };

  /* The park board stands each stage's Hype box (and, in a rookie's first games, the who-is-ahead chip under it) on the
     Crowd line, where the classic board has its small pill: S.st[i].hub, its top and foot in these units (the park
     scene's). A prop a Trick stands by the line on its caster's side (the popcorn bucket, the horn, the magnet, the
     drum) keeps what it draws toward the line (reach: its dial and the dial's glow, its hopping kernels, its body) 3
     units clear of it, moving out from its classic place only as far as that takes (2026-11-30's live matches: the
     bucket and its dial stood on the meter's numbers, the horn's and the magnet's dials on its edge); what drifts off it
     toward the line while it is aimed (the bucket's steam, the horn's puffs) thins out there (offHub, a clip to the
     prop's side of the box). The classic board keeps its places. */
  const byLine=(S,st,k,reach)=>{ const y=st.mid-S.dir*k, h=S.park&&st.hub; if(!h)return y; return S.dir<0?Math.max(y,h.foot+reach+3):Math.min(y,h.top-reach-3); };
  const offHub=(ctx,S,st)=>{ const h=S.park&&st.hub; if(!h)return; ctx.beginPath(); if(S.dir<0) ctx.rect(-1e4,h.foot+3,2e4,2e4); else ctx.rect(-1e4,-1e4,2e4,h.top-3+1e4); ctx.clip(); };

  FX.popcorn_blast=S=>{
    const si=S.stage, st=S.st[si]; if(!st)return null;
    const vs=S.victimActs(si), hr=S.halfRect(si,S.victims), bk=[st.x+st.w/2, byLine(S,st,34,S.dir<0?40:30)], R=rng(81), up=S.dir<0, G=up?620:900;
    /* the kernels that fall back come to rest above the line (on the park board above its Hype box, a kernel's reach of
       7.4 and a little more over its top, never piled on it) */
    const floor=up?(S.park&&st.hub?Math.min(st.mid-10,st.hub.top-9):st.mid-10):st.y+st.h-36;
    /* A stage with nobody on it still takes the whole burst; the kernels land where the bodies would stand. */
    const tg=vs.length?vs:[0,1,2].map(i=>({uid:'',cx:hr.x+hr.w*(.25+.25*i),cy:hr.y+hr.h*(.45+.12*(i%2)),size:30}));
    const pieces=Array.from({length:22},(_,i)=>{ const tgt=tg[i%tg.length]; const ta=(up?.2+R()*.3:.5+R()*.25)+(i<tg.length?0:R()*.12); const tx=tgt.cx+(R()-.5)*tgt.size*.7, ty=tgt.cy+(R()-.5)*tgt.size*.7, x0=bk[0]+(R()-.5)*10, y0=bk[1]-16;
      return {tgt,ta,x0,y0,vx:(tx-x0)/ta,vy:(ty-y0-.5*G*ta*ta)/ta,tx,ty,tp:.05+R()*.12,bx:(R()-.5)*120,by:-80-R()*90,rot:R()*TAU,spin:(R()-.5)*12}; });
    const hitsOf=new Map(); vs.forEach(a=>hitsOf.set(a.uid,pieces.filter(q=>q.tgt===a).map(q=>q.ta).sort((x,y)=>x-y)));
    return {dur:TI+2.6,
      tile(a,t,m){ const hs=hitsOf.get(a.uid); if(!hs)return; const k=t-TI; let s=0,r=0; hs.forEach((h,i)=>{ const kk=k-h; if(kk>=0){ const w=i?.45:1; s+=dampc(kk,26,9)*w; r+=damp(kk,22,8)*w*(i%2?-1:1);} }); m.sx*=1-.1*s; m.sy*=1-.12*s; m.rot+=.09*r; },
      draw(ctx,t,L){ if(L!=='over')return; const k=t-TI;
        if(t>=TA&&k<1.2){ const p=inv(TA,TI,t), ap=eback(inv(TA,TA+.2,t)), fa=1-inv(.8,1.2,k);
          let rot=0, sy=1, dy=0; if(t<TI){ rot=Math.sin(t*55)*.11*p; dy=-Math.abs(Math.sin(t*30))*2.2*p; } else { const s=dampc(k,20,7); sy=1-.3*s; dy=-6*bell(inv(0,.25,k)); }
          if(t<TI){ for(let i=0;i<3;i++){ const ph=((t-TA)*1.6+i/3)%1; withA(ctx,.35*p*(1-ph),()=>{ offHub(ctx,S,st); ctx.strokeStyle='#FFE3A0'; ctx.lineWidth=1.2; ctx.beginPath(); for(let j=0;j<=8;j++){ const yy=bk[1]-26-ph*16-j*1.8, xx=bk[0]+(i-1)*8+Math.sin(j*.9+t*9)*2; j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);} ctx.stroke(); }); } }
          drawBucket(ctx,bk[0],bk[1]+dy,ap*(2-sy)*.5+ap*.5,ap*sy,rot,fa);
          if(t<TI){ for(let i=0;i<5;i++){ const ph=((t-TA)*2.6+i/5)%1, hx=bk[0]+(i-2)*4+ph*(i-2)*3, hy=bk[1]-16-Math.sin(Math.PI*ph)*14*(.5+p); drawPopcorn(ctx,hx,hy,2.6,ph*6,p>.05?1:0); } dial(ctx,bk[0],bk[1]-4,26,p,S.col); }
        }
        if(k>=0){ withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,bk[0],bk[1]-16,30,'255,230,150',.7*(1-inv(0,.25,k))); });
          const fade=1-inv(1.7,2.5,k);
          const B=base(ctx);
          for(const pc of pieces){ let x,y,rot=pc.rot+k*pc.spin; if(k<pc.ta){ [x,y]=ball(pc.x0,pc.y0,pc.vx,pc.vy,G,k); }
            else { const kk=k-pc.ta, bx=pc.bx*.5+pc.vx*.12; y=Math.min(floor,pc.ty+pc.by*kk+.5*600*kk*kk); x=pc.tx+bx*Math.min(kk,.65); if(y>=floor) rot=pc.rot+pc.ta*pc.spin; if(kk<.12){ if(B)home(ctx,B); glow(ctx,pc.tx,pc.ty,10,'255,220,120',.7*(1-kk/.12)); } }
            if(k<pc.tp){ if(B)home(ctx,B); withA(ctx,fade,()=>{ ctx.fillStyle='#E8A93A'; ctx.beginPath(); ctx.ellipse(x,y,2.2,1.7,rot,0,TAU); ctx.fill(); }); }
            else { if(k<pc.tp+.08){ if(B)home(ctx,B); glow(ctx,x,y,7,'255,255,240',.9*(1-(k-pc.tp)/.08)); } const s=4.9*Math.min(1,eback(inv(pc.tp,pc.tp+.1,k))); if(B) popcornAt(ctx,B,x,y,s,rot,fade); else drawPopcorn(ctx,x,y,s,rot,fade); } }
          done(ctx,B);
        }
      }};
  };

  FX.startle_horn=S=>{
    const si=S.stage, st=S.st[si]; if(!st)return null;
    const vs=S.victimActs(si), hp=[st.x+st.w/2, byLine(S,st,40,37)], ang=S.dir<0?-Math.PI/2:Math.PI/2, mouth=[hp[0]+Math.cos(ang)*22,hp[1]+Math.sin(ang)*22];
    const SPD=480, STAR=S.hold>0?S.hold:1.5, hits=vs.map(a=>({a,th:Math.max(0,(Math.hypot(a.cx-mouth[0],a.cy-mouth[1])-12)/SPD)}));
    const hr=S.halfRect(si,S.victims), R=rng(91), air=Array.from({length:4},()=>({x:hr.x+10+R()*(hr.w-20),y:hr.y+20+R()*Math.max(0,hr.h-40),d:R()*.15}));
    return {dur:TI+Math.max(2.4,STAR+.9), cover:'stars', coverUntil:TI+STAR+.4,
      tile(a,t,m){ const h=hits.find(x=>x.a.uid===a.uid); if(!h)return; const k=t-TI-h.th; if(k<0)return; const u=inv(0,.34,k);
        if(u<1){ m.dy-=16*Math.sin(Math.PI*u); m.sy*=1+.12*Math.sin(Math.PI*u); m.rot+=.12*Math.sin(k*40)*(1-u); } else { const s=dampc(k-.34,26,9); m.sy*=1-.14*s; m.sx*=1+.1*s; }
        if(k<STAR){ m.desat=.55*(1-inv(STAR-.2,STAR,k)); m.dark=.15*(1-inv(STAR-.2,STAR,k)); m.rot+=.04*Math.sin(k*7); } },
      draw(ctx,t,L){ if(L!=='over')return; const k=t-TI;
        if(k>=0&&k<.8){ withA(ctx,1,()=>{ S.clipBox(ctx,si);
          for(let i=0;i<3;i++){ const kk=k-i*.09; if(kk<0)continue; const r=12+SPD*kk; if(r>320)continue; const a=1-r/320;
            ctx.lineCap='round'; ctx.beginPath(); ctx.arc(mouth[0],mouth[1],r,ang-1,ang+1); ctx.lineWidth=7*a+1.2; ctx.strokeStyle='rgba(255,206,92,'+(.9*a)+')'; ctx.stroke(); ctx.lineWidth=1.6*a; ctx.strokeStyle='rgba(255,255,240,'+(.8*a)+')'; ctx.stroke(); }
          for(const w of air){ const u=inv(w.d,w.d+.5,k); if(u<=0||u>=1)continue; withA(ctx,.5*bell(u),()=>{ ctx.strokeStyle='#FFF3C8'; ctx.lineWidth=1.2; ctx.beginPath(); for(let j=0;j<=10;j++){ const xx=w.x-12+j*2.4, yy=w.y+S.dir*u*16+Math.sin(j*1.3+k*40)*1.6; j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);} ctx.stroke(); }); } }); }
        if(t>=TA&&k<.9){ const p=inv(TA,TI,t), ap=eback(inv(TA,TA+.2,t)), fa=1-inv(.6,.9,k);
          let bulb=1+.35*eo(p), rot=ang; if(t<TI) rot+=Math.sin(t*70)*.05*p; else bulb=1.35-.75*Math.min(1,k/.06)+(k>.06?.4*eo(inv(.06,.4,k)):0);
          if(t<TI) withA(ctx,1,()=>{ offHub(ctx,S,st); for(let i=0;i<3;i++){ const ph=((t-TA)*2.4+i/3)%1; glow(ctx,mouth[0]+Math.cos(ang)*ph*18,mouth[1]+Math.sin(ang)*ph*18,3+ph*5,'255,236,190',.5*(1-ph)*p); } });
          drawHorn(ctx,hp[0],hp[1],rot,bulb,ap*fa);
          if(t<TI) dial(ctx,hp[0],hp[1],28,p,S.col); }
        for(const h of hits){ const a=h.a, kk=k-h.th-.02; if(kk>=0&&kk<.95){ const sc=eback(inv(0,.15,kk)), al=1-inv(.7,.95,kk), x=a.cx+a.size*.32, y=a.cy-a.size/2-12;
            withA(ctx,al,()=>{ ctx.translate(x,y); ctx.scale(sc,sc); const seed=a.cx|0, P=c=>{ burst(c,0,0,11,6.5,9,.2,seed,'#FFD54A','#3a2200'); c.font='800 14px "Baloo 2", Nunito, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#2b1300'; c.fillText('!',0,1.5); };
              if(!propAt(ctx,'bang:'+seed+':'+fontsOf(ctx),15,P,sc===1)) P(ctx); }); }
          const k2=k-h.th; if(k2>.3&&k2<STAR){ const al=inv(.3,.5,k2)*(1-inv(STAR-.25,STAR,k2)), B=al>0.003?base(ctx):null; for(let j=0;j<3;j++){ const an=k2*7+j*TAU/3, x=a.cx+Math.cos(an)*14, y=a.cy-a.size/2-3+Math.sin(an)*4.5, s=Math.sin(an)>0?1:.75;
              /* a five-point star repeats every fifth of a turn: its picture turned to the nearest of 24 steps of that */
              const q=Math.round((((an%(TAU/5))+TAU/5)%(TAU/5))/(TAU/120))%24, P=c=>{ starPath(c,0,0,4*s,1.8*s,5,q*TAU/120); c.fillStyle='#FCD97A'; c.fill(); c.strokeStyle='#8a5a00'; c.lineWidth=.6; c.stroke(); };
              if(B&&propFlatAt(ctx,B,'hstar:'+s+':'+q,5,P,x,y,al))continue; if(B)home(ctx,B);
              withA(ctx,al,()=>{ ctx.translate(x,y);
                if(!propAt(ctx,'hstar:'+s+':'+q,5,P,true)){ ctx.rotate(an); starPath(ctx,0,0,4*s,1.8*s,5,0); ctx.fillStyle='#FCD97A'; ctx.fill(); ctx.strokeStyle='#8a5a00'; ctx.lineWidth=.6; ctx.stroke(); } }); }
            done(ctx,B); } }
      }};
  };

  /* A field stands for its whole life (S.zone seconds), so the speaker keeps the beat and the cloud keeps coughing
     until the zone chip under the stage reaches zero, and both go out with it. */
  FX.amp_up=S=>{
    const si=S.stage, st=S.st[si]; if(!st)return null;
    const hr=S.halfRect(si,S.caster), cs=S.casterActs(si), spk=[st.x+st.w/2, S.caster==='you'?st.y+st.h-(S.park?26:62):st.y+(S.park?26:62)], BEAT=.5, R=rng(101), Z=S.zone>0?S.zone:24;
    /* its field on the park board lies over the floor of the caster's half, edge to edge up to the rail, and its bars
       stand across that floor, each whole (S.floorRect; owner, 2026-12-09: "cover the whole stage edge to edge") */
    const fl=S.floorRect?S.floorRect(si,S.caster):null, bx0=fl?fl.x:st.x+5, bww=fl?fl.w:st.w-10, bx1=fl?.155:0;
    const env=t=>{ const k=t-TI; if(k<0)return 0; return Math.exp(-((k%BEAT)/BEAT)*6); };
    const live=k=>1-inv(Z,Z+.6,k);
    const bars=Array.from({length:8},()=>({f:1+R()*2,ph:R()*TAU,h:.5+R()*.5}));
    const outer=S.caster==='you'?st.y+st.h-(S.park?44:32):st.y+(S.park?44:32), sgn=S.caster==='you'?-1:1, notes=Math.ceil(Z/BEAT);
    return {dur:TI+Z+.6,
      under(t){ const k=t-TI; return k>=0&&live(k)>.003?[hr.x,hr.y,hr.x+hr.w,hr.y+hr.h]:null; },
      /* THE SPEAKER UNDER THE MARKS (owner, 2026-12-14, of his phone's recordings of the park board: "the speaker
         should be below the performer progress bar, not rendered on top"). The speaker stands at its caster's end of the
         stage for the field's whole life, where the act nearest that end stands too, and the 'over' pass drew it over
         that act's level coin and Show Time bar. Where the host has a canvas between its figures and their marks
         (S.midLayer: the park board's pfx-m) the speaker and its glow are drawn there instead, in a pass of their own
         ('mid'), and mid(t) is the box, in these units, that all that pass draws at t stays inside (as under(t) is the
         'under' pass's). The rings, the dial and the notes stay in the 'over' pass. A host that says nothing has the
         speaker where it always was. */
      mid(t){ if(!S.midLayer||t<TA)return null; const k=t-TI; if(k>=0&&live(k)<=.003)return null; const e=k>1?30:56; return [spk[0]-e,spk[1]-e,spk[0]+e,spk[1]+e]; },
      tile(a,t,m){ if(a.side!==S.caster||a.stage!==si)return; const k=t-TI; if(k<0)return; const e=env(t)*inv(0,.2,k)*live(k); m.dy-=3.5*e; m.sx*=1+.05*e; m.sy*=1+.05*e; },
      draw(ctx,t,L){ const k=t-TI;
        if(L==='under'){ if(k>=0) withA(ctx,live(k),()=>{ S.clipHalf(ctx,si,S.caster); const f=fl||hr;
            const fa=.38*(1-inv(0,.5,k))+.08*env(t), y0=S.caster==='you'?f.y+f.h:f.y, y1=S.caster==='you'?f.y:f.y+f.h, g=ctx.createLinearGradient(0,y0,0,y1); g.addColorStop(0,'rgba(255,196,90,'+fa+')'); g.addColorStop(1,'rgba(255,196,90,0)'); ctx.fillStyle=g; ctx.fillRect(f.x,f.y,f.w,f.h);
            ctx.strokeStyle='rgba(255,214,110,'+(.18*inv(0,.3,k))+')'; ctx.lineWidth=1; for(let i=1;i<6;i++){ const yy=outer+sgn*i*i*5; ctx.beginPath(); ctx.moveTo(f.x,yy); ctx.lineTo(f.x+f.w,yy); ctx.stroke(); }
            const bw=bww/bars.length, g2=ctx.createLinearGradient(0,outer,0,outer+sgn*24); g2.addColorStop(0,'#FFB347'); g2.addColorStop(1,'#FF6FA0'); for(let i=0;i<bars.length;i++){ const b=bars[i], hgt=(4+19*b.h*(.35+.65*env(t))*Math.abs(Math.sin(k*b.f*3+b.ph)))*inv(0,.25,k); const x=bx0+(i+bx1)*bw; ctx.fillStyle=g2; ctx.globalAlpha=.85*live(k); ctx.fillRect(x,sgn<0?outer-hgt:outer,bw*.69,hgt); } });
          return; }
        /* (the speaker in the pass the host has for it: THE SPEAKER UNDER THE MARKS) */
        const M=L==='mid';
        if(t>=TA){ const p=inv(TA,TI,t); let s=eback(inv(TA,TA+.28,t)); if(k>=0) s*=(1+.18*dampc(k,22,7))*lerp(1,.66,eo(inv(.5,.9,k)));
          const tau=t-TA, pulse=t<TI?Math.pow(Math.max(0,Math.sin(tau*(8+tau*22))),4)*p:env(t);
          if(!M&&t<TI) for(let i=0;i<2;i++){ const u=((t-TA)*1.8+i*.5)%1; ring(ctx,spk[0],spk[1],10+30*u,1.5,'#FFD46E',.6*(1-u)*p); }
          if(M===!!S.midLayer) drawSpeaker(ctx,spk[0],spk[1],s,pulse,k>=0?live(k):1);
          if(!M&&t<TI) dial(ctx,spk[0],spk[1],31,p,S.col); }
        if(M)return;
        if(k>=0){ const lv=live(k); withA(ctx,lv,()=>{ S.clipHalf(ctx,si,S.caster); ring(ctx,spk[0],spk[1],12+230*eo(inv(0,.6,k)),10*(1-inv(0,.6,k))+1,'#FFD46E',1-inv(.1,.6,k));
            const nb=Math.floor(k/BEAT); for(let j=Math.max(1,nb-1);j<=nb;j++){ const kk=k-j*BEAT; ring(ctx,spk[0],spk[1],10+90*eo(inv(0,.5,kk)),2.4*(1-inv(0,.5,kk)),'#FFD46E',.55*(1-inv(0,.5,kk))); } });
          cs.forEach((a,ai)=>{ for(let n=0;n<notes;n++){ const kk=k-(.15+n*BEAT+ai*.17); if(kk<0||kk>1.1)continue; const u=kk/1.1; drawNote(ctx,a.cx+Math.sin(kk*5+ai)*6+(n%2?7:-7),a.cy-a.size/2-4-u*30,bell(u)*lv,n%2?'#FFD46E':'#FFE9A8'); } });
          if(S.rateText) cs.forEach((a,ai)=>{ const kk=k-.3-ai*.08; if(kk<0||kk>1.1)return; floatText(ctx,S.rateText,a.cx,a.cy-4-eo(kk/1.1)*22,1-inv(.7,1.1,kk),'#FFE9A8'); }); }
      }};
  };

  FX.stink_cloud=S=>{
    const si=S.stage, st=S.st[si]; if(!st)return null;
    const hr=S.halfRect(si,S.victims), pv=S.victimActs(si), vs=S.liveVictims(si), Z=S.zone>0?S.zone:8;
    const bomb=[st.x+st.w/2, pv.length?pv.reduce((s,a)=>s+a.cy,0)/pv.length:hr.y+hr.h/2], from=S.launch(si,0), T1=TA+.45, R=rng(111), TICKS=[];
    for(let s=1;s<=Math.floor(Z+1e-6);s++)TICKS.push(s);
    const yLo=pv.length?Math.min(...pv.map(a=>a.cy))-30:hr.y+hr.h*.3, yHi=pv.length?Math.max(...pv.map(a=>a.cy))+34:hr.y+hr.h*.75;
    const spot=[]; pv.forEach(a=>{ spot.push([a.cx-a.size*.5,a.cy+a.size*.42,13+R()*4]); spot.push([a.cx+a.size*.5,a.cy+a.size*.4,12+R()*4]); });
    for(let i=0;i<2;i++) spot.push([hr.x+20+R()*Math.max(0,hr.w-40), yLo+R()*(yHi-yLo), 15+R()*6]);
    const puffs=spot.map(([x,y,r],i)=>({ox:clamp(x,hr.x+r,hr.x+hr.w-r)-bomb[0],oy:clamp(y,hr.y+r,hr.y+hr.h-r)-bomb[1],r,d:i*.03+R()*.08,ph:R()*TAU,sp:.6+R()*.8,rot:R()*TAU}));
    const flies=Array.from({length:3},()=>({cx:hr.x+18+R()*Math.max(0,hr.w-36),cy:hr.y+40+R()*Math.max(0,hr.h-80),w:3+R()*3,ph:R()*TAU,rx:10+R()*10,ry:5+R()*6}));
    const lines=Array.from({length:5},()=>({x:hr.x+12+R()*Math.max(0,hr.w-24),y:hr.y+50+R()*Math.max(0,hr.h-90),ph:R()}));
    const vset=new Set(vs.map(a=>a.uid));
    const fade=k=>1-inv(Z-.5,Z,k);
    return {dur:TI+Z+.1,
      tile(a,t,m){ if(!vset.has(a.uid))return; const k=t-TI; if(k<0)return; m.tint='#B6F04A'; m.tintA=.2*eo(inv(0,.4,k))*fade(k); const w=dampc(k,30,8); m.sx*=1-.06*w; m.sy*=1-.08*w;
        for(const s of TICKS){ const kk=k-s; if(kk>=0&&kk<.35){ m.dx+=Math.sin(kk*70)*2.4*(1-kk/.35); m.sy*=1-.06*Math.sin(Math.PI*kk/.35); } } },
      draw(ctx,t,L){ if(L!=='over')return; const k=t-TI;
        if(t>=TA&&t<TI){ const p=inv(TA,TI,t); let pos=bomb; if(t<T1) pos=lob(from,bomb,eo(inv(TA,T1,t)),50);
          if(t>T1) for(let i=0;i<4;i++){ const ph=((t-T1)*2.2+i/4)%1; glow(ctx,pos[0]+Math.sin(i*1.7)*6*ph,pos[1]-8-ph*16,4+ph*7,'170,230,90',.5*(1-ph)); }
          dial(ctx,bomb[0],bomb[1],22,p,S.col,2.2);
          drawBomb(ctx,pos[0],pos[1],t>T1?Math.sin(t*40)*.08:(t-TA)*8,t,eo(inv(TA,TA+.1,t))); }
        if(k>=0){ const F=fade(k); withA(ctx,1,()=>{
          glow(ctx,bomb[0],(yLo+yHi)/2,90,'170,230,80',.16*F*eo(inv(0,.5,k)));
          glow(ctx,bomb[0],bomb[1],60*eo(inv(0,.2,k)),'200,255,110',.6*(1-inv(0,.5,k)));
          if(k<.35) drawStinkPuff(ctx,bomb[0],bomb[1],10+34*eo(inv(0,.3,k)),.7*(1-inv(.15,.35,k)),k*2);
          for(const pf of puffs){ const u=eo(inv(pf.d,pf.d+.5,k)); if(u<=0)continue; const br=1+.06*Math.sin(k*2.4+pf.ph), x=bomb[0]+pf.ox*u+Math.sin(k*pf.sp+pf.ph)*3, y=bomb[1]+pf.oy*u+Math.cos(k*pf.sp*.8+pf.ph)*2.5-2*Math.min(k,1)*(1-u);
            drawStinkPuff(ctx,x,y,pf.r*(.45+.55*eback(Math.min(1,u)))*br,.55*F,pf.rot+k*.15*(pf.sp-1)); }
          ctx.strokeStyle='rgba(215,255,140,1)'; ctx.lineWidth=1.5; ctx.lineCap='round';
          /* every line is the same wiggle this frame (round 8 of the speed check: 88 points a frame): one path, stroked
             where each line is */
          { const ga=ctx.globalAlpha, WG=typeof Path2D==='function'?new Path2D():null;
            if(WG) for(let j=0;j<=10;j++){ const yy=-j*1.6, xx=Math.sin(j*.9+k*6)*2.4; j?WG.lineTo(xx,yy):WG.moveTo(xx,yy); }
            for(const ln of lines){ const ph=(k*.6+ln.ph)%1, a=bell(ph)*inv(.2,.6,k)*F; if(!(.75*a>.003))continue; ctx.globalAlpha=ga*.75*a;
              if(WG){ const dx=ln.x, dy=ln.y-ph*20; ctx.translate(dx,dy); ctx.stroke(WG); ctx.translate(-dx,-dy); continue; }
              ctx.beginPath(); for(let j=0;j<=10;j++){ const yy=ln.y-ph*20-j*1.6, xx=ln.x+Math.sin(j*.9+k*6)*2.4; j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);} ctx.stroke(); } ctx.globalAlpha=ga; }
          for(const f of flies){ const a=inv(.3,.6,k)*F; if(a<=0)continue; const ph=k*f.w+f.ph; drawFly(ctx,f.cx+f.rx*Math.sin(ph),f.cy+f.ry*Math.sin(2*ph),k,a); }
          for(const a of vs) for(const s of TICKS){ const kk=k-s; if(kk<0||kk>.6)continue; const u=kk/.6; glow(ctx,a.cx+6,a.cy-a.size/2-2-u*10,6+u*8,'190,240,90',.65*(1-u)); } });
          if(S.tickText) for(const a of vs) for(const s of TICKS){ const kk=(k-s-.02)/1.2; if(kk>=0&&kk<=1) zoneChip(ctx,S.tickText,a.cx,a.cy,kk); } }
      }};
  };

  FX.magnet_beam=S=>{
    const si=S.stage, st=S.st[si]; if(!st)return null;
    const v=S.aim, dr=S.dest||v, o=v?(S.from?[S.from.cx,S.from.cy]:[v.cx,v.cy]):null, vs0=v?(S.from?S.from.size:v.size):0, d=dr?[dr.cx,dr.cy]:null;
    const mg=[st.x+st.w/2, byLine(S,st,44,33)], pole=[mg[0],mg[1]+S.dir*12], Y0=TI, Y1=TI+.42, R=rng(121);
    const ctrl=v?[(o[0]+d[0])/2,(o[1]+d[1])/2+(mg[1]-(o[1]+d[1])/2)*.45]:mg;
    const path=u=>{ if(!v)return mg; const a=1-u; return [a*a*o[0]+2*a*u*ctrl[0]+u*u*d[0], a*a*o[1]+2*a*u*ctrl[1]+u*u*d[1]]; };
    const sparks=Array.from({length:14},()=>({a:R()*TAU,sp:150+R()*130}));
    const lean=v?(Math.sign(mg[0]-o[0])||1):1, img=v?S.art(v):null, end=v&&S.ended;
    return {dur:TI+2.3,
      under(t){ if(!v||!(t>=Y0&&t<Y1+.3))return null; let b=null;
        for(let i=1;i<=14;i++){ const uu=eio(inv(Y0,Y1,t-i*.018)); if(uu<=0)break; const P=path(uu); b=growBox(b,[P[0]-13,P[1]-13,P[0]+13,P[1]+13]); }
        if(t<Y1&&img){ const u=eio(inv(Y0,Y1,t)); for(let i=3;i>=1;i--){ const uu=eio(inv(Y0,Y1,t-i*.03)); if(uu>=u||uu<=0)continue; const P=path(uu), m=lerp(vs0,dr.size,uu)/2+2; b=growBox(b,[P[0]-m,P[1]-m,P[0]+m,P[1]+m]); } }
        return b; },
      tile(a,t,m){ if(!v||a.uid!==v.uid)return; if(end){ if(a.uids.length<2)m.hide=true; return; } if(t<TI){ if(t>TA+.3){ const q=inv(TA+.3,TI,t); m.dx+=Math.sin(t*80)*2.2*q; m.rot+=.14*q*lean; } return; }
        const u=eio(inv(Y0,Y1,t)), P=path(u); m.cx=P[0]; m.cy=P[1]; m.size=lerp(vs0,dr.size,u);
        if(t<Y1){ m.sx*=.9; m.sy*=.9; m.rot+=Math.sin(u*Math.PI)*.4*(Math.sign(d[0]-o[0])||1); } else { const s=dampc(t-Y1,26,8); m.sx*=1+.14*s; m.sy*=1-.16*s; } },
      draw(ctx,t,L){ const k=t-TI;
        if(L==='under'){ if(v&&t>=Y0&&t<Y1+.3){ for(let i=1;i<=14;i++){ const uu=eio(inv(Y0,Y1,t-i*.018)); if(uu<=0)break; const P=path(uu), a=(1-i/15)*(1-inv(Y1,Y1+.3,t)); glow(ctx,P[0]+Math.cos(i*1.3+t*20)*6,P[1]+Math.sin(i*1.3+t*20)*6,6,'90,230,255',.6*a); }
            if(t<Y1&&img){ const u=eio(inv(Y0,Y1,t)); for(let i=3;i>=1;i--){ const uu=eio(inv(Y0,Y1,t-i*.03)); if(uu>=u||uu<=0)continue; const P=path(uu); ghostTile(ctx,img,P[0],P[1],lerp(vs0,dr.size,uu),0,.22/i); } } }
          return; }
        /* A body its transit Cut ended has no tile left to move (trickFxScene): the beam flies its art across here, to a
           free spot, and it is cut out where it lands. */
        if(end){ if(t<Y1){ const u=eio(inv(Y0,Y1,t)), P=path(u); flyTile(ctx,img,P[0],P[1],lerp(vs0,dr.size,u),Math.sin(u*Math.PI)*.4*(Math.sign(d[0]-o[0])||1),.9,.9); } else endExit(S.ended)(ctx,img,d[0],d[1],dr.size,t-Y1,S.ended); }
        const ma=t<TA?0:(k<.6?1:1-inv(.6,1,k));
        if(ma>0){ let s=eback(inv(TA,TA+.22,t)); if(t>Y1) s*=1+.14*dampc(t-Y1,24,8);
          if(t<Y1){ const fa=t<TI?.75*eo(inv(TA,TA+.3,t)):1-inv(Y0,Y1,t);
            if(v){ withA(ctx,1,()=>{ ctx.setLineDash([4,5]); ctx.lineDashOffset=t*40; ctx.lineWidth=1.4; for(const i of [-2,-1,1,2]){ ctx.strokeStyle='rgba(120,240,255,'+(.55*fa)+')'; ctx.beginPath(); ctx.moveTo(pole[0]+i*4,pole[1]); ctx.quadraticCurveTo((pole[0]+o[0])/2+i*26,(pole[1]+o[1])/2-i*8*S.dir,o[0]+i*3,o[1]); ctx.stroke(); } });
              if(t>TA+.3){ const q=t<TI?inv(TA+.3,TI,t):1, tg=t<TI?o:path(eio(inv(Y0,Y1,t))); drawBolt(ctx,pole,tg,Math.floor(t*24),q*fa); }
              if(t<TI) drawSwirl(ctx,o[0],o[1],vs0*.78,t*7,.6*inv(TA,TI,t)); }
            else if(t<TI){ withA(ctx,fa,()=>{ ctx.setLineDash([4,5]); ctx.lineDashOffset=t*40; ctx.lineWidth=1.4; ctx.strokeStyle='rgba(120,240,255,.5)'; for(const i of [-2,-1,1,2]){ const sw=Math.sin(t*3+i)*30; ctx.beginPath(); ctx.moveTo(pole[0]+i*4,pole[1]); ctx.quadraticCurveTo(pole[0]+i*22+sw,pole[1]+S.dir*40,pole[0]+i*30+sw*1.6,pole[1]+S.dir*90); ctx.stroke(); } }); } }
          drawMagnet(ctx,mg[0],mg[1]-S.dir*(t>Y1?4*damp(t-Y1,20,6):0),s,S.dir<0?0:Math.PI,ma);
          if(t<TI) dial(ctx,mg[0],mg[1],25,inv(TA,TI,t),S.col,2.2); }
        const kk=t-Y1;
        if(d&&kk>=0&&kk<.5){ withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,d[0],d[1],40,'150,240,255',.8*(1-inv(0,.3,kk))); }); ring(ctx,d[0],d[1],8+38*eo(inv(0,.3,kk)),2.4,'#E8FCFF',1-inv(0,.32,kk));
          withA(ctx,1-inv(.1,.38,kk),()=>{ ctx.strokeStyle='#A0F5FF'; ctx.lineWidth=1.6; ctx.lineCap='round'; for(const s of sparks){ const r0=dragPos(10,s.sp,6,kk), r1=r0+6; ctx.beginPath(); ctx.moveTo(d[0]+Math.cos(s.a)*r0,d[1]+Math.sin(s.a)*r0); ctx.lineTo(d[0]+Math.cos(s.a)*r1,d[1]+Math.sin(s.a)*r1); ctx.stroke(); } }); }
        if(d&&kk>=0&&kk<.9) for(let i=0;i<3;i++){ const an=i*2.1+Math.floor(t*20); drawBolt(ctx,[d[0]+Math.cos(an)*8,d[1]+Math.sin(an)*8],[d[0]+Math.cos(an+1.5)*20,d[1]+Math.sin(an+1.5)*18],Math.floor(t*20)+i*7,.8*(1-kk/.9),true); }
      }};
  };

  FX.blizzard=S=>{
    const si=S.stage, st=S.st[si]; if(!st)return null;
    /* The weather thaws early when the last body it froze has left the stage's half (goneAt). On the park board it lies
       over the floor of the victims' half, edge to edge up to the rail (S.floorRect; the half's box takes the rail's
       band in too), its frost on the floor's own edges (owner, 2026-12-09: "cover the whole stage edge to edge (their
       side) with proper corner radius"). */
    const hr=S.floorRect?S.floorRect(si,S.victims):S.halfRect(si,S.victims), vs=S.victimActs(si), R=rng(131), THAW=Math.min(S.hold>.3?S.hold:5,goneAt(S));
    const vc=[st.x+st.w/2, vs.length?vs.reduce((s,a)=>s+a.cy,0)/vs.length:hr.y+hr.h/2];
    const flakes=Array.from({length:40},()=>({x:R(),y:R(),s:1+R()*2.1,vx:50+R()*60,vy:30+R()*40}));
    const gust=Array.from({length:32},()=>({y:hr.y+R()*hr.h,x0:hr.x-20-R()*80,sp:320+R()*260,len:6+R()*16,d:R()*.2}));
    const freezeAt=a=>.06+clamp((a.cx-hr.x)/hr.w,0,1)*.22;
    /* One flat colour over the whole of it: the half's box, or a card's dialog with the card that stands on its edge. */
    const lay=ctx=>{ if(S.fillBoard)S.fillBoard(ctx); else ctx.fillRect(hr.x,hr.y,hr.w,hr.h); };
    const fz=(a,k)=>{const f=k-freezeAt(a); return f<0?0:eo(inv(0,.2,f))*(1-inv(THAW,THAW+.5,k));};
    const vset=new Set(vs.map(a=>a.uid));
    return {dur:TI+THAW+.9, cover:'frost', coverUntil:TI+THAW+.5,
      tile(a,t,m){ if(!vset.has(a.uid))return; const k=t-TI; if(k<0)return; const f=fz(a,k); m.tint='#A8DCFF'; m.tintA=.22*f; m.desat=.45*f; const kk=k-freezeAt(a); if(kk>=0){ const s=dampc(kk,24,8); m.sx*=1-.06*s; m.sy*=1-.06*s; m.dx+=2.5*damp(kk,18,6); } },
      overlay(ctx,t,a,r){ if(!vset.has(a.uid))return; const k=t-TI, f=fz(a,k); if(f<=0)return; drawFrostEdge(ctx,r,.9*f); drawIcicles(ctx,r,f); if(k>THAW) for(let i=0;i<3;i++) drawDrip(ctx,r.x+r.w*(.25+i*.25),r.y+r.h+5,k-THAW-.1-i*.12,4,1); },
      draw(ctx,t,L){ if(L!=='over'||t<TA)return; const k=t-TI, p=inv(TA,TI,t);
        withA(ctx,1,()=>{ S.clipHalf(ctx,si,S.victims);
          const cold=t<TI?.26*eo(p):(.26-.1*inv(.3,1.2,k))*(1-inv(THAW,THAW+.6,k)); ctx.fillStyle='rgba(70,130,230,'+cold+')'; lay(ctx);
          /* (the frost lies along the box's own edges: round the card that stands across one, in a card's dialog) */
          const frost=()=>edgeFrost(ctx,hr,t<TI?.55*p:.55*(1-inv(THAW,THAW+.6,k))); if(S.offBodies)S.offBodies(ctx,frost); else frost();
          const density=t<TI?p:(.45+.55*(1-inv(.3,1,k)))*(1-inv(THAW,THAW+.6,k));
          const n=Math.floor(flakes.length*density), W=hr.w+20, H=hr.h+20;
          const fp=n>0?glowPic(ctx,'245,252,255'):null, ga=ctx.globalAlpha; if(fp) ctx.globalAlpha=ga*.9;
          for(let i=0;i<n;i++){ const f=flakes[i], x=hr.x-10+(((f.x*W+f.vx*t)%W)+W)%W, y=hr.y-10+(((f.y*H+f.vy*t)%H)+H)%H, r=f.s*2.3; if(fp) ctx.drawImage(fp,x-r,y-r,2*r,2*r); else glow(ctx,x,y,r,'245,252,255',.9); }
          if(fp) ctx.globalAlpha=ga;
          const sa=t<TI?.55*p:.55*(1-inv(.4,1,k)); if(sa>0){ ctx.strokeStyle='rgba(255,255,255,'+sa+')'; ctx.lineWidth=1; for(let i=0;i<5;i++){ const x=hr.x+((i*53+t*380)%(hr.w+60))-30, y=hr.y+((i*37.7+11)%hr.h); ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-22,y-6); ctx.stroke(); } }
          if(t<TI+.25){ const va=t<TI?eo(p):1-inv(0,.25,k), vr=t<TI?34*eo(p):34+80*eo(inv(0,.25,k)); drawVortex(ctx,vc[0],vc[1],vr,t*5,va); }
          if(k>=0&&k<.8){ ctx.fillStyle='rgba(240,250,255,'+(.7*(1-inv(0,.4,k)))+')'; lay(ctx); ctx.lineWidth=1.4;
            for(const g of gust){ const kk=k-g.d; if(kk<0)continue; const x=g.x0+g.sp*kk; if(x>hr.x+hr.w+30)continue; ctx.strokeStyle='rgba(255,255,255,'+(.9*(1-inv(.4,.7,kk)))+')'; ctx.beginPath(); ctx.moveTo(x,g.y); ctx.lineTo(x-g.len,g.y-g.len*.25); ctx.stroke(); } }
          /* The drift lies on the floor of the victims' half: the stage's middle line under the rival's half (where
             that half ends), the stage's foot under the player's; in a card's dialog the dialog's own foot, drawn small
             enough (sd) that its crests stay two units under the dialog's last line (hr.foot). */
          if(k>=0){ const sd=hr.foot!=null?clamp((hr.foot-2)/8.6,0,1):1, h=7*sd*eo(inv(.3,1.6,k))*(1-inv(THAW,THAW+.6,k)), floorY=S.victims==='rival'?hr.y+hr.h:(S.park&&S.floorFoot?S.floorFoot(si):st.y+st.h); if(h>0){ ctx.fillStyle='rgba(244,251,255,.92)'; ctx.beginPath(); ctx.moveTo(hr.x,floorY); for(let x=hr.x;x<=hr.x+hr.w;x+=6) ctx.lineTo(x,floorY-h-Math.sin(x*.25)*1.6*sd); ctx.lineTo(hr.x+hr.w,floorY); ctx.closePath(); ctx.fill(); } }
        });
        if(t<TI) dial(ctx,vc[0],vc[1],22,p,S.col,2.2);
        for(const a of vs){ const kk=k-freezeAt(a); if(kk<0||kk>.45)continue; for(let i=0;i<4;i++){ const an=i/4*TAU+.4, dd=a.size*.5+4+12*eo(kk/.45); glow(ctx,a.cx+Math.cos(an)*dd,a.cy+Math.sin(an)*dd,3,'240,252,255',1-kk/.45); } }
      }};
  };

  FX.grand_parade=S=>{
    const open=S.st.filter(s=>s&&s.open); if(!open.length)return null;
    const s0=open[0], vs=S.victimActs(null), mid=s0.mid, drum=[S.W/2, byLine(S,s0,52,30)], R=rng(141);
    const band=S.victims==='rival'?[s0.y+40,mid-24]:[mid+24,s0.y+s0.h-40], yc=(band[0]+band[1])/2, amp=(band[1]-band[0])*.3;
    const HX0=-40, HX1=S.W+330, HT=1.0;
    const headX=t=>HX0+(HX1-HX0)*eio(inv(TI,TI+HT,t));
    const hitT=a=>{ const target=clamp((a.cx-HX0)/(HX1-HX0),0,1); let lo=0,hi=1; for(let i=0;i<24;i++){ const md=(lo+hi)/2; if(eio(md)<target)lo=md; else hi=md; } return lo*HT; };
    const hits=vs.map(a=>({a,th:hitT(a)}));
    const CC=['#FFD54A','#47E1F5','#FF6FA0','#FFFFFF','#9EF7C0','#B98CFF'];
    const confetti=[]; open.forEach((st,si)=>{ const ox=st.x+st.w/2, oy=S.caster==='you'?st.y+st.h-30:st.y+30; for(let i=0;i<26;i++){ const a=(S.dir<0?-Math.PI/2:Math.PI/2)+(R()-.5)*1.3, sp=380+R()*330; confetti.push({x0:ox,y0:oy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,d:.04+si*.07,ph:R()*TAU,spin:4+R()*8,col:CC[Math.floor(R()*CC.length)],w:3+R()*2,h:5+R()*3}); } });
    const rain=Array.from({length:42},()=>({x:R()*S.W,y0:-20-R()*260,vy:55+R()*45,ph:R()*TAU,col:CC[Math.floor(R()*CC.length)],w:3+R()*2,h:5+R()*3,spin:3+R()*6}));
    const fw=open.map((st,i)=>({x:st.x+st.w/2,ly:S.caster==='you'?st.y+st.h-30:st.y+30,y:yc+(i===1?-30:20)*(S.dir<0?1:-1),t:.25+i*.22,col:['#FFD54A','#FF6FA0','#47E1F5'][i%3],sp:Array.from({length:22},(_,j)=>({a:j/22*TAU+R()*.2,s:80+R()*50}))}));
    const rgb={'#FFD54A':'255,213,74','#FF6FA0':'255,111,160','#47E1F5':'71,225,245'};
    return {dur:TI+3.5,
      tile(a,t,m){ const h=hits.find(x=>x.a.uid===a.uid); if(!h)return; const k=t-TI-h.th; if(k<0)return; m.rot+=.22*damp(k,22,6); m.dy-=6*bell(inv(0,.3,k)); const q=dampc(k,26,8); m.sx*=1-.08*q; m.sy*=1-.08*q; },
      draw(ctx,t,L){ if(L!=='over'||t<TA)return; const k=t-TI, p=inv(TA,TI,t), tau=t-TA, ph=4*tau+5*tau*tau;
        if(t<TI){ const be=Math.exp(-(ph%1)*5)*p;
          for(const st of open) withA(ctx,1,()=>{ const sa=.2+.65*be, lit=rrGlow(ctx,st.x+1,st.y+1,st.w-2,st.h-2,st.r,3,'#FFD54A',12*be,sa); rr(ctx,st.x+1,st.y+1,st.w-2,st.h-2,st.r); ctx.lineWidth=3; ctx.strokeStyle='rgba(255,213,74,'+sa+')'; if(!lit){ ctx.shadowColor='#FFD54A'; ctx.shadowBlur=12*be; } ctx.stroke(); });
          open.forEach(st=>dial(ctx,st.x+st.w/2,S.victims==='rival'?st.y+st.h*.4:st.y+st.h*.6,15,p,S.col,2.2));
          ring(ctx,drum[0],drum[1],30+16*(ph%1),1.8,'#FFD54A',.6*(1-(ph%1))*p); }
        const da=1-inv(1,1.4,k); if(da>0){ let s=eback(inv(TA,TA+.2,t)); if(k>=0) s*=1+.25*dampc(k,20,6); drawDrum(ctx,drum[0],drum[1],s*.82,ph,t<TI?Math.exp(-(ph%1)*5)*p:(k<.2?1-k/.2:0),da); }
        if(k>=0){ ring(ctx,drum[0],drum[1],30+420*eo(inv(0,.65,k)),12*(1-inv(0,.65,k))+1,'#FFD54A',.9*(1-inv(.1,.65,k)));
          const ra=1-inv(1.2,1.8,k); drawRibbon(ctx,headX(t),yc-amp*.35,amp,0,t,ra,'#5BE8FA','#1B8FD0'); drawRibbon(ctx,headX(t-.1),yc+amp*.45,amp*.8,2.1,t,ra*.92,'#B9FFF6','#2CC1C9');
          for(const f of fw){ const kk=k-f.t;
            if(kk>=-.26&&kk<0) withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; for(let j=5;j>=0;j--){ const u=eo(clamp((kk+.26-j*.022)/.26,0,1)); glow(ctx,f.x+Math.sin(j*1.9+kk*40)*1.2,lerp(f.ly,f.y,u),5.5-j*.7,'255,214,140',.85*(1-j/6)); } glow(ctx,f.x,lerp(f.ly,f.y,eo((kk+.26)/.26)),3,'255,255,245',1); });
            if(kk<0||kk>1.1)continue; const a=1-inv(.5,1.1,kk); withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,f.x,f.y,20,'255,250,235',.95*(1-inv(0,.16,kk))); glow(ctx,f.x,f.y,44,rgb[f.col],.35*(1-inv(0,.4,kk))); ctx.globalAlpha=a; ctx.strokeStyle=f.col; ctx.lineWidth=1.7; ctx.lineCap='round';
              for(const s of f.sp){ const r0=dragPos(0,s.s,2.5,kk), r1=dragPos(0,s.s,2.5,Math.max(0,kk-.07)); ctx.beginPath(); ctx.moveTo(f.x+Math.cos(s.a)*r1,f.y+Math.sin(s.a)*r1+20*Math.max(0,kk-.07)**2); ctx.lineTo(f.x+Math.cos(s.a)*r0,f.y+Math.sin(s.a)*r0+20*kk*kk); ctx.stroke(); } }); }
          const B=base(ctx), cf=B?(x,y,w,h,rot,flip,col,a)=>confettoAt(ctx,B,x,y,w,h,rot,flip,col,a):(x,y,w,h,rot,flip,col,a)=>drawConfetto(ctx,x,y,w,h,rot,flip,col,a);
          for(const c of confetti){ const kk=k-c.d; if(kk<0)continue; const a=1-inv(2.4,3.2,kk); if(a<=0)continue; const x=c.x0+dragPos(0,c.vx,1.6,kk)+Math.sin(kk*4+c.ph)*8*inv(.3,.8,kk), y=c.y0+dragPos(0,c.vy,1.6,kk)+45*Math.max(0,kk-.3)**1.2; cf(x,y,c.w,c.h,kk*c.spin+c.ph,Math.cos(kk*9+c.ph),c.col,a); }
          const kr=k-.5; if(kr>0) for(const c of rain){ const y=c.y0+c.vy*kr; if(y>S.H+10||y<-10)continue; cf(c.x+Math.sin(kr*2+c.ph)*10,y,c.w,c.h,kr*c.spin,Math.cos(kr*6+c.ph),c.col,1-inv(2.6,3.1,k)); }
          done(ctx,B); }
      }};
  };


  /* THE TRICK'S CARD (owner, 2026-11-25: "Let's go with 'A. The card pops out' for tricks everywhere and show its level
     on the card as well"; canvas 61ofHekAMMi5Mg8aysuGYs, rounds 2 and 3): the card pops out at the caster's end of the
     stage the moment the cast is seen, holds, then shrinks into the Trick on its way to the target, 0.78 s of the 1 s
     aim, on both boards. S.cardImg is its art (drawn once it has pixels), S.level its level and S.levelText the game's
     own short level word ("LV7", rivals.ui.level_short_value). The card, its frame in the caster's colours, its shadow
     and its level plate are one picture made once for each card, level, side and resolution (cardPic), so a pop draws
     a picture and a light, never a shadow or a gradient of its own. A scene without cardImg (the card's own dialog)
     draws no card. */
  const CARD_COL={you:['#5FC0FF','#2278CC'],rival:['#FF9DB8','#D33660']}, CARD_PAD=14, CARDS=new Map();
  /* PICTURES LOST: every kept picture let go, each made again the next time it is drawn */
  function forgetPictures(){ GLOWS.clear(); PICS.clear(); PROPS.clear(); RRG.clear(); TEXTS.clear(); CARDS.clear(); DIALS.clear(); DIM=null; }
  /* THE GPU SURFACE: the Surface's maker of off-screen canvases, taken once (the scratch canvases too), and Freeze Pop's
     star let go with it: a path made before the Surface watches the page's paths is one it knows nothing of, and it was
     given a canvas a star on every frame of an aim, 12 of them, for the life of the page (2026-12-25) */
  function canvases(make){ if(MAKE||typeof make!=='function')return; MAKE=make; STAR6=null; forgetPictures(); SCR.length=0; scrAt=0; SCRF.length=0; scrFor=null; scrList=-1; scrN=0; }
  const cardOk=img=>!!img&&(img.naturalWidth||img.width)>0&&img.complete!==false;
  function cardFace(ctx,S,w,col,img){
    const h=w/2, r=w*.2;
    ctx.save(); ctx.shadowColor='rgba(4,2,16,.62)'; ctx.shadowBlur=9; ctx.shadowOffsetY=3;
    const g=ctx.createLinearGradient(0,-h-3,0,h+3); g.addColorStop(0,col[0]); g.addColorStop(1,col[1]); ctx.fillStyle=g; rr(ctx,-h-3,-h-3,w+6,w+6,r+3); ctx.fill(); ctx.restore();
    ctx.save(); rr(ctx,-h,-h,w,w,r); ctx.clip(); ctx.fillStyle='#0e0a24'; ctx.fillRect(-h,-h,w,w); if(img) ctx.drawImage(img,-h,-h,w,w); ctx.restore();
    ctx.lineWidth=1; ctx.strokeStyle='rgba(255,255,255,.5)'; rr(ctx,-h+.5,-h+.5,w-1,w-1,r); ctx.stroke();
    if(S.level>0){ const txt=S.levelText||('LV'+S.level); ctx.font='800 10.5px "Baloo 2", Nunito, sans-serif'; const tw=ctx.measureText(txt).width, pw=Math.max(17,tw+8), ph=14.5, px=h-pw+6, py=h-ph+6;
      ctx.save(); ctx.shadowColor='rgba(8,6,22,.5)'; ctx.shadowOffsetX=1.3; ctx.shadowOffsetY=1.3;
      const pg=ctx.createLinearGradient(0,py,0,py+ph); pg.addColorStop(0,col[0]); pg.addColorStop(1,col[1]); ctx.fillStyle=pg; rr(ctx,px,py,pw,ph,4.5); ctx.fill(); ctx.restore();
      ctx.lineWidth=.8; ctx.strokeStyle='rgba(8,6,22,.45)'; rr(ctx,px,py,pw,ph,4.5); ctx.stroke();
      ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle='rgba(6,4,18,.7)'; ctx.fillText(txt,px+pw/2,py+ph/2+1.5); ctx.fillStyle='#fff'; ctx.fillText(txt,px+pw/2,py+ph/2+.5); }
  }
  /* the card's picture at px device pixels a unit, or null (no art yet, no document): drawn directly then */
  function cardPic(ctx,S,w,col,px){
    const img=S.cardImg; if(!cardOk(img))return null;
    const doc=ctx.canvas&&ctx.canvas.ownerDocument; if(!doc||typeof doc.createElement!=='function')return null;
    const fonts=doc.fonts&&doc.fonts.status||'', key=(img.currentSrc||img.src||'')+'|'+(S.levelText||S.level||'')+'|'+col[0]+'|'+w+'|'+Math.round(px*8)+'|'+fonts;
    let e=CARDS.get(key); if(e)return had(ctx,e);
    const size=w+2*CARD_PAD, n=Math.max(1,Math.ceil(size*px)), c=canvasOf(doc); c.width=c.height=n; const x=c.getContext&&c.getContext('2d',CPU_2D); if(!x)return null;
    x.setTransform(px,0,0,px,n/2,n/2); cardFace(x,S,w,col,img);
    e={img:c,size}; CARDS.set(key,e); settle(e,c);
    if(CARDS.size>32)CARDS.delete(CARDS.keys().next().value);
    return e;
  }
  function cardPop(ctx,t,S){
    const u=t-TA; if(!(u>=0&&u<.78))return;
    const st=S.st[S.stage]||S.st.find(Boolean); if(!st)return;
    const w=S.cardW||52, L=S.launch(S.stage), hv=S.halfRect(S.stage,S.victims), aim=S.aim?[S.aim.cx,S.aim.cy]:[hv.x+hv.w/2,hv.y+hv.h/2];
    const pop=u<.14?eback(u/.14):1, go=inv(.5,.76,u), sc=lerp(.25,1,pop)*(1-.55*eo(go)), a=Math.min(1,u/.05)*(1-eo(go));
    const x0=clamp(L[0],st.x+w/2+4,st.x+st.w-w/2-4), y0=L[1]+(S.caster==='you'?-6:6)*eo(inv(0,.3,u));
    const x=lerp(x0,aim[0],.4*eo(go)), y=lerp(y0,aim[1],.4*eo(go)), col=CARD_COL[S.caster==='you'?'you':'rival'];
    const m=ctx.getTransform?ctx.getTransform():null, px=m?Math.hypot(m.a,m.b)||1:1, P=cardPic(ctx,S,w,col,px);
    withA(ctx,a,()=>{
      ctx.translate(x,y);
      withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,0,0,w*1.1,S.caster==='you'?'95,192,255':'255,120,160',.55*(1-inv(.12,.5,u))); });
      ctx.scale(sc,sc);
      if(P){ ctx.drawImage(P.img,-P.size/2,-P.size/2,P.size,P.size); return; }
      cardFace(ctx,S,w,col,cardOk(S.cardImg)?S.cardImg:null);
    });
  }
  /* Each Trick as the board asks for it: on the park board (S.park) with no card tiles of its own (its tile moves and
     its overlays are the classic board's cards; the park draws figures), and on both boards with its card popping out
     over everything it draws, where the scene carries the card (S.cardImg): on the Trick's time, or on the board's own
     clock of it (S.cardT, the seconds since the cast was seen; 2026-12-25). */
  function wrap(S,F){ if(!F)return F; const pk=!!S.park, d=F.draw, W=Object.assign({},F);
    W.draw=(ctx,t,L)=>{ if(d){ NO_TILES=pk; try{ d(ctx,t,L); } finally{ NO_TILES=false; } } if(L==='over'&&S.cardImg!==undefined){ ctx.save(); try{ cardPop(ctx,S.cardT==null?t:TA+S.cardT,S); }catch(_){ } ctx.restore(); } };
    if(pk){ delete W.tile; delete W.overlay; }
    return W; }
  return Object.freeze({TA,TI,rr,ghostTile,cutExit:drawCutExit,has:id=>Object.prototype.hasOwnProperty.call(FX,String(id||'')),build:(id,S)=>wrap(S,FX[id](S)),canvases});
})();

/* ---- SPAWN EFFECTS ----
   Owner, 2026-10-25: give each card a visual effect when its 1 s entrance ends, suited to the card ("music notes
   coming out for piano llama or confetti popping out for confetti kid"), high quality but clean and never cluttering.
   Forty-one effects -- every Performer and Attraction, the two units (Bouncer, Marcher) and the Phoenix Chick's
   return -- were approved on the owner's canvas the same day ("Build it on today's board", 20:36;
                                                holds it), each fitted to its card's sound, which plays as the
   entrance ends too. This is the drawing side alone, as TrickFx is for the Tricks. A factory takes A, the body's
   anchor in the board's design units (a stage column about 118 wide): its box (cx, cy, s, top), its feet (fy), the
   half of the stage it stands in (half), the allied Performers there (allies) and, for the Lifeguard, the body
   its Encore reached (enc). It answers {dur, shake?, art?, tile(k,m), under(ctx,k), over(ctx,k)} at k seconds
   since the entrance ended: tile moves are about the body's feet, shake kicks its stage, art is the opacity of its
   picture, and under draws beneath the bodies. A frame is a function of k and A and of nothing else, so the
   particles are seeded and the same moment always draws the same picture.
   Rarity sets size (commons and units up to 0.95 s, legendaries up to 1.4 s), the Huge cards share one landing, and
   nothing here prints a number, borrows a status picture or touches the document; Match decides k and draws it
   (syncSpawnFx, paintTrickFx). */
const SpawnFx=(()=>{
  /* maths */
  const TAU=Math.PI*2;
  const clamp=(v,a,b)=>v<a?a:v>b?b:v;
  const lerp=(a,b,u)=>a+(b-a)*u;
  const inv=(a,b,v)=>clamp((v-a)/(b-a),0,1);
  const eo=u=>1-Math.pow(1-u,3);
  const eio=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
  const eback=u=>{const c1=1.9,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2);};
  const bell=u=>u<=0||u>=1?0:Math.sin(Math.PI*u);
  const damp=(k,f,d)=>k<0?0:Math.exp(-k*d)*Math.sin(k*f);
  const dampc=(k,f,d)=>k<0?0:Math.exp(-k*d)*Math.cos(k*f);
  function rng(seed){let s=seed>>>0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  /* a particle with drag d and gravity g (px/s^2, positive pulls down the screen), launched at (vx,vy) px/s: where it is k seconds later, and its velocity */
  function fly(x0,y0,vx,vy,g,d,k){ k=Math.max(0,k); const e=(1-Math.exp(-d*k))/d; return [x0+vx*e, y0+(vy-g/d)*e+g*k/d]; }
  function flyV(vx,vy,g,d,k){ const f=Math.exp(-d*Math.max(0,k)); return [vx*f,(vy-g/d)*f+g/d]; }
  const lob=(a,b,u,h)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)-Math.sin(Math.PI*u)*h];
  /* a ball dropped on a floor: steps the simple bounce so the demo stays deterministic in time */
  function bounceAt(x0,y0,vx,vy,g,floor,rest,k){ let x=x0,y=y0,v=vy,t=0; const dt=1/240; let hits=0; while(t<k){ const s=Math.min(dt,k-t); v+=g*s; x+=vx*s; y+=v*s; if(y>floor&&v>0){ y=floor; v=-v*rest; hits++; } t+=s; } return [x,y,hits]; }

  /* the drawing kit */
  function rr(ctx,x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
  function withA(ctx,a,fn){ if(!(a>0.003))return; ctx.save(); ctx.globalAlpha*=Math.min(1,a); fn(); ctx.restore(); }
  function glow(ctx,x,y,r,rgb,a){ if(!(a>0.003)||!(r>.5))return; const g=ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,'rgba('+rgb+','+a+')'); g.addColorStop(1,'rgba('+rgb+',0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill(); }
  function sparkle(ctx,x,y,s,a,col){ if(!(a>.003)||!(s>.2))return; withA(ctx,a,()=>{ ctx.fillStyle=col||'#fff'; ctx.beginPath(); ctx.moveTo(x,y-s); ctx.quadraticCurveTo(x,y,x+s,y); ctx.quadraticCurveTo(x,y,x,y+s); ctx.quadraticCurveTo(x,y,x-s,y); ctx.quadraticCurveTo(x,y,x,y-s); ctx.fill(); }); }
  function starPath(ctx,x,y,r1,r2,n,rot){ ctx.beginPath(); for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n-Math.PI/2, r=i%2?r2:r1; ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);} ctx.closePath(); }
  /* a soft puff of smoke, steam or dust */
  function puff(ctx,x,y,r,a,rgb){ if(!(a>.003)||!(r>.4))return; withA(ctx,a,()=>{ const c=rgb||'236,226,255'; for(const [dx,dy,f] of [[0,0,1],[-.55,.22,.72],[.55,.18,.7],[.05,-.38,.66]]){ const px=x+dx*r, py=y+dy*r, pr=f*r; const g=ctx.createRadialGradient(px-pr*.3,py-pr*.35,0,px,py,pr); g.addColorStop(0,'rgba('+c+',.95)'); g.addColorStop(.62,'rgba('+c+',.55)'); g.addColorStop(1,'rgba('+c+',0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(px,py,pr,0,TAU); ctx.fill(); } }); }
  /* a spark: a short bright streak along its motion */
  function streak(ctx,x,y,vx,vy,len,w,col,a){ if(!(a>.003))return; const v=Math.hypot(vx,vy)||1, ux=vx/v, uy=vy/v; withA(ctx,a,()=>{ ctx.globalCompositeOperation='lighter'; ctx.strokeStyle=col; ctx.lineWidth=w; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-ux*len,y-uy*len); ctx.stroke(); ctx.lineWidth=w*.45; ctx.strokeStyle='rgba(255,255,240,.95)'; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-ux*len*.5,y-uy*len*.5); ctx.stroke(); }); }
  function ember(ctx,x,y,r,rgb,a){ if(!(a>.003)||!(r>.2))return; withA(ctx,a,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,x,y,r*3.2,rgb,.6); ctx.fillStyle='rgba(255,248,225,.95)'; ctx.beginPath(); ctx.arc(x,y,r*.7,0,TAU); ctx.fill(); }); }
  function drop(ctx,x,y,vx,vy,r,col,a){ if(!(a>.003))return; withA(ctx,a,()=>{ const ang=Math.atan2(vy,vx), L=r*(1+Math.min(1.8,Math.hypot(vx,vy)/180)); ctx.translate(x,y); ctx.rotate(ang); ctx.beginPath(); ctx.ellipse(0,0,L,r,0,0,TAU); ctx.fillStyle=col; ctx.fill(); ctx.fillStyle='rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(L*.25,-r*.3,L*.3,r*.3,0,0,TAU); ctx.fill(); }); }
  function line(ctx,x1,y1,x2,y2,w,col,a){ if(!(a>.003))return; withA(ctx,a,()=>{ ctx.strokeStyle=col; ctx.lineWidth=w; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); }); }
  /* sound arcs ")" facing angle dir */
  function soundArc(ctx,x,y,r,dir,span,w,col,a){ if(!(a>.003)||!(r>.5))return; withA(ctx,a,()=>{ ctx.strokeStyle=col; ctx.lineWidth=w; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(x,y,r,dir-span,dir+span); ctx.stroke(); }); }
  function note(ctx,x,y,sc,rot,col,a,beam){ if(!(a>.003)||!(sc>.05))return; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.scale(sc,sc);
    const path=()=>{ ctx.beginPath(); if(beam){ ctx.ellipse(-4,1,3.2,2.3,-.4,0,TAU); ctx.ellipse(5,-1,3.2,2.3,-.4,0,TAU); } else ctx.ellipse(0,0,3.4,2.5,-.4,0,TAU); };
    const stems=()=>{ ctx.beginPath(); if(beam){ ctx.moveTo(-1.2,.5); ctx.lineTo(-1.2,-11); ctx.moveTo(7.8,-1.5); ctx.lineTo(7.8,-13); } else { ctx.moveTo(2.9,-.6); ctx.lineTo(2.9,-12.5); ctx.quadraticCurveTo(6.4,-9.4,7.2,-5.6); } };
    ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle='rgba(20,10,34,.75)'; ctx.lineWidth=3.6; path(); ctx.stroke(); stems(); ctx.stroke(); if(beam){ ctx.lineWidth=5.2; ctx.beginPath(); ctx.moveTo(-1.2,-10.6); ctx.lineTo(7.8,-12.6); ctx.stroke(); }
    ctx.fillStyle=col; ctx.strokeStyle=col; path(); ctx.fill(); ctx.lineWidth=1.6; stems(); ctx.stroke(); if(beam){ ctx.lineWidth=2.6; ctx.beginPath(); ctx.moveTo(-1.2,-10.6); ctx.lineTo(7.8,-12.6); ctx.stroke(); }
  }); }
  function leaf(ctx,x,y,s,rot,col,a){ if(!(a>.003))return; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-s*1.5,0); ctx.quadraticCurveTo(0,-s*1.05,s*1.5,0); ctx.quadraticCurveTo(0,s*1.05,-s*1.5,0); ctx.fillStyle=col; ctx.fill(); ctx.strokeStyle='rgba(20,40,10,.45)'; ctx.lineWidth=.7; ctx.beginPath(); ctx.moveTo(-s*1.6,0); ctx.lineTo(s*1.3,0); ctx.stroke(); }); }
  function feather(ctx,x,y,s,rot,a,c1,c2){ if(!(a>.003))return; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(0,-s*2); ctx.bezierCurveTo(s*.95,-s*1.3,s*.8,s*.9,0,s*1.7); ctx.bezierCurveTo(-s*.7,s*.7,-s*.85,-s*1.2,0,-s*2); ctx.fillStyle=c1; ctx.fill(); ctx.strokeStyle=c2; ctx.lineWidth=.8; ctx.beginPath(); ctx.moveTo(0,-s*1.8); ctx.quadraticCurveTo(s*.15,0,0,s*2.2); ctx.stroke(); }); }
  function balloon(ctx,x,y,s,cols,a,sway){ if(!(a>.003))return; withA(ctx,a,()=>{ ctx.strokeStyle='rgba(255,255,255,.65)'; ctx.lineWidth=.8; ctx.beginPath(); ctx.moveTo(x,y+s*1.25); ctx.bezierCurveTo(x+sway*4,y+s*1.9,x-sway*4,y+s*2.5,x+sway*2,y+s*3.2); ctx.stroke();
    const g=ctx.createRadialGradient(x-s*.4,y-s*.45,s*.08,x,y,s*1.2); g.addColorStop(0,'#FFFFFF'); g.addColorStop(.22,cols[0]); g.addColorStop(1,cols[1]); ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(x,y,s,s*1.18,0,0,TAU); ctx.fill();
    ctx.fillStyle=cols[1]; ctx.beginPath(); ctx.moveTo(x-1.6,y+s*1.32); ctx.lineTo(x+1.6,y+s*1.32); ctx.lineTo(x,y+s*1.1); ctx.closePath(); ctx.fill(); }); }
  function beachBall(ctx,x,y,r,rot,a){ if(!(a>.003))return; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); const cols=['#FF5C5C','#FFFFFF','#FFD23E','#FFFFFF','#2FC6D8','#FFFFFF']; for(let i=0;i<6;i++){ ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,r,i*TAU/6,(i+1)*TAU/6); ctx.closePath(); ctx.fillStyle=cols[i]; ctx.fill(); }
    ctx.fillStyle='#FFFFFF'; ctx.beginPath(); ctx.arc(0,0,r*.22,0,TAU); ctx.fill(); ctx.rotate(-rot); const g=ctx.createRadialGradient(-r*.35,-r*.4,0,0,0,r); g.addColorStop(0,'rgba(255,255,255,.45)'); g.addColorStop(.6,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,40,.3)'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,r,0,TAU); ctx.fill(); }); }
  function envelope(ctx,x,y,s,rot,a){ if(!(a>.003))return; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); const w=s*1.5,h=s; rr(ctx,-w/2,-h/2,w,h,1.2); ctx.fillStyle='#FFF6E0'; ctx.fill(); ctx.strokeStyle='#C8B48A'; ctx.lineWidth=.8; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-w/2,-h/2); ctx.lineTo(0,h*.12); ctx.lineTo(w/2,-h/2); ctx.stroke(); ctx.fillStyle='#E8334A'; ctx.beginPath(); ctx.arc(w*.28,h*.18,s*.16,0,TAU); ctx.fill(); }); }
  function bubble(ctx,x,y,r,a){ if(!(a>.003)||!(r>.3))return; withA(ctx,a,()=>{ ctx.fillStyle='rgba(160,235,255,.12)'; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill(); ctx.strokeStyle='rgba(205,248,255,.9)'; ctx.lineWidth=.9; ctx.stroke(); ctx.fillStyle='rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(x-r*.35,y-r*.35,r*.24,0,TAU); ctx.fill(); }); }
  /* a rose with its stem: bloom at (x,y), stem below it before rotation */
  function rose(ctx,x,y,s,rot,a){ if(!(a>.003))return; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.lineCap='round';
    ctx.strokeStyle='#3E9B4F'; ctx.lineWidth=s*.32; ctx.beginPath(); ctx.moveTo(0,s*.6); ctx.quadraticCurveTo(s*.3,s*1.8,0,s*3); ctx.stroke();
    ctx.fillStyle='#4DB35E'; ctx.beginPath(); ctx.moveTo(s*.1,s*1.6); ctx.quadraticCurveTo(s*1.1,s*1.15,s*1.25,s*1.9); ctx.quadraticCurveTo(s*.6,s*2.1,s*.1,s*1.6); ctx.fill();
    ctx.fillStyle='#2F7F3E'; ctx.beginPath(); ctx.moveTo(-s*.7,s*.45); ctx.lineTo(0,s*.95); ctx.lineTo(s*.7,s*.45); ctx.lineTo(0,s*.62); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#B80F2A'; ctx.beginPath(); ctx.moveTo(-s,-.1*s); ctx.quadraticCurveTo(-s*.95,s*.75,0,s*.75); ctx.quadraticCurveTo(s*.95,s*.75,s,-.1*s); ctx.quadraticCurveTo(s*.5,-s*.6,0,-s*.28); ctx.quadraticCurveTo(-s*.5,-s*.6,-s,-.1*s); ctx.fill();
    ctx.fillStyle='#E8334A'; ctx.beginPath(); ctx.ellipse(0,-s*.08,s*.62,s*.42,0,0,TAU); ctx.fill();
    ctx.strokeStyle='#8E0B22'; ctx.lineWidth=s*.15; ctx.beginPath(); ctx.arc(0,-s*.1,s*.3,Math.PI*.15,Math.PI*1.55); ctx.stroke();
    ctx.fillStyle='rgba(255,190,200,.65)'; ctx.beginPath(); ctx.ellipse(-s*.32,-s*.3,s*.22,s*.1,-.5,0,TAU); ctx.fill(); }); }
  function confetto(ctx,x,y,w,h,rot,flip,col,a){ if(!(a>.003))return; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.scale(1,Math.max(.15,Math.abs(flip))); ctx.fillStyle=col; ctx.fillRect(-w/2,-h/2,w,h); }); }
  function clod(ctx,x,y,r,rot,a){ if(!(a>.003))return; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.fillStyle='#6B4526'; ctx.beginPath(); ctx.moveTo(-r,-r*.2); ctx.lineTo(-r*.3,-r); ctx.lineTo(r*.8,-r*.6); ctx.lineTo(r,r*.4); ctx.lineTo(0,r); ctx.lineTo(-r*.8,r*.6); ctx.closePath(); ctx.fill(); ctx.fillStyle='#A27548'; ctx.beginPath(); ctx.arc(-r*.2,-r*.35,r*.35,0,TAU); ctx.fill(); }); }
  function flameTear(ctx,x,y,w,h,rot,a,cols,lighter){ if(!(a>.003)||!(h>.5))return; withA(ctx,a,()=>{ if(lighter)ctx.globalCompositeOperation='lighter'; ctx.translate(x,y); ctx.rotate(rot); const g=ctx.createLinearGradient(0,0,0,-h); g.addColorStop(0,cols[0]); g.addColorStop(.45,cols[1]); g.addColorStop(1,cols[2]); ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(0,-h); ctx.bezierCurveTo(w*.35,-h*.62,w*.62,-h*.2,w*.5,0); ctx.arc(0,0,w*.5,0,Math.PI); ctx.bezierCurveTo(-w*.62,-h*.2,-w*.35,-h*.62,0,-h); ctx.fill(); }); }
  /* a fading ribbon along a list of points (oldest first) */
  function ribbon(ctx,pts,w0,w1,col,a,lighter){ if(!(a>.003)||pts.length<2)return; withA(ctx,a,()=>{ if(lighter)ctx.globalCompositeOperation='lighter'; ctx.lineCap='round'; ctx.strokeStyle=col; const n=pts.length-1; for(let i=0;i<n;i++){ const u=(i+1)/n; ctx.globalAlpha=a*u; ctx.lineWidth=lerp(w0,w1,u); ctx.beginPath(); ctx.moveTo(pts[i][0],pts[i][1]); ctx.lineTo(pts[i+1][0],pts[i+1][1]); ctx.stroke(); } }); }
  function drawLifeRing(ctx,x,y,rot,a,s){ if(!(a>.003))return; s=s||1; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); ctx.scale(s,s); for(let i=0;i<8;i++){ ctx.beginPath(); ctx.arc(0,0,7.2,i/8*TAU,(i+1)/8*TAU); ctx.arc(0,0,3.4,(i+1)/8*TAU,i/8*TAU,true); ctx.closePath(); ctx.fillStyle=i%2?'#FFFFFF':'#FF4A3D'; ctx.fill(); } ctx.strokeStyle='rgba(60,20,10,.5)'; ctx.lineWidth=.8; ctx.beginPath(); ctx.arc(0,0,7.2,0,TAU); ctx.stroke(); }); }
  function drawPopcorn(ctx,x,y,s,rot,a){ if(!(a>.003))return; withA(ctx,a,()=>{ ctx.translate(x,y); ctx.rotate(rot); const pts=[[-1.6,.2],[1.5,-.6],[0,-1.8],[.4,1.4],[-.6,-.6]]; ctx.fillStyle='#F4CE6A'; ctx.beginPath(); ctx.arc(.3,.9,s*.8,0,TAU); ctx.fill(); ctx.fillStyle='#FFF7E2'; for(const [px,py] of pts){ ctx.beginPath(); ctx.arc(px*s*.55,py*s*.55,s*.62,0,TAU); ctx.fill(); } }); }

  /* shared motions */
  /* lift, drop, squash: the stomp several cards share */
  function stompTile(k,m,up,t1,t2,amt,f,d){ if(k<0)return; if(k<t1){ const u=k/t1; m.dy-=up*eo(u); m.sy*=1+.05*u; m.sx*=1-.03*u; } else if(k<t2){ const u=(k-t1)/(t2-t1); m.dy-=up*(1-u*u); m.sy*=1+.05*(1-u); } else { const s=dampc(k-t2,f||22,d||9); m.sy*=1-amt*s; m.sx*=1+amt*.75*s; } }
  /* a Huge card lands: it drops the last few pixels and squashes, and its own stage takes a small kick */
  function hugeTile(k,m,drop,amt){ if(k<0)return; if(k<.1){ const u=k/.1; m.dy-=drop*(1-u*u); } else { const s=dampc(k-.1,16,7); m.sy*=1-amt*s; m.sx*=1+amt*.7*s; } }
  const hugeShake=(amp)=>k=>k<.1||k>.45?0:amp*Math.exp(-(k-.1)*11)*Math.cos((k-.1)*55);
  function dustBank(ctx,A,k,t0,rgb,n,spread,life){ const q=k-t0; if(q<0||q>life)return; const u=q/life; for(const sd of [-1,1]) for(let j=0;j<n;j++){ const x=A.cx+sd*(A.s*.32+j*6+spread*eo(u)*(1+j*.25)), y=A.fy-2-j*1.6-u*3; puff(ctx,x,y,2.6+j*.7+4*eo(u),.62*(1-u)*(1-j*.12),rgb); } }
  /* the Amp cards: one soft gold pulse across their own half, and a glint on each allied Performer it reaches */
  /* the Amp: one round gold pulse from the card, kept whole inside its stage (it stops at the nearer stage wall), and a
     glint on each Performer it boosts, in order of distance, as if the pulse ran on across the half */
  function ampPulse(ctx,A,k,t0,t1,str){ const u=inv(t0,t1,k); if(u<=0||u>=1)return; const h=A.half, wall=Math.min(A.cx-h.x,h.x+h.w-A.cx), Rm=Math.max(wall,A.s*.85)+3, R=Rm*(1-(1-u)*(1-u)), a=str*(1-u);
    withA(ctx,a,()=>{ ctx.strokeStyle='#FFD46E'; ctx.lineWidth=6*(1-u)+1.4; ctx.beginPath(); ctx.arc(A.cx,A.cy,R,0,TAU); ctx.stroke(); ctx.globalCompositeOperation='lighter'; ctx.lineWidth=2; ctx.strokeStyle='#FFF2C4'; ctx.stroke(); });

    const dist=al=>Math.hypot(al.cx-A.cx,al.cy-A.cy), far=A.allies.reduce((m,al)=>Math.max(m,dist(al)),0)+12;
    for(const al of A.allies){ const ud=.15+.55*dist(al)/far, g=bell(inv(ud-.04,ud+.3,u)); if(g>0) sparkle(ctx,al.cx+al.s*.32,al.top+al.s*.18,6*g,.95,'#FFE9A8'); }
  }

  const SPAWN={};
  const CONF=['#FF5C8A','#FFD23E','#3FD0FF','#8CE85F','#B98CFF','#FF9A3D'];

  /* ---- Performers ---- */
  SPAWN.rocket_rabbit=A=>{ const R=rng(11), sp=Array.from({length:6},(_,i)=>({vx:(i%2?1:-1)*(30+R()*70),vy:-(20+R()*60),t:.02+i*.03,c:i%2?'#FFD46E':'#FF8A3D'}));
    const hop=k=>8*bell(inv(0,.34,k));
    return {dur:.75,
      tile(k,m){ m.dy-=hop(k); const q=k-.34; if(q>=0){ const s=dampc(q,26,10); m.sy*=1-.1*s; m.sx*=1+.07*s; } m.white=.45*(1-inv(0,.12,k)); },
      under(ctx,k){ if(k>.36)return; const h=hop(k), f=1-inv(.24,.36,k), fl=1+.15*Math.sin(k*70); ctx.save(); ctx.translate(A.cx+A.s*.16,A.fy-h+2); ctx.rotate(Math.PI);
        flameTear(ctx,0,0,7*fl,(10+h*1.6)*fl,0,f,['#FFF6C8','#FFB23A','rgba(255,90,40,0)'],true); ctx.restore(); glow(ctx,A.cx+A.s*.16,A.fy-h+4,14,'255,150,60',.35*f); },
      over(ctx,k){ for(const p of sp){ const q=k-p.t; if(q<0||q>.45)continue; const [x,y]=fly(A.cx+A.s*.16,A.fy-hop(p.t)+4,p.vx,p.vy,520,3,q), [vx,vy]=flyV(p.vx,p.vy,520,3,q); streak(ctx,x,y,vx,vy,5,1.6,p.c,1-inv(.25,.45,q)); }
        const q=k-.32; if(q>=0&&q<.43){ const u=q/.43; for(const sd of [-1,1]) puff(ctx,A.cx+sd*(A.s*.32+14*eo(u)),A.fy-3-u*3,3+5*eo(u),.7*(1-u),'226,218,250'); } } };
  };
  SPAWN.bruno_the_bear=A=>{ const R=rng(17), RS=Array.from({length:6},(_,i)=>({x:A.cx+(i/5-.5)*A.s*1.3+(R()-.5)*5,y0:A.top-12-R()*18,t:i*.045+R()*.05,land:A.park?A.fy-3-R()*4:A.fy+3+R()*3,sw:3+R()*4,ph:R()*TAU,r0:(R()-.5)*1.4,lie:(i%2?1:-1)*(1.25+R()*.3)})),
      PT=Array.from({length:6},()=>({x:A.cx+(R()-.5)*A.s*1.4,y0:A.top-6-R()*22,t:.06+R()*.3,ph:R()*TAU,sw:4+R()*4,spin:(R()-.5)*9}));
    return {dur:.95,
      tile(k,m){ const b=bell(inv(.32,.72,k)); m.sy*=1-.05*b; m.dy+=1.2*b; },
      over(ctx,k){ for(const r of RS){ const q=k-r.t; if(q<0)continue; const f=inv(0,.42,q), y=lerp(r.y0,r.land,f*f), hit=inv(.42,.5,q), x=r.x+Math.sin(q*7+r.ph)*r.sw*(1-f);
          rose(ctx,x,y-2.2*bell(inv(.42,.56,q)),3.7,lerp(r.r0+Math.sin(q*5+r.ph)*.3,r.lie,hit),inv(0,.06,q)*(1-inv(.68,.88,k))); }
        for(const p of PT){ const q=k-p.t; if(q<0)continue; const y=p.y0+46*q, x=p.x+Math.sin(q*8+p.ph)*p.sw; confetto(ctx,x,y,2.4,3.4,p.spin*q+p.ph,Math.sin(q*11+p.ph),'#E8334A',inv(0,.08,q)*(1-inv(.5,.66,q))); } } };
  };
  SPAWN.beach_ball_crew=A=>{ const B=[[-70,-150,-.25],[10,-200,0],[78,-140,.25]];
    return {dur:.8,
      tile(k,m){ if(k<.5) m.dy-=6*Math.abs(Math.sin(k*Math.PI/.25))*Math.exp(-k*5); },
      over(ctx,k){ B.forEach(([vx,vy,ox],i)=>{ const q=k-i*.04; if(q<0)return; const x0=A.cx+ox*A.s, y0=A.cy-A.s*.1; const [x,y,hits]=bounceAt(x0,y0,vx,vy,900,A.fy-5,.45,q); beachBall(ctx,x,y,5,q*vx*.12,1-inv(.55,.75,q)); if(hits>0){ const [,,h1]=bounceAt(x0,y0,vx,vy,900,A.fy-5,.45,q-.08); if(h1===0) sparkle(ctx,x,A.fy-1,5,.9,'#FFF6D0'); } }); } };
  };
  SPAWN.piano_llama=A=>{ const C=['#FF8FB8','#8FF0D6','#FFD46E','#C9A6FF','#FFB0D0'], N=[[-.3,.13,0],[.12,.15,1],[.36,.18,0],[-.1,.22,1],[.26,.27,0]];
    return {dur:.9,
      tile(k,m){ m.white=.35*(1-inv(0,.12,k)); m.dy-=2*bell(inv(0,.2,k)); },
      over(ctx,k){ N.forEach(([ox,t0,beam],i)=>{ const q=k-t0; if(q<0||q>.56)return; const u=q/.56; const x=A.cx+ox*A.s+Math.sin(q*9+i*1.7)*4, y=A.top+A.s*.25-36*eo(u); note(ctx,x,y,.95*eback(inv(0,.16,q)),Math.sin(q*6+i)*.25,C[i],1-inv(.6,1,u),beam); });
        for(const [t0,r] of [[.13,0],[.25,1]]){ const u=inv(t0,t0+.42,k); if(u>0&&u<1) soundArc(ctx,A.cx+A.s*.42,A.cy-2,6+12*eo(u),-.15,.75,1.6,'#FFE9A8',.85*(1-u)); } } };
  };
  SPAWN.sir_slothington=A=>{ const R=rng(5), L=Array.from({length:4},(_,i)=>({x:(R()-.5)*A.s*1.5,y:-8-R()*16,ph:R()*TAU,c:['#7BC86C','#A3D977','#5FAF5A','#C9E28A'][i],t:.06+i*.07}));
    return {dur:1.0, shake:hugeShake(1.6),
      tile(k,m){ hugeTile(k,m,4,.08); },
      over(ctx,k){ dustBank(ctx,A,k,.1,'206,196,178',3,14,.85);
        for(const l of L){ const q=k-l.t; if(q<0)continue; const u=inv(0,.9,q); leaf(ctx,A.cx+l.x+Math.sin(q*3.4+l.ph)*7,A.top+l.y+26*u,3.6,Math.sin(q*3.4+l.ph)*.7+.4,l.c,inv(0,.15,q)*(1-inv(.7,.9,q))); } } };
  };
  SPAWN.balloon_vendor=A=>{ const C=[['#FF8A9A','#E8334A'],['#FFE680','#E8A31C'],['#A6F08F','#2FA84A'],['#9FD6FF','#2F6FE0']], X=[-16,-5,7,18];
    return {dur:.9,
      tile(k,m){ m.white=.3*(1-inv(0,.12,k)); m.dy-=2.5*bell(inv(0,.22,k)); },
      over(ctx,k){ ampPulse(ctx,A,k,.12,.72,.4);
        C.forEach((c,i)=>{ const q=k-i*.05; if(q<0)return; const u=inv(0,.85,q); const x=A.cx+A.s*.2+X[i]*eo(u)+Math.sin(q*5+i)*2.5, y=A.top+A.s*.12-(50+i*6)*eo(u); balloon(ctx,x,y,4.4*eback(inv(0,.14,q)),c,1-inv(.65,.95,u),Math.sin(q*6+i)); }); } };
  };
  /* two squeezes, one on each squeak of its sound (measured at 0 and 0.215 s) */
  SPAWN.squeaky_mouse=A=>{ const SQ=[0,.215];
    return {dur:.62,
    tile(k,m){ for(const t0 of SQ){ const s1=bell(inv(t0,t0+.11,k)); m.sx*=1+.15*s1; m.sy*=1-.13*s1; } const q=k-.325; if(q>=0){ const d=dampc(q,30,10); m.sy*=1+.08*d; m.sx*=1-.05*d; } },
    over(ctx,k){ for(const t0 of SQ){ const u=inv(t0+.03,t0+.22,k), a=1-inv(t0+.14,t0+.3,k); if(u<=0||a<=0)continue;
        for(const sd of [-1,1]) for(const ang of [-.95,-.45]){ const aa=sd<0?Math.PI-ang:ang; const ox=A.cx+sd*A.s*.42, oy=A.top+A.s*.16, r0=4, r1=4+8*eo(u); line(ctx,ox+Math.cos(aa)*r0,oy+Math.sin(aa)*r0,ox+Math.cos(aa)*r1,oy+Math.sin(aa)*r1,2,'#FFD1E0',a); } }
      [[-.15,.05,'#FF9DB8'],[.2,.26,'#FFE07A'],[.02,.32,'#FFFFFF']].forEach(([ox,t0,c])=>sparkle(ctx,A.cx+ox*A.s,A.top-4-8*eo(inv(t0,t0+.25,k)),4*bell(inv(t0,t0+.25,k)),1,c)); } }; };
  SPAWN.pretzel_pigeons=A=>{ const R=rng(21), F=Array.from({length:6},(_,i)=>({sd:i%2?1:-1,vx:(i%2?1:-1)*(45+R()*55),vy:-(70+R()*60),ph:R()*TAU,r0:R()*TAU,t:i*.025}));
    return {dur:.8,
      tile(k,m){ if(k<.4) m.dy-=3*Math.abs(Math.sin(k*Math.PI/.133)); },
      over(ctx,k){ for(const f of F){ const q=k-f.t; if(q<0)continue; const [x,y]=fly(A.cx+f.sd*A.s*.4,A.cy-A.s*.08,f.vx,f.vy,90,6,q); const fl=inv(.08,.35,q); feather(ctx,x+Math.sin(q*10+f.ph)*4*fl,y,3.1,f.r0+Math.sin(q*10+f.ph)*.7*fl,.95*(1-inv(.55,.75,q)),'#EEE9F7','#8E86A8'); }
        [[-.2,0],[.15,.08],[.3,.15]].forEach(([ox,t0])=>sparkle(ctx,A.cx+ox*A.s,A.top+A.s*.2,3*bell(inv(t0,t0+.22,k)),1,'#FFFFFF')); } };
  };
  SPAWN.ferret_duo=A=>{ const rx=A.s*.66, ry=A.s*.46, cy=A.cy+A.s*.04;
    const pos=(th)=>[A.cx+Math.cos(th)*rx,cy+Math.sin(th)*ry];
    const paths=[{th0:Math.PI,dir:1,c:'#F6E6C8'},{th0:0,dir:-1,c:'#E0A06A'}];
    /* the streaks meet in their puff on the last chitter of its sound (measured at 0.395 s) */
    const seg=(ctx,k,back)=>{ const u=inv(0,.4,k); if(u<=0||k>.56)return; const a=1-inv(.4,.56,k);
      for(const p of paths){ const head=p.th0+p.dir*TAU*eio(u); const pts=[]; for(let j=0;j<=10;j++){ const th=head-p.dir*(j/10)*1.6*Math.min(1,u*3); pts.unshift(pos(th)); }
        const vis=pts.filter((_,j)=>{ const th=head-p.dir*((10-j)/10)*1.6*Math.min(1,u*3); return back?Math.sin(th)<0:Math.sin(th)>=0; });
        if(vis.length>1) ribbon(ctx,vis,.6,3.2,p.c,a*(back?.6:1)); if(!back&&Math.sin(head)>=0){ const [hx,hy]=pos(head); glow(ctx,hx,hy,5,'255,240,210',.7*a); } } };
    return {dur:.66,
      tile(k,m){ m.rot+=.06*damp(k,30,6); },
      under(ctx,k){ seg(ctx,k,true); },
      over(ctx,k){ seg(ctx,k,false); const q=k-.395; if(q>=0&&q<.25) for(const sd of [-1,1]) puff(ctx,A.cx+sd*rx,cy-2-q*10,2+4*eo(q/.25),.6*(1-q/.25),'250,236,214'); } };
  };
  SPAWN.confetti_kid=A=>{ const R=rng(31), mx=A.cx+A.s*.16, my=A.top+A.s*.14;
    const P=Array.from({length:15},(_,i)=>{ const a=-Math.PI/2+(i/14-.5)*2.1+(R()-.5)*.2, v=150+R()*120; return {vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:CONF[i%6],w:3+R()*1.6,h:4.6+R()*2.2,spin:(R()-.5)*14,ph:R()*TAU,sw:2.5+R()*3,round:i%5===4}; });
    const S=[-1,1].map(sd=>({a:-Math.PI/2+sd*.55,v:175,c:CONF[sd<0?0:2]}));
    return {dur:.95,
      tile(k,m){ m.dy-=2.5*bell(inv(0,.16,k)); m.white=.3*(1-inv(0,.1,k)); },
      over(ctx,k){ withA(ctx,1-inv(0,.14,k),()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,mx,my,14,'255,240,190',.9); }); sparkle(ctx,mx,my,6*bell(inv(0,.16,k)),1,'#FFFFFF');
        const a=1-inv(.7,.95,k);
        for(const p of P){ const [x,y]=fly(mx,my,p.vx,p.vy,170,5.5,k), sway=Math.sin(k*9+p.ph)*p.sw*inv(.15,.4,k), fl=Math.sin(k*13+p.ph);
          if(p.round){ withA(ctx,a,()=>{ ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(x+sway,y,2,0,TAU); ctx.fill(); }); } else confetto(ctx,x+sway,y,p.w,p.h,p.spin*k+p.ph,fl,p.c,a); }
        for(const s of S){ const pts=[]; for(let j=0;j<9;j++){ const q=Math.max(0,k-j*.02); const [x,y]=fly(mx,my,Math.cos(s.a)*s.v,Math.sin(s.a)*s.v,150,5,q); pts.unshift([x+Math.sin(q*18+j)*2.4,y]); } ribbon(ctx,pts,.8,2.4,s.c,a); } } };
  };
  /* drawn mirrored (owner, 2026-10-25): he arrives from the right, his speed lines trail on that side */
  SPAWN.mailman_sprint=A=>{ const E=[[-30,-120,-1.2],[15,-150,.8],[45,-110,1.6]];
    return {dur:.8,
      tile(k,m){ m.dx-=5*damp(k,18,7); m.rot-=.07*damp(k,18,7); },
      over(ctx,k){ ctx.save(); ctx.translate(2*A.cx,0); ctx.scale(-1,1); const a=1-inv(.1,.3,k); [-.25,0,.25].forEach((oy,i)=>{ const L=16*bell(inv(0,.3,k)); line(ctx,A.cx-A.s*.55-3-i*2,A.cy+oy*A.s,A.cx-A.s*.55-3-i*2-L,A.cy+oy*A.s,1.6,'#DDEBFF',a); });
        const u=inv(.05,.6,k); if(u>0&&u<1) for(let j=0;j<3;j++) puff(ctx,A.cx-A.s*.3-10*eo(u)-j*5,A.fy-2-j*1.5,2.4+3*eo(u),.6*(1-u),'214,206,232');
        E.forEach(([vx,vy,spin],i)=>{ const q=k-.08-i*.05; if(q<0)return; const [x,y]=fly(A.cx+A.s*.22,A.cy+A.s*.08,vx,vy,380,1.5,q); envelope(ctx,x,y,4.6,spin*q+.2,1-inv(.48,.66,q)); }); ctx.restore(); } };
  };
  SPAWN.drumline_ducks=A=>{ const BT=[[.025,-.36],[.1,-.12],[.18,.12],[.265,.36]];
    return {dur:.8,
      tile(k,m){ let s=0; for(const [t] of BT) s+=bell(inv(t,t+.08,k)); m.dy-=1.2*s; s+=1.6*bell(inv(.46,.56,k)); m.sy*=1-.025*s; },
      over(ctx,k){ BT.forEach(([t,ox],i)=>{ const u=inv(t,t+.2,k); if(u<=0||u>=1)return; const x=A.cx+ox*A.s, y=A.top-3;
          soundArc(ctx,x,y+4,3+8*eo(u),-Math.PI/2,1.05,1.7,'#FFE9A8',.9*(1-u));
          const p=inv(0,.35,u); withA(ctx,1-inv(.35,.8,u),()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,x,y,9,'255,190,90',.55); starPath(ctx,x,y,5.5*eback(p),2.3*eback(p),5,i*.5); ctx.fillStyle=i%2?'#FFFFFF':'#FFE2A8'; ctx.fill(); }); });
        const u=inv(.46,.72,k); if(u>0&&u<1){ for(const sd of [-1,1]) soundArc(ctx,A.cx+sd*A.s*.4,A.cy-A.s*.05,8+12*eo(u),sd<0?Math.PI:0,.62,2,'#FFE9A8',.85*(1-u));
          sparkle(ctx,A.cx,A.top-6,8*bell(inv(0,.5,u)),1,'#FFFFFF'); } } };
  };
  SPAWN.cannonball_coyote=A=>{ const R=rng(41), mx=A.cx+A.s*.44, my=A.cy+A.s*.2, fx=A.cx-A.s*.2, fyy=A.cy+A.s*.08;
    const P=Array.from({length:5},(_,i)=>({vx:70+R()*60,vy:-(15+R()*45),t:i*.025}));
    return {dur:.85,
      tile(k,m){ m.dx-=3*damp(k,20,8); },
      over(ctx,k){ withA(ctx,1-inv(0,.1,k),()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,mx,my,11,'255,236,170',1); });
        for(const p of P){ const q=k-p.t; if(q<0||q>.8)continue; const [x,y]=fly(mx,my,p.vx,p.vy,-30,5,q); puff(ctx,x,y,3+6*eo(q/.8),.75*(1-inv(.2,.8,q)),'228,222,238'); }
        const u=inv(.02,.5,k); if(u>0&&u<1){ withA(ctx,.65*(1-u),()=>{ ctx.strokeStyle='#F0ECFA'; ctx.lineWidth=2.2; ctx.beginPath(); ctx.ellipse(mx+14*eo(u),my-3*u,3+7*eo(u),2+5*eo(u),0,0,TAU); ctx.stroke(); }); }
        if(k<.8){ const Rf=rng(Math.floor(k*30)+7); for(let j=0;j<3;j++){ const a=-Math.PI/2+(Rf()-.5)*2.4; streak(ctx,fx+Math.cos(a)*3,fyy+Math.sin(a)*3,Math.cos(a),Math.sin(a),3+Rf()*2,1.2,'#FFD46E',.9*(1-inv(.6,.8,k))); } } } };
  };
  SPAWN.strongman_otter=A=>{ const R=rng(51), D=Array.from({length:8},(_,i)=>{ const a=-Math.PI+.25+i*(Math.PI-.5)/7+(R()-.5)*.2, v=90+R()*70; return {a,vx:Math.cos(a)*v*.8,vy:Math.sin(a)*v}; });
    return {dur:.85,
      tile(k,m){ stompTile(k,m,4,.1,.15,.1); },
      over(ctx,k){ const q=k-.15; if(q<0)return;
        for(const sd of [-1,1]){ const u=inv(0,.24,q); if(u<1){ const x=A.cx+sd*A.s*.42, y=A.top+A.s*.16; withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,x,y,10*bell(u),'255,250,220',.8); }); sparkle(ctx,x,y,7*bell(u),1,'#FFFFFF'); } }
        for(const d of D){ const [x,y]=fly(A.cx+Math.cos(d.a)*A.s*.35,A.fy-3,d.vx,d.vy,700,2,q), [vx,vy]=flyV(d.vx,d.vy,700,2,q); drop(ctx,x,y,vx,vy,1.6,'#8FEAFF',1-inv(.4,.62,q)); } } };
  };
  SPAWN.drumroll_dog=A=>{ const R=rng(61);
    return {dur:.95,
      tile(k,m){ if(k<.645) m.dx+=Math.sin(k*190)*1.2*inv(0,.4,k); else { const d=dampc(k-.645,26,10); m.sy*=1-.06*d; } },
      over(ctx,k){ [.01,.19,.37].forEach((t0,st)=>{ const u=inv(t0,t0+.08,k), a=1-inv(t0+.1,t0+.32,k); if(u<=0||a<=0)return; for(const sd of [-1,1]) soundArc(ctx,A.cx,A.cy,(A.s*.5+3+st*4)*lerp(.85,1,eo(u)),sd<0?Math.PI:0,.45+st*.14,1.4+st*.7,'#FFE9A8',a); });
        const q=k-.645; if(q>=0&&q<.3){ const u=q/.3; withA(ctx,1-inv(0,.2,q),()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,A.cx,A.top+2,16,'255,226,150',.8); });
          for(let j=0;j<6;j++){ const a=-Math.PI/2+(j-2.5)*.42, d=6+16*eo(u); sparkle(ctx,A.cx+Math.cos(a)*d,A.top+2+Math.sin(a)*d,4.2*(1-u)+.6,1-inv(.6,1,u),j%2?'#FFFFFF':'#FFD46E'); } } } };
  };
  SPAWN.hype_hamster=A=>{ const R=rng(71), r=A.s*.64, phi=k=>-Math.PI/2+13*k+24*k*k, SP=Array.from({length:8},(_,i)=>({t:.08+i*.075,j:i%3}));
    const pos=th=>[A.cx+Math.cos(th)*r,A.cy+Math.sin(th)*r*.78];
    const arcs=(ctx,k,back)=>{ if(k>.74)return; const a=inv(0,.1,k)*(1-inv(.62,.74,k)), w=1.4+2.4*inv(0,.6,k);
      for(let j=0;j<3;j++){ const h=phi(k)+j*TAU/3, pts=[]; for(let i=0;i<=8;i++){ const th=h-(1-i/8)*1.1; if((Math.sin(th)<0)===back) pts.push(pos(th)); } if(pts.length>1) ribbon(ctx,pts,.4,w,'#FFE07A',a*(back?.55:1),true); } };
    return {dur:.95,
      tile(k,m){ m.dy-=1.5*Math.abs(Math.sin(k*(18+k*30)))*(1-inv(.6,.75,k)); },
      under(ctx,k){ arcs(ctx,k,true); },
      over(ctx,k){ arcs(ctx,k,false);
        for(const p of SP){ const q=k-p.t; if(q<0||q>.28)continue; const th=phi(p.t)+p.j*TAU/3, [x0,y0]=pos(th), sp=13+48*p.t, vx=-Math.sin(th)*sp*8, vy=Math.cos(th)*sp*8*.78; const [x,y]=fly(x0,y0,vx,vy,300,5,q), [vx2,vy2]=flyV(vx,vy,300,5,q); streak(ctx,x,y,vx2,vy2,4,1.5,'#FFB23A',1-q/.28); }
        const u=inv(.72,.95,k); if(u>0&&u<1) sparkle(ctx,A.cx+A.s*.42,A.top-2,8*bell(u),1,'#FFFFFF'); } };
  };
  SPAWN.firefly_swarm=A=>{ const R=rng(81), F=Array.from({length:5},(_,i)=>{ const a0=R()*TAU, a1=-Math.PI/2+(i-2)*.62; return {sx:Math.cos(a0)*A.s*.95,sy:Math.sin(a0)*A.s*.8,ex:Math.cos(a1)*A.s*.56,ey:Math.sin(a1)*A.s*.5-2,cx:(R()-.5)*A.s,cy:-A.s*.6-R()*10,t:i*.035,ph:R()*TAU}; });
    const at=(f,u)=>{ const v=1-u; return [A.cx+v*v*f.sx+2*v*u*f.cx+u*u*f.ex,A.cy+v*v*f.sy+2*v*u*f.cy+u*u*f.ey]; };
    return {dur:.95,
      over(ctx,k){ for(const f of F){ const q=k-f.t; if(q<0)continue; const u=eio(inv(0,.16,q)), on=inv(.1,.18,q), out=inv(.5,.75,q); let [x,y]=at(f,u); x=lerp(x,A.cx,eo(out)*.6); y=lerp(y,A.cy,eo(out)*.6);
          if(u<1){ const tr=[]; for(let j=4;j>=0;j--) tr.push(at(f,eio(inv(0,.16,q-j*.012)))); ribbon(ctx,tr,.3,1.3,'#E8FF9A',.5); }
          const lit=(.3+.7*eback(on))*(.82+.18*Math.sin(q*24+f.ph))*(1-out); ember(ctx,x,y,1.4+1.2*on,'200,255,110',lit); } } };
  };
  /* An effect's art(k) is its picture's strength, 1 whole: the board and the card dialog draw it as a darkening. A body
     spawns whole since 2026-11-09 (the marching ants, not its picture at half), so no curve starts below 1: a Sneak
     slips from whole into the shadows, and the Ghost Conductor no longer fades in from a half it no longer has. */
  SPAWN.shadow_raccoon=A=>{ const R=rng(91), W=Array.from({length:6},(_,i)=>({th:i*TAU/6+R()*.6,sp:(R()<.5?-1:1)*(2.2+R()),t:i*.03,rise:20+R()*16}));
    return {dur:.95, art:k=>lerp(1,.34,eo(inv(.3,.62,k))),
      tile(k,m){ m.dy-=1.5*bell(inv(0,.2,k)); },
      under(ctx,k){ for(const w of W){ const q=k-w.t; if(q<0||q>.8)continue; const u=q/.8; const th=w.th+w.sp*q, rr=A.s*.22+12*eo(u); puff(ctx,A.cx+Math.cos(th)*rr,A.fy-4-w.rise*eo(u)+Math.sin(th)*4,4+5*eo(u),.85*bell(u),'78,56,120'); } },
      over(ctx,k){ const q=k-.24; for(const w of W.slice(0,3)){ const qq=k-w.t-.05; if(qq<0||qq>.75)continue; const u=qq/.75, th=w.th+.8+w.sp*qq; puff(ctx,A.cx+Math.cos(th)*(A.s*.3+10*u),A.cy+A.s*.1-18*eo(u),3+4*u,.55*bell(u),'60,44,96'); }
        if(q>=0&&q<.4){ const blink=1-bell(inv(.18,.26,q))*.9, a=bell(q/.4); for(const sd of [-1,1]){ const x=A.cx+sd*4.2, y=A.cy-2; withA(ctx,a,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,x,y,7,'255,215,90',.7); ctx.fillStyle='#FFF2A0'; ctx.beginPath(); ctx.ellipse(x,y,2.2,1.6*blink+.2,sd*.18,0,TAU); ctx.fill(); }); } } } };
  };
  SPAWN.slippery_seal=A=>{ const R=rng(101), path=u=>[A.cx-A.s*.75+A.s*1.5*u,A.fy-3-Math.sin(u*Math.PI*1.4)*A.s*.24+u*2], D=Array.from({length:7},(_,i)=>{ const a=-Math.PI/2+(i-3)*.32+(R()-.5)*.2, v=85+R()*55; return {vx:Math.cos(a)*v+30,vy:Math.sin(a)*v}; });
    const B=[[-.3,.2],[.05,.27],[.3,.37]];
    return {dur:.85,
      tile(k,m){ m.dx+=4*damp(k,16,6); m.rot-=.05*damp(k,16,6); },
      under(ctx,k){ const hd=eo(inv(0,.13,k)), tl=eo(inv(.05,.35,k)); if(hd<=tl)return; const pts=[]; for(let j=0;j<=14;j++) pts.push(path(lerp(tl,hd,j/14)));
        ribbon(ctx,pts,1.5,6,'#3FD6D6',.85*(1-inv(.25,.45,k))); ribbon(ctx,pts,.6,2.2,'#D8FFFF',.9*(1-inv(.25,.45,k))); },
      over(ctx,k){ const q=k-.13; if(q>=0){ const [x0,y0]=path(1); for(const d of D){ const [x,y]=fly(x0,y0,d.vx,d.vy,650,2,q), [vx,vy]=flyV(d.vx,d.vy,650,2,q); drop(ctx,x,y,vx,vy,1.5,'#9FF4FF',1-inv(.36,.55,q)); } }
        for(const [ox,t0] of B){ const qq=k-t0; if(qq<0||qq>.45)continue; bubble(ctx,A.cx+ox*A.s+Math.sin(qq*12)*1.5,A.fy-6-28*eo(qq/.45),2+qq*2.5,1-inv(.3,.45,qq)); } } };
  };
  SPAWN.lifeguard_capybara=A=>{ const tgt=A.enc, from=[A.cx-A.s*.2,A.cy+A.s*.12], to=tgt?[tgt.cx,tgt.cy-tgt.s*.05]:[A.cx-A.s*.2,A.cy+A.s*.12];
    return {dur:1.0,
      tile(k,m){ m.white=.3*(1-inv(0,.12,k)); },
      over(ctx,k){ for(const t0 of [.03,.2]){ const u=inv(t0,t0+.18,k); if(u<=0||u>=1)continue; for(const ang of [-1.25,-.8,-.35]){ const ox=A.cx+A.s*.14, oy=A.top+A.s*.32, r0=A.s*.32, r1=r0+6*eo(u); line(ctx,ox+Math.cos(ang)*r0,oy+Math.sin(ang)*r0,ox+Math.cos(ang)*r1,oy+Math.sin(ang)*r1,1.8,'#FFFFFF',bell(u)); } }
        const u=inv(.2,.52,k); if(u<=0)return; const land=k-.52, b=land>0?-4*damp(land,20,8):0, [x,y]=tgt?lob(from,to,eio(u),26):lob(from,[from[0],from[1]],u,30);
        drawLifeRing(ctx,x,y+b,u*7,1-inv(.82,1,k),1.05);
        if(tgt&&land>=0&&land<.28){ const R=rng(7); for(let j=0;j<4;j++){ const a=-Math.PI/2+(j-1.5)*.6, v=70+R()*30; const [px,py]=fly(to[0],to[1]+4,Math.cos(a)*v,Math.sin(a)*v,600,2,land), [vx,vy]=flyV(Math.cos(a)*v,Math.sin(a)*v,600,2,land); drop(ctx,px,py,vx,vy,1.3,'#9FF4FF',1-land/.28); } } } };
  };
  SPAWN.peacock_prince=A=>{ const n=9, px=A.cx, py=A.cy+A.s*.12, L=A.s*.98;
    const fan=(ctx,k)=>{ const open=k<.7?1:1-eio(inv(.7,.95,k)); if(open<=0)return;
      for(let i=0;i<n;i++){ const q=eback(inv(.0+.022*i,.22+.022*i,k))*open, tgt=-Math.PI*.94+i*(Math.PI*.88)/(n-1), ang=lerp(-Math.PI/2,tgt,q), len=L*lerp(.45,1,clamp(q,0,1.2)), a=clamp(q*1.6,0,1)*(k<.7?1:open);
        if(a<=.01)continue; withA(ctx,a,()=>{ ctx.translate(px,py); ctx.rotate(ang+Math.PI/2); const g=ctx.createLinearGradient(0,0,0,-len); g.addColorStop(0,'#1E7A55'); g.addColorStop(.5,'#2FB37A'); g.addColorStop(1,'#26B8D0'); ctx.fillStyle=g;
          ctx.beginPath(); ctx.moveTo(0,0); ctx.bezierCurveTo(len*.2,-len*.35,len*.2,-len*.85,0,-len); ctx.bezierCurveTo(-len*.2,-len*.85,-len*.2,-len*.35,0,0); ctx.fill();
          ctx.strokeStyle='rgba(220,255,230,.35)'; ctx.lineWidth=.7; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-len*.95); ctx.stroke();
          const ey=-len*.8; ctx.fillStyle='#F5C542'; ctx.beginPath(); ctx.ellipse(0,ey,len*.11,len*.13,0,0,TAU); ctx.fill(); ctx.fillStyle='#1E5BD8'; ctx.beginPath(); ctx.ellipse(0,ey+len*.01,len*.07,len*.085,0,0,TAU); ctx.fill(); ctx.fillStyle='#0B1E5A'; ctx.beginPath(); ctx.ellipse(0,ey+len*.015,len*.035,len*.045,0,0,TAU); ctx.fill();
          const sh=.5+.5*Math.sin(k*12-i*.7); ctx.globalCompositeOperation='lighter'; ctx.fillStyle='rgba(180,255,220,'+(.18*sh)+')'; ctx.beginPath(); ctx.ellipse(0,-len*.55,len*.08,len*.3,0,0,TAU); ctx.fill(); }); } };
    return {dur:1.0,
      tile(k,m){ m.dy-=2*bell(inv(0,.25,k)); m.white=.25*(1-inv(0,.12,k)); },
      under(ctx,k){ fan(ctx,k); },
      over(ctx,k){ [[2,.3],[4,.38],[6,.46]].forEach(([i,t0])=>{ const tgt=-Math.PI*.94+i*(Math.PI*.88)/(n-1); sparkle(ctx,px+Math.cos(tgt)*L,py+Math.sin(tgt)*L,4.5*bell(inv(t0,t0+.25,k)),1,'#FFF2B0'); }); } };
  };
  SPAWN.bulldozer_beetle=A=>{ const R=rng(111), C=Array.from({length:8},(_,i)=>({vx:-(40+R()*80),vy:-(90+R()*80),r:1.6+R()*1.1,spin:(R()-.5)*14,t:.2+i*.015}));
    return {dur:.9,
      tile(k,m){ if(k<.22) m.dx+=Math.sin(k*160)*1.3; else m.dx+=5*damp(k-.22,14,7); },
      over(ctx,k){ for(const c of C){ const q=k-c.t; if(q<0)continue; const [x,y]=fly(A.cx-A.s*.32,A.fy-3,c.vx,c.vy,650,1.5,q); clod(ctx,x,y,c.r,c.spin*q,1-inv(.4,.6,q)); }
        [[-.12,.04],[.18,.12]].forEach(([ox,t0])=>{ const q=k-t0; if(q<0||q>.7)return; const u=q/.7; puff(ctx,A.cx+ox*A.s+4*u,A.top+3-22*eo(u),3+5*eo(u),.6*(1-u),'238,236,246'); });
        const q=k-.22; if(q>=0&&q<.4){ const u=q/.4; for(const sd of [-1,1]) puff(ctx,A.cx+sd*(A.s*.3+6*eo(u)),A.fy-2,2.5+3*eo(u),.55*(1-u),'190,160,120'); } } };
  };
  SPAWN.snow_cone_yeti=A=>{ const R=rng(121), cols=['#FF4D6D','#FF9A3D','#FFE14D','#3FA9F5','#B06BFF'], D=Array.from({length:10},(_,i)=>{ const a=-Math.PI*.85+i*(Math.PI*.7)/9+(R()-.5)*.15, v=110+R()*80; return {vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:cols[i%5],t:.04+R()*.06}; });
    return {dur:1.0, shake:hugeShake(1.6),
      tile(k,m){ hugeTile(k,m,4,.09); },
      over(ctx,k){ dustBank(ctx,A,k,.1,'232,226,250',2,12,.7);
        for(const d of D){ const q=k-d.t; if(q<0)continue; const [x,y]=fly(A.cx+A.s*.28,A.top+A.s*.16,d.vx,d.vy,600,2,q), [vx,vy]=flyV(d.vx,d.vy,600,2,q); drop(ctx,x,y,vx,vy,1.8,d.c,1-inv(.55,.8,q)); }
        [[-.3,.08],[-.05,.14],[.2,.06],[.4,.18]].forEach(([ox,t0])=>{ const q=k-t0; if(q<0||q>.5)return; withA(ctx,1-q/.5,()=>{ ctx.fillStyle='#FFFFFF'; ctx.beginPath(); ctx.arc(A.cx+ox*A.s,A.top+A.s*.1-30*eo(q/.5)+60*q*q,1.2,0,TAU); ctx.fill(); }); }); } };
  };
  SPAWN.disco_panda=A=>{ const C=['#C77DFF','#5FE6FF','#FF7AC8','#FFE07A'], bx=A.cx, by0=A.top-16;
    const ballY=k=>k<.9?lerp(by0-30,by0,eback(inv(0,.22,k))):lerp(by0,by0-36,eio(inv(.9,1.1,k)));
    return {dur:1.1,
      tile(k,m){ m.rot+=.06*Math.sin(k*14)*bell(inv(0,.8,k)); m.white=.3*(1-inv(0,.1,k)); },
      under(ctx,k){ const a=bell(inv(.1,1.0,k)); if(a<=0)return; const by=ballY(k), h=A.half; ctx.save(); ctx.globalCompositeOperation='lighter';
        for(let i=0;i<8;i++){ const ang=i*TAU/8+k*2.4, x=bx+Math.cos(ang)*h.w*.42, y=A.cy+Math.sin(ang)*Math.min(h.h*.34,90); glow(ctx,x,y,9,['199,125,255','95,230,255','255,122,200','255,224,122'][i%4],.55*a); ctx.fillStyle='rgba(255,255,255,'+(.5*a)+')'; ctx.beginPath(); ctx.arc(x,y,1.3,0,TAU); ctx.fill(); }
        ctx.restore(); },
      over(ctx,k){ ampPulse(ctx,A,k,.18,.78,.5); if(k>1.1)return; const by=ballY(k), r=8.5;
        withA(ctx,1-inv(.95,1.1,k),()=>{ ctx.strokeStyle='rgba(230,230,255,.7)'; ctx.lineWidth=.8; ctx.beginPath(); ctx.moveTo(bx,A.half.y); ctx.lineTo(bx,by-r); ctx.stroke();
          const g=ctx.createRadialGradient(bx-r*.35,by-r*.4,1,bx,by,r); g.addColorStop(0,'#FFFFFF'); g.addColorStop(.5,'#B8B4D8'); g.addColorStop(1,'#4A4670'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(bx,by,r,0,TAU); ctx.fill();
          ctx.save(); ctx.beginPath(); ctx.arc(bx,by,r,0,TAU); ctx.clip(); const sp=k*9;
          for(let row=-3;row<=3;row++) for(let col=-4;col<=4;col++){ const x=bx+(col+((sp%1)))*2.4-1, y=by+row*2.4-1; const v=(Math.sin((col+Math.floor(sp))*1.7+row*2.3)+1)/2; if(v>.72){ ctx.fillStyle=C[(col+row+40)%4]; ctx.globalAlpha=.85; ctx.fillRect(x,y,1.9,1.9); } }
          ctx.restore(); ctx.globalAlpha=1; sparkle(ctx,bx-3,by-4,2.6+1.6*Math.sin(k*20),1,'#FFFFFF'); }); } };
  };
  SPAWN.phoenix_chick=A=>{ const R=rng(131), SH=Array.from({length:6},(_,i)=>{ const a=-Math.PI+.35+i*(Math.PI-.7)/5+(R()-.5)*.25; return {a,vx:Math.cos(a)*(80+R()*50),vy:Math.sin(a)*(90+R()*50),spin:(R()-.5)*14,s:3.8+R()*1.6}; }),
      EM=Array.from({length:12},()=>({x:(R()-.5)*A.s*1.1,y:(R()-.3)*A.s*.6,t:.08+R()*.55,rise:40+R()*35,ph:R()*TAU,r:1.2+R()*1.1}));
    const OUT=['#FFE58A','#FF8A2A','rgba(232,51,42,0)'], IN=['#FFFBE6','#FFD25A','rgba(255,170,60,0)'];
    return {dur:1.3,
      tile(k,m){ m.white=.75*(1-inv(0,.2,k)); m.dy-=3*bell(inv(0,.3,k)); },
      under(ctx,k){ const g=bell(inv(0,.85,k)); if(g>0) withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,A.cx,A.cy,A.half.h*.62,'255,140,50',.26*g); });
        const rise=eback(inv(.03,.32,k)), out=1-inv(.7,1.05,k); if(rise<=0||out<=0)return;
        for(const sd of [-1,1]) for(let j=0;j<5;j++){ const ang=-Math.PI/2+sd*(.38+j*.29), len=A.s*(1.02-j*.1)*rise*(1+.07*Math.sin(k*30+j*2)), bx=A.cx+sd*A.s*.4, by=A.cy-A.s*.06;
          flameTear(ctx,bx,by,9-j*.8,len,ang+Math.PI/2,.92*out,OUT,false); if(j<3) flameTear(ctx,bx,by,4-j*.4,len*.64,ang+Math.PI/2,.95*out,IN,false); } },
      over(ctx,k){ for(const s of SH){ if(k>.8)break; const [x,y]=fly(A.cx+Math.cos(s.a)*A.s*.22,A.cy+A.s*.18,s.vx,s.vy,520,2,k); withA(ctx,1-inv(.5,.8,k),()=>{ ctx.translate(x,y); ctx.rotate(s.spin*k); const z=s.s;
            ctx.beginPath(); ctx.moveTo(-z,.1*z); ctx.quadraticCurveTo(0,-1.15*z,z,.1*z); ctx.lineTo(.55*z,.35*z); ctx.lineTo(.1*z,.05*z); ctx.lineTo(-.4*z,.4*z); ctx.closePath(); ctx.fillStyle='#FFF4E0'; ctx.fill(); ctx.strokeStyle='#F09A4A'; ctx.lineWidth=.8; ctx.stroke(); }); }
        for(const e of EM){ const q=k-e.t; if(q<0||q>.75)continue; const u=q/.75; ember(ctx,A.cx+e.x+Math.sin(q*7+e.ph)*4,A.cy+e.y-e.rise*eo(u),e.r,'255,160,60',1-inv(.55,1,u)); } } };
  };
  SPAWN.ninja_lemur=A=>{ const R=rng(141), P=Array.from({length:8},(_,i)=>{ const a=-Math.PI/2+(i-3.5)*.42, v=60+R()*55; return {vx:Math.cos(a)*v*1.2,vy:Math.sin(a)*v}; }), Lf=Array.from({length:4},(_,i)=>({x:(R()-.5)*A.s*1.3,t:.1+i*.08,ph:R()*TAU,c:i%2?'#9B7BFF':'#C9B2FF'}));
    const a0=[A.cx-A.s*.62,A.cy+A.s*.32], a1=[A.cx+A.s*.62,A.cy-A.s*.42], ac=[A.cx-A.s*.1,A.cy-A.s*.42];
    const qp=u=>{ const v=1-u; return [v*v*a0[0]+2*v*u*ac[0]+u*u*a1[0],v*v*a0[1]+2*v*u*ac[1]+u*u*a1[1]]; };
    return {dur:1.05, art:k=>lerp(1,.34,eo(inv(.25,.55,k))),
      over(ctx,k){ for(const p of P){ if(k>.85)break; const [x,y]=fly(A.cx,A.fy-A.s*.22,p.vx,p.vy,-20,6,k); puff(ctx,x,y,4+6*eo(inv(0,.85,k)),.8*(1-inv(.12,.85,k)),'160,148,200'); }
        const hd=eo(inv(0,.1,k)), tl=eo(inv(.05,.22,k)); if(hd>tl){ const pts=[]; for(let j=0;j<=10;j++) pts.push(qp(lerp(tl,hd,j/10))); ribbon(ctx,pts,.6,3.4,'#EDE4FF',1,true); ribbon(ctx,pts,.3,1.2,'#FFFFFF',1); }
        [.3,.55,.8].forEach((u,i)=>{ const [x,y]=qp(u); sparkle(ctx,x,y,4*bell(inv(.08+i*.03,.28+i*.03,k)),1,'#FFFFFF'); });
        for(const l of Lf){ const q=k-l.t; if(q<0)continue; leaf(ctx,A.cx+l.x+Math.sin(q*5+l.ph)*6,A.top-6+28*inv(0,.9,q),3,Math.sin(q*5+l.ph)*.8,l.c,inv(0,.12,q)*(1-inv(.65,.9,q))); } } };
  };
  SPAWN.rollercoaster_rex=A=>{ const r=A.s*.62, cyy=A.cy-A.s*.04, th=k=>Math.PI/2+TAU*eio(inv(.1,.68,k));
    const pos=t=>[A.cx+Math.cos(t)*r*.92,cyy+Math.sin(t)*r];
    const draw=(ctx,k,back)=>{ if(k<.1||k>.82)return; const h=th(k), a=1-inv(.68,.82,k), pts=[]; for(let j=0;j<=12;j++){ const t=h-(1-j/12)*1.5; if((Math.sin(t)<.2)===back) pts.push(pos(t)); } if(pts.length>1){ ribbon(ctx,pts,1,4.4,'#5FF0FF',a*(back?.7:1),true); ribbon(ctx,pts,.4,1.4,'#E8FFFF',a*(back?.7:1)); }
      if((Math.sin(h)<.2)===back){ for(const o of [0,.28]){ const [x,y]=pos(h-o); ember(ctx,x,y,1.6,'130,255,200',a); } } };
    return {dur:1.0, shake:hugeShake(1.8),
      tile(k,m){ hugeTile(k,m,5,.09); },
      under(ctx,k){ draw(ctx,k,true); },
      over(ctx,k){ draw(ctx,k,false); dustBank(ctx,A,k,.1,'176,220,255',2,12,.6);
        const q=k-.1; if(q>=0&&q<.3) for(const sd of [-1,1]) for(let j=0;j<2;j++){ const vx=sd*(70+j*40), vy=-(40+j*30); const [x,y]=fly(A.cx+sd*A.s*.3,A.fy-2,vx,vy,500,2,q), [vvx,vvy]=flyV(vx,vy,500,2,q); streak(ctx,x,y,vvx,vvy,4,1.4,'#BFF6FF',1-q/.3); } } };
  };
  SPAWN.inferno_tortoise=A=>{ const R=rng(151), CR=[-1,-1,1,1].map((sd,i)=>{ const pts=[[0,0]]; let x=0,y=0; const base=(i%2?.18:-.08); for(let j=0;j<4;j++){ x+=sd*(5+R()*5); y+=(base+(R()-.5)*.5)*6; pts.push([x,y]); } return pts; });
    const pulses=[[.27,3,1.4],[.41,4,1.8],[.5,6,2.3]], E=[]; pulses.forEach(([t,n,r],p)=>{ for(let j=0;j<n;j++) E.push({t:t+j*.02,x:(R()-.5)*A.s*.8,rise:22+p*10+R()*12,r,ph:R()*TAU}); });
    return {dur:1.1, shake:hugeShake(2.0),
      tile(k,m){ hugeTile(k,m,5,.09); const s=pulses.reduce((a,[t])=>a+bell(inv(t,t+.12,k)),0); m.sy*=1+.025*s; },
      under(ctx,k){ const g=eo(inv(.08,.22,k)), cool=inv(.3,.95,k); if(g<=0||cool>=1)return;
        for(let i=0;i<4;i++){ const sd=i<2?-1:1, ox=A.cx+sd*A.s*.32, oy=A.fy-1; const pts=CR[i], n=Math.max(1,Math.round(g*(pts.length-1)));
          withA(ctx,1-cool,()=>{ ctx.lineCap='round'; ctx.lineJoin='round'; for(const [w,c] of [[3.4,'rgba(255,90,31,.75)'],[1.3,'#FFE08A']]){ ctx.lineWidth=w*(1-cool*.4); ctx.strokeStyle=c; ctx.beginPath(); for(let j=0;j<=n;j++){ const [px,py]=pts[j]; j?ctx.lineTo(ox+px,oy+py):ctx.moveTo(ox+px,oy+py); } ctx.stroke(); } ctx.globalCompositeOperation='lighter'; glow(ctx,ox+pts[n][0]*.5,oy,10,'255,110,40',.35); }); } },
      over(ctx,k){ dustBank(ctx,A,k,.1,'130,110,110',2,12,.6);
        for(const e of E){ const q=k-e.t; if(q<0||q>.48)continue; const u=q/.48; ember(ctx,A.cx+e.x+Math.sin(q*8+e.ph)*3,A.top+A.s*.3-e.rise*eo(u),e.r,'255,120,40',1-inv(.55,1,u)); } } };
  };
  SPAWN.marching_mammoth=A=>{ const tx=A.cx-A.s*.3, ty=A.top+A.s*.36, dir=-Math.PI*.66;
    return {dur:1.0, shake:k=>hugeShake(1.5)(k)+hugeShake(1.1)(k-.22),
      tile(k,m){ m.rot+=(k<.22?-.035*bell(inv(0,.2,k)):.035*bell(inv(.22,.42,k))); hugeTile(k,m,3,.06); },
      over(ctx,k){ for(const [t0,sd] of [[.08,-1],[.3,1]]){ const q=k-t0; if(q<0||q>.5)continue; const u=q/.5; for(let j=0;j<3;j++) puff(ctx,A.cx+sd*(A.s*.22+j*5+10*eo(u)),A.fy-2-j,2.4+j*.5+3.5*eo(u),.6*(1-u),'214,200,180'); }
        const u=inv(.02,.5,k); if(u>0&&u<1){ for(let j=0;j<5;j++){ const a=dir+(j-2)*.22, d0=6+18*eo(u), L=6+8*bell(u); line(ctx,tx+Math.cos(a)*d0,ty+Math.sin(a)*d0,tx+Math.cos(a)*(d0+L),ty+Math.sin(a)*(d0+L),1.6,'#FFE9A8',1-inv(.6,1,u)); } }
        [.04,.14,.24].forEach((t0,i)=>{ const v=inv(t0,t0+.36,k); if(v>0&&v<1) soundArc(ctx,tx,ty,7+i*5+10*eo(v),dir,.5,1.8,'#F5DE94',.85*(1-v)); }); } };
  };
  SPAWN.ghost_conductor=A=>{ const P=[[.36,-.28],[.18,.3],[-.48,.1],[.56,.06],[.3,-.5]].map(([x,y])=>[A.cx+x*A.s,A.cy+y*A.s]);
    const cr=(p0,p1,p2,p3,t)=>{ const t2=t*t,t3=t2*t; return [0,1].map(i=>.5*((2*p1[i])+(-p0[i]+p2[i])*t+(2*p0[i]-5*p1[i]+4*p2[i]-p3[i])*t2+(-p0[i]+3*p1[i]-3*p2[i]+p3[i])*t3)); };
    const at=u=>{ const n=P.length-1, f=clamp(u,0,1)*n, i=Math.min(n-1,Math.floor(f)), t=f-i; return cr(P[Math.max(0,i-1)],P[i],P[i+1],P[Math.min(n,i+2)],t); };
    const R=rng(161), W=Array.from({length:5},(_,i)=>({x:(R()-.5)*A.s*1.2,t:.2+i*.1,ph:R()*TAU}));
    return {dur:1.1,
      tile(k,m){ m.dy-=2*Math.sin(k*6)*(1-inv(.6,1.1,k)); },
      over(ctx,k){ const hd=eio(inv(.08,.72,k)), tl=Math.max(0,hd-.32), a=1-inv(.7,.9,k); if(hd>0&&a>0){ const pts=[]; for(let j=0;j<=16;j++) pts.push(at(lerp(tl,hd,j/16))); ribbon(ctx,pts,.6,3.2,'#7DF9FF',a,true); ribbon(ctx,pts,.3,1.1,'#FFFFFF',a); const [hx,hy]=at(hd); ember(ctx,hx,hy,1.6,'125,249,255',a); }
        const q=k-.7; if(q>=0&&q<.28){ const [ex,ey]=P[P.length-1]; for(let j=0;j<6;j++){ const ang=j*TAU/6, d=3+12*eo(q/.28); sparkle(ctx,ex+Math.cos(ang)*d,ey+Math.sin(ang)*d,3*(1-q/.28)+.5,1,j%2?'#FFFFFF':'#9FFFF0'); } }
        for(const w of W){ const qq=k-w.t; if(qq<0||qq>.85)continue; const u=qq/.85, x=A.cx+w.x+Math.sin(qq*6+w.ph)*4, y=A.cy-A.s*.1-34*eo(u); withA(ctx,.75*bell(u),()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,x,y,6,'150,255,240',.6); ctx.strokeStyle='rgba(190,255,248,.8)'; ctx.lineWidth=1.4; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x+Math.sin(qq*10+w.ph)*4,y+5,x+Math.sin(qq*10+w.ph+1)*2,y+10); ctx.stroke(); ctx.fillStyle='#EFFFFC'; ctx.beginPath(); ctx.arc(x,y,2.2,0,TAU); ctx.fill(); }); } } };
  };
  SPAWN.hype_dragon=A=>{ const R=rng(171), hx=A.cx+A.s*.06, hy=A.top+A.s*.18, roof=Math.max(A.half.y+16,hy-80);
    const FB=Array.from({length:12},(_,i)=>({t:.15+i*.035,dx:(R()-.5)*12+(i%2?3:-3),r:2.6+R()*1.6,ph:R()*TAU})), EM=Array.from({length:8},()=>({t:.2+R()*.5,dx:(R()-.5)*A.s,r:1.2+R(),ph:R()*TAU}));
    const wing=(ctx,sd,sp,a)=>{ if(sp<=.02||a<=0)return; withA(ctx,a,()=>{ ctx.translate(A.cx+sd*A.s*.16,A.cy-A.s*.12); ctx.scale(sd*sp,sp); const W=A.s*.95;
        ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(W*.35,-W*.55); ctx.lineTo(W,-W*.4); ctx.quadraticCurveTo(W*.82,-W*.18,W*.92,W*.05); ctx.quadraticCurveTo(W*.66,-W*.04,W*.66,W*.22); ctx.quadraticCurveTo(W*.42,W*.02,W*.34,W*.3); ctx.quadraticCurveTo(W*.2,W*.1,0,W*.18); ctx.closePath();
        const g=ctx.createLinearGradient(0,0,W,0); g.addColorStop(0,'#A81E30'); g.addColorStop(1,'#FF6A4A'); ctx.fillStyle=g; ctx.globalAlpha*=.92; ctx.fill(); ctx.globalAlpha/=.92;
        ctx.strokeStyle='#2CC0A8'; ctx.lineWidth=1.6; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(W*.35,-W*.55); ctx.lineTo(W,-W*.4); ctx.moveTo(W*.35,-W*.55); ctx.lineTo(W*.92,W*.05); ctx.moveTo(W*.35,-W*.55); ctx.lineTo(W*.66,W*.22); ctx.moveTo(W*.35,-W*.55); ctx.lineTo(W*.34,W*.3); ctx.stroke(); }); };
    /* a flame jet from (x,y) climbing h px: narrow at the mouth, round at the top, its edges licking */
    const jet=(ctx,x,y,h,w,k,cols,a)=>{ if(h<2||a<=0)return; withA(ctx,a,()=>{ const N=14, L=[], Rr=[]; for(let j=0;j<=N;j++){ const f=j/N, yy=y-h*f, ww=(2+w*Math.pow(f,.7))*(1+.16*Math.sin(f*9-k*42)); L.push([x-ww+Math.sin(f*7+k*30)*1.5,yy]); Rr.push([x+ww+Math.sin(f*7+k*30+1.3)*1.5,yy]); }
        const g=ctx.createLinearGradient(x,y,x,y-h-w); g.addColorStop(0,cols[0]); g.addColorStop(.55,cols[1]); g.addColorStop(1,cols[2]); ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(x,y+1);
        for(const p of L) ctx.lineTo(p[0],p[1]); const top=Rr[N], tl=L[N]; ctx.quadraticCurveTo(x,y-h-w*1.1,top[0],top[1]); for(let j=N;j>=0;j--) ctx.lineTo(Rr[j][0],Rr[j][1]); ctx.closePath(); ctx.fill(); }); };
    return {dur:1.4, shake:hugeShake(2.6),
      tile(k,m){ hugeTile(k,m,7,.12); m.white=.4*(1-inv(0,.12,k)); },
      under(ctx,k){ const g=bell(inv(.05,1.0,k)); if(g>0) withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,A.cx,A.cy-A.s*.3,A.half.h*.62,'110,255,200',.2*g); glow(ctx,hx,hy,A.half.w*.5,'255,214,110',.18*g); });
        const sp=k<.9?eback(inv(0,.28,k)):1-eio(inv(.9,1.2,k)), a=k<.9?1:1-inv(1.0,1.2,k); for(const sd of [-1,1]) wing(ctx,sd,sp,a); },
      over(ctx,k){ dustBank(ctx,A,k,.1,'176,164,200',3,16,.75);
        const u=inv(.18,.62,k); if(u>0&&u<1){ withA(ctx,.75*(1-u),()=>{ ctx.strokeStyle='#7FFFD4'; ctx.lineWidth=2.6*(1-u)+.5; const rx=8+A.half.w*.62*eo(u); ctx.beginPath(); ctx.ellipse(hx,hy,rx,rx*.7,0,0,TAU); ctx.stroke(); }); }
        const grow=eo(inv(.15,.32,k)), fade=1-inv(.6,.86,k), H=(hy-roof)*grow; if(H>2&&fade>0){ const lift=(hy-roof)*.35*eio(inv(.6,.86,k));
          jet(ctx,hx,hy-lift,H-lift,15,k,['rgba(70,235,180,.92)','rgba(47,214,160,.62)','rgba(47,214,160,0)'],fade); jet(ctx,hx,hy-lift,(H-lift)*.8,8,k+.13,['#FFF8DA','#FFC845','rgba(255,170,40,0)'],fade); }
        for(const f of FB.slice(0,6)){ const q=k-.3-f.t*.5; if(q<0||q>.42)continue; const v=q/.42, x=hx+f.dx*1.6*eo(v)+Math.sin(q*14+f.ph)*2, y=roof+6-10*eo(v), r=3+9*eo(v);
          withA(ctx,.9*(1-inv(.35,1,v)),()=>{ ctx.fillStyle='rgba(47,214,160,.6)'; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill(); ctx.fillStyle='rgba(255,198,72,.85)'; ctx.beginPath(); ctx.arc(x,y+r*.12,r*.6,0,TAU); ctx.fill(); }); }
        for(const e of EM){ const q=k-e.t; if(q<0||q>.7)continue; const v=q/.7; ember(ctx,hx+e.dx*eo(v)+Math.sin(q*8+e.ph)*3,lerp(hy,roof+10,eo(v)),e.r,'255,214,110',1-inv(.5,1,v)); } } };
  };

  /* ---- Attractions ---- */
  SPAWN.bounce_house=A=>{ const BL=[[-60,-140,'#FFD23E'],[0,-175,'#3FA9F5'],[62,-140,'#FF5C8A']];
    return {dur:.9,
      tile(k,m){ const u=inv(0,.3,k); m.sy*=.72+.28*eback(u); m.sx*=1.08-.08*eo(u); if(k>.3) m.sy*=1+.04*damp(k-.3,20,6); },
      over(ctx,k){ for(const sd of [-1,1]) for(let j=0;j<2;j++){ const u=inv(j*.06,.3+j*.06,k); if(u<=0||u>=1)continue; const ox=A.cx+sd*(A.s*.42+3), oy=A.fy-3-j*6; withA(ctx,.75*bell(u),()=>{ ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=1.4; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(ox+sd*6*eo(u),oy-4*eo(u),3+3*u,sd<0?-.4:Math.PI+.4,sd<0?Math.PI*.9:Math.PI*.1,sd<0); ctx.stroke(); }); }
        BL.forEach(([vx,vy,c],i)=>{ const q=k-.24-i*.03; if(q<0)return; const [x,y]=bounceAt(A.cx,A.fy-A.s*.2,vx,vy,800,A.fy-3,.42,q); withA(ctx,1-inv(.45,.62,q),()=>{ const g=ctx.createRadialGradient(x-1,y-1,0,x,y,3.2); g.addColorStop(0,'#FFFFFF'); g.addColorStop(.35,c); g.addColorStop(1,c); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,3,0,TAU); ctx.fill(); }); }); } };
  };
  SPAWN.snack_cart=A=>{ const S=[[-40,-170,'pop'],[-12,-200,'candy'],[18,-185,'pop'],[42,-165,'floss']];
    return {dur:.9,
      tile(k,m){ m.dy-=3*bell(inv(0,.18,k)); },
      over(ctx,k){ [-.18,.04,.22].forEach((ox,i)=>{ const q=k-.04-i*.08; if(q<0||q>.75)return; const u=q/.75, x=A.cx+ox*A.s, y=A.top+A.s*.32-22*eo(u); withA(ctx,.55*bell(u),()=>{ ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=1.6; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(x,y+8); ctx.bezierCurveTo(x+4,y+4,x-4,y,x+Math.sin(q*6)*2,y-5); ctx.stroke(); }); });
        const y0=A.top+A.s*.3; S.forEach(([vx,vy,kind],i)=>{ const q=k-.1-i*.03; if(q<0)return; const [x,y]=fly(A.cx,y0,vx*.5,vy,700,.5,q); if(q>.2&&y>y0)return;
          if(kind==='pop') drawPopcorn(ctx,x,y,2.4,q*8,1); else if(kind==='candy'){ withA(ctx,1,()=>{ ctx.fillStyle='#FF6FA0'; ctx.beginPath(); ctx.arc(x,y,2.6,0,TAU); ctx.fill(); ctx.strokeStyle='#FFFFFF'; ctx.lineWidth=.9; ctx.beginPath(); ctx.arc(x,y,1.4,q*9,q*9+3.5); ctx.stroke(); }); } else puff(ctx,x,y,3.4,.95,'255,182,222'); });
        sparkle(ctx,A.cx+A.s*.42,A.top+2,5*bell(inv(.03,.31,k)),1,'#FFE9A8'); } };
  };
  SPAWN.parade_float=A=>{ const C=['#F5DE94','#C9A6FF','#FF9DB8','#8FD3FF','#FFFFFF','#F5DE94','#C9A6FF'], x0=A.cx-A.s*.64, x1=A.cx+A.s*.64, y=A.top+3;
    return {dur:.95,
      tile(k,m){ m.dy-=2*bell(inv(0,.22,k)); },
      over(ctx,k){ const drop=-14*(1-eback(inv(0,.3,k))), a=inv(0,.06,k)*(1-inv(.7,.95,k)); if(a>0){ const pt=u=>[lerp(x0,x1,u),y+drop+Math.sin(Math.PI*u)*9];
          withA(ctx,a,()=>{ ctx.strokeStyle='rgba(255,246,220,.85)'; ctx.lineWidth=.9; ctx.beginPath(); for(let j=0;j<=12;j++){ const [px,py]=pt(j/12); j?ctx.lineTo(px,py):ctx.moveTo(px,py); } ctx.stroke(); });
          C.forEach((c,i)=>{ const u=(i+.5)/C.length, [px,py]=pt(u), rot=.3*Math.sin(k*12+i)*Math.exp(-k*2.2); withA(ctx,a,()=>{ ctx.translate(px,py); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-3.6,0); ctx.lineTo(3.6,0); ctx.lineTo(0,7); ctx.closePath(); ctx.fillStyle=c; ctx.fill(); ctx.strokeStyle='rgba(60,30,80,.35)'; ctx.lineWidth=.6; ctx.stroke(); }); }); }
        [[-.4,.2],[-.1,.32],[.2,.26],[.45,.4]].forEach(([ox,t0])=>{ const q=k-t0; if(q<0||q>.5)return; sparkle(ctx,A.cx+ox*A.s+Math.sin(q*8)*2,y+8+20*q,2.6*bell(q/.5),1,'#FFE9A8'); }); } };
  };
  SPAWN.fireworks_tower=A=>{ const R=rng(181), bx=A.cx+5, by=Math.max(A.half.y+30,A.top-58), x0=A.cx, y0=A.top+2;
    const S=Array.from({length:18},(_,i)=>{ const a=i*TAU/18+(R()-.5)*.12, v=95+R()*22; return {vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:['#9FE4FF','#FFFFFF','#7FB8FF','#CFF4FF'][i%4],ph:R()*TAU}; });
    const GL=Array.from({length:8},()=>({dx:(R()-.5)*56,dy:(R()-.5)*40,t:.3+R()*.3,ph:R()*TAU}));
    return {dur:1.1,
      tile(k,m){ m.sy*=1-.05*damp(k,30,10); },
      over(ctx,k){ if(k<.34){ const u=eio(inv(0,.32,k)), x=lerp(x0,bx,u), y=lerp(y0,by,u); for(let j=1;j<=4;j++){ const uu=eio(inv(0,.32,k-j*.03)); if(uu>0) sparkle(ctx,lerp(x0,bx,uu)+Math.sin(j*3+k*40)*1.2,lerp(y0,by,uu),1.6,.8-j*.15,'#FFE2A8'); } streak(ctx,x,y,(bx-x0),(by-y0),7,2,'#FFD46E',1); }
        const q=k-.32; if(q<0)return; withA(ctx,1-inv(0,.18,q),()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,bx,by,26,'200,235,255',1); });
        for(const s of S){ const [x,y]=fly(bx,by,s.vx,s.vy,80,3.2,q), [vx,vy]=flyV(s.vx,s.vy,80,3.2,q); const tw=q>.38?.55+.45*Math.sin(q*60+s.ph):1; streak(ctx,x,y,vx,vy,Math.min(8,Math.hypot(vx,vy)*.07+1.5),1.8,s.c,tw*(1-inv(.48,.76,q))); }
        for(const g of GL){ const qq=q-g.t; if(qq<0||qq>.4)continue; const tw=.6+.4*Math.sin(qq*50+g.ph); sparkle(ctx,bx+g.dx,by+g.dy+22*qq,2.6*tw,1-inv(.25,.4,qq),'#E8F8FF'); } } };
  };
  SPAWN.carousel=A=>{ const n=12, rx=A.s*.74, ry=A.s*.24, cy=A.cy-A.s*.02;
    const bulbs=(ctx,k,back)=>{ const a=1-inv(.82,1.05,k); if(a<=0)return; for(let i=0;i<n;i++){ const app=inv(i*.022,i*.022+.08,k); if(app<=0)continue; const ang=i*TAU/n+k*2.6, s=Math.sin(ang); if((s<0)!==back)continue; const x=A.cx+Math.cos(ang)*rx, y=cy+s*ry; const chase=((i-Math.floor(k*26))%4+4)%4===0?1:.45;
        withA(ctx,a*app*(back?.6:1),()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,x,y,6,'255,214,130',.7*chase); ctx.fillStyle=chase>.9?'#FFFBEA':'#FFE2A0'; ctx.beginPath(); ctx.arc(x,y,1.5,0,TAU); ctx.fill(); }); } };
    return {dur:1.05,
      tile(k,m){ m.dy-=2*bell(inv(0,.25,k)); m.white=.25*(1-inv(0,.12,k)); },
      under(ctx,k){ bulbs(ctx,k,true); },
      over(ctx,k){ bulbs(ctx,k,false); [[.3,2],[.5,7],[.7,10]].forEach(([t0,i])=>{ const q=k-t0; if(q<0||q>.3)return; const ang=i*TAU/n+t0*2.6, x=A.cx+Math.cos(ang)*rx, y=cy+Math.sin(ang)*ry; sparkle(ctx,x+Math.cos(ang)*10*eo(q/.3),y-8*eo(q/.3),3.5*bell(q/.3),1,'#FFF2B0'); }); } };
  };
  SPAWN.hype_train=A=>{ const R=rng(191), sx=A.cx-A.s*.08, sy=A.top+A.s*.06, P=Array.from({length:4},(_,i)=>({t:i*.07,dx:8+R()*9,rise:18+R()*10,r:5+R()*2.5}));
    return {dur:1.1,
      tile(k,m){ m.dx+=6*damp(k,10,5); m.rot+=.03*damp(k,14,6); },
      over(ctx,k){ for(const p of P){ const q=k-p.t; if(q<0||q>.95)continue; const u=q/.95; puff(ctx,sx+p.dx*eo(u),sy-p.rise*eo(u),2.5+p.r*eo(u),.6*(1-inv(.3,1,u)),'246,244,252'); }
        for(const [t0,r] of [[0,0],[.095,1]]){ const u=inv(t0,t0+.25,k); if(u>0&&u<1) soundArc(ctx,sx+4,sy-2,5+r*4+5*eo(u),-Math.PI*.3,.45,1.5,'#FFFFFF',.8*(1-u)); }
        for(let j=0;j<4;j++){ const q=k-.02-j*.04; if(q<0||q>.3)continue; const vx=70+j*15, vy=-(40+j*12); const [x,y]=fly(A.cx+(j%2?.3:-.2)*A.s,A.fy-2,vx,vy,520,2,q), [vvx,vvy]=flyV(vx,vy,520,2,q); streak(ctx,x,y,vvx,vvy,4,1.4,'#FFD46E',1-q/.3); } } };
  };
  SPAWN.kraken_tank=A=>{ const R=rng(201), T=[{bx:-.4,by:.22,ang:-2.55,L:1.15,sd:1},{bx:.4,by:.18,ang:-.62,L:1.1,sd:-1},{bx:.1,by:-.3,ang:-1.75,L:.85,sd:1}],
      B=Array.from({length:12},()=>({x:(R()-.5)*A.s*.55,t:R()*.85,r:1.4+R()*1.8,rise:30+R()*30,ph:R()*TAU}));
    const tent=(ctx,t,i,k)=>{ const e=eo(inv(.05+.06*i,.42+.06*i,k))*(1-eio(inv(.85,1.2,k))); if(e<=.02)return; const bx=A.cx+t.bx*A.s, by=A.cy+t.by*A.s, Lt=t.L*A.s*e, N=12, pts=[];
      let x=bx,y=by,ang=t.ang; for(let j=0;j<=N;j++){ pts.push([x,y,ang]); const f=j/N; ang+=t.sd*(.04+.3*Math.pow(f,1.5))*(1+.35*Math.sin(k*5+i*2))*(.6+.4*e); x+=Math.cos(ang)*Lt/N; y+=Math.sin(ang)*Lt/N; }
      withA(ctx,1,()=>{ const L=[],Rr=[]; pts.forEach(([px,py,a],j)=>{ const w=(6.4*(1-j/N)+.8)*(A.s/46); L.push([px+Math.cos(a-Math.PI/2)*w,py+Math.sin(a-Math.PI/2)*w]); Rr.push([px+Math.cos(a+Math.PI/2)*w,py+Math.sin(a+Math.PI/2)*w]); });
        const g=ctx.createLinearGradient(bx,by,pts[N][0],pts[N][1]); g.addColorStop(0,'#6A34C8'); g.addColorStop(1,'#C79BFF'); ctx.fillStyle=g; ctx.beginPath(); L.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); for(let j=N;j>=0;j--) ctx.lineTo(Rr[j][0],Rr[j][1]); ctx.closePath(); ctx.fill();
        ctx.fillStyle='#F3D9FF'; for(let j=2;j<N-1;j+=2){ const [px,py,a]=pts[j], w=(6.4*(1-j/N)+.8)*(A.s/46)*.55, sx=px+Math.cos(a+t.sd*Math.PI/2)*w, sy=py+Math.sin(a+t.sd*Math.PI/2)*w; ctx.beginPath(); ctx.arc(sx,sy,Math.max(.6,1.3*(1-j/N)),0,TAU); ctx.fill(); } }); };
    return {dur:1.3,
      tile(k,m){ m.dy-=2*bell(inv(0,.3,k)); m.sx*=1+.03*damp(k,16,5); },
      under(ctx,k){ const g=bell(inv(0,1.1,k)); if(g>0) withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,A.cx,A.cy,A.half.h*.6,'60,150,255',.22*g); }); T.forEach((t,i)=>tent(ctx,t,i,k)); },
      over(ctx,k){ for(const b of B){ const q=k-b.t; if(q<0||q>.5)continue; const u=q/.5; bubble(ctx,A.cx+b.x+Math.sin(q*12+b.ph)*2,A.top+A.s*.28-b.rise*eo(u),b.r,1-inv(.7,1,u)); } } };
  };

  /* ---- joins and returns ---- */
  SPAWN.bouncer=A=>({dur:.45,
    tile(k,m){ m.dy-=7*bell(inv(0,.185,k)); const q=k-.185; if(q>=0){ const s=dampc(q,28,10); m.sy*=1-.12*s; m.sx*=1+.08*s; } },
    over(ctx,k){ const u=inv(.17,.37,k); if(u>0&&u<1) for(const sd of [-1,1]) soundArc(ctx,A.cx+sd*(A.s*.5),A.fy-6,4+6*eo(u),sd<0?Math.PI:0,.75,1.8,'#FFC2DA',.9*(1-u));
      [[-.2,0],[.24,.06]].forEach(([ox,t0])=>sparkle(ctx,A.cx+ox*A.s,A.top-2,3.6*bell(inv(t0,t0+.22,k)),1,'#FFC2DA')); } });
  SPAWN.marcher=A=>({dur:.45,
    tile(k,m){ m.dy-=3*bell(inv(0,.12,k))+3*bell(inv(.13,.25,k)); },
    over(ctx,k){ [[0,-.3],[.13,.3]].forEach(([t0,ox])=>{ const u=inv(t0,t0+.07,k), a=1-inv(t0+.05,t0+.18,k); if(u<=0||a<=0)return; const x=A.cx+ox*A.s, y=A.top-2, r=6*eback(u); withA(ctx,a,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,x,y,r*1.8,'255,190,90',.5); starPath(ctx,x,y,r,r*.42,5,0); ctx.fillStyle='#FFE2A8'; ctx.fill(); }); });
      const q=k-.2; if(q>=0&&q<.24){ const ang=q*30; sparkle(ctx,A.cx+A.s*.36+Math.cos(ang)*4,A.top+A.s*.2+Math.sin(ang)*4,3.4*bell(q/.24),1,'#FFFFFF'); } } });
  SPAWN.phoenix_return=A=>{ const R=rng(211), SP=Array.from({length:10},(_,i)=>({a:i*TAU/10,r:A.s*(.8+R()*.4),ph:R()*TAU})), EM=Array.from({length:10},()=>({x:(R()-.5)*A.s,t:.45+R()*.4,rise:30+R()*30,r:1.2+R()}));
    return {dur:1.2,
      tile(k,m){ m.white=.7*(1-inv(0,.4,k)); },
      under(ctx,k){ const g=bell(inv(0,.9,k)); if(g>0) withA(ctx,1,()=>{ ctx.globalCompositeOperation='lighter'; glow(ctx,A.cx,A.cy,A.half.h*.5,'255,140,50',.22*g); });
        const h=eo(inv(0,.24,k))*(1-eio(inv(.4,.85,k))); if(h<=.02)return; for(let j=0;j<5;j++){ const ox=(j-2)*A.s*.13, len=A.s*(.9+.5*bell((j+.5)/5))*h*(1+.1*Math.sin(k*34+j*2)); flameTear(ctx,A.cx+ox,A.fy-2,9,len,0,.92,['#FFE58A','#FF8A2A','rgba(232,51,42,0)'],false); if(j>0&&j<4) flameTear(ctx,A.cx+ox,A.fy-2,4,len*.6,0,.95,['#FFFBE6','#FFD25A','rgba(255,170,60,0)'],false); } },
      over(ctx,k){ for(const s of SP){ const u=inv(0,.3,k); if(u>=1||k>.3)continue; const ang=s.a+u*3, d=s.r*(1-eio(u)); ember(ctx,A.cx+Math.cos(ang)*d,A.cy+Math.sin(ang)*d*.8,1.4,'255,170,60',.95); }
        for(const e of EM){ const q=k-e.t; if(q<0||q>.6)continue; const u=q/.6; ember(ctx,A.cx+e.x,A.top+A.s*.2-e.rise*eo(u),e.r,'255,160,60',1-inv(.5,1,u)); } } };
  };
  return Object.freeze({has:id=>Object.prototype.hasOwnProperty.call(SPAWN,String(id||'')),build:(id,A)=>SPAWN[id](A)});
})();
return Object.freeze({TrickFx,SpawnFx});
};
globalThis.__HYPE_RIVALS_ROUTE_FX__ = "RIVALS_ROUTE_FX_V35";
})();
/* RIVALS_ROUTE_FX_V35 */
