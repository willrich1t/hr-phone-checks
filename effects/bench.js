'use strict';
const Bench = (() => {
  const pixel=new Uint8Array(4);
  const wait = ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const now = ()=>performance.now();
  const read=()=>gl.readPixels(32,30,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
  const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  const rounded=n=>Math.round(n*1000)/1000;
  const environment=()=>{
    const s=navigator.userAgent;
    const match=s.match(/(SamsungBrowser|EdgA|Firefox|Chrome|Version)\/([\d.]+)/);
    return {
      browser:match?match[1]+' '+match[2]:'Browser',model:'',gpu:'Unavailable',hz:null,
      page:[innerWidth,innerHeight],screen:[screen.width,screen.height],dpr:devicePixelRatio,
      cores:navigator.hardwareConcurrency||null, memory:navigator.deviceMemory||null,
      system:navigator.userAgentData?.platform || (s.includes('Android')?'Android':'')
    };
  };
  async function identify(d) {
    const ext=gl.getExtension('WEBGL_debug_renderer_info');
    d.gpu=String(gl.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:gl.RENDERER)||'Unknown GPU').slice(0,140);
    d.maxTexture=gl.getParameter(gl.MAX_TEXTURE_SIZE);
    d.engine=HypeRivalsPixi.VERSION;
    try {
      const u=await navigator.userAgentData.getHighEntropyValues(['model','platformVersion']);
      d.model=String(u.model||'').slice(0,40);
      d.systemVersion=u.platformVersion;
    } catch {}
  }
  // All network transfers finish before calibration. Keep compressed bytes in
  // object URLs. Only the current case has resident WebGL textures.
  async function fetchPack(progress,guard) {
    const start=now();
    let loaded=0,bytes=0;
    const files=Object.entries(FILES);
    async function next(){
      while(files.length) {
        guard();
        const [key,path]=files.shift();
        if(!MEDIA[key]){
          let ok=false;
          for(let attempt=0;attempt<3;attempt++){
            const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),30000);
            try{
              const response=await fetch(path,{signal:ac.signal,credentials:'same-origin',referrerPolicy:'no-referrer'});
              if(!response.ok)throw Error(response.status);
              const blob=await response.blob();
              if(!blob.size||!blob.type.startsWith('image/'))throw Error('Missing picture');
              bytes+=blob.size;
              MEDIA[key]=URL.createObjectURL(blob);
              ok=true;break;
            }catch(err){
              if(attempt===2)throw Error('Could not load '+path.split('/').pop()+'. Check the connection and retry.');
              await wait(350*(attempt+1));guard();
            }finally{clearTimeout(timer)}
          }
          if(!ok)throw Error('Picture unavailable');
        }
        progress(++loaded);
      }
    }
    const all=await Promise.allSettled(Array.from({length:6},next));
    const failed=all.find(a=>a.status==='rejected');
    if(failed)throw failed.reason;
    return {count:loaded,downloadedBytes:bytes,durationMs:FX.round2(now()-start)};
  }
  function errorCheck(){
    const err=gl.getError();
    if(err!==gl.NO_ERROR||gl.isContextLost())throw Error('WebGL error '+err+'. Reload to continue.');
  }
  async function calibration(guard){
    let ticks=[];
    for(let n=0;n<55;n++){
      const t=await frame();
      guard();
      if(n>=6)ticks.push(t);
    }
    const gaps=ticks.slice(1).map((t,i)=>t-ticks[i]).filter(n=>n>0);
    return FX.round2(1000/FX.median(gaps));
  }
  // A trophy at 2× streams its turntable during playback. Settle the exact
  // view before an isolated draw sample. Track any missing view in playback.
  async function prepareAngle(spec,t){
    if(spec.scene!==4 || dpr!==2 || t<.68 || t>=5.16)return;
    const n=desiredTurn(t);
    turnView(n);
    await Promise.all([...incoming.values()]);
    if(!textures.has('turn'+n))throw Error('A trophy view failed to load.');
    read();
  }
  async function settle(spec, guard){
    await Promise.all([...incoming.values()]);
    guard();
    if(spec.scene===4 && dpr===2)await prepareAngle(spec,.70);
    makeFrame(spec.scene,0);
    read();errorCheck();
    await frame(); await frame();guard();
  }
  async function startGroup(spec,guard){
    const begin=now();
    const scene=entries[spec.scene];
    dpr=spec.scale;lastWidth=0;eye=spec.side;
    await switchTextures(spec.scene,.70);
    const uploadMs=FX.round2(now()-begin);
    guard();
    // Exercise the keyframe geometry and both routes before measuring.
    for(let i=0;i<8;i++){
      const t=i===0?0:scene.peak;
      if(i===1)await prepareAngle(spec,t);
      makeFrame(spec.scene,t,0,0,0,i===0||i===6);
      if(i%2===1)await frame();
      guard();
    }
    await settle(spec,guard);
    const pixels=[gl.drawingBufferWidth,gl.drawingBufferHeight];
    if(pixels[0]!==390*dpr||pixels[1]!==844*dpr)throw Error('Unexpected render size '+pixels.join('×'));
    return {...spec, durationMs:Math.round(scene.span*1000),pixels,uploadMs,
      preparedMs:FX.round2(now()-begin),startedAt:new Date().toISOString(),plays:[],samples:[]};
  }
  function play(group,arm,guard){
    return new Promise((resolve,reject)=>{
      const ticks=[],starts=[],submit=[];
      let start, wall, misses=0, peakMiB=0, draws=0,triangles=0;
      function tick(ts){
        try{
          guard();
          if(start===undefined){start=ts;wall=now()}
          const elapsed=ts-start;
          if(elapsed>=group.durationMs){
            const endMs=rounded(elapsed);
            const wallMs=rounded(now()-wall);
            const result={arm,endMs,wallMs,ticks,starts,submit,peakMiB,misses,draws,triangles,
              ...FX.playback(ticks,endMs)};
            errorCheck();
            resolve(result);return;
          }
          const a=now();
          const st=makeFrame(group.scene,elapsed/1000,0,0,0,arm==='A');
          submit.push(rounded(now()-a)); starts.push(rounded(a-wall)); ticks.push(rounded(elapsed));
          if(group.scene===4 && arm==='B' && elapsed>=710 && elapsed<5050 && turnReady!==desiredTurn(elapsed/1000))misses++;
          peakMiB=Math.max(peakMiB,st.textureMiB);draws=Math.max(draws,st.calls);triangles=Math.max(triangles,st.tri);
          requestAnimationFrame(tick);
        }catch(e){reject(e)}
      }
      requestAnimationFrame(tick);
    });
  }
  async function cost(group,guard){
    // 14 positions × two measurements per arm. One readback per frame forces
    // completion. Four samples at the same position cancel sample order bias.
    const n=14;
    await Promise.all([...incoming.values()]);
    read();
    for(let j=0;j<n;j++){
      await frame();guard();
      const t=group.durationMs*.001*(j+.5)/n;
      await prepareAngle(group,t);guard();
      const order=j%2?(group.order==='ABBA'?'BAAB':'ABBA'):group.order;
      // Drain setup and presentation work before each four-draw block.
      makeFrame(group.scene,t,0,0,0,true);read();
      for(const arm of order){
        const begin=now();
        const st=makeFrame(group.scene,t,0,0,0,arm==='A');
        const sent=now();
        read();
        const done=now();
        group.samples.push({arm,t:rounded(t),submit:rounded(sent-begin),ms:rounded(done-begin),draws:st.calls});
      }
      errorCheck();
    }
    guard();
    group.summary=FX.summarize(group);
    group.endedAt=new Date().toISOString();
  }
  return {environment,identify,fetchPack,calibration,startGroup,play,settle,cost};
})();
