(() => {
'use strict';
const key='hr.memory.textures.1115';
const id=k=>document.getElementById(k);
const status=s=>id('status').textContent=s;
const set=s=>sessionStorage.setItem(key,JSON.stringify(s));
const read=()=>JSON.parse(sessionStorage.getItem(key)||'null');
const allowed=s=>s&&['AB','ABBA'].includes(s.plan)&&Array.isArray(s.rows)&&s.rows.length<=s.plan.length;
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
    await prepare(arm);
    location.replace(arm.toLowerCase()+'/play.html?board=park&match_renderer=gpu');
  } catch(e) {busy(false); status(e.message||'Check storage permissions, then retry.');}
}
function display(state) {
  id('start').hidden=true;
  id('results').hidden=false;
  const incomplete=state.rows.length!==state.plan.length||state.rows.some(r=>r.error||!r.samples);
  const warnings=[];
  state.rows.forEach((r,i)=>{
    const notes=[];
    if(r.error)notes.push(r.error);
    if(r.missing)notes.push(r.missing+' file request'+(r.missing===1?'':'s')+' failed');
    if(!r.error){
      if(r.pictures===null)notes.push('picture tracking unavailable');
      if(r.pictures?.blank||r.pictures?.failed||r.pictures?.end.failedHeld)notes.push('unresolved pictures');
      if(!r.samples)notes.push('no board draws recorded');
      if(r.hidden)notes.push('tab hidden');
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
  let out=['Hype Rivals · Match memory · buffer 1115 · picture check · seed 1','Game graphics (MiB) and board draws. Total device RAM and display FPS unavailable.'];
  for (let i=0;i<rows.length;i++){
    const r=rows[i];
    out.push(String(i+1)+' '+r.arm+' '+(r.error||[r.build,r.gl,r.format,r.screen].join(' ')));
    for(const issue of r.issues||[])out.push('File request · '+issue);
    if(r.missing>5)out.push('Showing the first 5 of '+r.missing+' failed requests.');
    if(!r.error){
      const x=r.pictures;
      if(x){
        const count=n=>Number.isFinite(n)?n:'unknown';
        out.push('Picture check · '+x.misses+' fallbacks, '+x.failures+' failures, '+x.paired+' failures on the same texture after fallback, '+x.retries+' page retries. Before tracking '+x.beforeMiss+' fallbacks, '+x.beforeFail+' failures.');
        out.push('Of '+x.unique+' affected texture keys · ready at end '+x.end.ready+', released '+x.end.released+', still loading '+x.end.waiting+', failed and held '+x.end.failedHeld+', failed and unheld '+x.end.failedUnheld+'. Ready after last issue '+x.seen+'.');
        out.push('At end · failed sheets '+count(x.failed)+', retrying '+count(x.retrying)+', blank figures '+count(x.blank)+'. Gave up during run '+count(x.gaveUp)+'. Stalls in download '+count(x.downloadStalls)+', decode '+count(x.decodeStalls)+'.');
        if(x.reasons.length)out.push('Reasons · '+x.reasons.join(', ')+'.');
      }
      out.push('Home '+r.home+' → match '+r.end+' ('+(r.delta>=0?'+':'')+r.delta+'), peak '+r.peak+', ASTC '+r.compressed+', held files '+r.held+', targets '+r.targets+', other '+r.other+', cached files '+r.cache+'.');
      out.push(r.fps+' draws/s, min '+r.low+', p95 '+r.p95+' ms, max '+r.max+' ms, >250 ms '+r.pauses+', ≥1 s '+r.long+', '+r.samples+' draws over '+r.seconds+' s.');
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
id('four').onchange=()=>id('go').textContent=id('four').checked?'Start four games · about 4 min':'Start comparison · about 2 min';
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
