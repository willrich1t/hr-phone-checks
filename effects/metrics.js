/* Same reducer in the benchmark, link reader and regression tests. */
'use strict';
const FX = (() => {
  const build = 'AH10.1', version = 1;
  const devices = {redmi:'Redmi Note 11', a50:'Galaxy A50', other:'Other phone'};
  // Six views, staggered so both resolutions and pass orders sample a cooler and a warmer phone.
  const labels = ['Royal Flush', 'Loop Express', 'High Water', 'Double Tap · L', 'Victory Forge', 'Double Tap · R'];
  const order = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5];
  const plan = order.map((id,k) => ({
    id, label:labels[id], scene:id === 5 ? 3 : id, side:id === 3 ? 1 : id === 5 ? 2 : 0,
    scale:1 + (k % 2 ^ Number(k >= 6)), order:k < 6 ? 'ABBA' : 'BAAB'
  }));
  const round2 = n => Math.round(n*100)/100;
  const sorted = a => a.slice().sort((l,r) => l-r);
  const median = values => {
    const a = sorted(values);
    return (a[a.length >> 1]+a[(a.length-1) >> 1])/2;
  };
  const p95 = a => sorted(a)[Math.ceil(a.length*.95)-1];
  // Minimum callback count over every half-open 1000 ms window entirely in the run.
  // The count can fall only just after an event leaves on the left. Include exactly
  // simultaneous arrivals at the right. Time zero is the first submitted frame.
  function slowest(times, end) {
    if (end < 1000) return null;
    let j=0, i=0;
    while (j < times.length && times[j] < 1000) j++;
    let low=j;
    while (i < times.length && times[i]+1000 < end) {
      const t = times[i++];
      while (j < times.length && times[j] <= t+1000) j++;
      low = Math.min(low, j-i);
    }
    return low;
  }
  function playback(ticks, endMs) {
    const gaps = ticks.map((time,i) => (i+1 === ticks.length ? endMs : ticks[i+1])-time);
    if (!gaps.length || gaps.some(g => !Number.isFinite(g)||g<0) || endMs<1000) throw Error('Incomplete frame series');
    return {
      frames:ticks.length, fps:round2(1000*ticks.length/endMs),
      low:slowest(ticks,endMs), p95:round2(p95(gaps)), max:round2(Math.max(...gaps)),
      over35:gaps.filter(t=>t>35).length, over50:gaps.filter(t=>t>50).length,
      over100:gaps.filter(t=>t>100).length
    };
  }
  function summarize(group) {
    const measure = arm => {
      const plays=group.plays.filter(p=>p.arm===arm);
      const samples=group.samples.filter(p=>p.arm===arm).map(p=>p.ms);
      if (plays.length!==2 || samples.length!==28) throw Error('Incomplete comparison');
      const gaps = plays.flatMap(p=>p.ticks.map((t,i)=>(p.ticks[i+1]??p.endMs)-t));
      return {
        fps:round2(1000*plays.reduce((a,p)=>a+p.frames,0)/plays.reduce((a,p)=>a+p.endMs,0)),
        low:Math.min(...plays.map(p=>p.low)),p95:round2(p95(gaps)),longest:round2(Math.max(...gaps)),
        over50:gaps.filter(n=>n>50).length, misses:plays.reduce((a,p)=>a+p.misses,0),
        drawMs:median(samples),draw95:p95(samples), peakMiB:Math.max(...plays.map(p=>p.peakMiB)),
        rates:plays.map(p=>p.fps),lows:plays.map(p=>p.low)
      };
    };
    const base=measure('A'), effect=measure('B');
    return {base,effect,rateDropPct:round2(100*(1-effect.fps/base.fps)),
      drawChangePct:base.drawMs>0 ? round2(100*(effect.drawMs/base.drawMs-1)) : null};
  }
  // Concise result links use the phone-check site's deflate-raw + base64url format.
  // The full JSON retains all frame timestamps and all isolated draw timings.
  function compact(report) {
    const d=report.device;
    const arm = a => [a.fps,a.low,a.p95,a.longest,a.over50,round2(a.drawMs),round2(a.draw95),
      ...a.rates,...a.lows];
    return {v:version,x:build,ph:report.phone,at:report.startedAt,
      d:[d.gpu,d.browser,d.page,d.dpr,d.hz,d.cores,d.memory,d.model],
      w:report.lockHeld, i:report.interruptions.length, e:report.error||'',
      R:report.groups.map(g=>{
        const {base,effect,drawChangePct}=g.summary;
        return [g.id,g.scale,arm(base),arm(effect),effect.misses,effect.peakMiB,drawChangePct];
      })};
  }
  function validate(o) {
    const fail=()=>{throw Error('This results link is incomplete or has a different format.')};
    if (!o || o.v!==version || o.x!==build || !Object.prototype.hasOwnProperty.call(devices,o.ph) ||
        !Array.isArray(o.d) || o.d.length!==8 || !Array.isArray(o.R) || o.R.length>plan.length ||
        typeof o.e!=='string' || typeof o.at!=='string' || !Number.isInteger(o.i)) fail();
    for(const n of [0,1,7]) if(typeof o.d[n]!=='string') fail();
    const valid = n=>Number.isFinite(n) && n>=0;
    if (!Array.isArray(o.d[2]) || o.d[2].length!==2 || !o.d[2].every(valid) ||
      !(o.d[4]==null || valid(o.d[4]))) fail();
    o.R.forEach((row,k)=>{
      if(!Array.isArray(row)||row.length!==7||row[0]!==plan[k].id||row[1]!==plan[k].scale||
        ![row[2],row[3]].every(a=>Array.isArray(a)&&a.length===11&&a.every(valid))||
        !valid(row[4])||!valid(row[5])||!(row[6]===null||Number.isFinite(row[6])))fail();
    });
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
  return {build,version,plan,labels,devices,round2,median,slowest,playback,summarize,compact,pack,unpack};
})();
if(typeof module!=='undefined')module.exports=FX;
