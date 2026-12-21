(() => {
'use strict';
const key='hr.memory.adaptive.1116';
const id=k=>document.getElementById(k);
const status=s=>id('status').textContent=s;
const set=s=>sessionStorage.setItem(key,JSON.stringify(s));
const read=()=>JSON.parse(sessionStorage.getItem(key)||'null');
const allowed=s=>s&&['AB','ABBA'].includes(s.plan)&&Array.isArray(s.rows)&&s.rows.length<=s.plan.length;
function compactKtx(source,plan){
 const [before,width,height,runs]=plan;
 const view=new DataView(source.buffer,source.byteOffset,source.byteLength);
 if(source.length!==before||view.getUint32(64,true)!==before-68)throw Error('bad fixture page');
 const next=new Uint8Array(68+width*height/25*16),head=new DataView(next.buffer);
 next.set(source.subarray(0,84));head.setUint32(36,width,true);head.setUint32(40,height,true);head.setUint32(64,next.length-68,true);
 const body=next.subarray(68);
 for(let n=16;n<body.length;n*=2)body.copyWithin(n,0,n);
 const stride=view.getUint32(36,true)/5;
 for(const [start,end,w,h] of runs)for(let r=0;r<h;r++){
  const from=68+(start+r*stride)*16;
  body.set(source.subarray(from,from+w*16),(end+r*width/5)*16);
 }
 return next;
}

const CACHE='hr.memory.adaptive.1116.art';
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const sum=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('');
async function warmArt(){
  if(!window.caches||!window.crypto?.subtle||!navigator.serviceWorker)throw Error('Use Chrome or Safari with site storage enabled.');
  const start=Date.now(),cache=await caches.open(CACHE),jobs=new Map();
  const prefix=new URL('./art/',location.href);
  let retries=0,done=0,downloads=0,prepared=0,closed=false,elapsed=0;
  function progress(){
    const label='Preparing pictures · '+Math.round(done/jobs.size*100)+'%';
    id('go').textContent=label;
    status('Keep this tab open. '+done+' of '+jobs.size+' files checked.'+(retries?' Retries '+retries+'.':''));
  }
  for(const arm of ['a','b']){
    const scope=new URL(arm+'/',location.href);
    const m=await fetch(new URL('site-manifest.json?hradaptive1116',scope),{credentials:'same-origin',mode:'same-origin',cache:'force-cache'}).then(r=>r.json());
    if(m.id!=='adaptive1116'+arm||!m.local)throw Error('Picture list unavailable. Reload and try again.');
    for(const [key,[id,digest]] of Object.entries(m.local)){
      const e=m.p[key],src=new URL(e.f,scope);
      if(src.origin!==location.origin||!src.pathname.startsWith(new URL('../',location.href).pathname)||!/^\w+$/.test(id))throw Error('Unexpected picture list.');
      let item=jobs.get(src.href);
      if(!item)jobs.set(src.href,item={url:src.href,digest,out:new Map()});
      if(digest!==item.digest)throw Error('Picture list mismatch.');
      item.out.set(id,{url:new URL(id,prefix),e});
    }
  }
  const remaining=Array.from(jobs.values());
  if(!remaining.length||remaining.length>550)throw Error('Check the picture list and try again.');
  const stop=()=>closed||Date.now()-start>180000;
  async function prepareOne(item){
    const out=[];
    for(const row of item.out.values()){
      if(await cache.match(row.url))continue;
      out.push(row);
    }
    if(!out.length)return;
    let data;
    for(let n=0;n<3&&!stop();n++){
      const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),15000);
      try{
        const r=await fetch(item.url,{credentials:'same-origin',mode:'same-origin',signal:ac.signal,cache:n?'reload':'force-cache'});
        if(!r.ok)throw Error('host');
        const bytes=await r.arrayBuffer();
        if((await sum(bytes))!==item.digest)throw Error('file');
        data=bytes;break;
      }catch(e){
        if(n===2||stop())break;
        retries++;await wait(n?2000:600);
      }finally{clearTimeout(timer);}
    }
    if(!data||stop())throw Error('Wi-Fi or host interrupted picture setup. Tap Start comparison again to resume.');
    downloads+=data.byteLength;
    for(const {url,e} of out){
      const bytes=e.c?compactKtx(new Uint8Array(data),e.c):data;
      if(e.length&&bytes.byteLength!==(e.c?68+e.c[1]*e.c[2]*16/25:e.length))throw Error('Unexpected picture size.');
      await cache.put(url,new Response(bytes,{headers:{'Content-Type':e.t||'application/octet-stream','Content-Length':String(bytes.byteLength)}}));
      prepared+=bytes.byteLength;
    }
  }
  async function lane(){
    while(remaining.length&&!closed){
      if(stop())throw Error('Picture setup took too long. Tap Start comparison to resume.');
      await prepareOne(remaining.pop());
      done++;
      if(!(done%5)||done===jobs.size)progress();
    }
  }
  let error;
  progress();
  await Promise.all(Array.from({length:5},()=>lane().catch(e=>{if(!error)error=e;closed=true;})));
  if(error)throw error;
  elapsed=Math.round((Date.now()-start)/1000);
  return {files:done,seconds:elapsed,retries,mb:Math.round(downloads/100000)/10,written:Math.round(prepared/100000)/10};
}

async function prepare(arm) {
  if(!navigator.serviceWorker) throw new Error('Open this link directly in Chrome or Safari. Allow site storage for this tab.');
  const path=arm==='A'?'a/':'b/';
  const reg=await navigator.serviceWorker.register(path+'sw.js',{scope:path});
  const worker=reg.installing||reg.waiting||reg.active;
  const deadline=Date.now()+30000;
  while(!worker||worker.state!=='activated'){
    if(!worker||worker.state==='redundant'||Date.now()>=deadline)throw new Error('Game files could not load. Check Wi-Fi and retry.');
    await new Promise(resolve=>setTimeout(resolve,100));
  }
}
const busy=flag=>{id('go').disabled=id('four').disabled=flag;};
async function run(state) {
  busy(true);
  try {
    const n=state.rows.length;
    status('Preparing game '+(n+1)+' of '+state.plan.length+'…');
    const arm=state.plan[n];
    delete state.started;
    set(state);
    if(n===0){
      try{state.warm=await warmArt();}
      catch(e){
        id('go').textContent='Start comparison · retry setup';
        status(/Wi-Fi|list|size|resume|Chrome/.test(e.message)?e.message:'Check Wi-Fi, available storage and browser permissions, then retry.');
        busy(false);return;
      }
      set(state);
      id('go').textContent='Pictures ready';
      status('Preparing game 1 of '+state.plan.length+'…');
    }
    await prepare(arm);
    location.replace(arm.toLowerCase()+'/play.html?board=park&match_renderer=gpu');
  } catch(e) {busy(false); status(e.message||'Check storage permissions, then retry.');}
}
function display(state) {
  id('start').hidden=true;
  if(window.caches)caches.delete(CACHE).catch(()=>{});
  id('results').hidden=false;
  const incomplete=state.rows.length!==state.plan.length||state.rows.some(r=>r.error||!r.samples);
  const warnings=[];
  state.rows.forEach((r,i)=>{
    const notes=[];
    if(r.error)notes.push(r.error);
    if(r.missing)notes.push(r.missing+' file request'+(r.missing===1?'':'s')+' failed');
    if(!r.error){
      const d=r.pictures?.delivery||{};
      if(Object.keys(d).some(k=>k.includes('cache missing')))notes.push('a prepared file was missing');
      if(Object.keys(d).some(k=>k.includes('unprepared')&&!k.endsWith('HEAD')))notes.push('extra picture files requested');
      if(r.pictures?.downloadStalls)notes.push('picture downloads stalled');
      if(r.pictures===null)notes.push('picture tracking unavailable');
      if(r.pictures?.later?.total||r.pictures?.blank||r.pictures?.failed||r.pictures?.end.failedHeld)notes.push('unresolved pictures');
      if(!r.samples)notes.push('no board draws recorded');
      if(r.long)notes.push('a draw gap of at least one second');
      if(r.hidden)notes.push('tab hidden');
      if(!r.adaptive?.enabled)notes.push('adaptation unavailable');
      if(r.shove?.windows?.length!==4||r.shove.windows.some(t=>!t.valid))notes.push('incomplete Shove trials');
      if(!r.vs)notes.push('VS screen missed');
      if(!r.painted||r.deckLost)notes.push('graphics missing');
      if(r.pages)notes.push('ASTC fallback recorded');
      if(r.failed)notes.push('texture load failed');
      if(r.faults||r.lost||r.scriptErrors)notes.push('graphics or game error');
    }
    if(notes.length)warnings.push('Game '+(i+1)+' ('+r.arm+') · '+notes.join(', '));
  });
  if(incomplete||warnings.length){
    id('heading').textContent=incomplete?'Check interrupted':'Finished with warnings';
    id('explanation').textContent=warnings.join(' · ')||'Some games did not finish. Copy the results to share what happened.';
  }
  const table=document.createElement('table'), rows=state.rows;
  function line(name,items,tag='td') {
    const tr=document.createElement('tr');
    for(const x of [name,...items]) { const cell=document.createElement(tag);cell.textContent=x??'—';tr.append(cell);}
    table.append(tr);
  }
  line('Build',rows.map(r=>r.arm),'th');
  for(const [label,k] of [['Home MiB','home'],['Playing MiB','end'],['Added MiB','delta'],['Peak MiB','peak'],['Draws/sec','fps'],['Lowest sec','low'],['p95 ms','p95'],['Gaps >250 ms','pauses'],['Quick reloads','regrets'],['Failed requests','missing']])line(label,rows.map(r=>r[k]));
  id('data').replaceChildren(table);
  let out=['Hype Rivals · Adaptive 1116 · both low memory · 11 performers','Game graphics (MiB) and board draws. Total device RAM and display FPS unavailable.'];
  const w=state.warm;
  if(w)out.push('Setup · '+w.files+' files checked, '+w.mb+' MB read, '+w.written+' MB prepared, '+w.retries+' retries, '+w.seconds+' s.');
  for (let i=0;i<rows.length;i++){
    const r=rows[i];
    out.push(String(i+1)+' '+r.arm+' '+(r.error||[r.build,r.gl,r.format,r.screen].join(' ')));
    for(const issue of r.issues||[])out.push('File request · '+issue);
    if(r.missing>5)out.push('Showing the first 5 of '+r.missing+' failed requests.');
    if(!r.error){
      const timing=t=>t.renders+' render calls, '+t.transfers+' transfers. Mean ms per call '+t.total+', lower transfer '+t.low+', upper '+t.high+', rest '+t.rest+', max render '+t.maxCall+', draw calls '+t.calls+', cover '+t.cover+'.';
      if(r.shove){
        const a=r.adaptive;
        out.push('Adaptive '+(a?.enabled?'on':'unavailable')+' · '+(a?.initial?.join('+')||'full')+' → '+(a?.final?.join('+')||'full')+' · changes '+a?.initialCount+' → '+a?.count+'. First 10 s '+r.shove.first+' draws/s, final 10 s '+r.shove.last+'.');
        out.push('Board size and Trick tier · '+r.shove.steps.map(k=>k.time+'s '+k.size+' t'+(k.tier??'?')).join(', ')+'.');
        out.push('Board · '+timing(r.shove.all));
        for(const t of r.shove.windows){
          out.push((t.shove?'Shove':'Quiet')+' at '+t.at+' s · '+(t.valid?'':'incomplete · ')+t.first+' draws first second, '+t.fps+'/s over 2 s, max crossing gap '+t.max+' ms, '+t.uploads+' uploads, '+t.bursts+' bursts, delay '+t.delay+' ms, '+t.tier+' → '+t.after+', aim '+t.aimDraws+' draws (max render '+t.aimMax+' ms)'+'. '+timing(t));
        }
      }
      const x=r.pictures;
      if(x){
        const count=n=>Number.isFinite(n)?n:'unknown';
        out.push('Picture check · '+x.misses+' fallbacks, '+x.failures+' failures, '+x.paired+' failures on the same texture after fallback, '+x.retries+' page retries. Before tracking '+x.beforeMiss+' fallbacks, '+x.beforeFail+' failures.');
        out.push('Of '+x.unique+' affected texture keys · ready at end '+x.end.ready+', released '+x.end.released+', still loading '+x.end.waiting+', failed and held '+x.end.failedHeld+', failed and unheld '+x.end.failedUnheld+'. Ready after last issue '+x.seen+'.');
        out.push('At end · failed sheets '+count(x.failed)+', retrying '+count(x.retrying)+', blank figures '+count(x.blank)+'. Gave up during run '+count(x.gaveUp)+'. Stalls in download '+count(x.downloadStalls)+', decode '+count(x.decodeStalls)+'.');
        if(x.delivery){
          const detail=Object.entries(x.delivery).map(([name,n])=>name+' ×'+n);
          out.push('Art responses excluding cache probes · '+(detail.join(', ')||'none')+'.');
          out.push('Late checks '+count(x.lateCount)+'. Final blank time in ms · '+(x.duration.map(d=>count(d.seen)+(d.steps.length?' ('+d.steps.join(', ')+')':'')).join(' / ')||'none')+'.');
        }
        if(x.later){
          const l=x.later;
          out.push('Follow-up after '+l.ms+' ms · '+l.total+' blank then. Of the previous blanks, '+l.still+' still blank, '+l.clear+' no longer flagged, '+l.left+' left or unavailable.');
        }
        if(x.reasons.length)out.push('Reasons · '+x.reasons.join(', ')+'.');
      }
      out.push('Home '+r.home+' → match '+r.end+' ('+(r.delta>=0?'+':'')+r.delta+'), peak '+r.peak+', ASTC '+r.compressed+', held files '+r.held+', targets '+r.targets+', other '+r.other+', cached files '+r.cache+'.');
      out.push(r.fps+' draws/s, min '+r.low+', p95 '+r.p95+' ms, max '+r.max+' ms, >250 ms '+r.pauses+', ≥1 s '+r.long+', '+r.samples+' draws over '+r.seconds+' s.');
      for(const w of r.pausesDetail||[]){
        const ms=n=>n==null?'unavailable':n+' ms';
        out.push('Draw gap at '+w.at+' ms · '+w.gap+' ms. Browser callbacks '+w.n+', longest silence inside gap '+w.quiet+' ms. Largest overlap with a long task '+ms(w.task)+', long animation frame '+ms(w.frame)+'. Uploads between readings '+w.uploads+'.');
      }
      out.push('Home screen '+r.homeState+'. Cache-only misses '+r.cacheMiss+'.');
      out.push('Effects layer '+r.deck+', background '+r.arena+(r.painted?' drawn':' missing')+', zones '+r.zones+', stand-ins '+r.standIns+', fallback motions '+r.cues+', ASTC fallbacks '+r.pages+'.');
      out.push('Opening '+r.openMs+' ms, final wait '+r.settleMs+' ms, VS '+(r.vs?'seen':'missed')+', live acts '+r.cast+', failed requests '+r.missing+', failed textures '+r.failed+', losses '+r.lost+', lost effects layer '+(r.deckLost?1:0)+', faults '+r.faults+', errors '+r.scriptErrors+', hidden '+r.hidden+'.');
      if(r.measured&&r.worst){
        out.push('Whole run: '+r.uploads+' uploads, '+r.evicted+' early releases, '+r.regrets+' quick reloads ('+r.regretMiB+' MiB), '+r.idleRegrets+' after idle.');
        out.push('Sample: '+r.measured.uploads+' uploads, '+r.measured.evicted+' early releases, '+r.measured.reused+' quick reloads. Lowest second ending at '+r.worst.end+' s: '+r.worst.uploads+' uploads, '+r.worst.evicted+' early releases, '+r.worst.reused+' quick reloads observed.');
      }
      if(r.heapHome!=null&&r.heapEnd!=null)out.push('Approximate JS heap '+r.heapHome+' → '+r.heapEnd+' MiB, separate from graphics.');
    }
  }
  id('summary').value=out.join('\n');
}
id('four').onchange=()=>id('go').textContent=id('four').checked?'Start four games · about 4 min':'Start comparison · 2 min after setup';
id('go').onclick=()=>run({plan:id('four').checked?'ABBA':'AB',rows:[]});
id('copy').onclick=async()=>{
  const t=id('summary');
  try{await navigator.clipboard.writeText(t.value);id('copy').textContent='Copied · paste in chat';}
  catch(_){t.focus();t.select();t.setSelectionRange(0,t.value.length);status('Use Copy on the selected results.');}
};
id('again').onclick=()=>{sessionStorage.removeItem(key);location.replace('./');};
try{
  const state=read();
  if(allowed(state)&&state.started===state.rows.length){
    state.rows.push({arm:state.plan[state.started],error:'The previous game closed before it could report.'});
    delete state.started;set(state);display(state);
  } else if(allowed(state)&&state.rows.length){
    if(!state.rows.some(r=>r.error)&&state.rows.length<state.plan.length&&location.search==='?next')run(state);
    else display(state);
  }
}catch(_){status('Allow site storage in this tab, then retry.');}
})();
