/* Shared by the runner, offline reports and regression checks. */
'use strict';
const FX=(()=>{
 const build='AH11.1',version=2;
 const devices={a50:'Galaxy A50',redmi:'Redmi Note 11',other:'Other phone'};
 const labels=['Little Orbit','Glassbreaker','Needle Drop','Paper Flight','Home Crowd','Skywriter'];
 // Each arm plays once hands-off and once with deterministic input.
 const plan=labels.map((label,id)=>{
  const first=['ABC','BCA','CAB','ACB','BAC','CBA'][id];
  return {id,scene:id,label,scale:2,order:first+first.split('').reverse().join('')};
 });
 const round2=x=>Math.round(x*100)/100;
 const sorted=a=>a.slice().sort((a,b)=>a-b);
 function median(a){
  const s=sorted(a);
  return (s[s.length>>1]+s[(s.length-1)>>1])/2;
 }
 const p95=a=>sorted(a)[Math.ceil(a.length*.95)-1];
 // Count actual submissions in every full half-open one-second window.
 // A minimum can occur at zero or just after a tick leaves the window.
 function slowest(times,end){
  if(end<1000)return null;
  let i=0,j=0;
  while(j<times.length&&times[j]<1000)j++;
  let low=j;
  while(i<times.length&&times[i]+1000<end){
   const limit=times[i++]+1000;
   while(j<times.length&&times[j]<=limit)j++;
   low=Math.min(low,j-i);
  }
  return low;
 }
 function playback(ticks,endMs){
  if(!ticks.length||ticks[0]!==0||!(endMs>=1000)||!Number.isFinite(endMs))throw Error('Incomplete frame series');
  const gaps=ticks.map((v,j)=>(ticks[j+1]??endMs)-v);
  if(gaps.some(v=>v<=0||!Number.isFinite(v)))throw Error('Invalid frame interval');
  const frames=ticks.length;
  const low=slowest(ticks,endMs);
  return {frames,low,fps:round2(1000*frames/endMs),p95:round2(p95(gaps)),
   longest:round2(Math.max(...gaps)),over25:gaps.filter(v=>v>25).length,
   over50:gaps.filter(v=>v>50).length,meets60:1000*frames>=60*endMs&&low>=60};
 }
 function summarize(group){
  if(group.plays.map(p=>p.arm).join('')!==group.order)throw Error('Unexpected playback order');
  const arm=name=>{
   const runs=group.plays.filter(p=>p.arm===name);
   const draws=group.samples.filter(p=>p.arm===name).map(p=>p.ms);
   if(runs.length!==2||draws.length!==24||!draws.every(n=>Number.isFinite(n)&&n>=0))throw Error('Incomplete comparison');
   const sums=runs.map(p=>playback(p.ticks,p.endMs));
   const gaps=runs.flatMap(p=>p.ticks.map((t,i)=>(p.ticks[i+1]??p.endMs)-t));
   return {fps:round2(1000*gaps.length/runs.reduce((a,b)=>a+b.endMs,0)),low:Math.min(...sums.map(p=>p.low)),
    p95:round2(p95(gaps)),longest:round2(Math.max(...gaps)),over25:gaps.filter(v=>v>25).length,
    over50:gaps.filter(v=>v>50).length,rate:sums.map(p=>p.fps),lows:sums.map(p=>p.low),
    drawMs:median(draws),draw95:p95(draws),submit95:p95(runs.flatMap(p=>p.submit)),
    meets60:sums.every(p=>p.meets60),textureMiB:Math.max(...runs.map(p=>p.peakMiB))};
  };
  const base=arm('A'),old=arm('B'),fast=arm('C');
  const change=(x,y)=>y>0?round2(100*(x/y-1)):null;
  return {base,old,fast,versusOriginal:change(fast.drawMs,old.drawMs),versusBase:change(fast.drawMs,base.drawMs)};
 }
 function compact(report){
  const d=report.device;
  const arm=v=>[v.fps,v.low,v.p95,v.longest,v.over25,v.over50,round2(v.drawMs),round2(v.draw95),
    ...v.rate,...v.lows,round2(v.submit95),Number(v.meets60),v.textureMiB];
  return {v:version,x:build,ph:report.phone,at:report.startedAt,w:report.lockHeld,
   i:report.interruptions.length,e:report.error||'',
   d:[d.gpu,d.browser,d.page,d.dpr,d.hz,d.cores,d.memory,d.model,d.samples??null],
   R:report.groups.map(g=>{
    const s=g.summary;
    return [g.id,arm(s.base),arm(s.old),arm(s.fast),s.versusOriginal,s.versusBase,
     g.parity.map(m=>m.count),Math.max(...g.parity.map(m=>m.max)),round2(g.prepareMs),g.hz,g.msaa];
   })};
 }
 function validate(o){
  const fail=()=>{throw Error('This report is incomplete or has a different format.')};
  const pos=n=>Number.isFinite(n)&&n>=0;
  if(!o||o.v!==version||o.x!==build||!Object.hasOwn(devices,o.ph)||!Array.isArray(o.d)||o.d.length!==9||
   !Array.isArray(o.R)||o.R.length>6||typeof o.at!=='string'||typeof o.e!=='string'||!Number.isInteger(o.i)||o.i<0)fail();
  for(const n of [0,1,7])if(typeof o.d[n]!=='string')fail();
  if(!Array.isArray(o.d[2])||o.d[2].length!==2||!o.d[2].every(pos)||!(o.d[4]===null||pos(o.d[4])))fail();
  o.R.forEach((r,i)=>{
   if(!Array.isArray(r)||r.length!==11||r[0]!==i||
    !r.slice(1,4).every(a=>Array.isArray(a)&&a.length===15&&a.every(pos)&&[0,1].includes(a[13])&&
     (!a[13]||(a[0]>=60&&a[1]>=60&&a.slice(8,12).every(v=>v>=60))))||
    !r.slice(4,6).every(v=>Number.isFinite(v)||v===null)||
    !Array.isArray(r[6])||r[6].length!==4||!r[6].every(n=>Number.isInteger(n)&&pos(n)&&n<=780*1688)||
    !r.slice(7).every(pos)||r[7]>255)fail();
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
    const code=input.trim().split('#').pop().replace(/^HR11-/, '');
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
 return {build,version,labels,devices,plan,playback,slowest,round2,compact,validate,summarize,pack,unpack,median};
})();
if(typeof module!=='undefined')module.exports=FX;
