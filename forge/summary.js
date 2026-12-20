'use strict';
const VF=(()=>{
  const build='VF2.1', devices={a50:'Galaxy A50'};
  const plan=['base','stream','full','packed','packed','full','stream','base','verify'];
  const names={base:'Screen alone',stream:'Original',full:'Full preload',packed:'Packed tiles',verify:'Pixel comparison'};
  const modes=['base','stream','full','packed'];
  const fields=['frames','endMs','fps','low','p95','max','over50','misses','uploads','peakMiB','requestedAngles','restores','cacheHits'];
  function compact(job){
    const d=job.device;
    const result={x:build,d:[d.gpu,d.browser,d.model,d.systemVersion||'',d.page,d.dpr,d.hz,d.memory,d.cores],
      t:job.startedAt,w:job.lockHeld,i:job.interruptions.length,e:job.error||'',r:[],quality:null,draw:[]};
    for(const g of job.groups){
      if(g.kind==='verify'){
        result.quality=[g.checked,g.pixels,g.different,g.durationMs];
      }else{
        result.r.push([...fields.map(k=>g.play[k]),g.loadMs,g.readyMs,g.prepared]);
      }
    }
    for(const mode of modes.slice(1)){
      const samples=job.groups.filter(g=>g.kind===mode).flatMap(g=>g.samples);
      if(!samples.length){result.draw.push(null);continue}
      const time=arm=>FX.median(samples.filter(p=>p.arm===arm).map(p=>p.ms));
      const a=time('A'),b=time('B');
      result.draw.push([FX.round2(a),FX.round2(b),a>0?FX.round2(100*(b/a-1)):null]);
    }
    return result;
  }
  function summarize(o){
    const trials=o.r.map((a,j)=>{
      const s={mode:plan[j]};
      fields.forEach((f,k)=>s[f]=a[k]);
      [s.loadMs,s.readyMs,s.prepared]=a.slice(fields.length);
      return s;
    });
    const byMode={};
    for(const name of modes){
      const runs=trials.filter(p=>p.mode===name);
      if(!runs.length)continue;
      const sum=key=>runs.reduce((acc,p)=>acc+p[key],0);
      const high=key=>Math.max(...runs.map(r=>r[key]));
      byMode[name]={name,runs,rate:FX.round2(sum('frames')*1000/sum('endMs')),
        low:Math.min(...runs.map(p=>p.low)),misses:sum('misses'),over50:sum('over50'),
        max:high('max'),peakMiB:high('peakMiB'),uploads:sum('uploads'),load:high('loadMs')};
    }
    return {byMode,trials};
  }
  function validate(o){
    const valid=n=>Number.isFinite(n)&&n>=0;
    const tuple=(x,n)=>Array.isArray(x)&&x.length===n;
    if(!o||o.x!==build||!tuple(o.d,9)||!o.d.slice(0,4).every(s=>typeof s==='string')||
        !tuple(o.d[4],2)||!o.d[4].every(valid)||!(o.d[6]==null||valid(o.d[6]))||
        !valid(o.i)||typeof o.e!=='string'||!Array.isArray(o.r)||o.r.length>8||
        !o.r.every(a=>tuple(a,fields.length+3)&&a.every(valid)&&a[0]>0&&a[1]>=5200)||
        !tuple(o.draw,3)||!o.draw.every(d=>d===null||(tuple(d,3)&&valid(d[0])&&valid(d[1])&&(d[2]===null||Number.isFinite(d[2]))))||
        !(o.quality===null||(o.r.length===8&&tuple(o.quality,4)&&o.quality.every(valid)&&o.quality[0]===49&&o.quality[1]===49*672*672)))
      throw Error('Incomplete Victory Forge results.');
    return o;
  }
  const b64 = bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  async function pack(data) {
    const plain=new TextEncoder().encode(JSON.stringify(validate(data)));
    if (typeof CompressionStream==='function') {
      try {
        const zipped=new Blob([plain]).stream().pipeThrough(new CompressionStream('deflate-raw'));
        return '1'+b64(new Uint8Array(await new Response(zipped).arrayBuffer()));
      } catch {}
    }
    return '0'+b64(plain);
  }
  async function unpack(input) {
    const code=input.trim().split('#').pop().replace(/^HRFX-/, '');
    if(!/^[01][A-Za-z0-9_-]{8,12000}$/.test(code)) throw Error('Paste the entire results link or code.');
    let data=Uint8Array.from(atob(code.slice(1).replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));
    if(code[0]==='1'){
      if(typeof DecompressionStream!=='function')throw Error('Open this results link in an up-to-date version of Chrome.');
      const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
      const parts=[];let length=0;
      while(true){
        const {done,value}=await reader.read();
        if(done)break;
        if((length+=value.length)>24000){await reader.cancel();throw Error('Result too large')}
        parts.push(value);
      }
      data=await new Blob(parts).arrayBuffer();
    }
    return validate(JSON.parse(new TextDecoder().decode(data)));
  }
  return {build,devices,plan,modes,names,compact,summarize,validate,pack,unpack};
})();
if(typeof module!=='undefined')module.exports=VF;
