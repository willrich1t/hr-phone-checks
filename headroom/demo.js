/* The headroom demo (match renderer wave, goal item 7, 12 Dec 2026): the GPU kit's building blocks over the board's
   twin, one scene each, for the owner to see what the new renderer leaves room for. Every scene is an idea, none is in
   the game; a look enters the board only once the owner approves it.
   Query: scene=<id> starts there; rm=1 Reduce Motion; gl=1 WebGL 1; noinst=1 the path without instancing; timer=1
   GPU times where the browser has EXT_disjoint_timer_query;
   lab=<s> (the cloud lab) runs the scene for s seconds and leaves the readings in window.__out; bench=1 runs the
   phone measurement at once (steps=<ids> only those steps); halo=1 the sparks' glow drawn in their own draw (as the
   game's knockout and win confetti draw it) in place of the glow chain. */
'use strict';
(()=>{
const Q=new URLSearchParams(location.search);
const $=id=>document.getElementById(id);
const PATHS=window.HR_PATHS;
const out=window.__out={done:false,err:null};
const HALO=Q.get('halo')==='1';

/* the scenes: what each shows, in plain words */
const SCENES=[
  {id:'today',name:'Today',text:'The board with nothing added (a lab stand-in of the board, drawn by the new renderer). Every other scene adds one building block on top of this.'},
  {id:'confetti',name:'Win confetti',text:'GPU particles. A stage win throws about 1,200 confetti pieces and 50 coins that fly, spin and flutter. The phone writes each piece once; the graphics chip moves all of them, in one draw.'},
  {id:'spotlights',name:'Spotlights',text:'Light layer. Three spotlights shine in from above the frame, one over each stage, and sweep slowly, with dust drifting in the air. All the lights are one draw.'},
  {id:'glow',name:'Glow',text:'Glow layer. Sparkles and embers get a soft halo. The halo is made at half density and blurred, so it costs little. Performers never glow.'},
  {id:'knockout',name:'Knockout',text:'Shader kit. A shockwave ripples out from a knocked-out performer, with a short zoom punch, a flash and sparks.'},
  {id:'night',name:'Night show',text:'Light map. The park dims to night and lamps and spotlights light it back up, with fireflies.'},
  {id:'heat',name:'Heat haze',text:'Shader kit. Hot air shimmers over one stage, with embers rising and a flickering glow.'},
  {id:'all',name:'Everything',text:'Every block at once. A stress picture to show the headroom, not a proposed look.'},
];

let P,K,renderer,kit,board,stage,conf,fx,amb,lights,glow,post,scene=null;
const st={frames:0,gaps:new Float32Array(240),gi:0,works:new Float32Array(240),wi:0,js:new Float32Array(240),ji:0,last:0,next:0,seq:0,at:0,work:-1};
const ch=new MessageChannel();
ch.port1.onmessage=e=>{if(e.data===st.seq&&st.at>0&&st.work<0)st.work=Math.max(0,performance.now()-st.at);};

async function boot(){
  const W=innerWidth,H=innerHeight,dpr=devicePixelRatio||1;
  P=window.HypeRivalsPixi;K=window.HypeRivalsGpuKit;
  if(!P||!K)throw new Error('engine or kit missing');
  const canvas=document.createElement('canvas');
  canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
  canvas.style.cssText='position:absolute;left:0;top:0;width:'+W+'px;height:'+H+'px';
  $('board').appendChild(canvas);
  /* the context the new board asks for (plan D1): no antialias, no depth, no stencil, no preserved buffer */
  const opts={alpha:false,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:Q.get('keep')==='1',powerPreference:'default',failIfMajorPerformanceCaveat:Q.get('lab')?false:true};
  let gl=Q.get('gl')==='1'?null:canvas.getContext('webgl2',opts),v=2;
  if(!gl){gl=canvas.getContext('webgl',opts);v=1;}
  if(!gl)throw new Error('This phone gave the page no WebGL.');
  if(Q.get('noinst')==='1'&&v===1){const g=gl.getExtension.bind(gl);gl.getExtension=n=>n==='ANGLE_instanced_arrays'?null:g(n);}
  try{P.Ticker.system.autoStart=false;P.Ticker.system.stop();}catch(_){}
  renderer=new P.WebGLRenderer();
  await renderer.init({context:gl,canvas,width:W,height:H,resolution:dpr,autoDensity:false,antialias:false,backgroundAlpha:1,
    background:0x000000,clearBeforeRender:true,preserveDrawingBuffer:false,hello:false,gcActive:false,manageImports:false,
    skipExtensionImports:true,preferWebGLVersion:v,roundPixels:false});
  stage=new P.Container();
  board=await HRBoard.start(P,renderer,stage,PATHS.assets,10);
  /* GPU timings (EXT_disjoint_timer_query) only on ?timer=1: reading them makes the page wait on the GPU process in
     Chrome, which would show up in the page's own work per frame */
  kit=K.create(P,renderer,{reduceMotion:Q.get('rm')==='1',timing:Q.get('timer')==='1',epochMs:STEPPED?0:undefined});
  /* the kit's layers, bottom to top, over the board */
  lights=kit.lights({name:'lights',capacity:64});
  conf=kit.particles({name:'confetti',blend:'normal',capacity:16384});
  /* halo=1: the sparks carry the glow's halo in their own draw (the game's knockout and win confetti draw so), never
     the glow chain */
  fx=kit.particles({name:'sparks',blend:'add',capacity:4096,halo:HALO?{strength:1.15}:null});
  amb=kit.particles({name:'ambient',blend:'add',capacity:8192});
  glow=kit.glow({name:'glow',strength:1.15});
  post=kit.post({name:'post'});
  stage.addChild(lights.mapView);stage.addChild(lights.view);stage.addChild(conf.view);stage.addChild(glow.view);stage.addChild(amb.view);stage.addChild(fx.view);stage.addChild(post.view);
  kit.time(performance.now());
  /* every program compiled and drawn once before the first frame needs it */
  kit.warm();
  const info=gl.getExtension('WEBGL_debug_renderer_info');
  out.gpu=String(gl.getParameter(info?info.UNMASKED_RENDERER_WEBGL:gl.RENDERER)||'').slice(0,80);
  out.gl=v;out.instancing=kit.instancing;out.timer=kit.timer.on;out.dpr=dpr;out.size=W+'x'+H;
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();kit.timer.lost();out.lost=(out.lost||0)+1;},false);
  canvas.addEventListener('webglcontextrestored',()=>{out.restored=(out.restored||0)+1;try{kit.warm();}catch(_){}},false);
  /* the lab's look inside (never read by the page itself) */
  window.__hr={get kit(){return kit;},get post(){return post;},get lights(){return lights;},get glow(){return glow;},get conf(){return conf;},get fx(){return fx;},get amb(){return amb;}};
  window.__lose=()=>{const x=gl.getExtension('WEBGL_lose_context');x.loseContext();setTimeout(()=>x.restoreContext(),300);};
}

/* ---- scenes ---- */
const DOWN=0,PI=Math.PI;
function reset(){
  conf.clear();fx.clear();amb.clear();lights.clear();lights.relight(null);
  glow.sources.length=0;glow.strength=1.15;
  post.grade({exposure:1,contrast:1,saturation:1,warmth:0,vignette:0});post.haze(0,0,0,0,0);post.force=null;
}
/* spotlights from above the frame (owner's rule: they shine from off frame), one over each stage, each on a slow sweep
   of its own so their beams never sit on one another */
function spotlights(gain){
  const W=board.W,H=board.H,k=gain||1;
  lights.add({kind:'cone',x:board.col(0)-W*0.08,y:-110,angle:-0.08,reach:H*1.05,spread:0.095,soft:0.4,width:8,intensity:0.26*k,color:0xffe7c4,sweep:[0.1,0.43,0.3]});
  lights.add({kind:'cone',x:board.col(1),y:-120,angle:0,reach:H*1.05,spread:0.09,soft:0.4,width:8,intensity:0.22*k,color:0xffffff,sweep:[0.09,0.37,2.1]});
  lights.add({kind:'cone',x:board.col(2)+W*0.08,y:-110,angle:0.08,reach:H*1.05,spread:0.095,soft:0.4,width:8,intensity:0.26*k,color:0xd6e4ff,sweep:[0.1,0.41,4.4]});
}
const SETUP={
  today(){},
  confetti(){if(!HALO)glow.add(fx);},
  spotlights(){
    spotlights();
    amb.loop(K.PRESETS.dust,board.W/2,board.H*0.45,{box:[board.W,board.H*0.8]});
    post.grade({warmth:0.25,vignette:0.2});
  },
  glow(){
    if(!HALO)glow.add(fx);glow.add(amb);glow.strength=1.0;
    for(let c=0;c<3;c++)amb.loop(K.PRESETS.embers,board.col(c),board.H-170,{box:[90,10],n:[24,30]});
    lights.add({kind:'radial',x:board.fig(4).x,y:board.fig(4).y-36,reach:70,intensity:0.45,color:0xffc070,flicker:0.25});
  },
  knockout(){if(!HALO)glow.add(fx);},
  night(){
    lights.relight(0x262d5e,1);
    for(let c=0;c<3;c++){
      lights.add({kind:'radial',x:board.col(c),y:118,reach:115,intensity:0.6,color:0xffd9a0,flicker:0.08,sweep:[0,0,c*2]});
      lights.add({kind:'pool',x:board.col(c),y:board.fig(c+3).y+4,reach:52,squash:0.3,soft:0.5,intensity:0.6,color:0xfff0d0});
    }
    spotlights(0.9);
    /* the fireflies carry their own halo (SHAPE.GLINT), so the night needs no glow passes; its grade only darkens, so
       it is one multiply at the end of the scene's render, not a pass over a copy of the screen (owner's Nubia Z70
       Ultra, 12 Dec: 38 fps with the glow chain and the full-screen grade, every other scene at 60) */
    amb.loop(K.PRESETS.fireflies,board.W/2,board.H*0.5,{box:[board.W,board.H*0.7]});
    post.grade({exposure:0.985,vignette:0.35,warmth:-0.15});
  },
  heat(){
    const x=board.col(2),W=board.W,H=board.H;
    post.haze(x-62,130,x+62,H-150,1);
    glow.add(amb);glow.strength=1.3;
    amb.loop(K.PRESETS.embers,x,H-165,{box:[100,10],n:[60,70]});
    lights.add({kind:'radial',x,y:H-170,reach:95,intensity:0.55,color:0xff7a30,flicker:0.45});
  },
  all(){
    SETUP.night();
    if(!HALO)glow.add(fx);glow.add(amb);glow.strength=1.4;
    const x=board.col(2);post.haze(x-62,130,x+62,board.H-150,1);
    amb.loop(K.PRESETS.embers,x,board.H-165,{box:[100,10],n:[60,70]});
    amb.loop(K.PRESETS.dust,board.W/2,board.H*0.45,{box:[board.W,board.H*0.8]});
  },
};
/* what fires on each cycle of a scene, and the cycle's length in seconds */
const CYCLE={
  confetti:[5.2,()=>{
    const W=board.W,H=board.H,top=board.fig(1);
    conf.burst(K.PRESETS.confetti,W*0.04,H-140,{angle:-1.12,box:[10,40]});
    conf.burst(K.PRESETS.confetti,W*0.96,H-140,{angle:-2.02,box:[10,40]});
    conf.burst(K.PRESETS.coins,top.x,top.y-30,{delay:[0,0.25]});
    fx.burst(K.PRESETS.sparkles,top.x,top.y-40,{radius:30});
  }],
  glow:[1.3,()=>{const i=[0,4,8,2,6][Math.floor(kit.now/1.3)%5],f=board.fig(i);fx.burst(K.PRESETS.sparkles,f.x,f.y-40,{radius:30,n:[22,28],size:[4,8],alpha:0.8});}],
  knockout:[3.0,()=>{
    const f=board.fig(4),x=f.x,y=f.y-36;
    post.ripple(x,y,{strength:0.04,speed:0.95,life:0.85});
    post.punch(x,y,{strength:0.55,life:0.32});
    post.flash(0xfff4dc,{amount:0.18,life:0.2});
    fx.burst(K.PRESETS.sparks,x,y,{});
    fx.burst(K.PRESETS.ring,x,y,{alpha:0.5});
    fx.burst(K.PRESETS.sparkles,x,y,{n:[24,30],radius:20});
  }],
  all:[2.6,()=>{
    const n=Math.floor(kit.now/2.6)%2,W=board.W,H=board.H;
    if(n===0){conf.burst(K.PRESETS.confetti,W*0.04,H-140,{angle:-1.12});conf.burst(K.PRESETS.confetti,W*0.96,H-140,{angle:-2.02});conf.burst(K.PRESETS.coins,board.fig(1).x,board.fig(1).y-30,{});}
    else CYCLE.knockout[1]();
  }],
};
function play(id){
  const s=SCENES.find(x=>x.id===id)||SCENES[0];
  reset();
  SETUP[s.id]();
  scene={s,t0:kit.now,cyc:-1};
  for(const b of document.querySelectorAll('#chips button')){const on=b.dataset.id===s.id;b.setAttribute('aria-pressed',String(on));if(on)try{b.scrollIntoView({inline:'center',block:'nearest'});}catch(_){}}
  $('caption').textContent=s.text;
  $('rmnote').hidden=!kit.reduceMotion;
}
function tickScene(){
  const c=scene&&CYCLE[scene.s.id];if(!c)return;
  const n=Math.floor((kit.now-scene.t0+c[0]-0.4)/c[0]);
  if(n!==scene.cyc){scene.cyc=n;c[1]();}
}

/* ---- the frame: capped at 60 (owner, 11 Dec), every block's prepare, one render of the scene, the post pass ---- */
/* clock=step (the video): no frame loop of its own; window.__step(ms) draws the next frame ms later on a virtual
   clock, so a recording has every frame at its exact time whatever the machine's speed */
const STEPPED=Q.get('clock')==='step';
function frame(now){
  if(!STEPPED)requestAnimationFrame(frame);
  if(now<st.next-1)return;
  st.next=Math.max(st.next+1000/60,now);
  if(st.last){const gap=now-st.last;st.gaps[st.gi++%240]=gap;st.works[st.wi++%240]=st.work>=0?Math.min(st.work,gap):-1;}
  st.last=now;st.frames++;st.work=-1;st.seq++;st.at=now;try{ch.port2.postMessage(st.seq);}catch(_){}
  const j0=performance.now();
  kit.time(now);
  board.paint(kit.now);
  const j1=performance.now();
  if(bench.on)bench.tick(now);else tickScene();
  const whole=kit.timing&&(st.frames&1)===0&&kit.timer.begin('frame');
  lights.prepare();glow.prepare();
  const target=post.begin();
  renderer.render(target?{container:stage,target,clear:true,clearColor:BLACK}:{container:stage});
  post.end();
  if(whole)kit.timer.end();
  kit.collect();
  /* the script's own time on the kit's part of the frame (the board twin's painting left out) */
  st.js[st.ji++%240]=performance.now()-j1;
  if(st.frames%20===0)hud();
}
const BLACK=[0,0,0,1];
function recent(n){
  const k=Math.min(n,st.gi,240),g=[],w=[];
  for(let i=0;i<k;i++){const j=(st.gi-1-i+240)%240;g.push(st.gaps[j]);const x=st.works[j];if(x>=0)w.push(x);}
  return {g,w};
}
function stats(n){
  const {g,w}=recent(n);if(!g.length)return {fps:0,p95:0,work:0};
  const sum=g.reduce((a,b)=>a+b,0),s=g.slice().sort((a,b)=>a-b);
  let js=0;const k=Math.min(n,st.ji,240);for(let i=0;i<k;i++)js+=st.js[(st.ji-1-i+240)%240];
  return {fps:1000*g.length/sum,p95:s[Math.min(s.length-1,Math.floor(s.length*0.95))],work:w.length?w.reduce((a,b)=>a+b,0)/w.length:0,long:g.filter(x=>x>50).length,js:k?js/k:0};
}
function hud(){
  const s=stats(60),r=kit.report();
  $('meter').textContent=Math.round(s.fps)+' fps · p95 '+s.p95.toFixed(0)+' ms · page '+s.work.toFixed(1)+' ms'+(r.frameGpuMs>=0?' · GPU '+r.frameGpuMs.toFixed(1)+' ms':'');
}

/* ---- the phone measurement: each block at rising loads over the board, 1 s to settle and 2.5 s measured a step ---- */
const ALL_STEPS=[
  ['b','board alone',{}],
  ['p1','1,000 particles',{p:1000}],['p2','2,000 particles',{p:2000}],['p4','4,000 particles',{p:4000}],['p8','8,000 particles',{p:8000}],['p16','16,000 particles',{p:16000}],
  ['l4','4 spotlights',{l:4}],['l8','8 spotlights',{l:8}],['l16','16 spotlights',{l:16}],
  ['g','glow (with 2,000 particles)',{p:2000,g:1}],['g0','2,000 particles, no glow',{p:2000}],
  ['pg','grade pass',{post:'grade'}],['pm','grade as a multiply',{mul:1}],['pw','ripple and haze pass',{post:'warp'}],['pz','zoom punch pass',{post:'zoom'}],
  ['n','Night show',{scene:'night'}],
  ['all','everything (4,000 particles, 8 lights, glow, ripple)',{p:4000,l:8,g:1,post:'warp'}],
];
/* ?steps=b,n runs only those steps (the lab's own runs; the phone round runs them all) */
const STEPS=Q.get('steps')?ALL_STEPS.filter(x=>Q.get('steps').split(',').includes(x[0])):ALL_STEPS;
const bench={on:false,i:-1,t:0,rows:[],
  start(){
    if(this.on)return;
    this.on=true;this.i=-1;this.rows=[];this.next(performance.now());
    $('benchbtn').disabled=true;$('result').hidden=false;$('result').textContent='Measuring. Keep the screen on and do not touch it (about a minute).';
  },
  apply(o){
    reset();
    const W=board.W,H=board.H;
    if(o.p){
      /* half confetti on the normal blend, half sparkles added, each on a loop: the load stays the same all step */
      conf.loop(K.PRESETS.confetti,W/2,H*0.55,{n:o.p/2,box:[W,H*0.5],angle:-PI/2,spread:PI,speed:[20,120]});
      fx.loop(K.PRESETS.sparkles,W/2,H/2,{n:o.p/2,box:[W,H*0.8],life:[1,2]});
    }
    if(o.l)for(let i=0;i<o.l;i++)lights.add({kind:'cone',x:W*(0.1+0.8*(i%4)/3),y:-80,angle:(i%2?0.3:-0.3),reach:H*1.05,spread:0.14,soft:0.3,width:10,intensity:0.18,color:0xfff0d2,sweep:[0.2,0.4,i]});
    if(o.g){glow.add(fx);}
    if(o.post)post.force=o.post;
    if(o.mul)post.grade({exposure:0.985,vignette:0.35,warmth:-0.15});
    if(o.scene)SETUP[o.scene]();
  },
  next(now){
    this.i++;
    if(this.i>=STEPS.length){this.finish();return;}
    this.apply(STEPS[this.i][2]);this.t=now;this.mark=-1;kit.timer.reset();
    $('caption').textContent='Measuring '+(this.i+1)+' of '+STEPS.length+': '+STEPS[this.i][1];
  },
  /* each step settles for a second, then measures for 2.5 s. With GPU timing on, the settling lasts until the GPU has
     answered for this step's own frames (at most 4 s) and the measuring until it has answered for the measured ones
     (at most 6 s): the cloud's software GPU runs seconds behind after a heavy step. */
  tick(now){
    const el=now-this.t;
    if(this.mark<0&&el>=1000&&(!kit.timing||kit.timer.ms('frame')>=0||el>=4000)){this.mark=st.gi;this.tm=now;kit.timer.reset();}
    if(this.mark>=0&&now-this.tm>=2500&&(!kit.timing||kit.timer.ms('frame')>=0||now-this.tm>=6000)){
      const n=st.gi-this.mark,s=stats(n),r=kit.report(),g=r.frameGpuMs>=0?r.frameGpuMs:-1;
      this.rows.push({id:STEPS[this.i][0],name:STEPS[this.i][1],fps:s.fps,p95:s.p95,work:s.work,js:s.js,long:s.long,gpu:kit.timing?g:-1});
      this.next(now);
    }
  },
  finish(){
    this.on=false;reset();$('benchbtn').disabled=false;
    const R=this.rows,f=x=>Math.round(x.fps),code='HK1 '+(out.gl===2?'g2':'g1')+(kit.instancing?'i':'')+(kit.timing&&kit.timer.on?'t':'')+' '+out.size+'@'+out.dpr+' '+R.map(x=>x.id+f(x)+'/'+Math.round(x.p95)+(x.gpu>=0?'/'+x.gpu.toFixed(1):'')).join(' ');
    out.bench={code,rows:R,gpu:out.gpu};
    const holds=(ids)=>{let best='none';for(const id of ids){const r=R.find(x=>x.id===id);if(r&&r.fps>=57.5&&r.p95<=20)best=r.name;}return best;};
    $('result').textContent=code+'\n\nHolds 60 here: particles up to '+holds(['p1','p2','p4','p8','p16'])+'; lights up to '+holds(['l4','l8','l16'])+'.\n'+out.gpu;
    $('caption').textContent='Done. A screenshot of this page carries every number.';
    play('today');
  },
};

function ui(){
  $('chips').innerHTML=SCENES.map(s=>'<button type="button" data-id="'+s.id+'" aria-pressed="false">'+s.name+'</button>').join('');
  $('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!bench.on)play(b.dataset.id);});
  $('rm').checked=kit.reduceMotion;
  $('rm').addEventListener('change',()=>{kit.reduceMotion=$('rm').checked;play(scene.s.id);});
  $('benchbtn').addEventListener('click',()=>bench.start());
}

(async()=>{
  try{
    await boot();ui();
    play(Q.get('scene')||'today');
    if(STEPPED){let v=0;window.__step=ms=>{v+=ms;frame(v);};window.__play=id=>play(id);$('meter').hidden=true;out.done=true;}
    else requestAnimationFrame(frame);
    if(Q.get('bench')==='1')setTimeout(()=>bench.start(),1500);
    const lab=+Q.get('lab');
    if(lab>0){
      /* the cloud lab's reading of one scene: frames, their gaps, the page's work, the kit's counts and GPU times */
      setTimeout(()=>kit.timer.reset(),Math.min(1500,lab*400));
      setTimeout(()=>{const s=stats(240);out.lab={scene:scene.s.id,fps:s.fps,p95:s.p95,work:s.work,report:kit.report(),live:[conf.live(),fx.live(),amb.live()]};out.done=true;},lab*1000);
    }
    if(Q.get('bench')==='1'){const iv=setInterval(()=>{if(out.bench){clearInterval(iv);out.done=true;}},500);}
  }catch(e){
    out.err=String(e&&e.stack||e);
    $('caption').textContent='Could not start: '+(e&&e.message||e);
  }
})();
})();
