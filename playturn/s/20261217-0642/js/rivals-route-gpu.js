/* ============================================================================
   HYPE RIVALS: the match renderer, a module of rivals.js (match renderer wave, Painter v1, 2026-12-11).
   The match board drawn as ONE WebGL scene with PixiJS 8.23.0 instead of about a dozen stacked Canvas 2D layers
   (owner, 11 Dec 2026; plan docs/specs/2026-12-11-match-renderer/README.md, decisions D1 to D14; the contract this
   file keeps is docs/specs/2026-12-11-match-renderer/painter-v1.md).

   What is here:
   - MatchRenderer: which renderer a match gets (D11), as a pure function of the server's switch, what the device can
     do and a lab override, with the reason code the frame report carries.
   - Stage: the page's one WebGL canvas and context (D1, D8), its one frame loop (D7: capped at 60, a render only in a
     frame where something changed, paused while hidden or with nothing on screen) and context loss (D12).
   - The two Surfaces behind one contract (D3). The board modules keep their logic and their drawing code and ask a
     Surface for each visible canvas's context: the Canvas Surface answers the canvas's own 2D context (today's board,
     byte for byte), the GPU Surface answers a Painter. A Painter has the Canvas 2D calls the modules use, records
     them as a display list per layer and draws the list as batched textured triangles in the scene (D4, D5, D6).
   The engine itself, PixiJS trimmed to what this file uses and built with no eval, is a file of its own
   (js/vendor/pixi-8.23.0.min.js, tools/match-renderer/engine), fetched only when a match is given the GPU Surface.

   Painter v1 draws images (every drawImage form, any affine transform, globalAlpha, the bounded composite operations,
   clips made of rectangles) and solid rectangles. Everything else a 2D context can do is named here too and is
   "unsupported": it throws in the fixtures (strict) and, at runtime, is skipped and counted for the frame report,
   never an error log and never a throw (richdog-runtime-forgiving-tests-strict). The ports add the rest.

   Edit it as part of rivals.js: any edit of this file moves its marker, RIVALS_ROUTE_GPU_Vn, here and in
   ROUTE_MODULES, so a copy of one deploy never runs beside rivals.js from another.
   ========================================================================== */
(function(){
'use strict';
const modules=globalThis.__HYPE_RIVALS_ROUTE_MODULES__||(globalThis.__HYPE_RIVALS_ROUTE_MODULES__={});
modules.gpu=function install(app){

/* ---- THE ENGINE ----
   js/vendor/pixi-8.23.0.min.js publishes HypeRivalsPixi. It is fetched once a page, the first time a match is given
   the GPU Surface, from the game's own origin (a native shell's documents are its own, so the API origin its bridge
   names, as the preloader does). A file that does not say this version is not this engine. */
const ENGINE_VERSION='8.23.0';
const ENGINE_PATH='/js/vendor/pixi-8.23.0.min.js?v=1';
const ENGINE_TIMEOUT_MS=20000;
/* THE ENGINE IS TRIED AGAIN AS A ROUTE MODULE IS (14 Dec 2026). On the new renderer's first day on the website three
   iPhones in Safari reported that the engine could not be had, each on Home (crash report, park part ModuleLoad:
   "MatchRenderer: engine_load" twice, "engine_timeout" once, all from the preload below), against one refused module
   in two days on every other surface together. The engine's download had what a route module's had before 5 to 8 Dec
   2026 (rivals-preload.js: A ROUTE MODULE IS DOWNLOADED BY A PRELOAD and the two notes after it, written from the same
   iPhones on the website): one more try a second and a half after the first, at the same address, whatever the page
   and its link were doing, and a bound of 20 s that ran on while the page was put away, when its clock runs and its
   network may not.
   And the second try asked nobody. Measured in Chromium and WebKit (14 Dec 2026, the fixture's server): once a preload
   of an address has been answered with an error (a 404, a 503), the browser answers every later preload of that
   address on the page from that answer and asks the network nothing. The stage was asked four more times over 24 s,
   as the game asks it at every match route, and the server saw the one request: one error answer as the engine came (a
   deploy's swap, an origin that stumbled) and the page drew every match on today's canvases until it was loaded
   again. A download left hanging is joined by a later preload of its address the same way, which is two bounds
   spent on one request: engine_timeout. (A connection cut with no answer is asked again, measured too.)
   Now, as a module's: every try after an address has failed asks the file at a nonce (&again=), which no answer kept
   under the address and no download left hanging under it can answer, its element running the bytes from the address
   its preload brought them at (the origin is asked once for both, measured in both engines), and an address that
   has failed on a page is not asked again on it (engineRefused); a try's bound counts only while the page is on
   screen (it starts afresh as the page comes back); a try that failed is tried again after each of ENGINE_AGAIN_MS
   (at once when the network comes back), each on a page that is shown; and a try the page was put away during is
   tried again as the page comes back and counts as none (ENGINE_AWAY_TRIES of them at most). Only when all of those
   have failed is the engine said to have failed, with how the wait went on the error (moduleWait: the words a
   module's failure is reported in, clientFaultModuleWait in rivals.js), the origin asked about the address first
   (ENGINE_ASK_MS), so that a report tells a link that was down from an origin that answers. A match that starts
   meanwhile is 'late' on today's canvases, as it always was while the engine came. Nothing anyone sees changes but
   the new board where today's stood (D-198). The suites set the times (__HR_TEST_ENGINE_TIMES__) where the test
   hooks are on; a player's page never reads them. */
const ENGINE_AGAIN_MS=Object.freeze([1000,3000,8000]),ENGINE_AWAY_TRIES=4,ENGINE_ASK_MS=5000;
function engineTimes(){
  let t=null;
  try{t=globalThis.__HYPE_RIVALS_TEST_HOOKS__===true?globalThis.__HR_TEST_ENGINE_TIMES__:null;}catch(_){t=null;}
  const ms=(v,d)=>Number(v)>0?Number(v):d;
  return {timeout:ms(t?.timeout,ENGINE_TIMEOUT_MS),again:Array.isArray(t?.again)?t.again.map(v=>Math.max(0,Number(v)||0)):ENGINE_AGAIN_MS,ask:ms(t?.ask,ENGINE_ASK_MS)};
}
/* The page put away (another tab or app in front, the phone locked), and the moment it is on screen again. */
function pageAway(){try{return document.visibilityState==='hidden';}catch(_){return false;}}
function pageShown(){
  if(!pageAway())return Promise.resolve();
  return new Promise(resolve=>{
    const shown=()=>{if(pageAway())return;try{document.removeEventListener('visibilitychange',shown);}catch(_){}resolve();};
    try{document.addEventListener('visibilitychange',shown);}catch(_){resolve();}
  });
}
/* The pause between two tries, cut short when the network comes back. */
function enginePause(ms){
  return new Promise(resolve=>{
    let timer=0;
    const done=()=>{clearTimeout(timer);try{globalThis.removeEventListener('online',done);}catch(_){}resolve();};
    timer=setTimeout(done,ms);
    try{globalThis.addEventListener('online',done);}catch(_){}
  });
}
/* The origin asked about the engine's address once every try has failed, for the report alone: true where it answered
   and with no server error (the link is up, whatever the tries met), false with no answer inside ms or a 5xx. A
   native shell asks another origin and sees only that an answer came. */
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
/* THE ENGINE WAITS FOR THE OPENING (Integration, 12 Dec 2026, plan section 8's third lever; Foundation's lab rows,
   lever3-engine-hold-2026-12-12 in the project's files): on slow 4G a first match asked before the stage was up had
   the engine's bytes on the wire beside its opening's sheets, and at 3x with a 4 s search your hand's performer came
   0.8 to 1 s later than today's (5.2 against 4.4 s from Play with the engine held). Where the stage's start is given
   options.hold (rivals.js matchRendererHold: a match's search, then its board's opening) and the link is slow, the
   engine's download waits for the promise it answers, kept the moment the opening's last file lands. Slow: the page's
   own downloads of game art measured (linkRate, the picture store's) and the engine's ENGINE_WIRE_BYTES taking more
   than ENGINE_HOLD_MS at that rate; a link not measured yet, or a faster one, is never held. A download already on its
   way is never held, and nothing is once the stage is up (it needs no engine). The rate is the store's (linkRate: the
   page's game art) where it has one; before any art of LINK_MIN_BYTES has come (a cold page's first match: on slow 4G
   at 3x the lobby's first such file lands 2 to 5 s after Play), the page's own scripts and styles, measured the same
   way (pageLinkRate). In the lab slow 4G reads about 50 bytes a ms (the engine in 1.5 s) and fast 4G about 360 (0.2 s),
   so half a second sits well clear of both. The hold is given what decided it ({rate, from}) for the suites and the labs. The suites set the
   rate (__HR_TEST_LINK_RATE__, bytes a ms) where the test hooks are on; a player's page never reads it. */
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
  /* (a file this phone has is no download: THE ENGINE THIS PHONE HAS) */
  if(engineKept())return null;
  const link=engineLink();
  if(!link.slow)return null;
  let p=null;try{p=hold({rate:link.rate,from:link.from});}catch(_){p=null;}
  return p&&typeof p.then==='function'?Promise.resolve(p).then(()=>{},()=>{}):null;
}
/* THE ENGINE'S DOWNLOAD IS LOW PRIORITY ONLY WHERE THAT CANNOT STARVE IT (15 Dec 2026, the first readout with the
   new board on in Telegram: 3.4% of its matches still drew on today's canvases on their own, 64 of the day's 102
   'late'; and thirteen Android phones in ten hours reported "MatchRenderer: engine_timeout (failed after half a
   minute, asked at a nonce, tried again)", twelve of them in a match, with the origin answering).
   Measured in Chromium (15 Dec 2026, a server of the lab's own, HTTP/2 and HTTP/1.1 alike): on a connection the
   browser rates 3G or slower (--force-effective-connection-type 3G, 2G, Slow-2G), a low-priority preload is not
   ASKED at all while three or more ordinary requests are in flight: the server never sees it, however long the
   page waits; with two in flight, or at default or high priority, or on a connection rated 4G, it is asked at once.
   A match on today's canvases on such a link keeps three sheets downloading for minutes, so the engine's low-priority
   request sat in the browser through each try's ENGINE_TIMEOUT_MS, the try after it (as low) sat there too, and
   after four of them the stage said the engine could not be had: every match of the page on today's canvases,
   over a file of 75 KB that was never asked for. (Chromium rates a link by its round trips as much as by its
   rate, so a quick link far from the origin is "3G" too, where THE ENGINE WAITS FOR THE OPENING, which goes by
   the rate, holds nothing.)
   So the engine is asked at low priority only on a first try, only while no match has been asked for on the page
   (soon: Home's idle, where it must not push in front of the screen's own pictures), and only where the browser
   does not rate the link 3G or slower (navigator.connection.effectiveType; a browser that says nothing, Safari,
   has no such rule to starve it by). Every other ask is high priority: a try after one that failed, and any ask
   once a match is on its way, when the engine is the one file the match's board waits for and the opening it was
   kept clear of is either in or held for by THE ENGINE WAITS FOR THE OPENING. Nothing anyone sees changes but the
   new board where today's stood (D-198). */
function engineLowOk(){
  try{return !/^(?:slow-2g|2g|3g)$/.test(String(globalThis.navigator?.connection?.effectiveType||''));}catch(_){return true;}
}
function enginePriority(first,soon){
  let s=false;try{s=typeof soon==='function'&&soon()===true;}catch(_){s=false;}
  return first&&!s&&engineLowOk()?'low':'high';
}
/* THE ENGINE THIS PHONE HAS (15 Dec 2026). THE ENGINE WAITS FOR THE OPENING holds the engine's download on a slow
   link so that its bytes are not on the wire beside the opening's sheets, and the board that goes up meanwhile is
   today's ('held': 9 to 16 matches a day in the first readout). A phone that has run the engine from this address
   before has the file (the origin serves it to be kept a week, Cache-Control max-age=604800, and a phone asks
   nothing of the network within it and only whether it changed after it), so there is no download to hold: such a
   phone's match waited through its search on a file read from the phone in a few ms, and drew on today's canvases
   for it. The address is kept in localStorage each time the engine runs (ENGINE_KEPT_KEY: the address and the day),
   and a stage about to hold reads it: this address, run within ENGINE_KEPT_DAYS, is not held. A phone that let the
   file go meanwhile downloads 75 KB beside one opening, which is what every phone did before the hold. No storage:
   held as before. */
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
/* WHAT A LATE BOARD'S START WAS WAITING FOR (15 Dec 2026). A board that goes up while the page's stage is still
   starting draws on today's canvases and its match's frame report says 'late', one word for three different waits:
   the first readout of them (64 of a day's 102 boards that fell back on their own) could not say whether those
   phones waited for a download or for the start's own work, and its causes were found in a lab instead. So the
   game asks where the start stands as such a board goes up (startingAt, rivals.js matchSurfaceFor) and the match's
   report says that word in place of 'late': 'fetch', the engine's bytes still to come (the link, or a browser that
   has not asked for them); 'steps', the bytes in and the engine's evaluation or the stage's steps still to run
   (the phone's own work); and, the game's own word where this module's file is still coming, 'module'. '' once
   the stage has answered or before a start was asked. */
let engineBytes=false;
function startingAt(){
  try{const stage=StageApi.page();if(stage.settled||!stage.started)return '';return engine()||engineBytes?'steps':'fetch';}catch(_){return '';}
}
/* step: where the stage starts in steps (Stage.start), a function answering a promise of the next idle period the
   engine may run in. The file is then downloaded first (a preload) and run only in that period, so its evaluation, one
   long task, never lands while a board is being made; without it the file runs as it arrives. hold: THE ENGINE WAITS
   FOR THE OPENING (a stepped start only, and its first try's alone). soon: whether a match has been asked for on the
   page (THE ENGINE'S DOWNLOAD IS LOW PRIORITY ONLY WHERE THAT CANNOT STARVE IT), read as each try asks its bytes. */
function loadEngine(step,hold,soon){
  const ready=engine();
  if(ready)return Promise.resolve(ready);
  if(engineLoad)return engineLoad;
  const src=assetOrigin()+ENGINE_PATH,head=document.head||document.documentElement;
  const times=engineTimes(),askedAt=Date.now();
  let settled=true;try{settled=document.readyState==='complete';}catch(_){settled=true;}
  const fail=(code,away)=>{const e=new Error(code);e.code=code;e.away=away===true;return e;};
  /* A try's watch (THE ENGINE IS TRIED AGAIN AS A ROUTE MODULE IS): its bound, counted only while the page is on
     screen and afresh as it comes back, and, as the try ends, whether the page was put away during it. */
  const watch=late=>{
    let away=pageAway(),timer=0;
    const arm=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(pageAway())arm();else late();},times.timeout);};
    const turn=()=>{if(pageAway())away=true;else arm();};
    try{document.addEventListener('visibilitychange',turn);}catch(_){}
    arm();
    return ()=>{clearTimeout(timer);try{document.removeEventListener('visibilitychange',turn);}catch(_){}return away||pageAway();};
  };
  /* the bytes, at the try's priority (enginePriority: low only on Home's idle, beside what that screen still
     downloads, and never where the browser would starve it) */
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
  /* (an element that fails after its preload brought the bytes says so, as a module's does: downloaded) */
  const ran=(at,priority)=>run(at,priority).catch(error=>{try{error.downloaded=true;}catch(_){}throw error;});
  /* (the priority is read as the bytes are asked: a held try asks them once its hold is let go, a match on its way.
     bare: the page's first try, at the address itself; a try after one that failed is never low) */
  const asks=(at,bare)=>{const priority=enginePriority(bare,soon);return fetched(at,priority).then(()=>{engineBytes=true;return step();}).then(()=>ran(at,priority));};
  const once=typeof step==='function'?(at,first,bare)=>{const h=first?engineHold(hold):null;return h?h.then(()=>asks(at,bare)):asks(at,bare);}:(at,first,bare)=>run(at,enginePriority(bare,soon));
  /* THE ENGINE IS TRIED AGAIN AS A ROUTE MODULE IS. Not tried again: a file of another generation, or a stage that
     found it needs no engine (engine_unneeded). */
  const tries=async()=>{
    let asked=0,counted=0,spared=0,hidden=false;
    for(;;){
      /* (an element given up on at its bound still runs if its bytes come) */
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
/* The next idle period a step of the stage's start may run in (the first-match journey, Integration 11 Dec): an idle
   callback (in a browser without one, just after a frame is painted), passed over while busy() says a board is up or
   being made. A page that never idles still starts: an idle callback is run at the latest after STEP_WAIT_MS, unless
   busy. While busy it looks again after STEP_BUSY_MS (a timer), not in every idle period or frame of a match, so it is
   no second loop beside the board's (Integration, 11 Dec). */
const STEP_WAIT_MS=2000,STEP_BUSY_MS=500;
/* PIXIJS'S OWN TEST CONTEXT (D8: one WebGL context a page; the card replay thread, 12 Dec 2026). PixiJS 8.23.0 asks the
   device's limits on a 'webgl' context of its own, made on a canvas of no size off the page (getTestContext, kept in
   the engine): getMaxTexturesPerBatch loses it after use, but getMaxFragmentPrecision, run from the first GlProgram,
   makes it again and never lets it go, though its answer is cached and the context is never read again. So a page
   held two live contexts for its life, which every phone counts and charges (WebKit and Android cap them). While the
   stage's engine makes its renderer and its programs, each WebGL context made on a canvas off the page with no size
   is noted (testContextsBegin), and lost once they are built (testContextsEnd); PixiJS makes a new one if it ever
   asks again. The wrapper is the prototype's only for that stretch, and stays a plain pass-through if something
   wrapped it after. */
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
/* A STAGE A MATCH IS ON ITS WAY TO DOES NOT WAIT FOR IDLE (15 Dec 2026, the first readout with the new board on in
   Telegram: 64 of a day's 3,039 matches drew on today's canvases as 'late', more than half of them on phones that
   drew under 30 frames a second). The stage's start is a dozen steps (the context, the edge question, the engine's
   run, the corner grid, the renderer, seven programs, the celebrations), each in an idle period waited for up to
   STEP_WAIT_MS so that none lands in Home's frames. A page whose thread is never idle (a slow phone; any phone
   through a search's and a VS card's animation) gives every step its whole wait, a dozen steps in twenty-four
   seconds, where Play is pressed a few seconds after the launch and the board goes up three to eight seconds
   after that; and the steps stop while a board is up, so on such a page the stage came up a match later at
   best, and a player who went from one match straight into the next met 'late' again.
   Once a match has been asked for on the page (waitMs as a function: Stage.start's options.soon) a step waits for
   an idle period STEP_SOON_MS at most, and the wait a step is in when the match is asked is cut to that
   (stepsSoon: each waiting step asks again). The work is the same and still a task a step, between which the
   page's frames run; it is no longer spread over idle periods the page does not have, on the one screen where a
   player waits anyway. A board up or being made still stops every step (busy), as before: none lands in a
   match's frames. Before any match is asked, on Home's idle, nothing changes. */
const STEP_SOON_MS=50;
const STEP_WAITS=new Set();
function stepsSoon(){for(const again of [...STEP_WAITS]){try{again();}catch(_){}}}
/* A BOARD THAT WAITS FOR ITS STAGE (16 Dec 2026, the readout of V814: 31 of 2,624 boards the switch gave the new board
   went up on today's canvases as 'steps', the engine's bytes in and the start's own work still to run; the lab put a
   Play pressed half a second after Home there on every run, the cloud's own speed included). Once a match's board is
   waiting for the page's stage (rivals.js, Match.parkStageWait), each step goes at once (stepsNow): no idle period is
   waited for, the step waiting at that moment is asked again, and between two steps only a task's turn, so the
   page's frames and taps still run between them. busy() still stops every step while a board is up, and there is
   none: the waiting board has no view yet. Until the stage has answered (Stage.start, settled), then as before. */
let STEP_RUSH=false;
function stepsNow(){STEP_RUSH=true;stepsSoon();}
function idleStep(busy,waitMs=STEP_WAIT_MS){
  return new Promise(resolve=>{
    let turn=0,timer=0,idle=0;
    const wait=()=>{let v=NaN;try{v=Number(typeof waitMs==='function'?waitMs():waitMs);}catch(_){v=NaN;}return v>0?v:STEP_WAIT_MS;};
    /* (t: the ask this answer is of; an ask cut short by stepsSoon leaves its answer to come, and it is passed over) */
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
      /* (A BOARD THAT WAITS FOR ITS STAGE: a task's turn, no idle period) */
      if(STEP_RUSH){timer=setTimeout(()=>{timer=0;go(t);},0);return;}
      try{if(typeof requestIdleCallback==='function'){idle=requestIdleCallback(()=>{idle=0;go(t);},{timeout:wait()});return;}}catch(_){}
      requestAnimationFrame(()=>setTimeout(()=>go(t),0));
    };
    STEP_WAITS.add(ask);
    ask();
  });
}
/* THE PROGRAMS LINKED AHEAD (16 Dec 2026, thread "Stop Home freezing while new board starts on weak phones"). The
   first hours of batch 1106 (V815) had three freezes of 5 to 10 s on Home and the Inbox inside this module's step
   runner (the idle callback above, rivals-route-gpu.js char 10980 of the served file), on Telegram Android's weakest
   phones (Tecno BC2, Itel A667LP, Galaxy A11), against one on V814: 1106 had added eight programs to the stage's start
   (seven of the Trick looks', one of the storm's) to the painter's seven and the celebrations' three. Each step that
   warms a program gives it to the engine, and the engine links it and asks at once whether the link worked
   (getProgramParameter LINK_STATUS, then the program's attributes and uniforms); a GLSL ES 1.00 program it links twice
   (its attributes bound in name order, then linked again) and asks again. A link is the graphics driver's compile,
   done in the GPU process; each question makes the page's own thread wait for all of it. In the cloud lab (SwiftShader,
   16 Dec) that was 0.8 to 1 s of the start's 1.3 to 1.5 s of page work; with a driver that takes 300 ms a link, ten
   steps of 0.6 s and the celebrations' step of 1.8 s (its three programs, each linked twice): the 5 to 10 s freezes
   on a phone whose driver is slower still.
   So in the game's stepped start every program of it is now compiled and linked ahead by the stage, all at once
   before the first warm, on the same context and from the very texts the engine would use, a GLSL ES 1.00 program's
   attributes bound before its link in the engine's order (so one link, not two), and nothing asked; the page then
   looks every LINK_AHEAD_POLL_MS, in an idle step each, at whether the device is through, by a question that never
   waits: COMPLETION_STATUS_KHR where the device has KHR_parallel_shader_compile, else a WebGL 2 fence put after the
   links (getSyncParameter, answered from what the page already knows). Then, in the step that warms it, as before,
   each program is handed to the engine (Stage._linkTake), whose link and second link find it done and whose
   questions answer from finished work. Cloud lab, Chromium 158: the start 1.1 s (1.5 s before), its page work 0.33 s
   (1.3 to 1.5 s), the waits on the driver 30 ms (0.9 s); at 300 ms a link, the longest step 0.33 s (the renderer's
   own first program, as before) where it was 1.8 s, the start 6.8 s where it was 10 s. Where the browser's engine
   links on threads of its own (the lab's), its fence can be through before the links; each program's questions then
   wait only for what is left of its link, in its own step, after every link before it had the time the others took.
   The programs, their texts, their warm draws and their order are what they were; only where the waiting happens
   changed, so no look is left out on any phone, and a match's wait for the start is shorter too.
   Chromium's pages only (Android's, Telegram's on Android, the apps' on Android, computers' Chrome and Edge): there
   both questions are answered without the GPU process. WebKit (every browser on an iPhone or an iPad, Safari) asks
   its GPU process every question, behind every link already sent, so all the links at once would make one wait of
   all of them; it links as before, as does Firefox (lab word __PARK_LINK_AHEAD__ true links ahead anywhere, false
   nowhere, on a loopback host). Also as before where the device has neither question (WebGL 1 without the
   extension). A link the device has not finished after LINK_AHEAD_MAX_MS is handed over all the same (the engine
   then waits for the rest, as before). */
const LINK_AHEAD=true,LINK_AHEAD_POLL_MS=20,LINK_AHEAD_MAX_MS=30000;
function linkAheadUa(ua){const s=String(ua||'');return !/\biP(?:hone|ad|od)\b/.test(s)&&/\b(?:Headless)?Chrom(?:e|ium)\/\d/.test(s);}
function linkAheadOn(local){
  try{return switchOn(LINK_AHEAD&&!APPLE_WEBKIT&&linkAheadUa(globalThis.navigator?.userAgent),globalThis.__PARK_LINK_AHEAD__,local);}
  catch(_){return false;}
}
/* (the engine's own test of a vertex text it binds the attributes of and links again: GLSL ES 1.00, PixiJS 8.23.0's
   extractAttributesFromGlProgram) */
const LINK_ES3_VERTEX=/^[ \t]*#[ \t]*version[ \t]+300[ \t]+es[ \t]*$/m;
/* (a GLSL ES 1.00 vertex text's attributes, as the engine will find them active and bind them: in name order, 0, 1, ...;
   one declared and not used makes the engine bind otherwise, and _linkTake then links as it asks) */
const LINK_ATTRIBUTE=/^[ \t]*(?:in|attribute)[ \t]+(?:(?:highp|mediump|lowp)[ \t]+)?[A-Za-z_]\w*[ \t]+([A-Za-z_]\w*)[ \t]*;/gm;
function linkAttributes(vertex){
  const names=new Set();
  for(const m of String(vertex||'').matchAll(LINK_ATTRIBUTE))if(!m[1].startsWith('gl_'))names.add(m[1]);
  return [...names].sort((x,y)=>x>y?1:-1);
}
/* (the context's calls the engine makes for one program, which a program linked ahead answers in its place) */
const LINK_TAKE_CALLS=Object.freeze(['createShader','shaderSource','compileShader','createProgram','attachShader','linkProgram','bindAttribLocation']);

/* ---- WHICH RENDERER (D11) ----
   The server's switch is one object on the boot payload, always there, scalars only (an array in configuration merges
   by index, memory park-board-all-surfaces-config-rollback): match_renderer = {surface:'canvas'|'gpu',
   why:'off'|'kill'|'test'|'share', webgpu:'<families>', canvas:'<families>'}, the lists comma-separated GPU families
   as window.HypeRivalsGpu.family names them. The answer is {rend, why}: rend webgl2|webgl1|webgpu|canvas and why
   off|kill|test|share|family|nogl|software|engine|late|lost|override, both carried into the frame report (late: the
   match started while the page's stage was still starting, rivals.js's matchSurfaceFor). The server says only off,
   kill, test or share; any other word, or no switch, is off.
   Order: a lab override first (a canvas one always; a GPU one only on a loopback host, the lab's, or where the server's
   switch already gives the GPU Surface, so no player opens the GPU path while the switch is off and no tester outlives
   a kill: overrideFor); then the server's canvas (off or kill); then a GPU family the server sends to the
   Canvas Surface; then a family on the WebGPU list where WebGPU exists and this build has a WebGPU renderer (none yet,
   so never today); then WebGL 2, then WebGL 1, each created with failIfMajorPerformanceCaveat, and where the browser
   refuses that (its only WebGL is drawn on the CPU) created without it: since 15 Dec 2026 such a device draws the new
   board too (NO PLAYER IS SENT BACK FOR A WEBGL DRAWN ON THE CPU, Stage.start). 'nogl' with no WebGL at all; 'software'
   now only where a software WebGL exists that the stage's canvas could not have. */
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
/* The server's switch, read strictly. Today's canvases keep the server's kill, and its share for the accounts outside a
   share (the split's control half, which the readout must tell from the switch being off); anything else is off. */
function serverPlan(server){
  const s=server&&typeof server==='object'?server:null;
  const why=s&&SERVER_WHY.includes(s.why)?s.why:'off';
  return {gpu:s?.surface==='gpu'&&why!=='kill'&&why!=='off',why:s?.surface==='gpu'?why:(why==='kill'||why==='share'?why:'off'),
    webgpu:String(s?.webgpu||''),canvas:String(s?.canvas||''),scale:String(s?.scale||''),lighter:String(s?.lighter||''),
    /* THE OVATION STORM's switch by family (stormFor) */
    storm:String(s?.storm||''),
    /* THE CELEBRATIONS' switch: '1' with the GPU Surface (the server sends it only so) */
    celebrate:s?.surface==='gpu'&&why!=='kill'&&why!=='off'&&s?.celebrate==='1'};
}
/* D17 (owner, 11 Dec): the full look at the screen's full density is every phone's, and resolution and quality steps
   are kept only as a fallback the server's switch names for GPU families that cannot hold a stable 30. Never stepped
   by frame rate, never changed inside a match. scale: '<family>=<0.5 to 1>,...', the stage's backing store against
   the screen's density (1 unless the family is listed; a value outside is clamped, an entry that is not a family and a
   number is ignored). lighter: the families whose board takes the lighter step ('lighter', else ''). */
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
/* (THE ADAPTIVE STEPS, rivals-route-park.js, 14 Dec 2026: the step 'lighter' is what lets a match board step its own
   look down while it misses 30 frames a second and back up as soon as it has room; the word all names every family,
   one the page could not tell too) */
function stepFor(list,family){return familyListed(list,family)||familyListed(list,'all')?'lighter':'';}
/* THE ADAPTIVE STEPS' DENSITY: a match board stepping down asks its surface for a share of the screen's density
   (GpuSurface.density), and the stage's backing store, with every canvas the board lays in it, is made at that density:
   the share of the screen's in quarter steps of a device pixel a CSS px (so a CSS px edge meets the grid at least every
   fourth px), never under 1, never at half the screen's or less (a picture drawn at half its size or less would take
   the smaller copy, D9) and never over the screen's. The browser shows the canvas at the screen's size, as a screen of
   that density draws it; the page's own numbers, text, cards and HUD are the page's, at the screen's density.
   THE LAST STEP, 1X (15 Dec 2026): a share that asks for 1x or less is 1x, whatever half the screen's is. It is the
   steps' last ('d3', rivals-route-park.js), for a board still under 30 at every other: the density today's canvases
   drew a phone that stalls at (PRESS_DPR, the owner's pick of 7 Dec), its pictures drawn at half their size or less
   from their smaller copies, as the browser drew them there (D9: the copies' bytes are the store's, in its budget). */
function densityOf(dpr,share){
  const d=Number(dpr)>0?Number(dpr):1,s=Number(share);
  if(!(s>0&&s<1))return d;
  if(d*s<=1)return d>1?1:d;
  let k=Math.max(1,Math.round(d*s*4)/4);
  while(k<=d/2)k+=0.25;
  return k<d?k:d;
}
/* The override that holds: a canvas one always; a GPU one only on a loopback host (local; the page's own host when
   not given) or where the server's switch already gives the GPU Surface. Off and kill win everywhere else.
   A LOOPBACK HOST IS A LAB'S OR A SUITE'S ONLY OVER http: OR https: (the final review, 13 Dec 2026). The iPhone
   app's own page is capacitor://localhost, every player's (native/hype-rivals/capacitor.config.ts; its view
   controller pins that host), so by the host alone each of them stood on a lab's page: a GPU override there would
   have held with the switch off and under the kill switch, the lab's scale too, and the test globals this module
   reads on a loopback host only would have been read there. So the page's own host is loopback only on a page
   served over http: or https:. scheme: the page's own when the host is; a host given with none is judged by its
   name alone (the suites' table of hosts). rivals.js matchRendererLoopback and the park module's loopbackPage say
   the same. */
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
/* Decided without asking the device anything: the answer, or null when the device must be asked. */
function decide(server,override,local){
  const o=overrideFor(server,override,local);
  if(o==='canvas')return {rend:'canvas',why:'override',scale:1,step:''};
  if(o)return null;
  const plan=serverPlan(server);
  if(!plan.gpu)return {rend:'canvas',why:plan.why,scale:1,step:''};
  return null;
}
/* The whole decision over what the device answered: caps = {webgl2, webgl1 (each true for the context the stage made:
   with failIfMajorPerformanceCaveat, or without it under an override or where the browser refused the caveat),
   software (the only WebGL is drawn on the CPU: the stage's context made without the caveat, or with webgl2 and webgl1
   false one the stage could not make), family, webgpu (navigator.gpu and a WebGPU renderer in this build)}. {rend, why, scale, step}: D17's two
   only where the switch gives the GPU Surface, the scale only for a GPU renderer. */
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
/* The lab's override: ?renderer=<canvas|gpu|webgl2|webgl1|webgpu> on the page, or hr_renderer in localStorage. A GPU
   one holds only where overrideFor lets it. */
function labOverride(){
  try{const v=new URLSearchParams(globalThis.location?.search||'').get('renderer');if(OVERRIDES.includes(v))return v;}catch(_){}
  try{const v=globalThis.localStorage?.getItem('hr_renderer');if(OVERRIDES.includes(v))return v;}catch(_){}
  return null;
}
/* The lab's scale for D17's phone round (100, 95, 90, 85, 75 compared blind): ?renderer_scale=<0.5 to 1> on the page
   or hr_renderer_scale in localStorage, on a loopback host only (local; the page's own host when not given). */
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
/* GPU family names are the capability report's (window.HypeRivalsGpu.family), so the server's lists and the frame
   report speak one language; without it every GPU is 'other', which no list names. */
function familyOf(renderer){
  try{const f=globalThis.HypeRivalsGpu?.family;if(typeof f==='function'){const v=f(renderer);if(typeof v==='string'&&v)return v;}}catch(_){}
  return 'other';
}
const MatchRenderer=Object.freeze({REND,WHY,OVERRIDES,decide,choose,overrideFor,loopbackHost,familyListed,scaleFor,stepFor,
  labOverride,labScale,familyOf,prefetch,fits,hold,memoryWarning});

/* ---- COLOURS ----
   A CSS colour as the 2D context would read it, premultiplied into four bytes (r, g, b, a in that order in memory).
   The browser parses it (a scratch context's fillStyle normalises any CSS colour to #rrggbb or rgba(...)), once per
   distinct string. A string the context refuses leaves the style as it was, as on a canvas. */
let SCRATCH_X=null;
function scratch(){
  if(!SCRATCH_X){const c=document.createElement('canvas');c.width=c.height=1;SCRATCH_X=c.getContext('2d');}
  return SCRATCH_X;
}
const COLOURS=new Map();
const COLOUR_CACHE_MAX=1024;
/* The colour the page shows behind the stage canvas, where no layer draws: today's canvases are transparent and show
   it there, and the stage's canvas is opaque (D1), so it clears to it. The background colours from the root up, nearest
   first, laid over each other until one is opaque, over the browser's white (a background image is not read: the
   game's screens put an opaque colour behind the board). Placement fault, 11 Dec: the stage cleared black in the one
   row of device pixels above the ground, where today's board shows the screen's colour. */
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
  /* the browser holds such a colour's alpha as a byte (0.0802 is 20 of 255) and serialises it rounded to two or three
     decimals (0.08): premultiplying by the decimals puts a channel up to half a level off in every draw, which a
     dozen translucent 'lighter' draws on one pixel add up (6 levels on the green of the flowers' rays) */
  a=Math.round(a*255)/255;
  hit={norm,r,g,b,a};
  if(COLOURS.size>=COLOUR_CACHE_MAX)COLOURS.delete(COLOURS.keys().next().value);
  COLOURS.set(key,hit);
  return hit;
}
/* premultiplied bytes as one little-endian uint32: r | g<<8 | b<<16 | a<<24 */
function packPremultiplied(c,alpha){
  const A=Math.max(0,Math.min(1,c.a*alpha));
  const r=Math.round(c.r*A),g=Math.round(c.g*A),b=Math.round(c.b*A),a=Math.round(255*A);
  return (r|(g<<8)|(b<<16)|(a<<24))>>>0;
}
function packAlpha(alpha){const a=Math.round(255*Math.max(0,Math.min(1,alpha)));return (a|(a<<8)|(a<<16)|(a<<24))>>>0;}

/* ---- OFF-SCREEN CANVASES (D4) ----
   A canvas the GPU Surface makes (Surface.offscreen) carries a version that every drawing call on its 2D context, and
   every resize, moves; its texture is uploaded again only when the version it was uploaded at is not the current one.
   A canvas made any other way has no version: strict, drawing it on a layer is unsupported (the ports make their
   canvases through the Surface); at runtime it is uploaded again once in every frame that draws it. */
const OFFSCREEN_VERSION=new WeakMap();
const MUTATORS=['clearRect','fillRect','strokeRect','fill','stroke','drawImage','putImageData','fillText','strokeText','reset','drawFocusIfNeeded'];
/* A PICTURE PAINTED AGAIN BEFORE IT WAS SHOWN (part b's over step, 12 Dec 2026). A 2D canvas copies a picture's
   pixels at the drawImage; a layer keeps the picture and the scene uploads it when the layer is next built, at the
   version it has by then, one texture a canvas. So a Surface canvas painted again while a layer's list still draws
   its earlier pixels would show the later ones there: in the same frame (a scratch canvas used twice), or in a list
   that stays on screen while another draws the canvas anew. The net, for a layer that asks for it (its context's
   `keep`: the effects' canvases, whose engine draws many small scratch pictures a frame): each Surface canvas such a
   layer draws remembers the lists that draw its pixels of the moment (noteDrawn, at the draw), and the first change
   to it after that (bumpVersion, before the change is made, a new size too) hands those lists a copy of the pixels
   they drew (keepDrawn; stats.kept counts the copies). The effects engine's scratch canvases go by the frame so
   that it never happens (rivals-route-fx.js viaCpu), and the suites hold the count at 0 where they play the effects.
   No other layer asks: the board's own layers paint a kept picture again and record their list again in the same
   task (the baked stills, the crew links' sheet), where a copy would be the picture's whole size spent on nothing
   (a baked still at 2x: 5 MB), and a kept picture let go is one no list draws any more. */
function bumpVersion(canvas){
  const v=OFFSCREEN_VERSION.get(canvas)||0,r=canvas.__hrDrawn;
  if(r)keepDrawn(canvas,r,v);
  OFFSCREEN_VERSION.set(canvas,v+1);
}
function drawnLive(r,v){const L=r.L;return r.v===v&&L.list===r.list&&L.n>0&&!L.surface.disposed;}
function noteDrawn(canvas,L){
  const v=OFFSCREEN_VERSION.get(canvas);
  if(v===undefined)return;
  let r=canvas.__hrDrawn;
  if(r&&r.L===L){
    if(r.list===L.list&&r.v===v)return;
    /* (this layer's own record, of a list or of pixels that are gone: it is the new one; the others' behind it are
       kept only while they still draw these pixels) */
    r.list=L.list;r.v=v;
    for(let p=r;p.next;){if(drawnLive(p.next,v))p=p.next;else p.next=p.next.next;}
    return;
  }
  let keep=null;
  for(;r;r=r.next)if(r.L!==L&&drawnLive(r,v))keep={L:r.L,list:r.list,v,next:keep};
  canvas.__hrDrawn={L,list:L.list,v,next:keep};
}
function keepDrawn(canvas,r,v){
  canvas.__hrDrawn=null;
  let copy=null;
  for(;r;r=r.next){
    if(!drawnLive(r,v))continue;
    const L=r.L;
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
  /* (the lists that draw its pixels of the moment: noteDrawn) */
  c.__hrDrawn=null;
  const proto=HTMLCanvasElement.prototype,wd=Object.getOwnPropertyDescriptor(proto,'width'),hd=Object.getOwnPropertyDescriptor(proto,'height');
  /* (the version moves before the size is set, while the canvas still holds what a list may draw: bumpVersion) */
  Object.defineProperty(c,'width',{configurable:true,get(){return wd.get.call(this);},set(v){bumpVersion(this);wd.set.call(this,v);}});
  Object.defineProperty(c,'height',{configurable:true,get(){return hd.get.call(this);},set(v){bumpVersion(this);hd.set.call(this,v);}});
  const getContext=proto.getContext;
  let asked=false;
  c.getContext=function(type,attrs){
    /* asked for first with willReadFrequently, the browser keeps its pixels in memory (the smaller copy, below) */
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

/* ---- THE CANVAS SURFACE ----
   Today's board, byte for byte: the module's own canvas answers its own 2D context. */
const CanvasSurface=Object.freeze({
  kind:'canvas',
  context(canvas,attrs){return canvas.getContext('2d',attrs);},
  offscreen(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;},
  band(){return null;},
  /* (no deck: today's canvases stand where they stand) */
  deckPath(){return '';},
  deck(){return '';},
  deckInfo(){return null;},
  /* no picture store on today's canvases: the module keeps its own decoded pictures, as it does today */
  sheet(){return null;},
  /* (nor a measured link: a module reading it on today's canvases does as it did before one was measured) */
  linkRate(){return 0;},
  /* (nor files kept for a board: nothing of the store is drawn here) */
  keep(){},
  /* (nor D10's frame copies: the module draws its own pictures) */
  frameCopies(){return null;},
  frameCopy(){return null;},
  /* a module animates its own canvases on today's board, so there is nothing more to move */
  animate(){return null;},
  release(){},
  /* (nor pictures held by parts: a 2D canvas draws from the module's own picture) */
  byParts(){},
  dispose(){},
  can(){return true;},
});

/* ---- THE PAINTER (D4) ----
   One per visible canvas of a module under the GPU Surface. The module's canvas element stays in the page as it was
   (its place, its size by style, its visibility and stacking are what the scene reads), but it never gets a context
   of its own: its width and height become the layer's, and getContext('2d') answers this Painter.
   A layer is redrawn whole (D4): a clearRect that covers the whole canvas, or a resize, starts a new display list,
   and every call after it appends to the list. A list that nothing appended to since the last render is drawn again
   as it was, so a layer that did not change costs no recording (D6). A clear of part of a layer is unsupported. */
const OP_STRIDE=25;
/* one op: 0 kind, 1 source index, 2-7 transform a b c d e f, 8-11 dest x y w h, 12-15 source x y w h, 16 alpha,
   17 colour (packed premultiplied), 18 composite, 19 flags (bit 0 smoothing, bits 1-2 smoothing quality; from bit 3 up,
   a picture draw's history, Levels.drawn), 20 clip
   index (into clips, -1 none), 21-24 bounds x0 y0 x1 y1 in layer pixels */
const K_IMAGE=1,K_FILL=2,K_SHAPE=3,K_TEXT=4;
/* What the vector side keeps of an op beside the 25 numbers above (xo, XS numbers an op): 0 its path's first point
   in the layer's points, 1 how many, 2 its first subpath, 3 how many, 4 the fill rule, 5 1 for a stroke, 6 line width,
   7 cap, 8 join, 9 miter limit, 10 its first dash, 11 how many, 12 the dash offset, 13 1 when the escape hatch draws
   it, 14 1 when its paint is a gradient the scene draws. For such ops 2-7 is the transform of the draw call. */
const XS=18;
/* the grid a canvas of the escape hatch starts on, in layer pixels (see Layer._hatch) */
const HATCH_GRID=16;
/* The programs a batch can ask for: a draw opts into a variant, and the plain picture path pays for none of them. */
const V_PLAIN=0,V_MASK=1,V_SOLID=2,V_GRAD=3,V_EDGESUM=4,V_NOCLIP=5,V_COPY=6;
/* Composite operations. The bounded ones (the first six) draw only where their source is, so a quad carries them
   with a blend state. The unbounded ones (source-in, source-out, destination-in, destination-atop, copy) change the
   whole layer inside the clip and the blend modes beyond Porter-Duff (multiply, screen, saturation...) have no blend
   state: a layer that uses one is drawn whole by the browser's own 2D context (Layer.exotic). */
const ALL_COMPOSITES=new Set(['source-over','lighter','destination-out','source-atop','destination-over','xor','source-in','source-out',
  'destination-in','destination-atop','copy','multiply','screen','overlay','darken','lighten','color-dodge','color-burn','hard-light',
  'soft-light','difference','exclusion','hue','saturation','color','luminosity']);
const COMPOSITE_NAMES=[...ALL_COMPOSITES];
const COMPOSITES=Object.freeze(Object.fromEntries(COMPOSITE_NAMES.map((name,i)=>[name,i])));
const BLEND_MODES=['normal','add','erase','hr-source-atop','hr-destination-over','hr-xor'];
const BLENDED=BLEND_MODES.length;
/* (destination-out: the one of them that can only take away) */
const COMP_OUT=COMPOSITES['destination-out'];
const COMP_LIGHTER=COMPOSITES['lighter'];
/* What this Painter draws, for GpuSurface.can(name): the names its unsupported count uses (stroke, fillText,
   fill(path), clip(path), clearRect(part)...) and the composite operations it carries. A board module asks before it
   moves a layer into the scene, so a layer whose calls the Painter cannot draw stays on today's canvases and the
   stacking holds. A port that teaches the Painter a kind adds its name here in the same change. Painter v2 draws
   paths, strokes, dashes, clips of any shape, gradients, text, shadows, filters, patterns and every composite
   operation (the last five through the browser's own 2D context, see PAINTER v2: VECTORS); what it still cannot is
   read pixels back (getImageData), put them (putImageData), hit-test a path, or use a Path2D it never saw made. */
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
/* Every field of a state (newState's), one by one. A dash list is never changed in place (setLineDash makes a new one
   and getLineDash answers a copy), so a saved state shares it. */
function copyState(to,from){
  to.a=from.a;to.b=from.b;to.c=from.c;to.d=from.d;to.e=from.e;to.f=from.f;to.alpha=from.alpha;to.op=from.op;to.smooth=from.smooth;
  to.quality=from.quality;to.fill=from.fill;to.fillC=from.fillC;to.fillG=from.fillG;to.stroke=from.stroke;to.strokeC=from.strokeC;
  to.strokeG=from.strokeG;to.lineWidth=from.lineWidth;to.lineCap=from.lineCap;to.lineJoin=from.lineJoin;to.miterLimit=from.miterLimit;
  to.dash=from.dash;to.dashOffset=from.dashOffset;to.shadowBlur=from.shadowBlur;to.shadowColor=from.shadowColor;
  to.shadowOffsetX=from.shadowOffsetX;to.shadowOffsetY=from.shadowOffsetY;to.font=from.font;to.textAlign=from.textAlign;
  to.textBaseline=from.textBaseline;to.direction=from.direction;to.filter=from.filter;to.clip=from.clip;
  return to;
}
/* what a clearRect of part of a layer is drawn with: everything out, inside the clip of the moment */
const CLEAR_ST={alpha:1,op:'destination-out',smooth:true,quality:'low',clip:null};
const IDENTITY=Object.freeze({a:1,b:0,c:0,d:1,e:0,f:0});
const HATCH_M={a:1,b:0,c:0,d:1,e:0,f:0};

/* Sutherland-Hodgman against one edge of a convex polygon. Vertices are runs of S numbers in a Float64Array, x and y
   first; the rest (picture and edge coordinates) are interpolated with them. */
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
/* A clip polygon is convex, its vertices clockwise in screen terms (y down), so the inside of edge a->b is where the
   cross product is non-negative. A polygon given the other way round is reversed when it is made. */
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
/* The frame of a parallelogram clip: its corner O, the inward unit normals of its two pairs of edges, its width and
   height across them and their slopes. Null for any other polygon (its edges are cut exactly, not softened). */
function clipFrame(p){
  const Ax=p[2]-p[0],Ay=p[3]-p[1],Bx=p[6]-p[0],By=p[7]-p[1];
  const Cx=p[4]-p[6],Cy=p[5]-p[7],Dx=p[4]-p[2],Dy=p[5]-p[3];
  const la=Math.hypot(Ax,Ay),lb=Math.hypot(Bx,By);
  if(!(la>0&&lb>0))return null;
  if(Math.abs(Ax-Cx)>1e-6*la||Math.abs(Ay-Cy)>1e-6*la||Math.abs(Bx-Dx)>1e-6*lb||Math.abs(By-Dy)>1e-6*lb)return null;
  /* n_s is across the edges along B (through O and through O + A), n_t across the edges along A */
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

/* Does this browser's own drawImage filter across the edge of a source rectangle into the rest of the picture (as the
   canvas specification asks, and Chromium does), or keep to the rectangle? Asked once a page, of a 2 by 1 picture
   whose left half is drawn four times wider: the last pixel of a filtering that crosses the edge is part white. The
   read waits for everything queued for the GPU (a canvas on the CPU would answer for the CPU's drawing, not the
   board's, D16), so a stepped start asks it in an idle period of its own before any board. */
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
/* The answer kept for this device (its browser's version and its GPU), so a page load after the first asks no read at
   all: Measurement's trace (11 Dec) found the read one idle task of a second on Home in the cloud lab, which pays there
   for every queued draw of the page; a phone drains as it goes, but a sync a page load is still one too many. What is
   kept is the answer and a 32-bit hash of what it was asked of (the user agent and the GPU's name), never the names
   themselves, so no GPU's full name is kept on the device either (the privacy page says the report sends its family
   only). A new browser version or another GPU asks again. */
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
/* THE GPU'S CORNER GRID, MEASURED (13 Dec 2026; A DRAW CUT AS THE GPU READS IT WHOLE needs it). A GPU puts a
   triangle's corners on a grid of its own before it fills it, and what a context says of that grid (SUBPIXEL_BITS)
   is a least, not the grid: the cloud's WebKit says a sixteenth of a pixel and reads a corner moved a thousandth
   of one otherwise, and the cloud's Chromium says a sixteenth and has one, a tie put on the even side. So the grid
   is measured, once a device, on the stage's own context before the engine has it (D8: no second context): one
   draw of GRID_N quads a way into a target of its own and one read. A quad's near edge is a part of a pixel
   further in than the last one's (a 2048th, from GRID_LEAD of them before a whole pixel), and it carries a number
   that runs from 0 at that edge to 1 at its far one; a pixel inside shows that number's fine part (times 256,
   the whole part left out), which moves 2.5 levels of 255 for each 2048th the GPU moves the edge and stays where
   the GPU does not. gridRead reads where it moved: nearly everywhere (a 512th or finer, or no grid at all for
   what a vertex carries) is GRID_FINE, and a draw is then cut where it lies; only at the middles between the
   points of a sixteenth, a 32nd, a 64th, a 128th or a 256th (a middle itself may fall either way) is that grid,
   both ways across and down alike; anything else (a GPU that rounds down, one whose answers waver, a fragment
   program without full precision) is 0, and the cells rule is then off on that device (Stage._packWant). The
   answer is kept as deviceBleeds keeps its own: with a 32-bit hash of the browser's version and the GPU's name, so
   a later page asks nothing. A context lost while asked keeps nothing, and that page lays its layers whole. */
const GRID_KEY='hr_gpu_grid',GRID_ASK=1,GRID_FINE=4096,GRID_N=145,GRID_LEAD=6,GRID_W=256,GRID_H=128;
let GPU_GRID=null;
/* (a number put on a grid of G parts of a pixel as the lab's GPU puts it: to the nearest, a tie to the even) */
function gridPut(x,G){const t=x*G,r=Math.round(t);return (r-t===0.5&&(r&1)===1?r-1:r)/G;}
/* (where sample j of a way is read in the target: 0 across, in cells 16 wide and 4 high, five to a row; 1 down, in
   cells 4 wide and 16 high, 29 to a row, right of the others) */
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
/* (the question itself, on a context nothing else is using: null where it could not be asked, a lost context) */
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
  /* the context as it was found: nothing bound, nothing of this left on it */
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
/* (the answer this page or this device already has; -1 where neither has one) */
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

/* ---- PAINTER v2: VECTORS (the Effects port, plan 6.6) ----
   Everything a 2D context draws that is not a picture or a solid rectangle: paths of any shape (lines, arcs, ellipses,
   curves, arcTo, roundRect, Path2D), filled or stroked (joins, caps, dashes), in a colour or a gradient, under a clip
   of any shape. How it is drawn:
   - A path is recorded as its calls arrive, as points: flattened in layer pixels under the transform of each call,
     which is what a canvas does.
   - Its coverage (the share of each pixel the shape covers, exact area) is rasterised here in script into one alpha
     picture, the coverage atlas, and the shape is one quad: paint (a colour, or a gradient's colours from a row of the
     gradient atlas) times coverage. No canvas call is made and nothing is uploaded but the rows of the atlas that
     changed, once a frame. A shape that stands still keeps its cell, so it is rasterised once.
   - A clip that is not a rectangle is coverage too: multiplied into a shape's own cell, or a cell of its own that a
     clipped picture reads through a second sampler (a program variant only such a draw pays for).
   - Text, shadows, filters, patterns and the gradients this section does not evaluate go through the escape hatch:
     that one draw is made by the browser's own 2D context into a small canvas and drawn as a picture (D4). A layer
     that uses a composite no blend state can express (the unbounded ones, multiply, saturation and the like) is drawn
     whole that way. */
const TAU=Math.PI*2;
/* how far a flattened curve may stray from the true one, in layer pixels (the rasteriser is exact for the polygon it
   is given, so this is the whole error of a curved edge) */
const PATH_TOL=0.02;
const C_MOVE=1,C_LINE=2,C_QUAD=3,C_CUBIC=4,C_ARCTO=5,C_ELLIPSE=6,C_RECT=7,C_RRECT=8,C_CLOSE=9,C_PATH2D=10,C_MATRIX=11;
const C_ARGS=Object.freeze([0,2,2,4,6,5,8,4,12,0,7,6]);
const SHAPE_NONE=0,SHAPE_RECT=1,SHAPE_RRECT=2,SHAPE_OTHER=3;
const RULE_NONZERO=0,RULE_EVENODD=1;
function growF64(a,need){if(need<=a.length)return a;const b=new Float64Array(Math.max(need,a.length*2));b.set(a);return b;}
function growI32(a,need){if(need<=a.length)return a;const b=new Int32Array(Math.max(need,a.length*2));b.set(a);return b;}
function growU8(a,need){if(need<=a.length)return a;const b=new Uint8Array(Math.max(need,a.length*2));b.set(a);return b;}
function finite4(a,b,c,d){return Number.isFinite(a)&&Number.isFinite(b)&&Number.isFinite(c)&&Number.isFinite(d);}
/* the largest stretch of a transform (its larger singular value): how many layer pixels one unit can become */
function maxScale(a,b,c,d){
  const p=a*a+b*b+c*c+d*d,q=a*d-b*c;
  return Math.sqrt(Math.max(0,(p+Math.sqrt(Math.max(0,p*p-4*q*q)))/2));
}
/* Blink's reading of an arc's two angles (what Chromium draws): the start in 0..2pi, the end moved with it; a sweep of
   2pi or more the way asked is the whole circumference; otherwise the arc from start to end the way asked. */
function arcSweep(a0,a1,ccw){
  let s=a0%TAU;if(s<0)s+=TAU;
  let e=a1+(s-a0);
  if(!ccw&&e-s>=TAU)e=s+TAU;
  else if(ccw&&s-e>=TAU)e=s-TAU;
  else if(!ccw&&s>e)e=s+(TAU-(s-e)%TAU);
  else if(ccw&&s<e)e=s-(TAU-(e-s)%TAU);
  return e-s;
}
/* How many chords an arc of this sweep takes at a radius of r layer pixels. */
function arcSteps(r,sweep){
  if(!(r>PATH_TOL))return 1;
  const half=Math.acos(Math.max(-1,1-PATH_TOL/r));
  return Math.max(1,Math.min(512,Math.ceil(Math.abs(sweep)/(2*half))));
}

/* A path as a 2D context holds it. Every method takes the Painter's state for the transform of that call. */
let PATH_GEN=0;
class PathData{
  constructor(){
    this.pts=new Float64Array(512);this.np=0;
    this.sub=new Int32Array(32);this.cl=new Uint8Array(32);this.ns=0;
    this.open=false;this.shape=SHAPE_NONE;this.rc=null;this.rr=null;
    this.x0=Infinity;this.y0=Infinity;this.x1=-Infinity;this.y1=-Infinity;
    this.gen=++PATH_GEN;
    /* where a layer's list already holds this very path (a fill and then a stroke of one path keep one copy) */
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
  /* The points of an arc of an ellipse (centre, radii, turned by rot, from a0 over sweep), after its first: under the
     transform, as chords. The points between its ends stand a hair outside the curve, so the polygon covers the
     same area as the true arc (chords alone would cut every edge pixel short).
     Cheaper recording (12 Dec): the transform is folded into the ellipse's two axes once, and the points between the
     ends turn the one before by the step (one cosine and sine a call, not one a point: an arc of a flower petal or a
     ring is a few hundred points); they stay within 1e-11 of a layer pixel of each angle's own cosine and sine, under
     the 1/256 of a pixel the cells' keys read. The last point is made as each point was before, so an arc ends exactly
     where it did. */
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
    /* a full turn that starts a subpath ends where it began: 2 says so to the stroker (see strokeOutline) */
    if(fresh&&Math.abs(sweep)>=TAU-1e-9)this.cl[this.ns-1]=2;
  }
  arcTo(s,x1,y1,x2,y2,r){
    if(!(finite4(x1,y1,x2,y2)&&Number.isFinite(r))||r<0)return;
    this.shape=SHAPE_OTHER;
    const X1=s.a*x1+s.c*y1+s.e,Y1=s.b*x1+s.d*y1+s.f;
    if(!this.open){this._start(X1,Y1);return;}
    /* the point the path is at, in the units of this call */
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
    /* the centre: r from the first tangent point, on the side the second leg is on */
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
  /* R: the eight radii cornerRadii answers (it is changed here) */
  roundRect(s,x,y,w,h,R){
    if(!finite4(x,y,w,h)||!R)return;
    /* a negative width or height turns the rectangle over, and its corners with it */
    if(w<0){x+=w;w=-w;let t=R[0];R[0]=R[2];R[2]=t;t=R[1];R[1]=R[3];R[3]=t;t=R[6];R[6]=R[4];R[4]=t;t=R[7];R[7]=R[5];R[5]=t;}
    if(h<0){y+=h;h=-h;let t=R[0];R[0]=R[6];R[6]=t;t=R[1];R[1]=R[7];R[7]=t;t=R[2];R[2]=R[4];R[4]=t;t=R[3];R[3]=R[5];R[5]=t;}
    /* radii that do not fit are scaled down together */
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
    /* clockwise from the end of the upper left corner on the top edge (the spec's start), or from the lower end of the
       left edge where this engine's canvas starts there (RRECT_FROM_LEFT); a dash is the only thing that shows it */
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
  /* The calls noted beside a Path2D (PATH2D), made under one transform (the fill's, the stroke's or the clip's). */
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
          /* addPath: another seen path under a matrix of its own */
          const m={a:s.a*v[i+2]+s.c*v[i+3],b:s.b*v[i+2]+s.d*v[i+3],c:s.a*v[i+4]+s.c*v[i+5],d:s.b*v[i+4]+s.d*v[i+5],
            e:s.a*v[i+6]+s.c*v[i+7]+s.e,f:s.b*v[i+6]+s.d*v[i+7]+s.f};
          this.play(m,log.subs[v[i+1]]);break;
        }
      }
      i+=1+C_ARGS[code];
    }
    this.shape=SHAPE_OTHER;
  }
  /* The path as one rectangle and nothing else (its four corners in layer pixels), or null. */
  oneRect(){return this.shape===SHAPE_RECT?this.rc:null;}
  /* The path as one roundRect and nothing else: {x, y, w, h, r (one radius for every corner, -1 when they differ),
     a..f (the transform it was added under)}, or null. */
  oneRoundRect(){return this.shape===SHAPE_RRECT?this.rr:null;}
}
/* The four corner radii of a roundRect as eight numbers (top left x y, top right, bottom right, bottom left) in
   RADII, from a number, a point, or a list of one to four of either; null for what a canvas refuses. */
const RADII=new Float64Array(8);
/* Where this engine's canvas starts the outline of a roundRect, which only a dashed stroke shows. Chromium starts where
   the spec says, at the end of the upper left corner on the top edge; Playwright's WebKit 27.2 (WebKit on Skia) starts
   at the lower end of the left edge and goes clockwise from there (the Effects thread's dash probe, 11 Dec 2026: every
   dash of a roundRect 4.5 units later along its top; rect, arcTo and lines dash alike in both). What Safari on an
   iPhone does is asked the same way, never assumed: a dash two units long at the start of an outline on a small
   canvas of the page's own, once, at the first GPU Surface. Any other answer keeps the spec's start. */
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
    /* the spec's start (12, 4) dashes right to (14, 4); the left edge's lower end (4, 28) dashes up to (4, 26) */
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

/* ---- Path2D ----
   A Path2D is the browser's own object and tells nobody what is in it. Once a GPU Surface exists on the page, the
   calls made on a Path2D are noted beside it as they are made (the object itself is untouched and works on every real
   context as before), so a Painter can fill or stroke it like a path of its own. A Path2D this did not see being
   built (made before, or from SVG path data) has no notes: the escape hatch draws it, with the object itself. */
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
        /* the other path as it is now: a copy of its notes */
        const copy={v:sub.v.slice(0,sub.n),n:sub.n,subs:sub.subs.slice()};
        if(log.n+8>log.v.length)log.v=growF64(log.v,log.n+8);
        const v=log.v,k=log.n;v[k]=C_PATH2D;v[k+1]=log.subs.length;log.subs.push(copy);
        v[k+2]=Number(m?.a??m?.m11??1);v[k+3]=Number(m?.b??m?.m12??0);v[k+4]=Number(m?.c??m?.m21??0);v[k+5]=Number(m?.d??m?.m22??1);
        v[k+6]=Number(m?.e??m?.m41??0);v[k+7]=Number(m?.f??m?.m42??0);log.n=k+8;
      }
    }
    return addPath.apply(this,arguments);
  };
  /* a path made empty is known from its first call on; one made from another seen path starts with its notes */
  const Seen=function Path2D(from){
    const p=from===undefined?new Native():new Native(from);
    if(from===undefined)PATH2D.set(p,{v:new Float64Array(64),n:0,subs:[]});
    else{const src=from&&typeof from==='object'?PATH2D.get(from):null;if(src)PATH2D.set(p,{v:src.v.slice(),n:src.n,subs:src.subs.slice()});}
    return p;
  };
  Seen.prototype=proto;
  try{Object.defineProperty(proto,'constructor',{value:Seen,configurable:true,writable:true});globalThis.Path2D=Seen;}catch(_){}
}

/* strokeRect as calls: one rectangle under one transform. The browser's own context is given strokeRect itself
   (rect: true), which it does not draw quite as it strokes a path of one rectangle. */
const RECT_CALLS={v:new Float64Array([C_MATRIX,1,0,0,1,0,0,C_RECT,0,0,0,0]),n:12,rect:true,snapL:null,snapList:-1,snapN:-1,snapAt:0};
/* The calls that built a path, made again on a real context, each under the transform it was made under (M: where
   the layer's pixels go on that context). The browser draws what its own calls built, and that is not always what
   the same outline as a polygon gives: a full circle's edge and a circle's shadow are drawn by rules of their own.
   It also keeps those rules only while the transform is left alone between the path's calls and the draw (a
   transform set again, even to the same numbers, turns the circle into a plain outline), so the context is told a
   transform only when it differs from the one it has: ta..tf on entry, and again when this returns. */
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

/* ---- STROKES ----
   The outline of a stroked path, as closed polygons the rasteriser fills (non-zero): what a pen of the line's width
   covers, swept along each subpath in the units of the stroke call, with its joins and caps, then put through that
   call's transform. The inside of a join meets where the two edges cross when both legs are long enough, and passes
   through the corner itself otherwise, as Skia's stroker does. Nothing here is made per call: SK holds the outline. */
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
/* an arc of the pen about (cx, cy) from angle a0 over sweep, its two ends left to the caller */
function skFan(cx,cy,a0,sweep){
  const h=SK.h,n=arcSteps(h*SK.scale,sweep),step=sweep/n;
  const g=n>1&&Math.abs(step)>1e-9?h*Math.sqrt(Math.abs(step)/Math.abs(Math.sin(step))):h;
  for(let i=1;i<n;i++){const t=a0+step*i;skPut(cx+g*Math.cos(t),cy+g*Math.sin(t));}
}
/* the join at a vertex, on the side the outline is walking (sign 1: the side of the normals, walking forwards; -1: the
   other side, walking back), from the normal of the leg it leaves (n0, length l0) to the normal of the leg it takes.
   The vertex is point i of U, the legs are a and b of N (their normals and lengths, three numbers each): the join
   reads its eight numbers by their places. Handed over one by one they were each made a heap number first, in the
   caller, at every join (the Android worst case, 13 Dec 2026: one worst case match of the lab, 28 s of the page's
   time, read 118 MB of them from skPen, 128 KB a frame in steady play, the largest single maker of garbage on the
   board; 15 MB with this. The numbers and their arithmetic are the same). */
function skJoin(U,i,N,a,b,sign){
  const vx=U[2*i],vy=U[2*i+1],n0x=N[3*a],n0y=N[3*a+1],l0=N[3*a+2],n1x=N[3*b],n1y=N[3*b+1],l1=N[3*b+2];
  const h=SK.h,cross=n0x*n1y-n0y*n1x,dot=n0x*n1x+n0y*n1y;
  const ax=vx+sign*h*n0x,ay=vy+sign*h*n0y,bx=vx+sign*h*n1x,by=vy+sign*h*n1y;
  if(Math.abs(cross)<1e-9&&dot>0){skPut(ax,ay);return;}
  if(cross>0){
    /* the inside of the turn */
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
/* the cap at an end: from the point's offset along n to its offset against n, around the way d points. The end is
   point i of U; n is leg `leg`'s normal times sign (1 at a line's last point, -1 at its first), and d is n turned a
   quarter (ny, -nx): read by their places, as skJoin's. */
function skCap(U,i,N,leg,sign){
  const px=U[2*i],py=U[2*i+1],nx=sign*N[3*leg],ny=sign*N[3*leg+1],dx=ny,dy=-nx;
  const h=SK.h;
  skPut(px+h*nx,py+h*ny);
  if(SK.cap===CAP_SQUARE){skPut(px+h*nx+h*dx,py+h*ny+h*dy);skPut(px-h*nx+h*dx,py-h*ny+h*dy);}
  else if(SK.cap===CAP_ROUND)skFan(px,py,Math.atan2(ny,nx),nx*dy-ny*dx>=0?Math.PI:-Math.PI);
  skPut(px-h*nx,py-h*ny);
}
/* one polyline of n points in U (the stroke's units), closed or open, into contours */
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
/* pts: points in layer pixels, np of them from index base; sub: where each of the ns subpaths starts, counted from
   base; cl: which are closed; (a..f): the transform of the stroke call; dash: numbers from dash0, dashN of them.
   The answer is SK: pts, np, sub (from 0), ns, and the outline's bounds x0 y0 x1 y1. */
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
    /* into the stroke's units, a point that repeats the one before it left out */
    let n=0;
    for(let i=first;i<end;i++){
      const LX=pts[2*(base+i)]-e,LY=pts[2*(base+i)+1]-f,x=ia*LX+ic*LY,y=ib*LX+id*LY;
      if(n>0&&Math.abs(x-U[2*n-2])<1e-9&&Math.abs(y-U[2*n-1])<1e-9)continue;
      U[2*n]=x;U[2*n+1]=y;n++;
    }
    let closed=cl[sub0+si]===1;
    const same=n>1&&Math.abs(U[0]-U[2*n-2])<1e-9&&Math.abs(U[1]-U[2*n-1])<1e-9;
    /* An open line that ends where it began, running on in the direction it set out in (a full turn of an arc, a
       loop of curves): the browser's two butt ends meet along one line there and leave no gap. Chords' ends would
       not (each is square to its own chord, so they open a notch on the outside), so such a line is stroked as a
       closed one. A corner at the meeting point (a polygon drawn back to its start) keeps its two ends, and its
       notch, as on a canvas. */
    if(!closed&&same&&n>2){
      const ax=U[2]-U[0],ay=U[3]-U[1],bx=U[2*n-2]-U[2*n-4],by=U[2*n-1]-U[2*n-3],la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);
      if(la>0&&lb>0){const cos=(ax*bx+ay*by)/(la*lb);if(cl[sub0+si]===2?cos>0:cos>=0.985)closed=true;}
    }
    if(closed&&same)n--;
    if(n===1){
      /* a subpath with no length: a dot where a cap gives it one, only if a line was asked for at all */
      if(count>1||closed)skPen(U,1,false);
      continue;
    }
    if(n===2)closed=false;
    if(!dashed){skPen(U,n,closed);continue;}
    /* dashes: the pattern walked along the subpath from its offset, each dash a polyline of its own */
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

/* ---- COVERAGE ----
   The share of each pixel of a w by h cell that closed polygons cover, exactly (signed area, summed along each row),
   as bytes: 255 a pixel wholly inside. Non-zero: where contours of one direction overlap the sum passes 1 and is held
   there; even-odd folds it. */
let COV_ACC=new Float32Array(4096);
function covBegin(w,h){
  const need=(w+2)*h+2;
  if(need>COV_ACC.length)COV_ACC=new Float32Array(Math.max(need,COV_ACC.length*2));
  else COV_ACC.fill(0,0,need);
  COV_MK=null;
  return COV_ACC;
}
/* A large cell's accumulator (MaskAtlas._edges). Most of a large shape is inside it or outside it, far from any edge:
   the accumulator is written only where an edge passes, and only there need it be summed. It is kept all zero between
   two cells (whoever sums a run of it empties it), so a cell costs nothing for the pixels no edge crosses, and each
   piece of an edge marks the tiles (TILE pixels wide, a band of BAND rows high) it wrote in. Eight wide: beside a
   thin edge a tile's row is summed for nothing, and at 2x eight cut the pixels summed in Grand Parade by a fifth and
   its coverage time by a quarter against sixteen (eight by eight costs more than it saves). */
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
/* the accumulator's sum at a pixel as that pixel's byte of coverage (covEnd's own arithmetic) */
function covByte(acc,odd){
  let v=acc<0?-acc:acc;
  if(odd){v-=2*Math.floor(v/2);if(v>1)v=2-v;}
  else if(v>1)v=1;
  return (v*255+0.5)|0;
}
/* one piece of an edge inside one row, x from xa to xb (xa <= xb, both inside 0..w), its signed height d: the three
   stand in COV_S, and an edge's two ends in COV_L (x0, y0, x1, y1). Handed over as arguments they were each made a
   heap number first, at every piece of every edge (the Android worst case, 13 Dec 2026: in one worst case match of
   the lab covLine read 78 MB of garbage and covPolys 46; 36 MB and under 4 with this); a 64-bit float array holds
   the same numbers. */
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
        /* the tiles this piece writes in: from the pixel it starts in to the one after the pixel it ends in */
        const i0=xa<0?0:Math.floor(xa);
        let i1=Math.ceil(xb>w?w:xb);
        if(i1<i0+1)i1=i0+1;
        for(let m=(y>>BAND_SHIFT)*COV_COLS,c=i0>>TILE_SHIFT,e=i1>>TILE_SHIFT;c<=e;c++)MK[m+c]=1;
      }
      if(xa>=0&&xb<=w){COV_S[0]=xa;COV_S[1]=xb;COV_S[2]=d;covSpan(A,row);}
      else{
        /* the piece left of the cell covers everything to its right; the piece right of it covers nothing in it */
        const len=xb-xa,tl=xa<0?-xa/len:0,tr=xb>w?(xb-w)/len:0;
        if(tl>0)A[row]+=d*tl;
        const mid=1-tl-tr;
        if(mid>0){COV_S[0]=xa<0?0:xa;COV_S[1]=xb>w?w:xb;COV_S[2]=d*mid;covSpan(A,row);}
      }
    }
    x=xn;
  }
}
/* closed polygons (np points from base, ns subpaths whose starts count from base) into the accumulator, moved by
   (-ox, -oy) */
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
/* the accumulator as bytes into out: the cell's first byte at oi, a row of the picture stride bytes, a pixel step
   bytes (all written alike) */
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
/* A shape's identity for the cache of cells: two 32-bit sums of whole numbers, as one number of 53 bits. */
let HASH_A=0,HASH_B=0;
function hashStart(seed){HASH_A=(0x811c9dc5^seed)|0;HASH_B=(0x9e3779b9+Math.imul(seed,31))|0;}
function hashInt(v){
  v|=0;
  HASH_A=Math.imul(HASH_A^v,0x01000193);
  HASH_B=Math.imul((HASH_B^(HASH_B>>>15))+v,0x85ebca6b);
}
function hashNum(v){hashInt(Math.round(v*256));}
/* hashNum on n pairs of numbers from P[at], less ox and oy: the very sums hashNum makes, one by one, with the two sums
   held in locals over the loop (cheaper recording, 12 Dec: 2.6 against 11.2 ns a number in Chromium 158; the keys are
   the same) */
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

/* ---- GRADIENTS ----
   createLinearGradient and createRadialGradient answer the browser's own CanvasGradient (made by the scratch context:
   a gradient belongs to no canvas), so the module's addColorStop calls and a replay on a real context work as ever.
   What it was made of is noted beside it, as the stops are added, so the scene can draw it: its colours along the
   gradient as one row of the gradient atlas (interpolated the way a canvas does, not premultiplied, then
   premultiplied), read by the gradient program at each fragment's place along the line or out from the centre.
   Linear gradients and radial ones about one centre are drawn so; any other gradient goes through the escape hatch. */
const GRAD_LINEAR=1,GRAD_RADIAL=2,GRAD_OTHER=0;
const GRAD_W=512,GRAD_ROWS=128;
const GRADS=new WeakMap();
let GRADS_WATCHED=false;
function watchGradients(){
  if(GRADS_WATCHED)return;GRADS_WATCHED=true;
  const proto=globalThis.CanvasGradient?.prototype,add=proto?.addColorStop;
  if(typeof add!=='function')return;
  proto.addColorStop=function(offset,colour){
    /* first the browser's own, which throws what a canvas throws */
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
/* 1: the scene draws it; 0: the escape hatch; -1: it paints nothing (a canvas draws nothing with a gradient of no
   length) */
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
    /* its bytes are the store's to count (see MaskAtlas.say) */
    const say=()=>stage.textures?.account?.('gradient',GRAD_W*GRAD_ROWS*4);
    say();stage.onRestored.add(say);
  }
  settle(){if(!this.overflow)return;this.cache.clear();this.n=0;this.epoch++;this.overflow=false;}
  /* the row that holds this gradient's colours; -1 when the atlas is full (overflow is set: the Stage empties it and
     builds again) */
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
      /* the stops in order of their offsets, those of one offset in the order they were added */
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
/* A gradient at a vertex: GP holds the draw's transform inverted and the gradient's own numbers; gradVertex writes
   the four numbers the gradient program reads (how far along a linear gradient, the row, and the place of the fragment
   about a radial gradient's centre in units of its radii's difference). */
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

/* ---- CLIPS OF ANY SHAPE ----
   A clip that is not one rectangle is makeClip's object for the whole-pixel rectangle around it, with mask: its own
   shape (points in layer pixels), its rule and the clip it was made inside. Its coverage, its parents' multiplied in,
   is one cell of the coverage atlas. A layer keeps the masks it made by what they are, so the same clip made again
   in the next frame is the same object and keeps its cell. */
/* A clip's own identity, kept on it. makeMask and MaskAtlas.shape ask for it in the middle of their own sums, so
   the sum they had is put back: without that, a clip made fresh each frame (a rectangle under a transform) wiped the
   points summed before it, and a mask of the same bounds made in a later frame took the first one's shape and cell. */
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
/* Is a clip one the shader's strips draw (none, or a rectangle under any transform), or one whose coverage is a
   cell (a mask, or a polygon that is no rectangle)? */
function clipIsCell(c){return !!c&&(c.mask!==undefined||!c.frame)&&c.n>=3&&c.x1>c.x0&&c.y1>c.y0;}

/* ---- THE COVERAGE ATLAS ----
   One picture of coverage for the page: a byte a pixel (one channel on WebGL 2, the same byte in four on WebGL 1).
   Cells are packed in rows with a pixel of nothing between them and are never freed one by one: when the picture is
   full it is emptied (and made larger when one frame alone does not fit), and every layer that reads it builds its
   figures again. Rows that changed are uploaded once a frame. cells: six whole numbers a cell (its place in the
   atlas and its size).
   A shape's or a clip's coverage is a FIGURE: a list of parts, each a rectangle of whole layer pixels counted from
   the figure's corner (parts: seven whole numbers a part: x, y, w, h, then either the place in the atlas of the
   part's own bytes and -1, or two zeros and the one value of coverage the whole rectangle has). A figure of at most
   CELL_WHOLE pixels is one part, a cell rasterised whole. A larger one keeps bytes only where an edge passes (strips
   of marked tiles, see covBeginEdges) and is a rectangle of one value everywhere else, so the script's work, the
   atlas's room and the upload follow the length of a shape's outline, not its area (a clip of the board's size was
   1.3 million bytes at 2x, rasterised, kept and uploaded, for some thousands of edge pixels). The bytes are the
   whole cell's own: the same sums in the same order, the runs where nothing is added skipped (the fixtures put
   figures together again and compare them byte for byte with the cell rasterised whole).
   A rectangle of one value reads the RAMP, three rows of the atlas that hold every value once (the middle one is
   read).
   A fragment is drawn where its layer pixel stands and reads that pixel's byte, but the read is a linear one: by
   the last bits of its place it takes in a little of the texel beside, and under a layer stretched by a pixel
   more of it. Beside a part's border stands another part's pixel, which the atlas does not hold there, so every
   part with bytes of its own that is not a whole figure has a RING: its border's bytes again, one pixel out on
   every side (part value -2; -1 is a cell with nothing round it, which is right for a whole figure: outside its
   bounds a shape covers nothing). At the screen's density a read lands on its texel's centre and the ring changes
   no pixel (the lines of one level that figures show against whole cells run along a clip's straight edges, where
   a constant share times a constant colour sits on a rounding boundary); it is there for a layer drawn stretched,
   which would read the pixel of nothing between cells along every border.
   Under D17's smaller pass a fragment reads a blend of the layer pixels it spans, two or more across, which no
   ring of one pixel answers: a stage whose backing store is scaled down keeps every figure whole (whole). */
const ATLAS_START=1024,CELL_INTS=6,CELL_NONE=-2;
/* past this many parts or figures since the atlas was emptied, the next time it is full it is emptied, not freed
   (their lists only grow while the atlas is not emptied) */
const PARTS_KEEP=1<<18,FIGS_KEEP=1<<16;
const CELL_WHOLE=4096,WHOLE_ROWS=64,STRIP_ROWS=64,PART_INTS=7,FLAT_BACK=48;
/* Small shapes summed on the GPU (V_EDGESUM): a shape that would be a whole cell (CELL_WHOLE, WHOLE_ROWS) with at
   most EDGESUM_MAX edges, filled or stroked in a colour, with no clip of a shape over it, is not rasterised in script:
   its edges go to the layer's own table (a float texture EDGE_W edges wide, four numbers an edge) and the program
   sums, for each pixel, the area every edge sweeps in it, which is the script's own sum solved edge by edge, so any
   polygon (convex or not, one contour or several, either fill rule) gives the bytes the atlas would hold. The table
   costs nothing to hash, place or upload as a cell would. EDGESUM_FORCE (the suites): '' as the device answers,
   'off' as a device that cannot (WebGL 1, or a fragment program short of full precision), 'small' small shapes only
   (a big one the atlas's, not in bands).
   The program reads its table through a highp sampler (EDGESUM_HEAD). A sampler's precision is lowp unless said
   (GLSL ES), and a device that keeps to it reads a float texture at half precision: WebKit does (12 Dec 2026, Linux:
   39.123456 read as 39.09375, and a rounded rectangle's corner pixel 9 levels from the atlas's), and a phone's GPU
   may. The other programs read 8-bit textures (pictures and the atlases) and keep the default. */
const EDGESUM_MAX=64,EDGE_W=256;
/* a quad's cell size, one number: its width plus CELL_PACK times its height, exact in a float's 24 bits while both are
   under CELL_PACK (a wider or taller shape is the atlas's) */
const CELL_PACK=4096;
let EDGESUM_FORCE='';
/* a shelf of the coverage atlas: its first row, its height, the first column still free, its state */
const SHELF_INTS=4,SHELF_FREE=0,SHELF_USED=1,SHELF_PINNED=2,SHELF_GONE=3;
/* the height of the shelf a cell of h rows goes on: its rows and a row of margin above and below, rounded up to 4
   rows up to 80 (a strip of 64 rows takes 68), to 16 past that, to 64 past 512, so cells of nearly one height share
   shelves and little of a shelf is lost */
function shelfClass(h){const H=h+2;return H<=80?(H+3)&~3:H<=512?(H+15)&~15:(H+63)&~63;}
/* a run of marked tiles is cut at this many, so a strip and its ring fit the atlas at its first size twice over */
const RUN_TILES=30;
const MASK_ONE=new Float32Array(2);
let EDGE_RUNS=new Int32Array(3*256),EDGE_STRIPS=new Int32Array(4*128),EDGE_AT=new Int32Array(2*128),EDGE_FROM=new Int32Array(128);
let EDGE_GAPS=new Uint8Array(BAND*64),FOLD_PARTS=new Int32Array(PART_INTS*256),FOLD_BYTES=new Uint8Array(4096);
const CUTS_X=new Float64Array(6),CUTS_Y=new Float64Array(6);
/* where an axis-aligned rectangle's share of a pixel changes along one axis, inside a..b: the cuts (a first, b last) */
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
    /* the shelves (SHELF_INTS each; ns of them, some gone), the shelf of each row, the open shelf of each height
       class, the rows below which there are shelves; one bit a shelf for what the layers read (Layer.shelfMarks) */
    this.shelves=new Int32Array(SHELF_INTS*256);this.ns=0;this.rows=null;this.open=null;this.top=0;
    this.markWords=0;this.live=null;
    /* while a frame is built: the shelves cells went to since the last pass (their figures may not be drawn yet),
       the clips' figures the shape being made reads, and whether this pass has freed shelves already */
    this.fresh=null;this.held=[];this.tried=false;
    /* gen: changes whenever a figure may have lost its bytes (emptied, freed); memo: the clips' own note of their
       figure holds while it stays; misses: cells that found no room (a layer that met one builds again) */
    this.gen=0;this.memo=0;this.misses=0;
    this.max=Math.min(4096,stage.gl.getParameter(stage.gl.MAX_TEXTURE_SIZE)|0||2048);
    this.rasters=0;this.pixels=0;this.hits=0;this.resets=0;this.frees=0;
    this._make(ATLAS_START,ATLAS_START);
    stage.onRestored.add(()=>this.say());
  }
  /* What the atlas holds in graphics memory is said to the store, which counts everything the page holds there
     (its total, its peak, its budget): one absolute number under one name, again whenever it changes and after a
     restored context (the store forgets what it was told at the loss). One byte a pixel on WebGL 2, four on
     WebGL 1. A store without that call (before the reader's change) is not told, and Stage.report adds the
     bytes itself. */
  say(){this.stage.textures?.account?.('coverage',this.w*this.h*this.step);}
  /* (the atlas before it, when there was one, is the stage's to destroy once no shader reads it: Stage._render).
     Read with linear filtering: a cell sits on whole layer pixels, so at the screen's own density a fragment reads
     exactly its texel (measured: the same pixels as nearest), and under D17's smaller pass it reads a blend of the
     layer pixels it spans instead of one of them. */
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
    /* what a draw with no mask reads: the middle of a block of full coverage */
    const c=this.alloc(3,3),ax=this.cells[c*CELL_INTS],ay=this.cells[c*CELL_INTS+1],st=this.step;
    for(let y=0;y<3;y++)this.data.fill(255,((ay+y)*this.w+ax)*st,((ay+y)*this.w+ax+3)*st);
    MASK_ONE[0]=(ax+1.5)/this.w;MASK_ONE[1]=(ay+1.5)/this.h;
    /* the ramp: every value of coverage once, three rows of it (a rectangle of one value reads the middle of its
       pixel in the middle row, so nothing but its value is ever above or below what it reads) */
    const r=this.alloc(256,3);
    this.rx=this.cells[r*CELL_INTS];this.ry=this.cells[r*CELL_INTS+1]+1;
    for(let y=this.ry-1;y<=this.ry+1;y++)for(let v=0;v<256;v++)this.data.fill(v,(y*this.w+this.rx+v)*st,(y*this.w+this.rx+v+1)*st);
    /* their shelf is never freed */
    for(let s=0;s<this.ns;s++)this.shelves[s*SHELF_INTS+3]=SHELF_PINNED;
  }
  /* After a pass that ended with no room (alloc has freed once in the pass already). The first time in a frame, the
     shelves no layer reads now are freed (no layer builds again but the ones that found no room); when none is, or
     the figures' lists have grown long, or it is
     the second time, the atlas is emptied (every layer that reads it builds again), and made larger when it was
     already empty for this frame. `again`: a number of the frame's builds after the first, or a boolean. */
  settle(again){
    this.fresh.fill(0);this.held.length=0;this.tried=false;
    if(!this.overflow)return;
    if(!again&&this.np<PARTS_KEEP&&this.nf<FIGS_KEEP&&this._free()){this.overflow=false;this.needW=0;this.needH=0;return;}
    again=again>1||again===true;
    /* larger: as wide and as tall as the widest and the tallest cell asked for need, and the second time taller
       (shelves run the atlas's width: more of them is more height), or wider once as tall as wide */
    let w=this.w,h=this.h;
    while(this.needW+2>w&&w<this.max)w*=2;
    while(shelfClass(this.needH)>h&&h<this.max)h*=2;
    if(again&&w===this.w&&h===this.h){if(h<this.max&&h<=w)h*=2;else if(w<this.max)w*=2;else if(h<this.max)h*=2;}
    if(w!==this.w||h!==this.h)this._make(w,h);else this._clear(true);
  }
  /* Room for a cell of w by h with a pixel of margin all round: on the open shelf of its height class, else on a
     freed shelf (the lowest that holds it, cut to the class), else on a new one, else on any shelf with room. The
     cell's corner is in cells[c] (read at once: the slots are reused). -1: no room (overflow is set). */
  alloc(w,h){
    if(w>this.needW)this.needW=w;if(h>this.needH)this.needH=h;
    const H=shelfClass(h),S=this.shelves,F=this.fresh;
    let s=w+2>this.w||H>this.h?-1:this.open[H>>2];
    /* a shelf takes cells only in the frame (the pass) it was opened or last given one: a moving layer's cells of one
       frame share shelves, and a shelf of an earlier frame holds only cells of that frame, so it is freed whole once
       no layer reads it (cells of many frames on one shelf kept it, and the room of the old ones, until the atlas was
       emptied) */
    if(s>=0&&!(F[s>>5]&(1<<(s&31))))s=-1;
    if(s<0||S[s*SHELF_INTS+2]+w+2>this.w)s=w+2>this.w||H>this.h?-1:this._shelf(H,w);
    /* full: once a pass, the shelves no layer reads are freed at once (the layer being built goes on, and no other
       builds again), rather than after the pass, when the cells that found no room have to be made again */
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
    /* a shelf in use with room, at most a quarter taller, given cells in this pass: cells of nearby heights share one
       (a frame of shapes of many sizes opens a few shelves, not one a size) */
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
        /* the rest of a taller freed shelf stays free */
        const r=this._record();S=this.shelves;k=best*SHELF_INTS;
        const q=r*SHELF_INTS;S[q]=S[k]+H;S[q+1]=S[k+1]-H;S[q+2]=0;S[q+3]=SHELF_FREE;
        this.rows.fill(r,S[q],S[q]+S[q+1]);
        S[k+1]=H;
      }
      S[k+2]=0;S[k+3]=SHELF_USED;
      this.rows.fill(best,S[k],S[k]+H);
      /* its margins as the bytes say (zero): the GPU's copy may still hold what an earlier shelf put there */
      this._dirty(S[k],S[k]+H);
      this.open[H>>2]=best;
      return best;
    }
    /* any shelf with room that is tall enough, the lowest; else the last shelf, made taller where the atlas has
       the rows (so a few tall cells of other heights still go side by side) */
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
  /* a shelf's slot: a gone one again, or a new one */
  _record(){
    const S=this.shelves;
    for(let s=0;s<this.ns;s++)if(S[s*SHELF_INTS+3]===SHELF_GONE)return s;
    if((this.ns+1)*SHELF_INTS>S.length)this.shelves=growI32(S,(this.ns+1)*SHELF_INTS);
    return this.ns++;
  }
  /* Frees every shelf no layer on the page reads (what each layer's last build drew from, Layer.shelfMarks; a layer
     built for an earlier atlas reads nothing of it). A layer whose canvas left the page holds nothing: it is not
     drawn, and one that read a freed shelf builds again before it is drawn or read. The bytes are zeroed, a figure
     with bytes there is forgotten (made again when drawn), and free shelves side by side become one. False: none
     was freed. */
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
    /* no class keeps a freed shelf open (one made taller is open under the height it had too) */
    const O=this.open;
    for(let i=0;i<O.length;i++)if(O[i]>=0&&S[O[i]*SHELF_INTS+3]===SHELF_FREE)O[i]=-1;
    for(const [key,f] of this.cache){
      if(f<0)continue;
      for(let q=F[2*f]*PART_INTS,e=q+F[2*f+1]*PART_INTS;q<e;q+=PART_INTS)
        if(P[q+6]<0&&S[R[P[q+5]]*SHELF_INTS+3]===SHELF_FREE){this.cache.delete(key);break;}
    }
    /* free shelves side by side as one (by their first rows); free ones at the top give their rows back */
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
  /* rows y0..y1 changed: uploaded at the next flush, in as few runs of rows as they make */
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
  /* ---- figures ---- */
  _part(x,y,w,h,ax,ay,v){
    if((this.np+1)*PART_INTS>this.parts.length)this.parts=growI32(this.parts,(this.np+1)*PART_INTS);
    const P=this.parts,k=this.np++*PART_INTS;
    P[k]=x;P[k+1]=y;P[k+2]=w;P[k+3]=h;P[k+4]=ax;P[k+5]=ay;P[k+6]=v;
  }
  /* a rectangle of one value: joined to the one right above it when that has its columns and its value */
  _flat(x,y,w,h,v){
    const P=this.parts;
    for(let q=this.np-1,n=0;q>=this.fp&&n<FLAT_BACK;q--,n++){
      const k=q*PART_INTS;
      if(P[k+6]===v&&P[k]===x&&P[k+2]===w&&P[k+1]+P[k+3]===y){P[k+3]+=h;return;}
    }
    this._part(x,y,w,h,0,0,v);
  }
  /* the parts made since the last figure are one: its number */
  _fig(){
    if((this.nf+1)*2>this.figs.length)this.figs=growI32(this.figs,(this.nf+1)*2);
    const f=this.nf++;
    this.figs[2*f]=this.fp;this.figs[2*f+1]=this.np-this.fp;this.fp=this.np;
    return f;
  }
  _drop(){this.np=this.fp;}
  /* the ring round the w by h bytes at (ax, ay), which were given room for it (alloc of two more each way): the
     bytes of the border again, the corners with them */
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
  /* The coverage of closed polygons over the w by h pixels at (ox, oy) of their own coordinates, added to the figure
     being made as parts that stand at (X, Y) of it. False: no room (overflow is set). */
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
  /* A large cell from its marked accumulator. Each band's runs of marked tiles are strips (a run that stands exactly
     under one of the band above goes on in that one's strip, up to STRIP_ROWS rows); the strips' pixels are summed
     and written as covEnd writes a whole cell, each row's sum carried over the stretches between them, where nothing
     was added: there the row has one value, and rows of one value over one stretch are one rectangle. */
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
    /* room for every strip, or none is written (the accumulator is emptied all the same) */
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
  /* The figure being made, whose corner stands at (gx, gy) of the layer, times figure f, whose corner stands at
     (cx, cy): the coverage of both (a shape inside a clip, a clip inside its parent). A part with bytes of its own is
     multiplied pixel by pixel. A rectangle of one value becomes, for each part of f it meets, a rectangle of one
     value, or that part's own bytes (read where they are when the rectangle was full coverage, a new cell of them
     scaled otherwise). False: no room. */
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
        /* f's coverage over this part's pixels (nothing where f has no part), then the product */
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
  /* The figure being made, whose corner stands at (gx, gy), inside a rectangle along the axes: each pixel times the
     share of it the rectangle covers. A rectangle of one value is cut where that share changes (the rectangle's own
     edge pixels), and each piece keeps one value. */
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
  /* (fixtures) a figure's coverage put together again: w * h bytes from its corner */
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
  /* The figure of shape draw i of layer L, rasterised if none holds this very shape yet. -1: nothing to draw (an
     empty shape, or no room: overflow is set). */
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
    /* the figure's corner is the corner of the draw's bounds */
    if(!this._cover(pts,pb,pn,sub,sb,sn,tx0,ty0,w,h,fill,tx0-bx0,ty0-by0)
      ||(fold&&!this._under(bx0,by0,cf,Math.floor(Math.max(0,fold.x0)),Math.floor(Math.max(0,fold.y0))))){this._drop();return -1;}
    this.rasters++;
    const f=this._fig();
    this.cache.set(key,f);
    return f;
  }
  /* The figure of a clip's coverage (clipIsCell), its parents' multiplied in; its corner stands at the clip's own
     (its bounds, cut at the layer's, in whole pixels). -1: it covers nothing, or no room. */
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
      /* inside a rectangle clip along the axes: its own edges, by the share of each pixel it covers */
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
/* A shape's key: its points from its bounds' corner, its contours, its bounds' size, a stroke's pen and dashes, the
   clip of a shape over it. The atlas's cells are found by it (seed 0 or 4: whole), and the bands' (seed 8). */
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
    /* the place of the pen's units matters only through the path's own points */
    for(let q=0;q<X[j+11];q++)hashNum(L.dashes[X[j+10]+q]);
    if(X[j+11]>0)hashNum(X[j+12]);
  }
  if(fold){const h=clipHash(fold);hashInt(h/2097152);hashInt(h%2097152);hashInt(bx0);hashInt(by0);}
  return hashKey();
}
/* ---- BANDS: a big shape summed on the GPU ----
   A shape too big for one cell of V_EDGESUM (more than CELL_WHOLE pixels or WHOLE_ROWS rows, or more than EDGESUM_MAX
   edges), filled or stroked in a colour with no clip of a shape over it, is cut into bands of BAND_ROWS rows and each
   band into tiles BAND_TILE pixels wide. A tile's quad reads, from the layer's table, the edges that cross it or the
   pixel round it (a pixel mixed with its neighbours, on a layer drawn larger or off the grid, reads them whole), and,
   for the edges wholly left of it, upright edges left of the cell: one for each stretch of rows where their windings
   add to something (what such an edge adds to a pixel is the part of the pixel's rows it spans, signed, whatever its
   slope). A tile with neither draws nothing (outside the shape, or in a hole); a run of tiles with the same upright
   edges and nothing crossing is one quad (inside the shape). A band whose tile would hold more than EDGESUM_MAX edges
   is halved, down to one row, or the shape is the atlas's. Each pixel is then summed as a small shape's is, against
   the whole cell (a pixel outside it reads 0). The GPU's work follows the outline (a tile along it sums a few edges),
   not the bounds, and no row is rasterised in script. A shape's tiles are kept by its key (shapeKey, seed 8) on the
   stage, BAND_KEEP shapes or BAND_FLOATS numbers at most, then all forgotten.
   KEPT FROM A SHAPE'S THIRD SIGHT (the Android worst case, 13 Dec 2026). A shape that moves or grows is another shape
   at every frame (its key holds its points from its bounds' corner), and on a full board most big shapes are such:
   in one worst case match of the lab (28 s of the page's time) 23,372 big shapes were drawn and 15,038 of them made
   anew (81 of 100 in steady play); 6,091 were seen a second time and only 248 a third. Every making left two arrays
   in the cache (30,004 arrays, 43.7 MB in that match) that mostly no later frame asked for, until the cache was
   full and forgot them all, seven times: memory outside the heap that only a whole collection gives back. Now the
   bands of a first sight are written into the stage's arena (bandArena: one table of tiles and one of quads,
   written from the start again when full, which forgets what stood in it) and only the shape's key and its place
   there are noted. Seen again while they still stand there, they are read in place; seen a third time, they are
   copied out as the shape's own and kept as before. So a shape that changes every frame leaves nothing behind, and
   one that stays is made once and copied once: the numbers are the same either way (the tiles go into the layer's
   table as 32-bit floats from the arena as from the scratch). Bands too large for the arena are kept at once. The
   same match's shapes in the same order by this rule: 15,053 makings (a shape whose second sight comes after the
   arena has started again is made again; an arena of half the size made 15,204), 496 arrays, 1.0 MB, and the cache
   never full.
   (__GPU_BAND_ONCE__ false on a loopback host keeps every shape's bands from the first sight, as before: the
   foundation suite draws both ways and compares them to the bit.) */
const BAND_ROWS=16,BAND_TILE=16,BAND_MAX_ENTRIES=32768,BAND_KEEP=2048,BAND_FLOATS=1<<21;
const BANDS_NONE={n:0,nb:0,T:null,B:null,ox:0,oy:0,w:0,h:0,odd:false};
/* (bands read where they were made or where the arena holds them, at once: T from t0 on, B from b0 on) */
const BANDS_ONCE={n:0,nb:0,T:null,B:null,ox:0,oy:0,w:0,h:0,odd:false,t0:0,b0:0};
/* the arena: BAND_ARENA_T numbers of tiles (1 MiB) and BAND_ARENA_B of quads (0.25 MiB), BAND_ARENA_SLOTS shapes at
   most, made at a stage's first big shape; a slot's BAND_SLOT numbers: where its tiles start, how many, where its
   quads start, how many, the cell's corner and size, the fill rule, and whether it was read again */
const BAND_ARENA_T=1<<18,BAND_ARENA_B=1<<16,BAND_ARENA_SLOTS=1024,BAND_SLOT=10;
function bandArena(st){
  return st.bandArena||(st.bandArena={T:new Float32Array(BAND_ARENA_T),B:new Int32Array(BAND_ARENA_B),M:new Float64Array(BAND_ARENA_SLOTS*BAND_SLOT),
    R:new Map(),nt:0,nb:0,ns:0,turns:0});
}
/* the bands bandsOf has just left in its scratch (e: BANDS_ONCE) into the arena under the shape's key; false when
   they are larger than the arena itself */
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
/* slot s of the arena, read in place */
function bandAt(A,s){
  const M=A.M,m=s*BAND_SLOT,R=BANDS_ONCE;
  R.T=A.T;R.t0=M[m];R.n=M[m+1];R.B=A.B;R.b0=M[m+2];R.nb=M[m+3];R.ox=M[m+4];R.oy=M[m+5];R.w=M[m+6];R.h=M[m+7];R.odd=M[m+8]===1;
  return R;
}
/* slot s copied out as a shape's own bands, as bandsOf keeps them */
function bandOwn(A,s){
  const M=A.M,m=s*BAND_SLOT,t0=M[m],n=M[m+1],b0=M[m+2],nb=M[m+3];
  return {n,nb,T:A.T.slice(t0,t0+4*n),B:A.B.slice(b0,b0+6*nb),ox:M[m+4],oy:M[m+5],w:M[m+6],h:M[m+7],odd:M[m+8]===1};
}
/* the scratch's bands (R: BANDS_ONCE as bandsOf left it) as a shape's own */
function bandsKept(R){
  const T=new Float32Array(4*R.n),B=new Int32Array(6*R.nb);
  for(let q=0;q<4*R.n;q++)T[q]=BAND_OT[q];
  B.set(BAND_OB.subarray(0,6*R.nb));
  return {n:R.n,nb:R.nb,T,B,ox:R.ox,oy:R.oy,w:R.w,h:R.h,odd:R.odd};
}
/* scratch, grown as needed: the shape's edges (4 numbers each), each band's edges (CSR), a band's edges as clipped to
   its rows (6 numbers each), its tiles' crossing edges (CSR), its edges in order of their last tile, the upright
   edges' steps and stretches, and the tiles' table and quads */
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
  /* the edges from the cell's corner (one along a row adds nothing) */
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
  /* each band's edges: those that cross its rows or the row above or below */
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
/* one band's tiles (rows y0 to y1, the edges LS[at..at+n] of E): false when a tile would hold more than EDGESUM_MAX
   edges even at one row (the shape is then the atlas's); a band of more rows is halved first */
function bandTiles(E,LS,at,n,y0,y1,w){
  const ot=BAND_OUT.nt,oq=BAND_OUT.nq;
  if(bandTry(E,LS,at,n,y0,y1,w))return true;
  BAND_OUT.nt=ot;BAND_OUT.nq=oq;
  if(y1-y0<=1)return false;
  const m=y0+((y1-y0)>>1);
  return bandTiles(E,LS,at,n,y0,m,w)&&bandTiles(E,LS,at,n,m,y1,w);
}
/* room in the tiles' table and quads for nt more edges and nq more quads */
function bandRoom(nt,nq){
  if(4*(BAND_OUT.nt+nt)>BAND_OT.length){const t=new Float64Array(Math.max(2*BAND_OT.length,4*(BAND_OUT.nt+nt)));t.set(BAND_OT.subarray(0,4*BAND_OUT.nt));BAND_OT=t;}
  if(6*(BAND_OUT.nq+nq)>BAND_OB.length){const t=new Int32Array(Math.max(2*BAND_OB.length,6*(BAND_OUT.nq+nq)));t.set(BAND_OB.subarray(0,6*BAND_OUT.nq));BAND_OB=t;}
}
/* a step of the upright edges' winding at row y (the steps kept in order of y, equal ones added together) */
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
/* the upright edges from the steps: a stretch where the winding is w is |w| edges, upward when w is more than 0; a
   stretch that goes on at the same winding is the one before made longer. Their number. */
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
  /* each edge clipped to the band's rows and one more each side: its rows, its direction, the first and last tile it
     crosses (with the pixel round each tile), and its number; -1 for both when it is wholly left of the cell */
  let m=0,tmax=-1,tmin=nt,cut=false;
  for(let a=0;a<n;a++){
    const e=LS[at+a],x0=E[4*e],ey0=E[4*e+1],x1=E[4*e+2],ey1=E[4*e+3];
    const up=ey0<ey1,lo=up?ey0:ey1,hi=up?ey1:ey0;
    const ya=lo>lo0?lo:lo0,yb=hi<hi0?hi:hi0;
    if(!(yb>ya))continue;
    const g=(x1-x0)/(ey1-ey0),xa=x0+(ya-ey0)*g,xb=x0+(yb-ey0)*g,mn=xa<xb?xa:xb,mx=xa<xb?xb:xa;
    let ta=Math.floor((mn-1)/TW),tb=Math.ceil((mx+1)/TW)-1;
    /* wholly right of the cell: nothing in it (but the tiles past the last edge may then be inside) */
    if(ta>=nt){cut=true;continue;}
    if(tb>=nt)tb=nt-1;
    if(tb<0){ta=-1;tb=-1;tmin=0;}
    else{if(ta<0)ta=0;if(ta<tmin)tmin=ta;}
    K[6*m]=ya;K[6*m+1]=yb;K[6*m+2]=up?1:-1;K[6*m+3]=ta;K[6*m+4]=tb;K[6*m+5]=e;
    if(tb>tmax)tmax=tb;
    m++;
  }
  if(m===0)return true;
  /* each tile's crossing edges */
  if(nt+2>TILE_C.length)TILE_C=new Int32Array(2*(nt+2));
  if(nt+2>TILE_F.length)TILE_F=new Int32Array(2*(nt+2));
  const TC=TILE_C,TF=TILE_F;TC.fill(0,0,nt+1);TF.fill(0,0,nt);
  let cross=0;
  for(let a=0;a<m;a++){const ta=K[6*a+3],tb=K[6*a+4];if(ta<0)continue;for(let t=ta;t<=tb;t++)TC[t+1]++;cross+=tb-ta+1;}
  for(let t=0;t<nt;t++)TC[t+1]+=TC[t];
  if(cross>TILE_L.length)TILE_L=new Int32Array(2*cross);
  const TL=TILE_L;
  for(let a=0;a<m;a++){const ta=K[6*a+3],tb=K[6*a+4];if(ta<0)continue;for(let t=ta;t<=tb;t++)TL[TC[t]+TF[t]++]=a;}
  /* the edges in order of their last tile (those wholly left of the cell first): OC[t] of them are wholly left of
     tile t */
  if(m>TILE_ORD.length)TILE_ORD=new Int32Array(2*m);
  if(nt+2>TILE_OC.length)TILE_OC=new Int32Array(2*(nt+2));
  const ORD=TILE_ORD,OC=TILE_OC;OC.fill(0,0,nt+2);
  for(let a=0;a<m;a++)OC[K[6*a+4]+2]++;
  for(let b=0;b<=nt;b++)OC[b+1]+=OC[b];
  for(let a=0;a<m;a++)ORD[OC[K[6*a+4]+1]++]=a;
  /* the tiles from the first an edge touches to the last (to the cell's right end when an edge past it was left out,
     so the tiles inside the shape there are drawn) */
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
      /* inside: the tile before had the same upright edges and nothing crossing, so its quad grows */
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
/* ---- end of PAINTER v2: VECTORS (geometry, gradients, masks, atlas) ---- */

/* A picture's size: one pair shared by every call (both callers read it at once), so a drawImage makes no list. Its
   kind (an image, a video, anything else) is asked once an object and kept beside it: an object's kind never changes,
   and the two instanceof a draw cost more than the size itself (cheaper recording, 12 Dec: 90 against 25 ns a canvas
   in Chromium 158). */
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
/* ---- the smaller copy (plan D9 as amended; measured on Chromium 158's GPU canvas path, 11 Dec 2026) ----
   Today's board draws a picture it holds in memory (a worker's bitmap, a decoded file, a canvas asked for with
   willReadFrequently) through the browser's decode cache. Drawn at half its size or less on both axes, at the default
   smoothing quality, the browser draws it from a smaller copy of its own: level k, ceil(W / 2^k) by ceil(H / 2^k),
   made by ONE bilinear resample of the full picture (each pixel of the copy reads the full picture at its own centre
   mapped back; at a half of an even side that is the 2 x 2 mean, at a quarter the middle 2 x 2 of each 4 x 4 block, so
   not a cascade and not a box). The draw then reads that copy with one bilinear fetch, its source rectangle scaled
   onto it. The Painter does the same: levelOf picks the level as the browser does, Levels holds the copy.
   The browser computes the draw's scale in single precision from the rectangles' rounded edges, so a picture drawn at
   exactly a level's size takes that level or the one above by where it lies on the canvas; levelOf follows it step
   for step (Math.fround), which the measurement's 144 draws on a level's edge needed. */
/* Held in memory: a bitmap, a decoded image, a Surface canvas first asked for with willReadFrequently. Two things
   this does not see, both measured: a bitmap made from a canvas on the GPU is on the GPU (the board has two, the air
   layer's 242 by 1324, never drawn small), and a willReadFrequently canvas into which a canvas on the GPU was drawn
   is drawn small like a GPU canvas, with no copy. */
const IN_MEMORY=new WeakSet();
function heldInMemory(img){
  if(typeof ImageBitmap!=='undefined'&&img instanceof ImageBitmap)return true;
  if(typeof HTMLImageElement!=='undefined'&&img instanceof HTMLImageElement)return true;
  return IN_MEMORY.has(img);
}
/* A PICTURE HELD BY THE PARTS DRAWN (Textures.part): the pictures a module named so (surface.byParts); the margins a
   part keeps round its rectangle, in texels of the level it holds; the renders a part no built list draws stays, and
   stays over the budget; the share of its picture's texels the parts together may hold before the picture is held
   whole after all (PARTS_LEFT: the pictures that passed it, never named again); the longest side of a picture held
   so (its rectangles are told apart by one number); what part() answers for a draw that draws nothing. */
const BY_PARTS=new WeakSet(),PARTS_LEFT=new WeakSet();
const PART_MARGINS=[0,4,8,16,32,64],PART_IDLE_RENDERS=120,PART_TIGHT_RENDERS=30,PART_SHARE=0.25,PART_SIDE_MAX=4096;
const PART_SKIP=Object.freeze({src:null});
/* (the cut a part is made from: the picture's own texels, one to one, in a canvas the page's memory holds) */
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
  /* both rectangles as left, top, right, bottom; the scale that maps the source's onto the destination's */
  const sl=fr(sx),st=fr(sy),sr=fr(sl+fr(sw)),sb=fr(st+fr(sh));
  const dl=fr(dx),dt=fr(dy),dr=fr(dl+fr(dw)),db=fr(dt+fr(dh));
  const kx=fr(fr(dr-dl)/fr(sr-sl)),ky=fr(fr(db-dt)/fr(sb-st));
  /* times the canvas's transform; a plain scale is read off the diagonal, anything turned or skewed by its columns */
  const m0=fr(fr(a)*kx),m1=fr(fr(b)*kx),m2=fr(fr(c)*ky),m3=fr(fr(d)*ky);
  let X,Y;
  if(m1===0&&m2===0){X=Math.abs(m0);Y=Math.abs(m3);}
  else{X=fr(Math.sqrt(fr(fr(m0*m0)+fr(m1*m1))));Y=fr(Math.sqrt(fr(fr(m2*m2)+fr(m3*m3))));}
  /* the drawn size rounded up; the deepest level neither of whose sides is under it */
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
    /* states a restore gave back, for the next save (a busy effect saves and restores hundreds of times a frame) */
    this._spare=[];
    /* the current path, as the 2D context keeps it: points are transformed when they are added; and one more for a
       Path2D or a strokeRect of the moment */
    this._path=new PathData();this._tmp=new PathData();
    /* the calls that built the path of the moment (see _note) */
    this._calls={v:new Float64Array(256),n:0,rect:false,a:NaN,b:0,c:0,d:0,e:0,f:0,snapL:null,snapList:-1,snapN:-1,snapAt:0};
    this._extra=Object.create(null);
  }
  get canvas(){return this._L.el;}
  /* The number of the list this canvas is recording: it moves whenever the canvas is cleared whole or given a size,
     which is where a module's frame of it starts. A module that paints scratch pictures for a frame asks it, to know
     when the pictures of the last frame may be painted again (rivals-route-fx.js viaCpu); a 2D context has none. */
  get list(){return this._L.list;}
  /* ---- state ---- */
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
  /* ---- transform ---- */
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
  /* ---- paths (PathData: flattened into layer pixels as the calls arrive) ---- */
  /* Room in the path's call log for one call of n numbers, the transform of the moment noted before it when it has
     changed: where the call's numbers go. The log is what the browser's own context is given when it has to draw
     the path itself (the escape hatch, a layer it composites): the same calls, under the same transforms. */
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
  /* The path a fill, a stroke or a clip is given: the current one, or a Path2D's noted calls under the transform of
     the moment; null for a Path2D nobody saw being built. */
  _pathOf(a){
    if(!(a&&typeof a==='object'))return this._path;
    const log=PATH2D.get(a);
    if(!log)return null;
    const t=this._tmp;t.reset();t.play(this._st,log);return t;
  }
  /* One rectangle inside rectangle clips stays a polygon the shader's strips soften; any other shape is a mask. */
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
    /* its calls, for the browser's own context: a rectangle is a rectangle to it */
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
    /* a pattern of a store picture: the escape hatch draws patterns, and it has no copy of it to draw */
    if(isFilePicture(image)){this._unsup('replay(file picture)');return null;}
    return scratch().createPattern(image,repetition);
  }
  /* ---- drawing ---- */
  /* A clear of the whole layer starts a new list (D4). A clear of part of it takes everything out of that part, its
     edges softened like a fill's (a canvas clears a pixel its rectangle half covers by half). */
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
  /* p: a rectangle path's four corners in layer pixels (a fill of it in a colour); or x, y, w, h under the transform
     of the moment (fillRect, in a colour or a gradient). */
  _fillPoly(p,name,x,y,w,h){
    const s=this._st;
    if(!this._drawable(name))return;
    let colour,how=0;
    if(s.fillC)colour=packPremultiplied(s.fillC,s.alpha);
    else{const g=s.fillG,kind=g?gradientKind(g):0;if(kind<0)return;how=kind===1?1:2;colour=packAlpha(s.alpha);}
    if(p){
      /* a rectangle path filled: drawn as the rectangle in layer pixels with no transform of its own */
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
    /* a negative width or height flips the rectangle onto the other side of its corner (the canvas normalises both) */
    if(sw<0){sx+=sw;sw=-sw;}if(sh<0){sy+=sh;sh=-sh;}
    if(dw<0){dx+=dw;dw=-dw;}if(dh<0){dy+=dh;dh=-dh;}
    if(sw===0||sh===0||dw===0||dh===0)return;
    /* the part of the source outside the picture draws nothing, and the destination shrinks with it */
    if(sx<0||sy<0||sx+sw>W||sy+sh>H){
      const kx=dw/sw,ky=dh/sh;
      const nx0=Math.max(0,sx),ny0=Math.max(0,sy),nx1=Math.min(W,sx+sw),ny1=Math.min(H,sy+sh);
      if(nx1<=nx0||ny1<=ny0)return;
      dx+=(nx0-sx)*kx;dy+=(ny0-sy)*ky;dw=(nx1-nx0)*kx;dh=(ny1-ny0)*ky;sx=nx0;sy=ny0;sw=nx1-nx0;sh=ny1-ny0;
    }
    if(!this._drawable('drawImage'))return;
    /* strict (the fixtures, the ports' own tests): a canvas the Surface did not make has no version, so the scene would
       upload it again in every frame that draws it */
    if(this._L.surface.strict&&typeof HTMLCanvasElement!=='undefined'&&img instanceof HTMLCanvasElement&&!OFFSCREEN_VERSION.has(img))
      this._unsup('drawImage(unversioned canvas)');
    const s=this._st,L=this._L,n0=L.n;
    /* a picture of the store under a shadow or a filter (the escape hatch), or with a composite no blend state draws
       (which turns the whole layer over to the browser's own context), would not show: refused where it is asked, so
       strict throws at the caller and at runtime it is counted once, not at every build */
    if(isFilePicture(img)&&(L.exotic||COMPOSITES[s.op]>=BLENDED||this._hatched())){this._unsup('replay(file picture)');return;}
    L.push(K_IMAGE,img,s.a,s.b,s.c,s.d,s.e,s.f,dx,dy,dw,dh,sx,sy,sw,sh,s,packAlpha(s.alpha),null,0);
    /* (D9: the browser's history, Levels.drawn) a draw the browser puts through its decode cache (a picture it holds in
       memory, or a picture of the store, smoothed at 'low'), kept as an op: the level the browser reads for it, plus
       one, in its flags above the smoothing's three bits. A draw that shows nothing is culled before the browser
       decodes anything, so it leaves no history. */
    if(L.n>n0&&s.smooth&&s.quality==='low'&&L.stage.levels&&(img instanceof PicPart||img instanceof SheetHandle||!(img instanceof Pic)&&heldInMemory(img)))
      L.ops[n0*OP_STRIDE+19]+=8*(1+L.stage.levels.drawn(img,levelOf(W,H,s.a,s.b,s.c,s.d,sx,sy,sw,sh,dx,dy,dw,dh),L));
  }
  /* A draw with no alpha draws nothing, unless its composite changes what it does not cover. */
  _drawable(){const s=this._st;return s.alpha>0||COMPOSITES[s.op]>=BLENDED;}
  /* Does the state ask for what only the browser's own context draws (a shadow that shows, a filter)? Then the
     draw goes through the escape hatch. */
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
  /* What the escape hatch and the over-page bands (D10) need: the recorded draws, replayed into a real 2D context. */
  replay(ctx,from,to,m){return this._L.replay(ctx,from,to,m);}
  get drawCount(){return this._L.n;}
  drawBounds(i,out){return this._L.bounds(i,out);}
  /* A read of the layer as the Surface draws it, for the suites (Tests, 11 Dec: the park suites read their canvases).
     On a loopback host, the lab's and the suites', the asked rectangle of the layer's own pixels is drawn alone into a
     target of its own and answered as a 2D canvas answers: unpremultiplied, transparent outside the layer. Anywhere
     else it is what it was: a blank ImageData, counted unsupported. A read waits for the GPU, so it is never a frame's
     work; the stage counts them (stats.reads). */
  getImageData(sx,sy,sw,sh){
    let x=Math.trunc(+sx||0),y=Math.trunc(+sy||0),w=Math.trunc(+sw||0),h=Math.trunc(+sh||0);
    if(w<0){x+=w;w=-w;}if(h<0){y+=h;h=-h;}
    const read=w>0&&h>0&&loopbackHost()?this._L.stage.readLayer(this._L,x,y,w,h):null;
    if(read)return read;
    this._unsup('getImageData');
    return new ImageData(Math.max(1,w),Math.max(1,h));
  }
}
/* Every other name a 2D context has is here too: a module that reaches one gets the unsupported answer, never a
   TypeError. Accessors keep what was set. */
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

/* ---- TEXTURES: THE PICTURE STORE (D19) ----
   Every texture the page holds is made, counted and freed here. Two kinds of picture:
   - a picture a module hands a draw (an image, a canvas, a bitmap): one texture, uploaded from the module's own bytes
     at its first draw. Its bytes stay the module's: the texture is uploaded from them again after a context loss;
   - a FILE PICTURE (surface.sheet): a performer sheet, a scenery picture. A module asks for it by its versioned URL
     and holds no decoded copy of it. The store has its bytes fetched (by the module's own download where it gives one:
     its line, its retries, its apps' store; else by a fetch of its own), decodes them, uploads them a band of rows a
     frame so no upload holds a frame, closes the decoded copy the moment the last row is up (nothing is held twice)
     and counts the texture's bytes. After a context loss it has the bytes fetched again (the browser's cache has
     them) and uploads them again. No texture is larger than PIC_MAX_SIDE a side: a sheet taller than that is cut
     between its shelves of frames into pieces, and a frame is answered by its piece.
   What surface.sheet answers is a handle (SheetHandle): ready, failed, width and height, frame(i, out) for the i-th
   of the rectangles the module named, picture(i) for the same rectangle as a picture of its own, release(). A handle
   made without rectangles is itself a drawImage source; with them, frame(i, out).src is the source (a Pic: one
   texture of the file). A picture that is not on the GPU answers null from frame() and draws nothing: the module
   keeps what it shows (a performer never changes to a smaller picture).

   WHAT IS COUNTED: every picture's texture (four bytes a texel) while it is on the GPU, the render targets the layers
   hold, the smaller pass's target and the stage's back buffer. `peak` is the most of all of it at once, and the
   report's texture memory. A lost context holds nothing, so the count falls to nothing with it.

   WHAT STAYS (D19): a picture is PINNED, and never let go whatever the budget, while a view holds its handle (a figure
   on the board holds its acts) or while any layer's display list names it (a layer drawn once still draws from its
   pictures). Everything else is a cache: a file picture no view holds stays FILE_IDLE_MS after the last one gave it
   back, and past that while a live Surface keeps it (THE FILES KEPT: surface.keep, a figure of its card on that
   board), a module-handed picture until nothing has drawn it for RESIDENT_IDLE_RENDERS renders and RESIDENT_IDLE_MS,
   and all go sooner, the least recently drawn first and the kept files last, while the count is over the budget, but
   never one drawn in the last PIC_GRACE_MS (giving a file back does not renew it: THE GRACE COUNTS FROM THE DRAW). That turn runs BEFORE a picture goes up that would take the
   count past the budget (ROOM FIRST, at Textures._room), so the count never passes it while something could go. If
   what is pinned alone passes the budget, the store passes the budget and its report says by how much (`overBytes`). A Surface that goes takes the pictures its modules handed its draws with it
   at once: nothing waits for a render that may never come. The game reads no device's memory (D-198): the budget is
   one number, the same on every device of a platform; the system's own low-memory warning lowers it for a while
   (THE SYSTEM'S MEMORY WARNING, at WARN_MS).

   The contract and the measurements: docs/specs/2026-12-11-match-renderer/picture-store.md. */
const RESIDENT_IDLE_MS=30000;
const RESIDENT_IDLE_RENDERS=120;
const FILE_IDLE_MS=30000;
const PIC_MAX_SIDE=4096;
/* One number a platform (plan stage 4), provisional until the phone round's texMb. It bounds the cache only: what is
   pinned is never let go for it, and nothing is drawn smaller because of it. Apple's WebKit (iPhone, iPad, iPod, or a
   Mac reporting touch points: the park module's own test, so the iPhone app, Telegram on iPhone and Safari alike)
   takes PIC_BUDGET_APPLE (Integration, 20:10 UTC 11 Dec 2026, from the iPhone 3x count: a busy match holds 46 to 56
   MiB in the store's count, and 80 with the browser's display copy of a 3x back buffer stays under 100 MB);
   every other device takes PIC_BUDGET_BYTES until Android's count. */
const PIC_BUDGET_BYTES=256*1048576,PIC_BUDGET_APPLE=80*1048576;
/* THE BALANCE (14 Dec 2026, thread "Balance board memory at run time", from a colleague's review of the renderer:
   "Fixed caps can churn. ... make the engine balance texture retention, re-upload rate, render-target caching and
   frame-time stability at run time, rather than aiming for the lowest number"). The lab's count of the busy match on
   the batch 1103 tree (tex-count.mjs --churn, 90 s): at an iPhone's 3x what the board draws (pictures a view holds or
   a list names, the render targets, the others' accounts) came to 112 MiB on average against Apple's fixed 80, so the
   cache held nothing past its 2 s grace: 247 files let go, 72 of them asked for again (53 MiB downloaded, decoded and
   uploaded again; one figure's act sheet four times), and 345 module pictures let go, 228 of them uploaded again. A
   Galaxy A50's screen (256 MiB, 199 on average, PR 831's kept still bottom about 10 of it) met no budget; its 30 s idle
   time let go 151 files, 32 asked again. Every let-go also rebuilt every layer (THE CACHE LETS GO WITHOUT A REBUILD).
   So the budget the cache is held against moves at run time, by what letting go has cost:
   - THE FLOOR (Textures._floor): what cannot go now: the pictures a view holds or a list names, every render target
     and the others' accounts, measured at every turn of the cache.
   - THE ROOM: the cache allowed above it. A file let go for the budget and asked for again within REGRET_MS, or a
     module's picture let go for the budget and drawn again within it, is a REGRET (a download, a decode and an upload
     again, or an upload again, inside a frame of the match): the room grows by its bytes. With no regret for
     ROOM_QUIET_MS the room halves every ROOM_HALF_MS, so memory a board no longer reuses goes back. A lost context
     sets it to 0: the store starts again from what the board draws.
   - The budget is the floor and the room, never under the platform's BASE (PIC_BUDGET_APPLE, PIC_BUDGET_BYTES: the old
     fixed numbers, so nothing is let go sooner than before) and never over its CEILING: Apple's PIC_CEILING_APPLE, 160
     MiB, where an iPhone's graphics memory with the browser's display copy of a 3x back buffer stays under 185 MB, far
     under the 250 MB past which the old board lost pictures in 15% of Apple matches (2% at 150 to 199 MB, 10 Dec 2026).
     The lab's iPhone at 3x, same match: fixed 80, files asked again 72, module pictures uploaded again 228, mean count
     115 MiB, most 135; a 128 ceiling, 61 and 236 (what the board draws alone reached 128); 160, 34 and 135, mean 135,
     most 160 (PR 841's 256 MiB budget: 30 asked again for a mean of 181). Every other device's PIC_CEILING_BYTES is its
     base, so there the budget does not move and the balance moves retention only.
   - RETENTION: a file let go for its idle time and asked for again within GHOST_MS stays twice as long the next time
     (FILE_IDLE_MS, doubled each time up to IDLE_MAX_X times), and a module's picture likewise (RESIDENT_IDLE_MS and
     RESIDENT_IDLE_RENDERS); while the cache must cut, a picture that came back goes after the ones that never did
     (the files a board keeps last, as before).
   What a view holds or a list names is never let go, whatever the budget (D19), and nothing is drawn differently: the
   balance chooses only how long a picture no view holds stays in graphics memory. Counted: regrets and regretBytes
   (the room's), idleRegrets (retention's), and report().balance (base, ceiling, floor, room). A suite or a lab that
   sets `budget` holds the store at that number (the balance rests for that store); __GPU_BALANCE__ false on a loopback
   host turns it off, and __GPU_CEILING__ (MiB) sets the ceiling there. */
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
/* THE SYSTEM'S MEMORY WARNING (16 Dec 2026, thread "Stop iPhone app losing board pictures after 1105", the owner's
   07:08 UTC ask for app 1.2, on the new board once the apps draw on it): the apps from 1.2 pass on the system's
   low-memory warning (iOS didReceiveMemoryWarning and the memory pressure source, Android onTrimMemory and onLowMemory:
   Host.device.onMemoryWarning, rivals.js clientFaultMemory). For WARN_MS after one, every store's budget is the
   smaller of its base and WARN_BUDGET (Apple's base, on every platform: 80 MiB where it was 256 on Android, and the
   ceiling's 160 on an iPhone), the room goes and the cache turns at once, so what no view holds and no list names goes
   as soon as its grace is over. Nothing pinned goes and nothing is drawn differently (D19); a store a suite holds keeps
   its number. Not a read of the device's memory (D-198): the system's own signal, which says memory is short now.
   __GPU_WARN_MS__ sets the time on a loopback host. */
const WARN_MS=180000,WARN_BUDGET=PIC_BUDGET_APPLE;
let WARN_UNTIL=0;
function warnMs(){
  try{const m=globalThis.__GPU_WARN_MS__;if(typeof m==='number'&&m>=0&&loopbackHost())return m;}catch(_){}
  return WARN_MS;
}
function warnedNow(now){return WARN_UNTIL>0&&(now===undefined?performance.now():now)<WARN_UNTIL;}
/* MatchRenderer.memoryWarning(level): 'warning', 'low' or 'critical' (the host's levels) start the warning's time, or
   start it again, and the page's stage's store turns under it now. True if taken. */
function memoryWarning(level){
  if(level!=='warning'&&level!=='low'&&level!=='critical')return false;
  WARN_UNTIL=performance.now()+warnMs();
  const st=PAGE_STAGE;
  if(st&&st.textures&&!st.fallen)try{st.textures.warned();}catch(error){try{app?.fault?.(error,'MatchRenderer');}catch(_){}}
  return true;
}
const APPLE_WEBKIT=(()=>{try{const n=globalThis.navigator;return /iP(hone|ad|od)/.test(n.userAgent)||n.platform==='MacIntel'&&n.maxTouchPoints>1;}catch(_){return false;}})();
/* THE GRACE COUNTS FROM THE DRAW (Integration, 02:03 UTC 13 Dec 2026, from the phone round's export of batch 29:
   board C1, the store on, at 390 x 844 at 3x on Apple's 80 MiB, peaked at 87.3 MB, overMb 7.3, where PR 736 had said
   the count never passes the budget while something could go). Traced in three replays of C1 (peaks 83.3, 80.0 and
   82.9 MiB): at the turn that ended furthest over, what views held (28.8 MiB), what lists named (18.8), the render
   targets (23.2), the others' accounts (1.6) and the growth asked (0.7) came to 73.1 MiB, under the budget; the 9.9
   MiB past it were 8 sheets the board had given back together 1.4 s before (the busy step's warm pass leaving as the
   measuring began), last drawn 10 to 11 s before, or never (cut ahead). The grace counted from a file's last draw OR
   its give-back, so the give-back renewed it and they sat the turn out. A file's grace now counts from its last draw,
   or its arrival on the GPU, alone (PicFile.drawnMs); a give-back restarts its idle time only (seenMs). What the grace
   is for stays: _room runs inside a render (get()), so a picture drawn in the last PIC_GRACE_MS, and one a display
   list names, is never let go under the budget. */
const PIC_GRACE_MS=2000;
/* THE STAND-IN (D19, Integration 18:04 and 18:23 UTC 11 Dec 2026). On a device that draws pages, a sheet whose pages
   are not all here STAND_WAIT_MS after they were asked for (a page already on the device lands in a few ms) is drawn
   from today's WebP of the same sheet, ONLY if that file is on the device already and is found with no request: the
   module's own look (sheet's `have(url)`: the store apps' Cache Storage), or on the web the browser's HTTP cache asked
   with cache 'only-if-cached', and only on a browser proved to keep to it (CACHE_ONLY: one ask, cache-only, for an
   address that cannot be in the cache: refused means it keeps to the cache; answered means it asked the server, and
   the store never looks there again; the answer is kept a browser version, by user agent). The pages are fetched as
   usual; once they are whole on the GPU the figure moves to them between two frames (one handle, the module asks
   nothing) and the WebP's texture goes after the next render, when no list names it. A stand-in is made only on the
   picture thread (WebKit decodes on the page otherwise), only under its own ceiling (STAND_MAX_BYTES) and the
   budget, one decoded copy at a time; it is pinned while its sheet waits; a context loss takes it. Pages that fail
   while a stand-in is up leave the stand-in as the picture: nothing is downloaded twice. */
const STAND_WAIT_MS=150,STAND_MAX_BYTES=64*1048576,CACHE_ONLY_KEY='hr_cache_only';
let CACHE_ONLY=null;
/* COMPRESSED PAGES ONLY (the owner's choice, 09:27 UTC 12 Dec 2026, and Integration's ruling of 09:28): a performer
   is drawn from its pages wherever the GPU reads ASTC, on every link. Lever e, which drew a sheet missing on a slow
   link from its WebP for the page's life (PR 710), is taken out with its line's question (slowSheet) and its counts;
   a WebP is drawn only where the GPU reads no ASTC, where a sheet's pages miss (_miss), and as a returning player's
   stand-in (STAND_WAIT_MS). What stays: the link's rate (below), at module scope by these names (linkWatch,
   linkRate, LINK_MIN_BYTES, LINK_MIN_MS), as Foundation's engine hold reads it to tell a slow link before any board is
   up (lever 3, Integration's ruling of 10:48 UTC 12 Dec), with surface.linkRate and report().linkKBps for a module on a
   board and the labs; and the budget's count of what is on its way (_coming). */
/* The link's rate: the page's own finished downloads of game art (Resource Timing, same origin, so the lobby's walk
   and the board's line alike, whoever fetched them) of LINK_MIN_BYTES or more that came over the network, their
   bytes on the wire over the time their bodies took, the spans merged where downloads ran side by side, the last
   LINK_KEEP of them; bytes per ms, or 0 under LINK_MIN_MS of measured time. */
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
/* (watched from the first store or read-ahead on: what the page fetched before is read from its buffer once) */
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
/* Whether this browser keeps to the cache when asked cache-only (true, false; a promise while it is being proved):
   asked once for an address no one asked before (`near` with a random word added); refused means it keeps to it. The
   answer is kept by user agent (CACHE_ONLY_KEY), so a browser is asked once a version. */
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
/* a cache-only look the browser answered over the network after all (its Resource Timing entry carries bytes): the
   proof was wrong (it failed on the network, not on the cache), so the answer becomes no and is kept, and the bytes
   are not used */
function cameOver(url,t0){
  let over=false;
  try{for(const e of globalThis.performance.getEntriesByName(url))if(e.startTime>=t0&&e.transferSize>0)over=true;}catch(_){return false;}
  if(!over)return false;
  CACHE_ONLY=false;
  try{globalThis.localStorage.setItem(CACHE_ONLY_KEY,JSON.stringify({ua:String(globalThis.navigator.userAgent||''),ok:false}));}catch(_){}
  return true;
}
const TRIM_EVERY_RENDERS=60,TRIM_TIGHT_RENDERS=15;
/* A picture goes up one band of rows a frame. A band is cut from the decoded picture into a bitmap of its own and
   uploaded whole: uploading part of a bitmap (WebGL 2's UNPACK_SKIP_ROWS) costs WebKit the whole bitmap at every call
   (measured 11 Dec 2026 on a 2048 x 4096 sheet: 22 ms a band of 256 rows whichever its size, 357 ms in all against
   167 ms whole; a bitmap of the band's own size costs the band, 1 to 4 ms, in WebKit and Chromium alike, on WebGL 1
   as on WebGL 2). A band is sized from what the bands before it cost, never under UPLOAD_MIN_ROWS rows nor over
   UPLOAD_BAND_TEXELS texels, the first of UPLOAD_FIRST_TEXELS. A picture no larger than that first band goes up in
   one call, with no cut.
   WHEN, IN NUMBERS. A board is up while a GPU Surface is (a match, a card's replay). In a frame in which the stage
   drew (a play frame) the uploads take at most UPLOAD_FRAME_MS of the page's time, one band. In a frame in which it
   drew nothing (a quiet frame: the board behind the versus card, a still board) at most UPLOAD_QUIET_MS. A frame that
   came late, UPLOAD_LATE times the pace the frames have been keeping, gets no upload at all, for at most
   UPLOAD_WAIT_FRAMES frames in a row (a figure waiting for its picture is never starved). The pace follows the frames
   up to UPLOAD_WAKE_MS (Integration's WebKit 3x question, 14:13 UTC 12 Dec 2026): capped at four frames, a page whose
   frames steadily came 100 to 250 ms apart (the opening on a slow GPU, the lab's software GL) had every frame "late"
   and uploaded in one frame of four; a steady slow pace is not a late frame. After a context loss the
   pictures coming back take UPLOAD_AWAY_MS a frame: the board is already missing them. While the stage holds its board
   back for them (Stage.away, THE BOARD WHILE THE GRAPHICS ARE AWAY: no frame runs, the page shows the park board without
   its pictures) a timer runs their turns one after another, UPLOAD_AWAY_MS each and UPLOAD_BACK_MS between two: they are
   all the stage waits for (cloud lab, 14 Dec 2026, a dense board of 16 performers at WebKit 3x: once a frame, the frames
   coming every 240 ms of software GL, they took 5.1 to 6.0 s to come back, one figure a quarter second). While no frame
   runs otherwise (the page out of view) a timer stands in, UPLOAD_AWAY_MS every UPLOAD_TIMER_MS. A timer's turn that finds the stage's frames
   running after all (they passed the uploads by: whoever drew the frame first took its slot) is inside a frame of the
   board's, and takes a play frame's share and no more.
   BYTES A TURN (Integration's question from the lab's read of batch 28, 00:15 UTC 13 Dec 2026). The time a turn
   takes on the page does not bound what it sends: compressedTexSubImage2D, and texSubImage2D of a bitmap, cost the
   page a copy of the bytes into the GPU's own process (Chromium; WebKit's GPU process, which has drawn iOS's WebGL
   since 2022), and the upload itself is that process's work in the frame. The lab's trace at 3x had a 3 ms turn send
   13 bands of a page's blocks, 8.6 MB in one frame. So a turn also sends at most UPLOAD_FRAME_BYTES in a play frame
   and UPLOAD_QUIET_BYTES in any other (a quiet frame, a restore's, a timer's while no frame runs), what is left of a
   picture going on the next turns in the same order. A band of a bitmap is cut no larger than UPLOAD_FRAME_BYTES, so a
   play frame's first band always fits; a page on WebGL 1 (one call) and a small picture (one band) wait for the next
   turn when they would pass what is left of this one, and go as a turn's first whatever their size. Counted: capped
   (turns the bytes ended), turnBytesTop (the most a turn sent).
   IN WHICH ORDER: a picture a draw asked for in the last UPLOAD_URGENT_MS (or one the board showed when the context
   was lost, coming back: back) goes before one that is only held, the rest first come first. One picture is decoded
   at a time and one more ahead of the one going up, so however many are asked for at once (a match's first seconds)
   no more than two decoded copies of the store's own are alive. */
const UPLOAD_FRAME_MS=3,UPLOAD_QUIET_MS=8,UPLOAD_AWAY_MS=12,UPLOAD_TIMER_MS=100,UPLOAD_BACK_MS=4;
const UPLOAD_FIRST_TEXELS=262144,UPLOAD_BAND_TEXELS=1048576,UPLOAD_MIN_ROWS=16;
const UPLOAD_LATE=1.5,UPLOAD_WAIT_FRAMES=3,UPLOAD_WAKE_MS=250,UPLOAD_URGENT_MS=500;
const UPLOAD_FRAME_BYTES=2097152,UPLOAD_QUIET_BYTES=4194304;
const STORE_FETCH_RETRY_MS=1500;
const isBitmap=b=>typeof ImageBitmap!=='undefined'&&b instanceof ImageBitmap;
/* The rows of the next band of a picture `width` texels wide with `left` rows to go: what `rate` (texels a
   millisecond, from the bands before; 0 before the first) says fits `ms`, within the bounds above. */
function bandRows(rate,ms,width,left){
  const texels=Math.min(UPLOAD_BAND_TEXELS,rate>0?rate*Math.max(0.25,ms):UPLOAD_FIRST_TEXELS);
  return Math.min(left,Math.max(UPLOAD_MIN_ROWS,Math.round(texels/width)));
}
function closeBitmap(b){try{if(isBitmap(b))b.close();}catch(_){}}
/* ---- THE PICTURE THREAD ----
   A file picture is decoded, and its bands are cut, on a thread of the store's own: the page posts the file and
   receives each band as an ImageBitmap that is the page's from then on (transferred), so the page's thread neither
   decodes nor cuts. Why: WebKit decodes a picture on the thread that asks (today's board found the same and moved
   its decodes: "WebKit decodes on the thread" in the park module), and a band cut on the page costs the page the
   cut. Measured in the cloud on 11 Dec 2026, twelve of the game's 175 percent act sheets (30 megapixels) asked for
   at once, means of three runs: in WebKit the page's thread was held 399 ms with the thread against 1,174 ms
   without, its longest single hold 47 ms against 110 ms; in Chromium 187 ms against 273 ms, the difference being
   the page's own createImageBitmap calls (72 ms over 47 of them, none with the thread).
   The thread's code is this function's own text in a blob (the page's policy allows worker-src blob:); it reads
   nothing else and asks the network nothing. A thread that cannot be made, breaks, cannot decode a picture the page
   can, or answers nothing for THREAD_TICKS looks of the page's is let go for the page's life, and what it held is
   decoded on the page, from the file the page kept, as it was before the thread existed. A bitmap a module decoded
   itself goes past it. */
function pictureThread(S){
  const held=new Map(),gone=new Set();
  /* (premultiplied to straight, in place: the colours over the alpha, rounded; none past 255 where a compressed page's
     colour stands a level over its alpha) */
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
        /* (let go while it was being decoded) */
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
      /* (D10: a frame read back from the GPU, premultiplied, made straight as ImageData takes it, and handed back: the
         page makes the bitmap. Playwright's WebKit hands back a bitmap made here from ImageData with another one's
         pixels now and then, 11 Dec 2026) */
      const px=d.px,n=(d.w|0)*(d.h|0)*4;
      try{
        unpremultiply(px,n);
        S.postMessage({t:'copy',n:d.n,px},[px.buffer]);
      }catch(_){S.postMessage({t:'copy',n:d.n,fail:1});}
    }else if(d.t==='close'){
      const e=held.get(d.id);
      if(!e){gone.add(d.id);return;}
      /* (a band being cut from it is finished first) */
      e.drop=true;if(e.fly<=0){held.delete(d.id);close(e.b);}
    }
  };
}
/* the page looks every THREAD_TICK_MS while it waits on the thread; THREAD_TICKS looks with no answer end the thread */
const THREAD_TICK_MS=1500,THREAD_TICKS=4;
let THREAD_URL='';
/* Where a sheet H rows tall is cut into pieces of at most `max` rows: in rows no frame crosses (the gap between two
   shelves of frames), each side keeping CUT_MARGIN rows of the gap where it is that wide (the transparent rows a
   frame's edge is filtered with) and its half where it is not, as late as each piece allows. Answers the pieces' first
   rows, or null when some stretch of `max` rows has no such row. */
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
/* ---- COMPRESSED PAGES (D13, D19) ----
   Where the GPU reads ASTC a file picture comes as PAGES: KTX v1 files of ASTC 5x5 blocks, premultiplied, no
   mipmaps, made ahead of time by tools/art/park_gpu_textures.py and uploaded as they are (no decode, no transcoder,
   no decoded copy). A device draws ONE version of a picture: its pages where the GPU has ASTC and the size's manifest
   lists its table, today's WebP as RGBA otherwise, decided before a byte of either is asked for and never changed
   while the picture is held. Any miss (no manifest, a table it does not list, a layout that is not this store's, a
   page that does not come or is not what the manifest says) ends in the WebP, quietly: it is a count in the report,
   never a fault and never a server log.
   A manifest (frames/gpu-astc5x5-<size>.json, one a saved size) says once what it is (format, block, alpha, layout,
   root, size) and lists each table's pages as [v, w, h, ...]. A page's URL is
   root + table + ('-' + size unless 100) + '.astc5x5' + ('.' + n after the first page) + '.ktx?v=' + v, and its file
   is 64 bytes of header, 4 of length and ceil(w/5) * ceil(h/5) * 16 of blocks. Where a frame stands on its pages is
   not carried: pagesOf below computes it from the same rectangles the module draws by, exactly as the tool does
   (tools/art/park_gpu_layout.mjs; `layout` in the manifest is raised whenever that changes, and a store that does
   not know the number draws WebP). The suite holds the two functions to each other over every table and size. */
const PAGE_LAYOUT=1;
const PAGE_BLOCK=5,PAGE_BLOCK_BYTES=16,PAGE_MARGIN=2,PAGE_FORMAT='astc5x5',PAGE_ENGINE_FORMAT='astc-5x5-unorm';
/* the bytes of one row of blocks of a page `w` texels wide */
const pageRowBytes=w=>Math.ceil(w/PAGE_BLOCK)*PAGE_BLOCK_BYTES;
const GL_COMPRESSED_RGBA_ASTC_5x5=0x93B2;
const KTX_ID=[0xAB,0x4B,0x54,0x58,0x20,0x31,0x31,0xBB,0x0D,0x0A,0x1A,0x0A];
const MANIFEST_RETRY_MS=30000,MANIFEST_AGAIN_MS=2000,PAGE_AGAIN_MS=2000;
const TABLE_NAME=/^[a-z0-9]+(?:[\/_-][a-z0-9]+)*$/;
const pageBytes=(w,h)=>Math.ceil(w/PAGE_BLOCK)*Math.ceil(h/PAGE_BLOCK)*PAGE_BLOCK_BYTES;
/* tools/art/park_gpu_layout.mjs pagesOf: each distinct rectangle with PAGE_MARGIN pixels of its sheet around it, on
   shelves a block apart, in pages of at most `max` a side. Answers {pages: [[w, h]], frames: [[page, x, y, w, h] or
   null]}, or null for a frame no page can hold. */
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
/* ---- A PAGE'S BYTES GIVEN BACK ONCE THEY ARE UP (14 Dec 2026; the Galaxy A50's long frames in a busy match) ----
   A page's file is read out of its Blob into a buffer of its own (bytesOf), its blocks go up as views of those bytes
   (_putBlocks: the call copies them), and from then on nothing names them. The browser frees such a buffer only when a
   WHOLE collection finds it dead (it lived through the download and the upload's turns, so the young collections
   pass it by), and until then counts its bytes against the limit that starts one. Lab, the busy match's 25 seconds
   of play on master 20e159e5e: 92 pages read, 70.5 MB of such buffers (and 79.5 MB of the download's own pieces: the
   park module's bodyBlob, THE DOWNLOAD'S PIECES GIVEN BACK), against about 16 MB of room under the limit, so a whole
   collection began every 2.5 s, 10 to 20 of them, and every one of the match's sixteen longest stretches of work on
   the page's thread was one (18 to 36 ms in the cloud: 50 to 90 ms on the phone, whose busy match showed 14 frames
   past 50 ms). The page's own heap was 35 MB throughout and gave back 2 to 6 MB a time.
   So the store gives a page's buffer back itself the moment its picture is up or let go (_shed), and a read's pages
   that will never go up (a picture let go while they came, one page of several that did not come):
   ArrayBuffer.prototype.transfer(0) detaches the buffer and frees its bytes at once, with the count that goes with
   them (Chromium 114, WebKit 17.4; an engine without it keeps them until its collection, as before). ONLY A BUFFER
   THIS MODULE READ OUT OF A BLOB ITSELF (OWN_BYTES): bytes a download answered as a buffer or a view are their
   owner's, who may hold them for another ask. Counted (stats.bytesBack, buffers). No pixel moves: the texture has
   its copy before the buffer goes.
   (__GPU_BYTES_BACK__ false on a loopback host keeps them until the collection, as before: the labs' other arm and
   the pictures suite's.) */
const OWN_BYTES=typeof WeakSet==='function'?new WeakSet():null;
function bytesBackOn(){
  try{return !(globalThis.__GPU_BYTES_BACK__===false&&loopbackHost());}catch(_){return true;}
}
/* (the bytes behind a view, or a buffer, given back where they are this module's own and the engine can: 1 for a
   buffer freed, else 0) */
function bytesBack(v){
  const b=v instanceof ArrayBuffer?v:v&&v.buffer;
  if(!OWN_BYTES||!(b instanceof ArrayBuffer)||!OWN_BYTES.has(b))return 0;
  OWN_BYTES.delete(b);
  if(typeof b.transfer!=='function'||!(b.byteLength>0)||!bytesBackOn())return 0;
  try{b.transfer(0);return 1;}catch(_){return 0;}
}
/* what a download answered, as bytes (a manifest, a page); bytes read out of a Blob here are this module's own */
function bytesOf(data){
  if(data instanceof ArrayBuffer)return data;
  if(typeof Blob!=='undefined'&&data instanceof Blob)return data.arrayBuffer().then(b=>{if(OWN_BYTES&&b instanceof ArrayBuffer)OWN_BYTES.add(b);return b;});
  if(ArrayBuffer.isView(data)){
    if(data.byteOffset===0&&data.byteLength===data.buffer.byteLength)return data.buffer;
    /* (a part of someone's buffer: the copy made here is this module's own) */
    const own=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
    if(OWN_BYTES&&own instanceof ArrayBuffer)OWN_BYTES.add(own);
    return own;
  }
  return Promise.reject(new Error('picture_bytes'));
}
/* A manifest's bytes as the store reads it, or null for anything that is not a manifest this store knows: only the
   machine fields count. */
function readManifest(bytes){
  let m;
  try{m=JSON.parse(new TextDecoder().decode(bytes));}catch(_){return null;}
  if(!m||typeof m!=='object'||m.format!==PAGE_FORMAT||m.alpha!=='premultiplied'||m.layout!==PAGE_LAYOUT)return null;
  if(!Array.isArray(m.block)||m.block[0]!==PAGE_BLOCK||m.block[1]!==PAGE_BLOCK)return null;
  if(typeof m.root!=='string'||!/^\/(?:[A-Za-z0-9_-]+\/)+$/.test(m.root))return null;
  if(!Number.isInteger(m.size)||m.size<1||m.size>999||!m.sheets||typeof m.sheets!=='object')return null;
  return {root:m.root,size:m.size,sheets:m.sheets};
}
/* A page's file: the blocks of a KTX v1 file that is exactly one w x h level of ASTC 5x5 (a view of the same bytes,
   no copy), or null for anything else. */
function readPage(bytes,w,h){
  if(!(bytes instanceof ArrayBuffer)||bytes.byteLength<68)return null;
  const u=new Uint8Array(bytes),d=new DataView(bytes),at=i=>d.getUint32(i,true);
  for(let i=0;i<12;i++)if(u[i]!==KTX_ID[i])return null;
  /* (written little-endian; no type and no format: compressed; one face, one level, no array, no depth) */
  if(at(12)!==0x04030201||at(16)!==0||at(24)!==0||at(28)!==GL_COMPRESSED_RGBA_ASTC_5x5)return null;
  if(at(36)!==w||at(40)!==h||at(44)>1||at(48)!==0||at(52)!==1||at(56)!==1)return null;
  const start=64+at(60),n=pageBytes(w,h);
  if(start+4+n!==bytes.byteLength||at(start)!==n)return null;
  return new Uint8Array(bytes,start+4,n);
}
/* One texture of a file picture: the whole picture, the rows from y0 of a sheet cut into pieces, or a compressed
   page (`blocks`: ASTC, 16 bytes a block of 5 x 5). A drawImage source: its width and height are its texture's.
   `bytes`: what it holds in graphics memory. `live`: its texture is on the GPU and its bytes are counted. A texture
   is never drawn from a smaller copy of its own: a draw that names it is a performer's frame (frame()), which D9
   draws with one fetch from the sheet; the copies are the pictures' (PicFile.copies). */
class Pic{
  constructor(file,y0,w,h,blocks){
    this.file=file;this.y0=y0;this.width=w;this.height=h;this.blocks=blocks===true;
    this.bytes=this.blocks?pageBytes(w,h):w*h*4;
    this.src=null;this.rows=0;this.ready=false;this.live=false;this.stored=false;
  }
}
/* A file picture as the store keeps it: new, loading (its bytes on their way), waiting (its bytes here, its turn to
   be decoded not yet), decoding, uploading (decoded: going up in bands, or the next to), ready, lost (the context
   went; asked again when it is back) or failed.
   `pages`: where its compressed pages are ({manifest, table, rects, size}), when the module named them. `kind`: the
   version this device draws it from, '' until that is decided, then 'astc' (its pages, laid out by `plan`) or 'webp'
   (its URL's file as RGBA): decided once, before a byte of either is asked for, and kept while the picture lives.
   `why`: what made a picture with pages a WebP one. `first`: the module said a board waits on it.
   `copies`: D9's smaller copies of its pictures (Textures.level), by picture (a row's index for handle.picture(i), -1
   for the file drawn whole through its handle), each an array by level, each copy {rt, source, x, y, w, h}; null
   while it has none. `copyBytes`: what they hold. Kept on the file, not on a handle, so every view of the file (a
   match's board, a card's replay) draws from the same copy. */
class PicFile{
  constructor(store,key,url){
    this.store=store;this.key=key;this.url=url;this.rects=null;this.size=null;this.load=null;
    this.pages=null;this.half=false;this.kind='';this.plan=null;this.why='';this.first=false;
    this.state='new';this.error='';this.w=0;this.h=0;this.pics=[];this.cuts=null;this.map=null;
    this.data=null;this.bitmap=null;this.blocks=null;this.decoded=0;this.band=null;this.bandMs=0;this.cutting=false;this.at=0;
    /* (the file itself, while its decoded copy is the thread's: what the page decodes if the thread is let go) */
    this.kept=null;
    /* (past its idle time and kept by a Surface, counted once: THE FILES KEPT) */
    this.keptIdle=false;
    /* (seenMs: last drawn, arrived or given back, the idle time's start; drawnMs: last drawn or arrived, the grace's
       start: THE GRACE COUNTS FROM THE DRAW) */
    this.uploads=0;this.again=false;this.seenMs=0;this.drawnMs=0;this.askedMs=-1e9;this.dead=false;this.missed=false;
    /* (THE BALANCE: its idle time's factor, and whether it came back after the cache let it go: cameBack) */
    this.idleX=1;this.cameBack=false;
    /* (up and named by a display list when the context was lost, and not up again since: Textures.restoring) */
    this.back=false;
    this.handles=new Set();this.copies=null;this.copyBytes=0;
    /* (the stand-in: `stand`, a paged picture's WebP while its pages are on their way; `owner`, the paged picture a
       stand-in stands for; `have`, the module's own look; `standAt`, the wait before the look) */
    this.stand=null;this.owner=null;this.have=null;this.standAt=0;
    /* (its pages' bytes as laid out from its rectangles, while they stand: _coming) */
    this.layoutOf=null;this.layoutBytes=0;
  }
}
/* One rectangle of a file picture as a picture of its own (handle.picture(i)): a drawImage source with the
   rectangle's width and height, so the three, five and nine argument calls mean what they mean for a separate image
   and a source rectangle is counted from the picture's own corner. Where it stands in graphics memory is the store's
   to say (Textures.get answers the texture and sets Textures.rect). Unlike a frame asked through frame(), it has a
   size before its file is here, so a draw of it is recorded and drawn by itself once the file is up. Drawn small, it
   is drawn from a smaller copy of its own (D9 as amended: a picture of its own, so its level is picked on its own
   size and its copy resamples it alone), which its file keeps (PicFile.copies). */
class PicPart{
  constructor(handle,i,w,h){this._h=handle;this._i=i;this.width=w;this.height=h;}
}
/* a picture of the store (a texture, a part of a sheet, a sheet): in graphics memory only, with no copy on the page
   that the browser's own 2D context could draw */
function isFilePicture(img){return img instanceof Pic||img instanceof PicPart||img instanceof SheetHandle;}
class SheetHandle{
  constructor(file,surface,ready){this._f=file;this._s=surface;this._ready=typeof ready==='function'?ready:null;this._gone=false;this._parts=null;}
  get url(){return this._f.url;}
  /* (a handle that was given back answers nothing more: not ready, no frame) */
  get ready(){const f=this._f;return !this._gone&&(f.state==='ready'||!!f.stand&&f.stand.state==='ready');}
  get failed(){return !this._gone&&this._f.state==='failed';}
  /* the file picture's own size once it is known, 0 before (so a draw of a picture not here yet draws nothing) */
  get width(){const f=this._f,s=f.stand;return this._gone?0:f.w||(s&&s.state==='ready'?s.w:0);}
  get height(){const f=this._f,s=f.stand;return this._gone?0:f.h||(s&&s.state==='ready'?s.h:0);}
  /* the graphics memory its file holds now, in bytes, as the store counts it: its textures that are up (a page's
     blocks, or four bytes a texel), its smaller copies, and its WebP while that stands in; 0 once given back (a match's
     report of what it held, rivals-route-park.js WHAT A MATCH HELD) */
  get bytes(){
    if(this._gone)return 0;
    const f=this._f,s=f.stand;let n=f.copyBytes||0;
    for(const p of f.pics)if(p.live)n+=p.bytes;
    if(s)for(const p of s.pics)if(p.live)n+=p.bytes;
    return n;
  }
  /* The i-th rectangle the module named, where it stands on the GPU: out.src (a drawImage source), out.x, out.y,
     out.w, out.h. Null while the picture is not on the GPU (all of it: a sheet held in several textures answers no
     frame until the last one is up, so an act never plays with some of its frames missing), and for a row that has no
     drawing. */
  frame(i,out){
    const f=this._f;
    if(this._gone)return null;
    /* (asked for while it is not here: a draw is waiting for it, so it goes up before what is only held) */
    let from=f;
    if(f.state!=='ready'){
      f.askedMs=performance.now();f.store.want(f);
      /* (its WebP stands in while its pages are on their way) */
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
  /* The i-th rectangle as a picture of its own (PicPart), made once a row: the same object every call. Null for a
     row with no drawing and after release(). */
  picture(i){
    const R=this._f.rects;
    i|=0;
    /* (a picture asked for with a second layout, its pages' own or its half, answers frames only) */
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
    if(this._s)this._s.sheets.delete(this);
    f.store.gaveBack(f);
  }
}
/* Where a picture's frames stand on its pages and what its pages are called, or why it has none ('table': the
   manifest does not list it; 'layout': its pages are not the ones this module's pagesOf lays out). A function of its
   arguments alone (f: {pages: {table, rects, size}, rects, size}; m: a manifest as readManifest answers it), so
   reading ahead asks it with no store. */
/* (a row with no drawing is no frame, as the tool's own rows have it; nor is a rectangle outside its sheet) */
function namedRects(rects,size){return rects.map(r=>r&&r[2]>0&&r[3]>0&&r[0]>=0&&r[1]>=0&&r[0]+r[2]<=size[0]&&r[1]+r[3]<=size[1]?r:null);}
/* the graphics memory a picture's pages hold as pagesOf lays them out from its frames' rectangles and size (what its
   plan checks against the manifest's rows; a page is bigger than the sheet's share of it, each frame block-aligned with
   its gutter), 0 where there is no layout. A picture whose manifest is not read yet is counted by it. */
function pagesBytes(rects,size){
  if(!Array.isArray(rects)||!Array.isArray(size)||size.length!==2||!(size[0]>0)||!(size[1]>0))return 0;
  const L=pagesOf(namedRects(rects,size),size,PAGE_BLOCK,PAGE_BLOCK,PIC_MAX_SIDE);
  if(!L)return 0;
  let n=0;for(const p of L.pages)n+=pageBytes(p[0],p[1]);
  return n;
}
function planOf(f,m){
  const g=f.pages,rows=Object.prototype.hasOwnProperty.call(m.sheets,g.table)?m.sheets[g.table]:null;
  if(!Array.isArray(rows)||!rows.length)return 'table';
  const rects=g.rects||f.rects,size=g.size||f.size;
  if(!rects||!size)return 'layout';
  /* (a row with no drawing is no frame, as the tool's own rows have it; nor is a rectangle outside its sheet) */
  const L=pagesOf(namedRects(rects,size),size,PAGE_BLOCK,PAGE_BLOCK,PIC_MAX_SIDE);
  if(!L||L.pages.length!==rows.length)return 'layout';
  const urls=[],sizes=[];
  for(let i=0;i<rows.length;i++){
    const r=rows[i],p=L.pages[i];
    if(!Array.isArray(r)||typeof r[0]!=='string'||!/^[0-9a-f]{16}$/.test(r[0])||r[1]!==p[0]||r[2]!==p[1])return 'layout';
    urls.push(m.root+g.table+(m.size===100?'':'-'+m.size)+'.'+PAGE_FORMAT+(i?'.'+i:'')+'.ktx?v='+r[0]);
    sizes.push(p);
  }
  return {urls,sizes,frames:L.frames,size};
}
/* ---- downloads ahead (D19) ----
   MatchRenderer.prefetch(list[, {astc}]): between matches, the files the next board's pictures will come from are
   read ahead, so that its sheet() calls find them in the cache their download reads. Each entry is a sheet() call's
   arguments ({url, rects, size, pages, half, load}); what is read for it is the ONE version this device draws: its
   pages where the GPU reads ASTC and the size's manifest lists its table (the manifest, which is kept; then each
   page), its WebP otherwise. Only while no board is up; one file at a time, at low priority; the moment one goes up
   the download in flight is aborted and the rest are dropped. Nothing is decoded, uploaded or held: the bytes are
   read to their end and let go.
   With the entry's own `load` the module downloads, as for sheet(): load(url, 'ahead', {first: false, priority:
   'low', signal}) answers the bytes (a Blob, an ArrayBuffer or a view) and passes `signal` to its fetch, so the
   board going up ends it. That is how a file read ahead lands where the module keeps its pictures (the store apps'
   own Cache Storage, which the web view's HTTP cache is not). Without `load` the module fetches, and the browser's
   HTTP cache is all that keeps the file.
   A list asked for while another is being read takes its place, and every other one being read stops ('again'); one
   asked with {alongside: true} is read beside those instead (the park module's walk, two sheets at a time: THE WALK
   TWO FILES AT A TIME there), and stops with them all the same when a board goes up. A file that does not come is
   passed by (the match asks for it itself); a manifest that does not come leaves its entry unread, since which
   version to read is not known. Answers {stop(), done}: done resolves to {asked, fetched, bytes, stopped, left}, stopped being '' when the
   whole list was gone through, else why it was not ('match', 'again', 'stopped', 'off'), and left the entries not
   gone through (a caller asks again with those, or with a new list, once the board is gone).
   WHICH VERSION, AND WHO STOPS IT. On a stage that draws (the renderer is up) the store's own probe of the context
   says whether the GPU reads ASTC, a picture the store holds or is loading is passed by, and a Surface being made
   stops the list (Textures.prefetch). With no stage that draws (none started, one still starting, or a page whose
   switch is off and draws today's canvases) the module has no context to ask: the caller passes the fact, {astc:
   true|false}, from the capability look (HypeRivalsGpu.look().tc names 'astc'); with no fact given nothing is read
   and stopped is 'off', never a guess, since a wrong one downloads the version the device will not draw. A stage
   that fell back to today's canvases draws WebP for the rest of the page, so WebP is what is read there whatever
   the fact. Whoever asked stops such a list when a board goes up that this module is not asked about (stop());
   surfaceFor and surfaceNow stop it themselves. */
const MANIFESTS=new Map();
function readAhead(list,host){
  linkWatch();
  const items=Array.isArray(list)?list.slice():[];
  const job={stopped:'',asked:0,fetched:0,bytes:0,gone:0,abort:null,stop:null,done:null};
  const answer=()=>({asked:job.asked,fetched:job.fetched,bytes:job.bytes,stopped:job.stopped,left:items.length-job.gone});
  job.stop=why=>{if(job.stopped)return;job.stopped=why;try{if(job.abort)job.abort.abort();}catch(_){}};
  /* one file: what came (a Blob, bytes), or null where it did not, or the list was stopped meanwhile */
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
      /* (a module that decoded what it read ahead: nothing here wants a bitmap) */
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
    /* (a read of it that did not come, MANIFEST_AGAIN_MS ago or more: read again, as the store's next picture would) */
    let known=MANIFESTS.get(g.manifest);
    if(known&&known.failedMs&&!known.unread&&performance.now()-known.failedMs>MANIFEST_AGAIN_MS)known=null;
    let m=known?await known.promise:null;
    if(!m&&!known){
      const data=await read(g.manifest,load);
      const bytes=data?await Promise.resolve(bytesOf(data)).catch(()=>null):null;
      m=bytes?readManifest(bytes):null;
      /* (kept for the match, as a picture's own read of it is; one that did not come is not held against it) */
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
/* (a list of which nothing is read: why, and every entry left) */
function aheadNone(list,why){return {stop(){},done:Promise.resolve({asked:0,fetched:0,bytes:0,stopped:why,left:Array.isArray(list)?list.length:0})};}
/* the list being read ahead with no stage that draws, if one is */
let AHEAD=null;
/* (and every one being read, lists asked alongside included) */
const AHEADS=new Set();
function aheadStop(why){AHEAD=null;for(const job of [...AHEADS]){AHEADS.delete(job);job.stop(why);}}
/* ---- D10's FRAME COPIES: a store sheet's frames as pictures a 2D canvas draws ----
   The one way a performer's pixels reach a real 2D context: a band above or below the board, while the effects carry
   a figure over the board's edge (plan D10, decided 16:15 UTC 11 Dec). surface.frameCopies(sheet, frames) asks for
   the frames a carry may show (about 30 frames before its crossing) and answers a hold; surface.frameCopy(sheet, i)
   answers frame i's copy, an ImageBitmap of the frame's own size with its pixels as the GPU has them, or null while it
   is not made (the caller skips that draw and counts it); hold.release() lets the hold's copies go when the carry ends.
   A copy is made in the store's turn, outside any render: the frame drawn alone into a target of its size, one fetch a
   pixel at the texel's own centre (Stage.copyRect), read back with no wait (WebGL 2: into a pixel buffer behind a
   fence, collected in a later turn; WebGL 1 has neither: read at once, one frame a turn), un-premultiplied on the
   picture thread (on the page where there is none), and made a bitmap on the page: Playwright's WebKit hands back a
   bitmap a worker made from ImageData with another one's pixels now and then. One path for pages and for RGBA
   sheets. Their bytes are the store's (account 'frameCopies'). A lost context takes every copy, made or on its way,
   and a frame whose copy was on its way answers null; the holds make them again once their sheet is back. A frame
   with no drawing has no copy and is no miss.
   A COPY MADE FROM A STAND-IN STAYS UNTIL ITS OWN COMES (13 Dec 2026, the lifted card's performer:
   rivals-route-park.js THE LIFTED CARD ON A STORED BOARD): when a sheet's pages take over from its WebP stand-in its
   copies are made again from the pages, and each one made from the stand-in is kept (`old`) and answered until the
   page's copy of that frame lands in its place, so a picture a page canvas is showing never goes for the frames in
   between. Until then renew() closed them at once, and whoever drew one had nothing to draw for the two or three
   frames its copy took. */
const COPY_FLY=4,COPY_EMPTY=Object.freeze({b:null,bytes:0}),COPY_LOOK={};
/* WEBGL 1'S COPIES COME FROM THE FILE (16 Dec 2026, the 01:00 UTC log read after batch 1105: a WebGL 1 context
   never sent a match's frame report, and Telegram on Android 8.1 (Android Go phones, the ASUS X00RD in both freeze
   issues) filed 14 match freezes drawing the new board on WebGL 1, some never ending, where batch 1105 had first
   put such phones on it (NO PLAYER IS SENT BACK FOR A WEBGL DRAWN ON THE CPU)). WebGL 1 has no pixel buffer and no
   fence, so a frame copy there was read back at once (copyFrame), and a read back at once waits for the GPU to finish
   everything the page had asked of it: the board's last frame and every picture still going up. The copies are made
   for every card in the hand (its rest) and for the lifted card, so on such a phone they came a turn after another,
   each a wait as long as the phone's GPU was behind. Measured in the lab (16 Dec 2026, Chromium's SwiftShader, WebGL 1
   asked for, the page's processor slowed four times, the client harness's busy park match): 2.5 s of readPixels in
   the match's opening, all of it FrameCopies.turn's copyFrame, and a task of 2.0 s; the same run on WebGL 2 had no
   task over 0.28 s. A phone whose graphics are a few times slower than the lab's waits a few times longer.
   So on WebGL 1 a frame drawn from a WebP (a picture the store holds as RGBA, or a paged picture's WebP stand-in) is
   copied from the file itself: its bytes asked of the phone's own copy (the store's restore fetch, cache
   'force-cache' at a content address: the picture came from that file, so it is on the phone), and the frame's own
   rectangle decoded by the browser (createImageBitmap of the bytes and the rectangle), off the page's thread, with
   no GPU read and no wait. The copy is the frame's own pixels, as the file has them and as they went up (the GPU's
   copy of a WebP's texels at 1:1 is those pixels), so the lifted card and the hand look as they did. The file's
   bytes are kept while copies of it are asked for and COPY_FILE_KEEP_MS after (the lifted card asks its next
   drawings each frame); a decoded sheet is never kept (a clip's sheet is 12 MB decoded: four hand cards' would be a
   1 GB phone's whole share). A file the phone could not give (its fetch or its decode failed) is read back as before,
   one a turn; so is a frame of a picture drawn from its compressed pages, whose pixels are on the GPU only (no
   WebGL 1 phone that froze reads ASTC). WebGL 2 is unchanged.
   globalThis.__GPU_COPY_FILE__=false (a loopback page only) reads every copy back as before, for the lab's
   before and after. */
const COPY_FILE_KEEP_MS=2000;
function copyFileNow(){
  try{return !(globalThis.__GPU_COPY_FILE__===false&&loopbackHost());}catch(_){return true;}
}
/* (the thread's own un-premultiply, for the page where there is no thread) */
function straightCopy(px,n){
  for(let i=0;i<n;i+=4){
    const a=px[i+3];
    if(a===0||a===255)continue;
    const k=255/a;px[i]=Math.min(255,Math.round(px[i]*k));px[i+1]=Math.min(255,Math.round(px[i+1]*k));px[i+2]=Math.min(255,Math.round(px[i+2]*k));
  }
}
class CopyHold{
  constructor(set,surface,handle,frames){this._c=set;this.by=surface;this.sheet=handle;this.frames=frames;this.got=new Map();this.fly=new Set();this.gone=false;this.old=0;this.ep=0;}
  /* every frame asked for is made (or has no drawing; one kept from a stand-in until its own comes is made too) */
  get ready(){return !this.gone&&this.got.size>=this.frames.length;}
  get made(){let n=0;for(const c of this.got.values())if(c.b)n++;return n;}
  /* frame i's copy in this hold, or null (not made yet, let go, or a frame with no drawing): the holder's own look,
     which counts no miss (surface.frameCopy looks through every hold of the sheet and counts one) */
  copy(i){const c=this.got.get(i|0);return c&&c.b?c.b:null;}
  release(){this._c.release(this);}
}
class FrameCopies{
  constructor(store){
    this.store=store;this.holds=new Set();this.jobs=[];this.seq=0;this.bytes=0;this.peak=0;
    this.stats={asked:0,made:0,misses:0,reads:0,dropped:0,longestMs:0,files:0,fileFails:0};
    /* (WEBGL 1'S COPIES COME FROM THE FILE: the files' bytes kept, by URL; the URLs the phone could not give) */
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
  /* frame i's copy from a live hold of this sheet, or null (counted, unless the frame has no drawing) */
  get(handle,i){
    const k=i|0;
    for(const h of this.holds){
      if(h.sheet!==handle)continue;
      const c=h.got.get(k);
      if(c)return c.b;
    }
    /* (a frame the sheet does not have: nothing to draw, so no miss) */
    if(handle.ready&&!handle.frame(k,COPY_LOOK))return null;
    this.stats.misses++;
    return null;
  }
  release(h){
    if(h.gone)return;
    h.gone=true;this.holds.delete(h);
    for(const c of h.got.values())if(c.b){closeBitmap(c.b);this.bytes-=c.bytes;}
    h.got.clear();h.old=0;
    this._say();
  }
  surfaceOff(surface){for(const h of [...this.holds])if(h.by===surface)this.release(h);}
  /* a sheet's own pictures took over from its WebP stand-in: its copies are made again from them, each one made from
     the stand-in kept until its own lands in its place (A COPY MADE FROM A STAND-IN STAYS UNTIL ITS OWN COMES; what
     is on its way is let go when it comes, and a frame the stand-in had no drawing for is looked at again) */
  renew(f){
    let n=0;
    for(const h of this.holds){
      if(h.sheet._f!==f)continue;
      for(const [i,c] of [...h.got]){
        if(!c.b)h.got.delete(i);
        else if(!c.old){h.got.set(i,{b:c.b,bytes:c.bytes,old:true});h.old++;}
      }
      /* (a copy of the stand-in still on its way is no copy of the page: h.ep, read by _live) */
      h.fly.clear();h.ep++;n++;
    }
    if(n)this.store._kick();
  }
  /* frame i of hold h takes copy c (COPY_EMPTY: no drawing): the one it kept from a stand-in goes */
  _put(h,i,c){
    const was=h.got.get(i);
    if(was&&was.b){closeBitmap(was.b);this.bytes-=was.bytes;if(was.old)h.old--;}
    h.got.set(i,c);
  }
  /* something to make or on its way: the store's turns go on */
  busy(){
    if(this.jobs.length)return true;
    for(const h of this.holds)if(!h.sheet._gone&&h.got.size-h.old+h.fly.size<h.frames.length)return true;
    return false;
  }
  /* The context went: what was on its way is gone with it (its buffers and fences too), and so are the copies made,
     which the holds make again once their sheet is back. */
  lost(){
    for(const j of this.jobs){j.read=null;if(j.h)j.h.fly.delete(j.i);}
    this.jobs.length=0;
    for(const h of this.holds){for(const c of h.got.values())if(c.b)closeBitmap(c.b);h.got.clear();h.fly.clear();h.old=0;}
    this.bytes=0;
    /* (the files' bytes kept for copies go too: asked again with the copies) */
    for(const url of [...this.fileBytes.keys()])this._fileGo(url);
  }
  _say(){this.store.account('frameCopies',this.bytes);}
  /* WEBGL 1'S COPIES COME FROM THE FILE: frame i of hold h, a frame of file picture F (the frame's own: the sheet's
     file, or its WebP stand-in), copied from F's own bytes, its rectangle decoded by the browser. False where it is
     not to be (not a WebP, no rectangle named, a file the phone could not give): the caller reads it back. */
  _fromFile(h,i,F){
    const url=F&&F.url,R=F&&F.rects,r=Array.isArray(R)?R[i|0]:null;
    if(!F||F.kind!=='webp'||typeof url!=='string'||!url||this.noFile.has(url)||typeof createImageBitmap!=='function')return false;
    if(!Array.isArray(r)||!(r[2]>0&&r[3]>0)||!(r[0]>=0&&r[1]>=0))return false;
    const j={n:++this.seq,h,i,w:r[2],h_:r[3],read:null,file:url,gen:this.store.gen,ep:h.ep};
    h.fly.add(i);this.jobs.push(j);this.stats.files++;
    /* (a job is on its way until its bitmap comes: COPY_FLY counts it, and busy() keeps the store's turns going) */
    const off=()=>{const k=this.jobs.indexOf(j);if(k>=0)this.jobs.splice(k,1);};
    /* (_end lets go of a bitmap that comes for a hold given back, a lost context or a renewed sheet meanwhile) */
    this._fileBytes(url).then(blob=>this._live(j)?createImageBitmap(blob,r[0],r[1],r[2],r[3]):null).then(b=>{off();this._end(j,b||null);},error=>{
      off();
      /* (the phone could not give this file, or decode it: its frames are read back from now on, one a turn) */
      if(!(error&&error.code==='copy_file_gone')){this.noFile.add(url);this.stats.fileFails++;}
      this._end(j,null);
    });
    return true;
  }
  /* a file's bytes, the phone's own copy (Textures._fetch as a restore asks it), kept while copies of it are asked for
     and COPY_FILE_KEEP_MS after */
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
  /* (a copy of the file on its way, or a hold of it with frames still to make) */
  _fileWanted(url){
    for(const j of this.jobs)if(j.file===url)return true;
    for(const h of this.holds){
      if(h.gone||h.sheet._gone)continue;
      const f=h.sheet._f;
      if((f.url===url||f.stand&&f.stand.url===url)&&h.got.size-h.old+h.fly.size<h.frames.length)return true;
    }
    return false;
  }
  /* One turn, in the store's: the reads whose fence has passed are collected, then copies are started while the
     turn's time lasts (at most COPY_FLY on their way; WebGL 1, one a turn). */
  turn(t0,limit){
    const st=this.store.stage;
    if(!st.renderer||st.fallen||st._gone())return;
    if(!this.jobs.length&&!this.holds.size)return;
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
    /* (started: copies begun this turn; synced: WebGL 1's reads back at once, one a turn) */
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
        /* (WEBGL 1'S COPIES COME FROM THE FILE: no read, no wait) */
        if(fromFile&&this._fromFile(h,i,pic.file)){started++;continue;}
        if(!st.gl2&&started)break;
        const read=st.copyFrame(src,fr.src.width,fr.src.height,fr.x,fr.y,fr.w,fr.h);
        if(!read)continue;
        const j={n:++this.seq,h,i,w:fr.w,h_:fr.h,read,gen:this.store.gen,ep:h.ep};
        h.fly.add(i);this.jobs.push(j);started++;if(!st.gl2)synced++;
        /* (WebGL 1 read at once: its pixels are here) */
        if(read.px){j.read=null;this.jobs.pop();this.stats.reads++;this._bitmap(j,read.px);}
      }
    }
    const ms=performance.now()-s;
    if(ms>this.stats.longestMs)this.stats.longestMs=ms;
  }
  /* the read-back pixels made straight (on the thread, their buffer handed over and back, or on the page), then a
     bitmap on the page */
  _bitmap(j,px){
    const T=this.store,w=T._thread();
    if(w){
      const key='p'+j.n,live=()=>this._live(j);
      /* (the thread let go: the frame is read again on the next turn, made on the page) */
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
  /* a copy came (or did not: the frame is asked for again on a later turn) */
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
    /* (A PICTURE HELD BY THE PARTS DRAWN: by picture, its parts; their bytes, counted in `bytes`; how many were made,
       let go, and how many pictures went back to being held whole) */
    this.parts=new Map();this.partBytes=0;this.partsMade=0;this.partsFreed=0;this.partsLeft=0;
    /* bytes: the pictures on the GPU; targetBytes: the render targets and the back buffer, as of the last render
       (deckBytes of it: what THE UPPER DECK's two canvases hold beside the context's buffer); peak: the most of both
       at once */
    this.bytes=0;this.targetBytes=0;this.deckBytes=0;this.peak=0;
    /* what the stage holds in graphics memory beside the pictures and the targets, by its holder's name (account) */
    this.others=new Map();this.otherBytes=0;
    /* THE BALANCE: the base and the ceiling of the budget, the floor and the room as of the last turn, the budget
       those make (_budget) unless a suite or a lab set one (held), the last regret and the last turn, and the pictures
       let go lately: files by their key (ghosts), module pictures by themselves (modGhosts) */
    this.base=APPLE_WEBKIT?PIC_BUDGET_APPLE:PIC_BUDGET_BYTES;this.ceiling=Math.max(this.base,ceilingNow(APPLE_WEBKIT));
    /* (THE SYSTEM'S MEMORY WARNING: the budget while one lasts is at most this) */
    this.warnBudget=WARN_BUDGET;
    this.floor=0;this.room=0;this._budget=this.base;this.held=false;this.balanceOn=balanceNow();
    this.regretMs=REGRET_MS;this.ghostMs=GHOST_MS;this.roomQuietMs=ROOM_QUIET_MS;this.roomHalfMs=ROOM_HALF_MS;
    this.regretAt=-1e9;this.balanceAt=0;this.ghosts=new Map();this.modGhosts=new WeakMap();
    this.graceMs=PIC_GRACE_MS;this._idleMs=FILE_IDLE_MS;
    /* the file pictures, by URL; the ones whose bytes are here, waiting or going up; gen moves with every context
       loss, so bytes asked for before a loss are never uploaded after it */
    this.files=new Map();this.queue=[];this.gen=0;
    /* the picture going up, and the one decoded ahead of it */
    this.cur=null;this.ahead=null;
    this.task=null;this.timer=0;this.sweeper=0;this.pumped=0;this.rate=0;
    this.frameMs=UPLOAD_FRAME_MS;this.quietMs=UPLOAD_QUIET_MS;this.frameBytes=UPLOAD_FRAME_BYTES;this.quietBytes=UPLOAD_QUIET_BYTES;
    this.pace=0;this.waited=0;this.rendersSeen=0;this.frameSeen=0;this.trimmedAt=0;
    /* what Textures.get last answered: the picture's rectangle inside its texture; for a picture of the store drawn as
       a picture of its own, its file, which picture of the file it is (PicFile.copies) and the texture it is in, which
       Textures.level makes its smaller copies from (D9); lastFile is null for anything else */
    this.rect={x:0,y:0,w:0,h:0};this.lastFile=null;this.lastPart=0;this.lastPic=null;
    /* what the store's smaller copies hold, all files together (counted in `bytes` as well) */
    this.copyBytes=0;
    /* the Surface whose layer is being built, and that build's time (Textures.begin) */
    this.by=null;this.now=0;
    /* whether this device draws file pictures from compressed pages: its GPU reads ASTC (asked of the context, and
       again when a lost one is back) and nothing turned the pages off (`pagesOff`: the lab, a suite). The manifests
       read so far, by URL: the page's own map (MANIFESTS), so one read ahead before this stage drew is here already.
       The upload rate of blocks, in texels a millisecond like `rate`. */
    this.pagesOff=false;this.astc=false;this.manifests=MANIFESTS;this.rateBlocks=0;
    /* the list being read ahead between matches (prefetch), if one is: the last asked of those being read (pres, the
       ones asked alongside it included) */
    this.pre=null;this.pres=new Set();
    /* the picture thread (null until the first file picture is asked for; threadOff once it is let go, or set by a
       lab or a suite that wants the page to decode), what the page waits on it for, and the watch on its answers */
    this.thread=null;this.threadOff=false;this.threadSeq=0;this.threadWait=new Map();this.threadTimer=0;
    this.frameCopies=new FrameCopies(this);
    this.threadTickMs=THREAD_TICK_MS;
    /* the version of the file pictures drawn: '' until one is up, then 'astc' on a device that draws pages (even if
       some table fell back to its WebP: pageMisses counts those) or 'webp' (today's sheets as RGBA) */
    this.set='';
    this.stats={loads:0,uploads:0,bands:0,failed:0,restored:0,longestMs:0,decodedBytes:0,decodedPeak:0,
      waits:0,turnsPlay:0,turnsQuiet:0,turnsRestore:0,turnsAway:0,evicted:0,overBytes:0,
      pagesUp:0,pageMisses:0,pageMissWhy:'',pageAgain:0,threadDecodes:0,threadFails:0,handed:0,handedBytes:0,
      standLooks:0,standIns:0,standSkips:0,standDraws:0,holds:0,holdSkips:0,keeps:0,yields:0,rooms:0,roomShort:0,
      capped:0,turnBytesTop:0,bytesBack:0,rebuilds:0,quietDrops:0,regrets:0,regretBytes:0,idleRegrets:0,roomTop:0,budgetTop:0,warned:0};
    this.standMax=STAND_MAX_BYTES;this.standWaitMs=STAND_WAIT_MS;this.standGone=[];
    linkWatch();
    this._probe();
    stage.onLost.add(()=>this._lost());
    stage.onRestored.add(()=>this._restored());
    stage.onFallback.add(()=>this._lost());
  }
  /* THE SYSTEM'S MEMORY WARNING (memoryWarning): the room goes and the cache turns now, under the warning's budget */
  warned(){this.room=0;this.stats.warned++;this._trim();}
  _count(n){this.bytes+=n;const all=this.bytes+this.targetBytes+this.otherBytes;if(all>this.peak)this.peak=all;}
  /* THE BALANCE (at PIC_CEILING_APPLE has the whole of it): the budget the count is held against, and a file's idle
     time. Either set from outside (a suite, a lab), the store holds at what it was given and the balance rests for it:
     the store is then the fixed one it was before the balance, so a suite that prices the cache's rules prices those. */
  get budget(){return this._budget;}
  set budget(n){this._budget=n;this.held=true;}
  get idleMs(){return this._idleMs;}
  set idleMs(n){this._idleMs=n;this.held=true;}
  get balancing(){return this.balanceOn&&!this.held;}
  /* The balance's turn, at the head of every turn of the cache and before a read of whether a picture fits: the room
     gives back what no regret asked for lately, and the budget is the floor and the room within the base and the
     ceiling. `more`, `skip`: a growth the cache's turn makes room for (ROOM FIRST), in the floor where it will be drawn
     from (a module's picture or a copy made at a draw, skip null; a file a view holds or a list names), so the cache
     keeps its room beside it. Answers the lists' names (_named) when it read them, for the cache's turn to use. */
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
  /* THE FLOOR: what cannot go now. The pictures a view holds (a stand-in while its sheet waits too) or a list names,
     their smaller copies, the parts drawn, every render target and the others' accounts. */
  _floor(named){
    let n=this.targetBytes+this.otherBytes+this.partBytes;
    for(const f of this.files.values()){
      if(!(f.handles.size||f.owner||named.files.has(f)))continue;
      n+=f.copyBytes;for(const p of f.pics)if(p.live)n+=p.bytes;
    }
    for(const [img,e] of this.map)if(e.live&&(e.users?e.users.size>0:named.by.has(img)))n+=e.w*e.h*4;
    return n;
  }
  /* A picture the cache let go: why (its idle time, or the budget), when, and how much it held, so a picture asked
     for again soon is known (_regret). Files by their key, at most GHOSTS_MAX of them (the oldest go first). */
  _ghost(f,bytes,idle){
    const G=this.ghosts;
    G.delete(f.key);G.set(f.key,{at:performance.now(),bytes,idle,x:f.idleX||1});
    if(G.size>GHOSTS_MAX)for(const k of G.keys()){G.delete(k);if(G.size<=GHOSTS_MAX)break;}
  }
  /* A picture let go comes back (a file asked for again, a module's picture drawn again): let go for the budget within
     regretMs, the room grows by what it holds; let go for its idle time within ghostMs, its next life is twice as
     long. Answers its idle factor. */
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
  /* ROOM FIRST (Integration, 13:21 UTC 12 Dec 2026, from Measurement's read of the shipped mix: on Apple's 80 MiB at 3x
     on fast 4G the count peaked at 80.3 to 82.6 MiB while one to five module pictures were let go, because every
     growth was counted after it had gone up and the cache's turn let pictures go only once the count had passed the
     budget). Before graphics memory grows by n bytes, a page or a WebP going up, a module's picture made or made again
     or its canvas grown, a smaller copy, the cache's turn runs wherever the count would pass the budget, with those n
     counted as there already: what may go goes first, the least recently drawn first. What may not (pinned, named, drawn
     in the last graceMs, and `skip`, the file growing) stays, and the growth goes ahead all the same: a
     picture a draw needs is never refused, and overBytes says by how much the store passed. Counted: rooms, the turns
     it ran; roomShort, the times it could not make room enough. One turn a render that falls short: within that render
     nothing more can go, so the next growth does not look again. Not covered: the render targets, which the engine
     makes in a render and the store sees after it (rendered()), and the accounts (account()), which say what is
     already made. */
  _room(n,skip){
    if(!(n>0)||this.bytes+this.targetBytes+this.otherBytes+n<=this.budget)return;
    const renders=this.stage.renders;
    if(this.roomShortAt===renders)return;
    this.stats.rooms++;
    if(this._trim(n,skip)>0){this.stats.roomShort++;this.roomShortAt=renders;}
  }
  /* Graphics memory that is neither a picture of the store's nor a render target it sees (the Painter's smaller
     copies, its coverage and gradient atlases): its holder says what it holds NOW, in bytes, under a name of its own,
     every time that changes; 0 takes it back. One number a name: a second call replaces the first. It is counted with
     everything else, in total, in peak (texMb) and against the budget, and the report lists it by name (`others`). A
     lost context holds nothing: every account is 0 from the loss on, and the holder says again what it has made
     again. */
  account(name,bytes){
    const k=typeof name==='string'?name:'',n=Number.isFinite(bytes)&&bytes>0?Math.round(bytes):0;
    if(!k||this.stage.lost&&n)return;
    const was=this.others.get(k)||0;
    if(n)this.others.set(k,n);else this.others.delete(k);
    this.otherBytes+=n-was;
    this._count(0);
    if(n>was&&this.bytes+this.targetBytes+this.otherBytes>this.budget)this._sweepSoon();
  }
  /* whether this context reads ASTC (the extension is the whole test: LDR 5x5 comes with it) */
  _probe(){
    let on=false;
    try{const gl=this.stage.gl;on=!this.pagesOff&&!storeKindWebp()&&!!gl&&!!gl.getExtension('WEBGL_compressed_texture_astc');}catch(_){}
    this.astc=on;
  }
  /* ---- file pictures ---- */
  /* surface.sheet: see GpuSurface.sheet for the contract. */
  sheet(surface,url,options){
    const key=typeof url==='string'?url:'';
    if(!key){
      if(surface&&surface.strict){const e=new Error('sheet_arguments: a file picture is asked for by its URL');e.code='sheet_arguments';throw e;}
      return null;
    }
    const o=options||{},g=o.pages;
    const paged=!!g&&typeof g.manifest==='string'&&!!g.manifest&&typeof g.table==='string'&&TABLE_NAME.test(g.table);
    /* (the half-size picture of a file is another picture than the file itself where this device draws it from pages of
       its own. Where it draws WebP there is no half-size file: until the store makes a half copy at upload, the
       picture is the file itself, held once however many views ask for either) */
    const half=o.half===true&&paged&&this.astc,name=half?key+'#half':key;
    let f=this.files.get(name);
    if(!f){
      f=new PicFile(this,name,key);f.half=half;this.files.set(name,f);
      /* (THE BALANCE: asked for again after the cache let it go) */
      const ghost=this.balancing?this.ghosts.get(name):null;
      if(ghost){this.ghosts.delete(name);f.idleX=this._regret(ghost,performance.now());f.cameBack=true;}
    }
    if(Array.isArray(o.rects)&&!f.rects){
      f.rects=o.rects;f.size=Array.isArray(o.size)&&o.size.length===2?o.size:null;
      /* (asked first without its frames, and here already: its frames get their places now) */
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
  /* a picture a view holds that a lost context took: its bytes are asked for again (a draw alone never starts a
     download: a picture no view holds stays away) */
  want(f){
    if(f.dead||!f.handles.size||this.stage.lost||this.stage.fallen)return;
    if(f.state==='lost')this._load(f,'restore');
  }
  /* (fresh: past the HTTP cache, a page whose bytes were no page read once more: _unread; own: a picture a lost context
     took, at a content address, read from the phone's own copy, cache 'force-cache', the network only for a file it
     holds none of: the park module's THE RETURN READS THE PHONE'S OWN COPY) */
  _fetch(url,first,fresh,own){
    const o={credentials:'same-origin'};if(first)o.priority='high';if(fresh)o.cache='reload';else if(own&&String(url).includes('?v='))o.cache='force-cache';
    const once=()=>fetch(url,Object.assign({},o)).then(r=>{
      if(!r.ok){const e=new Error('picture_http_'+r.status);e.status=r.status;throw e;}
      return r.blob();
    });
    return once().catch(error=>error&&error.status>=400&&error.status<500?Promise.reject(error)
      :new Promise(resolve=>setTimeout(resolve,STORE_FETCH_RETRY_MS)).then(once));
  }
  /* The picture's bytes are asked for (the module's own download, or a fetch) and wait their turn in the queue as
     they came: a Blob or bytes, not decoded yet, or an ImageBitmap the module decoded on a thread of its own. */
  _load(f,why){
    if(f.dead||f.state==='loading'||f.state==='waiting'||f.state==='decoding'||f.state==='uploading')return;
    if(this.stage.fallen){f.state='lost';return;}
    const gen=this.gen;
    f.state='loading';f.error='';f.again=why==='restore';this.stats.loads++;
    /* (asked before a context loss, or for a picture nobody holds any more: never uploaded) */
    const live=()=>!f.dead&&gen===this.gen&&f.state==='loading';
    /* which version this device draws it from is decided here, once, before a byte of either is asked for */
    if(f.kind===''&&!(f.pages&&this.astc))f.kind='webp';
    if(f.kind==='astc'&&!this.astc){this._miss(f,why,'gpu');return;}
    if(f.kind!=='webp'){this._standSoon(f);this._loadPages(f,why,live);return;}
    this._thread();
    this._ask(f,f.url,why).then(data=>{
      if(!live()){closeBitmap(data);return;}
      const bitmap=isBitmap(data);
      if(!bitmap&&!(typeof Blob!=='undefined'&&data instanceof Blob)&&!(data instanceof ArrayBuffer)&&!ArrayBuffer.isView(data)){this._failed(f,'picture_bytes');return;}
      f.data=data;f.state='waiting';
      /* (a bitmap is a decoded copy from the moment it is handed over) */
      if(bitmap)this._decoded(f,data.width*data.height*4);
      this.queue.push(f);this._kick();
    },error=>{
      if(!live())return;
      const code=error&&error.code,text=error&&error.message;
      this._failed(f,typeof code==='string'&&code?code:typeof text==='string'&&text?text.slice(0,80):'load');
    }).catch(error=>{this._failed(f,'store');this.stage._fault(error);});
  }
  /* a download: the module's own (the URL, why, and whether a board waits on it; fresh, past the HTTP cache) or a
     fetch (a restore's from the phone's own copy) */
  _ask(f,url,why,fresh){
    try{return Promise.resolve(f.load?f.load(url,why,fresh?{first:f.first,fresh:true}:{first:f.first}):this._fetch(url,f.first,fresh,why==='restore'));}catch(error){return Promise.reject(error);}
  }
  /* A picture with pages, on a device that draws pages: its size's manifest (read once), then where its frames stand
     (pagesOf, held to the page sizes the manifest gives), then its pages' bytes, all of them before any goes up.
     Whatever does not hold ends in its WebP (_miss). */
  _loadPages(f,why,live){
    const miss=reason=>{if(live())this._miss(f,why,reason);};
    const pages=plan=>{
      Promise.all(plan.urls.map((url,i)=>this._page(f,url,why,live).then(bytes=>readPage(bytes,plan.sizes[i][0],plan.sizes[i][1])||this._unread(f,url,why,live,plan.sizes[i])))).then(all=>{
        /* (pages that will not go up, the picture let go while they came or one of them missing: their bytes back) */
        const back=()=>{for(const b of all)this.stats.bytesBack+=bytesBack(b);};
        if(!live()){back();return;}
        const blocks=[];let n=0;
        for(const b of all){
          if(!b){back();miss('page');return;}
          blocks.push(b);n+=b.byteLength;
        }
        f.data=blocks;f.state='waiting';
        /* (a page's bytes are what the GPU will hold: here they count as a decoded copy does, until they are up) */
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
  /* A page's bytes. A READ THAT DID NOT COME (no answer, a stall the module's line let go, a server's 5xx) is read
     again at once and, if that one does not come either, once more PAGE_AGAIN_MS on, before its sheet goes to its WebP
     (park-board 3m on a store board, 13 Dec 2026: a page whose read missed once sent its sheet to its WebP at once, at
     about six times its pages' graphics memory; the manifest's case, MANIFEST_AGAIN_MS). An answer of 400 to 499 (the
     page is not there) goes to the WebP at once; bytes that came and are no page (readPage) are read once more first
     (_unread). Each read asked again is counted (pageAgain); a picture let go meanwhile asks nothing more. */
  _page(f,url,why,live){
    const came=error=>!!error&&error.status>=400&&error.status<500;
    const read=()=>this._ask(f,url,why).then(bytesOf);
    const again=error=>{if(came(error)||!live())return Promise.reject(error);this.stats.pageAgain++;return read();};
    return read().catch(again).catch(error=>came(error)||!live()?Promise.reject(error)
      :new Promise(resolve=>setTimeout(resolve,PAGE_AGAIN_MS)).then(()=>again(error)));
  }
  /* A page whose bytes came and are no page (short, another format: an answer cut short, a cache's bad copy): read
     once more at once, past the HTTP cache (the module's download asked with fresh, the store's own fetch with cache
     'reload'), before its sheet goes to its WebP (the store thread's read of park-board 3m on a store board, 13 Dec
     2026: the Lifeguard Capybara's page answered once with bytes that do not decode sent its sheet to its WebP at once).
     Its blocks, or null where that read is no page either or does not come. Counted as a read asked again (pageAgain). */
  _unread(f,url,why,live,size){
    if(!live())return Promise.resolve(null);
    this.stats.pageAgain++;
    return this._ask(f,url,why,true).then(bytesOf).then(bytes=>readPage(bytes,size[0],size[1]),()=>null);
  }
  /* a size's manifest, read once for every picture that names it. One that came and is not one this store reads (an
     answer of 400 to 499, bytes that are no manifest) is asked for again after MANIFEST_RETRY_MS, by the next picture
     that names it. A READ THAT DID NOT COME (a stall the module's line let go, the link gone for a moment, a server's
     5xx: the phone round's Galaxy A50, 13 Dec 2026, a busy opening's manifest read failing once sent 12 and 13 of its
     sheets to their WebP for the whole 30 s, at about six times their pages' graphics memory) is read once more at
     once, for every picture waiting on it; and if that one does not come either, asked for again by the next picture
     MANIFEST_AGAIN_MS on. */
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
  /* WOULD IT FIT, AND A HOLD (Scenery's g2, Integration 07:59 UTC 12 Dec 2026: a new player's first figures up as
     pictures in the lobby, before Play). fits(url, options): whether this sheet, up as this store would upload it here,
     keeps what is up and what is on its way (_coming) within the budget; a sheet already up or on its way adds nothing
     and fits. Read-only. hold(url, options): the sheet asked with no Surface (sheet(null, ...)), pinned while its
     handle is held and given back by its release(); null where it would not fit (counted, holdSkips), else counted
     (holds). options as a Surface's sheet(). */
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
  /* (what a sheet not up would hold in graphics memory once up: its pages where this GPU reads ASTC, the manifest's
     plan of them where the store has read its size's manifest and its size's pages otherwise; else four bytes a
     pixel; 0 where its size is not known) */
  _upBytes(key,o,paged,half){
    const g=o.pages,sz=s=>Array.isArray(s)&&s.length===2&&s[0]>0&&s[1]>0?s:null,size=sz(o.size);
    if(paged&&this.astc){
      const e=this.manifests.get(g.manifest),m=e&&e.data;
      if(m){
        const plan=planOf({pages:{table:g.table,rects:Array.isArray(g.rects)?g.rects:null,size:sz(g.size)},rects:Array.isArray(o.rects)?o.rects:null,size},m);
        if(typeof plan!=='string'){let w=0;for(const s of plan.sizes)w+=pageBytes(s[0],s[1]);return w;}
        /* (a manifest that does not list it or lays it out otherwise: its WebP, as the store would draw it) */
        if(!half)return size?size[0]*size[1]*4:0;
      }
      const s=sz(g.size)||size,w=s?pagesBytes(Array.isArray(g.rects)?g.rects:o.rects,s):0;
      return w>0?w:s?pageBytes(s[0],s[1]):0;
    }
    return size?size[0]*size[1]*4:0;
  }
  /* The GPU bytes of the pictures on their way (asked, not all up yet) as each will stand there: its pages, a WebP four
     bytes a pixel, a file whose version is not chosen yet as its pages (what a store sheet becomes); what is up of
     them is in `bytes` already. */
  _coming(skip){
    let n=0;
    for(const f of this.files.values()){
      if(f===skip||f.dead||f.state!=='loading'&&f.state!=='waiting'&&f.state!=='decoding'&&f.state!=='uploading')continue;
      let w=0;
      if(f.kind==='astc'&&f.plan){for(const s of f.plan.sizes)w+=pageBytes(s[0],s[1]);}
      else{
        const paged=f.kind===''&&!!f.pages&&this.astc,s=paged?f.pages.size||f.size:f.size;
        /* (pages not planned yet: as pagesOf lays them out, kept on the file while its rectangles stand) */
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
  /* A picture with pages is drawn from its WebP after all: counted, with the reason, and loaded as any file picture.
     (Pages it had before a context loss went with the context: their textures are let go.) */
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
  /* A waiting picture's turn: decoded by the browser (off the page's thread in Chromium; WebKit decodes at the
     bitmap's first use, on the page, which is the first band's cost there), or the module's own bitmap as it is. */
  _open(f){
    const data=f.data,gen=this.gen;
    f.data=null;f.state='decoding';
    if(Array.isArray(data)){this._paged(f,data);return;}
    if(isBitmap(data)){this._arrived(f,data);return;}
    const live=()=>!f.dead&&gen===this.gen&&f.state==='decoding';
    let blob=null;
    try{blob=typeof Blob!=='undefined'&&data instanceof Blob?data:new Blob([data]);}catch(_){}
    /* on the page. `unfit`: the thread could not decode this file; if the page can, the thread is the one at fault */
    const page=unfit=>{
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
    /* (the file stays with the page until every row is up: where the thread cannot go on, the page decodes it) */
    f.kept=blob;
    this._threadWatch();
  }
  /* ---- the picture thread, from the page's side ---- */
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
    /* (the thread answers: whatever else waits on it starts its wait again) */
    for(const q of this.threadWait.values())q.ticks=0;
    if(d.t==='open'){
      const q=this.threadWait.get(d.id);
      if(!q)return;
      this.threadWait.delete(d.id);
      /* (the page tries the same file: one neither can decode is a failed picture, one only the thread could not is
         a thread to let go) */
      if(d.fail){if(q.live()){q.f.kept=null;q.page(true);}return;}
      if(!q.live()){this._threadClose(d.id);this._kick();return;}
      this.stats.threadDecodes++;
      /* (the decoded picture stays on the thread: the page holds its size and its name there) */
      this._arrived(q.f,{width:d.w|0,height:d.h|0,wid:d.id});
      this._kick();
    }else if(d.t==='copy'){
      const q=this.threadWait.get('p'+d.n);
      if(!q)return;
      /* (pixels the thread could not make straight: the thread is let go, the frame read again) */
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
  /* a decoded picture is let go: the page's own bitmap, or the thread's by its name there */
  _let(b){if(b&&b.wid)this._threadClose(b.wid);else closeBitmap(b);}
  /* One timer while the page waits on the thread. An answer that does not come ends the thread, not the picture. A
     look that came late itself says the page was held or asleep, not the thread: that wait is not counted. */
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
  /* The thread is let go for the page's life. What waited for its decode is decoded on the page; a picture that was
     going up from a copy the thread held is decoded again on the page, from the file the page kept, and goes up
     again from its first row (nothing is asked of the network, and what it holds in graphics memory stays counted). */
  _threadFail(){
    if(this.threadOff)return;
    this.stats.threadFails++;
    const wait=[...this.threadWait.values()];
    this._threadEnd();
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
  /* a picture's bytes as they came, its decoded copy and the band cut from it are let go; its pages' bytes, up by
     now or never going up, are given back to the browser at once (A PAGE'S BYTES GIVEN BACK ONCE THEY ARE UP) */
  _shed(f){
    const pages=Array.isArray(f.blocks)?f.blocks:Array.isArray(f.data)?f.data:null;
    if(pages)for(const v of pages)this.stats.bytesBack+=bytesBack(v);
    closeBitmap(f.data);f.data=null;f.blocks=null;f.kept=null;
    if(f.bitmap){this._let(f.bitmap);f.bitmap=null;}
    if(f.band){closeBitmap(f.band);f.band=null;}
    if(f.decoded)this._decoded(f,0);
    f.cutting=false;
  }
  /* A picture's pages are here: its textures are laid out the first time (one a page, its frames' places from the
     plan); they go up when its turn comes. There is nothing to decode: the bytes are what the GPU holds. */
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
  /* The decoded picture is here: laid out as textures the first time (its pieces, its frames' places); it goes up
     when its turn comes. */
  _arrived(f,bitmap){
    const w=bitmap.width|0,h=bitmap.height|0;
    if(f.owner&&!this._standRoom(w*h*4)){this._let(bitmap);this.stats.standSkips++;this._standDrop(f.owner);this._kick();return;}
    if(!(w>0&&h>0)){this._let(bitmap);this._failed(f,'decode');return;}
    if(!f.pics.length||f.w!==w||f.h!==h){
      if(f.pics.length){this._let(bitmap);this._failed(f,'size');return;}
      /* (a picture with no frames named is drawn whole, so it is one texture or none) */
      const cuts=w>PIC_MAX_SIDE?null:h<=PIC_MAX_SIDE?[0]:f.rects?sheetCuts(f.rects,h,PIC_MAX_SIDE):null;
      if(!cuts){this._let(bitmap);f.w=0;f.h=0;this._failed(f,'oversize');return;}
      f.w=w;f.h=h;f.cuts=cuts;
      f.pics=cuts.map((y,i)=>new Pic(f,y,w,(i+1<cuts.length?cuts[i+1]:h)-y));
      if(f.rects)this._map(f);
    }
    f.bitmap=bitmap;f.band=null;f.cutting=false;f.at=0;f.state='uploading';
    this._decoded(f,w*h*4);
  }
  /* each named rectangle's place: five numbers a row (piece, x, y, w, h; piece -1 for a row with no drawing) */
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
  /* A piece's texture: a source with no picture of its own, so the engine only makes its storage (empty, at its first
     bind, and again after a context loss) and the store fills it, rows at a time. */
  _alloc(pic){
    const P=this.stage.P;
    pic.src=new P.TextureSource({width:pic.width,height:pic.height,resolution:1,format:pic.blocks?PAGE_ENGINE_FORMAT:'rgba8unorm',
      alphaMode:'premultiplied-alpha',autoGenerateMipmaps:false,addressMode:'clamp-to-edge',scaleMode:'linear',antialias:false});
    /* (a page: the engine would make RGBA storage for a source it knows no upload for; as a compressed source with no
       level to upload it makes none, and the store makes the page's own, _putBlocks) */
    if(pic.blocks){pic.src.uploadMethodId='compressed';pic.src.resource=[];}
    pic.rows=0;pic.ready=false;pic.stored=false;
  }
  /* One band of a page: whole rows of blocks from the page's next row on, a view of the file's own bytes. WebGL 2
     makes the page's storage once and fills it rows at a time; WebGL 1 has no call that makes compressed storage
     without its bytes, so there a page goes up in one. */
  _putBlocks(pic,blocks,ms,room){
    const st=this.stage,gl=st.gl,ts=st.renderer.texture,W=pic.width,H=pic.height;
    const s=performance.now();
    ts._activateLocation(0);ts.bindSource(pic.src,0);
    let h=H-pic.rows;
    if(st.gl2){
      if(!pic.stored){gl.texStorage2D(gl.TEXTURE_2D,1,GL_COMPRESSED_RGBA_ASTC_5x5,W,H);pic.stored=true;}
      const row=pageRowBytes(W),from=pic.rows/PAGE_BLOCK*row;
      /* (no more block rows than the turn's bytes left hold: BYTES A TURN; one at least) */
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
  /* A whole bitmap (a band, or a small picture) into a piece from its row y on: the same upload a picture's own
     texture gets (premultiplied, no colour conversion), so the texels are the same bytes. */
  _put(pic,from,y){
    const gl=this.stage.gl,ts=this.stage.renderer.texture;
    ts._activateLocation(0);ts.bindSource(pic.src,0);
    if(!ts._premultiplyAlpha){ts._premultiplyAlpha=true;gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);}
    gl.texSubImage2D(gl.TEXTURE_2D,0,0,y,gl.RGBA,gl.UNSIGNED_BYTE,from);
  }
  /* The next band of the picture that is going up, cut into a bitmap of its own, sized to take about `ms`. */
  _cut(f,ms){
    const pic=f.pics[f.at],gen=this.gen,bitmap=f.bitmap;
    /* (a picture no larger than a first band is one band, as it is one upload when the page holds its bitmap) */
    const small=!!bitmap.wid&&f.pics.length===1&&pic.rows===0&&pic.width*pic.height<=UPLOAD_FIRST_TEXELS;
    const rows=small?pic.height:Math.min(bandRows(this.rate,ms,pic.width,pic.height-pic.rows),Math.max(UPLOAD_MIN_ROWS,Math.floor(this.frameBytes/(pic.width*4))));
    f.cutting=true;
    const s=performance.now();
    if(bitmap.wid){
      /* (cut on the thread: the band comes back the page's own, and the cut costs the page its two messages) */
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
    /* (what the cut costs the page inside the call is part of what the band costs) */
    const cutMs=performance.now()-s;
    p.then(band=>{
      if(f.dead||gen!==this.gen||f.state!=='uploading'||f.bitmap!==bitmap){closeBitmap(band);return;}
      f.cutting=false;f.band=band;f.bandMs=cutMs;
      this._kick();
    },()=>{if(!f.dead&&gen===this.gen&&f.bitmap===bitmap){this._failed(f,'cut');this._kick();}});
  }
  /* The picture to take next: one a draw asked for just now (or one the board showed when the context was lost: back)
     before one that is only held, the one already decoded ahead before one still waiting, then first come first. */
  _next(){
    const now=performance.now();
    let best=null,most=-1;
    for(const f of this.queue){
      if(f.dead||f===this.cur)continue;
      const score=(f.first||f.back||now-f.askedMs<UPLOAD_URGENT_MS?2:0)+(f===this.ahead?1:0);
      if(score>most){most=score;best=f;}
    }
    return best;
  }
  /* The stage's frame, as the uploads see it (their task in the stage's loop): none in a frame that came late, a
     small share of a frame the board drew in, more of a frame it did not. */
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
      /* THE DISPLAY'S OWN PACE: a play frame's share is of a sixtieth of a second. On a board drawn 120 or 144 times
         a second a frame is half as long or less, and the same share of each would be twice the uploads a second out
         of frames with half the room, so a frame takes its part of the share by its length (1.5 ms and 1 MB of a
         120 Hz frame): the uploads a second, and their part of any frame, as at 60. */
      const T=st.paceMs,part=T>0&&T<FRAME_MS?T/FRAME_MS:1;
      S.turnsPlay++;this._pump(this.frameMs*part,this.frameBytes*part);
    }
    else{S.turnsQuiet++;this._pump(this.quietMs,this.quietBytes);}
  }
  /* One turn of the uploads: the band that is ready goes up and the next one is asked for; one picture at a time.
     budget: its time on the page; bytes: what it may send (BYTES A TURN). */
  _pump(budget,bytes){
    const t0=performance.now(),limit=budget||this.frameMs,cap=bytes>0?bytes:this.frameBytes;
    let sent=0;
    this.pumped=t0;
    if(this.stage.fallen||!this.stage.renderer){this._lost();return;}
    if(this.stage._gone()){this._kick();return;}
    for(;;){
      let f=this.cur;
      if(f&&(f.dead||f.state!=='waiting'&&f.state!=='decoding'&&f.state!=='uploading'))f=this.cur=null;
      if(!f){
        f=this.cur=this._next();
        if(!f)break;
        if(f===this.ahead)this.ahead=null;
      }
      if(f.state==='waiting')this._open(f);
      /* (being decoded, or its next band being cut: nothing to do until it is here) */
      if(f.state!=='uploading'||f.cutting)break;
      try{
        const pic=f.pics[f.at];
        if(sent>0&&this._capped(f,pic,cap-sent)){this.stats.capped++;break;}
        if(!pic.live)this._room(pic.bytes,f);
        if(!pic.src)this._alloc(pic);
        if(!pic.live){pic.live=true;this._count(pic.bytes);}
        if(pic.blocks){
          /* (a page's bytes are here whole and a band is a view of them: a turn takes as many as its time holds) */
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
          const ms=performance.now()-s+(band?f.bandMs:0);
          if(band){closeBitmap(band);f.band=null;}
          pic.rows+=n;this.stats.bands++;
          if(band&&ms>0){const r=pic.width*n/ms;this.rate=this.rate>0?(this.rate+r)/2:r;}
          if(pic.rows>=pic.height){pic.ready=true;f.at++;}
          if(f.at>=f.pics.length){
            this._unqueue(f);this._up(f);
            if(performance.now()-t0>=limit)break;
            if(sent>=cap){this.stats.capped++;break;}
            continue;
          }
        }
        this._cut(f,limit);
      }catch(error){this._failed(f,'upload');this.stage._fault(error);continue;}
      break;
    }
    /* the next picture is decoded while this one goes up */
    const c=this.cur;
    if(c&&c.state==='uploading'&&!this.ahead){
      const n=this._next();
      if(n&&n.state==='waiting'&&!c.owner&&!n.owner){this.ahead=n;this._open(n);}
    }
    /* D10's frame copies take what is left of the turn (one at least) */
    try{this.frameCopies.turn(t0,limit);}catch(error){this.stage._fault(error);}
    const took=performance.now()-t0;
    if(took>this.stats.longestMs)this.stats.longestMs=took;
    if(sent>this.stats.turnBytesTop)this.stats.turnBytesTop=sent;
    this._kick();
  }
  /* (BYTES A TURN) whether picture pic of file f waits for the next turn, `room` bytes being left in this one: none
     left, or a page's next row of blocks (its whole on WebGL 1: one call), a small picture (one band) or a band
     already cut, larger than what is left */
  _capped(f,pic,room){
    if(!(room>0))return true;
    if(pic.blocks)return (this.stage.gl2?pageRowBytes(pic.width):f.blocks[f.at].byteLength)>room;
    if(f.band)return f.band.width*f.band.height*4>room;
    return isBitmap(f.bitmap)&&f.pics.length===1&&pic.rows===0&&pic.width*pic.height<=UPLOAD_FIRST_TEXELS&&pic.width*pic.height*4>room;
  }
  /* every row of a picture is up: its decoded copy goes, the layers that drew from it before are built again, and
     the views that hold it are told (never inside the call that asked for it: from the frame's own task) */
  _up(f){
    this._shed(f);
    const again=f.uploads>0;
    f.uploads++;f.state='ready';f.again=false;f.back=false;f.seenMs=f.drawnMs=performance.now();this.stats.uploads++;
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
    /* (the stage's loop sleeps while the page is out of view and while no board is up: a timer goes on meanwhile; and
       while the stage holds its board back for the pictures coming back after a context loss, the timer is their turns,
       one after another: WHEN, IN NUMBERS) */
    if(busy&&!this.timer)this.timer=setTimeout(()=>{
      this.timer=0;
      if(this._backing()){this.stats.turnsRestore++;this._pump(UPLOAD_AWAY_MS,this.quietBytes);return;}
      if(performance.now()-this.pumped<UPLOAD_TIMER_MS){this._kick();return;}
      /* (no turn for UPLOAD_TIMER_MS. Either no frame runs, or the stage's frames run and pass its tasks by: then this
         turn falls inside a frame of the board's) */
      const st=this.stage,running=st.frame!==this.frameSeen;
      this.frameSeen=st.frame;
      if(running){this.stats.turnsPlay++;this._pump(this.frameMs,this.frameBytes);}
      else{this.stats.turnsAway++;this._pump(UPLOAD_AWAY_MS,this.quietBytes);}
    },this._backing()?UPLOAD_BACK_MS:UPLOAD_TIMER_MS);
  }
  /* whether the stage holds its board back for pictures coming back after a context loss, one of them in the queue
     (THE BOARD WHILE THE GRAPHICS ARE AWAY) */
  _backing(){
    const st=this.stage;
    if(st.away!==true||st.lost||st.fallen)return false;
    for(const f of this.queue)if(f.again)return true;
    return false;
  }
  /* How many pictures a view holds that the board showed when the context was lost (up, and named by a display list:
     back, marked in _lost and kept through a loss again before they are up) and that are not up again yet: what the
     board showed. One that failed meanwhile is no longer waited for, nor one only held ahead (an act's next pose: the
     lab's WebKit 3x waited 0.3 s more for those, and the held clock's replay 50 frames). The stage holds its board
     back while any is (Stage.away). (Not the files a draw asked for lately: no render asks while the board is held,
     so after half a second none was, and the cloud's WebKit 2x showed the park board 274 ms after the restore with its
     performers blank 1.1 s more.) */
  restoring(){
    let n=0;
    for(const f of this.files.values())if(f.back&&!f.dead&&f.handles.size&&f.state!=='ready'&&f.state!=='failed')n++;
    return n;
  }
  /* The context went: nothing is on the GPU, so nothing is counted, and nothing decoded for the old context goes up.
     The pictures no view holds (kept for their idle time) are let go at once: there is nothing of them left to keep.
     The smaller copies of every file go (made again at a draw once the file is back up).
     A module-handed picture is uploaded again by the engine, from the module's own bytes, when a draw next names it,
     and counted again then; after a fallback to today's canvases none comes back, and all go. */
  _lost(){
    this.gen++;
    /* (THE BALANCE: the store starts again from what the board draws; nothing let go before the loss is a regret) */
    this.room=0;this.ghosts.clear();this.modGhosts=new WeakMap();
    this.frameCopies.lost();
    this.standGone.length=0;
    for(const f of this.files.values())if(f.standAt){clearTimeout(f.standAt);f.standAt=0;}
    this.queue.length=0;this.cur=null;this.ahead=null;
    /* (what the board showed: back, restoring) */
    let named=null;try{named=this._named().files;}catch(_){named=null;}
    for(const f of [...this.files.values()]){
      if(!f.handles.size){this._drop(f);continue;}
      if(f.state==='ready'&&named&&named.has(f))f.back=true;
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
  /* The context is back: every picture a view holds is asked for again (the browser's cache has the bytes). */
  _restored(){
    this._probe();
    for(const f of this.files.values())if(f.state==='lost'&&f.handles.size)this._load(f,'restore');
  }
  /* ---- the stand-in (STAND_WAIT_MS has the whole of it) ---- */
  _standSoon(f){
    if(f.stand||f.standAt||f.owner||f.dead)return;
    f.standAt=setTimeout(()=>{f.standAt=0;this._standLook(f);},this.standWaitMs);
  }
  _standBytes(){let n=0;for(const f of this.files.values())if(f.owner)for(const p of f.pics)if(p.live)n+=p.bytes;return n;}
  /* under the stand-ins' own ceiling and the budget, with `more` bytes */
  _standRoom(more){
    this._balance();
    return this._standBytes()+more<=this.standMax&&this.bytes+this.targetBytes+this.otherBytes+more<=this.budget;
  }
  _standLook(f){
    const st=this.stage;
    if(f.dead||!f.handles.size||f.kind==='webp'||f.state==='ready'||f.state==='failed'||f.stand||st.lost||st.fallen)return;
    /* (made on the picture thread only) */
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
  /* the WebP's bytes from the device, with no request: the module's look, or the browser's cache where it keeps to it */
  _standFind(f){
    const ok=d=>d&&((typeof Blob!=='undefined'&&d instanceof Blob)||d instanceof ArrayBuffer||ArrayBuffer.isView(d))?d:null;
    if(f.have)return Promise.resolve().then(()=>f.have(f.url)).then(ok,()=>null);
    if(typeof fetch!=='function')return Promise.resolve(null);
    return cacheOnly(f.pages&&f.pages.manifest||f.url).then(yes=>{
      if(!yes)return null;
      let t0=0;
      try{t0=globalThis.performance.now();}catch(_){}
      return fetch(f.url,{cache:'only-if-cached',mode:'same-origin',credentials:'same-origin'})
        .then(r=>!r.ok?null:r.blob().then(b=>new Promise(go=>setTimeout(go,0)).then(()=>cameOver(r.url,t0)?null:b)),()=>null);
    });
  }
  /* the pages are up: the stand-in goes after the next render, when no list names it */
  _standOff(f){
    const s=f.stand;
    f.stand=null;
    if(f.standAt){clearTimeout(f.standAt);f.standAt=0;}
    if(!s)return;
    this.frameCopies.renew(f);
    s.owner=null;
    if(s.state==='ready'){this.standGone.push(s);this._rebuild();}else this._drop(s);
  }
  _standDrop(f){
    if(f.standAt){clearTimeout(f.standAt);f.standAt=0;}
    const s=f.stand;
    if(!s)return;
    f.stand=null;s.owner=null;
    this._drop(s);
  }
  /* pages that fail while the stand-in is up: the stand-in is the picture (nothing is downloaded twice) */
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
    /* (D9's smaller copies made of the stand-in's parts are the picture's now; any of its pages' go with them) */
    this._unlevel(f);
    f.copies=s.copies;f.copyBytes=s.copyBytes;s.copies=null;s.copyBytes=0;
    f.uploads++;f.state='ready';f.back=false;f.seenMs=f.drawnMs=performance.now();this.stats.uploads++;
    if(!this.set)this.set='webp';
    this._rebuild();
    for(const h of [...f.handles])this._tell(h);
    return true;
  }
  /* a view gave a file picture back: once no view holds it, it is the cache's (its idle time starts again; its grace
     does not: THE GRACE COUNTS FROM THE DRAW) */
  gaveBack(f){
    if(f.handles.size||f.dead)return;
    this._standDrop(f);
    f.seenMs=performance.now();f.keptIdle=false;
    this._sweepSoon();
  }
  /* one timer, set for the first picture no view holds that is due to go: its idle time, or (over the budget) the
     last moment it was drawn plus graceMs */
  _sweepSoon(){
    const over=this.bytes+this.targetBytes+this.otherBytes>this.budget;
    let first=Infinity;
    /* (a file a Surface keeps is due only while the count is over the budget: THE FILES KEPT) */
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
  /* every picture a display list names now, with the Surface whose layer names it, and the files of those that are
     file pictures: what the scene draws from, whether or not a layer was built lately. A layer drawn once and not
     again (the ground, a still prop) is built once, so the last build's time says nothing about it; its list does. */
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
  /* THE FILES KEPT (Integration, 08:40 UTC 12 Dec 2026, from the store's trace of a busy minute: 11 re-uploads of
     about 260 KB each, clips of figures still on the board let go by the idle rule and asked again): whether a live
     Surface keeps file f (surface.keep: a figure of its card stands on that board) */
  _kept(f){for(const s of this.stage.surfaces)if(!s.disposed&&s.keeps&&s.keeps.has(f.url))return true;return false;}
  /* The cache's turn (see WHAT STAYS at the head of this section): what is past its idle time goes, but a file a live
     Surface keeps (counted once a time it outlasts its idle time: keeps), and while the count is over the budget the
     least recently drawn of the rest goes too, the kept files last (each one counted: yields), save what was drawn in
     the last graceMs (a file given back since counts from its draw: THE GRACE COUNTS FROM THE DRAW). Nothing a view holds and nothing a display list names is ever a candidate that
     goes. */
  _trim(more,skip){
    const st=this.stage,now=performance.now(),renders=st.renders;
    this.trimmedAt=renders;
    /* (THE BALANCE's turn first: the budget this turn holds the count against) */
    const balanced=this._balance(more,skip);
    let over=this.bytes+this.targetBytes+this.otherBytes+(more>0?more:0)-this.budget,named=null;
    if(balanced)named=balanced;
    if(this.parts.size)over-=this._partsTrim(over>0);
    const can=[];
    for(const [img,e] of this.map){
      /* (the whole of a picture held by its parts, which a draw read after all, goes as a part goes: e.users, wholeBy) */
      const x=e.idleX||1,idle=e.users?e.users.size===0&&renders-e.lastRender>PART_IDLE_RENDERS:renders-e.lastRender>RESIDENT_IDLE_RENDERS*x&&now-e.lastMs>RESIDENT_IDLE_MS*x;
      if(idle||over>0&&now-e.lastMs>=this.graceMs)can.push({at:e.lastMs,idle,img,e,f:null,proven:e.cameBack===true});
    }
    for(const f of this.files.values()){
      if(f.handles.size||f.owner||f===skip)continue;
      const past=now-f.seenMs>=this.idleMs*f.idleX,kept=past||over>0?this._kept(f):false,idle=past&&!kept;
      if(past&&kept&&!f.keptIdle){f.keptIdle=true;this.stats.keeps++;}
      if(idle||over>0&&now-f.drawnMs>=this.graceMs)can.push({at:f.seenMs,idle,img:null,e:null,f,kept,proven:f.cameBack});
    }
    if(can.length){
      /* (the files a board keeps last, as before; before them, THE BALANCE: the pictures that came back once) */
      can.sort((a,b)=>(a.kept?2:a.proven?1:0)-(b.kept?2:b.proven?1:0)||a.at-b.at);
      for(const c of can){
        if(!c.idle&&over<=0)continue;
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
          /* (THE BALANCE: a module's picture let go is known if it is drawn again; its parts are their own) */
          if(!c.e.users&&this.balancing)try{this.modGhosts.set(c.img,{at:now,bytes:c.e.w*c.e.h*4,idle:c.idle,x:c.e.idleX||1});}catch(_){}
          this._free(c.img,c.e);
        }
        if(!c.idle)this.stats.evicted++;
      }
    }
    /* (what is pinned alone passes the budget: the store passes it, and says by how much) */
    if(over>this.stats.overBytes)this.stats.overBytes=over;
    this._sweepSoon();
    return over;
  }
  /* After each render: what the render targets and the back buffer hold now (they change with the layers), the most
     held so far, and the cache's turn every TRIM_EVERY_RENDERS renders (TRIM_TIGHT_RENDERS while over the budget). */
  rendered(){
    if(this.standGone.length)for(const s of this.standGone.splice(0))if(!s.dead)this._drop(s);
    const all=this.bytes+this._targets()+this.otherBytes;
    if(all>this.peak)this.peak=all;
    const since=this.stage.renders-this.trimmedAt;
    if(since>=TRIM_EVERY_RENDERS||all>this.budget&&since>=TRIM_TIGHT_RENDERS)this._trim();
  }
  _targets(){
    const st=this.stage;
    let t=0,deck=0;
    if(!st.lost&&st.renderer){
      if(st.canvas)t+=st.canvas.width*st.canvas.height*4;
      /* THE UPPER DECK's buffers (the final review, 13 Dec 2026: with a deck up the count read low by one to two
         buffers of the stage's size, about 12 MB each at a 3x iPhone's full screen, and with it texMb and what the
         budget is held against). The line above is the context's own buffer: the stage canvas's, or on the bitmap
         path the OffscreenCanvas's, kept at the stage canvas's size (_size). Beside it, on the copy path the deck's
         2D canvas is a second buffer of that size from its first pass on; on the bitmap path the deck's canvas holds
         the bitmap of its last pass and the stage canvas the bitmap of the last lower pass. Each is counted from the
         pass that filled it (_deckOut, _lowOut) until the lobby gives it back (_deckEmpty) or a new size empties it
         (_size); a deck whose layers show nothing is hidden and still holds its last pass. */
      const D=st.deck;
      /* (and THE UPPER DECK'S PATCH WAY's strip) */
      if(D){deck=D.bytes+st.outBytes+(D.patch?D.patch.stripBytes():0);t+=deck;}
      const low=st.lowRT;
      if(low)t+=low.source.pixelWidth*low.source.pixelHeight*4;
      /* (THE STILL BOTTOM OF THE BOARD, KEPT: its target, from the first bottom kept to the Surface's end) */
      const bottom=st.bottom?st.bottom.rt:null;
      if(bottom)t+=bottom.source.pixelWidth*bottom.source.pixelHeight*4;
      /* (THE BOARD KEPT UNDER THE LOOKS: its copy, from a look's first frame to TL_KEEP_IDLE_MS after its last) */
      const kept=st.keep?.rt;
      if(kept)t+=kept.source.pixelWidth*kept.source.pixelHeight*4;
      /* (the knockout's target, THE CELEBRATIONS: from a knockout decided to the end of its window) */
      const ko=st.cel?.rt;
      if(ko)t+=ko.source.pixelWidth*ko.source.pixelHeight*4;
      for(const s of st.surfaces)for(const l of s.layers){const rt=l.rt;if(rt)t+=rt.source.pixelWidth*rt.source.pixelHeight*4;}
    }
    this.targetBytes=t;this.deckBytes=deck;
    return t;
  }
  /* A Surface went (a match's board, a card's replay): the pictures its modules handed its draws go with it at once,
     save one a layer of another Surface names, which becomes that Surface's. Until 11 Dec they waited for the sweep,
     which runs from a render: between two matches nothing renders, so a match's pictures stayed until the next match
     had drawn for 30 seconds (a lab run of 20 matches held two matches' pictures from the second match on). */
  surfaceOff(surface){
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
  /* A file picture goes. `named`: whether a display list names one of its pictures, where the caller has looked
     already (the cache's turn lets go only what no list names); left out, it is looked at here. */
  _drop(f,named){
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
    /* (a display list that still names one of its textures is built again without it; with the context lost every
       list is built again when it is back. THE CACHE LETS GO WITHOUT A REBUILD (14 Dec 2026, from the lab's count of
       a busy match, tex-count.mjs --churn: every picture the cache let go asked every layer of the board to build
       again, though the cache lets go only what no list names, 247 times in 90 s on an iPhone at 3x and 151 on an
       Android phone; each such rebuild built every layer, drew both passes whole and made THE STILL BOTTOM OF THE
       BOARD old. A texture no list names is drawn by no batch: a list that stopped naming it was marked changed when
       it did, so it is built before it draws again. On the Android phone over 3 minutes, with THE BALANCE: the kept
       bottom laid in 94% of renders against 33%, 23% more frames drawn, frames p95 200 ms against 267 on the lab's
       software GPU. Counted: rebuilds, the ones asked; quietDrops, the ones not.) */
    if(had&&!this.stage.lost){
      if(named===undefined?this._named().files.has(f):named===true){this.stats.rebuilds++;this._rebuild();}
      else this.stats.quietDrops++;
    }
    this._kick();
  }
  /* the texture of a file picture a draw names: null while it is not on the GPU (the draw draws nothing) */
  _pic(pic){
    const f=pic.file;
    if(f.dead)return null;
    f.seenMs=f.drawnMs=this.now;
    if(f.state==='ready'&&pic.ready)return pic.src;
    /* (a display list names it before it is here: built again when it is, and it goes up before what is only held) */
    f.missed=true;f.askedMs=this.now;
    this.want(f);
    return null;
  }
  /* ---- downloads ahead (D19): MatchRenderer.prefetch(list) on a stage that draws; readAhead has the contract ---- */
  prefetch(list,options){
    if(!(options&&options.alongside===true))this.prefetchStop('again');
    const st=this.stage;
    if(st.fallen||!st.renderer)return aheadNone(list,'off');
    if(st.surfaces.length)return aheadNone(list,'match');
    const job=readAhead(list,{astc:this.astc,
      /* (here already, or on its way) */
      here:key=>{const f=this.files.get(key);return !!f&&f.state!=='new'&&f.state!=='failed'&&f.state!=='lost';},
      fault:error=>st._fault(error),begin:j=>{this.pre=j;this.pres.add(j);},
      end:j=>{this.pres.delete(j);if(this.pre===j){this.pre=null;for(const o of this.pres)this.pre=o;}}});
    return {stop(){job.stop('stopped');},done:job.done};
  }
  prefetchStop(why){this.pre=null;for(const job of [...this.pres]){this.pres.delete(job);job.stop(why);}}
  /* What the store holds, for the report, the lab and the suites. */
  report(){
    let files=0,pics=0,fileBytes=0,held=0,heldBytes=0,ready=0,pageBytesHeld=0,copies=0;
    for(const f of this.files.values()){
      const h=f.handles.size>0;
      files++;if(h)held++;if(f.state==='ready')ready++;
      for(const p of f.pics)if(p.live){const b=p.bytes;pics++;fileBytes+=b;if(h)heldBytes+=b;if(p.blocks)pageBytesHeld+=b;}
      if(f.copies)for(const L of f.copies.values())for(const c of L)if(c&&c.rt)copies++;
    }
    /* (bytes counts the store's smaller copies too: copyBytes of it, in `copies` textures) */
    return {bytes:this.bytes,targets:this.targetBytes,deck:this.deckBytes,other:this.otherBytes,others:Object.fromEntries(this.others),
      total:this.bytes+this.targetBytes+this.otherBytes,peak:this.peak,budget:this.budget,
      files,held,ready,pics,fileBytes,heldBytes,pageBytes:pageBytesHeld,copies,copyBytes:this.copyBytes,
      queued:this.queue.length,texSet:this.set,astc:this.astc,
      thread:this.threadOff?'off':this.thread?'on':'',frameCopies:this.frameCopies.report(),parts:this._partsReport(),standBytes:this._standBytes(),cacheOnly:CACHE_ONLY===true?'yes':CACHE_ONLY===false?'no':'',
      linkKBps:Math.round(linkRate()*1000/1024),balance:this.balanceReport(),...this.stats};
  }
  /* THE BALANCE as of its last turn: on (false where the lab turned it off or a suite set the budget), the base and the
     ceiling, the floor, the room and the budget they made, in bytes */
  balanceReport(){return {on:this.balancing,base:this.base,ceiling:this.ceiling,floor:Math.round(this.floor),room:Math.round(this.room),budget:Math.round(this._budget),warned:warnedNow()};}
  /* ---- pictures a draw names ---- */
  /* a layer's build begins: the pictures it names are this Surface's, drawn now */
  begin(surface){this.by=surface;this.now=performance.now();}
  /* The texture of the picture a draw names, null while it has none (the draw draws nothing). Sets this.rect, the
     picture's rectangle inside that texture (the whole of it for a picture that has a texture to itself), and, for a
     picture of the store drawn as a picture of its own, what Textures.level needs to make its smaller copy: all
     stand until the next call. */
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
      /* (its WebP stands in while its pages are on their way) */
      const f=h._f.state!=='ready'&&s&&s.state==='ready'?s:h._f,m=f.map;
      if(h._gone||f.dead)return null;
      /* (its file is not decoded yet, so it has no place yet: built again when the file is up) */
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
      /* (THE BALANCE: drawn again after the cache let it go) */
      const g=this.balancing?this.modGhosts.get(img):null;
      if(g){this.modGhosts.delete(img);e.idleX=this._regret(g,this.now);e.cameBack=true;}
      this.map.set(img,e);
      this._count(w*h*4);
      this._handed(w,h);
      return src;
    }
    e.lastRender=this.stage.renders;e.lastMs=this.now;e.by=this.by;
    /* (a lost context took its texture: the engine uploads it again at this draw) */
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
  /* ---- A PICTURE HELD BY THE PARTS DRAWN (Integration, 08:38 UTC 13 Dec 2026, from the memory read of the effects'
     upper layers at 3x on the Lab's iPhone profile) ----
     The effects draw from one atlas, 2048 by 1219. A busy match drew 9 of its frames in 60 renders, 4.2% of it, and
     as a picture a module hands a draw it was held whole: 9.5 MB, and a half copy of 2.5 MB beside it. A picture the
     module names so (surface.byParts: an image or a bitmap, whose pixels never change) is held by the rectangles its
     draws read instead. A part is one draw's source rectangle and a margin round it, in a texture of its own, cut
     from the picture the page holds (partCut: one to one, so the same texels).
     THE SAME PIXELS. What a draw reads is decided on the WHOLE picture, as before: its level by the whole picture's
     size and the browser's history of it (levelOf, Levels.drawn, both asked as the draw is recorded and untouched
     here), the filter's reach by sourceBleeds. A part holds that level's texels, from the rectangle scaled onto the
     level out to the margin. Where the browser filters across a rectangle's edge into the rest of the picture
     (Chromium), the margin is what the draw's quad, grown by its one layer pixel, and the filter can reach: the
     texels a layer pixel spans there and one more, up to the next of PART_MARGINS. Where it keeps to the rectangle
     (WebKit), none. A draw that reaches further than the widest margin reads the whole picture, which is then held
     as before, for as long as a built list reads it (wholeBy). A level above the full picture is the browser's one
     bilinear resample of the whole (Stage.copyLevel) made over the part's texels alone, from a cut of the full
     picture that goes as soon as it is made: the same fetch at the same place, counted from another corner. The
     sampler places a fetch to 1/256 of a texel, and from another corner that last step can fall the other way: a
     smoothed draw from a part is the whole picture's to one step of 255 in a few pixels of a thousand (two where
     both axes fall so), and never more; a draw that does not smooth would show another texel there, so it reads
     the whole picture.
     WHAT STAYS. A part is kept while a built list draws it (users: a layer's build names the parts it took and gives
     them back when it builds again or goes) and PART_IDLE_RENDERS renders after, PART_TIGHT_RENDERS over the
     budget. The parts of a picture may hold PART_SHARE of its texels: past
     that it is held whole from then on (a sheet drawn nearly whole gains nothing by parts). Their bytes are
     pictures' (`bytes`; partBytes of it). A lost context takes them all, and the lists built again cut them again.
     Answers the part ({src, x0, y0, qx, qy}: its texture, its corner on the level it holds, that level's size over
     the picture's), PART_SKIP for a draw with no area, or null where the draw reads the whole picture (get()).
     Sets this.rect: the level's whole rectangle counted from the part's corner, which is where the build clamps a
     fetch that may cross the source rectangle (past the part's own texels the texture's edge holds it). */
  part(img,o,k,l,bleeds,grow){
    const st=this.stage,size=sourceSize(img);
    if(!size||st.lost||st.fallen||!st.renderer)return null;
    const W=size[0],H=size[1];
    if(W>PART_SIDE_MAX||H>PART_SIDE_MAX)return null;
    const a=o[k+2],b=o[k+3],c=o[k+4],d=o[k+5],dw=o[k+10],dh=o[k+11],sx=o[k+12],sy=o[k+13],sw=o[k+14],sh=o[k+15];
    const Ux=a*dw,Uy=b*dw,Vx=c*dh,Vy=d*dh,area=Math.abs(Ux*Vy-Uy*Vx);
    if(!(area>0))return PART_SKIP;
    /* (a draw that does not smooth shows one texel a pixel, the nearest, and the sampler places a pixel to 1/256 of a
       texel: from a part's corner a pixel that falls on a texel's edge can land on the other side of it than from
       the picture's, and show the next texel whole. So it reads the whole picture, as before.) */
    if((o[k+19]&1)===0)return null;
    /* the level the draw reads, as the build finds it for the whole picture (D9 as amended, the browser's history) */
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
      /* the level's texels a layer pixel spans along each side of the draw, and one for the filter */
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
      /* (making room may have let the picture's last part go, and its record with it: it stands again) */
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
    /* its texels of level k: the rectangle scaled onto the level, the margin round it, inside the level */
    const x0=Math.max(0,Math.floor(X0*wk/W)-M),y0=Math.max(0,Math.floor(Y0*hk/H)-M);
    const x1=Math.min(wk,Math.ceil(X1*wk/W)+M),y1=Math.min(hk,Math.ceil(Y1*hk/H)+M),w=x1-x0,h=y1-y0;
    if(!(w>0&&h>0))return null;
    if(ps.px+w*h>PART_SHARE*W*H){
      /* (the parts no longer save enough: from here on it is a module's picture like any other, kept by the lists
         that name it) */
      BY_PARTS.delete(img);PARTS_LEFT.add(img);this.partsLeft++;
      const e=this.map.get(img);if(e)e.users=null;
      return null;
    }
    /* the full picture's texels a level's texels read: each one bilinear fetch at its own centre mapped back, so from
       the texel before the first one's place to the texel after the last one's (a cut that goes as soon as the copy
       is made: room is made for it with the part) */
    const fx=W/wk,fy=H/hk;
    const a0=Math.max(0,Math.floor(x0*fx)-1),b0=Math.max(0,Math.floor(y0*fy)-1),a1=Math.min(W,Math.ceil(x1*fx)+1),b1=Math.min(H,Math.ceil(y1*fy)+1);
    this._room(w*h*4+(k===0?0:(a1-a0)*(b1-b0)*4),null);
    const options={alphaMode:'premultiply-alpha-on-upload',autoGenerateMipmaps:false,addressMode:'clamp-to-edge',scaleMode:'linear',antialias:false,autoDensity:false,resolution:1};
    let src=null,rt=null,canvas=null;
    try{
      if(k===0){
        /* (the cut stays in the page's memory beside its texture, as the texture's source: the engine uploads it at
           the part's first draw, not here) */
        canvas=partCut(img,x0,y0,w,h);
        src=new P.CanvasSource({...options,resource:canvas});
      }else{
        /* (a fetch that falls midway between texels, as every one does where the picture's side divides by the
           level's, rounds by the last bit of the place it reads, and that place is another number here than in the
           whole picture's copy. So a draw from a part's level and one from the whole's can differ by one step of
           255, and by no more: foundation's 'levels' scene, all such draws, counts about one lit pixel in six. A cut
           held in a texture of power-of-two sides was tried and did not make them agree.) */
        const cut=partCut(img,a0,b0,a1-a0,b1-b0),full=new P.CanvasSource({...options,resource:cut});
        rt=P.RenderTexture.create({width:w,height:h,resolution:1,antialias:false});
        const ok=st.copyLevel(rt,full,a1-a0,b1-b0,w,h,{x:x0*fx-a0,y:y0*fy-b0,w:w*fx,h:h*fy},true);
        this._destroy(full);cut.width=cut.height=0;
        if(!ok){st.unbind(rt.source);try{rt.destroy(true);}catch(_){}return null;}
        src=rt.source;st.stats.levels++;
      }
    }catch(_){
      /* (a picture that cannot be read, a bitmap its module closed: the draw reads what get() answers for it) */
      if(rt){st.unbind(rt.source);try{rt.destroy(true);}catch(_2){}}
      return null;
    }
    const p={src,rt,canvas,x0,y0,w,h,qx:wk/W,qy:hk/H,users:new Map(),lastRender:st.renders,ps,at:null,ci};
    ps.px+=w*h;this.partBytes+=w*h*4;this._count(w*h*4);this.partsMade++;
    return p;
  }
  /* (a draw of a picture held by its parts read the whole picture after all: the layer's build is its user, and the
     whole goes like a part once no built list reads it, _trim) */
  wholeBy(img,l){
    const e=this.map.get(img);if(!e)return;
    const u=e.users||(e.users=new Map());
    if(u.get(l)!==l.partsBuild){u.set(l,l.partsBuild);l.parts.push(e);}
  }
  /* A LAYER'S BUILD AND WHAT ITS LAST ONE READ (the Store thread's read of this rule, 13 Dec 2026). What a layer's
     last build read of the pictures held by parts stays the layer's until the new build has ended: a build that
     gave it all back as it began left the whole picture it still draws with no user while it built, and a trim that
     same build asked for (room for a new part, over the budget, the picture's last draw past the grace) let it go,
     to be uploaded again whole a few draws later. So: as a build begins its last list is set aside and a new one
     started (users: each layer with the count of the build of it that read the entry, so a part read again is
     listed once a build); as it ends, the layer is no longer the user of what the last list has and the new one
     does not. (A build that did not end leaves its lists; the next one takes both for its last.) */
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
  /* (a layer goes: nothing it read is its any more) */
  partsOff(l){
    for(let j=0;j<2;j++){
      const A=j?l.partsWas:l.parts;
      for(let i=0;i<A.length;i++){const u=A[i].users;if(u)u.delete(l);}
      A.length=0;
    }
  }
  /* (a module named a picture: the whole of it, where the store holds it already, is kept from now on by the builds
     that read it, so every list is built again and says which) */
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
  /* The parts' turn: one no built list draws goes after PART_IDLE_RENDERS renders, over the budget (tight) after
     PART_TIGHT_RENDERS (a part is a few kilobytes: on a board that stays over its budget, cutting a frame again each
     time its effect plays cost more than holding it for half a second; a layer that builds every frame gives its
     parts back as its build begins and takes them again as it draws, so those never go). Answers the bytes let go. */
  _partsTrim(tight){
    const renders=this.stage.renders,idle=tight?PART_TIGHT_RENDERS:PART_IDLE_RENDERS;
    let n=0;
    for(const [img,ps] of this.parts){
      for(const R of ps.rects.values())for(const L of R)if(L)for(const p of L)if(p&&p.src&&p.users.size===0&&renders-p.lastRender>idle)n+=this._partFree(p);
      if(ps.px<=0)this.parts.delete(img);
    }
    return n;
  }
  /* (every part of one picture, or of all: given back by its module, the store cleared, the context lost) */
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
  /* (D9 as amended) Level k of the picture of the store the last get() answered, a part of a sheet or a page asked for
     through handle.picture(i) or a file drawn whole through its handle: {source, x, y, w, h}, or null when it cannot
     be made now (the draw then reads the full picture and is counted). The copy is the one Effects' Levels makes of a
     picture a module hands: ONE bilinear resample of the picture alone (its rectangle, never a neighbour on the same
     texture) to ceil(w / 2^k) by ceil(h / 2^k), one draw into a texture of that size (Stage.copyLevel), never
     generateMipmap. A store picture's pixels never change while it is up, so a copy is made once, at the first draw
     that takes it, and kept on the file (PicFile.copies), where every view of the file finds it. Its bytes are the
     store's (`bytes`, `copyBytes`, against the budget like the picture's own), and it goes with the file's textures:
     the file dropped (swept, cleared), its pages exchanged for its WebP, the context lost or fallen (made again at the
     next draw that takes it once the file is back up). */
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
  /* (a file's smaller copies go: their textures destroyed, their bytes taken off the count; answers the bytes) */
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
  /* (one upload the engine makes of a module-handed picture: whole, inside the draw that names it) */
  _handed(w,h){const S=this.stats;S.handed++;S.handedBytes+=w*h*4;}
  /* A module gives a picture back. A display list that still names it is built again (and brings it back, from the
     module's own canvas or image, if the module draws it after all): a batch never keeps a texture that is gone. */
  release(img){
    const e=this.map.get(img),parted=this.parts.has(img);if(!e&&!parted)return;
    if(e)this._free(img,e);
    if(parted)this._partsDrop(img);
    if(!this.stage.lost&&this._named().by.has(img))this._rebuild();
  }
  /* (every way a module-handed picture's texture goes passes here: given back, swept, its Surface gone, cleared. The
     smaller copies Effects' Levels keeps of it, where the stage has them, go with it: a copy lives only while the
     store holds the picture.) */
  _free(img,e){
    this.map.delete(img);if(e.live)this.bytes-=e.w*e.h*4;
    if(this.stage.levels)this.stage.levels.drop(img);
    this._destroy(e.src);
  }
  /* (a texture is taken off the shader before it is destroyed: the last batch drawn leaves its picture bound there,
     and the engine warns about one destroyed while bound) */
  _destroy(src){this.stage.unbind(src);try{src.destroy();}catch(_){}}
  clear(){
    for(const [img,e] of [...this.map])this._free(img,e);
    this._partsGone();
    for(const f of [...this.files.values()])this._drop(f);
    if(!this.stage.lost)this._rebuild();
  }
}

/* ---- the smaller copies of the pictures a module hands a draw (plan D9 as amended) ----
   Level k of a picture today's board holds in memory, as the browser makes it (levelOf): made the first time a draw
   takes it, by one draw of the full picture into a texture of the level's size (Stage.copyLevel), and again when the
   picture's pixels moved (a canvas's version; a canvas with none, every frame, as its own texture is uploaded). A
   copy lives beside its picture's own texture and goes with it (Textures._free), and all go with the context. Their
   bytes are counted here and said to the store (_say), whose count, peak and budget they are part of. A picture of
   the store (Pic, PicPart, SheetHandle) takes none here: its copies are the store's (Textures.level), made by the
   same draw.
   THE BROWSER'S HISTORY (D9: "unless a larger copy is cached because the same picture was drawn larger earlier").
   The browser's decode cache is one for every GPU canvas of the page, and it keeps one copy of a picture between
   frames: the last one it made. A canvas's draws are drawn when the canvas is flushed (once a frame), in order, and
   each takes (measured, Chromium's GPU canvas path, 12 Dec 2026, a fresh canvas and bitmap a case):
   - the copy of its own level, if a draw of the same flush already used that copy;
   - else the kept copy, if it is the full picture or no smaller than its own level asks;
   - else a new copy of its own level, which is kept from then on.
   So a picture drawn small, then larger, then small again in one flush is drawn small from its own copy the second
   time too; from the next flush on, and on any other canvas, every small draw of it reads the larger copy. `seen` is
   that, by picture (a canvas's: by its pixels' version, as Levels.get takes it): the level kept, and the levels each
   layer used this frame (a layer's draws of one frame are one flush). Painter.drawImage asks it as it records each
   draw, in the order the module made them, and writes the level read into the draw, so a layer built again later
   draws what the browser drew then. It is the page's, as the browser's is: neither a lost context nor a fallback
   takes it. (Integration, 12 Dec 2026: the painted screens' zones at 1x. Each zone draws its sheet of 2048 by 1185
   at 0.43, level 1, and 1.54 pixel slivers of it into one pixel, 0.65 of its size, level 0: from the next frame on
   the browser drew the whole zone from the full sheet, and the Surface from the half one, up to 87 levels apart.) */
class Levels{
  constructor(stage){
    this.stage=stage;this.map=new Map();this.bytes=0;this.peak=0;this.seen=new WeakMap();
    /* a lost context or a fallback takes every copy, whatever the store does with the pictures themselves: the
       layers are built again when the context is back and take new copies then */
    stage.onLost.add(()=>this.clear());
    stage.onFallback.add(()=>this.clear());
  }
  /* the level, or null when it cannot be made now: the draw then reads the full picture and is counted */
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
      /* the picture changed size: the same texture at the new size, so a list built earlier names no dead texture */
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
  /* (the store counts them: one absolute number, again whenever it changes; see MaskAtlas.say) */
  _say(){this.stage.textures?.account?.('levels',this.bytes);}
  /* A draw of img on layer l recorded now, whose own size asks for level k: the level the browser reads (see THE
     BROWSER'S HISTORY above), never deeper than k. A canvas's history is its pixels' (its version; a canvas with none
     changes every frame, as Levels.get takes it). */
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
    /* (the levels layer l's flush used: a bit a level) */
    const used=h.used.get(l)|0;
    let got;
    if(used&(1<<k))got=k;
    else if(h.kept>=0&&h.kept<=k)got=h.kept;
    else got=h.kept=k;
    h.used.set(l,used|(1<<got));
    return got;
  }
  drop(img){const L=this.map.get(img);if(!L)return;this.map.delete(img);for(const v of L)if(v)this._free(v);}
  clear(){for(const img of [...this.map.keys()])this.drop(img);}
  report(){let n=0;for(const L of this.map.values())for(const v of L)if(v&&v.rt)n++;return {copies:n,bytes:this.bytes,peak:this.peak};}
}

/* ---- THE LAYERS (D2, D5, D6) ----
   A layer is one visible canvas of a module. Its display list lives in typed arrays and is turned into triangles only
   when it changed. A layer that used only source-over in its list draws straight into the frame (source-over is
   associative, so that equals the canvas as its own compositing group); a layer that used any other composite, or
   whose canvas has an opacity below 1, is drawn into a render texture of what it drew and composited source-over,
   which is what the browser does with a canvas today (D5). */
/* A vertex: position (layer pixels), picture coordinates, colour (four premultiplied bytes), the slopes of the draw's
   edges and of its clip's (four bytes each), the rectangle the picture may be read in, the draw's edge coordinates
   (the fragment's distance in layer pixels from the draw's left and top edges, and the draw's width and height
   measured across them) and the clip's. They give each fragment the share of its pixel the draw covers inside its
   clip, so the edges of draws and of rectangle clips are antialiased as a 2D context antialiases them (Painter v1
   contract, "edges"). */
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
/* The slopes of a draw's two pairs of edges, as the shader reads them: for each pair, the larger and the smaller of
   the two components of the edges' unit normal (1 and 0 for an edge along an axis), in bytes. */
const AXIS_SLOPES=(255|(255<<16))>>>0;
function packSlopes(Ux,Uy,Vx,Vy){
  const lv=Math.hypot(Vx,Vy),lu=Math.hypot(Ux,Uy);
  const sx=Math.abs(Vy)/lv,sy=Math.abs(Vx)/lv,tx=Math.abs(Uy)/lu,ty=Math.abs(Ux)/lu;
  const a0=Math.round(255*Math.max(sx,sy)),b0=Math.round(255*Math.min(sx,sy)),a1=Math.round(255*Math.max(tx,ty)),b1=Math.round(255*Math.min(tx,ty));
  return (a0|(b0<<8)|(a1<<16)|(b1<<24))>>>0;
}
/* a quad with no edges of its own to soften and no clip (an isolated layer's composite, the warm-up) */
function plainQuad(V,U,pts,colour,clamp){
  for(let j=0;j<4;j++){
    const q=j*VERT_FLOATS;
    V[q]=pts[4*j];V[q+1]=pts[4*j+1];V[q+2]=pts[4*j+2];V[q+3]=pts[4*j+3];U[q+4]=colour;U[q+5]=AXIS_SLOPES;U[q+6]=AXIS_SLOPES;
    V[q+7]=clamp[0];V[q+8]=clamp[1];V[q+9]=clamp[2];V[q+10]=clamp[3];
    V[q+11]=NO_EDGE;V[q+12]=NO_EDGE;V[q+13]=2*NO_EDGE;V[q+14]=2*NO_EDGE;
    V[q+15]=NO_EDGE;V[q+16]=NO_EDGE;V[q+17]=2*NO_EDGE;V[q+18]=2*NO_EDGE;
  }
}
/* A HELD CANVAS IS OUT OF THE COMPOSITOR (Integration, 12 Dec 2026). A canvas the Surface holds draws nothing of its
   own (its layer's pixels are the stage's), yet it stays in the page: the modules size, place, show and hide it by its
   own style, and the stage reads its box and that style to place its layer (_measure). Left as it was, Chromium still
   gave it a layer of its own, over the stage's canvas for Overlap (the lab speed thread's layer reading at 2x:
   pk-ground and pk-fig, 1.1 Mpx each). So while it is held it carries data-hr-held, and one rule of the page's
   (heldRule: visibility hidden, important, so it wins over the style the modules give it without changing that style)
   takes it out of painting and so out of compositing, while its box still measures where today's does. Given back
   (unshadow: a fallback, a kill, its board gone) it loses the mark and shows exactly as today's. */
const HELD_ATTR='data-hr-held';
function heldRule(doc){
  try{
    if(!doc||doc.getElementById('hr-held-rule'))return;
    const st=doc.createElement('style');st.id='hr-held-rule';
    st.textContent='canvas['+HELD_ATTR+']{visibility:hidden!important}';
    (doc.head||doc.documentElement).appendChild(st);
  }catch(_){}
}
/* THE PART OF AN ISOLATED LAYER THAT HOLDS SOMETHING (Layer.isoCells): the cell's side in layer pixels; the fewest
   cells worth cutting and the most a grid holds (a larger target is laid whole); the most rectangles (each is one
   draw); the pixels of blending one more draw is worth (a cut along an empty band is made where it saves more, and
   the rectangles are used where their pixels and this much a rectangle come to less than the share below of the
   whole target); and that share. The grid, the columns and rows that hold something and the cuts' stack are
   scratch. */
const ISO_CELL=64,ISO_CELLS_MIN=6,ISO_CELLS_MAX=16384,ISO_RECTS_MAX=16,ISO_RECT_PX=32768,ISO_FULL=0.85;
/* AN ISOLATED LAYER'S TARGET, ITS SIZE (13 Dec 2026, after the over step's memory read at 3x: the effects' target, a
   few glows and sparks spread over the board, 12 to 15 MB there, was kept for good at up to twice its box, and no
   target was ever let go while its layer lived; it was also made again as its box grew, each time at the box's
   own size on a grid of 64). Each side alone:
   - grows to its box's side on the grid of 64 when the box outgrows it, as before. (On the ladder instead, the
     sides of ISO_LADDER, multiples of 64 about 1.25 apart and never past the layer's own side on the grid, where
     a lab asks, Stage.isoLadder: measured at 3x on the lab's iPhone profile, the effects' target was then made
     once instead of six times in 24 renders and held 14.8 MB instead of 12.4, its layer's whole size. On a phone
     that counts every megabyte against 80 the grid stays; the lab can price the other.)
   - comes down to the widest box of the last ISO_SHRINK_AFTER isolations, on the grid, once every one of them was
     two rungs of the ladder or more under it (before: at once, and only past twice the box, so a burst and its
     quiet tail made it again and again, and a target one and a half times its box stayed).
   And the target goes when its layer has had nothing to isolate for ISO_IDLE_RENDERS renders (an effects layer
   between two effects, a layer whose canvas left the page), to be made again at the next. The target's size is
   not the scene's concern: laid by its cells every pixel reads one texel at its centre. It is the edge's, by the
   last bit, on one engine: the cloud's WebKit draws a half-covered edge one level apart in a few pixels of a
   thousand in a target of another size (foundation's isoSize; Chromium's are the same to the byte), as it did
   before this rule whenever a target had kept a size from an earlier box. */
const ISO_SHRINK_AFTER=30,ISO_IDLE_RENDERS=120;
const ISO_LADDER=(()=>{const L=[64];while(L[L.length-1]<32768)L.push(Math.ceil(L[L.length-1]*1.25/64)*64);return L;})();
function isoRung(n){let i=0;while(i<ISO_LADDER.length-1&&ISO_LADDER[i]<n)i++;return i;}
let ISO_GRID=new Uint8Array(1024),ISO_COLS=new Uint8Array(128),ISO_ROWS=new Uint8Array(128);
const ISO_STACK=new Int32Array(4*(ISO_RECTS_MAX+1));
/* THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET (13 Dec 2026, the iPhone's count at 3x in the lab's busy match: the
   layers that composite held 19.5 MiB of targets, the effects' over the figures alone 11.3, each the box of every
   draw of its layer, where 5.5 needed holding). A layer is isolated because one of its draws composites with what
   the SAME layer drew before it; where nothing of the layer lies under such a draw there is nothing to isolate:
   - 'lighter' onto nothing is source-over: the target's pixel is the draw's own, and laid over the scene it gives
     the scene times one less the draw's alpha, plus the draw, which is the draw drawn source-over on the scene;
   - 'destination-out' onto nothing takes nothing away;
   - one source-over draw on the scene is that draw laid from a target, to a level of 255 (the target rounds it
     once more).
   A run of source-over draws laid as one is the same run drawn one by one in exact numbers only, not in a target's
   eight bits: each draw is rounded where it lands, and a faint draw (a level of 255 or less a pixel) that adds up
   in a clear target is lost, draw after draw, on a scene's mid tone. A haze of many faint draws drawn one by one
   on the scene was levels darker than the same haze laid as one (13 Dec 2026, a Blizzard at 2x, the same frame
   both ways: up to 6 levels over 41,294 pixels), and two draws to a cell still left pixels two levels apart (698
   in sixty frames of five Trick scenes, against 2 with one). So a cell goes straight only while ONE draw has
   reached it.
   So the layer is cut into cells of PK_CELL pixels, counted from its own corner, and the draws are read in order
   (Layer._pkPlan, by their boxes, a pixel of room round each as isoCells takes): a cell NEEDS a target once a
   draw meets a cell an earlier draw reached ('destination-out' onto nothing reaches none), or once a composite
   that is neither source-over, 'lighter' nor 'destination-out' reaches it. The
   build then writes two lists (_pkOp, _pkRect, _pkPoly): a draw's part in a cell that needs none goes straight
   into the pass ('lighter' as source-over, 'destination-out' not at all), cut at the cells' edges, whole where it
   meets no cell that needs one (then the vertices are the ones a layer that never composites has); its part in a
   cell that needs one goes, with its own composite, into the layer's target, which is now an atlas of those cells
   alone: the cells in reading order, PK_ROW (or more) to a row, PK_CELL pixels each. A cut is along a line between
   two pixels, so no fragment is lost or drawn twice. The pass draws the straight list, then one draw of quads
   lays the atlas's cells where they belong (each texel read at its centre, not filtered).
   A DRAW CUT AS THE GPU READS IT WHOLE (13 Dec 2026). A GPU puts a triangle's corners on a grid of its own before
   it fills it (a sixteenth of a pixel on the lab's software GL) and reads a vertex's other
   numbers as given, at the corner it moved: every triangle reads the draw's picture, coverage and clip by its own
   moved corners, up to a thirty-second of a pixel from where the draw put them. A piece cut at a cell's edge and
   given the draw's own numbers at the cut has other corners, so it read a turned or scaled picture otherwise: up
   to 18 levels of 255 from the same draw whole, on a sharp edge, in the same frame (the lab's 19 Trick scenes at
   2x, the rule on against off: 27,045 pixels of 300 million two levels or more apart). So a draw that is cut is
   first written whole as its program reads it (_polyVerts, _rectVerts, to PK_SV), its corners are put on the
   GPU's grid as the GPU would put them (Stage.subpixel: THE GPU'S CORNER GRID, MEASURED at the stage's start,
   never what the context says of it; a tie to the even, gridPut), and each piece is
   the part of one triangle of the draw inside a cell's rectangle: its vertices on the grid (so the GPU moves
   none) and every number of a vertex read off that triangle as the GPU reads it there (_pkFan); a draw that is
   a rectangle along the axes is cut as one, from where the GPU puts its sides (_pkQuad). On a GPU whose
   grid is a 512th or finer the corners stay where the draw put them, and on one whose grid could not be told no
   layer is built by its cells. A draw that lies
   in one piece is written as it comes, and so is a rectangle whose corners are on the grid (every one but a
   hatch's: a cut of it is exact). A draw that is not cut, and a layer not built by its cells, are untouched:
   the GPU moves their corners as before.
   Only for a layer laid one to one at full opacity on a stage at its full scale (Stage._packWant); any other is
   isolated whole, as before, and so is one whose cells that need a target come to most of its box: a layer isolated
   whole goes by its cells once they come to PK_FULL_IN of the box or less, and one built by its cells goes whole
   only after ISO_SHRINK_AFTER builds in a row over PK_FULL_OUT (either way is right at any share, a change of way
   makes the target again, and a small box's share swings by a cell). The atlas grows at once, with PK_GROW of
   room, and comes down as a whole target does (ISO_SHRINK_AFTER builds two rungs under). A layer with no cell that
   needs one holds no target at all.
   THE UPPER DECK'S PATCH WAY: a deck layer's cells that hold something and meet a patch are made to need a target
   (the stage hands the build the frame's patches, pkForceR), so everything a patch reads is in the atlas: the
   strip takes those cells, the stage's pass lays the atlas round the patches (THE PATCHES LEFT OUT,
   Stage._pkLayRound: the atlas stays whole, as a deck layer's whole target does), and no straight draw reaches a
   patch. A deck layer that never composites then holds a target only for the cells under the page's boxes.
   PK_CUR is what _batch answers while a layer is built this way: the batch is chosen piece by piece. */
const PK_CELL=64,PK_CELLS_MAX=16384,PK_ROW=8,PK_ROW_MAX=64,PK_ROWS_MAX=64,PK_RUNS_MAX=1024,PK_GROW=1.25,PK_FULL_IN=0.6,PK_FULL_OUT=0.8;
const PK_CUR=Object.freeze({pk:true});
let PK_P=new Float64Array(7*64),PK_OA=new Int32Array(64),PK_OB=new Int32Array(64),PK_F=new Uint8Array(1024);
class Layer{
  constructor(surface,el,attrs){
    this.surface=surface;this.stage=surface.stage;this.el=el;this.attrs=attrs||{};
    /* D17: a crisp layer (numbers and marks: the level coin, the Show Time bar, Hype boxes) and every layer above it
       stay at full density under a fallback scale; the module says so when it asks for the context */
    this.crisp=this.attrs.crisp===true;
    /* (A PICTURE PAINTED AGAIN BEFORE IT WAS SHOWN: this layer's lists keep the pixels a picture had when drawn) */
    this.keeps=this.attrs.keep===true;
    this.name=String(this.attrs.layer||el.className||'layer');
    const w0=el.width|0,h0=el.height|0;
    this.w=w0>=0?w0:300;this.h=h0>=0?h0:150;
    this.ops=new Float64Array(OP_STRIDE*64);this.srcs=[];this.clips=[];this.n=0;
    /* the vector side: what each op keeps beside its 25 numbers, the points and subpaths of the paths drawn, the
       dashes, the few things the escape hatch needs of a draw, and the canvases it draws into */
    this.xo=new Float64Array(XS*64);this.aux=[];
    /* a shape's Path2D when it was given one, and the calls that built its path (xo 15, 16: where and how many) */
    this.natives=[];this.calls=new Float64Array(1024);this.cn=0;
    this.pts=new Float64Array(2048);this.pn=0;this.subs=new Int32Array(128);this.cls=new Uint8Array(128);this.sn=0;
    this.dashes=new Float64Array(16);this.dn=0;this.list=0;
    this.masks=new Map();this.hatches=[];this.whole=null;
    /* (A PICTURE HELD BY THE PARTS DRAWN: what this layer's last build read of such pictures, Textures.part) */
    this.parts=[];this.partsWas=[];this.partsBuild=0;
    this.exotic=false;this.usesMask=false;this.usesGrad=false;this.maskEpoch=-1;this.gradEpoch=-1;this.cur=null;
    /* (how many draws of the list name a picture of the store) */
    this.files=0;
    this.isolated=false;this.changed=true;this.built=false;this.shelfMarks=null;this.short=false;
    /* (THE STILL BOTTOM OF THE BOARD, KEPT: stamp moves with every build and every new place; stampSeen and stillAt
       are the stage's: the stamp it last saw and the lower pass it saw it move at) */
    this.stamp=0;this.stampSeen=-1;this.stillAt=0;
    /* (THE BOARD KEPT UNDER THE LOOKS: the render in which this layer was last built, isolated or placed anew; kBox, the
       render in which it was last placed anew, its place, size, visibility or opacity) */
    this.kChg=0;this.kBox=0;
    /* V_EDGESUM: the layer's table of edges (four floats an edge, EDGE_W edges a row), its texture, the edges this
       build wrote, and the first vertex of each quad that reads it (told the table's height at the build's end) */
    this.es=null;this.esSrc=null;this.esN=0;this.esQuads=[];
    /* (THE TABLE KEPT BETWEEN BUILDS, _esEnd: the edges the texture holds, how many numbers of them, and whether the
       texture is one made in this build, which goes up whole when it is first drawn) */
    this.esUp=null;this.esUpN=0;this.esNew=false;
    this.verts=new Float32Array(VERT_FLOATS*256);this.u32=new Uint32Array(this.verts.buffer);this.vn=0;
    this.idx=new Uint16Array(384);this.in=0;
    this.batches=[];this.bn=0;
    this.geom=null;this.vbuf=null;this.ibuf=null;
    this.rt=null;this.rtDirty=true;this.iso=[0,0,0,0];
    /* (its target's size: the render that last wanted it; a run of isolations with the box well under a side, and the
       widest box of the run) */
    this.rtAt=0;this.isoUnderW=0;this.isoUnderH=0;this.isoMostW=0;this.isoMostH=0;
    /* (THE PART OF AN ISOLATED LAYER THAT HOLDS SOMETHING, isoCells: its rectangles, four numbers each, and how many;
       isoNone: nothing in it shows, so nothing of it is laid over the scene) */
    this.isoRects=null;this.isoN=0;this.isoNone=false;this.isoWay=false;this.isoAny=false;
    /* (THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET. packNext: the stage asks the next build for it; packWas: it
       asked the last one; pack: the last build went that way. packCells: the cells that need a target; packN: their
       runs, each one quad of the lay (pkRuns: six numbers a run, its rectangle on the layer and its corner in the
       atlas; pkBox: the box round them); packWc, packRows: the atlas in cells, packW by packH in pixels, and the
       builds in a row that needed well under its rows with the most among them; packOver: the builds in a row whose
       cells came to more than PK_FULL_OUT of the box. The grid: pkCols by pkRows cells,
       pkSt a cell's bits (1 a draw reached it, 2 it needs a target, 4 a patch made it need one), pkSlot its place in
       the atlas; pkPlanned: the last build read the grid. pkForceR, pkForceN: the frame's patches in stage pixels,
       the stage's to give. The batches: [0, isoFrom) straight, [isoFrom, layFrom) into the atlas, [layFrom, bn)
       the lay. pkS: the second list while a build writes both; pkKey: what _batch was asked; pkPn, pkWhole: the
       pieces of the draw being written, or the draw whole; pkCap: the vertices the two lists may take; fx: what
       _fix writes on a rectangle's vertices (1 a gradient's numbers, 2 an edge sum's fxA, fxB, fxC).
       rtPack: its target is an atlas.) */
    this.packNext=false;this.packWas=false;this.pack=false;this.packCells=0;this.packN=0;this.pkRuns=null;this.pkBox=[0,0,0,0];
    /* (pkGen: its builds by its cells, counted; lr: the mesh its atlas is laid round the deck's patches with, kept
       while the build, its place and the patches are the same: Stage._pkLayMesh) */
    this.pkGen=0;this.lr=null;
    this.packWc=0;this.packRows=0;this.packW=0;this.packH=0;this.packUnder=0;this.packMost=0;this.packOver=0;this.pkCov=0;this.coverIso=0;this.coverLay=0;
    this.pkCols=0;this.pkRows=0;this.pkSt=null;this.pkSlot=null;this.pkPlanned=false;this.pkForceR=null;this.pkForceN=0;
    this.isoFrom=0;this.layFrom=0;
    this.pkS={idx:new Uint16Array(384),in:0,batches:[],bn:0,cur:null};
    this.pkKey={variant:0,src:null,comp:0,smooth:0,i:0};this.pkPn=0;this.pkWhole=false;this.pkCap=65535;
    this.fx=0;this.fxA=0;this.fxB=0;this.fxC=0;
    this.rtPack=false;
    this.css={left:'',top:'',width:'',height:'',visibility:'',display:'',opacity:'',zIndex:'',transform:''};
    /* (one: drawn one to one, a layer pixel a device pixel, on the stage's grid) */
    this.place={x:0,y:0,sx:1,sy:1,visible:true,opacity:1,z:0,one:false,dx:0,dy:0};
    this.order=0;
    this.painter=new Painter(this);
    this._shadow();
  }
  /* The element's own width, height and getContext answer the layer from now on (D3), and it is out of the compositor
     while it is held (HELD_ATTR). */
  _shadow(){
    const L=this,el=this.el;
    Object.defineProperty(el,'width',{configurable:true,get(){return L.w;},set(v){L.resize(v,L.h);}});
    Object.defineProperty(el,'height',{configurable:true,get(){return L.h;},set(v){L.resize(L.w,v);}});
    el.getContext=function(type){return type==='2d'?L.painter:null;};
    el.__hrLayer=L;
    heldRule(el.ownerDocument);try{el.setAttribute(HELD_ATTR,'');}catch(_){}
  }
  /* The element is given back its own width, height and getContext, at the size the layer last had: a canvas the board
     gave back at 0 x 0 stays 0 x 0 (the shadow took those sets, so the element's own size was never set and would
     otherwise read the default 300 x 150; Tests, 11 Dec). Setting a size makes no pixels where no context was made. It
     loses the held mark, so it paints as today's canvas again. */
  unshadow(){
    const el=this.el,w=this.w,h=this.h;
    try{delete el.width;delete el.height;delete el.getContext;delete el.__hrLayer;}catch(_){}
    try{el.removeAttribute(HELD_ATTR);}catch(_){}
    try{el.width=w;el.height=h;}catch(_){}
  }
  resize(w,h){
    const nw=Math.floor(Number(w)),nh=Math.floor(Number(h)),w0=this.w,h0=this.h;
    this.w=Number.isFinite(nw)&&nw>=0?nw:300;this.h=Number.isFinite(nh)&&nh>=0?nh:150;
    /* (A CANVAS GIVEN A NEW SIZE IN THE SAME BOX: its place is measured again. The place's scale is the box's CSS size over
       the canvas's pixels, and the box's style is all the measure compares, so a board that lays its canvases at a new
       density (THE ADAPTIVE STEPS: the scene at 1.5x, 1.25x or 1x) after the stage's frame took the new density kept the
       old scale: the ground, sky, front, floor, figures and tides drawn at the old density's share of their size in the
       stage's top left corner (the Trick looks' thread's cloud round, 15 Dec 2026: at 1x on a 2.625x screen, 38%; batch
       1104's own build at 1.5x on a 2x screen, 75%) until a later step measured them again) */
    if(this.w!==w0||this.h!==h0)this.css.left=null;
    /* a canvas that is given a size, even its own, is cleared and its state reset */
    this.painter._st=newState();this.painter._stack.length=0;
    this.clearAll();
    this.stage.placementChanged();
  }
  clearAll(){
    for(let i=0;i<this.n;i++){this.srcs[i]=null;this.clips[i]=null;this.aux[i]=null;this.natives[i]=null;}
    this.n=0;this.pn=0;this.sn=0;this.dn=0;this.cn=0;this.list++;
    this.isolated=false;this.exotic=false;this.files=0;this.changed=true;this.stage.invalidate();
  }
  /* room for one more op: its number */
  _op(){
    if((this.n+1)*OP_STRIDE>this.ops.length){const o=new Float64Array(this.ops.length*2);o.set(this.ops);this.ops=o;}
    if((this.n+1)*XS>this.xo.length)this.xo=growF64(this.xo,(this.n+1)*XS);
    const X=this.xo,j=this.n*XS;
    for(let q=0;q<XS;q++)X[j+q]=0;
    return this.n;
  }
  /* what every op keeps of the state, its bounds (x0..y1, before the clip and the layer cut them) and the composite's
     consequences; false when nothing of it can show */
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
    this.n=i+1;this.changed=true;this.stage.invalidate();
    /* the store pictures already in the list, now that the browser's own context draws it whole: they do not show,
       counted here, once each (the build passes them by) */
    for(let q=0;q<lost;q++)this.painter._unsup('replay(file picture)');
    return true;
  }
  /* How far past its own outline a draw under a shadow or a filter can paint: the shadow's blur and offsets, and for
     a filter the whole layer (a filter says nothing of its reach, and the clip still bounds it). */
  _reach(st){
    if(st.filter&&st.filter!=='none')return 1e9;
    return 2*st.shadowBlur+Math.abs(st.shadowOffsetX)+Math.abs(st.shadowOffsetY)+1;
  }
  /* what the escape hatch needs of the state for a draw under a shadow or a filter */
  _look(st){return {blur:st.shadowBlur,color:st.shadowColor,ox:st.shadowOffsetX,oy:st.shadowOffsetY,filter:st.filter,
    path:null,text:null,x:0,y:0,maxWidth:undefined,font:'',align:'',baseline:'',direction:''};}
  /* a picture or a rectangle (how: 0 a colour or a picture, 1 a gradient the scene draws, 2 a paint only the escape
     hatch draws) */
  push(kind,img,a,b,c,d,e,f,dx,dy,dw,dh,sx,sy,sw,sh,st,colour,poly,how){
    /* (A PICTURE PAINTED AGAIN BEFORE IT WAS SHOWN: a Surface canvas remembers the keeping list that draws it) */
    if(this.keeps&&kind===K_IMAGE&&img&&img.__hrDrawn!==undefined)noteDrawn(img,this);
    const i=this._op(),o=this.ops,k=i*OP_STRIDE,X=this.xo,j=i*XS;
    o[k+2]=a;o[k+3]=b;o[k+4]=c;o[k+5]=d;o[k+6]=e;o[k+7]=f;
    o[k+8]=dx;o[k+9]=dy;o[k+10]=dw;o[k+11]=dh;o[k+12]=sx;o[k+13]=sy;o[k+14]=sw;o[k+15]=sh;
    const hatch=how===2||(st!==CLEAR_ST&&this.painter._hatched());
    X[j+13]=hatch?1:0;X[j+14]=how===1?1:0;
    /* bounds: the quad's, with the pixel of edge coverage on every side (antialiased edges, of the draw and of an
       axis-aligned clip) */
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
  /* a path filled (mode 0) or stroked (mode 1); path null: a Path2D nobody saw being built (native), which only the
     escape hatch can draw */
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
      /* its points, once for a fill and a stroke of the same path */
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
      /* how far the pen can reach past the path: half its width, further at a miter or a square cap */
      g=st.lineWidth/2*maxScale(st.a,st.b,st.c,st.d)*Math.max(1,join===JOIN_MITER?st.miterLimit:1,cap===CAP_SQUARE?1.4143:1);
    }
    if(shadowed)g+=this._reach(st);
    if(!this._keep(i,K_SHAPE,paint,st,colour,x0-g,y0-g,x1+g,y1+g,true))return;
    if(native)this.natives[i]=native;
    else if(calls&&calls.n>0){
      /* its calls, once for a fill and a stroke of the same path */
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
    /* where the text can reach: what the browser measures, the pen and the shadow added, with room to spare */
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
  /* Replays draws from..to-1 into a real 2D context, through m (layer pixels to the context's own; identity when
     omitted). The draws come out as the module made them: same transform, same picture rectangles, same paint, alpha,
     composite and smoothing, inside the same clip; a path as the points it was flattened to. */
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
  /* flat: as the escape hatch draws one op into a canvas of its own (source-over; the scene composites it). quiet: the
     build's own replay (an exotic layer, the escape hatch), whose store pictures were refused or counted when drawn */
  _replayOp(ctx,i,M,flat,quiet){
    const o=this.ops,k=i*OP_STRIDE,X=this.xo,j=i*XS,kind=o[k],paint=this.srcs[i],aux=this.aux[i];
    /* a file picture of the store has no copy on the page a 2D context could draw (it is in graphics memory only):
       layer.replay, the escape hatch and an exotic layer all pass here */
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
        /* the calls that built the path, as they were made; then the draw under its own transform, where its pen
           and its gradient are */
        replayCalls(ctx,this.calls,X[j+15],X[j+16],M,M.a*a+M.c*b,M.b*a+M.d*b,M.a*c+M.c*d,M.b*c+M.d*d,M.a*e+M.c*f+M.e,M.b*e+M.d*f+M.f);
        if(stroke)ctx.stroke();else ctx.fill(rule);
      }else{
        /* the path's points back in the units of the draw, where its pen and its gradient are */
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
  /* The escape hatch (D4): draw i made by the browser's own 2D context into a canvas of its bounds, which the scene
     draws as a picture. A canvas a slot of the layer, kept from frame to frame. The canvas starts on a multiple of
     HATCH_GRID layer pixels: the browser's own edge of a circle moves by up to 10 levels when the drawing is moved
     by 3 or 13 whole pixels and not at all when it is moved by 16 (Chromium 158, GPU canvas path), so only a canvas
     that keeps the layer's grid gives the layer's own pixels. */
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
  /* A batch that takes n more vertices: the one the last draw used when it has the same program, texture, composite
     and smoothing, a new one otherwise; null when the layer is full. */
  _batch(variant,src,comp,smooth,n,i){
    if(this.pack===true){
      /* (THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: the draw is kept, and each of its pieces takes its batch
         in its own list, _pkRect and _pkPoly) */
      if(this.full||this.vn+n>this.pkCap)return this._fullAt(i);
      const K=this.pkKey;K.variant=variant;K.src=src;K.comp=comp;K.smooth=smooth;K.i=i;
      return PK_CUR;
    }
    return this._batch1(variant,src,comp,smooth,n,i);
  }
  /* a layer holds 65,535 vertices (16-bit indices): the draws past them are dropped, and counted, until the list
     is cleared */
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
  /* A rectangle of whole layer pixels read one to one from a picture or from the atlas: (u0, v0) at its corner, ku and
     kv a pixel. Its clip's strips when it has a rectangle clip. The number of its first vertex. */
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
  /* (a rectangle's four vertices as its program reads them, into V from vertex `base` on: the list's, or a list of
     its own for a draw that _pkFan cuts) */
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
  /* The display list as triangles: one batch per run of draws with the same program, texture, composite and
     smoothing. */
  build(frame){
    const stage=this.stage,T=stage.textures,M=stage.masks,G=stage.grads,P=stage.P,o=this.ops,X=this.xo;
    this.stamp=(this.stamp+1)|0;
    /* (THE BOARD KEPT UNDER THE LOOKS: a copy taken before this render holds this layer as it was) */
    this.kChg=stage.renders;
    T.begin(this.surface);
    T.partsBegin(this);
    const byParts=stage.byPartsOk!==false;
    this.vn=0;this.in=0;this.bn=0;this.cur=null;this.full=false;
    this.usesMask=false;this.usesGrad=false;this.maskEpoch=M.epoch;this.gradEpoch=G.epoch;
    this.esN=0;this.esQuads.length=0;const esOn=edgeSumOn(stage),noClip=NOCLIP_FORCE==='';
    /* the atlas's shelves this build draws from (one bit each), so a full atlas frees only others; and whether a
       cell of it found no room (it builds again once room is made) */
    let MK=this.shelfMarks;
    if(!MK||MK.length!==M.markWords)MK=this.shelfMarks=new Uint32Array(M.markWords);else MK.fill(0);
    const RW=M.rows,miss0=M.misses;
    const quad=Q,bleeds=sourceBleeds();
    /* the draw is grown so the frame's edge pixels exist: one layer pixel, or more where the stage's backing store is
       scaled down (D17) and a frame pixel spans more than one layer pixel */
    const grow1=1/Math.min(1,this.stage.scale||1);
    let slot=0,cover=0;
    /* THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: asked by the stage, and worth it for this list (_pkPlan) */
    {const S=this.pkS;S.in=0;S.bn=0;S.cur=null;this.fx=0;this.pkWhole=false;this.pkPn=0;this.pkPlanned=false;this.pkCov=0;}
    const pk=this.packNext===true&&!this.exotic&&this.n>0&&this._pkPlan();
    this.packWas=this.packNext===true;this.pack=pk;
    if(pk)this.pkCap=65535-4*this.packN;
    else{this.packCells=0;this.packN=0;this.isoFrom=0;this.layFrom=0;}
    if(this.exotic&&this.n>0&&this.w>0&&this.h>0){
      /* a composite no blend state draws: the whole list by the browser's own context, as today's board draws it */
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
      /* (THE CELLS ... THAT NEED A TARGET: the draw's pieces; none where it only takes away from cells that hold
         nothing) */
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
        /* one rectangle for each part of its figure: the part's own bytes, or its one value on the ramp */
        const p0=M.figs[2*cell]*PART_INTS,p1=p0+M.figs[2*cell+1]*PART_INTS;
        if(p1===p0)continue;
        const cur=this._batch(grad?V_GRAD:V_SOLID,M.src,comp,1,4*(p1-p0)/PART_INTS,i);
        if(!cur)break;
        const PT=M.parts,colour=o[k+17]>>>0,rc=clipIsCell(clip)?null:clip,iw=1/M.w,ih=1/M.h;
        /* (a rectangle written in pieces takes the gradient's numbers piece by piece, _fix, and answers -1) */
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
        /* (A PICTURE HELD BY THE PARTS DRAWN, Textures.part: the part this draw reads; the whole picture where a part
           cannot hold what it reads, and this build is then one that keeps the whole) */
        if(parted&&byParts){
          part=T.part(im,o,k,this,bleeds,grow1);
          if(part===PART_SKIP)continue;
        }
        src=part?part.src:T.get(im,frame);
        if(!src)continue;
        if(parted&&!part&&BY_PARTS.has(im))T.wholeBy(im,this);
        W=src.pixelWidth||src.width;H=src.pixelHeight||src.height;
        /* the picture's own rectangle inside that texture (the whole of it, or a picture of a sheet or a page:
           handle.picture(i)); the draw's source rectangle is counted from its corner. Its smaller copies are the
           store's to make (Textures.level) */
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
        /* (D9 as amended) a picture today's board holds in memory, drawn smoothed at half its size or less, is read
           from its smaller copy: the same place in the picture, the source rectangle scaled onto the copy. This is
           the rule of quality 'low' (one bilinear resample, then one bilinear fetch), which every draw of the board
           has; with smoothing off or at 'medium' or 'high' the browser makes other copies (a nearest one; a box one
           read between two levels): such a draw reads the full picture here and is counted (smallFull).
           A picture a module handed takes its copy from Levels, which makes it. A picture of the store (a part of
           a sheet or a page asked through handle.picture(i) is a picture: the level is picked on the PART's own
           width and height, and its copy resamples the part alone) takes it from the store, which makes it the same
           way and keeps it on the file (Textures.level: a rectangle {source, x, y, w, h} of a texture); where none
           can be made the draw reads the full picture and is counted. A frame asked through frame() is a
           performer's: it has no copies and is not counted (D9: one fetch from the sheet). */
        const img=this.srcs[i],file=img instanceof Pic||img instanceof PicPart||img instanceof SheetHandle;
        if(part){
          /* (its texture holds the level this draw reads, from the part's corner on: the source rectangle scaled onto
             that level, as below; the level and its counts were part()'s to find) */
          sx*=part.qx;sy*=part.qy;sw*=part.qx;sh*=part.qy;
          u0=(sx+rx)/W;v0=(sy+ry)/H;u1=(sx+rx+sw)/W;v1=(sy+ry+sh)/H;
        }else if(file?!(img instanceof Pic):heldInMemory(img)){
          let lk=levelOf(file?rw:W,file?rh:H,a,b,c,d,sx,sy,sw,sh,dx,dy,dw,dh);
          /* (the browser's history, Levels.drawn: the larger copy the browser kept from an earlier draw is the one read) */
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
        /* where filtering may read: the whole picture (the canvas specification: a pixel outside the source rectangle
           but inside the picture is the picture's own; never past the picture's rectangle into a neighbour on the
           same texture), or, in a browser whose own drawImage keeps to the source rectangle, that rectangle
           (sourceBleeds) */
        if(bleeds){cx0=(rx+0.5)/W;cy0=(ry+0.5)/H;cx1=(rx+rw-0.5)/W;cy1=(ry+rh-0.5)/H;}
        else{cx0=Math.min(sx+0.5,sx+sw/2)/W;cy0=Math.min(sy+0.5,sy+sh/2)/H;cx1=Math.max(sx+sw-0.5,sx+sw/2)/W;cy1=Math.max(sy+sh-0.5,sy+sh/2)/H;}
      }
      /* The draw is the parallelogram X0 + s U + t V (s and t from 0 to 1), grown by one layer pixel on every side so
         the pixels its edges cross get their share; the edge coordinates give each fragment its distance from the
         edges, and the shader its coverage. */
      const Ux=a*dw,Uy=b*dw,Vx=c*dh,Vy=d*dh,area=Math.abs(Ux*Vy-Uy*Vx);
      if(!(area>0))continue;
      const Ws=area/Math.hypot(Vx,Vy),Ht=area/Math.hypot(Ux,Uy),es=grow1/Ws,et=grow1/Ht,slopes=packSlopes(Ux,Uy,Vx,Vy);
      const X0=a*dx+c*dy+e,Y0=b*dx+d*dy+f;
      for(let v=0;v<4;v++){
        const s=(v===1||v===2)?1+es:-es,t=v>=2?1+et:-et,q=v*POLY_FLOATS;
        quad[q]=X0+s*Ux+t*Vx;quad[q+1]=Y0+s*Uy+t*Vy;quad[q+2]=u0+s*(u1-u0);quad[q+3]=v0+t*(v1-v0);quad[q+4]=s*Ws;quad[q+5]=t*Ht;
      }
      let poly=quad,n=4;
      /* the layer's own rectangle, then the clip: a rectangle clip (a parallelogram in layer pixels) is cut one pixel
         wider and its edges softened by the shader like the draw's own; a mask is cut at the rectangle of its cell,
         which holds its coverage; any other clip polygon is cut exactly */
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
            /* moved out by a pixel along its inward normal (-ey, ex) when the shader softens it */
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
        /* no clip of any shape: the mask, where a program reads one, is the block of full coverage; a plain draw with no
           clip at all leaves out the clip's factor, which is 1.0 for it (V_NOCLIP) */
        const nc=noClip&&variant===V_PLAIN&&!clip,cur=this._batch(nc?V_NOCLIP:variant,src,comp,smooth,n,i);
        if(!cur)break;
        if(nc)stage.stats.noClip++;
        E.mu=MASK_ONE[0];E.mv=MASK_ONE[1];E.ku=0;E.kv=0;E.mx=0;E.my=0;
        this._poly(cur,poly,n);
        cover+=polyArea(poly,n);
        continue;
      }
      /* inside a clip of any shape: one polygon for each part of the clip's figure the draw reaches, cut at the
         part's rectangle; a vertex reads the mask at its own place in the part's bytes, or at the part's one value */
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
    /* the layer pixels its draws cover, counted once for each draw over them (the frame report's overdraw); for a
       layer built by its cells, coverIso of them in its atlas and coverLay the cells its lay covers (_pkEnd) */
    this.cover=cover;this.coverIso=pk?this.pkCov:0;if(!pk)this.coverLay=0;
    this.short=M.misses!==miss0;
    this.changed=false;this.built=true;this.rtDirty=true;
    T.partsEnd(this);
  }
  /* one convex polygon of a draw as a fan of triangles: what EMIT says of the draw, and where its vertices read the
     mask (mu + x * ku, mv + y * kv) */
  _poly(cur,poly,n){
    if(cur===PK_CUR)this._pkPoly(poly,n);else this._poly1(cur,poly,n);
  }
  _poly1(cur,poly,n){
    const base=this.vn;
    this._polyVerts(this.verts,this.u32,base,poly,n);
    for(let v=1;v<n-1;v++){this.idx[this.in++]=base;this.idx[this.in++]=base+v;this.idx[this.in++]=base+v+1;}
    this.vn+=n;cur.count+=3*(n-2);
  }
  /* (a polygon's vertices as the draw's program reads them, into V from vertex `base` on: the list's, or a list of
     its own for a draw that _pkFan cuts) */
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
  /* ---- THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET ---- */
  /* The grid read for this list: each cell's bits, the cells that need a target given their places in the atlas,
     their runs, and the atlas's size. False where the layer is isolated whole instead: more cells or runs than
     the lists hold, or the cells that need a target come to most of its box. A draw whose colour is nothing (a
     fill or a picture at no opacity: the tail of a fade) reaches no cell: it writes nothing under any composite a
     blend state draws, and is not written (_pkOp). */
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
      /* (a cell's byte: 1 a draw reached it, 2 it needs a target, 4 a patch made it need one) */
      for(let r=r0;r<=r1;r++){
        const at=r*cols;
        if(comp===0||comp===COMP_LIGHTER)for(let c=c0;c<=c1;c++)st[at+c]|=(st[at+c]&1)?2:1;
        else if(comp===COMP_OUT){for(let c=c0;c<=c1;c++)if(st[at+c]&1)st[at+c]|=2;}
        else for(let c=c0;c<=c1;c++)st[at+c]|=3;
      }
    }
    this.pkPlanned=true;
    /* THE UPPER DECK'S PATCH WAY: the cells that hold something and meet a patch */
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
    /* isolated whole where that holds little more: not begun by its cells over PK_FULL_IN of the box, and left
       after ISO_SHRINK_AFTER builds in a row over PK_FULL_OUT */
    const b=this.isoBounds(),box=b?Math.ceil(b[2]/64)*64*Math.ceil(b[3]/64)*64:0,px=need*C*C;
    if(this.pack!==true){this.packOver=0;if(px>PK_FULL_IN*box)return false;}
    else if(px>PK_FULL_OUT*box){if(++this.packOver>=ISO_SHRINK_AFTER){this.packOver=0;return false;}}
    else this.packOver=0;
    /* the atlas: PK_ROW cells to a row, more only where the rows would pass PK_ROWS_MAX, and the width it has
       while it holds rows; its rows as THE CELLS' note has them */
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
    /* the runs: cells side by side on the layer and in the atlas */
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
  /* (THE UPPER DECK'S PATCH WAY: whether these patches, n rectangles of the stage, make other cells need a target
     than the last build's did; that build read the grid, and the list is the one it read) */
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
  /* The pieces of the draw whose box is bx0..by1 (PK_P, seven numbers a piece: its rectangle on the layer, how far
     its cells are in the atlas from where they are on the layer, and 1 where they need a target): how many; 0
     where nothing of it is written. pkWhole: it meets no cell that needs a target and is written whole, as it
     comes. A straight piece runs down the rows while its columns stay the same. */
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
  /* (the build's two lists change places: the indices, the batches and the batch being written; the vertices are one
     array for both) */
  _pkSwap(){
    const S=this.pkS;
    let t=this.idx;this.idx=S.idx;S.idx=t;
    t=this.in;this.in=S.in;S.in=t;
    t=this.batches;this.batches=S.batches;S.batches=t;
    t=this.bn;this.bn=S.bn;S.bn=t;
    t=this.cur;this.cur=S.cur;S.cur=t;
  }
  /* what a rectangle's four vertices carry beside the rectangle's own numbers (fx): a gradient's, from where the
     vertex is on the layer; an edge sum's, and its place among the quads told the table's height (_esEnd) */
  _fix(base){
    const fx=this.fx;
    if(fx===0)return;
    const V=this.verts;
    if(fx===1){for(let v=0;v<4;v++){const p=(base+v)*VERT_FLOATS;gradVertex(V,p+7,V[p],V[p+1]);}return;}
    for(let v=0;v<4;v++){const p=(base+v)*VERT_FLOATS;V[p+7]=this.fxA;V[p+8]=this.fxB;V[p+9]=this.fxC;}
    this.esQuads.push(base);
  }
  /* _rect for a layer built in pieces: the rectangle cut at each piece of its draw, straight (source-over) or into
     the atlas (its own composite, moved to its cells' place there once its vertices are written). Answers -1: the
     caller has no one quad to write on. */
  _pkRect(X0,Y0,w,h,u0,v0,ku,kv,colour,clip){
    const K=this.pkKey;
    if(this.pkWhole){
      if(this.full||this.vn+4>this.pkCap){this._fullAt(K.i);return -1;}
      this._fix(this._rect1(this._batch1(K.variant,K.src,0,K.smooth,4,K.i),X0,Y0,w,h,u0,v0,ku,kv,colour,clip));
      return -1;
    }
    const P=PK_P,X1=X0+w,Y1=Y0+h,G=this.stage.subpixel,F=VERT_FLOATS;
    /* (A DRAW CUT AS THE GPU READS IT WHOLE: a rectangle with a corner off the GPU's grid, a hatch's, is cut from
       where the GPU puts it (_pkQuad); an edge sum's corners are whole pixels, and a GPU with no grid to speak of
       reads a rectangle cut where it lies as it reads it whole) */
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
  /* _poly for a layer built in pieces: the polygon whole in the piece that holds all of it, and cut at each piece's
     rectangle otherwise: as a rectangle where it is one (_pkQuad), else triangle by triangle (_pkFan) */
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
        /* A DRAW CUT AS THE GPU READS IT WHOLE: the draw written once as its program reads it, its corners where
           the GPU puts them, then its part in this piece */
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
  /* A DRAW CUT AS THE GPU READS IT WHOLE, a rectangle along the axes: piece q's part of the four vertices in PK_SV
     (ix: the one beside the first across, iy: the one down from it; PK_GX, PK_GY: where the GPU puts them, still
     a rectangle). Its two triangles read one plane (every number of a vertex goes evenly across the rectangle:
     pkQuadWay), so the part is the rectangle of the piece and of the draw as the GPU holds it, its corners on the
     grid already and each number the plane's there: four vertices a piece, as before the rule, and where the
     draw's numbers are whole parts of a pixel the cut is exact. False when the layer is full. */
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
  /* A DRAW CUT AS THE GPU READS IT WHOLE: piece q's part of the draw in PK_SV (n vertices as its program reads them,
     a fan from the first, as _poly1 and _rect1 index one; PK_GX, PK_GY: its corners on the GPU's grid). Of each
     triangle of the fan, as the GPU holds it, the part inside the piece's rectangle: a vertex of that part is
     put on the grid and takes, for every number the GPU reads between a triangle's corners, the triangle's own
     value at that place; what a draw says the same at every vertex comes out the same to the bit, and the packed
     ones are copied. Into the atlas where the piece needs a target, moved to its cells' place there. False when
     the layer is full.
     THE CUT HAS ROOM. A GPU that reads a vertex's numbers where the draw put them works a triangle's numbers out
     in single precision from its three corners, and a part with two corners a hundredth of a pixel apart (a
     corner of the draw just past a cell's edge, an edge of it just by a cell's corner) reads its far end a
     thirtieth of a texel off. A pixel is filled where its middle is, half a pixel from any cell's edge, so the
     part is cut PK_ROOM outside the piece's rectangle instead (no pixel's middle is there, and the next piece's
     part, cut the same way, fills none of this one's), and a corner within PK_NEAR of that line is left where it
     is, the line taken to pass through it (pkCut): no two corners of a part then come nearer than PK_NEAR
     unless the draw's own do, and a part reaches at most PK_ROOM + PK_NEAR and a step of the grid, under half a
     pixel, past its cells. */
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
          /* (what the piece covers is counted inside its cells: the room round them holds no pixel) */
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
  /* The end of a build in pieces: the atlas's list after the straight one (its indices and batches moved up), then
     the lay, one quad a run of cells, each reading its cells' texels at their centres (not filtered: batch smooth
     0); its texture is the target's, given when the target is made (Stage._isolate). */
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
      /* (A TARGET IS LAID BY THE COPY PROGRAM: the batch says so, and its draw asks which program that is) */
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
  /* The part of the layer an isolated render texture must hold: everything drawn, in whole pixels; a draw that only
     takes away too (destination-out: a clear of part of the layer, a wipe), though it puts nothing where nothing was
     drawn: the target's place and size set the last bit of an edge's coverage (WebKit at a density of 2.75 read a
     half-covered edge one level apart in a target that left the wipe's box out; the foundation suite, 12 Dec
     2026), so they stay what they were. isoAny: one of its draws can put something there (any but a
     destination-out; the draws of a list the browser's own context draws are not asked). */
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
  /* THE PART OF AN ISOLATED LAYER THAT HOLDS SOMETHING (12 Dec 2026, the over step priced in the lab at 3x: the
     effects over the figures, a few glows and sparks over three stages and a wipe down a won stage's curtain, were
     isolated into a target the size of the board on every frame and that whole target laid over the scene, 3.7 million
     pixels blended for well under one million drawn; 31 ms of 282 a frame on the cloud's software GL, and a full
     screen of blending on a phone). The target's box (iso, isoBounds) is cut into cells of ISO_CELL pixels; a cell
     holds something where the box of a draw that can put something there meets it (every draw but a destination-out,
     a pixel of room round each box). The box round the cells that hold something is cut in two along its widest
     band of empty columns or rows, and each part again, while a cut saves more blending than a draw costs
     (ISO_RECT_PX) and the rectangles are few (ISO_RECTS_MAX); the parts never overlap. The scene lays over only
     those (Stage._drawScene): the same quad as the whole target's, once for each rectangle under a scissor, so each
     pixel laid is the pixel the whole quad lays there, to the bit, in any engine; and a pixel left out is
     transparent in the target, which laid over the scene changes nothing. isoN 0 lays the whole box as one, as
     before: a small target, one whose rectangles save too little, a list the browser's own context draws. */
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
    /* (the stack holds parts still to look at, in cells: first column, first row, last column, last row) */
    let n=0,area=0,sn=1;S[0]=0;S[1]=0;S[2]=cols-1;S[3]=rows-1;
    while(sn>0){
      sn--;
      let c0=S[4*sn],r0=S[4*sn+1],c1=S[4*sn+2],r1=S[4*sn+3];
      /* the columns and rows of the part that hold something, and the box round them */
      hasC.fill(0,c0,c1+1);hasR.fill(0,r0,r1+1);
      for(let r=r0;r<=r1;r++){const at=r*cols;for(let c=c0;c<=c1;c++)if(g[at+c]){hasC[c]=1;hasR[r]=1;}}
      while(c0<=c1&&!hasC[c0])c0++;
      if(c0>c1)continue;
      while(!hasC[c1])c1--;while(!hasR[r0])r0++;while(!hasR[r1])r1--;
      /* its widest band of empty columns, and of empty rows */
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
    /* too little saved: one draw of the whole lays it as well */
    if(n===0||area+n*ISO_RECT_PX>ISO_FULL*W*H)return;
    this.isoN=n;
  }
  dispose(){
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
  /* A small shape drawn by V_EDGESUM: true when it is drawn so (or draws nothing), false when it takes the atlas (a
     gradient, a clip of a shape over it, larger than a whole cell, more than EDGESUM_MAX edges). The quad is the cell
     MaskAtlas.shape would make (the same bounds: a stroke's outline cut to the draw's), its edges the same polygons. */
  _edgeSum(i,clip){
    const o=this.ops,k=i*OP_STRIDE,X=this.xo,j=i*XS;
    if(X[j+14]===1||clipIsCell(clip))return false;
    const bx0=o[k+21],by0=o[k+22],bw=o[k+23]-bx0,bh=o[k+24]-by0;
    if(!(bw>0&&bh>0))return true;
    if(bw*bh>CELL_WHOLE||bh>WHOLE_ROWS||bw>=CELL_PACK)return this._bands(i,clip,bx0,by0,bw,bh);
    const base=X[j],np=X[j+1],sub0=X[j+2],ns=X[j+3];
    let P=this.pts,pb=base,pn=np,S=this.subs,sb=sub0,sn=ns,odd=X[j+4]===RULE_EVENODD,tx0=bx0,ty0=by0,w=bw,h=bh;
    if(X[j+5]===1){
      /* a stroke's outline has more edges than its path: past half the limit it is the bands', outlined once */
      if(2*np>EDGESUM_MAX)return this._bands(i,clip,bx0,by0,bw,bh);
      const out=strokeOutline(P,base,np,S,this.cls,sub0,ns,o[k+2],o[k+3],o[k+4],o[k+5],o[k+6],o[k+7],X[j+6],X[j+7],X[j+8],X[j+9],this.dashes,X[j+10],X[j+11],X[j+12]);
      P=out.pts;pb=0;pn=out.np;S=out.sub;sb=0;sn=out.ns;odd=false;
      tx0=Math.max(bx0,Math.floor(out.x0));ty0=Math.max(by0,Math.floor(out.y0));
      w=Math.min(bx0+bw,Math.ceil(out.x1))-tx0;h=Math.min(by0+bh,Math.ceil(out.y1))-ty0;
      if(!(w>0&&h>0))return true;
    }
    if(pn<3)return true;
    /* the edges, from the cell's corner, of each contour of three points or more (covPolys); one along a row adds
       nothing and is left out */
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
    /* (a rectangle written in pieces takes these numbers piece by piece, _fix, and answers -1) */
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
  /* A big shape in bands (bandsOf): its edges copied into the layer's table, one quad a band. False: the atlas's. */
  _bands(i,clip,bx0,by0,bw,bh){
    if(EDGESUM_FORCE==='small')return false;
    const st=this.stage,o=this.ops,k=i*OP_STRIDE;
    const key=shapeKey(this,i,8,null);
    const C=st.bandCache||(st.bandCache=new Map());
    let e=C.get(key);
    if(e===undefined){
      /* (KEPT FROM A SHAPE'S THIRD SIGHT, bandsOf's note: a first sight's bands go into the arena, a second reads
         them there, a third copies them out; a shape with no bands, or the atlas's, is kept at once: there is
         nothing to keep but the answer) */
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
  /* the table's texture, rows tall: a new one when the table outgrew the last (this build's batches read the new one) */
  _esTable(rows){
    const st=this.stage,old=this.esSrc;
    const src=new st.P.BufferImageSource({resource:this.es,width:EDGE_W,height:rows,format:'rgba32float',
      alphaMode:'no-premultiply-alpha',scaleMode:'nearest',addressMode:'clamp-to-edge',autoGenerateMipmaps:false});
    if(old){
      for(let q=0;q<this.bn;q++)if(this.batches[q].src===old)this.batches[q].src=src;
      /* (the other list of a build that writes two, THE CELLS ... THAT NEED A TARGET) */
      {const S=this.pkS;for(let q=0;q<S.bn;q++)if(S.batches[q].src===old)S.batches[q].src=src;}
      st.unbind?.(old);try{old.destroy();}catch(_){}st.esBytes-=old.width*old.height*16;
    }
    this.esSrc=src;this.esNew=true;st.esBytes+=EDGE_W*rows*16;st.textures?.account?.('edgesum',st.esBytes);
  }
  /* the end of a build: the table's texture as tall as the table and uploaded, each quad told its height; a layer
     that drew no small shape holds no table.
     THE TABLE KEPT BETWEEN BUILDS (part b's under step, 12 Dec 2026; the lab read about 210 KB a frame going up at 3x
     with the floor and the effects under the figures in the scene). A layer is built again whenever anything on it
     changed, and most of what changes on the effects' canvases is no edge: a pool's or a shadow's opacity, a
     picture beside the shapes, another layer's atlas. The table was sent whole after every build all the same. Now
     the layer keeps a copy of the edges its texture holds, and a build whose edges are those again, number for
     number, sends nothing (stats.esHeld; esSent counts the tables sent). The copy costs the table's size in the
     page's memory and one pass over it a build. A texture made in this build goes up whole when it is first drawn;
     one PixiJS let go, or a context that came back, is made again from the table as it stands, which is what it
     held.
     ONLY WHAT CHANGED IS SENT (the lab's second reading, 12 Dec 2026 20:08 UTC: in a busy stretch the effects'
     edges are others at every build, held 0, and each send was the whole table at the largest size it ever had, 256
     by 48, 196 KB, whatever the build used of it: a table grows by doubling and never shrinks). A build whose edges
     are not the texture's sends the texels from the first number that differs to the last, and no texel past the
     build's own edges (BufferImageSource.update(from, to), the engine's ranged upload, as the atlases'); a shape that
     kept its edges ahead of one that changed, or behind it, is not sent again. stats.esBytes counts what went up.
     (The first form of this, f2f78c28a, kept its claim on a longer table through a shorter build that was held:
     after a context came back, a build that grew back to the older edges could be held over a texture whose tail was
     the table's leftovers. The claim now ends at the build's own edges.) */
  _esEnd(){
    if(!this.esN){if(this.esSrc)this._esDrop();return;}
    const rows=this.es.length/(4*EDGE_W),T=this.es,n=4*this.esN,st=this.stage;
    if(this.esSrc.height!==rows||this.esSrc.resource!==T)this._esTable(rows);
    let U=this.esUp;
    if(this.esNew||!U||U.length!==T.length){
      /* (a texture made in this build: whole, at its first draw) */
      const made=this.esNew;
      this.esNew=false;
      if(!U||U.length!==T.length)U=this.esUp=new Float32Array(T.length);
      if(!made)this.esSrc.update();
      U.set(n===T.length?T:T.subarray(0,n));this.esUpN=n;
      st.stats.esSent++;st.stats.esBytes+=4*T.length;
    }else{
      /* the numbers the texture is known to hold are U's first esUpN; the build's first n are compared with them */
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
      /* NO MORE IS CLAIMED THAN THE BUILD'S OWN EDGES. Past them the table is not the texture's any more: a shape
         that left for the bands or the atlas wrote its first edges there before it left (_edgeSum's EDGESUM_MAX),
         and a texture made again from the table (a context that came back) holds those. So a build that grows
         again sends its tail, whatever an older build put there. */
      this.esUpN=n;
    }
    const V=this.verts,ih=1/rows;
    for(const vb of this.esQuads)for(let v=0;v<4;v++)V[(vb+v)*VERT_FLOATS+10]=ih;
  }
}
/* the area of a convex polygon of the build's (shoelace), in layer pixels */
function polyArea(p,n){let s=0;for(let j=0;j<n;j++){const a=j*POLY_FLOATS,c=((j+1)%n)*POLY_FLOATS;s+=p[a]*p[c+1]-p[c]*p[a+1];}return Math.abs(s)/2;}
const Q=new Float64Array(4*POLY_FLOATS),QA=new Float64Array(POLY_FLOATS*(4+CLIP_MAX+8)),QB=new Float64Array(POLY_FLOATS*(4+CLIP_MAX+8));
const QC=new Float64Array(POLY_FLOATS*(4+CLIP_MAX+16)),QD=new Float64Array(POLY_FLOATS*(4+CLIP_MAX+16));
/* (THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: a polygon of the build's cut again at a piece's rectangle) */
/* (A DRAW CUT AS THE GPU READS IT WHOLE, _pkFan: the draw's vertices as its program reads them, their places on the
   GPU's grid, a triangle of it and its part inside a rectangle) */
/* (A DRAW CUT AS THE GPU READS IT WHOLE, the cut itself: the part of a polygon, n points, on one side of a line
   across (way 0) or down (1), sign 1 the side past the line. A point within PK_NEAR of the line is on it, so no
   two corners of a piece come nearer than that: see _pkFan.) */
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
/* (whether four vertices as a program reads them, V, are a rectangle along the axes where the GPU puts them (GX,
   GY) whose two triangles read one plane: every number of a vertex goes evenly across it, the first and the third
   together what the second and the fourth are. The vertex beside the first across, 1 or 3 (the one down from it
   is the other); 0 where it is no such rectangle, and the draw is cut triangle by triangle.) */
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
/* what Layer._poly is told of the draw whose polygons it writes */
const EMIT={colour:0,slopes:0,cf:null,cx0:0,cy0:0,cx1:0,cy1:0,Ws:0,Ht:0,variant:0,grad:null,mu:0,mv:0,ku:0,kv:0,mx:0,my:0};

/* ---- THE GPU SURFACE ---- */
class GpuSurface{
  constructor(stage,options){
    this.stage=stage;this.kind='gpu';
    this.root=options.root;this.host=options.host||options.root;
    this.strict=options.strict===true;
    this.layers=[];this.bands=[];this.sheets=new Set();this.disposed=false;this.keeps=null;
    this.hostX=0;this.hostY=0;this.stageX=0;this.stageY=0;this.snapK=0;this.measuredRoot=null;this.rootBox=false;this.zoom=1;
    /* THE UPPER DECK: the stacking level this surface's deck starts at, 0 while it has none */
    this.deckZ=0;
    /* D17: made with the stage's answer unless the match's switch says otherwise, and kept for the surface's life */
    const sc=typeof options.scale==='number'?options.scale:NaN;
    this.scale=Number.isFinite(sc)?Math.min(1,Math.max(SCALE_MIN,sc)):stage.answerScale||1;
    this.step=typeof options.step==='string'?options.step:stage.answerStep||'';
    /* THE ADAPTIVE STEPS: the share of the screen's density this surface's board asked for (density), 1 for all of it */
    this.dens=1;
    /* THE CELEBRATIONS on this board: the match's switch (Stage.fit), else the lab's and the suites' global */
    this.celebrations=typeof options.celebrate==='boolean'?options.celebrate:celebrationsOn(undefined)===true;
    /* THE SHOW LIGHTS on this board: the parts on (the build's constants, the lab's globals), read once as the board
       is made; what its board told them (showLights) */
    this.showOn=showFlags();this.showTold=null;
    /* THE TRICK LOOKS on this board: the build's constant, the lab's and the suites' global, read once as the board is made */
    this.trickOn=trickLooksOn()===true;
    /* (THE TRICK LOOKS' STEPS, rivals-route-park.js: whether the last list the stage drew had a look in it) */
    this.trickLive=false;
    /* THE OVATION STORM on this board: the build's constant, the lab's and the suites' global, read once as the board is
       made, with the server's word for its family (stormCap: off, none; webgl, never on the chip; simple, the simpler
       WebGL form only; the match's switch, Stage.fit, else the stage's own); stormFull: the board drawn at its whole look
       (the park view's adaptive steps all off: stormStep) */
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
  /* THE UPPER DECK. deckPath(): the way this page's stage would show a deck, 'bitmap' or 'copy', '' where it has none
     (the module then keeps its upper layers, and with them all of part b, as page canvases). deck(z): from now on this
     surface's layers at stacking level z and up (7 when not given, where today's effects canvas stands) are shown over
     the page by the deck's canvas; answers the path, '' where there is no deck. deckInfo(): the path and how many
     passes were brought to the deck's canvas, null while this surface has no deck. Today's canvases answer '' and
     null (CanvasSurface). */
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
    /* (THE UPPER DECK'S PATCH WAY's counts beside them, Stage.deckInfo) */
    const i=this.stage.deckInfo();
    return {path:D.path,copies:D.copies,reads:i.reads,patches:i.patches,patchPx:i.patchPx,stripBytes:i.stripBytes,fulls:i.fulls,dropped:i.dropped,boxes:i.boxes,boxPx:i.boxPx,lates:i.lates,ms:i.ms};
  }
  /* D10's bands above the page: ordinary 2D canvases, made here so they stack where today's effects canvas does. */
  band(name,z=7){
    const c=document.createElement('canvas');
    c.className='gpu-band gpu-band-'+String(name||'band');
    c.setAttribute('aria-hidden','true');
    c.style.cssText='position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:'+(z|0)+';visibility:hidden;';
    (this.host||this.root).appendChild(c);
    this.bands.push(c);
    return c;
  }
  /* A file picture (a performer sheet, a scenery picture) kept in graphics memory by the stage's store and asked for
     by its versioned URL (TEXTURES has the whole of it). options: rects, the frames' rectangles [x, y, w, h] in the
     picture's own pixels (frame(i, out) answers the i-th; a row with no drawing is null); size, [w, h] of the picture
     where the module knows it; load, the module's own download, (url, why) => a promise of the picture's bytes (a
     Blob, an ArrayBuffer, or an ImageBitmap decoded on a thread of the module's), why being 'first' or 'restore';
     ready, called with the handle every time the picture has come to the GPU (after a context loss again), from the
     stage's own task and never inside the call that asked. The handle is this surface's until its release() or the
     surface's dispose(). Null on a surface that is gone; today's canvases answer null (CanvasSurface.sheet). */
  sheet(url,options){
    if(this.disposed)return null;
    const h=this.stage.textures.sheet(this,url,options);
    if(h)this.sheets.add(h);
    return h;
  }
  /* THE LINK'S RATE, to read only: what the page's own finished downloads of game art measured (linkRate: their bytes
     over the time their bodies took, in bytes a millisecond, the number behind report().linkKBps), 0 where none is
     measured yet and on a surface that is gone; today's canvases answer 0 (CanvasSurface.linkRate). For a module on a
     board and the labs: the engine hold reads the module's own linkRate(), as no surface exists at the search. (The
     park module's entrance-beside rule, which read this first, was priced and dropped at 10:12 UTC 12 Dec 2026.) */
  linkRate(){
    if(this.disposed)return 0;
    try{const r=linkRate();return r>0&&Number.isFinite(r)?r:0;}catch(error){this.stage._fault(error);return 0;}
  }
  /* THE FILES KEPT: the store's files (by the URL they were asked by) this board keeps past their idle time, a figure
     of their card standing on it; each call names the whole list ([] for none), and a Surface that goes keeps none.
     They yield to the budget the moment the store needs room (Textures._trim). */
  keep(urls){
    if(this.disposed)return;
    try{
      this.keeps=new Set(Array.isArray(urls)?urls.filter(u=>typeof u==='string'&&u):[]);
      this.stage.textures?._sweepSoon();
    }catch(error){this.stage._fault(error);}
  }
  /* D10: frames of a store sheet as pictures a 2D canvas draws (FrameCopies has the whole of it). frameCopies(sheet,
     frames) answers a hold (release() when the carry ends), null on a surface that is gone or for no sheet of the
     store; frameCopy(sheet, i) answers frame i's copy (an ImageBitmap of the frame's own size) or null while it is not
     made: skip the draw. */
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
  /* A PICTURE HELD BY THE PARTS DRAWN (Textures.part): a module says of a picture it hands its draws, an image or a
     bitmap, that it is an atlas drawn a few rectangles at a time. The store then holds the rectangles drawn and not
     the whole picture; what is drawn does not change. Said once a picture, for the page (a later Surface draws it
     the same way); any other kind of picture is left as it is. */
  byParts(img){
    if(!(typeof ImageBitmap!=='undefined'&&img instanceof ImageBitmap)&&!(typeof HTMLImageElement!=='undefined'&&img instanceof HTMLImageElement))return;
    if(BY_PARTS.has(img)||PARTS_LEFT.has(img))return;
    BY_PARTS.add(img);
    this.stage.textures?.byParts(img);
  }
  /* Whether the Painter draws a kind of call (PAINTER_DRAWS); today's canvases draw every kind. */
  can(name){return PAINTER_DRAWS.has(String(name));}
  /* The same Web Animation a module plays on all of its layers' canvases (the board shake: the effects animate every
     board canvas's translate with one set of keyframes), played on the stage canvas, so the whole scene moves with them
     as the browser moves today's canvases. A layer's own canvas shows nothing under the Surface, so its animation alone
     moved nothing (Tests, 11 Dec: the ground still while today's shook, up to 218 levels over 505k pixels at 2x). The
     stage measures its layers from the root, which no such animation moves (_measure). Answers the Animation, or null
     where this surface is not the one on the stage. */
  animate(keyframes,options){
    const c=this.stage.canvas;
    if(this.disposed||this.stage.active!==this||!c||typeof c.animate!=='function')return null;
    /* (THE UPPER DECK's canvas shows this surface's upper layers: it moves with the stage's) */
    const D=this.deckZ>0?this.stage.deck:null;
    if(D&&D.el.isConnected&&typeof D.el.animate==='function'){try{D.el.animate(keyframes,options);}catch(error){this.stage._fault(error);}}
    /* (THE UPPER DECK'S PATCH WAY: the boxes between take the shake's reach while it runs) */
    if(D&&D.patch){try{D.patch.shake(keyframes,options);}catch(error){this.stage._fault(error);}}
    try{return c.animate(keyframes,options);}catch(error){this.stage._fault(error);return null;}
  }
  /* THE CELEBRATIONS: kind 'win' (your Ovation; at, the won stage's crown point) or 'ko' (your glove's knockout of a
     rival's act; at, its body's centre), at = {x, y} in the board's own CSS px (the host's, as the effects module
     measures it). The stage draws it at the top of its scene; true where it plays. False, drawing nothing, where this
     board's switch has them off, on a surface that is not the one on the stage, under a lost context and on today's
     canvases (CanvasSurface has no celebrate). */
  celebrate(kind,at){
    /* (THE SHOW LIGHTS' mood answers the same moments, whether the celebrations are on or not) */
    if(!this.disposed&&this.showOn&&this.showOn.mood&&this.stage.active===this)try{this.stage.showMoment(this,kind,at);}catch(error){this.stage._fault(error);}
    if(this.disposed||!this.celebrations||this.stage.active!==this)return false;
    try{return this.stage.celebrate(this,kind,at)===true;}catch(error){this.stage._fault(error);return false;}
  }
  /* THE OVATION STORM at your Ovation (rivals-route-parkfx.js): o = {x, y: the won stage's crown point; box: the stage's
     box {x, y, w, h}; keep: the performers' boxes the storm is kept off, the nearest first; seed}, in the board's own CSS
     px. The form it plays in ('webgpu' or 'webgl'), or false where none plays (the switch off, a board that is not the
     one on the stage, a lost context, today's canvases: CanvasSurface has no storm). */
  storm(o){
    if(this.disposed||!this.stormOn||this.stage.active!==this)return false;
    try{return this.stage.storm(this,o)||false;}catch(error){this.stage._fault(error);return false;}
  }
  /* THE TOP STEP (rivals-route-park.js, THE ADAPTIVE STEPS): full, the board at its whole look (every step off); false
     keeps its storms on the WebGL form; half, THE BASE LOOK on: the WebGL form with half its particles */
  stormStep(full,half){this.stormFull=full!==false;this.stormHalf=half===true;return this.stormOn;}
  /* A knockout decided (its exit starts, frames before its strike calls celebrate('ko')): the stage makes the knockout's
     target at its next drawing, so no strike frame pays for it, and lets it go after the window. True where it will. */
  celebrateSoon(kind){
    if(this.disposed||!this.celebrations||this.stage.active!==this)return false;
    try{return this.stage.celebrateSoon(this,kind)===true;}catch(error){this.stage._fault(error);return false;}
  }
  /* THE SHOW LIGHTS: the board tells its Reduce Motion (rm), its stages' boxes (stages: by stage, the boxes its
     stageClip gives, {x, y, w, h, r} in the board's CSS px, null for a stage it has not), each stage's newest card
     (targets: by stage, {x, y, s, f, w, uid}, its middle at rest, its height, its floor's y (where its feet stand; the
     foot of its height where not told) and its tile's width (its height's where not told) in the board's CSS px, null
     with none) and the stages won (closed: by stage), whenever any of them changes (rivals-route-parkfx.js). True
     where any of them draws on this board; nothing draws before the first tell. */
  showLights(o){
    if(this.disposed||!this.showOn||!o||typeof o!=='object')return false;
    try{return this.stage.showTell(this,o)===true;}catch(error){this.stage._fault(error);return false;}
  }
  /* stage i's hype has reached 80% of the Crowd (rivals-route-parkfx.js 'near-crowd'): its glint, where the glint is
     on and this board is drawn. True where it plays. */
  showGlint(i){
    if(this.disposed||!this.showOn||!this.showOn.sheen)return false;
    try{return this.stage.showGlint(this,i)===true;}catch(error){this.stage._fault(error);return false;}
  }
  /* THE TRICK LOOKS: the board's list for this frame (rivals-route-parkfx.js), quads and bursts in the board's own CSS
     px ({k:'q', x, y, w, h, m, ...}, {k:'b', id, p, x, y, o}); an empty list says none plays; step, THE TRICK LOOKS'
     STEPS' (the board's adaptive steps 'tk1' and 'tk2', rivals-route-park.js: 2 or none every layer, 1 simpler, 0
     simplest). True where the stage draws them; false (draw today's engine) where this board has them off, on a surface
     not on the stage, under a lost context, where the device refused their programs, and on today's canvases
     (CanvasSurface has none). */
  trickLooks(list,step){
    if(this.disposed||!this.trickOn||this.stage.active!==this){this.trickLive=false;return false;}
    let ok=false;try{ok=this.stage.trickTell(this,list,step)===true;}catch(error){this.stage._fault(error);ok=false;}
    this.trickLive=ok&&Array.isArray(list)&&list.length>0;
    return ok;
  }
  activate(){this.stage.attach(this);}
  /* THE ADAPTIVE STEPS: this surface's scene drawn at `share` of the screen's density from the stage's next frame (1:
     all of it) while it is the stage's (and from when it is again). Answers the density it is then drawn at, device
     pixels a CSS px, which the board lays its canvases at; 0 for a surface gone. densityFor: the density a share
     would give on this screen, asking nothing. */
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
  }
}

/* ---- THE CELEBRATIONS ----
   (owner, 12 Dec 2026 11:13 UTC, on the graphics headroom demo: "I like knockout and win confetti. Include both in this
   wave if there's no performance loss"; Integration's ruling of 11:18 UTC) Two moments the stage draws itself, as the
   demo drew them (tools/match-renderer/kit/gpu-kit.js, its scenes "Win confetti" and "Knockout"): the WIN CONFETTI at
   your Ovation (about 1,100 confetti from the bottom corners of the screen, 50 coins and 70 sparkles from the won stage's
   crown point) and the KNOCKOUT where your glove knocks out a rival's act (a ripple, a short zoom punch and a flash over
   the whole scene, sparks, a ring and sparkles at its body). The effects module asks for them (rivals-route-parkfx.js,
   THE CELEBRATIONS) through its Surface, celebrate(kind, at).
   Where: the last draw of the stage's lower pass, over every layer the stage canvas shows (the figures, once pk-fig is
   one) and under everything the page lays over that canvas: the tiles' marks (the level coin, the Show Time bar), the
   air's and the effects' own canvases (pk-air and pfx-c, z 7 in #m-board; pfx-c draws the Ovation's and the KO's own
   effects), the HUD and every other element. With THE UPPER DECK that order stays (Integration, 12 Dec 2026 19:15
   UTC): pk-air and pfx-c are then layers of the scene, drawn in the deck's pass and shown over the marks, and these
   stay under them, the lower pass's last draw; the knockout's target takes the lower pass only. It is what the owner
   saw and approved (the in-game video, pk-air and pfx-c page canvases over the stage), it keeps the marks over
   everything under them, and it needs no second target.
   How: every particle is written once, at its moment, into a buffer the graphics chip moves (one draw a kind: the
   confetti and coins on the normal blend, the sparks, ring and sparkles added); every shape is drawn by its formula at
   the pixel it lands on (no picture, no texture), and the sparkles', sparks' and ring's glow is drawn inside their own
   draw (the demo's glow chain's halo as one gaussian of each particle's own energy: no render texture, no pass). The
   knockout's 0.85 s render the scene into a target the size of the screen and draw it to the screen through one pass;
   that target is made as the board seats and kept while a board with celebrations is up (texMb counts it). Nothing is
   drawn and nothing is asked of the frame loop outside the moments; one render after a moment ends clears its last
   pieces. Every program is compiled off screen before the first match that may need it (Stage start; else as the board
   seats), never at the moment.
   Switches: the server's match_renderer.celebrate ('1': on) with the GPU Surface (RivalsMatchRenderer, Celebrations);
   globalThis.__PARK_CELEBRATE__ (true or false) wins over it for the lab and the suites. Off, the stage makes no program,
   no buffer and no target for them and draws nothing. Today's canvases never draw them, and under Reduce Motion the
   effects module never asks (decoration, D-162). One look on every phone (D-198).
   THE KNOCKOUT'S WAYS (13 Dec 2026, after the phone round: the Galaxy A50's knockout windows read 21 to 25 fps with
   them on against 38 to 40 off; Integration's go of 12:23 UTC for a lab switch, default unchanged): 'full', the
   knockout as built and approved; 'light', the same look for less work (the ripple's math only near its ring, the
   zoom's taps as few as keep each step within CEL_LIGHT.step device px, its sums at medium precision, the pass left out
   once the ripple moves less than half a pixel and adds less than half a level); 'flash', no target and no pass (the
   ripple and the punch left out; the sparks, ring and sparkles stay, the flash drawn as one added quad over the lower
   pass). globalThis.__PARK_CEL_KO__ picks one for the lab, the suites and the phone round; anything else is 'flash'.
   Players get 'flash': the owner's choice (13 Dec 2026, 13:04 UTC, on the A50's run of the three: full 28.7 and 32.3
   fps in its knockout windows, light 31.1 and 31.0, flash 36.8 and 33.2, none 37.7). 'full' and 'light' stay for the
   lab. */
const CEL_SHAPE=Object.freeze({STAR:1,CONFETTI:2,COIN:3,STREAK:4,RING:5});
/* the demo's presets (gpu-kit.js PRESETS): half sizes and speeds in CSS px */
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
/* the demo's glow: strength 1.15, its chain's blur about 8.5 device px at any density */
const CEL_HALO=Object.freeze([1.15,8.5]);
/* the knockout's post (the demo's): ripple, zoom punch, flash */
const CEL_RIPPLE=Object.freeze({strength:0.04,speed:0.95,life:0.85,width:0.035});
const CEL_PUNCH=Object.freeze({strength:0.55,life:0.32});
const CEL_FLASH=Object.freeze({color:0xfff4dc,amount:0.18,life:0.2});
/* how long a knockout decided keeps its target made, waiting for its strike (the strike comes 0.06 s after its exit
   starts, rivals-route-parkfx.js exit; the window then keeps it), in ms on the frames' clock */
const CEL_SOON_MS=1000;
/* where the win's confetti leave: the screen's bottom corners, 140 px up, thrown in and up (the demo's cannons) */
const CEL_CORNER=Object.freeze({x:0.04,up:140,angle:[-1.12,-2.02],box:[10,40]});

/* The particles' vertex (gpu-kit.js PART_VERTEX, the shapes these two moments use): each particle's own life on the
   clock, its flight under gravity and drag, its spin and flutter, its size and fade; HALO, its glow's gaussian, the quad
   grown to hold three sigmas of it. */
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
/* Each shape by its formula at the pixel it lands on, anti-aliased over one device pixel (gpu-kit.js PART_FRAGMENT). */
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
/* The knockout's pass (gpu-kit.js POST_FRAGMENT with its grade, vignette and haze left out, as the knockout drew none):
   two ripples move the fetch, ZOOM adds the punch's radial blur of 10 fetches toward its centre, and the flash. A quad
   in clip space; uPass.x -1 onto the screen (GL's rows, bottom first), so vUV's v is 0 at the top either way.
   A ripple's band is exp(-x*x): past 4 widths from its ring it is under 1.2e-7, so it moves the fetch by under 6e-5 of a
   device pixel at 3x and adds under 1e-4 of a level, and its math is not worked out there (13 Dec 2026, the full
   knockout's thread: the same picture, cel-pass-bench.mjs reads 0 pixels apart on the warp and 3 of 3.8 million one level
   apart on the punch at 3x; a phone's GPU skips the math for the screen away from the ring, the cloud lab's SwiftShader
   does not, so the lab prices it the same). */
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
/* THE KNOCKOUT'S WAYS: the switch's words; 'light''s widest zoom step (device px) and its cut (under half a device pixel
   of ripple and half a level of its glint, the pass is left out) */
const CEL_KO_WAYS=Object.freeze(['full','light','flash']);
const CEL_LIGHT=Object.freeze({step:2,cut:0.5});
function celKoWay(){const w=globalThis.__PARK_CEL_KO__;return CEL_KO_WAYS.includes(w)?w:'flash';}
/* 'light''s pass: the approved one's picture with less work. Coordinates at high precision (a texel's place at 2,400
   device px needs it), the sums at the medium precision the program asks for. A ripple's band is exp(-x*x): past 3.5
   widths from its ring it moves the fetch less than 1e-6 and adds less than 1e-5, so it is not worked out there. The
   zoom's taps: today 10 over 9 steps of dz; here as many (2 to 10) as keep each step within uZoom.x device px over the
   same span (uZoom.yz the target's device size), so near the punch's centre fewer, at the far edges at its height the
   same 10. */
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
/* 'flash''s one quad: the knockout's flash added over the lower pass (the approved pass adds the same colour times the
   same amount to every pixel; the canvas has no alpha, so 0 is added to it) */
const CEL_FLASH_FRAGMENT=`uniform vec4 uFlashAdd;
void main(void){
  finalColor=vec4(uFlashAdd.rgb*uFlashAdd.a,0.0);
}`;
/* a small fast generator with a seed (gpu-kit.js rng): the same moment draws the same pieces */
function celRng(seed){let s=seed>>>0||1;return ()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
const celSpan=(r,v)=>Array.isArray(v)?v[0]+(v[1]-v[0])*r():(v||0);
/* 0xRRGGBB and an alpha as four bytes r, g, b, a in memory (the attribute's unorm8x4) */
function celRgba(hex,a){
  const A=Math.max(0,Math.min(255,Math.round((a??1)*255)));
  return (((A<<24)>>>0)|((hex&255)<<16)|(hex&0xff00)|((hex>>16)&255))>>>0;
}
const CEL_FLOATS=17,CEL_BYTES=CEL_FLOATS*4;
/* One kind of particle (a blend of its own): a buffer of `capacity` particles written as a ring, drawn in one draw while
   any is alive. Instanced where the context has it (WebGL 2, or WebGL 1's ANGLE_instanced_arrays), else four vertices a
   particle under one index buffer. */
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
  /* preset p from x, y at time now (seconds of the stage's clock), with the fields of o over the preset's; answers how
     many were written. The ring starts again at 0 once every piece written before has ended. */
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
/* EVERY PROGRAM SAID ANOTHER WAY (16 Dec 2026). A Redmi 9A in Chrome refused the show lights' beams program at its
   board's first tell (V815, "program_refused: hr-show-beams", 16 Dec 12:32 UTC), as a Galaxy A12 had refused the
   painter's solid program (A PROGRAM THE DEVICE REFUSED, SAID ANOTHER WAY) and a PowerVR phone the storm's (ITS PROGRAM
   SAID ANOTHER WAY): each of those fixes asked its own program again, and every other family still went without at
   its first refusal. So every program of THE CELEBRATIONS, THE SHOW LIGHTS, THE TRICK LOOKS and THE OVATION STORM is
   made in a wording (GL_WAYS), and a device that refuses one is asked in each other before its family goes without
   (Stage._wordedRound): 0 as written; 1 the same text as GLSL ES 3.00 (WebGL 2 alone, and only for a text written
   without its #version line, which PixiJS 8.23.0 hands over as GLSL ES 1.00 behind its own defines: in as varying,
   texture as texture2D, finalColor as gl_FragColor); 2 as written, compiled afresh (a driver short of something for a
   moment). The same arithmetic in the same order: the foundation suite draws each family's moment in every wording and
   compares every byte. Only the refused program is said again, its family made again around it (every other program
   kept as it was made: nothing compiled twice, and one linked ahead, THE PROGRAMS LINKED AHEAD, still the one handed
   over in its own step); only where one is refused in every wording does its family go
   without, as before, and the fault carries the driver's own words for its first wording (Stage._said). The painter
   keeps its own four (PAINTER_WAYS: two of them trimmed to what each of its programs reads). GL_WAY_FORCE (the
   suites): 0 as found; 1 or 2 every family program from then on in that wording where its text and context allow. */
const GL_WAYS=[0,1,2];
let GL_WAY_FORCE=0;
/* (the wordings a program whose fragment text is fragment can be asked in on a context, gl2 or not) */
function glWays(fragment,gl2){return GL_WAYS.filter(way=>way!==1||gl2===true&&!String(fragment).includes('#version 300 es'));}
/* (a program's two texts in a wording: 1 puts the version line first, and declares the output an ES 1.00 text leaves
   to the engine's defines; the others as written) */
const GL_FINAL_OUT=/\bout\s+(?:(?:highp|mediump|lowp)\s+)?vec4\s+finalColor\s*;/;
function glWorded(vertex,fragment,way){
  if(way!==1||String(fragment).includes('#version 300 es'))return {vertex,fragment};
  const es3='#version 300 es\n';
  return {vertex:es3+vertex,fragment:es3+(GL_FINAL_OUT.test(fragment)?'':'out vec4 finalColor;\n')+fragment};
}
/* (a family's wordings, kept by its stage across the family's makings: each program's wording by its name, the
   program last made for each name and its wording, the driver's words for each refused, and the names already noted
   as worded) */
function glWordings(){return {ways:Object.create(null),made:new Map(),said:new Map(),noted:new Set()};}
/* A family's program maker (each family's constructor; wd its wordings, Stage._wordedRound): the program named name
   made in its wording (wd.ways[name], else as written, or the suites' GL_WAY_FORCE where it applies), or the one the
   family's last making made in that wording, as it was (wd.made: nothing compiled again, and a program linked ahead
   still the one the stepped start hands over); fp its fragment precision. The family keeps each program's name
   (names: its fault's) and its text as written and wording (made: the wordings left). */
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
/* (a family's making let go: its buffers and targets; its programs stay with the engine, each for the next making) */
function glDrop(L){try{L.destroy();}catch(_){}}
/* The two moments on one stage: made the first time a board with celebrations on needs them (Stage._celBuild), kept for
   the page; the knockout's target only from a knockout decided to the end of its window (Integration, 12 Dec: 10.4 MB
   at 2.75x held all match for a 0.85 s moment is memory the store's pictures could have; the lab's __PARK_CEL_TARGET__
   'seat' keeps it for the board's whole time, as it was first built, for its A-B). */
class Celebrations{
  constructor(stage,wd){
    const P=stage.P,ctx=stage.renderer.context;
    this.stage=stage;this.P=P;
    this.instancing=stage.gl2||!!ctx.extensions?.vertexAttribDivisorANGLE;
    this.epoch=null;
    this.stats={win:0,ko:0,draws:0,passes:0,uploads:0,uploadBytes:0,renders:0,warmed:0,made:0,dropped:0,madeFrame:-1,koFrame:-1,flashes:0};
    this.atSeat=globalThis.__PARK_CEL_TARGET__==='seat';
    /* THE KNOCKOUT'S WAYS: read once, as the stage makes them */
    this.way=celKoWay();this.flashNow=0;
    const light=this.way==='light',flashOnly=this.way==='flash';
    this.quadIdx=new P.Buffer({data:new Uint16Array([0,1,2,0,2,3]),usage:P.BufferUsage.INDEX});
    this.local=new P.UniformGroup({uTransformMatrix:{value:new P.Matrix(),type:'mat3x3<f32>'}});
    /* (each program in its wording, EVERY PROGRAM SAID ANOTHER WAY: wd the stage's for them, Stage._celBuild) */
    const make=glMaker(this,stage,wd),prog=(name,vertex,fragment,fp)=>make('hr-cel-'+name,vertex,fragment,fp);
    this.programs={plain:prog('particles',CEL_VERTEX,CEL_FRAGMENT),halo:prog('particles-halo','#define HALO 1\n'+CEL_VERTEX,'#define HALO 1\n'+CEL_FRAGMENT)};
    if(flashOnly)this.programs.flash=prog('flash',CEL_PASS_VERTEX,CEL_FLASH_FRAGMENT);
    else if(light){this.programs.warp=prog('warp-light',CEL_PASS_VERTEX,CEL_POST_LIGHT,'mediump');this.programs.zoom=prog('zoom-light',CEL_PASS_VERTEX,'#define ZOOM 1\n'+CEL_POST_LIGHT,'mediump');}
    else{this.programs.warp=prog('warp',CEL_PASS_VERTEX,CEL_POST_FRAGMENT);this.programs.zoom=prog('zoom',CEL_PASS_VERTEX,'#define ZOOM 1\n'+CEL_POST_FRAGMENT);}
    const state=(mode,blend)=>{const s=new P.State();s.blend=blend!==false;s.blendMode=mode;s.culling=false;s.depthTest=false;return s;};
    this.state={normal:state('normal'),add:state('add'),none:state('normal',false)};
    this.drawOpts={geometry:null,shader:null,state:null,size:6,start:0,instanceCount:1};
    /* bottom to top: the confetti and coins, then the sparks, ring and sparkles with their glow */
    this.conf=new CelParticles(this,{blend:'normal',capacity:4096,seed:0x5eed});
    this.fx=new CelParticles(this,{blend:'add',capacity:1024,seed:0x5eee,halo:CEL_HALO});
    /* the knockout's post */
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
    /* 'light''s zoom step and the target's device size; 'flash''s colour and amount */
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
    /* the moments asked since the last drawing, started at the next (begin) */
    this.queue=[];
    /* knockouts decided (soon) and not yet struck: a new one asked since the last drawing, how many wait, and until when
       their target is kept for them (the frames' clock) */
    this.soonAsk=false;this.pending=0;this.holdUntil=-Infinity;
  }
  /* A moment asked: kind 'win' or 'ko' at x, y (the stage's CSS px), started at the next drawing (begin). */
  play(kind,x,y){this.queue.push({kind,x,y});if(this.queue.length>4)this.queue.shift();}
  /* A knockout decided, its strike to come: its target made at the next drawing (begin). */
  soon(){if(this.way!=='flash')this.soonAsk=true;}
  /* the moments' clock in seconds: from the frame time of the drawing that started a moment while none played (begin),
     so it is read on the frames' own clock only and stays small for the shaders' float clock */
  sec(ms){return (ms-this.epoch)/1000;}
  _idle(ms){if(this.epoch===null)return true;const t=this.sec(ms);return !this.conf.live(t)&&!this.fx.live(t)&&!this._postOn(t)&&!this._flashOn(t);}
  /* The win: the confetti from the screen's bottom corners (w by h, the stage's CSS px), the coins and sparkles from
     the crown point x, y (the stage's CSS px). */
  win(x,y,w,h,ms){
    const t=this.sec(ms),C=CEL_CORNER,base=h-C.up;
    this.conf.burst(CEL_PRESETS.confetti,w*C.x,base,{angle:C.angle[0],box:C.box},t);
    this.conf.burst(CEL_PRESETS.confetti,w*(1-C.x),base,{angle:C.angle[1],box:C.box},t);
    this.conf.burst(CEL_PRESETS.coins,x,y-30,{delay:[0,0.25]},t);
    this.fx.burst(CEL_PRESETS.sparkles,x,y-40,{radius:30},t);
    this.stats.win++;
  }
  /* The knockout at x, y (the stage's CSS px). */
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
  /* whether the scene must be drawn at ms: a moment alive, or the frame after one that drew (its last pieces cleared) */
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
  /* This frame's post: the uniforms set, and the target the scene renders into (null: no knockout now, straight to the
     screen). w, h the stage's CSS size; dw, dh its device pixels, the knockout's target's size. */
  begin(ms,w,h,dw,dh){
    if(this.soonAsk){this.soonAsk=false;this.pending++;this.holdUntil=ms+CEL_SOON_MS;}
    if(this.queue.length>0){
      if(this._idle(ms)){this.epoch=ms;this.conf.clear();this.fx.clear();for(const r of this.rips)r.t0=-1;this.pun.t0=-1;this.fl.t0=-1;}
      for(const q of this.queue){if(q.kind==='win')this.win(q.x,q.y,w,h,ms);else{this.ko(q.x,q.y,ms);if(this.pending>0)this.pending--;}}
      this.queue.length=0;
    }
    /* The knockout's target: made at the drawing after a knockout is decided (its strike some frames later draws into it),
       or at its strike where none was (a knockout no exit told of), and let go at the first drawing after its window
       with no other knockout waiting; a strike that never came gives it up CEL_SOON_MS after. The lab's 'seat': all the
       board's time. */
    if(this.pending>0&&!(ms<this.holdUntil))this.pending=0;
    if(this.way!=='flash'&&(this.atSeat||this.pending>0||this.epoch!==null&&this._postOn(this.sec(ms))))this.fit(dw,dh);
    else if(this.rt)this.dropTarget();
    this.flashNow=0;
    if(this.epoch===null){this.variant=null;return null;}
    const t=this.sec(ms),U=this.u.uniforms;
    /* 'flash': the flash's amount for this frame's quad (draw), and never a pass */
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
        /* 'light': a ripple that moves a pixel by less than CEL_LIGHT.cut device px (at most 0.43 s of the target's
           height) and adds less than CEL_LIGHT.cut of a level (its glint at most 2.1 s) is left out */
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
  /* the post pass from the target to the screen */
  end(){
    const s=this.shaders[this.variant],stage=this.stage;
    s.resources.uTexture=this.rt.source;
    this.passJob=s;
    try{stage.renderer.render({container:this.passRoot,target:stage.renderer.view.renderTarget,clear:true,clearColor:stage.background});}
    finally{this.passJob=null;s.resources.uTexture=this.P.Texture.WHITE.source;}
    this.stats.passes++;stage.fc.draws++;
  }
  /* 'flash''s quad over the whole lower pass, added */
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
  /* the scene's last draw (Stage._drawScene, the full-density pass): what is alive now; res, device px per CSS px; fx,
     fy, the pass's scale (the knockout's target is made in its own whole pixels, as the smaller pass's is) */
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
  /* The knockout's target: the stage's own device pixels, in whole pixels (the scene drawn into it at the pass's scale,
     as into the smaller pass's target; the pass samples it texel for texel), made again only when the stage's size
     changes. Made for good on the GPU where it is made (cleared once: PixiJS gives a target its texture and framebuffer
     at its first render), so the strike's frame finds it there. */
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
  /* Every program compiled and drawn once, with each blend, into a 4 x 4 target of its own (rivals-shader-warm-off-
     screen), and a particle of each kind written and taken back. */
  warm(){
    const P=this.P,stage=this.stage,r=stage.renderer,rt=P.RenderTexture.create({width:4,height:4,resolution:1});
    /* (the warm-up's own draws and uploads are not a moment's: the counts stay as they were) */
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
  /* a lost context: the moment playing is dropped (nothing resumes after the context comes back) */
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
/* Whether a switch (the boot payload's match_renderer) has the celebrations on: the lab's and the suites' global first,
   then the server's word, only with the GPU Surface. */
function celebrationsOn(server){
  const o=globalThis.__PARK_CELEBRATE__;
  if(o===true||o===false)return o;
  return server!==undefined&&serverPlan(server).celebrate;
}

/* ---- THE SHOW LIGHTS ----
   (owner, 13 Dec 2026 21:29 UTC: "Our graphics should be exceptional and eye catching. Something that players are not
   used to seeing in games and captivates them"; his pick of 14 Dec 2026 06:53 UTC, from the preview: "Let's have the
   Stage beams shine on the newest (most recently added) card played on the stage. Light dust is good. No Glass stages
   needed. Glass glint only when a stage's hype reaches 80%. Moment light is good.") Light the stage draws itself over
   the board, as a show hall's air holds it, each part behind a build constant of its own (the preview and its numbers:
   docs/specs/2026-12-11-match-renderer/show-lights.md):
   - SHOW_BEAMS: a soft beam for each stage from a lamp above the frame (the left stage's from beyond the top left
     corner, the middle one's from high above, the right one's from beyond the top right corner), resting on the
     newest card played on that stage: it comes down behind the performer and lands in a soft pool of light on the
     floor under it, on its floor light or its podium (THE LIGHT BEHIND THE PERFORMER, below); when another card is
     played there the beam swings to it, and with no card on the stage it rests on the stage's middle with no pool. A
     won stage's beam fades out (its curtain covers the stage). A faint haze moves inside each beam and the beam
     breathes a little about its card. Laid with the screen blend, so no pixel it crosses clips.
   - SHOW_MOTES: dust in the air, rising and drifting, faint everywhere and glittering where a beam crosses it (each
     mote reads the beams' light at its own place, in its vertex shader).
   - SHOW_SHEEN: the glint: when a side's hype on a stage reaches 80% of the Crowd (the board's own warning share,
     rivals-route-parkfx.js 'near-crowd'), a glint runs down that stage, inside its rounded box (the board's stageClip).
   - SHOW_MOOD: the beams answer your moments: at your Ovation they turn toward the won stage's crown and warm to gold
     for 2.6 s; at your knockout they surge white for half a second (the moments' own call, Surface.celebrate).
   (The glass stages of 13 Dec, a still reflection on each stage, were left out at the owner's word.)
   Where: the beams and the dust just before the figures' layer (pk-fig), under the figures, their marks, the air, the
   effects and the celebrations (THE LIGHT BEHIND THE PERFORMER); the glint the lower pass's last draw before THE
   CELEBRATIONS, as before; at the stage's full density. They ride the board's own frames: nothing here asks for
   a frame but a beam on its way to a new card, a glint and a mood while they play. How: each part is drawn by its
   formula at the pixel it lands on (no picture, no texture, no target): the beams are one draw of six quads (two a
   beam) of a few floats a frame, each beam only as long as its card is far, the motes one draw of a buffer written
   once, a glint one quad while it runs. The programs are compiled and drawn once off screen when a board first tells them (warm), and again after a
   context comes back; never at a moment.
   Reduce Motion (D-162: decoration only): the beams stand still on their cards and move to a new card at once, with
   no sweep; no motes, no glint, no mood. The board tells the stage its Reduce Motion, its stages' boxes, each stage's
   newest card ({x, y, s, f, w}: its middle at rest, its height, its floor and its tile's width there) and the stages
   won, as any of them changes, and each
   glint (rivals-route-parkfx.js, THE SHOW LIGHTS, through Surface.showLights and Surface.showGlint); a board that
   never tells draws none, and today's canvases never draw them.
   Switches: the four constants; globalThis.__PARK_SHOW_BEAMS__, __PARK_SHOW_MOTES__, __PARK_SHOW_SHEEN__ and
   __PARK_SHOW_MOOD__ as a part b switch is read (switchOn: true asks for one anywhere, false takes a constant that is
   on away again on a loopback host only), for the lab, the suites and the preview. On since 14 Dec 2026 (the owner's
   card of 13:57 UTC, "Switch them on now", after the phones re-measured the cheaper lights; built off until then). */
const SHOW_BEAMS=true;
const SHOW_MOTES=true;
const SHOW_SHEEN=true;
const SHOW_MOOD=true;
/* the parts this page's boards draw, read once as a board's Surface is made; null where none */
function showFlags(local){
  try{
    const f={beams:switchOn(SHOW_BEAMS,globalThis.__PARK_SHOW_BEAMS__,local),motes:switchOn(SHOW_MOTES,globalThis.__PARK_SHOW_MOTES__,local),
      sheen:switchOn(SHOW_SHEEN,globalThis.__PARK_SHOW_SHEEN__,local),mood:switchOn(SHOW_MOOD,globalThis.__PARK_SHOW_MOOD__,local)};
    return f.beams||f.motes||f.sheen||f.mood?Object.freeze(f):null;
  }catch(_){return null;}
}
/* the lamps, left to right (the stages taken by their boxes' x): the lamp's x (a share of the width) and height above
   the frame (a share of the height), its breath about its card (rad) on its period (s) from its phase, its half spread
   with no card (rad), its colour and its strength (the screen blend's share at its core) */
const SHOW_BEAM_LIST=Object.freeze([
  Object.freeze({x:-0.06,up:0.2,sway:0.018,period:7,phase:0.4,spread:0.055,color:0xffe7bd,k:0.5}),
  Object.freeze({x:0.5,up:0.55,sway:0.012,period:9,phase:1.7,spread:0.04,color:0xfff3dc,k:0.46}),
  Object.freeze({x:1.06,up:0.2,sway:0.018,period:8,phase:3.6,spread:0.055,color:0xdfe8ff,k:0.5}),
]);
/* a beam on a card: its pool's radius (a share of the card's drawn height, no less than SHOW_POOL_MIN CSS px), its
   spread at the card no narrower or wider than these (tan), how long it takes to swing to a new card and to fade on a
   won stage (s, eased out, on the frame's clock: the same frames draw the same light, a lost context or not) */
const SHOW_POOL=0.9,SHOW_POOL_MIN=24,SHOW_TN_MIN=0.02,SHOW_TN_MAX=0.16,SHOW_SWING=0.4,SHOW_FADE=0.6;
/* THE LIGHT BEHIND THE PERFORMER (owner, 15 Dec 2026 13:23 UTC, of the beams on the GPU board: "The new spotlights that
   shine on the newest played card, should not shine on top of the performance (it's making it watered down / white
   colored), just behind it, on the highlight/podium under the performance"). The beams and the dust are drawn just
   before the figures' layer (pk-fig: the performers, their floor lights and podiums, the Crowd line and the score
   signs), so no performer and nothing over it is lit (Stage._drawScene, passBeams); each beam is aimed at its card's
   floor (its feet on its floor light or its podium, restOf's feet), as wide there as before at its middle, and ends
   there in a pool of light lying flat on the floor round the performer's floor light or podium: SHOW_FLOOR_POOL of
   its tile's width across (no narrower than SHOW_POOL_MIN CSS px), SHOW_POOL_FLAT as deep as it is wide; the beam's
   own fall past it SHOW_FALL_FLOOR of the pool's depth, so it stops on the floor (SHOW_FALL_NONE CSS px on a stage
   with no card, as it always did). */
const SHOW_FLOOR_POOL=0.62,SHOW_POOL_FLAT=0.3,SHOW_FALL_FLOOR=1.2,SHOW_FALL_NONE=33.6,SHOW_POOL_GAIN=0.8;
const SHOW_MOTE_COUNT=72,SHOW_MOTE_COLOR=0xfff0cf;
/* the glint: SHOW_SHEEN_LIFE s from the moment a stage's hype reaches 80% */
const SHOW_SHEEN_LIFE=1.25,SHOW_SHEEN_COLOR=0xeef4ff;
const SHOW_STAGES_MAX=3;
/* what a draw of the lights lays (ShowLights.draw): the beams and the dust (under the figures), the glint (the pass's end) */
const SHOW_UNDER=1,SHOW_OVER=2;
/* a park board's figures' layer (pk-fig: the performers, their floor lights and podiums), or the look layer of a
   reflection laid just before it (THE TRICK LOOKS): what lies on the floor is drawn before it (the looks' 'under',
   THE LIGHT BEHIND THE PERFORMER) */
function figuresLayer(l){return l.name==='pk-fig'||l.attrs.look==='reflect';}
/* the moods: how long, how fast in and out (s), the colour they warm to, how much brighter, how far the beams turn */
const SHOW_MOOD_WIN=Object.freeze({life:2.6,rise:0.35,fall:0.9,color:0xffc95e,gain:1.4,turn:0.8});
const SHOW_MOOD_KO=Object.freeze({life:0.55,rise:0.05,fall:0.5,color:0xffffff,gain:1.4,turn:0});
const SHOW_MATRIX=`uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
`;
/* each beam: uB its lamp (x, y) and way (a unit vector), uC its colour times its strength and the strength, uE how far
   its card's floor is along it, its pool's radius across (0: no card, no pool) and how far past it its fall ends; uS
   the three spreads (tan) and the clock (s) */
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
/* (what is straight in the pixel's place, how far along the beam and across it, the pool's offset, the fall's ramp and
   the slow haze's phase, is worked out at the quad's corners and laid across it by the rasteriser; each beam's own
   numbers are picked there too: the light at a pixel is the same sum, and its per-pixel work about half, as Mali
   phones draw it at their full density, A50 in Chrome 14 Dec 2026) */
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
/* a beam's light at the pixel: across its axis a soft bell that ends at its edge, along it a slow fall that ends a
   little past its card's floor, inside it a faint haze moving on the clock; and on its card's floor a soft pool lying
   flat (outside the bell nothing of it is worked out, as it adds nothing there; nor the pool where it adds under a
   thousandth of a level) */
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
/* a mote: rising on its own pace and drifting on its sway, its glitter the beams' light where it is (none: a faint
   twinkle), never smaller than about a device pixel */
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
/* the glint: a band tilted about 22 degrees, run from above the stage's box to below it, a soft glow with a thin bright
   line just behind it; masked by the box's rounded corners (its distance, anti-aliased over one device pixel) */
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
/* the lights' clock: the frame's time as the document's timeline gives it (an animation frame's own time, the one every
   page animation of the frame reads), else the stage's frame time ms */
function showNow(ms){
  try{const t=document.timeline?.currentTime;if(typeof t==='number'&&t>0)return t;}catch(_){}
  return ms;
}
function showRgb(hex,out,o,k){out[o]=((hex>>16)&255)/255*k;out[o+1]=((hex>>8)&255)/255*k;out[o+2]=(hex&255)/255*k;}
function showMix(a,b,m){
  const ch=s=>(c=>[(c>>16)&255,(c>>8)&255,c&255])(s);
  const x=ch(a),y=ch(b),r=i=>Math.round(x[i]+(y[i]-x[i])*m);
  return (r(0)<<16)|(r(1)<<8)|r(2);
}
/* The show lights of one page's stage: made the first time a board with any of them on tells them (Stage.showTell),
   kept for the page. */
class ShowLights{
  constructor(stage,wd){
    const P=stage.P;
    this.stage=stage;this.P=P;
    this.stats={tells:0,frames:0,draws:0,beams:0,motes:0,sheens:0,glints:0,swings:0,moods:0,moodAt:-1,warmed:0};
    /* (each program in its wording, EVERY PROGRAM SAID ANOTHER WAY: wd the stage's for them, Stage._showBuild) */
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
    /* the beams: eight corners each, (x, y, beam), written each frame: the bell down to its pool (0 to 3) and the
       pool's end (4 to 7), the two sharing the corners where they meet (2, 3), so no pixel on that line is drawn twice
       or left out (the end's near side is the line 4, 3, 2, 5) */
    const nb=SHOW_BEAM_LIST.length;
    this.beamData=new Float32Array(nb*8*3);
    this.beamBuf=new P.Buffer({data:this.beamData,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    {const idx=new Uint16Array(nb*18),T=[0,1,2,0,2,3,4,3,7,3,2,7,2,6,7,2,5,6];
      for(let j=0;j<nb;j++)for(let k=0;k<18;k++)idx[j*18+k]=j*8+T[k];
      this.beamIdx=new P.Buffer({data:idx,usage:P.BufferUsage.INDEX});}
    this.beamGeom=new P.Geometry({attributes:{aPos:{buffer:this.beamBuf,format:'float32x3'}},indexBuffer:this.beamIdx,topology:'triangle-list'});
    /* the motes: written once, from a seed (the same dust on every board) */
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
    /* the glints: one quad a stage glinting, written each frame one runs */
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
    /* this frame's parts (begin): which draw, the glints running; the board they are for and its clock's start; the
       mood playing; each beam where it points now (lamp left to right: its angle from straight down, how far its card
       is, its pool's radius, its spread, its strength's share, set: false until it first points); each stage's glint
       (its start, s on the clock; -1: none) */
    this.on={beams:false,motes:false,sheen:0};
    this.surface=null;this.epoch=-1;this.mood=null;this.asked=null;this.last=-1;
    this.aim=SHOW_BEAM_LIST.map(()=>({ang:0,len:0,pool:0,tn:0,fade:1,set:false,uid:'',ox:0,oy:0,from:new Float64Array(5),to:new Float64Array(5),t0:0,dur:0}));
    this.glintAt=[-1,-1,-1];this.glintAsk=[-1,-1,-1];this.fresh=false;
  }
  /* a moment of yours (Stage.showMoment): 'win' at your Ovation's crown point, 'ko' at your knockout, x, y in the
     stage's CSS px; it starts at the next drawing, on the frames' clock */
  moment(kind,x,y){this.asked={kind,x,y,at:showNow(performance.now())};this.stats.moods++;}
  /* stage i's hype has reached 80% (Stage.showGlint): its glint starts at the next drawing */
  glint(i){this.glintAsk[i]=showNow(performance.now());this.stats.glints++;}
  /* whether the scene must be drawn at ms: a mood or a glint asked or playing, or a beam on its way to a new card (the
     only frames these lights ask for) */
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
  /* This frame's lights for surface (its flags and what its board told), w by h the stage's CSS size: false where
     nothing draws. */
  begin(ms,surface,w,h){
    ms=showNow(ms);
    const on=surface.showOn,told=surface.showTold,O=this.on;
    O.beams=false;O.motes=false;O.sheen=0;
    if(!on||!told||!(w>0&&h>0))return false;
    this.fresh=false;
    if(surface!==this.surface){
      this.surface=surface;this.epoch=ms;this.mood=null;this.last=-1;this.glintAt.fill(-1);
      /* THE NEXT BOARD'S CLOCK (owner, 16 Dec 2026, a friendly Triple Draft: "The spotlights (on the last played card)
         is not working (stuck at the top of the stages for both players). It only starts working after one stage is
         won"): each beam's way starts again on this board's clock, its start (t0) and its length with it. A start kept
         from the board before, seconds into that board's clock, was later than any tell of this one until this clock
         reached it (a way starts no sooner than the last one did), so every beam of the next board stood on its stage's
         middle, with no pool, for as long as the board before had been up when its beam last swung (the owner's video:
         about 90 s, past the match's first stage won; a match, a card dialog's replay or any board before it on the
         page). A beam's first tell on a board stands where it is told at once, as it always did. */
      for(const a of this.aim){a.set=false;a.t0=0;a.dur=0;}
    }
    const rm=told.rm===true,t=this._sec(ms),U=this.u.uniforms,beams=SHOW_BEAM_LIST;
    /* (a change the board told starts at its tell's time on the frame's clock, not at the drawing that takes it: a run
       with a lost context, which draws nothing for a while, draws the same light after it as a run with none) */
    const toldAt=Number.isFinite(told.at)?Math.min(t,Math.max(0,(told.at-this.epoch)/1000)):t;
    /* the mood asked since the last drawing starts now; under Reduce Motion none */
    /* (each at the time it was asked on the frame's clock, never later than now: a moment asked while the context was
       lost plays on from where it would be) */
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
        /* where it is to point: the stage's newest card's floor (THE LIGHT BEHIND THE PERFORMER: where its feet stand,
           the host's place added by showTell), else the stage's middle with no pool (the box is the board's own: the
           host's place added here); its spread there as wide as it was at the card's middle (SHOW_POOL of its height),
           its pool on the floor; how strong: none on a won stage */
        const card=told.targets[i],tx=card?card.x:surface.hostX+box.x+box.w/2,ty=card?card.f:surface.hostY+box.y+box.h/2;
        const goAng=Math.atan2(tx-ox,ty-oy),goLen=Math.hypot(tx-ox,ty-oy),goPool=card?Math.max(SHOW_POOL_MIN,card.w*SHOW_FLOOR_POOL):0;
        const goTn=card?Math.min(SHOW_TN_MAX,Math.max(SHOW_TN_MIN,Math.max(SHOW_POOL_MIN,card.s*SHOW_POOL)/Math.max(1,goLen))):Math.tan(b.spread),goFade=told.closed[i]?0:1;
        const key=card?card.uid:'';
        /* (its way there: from where it was at the tell to the new place, eased out over SHOW_SWING s, or SHOW_FADE s for
           a fade; a new place before it got there starts from where it was then; at once under Reduce Motion or first) */
        const T=a.to,F0=a.from;
        if(a.set&&key!==a.uid){a.uid=key;if(key)this.stats.swings++;}
        if(!a.set||rm){T[0]=goAng;T[1]=goLen;T[2]=goPool;T[3]=goTn;T[4]=goFade;F0.set(T);a.dur=0;a.set=true;a.uid=key;}
        else if(Math.abs(goAng-T[0])*goLen>0.5||Math.abs(goLen-T[1])>0.5||Math.abs(goPool-T[2])>0.5||Math.abs(goFade-T[4])>0.01){
          const at=Math.max(toldAt,a.t0);
          this._aimAt(a,at);F0[0]=a.ang;F0[1]=a.len;F0[2]=a.pool;F0[3]=a.tn;F0[4]=a.fade;
          T[0]=goAng;T[1]=goLen;T[2]=goPool;T[3]=goTn;T[4]=goFade;
          a.t0=at;a.dur=Math.abs(goFade-F0[4])>0.01&&Math.abs(goAng-F0[0])*goLen<=0.5?SHOW_FADE:SHOW_SWING;
        }
        this._aimAt(a,t);
        /* (it asks for frames while the rest of its way is more than a tenth of a CSS px at its card or a tenth of a
           level of its light: an eased-out swing's last stretch, or a card's growing in, moves it less than that,
           and the next frame the board draws for anything else takes it the rest of the way) */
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
        /* (its fall past the floor: the pool's depth's share, SHOW_FALL_NONE with no pool, blended as a pool grows in) */
        const sn=Math.abs(dx),fall=SHOW_FALL_NONE+(Math.max(SHOW_POOL_MIN*SHOW_POOL_FLAT,pool*SHOW_POOL_FLAT)*SHOW_FALL_FLOOR-SHOW_FALL_NONE)*Math.min(1,pool/SHOW_POOL_MIN);
        B[j][0]=ox;B[j][1]=oy;B[j][2]=dx;B[j][3]=dy;
        showRgb(col,C[j],0,k);C[j][3]=k;
        E[j][0]=len;E[j][1]=pool;E[j][2]=fall;S[j]=tn;
        /* its area: from the lamp to a little past its card's floor (its fall's end, the pool's edge), as wide as its
           spread there and as its pool, and a little wider (wide: the half width at far); in two parts, so the long
           way down to the pool is only as wide as the bell (its spread and a little more) and only the pool's end as
           wide as the pool: the pixels left out have nothing of the bell and under half a level of the pool (more than
           2.15 pools from its middle, the pool at its brightest, a mood's; the pool lies flat, so along the beam it
           reaches 2.15 of its depth and of its width's share the beam's slant takes, across it 2.15 of its width and
           of its depth's share) */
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
    /* the glints asked since the last drawing start now, and those running, each on its stage's box; under Reduce
       Motion none */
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
  /* a stage box's quad, n-th in V: its corners, the box and its radius, and the glint's progress */
  _quad(V,n,s,surface,pr){
    const x=s.x+surface.hostX,y=s.y+surface.hostY,X=[x,x+s.w,x+s.w,x],Y=[y,y,y+s.h,y+s.h];
    for(let k=0;k<4;k++){
      const o=(n*4+k)*SHOW_SHEEN_FLOATS;
      V[o]=X[k];V[o+1]=Y[k];V[o+2]=x;V[o+3]=y;V[o+4]=s.w;V[o+5]=s.h;V[o+6]=s.r;V[o+7]=pr;
    }
  }
  /* whether this frame has beams or dust to draw under the figures (THE LIGHT BEHIND THE PERFORMER) */
  under(){return this.on.beams||this.on.motes;}
  /* The lower pass's draws (Stage._drawScene): what, SHOW_UNDER (the beams and the dust, just before the figures'
     layer: THE LIGHT BEHIND THE PERFORMER) and SHOW_OVER (the glint, before THE CELEBRATIONS; the frame counted
     there), or both at the pass's end where the pass has no figures' layer; res, device px per CSS px; fx, fy, the
     pass's scale (a knockout's target, or D17's smaller one, is drawn in its own whole pixels) */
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
  /* Every program compiled and drawn once, into a 4 x 4 target of its own (rivals-shader-warm-off-screen): the beams'
     and the glints' quads empty, the motes off the target */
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
  /* a lost context: nothing is let go (the mood, the glints and the beams' ways are on the frame's clock, so they play
     on from where the clock is when the context comes back, as a run with no loss draws them) */
  lost(){}
  /* aim a where its way puts it at t s (eased out; there once its time is up) */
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

/* ---- THE OVATION STORM ----
   (owner, 15 Dec 2026 14:45 UTC: "why not support WebGPU now that we have the new rendering engine? On compatible
   devices of course"; 14:47 UTC: "We want never-seen-before effects on strong phones"; the graphics tiers of 13:49 to
   14:20 UTC: strong phones get effects out of this world, weak phones the same effect simpler, never another one, the
   line is 30 frames a second, and one adaptive system steps every look down and up again.) The board stays on WebGL
   (this file's Painter: a WebGPU board would be weeks for no frame a second on a 2D scene); WebGPU is THE EFFECTS LAYER
   OF STRONG PHONES, a device and a canvas of the stage's own beside the board's, and its first effect is the storm at
   your Ovation: a column of light rising out of the won stage's floor, turning about the stage's middle, wider as it
   rises and spilling at the top; drawn in, a spiral, onto a ring about the crown's point; thrown out DOWN at the
   curtain's slam, toward your side of the board; falling as glitter (rivals-route-parkfx.js, THE OVATION STORM, asks
   for it at the flare, 0.45 s into your Ovation; its clock, STORM_TIMES, puts the burst on the slam at 2.7 s). Nothing
   thrown rises: the top of the page is the rival's (owner, 15 Dec 2026, on the Z70 Ultra's storm, 16:58 UTC: "Top of
   the page is rival. Should go down instead"; 17:03 UTC: "The dust going up, then going to the seal is going.
   Afterwards something comes out of the seal and goes up. That one should go down"; the throw had sent most of its
   light up). Never on a performer: its light is kept off each performer's box (the boxes the effects module hands it,
   the nearest STORM_KEEP_MAX), so the storm passes behind them, as the spotlights do (14 Dec 2026, PR 856); no crown or
   seal is drawn (PR 644): the ring is light alone.
   Both forms are laid over everything the stage draws, the air among it (the deck: the curtain closing over the won stage
   and the won stage itself, from 1.6 s), so the draw-in and the burst show over the closed curtain; under the page's
   own words and marks over the deck.
   Two forms of the same storm, the same clock, shape and colours:
   - THE WEBGPU FORM (StormGpu): STORM_N particles (131,072) moved each frame by a compute pass on the graphics chip
     (curl noise: a flow with no sources, so they swirl and never bunch), drawn as streaks along their velocity into a
     half-float target (a crowd of them adds up past white), a glow a quarter of the size blurred twice, and the two
     toned onto the storm's canvas (1 - e^-light, the colour kept, white hot only where the light crowds). Its device
     starts once a page, in an idle moment after the stage is up (STORM_START_AFTER_MS: never inside the stage's start or
     a match's opening), its programs compiled and run once off screen. The page writes 400 bytes a frame.
   - THE WEBGL FORM (StormGl): STORM_GL_N particles (3,072) drawn by the board's own context as the last draw of the
     pass that holds the air (the deck's, else the lower pass, after THE CELEBRATIONS), each one's place worked out in its vertex shader from the storm's clock alone (no
     buffer moves: the column, the spiral and the throw are formulas), soft round streaks with their own halo on the
     screen blend. It plays where WebGPU is not (no navigator.gpu, a software adapter, a device refused, Apple's WebKit:
     stormWebKit), under the adaptive steps, and from the frame a device is lost (a storm on the chip goes on in it at
     the same clock). Where the board has room (THE ROOM) it is THE RICH WEBGL FORM, STORM_GL_RICH_N (12,288) particles.
   THE TOP STEP OF THE ADAPTIVE STEPS (rivals-route-park.js): a storm plays on WebGPU only on a board drawn at its whole
   look (every step off: the park view says so, GpuSurface.stormStep), only where the board has room for it (THE ROOM,
   STORM_ROOM: its last two seconds drawn near its pace) and only while no storm of this page's on the chip has missed
   the floor: each storm reads its own frames (the stage's frames over its window, its mean and its slowest
   whole second), and one on the chip that drew under STORM_FLOOR of the board's pace takes the WebGL form for the
   page's next storms for STORM_BACK_MS, twice that each time it misses again (to STORM_BACK_MAX_MS); one that holds puts
   it back. Under Reduce Motion no storm plays (decoration, D-162); the rival's Ovation has none (D-204).
   THE STORM'S OWN GUARDS (the owner's colleague's review, 15 Dec 2026: WebGPU for flagship phones "with independent
   performance safeguards"), apart from the board's ladder and whatever it does: THE WATCH (a storm whose last
   STORM_WATCH_MS drew under STORM_CUT of the floor steps down at once, mid-play, one form at a time: _stormCut), THE
   STORM'S MEMORY (a form that missed, was cut or whose device failed is held off on the device across its pages for a
   while: STORM_KEPT_KEY) and the server's switch by GPU family (match_renderer.storm: stormFor). The device's start
   waits STORM_START_MS at most for each of its steps, and a device lost or failing hands a storm playing to the WebGL
   form at its clock.
   Switch: STORM (true since the owner's card, 15 Dec 2026, after the phone rounds storm/ to storm3/; false: no storm, no
   device, no program); the lab's and the suites' global __PARK_STORM__ (true anywhere, false on a loopback host) wins.
   __PARK_STORM_FORM__ ('webgpu', 'webgl' or 'rich') holds every
   storm in one form for the lab's A/B; __PARK_STORM_N__ the WebGPU form's particles, __PARK_STORM_DPR__ its canvas's
   largest density (1 to STORM_DPR_MAX; the phone round storm2/ asks both of an iPhone whose storm on the chip drew at
   half its board's pace: the particles' cost, or the second canvas's own). A software adapter (the cloud
   lab's SwiftShader) is taken on a loopback host only. Each match's frame report: fx, the page's effects layer
   ('webgpu' or 'webgl', with fxWhy where WebGPU is not up), and its storms on each (stGpu, stGl), those whose window
   missed the floor (stMiss), those THE WATCH stepped down (stCut) and the slowest storm second (stLow). */
const STORM=true;
function stormOn(local){try{return switchOn(STORM,globalThis.__PARK_STORM__,local);}catch(_){return false;}}
function stormForced(){try{const f=globalThis.__PARK_STORM_FORM__;return f==='webgpu'||f==='webgl'||f==='rich'?f:'';}catch(_){return '';}}
/* the storm's clock (s from its start): the particles born over its first `born`, drawn in from `drawIn`, thrown out at
   `burst` (the curtain's slam, 2.7 s into your Ovation, the storm asked at 0.45 s), gone by `end` */
const STORM_TIMES=Object.freeze({born:0.5,drawIn:1.75,burst:2.25,end:3.75});
/* the column's radius at the floor and its growth to the top (shares of the stage's width), the flow's scale (CSS px)
   and its stir (CSS px a second) */
const STORM_SHAPE=Object.freeze({r0:0.12,r1:0.24,noise:46,turb:40});
/* shares of blue and of white light among the gold, and a streak's length a CSS px a second of speed */
const STORM_TONE=Object.freeze({blue:0.12,white:0.18,streak:0.014});
/* the light's tone on the chip: exposure (1 - e^(-light x it)), the glow's share, how far inside a performer's box the
   storm fades out (CSS px) */
const STORM_POST=Object.freeze({exposure:1.0,glow:1.4,keepSoft:6});
/* the light of one particle on the chip: the dust's (for 16,384 of them; its share falls as they grow, so the column's
   light stays the same), the sparks' (each its own), and how many sparks (about 2,048 whatever the count) */
const STORM_LIGHT=Object.freeze({dust:0.22,spark:0.9,sparks:2048});
/* the performers' boxes the storm is kept off, the nearest to the crown first */
const STORM_KEEP_MAX=16,STORM_GL_KEEP=8;
/* the WebGPU form's particles (the lab: __PARK_STORM_N__), the largest backing store density its canvas takes; the WebGL
   form's particles (half of them under THE BASE LOOK), its size (CSS px) and its gain */
const STORM_N=131072,STORM_N_MIN=1024,STORM_DPR_MAX=2,STORM_GL_N=3072,STORM_GL_SIZE=1.15,STORM_GL_GAIN=0.42;
/* THE RICH WEBGL FORM: where the chip's form is not up (no WebGPU, or Apple's WebKit) and the board has room for it
   (THE ROOM), the WebGL form draws STORM_GL_RICH_N particles, each STORM_GL_RICH_SIZE the size and STORM_GL_RICH_GAIN the
   light of the simpler form's: the same storm, denser (storm2/, iPhone 16 Pro Max: the simpler form drew 55 a second
   against 57 without it). One that misses the floor holds the page's next WebGL storms simpler for STORM_BACK_MS,
   doubling; the base look keeps the simpler form's half. Its particles are the buffer the simpler form draws the first
   STORM_GL_N of (16-bit indices: at most 16,383). Finer sparks since storm3/ (the iPhone 13 held to the rich form at
   0.9 the size drew 29 a second over its Ovation, its board 59 before it): 0.6 the size about halves each spark's
   pixels, the streak's length kept */
const STORM_GL_RICH_N=12288,STORM_GL_RICH_SIZE=0.6,STORM_GL_RICH_GAIN=0.8;
/* Apple's WebKit (every browser on an iPhone or an iPad, Safari on a Mac): a WebGPU canvas laid over the board's WebGL
   canvas halved the page's frame rate whatever it drew (storm2/, iPhone 16 Pro Max, iOS 27.2, 15 Dec 2026: 131,072
   particles 28 to 31 a second, 32,768 at 31, 4,096 at 1x 30.5; the WebGL form 55, none 57: not the particles' cost but
   the two layers'), so the chip's form is not started there (fxWhy 'webkit'); the lab word __PARK_STORM_WEBKIT__ true
   starts it anyway, to try a later WebKit again */
function stormWebKitUa(ua){
  const s=String(ua||'');
  if(/\biP(?:hone|ad|od)\b/.test(s))return true;
  return /\bMacintosh\b/.test(s)&&/\bAppleWebKit\//.test(s)&&/\bVersion\/\d+/.test(s)&&!/\b(?:Chrome|Chromium|CriOS|Edg|EdgiOS|Firefox|FxiOS|OPR)\//.test(s);
}
function stormWebKit(){
  try{if(globalThis.__PARK_STORM_WEBKIT__===true)return false;return APPLE_WEBKIT||stormWebKitUa(globalThis.navigator?.userAgent);}catch(_){return false;}
}
const STORM_HDR='rgba16float',STORM_WG=64,STORM_UNIFORM_BYTES=400,STORM_PART_BYTES=32,STORM_GL_FLOATS=14;
/* the device's start: how long after the stage is up, the longest any of its steps may take, how many times a page
   starts one again after a loss and how long after it */
const STORM_START_AFTER_MS=2500,STORM_START_MS=8000,STORM_RESTARTS=1,STORM_RESTART_AFTER_MS=5000;
/* (A DEVICE ASKED AGAIN, StormGpu.start: a fresh adapter after a refused device, this many times) */
const STORM_DEVICE_AGAIN=1;
/* a storm on the chip held the board where its mean and its slowest whole second drew STORM_FLOOR of 30 a second (of the
   board's own pace where that is slower: a screen held at 30) or more; else the WebGL form for the next STORM_BACK_MS,
   doubling to STORM_BACK_MAX_MS */
const STORM_FLOOR=0.92,STORM_BACK_MS=30000,STORM_BACK_MAX_MS=300000;
/* THE ROOM it starts in: a storm goes on the chip only where the board drew STORM_ROOM of its pace (60 a second at
   most) or more over about the last STORM_ROOM_MS of its working frames, a time-weighted mean (Stage.stRoomMs); else
   it plays in the WebGL form. (Phone round storm/, 15 Dec 2026: the S21 FE's board drew 40 to 48 a second and its
   storms on the chip 27 to 38, the slowest second 22, before the miss sent the next ones to WebGL; its WebGL storms
   held 44 to 46. A stage with no working frames to read has room.) */
const STORM_ROOM=0.85,STORM_ROOM_MS=2000;
/* the renders at one frame time after which a storm whose clock stands still ends (_stormFrame) */
const STORM_STUCK_RENDERS=120;
/* why a page's storms are not on the chip (its report's fxWhy; kept: THE STORM'S MEMORY holds it, switch: the server's) */
const STORM_WHY=Object.freeze(['','off','webgl','nogpu','adapter','fallback','limits','device','shader','pipeline','timeout','lost','error','context','webkit','kept','switch']);
/* THE WATCH (the storm's own, 15 Dec 2026): from STORM_WATCH_MS after its first frame (and after a gap of a second or
   more, the page hidden), a storm whose last STORM_WATCH_MS held fewer frames than STORM_CUT of the floor's (about 22 a
   second where the floor is 30's) steps down at once, at its own clock (Stage._stormCut). A storm in the form the lab
   holds is not stepped. A storm that drew between that and the floor plays on: its reading at its end holds its form
   for the next storms (STORM_FLOOR). Off on a loopback host (the suites' own frames are not a phone's) unless the lab's
   __PARK_STORM_WATCH__ is true; false turns it off anywhere. */
const STORM_WATCH_MS=500,STORM_CUT=0.8;
function stormWatchOn(){
  try{const v=globalThis.__PARK_STORM_WATCH__;if(v===true||v===false)return v;return !loopbackHost();}catch(_){return false;}
}
/* THE STORM'S MEMORY ON THE DEVICE: a storm on the chip or in the rich WebGL form that missed the floor or was cut, and a
   WebGPU device that failed (its start refused or timed out, lost, an error it did not catch), hold that form off on
   this device, across its pages, for STORM_KEPT_MS, twice that for each one more in a row, to STORM_KEPT_MAX_MS; one
   that holds the floor clears it. Kept in localStorage (STORM_KEPT_KEY: for 'gpu' and 'rich', how many in a row and
   until when; nothing of the player, never sent). A page whose chip is held starts no device (fxWhy 'kept') until the
   hold is over. Off on a loopback host (the suites, the lab) unless the lab's __PARK_STORM_KEEP__ is true; false turns
   it off anywhere (a phone round's steps, which must not hold each other's forms). */
const STORM_KEPT_KEY='hr_storm_kept',STORM_KEPT_MS=600000,STORM_KEPT_MAX_MS=86400000,STORM_KEPT_FORMS=Object.freeze(['gpu','rich']);
function stormKeepOn(){
  try{const v=globalThis.__PARK_STORM_KEEP__;if(v===true||v===false)return v;return !loopbackHost();}catch(_){return false;}
}
/* the memory as kept: {gpu: {n, until}, rich: {n, until}}, until in the device's clock (ms), 0 where none; never longer
   than STORM_KEPT_MAX_MS from now, whatever was written (a clock set back) */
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
/* form 'gpu' or 'rich' failed (bad) or held: one more in a row and held for longer, or cleared; when it is held to
   (the device's clock, ms), 0 where it is not */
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
/* THE SERVER'S STORM SWITCH (match_renderer.storm, RivalsMatchRenderer StormFamilies, ships empty): '<family>=<word>,...',
   all for every family, a family's own entry before all; the word: off (no storm on its boards: no device, no program),
   webgl (never on the chip: the WebGL forms, rich where the board has room) or simple (the simpler WebGL form only).
   '' where none names the family; an entry that is not a name and one of the words is ignored. */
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
/* (A DEVICE ASKED AGAIN, StormGpu.start: a suite on a loopback host may have the page's first n device requests
   refused as the field's were, __PARK_STORM_DEVICE_REFUSED__ n; a device that comes meanwhile is let go) */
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
/* THE WEBGPU FORM's programs (WGSL). One particle is 32 bytes: its place (x, y in CSS px of the board, z its depth
   about the column's axis), its age (s, under 0 before it is born), its velocity (CSS px a second) and its life (s). */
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
/* the light's own passes: a glow a quarter of the size, blurred twice, and the picture made for the screen (the
   particles' light and its glow, toned so a crowd of them turns white hot and never clips, and kept off every
   performer's box) */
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
/* THE WEBGPU FORM: a device of its own, a canvas of its own laid just over the deck's (at the deck's level, under the
   page's elements over it), a compute pass that moves every particle each frame and the passes
   that draw them, all on the graphics chip. Nothing is drawn or kept on screen outside a storm: the canvas is 1 x 1 and
   hidden between them, and its targets are made at a storm's start and let go at its end. */
class StormGpu{
  constructor(stage){
    this.stage=stage;this.why='';this.detail='';this.ready=false;this.dead=false;this.starting=false;this.restarts=0;
    this.device=null;this.canvas=null;this.ctx=null;this.tg=null;this.pipes=null;this.format='';
    this.n=stormCount();this.fallback=false;this.info='';
    this.u=new Float32Array(STORM_UNIFORM_BYTES/4);
    this.play=null;
    this.stats={started:0,startMs:0,again:0,plays:0,frames:0,lost:0,errors:0,ended:0,submitMs:0,worstSubmitMs:0,targetMb:0};
  }
  /* the device and its programs, compiled and run once off screen; true where the storm can play on it (fallback: a
     software adapter is taken, the cloud lab's) */
  async start(fallback){
    if(this.ready||this.dead)return this.ready;
    const t0=performance.now();
    try{
      const gpu=globalThis.navigator?.gpu;
      if(!gpu||typeof gpu.requestAdapter!=='function')return this._no('nogpu');
      if(stormWebKit())return this._no('webkit');
      /* A DEVICE ASKED AGAIN (16 Dec 2026, batch 1106's first hours: an Itel A675L and a Realme RMX5566, Telegram's
         WebView on Chrome 137 and 138, answered the device's request "A valid external Instance reference no longer
         exists" at the page's start): an adapter whose device was refused (not one that timed out) is let go and a
         fresh one asked for, once */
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
      /* every pipeline run once off screen, into an 8 x 8 texture of the canvas's format, so no first use waits on the
         driver inside a storm */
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
  /* (a device this page cannot have: none for a phone without WebGPU, without a hardware adapter or too small for it;
     where the phone said it could and then did not, THE STORM'S MEMORY keeps the chip off its next pages, and the frame
     report says why (fxWhy: device, timeout, context). A fault only where the device refused the storm's own programs
     (shader, pipeline: its WGSL, ours to mend), as a refused WebGL program is one: a browser that does not give the
     page a device it said it had, or not in time, is no fault of the game's, and the storm plays in its WebGL form
     (16 Dec 2026, batch 1106's first hours: such faults from five phones, every one in the frame report too)) */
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
  /* a device lost: the storm playing goes on in the WebGL form at its clock (Stage._stormFrame); a loss that was not
     the page's own lets the page start one again, once, a while later */
  _lost(device,info){
    if(device!==this.device)return;
    this.stats.lost++;this.ready=false;this.why='lost';
    const destroyed=info?.reason==='destroyed';
    /* (a device the browser took away: counted (stats.lost, fxWhy lost), no fault, as a lost WebGL context is none) */
    if(!destroyed)stormKeep('gpu',true);
    this._drop();
    if(!destroyed&&this.restarts<STORM_RESTARTS&&!this.dead){this.restarts++;this.stage?._stormRestart?.();}
  }
  /* an error the device did not catch ends this device for the page: the WebGL form plays from then; a fault where it
     says the storm asked the device for something wrong (a validation error, ours to mend), not where the device ran
     short of memory or failed inside (counted: stats.errors, fxWhy error) */
  _error(device,e){
    if(device!==this.device)return;
    this.stats.errors++;
    const ours=typeof GPUValidationError==='function'&&e instanceof GPUValidationError;
    if(ours)this.stage?._fault?.(Object.assign(new Error('storm_error: '+String(e?.message||'').slice(0,160)),{code:'storm_error'}));
    stormKeep('gpu',true);
    this.why='error';this.dead=true;this.ready=false;this._drop();
  }
  /* where the storm is laid (Stage._stormPlace): in the board's root at the deck's level z, just after the deck's canvas
     (after), or last in the root where the page shows no deck: over the closing curtain and the won stage, which are
     the air's, on the deck (none: off the page) */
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
  /* the light's own targets at the canvas's size: the particles' light (half floats, so a crowd adds up past white)
     and its glow at a quarter of the size, twice */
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
  /* a storm from its next frame: o = {x, y: the crown's point; box: the stage; keep: the performers' boxes; seed}, in
     the stage's CSS px; W, H the stage canvas's CSS size, dpr its density. False where it cannot play. */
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
  /* one frame of the storm, tau s into it at the frame's time ms: false where it cannot draw (its device gone) */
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
  /* the storm over: hidden, its backing store and targets given back */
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
/* THE WEBGL FORM's programs: a particle's place at the storm's clock (uS0: its time, the births' window, the draw-in's
   and the burst's), from its own numbers (aA: its birth, rise, turn and radius; aB: its start's angle, its ring, its
   life, its throw's angle; aC: its throw's speed and fall, its colour and size): the column (each particle on its own
   orbit, its radius drawn to the funnel's, rising and easing to the top), the spiral (drawn to its ring, turning faster
   the nearer it is) and the throw (its place at the burst and the turn it had, out and down against a drag, falling;
   none of it rising); its streak along the way it moved in the last 16 ms. uS1: the crown's point and the column's floor and top; uS2: the stage's
   box; uS3: size, gain, turn (1 or -1), the start's angle; uS4: the funnel (r0, r1), the blue and white shares; uK0-7
   the performers' boxes (x0, y0, x1, y1; none: zero), each fading the light inside it. */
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
/* ITS PROGRAM SAID ANOTHER WAY (16 Dec 2026, batch 1106's first hours): two Tecno BC2s and an Infinix X657 (PowerVR,
   Android 10, Telegram's WebView, Chrome 140 and 142) refused the storm's program as first written at a first launch's
   board start ("program_refused: hr-storm"), and the Trick looks' programs, written as GLSL ES 3.00, linked there. The
   program carries no #version line, so PixiJS 8.23.0 hands it over as GLSL ES 1.00 behind its own defines, as the
   painter's (A PROGRAM THE DEVICE REFUSED, SAID ANOTHER WAY). So a device that refuses it is asked in each other wording
   before the page's storms go without their WebGL form, the first that links kept (Stage._stormGlBuild): 1 the same
   text as GLSL ES 3.00 (WebGL 2 alone), 2 the text as first written compiled afresh (a driver short of something for a
   moment). The same arithmetic in the same order: the foundation suite draws one storm at one clock in each wording and
   compares every byte. Only where every wording is refused does the page go without, and that fault carries the
   driver's own words for the first (Stage._said). Its wordings are every family's since (GL_WAYS, glWorded: EVERY
   PROGRAM SAID ANOTHER WAY, 16 Dec 2026). */
const STORM_GL_WAYS=GL_WAYS;
/* THE WEBGL FORM: one program, one buffer written once a page (every particle's own numbers, from a seed: the same
   storm on every board but for its turn and its start's angle), one draw a frame while it plays. Kept off the
   performers in its vertex shader: a particle's quad never reaches past the nearest keep box's edge (its light cut
   there, a streak shortened) and it fades out within 4 px of it, so no streak crosses a figure (lab, 15 Dec 2026: cut
   at the particle's middle alone, the spill's long streaks crossed the won stage's figures). way: its wording
   (STORM_GL_WAYS). */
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
    const n=STORM_GL_RICH_N,F=STORM_GL_FLOATS,d=new Float32Array(n*4*F),R=celRng(0x5707a);
    for(let i=0;i<n;i++){
      const v=[R(),R(),R(),R(),R(),R(),R(),R(),R(),R(),R(),R()];
      for(let k=0;k<4;k++){
        const o=(i*4+k)*F;
        d[o]=k===0||k===3?-1:1;d[o+1]=k<2?-1:1;
        for(let j=0;j<12;j++)d[o+2+j]=v[j];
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
  /* this frame's storm (Stage._render, the pass that holds the air): play = the stage's storm, tau s into it; half its particles
     under THE BASE LOOK. False where nothing draws. */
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
  /* the pass's last draw (Stage._drawScene, after THE CELEBRATIONS and the deck's layers): fx, fy the pass's scale */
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
  /* the program compiled and drawn once, into a 4 x 4 target of its own (rivals-shader-warm-off-screen), its particles
     off the target */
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

/* ---- THE TRICK LOOKS ----
   (owner, 14 Dec 2026 07:55 UTC, thread "Redesign trick effects for the park": "Our tricks' visual cues and effects were
   designed when we had the old theme (card board instead of park theme and using canvas rendering engine). Let's
   rethink them all now that we have the park theme and the new rendering engine ... Our graphics should be exceptional
   and eye catching. Something that players are not used to seeing in games and captivates them ...")
   Each Trick's park look is drawn by the stage itself, as the celebrations are: what the effects module asks for this
   frame (GpuSurface.trickLooks: a list in the board's CSS px), drawn in the lower pass in three places:
   - 'under': just before the figures' layer (pk-fig): what lies on a stage's floor (puddles, frost, light on the floor);
   - the LOOK LAYERS: canvases of the effects module's own (pfx-l-<look>, laid just over pk-fig), on which it draws a
     performer again (the park view's drawFigure) where a Trick acts on it; the stage draws such a layer's pictures
     through a program of the look's (ice over its body, water running down it, gold light on it), so the look follows
     the performer's own outline and pose, never a card's box. A draw's globalAlpha is the look's amount there;
   - 'over': after every layer of the lower pass (over the figures, under the marks, the air and the effects canvas):
     what flies, glows and fills a stage.
   Every shape is a formula at the pixel it lands on (no picture, no texture, no target): one program of fields (light,
   rings, fog, frost, water, beams, arcs, floors ...) and one of particles, each particle written once at its moment
   into a buffer the GPU moves (as the celebrations' are), so the frames between ask nothing of the script.
   Switch: TRICK_LOOKS (true: every phone on the new board plays them; false was the build of batches 1103 to 1105, every
   Trick on today's engine); the lab's and the suites' global __PARK_TRICK_LOOKS__ (true, or false on a loopback host)
   wins. Off, the stage makes no program and no buffer for them. Reduce Motion never asks (the effects module plays
   today's still pictures there, D-162); a lost context drops what plays (nothing resumes). The owner, 14 Dec 2026 18:23
   UTC: every device on the same day, once Android's phone round shows no loss; 15 Dec 2026 14:20 UTC: one adaptive
   system for every visual (a phone under 30 steps them down to simpler forms of the same looks, tk1 and tk2 on the
   park's ladder, and back up when it has room); 15 Dec 2026 17:15 UTC, the owner's card "Switch on the new Trick looks
   for every phone?": "Turn on in the next batch" (the A50 and the Redmi held every Trick over 30 with the full looks,
   the A50 at 40+ on the ladder as it ships). */
const TRICK_LOOKS=true;
function trickLooksOn(local){try{return switchOn(TRICK_LOOKS,globalThis.__PARK_TRICK_LOOKS__,local);}catch(_){return false;}}
/* the fields' formulas (TL_FIELD_FRAGMENT), by number */
const TL_MODE=Object.freeze({glow:1,ring:2,fog:3,frostglass:4,water:5,caustic:6,beam:7,arc:8,tiles:9,streak:10,frostfloor:11,
  neon:12,dim:13,puddle:14,speed:15,star:16,fieldlines:17,drips:18,shock:19,bars:20,wash:21,haze:22});
/* the particles' shapes (TL_PART_FRAGMENT) */
const TL_SHAPE=Object.freeze({sparkle:1,confetti:2,coin:3,streak:4,ring:5,drop:6,flake:7,petal:8,kernel:9,puff:10,shard:11,
  bubble:12,fly:13,note:14,chunk:15});
const TL_FIELD_MAX=512,TL_FV=24;
/* A field's shape (TrickLooks._field): where its formula can light anything, the GPU shades that part of its box alone.
   The pixels left out are those the formula gives nothing, or under half a step of an 8-bit colour, so the picture is
   the same and the phone shades fewer (14 Dec 2026 phone round: Startle Horn's three shockwaves shaded more than a
   screen a frame, each in a box round the whole ring). Rings and discs are drawn as polygons of N corners at angles
   (2k+1)pi/N, N a multiple of 4, so that the outer one (its corners at 1/cos(pi/N)) reaches exactly 1 along each axis
   and stays inside the box; neighbouring parts share their corners exactly (no seam drawn twice or missed). A field
   smaller than TL_SHAPE_MIN device px (its half sizes' product) keeps its box: its corners would cost more than they
   save. */
const TL_SHAPE_MIN=1024;
const TL_BOX=Object.freeze([-1,-1,1,-1,1,1,-1,1]),TL_Z4=Object.freeze([0,0,0,0]);
/* (a frame's sides: 2 and 3 stand for its hole's half width and height, signed) */
const TL_FRAME=Object.freeze([[-1,-1,1,-1,2,-3,-2,-3],[1,-1,1,1,2,3,2,-3],[1,1,-1,1,-2,3,2,3],[-1,1,-1,-1,-2,-3,-2,3]]);
const TL_POLY=(()=>{const o={};for(const N of [8,16]){const C=new Float64Array(2*N);
  for(let k=0;k<N;k++){const a=(2*k+1)*Math.PI/N;C[2*k]=Math.cos(a);C[2*k+1]=Math.sin(a);}o[N]={N,C,ro:1/Math.cos(Math.PI/N)};}
  return Object.freeze(o);})();
const TL_PART_FLOATS=21,TL_PART_BYTES=TL_PART_FLOATS*4;
/* the particles' presets: half sizes and speeds in CSS px, as the celebrations' (CEL_PRESETS) */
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
/* The fields: a quad each, every vertex its place (the stage's CSS px), its own corner (-1..1), the formula and its age,
   seed and the stage's density, the quad's half size, two sets of four numbers and a colour. All but the corner are one
   field's own, so they pass flat (no interpolation: a value summed from three corners' weights is a hair off, and the
   formulas' hashes, fract(sin(n) * 43758.5), turn a hair into another line or speck, in blocks where the GPU's
   weights round alike; and the GPU interpolates only the corner). flat is GLSL ES 3.00's: the two programs say
   #version 300 es, so the engine compiles them as written (without it, as GLSL ES 1.00 behind its own defines) */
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
/* vn, value noise: its lattice's values read from a table (TrickLooks.noise, TL_NOISE_N square, repeating) through the
   GPU's own bilinear filter, the smoothstep's weights given as the place in the texel, one read where four hashes were
   (the same noise, its lattice's values drawn once from a seed: a phone's GPU paid 4 sines a value, 14 values a fog's
   pixel, in the 14 Dec 2026 phone round). The table repeats, so the lattice wraps in the sampler, not in the program
   (a mod there cost a Mali-G72 a fifth of the fog's arithmetic, Arm's Mali Offline Compiler: 19.6 -> 15.8 cycles) */
const TL_NOISE_N=256;
const TL_VN_TABLE=`uniform highp sampler2D uNoise;
float vn(vec2 p){vec2 i=floor(p),f=p-i;vec2 u=f*f*(3.0-2.0*f);
  return texture(uNoise,(i+u)*(1.0/${TL_NOISE_N}.0)+(0.5/${TL_NOISE_N}.0)).r;}
`;
/* Which noise: TL_NOISE_TABLE false, the hashes worked out at each pixel as first built, the grain the owner approved
   (no table made or bound); true, the table (the same noise's kind, its clouds and frost in other places: an
   indistinguishable change, D17, the owner's to approve). The lab's and a phone round's global __PARK_TL_HASH__ wins
   either way (true the hashes, false the table), so one build weighs the two. */
const TL_NOISE_TABLE=false;
const TL_VN_HASH=`float vn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(h2(i),h2(i+vec2(1.0,0.0)),u.x),mix(h2(i+vec2(0.0,1.0)),h2(i+vec2(1.0,1.0)),u.x),u.y);}
`;
function tlHashNoise(){try{const v=globalThis.__PARK_TL_HASH__;if(v===true||v===false)return v;}catch(_){}return !TL_NOISE_TABLE;}
/* (the lab's check of the shapes, __PARK_TL_PLAIN__ true: every field its whole box through the whole program, as first
   built, so one frame drawn both ways can be compared to the bit) */
function tlPlain(){try{return globalThis.__PARK_TL_PLAIN__===true;}catch(_){return false;}}
/* THE BOARD KEPT UNDER THE LOOKS (14 Dec 2026, thread "Stop the full-board redraw under Trick looks"). A look playing
   asks for the lower pass every frame (Stage._render: trick.wants), where the board alone asks for it only when one of
   its layers changed: the sky and front bands' life on the scenery's ticks (every second frame), the figures. Phone
   round looks/ (14 Dec): Android lost 13 to 19% of its frame rate in the Tricks' windows, the iPhone XR nothing; the
   looks' own drawing came to 1-2 ms a frame on the A50 (Arm's Mali model), the rest was the whole board under them
   drawn again every frame (lower passes over Blizzard's take: 231 today, 372 with its look). So while a look plays,
   the layers under the looks' 'under' place (the ground, the zones and the scenery up to the figures' layer) that
   have not changed for TL_KEEP_QUIET renders are drawn once and kept: their pixels copied off the stage's own buffer
   (copyTexSubImage2D, at the point of the pass where they are all down: Stage._keepTake) into a target of the
   stage's device size, and laid back at the start of the next frames' pass by one quad (Stage._keepLay), a texel a
   pixel read at its centre, nearest, blending off, before the layers from there on are drawn as ever. The copy is of
   the frame's own buffer and the lay a one-to-one fetch, so every pixel it lays is the one the layers drew: the scene
   is the same to the bit, on every deck path (the bitmap, copy and patch ways all draw the lower layers onto the
   context's own buffer first). A layer under the kept ones changing (Layer.kChg: built, isolated or placed anew) makes
   the copy stale; the frame draws them again and takes a new copy, up to the first layer that changed lately. Kept
   only where the layers it keeps cover TL_KEEP_MIN of the stage's pixels or more (a copy laid back costs about one
   layer of the stage's size), only on the context's own buffer at its full scale (no knockout's target, no D17
   scale) and only on a context with an alpha channel (a deck's; copyTexSubImage2D to RGBA needs one). Let go
   TL_KEEP_IDLE_MS after the last frame a look played. TL_KEEP false: as before; the lab's and a phone round's global
   __PARK_TL_KEEP__ (true or false) wins on any host, so one build weighs the two. */
const TL_KEEP=true;
const TL_KEEP_QUIET=30,TL_KEEP_MIN=1.25,TL_KEEP_IDLE_MS=2000;
function tlKeepOn(){try{const v=globalThis.__PARK_TL_KEEP__;if(v===true||v===false)return v;}catch(_){}return TL_KEEP;}
/* THE WHOLE BOARD UNDER THE FIGURES KEPT (Stage._keepPlanB): TL_KEEP_B false, the first copy alone; the lab's and a
   phone round's global __PARK_TL_KEEP_B__ (true or false) wins on any host. TL_KEEP_BOX_GAIN: how many pixels of the
   boxes drawn again one quiet layer's pixel kept must outweigh (a Painter's pixel about 6.5 GPU cycles on a Mali-G72,
   a copy's 1: 4 leaves room) */
const TL_KEEP_B=true,TL_KEEP_BOX_GAIN=4;
function tlKeepBOn(){try{const v=globalThis.__PARK_TL_KEEP_B__;if(v===true||v===false)return v;}catch(_){}return TL_KEEP_B;}
/* The copy's lay, a program of its own (15 Dec 2026, phone round tricks/: Android still lost frames in the long cold
   looks with the board kept, Blizzard 30 a second against 55 today on the Redmi Note 11, 26 against 42 on the
   Galaxy A50). Laid by the Painter's own program, each of the stage's pixels read 26 numbers made for it across the
   quad (vUV, vColor, the edges', clips' and clamp's) where it needs none: Arm's Mali Offline Compiler gives that
   program 6.5 cycles a pixel on a Mali-G72, bound by those numbers, the whole stage's lay some 15 million cycles a
   frame, the most of any one draw of a look's frame (Arm's figures for the frame's draws, each times its pixels, came
   within a tenth of the A50's own frame times in the round's three arms). This one reads the copy's texel at the
   pixel's own place in the buffer (gl_FragCoord, the buffer's own order from its bottom row, the copy's too) and
   writes it: 1 cycle a pixel, no number made across the quad. It reads the texel the Painter's read did (nearest, at
   a texel's centre), so the pixels are the same to the bit. GLSL ES 3.00, as the looks' (WebGL 2 only). */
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
/* THE FOG DRAWN AT HALF SIZE (15 Dec 2026, phone round tricks2/: Blizzard 27 and 22 frames a second on the Galaxy A50
   with the looks, 45 and 53 today). Arm's Mali Offline Compiler gives a fog pixel 54.3 cycles on a Mali-G72 (fourteen
   value-noise reads, four hashes each), and Blizzard's fog lay over some 222,000 of the A50's pixels a frame (the
   recorder's modePx at 412x869 @2.625): 12 million cycles, about 10 ms, the most of any one draw in its frame. A fog is a
   cloud: its finest grain (fbm's fourth octave at uv x 1.15) is some 4 CSS px across, 11 device px at 2.625. So each
   frame the over place's fog quads are drawn first into a target of half the stage's device pixels each way, over
   their box alone (TrickLooks.halfDraw: a quarter of the pixels, the same program, the same noise at the same places on
   the board), and where the list draws its first fog that target is laid over the box through the GPU's bilinear filter
   by a program of its own (one read a pixel; _halfLay). A fog's edge (its floor's half, round at the floor's ends) comes
   out over two device pixels where it came out over one. Switch TL_FOG_HALF, lab global __PARK_TL_FOG_HALF__. */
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
/* THE FROST'S GRAIN KEPT (15 Dec 2026, phone round tricks2/: Blizzard 27 and 22 frames a second on the Galaxy A50 with
   the looks, 45 and 53 today). A frost glass field (TL_FIELD_FRAGMENT's mode 4) works out its grain, fbm(px / 11 +
   seed x 3), four octaves of value noise and sixteen hashes, at every pixel of its band every frame: Arm's Mali
   Offline Compiler gives the mode 21.8 cycles a pixel on a Mali-G72, most of it that fbm, and Blizzard's frost over the
   stage's glass some 300,000 of the A50's pixels a frame (the recorder's modePx): about 6.5 million cycles. The grain
   is a function of the field's own px and its seed alone, the same every frame of the Trick, so it is worked out once:
   each frost glass field's box (and TL_FROST_MARGIN px round it) is drawn into a kept target, the grain at each of its
   texels (TL_FROST_FRAGMENT, the same fbm), at the device's own density (tlFrostStep: a pixel of a field on whole
   pixels reads its texel's centre through the GPU's bilinear filter, the grain it would have worked out; elsewhere the
   filter's mix of four, the grain's finest octave being 1.3 px across), and kept as two bytes (the grain times 255's
   whole part and its fraction: the filter's sum is linear in the two, so it reads the grain to a 65,000th). The
   frame's quads of the field then read it there (vQ, which the mode leaves free: where px 0, 0 lies in the target and
   its step a px; frostN); the fern lines, the specks and the frost's reach are worked out at each pixel as before. A
   set of fields whose box, seed or density is new is baked anew, TL_FROST_BUDGET texels a frame before the pass
   (frostBake: Blizzard's glass at the A50's size, about 1.1 million, in nine frames of ~2 ms where one would have
   taken ~15), its quads working the grain out at each pixel until the bake is whole (the frost grows in from nothing
   over its first second); the target goes when the looks end. Lab 2x: 1 or 2 levels at most off the grain worked out,
   on a few hundred pixels. Switch TL_FROST_KEEP, lab global __PARK_TL_FROST_KEEP__. */
const TL_FROST_KEEP=true,TL_FROST_MARGIN=2,TL_FROST_MAX=2048,TL_FROST_GAP=2,TL_FROST_BUDGET=131072;
function tlFrostKeep(){try{const v=globalThis.__PARK_TL_FROST_KEEP__;if(v===true||v===false)return v;}catch(_){}return TL_FROST_KEEP;}
/* (texels a px of the kept grain: the device's own pixels, so a pixel of a field laid on whole pixels reads its texel's
   centre, the grain it would have worked out) */
function tlFrostStep(res){return Math.max(1,res||1);}
const TL_NOISE=`float h1(float n){return fract(sin(n)*43758.5453123);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
${TL_VN_TABLE}float fbm(vec2 p){float s=0.0,a=0.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=0.5;}return s;}
float fbm3(vec2 p){float s=0.0,a=0.5;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.07+vec2(5.3,1.9);a*=0.5;}return s;}
float rbox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+vec2(r);return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r;}
`;
/* (THE FROST'S GRAIN KEPT: the bake, each texel's grain as the field works it out at the same px) */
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
/* Each field: c, its colour, and a, how much of it, at this pixel; laid premultiplied (normal) or added (uBlend.x 1). */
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
/* The fields' light program: the formulas without noise (TL_FIELD_FRAGMENT's parts marked H and h left out), so a
   glow's, a ring's or a shockwave's pixel runs a program sized for them, not for the fog's (a GPU gives a program as
   many registers as its heaviest branch asks, and runs fewer pixels at once the more it asks; the 14 Dec 2026 phone
   round lost frames on the Galaxy A50 in Tricks with no fog at all). Its formulas are the same text. */
const TL_HEAVY=[3,4,5,6,7,8,11,14,20,22].reduce((a,m)=>{a[m]=1;return a;},new Uint8Array(32));
/* THE TRICK LOOKS' STEPS (the owner, 15 Dec 2026 14:10-14:20 UTC: "slow phones should not get a different effect
   altogether. But simpler, excluding some effects ..."; the board's adaptive steps 'tk1' and 'tk2' say which plays,
   rivals-route-park.js, read under 30 fps like every other step): what each step below the full looks leaves out, by the
   fields' formulas, and the share of each burst's particles it keeps. 1, SIMPLER: the heaviest layers out (the fog, the
   frost glass, the puddle, the water's sheen, the caustics, the haze: large boxes through the noise), 60% of the
   particles. 0, SIMPLEST: every field through the noise (TL_HEAVY: those, and the beams, arcs, frost floors and bars)
   and the stage's dimming and washes out, the looks' light kept (glows, rings, shockwaves, stars, streaks, speed lines,
   neon, tiles, field lines, drips) with the figures' own looks, 35% of the particles. */
const tlModes=names=>names.reduce((a,k)=>{a[TL_MODE[k]]=1;return a;},new Uint8Array(32));
const TL_STEP_CUT=Object.freeze([tlModes(['fog','frostglass','water','caustic','beam','arc','frostfloor','puddle','bars','haze','dim','wash']),
  tlModes(['fog','frostglass','puddle','water','caustic','haze'])]);
const TL_STEP_PARTS=Object.freeze([0.35,0.6]);
/* a burst's options with its count (the preset's, or the burst's own) at a share of it, at least one */
function tlStepShare(p,o,share){
  const n=o&&o.n!==undefined?o.n:p.n,k=v=>Math.max(1,Math.round(Number(v)*share));
  return Object.assign({},o||null,{n:Array.isArray(n)?[k(n[0]),k(n[1])]:k(n)});
}
const TL_FIELD_LITE=TL_FIELD_FRAGMENT.replace(/\/\*H\*\/[\s\S]*?\/\*h\*\//g,'');
/* The particles (the celebrations' particle, CEL_VERTEX, with a floor and two walls to bounce on, and the shapes of the
   Tricks): aE, the floor's y (0: none), how much of its speed a bounce keeps, and the walls' x (none where equal). */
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
uniform vec4 uClock;
void main(void){
  vec2 q=vUV;float s=vShape.x,px=max(vShape.y,1.0),sh=vShape.z,seed=vShape.w;
  float a=0.0;vec3 tint=vec3(1.0);vec3 spec=vec3(0.0);
  float r=length(q);
  /* (the angle round the centre asked by the three shapes that use it alone: an arc tangent costs a phone's GPU dear) */
  if(s<1.5){
    vec2 b=abs(q);
    float core=exp(-dot(q,q)*14.0);
    float rays=exp(-b.x*px*0.35)*max(0.0,1.0-b.y)+exp(-b.y*px*0.35)*max(0.0,1.0-b.x);
    a=min(1.0,core+rays)+(uClock.w>0.5?0.35*exp(-dot(q,q)*0.9):0.0);
  }else if(s<2.5){
    vec2 b=abs(q)-vec2(1.0,0.5);a=clamp(0.5-max(b.x,b.y)*px*0.5,0.0,1.0);tint=vec3(0.5+0.5*abs(sh));
    spec=vec3(smoothstep(0.85,1.0,abs(sh))*0.5);
  }else if(s<3.5){
    a=clamp((1.0-r)*px*0.5+0.5,0.0,1.0);tint=vec3(0.72+0.4*abs(sh));
  }else if(s<4.5){
    a=smoothstep(-1.0,0.5,q.x)*(1.0-smoothstep(0.75,1.0,q.x))*max(0.0,1.0-q.y*q.y)+(uClock.w>0.5?0.3*exp(-dot(q*vec2(0.5,1.0),q*vec2(0.5,1.0))*1.2):0.0);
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
  finalColor=uClock.w>0.5?vec4((vColor.rgb*tint+spec*vColor.a)*a,0.0):vec4(vColor.rgb*tint+spec*vColor.a,vColor.a)*a;
}`;
/* A look layer's pictures (the Painter's own VERTEX): the picture's colour at the pixel, and the look over it. vColor.a
   is the look's amount for that draw (the effects module's globalAlpha), vEdge the pixel's place in the draw's own
   rectangle (its corner at 0, 0; its size in zw), so a look lies on the performer's body the same way in any pose. */
/* (made when the looks are, FRAGMENT_HEAD and FRAGMENT_AREA standing further down the module) */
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
/* the look layers' looks, by name (the effects module names its canvases pfx-l-<look>) */
const TL_LOOKS=Object.freeze({ice:1,snow:2,frost:2,wet:3,gold:4,flash:5,haze:6,ghost:7,reflect:8,jolt:9});
function tlHex(hex){return [((hex>>16)&255)/255,((hex>>8)&255)/255,(hex&255)/255];}
/* One kind of particle of the Tricks' (a blend of its own): the celebrations' ring of particles (CelParticles), written
   four vertices a particle (no instancing: one program, every context), with the floor and the walls. */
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
/* The looks on one stage: made the first time a board with them on tells a list (Stage._trickBuild), kept for the page. */
class TrickLooks{
  constructor(stage,wd){
    const P=stage.P;
    this.stage=stage;this.P=P;
    this.stats={tells:0,quads:0,bursts:0,draws:0,uploads:0,uploadBytes:0,looks:0,warmed:0,renders:0,halves:0,bakes:0,baked:0,cut:0,steps:[0,0,0]};
    /* (THE TRICK LOOKS' STEPS: the step the last list was told at) */
    this.step=2;
    this.local=new P.UniformGroup({uTransformMatrix:{value:new P.Matrix(),type:'mat3x3<f32>'}});
    this.hash=tlHashNoise();
    const vn=s=>this.hash?s.replace(TL_VN_TABLE,TL_VN_HASH):s;
    /* (each program in its wording, EVERY PROGRAM SAID ANOTHER WAY: wd the stage's for them, Stage._trickBuild) */
    const make=glMaker(this,stage,wd),prog=(name,vertex,fragment)=>make('hr-trick-'+name,vertex,fragment);
    this.programs={field:prog('field',TL_FIELD_VERTEX,vn(TL_FIELD_FRAGMENT)),lite:prog('lite',TL_FIELD_VERTEX,TL_FIELD_LITE),part:prog('particles',TL_PART_VERTEX,TL_PART_FRAGMENT),look:prog('look',VERTEX,vn(tlLookFragment())),keep:prog('keep',TL_KEEP_VERTEX,TL_KEEP_FRAGMENT),
      half:prog('half',TL_HALF_VERTEX,TL_HALF_FRAGMENT),frost:prog('frost',TL_FIELD_VERTEX,vn(TL_FROST_FRAGMENT))};
    const state=mode=>{const s=new P.State();s.blend=true;s.blendMode=mode;s.culling=false;s.depthTest=false;return s;};
    this.state={normal:state('normal'),add:state('add')};
    /* (THE FROST'S GRAIN KEPT: its bake writes the two bytes as they are) */
    this.state.bake=new P.State();this.state.bake.blend=false;this.state.bake.culling=false;this.state.bake.depthTest=false;
    this.drawOpts={geometry:null,shader:null,state:null,size:6,start:0,instanceCount:1};
    /* the fields: written each frame drawn */
    this.fData=new Float32Array(TL_FIELD_MAX*4*TL_FV);
    this.fBuf=new P.Buffer({data:this.fData,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    const idx=new Uint16Array(TL_FIELD_MAX*6);
    for(let i=0;i<TL_FIELD_MAX;i++){const v=i*4,k=i*6;idx[k]=v;idx[k+1]=v+1;idx[k+2]=v+2;idx[k+3]=v;idx[k+4]=v+2;idx[k+5]=v+3;}
    this.fIdx=new P.Buffer({data:idx,usage:P.BufferUsage.INDEX});
    const fs=TL_FV*4,fa=(offset,format)=>({buffer:this.fBuf,format,stride:fs,offset});
    this.fGeom=new P.Geometry({attributes:{aPos:fa(0,'float32x2'),aL:fa(8,'float32x2'),aM:fa(16,'float32x4'),aS:fa(32,'float32x4'),
      aP:fa(48,'float32x4'),aQ:fa(64,'float32x4'),aC:fa(80,'float32x4')},indexBuffer:this.fIdx,topology:'triangle-list'});
    this.blendU=new P.UniformGroup({uBlend:{value:new Float32Array([0,0,0,0]),type:'vec4<f32>'}});
    /* the value noise's table (TL_NOISE): one byte a lattice point, drawn once from a seed; read filtered, repeating */
    const nz=new Uint8Array(this.hash?0:TL_NOISE_N*TL_NOISE_N),nr=celRng(0x7a14);
    for(let i=0;i<nz.length;i++)nz[i]=Math.floor(nr()*256);
    this.noise=this.hash?null:new P.BufferImageSource({resource:nz,width:TL_NOISE_N,height:TL_NOISE_N,format:'r8unorm',alphaMode:'no-premultiply-alpha',
      scaleMode:'linear',addressMode:'repeat',autoGenerateMipmaps:false});
    const noise=this.noise?{uNoise:this.noise}:null;
    this.fShader=new P.Shader({glProgram:this.programs.field,resources:Object.assign({localUniforms:this.local,blend:this.blendU,uFrost:stage.white},noise)});
    this.liteShader=new P.Shader({glProgram:this.programs.lite,resources:{localUniforms:this.local,blend:this.blendU}});
    /* (each quad's program: 1 the whole one, 0 the light one) */
    this.heavy=new Uint8Array(TL_FIELD_MAX);
    /* the look layers' program: the Painter's resources, and the look's */
    this.lookU=new P.UniformGroup({uLook:{value:new Float32Array([0,0,0.001,0.001]),type:'vec4<f32>'},uLookC:{value:new Float32Array([1,0.85,0.4,1]),type:'vec4<f32>'}});
    this.lookShader=new P.Shader({glProgram:this.programs.look,resources:Object.assign({localUniforms:stage.local,uTexture:stage.white,look:this.lookU},noise)});
    /* (THE BOARD KEPT UNDER THE LOOKS: the copy's lay, Stage._keepLay) */
    this.keepShader=new P.Shader({glProgram:this.programs.keep,resources:{localUniforms:stage.local,uTexture:stage.white}});
    /* (THE FOG DRAWN AT HALF SIZE: which of this frame's quads are fogs drawn into the half target, the target, its box
       in the stage's device pixels (even), the CSS px to device px of the frame it was drawn for, and its lay) */
    this.halfShader=new P.Shader({glProgram:this.programs.half,resources:{localUniforms:this.local,uTexture:stage.white}});
    this.fogQ=new Uint8Array(TL_FIELD_MAX);this.halfN=0;this.halfCss=[0,0,0,0];
    this.halfRT=null;this.halfOn=false;this.halfOff=false;this.halfLaid=false;this.halfBox=[0,0,0,0];this.halfK=[1,1];this.halfFrom=null;
    this.halfRoot=new P.Container();this.halfRoot.addChild(new P.RenderContainer({render:r=>this._halfFogs(r)}));
    /* (THE FROST'S GRAIN KEPT: the bake's program, the kept target and its size, the fields' set it holds (frostKey),
       each field's place there (frostAt: key -> u0, v0, du, dv), and this frame's bake quads, after the frame's own) */
    this.frostShader=new P.Shader({glProgram:this.programs.frost,resources:Object.assign({localUniforms:this.local},noise)});
    this.frostRT=null;this.frostW=0;this.frostH=0;this.frostKey='';this.frostAt=new Map();this.frostOff=false;
    this.frostFrom=0;this.frostN=0;this.frostBound=null;this.frostPlaces=[];this.frostP=0;this.frostR=0;this.frostNext=[0,0];
    this.frostReady=false;this.frostWhole=false;this.frostFresh=false;
    this.frostRoot=new P.Container();this.frostRoot.addChild(new P.RenderContainer({render:r=>this._frostBakes(r)}));
    this.under=new TlParticles(this,{capacity:256,seed:0x7a11,add:false});
    this.norm=new TlParticles(this,{capacity:1536,seed:0x7a12,add:false});
    this.add=new TlParticles(this,{capacity:1024,seed:0x7a13,add:true});
    this.bufferBytes=this.fData.byteLength+idx.byteLength+this.under.bytes+this.norm.bytes+this.add.bytes+nz.byteLength;
    /* this frame's list, split by place and blend (each a range of the field buffer), and the bursts already started */
    this.list=null;this.told=-1;this.epoch=null;this.seen=new Map();
    this.ranges={under:[0,0,0,0],over:[0,0,0,0]};this.nq=0;this.written=-1;
    this.corners=new Float64Array(8);this.plain=false;
  }
  sec(ms){return (ms-this.epoch)/1000;}
  /* the board's list for this frame (GpuSurface.trickLooks): quads and bursts, in the stage's CSS px */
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
  /* this frame's quads written (the fields), and every burst seen for the first time started (its id) */
  begin(ms,res){
    const L=this.list;this.nq=0;this.halfN=0;this.plain=tlPlain();
    const R=this.ranges;R.under[0]=R.under[1]=R.under[2]=R.under[3]=0;R.over[0]=R.over[1]=R.over[2]=R.over[3]=0;
    if(this.epoch===null)return;
    const t=this.sec(ms);
    if(L){
      /* bursts first: each id once (kept until 8 s after the last list that named it, so a list that names it on later frames starts nothing) */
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
      /* the fields: under normal, under added, over normal, over added */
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
      /* (THE FROST'S GRAIN KEPT: each frost glass quad pointed at its field's grain, the bake's quads written after the
         frame's where the set changed) */
      let up=n;
      if(n>0&&!this.plain&&!this.frostOff&&tlFrostKeep())up+=this._frostPlan(n);
      else this._frostBind(null);
      if(n>0){this.fBuf.update(up*4*TL_FV*4,0);this.stats.quads+=n;}
      /* (THE FOG DRAWN AT HALF SIZE: the fogs among the over place's normal quads, and the CSS box round them) */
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
  /* (THE FOG DRAWN AT HALF SIZE: this frame's fogs into the half target, before the pass, through the field program
     with each CSS px mapped to half its device pixels; false where there is none, and the pass draws its fogs as
     ever. dw, dh: the stage's device size the pass draws, the renderer's screen its CSS size) */
  halfDraw(r,dw,dh){
    this.halfOn=false;this.halfLaid=false;
    if(!(this.halfN>0)||!(dw>0&&dh>0))return false;
    const kx=dw/r.screen.width,ky=dh/r.screen.height,B=this.halfCss;
    if(!(kx>0&&ky>0&&Number.isFinite(kx)&&Number.isFinite(ky)))return false;
    /* (the box in even device pixels, a target pixel of room each way for the filter's reach, inside the stage) */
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
  /* (the half target's draws: each fog quad, in list order, through the whole field program) */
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
  /* (the half target laid over its box, where the list draws its first fog, in the pass's CSS px as the fields are) */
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
  /* (THE FROST'S GRAIN KEPT: where the set of this frame's frost glass fields (seed, box, density) is not the one the
     target holds, their places laid out anew (rows, TL_FROST_GAP texels apart) and the bake started; while it is not
     whole, this frame's share of it (TL_FROST_BUDGET texels, a strip of rows of each place in turn) written as bake
     quads after the frame's quads (frostN of them from frostFrom, drawn by frostBake before the pass); and the frame's
     frost glass quads pointed at their places once the bake is whole with this frame's share, else none (vQ zero: the
     grain worked out at each pixel, as before). A field whose place would not fit keeps its grain worked out. Returns the
     quads written after the frame's.) */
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
      /* (this frame's share: from the place and row the last share reached, a strip of each place's rows in turn) */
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
  /* (the frame's frost glass quads given their places (ready: the bake whole by this frame's pass), or none: vQ, F's
     16-19) */
  _frostPoint(n,ready){
    const F=this.fData,M=TL_MODE.frostglass,At=ready&&this.frostKey?this.frostAt:null;
    for(let a=0;a<n;a++){
      const o=a*4*TL_FV;if(F[o+4]!==M)continue;
      const g=At?At.get(F[o+6]+','+F[o+8]+','+F[o+9]+','+F[o+10]):null;
      for(let v=o,e=o+4*TL_FV;v<e;v+=TL_FV){if(g){F[v+16]=g[0];F[v+17]=g[1];F[v+18]=g[2];F[v+19]=g[3];}else{F[v+16]=0;F[v+17]=0;F[v+18]=0;F[v+19]=0;}}
    }
    this._frostBind(At&&this.frostRT?this.frostRT.source:null);
  }
  /* (the field program's grain target: the kept one, or the stage's white where none is read) */
  _frostBind(src){
    const want=src||this.stage.white;
    if(this.frostBound!==want){this.fShader.resources.uFrost=want;this.frostBound=want;}
  }
  /* before the pass: this frame's share of the bake (frostN quads) drawn into the kept target, made, sized and
     cleared for the first share of a set; true where it drew */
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
  /* (a bake that failed: the grain worked out at each pixel from now on, this frame's quads too) */
  frostFail(){
    this.frostOff=true;this.frostN=0;this._frostDrop();
    if(this.nq>0){this._frostPoint(this.nq,false);this.fBuf.update(this.nq*4*TL_FV*4,0);}
  }
  _frostDrop(){
    const t=this.frostRT;this.frostRT=null;this.frostKey='';this.frostAt.clear();this.frostN=0;this.frostReady=false;this.frostWhole=false;this.frostPlaces=[];this._frostBind(null);
    if(t){try{this.stage.unbind(t.source);}catch(_){}try{t.destroy(true);}catch(_){}}
  }
  /* field q from quad n on, in its shape (TL_SHAPE_MIN's note): the number of quads written. A ring's band lies between
     the radius inside which its formula gives under 1e-5 (ring 3.6 widths in, 4.3 with its split of colour; shock 2.9)
     and its box's edge; glow, fieldlines and haze give nothing past their circle; speed nothing inside its own radius
     either; neon nothing (under 1e-5) deeper inside its box than 11.6 widths or 19.5 device px; frostglass nothing
     deeper than its frost can reach (TL_FIELD_FRAGMENT's mode 4) */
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
      /* (the frame's four sides, each from its two outer corners to its two inner ones: top, right, bottom, left) */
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
  /* one quad of field q: its four corners c (x, y pairs in the field's own -1..1, the order of a box's: (-1, -1),
     (1, -1), (1, 1), (-1, 1)), each its place in the field as its aL, so a part shades as the whole box did there */
  _quad(i,q,res,c=TL_BOX){
    const F=this.fData,hw=q.w||1,hh=q.h||1,rot=q.rot||0,cs=Math.cos(rot),sn=Math.sin(rot);
    const col=q.c||[1,1,1,1],P=q.p||[0,0,0,0],Q=q.q||[0,0,0,0],mode=TL_MODE[q.m]||1;
    /* a box that is part of a stage's floor (a half, or the water's height in one) is round only where the floor is:
       q.cl = [how far the floor reaches above the box, below it] in board px; none, every corner round */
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
  /* a range's quads in their order, a draw for each run of quads of one program */
  _fields(r,range){
    const o=this.drawOpts,H=this.heavy,FQ=this.halfOn&&this.halfRT?this.fogQ:null;let drew=false;
    for(let i=0;i<2;i++){
      const start=range[i*2],count=range[i*2+1];if(!(count>0))continue;
      this.blendU.uniforms.uBlend[0]=i;
      for(let a=start,end=start+count;a<end;){
        /* (THE FOG DRAWN AT HALF SIZE: its quads drawn already, the target laid in their place) */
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
  /* the lower pass's draws: 'under' just before the figures' layer, 'over' after its layers */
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
  /* a look layer's draws through the look's program (Stage._drawScene, in place of the layer's own) */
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
  /* every program compiled and drawn once into a 4 x 4 target (rivals-shader-warm-off-screen); warm(k): that program
     alone ('field', 'lite', 'part', 'look' or 'keep': the stepped start takes one an idle step, as the painter's) */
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
      /* (the look layers' program, over one see-through quad of the stage's own) */
      if(!only||only==='look'){
        const V=stage.compVerts,U=stage.compU32;
        plainQuad(V,U,[0,0,0,0,4,0,1,0,4,4,1,1,0,4,0,1],0,[0.5,0.5,0.5,0.5]);
        stage.compVbuf.update(4*VERT_BYTES);
        stage.local.uniforms.uTransformMatrix.identity();
        const sh=this.lookShader;sh.groups[100]=rr.globalUniforms.bindGroup;sh.resources.uTexture=stage.white;
        this.lookU.uniforms.uLook[0]=1;stage.state.blendMode='normal';
        rr.encoder.draw({geometry:stage.compGeom,shader:sh,state:stage.state,size:6,start:0});
      }
      /* (THE FOG DRAWN AT HALF SIZE: its lay, over the same quad) */
      if(!only||only==='half'){
        const V=stage.compVerts,U=stage.compU32;
        plainQuad(V,U,[0,0,0,0,4,0,1,0,4,4,1,1,0,4,0,1],0,[0,0,1,1]);
        stage.compVbuf.update(4*VERT_BYTES);
        this.local.uniforms.uTransformMatrix.identity();
        const sh=this.halfShader;sh.groups[100]=rr.globalUniforms.bindGroup;sh.resources.uTexture=stage.white;
        rr.encoder.draw({geometry:stage.compGeom,shader:sh,state:this.state.normal,size:6,start:0});
      }
      /* (THE FROST'S GRAIN KEPT: its bake, one quad) */
      if(!only||only==='frost'){
        const F=this.fData,c=[0,0,4,0,4,4,0,4],L=[-1,-1,1,-1,1,1,-1,1];
        for(let q=0;q<4;q++){const o=q*TL_FV;F[o]=c[q*2];F[o+1]=c[q*2+1];F[o+2]=L[q*2];F[o+3]=L[q*2+1];F[o+4]=TL_MODE.frostglass;for(let z=5;z<TL_FV;z++)F[o+z]=z===8||z===9||z===10?1:0;}
        this.fBuf.update(4*TL_FV*4,0);
        this.local.uniforms.uTransformMatrix.identity();
        const o=this.drawOpts,sh=this.frostShader;sh.groups[100]=rr.globalUniforms.bindGroup;
        o.geometry=this.fGeom;o.shader=sh;o.state=this.state.bake;o.start=0;o.size=6;o.instanceCount=1;
        rr.encoder.draw(o);
      }
      /* (the kept board's lay, over the same quad: a white texel where it reads inside the picture, nothing past it) */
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

/* ---- THE STAGE (D1, D6, D7, D8, D11, D12) ---- */
const GL_ATTRS=Object.freeze({alpha:false,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,
  preserveDrawingBuffer:false,powerPreference:'low-power',desynchronized:false});
/* ---- THE UPPER DECK (part b's over step, 2026-12-12; plan D2, Integration's rulings of 17:13 and 17:47 UTC) ----
   The park board's layers over its figures (the three pk-air and the effects' pfx-c) stand over page elements the
   scene does not draw: the marks, the score rows and the Hype box, and the HUD and the hand the effects fly over. A
   scene that drew those layers under them would put every figure out of its tile and every effect behind a coin. So a
   Surface may ask for a deck (Surface.deck): its layers from that stacking level up are drawn in a pass of their own
   on a cleared, see-through buffer and shown by one page canvas at that level, the stage canvas's twin (canvas.gpu-deck:
   in the same root, the same box, the same Web Animations), and the layers under it by the stage as before. A deck pass
   runs only on a frame where one of its layers changed; the stage counts each (deck.copies), and a board at rest
   makes none. A layer that composites (lighter, destination-out) is isolated as ever, so the deck holds what today's
   canvases hold and the browser lays it over the page as it lays them.
   Two ways to bring the pass to the deck's canvas, one function of the engine and its version as the user agent
   names them (deckPath: the frame report's readers derive the path from the same two, so nothing else may decide it):
   - bitmap (Chromium from 69): the context is an OffscreenCanvas's, and after each pass its buffer is handed over
     (transferToImageBitmap) to a 'bitmaprenderer' canvas, the stage's own for the lower pass and the deck's for the
     upper, with no copy. A drawImage of a WebGL canvas costs Chromium two buffer copies (bare page at the board's
     size, 12 Dec 2026: 61 ms a frame against 21 at 2x in the cloud's software GL).
   - copy (Apple's WebKit from Safari 17): the deck pass is drawn first, into the stage canvas's own buffer, and
     copied (drawImage, 'copy') into the deck's 2D canvas; the lower pass is then drawn over it. From Safari 17 that
     drawImage wraps the buffer's IOSurface (WebKit bug 252795, fixed April 2023); before it, and in WebKit's other
     ports, it reads the buffer back through the GPU process on every copy.
   - none ('': iOS 16 and older, a WebKit that is not Apple's or names no version, Firefox, anything else): the
     page's stage has no deck, and part b stays off on it altogether: the park view asks (Surface.deckPath) and keeps
     the tides, the floor and everything over them today's page layers.
   The deck's see-through pixels need an alpha channel in the context (GL_ATTRS has none); the lower pass still clears
   to the root's opaque backdrop. All of it only where the deck is wanted when the page's stage starts (STAGE_DECK,
   which is turned on with the park module's SCENE_FX_OVER, or that switch's global for the suites, the labs and the
   phone round): everywhere else the stage is made exactly as before. Under D17's smaller scale the deck's layers stay
   at full density.
   - patch (Apple's WebKit from Safari 17, in place of copy since 13 Dec 2026: DECK_WEBKIT_WAY; THE UPPER DECK'S PATCH
     WAY below has the whole of it): the stage canvas draws every layer in ONE pass, the deck's layers over the lower
     ones, and the deck's 2D canvas holds the deck's layers only inside the boxes of the page elements that stand
     between the two (the marks, the score rows, the Hype box, the HUD, the hand), read as pixels from a small strip.
     A frame it cannot serve takes the copy way, and a fault drops the page to copy for good. */
const STAGE_DECK=true;
const DECK_Z=7,DECK_CLEAR=Object.freeze([0,0,0,0]);
const DECK_CHROMIUM_MIN=69,DECK_WEBKIT_MIN=17;
/* THE PC'S DECK (16 Dec 2026, thread "Fix not-responding on Google Play Games for PC"). Google Play Games on PC runs
   the Android app in a virtual machine whose graphics go to Windows through gfxstream: every new GPU texture there
   is a round trip the guest waits on (the six not-responding reports of 15 Dec: the web view's GPU thread waiting in
   vkGetImageMemoryRequirements2 under glTexStorage2D for over 5 s). On the bitmap path the stage hands its buffer
   over twice a frame (the lower pass and the deck's), and Chromium's WebGL buffer pool keeps one buffer back
   (DrawingBuffer::kDefaultColorBufferCacheLimit): so every frame both passes change, the stage makes ONE NEW
   SCREEN-SIZED BUFFER (lab, the busy match in the PC's 9:16 window, 541 x 964 at 1.4937: 30 a second of the GPU
   process's 34 new shared images, each 808 x 1440). On the patch way the stage draws every layer in one pass and
   hands one buffer a frame to the page as any canvas does (the pool's one is enough), and the deck's 2D canvas takes
   patches through one read of a small strip: the same lab match made 6.5 new shared images a second and no
   screen-sized one (tools/perf/renderer-lab/method-v2 README, THE PC'S DECK). So the PC takes the patch way. It is
   still the user agent alone that decides (the PC's web view names its model "HPE device", the server's
   RivalsClientFaults.PlayGamesPcModel), so a frame report's readers derive it as before. Every other Chromium keeps
   the bitmap path: on a phone the patch way's page work costs more than the buffers do (Redmi Note 11 in Chrome, 16
   Dec 2026, the hitch thread's round: patch 62 and 52 frames a second with the page's script 71 to 75% of the time,
   bitmap 82 and 81 at 37 to 40%). The PC's processor is a desktop's, where that work is a few times quicker, and its
   texture round trips are what made it stop answering; the same round's bitmap and patch steps on the laptop's
   developer emulator decide whether the PC keeps the patch way. */
const DECK_PC_AGENT=/\bAndroid [\d.]+;(?: [a-z]{2}[-_][A-Za-z]{2};)? HPE device(?: Build\/[^;)]*)?[;)]/;
const DECK_PC_WAY='patch';
/* (WebKit's way, each constant alone on its line so a lab or the phone round can build the other arm by one line:
   'patch' or 'copy'; and how a patch's pixels come to the deck's canvas, 'pixels': one readPixels of the strip and a
   putImageData a patch; or 'late', THE LATE READ below, built for a phone to price and never the default until the
   owner says so) */
const DECK_WEBKIT_WAY='patch';
const DECK_PATCH_READ='pixels';
/* THE LATE READ (13 Dec 2026; DECK_PATCH_READ 'late', WebGL 2 only). readPixels into memory is answered only once
   the graphics process has finished every pass issued before it: on the iPhone 13 the page stood about 3 ms a frame
   for it, whatever the strip's size (phone round of 13 Dec, the bare page: 1 pixel 3.3 ms, the same read through a
   buffer and a fence about half). 'late' reads the strip into a pixel buffer on the context, which asks nothing of
   the page, and takes the buffer's bytes at the next render, when the passes are long done. So the patches the
   deck's canvas shows are the frame before's: the stage is this frame's everywhere but in those patches' rectangles
   (its pass leaves out what the canvas holds, not what this frame planned), and a part of a deck draw that
   lies over a page element is seen one frame, 16.7 ms, after the rest of it; where a draw first comes over an
   element it is under it for one frame. At rest one more render brings the last patches in and nothing is late.
   That is a difference a frame-by-frame recording shows, so it ships only on the owner's word with a phone's numbers
   beside it. A lab or a suite on a loopback host names the read with __GPU_DECK_READ__ 'late' or 'pixels'. */
function deckRead(){
  try{const f=globalThis.__GPU_DECK_READ__;if((f==='late'||f==='pixels')&&loopbackHost())return f;}catch(_){}
  return DECK_PATCH_READ;
}
/* (the over step's global as the park module reads it, A PART B SWITCH AS A PAGE READS IT: true asks for the deck on
   any host; once STAGE_DECK is on, false takes it away again on a loopback host only, for the suites and the labs,
   and does nothing anywhere else. `local` stands for the host where a suite holds the rule itself.) */
function switchOn(k,v,local){return v===true||k===true&&!(v===false&&(local===undefined?loopbackHost():local===true));}
function deckWanted(local){try{return switchOn(STAGE_DECK,globalThis.__PARK_SCENE_FX_OVER__,local);}catch(_){return false;}}
/* THE UPPER DECK's path for a user agent: 'bitmap', WebKit's way ('patch'; 'copy' before 13 Dec 2026 and where
   DECK_WEBKIT_WAY says so) or '' (none). The table is pinned by the foundation suite and stands in the wave's final
   notes for the frame report's readers. */
function deckPath(ua){
  const s=String(ua||'');let m=null;
  /* every browser on an iPhone, an iPad or an iPod is WebKit, of the system's version */
  if(/\biP(?:hone|ad|od)\b/.test(s)){m=/\bOS (\d+)[_.]/.exec(s);return m&&Number(m[1])>=DECK_WEBKIT_MIN?DECK_WEBKIT_WAY:'';}
  /* Chromium, whatever browser or web view wears it (the old Edge named a Chrome it was not) */
  if((m=/(?:Chrome|Chromium)\/(\d+)/.exec(s)))return !/\bEdge\/\d/.test(s)&&Number(m[1])>=DECK_CHROMIUM_MIN?(DECK_PC_AGENT.test(s)?DECK_PC_WAY:'bitmap'):'';
  /* Safari on a Mac, and on an iPad that asks for desktop pages: the Safari's version. A WebKit web view on a Mac
     names none, and takes none. */
  if(/\bMacintosh\b/.test(s)&&/\bAppleWebKit\//.test(s)){m=/\bVersion\/(\d+)/.exec(s);return m&&Number(m[1])>=DECK_WEBKIT_MIN?DECK_WEBKIT_WAY:'';}
  return '';
}
/* (this page's: a suite or a lab on a loopback host may name it, __GPU_DECK_PATH__ 'bitmap', 'copy', 'patch' or
   'none') */
function deckPathNow(){
  try{const f=globalThis.__GPU_DECK_PATH__;if(typeof f==='string'&&loopbackHost()){if(f==='bitmap'||f==='copy'||f==='patch')return f;if(f==='none')return '';}}catch(_){}
  try{return deckPath(globalThis.navigator?.userAgent);}catch(_){return '';}
}
/* ---- THE UPPER DECK'S PATCH WAY (13 Dec 2026; the design: docs/specs/2026-12-11-match-renderer/webkit-deck.md) ----
   Why: on an iPhone 13 (390 x 844 at 3x, Safari, the phone round of 13 Dec 2026) the copy way cost 11 to 14 ms of
   page work after a frame against 1.7 ms for the same board with no deck, and the busy match ran 49 to 57 frames a
   second against 60. On every change of a deck layer, which on a busy board is every frame, the copy way draws the
   deck's pass into the stage canvas's buffer, copies that WHOLE buffer (1170 x 2532) into the deck's 2D canvas with a
   drawImage that waits for the graphics process, and draws the lower pass a second time. The deck exists only because
   page elements stand between the figures and the layers over them, and those elements cover a small part of the
   board. So on this way:
   - THE STAGE CANVAS DRAWS EVERY LAYER IN ONE PASS: the lower layers, the celebrations where they always were, then
     the deck's layers over them, each from a target of its own (every deck layer is isolated here, as each of
     today's page canvases is laid over the page on its own).
   - THE BOXES BETWEEN (DeckPatch.boxes) are read off the page on every rendered frame while a deck layer shows
     something: the box on screen of every element under the stage's root that paints (text of its own, a picture,
     a background, a border, a shadow, an outline, a painting ::before or ::after), a few pixels of room round it
     for its shadow, its stroke and the board's shake, in the stage's own device pixels measured from the ROOT's box
     (the stage canvas's own box moves with the shake). What an element is, is asked of its computed style once and
     kept (a few elements are asked again every frame in turn, so a class that changes what paints is seen within a
     few hundred milliseconds); an element not asked yet counts as one that paints, so a box too many, never one
     too few. An element that is not visible paints nothing of its own; one stacked over the deck's level, or under
     the stage canvas, is none of the deck's business; both are left out. A box inside another goes, and two that
     overlap become their union where the union holds no more pixels than the two together (a card's face, its
     picture and its frame are one box); two that only touch corners stay two, which costs the pixels they share
     read twice and never a picture: joined whatever the union held, the busy match's hundred boxes ran together
     into eight holding a third of the screen (cloud Chromium, 13 Dec 2026).
   - A PATCH is the part of a box the deck's draws can reach this frame: the union of the box's meetings with the
     draws' own boxes (Layer ops, a pixel of room). The patches are packed into the STRIP, a render target as tall
     as the frame needs (THE STRIP'S SIZE, below), each deck layer's target is laid into each patch it meets as the
     scene lays it (the same quad under a scissor, moved so the patch's corner lands on its slot), the strip is read
     with ONE readPixels, and each patch goes to the deck's 2D canvas by putImageData (premultiplied to straight
     alpha through a table: c = round(255 p / a), which the browser's own round(c a / 255) turns back into p). The
     stage's one pass then lays the deck's layers everywhere but inside the patches (THE PATCHES LEFT OUT,
     Stage._deckPieces; until 13 Dec 2026 they were cleared out of the layers' targets, a pass a layer, and every
     such target was made again whenever the patches were): inside a patch the stage shows the lower layers alone,
     the page's element
     stands over them, and the deck's canvas over it: today's stack. Measured against the copy way on the same held
     frames of the lab's matches (13 Dec 2026, cloud Chromium at 3x and 2x): outside the patches at most 1 to 2
     levels on about one pixel in two thousand (each deck layer is laid over the lower ones from its own target,
     where the copy way blends them in one buffer first: the same sum, rounded at another point); inside a patch
     the same to the bit, but for a pixel brighter than its alpha (2 to 76 of them a frame, up to 28 levels), which
     straight alpha cannot hold and putImageData so darkens to its alpha. On the foundation suite's deck scene the
     patch page is the copy page's picture to the bit, in Chromium and in WebKit.
   - A frame in which no deck draw meets a box reads nothing; a frame where nothing of the deck changed and the
     patches are the same keeps what the targets and the deck's canvas hold. The boxes are read only on a frame
     the stage renders: an element that moves while no layer changes keeps the last frame's patches until one does.
   - A frame this way cannot serve (a deck layer not laid one to one, patches past the strip's size, more boxes than
     the list holds, nothing shown under the deck) takes the copy way as it always was (deck.fulls counts them), and
     the next patch frame clears the deck's canvas whole first.
   - A throw anywhere in a patch frame's own work is one fault ('deck_patch ...'), and the page's deck is the copy
     way from then on (deck.dropped): never the Surface given up for it.
   The phone round prices it (deckInfo: reads, patches, patchPx, stripBytes, fulls, dropped) against the copy way on
   the same build (DECK_WEBKIT_WAY). No look changes, no second context, no new download; the memory it adds is the
   strip and the targets of the deck layers that were not isolated before (Textures._targets counts both). */
/* THE STRIP'S SIZE (13 Dec 2026, after the lab's matches at an iPhone 13's size: with 2 MiB for the strip whatever
   the screen, 8 frames in a hundred of the busy match and 38 of the worst one took the copy way, each a whole
   buffer copied where the phone has 16.7 ms a frame, and the first of them makes WebKit keep a copy of the stage
   canvas's buffer for good. A wash over the whole board reaches every box between, 0.8 to 1.7 million pixels of
   the screen's 2.96): the strip may hold DECK_STRIP_SHARE of the stage's own pixels, DECK_STRIP_PX at least. It is
   the stage's width on the grid of 64 and as tall as the frame needs on a grid of DECK_STRIP_ROWS rows, so a burst
   that grows makes it again a few times and not every frame, and every DECK_STRIP_SLACK renders of this way it
   comes down to the tallest need among them (a render that reads nothing needs none of it, and a strip none of
   them needed goes: the final review's read of 13 Dec 2026 found it at 6.9 MB on a quiet board 97 reads after the
   board's first frames; asked to wait until every one of them needed half of it or less, it never came down in
   the busy match, where one frame in sixty needs more). The read is of the rows and the columns the
   patches use. A patch of more than DECK_PATCH_ROWS rows is cut into as many of that height: a board's first
   frames have one a stage's column tall (363 x 1986 at 3x: the links' own drawings are still on the page then),
   which alone on a shelf of the strip's width passed the bound, so every board began with three to eight frames
   the copy way. */
const DECK_STRIP_PX=524288;
const DECK_STRIP_SHARE=0.7;
const DECK_STRIP_SLACK=120;
const DECK_PATCH_ROWS=512,DECK_STRIP_ROWS=128;
/* a box's room in CSS px, the most the board's shake adds to it, the elements asked again a frame and the new ones
   asked at once, the most boxes and patches the lists hold, and the reads between two rounds asked faster
   (DeckPatch.hurry) */
const DECK_BOX_PAD=2,DECK_BOX_SHAKE=6,DECK_BOX_SLICE=12,DECK_BOX_NEW=32,DECK_BOXES_MAX=384,DECK_PATCHES_MAX=192,DECK_HURRY_READS=240;
const DECK_REPLACED=new Set(['img','svg','canvas','video','picture','input','textarea','select','iframe','object','embed','meter','progress']);
/* (an element that is never a box: the stage's own canvases, a canvas the Surface holds, what an svg holds) */
const DECK_PAD0=Object.freeze([0,0,0,0]);
const DECK_NO_BOX=Object.freeze({paint:false,pad:DECK_PAD0,before:null,after:null,top:null,flex:false,w:0,h:0,gone:false});
let DECK_STRAIGHT=null;
/* premultiplied to straight alpha, by alpha and level: T[a << 8 | p] = round(255 p / a) */
function deckStraight(){
  if(DECK_STRAIGHT)return DECK_STRAIGHT;
  const T=new Uint8Array(65536);
  for(let a=1;a<256;a++)for(let p=0;p<256;p++)T[(a<<8)|p]=p>=a?255:Math.round(p*255/a);
  return DECK_STRAIGHT=T;
}
/* Whether a computed style makes a stacking context without a z-index (the final review, 13 Dec 2026: such an
   element sorts at the root's level 0 with all it holds, whatever z a descendant has inside it; taken for no
   context, a descendant's z over the deck's would drop its box, and the deck's light would be lost under it).
   A yes too many only costs a box: the deck's canvas is in the page's stack either way, so what it shows inside a
   box that need not have been one is what the stage would have shown there. So the rule leans to yes: the second
   group is the review's list of what the first missed in both engines (a context for as long as an animation of
   el runs, whatever its values are, a style cannot say: any animation the element has counts; el is optional). */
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
/* a computed colour that paints nothing */
function deckClearColour(c){return !c||c==='transparent'||/^rgba\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*0\s*\)$/.test(c)||/\/\s*0\s*\)$/.test(c);}
/* how far a computed shadow list reaches past its box, in CSS px (the larger offset, the blur and the spread; an
   inset shadow paints inside the box and reaches nowhere) */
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
/* THE BOXES' ROOM SIDE BY SIDE (14 Dec 2026, THE MARKS IN THE SCENE's second step): the room a shadow list asks on each
   side of its box, [top, right, bottom, left] in CSS px: a shadow thrown down asks less above its box than below. The
   rule of deckReach (the offset, the blur once, the spread) on each side alone: blur + spread + the offset away from
   that side, never less than 0. (The hand's cards throw theirs 3.6 px down with 7.2 px of blur and -1.4 px of spread:
   2.2 px above them where deckReach gave 10.8, which put a deck patch on every frame of the lab's busy match where
   a stage's air canvas ends 11 px over the hand.) */
/* THE READ ONLY WHERE A PATCH CHANGED (14 Dec 2026, THE MARKS IN THE SCENE's second step): a deck layer as a bit, by
   its place from the deck's first layer (the 32nd and after share the last bit). A frame reads the strip again only
   where a deck layer that changed has a draw in one of its patches or had one in the last read's (or the patches,
   the canvas or a layer's way are not what the last read was made from): in the lab's busy match the effects'
   canvas changed on every frame, and every frame read again patches that only a still curtain reached. */
const deckBit=(i,from)=>(i-from>=31?0x80000000:1<<(i-from))>>>0;
/* THE READ ONLY WHERE A PATCH'S DRAWS CHANGED (14 Dec 2026, after the phone round's cloud check at an iPhone XR's
   size): a layer counts as changed when anything on it is recorded again, and a won stage's curtain is one picture
   over the whole stage on its air layer, whose bottom row lies a few pixels into a playable hand card's glow: every
   redraw of anything else in that stage's air read the strip again for a patch whose pixels had not moved. So the
   plan also keeps a print of the draws that meet a box, in their order: the stage's size and scale; each draw's
   layer, the layer's size and place; the draw's numbers (kind, transform, rectangles, alpha, colour, composite,
   smoothing and the level the browser kept, bounds); its picture (which object, its size, and the version a Surface
   canvas carries) and its clip (its shape and rectangle). The same print and the same patches are the same pixels
   in every patch: a patch lies inside its box, and only the draws that meet a box reach it. A draw the print cannot
   vouch for (a path, text, the escape hatch's, a gradient, a paint, a file picture, an image element, a canvas with
   no version) keeps its layer's bit, and its layer's change reads again as before. Lab (Chromium on SwiftShader,
   deck forced 'patch', busy match, the board's marks in the scene; both rules counted in the same run): reads
   132 -> 97 and 136 -> 91 at 414 x 896 at 2x, 101 -> 50 at 390 x 844 at 3x; with today's marks under the effects
   it reads about as before (877 -> 863). Every read it left out was made anyway in a check run and put on the deck's
   canvas: the same pixels in every patch, Chromium 55 of 55, WebKit 34 of 34 (of the reads it made with the same
   patches, 30 of 40 and 21 of 31 changed pixels). */
const DECK_IDS=new WeakMap();let deckIdNext=1;
function deckId(o){
  if(o===null||o===undefined)return 0;
  if(typeof o!=='object'&&typeof o!=='function')return -1;
  let v=DECK_IDS.get(o);if(v===undefined){v=deckIdNext++;DECK_IDS.set(o,v);}
  return v;
}
const DECK_F=new Float64Array(1),DECK_U=new Uint32Array(DECK_F.buffer);
/* (two 32-bit prints of one double: FNV-1a over its two halves, and a second multiplier) */
function deckMix(P,x){
  DECK_F[0]=x;const a=DECK_U[0],b=DECK_U[1];
  P[0]=Math.imul(Math.imul(P[0]^a,0x01000193)^b,0x01000193)>>>0;
  P[1]=Math.imul(Math.imul(P[1]^b,0x5bd1e995)^a,0x5bd1e995)>>>0;
}
/* (a picture the print can vouch for: a Surface canvas by its version, a bitmap, whose pixels never change (its size
   is in the print: a closed one has none); -1 for one it cannot: a file picture, whose texture is the stand-in's until
   the sheet is in and may be one of the store's level copies only from a later frame on, an image element, whose
   source can be set again, a canvas with no version) */
function deckPicVersion(img){
  if(!img)return -1;
  const v=OFFSCREEN_VERSION.get(img);
  if(v!==undefined)return v;
  if(typeof ImageBitmap!=='undefined'&&img instanceof ImageBitmap)return 0;
  return -1;
}
/* (an element held at no opacity: its opacity 0, no transition on its opacity, no animation running on it) */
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
    /* THE BOXES BETWEEN: the root they were read under and its elements (a live list, in page order), what each
       element is, the elements still to ask, the round's place; the boxes as read (raw) and as they were at the
       last read, and the disjoint list made of them (box), its count and pixels; all: more than the list holds */
    this.root=null;this.list=null;this.kinds=new WeakMap();this.todo=[];this.at=0;this.rootFlex=false;this.asked=false;
    this.raw=new Int32Array(4*DECK_BOXES_MAX);this.rawN=0;this.was=new Int32Array(4*DECK_BOXES_MAX);this.wasN=-1;
    this.box=new Int32Array(4*DECK_BOXES_MAX);this.boxN=0;this.boxPx=0;this.all=false;
    this.shakeUntil=0;this.shakePx=0;
    /* THE FRAME'S PATCHES: their rectangles on the stage (device pixels), their slots on the strip, the order they
       were packed in, their count and pixels, the first deck layer; built: the rectangles the deck's canvas holds,
       which the stage's pass leaves out of the deck's layers; the deck draws' boxes */
    this.rect=new Int32Array(4*DECK_PATCHES_MAX);this.slot=new Int32Array(2*DECK_PATCHES_MAX);this.order=new Int32Array(DECK_PATCHES_MAX);
    this.n=0;this.px=0;this.from=0;
    this.built=new Int32Array(4*DECK_PATCHES_MAX);this.builtN=0;
    this.ops=new Float64Array(4*256);this.opN=0;
    /* (THE READ ONLY WHERE A PATCH CHANGED: each deck draw's layer as a bit (deckBit), the deck layers this frame's
       patches hold draws of, and those the last read's patches held) */
    this.opBit=new Uint32Array(256);this.mask=0;this.readMask=0;
    /* (THE READ ONLY WHERE A PATCH'S DRAWS CHANGED: each deck draw's layer and place in it, whether it meets a box,
       this frame's print and the deck layers whose draws in a box it cannot vouch for, and the last read's) */
    this.opL=new Int32Array(256);this.opQ=new Int32Array(256);this.opMeet=new Uint8Array(256);
    this.print=new Uint32Array(2);this.readPrint=new Uint32Array(2);this.vec=0;this.readVec=0;
    /* THE STRIP: its target and the scene that draws it, its width, the rows this frame uses and the rows it needs
       on its grid of 16; the bytes read and the straight-alpha bytes handed to the deck's canvas */
    this.rt=null;this.root3=null;this.stripW=0;this.usedH=0;this.needH=0;
    this.px8=null;this.px32=null;this.out8=null;this.out32=null;
    /* (THE STRIP'S SIZE: the most pixels it may hold on this stage, the columns this frame's patches use, and the
       renders since it was last sized with the tallest need among them; outAt: where each
       patch's straight-alpha pixels begin) */
    this.cap=DECK_STRIP_PX;this.readW=0;this.slackN=0;this.slackMost=0;
    this.outAt=new Int32Array(DECK_PATCHES_MAX+1);
    /* THE LATE READ: whether this page reads late; its pixel buffer on the context and the bytes it holds; pend: a
       read is out, with the patches it was made of (pendN 0: a frame that had none, the canvas to be cleared), their
       slots and the columns and rows read; fresh: the deck's layers or their targets are not what the last read was
       made from (set by the frame, Stage._render) */
    this.late=false;this.pbo=null;this.pboBytes=0;this.pend=false;this.pendN=0;this.pendW=0;this.pendH=0;
    this.pendRect=new Int32Array(4*DECK_PATCHES_MAX);this.pendSlot=new Int32Array(2*DECK_PATCHES_MAX);this.fresh=true;
    /* stale: what the deck's canvas holds is to be made again (a new size, a context that came back); whole: it holds a
       whole buffer of the copy way; last: the way of the last frame that drew (1 patch, 2 copy) */
    this.stale=true;this.whole=false;this.last=0;
    /* why the last plan sent its frame the copy way: 'layer' (a deck layer not laid one to one), 'boxes' (more than
       the list holds), 'patches' (the same of patches), 'px' (their pixels past the strip's), 'strip' (they do not
       pack into it), 'bare' (nothing shown under the deck); '' where it did not. hurry: the elements still to ask
       again at eight times the pace, one round of them after a frame the boxes sent the copy way, and no more
       often than every DECK_HURRY_READS reads (reads counts them, hurriedAt is the last round's) */
    this.why='';this.hurry=0;this.reads=0;this.hurriedAt=-DECK_HURRY_READS;
  }
  /* (a plan the boxes or the patches sent the copy way, and why) */
  _full(why){
    this.why=why;
    if(this.reads-this.hurriedAt>=DECK_HURRY_READS){this.hurriedAt=this.reads;this.hurry=this.list?this.list.length:0;}
    return false;
  }
  /* The board's shake (GpuSurface.animate: the same keyframes move the stage canvas and the deck's): for as long as
     it runs, every box has its reach more room, since the page's elements stay where they are. */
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
  /* What an element is (THE BOXES BETWEEN), from its computed style; pk, its parent's answer (null under the root).
     paint: its own box is a box; pad: the room its shadow, outline and stroke ask, CSS px; before, after: a painting
     pseudo-element placed absolutely inside it, [left, top, width, height, room] from its padding box; top: the
     stacking level of its outermost ancestor (or itself) that the root's own stacking sorts, null for none; flex: its
     children take a level without a position; w, h: the element's layout size the pseudo-elements were asked at. */
  _kind(el,pk){
    const st=this.stage;
    if(el===st.canvas||el===st.deck?.el||el.__hrLayer||el.ownerSVGElement)return DECK_NO_BOX;
    let cs=null;
    try{cs=getComputedStyle(el);}catch(_){cs=null;}
    const up=pk?pk.top:null;
    if(!cs)return {paint:true,pad:DECK_PAD0,before:null,after:null,top:up,flex:false,w:0,h:0,gone:false};
    const tag=el.localName;
    /* (an element that is not visible paints nothing of its own: the links' and the amps' drawings while the scene
       draws them, a card's art under its figure. What it holds is asked by itself, visibility being each element's own;
       an element at no opacity stays a box, since a fade in starts there; but one held at no opacity, with no fade on
       its opacity and nothing running on it, paints nothing, and nothing it holds does either (gone): the park board's
       score rows, kept see-through for the accessibility tree (rivals.css, THE SCORES IN THE MIDDLE), which stood
       under the effects as boxes on most frames of the lab's busy match, 14 Dec 2026. A fade that starts later is a
       change of style like any other, asked again in its turn.) */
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
      /* (a pseudo-element with no box of its own to ask: its element's box holds it) */
      if(box){if(q)after=box;else before=box;}else{paint=true;for(let i=0;i<4;i++)if(reach[i]>pad[i])pad[i]=reach[i];}
    }
    const zi=cs.zIndex,own=zi!=='auto'&&(cs.position!=='static'||(pk?pk.flex:this.rootFlex))?parseInt(zi,10):NaN;
    const has=before!==null||after!==null;
    /* (top: the level the root sorts it at: its parent's where that has one; else its own z; else 0 where it makes a
       stacking context without one, deckContext) */
    return {paint,pad,before,after,top:up!==null?up:Number.isFinite(own)?own:deckContext(cs,el)?0:null,flex:/flex|grid/.test(cs.display),w:has?el.offsetWidth:0,h:has?el.offsetHeight:0,gone};
  }
  _ask(el,root){
    const p=el.parentNode,pk=p===root?null:this.kinds.get(p)||null;
    const kd=this._kind(el,pk);
    this.kinds.set(el,kd);
    return kd;
  }
  /* THE BOXES BETWEEN, read now for surface (the stage's active one), whose deck starts at its deckZ. */
  boxes(surface,now){
    const st=this.stage,root=st.canvas?st.canvas.parentNode:null,R=this.raw;
    this.all=false;
    if(!root||root.nodeType!==1||!(st.devW>0&&st.devH>0)){this.rawN=0;this.boxN=0;this.boxPx=0;this.wasN=-1;return;}
    if(root!==this.root){
      this.root=root;this.list=root.getElementsByTagName('*');this.kinds=new WeakMap();this.todo.length=0;this.at=0;this.wasN=-1;this.asked=false;
      try{this.rootFlex=/flex|grid/.test(getComputedStyle(root).display);}catch(_){this.rootFlex=false;}
    }
    const L=this.list,n=L.length,K=this.kinds,k=st.dpr||1,z=surface.zoom>0?surface.zoom:1,deckZ=surface.deckZ,W=st.devW,H=st.devH;
    /* the stage canvas's corner in layout, as _measure reads it: the root's padding box, which no shake moves */
    let cx=0,cy=0;
    if(surface.rootBox){const rr=root.getBoundingClientRect();cx=rr.left+((root.clientLeft||0)-(root.scrollLeft||0))*z;cy=rr.top+((root.clientTop||0)-(root.scrollTop||0))*z;}
    else{const cr=st.canvas.getBoundingClientRect();cx=cr.left;cy=cr.top;}
    /* (the first read under a root asks every element at once; after it, DECK_BOX_NEW new ones a frame) */
    const f=k/z,room=DECK_BOX_PAD+(now<this.shakeUntil?this.shakePx:0),first=!this.asked;
    let rn=0,fresh=DECK_BOX_NEW;
    for(let i=0;i<n;i++){
      const el=L[i];
      let kd=K.get(el);
      if(kd===undefined){
        if(first||fresh>0){fresh--;kd=this._ask(el,root);}
        else{
          /* (not asked yet: a box, and asked on one of the next frames) */
          const p=el.parentNode,pk=p===root?null:K.get(p)||null;
          kd=el===st.canvas||el===st.deck?.el||el.__hrLayer||el.ownerSVGElement?DECK_NO_BOX:{paint:true,pad:DECK_PAD0,before:null,after:null,top:pk?pk.top:null,flex:false,w:0,h:0,gone:false};
          K.set(el,kd);if(kd!==DECK_NO_BOX)this.todo.push(el);
        }
      }
      if(kd===DECK_NO_BOX||kd.top!==null&&(kd.top>deckZ||kd.top<-1))continue;
      if(!kd.paint&&!kd.before&&!kd.after)continue;
      /* (a pseudo-element's place was asked at its element's size, which a tile changes as acts come and go: at
         another size it is asked again now, or its box stands where the bar was: the effects under a Show Time bar
         for as long as its tile moved, the lab's busy match, 13 Dec 2026) */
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
        /* (the element's own scale on screen, the root's zoom and a pop of its own: its box over its layout size) */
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
    /* asked again in turn: the elements left waiting first, then the round. After a frame the boxes sent the copy
       way, one round goes at eight times the pace: an answer gone stale is put right in a few frames, not a few
       hundred milliseconds of copies; and one round every few seconds at most, since a board that keeps asking for
       the copy way with fresh answers would pay the asking on every frame as well (12 elements cost 0.4 ms a frame
       in the cloud's Chromium, 96 cost 3: the lab's worst match, 13 Dec 2026) */
    this.reads++;
    let turn=DECK_BOX_SLICE;
    if(this.hurry>0){turn=8*DECK_BOX_SLICE;this.hurry-=turn;}
    while(turn>0&&this.todo.length){const el=this.todo.pop();if(el.isConnected&&root.contains(el)){this._ask(el,root);turn--;}}
    for(;turn>0&&n>0;turn--){if(this.at>=n)this.at=0;const el=L[this.at++];if(el)this._ask(el,root);}
    if(this.all){this.wasN=-1;this.boxN=0;this.boxPx=0;return;}
    /* the same boxes as at the last read: the same list */
    const Wb=this.was;
    let same=rn===this.wasN;
    if(same)for(let i=4*rn-1;i>=0;i--)if(R[i]!==Wb[i]){same=false;break;}
    if(same)return;
    Wb.set(R.subarray(0,4*rn));this.wasN=rn;
    /* a box inside another goes with it, and two that overlap become their union where it holds no more pixels than
       the two together, until no two do */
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
  /* THE FRAME'S PATCHES for the stage's layers from the first deck layer on: true where the frame can go the patch
     way (then n, rect, slot and the strip's size are this frame's); false sends it the copy way. */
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
      /* (THE STRIP'S SIZE: a tall patch cut) */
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
  /* (THE READ ONLY WHERE A PATCH'S DRAWS CHANGED: this frame's print of the draws that meet a box, and the layers of
     those it cannot vouch for) */
  _print(layers,on){
    const P=this.print,OM=this.opMeet,OL=this.opL,OQ=this.opQ,OB=this.opBit,st=this.stage;
    /* (the stage's size and scale: the adaptive steps draw the scene at a lower density) */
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
      /* (a clip by its shape: a path's mask is the layer's one object for that shape, made again the same (makeMask);
         a polygon by its own print, clipHash) */
      if(c){deckMix(P,c.mask?deckId(c):clipHash(c));deckMix(P,c.x0);deckMix(P,c.y0);deckMix(P,c.x1);deckMix(P,c.y1);}else deckMix(P,-1);
    }
  }
  /* The patches on the strip: shelves, the tallest patch first, at the strip's one width (the stage's own on the
     grid of 64: no patch is wider, and a strip of one width is made again only when it must grow or may come down);
     false where they need more rows than THE STRIP'S SIZE allows. (Tried on the lab's two matches' own patches, 13
     Dec 2026: a narrower strip for a frame of few patches read a fifth fewer pixels in the busy match and a twelfth
     in the worst at half as many rows again: not done.) */
  _pack(){
    const n=this.n,R=this.rect,S=this.slot,I=this.order,st=this.stage;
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
    let x=0,y=0,row=0,most=0;
    for(let q=0;q<n;q++){
      const i=I[q],w=R[4*i+2]-R[4*i],h=R[4*i+3]-R[4*i+1];
      if(x+w>W){y+=row;x=0;row=0;}
      S[2*i]=x;S[2*i+1]=y;x+=w;if(x>most)most=x;if(h>row)row=h;
    }
    const used=y+row,need=Math.ceil(used/16)*16;
    if(W*need>this.cap)return false;
    this.stripW=W;this.readW=most;this.usedH=used;this.needH=need;
    return true;
  }
  /* whether this frame's patches are the ones built */
  same(){
    if(this.n!==this.builtN)return false;
    const R=this.rect,B=this.built;
    for(let i=4*this.n-1;i>=0;i--)if(R[i]!==B[i])return false;
    return true;
  }
  stripBytes(){const t=this.rt;return (t?t.source.pixelWidth*t.source.pixelHeight*4:0)+this.pboBytes;}
  /* (THE LATE READ's buffer given back, unless a read is out in it; the next read makes it again, the strip's size) */
  bufFree(){
    if(!this.pbo||this.pend)return;
    const q=this.pbo;this.pbo=null;this.pboBytes=0;
    try{this.stage.gl.deleteBuffer(q);}catch(_){}
  }
  /* (the lobby: the strip goes, and the board's root with what was asked of its elements, so no board is kept alive
     by the next one's deck; what the deck's canvas held went with its size) */
  empty(){
    const t=this.rt;
    if(t){this.rt=null;this.stage.unbind?.(t.source);try{t.destroy(true);}catch(_){}}
    this.builtN=0;this.n=0;this.whole=false;this.stale=true;this.last=0;this.wasN=-1;this.pend=false;
    this.bufFree();
    this.root=null;this.list=null;this.kinds=new WeakMap();this.todo.length=0;this.at=0;this.asked=false;this.rawN=0;this.boxN=0;this.boxPx=0;
  }
}
/* (THE PART OF AN ISOLATED LAYER THAT HOLDS SOMETHING, Layer.isoCells: a suite or a lab on a loopback host may turn it
   off, __GPU_ISO_CELLS__ false, to lay every isolated layer whole, as before the rule; a parity run compares the
   two frames to the bit. Stage.isoCellsOk holds it.) */
function isoCellsNow(){
  try{return !(globalThis.__GPU_ISO_CELLS__===false&&loopbackHost());}catch(_){return true;}
}
/* (THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: where a build takes the rule. ISO_PACK, alone on its line:
   true, every engine. It first shipped as 'patch', on only where the page's deck goes the patch way (Apple's
   WebKit from Safari 17, deckPath), where the lab priced it (the busy board of a GPU-bound iPhone, 13% less
   graphics time a frame, level in the worst-case match), and off elsewhere until a phone round priced its draws
   and its build work on the page's thread (Integration, 13 Dec 2026). The tuning round of 14 Dec 2026 did, master
   as built against this line true, on Chrome: the Redmi Note 11's (Adreno 610) busy match 51.7 and 50.8 frames a
   second against 47.1 and 46.7, its slowest second 36 and 40 against 30 and 35, 3 to 5 MB less graphics memory
   and less page work after a frame (2.2 ms against 2.5); the Galaxy A50's (Mali-G72) worst case 33.7 against
   32.9, its page work 12.4 ms against 14.9; the Redmi's worst case, one run each, 47.4 against 50.0, inside that
   phone's spread. 'patch': the deck's patch way alone; false: none: a phone check's second folder is this file
   with another of the three, since a phone's page is no loopback host. A suite or a lab on a loopback host may
   turn it either way, __GPU_ISO_PACK__ false (every layer that composites is isolated whole, as before the rule;
   a lab compares the two frames and prices the two counts) or true. Stage.isoPackOk holds the answer, taken at the
   stage's start with its deck's way.) */
const ISO_PACK=true;
/* THE STILL BOTTOM OF THE BOARD, KEPT (14 Dec 2026, the Android phones' busy match). A lower pass draws every lower
   layer again though most frames only a few of them changed, and the board's bottom layers do not change at all in
   steady play: the ground (a screen of its own draws) and the two scenery strips over it (laid from their targets,
   0.4 of a screen) were 1.4 screens of fill every lower pass, 77% of the renders, for a picture that was the same
   picture. So the leading run of lower layers that have each been drawn unchanged for BOTTOM_STILL lower passes is
   drawn once into a target the size of the stage's buffer, over the pass's own clear, and a lower pass then starts
   from that target: one quad, the copy program, nearest, blending off (the target holds the pass from its clear on,
   so it replaces what is there), and the layers above it as always. By the phones' own rows (fillcost: a screen of
   the no-clip program 3.37 ms on the Redmi Note 11 and 2.60 on the Galaxy A50, a bare one 1.92) that is about 2.2 and
   1.5 ms a lower pass.
   The same bytes, by construction: the target's pass is the lower pass's own first draws, in the same order with
   the same uniforms, blend states and scissors, into a buffer of the same size and kind, and through the same
   projection: the engine flips a texture's projection against the screen's, and `flipY` on that one pass turns it
   back (RenderTargetSystem.bind: the screen's matrix exactly when the target has the screen's pixel size and
   resolution, which is asked before a bottom is kept), so every vertex lands where it lands on the screen, every
   fragment is the screen's own and the blends are the same blends from the same clear. The lay copies a texel to
   the pixel it was drawn at (nearest, half a texel from any edge, the colour 1.0, no blend): a byte is a byte.
   What makes the kept picture old: a layer of it built again or placed anew (Layer.stamp: every build and every
   change of place, visibility, opacity or level), another layer in its run or another order, the stage's size, its
   background or its scale, a context that came back, anything that marks the whole stage (Stage.dirty) and a
   render that was asked to draw everything (force: the fixtures' and the readers' renders never take a kept
   picture), after which the run waits its passes again. A layer that changes is at once drawn as before; the
   picture is made again only when its run has been still BOTTOM_STILL passes, and is made longer only for layers
   still BOTTOM_GROW passes (a layer that plays for a moment and rests is not chased). The making costs a frame the
   lay it adds, so a picture that went old before it was laid BOTTOM_PAYS times doubles the wait of the next (to
   BOTTOM_NEED_MAX passes at most), and one that lived sets it back: a layer that changes every few passes is left
   alone. Kept only where the run's own fill is at least BOTTOM_MIN screens (the lay is one), never under D17's
   scale and not for a knockout's pass. One target of the stage's size is its price (9 MB at 1080 x 2111), counted
   with the stage's targets, given back with the Surface.
   BOTTOM_KEEP: 'bitmap', where the page's deck goes the bitmap way (Chromium: the Android phones, which are short
   by what their GPU fills; an iPhone, which is not, keeps its 12 MB); true: every engine; false: none. A suite or a
   lab on a loopback host may turn it either way, __GPU_BOTTOM__ true or false; MR._test.bottomForce('off') stops
   it on a live stage. Stage.bottomOk holds the answer, taken at the stage's start with its deck's way. */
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
/* (A VARIANT'S UNIFORMS ONCE A LAYER, Stage._batches: a suite or a lab on a loopback host may turn it off,
   __GPU_SYNC_ONCE__ false, so every batch takes the engine's whole bind, as before the rule; a parity run compares the
   two frames to the bit. Stage.syncOnce holds it.) */
function syncOnceNow(){
  try{return !(globalThis.__GPU_SYNC_ONCE__===false&&loopbackHost());}catch(_){return true;}
}
/* (KEPT FROM A SHAPE'S THIRD SIGHT, bandsOf: a suite or a lab on a loopback host may turn it off, so the two ways
   are drawn and compared to the bit. Stage.bandOnce holds it.) */
function bandOnceNow(){
  try{return !(globalThis.__GPU_BAND_ONCE__===false&&loopbackHost());}catch(_){return true;}
}
/* (THE PATCHES LEFT OUT, AS ONE MESH, Stage._pkLayMesh: a suite or a lab on a loopback host may turn it off, so the
   lay of one mesh and the lay under a scissor a piece are drawn and compared to the bit. Stage.layMesh holds it.) */
function layMeshNow(){
  try{return !(globalThis.__GPU_LAY_MESH__===false&&loopbackHost());}catch(_){return true;}
}
/* (A PROGRAM THE DEVICE REFUSED, Stage._linked: the fault that names it, and where it was read, the driver's own words
   (Stage._said: A PROGRAM THE DEVICE REFUSED, SAID ANOTHER WAY)) */
function programRefused(name,said){const e=new Error('program_refused: '+name+(said?' ('+said+')':''));e.code='program_refused';return e;}
/* (A PICTURE HELD BY THE PARTS DRAWN, Textures.part: a suite or a lab on a loopback host may turn it off,
   __GPU_BY_PARTS__ false, so every picture a module hands a draw is held whole, as before the rule; a parity run
   compares the two. Stage.byPartsOk holds it.) */
function byPartsNow(){
  try{return !(globalThis.__GPU_BY_PARTS__===false&&loopbackHost());}catch(_){return true;}
}
/* (AN ISOLATED LAYER'S TARGET, ITS SIZE: a lab on a loopback host may ask for the ladder, __GPU_ISO_LADDER__ true, to
   price fewer targets made against larger ones held. Stage.isoLadder holds it.) */
function isoLadderNow(){
  try{return globalThis.__GPU_ISO_LADDER__===true&&loopbackHost();}catch(_){return false;}
}
const FRAME_MS=1000/60;
const PACE_TOLERANCE_MS=2;
/* (THE DISPLAY'S OWN PACE: how far a slot follows the frame that took it, pace) */
const PACE_LOCK=.25;
/* THE WRITER'S FRAMES ALONE (Stage.invalidate): a writer that presented within WRITER_HOLD_GAPS of its last interval
   between presents (WRITER_HOLD_MIN_MS to WRITER_HOLD_MAX_MS) still draws the stage; past that the stage's own frames
   take over */
const WRITER_HOLD_GAPS=1.5,WRITER_HOLD_MIN_MS=100,WRITER_HOLD_MAX_MS=1000;
/* a root's scale on screen nearer 1 than this is taken as 1 (_measure): at most 0.05 px over the HUD's 50 */
const ZOOM_EPS=1e-3;
/* THE BOARD WHILE THE GRAPHICS ARE AWAY (Stage._lost): how long a lost context is waited for with the page in view
   before the board goes to today's canvases, and how long the board is held back, at most, for the pictures coming
   back after the context did */
const LOST_WAIT_MS=10000,BACK_WAIT_MS=6000;
/* the lab's frame intervals: whole milliseconds, the last bin holding every longer one */
const GAP_BINS=250;
/* The 60 cap on a faster display (D7): run a frame when the time reaches the next slot, less a little for the
   display's own jitter; a late frame moves the slots on instead of running a burst to catch up. At 120 Hz every other
   refresh runs, at 90 Hz two of three.
   THE DISPLAY'S OWN PACE (2026-12-14; the owner: "let's unlock the frame rate and let it go higher than 60"; rivals.js
   has the rule, above Match.noteVsync, and rivals-route-park.js the board's clock): the match's frame writer hands
   the stage the frame period its board is drawn at (Stage.present(T): the screen's own, 8.3 ms at 120 Hz, where the
   page earned it, or a whole number of the screen's frames), and the stage's own frames (a celebration at a match's
   end, the show lights, its tasks on a still board) keep that period, T, in place of the sixtieth: a slot follows the
   frame that took it (PACE_LOCK of the way), so the slots never slip against a screen that is not exactly 120.00 Hz.
   With none handed (T 0: today's cap, the server's 60, a cap with no whole step at 60) the sixtieths, exactly as before. */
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
/* Coverage, exactly: the area of the fragment's pixel inside the half plane of an edge whose line is d layer pixels
   from the pixel's centre (d > 0: the centre is inside) and whose unit normal has components a >= b (so the pixel spans
   a + b across the edge); a strip between two parallel edges covers area(d0) + area(d1) - 1; the two strips of a draw
   and the two of its rectangle clip multiply, which is exact along the axes. */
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
/* V_EDGESUM's head: its table read at full precision (EDGESUM_MAX's note) */
const EDGESUM_HEAD=FRAGMENT_HEAD.replace('uniform sampler2D uTexture;','uniform highp sampler2D uTexture;');
/* THE INSIDE OF A DRAW, ANSWERED AT ONCE (14 Dec 2026, the Android phones' busy match: their frame rate fell with
   every sum added to a pixel, the show lights' 14 to 21%, and rose with every pixel left out, the cells rule's 4 fps
   on the Redmi; a render shades about 2.2 screens of pictures, and every pixel of each ran both strips' four area()
   calls, eight with a clip, each with its divisions, to learn that it is inside). A pixel whose centre is a whole
   pixel or more inside all four of a draw's edges is asked first: n is the smaller of each strip's two distances,
   the very numbers strip() hands area(), and a slope is a byte's share of 1 (packSlopes: the larger and the smaller
   part of a unit normal, their sum at most 1.42), so with d at least 1.0, d + 0.5 * (a + b) is at least a + b before
   rounding and so after it (rounding keeps order, and a + b is a number of the precision), over 0.0, and area()
   gives its second answer, 1.0; both areas of both strips 1.0, each strip 1.0 + 1.0 - 1.0, their product 1.0. So
   edges() answers 1.0 with none of it computed, in any precision, and a pixel within a pixel of an edge, outside it,
   or of numbers that are no numbers, takes the sums as before (up to half a pixel more of them than need to: the
   step is the constant 1.0, not each draw's own 0.5 * (a + b), so no slope is read to ask). clips() likewise for
   the rectangle clip (a draw with no clip: NO_EDGE and twice it, inside at once). No new program: nothing more to
   compile or warm, no batch broken (the texture-only program of 12 Dec asked a whole draw to be inside and found
   none on the board; this asks a pixel).
   INSIDE_FORCE (the suites): '' the programs as written, 'off' without the two lines, 'never' with them and a step
   no pixel reaches (1.0e30: the same programs in shape, every pixel taking the sums); read when the stage makes its
   programs. The foundation suite draws its scenes all three ways on both engines: as written against 'never' the
   bytes are the same everywhere (the answer given at once is the sums' own answer, measured), and against 'off' the
   same on Chromium, while WebKit's compiler, given a function with a branch in it, rounds the unchanged sums of some
   edge pixels the other way: one level on at most 20 of a picture's 103,709 lit pixels, the turned pictures' and
   the clips' half-covered pixels, 51 pixels in the 72 pictures (the same pixels whatever the wording of the branch:
   an early return, an if round the sums, a ?:). A phone's compiler may do either; what a pixel shows moves by a
   last bit at most (the fifth program's caveat). */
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
/* A small shape's coverage of a pixel from its edges, exactly. The script sums signed area along each row (covLine,
   covSpan, then covEnd's running sum): what that sum holds at a pixel is, for each edge, the share of the pixel right
   of the edge integrated over the rows of the pixel the edge spans, signed by the edge's direction. Along a straight
   edge that share is clamp(u, 0, 1) of a u linear in y, whose integral is closed (ramp: 0, u squared over 2, u less a
   half), so each edge is one step here, and the sum is made a byte as covEnd makes it (its size, held at 1 or folded
   for even-odd), so a pixel reads what the atlas would have held; the float sums differ from the script's in the last
   bits only, at most one level where a value sits on a byte's half. vUV: the fragment's centre in the shape's own
   pixels (its cell's corner at 0, 0); vClamp: where its edges start in the layer's table, how many (less than 0:
   even-odd), the cell's width plus 4096 times its height (a pixel outside the cell reads 0, as the atlas's gutter
   does), and one over the table's height. A sum whose edges all lie on one side of the pixel is 1 or 0 at once (so the
   size of a far edge's numbers never reaches the sum). Where the layer's pixels fall on the screen's one to one (a fragment's centre on a pixel's
   centre) that one pixel; elsewhere (a layer drawn larger or smaller) the four pixels round the centre, mixed as
   linear filtering mixes four texels of an atlas cell. */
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
/* The programs (V_PLAIN, V_MASK, V_SOLID, V_GRAD, V_EDGESUM), each a variant only the draws that ask for it run:
   - plain: a picture, or a solid rectangle, inside rectangle clips (Painter v1's one program, unchanged);
   - mask: a picture inside a clip of any shape, whose coverage it reads from the atlas at vClip.xy;
   - solid: a colour times coverage from the atlas at vUV (a shape, or a rectangle inside a clip of any shape);
   - grad: a gradient's colours (its row of the gradient atlas, read at how far along the gradient the fragment is:
     vClamp.x plus the length of vClamp.zw) times coverage from the atlas at vUV;
   - edgesum: a colour times a small shape's coverage, summed from its edges (FRAGMENT_EDGESUM);
   - noclip: plain, less the clip's factor: a draw with no clip, whose clips() is 1.0 (NOCLIP_FORCE);
   - copy: plain, less both factors: a kept target laid over the scene, whose quad has no edge and no clip, so its
     edges() and clips() are both 1.0 (LAY_FORCE). */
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
/* A PROGRAM THE DEVICE REFUSED, SAID ANOTHER WAY (15 Dec 2026). V813's evening: a Samsung Galaxy A12 (SM-A125F,
   PowerVR GE8320, Android 12) in Telegram's WebView refused the solid program ("program_refused: hr-painter-solid")
   after the plain and mask programs had linked, and its page drew today's canvases for its life; a Redmi 9A's GE8320 on
   the plain web links all seven. Its driver's reason went to the console alone (the engine writes it there), so nobody
   has it. What the driver is handed: the painter's programs carry no #version line, so PixiJS 8.23.0 hands them over as
   GLSL ES 1.00 behind its own defines (in as varying, texture as texture2D, finalColor as gl_FragColor), and the solid
   program is the first in the warm-up's order that reads none of one of the vertex program's outputs (vClamp) and the
   first that reads its picture at a varying as handed on, after the coverage sums. So a painter program a device
   refuses is said again before the stage gives anything up, a wording an idle step, the first that links kept for the
   page's life (a context given back links that one again):
   (1) the same text as GLSL ES 3.00 (#version 300 es: another path through the browser's translator and the driver's
       compiler, the dialect the Trick looks' programs are written in);
   (2) that, trimmed: the vertex program hands on only what the fragment program reads (and takes only those
       attributes), the fragment program declares only that and holds only the functions it calls, and reads its
       pictures first, into names, then multiplies them in at the same place in the same order;
   (3) the trimmed text as GLSL ES 1.00;
   (4) the program as first written, compiled afresh (a driver short of something for a moment).
   The same arithmetic in the same order: the foundation suite draws every scene with each wording in place of the one
   written, in Chromium and WebKit, and compares every byte. The ES 3.00 wordings need WebGL 2 (a WebGL 1 stage tries
   3 and 4). Only where every wording is refused does the stage give up as before, and that fault then carries the
   driver's own reason (Stage._said: the compile or link log, on one line, cut to fit the report).
   WORDING_FORCE (the suites): 0 as found; 1 to 4 every painter program in that wording from the start. */
const PAINTER_WAYS=[1,2,3,4];
let WORDING_FORCE=0;
/* (the vertex program's outputs in its order: name, type, the attribute it hands on) */
const PAINTER_INS=[['vUV','vec2','aUV'],['vColor','vec4','aColor'],['vSlope','vec4','aSlope'],['vClipSlope','vec4','aClipSlope'],
  ['vClamp','vec4','aClamp'],['vEdge','vec4','aEdge'],['vClip','vec4','aClip']];
/* (each program's reads of them, in FRAGMENTS's order: edges() reads vEdge and vSlope, clips() vClip and vClipSlope,
   the mask's atlas is read at vClip) */
const PAINTER_READS=[
  ['vUV','vColor','vSlope','vClipSlope','vClamp','vEdge','vClip'],
  ['vUV','vColor','vSlope','vClamp','vEdge','vClip'],
  ['vUV','vColor','vSlope','vClipSlope','vEdge','vClip'],
  ['vUV','vColor','vSlope','vClipSlope','vClamp','vEdge','vClip'],
  ['vUV','vColor','vClipSlope','vClamp','vClip'],
  ['vUV','vColor','vSlope','vClamp','vEdge'],
  ['vUV','vColor','vClamp']];
/* (FRAGMENT_AREA's functions, character for character: area() with strip(), edges(), clips()) */
const AREA_FNS=FRAGMENT_AREA.slice(FRAGMENT_AREA.indexOf('float area('),FRAGMENT_AREA.indexOf('float edges(')),
  EDGES_FN=FRAGMENT_AREA.slice(FRAGMENT_AREA.indexOf('float edges('),FRAGMENT_AREA.indexOf('float clips(')),
  CLIPS_FN=FRAGMENT_AREA.slice(FRAGMENT_AREA.indexOf('float clips('));
/* (the trimmed wordings' mains: the pictures read first, then the written product, its factors in the written order) */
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
/* A painter program's text in a wording (0 as written; PAINTER_WAYS), the two lines of THE INSIDE OF A DRAW as the
   stage's switch has them (how: '', 'off', 'never') */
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
/* (a refused program's fault: the driver's own words at most this many characters, so the report keeps them) */
const PROGRAM_SAID_MAX=96;
/* Whether this device draws V_EDGESUM: WebGL 2 (its float textures are its own: PixiJS 8.23 names rgba32float's
   storage RGBA32F, which WebGL 1 has no word for, and a device with WebGL 1 alone seldom has the precision either) and
   the fragment program's full precision (23 bits: a pixel's sums hold a millionth). Elsewhere every shape takes the
   script's path, as before. */
function edgeSumCan(gl,version){
  try{
    if(version!==2)return false;
    const hp=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT);
    return !!hp&&hp.precision>=23;
  }catch(_){return false;}
}
/* a build's answer: the device's, unless a suite plays a device that cannot; never under D17's smaller pass (there the
   atlas makes its cells whole at the smaller scale) */
function edgeSumOn(stage){return stage.edgeSumOk&&EDGESUM_FORCE!=='off'&&!((stage.scale||1)<1);}
/* THE FIFTH PROGRAM, V_NOCLIP (Integration, 12 Dec 2026: a cheaper program only where it gives the same bytes). The
   plain program multiplies a picture by its colour and by two coverage factors, the draw's own edges (edges()) and its
   rectangle clip's (clips()). A draw with no clip carries NO_EDGE as its clip distances (_poly), so both of clips()'s
   strips take area()'s first branch (1.0) and give 1.0 + 1.0 - 1.0: clips() is exactly 1.0, at half precision too
   (16384 is a whole number in it). Leaving that factor out, from the same vertices with the same fetch and the same
   edges(), writes the same bytes. On the live board at 3x every plain draw has no clip (12 Dec 2026); on the cloud
   lab's GPU over a full 3x screen the plain program took 35.3 ms and V_NOCLIP 29.7. Compiled and warmed off screen
   with the others (warm(): every entry of FRAGMENTS). NOCLIP_FORCE (the suites): '' as the build finds, 'off' the
   plain program everywhere, as before. */
let NOCLIP_FORCE='';
/* A TARGET IS LAID BY THE COPY PROGRAM, V_COPY (14 Dec 2026, the Android phones' busy match). The board keeps
   pictures of its own in targets and lays them over the scene every frame: an isolated layer's target (whole, by its
   rectangles under a scissor, by the quads of its cells), the deck's layers into the patch way's strip, D17's smaller
   target drawn up. In the busy match they are about 0.8 of a screen a render (two scenery strips, the sky, the front,
   the effects' cells), and every pixel of them went through the plain program, the dearest of the six: on the phones'
   own page a screen of it cost 4.75 ms on the Redmi Note 11 and 3.50 on the Galaxy A50 with THE INSIDE OF A DRAW,
   against 1.92 on both for the page's bare row, which is this program character for character (fillcost/check.mjs
   holds the two texts together), and both phones are short by what their GPU fills.
   A lay's quad carries NO_EDGE as its edge and clip distances and twice it as their far sides (plainQuad, Layer.
   _pkEnd, Stage._pkLayMesh), so edges() and clips() are exactly 1.0 for every pixel of it, in any precision and at
   any pass scale (the fifth program's own argument, the one the two lines of THE INSIDE OF A DRAW rest on: every
   area() takes its second answer, each strip is 1.0 + 1.0 - 1.0), and the plain program writes texel * (vColor *
   (1.0 * 1.0)): texel * vColor. V_COPY is that product with neither function in it, from the same vertices, the
   same fetch at the same clamped coordinate: the same bytes, whatever the filter, the scale or the opacity (the
   clamp stays: without it a pixel of the box's last row or column may read a last bit of the texel beyond). It reads
   three of the seven things a vertex hands on, and has no branch. Not for a layer's own draws: they have edges.
   Which program a lay takes is asked when it is drawn (Stage._layV), so a batch of lay quads is marked V_COPY when
   it is built and drawn by the plain program where the copy is not to be had: a device that refused it (copyOk: the
   stepped start asks, as of every program; the Surface stays), or LAY_FORCE (the suites): '' as written, 'off' every
   lay by the plain program, as before. Compiled and warmed off screen with the others (one more idle step). The
   foundation suite lays its targets both ways on both engines and compares every byte. */
let LAY_FORCE='';
/* (the suites) THE INSIDE OF A DRAW, ANSWERED AT ONCE: '' as written, 'off' the programs without it, 'never' with a
   step no pixel reaches; read when the stage makes its programs */
let INSIDE_FORCE='';
/* (the suites) the fragment programs' precision: '' as the device gives it (highp where it can), 'mediump' a device
   without highp; read when the stage makes its programs */
let FRAGMENT_PRECISION='';
/* THE UNIFORMS AS THE PROGRAM LINKED THEM (15 Dec 2026, V814's first night: a Redmi 9A's (PowerVR GE8320) and a Redmi
   Note 12's boards on the plain web, and an iPhone's in Telegram on V813, fell to today's canvases in the middle of a
   match saying fault, "Cannot read properties of undefined (reading 'value')" in the engine's uniform upload). PixiJS
   8.23.0 makes a uniform group's upload once for the group's signature and the program's key, for the renderer's
   life, from the uniforms the program's link named. A context given back links every program again (contextChange
   throws the links away), and the upload made for the first link is kept. A link made on a context that died again
   before the page could hear it (a phone's graphics process gone while the page draws: the context says alive until
   something asks it, here the link's own status) names no uniform at all, and the kept upload read a uniform the new
   link does not have, and threw. So the stage's renderer keeps each group's upload with the link itself (its program
   data, which a context given back makes again) and makes it from the uniforms that link named: a link made again
   starts with none kept, a link that names fewer uniforms uploads those, and nothing reads a uniform its link does not
   have. The rest is the engine's own: the same eval-free upload, made only where the group changed or is not static.
   Lab (foundation suite, THE UNIFORMS AS THE PROGRAM LINKED THEM): the context lost again at the first link after a
   restore, or a link stubbed one uniform short, threw that same TypeError and gave the Surface up in Chromium and
   WebKit; with this, neither throws. ALIGN_FORCE (the suites; the lab word alignForce): '' as written, 'off' the
   engine's own upload, as V814 shipped. */
let ALIGN_FORCE='';
function alignUniforms(renderer){
  if(ALIGN_FORCE==='off')return false;
  const U=renderer&&renderer.uniformGroup,S=renderer&&renderer.shader;
  if(!U||!S||typeof U._generateUniformsSync!=='function'||typeof S._getProgramData!=='function')return false;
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
class Stage{
  constructor(){
    this.P=null;this.canvas=null;this.gl=null;this.gl2=false;this.renderer=null;
    this.rend='canvas';this.why='off';this.family='';this.started=null;
    /* D17: the scale in effect (the active surface's) and the one the switch gave at start; the lighter step likewise */
    this.scale=1;this.step='';this.answerScale=1;this.answerStep='';
    /* THE ADAPTIVE STEPS: the share of the screen's density in effect (the active surface's), the lowest share drawn at
       since the last mark (a match's report), and the resize observer's own measure (raw), which a share is taken of */
    this.dens=1;this.densLow=1;this.raw=null;
    this.lowRT=null;this.passFrom=0;this.passTo=Infinity;this.passScale=1;this.passLow=false;this.passFx=1;this.passFy=1;this.passRT=false;
    /* (THE STILL BOTTOM OF THE BOARD, KEPT: its target, the layers it holds with their stamps, what it was made
       under, the lower pass before which none is made, and the count of lower passes) */
    this.bottom={rt:null,k:0,layers:[],stamps:[],bg:0,epoch:-1,hold:0,cover:0,need:BOTTOM_STILL,used:0};this.bottomOk=false;this.passBottom=false;this.lowN=0;
    /* (THE UPPER DECK'S PATCH WAY: the first layer a pass lays from its target whatever it is, and the first deck
       layer a pass lays after the celebrations, -1 for none) */
    this.passIso=Infinity;this.passDeck=-1;
    /* (THE PATCHES LEFT OUT: the deck's patches a pass lays its deck layers round, null for none; a layer's
       rectangles less the patches, four numbers each, and two lists to cut them in) */
    this.passHoles=null;this.pieces=new Int32Array(4*64);this.pieceA=new Int32Array(4*64);this.pieceB=new Int32Array(4*64);
    /* (THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: what _deckPieces is asked with for a layer built by its
       cells, the box round its cells as a layer's whole box: _pkLayRound) */
    this.pkSeed={isoN:0,isoWay:false,isoRects:null,iso:[0,0,0,0]};
    /* (for the suites: lays round the patches drawn as one mesh, lays drawn a scissored piece at a time, and the
       meshes written; not a report's fields) */
    this.layMeshN=0;this.layCutN=0;this.layWriteN=0;
    /* (THE PROGRAMS LINKED AHEAD: whether this start links ahead, the device's KHR_parallel_shader_compile (null:
       none), and for the suites and the lab the programs linked ahead, those taken by the engine without a second
       link, the looks taken, the longest and whole wait for the device, the links handed over unfinished, and the
       engine's second links that had to be made after all) */
    this.aheadOk=false;this.psc=null;
    this.ahead={n:0,taken:0,groups:0,looks:0,longestMs:0,waitMs:0,late:0,relinked:0,way:''};
    this.surfaces=[];this.active=null;this.layers=[];this.orderDirty=true;
    this.tasks=[];this.dirty=false;this.raf=0;this.next=0;this.last=-1;this.frame=0;this.renders=0;this.nowMs=0;
    /* (THE DISPLAY'S OWN PACE: the frame period the match's frame writer last handed, ms; 0 the sixtieths) */
    this.paceMs=0;
    this.cssW=0;this.cssH=0;this.devW=0;this.devH=0;this.dpr=1;this.background=0x000000;
    this.lost=false;this.lostTimer=0;this.fallen=false;this.shown=false;this.settled=false;this.onFallback=new Set();this.onLost=new Set();this.onRestored=new Set();
    /* THE BOARD WHILE THE GRAPHICS ARE AWAY: held back from the loss until the board is whole again (away), since when
       the context is back (awaySince), the wait's cap, the program warm-up's turn, and who is told it is back (onBack) */
    this.away=false;this.awaySince=0;this.awayTimer=0;this.wholeRaf=0;this.rewarmGen=0;this.onBack=new Set();
    this.stats={frames:0,renders:0,lost:0,restored:0,skipped:0,notReady:0,fallback:false,faults:0,longest:0,
      draws:0,binds:0,targets:0,overdraw:0,gaps:new Uint32Array(GAP_BINS),gapMax:0,reads:0,
      hatched:0,exotic:0,levels:0,small:0,smallFull:0,larger:0,edgeSum:0,bands:0,bandQuads:0,bandsMade:0,noClip:0,layCopy:0,esSent:0,esHeld:0,esBytes:0,kept:0,
      isoMade:0,isoGrown:0,isoShrunk:0,isoFreed:0,bottomMade:0,bottomLaid:0,bottomOld:0,bottomNo:0,backs:0,backMs:0,backCapped:0,rewarmed:0,
      stGpu:0,stGl:0,stMiss:0,stHanded:0,stRich:0,stCut:0,lostThrows:0};
    /* this frame's counts (the frame report's means), the texture bound last, and when the next frame was asked for */
    this.fc={draws:0,binds:0,targets:0,cover:0};this.lastSrc=null;this.askedAt=-1;
    this.skippedBy=Object.create(null);
    this.textures=null;this.levels=null;this.white=null;
    this._tick=this._tick.bind(this);this._visible=this._visible.bind(this);
    /* THE WRITER'S FRAMES ALONE: the last present (the page's clock), the interval between the last two presents in
       different animation frames (on the frames' clock), that frame's time, and the timer that hands the stage its own
       frames back once a writer stops */
    this.presentAt=-1;this.presentGap=0;this.presentFt=-1;this.writerTimer=0;this._writerLate=this._writerLate.bind(this);
    this.waitLostMs=LOST_WAIT_MS;this.waitBackMs=BACK_WAIT_MS;this.parked=null;
    /* THE UPPER DECK: the context's own canvas (the stage canvas, or an OffscreenCanvas on the bitmap path), the stage
       canvas's 'bitmaprenderer' context on that path, and the deck: its path, canvas, context, passes brought to it,
       and whether its layers had anything on them at the last render */
    this.glc=null;this.out=null;this.outBytes=0;this.deck=null;
    /* THE CELEBRATIONS: made the first time a board with them on needs them; passCel, the scene's pass draws them */
    this.cel=null;this.celMade=null;this.celOff=false;this.passCel=false;this.celAt=-1;this.presentFrame=-10;
    /* THE SHOW LIGHTS: made the first time a board with any of them on tells them; passShow, the scene's pass draws them;
       passBeams, this frame's beams and dust (THE LIGHT BEHIND THE PERFORMER): 0 none, 1 to be drawn just before the
       figures' layer by whichever pass draws it, 2 drawn */
    this.showL=null;this.showOff=false;this.passShow=false;this.passBeams=0;
    /* THE TRICK LOOKS: made the first time a board with them on tells a list (_trickBuild; _trickStepped in the stepped start) */
    this.tl=null;this.tlOff=false;this.tlWarm=false;this.passTrick=false;
    /* EVERY PROGRAM SAID ANOTHER WAY: each family's wordings (glWordings), made with its first making and kept for the page */
    this.celWd=null;this.showWd=null;this.tlWd=null;
    /* THE OVATION STORM: its WebGPU form's device (stG, started in an idle moment after the stage is up), its WebGL
       form (stL, made in the stepped start or the first time a storm needs it), the storm playing (stPlay), the WebGPU
       form held off until stUntil (and for how long it last was, stBack), the slowest storm second since the match's
       mark (stLow); passStorm, the scene's pass draws the WebGL form. THE STORM'S OWN GUARDS: the server's word for this
       family (stCap: STORM_CAPS, '' none), the chip held by THE STORM'S MEMORY until stKeptUntil, THE WATCH's holds of
       half the particles (stHalfUntil) and of no storm (stNoneUntil), each with its doubling back-off */
    this.stCap='';this.stKeptUntil=0;this.stHalfUntil=0;this.stHalfBack=0;this.stNoneUntil=0;this.stNoneBack=0;
    this.stG=null;this.stL=null;this.stMade=null;this.stOff=false;this.stPlay=null;this.stUntil=0;this.stBack=0;this.stLow=0;this.stTimer=0;this.stRuns=[];this.stRoomMs=0;this.stRoomFps=0;this.stRoomed=0;this.stRichUntil=0;this.stRichBack=0;this.passStorm=false;this.stWas='';
    /* THE BOARD KEPT UNDER THE LOOKS: the copy (rt), the layers it holds ([0, E) of the list `layers`), the render it was
       taken in (at), the stage's size and backdrop then, the last frame a look played (seen), and counts for the lab;
       passKeepR: this pass lays the copy and draws from layer passKeepR on (0: not); passKeepC: it takes a copy just
       before layer passKeepC (-1: not) */
    this.keep={rt:null,E:0,at:-1,layers:null,w:0,h:0,bg:-1,seen:-1,lays:0,takes:0,skips:0,made:0,
      /* (the second copy, the whole board under the figures: rtB, the layers it holds ([0, U)), the render it was taken
         in (atB), the stage's size and backdrop then, each of those layers' box as it was then (rectsB: a layer laid
         from a target of its own at one to one, null for any other), and counts) */
      rtB:null,U:0,atB:-1,layersB:null,wB:0,hB:0,bgB:-1,rectsB:null,payB:0,laysB:0,boxLays:0,boxPx:0,takesB:0,skipsB:0,madeB:0};
    this.keepState=null;this.keepAlpha=false;this.passKeepR=0;this.passKeepC=-1;
    /* passKeepB: this pass lays the second copy and draws from layer passKeepB on, the boxes passBoxes (x0, y0, x1, y1
       device px from the top) first drawn again from the first copy; passKeepBC: it takes a second copy just before
       layer passKeepBC; passRectsB, the boxes that copy will know; passClip, the box a pass's draws are held to (GL's
       scissor: x, y from the buffer's last row, w, h) */
    this.passKeepB=0;this.passKeepBC=-1;this.passBoxes=[];this.passRectsB=null;this.passPayB=0;this.passClip=null;
  }
  /* Starts the renderer once a page (D8): {rend, why}. The canvas is made here and never again; later calls answer
     the first decision unless that was the Canvas Surface for a reason a later match could see differently (lost).
     A stage that gave its Surface up (fallBack: a context that stayed lost, a fault) is never started again: "lost"
     there is for the page's life, and a start run again built a second canvas, context and renderer on it, which no
     board could draw on, while the page's matches reported its webgl2 (final review, 13 Dec 2026). A start that does
     run again (the engine's download failed, or the context was lost while the engine came) has not answered until
     it settles, as the first one: surfaceNow says so (null, the match's 'late'), so no match reports the answer of
     a renderer that is not there yet or is handed a stage whose programs are still to compile, and a second ask
     while it runs gets the run's own promise, never a second run. */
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
  /* options.steps (the game, rivals.js): each part of the start in an idle period of its own, never while
     options.busy() says a board is up or being made, an idle period waited for at most options.stepWaitMs (STEP_WAIT_MS
     when not given; the First Show's launch asks sooner), and STEP_SOON_MS at most once options.soon() says a match
     has been asked for on the page (A STAGE A MATCH IS ON ITS WAY TO DOES NOT WAIT FOR IDLE; the engine's download
     is not low priority from then either). The engine's bytes are asked for at once; while they come,
     the context is made and the 2D canvas's edge question asked (sourceBleeds), so that once they are in only three
     steps are left: the engine's evaluation, its renderer, the programs compiled off screen (warm). A device that
     answers the Canvas Surface (no WebGL the stage could make, a family the switch names) needs no engine and runs none.
     Without steps (the fixtures) the start runs straight through, and the first board asks the edge question. */
  async _start(options){
    const override=overrideFor(options.server,options.override===undefined?labOverride():options.override);
    const early=decide(options.server,override);
    if(early){this.rend=early.rend;this.why=early.why;return early;}
    const stepped=options.steps===true,wait=Number(options.stepWaitMs),soon=typeof options.soon==='function'?options.soon:null;
    /* (A STAGE A MATCH IS ON ITS WAY TO DOES NOT WAIT FOR IDLE: the wait is read as each step asks) */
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
    /* THE UPPER DECK: where it is wanted and this engine has a path, the context has an alpha channel, and on the
       bitmap path it is an OffscreenCanvas's. An engine that names itself one with that path and has not got it takes
       no deck, and says so as a fault (the frame report's readers derive the path from the user agent). */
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
      /* NO PLAYER IS SENT BACK FOR A WEBGL DRAWN ON THE CPU (owner, 15 Dec 2026, on the card "Keep devices with only
         software graphics on the old board?": "Move them to the new board"; and that morning, "Don't send anyone back
         to the old board"). The browser refuses an ask with failIfMajorPerformanceCaveat where its only WebGL is drawn
         on the processor (SwiftShader, llvmpipe, Windows' Basic Render Driver): the first readout with the new board
         in Telegram had 28 matches a day of such devices on today's canvases ('software'), all in Telegram, by their frame
         rates mostly computers. Such a device now makes the stage's context without the caveat, WebGL 2 before WebGL 1 as
         any other, and draws the new board on it; its family says 'software' in the frame report (THE GRAPHICS A DEVICE
         HAS names it the same), so the readout tells it apart. Measured before the pick (15 Dec, a CPU-only Chromium,
         the same busy match): about 26 ms a frame on today's canvases, 44 on the new board; the owner chose the new
         board knowing it. */
      if(override!=='webgl1'){gl=make(2,false);if(gl){version=2;software=true;}}
      if(!gl){gl=make(1,false);if(gl){version=1;software=true;}}
    }
    if(!gl&&caveat){
      /* no WebGL the stage could make: is there one at all, only a software one? (a 1x1 canvas of its own, released at
         once; 'software' then names a device whose software WebGL the stage's canvas could not have) */
      try{const c=document.createElement('canvas');c.width=c.height=1;const g=c.getContext('webgl',{failIfMajorPerformanceCaveat:false});
        if(g){software=true;g.getExtension('WEBGL_lose_context')?.loseContext();}}catch(_){}
    }
    this.software=!!gl&&software;
    const family=gl?familyOf(rendererString(gl)):'';
    this.family=family;
    /* (THE OVATION STORM: the server's word for this family) */
    this.stCap=stormFor(serverPlan(options.server).storm,family);
    const answer=choose(options.server,{webgl2:version===2,webgl1:version===1,software,family,webgpu:false},override);
    this.rend=answer.rend;this.why=answer.why;this.answerScale=answer.scale||1;this.answerStep=answer.step||'';
    if(answer.rend==='canvas'){needed=false;if(gl)gl.getExtension('WEBGL_lose_context')?.loseContext();this.canvas=null;return answer;}
    /* THE PROGRAMS LINKED AHEAD, in the stepped start only: the device's question that never waits, asked for before
       any program is linked (a browser counts a link toward it only once the extension is on) */
    this.aheadOk=stepped&&linkAheadOn();
    if(this.aheadOk){try{this.psc=gl.getExtension('KHR_parallel_shader_compile')||null;}catch(_){this.psc=null;}}
    /* while the engine's bytes come: the edge question, in an idle period of its own */
    const edge=stepped?step().then(()=>{if(!gl.isContextLost())this.bleeds=deviceBleeds(gl);}).catch(()=>{}):null;
    let P=null;
    try{P=await engineIn;}
    catch(error){gl.getExtension('WEBGL_lose_context')?.loseContext();this.canvas=null;throw error;}
    if(gl.isContextLost()){
      /* lost while the engine came: the Canvas Surface for now, and a later start may try again (start) */
      this.canvas=null;this.rend='canvas';this.why='lost';
      return {rend:'canvas',why:'lost',scale:1,step:''};
    }
    this.P=P;
    this.gl=gl;this.gl2=version===2;this.glc=glc;
    if(deckWay){
      /* the deck's canvas, the stage canvas's twin: put in a root when a surface asks for the deck (_deckPlace) */
      const el=document.createElement('canvas');
      el.className='gpu-deck';el.setAttribute('aria-hidden','true');
      el.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:'+DECK_Z+';display:block;visibility:hidden;';
      const ctx=deckWay==='bitmap'?el.getContext('bitmaprenderer'):el.getContext('2d');
      if(glc!==canvas)this.out=canvas.getContext('bitmaprenderer',{alpha:false});
      if(!ctx||(glc!==canvas&&!this.out)){gl.getExtension('WEBGL_lose_context')?.loseContext();this.canvas=null;this.glc=null;this.out=null;throw new Error('deck_context');}
      /* (bytes: what the deck's canvas holds; the stage's outBytes: the bitmap the stage canvas holds on the bitmap
         path. Textures._targets counts both) */
      this.deck={path:deckWay,el,ctx,copies:0,lows:0,shown:false,bytes:0,
        /* (THE UPPER DECK'S PATCH WAY: its state where the page's deck is that way; frames with a strip read, patches
           put on the deck's canvas, pixels read, frames that took the copy way and why (DeckPatch.why), and whether
           a fault dropped the page to the copy way) */
        patch:null,reads:0,patches:0,patchPx:0,readPx:0,lates:0,ms:[0,0,0,0],fulls:0,fullBy:{layer:0,boxes:0,patches:0,px:0,strip:0,bare:0},dropped:false};
      if(deckWay==='patch'){
        this.deck.patch=new DeckPatch(this);
        this.deck.patch.late=deckRead()==='late'&&typeof gl.PIXEL_PACK_BUFFER==='number'&&typeof gl.getBufferSubData==='function';
      }
    }
    /* PixiJS's own ticker never runs (D7): its system ticker would start a frame loop when the renderer's scheduler
       joins it at init. */
    try{P.Ticker.system.autoStart=false;P.Ticker.system.stop();}catch(_){}
    /* THE GPU'S CORNER GRID, MEASURED: the parts of a pixel this GPU puts a corner on (0: not to be told, and no
       layer is built by its cells). The answer kept for the device, or asked now of the stage's own context while
       nothing else has it, in an idle step of its own. */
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
    /* (THE UNIFORMS AS THE PROGRAM LINKED THEM) */
    this.aligned=alignUniforms(renderer);
    this._blendModes();
    renderer.runners.contextChange.add({contextChange:()=>this._blendModes()});
    this.local=new P.UniformGroup({uTransformMatrix:{value:new P.Matrix(),type:'mat3x3<f32>'},uScale:{value:1,type:'f32'}});
    this.state=new P.State();this.state.blend=true;this.state.blendMode='normal';this.state.culling=false;this.state.depthTest=false;
    /* (THE BOARD KEPT UNDER THE LOOKS: its lay writes the copy's texels as they are, blending off; and whether this
       context's buffer has an alpha channel to copy) */
    this.keepState=new P.State();this.keepState.blend=false;this.keepState.culling=false;this.keepState.depthTest=false;
    try{this.keepAlpha=gl.getContextAttributes()?.alpha===true;}catch(_){this.keepAlpha=false;}
    this.white=P.Texture.WHITE.source;
    this.textures=new Textures(this);
    this.levels=new Levels(this);
    this.masks=new MaskAtlas(this);this.grads=new GradAtlas(this);
    this.edgeSumOk=edgeSumCan(gl,version);this.esBytes=0;
    /* (A TARGET IS LAID BY THE COPY PROGRAM: false once the device refused it; warming: warm() draws each program's
       own batches, the copy's too, whatever a lay would take) */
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
    /* (A PROGRAM THE DEVICE REFUSED, SAID ANOTHER WAY: the wordings that took a refused program's place, as
       'solid1', and the suites' wording for all of them) */
    this.worded=[];
    const way=WORDING_FORCE>0&&(this.gl2||WORDING_FORCE>2)?WORDING_FORCE:0;
    this.shaders=FRAGMENTS.map((text,v)=>this._painterShader(v,way));
    this.shader=this.shaders[V_PLAIN];
    this.testLost=testContextsEnd();
    const draw=new P.RenderContainer({render:r=>this._drawScene(r)});
    this.scene=new P.Container();this.scene.addChild(draw);
    this.isoDraw=new P.RenderContainer({render:r=>this._drawIso(r)});
    this.isoRoot=new P.Container();this.isoRoot.addChild(this.isoDraw);
    this.isoLayer=null;this.isoAtlas=false;
    this.compVerts=new Float32Array(4*VERT_FLOATS);this.compU32=new Uint32Array(this.compVerts.buffer);
    this.compVbuf=new P.Buffer({data:this.compVerts,usage:P.BufferUsage.VERTEX|P.BufferUsage.COPY_DST});
    this.compIbuf=new P.Buffer({data:new Uint16Array([0,1,2,0,2,3]),usage:P.BufferUsage.INDEX});
    this.compGeom=new P.Geometry({attributes:vertexLayout(P,this.compVbuf),indexBuffer:this.compIbuf,topology:'triangle-list'});
    glc.addEventListener('webglcontextlost',event=>this._lost(event),false);
    glc.addEventListener('webglcontextrestored',()=>this._restored(),false);
    this._observe();
    /* the programs compiled and every blend state used once, before the first match needs them */
    if(stepped){
      /* one idle step a program (warm(v)): a program's link waits for the GPU process, so all of them in one step made
         one long task (0.4-0.5 s in the cloud lab, where a 'late' match's start put it on its result's curtain;
         Effects, 12 Dec 2026) */
      /* THE PROGRAMS LINKED AHEAD: where the device can be asked without waiting (_aheadCan), the celebrations', the
         Trick looks' and the storm's programs are made first (an idle step each: their programs and buffers, nothing
         linked, nothing drawn), then every program of the start is linked by the device at once and waited for in
         idle steps, never by the page (_ahead); each is then handed to the engine in the step that warms it, as
         before. All at once, before any warm: the question is a fence, and a fence waits for everything put before
         it, the warm draws included (the cloud lab's software GPU, linked a group at a time: a 4.2 s start, not 1.5) */
      const can=this._aheadCan();
      const celOn=celebrationsOn(options.server),trickOn=trickLooksOn(),stOn=stormOn()&&this.stCap!=='off';
      const TRICK_ORDER=['field','lite','part','keep','half','frost','look'];
      let celM=null,tlM=null,stM=null;
      if(can&&celOn){await step();try{celM=this._celMake();}catch(error){this._fault(error);}}
      if(can&&trickOn){await step();try{tlM=this._trickMake();}catch(error){this._fault(error);}}
      if(can&&stOn){await step();try{stM=this._stormMake();}catch(error){this._fault(error);}}
      const pre=can?await this._ahead([
        ...this.shaders.filter((s,v)=>v!==V_EDGESUM||this.edgeSumOk).map(s=>s.glProgram),
        ...Object.values(celM?.programs||{}),...(tlM?TRICK_ORDER.map(k=>tlM.programs[k]):[]),stM?.program
      ],step):null;
      let found=!!pre?.waited;
      for(let v=0;v<FRAGMENTS.length;v++){
        if(v===V_EDGESUM&&!this.edgeSumOk)continue;
        if(!found)await step();
        found=false;
        this._aheadTake(pre,this.shaders[v].glProgram);
        try{this.warm(v);}catch(error){this._fault(error);}
        /* A PROGRAM THE DEVICE REFUSED (_linked): the summed small shapes go the atlas's way, and a target is laid
           by the plain program as it was before the copy; without any other of the painter's programs this device
           draws no board on the Surface, so the stage gives it up before a match is handed one, and says so */
        if(this._linked(this.shaders[v].glProgram))continue;
        /* A PROGRAM THE DEVICE REFUSED, SAID ANOTHER WAY: the driver's reason read once, then the other wordings, an
           idle step each; the first that links takes the program's place, and nothing is given up or reported */
        const said=this._said(this.shaders[v].glProgram);
        if(await this._reword(v,step))continue;
        this._fault(programRefused('hr-painter-'+VARIANT_NAMES[v],said));
        if(v===V_EDGESUM){this.edgeSumOk=false;continue;}
        if(v===V_COPY){this.copyOk=false;continue;}
        this._aheadFree(pre);
        this.fallBack('fault');
        return {rend:'canvas',why:'fault',scale:1,step:''};
      }
      /* the celebrations' programs, where the switch has them on, in an idle step of their own */
      if(celOn){
        await step();
        for(const p of Object.values(celM?.programs||{}))this._aheadTake(pre,p);
        try{await this._celStepped(step);}catch(error){this._fault(error);}
      }
      /* THE TRICK LOOKS' programs, where they are on, an idle step each (_trickStepped); 'look' last, as its step marks
         them all warm (tlWarm) and a step after it would build nothing (the kept board's program was made at its
         first use inside a Trick until 15 Dec 2026: the phone round's cloud check, 206 ms on the A50's profile). (A
         program refused is said again in its own idle steps, the looks made again around it: the programs made ahead
         and not yet warmed are the same programs in the new making, so each is still handed over in its own step.) */
      if(trickOn)for(const k of TRICK_ORDER){
        await step();
        if(tlM)this._aheadTake(pre,tlM.programs[k]);
        try{await this._trickStepped(k,step);}catch(error){this._fault(error);}
        if(this.tlOff||this.tlWarm)break;
      }
      /* THE OVATION STORM's WebGL form, where it is on, in an idle step of its own (its WebGPU form's device starts after
         the stage is up: _stormGpuStart) */
      if(stOn){
        await step();
        this._aheadTake(pre,stM?.program);
        try{await this._stormGlStepped(step);}catch(error){this._fault(error);}
      }
      /* (anything made ahead and not handed over: the looks let go on a refusal) */
      this._aheadFree(pre);
      /* the 2D canvas's edge question (a read of a canvas that waits for the GPU's whole queue; Measurement's trace, 11
         Dec: one task of a second in the cloud lab), asked once a device (deviceBleeds) while the engine came, and
         answered before the stage says it is up, so no board asks it */
      await edge;
      if(typeof this.bleeds!=='boolean')this.bleeds=deviceBleeds(gl);
    }
    if(stormOn()){this._stormKeptRead();this._stormGpuStart();}
    return answer;
  }
  /* (whether this start links ahead: the switch on for this browser, a context, and a question that never waits: the
     extension, or a WebGL 2 fence) */
  _aheadCan(){return this.aheadOk&&!!this.renderer&&!!this.gl&&(!!this.psc||!!this.gl2);}
  /* THE PROGRAMS LINKED AHEAD (LINK_AHEAD). list: every GlProgram of the start (the painter's, the celebrations', the
     Trick looks', the storm's). Each one the engine has not made yet is compiled and linked on the stage's context, all
     of them at once and with no question asked (_linkAhead); then, every LINK_AHEAD_POLL_MS and in an idle step each
     (step: never while a board is up, as every step of the start), the device is asked whether it is through, by a
     question that never waits (_linkSettled). Answers {made, waited} (made: each program's work by its GlProgram,
     handed to the engine by _aheadTake in the step that warms it; waited: at least one idle step was waited, so the
     first warm may run in the step that found the links done), or null where it did nothing (the switch off, no way
     to ask without waiting, nothing left to link: the engine links as before). All at once and before any warm: a
     fence waits for everything put before it, the warm draws included (the cloud lab's software GPU, linked a group at
     a time between warms: a 4.2 s start, not 1.1 s) */
  async _ahead(list,step){
    if(!this._aheadCan())return null;
    const made=new Map();
    for(const p of new Set(list)){if(!p)continue;const a=this._linkAhead(p);if(a)made.set(p,a);}
    if(!made.size)return null;
    this.ahead.way=this.psc?'khr':'fence';
    const all=[...made.values()],t0=performance.now(),gen=this.stats.lost;
    let waited=false;
    /* (until the device is through with every link made so far: false where the stage went away meanwhile or the
       device took longer than LINK_AHEAD_MAX_MS) */
    const settle=async()=>{
      const fence=this._linkFence();
      try{
        while(!this._linkSettled(all,fence)){
          if(performance.now()-t0>=LINK_AHEAD_MAX_MS){this.ahead.late++;return false;}
          await new Promise(resolve=>setTimeout(resolve,LINK_AHEAD_POLL_MS));
          await step();waited=true;this.ahead.looks++;
          if(!this.renderer||this.fallen||this._gone()||this.stats.lost!==gen)return false;
        }
        return true;
      }finally{if(this.stats.lost===gen)this._linkFenceEnd(fence);}
    };
    await settle();
    const ms=performance.now()-t0;
    this.ahead.groups++;this.ahead.waitMs+=ms;if(ms>this.ahead.longestMs)this.ahead.longestMs=ms;
    return {made,waited};
  }
  /* (glProgram's work made ahead handed to the engine, once; nothing where none was made) */
  _aheadTake(pre,glProgram){
    const a=pre&&glProgram?pre.made.get(glProgram):null;
    if(!a)return false;
    pre.made.delete(glProgram);
    return this._linkTake(a);
  }
  /* (what was made ahead and not handed over, let go: a start given up, the Trick looks let go on a refusal) */
  _aheadFree(pre){
    if(!pre)return;
    const gl=this.gl;
    for(const a of pre.made.values())if(!this.lost&&this.stats.lost===a.gen)try{gl.deleteProgram(a.prog);gl.deleteShader(a.vs);gl.deleteShader(a.fs);}catch(_){}
    pre.made.clear();
  }
  /* glProgram compiled and linked on the stage's context from the texts the engine would give it, nothing asked:
     {p, prog, vs, fs, es1, bound}, or null (made already: the engine keeps one program a text; a program with
     transform feedback, which the stage has none of; no context) */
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
      /* (a GLSL ES 1.00 program: its attributes bound before the link, in the engine's order, so the engine's own
         binding and second link find them so: _linkTake) */
      if(es1)for(let i=0;i<bound.length;i++)gl.bindAttribLocation(prog,i,bound[i]);
      gl.linkProgram(prog);
    }catch(_){
      try{if(prog)gl.deleteProgram(prog);if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);}catch(__){}
      return null;
    }
    this.ahead.n++;
    return {p:glProgram,prog,vs,fs,bound,gen:this.stats.lost};
  }
  /* (the question that never waits, where it is a fence: one put after every link made so far; none where the device
     has KHR_parallel_shader_compile, whose question is asked of each program) */
  _linkFence(){
    const gl=this.gl;
    try{
      if(!this.psc&&this.gl2&&typeof gl.fenceSync==='function'){const f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();return f||null;}
      gl.flush();
    }catch(_){}
    return null;
  }
  _linkFenceEnd(fence){if(fence)try{this.gl.deleteSync(fence);}catch(_){}}
  /* whether the device is through with every link of made (COMPLETION_STATUS_KHR), or with everything put before the
     fence; true where neither can be asked (the engine's questions then wait, as before) or the context is lost */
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
  /* A program linked ahead handed to the engine: its program data made (S._getProgramData) while the context's
     calls for one program (LINK_TAKE_CALLS) answer with what was made ahead, for that call alone (own properties of
     the context, put back as they were after it). The engine's link is passed over (done), and its second link of a
     GLSL ES 1.00 program too where it binds what _linkAhead bound before the link (linkAttributes); where it binds
     anything else (an attribute declared and not used), its bindings and link are made as asked (relinked: correct,
     and waited on as before). Its questions (the link's status, attributes, uniforms) then answer from finished work.
     Nothing is handed over, waited for or let go across a context lost since the link (stats.lost, given back or not:
     its objects went with that context, and a fence of it never signals): the engine links as before. */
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
  /* THE PROGRAMS LINKED AHEAD on this page (the suites and the lab) */
  aheadReport(){return Object.assign({on:this.aheadOk,psc:!!this.psc},this.ahead);}
  /* A PROGRAM THE DEVICE REFUSED (final review, 13 Dec 2026). A driver may refuse a program every other device links
     (a compile error of its own, a limit). PixiJS 8.23.0 only writes that to the console ("Could not initialize
     shader") and goes on, and every draw with such a program then draws nothing, without a throw: a board with its
     pictures or its shapes missing for the page's life, on a stage that said webgl2 and reported no fault. So each
     program is asked once it has been warmed, where the game starts the stage (the stepped start; _celStepped for the
     celebrations'), before any match can be handed the Surface. Answers false only for a program the context says
     did not link: a lost context answers nothing here and is D12's, and a read that fails is not a refusal. */
  _linked(glProgram){
    const gl=this.gl,r=this.renderer;
    if(!gl||!r||!glProgram||gl.isContextLost())return true;
    try{
      const data=r.shader._getProgramData(glProgram);
      if(!data||!data.program)return true;
      return gl.getProgramParameter(data.program,gl.LINK_STATUS)!==false||gl.isContextLost();
    }catch(_){return true;}
  }
  /* EVERY PROGRAM SAID ANOTHER WAY: one making of a program family (f: make(wd) makes it, wd its wordings kept on the
     stage, only the one program to warm and ask now or undefined for all, drop(L) lets a making go), warmed and asked.
     Answers the family where every program asked linked; false where one refused has a wording left (wd now says it:
     the next round makes the family again, that program in it, every other as it was made); null where one
     was refused in every wording: the making let go, and the fault names the program, with the driver's words for its
     first wording. A program that links in a wording other than as written is noted (worded: its name and wording). */
  _wordedRound(f){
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
      if(!wd.said.has(name))wd.said.set(name,this._said(program));
      const ways=glWays(made?made.fragment:'',this.gl2),at=ways.indexOf(way),next=at<0?undefined:ways[at+1];
      if(next===undefined){
        this._fault(programRefused(name,wd.said.get(name)||''));
        f.drop(L);
        return null;
      }
      wd.ways[name]=next;again=true;
    }
    if(!again)return L;
    f.drop(L);
    return false;
  }
  /* (a family's makings at once, the first time a board needs it: undefined where the stage went away meanwhile) */
  _wordedBuild(f){
    for(;;){
      const L=this._wordedRound(f);
      if(L!==false)return L;
      if(!this.renderer||this.fallen||this._gone())return undefined;
    }
  }
  /* (the same in the stepped start, a making an idle step: undefined where the stage went away meanwhile, or another
     making took its place, f.done) */
  async _wordedStepped(f){
    for(let first=true;;first=false){
      if(!first){await f.step();if(!this.renderer||this.fallen||this._gone()||f.done())return undefined;}
      const L=this._wordedRound(f);
      if(L!==false)return L;
    }
  }
  /* A painter program as a shader, in a wording (painterText: 0 as written), on the stage's own uniforms and atlases */
  _painterShader(v,way){
    const P=this.P,text=painterText(v,way,this.insideHow);
    return new P.Shader({
      glProgram:new P.GlProgram({name:'hr-painter-'+VARIANT_NAMES[v]+(way>0?'-w'+way:''),vertex:text.vertex,fragment:text.fragment,preferredVertexPrecision:'highp',preferredFragmentPrecision:FRAGMENT_PRECISION||'highp'}),
      resources:v===V_MASK?{localUniforms:this.local,uTexture:this.white,uMask:this.masks.src}
        :v===V_GRAD?{localUniforms:this.local,uTexture:this.white,uGrad:this.grads.src}:{localUniforms:this.local,uTexture:this.white}});
  }
  /* A PROGRAM THE DEVICE REFUSED, SAID ANOTHER WAY: program v said in each other wording (PAINTER_WAYS; the ES 3.00
     ones on WebGL 2 alone), an idle step each, warmed and asked as the first was; true once one links (it holds v's
     place from then on, the plain program's as the stage's own shader too), false where the device refused them all
     or the stage went away meanwhile */
  async _reword(v,step){
    for(const way of PAINTER_WAYS){
      if(way<=2&&!this.gl2)continue;
      await step();
      if(!this.renderer||this.fallen||this._gone())return false;
      const shader=this._painterShader(v,way);
      this.shaders[v]=shader;if(v===V_PLAIN)this.shader=shader;
      /* (THE PROGRAMS LINKED AHEAD: this wording's link waited for in idle steps as the first's was) */
      const pre=await this._ahead([shader.glProgram],step);
      if(pre&&(!this.renderer||this.fallen||this._gone())){this._aheadFree(pre);return false;}
      this._aheadTake(pre,shader.glProgram);
      try{this.warm(v);}catch(error){this._fault(error);}
      if(this._linked(shader.glProgram)){this.worded.push(VARIANT_NAMES[v]+way);return true;}
    }
    return false;
  }
  /* A PROGRAM THE DEVICE REFUSED, SAID ANOTHER WAY: the driver's own words for a program it refused, which the engine
     writes to the console alone and then lets go with its shaders. Its two texts compiled again for the reading (a
     compile, no link, nothing bound): the first that fails says why, else the program's link log; on one line, cut to
     PROGRAM_SAID_MAX. '' where nothing can be read (a context lost meanwhile). */
  _said(glProgram){
    const gl=this.gl,r=this.renderer;
    try{
      if(!gl||!r||!glProgram||gl.isContextLost())return '';
      let said='';
      for(const [type,text,which] of [[gl.VERTEX_SHADER,glProgram.vertex,'vertex'],[gl.FRAGMENT_SHADER,glProgram.fragment,'fragment']]){
        const sh=gl.createShader(type);if(!sh)continue;
        gl.shaderSource(sh,String(text||''));gl.compileShader(sh);
        if(!said&&gl.getShaderParameter(sh,gl.COMPILE_STATUS)===false)said=which+': '+(gl.getShaderInfoLog(sh)||'');
        gl.deleteShader(sh);
      }
      if(!said){const data=r.shader._getProgramData(glProgram);if(data&&data.program)said='link: '+(gl.getProgramInfoLog(data.program)||'');}
      return said.replace(/\s+/g,' ').trim().slice(0,PROGRAM_SAID_MAX).trim();
    }catch(_){return '';}
  }
  /* The composites beyond PixiJS's own table, added again whenever the context is new. */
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
        /* the device pixel box is exact where it is right (it knows the canvas's place on the pixel grid); a browser
           whose box disagrees with its own ratio by more than a pixel (seen under device emulation) is not believed */
        let dw=Math.round(cw*dpr),dh=Math.round(ch*dpr);
        if(box&&Math.abs(box.inlineSize-cw*dpr)<=1&&Math.abs(box.blockSize-ch*dpr)<=1){dw=box.inlineSize;dh=box.blockSize;}
        this._size(cw,ch,dw,dh,dpr);
      });
      this._watch();
    }
    document.addEventListener('visibilitychange',this._visible);
  }
  /* The observer asked afresh for the stage canvas: a new observation is answered at the next rendering update with the
     canvas's size where it stands now, whatever it last said (_unpark) */
  _watch(){
    const r=this.resizer,canvas=this.canvas;if(!r||!canvas)return;
    try{r.unobserve(canvas);}catch(_){}
    try{r.observe(canvas,{box:'device-pixel-content-box'});}catch(_){try{r.observe(canvas);}catch(_){}}
  }
  /* THE ADAPTIVE STEPS: the observer's measure is kept (raw), and the backing store made at the active surface's share
     of the screen's density (densityOf): that density times the canvas's CSS size */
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
      /* the backing store is the canvas's own device pixels, exactly (D1: the screen's full density), under D17's
         fallback scale too: only the layers below the lowest crisp one are drawn smaller (_render) */
      this.renderer.resize(dw/dpr,dh/dpr,dpr);
      const g=this.glc||this.canvas;
      if(g.width!==dw)g.width=dw;
      if(g.height!==dh)g.height=dh;
      /* (the bitmap path: the stage canvas shows the bitmaps it is handed; its own size is kept in step for whoever
         reads it, and a size set empties it until the next render, which this change asks for) */
      if(g!==this.canvas){
        if(this.canvas.width!==dw||this.canvas.height!==dh)this.outBytes=0;
        if(this.canvas.width!==dw)this.canvas.width=dw;if(this.canvas.height!==dh)this.canvas.height=dh;
      }
      /* (and the deck's canvas, which on that path shows bitmaps too; on the copy path _deckOut sizes it, and until
         its next pass it holds the buffer of its last) */
      const D=this.deck;
      if(D&&D.path==='bitmap'){
        if(D.el.width!==dw||D.el.height!==dh)D.bytes=0;
        if(D.el.width!==dw)D.el.width=dw;if(D.el.height!==dh)D.el.height=dh;
      }
      /* (THE UPPER DECK'S PATCH WAY: its patches are made again at the new size, _patchOut sizes the canvas) */
      if(D&&D.patch){D.patch.stale=true;D.patch.pend=false;}
    }
    this._show(this.shown);
    this.placementChanged();
  }
  /* D17: the scale a surface was made with, in effect while it is the active one (so never changed inside a match).
     Every layer is rebuilt (its edge pixels grow with the scale); the smaller target is made at the next render. */
  _scaleTo(scale){
    const s=Number.isFinite(scale)?Math.min(1,Math.max(SCALE_MIN,scale)):1;
    if(s===this.scale)return;
    this.scale=s;
    for(const surface of this.surfaces)for(const l of surface.layers){l.changed=true;l.rtDirty=true;}
    if(s===1)this._dropLow();else this._bottomDrop();
    this.dirty=true;this.invalidate();
  }
  /* THE ADAPTIVE STEPS: the active surface's share of the screen's density, in effect from the next frame (a parked
     stage takes it when it is unparked) */
  _densityTo(share){
    const s=share>0&&share<1?share:1;
    if(s===this.dens)return;
    this.dens=s;
    const w=this.raw;
    if(w&&this.devW>0)this._size(w.cw,w.ch,w.dw,w.dh,w.dpr);
  }
  densityFor(share){return densityOf(this.raw?this.raw.dpr:(globalThis.devicePixelRatio||1),share);}
  /* For a match starting now, from the switch the game holds now (the family is this page's GPU's): canvas when the
     switch's canvas list names the family (so a family moved there takes today's canvases from its next match), else
     D17's scale and step. A lab's scale (labScale) holds on a loopback host only. */
  fit(server){
    const plan=serverPlan(server);
    const lab=labScale(),celebrate=celebrationsOn(server),storm=stormFor(plan.storm,this.family);
    if(!plan.gpu)return {canvas:false,scale:lab===null?1:lab,step:'',celebrate,storm};
    const step=stepFor(plan.lighter,this.family);
    if(familyListed(plan.canvas,this.family))return {canvas:true,scale:1,step,celebrate:false,storm};
    return {canvas:false,scale:lab===null?scaleFor(plan.scale,this.family):lab,step,celebrate,storm};
  }
  /* ---- hosts (D8) ---- */
  surface(options){
    if(!this.renderer)throw new Error('stage_not_started');
    /* (a match starts: nothing is read ahead beside it, D19) */
    this.textures?.prefetchStop('match');aheadStop('match');
    const s=new GpuSurface(this,options||{});
    this.surfaces.push(s);
    /* from the first GPU Surface on, the page notes what its Path2D objects and its gradients are made of */
    watchPath2D();watchGradients();askRoundRectStart();
    this.attach(s);
    return s;
  }
  attach(surface){
    if(!this.canvas||!surface||surface.disposed)return;
    this.active=surface;
    this._scaleTo(surface.scale);this.step=surface.step;this._densityTo(surface.dens||1);
    /* the celebrations' programs and buffers before the board's first frame, where its switch has them on */
    if(surface.celebrations)try{this._celBuild();}catch(error){this._fault(error);}
    const root=surface.root;
    if(this.canvas.parentNode!==root||root.firstChild!==this.canvas)root.insertBefore(this.canvas,root.firstChild);
    /* (THE OVATION STORM: a storm is its board's; its WebGPU form's canvas stands over the deck's) */
    if(this.stPlay!==null&&this.stPlay.surface!==surface)this._stormStop();
    this._deckPlace(surface);
    this._stormPlace();
    const bg=backdropOf(root);
    if(bg!==this.background){this.background=bg;try{this.renderer.background.color=bg;}catch(error){this._fault(error);}}
    this._unpark();
    /* (a backing store not measured yet is not shown: _show) */
    this._show(this.shown);
    /* a context lost in the lobby is given up only while a surface is active (its board is the one drawn nowhere) */
    if(this.lost&&!this.lostTimer)this._armGiveUp();
    this.layersChanged();
  }
  surfaceGone(surface){
    const i=this.surfaces.indexOf(surface);if(i>=0)this.surfaces.splice(i,1);
    if(this.active===surface){
      this.active=null;
      const next=this.surfaces[this.surfaces.length-1];
      if(next)this.attach(next);
      else{try{this.canvas?.remove();}catch(_){}this._stormStop();this.stG?.place(null);this._deckPlace(null);this._dropLow();this._bottomDrop();this._keepDrop();clearTimeout(this.lostTimer);this.lostTimer=0;
        /* (a board held back after a context loss went: the next one opens as any does, THE BOARD WHILE THE GRAPHICS ARE
           AWAY) */
        if(this.away&&!this.lost)this._back();
        this._park();this.layersChanged();}
    }
  }
  /* The lobby (no surface on the stage): its backing store goes down to 1 x 1, giving a phone the 5.3 to 11.9 MB it held
     (a 390 x 844 screen at 2x to 3x; twice that where the browser keeps two buffers) between matches, and the size it had is kept, so a board on a root of that size
     draws at once (_unpark); any other waits for the resize observer's measure, and nothing is drawn before it
     (_render). A root of that size is one of that size in layout: the card dialog's replay stands in a root its camera
     scales on screen (CardReplay.applyCam in rivals.js), puts each case's board up in the task that took the last one
     down, and the resize observer, which reads layout, says nothing when only the scale changed, so a size read off the
     screen left every case after the first with a 1 x 1 stage (card replay thread, 12 Dec 2026). */
  _park(){
    if(!this.renderer||!(this.devW>0))return;
    /* (the observer's own measure, which _unpark gives _size again, so a share in effect is taken of it afresh) */
    const raw=this.raw;
    this.parked=raw?{cssW:raw.cw,cssH:raw.ch,devW:raw.dw,devH:raw.dh,dpr:raw.dpr}:{cssW:this.cssW,cssH:this.cssH,devW:this.devW,devH:this.devH,dpr:this.dpr};
    /* (the knockout's target goes with the board, if it still has it) */
    this.cel?.dropTarget();
    this.cssW=this.cssH=this.devW=this.devH=0;
    try{this.renderer.resize(1,1,1);}catch(error){this._fault(error);}
    if(this.glc&&this.glc!==this.canvas){this.glc.width=1;this.glc.height=1;}
    if(this.canvas){this.canvas.width=1;this.canvas.height=1;}
    this._deckEmpty();
    this._show(this.shown);
  }
  /* ---- THE UPPER DECK ---- */
  /* The deck's canvas stands in the root of the active surface while that surface has a deck (Surface.deck), at its
     level; in no page otherwise. */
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
  /* (the lobby: what the deck's canvas held is given back, as the stage's backing store is) */
  _deckEmpty(){
    const D=this.deck;if(!D)return;
    try{
      if(D.path==='bitmap')D.ctx.transferFromImageBitmap(null);
      D.el.width=1;D.el.height=1;D.bytes=0;
      if(this.out){this.out.transferFromImageBitmap(null);this.outBytes=0;}
      /* (THE UPPER DECK'S PATCH WAY: the strip goes with them) */
      if(D.patch)D.patch.empty();
    }catch(error){this._fault(error);}
  }
  /* A pass just drawn, brought to the page (deckPath has the two ways): the deck's, to its canvas, counted; and on the
     bitmap path the lower pass, to the stage canvas. */
  _deckOut(D){
    const g=this.glc;
    if(D.path==='bitmap')D.ctx.transferFromImageBitmap(g.transferToImageBitmap());
    else{
      const c=D.el,w=g.width,h=g.height;
      if(c.width!==w||c.height!==h){c.width=w;c.height=h;}
      const x=D.ctx;x.globalCompositeOperation='copy';x.drawImage(g,0,0);
      /* (THE UPPER DECK'S PATCH WAY, a frame it sent the copy way: the deck's canvas now holds a whole buffer) */
      const PW=D.patch;
      if(PW){PW.whole=true;PW.builtN=0;PW.last=2;if(D.path==='patch'){D.fulls++;if(PW.why)D.fullBy[PW.why]=(D.fullBy[PW.why]||0)+1;}}
    }
    D.bytes=g.width*g.height*4;
    D.copies++;
  }
  _lowOut(){const g=this.glc;this.out.transferFromImageBitmap(g.transferToImageBitmap());this.outBytes=g.width*g.height*4;}
  /* what the suites, the labs and the phone round read: the path, the passes brought to the deck's canvas, and the
     lower passes drawn while a deck is up (on the copy path one follows every deck pass); and of THE UPPER DECK'S
     PATCH WAY: the frames with a strip read, the patches put on the deck's canvas, the pixels read in all, the bytes
     the strip holds now, the frames that took the copy way (copies counts them too) and why (fullBy, DeckPatch.why),
     whether a fault dropped the page to the copy way (path then reads 'copy'), and the boxes between at the last
     read with their pixels */
  deckInfo(){
    const D=this.deck;if(!D)return null;
    const PW=D.patch;
    return {path:D.path,copies:D.copies,lows:D.lows,shown:D.shown,on:!!D.el.parentNode,
      reads:D.reads,patches:D.patches,patchPx:D.patchPx,stripBytes:PW?PW.stripBytes():0,fulls:D.fulls,fullBy:{...D.fullBy},dropped:D.dropped,
      boxes:PW?PW.boxN:0,boxPx:PW?PW.boxPx:0,
      /* (THE LATE READ: lates, the reads brought in a render after they were made; 0 on a page that reads at once) */
      lates:D.lates,
      /* (the page thread's milliseconds this way has taken, summed: the boxes read and the plan; the strip drawn and
         read and the patches cleared out of the targets; the pixels' loop; the puts. One phone run splits the cost.) */
      ms:[Math.round(D.ms[0]*10)/10,Math.round(D.ms[1]*10)/10,Math.round(D.ms[2]*10)/10,Math.round(D.ms[3]*10)/10]};
  }
  /* THE UPPER DECK'S PATCH WAY, a frame's plan: the boxes between read off the page, and the patches the deck's draws
     make of them. True where this frame goes the patch way. */
  _patchPlan(D,surface,layers,from){
    const PW=D.patch,t=performance.now();
    try{
      PW.boxes(surface,t);
      const ok=PW.plan(layers,from);
      D.ms[0]+=performance.now()-t;
      return ok;
    }catch(error){this._patchDrop(D,error);return false;}
  }
  /* (whether a deck layer's target is not what the patches were built from: freed while idle, or laid another way;
     a layer that was recorded again, where the print vouches for its draws in the boxes (vouched: THE READ ONLY WHERE
     A PATCH'S DRAWS CHANGED), is made again from the same draws there, and is not old for that) */
  _patchOld(layers,from,held,vouched){
    for(let i=from;i<layers.length;i++){
      const l=layers[i],bit=deckBit(i,from);
      if(!l.place.visible||l.n===0||!(bit&held))continue;
      const dirty=l.rtDirty&&!(bit&vouched&&l.rt);
      /* (a layer built by THE CELLS THAT NEED A TARGET is old once it is built again; its way is its build's) */
      if(l.pack===true){if(dirty)return true;continue;}
      if(dirty||l.isoWay!==this._isoWay(l))return true;
    }
    return false;
  }
  /* THE UPPER DECK'S PATCH WAY, a frame's patches brought to the deck's canvas, once its layers are isolated whole:
     the strip drawn and read, each patch put in its place, what the canvas held before and holds no more cleared.
     The stage's pass then lays the deck's layers round what the canvas holds (THE PATCHES LEFT OUT). */
  _patchOut(D,layers,from){
    const PW=D.patch,gl=this.gl,g=this.glc,w=g.width,h=g.height,t0=performance.now(),m2=D.ms[2],m3=D.ms[3];
    this._patchCanvas(D);
    const n=PW.n,R=PW.rect,RW=PW.readW,used=PW.usedH;
    if(!PW.late){
      if(n>0){
        this._patchStrip(PW);
        /* one read of the rows and the columns used (premultiplied, top row first), on the strip's own framebuffer;
           the two buffers are the strip's size and are made again only with it */
        this._patchBufs(PW,RW*used*4,PW.stripW*Math.max(used,PW.rt.source.pixelHeight)*4);
        gl.readPixels(0,0,RW,used,gl.RGBA,gl.UNSIGNED_BYTE,PW.px8);
        D.reads++;D.patchPx+=PW.px;D.readPx+=RW*used;
      }
      PW.readMask=n>0?PW.mask:0;PW.readVec=n>0?PW.vec:0;PW.readPrint.set(PW.print);if(n===0)PW.readPrint.fill(0);
      this._patchPut(D,PW,n,R,PW.slot,RW);
    }else{
      /* THE LATE READ. The read that was out is in already (_patchIn, before this frame asked anything of the
         context). This frame's strip is read only where the canvas does not hold this frame already (a deck layer
         changed, or the patches are other rectangles): into the buffer, which asks nothing of the page, and a frame
         is asked for to bring it in. A frame with no patch has nothing to wait for: what the canvas held is cleared
         now. */
      if(PW.fresh||!PW.same()){
        if(n>0){
          this._patchStrip(PW);
          const bytes=RW*used*4;
          if(!PW.pbo){PW.pbo=gl.createBuffer();PW.pboBytes=0;}
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER,PW.pbo);
          try{
            /* (the buffer is the strip's size, and comes down with it) */
            const cap=Math.max(bytes,PW.stripW*PW.rt.source.pixelHeight*4);
            if(PW.pboBytes!==cap){PW.pboBytes=cap;gl.bufferData(gl.PIXEL_PACK_BUFFER,cap,gl.STREAM_READ);}
            gl.readPixels(0,0,RW,used,gl.RGBA,gl.UNSIGNED_BYTE,0);
          }finally{gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);}
          gl.flush();
          PW.pendRect.set(R.subarray(0,4*n));PW.pendSlot.set(PW.slot.subarray(0,2*n));PW.pendW=RW;PW.pendH=used;
          PW.pendN=n;PW.pend=true;
          D.reads++;D.patchPx+=PW.px;D.readPx+=RW*used;PW.readMask=PW.mask;PW.readVec=PW.vec;PW.readPrint.set(PW.print);
          this.invalidate();
        }else{PW.readMask=0;PW.readVec=0;PW.readPrint.fill(0);if(PW.builtN>0)this._patchPut(D,PW,0,R,PW.slot,RW);}
      }
      /* (the stage's pass leaves out what the canvas holds, the frame before's patches) */
      const on=PW.builtN>0||PW.pend;
      if(D.shown!==on){D.shown=on;this._show(this.shown);}
    }
    D.ms[1]+=performance.now()-t0-(D.ms[2]-m2)-(D.ms[3]-m3);
    PW.stale=false;
    D.bytes=w*h*4;
  }
  /* (the deck's canvas at the context's size, and emptied of the whole pass a frame of the copy way left on it) */
  _patchCanvas(D){
    const PW=D.patch,g=this.glc,c=D.el,w=g.width,h=g.height;
    if(c.width!==w||c.height!==h){c.width=w;c.height=h;PW.builtN=0;PW.whole=false;PW.pend=false;}
    if(PW.whole){const x=D.ctx;x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);PW.whole=false;PW.builtN=0;}
  }
  /* THE LATE READ, the read that is out brought in: its bytes off the buffer (the passes it waited for were issued a
     render ago) and its patches onto the deck's canvas, which then holds that frame's. The render calls it before it
     asks anything of the context for its own frame: taking a buffer's bytes is answered in the context's order too,
     after whatever was asked before it. */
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
  /* (THE STRIP'S SIZE, the strip drawn for this frame's patches and left bound for the read) */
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
    if(!PW.root3){
      const draw=new P.RenderContainer({render:r=>this._drawStrip(r)});
      PW.root3=new P.Container();PW.root3.addChild(draw);
    }
    this.fc.targets++;
    this.renderer.render({container:PW.root3,target:PW.rt,clear:true,clearColor:DECK_CLEAR});
    this.renderer.renderTarget.bind({target:PW.rt,clear:false});
  }
  /* (the bytes read and the straight-alpha bytes handed to the deck's canvas: at least `bytes`, made with `room`) */
  _patchBufs(PW,bytes,room){
    if(PW.px8&&PW.px8.length>=bytes)return;
    const cap=Math.max(bytes,room|0);
    PW.px8=new Uint8Array(cap);PW.px32=new Uint32Array(PW.px8.buffer);
    PW.out8=new Uint8ClampedArray(cap);PW.out32=new Uint32Array(PW.out8.buffer);
  }
  /* (n patches R, in their slots S of a read RW columns wide, onto the deck's canvas; what the canvas held before and
     is not put again in the same place is cleared first) */
  _patchPut(D,PW,n,R,S,RW){
    const x=D.ctx,B=PW.built;
    for(let i=0;i<PW.builtN;i++){
      const a=4*i;
      let again=false;
      for(let q=0;q<n&&!again;q++){const b=4*q;again=R[b]===B[a]&&R[b+1]===B[a+1]&&R[b+2]===B[a+2]&&R[b+3]===B[a+3];}
      if(!again)x.clearRect(B[a],B[a+1],B[a+2]-B[a],B[a+3]-B[a+1]);
    }
    PW.builtN=0;
    if(!(n>0))return;
    const t1=performance.now();
    /* each patch out of its slot, premultiplied to straight alpha (a pixel is four bytes R, G, B, A: read as one
       number, alpha is its top byte on every device the game runs on), and onto the deck's canvas. A pixel the
       same as the one before it takes that one's answer: most of a patch is clear, and a wash over the board is
       one colour from end to end. */
    const I32=PW.px32,O32=PW.out32,O8=PW.out8,T=deckStraight(),A=PW.outAt;
    let off=0,pv=0,po=0;
    for(let i=0;i<n;i++){
      const pw=R[4*i+2]-R[4*i],ph=R[4*i+3]-R[4*i+1],sx=S[2*i],sy=S[2*i+1];
      A[i]=off;
      for(let row=0;row<ph;row++){
        let s=(sy+row)*RW+sx;
        for(const e=s+pw;s<e;s++){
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
    /* (one ImageData a patch, on purpose: a put hands the browser its ImageData's whole buffer, so one over the
       whole strip with a rectangle a put would hand over the strip once a patch) */
    for(let i=0;i<n;i++){
      const x0=R[4*i],y0=R[4*i+1];
      x.putImageData(new ImageData(O8.subarray(4*A[i],4*A[i+1]),R[4*i+2]-x0,R[4*i+3]-y0),x0,y0);
    }
    D.patches+=n;
    B.set(R.subarray(0,4*n));PW.builtN=n;
    D.ms[2]+=t2-t1;D.ms[3]+=performance.now()-t2;
  }
  /* THE PATCHES LEFT OUT (13 Dec 2026). Inside a patch the deck's pixels are the deck's canvas's, over the page's
     element, so the stage must not lay them there a second time. The patches were cleared out of each deck layer's
     target after the read: one more pass a layer on a target it had to load and store whole, and a target with
     holes could not feed the next frame's strip, so every deck layer was drawn again on every frame that made
     patches, changed or not, in front of the read (which waits for all of it). Now the targets stay whole and the
     stage's pass leaves the patches out: layer l's rectangles (isoCells, or its whole box) less the n patches the
     deck's canvas holds (PW.built), in the stage's device pixels, into this.pieces; the pass lays the layer's one
     quad under a scissor on each, so every pixel laid is the pixel the whole quad lays. Returns their count. */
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
        /* (each rectangle the patch meets leaves four at most: over it and under it at the rectangle's width, and
           beside it between them) */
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
  /* (a frame's patches out; true where the read failed: the frame is then drawn without its patches, the deck's
     layers whole on the stage, and the next the copy way) */
  _patchFrame(D,layers,from,shown){
    try{this._patchOut(D,layers,from);D.patch.last=1;return false;}
    catch(error){
      this._patchDrop(D,error);D.shown=false;this._show(shown);
      for(let i=from;i<layers.length;i++){const l=layers[i];if(l.place.visible&&l.n>0&&l.rtDirty){try{this._isolate(l);}catch(_){}}}
      return true;
    }
  }
  /* (THE STRIP'S SIZE: a render of this way that read nothing needed no row of the strip) */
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
  /* (the strip's scene: every deck layer's target laid into every patch it meets, as _drawScene lays it over the
     stage: the same quad, under a scissor on the patch's slot, moved so the patch's corner is the slot's) */
  _drawStrip(r){
    const D=this.deck,PW=D&&D.patch;if(!PW)return;
    const gl=this.gl,layers=this.layers,n=PW.n,R=PW.rect,S=PW.slot,V=this.compVerts,U=this.compU32,lay=this._lay(0);
    this.local.uniforms.uScale=1;
    gl.enable(gl.SCISSOR_TEST);
    try{
      for(let i=PW.from;i<layers.length;i++){
        const l=layers[i],p=l.place;
        if(l.pack===true){
          /* (THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: its lay, the quads of its cells, into every patch
             they meet; all it holds under a patch is in those cells) */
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
  /* THE UPPER DECK'S PATCH WAY given up for the page's life: one fault, and the copy way from the next frame on. The
     Surface is never given up for it. */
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
  /* A root of the parked size takes it back at once; "of that size" is within half a device pixel, and any other root
     has the observer asked afresh (_watch). The two reads disagree where layout runs in device pixels, as on an Android
     phone (zoom for DSF) or under a page zoom: the observer's contentRect is snapped to 1/64 CSS px and the computed
     style is not, up to 0.014 CSS px apart for the same box. A check within 0.01 then missed, and as the canvas left
     its old root and stood in the new one in the same task (CardReplay.play from its second case on, a board put up
     again in one task) the observer saw no change and never said a word: the stage stayed unmeasured and hidden, the
     board's HUD over the arena's backdrop with no stage or performer (owner, 14 Dec 2026, the card dialog on the web
     on Android). A root that does differ within the half pixel is measured again by the observer at its next update. */
  _unpark(){
    const p=this.parked;this.parked=null;
    if(!p||this.devW>0||!this.canvas)return;
    let w=NaN,h=NaN;try{const cs=getComputedStyle(this.canvas);w=parseFloat(cs.width);h=parseFloat(cs.height);}catch(_){w=h=NaN;}
    const dpr=globalThis.devicePixelRatio||1,near=0.5/dpr;
    if(dpr===p.dpr&&Math.abs(w-p.cssW)<near&&Math.abs(h-p.cssH)<near){this._size(p.cssW,p.cssH,p.devW,p.devH,p.dpr);return;}
    this._watch();
  }
  /* A render target is taken off the shader before it is destroyed (the engine warns about one destroyed while bound) */
  unbind(source){
    if(!source||!this.shaders)return;
    for(const sh of this.shaders)if(sh.resources.uTexture===source)sh.resources.uTexture=this.white;
  }
  _dropLow(){const t=this.lowRT;if(!t)return;this.lowRT=null;this.unbind(t.source);try{t.destroy(true);}catch(_){}}
  /* THE STILL BOTTOM OF THE BOARD, KEPT. _bottomOld: the kept picture is no picture of the board any more (its
     target stays for the next one). _bottomDrop: the target goes too (the Surface went, D17's scale came, the rule
     was stopped). */
  _bottomOld(){
    const B=this.bottom;
    if(!(B.k>0))return;
    /* (a picture that went old before it paid for its making: the next waits twice as long) */
    B.need=B.used<BOTTOM_PAYS?Math.min(BOTTOM_NEED_MAX,B.need*2):BOTTOM_STILL;
    B.k=0;B.layers.length=0;B.stamps.length=0;this.stats.bottomOld++;
  }
  _bottomDrop(){
    const B=this.bottom,t=B.rt;
    B.k=0;B.layers.length=0;B.stamps.length=0;
    if(!t)return;
    B.rt=null;this.unbind(t.source);try{t.destroy(true);}catch(_){}
  }
  /* what a lower layer fills where it is drawn, in device pixels: its own draws', or its target's lay */
  _bottomCover(l){
    const p=l.place;
    if(!p.visible||l.n===0)return 0;
    if(l.pack===true)return this._pkCover(l)*this._k2(p,1);
    if(l.isolated||p.opacity<1)return l.iso&&!l.isoNone?l.iso[2]*l.iso[3]*this._k2(p,1):0;
    return (l.cover||0)*this._k2(p,1);
  }
  /* the figures' layer's place among the lower layers (the list's first `from`), else from (THE LIGHT BEHIND THE
     PERFORMER: the kept bottom stops under it while beams or dust are to be drawn there) */
  _figuresAt(layers,from){
    for(let i=0;i<from;i++)if(figuresLayer(layers[i]))return i;
    return from;
  }
  /* How many of the lower layers (the list's first `from`) this lower pass takes from the kept target. Called once a
     lower pass, after the frame's builds and targets and before the pass's own variables are set. */
  _bottomPlan(layers,from){
    const B=this.bottom,n=this.lowN;
    for(let i=0;i<from;i++){const l=layers[i];if(l.stampSeen!==l.stamp){l.stampSeen=l.stamp;l.stillAt=n;}}
    if(!this.bottomOk||BOTTOM_FORCE==='off'||!(from>0)||this.scale<1){if(B.rt)this._bottomDrop();return 0;}
    const view=this.renderer.view,root=view&&view.texture?view.texture.source:null;
    if(!root)return 0;
    /* the kept picture: still the board's bottom? */
    let good=B.k>0&&B.rt!==null&&B.k<=from&&B.bg===this.background&&B.epoch===this.stats.restored
      &&B.rt.source.pixelWidth===root.pixelWidth&&B.rt.source.pixelHeight===root.pixelHeight&&B.rt.source._resolution===root._resolution;
    if(good)for(let i=0;i<B.k;i++)if(layers[i]!==B.layers[i]||layers[i].stamp!==B.stamps[i]){good=false;break;}
    if(B.k>0&&!good)this._bottomOld();
    if(n<B.hold)return 0;
    /* the run that has been still: BOTTOM_STILL passes to be kept at all, BOTTOM_GROW to lengthen a kept one */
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
  /* The kept picture made: the lower pass's first k layers over its clear, into a target of the screen's own pixel
     size and resolution with the screen's own projection (flipY). False where it cannot be made so (a size that is
     not the screen's, a fault): the pass draws its layers as before and the rule rests for the page's life. */
  _bottomMake(layers,k,root,cover){
    const B=this.bottom,P=this.P;
    try{
      if(B.rt&&(B.rt.source.pixelWidth!==root.pixelWidth||B.rt.source.pixelHeight!==root.pixelHeight||B.rt.source._resolution!==root._resolution))this._bottomDrop();
      if(!B.rt){
        B.rt=P.RenderTexture.create({width:root.width,height:root.height,resolution:root._resolution,antialias:false});
        /* (the engine rounds a size to whole pixels when a texture is resized, as it did the root's, and not when one
           is made: the same call the root's size went through, so the two hold the same numbers) */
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
  /* ---- the frame loop (D7) ---- */
  add(task){this.tasks.push(task);this.invalidate();return ()=>{const i=this.tasks.indexOf(task);if(i>=0)this.tasks.splice(i,1);};}
  /* THE WRITER'S FRAMES ALONE (16 Dec 2026, the Telegram slowness thread and the match interruptions thread). The match's
     frame writer presents at the end of every frame it draws (present), and that present is what the stage shows. The
     stage's own frame, asked for every frame while anything on it changed or played, ran as well, before the writer's
     in the same animation frame: it measured the page (_measure: three boxes read, a style pass forced before the
     writer's own changes) and then left its drawing to the present (the lab's busy match at 4x CPU, 1x and the base
     look: the stage's own frame ran in 77% of the match's frames and drew in 0.2% of them, 1.1 ms of the page's 13.7
     a frame). And a frame always due defeated the writer's breath (rivals.js, THE BREATH: after a frame of 100 ms or
     more it asks its next one from a timer, so the page's timers get in first): the weakest Telegram phones' timers
     waited behind frame after frame, the freeze watch's beat with them. So while a writer presents (it presented
     within WRITER_HOLD_GAPS of its own last interval between presents, at least WRITER_HOLD_MIN_MS, at most
     WRITER_HOLD_MAX_MS), the stage asks no frame of its own: a change waits for the writer's next present, which draws
     it and runs the stage's tasks, and its frame time is the writer's. A writer that stops presenting (the board let go,
     a loop that ends) hands the frames back: one timer (_writerWatch) asks the stage's own frame once the hold has run
     out with no present, so nothing waits longer than the hold. Where nothing presents, as before. */
  invalidate(){
    if(this.raf||!this._runnable())return;
    const now=performance.now();
    if(this._writerOn(now)){if(!(this.askedAt>this.last))this.askedAt=now;this._writerWatch(now);return;}
    this.askedAt=now;this.raf=requestAnimationFrame(this._tick);
  }
  _writerOn(now){
    if(!(this.presentAt>=0)||now<this.presentAt)return false;
    return now-this.presentAt<Math.min(WRITER_HOLD_MAX_MS,Math.max(WRITER_HOLD_MIN_MS,WRITER_HOLD_GAPS*this.presentGap));
  }
  _writerWatch(now){
    if(this.writerTimer)return;
    const hold=Math.min(WRITER_HOLD_MAX_MS,Math.max(WRITER_HOLD_MIN_MS,WRITER_HOLD_GAPS*this.presentGap));
    this.writerTimer=setTimeout(this._writerLate,Math.max(1,Math.ceil(hold-(now-this.presentAt))));
  }
  _writerLate(){
    this.writerTimer=0;
    if(this.raf||!this._runnable())return;
    const now=performance.now();
    if(this._writerOn(now)){this._writerWatch(now);return;}
    this.askedAt=now;this.raf=requestAnimationFrame(this._tick);
  }
  /* A lost context or a stage given up draws nothing, so it asks for no frame either: a changed layer would keep the loop
     asking 60 times a second through a loss, and for good after a fallback (picture store's notes, 11 Dec). The context
     coming back asks again (_restored). */
  _runnable(){
    if(!this.renderer||!this.active||this.lost||this.fallen||document.visibilityState==='hidden')return false;
    /* (and a board held back after the context came back runs no frame until its pictures are: _held) */
    if(this.away&&this._held())return false;
    return this.tasks.length>0||this.dirty||this._anyChanged()||this._lateDue();
  }
  /* (THE LATE READ: a read of the deck's strip is out, to be brought in by the next render) */
  _lateDue(){const D=this.deck,PW=D&&D.patch;return !!PW&&PW.pend===true&&D.path==='patch';}
  _anyChanged(){for(const l of this.active?.layers||[])if(l.changed)return true;const ms=this.nowMs>0?this.nowMs:performance.now();return this._celWants(ms)||this._showWants(ms)||this._trickWants(ms)||this.stPlay!==null;}
  /* a Trick's look playing (THE TRICK LOOKS) */
  _trickWants(ms){return this.tl!==null&&!!this.active?.trickOn&&this.tl.wants(ms);}
  /* a show lights' mood, glint or beam's swing playing (THE SHOW LIGHTS ask for no other frame) */
  _showWants(ms){return this.showL!==null&&!!this.active?.showOn&&this.showL.wants(ms,this.active);}
  /* a celebration alive (or the frame that clears its last pieces): the scene is drawn every frame until it ends */
  _celWants(ms){return this.cel!==null&&!!this.active?.celebrations&&this.cel.wants(ms);}
  _visible(){
    /* (the wait for a lost context counts the page's time in view only: THE BOARD WHILE THE GRAPHICS ARE AWAY) */
    if(document.visibilityState==='hidden'){if(this.raf){cancelAnimationFrame(this.raf);this.raf=0;}clearTimeout(this.lostTimer);this.lostTimer=0;}
    else{
      if(this.lost&&this.active&&!this.fallen&&!this.lostTimer)this._armGiveUp();
      this.next=0;this.last=-1;this.dirty=true;this.invalidate();
    }
  }
  _tick(now){
    this.raf=0;
    if(!this._runnable())return;
    /* (THE WRITER'S FRAMES ALONE: a frame asked for before a writer began presenting is the writer's to draw) */
    const pn=performance.now();
    if(this._writerOn(pn)){if(!(this.askedAt>this.last))this.askedAt=pn;this._writerWatch(pn);return;}
    const p=pace(this.next,now,this.paceMs);
    if(!p.run){this.raf=requestAnimationFrame(this._tick);return;}
    this.next=p.next;
    const gap=this._frameAt(now);
    for(const task of this.tasks.slice()){try{task(now,gap);}catch(error){this._fault(error);}}
    try{this._render(false,true);}catch(error){if(this._threw(error))this.fallBack('fault');}
    if(this._runnable()&&!this.raf){this.askedAt=now;this.raf=requestAnimationFrame(this._tick);}
  }
  /* A frame of the stage's, once a frame (its own or the writer's, present): the interval since the last. An interval is
     the lab's frame time only where this frame was asked for within a frame of the last one (the stage had work on every
     frame between them); a stage resting between changes counts none. */
  _frameAt(now){
    if(this.last>=0&&now<=this.last)return 0;
    const gap=this.last<0?0:now-this.last;
    if(this.last>=0&&this.askedAt>=0&&this.askedAt-this.last<=1.5*(this.paceMs>FRAME_MS?this.paceMs:FRAME_MS)){
      this._gap(gap);
      /* (THE OVATION STORM's room: the working frames' time-weighted mean over about the last STORM_ROOM_MS) */
      if(gap>0)this.stRoomMs=this.stRoomMs>0?this.stRoomMs+(gap-this.stRoomMs)*Math.min(1,gap/STORM_ROOM_MS):gap;
    }
    this.last=now;this.nowMs=now;this.frame++;this.stats.frames++;
    if(gap>this.stats.longest&&this.stats.frames>60)this.stats.longest=gap;
    return gap;
  }
  /* Draws now what changed, in the frame it was drawn in (Scenery, 11 Dec). The match's frame writer calls it at the
     end of its frame, once the board and the effects have drawn (rivals.js parkPresent). Without it the stage's own
     frame, asked for during the writer's, ran first in the next frame and showed the one before: the scene a frame
     behind the page's elements and canvases over it (held-clock lab at 3x: 1 to 3% of the screen on a frame where a
     pose changes, 0.03% with it). The stage's own frame stays for a change made anywhere else, and for its tasks. The
     frame's time is the animation frame's (document.timeline), so a frame the stage draws here counts as its own does. */
  present(T){
    /* (THE DISPLAY'S OWN PACE: the period the writer's board is drawn at, kept for the stage's own frames; a caller
       that hands none leaves it) */
    if(typeof T==='number')this.paceMs=T>0&&T<1000?T:0;
    let now=performance.now();
    /* (THE WRITER'S FRAMES ALONE: this present is the writer's frame; the stage's own frame asked for before it has
       nothing left to do) */
    const pn=now;
    try{const t=document.timeline?.currentTime;if(typeof t==='number'&&t>0&&t<=now)now=t;}catch(_){}
    if(now>this.presentFt){if(this.presentFt>=0)this.presentGap=now-this.presentFt;this.presentFt=now;}
    this.presentAt=pn;
    if(this.raf){cancelAnimationFrame(this.raf);this.raf=0;}
    /* (what the stage's own frame would have done this frame, the writer's frame does: its tasks, and a render that
       measures the page and draws what changed, whenever the stage has either to do; once a frame) */
    if(!this._runnable())return false;
    const p=pace(this.next,now,this.paceMs);if(p.run)this.next=p.next;
    /* The stage's tasks run once a stage frame, from whichever of the two opens it (picture store, 11 Dec): where the
       writer's frame came first and took the pace, the stage's own frame after it in the same animation frame is told
       to wait, and its tasks would get a turn only on frames where the board changed nothing. */
    const opens=this.last<0||now>this.last,gap=this._frameAt(now);
    this.presentFrame=this.frame;
    if(opens)for(const task of this.tasks.slice()){try{task(now,gap);}catch(error){this._fault(error);}}
    /* (a second present in the same frame renders only where something changed since the first) */
    let drawn=false;
    if(opens||this.dirty||this._anyChanged()||this._lateDue())try{drawn=this._render()===true;}catch(error){if(this._threw(error))this.fallBack('fault');}
    /* (still something to draw on the next frame: asked for now, as the stage's own frame would have asked, and drawn by
       the writer's next present, or by the stage's own frame if none comes within the hold) */
    if(this._runnable()){this.askedAt=now;this._writerWatch(pn);}
    return drawn;
  }
  /* Renders now if anything changed (D6). Also what the fixtures call to draw without waiting for a frame. */
  renderNow(){try{this._render(true);}catch(error){if(!this._threw(error))return;if(this.active?.strict)throw error;this.fallBack('fault');}}
  /* A FRAME THAT THREW ON A CONTEXT GONE UNDER IT (15 Dec 2026): a phone's graphics process can die while the page
     draws, and the context says so only once something asks it (a program's link, a read). A frame that throws while
     the context says lost (heard now, _gone) met the loss (D12), not a fault of the board's: the stage waits for the
     context as for any loss (the board without its pictures meanwhile) and draws the board again once it is back. Any
     other throw is a fault, reported, and its caller gives the Surface up. Answers whether it was a fault. */
  _threw(error){
    if(this._gone()){this.isoLayer=null;this.stats.lostThrows++;return false;}
    this._fault(error);return true;
  }
  _gap(ms){const s=this.stats,i=Math.min(GAP_BINS-1,Math.max(0,Math.round(ms)));s.gaps[i]++;if(ms>s.gapMax)s.gapMax=ms;}
  _render(force,tick){
    const surface=this.active;
    if(!surface||this.fallen||!this.renderer||this._gone())return false;
    /* (a board held back after the context came back draws nothing until its pictures are up again, the fixtures'
       renderNow too: THE BOARD WHILE THE GRAPHICS ARE AWAY) */
    if(this.away&&this._held())return false;
    /* a backing store not measured yet (the stage's first size, or its root's after the lobby) draws nothing: the
       resize observer's measure comes before the next frame */
    if(!(this.devW>0&&this.devH>0))return false;
    this._measure(surface);
    const layers=this._ordered(surface);
    /* THE UPPER DECK: its layers are the list's from the first one in the page at the deck's level (the list is in
       stacking order, the layers off the page at its end); `up` and `low` say which pass has something new to show */
    const D=this.deck&&surface.deckZ>0?this.deck:null;
    let from=layers.length;
    if(D)for(let i=0;i<layers.length;i++){const l=layers[i];if(l.el.isConnected&&l.place.z>=surface.deckZ){from=i;break;}}
    const now=this.nowMs>0?this.nowMs:performance.now(),cel=surface.celebrations?this.cel:null;
    /* (a celebration asks for one drawing a stage frame. Where the match's frame writer presents (it did within the
       last two stage frames), the stage's own frame leaves it to present(), which draws it with the writer's changes
       of the same frame: a drawing for it first and the writer's after it drew the whole scene twice a frame (Lab,
       12 Dec). A writer that stops presenting hands it back to the stage's own frames within two frames.) */
    const writer=tick===true&&this.presentFrame>=this.frame-2;
    /* (THE CELEBRATIONS are the lower pass's last draw, so one that wants a drawing asks for that pass) */
    let low=this.dirty||force===true,up=low;
    /* (THE STILL BOTTOM OF THE BOARD, KEPT: whatever marked the whole stage, or asked for everything drawn, makes
       the kept picture old) */
    if(this.dirty||force===true){this._bottomOld();this.bottom.hold=this.lowN+this.bottom.need;}
    /* (THE READ ONLY WHERE A PATCH CHANGED: the deck layers that changed, every one where the whole stage is to be drawn) */
    let upBits=up?0xffffffff:0;
    if(cel!==null&&!writer&&(cel.queue.length>0||this.celAt!==now&&cel.wants(now)))low=true;
    /* (THE SHOW LIGHTS draw in the lower pass too, and ask for it only while a mood, a glint or a beam's swing plays) */
    const show=surface.showOn&&surface.showTold&&!this.showOff?this.showL:null;
    if(show!==null&&!writer&&show.wants(now,surface))low=true;
    /* (THE TRICK LOOKS draw in the lower pass too, and ask for it while one plays) */
    const trick=surface.trickOn&&!this.tlOff?this.tl:null,looking=trick!==null&&trick.wants(now);
    if(looking&&!writer)low=true;
    for(let i=0;i<layers.length;i++){const l=layers[i];if(l.changed||l.placeChanged){if(i<from)low=true;else{up=true;upBits|=deckBit(i,from);}}}
    /* (THE LATE READ: a read that is out is brought in by the next render though nothing changed; where the match's
       frame writer presents, by its present(), so the stage's own frame before it does not draw the scene twice) */
    if(!writer&&this._lateDue())low=true;
    /* THE OVATION STORM: its WebGPU form draws on its own canvas, once a stage frame, whatever the passes draw; its
       WebGL form asks for a pass (below, once it is known which), and for one more after it ends, to clear it */
    const stP=this.stPlay,stDraw=stP!==null&&!writer&&this._stormFrame(stP,now);
    if(!low&&!up&&!stDraw)return false;
    /* The stage is on screen only while a layer has something on it: an opaque canvas with nothing drawn would hide
       what the root shows behind the board, where today's transparent canvases show it (a Surface no module draws on
       yet changes nothing on screen). */
    let shown=false,upShown=false;
    for(let i=0;i<layers.length;i++){const l=layers[i];if(l.place.visible&&l.n>0){if(i<from)shown=true;else upShown=true;}}
    /* THE OVATION STORM's WebGL form over everything the stage draws, the closing curtain and the won stage among it (the
       air, on the deck): the deck's pass's last draw where the deck is drawn whole (its bitmap and copy ways) and shows
       something; else the lower pass's last, after the deck's layers where that pass lays them (the patch way). The
       frame after it ends draws the pass it was in again. */
    let stUp=false;
    if(stDraw){
      const wantUp=this.stPlay!==null?!!D&&D.path!=='patch':this.stWas==='up';
      if(wantUp&&D&&D.path!=='patch'&&upShown){up=true;stUp=true;}else low=true;
    }
    /* THE UPPER DECK'S PATCH WAY: whether this frame goes it (patch: one pass on the stage canvas, the deck's layers
       in it, and the deck's canvas only the patches). The plan reads the page's boxes and the layers' lists, not
       what a build makes of them, and comes before the builds: a deck layer's build is told the frame's patches
       (THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET). */
    let PW=D&&D.path==='patch'?D.patch:null,patch=false,deckNew=false,redo=false;
    if(PW){
      if(shown&&upShown)patch=this._patchPlan(D,surface,layers,from);
      else if(shown){patch=true;PW.n=0;PW.px=0;PW.from=from;PW.why='';PW.mask=0;}
      else PW.why='bare';
      PW=D.patch;
      if(!PW){patch=false;low=true;up=true;}
    }
    /* THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: the layers built that way this frame (_packWant), and for a
       deck layer of the patch way the patches its cells give way to; a layer built the other way, or for other
       cells, is built again */
    for(let i=0;i<layers.length;i++){
      const l=layers[i];
      if(!l.place.visible||l.n===0)continue;
      const over=patch&&i>=from,want=this._packWant(l,over),fn=want&&over?PW.n:0,fr=fn>0?PW.rect:null;
      if(!l.changed&&l.built&&(want!==l.packWas||(want&&l.pkForceDiffers(fr,fn)))){l.changed=true;if(i<from)low=true;else{up=true;upBits|=deckBit(i,from);}}
      l.packNext=want;l.pkForceR=fr;l.pkForceN=fn;
    }
    /* built until the atlases hold the frame. A build that found the coverage atlas full frees the shelves no layer
       reads, and the layers that found no room build again; the next time it is emptied and every layer that reads
       it builds again; then it is made larger (MaskAtlas.settle). The gradient atlas is emptied at once. */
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
        /* a larger atlas: no shader may still read the old one when it is destroyed */
        this.unbind(src);
        this.shaders[V_MASK].resources.uMask=M.src;
        try{src.destroy();}catch(_){}
      }
    }
    M.flush();G.flush();
    /* THE UPPER DECK'S PATCH WAY: whether what the deck's canvas and the deck layers' targets hold is to be made
       again (deckNew: a deck layer changed, the patches are not the ones built, the canvas is stale). A frame it
       cannot serve goes the copy way below, whole; a change of way draws both anew. */
    if(PW){
      if(patch){
        /* (THE LATE READ: fresh, what a new read is made for; a read that is out is brought in by this frame) */
        const held=(PW.mask|PW.readMask)>>>0;
        /* (THE READ ONLY WHERE A PATCH'S DRAWS CHANGED: the print, where it vouches; a layer's change, where it does not) */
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
    /* the passes this frame draws: the deck's when one of its layers changed and it shows something; the lower one when
       one of its own did, and on the copy path after every deck pass, which was drawn into the stage canvas's buffer */
    const drawUp=!patch&&!!D&&up&&upShown,drawLow=shown&&(low||(drawUp&&!this.out));
    if(!drawUp&&!drawLow){this.dirty=false;return false;}
    const F=this.fc;F.draws=0;F.binds=0;F.targets=0;F.cover=0;this.lastSrc=null;
    /* (THE UPPER DECK'S PATCH WAY, THE READ'S WAIT: the read of the strip is answered only once every pass issued
       before it is done, so on a frame that reads, the deck's layers' targets and the strip go first and the lower
       layers' targets after the read. They are the same passes in another order: no target is read before the scene's
       pass but the deck's by the strip. Lab, 13 Dec 2026, 390 x 844 at 3x: the lower layers' targets were 17% of the
       pixels drawn before the read in the busy match and 26% in the worst.) */
    /* (THE LATE READ: the read that is out comes in here, before the frame's first pass. A fault in it is the patch
       way's fault: the page goes the copy way, this frame first) */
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
      /* (THE UPPER DECK'S PATCH WAY: every deck layer is isolated; its target stays whole, so it is made again only
         when the layer itself changed: THE PATCHES LEFT OUT) */
      const over=patch&&i>=from,pk=l.pack===true;
      /* (THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: a layer built that way has a target while it has such
         cells, and none otherwise; its atlas stays whole too) */
      const iso=pk?l.packN>0:l.isolated||l.place.opacity<1||over;
      /* (wanted this render, whichever pass draws: a deck layer's target is not idle while the lower pass draws alone) */
      if(iso)l.rtAt=this.renders;
      /* (THE READ ONLY WHERE A PATCH CHANGED: a deck layer that changed is made again on a frame that does not read too;
         deckNew is whether the strip is read, no longer whether a deck layer changed) */
      if(!(over?deckNew||up:i<from?drawLow:drawUp))continue;
      if(pk){if(l.rtDirty||(iso&&!l.rt))this._isolate(l);}
      else if(iso&&(l.rtDirty||!l.rt||l.isoWay!==this._isoWay(l)))this._isolate(l);
    }
    if(!read)redo=this._patchFrame(D,layers,from,shown);
    if(patch&&D.patch&&!(deckNew&&D.patch.n>0))this._stripRest(D.patch);
    if(drawUp){
      this.passFrom=from;this.passTo=layers.length;this.passScale=1;this.passLow=false;
      /* (THE OVATION STORM's WebGL form, on the deck: this frame's clock written, the pass's last draw) */
      if(stUp){const p=this.stPlay;if(p!==null&&p.form==='webgl'&&this.stL&&this.stL.begin(p,Math.max(0,(now-p.t0)/1000),p.half===true)){this.passStorm=true;this.stWas='up';}}
      try{this.renderer.render({container:this.scene,clear:true,clearColor:DECK_CLEAR});}
      finally{this.passStorm=false;}
      this._deckOut(D);
    }
    /* THE SHOW LIGHTS: this frame's, begun before the lower layers are drawn: the beams and the dust lie under the
       figures' layer, which D17's smaller target holds where there is one (THE LIGHT BEHIND THE PERFORMER) */
    const showing=drawLow&&show!==null&&show.begin(now,surface,this.renderer.screen.width,this.renderer.screen.height);
    this.passBeams=showing&&show.under()?1:0;
    /* D17: under a fallback scale the layers below the lowest visible crisp one draw into one smaller target, drawn up
       with one linear quad under the rest, which draw at full density as always */
    let cut=0;
    if(drawLow&&this.scale<1){
      cut=from;
      for(let i=0;i<from;i++){const l=layers[i];if(l.crisp&&l.place.visible&&l.n>0){cut=i;break;}}
      if(cut>0){
        const P=this.P,w=this.renderer.screen.width,h=this.renderer.screen.height,res=this.dpr*this.scale;
        const pw=Math.max(1,Math.round(w*res)),ph=Math.max(1,Math.round(h*res));
        /* The target is made in its own whole pixels (resolution 1) and the pass maps the stage's w by h onto all of it.
           Made at the stage's size and a resolution, its pixels (rounded) would hold a little more or less than the
           stage where the stage's device size times the scale is not whole, and its last row or column read darker;
           and until first drawn, PixiJS gives such a texture its unrounded size. */
        if(!this.lowRT)this.lowRT=P.RenderTexture.create({width:pw,height:ph,resolution:1,antialias:false});
        else if(this.lowRT.source.pixelWidth!==pw||this.lowRT.source.pixelHeight!==ph)this.lowRT.resize(pw,ph,1);
        this.passFx=pw/w;this.passFy=ph/h;this.passRT=true;
        this.passFrom=0;this.passTo=cut;this.passScale=this.scale;this.passLow=false;F.targets++;
        try{this.renderer.render({container:this.scene,target:this.lowRT,clear:true,clearColor:this.background});}
        finally{this.passFx=1;this.passFy=1;this.passRT=false;}
      }
    }
    if(drawLow){
      /* THE STILL BOTTOM OF THE BOARD, KEPT: how many of the lower layers this pass takes from the kept target (made
         here when its run has been still long enough), 0 where none; never the figures' layer or any over it while
         beams or dust are to lie under it (THE LIGHT BEHIND THE PERFORMER) */
      const keep=this._bottomPlan(layers,cut>0?0:this.passBeams===1?this._figuresAt(layers,from):from);
      this.passFrom=cut;this.passTo=from;this.passScale=1;this.passLow=cut>0;this.passIso=patch?from:Infinity;
      this.passHoles=patch&&D&&D.patch?D.patch:null;
      /* THE CELEBRATIONS: the scene's last draw in this pass, the lower one (with a deck up they stay where batch 25's
         board has them against the page: over the figures, under the marks, the air and the effects over the figures,
         which the knockout's pass does not bend either); under a knockout the lower layers into its target (the
         stage's device pixels, made once the knockout is decided), then the knockout's pass from it to the screen */
      /* THE SHOW LIGHTS: this frame's (begun above): the glint just before the celebrations, the beams and the dust
         just before the figures' layer, where this pass draws it (else in D17's smaller target's, or here too where
         the pass has none) */
      if(showing)this.passShow=true;
      /* THE TRICK LOOKS: this frame's list written (under the figures, over them, and the look layers' clock) */
      if(trick!==null){trick.begin(now,this.dpr);this.passTrick=true;
        /* (THE FOG DRAWN AT HALF SIZE: this frame's fogs into their target before the pass; where that fails, drawn in
           the pass as ever) */
        if(trick.halfN>0)try{trick.halfDraw(this.renderer,this.devW,this.devH);}catch(error){trick.halfOn=false;trick.halfOff=true;this._fault(error);}
      /* (THE FROST'S GRAIN KEPT: a new set of frost glass fields baked before the pass reads it) */
      if(trick.frostN>0)try{trick.frostBake(this.renderer);}catch(error){trick.frostFail();this._fault(error);}}
      /* THE OVATION STORM's WebGL form where it is not on the deck this frame: this frame's clock written, the pass's
         last draw (after the celebrations, and after the deck's layers on the patch way) */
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
        /* (THE UPPER DECK'S PATCH WAY under a knockout: its pass has drawn the lower layers to the screen; the deck's
           layers are laid over that, which the knockout does not bend, as the deck's canvas never was) */
        if(patch&&upShown){
          this.passCel=false;this.passShow=false;this.passBeams=0;this.passStorm=false;this.passLow=false;this.passFrom=from;this.passTo=layers.length;
          this.renderer.render({container:this.scene,target:this.renderer.view.renderTarget,clear:false});
        }
      }else{
        /* (THE UPPER DECK'S PATCH WAY: the deck's layers after the celebrations, in this same pass, _drawScene) */
        this.passDeck=patch&&upShown?from:-1;
        if(keep>0){this.passFrom=keep;this.passBottom=true;}
        /* (THE BOARD KEPT UNDER THE LOOKS: while a look plays, on the context's own buffer at its full scale) */
        if(looking&&cut===0)this._keepPlan(layers,from);
        try{this.renderer.render({container:this.scene,clear:true});}
        finally{this.passDeck=-1;this.passBottom=false;this.passKeepR=0;this.passKeepC=-1;this.passKeepB=0;this.passKeepBC=-1;this.passRectsB=null;this.passClip=null;}
      }
      this.passCel=false;this.passShow=false;this.passBeams=0;this.passTrick=false;this.passStorm=false;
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
    /* (the first whole frame after a context loss: the board is shown again with it, THE BOARD WHILE THE GRAPHICS ARE
       AWAY) */
    if(this.away)this._back();
    return true;
  }
  /* Each layer's place in the scene, read from its element: where the module put it (style left and top inside its
     host, the host's own place inside the stage's root), its size by style over its size in pixels, its visibility,
     opacity and stacking. A style that did not change costs four string comparisons. */
  _measure(surface){
    const host=surface.host,canvas=this.canvas;
    if(host&&canvas&&host.isConnected){
      /* The stage canvas's place is the root's padding box (it sits at left 0, top 0 of its positioned root), read off the
         root so an animation of the stage canvas's own translate (Surface.animate: the board shake) moves the whole
         scene on screen and never moves the layers inside it the other way. A root that is not positioned falls back on
         the canvas's own box. */
      const root=canvas.parentNode;
      if(root!==surface.measuredRoot){surface.measuredRoot=root;surface.rootBox=!!root&&root.nodeType===1&&getComputedStyle(root).position!=='static';}
      /* The root's scale on screen, z: 1 unless something scales the root, as the card dialog's camera scales and moves
         its replay's root every frame (CardReplay.applyCam in rivals.js). Read as the stage canvas's width on screen over
         its width in layout (the resize observer's), and taken only where it is clearly not 1 and the height says the
         same, so a root resized a frame before the observer's notice is not taken for a scaled one. An offset read off
         the screen is the layout offset times z: divided back, to the layout unit (1/64 px) it is, each layer keeps its
         place in the root whatever the camera does, and the scene is snapped on the root's own pixel grid (stageX and
         stageY 0), so a camera's move alone places nothing again and draws nothing (card replay thread, 12 Dec 2026:
         the ground stood (1 - z) x the HUD's 50 px off in the replay). Where z is 1 every number is the one it was
         before (x*1 and x/1 are x): a match's board is placed as before, to the bit. */
      const cr=canvas.getBoundingClientRect();
      let z=1;
      if(this.cssW>0&&this.cssH>0){const zw=cr.width/this.cssW,zh=cr.height/this.cssH;if(Math.abs(zw-1)>ZOOM_EPS&&Math.abs(zw-zh)<=ZOOM_EPS*zw)z=zw;}
      let cx,cy;
      if(surface.rootBox){const rr=root.getBoundingClientRect();cx=rr.left+(root.clientLeft||0)*z-(root.scrollLeft||0)*z;cy=rr.top+(root.clientTop||0)*z-(root.scrollTop||0)*z;}
      else{cx=cr.left;cy=cr.top;}
      const hr=host.getBoundingClientRect();
      let hx=(hr.left-cx)/z+(host.clientLeft||0),hy=(hr.top-cy)/z+(host.clientTop||0);
      if(z!==1){hx=Math.round(hx*64)/64;hy=Math.round(hy*64)/64;cx=0;cy=0;}
      surface.zoom=z;
      if(hx!==surface.hostX||hy!==surface.hostY||cx!==surface.stageX||cy!==surface.stageY){
        surface.hostX=hx;surface.hostY=hy;surface.stageX=cx;surface.stageY=cy;for(const l of surface.layers)l.css.left=null;
      }
    }
    const k=this.dpr||1;
    if(k!==surface.snapK){surface.snapK=k;for(const l of surface.layers)l.css.left=null;}
    /* The browser draws each of today's canvases in its box snapped to whole device pixels: an edge at
       round((page place)*ratio), the stage canvas's own edges likewise. A layer is placed so, measured from the stage
       canvas's snapped edge, or the whole scene would be resampled by the fraction of a pixel the host sits off the
       grid (Scenery port, 11 Dec: 3x, host 0.39 CSS px off, every pixel moved, up to 224 levels). */
    const ox=surface.stageX,oy=surface.stageY,ox0=Math.round(ox*k),oy0=Math.round(oy*k);
    for(const l of surface.layers){
      const s=l.el.style,c=l.css;
      if(s.left===c.left&&s.top===c.top&&s.width===c.width&&s.height===c.height&&s.visibility===c.visibility&&s.display===c.display
        &&s.opacity===c.opacity&&s.zIndex===c.zIndex&&s.transform===c.transform&&l.el.isConnected===c.connected)continue;
      if(s.zIndex!==c.zIndex||l.el.isConnected!==c.connected)this.orderDirty=true;
      c.left=s.left;c.top=s.top;c.width=s.width;c.height=s.height;c.visibility=s.visibility;c.display=s.display;c.opacity=s.opacity;
      c.zIndex=s.zIndex;c.transform=s.transform;c.connected=l.el.isConnected;
      const p=l.place,cw=parseFloat(s.width),ch=parseFloat(s.height);
      const x=surface.hostX+(parseFloat(s.left)||0),y=surface.hostY+(parseFloat(s.top)||0);
      const x0=Math.round((ox+x)*k)-ox0,y0=Math.round((oy+y)*k)-oy0;
      p.x=x0/k;p.y=y0/k;p.dx=x0;p.dy=y0;
      p.sx=l.w>0&&cw>=0?(Math.round((ox+x+cw)*k)-ox0-x0)/k/l.w:1;p.sy=l.h>0&&ch>=0?(Math.round((oy+y+ch)*k)-oy0-y0)/k/l.h:1;
      p.one=l.w>0&&l.h>0&&(cw>=0?Math.round((ox+x+cw)*k)-ox0-x0:l.w*k)===l.w&&(ch>=0?Math.round((oy+y+ch)*k)-oy0-y0:l.h*k)===l.h;
      p.visible=l.el.isConnected&&s.visibility!=='hidden'&&s.display!=='none'&&l.w>0&&l.h>0;
      const op=s.opacity===''?1:parseFloat(s.opacity);p.opacity=Number.isFinite(op)?Math.max(0,Math.min(1,op)):1;
      p.z=parseInt(s.zIndex,10)||0;
      if(s.transform&&s.transform!=='none')l.painter._unsup('layer(transform)');
      l.placeChanged=true;l.stamp=(l.stamp+1)|0;l.kChg=this.renders;l.kBox=this.renders;
    }
  }
  /* The layers in today's stacking order: z-index, then their order in the page (D2: positioned siblings in one
     stacking context paint exactly so). A surface keeps the layer of a canvas taken out of the page until it is
     disposed; such a layer draws nothing, and the page has no order for it: compareDocumentPosition answers a node
     out of the document with an order of the engine's own (WebKit's and Blink's by address), which is no order
     among the rest, so one sort over both could put two layers in the page the wrong way round (the foundation
     suite's moving layer under its still one, 12 Dec 2026; flaky register 301). The layers in the page are sorted;
     the rest follow in the order they were made. */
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
  /* Which way an isolated layer is laid over the scene. The target is the same either way (every draw's box). True:
     by the cells of it that hold something (Layer.isoCells), and not at all where its draws only take away, for a
     layer laid one to one while the stage draws at its full scale: every pixel of the scene reads one texel at its
     centre there, so the scene is the same to the bit. False: whole, as before the rule: a layer shown larger or
     smaller or off the grid, a stage under D17's smaller scale (read between texels, the last bit of a coordinate
     moves a level: the foundation suite's case), a page that turned the rule off. A layer whose way changed is
     isolated again (_render). */
  _isoWay(l){return this.isoCellsOk!==false&&l.place.one===true&&!(this.scale<1);}
  /* THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: whether a layer's next build goes that way. One that
     composites (or a deck layer of the patch way, over: its cells under the patches need a target), laid one to
     one at full opacity while the stage draws at its full scale, its list one a blend state draws; not on a page
     that turned the rule off, nor on one that lays its targets whole (isoCellsOk: the comparison a suite makes),
     nor on a GPU whose corner grid could not be told (Stage.subpixel 0: a cut draw would not read as it does
     whole). */
  _packWant(l,over){
    if(this.isoPackOk===false||this.isoCellsOk===false||!(this.subpixel>0)||l.exotic===true||!(l.isolated===true||over===true))return false;
    /* (THE LATE READ leaves the frame before's patches out of a deck layer, and this build's cells were made for
       this frame's: a straight draw could lie in one. Under it a deck layer is isolated whole) */
    if(over===true&&this.deck&&this.deck.patch&&this.deck.patch.late)return false;
    const p=l.place;
    return p.one===true&&p.opacity===1&&!(this.scale<1);
  }
  /* (a layer built by its cells: the atlas made, at the size the build gave it, and the cells' list drawn into it;
     no target where no cell needs one) */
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
  /* (a reader of one layer alone, layerPixels and readLayer: its atlas made where it is not the build's; the next
     render makes it again in its own order, before the strip reads it) */
  _packFresh(l){
    if(l.pack!==true||!(l.packN>0))return;
    if(l.rtDirty||!l.rt||!l.rtPack){this._isolatePack(l);l.rtDirty=true;}
  }
  /* THE PATCHES LEFT OUT, for a layer built by its cells. Its straight draws need no cut: they lie in no cell a
     patch meets (Layer._pkPlan). Its lay is the runs of its atlas, a quad each, read texel for pixel at the
     texel's centre (nearest, one to one, on whole pixels), so a run less the patches is laid by the quads of its
     pieces and every pixel laid is the pixel the whole quad lays.
     AS ONE MESH (14 Dec 2026): until then the lay was drawn once a piece of its cells' box less the patches,
     under a scissor (_pkLayCut): a draw call a piece, on every frame with patches, 19% more draw calls in the
     lab's worst-case match. Now each run's pieces (Stage._deckPieces, asked with the run as a layer's whole box)
     are written once as quads into a small mesh of the layer's own (Layer.lr) and drawn by one call; the mesh is
     kept while the build (Layer.pkGen), the layer's place and the patches are the same, so a still board writes
     nothing. A place off whole pixels, a lay of more than one batch, or the lab's word (__GPU_LAY_MESH__ false,
     loopback only) takes the scissor way. */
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
        /* (the run's own clamp, as its whole quad has it: Layer._pkEnd) */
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
  /* (the scissor way: the whole lay under a scissor on each piece of the cells' box less the patches, Stage.
     _deckPieces asked with the box as a layer's whole one; the same draw again skips the shader's sync) */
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
    /* (a target that was an atlas is made again whole) */
    if(l.rt&&l.rtPack){const t=l.rt;l.rt=null;l.rtPack=false;this.unbind(t.source);try{t.destroy(true);}catch(_){}}
    const cells=this._isoWay(l),b=l.isoBounds();
    l.isoWay=cells;
    /* (nothing in it can show: no draw with a box; or draws that only take away, with nothing under them) */
    l.isoNone=!b||(cells&&!l.isoAny);
    if(l.isoNone){l.isoN=0;l.rtDirty=false;return;}
    if(cells)l.isoCells();else l.isoN=0;
    const P=this.P,w=b[2],h=b[3],S=this.stats;
    /* AN ISOLATED LAYER'S TARGET, ITS SIZE: the box's sides on the grid of 64 (on the ladder where a lab asks, the
       layer's own side on the grid at most) */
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
  /* (the targets no layer wanted for ISO_IDLE_RENDERS renders go: after each render, before the store counts what
     the targets hold. A layer of a Surface that is not the stage's active one wants none.) */
  _isoIdle(){
    const at=this.renders-ISO_IDLE_RENDERS;
    for(const s of this.surfaces)for(const l of s.layers){
      const t=l.rt;
      if(!t||l.rtAt>=at)continue;
      l.rt=null;l.rtDirty=true;l.rtPack=false;l.packRows=0;this.stats.isoFreed++;
      this.unbind(t.source);try{t.destroy(true);}catch(_){}
    }
  }
  /* ---- THE BOARD KEPT UNDER THE LOOKS (TL_KEEP's note) ----
     This pass's plan, on a frame a look plays: passKeepR, the copy laid and the layers drawn from there on (the copy
     holds the layers under the first that changed since it was taken, none of them did, and no layer between it and
     the first that changed lately); passKeepC, a copy taken just before that layer (a first, one made stale, or a
     larger one where more layers have gone quiet). */
  _keepPlan(layers,from){
    const K=this.keep;
    this.passKeepR=0;this.passKeepC=-1;this.passKeepB=0;this.passKeepBC=-1;this.passBoxes.length=0;this.passRectsB=null;
    /* (a copy held through a frame that cannot use it is let go once no look has used it for TL_KEEP_IDLE_MS) */
    if(!tlKeepOn()||!this.keepAlpha||this.passRT||this.scale<1||!(this.devW>0&&this.devH>0))return;
    K.seen=performance.now();
    /* (the looks' 'under' place: the figures' layer, or a reflection's look layer before it, as _drawScene finds it) */
    let U=from;
    for(let i=0;i<from;i++)if(figuresLayer(layers[i])){U=i;break;}
    /* (what a copy would keep: the layers under it up to the first built, isolated or placed within TL_KEEP_QUIET
       renders, this one's included) */
    const R=this.renders;let E=U;
    for(let i=0;i<U;i++)if(R-layers[i].kChg<TL_KEEP_QUIET){E=i;break;}
    let held=K.rt!==null&&K.at>=0&&K.layers===layers&&K.w===this.devW&&K.h===this.devH&&K.bg===this.background&&K.E>0&&K.E<=E;
    if(held)for(let i=0;i<K.E;i++)if(layers[i].kChg>K.at){held=false;break;}
    let take=false;
    if(held)this.passKeepR=K.E;
    if(!held||K.E<E){
      /* (a copy is taken only where what it keeps is worth the lay of one layer of the stage's size) */
      let cover=0;
      for(let i=0;i<E;i++){const l=layers[i];if(l.place.visible&&l.n>0)cover+=(l.cover||0)*this._k2(l.place,1);}
      if(cover>=TL_KEEP_MIN*this.devW*this.devH){
        const w=this.devW,h=this.devH;
        if(!K.rt){K.rt=this.P.RenderTexture.create({width:w,height:h,resolution:1,antialias:false});K.made++;}
        else if(K.rt.source.pixelWidth!==w||K.rt.source.pixelHeight!==h)K.rt.resize(w,h,1);
        /* (stale until this pass's copy is taken: a pass that never comes to it leaves none held) */
        K.at=-1;
        this.passKeepC=E;take=true;
      }else if(!held)K.skips++;
    }
    if(held||take)this._keepPlanB(layers,U,take?E:K.E,take);
  }
  /* THE WHOLE BOARD UNDER THE FIGURES KEPT (15 Dec 2026). The first copy holds the layers up to the first that changed
     lately: on the park board the ground and the zones, the sky's band changing every second frame (the scenery's
     ticks) and its front band too. The rest under the figures (the tides, the floor) was drawn again each frame of a
     look. A layer laid from a target of its own at one to one (the sky, the front) changes only the pixels of its
     box. So a second copy is taken just before the 'under' place (U), holding every layer under it, and on the
     frames after it is laid over the whole stage instead of the first; then each box of a layer that changed since
     (its place not changed since; the box round its pixels as they were when the copy was taken and as they are now) is drawn again under a scissor, the first copy
     laid in it and every layer from the first copy's end up to U drawn over that. Outside the boxes no layer under
     U has changed since the second copy was taken, so its pixels are the ones those layers draw; inside them the
     pass draws what it always draws. The same to the bit. A layer that changed in any other way, or under the first
     copy's end, makes the second stale; the pass draws as before and takes it again where it pays: where the quiet
     layers it keeps cover more than the boxes drawn again over TL_KEEP_BOX_GAIN (a layer's pixel drawn by the
     Painter costs about 6.5 GPU cycles on a Mali-G72, a pixel of a copy's lay 1). Only on a frame the first copy is
     laid, not taken. */
  _keepPlanB(layers,U,EA,taking){
    const K=this.keep,R=this.renders,w=this.devW,h=this.devH;
    if(!(EA<U)||!tlKeepBOn())return;
    if(!taking&&K.rtB!==null&&K.atB>=0&&K.layersB===layers&&K.U===U&&K.wB===w&&K.hB===h&&K.bgB===this.background&&K.rectsB){
      const B=this.passBoxes;let ok=true,px=0;B.length=0;
      for(let i=0;i<U;i++){
        const l=layers[i];if(l.kChg<=K.atB)continue;
        if(i<EA||l.kBox>K.atB){ok=false;break;}
        /* (the box round its pixels then and now: a band whose drawing reaches a pixel further, the front's, keeps
           the copy) */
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
    /* (the second copy taken where it pays: every layer from EA to U that changed lately laid from a box, and the
       quiet ones' cover over TL_KEEP_BOX_GAIN times the boxes') */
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
  /* (the device box a layer's pixels lie in, at one to one, as _drawLayer draws it: x0, y0, x1, y1 from the stage's
     top left, inside the stage; an empty one where it draws nothing; null for a layer drawn any other way. A layer
     laid from a target of its own: the target's box (iso). A layer built by its cells (THE CELLS OF AN ISOLATED
     LAYER THAT NEED A TARGET, the cells rule): its straight draws and its cells' lay both lie in the box round its
     draws' own boxes, a pixel of room round it as the cells' grid takes it; a cell's texel outside them is clear,
     which laid over the scene changes nothing. A layer whose box is not whole device pixels at its own size (place.one
     false: at 2.625 the sky's band of 132 CSS px is 347 pixels of its own laid on 346; the A50's density, 15 Dec 2026)
     is drawn by the same transform scaled by its place's sx and sy: its box is the one its pixels map to at that
     scale, with a pixel more of room each way for the linear filter's reach. Without it the second copy was never
     laid on such a screen: the sky changes every second render, and a changed layer with no box skips the copy) */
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
  /* the copy laid over the whole stage: one quad through the copy's own program (TL_KEEP_FRAGMENT), the texel at each
     pixel's own place in the buffer, written as it is (blending off). The copy's rows run from the buffer's bottom,
     GL's own order, as gl_FragCoord counts them. */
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
  /* (the boxes drawn again over the second copy: in each, under a scissor, the first copy laid and the layers from
     its end up to U drawn as the pass draws them) */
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
  /* (a scissor of a draw's own, held to the pass's box where there is one: their common part, false where none) */
  _scissor(gl,x,y,w,h){
    const c=this.passClip;
    if(c===null){gl.scissor(x,y,w,h);return true;}
    const x0=Math.max(x,c[0]),y0=Math.max(y,c[1]),x1=Math.min(x+w,c[0]+c[2]),y1=Math.min(y+h,c[1]+c[3]);
    if(!(x1>x0&&y1>y0))return false;
    gl.scissor(x0,y0,x1-x0,y1-y0);return true;
  }
  _scissorEnd(gl){const c=this.passClip;if(c===null)gl.disable(gl.SCISSOR_TEST);else gl.scissor(c[0],c[1],c[2],c[3]);}
  /* the copy taken: the stage's buffer as the pass has drawn it so far, every pixel (the engine's copyToTexture:
     copyTexSubImage2D off the bound buffer, the copy's texture bound on unit 0 by the engine's own bind) */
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
  /* (the lab's and the suites' word on it) */
  keepInfo(){const K=this.keep,px=t=>t?t.source.pixelWidth*t.source.pixelHeight*4:0;
    return {on:tlKeepOn(),held:!!K.rt,E:K.E,at:K.at,lays:K.lays,takes:K.takes,skips:K.skips,made:K.made,bytes:px(K.rt)+px(K.rtB),
      heldB:!!K.rtB,U:K.U,atB:K.atB,laysB:K.laysB,boxLays:K.boxLays,boxPx:K.boxPx,takesB:K.takesB,skipsB:K.skipsB,madeB:K.madeB};}
  /* (D10, FrameCopies) rectangle x, y, w by h of picture src (W by H) drawn alone into a target of its own size, one
     fetch a pixel at the texel's own centre, and read back without waiting for the GPU (readCollect). Called from the
     store's turn, outside a render. Null where it cannot be made now. */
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
  /* a read copyFrame started: its pixels (w * h * 4 bytes, premultiplied, top row first) once its fence has passed,
     else null (asked again on a later turn) */
  readCollect(read){
    if(read.px)return read.px;
    const gl=this.gl;
    if(gl.getSyncParameter(read.sync,gl.SYNC_STATUS)!==gl.SIGNALED)return null;
    const px=new Uint8Array(read.w*read.h*4);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,read.buf);
    gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,px);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);
    gl.deleteSync(read.sync);gl.deleteBuffer(read.buf);read.sync=null;read.buf=null;
    return px;
  }
  /* (D9 as amended) a picture drawn whole into a texture of one of its levels' size, one linear fetch a pixel at the
     pixel's own centre mapped back: the browser's smaller copy (levelOf). The picture is the whole W x H texture, or
     the rectangle r ({x, y, w, h}) of it, a picture of the store's on a sheet or a page (Textures.level): read only
     inside it, as a separate image of that rectangle would be; or, open, a rectangle of a larger picture whose texels
     stand round it in this texture (Textures.part: a part's texels of a level), read as the whole picture's are, the
     fetch stopping only at the texture's own edge. Called while the display lists are built, before the frame's own
     render. */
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
    /* a draw into a target of the frame it is made for: counted into the report's means (the frame's own counts start
       after the lists are built) */
    if(ok){this.stats.draws++;this.stats.targets++;}
    return ok;
  }
  _drawIso(r){
    const l=this.isoLayer;if(!l)return;
    if(l.pack===true){
      /* THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: into its atlas, the cells' list, already at their
         places there; alone on nothing (a reader's), its straight list and the lay of its atlas, as the scene
         draws it */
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
      /* the smaller target of the layers below the crisp one, drawn up over the whole stage */
      const t=this.lowRT,w=this.renderer.screen.width,h=this.renderer.screen.height,pw=t.source.pixelWidth,ph=t.source.pixelHeight,V=this.compVerts,U=this.compU32;
      /* (at the pass's scale: 1 onto the screen, the target's own pixels under a knockout, THE CELEBRATIONS) */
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
    if(this.passBottom&&this.bottom.rt){
      /* THE STILL BOTTOM OF THE BOARD, KEPT: the pass's first layers from their kept target, a texel to the pixel it
         was drawn at (the target is the screen's way up, so its rows are read from the last: v from 1 to 0) */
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
    /* (THE UPPER DECK'S PATCH WAY: a second run of the same loop lays the deck's layers after the celebrations, part
       1; from passIso on a layer is laid from its target whatever it is) */
    for(let part=0;part<2;part++){
    if(part===1&&!(this.passDeck>=0))break;
    let i0=part===1?this.passDeck:this.passFrom;const i1=part===1?layers.length:to;
    /* (THE TRICK LOOKS: what lies on a stage's floor just before the figures' layer) */
    const TL=part===0&&this.passTrick&&this.tl?this.tl:null,tms=TL?(this.nowMs>0?this.nowMs:performance.now()):0;let under=TL===null;
    /* (THE BOARD KEPT UNDER THE LOOKS: the kept layers laid back from their copy, the pass going on from the first one
       it does not hold; a copy taken just before layer kc, or at the end of the list where kc is its length; THE
       WHOLE BOARD UNDER THE FIGURES KEPT: the second copy laid, its boxes drawn again, the pass going on from U; a
       second copy taken just before layer kb) */
    const K=this.keep,kc=part===0?this.passKeepC:-1,kb=part===0?this.passKeepBC:-1;
    if(part===0&&this.passKeepB>0&&K.rtB&&K.rt){this._keepLay(r,K.rtB,-1);K.laysB++;i0=this.passKeepB;this._keepBoxes(r,layers);}
    else if(part===0&&this.passKeepR>0&&K.rt){this._keepLay(r,K.rt,-1);K.lays++;i0=this.passKeepR;}
    for(let i=i0;i<i1;i++){
      if(i===kc)this._keepTake(r);
      if(i===kb)this._keepTakeB(r);
      const l=layers[i];
      if(!under&&figuresLayer(l)){under=true;TL.draw(r,'under',tms,this.dpr,this.passFx,this.passFy);}
      /* (THE LIGHT BEHIND THE PERFORMER: the beams and the dust just before the figures' layer, over what lies on the
         floor, so no performer, nothing on it and nothing over it is lit) */
      if(part===0&&this.passBeams===1&&this.showL&&figuresLayer(l)){this.passBeams=2;this.showL.draw(r,this.dpr,this.passFx,this.passFy,SHOW_UNDER);}
      this._drawLayer(r,l,i);
    }
    if(kc>=i1)this._keepTake(r);
    if(kb>=i1)this._keepTakeB(r);
    if(TL!==null){if(!under)TL.draw(r,'under',tms,this.dpr,this.passFx,this.passFy);TL.draw(r,'over',tms,this.dpr,this.passFx,this.passFy);}
    /* (the glint; and the beams and the dust here too where no pass had the figures' layer: a board whose figures
       are the page's own canvas, over this one) */
    if(part===0&&this.passShow&&this.showL){this.showL.draw(r,this.dpr,this.passFx,this.passFy,this.passBeams===1?SHOW_UNDER|SHOW_OVER:SHOW_OVER);this.passBeams=2;}
    if(part===0&&this.passCel&&this.cel)this.cel.draw(r,this.nowMs>0?this.nowMs:performance.now(),this.dpr,this.passFx,this.passFy);
    }
    /* (THE OVATION STORM's WebGL form: the pass's very last draw, after the deck's layers where they are in it) */
    if(this.passStorm&&this.stL)this.stL.draw(r,this.dpr,this.passFx,this.passFy);
  }
  /* one layer of the pass, as the pass draws it (_drawScene; THE WHOLE BOARD UNDER THE FIGURES KEPT's boxes) */
  _drawLayer(r,l,i){
      const p=l.place;
      if(!p.visible||l.n===0)return;
      const fx=this.passFx,fy=this.passFy;
      this.local.uniforms.uTransformMatrix.set(p.sx*fx,0,0,p.sy*fy,p.x*fx,p.y*fy);this.local.uniforms.uScale=this.passScale;
      if(l.pack===true){
        /* THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: its straight draws, then the cells that needed a
           target, laid from its atlas by one draw of quads; a deck layer of the patch way's round the patches the
           deck's canvas holds, as a whole target is laid (THE PATCHES LEFT OUT) */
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
        /* (A TARGET IS LAID BY THE COPY PROGRAM) */
        const lay=this._lay(0);
        this._bind(l.rt.source,lay);
        this.state.blendMode='normal';
        lay.groups[100]=r.globalUniforms.bindGroup;
        const draw={geometry:this.compGeom,shader:lay,state:this.state,size:6,start:0};
        let area=w*h;
        const holes=i>=this.passIso&&this.passHoles!==null&&this.passHoles.builtN>0?this.passHoles:null;
        if((holes!==null||(l.isoN>0&&l.isoWay))&&p.one&&fx===1&&fy===1&&this.passScale===1&&!this.passRT){
          /* THE PART OF AN ISOLATED LAYER THAT HOLDS SOMETHING: the same quad, once for each of its rectangles
             (Layer.isoCells) under a scissor, so a pixel laid is the whole quad's own (another quad would carry the
             picture coordinate another way in its last bit: one quad a rectangle read two pixels of 131 million a
             level apart on the cloud's software GL). Only for a layer laid one to one in a pass onto the stage's
             own canvas at its density: a rectangle is whole device pixels there, the layer's place (place.dx,
             dy) and its own, counted from the canvas's last row as GL counts. No draw of this build asks for a
             scissor but these and THE WHOLE BOARD UNDER THE FIGURES KEPT's boxes, so it is off before and after,
             or held to the box the pass draws (_scissor, _scissorEnd). */
          /* THE PATCHES LEFT OUT: a deck layer of the patch way is laid the same way on its rectangles (or its whole
             box) less the patches the deck's canvas holds, which are the stage's own device pixels (_deckPieces). */
          const gl=this.gl,dh=gl.drawingBufferHeight;
          let R=l.isoRects,n=l.isoN,ox=p.dx,oy=p.dy;
          if(holes!==null){n=this._deckPieces(l,p,holes);R=this.pieces;ox=0;oy=0;}
          /* (the same quad again: nothing of the shader changed since its first draw, so the later ones skip its sync) */
          const again=n>1?{geometry:this.compGeom,shader:lay,state:this.state,size:6,start:0,skipSync:true}:draw;
          area=0;let drawn=0;
          gl.enable(gl.SCISSOR_TEST);
          try{
            for(let q=0;q<n;q++){
              const x0=R[4*q],y0=R[4*q+1],x1=R[4*q+2],y1=R[4*q+3];
              /* (held to THE WHOLE BOARD UNDER THE FIGURES KEPT's box where the pass draws one) */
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
      /* (a look layer's pictures through its look's program, THE TRICK LOOKS) */
      if(l.attrs.look&&this.tl){this.fc.cover+=(l.cover||0)*this._k2(p,this.passScale);this.tl.drawLayer(r,l,this.nowMs>0?this.nowMs:performance.now());return;}
      this._batches(r,l);
  }
  /* what a layer built by its cells covers where it is drawn: its straight pieces and the cells of its lay */
  _pkCover(l){return (l.cover||0)-(l.coverIso||0)+(l.packN>0&&l.rt?l.coverLay||0:0);}
  /* A VARIANT'S UNIFORMS ONCE A LAYER (the Android worst case, 13 Dec 2026). The engine's draw binds the whole shader
     every time. On a page that may not eval (CSP) its bind walks the shader's groups and resources by name, a for-in
     over each that makes the list of names anew, sends the layer's matrix again and looks each sampler up; between
     two batches of one layer only the picture differs. The lab's worst case (24 acts, about 150 to 185 batches a
     render; Chromium on the cloud's software GL, worst-profile.mjs) read 1.30 ms of the page's thread a render in
     this loop and 105 KB of garbage a frame from the engine's bind, with the matrix sent 178 times a render; with
     the rule 0.43 ms, 16 KB and 53 times, and the whole render 3.5 ms where it was 4.3 (a phone's thread is
     several times slower). Now the first batch of each variant in a layer's draw takes the engine's whole bind, and
     every later batch of that variant binds its own picture (unit 0, where the engine put the variant's first; the
     mask's or the ramp's atlas on unit 1, which another variant's bind may have taken) and draws with the engine's
     skipSync: the same program with the same uniforms, the same textures on the same units, the same draw call. The
     engine is asked where it put them after each whole bind, and a stage that finds a sampler anywhere else keeps
     the whole bind for every batch from then on (syncOnce false).
     shader.resources.uTexture then names a variant's first picture of the layer drawn last, not its last: every draw
     that binds whole sets its own first (_bind), and unbind finds a target there as before.
     THE CELLS OF AN ISOLATED LAYER THAT NEED A TARGET: a layer built by its cells is drawn in parts, batches
     [from, to) a call (its straight list, the list of its atlas, its lay); each call binds a variant whole at
     its first batch, since the stage may have moved the matrix between two of them (the strip's patches). */
  _batches(r,l,from,to){
    if(!l.geom)return;
    /* the device pixels its draws cover: in an isolation target, the layer's own pixels; on the stage or the smaller
       target, through its place at the pass's density (a layer built by its cells is counted by who draws it:
       _pkCover on the stage, its atlas's pieces in its atlas, as a layer isolated whole counts its lay and its
       list) */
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
      if(v===V_COPY&&!this.warming)this.stats.layCopy++;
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
  /* A TARGET IS LAID BY THE COPY PROGRAM: the program a lay takes now (the plain one where the device refused the
     copy, or a suite asks for the lays as they were), its shader (count: that many draws of it counted, the lays of
     one call), and the program of a batch (a lay's batch is marked V_COPY when it is built; warm() draws the
     copy's own batches with it whatever a lay would take). */
  _layV(){return this.copyOk&&LAY_FORCE===''?V_COPY:V_PLAIN;}
  _lay(count){const v=this._layV();if(count>0&&v===V_COPY)this.stats.layCopy+=count;return this.shaders[v];}
  _batchV(b){const v=b.variant||0;return v===V_COPY&&!this.warming?this._layV():v;}
  /* the texture a draw samples, a bind counted where it is not the one bound last this frame */
  _bind(src,shader){if(src!==this.lastSrc){this.fc.binds++;this.lastSrc=src;}(shader||this.shader).resources.uTexture=src;}
  /* device pixels per layer pixel squared, for a place drawn at a pass's density */
  _k2(p,s){const k=this.dpr*(s||1);return Math.abs(p.sx*p.sy)*k*k;}
  /* (shown: a layer had something on it at the last render. A backing store not measured, or parked in the lobby, is
     never shown whatever the last render had: the stage then showed the parked pixel, stretched black over the card
     dialog's replay from its second case on, card replay thread 12 Dec 2026; Foundation's form, one owner of the
     canvas's visibility, so a context restored while parked does not show it either) */
  _show(on){
    this.shown=on===true;
    /* (a board held back after a context loss is not shown until its first whole frame: THE BOARD WHILE THE GRAPHICS
       ARE AWAY) */
    const v=this.lost||this.away||this.fallen||!this.shown||!(this.devW>0&&this.devH>0)?'hidden':'';
    if(this.canvas&&this.canvas.style.visibility!==v)this.canvas.style.visibility=v;
    /* (THE UPPER DECK's canvas, by the same rule: shown while its layers had something on them at the last render) */
    const D=this.deck;
    if(D){const dv=this.lost||this.away||this.fallen||!D.shown||!(this.devW>0&&this.devH>0)?'hidden':'';if(D.el.style.visibility!==dv)D.el.style.visibility=dv;}
  }
  /* ---- context loss (D12) ---- */
  /* A lost context is heard where the stage next touches it, not only from its event (Effects, 12 Dec 2026). The
     browser marks the context lost at once (isContextLost) and sends webglcontextlost on a later task; a frame drawn
     between the two, on a context given back moments before, had the engine compile its programs again on a dead
     one, and that threw (the engine's uniform upload read a uniform the dead context never named): the First Show
     at 3x fell to today's canvases saying fault, not lost (context-loss D, Integration's batch 28, strokes on). The
     event, when it comes, finds the stage lost and only keeps the context restorable (preventDefault). */
  _gone(){
    if(this.lost)return true;
    let dead=false;try{dead=!!this.gl&&this.gl.isContextLost()===true;}catch(_){dead=false;}
    if(dead)this._lost(null);
    return dead;
  }
  /* THE BOARD WHILE THE GRAPHICS ARE AWAY (the owner's card, 15:36 UTC 14 Dec 2026, "Plain board with the cards", on a
     colleague's "the board can remain blank for up to three seconds following WebGL context loss ... A fallback may
     subsequently require downloading the old WebP performer sheets during the match. Recovery should preserve as much
     visual continuity as possible"). A context is lost when the system ends the browser's graphics process: iOS does it
     to WebKit's mid-match (today's canvases lose their pictures in about one Apple match in eight, PictureLoss, 11 to 14
     Dec 2026), a GPU's driver resets, a page held in the background. The stage's canvases are hidden at once (a frozen
     last frame is no option: after a real loss, CDP's crashGpuProcess, the canvas shows white), and the board's owner
     is told (onLost): the match shows the park board without its pictures, its stage panels, scores and the cards on
     their tiles (rivals.js, Match.parkAway), and goes on. When the context is back the board is held back (away: no
     frame runs and nothing is shown) while the pictures it held come back (Textures.restoring, their turns one after
     another, the programs compiled again meanwhile, _rewarm), at most waitBackMs; its first whole frame shows it again
     and tells the owner (onBack), who puts the park board back with it. Cloud lab, 14 Dec 2026, a dense board of 16
     performers, restore to every performer drawn, before this: Chromium 2x 0.28 s, 3x 0.61 s; WebKit 2x 1.9 s, 3x 5.1
     to 6.0 s, the board shown empty and filling one figure a quarter second meanwhile. A real loss in Chromium came back
     in about 1.1 s. A context still lost after waitLostMs of the page in view (the browser never gave it back) sends
     the board to today's canvases, as before (_giveUp). */
  _lost(event){
    if(event)try{event.preventDefault();}catch(_){}
    if(this.lost)return;
    this.lost=true;this.away=true;this.stats.lost++;
    clearTimeout(this.awayTimer);this.awayTimer=0;this.rewarmGen++;
    if(this.wholeRaf>0)cancelAnimationFrame(this.wholeRaf);this.wholeRaf=0;
    /* (a celebration playing is dropped: nothing of it resumes once the context is back) */
    this.cel?.lost();this.showL?.lost();
    /* (THE STILL BOTTOM OF THE BOARD, KEPT: what its target held went with the context) */
    this._bottomOld();this.tl?.lost();
    /* (THE OVATION STORM: one playing ends; its WebGPU form's canvas is hidden with the board's) */
    this._stormStop();
    /* (THE BOARD KEPT UNDER THE LOOKS: its copy went with the context) */
    this.keep.at=-1;
    if(this.raf){cancelAnimationFrame(this.raf);this.raf=0;}
    if(this.canvas)this.canvas.style.visibility='hidden';
    if(this.deck)this.deck.el.style.visibility='hidden';
    clearTimeout(this.lostTimer);this.lostTimer=0;
    if(this.active)this._armGiveUp();
    for(const fn of this.onLost)try{fn();}catch(error){this._fault(error);}
  }
  /* The wait for a lost context runs only while a surface is active (Integration, 11 Dec): lost in the lobby, the page
     keeps waiting with nothing to give up; a match that starts while it is still lost draws on today's canvases, saying
     lost (surfaceNow), and the next match after it comes back has the GPU Surface again. It counts the page's time in
     view only (_visible): a page out of view gets its context back when it is in view again, and a wait that ran out
     in the background gave the board up the moment the player came back (THE BOARD WHILE THE GRAPHICS ARE AWAY). */
  _armGiveUp(){
    clearTimeout(this.lostTimer);this.lostTimer=0;
    if(document.visibilityState==='hidden')return;
    this.lostTimer=setTimeout(()=>{this.lostTimer=0;this._giveUp();},this.waitLostMs);
  }
  /* whether a board held back after a context loss is still to wait: pictures it held still on their way back, within
     waitBackMs of the context coming back */
  _held(){
    if(this.lost)return true;
    if(performance.now()-this.awaySince>=this.waitBackMs)return false;
    let n=0;try{n=this.textures?this.textures.restoring():0;}catch(_){n=0;}
    if(n>0){if(this.wholeRaf>0)cancelAnimationFrame(this.wholeRaf);this.wholeRaf=0;return true;}
    /* (every picture up: one animation frame more, in which the board's views draw them, before the frame that shows
       it; shown on the frame the last one went up, the lab's Chromium 2x showed 4 of 16 tiles empty for a frame) */
    if(this.wholeRaf===0){this.wholeRaf=requestAnimationFrame(()=>{this.wholeRaf=-1;this.dirty=true;this.invalidate();});return true;}
    return this.wholeRaf>0;
  }
  /* the board whole again: shown with the frame just drawn, and its owner told */
  _back(){
    if(!this.away||this.lost)return;
    this.away=false;clearTimeout(this.awayTimer);this.awayTimer=0;this.rewarmGen++;
    if(this.wholeRaf>0)cancelAnimationFrame(this.wholeRaf);this.wholeRaf=0;
    const S=this.stats;S.backs++;
    if(this.awaySince>0){S.backMs=Math.round(performance.now()-this.awaySince);if(S.backMs>=this.waitBackMs)S.backCapped++;}
    this._show(this.shown);
    for(const fn of this.onBack)try{fn();}catch(error){this._fault(error);}
  }
  /* the programs compiled again while the board is held back, one a task (as at the stage's start), so its first frame
     back does not compile them all (cloud lab, WebKit 3x: the first frame after a restore took 374 ms) */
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
  _restored(){
    if(!this.lost)return;
    clearTimeout(this.lostTimer);this.lostTimer=0;
    this.lost=false;this.stats.restored++;
    if(this.fallen||this._gone())return;
    /* (THE BOARD WHILE THE GRAPHICS ARE AWAY: held back until its pictures are up again, waitBackMs at most; with no
       board up, nothing is held back, and the next board opens as any does) */
    this.awaySince=performance.now();
    clearTimeout(this.awayTimer);this.awayTimer=0;
    if(!this.active)this._back();
    else{this.awayTimer=setTimeout(()=>{this.awayTimer=0;this.dirty=true;this.invalidate();},this.waitBackMs);this._rewarm();}
    if(this.masks){this.masks.d0=0;this.masks.d1=this.masks.h;this.grads.d0=0;this.grads.d1=this.grads.n;}
    for(const s of this.surfaces)for(const l of s.layers){l.changed=true;l.rtDirty=true;
      try{l.el.dispatchEvent(new Event('contextrestored'));}catch(_){}}
    /* (THE UPPER DECK'S PATCH WAY: its patches are made again from the layers drawn again) */
    if(this.deck&&this.deck.patch){const q=this.deck.patch;q.stale=true;q.pend=false;q.pbo=null;q.pboBytes=0;}
    /* the celebrations' programs compiled again off screen, never at their next moment */
    if(this.cel)try{this.cel.warm();this.textures?.account('celebrations',this.cel.bufferBytes);}catch(error){this._fault(error);}
    /* (and THE SHOW LIGHTS') */
    if(this.showL)try{this.showL.warm();this.textures?.account('show',this.showL.bufferBytes);}catch(error){this._fault(error);}
    /* (and THE TRICK LOOKS') */
    if(this.tl)try{this.tl.warm();this.textures?.account('tricks',this.tl.bufferBytes);}catch(error){this._fault(error);}
    this._show(this.shown);
    this.dirty=true;this.invalidate();
    for(const fn of this.onRestored)try{fn();}catch(error){this._fault(error);}
  }
  /* A context that did not come back in time: the match goes on on the Canvas Surface (its owner rebuilds it there),
     and the report says so. */
  _giveUp(){
    if(!this.lost||this.fallen)return;
    this.fallBack('lost');
  }
  /* The page's GPU Surface given up for good: a context that stayed lost (lost), or a board that threw at create or in
     its frames on it, or a render that threw (fault). Hidden at once; each board on it is told (its owner puts it up
     again on today's canvases) and every later match draws on today's canvases with this why. Answers whether it
     fell now. */
  fallBack(why){
    if(this.fallen)return false;
    this.fallen=true;this.stats.fallback=true;this.rend='canvas';this.why=why==='lost'?'lost':'fault';
    try{this._keepDrop();}catch(_){}
    /* (THE OVATION STORM: today's canvases have none; the WebGPU form's device is let go) */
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
  /* ---- THE CELEBRATIONS ---- */
  /* made once a page (programs compiled and drawn once off screen, their buffers): at the stage's start where the switch
     has them on (_celStepped: a making an idle step), else as the first board with them seats. (A PROGRAM THE DEVICE
     REFUSED, _linked: a knockout whose pass to the screen draws nothing would leave the board undrawn for its window.
     A program refused is asked in its other wordings (EVERY PROGRAM SAID ANOTHER WAY); a page whose device refuses one
     of its way's in every wording has no celebrations: every ask answers false, as on today's canvases, and the fault
     says which, in the driver's words.) */
  /* THE PROGRAMS LINKED AHEAD: the celebrations made (their programs and buffers; nothing linked, nothing drawn) in a
     step before the one that warms them, so the stepped start can link their programs ahead; their first making takes
     them (_celF), in their first wording; a making after a refusal links the normal way */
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
  /* (a making's answer: the family kept, or none for the page where a program was refused in every wording) */
  _celDone(L){
    if(L===null){this.cel=null;this.celOff=true;return null;}
    if(!L)return this.cel;
    this.cel=L;
    this.textures?.account('celebrations',L.bufferBytes);
    return L;
  }
  /* surface's moment (GpuSurface.celebrate): at in the board's CSS px, the host's place added (as every layer's is) */
  celebrate(surface,kind,at){
    if(surface!==this.active||!surface.celebrations||this.fallen||!this.renderer||this._gone())return false;
    const x=Number(at?.x),y=Number(at?.y);
    if(!Number.isFinite(x)||!Number.isFinite(y))return false;
    if(kind!=='win'&&kind!=='ko')return false;
    const cel=this.cel||this._celBuild();
    if(!cel)return false;
    /* it starts at the stage's next drawing, on the frame's own time (the time every later frame ages it by), so its
       start and its age never come from two clocks (the lab's frame control runs them on different bases) */
    cel.play(kind,surface.hostX+x,surface.hostY+y);
    this.invalidate();
    return true;
  }
  /* surface's knockout decided (GpuSurface.celebrateSoon): its target made at the next drawing */
  celebrateSoon(surface,kind){
    if(surface!==this.active||!surface.celebrations||this.fallen||!this.renderer||kind!=='ko'||this._gone())return false;
    const cel=this.cel||this._celBuild();
    if(!cel)return false;
    cel.soon();
    this.invalidate();
    return true;
  }
  /* what the celebrations did on this page (the suites and the lab): null where none were made */
  celebrations(){return this.cel?this.cel.report():null;}
  /* ---- THE OVATION STORM ---- */
  /* its WebGL form, made once a page (its program compiled and drawn once off screen, its buffer): in the stepped start
     where the switch has it on (_stormGlStepped: a wording an idle step), else the first time a storm needs it; a
     device that refuses its program in every wording (ITS PROGRAM SAID ANOTHER WAY) has none, and the fault says so,
     in the driver's words */
  /* THE PROGRAMS LINKED AHEAD: the storm's first wording made (its program and buffer; nothing linked, nothing drawn)
     in a step before the one that warms it; _stormGlWay takes it */
  _stormMake(){
    if(this.stL||this.stOff||!this.renderer||this.fallen||this._gone())return null;
    return this.stMade||(this.stMade=new StormGl(this,this._stormGlWays()[0]||0));
  }
  _stormGlBuild(){
    if(this.stL||this.stOff||!this.renderer||this.fallen||this._gone())return this.stL;
    for(const way of this._stormGlWays()){
      if(this._stormGlWay(way))return this.stL;
      if(this.stOff||!this.renderer||this.fallen||this._gone())return null;
    }
    this._stormGlRefused();
    return null;
  }
  async _stormGlStepped(step){
    let first=true;
    for(const way of this._stormGlWays()){
      if(!first)await step();
      first=false;
      if(this.stL||this.stOff||!this.renderer||this.fallen||this._gone())return;
      if(this._stormGlWay(way))return;
    }
    this._stormGlRefused();
  }
  /* (the wordings this stage can ask: GLSL ES 3.00 on WebGL 2 alone) */
  _stormGlWays(){return glWays(STORM_GL_FRAGMENT,this.gl2);}
  /* (one wording made, warmed and asked: kept where it links, else let go, the driver's words for the first kept) */
  _stormGlWay(way){
    /* (THE PROGRAMS LINKED AHEAD: the wording the start made ahead, where it is this one) */
    const made=this.stMade;this.stMade=null;
    const L=made&&made.way===way?made:new StormGl(this,way);
    try{L.warm();}catch(error){this._fault(error);}
    if(this._linked(L.program)){
      this.stL=L;
      if(way>0)(this.worded||(this.worded=[])).push('storm'+way);
      this.textures?.account('storm',L.bufferBytes);
      return L;
    }
    if(this.stSaid===undefined)this.stSaid=this._said(L.program);
    try{L.destroy();}catch(_){}
    return null;
  }
  _stormGlRefused(){
    this._fault(programRefused('hr-storm',this.stSaid||''));
    this.stL=null;this.stOff=true;
  }
  /* its WebGPU form's device, started once a page, `after` ms from now (STORM_START_AFTER_MS: never inside the stage's
     start or a board's opening), where storms are on and not held to the WebGL form; a software adapter on a loopback
     host only (the cloud lab) */
  _stormGpuStart(after){
    if(this.fallen||!stormOn()||stormForced()==='webgl'||stormForced()==='rich'||this._stormChipHeld())return;
    const G=this.stG;if(G&&(G.ready||G.dead||G.starting))return;
    clearTimeout(this.stTimer);
    this.stTimer=setTimeout(()=>{
      this.stTimer=0;
      if(this.fallen)return;
      const g=this.stG||(this.stG=new StormGpu(this));
      if(g.ready||g.dead||g.starting)return;
      g.starting=true;
      let fb=false;try{fb=loopbackHost();}catch(_){fb=false;}
      g.start(fb).then(ok=>{g.starting=false;if(ok)this._stormPlace();},()=>{g.starting=false;});
    },after>=0?after:STORM_START_AFTER_MS);
  }
  /* its WebGPU form's canvas laid in the active board's root, over the deck's (StormGpu.place) */
  _stormPlace(){
    const G=this.stG;if(!G||!G.canvas)return;
    const s=this.active,root=s&&this.canvas?this.canvas.parentNode:null,D=this.deck;
    G.place(root,D&&D.el.parentNode===root?D.el:null,s&&s.deckZ>0?s.deckZ:DECK_Z);
  }
  /* (a device lost that was not the page's own: started once more, a while later) */
  _stormRestart(){if(!this.fallen)this._stormGpuStart(STORM_RESTART_AFTER_MS);}
  /* the chip's form held off for the page: the server's switch names this family (any word), or THE STORM'S MEMORY holds
     it on this device; the lab's form 'webgpu' starts it anyway */
  _stormChipHeld(){
    if(stormForced()==='webgpu')return false;
    return this.stCap!==''||performance.now()<this.stKeptUntil;
  }
  /* THE STORM'S MEMORY read as the stage starts: a chip held starts no device until its hold is over (and plays no storm
     on the chip till then), a rich form held plays the simpler one (the lab's held forms read none) */
  _stormKeptRead(){
    if(stormForced())return;
    const k=stormKept(),t=Date.now(),at=performance.now();
    if(k.gpu.until>t){this.stKeptUntil=at+(k.gpu.until-t);this.stUntil=Math.max(this.stUntil,this.stKeptUntil);}
    if(k.rich.until>t)this.stRichUntil=Math.max(this.stRichUntil,at+(k.rich.until-t));
  }
  /* a storm's reading or THE WATCH told THE STORM'S MEMORY of form ('gpu' or 'rich'); not for a form the lab holds */
  _stormKeep(form,bad){if(!stormForced())stormKeep(form,bad);}
  /* the floor a storm's frames are read against: STORM_FLOOR of 30 a second, of the board's own pace where slower */
  _stormFloor(){const pace=this.paceMs>FRAME_MS?1000/this.paceMs:60;return STORM_FLOOR*Math.min(30,pace);}
  /* the form a storm on surface plays in: WebGPU where its device is up, the board is at its whole look (THE TOP STEP)
     and no storm of the page's on the chip missed the floor lately; else WebGL (the lab may hold one) */
  _stormForm(surface){
    const f=stormForced(),G=this.stG,up=!!G&&G.ready&&!!G.canvas;
    if(f==='webgl'||f==='rich'||!up)return 'webgl';
    if(f==='webgpu')return 'webgpu';
    if(surface.stormCap==='webgl'||surface.stormCap==='simple')return 'webgl';
    if(surface.stormFull===false||performance.now()<this.stUntil)return 'webgl';
    if(!this._stormRoom()){this.stRoomed++;return 'webgl';}
    return 'webgpu';
  }
  /* THE ROOM: the board's working frames over about the last STORM_ROOM_MS drew STORM_ROOM of its pace or more (none
     read: room); stRoomFps keeps the reading for the lab */
  _stormRoom(){
    const ms=this.stRoomMs;
    if(!(ms>0)){this.stRoomFps=0;return true;}
    const fps=1000/ms,pace=this.paceMs>FRAME_MS?1000/this.paceMs:60;
    this.stRoomFps=Math.round(fps*10)/10;
    return fps>=STORM_ROOM*Math.min(60,pace);
  }
  /* THE RICH WEBGL FORM for a storm in the WebGL form: the board at its whole look, with room, the server's switch not
     holding its family to the simpler form, and no rich storm of the page's (or the device's: THE STORM'S MEMORY)
     missed the floor lately, nor THE WATCH held it to half (the lab may hold it, or hold the simpler form) */
  _stormRich(surface){
    const f=stormForced();
    if(f==='rich')return true;
    if(f==='webgl'||surface.stormCap==='simple'||surface.stormFull===false||surface.stormHalf===true)return false;
    if(performance.now()<this.stRichUntil||performance.now()<this.stHalfUntil)return false;
    return this._stormRoom();
  }
  /* surface's storm (GpuSurface.storm): the board's CSS px, the host's place added; it starts at the stage's next
     frame, on the frame's own time. One at a time: a new one takes the place of one still playing. */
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
    /* (THE WATCH ended a storm at half its particles lately: none for now) */
    if(!held&&at<this.stNoneUntil)return false;
    /* (THE STORM'S MEMORY's hold of the chip over: its device started now, for the page's next storms) */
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
  /* The storm's frame at now (_render, once a stage frame): its WebGPU form drawn; true where a pass is to be drawn
     for it (its WebGL form, and the frame after it ends). Its own frames are counted, a whole second at a time,
     for its reading (_stormEnd). A device lost or failing mid-storm hands it to the WebGL form at the same clock. */
  _stormFrame(p,now){
    if(p.at===now){
      /* (a frame time that stands still while the stage still renders, never seen on a phone: the storm ends rather
         than keep the stage drawing every frame for it) */
      if(++p.same>STORM_STUCK_RENDERS){const gl=p.form==='webgl';this._stormEnd(p,now);return gl;}
      return p.form==='webgl';
    }
    p.at=now;p.same=0;
    if(p.t0<0)p.t0=now;
    const tau=(now-p.t0)/1000;
    if(tau>STORM_TIMES.end){const gl=p.form==='webgl';this._stormEnd(p,now);return gl;}
    /* (a gap of a second or more, the page hidden or the app switched: its frames are not read, and THE WATCH starts
       again) */
    if(p.lastAt>0&&now-p.lastAt>=1000){p.gap=true;p.ws.length=0;p.wFrom=now;}
    p.frames++;p.bins[Math.min(3,Math.floor(tau))]++;p.lastAt=now;
    /* THE WATCH: from STORM_WATCH_MS after its first frame, its last STORM_WATCH_MS under STORM_CUT of the floor steps it
       down now; one that ends draws the frame after it */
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
  /* THE WATCH's step down, at the storm's clock: the chip's form to the simpler WebGL form (the device's work for it
     ended), the rich form to the simpler, the simpler to half its particles, and half to none (the storm ends). The form
     it left is held for the page's next storms as a miss holds it, doubling (the chip's and the rich form's on the
     device too: THE STORM'S MEMORY); a storm ended at half holds every storm off a while. True where it plays on. */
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
  /* The storm over: its reading (frames over its window, its mean and its slowest whole second against STORM_FLOOR of
     the board's pace), and, for one on the chip, THE TOP STEP's backoff: a miss holds the WebGL form for stBack ms,
     doubling, a hold puts it back (and THE STORM'S MEMORY on the device, as for the rich form) */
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
  /* the storm playing ended at once (its board gone, a lost context, the stage given up) */
  _stormStop(){
    const p=this.stPlay;if(!p)return;
    this.stPlay=null;
    try{this.stG?.end();}catch(_){}
    if(p.form==='webgl'&&!this.fallen&&this.renderer){this.dirty=true;try{this.invalidate();}catch(_){}}
  }
  /* what the storms did on this page (the suites and the lab): null where storms are off */
  storms(){
    if(!stormOn()&&!this.stG&&!this.stL)return null;
    const p=this.stPlay;
    return {on:stormOn(),forced:stormForced(),gpu:this.stG?this.stG.report():null,gl:this.stL?this.stL.report():null,glOff:this.stOff,
      play:p?{form:p.form,handed:p.handed,frames:p.frames,tau:p.t0>=0?Math.round((this.nowMs-p.t0))/1000:0,rich:p.rich===true,half:p.half===true,cut:p.cut}:null,
      cap:this.stCap,kept:Math.max(0,Math.round(this.stKeptUntil-performance.now())),richUntil:Math.max(0,Math.round(this.stRichUntil-performance.now())),
      halfUntil:Math.max(0,Math.round(this.stHalfUntil-performance.now())),noneUntil:Math.max(0,Math.round(this.stNoneUntil-performance.now())),
      until:Math.max(0,Math.round(this.stUntil-performance.now())),back:this.stBack,runs:this.stRuns.slice(),room:{fps:this.stRoomFps,held:this.stRoomed},
      counts:{gpu:this.stats.stGpu,gl:this.stats.stGl,miss:this.stats.stMiss,handed:this.stats.stHanded,rich:this.stats.stRich,cut:this.stats.stCut}};
  }
  /* ---- THE SHOW LIGHTS ---- */
  /* made once a page, the first time a board with any of them on tells them (programs compiled and drawn once off
     screen, their buffers); a program the device refuses is asked in its other wordings (EVERY PROGRAM SAID ANOTHER
     WAY), and a device that refuses one in every wording has none, and the fault says which, in the driver's words */
  _showBuild(){
    if(this.showL||this.showOff||!this.renderer||this.fallen||this._gone())return this.showL;
    const L=this._wordedBuild({make:wd=>new ShowLights(this,wd),wd:this.showWd||(this.showWd=glWordings()),only:undefined,drop:glDrop});
    if(L===null){this.showL=null;this.showOff=true;return null;}
    if(!L)return this.showL;
    this.showL=L;
    this.textures?.account('show',L.bufferBytes);
    return L;
  }
  /* surface's board told its Reduce Motion, its stages' boxes, their newest cards and the stages won
     (GpuSurface.showLights): each by stage (stage i at [i]; an old tell's stages, a list, taken in its order) */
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
      /* (its floor: where its feet stand, else the foot of its height; its width there: its tile's, else its height's) */
      if(stages[i]&&Number.isFinite(cx)&&Number.isFinite(cy)){
        const s0=Number.isFinite(cs)&&cs>0?cs:0;
        targets[i]={x:surface.hostX+cx,y:surface.hostY+cy,s:s0,f:surface.hostY+(Number.isFinite(cf)?cf:cy+s0/2),w:Number.isFinite(cw)&&cw>0?cw:s0,uid:String(c.uid??'')||('c'+i)};
      }
      closed[i]=list(o.closed,i)===true;
    }
    /* the lamps, left to right, each on a stage, the stages taken by their boxes' x (-1: a lamp with no stage) */
    const order=[];for(let i=0;i<n;i++)if(stages[i])order.push(i);
    order.sort((a,b)=>stages[a].x-stages[b].x);
    const lamps=SHOW_BEAM_LIST.map((_,j)=>order.length===SHOW_BEAM_LIST.length?order[j]:order.length===1&&j===1?order[0]:order.length===2&&j!==1?order[j>>1]:-1);
    surface.showTold={rm:o.rm===true,stages,targets,closed,lamps,at:showNow(performance.now())};
    L.stats.tells++;
    /* (drawn at the next frame even on a board at rest, in the lower pass alone: the lights are drawn nowhere else, so
       the deck's pass is left as it is; a beam swinging to a new card asks for its own frames from there) */
    L.fresh=true;this.invalidate();
    return true;
  }
  /* surface's stage i's glint (GpuSurface.showGlint): only on the board drawn, never under Reduce Motion */
  showGlint(surface,i){
    if(surface!==this.active||!surface.showOn?.sheen||!surface.showTold||surface.showTold.rm||!this.showL||this.fallen)return false;
    if(!(Number.isInteger(i)&&i>=0&&i<SHOW_STAGES_MAX)||!surface.showTold.stages[i]||surface.showTold.closed[i])return false;
    this.showL.glint(i);
    this.invalidate();
    return true;
  }
  /* surface's moment (GpuSurface.celebrate): at in the board's CSS px, the host's place added */
  showMoment(surface,kind,at){
    if(surface!==this.active||!surface.showOn?.mood||!surface.showTold||surface.showTold.rm||!this.showL||this.fallen)return false;
    const x=Number(at?.x),y=Number(at?.y);
    if(!Number.isFinite(x)||!Number.isFinite(y)||(kind!=='win'&&kind!=='ko'))return false;
    this.showL.moment(kind,surface.hostX+x,surface.hostY+y);
    this.invalidate();
    return true;
  }
  /* what the show lights did on this page (the suites and the lab): null where none were made */
  showReport(){return this.showL?this.showL.report():null;}
  /* ---- THE TRICK LOOKS ---- */
  /* made once a page (programs compiled and drawn once off screen, their buffers): where the game starts the stage
     with them on, in the stepped start, one program an idle step (_trickStepped(k)), before any match; else the first
     time a board with them on tells a list. (Made at that first tell in the game, their three programs, each linked
     twice by the engine, were compiled inside the first Trick's window: 0.3-0.9 s in the cloud lab, the longest link
     236 ms; the phone round's cloud check, 14 Dec 2026.) A program the device refuses is asked in its other wordings
     (EVERY PROGRAM SAID ANOTHER WAY: in the stepped start a making an idle step, _trickStepped); a device that refuses
     one in every wording has none (the effects module then plays today's engine: GpuSurface.trickLooks answers false),
     and the fault says which, in the driver's words. */
  /* THE PROGRAMS LINKED AHEAD: the looks made (their programs and buffers; nothing linked, nothing drawn) in a step
     before the ones that warm them, a program a step (_trickStepped(k) then finds them made); null where they are not
     to be (WebGL 1, as _trickBuild says) */
  _trickMake(){
    if(this.tlWarm||this.tlOff||!this.renderer||this.fallen||this._gone())return null;
    if(this.rend!=='webgl2'){this.tlOff=true;return null;}
    return this.tl||(this.tl=new TrickLooks(this,this.tlWd||(this.tlWd=glWordings())));
  }
  _trickBuild(only){
    if(this.tlWarm||this.tlOff||!this.renderer||this.fallen||this._gone())return this.tl;
    /* (WebGL 2 only: the fields' programs are GLSL ES 3.00 and the noise's table one channel; on WebGL 1 every Trick
       plays on today's engine, as with the looks off, and nothing is reported) */
    if(this.rend!=='webgl2'){this.tlOff=true;return null;}
    return this._trickDone(this._wordedBuild(this._trickF(only)),only);
  }
  async _trickStepped(only,step){
    if(this.tlWarm||this.tlOff||!this.renderer||this.fallen||this._gone())return;
    if(this.rend!=='webgl2'){this.tlOff=true;return;}
    const f=this._trickF(only);f.step=step;f.done=()=>!!(this.tlWarm||this.tlOff);
    this._trickDone(await this._wordedStepped(f),only);
  }
  /* (their making: the one being warmed program by program kept as the stage's until a program of it is said again) */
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
  /* surface's list for this frame (GpuSurface.trickLooks): every x, y in the board's CSS px, the host's place added */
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
  /* what the Trick looks did on this page (the suites and the lab): null where none were made */
  trickReport(){return this.tl?this.tl.report():null;}
  /* Programs compiled and every blend state used once, off screen, before a match needs them (plan: warm-up during
     match search). One small render into a texture of its own. warm(v): that program alone (the stepped start
     takes one an idle step); warm(): every one. */
  warm(only){
    if(!this.renderer||this._gone())return false;
    const P=this.P;
    /* every program variant (or the one asked for) with every blend state */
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
  /* What the match's frame report carries (Measurement thread, plan 6.3 item 4). */
  /* Where one match's counts start (rivals.js marks the stage as a board goes up): report(mark) gives that match's
     means and intervals, and its own context losses, restores, skipped calls, faults and hatched draws, and whether
     the stage fell back during it; report() the page's. (Tests, 12 Dec 2026: the counts were the page's, so a clean
     match after one that lost its context reported that loss again.) */
  mark(){const s=this.stats,w=this.raw;this.densLow=w&&this.dens<1?Math.min(1,densityOf(w.dpr,this.dens)/w.dpr):1;return {renders:s.renders,draws:s.draws,binds:s.binds,targets:s.targets,overdraw:s.overdraw,gaps:s.gaps.slice(),gapMax:s.gapMax,
    lost:s.lost,restored:s.restored,skipped:s.skipped,faults:s.faults,hatched:s.hatched,exotic:s.exotic,fallback:s.fallback,
    /* (THE OVATION STORM: its counts, and its slowest second afresh) */
    stGpu:s.stGpu,stGl:s.stGl,stMiss:s.stMiss,stHanded:s.stHanded,stRich:s.stRich,stCut:s.stCut,stLow:(this.stLow=0)};}
  report(mark){
    const s=this.stats,m=mark&&mark.gaps?mark:null;
    const since=k=>Math.max(0,(s[k]||0)-(m&&typeof m[k]==='number'?m[k]:0));
    /* texture memory: the store's peak, which counts the vector side's smaller copies and both its atlases as well
       (they tell it what they hold, Textures.account) */
    const T=this.textures;
    const n=s.renders-(m?m.renders:0),mean=(v,w)=>n>0?Math.round((v-(m?w:0))/n*100)/100:0;
    /* the lab's frame intervals (p99Ms, longestMs): the game's own frame clock is the frame report's */
    let total=0;const g=new Uint32Array(GAP_BINS);
    for(let i=0;i<GAP_BINS;i++){g[i]=s.gaps[i]-(m?m.gaps[i]:0);total+=g[i];}
    let p99=0,top=0;
    if(total>0){let need=Math.ceil(total*0.99),acc=0;for(let i=0;i<GAP_BINS;i++){acc+=g[i];if(acc>=need){p99=i;break;}}
      for(let i=GAP_BINS-1;i>=0;i--)if(g[i]>0){top=i;break;}
      if(top===GAP_BINS-1)top=Math.round(s.gapMax);}
    return {rend:this.rend,why:this.why,family:this.family,scale:this.scale,step:this.step,
      /* (THE ADAPTIVE STEPS: the lowest share of the screen's density drawn at since the mark) */
      lowScale:Math.round(this.densLow*100)/100,
      texMb:T?Math.round(T.peak/1048576*10)/10:0,
      /* the picture set this device draws (D19: 'astc' where the GPU reads ASTC 5x5, else today's WebP as RGBA); every
         picture is WebP until the picture store reads its own */
      texSet:this.textures?.set==='astc'?'astc':'webp',
      lost:since('lost'),restored:since('restored'),skipped:since('skipped'),fallback:s.fallback&&!(m&&m.fallback===true),renders:s.renders,frames:s.frames,faults:since('faults'),
      overdraw:mean(s.overdraw,m&&m.overdraw),draws:mean(s.draws,m&&m.draws),binds:mean(s.binds,m&&m.binds),targets:mean(s.targets,m&&m.targets),
      p99Ms:p99,longestMs:top,
      hatched:since('hatched'),exotic:since('exotic'),
      /* THE OVATION STORM: the page's effects layer (webgpu where its device is up, else webgl, and why: fxWhy), where
         storms are on; the storms since the mark on each form, those that missed the floor, those handed from a lost
         device, those in the rich form, those THE WATCH stepped down, and the slowest storm second */
      ...(stormOn()?{fx:this.stG&&this.stG.ready?'webgpu':'webgl',fxWhy:this.stG?(this.stG.ready?'':this.stG.why||'device'):stormForced()==='webgl'||stormForced()==='rich'?'webgl':
          this.stCap!==''?'switch':this.stKeptUntil>0?'kept':'',
        stGpu:since('stGpu'),stGl:since('stGl'),stMiss:since('stMiss'),stHanded:since('stHanded'),stRich:since('stRich'),stCut:since('stCut'),stLow:this.stLow>0?this.stLow:0}:{}),
      warnings:this.P?.warnings?.().length||0};
  }
  skipped(){return {...this.skippedBy};}
  /* What the vector side did (the lab and the fixtures read it): shapes rasterised and their pixels, cells found
     again, times the coverage atlas was emptied and times it was freed, its size, gradient rows in use. */
  vectors(){
    const M=this.masks,G=this.grads;
    return M?{rasters:M.rasters,pixels:M.pixels,hits:M.hits,resets:M.resets,frees:M.frees,atlasW:M.w,atlasH:M.h,cells:M.nc,figures:M.nf,parts:M.np,gradRows:G.n,
      hatched:this.stats.hatched,exotic:this.stats.exotic,levels:this.stats.levels,small:this.stats.small,smallFull:this.stats.smallFull,
      edgeSum:this.stats.edgeSum,bands:this.stats.bands,bandQuads:this.stats.bandQuads,noClip:this.stats.noClip,layCopy:this.stats.layCopy,draws:this.stats.draws,
      bottomMade:this.stats.bottomMade,bottomLaid:this.stats.bottomLaid,bottomOld:this.stats.bottomOld,bottomNo:this.stats.bottomNo,bottomK:this.bottom.k,bottomNeed:this.bottom.need,bottomOk:this.bottomOk,
      esSent:this.stats.esSent,esHeld:this.stats.esHeld,esBytes:this.stats.esBytes}:null;
  }
  /* One layer's own pixels as the scene draws them, alone on nothing (the parity harness and the fixtures): w * h * 4
     bytes, premultiplied, top row first. */
  layerPixels(layer){
    if(!this.renderer||this._gone())return null;
    this._render(true);
    /* a layer off the page, whose atlas room was freed, is built here (the frame's render builds it only on the page) */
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
  /* One layer built outside a render (readLayer): as _render builds the frame's layers, until the atlases hold its
     shapes and gradients (as there: freed, emptied, made larger; the other layers that read an emptied one build
     again at the next render, which their epochs ask for), and the rows it wrote are uploaded before it is drawn. */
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
  /* Layer l's pixels x, y, w by h (its own pixels, as its canvas holds them) drawn alone, as the stage draws it (its
     draws, composites and coverage; not its place, opacity or density on screen), into a target of their own, and read
     back unpremultiplied as getImageData answers. Null where nothing can be drawn. For the suites (Painter.getImageData
     on a test page): it waits for the GPU. */
  readLayer(l,x,y,w,h){
    if(!this.renderer||this.fallen||!l||!(w>0&&h>0)||this._gone())return null;
    const gl=this.gl,max=gl?gl.getParameter(gl.MAX_TEXTURE_SIZE)|0:0;
    if(!(w<=max&&h<=max))return null;
    const P=this.P,iso=l.iso,keep=[iso[0],iso[1],iso[2],iso[3]];
    let rt=null,out=null;
    try{
      /* a layer drawn on since the last render is built now, and what it rasterised is in the atlases before it is
         drawn (_buildNow); the screen still takes the change at its next render */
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
  /* the page's one Stage (D8) */
  page(){return PAGE_STAGE||(PAGE_STAGE=new Stage());},
  pace,
  FRAME_MS,
});

/* MatchRenderer.prefetch(list[, {astc}]): the next board's picture files read ahead, between matches (readAhead has
   the contract). On a stage that draws, its store reads them, on its own probe. With none (not started, still
   starting, or a page that draws today's canvases) the caller's fact decides which version; without the fact there
   is nothing it may read: stopped is 'off'. */
/* WOULD IT FIT, AND A HOLD, asked of the page's stage with no board up (the park module's lobby, Scenery's g2): the
   stage's store's fits and hold (Textures.fits has the contract). false and null where no stage draws. */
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
/* (a board is going up, whatever it draws on: nothing is read ahead beside it) */
function boardUp(stage){aheadStop('match');stage?.textures?.prefetchStop('match');}

/* ---- the switch, as the match asks it ----
   surfaceFor(options): the Surface a match draws its board with, and why. Options: server (the boot payload's
   match_renderer), override (the lab's; labOverride() when omitted), root (the match's root element: the stage
   covers it), host (the element the module's canvases are positioned in), strict (fixtures). The Canvas Surface
   whenever the answer is canvas. */
async function surfaceFor(options={}){
  const stage=StageApi.page();
  boardUp(stage);
  const answer=await stage.start({server:options.server,override:options.override});
  /* (a stage that gave its Surface up says so in its own two words, as surfaceNow, whatever its start had answered) */
  if(stage.fallen)return {surface:CanvasSurface,rend:stage.rend,why:stage.why,stage,scale:1,step:''};
  if(answer.rend==='canvas'||!stage.renderer)return {surface:CanvasSurface,rend:answer.rend,why:answer.why,stage,scale:1,step:''};
  if(stage.lost)return {surface:CanvasSurface,rend:'canvas',why:'lost',stage,scale:1,step:''};
  const surface=stage.surface({root:options.root,host:options.host,strict:options.strict===true,scale:options.scale,step:options.step,celebrate:options.celebrate});
  return {surface,rend:answer.rend,why:answer.why,stage,scale:surface.scale,step:surface.step};
}
/* The same answer without waiting, for a match that is starting (rivals.js, matchSurfaceFor): null while the page's
   stage has not answered yet (its start, Stage.start, is what waits for the engine and the device). A match never
   waits for the renderer. */
function surfaceNow(options={}){
  const stage=StageApi.page();
  boardUp(stage);
  if(!stage.settled)return null;
  if(stage.rend==='canvas'||!stage.renderer||stage.fallen)return {surface:CanvasSurface,rend:stage.rend,why:stage.why,stage,scale:1,step:''};
  /* a context lost in the lobby and not back yet: this match on today's canvases, saying so (D12) */
  if(stage.lost)return {surface:CanvasSurface,rend:'canvas',why:'lost',stage,scale:1,step:''};
  /* D17's scale and step from the switch the game holds now (server), so a change between two matches reaches the next */
  const fit=options.server===undefined?{}:stage.fit(options.server);
  if(fit.canvas)return {surface:CanvasSurface,rend:'canvas',why:'family',stage,scale:1,step:fit.step};
  const surface=stage.surface({root:options.root,host:options.host,strict:options.strict===true,scale:fit.scale,step:fit.step,celebrate:fit.celebrate,storm:fit.storm});
  return {surface,rend:stage.rend,why:stage.why,stage,scale:surface.scale,step:surface.step};
}

const TEST=Object.freeze({parseColour,backdropOf,packPremultiplied,makeClip,intersectClips,versionedCanvas,OFFSCREEN_VERSION,pace,GL_ATTRS,sheetCuts,bandRows,pictureThread,pagesOf,readPage,readManifest,pageBytes,PAGE_LAYOUT,PIC_MAX_SIDE,PIC_BUDGET_BYTES,PIC_BUDGET_APPLE,APPLE_WEBKIT,PIC_GRACE_MS,UPLOAD_BAND_TEXELS,
  PathData,strokeOutline,SK,covBegin,covPolys,covEnd,cornerRadii,arcSweep,CAPS,JOINS,makeGradient,GRADS,PATH2D,VARIANT_NAMES,BLEND_MODES,
  cacheOnly,cacheOnlyForget:()=>{CACHE_ONLY=null;},STAND_MAX_BYTES,STAND_WAIT_MS,CACHE_ONLY_KEY,
  linkRate,linkSpan,linkForget:()=>{LINK.spans.length=0;},pagesBytes,
  levelOf,levelSide,heldInMemory,IN_MEMORY,sourceBleeds,BY_PARTS,PART_MARGINS,PART_IDLE_RENDERS,ISO_LADDER,ISO_SHRINK_AFTER,ISO_IDLE_RENDERS,PK_CELL,PK_ROW,PK_FULL_IN,PK_FULL_OUT,ISO_PACK,isoPackNow,layMeshNow,gridRead,gridAt,gridPut,GRID_KEY,GRID_FINE,GRID_N,GRID_LEAD,GRID_W,GRID_H,roundRectStart:()=>RRECT_ASKED?(RRECT_FROM_LEFT?'left':'top'):'',
  deckPath,deckWanted,switchOn,DECK_CHROMIUM_MIN,DECK_WEBKIT_MIN,DECK_WEBKIT_WAY,DECK_PATCH_READ,deckRead,DECK_STRIP_PX,DECK_STRIP_SHARE,DECK_STRIP_SLACK,DECK_PATCH_ROWS,DeckPatch,deckContext,deckReach,deckStraight,
  edgeSumForce:f=>{if(f!==undefined)EDGESUM_FORCE=f==='off'||f==='small'?f:'';return EDGESUM_FORCE;},edgeSumCan,EDGESUM_MAX,
  noClipForce:f=>{if(f!==undefined)NOCLIP_FORCE=f==='off'?'off':'';return NOCLIP_FORCE;},
  layForce:f=>{if(f!==undefined)LAY_FORCE=f==='off'?'off':'';return LAY_FORCE;},
  bottomForce:f=>{if(f!==undefined)BOTTOM_FORCE=f==='off'?'off':'';return BOTTOM_FORCE;},BOTTOM_KEEP,BOTTOM_STILL,BOTTOM_GROW,BOTTOM_MIN,BOTTOM_PAYS,BOTTOM_NEED_MAX,bottomNow,
  alignForce:f=>{if(f!==undefined)ALIGN_FORCE=f==='off'?'off':'';return ALIGN_FORCE;},alignUniforms,
  insideForce:f=>{if(f!==undefined)INSIDE_FORCE=f==='off'||f==='never'?f:'';return INSIDE_FORCE;},INSIDE_EDGES,INSIDE_CLIPS,INSIDE_EDGES_NEVER,INSIDE_CLIPS_NEVER,
  wordingForce:f=>{if(f!==undefined)WORDING_FORCE=PAINTER_WAYS.includes(f)?f:0;return WORDING_FORCE;},PAINTER_WAYS,painterText,PROGRAM_SAID_MAX,
  glWayForce:f=>{if(f!==undefined)GL_WAY_FORCE=GL_WAYS.includes(f)?f:0;return GL_WAY_FORCE;},GL_WAYS,glWays,glWorded,glWordings,Celebrations,ShowLights,TrickLooks,
  fragmentPrecision:f=>{if(f!==undefined)FRAGMENT_PRECISION=f==='mediump'?'mediump':'';return FRAGMENT_PRECISION;},storeKindWebp,
  stormOn,stormForced,STORM_TIMES,STORM_GL_N,STORM_GL_RICH_N,STORM_WHY,STORM_FLOOR,stormWebKitUa,
  stormFor,stormKept,stormKeep,STORM_KEPT_KEY,STORM_KEPT_MS,STORM_WATCH_MS,STORM_CUT,StormGl,STORM_GL_WAYS});
/* THE UPPER DECK's path this page's stage has, or would have once it starts: 'bitmap', 'copy', or '' where it shows
   none (the deck not wanted here, or the engine has no way: iOS 16 and older, the other WebKits, Firefox). The park
   module asks it before its first board, through rivals.js (parkStoreStage, the pages read ahead), so a page with no
   deck never walks the store's pages for a board that will draw today's (THE PAGE'S DECK BEFORE ITS FIRST BOARD). */
function deckPathPage(){return deckWanted()?deckPathNow():'';}
/* THE STORE'S KIND FOR A LOOK'S COMPARISON (Integration, 13 Dec 2026, for part b's flip): with the over step on, the
   store draws the performers from their ASTC pages wherever the GPU reads them, the cloud's included, and a parity
   or camera run then reads the compression the owner approved (09:27 UTC 12 Dec), judged apart, as a difference in
   the figures themselves. A suite or a lab on a loopback host may keep the store on its WebP kind,
   __PARK_STORE_KIND__ 'webp': the store's probe then answers no ASTC (Textures._probe) and a read-ahead reads the
   WebP (prefetch), so such a run compares compositing alone. Off loopback it is never read, as __GPU_BY_PARTS__. */
function storeKindWebp(host){
  try{return globalThis.__PARK_STORE_KIND__==='webp'&&loopbackHost(host);}catch(_){return false;}
}
return Object.freeze({MatchRenderer,Stage:StageApi,CanvasSurface,surfaceFor,surfaceNow,loadEngine,stepsSoon,stepsNow,startingAt,ENGINE_PATH,ENGINE_VERSION,deckPathNow:deckPathPage,_test:TEST});
};
globalThis.__HYPE_RIVALS_ROUTE_GPU__ = "RIVALS_ROUTE_GPU_V16";
})();
/* RIVALS_ROUTE_GPU_V16 */
