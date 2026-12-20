'use strict';
(() => {
  const $=id=>document.getElementById(id);

  const selected=()=>'a50';
  const fileMode=!/^https?:$/.test(location.protocol);
  const key=p=>'hr-forge-'+VF.build+'-'+p;
  const cache=new Map();
  const browserName='Victory Forge 2× check';
  const count=VF.plan.length;
  let job=null,running=false,stopReason='',lock=null,boot,ready=false,broken=false,failedSave=false;
  function save(){
    cache.set(job.phone,job);
    try {localStorage.setItem(key(job.phone),JSON.stringify(job));failedSave=false}
    catch {failedSave=true}
  }
  function restore(phone){
    if(cache.has(phone))return cache.get(phone);
    try {
      const j=JSON.parse(localStorage.getItem(key(phone)));
      if(j?.build===VF.build && j.phone===phone && j.groups.length<=count && Array.isArray(j.interruptions)){
        const here=Bench.environment();
        if (j.groups.length<count && (j.device.dpr!==here.dpr||j.device.browser!==here.browser))return null;
        return j;
      }
    }catch {}
    return null;
  }
  function screen(id){
    for(const el of document.querySelectorAll('main'))el.hidden=el.id!==id;
    document.body.classList.toggle('running',id==='live');
    window.scrollTo(0,0);
  }
  function intro(){
    screen('intro');
    const old=restore(selected()),resume=old&&old.groups.length<count;
    $('saved').hidden=!old;
    $('fresh').hidden=!resume;
    $('notice').hidden=true;
    $('go').textContent=resume?'Continue from check '+(old.groups.length+1):'Start the check';
    $('saved').textContent=resume?'Show results so far':'Show last results';
  }
  function interrupt(message){
    if(!running||stopReason)return;
    stopReason=message;
    $('pause').disabled=true;
    $('pause').textContent='Pausing';
  }
  function guard(){
    if(document.hidden)interrupt('The page was hidden.');
    if(stopReason)throw Error(stopReason);
  }
  async function awake(){
    try{
      lock=await navigator.wakeLock?.request('screen');
      if(lock)lock.addEventListener('release',()=>{
        if(running)job.wakeReleases.push(Date.now());
      });
    }catch{}
    job.lockHeld=!!lock && !lock.released;
  }
  function updateProgress(sub){
    $('progress').style.width=100*((job.groups.length+sub)/count)+'%';
  }
  function banner(title,desc,pic=4){
    $('loading').textContent=title;
    $('loadDetail').textContent=desc;
    $('cover').querySelector('img').src=PICTURES[pic];
    $('cover').hidden=false;
  }
  function elapsed(t0){return Math.round(performance.now()-t0)}
  async function run(saved){
    if(running)return;
    if(broken){location.reload();return}
    if(innerWidth>innerHeight && innerHeight<600){
      if(!$('intro').hidden){$('notice').textContent='Turn the phone upright to begin.';$('notice').hidden=false}
      else $('reason').textContent='Turn the phone upright to continue.';
      return;
    }
    running=true;stopReason='';
    $('pause').disabled=false;$('pause').textContent='Pause';
    const phone=selected();
    job=saved || {build:VF.build,screenRevision:'34fc0b3d14dff6592db7f3dc97ade63153303e97',
      startedAt:new Date().toISOString(),phone,device:Bench.environment(),lockHeld:false,
      wakeReleases:[],interruptions:[],sessions:[],groups:[],
      method:'2x, 780x1688. Captured screen / streaming / full preload / packed tiles, played in both orders. Animation callbacks and separate forced draw readbacks. Final RGBA comparison.'};
    const session={start:new Date().toISOString(),from:job.groups.length};
    const begin=performance.now();
    if(saved && job.sessions.length && !job.sessions[job.sessions.length-1].end){
      job.interruptions.push({at:session.start,case:session.from+1,reason:'Page reloaded before completion'});
    }
    job.sessions.push(session);
    job.error='';
    screen('live');updateProgress(0);
    $('title').textContent='Getting ready';
    $('position').textContent=VF.devices[phone];
    $('phase').textContent='Setup';
    $('help').textContent='Keep this page open';
    banner('Loading artwork','Preparing the check…');
    save();
    try{
      await awake();guard();
      session.lock=job.lockHeld;
      if(!job.lockHeld)$('help').textContent='Keep the screen awake';
      if(!ready){
        const canvas=$('stage');
        try{
          boot ??= initStage(canvas,2);
          await boot;
          ready=true;
        }catch(e){broken=true;throw e}
      }
      await Bench.identify(job.device);guard();
      const total=Object.keys(FILES).length;
      session.assets=await Bench.fetchPack(n=>$('loadDetail').textContent=n+' of '+total+' pictures',guard);
      guard();
      banner('Checking refresh rate','Keep the phone still');
      job.device.hz=session.hz=await Bench.calibration(guard);
      session.prepMs=elapsed(begin);
      for(let k=job.groups.length;k<count;k++){
        const kind=VF.plan[k],verify=kind==='verify';
        const label=VF.names[kind];
        $('position').textContent='Check '+(k+1)+' / '+count+'   ·   2×';
        $('title').textContent=label;
        $('phase').textContent=verify?'Image check':'Warm-up';
        banner(label,verify?'Checking all 49 views':'Preparing the scene');
        let group;
        if(verify){
          group=await ForgeRun.proof(guard,(msg,n)=>{
            $('loading').textContent=msg;
            $('loadDetail').textContent=n+' / 49 views';
            updateProgress((msg.startsWith('Loading')?0:.5)+n/98);
          });
        }else{
          group=await ForgeRun.prepare(kind,guard,n=>{
            $('loadDetail').textContent=n+' / 49 views';
            updateProgress(.16*n/49);
          });
          group.lockHeld=!!lock&&!lock.released;
          group.session=job.sessions.length-1;
          group.viewport=[innerWidth,innerHeight];
          $('phase').textContent=kind==='base'?'Screen alone':'Playing at 2×';
          $('cover').hidden=true;
          updateProgress(.18);
          await ForgeRun.timed(group,guard);
          updateProgress(.8);
          if(kind!=='base'){
            $('phase').textContent='Draw timing';
            banner('Measuring draw time','28 samples  ·  2×');
            await ForgeRun.probe(group,k>=4,guard);
          }
        }
        guard();
        CupCache.release();
        job.groups.push(group);
        updateProgress(0);
        save();
      }
      job.endedAt=new Date().toISOString();
    } catch(e){
      const message=String(stopReason||e.message||'Interrupted').slice(0,175);
      job.error=message;
      job.interruptions.push({at:new Date().toISOString(),case:job.groups.length+1,reason:message});
      if(message.match(/WebGL|context lost/i))broken=true;
    } finally{
      if(ready && !gl.isContextLost()) CupCache.release();
      session.end=new Date().toISOString();
      session.elapsedMs=elapsed(begin);
      session.completed=job.groups.length-session.from;
      running=false;
      if(lock){lock.release().catch(()=>{});lock=null}
      save();
    }
    if(job.error){
      screen('rest');
      $('restHeading').textContent=stopReason&&!broken?'Paused':'Check stopped';
      $('reason').textContent=job.error;
      $('where').textContent=job.groups.length+' of '+count+' comparisons complete. '+(failedSave?'Keep this tab open.':'Progress saved on this phone.')+' The unfinished step will restart.';
      $('resume').textContent=broken?'Reload page':'Continue the check';
    } else await show(job);
  }
  function file(report){
    const when=report.startedAt.slice(0,19).replace(/[:T]/g,'-');
    return new File([JSON.stringify(report)],'hr-forge-'+report.phone+'-'+when+'.json',{type:'application/json'});
  }
  function download(report){
    const f=file(report),url=URL.createObjectURL(f);
    const a=document.createElement('a');
    a.href=url;a.download=f.name;
    document.body.appendChild(a);
    a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  async function share(report){
    try{
      const files=[file(report)];
      if(navigator.canShare?.({files})){
        await navigator.share({title:browserName,files});return;
      }
    }catch(err){if(err.name==='AbortError')return}
    download(report);
  }
  async function show(report){
    screen('results');
    $('copy').disabled=true;
    $('code').value='';
    $('copied').textContent='';
    $('save').onclick=()=>download(report);
    $('share').onclick=()=>share(report);
    $('copy').textContent=fileMode?'Copy results code':'Copy the results link';
    $('instruction').textContent=fileMode?'Paste the code back into the chat, or send the JSON file.':'Copy the link and paste it back into the chat. Save JSON for detailed timings.';
    try{
      const short=VF.compact(report);
      Results.render(short);
      const code=await VF.pack(short);
      const link=(fileMode?'HRFX-':new URL('r.html',location.href).href+'#')+code;
      $('code').value=link;
      $('copy').disabled=false;
      $('copy').onclick=async()=>{
        let ok=false;
        try{await navigator.clipboard.writeText(link);ok=true}catch{}
        if(!ok)try{$('code').focus();$('code').select();$('code').setSelectionRange(0,link.length);ok=document.execCommand('copy')}catch{}
        $('copied').textContent=ok?'Copied. Paste it into the chat.':'Press and hold the text, choose Select all, then Copy.';
      };
      window.__round={done:report.groups.length===count,short,link,code};
    }catch{
      $('resultTitle').textContent='Results ready';
      $('instruction').textContent='Use Save JSON to send the full file.';
    }
  }
  $('stage').addEventListener('webglcontextlost',e=>{e.preventDefault();broken=true;interrupt('Graphics context lost. Reload and continue the check.')});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt('The page was hidden. The interrupted comparison was discarded.')});
  window.addEventListener('pagehide',()=>interrupt('The page was closed.'));
  window.addEventListener('orientationchange',()=>interrupt('The phone rotated. Return to portrait and continue.'));
  $('pause').onclick=()=>interrupt('You paused the check.');
  $('resume').onclick=()=>run(job);
  $('partial').onclick=()=>show(job);
  $('reset').onclick=$('again').onclick=intro;
  $('saved').onclick=()=>show(restore(selected()));
  $('setup').onsubmit=e=>{
    e.preventDefault();
    const old=restore(selected());
    run(old?.groups.length<count?old:null);
  };
  $('fresh').onclick=()=>run(null);
  if(fileMode)$('privacy').textContent='Runs offline. Results stay here until you share the code or file.';
  intro();
})();
