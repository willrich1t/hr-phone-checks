(()=>{
'use strict';
const key='hr.memory.local.1115';
const saved=window.sessionStorage;
const state=JSON.parse(saved.getItem(key)||'null');
const arm=location.pathname.endsWith('/a/play.html')?'A':'B';
const ready=state&&['AB','ABBA'].includes(state.plan)&&Array.isArray(state.rows)&&state.plan[state.rows.length]===arm;
if(!ready){location.replace('../');return;}
let finished=false,missing=0,phase='Loading';
const issues=[];
// Lab only. Record reasons and outcomes, never names, identifiers, URLs, raw errors or image data.
// Observe existing store events. No polling, reads from the GPU, extra asset requests or retry changes.
function pictureTrace(store){
  const failedReasons=new Set(['gone','key','picture_bytes','network','decode','upload','cut','load','store','stall','timeout','let go']);
  const missReasons=new Set(['page','layout','manifest','table','gpu']);
  const bucket=(allowed,reason)=>allowed.has(reason)?reason:'other';
  const reasons=new Map(), files=new Map(),missed=new WeakSet();
  const beforeMiss=store.stats.pageMisses||0,beforeFail=store.stats.failed||0;
  let misses=0,failures=0,paired=0;
  const observed=(key)=>reasons.set(key,(reasons.get(key)||0)+1);
  const event=(f,isMiss,why)=>{
    const phaseName=phase==='Home'||phase==='Entering'||phase==='Warm-up'||phase==='Finishing'?phase:'Playing';
    const held=!!(f.handles?.size||f.owner?.handles?.size);
    if(isMiss){missed.add(f);misses++;}
    else{failures++;if(missed.has(f)){paired++;missed.delete(f);}}
    const code=bucket(isMiss?missReasons:failedReasons,why);
    observed([phaseName,isMiss?'fallback':'failure',code,held?'held':'unheld'].join(' '));
    // The key stays local. A new store entry for the same texture can finish the retry.
    let row=files.get(f.key);
    if(!row){row={};files.set(f.key,row);}
    row.restored=false;
  };
  const miss=store._miss,failed=store._failed,up=store._up;
  if(![miss,failed,up].every(fn=>typeof fn==='function'))return ()=>null;
  const ready=f=>{
    const row=files.get(f.key);
    if(row&&f.state==='ready'){row.restored=true;missed.delete(f);}
  };
  store._miss=function(f,why,reason){
    event(f,true,reason);
    const result=miss.apply(this,arguments);
    ready(f); // A ready stand-in can be promoted without a new upload.
    return result;
  };
  store._failed=function(f,why){
    event(f,false,why);
    return failed.apply(this,arguments);
  };
  store._up=function(f){
    const result=up.apply(this,arguments);
    ready(f);
    return result;
  };
  return (view,t)=>{
    const end={ready:0,released:0,failedHeld:0,failedUnheld:0,waiting:0};
    for(const [key,r] of files){
      const file=store.files.get(key);
      if(file?.state==='ready')end.ready++;
      else if(!file||file.dead)end.released++;
      else if(file.state!=='failed')end.waiting++;
      else if(file.handles?.size||file.owner?.handles?.size)end.failedHeld++;
      else end.failedUnheld++;
    }
    const count=a=>Array.isArray(a)?a.length:null;
    const seen=[...files.values()].filter(r=>r.restored).length;
    const recent=view?.late;
    const number=n=>Number.isFinite(n)?Math.max(0,Math.round(n)):null;
    const duration=(recent?.blank||[]).slice(0,24).map(row=>{
      const steps=[];
      for(const k of ['tile','asked','retry','line','answer','body','decode','upload','cut','podium']){
        const ms=number(row?.steps?.[k]);
        if(ms)steps.push(k+' '+ms);
      }
      return {seen:number(row?.seen),steps};
    });
    return {duration,lateCount:number(recent?.figures),delivery:{...delivery},beforeMiss,beforeFail,misses,failures,paired,unique:files.size,seen,end,
      retries:t.pageAgain||0,downloadStalls:view?.late?.downloads??null,decodeStalls:view?.late?.decodes??null,failed:count(view?.sheets?.failed),retrying:count(view?.sheets?.retrying),
      gaveUp:view?.sheets?.gaveUp??null,blank:count(view?.late?.blank),
      reasons:[...reasons].map(([name,n])=>name+' ×'+n)};
  };
}

function done(data){
  if(finished)return;
  finished=true;
  delete state.started;
  state.rows.push({arm,...data,missing,issues});
  saved.setItem(key,JSON.stringify(state));
  // This leg has been saved. Only the planned navigation can skip the game exit prompt.
  if(window.HypeRivalsLeaveGuard?.replace)window.HypeRivalsLeaveGuard.replace('../?next','phone-check-complete');
  else location.replace('../?next');
}
if(state.started===state.rows.length){done({error:'The browser restarted this game before it could report.'});return;}
state.started=state.rows.length;
saved.setItem(key,JSON.stringify(state));
if(navigator.serviceWorker.controller?.scriptURL!==new URL('sw.js',location.href).href){
  done({error:'Browser did not activate the right test files. Reopen in Chrome or Safari.'});return;
}
class IsolatedStorage{
  constructor(){this.store=new Map();}
  get length(){return this.store.size;}
  getItem(k){return this.store.get(String(k))??null;}
  setItem(k,v){this.store.set(String(k),String(v));}
  removeItem(k){this.store.delete(String(k));}
  key(n){return Array.from(this.store.keys())[n]??null;}
  clear(){this.store.clear();}
}
try{
  Object.defineProperties(window,{
    Storage:{value:IsolatedStorage},localStorage:{value:new IsolatedStorage()},sessionStorage:{value:new IsolatedStorage()}
  });
}catch(_){done({error:'This browser cannot isolate game data. Retry in Chrome or Safari.'});return;}
localStorage.setItem('rivals.install.dismissed.v1','1');
localStorage.setItem('rivals.install.store_app.v2',JSON.stringify({at:Date.now(),via:'no'}));
const errors=[];
let cacheMiss=0;
const delivery={};
function countDelivery(kind,stage){
  const k=stage+' '+kind;
  delivery[k]=(delivery[k]||0)+1;
}
function readPhase(){
  return phase==='Home'||phase==='Entering'||phase==='Loading'?'before':phase==='Warm-up'?'warm-up':'play';
}
function checkArt(url,res,init){
  let path;
  try{path=new URL(url?.url||url,location.href).pathname;}catch(_){return res;}
  if(!/^\/img\/rivals\/(park-gpu|park)\/frames\//.test(path))return res;
  const stage=readPhase(),cache=(init?.cache||url?.cache)==='only-if-cached';
  const unit=path.endsWith('.json')?'manifest':path.endsWith('.ktx')?'KTX':'WebP';
  if(cache)return res; // Reported separately as cache-only misses.
  const method=init?.method||url?.method||'GET';
  const label=method==='HEAD'?'HEAD':unit;
  res.then(r=>{
    const kind=r.headers.get('X-HR-Art');
    countDelivery((!r.ok?'HTTP error':kind==='prepared'?'prepared':kind==='evicted'?'cache missing':'unprepared')+' '+label,stage);
  },e=>countDelivery(e?.name==='AbortError'?'cancelled '+label:'request error '+label,stage));
  return res;
}
const originalFetch=window.fetch.bind(window);
window.fetch=function(url,init) {
  const res=checkArt(url,originalFetch(url,init),init);
  if((init?.cache||url?.cache)!=='only-if-cached')return res;
  return res.then(r=>{
    if(!r.headers.has('X-HR-Local-Miss'))return r;
    cacheMiss++;
    throw new TypeError('No cached response');
  });
};
let hidden=document.hidden?1:0,vs=false;
addEventListener('error',()=>errors.push('error'));
addEventListener('securitypolicyviolation',()=>errors.push('blocked resource'));
addEventListener('unhandledrejection',()=>errors.push('rejection'));
document.addEventListener('visibilitychange',()=>{if(document.hidden)hidden++;});
navigator.serviceWorker.addEventListener('message',e=>{
  if(e.source!==navigator.serviceWorker.controller||typeof e.data?.missing!=='string')return;
  missing++;
  if(issues.length<5)issues.push(phase+' · '+e.data.missing.slice(0,160));
});
setTimeout(()=>done({error:'Run timed out. Check Wi-Fi and keep this tab visible.'}),240000);
const cfg={seed:1};
    const CAST = ["rocket_rabbit", "bruno_the_bear", "beach_ball_crew", "piano_llama", "disco_panda", "ninja_lemur", "peacock_prince", "snow_cone_yeti", "strongman_otter", "hype_dragon"];
    
    const BIG = ["ninja_lemur", "strongman_otter", "piano_llama", "peacock_prince", "bruno_the_bear", "hype_dragon"];
    const LEVEL = { rocket_rabbit: 3, bruno_the_bear: 7, beach_ball_crew: 1, piano_llama: 11, disco_panda: 5, ninja_lemur: 15, peacock_prince: 9, snow_cone_yeti: 2, strongman_otter: 13, hype_dragon: 6 };
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const waitFor = async (fn, ms, what) => { const end = performance.now() + ms; for (;;) { let v = null; try { v = fn(); } catch (_) {} if (v) return v; if (performance.now() > end) throw new Error("timed out waiting for " + what); await sleep(100); } };

    function script(cards, worst, quiet) {
        const num = Object.fromEntries(cards.map(c => [c.id, c.specNumber]));
        const performers = CAST.filter(id => num[id] != null);
        const tricks = cards.filter(c => c.type === "trick").map(c => c.id);
        let s = cfg.seed;
        const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
        const pickOf = list => list[Math.floor(rnd() * list.length)];
        let nextId = 300;
        const act = (slug, owner, stageId, t, over = {}) => ({ instanceId: nextId++, cardId: num[slug], owner, stageId, type: "performer",
            level: LEVEL[slug] || 1, remainingShowMs: 30000, printedShowMs: 30000, zoneCutRemainder: 0, shieldMs: 0,
            frozenUntilMs: 0, startledUntilMs: 0, settleAtMs: t + 1000, settled: false, entranceState: "entering", huge: false,
            sneak: false, slipReady: false, crescendoRateMilliHypePerSecond: 0, effectiveRateMilliHypePerSecond: 0,
            crescendoClockRemainingMs: 0, pulseClockRemainingMs: 0, spawnClockRemainingMs: 0, moveImmuneUntilMs: 0, ...over });
        return { num, performers, tricks, rnd, pickOf, act };
    }

    async function playMatch(H, M, cards, opts) {
        const { worst = false, quiet = false, big = false, warmSecs = 0, onWindow = null } = opts;
        
        const extra = { pending: [], stageOverrides: null };
        const S = script(cards, worst, quiet);
        const every = quiet || big ? Infinity : worst ? 1000 : 2400, maxActs = quiet ? 4 : big ? 6 : worst ? 24 : 12;
        const trickEvery = quiet ? Infinity : big ? 3000 : worst ? 1200 : 4200, popEvery = quiet ? Infinity : big ? 2500 : worst ? 2000 : 6100, ovationEvery = worst ? 5000 : 0;
        const startT = 30000, live = [];
        if (big) {
            



            BIG.filter(id => S.num[id] != null).slice(0, 6).forEach((slug, i) => live.push({ ...S.act(slug, i % 2 ? "blue" : "red", Math.floor(i / 2) % 3, startT,
                { huge: true, settleAtMs: startT + 1000 }), born: 0, dies: Infinity }));
            
            extra.stageOverrides = { 2: { isOpen: true, winner: "none", blueHypeMilli: 90000, redHypeMilli: 120000 } };
        } else if (worst) {
            for (let i = 0; i < 24; i++) live.push({ ...S.act(S.pickOf(S.performers), i % 2 ? "blue" : "red", Math.floor(i / 2) % 3, startT,
                { settled: true, entranceState: "resolved", settleAtMs: startT - 2000, huge: i % 4 === 3 }), born: 0, dies: (20 + S.rnd() * 40) * 1000 });
        } else {
            for (let i = 0; i < 4; i++) live.push({ ...S.act(S.pickOf(S.performers), i % 2 ? "blue" : "red", i % 2, startT,
                { settled: true, entranceState: "resolved", settleAtMs: startT - 2000 }), born: 0, dies: quiet ? Infinity : (8 + i * 6) * 1000 });
        }
        const bare = list => list.map(({ born, dies, ...a }) => a);
        const snap = t => H.emitSnapshot({ timeMs: t == null ? Math.round(M.displayClockMs()) : t, acts: bare(live), pendingTricks: extra.pending, zones: [], energy: 10,
            ...(extra.stageOverrides ? { stageOverrides: extra.stageOverrides } : {}) });
        await H.openMatch({ timeMs: startT, acts: bare(live), pendingTricks: [], zones: [], ...(extra.stageOverrides ? { stageOverrides: extra.stageOverrides } : {}) });
        await waitFor(() => M._parkView, 60000, "the park view");
        const t0 = performance.now();
        const clock = () => Math.round(M.displayClockMs());
        const trickEvents = (n, t) => {
            const out = [];
            for (let i = 0; i < n && live.length; i++) {
                const target = S.pickOf(live), caster = target.owner === "red" ? "blue" : "red", trick = S.pickOf(S.tricks);
                out.push({ type: "trick_resolved", seat: caster, cardId: S.num[trick], stageId: target.stageId, instanceId: target.instanceId, timeMs: t },
                    { type: "act_cut", seat: null, cardId: S.num[trick], stageId: target.stageId, instanceId: target.instanceId, amount: 2000, timeMs: t });
            }
            return out;
        };
        
        const warmQueue = warmSecs > 0 ? [...S.performers] : [];
        let side = 0, lastAdd = -every, lastTrick = 0, lastPop = 0, lastOvation = 0, ovationStage = 0, lastWarm = -1e9;
        let running = true, finished = false;
        const step = async el => {
            const t = clock();
            let changed = false;
            for (const a of live) if (!a.settled && t >= a.settleAtMs) { a.settled = true; a.entranceState = "resolved"; changed = true; }
            const gone = live.filter(a => el >= a.dies);
            if (gone.length) {
                for (const a of gone) live.splice(live.indexOf(a), 1);
                await H.emitEvents(gone.map(a => ({ type: "act_died", seat: a.owner, cardId: a.cardId, stageId: a.stageId, instanceId: a.instanceId, timeMs: t })));
                changed = true;
            }
            if (warmQueue.length && el - lastWarm >= 700) {
                lastWarm = el;
                const slug = warmQueue.shift();
                live.push({ ...S.act(slug, warmQueue.length % 2 ? "blue" : "red", warmQueue.length % 3 === 0 ? 2 : warmQueue.length % 2, t), born: el, dies: el + 5000 });
                changed = true;
            }
            if (el - lastAdd >= every && live.length < maxActs + (warmQueue.length ? 4 : 0)) {
                lastAdd = el; side ^= 1;
                live.push({ ...S.act(S.pickOf(S.performers), side ? "blue" : "red", Math.floor(S.rnd() * (worst ? 3 : 2)), t, worst && S.rnd() < 0.25 ? { huge: true } : {}),
                    born: el, dies: el + 15000 + S.rnd() * 25000 });
                changed = true;
            }
            if (changed) await snap(t);
            if (el - lastTrick >= trickEvery && live.length) { lastTrick = el; await H.emitEvents(trickEvents(worst ? 2 : 1, t)); }
            if (ovationEvery && el - lastOvation >= ovationEvery) {
                lastOvation = el; ovationStage = (ovationStage + 1) % 3;
                await H.emitEvents([{ type: "stage_won", seat: ovationStage % 2 ? "red" : "blue", stageId: ovationStage, timeMs: t }]);
            }
            if (el - lastPop >= popEvery && live.length) {
                lastPop = el;
                const a = S.pickOf(live);
                await H.emitEvents([{ type: "crowd_pop_resolved", seat: a.owner, cardId: a.cardId, stageId: a.stageId, amount: 10000, timeMs: t }]);
            }
        };
        const loop = (async () => {
            for (let i=0;running && i<390;i++) {
                const due = i*100;
                if(due>performance.now()-t0)await sleep(due-(performance.now()-t0));
                if(!running)break;
                try { await step(due); } catch (e) { errors.push("script " + String(e && e.message || e).slice(0, 120)); }

            }
        })();
        return {
            live, S, extra, complete:loop, snap: () => snap(),
            warmDone: () => warmQueue.length === 0,
            async stop() { running = false; await loop; },
            async finale() {
                const t = clock();
                await H.emitEvents([...[0, 1, 2].map(stageId => ({ type: "stage_won", seat: stageId === 1 ? "red" : "blue", stageId, timeMs: t })), ...trickEvents(4, t)]);
                await sleep(1500);
                running = false; await loop;
                H.finalizeLiveMatch();
                await H.connection.emit("MatchEnded", H.buildSnapshot({ timeMs: 90000, isFinal: true, winner: "blue", endReason: "second_ovation", blueOvations: 2, redOvations: 0 }));
                finished = true;
            },
            finished: () => finished
        };
    }

function homeRef(){
  try{
    const s=RR.App.currentNavigationScope(),node=s?.navFrameNode;
    if(!node?.isConnected||node!==document.querySelector('#screen > .screen[data-showtime="home"]'))return null;
    return {scope:new WeakRef(s),node:new WeakRef(node),images:node.querySelectorAll('img').length};
  }catch(_){return null;}
}
function homeStatus(ref){
  if(!ref)return 'unavailable';
  const s=ref.scope.deref(),n=ref.node.deref();
  const state=!n?'collected':n.isConnected?'still mounted':s?.navFrameNode===n?'held by scope':'detached';
  return state+' ('+ref.images+' initial images)';
}
const MIB=1048576;
const round=x=>Math.round(x*10)/10;
const mib=n=>round(n/MIB);
const heap=()=>performance.memory?.usedJSHeapSize?mib(performance.memory.usedJSHeapSize):null;
// Keep numbers only. No callback names, stack traces or page identifiers.
function observePauses(start) {
  const beats=[],tasks=[], frames=[], watches=[];
  function watch(type,rows){
    try {
      if(!PerformanceObserver.supportedEntryTypes.includes(type))return false;
      const absorb=entries=>{for(const e of entries)if(e.duration>=50&&rows.length<800)rows.push([e.startTime-start,e.duration]);};
      const obs=new PerformanceObserver(list=>absorb(list.getEntries()));
      obs.observe({type,buffered:false});
      watches.push(()=>{absorb(obs.takeRecords());obs.disconnect();});
      return true;
    } catch(_){return false;}
  }
  const hasTasks=watch('longtask',tasks),hasFrames=watch('long-animation-frame',frames);
  return {
    beat(){beats.push(performance.now()-start);},
    read(times,end,up,stats){
      for(const stop of watches)stop();
      const windows=[];
      let from=0;
      for(let i=0;i<=times.length;i++){
        const tail=i===times.length,to=tail?end:times[i],gap=to-from;
        if(gap>250)windows.push({from,to,gap,uploads:(tail?stats:up[i])-(up[i-1]||0)});
        from=to;
      }
      const overlap=(a,b,rows)=>Math.max(0,...rows.map(([at,d])=>Math.min(b,at+d)-Math.max(a,at)));
      return windows.sort((a,b)=>b.gap-a.gap).slice(0,3).map(({from,to,gap,uploads})=>{
        let last=from,quiet=0,n=0;
        for(const t of beats)if(t>from&&t<to){quiet=Math.max(quiet,t-last);last=t;n++;}
        return {at:round(from),gap:round(gap),n,quiet:round(Math.max(quiet,to-last)),uploads,
          task:hasTasks?round(overlap(from,to,tasks)):null,frame:hasFrames?round(overlap(from,to,frames)):null};
      });
    }
  };
}

function drawingWindow(stage){
  const start=performance.now(), seen=stage.stats.renders;
  const times=[],up=[],drops=[],returns=[],watch=observePauses(start);
  const cache=stage.textures.stats;
  const u0=cache.uploads,d0=cache.evicted,r0=cache.regrets;
  let last=seen,raf;
  function recordDraw(){
    if(stage.stats.renders!==last){
      last=stage.stats.renders;
      const stamp=stage.last-start;
      if(stamp>0&&stamp>(times[times.length-1]||0)){
        times.push(stamp);
        up.push(cache.uploads-u0);drops.push(cache.evicted-d0);returns.push(cache.regrets-r0);
      }
    }
  }
  function read(){
    watch.beat();recordDraw();
    raf=requestAnimationFrame(read);
  }
  raf=requestAnimationFrame(read);
  return ()=>{
    cancelAnimationFrame(raf);
    
    recordDraw();
    const end=performance.now()-start;
    const pausesDetail=watch.read(times,end,up,cache.uploads-u0);
    if(!times.length||end<1000)throw Error('board');
    const second=1e6,endUs=Math.round(end*1000);
    const changes=new Map([[second,0],[endUs,0]]);
    const gaps=[];
    let t0=0;
    for(const t of times){
      gaps.push(t-t0);
      t0=t;
      const us=Math.round(t*1000);
      changes.set(us,(changes.get(us)||0)+1);
      if(us+second<=endUs)changes.set(us+second,(changes.get(us+second)||0)-1);
    }
    if(end-t0>100)gaps.push(end-t0);
    gaps.sort((a,b)=>a-b);
    let low=Infinity,count=0,lowEnd=0;
    for(const [at,d] of Array.from(changes).sort((a,b)=>a[0]-b[0])){
      count+=d;
      if(at>=second&&at<=endUs&&count<low){low=count;lowEnd=at;}
    }
    let i=times.length-1;
    while(i>=0&&Math.round(times[i]*1000)>lowEnd)i--;
    const within=a=>(a[i]||0)-(a[i-low]||0);
    return {pausesDetail,worst:{end:round(lowEnd/1e6),uploads:within(up),evicted:within(drops),reused:within(returns)},
      measured:{uploads:cache.uploads-u0,evicted:cache.evicted-d0,reused:cache.regrets-r0},
      samples:times.length,seconds:round(end/1000),fps:round(times.length*1000/end),low,
      p95:round(gaps[Math.ceil(gaps.length*.95)-1]),max:round(gaps[gaps.length-1]),
      pauses:gaps.filter(g=>g>250).length,long:gaps.filter(g=>g>=1000).length};
  };
}
function hud(){
  const el=document.createElement('div');
  el.id='testBanner';el.style.cssText='position:fixed;top:max(5px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:2147483647;background:#071632ed;color:white;border:1px solid #75c5ea92;border-radius:18px;font:600 12px/1.3 system-ui;pointer-events:none;padding:5px 12px;white-space:nowrap';
  document.body.append(el);
  return status=>{phase=status;el.textContent=arm+' '+(state.rows.length+1)+'/'+state.plan.length+' · '+status};
}
async function run(){
  const status=hud();
  status('Loading');
  try{await navigator.wakeLock?.request('screen');}catch(_){}
  const H=await waitFor(()=>window.__harness?.ready&&window.__harness,60000,'game');
  const M=window.RR.Match;
  const cards=await fetch('/img/rivals/v2/cards.hype.v2.json').then(r=>r.json()).then(d=>Array.isArray(d)?d:d.cards);
  await waitFor(()=>M.parkGl()!=='pending',55000,'WebGL');
  const st=RR.__test.matchPageStage();
  if(!st?.textures||!M.parkGl())throw Error('WebGL');
  const checkPictures=pictureTrace(st.textures);
  status('Home');
  await sleep(2500);
  const home=st.textures.report().total, heapHome=heap(), homeTrace=homeRef();
  status('Entering');
  const started=performance.now();
  const vsProbe=new MutationObserver(records=>{
    if(document.querySelector('.vs-duel')||records.some(record=>Array.from(record.addedNodes).some(n=>n.matches?.('.vs-duel')||n.querySelector?.('.vs-duel')))){
      vs=true;vsProbe.disconnect();
    }
  });
  vsProbe.observe(document.querySelector('#screen'),{childList:true,subtree:true});
  const play=await playMatch(H,M,cards,{warmSecs:10});
  vs=vs||!!document.querySelector('.vs-duel');
  vsProbe.disconnect();
  const openMs=Math.round(performance.now()-started);
  if(!M._parkView||st.fallen||!st.active)throw Error('board');
  status('Warm-up');
  await sleep(12000);
  status('Measuring');
  const read=drawingWindow(st);
  const until=performance.now()+30000;
  while(performance.now()<until){
    const left=Math.ceil((until-performance.now())/1000);
    status(left+'s left');
    await sleep(Math.min(1000,Math.max(1,until-performance.now())));
  }
  const stats=read();
  status('Finishing');
  const finishing=performance.now();
  await play.complete;
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  const settleMs=Math.round(performance.now()-finishing);
  const t=st.textures.report(),heapEnd=heap();
  const view=M._parkView?.probe?.(),scene=view?.screen;
  const result={...stats,pictures:checkPictures(view,t),build:String(window.__HYPE_RIVALS_FORGIVING_APP__||'').match(/V\d+$/)?.[0]+'/'+'0ae6f8c1',
    deck:st.deck?.path||'none',cues:view?.codeMiss??null, deckLost:!!st.deck?.dropped, painted:!!scene?.painted, zones:scene?.zones?.length, standIns:view?.standIns||0,pages:t.pageMisses||0,
    arena:scene?.pictures?.[0]?.endsWith('/still.webp')?'composite':'layers',
    gl:st.rend,format:t.texSet,screen:innerWidth+'×'+innerHeight+' @'+String(Math.round(devicePixelRatio*100)/100),
    homeState:homeStatus(homeTrace),home:mib(home),end:mib(t.total),delta:mib(t.total-home),peak:mib(t.peak),
    uploads:t.uploads,evicted:t.evicted,regrets:t.regrets,regretMiB:mib(t.regretBytes),idleRegrets:t.idleRegrets,compressed:mib(t.pageBytes),held:mib(t.heldBytes),cache:mib(t.fileBytes-t.heldBytes),
    targets:mib(t.targets),other:mib(t.other),heapHome,heapEnd,openMs,settleMs,cast:play.live.length,
    lost:st.stats.lost||0,faults:st.stats.faults||0,failed:t.failed||0,scriptErrors:errors.length,hidden,vs,cacheMiss};
  if(st.fallen||!st.active||!M._parkView)throw Error('board');
  // The comparison above is frozen. Follow only the previously blank figures, for two more
  // seconds in both arms. A figure that left the board is not a successful recovery.
  const blankBefore=(view?.late?.blank||[]).map(f=>f.uid);
  const since=performance.now();
  await sleep(2000);
  const again=M._parkView?.probe?.(),remaining=new Set((again?.late?.blank||[]).map(f=>f.uid));
  if(result.pictures&&again?.late?.blank){
    const later={ms:Math.round(performance.now()-since),total:remaining.size,still:0,left:0,clear:0};
    for(const id of blankBefore){
      const fig=M._parkView?.figs?.get?.(id);
      if(remaining.has(id))later.still++;
      else if(!fig?.tile||fig.gone||fig.failed)later.left++;
      else later.clear++;
    }
    result.pictures.later=later;
    result.pictures.delivery={...delivery};
    result.hidden=hidden;
  }
  await play.stop();
  
  
  
  M.dispose();
  await sleep(1200);
  done({...result,scriptErrors:errors.length,hidden});
}
function kick(){
  run().catch(e=>done({error:/WebGL|board/.test(String(e))?'WebGL board unavailable. Check graphics and retry.':'Game could not load. Check Wi-Fi and retry.'}));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',kick,{once:true});else kick();
})();
