

























(function(){
'use strict';
const modules=globalThis.__HYPE_RIVALS_ROUTE_MODULES__||(globalThis.__HYPE_RIVALS_ROUTE_MODULES__={});
modules.gpu=function install(app){





const ENGINE_VERSION='8.23.0';
const ENGINE_PATH='/js/vendor/pixi-8.23.0.min.js?v=1';
const ENGINE_TIMEOUT_MS=20000;




























const ENGINE_AGAIN_MS=Object.freeze([1000,3000,8000]),ENGINE_AWAY_TRIES=4,ENGINE_ASK_MS=5000;
function engineTimes(){
  let t=null;
  try{t=globalThis.__HYPE_RIVALS_TEST_HOOKS__===true?globalThis.__HR_TEST_ENGINE_TIMES__:null;}catch(_){t=null;}
  const ms=(v,d)=>Number(v)>0?Number(v):d;
  return {timeout:ms(t?.timeout,ENGINE_TIMEOUT_MS),again:Array.isArray(t?.again)?t.again.map(v=>Math.max(0,Number(v)||0)):ENGINE_AGAIN_MS,ask:ms(t?.ask,ENGINE_ASK_MS)};
}

function pageAway(){try{return document.visibilityState==='hidden';}catch(_){return false;}}
function pageShown(){
  if(!pageAway())return Promise.resolve();
  return new Promise(resolve=>{
    const shown=()=>{if(pageAway())return;try{document.removeEventListener('visibilitychange',shown);}catch(_){}resolve();};
    try{document.addEventListener('visibilitychange',shown);}catch(_){resolve();}
  });
}

function enginePause(ms){
  return new Promise(resolve=>{
    let timer=0;
    const done=()=>{clearTimeout(timer);try{globalThis.removeEventListener('online',done);}catch(_){}resolve();};
    timer=setTimeout(done,ms);
    try{globalThis.addEventListener('online',done);}catch(_){}
  });
}



function engineOriginAnswers(src,ms){
  return new Promise(resolve=>{
    let done=false,ctl=null,timer=0;
    const end=answered=>{if(done)return;done=true;clearTimeout(timer);resolve(answered===true);};
    timer=setTimeout(()=>{try{ctl?.abort();}catch(_){}end(false);},ms);
    try{
      ctl=typeof AbortController==='function'?new AbortController():null;
      const own=String(globalThis.location?.origin||''),same=!!own&&src.slice(0,own.length+1)===own+'/';
      fetch(src,{method:'HEAD',cache:'no-store',mode:same?'same-origin':'no-cors',credentials:'omit',...(ctl?{signal:ctl.signal}:{})})
        .then(answer=>end(answer.type==='opaque'||answer.status<500),()=>end(false));
    }catch(_){end(false);}
  });
}
function assetOrigin(){
  try{
    const bridge=globalThis.HypeRivalsNativeBridge,kind=String(bridge?.kind||'');
    if(kind==='ios'||kind==='android'){const o=String(bridge?.apiOrigin||'').trim();if(o)return o.endsWith('/')?o.slice(0,-1):o;}
  }catch(_){}
  return String(globalThis.location?.origin||'');
}
function engine(){const P=globalThis.HypeRivalsPixi;return P&&P.VERSION===ENGINE_VERSION?P:null;}
let engineLoad=null,engineRefused=false;














const ENGINE_WIRE_BYTES=75000,ENGINE_HOLD_MS=500;
function pageLinkRate(){
  const s=[];
  try{
    const origin=String(globalThis.location?.origin||'');
    for(const e of globalThis.performance.getEntriesByType('resource')){
      if(!e||typeof e.name!=='string'||!origin||e.name.slice(0,origin.length)!==origin)continue;
      if(!/^\/(?:js|css)\//.test(e.name.slice(origin.length)))continue;
      const b=e.encodedBodySize,t0=e.responseStart,t1=e.responseEnd;
      if(!(e.transferSize>0)||!(b>=LINK_MIN_BYTES)||!(t0>0)||!(t1>t0))continue;
      s.push([t0,t1,b]);
    }
  }catch(_){return 0;}
  s.sort((a,b)=>a[0]-b[0]);
  let bytes=0,ms=0,end=-Infinity;
  for(const [a,b,n] of s){bytes+=n;if(a>=end){ms+=b-a;end=b;}else if(b>end){ms+=b-end;end=b;}}
  return ms>=LINK_MIN_MS?bytes/ms:0;
}
function engineLink(){
  let r=0,from='none';
  try{
    const t=globalThis.__HYPE_RIVALS_TEST_HOOKS__===true?Number(globalThis.__HR_TEST_LINK_RATE__):NaN;
    if(t>0){r=t;from='test';}
    else{linkWatch();r=linkRate();if(r>0)from='art';else{r=pageLinkRate();if(r>0)from='page';}}
  }catch(_){r=0;}
  if(!(r>0)||!Number.isFinite(r)){r=0;from='none';}
  return {rate:Math.round(r*10)/10,from,slow:r>0&&ENGINE_WIRE_BYTES/r>ENGINE_HOLD_MS};
}
function engineHold(hold){
  if(typeof hold!=='function')return null;
  
  if(engineKept())return null;
  const link=engineLink();
  if(!link.slow)return null;
  let p=null;try{p=hold({rate:link.rate,from:link.from});}catch(_){p=null;}
  return p&&typeof p.then==='function'?Promise.resolve(p).then(()=>{},()=>{}):null;
}





















function engineLowOk(){
  try{return !/^(?:slow-2g|2g|3g)$/.test(String(globalThis.navigator?.connection?.effectiveType||''));}catch(_){return true;}
}
function enginePriority(first,soon){
  let s=false;try{s=typeof soon==='function'&&soon()===true;}catch(_){s=false;}
  return first&&!s&&engineLowOk()?'low':'high';
}










const ENGINE_KEPT_KEY='hr_engine_kept',ENGINE_KEPT_DAYS=6,DAY_MS=86400000;
function engineKept(){
  try{
    const kept=JSON.parse(globalThis.localStorage?.getItem(ENGINE_KEPT_KEY)||'null');
    const days=Math.floor(Date.now()/DAY_MS)-Number(kept?.day);
    return !!kept&&kept.at===assetOrigin()+ENGINE_PATH&&days>=0&&days<=ENGINE_KEPT_DAYS;
  }catch(_){return false;}
}
function engineKeep(){
  try{globalThis.localStorage?.setItem(ENGINE_KEPT_KEY,JSON.stringify({at:assetOrigin()+ENGINE_PATH,day:Math.floor(Date.now()/DAY_MS)}));}catch(_){}
}









let engineBytes=false;
function startingAt(){
  try{const stage=StageApi.page();if(stage.settled||!stage.started)return '';return engine()||engineBytes?'steps':'fetch';}catch(_){return '';}
}





function loadEngine(step,hold,soon){
  const ready=engine();
  if(ready)return Promise.resolve(ready);
  if(engineLoad)return engineLoad;
  const src=assetOrigin()+ENGINE_PATH,head=document.head||document.documentElement;
  const times=engineTimes(),askedAt=Date.now();
  let settled=true;try{settled=document.readyState==='complete';}catch(_){settled=true;}
  const fail=(code,away)=>{const e=new Error(code);e.code=code;e.away=away===true;return e;};
  

  const watch=late=>{
    let away=pageAway(),timer=0;
    const arm=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(pageAway())arm();else late();},times.timeout);};
    const turn=()=>{if(pageAway())away=true;else arm();};
    try{document.addEventListener('visibilitychange',turn);}catch(_){}
    arm();
    return ()=>{clearTimeout(timer);try{document.removeEventListener('visibilitychange',turn);}catch(_){}return away||pageAway();};
  };
  

  const fetched=(at,priority)=>new Promise((resolve,reject)=>{
    const l=document.createElement('link');
    let done=false,seen=null;
    const end=error=>{if(done)return;done=true;const away=seen();l.onload=l.onerror=null;try{l.remove();}catch(_){}if(error)reject(fail(error,away));else resolve();};
    seen=watch(()=>end('engine_timeout'));
    l.onload=()=>end(null);l.onerror=()=>end('engine_load');
    l.rel='preload';l.as='script';try{l.fetchPriority=priority;}catch(_){}l.href=at;
    head.appendChild(l);
  });
  const run=(at,priority)=>new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    let done=false,seen=null;
    const finish=error=>{
      if(done)return;done=true;const away=seen();s.onload=s.onerror=null;
      const P=engine();
      if(P){engineKeep();resolve(P);return;}
      try{s.remove();}catch(_){}
      reject(fail(error||'engine_generation',away));
    };
    seen=watch(()=>finish('engine_timeout'));
    s.onload=()=>finish(null);s.onerror=()=>finish('engine_load');
    s.async=true;try{s.fetchPriority=priority;}catch(_){}s.src=at;
    head.appendChild(s);
  });
  
  const ran=(at,priority)=>run(at,priority).catch(error=>{try{error.downloaded=true;}catch(_){}throw error;});
  

  const asks=(at,bare)=>{const priority=enginePriority(bare,soon);return fetched(at,priority).then(()=>{engineBytes=true;return step();}).then(()=>ran(at,priority));};
  const once=typeof step==='function'?(at,first,bare)=>{const h=first?engineHold(hold):null;return h?h.then(()=>asks(at,bare)):asks(at,bare);}:(at,first,bare)=>run(at,enginePriority(bare,soon));
  

  const tries=async()=>{
    let asked=0,counted=0,spared=0,hidden=false;
    for(;;){
      
      const had=asked?engine():null;
      if(had)return had;
      const bare=!asked&&!engineRefused,at=bare?src:src+'&again='+askedAt.toString(36)+'-'+asked;
      asked++;
      try{return await once(at,asked===1,bare);}
      catch(error){
        const code=error?.code;
        if(code==='engine_generation'||code==='engine_unneeded')throw error;
        if(bare)engineRefused=true;
        const cut=error?.away===true;
        if(cut)hidden=true;
        if(cut&&spared<ENGINE_AWAY_TRIES)spared++;
        else if(++counted>times.again.length){
          await pageShown();
          const answers=await engineOriginAnswers(src,times.ask);
          let offline=false;try{offline=navigator.onLine===false;}catch(_){offline=false;}
          try{error.moduleWait={ms:Date.now()-askedAt,settled,hidden,offline,downloaded:error.downloaded===true,unreached:!answers,nonce:asked>1||!bare,tries:asked};}catch(_){}
          throw error;
        }
        else await enginePause(times.again[counted-1]);
        await pageShown();
      }
    }
  };
  engineLoad=tries();
  engineLoad.catch(()=>{engineLoad=null;});
  return engineLoad;
}





const STEP_WAIT_MS=2000,STEP_BUSY_MS=500;









let TEST_CTX=null;
function testContextsBegin(){
  if(TEST_CTX||typeof HTMLCanvasElement==='undefined')return;
  const proto=HTMLCanvasElement.prototype,real=proto.getContext,seen=[];
  const st={real,seen,on:true,ours:null};
  st.ours=function(type,...rest){
    const ctx=real.call(this,type,...rest);
    try{if(st.on&&ctx&&/webgl/i.test(String(type))&&!this.isConnected&&!(this.width>0)&&!(this.height>0))seen.push(ctx);}catch(_){}
    return ctx;
  };
  try{proto.getContext=st.ours;TEST_CTX=st;}catch(_){}
}
function testContextsEnd(){
  const st=TEST_CTX;if(!st)return 0;
  TEST_CTX=null;st.on=false;
  try{if(HTMLCanvasElement.prototype.getContext===st.ours)HTMLCanvasElement.prototype.getContext=st.real;}catch(_){}
  let n=0;
  for(const ctx of st.seen){try{if(!ctx.isContextLost()){ctx.getExtension('WEBGL_lose_context')?.loseContext();n++;}}catch(_){}}
  st.seen.length=0;
  return n;
}















const STEP_SOON_MS=50;
const STEP_WAITS=new Set();
function stepsSoon(){for(const again of [...STEP_WAITS]){try{again();}catch(_){}}}







let STEP_RUSH=false;
function stepsNow(){STEP_RUSH=true;stepsSoon();}
function idleStep(busy,waitMs=STEP_WAIT_MS){
  return new Promise(resolve=>{
    let turn=0,timer=0,idle=0;
    const wait=()=>{let v=NaN;try{v=Number(typeof waitMs==='function'?waitMs():waitMs);}catch(_){v=NaN;}return v>0?v:STEP_WAIT_MS;};
    
    const go=t=>{
      if(t!==turn)return;
      let b=false;try{b=typeof busy==='function'&&busy()===true;}catch(_){b=false;}
      if(b){timer=setTimeout(ask,STEP_BUSY_MS);return;}
      turn=-1;STEP_WAITS.delete(ask);resolve();
    };
    const ask=()=>{
      if(turn<0)return;
      const t=++turn;
      clearTimeout(timer);timer=0;
      try{if(idle&&typeof cancelIdleCallback==='function')cancelIdleCallback(idle);}catch(_){}
      idle=0;
      
      if(STEP_RUSH){timer=setTimeout(()=>{timer=0;go(t);},0);return;}
      try{if(typeof requestIdleCallback==='function'){idle=requestIdleCallback(()=>{idle=0;go(t);},{timeout:wait()});return;}}catch(_){}
      requestAnimationFrame(()=>setTimeout(()=>go(t),0));
    };
    STEP_WAITS.add(ask);
    ask();
  });
}

































const LINK_AHEAD=true,LINK_AHEAD_POLL_MS=20,LINK_AHEAD_MAX_MS=30000;




















const LINK_AHEAD_GROUP_MS=300,LINK_TIMED_EXACT_MS=2,LINK_TIMED_DOWN=0.8;


function linkTurnOpen(options){
  try{return !pageAway()&&options?.busy?.()!==true;}catch(_){return false;}
}

function linkChars(p){try{return String(p?.vertex||'').length+String(p?.fragment||'').length;}catch(_){return 0;}}
function linkAheadUa(ua){const s=String(ua||'');return !/\biP(?:hone|ad|od)\b/.test(s)&&/\b(?:Headless)?Chrom(?:e|ium)\/\d/.test(s);}
function linkAheadOn(local){
  try{return switchOn(LINK_AHEAD&&!APPLE_WEBKIT&&linkAheadUa(globalThis.navigator?.userAgent),globalThis.__PARK_LINK_AHEAD__,local);}
  catch(_){return false;}
}


const LINK_ES3_VERTEX=/^[ \t]*#[ \t]*version[ \t]+300[ \t]+es[ \t]*$/m;



const LINK_ATTRIBUTE=/^[ \t]*(?:in|attribute)[ \t]+(?:(?:highp|mediump|lowp)[ \t]+)?[A-Za-z_]\w*[ \t]+([A-Za-z_]\w*)[ \t]*;/gm;
function linkAttributes(vertex){
  const names=new Set();
  for(const m of String(vertex||'').matchAll(LINK_ATTRIBUTE))if(!m[1].startsWith('gl_'))names.add(m[1]);
  return [...names].sort((x,y)=>x>y?1:-1);
}


function linkUnasked(made,asked,max){
  const out=[],taken=new Set(asked);
  let at=asked.length;
  for(const n of made)if(!taken.has(n)&&at<max)out.push([at++,n]);
  return out;
}
function linkMaxAttribs(gl){try{return gl.getParameter(gl.MAX_VERTEX_ATTRIBS)||8;}catch(_){return 8;}}

const LINK_TAKE_CALLS=Object.freeze(['createShader','shaderSource','compileShader','createProgram','attachShader','linkProgram','bindAttribLocation']);

















const REND=Object.freeze(['webgl2','webgl1','webgpu','canvas']);
const WHY=Object.freeze(['off','kill','test','share','family','nogl','software','engine','late','lost','override']);
const SERVER_WHY=Object.freeze(['off','kill','test','share']);
const OVERRIDES=Object.freeze(['canvas','gpu','webgl2','webgl1','webgpu']);
function familyListed(list,family){
  const f=String(family||'').trim().toLowerCase();
  if(!f)return false;
  for(const entry of String(list||'').split(','))if(entry.trim().toLowerCase()===f)return true;
  return false;
}


function serverPlan(server){
  const s=server&&typeof server==='object'?server:null;
  const why=s&&SERVER_WHY.includes(s.why)?s.why:'off';
  return {gpu:s?.surface==='gpu'&&why!=='kill'&&why!=='off',why:s?.surface==='gpu'?why:(why==='kill'||why==='share'?why:'off'),
    webgpu:String(s?.webgpu||''),canvas:String(s?.canvas||''),scale:String(s?.scale||''),lighter:String(s?.lighter||''),
    
    storm:String(s?.storm||''),
    
    celebrate:s?.surface==='gpu'&&why!=='kill'&&why!=='off'&&s?.celebrate==='1'};
}





const SCALE_MIN=0.5;
function scaleFor(list,family){
  const f=String(family||'').trim().toLowerCase();
  if(!f)return 1;
  for(const entry of String(list||'').split(',')){
    const at=entry.indexOf('=');
    if(at<0||entry.slice(0,at).trim().toLowerCase()!==f)continue;
    const text=entry.slice(at+1).trim();
    if(!/^(\d+(\.\d*)?|\.\d+)$/.test(text))continue;
    return Math.min(1,Math.max(SCALE_MIN,Number(text)));
  }
  return 1;
}



function stepFor(list,family){return familyListed(list,family)||familyListed(list,'all')?'lighter':'';}










function densityOf(dpr,share){
  const d=Number(dpr)>0?Number(dpr):1,s=Number(share);
  if(!(s>0&&s<1))return d;
  if(d*s<=1)return d>1?1:d;
  let k=Math.max(1,Math.round(d*s*4)/4);
  while(k<=d/2)k+=0.25;
  return k<d?k:d;
}










function loopbackScheme(scheme){
  const s=String(scheme===undefined?globalThis.location?.protocol||'':scheme).toLowerCase();
  return s==='http:'||s==='https:';
}
function loopbackHost(host,scheme){
  if((host===undefined||scheme!==undefined)&&!loopbackScheme(scheme))return false;
  const h=String(host===undefined?globalThis.location?.hostname||'':host).toLowerCase();
  return h==='localhost'||h.endsWith('.localhost')||/^127\.\d+\.\d+\.\d+$/.test(h)||h==='::1'||h==='[::1]';
}
function overrideFor(server,override,local){
  const o=OVERRIDES.includes(override)?override:null;
  if(!o||o==='canvas')return o;
  return (local===undefined?loopbackHost():local===true)||serverPlan(server).gpu?o:null;
}

function decide(server,override,local){
  const o=overrideFor(server,override,local);
  if(o==='canvas')return {rend:'canvas',why:'override',scale:1,step:''};
  if(o)return null;
  const plan=serverPlan(server);
  if(!plan.gpu)return {rend:'canvas',why:plan.why,scale:1,step:''};
  return null;
}





function choose(server,caps,override,local){
  const early=decide(server,override,local);
  if(early)return early;
  const answer=pickRenderer(server,caps,override,local),plan=serverPlan(server),family=caps?.family;
  return {rend:answer.rend,why:answer.why,scale:plan.gpu&&answer.rend!=='canvas'?scaleFor(plan.scale,family):1,
    step:plan.gpu?stepFor(plan.lighter,family):''};
}
function pickRenderer(server,caps,override,local){
  const c=caps||{},o=overrideFor(server,override,local);
  if(o){
    if(o==='webgpu'&&c.webgpu)return {rend:'webgpu',why:'override'};
    if(o!=='webgl1'&&c.webgl2)return {rend:'webgl2',why:'override'};
    if(c.webgl1)return {rend:'webgl1',why:'override'};
    return {rend:'canvas',why:'nogl'};
  }
  const plan=serverPlan(server);
  if(familyListed(plan.canvas,c.family))return {rend:'canvas',why:'family'};
  if(c.webgpu&&familyListed(plan.webgpu,c.family))return {rend:'webgpu',why:plan.why};
  if(c.webgl2)return {rend:'webgl2',why:plan.why};
  if(c.webgl1)return {rend:'webgl1',why:plan.why};
  return {rend:'canvas',why:c.software?'software':'nogl'};
}


function labOverride(){
  try{const v=new URLSearchParams(globalThis.location?.search||'').get('renderer');if(OVERRIDES.includes(v))return v;}catch(_){}
  try{const v=globalThis.localStorage?.getItem('hr_renderer');if(OVERRIDES.includes(v))return v;}catch(_){}
  return null;
}


function labScale(local){
  if(!(local===undefined?loopbackHost():local===true))return null;
  let v=null;
  try{v=new URLSearchParams(globalThis.location?.search||'').get('renderer_scale');}catch(_){}
  if(v===null)try{v=globalThis.localStorage?.getItem('hr_renderer_scale');}catch(_){}
  const text=String(v===null?'':v).trim();
  if(!/^(\d+(\.\d*)?|\.\d+)$/.test(text))return null;
  return Math.min(1,Math.max(SCALE_MIN,Number(text)));
}
function rendererString(gl){
  try{const ext=gl.getExtension('WEBGL_debug_renderer_info');return String(gl.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:gl.RENDERER)||'');}
  catch(_){return '';}
}


function familyOf(renderer){
  try{const f=globalThis.HypeRivalsGpu?.family;if(typeof f==='function'){const v=f(renderer);if(typeof v==='string'&&v)return v;}}catch(_){}
  return 'other';
}
const MatchRenderer=Object.freeze({REND,WHY,OVERRIDES,decide,choose,overrideFor,loopbackHost,familyListed,scaleFor,stepFor,
  labOverride,labScale,familyOf,prefetch,fits,hold,memoryWarning,pageLost,openingUrls});





let SCRATCH_X=null;
function scratch(){
  if(!SCRATCH_X){const c=document.createElement('canvas');c.width=c.height=1;SCRATCH_X=c.getContext('2d');}
  return SCRATCH_X;
}
const COLOURS=new Map();
const COLOUR_CACHE_MAX=1024;





function backdropOf(root){
  let r=0,g=0,b=0,a=0;
  try{
    for(let e=root;e&&e.nodeType===1&&a<0.998;e=e.parentElement){
      const c=parseColour(getComputedStyle(e).backgroundColor);
      if(!c||!(c.a>0))continue;
      const k=(1-a)*Math.min(1,c.a);r+=k*c.r;g+=k*c.g;b+=k*c.b;a+=k;
    }
  }catch(_){}
  const k=1-a;
  return (Math.round(r+k*255)<<16)|(Math.round(g+k*255)<<8)|Math.round(b+k*255);
}
function parseColour(value){
  const key=String(value);
  let hit=COLOURS.get(key);
  if(hit)return hit;
  const x=scratch();
  x.fillStyle='#000001';x.fillStyle=key;
  const norm=x.fillStyle;
  if(norm==='#000001'&&key.trim().toLowerCase()!=='#000001'){
    x.fillStyle='#000002';x.fillStyle=key;
    if(x.fillStyle==='#000002')return null;
  }
  let r=0,g=0,b=0,a=1;
  if(norm[0]==='#'){r=parseInt(norm.slice(1,3),16);g=parseInt(norm.slice(3,5),16);b=parseInt(norm.slice(5,7),16);}
  else{const m=/rgba?\(([^)]*)\)/.exec(norm);if(m){const p=m[1].split(',').map(Number);r=p[0]|0;g=p[1]|0;b=p[2]|0;a=p.length>3?+p[3]:1;}}
  


  a=Math.round(a*255)/255;
  hit={norm,r,g,b,a};
  if(COLOURS.size>=COLOUR_CACHE_MAX)COLOURS.delete(COLOURS.keys().next().value);
  COLOURS.set(key,hit);
  return hit;
}

function packPremultiplied(c,alpha){
  const A=Math.max(0,Math.min(1,c.a*alpha));
  const r=Math.round(c.r*A),g=Math.round(c.g*A),b=Math.round(c.b*A),a=Math.round(255*A);
  return (r|(g<<8)|(b<<16)|(a<<24))>>>0;
}
function packAlpha(alpha){const a=Math.round(255*Math.max(0,Math.min(1,alpha)));return (a|(a<<8)|(a<<16)|(a<<24))>>>0;}






const OFFSCREEN_VERSION=new WeakMap();
const MUTATORS=['clearRect','fillRect','strokeRect','fill','stroke','drawImage','putImageData','fillText','strokeText','reset','drawFocusIfNeeded'];













function bumpVersion(canvas){
  const v=OFFSCREEN_VERSION.get(canvas)||0,r=canvas.__hrDrawn;
  if(r)keepDrawn(canvas,r,v);
  OFFSCREEN_VERSION.set(canvas,v+1);
}
function drawnLive(r,v){const L=r.ref.layer;return r.v===v&&L!==null&&L.list===r.list&&L.n>0&&!L.surface.disposed;}
function noteDrawn(canvas,L){
  const v=OFFSCREEN_VERSION.get(canvas);
  if(v===undefined)return;
  let r=canvas.__hrDrawn;
  if(r&&r.ref===L.ref){
    if(r.list===L.list&&r.v===v)return;
    

    r.list=L.list;r.v=v;
    for(let p=r;p.next;){if(drawnLive(p.next,v))p=p.next;else p.next=p.next.next;}
    return;
  }
  let keep=null;
  for(;r;r=r.next)if(r.ref!==L.ref&&drawnLive(r,v))keep={ref:r.ref,list:r.list,v,next:keep};
  canvas.__hrDrawn={ref:L.ref,list:L.list,v,next:keep};
}
function keepDrawn(canvas,r,v){
  canvas.__hrDrawn=null;
  let copy=null;
  for(;r;r=r.next){
    if(!drawnLive(r,v))continue;
    const L=r.ref.layer;
    if(!copy){
      try{
        copy=versionedCanvas(canvas.width,canvas.height);
        copy.getContext('2d',IN_MEMORY.has(canvas)?{willReadFrequently:true}:undefined).drawImage(canvas,0,0);
      }catch(error){L.stage._fault(error);return;}
      L.stage.stats.kept++;
    }
    for(let i=0;i<L.n;i++)if(L.srcs[i]===canvas)L.srcs[i]=copy;
    L.changed=true;L.stage.invalidate();
  }
}
function versionedCanvas(w,h){
  const c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));
  OFFSCREEN_VERSION.set(c,1);
  
  c.__hrDrawn=null;
  const proto=HTMLCanvasElement.prototype,wd=Object.getOwnPropertyDescriptor(proto,'width'),hd=Object.getOwnPropertyDescriptor(proto,'height');
  
  Object.defineProperty(c,'width',{configurable:true,get(){return wd.get.call(this);},set(v){bumpVersion(this);wd.set.call(this,v);}});
  Object.defineProperty(c,'height',{configurable:true,get(){return hd.get.call(this);},set(v){bumpVersion(this);hd.set.call(this,v);}});
  const getContext=proto.getContext;
  let asked=false;
  c.getContext=function(type,attrs){
    
    if(!asked){asked=true;if(type==='2d'&&attrs&&attrs.willReadFrequently===true)IN_MEMORY.add(c);}
    const ctx=getContext.call(this,type,attrs);
    if(ctx&&type==='2d'&&!ctx.__hrVersioned){
      ctx.__hrVersioned=true;
      for(const name of MUTATORS){
        const fn=ctx[name];
        if(typeof fn!=='function')continue;
        ctx[name]=function(){bumpVersion(c);return fn.apply(this,arguments);};
      }
    }
    return ctx;
  };
  return c;
}



const CanvasSurface=Object.freeze({
  kind:'canvas',
  context(canvas,attrs){return canvas.getContext('2d',attrs);},
  offscreen(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;},
  band(){return null;},
  
  deckPath(){return '';},
  deck(){return '';},
  deckInfo(){return null;},
  
  sheet(){return null;},
  
  linkRate(){return 0;},
  
  keep(){},
  
  frameCopies(){return null;},
  frameCopy(){return null;},
  
  animate(){return null;},
  release(){},
  
  byParts(){},
  dispose(){},
  can(){return true;},
});








const OP_STRIDE=25;




const K_IMAGE=1,K_FILL=2,K_SHAPE=3,K_TEXT=4;




const XS=18;

const HATCH_GRID=16;

const V_PLAIN=0,V_MASK=1,V_SOLID=2,V_GRAD=3,V_EDGESUM=4,V_NOCLIP=5,V_COPY=6;




const ALL_COMPOSITES=new Set(['source-over','lighter','destination-out','source-atop','destination-over','xor','source-in','source-out',
  'destination-in','destination-atop','copy','multiply','screen','overlay','darken','lighten','color-dodge','color-burn','hard-light',
  'soft-light','difference','exclusion','hue','saturation','color','luminosity']);
const COMPOSITE_NAMES=[...ALL_COMPOSITES];
const COMPOSITES=Object.freeze(Object.fromEntries(COMPOSITE_NAMES.map((name,i)=>[name,i])));
const BLEND_MODES=['normal','add','erase','hr-source-atop','hr-destination-over','hr-xor'];
const BLENDED=BLEND_MODES.length;

const COMP_OUT=COMPOSITES['destination-out'];
const COMP_LIGHTER=COMPOSITES['lighter'];







const PAINTER_DRAWS=new Set(['drawImage','fillRect','fill(rect)','clip(rect)','clearRect(all)','clearRect(part)','fill','fill(path)',
  'fill(Path2D)','stroke','strokeRect','clip','clip(path)','clip(rects)','clip(Path2D)','setLineDash','gradient','pattern','fillText',
  'strokeText','measureText','shadow','filter',...COMPOSITE_NAMES]);
const QUALITY=Object.freeze({low:0,medium:1,high:2});
const QUALITY_NAMES=['low','medium','high'];
const CLIP_MAX=16;

const BLACK=Object.freeze({norm:'#000000',r:0,g:0,b:0,a:1});
function newState(){
  return {a:1,b:0,c:0,d:1,e:0,f:0,alpha:1,op:'source-over',smooth:true,quality:'low',
    fill:'#000000',fillC:BLACK,fillG:null,stroke:'#000000',strokeC:BLACK,strokeG:null,lineWidth:1,lineCap:'butt',lineJoin:'miter',miterLimit:10,dash:[],dashOffset:0,
    shadowBlur:0,shadowColor:'rgba(0, 0, 0, 0)',shadowOffsetX:0,shadowOffsetY:0,font:'10px sans-serif',textAlign:'start',
    textBaseline:'alphabetic',direction:'inherit',filter:'none',clip:null};
}


function copyState(to,from){
  to.a=from.a;to.b=from.b;to.c=from.c;to.d=from.d;to.e=from.e;to.f=from.f;to.alpha=from.alpha;to.op=from.op;to.smooth=from.smooth;
  to.quality=from.quality;to.fill=from.fill;to.fillC=from.fillC;to.fillG=from.fillG;to.stroke=from.stroke;to.strokeC=from.strokeC;
  to.strokeG=from.strokeG;to.lineWidth=from.lineWidth;to.lineCap=from.lineCap;to.lineJoin=from.lineJoin;to.miterLimit=from.miterLimit;
  to.dash=from.dash;to.dashOffset=from.dashOffset;to.shadowBlur=from.shadowBlur;to.shadowColor=from.shadowColor;
  to.shadowOffsetX=from.shadowOffsetX;to.shadowOffsetY=from.shadowOffsetY;to.font=from.font;to.textAlign=from.textAlign;
  to.textBaseline=from.textBaseline;to.direction=from.direction;to.filter=from.filter;to.clip=from.clip;
  return to;
}

const CLEAR_ST={alpha:1,op:'destination-out',smooth:true,quality:'low',clip:null};
const IDENTITY=Object.freeze({a:1,b:0,c:0,d:1,e:0,f:0});
const HATCH_M={a:1,b:0,c:0,d:1,e:0,f:0};



function clipEdge(src,n,dst,ax,ay,bx,by,S){
  let m=0;
  const ex=bx-ax,ey=by-ay;
  for(let i=0;i<n;i++){
    const j=(i+1)%n,pi=i*S,pj=j*S;
    const si=ex*(src[pi+1]-ay)-ey*(src[pi]-ax),sj=ex*(src[pj+1]-ay)-ey*(src[pj]-ax);
    const inI=si>=0,inJ=sj>=0;
    if(inI){for(let q=0;q<S;q++)dst[m*S+q]=src[pi+q];m++;}
    if(inI!==inJ){
      const t=si/(si-sj);
      for(let q=0;q<S;q++)dst[m*S+q]=src[pi+q]+(src[pj+q]-src[pi+q])*t;
      m++;
    }
  }
  return m;
}


function makeClip(points){
  let n=points.length>>1;
  let area=0;
  for(let i=0;i<n;i++){const j=(i+1)%n;area+=points[2*i]*points[2*j+1]-points[2*j]*points[2*i+1];}
  const poly=new Float64Array(2*n);
  if(area<0){for(let i=0;i<n;i++){poly[2*i]=points[2*(n-1-i)];poly[2*i+1]=points[2*(n-1-i)+1];}}
  else poly.set(points.slice(0,2*n));
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  for(let i=0;i<n;i++){const x=poly[2*i],y=poly[2*i+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
  const axis=n===4&&((poly[1]===poly[3]&&poly[2]===poly[4]&&poly[5]===poly[7]&&poly[6]===poly[0])
    ||(poly[0]===poly[2]&&poly[3]===poly[5]&&poly[4]===poly[6]&&poly[7]===poly[1]));
  return {poly,n,x0,y0,x1,y1,axis,frame:n===4?clipFrame(poly):null};
}


function clipFrame(p){
  const Ax=p[2]-p[0],Ay=p[3]-p[1],Bx=p[6]-p[0],By=p[7]-p[1];
  const Cx=p[4]-p[6],Cy=p[5]-p[7],Dx=p[4]-p[2],Dy=p[5]-p[3];
  const la=Math.hypot(Ax,Ay),lb=Math.hypot(Bx,By);
  if(!(la>0&&lb>0))return null;
  if(Math.abs(Ax-Cx)>1e-6*la||Math.abs(Ay-Cy)>1e-6*la||Math.abs(Bx-Dx)>1e-6*lb||Math.abs(By-Dy)>1e-6*lb)return null;
  
  let nsx=-By/lb,nsy=Bx/lb;if(nsx*Ax+nsy*Ay<0){nsx=-nsx;nsy=-nsy;}
  let ntx=-Ay/la,nty=Ax/la;if(ntx*Bx+nty*By<0){ntx=-ntx;nty=-nty;}
  const w=nsx*Ax+nsy*Ay,h=ntx*Bx+nty*By;
  if(!(w>0&&h>0))return null;
  return {ox:p[0],oy:p[1],nsx,nsy,ntx,nty,w,h,slopes:packSlopes(Bx,By,Ax,Ay)};
}
const CLIP_A=new Float64Array(4*(CLIP_MAX+8)),CLIP_B=new Float64Array(4*(CLIP_MAX+8));
function intersectClips(outer,inner){
  if(!outer)return inner;
  if(outer.axis&&inner.axis){
    const x0=Math.max(outer.x0,inner.x0),y0=Math.max(outer.y0,inner.y0),x1=Math.min(outer.x1,inner.x1),y1=Math.min(outer.y1,inner.y1);
    return makeClip(x1>x0&&y1>y0?[x0,y0,x1,y0,x1,y1,x0,y1]:[0,0,0,0,0,0]);
  }
  let src=CLIP_A,dst=CLIP_B,n=inner.n;
  for(let i=0;i<n;i++){src[4*i]=inner.poly[2*i];src[4*i+1]=inner.poly[2*i+1];}
  for(let k=0;k<outer.n&&n>0;k++){
    const j=(k+1)%outer.n;
    n=clipEdge(src,n,dst,outer.poly[2*k],outer.poly[2*k+1],outer.poly[2*j],outer.poly[2*j+1],4);
    const t=src;src=dst;dst=t;
  }
  const pts=[];for(let i=0;i<Math.min(n,CLIP_MAX);i++)pts.push(src[4*i],src[4*i+1]);
  return makeClip(pts.length>=6?pts:[0,0,0,0,0,0]);
}






let SOURCE_BLEEDS=null;
function sourceBleeds(){
  if(SOURCE_BLEEDS!==null)return SOURCE_BLEEDS;
  SOURCE_BLEEDS=true;
  try{
    const src=document.createElement('canvas');src.width=2;src.height=1;
    const s=src.getContext('2d');s.fillStyle='#000';s.fillRect(0,0,1,1);s.fillStyle='#fff';s.fillRect(1,0,1,1);
    const dst=document.createElement('canvas');dst.width=4;dst.height=1;
    const d=dst.getContext('2d');d.imageSmoothingEnabled=true;d.drawImage(src,0,0,1,1,0,0,4,1);
    SOURCE_BLEEDS=d.getImageData(3,0,1,1).data[0]>16;
  }catch(_){}
  return SOURCE_BLEEDS;
}






const BLEEDS_KEY='hr_canvas_bleeds';
function askedOf(text){
  let h=0x811c9dc5;
  for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,0x01000193);}
  return (h>>>0).toString(16).padStart(8,'0');
}
function deviceBleeds(gl){
  if(SOURCE_BLEEDS!==null)return SOURCE_BLEEDS;
  const of=askedOf(String(globalThis.navigator?.userAgent||'')+'|'+rendererString(gl));
  try{const kept=JSON.parse(globalThis.localStorage?.getItem(BLEEDS_KEY)||'null');
    if(kept&&kept.of===of&&typeof kept.bleeds==='boolean'){SOURCE_BLEEDS=kept.bleeds;return SOURCE_BLEEDS;}}catch(_){}
  const bleeds=sourceBleeds();
  try{globalThis.localStorage?.setItem(BLEEDS_KEY,JSON.stringify({of,bleeds}));}catch(_){}
  return bleeds;
}
















const GRID_KEY='hr_gpu_grid',GRID_ASK=1,GRID_FINE=4096,GRID_N=145,GRID_LEAD=6,GRID_W=256,GRID_H=128;
let GPU_GRID=null;

function gridPut(x,G){const t=x*G,r=Math.round(t);return (r-t===0.5&&(r&1)===1?r-1:r)/G;}


function gridAt(way,j){return way===0?4*Math.floor(j/5)*GRID_W+16*(j%5)+2:(16*Math.floor(j/29)+2)*GRID_W+96+4*(j%29);}
function gridRead(px){
  const N=GRID_N,S=new Uint8Array(N+1);
  let grid=-1;
  for(let way=0;way<2;way++){
    let prev=0,steps=0,last=0,most=0;
    for(let j=0;j<N;j++){
      const a=4*gridAt(way,j);
      if(px[a+3]!==255)return 0;
      const r=px[a],d=Math.abs(r-prev),step=j>0&&Math.min(d,255-d)>=2;
      S[j]=step?1:0;prev=r;
      if(step){steps++;if(j-last>most)most=j-last;last=j;}
    }
    if(N-1-last>most)most=N-1-last;
    let g=0;
    if(steps>0&&most<=5)g=GRID_FINE;
    else for(let c=16;c<=256&&g===0;c*=2){
      const half=1024/c,period=2*half;
      let ties=0,fits=true;
      for(let t=GRID_LEAD+half-period*Math.floor((GRID_LEAD+half)/period);t<N-1&&fits;t+=period){
        if(t<1)continue;
        if(S[t]+S[t+1]!==1)fits=false;
        ties++;
      }
      if(fits&&ties>0&&ties===steps)g=c;
    }
    if(g===0||grid>=0&&g!==grid)return 0;
    grid=g;
  }
  return grid;
}

function gridAsk(gl){
  const W=GRID_W,H=GRID_H,N=GRID_N;
  let vs=null,fs=null,prog=null,buf=null,tex=null,fb=null,vao=null,px=null,grid=0,view=null,dither=false;
  try{
    view=gl.getParameter(gl.VIEWPORT);dither=gl.isEnabled(gl.DITHER);
    const shader=(type,text)=>{const s=gl.createShader(type);gl.shaderSource(s,text);gl.compileShader(s);return s;};
    vs=shader(gl.VERTEX_SHADER,'attribute vec3 p;varying highp float v;void main(){v=p.z;gl_Position=vec4(p.x/'+(W/2)+'.0-1.0,p.y/'+(H/2)+'.0-1.0,0.0,1.0);}');
    fs=shader(gl.FRAGMENT_SHADER,'precision highp float;varying highp float v;void main(){gl_FragColor=vec4(fract(v*256.0),fract(v*16.0),v,1.0);}');
    prog=gl.createProgram();gl.attachShader(prog,vs);gl.attachShader(prog,fs);gl.bindAttribLocation(prog,0,'p');gl.linkProgram(prog);
    if(gl.getProgramParameter(prog,gl.LINK_STATUS)){
      const V=new Float32Array(2*N*18);
      let n=0;
      const put=(x,y,v)=>{V[n++]=x;V[n++]=y;V[n++]=v;};
      for(let way=0;way<2;way++)for(let j=0;j<N;j++){
        const d=1+(j-GRID_LEAD)/2048;
        if(way===0){
          const x0=16*(j%5),y0=4*Math.floor(j/5),L=x0+d,R=x0+12,B=y0+2;
          put(L,y0,0);put(R,y0,1);put(R,B,1);put(L,y0,0);put(R,B,1);put(L,B,0);
        }else{
          const x0=96+4*(j%29),y0=16*Math.floor(j/29),T=y0+d,R=x0+2,B=y0+12;
          put(x0,T,0);put(R,T,0);put(R,B,1);put(x0,T,0);put(R,B,1);put(x0,B,1);
        }
      }
      tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE){
        if(typeof gl.createVertexArray==='function'){vao=gl.createVertexArray();gl.bindVertexArray(vao);}
        gl.disable(gl.DITHER);
        gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog);
        buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,V,gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
        gl.drawArrays(gl.TRIANGLES,0,n/3);
        px=new Uint8Array(4*W*H);
        gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,px);
        grid=gridRead(px);
      }
    }
  }catch(_){grid=0;}
  
  try{
    gl.disableVertexAttribArray(0);
    gl.bindBuffer(gl.ARRAY_BUFFER,null);gl.useProgram(null);
    if(vao){gl.bindVertexArray(null);gl.deleteVertexArray(vao);}
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,null);
    if(dither)gl.enable(gl.DITHER);
    if(view)gl.viewport(view[0],view[1],view[2],view[3]);
    if(buf)gl.deleteBuffer(buf);if(fb)gl.deleteFramebuffer(fb);if(tex)gl.deleteTexture(tex);
    if(prog)gl.deleteProgram(prog);if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);
  }catch(_){}
  try{if(gl.isContextLost())return null;}catch(_){return null;}
  return grid;
}
function gridOf(gl){return askedOf(String(globalThis.navigator?.userAgent||'')+'|'+rendererString(gl)+'|grid'+GRID_ASK);}

function gridKept(gl){
  if(GPU_GRID!==null)return GPU_GRID;
  try{const kept=JSON.parse(globalThis.localStorage?.getItem(GRID_KEY)||'null');
    if(kept&&kept.of===gridOf(gl)&&[0,16,32,64,128,256,GRID_FINE].includes(kept.grid)){GPU_GRID=kept.grid;return GPU_GRID;}}catch(_){}
  return -1;
}
function deviceGrid(gl){
  const kept=gridKept(gl);
  if(kept>=0)return kept;
  const grid=gridAsk(gl);
  if(grid===null)return 0;
  GPU_GRID=grid;
  try{globalThis.localStorage?.setItem(GRID_KEY,JSON.stringify({of:gridOf(gl),grid}));}catch(_){}
  return grid;
}

















const TAU=Math.PI*2;


const PATH_TOL=0.02;
const C_MOVE=1,C_LINE=2,C_QUAD=3,C_CUBIC=4,C_ARCTO=5,C_ELLIPSE=6,C_RECT=7,C_RRECT=8,C_CLOSE=9,C_PATH2D=10,C_MATRIX=11;
const C_ARGS=Object.freeze([0,2,2,4,6,5,8,4,12,0,7,6]);
const SHAPE_NONE=0,SHAPE_RECT=1,SHAPE_RRECT=2,SHAPE_OTHER=3;
const RULE_NONZERO=0,RULE_EVENODD=1;
function growF64(a,need){if(need<=a.length)return a;const b=new Float64Array(Math.max(need,a.length*2));b.set(a);return b;}
function growI32(a,need){if(need<=a.length)return a;const b=new Int32Array(Math.max(need,a.length*2));b.set(a);return b;}
function growU8(a,need){if(need<=a.length)return a;const b=new Uint8Array(Math.max(need,a.length*2));b.set(a);return b;}
function finite4(a,b,c,d){return Number.isFinite(a)&&Number.isFinite(b)&&Number.isFinite(c)&&Number.isFinite(d);}

function maxScale(a,b,c,d){
  const p=a*a+b*b+c*c+d*d,q=a*d-b*c;
  return Math.sqrt(Math.max(0,(p+Math.sqrt(Math.max(0,p*p-4*q*q)))/2));
}


function arcSweep(a0,a1,ccw){
  let s=a0%TAU;if(s<0)s+=TAU;
  let e=a1+(s-a0);
  if(!ccw&&e-s>=TAU)e=s+TAU;
  else if(ccw&&s-e>=TAU)e=s-TAU;
  else if(!ccw&&s>e)e=s+(TAU-(s-e)%TAU);
  else if(ccw&&s<e)e=s-(TAU-(e-s)%TAU);
  return e-s;
}

function arcSteps(r,sweep){
  if(!(r>PATH_TOL))return 1;
  const half=Math.acos(Math.max(-1,1-PATH_TOL/r));
  return Math.max(1,Math.min(512,Math.ceil(Math.abs(sweep)/(2*half))));
}


let PATH_GEN=0;
class PathData{
  constructor(){
    this.pts=new Float64Array(512);this.np=0;
    this.sub=new Int32Array(32);this.cl=new Uint8Array(32);this.ns=0;
    this.open=false;this.shape=SHAPE_NONE;this.rc=null;this.rr=null;
    this.x0=Infinity;this.y0=Infinity;this.x1=-Infinity;this.y1=-Infinity;
    this.gen=++PATH_GEN;
    
    this.snapL=null;this.snapList=-1;this.snapGen=-1;this.snapNp=-1;this.snapAt=0;this.snapSub=0;
  }
  reset(){
    this.np=0;this.ns=0;this.open=false;this.shape=SHAPE_NONE;this.rc=null;this.rr=null;
    this.x0=this.y0=Infinity;this.x1=this.y1=-Infinity;this.gen=++PATH_GEN;
  }
  _p(X,Y){
    if(2*this.np+2>this.pts.length)this.pts=growF64(this.pts,2*this.np+2);
    this.pts[2*this.np]=X;this.pts[2*this.np+1]=Y;this.np++;
    if(X<this.x0)this.x0=X;if(X>this.x1)this.x1=X;if(Y<this.y0)this.y0=Y;if(Y>this.y1)this.y1=Y;
  }
  _start(X,Y){
    if(this.ns+1>this.sub.length){this.sub=growI32(this.sub,this.ns+1);this.cl=growU8(this.cl,this.ns+1);}
    this.sub[this.ns]=this.np;this.cl[this.ns]=0;this.ns++;this._p(X,Y);this.open=true;
  }
  moveTo(s,x,y){
    if(!(Number.isFinite(x)&&Number.isFinite(y)))return;
    this.shape=SHAPE_OTHER;
    this._start(s.a*x+s.c*y+s.e,s.b*x+s.d*y+s.f);
  }
  lineTo(s,x,y){
    if(!(Number.isFinite(x)&&Number.isFinite(y)))return;
    this.shape=SHAPE_OTHER;
    const X=s.a*x+s.c*y+s.e,Y=s.b*x+s.d*y+s.f;
    if(this.open)this._p(X,Y);else this._start(X,Y);
  }
  closePath(){
    if(!this.open||this.ns===0)return;
    this.shape=SHAPE_OTHER;
    const i=this.sub[this.ns-1];
    this.cl[this.ns-1]=1;
    this._start(this.pts[2*i],this.pts[2*i+1]);
  }
  quadraticCurveTo(s,cx,cy,x,y){
    if(!finite4(cx,cy,x,y))return;
    this.shape=SHAPE_OTHER;
    const X1=s.a*cx+s.c*cy+s.e,Y1=s.b*cx+s.d*cy+s.f,X2=s.a*x+s.c*y+s.e,Y2=s.b*x+s.d*y+s.f;
    if(!this.open)this._start(X1,Y1);
    const X0=this.pts[2*this.np-2],Y0=this.pts[2*this.np-1];
    const dd=Math.hypot(X0-2*X1+X2,Y0-2*Y1+Y2),n=Math.max(1,Math.min(256,Math.ceil(Math.sqrt(dd/(4*PATH_TOL)))));
    for(let i=1;i<n;i++){const t=i/n,u=1-t;this._p(u*u*X0+2*u*t*X1+t*t*X2,u*u*Y0+2*u*t*Y1+t*t*Y2);}
    this._p(X2,Y2);
  }
  bezierCurveTo(s,ax,ay,bx,by,x,y){
    if(!(finite4(ax,ay,bx,by)&&Number.isFinite(x)&&Number.isFinite(y)))return;
    this.shape=SHAPE_OTHER;
    const X1=s.a*ax+s.c*ay+s.e,Y1=s.b*ax+s.d*ay+s.f,X2=s.a*bx+s.c*by+s.e,Y2=s.b*bx+s.d*by+s.f,X3=s.a*x+s.c*y+s.e,Y3=s.b*x+s.d*y+s.f;
    if(!this.open)this._start(X1,Y1);
    const X0=this.pts[2*this.np-2],Y0=this.pts[2*this.np-1];
    const dd=Math.max(Math.hypot(X0-2*X1+X2,Y0-2*Y1+Y2),Math.hypot(X1-2*X2+X3,Y1-2*Y2+Y3));
    const n=Math.max(1,Math.min(256,Math.ceil(Math.sqrt(0.75*dd/PATH_TOL))));
    for(let i=1;i<n;i++){
      const t=i/n,u=1-t,w0=u*u*u,w1=3*u*u*t,w2=3*u*t*t,w3=t*t*t;
      this._p(w0*X0+w1*X1+w2*X2+w3*X3,w0*Y0+w1*Y1+w2*Y2+w3*Y3);
    }
    this._p(X3,Y3);
  }
  







  _arc(s,x,y,rx,ry,rot,a0,sweep){
    const cr=Math.cos(rot),sr=Math.sin(rot);
    const n=arcSteps(Math.max(rx,ry)*maxScale(s.a,s.b,s.c,s.d),sweep),step=sweep/n;
    const grow=n>1&&Math.abs(step)>1e-9?Math.sqrt(Math.abs(step)/Math.abs(Math.sin(step))):1;
    if(n>1){
      const OX=s.a*x+s.c*y+s.e,OY=s.b*x+s.d*y+s.f;
      const XC=grow*rx*(s.a*cr+s.c*sr),XS=grow*ry*(s.c*cr-s.a*sr),YC=grow*rx*(s.b*cr+s.d*sr),YS=grow*ry*(s.d*cr-s.b*sr);
      if(2*(this.np+n)>this.pts.length)this.pts=growF64(this.pts,2*(this.np+n));
      const P=this.pts,cs=Math.cos(step),sn=Math.sin(step);
      let k=2*this.np,x0=this.x0,y0=this.y0,x1=this.x1,y1=this.y1,c=Math.cos(a0),si=Math.sin(a0);
      for(let i=1;i<n;i++){
        const t=c*cs-si*sn;si=si*cs+c*sn;c=t;
        const X=OX+XC*c+XS*si,Y=OY+YC*c+YS*si;
        P[k++]=X;P[k++]=Y;
        if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y;
      }
      this.np+=n-1;this.x0=x0;this.y0=y0;this.x1=x1;this.y1=y1;
    }
    const t=a0+step*n,ex=rx*Math.cos(t),ey=ry*Math.sin(t);
    const ux=x+cr*ex-sr*ey,uy=y+sr*ex+cr*ey;
    this._p(s.a*ux+s.c*uy+s.e,s.b*ux+s.d*uy+s.f);
  }
  ellipse(s,x,y,rx,ry,rot,a0,a1,ccw){
    if(!(finite4(x,y,rx,ry)&&Number.isFinite(rot)&&Number.isFinite(a0)&&Number.isFinite(a1))||rx<0||ry<0)return;
    this.shape=SHAPE_OTHER;
    const cr=Math.cos(rot),sr=Math.sin(rot);
    const ex=rx*Math.cos(a0),ey=ry*Math.sin(a0),ux=x+cr*ex-sr*ey,uy=y+sr*ex+cr*ey;
    const X=s.a*ux+s.c*uy+s.e,Y=s.b*ux+s.d*uy+s.f;
    const fresh=!this.open;
    if(this.open)this._p(X,Y);else this._start(X,Y);
    const sweep=arcSweep(a0,a1,!!ccw);
    if(sweep===0)return;
    this._arc(s,x,y,rx,ry,rot,a0,sweep);
    
    if(fresh&&Math.abs(sweep)>=TAU-1e-9)this.cl[this.ns-1]=2;
  }
  arcTo(s,x1,y1,x2,y2,r){
    if(!(finite4(x1,y1,x2,y2)&&Number.isFinite(r))||r<0)return;
    this.shape=SHAPE_OTHER;
    const X1=s.a*x1+s.c*y1+s.e,Y1=s.b*x1+s.d*y1+s.f;
    if(!this.open){this._start(X1,Y1);return;}
    
    const det=s.a*s.d-s.b*s.c;
    if(!(Math.abs(det)>1e-12)){this._p(X1,Y1);return;}
    const LX=this.pts[2*this.np-2]-s.e,LY=this.pts[2*this.np-1]-s.f;
    const x0=(s.d*LX-s.c*LY)/det,y0=(s.a*LY-s.b*LX)/det;
    const ax=x0-x1,ay=y0-y1,bx=x2-x1,by=y2-y1,la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);
    if(!(la>0)||!(lb>0)||r===0){this._p(X1,Y1);return;}
    const cosPhi=(ax*bx+ay*by)/(la*lb);
    if(!(cosPhi>-1+1e-12)||!(cosPhi<1-1e-12)){this._p(X1,Y1);return;}
    const tangent=r/Math.tan(Math.acos(cosPhi)/2);
    const t0x=x1+ax/la*tangent,t0y=y1+ay/la*tangent,t1x=x1+bx/lb*tangent,t1y=y1+by/lb*tangent;
    
    let ox=ay/la,oy=-ax/la;
    if(ox*bx+oy*by<0){ox=-ox;oy=-oy;}
    const cx=t0x+ox*r,cy=t0y+oy*r;
    const sa=Math.atan2(t0y-cy,t0x-cx),ea=Math.atan2(t1y-cy,t1x-cx);
    let sweep=ea-sa;
    if(sweep>Math.PI)sweep-=TAU;else if(sweep<-Math.PI)sweep+=TAU;
    this._p(s.a*t0x+s.c*t0y+s.e,s.b*t0x+s.d*t0y+s.f);
    this._arc(s,cx,cy,r,r,0,sa,sweep);
  }
  rect(s,x,y,w,h){
    if(!finite4(x,y,w,h))return;
    const X0=s.a*x+s.c*y+s.e,Y0=s.b*x+s.d*y+s.f,X1=s.a*(x+w)+s.c*y+s.e,Y1=s.b*(x+w)+s.d*y+s.f;
    const X2=s.a*(x+w)+s.c*(y+h)+s.e,Y2=s.b*(x+w)+s.d*(y+h)+s.f,X3=s.a*x+s.c*(y+h)+s.e,Y3=s.b*x+s.d*(y+h)+s.f;
    if(this.shape===SHAPE_NONE){this.shape=SHAPE_RECT;this.rc=[X0,Y0,X1,Y1,X2,Y2,X3,Y3];}else this.shape=SHAPE_OTHER;
    this._start(X0,Y0);this._p(X1,Y1);this._p(X2,Y2);this._p(X3,Y3);this.cl[this.ns-1]=1;
    this._start(X0,Y0);
  }
  
  roundRect(s,x,y,w,h,R){
    if(!finite4(x,y,w,h)||!R)return;
    
    if(w<0){x+=w;w=-w;let t=R[0];R[0]=R[2];R[2]=t;t=R[1];R[1]=R[3];R[3]=t;t=R[6];R[6]=R[4];R[4]=t;t=R[7];R[7]=R[5];R[5]=t;}
    if(h<0){y+=h;h=-h;let t=R[0];R[0]=R[6];R[6]=t;t=R[1];R[1]=R[7];R[7]=t;t=R[2];R[2]=R[4];R[4]=t;t=R[3];R[3]=R[5];R[5]=t;}
    
    let f=1;
    if(R[0]+R[2]>0&&w/(R[0]+R[2])<f)f=w/(R[0]+R[2]);
    if(R[3]+R[5]>0&&h/(R[3]+R[5])<f)f=h/(R[3]+R[5]);
    if(R[6]+R[4]>0&&w/(R[6]+R[4])<f)f=w/(R[6]+R[4]);
    if(R[1]+R[7]>0&&h/(R[1]+R[7])<f)f=h/(R[1]+R[7]);
    const tlx=R[0]*f,tly=R[1]*f,trx=R[2]*f,try_=R[3]*f,brx=R[4]*f,bry=R[5]*f,blx=R[6]*f,bly=R[7]*f;
    if(this.shape===SHAPE_NONE){
      const one=tlx===tly&&tlx===trx&&tlx===try_&&tlx===brx&&tlx===bry&&tlx===blx&&tlx===bly;
      this.shape=SHAPE_RRECT;this.rr={x,y,w,h,r:one?tlx:-1,a:s.a,b:s.b,c:s.c,d:s.d,e:s.e,f:s.f};
    }else this.shape=SHAPE_OTHER;
    const a=s.a,b=s.b,c=s.c,d=s.d,e=s.e,g=s.f;
    

    if(RRECT_FROM_LEFT){
      this._start(a*x+c*(y+h-bly)+e,b*x+d*(y+h-bly)+g);
      this._p(a*x+c*(y+tly)+e,b*x+d*(y+tly)+g);
      if(tlx>0&&tly>0)this._arc(s,x+tlx,y+tly,tlx,tly,0,Math.PI,Math.PI/2);else this._p(a*(x+tlx)+c*y+e,b*(x+tlx)+d*y+g);
    }else this._start(a*(x+tlx)+c*y+e,b*(x+tlx)+d*y+g);
    this._p(a*(x+w-trx)+c*y+e,b*(x+w-trx)+d*y+g);
    if(trx>0&&try_>0)this._arc(s,x+w-trx,y+try_,trx,try_,0,-Math.PI/2,Math.PI/2);else this._p(a*(x+w)+c*(y+try_)+e,b*(x+w)+d*(y+try_)+g);
    this._p(a*(x+w)+c*(y+h-bry)+e,b*(x+w)+d*(y+h-bry)+g);
    if(brx>0&&bry>0)this._arc(s,x+w-brx,y+h-bry,brx,bry,0,0,Math.PI/2);else this._p(a*(x+w-brx)+c*(y+h)+e,b*(x+w-brx)+d*(y+h)+g);
    this._p(a*(x+blx)+c*(y+h)+e,b*(x+blx)+d*(y+h)+g);
    if(blx>0&&bly>0)this._arc(s,x+blx,y+h-bly,blx,bly,0,Math.PI/2,Math.PI/2);else this._p(a*x+c*(y+h-bly)+e,b*x+d*(y+h-bly)+g);
    if(!RRECT_FROM_LEFT){
      this._p(a*x+c*(y+tly)+e,b*x+d*(y+tly)+g);
      if(tlx>0&&tly>0)this._arc(s,x+tlx,y+tly,tlx,tly,0,Math.PI,Math.PI/2);else this._p(a*(x+tlx)+c*y+e,b*(x+tlx)+d*y+g);
    }
    this.cl[this.ns-1]=1;
    this._start(a*x+c*y+e,b*x+d*y+g);
  }
  
  play(s,log){
    const v=log.v;
    for(let i=0;i<log.n;){
      const code=v[i];
      switch(code){
        case C_MOVE:this.moveTo(s,v[i+1],v[i+2]);break;
        case C_LINE:this.lineTo(s,v[i+1],v[i+2]);break;
        case C_QUAD:this.quadraticCurveTo(s,v[i+1],v[i+2],v[i+3],v[i+4]);break;
        case C_CUBIC:this.bezierCurveTo(s,v[i+1],v[i+2],v[i+3],v[i+4],v[i+5],v[i+6]);break;
        case C_ARCTO:this.arcTo(s,v[i+1],v[i+2],v[i+3],v[i+4],v[i+5]);break;
        case C_ELLIPSE:this.ellipse(s,v[i+1],v[i+2],v[i+3],v[i+4],v[i+5],v[i+6],v[i+7],v[i+8]===1);break;
        case C_RECT:this.rect(s,v[i+1],v[i+2],v[i+3],v[i+4]);break;
        case C_RRECT:{const R=RADII;for(let q=0;q<8;q++)R[q]=v[i+5+q];this.roundRect(s,v[i+1],v[i+2],v[i+3],v[i+4],R);break;}
        case C_CLOSE:this.closePath();break;
        case C_PATH2D:{
          
          const m={a:s.a*v[i+2]+s.c*v[i+3],b:s.b*v[i+2]+s.d*v[i+3],c:s.a*v[i+4]+s.c*v[i+5],d:s.b*v[i+4]+s.d*v[i+5],
            e:s.a*v[i+6]+s.c*v[i+7]+s.e,f:s.b*v[i+6]+s.d*v[i+7]+s.f};
          this.play(m,log.subs[v[i+1]]);break;
        }
      }
      i+=1+C_ARGS[code];
    }
    this.shape=SHAPE_OTHER;
  }
  
  oneRect(){return this.shape===SHAPE_RECT?this.rc:null;}
  

  oneRoundRect(){return this.shape===SHAPE_RRECT?this.rr:null;}
}


const RADII=new Float64Array(8);






let RRECT_FROM_LEFT=false,RRECT_ASKED=false;
function askRoundRectStart(){
  if(RRECT_ASKED)return;RRECT_ASKED=true;
  try{
    if(typeof document==='undefined')return;
    const cv=document.createElement('canvas');cv.width=40;cv.height=40;
    const x=cv.getContext('2d',{willReadFrequently:true});
    if(!x||typeof x.roundRect!=='function'||typeof x.setLineDash!=='function')return;
    x.lineWidth=4;x.strokeStyle='#fff';x.lineCap='butt';x.setLineDash([2,400]);
    x.beginPath();x.roundRect(4,4,32,32,8);x.stroke();
    
    const lit=(px,py)=>x.getImageData(px,py,1,1).data[3]>=128;
    RRECT_FROM_LEFT=!lit(13,4)&&lit(4,27);
    cv.width=0;cv.height=0;
  }catch(_){RRECT_FROM_LEFT=false;}
}
function radius(v,at){
  let x,y;
  if(typeof v==='number'){x=y=v;}
  else if(v&&typeof v==='object'){x=Number(v.x??0);y=Number(v.y??0);}
  else return false;
  if(!(Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&y>=0))return false;
  RADII[at]=x;RADII[at+1]=y;return true;
}
function cornerRadii(radii){
  const R=RADII;
  if(radii===undefined){R.fill(0);return R;}
  if(!Array.isArray(radii)){if(!radius(radii,0))return null;R[2]=R[4]=R[6]=R[0];R[3]=R[5]=R[7]=R[1];return R;}
  const n=radii.length;
  if(n<1||n>4)return null;
  if(n===1){if(!radius(radii[0],0))return null;R[2]=R[4]=R[6]=R[0];R[3]=R[5]=R[7]=R[1];return R;}
  if(n===2){if(!(radius(radii[0],0)&&radius(radii[1],2)))return null;R[4]=R[0];R[5]=R[1];R[6]=R[2];R[7]=R[3];return R;}
  if(n===3){if(!(radius(radii[0],0)&&radius(radii[1],2)&&radius(radii[2],4)))return null;R[6]=R[2];R[7]=R[3];return R;}
  return radius(radii[0],0)&&radius(radii[1],2)&&radius(radii[2],4)&&radius(radii[3],6)?R:null;
}






const PATH2D=new WeakMap();
let PATH2D_WATCHED=false;
function watchPath2D(){
  if(PATH2D_WATCHED)return;PATH2D_WATCHED=true;
  const Native=globalThis.Path2D;
  if(typeof Native!=='function')return;
  const proto=Native.prototype;
  const note=(name,code,n)=>{
    const fn=proto[name];
    if(typeof fn!=='function')return;
    proto[name]=function(){
      const log=PATH2D.get(this);
      if(log){
        if(log.n+1+n>log.v.length)log.v=growF64(log.v,log.n+1+n);
        const v=log.v,k=log.n;v[k]=code;
        if(code===C_ELLIPSE&&name==='arc'){v[k+1]=+arguments[0];v[k+2]=+arguments[1];v[k+3]=v[k+4]=+arguments[2];v[k+5]=0;v[k+6]=+arguments[3];v[k+7]=+arguments[4];v[k+8]=arguments[5]?1:0;}
        else if(code===C_ELLIPSE){for(let i=0;i<7;i++)v[k+1+i]=+arguments[i];v[k+8]=arguments[7]?1:0;}
        else if(code===C_RRECT){
          const R=cornerRadii(arguments[4]);
          if(!R){PATH2D.delete(this);return fn.apply(this,arguments);}
          for(let i=0;i<4;i++)v[k+1+i]=+arguments[i];for(let i=0;i<8;i++)v[k+5+i]=R[i];
        }
        else for(let i=0;i<n;i++)v[k+1+i]=+arguments[i];
        log.n=k+1+n;
      }
      return fn.apply(this,arguments);
    };
  };
  note('moveTo',C_MOVE,2);note('lineTo',C_LINE,2);note('quadraticCurveTo',C_QUAD,4);note('bezierCurveTo',C_CUBIC,6);note('arcTo',C_ARCTO,5);
  note('arc',C_ELLIPSE,8);note('ellipse',C_ELLIPSE,8);note('rect',C_RECT,4);note('roundRect',C_RRECT,12);note('closePath',C_CLOSE,0);
  const addPath=proto.addPath;
  if(typeof addPath==='function')proto.addPath=function(path,m){
    const log=PATH2D.get(this),sub=PATH2D.get(path);
    if(log){
      if(!sub)PATH2D.delete(this);
      else{
        
        const copy={v:sub.v.slice(0,sub.n),n:sub.n,subs:sub.subs.slice()};
        if(log.n+8>log.v.length)log.v=growF64(log.v,log.n+8);
        const v=log.v,k=log.n;v[k]=C_PATH2D;v[k+1]=log.subs.length;log.subs.push(copy);
        v[k+2]=Number(m?.a??m?.m11??1);v[k+3]=Number(m?.b??m?.m12??0);v[k+4]=Number(m?.c??m?.m21??0);v[k+5]=Number(m?.d??m?.m22??1);
        v[k+6]=Number(m?.e??m?.m41??0);v[k+7]=Number(m?.f??m?.m42??0);log.n=k+8;
      }
    }
    return addPath.apply(this,arguments);
  };
  
  const Seen=function Path2D(from){
    const p=from===undefined?new Native():new Native(from);
    if(from===undefined)PATH2D.set(p,{v:new Float64Array(64),n:0,subs:[]});
    else{const src=from&&typeof from==='object'?PATH2D.get(from):null;if(src)PATH2D.set(p,{v:src.v.slice(),n:src.n,subs:src.subs.slice()});}
    return p;
  };
  Seen.prototype=proto;
  try{Object.defineProperty(proto,'constructor',{value:Seen,configurable:true,writable:true});globalThis.Path2D=Seen;}catch(_){}
}



const RECT_CALLS={v:new Float64Array([C_MATRIX,1,0,0,1,0,0,C_RECT,0,0,0,0]),n:12,rect:true,snapL:null,snapList:-1,snapN:-1,snapAt:0};






function replayCalls(ctx,v,at,n,M,ta,tb,tc,td,te,tf){
  let ca=ta,cb=tb,cc=tc,cd=td,ce=te,cf=tf;
  ctx.beginPath();
  for(let i=at,end=at+n;i<end;){
    const code=v[i];
    switch(code){
      case C_MATRIX:{
        const a=v[i+1],b=v[i+2],c=v[i+3],d=v[i+4],e=v[i+5],f=v[i+6];
        const na=M.a*a+M.c*b,nb=M.b*a+M.d*b,nc=M.a*c+M.c*d,nd=M.b*c+M.d*d,ne=M.a*e+M.c*f+M.e,nf=M.b*e+M.d*f+M.f;
        if(!(na===ca&&nb===cb&&nc===cc&&nd===cd&&ne===ce&&nf===cf)){ctx.setTransform(na,nb,nc,nd,ne,nf);ca=na;cb=nb;cc=nc;cd=nd;ce=ne;cf=nf;}
        break;
      }
      case C_MOVE:ctx.moveTo(v[i+1],v[i+2]);break;
      case C_LINE:ctx.lineTo(v[i+1],v[i+2]);break;
      case C_QUAD:ctx.quadraticCurveTo(v[i+1],v[i+2],v[i+3],v[i+4]);break;
      case C_CUBIC:ctx.bezierCurveTo(v[i+1],v[i+2],v[i+3],v[i+4],v[i+5],v[i+6]);break;
      case C_ARCTO:ctx.arcTo(v[i+1],v[i+2],v[i+3],v[i+4],v[i+5]);break;
      case C_ELLIPSE:
        if(v[i+3]===v[i+4]&&v[i+5]===0)ctx.arc(v[i+1],v[i+2],v[i+3],v[i+6],v[i+7],v[i+8]===1);
        else ctx.ellipse(v[i+1],v[i+2],v[i+3],v[i+4],v[i+5],v[i+6],v[i+7],v[i+8]===1);
        break;
      case C_RECT:ctx.rect(v[i+1],v[i+2],v[i+3],v[i+4]);break;
      case C_RRECT:ctx.roundRect(v[i+1],v[i+2],v[i+3],v[i+4],[{x:v[i+5],y:v[i+6]},{x:v[i+7],y:v[i+8]},{x:v[i+9],y:v[i+10]},{x:v[i+11],y:v[i+12]}]);break;
      case C_CLOSE:ctx.closePath();break;
    }
    i+=1+C_ARGS[code];
  }
  if(!(ca===ta&&cb===tb&&cc===tc&&cd===td&&ce===te&&cf===tf))ctx.setTransform(ta,tb,tc,td,te,tf);
}






const CAP_ROUND=1,CAP_SQUARE=2,JOIN_MITER=0,JOIN_ROUND=1;
const CAPS=Object.freeze({butt:0,round:1,square:2}),JOINS=Object.freeze({miter:0,round:1,bevel:2});
const CAP_NAMES=['butt','round','square'],JOIN_NAMES=['miter','round','bevel'];
const SK={pts:new Float64Array(4096),np:0,sub:new Int32Array(256),ns:0,x0:0,y0:0,x1:0,y1:0,
  a:1,b:0,c:0,d:1,e:0,f:0,h:1,scale:1,cap:0,join:0,miter:10};
let SK_U=new Float64Array(2048),SK_N=new Float64Array(3072),SK_D=new Float64Array(2048);
function skPut(x,y){
  const o=SK;
  if(2*o.np+2>o.pts.length)o.pts=growF64(o.pts,2*o.np+2);
  o.pts[2*o.np]=o.a*x+o.c*y+o.e;o.pts[2*o.np+1]=o.b*x+o.d*y+o.f;o.np++;
}
function skBegin(){const o=SK;if(o.ns+1>o.sub.length)o.sub=growI32(o.sub,o.ns+1);o.sub[o.ns++]=o.np;}

function skFan(cx,cy,a0,sweep){
  const h=SK.h,n=arcSteps(h*SK.scale,sweep),step=sweep/n;
  const g=n>1&&Math.abs(step)>1e-9?h*Math.sqrt(Math.abs(step)/Math.abs(Math.sin(step))):h;
  for(let i=1;i<n;i++){const t=a0+step*i;skPut(cx+g*Math.cos(t),cy+g*Math.sin(t));}
}







function skJoin(U,i,N,a,b,sign){
  const vx=U[2*i],vy=U[2*i+1],n0x=N[3*a],n0y=N[3*a+1],l0=N[3*a+2],n1x=N[3*b],n1y=N[3*b+1],l1=N[3*b+2];
  const h=SK.h,cross=n0x*n1y-n0y*n1x,dot=n0x*n1x+n0y*n1y;
  const ax=vx+sign*h*n0x,ay=vy+sign*h*n0y,bx=vx+sign*h*n1x,by=vy+sign*h*n1y;
  if(Math.abs(cross)<1e-9&&dot>0){skPut(ax,ay);return;}
  if(cross>0){
    
    const reach=h*cross/(1+dot);
    if(1+dot>1e-9&&reach<=l0&&reach<=l1){const q=sign*h/(1+dot);skPut(vx+q*(n0x+n1x),vy+q*(n0y+n1y));}
    else{skPut(ax,ay);skPut(vx,vy);skPut(bx,by);}
    return;
  }
  skPut(ax,ay);
  if(SK.join===JOIN_ROUND){
    const a0=Math.atan2(sign*n0y,sign*n0x);let sw=Math.atan2(sign*n1y,sign*n1x)-a0;
    if(sw>Math.PI)sw-=TAU;else if(sw<-Math.PI)sw+=TAU;
    if(Math.abs(cross)<1e-9)sw=-Math.PI;
    skFan(vx,vy,a0,sw);
  }else if(SK.join===JOIN_MITER&&(1+dot)*SK.miter*SK.miter>=2&&1+dot>1e-9){
    const q=sign*h/(1+dot);skPut(vx+q*(n0x+n1x),vy+q*(n0y+n1y));
  }
  skPut(bx,by);
}



function skCap(U,i,N,leg,sign){
  const px=U[2*i],py=U[2*i+1],nx=sign*N[3*leg],ny=sign*N[3*leg+1],dx=ny,dy=-nx;
  const h=SK.h;
  skPut(px+h*nx,py+h*ny);
  if(SK.cap===CAP_SQUARE){skPut(px+h*nx+h*dx,py+h*ny+h*dy);skPut(px-h*nx+h*dx,py-h*ny+h*dy);}
  else if(SK.cap===CAP_ROUND)skFan(px,py,Math.atan2(ny,nx),nx*dy-ny*dx>=0?Math.PI:-Math.PI);
  skPut(px-h*nx,py-h*ny);
}

function skPen(U,n,closed){
  const h=SK.h;
  if(n===2&&U[0]===U[2]&&U[1]===U[3])n=1;
  if(n===1){
    if(SK.cap===CAP_ROUND){
      skBegin();const k=Math.max(8,arcSteps(h*SK.scale,TAU));
      for(let i=0;i<k;i++){const t=TAU*i/k;skPut(U[0]+h*Math.cos(t),U[1]+h*Math.sin(t));}
    }else if(SK.cap===CAP_SQUARE){skBegin();skPut(U[0]-h,U[1]-h);skPut(U[0]+h,U[1]-h);skPut(U[0]+h,U[1]+h);skPut(U[0]-h,U[1]+h);}
    return;
  }
  const segs=closed?n:n-1;
  if(3*segs>SK_N.length)SK_N=new Float64Array(6*segs);
  const N=SK_N;
  for(let i=0;i<segs;i++){
    const j=(i+1)%n,dx=U[2*j]-U[2*i],dy=U[2*j+1]-U[2*i+1],l=Math.hypot(dx,dy),q=l>0?1/l:0;
    N[3*i]=-dy*q;N[3*i+1]=dx*q;N[3*i+2]=l;
  }
  if(closed){
    skBegin();
    for(let i=0;i<n;i++)skJoin(U,i,N,(i+n-1)%n,i,1);
    skBegin();
    for(let i=n-1;i>=0;i--)skJoin(U,i,N,i,(i+n-1)%n,-1);
    return;
  }
  skBegin();
  skPut(U[0]+h*N[0],U[1]+h*N[1]);
  for(let i=1;i<n-1;i++)skJoin(U,i,N,i-1,i,1);
  skCap(U,n-1,N,n-2,1);
  for(let i=n-2;i>=1;i--)skJoin(U,i,N,i,i-1,-1);
  skCap(U,0,N,0,-1);
}



function strokeOutline(pts,base,np,sub,cl,sub0,ns,a,b,c,d,e,f,lw,cap,join,miter,dash,dash0,dashN,dashOff){
  const out=SK;out.np=0;out.ns=0;out.x0=out.y0=Infinity;out.x1=out.y1=-Infinity;
  const det=a*d-b*c;
  if(!(Math.abs(det)>1e-12)||!(lw>0))return out;
  out.a=a;out.b=b;out.c=c;out.d=d;out.e=e;out.f=f;out.h=lw/2;out.scale=maxScale(a,b,c,d);out.cap=cap;out.join=join;out.miter=miter;
  const ia=d/det,ib=-b/det,ic=-c/det,id=a/det;
  let dashLen=0;
  for(let i=0;i<dashN;i++)dashLen+=dash[dash0+i];
  const dashed=dashN>0&&dashLen>0;
  for(let si=0;si<ns;si++){
    const first=sub[sub0+si],end=si+1<ns?sub[sub0+si+1]:np,count=end-first;
    if(count<1)continue;
    if(2*count+2>SK_U.length)SK_U=new Float64Array(4*count+4);
    const U=SK_U;
    
    let n=0;
    for(let i=first;i<end;i++){
      const LX=pts[2*(base+i)]-e,LY=pts[2*(base+i)+1]-f,x=ia*LX+ic*LY,y=ib*LX+id*LY;
      if(n>0&&Math.abs(x-U[2*n-2])<1e-9&&Math.abs(y-U[2*n-1])<1e-9)continue;
      U[2*n]=x;U[2*n+1]=y;n++;
    }
    let closed=cl[sub0+si]===1;
    const same=n>1&&Math.abs(U[0]-U[2*n-2])<1e-9&&Math.abs(U[1]-U[2*n-1])<1e-9;
    




    if(!closed&&same&&n>2){
      const ax=U[2]-U[0],ay=U[3]-U[1],bx=U[2*n-2]-U[2*n-4],by=U[2*n-1]-U[2*n-3],la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);
      if(la>0&&lb>0){const cos=(ax*bx+ay*by)/(la*lb);if(cl[sub0+si]===2?cos>0:cos>=0.985)closed=true;}
    }
    if(closed&&same)n--;
    if(n===1){
      
      if(count>1||closed)skPen(U,1,false);
      continue;
    }
    if(n===2)closed=false;
    if(!dashed){skPen(U,n,closed);continue;}
    
    const total=closed?n:n-1;
    let di=0,left=0,on=true;
    {let off=((dashOff%dashLen)+dashLen)%dashLen;while(off>=dash[dash0+di]){off-=dash[dash0+di];di=(di+1)%dashN;on=!on;}left=dash[dash0+di]-off;}
    if(2*total+8>SK_D.length)SK_D=new Float64Array(4*total+16);
    const D=SK_D;let dn=0;
    if(on){D[0]=U[0];D[1]=U[1];dn=1;}
    for(let i=0;i<total;i++){
      const j=(i+1)%n,x0=U[2*i],y0=U[2*i+1],x1=U[2*j],y1=U[2*j+1],L=Math.hypot(x1-x0,y1-y0);
      let at=0;
      while(L-at>left){
        at+=left;const t=at/L,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;
        if(on){D[2*dn]=x;D[2*dn+1]=y;dn++;skPen(D,dn,false);dn=0;}
        else{D[0]=x;D[1]=y;dn=1;}
        on=!on;di=(di+1)%dashN;left=dash[dash0+di];
      }
      left-=L-at;
      if(on){D[2*dn]=x1;D[2*dn+1]=y1;dn++;}
    }
    if(on&&dn>1)skPen(D,dn,false);
  }
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  const P=out.pts;
  for(let i=0;i<out.np;i++){const x=P[2*i],y=P[2*i+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
  out.x0=x0;out.y0=y0;out.x1=x1;out.y1=y1;
  return out;
}





let COV_ACC=new Float32Array(4096);
function covBegin(w,h){
  const need=(w+2)*h+2;
  if(need>COV_ACC.length)COV_ACC=new Float32Array(Math.max(need,COV_ACC.length*2));
  else COV_ACC.fill(0,0,need);
  COV_MK=null;
  return COV_ACC;
}






const TILE_SHIFT=3,BAND_SHIFT=4,TILE=1<<TILE_SHIFT,BAND=1<<BAND_SHIFT;
let COV_BIG=new Float32Array(4096),COV_MARKS=new Uint8Array(1024),COV_MK=null,COV_COLS=0;
function covBeginEdges(w,h){
  const need=(w+2)*h+2,cols=((w+1)>>TILE_SHIFT)+1,marks=(((h-1)>>BAND_SHIFT)+1)*cols;
  if(need>COV_BIG.length)COV_BIG=new Float32Array(Math.max(need,COV_BIG.length*2));
  if(marks>COV_MARKS.length)COV_MARKS=new Uint8Array(Math.max(marks,COV_MARKS.length*2));
  else COV_MARKS.fill(0,0,marks);
  COV_MK=COV_MARKS;COV_COLS=cols;
  return COV_BIG;
}

function covByte(acc,odd){
  let v=acc<0?-acc:acc;
  if(odd){v-=2*Math.floor(v/2);if(v>1)v=2-v;}
  else if(v>1)v=1;
  return (v*255+0.5)|0;
}





const COV_S=new Float64Array(3),COV_L=new Float64Array(4);
function covSpan(A,row){
  const xa=COV_S[0],xb=COV_S[1],d=COV_S[2];
  const x0i=Math.floor(xa),x1c=Math.ceil(xb);
  if(x1c<=x0i+1){
    const xm=0.5*(xa+xb)-x0i;
    A[row+x0i]+=d-d*xm;A[row+x0i+1]+=d*xm;
    return;
  }
  const s=1/(xb-xa),x0f=xa-x0i,a0=0.5*s*(1-x0f)*(1-x0f),x1f=xb-x1c+1,am=0.5*s*x1f*x1f;
  A[row+x0i]+=d*a0;
  if(x1c===x0i+2)A[row+x0i+1]+=d*(1-a0-am);
  else{
    const a1=s*(1.5-x0f);
    A[row+x0i+1]+=d*(a1-a0);
    for(let x=x0i+2;x<x1c-1;x++)A[row+x]+=d*s;
    const a2=a1+(x1c-x0i-3)*s;
    A[row+x1c-1]+=d*(1-a2-am);
  }
  A[row+x1c]+=d*am;
}
function covLine(A,w,h){
  let x0=COV_L[0],y0=COV_L[1],x1=COV_L[2],y1=COV_L[3];
  if(y0===y1)return;
  let dir=1;
  if(y0>y1){dir=-1;let t=x0;x0=x1;x1=t;t=y0;y0=y1;y1=t;}
  if(y1<=0||y0>=h)return;
  const dxdy=(x1-x0)/(y1-y0),W=w+2,MK=COV_MK;
  let x=x0;
  if(y0<0){x-=y0*dxdy;y0=0;}
  if(y1>h)y1=h;
  const yEnd=Math.ceil(y1);
  for(let y=Math.floor(y0);y<yEnd;y++){
    const ya=y0>y?y0:y,yb=y1<y+1?y1:y+1,dy=yb-ya;
    if(!(dy>0))continue;
    const xn=x+dxdy*dy,d=dy*dir,row=y*W;
    const xa=x<xn?x:xn,xb=x<xn?xn:x;
    if(xb<=0){A[row]+=d;if(MK)MK[(y>>BAND_SHIFT)*COV_COLS]=1;}
    else if(xa<w){
      if(MK){
        
        const i0=xa<0?0:Math.floor(xa);
        let i1=Math.ceil(xb>w?w:xb);
        if(i1<i0+1)i1=i0+1;
        for(let m=(y>>BAND_SHIFT)*COV_COLS,c=i0>>TILE_SHIFT,e=i1>>TILE_SHIFT;c<=e;c++)MK[m+c]=1;
      }
      if(xa>=0&&xb<=w){COV_S[0]=xa;COV_S[1]=xb;COV_S[2]=d;covSpan(A,row);}
      else{
        
        const len=xb-xa,tl=xa<0?-xa/len:0,tr=xb>w?(xb-w)/len:0;
        if(tl>0)A[row]+=d*tl;
        const mid=1-tl-tr;
        if(mid>0){COV_S[0]=xa<0?0:xa;COV_S[1]=xb>w?w:xb;COV_S[2]=d*mid;covSpan(A,row);}
      }
    }
    x=xn;
  }
}


function covPolys(A,w,h,pts,base,np,sub,sub0,ns,ox,oy){
  for(let si=0;si<ns;si++){
    const first=base+sub[sub0+si],end=base+(si+1<ns?sub[sub0+si+1]:np);
    if(end-first<3)continue;
    let px=pts[2*(end-1)]-ox,py=pts[2*(end-1)+1]-oy;
    for(let i=first;i<end;i++){
      const x=pts[2*i]-ox,y=pts[2*i+1]-oy;
      COV_L[0]=px;COV_L[1]=py;COV_L[2]=x;COV_L[3]=y;covLine(A,w,h);
      px=x;py=y;
    }
  }
}


function covEnd(A,w,h,rule,out,oi,stride,step){
  const W=w+2;
  for(let y=0;y<h;y++){
    let acc=0,o=oi+y*stride;const row=y*W;
    for(let x=0;x<w;x++){
      acc+=A[row+x];
      let v=acc<0?-acc:acc;
      if(rule===RULE_EVENODD){v-=2*Math.floor(v/2);if(v>1)v=2-v;}
      else if(v>1)v=1;
      const b=(v*255+0.5)|0;
      if(step===1)out[o++]=b;else{out[o]=out[o+1]=out[o+2]=out[o+3]=b;o+=4;}
    }
  }
}

let HASH_A=0,HASH_B=0;
function hashStart(seed){HASH_A=(0x811c9dc5^seed)|0;HASH_B=(0x9e3779b9+Math.imul(seed,31))|0;}
function hashInt(v){
  v|=0;
  HASH_A=Math.imul(HASH_A^v,0x01000193);
  HASH_B=Math.imul((HASH_B^(HASH_B>>>15))+v,0x85ebca6b);
}
function hashNum(v){hashInt(Math.round(v*256));}



function hashPairs(P,at,n,ox,oy){
  let A=HASH_A,B=HASH_B;
  for(let q=at,end=at+2*n;q<end;q+=2){
    let v=Math.round((P[q]-ox)*256)|0;
    A=Math.imul(A^v,0x01000193);B=Math.imul((B^(B>>>15))+v,0x85ebca6b);
    v=Math.round((P[q+1]-oy)*256)|0;
    A=Math.imul(A^v,0x01000193);B=Math.imul((B^(B>>>15))+v,0x85ebca6b);
  }
  HASH_A=A;HASH_B=B;
}
function hashKey(){return (HASH_A>>>0)*2097152+(((HASH_B^(HASH_B>>>13))>>>0)&2097151);}








const GRAD_LINEAR=1,GRAD_RADIAL=2,GRAD_OTHER=0;
const GRAD_W=512,GRAD_ROWS=128;
const GRADS=new WeakMap();
let GRADS_WATCHED=false;
function watchGradients(){
  if(GRADS_WATCHED)return;GRADS_WATCHED=true;
  const proto=globalThis.CanvasGradient?.prototype,add=proto?.addColorStop;
  if(typeof add!=='function')return;
  proto.addColorStop=function(offset,colour){
    
    add.apply(this,arguments);
    const g=GRADS.get(this);
    if(!g)return;
    const c=typeof colour==='string'?parseColour(colour):null;
    if(!c){g.kind=GRAD_OTHER;return;}
    if(5*g.n+5>g.stops.length)g.stops=growF64(g.stops,5*g.n+5);
    const s=g.stops,k=5*g.n;s[k]=+offset;s[k+1]=c.r;s[k+2]=c.g;s[k+3]=c.b;s[k+4]=c.a;g.n++;
  };
}
function makeGradient(kind,x0,y0,r0,x1,y1,r1){
  const x=scratch();
  const native=kind===GRAD_LINEAR?x.createLinearGradient(x0,y0,x1,y1):x.createRadialGradient(x0,y0,r0,x1,y1,r1);
  GRADS.set(native,{kind,x0:+x0,y0:+y0,r0:+r0,x1:+x1,y1:+y1,r1:+r1,stops:new Float64Array(20),n:0,row:-1,epoch:-1,rowN:-1,native});
  return native;
}


function gradientKind(g){
  if(g.kind===GRAD_LINEAR)return g.x0===g.x1&&g.y0===g.y1?-1:1;
  if(g.kind===GRAD_RADIAL){
    if(g.x0===g.x1&&g.y0===g.y1)return g.r0===g.r1?-1:g.r1>g.r0?1:0;
    return 0;
  }
  return 0;
}
let GRAD_ORDER=new Int32Array(16);
class GradAtlas{
  constructor(stage){
    this.data=new Uint8Array(GRAD_W*GRAD_ROWS*4);
    this.src=new stage.P.BufferImageSource({resource:this.data,width:GRAD_W,height:GRAD_ROWS,format:'rgba8unorm',
      alphaMode:'premultiplied-alpha',scaleMode:'linear',addressMode:'clamp-to-edge',autoGenerateMipmaps:false});
    this.cache=new Map();this.n=0;this.epoch=1;this.overflow=false;this.d0=Infinity;this.d1=-1;
    
    const say=()=>stage.textures?.account?.('gradient',GRAD_W*GRAD_ROWS*4);
    say();stage.onRestored.add(say);
  }
  settle(){if(!this.overflow)return;this.cache.clear();this.n=0;this.epoch++;this.overflow=false;}
  

  row(g){
    if(g.epoch===this.epoch&&g.rowN===g.n)return g.row;
    const s=g.stops,n=g.n;
    hashStart(n);
    for(let i=0;i<5*n;i++)hashInt(Math.round(s[i]*65536));
    const key=hashKey();
    let row=this.cache.get(key);
    if(row===undefined){
      if(this.n>=GRAD_ROWS){this.overflow=true;return -1;}
      row=this.n++;this.cache.set(key,row);
      
      if(n>GRAD_ORDER.length)GRAD_ORDER=new Int32Array(2*n);
      const O=GRAD_ORDER;
      for(let i=0;i<n;i++){let j=i;while(j>0&&s[5*O[j-1]]>s[5*i]){O[j]=O[j-1];j--;}O[j]=i;}
      const D=this.data,at=row*GRAD_W*4;
      let i=0;
      for(let j=0;j<GRAD_W;j++){
        const t=j/(GRAD_W-1);
        let r=0,gg=0,b=0,a=0;
        if(n>0){
          while(i+1<n&&s[5*O[i+1]]<=t)i++;
          const p=5*O[i];
          if(t<s[p]||i===n-1){r=s[p+1];gg=s[p+2];b=s[p+3];a=s[p+4];}
          else{
            const q=5*O[i+1],u=(t-s[p])/(s[q]-s[p]);
            r=s[p+1]+(s[q+1]-s[p+1])*u;gg=s[p+2]+(s[q+2]-s[p+2])*u;b=s[p+3]+(s[q+3]-s[p+3])*u;a=s[p+4]+(s[q+4]-s[p+4])*u;
          }
        }
        const o=at+4*j;
        D[o]=Math.round(r*a);D[o+1]=Math.round(gg*a);D[o+2]=Math.round(b*a);D[o+3]=Math.round(255*a);
      }
      if(row<this.d0)this.d0=row;if(row+1>this.d1)this.d1=row+1;
    }
    g.row=row;g.epoch=this.epoch;g.rowN=n;
    return row;
  }
  flush(){if(this.d1>this.d0){this.src.update(this.d0*GRAD_W,this.d1*GRAD_W);this.d0=Infinity;this.d1=-1;}}
  destroy(){try{this.src.destroy();}catch(_){}}
}



const GP=new Float64Array(12);
function gradSetup(g,row,a,b,c,d,e,f){
  const det=a*d-b*c;
  if(!(Math.abs(det)>1e-12))return false;
  GP[0]=d/det;GP[1]=-b/det;GP[2]=-c/det;GP[3]=a/det;GP[4]=e;GP[5]=f;GP[6]=(row+0.5)/GRAD_ROWS;
  if(g.kind===GRAD_LINEAR){
    const dx=g.x1-g.x0,dy=g.y1-g.y0,den=dx*dx+dy*dy;
    GP[7]=1;GP[8]=dx/den;GP[9]=dy/den;GP[10]=g.x0;GP[11]=g.y0;
  }else{
    const k=1/(g.r1-g.r0);
    GP[7]=2;GP[8]=k;GP[9]=-g.r0*k;GP[10]=g.x0;GP[11]=g.y0;
  }
  return true;
}
function gradVertex(V,p,x,y){
  const X=x-GP[4],Y=y-GP[5],ux=GP[0]*X+GP[2]*Y-GP[10],uy=GP[1]*X+GP[3]*Y-GP[11];
  V[p+1]=GP[6];
  if(GP[7]===1){V[p]=ux*GP[8]+uy*GP[9];V[p+2]=0;V[p+3]=0;}
  else{V[p]=GP[9];V[p+2]=ux*GP[8];V[p+3]=uy*GP[8];}
}









function clipHash(c){
  if(c.hash!==undefined)return c.hash;
  const a=HASH_A,b=HASH_B;
  hashStart(0x504f4c59);
  hashPairs(c.poly,0,c.n,0,0);
  c.hash=hashKey();
  HASH_A=a;HASH_B=b;
  return c.hash;
}
function makeMask(L,path,rule,parent){
  let x0=Math.floor(path.x0),y0=Math.floor(path.y0),x1=Math.ceil(path.x1),y1=Math.ceil(path.y1);
  if(parent){x0=Math.max(x0,Math.floor(parent.x0));y0=Math.max(y0,Math.floor(parent.y0));x1=Math.min(x1,Math.ceil(parent.x1));y1=Math.min(y1,Math.ceil(parent.y1));}
  x0=Math.max(x0,0);y0=Math.max(y0,0);x1=Math.min(x1,L.w);y1=Math.min(y1,L.h);
  if(!(x1>x0&&y1>y0))return makeClip([0,0,0,0,0,0]);
  hashStart(0x4d41534b^rule);
  const P=path.pts,S=path.sub;
  hashPairs(P,0,path.np,0,0);
  for(let i=0;i<path.ns;i++)hashInt(S[i]);
  if(parent){const h=clipHash(parent);hashInt(h/2097152);hashInt(h%2097152);}
  hashInt(x0);hashInt(y0);hashInt(x1);hashInt(y1);
  const key=hashKey();
  const known=L.masks.get(key);
  if(known)return known;
  const c=makeClip([x0,y0,x1,y0,x1,y1,x0,y1]);
  c.mask={pts:P.slice(0,2*path.np),np:path.np,sub:S.slice(0,path.ns),ns:path.ns,rule,parent:parent||null};
  c.hash=key;
  if(L.masks.size>=48)L.masks.clear();
  L.masks.set(key,c);
  return c;
}


function clipIsCell(c){return !!c&&(c.mask!==undefined||!c.frame)&&c.n>=3&&c.x1>c.x0&&c.y1>c.y0;}





























const ATLAS_START=1024,CELL_INTS=6,CELL_NONE=-2;


const PARTS_KEEP=1<<18,FIGS_KEEP=1<<16;
const CELL_WHOLE=4096,WHOLE_ROWS=64,STRIP_ROWS=64,PART_INTS=7,FLAT_BACK=48;












const EDGESUM_MAX=64,EDGE_W=256;


const CELL_PACK=4096;
let EDGESUM_FORCE='';

const SHELF_INTS=4,SHELF_FREE=0,SHELF_USED=1,SHELF_PINNED=2,SHELF_GONE=3;



function shelfClass(h){const H=h+2;return H<=80?(H+3)&~3:H<=512?(H+15)&~15:(H+63)&~63;}

const RUN_TILES=30;
const MASK_ONE=new Float32Array(2);
let EDGE_RUNS=new Int32Array(3*256),EDGE_STRIPS=new Int32Array(4*128),EDGE_AT=new Int32Array(2*128),EDGE_FROM=new Int32Array(128);
let EDGE_GAPS=new Uint8Array(BAND*64),FOLD_PARTS=new Int32Array(PART_INTS*256),FOLD_BYTES=new Uint8Array(4096);
const CUTS_X=new Float64Array(6),CUTS_Y=new Float64Array(6);

function rectCuts(out,a,b,p0,p1){
  let n=0,v=Math.floor(p0);
  out[n++]=a;
  if(v>out[n-1]&&v<b)out[n++]=v;
  v++;if(v>out[n-1]&&v<b)out[n++]=v;
  v=Math.floor(p1);if(v>out[n-1]&&v<b)out[n++]=v;
  v++;if(v>out[n-1]&&v<b)out[n++]=v;
  out[n++]=b;
  return n;
}
class MaskAtlas{
  constructor(stage){
    this.stage=stage;this.step=stage.gl2?1:4;
    this.w=0;this.h=0;this.data=null;this.src=null;this.epoch=0;
    this.cache=new Map();this.cells=new Int32Array(CELL_INTS*1024);this.nc=0;
    this.figs=new Int32Array(2*1024);this.nf=0;this.parts=new Int32Array(PART_INTS*2048);this.np=0;this.fp=0;
    this.rx=0;this.ry=0;this.whole=false;
    this.d0=Infinity;this.d1=-1;this.spans=[];this.overflow=false;this.needW=0;this.needH=0;
    

    this.shelves=new Int32Array(SHELF_INTS*256);this.ns=0;this.rows=null;this.open=null;this.top=0;
    this.markWords=0;this.live=null;
    

    this.fresh=null;this.held=[];this.tried=false;
    

    this.gen=0;this.memo=0;this.misses=0;
    this.max=Math.min(4096,stage.gl.getParameter(stage.gl.MAX_TEXTURE_SIZE)|0||2048);
    this.rasters=0;this.pixels=0;this.hits=0;this.resets=0;this.frees=0;
    this._make(ATLAS_START,ATLAS_START);
    stage.onRestored.add(()=>this.say());
  }
  




  say(){this.stage.textures?.account?.('coverage',this.w*this.h*this.step);}
  



  _make(w,h){
    this.w=w;this.h=h;this.data=new Uint8Array(w*h*this.step);
    this.rows=new Int16Array(h);this.open=new Int16Array((h>>2)+2);
    this.markWords=((h>>2)+33)>>5;this.live=new Uint32Array(this.markWords);this.fresh=new Uint32Array(this.markWords);
    this.src=new this.stage.P.BufferImageSource({resource:this.data,width:w,height:h,format:this.step===1?'r8unorm':'rgba8unorm',
      alphaMode:'no-premultiply-alpha',scaleMode:'linear',addressMode:'clamp-to-edge',autoGenerateMipmaps:false});
    this._clear(false);
    this.say();
  }
  _clear(wipe){
    if(wipe)this.data.fill(0);
    this.cache.clear();this.nc=0;this.epoch++;this.memo++;this.gen++;this.overflow=false;this.needW=0;this.needH=0;this.resets++;
    this.nf=0;this.np=0;this.fp=0;
    this.ns=0;this.top=0;this.open.fill(-1);this.spans.length=0;this.fresh.fill(0);this.held.length=0;this.tried=false;
    this.d0=0;this.d1=this.h;
    
    const c=this.alloc(3,3),ax=this.cells[c*CELL_INTS],ay=this.cells[c*CELL_INTS+1],st=this.step;
    for(let y=0;y<3;y++)this.data.fill(255,((ay+y)*this.w+ax)*st,((ay+y)*this.w+ax+3)*st);
    MASK_ONE[0]=(ax+1.5)/this.w;MASK_ONE[1]=(ay+1.5)/this.h;
    

    const r=this.alloc(256,3);
    this.rx=this.cells[r*CELL_INTS];this.ry=this.cells[r*CELL_INTS+1]+1;
    for(let y=this.ry-1;y<=this.ry+1;y++)for(let v=0;v<256;v++)this.data.fill(v,(y*this.w+this.rx+v)*st,(y*this.w+this.rx+v+1)*st);
    
    for(let s=0;s<this.ns;s++)this.shelves[s*SHELF_INTS+3]=SHELF_PINNED;
  }
  




  settle(again){
    this.fresh.fill(0);this.held.length=0;this.tried=false;
    if(!this.overflow)return;
    if(!again&&this.np<PARTS_KEEP&&this.nf<FIGS_KEEP&&this._free()){this.overflow=false;this.needW=0;this.needH=0;return;}
    again=again>1||again===true;
    

    let w=this.w,h=this.h;
    while(this.needW+2>w&&w<this.max)w*=2;
    while(shelfClass(this.needH)>h&&h<this.max)h*=2;
    if(again&&w===this.w&&h===this.h){if(h<this.max&&h<=w)h*=2;else if(w<this.max)w*=2;else if(h<this.max)h*=2;}
    if(w!==this.w||h!==this.h)this._make(w,h);else this._clear(true);
  }
  


  alloc(w,h){
    if(w>this.needW)this.needW=w;if(h>this.needH)this.needH=h;
    const H=shelfClass(h),S=this.shelves,F=this.fresh;
    let s=w+2>this.w||H>this.h?-1:this.open[H>>2];
    



    if(s>=0&&!(F[s>>5]&(1<<(s&31))))s=-1;
    if(s<0||S[s*SHELF_INTS+2]+w+2>this.w)s=w+2>this.w||H>this.h?-1:this._shelf(H,w);
    

    if(s<0&&!this.tried&&w+2<=this.w&&H<=this.h&&!this.overflow&&this.np<PARTS_KEEP&&this.nf<FIGS_KEEP){
      this.tried=true;
      if(this._free())s=this._shelf(H,w);
    }
    if(s<0){this.overflow=true;this.misses++;return -1;}
    this.fresh[s>>5]|=1<<(s&31);
    const k=s*SHELF_INTS,x=this.shelves[k+2]+1,y=this.shelves[k]+1;
    this.shelves[k+2]+=w+1;
    const c=(this.nc++)&1023,C=this.cells,q=c*CELL_INTS;
    C[q]=x;C[q+1]=y;C[q+2]=w;C[q+3]=h;C[q+4]=0;C[q+5]=0;
    this._dirty(y,y+h);
    return c;
  }
  _shelf(H,w){
    let S=this.shelves,best=-1,bh=1<<30;
    

    const near=H+Math.max(4,H>>2),F=this.fresh;
    for(let s=0;s<this.ns;s++){
      const k=s*SHELF_INTS;
      if(S[k+3]===SHELF_USED&&(F[s>>5]&(1<<(s&31)))&&S[k+1]>=H&&S[k+1]<=near&&S[k+1]<bh&&S[k+2]+w+2<=this.w){best=s;bh=S[k+1];}
    }
    if(best>=0){this.open[H>>2]=best;return best;}
    for(let s=0;s<this.ns;s++){const k=s*SHELF_INTS;if(S[k+3]===SHELF_FREE&&S[k+1]>=H&&S[k+1]<bh){best=s;bh=S[k+1];}}
    if(best<0&&this.top+H<=this.h){best=this._record();S=this.shelves;const k=best*SHELF_INTS;S[k]=this.top;S[k+1]=H;this.top+=H;}
    if(best>=0){
      let k=best*SHELF_INTS;
      if(S[k+1]-H>=4){
        
        const r=this._record();S=this.shelves;k=best*SHELF_INTS;
        const q=r*SHELF_INTS;S[q]=S[k]+H;S[q+1]=S[k+1]-H;S[q+2]=0;S[q+3]=SHELF_FREE;
        this.rows.fill(r,S[q],S[q]+S[q+1]);
        S[k+1]=H;
      }
      S[k+2]=0;S[k+3]=SHELF_USED;
      this.rows.fill(best,S[k],S[k]+H);
      
      this._dirty(S[k],S[k]+H);
      this.open[H>>2]=best;
      return best;
    }
    

    bh=1<<30;
    let last=-1;
    for(let s=0;s<this.ns;s++){
      const k=s*SHELF_INTS;
      if(S[k+3]!==SHELF_USED&&S[k+3]!==SHELF_PINNED)continue;
      if(S[k]+S[k+1]===this.top)last=s;
      if(S[k+1]>=H&&S[k+1]<bh&&S[k+2]+w+2<=this.w){best=s;bh=S[k+1];}
    }
    if(best<0&&last>=0){
      const k=last*SHELF_INTS;
      if(S[k+2]+w+2<=this.w&&S[k]+H<=this.h){S[k+1]=H;this.top=S[k]+H;this.rows.fill(last,S[k],this.top);best=last;}
    }
    return best;
  }
  
  _record(){
    const S=this.shelves;
    for(let s=0;s<this.ns;s++)if(S[s*SHELF_INTS+3]===SHELF_GONE)return s;
    if((this.ns+1)*SHELF_INTS>S.length)this.shelves=growI32(S,(this.ns+1)*SHELF_INTS);
    return this.ns++;
  }
  




  _free(){
    const S=this.shelves,L=this.live,MW=this.markWords,away=[],P=this.parts,F=this.figs,R=this.rows;
    L.set(this.fresh);
    for(const f of this.held)for(let q=F[2*f]*PART_INTS,e=q+F[2*f+1]*PART_INTS;q<e;q+=PART_INTS)
      if(P[q+6]<0){const s=R[P[q+5]];L[s>>5]|=1<<(s&31);}
    for(const sf of this.stage.surfaces)for(const l of sf.layers){
      const m=l.shelfMarks;
      if(!m||m.length!==MW||!l.usesMask||l.maskEpoch!==this.epoch)continue;
      if(l.el&&!l.el.isConnected){away.push(l);continue;}
      for(let i=0;i<MW;i++)L[i]|=m[i];
    }
    let freed=0;
    const row=this.w*this.step;
    for(let s=0;s<this.ns;s++){
      const k=s*SHELF_INTS;
      if(S[k+3]!==SHELF_USED||(L[s>>5]&(1<<(s&31))))continue;
      S[k+3]=SHELF_FREE;S[k+2]=0;
      this.data.fill(0,S[k]*row,(S[k]+S[k+1])*row);
      freed++;
    }
    if(!freed)return false;
    for(const l of away){
      const m=l.shelfMarks;
      for(let i=0;i<MW;i++){
        let b=m[i];
        while(b){const s=(i<<5)+31-Math.clz32(b);b&=~(1<<(s&31));if(S[s*SHELF_INTS+3]===SHELF_FREE){l.maskEpoch=-1;i=MW;break;}}
      }
    }
    
    const O=this.open;
    for(let i=0;i<O.length;i++)if(O[i]>=0&&S[O[i]*SHELF_INTS+3]===SHELF_FREE)O[i]=-1;
    for(const [key,f] of this.cache){
      if(f<0)continue;
      for(let q=F[2*f]*PART_INTS,e=q+F[2*f+1]*PART_INTS;q<e;q+=PART_INTS)
        if(P[q+6]<0&&S[R[P[q+5]]*SHELF_INTS+3]===SHELF_FREE){this.cache.delete(key);break;}
    }
    
    const order=[];
    for(let s=0;s<this.ns;s++)if(S[s*SHELF_INTS+3]!==SHELF_GONE)order.push(s);
    order.sort((a,b)=>S[a*SHELF_INTS]-S[b*SHELF_INTS]);
    for(let i=order.length-1;i>0;i--){
      const a=order[i-1]*SHELF_INTS,b=order[i]*SHELF_INTS;
      if(S[a+3]===SHELF_FREE&&S[b+3]===SHELF_FREE){S[a+1]+=S[b+1];S[b+3]=SHELF_GONE;R.fill(order[i-1],S[a],S[a]+S[a+1]);}
    }
    for(let i=order.length-1;i>=0;i--){
      const k=order[i]*SHELF_INTS;
      if(S[k+3]===SHELF_GONE)continue;
      if(S[k+3]!==SHELF_FREE||S[k]+S[k+1]!==this.top)break;
      this.top=S[k];S[k+3]=SHELF_GONE;
    }
    this.memo++;this.gen++;this.frees++;
    return true;
  }
  
  _dirty(y0,y1){
    const P=this.spans;
    for(let i=0;i<P.length;i+=2)if(y0<=P[i+1]+8&&y1>=P[i]-8){if(y0<P[i])P[i]=y0;if(y1>P[i+1])P[i+1]=y1;return;}
    P.push(y0,y1);
  }
  flush(){
    this.fresh.fill(0);this.held.length=0;this.tried=false;
    const P=this.spans;
    if(this.d1>this.d0)P.push(this.d0,Math.min(this.h,this.d1));
    this.d0=Infinity;this.d1=-1;
    if(!P.length)return;
    const n=P.length>>1,idx=[];
    for(let i=0;i<n;i++)idx.push(i);
    idx.sort((a,b)=>P[2*a]-P[2*b]);
    let a=P[2*idx[0]],b=P[2*idx[0]+1];
    for(let j=1;j<=n;j++){
      if(j<n&&P[2*idx[j]]<=b+8){if(P[2*idx[j]+1]>b)b=P[2*idx[j]+1];continue;}
      this.src.update(a*this.w,Math.min(this.h,b)*this.w);
      if(j<n){a=P[2*idx[j]];b=P[2*idx[j]+1];}
    }
    P.length=0;
  }
  
  _part(x,y,w,h,ax,ay,v){
    if((this.np+1)*PART_INTS>this.parts.length)this.parts=growI32(this.parts,(this.np+1)*PART_INTS);
    const P=this.parts,k=this.np++*PART_INTS;
    P[k]=x;P[k+1]=y;P[k+2]=w;P[k+3]=h;P[k+4]=ax;P[k+5]=ay;P[k+6]=v;
  }
  
  _flat(x,y,w,h,v){
    const P=this.parts;
    for(let q=this.np-1,n=0;q>=this.fp&&n<FLAT_BACK;q--,n++){
      const k=q*PART_INTS;
      if(P[k+6]===v&&P[k]===x&&P[k+2]===w&&P[k+1]+P[k+3]===y){P[k+3]+=h;return;}
    }
    this._part(x,y,w,h,0,0,v);
  }
  
  _fig(){
    if((this.nf+1)*2>this.figs.length)this.figs=growI32(this.figs,(this.nf+1)*2);
    const f=this.nf++;
    this.figs[2*f]=this.fp;this.figs[2*f+1]=this.np-this.fp;this.fp=this.np;
    return f;
  }
  _drop(){this.np=this.fp;}
  

  _ring(ax,ay,w,h){
    const D=this.data,st=this.step,AW=this.w;
    for(let y=0;y<h;y++){
      const o=((ay+y)*AW+ax)*st,e=o+(w-1)*st;
      if(st===1){D[o-1]=D[o];D[e+1]=D[e];}
      else{D[o-4]=D[o-3]=D[o-2]=D[o-1]=D[o];D[e+4]=D[e+5]=D[e+6]=D[e+7]=D[e];}
    }
    const top=(ay*AW+ax-1)*st,bottom=((ay+h-1)*AW+ax-1)*st,n=(w+2)*st,row=AW*st;
    D.copyWithin(top-row,top,top+n);D.copyWithin(bottom+row,bottom,bottom+n);
  }
  

  _cover(pts,base,np,sub,sub0,ns,ox,oy,w,h,rule,X,Y){
    if(this.whole||(w*h<=CELL_WHOLE&&h<=WHOLE_ROWS)){
      const c=this.alloc(w,h);
      if(c<0)return false;
      const ax=this.cells[c*CELL_INTS],ay=this.cells[c*CELL_INTS+1],st=this.step;
      const A=covBegin(w,h);
      covPolys(A,w,h,pts,base,np,sub,sub0,ns,ox,oy);
      covEnd(A,w,h,rule,this.data,(ay*this.w+ax)*st,this.w*st,st);
      this._part(X,Y,w,h,ax,ay,-1);
      this.pixels+=w*h;
      return true;
    }
    const A=covBeginEdges(w,h);
    covPolys(A,w,h,pts,base,np,sub,sub0,ns,ox,oy);
    COV_MK=null;
    return this._edges(A,w,h,rule,X,Y);
  }
  



  _edges(A,w,h,rule,X,Y){
    const W=w+2,cols=COV_COLS,MK=COV_MARKS,real=((w-1)>>TILE_SHIFT)+1,bands=((h-1)>>BAND_SHIFT)+1;
    const st=this.step,AW=this.w,odd=rule===RULE_EVENODD;
    if(bands+1>EDGE_FROM.length)EDGE_FROM=new Int32Array(2*(bands+1));
    const from=EDGE_FROM;
    let nr=0,nst=0;
    for(let b=0;b<bands;b++){
      from[b]=nr;
      const m=b*cols,y0=b<<BAND_SHIFT,bh=Math.min(BAND,h-y0),p0=b>0?from[b-1]:0,p1=nr;
      for(let c=0;c<real;){
        if(!MK[m+c]){c++;continue;}
        let e=c+1;
        while(e<real&&MK[m+e]&&e-c<RUN_TILES)e++;
        const x0=c<<TILE_SHIFT,x1=Math.min(w,e<<TILE_SHIFT);
        let s=-1;
        if(b>0)for(let q=p0;q<p1;q++)if(EDGE_RUNS[3*q]===x0&&EDGE_RUNS[3*q+1]===x1){const t=EDGE_RUNS[3*q+2];if(EDGE_STRIPS[4*t+3]+bh<=STRIP_ROWS)s=t;break;}
        if(s<0){
          if(4*(nst+1)>EDGE_STRIPS.length)EDGE_STRIPS=growI32(EDGE_STRIPS,4*(nst+1));
          s=nst++;EDGE_STRIPS[4*s]=x0;EDGE_STRIPS[4*s+1]=y0;EDGE_STRIPS[4*s+2]=x1-x0;EDGE_STRIPS[4*s+3]=0;
        }
        EDGE_STRIPS[4*s+3]+=bh;
        if(3*(nr+1)>EDGE_RUNS.length)EDGE_RUNS=growI32(EDGE_RUNS,3*(nr+1));
        EDGE_RUNS[3*nr]=x0;EDGE_RUNS[3*nr+1]=x1;EDGE_RUNS[3*nr+2]=s;nr++;
        c=e;
      }
    }
    from[bands]=nr;
    
    if(2*nst>EDGE_AT.length)EDGE_AT=new Int32Array(4*nst);
    let ok=true,px=0;
    for(let s=0;s<nst&&ok;s++){
      const c=this.alloc(EDGE_STRIPS[4*s+2]+2,EDGE_STRIPS[4*s+3]+2);
      if(c<0)ok=false;
      else{EDGE_AT[2*s]=this.cells[c*CELL_INTS]+1;EDGE_AT[2*s+1]=this.cells[c*CELL_INTS+1]+1;px+=EDGE_STRIPS[4*s+2]*EDGE_STRIPS[4*s+3];}
    }
    const R=EDGE_RUNS,S=EDGE_STRIPS,AT=EDGE_AT,D=this.data;
    for(let b=0;b<bands;b++){
      const y0=b<<BAND_SHIFT,bh=Math.min(BAND,h-y0),r0=from[b],r1=from[b+1],n=r1-r0;
      if((n+1)*BAND>EDGE_GAPS.length)EDGE_GAPS=new Uint8Array(2*(n+1)*BAND);
      const GV=EDGE_GAPS;
      for(let y=y0;y<y0+bh;y++){
        const row=y*W;
        let acc=0;
        for(let r=r0;r<r1;r++){
          const x0=R[3*r],x1=R[3*r+1];
          GV[(r-r0)*BAND+y-y0]=covByte(acc,odd);
          if(ok){
            const s=R[3*r+2];
            let o=((AT[2*s+1]+y-S[4*s+1])*AW+AT[2*s])*st;
            for(let x=x0;x<x1;x++){
              acc+=A[row+x];A[row+x]=0;
              let v=acc<0?-acc:acc;
              if(odd){v-=2*Math.floor(v/2);if(v>1)v=2-v;}
              else if(v>1)v=1;
              const byte=(v*255+0.5)|0;
              if(st===1)D[o++]=byte;else{D[o]=D[o+1]=D[o+2]=D[o+3]=byte;o+=4;}
            }
          }else for(let x=x0;x<x1;x++)A[row+x]=0;
        }
        GV[n*BAND+y-y0]=covByte(acc,odd);
        A[row+w]=0;A[row+w+1]=0;
      }
      if(!ok)continue;
      for(let g=0;g<=n;g++){
        const gx0=g===0?0:R[3*(r0+g-1)+1],gx1=g===n?w:R[3*(r0+g)];
        if(gx1<=gx0)continue;
        let v0=GV[g*BAND],ys=0;
        for(let i=1;i<=bh;i++){
          const v=i<bh?GV[g*BAND+i]:-1;
          if(v===v0)continue;
          if(v0>0)this._flat(X+gx0,Y+y0+ys,gx1-gx0,i-ys,v0);
          v0=v;ys=i;
        }
      }
    }
    if(!ok)return false;
    for(let s=0;s<nst;s++){
      this._ring(AT[2*s],AT[2*s+1],S[4*s+2],S[4*s+3]);
      this._part(X+S[4*s],Y+S[4*s+1],S[4*s+2],S[4*s+3],AT[2*s],AT[2*s+1],-2);
    }
    this.pixels+=px;
    return true;
  }
  




  _under(gx,gy,f,cx,cy){
    const n=this.np-this.fp,st=this.step,AW=this.w;
    if(n*PART_INTS>FOLD_PARTS.length)FOLD_PARTS=new Int32Array(2*n*PART_INTS);
    const mine=FOLD_PARTS;
    for(let i=0,from=this.fp*PART_INTS;i<n*PART_INTS;i++)mine[i]=this.parts[from+i];
    this.np=this.fp;
    const c0=this.figs[2*f]*PART_INTS,c1=c0+this.figs[2*f+1]*PART_INTS;
    for(let i=0;i<n;i++){
      const k=i*PART_INTS,x=gx+mine[k],y=gy+mine[k+1],w=mine[k+2],h=mine[k+3],ax=mine[k+4],ay=mine[k+5],v=mine[k+6];
      const D=this.data;
      if(v<0){
        
        if(w*h>FOLD_BYTES.length)FOLD_BYTES=new Uint8Array(2*w*h);
        const m=FOLD_BYTES;
        let all=false,any=false;
        for(let q=c0;q<c1;q+=PART_INTS){
          const P=this.parts,qx=cx+P[q],qy=cy+P[q+1],ix0=Math.max(x,qx),iy0=Math.max(y,qy),ix1=Math.min(x+w,qx+P[q+2]),iy1=Math.min(y+h,qy+P[q+3]);
          if(ix1<=ix0||iy1<=iy0)continue;
          const qv=P[q+6];
          if(qv===255&&ix0===x&&iy0===y&&ix1===x+w&&iy1===y+h){all=true;break;}
          if(!any){m.fill(0,0,w*h);any=true;}
          for(let Y=iy0;Y<iy1;Y++){
            const to=(Y-y)*w+ix0-x;
            if(qv>=0)m.fill(qv,to,to+ix1-ix0);
            else{let o=((P[q+5]+Y-qy)*AW+P[q+4]+ix0-qx)*st;for(let X=0;X<ix1-ix0;X++,o+=st)m[to+X]=D[o];}
          }
        }
        if(!all){
          if(!any)m.fill(0,0,w*h);
          for(let Y=0;Y<h;Y++){
            let o=((ay+Y)*AW+ax)*st;
            for(let X=0;X<w;X++,o+=st){
              const c=m[Y*w+X];
              if(c===255)continue;
              const b=(D[o]*c+127)/255|0;
              if(st===1)D[o]=b;else D[o]=D[o+1]=D[o+2]=D[o+3]=b;
            }
          }
          if(v===-2)this._ring(ax,ay,w,h);
        }
        this._part(mine[k],mine[k+1],w,h,ax,ay,v);
        continue;
      }
      for(let q=c0;q<c1;q+=PART_INTS){
        const P=this.parts,qx=cx+P[q],qy=cy+P[q+1],ix0=Math.max(x,qx),iy0=Math.max(y,qy),ix1=Math.min(x+w,qx+P[q+2]),iy1=Math.min(y+h,qy+P[q+3]);
        if(ix1<=ix0||iy1<=iy0)continue;
        const qv=P[q+6],iw=ix1-ix0,ih=iy1-iy0;
        if(qv>=0){
          const b=qv===255?v:(v*qv+127)/255|0;
          if(b>0)this._part(ix0-gx,iy0-gy,iw,ih,0,0,b);
        }else if(v===255)this._part(ix0-gx,iy0-gy,iw,ih,P[q+4]+ix0-qx,P[q+5]+iy0-qy,-1);
        else{
          const from=((P[q+5]+iy0-qy)*AW+P[q+4]+ix0-qx)*st,c=this.alloc(iw+2,ih+2);
          if(c<0)return false;
          const bx=this.cells[c*CELL_INTS]+1,by=this.cells[c*CELL_INTS+1]+1;
          for(let Y=0;Y<ih;Y++){
            let o=((by+Y)*AW+bx)*st,s=from+Y*AW*st;
            for(let X=0;X<iw;X++,o+=st,s+=st){
              const cv=D[s],b=cv===255?v:(v*cv+127)/255|0;
              if(st===1)D[o]=b;else D[o]=D[o+1]=D[o+2]=D[o+3]=b;
            }
          }
          this.pixels+=iw*ih;
          this._ring(bx,by,iw,ih);
          this._part(ix0-gx,iy0-gy,iw,ih,bx,by,-2);
        }
      }
    }
    return true;
  }
  


  _underRect(gx,gy,px0,py0,px1,py1){
    const n=this.np-this.fp,st=this.step,AW=this.w,D=this.data;
    if(n*PART_INTS>FOLD_PARTS.length)FOLD_PARTS=new Int32Array(2*n*PART_INTS);
    const mine=FOLD_PARTS;
    for(let i=0,from=this.fp*PART_INTS;i<n*PART_INTS;i++)mine[i]=this.parts[from+i];
    this.np=this.fp;
    for(let i=0;i<n;i++){
      const k=i*PART_INTS,x=gx+mine[k],y=gy+mine[k+1],w=mine[k+2],h=mine[k+3],ax=mine[k+4],ay=mine[k+5],v=mine[k+6];
      if(v<0){
        for(let Y=0;Y<h;Y++){
          const wy=Math.max(0,Math.min(y+Y+1,py1)-Math.max(y+Y,py0));
          let o=((ay+Y)*AW+ax)*st;
          for(let X=0;X<w;X++,o+=st){
            const wx=Math.max(0,Math.min(x+X+1,px1)-Math.max(x+X,px0)),b=(D[o]*wx*wy+0.5)|0;
            if(st===1)D[o]=b;else D[o]=D[o+1]=D[o+2]=D[o+3]=b;
          }
        }
        if(v===-2)this._ring(ax,ay,w,h);
        this._part(mine[k],mine[k+1],w,h,ax,ay,v);
        continue;
      }
      const nx=rectCuts(CUTS_X,x,x+w,px0,px1),ny=rectCuts(CUTS_Y,y,y+h,py0,py1);
      for(let j=0;j<ny-1;j++){
        const ya=CUTS_Y[j],yb=CUTS_Y[j+1],wy=Math.max(0,Math.min(ya+1,py1)-Math.max(ya,py0));
        for(let q=0;q<nx-1;q++){
          const xa=CUTS_X[q],xb=CUTS_X[q+1],wx=Math.max(0,Math.min(xa+1,px1)-Math.max(xa,px0)),b=(v*wx*wy+0.5)|0;
          if(b>0)this._flat(xa-gx,ya-gy,xb-xa,yb-ya,b);
        }
      }
    }
  }
  
  bytes(f,w,h){
    const out=new Uint8Array(w*h),P=this.parts,D=this.data,st=this.step;
    for(let q=this.figs[2*f]*PART_INTS,e=q+this.figs[2*f+1]*PART_INTS;q<e;q+=PART_INTS){
      const x=P[q],y=P[q+1],pw=P[q+2],ph=P[q+3],v=P[q+6];
      for(let j=0;j<ph;j++)for(let i=0;i<pw;i++){
        const X=x+i,Y=y+j;
        if(X<0||Y<0||X>=w||Y>=h)continue;
        out[Y*w+X]=v<0?D[((P[q+5]+j)*this.w+P[q+4]+i)*st]:v;
      }
    }
    return out;
  }
  

  shape(L,i){
    const o=L.ops,k=i*OP_STRIDE,X=L.xo,j=i*XS;
    const bx0=o[k+21],by0=o[k+22],bw=o[k+23]-bx0,bh=o[k+24]-by0;
    if(!(bw>0&&bh>0))return -1;
    const base=X[j],np=X[j+1],sub0=X[j+2],ns=X[j+3],rule=X[j+4],stroke=X[j+5]===1;
    const clip=L.clips[i],fold=clipIsCell(clip)?clip:null;
    const P=L.pts,S=L.subs;
    this.whole=this.stage.scale<1;this.held.length=0;
    const key=shapeKey(L,i,this.whole?4:0,fold);
    const hit=this.cache.get(key);
    if(hit!==undefined){this.hits++;return hit===CELL_NONE?-1:hit;}
    let pts=P,pb=base,pn=np,sub=S,sb=sub0,sn=ns,tx0=bx0,ty0=by0,w=bw,h=bh,fill=rule;
    if(stroke){
      const out=strokeOutline(P,base,np,S,L.cls,sub0,ns,o[k+2],o[k+3],o[k+4],o[k+5],o[k+6],o[k+7],X[j+6],X[j+7],X[j+8],X[j+9],L.dashes,X[j+10],X[j+11],X[j+12]);
      pts=out.pts;pb=0;pn=out.np;sub=out.sub;sb=0;sn=out.ns;fill=RULE_NONZERO;
      tx0=Math.max(bx0,Math.floor(out.x0));ty0=Math.max(by0,Math.floor(out.y0));
      w=Math.min(bx0+bw,Math.ceil(out.x1))-tx0;h=Math.min(by0+bh,Math.ceil(out.y1))-ty0;
    }
    if(!(w>0&&h>0)||pn<3){this.cache.set(key,CELL_NONE);return -1;}
    let cf=-1;
    if(fold){cf=this.clip(L,fold);if(cf<0){if(!this.overflow)this.cache.set(key,CELL_NONE);return -1;}}
    
    if(!this._cover(pts,pb,pn,sub,sb,sn,tx0,ty0,w,h,fill,tx0-bx0,ty0-by0)
      ||(fold&&!this._under(bx0,by0,cf,Math.floor(Math.max(0,fold.x0)),Math.floor(Math.max(0,fold.y0))))){this._drop();return -1;}
    this.rasters++;
    const f=this._fig();
    this.cache.set(key,f);
    return f;
  }
  

  clip(L,c){
    if(c.cellEpoch===this.memo){if(c.cell>=0)this.held.push(c.cell);return c.cell;}
    const x0=Math.floor(Math.max(0,c.x0)),y0=Math.floor(Math.max(0,c.y0)),w=Math.ceil(Math.min(L.w,c.x1))-x0,h=Math.ceil(Math.min(L.h,c.y1))-y0;
    if(!(w>0&&h>0))return -1;
    this.whole=this.stage.scale<1;
    const ch=clipHash(c);
    hashStart(this.whole?0x434c4951:0x434c4950);hashInt(ch/2097152);hashInt(ch%2097152);hashInt(x0);hashInt(y0);hashInt(w);hashInt(h);
    const key=hashKey();
    let cell=this.cache.get(key);
    if(cell===undefined){
      const m=c.mask,parent=m?m.parent:null;
      let pc=-1;
      if(parent&&(clipIsCell(parent)||parent.axis!==true)){pc=this.clip(L,parent);if(pc<0)return -1;}
      let ok;
      if(m)ok=this._cover(m.pts,0,m.np,m.sub,0,m.ns,x0,y0,w,h,m.rule,0,0);
      else{CLIP_SUB[0]=0;ok=this._cover(c.poly,0,c.n,CLIP_SUB,0,1,x0,y0,w,h,RULE_NONZERO,0,0);}
      if(ok&&pc>=0)ok=this._under(x0,y0,pc,Math.floor(Math.max(0,parent.x0)),Math.floor(Math.max(0,parent.y0)));
      if(!ok){this._drop();return -1;}
      
      if(pc<0&&parent&&(parent.x0>x0||parent.y0>y0||parent.x1<x0+w||parent.y1<y0+h))this._underRect(x0,y0,parent.x0,parent.y0,parent.x1,parent.y1);
      this.rasters++;
      cell=this._fig();
      this.cache.set(key,cell);
    }
    c.cell=cell;c.cellEpoch=this.memo;
    if(cell>=0)this.held.push(cell);
    return cell;
  }
  destroy(){try{this.src?.destroy();}catch(_){}}
}
const CLIP_SUB=new Int32Array(1);


function shapeKey(L,i,seed,fold){
  const o=L.ops,k=i*OP_STRIDE,X=L.xo,j=i*XS;
  const bx0=o[k+21],by0=o[k+22],bw=o[k+23]-bx0,bh=o[k+24]-by0;
  const base=X[j],np=X[j+1],sub0=X[j+2],ns=X[j+3],rule=X[j+4],stroke=X[j+5]===1;
  const P=L.pts,S=L.subs;
  hashStart((stroke?2:0)+rule+seed);
  hashPairs(P,2*base,np,bx0,by0);
  for(let q=0;q<ns;q++)hashInt(S[sub0+q]);
  hashInt(bw);hashInt(bh);
  if(stroke){
    for(let q=0;q<ns;q++)hashInt(L.cls[sub0+q]);
    hashNum(X[j+6]*256);hashInt(X[j+7]*3+X[j+8]);hashNum(X[j+9]);
    for(let q=0;q<4;q++)hashInt(Math.round(o[k+2+q]*65536));
    
    for(let q=0;q<X[j+11];q++)hashNum(L.dashes[X[j+10]+q]);
    if(X[j+11]>0)hashNum(X[j+12]);
  }
  if(fold){const h=clipHash(fold);hashInt(h/2097152);hashInt(h%2097152);hashInt(bx0);hashInt(by0);}
  return hashKey();
}






























const BAND_ROWS=16,BAND_TILE=16,BAND_MAX_ENTRIES=32768,BAND_KEEP=2048,BAND_FLOATS=1<<21;
const BANDS_NONE={n:0,nb:0,T:null,B:null,ox:0,oy:0,w:0,h:0,odd:false};

const BANDS_ONCE={n:0,nb:0,T:null,B:null,ox:0,oy:0,w:0,h:0,odd:false,t0:0,b0:0};



const BAND_ARENA_T=1<<18,BAND_ARENA_B=1<<16,BAND_ARENA_SLOTS=1024,BAND_SLOT=10;
function bandArena(st){
  return st.bandArena||(st.bandArena={T:new Float32Array(BAND_ARENA_T),B:new Int32Array(BAND_ARENA_B),M:new Float64Array(BAND_ARENA_SLOTS*BAND_SLOT),
    R:new Map(),nt:0,nb:0,ns:0,turns:0});
}


function bandNote(A,key,e){
  const nt=4*e.n,nb=6*e.nb;
  if(nt>BAND_ARENA_T||nb>BAND_ARENA_B)return false;
  if(A.nt+nt>BAND_ARENA_T||A.nb+nb>BAND_ARENA_B||A.ns>=BAND_ARENA_SLOTS){A.R.clear();A.nt=0;A.nb=0;A.ns=0;A.turns++;}
  const T=A.T,B=A.B,M=A.M,OT=e.T,OB=e.B,t0=A.nt,b0=A.nb,s=A.ns++,m=s*BAND_SLOT;
  for(let q=0;q<nt;q++)T[t0+q]=OT[q];
  for(let q=0;q<nb;q++)B[b0+q]=OB[q];
  M[m]=t0;M[m+1]=e.n;M[m+2]=b0;M[m+3]=e.nb;M[m+4]=e.ox;M[m+5]=e.oy;M[m+6]=e.w;M[m+7]=e.h;M[m+8]=e.odd?1:0;M[m+9]=0;
  A.nt+=nt;A.nb+=nb;
  A.R.set(key,s);
  return true;
}

function bandAt(A,s){
  const M=A.M,m=s*BAND_SLOT,R=BANDS_ONCE;
  R.T=A.T;R.t0=M[m];R.n=M[m+1];R.B=A.B;R.b0=M[m+2];R.nb=M[m+3];R.ox=M[m+4];R.oy=M[m+5];R.w=M[m+6];R.h=M[m+7];R.odd=M[m+8]===1;
  return R;
}

function bandOwn(A,s){
  const M=A.M,m=s*BAND_SLOT,t0=M[m],n=M[m+1],b0=M[m+2],nb=M[m+3];
  return {n,nb,T:A.T.slice(t0,t0+4*n),B:A.B.slice(b0,b0+6*nb),ox:M[m+4],oy:M[m+5],w:M[m+6],h:M[m+7],odd:M[m+8]===1};
}

function bandsKept(R){
  const T=new Float32Array(4*R.n),B=new Int32Array(6*R.nb);
  for(let q=0;q<4*R.n;q++)T[q]=BAND_OT[q];
  B.set(BAND_OB.subarray(0,6*R.nb));
  return {n:R.n,nb:R.nb,T,B,ox:R.ox,oy:R.oy,w:R.w,h:R.h,odd:R.odd};
}



let BAND_E=new Float64Array(1024),BAND_C=new Int32Array(256),BAND_L=new Int32Array(1024),BAND_F=new Int32Array(256);
let BAND_K=new Float64Array(1536),TILE_C=new Int32Array(256),TILE_L=new Int32Array(1024),TILE_F=new Int32Array(256);
let TILE_ORD=new Int32Array(256),TILE_OC=new Int32Array(256);
let UP_Y=new Float64Array(64),UP_D=new Float64Array(64),UP_S=new Float64Array(128),UP_N=0;
let BAND_OT=new Float64Array(4096),BAND_OB=new Int32Array(1536);
const BAND_OUT={nt:0,nq:0};
function bandsOf(L,i,bx0,by0,bw,bh,keep){
  const o=L.ops,k=i*OP_STRIDE,X=L.xo,j=i*XS;
  const base=X[j],np=X[j+1],sub0=X[j+2],ns=X[j+3];
  let P=L.pts,pb=base,pn=np,S=L.subs,sb=sub0,sn=ns,odd=X[j+4]===RULE_EVENODD,tx0=bx0,ty0=by0,w=bw,h=bh;
  if(X[j+5]===1){
    const out=strokeOutline(P,base,np,S,L.cls,sub0,ns,o[k+2],o[k+3],o[k+4],o[k+5],o[k+6],o[k+7],X[j+6],X[j+7],X[j+8],X[j+9],L.dashes,X[j+10],X[j+11],X[j+12]);
    P=out.pts;pb=0;pn=out.np;S=out.sub;sb=0;sn=out.ns;odd=false;
    tx0=Math.max(bx0,Math.floor(out.x0));ty0=Math.max(by0,Math.floor(out.y0));
    w=Math.min(bx0+bw,Math.ceil(out.x1))-tx0;h=Math.min(by0+bh,Math.ceil(out.y1))-ty0;
  }
  if(!(w>0&&h>0)||pn<3)return BANDS_NONE;
  if(w>=CELL_PACK||h>=CELL_PACK)return null;
  
  let E=BAND_E,ne=0;
  for(let si=0;si<sn;si++){
    const first=pb+S[sb+si],end=pb+(si+1<sn?S[sb+si+1]:pn);
    if(end-first<3)continue;
    let px=P[2*(end-1)]-tx0,py=P[2*(end-1)+1]-ty0;
    for(let q=first;q<end;q++){
      const x=P[2*q]-tx0,y=P[2*q+1]-ty0;
      if(y!==py){
        if(4*ne+4>E.length){const t=new Float64Array(2*E.length);t.set(E);E=BAND_E=t;}
        E[4*ne]=px;E[4*ne+1]=py;E[4*ne+2]=x;E[4*ne+3]=y;ne++;
      }
      px=x;py=y;
    }
  }
  if(ne===0)return BANDS_NONE;
  
  const R=BAND_ROWS,nb=Math.ceil(h/R);
  if(nb+1>BAND_C.length)BAND_C=new Int32Array(2*(nb+1));
  if(nb>BAND_F.length)BAND_F=new Int32Array(2*nb);
  const C=BAND_C,F=BAND_F;C.fill(0,0,nb+1);F.fill(0,0,nb);
  let total=0;
  for(let e=0;e<ne;e++){
    const y0=E[4*e+1],y1=E[4*e+3],lo=y0<y1?y0:y1,hi=y0<y1?y1:y0;
    const b0=Math.max(0,Math.floor((lo-1)/R)),b1=Math.min(nb-1,Math.ceil((hi+1)/R)-1);
    for(let q=b0;q<=b1;q++)C[q+1]++;
    if(b1>=b0)total+=b1-b0+1;
  }
  if(total>BAND_MAX_ENTRIES)return null;
  for(let q=0;q<nb;q++)C[q+1]+=C[q];
  if(total>BAND_L.length)BAND_L=new Int32Array(2*total);
  const LS=BAND_L;
  for(let e=0;e<ne;e++){
    const y0=E[4*e+1],y1=E[4*e+3],lo=y0<y1?y0:y1,hi=y0<y1?y1:y0;
    const b0=Math.max(0,Math.floor((lo-1)/R)),b1=Math.min(nb-1,Math.ceil((hi+1)/R)-1);
    for(let q=b0;q<=b1;q++)LS[C[q]+F[q]++]=e;
  }
  BAND_OUT.nt=0;BAND_OUT.nq=0;
  for(let q=0;q<nb;q++){
    const n=C[q+1]-C[q];
    if(n>0&&!bandTiles(E,LS,C[q],n,q*R,Math.min(h,(q+1)*R),w))return null;
  }
  if(BAND_OUT.nt>2*BAND_MAX_ENTRIES)return null;
  if(BAND_OUT.nq===0)return BANDS_NONE;
  const once=BANDS_ONCE;
  once.n=BAND_OUT.nt;once.nb=BAND_OUT.nq;once.T=BAND_OT;once.B=BAND_OB;once.t0=0;once.b0=0;once.ox=tx0-bx0;once.oy=ty0-by0;once.w=w;once.h=h;once.odd=odd;
  return keep?bandsKept(once):once;
}


function bandTiles(E,LS,at,n,y0,y1,w){
  const ot=BAND_OUT.nt,oq=BAND_OUT.nq;
  if(bandTry(E,LS,at,n,y0,y1,w))return true;
  BAND_OUT.nt=ot;BAND_OUT.nq=oq;
  if(y1-y0<=1)return false;
  const m=y0+((y1-y0)>>1);
  return bandTiles(E,LS,at,n,y0,m,w)&&bandTiles(E,LS,at,n,m,y1,w);
}

function bandRoom(nt,nq){
  if(4*(BAND_OUT.nt+nt)>BAND_OT.length){const t=new Float64Array(Math.max(2*BAND_OT.length,4*(BAND_OUT.nt+nt)));t.set(BAND_OT.subarray(0,4*BAND_OUT.nt));BAND_OT=t;}
  if(6*(BAND_OUT.nq+nq)>BAND_OB.length){const t=new Int32Array(Math.max(2*BAND_OB.length,6*(BAND_OUT.nq+nq)));t.set(BAND_OB.subarray(0,6*BAND_OUT.nq));BAND_OB=t;}
}

function upStep(y,d){
  let lo=0,hi=UP_N;
  while(lo<hi){const mid=(lo+hi)>>1;if(UP_Y[mid]<y)lo=mid+1;else hi=mid;}
  if(lo<UP_N&&UP_Y[lo]===y){UP_D[lo]+=d;return;}
  if(UP_N+1>UP_Y.length){
    const a=new Float64Array(2*UP_Y.length),b=new Float64Array(2*UP_Y.length);
    a.set(UP_Y);b.set(UP_D);UP_Y=a;UP_D=b;
  }
  UP_Y.copyWithin(lo+1,lo,UP_N);UP_D.copyWithin(lo+1,lo,UP_N);
  UP_Y[lo]=y;UP_D[lo]=d;UP_N++;
}


function upEdges(){
  let nu=0,wnd=0,lastW=0,lastEnd=NaN;
  for(let p=0;p<UP_N-1;p++){
    wnd+=UP_D[p];
    const ya=UP_Y[p],yb=UP_Y[p+1];
    if(wnd===0){lastW=0;continue;}
    const c=wnd<0?-wnd:wnd;
    if(wnd===lastW&&lastEnd===ya){
      for(let r=nu-c;r<nu;r++){if(wnd>0)UP_S[2*r+1]=yb;else UP_S[2*r]=yb;}
    }else{
      if(2*(nu+c)>UP_S.length){const t=new Float64Array(Math.max(2*UP_S.length,4*(nu+c)));t.set(UP_S);UP_S=t;}
      for(let r=0;r<c;r++){UP_S[2*nu]=wnd>0?ya:yb;UP_S[2*nu+1]=wnd>0?yb:ya;nu++;}
    }
    lastW=wnd;lastEnd=yb;
  }
  return nu;
}
function bandTry(E,LS,at,n,y0,y1,w){
  const TW=BAND_TILE,nt=Math.ceil(w/TW),lo0=y0-1,hi0=y1+1;
  if(6*n>BAND_K.length)BAND_K=new Float64Array(12*n);
  const K=BAND_K;
  

  let m=0,tmax=-1,tmin=nt,cut=false;
  for(let a=0;a<n;a++){
    const e=LS[at+a],x0=E[4*e],ey0=E[4*e+1],x1=E[4*e+2],ey1=E[4*e+3];
    const up=ey0<ey1,lo=up?ey0:ey1,hi=up?ey1:ey0;
    const ya=lo>lo0?lo:lo0,yb=hi<hi0?hi:hi0;
    if(!(yb>ya))continue;
    const g=(x1-x0)/(ey1-ey0),xa=x0+(ya-ey0)*g,xb=x0+(yb-ey0)*g,mn=xa<xb?xa:xb,mx=xa<xb?xb:xa;
    let ta=Math.floor((mn-1)/TW),tb=Math.ceil((mx+1)/TW)-1;
    
    if(ta>=nt){cut=true;continue;}
    if(tb>=nt)tb=nt-1;
    if(tb<0){ta=-1;tb=-1;tmin=0;}
    else{if(ta<0)ta=0;if(ta<tmin)tmin=ta;}
    K[6*m]=ya;K[6*m+1]=yb;K[6*m+2]=up?1:-1;K[6*m+3]=ta;K[6*m+4]=tb;K[6*m+5]=e;
    if(tb>tmax)tmax=tb;
    m++;
  }
  if(m===0)return true;
  
  if(nt+2>TILE_C.length)TILE_C=new Int32Array(2*(nt+2));
  if(nt+2>TILE_F.length)TILE_F=new Int32Array(2*(nt+2));
  const TC=TILE_C,TF=TILE_F;TC.fill(0,0,nt+1);TF.fill(0,0,nt);
  let cross=0;
  for(let a=0;a<m;a++){const ta=K[6*a+3],tb=K[6*a+4];if(ta<0)continue;for(let t=ta;t<=tb;t++)TC[t+1]++;cross+=tb-ta+1;}
  for(let t=0;t<nt;t++)TC[t+1]+=TC[t];
  if(cross>TILE_L.length)TILE_L=new Int32Array(2*cross);
  const TL=TILE_L;
  for(let a=0;a<m;a++){const ta=K[6*a+3],tb=K[6*a+4];if(ta<0)continue;for(let t=ta;t<=tb;t++)TL[TC[t]+TF[t]++]=a;}
  

  if(m>TILE_ORD.length)TILE_ORD=new Int32Array(2*m);
  if(nt+2>TILE_OC.length)TILE_OC=new Int32Array(2*(nt+2));
  const ORD=TILE_ORD,OC=TILE_OC;OC.fill(0,0,nt+2);
  for(let a=0;a<m;a++)OC[K[6*a+4]+2]++;
  for(let b=0;b<=nt;b++)OC[b+1]+=OC[b];
  for(let a=0;a<m;a++)ORD[OC[K[6*a+4]+1]++]=a;
  

  UP_N=0;
  let left=0,nu=0,version=0,prevT=-2,prevQ=-1,prevV=-1;
  const last=cut?nt-1:tmax;
  for(let t=tmin;t<=last;t++){
    const now=OC[t];
    if(now>left){
      for(let p=left;p<now;p++){const a=ORD[p];upStep(K[6*a],K[6*a+2]);upStep(K[6*a+1],-K[6*a+2]);}
      left=now;nu=upEdges();version++;
    }
    const c0=TC[t],c1=TC[t+1],nc=c1-c0,cnt=nc+nu;
    if(cnt===0)continue;
    if(cnt>EDGESUM_MAX)return false;
    const qx=t*TW,qw=Math.min(TW,w-qx);
    if(nc===0&&prevT===t-1&&prevV===version){
      
      BAND_OB[6*prevQ+2]+=qw;prevT=t;continue;
    }
    bandRoom(cnt,1);
    const OT=BAND_OT,start=BAND_OUT.nt;
    let s=start;
    for(let c=c0;c<c1;c++){const e=K[6*TL[c]+5];OT[4*s]=E[4*e];OT[4*s+1]=E[4*e+1];OT[4*s+2]=E[4*e+2];OT[4*s+3]=E[4*e+3];s++;}
    for(let u=0;u<nu;u++){OT[4*s]=-2;OT[4*s+1]=UP_S[2*u];OT[4*s+2]=-2;OT[4*s+3]=UP_S[2*u+1];s++;}
    BAND_OUT.nt=s;
    const q=BAND_OUT.nq++,B=BAND_OB;
    B[6*q]=qx;B[6*q+1]=y0;B[6*q+2]=qw;B[6*q+3]=y1-y0;B[6*q+4]=start;B[6*q+5]=cnt;
    if(nc===0){prevT=t;prevQ=q;prevV=version;}else{prevT=-2;prevQ=-1;prevV=-1;}
  }
  return true;
}






const SOURCE_SIZE=[0,0],SOURCE_KIND=new WeakMap();
const KIND_IMAGE=1,KIND_VIDEO=2,KIND_OTHER=3;
function sourceKind(img){
  if(typeof img!=='object')return KIND_OTHER;
  let k=SOURCE_KIND.get(img);
  if(k===undefined){
    k=typeof HTMLImageElement!=='undefined'&&img instanceof HTMLImageElement?KIND_IMAGE
      :typeof HTMLVideoElement!=='undefined'&&img instanceof HTMLVideoElement?KIND_VIDEO:KIND_OTHER;
    SOURCE_KIND.set(img,k);
  }
  return k;
}
function sourceSize(img){
  if(!img)return null;
  const kind=sourceKind(img);
  if(kind===KIND_IMAGE){
    if(!img.complete||!img.naturalWidth)return null;
    SOURCE_SIZE[0]=img.naturalWidth;SOURCE_SIZE[1]=img.naturalHeight;
    return SOURCE_SIZE;
  }
  if(kind===KIND_VIDEO)return undefined;
  const w=Number(img.width),h=Number(img.height);
  if(!(w>0&&h>0))return null;
  SOURCE_SIZE[0]=w;SOURCE_SIZE[1]=h;
  return SOURCE_SIZE;
}















const IN_MEMORY=new WeakSet();
function heldInMemory(img){
  if(typeof ImageBitmap!=='undefined'&&img instanceof ImageBitmap)return true;
  if(typeof HTMLImageElement!=='undefined'&&img instanceof HTMLImageElement)return true;
  return IN_MEMORY.has(img);
}





const BY_PARTS=new WeakSet(),PARTS_LEFT=new WeakSet();
const PART_MARGINS=[0,4,8,16,32,64],PART_IDLE_RENDERS=120,PART_TIGHT_RENDERS=30,PART_SHARE=0.25,PART_SIDE_MAX=4096;
const PART_SKIP=Object.freeze({src:null});

function partCut(img,x,y,w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d',{willReadFrequently:true});
  g.imageSmoothingEnabled=false;g.drawImage(img,x,y,w,h,0,0,w,h);
  return c;
}
function levelSide(n,k){const s=(n+(1<<k)-1)>>k;return s<1?1:s;}
const LEVEL_MAX=12;
function levelOf(W,H,a,b,c,d,sx,sy,sw,sh,dx,dy,dw,dh){
  const fr=Math.fround;
  
  const sl=fr(sx),st=fr(sy),sr=fr(sl+fr(sw)),sb=fr(st+fr(sh));
  const dl=fr(dx),dt=fr(dy),dr=fr(dl+fr(dw)),db=fr(dt+fr(dh));
  const kx=fr(fr(dr-dl)/fr(sr-sl)),ky=fr(fr(db-dt)/fr(sb-st));
  
  const m0=fr(fr(a)*kx),m1=fr(fr(b)*kx),m2=fr(fr(c)*ky),m3=fr(fr(d)*ky);
  let X,Y;
  if(m1===0&&m2===0){X=Math.abs(m0);Y=Math.abs(m3);}
  else{X=fr(Math.sqrt(fr(fr(m0*m0)+fr(m1*m1))));Y=fr(Math.sqrt(fr(fr(m2*m2)+fr(m3*m3))));}
  
  const tw=Math.ceil(fr(fr(W)*X)),th=Math.ceil(fr(fr(H)*Y));
  if(!(tw>=0&&th>=0))return 0;
  let k=0;
  for(;k<LEVEL_MAX;k++){
    if(levelSide(W,k+1)<tw||levelSide(H,k+1)<th)break;
    if(levelSide(W,k)===1&&levelSide(H,k)===1)break;
  }
  return k;
}
const LEVEL_PTS=[0,0,0,0,0,0,1,0,0,0,1,1,0,0,0,1],LEVEL_CLAMP=[0,0,1,1];
const FRAME_PTS=[0,0,0,0,0,0,1,0,0,0,1,1,0,0,0,1],FRAME_CLAMP=[0,0,1,1];

class Painter{
  constructor(layer){
    this._L=layer;this._st=newState();this._stack=[];
    
    this._spare=[];
    

    this._path=new PathData();this._tmp=new PathData();
    
    this._calls={v:new Float64Array(256),n:0,rect:false,a:NaN,b:0,c:0,d:0,e:0,f:0,snapL:null,snapList:-1,snapN:-1,snapAt:0};
    this._extra=Object.create(null);
  }
  get canvas(){return this._L.el;}
  


  get list(){return this._L.list;}
  
  save(){const s=this._stack;s.push(copyState(this._spare.pop()||newState(),this._st));}
  restore(){const s=this._stack;if(s.length){const t=s.pop();copyState(this._st,t);this._spare.push(t);}}
  reset(){this._st=newState();this._stack.length=0;this.beginPath();this._L.clearAll();}
  get globalAlpha(){return this._st.alpha;}
  set globalAlpha(v){v=+v;if(v>=0&&v<=1)this._st.alpha=v;}
  get globalCompositeOperation(){return this._st.op;}
  set globalCompositeOperation(v){if(ALL_COMPOSITES.has(v))this._st.op=v;}
  get imageSmoothingEnabled(){return this._st.smooth;}
  set imageSmoothingEnabled(v){this._st.smooth=!!v;}
  get imageSmoothingQuality(){return this._st.quality;}
  set imageSmoothingQuality(v){if(v in QUALITY)this._st.quality=v;}
  get fillStyle(){return this._st.fill;}
  set fillStyle(v){
    const s=this._st;
    if(typeof v==='string'){const c=parseColour(v);if(c){s.fill=c.norm;s.fillC=c;s.fillG=null;}return;}
    if(v&&typeof v==='object'){s.fill=v;s.fillC=null;s.fillG=GRADS.get(v)||null;}
  }
  get strokeStyle(){return this._st.stroke;}
  set strokeStyle(v){
    const s=this._st;
    if(typeof v==='string'){const c=parseColour(v);if(c){s.stroke=c.norm;s.strokeC=c;s.strokeG=null;}return;}
    if(v&&typeof v==='object'){s.stroke=v;s.strokeC=null;s.strokeG=GRADS.get(v)||null;}
  }
  get lineWidth(){return this._st.lineWidth;}
  set lineWidth(v){v=+v;if(v>0&&Number.isFinite(v))this._st.lineWidth=v;}
  get lineCap(){return this._st.lineCap;}
  set lineCap(v){if(v==='butt'||v==='round'||v==='square')this._st.lineCap=v;}
  get lineJoin(){return this._st.lineJoin;}
  set lineJoin(v){if(v==='miter'||v==='round'||v==='bevel')this._st.lineJoin=v;}
  get miterLimit(){return this._st.miterLimit;}
  set miterLimit(v){v=+v;if(v>0&&Number.isFinite(v))this._st.miterLimit=v;}
  get lineDashOffset(){return this._st.dashOffset;}
  set lineDashOffset(v){v=+v;if(Number.isFinite(v))this._st.dashOffset=v;}
  setLineDash(list){if(Array.isArray(list)&&list.every(x=>Number.isFinite(+x)&&+x>=0))this._st.dash=list.length%2?list.concat(list).map(Number):list.map(Number);}
  getLineDash(){return this._st.dash.slice();}
  get shadowBlur(){return this._st.shadowBlur;}
  set shadowBlur(v){v=+v;if(v>=0&&Number.isFinite(v))this._st.shadowBlur=v;}
  get shadowColor(){return this._st.shadowColor;}
  set shadowColor(v){const c=parseColour(v);if(c)this._st.shadowColor=c.norm;}
  get shadowOffsetX(){return this._st.shadowOffsetX;}
  set shadowOffsetX(v){v=+v;if(Number.isFinite(v))this._st.shadowOffsetX=v;}
  get shadowOffsetY(){return this._st.shadowOffsetY;}
  set shadowOffsetY(v){v=+v;if(Number.isFinite(v))this._st.shadowOffsetY=v;}
  get font(){return this._st.font;}
  set font(v){if(typeof v==='string'&&v)this._st.font=v;}
  get textAlign(){return this._st.textAlign;}
  set textAlign(v){if(['start','end','left','right','center'].includes(v))this._st.textAlign=v;}
  get textBaseline(){return this._st.textBaseline;}
  set textBaseline(v){if(['top','hanging','middle','alphabetic','ideographic','bottom'].includes(v))this._st.textBaseline=v;}
  get direction(){return this._st.direction;}
  set direction(v){if(['ltr','rtl','inherit'].includes(v))this._st.direction=v;}
  get filter(){return this._st.filter;}
  set filter(v){if(typeof v==='string')this._st.filter=v;}
  getContextAttributes(){return {alpha:true,colorSpace:'srgb',desynchronized:false,willReadFrequently:false};}
  isContextLost(){return false;}
  
  setTransform(a,b,c,d,e,f){
    const s=this._st;
    if(a&&typeof a==='object'){const m=a;a=m.a??m.m11??1;b=m.b??m.m12??0;c=m.c??m.m21??0;d=m.d??m.m22??1;e=m.e??m.m41??0;f=m.f??m.m42??0;}
    else if(arguments.length===0){a=1;b=0;c=0;d=1;e=0;f=0;}
    a=+a;b=+b;c=+c;d=+d;e=+e;f=+f;
    if(!(Number.isFinite(a)&&Number.isFinite(b)&&Number.isFinite(c)&&Number.isFinite(d)&&Number.isFinite(e)&&Number.isFinite(f)))return;
    s.a=a;s.b=b;s.c=c;s.d=d;s.e=e;s.f=f;
  }
  resetTransform(){this.setTransform(1,0,0,1,0,0);}
  getTransform(){const s=this._st;return new DOMMatrix([s.a,s.b,s.c,s.d,s.e,s.f]);}
  transform(a,b,c,d,e,f){
    const s=this._st;
    a=+a;b=+b;c=+c;d=+d;e=+e;f=+f;
    if(!(Number.isFinite(a)&&Number.isFinite(b)&&Number.isFinite(c)&&Number.isFinite(d)&&Number.isFinite(e)&&Number.isFinite(f)))return;
    const na=s.a*a+s.c*b,nb=s.b*a+s.d*b,nc=s.a*c+s.c*d,nd=s.b*c+s.d*d,ne=s.a*e+s.c*f+s.e,nf=s.b*e+s.d*f+s.f;
    s.a=na;s.b=nb;s.c=nc;s.d=nd;s.e=ne;s.f=nf;
  }
  translate(x,y){this.transform(1,0,0,1,x,y);}
  scale(x,y){this.transform(x,0,0,y,0,0);}
  rotate(t){t=+t;if(!Number.isFinite(t))return;const c=Math.cos(t),s=Math.sin(t);this.transform(c,s,-s,c,0,0);}
  
  


  _note(code,n){
    const L=this._calls,s=this._st;
    if(L.n+8+n>L.v.length)L.v=growF64(L.v,L.n+8+n);
    const v=L.v;let k=L.n;
    if(!(L.a===s.a&&L.b===s.b&&L.c===s.c&&L.d===s.d&&L.e===s.e&&L.f===s.f)){
      v[k]=C_MATRIX;v[k+1]=L.a=s.a;v[k+2]=L.b=s.b;v[k+3]=L.c=s.c;v[k+4]=L.d=s.d;v[k+5]=L.e=s.e;v[k+6]=L.f=s.f;k+=7;
    }
    v[k]=code;L.n=k+1+n;L.snapN=-1;
    return k+1;
  }
  beginPath(){this._path.reset();const L=this._calls;L.n=0;L.a=NaN;L.snapN=-1;}
  rect(x,y,w,h){x=+x;y=+y;w=+w;h=+h;const k=this._note(C_RECT,4),v=this._calls.v;v[k]=x;v[k+1]=y;v[k+2]=w;v[k+3]=h;this._path.rect(this._st,x,y,w,h);}
  moveTo(x,y){x=+x;y=+y;const k=this._note(C_MOVE,2),v=this._calls.v;v[k]=x;v[k+1]=y;this._path.moveTo(this._st,x,y);}
  lineTo(x,y){x=+x;y=+y;const k=this._note(C_LINE,2),v=this._calls.v;v[k]=x;v[k+1]=y;this._path.lineTo(this._st,x,y);}
  closePath(){this._note(C_CLOSE,0);this._path.closePath();}
  quadraticCurveTo(cx,cy,x,y){
    cx=+cx;cy=+cy;x=+x;y=+y;const k=this._note(C_QUAD,4),v=this._calls.v;v[k]=cx;v[k+1]=cy;v[k+2]=x;v[k+3]=y;
    this._path.quadraticCurveTo(this._st,cx,cy,x,y);
  }
  bezierCurveTo(c1x,c1y,c2x,c2y,x,y){
    c1x=+c1x;c1y=+c1y;c2x=+c2x;c2y=+c2y;x=+x;y=+y;
    const k=this._note(C_CUBIC,6),v=this._calls.v;v[k]=c1x;v[k+1]=c1y;v[k+2]=c2x;v[k+3]=c2y;v[k+4]=x;v[k+5]=y;
    this._path.bezierCurveTo(this._st,c1x,c1y,c2x,c2y,x,y);
  }
  arcTo(x1,y1,x2,y2,r){
    x1=+x1;y1=+y1;x2=+x2;y2=+y2;r=+r;const k=this._note(C_ARCTO,5),v=this._calls.v;v[k]=x1;v[k+1]=y1;v[k+2]=x2;v[k+3]=y2;v[k+4]=r;
    this._path.arcTo(this._st,x1,y1,x2,y2,r);
  }
  arc(x,y,r,a0,a1,ccw){this.ellipse(x,y,r,r,0,a0,a1,ccw);}
  ellipse(x,y,rx,ry,rot,a0,a1,ccw){
    x=+x;y=+y;rx=+rx;ry=+ry;rot=+rot;a0=+a0;a1=+a1;ccw=!!ccw;
    const k=this._note(C_ELLIPSE,8),v=this._calls.v;v[k]=x;v[k+1]=y;v[k+2]=rx;v[k+3]=ry;v[k+4]=rot;v[k+5]=a0;v[k+6]=a1;v[k+7]=ccw?1:0;
    this._path.ellipse(this._st,x,y,rx,ry,rot,a0,a1,ccw);
  }
  roundRect(x,y,w,h,radii){
    x=+x;y=+y;w=+w;h=+h;const R=cornerRadii(radii);
    if(R){const k=this._note(C_RRECT,12),v=this._calls.v;v[k]=x;v[k+1]=y;v[k+2]=w;v[k+3]=h;for(let q=0;q<8;q++)v[k+4+q]=R[q];}
    this._path.roundRect(this._st,x,y,w,h,R);
  }
  

  _pathOf(a){
    if(!(a&&typeof a==='object'))return this._path;
    const log=PATH2D.get(a);
    if(!log)return null;
    const t=this._tmp;t.reset();t.play(this._st,log);return t;
  }
  
  clip(a,b){
    const path=this._pathOf(a),rule=(typeof a==='string'?a:b)==='evenodd'?RULE_EVENODD:RULE_NONZERO,s=this._st;
    if(!path){this._unsup('clip(Path2D not seen)');return;}
    const rect=path.oneRect();
    if(rect&&!(s.clip&&s.clip.mask)){s.clip=intersectClips(s.clip,makeClip(rect));return;}
    s.clip=makeMask(this._L,path,rule,s.clip);
  }
  fill(a,b){
    const path=this._pathOf(a),rule=(typeof a==='string'?a:b)==='evenodd'?RULE_EVENODD:RULE_NONZERO,s=this._st;
    if(path){
      const rect=path.oneRect();
      if(rect&&s.fillC&&COMPOSITES[s.op]<BLENDED&&!this._hatched()){this._fillPoly(rect,'fill');return;}
    }
    this._L.pushShape(this,path,0,rule,a&&typeof a==='object'?a:null,path===this._path?this._calls:null);
  }
  stroke(a){const path=this._pathOf(a);this._L.pushShape(this,path,1,RULE_NONZERO,a&&typeof a==='object'?a:null,path===this._path?this._calls:null);}
  strokeRect(x,y,w,h){
    x=+x;y=+y;w=+w;h=+h;if(!finite4(x,y,w,h))return;
    const t=this._tmp;t.reset();
    if(w===0||h===0){t.moveTo(this._st,x,y);t.lineTo(this._st,x+w,y+h);}else t.rect(this._st,x,y,w,h);
    
    const C=RECT_CALLS,v=C.v,s=this._st;
    v[1]=s.a;v[2]=s.b;v[3]=s.c;v[4]=s.d;v[5]=s.e;v[6]=s.f;v[8]=x;v[9]=y;v[10]=w;v[11]=h;C.snapN=-1;
    this._L.pushShape(this,t,1,RULE_NONZERO,null,C);
  }
  fillText(text,x,y,maxWidth){this._L.pushText(this,String(text),+x,+y,maxWidth,false);}
  strokeText(text,x,y,maxWidth){this._L.pushText(this,String(text),+x,+y,maxWidth,true);}
  measureText(text){
    const x=scratch(),s=this._st;
    x.font=s.font;x.textAlign=s.textAlign;x.textBaseline=s.textBaseline;x.direction=s.direction;
    return x.measureText(text);
  }
  createLinearGradient(x0,y0,x1,y1){return makeGradient(GRAD_LINEAR,x0,y0,0,x1,y1,0);}
  createRadialGradient(x0,y0,r0,x1,y1,r1){return makeGradient(GRAD_RADIAL,x0,y0,r0,x1,y1,r1);}
  createConicGradient(angle,x,y){return scratch().createConicGradient(angle,x,y);}
  createPattern(image,repetition){
    
    if(isFilePicture(image)){this._unsup('replay(file picture)');return null;}
    return scratch().createPattern(image,repetition);
  }
  
  

  clearRect(x,y,w,h){
    x=+x;y=+y;w=+w;h=+h;if(!finite4(x,y,w,h)||w===0||h===0)return;
    const s=this._st,L=this._L,c=s.clip;
    const open=!c||(c.axis&&!c.mask&&c.x0<=0&&c.y0<=0&&c.x1>=L.w&&c.y1>=L.h);
    CLEAR_ST.clip=c;
    if(s.b===0&&s.c===0){
      const X0=Math.min(s.a*x+s.e,s.a*(x+w)+s.e),X1=Math.max(s.a*x+s.e,s.a*(x+w)+s.e);
      const Y0=Math.min(s.d*y+s.f,s.d*(y+h)+s.f),Y1=Math.max(s.d*y+s.f,s.d*(y+h)+s.f);
      if(open&&X0<=0&&Y0<=0&&X1>=L.w&&Y1>=L.h){L.clearAll();return;}
      if(X1<=0||Y1<=0||X0>=L.w||Y0>=L.h||L.n===0)return;
    }
    if(L.n===0)return;
    L.push(K_FILL,'#000000',s.a,s.b,s.c,s.d,s.e,s.f,x,y,w,h,0,0,0,0,CLEAR_ST,0xFFFFFFFF,null,0);
  }
  fillRect(x,y,w,h){
    x=+x;y=+y;w=+w;h=+h;if(!finite4(x,y,w,h)||w===0||h===0)return;
    const s=this._st;
    this._fillPoly(null,'fillRect',x,y,w,h);
  }
  

  _fillPoly(p,name,x,y,w,h){
    const s=this._st;
    if(!this._drawable(name))return;
    let colour,how=0;
    if(s.fillC)colour=packPremultiplied(s.fillC,s.alpha);
    else{const g=s.fillG,kind=g?gradientKind(g):0;if(kind<0)return;how=kind===1?1:2;colour=packAlpha(s.alpha);}
    if(p){
      
      const ox=p[0],oy=p[1];
      this._L.push(K_FILL,s.fill,p[2]-ox,p[3]-oy,p[6]-ox,p[7]-oy,ox,oy,0,0,1,1,0,0,0,0,s,colour,p,how);
      return;
    }
    this._L.push(K_FILL,s.fill,s.a,s.b,s.c,s.d,s.e,s.f,x,y,w,h,0,0,0,0,s,colour,null,how);
  }
  drawImage(img,a1,a2,a3,a4,a5,a6,a7,a8){
    const n=arguments.length;
    if(n!==3&&n!==5&&n!==9){this._unsup('drawImage(arguments)');return;}
    const size=sourceSize(img);
    if(size===undefined){this._unsup('drawImage(video)');return;}
    if(size===null){this._L.stage.stats.notReady++;return;}
    if(img===this._L.el||(img&&img.__hrLayer)){this._unsup('drawImage(layer)');return;}
    const W=size[0],H=size[1];
    let sx=0,sy=0,sw=W,sh=H,dx,dy,dw,dh;
    if(n===3){dx=+a1;dy=+a2;dw=W;dh=H;}
    else if(n===5){dx=+a1;dy=+a2;dw=+a3;dh=+a4;}
    else{sx=+a1;sy=+a2;sw=+a3;sh=+a4;dx=+a5;dy=+a6;dw=+a7;dh=+a8;}
    if(!(Number.isFinite(sx)&&Number.isFinite(sy)&&Number.isFinite(sw)&&Number.isFinite(sh)&&Number.isFinite(dx)&&Number.isFinite(dy)&&Number.isFinite(dw)&&Number.isFinite(dh)))return;
    
    if(sw<0){sx+=sw;sw=-sw;}if(sh<0){sy+=sh;sh=-sh;}
    if(dw<0){dx+=dw;dw=-dw;}if(dh<0){dy+=dh;dh=-dh;}
    if(sw===0||sh===0||dw===0||dh===0)return;
    
    if(sx<0||sy<0||sx+sw>W||sy+sh>H){
      const kx=dw/sw,ky=dh/sh;
      const nx0=Math.max(0,sx),ny0=Math.max(0,sy),nx1=Math.min(W,sx+sw),ny1=Math.min(H,sy+sh);
      if(nx1<=nx0||ny1<=ny0)return;
      dx+=(nx0-sx)*kx;dy+=(ny0-sy)*ky;dw=(nx1-nx0)*kx;dh=(ny1-ny0)*ky;sx=nx0;sy=ny0;sw=nx1-nx0;sh=ny1-ny0;
    }
    if(!this._drawable('drawImage'))return;
    

    if(this._L.surface.strict&&typeof HTMLCanvasElement!=='undefined'&&img instanceof HTMLCanvasElement&&!OFFSCREEN_VERSION.has(img))
      this._unsup('drawImage(unversioned canvas)');
    const s=this._st,L=this._L,n0=L.n;
    


    if(isFilePicture(img)&&(L.exotic||COMPOSITES[s.op]>=BLENDED||this._hatched())){this._unsup('replay(file picture)');return;}
    L.push(K_IMAGE,img,s.a,s.b,s.c,s.d,s.e,s.f,dx,dy,dw,dh,sx,sy,sw,sh,s,packAlpha(s.alpha),null,0);
    



    if(L.n>n0&&s.smooth&&s.quality==='low'&&L.stage.levels&&(img instanceof PicPart||img instanceof SheetHandle||!(img instanceof Pic)&&heldInMemory(img)))
      L.ops[n0*OP_STRIDE+19]+=8*(1+L.stage.levels.drawn(img,levelOf(W,H,s.a,s.b,s.c,s.d,sx,sy,sw,sh,dx,dy,dw,dh),L));
  }
  
  _drawable(){const s=this._st;return s.alpha>0||COMPOSITES[s.op]>=BLENDED;}
  

  _hatched(){
    const s=this._st;
    if(s.filter&&s.filter!=='none')return true;
    if(s.shadowBlur>0||s.shadowOffsetX||s.shadowOffsetY){const c=parseColour(s.shadowColor);if(c&&c.a>0)return true;}
    return false;
  }
  _unsup(name){
    const stage=this._L.stage;
    stage.stats.skipped++;
    stage.skippedBy[name]=(stage.skippedBy[name]||0)+1;
    if(this._L.surface.strict){const e=new Error('painter_unsupported: '+name);e.code='painter_unsupported';throw e;}
  }
  
  replay(ctx,from,to,m){return this._L.replay(ctx,from,to,m);}
  get drawCount(){return this._L.n;}
  drawBounds(i,out){return this._L.bounds(i,out);}
  




  getImageData(sx,sy,sw,sh){
    let x=Math.trunc(+sx||0),y=Math.trunc(+sy||0),w=Math.trunc(+sw||0),h=Math.trunc(+sh||0);
    if(w<0){x+=w;w=-w;}if(h<0){y+=h;h=-h;}
    const read=w>0&&h>0&&loopbackHost()?this._L.stage.readLayer(this._L,x,y,w,h):null;
    if(read)return read;
    this._unsup('getImageData');
    return new ImageData(Math.max(1,w),Math.max(1,h));
  }
}


const UNSUPPORTED_ANSWERS={
  createImageData:(x,args)=>args[0]&&typeof args[0]==='object'?new ImageData(args[0].width,args[0].height):new ImageData(Math.max(1,Math.abs(args[0]|0)||1),Math.max(1,Math.abs(args[1]|0)||1)),
  isPointInPath:()=>false,isPointInStroke:()=>false,
};
const NOT_A_DRAW=new Set(['createImageData']);
(function completePainter(){
  const proto=globalThis.CanvasRenderingContext2D?.prototype;
  if(!proto)return;
  for(const name of Object.getOwnPropertyNames(proto)){
    if(name==='constructor'||name in Painter.prototype)continue;
    const desc=Object.getOwnPropertyDescriptor(proto,name);
    if(typeof desc.value==='function'){
      const answer=UNSUPPORTED_ANSWERS[name];
      Object.defineProperty(Painter.prototype,name,{configurable:true,writable:true,value:function(...args){
        if(!NOT_A_DRAW.has(name))this._unsup(name);
        return answer?answer(this,args):undefined;
      }});
    }else if(desc.get){
      Object.defineProperty(Painter.prototype,name,{configurable:true,get(){return this._extra[name];},set(v){this._extra[name]=v;}});
    }
  }
})();




































const RESIDENT_IDLE_MS=30000;
const RESIDENT_IDLE_RENDERS=120;
const FILE_IDLE_MS=30000;
const PIC_MAX_SIDE=4096;






const PIC_BUDGET_BYTES=256*1048576,PIC_BUDGET_APPLE=80*1048576;


































const PIC_CEILING_APPLE=160*1048576,PIC_CEILING_BYTES=PIC_BUDGET_BYTES;
const REGRET_MS=60000,GHOST_MS=120000,GHOSTS_MAX=512,ROOM_QUIET_MS=20000,ROOM_HALF_MS=30000,IDLE_MAX_X=8;
function balanceNow(){
  try{const f=globalThis.__GPU_BALANCE__;if(typeof f==='boolean'&&loopbackHost())return f;}catch(_){}
  return true;
}
function ceilingNow(apple){
  try{const m=globalThis.__GPU_CEILING__;if(typeof m==='number'&&m>0&&loopbackHost())return Math.round(m*1048576);}catch(_){}
  return apple?PIC_CEILING_APPLE:PIC_CEILING_BYTES;
}









const WARN_MS=180000,WARN_BUDGET=PIC_BUDGET_APPLE;
let WARN_UNTIL=0;
function warnMs(){
  try{const m=globalThis.__GPU_WARN_MS__;if(typeof m==='number'&&m>=0&&loopbackHost())return m;}catch(_){}
  return WARN_MS;
}
function warnedNow(now){return WARN_UNTIL>0&&(now===undefined?performance.now():now)<WARN_UNTIL;}



function memoryWarning(level,at){
  if(level!=='warning'&&level!=='low'&&level!=='critical')return false;
  const now=performance.now();
  if(at===undefined)at=now;
  if(!Number.isFinite(at)||at<0||at>now)return false;
  const until=at+warnMs();
  if(until<=now)return false;
  WARN_UNTIL=Math.max(WARN_UNTIL,until);
  const st=PAGE_STAGE;
  if(st&&st.textures&&!st.fallen)try{st.textures.warned();}catch(error){try{app?.fault?.(error,'MatchRenderer');}catch(_){}}
  return true;
}




let RECOVER_UNTIL=0;
function pageLost(at){
  const now=performance.now();
  if(!Number.isFinite(at)||at<0||at>now)return;
  
  if(!APPLE_WEBKIT){
    try{globalThis.localStorage&&globalThis.localStorage.setItem(DIED_KEY,String(Date.now()));}catch(_){}
    const s=PAGE_STAGE;
    if(s&&s.textures&&!s.fallen)try{s.textures.smallLine();}catch(error){try{app?.fault?.(error,'MatchRenderer');}catch(_){}}
  }
  const until=at+warnMs();
  if(until<=now||until<=RECOVER_UNTIL)return;
  RECOVER_UNTIL=until;
  const st=PAGE_STAGE;
  if(st&&st.textures&&!st.fallen)st.textures.sweep();
}
const APPLE_WEBKIT=(()=>{try{const n=globalThis.navigator;return /iP(hone|ad|od)/.test(n.userAgent)||n.platform==='MacIntel'&&n.maxTouchPoints>1;}catch(_){return false;}})();















const SMALL_RAM_MB=3328,RAM_KEY='hr_device_ram',DIED_KEY='hr_board_died',DIED_KEEP_MS=30*864e5;
function smallMemory(){
  try{const f=globalThis.__GPU_SMALL__;if(typeof f==='boolean'&&loopbackHost())return f;}catch(_){}
  if(APPLE_WEBKIT)return false;
  let ls=null;try{ls=globalThis.localStorage;}catch(_){ls=null;}
  try{const t=Number(ls&&ls.getItem(DIED_KEY)),now=Date.now();if(t>0&&t<=now&&now-t<DIED_KEEP_MS)return true;}catch(_){}
  let mb=0;try{mb=Math.round(Number(ls&&ls.getItem(RAM_KEY)));}catch(_){mb=0;}
  return mb>=256&&mb<=1048576&&mb<=SMALL_RAM_MB;
}











const PIC_GRACE_MS=2000;













const STAND_DEFER_BYTES=2*1048576;
const STAND_WAIT_MS=150,STAND_MAX_BYTES=64*1048576,CACHE_ONLY_KEY='hr_cache_only';
let CACHE_ONLY=null;












const LINK_MIN_BYTES=65536,LINK_MIN_MS=200,LINK_KEEP=48;
const LINK={on:false,obs:null,spans:[]};
function linkEntry(e){
  if(!e||typeof e.name!=='string'||!/\/img\/rivals\//.test(e.name))return;
  const b=e.encodedBodySize,t0=e.responseStart,t1=e.responseEnd;
  if(!(e.transferSize>0)||!(b>=LINK_MIN_BYTES)||!(t0>0)||!(t1>t0))return;
  linkSpan(b,t0,t1);
}
function linkSpan(bytes,t0,t1){
  LINK.spans.push([t0,t1,bytes]);
  if(LINK.spans.length>LINK_KEEP)LINK.spans.splice(0,LINK.spans.length-LINK_KEEP);
}

function linkWatch(){
  if(LINK.on)return;
  LINK.on=true;
  try{for(const e of globalThis.performance.getEntriesByType('resource'))linkEntry(e);}catch(_){}
  try{
    if(typeof PerformanceObserver!=='function')return;
    LINK.obs=new PerformanceObserver(list=>{for(const e of list.getEntries())linkEntry(e);});
    LINK.obs.observe({type:'resource'});
  }catch(_){LINK.obs=null;}
}
function linkRate(){
  if(LINK.obs){try{for(const e of LINK.obs.takeRecords())linkEntry(e);}catch(_){}}
  const s=LINK.spans.slice().sort((a,b)=>a[0]-b[0]);
  let bytes=0,ms=0,end=-Infinity;
  for(const [a,b,n] of s){bytes+=n;if(a>=end){ms+=b-a;end=b;}else if(b>end){ms+=b-end;end=b;}}
  return ms>=LINK_MIN_MS?bytes/ms:0;
}



function cacheOnly(near){
  if(CACHE_ONLY!==null)return Promise.resolve(CACHE_ONLY);
  let ua='';
  try{ua=String(globalThis.navigator.userAgent||'');}catch(_){}
  try{
    const kept=JSON.parse(globalThis.localStorage.getItem(CACHE_ONLY_KEY)||'null');
    if(kept&&kept.ua===ua&&typeof kept.ok==='boolean'){CACHE_ONLY=kept.ok;return Promise.resolve(CACHE_ONLY);}
  }catch(_){}
  if(typeof fetch!=='function'||!near){CACHE_ONLY=false;return Promise.resolve(false);}
  const word=Math.random().toString(36).slice(2)+Date.now().toString(36);
  const url=near+(near.indexOf('?')<0?'?':'&')+'proof='+word;
  const asked=CACHE_ONLY=Promise.resolve().then(()=>fetch(url,{cache:'only-if-cached',mode:'same-origin',credentials:'same-origin'}))
    .then(r=>{try{r.body&&r.body.cancel&&r.body.cancel();}catch(_){}return false;},()=>true)
    .then(ok=>{
      if(CACHE_ONLY===asked)CACHE_ONLY=ok;
      try{globalThis.localStorage.setItem(CACHE_ONLY_KEY,JSON.stringify({ua,ok}));}catch(_){}
      return ok;
    });
  return asked;
}



function cameOver(url,t0){
  let over=false;
  try{for(const e of globalThis.performance.getEntriesByName(url))if(e.startTime>=t0&&e.transferSize>0)over=true;}catch(_){return false;}
  if(!over)return false;
  CACHE_ONLY=false;
  try{globalThis.localStorage.setItem(CACHE_ONLY_KEY,JSON.stringify({ua:String(globalThis.navigator.userAgent||''),ok:false}));}catch(_){}
  return true;
}
const TRIM_EVERY_RENDERS=60,TRIM_TIGHT_RENDERS=15;





































const UPLOAD_FRAME_MS=3,UPLOAD_QUIET_MS=8,UPLOAD_AWAY_MS=12,UPLOAD_TIMER_MS=100,UPLOAD_BACK_MS=4;
const UPLOAD_FIRST_TEXELS=262144,UPLOAD_BAND_TEXELS=1048576,UPLOAD_MIN_ROWS=16;
const UPLOAD_LATE=1.5,UPLOAD_WAIT_FRAMES=3,UPLOAD_WAKE_MS=250,UPLOAD_URGENT_MS=500;
const UPLOAD_FRAME_BYTES=2097152,UPLOAD_QUIET_BYTES=4194304;















































const UPLOAD_PACE=true,UPLOAD_FLIGHT_BYTES=8388608,UPLOAD_FLIGHT_FENCES=32,UPLOAD_FLIGHT_MAX_MS=15000,READ_PATIENCE_MS=30000;
function uploadPaceUa(ua){const s=String(ua||'');return !/\biP(?:hone|ad|od)\b/.test(s)&&/\b(?:Headless)?Chrom(?:e|ium)\/\d/.test(s);}
function uploadPaceOn(local){
  try{return switchOn(UPLOAD_PACE&&!APPLE_WEBKIT&&uploadPaceUa(globalThis.navigator?.userAgent),globalThis.__PARK_UPLOAD_PACE__,local);}
  catch(_){return false;}
}


















const UPLOAD_HOLD_MIN_MS=16,UPLOAD_HOLD_OVER=2,UPLOAD_HOLD_DECAY=0.99,UPLOAD_HOLD_TIMES=3,UPLOAD_HOLD_MAX_MS=2000;
const STORE_FETCH_RETRY_MS=1500;
const isBitmap=b=>typeof ImageBitmap!=='undefined'&&b instanceof ImageBitmap;


function bandRows(rate,ms,width,left){
  const texels=Math.min(UPLOAD_BAND_TEXELS,rate>0?rate*Math.max(0.25,ms):UPLOAD_FIRST_TEXELS);
  return Math.min(left,Math.max(UPLOAD_MIN_ROWS,Math.round(texels/width)));
}
function closeBitmap(b){try{if(isBitmap(b))b.close();}catch(_){}}














function pictureThread(S){
  const held=new Map(),gone=new Set();
  

  const unpremultiply=(px,n)=>{
    for(let i=0;i<n;i+=4){
      const a=px[i+3];
      if(a===0||a===255)continue;
      const k=255/a;px[i]=Math.min(255,Math.round(px[i]*k));px[i+1]=Math.min(255,Math.round(px[i+1]*k));px[i+2]=Math.min(255,Math.round(px[i+2]*k));
    }
  };
  const close=b=>{try{b.close();}catch(_){}};
  const done=(id,e)=>{if(--e.fly<=0&&e.drop){held.delete(id);close(e.b);}};
  S.onmessage=ev=>{
    const d=ev.data||{};
    if(d.t==='open'){
      let p;
      try{p=createImageBitmap(d.data);}catch(error){p=Promise.reject(error);}
      p.then(b=>{
        
        if(gone.delete(d.id)){close(b);return;}
        held.set(d.id,{b,fly:0,drop:false});S.postMessage({t:'open',id:d.id,w:b.width,h:b.height});
      },()=>{gone.delete(d.id);S.postMessage({t:'open',id:d.id,fail:1});});
    }else if(d.t==='cut'){
      const e=held.get(d.id);
      if(!e||e.drop){S.postMessage({t:'cut',n:d.n,fail:1});return;}
      e.fly++;
      let p;
      try{p=createImageBitmap(e.b,0,d.y,e.b.width,d.rows);}catch(error){p=Promise.reject(error);}
      p.then(band=>{try{S.postMessage({t:'cut',n:d.n,b:band},[band]);}catch(_){close(band);S.postMessage({t:'cut',n:d.n,fail:1});}},
        ()=>S.postMessage({t:'cut',n:d.n,fail:1})).then(()=>done(d.id,e));
    }else if(d.t==='copy'){
      


      const px=d.px,n=(d.w|0)*(d.h|0)*4;
      try{
        unpremultiply(px,n);
        S.postMessage({t:'copy',n:d.n,px},[px.buffer]);
      }catch(_){S.postMessage({t:'copy',n:d.n,fail:1});}
    }else if(d.t==='close'){
      const e=held.get(d.id);
      if(!e){gone.add(d.id);return;}
      
      e.drop=true;if(e.fly<=0){held.delete(d.id);close(e.b);}
    }
  };
}

const THREAD_TICK_MS=1500,THREAD_TICKS=4;
let THREAD_URL='';




const CUT_MARGIN=2;
function sheetCuts(rects,H,max){
  if(H<=max)return [0];
  const spans=[];
  for(const r of rects||[])if(r&&r[3]>0)spans.push([r[1],r[1]+r[3]]);
  spans.sort((a,b)=>a[0]-b[0]);
  const gaps=[];let bottom=0;
  for(const s of spans){if(s[0]>bottom)gaps.push([bottom,s[0]]);if(s[1]>bottom)bottom=s[1];}
  if(H>bottom)gaps.push([bottom,H]);
  const cuts=[0];let start=0;
  while(H-start>max){
    let best=-1;
    for(const g of gaps){
      const m=Math.min(CUT_MARGIN,(g[1]-g[0])>>1),lo=g[0]+m;
      if(lo>start+max)break;
      const y=Math.min(start+max,g[1]-m);
      if(y>=lo&&y>start&&y>best)best=y;
    }
    if(best<0)return null;
    cuts.push(best);start=best;
  }
  return cuts;
}















const PAGE_LAYOUT=1;
const PAGE_BLOCK=5,PAGE_BLOCK_BYTES=16,PAGE_MARGIN=2,PAGE_FORMAT='astc5x5',PAGE_ENGINE_FORMAT='astc-5x5-unorm';

const pageRowBytes=w=>Math.ceil(w/PAGE_BLOCK)*PAGE_BLOCK_BYTES;
const GL_COMPRESSED_RGBA_ASTC_5x5=0x93B2;
const KTX_ID=[0xAB,0x4B,0x54,0x58,0x20,0x31,0x31,0xBB,0x0D,0x0A,0x1A,0x0A];
const MANIFEST_RETRY_MS=30000,MANIFEST_AGAIN_MS=2000,PAGE_AGAIN_MS=2000;
const TABLE_NAME=/^[a-z0-9]+(?:[\/_-][a-z0-9]+)*$/;
const pageBytes=(w,h)=>Math.ceil(w/PAGE_BLOCK)*Math.ceil(h/PAGE_BLOCK)*PAGE_BLOCK_BYTES;



function pagesOf(rects,size,bw,bh,max){
  const up=(v,u)=>Math.ceil(v/u)*u;
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const SW=size[0],SH=size[1],unit=4/gcd(4,bw)*bw;
  const seen=new Map(),cuts=[];
  for(const r of rects){
    if(!r)continue;
    const k=r[0]+','+r[1]+','+r[2]+','+r[3];
    if(seen.has(k))continue;
    const x0=Math.max(0,r[0]-PAGE_MARGIN),y0=Math.max(0,r[1]-PAGE_MARGIN);
    const x1=Math.min(SW,r[0]+r[2]+PAGE_MARGIN),y1=Math.min(SH,r[1]+r[3]+PAGE_MARGIN);
    seen.set(k,cuts.length);
    cuts.push([x0,y0,x1-x0,y1-y0,0,0,0]);
  }
  let widest=bw;
  for(const c of cuts)widest=Math.max(widest,up(c[2],bw));
  if(widest+2*bw>max)return null;
  const limit=Math.min(max,Math.max(up(SW,unit),widest+2*bw));
  let page=0,cx=bw,cy=bh,shelf=0;
  const usedW=[0],usedH=[0];
  for(const c of cuts){
    const pw=up(c[2],bw),ph=up(c[3],bh);
    if(cx+pw+bw>limit){cx=bw;cy=cy+shelf+bh;shelf=0;}
    if(cy+ph+bh>max){page++;usedW.push(0);usedH.push(0);cx=bw;cy=bh;shelf=0;}
    c[4]=page;c[5]=cx;c[6]=cy;
    usedW[page]=Math.max(usedW[page],cx+pw+bw);
    usedH[page]=Math.max(usedH[page],cy+ph+bh);
    cx+=pw+bw;shelf=Math.max(shelf,ph);
  }
  const pages=usedW.map((w,i)=>[up(w,unit),up(usedH[i],unit)]);
  const frames=rects.map(r=>{
    if(!r)return null;
    const c=cuts[seen.get(r[0]+','+r[1]+','+r[2]+','+r[3])];
    return [c[4],c[5]+(r[0]-c[0]),c[6]+(r[1]-c[1]),r[2],r[3]];
  });
  return {pages,frames};
}



















const OWN_BYTES=typeof WeakSet==='function'?new WeakSet():null;
function bytesBackOn(){
  try{return !(globalThis.__GPU_BYTES_BACK__===false&&loopbackHost());}catch(_){return true;}
}


function bytesBack(v){
  const b=v instanceof ArrayBuffer?v:v&&v.buffer;
  if(!OWN_BYTES||!(b instanceof ArrayBuffer)||!OWN_BYTES.has(b))return 0;
  OWN_BYTES.delete(b);
  if(typeof b.transfer!=='function'||!(b.byteLength>0)||!bytesBackOn())return 0;
  try{b.transfer(0);return 1;}catch(_){return 0;}
}

function bytesOf(data){
  if(data&&typeof data.takeParkPage==='function'){
    const page=data.takeParkPage();
    if(!(page instanceof ArrayBuffer)||!page.byteLength)return Promise.reject(new Error('picture_bytes'));
    if(OWN_BYTES)OWN_BYTES.add(page);
    return page;
  }
  if(data instanceof ArrayBuffer)return data;
  if(typeof Blob!=='undefined'&&data instanceof Blob)return data.arrayBuffer().then(b=>{if(OWN_BYTES&&b instanceof ArrayBuffer)OWN_BYTES.add(b);return b;});
  if(ArrayBuffer.isView(data)){
    if(data.byteOffset===0&&data.byteLength===data.buffer.byteLength)return data.buffer;
    
    const own=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
    if(OWN_BYTES&&own instanceof ArrayBuffer)OWN_BYTES.add(own);
    return own;
  }
  return Promise.reject(new Error('picture_bytes'));
}


function readManifest(bytes){
  let m;
  try{m=JSON.parse(new TextDecoder().decode(bytes));}catch(_){return null;}
  return manifestOf(m);
}
function manifestOf(m){
  if(!m||typeof m!=='object'||m.format!==PAGE_FORMAT||m.alpha!=='premultiplied'||(m.layout!==PAGE_LAYOUT&&m.layout!==2))return null;
  if(!Array.isArray(m.block)||m.block[0]!==PAGE_BLOCK||m.block[1]!==PAGE_BLOCK)return null;
  if(typeof m.root!=='string'||!/^\/(?:[A-Za-z0-9_-]+\/)+$/.test(m.root))return null;
  if(!Number.isInteger(m.size)||m.size<1||m.size>999||!m.sheets||typeof m.sheets!=='object')return null;
  return {root:m.root,size:m.size,sheets:m.sheets,layout:m.layout};
}


function readPage(bytes,w,h){
  if(!(bytes instanceof ArrayBuffer)||bytes.byteLength<68)return null;
  const u=new Uint8Array(bytes),d=new DataView(bytes),at=i=>d.getUint32(i,true);
  for(let i=0;i<12;i++)if(u[i]!==KTX_ID[i])return null;
  
  if(at(12)!==0x04030201||at(16)!==0||at(24)!==0||at(28)!==GL_COMPRESSED_RGBA_ASTC_5x5)return null;
  if(at(36)!==w||at(40)!==h||at(44)>1||at(48)!==0||at(52)!==1||at(56)!==1)return null;
  const start=64+at(60),n=pageBytes(w,h);
  if(start+4+n!==bytes.byteLength||at(start)!==n)return null;
  return new Uint8Array(bytes,start+4,n);
}





class Pic{
  constructor(file,y0,w,h,blocks){
    this.file=file;this.y0=y0;this.width=w;this.height=h;this.blocks=blocks===true;
    this.bytes=this.blocks?pageBytes(w,h):w*h*4;
    this.src=null;this.rows=0;this.ready=false;this.live=false;this.stored=false;
  }
}











class PicFile{
  constructor(store,key,url){
    this.store=store;this.key=key;this.url=url;this.rects=null;this.size=null;this.load=null;
    this.pages=null;this.half=false;this.kind='';this.plan=null;this.why='';this.first=false;
    this.state='new';this.error='';this.w=0;this.h=0;this.pics=[];this.cuts=null;this.map=null;
    this.data=null;this.bitmap=null;this.blocks=null;this.decoded=0;this.band=null;this.bandMs=0;this.cutting=false;this.at=0;
    
    this.kept=null;
    
    this.keptIdle=false;
    

    this.uploads=0;this.again=false;this.seenMs=0;this.drawnMs=0;this.askedMs=-1e9;this.dead=false;this.missed=false;
    
    this.idleX=1;this.cameBack=false;
    
    this.back=false;
    this.handles=new Set();this.copies=null;this.copyBytes=0;
    

    this.stand=null;this.owner=null;this.have=null;this.standAt=0;
    
    this.layoutOf=null;this.layoutBytes=0;
  }
}







class PicPart{
  constructor(handle,i,w,h){this._h=handle;this._i=i;this.width=w;this.height=h;}
}


function isFilePicture(img){return img instanceof Pic||img instanceof PicPart||img instanceof SheetHandle;}
class SheetHandle{
  constructor(file,surface,ready){this._f=file;this._s=surface;this._ready=typeof ready==='function'?ready:null;this._gone=false;this._parts=null;}
  get url(){return this._f.url;}
  
  get ready(){const f=this._f;return !this._gone&&(f.state==='ready'||!!f.stand&&f.stand.state==='ready');}
  get failed(){return !this._gone&&this._f.state==='failed';}
  
  get width(){const f=this._f,s=f.stand;return this._gone?0:f.w||(s&&s.state==='ready'?s.w:0);}
  get height(){const f=this._f,s=f.stand;return this._gone?0:f.h||(s&&s.state==='ready'?s.h:0);}
  


  get bytes(){
    if(this._gone)return 0;
    const f=this._f,s=f.stand;let n=f.copyBytes||0;
    for(const p of f.pics)if(p.live)n+=p.bytes;
    if(s)for(const p of s.pics)if(p.live)n+=p.bytes;
    return n;
  }
  



  frame(i,out){
    const f=this._f;
    if(this._gone)return null;
    
    let from=f;
    if(f.state!=='ready'){
      f.askedMs=performance.now();f.store.want(f);
      
      const s=f.stand;
      if(!s)return null;
      if(s.state!=='ready'){s.askedMs=f.askedMs;return null;}
      from=s;f.store.stats.standDraws++;
    }
    const m=from.map,k=5*(i|0);
    if(!m||k<0||k>=m.length)return null;
    const p=m[k];
    if(p<0)return null;
    const pic=from.pics[p],o=out||{};
    o.src=pic;o.x=m[k+1];o.y=m[k+2];o.w=m[k+3];o.h=m[k+4];
    return o;
  }
  

  picture(i){
    const R=this._f.rects;
    i|=0;
    
    if(this._gone||!R||i<0||i>=R.length||this._f.half||this._f.pages&&this._f.pages.rects)return null;
    const r=R[i];
    if(!r||!(r[2]>0&&r[3]>0))return null;
    const parts=this._parts||(this._parts=[]);
    return parts[i]||(parts[i]=new PicPart(this,i,r[2],r[3]));
  }
  release(){
    if(this._gone)return;
    this._gone=true;this._ready=null;
    const f=this._f;
    f.handles.delete(this);
    if(this._s){this._s.sheets.delete(this);this._s=null;}
    f.store.gaveBack(f);
  }
}





function namedRects(rects,size){return rects.map(r=>r&&r[2]>0&&r[3]>0&&r[0]>=0&&r[1]>=0&&r[0]+r[2]<=size[0]&&r[1]+r[3]<=size[1]?r:null);}



function pagesBytes(rects,size){
  if(!Array.isArray(rects)||!Array.isArray(size)||size.length!==2||!(size[0]>0)||!(size[1]>0))return 0;
  const L=pagesOf(namedRects(rects,size),size,PAGE_BLOCK,PAGE_BLOCK,PIC_MAX_SIDE);
  if(!L)return 0;
  let n=0;for(const p of L.pages)n+=pageBytes(p[0],p[1]);
  return n;
}



function remapPage(layout,rows){
  if(rows.length!==1)return true;
  const r=rows[0],W=r?.[1],H=r?.[2],[w,h]=layout.pages[0];
  if(!Array.isArray(r)||r.length!==5)return false;
  if(W===w&&H===h)return true;
  if(!Number.isInteger(W)||!Number.isInteger(H)||W<20||H<20||W%20||H%20||
     W>w||W>PIC_MAX_SIDE||H>PIC_MAX_SIDE||W*H>w*h*.90)return false;
  const margin=PAGE_MARGIN,block=PAGE_BLOCK,width=W/block,unique=new Map(),order=[];
  for(const f of layout.frames){
    if(!f){order.push(null);continue;}
    const [page,x,y,a,b]=f;
    if(page!==0||x<margin||y<margin||(x-margin)%block||(y-margin)%block)return false;
    const key=y*w+x;
    let tile=unique.get(key);
    if(!tile){
      tile={a,b,w:Math.ceil((a+2*margin)/block),h:Math.ceil((b+2*margin)/block),index:unique.size};
      if(tile.w>width)return false;
      unique.set(key,tile);
    }else if(tile.a!==a||tile.b!==b)return false;
    order.push(tile);
  }
  const tiles=Array.from(unique.values()).sort((a,b)=>b.h-a.h||b.w-a.w||a.index-b.index);
  const bins=[];
  let depth=0;
  for(const t of tiles){
    let bin=bins.find(b=>width-b.cursor>=t.w);
    if(!bin){bin={cursor:0,y:depth};bins.push(bin);depth+=t.h;}
    t.left=bin.cursor*block+margin;
    t.top=bin.y*block+margin;
    bin.cursor+=t.w;
  }
  if(Math.ceil(depth/4)*4*block!==H)return false;
  layout.frames=order.map(t=>t?[0,t.left,t.top,t.a,t.b]:null);
  layout.pages=[[W,H]];
  return true;
}

function planOf(f,m){
  const g=f.pages,rows=Object.prototype.hasOwnProperty.call(m.sheets,g.table)?m.sheets[g.table]:null;
  if(!Array.isArray(rows)||!rows.length)return 'table';
  const rects=g.rects||f.rects,size=g.size||f.size;
  if(!rects||!size)return 'layout';
  
  const L=pagesOf(namedRects(rects,size),size,PAGE_BLOCK,PAGE_BLOCK,PIC_MAX_SIDE);
  if(!L||L.pages.length!==rows.length)return 'layout';
  if(m.layout===2&&!remapPage(L,rows))return 'layout';
  const urls=[],sizes=[];
  for(let i=0;i<rows.length;i++){
    const r=rows[i],p=L.pages[i];
    if(!Array.isArray(r)||typeof r[0]!=='string'||!/^[0-9a-f]{16}$/.test(r[0])||r[1]!==p[0]||r[2]!==p[1])return 'layout';
    urls.push(m.root+g.table+(m.size===100?'':'-'+m.size)+'.'+PAGE_FORMAT+(i?'.'+i:'')+'.ktx?v='+r[0]);
    sizes.push(p);
  }
  return {urls,sizes,frames:L.frames,size};
}


function openingUrls(o,data){
  const m=manifestOf(data);
  if(!m||!o||!o.pages)return null;
  const plan=planOf(o,m);
  return plan.urls||null;
}





























const MANIFESTS=new Map();
function readAhead(list,host){
  linkWatch();
  const items=Array.isArray(list)?list.slice():[];
  const job={stopped:'',asked:0,fetched:0,bytes:0,gone:0,abort:null,stop:null,done:null};
  const answer=()=>({asked:job.asked,fetched:job.fetched,bytes:job.bytes,stopped:job.stopped,left:items.length-job.gone});
  job.stop=why=>{if(job.stopped)return;job.stopped=why;try{if(job.abort)job.abort.abort();}catch(_){}};
  
  const read=(url,load)=>{
    if(job.stopped)return Promise.resolve(null);
    job.abort=typeof AbortController==='function'?new AbortController():null;
    job.asked++;
    const signal=job.abort?job.abort.signal:undefined;
    let asked;
    try{
      asked=load?Promise.resolve(load(url,'ahead',{first:false,priority:'low',signal}))
        :fetch(url,signal?{credentials:'same-origin',priority:'low',signal}:{credentials:'same-origin',priority:'low'}).then(r=>r.ok?r.arrayBuffer():null);
    }catch(error){asked=Promise.reject(error);}
    return asked.then(data=>{
      
      if(isBitmap(data)){closeBitmap(data);return null;}
      const n=!data?-1:typeof Blob!=='undefined'&&data instanceof Blob?data.size:data instanceof ArrayBuffer||ArrayBuffer.isView(data)?data.byteLength:-1;
      if(n<0||job.stopped)return null;
      job.fetched++;job.bytes+=n;
      return data;
    },()=>null);
  };
  const one=async o=>{
    const url=o&&typeof o.url==='string'?o.url:'';
    if(!url)return;
    const g=o.pages;
    const paged=host.astc===true&&!storeKindWebp()&&!!g&&typeof g.manifest==='string'&&!!g.manifest&&typeof g.table==='string'&&TABLE_NAME.test(g.table);
    if(host.here(o.half===true&&paged?url+'#half':url))return;
    const load=typeof o.load==='function'?o.load:null;
    if(!paged){await read(url,load);return;}
    
    let known=MANIFESTS.get(g.manifest);
    if(known&&known.failedMs&&!known.unread&&performance.now()-known.failedMs>MANIFEST_AGAIN_MS)known=null;
    let m=known?await known.promise:null;
    if(!m&&!known){
      const data=await read(g.manifest,load);
      const bytes=data?await Promise.resolve(bytesOf(data)).catch(()=>null):null;
      m=bytes?readManifest(bytes):null;
      
      if(m&&!(MANIFESTS.get(g.manifest)||{}).data)MANIFESTS.set(g.manifest,{data:m,failedMs:0,unread:false,tries:0,promise:Promise.resolve(m)});
    }
    if(!m||job.stopped)return;
    const two=v=>Array.isArray(v)&&v.length===2?v:null;
    const plan=planOf({pages:{manifest:g.manifest,table:g.table,rects:Array.isArray(g.rects)?g.rects:null,size:two(g.size)},
      rects:Array.isArray(o.rects)?o.rects:null,size:two(o.size)},m);
    if(typeof plan==='string'){await read(url,load);return;}
    for(const page of plan.urls){if(job.stopped)return;await read(page,load);}
  };
  host.begin(job);
  job.done=(async()=>{
    for(const o of items){
      if(job.stopped)break;
      try{await one(o);}catch(error){host.fault(error);}
      if(!job.stopped)job.gone++;
    }
    host.end(job);
    return answer();
  })();
  return job;
}

function aheadNone(list,why){return {stop(){},done:Promise.resolve({asked:0,fetched:0,bytes:0,stopped:why,left:Array.isArray(list)?list.length:0})};}

let AHEAD=null;

const AHEADS=new Set();
function aheadStop(why){AHEAD=null;for(const job of [...AHEADS]){AHEADS.delete(job);job.stop(why);}}




















const COPY_FLY=4,COPY_EMPTY=Object.freeze({b:null,bytes:0}),COPY_LOOK={};
























const COPY_FILE_KEEP_MS=2000;
function copyFileNow(){
  try{return !(globalThis.__GPU_COPY_FILE__===false&&loopbackHost());}catch(_){return true;}
}

function straightCopy(px,n){
  for(let i=0;i<n;i+=4){
    const a=px[i+3];
    if(a===0||a===255)continue;
    const k=255/a;px[i]=Math.min(255,Math.round(px[i]*k));px[i+1]=Math.min(255,Math.round(px[i+1]*k));px[i+2]=Math.min(255,Math.round(px[i+2]*k));
  }
}
class CopyHold{
  constructor(set,surface,handle,frames){this._c=set;this.by=surface;this.sheet=handle;this.frames=frames;this.got=new Map();this.fly=new Set();this.gone=false;this.old=0;this.ep=0;}
  
  get ready(){return !this.gone&&this.got.size>=this.frames.length;}
  get made(){let n=0;for(const c of this.got.values())if(c.b)n++;return n;}
  

  copy(i){const c=this.got.get(i|0);return c&&c.b?c.b:null;}
  release(){this._c.release(this);}
}
class FrameCopies{
  constructor(store){
    this.store=store;this.holds=new Set();this.jobs=[];this.seq=0;this.bytes=0;this.peak=0;
    this.stats={asked:0,made:0,misses:0,reads:0,dropped:0,longestMs:0,files:0,fileFails:0};
    
    this.fileOn=copyFileNow();this.fileBytes=new Map();this.noFile=new Set();
  }
  hold(surface,handle,frames){
    if(!(handle instanceof SheetHandle)||handle._gone)return null;
    const list=[];
    for(const i of frames||[]){const k=Number(i);if(Number.isInteger(k)&&k>=0&&!list.includes(k))list.push(k);}
    const h=new CopyHold(this,surface,handle,list);
    this.holds.add(h);this.stats.asked+=list.length;
    this.store._kick();
    return h;
  }
  
  get(handle,i){
    const k=i|0;
    for(const h of this.holds){
      if(h.sheet!==handle)continue;
      const c=h.got.get(k);
      if(c)return c.b;
    }
    
    if(handle.ready&&!handle.frame(k,COPY_LOOK))return null;
    this.stats.misses++;
    return null;
  }
  release(h){
    if(h.gone)return;
    h.gone=true;this.holds.delete(h);h.by=null;
    this._cancelReads(h);
    for(const c of h.got.values())if(c.b){closeBitmap(c.b);this.bytes-=c.bytes;}
    h.got.clear();h.fly.clear();h.old=0;
    this._say();
  }
  


  _cancelReads(h){
    for(let k=this.jobs.length-1;k>=0;k--){
      const j=this.jobs[k];
      if(j.h!==h||!j.read)continue;
      this.jobs.splice(k,1);
      try{this.store.stage.readFree(j.read);}catch(_){}
    }
  }
  surfaceOff(surface){for(const h of [...this.holds])if(h.by===surface)this.release(h);}
  


  renew(f){
    let n=0;
    for(const h of this.holds){
      if(h.sheet._f!==f)continue;
      for(const [i,c] of [...h.got]){
        if(!c.b)h.got.delete(i);
        else if(!c.old){h.got.set(i,{b:c.b,bytes:c.bytes,old:true});h.old++;}
      }
      
      this._cancelReads(h);
      h.fly.clear();h.ep++;n++;
    }
    if(n)this.store._kick();
  }
  
  _put(h,i,c){
    const was=h.got.get(i);
    if(was&&was.b){closeBitmap(was.b);this.bytes-=was.bytes;if(was.old)h.old--;}
    h.got.set(i,c);
  }
  
  busy(){
    if(this.jobs.length)return true;
    for(const h of this.holds)if(!h.sheet._gone&&h.got.size-h.old+h.fly.size<h.frames.length)return true;
    return false;
  }
  

  lost(){
    for(const j of this.jobs){j.read=null;if(j.h)j.h.fly.delete(j.i);}
    this.jobs.length=0;
    for(const h of this.holds){for(const c of h.got.values())if(c.b)closeBitmap(c.b);h.got.clear();h.fly.clear();h.old=0;}
    this.bytes=0;
    
    for(const url of [...this.fileBytes.keys()])this._fileGo(url);
  }
  _say(){this.store.account('frameCopies',this.bytes);}
  


  _fromFile(h,i,F){
    const url=F&&F.url,R=F&&F.rects,r=Array.isArray(R)?R[i|0]:null;
    if(!F||F.kind!=='webp'||typeof url!=='string'||!url||this.noFile.has(url)||typeof createImageBitmap!=='function')return false;
    if(!Array.isArray(r)||!(r[2]>0&&r[3]>0)||!(r[0]>=0&&r[1]>=0))return false;
    const j={n:++this.seq,h,i,w:r[2],h_:r[3],read:null,file:url,gen:this.store.gen,ep:h.ep};
    h.fly.add(i);this.jobs.push(j);this.stats.files++;
    
    const off=()=>{const k=this.jobs.indexOf(j);if(k>=0)this.jobs.splice(k,1);};
    
    this._fileBytes(url).then(blob=>this._live(j)?createImageBitmap(blob,r[0],r[1],r[2],r[3]):null).then(b=>{off();this._end(j,b||null);},error=>{
      off();
      
      if(!(error&&error.code==='copy_file_gone')){this.noFile.add(url);this.stats.fileFails++;}
      this._end(j,null);
    });
    return true;
  }
  

  _fileBytes(url){
    let k=this.fileBytes.get(url);
    if(!k){
      k={p:null,used:0,timer:0};
      this.fileBytes.set(url,k);
      k.p=this.store._fetch(url,false,false,true).then(blob=>{
        if(this.fileBytes.get(url)!==k){const e=new Error('copy_file_gone');e.code='copy_file_gone';throw e;}
        return blob;
      });
      k.p.catch(()=>{if(this.fileBytes.get(url)===k)this._fileGo(url);});
      this._fileLater(url,k);
    }
    k.used=performance.now();
    return k.p;
  }
  _fileLater(url,k){
    clearTimeout(k.timer);
    k.timer=setTimeout(()=>{
      k.timer=0;
      if(this.fileBytes.get(url)!==k)return;
      if(this._fileWanted(url)||performance.now()-k.used<COPY_FILE_KEEP_MS){this._fileLater(url,k);return;}
      this._fileGo(url);
    },COPY_FILE_KEEP_MS);
  }
  _fileGo(url){
    const k=this.fileBytes.get(url);
    if(!k)return;
    clearTimeout(k.timer);k.timer=0;
    this.fileBytes.delete(url);
  }
  
  _fileWanted(url){
    for(const j of this.jobs)if(j.file===url)return true;
    for(const h of this.holds){
      if(h.gone||h.sheet._gone)continue;
      const f=h.sheet._f;
      if((f.url===url||f.stand&&f.stand.url===url)&&h.got.size-h.old+h.fly.size<h.frames.length)return true;
    }
    return false;
  }
  


  turn(t0,limit,collect=true){
    const st=this.store.stage;
    if(!st.renderer||st.fallen||st._gone())return;
    if(!this.jobs.length&&!this.holds.size)return;
    const s=performance.now();
    if(collect)this.collect();
    
    let started=0,synced=0;
    const fromFile=!st.gl2&&this.fileOn;
    for(const h of this.holds){
      if(h.sheet._gone||!h.sheet.ready)continue;
      for(const i of h.frames){
        const g=h.got.get(i);
        if(g&&!g.old||h.fly.has(i))continue;
        if(this.jobs.length>=COPY_FLY||synced||started&&(!st.gl2&&!fromFile||performance.now()-t0>=limit))break;
        const fr=h.sheet.frame(i,{});
        if(!fr){if(g){this._put(h,i,COPY_EMPTY);this._say();}else h.got.set(i,COPY_EMPTY);continue;}
        const pic=fr.src,src=pic.ready&&!pic.file.dead?pic.src:null;
        if(!src)continue;
        
        if(fromFile&&this._fromFile(h,i,pic.file)){started++;continue;}
        if(!st.gl2&&started)break;
        
        if(!st.gl2&&t0<this.store.holdUntil){this.store.readHeld=true;break;}
        const read=st.copyFrame(src,fr.src.width,fr.src.height,fr.x,fr.y,fr.w,fr.h);
        if(!read)continue;
        const j={n:++this.seq,h,i,w:fr.w,h_:fr.h,read,gen:this.store.gen,ep:h.ep};
        h.fly.add(i);this.jobs.push(j);started++;if(!st.gl2)synced++;
        
        if(read.px){j.read=null;this.jobs.pop();this.stats.reads++;this._bitmap(j,read.px);}
      }
    }
    const ms=performance.now()-s;
    if(ms>this.stats.longestMs)this.stats.longestMs=ms;
  }
  
  collect(){
    const st=this.store.stage;
    if(!this.jobs.length||!st.renderer||st.fallen||st._gone())return;
    const s=performance.now();
    for(let k=0;k<this.jobs.length;k++){
      const j=this.jobs[k];
      if(!j.read)continue;
      let px=null;
      try{px=st.readCollect(j.read);}catch(error){st._fault(error);j.read=null;this._end(j,null);this.jobs.splice(k--,1);continue;}
      if(!px)continue;
      j.read=null;this.jobs.splice(k--,1);this.stats.reads++;
      this._bitmap(j,px);
    }
    const ms=performance.now()-s;
    if(ms>this.stats.longestMs)this.stats.longestMs=ms;
  }
  

  readyMs(){
    const st=this.store.stage;
    if(!this.jobs.length||!st.renderer||st.fallen||st._gone())return -1;
    const now=performance.now();
    let most=-1;
    try{for(const j of this.jobs)if(j.read&&st.readReady(j.read)){if(!j.readyAt)j.readyAt=now;if(now-j.readyAt>most)most=now-j.readyAt;}}catch(_){}
    return most;
  }
  

  _bitmap(j,px){
    const T=this.store,w=T._thread();
    if(w){
      const key='p'+j.n,live=()=>this._live(j);
      
      T.threadWait.set(key,{f:null,ticks:0,page:()=>this._end(j,null),live,copy:x=>this._make(j,x)});
      try{w.postMessage({t:'copy',n:j.n,w:j.w,h:j.h_,px},[px.buffer]);T._threadWatch();return;}
      catch(_){T.threadWait.delete(key);}
    }
    straightCopy(px,j.w*j.h_*4);
    this._make(j,px);
  }
  _make(j,px){
    if(!this._live(j)){this._end(j,null);return;}
    let d;
    try{d=createImageBitmap(new ImageData(new Uint8ClampedArray(px.buffer,px.byteOffset,j.w*j.h_*4),j.w,j.h_));}catch(error){d=Promise.reject(error);}
    d.then(b=>this._end(j,b),()=>this._end(j,null));
  }
  _live(j){return !j.h.gone&&j.gen===this.store.gen&&j.ep===j.h.ep&&j.h.fly.has(j.i);}
  
  _end(j,b){
    const h=j.h,live=this._live(j);
    if(live)h.fly.delete(j.i);
    if(!b){this.store._kick();return;}
    if(!live){closeBitmap(b);this.stats.dropped++;return;}
    const bytes=b.width*b.height*4;
    this._put(h,j.i,{b,bytes});this.bytes+=bytes;if(this.bytes>this.peak)this.peak=this.bytes;this.stats.made++;
    this._say();
  }
  report(){
    let frames=0;for(const h of this.holds)frames+=h.made;
    return {holds:this.holds.size,frames,bytes:this.bytes,peak:this.peak,flying:this.jobs.length,fileOn:this.fileOn,filesKept:this.fileBytes.size,...this.stats};
  }
}
class Textures{
  constructor(stage){
    this.stage=stage;this.map=new Map();
    

    this.parts=new Map();this.partBytes=0;this.partsMade=0;this.partsFreed=0;this.partsLeft=0;
    


    this.bytes=0;this.targetBytes=0;this.deckBytes=0;this.peak=0;
    
    this.others=new Map();this.otherBytes=0;
    


    

    this.small=smallMemory();
    this.base=APPLE_WEBKIT||this.small?PIC_BUDGET_APPLE:PIC_BUDGET_BYTES;this.ceiling=Math.max(this.base,ceilingNow(APPLE_WEBKIT||this.small));
    
    this.warnBudget=WARN_BUDGET;
    this.floor=0;this.room=0;this._budget=this.base;this.held=false;this.balanceOn=balanceNow();
    this.regretMs=REGRET_MS;this.ghostMs=GHOST_MS;this.roomQuietMs=ROOM_QUIET_MS;this.roomHalfMs=ROOM_HALF_MS;
    this.regretAt=-1e9;this.balanceAt=0;this.ghosts=new Map();this.modGhosts=new WeakMap();
    this.graceMs=PIC_GRACE_MS;this._idleMs=FILE_IDLE_MS;
    

    this.files=new Map();this.queue=[];this.gen=0;
    
    this.cur=null;this.ahead=null;
    this.task=null;this.timer=0;this.sweeper=0;this.pumped=0;this.rate=0;
    
    this.sentAt=-Infinity;
    this.frameMs=UPLOAD_FRAME_MS;this.quietMs=UPLOAD_QUIET_MS;this.frameBytes=UPLOAD_FRAME_BYTES;this.quietBytes=UPLOAD_QUIET_BYTES;
    this.pace=0;this.waited=0;this.rendersSeen=0;this.frameSeen=0;this.trimmedAt=0;
    

    this.paceOn=uploadPaceOn();this.flight=[];this.flightBytes=UPLOAD_FLIGHT_BYTES;this.unclear=false;
    
    this.putFast=0;this.holdUntil=0;this.readHeld=false;
    


    this.rect={x:0,y:0,w:0,h:0};this.lastFile=null;this.lastPart=0;this.lastPic=null;
    
    this.copyBytes=0;
    
    this.by=null;this.now=0;
    



    this.pagesOff=false;this.astc=false;this.manifests=MANIFESTS;this.rateBlocks=0;
    

    this.pre=null;this.pres=new Set();
    

    this.thread=null;this.threadOff=false;this.threadSeq=0;this.threadWait=new Map();this.threadTimer=0;
    this.frameCopies=new FrameCopies(this);
    this.threadTickMs=THREAD_TICK_MS;
    

    this.set='';
    this.stats={loads:0,uploads:0,bands:0,failed:0,restored:0,longestMs:0,decodedBytes:0,decodedPeak:0,
      waits:0,turnsPlay:0,turnsQuiet:0,turnsRestore:0,turnsAway:0,evicted:0,overBytes:0,
      pagesUp:0,pageMisses:0,pageMissWhy:'',pageAgain:0,threadDecodes:0,threadFails:0,handed:0,handedBytes:0,
      standLooks:0,standIns:0,standSkips:0,standDraws:0,holds:0,holdSkips:0,keeps:0,yields:0,rooms:0,roomShort:0,
      capped:0,turnBytesTop:0,bytesBack:0,rebuilds:0,quietDrops:0,regrets:0,regretBytes:0,idleRegrets:0,roomTop:0,budgetTop:0,warned:0,
      fences:0,behind:0,readYields:0,flightTop:0,flightBytesTop:0,flightMsTop:0,flightLate:0,probes:0,readWaits:0,readsLate:0,
      waitHolds:0,waitHoldMs:0,waitHoldTop:0};
    this.standMax=STAND_MAX_BYTES;this.standWaitMs=STAND_WAIT_MS;this.standGone=[];this.standBlocked=null;
    linkWatch();
    this._probe();
    stage.onLost.add(()=>this._lost());
    stage.onRestored.add(()=>this._restored());
    
    stage.onBack.add(()=>{for(const f of this.files.values())f.back=false;});
    stage.onFallback.add(()=>this._lost());
  }
  
  warned(){this.room=0;this.stats.warned++;this._trim();}
  

  smallLine(){
    if(this.small||APPLE_WEBKIT)return false;
    this.small=true;this.base=PIC_BUDGET_APPLE;this.ceiling=Math.max(this.base,ceilingNow(true));
    if(this.room>this.ceiling)this.room=this.ceiling;
    if(!this.held)this._trim();
    return true;
  }
  _count(n){this.bytes+=n;const all=this.bytes+this.targetBytes+this.otherBytes;if(all>this.peak)this.peak=all;}
  


  get budget(){return this._budget;}
  set budget(n){this._budget=n;this.held=true;}
  get idleMs(){return this._idleMs;}
  set idleMs(n){this._idleMs=n;this.held=true;}
  get balancing(){return this.balanceOn&&!this.held;}
  




  _balance(more,skip){
    if(!this.balancing)return null;
    const now=performance.now(),dt=now-this.balanceAt;
    this.balanceAt=now;
    if(this.room>0&&dt>0&&now-this.regretAt>this.roomQuietMs){
      this.room*=Math.pow(0.5,Math.min(dt,now-this.regretAt-this.roomQuietMs)/this.roomHalfMs);
      if(this.room<65536)this.room=0;
    }
    const named=this._named();
    this.floor=this._floor(named)+(more>0&&(!skip||skip.handles.size||skip.owner||named.files.has(skip))?more:0);
    const b=warnedNow(now)?Math.min(this.base,this.warnBudget):Math.min(this.ceiling,Math.max(this.base,this.floor+this.room));
    this._budget=b;
    if(b>this.stats.budgetTop)this.stats.budgetTop=b;
    return named;
  }
  

  _floor(named){
    let n=this.targetBytes+this.otherBytes+this.partBytes;
    for(const f of this.files.values()){
      if(!(f.handles.size||f.owner||named.files.has(f)))continue;
      n+=f.copyBytes;for(const p of f.pics)if(p.live)n+=p.bytes;
    }
    for(const [img,e] of this.map)if(e.live&&(e.users?e.users.size>0:named.by.has(img)))n+=e.w*e.h*4;
    return n;
  }
  

  _ghost(f,bytes,idle){
    const G=this.ghosts;
    G.delete(f.key);G.set(f.key,{at:performance.now(),bytes,idle,x:f.idleX||1});
    if(G.size>GHOSTS_MAX)for(const k of G.keys()){G.delete(k);if(G.size<=GHOSTS_MAX)break;}
  }
  


  _regret(g,now){
    if(!g)return 1;
    const since=now-g.at;
    if(!g.idle){
      if(since>this.regretMs)return g.x;
      this.stats.regrets++;this.stats.regretBytes+=g.bytes;this.regretAt=now;
      this.room=Math.min(this.ceiling,this.room+g.bytes);if(this.room>this.stats.roomTop)this.stats.roomTop=this.room;
      return g.x;
    }
    if(since>this.ghostMs)return g.x;
    this.stats.idleRegrets++;
    return Math.min(IDLE_MAX_X,g.x*2);
  }
  











  _room(n,skip){
    if(!(n>0)||this.bytes+this.targetBytes+this.otherBytes+n<=this.budget)return;
    const renders=this.stage.renders;
    if(this.roomShortAt===renders)return;
    this.stats.rooms++;
    if(this._trim(n,skip)>0){this.stats.roomShort++;this.roomShortAt=renders;}
  }
  





  account(name,bytes){
    const k=typeof name==='string'?name:'',n=Number.isFinite(bytes)&&bytes>0?Math.round(bytes):0;
    if(!k||this.stage.lost&&n)return;
    const was=this.others.get(k)||0;
    if(n)this.others.set(k,n);else this.others.delete(k);
    this.otherBytes+=n-was;
    this._count(0);
    if(n>was&&this.bytes+this.targetBytes+this.otherBytes>this.budget)this._sweepSoon();
  }
  
  static readsAstc(gl){
    try{return !storeKindWebp()&&!!gl&&!!gl.getExtension('WEBGL_compressed_texture_astc');}catch(_){return false;}
  }
  _probe(){this.astc=!this.pagesOff&&Textures.readsAstc(this.stage.gl);}
  
  
  sheet(surface,url,options){
    const key=typeof url==='string'?url:'';
    if(!key){
      if(surface&&surface.strict){const e=new Error('sheet_arguments: a file picture is asked for by its URL');e.code='sheet_arguments';throw e;}
      return null;
    }
    const o=options||{},g=o.pages;
    const paged=!!g&&typeof g.manifest==='string'&&!!g.manifest&&typeof g.table==='string'&&TABLE_NAME.test(g.table);
    


    const half=o.half===true&&paged&&this.astc,name=half?key+'#half':key;
    let f=this.files.get(name);
    if(!f){
      f=new PicFile(this,name,key);f.half=half;this.files.set(name,f);
      
      const ghost=this.balancing?this.ghosts.get(name):null;
      if(ghost){this.ghosts.delete(name);f.idleX=this._regret(ghost,performance.now());f.cameBack=true;}
    }
    if(Array.isArray(o.rects)&&!f.rects){
      f.rects=o.rects;f.size=Array.isArray(o.size)&&o.size.length===2?o.size:null;
      
      if(f.pics.length&&f.kind!=='astc')this._map(f);
    }
    if(paged&&!f.pages&&f.kind===''&&(half||o.half!==true)){
      f.pages={manifest:g.manifest,table:g.table,rects:Array.isArray(g.rects)?g.rects:null,
        size:Array.isArray(g.size)&&g.size.length===2?g.size:null};
    }
    if(typeof o.load==='function')f.load=o.load;
    if(typeof o.have==='function')f.have=o.have;
    if(o.first===true)f.first=true;
    const h=new SheetHandle(f,surface||null,o.ready);
    f.handles.add(h);
    if(f.state==='new'||f.state==='failed')this._load(f,'first');
    else if(f.state==='ready'){if(h._ready)Promise.resolve().then(()=>this._tell(h));}
    else this.want(f);
    return h;
  }
  

  want(f){
    if(f.dead||!f.handles.size||this.stage.lost||this.stage.fallen)return;
    if(f.state==='lost')this._load(f,'restore');
  }
  


  _fetch(url,first,fresh,own){
    const o={credentials:'same-origin'};if(first)o.priority='high';if(fresh)o.cache='reload';else if(own&&String(url).includes('?v='))o.cache='force-cache';
    const once=()=>fetch(url,Object.assign({},o)).then(r=>{
      if(!r.ok){const e=new Error('picture_http_'+r.status);e.status=r.status;throw e;}
      return r.blob();
    });
    return once().catch(error=>error&&error.status>=400&&error.status<500?Promise.reject(error)
      :new Promise(resolve=>setTimeout(resolve,STORE_FETCH_RETRY_MS)).then(once));
  }
  

  _load(f,why){
    if(f.dead||f.state==='loading'||f.state==='waiting'||f.state==='decoding'||f.state==='uploading')return;
    if(this.stage.fallen){f.state='lost';return;}
    const gen=this.gen;
    f.state='loading';f.error='';f.again=why==='restore';this.stats.loads++;
    
    const live=()=>!f.dead&&gen===this.gen&&f.state==='loading';
    
    if(f.kind===''&&!(f.pages&&this.astc))f.kind='webp';
    if(f.kind==='astc'&&!this.astc){this._miss(f,why,'gpu');return;}
    if(f.kind!=='webp'){this._standSoon(f);this._loadPages(f,why,live);return;}
    this._thread();
    this._ask(f,f.url,why).then(data=>{
      if(!live()){closeBitmap(data);return;}
      const bitmap=isBitmap(data);
      if(!bitmap&&!(typeof Blob!=='undefined'&&data instanceof Blob)&&!(data instanceof ArrayBuffer)&&!ArrayBuffer.isView(data)){this._failed(f,'picture_bytes');return;}
      f.data=data;f.state='waiting';
      
      if(bitmap)this._decoded(f,data.width*data.height*4);
      this.queue.push(f);this._kick();
    },error=>{
      if(!live())return;
      const code=error&&error.code,text=error&&error.message;
      this._failed(f,typeof code==='string'&&code?code:typeof text==='string'&&text?text.slice(0,80):'load');
    }).catch(error=>{this._failed(f,'store');this.stage._fault(error);});
  }
  

  _ask(f,url,why,fresh){
    try{return Promise.resolve(f.load?f.load(url,why,fresh?{first:f.first,fresh:true}:{first:f.first}):this._fetch(url,f.first,fresh,why==='restore'));}catch(error){return Promise.reject(error);}
  }
  


  _loadPages(f,why,live){
    const miss=reason=>{if(live())this._miss(f,why,reason);};
    const pages=plan=>{
      Promise.all(plan.urls.map((url,i)=>this._page(f,url,why,live).then(bytes=>readPage(bytes,plan.sizes[i][0],plan.sizes[i][1])||this._unread(f,url,why,live,plan.sizes[i])))).then(all=>{
        
        const back=()=>{for(const b of all)this.stats.bytesBack+=bytesBack(b);};
        if(!live()){back();return;}
        const blocks=[];let n=0;
        for(const b of all){
          if(!b){back();miss('page');return;}
          blocks.push(b);n+=b.byteLength;
        }
        

        if(f.standAt){clearTimeout(f.standAt);f.standAt=0;}
        f.data=blocks;f.state='waiting';
        
        this._decoded(f,n);
        this.queue.push(f);this._kick();
      },()=>miss('page')).catch(error=>{this._failed(f,'store');this.stage._fault(error);});
    };
    if(f.plan){pages(f.plan);return;}
    this._manifest(f).then(m=>{
      if(!live())return;
      if(!m){miss('manifest');return;}
      const plan=this._plan(f,m);
      if(typeof plan==='string'){miss(plan);return;}
      f.plan=plan;f.kind='astc';
      pages(plan);
    }).catch(error=>{this._failed(f,'store');this.stage._fault(error);});
  }
  





  _page(f,url,why,live){
    const came=error=>!!error&&error.status>=400&&error.status<500;
    const read=()=>this._ask(f,url,why).then(bytesOf);
    const again=error=>{if(came(error)||!live())return Promise.reject(error);this.stats.pageAgain++;return read();};
    return read().catch(again).catch(error=>came(error)||!live()?Promise.reject(error)
      :new Promise(resolve=>setTimeout(resolve,PAGE_AGAIN_MS)).then(()=>again(error)));
  }
  




  _unread(f,url,why,live,size){
    if(!live())return Promise.resolve(null);
    this.stats.pageAgain++;
    return this._ask(f,url,why,true).then(bytesOf).then(bytes=>readPage(bytes,size[0],size[1]),()=>null);
  }
  






  _manifest(f){
    const url=f.pages.manifest;
    let m=this.manifests.get(url);
    if(m&&m.failedMs&&performance.now()-m.failedMs>(m.unread?MANIFEST_RETRY_MS:MANIFEST_AGAIN_MS))m=null;
    if(!m){
      const e={data:null,failedMs:0,unread:false,tries:0,promise:null};m=e;this.manifests.set(url,e);
      const came=error=>!!error&&error.status>=400&&error.status<500;
      const read=()=>{e.tries++;return this._ask(f,url,'first').then(bytesOf).then(bytes=>{
        e.data=readManifest(bytes);
        this.stats.bytesBack+=bytesBack(bytes);
        if(!e.data){e.failedMs=performance.now();e.unread=true;}
        return e.data;
      });};
      e.promise=read().catch(error=>came(error)?Promise.reject(error):read())
        .catch(error=>{e.failedMs=performance.now();e.unread=came(error);return null;});
    }
    return m.promise;
  }
  _plan(f,m){return planOf(f,m);}
  





  fits(url,options){
    const key=typeof url==='string'?url:'';if(!key)return false;
    const o=options||{},g=o.pages,paged=!!g&&typeof g.manifest==='string'&&!!g.manifest&&typeof g.table==='string'&&TABLE_NAME.test(g.table);
    const half=o.half===true&&paged&&this.astc,f=this.files.get(half?key+'#half':key);
    if(f&&!f.dead){
      if(f.state==='loading'||f.state==='waiting'||f.state==='decoding'||f.state==='uploading')return true;
      if(f.state==='ready'&&f.pics.some(p=>p.live))return true;
    }
    const need=this._upBytes(key,o,paged,half);
    this._balance();
    return need>0&&this.bytes+this.targetBytes+this.otherBytes+this._coming(null)+need<=this.budget;
  }
  hold(url,options){
    if(!this.fits(url,options)){this.stats.holdSkips++;return null;}
    const h=this.sheet(null,url,options);
    if(h)this.stats.holds++;
    return h;
  }
  


  _upBytes(key,o,paged,half){
    const g=o.pages,sz=s=>Array.isArray(s)&&s.length===2&&s[0]>0&&s[1]>0?s:null,size=sz(o.size);
    if(paged&&this.astc){
      const e=this.manifests.get(g.manifest),m=e&&e.data;
      if(m){
        const plan=planOf({pages:{table:g.table,rects:Array.isArray(g.rects)?g.rects:null,size:sz(g.size)},rects:Array.isArray(o.rects)?o.rects:null,size},m);
        if(typeof plan!=='string'){let w=0;for(const s of plan.sizes)w+=pageBytes(s[0],s[1]);return w;}
        
        if(!half)return size?size[0]*size[1]*4:0;
      }
      const s=sz(g.size)||size,w=s?pagesBytes(Array.isArray(g.rects)?g.rects:o.rects,s):0;
      return w>0?w:s?pageBytes(s[0],s[1]):0;
    }
    return size?size[0]*size[1]*4:0;
  }
  


  _coming(skip){
    let n=0;
    for(const f of this.files.values()){
      if(f===skip||f.dead||f.state!=='loading'&&f.state!=='waiting'&&f.state!=='decoding'&&f.state!=='uploading')continue;
      let w=0;
      if(f.kind==='astc'&&f.plan){for(const s of f.plan.sizes)w+=pageBytes(s[0],s[1]);}
      else{
        const paged=f.kind===''&&!!f.pages&&this.astc,s=paged?f.pages.size||f.size:f.size;
        
        if(s&&paged){
          const r=f.pages.rects||f.rects;
          if(f.layoutOf!==r){f.layoutOf=r;f.layoutBytes=pagesBytes(r,s);}
          w=f.layoutBytes>0?f.layoutBytes:pageBytes(s[0],s[1]);
        }else if(s)w=s[0]*s[1]*4;
      }
      for(const p of f.pics)if(p.live)w-=p.bytes;
      if(w>0)n+=w;
    }
    return n;
  }
  

  _miss(f,why,reason){
    const S=this.stats;
    S.pageMisses++;S.pageMissWhy=reason;
    if(this._standKeep(f,reason))return;
    this._standDrop(f);
    f.why=reason;f.kind='webp';f.plan=null;
    this._unlevel(f);
    for(const p of f.pics){if(p.live){p.live=false;this.bytes-=p.bytes;}if(p.src){this._destroy(p.src);p.src=null;}}
    f.pics=[];f.map=null;f.cuts=null;f.w=0;f.h=0;
    f.state='new';
    this._load(f,why);
  }
  _decoded(f,bytes){
    const s=this.stats;
    s.decodedBytes+=bytes-f.decoded;f.decoded=bytes;
    if(s.decodedBytes>s.decodedPeak)s.decodedPeak=s.decodedBytes;
  }
  

  _open(f){
    const data=f.data,gen=this.gen;
    f.data=null;f.state='decoding';
    if(Array.isArray(data)){this._paged(f,data);return;}
    if(isBitmap(data)){this._arrived(f,data);return;}
    const live=()=>!f.dead&&gen===this.gen&&f.state==='decoding';
    let blob=null;
    try{blob=typeof Blob!=='undefined'&&data instanceof Blob?data:new Blob([data]);}catch(_){}
    
    const page=unfit=>{
      

      if(f.owner&&f.deferred){this._drop(f);return;}
      let d;
      try{d=createImageBitmap(blob);}catch(error){d=Promise.reject(error);}
      d.then(bitmap=>{if(unfit)this._threadFail();if(live())this._arrived(f,bitmap);else closeBitmap(bitmap);this._kick();},
        ()=>{if(live())this._failed(f,'decode');this._kick();})
        .catch(error=>{this._failed(f,'store');this.stage._fault(error);});
    };
    const w=blob?this._thread():null;
    if(!w){page(false);return;}
    const id=++this.threadSeq;
    this.threadWait.set(id,{f,ticks:0,page,live});
    try{w.postMessage({t:'open',id,data:blob});}catch(_){this.threadWait.delete(id);page(false);return;}
    
    f.kept=blob;
    this._threadWatch();
  }
  
  _thread(){
    if(this.threadOff)return null;
    if(this.thread)return this.thread;
    try{
      if(typeof Worker!=='function'||typeof Blob!=='function'||typeof URL!=='function'||typeof URL.createObjectURL!=='function'){this.threadOff=true;return null;}
      THREAD_URL=THREAD_URL||URL.createObjectURL(new Blob(['"use strict";('+pictureThread.toString()+')(self);'],{type:'text/javascript'}));
      const w=new Worker(THREAD_URL);
      w.onmessage=ev=>{try{if(w===this.thread)this._heard(ev.data);}catch(error){this.stage._fault(error);}};
      w.onerror=ev=>{try{ev.preventDefault();}catch(_){}if(w===this.thread)this._threadFail();};
      w.onmessageerror=()=>{if(w===this.thread)this._threadFail();};
      this.thread=w;
    }catch(_){this.thread=null;this.threadOff=true;}
    return this.thread;
  }
  _heard(d){
    if(!d)return;
    
    for(const q of this.threadWait.values())q.ticks=0;
    if(d.t==='open'){
      const q=this.threadWait.get(d.id);
      if(!q)return;
      this.threadWait.delete(d.id);
      

      if(d.fail){if(q.live()){q.f.kept=null;q.page(true);}return;}
      if(!q.live()){this._threadClose(d.id);this._kick();return;}
      this.stats.threadDecodes++;
      
      this._arrived(q.f,{width:d.w|0,height:d.h|0,wid:d.id});
      this._kick();
    }else if(d.t==='copy'){
      const q=this.threadWait.get('p'+d.n);
      if(!q)return;
      
      if(d.fail||!(d.px instanceof Uint8Array)){this._threadFail();return;}
      this.threadWait.delete('p'+d.n);
      q.copy(d.px);
    }else if(d.t==='cut'){
      const q=this.threadWait.get('c'+d.n);
      if(!q)return;
      this.threadWait.delete('c'+d.n);
      const f=q.f;
      if(f.dead||q.gen!==this.gen||f.state!=='uploading'||f.bitmap!==q.bitmap){closeBitmap(d.b);return;}
      if(!isBitmap(d.b)){this._threadFail();return;}
      f.cutting=false;f.band=d.b;f.bandMs=q.ms;
      this._kick();
    }
  }
  _threadClose(id){const w=this.thread;if(w)try{w.postMessage({t:'close',id});}catch(_){}}
  
  _let(b){if(b&&b.wid)this._threadClose(b.wid);else closeBitmap(b);}
  

  _threadWatch(){
    if(this.threadTimer||!this.threadWait.size)return;
    const set=performance.now(),tick=this.threadTickMs;
    this.threadTimer=setTimeout(()=>{
      this.threadTimer=0;
      const late=performance.now()-set>2*tick;
      for(const q of this.threadWait.values()){
        if(late)q.ticks=0;
        else if(++q.ticks>=THREAD_TICKS){this._threadFail();return;}
      }
      this._threadWatch();
    },tick);
  }
  _threadEnd(){
    this.threadOff=true;
    const w=this.thread;this.thread=null;
    try{if(w)w.terminate();}catch(_){}
    clearTimeout(this.threadTimer);this.threadTimer=0;
    this.threadWait.clear();
  }
  


  _threadFail(){
    if(this.threadOff)return;
    this.stats.threadFails++;
    const wait=[...this.threadWait.values()];
    this._threadEnd();
    if(this.standBlocked)this._drop(this.standBlocked);
    for(const q of wait)if(q.page&&q.live()){if(q.f)q.f.kept=null;q.page(false);}
    for(const f of this.files.values()){
      const held=f.bitmap;
      if(!held||!held.wid)continue;
      f.bitmap=null;
      if(f.band){closeBitmap(f.band);f.band=null;}
      f.cutting=false;f.at=0;
      for(const pic of f.pics){pic.rows=0;pic.ready=false;}
      this._decoded(f,0);
      if(!f.kept){this._failed(f,'decode');continue;}
      f.data=f.kept;f.kept=null;f.state='waiting';
      if(!this.queue.includes(f))this.queue.push(f);
    }
    this._kick();
  }
  _failed(f,why){
    this._shed(f);
    this._unqueue(f);
    f.state='failed';f.error=String(why||'load');f.again=false;this.stats.failed++;
  }
  _unqueue(f){
    const i=this.queue.indexOf(f);if(i>=0)this.queue.splice(i,1);
    if(this.cur===f)this.cur=null;
    if(this.ahead===f)this.ahead=null;
  }
  

  _shed(f){
    const pages=Array.isArray(f.blocks)?f.blocks:Array.isArray(f.data)?f.data:null;
    if(pages)for(const v of pages)this.stats.bytesBack+=bytesBack(v);
    closeBitmap(f.data);f.data=null;f.blocks=null;f.kept=null;
    if(f.bitmap){this._let(f.bitmap);f.bitmap=null;}
    if(f.band){closeBitmap(f.band);f.band=null;}
    if(f.decoded)this._decoded(f,0);
    f.cutting=false;
  }
  

  _paged(f,blocks){
    const plan=f.plan;
    if(!f.pics.length){
      f.w=plan.size[0];f.h=plan.size[1];f.cuts=null;
      f.pics=plan.sizes.map(s=>new Pic(f,0,s[0],s[1],true));
      const F=plan.frames,m=new Int32Array(5*F.length);
      for(let i=0;i<F.length;i++){
        const r=F[i],k=5*i;
        if(!r){m[k]=-1;continue;}
        m[k]=r[0];m[k+1]=r[1];m[k+2]=r[2];m[k+3]=r[3];m[k+4]=r[4];
      }
      f.map=m;
    }
    f.bitmap=null;f.band=null;f.cutting=false;f.blocks=blocks;f.at=0;f.state='uploading';
  }
  

  _arrived(f,bitmap){
    const w=bitmap.width|0,h=bitmap.height|0;
    if(f.owner&&!this._standRoom(w*h*4)){this._let(bitmap);this.stats.standSkips++;this._standDrop(f.owner);this._kick();return;}
    if(!(w>0&&h>0)){this._let(bitmap);this._failed(f,'decode');return;}
    if(!f.pics.length||f.w!==w||f.h!==h){
      if(f.pics.length){this._let(bitmap);this._failed(f,'size');return;}
      
      const cuts=w>PIC_MAX_SIDE?null:h<=PIC_MAX_SIDE?[0]:f.rects?sheetCuts(f.rects,h,PIC_MAX_SIDE):null;
      if(!cuts){this._let(bitmap);f.w=0;f.h=0;this._failed(f,'oversize');return;}
      f.w=w;f.h=h;f.cuts=cuts;
      f.pics=cuts.map((y,i)=>new Pic(f,y,w,(i+1<cuts.length?cuts[i+1]:h)-y));
      if(f.rects)this._map(f);
    }
    f.bitmap=bitmap;f.band=null;f.cutting=false;f.at=0;f.state='uploading';
    this._decoded(f,w*h*4);
  }
  
  _map(f){
    const R=f.rects,cuts=f.cuts,n=R.length,m=new Int32Array(5*n);
    for(let i=0;i<n;i++){
      const r=R[i],k=5*i;
      m[k]=-1;
      if(!r||!(r[2]>0&&r[3]>0)||r[0]<0||r[1]<0||r[0]+r[2]>f.w||r[1]+r[3]>f.h)continue;
      let p=0;
      while(p+1<cuts.length&&cuts[p+1]<=r[1])p++;
      if(r[1]+r[3]>(p+1<cuts.length?cuts[p+1]:f.h))continue;
      m[k]=p;m[k+1]=r[0];m[k+2]=r[1]-cuts[p];m[k+3]=r[2];m[k+4]=r[3];
    }
    f.map=m;
  }
  

  _alloc(pic){
    const P=this.stage.P;
    pic.src=new P.TextureSource({width:pic.width,height:pic.height,resolution:1,format:pic.blocks?PAGE_ENGINE_FORMAT:'rgba8unorm',
      alphaMode:'premultiplied-alpha',autoGenerateMipmaps:false,addressMode:'clamp-to-edge',scaleMode:'linear',antialias:false});
    

    if(pic.blocks){pic.src.uploadMethodId='compressed';pic.src.resource=[];}
    pic.rows=0;pic.ready=false;pic.stored=false;
  }
  


  _putBlocks(pic,blocks,ms,room){
    const st=this.stage,gl=st.gl,ts=st.renderer.texture,W=pic.width,H=pic.height;
    const s=performance.now();
    ts._activateLocation(0);ts.bindSource(pic.src,0);
    let h=H-pic.rows;
    if(st.gl2){
      if(!pic.stored){gl.texStorage2D(gl.TEXTURE_2D,1,GL_COMPRESSED_RGBA_ASTC_5x5,W,H);pic.stored=true;}
      const row=pageRowBytes(W),from=pic.rows/PAGE_BLOCK*row;
      
      const want=Math.min(bandRows(this.rateBlocks,ms,W,h),room>0?Math.max(1,Math.floor(room/row))*PAGE_BLOCK:Infinity);
      if(want<h)h=Math.max(PAGE_BLOCK,want-want%PAGE_BLOCK);
      gl.compressedTexSubImage2D(gl.TEXTURE_2D,0,0,pic.rows,W,h,GL_COMPRESSED_RGBA_ASTC_5x5,blocks.subarray(from,from+Math.ceil(h/PAGE_BLOCK)*row));
    }else{
      gl.compressedTexImage2D(gl.TEXTURE_2D,0,GL_COMPRESSED_RGBA_ASTC_5x5,W,H,0,blocks);
      pic.stored=true;
    }
    pic.rows+=h;this.stats.bands++;
    const took=performance.now()-s;
    if(took>0){const r=W*h/took;this.rateBlocks=this.rateBlocks>0?(this.rateBlocks+r)/2:r;}
  }
  

  _put(pic,from,y){
    const gl=this.stage.gl,ts=this.stage.renderer.texture;
    ts._activateLocation(0);ts.bindSource(pic.src,0);
    if(!ts._premultiplyAlpha){ts._premultiplyAlpha=true;gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);}
    gl.texSubImage2D(gl.TEXTURE_2D,0,0,y,gl.RGBA,gl.UNSIGNED_BYTE,from);
  }
  
  _cut(f,ms){
    const pic=f.pics[f.at],gen=this.gen,bitmap=f.bitmap;
    
    const small=!!bitmap.wid&&f.pics.length===1&&pic.rows===0&&pic.width*pic.height<=UPLOAD_FIRST_TEXELS;
    const rows=small?pic.height:Math.min(bandRows(this.rate,ms,pic.width,pic.height-pic.rows),Math.max(UPLOAD_MIN_ROWS,Math.floor(this.frameBytes/(pic.width*4))));
    f.cutting=true;
    const s=performance.now();
    if(bitmap.wid){
      
      const w=this.thread,n=++this.threadSeq,q={f,gen,bitmap,ticks:0,ms:0};
      if(!w){this._failed(f,'cut');return;}
      this.threadWait.set('c'+n,q);
      try{w.postMessage({t:'cut',id:bitmap.wid,n,y:pic.y0+pic.rows,rows});}catch(_){this.threadWait.delete('c'+n);this._threadFail();return;}
      q.ms=performance.now()-s;
      this._threadWatch();
      return;
    }
    let p;
    try{p=createImageBitmap(bitmap,0,pic.y0+pic.rows,pic.width,rows);}catch(error){p=Promise.reject(error);}
    
    const cutMs=performance.now()-s;
    p.then(band=>{
      if(f.dead||gen!==this.gen||f.state!=='uploading'||f.bitmap!==bitmap){closeBitmap(band);return;}
      f.cutting=false;f.band=band;f.bandMs=cutMs;
      this._kick();
    },()=>{if(!f.dead&&gen===this.gen&&f.bitmap===bitmap){this._failed(f,'cut');this._kick();}});
  }
  

  _next(){
    const now=performance.now();
    let best=null,most=-1;
    for(const row of this.queue){
      


      const owner=row.owner;
      const f=owner&&row.state==='waiting'&&owner.kind==='astc'&&(owner.state==='waiting'||owner.state==='uploading')?owner:row;
      if(f.dead||f===this.cur)continue;
      const score=(f.first||f.back||now-f.askedMs<UPLOAD_URGENT_MS?2:0)+(f===this.ahead?1:0);
      if(score>most){most=score;best=f;}
    }
    return best;
  }
  

  _frame(gap){
    const st=this.stage,S=this.stats;
    const drew=st.renders!==this.rendersSeen;this.rendersSeen=st.renders;this.frameSeen=st.frame;
    const woke=!(gap>0)||gap>=UPLOAD_WAKE_MS;
    if(!woke){
      const late=gap>UPLOAD_LATE*Math.max(FRAME_MS,this.pace);
      this.pace=this.pace>0?this.pace+(Math.min(gap,UPLOAD_WAKE_MS)-this.pace)*0.1:Math.min(gap,UPLOAD_WAKE_MS);
      if(late&&this.waited<UPLOAD_WAIT_FRAMES){this.waited++;S.waits++;this.pumped=performance.now();return;}
    }
    this.waited=0;
    let again=false;
    for(const f of this.queue)if(f.again){again=true;break;}
    if(again){S.turnsRestore++;this._pump(UPLOAD_AWAY_MS,this.quietBytes);}
    else if(drew){
      



      const T=st.paceMs,part=T>0&&T<FRAME_MS?T/FRAME_MS:1;
      S.turnsPlay++;this._pump(this.frameMs*part,this.frameBytes*part);
    }
    else{S.turnsQuiet++;this._pump(this.quietMs,this.quietBytes);}
  }
  

  _pump(budget,bytes){
    const t0=performance.now(),limit=budget||this.frameMs;
    let sent=0,cap=bytes>0?bytes:this.frameBytes;
    this.pumped=t0;
    if(this.stage.fallen||!this.stage.renderer){this._lost();return;}
    if(this.stage._gone()){this._kick();return;}
    




    const paced=this._paced();
    
    if(paced==='held'&&t0<this.holdUntil){this.stats.behind++;this._kick();return;}
    if(paced==='fence'){
      const flying=this._flying();
      let ahead=0;for(const x of this.flight)ahead+=x.bytes;
      if(ahead>=this.flightBytes||flying>=UPLOAD_FLIGHT_FENCES){this.stats.behind++;this._kick();return;}
      cap=Math.min(cap,this.flightBytes-ahead);
      const ready=this.frameCopies.readyMs();
      if(ready>=0){
        if(flying){this.stats.readYields++;this._kick();return;}
        if(!this.unclear||ready>=READ_PATIENCE_MS){
          if(this.unclear)this.stats.readsLate++;
          try{this.frameCopies.collect();}catch(error){this.stage._fault(error);}
        }
        else{this._fence(0);this.stats.readWaits++;}
      }
    }
    
    const copiesOnly=this.readHeld&&this.frameCopies.busy();
    this.readHeld=false;
    if(!copiesOnly)for(;;){
      let f=this.cur;
      if(f&&(f.dead||f.state!=='waiting'&&f.state!=='decoding'&&f.state!=='uploading'))f=this.cur=null;
      if(!f){
        f=this.cur=this._next();
        if(!f)break;
        if(f===this.ahead)this.ahead=null;
      }
      if(f.state==='waiting'){
        if(f.owner&&this._standDefer(f))continue;
        this._open(f);
      }
      
      if(f.state!=='uploading'||f.cutting)break;
      try{
        const pic=f.pics[f.at];
        if(sent>0&&this._capped(f,pic,cap-sent)){this.stats.capped++;break;}
        if(!pic.live)this._room(pic.bytes,f);
        if(!pic.src)this._alloc(pic);
        if(!pic.live){pic.live=true;this._count(pic.bytes);}
        if(pic.blocks){
          
          const r0=pic.rows;
          this._putBlocks(pic,f.blocks[f.at],limit-(performance.now()-t0),cap-sent);
          sent+=Math.ceil((pic.rows-r0)/PAGE_BLOCK)*pageRowBytes(pic.width);
          if(pic.rows>=pic.height){pic.ready=true;f.at++;}
          if(f.at>=f.pics.length){this._unqueue(f);this._up(f);}
          if(performance.now()-t0>=limit)break;
          if(sent>=cap){this.stats.capped++;break;}
          continue;
        }
        const band=f.band,whole=!band&&isBitmap(f.bitmap)&&f.pics.length===1&&pic.width*pic.height<=UPLOAD_FIRST_TEXELS;
        if(band||whole){
          const s=performance.now(),n=band?band.height:pic.height;
          this._put(pic,band||f.bitmap,pic.rows);
          sent+=pic.width*n*4;
          const putMs=performance.now()-s,ms=putMs+(band?f.bandMs:0);
          const waited=paced==='held'&&this._held(pic.width*n*4,putMs);
          if(band){closeBitmap(band);f.band=null;}
          pic.rows+=n;this.stats.bands++;
          if(band&&ms>0){const r=pic.width*n/ms;this.rate=this.rate>0?(this.rate+r)/2:r;}
          if(pic.rows>=pic.height){pic.ready=true;f.at++;}
          if(f.at>=f.pics.length){
            this._unqueue(f);this._up(f);
            if(waited)break;
            if(performance.now()-t0>=limit)break;
            if(sent>=cap){this.stats.capped++;break;}
            continue;
          }
        }
        this._cut(f,limit);
      }catch(error){this._failed(f,'upload');this.stage._fault(error);continue;}
      break;
    }
    
    const c=this.cur;
    if(c&&c.state==='uploading'&&!this.ahead){
      const n=this._next();
      if(n&&n.state==='waiting'&&!c.owner&&!n.owner){this.ahead=n;this._open(n);}
    }
    
    try{this.frameCopies.turn(t0,limit,paced!=='fence');}catch(error){this.stage._fault(error);}
    
    if(paced==='fence'&&sent>0)this._fence(sent);
    const took=performance.now()-t0;
    if(took>this.stats.longestMs)this.stats.longestMs=took;
    if(sent>this.stats.turnBytesTop)this.stats.turnBytesTop=sent;
    if(sent>0)this.sentAt=performance.now();
    this._kick();
  }
  
  


  _paced(){
    const st=this.stage,gl=st.gl;
    if(!this.paceOn||!gl||st.lost||st.fallen)return false;
    if(st.gl2)return typeof gl.fenceSync==='function'?'fence':false;
    return 'held';
  }
  

  _held(bytes,ms){
    if(!(bytes>0)||!(ms>0))return false;
    const r=bytes/ms,fast=this.putFast;
    this.putFast=fast>0?Math.max(r,fast*UPLOAD_HOLD_DECAY):r;
    if(!(fast>0)||ms<UPLOAD_HOLD_MIN_MS||ms<=UPLOAD_HOLD_OVER*bytes/fast)return false;
    const wait=ms-bytes/fast,S=this.stats;
    const hold=Math.min(wait*UPLOAD_HOLD_TIMES,UPLOAD_HOLD_MAX_MS);
    this.holdUntil=performance.now()+hold;
    S.waitHolds++;S.waitHoldMs+=hold;if(wait>S.waitHoldTop)S.waitHoldTop=Math.round(wait);
    return true;
  }
  

  _flying(){
    const F=this.flight,gl=this.stage.gl,now=performance.now();
    while(F.length){
      const x=F[0],ms=now-x.at;
      let done=false;
      try{done=gl.getSyncParameter(x.sync,gl.SYNC_STATUS)===gl.SIGNALED;}catch(_){done=true;}
      if(!done&&ms<UPLOAD_FLIGHT_MAX_MS)break;
      
      if(done){if(ms>this.stats.flightMsTop)this.stats.flightMsTop=Math.round(ms);this.unclear=false;}
      else{this.stats.flightLate++;this.unclear=true;}
      try{gl.deleteSync(x.sync);}catch(_){}
      F.shift();
    }
    return F.length;
  }
  

  _fence(bytes){
    const st=this.stage,gl=st.gl;
    if(!gl||st.lost||st.fallen)return;
    let sync=null;
    try{sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();}catch(_){sync=null;}
    if(!sync)return;
    this.flight.push({sync,bytes,at:performance.now()});
    if(bytes>0)this.stats.fences++;else this.stats.probes++;
    if(this.flight.length>this.stats.flightTop)this.stats.flightTop=this.flight.length;
    let ahead=0;for(const x of this.flight)ahead+=x.bytes;
    if(ahead>this.stats.flightBytesTop)this.stats.flightBytesTop=ahead;
  }
  
  _flightDrop(){
    const gl=this.stage.gl;
    for(const x of this.flight)try{gl&&gl.deleteSync(x.sync);}catch(_){}
    this.flight.length=0;this.unclear=false;
    
    this.holdUntil=0;this.readHeld=false;
  }
  


  _capped(f,pic,room){
    if(!(room>0))return true;
    if(pic.blocks)return (this.stage.gl2?pageRowBytes(pic.width):f.blocks[f.at].byteLength)>room;
    if(f.band)return f.band.width*f.band.height*4>room;
    return isBitmap(f.bitmap)&&f.pics.length===1&&pic.rows===0&&pic.width*pic.height<=UPLOAD_FIRST_TEXELS&&pic.width*pic.height*4>room;
  }
  

  _up(f){
    this._shed(f);
    const again=f.uploads>0;
    f.uploads++;f.state='ready';f.again=false;f.seenMs=f.drawnMs=performance.now();this.stats.uploads++;
    if(again)this.stats.restored++;
    if(f.kind==='astc'){this.set='astc';this.stats.pagesUp+=f.pics.length;}else if(!this.set&&!f.owner)this.set='webp';
    if(again||f.missed){f.missed=false;this._rebuild();}
    this.stage.invalidate();
    const o=f.owner;
    if(o){this.stats.standIns++;this._rebuild();for(const h of [...o.handles])this._tell(h);return;}
    if(f.stand)this._standOff(f);
    for(const h of [...f.handles])this._tell(h);
  }
  _tell(h){
    if(!h._ready||!h.ready)return;
    try{h._ready(h);}catch(error){this.stage._fault(error);}
  }
  _rebuild(){for(const s of this.stage.surfaces)for(const l of s.layers)l.changed=true;this.stage.invalidate();}
  _kick(){
    const busy=this.queue.length>0||this.frameCopies.busy();
    if(busy&&!this.task){this.frameSeen=this.stage.frame;this.task=this.stage.add((now,gap)=>this._frame(gap));}
    else if(!busy&&this.task){const stop=this.task;this.task=null;stop();}
    


    if(busy&&!this.timer)this.timer=setTimeout(()=>{
      this.timer=0;
      if(this._backing()){this.stats.turnsRestore++;this._pump(UPLOAD_AWAY_MS,this.quietBytes);return;}
      const now=performance.now();
      if(now-this.pumped<UPLOAD_TIMER_MS){this._kick();return;}
      


      const st=this.stage,running=st.frame!==this.frameSeen||(!st.away&&st._writerOn(now)&&st._runnable());
      this.frameSeen=st.frame;
      if(running){this.stats.turnsPlay++;this._pump(this.frameMs,this.frameBytes);}
      else{this.stats.turnsAway++;this._pump(UPLOAD_AWAY_MS,this.quietBytes);}
    },this._backing()?UPLOAD_BACK_MS:UPLOAD_TIMER_MS);
  }
  

  _backing(){
    const st=this.stage;
    if(st.away!==true||st.lost||st.fallen)return false;
    for(const f of this.queue)if(f.again)return true;
    return false;
  }
  






  restoring(){
    let n=0;
    for(const f of this.files.values())if(f.back&&!f.dead&&f.handles.size&&f.state!=='ready'&&f.state!=='failed'&&f.stand?.state!=='ready')n++;
    return n;
  }
  




  _lost(){
    this.gen++;
    
    this.room=0;this.ghosts.clear();this.modGhosts=new WeakMap();
    this.frameCopies.lost();
    this._flightDrop();
    this.standGone.length=0;this.standBlocked=null;
    for(const f of this.files.values())if(f.standAt){clearTimeout(f.standAt);f.standAt=0;}
    this.queue.length=0;this.cur=null;this.ahead=null;
    
    let named=null;try{named=this._named().files;}catch(_){named=null;}
    

    if(named)for(const file of named){
      const f=file.owner||file;
      if(f.handles.size&&(file.state==='ready'||f.stand&&f.stand.state==='ready'))f.back=true;
    }
    for(const f of [...this.files.values()]){
      if(!f.handles.size){this._drop(f);continue;}
      this._shed(f);
      this._unlevel(f);
      f.at=0;
      for(const p of f.pics){p.ready=false;p.rows=0;p.stored=false;if(p.live){p.live=false;this.bytes-=p.bytes;}}
      if(f.state!=='new'&&f.state!=='failed')f.state='lost';
    }
    const fallen=this.stage.fallen;
    for(const [img,e] of [...this.map]){
      if(e.live){e.live=false;this.bytes-=e.w*e.h*4;}
      if(fallen){this.map.delete(img);this._destroy(e.src);}
    }
    this._partsGone();
    this.targetBytes=0;this.deckBytes=0;this.others.clear();this.otherBytes=0;
    if(fallen)this._threadEnd();
    this._kick();
  }
  
  _restored(){
    this._probe();
    for(const f of this.files.values())if(f.state==='lost'&&f.handles.size)this._load(f,'restore');
  }
  
  _standSoon(f){
    if(f.stand||f.standAt||f.owner||f.dead)return;
    f.standAt=setTimeout(()=>{f.standAt=0;this._standLook(f);},this.standWaitMs);
  }
  _standBytes(){let n=0;for(const f of this.files.values())if(f.owner)for(const p of f.pics)if(p.live)n+=p.bytes;return n;}
  

  _standDefer(s){
    if(this.standBlocked||s.pics.length||this.threadOff)return false;
    const z=s.size;
    if(!z||!(z[0]>0&&z[1]>0)||this._standBytes()+z[0]*z[1]*4<=this.standMax)return false;
    

    for(const f of this.files.values()){
      if(f!==s&&f.owner&&f.state!=='ready')return false;
      if(f!==s.owner&&!f.stand&&f.kind!=='webp'&&f.state==='loading'&&f.handles.size)return false;
    }
    const data=s.data,n=ArrayBuffer.isView(data)?data.buffer.byteLength:data?.byteLength??data?.size;
    if(!(n>0&&n<=STAND_DEFER_BYTES))return false;
    this._unqueue(s);s.state='blocked';s.deferred=true;this.standBlocked=s;return true;
  }
  

  _standRetry(){
    const s=this.standBlocked;
    if(!s||this._standBytes()+s.size[0]*s.size[1]*4>this.standMax)return;
    this.standBlocked=null;s.state='waiting';this.queue.push(s);this._kick();
  }
  
  _standRoom(more){
    this._balance();
    return this._standBytes()+more<=this.standMax&&this.bytes+this.targetBytes+this.otherBytes+more<=this.budget;
  }
  _standLook(f){
    const st=this.stage;
    if(f.dead||!f.handles.size||f.kind==='webp'||f.state==='ready'||f.state==='failed'||f.stand||st.lost||st.fallen)return;
    
    if(!this._thread())return;
    const z=f.size,est=z&&z[0]>0&&z[1]>0?z[0]*z[1]*4:0;
    if(!this._standRoom(est)){this.stats.standSkips++;return;}
    this.stats.standLooks++;
    const gen=this.gen;
    this._standFind(f).then(data=>{
      if(!data||f.dead||gen!==this.gen||f.kind==='webp'||f.state==='ready'||f.state==='failed'||f.stand||!f.handles.size)return;
      const s=new PicFile(this,f.key+'#stand',f.url);
      s.owner=f;s.kind='webp';s.rects=f.rects;s.size=f.size;s.first=f.first;s.askedMs=f.askedMs;
      s.data=data;s.state='waiting';
      this.files.set(s.key,s);f.stand=s;
      this.queue.push(s);this._kick();
    }).catch(error=>this.stage._fault(error));
  }
  
  _standFind(f){
    const ok=d=>d&&((typeof Blob!=='undefined'&&d instanceof Blob)||d instanceof ArrayBuffer||ArrayBuffer.isView(d))?d:null;
    if(f.have)return Promise.resolve().then(()=>f.have(f.url)).then(ok,()=>null);
    if(typeof fetch!=='function')return Promise.resolve(null);
    return cacheOnly(f.pages&&f.pages.manifest||f.url).then(yes=>{
      if(!yes)return null;
      let t0=0;
      try{t0=globalThis.performance.now();}catch(_){}
      return fetch(f.url,{cache:'only-if-cached',mode:'same-origin',credentials:'same-origin'})
        
        .then(r=>!r.ok?null:r.blob().catch(()=>null).then(b=>new Promise(go=>setTimeout(go,0)).then(()=>cameOver(r.url,t0)?null:b)),()=>null);
    });
  }
  
  _standOff(f){
    const s=f.stand;
    f.stand=null;
    if(f.standAt){clearTimeout(f.standAt);f.standAt=0;}
    if(!s)return;
    this.frameCopies.renew(f);
    
    if(s.state==='ready'){this.standGone.push(s);this._rebuild();}else this._drop(s);
  }
  _standDrop(f){
    if(f.standAt){clearTimeout(f.standAt);f.standAt=0;}
    const s=f.stand;
    if(!s)return;
    f.stand=null;s.owner=null;
    this._drop(s);
  }
  
  _standKeep(f,reason){
    const s=f.stand;
    if(!s||s.state!=='ready')return false;
    f.stand=null;s.owner=null;
    if(f.standAt){clearTimeout(f.standAt);f.standAt=0;}
    for(const p of f.pics){if(p.live){p.live=false;this.bytes-=p.bytes;}if(p.src){this._destroy(p.src);p.src=null;}}
    this._shed(f);this._unqueue(f);
    this.files.delete(s.key);s.dead=true;
    for(const p of s.pics)p.file=f;
    f.why=reason;f.kind='webp';f.plan=null;
    f.pics=s.pics;f.map=s.map;f.cuts=s.cuts;f.w=s.w;f.h=s.h;s.pics=[];s.map=null;
    
    this._unlevel(f);
    f.copies=s.copies;f.copyBytes=s.copyBytes;s.copies=null;s.copyBytes=0;
    f.uploads++;f.state='ready';f.seenMs=f.drawnMs=performance.now();this.stats.uploads++;
    if(!this.set)this.set='webp';
    this._standRetry();
    this._rebuild();
    for(const h of [...f.handles])this._tell(h);
    return true;
  }
  

  gaveBack(f){
    if(f.handles.size||f.dead)return;
    this._standDrop(f);
    f.seenMs=performance.now();f.keptIdle=false;
    this._sweepSoon();
  }
  

  _sweepSoon(){
    const over=this.bytes+this.targetBytes+this.otherBytes>this.budget;
    let first=Infinity;
    
    for(const f of this.files.values()){
      if(f.handles.size||f.owner)continue;
      const idle=this.idleMs*f.idleX,due=over?Math.min(f.drawnMs+this.graceMs,f.seenMs+idle):f.seenMs+idle;
      if(due<first&&(over||!this._kept(f)))first=due;
    }
    clearTimeout(this.sweeper);this.sweeper=0;
    if(first<Infinity)this.sweeper=setTimeout(()=>{this.sweeper=0;this._trim();},Math.max(0,first-performance.now())+20);
  }
  sweepFiles(){this._trim();}
  sweep(){this._trim();}
  


  _named(){
    const by=new Map(),files=new Set();
    for(const s of this.stage.surfaces)for(const l of s.layers)for(let i=0;i<l.n;i++){
      const img=l.srcs[i];
      if(!img)continue;
      by.set(img,s);
      if(img instanceof Pic)files.add(img.file);
      else if(img instanceof PicPart){if(!img._h._gone)files.add(img._h._f);}
      else if(img instanceof SheetHandle){if(!img._gone)files.add(img._f);}
    }
    return {by,files};
  }
  


  _kept(f){for(const s of this.stage.surfaces)if(!s.disposed&&s.keeps&&s.keeps.has(f.url))return true;return false;}
  




  _trim(more,skip){
    const st=this.stage,now=performance.now(),renders=st.renders;
    this.trimmedAt=renders;
    
    const balanced=this._balance(more,skip);
    let over=this.bytes+this.targetBytes+this.otherBytes+(more>0?more:0)-this.budget,named=null;
    if(balanced)named=balanced;
    if(this.parts.size)over-=this._partsTrim(over>0);
    


    const spare=balanced&&now<RECOVER_UNTIL?Math.max(0,this.budget-Math.max(this.warnBudget,this.floor+this.room)):0;
    const can=[];
    for(const [img,e] of this.map){
      
      const x=e.idleX||1,idle=e.users?e.users.size===0&&renders-e.lastRender>PART_IDLE_RENDERS:renders-e.lastRender>RESIDENT_IDLE_RENDERS*x&&now-e.lastMs>RESIDENT_IDLE_MS*x;
      if(idle||over>0&&now-e.lastMs>=this.graceMs)can.push({at:e.lastMs,idle,img,e,f:null,proven:e.cameBack===true});
    }
    for(const f of this.files.values()){
      if(f.handles.size||f.owner||f===skip)continue;
      const spareFile=spare>0&&over+spare>0&&f.state==='ready'&&!f.cameBack;
      const done=st.active?.matchCache&&st.surfaces.length===1&&!st.away&&!st.lost&&!st.fallen&&
        f.kind==='astc'&&f.state==='ready'&&!f.back&&!f.cameBack&&now-f.drawnMs>=this.graceMs;
      const past=now-f.seenMs>=(done?Math.min(this.idleMs,2600):this.idleMs)*f.idleX,kept=past||over>0||spareFile?this._kept(f):false,idle=past&&!kept;
      if(past&&kept&&!f.keptIdle){f.keptIdle=true;this.stats.keeps++;}
      const extra=spareFile&&!kept;
      if(idle||(over>0||extra)&&now-f.drawnMs>=this.graceMs)can.push({at:f.seenMs,idle,img:null,e:null,f,kept,proven:f.cameBack,extra});
    }
    if(can.length){
      
      can.sort((a,b)=>(a.kept?2:a.proven?1:0)-(b.kept?2:b.proven?1:0)||a.at-b.at);
      for(const c of can){
        if(!c.idle&&over<=0&&(!c.extra||over+spare<=0))continue;
        if(!named)named=this._named();
        if(c.f){
          const f=c.f;
          if(named.files.has(f)){f.seenMs=f.drawnMs=now;continue;}
          let b=f.copyBytes;for(const p of f.pics)if(p.live)b+=p.bytes;
          if(c.kept)this.stats.yields++;
          if(this.balancing)this._ghost(f,b,c.idle);
          this._drop(f,false);over-=b;
        }else{
          if(c.e.users?c.e.users.size>0:named.by.has(c.img)){c.e.lastRender=renders;c.e.lastMs=now;continue;}
          if(c.e.live)over-=c.e.w*c.e.h*4;
          
          if(!c.e.users&&this.balancing)try{this.modGhosts.set(c.img,{at:now,bytes:c.e.w*c.e.h*4,idle:c.idle,x:c.e.idleX||1});}catch(_){}
          this._free(c.img,c.e);
        }
        if(!c.idle)this.stats.evicted++;
      }
    }
    
    if(over>this.stats.overBytes)this.stats.overBytes=over;
    this._sweepSoon();
    return over;
  }
  

  rendered(){
    if(this.standGone.length)for(const s of this.standGone.splice(0))if(!s.dead)this._drop(s);
    const all=this.bytes+this._targets()+this.otherBytes;
    if(all>this.peak)this.peak=all;
    const since=this.stage.renders-this.trimmedAt;
    if(since>=TRIM_EVERY_RENDERS||all>this.budget&&since>=TRIM_TIGHT_RENDERS||
        this.stage.active?.matchCache&&since>=5&&performance.now()-(this.matchSweep||0)>1600){
      this.matchSweep=performance.now();this._trim();
    }
  }
  _targets(){
    const st=this.stage;
    let t=0,deck=0;
    if(!st.lost&&st.renderer){
      if(st.canvas)t+=st.canvas.width*st.canvas.height*4;
      







      const D=st.deck;
      
      if(D){deck=D.bytes+st.outBytes+(D.patch?D.patch.stripBytes():0);t+=deck;}
      const low=st.lowRT;
      if(low)t+=low.source.pixelWidth*low.source.pixelHeight*4;
      
      const bottom=st.bottom?st.bottom.rt:null;
      if(bottom)t+=bottom.source.pixelWidth*bottom.source.pixelHeight*4;
      

      const kept=st.keep?.rt,under=st.keep?.rtB;
      if(kept)t+=kept.source.pixelWidth*kept.source.pixelHeight*4;
      if(under)t+=under.source.pixelWidth*under.source.pixelHeight*4;
      
      const ko=st.cel?.rt;
      if(ko)t+=ko.source.pixelWidth*ko.source.pixelHeight*4;
      for(const s of st.surfaces)for(const l of s.layers){const rt=l.rt;if(rt)t+=rt.source.pixelWidth*rt.source.pixelHeight*4;}
    }
    this.targetBytes=t;this.deckBytes=deck;
    return t;
  }
  



  surfaceOff(surface){
    if(this.by===surface)this.by=null;
    this.frameCopies.surfaceOff(surface);
    let named=null;
    for(const [img,e] of [...this.map]){
      if(e.by!==surface)continue;
      if(!named)named=this._named();
      const other=named.by.get(img);
      if(other){e.by=other;continue;}
      this._free(img,e);
    }
    this._targets();
    this._sweepSoon();
  }
  

  _drop(f,named){
    if(f===this.standBlocked)this.standBlocked=null;
    f.dead=true;f.state='new';this.files.delete(f.key);
    if(f.owner){if(f.owner.stand===f)f.owner.stand=null;f.owner=null;}
    this._standDrop(f);
    this._shed(f);
    this._unqueue(f);
    this._unlevel(f);
    let had=false;
    for(const p of f.pics){
      p.ready=false;p.stored=false;
      if(p.live){p.live=false;this.bytes-=p.bytes;}
      if(!p.src)continue;
      had=true;
      this._destroy(p.src);
      p.src=null;
    }
    








    if(had&&!this.stage.lost){
      if(this.standBlocked)this._standRetry();
      if(named===undefined?this._named().files.has(f):named===true){this.stats.rebuilds++;this._rebuild();}
      else this.stats.quietDrops++;
    }
    this._kick();
  }
  
  _pic(pic){
    const f=pic.file;
    if(f.dead)return null;
    f.seenMs=f.drawnMs=this.now;
    if(f.state==='ready'&&pic.ready)return pic.src;
    
    f.missed=true;f.askedMs=this.now;
    this.want(f);
    return null;
  }
  
  prefetch(list,options){
    if(!(options&&options.alongside===true))this.prefetchStop('again');
    const st=this.stage;
    if(st.fallen||!st.renderer)return aheadNone(list,'off');
    if(st.surfaces.length)return aheadNone(list,'match');
    const job=readAhead(list,{astc:this.astc,
      
      here:key=>{const f=this.files.get(key);return !!f&&f.state!=='new'&&f.state!=='failed'&&f.state!=='lost';},
      fault:error=>st._fault(error),begin:j=>{this.pre=j;this.pres.add(j);},
      end:j=>{this.pres.delete(j);if(this.pre===j){this.pre=null;for(const o of this.pres)this.pre=o;}}});
    return {stop(){job.stop('stopped');},done:job.done};
  }
  prefetchStop(why){this.pre=null;for(const job of [...this.pres]){this.pres.delete(job);job.stop(why);}}
  
  report(){
    let files=0,pics=0,fileBytes=0,held=0,heldBytes=0,ready=0,pageBytesHeld=0,copies=0;
    for(const f of this.files.values()){
      const h=f.handles.size>0;
      files++;if(h)held++;if(f.state==='ready')ready++;
      for(const p of f.pics)if(p.live){const b=p.bytes;pics++;fileBytes+=b;if(h)heldBytes+=b;if(p.blocks)pageBytesHeld+=b;}
      if(f.copies)for(const L of f.copies.values())for(const c of L)if(c&&c.rt)copies++;
    }
    
    return {bytes:this.bytes,targets:this.targetBytes,deck:this.deckBytes,other:this.otherBytes,others:Object.fromEntries(this.others),
      total:this.bytes+this.targetBytes+this.otherBytes,peak:this.peak,budget:this.budget,
      files,held,ready,pics,fileBytes,heldBytes,pageBytes:pageBytesHeld,copies,copyBytes:this.copyBytes,
      queued:this.queue.length,texSet:this.set,astc:this.astc,
      thread:this.threadOff?'off':this.thread?'on':'',frameCopies:this.frameCopies.report(),parts:this._partsReport(),standBytes:this._standBytes(),cacheOnly:CACHE_ONLY===true?'yes':CACHE_ONLY===false?'no':'',
      linkKBps:Math.round(linkRate()*1000/1024),balance:this.balanceReport(),...this.stats};
  }
  

  balanceReport(){return {on:this.balancing,base:this.base,ceiling:this.ceiling,floor:Math.round(this.floor),room:Math.round(this.room),budget:Math.round(this._budget),warned:warnedNow(),small:this.small===true};}
  
  
  begin(surface){this.by=surface;this.now=performance.now();}
  



  get(img,frame){
    const R=this.rect;
    this.lastFile=null;this.lastPic=null;
    if(img instanceof Pic){
      const src=this._pic(img);
      if(src){R.x=0;R.y=0;R.w=img.width;R.h=img.height;}
      return src;
    }
    if(img instanceof PicPart){
      const h=img._h,k=5*img._i,s=h._f.stand;
      
      const f=h._f.state!=='ready'&&s&&s.state==='ready'?s:h._f,m=f.map;
      if(h._gone||f.dead)return null;
      
      if(!m){f.missed=true;f.askedMs=this.now;this.want(f);return null;}
      if(k>=m.length||m[k]<0)return null;
      const pic=f.pics[m[k]],src=this._pic(pic);
      if(src){R.x=m[k+1];R.y=m[k+2];R.w=m[k+3];R.h=m[k+4];this.lastFile=f;this.lastPart=img._i;this.lastPic=pic;}
      return src;
    }
    if(img instanceof SheetHandle){
      const f=img._f;
      if(img._gone||f.pics.length!==1)return null;
      const pic=f.pics[0],src=this._pic(pic);
      if(src){R.x=0;R.y=0;R.w=pic.width;R.h=pic.height;this.lastFile=f;this.lastPart=-1;this.lastPic=pic;}
      return src;
    }
    const P=this.stage.P;
    let e=this.map.get(img);
    const size=sourceSize(img);
    if(!size){
      if(e){R.x=0;R.y=0;R.w=e.w;R.h=e.h;}
      return e?.src||null;
    }
    const [w,h]=size;
    R.x=0;R.y=0;R.w=w;R.h=h;
    const isCanvas=(typeof HTMLCanvasElement!=='undefined'&&img instanceof HTMLCanvasElement)||(typeof OffscreenCanvas!=='undefined'&&img instanceof OffscreenCanvas);
    if(!e){
      this._room(w*h*4,null);
      const options={resource:img,alphaMode:'premultiply-alpha-on-upload',autoGenerateMipmaps:false,
        addressMode:'clamp-to-edge',scaleMode:'linear',antialias:false};
      const src=isCanvas?new P.CanvasSource({...options,autoDensity:false,resolution:1}):new P.ImageSource(options);
      e={src,w,h,version:isCanvas?OFFSCREEN_VERSION.get(img):0,uploadedFrame:frame,lastRender:this.stage.renders,lastMs:this.now,live:true,by:this.by,idleX:1,cameBack:false};
      
      const g=this.balancing?this.modGhosts.get(img):null;
      if(g){this.modGhosts.delete(img);e.idleX=this._regret(g,this.now);e.cameBack=true;}
      this.map.set(img,e);
      this._count(w*h*4);
      this._handed(w,h);
      return src;
    }
    e.lastRender=this.stage.renders;e.lastMs=this.now;e.by=this.by;
    
    let again=false;
    if(!e.live){this._room(e.w*e.h*4,null);e.live=true;this._count(e.w*e.h*4);again=true;}
    if(isCanvas){
      if(e.w!==w||e.h!==h){this._room((w*h-e.w*e.h)*4,null);this._count((w*h-e.w*e.h)*4);e.w=w;e.h=h;e.src.resize(w,h,1);e.src.update();again=true;}
      const v=OFFSCREEN_VERSION.get(img);
      if(v===undefined){if(e.uploadedFrame!==frame){e.uploadedFrame=frame;e.src.update();again=true;}}
      else if(v!==e.version){e.version=v;e.src.update();again=true;}
    }
    if(again)this._handed(w,h);
    return e.src;
  }
  





























  part(img,o,k,l,bleeds,grow){
    const st=this.stage,size=sourceSize(img);
    if(!size||st.lost||st.fallen||!st.renderer)return null;
    const W=size[0],H=size[1];
    if(W>PART_SIDE_MAX||H>PART_SIDE_MAX)return null;
    const a=o[k+2],b=o[k+3],c=o[k+4],d=o[k+5],dw=o[k+10],dh=o[k+11],sx=o[k+12],sy=o[k+13],sw=o[k+14],sh=o[k+15];
    const Ux=a*dw,Uy=b*dw,Vx=c*dh,Vy=d*dh,area=Math.abs(Ux*Vy-Uy*Vx);
    if(!(area>0))return PART_SKIP;
    


    if((o[k+19]&1)===0)return null;
    
    let lk=0,larger=false,full=false;
    if(heldInMemory(img)){
      lk=levelOf(W,H,a,b,c,d,sx,sy,sw,sh,o[k+8],o[k+9],dw,dh);
      const was=(o[k+19]>>3)-1;
      if(was>=0&&was<lk){lk=was;larger=true;}
      if(lk>0&&(o[k+19]&7)!==1){lk=0;full=true;}
    }
    const wk=levelSide(W,lk),hk=levelSide(H,lk);
    let ci=0;
    if(bleeds){
      
      const m=grow*Math.max(sw*wk/W*Math.hypot(Vx,Vy),sh*hk/H*Math.hypot(Ux,Uy))/area+1;
      while(ci<PART_MARGINS.length&&PART_MARGINS[ci]<m)ci++;
      if(ci===PART_MARGINS.length)return null;
    }
    let ps=this.parts.get(img);
    if(!ps)ps={W,H,rects:new Map(),px:0};
    else if(ps.W!==W||ps.H!==H)return null;
    const X0=Math.floor(sx),Y0=Math.floor(sy),X1=Math.ceil(sx+sw),Y1=Math.ceil(sy+sh);
    const key=X0+Y0*8192+X1*67108864+Y1*549755813888;
    const R=ps.rects.get(key)||[],L=R[lk]||(R[lk]=[]);
    let p=null;
    for(let j=ci;j<PART_MARGINS.length&&!p;j++)if(L[j])p=L[j];
    if(!p){
      p=this._partMake(img,ps,X0,Y0,X1,Y1,lk,ci,wk,hk);
      if(!p)return null;
      L[ci]=p;p.at=L;
      
      this.parts.set(img,ps);ps.rects.set(key,R);
    }
    p.lastRender=st.renders;
    if(p.users.get(l)!==l.partsBuild){p.users.set(l,l.partsBuild);l.parts.push(p);}
    if(larger)st.stats.larger++;
    if(lk>0)st.stats.small++;else if(full)st.stats.smallFull++;
    const T=this.rect;T.x=-p.x0;T.y=-p.y0;T.w=wk;T.h=hk;
    this.lastFile=null;this.lastPic=null;
    return p;
  }
  _partMake(img,ps,X0,Y0,X1,Y1,k,ci,wk,hk){
    const st=this.stage,P=st.P,W=ps.W,H=ps.H,M=PART_MARGINS[ci];
    
    const x0=Math.max(0,Math.floor(X0*wk/W)-M),y0=Math.max(0,Math.floor(Y0*hk/H)-M);
    const x1=Math.min(wk,Math.ceil(X1*wk/W)+M),y1=Math.min(hk,Math.ceil(Y1*hk/H)+M),w=x1-x0,h=y1-y0;
    if(!(w>0&&h>0))return null;
    if(ps.px+w*h>PART_SHARE*W*H){
      

      BY_PARTS.delete(img);PARTS_LEFT.add(img);this.partsLeft++;
      const e=this.map.get(img);if(e)e.users=null;
      return null;
    }
    


    const fx=W/wk,fy=H/hk;
    const a0=Math.max(0,Math.floor(x0*fx)-1),b0=Math.max(0,Math.floor(y0*fy)-1),a1=Math.min(W,Math.ceil(x1*fx)+1),b1=Math.min(H,Math.ceil(y1*fy)+1);
    this._room(w*h*4+(k===0?0:(a1-a0)*(b1-b0)*4),null);
    const options={alphaMode:'premultiply-alpha-on-upload',autoGenerateMipmaps:false,addressMode:'clamp-to-edge',scaleMode:'linear',antialias:false,autoDensity:false,resolution:1};
    let src=null,rt=null,canvas=null;
    try{
      if(k===0){
        

        canvas=partCut(img,x0,y0,w,h);
        src=new P.CanvasSource({...options,resource:canvas});
      }else{
        




        const cut=partCut(img,a0,b0,a1-a0,b1-b0),full=new P.CanvasSource({...options,resource:cut});
        rt=P.RenderTexture.create({width:w,height:h,resolution:1,antialias:false});
        const ok=st.copyLevel(rt,full,a1-a0,b1-b0,w,h,{x:x0*fx-a0,y:y0*fy-b0,w:w*fx,h:h*fy},true);
        this._destroy(full);cut.width=cut.height=0;
        if(!ok){st.unbind(rt.source);try{rt.destroy(true);}catch(_){}return null;}
        src=rt.source;st.stats.levels++;
      }
    }catch(_){
      
      if(rt){st.unbind(rt.source);try{rt.destroy(true);}catch(_2){}}
      return null;
    }
    const p={src,rt,canvas,x0,y0,w,h,qx:wk/W,qy:hk/H,users:new Map(),lastRender:st.renders,ps,at:null,ci};
    ps.px+=w*h;this.partBytes+=w*h*4;this._count(w*h*4);this.partsMade++;
    return p;
  }
  

  wholeBy(img,l){
    const e=this.map.get(img);if(!e)return;
    const u=e.users||(e.users=new Map());
    if(u.get(l)!==l.partsBuild){u.set(l,l.partsBuild);l.parts.push(e);}
  }
  







  partsBegin(l){
    const was=l.partsWas;
    if(was.length){for(let i=0;i<was.length;i++)l.parts.push(was[i]);was.length=0;}
    l.partsWas=l.parts;l.parts=was;l.partsBuild++;
  }
  partsEnd(l){
    const A=l.partsWas,n=l.partsBuild;
    for(let i=0;i<A.length;i++){const u=A[i].users;if(u&&u.get(l)!==n)u.delete(l);}
    A.length=0;
  }
  
  partsOff(l){
    for(let j=0;j<2;j++){
      const A=j?l.partsWas:l.parts;
      for(let i=0;i<A.length;i++){const u=A[i].users;if(u)u.delete(l);}
      A.length=0;
    }
  }
  

  byParts(img){
    const e=this.map.get(img);
    if(e&&!e.users){e.users=new Map();if(!this.stage.lost)this._rebuild();}
  }
  _partFree(p){
    if(!p.src)return 0;
    const n=p.w*p.h*4;
    this.stage.unbind(p.src);
    try{if(p.rt)p.rt.destroy(true);else p.src.destroy();}catch(_){}
    if(p.canvas){p.canvas.width=p.canvas.height=0;p.canvas=null;}
    p.src=null;p.rt=null;p.users.clear();
    if(p.at&&p.at[p.ci]===p)p.at[p.ci]=undefined;
    p.ps.px-=p.w*p.h;this.partBytes-=n;this.bytes-=n;this.partsFreed++;
    return n;
  }
  



  _partsTrim(tight){
    const renders=this.stage.renders,idle=tight?PART_TIGHT_RENDERS:PART_IDLE_RENDERS;
    let n=0;
    for(const [img,ps] of this.parts){
      for(const R of ps.rects.values())for(const L of R)if(L)for(const p of L)if(p&&p.src&&p.users.size===0&&renders-p.lastRender>idle)n+=this._partFree(p);
      if(ps.px<=0)this.parts.delete(img);
    }
    return n;
  }
  
  _partsDrop(img){
    const ps=this.parts.get(img);if(!ps)return;
    for(const R of ps.rects.values())for(const L of R)if(L)for(const p of L)if(p)this._partFree(p);
    this.parts.delete(img);
  }
  _partsGone(){for(const img of [...this.parts.keys()])this._partsDrop(img);}
  _partsReport(){
    let n=0;
    for(const ps of this.parts.values())for(const R of ps.rects.values())for(const L of R)if(L)for(const p of L)if(p&&p.src)n++;
    return {pictures:this.parts.size,parts:n,bytes:this.partBytes,made:this.partsMade,freed:this.partsFreed,left:this.partsLeft};
  }
  









  level(k){
    const f=this.lastFile,pic=this.lastPic,st=this.stage;
    if(!f||!pic||!pic.src||f.dead||st.lost||st.fallen||!st.renderer||!(k>0))return null;
    const all=f.copies||(f.copies=new Map());
    let L=all.get(this.lastPart);
    if(!L){L=[];all.set(this.lastPart,L);}
    const had=L[k];
    if(had&&had.source)return had;
    const R=this.rect,w=levelSide(R.w,k),h=levelSide(R.h,k);
    this._room(w*h*4,f);
    if(f.dead||!pic.src)return null;
    const rt=st.P.RenderTexture.create({width:w,height:h,resolution:1,antialias:false});
    if(!st.copyLevel(rt,pic.src,pic.width,pic.height,w,h,R)){st.unbind(rt.source);try{rt.destroy(true);}catch(_){}return null;}
    const c=L[k]={rt,source:rt.source,x:0,y:0,w,h},n=w*h*4;
    f.copyBytes+=n;this.copyBytes+=n;this._count(n);st.stats.levels++;
    if(this.bytes+this.targetBytes+this.otherBytes>this.budget)this._sweepSoon();
    return c;
  }
  
  _unlevel(f){
    const all=f.copies,b=f.copyBytes;
    f.copies=null;f.copyBytes=0;
    if(!all)return 0;
    for(const L of all.values())for(const c of L){
      if(!c||!c.rt)continue;
      this.stage.unbind(c.source);
      try{c.rt.destroy(true);}catch(_){}
      c.rt=null;c.source=null;
    }
    this.copyBytes-=b;this.bytes-=b;
    return b;
  }
  
  _handed(w,h){const S=this.stats;S.handed++;S.handedBytes+=w*h*4;}
  

  release(img){
    const e=this.map.get(img),parted=this.parts.has(img);if(!e&&!parted)return;
    if(e)this._free(img,e);
    if(parted)this._partsDrop(img);
    if(!this.stage.lost&&this._named().by.has(img))this._rebuild();
  }
  


  _free(img,e){
    this.map.delete(img);if(e.live)this.bytes-=e.w*e.h*4;
    if(this.stage.levels)this.stage.levels.drop(img);
    this._destroy(e.src);
  }
  

  _destroy(src){this.stage.unbind(src);try{src.destroy();}catch(_){}}
  clear(){
    for(const [img,e] of [...this.map])this._free(img,e);
    this._partsGone();
    for(const f of [...this.files.values()])this._drop(f);
    if(!this.stage.lost)this._rebuild();
  }
}

























class Levels{
  constructor(stage){
    this.stage=stage;this.map=new Map();this.bytes=0;this.peak=0;this.seen=new WeakMap();
    

    stage.onLost.add(()=>this.clear());
    stage.onFallback.add(()=>this.clear());
  }
  
  get(img,src,W,H,k,frame){
    let L=this.map.get(img);
    if(!L){L=[];this.map.set(img,L);}
    const w=levelSide(W,k),h=levelSide(H,k);
    let ver=0;
    if((typeof HTMLCanvasElement!=='undefined'&&img instanceof HTMLCanvasElement)||(typeof OffscreenCanvas!=='undefined'&&img instanceof OffscreenCanvas)){
      const n=OFFSCREEN_VERSION.get(img);
      ver=n===undefined?-1-frame:n;
    }
    let v=L[k];
    if(v&&v.fresh&&v.ver===ver&&v.W===W&&v.H===H)return v;
    if(!v)v=L[k]={rt:null,src:null,w:0,h:0,W:0,H:0,ver:0,fresh:false};
    if(!v.rt){
      v.rt=this.stage.P.RenderTexture.create({width:w,height:h,resolution:1,antialias:false});
      v.src=v.rt.source;v.w=w;v.h=h;
      this.bytes+=w*h*4;if(this.bytes>this.peak)this.peak=this.bytes;this._say();
    }else if(v.w!==w||v.h!==h){
      
      this.bytes+=(w*h-v.w*v.h)*4;if(this.bytes>this.peak)this.peak=this.bytes;this._say();
      v.rt.resize(w,h,1);v.w=w;v.h=h;
    }
    v.fresh=this.stage.copyLevel(v.rt,src,W,H,w,h);
    if(!v.fresh)return null;
    v.ver=ver;v.W=W;v.H=H;this.stage.stats.levels++;
    return v;
  }
  _free(v){
    if(!v.rt)return;
    this.bytes-=v.w*v.h*4;this.stage.unbind(v.src);
    try{v.rt.destroy(true);}catch(_){}
    v.rt=null;v.src=null;v.fresh=false;
    this._say();
  }
  
  _say(){this.stage.textures?.account?.('levels',this.bytes);}
  


  drawn(img,k,l){
    const f=this.stage.frame;
    let ver=0;
    if((typeof HTMLCanvasElement!=='undefined'&&img instanceof HTMLCanvasElement)||(typeof OffscreenCanvas!=='undefined'&&img instanceof OffscreenCanvas)){
      const n=OFFSCREEN_VERSION.get(img);
      ver=n===undefined?-1-f:n;
    }
    let h=this.seen.get(img);
    if(!h||h.ver!==ver){h={kept:-1,ver,frame:f,used:new Map()};this.seen.set(img,h);}
    if(h.frame!==f){h.frame=f;h.used.clear();}
    
    const used=h.used.get(l.ref)|0;
    let got;
    if(used&(1<<k))got=k;
    else if(h.kept>=0&&h.kept<=k)got=h.kept;
    else got=h.kept=k;
    h.used.set(l.ref,used|(1<<got));
    return got;
  }
  drop(img){const L=this.map.get(img);if(!L)return;this.map.delete(img);for(const v of L)if(v)this._free(v);}
  clear(){for(const img of [...this.map.keys()])this.drop(img);}
  report(){let n=0;for(const L of this.map.values())for(const v of L)if(v&&v.rt)n++;return {copies:n,bytes:this.bytes,peak:this.peak};}
}













const VERT_FLOATS=19;
const VERT_BYTES=VERT_FLOATS*4;
const NO_EDGE=16384;
const POLY_FLOATS=6;
function vertexLayout(P,buffer){
  return {
    aPosition:{buffer,format:'float32x2',stride:VERT_BYTES,offset:0},
    aUV:{buffer,format:'float32x2',stride:VERT_BYTES,offset:8},
    aColor:{buffer,format:'unorm8x4',stride:VERT_BYTES,offset:16},
    aSlope:{buffer,format:'unorm8x4',stride:VERT_BYTES,offset:20},
    aClipSlope:{buffer,format:'unorm8x4',stride:VERT_BYTES,offset:24},
    aClamp:{buffer,format:'float32x4',stride:VERT_BYTES,offset:28},
    aEdge:{buffer,format:'float32x4',stride:VERT_BYTES,offset:44},
    aClip:{buffer,format:'float32x4',stride:VERT_BYTES,offset:60},
  };
}


const AXIS_SLOPES=(255|(255<<16))>>>0;
function packSlopes(Ux,Uy,Vx,Vy){
  const lv=Math.hypot(Vx,Vy),lu=Math.hypot(Ux,Uy);
  const sx=Math.abs(Vy)/lv,sy=Math.abs(Vx)/lv,tx=Math.abs(Uy)/lu,ty=Math.abs(Ux)/lu;
  const a0=Math.round(255*Math.max(sx,sy)),b0=Math.round(255*Math.min(sx,sy)),a1=Math.round(255*Math.max(tx,ty)),b1=Math.round(255*Math.min(tx,ty));
  return (a0|(b0<<8)|(a1<<16)|(b1<<24))>>>0;
}

function plainQuad(V,U,pts,colour,clamp){
  for(let j=0;j<4;j++){
    const q=j*VERT_FLOATS;
    V[q]=pts[4*j];V[q+1]=pts[4*j+1];V[q+2]=pts[4*j+2];V[q+3]=pts[4*j+3];U[q+4]=colour;U[q+5]=AXIS_SLOPES;U[q+6]=AXIS_SLOPES;
    V[q+7]=clamp[0];V[q+8]=clamp[1];V[q+9]=clamp[2];V[q+10]=clamp[3];
    V[q+11]=NO_EDGE;V[q+12]=NO_EDGE;V[q+13]=2*NO_EDGE;V[q+14]=2*NO_EDGE;
    V[q+15]=NO_EDGE;V[q+16]=NO_EDGE;V[q+17]=2*NO_EDGE;V[q+18]=2*NO_EDGE;
  }
}








const HELD_ATTR='data-hr-held';
function heldRule(doc){
  try{
    if(!doc||doc.getElementById('hr-held-rule'))return;
    const st=doc.createElement('style');st.id='hr-held-rule';
    st.textContent='canvas['+HELD_ATTR+']{visibility:hidden!important}';
    (doc.head||doc.documentElement).appendChild(st);
  }catch(_){}
}






const ISO_CELL=64,ISO_CELLS_MIN=6,ISO_CELLS_MAX=16384,ISO_RECTS_MAX=16,ISO_RECT_PX=32768,ISO_FULL=0.85;


















const ISO_SHRINK_AFTER=30,ISO_IDLE_RENDERS=120;
const ISO_LADDER=(()=>{const L=[64];while(L[L.length-1]<32768)L.push(Math.ceil(L[L.length-1]*1.25/64)*64);return L;})();
function isoRung(n){let i=0;while(i<ISO_LADDER.length-1&&ISO_LADDER[i]<n)i++;return i;}
let ISO_GRID=new Uint8Array(1024),ISO_COLS=new Uint8Array(128),ISO_ROWS=new Uint8Array(128);
const ISO_STACK=new Int32Array(4*(ISO_RECTS_MAX+1));


























































const PK_CELL=64,PK_CELLS_MAX=16384,PK_ROW=8,PK_ROW_MAX=64,PK_ROWS_MAX=64,PK_RUNS_MAX=1024,PK_GROW=1.25,PK_FULL_IN=0.6,PK_FULL_OUT=0.8;
const PK_CUR=Object.freeze({pk:true});
let PK_P=new Float64Array(7*64),PK_OA=new Int32Array(64),PK_OB=new Int32Array(64),PK_F=new Uint8Array(1024);
class Layer{
  constructor(surface,el,attrs){
    this.surface=surface;this.stage=surface.stage;this.el=el;this.attrs=attrs||{};
    

    this.crisp=this.attrs.crisp===true;
    
    this.keeps=this.attrs.keep===true;
    

    this.ref={layer:this};
    this.name=String(this.attrs.layer||el.className||'layer');
    const w0=el.width|0,h0=el.height|0;
    this.w=w0>=0?w0:300;this.h=h0>=0?h0:150;
    this.ops=new Float64Array(OP_STRIDE*64);this.srcs=[];this.clips=[];this.n=0;
    

    this.xo=new Float64Array(XS*64);this.aux=[];
    
    this.natives=[];this.calls=new Float64Array(1024);this.cn=0;
    this.pts=new Float64Array(2048);this.pn=0;this.subs=new Int32Array(128);this.cls=new Uint8Array(128);this.sn=0;
    this.dashes=new Float64Array(16);this.dn=0;this.list=0;
    this.masks=new Map();this.hatches=[];this.whole=null;
    
    this.parts=[];this.partsWas=[];this.partsBuild=0;
    this.exotic=false;this.usesMask=false;this.usesGrad=false;this.maskEpoch=-1;this.gradEpoch=-1;this.cur=null;
    
    this.files=0;
    this.isolated=false;this.changed=true;this.built=false;this.shelfMarks=null;this.short=false;
    

    this.stamp=0;this.stampSeen=-1;this.stillAt=0;
    

    this.kChg=0;this.kBox=0;
    

    this.es=null;this.esSrc=null;this.esN=0;this.esQuads=[];
    

    this.esUp=null;this.esUpN=0;this.esNew=false;
    this.verts=new Float32Array(VERT_FLOATS*256);this.u32=new Uint32Array(this.verts.buffer);this.vn=0;
    this.idx=new Uint16Array(384);this.in=0;
    this.batches=[];this.bn=0;
    this.geom=null;this.vbuf=null;this.ibuf=null;
    this.rt=null;this.rtDirty=true;this.iso=[0,0,0,0];
    

    this.rtAt=0;this.isoUnderW=0;this.isoUnderH=0;this.isoMostW=0;this.isoMostH=0;
    

    this.isoRects=null;this.isoN=0;this.isoNone=false;this.isoWay=false;this.isoAny=false;
    












    this.packNext=false;this.packWas=false;this.pack=false;this.packCells=0;this.packN=0;this.pkRuns=null;this.pkBox=[0,0,0,0];
    

    this.pkGen=0;this.lr=null;
    this.packWc=0;this.packRows=0;this.packW=0;this.packH=0;this.packUnder=0;this.packMost=0;this.packOver=0;this.pkCov=0;this.coverIso=0;this.coverLay=0;
    this.pkCols=0;this.pkRows=0;this.pkSt=null;this.pkSlot=null;this.pkPlanned=false;this.pkForceR=null;this.pkForceN=0;
    this.isoFrom=0;this.layFrom=0;
    this.pkS={idx:new Uint16Array(384),in:0,batches:[],bn:0,cur:null};
    this.pkKey={variant:0,src:null,comp:0,smooth:0,i:0};this.pkPn=0;this.pkWhole=false;this.pkCap=65535;
    this.fx=0;this.fxA=0;this.fxB=0;this.fxC=0;
    this.rtPack=false;
    this.css={left:'',top:'',width:'',height:'',visibility:'',display:'',opacity:'',zIndex:'',transform:''};
    
    this.place={x:0,y:0,sx:1,sy:1,visible:true,opacity:1,z:0,one:false,dx:0,dy:0};
    this.order=0;
    this.painter=new Painter(this);
    this._shadow();
  }
  

  _shadow(){
    const L=this,el=this.el;
    Object.defineProperty(el,'width',{configurable:true,get(){return L.w;},set(v){L.resize(v,L.h);}});
    Object.defineProperty(el,'height',{configurable:true,get(){return L.h;},set(v){L.resize(L.w,v);}});
    el.getContext=function(type){return type==='2d'?L.painter:null;};
    el.__hrLayer=L;
    heldRule(el.ownerDocument);try{el.setAttribute(HELD_ATTR,'');}catch(_){}
  }
  



  unshadow(){
    const el=this.el,w=this.w,h=this.h;
    try{delete el.width;delete el.height;delete el.getContext;delete el.__hrLayer;}catch(_){}
    try{el.removeAttribute(HELD_ATTR);}catch(_){}
    try{el.width=w;el.height=h;}catch(_){}
  }
  resize(w,h){
    const nw=Math.floor(Number(w)),nh=Math.floor(Number(h)),w0=this.w,h0=this.h;
    this.w=Number.isFinite(nw)&&nw>=0?nw:300;this.h=Number.isFinite(nh)&&nh>=0?nh:150;
    





    if(this.w!==w0||this.h!==h0)this.css.left=null;
    
    this.painter._st=newState();this.painter._stack.length=0;
    this.clearAll();
    this.stage.placementChanged();
  }
  clearAll(){
    for(let i=0;i<this.n;i++){this.srcs[i]=null;this.clips[i]=null;this.aux[i]=null;this.natives[i]=null;}
    this.n=0;this.pn=0;this.sn=0;this.dn=0;this.cn=0;this.list++;
    this.isolated=false;this.exotic=false;this.files=0;this.changed=true;
    if(!this.stage.paintQueued)this.stage.invalidate('command');
  }
  
  _op(){
    if((this.n+1)*OP_STRIDE>this.ops.length){const o=new Float64Array(this.ops.length*2);o.set(this.ops);this.ops=o;}
    if((this.n+1)*XS>this.xo.length)this.xo=growF64(this.xo,(this.n+1)*XS);
    const X=this.xo,j=this.n*XS;
    for(let q=0;q<XS;q++)X[j+q]=0;
    return this.n;
  }
  

  _keep(i,kind,paint,st,colour,x0,y0,x1,y1,whole){
    const o=this.ops,k=i*OP_STRIDE,comp=COMPOSITES[st.op],c=st.clip;
    o[k]=kind;o[k+1]=i;o[k+16]=st.alpha;o[k+17]=colour;o[k+18]=comp;
    o[k+19]=(st.smooth?1:0)|(QUALITY[st.quality]<<1);
    this.srcs[i]=paint;this.clips[i]=c;this.aux[i]=null;this.natives[i]=null;
    o[k+20]=c?i:-1;
    if(c){const g=c.mask?0:1;x0=Math.max(x0,c.x0-g);y0=Math.max(y0,c.y0-g);x1=Math.min(x1,c.x1+g);y1=Math.min(y1,c.y1+g);}
    x0=Math.max(x0,0);y0=Math.max(y0,0);x1=Math.min(x1,this.w);y1=Math.min(y1,this.h);
    if(whole){x0=Math.floor(x0);y0=Math.floor(y0);x1=Math.ceil(x1);y1=Math.ceil(y1);}
    o[k+21]=x0;o[k+22]=y0;o[k+23]=x1;o[k+24]=y1;
    let lost=0;
    if(comp>=BLENDED){if(!this.exotic)lost=this.files;this.exotic=true;}
    else{
      if(!(x1>x0&&y1>y0))return false;
      if(comp!==0)this.isolated=true;
    }
    this.n=i+1;this.changed=true;
    if(!this.stage.paintQueued)this.stage.invalidate('command');
    

    for(let q=0;q<lost;q++)this.painter._unsup('replay(file picture)');
    return true;
  }
  

  _reach(st){
    if(st.filter&&st.filter!=='none')return 1e9;
    return 2*st.shadowBlur+Math.abs(st.shadowOffsetX)+Math.abs(st.shadowOffsetY)+1;
  }
  
  _look(st){return {blur:st.shadowBlur,color:st.shadowColor,ox:st.shadowOffsetX,oy:st.shadowOffsetY,filter:st.filter,
    path:null,text:null,x:0,y:0,maxWidth:undefined,font:'',align:'',baseline:'',direction:''};}
  

  push(kind,img,a,b,c,d,e,f,dx,dy,dw,dh,sx,sy,sw,sh,st,colour,poly,how){
    
    if(this.keeps&&kind===K_IMAGE&&img&&img.__hrDrawn!==undefined)noteDrawn(img,this);
    const i=this._op(),o=this.ops,k=i*OP_STRIDE,X=this.xo,j=i*XS;
    o[k+2]=a;o[k+3]=b;o[k+4]=c;o[k+5]=d;o[k+6]=e;o[k+7]=f;
    o[k+8]=dx;o[k+9]=dy;o[k+10]=dw;o[k+11]=dh;o[k+12]=sx;o[k+13]=sy;o[k+14]=sw;o[k+15]=sh;
    const hatch=how===2||(st!==CLEAR_ST&&this.painter._hatched());
    X[j+13]=hatch?1:0;X[j+14]=how===1?1:0;
    

    let x0,y0,x1,y1;
    if(poly){x0=Math.min(poly[0],poly[2],poly[4],poly[6]);x1=Math.max(poly[0],poly[2],poly[4],poly[6]);y0=Math.min(poly[1],poly[3],poly[5],poly[7]);y1=Math.max(poly[1],poly[3],poly[5],poly[7]);}
    else{
      const X0=a*dx+c*dy+e,Y0=b*dx+d*dy+f,X1=a*(dx+dw)+c*dy+e,Y1=b*(dx+dw)+d*dy+f,X2=a*(dx+dw)+c*(dy+dh)+e,Y2=b*(dx+dw)+d*(dy+dh)+f,X3=a*dx+c*(dy+dh)+e,Y3=b*dx+d*(dy+dh)+f;
      x0=Math.min(X0,X1,X2,X3);x1=Math.max(X0,X1,X2,X3);y0=Math.min(Y0,Y1,Y2,Y3);y1=Math.max(Y0,Y1,Y2,Y3);
    }
    let g=1;
    if(hatch&&st!==CLEAR_ST)g+=this._reach(st);
    if(this._keep(i,kind,img,st,colour,x0-g,y0-g,x1+g,y1+g,hatch)){
      if(hatch)this.aux[i]=this._look(st);
      if(kind===K_IMAGE&&isFilePicture(img))this.files++;
    }
  }
  

  pushShape(painter,path,mode,rule,native,calls){
    const st=painter._st;
    if(!painter._drawable())return;
    if(path&&path.np<2)return;
    const C=mode===1?st.strokeC:st.fillC,G=mode===1?st.strokeG:st.fillG,paint=mode===1?st.stroke:st.fill;
    let how=0,colour;
    if(C)colour=packPremultiplied(C,st.alpha);
    else{const kind=G?gradientKind(G):0;if(kind<0)return;how=kind===1?1:2;colour=packAlpha(st.alpha);}
    const shadowed=painter._hatched(),hatch=how===2||!path||shadowed;
    const i=this._op(),o=this.ops,k=i*OP_STRIDE,X=this.xo,j=i*XS;
    o[k+2]=st.a;o[k+3]=st.b;o[k+4]=st.c;o[k+5]=st.d;o[k+6]=st.e;o[k+7]=st.f;
    for(let q=8;q<16;q++)o[k+q]=0;
    let x0=0,y0=0,x1=this.w,y1=this.h;
    if(path){
      
      if(!(path.snapL===this&&path.snapList===this.list&&path.snapGen===path.gen&&path.snapNp===path.np)){
        const np=path.np,ns=path.ns;
        if(2*(this.pn+np)>this.pts.length)this.pts=growF64(this.pts,2*(this.pn+np));
        if(this.sn+ns>this.subs.length){this.subs=growI32(this.subs,this.sn+ns);this.cls=growU8(this.cls,this.sn+ns);}
        this.pts.set(path.pts.subarray(0,2*np),2*this.pn);
        this.subs.set(path.sub.subarray(0,ns),this.sn);this.cls.set(path.cl.subarray(0,ns),this.sn);
        path.snapL=this;path.snapList=this.list;path.snapGen=path.gen;path.snapNp=np;path.snapAt=this.pn;path.snapSub=this.sn;
        this.pn+=np;this.sn+=ns;
      }
      X[j]=path.snapAt;X[j+1]=path.np;X[j+2]=path.snapSub;X[j+3]=path.ns;
      x0=path.x0;y0=path.y0;x1=path.x1;y1=path.y1;
    }
    X[j+4]=rule;X[j+5]=mode;X[j+13]=hatch?1:0;X[j+14]=how===1?1:0;
    let g=0;
    if(mode===1){
      const cap=CAPS[st.lineCap],join=JOINS[st.lineJoin],dash=st.dash,dl=dash.length;
      X[j+6]=st.lineWidth;X[j+7]=cap;X[j+8]=join;X[j+9]=st.miterLimit;X[j+10]=this.dn;X[j+11]=dl;X[j+12]=st.dashOffset;
      if(dl){if(this.dn+dl>this.dashes.length)this.dashes=growF64(this.dashes,this.dn+dl);for(let q=0;q<dl;q++)this.dashes[this.dn+q]=dash[q];this.dn+=dl;}
      
      g=st.lineWidth/2*maxScale(st.a,st.b,st.c,st.d)*Math.max(1,join===JOIN_MITER?st.miterLimit:1,cap===CAP_SQUARE?1.4143:1);
    }
    if(shadowed)g+=this._reach(st);
    if(!this._keep(i,K_SHAPE,paint,st,colour,x0-g,y0-g,x1+g,y1+g,true))return;
    if(native)this.natives[i]=native;
    else if(calls&&calls.n>0){
      
      if(!(calls.snapL===this&&calls.snapList===this.list&&calls.snapN===calls.n)){
        if(this.cn+calls.n>this.calls.length)this.calls=growF64(this.calls,this.cn+calls.n);
        this.calls.set(calls.v.subarray(0,calls.n),this.cn);
        calls.snapL=this;calls.snapList=this.list;calls.snapN=calls.n;calls.snapAt=this.cn;
        this.cn+=calls.n;
      }
      X[j+15]=calls.snapAt;X[j+16]=calls.n;X[j+17]=calls.rect===true?1:0;
    }
    if(shadowed)this.aux[i]=this._look(st);
  }
  pushText(painter,text,x,y,maxWidth,stroke){
    const st=painter._st;
    if(!painter._drawable()||!text)return;
    const i=this._op(),o=this.ops,k=i*OP_STRIDE,X=this.xo,j=i*XS;
    o[k+2]=st.a;o[k+3]=st.b;o[k+4]=st.c;o[k+5]=st.d;o[k+6]=st.e;o[k+7]=st.f;
    for(let q=8;q<16;q++)o[k+q]=0;
    X[j+5]=stroke?1:0;X[j+13]=1;
    if(stroke){X[j+6]=st.lineWidth;X[j+7]=CAPS[st.lineCap];X[j+8]=JOINS[st.lineJoin];X[j+9]=st.miterLimit;}
    
    const m=painter.measureText(text);
    let g=4+(stroke?st.lineWidth*Math.max(1,st.miterLimit)/2:0);
    const L=x-m.actualBoundingBoxLeft-g,R=x+m.actualBoundingBoxRight+g,T=y-m.actualBoundingBoxAscent-g,B=y+m.actualBoundingBoxDescent+g;
    const X0=st.a*L+st.c*T+st.e,Y0=st.b*L+st.d*T+st.f,X1=st.a*R+st.c*T+st.e,Y1=st.b*R+st.d*T+st.f;
    const X2=st.a*R+st.c*B+st.e,Y2=st.b*R+st.d*B+st.f,X3=st.a*L+st.c*B+st.e,Y3=st.b*L+st.d*B+st.f;
    g=painter._hatched()?this._reach(st):0;
    if(!this._keep(i,K_TEXT,stroke?st.stroke:st.fill,st,packAlpha(st.alpha),Math.min(X0,X1,X2,X3)-g,Math.min(Y0,Y1,Y2,Y3)-g,
      Math.max(X0,X1,X2,X3)+g,Math.max(Y0,Y1,Y2,Y3)+g,true))return;
    const aux=this.aux[i]=this._look(st);
    aux.text=text;aux.x=x;aux.y=y;aux.maxWidth=maxWidth;aux.font=st.font;aux.align=st.textAlign;aux.baseline=st.textBaseline;aux.direction=st.direction;
  }
  bounds(i,out){
    const o=this.ops,k=i*OP_STRIDE,r=out||[0,0,0,0];
    r[0]=o[k+21];r[1]=o[k+22];r[2]=o[k+23];r[3]=o[k+24];return r;
  }
  


  replay(ctx,from=0,to=this.n,m=null,quiet=false){
    const M=m||IDENTITY;
    for(let i=Math.max(0,from);i<Math.min(to,this.n);i++)this._replayOp(ctx,i,M,false,quiet);
  }
  _replayClip(ctx,clip,M){
    if(!clip)return;
    const m=clip.mask;
    if(m)this._replayClip(ctx,m.parent,M);
    ctx.setTransform(M.a,M.b,M.c,M.d,M.e,M.f);
    ctx.beginPath();
    if(m){
      for(let s=0;s<m.ns;s++){
        const first=m.sub[s],end=s+1<m.ns?m.sub[s+1]:m.np;
        ctx.moveTo(m.pts[2*first],m.pts[2*first+1]);
        for(let q=first+1;q<end;q++)ctx.lineTo(m.pts[2*q],m.pts[2*q+1]);
        ctx.closePath();
      }
      ctx.clip(m.rule===RULE_EVENODD?'evenodd':'nonzero');
      return;
    }
    ctx.moveTo(clip.poly[0],clip.poly[1]);
    for(let q=1;q<clip.n;q++)ctx.lineTo(clip.poly[2*q],clip.poly[2*q+1]);
    ctx.closePath();ctx.clip();
  }
  

  _replayOp(ctx,i,M,flat,quiet){
    const o=this.ops,k=i*OP_STRIDE,X=this.xo,j=i*XS,kind=o[k],paint=this.srcs[i],aux=this.aux[i];
    

    if(kind===K_IMAGE&&isFilePicture(paint)){if(!quiet)this.painter._unsup('replay(file picture)');return;}
    ctx.save();
    this._replayClip(ctx,this.clips[i],M);
    const a=o[k+2],b=o[k+3],c=o[k+4],d=o[k+5],e=o[k+6],f=o[k+7];
    ctx.setTransform(M.a*a+M.c*b,M.b*a+M.d*b,M.a*c+M.c*d,M.b*c+M.d*d,M.a*e+M.c*f+M.e,M.b*e+M.d*f+M.f);
    ctx.globalAlpha=o[k+16];
    ctx.globalCompositeOperation=flat?'source-over':COMPOSITE_NAMES[o[k+18]];
    ctx.imageSmoothingEnabled=(o[k+19]&1)===1;ctx.imageSmoothingQuality=QUALITY_NAMES[(o[k+19]>>1)&3];
    if(aux){ctx.shadowBlur=aux.blur;ctx.shadowColor=aux.color;ctx.shadowOffsetX=aux.ox;ctx.shadowOffsetY=aux.oy;if(aux.filter&&aux.filter!=='none')ctx.filter=aux.filter;}
    if(kind===K_IMAGE)ctx.drawImage(paint,o[k+12],o[k+13],o[k+14],o[k+15],o[k+8],o[k+9],o[k+10],o[k+11]);
    else if(kind===K_FILL){ctx.fillStyle=paint;ctx.fillRect(o[k+8],o[k+9],o[k+10],o[k+11]);}
    else{
      const stroke=X[j+5]===1;
      if(stroke){
        ctx.strokeStyle=paint;ctx.lineWidth=X[j+6];ctx.lineCap=CAP_NAMES[X[j+7]];ctx.lineJoin=JOIN_NAMES[X[j+8]];ctx.miterLimit=X[j+9];
        ctx.setLineDash(Array.from(this.dashes.subarray(X[j+10],X[j+10]+X[j+11])));ctx.lineDashOffset=X[j+12];
      }else ctx.fillStyle=paint;
      const rule=X[j+4]===RULE_EVENODD?'evenodd':'nonzero';
      if(kind===K_TEXT){
        ctx.font=aux.font;ctx.textAlign=aux.align;ctx.textBaseline=aux.baseline;ctx.direction=aux.direction;
        if(aux.maxWidth===undefined){if(stroke)ctx.strokeText(aux.text,aux.x,aux.y);else ctx.fillText(aux.text,aux.x,aux.y);}
        else if(stroke)ctx.strokeText(aux.text,aux.x,aux.y,aux.maxWidth);else ctx.fillText(aux.text,aux.x,aux.y,aux.maxWidth);
      }else if(this.natives[i]){if(stroke)ctx.stroke(this.natives[i]);else ctx.fill(this.natives[i],rule);}
      else if(X[j+17]===1){const v=this.calls,at=X[j+15];ctx.strokeRect(v[at+8],v[at+9],v[at+10],v[at+11]);}
      else if(X[j+16]>0){
        

        replayCalls(ctx,this.calls,X[j+15],X[j+16],M,M.a*a+M.c*b,M.b*a+M.d*b,M.a*c+M.c*d,M.b*c+M.d*d,M.a*e+M.c*f+M.e,M.b*e+M.d*f+M.f);
        if(stroke)ctx.stroke();else ctx.fill(rule);
      }else{
        
        const det=a*d-b*c;
        if(Math.abs(det)>1e-12){
          const ia=d/det,ib=-b/det,ic=-c/det,id=a/det,P=this.pts,S=this.subs,base=X[j],np=X[j+1],s0=X[j+2],ns=X[j+3];
          ctx.beginPath();
          for(let s=0;s<ns;s++){
            const first=S[s0+s],end=s+1<ns?S[s0+s+1]:np;
            for(let q=first;q<end;q++){
              const LX=P[2*(base+q)]-e,LY=P[2*(base+q)+1]-f,ux=ia*LX+ic*LY,uy=ib*LX+id*LY;
              if(q===first)ctx.moveTo(ux,uy);else ctx.lineTo(ux,uy);
            }
            if(this.cls[s0+s]===1)ctx.closePath();
          }
          if(stroke)ctx.stroke();else ctx.fill(rule);
        }
      }
    }
    ctx.restore();
  }
  




  _hatch(slot,i){
    const o=this.ops,k=i*OP_STRIDE,x0=Math.floor(o[k+21]/HATCH_GRID)*HATCH_GRID,y0=Math.floor(o[k+22]/HATCH_GRID)*HATCH_GRID,w=o[k+23]-x0,h=o[k+24]-y0;
    if(!(w>0&&h>0))return null;
    let c=this.hatches[slot];
    if(!c)c=this.hatches[slot]=versionedCanvas(Math.ceil(w/32)*32,Math.ceil(h/32)*32);
    else if(c.width<w||c.height<h){const nw=Math.max(c.width,Math.ceil(w/32)*32),nh=Math.max(c.height,Math.ceil(h/32)*32);c.width=nw;c.height=nh;}
    const ctx=c.getContext('2d');
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,c.width,c.height);
    HATCH_M.e=-x0;HATCH_M.f=-y0;
    this._replayOp(ctx,i,HATCH_M,true,true);
    this.stage.stats.hatched++;
    return c;
  }
  

  _batch(variant,src,comp,smooth,n,i){
    if(this.pack===true){
      

      if(this.full||this.vn+n>this.pkCap)return this._fullAt(i);
      const K=this.pkKey;K.variant=variant;K.src=src;K.comp=comp;K.smooth=smooth;K.i=i;
      return PK_CUR;
    }
    return this._batch1(variant,src,comp,smooth,n,i);
  }
  

  _fullAt(i){
    if(!this.full){this.full=true;const st=this.stage,dropped=this.n-i;st.stats.skipped+=dropped;st.skippedBy['layer(vertices)']=(st.skippedBy['layer(vertices)']||0)+dropped;}
    return null;
  }
  _batch1(variant,src,comp,smooth,n,i){
    if(this.vn+n>65535)return this._fullAt(i);
    let cur=this.cur;
    if(!cur||cur.src!==src||cur.comp!==comp||cur.smooth!==smooth||cur.variant!==variant){
      cur=this.batches[this.bn]||(this.batches[this.bn]={src:null,comp:0,smooth:1,variant:0,start:0,count:0});
      cur.src=src;cur.comp=comp;cur.smooth=smooth;cur.variant=variant;cur.start=this.in;cur.count=0;this.bn++;this.cur=cur;
    }
    this._room(n);
    return cur;
  }
  

  _rect(cur,X0,Y0,w,h,u0,v0,ku,kv,colour,clip){
    if(cur===PK_CUR)return this._pkRect(X0,Y0,w,h,u0,v0,ku,kv,colour,clip);
    return this._rect1(cur,X0,Y0,w,h,u0,v0,ku,kv,colour,clip);
  }
  _rect1(cur,X0,Y0,w,h,u0,v0,ku,kv,colour,clip){
    const base=this.vn;
    this._rectVerts(this.verts,this.u32,base,X0,Y0,w,h,u0,v0,ku,kv,colour,clip);
    const I=this.idx;
    I[this.in++]=base;I[this.in++]=base+1;I[this.in++]=base+2;I[this.in++]=base;I[this.in++]=base+2;I[this.in++]=base+3;
    this.vn+=4;cur.count+=6;
    return base;
  }
  

  _rectVerts(V,U,base,X0,Y0,w,h,u0,v0,ku,kv,colour,clip){
    const cf=clip&&!clip.mask?clip.frame:null,cs=cf?cf.slopes:AXIS_SLOPES;
    for(let q=0;q<4;q++){
      const p=(base+q)*VERT_FLOATS,x=X0+((q===1||q===2)?w:0),y=Y0+(q>=2?h:0);
      V[p]=x;V[p+1]=y;V[p+2]=u0+(x-X0)*ku;V[p+3]=v0+(y-Y0)*kv;U[p+4]=colour;U[p+5]=AXIS_SLOPES;U[p+6]=cs;
      V[p+7]=0;V[p+8]=0;V[p+9]=1;V[p+10]=1;
      V[p+11]=NO_EDGE;V[p+12]=NO_EDGE;V[p+13]=2*NO_EDGE;V[p+14]=2*NO_EDGE;
      if(cf){const rx=x-cf.ox,ry=y-cf.oy;V[p+15]=rx*cf.nsx+ry*cf.nsy;V[p+16]=rx*cf.ntx+ry*cf.nty;V[p+17]=cf.w;V[p+18]=cf.h;}
      else{V[p+15]=NO_EDGE;V[p+16]=NO_EDGE;V[p+17]=2*NO_EDGE;V[p+18]=2*NO_EDGE;}
    }
  }
  





  _tideCopy(src,i,clip,x,y,w,h,u0,v0,u1,v1,cx0,cy0,cx1,cy1){
    if(!Number.isInteger(x)||!Number.isInteger(x+w)||!Number.isInteger(clip.x0)||!Number.isInteger(clip.x1)
      ||!Number.isInteger(clip.y0)||!Number.isInteger(clip.y1))return -1;
    const left=Math.max(0,x,clip.x0),right=Math.min(this.w,x+w,clip.x1);
    const top=Math.max(y,clip.y0),bottom=Math.min(y+h,clip.y1);
    if(!(right>left&&bottom>top&&bottom>0&&top<this.h))return -1;
    

    const grid=this.stage.subpixel,a=Math.max(0,top-1),b=Math.min(this.h,bottom+1);
    const A=gridPut(Math.fround(a),grid),B=gridPut(Math.fround(b),grid);
    if(!(B>A))return -1;
    


    if(grid<TIDE_TIE_GRID&&Math.max(Math.abs(A-a),Math.abs(B-b))+.0000005*Math.max(this.h,this.stage.devH)>=.5/grid)return -1;
    const step=(b-a)/(B-A),ku=(u1-u0)/w,kv=(v1-v0)/h,u=u0+(left-x)*ku;
    const alpha=(this.ops[i*OP_STRIDE+17]>>>24)/255;
    const lo=Math.max(0,Math.floor(top-.5)),hi=Math.min(this.h,Math.ceil(bottom+.5));
    const first=Math.ceil(top+.5),last=Math.floor(bottom-.5);
    

    if(this.vn+20>65535)return -1;
    let start=lo,colour=0,cur=null,area=0;
    for(let row=lo;row<=hi;){
      const Y=a+(row+.5-A)*step,t=Y-.5,d=Y+.5;
      const q=row===hi?0:packAlpha(alpha*Math.max(0,Math.min(d,y+h)-Math.max(t,y))
        *Math.max(0,Math.min(d,clip.y1)-Math.max(t,clip.y0)));
      if(q!==colour){
        if(colour){
          if(!cur){
            cur=this._batch1(V_COPY,src,0,1,20,i);
            if(!cur)return -1;
          }
          const v=v0+(a+(start-A)*step-y)*kv;
          const base=this._rect1(cur,left,start,right-left,row-start,u,v,ku,kv*step,colour,null);
          const V=this.verts;
          for(let j=base*VERT_FLOATS;j<(base+4)*VERT_FLOATS;j+=VERT_FLOATS){
            V[j+7]=cx0;V[j+8]=cy0;V[j+9]=cx1;V[j+10]=cy1;
          }
          area+=(right-left)*(row-start);
        }
        start=row;colour=q;
      }
      row=row>=first&&row<last?Math.min(hi,last):row+1;
    }
    if(cur)this.stage.stats.tideCopy++;
    return area;
  }
  

  build(frame){
    const stage=this.stage,T=stage.textures,M=stage.masks,G=stage.grads,P=stage.P,o=this.ops,X=this.xo;
    this.stamp=(this.stamp+1)|0;
    
    this.kChg=stage.renders;
    T.begin(this.surface);
    T.partsBegin(this);
    const byParts=stage.byPartsOk!==false;
    this.vn=0;this.in=0;this.bn=0;this.cur=null;this.full=false;
    this.usesMask=false;this.usesGrad=false;this.maskEpoch=M.epoch;this.gradEpoch=G.epoch;
    this.esN=0;this.esQuads.length=0;const esOn=edgeSumOn(stage),noClip=NOCLIP_FORCE==='';
    

    let MK=this.shelfMarks;
    if(!MK||MK.length!==M.markWords)MK=this.shelfMarks=new Uint32Array(M.markWords);else MK.fill(0);
    const RW=M.rows,miss0=M.misses;
    const quad=Q,bleeds=sourceBleeds();
    

    const grow1=1/Math.min(1,this.stage.scale||1);
    let slot=0,cover=0;
    
    {const S=this.pkS;S.in=0;S.bn=0;S.cur=null;this.fx=0;this.pkWhole=false;this.pkPn=0;this.pkPlanned=false;this.pkCov=0;}
    const pk=this.packNext===true&&!this.exotic&&this.n>0&&this._pkPlan();
    const tide=this.name==='pk-tide'&&!pk&&!this.isolated&&this.place.one&&stage.scale===1&&stage.subpixel>0
      &&stage.tideCopyOk&&stage._layV()===V_COPY&&TIDE_COPY_FORCE==='';
    this.packWas=this.packNext===true;this.pack=pk;
    if(pk)this.pkCap=65535-4*this.packN;
    else{this.packCells=0;this.packN=0;this.isoFrom=0;this.layFrom=0;}
    if(this.exotic&&this.n>0&&this.w>0&&this.h>0){
      
      let c=this.whole;
      if(!c)c=this.whole=versionedCanvas(this.w,this.h);
      else if(c.width!==this.w||c.height!==this.h){c.width=this.w;c.height=this.h;}
      const ctx=c.getContext('2d');
      ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,c.width,c.height);
      this.replay(ctx,0,this.n,null,true);
      stage.stats.exotic++;
      const src=T.get(c,frame),cur=src?this._batch(V_PLAIN,src,0,1,4,0):null;
      if(cur)this._rect(cur,0,0,this.w,this.h,0,0,1/this.w,1/this.h,packAlpha(1),null);
      this._esEnd();
      this._upload(P);
      this.cover=cur?this.w*this.h:0;this.coverIso=0;this.coverLay=0;
      this.short=false;this.changed=false;this.built=true;this.rtDirty=true;
      T.partsEnd(this);
      return;
    }
    for(let i=0;i<this.n;i++){
      const k=i*OP_STRIDE,j=i*XS,kind=o[k],comp=o[k+18];
      const bx0=o[k+21],by0=o[k+22],bx1=o[k+23],by1=o[k+24];
      if(bx1<=bx0||by1<=by0)continue;
      

      if(pk&&this._pkOp(bx0,by0,bx1,by1,comp,o[k+17])===0)continue;
      if(X[j+13]===1){
        const c=this._hatch(slot++,i),src=c?T.get(c,frame):null,cur=src?this._batch(V_PLAIN,src,comp,1,4,i):null;
        if(cur){this._rect(cur,bx0,by0,bx1-bx0,by1-by0,(bx0-Math.floor(bx0/HATCH_GRID)*HATCH_GRID)/c.width,(by0-Math.floor(by0/HATCH_GRID)*HATCH_GRID)/c.height,1/c.width,1/c.height,packAlpha(1),null);cover+=(bx1-bx0)*(by1-by0);}
        continue;
      }
      const clip=this.clips[i];
      if(kind===K_SHAPE){
        if(esOn&&this._edgeSum(i,clip))continue;
        const cell=M.shape(this,i);
        this.usesMask=true;
        if(cell<0)continue;
        const grad=X[j+14]===1?GRADS.get(this.srcs[i]):null;
        if(grad){
          const row=G.row(grad);
          this.usesGrad=true;
          if(row<0||!gradSetup(grad,row,o[k+2],o[k+3],o[k+4],o[k+5],o[k+6],o[k+7]))continue;
        }
        
        const p0=M.figs[2*cell]*PART_INTS,p1=p0+M.figs[2*cell+1]*PART_INTS;
        if(p1===p0)continue;
        const cur=this._batch(grad?V_GRAD:V_SOLID,M.src,comp,1,4*(p1-p0)/PART_INTS,i);
        if(!cur)break;
        const PT=M.parts,colour=o[k+17]>>>0,rc=clipIsCell(clip)?null:clip,iw=1/M.w,ih=1/M.h;
        
        this.fx=grad?1:0;
        for(let q=p0;q<p1;q+=PART_INTS){
          const pv=PT[q+6];
          if(pv<0){const sh=RW[PT[q+5]];MK[sh>>5]|=1<<(sh&31);}
          const base=pv<0?this._rect(cur,bx0+PT[q],by0+PT[q+1],PT[q+2],PT[q+3],PT[q+4]*iw,PT[q+5]*ih,iw,ih,colour,rc)
            :this._rect(cur,bx0+PT[q],by0+PT[q+1],PT[q+2],PT[q+3],(M.rx+pv+0.5)*iw,(M.ry+0.5)*ih,0,0,colour,rc);
          if(grad&&base>=0){const V=this.verts;for(let v=0;v<4;v++){const p=(base+v)*VERT_FLOATS;gradVertex(V,p+7,V[p],V[p+1]);}}
        }
        this.fx=0;
        continue;
      }
      let src,W=1,H=1,rx=0,ry=0,rw=1,rh=1,variant=V_PLAIN,cell=-1,grad=null,part=null;
      if(kind===K_IMAGE){
        const im=this.srcs[i],parted=BY_PARTS.has(im);
        

        if(parted&&byParts){
          part=T.part(im,o,k,this,bleeds,grow1);
          if(part===PART_SKIP)continue;
        }
        src=part?part.src:T.get(im,frame);
        if(!src)continue;
        if(parted&&!part&&BY_PARTS.has(im))T.wholeBy(im,this);
        W=src.pixelWidth||src.width;H=src.pixelHeight||src.height;
        


        const R=T.rect;rx=R.x;ry=R.y;rw=R.w;rh=R.h;
      }else src=stage.white;
      const masked=!!clip&&clip.mask!==undefined;
      if(masked){
        cell=M.clip(this,clip);
        this.usesMask=true;
        if(cell<0)continue;
        variant=kind===K_IMAGE?V_MASK:V_SOLID;
      }
      if(kind===K_FILL&&X[j+14]===1){
        grad=GRADS.get(this.srcs[i]);
        const row=grad?G.row(grad):-1;
        this.usesGrad=true;this.usesMask=true;
        if(row<0||!gradSetup(grad,row,o[k+2],o[k+3],o[k+4],o[k+5],o[k+6],o[k+7]))continue;
        variant=V_GRAD;
      }
      if(variant===V_SOLID||variant===V_GRAD)src=M.src;
      const a=o[k+2],b=o[k+3],c=o[k+4],d=o[k+5],e=o[k+6],f=o[k+7];
      const dx=o[k+8],dy=o[k+9],dw=o[k+10],dh=o[k+11];
      let u0=0.5,v0=0.5,u1=0.5,v1=0.5,cx0=0.5,cy0=0.5,cx1=0.5,cy1=0.5;
      if(kind===K_IMAGE){
        let sx=o[k+12],sy=o[k+13],sw=o[k+14],sh=o[k+15];
        u0=(sx+rx)/W;v0=(sy+ry)/H;u1=(sx+rx+sw)/W;v1=(sy+ry+sh)/H;
        










        const img=this.srcs[i],file=img instanceof Pic||img instanceof PicPart||img instanceof SheetHandle;
        if(part){
          

          sx*=part.qx;sy*=part.qy;sw*=part.qx;sh*=part.qy;
          u0=(sx+rx)/W;v0=(sy+ry)/H;u1=(sx+rx+sw)/W;v1=(sy+ry+sh)/H;
        }else if(file?!(img instanceof Pic):heldInMemory(img)){
          let lk=levelOf(file?rw:W,file?rh:H,a,b,c,d,sx,sy,sw,sh,dx,dy,dw,dh);
          
          const was=(o[k+19]>>3)-1;
          if(was>=0&&was<lk){lk=was;stage.stats.larger++;}
          if(lk>0){
            let qx=0,qy=0;
            if((o[k+19]&7)===1){
              if(file){
                const cp=T.level(lk);
                if(cp){
                  qx=cp.w/rw;qy=cp.h/rh;src=cp.source;W=src.pixelWidth||src.width;H=src.pixelHeight||src.height;
                  rx=cp.x;ry=cp.y;rw=cp.w;rh=cp.h;
                }
              }else{
                const lv=stage.levels.get(img,src,W,H,lk,frame);
                if(lv){qx=lv.w/W;qy=lv.h/H;src=lv.src;W=lv.w;H=lv.h;rw=lv.w;rh=lv.h;}
              }
            }
            if(qx>0){
              sx*=qx;sy*=qy;sw*=qx;sh*=qy;stage.stats.small++;
              if(file){u0=(sx+rx)/W;v0=(sy+ry)/H;u1=(sx+rx+sw)/W;v1=(sy+ry+sh)/H;}
            }else stage.stats.smallFull++;
          }
        }
        sx+=rx;sy+=ry;
        



        if(bleeds){cx0=(rx+0.5)/W;cy0=(ry+0.5)/H;cx1=(rx+rw-0.5)/W;cy1=(ry+rh-0.5)/H;}
        else{cx0=Math.min(sx+0.5,sx+sw/2)/W;cy0=Math.min(sy+0.5,sy+sh/2)/H;cx1=Math.max(sx+sw-0.5,sx+sw/2)/W;cy1=Math.max(sy+sh-0.5,sy+sh/2)/H;}
      }
      


      const Ux=a*dw,Uy=b*dw,Vx=c*dh,Vy=d*dh,area=Math.abs(Ux*Vy-Uy*Vx);
      if(!(area>0))continue;
      const X0=a*dx+c*dy+e,Y0=b*dx+d*dy+f;
      if(tide&&kind===K_IMAGE&&variant===V_PLAIN&&comp===0&&(o[k+19]&1)&&clip&&clip.axis&&clip.frame
        &&Uy===0&&Vx===0&&Ux>0&&Vy>0){
        const pixels=this._tideCopy(src,i,clip,X0,Y0,Ux,Vy,u0,v0,u1,v1,cx0,cy0,cx1,cy1);
        if(pixels>=0){cover+=pixels;continue;}
      }
      const Ws=area/Math.hypot(Vx,Vy),Ht=area/Math.hypot(Ux,Uy),es=grow1/Ws,et=grow1/Ht,slopes=packSlopes(Ux,Uy,Vx,Vy);
      for(let v=0;v<4;v++){
        const s=(v===1||v===2)?1+es:-es,t=v>=2?1+et:-et,q=v*POLY_FLOATS;
        quad[q]=X0+s*Ux+t*Vx;quad[q+1]=Y0+s*Uy+t*Vy;quad[q+2]=u0+s*(u1-u0);quad[q+3]=v0+t*(v1-v0);quad[q+4]=s*Ws;quad[q+5]=t*Ht;
      }
      let poly=quad,n=4;
      


      const cf=clip&&!masked?clip.frame:null,grow=cf?grow1:0,pad=masked?0:grow1;
      let inside=true;
      for(let v=0;v<4&&inside;v++){
        const x=quad[POLY_FLOATS*v],y=quad[POLY_FLOATS*v+1];
        if(x<0||x>this.w||y<0||y>this.h)inside=false;
        else if(clip&&(!clip.axis||x<clip.x0-pad||x>clip.x1+pad||y<clip.y0-pad||y>clip.y1+pad))inside=false;
      }
      if(!inside){
        let s=quad,t=QA;
        const S=POLY_FLOATS;
        n=clipEdge(s,n,t,0,0,this.w,0,S);s=t;t=QB;
        n=clipEdge(s,n,t,this.w,0,this.w,this.h,S);s=t;t=QA;
        n=clipEdge(s,n,t,this.w,this.h,0,this.h,S);s=t;t=QB;
        n=clipEdge(s,n,t,0,this.h,0,0,S);s=t;t=QA;
        if(clip){
          for(let v=0;v<clip.n&&n>0;v++){
            const q=(v+1)%clip.n,ax=clip.poly[2*v],ay=clip.poly[2*v+1],bx=clip.poly[2*q],by=clip.poly[2*q+1];
            
            const ex=bx-ax,ey=by-ay,len=Math.hypot(ex,ey)||1,mx=grow*ey/len,my=-grow*ex/len;
            n=clipEdge(s,n,t,ax+mx,ay+my,bx+mx,by+my,S);
            const tmp=s;s=t;t=tmp;
          }
        }
        poly=s;
      }
      if(n<3)continue;
      const smooth=variant===V_SOLID||variant===V_GRAD?1:o[k+19]&1;
      const E=EMIT;
      E.colour=o[k+17]>>>0;E.slopes=slopes;E.cf=cf;E.cx0=cx0;E.cy0=cy0;E.cx1=cx1;E.cy1=cy1;E.Ws=Ws;E.Ht=Ht;E.variant=variant;E.grad=grad;
      if(cell<0){
        

        const nc=noClip&&variant===V_PLAIN&&!clip,cur=this._batch(nc?V_NOCLIP:variant,src,comp,smooth,n,i);
        if(!cur)break;
        if(nc)stage.stats.noClip++;
        E.mu=MASK_ONE[0];E.mv=MASK_ONE[1];E.ku=0;E.kv=0;E.mx=0;E.my=0;
        this._poly(cur,poly,n);
        cover+=polyArea(poly,n);
        continue;
      }
      

      const mx0=Math.floor(Math.max(0,clip.x0)),my0=Math.floor(Math.max(0,clip.y0)),PT=M.parts,iw=1/M.w,ih=1/M.h;
      let bx=Infinity,by=Infinity,ex=-Infinity,ey=-Infinity,full=false;
      for(let v=0;v<n;v++){const x=poly[v*POLY_FLOATS],y=poly[v*POLY_FLOATS+1];if(x<bx)bx=x;if(x>ex)ex=x;if(y<by)by=y;if(y>ey)ey=y;}
      for(let q=M.figs[2*cell]*PART_INTS,qe=q+M.figs[2*cell+1]*PART_INTS;q<qe;q+=PART_INTS){
        const X0=mx0+PT[q],Y0=my0+PT[q+1],X1=X0+PT[q+2],Y1=Y0+PT[q+3];
        if(X1<=bx||X0>=ex||Y1<=by||Y0>=ey)continue;
        let pp=poly,pn=n;
        if(!(bx>=X0&&ex<=X1&&by>=Y0&&ey<=Y1)){
          const S=POLY_FLOATS;
          pn=clipEdge(poly,n,QC,X0,Y0,X1,Y0,S);
          pn=clipEdge(QC,pn,QD,X1,Y0,X1,Y1,S);
          pn=clipEdge(QD,pn,QC,X1,Y1,X0,Y1,S);
          pn=clipEdge(QC,pn,QD,X0,Y1,X0,Y0,S);
          if(pn<3)continue;
          pp=QD;
        }
        const cur=this._batch(variant,src,comp,smooth,pn,i);
        if(!cur){full=true;break;}
        const pv=PT[q+6];
        if(pv<0){E.mu=(PT[q+4]-X0)*iw;E.mv=(PT[q+5]-Y0)*ih;E.ku=iw;E.kv=ih;const sh=RW[PT[q+5]];MK[sh>>5]|=1<<(sh&31);}
        else{E.mu=(M.rx+pv+0.5)*iw;E.mv=(M.ry+0.5)*ih;E.ku=0;E.kv=0;}
        this._poly(cur,pp,pn);
        cover+=polyArea(pp,pn);
      }
      if(full)break;
    }
    if(pk)this._pkEnd();
    this._esEnd();
    this._upload(P);
    

    this.cover=cover;this.coverIso=pk?this.pkCov:0;if(!pk)this.coverLay=0;
    this.short=M.misses!==miss0;
    this.changed=false;this.built=true;this.rtDirty=true;
    T.partsEnd(this);
  }
  

  _poly(cur,poly,n){
    if(cur===PK_CUR)this._pkPoly(poly,n);else this._poly1(cur,poly,n);
  }
  _poly1(cur,poly,n){
    const base=this.vn;
    this._polyVerts(this.verts,this.u32,base,poly,n);
    for(let v=1;v<n-1;v++){this.idx[this.in++]=base;this.idx[this.in++]=base+v;this.idx[this.in++]=base+v+1;}
    this.vn+=n;cur.count+=3*(n-2);
  }
  

  _polyVerts(V,U,base,poly,n){
    const E=EMIT,cf=E.cf,clipSlopes=cf?cf.slopes:AXIS_SLOPES,variant=E.variant;
    for(let v=0;v<n;v++){
      const p=(base+v)*VERT_FLOATS,q=v*POLY_FLOATS,x=poly[q],y=poly[q+1];
      V[p]=x;V[p+1]=y;V[p+2]=poly[q+2];V[p+3]=poly[q+3];U[p+4]=E.colour;U[p+5]=E.slopes;U[p+6]=clipSlopes;
      V[p+7]=E.cx0;V[p+8]=E.cy0;V[p+9]=E.cx1;V[p+10]=E.cy1;
      V[p+11]=poly[q+4];V[p+12]=poly[q+5];V[p+13]=E.Ws;V[p+14]=E.Ht;
      if(cf){const rx=x-cf.ox,ry=y-cf.oy;V[p+15]=rx*cf.nsx+ry*cf.nsy;V[p+16]=rx*cf.ntx+ry*cf.nty;V[p+17]=cf.w;V[p+18]=cf.h;}
      else{V[p+15]=NO_EDGE;V[p+16]=NO_EDGE;V[p+17]=2*NO_EDGE;V[p+18]=2*NO_EDGE;}
      if(variant!==V_PLAIN){
        const um=E.mu+x*E.ku,vm=E.mv+y*E.kv;
        if(variant===V_MASK){V[p+15]=um;V[p+16]=vm;}
        else{V[p+2]=um;V[p+3]=vm;if(E.grad)gradVertex(V,p+7,x,y);}
      }
    }
  }
  
  




  _pkPlan(){
    const C=PK_CELL,cols=Math.ceil(this.w/C),rows=Math.ceil(this.h/C),cells=cols*rows;
    if(!(cells>0&&cells<=PK_CELLS_MAX))return false;
    let st=this.pkSt;
    if(!st||st.length<cells){st=this.pkSt=new Uint8Array(cells);this.pkSlot=new Int32Array(cells);}else st.fill(0,0,cells);
    this.pkCols=cols;this.pkRows=rows;
    const o=this.ops,slot=this.pkSlot;
    for(let i=0;i<this.n;i++){
      const k=i*OP_STRIDE,bx0=o[k+21],by0=o[k+22],bx1=o[k+23],by1=o[k+24];
      if(bx1<=bx0||by1<=by0||o[k+17]===0)continue;
      const comp=o[k+18];
      const c0=Math.max(0,Math.floor((bx0-1)/C)),c1=Math.min(cols-1,Math.floor((bx1+1)/C)),r0=Math.max(0,Math.floor((by0-1)/C)),r1=Math.min(rows-1,Math.floor((by1+1)/C));
      
      for(let r=r0;r<=r1;r++){
        const at=r*cols;
        if(comp===0||comp===COMP_LIGHTER)for(let c=c0;c<=c1;c++)st[at+c]|=(st[at+c]&1)?2:1;
        else if(comp===COMP_OUT){for(let c=c0;c<=c1;c++)if(st[at+c]&1)st[at+c]|=2;}
        else for(let c=c0;c<=c1;c++)st[at+c]|=3;
      }
    }
    this.pkPlanned=true;
    
    const FR=this.pkForceR,fn=FR?this.pkForceN|0:0;
    if(fn>0){
      const dx=this.place.dx,dy=this.place.dy;
      for(let q=0;q<fn;q++){
        const x0=FR[4*q]-dx,y0=FR[4*q+1]-dy,x1=FR[4*q+2]-dx,y1=FR[4*q+3]-dy;
        if(!(x1>0&&y1>0&&x0<this.w&&y0<this.h))continue;
        const c0=Math.max(0,Math.floor(x0/C)),c1=Math.min(cols-1,Math.floor((x1-1)/C)),r0=Math.max(0,Math.floor(y0/C)),r1=Math.min(rows-1,Math.floor((y1-1)/C));
        for(let r=r0;r<=r1;r++){const at=r*cols;for(let c=c0;c<=c1;c++)if(st[at+c]&1)st[at+c]|=6;}
      }
    }
    let need=0;
    for(let q=0;q<cells;q++){if(st[q]&2)slot[q]=need++;else slot[q]=-1;}
    this.packCells=need;
    const B=this.pkBox;B[0]=0;B[1]=0;B[2]=0;B[3]=0;
    if(need===0){this.packN=0;this.packOver=0;return true;}
    

    const b=this.isoBounds(),box=b?Math.ceil(b[2]/64)*64*Math.ceil(b[3]/64)*64:0,px=need*C*C;
    if(this.pack!==true){this.packOver=0;if(px>PK_FULL_IN*box)return false;}
    else if(px>PK_FULL_OUT*box){if(++this.packOver>=ISO_SHRINK_AFTER){this.packOver=0;return false;}}
    else this.packOver=0;
    

    let Wc=this.packWc>0&&this.packRows>0?this.packWc:PK_ROW;
    while(Wc<PK_ROW_MAX&&Math.ceil(need/Wc)>PK_ROWS_MAX)Wc*=2;
    const nr=Math.ceil(need/Wc);
    if(nr>PK_ROWS_MAX)return false;
    let ra=this.packRows;
    if(Wc!==this.packWc||!(ra>0)){ra=nr;this.packUnder=0;this.packMost=0;}
    else if(nr>ra){ra=Math.min(PK_ROWS_MAX,Math.max(nr,Math.ceil(nr*PK_GROW)));this.packUnder=0;this.packMost=0;}
    else if(isoRung(ra*C)-isoRung(nr*C)>=2){
      if(nr>this.packMost)this.packMost=nr;
      if(++this.packUnder>=ISO_SHRINK_AFTER){ra=this.packMost;this.packUnder=0;this.packMost=0;}
    }else{this.packUnder=0;this.packMost=0;}
    
    let R=this.pkRuns,rn=0;
    B[0]=Infinity;B[1]=Infinity;B[2]=-Infinity;B[3]=-Infinity;
    for(let r=0;r<rows;r++){
      const at=r*cols;
      for(let c=0;c<cols;c++){
        if(!(st[at+c]&2))continue;
        const s=slot[at+c];let e=c;
        while(e+1<cols&&(st[at+e+1]&2)&&(s+e+1-c)%Wc!==0)e++;
        if(rn>=PK_RUNS_MAX)return false;
        if(!R||R.length<6*(rn+1)){const g=new Int32Array(Math.max(96,R?R.length*2:0));if(R)g.set(R);R=this.pkRuns=g;}
        const a=6*rn++,x0=c*C,y0=r*C,x1=Math.min(this.w,(e+1)*C),y1=Math.min(this.h,(r+1)*C);
        R[a]=x0;R[a+1]=y0;R[a+2]=x1;R[a+3]=y1;R[a+4]=(s%Wc)*C;R[a+5]=Math.floor(s/Wc)*C;
        if(x0<B[0])B[0]=x0;if(y0<B[1])B[1]=y0;if(x1>B[2])B[2]=x1;if(y1>B[3])B[3]=y1;
        c=e;
      }
    }
    this.packWc=Wc;this.packRows=ra;this.packW=Wc*C;this.packH=ra*C;
    this.packN=rn;
    return true;
  }
  

  pkForceDiffers(FR,n){
    if(!this.pkPlanned)return false;
    const C=PK_CELL,cols=this.pkCols,rows=this.pkRows,cells=cols*rows,st=this.pkSt,dx=this.place.dx,dy=this.place.dy;
    if(PK_F.length<cells)PK_F=new Uint8Array(cells);
    const F=PK_F;F.fill(0,0,cells);
    for(let q=0;q<n;q++){
      const x0=FR[4*q]-dx,y0=FR[4*q+1]-dy,x1=FR[4*q+2]-dx,y1=FR[4*q+3]-dy;
      if(!(x1>0&&y1>0&&x0<this.w&&y0<this.h))continue;
      const c0=Math.max(0,Math.floor(x0/C)),c1=Math.min(cols-1,Math.floor((x1-1)/C)),r0=Math.max(0,Math.floor(y0/C)),r1=Math.min(rows-1,Math.floor((y1-1)/C));
      for(let r=r0;r<=r1;r++){const at=r*cols;for(let c=c0;c<=c1;c++)if(st[at+c]&1)F[at+c]=4;}
    }
    for(let q=0;q<cells;q++)if((st[q]&4)!==F[q])return true;
    return false;
  }
  



  _pkOp(bx0,by0,bx1,by1,comp,colour){
    const C=PK_CELL,cols=this.pkCols,st=this.pkSt;
    this.pkPn=0;this.pkWhole=false;
    if(colour===0)return 0;
    const c0=Math.max(0,Math.floor((bx0-1)/C)),c1=Math.min(cols-1,Math.floor((bx1+1)/C)),r0=Math.max(0,Math.floor((by0-1)/C)),r1=Math.min(this.pkRows-1,Math.floor((by1+1)/C));
    if(c1<c0||r1<r0)return 0;
    let any=false;
    for(let r=r0;r<=r1&&!any;r++){const at=r*cols;for(let c=c0;c<=c1;c++)if(st[at+c]&2){any=true;break;}}
    const out=comp===COMP_OUT;
    if(!any){if(out)return 0;this.pkWhole=true;return this.pkPn=1;}
    const wide=c1-c0+1,most=wide*(r1-r0+1);
    if(PK_P.length<7*most)PK_P=new Float64Array(7*Math.max(most,2*(PK_P.length/7)));
    if(PK_OA.length<wide){PK_OA=new Int32Array(2*wide);PK_OB=new Int32Array(2*wide);}
    const P=PK_P,slot=this.pkSlot,Wc=this.packWc;
    let n=0,open=PK_OA,on=0,next=PK_OB;
    for(let r=r0;r<=r1;r++){
      const at=r*cols,y0=r*C,y1=y0+C;
      let nn=0;
      for(let c=c0;c<=c1;c++){
        let e=c;
        if(st[at+c]&2){
          const s=slot[at+c];
          while(e<c1&&(st[at+e+1]&2)&&(s+e+1-c)%Wc!==0)e++;
          const p=7*n++;
          P[p]=c*C;P[p+1]=y0;P[p+2]=(e+1)*C;P[p+3]=y1;P[p+4]=(s%Wc-c)*C;P[p+5]=Math.floor(s/Wc)*C-y0;P[p+6]=1;
        }else{
          while(e<c1&&!(st[at+e+1]&2))e++;
          if(!out){
            let m=-1;
            for(let q=0;q<on;q++){const p=7*open[q];if(P[p]===c*C&&P[p+2]===(e+1)*C){m=open[q];break;}}
            if(m>=0)P[7*m+3]=y1;
            else{m=n++;const p=7*m;P[p]=c*C;P[p+1]=y0;P[p+2]=(e+1)*C;P[p+3]=y1;P[p+4]=0;P[p+5]=0;P[p+6]=0;}
            next[nn++]=m;
          }
        }
        c=e;
      }
      const t=open;open=next;next=t;on=nn;
    }
    return this.pkPn=n;
  }
  

  _pkSwap(){
    const S=this.pkS;
    let t=this.idx;this.idx=S.idx;S.idx=t;
    t=this.in;this.in=S.in;S.in=t;
    t=this.batches;this.batches=S.batches;S.batches=t;
    t=this.bn;this.bn=S.bn;S.bn=t;
    t=this.cur;this.cur=S.cur;S.cur=t;
  }
  

  _fix(base){
    const fx=this.fx;
    if(fx===0)return;
    const V=this.verts;
    if(fx===1){for(let v=0;v<4;v++){const p=(base+v)*VERT_FLOATS;gradVertex(V,p+7,V[p],V[p+1]);}return;}
    for(let v=0;v<4;v++){const p=(base+v)*VERT_FLOATS;V[p+7]=this.fxA;V[p+8]=this.fxB;V[p+9]=this.fxC;}
    this.esQuads.push(base);
  }
  


  _pkRect(X0,Y0,w,h,u0,v0,ku,kv,colour,clip){
    const K=this.pkKey;
    if(this.pkWhole){
      if(this.full||this.vn+4>this.pkCap){this._fullAt(K.i);return -1;}
      this._fix(this._rect1(this._batch1(K.variant,K.src,0,K.smooth,4,K.i),X0,Y0,w,h,u0,v0,ku,kv,colour,clip));
      return -1;
    }
    const P=PK_P,X1=X0+w,Y1=Y0+h,G=this.stage.subpixel,F=VERT_FLOATS;
    


    const fan=G<GRID_FINE&&this.fx!==2&&!(Number.isInteger(X0*G)&&Number.isInteger(Y0*G)&&Number.isInteger(X1*G)&&Number.isInteger(Y1*G));
    let src=false;
    for(let q=0;q<this.pkPn;q++){
      const p=7*q,x0=Math.max(X0,P[p]),y0=Math.max(Y0,P[p+1]),x1=Math.min(X1,P[p+2]),y1=Math.min(Y1,P[p+3]);
      if(!(x1>x0&&y1>y0))continue;
      if(fan&&!(x0===X0&&y0===Y0&&x1===X1&&y1===Y1)){
        if(!src){
          src=true;
          this._rectVerts(PK_SV,PK_SU,0,X0,Y0,w,h,u0,v0,ku,kv,colour,clip);
          for(let v=0;v<4;v++){
            if(this.fx===1)gradVertex(PK_SV,v*F+7,PK_SV[v*F],PK_SV[v*F+1]);
            PK_GX[v]=gridPut(PK_SV[v*F],G);PK_GY[v]=gridPut(PK_SV[v*F+1],G);
          }
        }
        if(!this._pkQuad(q,1,3))return -1;
        continue;
      }
      if(this.full||this.vn+4>this.pkCap){this._fullAt(K.i);return -1;}
      const iso=P[p+6]===1;
      if(iso)this._pkSwap();
      const base=this._rect1(this._batch1(K.variant,K.src,iso?K.comp:0,K.smooth,4,K.i),x0,y0,x1-x0,y1-y0,u0+(x0-X0)*ku,v0+(y0-Y0)*kv,ku,kv,colour,clip);
      this._fix(base);
      if(iso){
        const V=this.verts,dx=P[p+4],dy=P[p+5];
        for(let v=0;v<4;v++){const a=(base+v)*VERT_FLOATS;V[a]+=dx;V[a+1]+=dy;}
        this._pkSwap();this.pkCov+=(x1-x0)*(y1-y0);
      }
    }
    return -1;
  }
  

  _pkPoly(poly,n){
    const K=this.pkKey,S=POLY_FLOATS;
    if(this.pkWhole){
      if(this.full||this.vn+n>this.pkCap){this._fullAt(K.i);return;}
      this._poly1(this._batch1(K.variant,K.src,0,K.smooth,n,K.i),poly,n);
      return;
    }
    let bx=Infinity,by=Infinity,ex=-Infinity,ey=-Infinity;
    for(let v=0;v<n;v++){const x=poly[v*S],y=poly[v*S+1];if(x<bx)bx=x;if(x>ex)ex=x;if(y<by)by=y;if(y>ey)ey=y;}
    const P=PK_P,G=this.stage.subpixel,F=VERT_FLOATS;
    let src=false,qx=0;
    for(let q=0;q<this.pkPn;q++){
      const p=7*q,X0=P[p],Y0=P[p+1],X1=P[p+2],Y1=P[p+3];
      if(X1<=bx||X0>=ex||Y1<=by||Y0>=ey)continue;
      if(!(bx>=X0&&ex<=X1&&by>=Y0&&ey<=Y1)){
        

        if(!src){
          src=true;
          this._polyVerts(PK_SV,PK_SU,0,poly,n);
          for(let v=0;v<n;v++){PK_GX[v]=gridPut(PK_SV[v*F],G);PK_GY[v]=gridPut(PK_SV[v*F+1],G);}
          qx=n===4?pkQuadWay(PK_SV,PK_GX,PK_GY):0;
        }
        if(!(qx>0?this._pkQuad(q,qx,4-qx):this._pkFan(n,q)))return;
        continue;
      }
      if(this.full||this.vn+n>this.pkCap){this._fullAt(K.i);return;}
      const iso=P[p+6]===1;
      if(iso)this._pkSwap();
      const cur=this._batch1(K.variant,K.src,iso?K.comp:0,K.smooth,n,K.i),base=this.vn;
      this._poly1(cur,poly,n);
      if(iso){
        const V=this.verts,dx=P[p+4],dy=P[p+5];
        for(let v=0;v<n;v++){const a=(base+v)*F;V[a]+=dx;V[a+1]+=dy;}
        this._pkSwap();this.pkCov+=polyArea(poly,n);
      }
    }
  }
  





  _pkQuad(q,ix,iy){
    const K=this.pkKey,P=PK_P,F=VERT_FLOATS,SV=PK_SV,SU=PK_SU;
    const p=7*q,iso=P[p+6]===1,dx=iso?P[p+4]:0,dy=iso?P[p+5]:0;
    const xa=PK_GX[0],xb=PK_GX[ix],ya=PK_GY[0],yb=PK_GY[iy];
    if(xa===xb||ya===yb)return true;
    const x0=Math.max(Math.min(xa,xb),P[p]),x1=Math.min(Math.max(xa,xb),P[p+2]),y0=Math.max(Math.min(ya,yb),P[p+1]),y1=Math.min(Math.max(ya,yb),P[p+3]);
    if(!(x1>x0&&y1>y0))return true;
    if(this.full||this.vn+4>this.pkCap){this._fullAt(K.i);return false;}
    if(iso)this._pkSwap();
    const cur=this._batch1(K.variant,K.src,iso?K.comp:0,K.smooth,4,K.i),base=this.vn,V=this.verts,U=this.u32,I=this.idx;
    const a1=ix*F,a2=iy*F,kx=1/(xb-xa),ky=1/(yb-ya);
    for(let v=0;v<4;v++){
      const x=v===1||v===2?x1:x0,y=v>=2?y1:y0,o=(base+v)*F,tx=(x-xa)*kx,ty=(y-ya)*ky;
      for(let f=2;f<F;f++){const s=SV[f];V[o+f]=s+tx*(SV[a1+f]-s)+ty*(SV[a2+f]-s);}
      U[o+4]=SU[4];U[o+5]=SU[5];U[o+6]=SU[6];
      V[o]=x+dx;V[o+1]=y+dy;
    }
    I[this.in++]=base;I[this.in++]=base+1;I[this.in++]=base+2;I[this.in++]=base;I[this.in++]=base+2;I[this.in++]=base+3;
    this.vn+=4;cur.count+=6;
    if(iso){this._pkSwap();this.pkCov+=(x1-x0)*(y1-y0);}
    return true;
  }
  















  _pkFan(n,q){
    const K=this.pkKey,P=PK_P,F=VERT_FLOATS,SV=PK_SV,SU=PK_SU,GX=PK_GX,GY=PK_GY,T=PK_T,C=PK_CB,G=this.stage.subpixel;
    const p=7*q,X0=P[p],Y0=P[p+1],X1=P[p+2],Y1=P[p+3],iso=P[p+6]===1,dx=iso?P[p+4]:0,dy=iso?P[p+5]:0;
    const ax=GX[0],ay=GY[0];
    for(let i=1;i<n-1;i++){
      const bx=GX[i],by=GY[i],cx=GX[i+1],cy=GY[i+1],det=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);
      if(det===0)continue;
      if(Math.max(ax,bx,cx)<=X0||Math.min(ax,bx,cx)>=X1||Math.max(ay,by,cy)<=Y0||Math.min(ay,by,cy)>=Y1)continue;
      T[0]=ax;T[1]=ay;T[2]=bx;T[3]=by;T[4]=cx;T[5]=cy;
      let m=pkCut(T,3,PK_CA,0,X0-PK_ROOM,1);
      m=pkCut(PK_CA,m,C,0,X1+PK_ROOM,-1);
      m=pkCut(C,m,PK_CA,1,Y0-PK_ROOM,1);
      m=pkCut(PK_CA,m,C,1,Y1+PK_ROOM,-1);
      if(m<3)continue;
      if(this.full||this.vn+m>this.pkCap){this._fullAt(K.i);return false;}
      if(iso)this._pkSwap();
      const cur=this._batch1(K.variant,K.src,iso?K.comp:0,K.smooth,m,K.i),base=this.vn,V=this.verts,U=this.u32,I=this.idx;
      const a1=i*F,a2=a1+F,inv=1/det;
      let area=0;
      for(let v=0;v<m;v++){
        const x=gridPut(C[2*v],G),y=gridPut(C[2*v+1],G),o=(base+v)*F,w=(v+1)%m;
        const w1=((x-ax)*(cy-ay)-(cx-ax)*(y-ay))*inv,w2=((bx-ax)*(y-ay)-(x-ax)*(by-ay))*inv;
        for(let f=2;f<F;f++){const s=SV[f];V[o+f]=s+w1*(SV[a1+f]-s)+w2*(SV[a2+f]-s);}
        U[o+4]=SU[4];U[o+5]=SU[5];U[o+6]=SU[6];
        V[o]=x+dx;V[o+1]=y+dy;
        if(iso){
          
          const xa=Math.min(X1,Math.max(X0,C[2*v])),ya=Math.min(Y1,Math.max(Y0,C[2*v+1])),xb=Math.min(X1,Math.max(X0,C[2*w])),yb=Math.min(Y1,Math.max(Y0,C[2*w+1]));
          area+=xa*yb-xb*ya;
        }
      }
      for(let v=1;v<m-1;v++){I[this.in++]=base;I[this.in++]=base+v;I[this.in++]=base+v+1;}
      this.vn+=m;cur.count+=3*(m-2);
      if(iso){this._pkSwap();this.pkCov+=Math.abs(area)/2;}
    }
    return true;
  }
  


  _pkEnd(){
    const S=this.pkS,inA=this.in;
    this.isoFrom=this.bn;this.pkGen=(this.pkGen+1)|0;
    if(S.in>0){
      if(this.in+S.in>this.idx.length){const x=new Uint16Array(Math.max(this.idx.length*2,this.in+S.in));x.set(this.idx.subarray(0,this.in));this.idx=x;}
      this.idx.set(S.idx.subarray(0,S.in),this.in);
      for(let q=0;q<S.bn;q++){
        const b=S.batches[q],d=this.batches[this.bn]||(this.batches[this.bn]={src:null,comp:0,smooth:1,variant:0,start:0,count:0});
        d.src=b.src;d.comp=b.comp;d.smooth=b.smooth;d.variant=b.variant;d.start=b.start+inA;d.count=b.count;this.bn++;
      }
      this.in+=S.in;
    }
    for(let q=0;q<S.bn;q++)S.batches[q].src=null;
    S.in=0;S.bn=0;S.cur=null;this.cur=null;
    this.layFrom=this.bn;this.coverLay=0;
    const n=this.packN;
    if(n>0){
      
      const cur=this._batch1(V_COPY,this.rt&&this.rtPack?this.rt.source:this.stage.white,0,0,4*n,this.n);
      if(cur){
        const R=this.pkRuns,iw=1/this.packW,ih=1/this.packH,V=this.verts,U=this.u32,I=this.idx;
        for(let q=0;q<n;q++){
          const a=6*q,x0=R[a],y0=R[a+1],x1=R[a+2],y1=R[a+3],u0=R[a+4]*iw,v0=R[a+5]*ih,u1=(R[a+4]+x1-x0)*iw,v1=(R[a+5]+y1-y0)*ih,base=this.vn;
          for(let v=0;v<4;v++){
            const p=(base+v)*VERT_FLOATS,right=v===1||v===2,low=v>=2;
            V[p]=right?x1:x0;V[p+1]=low?y1:y0;V[p+2]=right?u1:u0;V[p+3]=low?v1:v0;U[p+4]=0xffffffff;U[p+5]=AXIS_SLOPES;U[p+6]=AXIS_SLOPES;
            V[p+7]=u0+0.5*iw;V[p+8]=v0+0.5*ih;V[p+9]=u1-0.5*iw;V[p+10]=v1-0.5*ih;
            V[p+11]=NO_EDGE;V[p+12]=NO_EDGE;V[p+13]=2*NO_EDGE;V[p+14]=2*NO_EDGE;
            V[p+15]=NO_EDGE;V[p+16]=NO_EDGE;V[p+17]=2*NO_EDGE;V[p+18]=2*NO_EDGE;
          }
          I[this.in++]=base;I[this.in++]=base+1;I[this.in++]=base+2;I[this.in++]=base;I[this.in++]=base+2;I[this.in++]=base+3;
          this.vn+=4;cur.count+=6;this.coverLay+=(x1-x0)*(y1-y0);
        }
      }
    }
    this.cur=null;
  }
  _room(n){
    if((this.vn+n)*VERT_FLOATS>this.verts.length){
      const v=new Float32Array(Math.max(this.verts.length*2,(this.vn+n)*VERT_FLOATS));v.set(this.verts);this.verts=v;this.u32=new Uint32Array(v.buffer);
    }
    if(this.in+3*n>this.idx.length){const x=new Uint16Array(Math.max(this.idx.length*2,this.in+3*n));x.set(this.idx);this.idx=x;}
  }
  _upload(P){
    if(!this.geom){
      this.vbuf=new P.Buffer({data:this.verts,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST,shrinkToFit:false});
      this.ibuf=new P.Buffer({data:this.idx,usage:P.BufferUsage.INDEX|P.BufferUsage.COPY_DST,shrinkToFit:false});
      this.geom=new P.Geometry({attributes:vertexLayout(P,this.vbuf),indexBuffer:this.ibuf,topology:'triangle-list'});
      return;
    }
    if(this.vbuf.data!==this.verts)this.vbuf.data=this.verts;else this.vbuf.update(this.vn*VERT_BYTES);
    if(this.ibuf.data!==this.idx)this.ibuf.data=this.idx;else this.ibuf.update(this.in*2);
  }
  





  isoBounds(){
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity,any=this.exotic===true;
    const o=this.ops;
    for(let i=0;i<this.n;i++){const k=i*OP_STRIDE;if(o[k+23]<=o[k+21]||o[k+24]<=o[k+22])continue;
      if(o[k+18]!==COMP_OUT)any=true;
      if(o[k+21]<x0)x0=o[k+21];if(o[k+22]<y0)y0=o[k+22];if(o[k+23]>x1)x1=o[k+23];if(o[k+24]>y1)y1=o[k+24];}
    this.isoAny=any;
    if(!(x1>x0&&y1>y0))return null;
    x0=Math.floor(x0);y0=Math.floor(y0);x1=Math.ceil(x1);y1=Math.ceil(y1);
    this.iso[0]=x0;this.iso[1]=y0;this.iso[2]=x1-x0;this.iso[3]=y1-y0;
    return this.iso;
  }
  












  isoCells(){
    this.isoN=0;
    const b=this.iso,W=b[2],H=b[3],C=ISO_CELL,cols=Math.ceil(W/C),rows=Math.ceil(H/C),cells=cols*rows;
    if(this.exotic||cells<ISO_CELLS_MIN||!(cells<=ISO_CELLS_MAX))return;
    if(ISO_GRID.length<cells)ISO_GRID=new Uint8Array(cells);
    if(ISO_COLS.length<cols)ISO_COLS=new Uint8Array(cols);
    if(ISO_ROWS.length<rows)ISO_ROWS=new Uint8Array(rows);
    const g=ISO_GRID,o=this.ops,bx=b[0],by=b[1],hasC=ISO_COLS,hasR=ISO_ROWS,S=ISO_STACK;
    g.fill(0,0,cells);
    for(let i=0;i<this.n;i++){
      const k=i*OP_STRIDE;if(o[k+23]<=o[k+21]||o[k+24]<=o[k+22]||o[k+18]===COMP_OUT)continue;
      const c0=Math.max(0,Math.floor((o[k+21]-1-bx)/C)),c1=Math.min(cols-1,Math.floor((o[k+23]+1-bx)/C));
      const r0=Math.max(0,Math.floor((o[k+22]-1-by)/C)),r1=Math.min(rows-1,Math.floor((o[k+24]+1-by)/C));
      for(let r=r0;r<=r1;r++)g.fill(1,r*cols+c0,r*cols+c1+1);
    }
    const R=this.isoRects||(this.isoRects=new Float32Array(4*ISO_RECTS_MAX));
    
    let n=0,area=0,sn=1;S[0]=0;S[1]=0;S[2]=cols-1;S[3]=rows-1;
    while(sn>0){
      sn--;
      let c0=S[4*sn],r0=S[4*sn+1],c1=S[4*sn+2],r1=S[4*sn+3];
      
      hasC.fill(0,c0,c1+1);hasR.fill(0,r0,r1+1);
      for(let r=r0;r<=r1;r++){const at=r*cols;for(let c=c0;c<=c1;c++)if(g[at+c]){hasC[c]=1;hasR[r]=1;}}
      while(c0<=c1&&!hasC[c0])c0++;
      if(c0>c1)continue;
      while(!hasC[c1])c1--;while(!hasR[r0])r0++;while(!hasR[r1])r1--;
      
      let gc=0,gcAt=0,gr=0,grAt=0;
      for(let c=c0,run=0;c<=c1;c++){if(hasC[c])run=0;else if(++run>gc){gc=run;gcAt=c-run+1;}}
      for(let r=r0,run=0;r<=r1;r++){if(hasR[r])run=0;else if(++run>gr){gr=run;grAt=r-run+1;}}
      const saveC=gc*(r1-r0+1)*C*C,saveR=gr*(c1-c0+1)*C*C;
      if(Math.max(saveC,saveR)>ISO_RECT_PX&&n+sn+2<=ISO_RECTS_MAX){
        if(saveC>=saveR){
          S[4*sn]=c0;S[4*sn+1]=r0;S[4*sn+2]=gcAt-1;S[4*sn+3]=r1;sn++;
          S[4*sn]=gcAt+gc;S[4*sn+1]=r0;S[4*sn+2]=c1;S[4*sn+3]=r1;sn++;
        }else{
          S[4*sn]=c0;S[4*sn+1]=r0;S[4*sn+2]=c1;S[4*sn+3]=grAt-1;sn++;
          S[4*sn]=c0;S[4*sn+1]=grAt+gr;S[4*sn+2]=c1;S[4*sn+3]=r1;sn++;
        }
        continue;
      }
      const x0=bx+c0*C,y0=by+r0*C,x1=Math.min(bx+W,bx+(c1+1)*C),y1=Math.min(by+H,by+(r1+1)*C);
      R[4*n]=x0;R[4*n+1]=y0;R[4*n+2]=x1;R[4*n+3]=y1;n++;area+=(x1-x0)*(y1-y0);
    }
    
    if(n===0||area+n*ISO_RECT_PX>ISO_FULL*W*H)return;
    this.isoN=n;
  }
  dispose(){
    this.ref.layer=null;
    if(RECT_CALLS.snapL===this)RECT_CALLS.snapL=null;
    this.unshadow();
    if(this.parts.length||this.partsWas.length)this.stage.textures?.partsOff(this);
    try{this.geom?.destroy(true);}catch(_){}
    if(this.lr){try{this.lr.geom?.destroy(true);}catch(_){}this.lr=null;}
    if(this.rt){this.stage.unbind?.(this.rt.source);try{this.rt.destroy(true);}catch(_){}}
    this.geom=this.vbuf=this.ibuf=this.rt=null;
    for(const c of this.hatches)this.stage.textures?.release(c);
    if(this.whole)this.stage.textures?.release(this.whole);
    this.hatches.length=0;this.whole=null;this.masks.clear();
    this.srcs.length=0;this.clips.length=0;this.aux.length=0;this.n=0;
    this.shelfMarks=null;this.usesMask=false;
    this._esDrop();
  }
  _esDrop(){
    const s=this.esSrc,st=this.stage;
    if(s){st.unbind?.(s);try{s.destroy();}catch(_){}st.esBytes-=s.width*s.height*16;st.textures?.account?.('edgesum',st.esBytes);}
    this.esSrc=null;this.es=null;this.esN=0;this.esQuads.length=0;
    this.esUp=null;this.esUpN=0;this.esNew=false;
  }
  


  _edgeSum(i,clip){
    const o=this.ops,k=i*OP_STRIDE,X=this.xo,j=i*XS;
    if(X[j+14]===1||clipIsCell(clip))return false;
    const bx0=o[k+21],by0=o[k+22],bw=o[k+23]-bx0,bh=o[k+24]-by0;
    if(!(bw>0&&bh>0))return true;
    if(bw*bh>CELL_WHOLE||bh>WHOLE_ROWS||bw>=CELL_PACK)return this._bands(i,clip,bx0,by0,bw,bh);
    const base=X[j],np=X[j+1],sub0=X[j+2],ns=X[j+3];
    let P=this.pts,pb=base,pn=np,S=this.subs,sb=sub0,sn=ns,odd=X[j+4]===RULE_EVENODD,tx0=bx0,ty0=by0,w=bw,h=bh;
    if(X[j+5]===1){
      
      if(2*np>EDGESUM_MAX)return this._bands(i,clip,bx0,by0,bw,bh);
      const out=strokeOutline(P,base,np,S,this.cls,sub0,ns,o[k+2],o[k+3],o[k+4],o[k+5],o[k+6],o[k+7],X[j+6],X[j+7],X[j+8],X[j+9],this.dashes,X[j+10],X[j+11],X[j+12]);
      P=out.pts;pb=0;pn=out.np;S=out.sub;sb=0;sn=out.ns;odd=false;
      tx0=Math.max(bx0,Math.floor(out.x0));ty0=Math.max(by0,Math.floor(out.y0));
      w=Math.min(bx0+bw,Math.ceil(out.x1))-tx0;h=Math.min(by0+bh,Math.ceil(out.y1))-ty0;
      if(!(w>0&&h>0))return true;
    }
    if(pn<3)return true;
    

    let T=this.es,n=this.esN;
    if(!T||4*(n+pn)>T.length){
      const t=new Float32Array(Math.max(T?2*T.length:0,Math.ceil((n+pn)/EDGE_W)*4*EDGE_W));
      if(T)t.set(T.subarray(0,4*n));this.es=T=t;
    }
    const start=n;
    for(let si=0;si<sn;si++){
      const first=pb+S[sb+si],end=pb+(si+1<sn?S[sb+si+1]:pn);
      if(end-first<3)continue;
      let px=P[2*(end-1)]-tx0,py=P[2*(end-1)+1]-ty0;
      for(let q=first;q<end;q++){
        const x=P[2*q]-tx0,y=P[2*q+1]-ty0;
        if(y!==py){
          if(n-start>=EDGESUM_MAX){this.esN=start;return this._bands(i,clip,bx0,by0,bw,bh);}
          T[4*n]=px;T[4*n+1]=py;T[4*n+2]=x;T[4*n+3]=y;n++;
        }
        px=x;py=y;
      }
    }
    if(n===start)return true;
    this.esN=n;
    if(!this.esSrc)this._esTable(T.length/(4*EDGE_W));
    const cur=this._batch(V_EDGESUM,this.esSrc,o[k+18],0,4,i);
    if(!cur){this.esN=start;return true;}
    
    const cnt=odd?start-n:n-start,size=w+CELL_PACK*h;
    this.fx=2;this.fxA=start;this.fxB=cnt;this.fxC=size;
    const vb=this._rect(cur,tx0,ty0,w,h,0,0,1,1,o[k+17]>>>0,clip),V=this.verts;
    this.fx=0;
    if(vb>=0){
      for(let v=0;v<4;v++){const p=(vb+v)*VERT_FLOATS;V[p+7]=start;V[p+8]=cnt;V[p+9]=size;}
      this.esQuads.push(vb);
    }
    this.stage.stats.edgeSum++;
    return true;
  }
  
  _bands(i,clip,bx0,by0,bw,bh){
    if(EDGESUM_FORCE==='small')return false;
    const st=this.stage,o=this.ops,k=i*OP_STRIDE;
    const key=shapeKey(this,i,8,null);
    const C=st.bandCache||(st.bandCache=new Map());
    let e=C.get(key);
    if(e===undefined){
      


      const A=st.bandOnce===false?null:bandArena(st),s=A?A.R.get(key):undefined;
      if(s!==undefined){
        if(A.M[s*BAND_SLOT+9]===0){A.M[s*BAND_SLOT+9]=1;e=bandAt(A,s);}
        else{e=bandOwn(A,s);A.R.delete(key);}
      }else{
        st.stats.bandsMade++;
        e=bandsOf(this,i,bx0,by0,bw,bh,A===null);
        if(e===BANDS_ONCE&&!bandNote(A,key,e))e=bandsKept(e);
      }
      if(e!==BANDS_ONCE){
        if(C.size>=BAND_KEEP||st.bandFloats>=BAND_FLOATS){C.clear();st.bandFloats=0;}
        C.set(key,e);if(e)st.bandFloats=(st.bandFloats||0)+(e.T?e.T.length:0)+(e.B?e.B.length:0);
      }
    }
    if(e===null)return false;
    if(e.nb===0)return true;
    let T=this.es,n=this.esN;
    if(!T||4*(n+e.n)>T.length){
      const t=new Float32Array(Math.max(T?2*T.length:0,Math.ceil((n+e.n)/EDGE_W)*4*EDGE_W));
      if(T)t.set(T.subarray(0,4*n));this.es=T=t;
    }
    if(!this.esSrc)this._esTable(T.length/(4*EDGE_W));
    const cur=this._batch(V_EDGESUM,this.esSrc,o[k+18],0,4*e.nb,i);
    if(!cur)return true;
    const once=e===BANDS_ONCE,b0=once?e.b0:0;
    if(once){const OT=e.T,t0=e.t0;for(let q=0,m=4*e.n,at=4*n;q<m;q++)T[at+q]=OT[t0+q];}
    else T.set(e.T,4*n);
    this.esN=n+e.n;
    const tx0=bx0+e.ox,ty0=by0+e.oy,size=e.w+CELL_PACK*e.h,colour=o[k+17]>>>0,V=this.verts,B=e.B;
    for(let q=0;q<e.nb;q++){
      const a=b0+6*q,qx=B[a],qy=B[a+1],qw=B[a+2],qh=B[a+3];
      const cnt=e.odd?-B[a+5]:B[a+5];
      this.fx=2;this.fxA=n+B[a+4];this.fxB=cnt;this.fxC=size;
      const vb=this._rect(cur,tx0+qx,ty0+qy,qw,qh,qx,qy,1,1,colour,clip);
      if(vb>=0){
        for(let v=0;v<4;v++){const p=(vb+v)*VERT_FLOATS;V[p+7]=n+B[a+4];V[p+8]=cnt;V[p+9]=size;}
        this.esQuads.push(vb);
      }
    }
    this.fx=0;
    st.stats.bands++;st.stats.bandQuads+=e.nb;
    return true;
  }
  
  _esTable(rows){
    const st=this.stage,old=this.esSrc;
    const src=new st.P.BufferImageSource({resource:this.es,width:EDGE_W,height:rows,format:'rgba32float',
      alphaMode:'no-premultiply-alpha',scaleMode:'nearest',addressMode:'clamp-to-edge',autoGenerateMipmaps:false});
    if(old){
      for(let q=0;q<this.bn;q++)if(this.batches[q].src===old)this.batches[q].src=src;
      
      {const S=this.pkS;for(let q=0;q<S.bn;q++)if(S.batches[q].src===old)S.batches[q].src=src;}
      st.unbind?.(old);try{old.destroy();}catch(_){}st.esBytes-=old.width*old.height*16;
    }
    this.esSrc=src;this.esNew=true;st.esBytes+=EDGE_W*rows*16;st.textures?.account?.('edgesum',st.esBytes);
  }
  



















  _esEnd(){
    if(!this.esN){if(this.esSrc)this._esDrop();return;}
    const rows=this.es.length/(4*EDGE_W),T=this.es,n=4*this.esN,st=this.stage;
    if(this.esSrc.height!==rows||this.esSrc.resource!==T)this._esTable(rows);
    let U=this.esUp;
    if(this.esNew||!U||U.length!==T.length){
      
      const made=this.esNew;
      this.esNew=false;
      if(!U||U.length!==T.length)U=this.esUp=new Float32Array(T.length);
      if(!made)this.esSrc.update();
      U.set(n===T.length?T:T.subarray(0,n));this.esUpN=n;
      st.stats.esSent++;st.stats.esBytes+=4*T.length;
    }else{
      
      const m=Math.min(n,this.esUpN);
      let a=0;
      while(a<m&&T[a]===U[a])a++;
      if(a===n)st.stats.esHeld++;
      else{
        let z=n;
        if(n<=this.esUpN)while(z>a+1&&T[z-1]===U[z-1])z--;
        const lo=a>>2,hi=(z+3)>>2;
        this.esSrc.update(lo,hi);
        U.set(T.subarray(4*lo,4*hi),4*lo);
        st.stats.esSent++;st.stats.esBytes+=16*(hi-lo);
      }
      



      this.esUpN=n;
    }
    const V=this.verts,ih=1/rows;
    for(const vb of this.esQuads)for(let v=0;v<4;v++)V[(vb+v)*VERT_FLOATS+10]=ih;
  }
}

function polyArea(p,n){let s=0;for(let j=0;j<n;j++){const a=j*POLY_FLOATS,c=((j+1)%n)*POLY_FLOATS;s+=p[a]*p[c+1]-p[c]*p[a+1];}return Math.abs(s)/2;}
const Q=new Float64Array(4*POLY_FLOATS),QA=new Float64Array(POLY_FLOATS*(4+CLIP_MAX+8)),QB=new Float64Array(POLY_FLOATS*(4+CLIP_MAX+8));
const QC=new Float64Array(POLY_FLOATS*(4+CLIP_MAX+16)),QD=new Float64Array(POLY_FLOATS*(4+CLIP_MAX+16));






const PK_ROOM=0.25,PK_NEAR=0.125;
function pkCut(src,n,dst,way,line,sign){
  let m=0;
  for(let i=0;i<n;i++){
    const j=i+1===n?0:i+1,pi=2*i,pj=2*j;
    let si=sign*(src[pi+way]-line),sj=sign*(src[pj+way]-line);
    if(si<PK_NEAR&&si>-PK_NEAR)si=0;
    if(sj<PK_NEAR&&sj>-PK_NEAR)sj=0;
    if(si>=0){dst[2*m]=src[pi];dst[2*m+1]=src[pi+1];m++;}
    if((si>=0)!==(sj>=0)&&si!==0&&sj!==0){
      const t=si/(si-sj),o=1-way;
      dst[2*m+way]=line;dst[2*m+o]=src[pi+o]+(src[pj+o]-src[pi+o])*t;m++;
    }
  }
  return m;
}




function pkQuadWay(V,GX,GY){
  let ix=0;
  if(GY[0]===GY[1]&&GX[1]===GX[2]&&GY[2]===GY[3]&&GX[3]===GX[0])ix=1;
  else if(GX[0]===GX[1]&&GY[1]===GY[2]&&GX[2]===GX[3]&&GY[3]===GY[0])ix=3;
  else return 0;
  const F=VERT_FLOATS;
  for(let f=2;f<F;f++){
    if(f>=4&&f<=6)continue;
    const a=V[f],b=V[F+f],c=V[2*F+f],d=V[3*F+f];
    if(Math.abs(a+c-b-d)>1e-5*(Math.abs(a)+Math.abs(b)+Math.abs(c)+Math.abs(d))+1e-9)return 0;
  }
  return ix;
}
const PK_SV=new Float32Array(VERT_FLOATS*(4+CLIP_MAX+24)),PK_SU=new Uint32Array(PK_SV.buffer);
const PK_GX=new Float64Array(4+CLIP_MAX+24),PK_GY=new Float64Array(4+CLIP_MAX+24),PK_T=new Float64Array(6),PK_CA=new Float64Array(16),PK_CB=new Float64Array(16);

const EMIT={colour:0,slopes:0,cf:null,cx0:0,cy0:0,cx1:0,cy1:0,Ws:0,Ht:0,variant:0,grad:null,mu:0,mv:0,ku:0,kv:0,mx:0,my:0};


class GpuSurface{
  constructor(stage,options){
    this.stage=stage;this.kind='gpu';
    this.root=options.root;this.host=options.host||options.root;
    this.strict=options.strict===true;
    this.layers=[];this.bands=[];this.sheets=new Set();this.disposed=false;this.keeps=null;
    this.hostX=0;this.hostY=0;this.stageX=0;this.stageY=0;this.snapK=0;this.measuredRoot=null;this.rootBox=false;this.zoom=1;
    
    this.deckZ=0;
    
    const sc=typeof options.scale==='number'?options.scale:NaN;
    this.scale=Number.isFinite(sc)?Math.min(1,Math.max(SCALE_MIN,sc)):stage.answerScale||1;
    this.step=typeof options.step==='string'?options.step:stage.answerStep||'';
    
    this.dens=1;
    
    this.celebrations=typeof options.celebrate==='boolean'?options.celebrate:celebrationsOn(undefined)===true;
    

    this.showOn=showFlags();this.showTold=null;
    
    this.trickOn=trickLooksOn()===true;
    
    this.trickLive=false;
    



    this.stormCap=typeof options.storm==='string'?(STORM_CAPS.includes(options.storm)?options.storm:''):stage.stCap||'';
    this.stormOn=stormOn()===true&&this.stormCap!=='off';this.stormFull=true;this.stormHalf=false;
  }
  context(canvas,attrs){
    if(this.disposed)return canvas.getContext('2d',attrs);
    const known=canvas.__hrLayer;
    if(known&&known.surface===this)return known.painter;
    const layer=new Layer(this,canvas,attrs);
    this.layers.push(layer);
    this.stage.layersChanged();
    return layer.painter;
  }
  offscreen(w,h){return versionedCanvas(w,h);}
  





  deckPath(){const D=this.disposed?null:this.stage.deck;return D?D.path:'';}
  deck(z){
    const D=this.disposed?null:this.stage.deck;
    if(!D)return '';
    const n=Number.isFinite(z)&&z>=1?Math.floor(z):DECK_Z;
    if(this.deckZ!==n){
      this.deckZ=n;
      if(this.stage.active===this){this.stage._deckPlace(this);this.stage.layersChanged();}
    }
    return D.path;
  }
  deckInfo(){
    const D=this.disposed||!(this.deckZ>0)?null:this.stage.deck;
    if(!D)return null;
    
    const i=this.stage.deckInfo();
    return {path:D.path,copies:D.copies,reads:i.reads,patches:i.patches,patchPx:i.patchPx,stripBytes:i.stripBytes,fulls:i.fulls,dropped:i.dropped,boxes:i.boxes,boxPx:i.boxPx,lates:i.lates,ms:i.ms};
  }
  
  band(name,z=7){
    const c=document.createElement('canvas');
    c.className='gpu-band gpu-band-'+String(name||'band');
    c.setAttribute('aria-hidden','true');
    c.style.cssText='position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:'+(z|0)+';visibility:hidden;';
    if(this.disposed)return c;
    (this.host||this.root).appendChild(c);
    this.bands.push(c);
    return c;
  }
  







  sheet(url,options){
    if(this.disposed)return null;
    const h=this.stage.textures.sheet(this,url,options);
    if(h)this.sheets.add(h);
    return h;
  }
  




  linkRate(){
    if(this.disposed)return 0;
    try{const r=linkRate();return r>0&&Number.isFinite(r)?r:0;}catch(error){this.stage._fault(error);return 0;}
  }
  


  keep(urls,matchCache=false){
    this.matchCache=matchCache===true;
    if(this.disposed)return;
    try{
      this.keeps=new Set(Array.isArray(urls)?urls.filter(u=>typeof u==='string'&&u):[]);
      this.stage.textures?._sweepSoon();
    }catch(error){this.stage._fault(error);}
  }
  



  frameCopies(sheet,frames){
    if(this.disposed)return null;
    return this.stage.textures.frameCopies.hold(this,sheet,frames);
  }
  frameCopy(sheet,i){
    if(this.disposed||!(sheet instanceof SheetHandle))return null;
    return this.stage.textures.frameCopies.get(sheet,i);
  }
  release(img){
    if(img instanceof SheetHandle){img.release();return;}
    if(img instanceof Pic)return;
    this.stage.textures?.release(img);
  }
  



  byParts(img){
    if(!(typeof ImageBitmap!=='undefined'&&img instanceof ImageBitmap)&&!(typeof HTMLImageElement!=='undefined'&&img instanceof HTMLImageElement))return;
    if(BY_PARTS.has(img)||PARTS_LEFT.has(img))return;
    BY_PARTS.add(img);
    this.stage.textures?.byParts(img);
  }
  
  can(name){return PAINTER_DRAWS.has(String(name));}
  





  animate(keyframes,options){
    const c=this.stage.canvas;
    if(this.disposed||this.stage.active!==this||!c||typeof c.animate!=='function')return null;
    
    const D=this.deckZ>0?this.stage.deck:null;
    if(D&&D.el.isConnected&&typeof D.el.animate==='function'){try{D.el.animate(keyframes,options);}catch(error){this.stage._fault(error);}}
    
    if(D&&D.patch){try{D.patch.shake(keyframes,options);}catch(error){this.stage._fault(error);}}
    try{return c.animate(keyframes,options);}catch(error){this.stage._fault(error);return null;}
  }
  




  celebrate(kind,at){
    
    if(!this.disposed&&this.showOn&&this.showOn.mood&&this.stage.active===this)try{this.stage.showMoment(this,kind,at);}catch(error){this.stage._fault(error);}
    if(this.disposed||!this.celebrations||this.stage.active!==this)return false;
    try{return this.stage.celebrate(this,kind,at)===true;}catch(error){this.stage._fault(error);return false;}
  }
  



  storm(o){
    if(this.disposed||!this.stormOn||this.stage.active!==this)return false;
    try{return this.stage.storm(this,o)||false;}catch(error){this.stage._fault(error);return false;}
  }
  

  stormStep(full,half){this.stormFull=full!==false;this.stormHalf=half===true;return this.stormOn;}
  

  celebrateSoon(kind){
    if(this.disposed||!this.celebrations||this.stage.active!==this)return false;
    try{return this.stage.celebrateSoon(this,kind)===true;}catch(error){this.stage._fault(error);return false;}
  }
  





  showLights(o){
    if(this.disposed||!this.showOn||!o||typeof o!=='object')return false;
    try{return this.stage.showTell(this,o)===true;}catch(error){this.stage._fault(error);return false;}
  }
  

  showGlint(i){
    if(this.disposed||!this.showOn||!this.showOn.sheen)return false;
    try{return this.stage.showGlint(this,i)===true;}catch(error){this.stage._fault(error);return false;}
  }
  





  trickLooks(list,step){
    if(this.disposed||!this.trickOn||this.stage.active!==this){this.trickLive=false;return false;}
    let ok=false;try{ok=this.stage.trickTell(this,list,step)===true;}catch(error){this.stage._fault(error);ok=false;}
    this.trickLive=ok&&Array.isArray(list)&&list.length>0;
    return ok;
  }
  
  abilityReady(){
    const s=this.stage;
    return !this.disposed&&s.active===this&&!!s.abilities&&!s.lost&&!s.fallen;
  }
  get abilityLive(){return this.abilityReady()&&this.stage.abilities.active;}
  abilityFrame(list,step){
    if(!this.abilityReady())return false;
    const s=this.stage;
    try{s.abilities.tell(this,list,step);s.invalidate();return true;}
    catch(error){s.abilities.release();s.abilities=null;s._fault(error);return false;}
  }
  activate(){this.stage.attach(this);}
  



  density(share){
    if(this.disposed)return 0;
    const s=Number(share);this.dens=s>0&&s<1?s:1;
    if(this.stage.active===this)this.stage._densityTo(this.dens);
    return this.stage.densityFor(this.dens);
  }
  densityFor(share){return this.disposed?0:this.stage.densityFor(share);}
  dispose(){
    if(this.disposed)return;this.disposed=true;
    for(const l of this.layers)l.dispose();
    this.layers.length=0;
    for(const h of [...this.sheets])h.release();
    for(const b of this.bands)try{b.remove();}catch(_){}
    this.bands.length=0;
    this.stage.surfaceGone(this);
    this.stage.textures?.surfaceOff(this);
    

    this.root=this.host=this.measuredRoot=null;
    this.keeps=this.showTold=null;
  }
}








































const CEL_SHAPE=Object.freeze({STAR:1,CONFETTI:2,COIN:3,STREAK:4,RING:5});

const CEL_PRESETS=Object.freeze({
  confetti:{n:[500,600],shape:CEL_SHAPE.CONFETTI,angle:-Math.PI/2,spread:0.55,speed:[420,880],gravity:[260,340],drag:[1.3,1.9],
    life:[3.2,4.6],size:[3.2,5.2],sizeEnd:1,spin:[-6,6],flip:[5,12],sway:[6,16],
    colors:[0xff5a7a,0xffd34d,0x5ad1ff,0x9dff6a,0xc27bff,0xffffff]},
  sparkles:{n:[60,80],shape:CEL_SHAPE.STAR,spread:Math.PI,speed:[40,220],gravity:[40,90],drag:[1.5,2.5],life:[0.7,1.4],
    size:[5,11],sizeEnd:0.2,spin:[-2,2],colors:[0xfff3c4,0xffe08a,0xffffff]},
  coins:{n:[40,52],shape:CEL_SHAPE.COIN,angle:-Math.PI/2,spread:0.7,speed:[380,620],gravity:[900,1100],drag:[0.2,0.4],
    life:[1.3,1.8],size:[6,8],sizeEnd:1,spin:[0,0],flip:[8,16],colors:[0xffc63a]},
  sparks:{n:[70,90],shape:CEL_SHAPE.STREAK,spread:Math.PI,speed:[260,720],gravity:[300,500],drag:[2.2,3.2],life:[0.45,0.9],
    size:[4,6],sizeEnd:0.3,stretch:0.012,colors:[0xfff1b0,0xffb347,0xffffff]},
  ring:{n:1,shape:CEL_SHAPE.RING,spread:0,speed:0,life:0.55,size:[10,10],sizeEnd:16,colors:[0xfff4d8],alpha:0.85},
});

const CEL_HALO=Object.freeze([1.15,8.5]);

const CEL_RIPPLE=Object.freeze({strength:0.04,speed:0.95,life:0.85,width:0.035});
const CEL_PUNCH=Object.freeze({strength:0.55,life:0.32});
const CEL_FLASH=Object.freeze({color:0xfff4dc,amount:0.18,life:0.2});


const CEL_SOON_MS=1000;

const CEL_CORNER=Object.freeze({x:0.04,up:140,angle:[-1.12,-2.02],box:[10,40]});




const CEL_VERTEX=`in vec2 aCorner;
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
  float shape=aD.w;
  float life=aA.w;
  float age=uClock.x-aA.z;
  if(age<0.0||age>life){gl_Position=vec4(2.0,2.0,2.0,1.0);vUV=vec2(0.0);vColor=vec4(0.0);vShape=vec4(0.0);
#ifdef HALO
    vHalo=vec4(0.0);
#endif
    return;}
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
    c=vec2(c.x*size*flip,c.y*size);
  }
  vUV=aCorner;
#ifdef HALO
  {
    vec2 h=max(hw*uClock.z,vec2(0.001));
    float sg=uHalo.y;
    vec2 gr=vec2(1.0);
    if(shape>4.5){
      float st2=(sg/h.x)*(sg/h.x)+0.0061728;
      vHalo=vec4(uHalo.x*sqrt(0.0061728/st2),0.5/st2,0.5/st2,0.8);
      gr=vec2(max(1.0,0.8+3.0*sqrt(st2)));
    }else{
      float E=1.5;float mx=0.2639;vec2 vr=vec2(0.1609,0.2);
      if(shape<1.5){float kk=0.175*h.x;E=0.845*(0.2244+4.0*(1.0-exp(-kk))/max(kk,0.001));vr=vec2(0.055+0.4/(kk+1.3));mx=0.0;}
      vec2 s2=(sg/h)*(sg/h)+vr;
      vHalo=vec4(uHalo.x*E/(6.2831853*sqrt(s2.x*s2.y)),0.5/s2.x,0.5/s2.y,mx);
      gr=max(vec2(1.0),vec2(abs(mx),0.0)+3.0*sqrt(s2));
    }
    c*=gr;
    vUV=aCorner*gr;
  }
#endif
  p+=ax*c.x+ay*c.y;
  mat3 mt=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((mt*vec3(p,1.0)).xy,0.0,1.0);
  float fade=smoothstep(0.0,0.06,u)*(1.0-smoothstep(0.72,1.0,u));
  float a=aColor.a*fade;
  vColor=vec4(aColor.rgb*a,a);
  vShape=vec4(shape,size*uClock.z,shade,seed);
}`;

const CEL_FRAGMENT=`in vec2 vUV;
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
  if(s<1.5){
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
  }else{
    float x=(length(q)-0.8)*9.0;
    a=exp(-x*x);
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








const CEL_PASS_VERTEX=`in vec2 aPos;
uniform vec4 uPass;
out vec2 vUV;
void main(void){
  vUV=aPos;
  vec2 c=aPos*2.0-1.0;
  gl_Position=vec4(c.x,c.y*uPass.x,0.0,1.0);
}`;
const CEL_POST_FRAGMENT=`in vec2 vUV;
uniform sampler2D uTexture;
uniform vec4 uFx;
uniform vec4 uFlash;
uniform vec4 uRip0;
uniform vec4 uRip1;
uniform vec4 uShape;
vec2 ripple(vec2 uv,vec4 R,inout float glint){
  if(R.w<=0.0)return vec2(0.0);
  vec2 d=(uv-R.xy)*vec2(uShape.x,1.0);
  float r=length(d);
  float x=(r-R.z)/uShape.y;
  if(abs(x)>4.0)return vec2(0.0);
  float band=exp(-x*x);
  glint+=band*R.w*6.0;
  vec2 n=r>0.0001?d/r:vec2(0.0);
  return n*(-x*band*R.w)/vec2(uShape.x,1.0);
}
void main(void){
  vec2 uv=vUV;
  float glint=0.0;
  uv+=ripple(vUV,uRip0,glint);
  uv+=ripple(vUV,uRip1,glint);
#ifdef ZOOM
  vec2 dz=(uv-uShape.zw)*uFx.z*0.012;
  vec4 c=vec4(0.0);
  for(int i=0;i<10;i++){c+=texture(uTexture,uv-dz*float(i));}
  c*=0.1;
#else
  vec4 c=texture(uTexture,uv);
#endif
  vec3 col=c.rgb+vec3(glint*0.35)+uFlash.rgb*uFx.y;
  finalColor=vec4(col,1.0);
}`;


const CEL_KO_WAYS=Object.freeze(['full','light','flash']);
const CEL_LIGHT=Object.freeze({step:2,cut:0.5});
function celKoWay(){const w=globalThis.__PARK_CEL_KO__;return CEL_KO_WAYS.includes(w)?w:'flash';}






const CEL_POST_LIGHT=`#ifdef GL_FRAGMENT_PRECISION_HIGH
#define HP highp
#else
#define HP mediump
#endif
in HP vec2 vUV;
uniform sampler2D uTexture;
uniform vec4 uFx;
uniform vec4 uFlash;
uniform HP vec4 uRip0;
uniform HP vec4 uRip1;
uniform HP vec4 uShape;
uniform HP vec4 uZoom;
HP vec2 ripple(HP vec2 uv,HP vec4 R,inout float glint){
  if(R.w<=0.0)return vec2(0.0);
  HP vec2 d=(uv-R.xy)*vec2(uShape.x,1.0);
  HP float r=length(d);
  HP float x=(r-R.z)/uShape.y;
  if(abs(x)>3.5)return vec2(0.0);
  HP float band=exp(-x*x);
  glint+=band*R.w*6.0;
  HP vec2 n=r>0.0001?d/r:vec2(0.0);
  return n*(-x*band*R.w)/vec2(uShape.x,1.0);
}
void main(void){
  HP vec2 uv=vUV;
  float glint=0.0;
  uv+=ripple(vUV,uRip0,glint);
  uv+=ripple(vUV,uRip1,glint);
#ifdef ZOOM
  HP vec2 dz=(uv-uShape.zw)*uFx.z*0.012;
  HP float span=length(dz*uZoom.yz)*9.0;
  int n=int(clamp(ceil(span/uZoom.x)+1.0,2.0,10.0));
  HP vec2 st=dz*(9.0/float(n-1));
  vec4 c=vec4(0.0);
  for(int i=0;i<10;i++){if(i>=n)break;c+=texture(uTexture,uv-st*float(i));}
  c/=float(n);
#else
  vec4 c=texture(uTexture,uv);
#endif
  vec3 col=c.rgb+vec3(glint*0.35)+uFlash.rgb*uFx.y;
  finalColor=vec4(col,1.0);
}`;


const CEL_FLASH_FRAGMENT=`uniform vec4 uFlashAdd;
void main(void){
  finalColor=vec4(uFlashAdd.rgb*uFlashAdd.a,0.0);
}`;

function celRng(seed){let s=seed>>>0||1;return ()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
const celSpan=(r,v)=>Array.isArray(v)?v[0]+(v[1]-v[0])*r():(v||0);

function celRgba(hex,a){
  const A=Math.max(0,Math.min(255,Math.round((a??1)*255)));
  return (((A<<24)>>>0)|((hex&255)<<16)|(hex&0xff00)|((hex>>16)&255))>>>0;
}
const CEL_FLOATS=17,CEL_BYTES=CEL_FLOATS*4;



class CelParticles{
  constructor(cel,o){
    const P=cel.P;
    this.cel=cel;this.blend=o.blend;
    this.instanced=cel.instancing;
    this.capacity=o.capacity;
    this.random=celRng(o.seed);
    this.next=0;this.used=0;this.lastEnd=-1;this.dirtyLo=Infinity;this.dirtyHi=-1;
    const per=this.instanced?1:4,fl=this.instanced?CEL_FLOATS:CEL_FLOATS+2;
    this.data=new Float32Array(this.capacity*per*fl);
    this.u32=new Uint32Array(this.data.buffer);
    this.bytes=this.data.byteLength;
    this.buf=new P.Buffer({data:this.data,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    const st=this.instanced?CEL_BYTES:CEL_BYTES+8,ins=this.instanced,off=ins?0:8;
    const at=(offset,format)=>({buffer:this.buf,format,stride:st,offset:off+offset,instance:ins});
    const attributes={aA:at(0,'float32x4'),aB:at(16,'float32x4'),aC:at(32,'float32x4'),aD:at(48,'float32x4'),aColor:at(64,'unorm8x4')};
    if(ins){
      this.corner=new P.Buffer({data:new Float32Array([-1,-1,1,-1,1,1,-1,1]),usage:P.BufferUsage.VERTEX});
      attributes.aCorner={buffer:this.corner,format:'float32x2'};
      this.geom=new P.Geometry({attributes,indexBuffer:cel.quadIdx,topology:'triangle-list',instanceCount:1});
    }else{
      attributes.aCorner={buffer:this.buf,format:'float32x2',stride:st,offset:0};
      const idx=new Uint16Array(this.capacity*6);
      for(let i=0;i<this.capacity;i++){const v=i*4,k=i*6;idx[k]=v;idx[k+1]=v+1;idx[k+2]=v+2;idx[k+3]=v;idx[k+4]=v+2;idx[k+5]=v+3;}
      this.idx=new P.Buffer({data:idx,usage:P.BufferUsage.INDEX});
      this.bytes+=idx.byteLength;
      this.geom=new P.Geometry({attributes,indexBuffer:this.idx,topology:'triangle-list'});
    }
    this.clock=new P.UniformGroup({uClock:{value:new Float32Array([0,1,1,1]),type:'vec4<f32>'}});
    const res={localUniforms:cel.local,clock:this.clock};
    if(o.halo){res.halo=new P.UniformGroup({uHalo:{value:new Float32Array([o.halo[0],o.halo[1],0,0]),type:'vec4<f32>'}});}
    this.shader=new P.Shader({glProgram:o.halo?cel.programs.halo:cel.programs.plain,resources:res});
  }
  live(now){return this.used>0&&now<=this.lastEnd;}
  _write(slot,x,y,t0,life,vx,vy,g,drag,s0,s1,a0,spin,seed,sway,flip,shape,color){
    const ins=this.instanced,F=this.data,U=this.u32,n=ins?1:4;
    for(let k=0;k<n;k++){
      const b=ins?slot*CEL_FLOATS:(slot*4+k)*(CEL_FLOATS+2),o=ins?b:b+2;
      if(!ins){F[b]=k===0||k===3?-1:1;F[b+1]=k<2?-1:1;}
      F[o]=x;F[o+1]=y;F[o+2]=t0;F[o+3]=life;
      F[o+4]=vx;F[o+5]=vy;F[o+6]=g;F[o+7]=drag;
      F[o+8]=s0;F[o+9]=s1;F[o+10]=a0;F[o+11]=spin;
      F[o+12]=seed;F[o+13]=sway;F[o+14]=flip;F[o+15]=shape;
      U[o+16]=color;
    }
    if(slot<this.dirtyLo)this.dirtyLo=slot;
    if(slot>this.dirtyHi)this.dirtyHi=slot;
  }
  

  burst(p,x,y,o,now){
    const R=this.random,get=k=>o&&o[k]!==undefined?o[k]:p[k];
    const n=Math.max(0,Math.round(celSpan(R,get('n'))))|0;
    if(n===0)return 0;
    if(now>this.lastEnd){this.next=0;this.used=0;}
    const shape=get('shape')|0,colors=get('colors')||[0xffffff],alpha=get('alpha')??1;
    const box=get('box'),radius=get('radius')||0,angle=get('angle')??-Math.PI/2,spread=get('spread')??Math.PI;
    const sizeEnd=get('sizeEnd')??1,stretch=get('stretch')||0;
    let wrote=0;
    for(let i=0;i<n;i++){
      if(this.next>=this.capacity)this.next=0;
      const slot=this.next++;
      let px=x,py=y;
      if(box){px+=(R()-0.5)*box[0];py+=(R()-0.5)*box[1];}
      if(radius>0){const a=R()*Math.PI*2,d=Math.sqrt(R())*radius;px+=Math.cos(a)*d;py+=Math.sin(a)*d;}
      const a=angle+(R()*2-1)*spread,sp=celSpan(R,get('speed'));
      const life=Math.max(0.05,celSpan(R,get('life'))),delay=celSpan(R,get('delay'));
      const s0=celSpan(R,get('size'));
      const t0=now+delay;
      const color=celRgba(colors[(R()*colors.length)|0],alpha);
      this._write(slot,px,py,t0,life,Math.cos(a)*sp,Math.sin(a)*sp,celSpan(R,get('gravity')),celSpan(R,get('drag')),
        s0,s0*sizeEnd,celSpan(R,get('angle0'))||R()*6.2832,shape===CEL_SHAPE.STREAK?stretch:celSpan(R,get('spin')),
        R(),celSpan(R,get('sway')),celSpan(R,get('flip')),shape,color);
      if(t0+life>this.lastEnd)this.lastEnd=t0+life;
      wrote++;
    }
    this.used=Math.min(this.capacity,Math.max(this.used,this.next));
    return wrote;
  }
  clear(){this.next=0;this.used=0;this.lastEnd=-1;this.dirtyLo=Infinity;this.dirtyHi=-1;}
  _upload(){
    if(this.dirtyHi<0)return;
    const per=this.instanced?CEL_BYTES:(CEL_BYTES+8)*4;
    const lo=this.dirtyLo*per,hi=(this.dirtyHi+1)*per;
    this.buf.update(hi-lo,lo);
    this.cel.stats.uploads++;this.cel.stats.uploadBytes+=hi-lo;
    this.dirtyLo=Infinity;this.dirtyHi=-1;
  }
  draw(r,now,res,force){
    if(!force&&!this.live(now))return false;
    this._upload();
    const c=this.clock.uniforms.uClock;
    c[0]=now;c[1]=1;c[2]=res;c[3]=1;
    const cel=this.cel,state=cel.state[this.blend],o=cel.drawOpts;
    this.shader.groups[100]=r.globalUniforms.bindGroup;
    o.geometry=this.geom;o.shader=this.shader;o.state=state;o.start=0;
    if(this.instanced){o.size=6;o.instanceCount=this.used;}
    else{o.size=this.used*6;o.instanceCount=1;}
    r.encoder.draw(o);
    cel.stats.draws++;
    return true;
  }
  destroy(){this.geom.destroy();this.buf.destroy();this.corner?.destroy();this.idx?.destroy();}
}
















const GL_WAYS=[0,1,2];
let GL_WAY_FORCE=0;

function glWays(fragment,gl2){return GL_WAYS.filter(way=>way!==1||gl2===true&&!String(fragment).includes('#version 300 es'));}


const GL_FINAL_OUT=/\bout\s+(?:(?:highp|mediump|lowp)\s+)?vec4\s+finalColor\s*;/;
function glWorded(vertex,fragment,way){
  if(way!==1||String(fragment).includes('#version 300 es'))return {vertex,fragment};
  const es3='#version 300 es\n';
  return {vertex:es3+vertex,fragment:es3+(GL_FINAL_OUT.test(fragment)?'':'out vec4 finalColor;\n')+fragment};
}



function glWordings(){return {ways:Object.create(null),made:new Map(),said:new Map(),noted:new Set(),limit:new Set()};}





function glMaker(fam,stage,wd){
  const P=stage.P;
  fam.names=new Map();fam.made=new Map();
  return (name,vertex,fragment,fp)=>{
    let way=0;
    if(wd&&name in wd.ways)way=wd.ways[name];
    else if(GL_WAY_FORCE>0&&glWays(fragment,stage.gl2).includes(GL_WAY_FORCE))way=GL_WAY_FORCE;
    if(wd)wd.ways[name]=way;
    const last=wd?wd.made.get(name):null;
    let made;
    if(last&&last.way===way)made=last.program;
    else{
      const t=glWorded(vertex,fragment,way);
      made=new P.GlProgram({name:name+(way>0?'-w'+way:''),vertex:t.vertex,fragment:t.fragment,preferredVertexPrecision:'highp',preferredFragmentPrecision:fp||'highp'});
      if(wd)wd.made.set(name,{program:made,way});
    }
    fam.names.set(made,name);fam.made.set(made,{fragment,way});
    return made;
  };
}

function glDrop(L){try{L.destroy();}catch(_){}}




class Celebrations{
  constructor(stage,wd){
    const P=stage.P,ctx=stage.renderer.context;
    this.stage=stage;this.P=P;
    this.instancing=stage.gl2||!!ctx.extensions?.vertexAttribDivisorANGLE;
    this.epoch=null;
    this.stats={win:0,ko:0,draws:0,passes:0,uploads:0,uploadBytes:0,renders:0,warmed:0,made:0,dropped:0,madeFrame:-1,koFrame:-1,flashes:0};
    this.atSeat=globalThis.__PARK_CEL_TARGET__==='seat';
    
    this.way=celKoWay();this.flashNow=0;
    const light=this.way==='light',flashOnly=this.way==='flash';
    this.quadIdx=new P.Buffer({data:new Uint16Array([0,1,2,0,2,3]),usage:P.BufferUsage.INDEX});
    this.local=new P.UniformGroup({uTransformMatrix:{value:new P.Matrix(),type:'mat3x3<f32>'}});
    
    const make=glMaker(this,stage,wd),prog=(name,vertex,fragment,fp)=>make('hr-cel-'+name,vertex,fragment,fp);
    this.programs={plain:prog('particles',CEL_VERTEX,CEL_FRAGMENT),halo:prog('particles-halo','#define HALO 1\n'+CEL_VERTEX,'#define HALO 1\n'+CEL_FRAGMENT)};
    if(flashOnly)this.programs.flash=prog('flash',CEL_PASS_VERTEX,CEL_FLASH_FRAGMENT);
    else if(light){this.programs.warp=prog('warp-light',CEL_PASS_VERTEX,CEL_POST_LIGHT,'mediump');this.programs.zoom=prog('zoom-light',CEL_PASS_VERTEX,'#define ZOOM 1\n'+CEL_POST_LIGHT,'mediump');}
    else{this.programs.warp=prog('warp',CEL_PASS_VERTEX,CEL_POST_FRAGMENT);this.programs.zoom=prog('zoom',CEL_PASS_VERTEX,'#define ZOOM 1\n'+CEL_POST_FRAGMENT);}
    const state=(mode,blend)=>{const s=new P.State();s.blend=blend!==false;s.blendMode=mode;s.culling=false;s.depthTest=false;return s;};
    this.state={normal:state('normal'),add:state('add'),none:state('normal',false)};
    this.drawOpts={geometry:null,shader:null,state:null,size:6,start:0,instanceCount:1};
    
    this.conf=new CelParticles(this,{blend:'normal',capacity:4096,seed:0x5eed});
    this.fx=new CelParticles(this,{blend:'add',capacity:1024,seed:0x5eee,halo:CEL_HALO});
    
    this.rips=[{x:0,y:0,t0:-1},{x:0,y:0,t0:-1}];this.ripNext=0;
    this.pun={x:0,y:0,t0:-1};this.fl={t0:-1};
    this.u=new P.UniformGroup({
      uFx:{value:new Float32Array(4),type:'vec4<f32>'},
      uFlash:{value:new Float32Array([((CEL_FLASH.color>>16)&255)/255,((CEL_FLASH.color>>8)&255)/255,(CEL_FLASH.color&255)/255,0]),type:'vec4<f32>'},
      uRip0:{value:new Float32Array(4),type:'vec4<f32>'},
      uRip1:{value:new Float32Array(4),type:'vec4<f32>'},
      uShape:{value:new Float32Array([1,CEL_RIPPLE.width,0.5,0.5]),type:'vec4<f32>'},
    });
    this.passU=new P.UniformGroup({uPass:{value:new Float32Array([-1,0,0,0]),type:'vec4<f32>'}});
    this.passBuf=new P.Buffer({data:new Float32Array([0,0,1,0,1,1,0,1]),usage:P.BufferUsage.VERTEX});
    this.passGeom=new P.Geometry({attributes:{aPos:{buffer:this.passBuf,format:'float32x2'}},indexBuffer:this.quadIdx,topology:'triangle-list'});
    
    this.lightU=light?new P.UniformGroup({uZoom:{value:new Float32Array([CEL_LIGHT.step,1,1,0]),type:'vec4<f32>'}}):null;
    this.flashU=flashOnly?new P.UniformGroup({uFlashAdd:{value:new Float32Array([((CEL_FLASH.color>>16)&255)/255,((CEL_FLASH.color>>8)&255)/255,(CEL_FLASH.color&255)/255,0]),type:'vec4<f32>'}}):null;
    const post=program=>new P.Shader({glProgram:program,resources:light?{pass:this.passU,post:this.u,light:this.lightU,uTexture:P.Texture.WHITE.source}:{pass:this.passU,post:this.u,uTexture:P.Texture.WHITE.source}});
    this.shaders=flashOnly?{flash:new P.Shader({glProgram:this.programs.flash,resources:{pass:this.passU,flash:this.flashU}})}:{warp:post(this.programs.warp),zoom:post(this.programs.zoom)};
    this.passRoot=new P.Container();
    this.passJob=null;
    this.passRoot.addChild(new P.RenderContainer({render:r=>this._runPass(r)}));
    this.rt=null;this.rtKey='';this.variant=null;this.shown=false;this.dead=false;
    this.blank=new P.Container();
    this.bufferBytes=this.conf.bytes+this.fx.bytes;
    
    this.queue=[];
    

    this.soonAsk=false;this.pending=0;this.holdUntil=-Infinity;
  }
  
  play(kind,x,y){this.queue.push({kind,x,y});if(this.queue.length>4)this.queue.shift();}
  
  soon(){if(this.way!=='flash')this.soonAsk=true;}
  

  sec(ms){return (ms-this.epoch)/1000;}
  _idle(ms){if(this.epoch===null)return true;const t=this.sec(ms);return !this.conf.live(t)&&!this.fx.live(t)&&!this._postOn(t)&&!this._flashOn(t);}
  

  win(x,y,w,h,ms){
    const t=this.sec(ms),C=CEL_CORNER,base=h-C.up;
    this.conf.burst(CEL_PRESETS.confetti,w*C.x,base,{angle:C.angle[0],box:C.box},t);
    this.conf.burst(CEL_PRESETS.confetti,w*(1-C.x),base,{angle:C.angle[1],box:C.box},t);
    this.conf.burst(CEL_PRESETS.coins,x,y-30,{delay:[0,0.25]},t);
    this.fx.burst(CEL_PRESETS.sparkles,x,y-40,{radius:30},t);
    this.stats.win++;
  }
  
  ko(x,y,ms){
    const t=this.sec(ms);
    if(this.way!=='flash'){
      const r=this.rips[this.ripNext];this.ripNext=(this.ripNext+1)%this.rips.length;
      r.x=x;r.y=y;r.t0=t;
      const p=this.pun;p.x=x;p.y=y;p.t0=t;
    }
    this.fl.t0=t;
    this.fx.burst(CEL_PRESETS.sparks,x,y,null,t);
    this.fx.burst(CEL_PRESETS.ring,x,y,{alpha:0.5},t);
    this.fx.burst(CEL_PRESETS.sparkles,x,y,{n:[24,30],radius:20},t);
    this.stats.ko++;this.stats.koFrame=this.stage.frame;
  }
  
  wants(ms){
    if(this.queue.length>0||this.soonAsk||this.shown)return true;
    if(this.epoch===null)return false;
    const t=this.sec(ms);return this.conf.live(t)||this.fx.live(t)||this._postOn(t)||this._flashOn(t);
  }
  _postOn(t){
    for(const r of this.rips)if(r.t0>=0&&t>=r.t0&&t<r.t0+CEL_RIPPLE.life)return true;
    return false;
  }
  _flashOn(t){const f=this.fl;return f.t0>=0&&t>=f.t0&&t<f.t0+CEL_FLASH.life;}
  

  begin(ms,w,h,dw,dh){
    if(this.soonAsk){this.soonAsk=false;this.pending++;this.holdUntil=ms+CEL_SOON_MS;}
    if(this.queue.length>0){
      if(this._idle(ms)){this.epoch=ms;this.conf.clear();this.fx.clear();for(const r of this.rips)r.t0=-1;this.pun.t0=-1;this.fl.t0=-1;}
      for(const q of this.queue){if(q.kind==='win')this.win(q.x,q.y,w,h,ms);else{this.ko(q.x,q.y,ms);if(this.pending>0)this.pending--;}}
      this.queue.length=0;
    }
    



    if(this.pending>0&&!(ms<this.holdUntil))this.pending=0;
    if(this.way!=='flash'&&(this.atSeat||this.pending>0||this.epoch!==null&&this._postOn(this.sec(ms))))this.fit(dw,dh);
    else if(this.rt)this.dropTarget();
    this.flashNow=0;
    if(this.epoch===null){this.variant=null;return null;}
    const t=this.sec(ms),U=this.u.uniforms;
    
    if(this.way==='flash'){
      const f=this.fl,fa=t-f.t0;
      if(f.t0>=0&&fa>=0&&fa<CEL_FLASH.life){const k=fa/CEL_FLASH.life;this.flashNow=CEL_FLASH.amount*(1-k)*(1-k);}
      this.variant=null;return null;
    }
    const light=this.way==='light';
    if(light){const Z=this.lightU.uniforms.uZoom;Z[1]=dw;Z[2]=dh;}
    let warp=false,zoom=false;
    const fx=U.uFx;fx[0]=0;fx[1]=0;fx[2]=0;fx[3]=0;
    for(let i=0;i<2;i++){
      const r=this.rips[i],R=i?U.uRip1:U.uRip0,age=t-r.t0;
      if(r.t0>=0&&age>=0&&age<CEL_RIPPLE.life){
        const k=age/CEL_RIPPLE.life,s=CEL_RIPPLE.strength*(1-k)*(1-k);
        

        if(light&&0.43*s*dh<CEL_LIGHT.cut&&2.1*s*255<CEL_LIGHT.cut)R[3]=0;
        else{R[0]=r.x/w;R[1]=r.y/h;R[2]=age*CEL_RIPPLE.speed;R[3]=s;warp=true;}
      }else R[3]=0;
    }
    const p=this.pun,pa=t-p.t0;
    if(p.t0>=0&&pa>=0&&pa<CEL_PUNCH.life){const k=pa/CEL_PUNCH.life;fx[2]=CEL_PUNCH.strength*Math.sin(Math.PI*Math.min(1,k*1.6))*(1-k);U.uShape[2]=p.x/w;U.uShape[3]=p.y/h;zoom=fx[2]>0.001;warp=true;}
    const f=this.fl,fa=t-f.t0;
    if(f.t0>=0&&fa>=0&&fa<CEL_FLASH.life){const k=fa/CEL_FLASH.life;fx[1]=CEL_FLASH.amount*(1-k)*(1-k);warp=true;}
    U.uShape[0]=w/h;U.uShape[1]=CEL_RIPPLE.width;
    this.variant=zoom?'zoom':warp?'warp':null;
    return this.variant&&this.rt?this.rt:null;
  }
  
  end(){
    const s=this.shaders[this.variant],stage=this.stage;
    s.resources.uTexture=this.rt.source;
    this.passJob=s;
    try{stage.renderer.render({container:this.passRoot,target:stage.renderer.view.renderTarget,clear:true,clearColor:stage.background});}
    finally{this.passJob=null;s.resources.uTexture=this.P.Texture.WHITE.source;}
    this.stats.passes++;stage.fc.draws++;
  }
  
  _flash(r){
    const s=this.shaders.flash,o=this.drawOpts;
    this.flashU.uniforms.uFlashAdd[3]=this.flashNow;
    s.groups[100]=r.globalUniforms.bindGroup;
    o.geometry=this.passGeom;o.shader=s;o.state=this.state.add;o.size=6;o.start=0;o.instanceCount=1;
    r.encoder.draw(o);
    this.stats.flashes++;this.stage.fc.draws++;
  }
  _runPass(r){
    const s=this.passJob;if(!s)return;
    s.groups[100]=r.globalUniforms.bindGroup;
    const o=this.drawOpts;o.geometry=this.passGeom;o.shader=s;o.state=this.state.none;o.size=6;o.start=0;o.instanceCount=1;
    r.encoder.draw(o);
  }
  

  draw(r,ms,res,fx,fy){
    if(this.epoch===null){this.shown=false;return;}
    const t=this.sec(ms);
    this.local.uniforms.uTransformMatrix.set(fx,0,0,fy,0,0);
    const a=this.conf.draw(r,t,res,false),b=this.fx.draw(r,t,res,false);
    if(a)this.stage.fc.draws++;
    if(b)this.stage.fc.draws++;
    const f=this.flashNow>0;
    if(f)this._flash(r);
    this.shown=a||b||f||this.variant!==null;
    if(this.shown)this.stats.renders++;
    else if(!this.conf.live(t)&&!this.fx.live(t)){this.conf.clear();this.fx.clear();}
  }
  



  fit(dw,dh){
    const key=dw+'x'+dh;
    if(this.rt&&this.rtKey===key)return;
    this.dropTarget();
    if(!(dw>0&&dh>0))return;
    const rt=this.P.RenderTexture.create({width:dw,height:dh,resolution:1,antialias:false});
    const st=rt.source.style;st.scaleMode='linear';st.addressMode='clamp-to-edge';st.update();
    this.rt=rt;this.rtKey=key;
    try{this.stage.renderer.render({container:this.blank,target:rt,clear:true,clearColor:[0,0,0,0]});}catch(error){this.stage._fault(error);}
    this.stats.made++;this.stats.madeFrame=this.stage.frame;
  }
  dropTarget(){const t=this.rt;if(!t)return;this.rt=null;this.rtKey='';this.stats.dropped++;this.stage.unbind(t.source);try{t.destroy(true);}catch(_){}}
  

  warm(){
    const P=this.P,stage=this.stage,r=stage.renderer,rt=P.RenderTexture.create({width:4,height:4,resolution:1});
    
    const S=this.stats,kept=[S.draws,S.uploads,S.uploadBytes];
    const root=new P.Container();
    root.addChild(new P.RenderContainer({render:rr=>{
      this.local.uniforms.uTransformMatrix.identity();
      for(const l of [this.conf,this.fx]){
        const keep=l.used;
        l._write(0,1,1,-1,1e9,0,0,0,0,1,1,0,0,0,0,0,l===this.conf?CEL_SHAPE.CONFETTI:CEL_SHAPE.STAR,0xffffffff);l.used=Math.max(1,keep);
        l.draw(rr,0,1,true);
        l._write(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);l.used=keep;
      }
    }}));
    try{
      r.render({container:root,target:rt,clear:true,clearColor:[0,0,0,0]});
      for(const k of Object.keys(this.shaders)){
        const s=this.shaders[k];if(k!=='flash')s.resources.uTexture=P.Texture.WHITE.source;this.passJob=s;
        try{r.render({container:this.passRoot,target:rt,clear:true,clearColor:[0,0,0,0]});}finally{this.passJob=null;}
      }
      this.stats.warmed++;
    }finally{[S.draws,S.uploads,S.uploadBytes]=kept;root.destroy({children:true});this.stage.unbind(rt.source);rt.destroy(true);}
  }
  
  lost(){
    this.queue.length=0;this.soonAsk=false;this.pending=0;this.holdUntil=-Infinity;this.conf.clear();this.fx.clear();
    for(const r of this.rips)r.t0=-1;this.pun.t0=-1;this.fl.t0=-1;this.variant=null;this.shown=false;this.flashNow=0;
  }
  report(){
    return {win:this.stats.win,ko:this.stats.ko,draws:this.stats.draws,passes:this.stats.passes,uploads:this.stats.uploads,
      uploadBytes:this.stats.uploadBytes,renders:this.stats.renders,warmed:this.stats.warmed,instancing:this.instancing,
      targetBytes:this.rt?this.rt.source.pixelWidth*this.rt.source.pixelHeight*4:0,bufferBytes:this.bufferBytes,
      target:this.atSeat?'seat':'moment',made:this.stats.made,dropped:this.stats.dropped,madeFrame:this.stats.madeFrame,
      koFrame:this.stats.koFrame,way:this.way,flashes:this.stats.flashes};
  }
  destroy(){
    this.dead=true;this.dropTarget();this.conf.destroy();this.fx.destroy();
    try{this.blank.destroy();this.passRoot.destroy({children:true});this.passGeom.destroy();this.passBuf.destroy();this.quadIdx.destroy();}catch(_){}
  }
}


function celebrationsOn(server){
  const o=globalThis.__PARK_CELEBRATE__;
  if(o===true||o===false)return o;
  return server!==undefined&&serverPlan(server).celebrate;
}








































const SHOW_BEAMS=true;
const SHOW_MOTES=true;
const SHOW_SHEEN=true;
const SHOW_MOOD=true;

function showFlags(local){
  try{
    const f={beams:switchOn(SHOW_BEAMS,globalThis.__PARK_SHOW_BEAMS__,local),motes:switchOn(SHOW_MOTES,globalThis.__PARK_SHOW_MOTES__,local),
      sheen:switchOn(SHOW_SHEEN,globalThis.__PARK_SHOW_SHEEN__,local),mood:switchOn(SHOW_MOOD,globalThis.__PARK_SHOW_MOOD__,local)};
    return f.beams||f.motes||f.sheen||f.mood?Object.freeze(f):null;
  }catch(_){return null;}
}



const SHOW_BEAM_LIST=Object.freeze([
  Object.freeze({x:-0.06,up:0.2,sway:0.018,period:7,phase:0.4,spread:0.055,color:0xffe7bd,k:0.5}),
  Object.freeze({x:0.5,up:0.55,sway:0.012,period:9,phase:1.7,spread:0.04,color:0xfff3dc,k:0.46}),
  Object.freeze({x:1.06,up:0.2,sway:0.018,period:8,phase:3.6,spread:0.055,color:0xdfe8ff,k:0.5}),
]);



const SHOW_POOL=0.9,SHOW_POOL_MIN=24,SHOW_TN_MIN=0.02,SHOW_TN_MAX=0.16,SHOW_SWING=0.4,SHOW_FADE=0.6;










const SHOW_FLOOR_POOL=0.62,SHOW_POOL_FLAT=0.3,SHOW_FALL_FLOOR=1.2,SHOW_FALL_NONE=33.6,SHOW_POOL_GAIN=0.8;
const SHOW_MOTE_COUNT=72,SHOW_MOTE_COLOR=0xfff0cf;

const SHOW_SHEEN_LIFE=1.25,SHOW_SHEEN_COLOR=0xeef4ff;
const SHOW_STAGES_MAX=3;

const SHOW_UNDER=1,SHOW_OVER=2;



function figuresLayer(l){return l.name==='pk-fig'||l.attrs.look==='reflect';}

const SHOW_MOOD_WIN=Object.freeze({life:2.6,rise:0.35,fall:0.9,color:0xffc95e,gain:1.4,turn:0.8});
const SHOW_MOOD_KO=Object.freeze({life:0.55,rise:0.05,fall:0.5,color:0xffffff,gain:1.4,turn:0});
const SHOW_MATRIX=`uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
`;



const SHOW_UNIFORMS=`uniform vec4 uB0;
uniform vec4 uB1;
uniform vec4 uB2;
uniform vec4 uC0;
uniform vec4 uC1;
uniform vec4 uC2;
uniform vec4 uE0;
uniform vec4 uE1;
uniform vec4 uE2;
uniform vec4 uS;
`;




const SHOW_BEAM_VERTEX=`in vec3 aPos;
${SHOW_MATRIX}${SHOW_UNIFORMS}out vec4 vA;
out vec4 vQ;
out vec4 vC;
void main(void){
  float j=aPos.z;
  vec4 B=j<0.5?uB0:(j<1.5?uB1:uB2);
  vec4 C=j<0.5?uC0:(j<1.5?uC1:uC2);
  vec4 E=j<0.5?uE0:(j<1.5?uE1:uE2);
  float tn=j<0.5?uS.x:(j<1.5?uS.y:uS.z);
  vec2 d=aPos.xy-B.xy;
  float along=dot(d,B.zw);
  float py=max(E.y,1.0);
  vA=vec4(along,d.x*B.w-d.y*B.z,(along-E.x)/max(E.z,1.0),along*0.018-uS.w*0.7+j*1.7);
  vQ=vec4((d-B.zw*E.x)/vec2(py,py*${SHOW_POOL_FLAT.toFixed(3)}),tn,uS.w*0.3+j*3.0);
  vC=vec4(C.rgb,E.y>0.0?1.0:0.0);
  mat3 mt=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((mt*vec3(aPos.xy,1.0)).xy,0.0,1.0);
}`;




const SHOW_BEAM_FRAGMENT=`in vec4 vA;
in vec4 vQ;
in vec4 vC;
void main(void){
  float along=vA.x;
  float x=vA.y/max(along*vQ.z,1.0);
  float ax=abs(x);
  float i=0.0;
  if(ax<1.0){
    float prof=(1.0-smoothstep(0.62,1.0,ax))*(0.55+0.45*exp(-x*x*5.0));
    float haze=(0.86+0.14*sin(x*9.0+vQ.w))*(0.84+0.16*sin(vA.w));
    float e=clamp(vA.z,0.0,1.0);
    i=prof*haze*(1.0-e*e*(3.0-2.0*e))*step(0.0,along)/(1.0+along*0.0005);
  }
  if(vC.a>0.5){
    float r2=dot(vQ.xy,vQ.xy);
    if(r2<9.0)i+=${SHOW_POOL_GAIN.toFixed(3)}*exp(-r2*1.4);
  }
  finalColor=vec4(vC.rgb*i,0.0);
}`;


const SHOW_MOTE_VERTEX=`in vec2 aCorner;
in vec4 aM;
in vec4 aN;
${SHOW_MATRIX}${SHOW_UNIFORMS}uniform vec4 uM;
out vec2 vUV;
out float vA;
float beamAt(vec2 p,vec4 B,float tn,vec4 E){
  vec2 d=p-B.xy;
  float along=dot(d,B.zw);
  float x=(d.x*B.w-d.y*B.z)/max(along*tn,1.0);
  float end=1.0-smoothstep(E.x,E.x+max(E.z,1.0),along);
  return along>0.0?(1.0-smoothstep(0.62,1.0,abs(x)))*(0.55+0.45*exp(-x*x*5.0))*end/(1.0+along*0.0005):0.0;
}
void main(void){
  float t=uS.w;
  float y=fract(aM.y-t*aM.z)*1.16-0.08;
  vec2 p=vec2(aM.x*uM.x+aM.w*sin(t*aN.x+aN.w*6.2831853),y*uM.y);
  float tw=0.6+0.4*sin(t*aN.z+aN.w*40.0);
  float a=0.34*tw;
  if(uM.w>0.5){
    float lit=beamAt(p,uB0,uS.x,uE0)*uC0.a+beamAt(p,uB1,uS.y,uE1)*uC1.a+beamAt(p,uB2,uS.z,uE2)*uC2.a;
    a=(0.09+lit*4.0)*tw;
  }
  vA=clamp(a,0.0,1.0)*smoothstep(-0.08,0.0,y)*(1.0-smoothstep(1.0,1.08,y));
  float s=max(aN.y,1.1/max(uM.z,0.5));
  vUV=aCorner*3.0;
  mat3 mt=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((mt*vec3(p+aCorner*s*3.0,1.0)).xy,0.0,1.0);
}`;
const SHOW_MOTE_FRAGMENT=`in vec2 vUV;
in float vA;
uniform vec4 uMote;
void main(void){
  float r2=dot(vUV,vUV);
  float i=(exp(-r2*1.8)+0.22*exp(-r2*0.45))*vA;
  finalColor=vec4(uMote.rgb*i,0.0);
}`;


const SHOW_SHEEN_VERTEX=`in vec2 aPos;
in vec4 aBox;
in vec2 aSh;
${SHOW_MATRIX}out vec2 vPos;
out vec4 vBox;
out vec2 vSh;
void main(void){
  vPos=aPos;vBox=aBox;vSh=aSh;
  mat3 mt=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((mt*vec3(aPos,1.0)).xy,0.0,1.0);
}`;
const SHOW_SHEEN_FRAGMENT=`in vec2 vPos;
in vec4 vBox;
in vec2 vSh;
uniform vec4 uSheen;
void main(void){
  vec2 h=vBox.zw*0.5;
  float r=min(vSh.x,min(h.x,h.y));
  vec2 q=abs(vPos-vBox.xy-h)-h+vec2(r);
  float sd=length(max(q,0.0))+min(max(q.x,q.y),0.0)-r;
  float inside=clamp(0.5-sd*uSheen.a,0.0,1.0);
  vec2 n=vec2(0.38,0.925);
  float e=vSh.y*vSh.y*(3.0-2.0*vSh.y);
  float u=dot(vPos-vBox.xy,n)-mix(-70.0,dot(vBox.zw,n)+70.0,e);
  float band=0.2*exp(-u*u/1400.0)+0.45*exp(-(u+20.0)*(u+20.0)/14.0);
  finalColor=vec4(uSheen.rgb*band*sin(3.1415927*vSh.y)*inside,0.0);
}`;
const SHOW_MOTE_FLOATS=10,SHOW_SHEEN_FLOATS=8;


function showNow(ms){
  try{const t=document.timeline?.currentTime;if(typeof t==='number'&&t>0)return t;}catch(_){}
  return ms;
}


function showWayOk(a){
  const F=a.from,T=a.to;
  for(let k=0;k<5;k++)if(!Number.isFinite(F[k])||!Number.isFinite(T[k]))return false;
  return Number.isFinite(a.t0)&&Number.isFinite(a.dur);
}
function showRgb(hex,out,o,k){out[o]=((hex>>16)&255)/255*k;out[o+1]=((hex>>8)&255)/255*k;out[o+2]=(hex&255)/255*k;}
function showMix(a,b,m){
  const ch=s=>(c=>[(c>>16)&255,(c>>8)&255,c&255])(s);
  const x=ch(a),y=ch(b),r=i=>Math.round(x[i]+(y[i]-x[i])*m);
  return (r(0)<<16)|(r(1)<<8)|r(2);
}


class ShowLights{
  constructor(stage,wd){
    const P=stage.P;
    this.stage=stage;this.P=P;
    this.stats={tells:0,frames:0,draws:0,beams:0,motes:0,sheens:0,glints:0,swings:0,moods:0,moodAt:-1,warmed:0,unplaced:0,healed:0};
    
    const make=glMaker(this,stage,wd),prog=(name,vertex,fragment)=>make('hr-show-'+name,vertex,fragment);
    this.programs={beams:prog('beams',SHOW_BEAM_VERTEX,SHOW_BEAM_FRAGMENT),motes:prog('motes',SHOW_MOTE_VERTEX,SHOW_MOTE_FRAGMENT),
      sheen:prog('sheen',SHOW_SHEEN_VERTEX,SHOW_SHEEN_FRAGMENT)};
    const st=new P.State();st.blend=true;st.blendMode='screen';st.culling=false;st.depthTest=false;
    this.state=st;
    this.local=new P.UniformGroup({uTransformMatrix:{value:new P.Matrix(),type:'mat3x3<f32>'}});
    const v4=v=>({value:new Float32Array(v||4),type:'vec4<f32>'});
    this.u=new P.UniformGroup({uB0:v4(),uB1:v4(),uB2:v4(),uC0:v4(),uC1:v4(),uC2:v4(),uE0:v4(),uE1:v4(),uE2:v4(),uS:v4()});
    this.moteU=new P.UniformGroup({uM:v4(),uMote:v4([1,1,1,1])});
    showRgb(SHOW_MOTE_COLOR,this.moteU.uniforms.uMote,0,1);
    this.sheenU=new P.UniformGroup({uSheen:v4([1,1,1,1])});
    showRgb(SHOW_SHEEN_COLOR,this.sheenU.uniforms.uSheen,0,1);
    const quads=n=>{const idx=new Uint16Array(n*6);for(let i=0;i<n;i++){const v=i*4,k=i*6;idx[k]=v;idx[k+1]=v+1;idx[k+2]=v+2;idx[k+3]=v;idx[k+4]=v+2;idx[k+5]=v+3;}
      return new P.Buffer({data:idx,usage:P.BufferUsage.INDEX});};
    


    const nb=SHOW_BEAM_LIST.length;
    this.beamData=new Float32Array(nb*8*3);
    this.beamBuf=new P.Buffer({data:this.beamData,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    {const idx=new Uint16Array(nb*18),T=[0,1,2,0,2,3,4,3,7,3,2,7,2,6,7,2,5,6];
      for(let j=0;j<nb;j++)for(let k=0;k<18;k++)idx[j*18+k]=j*8+T[k];
      this.beamIdx=new P.Buffer({data:idx,usage:P.BufferUsage.INDEX});}
    this.beamGeom=new P.Geometry({attributes:{aPos:{buffer:this.beamBuf,format:'float32x3'}},indexBuffer:this.beamIdx,topology:'triangle-list'});
    
    const md=new Float32Array(SHOW_MOTE_COUNT*4*SHOW_MOTE_FLOATS),R=celRng(0x5eef);
    for(let i=0;i<SHOW_MOTE_COUNT;i++){
      const m=[R(),R(),0.008+R()*0.016,4+R()*14],n=[0.15+R()*0.35,0.8+R()*1.3,0.8+R()*2.2,R()];
      for(let k=0;k<4;k++){
        const o=(i*4+k)*SHOW_MOTE_FLOATS;
        md[o]=k===0||k===3?-1:1;md[o+1]=k<2?-1:1;
        md[o+2]=m[0];md[o+3]=m[1];md[o+4]=m[2];md[o+5]=m[3];
        md[o+6]=n[0];md[o+7]=n[1];md[o+8]=n[2];md[o+9]=n[3];
      }
    }
    this.moteBuf=new P.Buffer({data:md,usage:P.BufferUsage.VERTEX});
    this.moteIdx=quads(SHOW_MOTE_COUNT);
    const ms=SHOW_MOTE_FLOATS*4;
    this.moteGeom=new P.Geometry({attributes:{aCorner:{buffer:this.moteBuf,format:'float32x2',stride:ms,offset:0},
      aM:{buffer:this.moteBuf,format:'float32x4',stride:ms,offset:8},aN:{buffer:this.moteBuf,format:'float32x4',stride:ms,offset:24}},
      indexBuffer:this.moteIdx,topology:'triangle-list'});
    
    this.sheenData=new Float32Array(SHOW_STAGES_MAX*4*SHOW_SHEEN_FLOATS);
    this.sheenBuf=new P.Buffer({data:this.sheenData,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    this.sheenIdx=quads(SHOW_STAGES_MAX);
    const ss=SHOW_SHEEN_FLOATS*4;
    this.sheenGeom=new P.Geometry({attributes:{aPos:{buffer:this.sheenBuf,format:'float32x2',stride:ss,offset:0},
      aBox:{buffer:this.sheenBuf,format:'float32x4',stride:ss,offset:8},aSh:{buffer:this.sheenBuf,format:'float32x2',stride:ss,offset:24}},
      indexBuffer:this.sheenIdx,topology:'triangle-list'});
    const shader=(program,extra)=>new P.Shader({glProgram:program,resources:{localUniforms:this.local,show:this.u,...extra}});
    this.shaders={beams:shader(this.programs.beams),motes:shader(this.programs.motes,{mote:this.moteU}),sheen:shader(this.programs.sheen,{sheen:this.sheenU})};
    this.drawOpts={geometry:null,shader:null,state:this.state,size:6,start:0,instanceCount:1};
    this.bufferBytes=this.beamData.byteLength+md.byteLength+this.sheenData.byteLength+nb*36+(SHOW_STAGES_MAX+SHOW_MOTE_COUNT)*12;
    



    this.on={beams:false,motes:false,sheen:0};
    this.surface=null;this.epoch=-1;this.mood=null;this.asked=null;this.last=-1;
    this.aim=SHOW_BEAM_LIST.map(()=>({ang:0,len:0,pool:0,tn:0,fade:1,set:false,uid:'',ox:0,oy:0,from:new Float64Array(5),to:new Float64Array(5),t0:0,dur:0}));
    this.glintAt=[-1,-1,-1];this.glintAsk=[-1,-1,-1];this.fresh=false;
  }
  

  moment(kind,x,y){this.asked={kind,x,y,at:showNow(performance.now())};this.stats.moods++;}
  
  glint(i){this.glintAsk[i]=showNow(performance.now());this.stats.glints++;}
  

  wants(ms,surface){
    ms=showNow(ms);
    if(this.fresh===true||this.asked!==null||this.glintAsk[0]>=0||this.glintAsk[1]>=0||this.glintAsk[2]>=0)return true;
    if(surface!==this.surface)return false;
    const t=(ms-this.epoch)/1000,m=this.mood;
    if(m!==null&&t<m.t0+m.p.life)return true;
    for(const g of this.glintAt)if(g>=0&&t<g+SHOW_SHEEN_LIFE)return true;
    return this.moving===true;
  }
  _sec(ms){return Math.max(0,(ms-this.epoch)/1000);}
  

  begin(ms,surface,w,h){
    ms=showNow(ms);
    const on=surface.showOn,told=surface.showTold,O=this.on;
    O.beams=false;O.motes=false;O.sheen=0;
    if(!on||!told||!(w>0&&h>0))return false;
    this.fresh=false;
    if(surface!==this.surface){
      this.surface=surface;this.epoch=ms;this.mood=null;this.last=-1;this.glintAt.fill(-1);
      







      for(const a of this.aim){a.set=false;a.t0=0;a.dur=0;}
    }
    const rm=told.rm===true,t=this._sec(ms),U=this.u.uniforms,beams=SHOW_BEAM_LIST;
    

    const toldAt=Number.isFinite(told.at)?Math.min(t,Math.max(0,(told.at-this.epoch)/1000)):t;
    
    

    const askedAt=v=>Math.min(t,Math.max(0,(v-this.epoch)/1000));
    if(this.asked){if(on.mood&&!rm){const t0=askedAt(this.asked.at);this.mood={p:this.asked.kind==='win'?SHOW_MOOD_WIN:SHOW_MOOD_KO,x:this.asked.x,y:this.asked.y,t0};this.stats.moodAt=Math.round(t0*100)/100;}this.asked=null;}
    let mood=0,M=this.mood;
    if(M){
      const a=t-M.t0,p=M.p;
      if(a>=p.life||rm){this.mood=M=null;}
      else mood=a<p.rise?a/p.rise:a>p.life-p.fall?Math.max(0,(p.life-a)/p.fall):1;
    }
    this.moving=false;
    if(on.beams){
      const B=[U.uB0,U.uB1,U.uB2],C=[U.uC0,U.uC1,U.uC2],E=[U.uE0,U.uE1,U.uE2],S=U.uS,V=this.beamData,lamps=told.lamps;
      let any=false;
      for(let j=0;j<beams.length;j++){
        const b=beams[j],a=this.aim[j],i=lamps[j],ox=b.x*w,oy=-b.up*h,o=j*24;
        a.ox=ox;a.oy=oy;
        const box=i>=0?told.stages[i]:null;
        if(!box){V.fill(0,o,o+24);C[j][0]=C[j][1]=C[j][2]=C[j][3]=0;S[j]=0;a.set=false;continue;}
        

        if(a.set&&!showWayOk(a)){a.set=false;this.stats.healed++;}
        




        const card=told.targets[i],tx=surface.hostX+(card?card.x:box.x+box.w/2),ty=surface.hostY+(card?card.f:box.y+box.h/2);
        const goAng=Math.atan2(tx-ox,ty-oy),goLen=Math.hypot(tx-ox,ty-oy),goPool=card?Math.max(SHOW_POOL_MIN,card.w*SHOW_FLOOR_POOL):0;
        const goTn=card?Math.min(SHOW_TN_MAX,Math.max(SHOW_TN_MIN,Math.max(SHOW_POOL_MIN,card.s*SHOW_POOL)/Math.max(1,goLen))):Math.tan(b.spread),goFade=told.closed[i]?0:1;
        const key=card?card.uid:'',placed=Number.isFinite(goAng)&&Number.isFinite(goLen)&&Number.isFinite(goPool)&&Number.isFinite(goTn);
        




        if(!placed){this.stats.unplaced++;if(!a.set){V.fill(0,o,o+24);C[j][0]=C[j][1]=C[j][2]=C[j][3]=0;S[j]=0;continue;}}
        

        const T=a.to,F0=a.from;
        if(a.set&&placed&&key!==a.uid){a.uid=key;if(key)this.stats.swings++;}
        if(!placed){}
        else if(!a.set||rm){T[0]=goAng;T[1]=goLen;T[2]=goPool;T[3]=goTn;T[4]=goFade;F0.set(T);a.dur=0;a.set=true;a.uid=key;}
        else if(Math.abs(goAng-T[0])*goLen>0.5||Math.abs(goLen-T[1])>0.5||Math.abs(goPool-T[2])>0.5||Math.abs(goFade-T[4])>0.01){
          const at=Math.max(toldAt,a.t0);
          this._aimAt(a,at);F0[0]=a.ang;F0[1]=a.len;F0[2]=a.pool;F0[3]=a.tn;F0[4]=a.fade;
          T[0]=goAng;T[1]=goLen;T[2]=goPool;T[3]=goTn;T[4]=goFade;
          a.t0=at;a.dur=Math.abs(goFade-F0[4])>0.01&&Math.abs(goAng-F0[0])*goLen<=0.5?SHOW_FADE:SHOW_SWING;
        }
        this._aimAt(a,t);
        


        if(a.dur>0&&t<a.t0+a.dur){
          const r=1-(t-a.t0)/a.dur,F1=a.from,T1=a.to;
          if(r*r*r*Math.max(Math.abs(T1[0]-F1[0])*Math.max(T1[1],F1[1]),Math.abs(T1[1]-F1[1]),Math.abs(T1[2]-F1[2]),Math.abs(T1[4]-F1[4])*255)>0.1)this.moving=true;
        }
        let ang=a.ang+(rm?0:b.sway*Math.sin(2*Math.PI*t/b.period+b.phase)),len=a.len,pool=a.pool,k=b.k*a.fade,col=b.color;
        if(M&&mood>0){
          const p=M.p;
          if(p.turn>0){
            const m=p.turn*mood;
            ang+=(Math.atan2(M.x-ox,M.y-oy)-ang)*m;len+=(Math.hypot(M.x-ox,M.y-oy)-len)*m;pool*=1-m;
          }
          k*=1+p.gain*mood;col=showMix(col,p.color,mood);
        }
        if(!(k>0.002)){V.fill(0,o,o+24);C[j][0]=C[j][1]=C[j][2]=C[j][3]=0;S[j]=0;continue;}
        const dx=Math.sin(ang),dy=Math.cos(ang),nx=dy,ny=-dx,tn=a.tn;
        
        const sn=Math.abs(dx),fall=SHOW_FALL_NONE+(Math.max(SHOW_POOL_MIN*SHOW_POOL_FLAT,pool*SHOW_POOL_FLAT)*SHOW_FALL_FLOOR-SHOW_FALL_NONE)*Math.min(1,pool/SHOW_POOL_MIN);
        B[j][0]=ox;B[j][1]=oy;B[j][2]=dx;B[j][3]=dy;
        showRgb(col,C[j],0,k);C[j][3]=k;
        E[j][0]=len;E[j][1]=pool;E[j][2]=fall;S[j]=tn;
        






        const pa=pool*2.15*(SHOW_POOL_FLAT+sn),pw=pool*2.15*(1+SHOW_POOL_FLAT*sn);
        const far=len+Math.max(fall,pa),w0=2,w1=Math.max(far*tn*1.05+2,pw*far/Math.max(1,len));
        const a1=pool>0?Math.min(far,Math.max(0,len-pa)):far,c1=w0+a1*tn*1.05,m1=w0+(w1-w0)*a1/far;
        const put=(at,p,s,hw)=>{const k=o+at*3;V[k]=ox+dx*p+nx*s*hw;V[k+1]=oy+dy*p+ny*s*hw;V[k+2]=j;};
        put(0,0,1,w0);put(1,0,-1,w0);put(2,a1,-1,c1);put(3,a1,1,c1);
        put(4,a1,1,m1);put(5,a1,-1,m1);put(6,far,-1,w1);put(7,far,1,w1);
        any=true;
      }
      S[3]=rm?0:t;
      if(any){this.beamBuf.update();O.beams=true;}
    }else U.uS[3]=t;
    const MU=this.moteU.uniforms.uM;MU[0]=w;MU[1]=h;MU[2]=this.stage.dpr||1;MU[3]=O.beams?1:0;
    O.motes=on.motes&&!rm;
    

    for(let i=0;i<SHOW_STAGES_MAX;i++){
      if(this.glintAsk[i]>=0){const g=askedAt(this.glintAsk[i]);this.glintAsk[i]=-1;if(on.sheen&&!rm)this.glintAt[i]=g;}
      if(rm)this.glintAt[i]=-1;
    }
    if(on.sheen&&!rm){
      const V=this.sheenData;let n=0;
      for(let i=0;i<SHOW_STAGES_MAX;i++){
        const g=this.glintAt[i],s=told.stages[i];if(g<0)continue;
        const a=t-g;if(!(a>=0&&a<SHOW_SHEEN_LIFE)||!s||told.closed[i]){if(a>=SHOW_SHEEN_LIFE)this.glintAt[i]=-1;continue;}
        this._quad(V,n++,s,surface,a/SHOW_SHEEN_LIFE);
      }
      if(n>0)this.sheenBuf.update();
      O.sheen=n;
    }
    return O.beams||O.motes||O.sheen>0;
  }
  
  _quad(V,n,s,surface,pr){
    const x=s.x+surface.hostX,y=s.y+surface.hostY,X=[x,x+s.w,x+s.w,x],Y=[y,y,y+s.h,y+s.h];
    for(let k=0;k<4;k++){
      const o=(n*4+k)*SHOW_SHEEN_FLOATS;
      V[o]=X[k];V[o+1]=Y[k];V[o+2]=x;V[o+3]=y;V[o+4]=s.w;V[o+5]=s.h;V[o+6]=s.r;V[o+7]=pr;
    }
  }
  
  under(){return this.on.beams||this.on.motes;}
  



  draw(r,res,fx,fy,what){
    const O=this.on,under=(what&SHOW_UNDER)!==0,beams=O.beams&&under,motes=O.motes&&under,sheen=O.sheen>0&&(what&SHOW_OVER)!==0;
    if(!O.beams&&!O.motes&&!O.sheen)return;
    if((what&SHOW_OVER)!==0)this.stats.frames++;
    if(!beams&&!motes&&!sheen)return;
    this.local.uniforms.uTransformMatrix.set(fx,0,0,fy,0,0);
    this.sheenU.uniforms.uSheen[3]=res*Math.max(fx,fy);
    const o=this.drawOpts,run=(name,geom,size)=>{
      const s=this.shaders[name];
      s.groups[100]=r.globalUniforms.bindGroup;
      o.geometry=geom;o.shader=s;o.state=this.state;o.size=size;o.start=0;o.instanceCount=1;
      r.encoder.draw(o);
      this.stats.draws++;this.stage.fc.draws++;
    };
    if(beams){run('beams',this.beamGeom,SHOW_BEAM_LIST.length*18);this.stats.beams++;}
    if(motes){run('motes',this.moteGeom,SHOW_MOTE_COUNT*6);this.stats.motes++;}
    if(sheen){run('sheen',this.sheenGeom,O.sheen*6);this.stats.sheens++;}
  }
  

  warm(){
    const P=this.P,r=this.stage.renderer,rt=P.RenderTexture.create({width:4,height:4,resolution:1});
    const root=new P.Container();
    root.addChild(new P.RenderContainer({render:rr=>{
      this.local.uniforms.uTransformMatrix.identity();
      this.moteU.uniforms.uM[0]=0;this.moteU.uniforms.uM[1]=0;
      const o=this.drawOpts;
      for(const [name,geom] of [['beams',this.beamGeom],['motes',this.moteGeom],['sheen',this.sheenGeom]]){
        const s=this.shaders[name];s.groups[100]=rr.globalUniforms.bindGroup;
        o.geometry=geom;o.shader=s;o.state=this.state;o.size=6;o.start=0;o.instanceCount=1;
        rr.encoder.draw(o);
      }
    }}));
    try{
      r.render({container:root,target:rt,clear:true,clearColor:[0,0,0,0]});
      this.stats.warmed++;
    }finally{
      try{root.destroy({children:true});}catch(_){}
      this.stage.unbind(rt.source);
      rt.destroy(true);
    }
  }
  

  lost(){}
  
  _aimAt(a,t){
    const F0=a.from,T=a.to,u=a.dur>0?Math.min(1,Math.max(0,(t-a.t0)/a.dur)):1,e=1-(1-u)*(1-u)*(1-u);
    a.ang=F0[0]+(T[0]-F0[0])*e;a.len=F0[1]+(T[1]-F0[1])*e;a.pool=F0[2]+(T[2]-F0[2])*e;a.tn=F0[3]+(T[3]-F0[3])*e;a.fade=F0[4]+(T[4]-F0[4])*e;
  }
  report(){
    const ms=showNow(this.stage.nowMs>0?this.stage.nowMs:performance.now());
    return {...this.stats,mood:this.mood?(this.mood.p===SHOW_MOOD_WIN?'win':'ko'):'',clock:this.surface?Math.round(this._sec(ms)*100)/100:-1,
      aims:this.aim.map(a=>a.set?{x:Math.round(a.ox),y:Math.round(a.oy),ang:Math.round(a.ang*10000)/10000,len:Math.round(a.len*10)/10,pool:Math.round(a.pool*10)/10,fade:Math.round(a.fade*100)/100,uid:a.uid}:null)};
  }
  destroy(){
    for(const g of [this.beamGeom,this.moteGeom,this.sheenGeom])try{g.destroy();}catch(_){}
    for(const b of [this.beamBuf,this.beamIdx,this.moteBuf,this.moteIdx,this.sheenBuf,this.sheenIdx])try{b.destroy();}catch(_){}
  }
}

























































const STORM=true;
function stormOn(local){try{return switchOn(STORM,globalThis.__PARK_STORM__,local);}catch(_){return false;}}
function stormForced(){try{const f=globalThis.__PARK_STORM_FORM__;return f==='webgpu'||f==='webgl'||f==='rich'?f:'';}catch(_){return '';}}


const STORM_TIMES=Object.freeze({born:0.5,drawIn:1.75,burst:2.25,end:3.75});


const STORM_SHAPE=Object.freeze({r0:0.12,r1:0.24,noise:46,turb:40});

const STORM_TONE=Object.freeze({blue:0.12,white:0.18,streak:0.014});


const STORM_POST=Object.freeze({exposure:1.0,glow:1.4,keepSoft:6});


const STORM_LIGHT=Object.freeze({dust:0.22,spark:0.9,sparks:2048});

const STORM_KEEP_MAX=16,STORM_GL_KEEP=8;


const STORM_N=131072,STORM_N_MIN=1024,STORM_DPR_MAX=2,STORM_GL_N=3072,STORM_GL_SIZE=1.15,STORM_GL_GAIN=0.42;








const STORM_GL_RICH_N=12288,STORM_GL_RICH_SIZE=0.6,STORM_GL_RICH_GAIN=0.8;





function stormWebKitUa(ua){
  const s=String(ua||'');
  if(/\biP(?:hone|ad|od)\b/.test(s))return true;
  return /\bMacintosh\b/.test(s)&&/\bAppleWebKit\//.test(s)&&/\bVersion\/\d+/.test(s)&&!/\b(?:Chrome|Chromium|CriOS|Edg|EdgiOS|Firefox|FxiOS|OPR)\//.test(s);
}
function stormWebKit(){
  try{if(globalThis.__PARK_STORM_WEBKIT__===true)return false;return APPLE_WEBKIT||stormWebKitUa(globalThis.navigator?.userAgent);}catch(_){return false;}
}
const STORM_HDR='rgba16float',STORM_WG=64,STORM_UNIFORM_BYTES=400,STORM_PART_BYTES=32,STORM_GL_FLOATS=14;


const STORM_START_AFTER_MS=2500,STORM_START_MS=8000,STORM_RESTARTS=1,STORM_RESTART_AFTER_MS=5000;

const STORM_DEVICE_AGAIN=1;



const STORM_FLOOR=0.92,STORM_BACK_MS=30000,STORM_BACK_MAX_MS=300000;





const STORM_ROOM=0.85,STORM_ROOM_MS=2000;

const STORM_STUCK_RENDERS=120;

const STORM_WHY=Object.freeze(['','off','webgl','nogpu','adapter','fallback','limits','device','shader','pipeline','timeout','lost','error','context','webkit','kept','switch','limit']);






const STORM_WATCH_MS=500,STORM_CUT=0.8;
function stormWatchOn(){
  try{const v=globalThis.__PARK_STORM_WATCH__;if(v===true||v===false)return v;return !loopbackHost();}catch(_){return false;}
}







const STORM_KEPT_KEY='hr_storm_kept',STORM_KEPT_MS=600000,STORM_KEPT_MAX_MS=86400000,STORM_KEPT_FORMS=Object.freeze(['gpu','rich']);
function stormKeepOn(){
  try{const v=globalThis.__PARK_STORM_KEEP__;if(v===true||v===false)return v;return !loopbackHost();}catch(_){return false;}
}


function stormKept(){
  const out={gpu:{n:0,until:0},rich:{n:0,until:0}};
  if(!stormKeepOn())return out;
  try{
    const k=JSON.parse(globalThis.localStorage?.getItem(STORM_KEPT_KEY)||'null'),now=Date.now();
    for(const f of STORM_KEPT_FORMS){
      const n=Number(k?.[f]?.n),until=Number(k?.[f]?.until);
      if(Number.isInteger(n)&&n>0&&n<=64&&Number.isFinite(until)&&until>0)out[f]={n,until:Math.min(until,now+STORM_KEPT_MAX_MS)};
    }
  }catch(_){}
  return out;
}


function stormKeep(form,bad){
  if(!stormKeepOn()||!STORM_KEPT_FORMS.includes(form))return 0;
  const k=stormKept(),e=k[form];
  if(bad){e.n=Math.min(e.n+1,64);e.until=Date.now()+Math.min(STORM_KEPT_MAX_MS,STORM_KEPT_MS*2**Math.min(e.n-1,20));}
  else{if(e.n===0&&e.until===0)return 0;e.n=0;e.until=0;}
  try{
    if(k.gpu.n===0&&k.rich.n===0)globalThis.localStorage?.removeItem(STORM_KEPT_KEY);
    else globalThis.localStorage?.setItem(STORM_KEPT_KEY,JSON.stringify(k));
  }catch(_){}
  return e.until;
}






const STORM_LIMIT_KEY='hr_storm_limit',STORM_LIMIT_MS=30*86400000;
let STORM_GL_TEXT_ID='';
function stormGlTextId(){
  if(!STORM_GL_TEXT_ID){
    const t=STORM_GL_VERTEX+'\n'+STORM_GL_FRAGMENT;let h=0x811c9dc5;
    for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),0x01000193);
    STORM_GL_TEXT_ID=(h>>>0).toString(36)+'.'+t.length.toString(36);
  }
  return STORM_GL_TEXT_ID;
}

function stormLimitHeld(gpu){
  if(!stormKeepOn()||!gpu)return false;
  try{
    const k=JSON.parse(globalThis.localStorage?.getItem(STORM_LIMIT_KEY)||'null'),until=Number(k?.until),now=Date.now();
    return !!k&&k.gpu===String(gpu)&&k.text===stormGlTextId()&&Number.isFinite(until)&&until>now&&until<=now+STORM_LIMIT_MS;
  }catch(_){return false;}
}

function stormLimitKeep(gpu){
  if(!stormKeepOn()||!gpu)return;
  try{globalThis.localStorage?.setItem(STORM_LIMIT_KEY,JSON.stringify({gpu:String(gpu),text:stormGlTextId(),until:Date.now()+STORM_LIMIT_MS}));}catch(_){}
}




const STORM_CAPS=Object.freeze(['off','webgl','simple']);
function stormFor(list,family){
  const f=String(family||'').trim().toLowerCase();let all='';
  for(const entry of String(list||'').split(',')){
    const at=entry.indexOf('=');if(at<=0)continue;
    const name=entry.slice(0,at).trim().toLowerCase(),word=entry.slice(at+1).trim().toLowerCase();
    if(!STORM_CAPS.includes(word))continue;
    if(f&&name===f)return word;
    if(name==='all'&&!all)all=word;
  }
  return all;
}
function stormCount(){
  const v=Number(globalThis.__PARK_STORM_N__);
  return Number.isFinite(v)&&v>=STORM_N_MIN?Math.min(1<<20,Math.round(v/STORM_WG)*STORM_WG):STORM_N;
}
function stormDensity(){
  try{const v=Number(globalThis.__PARK_STORM_DPR__);return Number.isFinite(v)&&v>=1&&v<=STORM_DPR_MAX?v:STORM_DPR_MAX;}catch(_){return STORM_DPR_MAX;}
}
function stormWithin(promise,ms){
  return new Promise((resolve,reject)=>{
    const t=setTimeout(()=>reject(Object.assign(new Error('storm_timeout'),{code:'timeout'})),ms);
    Promise.resolve(promise).then(v=>{clearTimeout(t);resolve(v);},e=>{clearTimeout(t);reject(e);});
  });
}


function stormAgainTest(promise,tries){
  try{
    const n=globalThis.__PARK_STORM_DEVICE_REFUSED__;
    if(typeof n==='number'&&tries<n&&loopbackHost()){
      Promise.resolve(promise).then(d=>{try{d?.destroy?.();}catch(_){}},()=>{});
      return Promise.reject(new Error("Failed to execute 'requestDevice' on 'GPUAdapter': A valid external Instance reference no longer exists."));
    }
  }catch(_){}
  return promise;
}


const STORM_WGSL_COMMON=`
struct Particle { p: vec3f, age: f32, v: vec3f, life: f32 };
struct Storm {
  view: vec4f,
  clock: vec4f,
  axis: vec4f,
  box: vec4f,
  shape: vec4f,
  misc: vec4f,
  tone: vec4f,
  post: vec4f,
  look: vec4f,
  keep: array<vec4f, 16>,
};
fn hashU(n: u32) -> u32 {
  var x = n;
  x = x ^ (x >> 16u); x = x * 0x7feb352du;
  x = x ^ (x >> 15u); x = x * 0x846ca68bu;
  x = x ^ (x >> 16u);
  return x;
}
fn rnd(i: u32, k: u32, seed: u32) -> f32 {
  return f32(hashU(i * 0x9e3779b9u + k * 0x85ebca6bu + seed) & 0xffffffu) / 16777216.0;
}
`;
const STORM_WGSL_SIM=STORM_WGSL_COMMON+`
@group(0) @binding(0) var<uniform> U: Storm;
@group(0) @binding(1) var<storage, read_write> parts: array<Particle>;
fn cell(p: vec2i, seed: u32) -> f32 {
  let h = hashU((bitcast<u32>(p.x) * 73856093u) ^ (bitcast<u32>(p.y) * 19349663u) ^ seed);
  return f32(h & 0xffffu) / 65535.0;
}
fn vnoise(p: vec2f, seed: u32) -> f32 {
  let i = vec2i(floor(p));
  let f = fract(p);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let a = cell(i, seed);
  let b = cell(i + vec2i(1, 0), seed);
  let c = cell(i + vec2i(0, 1), seed);
  let d = cell(i + vec2i(1, 1), seed);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
fn psi(p: vec2f, t: f32, seed: u32) -> f32 {
  return vnoise(p + vec2f(t * 0.23, -t * 0.41), seed) + 0.5 * vnoise(p * 2.03 + vec2f(-t * 0.57, t * 0.31), seed + 17u);
}
/* the curl of a moving noise field: a flow with no sources or sinks, so the particles swirl and never bunch */
fn curl(p: vec2f, t: f32, seed: u32) -> vec2f {
  let e = 0.08;
  let a = psi(p, t, seed);
  let bx = psi(p + vec2f(e, 0.0), t, seed);
  let by = psi(p + vec2f(0.0, e), t, seed);
  return vec2f((by - a) / e, -(bx - a) / e);
}
@compute @workgroup_size(64)
fn born(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= u32(U.view.w)) { return; }
  let seed = u32(U.clock.w);
  let c = U.axis.xy;
  let w = U.box.z;
  var q: Particle;
  let ang = rnd(i, 2u, seed) * 6.2831853;
  let rr = w * (0.08 + 0.34 * sqrt(rnd(i, 3u, seed)));
  q.p = vec3f(c.x + cos(ang) * rr, U.axis.z - rnd(i, 4u, seed) * 10.0, sin(ang) * rr);
  q.v = vec3f(0.0, -(160.0 + 240.0 * rnd(i, 6u, seed)), 0.0);
  q.age = -pow(rnd(i, 1u, seed), 1.35) * U.shape.x;
  q.life = U.misc.z + 0.35 + 0.6 * rnd(i, 7u, seed);
  parts[i] = q;
}
@compute @workgroup_size(64)
fn step(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= u32(U.view.w)) { return; }
  var q = parts[i];
  let dt = U.clock.y;
  let tau = U.clock.x;
  q.age = q.age + dt;
  if (q.age < 0.0 || q.age > q.life) { parts[i] = q; return; }
  let seed = u32(U.clock.w);
  let c = U.axis.xy;
  let floorY = U.axis.z;
  let topY = U.axis.w;
  let Tc = U.misc.y;
  let Tb = U.misc.z;
  let turn = select(-1.0, 1.0, (seed & 1u) == 0u);
  if (dt <= 0.0) { parts[i] = q; return; }
  let p0 = q.p;
  if (tau < Tc) {
    /* the column: a funnel about the stage's axis, wider as it rises; each particle turned on its own orbit (the turn
       itself, so no orbit flies out), drawn to its radius, rising, stirred by the flow; what reaches the top spills */
    let hgt = clamp((floorY - q.p.y) / max(floorY - topY, 1.0), 0.0, 1.4);
    let Rt = U.box.z * (U.shape.y + U.shape.z * hgt) * (0.55 + 0.9 * rnd(i, 8u, seed));
    let om = (4.0 + 3.0 * rnd(i, 9u, seed)) * (1.25 - 0.5 * min(hgt, 1.0)) * turn;
    let spill = smoothstep(0.8, 1.1, hgt) * (0.5 + rnd(i, 16u, seed));
    let cu = curl(q.p.xy / U.shape.w, tau, seed) * U.misc.x;
    var r = vec2f(q.p.x - c.x, q.p.z);
    let cs = cos(om * dt); let sn = sin(om * dt);
    r = vec2f(r.x * cs - r.y * sn, r.x * sn + r.y * cs);
    let rl = max(length(r), 0.01);
    let rl2 = rl + (Rt - rl) * (1.0 - exp(-4.0 * dt)) * (1.0 - spill) + 110.0 * spill * dt;
    r = r / rl * rl2 + vec2f(cu.x, cu.x - cu.y) * dt;
    let vup = -(220.0 + 260.0 * rnd(i, 10u, seed)) * (1.0 - smoothstep(0.7, 1.05, hgt)) + 150.0 * smoothstep(0.95, 1.25, hgt);
    let vy = mix(q.v.y, vup + cu.y, 1.0 - exp(-2.4 * dt));
    q.p = vec3f(c.x + r.x, q.p.y + vy * dt, r.y);
    q.v = (q.p - p0) / dt;
  } else if (tau < Tb) {
    /* drawn in: every particle turned onto a ring of its own about the crown's point, spinning faster to the burst */
    let s = smoothstep(Tc, Tb, tau);
    let Rf = 16.0 + 22.0 * rnd(i, 15u, seed);
    var d = q.p.xy - c;
    let om = (4.0 + 14.0 * s * s) * pow(min(1.0, 48.0 / max(length(d), 1.0)), 1.5) * turn;
    let cs = cos(om * dt); let sn = sin(om * dt);
    d = vec2f(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
    let dl = max(length(d), 0.01);
    let dl2 = dl + (Rf - dl) * (1.0 - exp(-(2.2 + 9.0 * s) * dt));
    q.p = vec3f(c + d / dl * dl2, q.p.z * exp(-4.0 * dt));
    q.v = (q.p - p0) / dt;
  } else {
    if (U.clock.z > 0.5) {
      /* the burst, once, on the frame the storm crosses it: every particle thrown out from its ring DOWN, the lower half
         of a ring's burst and heavier at its bottom, toward your side of the board (the top is the rival's), keeping its
         spin but for any of it that rises */
      let ang = (0.06 + 0.88 * rnd(i, 11u, seed)) * 3.1415927;
      let fall = 0.15 + 0.35 * rnd(i, 12u, seed);
      let dir = normalize(vec3f(cos(ang), sin(ang) + fall, (rnd(i, 13u, seed) - 0.5) * 1.3));
      let spin = q.v * 0.35;
      q.v = dir * (240.0 + 980.0 * pow(rnd(i, 14u, seed), 1.6)) + vec3f(spin.x, max(spin.y, 0.0), spin.z);
    }
    /* the glitter: falling, slowing, stirred (the stir never lifts it: nothing thrown rises) */
    let cu = curl(q.p.xy / (U.shape.w * 1.4), tau, seed + 5u) * (U.misc.x * 4.0);
    q.v = (q.v + vec3f(cu.x, 560.0 + max(cu.y, -300.0), 0.0) * dt) * exp(-dt * 2.1);
    q.p = q.p + q.v * dt;
  }
  parts[i] = q;
}
`;
const STORM_WGSL_DRAW=STORM_WGSL_COMMON+`
@group(0) @binding(0) var<uniform> U: Storm;
@group(0) @binding(1) var<storage, read> parts: array<Particle>;
struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
  @location(1) col: vec4f,
};
@vertex
fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VOut {
  var o: VOut;
  let q = parts[ii];
  if (q.age < 0.0 || q.age > q.life) {
    o.pos = vec4f(2.0, 2.0, 2.0, 1.0); o.uv = vec2f(0.0); o.col = vec4f(0.0);
    return o;
  }
  var corners = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
  let cn = corners[vi];
  let seed = u32(U.clock.w);
  let depth = clamp(q.p.z / max(U.box.z * 0.5, 1.0), -1.0, 1.0);
  let near = 0.5 + 0.5 * depth;
  let spark = rnd(ii, 23u, seed) < U.look.z;
  let size = (0.55 + 0.75 * rnd(ii, 20u, seed)) * (0.7 + 0.6 * near) * U.view.z * select(1.0, 1.35, spark);
  let vel = q.v.xy;
  let sp = length(vel);
  var ax = vec2f(1.0, 0.0);
  if (sp > 1.0) { ax = vel / sp; }
  let ay = vec2f(-ax.y, ax.x);
  let len = size + min(sp * U.tone.w, 20.0);
  let p = q.p.xy + ax * (cn.x * len) + ay * (cn.y * size);
  o.pos = vec4f(p.x / U.view.x * 2.0 - 1.0, 1.0 - p.y / U.view.y * 2.0, 0.0, 1.0);
  o.uv = cn;
  let pick = rnd(ii, 21u, seed);
  var base = vec3f(1.0, 0.62, 0.18);
  if (pick < U.tone.y) { base = vec3f(0.30, 0.70, 1.0); } else if (pick < U.tone.y + U.tone.z || spark) { base = vec3f(1.0, 0.90, 0.70); }
  let u = q.age / q.life;
  let fade = smoothstep(0.0, 0.1, q.age) * (1.0 - smoothstep(0.7, 1.0, u));
  let heat = clamp(sp / 900.0, 0.0, 1.0);
  var tw = 1.0;
  if (U.clock.x >= U.misc.z) { tw = 0.55 + 0.45 * sin(q.age * 31.0 + rnd(ii, 22u, seed) * 6.2831853); }
  let pull = smoothstep(U.misc.y, U.misc.z, U.clock.x) * (1.0 - step(U.misc.z, U.clock.x));
  let I = select(U.look.x, U.look.y, spark) * (1.0 - 0.6 * pull) * fade * tw * (0.45 + 0.55 * near) * (0.75 + 0.5 * heat) * sqrt(size / len);
  o.col = vec4f(base, I);
  return o;
}
@fragment
fn fs(i: VOut) -> @location(0) vec4f {
  let d = i.uv;
  let w = (1.0 - d.y * d.y) * (1.0 - d.x * d.x);
  let a = w * w * i.col.a;
  return vec4f(i.col.rgb * a, a);
}
`;



const STORM_WGSL_FULL=`
struct FOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f };
@vertex
fn full(@builtin(vertex_index) vi: u32) -> FOut {
  var o: FOut;
  let x = f32((vi << 1u) & 2u);
  let y = f32(vi & 2u);
  o.pos = vec4f(x * 2.0 - 1.0, 1.0 - y * 2.0, 0.0, 1.0);
  o.uv = vec2f(x, y);
  return o;
}
`;
const STORM_WGSL_GLOW=STORM_WGSL_FULL+`
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var smp: sampler;
@fragment
fn down(i: FOut) -> @location(0) vec4f {
  let t = 1.0 / vec2f(textureDimensions(src));
  var c = textureSample(src, smp, i.uv + t * vec2f(-1.0, -1.0));
  c = c + textureSample(src, smp, i.uv + t * vec2f(1.0, -1.0));
  c = c + textureSample(src, smp, i.uv + t * vec2f(-1.0, 1.0));
  c = c + textureSample(src, smp, i.uv + t * vec2f(1.0, 1.0));
  return c * 0.25;
}
fn blur(uv: vec2f, dir: vec2f) -> vec4f {
  let t = dir / vec2f(textureDimensions(src));
  var c = textureSample(src, smp, uv) * 0.2270270;
  c = c + (textureSample(src, smp, uv + t * 1.3846154) + textureSample(src, smp, uv - t * 1.3846154)) * 0.3162162;
  c = c + (textureSample(src, smp, uv + t * 3.2307692) + textureSample(src, smp, uv - t * 3.2307692)) * 0.0702703;
  return c;
}
@fragment
fn blurH(i: FOut) -> @location(0) vec4f { return blur(i.uv, vec2f(1.0, 0.0)); }
@fragment
fn blurV(i: FOut) -> @location(0) vec4f { return blur(i.uv, vec2f(0.0, 1.0)); }
`;
const STORM_WGSL_SHOW=STORM_WGSL_COMMON+STORM_WGSL_FULL+`
@group(0) @binding(0) var<uniform> U: Storm;
@group(0) @binding(1) var hdr: texture_2d<f32>;
@group(0) @binding(2) var glow: texture_2d<f32>;
@group(0) @binding(3) var smp: sampler;
/* how much of the storm a pixel shows: none on a performer's box (its corners rounded), all a few px out from it */
fn kept(p: vec2f) -> f32 {
  var m = 1.0;
  let n = u32(U.misc.w);
  for (var k = 0u; k < n; k = k + 1u) {
    let b = U.keep[k];
    let h = (b.zw - b.xy) * 0.5;
    let r = min(h.x, h.y) * 0.8;
    let q = abs(p - (b.xy + b.zw) * 0.5) - h + vec2f(r);
    let d = length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - r;
    m = m * smoothstep(-U.post.z, 0.0, d);
  }
  return m;
}
@fragment
fn show(i: FOut) -> @location(0) vec4f {
  let c = textureLoad(hdr, vec2i(i.pos.xy), 0).rgb + textureSample(glow, smp, i.uv).rgb * U.post.y;
  let m = kept(i.pos.xy / U.post.w);
  let L = max(max(c.r, c.g), max(c.b, 1e-5));
  let T = 1.0 - exp(-L * U.post.x);
  let hot = smoothstep(0.75, 1.0, T) * 0.6;
  let col = mix(c * (T / L), vec3f(T), hot) * m;
  return vec4f(col, T * m);
}
`;




class StormGpu{
  constructor(stage){
    this.stage=stage;this.why='';this.detail='';this.ready=false;this.dead=false;this.starting=false;this.restarts=0;
    this.device=null;this.canvas=null;this.ctx=null;this.tg=null;this.pipes=null;this.format='';
    this.n=stormCount();this.fallback=false;this.info='';
    this.u=new Float32Array(STORM_UNIFORM_BYTES/4);
    this.play=null;
    this.stats={started:0,startMs:0,again:0,plays:0,frames:0,lost:0,errors:0,ended:0,submitMs:0,worstSubmitMs:0,targetMb:0};
  }
  

  async start(fallback){
    if(this.ready||this.dead)return this.ready;
    const t0=performance.now();
    try{
      const gpu=globalThis.navigator?.gpu;
      if(!gpu||typeof gpu.requestAdapter!=='function')return this._no('nogpu');
      if(stormWebKit())return this._no('webkit');
      



      let device=null;
      for(let tries=0;;tries++){
        const adapter=await stormWithin(gpu.requestAdapter({powerPreference:'high-performance'}),STORM_START_MS);
        if(!adapter)return this._no('adapter');
        const info=adapter.info||{};
        this.fallback=info.isFallbackAdapter===true||adapter.isFallbackAdapter===true;
        this.info=[info.vendor,info.architecture].filter(v=>typeof v==='string'&&v).join(' ').slice(0,60);
        if(this.fallback&&fallback!==true)return this._no('fallback');
        const L=adapter.limits||{};
        if(!(L.maxStorageBufferBindingSize>=this.n*STORM_PART_BYTES&&L.maxComputeWorkgroupSizeX>=STORM_WG&&L.maxComputeInvocationsPerWorkgroup>=STORM_WG))return this._no('limits');
        try{device=await stormWithin(stormAgainTest(adapter.requestDevice(),tries),STORM_START_MS);}
        catch(error){
          if(tries<STORM_DEVICE_AGAIN&&error?.code!=='timeout'&&!this.dead){this.stats.again++;continue;}
          throw error;
        }
        break;
      }
      if(!device)return this._no('device');
      if(this.dead){try{device.destroy();}catch(_){}return false;}
      this.device=device;
      device.lost.then(i=>this._lost(device,i)).catch(()=>{});
      try{device.addEventListener('uncapturederror',e=>this._error(device,e?.error));}catch(_){}
      device.pushErrorScope('validation');
      const sim=device.createShaderModule({code:STORM_WGSL_SIM}),draw=device.createShaderModule({code:STORM_WGSL_DRAW});
      const glow=device.createShaderModule({code:STORM_WGSL_GLOW}),show=device.createShaderModule({code:STORM_WGSL_SHOW});
      for(const m of [sim,draw,glow,show]){
        const ci=typeof m.getCompilationInfo==='function'?await stormWithin(m.getCompilationInfo(),STORM_START_MS):null;
        const bad=ci&&ci.messages?ci.messages.find(x=>x.type==='error'):null;
        if(bad)return this._no('shader',bad.message);
      }
      this.format=gpu.getPreferredCanvasFormat();
      const layout=device.createBindGroupLayout({entries:[
        {binding:0,visibility:GPUShaderStage.COMPUTE|GPUShaderStage.VERTEX,buffer:{type:'uniform'}},
        {binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:'storage'}}]});
      const drawLayout=device.createBindGroupLayout({entries:[
        {binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:'uniform'}},
        {binding:1,visibility:GPUShaderStage.VERTEX,buffer:{type:'read-only-storage'}}]});
      const pl=device.createPipelineLayout({bindGroupLayouts:[layout]}),dl=device.createPipelineLayout({bindGroupLayouts:[drawLayout]});
      const add={srcFactor:'one',dstFactor:'one',operation:'add'};
      const post=(module,entryPoint,format)=>device.createRenderPipelineAsync({layout:'auto',vertex:{module,entryPoint:'full'},
        fragment:{module,entryPoint,targets:[{format}]},primitive:{topology:'triangle-list'}});
      const [born,step,render,down,blurH,blurV,toned]=await stormWithin(Promise.all([
        device.createComputePipelineAsync({layout:pl,compute:{module:sim,entryPoint:'born'}}),
        device.createComputePipelineAsync({layout:pl,compute:{module:sim,entryPoint:'step'}}),
        device.createRenderPipelineAsync({layout:dl,vertex:{module:draw,entryPoint:'vs'},
          fragment:{module:draw,entryPoint:'fs',targets:[{format:STORM_HDR,blend:{color:add,alpha:add}}]},
          primitive:{topology:'triangle-list'}}),
        post(glow,'down',STORM_HDR),post(glow,'blurH',STORM_HDR),post(glow,'blurV',STORM_HDR),
        post(show,'show',this.format)]),STORM_START_MS);
      this.pipes={born,step,render,down,blurH,blurV,show:toned};
      this.sampler=device.createSampler({magFilter:'linear',minFilter:'linear',addressModeU:'clamp-to-edge',addressModeV:'clamp-to-edge'});
      this.ubuf=device.createBuffer({size:STORM_UNIFORM_BYTES,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});
      this.pbuf=device.createBuffer({size:this.n*STORM_PART_BYTES,usage:GPUBufferUsage.STORAGE});
      this.bind=device.createBindGroup({layout,entries:[{binding:0,resource:{buffer:this.ubuf}},{binding:1,resource:{buffer:this.pbuf}}]});
      this.drawBind=device.createBindGroup({layout:drawLayout,entries:[{binding:0,resource:{buffer:this.ubuf}},{binding:1,resource:{buffer:this.pbuf}}]});
      

      const tex=device.createTexture({size:[8,8],format:this.format,usage:GPUTextureUsage.RENDER_ATTACHMENT});
      this._targets(8,8);
      this._uniforms(0,1/60,false,{x:2,y:2,box:{x:0,y:0,w:4,h:4},keep:[{x:1,y:1,w:2,h:2}],seed:1},8,8,1);
      device.queue.writeBuffer(this.ubuf,0,this.u);
      this._encode(tex.createView(),true,Math.min(this.n,STORM_WG));
      const err=await stormWithin(device.popErrorScope(),STORM_START_MS);
      if(err)return this._no('pipeline',err.message);
      await stormWithin(device.queue.onSubmittedWorkDone(),STORM_START_MS);
      try{tex.destroy();}catch(_){}
      this._untarget();
      if(this.device!==device||this.dead)return false;
      this._canvas();
      if(!this.ctx)return this._no('context');
      this.ready=true;this.why='';this.detail='';
      this.stats.started++;this.stats.startMs=Math.round(performance.now()-t0);
      return true;
    }catch(error){
      const why=error?.code==='timeout'?'timeout':error?.name==='GPUPipelineError'?'pipeline':'device';
      return this._no(why,error?.message);
    }
  }
  





  _no(why,detail){
    this.why=why;this.ready=false;this.detail=detail?String(detail).slice(0,200):'';
    if(why!=='nogpu'&&why!=='adapter'&&why!=='fallback'&&why!=='limits'&&why!=='webkit'){
      if(why==='shader'||why==='pipeline')this.stage?._fault?.(Object.assign(new Error('storm_'+why+(this.detail?': '+this.detail.slice(0,160):'')),{code:'storm_'+why}));
      stormKeep('gpu',true);
    }
    this._drop();
    return false;
  }
  _canvas(){
    const c=document.createElement('canvas');
    c.className='gpu-storm';c.setAttribute('aria-hidden','true');c.width=1;c.height=1;
    c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:-1;display:block;visibility:hidden;';
    let ctx=null;try{ctx=c.getContext('webgpu');}catch(_){ctx=null;}
    if(!ctx)return;
    ctx.configure({device:this.device,format:this.format,alphaMode:'premultiplied'});
    this.canvas=c;this.ctx=ctx;
  }
  

  _lost(device,info){
    if(device!==this.device)return;
    this.stats.lost++;this.ready=false;this.why='lost';
    const destroyed=info?.reason==='destroyed';
    
    if(!destroyed)stormKeep('gpu',true);
    this._drop();
    if(!destroyed&&this.restarts<STORM_RESTARTS&&!this.dead){this.restarts++;this.stage?._stormRestart?.();}
  }
  


  _error(device,e){
    if(device!==this.device)return;
    this.stats.errors++;
    const ours=typeof GPUValidationError==='function'&&e instanceof GPUValidationError;
    if(ours)this.stage?._fault?.(Object.assign(new Error('storm_error: '+String(e?.message||'').slice(0,160)),{code:'storm_error'}));
    stormKeep('gpu',true);
    this.why='error';this.dead=true;this.ready=false;this._drop();
  }
  


  place(root,after,z){
    const c=this.canvas;if(!c)return;
    if(!root){if(c.parentNode)try{c.remove();}catch(_){}return;}
    const zs=String(z>0?z:DECK_Z);if(c.style.zIndex!==zs)c.style.zIndex=zs;
    if(after&&after.parentNode===root){if(after.nextSibling!==c)root.insertBefore(c,after.nextSibling);}
    else if(c.parentNode!==root||c.nextSibling!==null)root.appendChild(c);
  }
  _uniforms(tau,dt,burst,o,W,H,density){
    const u=this.u,T=STORM_TIMES,S=STORM_SHAPE,K=STORM_TONE,P=STORM_POST,Li=STORM_LIGHT;
    u[0]=W;u[1]=H;u[2]=1;u[3]=this.n;
    u[4]=tau;u[5]=dt;u[6]=burst?1:0;u[7]=o.seed>>>0||1;
    u[8]=o.x;u[9]=o.y;u[10]=o.box.y+o.box.h-6;u[11]=o.box.y+8;
    u[12]=o.box.x;u[13]=o.box.y;u[14]=o.box.w;u[15]=o.box.h;
    u[16]=T.born;u[17]=S.r0;u[18]=S.r1;u[19]=S.noise;
    u[20]=S.turb;u[21]=T.drawIn;u[22]=T.burst;u[23]=Math.min(STORM_KEEP_MAX,o.keep.length);
    u[24]=1;u[25]=K.blue;u[26]=K.white;u[27]=K.streak;
    u[28]=P.exposure;u[29]=P.glow;u[30]=P.keepSoft;u[31]=density;
    u[32]=Li.dust*Math.min(1,16384/this.n);u[33]=Li.spark;u[34]=Math.min(1,Li.sparks/this.n);u[35]=0;
    for(let k=0;k<STORM_KEEP_MAX;k++){const b=o.keep[k],j=36+k*4;
      if(b){u[j]=b.x;u[j+1]=b.y;u[j+2]=b.x+b.w;u[j+3]=b.y+b.h;}else{u[j]=u[j+1]=u[j+2]=u[j+3]=0;}}
  }
  

  _targets(w,h){
    const T=this.tg;
    if(T&&T.w===w&&T.h===h)return;
    this._untarget();
    const device=this.device,P=this.pipes,use=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING;
    const gw=Math.max(1,w>>2),gh=Math.max(1,h>>2);
    const hdr=device.createTexture({size:[w,h],format:STORM_HDR,usage:use});
    const g1=device.createTexture({size:[gw,gh],format:STORM_HDR,usage:use}),g2=device.createTexture({size:[gw,gh],format:STORM_HDR,usage:use});
    const hv=hdr.createView(),v1=g1.createView(),v2=g2.createView(),smp=this.sampler;
    const bg=(pipe,entries)=>device.createBindGroup({layout:pipe.getBindGroupLayout(0),entries});
    this.tg={w,h,hdr,g1,g2,hv,v1,v2,
      down:bg(P.down,[{binding:0,resource:hv},{binding:1,resource:smp}]),
      blurH:bg(P.blurH,[{binding:0,resource:v1},{binding:1,resource:smp}]),
      blurV:bg(P.blurV,[{binding:0,resource:v2},{binding:1,resource:smp}]),
      show:bg(P.show,[{binding:0,resource:{buffer:this.ubuf}},{binding:1,resource:hv},{binding:2,resource:v1},{binding:3,resource:smp}])};
    const mb=(w*h+gw*gh*2)*8/1048576;if(mb>this.stats.targetMb)this.stats.targetMb=Math.round(mb*10)/10;
  }
  _untarget(){
    const T=this.tg;this.tg=null;
    if(T)for(const t of [T.hdr,T.g1,T.g2])try{t.destroy();}catch(_){}
  }
  _pass(enc,view,pipe,group){
    const rp=enc.beginRenderPass({colorAttachments:[{view,clearValue:{r:0,g:0,b:0,a:0},loadOp:'clear',storeOp:'store'}]});
    rp.setPipeline(pipe);rp.setBindGroup(0,group);rp.draw(3);rp.end();
  }
  _encode(view,born,n){
    const device=this.device,P=this.pipes,T=this.tg,enc=device.createCommandEncoder(),groups=Math.ceil(n/STORM_WG);
    const cp=enc.beginComputePass();
    cp.setBindGroup(0,this.bind);
    if(born){cp.setPipeline(P.born);cp.dispatchWorkgroups(groups);}
    cp.setPipeline(P.step);cp.dispatchWorkgroups(groups);
    cp.end();
    const rp=enc.beginRenderPass({colorAttachments:[{view:T.hv,clearValue:{r:0,g:0,b:0,a:0},loadOp:'clear',storeOp:'store'}]});
    rp.setPipeline(P.render);rp.setBindGroup(0,this.drawBind);rp.draw(6,n);rp.end();
    this._pass(enc,T.v1,P.down,T.down);
    this._pass(enc,T.v2,P.blurH,T.blurH);
    this._pass(enc,T.v1,P.blurV,T.blurV);
    this._pass(enc,view,P.show,T.show);
    device.queue.submit([enc.finish()]);
  }
  

  begin(o,W,H,dpr){
    if(!this.ready||!this.canvas||!this.device)return false;
    const d=Math.max(1,Math.min(stormDensity(),dpr||1));
    const w=Math.max(1,Math.round(W*d)),h=Math.max(1,Math.round(H*d));
    try{
      if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h;}
      this._targets(w,h);
    }catch(error){this._error(this.device,error);return false;}
    this.play={o,W,H,d,last:-1,born:true,burst:false,shown:false};
    this.stats.plays++;
    return true;
  }
  
  frame(ms,tau){
    const p=this.play;if(!p||!this.ready||!this.ctx)return false;
    const dt=p.last<0?0:Math.min(0.05,Math.max(0,(ms-p.last)/1000));
    p.last=ms;
    const burst=!p.burst&&tau>=STORM_TIMES.burst;if(burst)p.burst=true;
    const t=performance.now();
    try{
      this._uniforms(tau,p.born?0:dt,burst,p.o,p.W,p.H,p.d);
      this.device.queue.writeBuffer(this.ubuf,0,this.u);
      this._encode(this.ctx.getCurrentTexture().createView(),p.born,this.n);
      p.born=false;
      if(!p.shown){p.shown=true;this.canvas.style.visibility='visible';}
    }catch(error){
      this._error(this.device,error);
      return false;
    }
    const spent=performance.now()-t,S=this.stats;
    S.frames++;S.submitMs+=spent;if(spent>S.worstSubmitMs)S.worstSubmitMs=spent;
    return true;
  }
  
  end(){
    if(!this.play)return;
    this.play=null;this.stats.ended++;
    const c=this.canvas;
    if(c){c.style.visibility='hidden';if(c.width!==1||c.height!==1){c.width=1;c.height=1;}}
    this._untarget();
  }
  _drop(){
    this.play=null;this.ready=false;
    try{this.ctx?.unconfigure?.();}catch(_){}
    try{this.canvas?.remove();}catch(_){}
    this._untarget();
    try{this.pbuf?.destroy();}catch(_){}
    try{this.ubuf?.destroy();}catch(_){}
    const d=this.device;this.device=null;this.canvas=null;this.ctx=null;this.pipes=null;this.pbuf=null;this.ubuf=null;this.bind=null;this.drawBind=null;
    try{d?.destroy();}catch(_){}
  }
  destroy(){this.dead=true;this._drop();}
  report(){
    const s=this.stats;
    return {ready:this.ready,why:this.why,detail:this.detail,n:this.n,fallback:this.fallback,info:this.info,format:this.format,started:s.started,startMs:s.startMs,again:s.again,
      plays:s.plays,frames:s.frames,ended:s.ended,lost:s.lost,errors:s.errors,restarts:this.restarts,targetMb:s.targetMb,
      submitMs:s.frames?Math.round(s.submitMs/s.frames*1000)/1000:0,worstSubmitMs:Math.round(s.worstSubmitMs*1000)/1000};
  }
}








const STORM_GL_VERTEX=`in vec2 aCorner;
in vec4 aA;
in vec4 aB;
in vec4 aC;
${SHOW_MATRIX}uniform vec4 uS0;
uniform vec4 uS1;
uniform vec4 uS2;
uniform vec4 uS3;
uniform vec4 uS4;
uniform vec4 uK0;
uniform vec4 uK1;
uniform vec4 uK2;
uniform vec4 uK3;
uniform vec4 uK4;
uniform vec4 uK5;
uniform vec4 uK6;
uniform vec4 uK7;
out vec2 vUV;
out vec4 vCol;
float keepD(vec2 p,vec4 b){
  if(b.z<=b.x)return 1.0e4;
  vec2 h=(b.zw-b.xy)*0.5;
  float r=min(h.x,h.y)*0.8;
  vec2 q=abs(p-(b.xy+b.zw)*0.5)-h+vec2(r);
  return length(max(q,vec2(0.0)))+min(max(q.x,q.y),0.0)-r;
}
vec3 column(float a){
  float H=max(uS1.z-uS1.w,1.0);
  float hg=(220.0+260.0*aA.y)*a/H;
  float hs=hg<0.8?hg:0.8+0.25*(1.0-exp(-(hg-0.8)/0.25));
  float Rt=uS2.z*(uS4.x+uS4.y*hs)*(0.55+0.9*aA.w);
  float R0=uS2.z*(0.08+0.34*sqrt(fract(aA.w*7.31+0.13)));
  float R=Rt+(R0-Rt)*exp(-4.0*a)+300.0*max(0.0,hs-0.85);
  float om=(4.0+3.0*aA.z)*(1.25-0.5*min(hs,1.0))*uS3.z;
  float th=aB.x*6.2831853+uS3.w+om*a;
  return vec3(uS1.x+R*cos(th),uS1.z-H*hs,R*sin(th));
}
vec3 drawn(float u,vec3 c){
  vec2 d0=c.xy-uS1.xy;
  float l0=max(length(d0),0.5);
  float Rf=16.0+22.0*aB.y;
  float l=Rf+(l0-Rf)*exp(-(2.2*u+9.0*u*u));
  float f=pow(min(1.0,48.0/max(l,1.0)),1.5);
  float ph=atan(d0.y,d0.x)+uS3.z*(4.0*u+18.67*u*u*u)*f;
  return vec3(uS1.xy+l*vec2(cos(ph),sin(ph)),c.z*exp(-4.0*u));
}
vec3 thrown(float u,vec3 b,vec3 bp){
  float ang=(0.06+0.88*aB.w)*3.1415927;
  vec3 dir=normalize(vec3(cos(ang),sin(ang)+0.15+0.35*aC.y,(fract(aB.w*13.7)-0.5)*1.3));
  vec3 sp=(b-bp)*21.875;
  vec3 v0=dir*(240.0+980.0*pow(aC.x,1.6))+vec3(sp.x,max(sp.y,0.0),sp.z);
  float e=1.0-exp(-2.1*u);
  return b+v0*e/2.1+vec3(0.0,560.0*(u/2.1-e/4.41),0.0);
}
vec3 at(float t,float born){
  if(t<uS0.z)return column(max(t-born,0.0));
  vec3 c=column(max(uS0.z-born,0.0));
  if(t<uS0.w)return drawn(t-uS0.z,c);
  float ub=uS0.w-uS0.z;
  return thrown(t-uS0.w,drawn(ub,c),drawn(max(ub-0.016,0.0),c));
}
void main(void){
  float t=uS0.x,born=pow(aA.x,1.35)*uS0.y,age=t-born,life=uS0.w+0.35+0.6*aB.z;
  if(age<0.0||age>life){gl_Position=vec4(2.0,2.0,2.0,1.0);vUV=vec2(0.0);vCol=vec4(0.0);return;}
  vec3 p=at(t,born),q=at(max(t-0.016,0.0),born);
  vec2 vel=(p.xy-q.xy)/0.016;
  float sp=length(vel);
  vec2 ax=sp>1.0?vel/sp:vec2(1.0,0.0);
  vec2 ay=vec2(-ax.y,ax.x);
  float near=0.5+0.5*clamp(p.z/max(uS2.z*0.5,1.0),-1.0,1.0);
  float size=uS3.x*(0.7+0.7*aC.w)*(0.7+0.6*near);
  float len=size+min(sp*0.014,20.0);
  float u=age/life;
  float fade=smoothstep(0.0,0.1,age)*(1.0-smoothstep(0.7,1.0,u));
  float heat=clamp(sp/900.0,0.0,1.0);
  float tw=t>=uS0.w?0.55+0.45*sin(age*31.0+aC.z*40.0):1.0;
  float pull=t>=uS0.z&&t<uS0.w?smoothstep(uS0.z,uS0.w,t):0.0;
  float kd=min(min(min(keepD(p.xy,uK0),keepD(p.xy,uK1)),min(keepD(p.xy,uK2),keepD(p.xy,uK3))),min(min(keepD(p.xy,uK4),keepD(p.xy,uK5)),min(keepD(p.xy,uK6),keepD(p.xy,uK7))));
  float m=smoothstep(0.0,4.0,kd);
  vec3 base=aC.z<uS4.z?vec3(0.30,0.70,1.0):aC.z<uS4.z+uS4.w?vec3(1.0,0.90,0.70):vec3(1.0,0.62,0.18);
  vCol=vec4(base,uS3.y*fade*tw*(0.45+0.55*near)*(0.75+0.5*heat)*sqrt(size/len)*(1.0-0.6*pull)*m);
  float room=max(kd,0.0)+1.0,ea=min(len*2.5,room),ec=min(size*2.5,room);
  vUV=vec2(aCorner.x*ea/len,aCorner.y*ec/size);
  vec2 pos=p.xy+ax*(aCorner.x*ea)+ay*(aCorner.y*ec);
  mat3 mt=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((mt*vec3(pos,1.0)).xy,0.0,1.0);
}`;
const STORM_GL_FRAGMENT=`in vec2 vUV;
in vec4 vCol;
void main(void){
  float r2=dot(vUV,vUV);
  float i=(exp(-r2*2.0)+0.15*exp(-r2*0.35))*vCol.a;
  finalColor=vec4(vCol.rgb*i,0.0);
}`;











const STORM_GL_WAYS=GL_WAYS;






class StormGl{
  constructor(stage,way=0){
    const P=stage.P,name='hr-storm'+(way>0?'-w'+way:''),text=glWorded(STORM_GL_VERTEX,STORM_GL_FRAGMENT,way);
    this.stage=stage;this.P=P;this.way=way;
    this.stats={frames:0,draws:0,warmed:0,last:0};
    this.program=new P.GlProgram({name,vertex:text.vertex,fragment:text.fragment,preferredVertexPrecision:'highp',preferredFragmentPrecision:'highp'});
    this.names=new Map([[this.program,name]]);this.programs={storm:this.program};
    const st=new P.State();st.blend=true;st.blendMode='screen';st.culling=false;st.depthTest=false;
    this.state=st;
    this.local=new P.UniformGroup({uTransformMatrix:{value:new P.Matrix(),type:'mat3x3<f32>'}});
    const v4=()=>({value:new Float32Array(4),type:'vec4<f32>'});
    this.u=new P.UniformGroup({uS0:v4(),uS1:v4(),uS2:v4(),uS3:v4(),uS4:v4(),uK0:v4(),uK1:v4(),uK2:v4(),uK3:v4(),uK4:v4(),uK5:v4(),uK6:v4(),uK7:v4()});
    const n=STORM_GL_RICH_N,F=STORM_GL_FLOATS,d=new Float32Array(n*4*F);
    

    let seed=0x5707a;
    for(let i=0;i<n;i++){
      const tl=i*4*F,tr=tl+F,br=tr+F,bl=br+F;
      d[tl]=-1;d[tl+1]=-1;d[tr]=1;d[tr+1]=-1;
      d[br]=1;d[br+1]=1;d[bl]=-1;d[bl+1]=1;
      
      for(let j=2;j<F;j++){
        seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;
        d[tl+j]=d[tr+j]=d[br+j]=d[bl+j]=(seed>>>0)/4294967296;
      }
    }
    this.buf=new P.Buffer({data:d,usage:P.BufferUsage.VERTEX});
    const idx=new Uint16Array(n*6);
    for(let i=0;i<n;i++){const v=i*4,k=i*6;idx[k]=v;idx[k+1]=v+1;idx[k+2]=v+2;idx[k+3]=v;idx[k+4]=v+2;idx[k+5]=v+3;}
    this.idx=new P.Buffer({data:idx,usage:P.BufferUsage.INDEX});
    const s=F*4;
    this.geom=new P.Geometry({attributes:{aCorner:{buffer:this.buf,format:'float32x2',stride:s,offset:0},
      aA:{buffer:this.buf,format:'float32x4',stride:s,offset:8},aB:{buffer:this.buf,format:'float32x4',stride:s,offset:24},
      aC:{buffer:this.buf,format:'float32x4',stride:s,offset:40}},indexBuffer:this.idx,topology:'triangle-list'});
    this.shader=new P.Shader({glProgram:this.program,resources:{localUniforms:this.local,storm:this.u}});
    this.drawOpts={geometry:this.geom,shader:this.shader,state:this.state,size:6,start:0,instanceCount:1};
    this.bufferBytes=d.byteLength+idx.byteLength;
    this.count=0;
  }
  

  begin(play,tau,half){
    if(!play||!(tau>=0)||tau>STORM_TIMES.end)return false;
    const U=this.u.uniforms,T=STORM_TIMES,S=STORM_SHAPE,K=STORM_TONE,b=play.box;
    U.uS0[0]=tau;U.uS0[1]=T.born;U.uS0[2]=T.drawIn;U.uS0[3]=T.burst;
    U.uS1[0]=play.x;U.uS1[1]=play.y;U.uS1[2]=b.y+b.h-6;U.uS1[3]=b.y+8;
    U.uS2[0]=b.x;U.uS2[1]=b.y;U.uS2[2]=b.w;U.uS2[3]=b.h;
    const rich=play.rich===true&&!half;
    U.uS3[0]=STORM_GL_SIZE*(rich?STORM_GL_RICH_SIZE:1);U.uS3[1]=STORM_GL_GAIN*(rich?STORM_GL_RICH_GAIN:1);U.uS3[2]=(play.seed&1)===0?1:-1;U.uS3[3]=(play.seed>>>8)%6283/1000;
    U.uS4[0]=S.r0;U.uS4[1]=S.r1;U.uS4[2]=K.blue;U.uS4[3]=K.white;
    const KB=[U.uK0,U.uK1,U.uK2,U.uK3,U.uK4,U.uK5,U.uK6,U.uK7];
    for(let k=0;k<STORM_GL_KEEP;k++){const q=play.keep[k],u=KB[k];if(q){u[0]=q.x;u[1]=q.y;u[2]=q.x+q.w;u[3]=q.y+q.h;}else u[0]=u[1]=u[2]=u[3]=0;}
    this.count=rich?STORM_GL_RICH_N:half?STORM_GL_N>>1:STORM_GL_N;
    return true;
  }
  
  draw(r,res,fx,fy){
    if(!(this.count>0))return;
    this.local.uniforms.uTransformMatrix.set(fx,0,0,fy,0,0);
    const o=this.drawOpts;
    this.shader.groups[100]=r.globalUniforms.bindGroup;
    o.geometry=this.geom;o.shader=this.shader;o.state=this.state;o.size=this.count*6;o.start=0;o.instanceCount=1;
    r.encoder.draw(o);
    this.stats.draws++;this.stats.frames++;this.stats.last=this.count;this.stage.fc.draws++;
    this.count=0;
  }
  

  warm(){
    const P=this.P,r=this.stage.renderer,rt=P.RenderTexture.create({width:4,height:4,resolution:1});
    const root=new P.Container();
    root.addChild(new P.RenderContainer({render:rr=>{
      this.local.uniforms.uTransformMatrix.identity();
      this.u.uniforms.uS0[0]=-1;
      const o=this.drawOpts;this.shader.groups[100]=rr.globalUniforms.bindGroup;
      o.geometry=this.geom;o.shader=this.shader;o.state=this.state;o.size=6;o.start=0;o.instanceCount=1;
      rr.encoder.draw(o);
    }}));
    try{
      r.render({container:root,target:rt,clear:true,clearColor:[0,0,0,0]});
      this.stats.warmed++;
    }finally{
      try{root.destroy({children:true});}catch(_){}
      this.stage.unbind(rt.source);
      rt.destroy(true);
    }
  }
  report(){return {...this.stats,n:STORM_GL_N};}
  destroy(){try{this.geom.destroy();}catch(_){}for(const b of [this.buf,this.idx])try{b.destroy();}catch(_){}}
}



























const TRICK_LOOKS=true;
function trickLooksOn(local){try{return switchOn(TRICK_LOOKS,globalThis.__PARK_TRICK_LOOKS__,local);}catch(_){return false;}}

const TRICK_ORDER=Object.freeze(['field','lite','part','keep','half','frost','look']);

const TL_MODE=Object.freeze({glow:1,ring:2,fog:3,frostglass:4,water:5,caustic:6,beam:7,arc:8,tiles:9,streak:10,frostfloor:11,
  neon:12,dim:13,puddle:14,speed:15,star:16,fieldlines:17,drips:18,shock:19,bars:20,wash:21,haze:22});

const TL_SHAPE=Object.freeze({sparkle:1,confetti:2,coin:3,streak:4,ring:5,drop:6,flake:7,petal:8,kernel:9,puff:10,shard:11,
  bubble:12,fly:13,note:14,chunk:15});
const TL_FIELD_MAX=512,TL_FV=24;








const TL_SHAPE_MIN=1024;
const TL_BOX=Object.freeze([-1,-1,1,-1,1,1,-1,1]),TL_Z4=Object.freeze([0,0,0,0]);

const TL_FRAME=Object.freeze([[-1,-1,1,-1,2,-3,-2,-3],[1,-1,1,1,2,3,2,-3],[1,1,-1,1,-2,3,2,3],[-1,1,-1,-1,-2,-3,-2,3]]);
const TL_POLY=(()=>{const o={};for(const N of [8,16]){const C=new Float64Array(2*N);
  for(let k=0;k<N;k++){const a=(2*k+1)*Math.PI/N;C[2*k]=Math.cos(a);C[2*k+1]=Math.sin(a);}o[N]={N,C,ro:1/Math.cos(Math.PI/N)};}
  return Object.freeze(o);})();
const TL_PART_FLOATS=21,TL_PART_BYTES=TL_PART_FLOATS*4;

const TL_PRESETS=Object.freeze({
  drops:{n:[40,48],shape:TL_SHAPE.drop,angle:-Math.PI/2,spread:1.25,speed:[90,300],gravity:[620,760],drag:[0.2,0.6],life:[0.55,0.95],
    size:[1.6,3.0],sizeEnd:0.7,stretch:0.006,colors:[0xd9f6ff,0x8fe0ff,0xffffff,0x5ccaf5],alpha:0.95},
  mist:{n:[10,14],shape:TL_SHAPE.puff,spread:Math.PI,speed:[10,50],gravity:[-30,-10],drag:[1.5,2.5],life:[0.8,1.4],size:[10,18],sizeEnd:1.8,
    colors:[0xeaf9ff,0xffffff],alpha:0.45},
  sparkles:{n:[14,20],shape:TL_SHAPE.sparkle,spread:Math.PI,speed:[30,150],gravity:[20,80],drag:[1.5,2.5],life:[0.5,1.1],size:[3,7],sizeEnd:0.2,
    spin:[-2,2],colors:[0xffffff,0xfff4cc]},
  sparks:{n:[28,36],shape:TL_SHAPE.streak,spread:Math.PI,speed:[200,520],gravity:[300,500],drag:[2.2,3.2],life:[0.35,0.7],size:[2.5,4],sizeEnd:0.3,
    stretch:0.012,colors:[0xfff1b0,0xffffff]},
  snow:{n:[34,42],shape:TL_SHAPE.chunk,angle:-Math.PI/2,spread:1.5,speed:[80,280],gravity:[500,640],drag:[0.6,1.2],life:[0.6,1.1],size:[1.8,3.6],sizeEnd:0.6,
    spin:[-8,8],colors:[0xffffff,0xeaf6ff,0xd6ecff]},
  powder:{n:[12,16],shape:TL_SHAPE.puff,spread:Math.PI,speed:[20,90],gravity:[-20,20],drag:[2,3],life:[0.7,1.2],size:[8,15],sizeEnd:1.7,
    colors:[0xffffff,0xeef8ff],alpha:0.6},
  flakes:{n:[60,70],shape:TL_SHAPE.flake,angle:Math.PI/2,spread:0.5,speed:[30,90],gravity:[10,30],drag:[0.5,1],life:[1.4,2.4],size:[2.2,4.6],sizeEnd:0.9,
    spin:[-3,3],sway:[6,16],flip:[2,5],colors:[0xffffff,0xeaf6ff],alpha:0.95},
  shards:{n:[22,28],shape:TL_SHAPE.shard,angle:-Math.PI/2,spread:1.6,speed:[140,360],gravity:[700,900],drag:[0.3,0.8],life:[0.6,1.0],size:[3,6.5],sizeEnd:0.8,
    spin:[-14,14],flip:[6,14],colors:[0xdff5ff,0xbfe8ff,0xffffff],alpha:0.95},
  petals:{n:[44,56],shape:TL_SHAPE.petal,angle:-Math.PI/2,spread:1.5,speed:[60,220],gravity:[90,150],drag:[1.4,2.2],life:[1.4,2.2],size:[3.6,5.6],sizeEnd:0.9,
    spin:[-5,5],sway:[8,20],flip:[4,9],colors:[0xff3d6e,0xff6b8e,0xe0234f,0xffb3c6,0xff8fab]},
  kernels:{n:[26,32],shape:TL_SHAPE.kernel,angle:-Math.PI/2,spread:1.1,speed:[200,420],gravity:[820,980],drag:[0,0],life:[1.1,1.6],size:[3.4,5.2],sizeEnd:1,
    spin:[-9,9],rest:[0.42,0.58],colors:[0xfff6dc,0xfff0c2,0xffffff]},
  confetti:{n:[60,80],shape:TL_SHAPE.confetti,angle:-Math.PI/2,spread:0.6,speed:[300,620],gravity:[300,380],drag:[1.4,2],life:[1.8,2.6],size:[2.6,4.2],sizeEnd:1,
    spin:[-6,6],flip:[5,12],sway:[6,16],colors:[0xff5a7a,0xffd34d,0x5ad1ff,0x9dff6a,0xc27bff,0xffffff]},
  burst:{n:[46,60],shape:TL_SHAPE.streak,spread:Math.PI,speed:[90,240],gravity:[40,90],drag:[1.4,2],life:[0.8,1.3],size:[2,3.2],sizeEnd:0.2,stretch:0.02,
    colors:[0xffffff]},
  bubbles:{n:[14,18],shape:TL_SHAPE.bubble,angle:-Math.PI/2,spread:0.5,speed:[30,90],gravity:[-80,-40],drag:[1,2],life:[0.8,1.4],size:[2,4],sizeEnd:1,
    sway:[3,8],colors:[0xe8fbff],alpha:0.8},
  flies:{n:[5,6],shape:TL_SHAPE.fly,spread:Math.PI,speed:[20,50],gravity:[0,0],drag:[0,0],life:[7,8],size:[2.6,3.2],sizeEnd:1,sway:[18,30],flip:[60,80],
    colors:[0x1a1a1a],orbit:1},
  notes:{n:[10,12],shape:TL_SHAPE.note,angle:-Math.PI/2,spread:0.5,speed:[40,80],gravity:[-30,-10],drag:[0.5,1],life:[1.4,2],size:[5,7],sizeEnd:0.9,
    sway:[6,14],spin:[-1,1],colors:[0xffffff]},
  steam:{n:[8,10],shape:TL_SHAPE.puff,angle:-Math.PI/2,spread:0.4,speed:[30,70],gravity:[-30,-10],drag:[1,2],life:[0.8,1.3],size:[5,9],sizeEnd:2,
    colors:[0xffffff],alpha:0.35},
  dust:{n:[10,14],shape:TL_SHAPE.puff,angle:-Math.PI/2,spread:1.2,speed:[30,110],gravity:[-10,30],drag:[2,3],life:[0.5,0.9],size:[5,9],sizeEnd:1.8,
    colors:[0xe8dcc6,0xd9cbb2],alpha:0.6},
  rockets:{n:1,shape:TL_SHAPE.streak,angle:-Math.PI/2,spread:0.05,speed:[520,600],gravity:[380,420],drag:[0.4,0.5],life:[0.55,0.6],size:[2.6,3],sizeEnd:0.6,
    stretch:0.03,colors:[0xfff1c8]},
  firework:{n:[54,64],shape:TL_SHAPE.sparkle,spread:Math.PI,speed:[110,230],gravity:[60,110],drag:[1.3,1.8],life:[0.9,1.4],size:[2.4,4],sizeEnd:0.3,
    spin:[-2,2],colors:[0xffffff]},
});






const TL_FIELD_VERTEX=`#version 300 es
in vec2 aPos;
in vec2 aL;
in vec4 aM;
in vec4 aS;
in vec4 aP;
in vec4 aQ;
in vec4 aC;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
out vec2 vL;
flat out vec4 vM;
flat out vec4 vS;
flat out vec4 vP;
flat out vec4 vQ;
flat out vec4 vC;
void main(void){
  vL=aL;vM=aM;vS=aS;vP=aP;vQ=aQ;vC=aC;
  mat3 mt=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((mt*vec3(aPos,1.0)).xy,0.0,1.0);
}`;





const TL_NOISE_N=256;
const TL_VN_TABLE=`uniform highp sampler2D uNoise;
float vn(vec2 p){vec2 i=floor(p),f=p-i;vec2 u=f*f*(3.0-2.0*f);
  return texture(uNoise,(i+u)*(1.0/${TL_NOISE_N}.0)+(0.5/${TL_NOISE_N}.0)).r;}
`;




const TL_NOISE_TABLE=false;
const TL_VN_HASH=`float vn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(h2(i),h2(i+vec2(1.0,0.0)),u.x),mix(h2(i+vec2(0.0,1.0)),h2(i+vec2(1.0,1.0)),u.x),u.y);}
`;
function tlHashNoise(){try{const v=globalThis.__PARK_TL_HASH__;if(v===true||v===false)return v;}catch(_){}return !TL_NOISE_TABLE;}


function tlPlain(){try{return globalThis.__PARK_TL_PLAIN__===true;}catch(_){return false;}}




















const TL_KEEP=true;
const TL_KEEP_QUIET=30,TL_KEEP_MIN=1.25,TL_KEEP_IDLE_MS=2000;
function tlKeepOn(){try{const v=globalThis.__PARK_TL_KEEP__;if(v===true||v===false)return v;}catch(_){}return TL_KEEP;}




const TL_KEEP_B=true,TL_KEEP_BOX_GAIN=4;
function tlKeepBOn(){try{const v=globalThis.__PARK_TL_KEEP_B__;if(v===true||v===false)return v;}catch(_){}return TL_KEEP_B;}










const TL_KEEP_VERTEX=`#version 300 es
in vec2 aPosition;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main(void){
  mat3 m=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((m*vec3(aPosition,1.0)).xy,0.0,1.0);
}`;
const TL_KEEP_FRAGMENT=`#version 300 es
precision highp float;
uniform highp sampler2D uTexture;
out vec4 finalColor;
void main(void){finalColor=texelFetch(uTexture,ivec2(gl_FragCoord.xy),0);}`;










const TL_FOG_HALF=true;
function tlFogHalf(){try{const v=globalThis.__PARK_TL_FOG_HALF__;if(v===true||v===false)return v;}catch(_){}return TL_FOG_HALF;}
const TL_HALF_VERTEX=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main(void){
  mat3 m=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((m*vec3(aPosition,1.0)).xy,0.0,1.0);
  vUV=aUV;
}`;
const TL_HALF_FRAGMENT=`#version 300 es
precision highp float;
in vec2 vUV;
uniform highp sampler2D uTexture;
out vec4 finalColor;
void main(void){finalColor=texture(uTexture,vUV);}`;


















const TL_FROST_KEEP=true,TL_FROST_MARGIN=2,TL_FROST_MAX=2048,TL_FROST_GAP=2,TL_FROST_BUDGET=131072;
function tlFrostKeep(){try{const v=globalThis.__PARK_TL_FROST_KEEP__;if(v===true||v===false)return v;}catch(_){}return TL_FROST_KEEP;}


function tlFrostStep(res){return Math.max(1,res||1);}
const TL_NOISE=`float h1(float n){return fract(sin(n)*43758.5453123);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
${TL_VN_TABLE}float fbm(vec2 p){float s=0.0,a=0.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=0.5;}return s;}
float fbm3(vec2 p){float s=0.0,a=0.5;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.07+vec2(5.3,1.9);a*=0.5;}return s;}
float rbox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+vec2(r);return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r;}
`;

const TL_FROST_FRAGMENT=`#version 300 es
in vec2 vL;
flat in vec4 vM;
flat in vec4 vS;
out vec4 finalColor;
${TL_NOISE}void main(void){
  vec2 px=vL*vS.xy;
  float n=fbm(px/11.0+vM.z*3.0)*255.0;
  finalColor=vec4(floor(n)/255.0,fract(n),0.0,1.0);
}`;

const TL_FIELD_FRAGMENT=`#version 300 es
in vec2 vL;
flat in vec4 vM;
flat in vec4 vS;
flat in vec4 vP;
flat in vec4 vQ;
flat in vec4 vC;
out vec4 finalColor;
uniform vec4 uBlend;
${TL_NOISE}/* a box's edge where it is part of a stage's floor (vM.w the floor above it, vS.w below, px): the floor's round box
   (its corners at the floor's own ends) cut square by the box itself, so a half is round at the stage's end only */
float rcl(vec2 p,vec2 b,float r){float t=max(vM.w,0.0),u=max(vS.w,0.0);if(t+u<=0.0)return rbox(p,b,r);
  return max(rbox(p-vec2(0.0,(u-t)*0.5),vec2(b.x,b.y+(t+u)*0.5),r),rbox(p,b,0.0));}
/* (THE FROST'S GRAIN KEPT: a frost glass field's fbm read from its place in the kept target, vQ: where its px 0, 0
   lies there and the target's step a px; two bytes, the grain times 255's whole part and its fraction) */
uniform highp sampler2D uFrost;
float frostN(vec2 p){vec4 g=texture(uFrost,vQ.xy+p*vQ.zw);return g.r+g.g*(1.0/255.0);}
float caust(vec2 uv,float t){
  vec2 p=mod(uv*6.2831853,6.2831853)-250.0;vec2 i=p;float c=1.0;
  for(int n=0;n<4;n++){float tt=t*(1.0-(3.5/float(n+1)));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));
    c+=1.0/length(vec2(p.x/(sin(i.x+tt)/0.005),p.y/(cos(i.y+tt)/0.005)));}
  c/=4.0;c=1.17-pow(c,1.4);return clamp(pow(abs(c),8.0),0.0,1.5);
}
void main(void){
  float m=vM.x,t=vM.y,sd=vM.z,res=max(vS.z,1.0);
  vec2 L=vL,px=vL*vS.xy;
  float aa=1.0/res;
  vec3 c=vC.rgb;float a=0.0;
  if(m<1.5){
    float k=vP.x>0.0?vP.x:2.6;
    a=exp(-dot(L,L)*k)*(1.0-smoothstep(0.85,1.0,length(L)));
  }else if(m<2.5){
    float r=length(L),w=max(vP.y,0.001);
    if(vP.z>0.0){
      float dr=(r-vP.x-w*0.7)/w,dg=(r-vP.x)/w,db=(r-vP.x+w*0.7)/w;
      vec3 k3=vec3(exp(-dr*dr),exp(-dg*dg),exp(-db*db));
      a=max(k3.r,max(k3.g,k3.b));c=mix(c,vec3(1.0),0.3)*k3/max(a,0.001);
    }else{float d=(r-vP.x)/w;a=exp(-d*d);}
/*H*/  }else if(m<3.5){
    float e=rcl(px,vS.xy,vP.y);
    float inside=clamp(0.5-e*res,0.0,1.0);
    float y01=(px.y+vS.y)/(2.0*vS.y);
    /* (none of it here, so no noise asked: outside its box, none asked, or above the highest its top can reach (its
       noise d at most 0.9375, so its line at most 0.153 lower)) */
    if(inside>0.0&&vP.x>0.0&&y01+0.154>1.0-vP.z-0.18){
      vec2 uv=px/38.0+vec2(sd*7.0,0.0);
      vec2 q=vec2(fbm3(uv*0.8+vec2(0.0,t*0.18)),fbm3(uv*0.8+vec2(5.2,1.3)-vec2(t*0.13,0.0)));
      float d=fbm(uv*1.15+2.2*q+vec2(t*0.06,-t*0.16));
      float fill=smoothstep(1.0-vP.z-0.18,1.0-vP.z+0.04,y01+(d-0.5)*0.35);
      float edge=smoothstep(0.0,14.0,-e);
      float dens=smoothstep(0.3,0.72,d)*fill*(0.35+0.65*edge);
      if(dens>0.0){
        float lit=clamp((d-fbm(uv*1.15+2.2*q+vec2(t*0.06,-t*0.16)+vec2(0.0,0.09)))*9.0+0.5,0.0,1.0);
        vec3 dark=vQ.rgb,light=vC.rgb;
        c=mix(dark,light,smoothstep(0.35,0.65,lit)*0.8+0.2*step(0.62,d));
        a=dens*vP.x*inside;
      }
    }
  }else if(m<4.5){
    float e=-rcl(px,vS.xy,vP.y);
    float inside=clamp(e*res+0.5,0.0,1.0);
    /* (none here: outside its box, thawed, or deeper in than the frost can reach, its noise n at most 0.9375) */
    if(inside>0.0&&vP.z<1.0&&e<vP.x*vS.x*1.15*1.294){
      float n=vQ.z>0.0?frostN(px):fbm(px/11.0+sd*3.0);
      float reach=vP.x*vS.x*1.15*(0.45+0.9*n);
      float frost=smoothstep(reach,reach-7.0,e);
      float f1=abs(sin((px.x+px.y)*0.32+n*9.0)),f2=abs(sin((px.x-px.y)*0.29+n*7.0));
      float fern=pow(1.0-min(f1,f2),5.0);
      float speck=step(0.93,h2(floor(px*0.7)+floor(t*3.0)))*0.8;
      a=frost*(0.42+0.5*fern+speck*0.3)*(1.0-vP.z)*inside;
      c=mix(vec3(0.8,0.92,1.0),vec3(1.0),fern*0.6+speck);
    }
  }else if(m<5.5){
    float e=rcl(px,vS.xy,vP.y);
    float inside=clamp(0.5-e*res,0.0,1.0);
    float top=-vS.y+(1.0-vP.x)*2.0*vS.y;
    float s=top+vP.z*sin(px.x*0.075+t*5.0)+0.55*vP.z*sin(px.x*0.17-t*7.3+sd*5.0);
    float depth=px.y-s;
    float body=smoothstep(-1.0,1.0,depth);
    float foam=exp(-pow(depth/2.2,2.0))*vP.w*(0.7+0.3*vn(vec2(px.x*0.3+t*4.0,sd)));
    float cs=caust(px/46.0+vec2(sd,0.0),t*0.9+sd*10.0);
    vec2 bq=vec2(px.x*0.22,px.y*0.22+t*4.0);float bub=step(0.93,h2(floor(bq)))*smoothstep(0.34,0.2,length(fract(bq)-0.5))*body;
    vec3 deep=vec3(0.12,0.45,0.85),shal=vec3(0.45,0.85,1.0);
    vec3 wc=mix(shal,deep,clamp(depth/(2.0*vS.y),0.0,1.0))+vec3(0.85,0.95,1.0)*cs*0.55+vec3(bub);
    a=(body*(0.34+cs*0.25+bub*0.4)+foam)*inside;
    c=(wc*body*(0.34+cs*0.25+bub*0.4)+vec3(1.0)*foam)/max(a,0.001);
    a=min(a,0.92);
  }else if(m<6.5){
    float e=rcl(px,vS.xy,vP.y);
    float inside=clamp(0.5-e*res,0.0,1.0)*smoothstep(0.0,18.0,-e);
    a=caust(px/max(vP.z,1.0)+vec2(sd*3.0,0.0),t+sd*7.0)*vP.x*inside;
  }else if(m<7.5){
    float al=(L.y+1.0)*0.5;
    float w=mix(vP.x,1.0,al);
    float x=L.x/max(w,0.001);
    float prof=(1.0-smoothstep(0.55,1.0,abs(x)))*(0.55+0.45*exp(-x*x*4.0));
    float dust=pow(vn(px/2.6+vec2(sd*9.0,-t*5.0)),10.0)*4.0+pow(vn(px/5.0+vec2(-t*2.0,t*3.0)),6.0)*1.2;
    a=prof*((0.55+0.45*(1.0-al))*vP.y+dust*vP.z)*smoothstep(-1.0,-0.85,L.y);
  }else if(m<8.5){
    float x01=(L.x+1.0)*0.5,taper=sin(3.1415927*x01);
    float q=floor(t*vP.z);
    float o1=(fbm(vec2(x01*7.0,sd*13.0+q*1.7))-0.5)*2.0*vP.x*taper;
    float o2=(fbm(vec2(x01*9.0+3.0,sd*7.0+q*2.3))-0.5)*2.0*vP.x*1.3*taper;
    float d1=abs(px.y-o1),d2=abs(px.y-o2);
    float w=max(vP.y,0.5);
    float core=exp(-pow(d1/w,2.0))+0.55*exp(-pow(d2/(w*0.7),2.0));
    float glow=exp(-d1/(w*4.0))*0.55+exp(-d2/(w*4.0))*0.25;
    a=(core+glow)*vP.w*smoothstep(0.0,0.04,x01)*smoothstep(1.0,0.96,x01);
    c=mix(vC.rgb,vec3(1.0),clamp(core*0.8,0.0,1.0));
/*h*/  }else if(m<9.5){
    float e=rcl(px,vS.xy,vP.w);
    float inside=clamp(0.5-e*res,0.0,1.0);
    vec2 g=(px+vS.xy)/vP.z;vec2 cell=floor(g),f=fract(g)-0.5;
    float hh=h2(cell+vec2(floor(t*vQ.x),sd));
    float sq=1.0-smoothstep(0.36,0.44,max(abs(f.x),abs(f.y)));
    float lit=step(0.5,hh)*(0.35+0.65*(1.0-vP.x)*(1.0-vP.x))+0.12;
    float y01=(px.y+vS.y)/(2.0*vS.y);
    float toward=vQ.y>0.0?y01:1.0-y01;
    a=sq*lit*vP.y*inside*(0.3+0.7*toward);
    float hk=fract(hh*7.31);
    c=hk<0.34?vC.rgb:(hk<0.67?vec3(1.0,0.42,0.86):vec3(1.0,0.86,0.4));
  }else if(m<10.5){
    a=exp(-L.y*L.y*vP.x)*exp(-abs(L.x)*vP.y)*(1.0-smoothstep(0.9,1.0,abs(L.x)));
/*H*/  }else if(m<11.5){
    float r=length(L);
    /* (none here: thawed, or past the farthest its fingers reach, fing at most 0.9375) */
    if(vP.y<1.0&&r<vP.x*1.1232){
      float ang=atan(L.y,L.x);
      float fing=fbm(vec2(ang*2.2+sd*5.0,sd*3.0));
      float reach=vP.x*(0.42+0.75*fing);
      float frost=smoothstep(reach,reach-0.07,r);
      float lines=pow(1.0-abs(sin(ang*13.0+fbm(L*5.0+sd)*5.0)),9.0);
      float speck=step(0.9,h2(floor(px*0.8)));
      a=frost*(0.32+0.6*lines+0.25*speck)*(1.0-vP.y);
      c=mix(vec3(0.78,0.92,1.0),vec3(1.0),lines*0.7+speck*0.5);
    }
/*h*/  }else if(m<12.5){
    float d=rcl(px,vQ.xy,vP.y);
    a=(exp(-abs(d)/max(vP.z,0.5))*0.75+exp(-abs(d)*res*0.6)*0.6)*vP.x;
  }else if(m<13.5){
    float d=length(px-vP.xy);
    a=smoothstep(vP.z,vP.z+vP.w,d);
/*H*/  }else if(m<14.5){
    float r=length(L);float w=vn(vec2(atan(L.y,L.x)*2.0+sd,t*0.7))*0.1;
    float body=smoothstep(1.0,0.86,r+w);
    float rim=exp(-pow((r+w-0.82)/0.07,2.0));
    float rip=0.0;
    for(int i=0;i<2;i++){float u=fract(t*0.7+float(i)*0.5);rip+=exp(-pow((r-u*0.9)/0.05,2.0))*(1.0-u);}
    a=(body*0.5+rim*0.55+rip*0.4*body)*vP.x;
    c=mix(vC.rgb,vec3(1.0),(rim*0.7+rip*0.6)/(0.5+rim*0.55+rip*0.4+0.001));
/*h*/  }else if(m<15.5){
    float r=length(L),ang=atan(L.y,L.x);
    float k=floor((ang+3.1415927)/6.2831853*48.0);
    float on=step(0.55,h1(k+sd*31.0));
    float f=fract((ang+3.1415927)/6.2831853*48.0);
    float thin=1.0-smoothstep(0.15,0.45,abs(f-0.5));
    a=on*thin*smoothstep(vP.x,vP.x+0.12,r)*(1.0-smoothstep(0.8,1.0,r))*vP.y;
  }else if(m<16.5){
    float r=length(L),ang=atan(L.y,L.x)+sd;
    float n=max(vP.x,3.0);
    float rad=0.52+0.48*pow(abs(cos(ang*n*0.5)),3.0);
    float ins=clamp((rad-r)*res*vS.x+0.5,0.0,1.0);
    float core=smoothstep(rad,rad*0.35,r);
    a=ins*vP.y;
    c=mix(vC.rgb,vec3(1.0),core);
  }else if(m<17.5){
    vec2 q=L*vec2(1.0,1.5);float r=length(q),ang=atan(q.y,q.x);
    float ring=fract(r*4.0-t*1.4);
    float band=exp(-pow((ring-0.5)/0.08,2.0));
    float dash=smoothstep(0.35,0.5,fract(ang*3.0+t*0.8+sd));
    a=band*dash*(1.0-smoothstep(0.6,1.0,r))*smoothstep(0.08,0.2,r)*vP.x;
  }else if(m<18.5){
    float e=rcl(px,vS.xy,vP.y);
    float inside=clamp(0.5-e*res,0.0,1.0);
    float col=floor((px.x+vS.x)/6.0);float hh=h1(col+sd*17.0);
    float on=step(0.62,hh);
    float sp=0.25+hh*0.5;
    float head=fract(t*sp+hh*3.0)*2.6-0.3;
    float y01=(px.y+vS.y)/(2.0*vS.y);
    float trail=smoothstep(head-0.35,head,y01)*(1.0-smoothstep(head,head+0.02,y01));
    float xin=1.0-smoothstep(0.6,1.0,abs(fract((px.x+vS.x)/6.0)-0.5)*2.6);
    float edge=1.0-smoothstep(4.0,vS.x*0.45,-e);
    a=on*trail*xin*edge*inside*vP.x;
  }else if(m<19.5){
    float r=length(L),w=max(vP.y,0.001),d=(r-vP.x)/w;
    /* (past 2 widths out or 2.9 in, each of its terms under a hundred-thousandth) */
    if(d<2.0&&d>-2.9){
      vec3 k3=vec3(exp(-pow(d-0.45,2.0)*5.0),exp(-pow(d-0.15,2.0)*5.0),exp(-pow(d+0.15,2.0)*5.0));
      float dark=exp(-pow(d+0.9,2.0)*3.0)*0.4;
      a=max(k3.r,max(k3.g,k3.b))*vP.z;
      c=(k3*vP.z)/max(a,0.001);
      a+=dark*vP.z*(1.0-uBlend.x);
      c=c*(a-dark*vP.z*(1.0-uBlend.x))/max(a,0.001);
    }
/*H*/  }else if(m<20.5){
    float e=rcl(px,vS.xy,vP.w);
    float inside=clamp(0.5-e*res,0.0,1.0);
    float n=max(vP.x,2.0);
    float xb=(px.x+vS.x)/(2.0*vS.x)*n;float b=floor(xb),f=fract(xb);
    float hgt=(0.25+0.75*vn(vec2(b*1.7,t*3.0+sd)))*vP.y;
    float y01=1.0-(px.y+vS.y)/(2.0*vS.y);
    float on=(1.0-smoothstep(0.3,0.42,abs(f-0.5)))*step(y01,hgt);
    float seg=1.0-smoothstep(0.32,0.45,abs(fract(y01*14.0)-0.5));
    a=on*seg*inside*vP.z;
    c=mix(vC.rgb,vQ.rgb,y01);
/*h*/  }else if(m<21.5){
    float e=rcl(px,vS.xy,vP.y);
    a=clamp(0.5-e*res,0.0,1.0)*vP.x*(1.0-smoothstep(0.0,vS.y*2.0*vP.z+0.001,abs(px.y-vS.y*vP.w)));
/*H*/  }else{
    float n=fbm(px/7.0+vec2(sd,-t*2.4));
    a=smoothstep(0.55,0.8,n)*(1.0-smoothstep(0.6,1.0,length(L)))*vP.x;
/*h*/  }
  a*=vC.a;
  if(uBlend.x>0.5)finalColor=vec4(c*a,0.0);
  else finalColor=vec4(c*a,a);
}`;




const TL_HEAVY=[3,4,5,6,7,8,11,14,20,22].reduce((a,m)=>{a[m]=1;return a;},new Uint8Array(32));








const tlModes=names=>names.reduce((a,k)=>{a[TL_MODE[k]]=1;return a;},new Uint8Array(32));
const TL_STEP_CUT=Object.freeze([tlModes(['fog','frostglass','water','caustic','beam','arc','frostfloor','puddle','bars','haze','dim','wash']),
  tlModes(['fog','frostglass','puddle','water','caustic','haze'])]);
const TL_STEP_PARTS=Object.freeze([0.35,0.6]);

function tlStepShare(p,o,share){
  const n=o&&o.n!==undefined?o.n:p.n,k=v=>Math.max(1,Math.round(Number(v)*share));
  return Object.assign({},o||null,{n:Array.isArray(n)?[k(n[0]),k(n[1])]:k(n)});
}
const TL_FIELD_LITE=TL_FIELD_FRAGMENT.replace(/\/\*H\*\/[\s\S]*?\/\*h\*\//g,'');






const TL_PART_VERTEX=`in vec2 aCorner;
in vec4 aA;
in vec4 aB;
in vec4 aC;
in vec4 aD;
in vec4 aE;
in vec4 aColor;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
uniform vec4 uClock;
out vec2 vUV;
out vec4 vColor;
out vec4 vShape;
out float vAdd;
float bounceY(float y,float v,float g,float fl,float rest,float tt){
  for(int i=0;i<6;i++){
    float A=0.5*g,C=y-fl,disc=v*v-4.0*A*C;
    float s=(A>0.0&&disc>=0.0)?(-v+sqrt(disc))/(2.0*A):1e6;
    if(s<=0.0001)s=1e6;
    if(s>=tt)return y+v*tt+A*tt*tt;
    tt-=s;v=-(v+g*s)*rest;y=fl;
    if(abs(v)<18.0)return fl;
  }
  return fl;
}
void main(void){
  vAdd=uClock.w;
  float shape=aD.w,life=aA.w,age=uClock.x-aA.z;
  if(age<0.0||age>life){gl_Position=vec4(2.0,2.0,2.0,1.0);vUV=vec2(0.0);vColor=vec4(0.0);vShape=vec4(0.0);return;}
  float k=aB.w,e=exp(-k*age),m=k>0.0001?(1.0-e)/k:age,g=k>0.0001?(age-m)/k:0.5*age*age;
  vec2 p=aA.xy+aB.xy*m+vec2(0.0,aB.z*g);
  vec2 vel=aB.xy*e+vec2(0.0,aB.z*m);
  if(aE.x>0.0&&k<=0.0001){p.y=bounceY(aA.y,aB.y,aB.z,aE.x,aE.y,age);}
  if(aE.w>aE.z){float span=aE.w-aE.z,u=p.x-aE.z,mm=mod(u,2.0*span);p.x=aE.z+(mm<span?mm:2.0*span-mm);}
  float seed=aD.x;
  p.x+=aD.y*sin(seed*6.2831853+age*(1.7+seed*2.3));
  float u=age/life,size=mix(aC.x,aC.y,u);
  vec2 c=aCorner;float shade=1.0;vec2 ax;vec2 ay;
  if(shape>3.5&&shape<4.5||shape>5.5&&shape<6.5){
    float sp=length(vel);
    ax=sp>0.001?vel/sp:vec2(0.0,1.0);ay=vec2(-ax.y,ax.x);
    vec2 hw=shape<4.5?vec2(size*(1.0+sp*aC.w),size*0.22):vec2(size*(1.0+sp*aC.w),size);
    c=c*hw;
  }else{
    float ang=aC.z+aC.w*age,cs=cos(ang),sn=sin(ang);
    ax=vec2(cs,sn);ay=vec2(-sn,cs);
    float flip=aD.z>0.0?cos(aD.z*age+seed*6.2831853):1.0;
    shade=flip;
    float fx=shape>12.5&&shape<13.5?1.0:flip;
    c=vec2(c.x*size*(abs(fx)<0.12?0.12*sign(fx+0.0001):fx),c.y*size);
  }
  if(uClock.w>0.5&&(shape<1.5||shape>3.5&&shape<4.5))c*=2.0;
  vUV=aCorner*(uClock.w>0.5&&(shape<1.5||shape>3.5&&shape<4.5)?2.0:1.0);
  p+=ax*c.x+ay*c.y;
  mat3 mt=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((mt*vec3(p,1.0)).xy,0.0,1.0);
  float fade=smoothstep(0.0,0.05,u)*(1.0-smoothstep(0.72,1.0,u));
  float a=aColor.a*fade;
  vColor=vec4(aColor.rgb*a,a);
  vShape=vec4(shape,size*uClock.z,shade,seed);
}`;
const TL_PART_FRAGMENT=`in vec2 vUV;
in vec4 vColor;
in vec4 vShape;
in float vAdd;
void main(void){
  vec2 q=vUV;float s=vShape.x,px=max(vShape.y,1.0),sh=vShape.z,seed=vShape.w;
  float a=0.0;vec3 tint=vec3(1.0);vec3 spec=vec3(0.0);
  float r=length(q);
  /* (the angle round the centre asked by the three shapes that use it alone: an arc tangent costs a phone's GPU dear) */
  if(s<1.5){
    vec2 b=abs(q);
    float core=exp(-dot(q,q)*14.0);
    float rays=exp(-b.x*px*0.35)*max(0.0,1.0-b.y)+exp(-b.y*px*0.35)*max(0.0,1.0-b.x);
    a=min(1.0,core+rays)+(vAdd>0.5?0.35*exp(-dot(q,q)*0.9):0.0);
  }else if(s<2.5){
    vec2 b=abs(q)-vec2(1.0,0.5);a=clamp(0.5-max(b.x,b.y)*px*0.5,0.0,1.0);tint=vec3(0.5+0.5*abs(sh));
    spec=vec3(smoothstep(0.85,1.0,abs(sh))*0.5);
  }else if(s<3.5){
    a=clamp((1.0-r)*px*0.5+0.5,0.0,1.0);tint=vec3(0.72+0.4*abs(sh));
  }else if(s<4.5){
    a=smoothstep(-1.0,0.5,q.x)*(1.0-smoothstep(0.75,1.0,q.x))*max(0.0,1.0-q.y*q.y)+(vAdd>0.5?0.3*exp(-dot(q*vec2(0.5,1.0),q*vec2(0.5,1.0))*1.2):0.0);
  }else if(s<5.5){
    float x=(r-0.8)*9.0;a=exp(-x*x);
  }else if(s<6.5){
    vec2 d=q*vec2(1.0,1.0+0.35*q.x);
    float e=length(d);
    a=clamp((0.95-e)*px*0.5+0.5,0.0,1.0);
    tint=vec3(0.85+0.15*q.x);
    spec=vec3(exp(-pow(length(q-vec2(0.35,-0.35))/0.22,2.0))*0.9);
  }else if(s<7.5){
    float ang=atan(q.y,q.x),k6=abs(sin(3.0*ang));
    float line=exp(-pow(k6*r*7.0,2.0))*smoothstep(1.0,0.55,r);
    float tw=exp(-pow(abs(sin(3.0*ang+1.5708))*r*9.0,2.0))*smoothstep(0.62,0.4,r)*step(0.3,r);
    a=clamp(max(line,tw)+exp(-r*r*14.0),0.0,1.0);
    tint=vec3(0.8+0.2*abs(sh));
  }else if(s<8.5){
    float x=q.x,w=0.62*pow(max(0.0,1.0-x*x),0.55)*(x<0.0?1.0:1.0-0.35*x);
    a=clamp((w-abs(q.y))*px*0.5+0.5,0.0,1.0)*step(-1.0,x);
    float base=smoothstep(-1.0,0.4,x);
    tint=mix(vec3(0.55),vec3(1.0),base)*(0.5+0.5*abs(sh));
    spec=vec3(smoothstep(0.8,1.0,sh)*0.45*exp(-q.y*q.y*8.0));
  }else if(s<9.5){
    float ang=atan(q.y,q.x),bump=0.78+0.11*sin(ang*5.0+seed*6.2831853)+0.07*sin(ang*3.0+1.0+seed*3.0);
    a=clamp((bump-r)*px*0.5+0.5,0.0,1.0);
    vec2 hl=q-vec2(-0.3,-0.35);
    tint=mix(vec3(1.0,0.86,0.45),vec3(1.0),smoothstep(0.0,0.55,r))*(0.86+0.14*(1.0-q.y));
    spec=vec3(exp(-dot(hl,hl)*9.0)*0.35);
  }else if(s<10.5){
    a=exp(-r*r*2.6)*(1.0-smoothstep(0.85,1.0,r));
  }else if(s<11.5){
    vec2 v0=vec2(0.0,-1.0),v1=vec2(0.8,0.55),v2=vec2(-0.6,0.8);
    float d0=(q.x-v0.x)*(v1.y-v0.y)-(q.y-v0.y)*(v1.x-v0.x);
    float d1=(q.x-v1.x)*(v2.y-v1.y)-(q.y-v1.y)*(v2.x-v1.x);
    float d2=(q.x-v2.x)*(v0.y-v2.y)-(q.y-v2.y)*(v0.x-v2.x);
    float ins=min(-d0,min(-d1,-d2));
    a=clamp(ins*px*0.45+0.5,0.0,1.0);
    tint=vec3(0.75+0.25*abs(sh));
    spec=vec3(smoothstep(0.85,1.0,sh)*0.9);
  }else if(s<12.5){
    float rim=exp(-pow((r-0.82)/0.12,2.0));
    float hl=exp(-pow(length(q-vec2(-0.32,-0.36))/0.2,2.0));
    a=clamp(rim*0.8+hl+0.08,0.0,1.0)*step(r,1.0);
  }else if(s<13.5){
    float body=clamp((0.42-length(q*vec2(1.0,1.2)))*px*0.5+0.5,0.0,1.0);
    vec2 wq=vec2(abs(q.x)-0.45,q.y+0.35);
    float wing=clamp((0.42-length(wq*vec2(1.0,1.0/max(0.25,abs(sh)))))*px*0.5+0.5,0.0,1.0);
    a=max(body,wing*0.55);
    tint=mix(vec3(1.0),vec3(6.0),wing*(1.0-body));
  }else if(s<14.5){
    float head=clamp((0.32-length((q-vec2(-0.22,0.45))*vec2(1.0,1.4)))*px*0.5+0.5,0.0,1.0);
    float stem=clamp((0.07-abs(q.x-0.08))*px*0.5+0.5,0.0,1.0)*step(-0.75,q.y)*step(q.y,0.45);
    float flag=clamp((0.12-abs(q.y+0.62-q.x*0.4))*px*0.5+0.5,0.0,1.0)*step(0.05,q.x)*step(q.x,0.55);
    a=max(head,max(stem,flag));
  }else{
    float ang=atan(q.y,q.x),bump=0.8+0.14*sin(ang*4.0+seed*9.0);
    a=clamp((bump-r)*px*0.5+0.5,0.0,1.0);
    tint=vec3(0.82+0.18*(1.0-q.y)*0.5);
  }
  finalColor=vAdd>0.5?vec4((vColor.rgb*tint+spec*vColor.a)*a,0.0):vec4(vColor.rgb*tint+spec*vColor.a,vColor.a)*a;
}`;




const tlLookFragment=()=>FRAGMENT_HEAD+`uniform vec4 uLook;
uniform vec4 uLookC;
`+FRAGMENT_AREA+TL_NOISE+`float al(vec2 o){return texture(uTexture,clamp(vUV+o,vClamp.xy,vClamp.zw)).a;}
void main(void){
  vec4 tex=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw));
  float cov=edges()*clips();
  float p=vColor.a,m=uLook.x,t=uLook.y;vec2 tx=uLook.zw;
  vec2 lc=vEdge.xy/max(vEdge.zw,vec2(1.0));
  vec2 lp=vEdge.xy*uLookC.w;
  float A=tex.a;vec3 C=A>0.0001?tex.rgb/A:vec3(0.0);
  float aU=al(vec2(0.0,-tx.y*2.5)),aD=al(vec2(0.0,tx.y*2.5)),aL=al(vec2(-tx.x*2.5,0.0)),aR=al(vec2(tx.x*2.5,0.0));
  float rimTop=clamp((A-aU)*1.5,0.0,1.0),edge=clamp(A*4.0-(aU+aD+aL+aR),0.0,1.0);
  float lum=dot(C,vec3(0.299,0.587,0.114));
  vec3 o=C;float oa=A;
  if(m<2.5)C=mix(C,vec3(0.588,0.843,1.0),0.42*uLookC.y);
  if(m<1.5){
    float n=fbm(lp*0.09+3.1);
    float front=1.0-p*1.3;
    float cover=smoothstep(front-0.06,front+0.06,lc.y+(n-0.5)*0.35);
    vec2 g=lp*0.085;vec2 cell=floor(g+vec2(fbm3(lp*0.05)*1.4));float fh=h2(cell);
    vec3 ice=mix(vec3(0.52,0.78,1.0)*(0.35+0.9*lum),vec3(0.9,0.97,1.0),0.15+0.15*fh);
    float sw=fract(t*0.42);float band=lc.x*0.7+(1.0-lc.y)*0.9-(sw*2.6-0.7);float gl=exp(-band*band*55.0);
    float crack=pow(1.0-abs(sin(lp.x*0.21+fbm3(lp*0.07)*9.0)),26.0)*uLookC.x;
    vec3 c=mix(C,ice,cover*0.7)+cover*(vec3(0.85,0.95,1.0)*(gl*0.75+edge*0.65+rimTop*0.5)+vec3(1.0)*crack*0.8);
    o=c;oa=A;
  }else if(m<2.5){
    float aU5=al(vec2(0.0,-tx.y*5.0));
    float cap=clamp((A-aU5)*0.85+rimTop*0.35,0.0,1.0)*smoothstep(0.0,0.4,p)*smoothstep(0.3,0.5,fbm(lp*0.18+2.0));
    float cover=cap*0.85;
    float crust=smoothstep(0.38,0.66,fbm(lp*0.22+7.0));
    vec3 snow=vec3(0.95,0.98,1.0)*(0.9+0.1*crust);
    o=mix(C*mix(vec3(1.0),vec3(0.92,0.97,1.05),p),snow,cover)+(p*edge*0.3)*vec3(0.85,0.95,1.0);
  }else if(m<3.5){
    vec3 wet=pow(C,vec3(1.35))*vec3(0.86,0.93,1.04)+vec3(0.0,0.015,0.05);
    float col=floor(lc.x*11.0+fbm3(lp*0.05)*3.0);float hh=h1(col*7.13+3.0);
    float flow=fract(lc.y*0.9-t*(0.55+hh*0.6)+hh*5.0);
    float xin=1.0-smoothstep(0.05,0.3,abs(fract(lc.x*11.0+fbm3(lp*0.05)*3.0)-0.5));
    float streak=xin*smoothstep(0.0,0.25,flow)*(1.0-smoothstep(0.25,0.34,flow))*step(0.35,hh);
    float sheen=rimTop*0.5+edge*0.1;
    vec2 dq=lp*0.3;float drop=step(0.975,h2(floor(dq)))*smoothstep(0.3,0.12,length(fract(dq)-0.5))*0.9;
    o=mix(C,wet,p)+p*(vec3(0.8,0.93,1.0)*(streak*0.85+sheen*0.5)+vec3(drop));
  }else if(m<4.5){
    float k=pow(1.0-lc.y,1.3);
    float sw=fract(t*0.55);float band=lc.x*0.8-lc.y*0.4-(sw*2.4-0.8);float gl=exp(-band*band*40.0);
    vec2 gq=lp*0.22;float sp=pow(h2(floor(gq)+floor(t*5.0)),40.0)*smoothstep(0.34,0.0,length(fract(gq)-0.5))*2.2;
    o=C*(1.0+0.4*p*k)+p*uLookC.rgb*(rimTop*0.8+edge*0.25+0.08*k+gl*0.45)+vec3(sp*p);
  }else if(m<5.5){
    o=mix(C,vec3(1.0,0.99,0.95),p);
  }else if(m<6.5){
    float wob=sin(lc.y*19.0+t*6.0)*0.5+sin(lc.y*7.0-t*3.7)*0.5;
    vec4 t2=texture(uTexture,clamp(vUV+vec2(wob*tx.x*1.8*p,0.0),vClamp.xy,vClamp.zw));
    float A2=t2.a;vec3 C2=A2>0.0001?t2.rgb/A2:vec3(0.0);
    o=mix(C2,C2*vec3(0.72,1.06,0.55)+vec3(0.02,0.06,0.0),0.6*p);oa=A2;
  }else if(m<7.5){
    o=mix(C,uLookC.rgb,0.55)+uLookC.rgb*edge*0.5;oa=A*p;
  }else if(m<8.5){
    float wob=sin(lc.y*26.0-t*5.0)*1.6;
    vec4 t2=texture(uTexture,clamp(vUV+vec2(wob*tx.x,0.0),vClamp.xy,vClamp.zw));
    float A2=t2.a;vec3 C2=A2>0.0001?t2.rgb/A2:vec3(0.0);
    o=mix(C2*0.75,vec3(0.45,0.72,0.95),0.35);oa=A2*p*smoothstep(0.15,0.95,lc.y);
  }else{
    float cr=pow(abs(sin(fbm(lp*0.16+vec2(t*9.0,0.0))*18.0)),18.0);
    o=mix(C,C*0.55+vec3(0.45,0.85,1.0)*0.6,p)+p*vec3(0.7,0.95,1.0)*(cr*1.2+edge*0.6);
  }
  float k=cov;
  finalColor=vec4(o*oa,oa)*k;
}`;

const TL_LOOKS=Object.freeze({ice:1,snow:2,frost:2,wet:3,gold:4,flash:5,haze:6,ghost:7,reflect:8,jolt:9});
function tlHex(hex){return [((hex>>16)&255)/255,((hex>>8)&255)/255,(hex&255)/255];}


class TlParticles{
  constructor(tl,o){
    const P=tl.P;
    this.tl=tl;this.add=o.add===true;this.capacity=o.capacity;this.random=celRng(o.seed);
    this.next=0;this.used=0;this.lastEnd=-1;this.dirtyLo=Infinity;this.dirtyHi=-1;
    const fl=TL_PART_FLOATS+2,st=fl*4;
    this.data=new Float32Array(this.capacity*4*fl);this.u32=new Uint32Array(this.data.buffer);
    this.buf=new P.Buffer({data:this.data,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    const at=(offset,format)=>({buffer:this.buf,format,stride:st,offset});
    const idx=new Uint16Array(this.capacity*6);
    for(let i=0;i<this.capacity;i++){const v=i*4,k=i*6;idx[k]=v;idx[k+1]=v+1;idx[k+2]=v+2;idx[k+3]=v;idx[k+4]=v+2;idx[k+5]=v+3;}
    this.idx=new P.Buffer({data:idx,usage:P.BufferUsage.INDEX});
    this.geom=new P.Geometry({attributes:{aCorner:at(0,'float32x2'),aA:at(8,'float32x4'),aB:at(24,'float32x4'),aC:at(40,'float32x4'),
      aD:at(56,'float32x4'),aE:at(72,'float32x4'),aColor:at(88,'unorm8x4')},indexBuffer:this.idx,topology:'triangle-list'});
    this.bytes=this.data.byteLength+idx.byteLength;
    this.clock=new P.UniformGroup({uClock:{value:new Float32Array([0,1,1,this.add?1:0]),type:'vec4<f32>'}});
    this.shader=new P.Shader({glProgram:tl.programs.part,resources:{localUniforms:tl.local,clock:this.clock}});
  }
  live(now){return this.used>0&&now<=this.lastEnd;}
  _write(slot,v){
    const F=this.data,U=this.u32,fl=TL_PART_FLOATS+2;
    for(let k=0;k<4;k++){
      const b=(slot*4+k)*fl;
      F[b]=k===0||k===3?-1:1;F[b+1]=k<2?-1:1;
      for(let i=0;i<20;i++)F[b+2+i]=v[i];
      U[b+22]=v[20];
    }
    if(slot<this.dirtyLo)this.dirtyLo=slot;if(slot>this.dirtyHi)this.dirtyHi=slot;
  }
  burst(p,x,y,o,now){
    const R=this.random,get=k=>o&&o[k]!==undefined?o[k]:p[k];
    const n=Math.min(this.capacity,Math.max(0,Math.round(celSpan(R,get('n'))))|0);
    if(n===0)return 0;
    if(now>this.lastEnd){this.next=0;this.used=0;}
    const shape=get('shape')|0,colors=get('colors')||[0xffffff],alpha=get('alpha')??1;
    const box=get('box'),radius=get('radius')||0,angle=get('angle')??-Math.PI/2,spread=get('spread')??Math.PI;
    const sizeEnd=get('sizeEnd')??1,stretch=get('stretch')||0,floor=get('floor')||0,walls=get('walls')||null,orbit=get('orbit')||0;
    const v=new Array(21);
    for(let i=0;i<n;i++){
      if(this.next>=this.capacity)this.next=0;
      const slot=this.next++;
      let px=x,py=y;
      if(box){px+=(R()-0.5)*box[0];py+=(R()-0.5)*box[1];}
      if(radius>0){const a=R()*Math.PI*2,d=Math.sqrt(R())*radius;px+=Math.cos(a)*d;py+=Math.sin(a)*d;}
      const a=angle+(R()*2-1)*spread,sp=celSpan(R,get('speed'));
      const life=Math.max(0.05,celSpan(R,get('life'))),delay=celSpan(R,get('delay'));
      const s0=celSpan(R,get('size')),t0=now+delay;
      v[0]=px;v[1]=py;v[2]=t0;v[3]=life;
      v[4]=Math.cos(a)*sp;v[5]=Math.sin(a)*sp;v[6]=celSpan(R,get('gravity'));v[7]=celSpan(R,get('drag'));
      v[8]=s0;v[9]=s0*sizeEnd;v[10]=celSpan(R,get('angle0'))||R()*6.2832;v[11]=shape===TL_SHAPE.streak||shape===TL_SHAPE.drop?stretch:celSpan(R,get('spin'));
      v[12]=R();v[13]=celSpan(R,get('sway'));v[14]=celSpan(R,get('flip'));v[15]=shape;
      v[16]=floor>0?floor+(R()-0.5)*6:0;v[17]=celSpan(R,get('rest'))||0.5;v[18]=walls?walls[0]:0;v[19]=walls?walls[1]:0;
      if(orbit){v[4]*=0.3;v[5]*=0.3;}
      v[20]=celRgba(colors[(R()*colors.length)|0],alpha);
      this._write(slot,v);
      if(t0+life>this.lastEnd)this.lastEnd=t0+life;
    }
    this.used=Math.min(this.capacity,Math.max(this.used,this.next));
    return n;
  }
  clear(){this.next=0;this.used=0;this.lastEnd=-1;this.dirtyLo=Infinity;this.dirtyHi=-1;}
  _upload(){
    if(this.dirtyHi<0)return;
    const per=(TL_PART_BYTES+8)*4,lo=this.dirtyLo*per,hi=(this.dirtyHi+1)*per;
    this.buf.update(hi-lo,lo);this.tl.stats.uploads++;this.tl.stats.uploadBytes+=hi-lo;
    this.dirtyLo=Infinity;this.dirtyHi=-1;
  }
  draw(r,now,res,force){
    if(!force&&!this.live(now))return false;
    this._upload();
    const c=this.clock.uniforms.uClock;c[0]=now;c[1]=1;c[2]=res;c[3]=this.add?1:0;
    const tl=this.tl,o=tl.drawOpts;
    this.shader.groups[100]=r.globalUniforms.bindGroup;
    o.geometry=this.geom;o.shader=this.shader;o.state=this.add?tl.state.add:tl.state.normal;o.start=0;o.size=this.used*6;
    r.encoder.draw(o);tl.stats.draws++;
    return true;
  }
  destroy(){this.geom.destroy();this.buf.destroy();this.idx.destroy();}
}

class TrickLooks{
  constructor(stage,wd){
    const P=stage.P;
    this.stage=stage;this.P=P;
    this.stats={tells:0,quads:0,bursts:0,draws:0,uploads:0,uploadBytes:0,looks:0,warmed:0,renders:0,halves:0,bakes:0,baked:0,cut:0,steps:[0,0,0]};
    
    this.step=2;
    this.local=new P.UniformGroup({uTransformMatrix:{value:new P.Matrix(),type:'mat3x3<f32>'}});
    this.hash=tlHashNoise();
    const vn=s=>this.hash?s.replace(TL_VN_TABLE,TL_VN_HASH):s;
    
    const make=glMaker(this,stage,wd),prog=(name,vertex,fragment)=>make('hr-trick-'+name,vertex,fragment);
    this.programs={field:prog('field',TL_FIELD_VERTEX,vn(TL_FIELD_FRAGMENT)),lite:prog('lite',TL_FIELD_VERTEX,TL_FIELD_LITE),part:prog('particles',TL_PART_VERTEX,TL_PART_FRAGMENT),look:prog('look',VERTEX,vn(tlLookFragment())),keep:prog('keep',TL_KEEP_VERTEX,TL_KEEP_FRAGMENT),
      half:prog('half',TL_HALF_VERTEX,TL_HALF_FRAGMENT),frost:prog('frost',TL_FIELD_VERTEX,vn(TL_FROST_FRAGMENT))};
    const state=mode=>{const s=new P.State();s.blend=true;s.blendMode=mode;s.culling=false;s.depthTest=false;return s;};
    this.state={normal:state('normal'),add:state('add')};
    
    this.state.bake=new P.State();this.state.bake.blend=false;this.state.bake.culling=false;this.state.bake.depthTest=false;
    this.drawOpts={geometry:null,shader:null,state:null,size:6,start:0,instanceCount:1};
    
    this.fData=new Float32Array(TL_FIELD_MAX*4*TL_FV);
    this.fBuf=new P.Buffer({data:this.fData,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    const idx=new Uint16Array(TL_FIELD_MAX*6);
    for(let i=0;i<TL_FIELD_MAX;i++){const v=i*4,k=i*6;idx[k]=v;idx[k+1]=v+1;idx[k+2]=v+2;idx[k+3]=v;idx[k+4]=v+2;idx[k+5]=v+3;}
    this.fIdx=new P.Buffer({data:idx,usage:P.BufferUsage.INDEX});
    const fs=TL_FV*4,fa=(offset,format)=>({buffer:this.fBuf,format,stride:fs,offset});
    this.fGeom=new P.Geometry({attributes:{aPos:fa(0,'float32x2'),aL:fa(8,'float32x2'),aM:fa(16,'float32x4'),aS:fa(32,'float32x4'),
      aP:fa(48,'float32x4'),aQ:fa(64,'float32x4'),aC:fa(80,'float32x4')},indexBuffer:this.fIdx,topology:'triangle-list'});
    this.blendU=new P.UniformGroup({uBlend:{value:new Float32Array([0,0,0,0]),type:'vec4<f32>'}});
    
    const nz=new Uint8Array(this.hash?0:TL_NOISE_N*TL_NOISE_N),nr=celRng(0x7a14);
    for(let i=0;i<nz.length;i++)nz[i]=Math.floor(nr()*256);
    this.noise=this.hash?null:new P.BufferImageSource({resource:nz,width:TL_NOISE_N,height:TL_NOISE_N,format:'r8unorm',alphaMode:'no-premultiply-alpha',
      scaleMode:'linear',addressMode:'repeat',autoGenerateMipmaps:false});
    const noise=this.noise?{uNoise:this.noise}:null;
    this.fShader=new P.Shader({glProgram:this.programs.field,resources:Object.assign({localUniforms:this.local,blend:this.blendU,uFrost:stage.white},noise)});
    this.liteShader=new P.Shader({glProgram:this.programs.lite,resources:{localUniforms:this.local,blend:this.blendU}});
    
    this.heavy=new Uint8Array(TL_FIELD_MAX);
    
    this.lookU=new P.UniformGroup({uLook:{value:new Float32Array([0,0,0.001,0.001]),type:'vec4<f32>'},uLookC:{value:new Float32Array([1,0.85,0.4,1]),type:'vec4<f32>'}});
    this.lookShader=new P.Shader({glProgram:this.programs.look,resources:Object.assign({localUniforms:stage.local,uTexture:stage.white,look:this.lookU},noise)});
    
    this.keepShader=new P.Shader({glProgram:this.programs.keep,resources:{localUniforms:stage.local,uTexture:stage.white}});
    

    this.halfShader=new P.Shader({glProgram:this.programs.half,resources:{localUniforms:this.local,uTexture:stage.white}});
    this.fogQ=new Uint8Array(TL_FIELD_MAX);this.halfN=0;this.halfCss=[0,0,0,0];
    this.halfRT=null;this.halfOn=false;this.halfOff=false;this.halfLaid=false;this.halfBox=[0,0,0,0];this.halfK=[1,1];this.halfFrom=null;
    this.halfRoot=new P.Container();this.halfRoot.addChild(new P.RenderContainer({render:r=>this._halfFogs(r)}));
    

    this.frostShader=new P.Shader({glProgram:this.programs.frost,resources:Object.assign({localUniforms:this.local},noise)});
    this.frostRT=null;this.frostW=0;this.frostH=0;this.frostKey='';this.frostAt=new Map();this.frostOff=false;
    this.frostFrom=0;this.frostN=0;this.frostBound=null;this.frostPlaces=[];this.frostP=0;this.frostR=0;this.frostNext=[0,0];
    this.frostReady=false;this.frostWhole=false;this.frostFresh=false;
    this.frostRoot=new P.Container();this.frostRoot.addChild(new P.RenderContainer({render:r=>this._frostBakes(r)}));
    this.under=new TlParticles(this,{capacity:256,seed:0x7a11,add:false});
    this.norm=new TlParticles(this,{capacity:1536,seed:0x7a12,add:false});
    this.add=new TlParticles(this,{capacity:1024,seed:0x7a13,add:true});
    this.bufferBytes=this.fData.byteLength+idx.byteLength+this.under.bytes+this.norm.bytes+this.add.bytes+nz.byteLength;
    
    this.list=null;this.told=-1;this.epoch=null;this.seen=new Map();
    this.ranges={under:[0,0,0,0],over:[0,0,0,0]};this.nq=0;this.written=-1;
    this.corners=new Float64Array(8);this.plain=false;
  }
  sec(ms){return (ms-this.epoch)/1000;}
  
  tell(list,ms,step){
    this.list=list&&list.length?list:null;this.told=ms;this.stats.tells++;
    this.step=step===0||step===1?step:2;if(this.list)this.stats.steps[this.step]++;
    if(this.list&&this.epoch===null)this.epoch=ms;
  }
  wants(ms){
    if(this.list)return true;
    if(this.epoch===null)return false;
    const t=this.sec(ms);return this.under.live(t)||this.norm.live(t)||this.add.live(t)||this.written>0;
  }
  
  begin(ms,res){
    const L=this.list;this.nq=0;this.halfN=0;this.plain=tlPlain();
    const R=this.ranges;R.under[0]=R.under[1]=R.under[2]=R.under[3]=0;R.over[0]=R.over[1]=R.over[2]=R.over[3]=0;
    if(this.epoch===null)return;
    const t=this.sec(ms);
    if(L){
      
      for(const q of L){
        if(q.k!=='b'||!q.id)continue;
        if(this.seen.has(q.id)){this.seen.set(q.id,t+8);continue;}
        this.seen.set(q.id,t+8);
        const p=TL_PRESETS[q.p];if(!p)continue;
        const pool=q.under?this.under:p.shape===TL_SHAPE.sparkle||p.shape===TL_SHAPE.streak||q.add?this.add:this.norm;
        if(q.add===false&&pool===this.add)continue;
        pool.burst(p,q.x,q.y,this.step<2?tlStepShare(p,q.o,TL_STEP_PARTS[this.step]):q.o||null,t+(q.delay||0));
        this.stats.bursts++;
      }
      if(this.seen.size>64)for(const [k,until] of this.seen)if(until<t)this.seen.delete(k);
      
      let n=0;
      const cut=this.step<2?TL_STEP_CUT[this.step]:null;
      for(const [place,blend,slot] of [['under',false,0],['under',true,1],['over',false,2],['over',true,3]]){
        const start=n;
        for(const q of L){
          if(q.k!=='q'||(!!q.under)!==(place==='under')||(q.b==='add')!==blend)continue;
          if(cut!==null&&cut[TL_MODE[q.m]||0]===1){this.stats.cut++;continue;}
          if(n>=TL_FIELD_MAX)break;
          n+=this._field(n,q,res);
        }
        const r=place==='under'?R.under:R.over,i=slot%2;
        r[i*2]=start;r[i*2+1]=n-start;
      }
      this.nq=n;this.frostN=0;
      

      let up=n;
      if(n>0&&!this.plain&&!this.frostOff&&tlFrostKeep())up+=this._frostPlan(n);
      else this._frostBind(null);
      if(n>0){this.fBuf.update(up*4*TL_FV*4,0);this.stats.quads+=n;}
      
      this.fogQ.fill(0,0,n);
      if(n>0&&!this.plain&&!this.halfOff&&tlFogHalf()){
        const F=this.fData,a0=R.over[0],a1=a0+R.over[1],B=this.halfCss;
        let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity,k=0;
        for(let a=a0;a<a1;a++){
          const o=a*4*TL_FV;if(F[o+4]!==TL_MODE.fog)continue;
          this.fogQ[a]=1;k++;
          for(let v=o,e=o+4*TL_FV;v<e;v+=TL_FV){const x=F[v],y=F[v+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
        }
        B[0]=x0;B[1]=y0;B[2]=x1;B[3]=y1;this.halfN=k;
      }
    }
    this.written=this.nq;
  }
  


  halfDraw(r,dw,dh){
    this.halfOn=false;this.halfLaid=false;
    if(!(this.halfN>0)||!(dw>0&&dh>0))return false;
    const kx=dw/r.screen.width,ky=dh/r.screen.height,B=this.halfCss;
    if(!(kx>0&&ky>0&&Number.isFinite(kx)&&Number.isFinite(ky)))return false;
    
    const X0=Math.max(0,Math.floor(B[0]*kx/2)-1)*2,Y0=Math.max(0,Math.floor(B[1]*ky/2)-1)*2;
    const X1=Math.min(Math.ceil(dw/2),Math.ceil(B[2]*kx/2)+1)*2,Y1=Math.min(Math.ceil(dh/2),Math.ceil(B[3]*ky/2)+1)*2;
    const pw=(X1-X0)/2,ph=(Y1-Y0)/2;if(!(pw>0&&ph>0))return false;
    const P=this.P;let t=this.halfRT;
    if(!t){t=this.halfRT=P.RenderTexture.create({width:pw,height:ph,resolution:1,antialias:false});t.source.style.scaleMode='linear';t.source.style.addressMode='clamp-to-edge';t.source.style.update();}
    else if(t.source.pixelWidth!==pw||t.source.pixelHeight!==ph)t.resize(pw,ph,1);
    const H=this.halfBox;H[0]=X0;H[1]=Y0;H[2]=X1;H[3]=Y1;this.halfK[0]=kx;this.halfK[1]=ky;
    r.render({container:this.halfRoot,target:t,clear:true,clearColor:[0,0,0,0]});
    this.stage.fc.targets++;this.stats.halves++;
    this.halfOn=true;return true;
  }
  
  _halfFogs(r){
    const o=this.drawOpts,Q=this.fogQ,H=this.halfBox,sh=this.fShader;
    this.local.uniforms.uTransformMatrix.set(this.halfK[0]/2,0,0,this.halfK[1]/2,-H[0]/2,-H[1]/2);
    this.blendU.uniforms.uBlend[0]=0;
    for(let a=0;a<this.nq;){
      if(Q[a]!==1){a++;continue;}
      let z=a+1;while(z<this.nq&&Q[z]===1)z++;
      sh.groups[100]=r.globalUniforms.bindGroup;
      o.geometry=this.fGeom;o.shader=sh;o.state=this.state.normal;o.start=a*6;o.size=(z-a)*6;o.instanceCount=1;
      r.encoder.draw(o);this.stats.draws++;
      a=z;
    }
  }
  
  _halfLay(r){
    const st=this.stage,B=this.halfBox,kx=this.halfK[0],ky=this.halfK[1],V=st.compVerts,U=st.compU32;
    const x0=B[0]/kx,y0=B[1]/ky,x1=B[2]/kx,y1=B[3]/ky;
    plainQuad(V,U,[x0,y0,0,0,x1,y0,1,0,x1,y1,1,1,x0,y1,0,1],0xffffffff,[0,0,1,1]);
    st.compVbuf.update(4*VERT_BYTES);
    const sh=this.halfShader;sh.groups[100]=r.globalUniforms.bindGroup;
    st._bind(this.halfRT.source,sh);
    try{r.encoder.draw({geometry:st.compGeom,shader:sh,state:this.state.normal,size:6,start:0});}
    finally{sh.resources.uTexture=st.white;st.lastSrc=null;}
    this.stats.draws++;st.fc.draws++;st.fc.cover+=(B[2]-B[0])*(B[3]-B[1]);
  }
  _halfDrop(){
    const t=this.halfRT;this.halfRT=null;this.halfOn=false;this.halfN=0;
    if(t){try{this.stage.unbind(t.source);}catch(_){}try{t.destroy(true);}catch(_){}}
  }
  






  _frostPlan(n){
    const F=this.fData,M=TL_MODE.frostglass,keys=[];
    for(let a=0;a<n;a++){const o=a*4*TL_FV;if(F[o+4]!==M)continue;const k=F[o+6]+','+F[o+8]+','+F[o+9]+','+F[o+10];if(keys.indexOf(k)<0)keys.push(k);}
    this.frostN=0;this.frostWhole=false;
    if(!keys.length){this._frostBind(null);return 0;}
    const id=keys.join(';');
    if(id!==this.frostKey){
      const At=this.frostAt,m=TL_FROST_MARGIN,G=TL_FROST_GAP,place=[];At.clear();
      let x=0,y=0,rowH=0,W=0;
      for(const k of keys){
        const v=k.split(','),hw=+v[1],hh=+v[2],res=+v[3],st=tlFrostStep(res);
        const sw=Math.ceil((2*hw+2*m)*st)+1,sh=Math.ceil((2*hh+2*m)*st)+1;
        if(!(sw>0&&sh>0)||sw>TL_FROST_MAX||sh>TL_FROST_MAX)continue;
        if(x>0&&x+sw>TL_FROST_MAX){y+=rowH+G;x=0;rowH=0;}
        if(y+sh>TL_FROST_MAX)continue;
        place.push([k,+v[0],hw,hh,res,st,x,y,sw,sh]);
        x+=sw+G;if(sh>rowH)rowH=sh;if(x>W)W=x;
      }
      const H=y+rowH;
      this.frostKey=id;this.frostPlaces=place;this.frostP=0;this.frostR=0;this.frostReady=false;this.frostFresh=true;
      this.frostW=Math.max(4,Math.ceil(W/4)*4);this.frostH=Math.max(4,Math.ceil(H/4)*4);
      for(const [k,,hw,hh,,st,px,py] of place)At.set(k,[(px+(hw+m)*st)/this.frostW,(py+(hh+m)*st)/this.frostH,st/this.frostW,st/this.frostH]);
    }
    let extra=0;
    if(!this.frostReady){
      
      const L=this.frostPlaces,m=TL_FROST_MARGIN,c=this.corners;
      let budget=TL_FROST_BUDGET,p=this.frostP,row=this.frostR;
      while(p<L.length&&budget>0&&n+extra<TL_FIELD_MAX){
        const [,sd,hw,hh,res,st,px,py,sw,sh]=L[p],r1=Math.min(sh,row+Math.max(1,Math.floor(budget/sw)));
        const x0=(-hw-m)/hw,x1=(-hw-m+sw/st)/hw,y0=(-hh-m+row/st)/hh,y1=(-hh-m+r1/st)/hh;
        c[0]=px;c[1]=py+row;c[2]=px+sw;c[3]=py+row;c[4]=px+sw;c[5]=py+r1;c[6]=px;c[7]=py+r1;
        const U=[x0,y0,x1,y0,x1,y1,x0,y1];
        for(let q=0;q<4;q++){
          const o=((n+extra)*4+q)*TL_FV;
          F[o]=c[q*2];F[o+1]=c[q*2+1];F[o+2]=U[q*2];F[o+3]=U[q*2+1];
          F[o+4]=TL_MODE.frostglass;F[o+5]=0;F[o+6]=sd;F[o+7]=0;F[o+8]=hw;F[o+9]=hh;F[o+10]=res;F[o+11]=0;
          for(let z=12;z<TL_FV;z++)F[o+z]=0;
        }
        extra++;budget-=(r1-row)*sw;row=r1;
        if(row>=sh){p++;row=0;}
      }
      this.frostFrom=n;this.frostN=extra;this.frostNext=[p,row];this.frostWhole=p>=L.length;
    }
    this._frostPoint(n,this.frostReady||this.frostWhole);
    return extra;
  }
  

  _frostPoint(n,ready){
    const F=this.fData,M=TL_MODE.frostglass,At=ready&&this.frostKey?this.frostAt:null;
    for(let a=0;a<n;a++){
      const o=a*4*TL_FV;if(F[o+4]!==M)continue;
      const g=At?At.get(F[o+6]+','+F[o+8]+','+F[o+9]+','+F[o+10]):null;
      for(let v=o,e=o+4*TL_FV;v<e;v+=TL_FV){if(g){F[v+16]=g[0];F[v+17]=g[1];F[v+18]=g[2];F[v+19]=g[3];}else{F[v+16]=0;F[v+17]=0;F[v+18]=0;F[v+19]=0;}}
    }
    this._frostBind(At&&this.frostRT?this.frostRT.source:null);
  }
  
  _frostBind(src){
    const want=src||this.stage.white;
    if(this.frostBound!==want){this.fShader.resources.uFrost=want;this.frostBound=want;}
  }
  

  frostBake(r){
    if(!(this.frostN>0))return false;
    const P=this.P,W=this.frostW,H=this.frostH,fresh=this.frostFresh;let t=this.frostRT;
    this._frostBind(null);
    if(!t){t=this.frostRT=P.RenderTexture.create({width:W,height:H,resolution:1,antialias:false});t.source.style.scaleMode='linear';t.source.style.addressMode='clamp-to-edge';t.source.style.update();}
    else if(fresh&&(t.source.pixelWidth!==W||t.source.pixelHeight!==H))t.resize(W,H,1);
    r.render({container:this.frostRoot,target:t,clear:fresh,clearColor:[0,0,0,0]});
    this.stage.fc.targets++;this.stats.bakes++;this.frostN=0;this.frostFresh=false;
    this.frostP=this.frostNext[0];this.frostR=this.frostNext[1];
    if(this.frostWhole){this.frostReady=true;this.stats.baked++;this._frostBind(t.source);}
    return true;
  }
  _frostBakes(r){
    const o=this.drawOpts,sh=this.frostShader;
    this.local.uniforms.uTransformMatrix.identity();
    sh.groups[100]=r.globalUniforms.bindGroup;
    o.geometry=this.fGeom;o.shader=sh;o.state=this.state.bake;o.start=this.frostFrom*6;o.size=this.frostN*6;o.instanceCount=1;
    r.encoder.draw(o);this.stats.draws++;
  }
  
  frostFail(){
    this.frostOff=true;this.frostN=0;this._frostDrop();
    if(this.nq>0){this._frostPoint(this.nq,false);this.fBuf.update(this.nq*4*TL_FV*4,0);}
  }
  _frostDrop(){
    const t=this.frostRT;this.frostRT=null;this.frostKey='';this.frostAt.clear();this.frostN=0;this.frostReady=false;this.frostWhole=false;this.frostPlaces=[];this._frostBind(null);
    if(t){try{this.stage.unbind(t.source);}catch(_){}try{t.destroy(true);}catch(_){}}
  }
  




  _field(n,q,res){
    if(this.plain){this._quad(n,q,res,TL_BOX);this.heavy[n]=1;return 1;}
    const k=this._shape(n,q,res);this.heavy.fill(TL_HEAVY[TL_MODE[q.m]||1]||0,n,n+k);return k;
  }
  _shape(n,q,res){
    const hw=q.w||1,hh=q.h||1,P=q.p||TL_Z4,mode=TL_MODE[q.m]||1,room=TL_FIELD_MAX-n,c=this.corners;
    let ri=-1,hx=0,hy=0;
    if(hw*hh*res*res>=TL_SHAPE_MIN){
      if(mode===1||mode===17||mode===22)ri=0;
      else if(mode===2)ri=Math.max(0,P[0]-(P[2]>0?4.3:3.6)*Math.max(P[1],.001));
      else if(mode===15)ri=Math.max(0,P[0]);
      else if(mode===19)ri=Math.max(0,P[0]-2.9*Math.max(P[1],.001));
      else if(mode===12&&q.q){const D=Math.max(11.6*Math.max(P[2],.5),19.5/Math.max(res,1),P[1])+1;hx=(q.q[0]-D)/hw;hy=(q.q[1]-D)/hh;}
      else if(mode===4){const D=Math.max(P[0]*hw*1.15*1.294,P[1])+1;hx=(hw-D)/hw;hy=(hh-D)/hh;}
    }
    if(ri>=0&&ri<1){
      const G=TL_POLY[ri>0?16:8],N=G.N,C=G.C,ro=G.ro;
      if(N<=room){
        for(let k=0;k<N;k++){const a=k*2,b=((k+1)%N)*2;
          c[0]=ri*C[a];c[1]=ri*C[a+1];c[2]=ri*C[b];c[3]=ri*C[b+1];c[4]=ro*C[b];c[5]=ro*C[b+1];c[6]=ro*C[a];c[7]=ro*C[a+1];
          this._quad(n+k,q,res,c);}
        return N;
      }
    }else if(hx>.05&&hy>.05&&hx<1&&hy<1&&room>=4){
      
      for(let k=0;k<4;k++){
        const F=TL_FRAME[k];
        for(let j=0;j<8;j++)c[j]=F[j]===2?hx:F[j]===-2?-hx:F[j]===3?hy:F[j]===-3?-hy:F[j];
        this._quad(n+k,q,res,c);
      }
      return 4;
    }
    this._quad(n,q,res,TL_BOX);
    return 1;
  }
  

  _quad(i,q,res,c=TL_BOX){
    const F=this.fData,hw=q.w||1,hh=q.h||1,rot=q.rot||0,cs=Math.cos(rot),sn=Math.sin(rot);
    const col=q.c||[1,1,1,1],P=q.p||[0,0,0,0],Q=q.q||[0,0,0,0],mode=TL_MODE[q.m]||1;
    

    const cl=Array.isArray(q.cl)?q.cl:null,clA=cl&&cl[0]>0?+cl[0]:0,clB=cl&&cl[1]>0?+cl[1]:0;
    for(let k=0;k<4;k++){
      const lx=c[k*2],ly=c[k*2+1],ox=lx*hw,oy=ly*hh;
      const o=(i*4+k)*TL_FV;
      F[o]=q.x+ox*cs-oy*sn;F[o+1]=q.y+ox*sn+oy*cs;F[o+2]=lx;F[o+3]=ly;
      F[o+4]=mode;F[o+5]=q.t||0;F[o+6]=q.s||0;F[o+7]=clA;
      F[o+8]=hw;F[o+9]=hh;F[o+10]=res;F[o+11]=clB;
      F[o+12]=P[0]||0;F[o+13]=P[1]||0;F[o+14]=P[2]||0;F[o+15]=P[3]||0;
      F[o+16]=Q[0]||0;F[o+17]=Q[1]||0;F[o+18]=Q[2]||0;F[o+19]=Q[3]||0;
      F[o+20]=col[0];F[o+21]=col[1];F[o+22]=col[2];F[o+23]=col[3]===undefined?1:col[3];
    }
  }
  
  _fields(r,range){
    const o=this.drawOpts,H=this.heavy,FQ=this.halfOn&&this.halfRT?this.fogQ:null;let drew=false;
    for(let i=0;i<2;i++){
      const start=range[i*2],count=range[i*2+1];if(!(count>0))continue;
      this.blendU.uniforms.uBlend[0]=i;
      for(let a=start,end=start+count;a<end;){
        
        if(FQ!==null&&FQ[a]===1){if(!this.halfLaid){this._halfLay(r);this.halfLaid=true;drew=true;}a++;continue;}
        const h=H[a];let z=a+1;while(z<end&&H[z]===h&&!(FQ!==null&&FQ[z]===1))z++;
        const sh=h?this.fShader:this.liteShader;
        sh.groups[100]=r.globalUniforms.bindGroup;
        o.geometry=this.fGeom;o.shader=sh;o.state=i?this.state.add:this.state.normal;o.start=a*6;o.size=(z-a)*6;o.instanceCount=1;
        r.encoder.draw(o);this.stats.draws++;this.stage.fc.draws++;drew=true;
        a=z;
      }
    }
    return drew;
  }
  
  draw(r,place,ms,res,fx,fy){
    if(this.epoch===null)return;
    const t=this.sec(ms);
    this.local.uniforms.uTransformMatrix.set(fx,0,0,fy,0,0);
    if(place==='under'){this.halfLaid=false;this._fields(r,this.ranges.under);if(this.under.draw(r,t,res,false))this.stage.fc.draws++;return;}
    this._fields(r,this.ranges.over);
    if(this.norm.draw(r,t,res,false))this.stage.fc.draws++;
    if(this.add.draw(r,t,res,false))this.stage.fc.draws++;
    this.stats.renders++;
    if(!this.list&&!this.under.live(t)&&!this.norm.live(t)&&!this.add.live(t)){this.written=0;this.epoch=null;this.under.clear();this.norm.clear();this.add.clear();this.seen.clear();this._halfDrop();this._frostDrop();}
  }
  
  drawLayer(r,l,ms){
    if(!l.geom)return;
    const look=TL_LOOKS[l.attrs.look]||0;if(!look)return;
    const U=this.lookU.uniforms,t=this.epoch===null?0:this.sec(ms);
    U.uLook[0]=look;U.uLook[1]=t;
    const L=l.attrs.lookColor;if(Array.isArray(L)){U.uLookC[0]=L[0];U.uLookC[1]=L[1];U.uLookC[2]=L[2];}
    U.uLookC[3]=Math.abs(l.place?.sx)||1;
    const draw=this.stage.batchDraw,sh=this.lookShader;
    draw.geometry=l.geom;draw.state=this.stage.state;
    for(let i=0;i<l.bn;i++){
      const b=l.batches[i];if(b.count===0)continue;
      const v=b.variant||0;if(v!==V_PLAIN&&v!==V_NOCLIP)continue;
      const style=b.src.style;const mode=b.smooth?'linear':'nearest';
      if(style&&style.magFilter!==mode){style.scaleMode=mode;style.update();}
      U.uLook[2]=1/Math.max(1,b.src.pixelWidth||1);U.uLook[3]=1/Math.max(1,b.src.pixelHeight||1);
      sh.groups[100]=r.globalUniforms.bindGroup;
      sh.resources.uTexture=b.src;this.stage.lastSrc=b.src;this.stage.fc.binds++;
      this.stage.state.blendMode='normal';
      draw.shader=sh;draw.size=b.count;draw.start=b.start;draw.skipSync=false;
      r.encoder.draw(draw);this.stage.fc.draws++;this.stats.looks++;
    }
    sh.resources.uTexture=this.stage.white;
    draw.geometry=null;draw.shader=null;
  }
  

  warm(only){
    const P=this.P,stage=this.stage,r=stage.renderer,rt=P.RenderTexture.create({width:4,height:4,resolution:1});
    const root=new P.Container();
    root.addChild(new P.RenderContainer({render:rr=>{
      this.local.uniforms.uTransformMatrix.identity();
      if(!only||only==='field'||only==='lite'){
        let n=0;
        if(!only||only==='lite')n+=this._field(n,{x:1,y:1,w:1,h:1,m:'glow',c:[1,1,1,0]},1);
        if(!only||only==='field')n+=this._field(n,{x:1,y:1,w:1,h:1,m:'fog',c:[1,1,1,0]},1);
        this.fBuf.update(n*4*TL_FV*4,0);
        this._fields(rr,[0,n,0,0]);this._fields(rr,[0,0,0,n]);
      }
      if(!only||only==='part')for(const l of [this.norm,this.add]){
        const v=[1,1,-1,1e9,0,0,0,0,1,1,0,0,0,0,0,TL_SHAPE.puff,0,0,0,0,0x00ffffff];l._write(0,v);l.used=1;l.draw(rr,0,1,true);l.clear();
      }
      
      if(!only||only==='look'){
        const V=stage.compVerts,U=stage.compU32;
        plainQuad(V,U,[0,0,0,0,4,0,1,0,4,4,1,1,0,4,0,1],0,[0.5,0.5,0.5,0.5]);
        stage.compVbuf.update(4*VERT_BYTES);
        stage.local.uniforms.uTransformMatrix.identity();
        const sh=this.lookShader;sh.groups[100]=rr.globalUniforms.bindGroup;sh.resources.uTexture=stage.white;
        this.lookU.uniforms.uLook[0]=1;stage.state.blendMode='normal';
        rr.encoder.draw({geometry:stage.compGeom,shader:sh,state:stage.state,size:6,start:0});
      }
      
      if(!only||only==='half'){
        const V=stage.compVerts,U=stage.compU32;
        plainQuad(V,U,[0,0,0,0,4,0,1,0,4,4,1,1,0,4,0,1],0,[0,0,1,1]);
        stage.compVbuf.update(4*VERT_BYTES);
        this.local.uniforms.uTransformMatrix.identity();
        const sh=this.halfShader;sh.groups[100]=rr.globalUniforms.bindGroup;sh.resources.uTexture=stage.white;
        rr.encoder.draw({geometry:stage.compGeom,shader:sh,state:this.state.normal,size:6,start:0});
      }
      
      if(!only||only==='frost'){
        const F=this.fData,c=[0,0,4,0,4,4,0,4],L=[-1,-1,1,-1,1,1,-1,1];
        for(let q=0;q<4;q++){const o=q*TL_FV;F[o]=c[q*2];F[o+1]=c[q*2+1];F[o+2]=L[q*2];F[o+3]=L[q*2+1];F[o+4]=TL_MODE.frostglass;for(let z=5;z<TL_FV;z++)F[o+z]=z===8||z===9||z===10?1:0;}
        this.fBuf.update(4*TL_FV*4,0);
        this.local.uniforms.uTransformMatrix.identity();
        const o=this.drawOpts,sh=this.frostShader;sh.groups[100]=rr.globalUniforms.bindGroup;
        o.geometry=this.fGeom;o.shader=sh;o.state=this.state.bake;o.start=0;o.size=6;o.instanceCount=1;
        rr.encoder.draw(o);
      }
      
      if(!only||only==='keep'){
        const V=stage.compVerts,U=stage.compU32;
        plainQuad(V,U,[0,0,0,0,4,0,1,0,4,4,1,1,0,4,0,1],0,[0.5,0.5,0.5,0.5]);
        stage.compVbuf.update(4*VERT_BYTES);
        stage.local.uniforms.uTransformMatrix.identity();
        const sh=this.keepShader;sh.groups[100]=rr.globalUniforms.bindGroup;sh.resources.uTexture=stage.white;
        rr.encoder.draw({geometry:stage.compGeom,shader:sh,state:stage.keepState,size:6,start:0});
      }
    }}));
    try{r.render({container:root,target:rt,clear:true,clearColor:[0,0,0,0]});if(!only||only==='look')this.stats.warmed++;}
    finally{root.destroy({children:true});stage.unbind(rt.source);rt.destroy(true);this.stats.draws=0;this.stats.uploads=0;this.stats.uploadBytes=0;this.stats.quads=0;}
  }
  lost(){this.list=null;this.epoch=null;this.seen.clear();this.under.clear();this.norm.clear();this.add.clear();this.written=0;this._halfDrop();this._frostDrop();}
  report(){return Object.assign({},this.stats,{bufferBytes:this.bufferBytes,live:this.list?this.list.length:0});}
  destroy(){this.under.destroy();this.norm.destroy();this.add.destroy();try{this.fGeom.destroy();this.fBuf.destroy();this.fIdx.destroy();}catch(_){}
    try{this.noise?.destroy();}catch(_){}this._halfDrop();try{this.halfRoot.destroy({children:true});}catch(_){}
    this._frostDrop();try{this.frostRoot.destroy({children:true});}catch(_){}}
}


const GL_ATTRS=Object.freeze({alpha:false,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,
  preserveDrawingBuffer:false,powerPreference:'low-power',desynchronized:false});

































const STAGE_DECK=true;
const DECK_Z=7,DECK_CLEAR=Object.freeze([0,0,0,0]);
const DECK_CHROMIUM_MIN=69,DECK_WEBKIT_MIN=17;


















const DECK_PC_AGENT=/\bAndroid [\d.]+;(?: [a-z]{2}[-_][A-Za-z]{2};)? HPE device(?: Build\/[^;)]*)?[;)]/;
const DECK_PC_WAY='patch';




const DECK_WEBKIT_WAY='patch';
const DECK_PATCH_READ='pixels';











function deckRead(){
  try{const f=globalThis.__GPU_DECK_READ__;if((f==='late'||f==='pixels')&&loopbackHost())return f;}catch(_){}
  return DECK_PATCH_READ;
}



function switchOn(k,v,local){return v===true||k===true&&!(v===false&&(local===undefined?loopbackHost():local===true));}
function deckWanted(local){try{return switchOn(STAGE_DECK,globalThis.__PARK_SCENE_FX_OVER__,local);}catch(_){return false;}}



function deckPath(ua){
  const s=String(ua||'');let m=null;
  
  if(/\biP(?:hone|ad|od)\b/.test(s)){m=/\bOS (\d+)[_.]/.exec(s);return m&&Number(m[1])>=DECK_WEBKIT_MIN?DECK_WEBKIT_WAY:'';}
  
  if((m=/(?:Chrome|Chromium)\/(\d+)/.exec(s)))return !/\bEdge\/\d/.test(s)&&Number(m[1])>=DECK_CHROMIUM_MIN?(DECK_PC_AGENT.test(s)?DECK_PC_WAY:'bitmap'):'';
  

  if(/\bMacintosh\b/.test(s)&&/\bAppleWebKit\//.test(s)){m=/\bVersion\/(\d+)/.exec(s);return m&&Number(m[1])>=DECK_WEBKIT_MIN?DECK_WEBKIT_WAY:'';}
  return '';
}


function deckPathNow(){
  try{const f=globalThis.__GPU_DECK_PATH__;if(typeof f==='string'&&loopbackHost()){if(f==='bitmap'||f==='copy'||f==='patch')return f;if(f==='none')return '';}}catch(_){}
  try{return deckPath(globalThis.navigator?.userAgent);}catch(_){return '';}
}



































































const DECK_STRIP_PX=524288;
const DECK_SPLIT_PX=16384,DECK_PACK_SAVE_PX=4096;
const DECK_STRIP_SHARE=0.7;
const DECK_STRIP_SLACK=120;
const DECK_PATCH_ROWS=512,DECK_STRIP_ROWS=128;



const DECK_BOX_PAD=2,DECK_BOX_SHAKE=6,DECK_BOX_SLICE=12,DECK_BOX_NEW=32,DECK_BOXES_MAX=384,DECK_PATCHES_MAX=192,DECK_HURRY_READS=240;
const DECK_REPLACED=new Set(['img','svg','canvas','video','picture','input','textarea','select','iframe','object','embed','meter','progress']);

const DECK_PAD0=Object.freeze([0,0,0,0]);
const DECK_NO_BOX=Object.freeze({paint:false,pad:DECK_PAD0,before:null,after:null,top:null,flex:false,w:0,h:0,gone:false});
let DECK_STRAIGHT=null;

function deckStraight(){
  if(DECK_STRAIGHT)return DECK_STRAIGHT;
  const T=new Uint8Array(65536);
  for(let a=1;a<256;a++)for(let p=0;p<256;p++)T[(a<<8)|p]=p>=a?255:Math.round(p*255/a);
  return DECK_STRAIGHT=T;
}



function deckInk(pixels,base,stride,R,k,I){
  const x=R[k],y=R[k+1],w=R[k+2]-x,h=R[k+3]-y;
  for(let i=0;i<k;i+=4){
    if(I[i]<I[i+2]&&x<I[i+2]&&x+w>I[i]&&y<I[i+3]&&y+h>I[i+1]){
      I[k]=x;I[k+1]=y;I[k+2]=x+w;I[k+3]=y+h;return;
    }
  }
  let top=0,bottom=h,left=w,right=0;
  for(;top<h;top++){
    const row=base+top*stride;
    let j=0;while(j<w&&pixels[row+j]===0)j++;
    if(j<w){left=j;right=j+1;break;}
  }
  if(top===h){I[k]=I[k+2]=0;return;}
  for(;bottom>top+1;bottom--){
    const row=base+(bottom-1)*stride;
    let j=w;while(j>0&&pixels[row+j-1]===0)j--;
    if(j>0){if(j>right)right=j;break;}
  }
  for(let t=top;t<bottom&&(left>0||right<w);t++){
    const row=base+t*stride;
    let j=0;while(j<left&&pixels[row+j]===0)j++;
    left=j;
    j=w;while(j>right&&pixels[row+j-1]===0)j--;
    right=j;
  }
  I[k]=x+left;I[k+1]=y+top;I[k+2]=x+right;I[k+3]=y+bottom;
}







function deckContext(cs,el){
  const some=v=>!!v&&v!=='none'&&v!=='auto'&&v!=='normal';
  if(parseFloat(cs.opacity)<1||some(cs.transform)||some(cs.translate)||some(cs.scale)||some(cs.rotate)||some(cs.filter)
    ||some(cs.backdropFilter||cs.webkitBackdropFilter)||some(cs.perspective)||some(cs.clipPath)||some(cs.maskImage||cs.webkitMaskImage)
    ||some(cs.mixBlendMode)||cs.isolation==='isolate'||cs.position==='fixed'||cs.position==='sticky'
    ||/\b(?:opacity|transform|translate|scale|rotate|filter|perspective|clip-path|mask|z-index|isolation|mix-blend-mode|offset-path)\b/.test(cs.willChange||'')
    ||/\b(?:paint|layout|strict|content)\b/.test(cs.contain||'')||some(cs.containerType))return true;
  if(cs.transformStyle==='preserve-3d'||cs.webkitTransformStyle==='preserve-3d'||some(cs.webkitBoxReflect)||some(cs.offsetPath)
    ||some(cs.viewTransitionName)||cs.contentVisibility==='auto'||cs.contentVisibility==='hidden'
    ||some(cs.maskBorderSource)||some(cs.webkitMaskBoxImageSource))return true;
  try{return !!el&&typeof el.getAnimations==='function'&&el.getAnimations().length>0;}catch(_){return false;}
}

function deckClearColour(c){return !c||c==='transparent'||/^rgba\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*0\s*\)$/.test(c)||/\/\s*0\s*\)$/.test(c);}


function deckReach(s){
  if(!s||s==='none')return 0;
  let most=0;
  for(const part of String(s).split(/,(?![^(]*\))/)){
    if(/\binset\b/.test(part))continue;
    const m=part.replace(/\([^)]*\)/g,'').match(/-?[\d.]+px/g);if(!m)continue;
    const r=Math.max(Math.abs(parseFloat(m[0])||0),Math.abs(parseFloat(m[1])||0))+(parseFloat(m[2])||0)+Math.max(0,parseFloat(m[3])||0);
    if(r>most)most=r;
  }
  return most;
}











const deckBit=(i,from)=>(i-from>=31?0x80000000:1<<(i-from))>>>0;
















const DECK_IDS=new WeakMap();let deckIdNext=1;
function deckId(o){
  if(o===null||o===undefined)return 0;
  if(typeof o!=='object'&&typeof o!=='function')return -1;
  let v=DECK_IDS.get(o);if(v===undefined){v=deckIdNext++;DECK_IDS.set(o,v);}
  return v;
}
const DECK_F=new Float64Array(1),DECK_U=new Uint32Array(DECK_F.buffer);

function deckMix(P,x){
  DECK_F[0]=x;const a=DECK_U[0],b=DECK_U[1];
  P[0]=Math.imul(Math.imul(P[0]^a,0x01000193)^b,0x01000193)>>>0;
  P[1]=Math.imul(Math.imul(P[1]^b,0x5bd1e995)^a,0x5bd1e995)>>>0;
}




function deckPicVersion(img){
  if(!img)return -1;
  const v=OFFSCREEN_VERSION.get(img);
  if(v!==undefined)return v;
  if(typeof ImageBitmap!=='undefined'&&img instanceof ImageBitmap)return 0;
  return -1;
}

function deckHeldClear(el,cs){
  if(cs.opacity!=='0')return false;
  const tp=String(cs.transitionProperty||''),td=String(cs.transitionDuration||'');
  if(/(^|,\s*)(opacity|all)\b/.test(tp)&&td.split(',').some(d=>parseFloat(d)>0))return false;
  try{if(typeof el.getAnimations==='function'&&el.getAnimations().length)return false;}catch(_){return false;}
  return true;
}
function deckReach4(s,into){
  const R=into||[0,0,0,0];
  if(!s||s==='none')return R;
  for(const part of String(s).split(/,(?![^(]*\))/)){
    if(/\binset\b/.test(part))continue;
    const m=part.replace(/\([^)]*\)/g,'').match(/-?[\d.]+px/g);if(!m)continue;
    const x=parseFloat(m[0])||0,y=parseFloat(m[1])||0,b=(parseFloat(m[2])||0)+(parseFloat(m[3])||0);
    const t=b-y,r=b+x,u=b+y,l=b-x;
    if(t>R[0])R[0]=t;if(r>R[1])R[1]=r;if(u>R[2])R[2]=u;if(l>R[3])R[3]=l;
  }
  return R;
}
class DeckPatch{
  constructor(stage){
    this.stage=stage;
    


    this.root=null;this.list=null;this.kinds=new WeakMap();this.todo=[];this.at=0;this.rootFlex=false;this.asked=false;
    this.raw=new Int32Array(4*DECK_BOXES_MAX);this.rawN=0;this.was=new Int32Array(4*DECK_BOXES_MAX);this.wasN=-1;
    this.box=new Int32Array(4*DECK_BOXES_MAX);this.boxN=0;this.boxPx=0;this.all=false;
    this.shakeUntil=0;this.shakePx=0;
    


    this.rect=new Int32Array(4*DECK_PATCHES_MAX);this.slot=new Int32Array(2*DECK_PATCHES_MAX);this.order=new Int32Array(DECK_PATCHES_MAX);
    this.n=0;this.px=0;this.from=0;
    this.built=new Int32Array(4*DECK_PATCHES_MAX);this.builtN=0;
    this.ops=new Float64Array(4*256);this.opN=0;
    

    this.opBit=new Uint32Array(256);this.mask=0;this.readMask=0;
    

    this.opL=new Int32Array(256);this.opQ=new Int32Array(256);this.opMeet=new Uint8Array(256);
    this.print=new Uint32Array(2);this.readPrint=new Uint32Array(2);this.vec=0;this.readVec=0;
    

    this.rt=null;this.root3=null;this.stripW=0;this.usedH=0;this.needH=0;
    this.px8=null;this.px32=null;this.out8=null;this.out32=null;
    


    this.cap=DECK_STRIP_PX;this.readW=0;this.slackN=0;this.slackMost=0;
    this.outAt=new Int32Array(DECK_PATCHES_MAX+1);
    

    this.ink=new Int32Array(4*DECK_PATCHES_MAX);this.wasInk=new Int32Array(4*DECK_PATCHES_MAX);
    



    this.late=false;this.pbo=null;this.pboBytes=0;this.pend=false;this.pendN=0;this.pendW=0;this.pendH=0;
    this.pendRect=new Int32Array(4*DECK_PATCHES_MAX);this.pendSlot=new Int32Array(2*DECK_PATCHES_MAX);this.fresh=true;
    

    this.stale=true;this.whole=false;this.last=0;
    




    this.why='';this.hurry=0;this.reads=0;this.hurriedAt=-DECK_HURRY_READS;
  }
  
  _full(why){
    this.why=why;
    if(this.reads-this.hurriedAt>=DECK_HURRY_READS){this.hurriedAt=this.reads;this.hurry=this.list?this.list.length:0;}
    return false;
  }
  

  shake(keyframes,options){
    let most=0;
    try{
      if(Array.isArray(keyframes)){
        for(const kf of keyframes){const m=String(kf&&(kf.translate||kf.transform)||'').match(/-?[\d.]+px/g);if(m)for(const v of m){const a=Math.abs(parseFloat(v));if(a>most)most=a;}}
      }else most=DECK_BOX_SHAKE;
    }catch(_){most=DECK_BOX_SHAKE;}
    const d=Number(options&&typeof options==='object'?options.duration:options),w=Number(options&&options.delay);
    this.shakePx=Math.min(DECK_BOX_SHAKE,Math.ceil(most));
    this.shakeUntil=performance.now()+(Number.isFinite(d)&&d>0?d:0)+(Number.isFinite(w)&&w>0?w:0)+50;
  }
  




  _kind(el,pk){
    const st=this.stage;
    if(el===st.canvas||el===st.deck?.el||el.__hrLayer||el.ownerSVGElement)return DECK_NO_BOX;
    let cs=null;
    try{cs=getComputedStyle(el);}catch(_){cs=null;}
    const up=pk?pk.top:null;
    if(!cs)return {paint:true,pad:DECK_PAD0,before:null,after:null,top:up,flex:false,w:0,h:0,gone:false};
    const tag=el.localName;
    






    const gone=!!(pk&&pk.gone)||deckHeldClear(el,cs);
    const seen=!gone&&cs.visibility==='visible';
    let paint=seen&&DECK_REPLACED.has(tag),text=false;const pad=[0,0,0,0];
    if(seen){
      for(let c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&/\S/.test(c.data)){text=true;break;}
      if(text)paint=true;
      if(!paint&&(cs.backgroundImage!=='none'||!deckClearColour(cs.backgroundColor)))paint=true;
      if(!paint&&(parseFloat(cs.borderTopWidth)>0||parseFloat(cs.borderRightWidth)>0||parseFloat(cs.borderBottomWidth)>0||parseFloat(cs.borderLeftWidth)>0))paint=true;
      const bs=cs.boxShadow;
      if(bs&&bs!=='none'){paint=true;deckReach4(bs,pad);}
      if(cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>0){paint=true;const o=parseFloat(cs.outlineWidth)+Math.max(0,parseFloat(cs.outlineOffset)||0);for(let i=0;i<4;i++)if(o>pad[i])pad[i]=o;}
      const bf=cs.backdropFilter||cs.webkitBackdropFilter;
      if(bf&&bf!=='none')paint=true;
      if(text||paint){
        const ts=cs.textShadow;if(ts&&ts!=='none')deckReach4(ts,pad);
        const sw=parseFloat(cs.webkitTextStrokeWidth);if(sw>0)for(let i=0;i<4;i++)pad[i]+=sw;
      }
    }
    let before=null,after=null;
    for(let q=0;q<2&&!gone;q++){
      let ps=null;
      try{ps=getComputedStyle(el,q?'::after':'::before');}catch(_){ps=null;}
      if(!ps)continue;
      const ct=ps.content;
      if(!ct||ct==='none'||ct==='normal'||ps.display==='none'||ps.visibility!=='visible')continue;
      const words=ct!=='""'&&ct!=="''";
      const shows=words||ps.backgroundImage!=='none'||!deckClearColour(ps.backgroundColor)||(ps.boxShadow&&ps.boxShadow!=='none')
        ||parseFloat(ps.borderTopWidth)>0||parseFloat(ps.borderRightWidth)>0||parseFloat(ps.borderBottomWidth)>0||parseFloat(ps.borderLeftWidth)>0;
      if(!shows)continue;
      const reach=deckReach4(ps.boxShadow);
      if(words){const tr=deckReach4(ps.textShadow),sw=parseFloat(ps.webkitTextStrokeWidth)||0;for(let i=0;i<4;i++)if(tr[i]+sw>reach[i])reach[i]=tr[i]+sw;}
      let box=null;
      if(ps.position==='absolute'&&cs.position!=='static'&&(!ps.transform||ps.transform==='none')){
        const l=parseFloat(ps.left)+(parseFloat(ps.marginLeft)||0),t=parseFloat(ps.top)+(parseFloat(ps.marginTop)||0);
        let w=parseFloat(ps.width),h=parseFloat(ps.height);
        if(ps.boxSizing!=='border-box'){
          w+=(parseFloat(ps.paddingLeft)||0)+(parseFloat(ps.paddingRight)||0)+(parseFloat(ps.borderLeftWidth)||0)+(parseFloat(ps.borderRightWidth)||0);
          h+=(parseFloat(ps.paddingTop)||0)+(parseFloat(ps.paddingBottom)||0)+(parseFloat(ps.borderTopWidth)||0)+(parseFloat(ps.borderBottomWidth)||0);
        }
        if(Number.isFinite(l)&&Number.isFinite(t)&&w>=0&&h>=0)box=[l,t,w,h,reach];
      }
      
      if(box){if(q)after=box;else before=box;}else{paint=true;for(let i=0;i<4;i++)if(reach[i]>pad[i])pad[i]=reach[i];}
    }
    const zi=cs.zIndex,own=zi!=='auto'&&(cs.position!=='static'||(pk?pk.flex:this.rootFlex))?parseInt(zi,10):NaN;
    const has=before!==null||after!==null;
    

    return {paint,pad,before,after,top:up!==null?up:Number.isFinite(own)?own:deckContext(cs,el)?0:null,flex:/flex|grid/.test(cs.display),w:has?el.offsetWidth:0,h:has?el.offsetHeight:0,gone};
  }
  _ask(el,root){
    const p=el.parentNode,pk=p===root?null:this.kinds.get(p)||null;
    const kd=this._kind(el,pk);
    this.kinds.set(el,kd);
    return kd;
  }
  
  boxes(surface,now){
    const st=this.stage,root=st.canvas?st.canvas.parentNode:null,R=this.raw;
    this.all=false;
    if(!root||root.nodeType!==1||!(st.devW>0&&st.devH>0)){this.rawN=0;this.boxN=0;this.boxPx=0;this.wasN=-1;return;}
    if(root!==this.root){
      this.root=root;this.list=root.getElementsByTagName('*');this.kinds=new WeakMap();this.todo.length=0;this.at=0;this.wasN=-1;this.asked=false;
      try{this.rootFlex=/flex|grid/.test(getComputedStyle(root).display);}catch(_){this.rootFlex=false;}
    }
    const L=this.list,n=L.length,K=this.kinds,k=st.dpr||1,z=surface.zoom>0?surface.zoom:1,deckZ=surface.deckZ,W=st.devW,H=st.devH;
    
    let cx=0,cy=0;
    if(surface.rootBox){const rr=root.getBoundingClientRect();cx=rr.left+((root.clientLeft||0)-(root.scrollLeft||0))*z;cy=rr.top+((root.clientTop||0)-(root.scrollTop||0))*z;}
    else{const cr=st.canvas.getBoundingClientRect();cx=cr.left;cy=cr.top;}
    
    const f=k/z,room=DECK_BOX_PAD+(now<this.shakeUntil?this.shakePx:0),first=!this.asked;
    let rn=0,fresh=DECK_BOX_NEW;
    for(let i=0;i<n;i++){
      const el=L[i];
      let kd=K.get(el);
      if(kd===undefined){
        if(first||fresh>0){fresh--;kd=this._ask(el,root);}
        else{
          
          const p=el.parentNode,pk=p===root?null:K.get(p)||null;
          kd=el===st.canvas||el===st.deck?.el||el.__hrLayer||el.ownerSVGElement?DECK_NO_BOX:{paint:true,pad:DECK_PAD0,before:null,after:null,top:pk?pk.top:null,flex:false,w:0,h:0,gone:false};
          K.set(el,kd);if(kd!==DECK_NO_BOX)this.todo.push(el);
        }
      }
      if(kd===DECK_NO_BOX||kd.top!==null&&(kd.top>deckZ||kd.top<-1))continue;
      if(!kd.paint&&!kd.before&&!kd.after)continue;
      


      let ew=0,eh=0;
      if(kd.before||kd.after){
        ew=el.offsetWidth;eh=el.offsetHeight;
        if(ew!==kd.w||eh!==kd.h){kd=this._ask(el,root);if(!kd.paint&&!kd.before&&!kd.after)continue;}
      }
      const r=el.getBoundingClientRect();
      if(kd.paint&&r.width>0&&r.height>0){
        const pd=kd.pad;
        const x0=Math.max(0,Math.floor((r.left-cx)*f-(room+pd[3])*k)),y0=Math.max(0,Math.floor((r.top-cy)*f-(room+pd[0])*k)),x1=Math.min(W,Math.ceil((r.right-cx)*f+(room+pd[1])*k)),y1=Math.min(H,Math.ceil((r.bottom-cy)*f+(room+pd[2])*k));
        if(x1>x0&&y1>y0){if(rn>=DECK_BOXES_MAX){this.all=true;break;}R[4*rn]=x0;R[4*rn+1]=y0;R[4*rn+2]=x1;R[4*rn+3]=y1;rn++;}
      }
      if(kd.before||kd.after){
        
        const sx=ew>0&&r.width>0?r.width/ew:z,sy=eh>0&&r.height>0?r.height/eh:z;
        const hx=r.left+(el.clientLeft||0)*sx,hy=r.top+(el.clientTop||0)*sy;
        for(let q=0;q<2;q++){
          const b=q?kd.after:kd.before;if(!b)continue;
          const pd=b[4];
          const x0=Math.max(0,Math.floor((hx+b[0]*sx-cx)*f-(room+pd[3])*k)),y0=Math.max(0,Math.floor((hy+b[1]*sy-cy)*f-(room+pd[0])*k));
          const x1=Math.min(W,Math.ceil((hx+(b[0]+b[2])*sx-cx)*f+(room+pd[1])*k)),y1=Math.min(H,Math.ceil((hy+(b[1]+b[3])*sy-cy)*f+(room+pd[2])*k));
          if(x1>x0&&y1>y0){if(rn>=DECK_BOXES_MAX){this.all=true;break;}R[4*rn]=x0;R[4*rn+1]=y0;R[4*rn+2]=x1;R[4*rn+3]=y1;rn++;}
        }
        if(this.all)break;
      }
    }
    this.rawN=rn;this.asked=true;
    




    this.reads++;
    let turn=DECK_BOX_SLICE;
    if(this.hurry>0){turn=8*DECK_BOX_SLICE;this.hurry-=turn;}
    while(turn>0&&this.todo.length){const el=this.todo.pop();if(el.isConnected&&root.contains(el)){this._ask(el,root);turn--;}}
    for(;turn>0&&n>0;turn--){if(this.at>=n)this.at=0;const el=L[this.at++];if(el)this._ask(el,root);}
    if(this.all){this.wasN=-1;this.boxN=0;this.boxPx=0;return;}
    
    const Wb=this.was;
    let same=rn===this.wasN;
    if(same)for(let i=4*rn-1;i>=0;i--)if(R[i]!==Wb[i]){same=false;break;}
    if(same)return;
    Wb.set(R.subarray(0,4*rn));this.wasN=rn;
    

    const B=this.box;
    B.set(R.subarray(0,4*rn));
    let bn=rn,again=true;
    while(again){
      again=false;
      for(let i=0;i<bn;i++){
        for(let j=i+1;j<bn;j++){
          const a=4*i,b=4*j;
          if(B[b]<B[a+2]&&B[b+2]>B[a]&&B[b+1]<B[a+3]&&B[b+3]>B[a+1]){
            const u0=B[b]<B[a]?B[b]:B[a],u1=B[b+1]<B[a+1]?B[b+1]:B[a+1],u2=B[b+2]>B[a+2]?B[b+2]:B[a+2],u3=B[b+3]>B[a+3]?B[b+3]:B[a+3];
            if((u2-u0)*(u3-u1)>(B[a+2]-B[a])*(B[a+3]-B[a+1])+(B[b+2]-B[b])*(B[b+3]-B[b+1]))continue;
            if(u0!==B[a]||u1!==B[a+1]||u2!==B[a+2]||u3!==B[a+3]){B[a]=u0;B[a+1]=u1;B[a+2]=u2;B[a+3]=u3;again=true;}
            bn--;
            if(j<bn){const e=4*bn;B[b]=B[e];B[b+1]=B[e+1];B[b+2]=B[e+2];B[b+3]=B[e+3];}
            j--;
          }
        }
      }
    }
    let px=0;
    for(let i=0;i<bn;i++)px+=(B[4*i+2]-B[4*i])*(B[4*i+3]-B[4*i+1]);
    this.boxN=bn;this.boxPx=px;
  }
  

  plan(layers,from){
    this.n=0;this.px=0;this.from=from;this.usedH=0;this.needH=0;this.readW=0;this.why='';
    const st=this.stage;
    this.cap=Math.max(DECK_STRIP_PX,Math.floor(st.devW*st.devH*DECK_STRIP_SHARE)||0);
    let on=0,O=this.ops,OB=this.opBit;this.mask=0;this.vec=0;this.print[0]=0x811c9dc5;this.print[1]=0x2545f491;
    for(let i=from;i<layers.length;i++){
      const l=layers[i],p=l.place;
      if(!p.visible||l.n===0)continue;
      if(!p.one){this.why='layer';return false;}
      const o=l.ops,dx=p.dx,dy=p.dy,any=l.exotic===true,bit=deckBit(i,from);
      for(let q=0;q<l.n;q++){
        const k=q*OP_STRIDE;
        if(o[k+23]<=o[k+21]||o[k+24]<=o[k+22]||(!any&&o[k+18]===COMP_OUT))continue;
        if(4*on+4>O.length){
          const g=new Float64Array(O.length*2);g.set(O);O=this.ops=g;const gb=new Uint32Array(OB.length*2);gb.set(OB);OB=this.opBit=gb;
          const gl=new Int32Array(OB.length);gl.set(this.opL);this.opL=gl;const gq=new Int32Array(OB.length);gq.set(this.opQ);this.opQ=gq;this.opMeet=new Uint8Array(OB.length);
        }
        O[4*on]=dx+Math.floor(o[k+21])-1;O[4*on+1]=dy+Math.floor(o[k+22])-1;O[4*on+2]=dx+Math.ceil(o[k+23])+1;O[4*on+3]=dy+Math.ceil(o[k+24])+1;OB[on]=bit;
        this.opL[on]=i;this.opQ[on]=q;on++;
      }
    }
    this.opN=on;
    if(on===0)return true;
    if(this.all)return this._full('boxes');
    const B=this.box,R=this.rect,OM=this.opMeet;
    OM.fill(0,0,on);
    let n=0,px=0;
    for(let i=0;i<this.boxN;i++){
      const b0=B[4*i],b1=B[4*i+1],b2=B[4*i+2],b3=B[4*i+3];
      let x0=b2,y0=b3,x1=b0,y1=b1,m=0;
      for(let q=0;q<on;q++){
        const a0=O[4*q],a1=O[4*q+1],a2=O[4*q+2],a3=O[4*q+3];
        if(a0>=b2||a2<=b0||a1>=b3||a3<=b1)continue;
        m|=OB[q];OM[q]=1;
        if(a0<x0)x0=a0<b0?b0:a0;if(a1<y0)y0=a1<b1?b1:a1;if(a2>x1)x1=a2>b2?b2:a2;if(a3>y1)y1=a3>b3?b3:a3;
      }
      if(!(x1>x0&&y1>y0))continue;
      this.mask|=m;
      px+=(x1-x0)*(y1-y0);
      if(px>this.cap)return this._full('px');
      
      for(let y=y0;y<y1;y+=DECK_PATCH_ROWS){
        if(n>=DECK_PATCHES_MAX)return this._full('patches');
        R[4*n]=x0;R[4*n+1]=y;R[4*n+2]=x1;R[4*n+3]=y+DECK_PATCH_ROWS<y1?y+DECK_PATCH_ROWS:y1;n++;
      }
    }
    this.n=n;this.px=px;
    if(n>0)this._print(layers,on);
    if(n===0||this._pack())return true;
    return this._full('strip');
  }
  

  _print(layers,on){
    const P=this.print,OM=this.opMeet,OL=this.opL,OQ=this.opQ,OB=this.opBit,st=this.stage;
    
    deckMix(P,st.devW);deckMix(P,st.devH);deckMix(P,st.scale);
    for(let q=0;q<on;q++){
      if(OM[q]===0)continue;
      const l=layers[OL[q]],p=l.place,o=l.ops,qi=OQ[q],k=qi*OP_STRIDE,kind=o[k];
      if(kind!==K_IMAGE&&kind!==K_FILL||l.xo[qi*XS+13]===1||l.xo[qi*XS+14]===1){this.vec|=OB[q];continue;}
      const img=l.srcs[qi];
      let ver=0;
      if(kind===K_IMAGE){ver=deckPicVersion(img);if(ver<0){this.vec|=OB[q];continue;}}
      else if(img){this.vec|=OB[q];continue;}
      const c=l.clips[qi];
      deckMix(P,OL[q]);deckMix(P,l.w);deckMix(P,l.h);deckMix(P,p.x);deckMix(P,p.y);deckMix(P,p.dx);deckMix(P,p.dy);deckMix(P,p.sx);deckMix(P,p.sy);deckMix(P,p.opacity);
      deckMix(P,kind);for(let t=2;t<19;t++)deckMix(P,o[k+t]);deckMix(P,o[k+19]);for(let t=21;t<25;t++)deckMix(P,o[k+t]);
      deckMix(P,kind===K_IMAGE?deckId(img):0);deckMix(P,ver);if(kind===K_IMAGE){deckMix(P,img.width);deckMix(P,img.height);}
      

      if(c){deckMix(P,c.mask?deckId(c):clipHash(c));deckMix(P,c.x0);deckMix(P,c.y0);deckMix(P,c.x1);deckMix(P,c.y1);}else deckMix(P,-1);
    }
  }
  



  _pack(){
    if(!this._shelves())return false;
    const n=this.n,R=this.rect,O=this.ops,end=4*n;
    if(n>=DECK_PATCHES_MAX||this.px<DECK_SPLIT_PX)return true;
    let a=-1,area=0;
    for(let i=0;i<end;i+=4){
      const size=(R[i+2]-R[i])*(R[i+3]-R[i+1]);
      if(size>area){area=size;a=i;}
    }
    if(area<DECK_SPLIT_PX)return true;
    const x=R[a],y=R[a+1],r=R[a+2],b=R[a+3],mid=Math.floor((y+b)/2);
    
    for(let i=0;i<end;i+=4)if(i!==a&&R[i]<r&&R[i+2]>x&&R[i+1]<b&&R[i+3]>y)return true;
    

    let l0=r,r0=x,b0=y,l1=r,r1=x,t1=b;
    for(let i=0;i<4*this.opN;i+=4){
      const left=Math.max(x,O[i]),right=Math.min(r,O[i+2]),top=O[i+1],bottom=O[i+3];
      if(left>=right||top>=b||bottom<=y)continue;
      if(bottom<=mid){l0=Math.min(l0,left);r0=Math.max(r0,right);b0=Math.max(b0,bottom);}
      else if(top>=mid){l1=Math.min(l1,left);r1=Math.max(r1,right);t1=Math.min(t1,top);}
      else return true;
    }
    if(!(l0<r0&&l1<r1&&b0<t1))return true;
    const read=this.readW*this.usedH,rows=this.needH;
    R.copyWithin(a+8,a+4,end);
    R[a]=l0;R[a+2]=r0;R[a+3]=b0;
    R[a+4]=l1;R[a+5]=t1;R[a+6]=r1;R[a+7]=b;
    this.n=n+1;
    if(this._shelves()&&this.needH<=rows&&read-this.readW*this.usedH>=DECK_SPLIT_PX){
      


      this.needH=rows;
      this.px+=(r0-l0)*(b0-y)+(r1-l1)*(b-t1)-area;
      return true;
    }
    this.n=n;
    R[a]=x;R[a+2]=r;R[a+3]=b;
    R.copyWithin(a+4,a+8,end+4);
    return this._shelves();
  }
  




  _shelves(){
    const n=this.n,R=this.rect,I=this.order,st=this.stage;
    let wide=0;
    for(let i=0;i<n;i++){
      const w=R[4*i+2]-R[4*i],h=R[4*i+3]-R[4*i+1];
      if(w>wide)wide=w;
      let j=i;
      while(j>0&&R[4*I[j-1]+3]-R[4*I[j-1]+1]<h){I[j]=I[j-1];j--;}
      I[j]=i;
    }
    const W=Math.min(4096,Math.max(64,Math.ceil(st.devW/64)*64));
    if(wide>W)return false;
    const used=this._rows(W,true),need=Math.ceil(used/16)*16;
    if(W*need>this.cap)return false;
    this.stripW=W;this.widest=wide;this.needH=need;
    return true;
  }
  _rows(W,write){
    const n=this.n,R=this.rect,S=this.slot,I=this.order;
    let x=0,y=0,row=0,most=0;
    for(let q=0;q<n;q++){
      const i=I[q],w=R[4*i+2]-R[4*i],h=R[4*i+3]-R[4*i+1];
      if(x+w>W){y+=row;x=0;row=0;}
      if(write){S[2*i]=x;S[2*i+1]=y;}
      x+=w;if(x>most)most=x;if(h>row)row=h;
    }
    if(write){this.readW=most;this.usedH=y+row;}
    return y+row;
  }
  


  fitStrip(rows){
    const W=this.widest,area=this.readW*this.usedH;
    if(this.n<2||W>=this.readW||area-this.px<DECK_PACK_SAVE_PX)return;
    const used=this._rows(W,false);
    if(used<=rows&&area-W*used>=DECK_PACK_SAVE_PX)this._rows(W,true);
  }
  
  same(){
    if(this.n!==this.builtN)return false;
    const R=this.rect,B=this.built;
    for(let i=4*this.n-1;i>=0;i--)if(R[i]!==B[i])return false;
    return true;
  }
  stripBytes(){const t=this.rt;return (t?t.source.pixelWidth*t.source.pixelHeight*4:0)+this.pboBytes;}
  
  bufFree(){
    if(!this.pbo||this.pend)return;
    const q=this.pbo;this.pbo=null;this.pboBytes=0;
    try{this.stage.gl.deleteBuffer(q);}catch(_){}
  }
  

  empty(){
    const t=this.rt;
    if(t){this.rt=null;this.stage.unbind?.(t.source);try{t.destroy(true);}catch(_){}}
    this.builtN=0;this.n=0;this.whole=false;this.stale=true;this.last=0;this.wasN=-1;this.pend=false;
    this.bufFree();
    this.root=null;this.list=null;this.kinds=new WeakMap();this.todo.length=0;this.at=0;this.asked=false;this.rawN=0;this.boxN=0;this.boxPx=0;
  }
}



function isoCellsNow(){
  try{return !(globalThis.__GPU_ISO_CELLS__===false&&loopbackHost());}catch(_){return true;}
}














const ISO_PACK=true;

































const BOTTOM_KEEP='bitmap';
const BOTTOM_STILL=3,BOTTOM_GROW=30,BOTTOM_MIN=1,BOTTOM_PAYS=4,BOTTOM_NEED_MAX=96;
let BOTTOM_FORCE='';
function bottomNow(deckWay){
  if(BOTTOM_KEEP===false)return false;
  try{const f=globalThis.__GPU_BOTTOM__;if(typeof f==='boolean'&&loopbackHost())return f;}catch(_){}
  return BOTTOM_KEEP===true||BOTTOM_KEEP===deckWay;
}
function isoPackNow(deckWay){
  if(ISO_PACK===false)return false;
  try{const f=globalThis.__GPU_ISO_PACK__;if(typeof f==='boolean'&&loopbackHost())return f;}catch(_){}
  return ISO_PACK===true||ISO_PACK===deckWay;
}



function syncOnceNow(){
  try{return !(globalThis.__GPU_SYNC_ONCE__===false&&loopbackHost());}catch(_){return true;}
}


function bandOnceNow(){
  try{return !(globalThis.__GPU_BAND_ONCE__===false&&loopbackHost());}catch(_){return true;}
}


function layMeshNow(){
  try{return !(globalThis.__GPU_LAY_MESH__===false&&loopbackHost());}catch(_){return true;}
}


function programRefused(name,said){const e=new Error('program_refused: '+name+(said?' ('+said+')':''));e.code='program_refused';return e;}



function byPartsNow(){
  try{return !(globalThis.__GPU_BY_PARTS__===false&&loopbackHost());}catch(_){return true;}
}


function isoLadderNow(){
  try{return globalThis.__GPU_ISO_LADDER__===true&&loopbackHost();}catch(_){return false;}
}
const FRAME_MS=1000/60;
const PACE_TOLERANCE_MS=2;

const PACE_LOCK=.25;



const WRITER_HOLD_GAPS=1.5,WRITER_HOLD_MIN_MS=100,WRITER_HOLD_MAX_MS=1000;

const ZOOM_EPS=1e-3;



const LOST_WAIT_MS=10000,BACK_WAIT_MS=6000;


const FAULT_WAIT_MS=1000;

const GAP_BINS=250;










function pace(next,now,T){
  if(next>0&&now<next-PACE_TOLERANCE_MS)return {run:false,next};
  if(T>0){
    const from=next>0&&now-next<=PACE_TOLERANCE_MS?next+(now-next)*PACE_LOCK:now;
    return {run:true,next:from+T};
  }
  let n=(next>0?next:now)+FRAME_MS;
  if(n<now-FRAME_MS)n=now;
  return {run:true,next:n};
}
const VERTEX=`in vec2 aPosition;
in vec2 aUV;
in vec4 aColor;
in vec4 aSlope;
in vec4 aClipSlope;
in vec4 aClamp;
in vec4 aEdge;
in vec4 aClip;
out vec2 vUV;
out vec4 vColor;
out vec4 vSlope;
out vec4 vClipSlope;
out vec4 vClamp;
out vec4 vEdge;
out vec4 vClip;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main(void){
  mat3 m=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((m*vec3(aPosition,1.0)).xy,0.0,1.0);
  vUV=aUV;vColor=aColor;vSlope=aSlope;vClipSlope=aClipSlope;vClamp=aClamp;vEdge=aEdge;vClip=aClip;
}`;




const FRAGMENT_HEAD=`in vec2 vUV;
in vec4 vColor;
in vec4 vSlope;
in vec4 vClipSlope;
in vec4 vClamp;
in vec4 vEdge;
in vec4 vClip;
uniform sampler2D uTexture;
uniform float uScale;
`;

const EDGESUM_HEAD=FRAGMENT_HEAD.replace('uniform sampler2D uTexture;','uniform highp sampler2D uTexture;');
























const insideLine=(v,step)=>`vec2 n=min(${v}.xy,${v}.zw-${v}.xy);
  if(n.x>=${step}&&n.y>=${step})return 1.0;
  `;
const INSIDE_EDGES=insideLine('e','1.0'),INSIDE_CLIPS=insideLine('c','1.0');
const INSIDE_EDGES_NEVER=insideLine('e','1.0e30'),INSIDE_CLIPS_NEVER=insideLine('c','1.0e30');
const FRAGMENT_AREA=`out vec4 finalColor;
float area(float d,float a,float b){
  float t=d+0.5*(a+b);
  if(t<=0.0)return 0.0;
  if(t>=a+b)return 1.0;
  if(b<0.002)return t/a;
  if(t<=b)return t*t/(2.0*a*b);
  if(t<=a)return (t-0.5*b)/a;
  float u=a+b-t;
  return 1.0-u*u/(2.0*a*b);
}
float strip(float d0,float d1,float a,float b){return clamp(area(d0,a,b)+area(d1,a,b)-1.0,0.0,1.0);}
float edges(void){vec4 e=vEdge*uScale;${INSIDE_EDGES}return strip(e.x,e.z-e.x,vSlope.x,vSlope.y)*strip(e.y,e.w-e.y,vSlope.z,vSlope.w);}
float clips(void){vec4 c=vClip*uScale;${INSIDE_CLIPS}return strip(c.x,c.z-c.x,vClipSlope.x,vClipSlope.y)*strip(c.y,c.w-c.y,vClipSlope.z,vClipSlope.w);}
`;













const FRAGMENT_EDGESUM=`float ramp(float u){return u<=0.0?0.0:(u>=1.0?u-0.5:0.5*u*u);}
float pixelSum(vec2 c){
  float hh=floor((vClamp.z+0.5)/${CELL_PACK}.0),ww=floor(vClamp.z+0.5)-${CELL_PACK}.0*hh;
  if(c.x<0.0||c.y<0.0||c.x>=ww||c.y>=hh)return 0.0;
  float x1=c.x+1.0,y1=c.y+1.0,s=0.0,b=floor(vClamp.x+0.5),n=floor(abs(vClamp.y)+0.5);
  for(int i=0;i<${EDGESUM_MAX};i++){
    if(float(i)>=n)break;
    float k=b+float(i),row=floor((k+0.5)/${EDGE_W}.0);
    vec4 e=texture(uTexture,vec2((k-row*${EDGE_W}.0+0.5)/${EDGE_W}.0,(row+0.5)*vClamp.w));
    float dir=1.0;
    if(e.y>e.w){e=e.zwxy;dir=-1.0;}
    float ya=max(e.y,c.y),yb=min(e.w,y1);
    if(yb<=ya)continue;
    float g=(e.z-e.x)/(e.w-e.y),ua=x1-(e.x+(ya-e.y)*g),ub=x1-(e.x+(yb-e.y)*g),lo=min(ua,ub),hi=max(ua,ub),cov;
    if(lo>=1.0)cov=1.0;
    else if(hi<=0.0)cov=0.0;
    else if(hi-lo<0.001)cov=clamp(0.5*(lo+hi),0.0,1.0);
    else cov=(ramp(hi)-ramp(lo))/(hi-lo);
    s+=dir*(yb-ya)*cov;
  }
  float v=abs(s);
  if(vClamp.y<0.0){v-=2.0*floor(v/2.0);if(v>1.0)v=2.0-v;}
  else v=min(v,1.0);
  return floor(v*255.0+0.5)/255.0;
}
float edgeSum(void){
  vec2 p=vUV-0.5,r=floor(p+0.5);
  if(abs(p.x-r.x)<0.001&&abs(p.y-r.y)<0.001)return pixelSum(r);
  vec2 i0=floor(p),f=p-i0;
  return mix(mix(pixelSum(i0),pixelSum(i0+vec2(1.0,0.0)),f.x),mix(pixelSum(i0+vec2(0.0,1.0)),pixelSum(i0+vec2(1.0,1.0)),f.x),f.y);
}
`;










const FRAGMENTS=[
  FRAGMENT_HEAD+FRAGMENT_AREA+`void main(void){
  finalColor=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw))*(vColor*(edges()*clips()));
}`,
  FRAGMENT_HEAD+`uniform sampler2D uMask;
`+FRAGMENT_AREA+`void main(void){
  finalColor=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw))*(vColor*(edges()*texture(uMask,vClip.xy).r));
}`,
  FRAGMENT_HEAD+FRAGMENT_AREA+`void main(void){
  finalColor=vColor*(edges()*clips()*texture(uTexture,vUV).r);
}`,
  FRAGMENT_HEAD+`uniform sampler2D uGrad;
`+FRAGMENT_AREA+`void main(void){
  float t=clamp(vClamp.x+length(vClamp.zw),0.0,1.0);
  finalColor=texture(uGrad,vec2((0.5+t*${GRAD_W-1}.0)/${GRAD_W}.0,vClamp.y))*(vColor.a*edges()*clips()*texture(uTexture,vUV).r);
}`,
  EDGESUM_HEAD+FRAGMENT_AREA+FRAGMENT_EDGESUM+`void main(void){
  finalColor=vColor*(clips()*edgeSum());
}`,
  FRAGMENT_HEAD+FRAGMENT_AREA+`void main(void){
  finalColor=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw))*(vColor*edges());
}`,
  FRAGMENT_HEAD+`out vec4 finalColor;
void main(void){
  finalColor=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw))*vColor;
}`];
const VARIANT_NAMES=['plain','mask','solid','grad','edgesum','noclip','copy'];






















const PAINTER_WAYS=[1,2,3,4];
let WORDING_FORCE=0;

const PAINTER_INS=[['vUV','vec2','aUV'],['vColor','vec4','aColor'],['vSlope','vec4','aSlope'],['vClipSlope','vec4','aClipSlope'],
  ['vClamp','vec4','aClamp'],['vEdge','vec4','aEdge'],['vClip','vec4','aClip']];


const PAINTER_READS=[
  ['vUV','vColor','vSlope','vClipSlope','vClamp','vEdge','vClip'],
  ['vUV','vColor','vSlope','vClamp','vEdge','vClip'],
  ['vUV','vColor','vSlope','vClipSlope','vEdge','vClip'],
  ['vUV','vColor','vSlope','vClipSlope','vClamp','vEdge','vClip'],
  ['vUV','vColor','vClipSlope','vClamp','vClip'],
  ['vUV','vColor','vSlope','vClamp','vEdge'],
  ['vUV','vColor','vClamp']];

const AREA_FNS=FRAGMENT_AREA.slice(FRAGMENT_AREA.indexOf('float area('),FRAGMENT_AREA.indexOf('float edges(')),
  EDGES_FN=FRAGMENT_AREA.slice(FRAGMENT_AREA.indexOf('float edges('),FRAGMENT_AREA.indexOf('float clips(')),
  CLIPS_FN=FRAGMENT_AREA.slice(FRAGMENT_AREA.indexOf('float clips('));

const PAINTER_MAINS=[
  `void main(void){
  vec4 t=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw));
  finalColor=t*(vColor*(edges()*clips()));
}`,
  `void main(void){
  vec4 t=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw));
  float k=texture(uMask,vClip.xy).r;
  finalColor=t*(vColor*(edges()*k));
}`,
  `void main(void){
  float k=texture(uTexture,vUV).r;
  finalColor=vColor*(edges()*clips()*k);
}`,
  `void main(void){
  float t=clamp(vClamp.x+length(vClamp.zw),0.0,1.0);
  vec4 g=texture(uGrad,vec2((0.5+t*${GRAD_W-1}.0)/${GRAD_W}.0,vClamp.y));
  float k=texture(uTexture,vUV).r;
  finalColor=g*(vColor.a*edges()*clips()*k);
}`,
  `void main(void){
  finalColor=vColor*(clips()*edgeSum());
}`,
  `void main(void){
  vec4 t=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw));
  finalColor=t*(vColor*edges());
}`,
  `void main(void){
  finalColor=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw))*vColor;
}`];


function painterText(v,way,how){
  let vertex=VERTEX,fragment=FRAGMENTS[v];
  if(way===2||way===3){
    const reads=PAINTER_READS[v],used=PAINTER_INS.filter(([n])=>reads.includes(n));
    vertex='in vec2 aPosition;\n'+used.map(([,t,a])=>`in ${t} ${a};\n`).join('')+used.map(([n,t])=>`out ${t} ${n};\n`).join('')
      +'uniform mat3 uProjectionMatrix;\nuniform mat3 uWorldTransformMatrix;\nuniform mat3 uTransformMatrix;\nvoid main(void){\n'
      +'  mat3 m=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;\n  gl_Position=vec4((m*vec3(aPosition,1.0)).xy,0.0,1.0);\n  '
      +used.map(([n,,a])=>`${n}=${a};`).join('')+'\n}';
    const edges=v!==V_EDGESUM&&v!==V_COPY,clips=v===V_PLAIN||v===V_SOLID||v===V_GRAD||v===V_EDGESUM;
    fragment=used.map(([n,t])=>`in ${t} ${n};\n`).join('')
      +(v===V_EDGESUM?'uniform highp sampler2D uTexture;\n':'uniform sampler2D uTexture;\n')
      +(edges||clips?'uniform float uScale;\n':'')+(v===V_MASK?'uniform sampler2D uMask;\n':'')+(v===V_GRAD?'uniform sampler2D uGrad;\n':'')
      +'out vec4 finalColor;\n'+(edges||clips?AREA_FNS:'')+(edges?EDGES_FN:'')+(clips?CLIPS_FN:'')+(v===V_EDGESUM?FRAGMENT_EDGESUM:'')
      +PAINTER_MAINS[v];
  }
  if(how!=='')fragment=fragment.split(INSIDE_EDGES).join(how==='never'?INSIDE_EDGES_NEVER:'').split(INSIDE_CLIPS).join(how==='never'?INSIDE_CLIPS_NEVER:'');
  if(way===1||way===2){vertex='#version 300 es\n'+vertex;fragment='#version 300 es\n'+fragment;}
  return {vertex,fragment};
}

const PROGRAM_SAID_MAX=96;


const LOSS_AGAIN_MS=5000,LOSS_RECENT_MS=2000;

const LOSS_WORDS=Object.freeze({again:'again within five seconds of coming back',start:'while the board was starting',
  programs:'while programs were being made',pictures:'while pictures were going up',storm:'while the Ovation storm played',
  drawing:'while the board was drawing',idle:'with no board up'});












const DRIVER_LIMIT=/\btoo (?:long|many|large|big|complex)\b|\bexceed(?:s|ed|ing)?\b|\bmaximum\b|\bout of (?:registers|resources|memory)\b/i;
function driverLimit(words){return DRIVER_LIMIT.test(String(words||''));}




function edgeSumCan(gl,version){
  return version===2&&fullFragmentPrecision(gl);
}
function fullFragmentPrecision(gl){
  try{
    const hp=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT);
    return !!hp&&hp.precision>=23;
  }catch(_){return false;}
}


function edgeSumOn(stage){return stage.edgeSumOk&&EDGESUM_FORCE!=='off'&&!((stage.scale||1)<1);}









let NOCLIP_FORCE='';






















let LAY_FORCE='';

let TIDE_COPY_FORCE='';








const TIDE_TIE_GRID=128;


let INSIDE_FORCE='';


let FRAGMENT_PRECISION='';
















let ALIGN_FORCE='';
function alignUniforms(renderer){
  if(ALIGN_FORCE==='off')return false;
  const U=renderer&&renderer.uniformGroup,S=renderer&&renderer.shader;
  if(!U||!S||typeof U._generateUniformsSync!=='function'||typeof S._getProgramData!=='function')return false;
  



  const create=S._createProgramData;
  if(typeof create==='function')S._createProgramData=function(program){
    const gl=this._gl,read=gl&&gl.getActiveUniform;
    let own,wrapped=false;
    function active(p,index){
      const u=read.call(this,p,index);
      if(u!==null||this.isContextLost()||!(index>=0&&index<this.getProgramParameter(p,this.ACTIVE_UNIFORMS)))return u;
      return read.call(this,p,index);
    }
    if(typeof read==='function')try{
      own=Object.getOwnPropertyDescriptor(gl,'getActiveUniform');
      Object.defineProperty(gl,'getActiveUniform',{value:active,configurable:true,writable:true});
      wrapped=true;
    }catch(_){}
    try{return create.call(this,program);}
    catch(error){
      

      if(this._activeProgram===program)this._activeProgram=null;
      throw error;
    }finally{
      if(wrapped){
        if(own)Object.defineProperty(gl,'getActiveUniform',own);else delete gl.getActiveUniform;
      }
    }
  };
  U.updateUniformGroup=function(group,program,syncData){
    const data=S._getProgramData(program);
    if(group.isStatic&&group._dirtyId===data.uniformDirtyGroups[group.uid])return;
    data.uniformDirtyGroups[group.uid]=group._dirtyId;
    const kept=data.hrUploads||(data.hrUploads=Object.create(null));
    const upload=kept[group._signature]||(kept[group._signature]=this._generateUniformsSync(group,data.uniformData));
    upload(data.uniformData,group.uniforms,renderer,syncData);
  };
  return true;
}





function abilityPainter(stage){
  const P=stage.P;
  const {sin,cos,sqrt,floor,ceil,min,max,abs,pow,hypot,atan2,exp,PI}=Math,T=2*PI;
  const clamp=(x,l=0,h=1)=>min(h,max(l,x)),seg=(x,a,b)=>clamp((x-a)/(b-a)),smooth=x=>x*x*(3-2*x);
  const sm=(x,a,b)=>a===b?Number(x>=b):smooth(seg(x,a,b)),go=(x,a=0,b=1)=>1-pow(1-seg(x,a,b),3),mix=(a,b,x)=>a+(b-a)*x;
  const pulse=(x,a,s)=>exp(-(((x-a)/s)**2)),fract=x=>x-floor(x);
  const rng=celRng(1843),dust=Float32Array.from({length:724*5},rng);
  const programs={},shaders={},modes={},families={};
  const params=new P.UniformGroup({
    uBoard:{value:new Float32Array(4),type:'vec4<f32>'},
    uData:{value:new Float32Array(4),type:'vec4<f32>'},
    uUnit:{value:1,type:'f32'},uMode:{value:0,type:'f32'},uDetail:{value:2,type:'f32'}
  });
  const vertex=`in vec2 aPos;
in vec2 aUV;
in vec2 aColor;
in vec2 aKind;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform vec4 uBoard;
uniform float uUnit;
out vec4 vTint;
out vec2 vUV;
out vec2 vPos;
out vec2 vKind;
void main(){
  vec2 pos=(aPos+uBoard.xy)*uBoard.zw;
  gl_Position=vec4((uProjectionMatrix*uWorldTransformMatrix*vec3(pos,1.)).xy,0.,1.);
  vUV=aUV; vPos=aPos/uUnit;
  vTint=vec4(mod(floor(aColor.x/vec3(65536.,256.,1.)),256.)/255.,aColor.y);
  vKind=aKind;
}`;
  const common=`in vec4 vTint;
in vec2 vUV;
in vec2 vPos;
in vec2 vKind;
uniform float uMode;
uniform float uDetail;
uniform vec4 uData;
#define t uData.x
#define PI 3.141592654
#define TAU 6.283185307
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
mat2 R(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(vec2 q){vec3 p=fract(vec3(q.xyx)*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
float fb(vec2 p){
 float f=.57*noise(p);
 p=mat2(1.75,1.13,-1.13,1.75)*p+4.3;f+=.28*noise(p);
 p=mat2(1.75,1.13,-1.13,1.75)*p+3.8;return f+.15*noise(p);}
float g(float x,float w){return exp(-abs(x)/w);}
float line(float x,float w){return exp(-sq(x/w));}
vec3 rainbow(float h){return .54+.46*cos(PI*2.*(h+vec3(0.,.683,.36)));}
`;
  const materials={};
  materials.plain=`
void main(){
 float m=vKind.x;vec4 z=vTint;
 if(m>.5){
   float d=dot(vUV,vUV);
   if(m<1.5)z.a*=max(0.,exp(-d*5.5)-.004);
   else if(m<2.5)z.a*=1.-smoothstep(.82,1.,d);
   else if(m<3.5){vec2 a=abs(vUV);z.a*=pow(max(0.,1.-sqrt(a.x)-sqrt(a.y)),.7)+.14*exp(-d*12.);}
   else z.a*=line(sqrt(d)-.84,.078);
 }
 finalColor=vec4(z.rgb,1.-vKind.y)*z.a;
}`;
  materials.footlights=`
void main(){
 vec2 p=vUV*vec2(1.,1.45);
 // uData.z: 0 your cool light, 1 fire, 2 the rival's (its red, as the board tells every rival moment)
 float warm=step(.5,uData.z)*step(uData.z,1.5),foe=step(1.5,uData.z);
 float wind=sin(p.y*3.+t*4.1);
 float shimmer=noise(vec2(p.x*5.+wind*.41,p.y*4.+t*1.7));
 float r=length(p-vec2(0.,.47));
 float a=atan(p.y-.47,p.x+.0001);
 float fan=noise(vec2(a*14.-.6*t,t*.65));
 float ray=pow(fan,3.)*(.35+.65*shimmer)*smoothstep(.28,.8,r);
 float edge=1.-smoothstep(.71,1.,abs(vUV.x));
 float life=1.-smoothstep(.28,.96,abs(vUV.y));
 vec3 shadow=mix(vec3(.009,.023,.184),vec3(.29,.011,.056),warm);
 vec3 key=mix(vec3(.019,.8,.92),vec3(1.,.37,.026),warm);
 shadow=mix(shadow,vec3(.2,.006,.05),foe);key=mix(key,vec3(1.,.13,.26),foe);
 vec3 col=shadow+key*(ray+.56*exp(-r*1.71)+.12*shimmer);
 if(warm>.5){
  // The corona peels away as the wings lift.
  vec2 q=p+vec2(0.,.07);
  float d=length(q),theta=atan(q.y,q.x+.0001);
  float radius=uData.w;
  float fire=noise(vec2(q.x*7.,q.y*7.+4.*t))+.16*sin(13.*theta-4.*t);
  float flame=d-radius-.087*fire;
  col+=vec3(1.,.12,.015)*(g(flame,.15)+1.13*line(d-radius,.14)*fire);
  col+=vec3(1.,.92,.36)*(line(flame,.018)*(.74+fire)+.5*line(flame+.04,.03));
  col+=vec3(1.,.3,.018)*smoothstep(.15,.44,fan)*line(d-radius-.18,.19)*fire;
 }else{
  float spin=.75*cos(a*8.-2.2*t)+.6*sin(13.*a+3.*t);
  col+=mix(vec3(.024,.52,.53),vec3(.6,.03,.13),foe)*line(r-.83-.074*spin,.05)*shimmer;
  col+=mix(vec3(.11,.25,.39),vec3(.36,.04,.09),foe)*line(r-.8,.53)*(1.+.84*spin);
 }
 float k=edge*life*uData.y;
 finalColor=vec4(col*k,.88*k);
}`;
  materials.plume=`
void main(){
 vec2 p=vUV;
 float y=clamp(.5-.5*p.y,0.,1.);
 float j=vKind.y;
 float shift=sin(.92*j+t*4.2)*.135;
 float bend=(.26*(j-.52)+shift)*sin(3.14159*y);
 float x=p.x+bend;
 float z=abs(x);
 float top=smoothstep(.49,.97,y);
 float breadth=pow(max(0.,sin(PI*pow(y,2.9))),.58)*.72+.14*sin(PI*y);
 float rib=sin(117.*y-z*9.-2.8*sqrt(z)+j*11.);
 float barb=.76+.21*rib+.045*cos(235.*y-z*18.);
 breadth*=.96+.044*rib;
 float rim=breadth-z;
 if(rim<-.045&&z>.12){finalColor=vec4(0.);return;}
 float a=smoothstep(-.045,.034,rim);
 float l=.49+.5*cos(3.*x+5.*y+2.6*t-5.5*j);
 vec3 teal=mix(vec3(.012,.075,.245),vec3(.0,.62,.57),l);
 vec3 rad=mix(teal,vec3(.41,1.,.56),.74*line(rim-.07,.12));
 rad=rad*barb+vec3(.22,.34,.35)*g(x,.17);
 float d=length(vec2((x-.026)/.635,(y-.807)/.140));
 float v=length(vec2((x+.012)/.46,(y-.814)/.110));
 rad=mix(rad,mix(vec3(.84,.42,.08),vec3(1.,.94,.44),.6+.38*x),1.-smoothstep(.94,1.05,d));
 rad=mix(rad,mix(vec3(0.,.62,.98),vec3(.20,1.,.90),.5+.46*sin(j*6.4+t*5.+x*4.)),1.-smoothstep(.97,1.05,v));
 float s=length(vec2((x+.03)/.309,(y-.826)/.082));
 rad=mix(rad,vec3(.14,.08,.62)+vec3(.08,.18,.34)*l,1.-smoothstep(.93,1.1,s));
 rad=mix(rad,vec3(.01,.017,.119),1.-smoothstep(.45,.72,s));
 rad+=vec3(.84,1.,1.)*line(length(vec2(x+.135,(y-.847)*6.)),.09);
 float vein=line(x,.037)*(1.-smoothstep(.53,.743,y));
 float gleam=line((j-.5)*.85+.12*x+(y-.77)*.2-(t-.55)*1.45,.076);
 rad+=vec3(1.,.83,.44)*(.87*vein+gleam*(.29+.64*l)*smoothstep(.35,.76,y));
 rad+=vec3(.41,1.,.68)*line(rim,.034)*.6;
 a=max(a,vein)*vTint.a;
 finalColor=vec4(rad*a,a);
}`;
  materials.emberWing=`
void main(){
 float q=clamp(.5-.5*vUV.y,0.,1.),j=vKind.y,dir=sign(j);
 float base=abs(j)-1.;
 float swirl=sin(q*5.5-1.68+.5*base)*.075;
 float flick=.052*sin(16.*q-8.*t+base*13.)+.04*sin(q*23.-t*12.+3.*base);
 float x=vUV.x+.045+swirl+flick*q;
 float w=pow(max(.000001,sin(PI*pow(q,.80))),.71)*(.91-.47*q);
 if(abs(x)-w>.53){finalColor=vec4(0.);return;}
 float noise0=uDetail<.5?.5+.5*sin(x*9.+base*17.+q*13.-6.*t):noise(vec2(x*5.+base*17.,q*8.-6.*t));
 float cuts=.51+.49*cos(31.*x+6.*sin(4.*q)-3.3*t+2.*base);
 float r=x/(w+.002),dist=abs(x)-w-.068*noise0;
 float hot=clamp(1.-abs(r+.31)*.64-.43*q-.23*base+.16*noise0,0.,1.);
 vec3 c=mix(vec3(.43,.003,.083),vec3(1.,.24,.012),smoothstep(.0,.48,hot));
 c=mix(c,vec3(1.,.75,.053),smoothstep(.4,.84,hot));
 c=mix(c,vec3(1.,1.,.88),smoothstep(.72,.99,hot));
 c+=vec3(1.,.32,.04)*line(r+.5,.107)+vec3(.21,.17,.04)*cuts;
 c+=vec3(.97,.53,.18)*line(dist,.046);
 float k=vTint.a*(1.-smoothstep(.94,1.,q));
 float a=(1.-smoothstep(-.07,.015,dist))*k;
 float rim=g(dist,.145)*k;
 finalColor=vec4(c*a+vec3(.96,.32,.05)*rim*.69,a*.964);
}`;
  materials.rupture=`
void main(){
 vec2 p=vUV;
 float hot=uData.z;
 if(uDetail<.5){
  float x=p.x-.16*sin(p.y*14.)-.06*sin(p.y*36.);
  float k=(1.-smoothstep(.38,.95,length(p)))*uData.y;
  float heat=line(x,.08)+.58*line(abs(x)-.36*abs(sin(p.y*11.)),.045);
  finalColor=vec4(vec3(1.,.19,.045)*(heat+.25*hot)*k,.5*k);
  return;
 }
 vec2 uv=vec2(p.x*3.7,p.y*6.);
 if(uDetail>1.5)uv+=vec2(.4*noise(uv*2.),.26*noise(uv*2.+3.));
 vec2 f=fract(uv),i=floor(uv);
 float a=7.,b=7.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
  vec2 j=vec2(float(x),float(y));
  vec2 c=j+.19+.64*vec2(hash(i+j),hash(i+j+.74));
  float d=dot(c-f,c-f);
  b=min(b,max(a,d));a=min(a,d);
 }
 float edge=sqrt(b)-sqrt(a);
 float path=.28*(noise(vec2(p.y*17.,7.))-.5)+.12*sin(13.*p.y);
 float width=abs(p.x-path),intensity=g(width,.54);
 float heat=line(edge,.059)*intensity+1.5*line(width,.062);
 // Erode the edge along the cell boundaries, preserving the hot central seam.
 float ragged=.27*hash(i+.58)+(uDetail>1.5?.18*noise(uv*1.6):.09);
 float radius=length(vec2((p.x-path*.6)*1.14,p.y*.93));
 float jag=1.-smoothstep(.55,1.1,radius+ragged-.16);
 float alpha=jag*uData.y*(1.-smoothstep(.82,1.,max(abs(p.x),abs(p.y))));
 vec3 c=vec3(.16,.022,.049)+heat*vec3(1.5,.25,.027)+vec3(.64,.81,.18)*max(0.,heat-1.)+vec3(1.,.19,.035)*hot*g(width,.24);
 c+=vec3(.24,.048,.01)*line(edge-.081,.053);
 float solid=alpha*(.46+.44*intensity);
 finalColor=vec4(c*alpha,solid);
}`;
  materials.wake=`
void main(){
 float u=vUV.y,x=vUV.x;
 float f=sin(u*6.7-5.3*t);
 float s=x+.16*f*(1.-u);
 float w=(.27+.68*u);
 float fold=s/w;
 float k=u*(1.-smoothstep(.58,1.,abs(x)));
 vec3 cold=rainbow(.44+.32*fold+.063*f);
 vec3 hot=mix(vec3(1.,.055,.021),vec3(1.,.71,.04),line(fold,.5));
 vec3 col=mix(cold,hot,vKind.x);
 float a=exp(-abs(fold)*2.8);
 for(int i=0;i<4;i++){
  float h=float(i);
  float p=fold-.29*(h-1.5)-.081*sin(h*4.2+u*11.-t*9.);
  float b=line(p,.032+.038*u);
  col+=b*(.62+.38*sin(u*6.+h))*vec3(1.,1.,.76);
  a+=.8*b;
 }
 float opacity=vTint.a*k;
 finalColor=vec4(col*opacity*(.44+.63*a),sat(a*.63)*opacity);
}`;
  materials.bubble=`
void main(){
 vec2 p=vUV;
 float a=atan(p.y,p.x+.0001),small=vKind.x;
 float d=length(p)+.015*sin(4.*a-8.*t)+.012*sin(6.*a+t*5.);
 float z=sqrt(max(0.,1.-d*d));
 float film=2.1*z+.54*p.y+.12*sin(6.*p.x+t*3.)-.26*t;
 vec3 iris=rainbow(film);
 vec3 glass=mix(vec3(.014,.16,.64),iris,.66);
 float rim=line(d-.85,.096),edge=line(d-.899,.019+.033*small);
 float glint=line(d-.79,.044+.054*small)*line(a+2.22,.55);
 float cut=line(d-.77,.026)*line(a-.89,.68);
 float reflect=line(z+.12*p.y+.075*p.x-.565,.064)*.35;
 vec3 col=glass*(.39*rim+.24*reflect);
 col+=vec3(.25,.92,1.)*(.17*line(d-.746,.13)+.48*edge);
 col+=vec3(1.,.94,1.)*(glint+cut+.42*edge);
 col+=iris*(.56*rim+.095*line(d-.67,.13));
 col+=vec3(1.,.99,1.)*(line(length((p+vec2(.47,.50))*vec2(1.,1.7)),.128+small*.07)
   +.86*line(length(p+vec2(.58,.255)),.041));
 float alpha=.049+.48*rim+.083*line(d-.64,.31)+.35*glint+.25*edge;
 float op=(1.-smoothstep(.9,.95,d))*vTint.a;
 finalColor=vec4(col*op,alpha*op);
}`;
  materials.fault=`
void main(){
 vec2 p=vPos;
 float z=vUV.y,u=vUV.x;
 float age=t+.035-.36*z;
 float k=smoothstep(-.014,.058,age)*(1.-smoothstep(.32,.73,age));
 // (where the crack has not opened or has closed, or past the ribbon's ends, it draws nothing)
 if(k<=0.||z<=.04||z>=.96){finalColor=vec4(0.);return;}
 float flash=line(age-.035,.063);
 float width,split;
 if(uDetail<.5){
  width=.17+.11*(.5+.5*sin(p.y*.31))+.1*flash;
  split=.145*sin(p.y*.13+1.7)+.1*sin(p.y*.37);
 }else{
  width=.17+.11*noise(vec2(p.y*.24,88.))+.1*flash;
  split=.29*(noise(vec2(28.,p.y*.099))-.5)+.20*(noise(vec2(1.,p.y*.3))-.5);
 }
 float d=abs(u+split);
 float edge=d-width*k;
 float stone=uDetail<.5?hash(floor(p*.13)+vec2(12.,1.)):noise(floor(p*.13)+vec2(12.,1.));
 float fork=abs(fract(.088*p.y+.57*abs(u)+.146*stone)-.5);
 float crack=(1.-smoothstep(.08,.76,d))*line(fork,.052);
 vec3 basalt=mix(vec3(.084,.016,.15),vec3(.44,.14,.125),stone);
 vec3 core=mix(vec3(1.,.096,.006),vec3(1.,.73,.08),line(d,.158));
 core+=vec3(1.,.91,.55)*line(d,.069);
 vec3 col=mix(core,basalt,smoothstep(-.035,.025,edge));
 col+=vec3(1.,.46,.045)*(crack+1.05*line(edge,.045)+.45*line(edge,.24));
 col+=vec3(1.,.65,.21)*flash*line(d,.59);
 float alpha=(1.-smoothstep(.06,.40+stone*.19,edge))*k*vTint.a;
 alpha*=smoothstep(.04,.19,z)*(1.-smoothstep(.83,.96,z));
 finalColor=vec4(col*alpha,alpha*(1.-.4*flash));
}`;
  materials.kraken=`
void main(){
 float x=vUV.x, row=vUV.y;
 float bend=vKind.x;
 float w=abs(x);
 float turn=.22*sin(bend*7.1+vKind.y-3.2*t);
 float n=sqrt(max(0.,1.-x*x));
 float under=smoothstep(.12,.44,x+turn);
 vec3 base=mix(vec3(.148,.009,.319),vec3(.876,.146,.882),.12+.88*line(x+.28-turn,.48));
 base=mix(base,vec3(.99,.323,.612)*(.53+.44*n),under);
 float liquid=.67+.33*sin(2.35*row+x*1.3-t*3.7);
 base+=vec3(.55,.57,1.)*liquid*line(x+.45-turn,.11);
 base+=vec3(.08,.49,.97)*line(x+.83,.123);
 base*=.58+.42*n;
 float sweep=.58*line(bend-1.+.93*(t-.63),.11);
 float flash=.5+.5*cos(row*1.52-8.*t);
 vec2 uv=vec2((x-.545+turn*.73)*3.27,(fract(row+.18)-.5)*2.64);
 float r=length(uv);
 vec3 skin=mix(base,vec3(.225,.025,.281),1.-smoothstep(1.,1.31,r));
 vec3 cup=mix(vec3(.98,.395,.594),vec3(1.,.957,.814),sat(.56-uv.y*.59+.2*flash));
 cup=mix(vec3(.376,.036,.30),cup,smoothstep(.32,.62,r));
 cup+=vec3(.19,.83,1.)*sweep;
 skin=mix(skin,cup,1.-smoothstep(.83,1.06,r));
 skin+=vec3(.13,.81,.96)*line(x+.91,.065);
 skin+=vec3(.75,.75,.95)*line(x+.43-turn,.052)*liquid;
 skin+=vec3(.54,.79,1.)*sweep*(.32+.55*n);
 float alpha=vTint.a*(1.-smoothstep(.91,1.,w));
 finalColor=vec4(skin*alpha,alpha);
}`;
  materials.undertow=`
void main(){
 vec2 p=vPos-uData.yz;
 float activePool=uData.w;
 float h=sat(-p.y*.005);
 float mist=uDetail>1.5?noise(p*.039-vec2(t,-t*1.8)):.45;
 float shafts=uDetail>.5?noise(vec2(p.x*.077+p.y*.015+.17*mist,t*.63)):.5+.42*sin(p.x*.077+p.y*.015+t*1.9);
 vec3 deep=mix(vec3(.018,.016,.23),vec3(.018,.47,.69),shafts*shafts+.24*mist);
 deep*=.66+.44*h;
 vec2 q=p*vec2(1.,2.57);
 float r=length(q);
 float mask=(1.-smoothstep(.75,1.,abs(vUV.x)))*(1.-smoothstep(.33,.995,abs(vUV.y)));
 float dist=r/(.52+.48*activePool);
 if(dist>=56.){
  float opacity=.95*mask*activePool;
  finalColor=vec4(deep*opacity,opacity);
  return;
 }
 float ang=atan(q.y,q.x+.0001);
 float spin=ang+r*.104+t*3.5+.24*mist;
 float wave=dist+1.65*sin(3.*spin)+1.6*sin(7.*spin);
 float swirl=.5+.5*cos(spin*4.+2.85*sin(spin*5.));
 vec3 sea=mix(vec3(.031,.012,.178),vec3(.04,.75,.99),smoothstep(7.,43.,wave)*(.5+.45*swirl));
 sea+=vec3(.35,.96,1.)*(line(wave-43.,3.)+line(wave-35.,1.5)*swirl);
 sea+=vec3(.067,.48,1.)*line(wave-43.,10.);
 sea+=vec3(.57,.14,.92)*line(wave-24.,6.)*swirl;
 vec3 col=mix(deep,sea,1.-smoothstep(44.,56.,dist));
 float a=activePool*max(.95*mask,1.-smoothstep(45.,55.,dist));
 finalColor=vec4(col*a,a);
}`;
  materials.club=`
vec3 discoball(vec2 q,float flash){
 float r=length(q);
 float z=sqrt(max(0.,1.-r*r));
 vec3 b=normalize(vec3(q,z));
 b.xy=R(-.26)*b.xy;
 vec2 s=vec2(atan(b.x,b.z)/TAU+.5+t*.158,asin(clamp(b.y,-1.,1.))/PI+.5);
 vec2 tiles=s*vec2(27.,14.);
 vec2 k=fract(tiles)-.5;
 vec2 m=floor(tiles);
 float h=hash(m);
 float face=sat(1.1-3.2*max(0.,max(abs(k.x),abs(k.y))-.35));
 vec3 c=mix(vec3(.16,.01,.37),rainbow(.67+.31*cos(h*16.+t*.83))*1.15,h*.74+.32);
 c+=vec3(.68,.64,.96)*line(b.y+.28,.37)*(.5+.5*cos(17.*h+t));
 c+=vec3(.92,1.,1.)*pow(sat(1.-abs(.63-h+.23*sin(t*4.1))),31.);
 c*=face*(.71+.29*b.z);
 c+=vec3(.67,.87,1.)*line(r-.94,.06);
 c+=flash*vec3(.37,.48,.88)*g(r-.87,.16);
 return c;
}
void main(){
 float on=abs(uData.y),foe=step(uData.y,0.),b=uData.z,beat=uData.w;
 bool busy=b<0.;
 vec2 p=vUV*vec2(54.,142.);
 float u=abs(p.x);
 float h=clamp((p.y+115.)/240.,0.,1.);
 vec3 col=vec3(.033,.011,.13);
 vec2 r=p-vec2(busy?-40.:0.,busy?-113.:-122.);b=abs(b);
 float len=length(r);
 float a=atan(r.x,r.y+.001);
 float fog=uDetail<.5 ? .6 : uDetail<1.5 ? .43+.36*noise(r*.039+t*.39) : .43+.36*fb(r*.039+t*.39);
 if(r.y>=0.)for(int i=0;i<5;i++){
  if(uDetail<1.5&&(i==1||i==3)||uDetail<.5&&i==2)continue;
  float j=float(i);
  float k=.39*sin(3.1*t+j*1.8)+.167*(j-2.)+.04*sin(t*11.);
  float ray=r.x-k*r.y;
  float wide=1.9+r.y*.047;
  // three widths off its ray a pixel gets under 1/5000 of its light: its colour is not worked out
  if(abs(ray)>3.*wide)continue;
  float intensity=.77+.58*beat;
  col+=rainbow(.16*j+t*.22)*intensity*(g(ray,.43)+.89*line(ray,wide)*fog);
 }
 // A stack of nested mirrors recedes towards the vanishing point.
 if(uDetail>.5){
 vec2 q=p-vec2(4.*sin(t*3.7),26.);
 q.x+=q.y*.064*sin(t*3.);
 vec2 frame=abs(q*vec2(1.,.437));
 float l=max(frame.x,frame.y);
 float zoom=log2(1.+l*.144)*4.-t*2.3;
 float border=abs(fract(zoom+.5)-.5);
 vec3 neon=mix(vec3(.026,.56,1.),vec3(.91,.05,.84),.5+.5*cos(floor(zoom+.5)*1.87+t*3.));
 col+=neon*(.61*line(border,.058)+.32*line(border,.16))*smoothstep(9.,40.,l)*fog;
 vec2 dots=vec2(q.x,q.y)*.125;
 dots.x+=t*.49;
 float fleck=hash(floor(dots));
 col+=neon*step(.85,fleck)*line(length(fract(dots)-.5),.097)*(.5+.4*sin(t*9.+fleck*54.));
 }
 // Perspective floor drops away until it reaches the footlights.
 if(p.y>27.){
  float z=1./max(.06,(p.y-20.)*.011);
  vec2 tile=vec2(p.x*.041*z,z*6.+t*3.);
  vec2 d=fract(tile)-.5;
  float id=hash(floor(tile));
  float dist=max(abs(d.x),abs(d.y));
  vec3 floorGlow=rainbow(id*.23+.49+sin(t*2.3+floor(tile.y)*.63)*.23);
  vec3 uCol=floorGlow*(.23+.45*beat+id*.34)*(1.-smoothstep(.408,.49,dist));
  uCol+=(floorGlow+.12)*g(dist-.44,.044);
  col=mix(col,uCol+vec3(.035,.018,.1),smoothstep(33.,110.,p.y));
 }
 vec3 tint=mix(vec3(1.,.021,.44),vec3(.09,.8,1.),.5+.5*sin(2.*t+p.y*.03));
 float bar=floor((p.y+110.)/8.);
 float edge=54.-u;
 col+=tint*g(edge-3.,2.)*(.55+.4*cos(bar+t*5.));
 col+=tint*(1.-smoothstep(4.,5.,abs(p.y+110.-bar*8.5)))*step(edge,3.+hash(vec2(bar,floor(t*5.)))*6.)*.69;
 col+=vec3(.11,.28,.88)*g(len-19.*b,7.);
 float sheen=.5+.5*sin(12.*a+t*5.+3.*sin(a*8.-t*6.));
 col+=rainbow(a*.4+t*.3)*pow(sheen,5.)*line(len-22.,22.)*(.33+.45*beat);
 vec2 ball=r/max(1.,((busy?10.:13.)+.92*beat)*b);
 if(b>.01&&length(ball)<1.)col=discoball(ball,beat);
 float k=on*smoothstep(0.,14.,142.-abs(p.y))*smoothstep(0.,2.4,54.-u);
 // The rival's floor keeps its light and its pattern in the rival's red.
 col=mix(col,max(col.r,max(col.g,col.b))*vec3(1.,.2,.34),.8*foe);
 finalColor=vec4(col*k,k*.935);
}`;
  materials.nightSky=`
void main(){
 vec2 p=vUV*vec2(1.,2.59);
 float v=1.-smoothstep(.79,1.,abs(vUV.x));
 float y=1.-smoothstep(.78,1.,abs(vUV.y));
 float nebula=noise(vPos*.043+vec2(t,.2*t));
 vec3 dusk=mix(vec3(.022,.017,.111),vec3(.23,.036,.32),nebula);
 dusk+=vec3(.035,.22,.52)*line(p.x+.37*sin(p.y*3.+t),.54)*nebula;
 vec2 q=vPos*.12,uv=fract(q)-.5;
 float h=hash(floor(q));
 float sparkle=smoothstep(.66,1.,h)*(.6+.4*sin(124.*h+8.*t));
 dusk+=vec3(.94,.93,1.)*line(length(uv),.105)*sparkle;
 float opacity=uData.y*v*y;
 finalColor=vec4(dusk*opacity,.967*opacity);
}`;

  function group(name,names){
    let body='',pick='';
    for(const [i,key] of names.entries()){
      families[key]=name;modes[key]=i;
      body+=materials[key].replace('void main()', 'void '+key+'Fx()')+'\n';
      pick+=(i?'else ':'')+(i<names.length-1?'if(uMode<'+(i+.5)+') ':'')+key+'Fx();\n';
    }
    make(name,vertex,common+body+'void main(){\n'+pick+'}',{parameters:params});
  }
  function make(name,vert,frag,resources){
    const glProgram=new P.GlProgram({name:'hr-ability-'+name,vertex:vert,fragment:frag,
      preferredVertexPrecision:'highp',preferredFragmentPrecision:'highp'});
    programs[name]=glProgram;
    shaders[name]=new P.Shader({glProgram,resources});
  }
  


  group('plain',['plain']);
  group('plumage',['plume','emberWing','footlights']);
  group('water',['kraken','undertow','wake','bubble']);
  group('floor',['rupture','fault','nightSky','club']);
  const portraitU=new P.UniformGroup({uPortrait:{value:new Float32Array(4),type:'vec4<f32>'}});
  make('portrait',VERTEX,FRAGMENT_HEAD+'uniform vec4 uPortrait;\n'+FRAGMENT_AREA+`
void main(){
  vec2 scale=max(vec2(1.),vEdge.zw*uPortrait.z);
  vec2 local=vEdge.xy/scale*uPortrait.z;
  vec2 grid=local*clamp(scale*.43,vec2(8.),vec2(35.));
  vec2 cell=floor(grid),uv=fract(grid)-.5;
  float h=fract(sin(dot(cell,vec2(12.73,45.27)))*1483.5);
  float light=pow(.5+.5*cos(uPortrait.w*15.+61.*h),8.);
  float core=1.-smoothstep(.15,.42+.075*light,length(uv));
  vec2 d=(vClamp.zw-vClamp.xy)*uv/clamp(scale*.43,vec2(8.),vec2(35.));
  vec4 c=texture(uTexture,clamp(vUV-d,vClamp.xy,vClamp.zw));
  float ray=exp(-abs(uv.x)*18.)+exp(-abs(uv.y)*18.);
  float sheen=exp(-abs(local.y-.43*local.x+.43-mod(uPortrait.w*1.74,1.95))*15.);
  vec3 spark=mix(vec3(.88,.63,.13),vec3(.13,.87,1.),step(0.5,fract(uPortrait.w*.7)));
  vec3 col=c.rgb*(.16+1.31*core)+c.a*(spark*.16*core+vec3(1.,.85,.58)*(.63*light*ray+sheen*core*.66));
  finalColor=vec4(col,c.a)*(edges()*clips()*vColor.a);
}`,{localUniforms:stage.local,uTexture:stage.white,portrait:portraitU});

  
  const limit=24576,queue=[],white=0xffffff;
  const stats={frames:0,draws:0,uploads:0,peak:0,peakDraws:0,portraits:0,skipped:0,foe:0};
  const drawCall={geometry:null,shader:null,state:stage.state,size:0,start:0,skipSync:false};
  let mem=null,buf=null,geom=null,bb=null,n=0,count=0,ac=1,now=0,plane=0,detail=2,scale=1,active=false;
  function grow(){
    const vertices=mem?min(limit,mem.length/8*2):3072;
    const next=new Float32Array(vertices*8);
    if(mem)next.set(mem);
    mem=next;
    if(!buf){
      buf=new P.Buffer({data:mem,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
      const attr=offset=>({buffer:buf,format:'float32x2',stride:32,offset});
      geom=new P.Geometry({attributes:{aPos:attr(0),aUV:attr(8),aColor:attr(16),aKind:attr(24)},topology:'triangle-list'});
      drawCall.geometry=geom;
    }else buf.data=mem;
    stage.textures?.account('ability',mem.byteLength);
  }
  function begin(key='plain',data=null){
    if(bb&&bb.key===key&&!data)return;
    bb=queue[count]||(queue[count]={data:new Float32Array(4)});
    count++;bb.unit=scale;bb.key=key;bb.start=n;bb.size=0;bb.plane=plane;
    if(data)bb.data.set(data);
    else{bb.data.fill(0);bb.data[0]=now;}
  }
  function v(x,y,u,w,col,a,type,add){
    if(n>=limit){overflow=true;return;}
    if(!mem||n*8>=mem.length)grow();
    let i=n++*8;bb.size++;
    mem[i++]=x*scale;mem[i++]=y*scale;mem[i++]=u;mem[i++]=w;
    mem[i++]=col;mem[i++]=a*ac;mem[i++]=type;mem[i]=add;
  }
  function rect(x,y,w,h,col=white,a=1,type=0,add=0,ang=0,u0=-1,v0=-1,u1=1,v1=1){
   if(w<=0||h<=0||a<=.0005)return;
   const ux=cos(ang)*w*.5,uy=sin(ang)*w*.5,vx=-sin(ang)*h*.5,vy=cos(ang)*h*.5;
   v(x-ux-vx,y-uy-vy,u0,v0,col,a,type,add);v(x+ux-vx,y+uy-vy,u1,v0,col,a,type,add);v(x+ux+vx,y+uy+vy,u1,v1,col,a,type,add);
   v(x-ux-vx,y-uy-vy,u0,v0,col,a,type,add);v(x+ux+vx,y+uy+vy,u1,v1,col,a,type,add);v(x-ux+vx,y-uy+vy,u0,v1,col,a,type,add);
  }
  function quad(x,y,w,h,col,a=1,add=0,r=0){begin();rect(x,y,w,h,col,a,0,add,r);}
  function glow(x,y,rx,ry,col,a=1,r=0){if(a<.002)return;begin();rect(x,y,rx*2,ry*2,col,a,1,1,r);}
  function dot(x,y,r,col,a=1,add=1,ry=r,ang=0){if(a<.002)return;begin();rect(x,y,r*2,ry*2,col,a,2,add,ang);}
  function star(x,y,r,col=white,a=1,ang=0){if(a<.002)return;begin();rect(x,y,r*2,r*2,col,a,3,1,ang);}
  function shine(x,y,r,col,a=1,spin=0){glow(x,y,r*1.6,r*1.6,col,.39*a);star(x,y,r,white,a,spin);star(x,y,.52*r,col,.95*a,spin+.78);}
  function flare(x,y,r,col,a=1){glow(x,y,r,r*.13,col,a);glow(x,y,r*1.3,1.1,white,.72*a);shine(x,y,r*.29,col,a);}
  function tri(p,q,r,c1,a1=1,c2=c1,a2=a1,c3=c2,a3=a2,add=0){
   begin();v(p[0],p[1],0,0,c1,a1,0,add);v(q[0],q[1],0,0,c2,a2,0,add);v(r[0],r[1],0,0,c3,a3,0,add);
  }
  function stroke(p,q,width,col,a=1,add=1){
   const dx=q[0]-p[0],dy=q[1]-p[1];if(a<.001)return;quad(p[0]+dx*.5,p[1]+dy*.5,hypot(dx,dy)+.19,width,col,a,add,atan2(dy,dx));
  }
  function filament(p,q,w,col,a=1){stroke(p,q,5*w,col,.13*a);stroke(p,q,w*1.8,col,.39*a);stroke(p,q,w,col,a);}
  function orbit(x,y,w,h,col,a,t,width=.58,ang=0,span=T,n=56){
   n=detail===2?n:ceil(n*.65);
   let last=null;
   for(let i=0;i<=n;i++){
    const k=i/n,l=t+span*k,u=w*cos(l),v=h*sin(l),q=[x+cos(ang)*u-sin(ang)*v,y+sin(ang)*u+cos(ang)*v];
    if(last)filament(last,q,width,col,a*(span===T?.72+.28*cos(l*3):k*k));
    last=q;
   }return last;
  }
  function field(name,box,data){
   const [l,b,r,k]=box;begin(name,data);rect(.5*(l+r),.5*(b+k),r-l,k-b);
  }
  function opacity(value,fn){if(value<=0)return;const keep=ac;ac*=clamp(value);fn();ac=keep;}
  function fade(t,a,b,c,d){return sm(t,a,b)*sm(t,d,c);}
  function sparkFan(x,y,r,age,life,color,count=14,fall=0){
   if(age<0||age>life)return;
   count=detail===2?count:ceil(count*(detail===1?.58:.32));
   for(let i=0;i<count;i++){
    const baseIndex=(40+i)*5,a=dust[baseIndex],b=dust[baseIndex+1],c=dust[baseIndex+2],d=dust[baseIndex+3],e=dust[baseIndex+4],k=clamp(age/life*(1+.35*c)),ang=(i+a)*T/count;
    const L=r*(.47+.56*b)*go(k),xx=x+cos(ang)*L,yy=y+sin(ang)*L*.83+fall*k*k;
    const op=(1-k*k)*(.54+.46*cos(13*k+e*5));
    if(i%3===0)shine(xx,yy,4+d*5,color,op,ang);
    else{
     glow(xx,yy,6,5,color,.75*op);
     dot(xx,yy,.7+d,color,op,1,.5+2.2*(1-k),ang-PI*.5);
    }
   }
  }
  function cup(x,y,r,c,k){
   if(k<.01)return;
   glow(x,y,r*1.47,15,c,.68*k);
   begin();rect(x,y,r*2.25,13,c,.95*k,4,1);
   begin();rect(x,y,r*1.93,9,white,.65*k,4,1);
  }
  function streak(x,y,u,v,k,arch,c,a=1,w=1,side=0){
   const q=p=>[mix(x,u,p)+side*sin(PI*p),mix(y,v,p)-sin(PI*p)*arch];
   if(a>0){
    let l=q(max(0,k-.36));
    for(let i=1;i<=9;i++){
     const d=i/9,next=q(max(0,k-.36*(1-d)));
     if(next[0]!==l[0]||next[1]!==l[1])filament(l,next,w*(.33+.67*d),c,a*d*d);
     l=next;
    }
   }
   return q(k);
  }
  
  
  
  
  const edge=new Float64Array(6);
  function stripEdge(x,y,nx,ny,row,alpha,kind,seed,join){
    if(join){
      v(edge[0],edge[1],-1,edge[4],white,alpha,edge[5],seed);
      v(edge[2],edge[3],1,edge[4],white,alpha,edge[5],seed);
      v(x-nx,y-ny,-1,row,white,alpha,kind,seed);
      v(x-nx,y-ny,-1,row,white,alpha,kind,seed);
      v(edge[2],edge[3],1,edge[4],white,alpha,edge[5],seed);
      v(x+nx,y+ny,1,row,white,alpha,kind,seed);
    }
    edge[0]=x-nx;edge[1]=y-ny;edge[2]=x+nx;edge[3]=y+ny;edge[4]=row;edge[5]=kind;
  }
  function ribbon(key,at,width,alpha,parts=26,from=0,to=1,kind=0,seed=0){
   if(alpha<.003||to-from<.002)return;
   begin(key);
   let prev=at(from),p=prev;
   for(let i=0;i<=parts;i++){
    const u=i/parts,next=at(mix(from,to,min(1,u+1/parts)));
    const dx=next[0]-prev[0],dy=next[1]-prev[1],f=width/(hypot(dx,dy)||1);
    stripEdge(p[0],p[1],-dy*f,dx*f,u,alpha,kind,seed,i>0);
    prev=p;p=next;
   }
  }
  const honey=0xffdc66,mint=0x52ffdc,arctic=0x91eaff;
  


  const foeRed=0xff4d6d,foeDeep=0xd81e43,foePale=0xffb3c1;
  let foe=false;
  const tone=(yours,rivals)=>foe?rivals:yours;
  function envelope(x,y,r,angle,a){
   opacity(a,()=>{
    const uv=(u,v)=>[x+(u*cos(angle)-v*sin(angle))*r,y+(v*cos(angle)+u*sin(angle))*r];
    const l=uv(-1,-.63),q=uv(1,-.63),b=uv(-1,.63),d=uv(1,.63);
    quad(x,y,2.26*r,1.56*r,0x461037,1,0,angle);
    quad(x,y,2*r,1.26*r,0xffca6a,1,0,angle);
    tri(b,d,uv(0,-.12),0xffeaab);
    tri(l,q,uv(0,.32),0xbd553a);
    tri(l,q,uv(0,.17),white,1,0xffefc5,1,0xfff7da);
    const seal=uv(0,.12);
    dot(...seal,.289*r,0x941c49,1,0);dot(...seal,.224*r,0xf11a3c,1,0);star(...seal,r*.21,white);
   });
  }

  
  const gold=0xffbb39,cyan=0x36efff;
  const amber=0xff853d;
  function paperQuill(base,end,w,side,k,seed){
   const [x,y]=base,[u,v]=end;
   const s=hypot(u-x,v-y)||1,px=(y-v)/s*w*side,py=(u-x)/s*w*side;
   const point=(a,b)=>[mix(x,u,a)+b*px,mix(y,v,a)+b*py];
   const root=point(.03,0),top=point(.6,-.83),spine=point(.75,-.18),bottom=point(.66,.82);
   const dark=seed%2?0xff7f49:0x75cfff,linen=seed%2?0xffe09e:0xc3f6ff;
   tri(root,top,spine,dark,k,white,k,linen,k);
   tri(top,end,spine,white,k,white,k,linen,k);
   tri(root,spine,bottom,0x6b49a1,k,linen,k,dark,k);
   tri(spine,end,bottom,linen,k,white,k,dark,k);
   stroke(root,end,.58,white,.93*k);
   stroke(top,end,.68,honey,.88*k);
   if(seed%2===1)for(let i=0;i<3;i++)stroke(point(.65+i*.08,-.52+i*.09),point(.70+.08*i,-.48+.12*i),1.37,i===1?0x3181fd:0xf35037,k,0);
  }

  
  

  function footlights(x,y,s,t,k,fire=false){
   if(k<.004)return;
   if(detail===0){glow(x,y,50*s,76*s,fire?0xff5114:tone(0x0595ee,foeDeep),.45*k);return;}
   field('footlights',[x-56*s,y-87*s,x+56*s,y+87*s],[t,k,fire?1:foe?2:0,.24+.45*go(t,.06,.54)+.13*sm(t,.72,1.6)]);
  }

  
  
  

  function prince(M,t,front){
   const w=M.by.source,x=w.cx,y=w.foot-9,s=w.u;
   const open=go(t,.01,.48),close=sm(t,1.56,1.01),k=open*close;
   if(k<.003)return;
   if(!front){
    footlights(x,y-51*s,s,t,k);
    begin('plume',[t,0,0,0]);
    for(let j=0;j<2;j++){
     const count=detail===0?(j?5:11):j?9:15;
     for(let h=0;h<count;h++){
      const i=h%2===0?h/2:count-1-(h-1)/2,u=i/(count-1),p=2*u-1;
      const delay=.134*abs(p)+.094*j;
      const a=go(t,delay,.47+delay)*sm(t,1.51-.14*abs(p),1.02);
      const q=p*(1.42*a+.091*pulse(t,.45,.14));
      const flutter=1+.029*sin(t*9+4*abs(p))+.032*pulse(t,.545,.13);
      const dx=sin(q)*(j?39:52)*s,dy=-cos(q)*(j?72:102)*s*flutter;
      const len=hypot(dx,dy)*(.36+.64*a);
      const ang=atan2(dx,-dy);
      const thick=(j?18.5:20.5)*s*(.68+.32*a);
      rect(x+sin(ang)*len*.5,y-cos(ang)*len*.5,thick,len,white,.998*a,0,u,ang);
     }
    }
    cup(x,y+9,36*s,tone(mint,foeRed),k);
    return;
   }
   const lit=tone(honey,foeRed);
   for(let i=0;i<10;i++){
    const u=i/9,theta=(u-.5)*2.74,age=t-.48-.29*u;
    const [px,py]=[x+51*sin(theta)*s,y-96*cos(theta)*s];
    if(age<-.12)continue;
    const q=sm(age,.05,.58),alpha=fade(age,-.11,.04,.50,.64);
    const destY=M.meter;
    const [a,b]=streak(px,py,x+5,destY,q,11+6*(i%3),lit,alpha,.78,19*sin(theta));
    shine(a,b,(5+4*pulse(age,.03,.07))*s,lit,alpha,t+theta);
   }
   for(let i=0;i<15;i++){
    const u=i/14,phase=(u-.5)*2.8;
    const op=.86*pulse(t,.33+.55*u,.068)*k;
    if(op>.025)shine(x+51*s*sin(phase),y-100*s*cos(phase),9*s,tone(0xcffff5,foePale),op,t*2);
   }
   flare(x+5,M.meter,26,lit,.65*pulse(t,1.18,.15));
   sparkFan(x,y-51,69*s,t-.22,1.13,tone(arctic,foePale),19,14);
   flare(x,w.foot,41*s,tone(mint,foeRed),.83*k);

  }
  
  

  function phoenix(M,t,front){
   const s=M.by.source,x=s.cx,y=s.foot,u=s.u,open=go(t,.12,.57),d=sm(t,1.65,1.04),k=open*d;
   if(!front){
    const nest=fade(t,-.25,.06,1.,1.38);
    footlights(x,y-59*u,u,t,nest,true);
    glow(x,y-28,64,81,0xff4700,nest*.67);
    cup(x,y,43,amber,nest);
    for(let j=0;j<5;j++){
     const v=fract(t*1.94+j*.2);
     glow(x+18*sin(j*13+t*4),y-4-v*22,14,34,0xff8211,nest*(1-v),.48*sin(j+t*6));
    }
    if(k<.003)return;
    begin('emberWing',[t,0,0,0]);
    for(const side of [-1,1]){
     
     
     const shape=[[39,-117],[50,-105],[53,-90],[55,-75],[54,-58],[54,-42],[49,-31],[46,-21],[40,-11],[33,-4],[26,-2]];
     for(let i=0;i<shape.length;i++){
      const f=i/10,q=.32+f*1.16,time=go(t,.048+f*.12,.54+f*.08)*d;
      const [end,top]=shape[i];
      const lift=9*cos(t*9.-f*2.6)*pulse(t,.8,.54),fan=1+.084*cos(8.4*t-f*1.62);
      const ex=(end*.936*fan+1.2*sin(10*t+f*3))*u*time,ey=(top+lift+6*sin(t*7+f*4))*(.80+.2*time)*u;
      const leap=pulse(t,.615,.124),bx=7,by=-17-12*(1-f)-44*leap;
      const mx1=19+8*f,my1=-34+18*f-32*leap;
      const mx2=mix(14,38,sqrt(f))+(i===0?12:1),my2=mix(-51,1,f)-14*leap;
      let l,r;
      const segments=detail===2?10:6;
      for(let j=0;j<=segments;j++){
       const v0=j/segments,z=1-v0;
       const curve=(a,b,c,e)=>z*z*z*a+3*v0*z*z*b+3*v0*v0*z*c+v0**3*e;
       const px=curve(bx,mx1,mx2+9,ex)+4*sin(v0*6.28+f)*sin(v0*PI);
       const py=curve(by,my1-7,my2-14,ey);
       const wd=(14.5-6*f)*(.78+.29*sin(v0*PI));
       const dx=cos(q)*wd,dy=sin(q)*wd;
       const L=[x+side*(px-dx),y+py-dy,-1,1-2*v0],R=[x+side*(px+dx),y+py+dy,1,1-2*v0];
       if(l)for(const node of [l,r,L,L,r,R])v(...node,white,k,0,side*(1+f));
       l=L;r=R;
      }
     }
    }
    for(const dir of [-1,1]){
     const h=exp(-((t-.64)**2)/.33);
     const p=orbit(x,y-39,48,64,gold,h,.5+dir*PI*.5+t*5,.61,.13,2.09,23);
     shine(...p,7,honey,h);
    }
   }else{
    const rise=fade(t,-.25,.05,1,1.54);
    for(let i=0;i<26;i++){
     const baseIndex=i*5,r=dust[baseIndex],j=dust[baseIndex+1],h=dust[baseIndex+2],g=dust[baseIndex+3],v=fract(1.1*t+j),p=x+(r-.5)*(72+33*v)+6*cos(5*v+13*r),b=y-v*(68+76*h);
     const alpha=rise*sin(v*PI)*(.5+.5*cos(9*v+22*g));
     glow(p,b,5,8,0xff5500,alpha);
     dot(p,b,.8+g,honey,alpha,1,1+1.7*g,.42*cos(t+13*j));
    }
    flare(x,y-21,44,honey,pulse(t,.421,.087));
    sparkFan(x,y-18,72,t-.395,.86,amber,18,28);
    for(let i=0;i<17;i++){
     const baseIndex=(70+i)*5,v=dust[baseIndex],q=dust[baseIndex+1],j=dust[baseIndex+2],dir=i%2===0?1:-1;
     const age=seg(t,.78+.32*q,1.44+.49*j);
     if(!age||age===1)continue;
     const p=x+dir*(22+24*v+7*sin(5*age+v*12)),b=y-17-62*q-63*age;
     const g=sin(PI*age);
     glow(p,b,6,12,0xff4308,.73*g);
     dot(p,b,1.13+v,0xffc840,.87*g,1,4+3*q,.63*cos(i+age*7));
    }
    for(let i=0;i<2;i++){const pt=orbit(x,y-6-i*8,40,7,gold,k,i*3.14+9*t,.93,.09,3.6,20);shine(...pt,8,honey,k);}

   }
  }

  
  

  function foam(x,y,r,a,scale=1,angle=0){
   if(a<.01||r<.16)return;
   begin('bubble');
   rect(x,y,r*2.22*scale,r*2.22/scale,white,a,r<10?1:0,0,angle);
  }
  function slip(M,t,front){
   const s=M.by.source,hop=M.progress;
   const x=s.cx,y=s.cy,ox=M.startX,oy=M.startY,land=M.toX;
   const fit=M.fit;
   const life=fade(t,-.18,.045,.62,.81);
   if(!front){
    cup(ox,oy,37,arctic,fade(t,-.22,0,.2,.5));
    cup(land,M.toY,41,cyan,fade(t,.37,.73,1.06,1.5));
    if(life>0){
     glow(x,y,62,60,0x129cfc,.58*life);
     ribbon('wake',u=>{const [px,py]=M.flight(u);return [px,py+5];},23,life,24,max(0,hop-.93),hop);
     for(let i=0;i<15;i++){
      const baseIndex=(40+i)*5,u=dust[baseIndex],v=dust[baseIndex+1],q=dust[baseIndex+2],z=i/16;
      const age=seg(t,.07+.53*z,.48+.5*z);
      if(age<=0||age>=1)continue;
      const [px,py]=M.flight(sm(.07+.53*z,.07,.70));
      foam(px+(u-.5)*15,py+(v-.5)*44-26*age,(2+6*q)*sin(PI*age),.83);
     }
    }
    return;
   }
   const burst=.68,inflate=sm(t,-.19,.048)+.12*pulse(t,.075,.051);
   const squash=1+.095*sin(PI*hop)+.17*pulse(t,.65,.047)-.09*pulse(t,.70,.041);
   const radius=(42+16*go(t,burst,burst+.15))*inflate*fit;
   foam(x,y,radius,life*sm(t,burst+.11,burst),squash,.28*cos(hop*PI));
   for(let j=0;j<26;j++){
    const baseIndex=j*5,u=dust[baseIndex],h=dust[baseIndex+1],c=dust[baseIndex+2],q=seg(t,burst+.065*u,burst+.39+.55*h);
    if(q<=0||q>=1)continue;
    const phi=j*2.4,r=28+go(q)*(15+17*u);
    const px=x+sin(phi)*r,py=y+cos(phi)*r-49*q+34*q*q;
    foam(px,py,(1.9+6*c)*(1-.42*q),1-q*q);
   }
   if(life>0)shine(x-21*fit,y-29*fit,11*fit,white,life);
   const pop=pulse(t,.779,.077);
   if(pop>.01)orbit(x,y,45+12*seg(t,.67,.94),43+12*seg(t,.67,.94),arctic,pop,.3,1.05,-.23,5.82,38);
   sparkFan(x,y,57,t-burst,.67,cyan,20,23);
  }

  
  

  function pushAct(M,t,front){
   const {by:z}=M,s=z.source,a=z.target,ox=M.startX,oy=M.startY-M.rise;
   const p=M.progress,dir=M.dir;
   const crack=fade(t,-.07,.13,.58,1.02),impact=pulse(t,.36,.062);
   const path=u=>{
    const y=mix(s.cy,oy,u);
    const bend=1-sm(abs(y-M.mid),20,104);
    return [s.cx+dir*(43*bend+10*sin(3*PI*u)*(1-bend)),y];
   };
   if(!front){
    if(crack>.002){
     field('rupture',[s.cx-52,s.foot-100*s.u,s.cx+52,s.foot+16],[t,crack,pulse(t,.18,.17),0]);
     field('rupture',[ox-53,oy-55,ox+53,oy+55],[t,crack*sm(t,.23,.37),impact,0]);
     const q=seg(t,-.035,.325);
     if(q>0&&q<1)shine(...path(q),19,honey,1);
     for(let j=0;j<(detail===2?39:18);j++){
      const baseIndex=(192+j)*5,u=dust[baseIndex],b=dust[baseIndex+1],h=dust[baseIndex+2],e=dust[baseIndex+3],age=seg(t,.36*u,.36*u+.59+h*.23),life=sin(age*PI);
      if(age<=0||age>=1)continue;
      const [x,y]=path(u),dx=(j%2?1:-1)*(6+(7+17*b)*go(age));
      const px=clamp(x+dx,s.cx-53,s.cx+53);
      const py=y-30*life+31*age*age,w=2+6*h;
      const phi=age*6+e*9;
      const edge=(rot,size)=>[px+cos(rot+phi)*size*w,py+sin(rot+phi)*size*w];
      const f=edge(0,.83),g=edge(2.4,.67),l=edge(4,.57);
      tri(f,g,l,0x421327,life,0x72213b,life,0xff6e23,life);
      stroke(f,g,.84,amber,life);
     }
    }
    if(M.blocked){
     for(const sign of [-1,1])for(let j=0;j<3;j++)quad(ox+sign*46,oy+(j-1)*18,3.8,12,honey,crack,1,-sign*.15);
    }else{
     const trail=fade(t,.34,.55,.84,1.02);
     if(trail>.01)ribbon('wake',M.flight,M.cross?15:25,trail,M.cross?44:22,max(0,p-.8),p,1);
     const dx=M.toX,dy=M.toY,land=fade(t,.77,.89,1.,1.34);
     if(land>.01)field('rupture',[dx-52,dy-36,dx+52,dy+20],[t,land,land,.0]);
    }
   }else{
    
    
    if(crack>.002)ribbon('fault',path,19,crack,detail===2?52:32);
    flare(ox,oy+15,47,honey,.74*impact);
    sparkFan(ox,oy,61,t-.31,.67,amber,23,46);
    if(!M.blocked){
     const land=pulse(t,.90,.107);
     if(land>.01)orbit(a.cx,a.foot,20+29*go(t,.83,1.05),9,amber,land,.35,1.11,0,T,23);
     flare(a.cx,a.foot,43,honey,land);
     sparkFan(a.cx,a.foot-4,54,t-.835,.62,honey,19,31);
    }
   }
  }

  
  

  
  const joints=[[0,0],[0,0],[0,0]];
  function jointPath(knots,u,out){
   const m=knots.length-1,h=clamp(u)*m,i=min(m-1,floor(h)),q=h-i;
   const a=knots[max(i-1,0)],b=knots[i],c=knots[i+1],d=knots[min(m,i+2)];
   for(let j=0;j<2;j++)out[j]=b[j]+q*.5*(c[j]-a[j]+q*(2*a[j]-5*b[j]+4*c[j]-d[j]+q*(3*(b[j]-c[j])+d[j]-a[j])));
   return out;
  }
  function tentacle(knots,root,tip,extension,weight,phase,sign,t,steps=54,reach=null){
   if(extension<.014||weight<.005)return;
   if(bb?.key!=='kraken')begin('kraken',[t,0,0,0]);
   
   
   
   const count=reach?ceil(steps*extension):max(6,ceil(steps*extension));
   const end=reach&&!reach.front?min(reach.shoulder,count):count;
   if(reach?.front&&count<=reach.shoulder)return;
   let row=0;
   let p=knots[0],prior=p;
   for(let j=0;j<=end;j++){
    const at=reach?min(j/steps,extension):extension*j/count,u=at/extension;
    const next=jointPath(knots,reach?min((j+1)/steps,extension):at+extension/count,joints[j%3]);
    const dx=next[0]-prior[0],dy=next[1]-prior[1],length=hypot(dx,dy)||1;
    const wave=.99+.03*sin(t*10+phase-12*(reach?at:u));
    const r=reach
     ?mix(root,tip,min(at/reach.wrist,1)**1.3)*mix(1,.045,seg(at,reach.wrist,1)**1.22)*wave
     :mix(root,tip,u**1.3)*(.8+.2*extension)*wave;
    const width=r*(reach?mix(1,sm(extension-at,0,.092),1-sm(extension,.91,1)):mix(1,sm(u,1.005,.78),1-sm(extension,.82,1)));
    const nx=-sign*dy/length*width,ny=sign*dx/length*width;
    if(j)row+=hypot(p[0]-prior[0],p[1]-prior[1])/max(4.8,1.22*r);
    stripEdge(p[0],p[1],nx,ny,row,weight,at,phase,j>0&&(!reach?.front||j>reach.shoulder));
    prior=p;p=next;
   }
   return prior;
  }
  function pullAct(M,t,front){
   const {target:a,source:s}=M.by;
   const full=fade(t,-.31,.09,1.96,2.50);
   if(full<.002)return;
   const dir=M.dir,tx=a.cx,ty=a.foot-20*M.fit,x=s.cx,y=s.foot;
   const cast=sm(t,-.105,.47)*sm(t,2.18,1.61);
   const lock=sm(t,.47,.675)*sm(t,1.61,1.47);
   const whip=sin(t*5.9+.12)*11,rail=x+dir*(53+3*cos(t*5.1));
   const hand=(u,v)=>[tx+dir*u*M.fit,ty+v*M.fit];
   
   
   const turn=sm((tx-rail)*dir,65,-35);
   const path=[[x,y-6],[x-dir*14*s.u,y-65*s.u],[x-dir*(9+whip)*s.u,y-110*s.u],
    [x+dir*(29+whip*.72),M.mid+M.sign*45],[rail,M.mid+M.sign*5],[rail-dir*5,M.mid-M.sign*34],
    [mix(rail,tx-dir*46,.4),mix(M.mid-M.sign*38,ty,.4)+whip*.44],
    hand(-45+10*turn,37+6*turn),hand(-47-3*turn,21+2*turn),hand(-46,9),hand(-41,1),hand(-33,-1),
    hand(-22,1),hand(-8,5),hand(15,7),hand(30,3),
    hand(36,-9),hand(32,-17),hand(25,-14)];
   if(M.sign<0){
    path[1]=[x+dir*24*s.u,y-48*s.u];
    path[2]=[x+dir*46*s.u,y-23*s.u];
    path[3]=[x+dir*(43+whip*.58),mix(y,M.mid,.54)];
    path[7]=hand(-44+8*turn,-46);
    path[8]=hand(-47,-22);
    path[9]=hand(-45,-9);
    path[10]=hand(-40,-3);
   }
   
   
   if(M.cross){
    const dx=(tx-x)*dir,arch=sm(dx,96,185),crest=M.crest;
    const bend=[[x+dir*42,mix(M.mid,crest,.53)],[x+dir*46,mix(M.mid,crest,.82)],
     [x+dir*(54+.10*(dx-150)),crest+9],
     [mix(x,tx,.56),crest],hand(-62,-15*M.sign)];
    for(let j=0;j<5;j++)for(let k=0;k<2;k++)path[j+6][k]=mix(path[j+6][k],bend[j][k],arch);
   }
   const wrist=11/(path.length-1);
   const length=wrist*cast+(1-wrist)*lock;
   const arm=()=>tentacle(path,14*max(.78,s.u),6.9*max(.65,M.fit),length,full,.7,dir,t,(detail===2?10:6)*(path.length-1),{front,wrist,shoulder:detail===2?20:12});
   if(!front){
    const pool=(x,y,k,up,down)=>{if(detail===0){up=min(74,up);down=min(45,down);}if(k>.002)field('undertow',[x-55,y-up,x+55,y+down],[t,x,y,k]);};
    pool(x,y,full,175,83);
    pool(M.startX,M.startY,fade(t,.075,.4,.7,1.19),104,54);
    pool(M.toX,M.toY,fade(t,1.,1.51,1.8,2.25),112,88);
    
    for(const side of [-1,1]){
     const d=side===dir?.09:0,age=t-d,alive=sm(age,-.24,.38)*sm(age,2.34,1.66);
     const beat=sin(5.3*age+side)*7,reach=sin(3*age+side)*4;
     const local=(u,h)=>[x+side*u*s.u,y-h*s.u];
     const path=[local(14,4),local(37,21),local(48,55+beat*.26),local(43+reach,88+beat),
      local(28+reach,112+beat),local(28,126+beat),local(42,128+beat),local(48,119+beat),local(43,112+beat),local(37,114+beat)];
     tentacle(path,10,.6,alive,full,2.3+side,side,t);
    }
    const head=arm();
    if(head&&length<=2/(path.length-1))shine(...head,11,cyan,full);
    
    for(let i=0;i<(detail===2?45:24);i++){
     const baseIndex=(300+i)*5,u=dust[baseIndex],h=dust[baseIndex+1],r=dust[baseIndex+2],b=dust[baseIndex+3],v=fract(t*(.52+.34*r)+u);
     const ox=i<32?x:M.startX,oy=i<32?y:M.startY;
     const px=ox+(h-.5)*97+3*sin(6*v+i),py=oy-v*(i<32?164:100);
     const op=(i<32?full:fade(t,.08,.34,.77,1.15))*sin(PI*v);
     if(b>.55){begin();rect(px,py,3+3*r,3+3*r,arctic,.6*op,4,1);}
     dot(px-r,py-r*.9,.5+r*.48,white,op);
    }
    return;
   }
   const head=arm();
   if(head&&cast<.995)shine(...head,11,cyan,full);
   for(const side of [-1,1]){
    const k=sm(t,-.22,.24)*sm(t,2.18,1.75);
    const dy=4*sin(6.5*t+side);
    tentacle([[x+side*13,y-2],[x+side*35,y-3],[x+side*50,y-13],[x+side*52,y-26+dy],
      [x+side*45,y-32+dy],[x+side*39,y-27+dy],[x+side*43,y-21+dy]],6.4,.5,k,full,side,side,t,26);
   }
   for(let i=0;i<2;i++){
    const pt=orbit(x,y-2,50,12,i?cyan:arctic,full*.91,-5*t+PI*i,.88,.03,2.7,16);
    shine(...pt,8,arctic,full);
   }
   sparkFan(tx,a.foot-3,47,t-1.48,.59,cyan,15,25);
  }

  function portraitMix(age){return fade(age,-.065,.12,.68,1.06);}
  function fireworks(M,t,front){
   const {source}=M.by,x0=source.cx,y0=source.cy;
   const dusk=fade(t,-.19,.35,1.36,1.94);
   if(!front&&detail>0&&dusk>.001)field('nightSky',[M.center-55,M.top,M.center+55,M.bottom],[t,dusk,0,0]);
   if(!front&&t<.54){
    const z=pulse(t,.135,.15);
    glow(x0,y0,47,63,0xff601b,z);
    flare(x0,y0-14,37,honey,z);
    sparkFan(x0,y0-8,45,t,.52,gold,15,27);
   }
   for(const [j,w] of M.targets.entries()){
    const x=w.cx,y=w.cy,c=j?0xff74eb:0x4befff,dir=j%2?1:-1;
    const launch=.025+.072*min(1,j/max(1,M.targets.length-1)),hit=.475+.20*min(1,j/max(1,M.targets.length-1)),age=t-hit;
    const p=seg(t,launch,hit),power=portraitMix(age);
    if(!front){
     if(power>.001){
      glow(x,y,64,76,c,.74*power);
      cup(x,w.foot,35,c,power);
     }
     continue;
    }
    
    
    if(t>launch&&age<.2){
      const at=u=>{
       const py=mix(y0,y,u);
       const side=sm(py,y0,y0+clamp(y-y0,-105,105))*sm(py,y,y+clamp(y0-y,-45,45));
       return [mix(mix(x0,x,u),M.center+dir*48,side),py];
      };
      const beam=1-sm(age,.0,.2);
      ribbon('wake',at,8.5,beam,23,max(0,p-.46),p,j);
      const point=at(p);
      shine(...point,17,honey,beam);
      for(let i=0;i<14;i++){
       const baseIndex=(420+i+15*(j%10))*5,h=dust[baseIndex],g=dust[baseIndex+1],r=dust[baseIndex+2],u=p-h*.29;
       if(u<=0)continue;
       const [px,py]=at(u);
       dot(px+(2*g-1)*10*h,py+12*r*h,.67+r,c,beam*(1-h),1,3*r);
      }
    }
    if(age<-.06||age>1.1)continue;
    const burst=pulse(age,.054,.064);
    glow(x,y,51,50,c,burst);
    const points=M.targets.length>3||detail<2?12:23;
    for(let i=0;i<points;i++){
     const baseIndex=(700+i)*5,r=dust[baseIndex],f=dust[baseIndex+1],z=dust[baseIndex+2],theta=T*(i+r*.3)/points;
     const arc=seg(age,0,.85+.22*f);
     const at=u=>{
      const radius=w.u*(32+21*z)*go(u,0,.76);
      return [x+cos(theta)*radius,y-3+sin(theta)*radius*.80+18*u*u];
     };
     const P=at(arc),color=i%3===0?honey:c;
     const op=fade(arc,0,.12,.41+.18*r,1);
     if(op<.01)continue;
     const tail=at(max(0,arc-.235));
     stroke(tail,P,1.2,color,.68*op);
     const spark=at(max(0,arc-.067));
     stroke(spark,P,.89,white,op);
     shine(...P,3+4*f,color,op);
    }

   }
  }

  
  
  function amp(M,t,front){
   if(front)return;
   const age=t,a=fade(t,0,.22,1.32,1.76)*M.alpha;
   if(a<=.002)return;
   const beat=(.5+.5*cos(T*1.9*age))**3;
   const offset=M.busy?-40:0;
   field('club',[M.center-54,M.top,M.center+54,M.bottom],[age,foe?-a:a,(offset?-1:1)*go(age,0,.34),beat]);
   
   for(let j=0;j<5;j++){
    const theta=j*T/5+age*2.6;
    const brightness=a*(.5+.5*cos(age*9+j*2.5))**3;
    shine(M.center+offset+(offset?10:12)*cos(theta),(M.top+(M.bottom-M.top)*(offset?.102:.07))+(offset?10:12)*sin(theta),6+8*brightness,tone(arctic,foePale),brightness,theta);
   }
  }
  function mail(M,t,front){
   const s=M.by.source,x=s.cx,y=s.foot-14;
   const tight=M.busy,fit=(tight?.76:1)*s.u;
   const wing=fade(t,-.035,.35,.79,1.21);
   if(!front){
    if(wing<.005)return;
    footlights(x,y-42*fit,fit,t,wing*.82);
    glow(x,y-28,61,78,tone(0x1887ee,foeDeep),.61*wing);
    cup(x,s.foot,38,tone(honey,foeRed),wing);
    for(const dir of [-1,1])for(let j=0;j<8;j++){
     const a=j/7,p=wing*(.94+.06*cos(t*7+a));
     const xx=dir*(27+24*sin(a*PI*.98));
     paperQuill([x,y],[x+xx*p,y-p*fit*(88-69*a+5*sin(a*2+t*9))],8.02,dir,p,j);
    }
    return;
   }
   if(t<-.04||t>1.83)return;
   for(const dir of [-1,1])for(let j=0;j<3;j++){
    const base=.46+j*.171+(dir>0?.064:0),p=seg(t,base,base+.731);
    const k=fade(t,.05+j*.052,.31+j*.052,base+.65,base+.79);
    if(k<.007)continue;
    const pack=go(t,.04+j*.036,.32+j*.055);
    const ox=x+dir*[33,44,40][j]*pack,oy=y-[80,55,28][j]*pack*fit;
    const travel=u=>{
     const v=u*u*(2-u);
     if(tight||M.sign<0){
      const py=mix(oy,M.meter,v);
      const rail=mix(ox,M.center+dir*49,sm(py,oy,oy+(M.meter-oy)*.23));
      return [mix(rail,x+dir*3,sm(py,M.meter+M.sign*min(53,abs(oy-M.meter)*.32),M.meter)),py];
     }
     return [mix(ox,x+dir*3,v)+dir*sin(PI*u)*(10-j*1.7),mix(oy,M.meter,v)-22*sin(u*PI)];
    };
    const [px,py]=travel(p);
    if(p>0&&p<1){
     let last=travel(max(0,p-.26));
     for(let i=1;i<=7;i++){
      const next=travel(max(0,p-.26*(1-i/7)));
      filament(last,next,1.15,j===1?tone(arctic,foePale):tone(honey,foeRed),k*i/7);last=next;
     }
    }
    const tilt=dir*(.32-.22*j+.07*sin(t*8+j)-.72*sin(p*PI));
    glow(px,py,19,17,tone(0xffae31,foeRed),k*.79);
    envelope(px,py,(tight?7:9.8)*k*(1-.58*p*p),tilt,k);
    shine(px+dir*6,py-4,7,tone(honey,foeRed),k*.76,t);
    if(p===1)flare(x,M.meter,25,tone(honey,foeRed),pulse(t,base+.73,.071));
   }
   sparkFan(x,y-38,63,t-.14,.95,tone(honey,foeRed),21);
  }
  let overflow=false,owner=null,pending=false;
  function clear(){
    n=count=0;bb=null;pending=active;active=false;owner=null;
  }
  function tell(surface,list,quality){
    clear();
    if(!list.length)return;
    
    owner=surface;detail=min(quality,list.length>4?0:list.length>2?1:2);
    for(const M of list){
      const start=n,first=count;
      ac=1;scale=M.unit;now=M.age;overflow=false;
      foe=M.side!=='you'&&(M.kind==='fan'||M.kind==='mail'||M.kind==='club');if(foe)stats.foe++;
      for(plane=0;plane<2;plane++){
        bb=null;
        const front=plane===1;

        switch(M.kind){
          case 'fan':prince(M,now,front);break;
          case 'fire':phoenix(M,now,front);break;
          case 'mail':mail(M,now,front);break;
          case 'slip':slip(M,now,front);break;
          case 'push':pushAct(M,now,front);break;
          case 'club':amp(M,now,front);break;
          case 'stars':fireworks(M,now,front);break;
          case 'pull':pullAct(M,now,front);break;
        }
      }
      
      if(overflow){n=start;count=first;stats.skipped++;}
    }
    if(n){
      buf.update(n*32);stats.frames++;stats.uploads++;stats.peak=max(stats.peak,n*32);
      stats.peakDraws=max(stats.peakDraws,count);
      active=true;pending=true;
    }
  }
  function draw(r,layer){
    if(!active||owner!==stage.active)return;
    const u=params.uniforms,b=u.uBoard;
    u.uDetail=detail;
    b[0]=owner.hostX;b[1]=owner.hostY;b[2]=stage.passFx;b[3]=stage.passFy;
    stage.state.blendMode='normal';
    for(let i=0;i<count;i++){
      const q=queue[i];
      if(q.plane!==layer||!q.size)continue;
      const sh=shaders[families[q.key]];
      u.uData.set(q.data);u.uUnit=q.unit;u.uMode=modes[q.key];
      sh.groups[100]=r.globalUniforms.bindGroup;
      drawCall.shader=sh;drawCall.size=q.size;drawCall.start=q.start;
      r.encoder.draw(drawCall);stage.fc.draws++;stats.draws++;
    }
  }
  function portrait(r,l){
    if(!l.geom||!active)return;
    const sh=shaders.portrait,U=portraitU.uniforms.uPortrait,d=stage.batchDraw;
    U[2]=Math.abs(l.place.sx)||1;U[3]=l.attrs.lookColor[0];
    d.geometry=l.geom;d.state=stage.state;stage.state.blendMode='normal';
    for(let i=0;i<l.bn;i++){
      const b=l.batches[i];if(!b.count||(b.variant!==V_PLAIN&&b.variant!==V_NOCLIP))continue;
      sh.groups[100]=r.globalUniforms.bindGroup;stage._bind(b.src,sh);
      d.shader=sh;d.size=b.count;d.start=b.start;d.skipSync=false;
      r.encoder.draw(d);stage.fc.draws++;stats.portraits++;
    }
    sh.resources.uTexture=stage.white;d.geometry=d.shader=null;
  }
  return {programs,tell,draw,portrait,clear,stats,
    get active(){return active;},get pending(){return pending;},presented(){pending=false;},
    get bytes(){return mem?mem.byteLength:0;},
    release(){
      clear();pending=false;
      if(geom){geom.destroy();buf.destroy();geom=buf=mem=drawCall.geometry=null;stage.textures?.account('ability',0);}
    }
  };
}

class Stage{
  constructor(){
    this.P=null;this.canvas=null;this.gl=null;this.gl2=false;this.renderer=null;
    this.rend='canvas';this.why='off';this.family='';this.started=null;
    
    this.scale=1;this.step='';this.answerScale=1;this.answerStep='';
    

    this.dens=1;this.densLow=1;this.raw=null;
    this.lowRT=null;this.passFrom=0;this.passTo=Infinity;this.passScale=1;this.passLow=false;this.passFx=1;this.passFy=1;this.passRT=false;
    

    this.bottom={rt:null,k:0,layers:[],stamps:[],bg:0,epoch:-1,hold:0,cover:0,need:BOTTOM_STILL,used:0};this.bottomOk=false;this.passBottom=false;this.lowN=0;
    

    this.passIso=Infinity;this.passDeck=-1;
    

    this.passHoles=null;this.pieces=new Int32Array(4*64);this.pieceA=new Int32Array(4*64);this.pieceB=new Int32Array(4*64);
    

    this.pkSeed={isoN:0,isoWay:false,isoRects:null,iso:[0,0,0,0]};
    

    this.layMeshN=0;this.layCutN=0;this.layWriteN=0;
    



    this.aheadOk=false;this.psc=null;
    this.ahead={n:0,taken:0,groups:0,looks:0,longestMs:0,waitMs:0,late:0,relinked:0,way:'',pace:0,heldMs:0,heldMost:0};
    this.surfaces=[];this.active=null;this.layers=[];this.orderDirty=true;
    this.tasks=[];this.dirty=false;this.raf=0;this.next=0;this.last=-1;this.frame=0;this.renders=0;this.nowMs=0;
    
    this.paceMs=0;
    this.cssW=0;this.cssH=0;this.devW=0;this.devH=0;this.dpr=1;this.background=0x000000;
    this.lost=false;this.lostTimer=0;this.fallen=false;this.shown=false;this.settled=false;this.onFallback=new Set();this.onLost=new Set();this.onRestored=new Set();
    

    this.away=false;this.awaySince=0;this.awayTimer=0;this.wholeRaf=0;this.rewarmGen=0;this.trickRewarmGen=-1;this.onBack=new Set();
    


    this.muteAt=0;this.madeAt=-Infinity;this.backAt=-Infinity;this.lossNote=null;
    this.stats={frames:0,renders:0,lost:0,restored:0,skipped:0,notReady:0,fallback:false,faults:0,longest:0,
      draws:0,binds:0,targets:0,overdraw:0,gaps:new Uint32Array(GAP_BINS),gapMax:0,reads:0,
      hatched:0,exotic:0,levels:0,small:0,smallFull:0,larger:0,edgeSum:0,bands:0,bandQuads:0,bandsMade:0,noClip:0,layCopy:0,tideCopy:0,esSent:0,esHeld:0,esBytes:0,kept:0,
      isoMade:0,isoGrown:0,isoShrunk:0,isoFreed:0,bottomMade:0,bottomLaid:0,bottomOld:0,bottomNo:0,backs:0,backMs:0,backCapped:0,rewarmed:0,
      stGpu:0,stGl:0,stMiss:0,stHanded:0,stRich:0,stCut:0,lostThrows:0,faultHolds:0,mute:0};
    
    this.fc={draws:0,binds:0,targets:0,cover:0};this.lastSrc=null;this.askedAt=-1;
    this.skippedBy=Object.create(null);
    this.textures=null;this.levels=null;this.white=null;
    this._tick=this._tick.bind(this);this._visible=this._visible.bind(this);
    


    this.presentAt=-1;this.presentGap=0;this.presentFt=-1;this.writerHold=WRITER_HOLD_MIN_MS;
    this.writerTimer=0;this._writerLate=this._writerLate.bind(this);
    this.recordingView=false;this.paintQueued=false;
    this.waitLostMs=LOST_WAIT_MS;this.waitBackMs=BACK_WAIT_MS;this.parked=null;this.restoreRetry=null;
    
    this.waitFaultMs=FAULT_WAIT_MS;this.faultHeld=null;
    


    this.glc=null;this.out=null;this.outBytes=0;this.deck=null;
    
    this.cel=null;this.celMade=null;this.celOff=false;this.passCel=false;this.celAt=-1;this.presentFrame=-10;
    


    this.showL=null;this.showMade=null;this.showOff=false;this.passShow=false;this.passBeams=0;
    
    this.abilities=null;this.passAbilities=false;
    this.tl=null;this.tlOff=false;this.tlWarm=false;this.passTrick=false;
    
    this.celWd=null;this.showWd=null;this.tlWd=null;
    





    this.stCap='';this.stKeptUntil=0;this.stHalfUntil=0;this.stHalfBack=0;this.stNoneUntil=0;this.stNoneBack=0;
    this.stG=null;this.stL=null;this.stMade=null;this.stOff=false;this.stLimit=false;this.stLimitKept=false;this.gpuWords='';this.limited=[];this.stPlay=null;this.stUntil=0;this.stBack=0;this.stLow=0;this.stTimer=0;this.stWaiting=false;this.stRuns=[];this.stRoomMs=0;this.stRoomFps=0;this.stRoomed=0;this.stRichUntil=0;this.stRichBack=0;this.passStorm=false;this.stWas='';
    



    this.keep={rt:null,E:0,at:-1,layers:null,w:0,h:0,bg:-1,seen:-1,lays:0,takes:0,skips:0,made:0,
      


      rtB:null,U:0,atB:-1,layersB:null,wB:0,hB:0,bgB:-1,rectsB:null,payB:0,laysB:0,boxLays:0,boxPx:0,takesB:0,skipsB:0,madeB:0};
    this.keepState=null;this.keepAlpha=false;this.passKeepR=0;this.passKeepC=-1;
    



    this.passKeepB=0;this.passKeepBC=-1;this.passBoxes=[];this.passRectsB=null;this.passPayB=0;this.passClip=null;
  }
  








  start(options={}){
    if(this.fallen)return Promise.resolve({rend:this.rend,why:this.why,scale:1,step:''});
    if(this.started&&(!this.settled||!(this.rend==='canvas'&&this.why==='lost')))return this.started;
    this.settled=false;
    this.started=this._start(options).catch(error=>{
      testContextsEnd();this._fault(error);this.rend='canvas';this.why=error?.code==='engine_load'||error?.code==='engine_timeout'||error?.code==='engine_generation'?'engine':'nogl';
      this.started=null;return {rend:this.rend,why:this.why};
    }).then(answer=>{this.settled=true;STEP_RUSH=false;return answer;});
    return this.started;
  }
  








  async _start(options){
    const override=overrideFor(options.server,options.override===undefined?labOverride():options.override);
    const early=decide(options.server,override);
    if(early){this.rend=early.rend;this.why=early.why;return early;}
    const stepped=options.steps===true,wait=Number(options.stepWaitMs),soon=typeof options.soon==='function'?options.soon:null;
    
    const stepWait=()=>{let s=false;try{s=!!soon&&soon()===true;}catch(_){s=false;}return s?STEP_SOON_MS:wait>0?wait:STEP_WAIT_MS;};
    const step=stepped?()=>idleStep(options.busy,stepWait):()=>null;
    let needed=true;
    const engineIn=loadEngine(stepped?()=>needed?step():Promise.reject(Object.assign(new Error('engine_unneeded'),{code:'engine_unneeded'})):undefined,stepped?options.hold:undefined,soon);
    engineIn.catch(()=>{});
    await step();
    const canvas=this.canvas||document.createElement('canvas');
    canvas.className='gpu-stage';canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:-1;display:block;visibility:hidden;';
    this.canvas=canvas;
    


    let deckWay=deckWanted()?deckPathNow():'',glc=canvas;
    if(deckWay==='bitmap'){
      try{
        const oc=new OffscreenCanvas(1,1),probe=document.createElement('canvas').getContext('bitmaprenderer');
        if(typeof oc.transferToImageBitmap!=='function'||!probe||typeof probe.transferFromImageBitmap!=='function')throw new Error('deck_bitmap_missing');
        glc=oc;
      }catch(error){this._fault(error);deckWay='';glc=canvas;}
    }
    const glAttrs=deckWay?{...GL_ATTRS,alpha:true}:GL_ATTRS;
    const caveat=!override;
    let gl=null,version=0;
    const make=(v,cav)=>{try{return glc.getContext(v===2?'webgl2':'webgl',{...glAttrs,failIfMajorPerformanceCaveat:cav})||null;}catch(_){return null;}};
    if(override!=='webgl1'){gl=make(2,caveat);if(gl)version=2;}
    if(!gl){gl=make(1,caveat);if(gl)version=1;}
    let software=false;
    if(!gl&&caveat){
      









      if(override!=='webgl1'){gl=make(2,false);if(gl){version=2;software=true;}}
      if(!gl){gl=make(1,false);if(gl){version=1;software=true;}}
    }
    if(!gl&&caveat){
      

      try{const c=document.createElement('canvas');c.width=c.height=1;const g=c.getContext('webgl',{failIfMajorPerformanceCaveat:false});
        if(g){software=true;g.getExtension('WEBGL_lose_context')?.loseContext();}}catch(_){}
    }
    this.software=!!gl&&software;
    const family=gl?familyOf(rendererString(gl)):'';
    this.family=family;
    
    this.stCap=stormFor(serverPlan(options.server).storm,family);
    
    this.gpuWords=gl?rendererString(gl):'';
    if(gl&&stormOn()&&stormLimitHeld(this.gpuWords)){this.stOff=true;this.stLimit=true;this.stLimitKept=true;}
    const answer=choose(options.server,{webgl2:version===2,webgl1:version===1,software,family,webgpu:false},override);
    this.rend=answer.rend;this.why=answer.why;this.answerScale=answer.scale||1;this.answerStep=answer.step||'';
    if(answer.rend==='canvas'){needed=false;if(gl)gl.getExtension('WEBGL_lose_context')?.loseContext();this.canvas=null;return answer;}
    

    if(typeof options.openingPages==='function')try{options.openingPages(!!deckWay&&Textures.readsAstc(gl));}catch(_){}
    

    this.aheadOk=stepped&&linkAheadOn();
    if(this.aheadOk){try{this.psc=gl.getExtension('KHR_parallel_shader_compile')||null;}catch(_){this.psc=null;}}
    
    const edge=stepped?step().then(()=>{if(!gl.isContextLost())this.bleeds=deviceBleeds(gl);}).catch(()=>{}):null;
    let P=null;
    try{P=await engineIn;}
    catch(error){gl.getExtension('WEBGL_lose_context')?.loseContext();this.canvas=null;throw error;}
    if(gl.isContextLost()){
      
      this.canvas=null;this.rend='canvas';this.why='lost';
      return {rend:'canvas',why:'lost',scale:1,step:''};
    }
    this.P=P;
    this.gl=gl;this.gl2=version===2;this.glc=glc;
    if(deckWay){
      
      const el=document.createElement('canvas');
      el.className='gpu-deck';el.setAttribute('aria-hidden','true');
      el.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:'+DECK_Z+';display:block;visibility:hidden;';
      const ctx=deckWay==='bitmap'?el.getContext('bitmaprenderer'):el.getContext('2d');
      if(glc!==canvas)this.out=canvas.getContext('bitmaprenderer',{alpha:false});
      if(!ctx||(glc!==canvas&&!this.out)){gl.getExtension('WEBGL_lose_context')?.loseContext();this.canvas=null;this.glc=null;this.out=null;throw new Error('deck_context');}
      

      this.deck={path:deckWay,el,ctx,copies:0,lows:0,shown:false,bytes:0,
        


        patch:null,reads:0,patches:0,patchPx:0,readPx:0,lates:0,ms:[0,0,0,0],fulls:0,fullBy:{layer:0,boxes:0,patches:0,px:0,strip:0,bare:0},dropped:false};
      if(deckWay==='patch'){
        this.deck.patch=new DeckPatch(this);
        this.deck.patch.late=deckRead()==='late'&&typeof gl.PIXEL_PACK_BUFFER==='number'&&typeof gl.getBufferSubData==='function';
      }
    }
    

    try{P.Ticker.system.autoStart=false;P.Ticker.system.stop();}catch(_){}
    


    this.subpixel=gridKept(gl);
    if(this.subpixel<0){await step();this.subpixel=gl.isContextLost()?0:deviceGrid(gl);}
    await step();
    testContextsBegin();
    const renderer=new P.WebGLRenderer();
    await renderer.init({context:gl,canvas:glc,width:1,height:1,resolution:1,autoDensity:false,antialias:false,
      backgroundAlpha:1,background:this.background,clearBeforeRender:true,preserveDrawingBuffer:false,
      hello:false,gcActive:false,manageImports:false,skipExtensionImports:true,
      preferWebGLVersion:version,roundPixels:false});
    this.renderer=renderer;
    
    this.aligned=alignUniforms(renderer);
    this._blendModes();
    renderer.runners.contextChange.add({contextChange:()=>this._blendModes()});
    this.local=new P.UniformGroup({uTransformMatrix:{value:new P.Matrix(),type:'mat3x3<f32>'},uScale:{value:1,type:'f32'}});
    this.state=new P.State();this.state.blend=true;this.state.blendMode='normal';this.state.culling=false;this.state.depthTest=false;
    

    this.keepState=new P.State();this.keepState.blend=false;this.keepState.culling=false;this.keepState.depthTest=false;
    try{this.keepAlpha=gl.getContextAttributes()?.alpha===true;}catch(_){this.keepAlpha=false;}
    this.white=P.Texture.WHITE.source;
    this.textures=new Textures(this);
    this.levels=new Levels(this);
    this.masks=new MaskAtlas(this);this.grads=new GradAtlas(this);
    this.edgeSumOk=edgeSumCan(gl,version);this.esBytes=0;
    const fullPrecision=this.edgeSumOk||version===1&&fullFragmentPrecision(gl);
    

    this.copyOk=true;this.warming=false;
    this.isoCellsOk=isoCellsNow();
    this.isoPackOk=isoPackNow(this.deck?this.deck.path:'');
    this.bottomOk=bottomNow(this.deck?this.deck.path:'');
    this.byPartsOk=byPartsNow();
    this.isoLadder=isoLadderNow();
    this.syncOnce=syncOnceNow();
    this.bandOnce=bandOnceNow();
    this.layMesh=layMeshNow();
    this.batchDraw={geometry:null,shader:null,state:null,size:0,start:0,skipSync:false};
    this.batchSec=FRAGMENTS.map(()=>null);
    this.insideHow=INSIDE_FORCE;
    

    this.worded=[];
    const way=WORDING_FORCE>0&&(this.gl2||WORDING_FORCE>2)?WORDING_FORCE:0;
    this.shaders=FRAGMENTS.map((text,v)=>this._painterShader(v,way));
    this.shader=this.shaders[V_PLAIN];
    this.testLost=testContextsEnd();
    let abilities=null;
    if(switchOn(true,globalThis.__PARK_ABILITIES__)){
      try{abilities=abilityPainter(this);}catch(error){this._fault(error);}
    }
    const draw=new P.RenderContainer({render:r=>this._drawScene(r)});
    this.scene=new P.Container();this.scene.addChild(draw);
    this.isoDraw=new P.RenderContainer({render:r=>this._drawIso(r)});
    this.isoRoot=new P.Container();this.isoRoot.addChild(this.isoDraw);
    this.isoLayer=null;this.isoAtlas=false;
    this.compVerts=new Float32Array(4*VERT_FLOATS);this.compU32=new Uint32Array(this.compVerts.buffer);
    this.compVbuf=new P.Buffer({data:this.compVerts,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    this.compIbuf=new P.Buffer({data:new Uint16Array([0,1,2,0,2,3]),usage:P.BufferUsage.INDEX});
    this.compGeom=new P.Geometry({attributes:vertexLayout(P,this.compVbuf),indexBuffer:this.compIbuf,topology:'triangle-list'});
    this._watchContext(glc);
    this._observe();
    
    if(stepped){
      


      






      const can=this._aheadCan();
      const celOn=celebrationsOn(options.server),trickOn=trickLooksOn(),stOn=stormOn()&&this.stCap!=='off'&&!this.stOff;
      const showOn=!!showFlags();
      let celM=null,tlM=null,stM=null,showM=null;
      if(can&&celOn){await step();try{celM=this._celMake();}catch(error){this._fault(error);}}
      if(can&&trickOn){await step();try{tlM=this._trickMake();}catch(error){this._fault(error);}}
      if(can&&stOn){await step();try{stM=this._stormMake();}catch(error){this._fault(error);}}
      

      if(can&&showOn){await step();try{showM=this._showMake();}catch(error){this._fault(error);}}
      const pre=can?await this._ahead([
        ...this.shaders.filter((s,v)=>v!==V_EDGESUM||this.edgeSumOk).map(s=>s.glProgram),
        ...Object.values(celM?.programs||{}),...(tlM?TRICK_ORDER.map(k=>tlM.programs[k]):[]),stM?.program,
        ...Object.values(showM?.programs||{}),
        ...Object.values(abilities?.programs||{})
      ],step,options):null;
      let found=!!pre?.waited&&linkTurnOpen(options);
      for(let v=0;v<FRAGMENTS.length;v++){
        if(v===V_EDGESUM&&!this.edgeSumOk)continue;
        if(!found)await step();
        found=false;
        this._aheadTake(pre,this.shaders[v].glProgram);
        try{this.warm(v);}catch(error){this._fault(error);}
        


        if(this._linked(this.shaders[v].glProgram))continue;
        

        const said=this._said(this.shaders[v].glProgram);
        if(await this._reword(v,step))continue;
        this._fault(programRefused('hr-painter-'+VARIANT_NAMES[v],said));
        if(v===V_EDGESUM){this.edgeSumOk=false;continue;}
        if(v===V_COPY){this.copyOk=false;continue;}
        this._aheadFree(pre);
        this.fallBack('fault');
        return {rend:'canvas',why:'fault',scale:1,step:''};
      }
      
      if(celOn){
        await step();
        for(const p of Object.values(celM?.programs||{}))this._aheadTake(pre,p);
        try{await this._celStepped(step);}catch(error){this._fault(error);}
      }
      




      if(trickOn)for(const k of TRICK_ORDER){
        await step();
        if(tlM)this._aheadTake(pre,tlM.programs[k]);
        try{await this._trickStepped(k,step);}catch(error){this._fault(error);}
        if(this.tlOff||this.tlWarm)break;
      }
      

      if(stOn){
        await step();
        this._aheadTake(pre,stM?.program);
        try{await this._stormGlStepped(step);}catch(error){this._fault(error);}
      }
      
      if(showOn){
        await step();
        for(const p of Object.values(showM?.programs||{}))this._aheadTake(pre,p);
        try{await this._showStepped(step);}catch(error){this._fault(error);}
      }
      

      if(abilities)this.abilities=await this._abilityLinks(abilities,step,pre);
      
      this._aheadFree(pre);
      


      await edge;
      if(typeof this.bleeds!=='boolean')this.bleeds=deviceBleeds(gl);
    }
    

    this.tideCopyOk=fullPrecision&&[V_PLAIN,V_COPY].every(v=>this.shaders?.[v]?.glProgram?.fragment?.includes('precision highp float;'));
    if(!stepped&&abilities)this.abilities=await this._abilityLinks(abilities,null,null);
    if(stormOn()){this._stormKeptRead();this._stormGpuStart();}
    return answer;
  }
  

  _aheadCan(){return this.aheadOk&&!!this.renderer&&!!this.gl;}
  _aheadWay(){return this.psc?'khr':this.gl2?'fence':'timed';}
  









  async _ahead(list,step,options){
    if(!this._aheadCan())return null;
    const way=this._aheadWay(),todo=[...new Set(list)].filter(Boolean),made=new Map(),t0=performance.now(),gen=this.stats.lost;
    this.ahead.way=way;
    let waited=false,i=0,reuse=false,perLink=0;
    while(i<todo.length){
      if(made.size){
        if(!reuse||!linkTurnOpen(options))await step();
        if(!this.renderer||this.fallen||this._gone()||this.stats.lost!==gen)break;
      }
      const group=[];let chars=0;
      while(i<todo.length){
        const c=linkChars(todo[i]),pace=this.ahead.pace;
        if(group.length&&(!(pace>0)||(chars+c)*pace>LINK_AHEAD_GROUP_MS))break;
        

        if(group.length&&(group.length+1)*perLink>LINK_AHEAD_GROUP_MS)break;
        const a=this._linkAhead(todo[i++]);
        if(a){made.set(a.p,a);group.push(a);chars+=c;}
      }
      if(!group.length)continue;
      const g=await this._linkSettle(group,way,chars,step,gen,options);
      reuse=g.reuse;
      perLink=reuse?g.ms/group.length:0;
      if(g.looks)waited=true;
      if(!g.ok)break;
    }
    if(!made.size)return null;
    const ms=performance.now()-t0;
    this.ahead.waitMs+=ms;
    return {made,waited:waited&&way!=='timed'};
  }
  




  async _linkSettle(group,way,chars,step,gen,options){
    const gl=this.gl,g0=performance.now(),fence=way==='fence'?this._linkFence():null;
    if(way!=='fence')try{gl.flush();}catch(_){}
    let looks=0,ok=true,reuse=false;
    try{
      for(;;){
        if(way==='timed'?looks>0&&performance.now()-g0>=(this.ahead.pace||0)*chars:this._linkSettled(group,fence))break;
        if(performance.now()-g0>=LINK_AHEAD_MAX_MS){this.ahead.late++;ok=false;break;}
        await new Promise(resolve=>setTimeout(resolve,LINK_AHEAD_POLL_MS));
        



        do{
          if(pageAway())await pageShown();
          reuse=false;
          try{reuse=way!=='timed'&&!!options&&(STEP_RUSH||options.soon?.()===true)&&linkTurnOpen(options);}catch(_){}
          if(!reuse)await step();
        }while(pageAway());
        looks++;this.ahead.looks++;
        if(!this.renderer||this.fallen||this._gone()||this.stats.lost!==gen)return {ok:false,looks};
      }
    }finally{if(this.stats.lost===gen)this._linkFenceEnd(fence);}
    let held=0;
    if(ok&&way==='timed'){
      const b0=performance.now();
      try{if(!gl.isContextLost())gl.getProgramParameter(group[group.length-1].prog,gl.LINK_STATUS);}catch(_){}
      held=performance.now()-b0;
      this.ahead.heldMs+=held;if(held>this.ahead.heldMost)this.ahead.heldMost=held;
    }
    const ms=performance.now()-g0;
    this.ahead.groups++;if(ms>this.ahead.longestMs)this.ahead.longestMs=ms;
    if(ok&&chars>0){
      const pace=ms/chars,was=this.ahead.pace;
      this.ahead.pace=way!=='timed'||held>=LINK_TIMED_EXACT_MS||!(was>0)?pace:Math.min(was,pace)*LINK_TIMED_DOWN;
    }
    return {ok,looks,reuse,ms};
  }
  
  _aheadTake(pre,glProgram){
    const a=pre&&glProgram?pre.made.get(glProgram):null;
    if(!a)return false;
    pre.made.delete(glProgram);
    return this._linkTake(a);
  }
  



  async _abilityLinks(abilities,step,pre){
    try{
      for(const program of Object.values(abilities.programs)){
        if(step)await step();
        if(!this.renderer||this._gone()||this.fallen)return null;
        this._aheadTake(pre,program);
        if(!this.renderer.shader._getProgramData(program)?.program||!this._linked(program)){
          this._fault(programRefused('hr-ability',this._said(program)));
          return null;
        }
      }
      return abilities;
    }catch(error){this._fault(error);return null;}
  }
  
  _aheadFree(pre){
    if(!pre)return;
    const gl=this.gl;
    for(const a of pre.made.values())if(!this.lost&&this.stats.lost===a.gen)try{gl.deleteProgram(a.prog);gl.deleteShader(a.vs);gl.deleteShader(a.fs);}catch(_){}
    pre.made.clear();
  }
  


  _linkAhead(glProgram){
    const gl=this.gl,S=this.renderer?.shader;
    if(!gl||!S||!glProgram||glProgram.transformFeedbackVaryings||typeof S._getProgramData!=='function')return null;
    let vs=null,fs=null,prog=null;
    const es1=!LINK_ES3_VERTEX.test(String(glProgram.vertex||'')),bound=es1?linkAttributes(glProgram.vertex):[];
    try{
      if(this.lost||gl.isContextLost()||S._programDataHash?.[glProgram._key])return null;
      vs=gl.createShader(gl.VERTEX_SHADER);fs=gl.createShader(gl.FRAGMENT_SHADER);prog=gl.createProgram();
      if(!vs||!fs||!prog)throw new Error('link_ahead_objects');
      gl.shaderSource(vs,glProgram.vertex);gl.compileShader(vs);
      gl.shaderSource(fs,glProgram.fragment);gl.compileShader(fs);
      gl.attachShader(prog,vs);gl.attachShader(prog,fs);
      

      if(es1)for(let i=0;i<bound.length;i++)gl.bindAttribLocation(prog,i,bound[i]);
      gl.linkProgram(prog);
    }catch(_){
      try{if(prog)gl.deleteProgram(prog);if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);}catch(__){}
      return null;
    }
    this.ahead.n++;
    return {p:glProgram,prog,vs,fs,bound,gen:this.stats.lost};
  }
  

  _linkFence(){
    const gl=this.gl;
    try{
      if(!this.psc&&this.gl2&&typeof gl.fenceSync==='function'){const f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();return f||null;}
      gl.flush();
    }catch(_){}
    return null;
  }
  _linkFenceEnd(fence){if(fence)try{this.gl.deleteSync(fence);}catch(_){}}
  

  _linkSettled(made,fence){
    const gl=this.gl;
    try{
      if(gl.isContextLost())return true;
      if(this.psc){
        const k=this.psc.COMPLETION_STATUS_KHR;
        for(const a of made)if(gl.getProgramParameter(a.prog,k)===false)return false;
        return true;
      }
      if(fence)return gl.getSyncParameter(fence,gl.SYNC_STATUS)===gl.SIGNALED;
    }catch(_){}
    return true;
  }
  








  _linkTake(a){
    const gl=this.gl,S=this.renderer?.shader;
    if(!gl||!S)return false;
    let lost=true;try{lost=this.lost||gl.isContextLost()||this.stats.lost!==a.gen;}catch(_){lost=true;}
    if(lost)return false;
    if(S._programDataHash?.[a.p._key]){try{gl.deleteProgram(a.prog);gl.deleteShader(a.vs);gl.deleteShader(a.fs);}catch(_){}return false;}
    const real={};for(const k of LINK_TAKE_CALLS)real[k]=gl[k];
    let links=0;const asked=[];
    const own={
      createShader:type=>type===gl.VERTEX_SHADER?a.vs:a.fs,
      shaderSource:()=>{},compileShader:()=>{},
      createProgram:()=>a.prog,
      attachShader:()=>{},
      bindAttribLocation:(prog,i,name)=>{asked[i]=name;},
      linkProgram:prog=>{
        if(++links===1)return;
        const made=a.bound;
        if(prog===a.prog&&asked.length===made.length&&made.every((n,i)=>asked[i]===n))return;
        this.ahead.relinked++;
        for(let i=0;i<asked.length;i++)if(asked[i]!==undefined)real.bindAttribLocation.call(gl,prog,i,asked[i]);
        





        for(const [i,n] of linkUnasked(made,asked,linkMaxAttribs(gl)))real.bindAttribLocation.call(gl,prog,i,n);
        real.linkProgram.call(gl,prog);
      }
    };
    const saved=[];let all=true;
    for(const k of LINK_TAKE_CALLS){
      saved.push([k,Object.getOwnPropertyDescriptor(gl,k)]);
      try{Object.defineProperty(gl,k,{value:own[k],configurable:true,writable:true});}catch(_){all=false;break;}
    }
    try{
      if(!all){try{gl.deleteProgram(a.prog);gl.deleteShader(a.vs);gl.deleteShader(a.fs);}catch(_){}return false;}
      S._getProgramData(a.p);
      this.ahead.taken++;
      return true;
    }catch(error){this._fault(error);return false;}
    finally{for(const [k,d] of saved){try{if(d)Object.defineProperty(gl,k,d);else delete gl[k];}catch(_){}}}
  }
  
  aheadReport(){return Object.assign({on:this.aheadOk,psc:!!this.psc},this.ahead);}
  







  _linked(glProgram){
    const gl=this.gl,r=this.renderer;
    if(!gl||!r||!glProgram||gl.isContextLost())return true;
    try{
      const data=r.shader._getProgramData(glProgram);
      if(!data||!data.program)return true;
      return gl.getProgramParameter(data.program,gl.LINK_STATUS)!==false||gl.isContextLost()||this._mute();
    }catch(_){return true;}
  }
  












  _mute(){
    const gl=this.gl;
    try{
      if(!gl||gl.isContextLost())return false;
      const sh=gl.createShader(gl.VERTEX_SHADER);if(!sh)return false;
      const type=gl.getShaderParameter(sh,gl.SHADER_TYPE);
      try{gl.deleteShader(sh);}catch(_){}
      if(type!==0)return false;
    }catch(_){return false;}
    if(!this.muteAt){this.muteAt=performance.now();this.stats.mute++;}
    return true;
  }
  





  _wordedRound(f){
    this.madeAt=performance.now();
    const wd=f.wd,L=f.make(wd);
    try{L.warm(f.only);}catch(error){this._fault(error);}
    let again=false;
    for(const [key,program] of Object.entries(L.programs)){
      if(f.only!==undefined&&key!==f.only)continue;
      const name=L.names.get(program)||'hr-program',made=L.made.get(program),way=made?made.way:0;
      if(this._linked(program)){
        if(way>0&&!wd.noted.has(name)){wd.noted.add(name);(this.worded||(this.worded=[])).push(name.replace(/^hr-/,'')+way);}
        continue;
      }
      if(!wd.said.has(name)){const h=this._heard(program);wd.said.set(name,h.said);if(h.limit)wd.limit.add(name);}
      const ways=glWays(made?made.fragment:'',this.gl2),at=ways.indexOf(way);
      
      let next=at<0?undefined:ways[at+1];
      if(next===2&&wd.limit.has(name))next=undefined;
      if(next===undefined){
        if(wd.limit.has(name))(this.limited||(this.limited=[])).push(name.replace(/^hr-/,''));
        else this._fault(programRefused(name,wd.said.get(name)||''));
        f.drop(L);
        return null;
      }
      wd.ways[name]=next;again=true;
    }
    if(!again)return L;
    f.drop(L);
    return false;
  }
  
  _wordedBuild(f){
    for(;;){
      const L=this._wordedRound(f);
      if(L!==false)return L;
      if(!this.renderer||this.fallen||this._gone())return undefined;
    }
  }
  

  async _wordedStepped(f){
    for(let first=true;;first=false){
      if(!first){await f.step();if(!this.renderer||this.fallen||this._gone()||f.done())return undefined;}
      const L=this._wordedRound(f);
      if(L!==false)return L;
    }
  }
  
  _painterShader(v,way){
    const P=this.P,text=painterText(v,way,this.insideHow);
    return new P.Shader({
      glProgram:new P.GlProgram({name:'hr-painter-'+VARIANT_NAMES[v]+(way>0?'-w'+way:''),vertex:text.vertex,fragment:text.fragment,preferredVertexPrecision:'highp',preferredFragmentPrecision:FRAGMENT_PRECISION||'highp'}),
      resources:v===V_MASK?{localUniforms:this.local,uTexture:this.white,uMask:this.masks.src}
        :v===V_GRAD?{localUniforms:this.local,uTexture:this.white,uGrad:this.grads.src}:{localUniforms:this.local,uTexture:this.white}});
  }
  



  async _reword(v,step){
    for(const way of PAINTER_WAYS){
      if(way<=2&&!this.gl2)continue;
      await step();
      if(!this.renderer||this.fallen||this._gone())return false;
      const shader=this._painterShader(v,way);
      this.shaders[v]=shader;if(v===V_PLAIN)this.shader=shader;
      
      const pre=await this._ahead([shader.glProgram],step);
      if(pre&&(!this.renderer||this.fallen||this._gone())){this._aheadFree(pre);return false;}
      this._aheadTake(pre,shader.glProgram);
      try{this.warm(v);}catch(error){this._fault(error);}
      if(this._linked(shader.glProgram)){this.worded.push(VARIANT_NAMES[v]+way);return true;}
    }
    return false;
  }
  



  _said(glProgram){return this._heard(glProgram).said;}
  
  _heard(glProgram){
    const gl=this.gl,r=this.renderer,none={said:'',limit:false};
    try{
      if(!gl||!r||!glProgram||gl.isContextLost()||this._mute())return none;
      let said='';
      for(const [type,text,which] of [[gl.VERTEX_SHADER,glProgram.vertex,'vertex'],[gl.FRAGMENT_SHADER,glProgram.fragment,'fragment']]){
        const sh=gl.createShader(type);if(!sh)continue;
        gl.shaderSource(sh,String(text||''));gl.compileShader(sh);
        if(!said&&gl.getShaderParameter(sh,gl.COMPILE_STATUS)===false)said=which+': '+(gl.getShaderInfoLog(sh)||'');
        gl.deleteShader(sh);
      }
      if(!said){const data=r.shader._getProgramData(glProgram);if(data&&data.program)said='link: '+(gl.getProgramInfoLog(data.program)||'');}
      const one=said.replace(/\s+/g,' ').trim();
      return {said:one.slice(0,PROGRAM_SAID_MAX).trim(),limit:driverLimit(one)};
    }catch(_){return none;}
  }
  
  _blendModes(){
    const r=this.renderer,gl=this.gl;if(!r||!gl)return;
    const map=r.state.blendModesMap;
    map['hr-source-atop']=[gl.DST_ALPHA,gl.ONE_MINUS_SRC_ALPHA];
    map['hr-destination-over']=[gl.ONE_MINUS_DST_ALPHA,gl.ONE];
    map['hr-xor']=[gl.ONE_MINUS_DST_ALPHA,gl.ONE_MINUS_SRC_ALPHA];
  }
  _observe(){
    const canvas=this.canvas;
    if(typeof ResizeObserver==='function'){
      this.resizer=new ResizeObserver(entries=>{
        const e=entries[entries.length-1];
        const dpr=globalThis.devicePixelRatio||1;
        const box=e.devicePixelContentBoxSize?.[0];
        const cw=e.contentRect.width,ch=e.contentRect.height;
        

        let dw=Math.round(cw*dpr),dh=Math.round(ch*dpr);
        if(box&&Math.abs(box.inlineSize-cw*dpr)<=1&&Math.abs(box.blockSize-ch*dpr)<=1){dw=box.inlineSize;dh=box.blockSize;}
        this._size(cw,ch,dw,dh,dpr);
      });
      this._watch();
    }
    document.addEventListener('visibilitychange',this._visible);
  }
  

  _watch(){
    const r=this.resizer,canvas=this.canvas;if(!r||!canvas)return;
    try{r.unobserve(canvas);}catch(_){}
    try{r.observe(canvas,{box:'device-pixel-content-box'});}catch(_){try{r.observe(canvas);}catch(_){}}
  }
  

  _size(cw,ch,dw,dh,dpr){
    this.raw={cw,ch,dw,dh,dpr};
    if(this.dens<1){
      const k=densityOf(dpr,this.dens);
      if(k<dpr){dw=Math.max(1,Math.round(cw*k));dh=Math.max(1,Math.round(ch*k));if(k/dpr<this.densLow)this.densLow=k/dpr;dpr=k;}
    }
    this._sizeTo(cw,ch,dw,dh,dpr);
  }
  _sizeTo(cw,ch,dw,dh,dpr){
    if(dw===this.devW&&dh===this.devH&&cw===this.cssW&&ch===this.cssH)return;
    this.cssW=cw;this.cssH=ch;this.devW=dw;this.devH=dh;this.dpr=dpr;
    if(this.renderer&&dw>0&&dh>0){
      

      this.renderer.resize(dw/dpr,dh/dpr,dpr);
      const g=this.glc||this.canvas;
      if(g.width!==dw)g.width=dw;
      if(g.height!==dh)g.height=dh;
      

      if(g!==this.canvas){
        if(this.canvas.width!==dw||this.canvas.height!==dh)this.outBytes=0;
        if(this.canvas.width!==dw)this.canvas.width=dw;if(this.canvas.height!==dh)this.canvas.height=dh;
      }
      

      const D=this.deck;
      if(D&&D.path==='bitmap'){
        if(D.el.width!==dw||D.el.height!==dh)D.bytes=0;
        if(D.el.width!==dw)D.el.width=dw;if(D.el.height!==dh)D.el.height=dh;
      }
      
      if(D&&D.patch){D.patch.stale=true;D.patch.pend=false;}
    }
    this._show(this.shown);
    this.placementChanged();
  }
  

  _scaleTo(scale){
    const s=Number.isFinite(scale)?Math.min(1,Math.max(SCALE_MIN,scale)):1;
    if(s===this.scale)return;
    this.scale=s;
    for(const surface of this.surfaces)for(const l of surface.layers){l.changed=true;l.rtDirty=true;}
    if(s===1)this._dropLow();else this._bottomDrop();
    this.dirty=true;this.invalidate();
  }
  

  _densityTo(share){
    const s=share>0&&share<1?share:1;
    if(s===this.dens)return;
    this.dens=s;
    const w=this.raw;
    if(w&&this.devW>0)this._size(w.cw,w.ch,w.dw,w.dh,w.dpr);
  }
  densityFor(share){return densityOf(this.raw?this.raw.dpr:(globalThis.devicePixelRatio||1),share);}
  


  fit(server){
    const plan=serverPlan(server);
    const lab=labScale(),celebrate=celebrationsOn(server),storm=stormFor(plan.storm,this.family);
    if(!plan.gpu)return {canvas:false,scale:lab===null?1:lab,step:'',celebrate,storm};
    const step=stepFor(plan.lighter,this.family);
    if(familyListed(plan.canvas,this.family))return {canvas:true,scale:1,step,celebrate:false,storm};
    return {canvas:false,scale:lab===null?scaleFor(plan.scale,this.family):lab,step,celebrate,storm};
  }
  
  surface(options){
    if(!this.renderer)throw new Error('stage_not_started');
    
    this.textures?.prefetchStop('match');aheadStop('match');
    const s=new GpuSurface(this,options||{});
    this.surfaces.push(s);
    
    watchPath2D();watchGradients();askRoundRectStart();
    this.attach(s);
    return s;
  }
  attach(surface){
    Attractions.stop(true);
    if(!this.canvas||!surface||surface.disposed)return;
    if(this.active!==surface)this.abilities?.clear();
    this.active=surface;
    this._scaleTo(surface.scale);this.step=surface.step;this._densityTo(surface.dens||1);
    
    if(surface.celebrations)try{this._celBuild();}catch(error){this._fault(error);}
    const root=surface.root;
    if(this.canvas.parentNode!==root||root.firstChild!==this.canvas)root.insertBefore(this.canvas,root.firstChild);
    
    if(this.stPlay!==null&&this.stPlay.surface!==surface)this._stormStop();
    this._deckPlace(surface);
    this._stormPlace();
    const bg=backdropOf(root);
    if(bg!==this.background){this.background=bg;try{this.renderer.background.color=bg;}catch(error){this._fault(error);}}
    this._unpark();
    
    this._show(this.shown);
    
    if(this.lost&&!this.lostTimer)this._armGiveUp();
    this.layersChanged();
  }
  surfaceGone(surface){
    const i=this.surfaces.indexOf(surface);if(i>=0)this.surfaces.splice(i,1);
    

    if(this.layers[0]?.surface===surface){this.layers=[];this.orderDirty=true;}
    if(this.isoLayer?.surface===surface)this.isoLayer=null;
    if(this.showL?.surface===surface)this.showL.surface=null;
    if(this.bottom.layers[0]?.surface===surface)this._bottomDrop();
    if(this.keep.layers?.[0]?.surface===surface)this.keep.layers=null;
    if(this.keep.layersB?.[0]?.surface===surface)this.keep.layersB=null;
    if(this.active===surface){
      this.abilities?.release();
      this.active=null;
      const next=this.surfaces[this.surfaces.length-1];
      if(next)this.attach(next);
      else{try{this.canvas?.remove();}catch(_){}this._stormStop();this.stG?.place(null);this._deckPlace(null);this._dropLow();this._bottomDrop();this._keepDrop();clearTimeout(this.lostTimer);this.lostTimer=0;
        

        if(this.away&&!this.lost)this._back();
        this._park();this.layersChanged();}
    }
  }
  






  _park(){
    if(!this.renderer||!(this.devW>0))return;
    
    const raw=this.raw;
    this.parked=raw?{cssW:raw.cw,cssH:raw.ch,devW:raw.dw,devH:raw.dh,dpr:raw.dpr}:{cssW:this.cssW,cssH:this.cssH,devW:this.devW,devH:this.devH,dpr:this.dpr};
    
    this.cel?.dropTarget();
    this.cssW=this.cssH=this.devW=this.devH=0;
    try{this.renderer.resize(1,1,1);}catch(error){this._fault(error);}
    if(this.glc&&this.glc!==this.canvas){this.glc.width=1;this.glc.height=1;}
    if(this.canvas){this.canvas.width=1;this.canvas.height=1;}
    this._deckEmpty();
    this._show(this.shown);
  }
  
  

  _deckPlace(surface){
    const D=this.deck;if(!D)return;
    const root=surface&&!surface.disposed&&surface.deckZ>0?surface.root:null;
    if(!root){
      if(D.el.parentNode){try{D.el.remove();}catch(_){}}
      D.shown=false;this._show(this.shown);
      return;
    }
    if(D.el.parentNode!==root)root.appendChild(D.el);
    const z=String(surface.deckZ);
    if(D.el.style.zIndex!==z)D.el.style.zIndex=z;
    this._show(this.shown);
  }
  
  _deckEmpty(){
    const D=this.deck;if(!D)return;
    try{
      if(D.path==='bitmap')D.ctx.transferFromImageBitmap(null);
      D.el.width=1;D.el.height=1;D.bytes=0;
      if(this.out){this.out.transferFromImageBitmap(null);this.outBytes=0;}
      
      if(D.patch)D.patch.empty();
    }catch(error){this._fault(error);}
  }
  

  _deckOut(D){
    const g=this.glc;
    if(D.path==='bitmap')D.ctx.transferFromImageBitmap(g.transferToImageBitmap());
    else{
      const c=D.el,w=g.width,h=g.height;
      if(c.width!==w||c.height!==h){c.width=w;c.height=h;}
      const x=D.ctx;x.globalCompositeOperation='copy';x.drawImage(g,0,0);
      
      const PW=D.patch;
      if(PW){PW.whole=true;PW.builtN=0;PW.last=2;if(D.path==='patch'){D.fulls++;if(PW.why)D.fullBy[PW.why]=(D.fullBy[PW.why]||0)+1;}}
    }
    D.bytes=g.width*g.height*4;
    D.copies++;
  }
  _lowOut(){const g=this.glc;this.out.transferFromImageBitmap(g.transferToImageBitmap());this.outBytes=g.width*g.height*4;}
  





  deckInfo(){
    const D=this.deck;if(!D)return null;
    const PW=D.patch;
    return {path:D.path,copies:D.copies,lows:D.lows,shown:D.shown,on:!!D.el.parentNode,
      reads:D.reads,patches:D.patches,patchPx:D.patchPx,stripBytes:PW?PW.stripBytes():0,fulls:D.fulls,fullBy:{...D.fullBy},dropped:D.dropped,
      boxes:PW?PW.boxN:0,boxPx:PW?PW.boxPx:0,
      
      lates:D.lates,
      

      ms:[Math.round(D.ms[0]*10)/10,Math.round(D.ms[1]*10)/10,Math.round(D.ms[2]*10)/10,Math.round(D.ms[3]*10)/10]};
  }
  

  _patchPlan(D,surface,layers,from){
    const PW=D.patch,t=performance.now();
    try{
      PW.boxes(surface,t);
      const ok=PW.plan(layers,from);
      D.ms[0]+=performance.now()-t;
      return ok;
    }catch(error){this._patchDrop(D,error);return false;}
  }
  


  _patchOld(layers,from,held,vouched){
    for(let i=from;i<layers.length;i++){
      const l=layers[i],bit=deckBit(i,from);
      if(!l.place.visible||l.n===0||!(bit&held))continue;
      const dirty=l.rtDirty&&!(bit&vouched&&l.rt);
      
      if(l.pack===true){if(dirty)return true;continue;}
      if(dirty||l.isoWay!==this._isoWay(l))return true;
    }
    return false;
  }
  


  _patchOut(D,layers,from){
    const PW=D.patch,gl=this.gl,g=this.glc,w=g.width,h=g.height,t0=performance.now(),m2=D.ms[2],m3=D.ms[3];
    this._patchCanvas(D);
    const n=PW.n,R=PW.rect;
    if(!PW.late){
      if(n>0){
        this._patchStrip(PW);
        const RW=PW.readW,used=PW.usedH;
        

        this._patchBufs(PW,RW*used*4,PW.stripW*Math.max(used,PW.rt.source.pixelHeight)*4);
        gl.readPixels(0,0,RW,used,gl.RGBA,gl.UNSIGNED_BYTE,PW.px8);
        D.reads++;D.patchPx+=PW.px;D.readPx+=RW*used;
      }
      PW.readMask=n>0?PW.mask:0;PW.readVec=n>0?PW.vec:0;PW.readPrint.set(PW.print);if(n===0)PW.readPrint.fill(0);
      this._patchPut(D,PW,n,R,PW.slot,PW.readW);
    }else{
      




      if(PW.fresh||!PW.same()){
        if(n>0){
          this._patchStrip(PW);
          const RW=PW.readW,used=PW.usedH,bytes=RW*used*4;
          if(!PW.pbo){PW.pbo=gl.createBuffer();PW.pboBytes=0;}
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER,PW.pbo);
          try{
            
            const cap=Math.max(bytes,PW.stripW*PW.rt.source.pixelHeight*4);
            if(PW.pboBytes!==cap){PW.pboBytes=cap;gl.bufferData(gl.PIXEL_PACK_BUFFER,cap,gl.STREAM_READ);}
            gl.readPixels(0,0,RW,used,gl.RGBA,gl.UNSIGNED_BYTE,0);
          }finally{gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);}
          gl.flush();
          PW.pendRect.set(R.subarray(0,4*n));PW.pendSlot.set(PW.slot.subarray(0,2*n));PW.pendW=RW;PW.pendH=used;
          PW.pendN=n;PW.pend=true;
          D.reads++;D.patchPx+=PW.px;D.readPx+=RW*used;PW.readMask=PW.mask;PW.readVec=PW.vec;PW.readPrint.set(PW.print);
          this.invalidate();
        }else{PW.readMask=0;PW.readVec=0;PW.readPrint.fill(0);if(PW.builtN>0)this._patchPut(D,PW,0,R,PW.slot,PW.readW);}
      }
      
      const on=PW.builtN>0||PW.pend;
      if(D.shown!==on){D.shown=on;this._show(this.shown);}
    }
    D.ms[1]+=performance.now()-t0-(D.ms[2]-m2)-(D.ms[3]-m3);
    PW.stale=false;
    D.bytes=w*h*4;
  }
  
  _patchCanvas(D){
    const PW=D.patch,g=this.glc,c=D.el,w=g.width,h=g.height;
    if(c.width!==w||c.height!==h){c.width=w;c.height=h;PW.builtN=0;PW.whole=false;PW.pend=false;}
    if(PW.whole){const x=D.ctx;x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);PW.whole=false;PW.builtN=0;}
  }
  



  _patchIn(D){
    const PW=D.patch,gl=this.gl,t0=performance.now(),m2=D.ms[2],m3=D.ms[3];
    this._patchCanvas(D);
    if(!PW.pend)return;
    const pn=PW.pendN,bytes=PW.pendW*PW.pendH*4;
    this._patchBufs(PW,bytes,PW.pboBytes);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,PW.pbo);
    try{gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,PW.px8,0,bytes);}finally{gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);}
    this._patchPut(D,PW,pn,PW.pendRect,PW.pendSlot,PW.pendW);
    PW.pend=false;D.lates++;
    D.ms[1]+=performance.now()-t0-(D.ms[2]-m2)-(D.ms[3]-m3);
  }
  
  _patchStrip(PW){
    const P=this.P,W=PW.stripW,need=PW.needH;
    const tall=Math.max(need,Math.min(Math.ceil(need/DECK_STRIP_ROWS)*DECK_STRIP_ROWS,Math.floor(PW.cap/W/16)*16));
    if(!PW.rt){PW.rt=P.RenderTexture.create({width:W,height:tall,resolution:1,antialias:false});PW.slackN=0;PW.slackMost=0;PW.px8=null;}
    else{
      const cw=PW.rt.source.pixelWidth,ch=PW.rt.source.pixelHeight;
      let th=ch;
      if(need>PW.slackMost)PW.slackMost=need;
      if(cw!==W||ch<need)th=tall;
      else if(++PW.slackN>=DECK_STRIP_SLACK){th=Math.min(ch,Math.ceil(PW.slackMost/DECK_STRIP_ROWS)*DECK_STRIP_ROWS);PW.slackN=0;PW.slackMost=0;}
      if(cw!==W||th!==ch){PW.rt.resize(W,th,1);PW.slackN=0;PW.slackMost=0;PW.px8=null;}
    }
    PW.fitStrip(PW.rt.source.pixelHeight);
    if(!PW.root3){
      const draw=new P.RenderContainer({render:r=>this._drawStrip(r)});
      PW.root3=new P.Container();PW.root3.addChild(draw);
    }
    this.fc.targets++;
    this.renderer.render({container:PW.root3,target:PW.rt,clear:true,clearColor:DECK_CLEAR});
    this.renderer.renderTarget.bind({target:PW.rt,clear:false});
  }
  
  _patchBufs(PW,bytes,room){
    if(PW.px8&&PW.px8.length>=bytes)return;
    const cap=Math.max(bytes,room|0);
    PW.px8=new Uint8Array(cap);PW.px32=new Uint32Array(PW.px8.buffer);
    PW.out8=new Uint8ClampedArray(cap);PW.out32=new Uint32Array(PW.out8.buffer);
  }
  

  _patchPut(D,PW,n,R,S,RW){
    const x=D.ctx,B=PW.built,I=PW.ink,L=PW.wasInk;
    if(n===0&&PW.builtN===0)return;
    const t1=performance.now();
    



    const I32=PW.px32,O32=PW.out32,O8=PW.out8,T=n?deckStraight():null,A=PW.outAt;
    let off=0,pv=0,po=0;
    for(let i=0;i<n;i++){
      const k=4*i,base=S[2*i+1]*RW+S[2*i];
      A[i]=off;
      deckInk(I32,base,RW,R,k,I);
      if(I[k]===I[k+2])continue;
      const left=I[k]-R[k],top=I[k+1]-R[k+1],right=I[k+2]-R[k],bottom=I[k+3]-R[k+1];
      for(let row=top;row<bottom;row++){
        let s=base+row*RW+left;
        for(const e=s+right-left;s<e;s++){
          const v=I32[s];
          if(v!==pv){
            const a=v>>>24;
            if(a===255)po=v;
            else if(a===0)po=0;
            else{const t=a<<8;po=((a<<24)|(T[t|((v>>>16)&255)]<<16)|(T[t|((v>>>8)&255)]<<8)|T[t|(v&255)])>>>0;}
            pv=v;
          }
          O32[off++]=po;
        }
      }
    }
    A[n]=off;
    const t2=performance.now();
    

    for(let i=0;i<PW.builtN;i++){
      const a=4*i;
      if(L[a]===L[a+2])continue;
      let again=false;
      for(let q=0;q<n&&!again;q++){const b=4*q;again=I[b]===L[a]&&I[b+1]===L[a+1]&&I[b+2]===L[a+2]&&I[b+3]===L[a+3];}
      if(!again)x.clearRect(L[a],L[a+1],L[a+2]-L[a],L[a+3]-L[a+1]);
    }
    PW.builtN=0;
    

    for(let i=0;i<n;i++){
      if(A[i]===A[i+1])continue;
      const x0=I[4*i],y0=I[4*i+1];
      x.putImageData(new ImageData(O8.subarray(4*A[i],4*A[i+1]),I[4*i+2]-x0,I[4*i+3]-y0),x0,y0);
      D.patches++;
    }
    PW.wasInk=I;PW.ink=L;
    B.set(R.subarray(0,4*n));PW.builtN=n;
    D.ms[2]+=t2-t1;D.ms[3]+=performance.now()-t2;
  }
  







  _deckPieces(l,p,PW){
    const B=PW.built,bn=PW.builtN,cells=l.isoN>0&&l.isoWay,n0=cells?l.isoN:1,R=l.isoRects,I=l.iso;
    let out=0;
    for(let q=0;q<n0;q++){
      let a0,a1,a2,a3;
      if(cells){a0=p.dx+R[4*q];a1=p.dy+R[4*q+1];a2=p.dx+R[4*q+2];a3=p.dy+R[4*q+3];}
      else{a0=p.dx+I[0];a1=p.dy+I[1];a2=a0+I[2];a3=a1+I[3];}
      let W=this.pieceA,N=this.pieceB,wn=1;
      W[0]=a0;W[1]=a1;W[2]=a2;W[3]=a3;
      for(let b=0;b<bn&&wn>0;b++){
        const b0=B[4*b],b1=B[4*b+1],b2=B[4*b+2],b3=B[4*b+3];
        if(b0>=a2||b2<=a0||b1>=a3||b3<=a1)continue;
        

        if(16*wn>N.length){
          const g=new Int32Array(Math.max(32*wn,2*N.length)),h=new Int32Array(g.length);
          h.set(W.subarray(0,4*wn));
          if(W===this.pieceA){this.pieceA=h;this.pieceB=g;}else{this.pieceB=h;this.pieceA=g;}
          W=h;N=g;
        }
        let nn=0;
        for(let k=0;k<wn;k++){
          const c0=W[4*k],c1=W[4*k+1],c2=W[4*k+2],c3=W[4*k+3];
          if(b0>=c2||b2<=c0||b1>=c3||b3<=c1){N[4*nn]=c0;N[4*nn+1]=c1;N[4*nn+2]=c2;N[4*nn+3]=c3;nn++;continue;}
          const y0=b1>c1?b1:c1,y1=b3<c3?b3:c3;
          if(b1>c1){N[4*nn]=c0;N[4*nn+1]=c1;N[4*nn+2]=c2;N[4*nn+3]=b1;nn++;}
          if(b3<c3){N[4*nn]=c0;N[4*nn+1]=b3;N[4*nn+2]=c2;N[4*nn+3]=c3;nn++;}
          if(b0>c0){N[4*nn]=c0;N[4*nn+1]=y0;N[4*nn+2]=b0;N[4*nn+3]=y1;nn++;}
          if(b2<c2){N[4*nn]=b2;N[4*nn+1]=y0;N[4*nn+2]=c2;N[4*nn+3]=y1;nn++;}
        }
        const t=W;W=N;N=t;wn=nn;
      }
      if(4*(out+wn)>this.pieces.length){const g=new Int32Array(Math.max(8*(out+wn),2*this.pieces.length));g.set(this.pieces.subarray(0,4*out));this.pieces=g;}
      this.pieces.set(W.subarray(0,4*wn),4*out);out+=wn;
    }
    return out;
  }
  

  _patchFrame(D,layers,from,shown){
    try{this._patchOut(D,layers,from);D.patch.last=1;return false;}
    catch(error){
      this._patchDrop(D,error);D.shown=false;this._show(shown);
      for(let i=from;i<layers.length;i++){const l=layers[i];if(l.place.visible&&l.n>0&&l.rtDirty){try{this._isolate(l);}catch(_){}}}
      return true;
    }
  }
  
  _stripRest(PW){
    const t=PW.rt;
    if(!t||++PW.slackN<DECK_STRIP_SLACK)return;
    const th=Math.ceil(PW.slackMost/DECK_STRIP_ROWS)*DECK_STRIP_ROWS;
    PW.slackN=0;PW.slackMost=0;
    if(th>0){
      if(th<t.source.pixelHeight){t.resize(t.source.pixelWidth,th,1);PW.px8=null;PW.px32=null;PW.out8=null;PW.out32=null;PW.bufFree();}
    }else{
      PW.rt=null;PW.px8=null;PW.px32=null;PW.out8=null;PW.out32=null;PW.bufFree();
      this.unbind(t.source);try{t.destroy(true);}catch(_){}
    }
  }
  

  _drawStrip(r){
    const D=this.deck,PW=D&&D.patch;if(!PW)return;
    const gl=this.gl,layers=this.layers,n=PW.n,R=PW.rect,S=PW.slot,V=this.compVerts,U=this.compU32,lay=this._lay(0);
    this.local.uniforms.uScale=1;
    gl.enable(gl.SCISSOR_TEST);
    try{
      for(let i=PW.from;i<layers.length;i++){
        const l=layers[i],p=l.place;
        if(l.pack===true){
          

          if(!p.visible||l.n===0||!l.rt||!(l.packN>0))continue;
          const K=l.pkBox;
          for(let q=0;q<n;q++){
            const x0=R[4*q],y0=R[4*q+1],x1=R[4*q+2],y1=R[4*q+3];
            if(x0>=p.dx+K[2]||x1<=p.dx+K[0]||y0>=p.dy+K[3]||y1<=p.dy+K[1])continue;
            this.local.uniforms.uTransformMatrix.set(1,0,0,1,p.dx-x0+S[2*q],p.dy-y0+S[2*q+1]);
            gl.scissor(S[2*q],S[2*q+1],x1-x0,y1-y0);
            this._batches(r,l,l.layFrom,l.bn);
          }
          continue;
        }
        if(!p.visible||l.n===0||!l.rt||!l.iso||l.isoNone)continue;
        const [x,y,w,h]=l.iso,rw=l.rt.width,rh=l.rt.height,lx=p.dx+x,ly=p.dy+y;
        let laid=false;
        for(let q=0;q<n;q++){
          const x0=R[4*q],y0=R[4*q+1],x1=R[4*q+2],y1=R[4*q+3];
          if(x0>=lx+w||x1<=lx||y0>=ly+h||y1<=ly)continue;
          if(!laid){
            plainQuad(V,U,[x,y,0,0,x+w,y,w/rw,0,x+w,y+h,w/rw,h/rh,x,y+h,0,h/rh],packAlpha(p.opacity),[0.5/rw,0.5/rh,(w-0.5)/rw,(h-0.5)/rh]);
            this.compVbuf.update(4*VERT_BYTES);
            this._bind(l.rt.source,lay);
            this.state.blendMode='normal';
            lay.groups[100]=r.globalUniforms.bindGroup;
            laid=true;
          }
          this.local.uniforms.uTransformMatrix.set(1,0,0,1,p.dx-x0+S[2*q],p.dy-y0+S[2*q+1]);
          gl.scissor(S[2*q],S[2*q+1],x1-x0,y1-y0);
          r.encoder.draw({geometry:this.compGeom,shader:lay,state:this.state,size:6,start:0});
          this.fc.draws++;if(lay!==this.shader)this.stats.layCopy++;
        }
      }
    }finally{gl.disable(gl.SCISSOR_TEST);}
  }
  

  _patchDrop(D,error){
    const PW=D.patch;
    if(!PW)return;
    const e=new Error('deck_patch: '+String(error&&error.message||error));e.code='deck_patch';
    this._fault(e);
    D.dropped=true;D.path='copy';D.patch=null;
    try{PW.empty();}catch(_){}
    try{D.ctx.globalCompositeOperation='source-over';D.ctx.clearRect(0,0,D.el.width,D.el.height);}catch(_){}
    this.dirty=true;this.invalidate();
  }
  







  _unpark(){
    const p=this.parked;this.parked=null;
    if(!p||this.devW>0||!this.canvas)return;
    let w=NaN,h=NaN;try{const cs=getComputedStyle(this.canvas);w=parseFloat(cs.width);h=parseFloat(cs.height);}catch(_){w=h=NaN;}
    const dpr=globalThis.devicePixelRatio||1,near=0.5/dpr;
    if(dpr===p.dpr&&Math.abs(w-p.cssW)<near&&Math.abs(h-p.cssH)<near){this._size(p.cssW,p.cssH,p.devW,p.devH,p.dpr);return;}
    this._watch();
  }
  
  unbind(source){
    if(!source||!this.shaders)return;
    for(const sh of this.shaders)if(sh.resources.uTexture===source)sh.resources.uTexture=this.white;
  }
  _dropLow(){const t=this.lowRT;if(!t)return;this.lowRT=null;this.unbind(t.source);try{t.destroy(true);}catch(_){}}
  


  _bottomOld(){
    const B=this.bottom;
    if(!(B.k>0))return;
    
    B.need=B.used<BOTTOM_PAYS?Math.min(BOTTOM_NEED_MAX,B.need*2):BOTTOM_STILL;
    B.k=0;B.layers.length=0;B.stamps.length=0;this.stats.bottomOld++;
  }
  _bottomDrop(){
    const B=this.bottom,t=B.rt;
    B.k=0;B.layers.length=0;B.stamps.length=0;
    if(!t)return;
    B.rt=null;this.unbind(t.source);try{t.destroy(true);}catch(_){}
  }
  
  _bottomCover(l){
    const p=l.place;
    if(!p.visible||l.n===0)return 0;
    if(l.pack===true)return this._pkCover(l)*this._k2(p,1);
    if(l.isolated||p.opacity<1)return l.iso&&!l.isoNone?l.iso[2]*l.iso[3]*this._k2(p,1):0;
    return (l.cover||0)*this._k2(p,1);
  }
  

  _figuresAt(layers,from){
    for(let i=0;i<from;i++)if(figuresLayer(layers[i]))return i;
    return from;
  }
  

  _bottomPlan(layers,from){
    const B=this.bottom,n=this.lowN;
    for(let i=0;i<from;i++){const l=layers[i];if(l.stampSeen!==l.stamp){l.stampSeen=l.stamp;l.stillAt=n;}}
    if(!this.bottomOk||BOTTOM_FORCE==='off'||!(from>0)||this.scale<1){if(B.rt)this._bottomDrop();return 0;}
    const view=this.renderer.view,root=view&&view.texture?view.texture.source:null;
    if(!root)return 0;
    
    let good=B.k>0&&B.rt!==null&&B.k<=from&&B.bg===this.background&&B.epoch===this.stats.restored
      &&B.rt.source.pixelWidth===root.pixelWidth&&B.rt.source.pixelHeight===root.pixelHeight&&B.rt.source._resolution===root._resolution;
    if(good)for(let i=0;i<B.k;i++)if(layers[i]!==B.layers[i]||layers[i].stamp!==B.stamps[i]){good=false;break;}
    if(B.k>0&&!good)this._bottomOld();
    if(n<B.hold)return 0;
    
    let k=0,cover=0,grown=0;
    for(;k<from;k++){
      const l=layers[k],still=n-l.stillAt;
      if(still<B.need||l.short===true)break;
      if(good&&k>=B.k){if(still<BOTTOM_GROW)break;grown+=this._bottomCover(l);}
      cover+=this._bottomCover(l);
    }
    const px=root.pixelWidth*root.pixelHeight;
    if(good&&(k<=B.k||!(grown>0.05*px)))return B.k;
    if(k===0||cover<BOTTOM_MIN*px)return good?B.k:0;
    return this._bottomMake(layers,k,root,cover)?k:(good?B.k:0);
  }
  


  _bottomMake(layers,k,root,cover){
    const B=this.bottom,P=this.P;
    try{
      if(B.rt&&(B.rt.source.pixelWidth!==root.pixelWidth||B.rt.source.pixelHeight!==root.pixelHeight||B.rt.source._resolution!==root._resolution))this._bottomDrop();
      if(!B.rt){
        B.rt=P.RenderTexture.create({width:root.width,height:root.height,resolution:root._resolution,antialias:false});
        

        B.rt.resize(root.width,root.height,root._resolution);
        const st=B.rt.source.style;st.scaleMode='nearest';st.addressMode='clamp-to-edge';st.update();
      }
      const t=B.rt.source;
      if(t.pixelWidth!==root.pixelWidth||t.pixelHeight!==root.pixelHeight||t._resolution!==root._resolution||t.width!==root.width||t.height!==root.height){
        this._bottomDrop();this.bottomOk=false;this.stats.bottomNo++;return false;
      }
      B.k=0;B.layers.length=0;B.stamps.length=0;B.used=0;
      this.passFrom=0;this.passTo=k;this.passScale=1;this.passLow=false;this.passBottom=false;this.fc.targets++;
      this.renderer.render({container:this.scene,target:B.rt,clear:true,clearColor:this.renderer.background.colorRgba,flipY:true});
      for(let i=0;i<k;i++){B.layers.push(layers[i]);B.stamps.push(layers[i].stamp);}
      B.k=k;B.bg=this.background;B.epoch=this.stats.restored;B.cover=cover;this.stats.bottomMade++;
      return true;
    }catch(error){
      this._fault(error);this._bottomDrop();this.bottomOk=false;this.stats.bottomNo++;
      return false;
    }
  }
  layersChanged(){this.orderDirty=true;this.placementChanged();}
  placementChanged(){this.dirty=true;this.invalidate();}
  
  add(task){this.tasks.push(task);this.invalidate();return ()=>{const i=this.tasks.indexOf(task);if(i>=0)this.tasks.splice(i,1);};}
  



  recordView(view,state){
    if(this.recordingView)return view.frame(state);
    this.recordingView=true;
    try{return view.frame(state);}
    finally{
      this.recordingView=false;
      if(this.paintQueued){this.paintQueued=false;this.invalidate('recheck');}
    }
  }
  













  invalidate(kind){
    if(this.raf||!this._runnable())return;
    const now=performance.now();
    if(this._writerOn(now)){
      if(!(this.askedAt>this.last))this.askedAt=now;
      this._writerWatch(now);
      if(kind==='command'&&this.recordingView&&this.writerTimer&&this.askedAt>this.last)this.paintQueued=true;
      return;
    }
    
    if(kind!=='recheck'||!(this.askedAt>this.last))this.askedAt=now;
    this.raf=requestAnimationFrame(this._tick);
  }
  _writerOn(now){
    if(!(this.presentAt>=0)||now<this.presentAt)return false;
    return now-this.presentAt<this.writerHold;
  }
  _writerWatch(now){
    if(this.writerTimer)return;
    this.writerTimer=setTimeout(this._writerLate,Math.max(1,Math.ceil(this.writerHold-(now-this.presentAt))));
  }
  _writerLate(){
    this.writerTimer=0;
    if(this.raf||!this._runnable())return;
    const now=performance.now();
    if(this._writerOn(now)){this._writerWatch(now);return;}
    this.askedAt=now;this.raf=requestAnimationFrame(this._tick);
  }
  


  _runnable(){
    if(!this.renderer||!this.active||this.lost||this.fallen||this.faultHeld||document.visibilityState==='hidden')return false;
    
    if(this.away&&this._held())return false;
    return this.tasks.length>0||this.dirty||this._anyChanged()||this._lateDue();
  }
  
  _lateDue(){const D=this.deck,PW=D&&D.patch;return !!PW&&PW.pend===true&&D.path==='patch';}
  _anyChanged(){for(const l of this.active?.layers||[])if(l.changed)return true;const ms=this.nowMs>0?this.nowMs:performance.now();return !!this.abilities?.pending||this._celWants(ms)||this._showWants(ms)||this._trickWants(ms)||this.stPlay!==null;}
  
  _trickWants(ms){return this.tl!==null&&!!this.active?.trickOn&&this.tl.wants(ms);}
  
  _showWants(ms){return this.showL!==null&&!!this.active?.showOn&&this.showL.wants(ms,this.active);}
  
  _celWants(ms){return this.cel!==null&&!!this.active?.celebrations&&this.cel.wants(ms);}
  _visible(){
    
    

    const H=this.faultHeld,R=this.restoreRetry;
    if(document.visibilityState==='hidden'){if(this.raf){cancelAnimationFrame(this.raf);this.raf=0;}clearTimeout(this.lostTimer);this.lostTimer=0;
      if(R){clearTimeout(R.timer);R.timer=0;}
      if(H){clearTimeout(H.timer);H.timer=0;}}
    else{
      if(H&&!H.timer)H.timer=setTimeout(()=>this._faultDecide(),this.waitFaultMs);
      if(this.lost&&this.active&&!this.fallen&&!this.lostTimer)this._armGiveUp();
      if(R&&!R.timer)R.resume();
      this.next=0;this.last=-1;this.dirty=true;this.invalidate();
    }
  }
  _tick(now){
    this.raf=0;
    if(!this._runnable())return;
    
    const pn=performance.now();
    if(this._writerOn(pn)){if(!(this.askedAt>this.last))this.askedAt=pn;this._writerWatch(pn);return;}
    const p=pace(this.next,now,this.paceMs);
    if(!p.run){this.raf=requestAnimationFrame(this._tick);return;}
    this.next=p.next;
    const gap=this._frameAt(now);
    for(const task of this.tasks.slice()){try{task(now,gap);}catch(error){this._fault(error);}}
    try{this._render(false,true);}catch(error){if(this._threw(error,true))this.fallBack('fault');}
    if(this._runnable()&&!this.raf){this.askedAt=now;this.raf=requestAnimationFrame(this._tick);}
  }
  


  _frameAt(now){
    if(this.last>=0&&now<=this.last)return 0;
    const gap=this.last<0?0:now-this.last;
    if(this.last>=0&&this.askedAt>=0&&this.askedAt-this.last<=1.5*(this.paceMs>FRAME_MS?this.paceMs:FRAME_MS)){
      this._gap(gap);
      
      if(gap>0)this.stRoomMs=this.stRoomMs>0?this.stRoomMs+(gap-this.stRoomMs)*Math.min(1,gap/STORM_ROOM_MS):gap;
    }
    

    if(this.stWaiting&&this.active&&this._stormCanPrepare())this._stormGpuStart(0);
    this.last=now;this.nowMs=now;this.frame++;this.stats.frames++;
    if(gap>this.stats.longest&&this.stats.frames>60)this.stats.longest=gap;
    return gap;
  }
  





  present(T){
    

    if(typeof T==='number')this.paceMs=T>0&&T<1000?T:0;
    let now=performance.now();
    

    const pn=now;
    try{const t=document.timeline?.currentTime;if(typeof t==='number'&&t>0&&t<=now)now=t;}catch(_){}
    if(now>this.presentFt){if(this.presentFt>=0)this.presentGap=now-this.presentFt;this.presentFt=now;}
    this.presentAt=pn;
    this.writerHold=Math.min(WRITER_HOLD_MAX_MS,Math.max(WRITER_HOLD_MIN_MS,WRITER_HOLD_GAPS*this.presentGap));
    if(this.raf){cancelAnimationFrame(this.raf);this.raf=0;}
    

    if(!this._runnable())return false;
    const p=pace(this.next,now,this.paceMs);if(p.run)this.next=p.next;
    


    const opens=this.last<0||now>this.last,gap=this._frameAt(now);
    this.presentFrame=this.frame;
    if(opens)for(const task of this.tasks.slice()){try{task(now,gap);}catch(error){this._fault(error);}}
    
    let drawn=false;
    if(opens||this.dirty||this._anyChanged()||this._lateDue())try{drawn=this._render()===true;}catch(error){if(this._threw(error,true))this.fallBack('fault');}
    

    const ended=performance.now(),slow=ended-pn>=WRITER_HOLD_MIN_MS;
    if(slow){
      this.writerHold=Math.max(this.writerHold,ended-pn+WRITER_HOLD_MIN_MS);
      if(this.raf){cancelAnimationFrame(this.raf);this.raf=0;}
      if(this.writerTimer){clearTimeout(this.writerTimer);this.writerTimer=0;}
    }
    

    if(this._runnable()){this.askedAt=now;this._writerWatch(slow?ended:pn);}
    return drawn;
  }
  
  renderNow(){try{this._render(true);}catch(error){if(!this._threw(error,true))return;if(this.active?.strict)throw error;this.fallBack('fault');}}
  





  _threw(error,fall){
    if(this._gone()){this.isoLayer=null;this.stats.lostThrows++;return false;}
    if(fall===true&&this._faultHold(error))return false;
    this._fault(error);return true;
  }
  












  _faultHold(error){
    if(!(this.waitFaultMs>0)||!this.active||this.active.strict||this.fallen||!this.renderer)return false;
    this.isoLayer=null;
    const H=this.faultHeld;
    if(H){if(error&&!H.error)H.error=error;return true;}
    this.faultHeld={error:error||null,timer:setTimeout(()=>this._faultDecide(),this.waitFaultMs)};
    this.stats.faultHolds++;
    if(this.raf){cancelAnimationFrame(this.raf);this.raf=0;}
    return true;
  }
  
  _faultDecide(){
    const H=this.faultHeld;
    if(!H)return;
    clearTimeout(H.timer);this.faultHeld=null;
    if(this.fallen)return;
    if(this._gone()){this.stats.lostThrows++;return;}
    if(H.error)this._fault(H.error);
    this.fallBack('fault');
  }
  _gap(ms){const s=this.stats,i=Math.min(GAP_BINS-1,Math.max(0,Math.round(ms)));s.gaps[i]++;if(ms>s.gapMax)s.gapMax=ms;}
  _render(force,tick){
    const surface=this.active;
    if(!surface||this.fallen||this.faultHeld||!this.renderer||this._gone())return false;
    

    if(this.away&&this._held())return false;
    

    if(!(this.devW>0&&this.devH>0))return false;
    this._measure(surface);
    const layers=this._ordered(surface);
    

    const D=this.deck&&surface.deckZ>0?this.deck:null;
    let from=layers.length;
    if(D)for(let i=0;i<layers.length;i++){const l=layers[i];if(l.el.isConnected&&l.place.z>=surface.deckZ){from=i;break;}}
    const now=this.nowMs>0?this.nowMs:performance.now(),cel=surface.celebrations?this.cel:null;
    



    const writer=tick===true&&this.presentFrame>=this.frame-2;
    
    let low=this.dirty||force===true,up=low;
    

    if(this.dirty||force===true){this._bottomOld();this.bottom.hold=this.lowN+this.bottom.need;}
    
    let upBits=up?0xffffffff:0;
    if(cel!==null&&!writer&&(cel.queue.length>0||this.celAt!==now&&cel.wants(now)))low=true;
    
    const show=surface.showOn&&surface.showTold&&!this.showOff?this.showL:null;
    if(show!==null&&!writer&&show.wants(now,surface))low=true;
    
    const trick=surface.trickOn&&!this.tlOff?this.tl:null,looking=trick!==null&&trick.wants(now);
    if(looking&&!writer)low=true;
    
    const abilities=this.abilities;
    if(abilities?.pending&&!writer)low=true;
    for(let i=0;i<layers.length;i++){const l=layers[i];if(l.changed||l.placeChanged){if(i<from)low=true;else{up=true;upBits|=deckBit(i,from);}}}
    

    if(!writer&&this._lateDue())low=true;
    

    const stP=this.stPlay,stDraw=stP!==null&&!writer&&this._stormFrame(stP,now);
    if(!low&&!up&&!stDraw)return false;
    


    let shown=false,upShown=false;
    for(let i=0;i<layers.length;i++){const l=layers[i];if(l.place.visible&&l.n>0){if(i<from)shown=true;else upShown=true;}}
    



    let stUp=false;
    if(stDraw){
      const wantUp=this.stPlay!==null?!!D&&D.path!=='patch':this.stWas==='up';
      if(wantUp&&D&&D.path!=='patch'&&upShown){up=true;stUp=true;}else low=true;
    }
    



    let PW=D&&D.path==='patch'?D.patch:null,patch=false,deckNew=false,redo=false;
    if(PW){
      if(shown&&upShown)patch=this._patchPlan(D,surface,layers,from);
      else if(shown){patch=true;PW.n=0;PW.px=0;PW.from=from;PW.why='';PW.mask=0;}
      else PW.why='bare';
      PW=D.patch;
      if(!PW){patch=false;low=true;up=true;}
    }
    


    for(let i=0;i<layers.length;i++){
      const l=layers[i];
      if(!l.place.visible||l.n===0)continue;
      const over=patch&&i>=from,want=this._packWant(l,over),fn=want&&over?PW.n:0,fr=fn>0?PW.rect:null;
      if(!l.changed&&l.built&&(want!==l.packWas||(want&&l.pkForceDiffers(fr,fn)))){l.changed=true;if(i<from)low=true;else{up=true;upBits|=deckBit(i,from);}}
      l.packNext=want;l.pkForceR=fr;l.pkForceN=fn;
    }
    


    const M=this.masks,G=this.grads;
    for(let pass=0;;pass++){
      for(const l of layers){
        l.placeChanged=false;
        if(l.changed||!l.built||((l.short||(l.usesMask&&l.maskEpoch!==M.epoch)||(l.usesGrad&&l.gradEpoch!==G.epoch))&&l.el.isConnected))l.build(this.frame);
      }
      if(!(M.overflow||G.overflow))break;
      if(pass>=4){this.stats.skipped++;this.skippedBy['atlas(full)']=(this.skippedBy['atlas(full)']||0)+1;M.overflow=G.overflow=false;break;}
      const src=M.src;
      M.settle(pass);G.settle();
      if(M.src!==src){
        
        this.unbind(src);
        this.shaders[V_MASK].resources.uMask=M.src;
        try{src.destroy();}catch(_){}
      }
    }
    M.flush();G.flush();
    


    if(PW){
      if(patch){
        
        const held=(PW.mask|PW.readMask)>>>0;
        
        const printNew=PW.n>0?PW.print[0]!==PW.readPrint[0]||PW.print[1]!==PW.readPrint[1]:PW.readPrint[0]!==0||PW.readPrint[1]!==0;
        const vouched=(upBits&~(PW.vec|PW.readVec))>>>0;
        PW.fresh=printNew||(upBits&(PW.vec|PW.readVec))!==0||PW.stale||PW.last!==1||this._patchOld(layers,from,held,vouched);
        deckNew=PW.fresh||!PW.same()||PW.pend;
        if(up||deckNew)low=true;
      }else if(upShown&&PW.last!==2){low=true;up=true;}
    }
    if(PW&&!patch)PW.pend=false;
    if(D)D.shown=patch?PW.n>0||(PW.late&&(PW.builtN>0||PW.pend)):upShown;
    this._show(shown);
    if(!shown&&!upShown){this.dirty=false;if(this.away)this._back();return false;}
    

    const drawUp=!patch&&!!D&&up&&upShown,drawLow=shown&&(low||(drawUp&&!this.out));
    if(!drawUp&&!drawLow){this.dirty=false;return false;}
    const F=this.fc;F.draws=0;F.binds=0;F.targets=0;F.cover=0;this.lastSrc=null;
    




    

    if(patch&&PW.pend){
      try{this._patchIn(D);}
      catch(error){this._patchDrop(D,error);return this._render(true,tick);}
    }
    const count=layers.length,first=patch&&deckNew?from:0;
    let read=!(patch&&deckNew);
    for(let k=0;k<count;k++){
      if(!read&&k===count-first){read=true;redo=this._patchFrame(D,layers,from,shown);}
      const i=k<count-first?k+first:k-(count-first),l=layers[i];
      if(!l.place.visible||l.n===0)continue;
      

      const over=patch&&i>=from,pk=l.pack===true;
      

      const iso=pk?l.packN>0:l.isolated||l.place.opacity<1||over;
      
      if(iso)l.rtAt=this.renders;
      

      if(!(over?deckNew||up:i<from?drawLow:drawUp))continue;
      if(pk){if(l.rtDirty||(iso&&!l.rt))this._isolate(l);}
      else if(iso&&(l.rtDirty||!l.rt||l.isoWay!==this._isoWay(l)))this._isolate(l);
    }
    if(!read)redo=this._patchFrame(D,layers,from,shown);
    if(patch&&D.patch&&!(deckNew&&D.patch.n>0))this._stripRest(D.patch);
    if(drawUp){
      this.passFrom=from;this.passTo=layers.length;this.passScale=1;this.passLow=false;
      
      if(stUp){const p=this.stPlay;if(p!==null&&p.form==='webgl'&&this.stL&&this.stL.begin(p,Math.max(0,(now-p.t0)/1000),p.half===true)){this.passStorm=true;this.stWas='up';}}
      try{this.renderer.render({container:this.scene,clear:true,clearColor:DECK_CLEAR});}
      finally{this.passStorm=false;}
      this._deckOut(D);
    }
    

    const showing=drawLow&&show!==null&&show.begin(now,surface,this.renderer.screen.width,this.renderer.screen.height);
    this.passBeams=showing&&show.under()?1:0;
    

    let cut=0;
    if(drawLow&&this.scale<1){
      cut=from;
      for(let i=0;i<from;i++){const l=layers[i];if(l.crisp&&l.place.visible&&l.n>0){cut=i;break;}}
      if(cut>0){
        const P=this.P,w=this.renderer.screen.width,h=this.renderer.screen.height,res=this.dpr*this.scale;
        const pw=Math.max(1,Math.round(w*res)),ph=Math.max(1,Math.round(h*res));
        



        if(!this.lowRT)this.lowRT=P.RenderTexture.create({width:pw,height:ph,resolution:1,antialias:false});
        else if(this.lowRT.source.pixelWidth!==pw||this.lowRT.source.pixelHeight!==ph)this.lowRT.resize(pw,ph,1);
        this.passFx=pw/w;this.passFy=ph/h;this.passRT=true;
        this.passFrom=0;this.passTo=cut;this.passScale=this.scale;this.passLow=false;F.targets++;
        try{this.renderer.render({container:this.scene,target:this.lowRT,clear:true,clearColor:this.background});}
        finally{this.passFx=1;this.passFy=1;this.passRT=false;}
      }
    }
    if(drawLow){
      


      const hasAbilities=!!abilities?.active;
      const keep=this._bottomPlan(layers,cut>0?0:this.passBeams===1||hasAbilities?this._figuresAt(layers,from):from);
      this.passAbilities=hasAbilities;
      this.passFrom=cut;this.passTo=from;this.passScale=1;this.passLow=cut>0;this.passIso=patch?from:Infinity;
      this.passHoles=patch&&D&&D.patch?D.patch:null;
      



      


      if(showing)this.passShow=true;
      
      if(trick!==null){trick.begin(now,this.dpr);this.passTrick=true;
        

        if(trick.halfN>0)try{trick.halfDraw(this.renderer,this.devW,this.devH);}catch(error){trick.halfOn=false;trick.halfOff=true;this._fault(error);}
      
      if(trick.frostN>0)try{trick.frostBake(this.renderer);}catch(error){trick.frostFail();this._fault(error);}}
      

      if(!stUp){const p=this.stPlay;if(p!==null&&p.form==='webgl'&&this.stL&&this.stL.begin(p,Math.max(0,(now-p.t0)/1000),p.half===true)){this.passStorm=true;this.stWas='low';}}
      let ko=null;
      if(cel){
        this.passCel=true;this.celAt=now;
        ko=cel.begin(now,this.renderer.screen.width,this.renderer.screen.height,this.devW,this.devH);
      }
      if(ko){
        this.passFx=ko.source.pixelWidth/this.renderer.screen.width;this.passFy=ko.source.pixelHeight/this.renderer.screen.height;F.targets++;
        this.passRT=true;
        try{this.renderer.render({container:this.scene,target:ko,clear:true,clearColor:this.background});}
        finally{this.passFx=1;this.passFy=1;this.passRT=false;}
        cel.end();
        

        if(patch&&upShown){
          this.passAbilities=false;this.passCel=false;this.passShow=false;this.passBeams=0;this.passStorm=false;this.passLow=false;this.passFrom=from;this.passTo=layers.length;
          this.renderer.render({container:this.scene,target:this.renderer.view.renderTarget,clear:false});
        }
      }else{
        
        this.passDeck=patch&&upShown?from:-1;
        if(keep>0){this.passFrom=keep;this.passBottom=true;}
        
        if(looking&&cut===0&&!this.passAbilities)this._keepPlan(layers,from);
        try{this.renderer.render({container:this.scene,clear:true});}
        finally{this.passDeck=-1;this.passBottom=false;this.passKeepR=0;this.passKeepC=-1;this.passKeepB=0;this.passKeepBC=-1;this.passRectsB=null;this.passClip=null;}
      }
      this.passCel=false;this.passShow=false;this.passBeams=0;this.passTrick=false;this.passStorm=false;
      this.passAbilities=false;abilities?.presented();
      if(this.out)this._lowOut();
      if(D)D.lows++;
      this.lowN++;
    }
    this.passFrom=0;this.passTo=Infinity;this.passScale=1;this.passLow=false;this.passCel=false;this.passShow=false;this.passBeams=0;this.passTrick=false;this.passStorm=false;this.passIso=Infinity;this.passDeck=-1;this.passHoles=null;
    this.dirty=redo;this.renders++;this.stats.renders++;
    {const s=this.stats,px=Math.max(1,(this.canvas?.width|0)*(this.canvas?.height|0));
      s.draws+=F.draws;s.binds+=F.binds;s.targets+=F.targets;s.overdraw+=F.cover/px;}
    this._isoIdle();
    if((this.keep.rt||this.keep.rtB)&&!(performance.now()-this.keep.seen<TL_KEEP_IDLE_MS))this._keepDrop();
    this.textures.rendered();
    

    if(this.away)this._back();
    return true;
  }
  


  _measure(surface){
    const host=surface.host,canvas=this.canvas;
    if(host&&canvas&&host.isConnected){
      



      const root=canvas.parentNode;
      if(root!==surface.measuredRoot){surface.measuredRoot=root;surface.rootBox=!!root&&root.nodeType===1&&getComputedStyle(root).position!=='static';}
      








      




      const cr=canvas.getBoundingClientRect();
      if(cr.width>0&&cr.height>0){
        let z=1;
        if(this.cssW>0&&this.cssH>0){const zw=cr.width/this.cssW,zh=cr.height/this.cssH;if(Math.abs(zw-1)>ZOOM_EPS&&Math.abs(zw-zh)<=ZOOM_EPS*zw)z=zw;}
        let cx,cy;
        if(surface.rootBox){const rr=root.getBoundingClientRect();cx=rr.left+(root.clientLeft||0)*z-(root.scrollLeft||0)*z;cy=rr.top+(root.clientTop||0)*z-(root.scrollTop||0)*z;}
        else{cx=cr.left;cy=cr.top;}
        const hr=host.getBoundingClientRect();
        let hx=(hr.left-cx)/z+(host.clientLeft||0),hy=(hr.top-cy)/z+(host.clientTop||0);
        if(z!==1){hx=Math.round(hx*64)/64;hy=Math.round(hy*64)/64;cx=0;cy=0;}
        if(z>0&&Number.isFinite(z)&&Number.isFinite(hx)&&Number.isFinite(hy)&&Number.isFinite(cx)&&Number.isFinite(cy)){
          surface.zoom=z;
          if(hx!==surface.hostX||hy!==surface.hostY||cx!==surface.stageX||cy!==surface.stageY){
            surface.hostX=hx;surface.hostY=hy;surface.stageX=cx;surface.stageY=cy;for(const l of surface.layers)l.css.left=null;
          }
        }
      }
    }
    const k=this.dpr||1;
    if(k!==surface.snapK){surface.snapK=k;for(const l of surface.layers)l.css.left=null;}
    



    const ox=surface.stageX,oy=surface.stageY,ox0=Math.round(ox*k),oy0=Math.round(oy*k);
    for(const l of surface.layers){
      const s=l.el.style,c=l.css;
      if(s.left===c.left&&s.top===c.top&&s.width===c.width&&s.height===c.height&&s.visibility===c.visibility&&s.display===c.display
        &&s.opacity===c.opacity&&s.zIndex===c.zIndex&&s.transform===c.transform&&l.el.isConnected===c.connected)continue;
      if(s.zIndex!==c.zIndex||l.el.isConnected!==c.connected)this.orderDirty=true;
      c.left=s.left;c.top=s.top;c.width=s.width;c.height=s.height;c.visibility=s.visibility;c.display=s.display;c.opacity=s.opacity;
      c.zIndex=s.zIndex;c.transform=s.transform;c.connected=l.el.isConnected;
      const p=l.place,cw=parseFloat(s.width),ch=parseFloat(s.height);
      const x=surface.hostX+(parseFloat(s.left)||0),top=parseFloat(s.top)||0;
      let y=surface.hostY+top;
      


      if(l.name==='pk-front'&&surface.zoom===1&&!Number.isInteger(top)&&c.connected){
        const box=l.el.getBoundingClientRect();
        if(box.height>0&&Math.abs(box.top-(oy+y))*k<.5)y=box.top-oy;
      }
      const x0=Math.round((ox+x)*k)-ox0,y0=Math.round((oy+y)*k)-oy0;
      p.x=x0/k;p.y=y0/k;p.dx=x0;p.dy=y0;
      p.sx=l.w>0&&cw>=0?(Math.round((ox+x+cw)*k)-ox0-x0)/k/l.w:1;p.sy=l.h>0&&ch>=0?(Math.round((oy+y+ch)*k)-oy0-y0)/k/l.h:1;
      const wasOne=p.one;
      p.one=l.w>0&&l.h>0&&(cw>=0?Math.round((ox+x+cw)*k)-ox0-x0:l.w*k)===l.w&&(ch>=0?Math.round((oy+y+ch)*k)-oy0-y0:l.h*k)===l.h;
      

      if(wasOne!==p.one&&l.name==='pk-tide')l.changed=true;
      p.visible=l.el.isConnected&&s.visibility!=='hidden'&&s.display!=='none'&&l.w>0&&l.h>0;
      const op=s.opacity===''?1:parseFloat(s.opacity);p.opacity=Number.isFinite(op)?Math.max(0,Math.min(1,op)):1;
      p.z=parseInt(s.zIndex,10)||0;
      if(s.transform&&s.transform!=='none')l.painter._unsup('layer(transform)');
      l.placeChanged=true;l.stamp=(l.stamp+1)|0;l.kChg=this.renders;l.kBox=this.renders;
    }
  }
  






  _ordered(surface){
    if(!this.orderDirty&&this.layers.length===surface.layers.length)return this.layers;
    const list=[],away=[];
    for(const l of surface.layers)(l.el.isConnected?list:away).push(l);
    list.sort((a,b)=>{
      if(a.place.z!==b.place.z)return a.place.z-b.place.z;
      if(a.el===b.el)return 0;
      const pos=a.el.compareDocumentPosition(b.el);
      if(pos&Node.DOCUMENT_POSITION_FOLLOWING)return -1;
      if(pos&Node.DOCUMENT_POSITION_PRECEDING)return 1;
      return surface.layers.indexOf(a)-surface.layers.indexOf(b);
    });
    for(const l of away)list.push(l);
    this.layers=list;this.orderDirty=false;
    return list;
  }
  






  _isoWay(l){return this.isoCellsOk!==false&&l.place.one===true&&!(this.scale<1);}
  





  _packWant(l,over){
    if(this.isoPackOk===false||this.isoCellsOk===false||!(this.subpixel>0)||l.exotic===true||!(l.isolated===true||over===true))return false;
    

    if(over===true&&this.deck&&this.deck.patch&&this.deck.patch.late)return false;
    const p=l.place;
    return p.one===true&&p.opacity===1&&!(this.scale<1);
  }
  

  _isolatePack(l){
    l.kChg=this.renders;
    l.isoWay=this._isoWay(l);l.isoNone=false;l.isoN=0;
    if(!(l.packN>0)){l.rtDirty=false;return;}
    const P=this.P,S=this.stats,w=l.packW,h=l.packH;
    l.rtAt=this.renders;
    if(l.rt&&!l.rtPack){const t=l.rt;l.rt=null;this.unbind(t.source);try{t.destroy(true);}catch(_){}}
    if(!l.rt){l.rt=P.RenderTexture.create({width:w,height:h,resolution:1,antialias:false});l.rtPack=true;S.isoMade++;}
    else{
      const rw=l.rt.width,rh=l.rt.height;
      if(rw!==w||rh!==h){l.rt.resize(w,h,1);if(w*h>rw*rh)S.isoGrown++;else S.isoShrunk++;}
    }
    l.batches[l.layFrom].src=l.rt.source;
    this.isoLayer=l;this.isoAtlas=true;this.fc.targets++;
    try{this.renderer.render({container:this.isoRoot,target:l.rt,clear:true,clearColor:[0,0,0,0]});}
    finally{this.isoLayer=null;this.isoAtlas=false;}
    l.rtDirty=false;
  }
  

  _packFresh(l){
    if(l.pack!==true||!(l.packN>0))return;
    if(l.rtDirty||!l.rt||!l.rtPack){this._isolatePack(l);l.rtDirty=true;}
  }
  










  _pkLayRound(r,l,p,PW){
    const b=l.batches[l.layFrom];
    if(this.layMesh===true&&l.bn-l.layFrom===1&&b&&b.count>0&&p.dx===Math.floor(p.dx)&&p.dy===Math.floor(p.dy)){this._pkLayMesh(r,l,p,PW,b);this.layMeshN++;}
    else{this._pkLayCut(r,l,p,PW);this.layCutN++;}
  }
  _pkLayMesh(r,l,p,PW,b){
    const B=PW.built,bn=PW.builtN,dx=p.dx,dy=p.dy;
    let M=l.lr,same=M!==null&&M.gen===l.pkGen&&M.dx===dx&&M.dy===dy&&M.pn===bn;
    if(same){const Q=M.pr;for(let k=0;k<4*bn;k++)if(Q[k]!==B[k]){same=false;break;}}
    if(!same){
      if(M===null){
        const verts=new Float32Array(VERT_FLOATS*4*16);
        M=l.lr={verts,u32:new Uint32Array(verts.buffer),idx:new Uint16Array(6*16),vbuf:null,ibuf:null,geom:null,quads:0,gen:-1,dx:0,dy:0,pn:0,pr:new Int32Array(4*8),
          batch:{src:null,comp:0,smooth:0,variant:0,start:0,count:0},as:null};
        M.as={geom:null,batches:[M.batch],bn:1,pack:true};
      }
      const R=l.pkRuns,n=l.packN,iw=1/l.packW,ih=1/l.packH,S=this.pkSeed,I=S.iso;
      let quads=0;
      for(let q=0;q<n;q++){
        const a=6*q,x0=R[a],y0=R[a+1],x1=R[a+2],y1=R[a+3],au=R[a+4],av=R[a+5];
        I[0]=x0;I[1]=y0;I[2]=x1-x0;I[3]=y1-y0;
        const k=this._deckPieces(S,p,PW),C=this.pieces;
        if(k===0)continue;
        if((quads+k)*4*VERT_FLOATS>M.verts.length){const v=new Float32Array(Math.max(2*M.verts.length,(quads+k)*4*VERT_FLOATS));v.set(M.verts.subarray(0,quads*4*VERT_FLOATS));M.verts=v;M.u32=new Uint32Array(v.buffer);}
        if((quads+k)*6>M.idx.length){const x=new Uint16Array(Math.max(2*M.idx.length,(quads+k)*6));x.set(M.idx.subarray(0,quads*6));M.idx=x;}
        const V=M.verts,U=M.u32,X=M.idx;
        
        const u0=au*iw,v0=av*ih,u1=(au+x1-x0)*iw,v1=(av+y1-y0)*ih,c0=u0+0.5*iw,c1=v0+0.5*ih,c2=u1-0.5*iw,c3=v1-0.5*ih;
        for(let j=0;j<k;j++){
          const px0=C[4*j]-dx,py0=C[4*j+1]-dy,px1=C[4*j+2]-dx,py1=C[4*j+3]-dy;
          const s0=(au+px0-x0)*iw,t0=(av+py0-y0)*ih,s1=(au+px1-x0)*iw,t1=(av+py1-y0)*ih,base=4*quads;
          for(let v=0;v<4;v++){
            const o=(base+v)*VERT_FLOATS,right=v===1||v===2,low=v>=2;
            V[o]=right?px1:px0;V[o+1]=low?py1:py0;V[o+2]=right?s1:s0;V[o+3]=low?t1:t0;U[o+4]=0xffffffff;U[o+5]=AXIS_SLOPES;U[o+6]=AXIS_SLOPES;
            V[o+7]=c0;V[o+8]=c1;V[o+9]=c2;V[o+10]=c3;
            V[o+11]=NO_EDGE;V[o+12]=NO_EDGE;V[o+13]=2*NO_EDGE;V[o+14]=2*NO_EDGE;
            V[o+15]=NO_EDGE;V[o+16]=NO_EDGE;V[o+17]=2*NO_EDGE;V[o+18]=2*NO_EDGE;
          }
          const e=6*quads;X[e]=base;X[e+1]=base+1;X[e+2]=base+2;X[e+3]=base;X[e+4]=base+2;X[e+5]=base+3;
          quads++;
        }
      }
      M.quads=quads;M.gen=l.pkGen;M.dx=dx;M.dy=dy;M.pn=bn;
      if(4*bn>M.pr.length)M.pr=new Int32Array(Math.max(8*bn,2*M.pr.length));
      for(let k=0;k<4*bn;k++)M.pr[k]=B[k];
      if(quads>0){
        const P=this.P;
        if(!M.geom){
          M.vbuf=new P.Buffer({data:M.verts,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST,shrinkToFit:false});
          M.ibuf=new P.Buffer({data:M.idx,usage:P.BufferUsage.INDEX|P.BufferUsage.COPY_DST,shrinkToFit:false});
          M.geom=new P.Geometry({attributes:vertexLayout(P,M.vbuf),indexBuffer:M.ibuf,topology:'triangle-list'});
        }else{
          if(M.vbuf.data!==M.verts)M.vbuf.data=M.verts;else M.vbuf.update(quads*4*VERT_BYTES);
          if(M.ibuf.data!==M.idx)M.ibuf.data=M.idx;else M.ibuf.update(quads*12);
        }
      }
      this.layWriteN++;
    }
    if(M.quads===0)return;
    const lb=M.batch,L=M.as;
    lb.src=b.src;lb.comp=b.comp;lb.smooth=b.smooth;lb.variant=b.variant;lb.start=0;lb.count=6*M.quads;
    L.geom=M.geom;
    this._batches(r,L,0,1);
    lb.src=null;
  }
  

  _pkLayCut(r,l,p,PW){
    const K=l.pkBox,S=this.pkSeed,I=S.iso;
    I[0]=K[0];I[1]=K[1];I[2]=K[2]-K[0];I[3]=K[3]-K[1];
    const n=this._deckPieces(S,p,PW);
    if(n===0)return;
    const gl=this.gl,R=this.pieces,dh=gl.drawingBufferHeight,one=l.bn-l.layFrom===1,b=l.batches[l.layFrom];
    gl.enable(gl.SCISSOR_TEST);
    try{
      for(let q=0;q<n;q++){
        const x0=R[4*q],y0=R[4*q+1],x1=R[4*q+2],y1=R[4*q+3];
        gl.scissor(x0,dh-y1,x1-x0,y1-y0);
        if(q===0||!one||b.count===0)this._batches(r,l,l.layFrom,l.bn);
        else{
          const v=this._batchV(b);
          r.encoder.draw({geometry:l.geom,shader:this.shaders[v],state:this.state,size:b.count,start:b.start,skipSync:true});this.fc.draws++;
          if(v===V_COPY)this.stats.layCopy++;
        }
      }
    }finally{gl.disable(gl.SCISSOR_TEST);}
  }
  _isolate(l){
    l.kChg=this.renders;
    if(l.pack===true){this._isolatePack(l);return;}
    
    if(l.rt&&l.rtPack){const t=l.rt;l.rt=null;l.rtPack=false;this.unbind(t.source);try{t.destroy(true);}catch(_){}}
    const cells=this._isoWay(l),b=l.isoBounds();
    l.isoWay=cells;
    
    l.isoNone=!b||(cells&&!l.isoAny);
    if(l.isoNone){l.isoN=0;l.rtDirty=false;return;}
    if(cells)l.isoCells();else l.isoN=0;
    const P=this.P,w=b[2],h=b[3],S=this.stats;
    

    const gw=Math.ceil(w/64)*64,gh=Math.ceil(h/64)*64,ri=isoRung(w),rj=isoRung(h);
    let nw=gw,nh=gh;
    if(this.isoLadder){nw=Math.max(gw,Math.min(ISO_LADDER[ri],Math.ceil(l.w/64)*64));nh=Math.max(gh,Math.min(ISO_LADDER[rj],Math.ceil(l.h/64)*64));}
    l.rtAt=this.renders;
    if(!l.rt){
      l.rt=P.RenderTexture.create({width:nw,height:nh,resolution:1,antialias:false});l.rtPack=false;
      l.isoUnderW=l.isoUnderH=l.isoMostW=l.isoMostH=0;S.isoMade++;
    }else{
      const rw=l.rt.width,rh=l.rt.height;
      let tw=rw,th=rh;
      if(rw<w){tw=nw;l.isoUnderW=0;l.isoMostW=0;}
      else if(isoRung(rw)-ri>=2){
        if(w>l.isoMostW)l.isoMostW=w;
        if(++l.isoUnderW>=ISO_SHRINK_AFTER){tw=Math.ceil(l.isoMostW/64)*64;l.isoUnderW=0;l.isoMostW=0;}
      }else{l.isoUnderW=0;l.isoMostW=0;}
      if(rh<h){th=nh;l.isoUnderH=0;l.isoMostH=0;}
      else if(isoRung(rh)-rj>=2){
        if(h>l.isoMostH)l.isoMostH=h;
        if(++l.isoUnderH>=ISO_SHRINK_AFTER){th=Math.ceil(l.isoMostH/64)*64;l.isoUnderH=0;l.isoMostH=0;}
      }else{l.isoUnderH=0;l.isoMostH=0;}
      if(tw!==rw||th!==rh){
        l.rt.resize(tw,th,1);
        if(tw>rw||th>rh)S.isoGrown++;else S.isoShrunk++;
      }
    }
    this.isoLayer=l;this.fc.targets++;
    this.renderer.render({container:this.isoRoot,target:l.rt,clear:true,clearColor:[0,0,0,0]});
    this.isoLayer=null;l.rtDirty=false;
  }
  

  _isoIdle(){
    const at=this.renders-ISO_IDLE_RENDERS;
    for(const s of this.surfaces)for(const l of s.layers){
      const t=l.rt;
      if(!t||l.rtAt>=at)continue;
      l.rt=null;l.rtDirty=true;l.rtPack=false;l.packRows=0;this.stats.isoFreed++;
      this.unbind(t.source);try{t.destroy(true);}catch(_){}
    }
  }
  




  _keepPlan(layers,from){
    const K=this.keep;
    this.passKeepR=0;this.passKeepC=-1;this.passKeepB=0;this.passKeepBC=-1;this.passBoxes.length=0;this.passRectsB=null;
    
    if(!tlKeepOn()||!this.keepAlpha||this.passRT||this.scale<1||!(this.devW>0&&this.devH>0))return;
    K.seen=performance.now();
    
    let U=from;
    for(let i=0;i<from;i++)if(figuresLayer(layers[i])){U=i;break;}
    

    const R=this.renders;let E=U;
    for(let i=0;i<U;i++)if(R-layers[i].kChg<TL_KEEP_QUIET){E=i;break;}
    let held=K.rt!==null&&K.at>=0&&K.layers===layers&&K.w===this.devW&&K.h===this.devH&&K.bg===this.background&&K.E>0&&K.E<=E;
    if(held)for(let i=0;i<K.E;i++)if(layers[i].kChg>K.at){held=false;break;}
    let take=false;
    if(held)this.passKeepR=K.E;
    if(!held||K.E<E){
      
      let cover=0;
      for(let i=0;i<E;i++){const l=layers[i];if(l.place.visible&&l.n>0)cover+=(l.cover||0)*this._k2(l.place,1);}
      if(cover>=TL_KEEP_MIN*this.devW*this.devH){
        const w=this.devW,h=this.devH;
        if(!K.rt){K.rt=this.P.RenderTexture.create({width:w,height:h,resolution:1,antialias:false});K.made++;}
        else if(K.rt.source.pixelWidth!==w||K.rt.source.pixelHeight!==h)K.rt.resize(w,h,1);
        
        K.at=-1;
        this.passKeepC=E;take=true;
      }else if(!held)K.skips++;
    }
    if(held||take)this._keepPlanB(layers,U,take?E:K.E,take);
  }
  













  _keepPlanB(layers,U,EA,taking){
    const K=this.keep,R=this.renders,w=this.devW,h=this.devH;
    if(!(EA<U)||!tlKeepBOn())return;
    if(!taking&&K.rtB!==null&&K.atB>=0&&K.layersB===layers&&K.U===U&&K.wB===w&&K.hB===h&&K.bgB===this.background&&K.rectsB){
      const B=this.passBoxes;let ok=true,px=0;B.length=0;
      for(let i=0;i<U;i++){
        const l=layers[i];if(l.kChg<=K.atB)continue;
        if(i<EA||l.kBox>K.atB){ok=false;break;}
        

        const was=K.rectsB[i],rc=this._keepRect(l);
        if(!was||!rc){ok=false;break;}
        const we=was[2]>was[0]&&was[3]>was[1],re=rc[2]>rc[0]&&rc[3]>rc[1];
        if(!we&&!re)continue;
        const x0=!re?was[0]:!we?rc[0]:Math.min(was[0],rc[0]),y0=!re?was[1]:!we?rc[1]:Math.min(was[1],rc[1]);
        const x1=!re?was[2]:!we?rc[2]:Math.max(was[2],rc[2]),y1=!re?was[3]:!we?rc[3]:Math.max(was[3],rc[3]);
        B.push(x0,y0,x1,y1);px+=(x1-x0)*(y1-y0);
      }
      if(ok&&px<K.payB*TL_KEEP_BOX_GAIN){this.passKeepB=U;this.passKeepR=0;return;}
      B.length=0;K.atB=-1;
    }
    

    const rects=new Array(U).fill(null);let quiet=0,box=0;
    for(let i=0;i<U;i++){
      const l=layers[i],rc=this._keepRect(l);rects[i]=rc;
      if(i<EA)continue;
      if(R-l.kChg<TL_KEEP_QUIET){if(!rc){K.skipsB++;return;}box+=(rc[2]-rc[0])*(rc[3]-rc[1]);}
      else if(l.place.visible&&l.n>0)quiet+=(l.cover||0)*this._k2(l.place,1);
    }
    if(!(quiet*TL_KEEP_BOX_GAIN>box)){K.skipsB++;return;}
    this.passPayB=quiet;
    if(!K.rtB){K.rtB=this.P.RenderTexture.create({width:w,height:h,resolution:1,antialias:false});K.madeB++;}
    else if(K.rtB.source.pixelWidth!==w||K.rtB.source.pixelHeight!==h)K.rtB.resize(w,h,1);
    K.atB=-1;
    this.passKeepBC=U;this.passRectsB=rects;
  }
  









  _keepRect(l){
    const p=l.place;
    if(!p.visible||l.n===0)return [0,0,0,0];
    if(l.attrs&&l.attrs.look)return null;
    const k=this.dpr||1,sx=p.one?1:p.sx*k,sy=p.one?1:p.sy*k,m=p.one?0:1;
    if(!(sx>0&&sy>0&&Number.isFinite(sx)&&Number.isFinite(sy)))return null;
    let x0,y0,x1,y1;
    if(l.pack===true){
      if(l.exotic===true)return null;
      const o=l.ops;x0=Infinity;y0=Infinity;x1=-Infinity;y1=-Infinity;
      for(let i=0;i<l.n;i++){const k=i*OP_STRIDE;if(o[k+23]<=o[k+21]||o[k+24]<=o[k+22])continue;
        if(o[k+21]<x0)x0=o[k+21];if(o[k+22]<y0)y0=o[k+22];if(o[k+23]>x1)x1=o[k+23];if(o[k+24]>y1)y1=o[k+24];}
      if(!(x1>x0&&y1>y0))return [0,0,0,0];
      x0=p.dx+Math.floor(x0*sx)-1-m;y0=p.dy+Math.floor(y0*sy)-1-m;x1=p.dx+Math.ceil(x1*sx)+1+m;y1=p.dy+Math.ceil(y1*sy)+1+m;
    }else{
      if(!(l.isolated||p.opacity<1))return null;
      if(!l.rt||!l.iso||l.isoNone)return [0,0,0,0];
      const [ix,iy,iw,ih]=l.iso;
      x0=p.dx+Math.floor(ix*sx)-m;y0=p.dy+Math.floor(iy*sy)-m;x1=p.dx+Math.ceil((ix+iw)*sx)+m;y1=p.dy+Math.ceil((iy+ih)*sy)+m;
    }
    x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(this.devW,x1);y1=Math.min(this.devH,y1);
    return x1>x0&&y1>y0?[x0,y0,x1,y1]:[0,0,0,0];
  }
  


  _keepLay(r,t,area){
    const sh=this.tl.keepShader,w=this.renderer.screen.width,h=this.renderer.screen.height,pw=t.source.pixelWidth,ph=t.source.pixelHeight,V=this.compVerts,U=this.compU32;
    this.local.uniforms.uTransformMatrix.set(1,0,0,1,0,0);this.local.uniforms.uScale=1;
    plainQuad(V,U,[0,0,0,1,w,0,1,1,w,h,1,0,0,h,0,0],0xffffffff,[0.5/pw,0.5/ph,1-0.5/pw,1-0.5/ph]);
    this.compVbuf.update(4*VERT_BYTES);
    this._bind(t.source,sh);
    sh.groups[100]=r.globalUniforms.bindGroup;
    try{r.encoder.draw({geometry:this.compGeom,shader:sh,state:this.keepState,size:6,start:0});}
    finally{sh.resources.uTexture=this.white;}
    this.fc.draws++;this.fc.cover+=area>=0?area:pw*ph;
  }
  

  _keepBoxes(r,layers){
    const K=this.keep,B=this.passBoxes,gl=this.gl,dh=gl.drawingBufferHeight;
    gl.enable(gl.SCISSOR_TEST);
    try{
      for(let b=0;b<B.length;b+=4){
        const x0=B[b],y0=B[b+1],x1=B[b+2],y1=B[b+3],c=[x0,dh-y1,x1-x0,y1-y0];
        this.passClip=c;gl.scissor(c[0],c[1],c[2],c[3]);
        this._keepLay(r,K.rt,c[2]*c[3]);K.boxLays++;K.boxPx+=c[2]*c[3];
        for(let i=K.E;i<this.passKeepB;i++)this._drawLayer(r,layers[i],i);
      }
    }finally{this.passClip=null;gl.disable(gl.SCISSOR_TEST);}
  }
  
  _scissor(gl,x,y,w,h){
    const c=this.passClip;
    if(c===null){gl.scissor(x,y,w,h);return true;}
    const x0=Math.max(x,c[0]),y0=Math.max(y,c[1]),x1=Math.min(x+w,c[0]+c[2]),y1=Math.min(y+h,c[1]+c[3]);
    if(!(x1>x0&&y1>y0))return false;
    gl.scissor(x0,y0,x1-x0,y1-y0);return true;
  }
  _scissorEnd(gl){const c=this.passClip;if(c===null)gl.disable(gl.SCISSOR_TEST);else gl.scissor(c[0],c[1],c[2],c[3]);}
  

  _keepTake(r){
    const K=this.keep,RS=r.renderTarget,target=RS&&RS.renderTarget;
    if(!K.rt||!target||target.isRoot!==true)return;
    RS.copyToTexture(target,K.rt,{x:0,y:0},{width:this.devW,height:this.devH},{x:0,y:0});
    this.lastSrc=null;
    K.E=this.passKeepC;K.at=this.renders;K.layers=this.layers;K.w=this.devW;K.h=this.devH;K.bg=this.background;K.takes++;
  }
  _keepTakeB(r){
    const K=this.keep,RS=r.renderTarget,target=RS&&RS.renderTarget;
    if(!K.rtB||!target||target.isRoot!==true)return;
    RS.copyToTexture(target,K.rtB,{x:0,y:0},{width:this.devW,height:this.devH},{x:0,y:0});
    this.lastSrc=null;
    K.U=this.passKeepBC;K.atB=this.renders;K.layersB=this.layers;K.wB=this.devW;K.hB=this.devH;K.bgB=this.background;K.rectsB=this.passRectsB;K.payB=this.passPayB;K.takesB++;
  }
  _keepDrop(){
    const K=this.keep,t=K.rt,tb=K.rtB;K.at=-1;K.layers=null;K.E=0;K.atB=-1;K.layersB=null;K.rectsB=null;K.U=0;
    if(t){K.rt=null;this.unbind(t.source);try{t.destroy(true);}catch(_){}}
    if(tb){K.rtB=null;this.unbind(tb.source);try{tb.destroy(true);}catch(_){}}
  }
  
  keepInfo(){const K=this.keep,px=t=>t?t.source.pixelWidth*t.source.pixelHeight*4:0;
    return {on:tlKeepOn(),held:!!K.rt,E:K.E,at:K.at,lays:K.lays,takes:K.takes,skips:K.skips,made:K.made,bytes:px(K.rt)+px(K.rtB),
      heldB:!!K.rtB,U:K.U,atB:K.atB,laysB:K.laysB,boxLays:K.boxLays,boxPx:K.boxPx,takesB:K.takesB,skipsB:K.skipsB,madeB:K.madeB};}
  


  copyFrame(src,W,H,x,y,w,h){
    if(!this.renderer||!(w>0&&h>0)||this._gone())return null;
    const P=this.P,gl=this.gl,max=gl.getParameter(gl.MAX_TEXTURE_SIZE)|0;
    if(!(w<=max&&h<=max))return null;
    const l=this.levelLayer||(this.levelLayer={iso:[0,0,0,0],geom:null,bn:1,batches:[{src:null,comp:0,smooth:1,variant:V_PLAIN,start:0,count:6}]});
    const pts=FRAME_PTS,cl=FRAME_CLAMP,keep=this.isoLayer,u0=x/W,v0=y/H,u1=(x+w)/W,v1=(y+h)/H;
    pts[2]=u0;pts[3]=v0;pts[4]=w;pts[6]=u1;pts[7]=v0;pts[8]=w;pts[9]=h;pts[10]=u1;pts[11]=v1;pts[13]=h;pts[14]=u0;pts[15]=v1;
    cl[0]=(x+0.5)/W;cl[1]=(y+0.5)/H;cl[2]=(x+w-0.5)/W;cl[3]=(y+h-0.5)/H;
    plainQuad(this.compVerts,this.compU32,pts,0xffffffff,cl);
    this.compVbuf.update(4*VERT_BYTES);
    l.iso[2]=w;l.iso[3]=h;l.geom=this.compGeom;l.batches[0].src=src;
    const rt=P.RenderTexture.create({width:w,height:h,resolution:1,antialias:false});
    this.isoLayer=l;
    let read=null;
    try{
      this.renderer.render({container:this.isoRoot,target:rt,clear:true,clearColor:[0,0,0,0]});
      this.renderer.renderTarget.bind({target:rt,clear:false});
      if(this.gl2){
        const buf=gl.createBuffer();
        gl.bindBuffer(gl.PIXEL_PACK_BUFFER,buf);
        gl.bufferData(gl.PIXEL_PACK_BUFFER,w*h*4,gl.STREAM_READ);
        gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,0);
        gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);
        const sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
        gl.flush();
        read={px:null,buf,sync,w,h};
      }else{
        const px=new Uint8Array(w*h*4);
        gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,px);
        read={px,buf:null,sync:null,w,h};
      }
      this.stats.draws++;this.stats.targets++;
    }catch(error){this._fault(error);read=null;}
    finally{this.isoLayer=keep;l.batches[0].src=null;this.unbind(rt.source);try{rt.destroy(true);}catch(_){}}
    return read;
  }
  

  readCollect(read){
    if(read.px)return read.px;
    const gl=this.gl;
    if(!this.readReady(read))return null;
    const px=new Uint8Array(read.w*read.h*4);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,read.buf);
    gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,px);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);
    this.readFree(read);
    return px;
  }
  readFree(read){
    const gl=this.gl;
    gl.deleteSync(read.sync);gl.deleteBuffer(read.buf);read.sync=null;read.buf=null;
  }
  
  readReady(read){
    if(read.px)return true;
    const gl=this.gl;
    return gl.getSyncParameter(read.sync,gl.SYNC_STATUS)===gl.SIGNALED;
  }
  






  copyLevel(rt,src,W,H,w,h,r,open){
    if(!this.renderer||this.lost)return false;
    const l=this.levelLayer||(this.levelLayer={iso:[0,0,0,0],geom:null,bn:1,batches:[{src:null,comp:0,smooth:1,variant:V_PLAIN,start:0,count:6}]});
    const pts=LEVEL_PTS,cl=LEVEL_CLAMP,keep=this.isoLayer;
    const x0=r?r.x:0,y0=r?r.y:0,x1=r?r.x+r.w:W,y1=r?r.y+r.h:H;
    pts[4]=w;pts[8]=w;pts[9]=h;pts[13]=h;
    pts[2]=x0/W;pts[3]=y0/H;pts[6]=x1/W;pts[7]=y0/H;pts[10]=x1/W;pts[11]=y1/H;pts[14]=x0/W;pts[15]=y1/H;
    if(open===true){cl[0]=0.5/W;cl[1]=0.5/H;cl[2]=1-0.5/W;cl[3]=1-0.5/H;}
    else{cl[0]=(x0+0.5)/W;cl[1]=(y0+0.5)/H;cl[2]=(x1-0.5)/W;cl[3]=(y1-0.5)/H;}
    plainQuad(this.compVerts,this.compU32,pts,0xffffffff,cl);
    this.compVbuf.update(4*VERT_BYTES);
    l.iso[2]=w;l.iso[3]=h;l.geom=this.compGeom;l.batches[0].src=src;
    this.isoLayer=l;
    let ok=true;
    try{this.renderer.render({container:this.isoRoot,target:rt,clear:true,clearColor:[0,0,0,0]});}
    catch(error){ok=false;this._fault(error);}
    finally{this.isoLayer=keep;l.batches[0].src=null;}
    

    if(ok){this.stats.draws++;this.stats.targets++;}
    return ok;
  }
  _drawIso(r){
    const l=this.isoLayer;if(!l)return;
    if(l.pack===true){
      


      this.local.uniforms.uScale=1;
      if(this.isoAtlas){this.local.uniforms.uTransformMatrix.set(1,0,0,1,0,0);this.fc.cover+=l.coverIso||0;this._batches(r,l,l.isoFrom,l.layFrom);return;}
      this.local.uniforms.uTransformMatrix.set(1,0,0,1,-l.iso[0],-l.iso[1]);
      this.fc.cover+=this._pkCover(l);
      this._batches(r,l,0,l.isoFrom);
      if(l.packN>0&&l.rt)this._batches(r,l,l.layFrom,l.bn);
      return;
    }
    this.local.uniforms.uTransformMatrix.set(1,0,0,1,-l.iso[0],-l.iso[1]);this.local.uniforms.uScale=1;
    this._batches(r,l);
  }
  _drawScene(r){
    if(this.passLow&&this.lowRT){
      
      const t=this.lowRT,w=this.renderer.screen.width,h=this.renderer.screen.height,pw=t.source.pixelWidth,ph=t.source.pixelHeight,V=this.compVerts,U=this.compU32;
      
      this.local.uniforms.uTransformMatrix.set(this.passFx,0,0,this.passFy,0,0);this.local.uniforms.uScale=1;
      plainQuad(V,U,[0,0,0,0,w,0,1,0,w,h,1,1,0,h,0,1],0xffffffff,[0.5/pw,0.5/ph,1-0.5/pw,1-0.5/ph]);
      this.compVbuf.update(4*VERT_BYTES);
      const style=t.source.style;if(style&&style.magFilter!=='linear'){style.scaleMode='linear';style.update();}
      const lay=this._lay(1);
      this._bind(t.source,lay);
      this.state.blendMode='normal';
      lay.groups[100]=r.globalUniforms.bindGroup;
      r.encoder.draw({geometry:this.compGeom,shader:lay,state:this.state,size:6,start:0});
      this.fc.draws++;this.fc.cover+=(this.canvas?.width|0)*(this.canvas?.height|0);
    }
    


    const K=this.keep,wholeCopy=this.passKeepB>0&&K.rt&&K.rtB,lowerCopy=this.passKeepR>0&&K.rt;
    if(this.passBottom&&this.bottom.rt&&(wholeCopy||lowerCopy))this.bottom.used++;
    else if(this.passBottom&&this.bottom.rt){
      

      const t=this.bottom.rt,w=this.renderer.screen.width,h=this.renderer.screen.height,pw=t.source.pixelWidth,ph=t.source.pixelHeight,V=this.compVerts,U=this.compU32;
      this.local.uniforms.uTransformMatrix.set(1,0,0,1,0,0);this.local.uniforms.uScale=1;
      plainQuad(V,U,[0,0,0,1,w,0,1,1,w,h,1,0,0,h,0,0],0xffffffff,[0.5/pw,0.5/ph,1-0.5/pw,1-0.5/ph]);
      this.compVbuf.update(4*VERT_BYTES);
      const style=t.source.style;if(style&&style.magFilter!=='nearest'){style.scaleMode='nearest';style.update();}
      const lay=this._lay(1);
      this._bind(t.source,lay);
      this.state.blendMode='normal';this.state.blend=false;
      lay.groups[100]=r.globalUniforms.bindGroup;
      try{r.encoder.draw({geometry:this.compGeom,shader:lay,state:this.state,size:6,start:0});}
      finally{this.state.blend=true;}
      this.fc.draws++;this.fc.cover+=pw*ph;this.stats.bottomLaid++;this.bottom.used++;
    }
    const layers=this.layers,to=Math.min(layers.length,this.passTo);
    

    for(let part=0;part<2;part++){
    if(part===1&&!(this.passDeck>=0))break;
    const art=this.passAbilities?this.abilities:null;
    let floorDrawn=part===1;
    let i0=part===1?this.passDeck:this.passFrom;const i1=part===1?layers.length:to;
    
    const TL=part===0&&this.passTrick&&this.tl?this.tl:null,tms=TL?(this.nowMs>0?this.nowMs:performance.now()):0;let under=TL===null;
    



    const kc=part===0?this.passKeepC:-1,kb=part===0?this.passKeepBC:-1;
    if(part===0&&wholeCopy){this._keepLay(r,wholeCopy,-1);K.laysB++;i0=this.passKeepB;this._keepBoxes(r,layers);}
    else if(part===0&&lowerCopy){this._keepLay(r,lowerCopy,-1);K.lays++;i0=this.passKeepR;}
    for(let i=i0;i<i1;i++){
      if(i===kc)this._keepTake(r);
      if(i===kb)this._keepTakeB(r);
      const l=layers[i];
      if(art&&!floorDrawn&&figuresLayer(l)){art.draw(r,0);floorDrawn=true;}
      if(!under&&figuresLayer(l)){under=true;TL.draw(r,'under',tms,this.dpr,this.passFx,this.passFy);}
      

      if(part===0&&this.passBeams===1&&this.showL&&figuresLayer(l)){this.passBeams=2;this.showL.draw(r,this.dpr,this.passFx,this.passFy,SHOW_UNDER);}
      this._drawLayer(r,l,i);
    }
    if(art&&part===0){if(!floorDrawn)art.draw(r,0);art.draw(r,1);}
    if(kc>=i1)this._keepTake(r);
    if(kb>=i1)this._keepTakeB(r);
    if(TL!==null){if(!under)TL.draw(r,'under',tms,this.dpr,this.passFx,this.passFy);TL.draw(r,'over',tms,this.dpr,this.passFx,this.passFy);}
    

    if(part===0&&this.passShow&&this.showL){this.showL.draw(r,this.dpr,this.passFx,this.passFy,this.passBeams===1?SHOW_UNDER|SHOW_OVER:SHOW_OVER);this.passBeams=2;}
    if(part===0&&this.passCel&&this.cel)this.cel.draw(r,this.nowMs>0?this.nowMs:performance.now(),this.dpr,this.passFx,this.passFy);
    }
    
    if(this.passStorm&&this.stL)this.stL.draw(r,this.dpr,this.passFx,this.passFy);
  }
  
  _drawLayer(r,l,i){
      const p=l.place;
      if(!p.visible||l.n===0)return;
      const fx=this.passFx,fy=this.passFy;
      this.local.uniforms.uTransformMatrix.set(p.sx*fx,0,0,p.sy*fy,p.x*fx,p.y*fy);this.local.uniforms.uScale=this.passScale;
      if(l.pack===true){
        


        this.fc.cover+=this._pkCover(l)*this._k2(p,this.passScale);
        this._batches(r,l,0,l.isoFrom);
        if(l.packN>0&&l.rt){
          if(i>=this.passIso&&this.passHoles!==null&&this.passHoles.builtN>0&&p.one&&fx===1&&fy===1&&this.passScale===1&&!this.passRT)this._pkLayRound(r,l,p,this.passHoles);
          else this._batches(r,l,l.layFrom,l.bn);
        }
        return;
      }
      if(l.isolated||p.opacity<1||i>=this.passIso){
        if(!l.rt||!l.iso||l.isoNone)return;
        const [x,y,w,h]=l.iso,rw=l.rt.width,rh=l.rt.height,V=this.compVerts,U=this.compU32,col=packAlpha(p.opacity);
        plainQuad(V,U,[x,y,0,0,x+w,y,w/rw,0,x+w,y+h,w/rw,h/rh,x,y+h,0,h/rh],col,[0.5/rw,0.5/rh,(w-0.5)/rw,(h-0.5)/rh]);
        this.compVbuf.update(4*VERT_BYTES);
        
        const lay=this._lay(0);
        this._bind(l.rt.source,lay);
        this.state.blendMode='normal';
        lay.groups[100]=r.globalUniforms.bindGroup;
        const draw={geometry:this.compGeom,shader:lay,state:this.state,size:6,start:0};
        let area=w*h;
        const holes=i>=this.passIso&&this.passHoles!==null&&this.passHoles.builtN>0?this.passHoles:null;
        if((holes!==null||(l.isoN>0&&l.isoWay))&&p.one&&fx===1&&fy===1&&this.passScale===1&&!this.passRT){
          







          

          const gl=this.gl,dh=gl.drawingBufferHeight;
          let R=l.isoRects,n=l.isoN,ox=p.dx,oy=p.dy;
          if(holes!==null){n=this._deckPieces(l,p,holes);R=this.pieces;ox=0;oy=0;}
          
          const again=n>1?{geometry:this.compGeom,shader:lay,state:this.state,size:6,start:0,skipSync:true}:draw;
          area=0;let drawn=0;
          gl.enable(gl.SCISSOR_TEST);
          try{
            for(let q=0;q<n;q++){
              const x0=R[4*q],y0=R[4*q+1],x1=R[4*q+2],y1=R[4*q+3];
              
              if(!this._scissor(gl,ox+x0,dh-(oy+y1),x1-x0,y1-y0))continue;
              r.encoder.draw(drawn===0?draw:again);drawn++;
              area+=(x1-x0)*(y1-y0);
            }
          }finally{this._scissorEnd(gl);}
          this.fc.draws+=drawn;if(lay!==this.shader)this.stats.layCopy+=drawn;
        }else{
          r.encoder.draw(draw);
          this.fc.draws++;if(lay!==this.shader)this.stats.layCopy++;
        }
        this.fc.cover+=area*this._k2(p,this.passScale);
        return;
      }
      
      if(l.attrs.look==='portrait'){this.abilities?.portrait(r,l);return;}
      if(l.attrs.look&&this.tl){this.fc.cover+=(l.cover||0)*this._k2(p,this.passScale);this.tl.drawLayer(r,l,this.nowMs>0?this.nowMs:performance.now());return;}
      this._batches(r,l);
  }
  
  _pkCover(l){return (l.cover||0)-(l.coverIso||0)+(l.packN>0&&l.rt?l.coverLay||0:0);}
  

















  _batches(r,l,from,to){
    if(!l.geom)return;
    



    const i0=from===undefined?0:from,i1=to===undefined?l.bn:to;
    if(i0===0&&l.pack!==true)this.fc.cover+=(l.cover||0)*(this.isoLayer===l?1:this._k2(l.place,this.passScale));
    const draw=this.batchDraw,tex=r.texture,bound=tex?tex._boundTextures:null,sec=this.batchSec;
    let synced=0;
    draw.geometry=l.geom;draw.state=this.state;
    for(let i=i0;i<i1;i++){
      const b=l.batches[i];
      if(b.count===0)continue;
      const style=b.src.style;
      const mode=b.smooth?'linear':'nearest';
      if(style&&style.magFilter!==mode){style.scaleMode=mode;style.update();}
      const v=this._batchV(b),shader=this.shaders[v],bit=1<<v,whole=(synced&bit)===0;
      if(v===V_COPY&&l.pack===true&&!this.warming)this.stats.layCopy++;
      if(whole){
        shader.groups[100]=r.globalUniforms.bindGroup;
        this._bind(b.src,shader);
      }else{
        if(b.src!==this.lastSrc){this.fc.binds++;this.lastSrc=b.src;}
        tex.bind(b.src,0);
        if(sec[v])tex.bind(sec[v],1);
      }
      this.state.blendMode=BLEND_MODES[b.comp];
      draw.shader=shader;draw.size=b.count;draw.start=b.start;draw.skipSync=!whole;
      r.encoder.draw(draw);
      if(whole&&this.syncOnce){
        const two=v===V_MASK?shader.resources.uMask:v===V_GRAD?shader.resources.uGrad:null;
        if(bound&&bound[0]===b.src&&(!two||bound[1]===two)){sec[v]=two;synced|=bit;}
        else this.syncOnce=false;
      }
      this.fc.draws++;
    }
    draw.geometry=null;draw.shader=null;
  }
  



  _layV(){return this.copyOk&&LAY_FORCE===''?V_COPY:V_PLAIN;}
  _lay(count){const v=this._layV();if(count>0&&v===V_COPY)this.stats.layCopy+=count;return this.shaders[v];}
  _batchV(b){const v=b.variant||0;return v===V_COPY&&!this.warming?this._layV():v;}
  
  _bind(src,shader){if(src!==this.lastSrc){this.fc.binds++;this.lastSrc=src;}(shader||this.shader).resources.uTexture=src;}
  
  _k2(p,s){const k=this.dpr*(s||1);return Math.abs(p.sx*p.sy)*k*k;}
  



  _show(on){
    this.shown=on===true;
    

    
    
    const borrowed=!this.active&&this.canvas?.dataset?.attraction;
    const v=this.lost||this.away||this.fallen||(!borrowed&&(!this.shown||!(this.devW>0&&this.devH>0)))?'hidden':'';
    if(this.canvas&&this.canvas.style.visibility!==v)this.canvas.style.visibility=v;
    
    const D=this.deck;
    if(D){const dv=this.lost||this.away||this.fallen||!D.shown||!(this.devW>0&&this.devH>0)?'hidden':'';if(D.el.style.visibility!==dv)D.el.style.visibility=dv;}
  }
  
  




  _watchContext(canvas){
    const renderer=this.renderer,gl=this.gl;
    const cancel=()=>{if(this.restoreRetry){clearTimeout(this.restoreRetry.timer);this.restoreRetry=null;}};
    this.onFallback.add(cancel);
    canvas.addEventListener('webglcontextlost',event=>{cancel();this._lost(event);},false);
    canvas.removeEventListener('webglcontextrestored',renderer.context.handleContextRestored,false);
    canvas.addEventListener('webglcontextrestored',()=>{
      cancel();
      const unavailable=new Error('webgl_restore_limits_unavailable');
      let delay=16,waited=0;
      const resume=()=>{
        this.restoreRetry=null;
        if(!this.lost||this.fallen||gl.isContextLost())return;
        try{this._restoreRenderer(unavailable);}
        catch(error){
          if(error!==unavailable){this._fault(error);return;}
          if(gl.isContextLost())return;
          

          const pending=this.restoreRetry={resume,timer:0};
          if(document.visibilityState==='hidden')return;
          if(waited+delay>this.waitLostMs){this.restoreRetry=null;this._fault(error);return;}
          pending.timer=setTimeout(()=>{
            if(this.restoreRetry!==pending||!pending.timer)return;
            if(document.visibilityState==='hidden'){pending.timer=0;return;}
            waited+=delay;delay=Math.min(delay*2,1000);resume();
          },delay);
          return;
        }
        if(!gl.isContextLost())this._restored();
      };
      resume();
    },false);
  }
  



  _restoreRenderer(unavailable){
    const {gl,context,limits}=this.renderer,owner=limits._renderer;
    let units=0;
    const probe={
      MAX_TEXTURE_IMAGE_UNITS:gl.MAX_TEXTURE_IMAGE_UNITS,FRAGMENT_SHADER:gl.FRAGMENT_SHADER,
      MAX_UNIFORM_BUFFER_BINDINGS:gl.MAX_UNIFORM_BUFFER_BINDINGS,UNIFORM_BUFFER_OFFSET_ALIGNMENT:gl.UNIFORM_BUFFER_OFFSET_ALIGNMENT,
      COMPILE_STATUS:gl.COMPILE_STATUS,
      getParameter(key){
        const value=gl.getParameter(key);
        if(key===gl.MAX_TEXTURE_IMAGE_UNITS){if(!(value>0))throw unavailable;units=value;}
        return value;
      },
      createShader(type){const shader=gl.createShader(type);if(!shader)throw unavailable;return shader;},
      shaderSource:(s,text)=>gl.shaderSource(s,text),compileShader:s=>gl.compileShader(s),deleteShader:s=>gl.deleteShader(s),
      getShaderParameter(s,key){
        const answer=gl.getShaderParameter(s,key);
        if(key===gl.COMPILE_STATUS&&!answer){
          units>>=1;
          if(!units||answer==null||gl.isContextLost())throw unavailable;
        }
        return answer;
      }
    };
    limits._renderer={gl:probe,context};
    try{context.handleContextRestored();}
    finally{limits._renderer=owner;}
  }
  





  _gone(){
    if(this.lost)return true;
    let dead=false;try{dead=!!this.gl&&this.gl.isContextLost()===true;}catch(_){dead=false;}
    if(dead)this._lost(null);
    return dead;
  }
  















  _lost(event){
    if(event)try{event.preventDefault();}catch(_){}
    if(this.lost)return;
    
    this.lossNote=this._lossWhy();this.muteAt=0;
    
    if(this.faultHeld){clearTimeout(this.faultHeld.timer);this.faultHeld=null;this.stats.lostThrows++;}
    this.lost=true;this.away=true;this.stats.lost++;
    clearTimeout(this.awayTimer);this.awayTimer=0;this.rewarmGen++;
    if(this.wholeRaf>0)cancelAnimationFrame(this.wholeRaf);this.wholeRaf=0;
    
    this.cel?.lost();this.showL?.lost();
    
    this._bottomOld();this.tl?.lost();this.abilities?.clear();
    
    this._stormStop();
    
    this.keep.at=-1;
    if(this.raf){cancelAnimationFrame(this.raf);this.raf=0;}
    if(this.canvas)this.canvas.style.visibility='hidden';
    if(this.deck)this.deck.el.style.visibility='hidden';
    clearTimeout(this.lostTimer);this.lostTimer=0;
    if(this.active)this._armGiveUp();
    for(const fn of this.onLost)try{fn();}catch(error){this._fault(error);}
  }
  




  _armGiveUp(){
    clearTimeout(this.lostTimer);this.lostTimer=0;
    if(document.visibilityState==='hidden')return;
    this.lostTimer=setTimeout(()=>{this.lostTimer=0;this._giveUp();},this.waitLostMs);
  }
  







  _lossWhy(){
    const now=performance.now();let doing='idle';
    try{
      let sent=-Infinity;try{sent=this.textures?this.textures.sentAt:-Infinity;}catch(_){sent=-Infinity;}
      doing=now-this.backAt<LOSS_AGAIN_MS?'again':!this.settled?'start':now-this.madeAt<LOSS_RECENT_MS?'programs':
        now-sent<LOSS_RECENT_MS?'pictures':this.stPlay?'storm':this.active?'drawing':'idle';
    }catch(_){doing='idle';}
    return {doing,mute:this.muteAt>0};
  }
  
  lossWords(){
    const n=this.lossNote;if(!n)return '';
    return (LOSS_WORDS[n.doing]||LOSS_WORDS.idle)+(n.mute?', the graphics process gone before the page was told':'');
  }
  
  _held(){
    if(this.lost)return true;
    if(performance.now()-this.awaySince>=this.waitBackMs)return false;
    let n=0;try{n=this.textures?this.textures.restoring():0;}catch(_){n=0;}
    if(n>0||this.trickRewarmGen===this.rewarmGen){if(this.wholeRaf>0)cancelAnimationFrame(this.wholeRaf);this.wholeRaf=0;return true;}
    

    if(this.wholeRaf===0){this.wholeRaf=requestAnimationFrame(()=>{this.wholeRaf=-1;this.dirty=true;this.invalidate();});return true;}
    return this.wholeRaf>0;
  }
  
  _back(){
    if(!this.away||this.lost)return;
    this.away=false;clearTimeout(this.awayTimer);this.awayTimer=0;this.rewarmGen++;
    if(this.wholeRaf>0)cancelAnimationFrame(this.wholeRaf);this.wholeRaf=0;
    const S=this.stats;S.backs++;
    if(this.awaySince>0){S.backMs=Math.round(performance.now()-this.awaySince);if(S.backMs>=this.waitBackMs)S.backCapped++;}
    this._show(this.shown);
    for(const fn of this.onBack)try{fn();}catch(error){this._fault(error);}
  }
  

  _rewarm(){
    const gen=++this.rewarmGen;
    let v=0;
    const next=()=>{
      if(gen!==this.rewarmGen||!this.away||this.lost||this.fallen||!this.renderer)return;
      while(v<FRAGMENTS.length&&v===V_EDGESUM&&!this.edgeSumOk)v++;
      if(v>=FRAGMENTS.length)return;
      try{if(this.warm(v))this.stats.rewarmed++;}catch(error){this._threw(error);return;}
      v++;setTimeout(next,0);
    };
    setTimeout(next,0);
  }
  


  _rewarmTricks(){
    const gen=this.rewarmGen;
    let i=0;
    const next=()=>{
      if(gen!==this.rewarmGen||!this.away||this.fallen||!this.renderer||this._gone())return;
      try{
        this.tl.warm(TRICK_ORDER[i++]);
        if(i<TRICK_ORDER.length){setTimeout(next,0);return;}
      }catch(error){this._fault(error);}
      if(gen!==this.rewarmGen)return;
      this.trickRewarmGen=-1;
      this.dirty=true;this.invalidate();
    };
    setTimeout(next,0);
    this.trickRewarmGen=gen;
  }
  _restored(){
    if(!this.lost)return;
    clearTimeout(this.lostTimer);this.lostTimer=0;
    this.lost=false;this.stats.restored++;this.backAt=performance.now();this.muteAt=0;
    if(this.fallen||this._gone())return;
    

    this.awaySince=performance.now();
    clearTimeout(this.awayTimer);this.awayTimer=0;
    if(!this.active)this._back();
    else{this.awayTimer=setTimeout(()=>{this.awayTimer=0;this.dirty=true;this.invalidate();},this.waitBackMs);this._rewarm();}
    if(this.masks){this.masks.d0=0;this.masks.d1=this.masks.h;this.grads.d0=0;this.grads.d1=this.grads.n;}
    for(const s of this.surfaces)for(const l of s.layers){l.changed=true;l.rtDirty=true;
      try{l.el.dispatchEvent(new Event('contextrestored'));}catch(_){}}
    
    if(this.deck&&this.deck.patch){const q=this.deck.patch;q.stale=true;q.pend=false;q.pbo=null;q.pboBytes=0;}
    
    if(this.cel)try{this.cel.warm();this.textures?.account('celebrations',this.cel.bufferBytes);}catch(error){this._fault(error);}
    
    if(this.showL)try{this.showL.warm();this.textures?.account('show',this.showL.bufferBytes);}catch(error){this._fault(error);}
    
    if(this.tl)try{
      if(this.active&&this.away&&this.tlWarm)this._rewarmTricks();
      else this.tl.warm();
      this.textures?.account('tricks',this.tl.bufferBytes);
    }catch(error){this._fault(error);}
    this._show(this.shown);
    this.dirty=true;this.invalidate();
    for(const fn of this.onRestored)try{fn();}catch(error){this._fault(error);}
  }
  

  _giveUp(){
    if(!this.lost||this.fallen)return;
    this.fallBack('lost');
  }
  



  fallBack(why){
    if(this.fallen)return false;
    this.fallen=true;this.stats.fallback=true;this.rend='canvas';this.why=why==='lost'?'lost':'fault';
    try{this._keepDrop();}catch(_){}
    
    try{this.abilities?.release();}catch(_){}
    try{this._stormStop();clearTimeout(this.stTimer);this.stTimer=0;this.stG?.destroy();}catch(_){}
    if(this.raf){cancelAnimationFrame(this.raf);this.raf=0;}
    this._show(this.shown);
    for(const fn of this.onFallback)try{fn(this.why);}catch(error){this._fault(error);}
    return true;
  }
  _fault(error){
    this.stats.faults++;
    try{app?.fault?.(error,'MatchRenderer');}catch(_){}
  }
  
  





  


  _celMake(){
    if(this.cel||this.celOff||!this.renderer||this.fallen||this._gone())return null;
    return this.celMade||(this.celMade=new Celebrations(this,this.celWd||(this.celWd=glWordings())));
  }
  _celBuild(){
    if(this.cel||this.celOff||!this.renderer||this.fallen||this._gone())return this.cel;
    return this._celDone(this._wordedBuild(this._celF()));
  }
  async _celStepped(step){
    if(this.cel||this.celOff||!this.renderer||this.fallen||this._gone())return;
    const f=this._celF();f.step=step;f.done=()=>!!(this.cel||this.celOff);
    this._celDone(await this._wordedStepped(f));
  }
  _celF(){
    return {make:wd=>{const made=this.celMade;this.celMade=null;return made||new Celebrations(this,wd);},
      wd:this.celWd||(this.celWd=glWordings()),only:undefined,drop:glDrop};
  }
  
  _celDone(L){
    if(L===null){this.cel=null;this.celOff=true;return null;}
    if(!L)return this.cel;
    this.cel=L;
    this.textures?.account('celebrations',L.bufferBytes);
    return L;
  }
  
  celebrate(surface,kind,at){
    if(surface!==this.active||!surface.celebrations||this.fallen||!this.renderer||this._gone())return false;
    const x=Number(at?.x),y=Number(at?.y);
    if(!Number.isFinite(x)||!Number.isFinite(y))return false;
    if(kind!=='win'&&kind!=='ko')return false;
    const cel=this.cel||this._celBuild();
    if(!cel)return false;
    

    cel.play(kind,surface.hostX+x,surface.hostY+y);
    this.invalidate();
    return true;
  }
  
  celebrateSoon(surface,kind){
    if(surface!==this.active||!surface.celebrations||this.fallen||!this.renderer||kind!=='ko'||this._gone())return false;
    const cel=this.cel||this._celBuild();
    if(!cel)return false;
    cel.soon();
    this.invalidate();
    return true;
  }
  
  celebrations(){return this.cel?this.cel.report():null;}
  
  




  

  _stormMake(){
    if(this.stL||this.stOff||!this.renderer||this.fallen||this._gone())return null;
    return this.stMade||(this.stMade=new StormGl(this,this._stormGlWays()[0]||0));
  }
  _stormGlBuild(){
    if(this.stL||this.stOff||!this.renderer||this.fallen||this._gone())return this.stL;
    for(const way of this._stormGlWays()){
      if(way===2&&this.stLimit)break;
      if(this._stormGlWay(way))return this.stL;
      if(this.stOff||!this.renderer||this.fallen||this._gone())return null;
    }
    this._stormGlRefused();
    return null;
  }
  async _stormGlStepped(step){
    let first=true;
    for(const way of this._stormGlWays()){
      if(way===2&&this.stLimit)break;
      if(!first)await step();
      first=false;
      if(this.stL||this.stOff||!this.renderer||this.fallen||this._gone())return;
      if(this._stormGlWay(way))return;
    }
    this._stormGlRefused();
  }
  
  _stormGlWays(){return glWays(STORM_GL_FRAGMENT,this.gl2);}
  
  _stormGlWay(way){
    
    const made=this.stMade;this.stMade=null;
    const L=made&&made.way===way?made:new StormGl(this,way);
    try{L.warm();}catch(error){this._fault(error);}
    if(this._linked(L.program)){
      this.stL=L;
      if(way>0)(this.worded||(this.worded=[])).push('storm'+way);
      this.textures?.account('storm',L.bufferBytes);
      return L;
    }
    if(this.stSaid===undefined){const h=this._heard(L.program);this.stSaid=h.said;this.stLimit=h.limit;}
    try{L.destroy();}catch(_){}
    return null;
  }
  

  _stormGlRefused(){
    if(this.stLimit){(this.limited||(this.limited=[])).push('storm');stormLimitKeep(this.gpuWords);}
    else this._fault(programRefused('hr-storm',this.stSaid||''));
    this.stL=null;this.stOff=true;
  }
  
  _stormCanPrepare(){
    return !this.lost&&!this.away&&!this.faultHeld&&!pageAway()&&this.active.stormFull!==false&&this._stormRoom();
  }
  


  _stormGpuStart(after){
    this.stWaiting=false;
    if(this.fallen||!stormOn()||stormForced()==='webgl'||stormForced()==='rich'||this._stormChipHeld())return;
    const G=this.stG;if(G&&(G.ready||G.dead||G.starting))return;
    clearTimeout(this.stTimer);
    this.stTimer=setTimeout(()=>{
      this.stTimer=0;
      if(this.fallen)return;
      


      if(this.active&&!this._stormCanPrepare()&&stormForced()!=='webgpu'&&!stormWebKit()){
        try{if(typeof globalThis.navigator?.gpu?.requestAdapter==='function'){this.stWaiting=true;return;}}catch(_){}
      }
      const g=this.stG||(this.stG=new StormGpu(this));
      if(g.ready||g.dead||g.starting)return;
      g.starting=true;
      let fb=false;try{fb=loopbackHost();}catch(_){fb=false;}
      g.start(fb).then(ok=>{g.starting=false;if(ok)this._stormPlace();},()=>{g.starting=false;});
    },after>=0?after:STORM_START_AFTER_MS);
  }
  
  _stormPlace(){
    const G=this.stG;if(!G||!G.canvas)return;
    const s=this.active,root=s&&this.canvas?this.canvas.parentNode:null,D=this.deck;
    G.place(root,D&&D.el.parentNode===root?D.el:null,s&&s.deckZ>0?s.deckZ:DECK_Z);
  }
  
  _stormRestart(){if(!this.fallen)this._stormGpuStart(STORM_RESTART_AFTER_MS);}
  

  _stormChipHeld(){
    if(stormForced()==='webgpu')return false;
    return this.stCap!==''||performance.now()<this.stKeptUntil;
  }
  

  _stormKeptRead(){
    if(stormForced())return;
    const k=stormKept(),t=Date.now(),at=performance.now();
    if(k.gpu.until>t){this.stKeptUntil=at+(k.gpu.until-t);this.stUntil=Math.max(this.stUntil,this.stKeptUntil);}
    if(k.rich.until>t)this.stRichUntil=Math.max(this.stRichUntil,at+(k.rich.until-t));
  }
  
  _stormKeep(form,bad){if(!stormForced())stormKeep(form,bad);}
  
  _stormFloor(){const pace=this.paceMs>FRAME_MS?1000/this.paceMs:60;return STORM_FLOOR*Math.min(30,pace);}
  

  _stormForm(surface){
    const f=stormForced(),G=this.stG,up=!!G&&G.ready&&!!G.canvas;
    if(f==='webgl'||f==='rich'||!up)return 'webgl';
    if(f==='webgpu')return 'webgpu';
    if(surface.stormCap==='webgl'||surface.stormCap==='simple')return 'webgl';
    if(surface.stormFull===false||performance.now()<this.stUntil)return 'webgl';
    if(!this._stormRoom()){this.stRoomed++;return 'webgl';}
    return 'webgpu';
  }
  

  _stormRoom(){
    const ms=this.stRoomMs;
    if(!(ms>0)){this.stRoomFps=0;return true;}
    const fps=1000/ms,pace=this.paceMs>FRAME_MS?1000/this.paceMs:60;
    this.stRoomFps=Math.round(fps*10)/10;
    return fps>=STORM_ROOM*Math.min(60,pace);
  }
  


  _stormRich(surface){
    const f=stormForced();
    if(f==='rich')return true;
    if(f==='webgl'||surface.stormCap==='simple'||surface.stormFull===false||surface.stormHalf===true)return false;
    if(performance.now()<this.stRichUntil||performance.now()<this.stHalfUntil)return false;
    return this._stormRoom();
  }
  

  storm(surface,o){
    if(surface!==this.active||!surface.stormOn||this.fallen||!this.renderer||this._gone())return false;
    const num=v=>{const n=Number(v);return Number.isFinite(n)?n:NaN;};
    const x=num(o?.x),y=num(o?.y),b=o?.box,bx=num(b?.x),by=num(b?.y),bw=num(b?.w),bh=num(b?.h);
    if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(bx)||!Number.isFinite(by)||!(bw>0)||!(bh>0))return false;
    const hx=surface.hostX,hy=surface.hostY,keep=[];
    for(const k of Array.isArray(o.keep)?o.keep:[]){
      if(keep.length>=STORM_KEEP_MAX)break;
      const kx=num(k?.x),ky=num(k?.y),kw=num(k?.w),kh=num(k?.h);
      if(Number.isFinite(kx)&&Number.isFinite(ky)&&kw>0&&kh>0)keep.push({x:hx+kx,y:hy+ky,w:kw,h:kh});
    }
    const sd=Number(o.seed)>>>0,at=performance.now(),held=stormForced()!=='';
    this._stormStop();
    
    if(!held&&at<this.stNoneUntil)return false;
    
    if(this.stKeptUntil>0&&at>=this.stKeptUntil){this.stKeptUntil=0;if(!this.stG&&!this.stTimer)this._stormGpuStart();}
    const play={surface,x:hx+x,y:hy+y,box:{x:hx+bx,y:hy+by,w:bw,h:bh},keep,seed:sd||((Math.random()*4294967295)>>>0)||1,
      form:'',handed:false,half:surface.stormHalf===true||!held&&at<this.stHalfUntil,t0:-1,at:-1,same:0,lastAt:0,gap:false,frames:0,bins:[0,0,0,0],
      ws:[],wFrom:-1,cut:0};
    let form=this._stormForm(surface);
    if(form==='webgpu'){
      const G=this.stG;this._stormPlace();
      if(!G.begin(play,this.renderer.screen.width,this.renderer.screen.height,this.dpr))form='webgl';
    }
    if(form==='webgl'&&!(this.stL||this._stormGlBuild()))return false;
    if(form==='webgl')play.rich=this._stormRich(surface);
    play.form=form;this.stPlay=play;
    if(form==='webgpu')this.stats.stGpu++;else{this.stats.stGl++;if(play.rich)this.stats.stRich++;}
    this.invalidate();
    return form;
  }
  


  _stormFrame(p,now){
    if(p.at===now){
      

      if(++p.same>STORM_STUCK_RENDERS){const gl=p.form==='webgl';this._stormEnd(p,now);return gl;}
      return p.form==='webgl';
    }
    p.at=now;p.same=0;
    if(p.t0<0)p.t0=now;
    const tau=(now-p.t0)/1000;
    if(tau>STORM_TIMES.end){const gl=p.form==='webgl';this._stormEnd(p,now);return gl;}
    

    if(p.lastAt>0&&now-p.lastAt>=1000){p.gap=true;p.ws.length=0;p.wFrom=now;}
    p.frames++;p.bins[Math.min(3,Math.floor(tau))]++;p.lastAt=now;
    

    if(p.wFrom<0)p.wFrom=now;
    const ws=p.ws;ws.push(now);while(ws.length>0&&ws[0]<=now-STORM_WATCH_MS)ws.shift();
    if(now-p.wFrom>=STORM_WATCH_MS&&ws.length<STORM_CUT*this._stormFloor()*STORM_WATCH_MS/1000&&stormForced()===''&&stormWatchOn()&&!this._stormCut(p,now))return p.form==='webgl';
    if(p.form==='webgpu'){
      const G=this.stG;
      if(G&&G.frame(now,tau))return false;
      try{G?.end();}catch(_){}
      p.form='webgl';p.handed=true;this.stats.stHanded++;
      if(!(this.stL||this._stormGlBuild())){this._stormEnd(p,now);return false;}
    }
    return true;
  }
  



  _stormCut(p,now){
    this.stats.stCut++;p.cut++;p.ws.length=0;p.wFrom=now;
    const at=performance.now(),back=b=>Math.min(STORM_BACK_MAX_MS,b>0?b*2:STORM_BACK_MS);
    if(p.form==='webgpu'){
      this.stBack=back(this.stBack);this.stUntil=at+this.stBack;this._stormKeep('gpu',true);
      try{this.stG?.end();}catch(_){}
      p.form='webgl';p.rich=false;
      if(this.stL||this._stormGlBuild())return true;
      this._stormEnd(p,now);return false;
    }
    if(p.rich===true){this.stRichBack=back(this.stRichBack);this.stRichUntil=at+this.stRichBack;this._stormKeep('rich',true);p.rich=false;return true;}
    if(p.half!==true){this.stHalfBack=back(this.stHalfBack);this.stHalfUntil=at+this.stHalfBack;p.half=true;return true;}
    this.stNoneBack=back(this.stNoneBack);this.stNoneUntil=at+this.stNoneBack;
    this._stormEnd(p,now);return false;
  }
  


  _stormEnd(p,now){
    if(this.stPlay===p)this.stPlay=null;
    if(p.form==='webgpu'||p.handed)try{this.stG?.end();}catch(_){}
    const span=p.lastAt>p.t0?(p.lastAt-p.t0)/1000:0;
    if(!(span>=1)||p.gap===true)return;
    const fps=(p.frames-1)/span,whole=Math.max(1,Math.min(3,Math.floor(span)));
    let low=Infinity;for(let i=0;i<whole;i++)low=Math.min(low,p.bins[i]);
    const floor=this._stormFloor(),missed=fps<floor||low<floor;
    this.stLow=this.stLow>0?Math.min(this.stLow,low):low;
    if(missed)this.stats.stMiss++;
    if(p.form==='webgpu'&&!p.handed){
      if(missed){this.stBack=Math.min(STORM_BACK_MAX_MS,this.stBack>0?this.stBack*2:STORM_BACK_MS);this.stUntil=performance.now()+this.stBack;}
      else{this.stBack=0;this.stUntil=0;}
      this._stormKeep('gpu',missed);
    }
    if(p.form==='webgl'&&p.rich===true&&!p.handed){
      if(missed){this.stRichBack=Math.min(STORM_BACK_MAX_MS,this.stRichBack>0?this.stRichBack*2:STORM_BACK_MS);this.stRichUntil=performance.now()+this.stRichBack;}
      else{this.stRichBack=0;this.stRichUntil=0;}
      this._stormKeep('rich',missed);
    }
    this.stRuns.push({form:p.cut>0?'cut':p.handed?'handed':p.rich===true?'rich':p.form,fps:Math.round(fps*10)/10,low,missed});if(this.stRuns.length>8)this.stRuns.shift();
  }
  
  _stormStop(){
    const p=this.stPlay;if(!p)return;
    this.stPlay=null;
    try{this.stG?.end();}catch(_){}
    if(p.form==='webgl'&&!this.fallen&&this.renderer){this.dirty=true;try{this.invalidate();}catch(_){}}
  }
  
  storms(){
    if(!stormOn()&&!this.stG&&!this.stL)return null;
    const p=this.stPlay;
    return {on:stormOn(),forced:stormForced(),gpu:this.stG?this.stG.report():null,gl:this.stL?this.stL.report():null,glOff:this.stOff,limit:this.stLimit,limitKept:this.stLimitKept,
      play:p?{form:p.form,handed:p.handed,frames:p.frames,tau:p.t0>=0?Math.round((this.nowMs-p.t0))/1000:0,rich:p.rich===true,half:p.half===true,cut:p.cut}:null,
      cap:this.stCap,kept:Math.max(0,Math.round(this.stKeptUntil-performance.now())),richUntil:Math.max(0,Math.round(this.stRichUntil-performance.now())),
      halfUntil:Math.max(0,Math.round(this.stHalfUntil-performance.now())),noneUntil:Math.max(0,Math.round(this.stNoneUntil-performance.now())),
      until:Math.max(0,Math.round(this.stUntil-performance.now())),back:this.stBack,runs:this.stRuns.slice(),room:{fps:this.stRoomFps,held:this.stRoomed},
      counts:{gpu:this.stats.stGpu,gl:this.stats.stGl,miss:this.stats.stMiss,handed:this.stats.stHanded,rich:this.stats.stRich,cut:this.stats.stCut}};
  }
  
  


  






  _showMake(){
    if(this.showL||this.showOff||!this.renderer||this.fallen||this._gone())return null;
    return this.showMade||(this.showMade=new ShowLights(this,this.showWd||(this.showWd=glWordings())));
  }
  _showBuild(){
    if(this.showL||this.showOff||!this.renderer||this.fallen||this._gone())return this.showL;
    return this._showDone(this._wordedBuild(this._showF()));
  }
  async _showStepped(step){
    if(this.showL||this.showOff||!this.renderer||this.fallen||this._gone())return;
    const f=this._showF();f.step=step;f.done=()=>!!(this.showL||this.showOff);
    this._showDone(await this._wordedStepped(f));
  }
  _showF(){
    return {make:wd=>{const made=this.showMade;this.showMade=null;return made||new ShowLights(this,wd);},
      wd:this.showWd||(this.showWd=glWordings()),only:undefined,drop:glDrop};
  }
  
  _showDone(L){
    if(L===null){this.showL=null;this.showOff=true;return null;}
    if(!L)return this.showL;
    this.showL=L;
    this.textures?.account('show',L.bufferBytes);
    return L;
  }
  

  showTell(surface,o){
    if(!surface.showOn||this.fallen||!this.renderer||this._gone())return false;
    const L=this.showL||this._showBuild();
    if(!L)return false;
    const n=SHOW_STAGES_MAX,stages=new Array(n).fill(null),targets=new Array(n).fill(null),closed=new Array(n).fill(false);
    const list=(v,i)=>Array.isArray(v)?v[i]:undefined;
    for(let i=0;i<n;i++){
      const b=list(o.stages,i);
      const x=Number(b?.x),y=Number(b?.y),w=Number(b?.w),h=Number(b?.h),r=Number(b?.r);
      if(Number.isFinite(x)&&Number.isFinite(y)&&w>0&&h>0&&Number.isFinite(w)&&Number.isFinite(h))stages[i]={x,y,w,h,r:Number.isFinite(r)&&r>0?r:0};
      const c=list(o.targets,i);
      const cx=Number(c?.x),cy=Number(c?.y),cs=Number(c?.s),cf=Number(c?.f),cw=Number(c?.w);
      
      if(stages[i]&&Number.isFinite(cx)&&Number.isFinite(cy)){
        const s0=Number.isFinite(cs)&&cs>0?cs:0;
        

        targets[i]={x:cx,y:cy,s:s0,f:Number.isFinite(cf)?cf:cy+s0/2,w:Number.isFinite(cw)&&cw>0?cw:s0,uid:String(c.uid??'')||('c'+i)};
      }
      closed[i]=list(o.closed,i)===true;
    }
    
    const order=[];for(let i=0;i<n;i++)if(stages[i])order.push(i);
    order.sort((a,b)=>stages[a].x-stages[b].x);
    const lamps=SHOW_BEAM_LIST.map((_,j)=>order.length===SHOW_BEAM_LIST.length?order[j]:order.length===1&&j===1?order[0]:order.length===2&&j!==1?order[j>>1]:-1);
    surface.showTold={rm:o.rm===true,stages,targets,closed,lamps,at:showNow(performance.now())};
    L.stats.tells++;
    

    L.fresh=true;this.invalidate();
    return true;
  }
  
  showGlint(surface,i){
    if(surface!==this.active||!surface.showOn?.sheen||!surface.showTold||surface.showTold.rm||!this.showL||this.fallen)return false;
    if(!(Number.isInteger(i)&&i>=0&&i<SHOW_STAGES_MAX)||!surface.showTold.stages[i]||surface.showTold.closed[i])return false;
    this.showL.glint(i);
    this.invalidate();
    return true;
  }
  
  showMoment(surface,kind,at){
    if(surface!==this.active||!surface.showOn?.mood||!surface.showTold||surface.showTold.rm||!this.showL||this.fallen)return false;
    const x=Number(at?.x),y=Number(at?.y);
    if(!Number.isFinite(x)||!Number.isFinite(y)||(kind!=='win'&&kind!=='ko'))return false;
    this.showL.moment(kind,surface.hostX+x,surface.hostY+y);
    this.invalidate();
    return true;
  }
  
  showReport(){return this.showL?this.showL.report():null;}
  
  







  


  _trickMake(){
    if(this.tlWarm||this.tlOff||!this.renderer||this.fallen||this._gone())return null;
    if(this.rend!=='webgl2'){this.tlOff=true;return null;}
    return this.tl||(this.tl=new TrickLooks(this,this.tlWd||(this.tlWd=glWordings())));
  }
  _trickBuild(only){
    if(this.tlWarm||this.tlOff||!this.renderer||this.fallen||this._gone())return this.tl;
    

    if(this.rend!=='webgl2'){this.tlOff=true;return null;}
    return this._trickDone(this._wordedBuild(this._trickF(only)),only);
  }
  async _trickStepped(only,step){
    if(this.tlWarm||this.tlOff||!this.renderer||this.fallen||this._gone())return;
    if(this.rend!=='webgl2'){this.tlOff=true;return;}
    const f=this._trickF(only);f.step=step;f.done=()=>!!(this.tlWarm||this.tlOff);
    this._trickDone(await this._wordedStepped(f),only);
  }
  
  _trickF(only){
    return {make:wd=>this.tl||(this.tl=new TrickLooks(this,wd)),wd:this.tlWd||(this.tlWd=glWordings()),only,
      drop:L=>{if(this.tl===L)this.tl=null;glDrop(L);}};
  }
  _trickDone(L,only){
    if(L===null){this.tl=null;this.tlOff=true;return null;}
    if(!L)return this.tl;
    if(only===undefined||only==='look'){this.tlWarm=true;this.textures?.account('tricks',L.bufferBytes);}
    return L;
  }
  
  trickTell(surface,list,step){
    if(surface!==this.active||!surface.trickOn||this.fallen||!this.renderer||this._gone())return false;
    const L=this.tlWarm?this.tl:this._trickBuild();
    if(!L)return false;
    const hx=surface.hostX,hy=surface.hostY,out=[];
    if(Array.isArray(list))for(const q of list){
      if(!q||typeof q!=='object')continue;
      const x=Number(q.x),y=Number(q.y);
      if(!Number.isFinite(x)||!Number.isFinite(y))continue;
      out.push(hx===0&&hy===0?q:Object.assign({},q,{x:x+hx,y:y+hy,o:q.o&&q.o.floor>0||q.o&&q.o.walls?Object.assign({},q.o,q.o.floor>0?{floor:q.o.floor+hy}:null,q.o.walls?{walls:[q.o.walls[0]+hx,q.o.walls[1]+hx]}:null):q.o}));
    }
    L.tell(out,this.nowMs>0?this.nowMs:performance.now(),step);
    this.invalidate();
    return true;
  }
  
  trickReport(){return this.tl?this.tl.report():null;}
  abilityReport(){
    const a=this.abilities;
    return a?Object.assign({active:a.active,bytes:a.bytes},a.stats):null;
  }
  


  warm(only){
    if(!this.renderer||this._gone())return false;
    const P=this.P;
    
    const batches=[];
    if(this.edgeSumOk&&!this.esWarm&&(only===undefined||only===V_EDGESUM))this.esWarm=new P.BufferImageSource({resource:new Float32Array(4*EDGE_W),width:EDGE_W,height:1,
      format:'rgba32float',alphaMode:'no-premultiply-alpha',scaleMode:'nearest',addressMode:'clamp-to-edge',autoGenerateMipmaps:false});
    for(let v=0;v<FRAGMENTS.length;v++)for(let i=0;i<BLEND_MODES.length;i++){
      if(v===V_EDGESUM&&!this.edgeSumOk||only!==undefined&&v!==only)continue;
      batches.push({src:v===V_SOLID||v===V_GRAD?this.masks.src:v===V_EDGESUM?this.esWarm:this.white,comp:i,smooth:v===V_EDGESUM?0:1,variant:v,start:0,count:6});
    }
    if(!batches.length)return false;
    const rt=P.RenderTexture.create({width:4,height:4,resolution:1});
    const l={iso:[0,0,4,4],geom:this.compGeom,bn:batches.length,batches};
    const V=this.compVerts,U=this.compU32,pts=[0,0,0,0,4,0,1,0,4,4,1,1,0,4,0,1];
    plainQuad(V,U,pts,0,[0.5,0.5,0.5,0.5]);
    this.compVbuf.update(4*VERT_BYTES);
    this.isoLayer=l;this.warming=true;
    try{this.renderer.render({container:this.isoRoot,target:rt,clear:true,clearColor:[0,0,0,0]});}finally{this.warming=false;this.isoLayer=null;this.unbind(rt.source);rt.destroy(true);}
    return true;
  }
  
  



  mark(){const s=this.stats,w=this.raw;this.densLow=w&&this.dens<1?Math.min(1,densityOf(w.dpr,this.dens)/w.dpr):1;return {renders:s.renders,draws:s.draws,binds:s.binds,targets:s.targets,overdraw:s.overdraw,gaps:s.gaps.slice(),gapMax:s.gapMax,
    lost:s.lost,restored:s.restored,skipped:s.skipped,faults:s.faults,hatched:s.hatched,exotic:s.exotic,fallback:s.fallback,
    
    stGpu:s.stGpu,stGl:s.stGl,stMiss:s.stMiss,stHanded:s.stHanded,stRich:s.stRich,stCut:s.stCut,stLow:(this.stLow=0)};}
  report(mark){
    const s=this.stats,m=mark&&mark.gaps?mark:null;
    const since=k=>Math.max(0,(s[k]||0)-(m&&typeof m[k]==='number'?m[k]:0));
    

    const T=this.textures;
    const n=s.renders-(m?m.renders:0),mean=(v,w)=>n>0?Math.round((v-(m?w:0))/n*100)/100:0;
    
    let total=0;const g=new Uint32Array(GAP_BINS);
    for(let i=0;i<GAP_BINS;i++){g[i]=s.gaps[i]-(m?m.gaps[i]:0);total+=g[i];}
    let p99=0,top=0;
    if(total>0){let need=Math.ceil(total*0.99),acc=0;for(let i=0;i<GAP_BINS;i++){acc+=g[i];if(acc>=need){p99=i;break;}}
      for(let i=GAP_BINS-1;i>=0;i--)if(g[i]>0){top=i;break;}
      if(top===GAP_BINS-1)top=Math.round(s.gapMax);}
    return {rend:this.rend,why:this.why,family:this.family,scale:this.scale,step:this.step,
      
      lowScale:Math.round(this.densLow*100)/100,
      texMb:T?Math.round(T.peak/1048576*10)/10:0,
      

      texSet:this.textures?.set==='astc'?'astc':'webp',
      lost:since('lost'),restored:since('restored'),skipped:since('skipped'),fallback:s.fallback&&!(m&&m.fallback===true),renders:s.renders,frames:s.frames,faults:since('faults'),
      overdraw:mean(s.overdraw,m&&m.overdraw),draws:mean(s.draws,m&&m.draws),binds:mean(s.binds,m&&m.binds),targets:mean(s.targets,m&&m.targets),
      p99Ms:p99,longestMs:top,
      hatched:since('hatched'),exotic:since('exotic'),
      



      ...(stormOn()?{fx:this.stG&&this.stG.ready?'webgpu':this.stOff&&this.stLimit?'none':'webgl',fxWhy:this.stG&&this.stG.ready?'':this.stOff&&this.stLimit?'limit':
          this.stG?this.stG.why||'device':stormForced()==='webgl'||stormForced()==='rich'?'webgl':
          this.stCap!==''?'switch':this.stKeptUntil>0?'kept':'',
        stGpu:since('stGpu'),stGl:since('stGl'),stMiss:since('stMiss'),stHanded:since('stHanded'),stRich:since('stRich'),stCut:since('stCut'),stLow:this.stLow>0?this.stLow:0}:{}),
      warnings:this.P?.warnings?.().length||0};
  }
  skipped(){return {...this.skippedBy};}
  

  vectors(){
    const M=this.masks,G=this.grads;
    return M?{rasters:M.rasters,pixels:M.pixels,hits:M.hits,resets:M.resets,frees:M.frees,atlasW:M.w,atlasH:M.h,cells:M.nc,figures:M.nf,parts:M.np,gradRows:G.n,
      hatched:this.stats.hatched,exotic:this.stats.exotic,levels:this.stats.levels,small:this.stats.small,smallFull:this.stats.smallFull,
      edgeSum:this.stats.edgeSum,bands:this.stats.bands,bandQuads:this.stats.bandQuads,noClip:this.stats.noClip,layCopy:this.stats.layCopy,tideCopy:this.stats.tideCopy,draws:this.stats.draws,
      bottomMade:this.stats.bottomMade,bottomLaid:this.stats.bottomLaid,bottomOld:this.stats.bottomOld,bottomNo:this.stats.bottomNo,bottomK:this.bottom.k,bottomNeed:this.bottom.need,bottomOk:this.bottomOk,
      esSent:this.stats.esSent,esHeld:this.stats.esHeld,esBytes:this.stats.esBytes}:null;
  }
  

  layerPixels(layer){
    if(!this.renderer||this._gone())return null;
    this._render(true);
    
    const M=this.masks,G=this.grads;
    if(M&&(layer.changed||!layer.built||layer.short||(layer.usesMask&&layer.maskEpoch!==M.epoch)||(layer.usesGrad&&layer.gradEpoch!==G.epoch)))this._buildNow(layer);
    const P=this.P,gl=this.gl,w=layer.w,h=layer.h;
    if(!(w>0&&h>0))return new Uint8Array(0);
    const rt=P.RenderTexture.create({width:w,height:h,resolution:1,antialias:false});
    const out=new Uint8Array(w*h*4),keep=layer.iso;
    this._packFresh(layer);
    layer.iso=[0,0,w,h];this.isoLayer=layer;
    try{
      this.renderer.render({container:this.isoRoot,target:rt,clear:true,clearColor:[0,0,0,0]});
      this.renderer.renderTarget.bind({target:rt,clear:false});
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,out);
    }finally{this.isoLayer=null;layer.iso=keep;layer.rtDirty=true;this.unbind(rt.source);rt.destroy(true);}
    return out;
  }
  


  _buildNow(l){
    const M=this.masks,G=this.grads;
    for(let pass=0;;pass++){
      l.build(this.frame);
      if(!(M.overflow||G.overflow))break;
      if(pass>=4){this.stats.skipped++;this.skippedBy['atlas(full)']=(this.skippedBy['atlas(full)']||0)+1;M.overflow=G.overflow=false;break;}
      const src=M.src;
      M.settle(pass);G.settle();
      if(M.src!==src){
        this.unbind(src);
        this.shaders[V_MASK].resources.uMask=M.src;
        try{src.destroy();}catch(_){}
      }
    }
    M.flush();G.flush();
  }
  



  readLayer(l,x,y,w,h){
    if(!this.renderer||this.fallen||!l||!(w>0&&h>0)||this._gone())return null;
    const gl=this.gl,max=gl?gl.getParameter(gl.MAX_TEXTURE_SIZE)|0:0;
    if(!(w<=max&&h<=max))return null;
    const P=this.P,iso=l.iso,keep=[iso[0],iso[1],iso[2],iso[3]];
    let rt=null,out=null;
    try{
      

      const M=this.masks,G=this.grads;
      if(l.changed||!l.built||l.short||(l.usesMask&&l.maskEpoch!==M.epoch)||(l.usesGrad&&l.gradEpoch!==G.epoch)){this._buildNow(l);this.dirty=true;this.invalidate();}
      rt=P.RenderTexture.create({width:w,height:h,resolution:1,antialias:false});
      this._packFresh(l);
      iso[0]=x;iso[1]=y;iso[2]=w;iso[3]=h;
      this.isoLayer=l;
      this.renderer.render({container:this.isoRoot,target:rt,clear:true,clearColor:[0,0,0,0]});
      const got=this.renderer.texture.getPixels(rt),src=got.pixels,data=new Uint8ClampedArray(w*h*4);
      for(let i=0;i<data.length;i+=4){
        const a=src[i+3];
        if(a===0)continue;
        if(a===255){data[i]=src[i];data[i+1]=src[i+1];data[i+2]=src[i+2];data[i+3]=255;continue;}
        const k=255/a;data[i]=Math.round(src[i]*k);data[i+1]=Math.round(src[i+1]*k);data[i+2]=Math.round(src[i+2]*k);data[i+3]=a;
      }
      out=new ImageData(data,w,h);
      this.stats.reads++;
    }catch(error){this._fault(error);out=null;}
    finally{
      this.isoLayer=null;iso[0]=keep[0];iso[1]=keep[1];iso[2]=keep[2];iso[3]=keep[3];
      if(rt){this.unbind(rt.source);try{rt.destroy(true);}catch(_){}}
    }
    return out;
  }
}
let PAGE_STAGE=null;
const StageApi=Object.freeze({
  
  page(){return PAGE_STAGE||(PAGE_STAGE=new Stage());},
  pace,
  FRAME_MS,
});







function fits(url,options){
  const st=PAGE_STAGE;
  if(!st||!st.settled||!st.renderer||st.fallen||!st.textures)return false;
  try{return st.textures.fits(url,options)===true;}catch(error){try{app?.fault?.(error,'MatchRenderer');}catch(_){}return false;}
}
function hold(url,options){
  const st=PAGE_STAGE;
  if(!st||!st.settled||!st.renderer||st.fallen||!st.textures)return null;
  try{return st.textures.hold(url,options)||null;}catch(error){try{app?.fault?.(error,'MatchRenderer');}catch(_){}return null;}
}
function prefetch(list,options){
  const alongside=!!(options&&typeof options==='object'&&options.alongside===true);
  if(!alongside)aheadStop('again');
  const st=PAGE_STAGE;
  if(st&&st.settled&&st.renderer&&!st.fallen&&st.textures)return st.textures.prefetch(list,{alongside});
  const fact=options&&typeof options==='object'?options.astc:undefined;
  if(fact!==true&&fact!==false)return aheadNone(list,'off');
  const job=readAhead(list,{astc:fact===true&&!(st&&st.fallen),here:()=>false,
    fault:error=>{try{app?.fault?.(error,'MatchRenderer');}catch(_){}},
    begin:j=>{AHEAD=j;AHEADS.add(j);},end:j=>{AHEADS.delete(j);if(AHEAD===j){AHEAD=null;for(const o of AHEADS)AHEAD=o;}}});
  return {stop(){job.stop('stopped');},done:job.done};
}

function boardUp(stage){Attractions.stop(true);aheadStop('match');stage?.textures?.prefetchStop('match');}






async function surfaceFor(options={}){
  const stage=StageApi.page();
  boardUp(stage);
  const answer=await stage.start({server:options.server,override:options.override});
  
  if(stage.fallen)return {surface:CanvasSurface,rend:stage.rend,why:stage.why,stage,scale:1,step:''};
  if(answer.rend==='canvas'||!stage.renderer)return {surface:CanvasSurface,rend:answer.rend,why:answer.why,stage,scale:1,step:''};
  if(stage.lost)return {surface:CanvasSurface,rend:'canvas',why:'lost',stage,scale:1,step:''};
  const surface=stage.surface({root:options.root,host:options.host,strict:options.strict===true,scale:options.scale,step:options.step,celebrate:options.celebrate});
  return {surface,rend:answer.rend,why:answer.why,stage,scale:surface.scale,step:surface.step};
}



function surfaceNow(options={}){
  const stage=StageApi.page();
  boardUp(stage);
  if(!stage.settled)return null;
  if(stage.rend==='canvas'||!stage.renderer||stage.fallen)return {surface:CanvasSurface,rend:stage.rend,why:stage.why,stage,scale:1,step:''};
  
  if(stage.lost)return {surface:CanvasSurface,rend:'canvas',why:'lost',stage,scale:1,step:''};
  
  const fit=options.server===undefined?{}:stage.fit(options.server);
  if(fit.canvas)return {surface:CanvasSurface,rend:'canvas',why:'family',stage,scale:1,step:fit.step};
  const surface=stage.surface({root:options.root,host:options.host,strict:options.strict===true,scale:fit.scale,step:fit.step,celebrate:fit.celebrate,storm:fit.storm});
  return {surface,rend:stage.rend,why:stage.why,stage,scale:surface.scale,step:surface.step};
}




const Attractions = (() => {
  const art = {
    fx: '/img/rivals/effects/fx.webp?v=65ffe1efc9708201',
    rays: '/img/rivals/effects/rays.webp?v=d98174a650c1fdf3',
    rail: '/img/rivals/effects/rail.webp?v=dd3bc9c55e45a58d',
    cabs: '/img/rivals/effects/cabs.webp?v=d1b6ae2cce258f82',
    faces: '/img/rivals/effects/faces.webp?v=a59c8c34f8cd367d',
    cards: '/img/rivals/effects/cards.webp?v=f7a9b9c5bb9f4252',
    prince: '/img/rivals/effects/prince.webp?v=22320a1bcd602ed4',
    back: '/img/rivals/effects/back.webp?v=054143b5214134cb',
    duck: '/img/rivals/effects/duck.webp?v=6ee2eb11c226e405',
    fish: '/img/rivals/effects/fish.webp?v=c3a5491af8707374',
    caustic: '/img/rivals/effects/caustic.webp?v=61cff1820687c502',
    left: '/img/rivals/effects/glove-left.webp?v=41335b580a1adf2c',
    right: '/img/rivals/effects/glove-right.webp?v=5769c60f94814c27',
    avatar1: '/img/rivals/effects/arrival-1.webp?v=53cf37bd8cf07a07',
    avatar2: '/img/rivals/effects/arrival-2.webp?v=895e8406dcb0442a',
    avatar3: '/img/rivals/effects/arrival-3.webp?v=af0b8fae80c74718',
    avatar4: '/img/rivals/effects/arrival-4.webp?v=b843bc8d4e995c13',
    avatar5: '/img/rivals/effects/arrival-5.webp?v=5edb3126b52f6329',
    avatar7: '/img/rivals/effects/arrival-7.webp?v=3a334743932454e3',
    avatar8: '/img/rivals/effects/arrival-8.webp?v=98937ada3750f02e',
    avatar9: '/img/rivals/effects/arrival-9.webp?v=ca7e1a929fda0015',
    avatar10: '/img/rivals/effects/arrival-10.webp?v=64a7f958d166cc04',
    avatar11: '/img/rivals/effects/arrival-11.webp?v=0c3a00e0c07c37c2',
    avatar12: '/img/rivals/effects/arrival-12.webp?v=dc3afb2c6b676ebd',
    avatar13: '/img/rivals/effects/arrival-13.webp?v=270e25f42c915cf0',
    avatar14: '/img/rivals/effects/arrival-14.webp?v=01df2aa1d4c8be0e',
    avatar15: '/img/rivals/effects/arrival-15.webp?v=2c3400447c52bc9f',
    avatar16: '/img/rivals/effects/arrival-16.webp?v=5aa2c8732c7fb3ca',
    avatar17: '/img/rivals/effects/arrival-17.webp?v=f5ba4cca3a07ea85',
    avatar18: '/img/rivals/effects/arrival-18.webp?v=7de90c6aae3ecce5',
  };
  const themes = [
    {main: 0xfe455a, trim: 0xffbf1d, emblem: 31, rail: 0}, 
    {main: 0xff7522, trim: 0xffce4d, emblem: 18, rail: 1}, 
    {main: 0xff3791, trim: 0x25afff, emblem: 23, rail: 2}, 
    {main: 0xf44323, trim: 0xffaa19, emblem: 13, rail: 3}, 
    {main: 0xb42bfa, trim: 0xff9b13, emblem: 5, rail: 0}, 
    {main: 0x028ffa, trim: 0x07fff8, emblem: 29, rail: 4}, 
    {main: 0x0dccff, trim: 0xf273d8, emblem: 22, rail: 5}, 
    {main: 0xff8421, trim: 0xff3486, emblem: 23, rail: 2}, 
    {main: 0x7647ff, trim: 0x22efff, emblem: 14, rail: 1}, 
    {main: 0x12bc65, trim: 0xeeff55, emblem: 15, rail: 5}, 
    {main: 0xff5633, trim: 0x22baff, emblem: 26, rail: 3}, 
    {main: 0x1a55ff, trim: 0xf934ff, emblem: 34, rail: 4}, 
    {main: 0x8e27ff, trim: 0x10aeff, emblem: 5, rail: 2}, 
    {main: 0x119bff, trim: 0xf849ba, emblem: 10, rail: 0}, 
    {main: 0x115dff, trim: 0x45fff5, emblem: 14, rail: 3}, 
    {main: 0x0535bc, trim: 0x06c8bf, emblem: 29, rail: 1}, 
    {main: 0xff3015, trim: 0xffc821, emblem: 35, rail: 4}, 
    {main: 0xff2a9c, trim: 0xffb51b, emblem: 28, rail: 5}, 
  ];
  const seconds = {royal: 5.8, express: 6.4, tide: 5.25, friends: 4.75};
  let current = null;
  function stop(forBoard = false) {
    
    
    
    try {
      if (forBoard && current?.waitingForReplay?.()) return;
      current?.stop();
    } catch (error) { fail(error); }
  }
  function available(stage) {
    return (
      stage?.settled &&
      stage.renderer &&
      stage.rend !== 'canvas' &&
      !stage.active &&
      !stage.surfaces.length &&
      !stage.lost &&
      !stage.away &&
      !stage.fallen &&
      !stage.gl.isContextLost()
    );
  }
  function files(kind, opts) {
    const arena = opts.arena;
    switch (kind) {
      case 'friends':
        return {fx: art.fx, [opts.side]: art[opts.side], a: opts.left, b: opts.right};
      case 'royal':
        return {fx: art.fx, rays: art.rays, prince: art.prince, cards: art.cards, back: art.back};
      case 'express':
        return {fx: art.fx, rays: art.rays, ...(arena === 5 ? {rail: art.rail} : {cabs: art.cabs, faces: art.faces})};
      case 'tide':
        return {
          fx: art.fx,
          scenery: opts.scenery,
          ...(arena === 6 ? {fish: art.fish, duck: art.duck, caustic: art.caustic} : {rays: art.rays, mascot: art['avatar' + arena]}),
        };
    }
  }
  
  
  const loading = new Map();
  function image(url, low = false) {
    if (!url) throw new Error('attraction_image');
    if (loading.has(url)) return loading.get(url);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    if (low) img.fetchPriority = 'low';
    img.src = url.startsWith('/') ? assetOrigin() + url : url;
    const task = img
      .decode()
      .then(() => img)
      .finally(() => loading.delete(url));
    loading.set(url, task);
    return task;
  }
  function warm(kind, side) {
    if (kind !== 'friends' || !available(PAGE_STAGE)) return;
    for (const url of [art.fx, art[side]]) if (url) image(url, true).catch(() => {});
  }
  async function play(kind, root, opts, ready) {
    const stage = PAGE_STAGE;
    const hours = opts.hours === true;
    if (!ready()) return;
    if (hours) {
      if (stage?.rend !== 'webgl2' || !themes[opts.arena - 1] || (!opts.borrow && !available(stage))) return;
    } else if (!seconds[kind] || !available(stage)) return;
    if ((kind === 'express' || kind === 'tide') && !themes[opts.arena - 1]) return;
    stop();
    const {renderer, glc, canvas} = stage;
    const bitmap = glc !== canvas;
    const layer = bitmap ? document.createElement('canvas') : canvas;
    const style = layer.style.cssText;
    const cancel = hours ? new AbortController() : null;
    let duration = opts.duration || seconds[kind], plan, release, previous, moved, tracing = false;
    let turn = 0, originX, originY, pausedAt;
    const input = {x: 0, y: 0, down: 0};
    let scene,
      raf,
      original,
      first,
      shown = false,
      pointer = null,
      box,
      attached = false,
      grab;
    const job = {stop: finish, waitingForReplay: opts.borrow ? () => !plan && ready() : null};
    current = job;
    function connected() {
      return current === job && available(stage) && ready() && (!attached || layer.isConnected);
    }
    function finish() {
      if (current !== job) return;
      current = null;
      cancel?.abort();
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', finish);
      window.removeEventListener('pagehide', finish);
      window.removeEventListener('resize', finish);
      window.removeEventListener('keydown', key, true);
      for (const name of gestures) root.removeEventListener(name, touch, true);
      grab?.remove();
      if (attached) {
        layer.remove();
        layer.style.cssText = style;
        delete layer.dataset.attraction;
        delete layer.dataset.arena;
      }
      
      try {
        scene?.destroy();
      } finally {
        try {
          if (original && !stage.active && !stage.lost) renderer.resize(...original);
          if (bitmap) layer.width = layer.height = 1;
        } finally {
          try { if (shown) opts.onStop?.(); } finally { release?.(); }
        }
      }
    }
    function key(event) {
      if (hours && event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
      if (event.key === 'Escape' || event.key === 'Tab') finish();
    }
    const gestures = ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'];
    function touch(event) {
      const start = event.type === 'pointerdown';
      if (start) {
        if (grab && event.target !== grab) {
          finish();
          return;
        }
        if (pointer !== null || event.isPrimary === false || event.button !== 0) return;
        pointer = event.pointerId;
        if (hours) {
          moved = false;
          originX = event.clientX;
          originY = event.clientY;
          if (kind === 'sky') tracing = true;
        }
        if (grab && event.isTrusted) grab.setPointerCapture(pointer);
      }
      if (pointer !== event.pointerId) return;
      if (event.type === 'pointerup' || event.type === 'pointercancel') {
        pointer = null;
        if (hours) {
          if (tracing) {
            scene.stroke(0, 0, false, true);
            tracing = false;
            first = undefined;
            pausedAt = 0.69;
            input.x = input.y = input.down = 0;
          }
          opts.scratch?.(0);
        }
        return;
      }
      input.x = Math.max(-1, Math.min(1, (event.clientX - box.left - box.width / 2) / (box.unit * 195)));
      input.y = Math.max(-1, Math.min(1, (box.top + box.height / 2 - event.clientY) / (box.unit * 422)));
      input.down = 1;
      if (hours) {
        if (Math.hypot(event.clientX - originX, event.clientY - originY) >= 7) moved = true;
        if (tracing) scene.stroke(input.x, input.y, start, false);
        else if (!start) {
          const dx = (event.clientX - previous.clientX) / box.width;
          turn += dx * (kind === 'needle' ? 8.5 : 4.9);
          opts.scratch?.(dx * 372 / Math.max(7, event.timeStamp - previous.timeStamp));
        }
        previous = event;
      }
    }
    if (hours) {
      document.addEventListener('visibilitychange', finish);
      window.addEventListener('pagehide', finish);
    }
    try {
      const images = {};
      if (hours) {
        
        
        const module = await import(assetOrigin() + '/js/after-hours/rivals-after-hours.js?v=1').catch(() => null);
        if (!module) return finish();
        if (current !== job || !ready()) return finish();
        plan = await module.prepare(kind, opts, art, themes[opts.arena - 1], image, stage, cancel.signal);
        if (current !== job || !ready()) return finish();
        duration = opts.duration || plan.end;
        release = opts.borrow?.();
      } else await Promise.all(
        Object.entries(files(kind, opts)).map(async ([name, url]) => {
          
          
          if (name === 'a' || name === 'b') {
            if (url) images[name] = await image(url).catch(() => null);
          } else images[name] = await image(url);
        }),
      );
      
      
      if (kind === 'friends' && !opts.draft && connected()) {
        await Ceremonies.printReady(root.querySelector('.vs-duel'))?.catch(() => {});
      }
      if (!connected()) return finish();
      const rect = root.getBoundingClientRect(),
        band = opts.band?.getBoundingClientRect();
      let area = band || rect;
      if (hours) {
        
        
        const unit = Math.min(rect.width / 390, rect.height / 730);
        area = {width: 390*unit, height: 844*unit,
          left: rect.left+(rect.width-390*unit)/2, top: rect.top+(rect.height-844*unit)/2};
      }
      if (!(area.width > 0 && area.height > 0)) return finish();
      
      
      const unit = band ? Math.min(area.width / 390, area.height / 240) : Math.min(area.width / 390, area.height / 740);
      box = {left: area.left, top: area.top, width: area.width, height: area.height, unit};
      const density = Math.min(2, window.devicePixelRatio || 1, 2048 / Math.max(area.height, area.width));
      const w = Math.round(area.width * density),
        h = Math.round(area.height * density);
      let out;
      if (bitmap) {
        layer.width = w;
        layer.height = h;
        out = layer.getContext('bitmaprenderer');
        if (!out) return finish();
      }
      original = [renderer.screen.width, renderer.screen.height, renderer.resolution];
      renderer.resize(w, h, 1);
      scene = hours ? plan.create() : makeScene(stage, kind, opts, images, area.width / unit, area.height / unit, density * unit);
      if (hours) {
        const deadline = performance.now() + 4000;
        while (!scene.warmed()) {
          await new Promise(resolve => setTimeout(resolve, 8));
          if (!connected() || performance.now() >= deadline) return finish();
        }
      }
      
      
      layer.setAttribute('aria-hidden', 'true');
      layer.dataset.attraction = kind;
      if (opts.arena) layer.dataset.arena = String(opts.arena);
      layer.style.cssText =
        'position:absolute;pointer-events:none;display:block;visibility:visible;z-index:5;left:' +
        (area.left - rect.left) +
        'px;top:' +
        (area.top - rect.top) +
        'px;width:' +
        area.width +
        'px;height:' +
        area.height +
        'px;';
      if (hours) {
        layer.style.zIndex = '102';
        layer.style.opacity = '0';
        layer.style.boxShadow = '0 0 0 100vmax #080e38';
      } else if (!stage.deck) layer.style.mixBlendMode = 'screen';
      attached = true;
      root.append(layer);
      
      
      
      if (hours) {
        
        grab = document.createElement('div');
        grab.setAttribute('aria-hidden', 'true');
        grab.style.cssText = 'position:absolute;inset:0;z-index:103;touch-action:none';
        grab.addEventListener('click', event => {
          event.stopPropagation();
          if (!moved) finish();
        });
        root.append(grab);
      } else if (kind === 'royal' || kind === 'express') {
        grab = document.createElement('div');
        grab.setAttribute('aria-hidden', 'true');
        grab.style.cssText = 'position:absolute;inset:13% 0 17%;z-index:6;touch-action:none';
        let start;
        grab.addEventListener('pointerdown', (e) => {
          start = e;
        });
        grab.addEventListener('click', (e) => {
          if (start && Math.hypot(start.clientX - e.clientX, start.clientY - e.clientY) < 7) finish();
        });
        root.append(grab);
      }
      if (!hours) {
        document.addEventListener('visibilitychange', finish);
        window.addEventListener('pagehide', finish);
      }
      window.addEventListener('resize', finish);
      window.addEventListener('keydown', key, true);
      for (const name of gestures) root.addEventListener(name, touch, {passive: true, capture: true});
      const paint = (now) => {
        try {
          if (!connected()) return finish();
          if (first === undefined) {
            first = now - (pausedAt || 0) * 1000;
            pausedAt = 0;
          }
          const elapsed = tracing ? 2.61 : (now - first) / 1000;
          if (elapsed >= duration) return finish();
          if (pointer === null) {
            input.down *= 0.84;
            input.x *= 0.9;
            input.y *= 0.9;
          }
          if (hours) {
            input.turn = turn;
            const opacity = Math.min(1, elapsed / 0.32, (duration - elapsed) / 0.38);
            if (opacity < 1 || layer.style.opacity !== '1') layer.style.opacity = String(opacity);
          }
          const painted = scene.frame(((hours ? plan.end : seconds[kind]) * elapsed) / duration, input);
          if (out) out.transferFromImageBitmap(glc.transferToImageBitmap());
          
          if (!shown && painted) {
            shown = true;
            opts.onStart?.();
          }
          if (current === job) raf = requestAnimationFrame(paint);
        } catch (error) {
          finish();
          fail(error);
        }
      };
      raf = requestAnimationFrame(paint);
    } catch (error) {
      const relevant = current === job && available(stage);
      finish();
      if (relevant && error?.name !== 'EncodingError') fail(error);
    }
  }
  function fail(error) {
    try {
      app?.fault?.(error, 'Attractions');
    } catch (_) {}
  }

  
  
  
  function makeScene(stage, kind, opts, images, wide, high, resolution) {
    const {P, renderer} = stage;
    const rideID = opts.arena,
      roadID = opts.arena,
      side = opts.side === 'left' ? -1 : 1;
    const viewX = kind === 'friends' ? side * (wide / 2 + 12) : 0;
    const geometry = new Float32Array(16384 * 8),
      batches = [];
    let ptr = 0,
      bn = 0,
      last = null;
    function use(name) {
      if (last === name) return;
      last = name;
      const run = batches[bn] ?? (batches[bn] = {});
      run.key = name;
      run.at = ptr / 8;
      bn++;
    }
    function reset() {
      ptr = bn = 0;
      last = null;
    }
    const state = new P.State();
    state.blend = true;
    state.blendMode = 'normal';
    state.culling = false;
    state.depthTest = false;
    const glProgram = new P.GlProgram({
      name: 'park-attractions',
      vertex:
        'in vec2 aPoint; in vec2 aUV; in vec4 aInk; out vec2 vUV; out vec4 vInk; uniform vec4 uView; void main(){vUV=aUV;vInk=aInk;gl_Position=vec4((aPoint-uView.zw)*uView.xy,0.,1.);}',
      fragment: 'in vec2 vUV; in vec4 vInk; uniform sampler2D uTexture; void main(){finalColor=texture(uTexture,vUV)*vInk;}',
      preferredVertexPrecision: 'highp',
      preferredFragmentPrecision: 'highp',
    });
    const view = new P.UniformGroup({uView: {value: new Float32Array([2 / wide, 2 / high, viewX, 0]), type: 'vec4<f32>'}});
    const vertices = new P.Buffer({data: geometry, usage: P.BufferUsage.VERTEX | P.BufferUsage.COPY_DST, shrinkToFit: false});
    const attribute = (format, offset) => ({buffer: vertices, format, offset, stride: 32});
    const mesh = new P.Geometry({
      attributes: {aPoint: attribute('float32x2', 0), aUV: attribute('float32x2', 8), aInk: attribute('float32x4', 16)},
      topology: 'triangle-list',
    });
    const sources = [],
      shaders = {};
    let mirrors;
    const container = new P.RenderContainer({
      render(r) {
        for (let n = 0; n < bn; n++) {
          const run = batches[n],
            end = n < bn - 1 ? batches[n + 1].at : ptr / 8;
          r.encoder.draw({geometry: mesh, shader: shaders[run.key], state, size: end - run.at, start: run.at, instanceCount: 1});
        }
      },
    });
    function bind(name, source) {
      shaders[name] = new P.Shader({glProgram, resources: {uTexture: source, view}});
    }
    function draw(target) {
      if (ptr > geometry.length) throw new Error('attraction_capacity');
      vertices.update(ptr * 4);
      renderer.render({container, target, clear: true, clearColor: [0, 0, 0, 0]});
    }
    function destroy() {
      container.destroy();
      mesh.destroy(true);
      for (const shader of Object.values(shaders)) shader.destroy();
      glProgram.destroy();
      if (mirrors) {
        stage.unbind(mirrors.source);
        mirrors.destroy(true);
      }
      for (const source of sources) {
        stage.unbind(source);
        source.destroy();
      }
    }
    
    
    function reflect() {
      const size = Math.round(552 * resolution);
      mirrors = P.RenderTexture.create({width: size, height: size, resolution: 1, antialias: false});
      view.uniforms.uView.set([2 / 552, 2 / 552, 0, 0]);
      view.update();
      for (let i = 0; i < 4; i++)
        fx(8, 0, 0, (1.25 - i * 0.093) * 152, (1.25 - i * 0.093) * 152, i * 0.28, i % 2 ? ice : 0xe7aeff, 0.74);
      draw(mirrors);
      bind('mirrors', mirrors.source);
      view.uniforms.uView.set([2 / wide, 2 / high, viewX, 0]);
      view.update();
    }
    const {PI, cos, sin, hypot, abs, exp, atan2, floor, max, min, pow, round} = Math,
      TAU = PI * 2;
    const sat = (x) => min(1, max(0, x)),
      mix = (a, b, u) => a + (b - a) * u,
      rand = (i) => frac(sin(i * 354.75 + 51.232) * 3415.5788),
      frac = (x) => x - floor(x);
    function smooth(a, b, x) {
      let t = sat((x - a) / (b - a));
      return t * t * (3 - 2 * t);
    }
    const pulse = (a, b, c, t) => smooth(a, b, t) * smooth(c, b, t),
      out = (x) => 1 - (1 - sat(x)) ** 3;
    const pop = (q) => 1 + 2.42 * (sat(q) - 1) ** 3 + 1.42 * (sat(q) - 1) ** 2;
    const white = 0xffffff,
      lemon = 0xffed94,
      gold = 0xffb71d,
      amber = 0xff7321,
      ice = 0x6cffff;

    let R, G, B, A;
    function tint(c = white, a = 1, add = false) {
      a = sat(a);
      R = (a * ((c >> 16) & 255)) / 255;
      G = (a * ((c >> 8) & 255)) / 255;
      B = (a * (c & 255)) / 255;
      A = add ? 0 : a;
    }
    function v(x, y, u, w) {
      const p = geometry;
      p[ptr++] = x;
      p[ptr++] = y;
      p[ptr++] = u;
      p[ptr++] = w;
      p[ptr++] = R;
      p[ptr++] = G;
      p[ptr++] = B;
      p[ptr++] = A;
    }
    function imageQuad(name, x, y, w, h, rot = 0, col = white, opacity = 1, add = false, id = 0, n = 1, m = 1, pad = 0.0015) {
      if (opacity < 0.002 || abs(w) < 0.018 || abs(h) < 0.018) return;
      use(name);
      tint(col, opacity, add);
      let u = ((id % n) + pad) / n,
        f = (floor(id / n) + pad) / m,
        U = u + (1 - 2 * pad) / n,
        F = f + (1 - 2 * pad) / m;
      const s = sin(rot),
        c = cos(rot),
        a = c * w,
        b = s * w,
        l = -s * h,
        r = c * h;
      const p = ptr;
      v(x - a + l, y - b + r, u, f);
      v(x - a - l, y - b - r, u, F);
      v(x + a - l, y + b - r, U, F);
      geometry.copyWithin(ptr, p, p + 8);
      ptr += 8;
      geometry.copyWithin(ptr, p + 16, p + 24);
      ptr += 8;
      v(x + a + l, y + b + r, U, f);
    }
    const fx = (id, x, y, w, h = w, r = 0, c = white, a = 1, add = false) =>
      imageQuad('fx', x, y, w, h, r, c, a, add, id, 6, 6, id === 0 ? 0.37 : 0.006);
    const glow = (x, y, w, h, c, a = 0.79, r = 0) => fx(1, x, y, w, h, r, c, a, true);
    const sparkle = (x, y, r, a = 1, c = lemon, rot = 0) => fx(2, x, y, r, r, rot, c, a, true);
    function line(x, y, a, b, w, c = white, o = 1, light = false) {
      fx(0, (x + a) * 0.5, (y + b) * 0.5, 0.5 * hypot(x - a, y - b) + 0.29, w, atan2(b - y, a - x), c, o, light);
    }

    function aura(t, k, c, b, x = 0, y = 0, w = 1) {
      glow(x, y, 257 * w, 353, c, 0.79 * k);
      if (w > 0) {
        imageQuad('rays', x, y, 307 * w, 307, t * 0.11, c, k, true);
        glow(x, y, 196 * w, 232, b, k * 0.51);
      }
    }
    function dust(t, k, n = 58, w = 192, h = 329, c = lemon, x0 = 0, y0 = 0) {
      for (let i = 0; i < n; i++) {
        let a = rand(i * 2.3),
          x = x0 + w * (rand(i * 5 + 0.77) * 2 - 1) + 6 * sin(i * 4 + t * 2.15),
          p = frac(rand(i * 1.71) + t * (0.05 + a * 0.066)),
          y = y0 + (p * 2 - 1) * h;
        let b = sin(PI * p) * (0.55 + 0.45 * sin(i + t * 3.4)) * k;
        if (i % 4) fx(1, x, y, 4 + 5 * a, 4 + 5 * a, 0, i % 3 ? c : white, b, true);
        else sparkle(x, y, 7 + 20 * a, b, i % 3 ? c : white, 0.1 * sin(t + i));
      }
    }
    function burst(t, k, x, y, c, n = 42, d = 220) {
      if (t <= 0 || t > 1.6) return;
      for (let j = 0; j < n; j++) {
        const q = sat(t * (0.68 + rand(j * 0.43) * 0.5)),
          a = j * 2.4,
          dist = (0.3 + 0.7 * rand(j + 0.7)) * d * out(q),
          f = sin(PI * q) * k;
        if (f < 0.015) continue;
        let X = x + dist * cos(a),
          Y = y + dist * sin(a) - 140 * q * q;
        if (j % 3 === 0) sparkle(X, Y, 20 * f, f, j % 2 ? c : white, a + t);
        else fx(j % 5 ? 0 : 5, X, Y, (0.21 + 0.94 * abs(cos(a + 7 * t))) * 3 * f, 6 * f, t * 6 + a, j % 2 ? c : white, f, true);
      }
    }
    function face(id, x, y, r, spin = 0, a = 1) {
      imageQuad('faces', x, y, r, r, spin, white, a, false, id - 1, 6, 3);
    }
    function star(x, y, r, rot = 0, a = 1) {
      glow(x, y, r * 2.3, r * 2.3, amber, a * 0.8);
      fx(5, x, y, r, r, rot, white, a);
    }
    function badgeFrame(x, y, r, rot = 0, a = 1) {
      fx(8, x, y, r, r, rot, white, a);
    }
    function wave(t, i) {
      return cos(i * 2.77 + t * 2);
    }
    function iconAt(name, x, y, w, h, t, alpha = 1, id = 0, n = 1, m = 1) {
      imageQuad(name, x, y, w, h, t, white, alpha, false, id, n, m);
    }

    
    const fans = [17, 15, 12, 8];
    const feathers = Array.from({length: 52}, () => ({}));

    function royal(t, x, y, d, k) {
      aura(t, k, 0x046b8e, 0x4516ff, 0, 35);
      const q = pop((t - 0.16) / 0.86) * smooth(5.78, 4.94, t),
        cx = x * 4 * d,
        cy = -27 + 5 * sin(t * 2.6);
      const bend = sin(t * 1.96) * 0.034 + x * d * 0.11;
      let choose = -1,
        best = 1e6,
        j = 0;
      if (q < 0.002) return;
      const peacockSize = 146 * q;
      for (let row = 0; row < 4; row++) {
        const count = fans[row],
          a0 = 0.11 * row,
          offset = ((row % 2) - 0.5) * 0.022;
        for (let ii = 0; ii < count; ii++, j++) {
          const a = (ii / (count - 1)) * 2 - 1,
            sep = 0.19 * row + 0.36 * abs(a),
            o = pop((t - 0.23 - sep) / 1.33) * smooth(5.74 - sep * 0.4, 4.79 - sep * 0.66, t);
          const f = feathers[j],
            ang = (2.025 - a0 * 0.72) * a * o + offset + bend * (1 - row * 0.23);
          const tilt = 0.034 * sin(t * 2.7 + row + ii * 0.69),
            wobble = 4 * sin(4.6 * a + t * 3.53 + row);
          const m = 1 + 0.009 * sin(t * 2.3 + row * 0.95);
          const px = (163 - 35 * row + wobble * 0.44) * sin(ang);
          const py = (309 - 45 * row + wobble) * cos(ang) + row * 4;
          f.x = cx + px * o * m;
          f.y = cy + (py + 18) * o;
          f.s = (17.42 - row * 1.77) * o;
          f.id = (j * 17 + 32) % 52;
          f.rot = -ang * 0.58 + 0.09 * a + tilt;
          f.o = o;
          let distance = hypot(x * 195 - f.x, y * 422 - f.y);
          if (best > distance) {
            best = distance;
            choose = j;
          }
        }
      }

      const base = cy - 114 * q;
      glow(cx, cy + 45 * q, 205 * q, 301 * q, 0x008999, 0.69);
      for (let r = 0; r < 2; r++) {
        const n = 17 - 4 * r;
        for (let a = 0; a < n; a++) {
          const u = (2 * a) / (n - 1) - 1,
            angle = u * (1.501 - r * 0.06) + bend * 0.31;
          const fy = (211 - 51 * r) * cos(angle),
            dx = (131 - 36 * r) * sin(angle),
            l = hypot(fy, dx);
          const ph = atan2(-dx, fy);
          fx(12, cx + dx * q, base + fy * q, (21 - 4 * r) * q, l * 0.64 * q, ph, r ? 0x74deff : 0x74fff4, 0.98);
          fx(24, cx + dx * q, base + fy * q, 32 * q, 69 * q, ph + 0.635, white, 0.95);
        }
      }
      for (const f of feathers) {
        if (f.o < 0.006) continue;
        const dx = f.x - cx,
          dy = f.y - base,
          ph = atan2(-dx, dy);
        fx(12, f.x, f.y, f.s * 1.37, f.s * 2.5, ph, white, 0.96);
        fx(24, f.x + dx * 0.051, f.y + dy * 0.055, f.s * 1.21, f.s * 1.47, ph + 0.59, white, 0.91);
        sparkle(f.x + dx * 0.11, f.y + dy * 0.107, 10.5 * f.o, 0.68 + 0.3 * sin(t * 4 + f.id), lemon);
      }
      for (const f of feathers) {
        if (f.o < 0.003) continue;
        let z = f.s * 1.12,
          turn = abs(cos((1 - f.o) * PI * 1.7));
        fx(8, f.x, f.y, z * turn, z, f.rot, white, 1);
      }
      for (let i = 0; i < 52; i++) {
        const f = feathers[i];
        if (f.o < 0.004 || (d > 0.74 && choose === i)) continue;
        const flip = cos((1 - f.o) * PI * 1.7),
          up = f.s * 0.91;
        if (flip >= 0) iconAt('cards', f.x, f.y, up * abs(flip), up, f.rot, 1, f.id, 8, 7);
        else iconAt('back', f.x, f.y, up * abs(flip), up, f.rot);
      }
      for (const f of feathers) {
        const s = wave(t * 1.33, f.id * 0.14);
        if (s > 0.6) sparkle(f.x + f.s * 0.76, f.y + f.s * 0.76, 15 * f.o, (s - 0.6) * 2.45, white);
      }
      
      const py = cy - 97 * q,
        r = peacockSize;
      glow(cx, py, 1.48 * r, 1.33 * r, 0x00a6c3, k * 0.97);
      fx(6, cx, py, r * 0.95, r * 0.95, t * 0.25, lemon, 0.44);

      for (let i = -2; i <= 2; i++) {
        const a = 2.04 + i * 0.31,
          dx = r * 0.7 * sin(i * 0.28);
        fx(12, cx + dx, py - r * 0.9 + r * 0.46 * (1 - cos(0.5 * i)), 0.148 * r, 0.25 * r, a, white, k);
      }
      fx(4, cx, py - 0.88 * r, 0.7 * r, 0.13 * r, 0, white, k);
      fx(4, cx, py - 0.844 * r, 0.73 * r, 0.13 * r, 0, white, k);
      fx(6, cx, py - 0.84 * r, 0.73 * r, 0.129 * r, 0, white, k);
      const idx = t < 0.92 ? 0 : t > 5.23 ? 2 : 1;
      iconAt('prince', cx, py + 0.016 * r, r * 1.17, r * 1.17, 0, 1, idx, 3, 1);
      sparkle(cx - 3, py + 0.65 * r, 29, k * (0.67 + 0.33 * sin(t * 4)), lemon);
      fx(9, cx, py - 0.948 * r, r * 0.3, r * 0.3, t * 0.35, white, k);
      star(cx, py - 0.95 * r, r * 0.161, -0.05, k);
      for (let s of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
          const a = i * 0.22 + t * 0.14;
          fx(
            24,
            cx + s * (78 + i * 14 + 10 * cos(a)),
            py - 92 + 25 * i + 8 * cos(t * 3 + i),
            r * 0.142,
            r * 0.26,
            s * (a + 1.2),
            white,
            k * 0.87,
          );
        }
      }
      burst(t - 1.29, k, 0, cy + 108, ice, 50);
      dust(t, k, 90, 192, 358, 0xfff3c4);
      if (d > 0.005 && choose >= 0) {
        const f = feathers[choose],
          targetY = f.y < -25 ? 92 : 37;
        const X = mix(f.x, x * 21, d),
          Y = mix(f.y, targetY, d),
          S = mix(f.s, 68, d),
          a = mix(f.rot, -0.08 * x, d);
        glow(f.x, f.y, 41, 41, lemon, d);
        fx(6, f.x, f.y, 25, 25, t * 1.5, lemon, d);
        glow(X, Y, 150, 148, ice, d * 0.81);
        badgeFrame(X, Y, S * 1.12, a);
        iconAt('cards', X, Y, S * 0.91, S * 0.91, a, 1, f.id, 8, 7);
        sparkle(X - S * 0.83, Y + S * 0.92, 44 * d);
      }
    }

    
    let pathID = -1,
      path = [],
      L = 0;
    function pointOnRail(a, f) {
      const x = sin(a),
        y = cos(a),
        s2 = sin(2 * a),
        c2 = cos(2 * a);
      switch (f) {
        case 1:
          return [62 * x + 71 * x * x * x, 13.18 * (13 * y - 5 * c2 - 2 * cos(3 * a) - cos(4 * a)) + 35, 149 * x + 24 * s2];
        case 2:
          return [120 * sin(2 * a + 0.36), 198 * y, 130 * cos(2 * a + 0.36) + 79 * sin(a)];
        case 3:
          return [129 * x, 163 * s2 + 29 * x, 134 * y + 15 * s2];
        case 4:
          return [115 * sin(3 * a + 0.1), 181 * y + 24 * cos(3 * a + 0.1), 167 * x];
        case 5:
          return [113 * x + 22 * s2, 179 * y + 24 * sin(3 * a + 0.2), 113 * sin(3 * a) + 31 * cos(2 * a)];
        default:
          return [129 * s2, 217 * x, 136 * y + 21 * cos(3 * a) + 32 * sin(2 * a + 0.4)];
      }
    }
    function buildPath(id) {
      L = 0;
      pathID = id;
      path = [];
      let style = themes[id - 1].rail;
      for (let i = 0; i <= 540; i++) {
        const a = (i * TAU) / 540,
          p = pointOnRail(a, style);
        if (i) {
          let q = path[i - 1];
          L += hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
        }
        path.push([...p, L]);
      }
    }
    function atRail(f) {
      const len = frac(f) * L;
      let l = 1,
        h = 540;
      while (l < h) {
        let m = (l + h) >> 1;
        if (path[m][3] < len) l = m + 1;
        else h = m;
      }
      const Q = path[l],
        P = path[l - 1],
        u = (len - P[3]) / (Q[3] - P[3]);
      return [mix(P[0], Q[0], u), mix(P[1], Q[1], u), mix(P[2], Q[2], u)];
    }
    function express(t, x, y, d, k) {
      if (pathID !== rideID) buildPath(rideID);
      const park = themes[rideID - 1],
        C = park.main,
        F = park.trim,
        train = rideID === 5;
      const q = (train ? 1 : 0.937) * pop(t / 1.03) * smooth(6.4, 5.61, t),
        phase = frac([0, 0.18, 0.191, -0.011, 0.206, 0.217][park.rail] + (t - 2.8) * 0.216 - 0.015 + x * 0.46 + 0.023 * sin(t * 1.73));
      const lean = 0.136 * sin(t * 1.9) + x * 0.128,
        roll = -0.08 + 0.047 * sin(2 * t),
        pitch = 0.082 + 0.086 * cos(t * 2) + y * 0.13;
      function project(f) {
        const [x, y, z] = atRail(f),
          X = x * cos(lean) + z * sin(lean),
          Z = z * cos(lean) - x * sin(lean),
          Y = y * cos(pitch) + Z * sin(pitch);
        const dist = Z * cos(pitch) - y * sin(pitch);
        const S = (0.895 * q) / (1 - dist / 752);
        return [(X * cos(roll) - Y * sin(roll)) * S - 57 * (1 - q), (Y * cos(roll) + X * sin(roll)) * S - 33 * (1 - q), dist, S];
      }
      aura(t, k, train ? 0x710ae8 : C, train ? 0xde2da8 : F);
      glow(0, 0, 126 * q, 118 * q, F, k * 0.7);
      const N = 104,
        T = [];
      for (let j = 0; j < N; j++) {
        const p = project(j / N),
          u = project((j - 0.23) / N),
          v = project((j + 0.23) / N);
        const a = atan2(v[1] - u[1], v[0] - u[0]),
          w = (11.5 + 2 * cos(j * 0.16)) * p[3];
        T.push({x: p[0], y: p[1], dx: -sin(a) * w, dy: cos(a) * w, z: p[2], w: p[3]});
      }
      const cars = [];
      for (let j = 0; j < 6; j++) {
        const u = phase - (65 * j) / L,
          p = project(u),
          v = project(u + 0.014),
          w = project(u - 0.014);
        const a = atan2(v[1] - w[1], v[0] - w[0]);
        const offset = p[3] * 26,
          turn = (v[2] - w[2]) / 54;
        cars.push({
          x: p[0] - sin(a) * offset,
          y: p[1] + cos(a) * offset,
          z: p[2],
          a,
          s: p[3],
          j,
          idx: round(sat(0.5 - 0.5 * turn) * 6),
        });
      }
      cars.sort((a, b) => a.z - b.z);
      for (let pass = 0; pass < 2; pass++) {
        for (let j = 0; j < N; j++) {
          const p = T[j],
            n = T[(j + 1) % N];
          if (+(p.z >= 0) !== pass) continue;
          if (j % 2 === 0) line(p.x, p.y, n.x, n.y, p.w * 5.4, train ? 0x782267 : C, 0.92);
          line(p.x - p.dx * 1.28, p.y - p.dy * 1.28, p.x + p.dx * 1.28, p.y + p.dy * 1.28, p.w * 2.46, j % 3 ? 0xc74321 : gold, 0.96);
          for (let s of [-1, 1]) {
            const a = p.x + p.dx * s,
              b = p.y + p.dy * s,
              e = n.x + n.dx * s,
              h = n.y + n.dy * s;
            line(a, b, e, h, p.w * 2.62, 0xad5013, 1);
            line(a, b, e, h, p.w * 1.31, pass ? 0xffec9e : 0xf9ba33, 1);
            let v = 0.55 + 0.45 * cos(18 * PI * (j / N - phase));
            fx(1, a, b, 12 * p.w, 12 * p.w, 0, s === -1 ? ice : lemon, v, true);
            fx(0, a, b, 1.4 * p.w, 1.4 * p.w, j * 0.19, white, 0.89);
          }
        }
        const front = cars.filter((c) => +(c.z >= 0) === pass);
        if (!train)
          for (const car of front) {
            const {j, a, x: X, y: Y, s} = car,
              b = ((rideID + j - 1) % 18) + 1;
            const r = (j === 0 ? 28 : 23) * s;
            face(b, X - sin(a) * 24 * s, Y + cos(a) * 24 * s, r, a, k);
          }
        for (const {x: X, y: Y, j, s, a, idx} of front) {
          if (train) iconAt('rail', X, Y, 38 * s, 33.6 * s, a, k, j * 7 + idx, 7, 6);
          else iconAt('cabs', X, Y, 40 * s, 28.8 * s, a, k, (rideID - 1) * 5 + round((idx * 2) / 3), 10, 9);
        }
        const lead = cars.find((o) => o.j === 0);
        if (+(lead.z >= 0) === pass) {
          const {a, s, x: X, y: Y} = lead;
          glow(X + cos(a) * 34 * s, Y + sin(a) * 34 * s, 23 * s, 13 * s, lemon, 0.84, a);
          for (let j = 0; j < 13; j++) {
            let f = frac(j / 13 + t * 1.44),
              p = project(phase - 0.085 * f),
              v = project(phase - 0.085 * f + 0.005);
            let r = atan2(v[1] - p[1], v[0] - p[0]),
              e = (52 + 34 * f) * p[3],
              sz = 13 * p[3] * (0.58 + f);
            fx(
              train ? 33 : park.emblem,
              p[0] - sin(r) * e,
              p[1] + cos(r) * e,
              sz,
              sz,
              r + f,
              train ? 0xffead2 : white,
              k * (1 - f) * 0.95,
            );
          }
        }
      }
      dust(t, k, 66, 188, 304, lemon);
      burst(t - 0.24, k, -33, 21, F, 30, 184);
    }

    function shore(X, t, x, y, d, k) {
      let u = X / wide,
        z = 4 * (u - x * 0.44),
        p = t * 4.8;
      return (
        844 *
        (-0.61 +
          0.764 * k +
          0.175 * y * k -
          0.023 * sin(11 * u - p) -
          0.014 * sin(21 * u + p * 0.74) -
          0.035 * sin(4.7 * u + p * 0.51) -
          d * 0.071 * exp(-z * z))
      );
    }
    function tide(t, x, y, d, k) {
      if (roadID !== 6) return gate(t, x, y, d, k);
      const h = (a) => (shore(a, t, x, y, d, k) * high) / 844;
      const s = 42,
        n = 20,
        levels = [];
      for (let j = 0; j <= s; j++) {
        const X = -wide / 2 + (j * wide) / s;
        levels.push(h(X));
      }
      
      use('scenery');
      function corner(i, j) {
        const X = (i * wide) / s - wide / 2,
          u = j / n,
          Y = mix(levels[i], -high / 2, u);
        const a = 0.58 - 0.29 * u;
        R = 0.06 * a;
        G = 0.6 * a;
        B = 0.85 * a;
        A = 0.7;
        v(
          X,
          Y,
          i / s + 0.0083 * sin(Y * 0.041 + t * 4.35 + 0.77 * sin(i * 0.43)),
          sat(0.5 - Y / high + 0.009 * cos(i * 0.44 + t * 4 + Y * 0.018) - 0.029 * exp(-33 * u)),
        );
      }
      for (let j = 0; j < n; j++)
        for (let i = 0; i < s; i++) {
          corner(i, j);
          corner(i + 1, j);
          corner(i, j + 1);
          corner(i + 1, j);
          corner(i + 1, j + 1);
          corner(i, j + 1);
        }
      for (let j = 0; j < s; j++) {
        let a = -wide / 2 + (j * wide) / s,
          b = a + wide / s,
          y1 = levels[j],
          y2 = levels[j + 1];
        use('fx');
        R = 0.015;
        G = 0.579;
        B = 0.756;
        A = 0.31;
        v(a, y1, 0.07, 0.07);
        v(b, y2, 0.07, 0.07);
        R = 0.004;
        G = 0.052;
        B = 0.33;
        A = 0.61;
        v(b, -high / 2, 0.07, 0.07);
        v(a, -high / 2, 0.07, 0.07);
        R = 0.015;
        G = 0.579;
        B = 0.756;
        A = 0.31;
        v(a, y1, 0.07, 0.07);
        R = 0.004;
        G = 0.052;
        B = 0.33;
        A = 0.61;
        v(b, -high / 2, 0.07, 0.07);
      }
      for (let j = 0; j < 18; j++) {
        const X = -210 + 26 * j,
          l = h(X),
          r = (l + 415) * 0.55;
        if (r < 5) continue;
        glow(X - 46, l - r * 0.94, 24 + 20 * sin(t + j * 5), r * 1.38, 0x1bedff, 0.43 + 0.28 * sin(j + t * 2), -0.201);
      }
      use('caustic');
      function surf(i, j) {
        const a = i / s,
          u = j / 9;
        tint(0x84fcff, k * (0.21 + 0.46 * u + 0.18 * sin(i * 0.51 + j + t)), true);
        v(
          (a - 0.5) * wide,
          mix(levels[i], -high / 2, u),
          0.12 + a * 0.78 + 0.083 * sin(t * 0.7 + 0.47 * j),
          0.082 + 0.78 * u + 0.057 * sin(i * 0.26 + t),
        );
      }
      for (let i = 0; i < s; i++)
        for (let j = 0; j < 9; j++) {
          surf(i, j);
          surf(i + 1, j);
          surf(i, j + 1);
          surf(i + 1, j);
          surf(i + 1, j + 1);
          surf(i, j + 1);
        }
      for (let i = 0; i < s; i++) {
        let a = -wide / 2 + (wide * i) / s,
          b = a + wide / s,
          e = levels[i],
          f = levels[i + 1],
          ang = atan2(f - e, b - a);
        line(a, e - 6, b, f - 6, 8.2, 0x1bd6ff, 0.73);
        line(a, e + 4, b, f + 4, 2.8, 0x2b91ff, 1);
        line(a, e, b, f, 1.6, white, 1, true);
        line(a, e - 9, b, f - 9, 1.14, 0x8deeff, 0.85, true);
        glow(a, e, 24, 44, ice, 0.57, ang);
        if (i % 4 === 0) sparkle(a, e, 17, sin(i + t * 4) * 0.47 + 0.52, white);
      }
      for (let j = 0; j < 21; j++) {
        const dir = j % 3 ? 1 : -1,
          v = frac(0.327 * j + t * (0.138 + 0.023 * (j % 4)));
        const X = dir * (-265 + v * 530),
          Y = -327 + frac(j * 0.618 + 0.079) * 422 + 19 * sin(4 * t + j);
        const dive = smooth(11, 67, h(X) - Y);
        if (!dive) continue;
        const away = d * exp(-((Y - y * 415) ** 2) / 20407 - (X - 191 * x) ** 2 / 19544);
        let r = (13 + 25 * rand(4 * j + 0.211)) * dive;
        iconAt(
          'fish',
          X - 35 * dir * away,
          Y - 38 * away,
          r * dir,
          0.65 * r,
          dir * (0.15 * sin(t * 3 + j) + 0.43 * away),
          dive,
          (j % 5) * 5 + round(2 + 2 * sin(t * 6 + j)),
          5,
          5,
        );
      }
      for (let j = 0; j < 58; j++) {
        let X = 188 * (rand(j + 12) * 2 - 1) + 8 * sin(t * 4 + j),
          Y = -450 + frac(rand(j + 0.1) + t * (0.14 + rand(j + 0.88) * 0.18)) * 770;
        if (Y > h(X) + 3) continue;
        let r = 3 + 18 * pow(rand(j + 3.53), 3);
        fx(11, X, Y, r, r, 0, white, 0.64 + 0.21 * sin(t * 4 + j));
      }
      const X = 37 * sin(t * 2.1) + x * 61,
        Y = h(X),
        rot = 0.33 * atan2(h(X + 47) - h(X - 47), 94);
      const q = sat((t - 0.07) * 1.85) * smooth(5.19, 4.65, t),
        frameNo = round(7 + 6.99 * max(-1, min(1, 0.61 * sin(t * 2.57) + 0.83 * x - 0.2)));
      glow(X, Y - 6, 139, 29, 0x027a9e, 0.87, rot);
      iconAt('duck', X - 7 * sin(rot), Y + 41 * q, 153 * q, 126.75 * q, rot, q, frameNo, 4, 4);
      for (let i = 0; i < 16; i++) {
        const s = frac(i * 0.618 + t * 0.76),
          dir = i % 2 ? 1 : -1,
          a = X + dir * (64 + 38 * s);
        fx(11, a, Y + 34 * sin(s * PI) + rot * dir * 101, 2 + 4 * s, 3 + 6 * s, 0, white, (1 - s) * q);
      }
      burst(t - 0.95, q, X, Y, ice, 24, 153);
    }
    function gate(t, x, y, d, k) {
      const p = themes[roadID - 1],
        a = p.main,
        b = p.trim,
        kind = p.emblem,
        id = roadID;
      const f = pop((t - 0.29) / 1.1) * smooth(5.14, 4.06, t),
        X = x * 59 * d,
        Y = -19 + 128 * y * d + 11 * sin(t * 3.27) - 154 * (1 - f);
      const phi = t + 0.71 * x,
        spin = 0.1 * sin(3 * t) + x * 0.19;
      aura(t, k, a, b, X, Y, 1.11);
      const front = [];
      function piece(i, tx, ty, s, z, r, A) {
        let code = kind;
        if (i % 3 === 0)
          code =
            {
              1: 19,
              2: 13,
              3: 27,
              4: 5,
              5: 0,
              7: 11,
              8: 2,
              9: 6,
              10: 25,
              11: 13,
              12: 15,
              13: 14,
              14: 22,
              15: 10,
              16: 32,
              17: 30,
              18: 31,
            }[id] ?? 5;
        if (z > 0) front.push([code, tx, ty, s, s, r, white, A]);
        else fx(code, tx, ty, s, s, r, white, A);
      }
      
      for (let j = 0; j < 55; j++) {
        const F = rand(j * 1.6 + 0.4),
          u = frac(F + t * (0.12 + 0.069 * rand(j + 0.63))),
          ang = TAU * rand(j + 0.49) + t * 0.67,
          s = sin(PI * u) * k;
        let tx = 0,
          ty = 0,
          z = 0,
          r = ang,
          h = 7 + 16 * rand(j + 9.4);
        if ([2, 4, 5, 11, 18].includes(id)) {
          const e = u * 2 - 1;
          tx = X * 0.6 + e * 345 * (F - 0.5) * 2 + 27 * sin(t * 2 + j);
          ty = Y + sin(PI * u) * 587 * rand(j * 0.33) - 211;
          z = F - 0.75;
          r = u * TAU + j;
          if (id === 5) {
            tx = 165 * cos(ang);
            ty = 310 * sin(ang * 0.63 + t);
            h *= 0.84;
          }
          if (id === 18) {
            tx = 185 * (F * 2 - 1);
            ty = 119 + 149 * sin(j) + 85 * cos(ang);
            h *= 1.23;
          }
        } else if ([7, 14, 15].includes(id)) {
          const aa = u * 7.74 + t * 1.31 + j * 0.86;
          tx = X * 0.6 + cos(aa) * (75 + 124 * F);
          ty = 439 - u * 878;
          z = sin(aa) - 0.54;
          if (id === 15) ty = -ty;
          r = t + j;
        } else if ([3, 8, 10, 17].includes(id)) {
          tx = 166 * sin(ang * 0.47 + u * (id === 10 ? 2 : 1.5) + j) + x * 33 * d;
          ty = -401 + 827 * u;
          z = F - 0.83;
          r = id === 8 ? 0.12 * sin(3 * t + j) : phi + j;
          if (id === 8) glow(tx, ty, h * 2.5, h * 2.5, amber, s * 0.8);
          if (id === 17) {
            tx *= 1.3 - u * 0.85;
            h *= 1.36;
          }
        } else {
          const aa = ang + phi * 0.55,
            dist = 73 + 151 * F;
          tx = X + (dist * cos(aa) - 47 * sin(aa)) * (1 + 0.12 * d);
          ty = Y + dist * sin(aa) * 0.49 + 77 * cos(aa) + sin(j + phi) * 166;
          z = sin(aa) - 0.58;
        }
        piece(j, tx, ty, h * s, z, r, s);
      }
      const R = 152 * f;
      if (R <= 0.05) return;
      if (id === 9 || id === 12 || id === 15) {
        imageQuad('mirrors', X, Y, f * 276, -f * 276, -0.43 * t, white, 1, false, 0, 1, 1, 0);
      } else if (id === 13 || id === 16 || id === 1) {
        for (let i = 0; i < 5; i++) fx(6, X, Y, R * 1.46, R * (0.48 + i * 0.106), 0.42 * t + i * 0.35, i % 2 ? lemon : ice, 0.82);
      } else {
        fx(6, X, Y, R, R, t * 0.38, white, 0.95);
        fx(6, X, Y, R * 1.08, R * 1.08, -0.23 * t, lemon, 0.81);
      }
      glow(X, Y, 1.37 * R, 1.37 * R, b, 0.72);
      iconAt('mascot', X, Y, R * 1.02, R * 1.02, spin, k);
      for (const item of front) fx(...item);
      fx(4, X, Y - 123 * f, 86 * f, 17 * f, 0, white, k);
      star(X, Y - 118 * f, 33 * f, -0.07, k);
      burst(t - 1.23, k, X, Y + 113, a, 39, 208);
      dust(t, k, 55, 194, 361, lemon);
    }

    
    
    function surface(t, k, x, y, d) {
      const id = roadID,
        N = 28,
        M = 48,
        c = themes[id - 1].main;
      use('scenery');
      for (let j = 0; j <= M; j++)
        for (let i = 0; i <= N; i++) {
          const u = i / N,
            v = j / M,
            X = 390 * (u - 0.5) - 59 * x * d,
            Y = 844 * (0.5 - v) - 128 * y * d,
            r = hypot(X, Y),
            a = atan2(Y, X);
          let U = u,
            V = v,
            shine = 0;
          const l = sat((442 - r) / 259),
            power = k * l,
            fall = (1 - k) * 1.42;
          if (id === 9 || id === 12) {
            
            const sides = id === 9 ? 10 : 6,
              q = (abs(frac(((a + 0.33 * t) * sides) / TAU) - 0.5) * TAU) / sides;
            const phi = q + 0.55 * t,
              rad = r * 0.9 + 19 * sin(t + r * 0.024);
            U = mix(u, 0.5 + (cos(phi) * rad) / 936, power);
            V = mix(v, 0.5 + (sin(phi) * rad) / 648, power);
            shine = pow(abs(cos(q * sides)), 7) * 0.84 * l;
          } else if (id === 13 || id === 16) {
            const f = (id === 13 ? -1 : 1) * power * 2.35 * exp(-r * 0.0044) * sin(t * 0.6);
            U = 0.5 + ((u - 0.5) * cos(f) + (v - 0.5) * sin(f) * 1.27) * (1 - 0.26 * power);
            V = 0.5 + ((v - 0.5) * cos(f) - (u - 0.5) * sin(f) * 0.57) * (1 - 0.26 * power);
            shine = pow(0.5 + 0.5 * cos(11 * a + 3 * t - r * 0.038), 6) * l;
          } else if ([7, 14, 15].includes(id)) {
            const q = smooth(-38, 25, (id === 15 ? 1 : -1) * Y + 387 - 740 * fall + 27 * cos(a * 7 + t));
            U += q * k * 0.054 * sin(i * 0.95 + j * 0.48 + sin(t * 2));
            V += q * k * 0.035 * sin(i * 1.16 - j * 0.84);
            shine = q * (0.15 + 0.8 * pow(abs(sin(i * 2.42 + j * 0.26 + sin(t))), 7));
          } else if ([3, 5, 11, 4].includes(id)) {
            const wave = sin(r * 0.087 - 6 * t + id);
            U += (X / (r + 1)) * wave * 0.086 * power;
            V -= (Y / (r + 1)) * wave * 0.04 * power;
            shine = wave * wave * l;
          } else {
            const p = u * 19 + v * 5 - t * 3.37,
              wind = sin(p + 1.9 * sin(t * 1.9 + v * 6.4));
            U += wind * 0.044 * k;
            V += k * (0.016 * cos(1.34 * p) + 0.027 * sin(u * 6.33 + 2 * t));
            shine = pow(0.5 + 0.5 * wind, 5) * 0.81;
          }
          const f = k * (0.21 + 0.77 * shine),
            b = 1 - 0.76 * k;
          R = b + (f * ((c >> 16) & 255)) / 440;
          G = b + (f * ((c >> 8) & 255)) / 440;
          B = b + (f * (c & 255)) / 440;
          A = 1;
          const n = (j * (N + 1) + i) * 8;
          uvGrid[n] = (u - 0.5) * wide;
          uvGrid[n + 1] = (0.5 - v) * high;
          uvGrid[n + 2] = sat(U);
          uvGrid[n + 3] = sat(V);
          uvGrid[n + 4] = R * k;
          uvGrid[n + 5] = G * k;
          uvGrid[n + 6] = B * k;
          uvGrid[n + 7] = 0.85 * k;
          if (i && j) {
            const L = (N + 1) * 8;
            applyV(n - L - 8);
            applyV(n - L);
            applyV(n);
            applyV(n - L - 8);
            applyV(n);
            applyV(n - 8);
          }
        }
    }
    const uvGrid = new Float32Array(29 * 49 * 8);
    function applyV(n) {
      for (let j = 0; j < 8; j++) geometry[ptr++] = uvGrid[n + j];
    }

    
    function friends(t, x, y, d, k) {
      const C = 1.78,
        hold = smooth(0.04, 0.76, t) * smooth(4.72, 4.06, t),
        level = 8 + 54 * y + 5 * sin(3.6 * t);
      const wind = smooth(0.91, 1.31, t) * smooth(1.54, 1.31, t),
        swing = smooth(1.31, C, t) * smooth(3.92, 2.7, t);
      const press = max(swing, d * 0.95),
        contact = pulse(1.706, 1.851, 2.23, t);
      const flash = max(d * 0.76, pulse(1.713, 1.967, 3.16, t));
      const r = (0.99 + 0.06 * press) * hold,
        space = mix(231 + 32 * wind + 6 * sin(t * 6), 138, press) - 7 * contact + 32 * pulse(1.82, 2.06, 2.67, t) + 201 * (1 - hold);
      const trail = smooth(1.31, 1.64, t) * smooth(2.36, 1.71, t);
      const cell = round(sat(0.5 + 0.48 * sin(3.46 * t - 1.4) * (1 - 0.96 * press) + x * 0.43 * d) * 8);
      for (let s of [side]) {
        const c = s === -1 ? 0x0953ff : 0xed0032,
          col = s === -1 ? ice : 0xff594b,
          X = s * 285,
          H = level;
        glow(X, H, 287 * k, 326 * k, c, k);
        glow(X, H, 191 * k, 190 * k, col, 0.85 * k);
        fx(6, X, H, 96 * k, 142 * k, s * 0.08, col, k);
        fx(3, X, H, 84 * k, 133 * k, s * 0.08, white, k * 0.91, true);
        for (let j = 0; j < 17; j++) {
          const A = (j * TAU) / 17 + t * s,
            tx = X + cos(A) * 96 * k,
            ty = H + sin(A) * 142 * k;
          sparkle(tx, ty, j % 3 ? 7 : 15, k, j % 3 ? lemon : white);
        }
        for (let j = 0; j < 15; j++) {
          const dy = (rand(2.11 * j) - 0.5) * 188;
          const a = 0.53 + 0.47 * sin(t * 13 + j);
          glow(s * (space + 132 + 94 * a), H + dy, 73 + 92 * trail, 2.5 + 8 * a, col, k * (0.5 + trail));
        }
      }
      const sep = 21 * (1 - press) * sin(t * 2.9) + 14 * x * d;
      const scale = r * (1 - contact * 0.062);
      if (side === -1)
        iconAt('left', -space, level - sep, 140 * scale, 90 * r * (1 + 0.087 * contact), -0.076 * (1 - press), hold, cell, 3, 3);
      if (side === 1)
        iconAt('right', space, level + sep, 140 * scale, 90 * r * (1 + 0.087 * contact), 0.076 * (1 - press), hold, cell, 3, 3);
      if (flash > 0.00001) {
        const f = flash;
        glow(0, level, 233 * f, 183 * f, 0xff7836, 0.94);
        for (let i = 0; i < 24; i++) {
          const a = (TAU * i) / 24 + 0.074 * t,
            r = 75 + rand(i) * 74;
          fx(7, -sin(a) * r, level + cos(a) * r, 13 + 17 * rand(i * 51), r * 0.75, a, i % 3 ? lemon : white, f * 0.89, true);
        }
        for (let j = 0; j < 3; j++) {
          const a = frac(t * 0.84 + j / 3 - 0.5),
            rad = 37 + 173 * a;
          fx(3, 0, level, rad, rad, 0, j === 1 ? ice : lemon, f * (1 - a) * 1.23, true);
        }
        star(0, level, (95 + 13 * contact + 7 * sin(5 * t)) * f, 0.085 * sin(t * 6), f);
        sparkle(-18, level + 13, 46 * f, f, white);
      }
      const u = smooth(2.01, 3.72, t),
        q = smooth(1.99, 2.44, t) * smooth(4.28, 3.71, t);
      if (q > 0.001)
        for (let s of [-1, 1]) {
          const xp = s * mix(173, -207, u),
            yp = level + s * (opts.draft ? 33 + 31 * sin(PI * u) : 96 + 108 * sin(PI * u)),
            c = s === -1 ? ice : 0xff798f;
          for (let z = 1; z < 15; z++) {
            let a = sat(u - z * 0.015);
            glow(
              s * mix(173, -207, a),
              level + s * (opts.draft ? 33 + 31 * sin(PI * a) : 96 + 108 * sin(PI * a)),
              16,
              17,
              c,
              q * (1 - z / 15),
            );
          }
          glow(xp, yp, 64, 64, c, q);
          badgeFrame(xp, yp, 35 * q, 0, q);
          const portrait = s === -1 ? 'a' : 'b';
          if (images[portrait]) iconAt(portrait, xp, yp, 27 * q, 27 * q, 0, q);
          else star(xp, yp, 23 * q, 0, q);
          sparkle(xp - 24, yp + 19, 17 * q);
        }
      burst(t - C, k, 0, level, lemon, 71, 307);
      dust(t, k, 72, 394, 262, white);
    }

    const motion = {
      royal: [royal, 0, 0.69, 5.05],
      express: [express, 0, 0.7, 5.84],
      tide: [tide, 0.02, 1.43, 4.05],
      friends: [friends, 0, 0.94, 4.05],
    };
    const [build, begin, peak, leave] = motion[kind];
    function frame(t, {x, y, down}) {
      reset();
      const k = smooth(begin, peak, t) * smooth(seconds[kind], leave, t);
      if (k > 0) {
        if (kind === 'tide' && roadID !== 6) surface(t, k, x, y, down);
        else if (kind !== 'tide') fx(0, viewX, 0, wide / 2, high / 2, 0, 0x010521, k * (kind === 'friends' ? 0.46 : 0.65));
        build(t, x, y, down, k);
      }
      draw();
      return bn > 0;
    }
    try {
      for (const [name, resource] of Object.entries(images)) {
        if (!resource) continue;
        const source = new P.ImageSource({
          resource,
          autoGenerateMipmaps: stage.gl2 && /^(cards|fx|faces|prince|mascot|duck|fish|rail)$/.test(name),
          scaleMode: 'linear',
        });
        sources.push(source);
        bind(name, source);
      }
      if (kind === 'tide' && [9, 12, 15].includes(roadID)) reflect();
      return {frame, destroy};
    } catch (error) {
      destroy();
      throw error;
    }
  }
  return Object.freeze({play, warm, stop});
})();




const Ceremonies=(()=>{
  
  
  const printable=()=>PAGE_STAGE?.settled&&PAGE_STAGE.rend==='webgl2'&&PAGE_STAGE.renderer
    &&!PAGE_STAGE.active&&!PAGE_STAGE.surfaces.length&&!PAGE_STAGE.canvas?.isConnected
    &&!PAGE_STAGE.lost&&!PAGE_STAGE.away&&!PAGE_STAGE.fallen
    &&!PAGE_STAGE.gl.isContextLost()&&typeof createImageBitmap==='function';
  function poster(w,h,rival,you){
    const {P,renderer,glc}=PAGE_STAGE;
    const {width,height}=renderer.screen,resolution=renderer.resolution;
    const resources={},sources=[];
    let container,geometry,shader;
    try{
      for(const [key,resource] of [['uBlue',you],['uRed',rival]]){
        const source=new P.ImageSource({resource,autoGenerateMipmaps:false,scaleMode:'linear'});
        resources[key]=source;sources.push(source);
      }
      const vertex='in vec2 aPoint; out vec2 vUV; void main(){vUV=aPoint; gl_Position=vec4(aPoint*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);}';
      const glProgram=new P.GlProgram({name:'rivals-in-print',vertex,fragment:inkFragment,preferredVertexPrecision:'highp',preferredFragmentPrecision:'highp'});
      resources.page=new P.UniformGroup({uPage:{value:new Float32Array([w,h,0,0]),type:'vec4<f32>'}});
      shader=new P.Shader({glProgram,resources});
      geometry=new P.Geometry({
        attributes:{aPoint:{buffer:new P.Buffer({data:new Float32Array([0,0, 1,0, 0,1, 1,1]),usage:P.BufferUsage.VERTEX}),format:'float32x2'}},
        indexBuffer:new P.Buffer({data:new Uint16Array([0,1,2, 1,3,2]),usage:P.BufferUsage.INDEX}),topology:'triangle-list'
      });
      const state=new P.State();
      state.blend=false;state.culling=false;state.depthTest=false;
      container=new P.RenderContainer({render:r=>r.encoder.draw({geometry,shader,state,size:6,start:0,instanceCount:1})});
      renderer.resize(w,h,1);
      renderer.render({container,clear:true,clearColor:[0,0,0,0]});
      
      
      return glc.transferToImageBitmap?glc.transferToImageBitmap():createImageBitmap(glc);
    }finally{
      renderer.resize(width,height,resolution);
      container?.destroy();geometry?.destroy(true);shader?.destroy(true);
      for(const source of sources)source.destroy();
    }
  }
  function decoration(tag,cls){
    const el=document.createElement(tag);
    el.setAttribute('aria-hidden','true');el.className=cls;
    return el;
  }
  function tile(pixels,cls){
    try{
      const el=decoration('canvas',cls);
      el.width=pixels.width;el.height=pixels.height;
      el.getContext('bitmaprenderer').transferFromImageBitmap(pixels);
      return el;
    }finally{pixels.close();}
  }

  const inkFragment=`
    in vec2 vUV;
    uniform sampler2D uBlue,uRed;
    uniform vec4 uPage;
    float ramp(float x,float a,float b){return smoothstep(a,b,x);}
    float hash(vec2 p){
      vec3 m=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      m+=dot(m,m.yxz+33.33);
      return fract((m.x+m.y)*m.z);
    }
    float streak(float d,float radius){return radius/(radius+abs(d));}
    float noise(float x){
      float i=floor(x);float k=fract(x);
      return mix(hash(vec2(i,6.)),hash(vec2(i+1.,6.)),k);
    }
    vec2 rotate(vec2 d,float a){
      float c=cos(a),s=sin(a);
      return mat2(c,s,-s,c)*d;
    }
    void main(){
      float height=390.*uPage.y/uPage.x;
      vec2 p=vUV*vec2(390.,height);
      vec2 c=p-vec2(195.,height*.5);
      float h=c.y+.35*c.x;
      bool blue=h>=0.;
      float signSide=blue?1.:-1.;
      vec3 ink=blue ? vec3(.04,.48,1.) : vec3(1.,.065,.20);
      vec3 bright=blue ? vec3(.30,.91,1.) : vec3(1.,.48,.31);
      float shift=max(0.,844.-height)*.05;
      vec2 q=(p-(blue ? vec2(213.,.7441*height+shift) : vec2(182.,.2571*height-shift)))/min(1.12,height/844.);
      vec2 uv=rotate(q,blue?-.021:.016)/(blue?454.:469.)+.5;
      uv=clamp(uv,0.,1.);
      vec3 a=blue ? texture(uBlue,uv).rgb : texture(uRed,uv).rgb;
      float luma=dot(a,vec3(.26,.56,.18));
      float pink=ramp(a.r-a.g,.17,.53)*ramp(a.b-a.g,-.18,.26);
      float side=ramp(abs(q.x+signSide*.17*q.y),128.,225.);
      float edge=ramp(max(abs(uv.x-.5),abs(uv.y-.5)),.32,.49);
      float field=clamp(.12*pink+pink*ramp(length(q),74.,212.)+.57*side+edge,0.,1.);
      vec3 screened=mix(ink*.17,ink*1.17+vec3(.22),luma);
      vec3 col=mix(a,screened,field);
      // Offset two inks to reveal the dot screen outside the faces.
      vec2 cell=fract(rotate(q,.56)*.212)-.5;
      float dotInk=1.-ramp(length(cell),.16,.35);
      col*=1.-.35*field*dotInk;
      float angle=atan(q.y,q.x+.001);
      float fan=ramp(length(q),124.,287.);
      float ray=.5+.5*cos(73.*angle+6.*sin(13.*angle)+sin(87.*angle));
      float longRay=pow(.5+.5*cos(27.*angle+sin(6.*angle)),16.);
      col+=ink*fan*(.52*pow(ray,5.)+.45*longRay);
      col+=bright*fan*pow(ray,28.)*.53;
      // Edge shading keeps both lines of the header and the status readable.
      vec3 shade=blue ? vec3(.017,.068,.286) : vec3(.158,.015,.118);
      float fog=blue ? ramp(p.y,height-148.,height-40.) : 1.-ramp(p.y,39.,131.);
      col=mix(col,shade,fog*.84);
      col+=ink*.105*dotInk*fog;
      // Foil registration, a jagged arc, gold rule and a dotted perforation.
      float s=c.x-.35*c.y;
      float d=abs(h),fork=abs(d-(2.+23.*noise(s*.031)+9.*noise(s*.125)));
      float punched=1.-ramp(abs(fract(s/14.)-.5),.093,.155);
      vec3 brass=mix(vec3(1.,.57,.09),vec3(1.,1.,.82),.5+.5*sin(.064*s));
      col=mix(col,col*.24+ink*.13,1.-ramp(d,12.,87.));
      col+=ink*(1.6*exp(-d*.049)+.33*exp(-d*.013));
      col+=bright*.91*streak(fork,.46);
      col+=brass*(1.-ramp(abs(d-52.),.37,1.48));
      col+=vec3(1.,.77,.34)*(1.-ramp(abs(d-46.),.56,1.59))*punched;
      col+=vec3(1.,.95,.87)*(.82*exp(-d*.18)+1.8*exp(-d*.53));
      // Gold and ice grit trapped in the line of impact.
      vec2 sparks=vec2(s,d)*.14;
      vec2 id=floor(sparks);
      vec2 off=vec2(hash(id),hash(id.yx+19.))*.8+.1;
      float speck=length(fract(sparks)-off);
      col+=mix(vec3(1.,.87,.47),vec3(.7,.96,1.),hash(id+3.))*
        (1.-ramp(speck,.0,.29))*step(.56,hash(id+5.))*exp(-d*.044)*3.2;
      finalColor=vec4(col,1.);
    }`;

  

  const impressions=new WeakMap();
  
  const seats=['rival','you'];
  function hang(card,paper){
    card.prepend(paper);card.classList.add('printed');
  }
  async function print(card,prior,allowed,animate){
    if(!card||!card.querySelector('[data-vs-mark]')||!allowed())return;
    const inputs=seats.map(seat=>card.querySelector('.vs-'+seat+' .vs-portrait img'));
    if(inputs.some(img=>!img))return;
    const key=inputs.map(img=>img.dataset.avId).join('/');
    const old=impressions.get(prior);
    if(old?.key===key){
      old.card=card;impressions.set(card,old);
      if(old.paper)hang(card,old.paper);
      return old.ready;
    }
    const job={card,key};
    impressions.set(card,job);
    job.ready=preparePrint(card.parentNode,job,inputs,allowed,animate);
    return job.ready;
  }
  function printReady(card){return impressions.get(card)?.ready;}
  async function preparePrint(root,job,inputs,allowed,animate){
    
    
    if(inputs.some(img=>!img.src))await new Promise(resolve=>requestAnimationFrame(resolve));
    await Promise.all([PAGE_STAGE?.started,...inputs.map(img=>img.decode())]);
    const current=()=>job.card.parentNode===root&&root.isConnected&&allowed()&&printable();
    if(!current()||inputs.some(img=>!img.naturalWidth)||job.card.querySelector('.m-count'))return;
    const rect=job.card.parentNode.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    const k=Math.min(2,devicePixelRatio,2048/rect.height,1024/rect.width);
    const w=Math.round(rect.width*k),h=Math.round(rect.height*k);
    const pixels=await poster(w,h,inputs[0],inputs[1]);
    const half=Math.ceil(h/2+.175*w);
    const paper=decoration('div','print-paper');
    let faces;
    try{
      faces=await Promise.all(seats.map(async(seat,i)=>{
        const part=tile(await createImageBitmap(pixels,0,i?h-half:0,w,half),'print-plate print-'+seat);
        part.style.height=100*half/h+'%';
        const edge=100*(h-half)/half;
        part.style.clipPath=i?'polygon(0 '+(100-edge)+'%,100% 0,100% 100%,0 100%)':'polygon(0 0,100% 0,100% '+edge+'%,0 100%)';
        return part;
      }));
      if(!current()||job.card.querySelector('.m-count'))return;
      paper.append(tile(pixels,'print-sheet'));
    }finally{pixels.close();}
    const card=job.card;
    job.paper=paper;hang(card,paper);
    
    if(performance.now()-card._rrPrintStart>=500)return;
    const pace=card.hasAttribute('data-m') ? .42 : 1;
    paper.classList.add('arriving');paper.append(...faces);
    const play=(el,frames,duration,delay=0,easing='linear')=>animate(el,frames,{duration:duration*pace,delay:delay*pace,easing,fill:'backwards'});
    const settle=()=>{
      paper.classList.remove('arriving');
      for(const face of faces)face.remove();
    };
    faces.forEach((face,i)=>{
      const side=i?1:-1;
      const move=(x,y,zoom)=>'translate3d('+(x*side)+'px,'+(y*side)+'px,0) scale('+zoom+')';
      const strike=play(face,[
        {transform:move(98,203,1.56),easing:'cubic-bezier(.14,.58,.3,.87)'},
        {transform:move(0,0,1),offset:.71,easing:'ease-out'},
        {transform:move(-3,0,1.032),offset:.77,easing:'ease-out'},
        {transform:move(0,0,1)}
      ],508);
      if(!i){
        if(strike)strike.onfinish=strike.oncancel=settle;
        else settle();
      }
      const name=card.querySelector('.vs-'+seats[i]);
      play(name,[{transform:move(260,0,1)+' rotate(-9deg)'},{transform:move(-7,0,1)+' rotate(-9deg)',offset:.78},{transform:'rotate(-9deg)'}],260,304+i*46,'ease-out');
    });
    const mark=card.querySelector('[data-vs-mark]');
    const tilt=mark.classList.contains('vs-emblem')?'rotate(-109.29deg)':'rotate(-19.29deg)';
    play(mark,[
      {transform:tilt+' scale(.01)',opacity:0},
      {transform:tilt+' scale(1.21)',opacity:1,offset:.68},
      {transform:tilt}
    ],312,228,'ease-out');
    const flash=decoration('i','print-flash');
    card.append(flash);
    play(flash,[{opacity:0},{opacity:1,offset:.24},{opacity:0}],260,299);
    [[-145,49],[145,-51],[-75,19],[75,-29],[-30,-63],[31,64],[102,2],[-107,-9]].forEach(([x,y],i)=>{
      const light=decoration('i','print-light');
      light.style.left='calc(50% + '+x/14.44+'rem)';
      light.style.top='calc(var(--print-mid) + '+y/14.44+'rem)';
      card.append(light);
      play(light,[{opacity:0,transform:'scale(.1)'},{opacity:1,transform:'scale(1)',offset:.37},{opacity:0,transform:'scale(.45)'}],410,315+317*i);
    });
  }

  

  async function prepareWishes(node,allowed){
    const ready=()=>node.isConnected&&node._rrChestCeremony&&allowed()&&printable();
    await PAGE_STAGE?.started;
    if(!ready())return;
    
    
    const image=new Image(),dial=new Image();
    image.crossOrigin=dial.crossOrigin='anonymous';
    image.src=assetOrigin()+'/img/rivals/effects/crown-of-wishes.webp?v=1359e9369783609e';
    dial.src=assetOrigin()+'/img/rivals/effects/crown-dial.webp?v=fcfb42026f0d0145';
    await Promise.all([image.decode(),dial.decode()]);
    if(!ready()||image.naturalWidth!==1024||image.naturalHeight!==1024||dial.naturalWidth!==704||dial.naturalHeight!==704)return;
    const pixels=await createImageBitmap(image);
    const pieces={};
    const cut=async(name,x,y,w,h)=>{
      pieces[name]=tile(await createImageBitmap(pixels,x,y,w,h),'wish-'+name);
    };
    try{
      await Promise.all([
        createImageBitmap(dial).then(bitmap=>{pieces.aura=tile(bitmap,'wish-aura');}),
        cut('card',448,4,324,324),
        cut('diadem',448,344,328,140),
        cut('pendant',4,790,328,144),
        ...[-1,1].flatMap(side=>[
          cut('wingA'+side,4,520,244,256),
          cut('wingB'+side,260,520,232,176),
          cut('wingC'+side,512,520,224,194)
        ]),
        cut('beam',798,144,204,620),
        ...Array.from({length:22},(_,i)=>cut('star'+i,793,5,126,126))
      ]);
    }finally{pixels.close();}
    if(ready())node._rrWishes=pieces;
  }
  function takeWishes(node){
    const pieces=node._rrWishes;
    node._rrWishes=null;
    return pieces&&printable()?pieces:null;
  }
  function reveal(node,seen,chest,pieces,animate){
    const art=node.querySelector('#cf-prize [data-cf-art]');
    const label=node.querySelector('#cf-prize .tglow');
    const kind=node.querySelector('#cf-prize .cf-prize-kind');
    const pivot=document.createElement('div'), face=document.createElement('div');
    pivot.className='wish-hinge';
    face.style.cssText='position:absolute;inset:0;transform-style:preserve-3d;z-index:3';
    const scale=seen.aim.artWidth/124;
    
    const mouth=chest.top+chest.height*seen.rig.mouth-seen.aim.dialogTop;
    const rise=(mouth-seen.aim.top)/scale;
    const px=n=>+(n*scale).toFixed(2)+'px';
    function sprite(name,x,y,w,h,depth=1,parent=pivot) {
      const tile=pieces[name];
      tile.style.cssText='position:absolute;display:block;pointer-events:none;left:calc(50% + '+px(x-w/2)+');top:calc(50% + '+px(y-h/2)+');width:'+px(w)+';height:'+px(h)+';max-width:none;z-index:'+depth;
      parent.append(tile);
      return tile;
    }
    function move(tile,frames,delay,duration,easing='linear') {
      animate(tile,frames,{delay,duration,easing,fill:'backwards'});
    }
    const pop='cubic-bezier(.23,.87,.32,1.05)';
    
    const beam=sprite('beam',0,rise*.5,100,rise+.5,0);
    beam.style.opacity='0';
    beam.style.transformOrigin='50% 100%';
    move(beam,[{opacity:0,transform:'scale(.1,0)'},{offset:.42,opacity:.95,transform:'scale(1,1)'},{opacity:0,transform:'scale(.3,1)'}],165,1090);
    const dial=sprite('aura',0,0,329,329);
    move(dial,[{opacity:0,transform:'scale(.36)'},{opacity:1,transform:'scale(1)'}],580,850,pop);
    const spans=[
      ['A',120,-47,122,128,84,47],
      ['B',118,-5,116,88,80,20],
      ['C',111,43,112,97,18,-22]
    ];
    for (const side of [-1,1]) for (const [i,[id,x,y,w,h,oy,angle]] of spans.entries()){
      const wing=sprite('wing'+id+side,side*(x-w/2)+w/2,y,w,h,2);
      const turn=(deg,sx,sy)=>'rotate('+(side*deg)+'deg) scale('+(side*sx)+','+sy+')';
      wing.style.transformOrigin='0% '+oy+'%';
      wing.style.transform=turn(0,1,1);
      move(wing,[
        {transform:turn(angle,.13,.13),opacity:0,easing:'cubic-bezier(.24,.71,.35,1)'},
        {offset:.68,transform:turn(-3,1.02,1.04),opacity:1,easing:'ease-in-out'},
        {transform:turn(0,1,1),opacity:1}
      ],840+125*i,740);
    }
    const crest=sprite('pendant',0,106,164,72,2);
    move(crest,[{transform:'translateY(-67%) scale(.43)',opacity:0},{transform:'none',opacity:1}],1150,570,pop);
    const crown=sprite('diadem',0,-118,164,70,2);
    move(crown,[
      {transform:'translateY(100%) scale(.56)',opacity:0,easing:'cubic-bezier(.23,.85,.37,1)'},
      {offset:.64,transform:'translateY(-10%) scale(1.04)',opacity:1,easing:'ease-in-out'},
      {transform:'none',opacity:1}
    ],1170,730);

    
    
    pivot.append(face);
    sprite('card',0,0,176,176,1,face);
    art.replaceWith(pivot);face.append(art);
    art.style.cssText+=';position:absolute;inset:0;z-index:2;backface-visibility:hidden;transform:translateZ(1px);box-shadow:none;animation:none';
    move(art,[{opacity:0},{opacity:0}],0,788);
    const pose=(y,a,k)=>'perspective(680px) translateY('+px(y)+') rotateY('+a+'deg) scale('+k+')';
    move(face,[
      {transform:pose(rise,-180,0),opacity:1,easing:'cubic-bezier(.18,.56,.27,.92)'},
      {offset:.43,transform:pose(19,-180,.91),opacity:1,easing:'ease-in-out'},
      {offset:.84,transform:pose(-4,5,1.04),opacity:1,easing:'ease-in-out'},
      {transform:pose(0,0,1),opacity:1}
    ],190,950);
    for(const [i,el] of [label,kind,node.querySelector('#cf-pips')].entries()) {
      if(!el)continue;
      el.style.animation='none';
      move(el,[{transform:'translateY(.7rem)',opacity:0},{transform:'none',opacity:1}],425+44*i,278,pop);
    }

    
    
    let slot=0;
    function shine(x,y,w,h,delay,duration,rest=.25) {
      const star=sprite('star'+slot++,x,y,w,h,5);
      star.style.transform='scale('+rest+')';
      move(star,[
        {transform:'scale(0)',opacity:0,easing:'ease-in'},
        {offset:.41,transform:'scale(1)',opacity:1,easing:'ease-out'},
        {transform:'scale('+rest+')',opacity:1}
      ],delay,duration);
    }
    shine(6,rise-16,73,50,90,540,0);
    shine(0,-3,61,98,640,310,0);
    for (let i=0;i<6;i++) {
      const side=i%2?-1:1, dx=side*(82+i*16), dy=rise-200-i*32;
      const dot=sprite('star'+slot++,0,rise-9,13+i,14+i,4);
      dot.style.opacity='0';
      move(dot,[
        {transform:'translate(0,0) scale(.18)',opacity:0,easing:'ease-out'},
        {offset:.52,transform:'translate('+px(dx*.8)+','+px(.86*(dy-rise))+') scale(.99)',opacity:1,easing:'ease-in-out'},
        {transform:'translate('+px(dx)+','+px(dy-rise)+') scale(.28)',opacity:0}
      ],220+i*63,1020+i*94);
    }
    shine(-73,-70,34,44,860,676);
    shine(75,71,26,35,1030,790);
    shine(-168,-99,21,32,1210,770);
    shine(169,-102,23,30,1140,960);
    shine(-141,-27,27,36,1410,860);
    shine(139,-28,28,32,1450,890);
    shine(-114,29,25,26,1630,880);
    shine(117,36,22,35,1660,930);
    shine(-67,-134,22,30,1730,810);
    shine(59,-130,21,23,1840,980);
    shine(0,-129,35,49,1940,1250,.42);
    shine(-40,94,16,26,2270,810);
    shine(3,109,32,41,2430,850);
    shine(81,-71,24,33,2630,850,.35);
  }
  return Object.freeze({print,printReady,prepareWishes,takeWishes,reveal});
})();

const TEST=Object.freeze({parseColour,backdropOf,packPremultiplied,makeClip,intersectClips,versionedCanvas,OFFSCREEN_VERSION,pace,GL_ATTRS,sheetCuts,bandRows,pictureThread,pagesOf,readPage,readManifest,pageBytes,PAGE_LAYOUT,PIC_MAX_SIDE,PIC_BUDGET_BYTES,PIC_BUDGET_APPLE,APPLE_WEBKIT,PIC_GRACE_MS,UPLOAD_BAND_TEXELS,uploadPaceUa,UPLOAD_PACE,UPLOAD_FLIGHT_BYTES,UPLOAD_FLIGHT_FENCES,UPLOAD_FLIGHT_MAX_MS,READ_PATIENCE_MS,UPLOAD_HOLD_MIN_MS,UPLOAD_HOLD_OVER,UPLOAD_HOLD_TIMES,UPLOAD_HOLD_MAX_MS,
  PathData,strokeOutline,SK,covBegin,covPolys,covEnd,cornerRadii,arcSweep,CAPS,JOINS,makeGradient,GRADS,PATH2D,VARIANT_NAMES,BLEND_MODES,
  cacheOnly,cacheOnlyForget:()=>{CACHE_ONLY=null;},STAND_MAX_BYTES,STAND_WAIT_MS,CACHE_ONLY_KEY,
  linkRate,linkSpan,linkForget:()=>{LINK.spans.length=0;},pagesBytes,
  levelOf,levelSide,heldInMemory,IN_MEMORY,sourceBleeds,BY_PARTS,PART_MARGINS,PART_IDLE_RENDERS,ISO_LADDER,ISO_SHRINK_AFTER,ISO_IDLE_RENDERS,PK_CELL,PK_ROW,PK_FULL_IN,PK_FULL_OUT,ISO_PACK,isoPackNow,layMeshNow,gridRead,gridAt,gridPut,GRID_KEY,GRID_FINE,GRID_N,GRID_LEAD,GRID_W,GRID_H,roundRectStart:()=>RRECT_ASKED?(RRECT_FROM_LEFT?'left':'top'):'',
  deckPath,deckWanted,switchOn,DECK_CHROMIUM_MIN,DECK_WEBKIT_MIN,DECK_WEBKIT_WAY,DECK_PATCH_READ,deckRead,DECK_STRIP_PX,DECK_STRIP_SHARE,DECK_STRIP_SLACK,DECK_PATCH_ROWS,DeckPatch,deckContext,deckReach,deckStraight,
  edgeSumForce:f=>{if(f!==undefined)EDGESUM_FORCE=f==='off'||f==='small'?f:'';return EDGESUM_FORCE;},edgeSumCan,EDGESUM_MAX,
  noClipForce:f=>{if(f!==undefined)NOCLIP_FORCE=f==='off'?'off':'';return NOCLIP_FORCE;},
  layForce:f=>{if(f!==undefined)LAY_FORCE=f==='off'?'off':'';return LAY_FORCE;},
  tideCopyForce:f=>{if(f!==undefined)TIDE_COPY_FORCE=f==='off'?'off':'';return TIDE_COPY_FORCE;},TIDE_TIE_GRID,
  bottomForce:f=>{if(f!==undefined)BOTTOM_FORCE=f==='off'?'off':'';return BOTTOM_FORCE;},BOTTOM_KEEP,BOTTOM_STILL,BOTTOM_GROW,BOTTOM_MIN,BOTTOM_PAYS,BOTTOM_NEED_MAX,bottomNow,
  alignForce:f=>{if(f!==undefined)ALIGN_FORCE=f==='off'?'off':'';return ALIGN_FORCE;},alignUniforms,
  insideForce:f=>{if(f!==undefined)INSIDE_FORCE=f==='off'||f==='never'?f:'';return INSIDE_FORCE;},INSIDE_EDGES,INSIDE_CLIPS,INSIDE_EDGES_NEVER,INSIDE_CLIPS_NEVER,
  wordingForce:f=>{if(f!==undefined)WORDING_FORCE=PAINTER_WAYS.includes(f)?f:0;return WORDING_FORCE;},PAINTER_WAYS,painterText,PROGRAM_SAID_MAX,
  glWayForce:f=>{if(f!==undefined)GL_WAY_FORCE=GL_WAYS.includes(f)?f:0;return GL_WAY_FORCE;},GL_WAYS,glWays,glWorded,glWordings,Celebrations,ShowLights,TrickLooks,
  fragmentPrecision:f=>{if(f!==undefined)FRAGMENT_PRECISION=f==='mediump'?'mediump':'';return FRAGMENT_PRECISION;},storeKindWebp,
  stormOn,stormForced,STORM_TIMES,STORM_GL_N,STORM_GL_RICH_N,STORM_WHY,driverLimit,STORM_LIMIT_KEY,STORM_LIMIT_MS,stormGlTextId,rendererString,STORM_FLOOR,stormWebKitUa,
  stormFor,stormKept,stormKeep,STORM_KEPT_KEY,STORM_KEPT_MS,STORM_WATCH_MS,STORM_CUT,StormGl,STORM_GL_WAYS});




function deckPathPage(){return deckWanted()?deckPathNow():'';}






function storeKindWebp(host){
  try{return globalThis.__PARK_STORE_KIND__==='webp'&&loopbackHost(host);}catch(_){return false;}
}
return Object.freeze({MatchRenderer,Stage:StageApi,CanvasSurface,surfaceFor,surfaceNow,Ceremonies,Attractions,loadEngine,stepsSoon,stepsNow,startingAt,ENGINE_PATH,ENGINE_VERSION,deckPathNow:deckPathPage,_test:TEST});
};
globalThis.__HYPE_RIVALS_ROUTE_GPU__ = "RIVALS_ROUTE_GPU_V65";
})();
/* RIVALS_ROUTE_GPU_V65 */
