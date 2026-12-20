'use strict';
// Run the same scene through the original phone-check timing code.
const ForgeRun = (()=>{
  const next=()=>new Promise(r=>requestAnimationFrame(r));
  const rgba=new Uint8Array(4);
  const read=()=>gl.readPixels(32,30,1,1,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
  const clock=()=>performance.now();
  const fixed=FX.round2;
  const spec={scene:4,scale:2,durationMs:5200};
  async function exact(t,mode){
    if(mode!=='stream'||t<.68||t>=5.16)return;
    const n=desiredTurn(t);
    turnView(n);
    await CupCache.drain();
    if(!textures.has('turn'+n))throw Error('Failed to prepare the reference angle');
    read();
  }
  async function prepare(kind,guard,notify){
    const started=clock();
    await CupCache.prepare(kind,guard,notify);
    read();
    const loadMs=fixed(clock()-started);
    for(let i=0;i<8;i++){
      const t=i===0?0:entries[4].peak;
      if(i===1)await exact(t,kind);
      makeFrame(4,t,0,0,0,kind==='base'||i===0||i===6);
      if(i%2===1)await next();
      guard();
    }
    await exact(.70,kind);
    makeFrame(4,0);
    read();CupCache.check();
    if(gl.drawingBufferWidth!==780||gl.drawingBufferHeight!==1688)throw Error('Expected a 780 × 1,688 draw surface.');
    const count=[...textures.keys()].filter(n=>/^(turn|tiles)\d+$/.test(n)).length;
    if((kind==='packed'||kind==='full')&&count!==49)throw Error('Incomplete trophy preparation');
    return {kind,...spec,prepared:count,loadMs,readyMs:fixed(clock()-started),startedAt:new Date().toISOString()};
  }
  async function timed(g,guard){
    await next();await next();guard();
    CupCache.resetCounts();
    const uploads=angleUploads;
    const p=await Bench.play(spec,g.kind==='base'?'A':'B',guard);
    const counters=CupCache.stats();
    p.uploads=angleUploads-uploads;
    p.restores=counters.copies;
    p.cacheHits=counters.hits;
    p.mapBytes=counters.vertexBytes;
    p.requestedAngles=new Set(p.ticks.filter(t=>t>=710&&t<5050).map(t=>desiredTurn(t/1000))).size;
    if(g.kind==='base')p.requestedAngles=0;
    if((g.kind==='packed'||g.kind==='full') && (!p.cacheHits || p.uploads || incoming.size))throw Error('Unexpected trophy upload during cached playback');
    g.play=p;
    await CupCache.drain();guard();
  }
  // At 14 matched instants, measure a single draw and a forced readback
  // for each arm. Reverse order on the return pass, for 28 per arm.
  async function probe(g,reverse,guard){
    const samples=[];
    if(g.kind!=='base')for(let k=0;k<14;k++){
      await next();guard();
      const t=entries[4].span*(k+.5)/14;
      await exact(t,g.kind);
      makeFrame(4,t,0,0,0,true);read();
      const order=(k+Number(reverse))%2?'BA':'AB';
      for(const arm of order){
        const begin=clock();
        const st=makeFrame(4,t,0,0,0,arm==='A');
        const sent=clock();read();const done=clock();
        samples.push({arm,t,submit:fixed(sent-begin),ms:fixed(done-begin),draws:st.calls});
      }
      CupCache.check();
    }
    guard();g.samples=samples;
  }
  async function proof(guard,notify){
    await CupCache.prepare('packed',guard,n=>notify('Loading original views',n));
    const start=clock();
    const quality=await CupCache.verify(guard,n=>notify('Comparing pixels',n));
    return {kind:'verify',...quality,durationMs:fixed(clock()-start)};
  }
  return {prepare,timed,probe,proof};
})();
