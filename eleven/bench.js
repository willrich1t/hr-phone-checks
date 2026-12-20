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
    d.samples=gl.getParameter(gl.SAMPLES);d.antialias=!!gl.getContextAttributes()?.antialias;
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
  // Replay exactly the same time-dependent gestures on both renderers.
  // The second Skywriter run uses a continuous path drawn by a simulated hand.
  const path=Array.from({length:409},(_,j)=>{
    const t=j/408*Math.PI*2;
    return [8.3*16*Math.sin(t)**3,126+8.5*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))];
  });
  function stroke(scene,touch){
    skyInk=scene===5&&touch?path:[];
    Original.stroke(skyInk);
  }
  function draw(i,t,arm,touch){
    if(arm==='A')return sceneFrame(i,i===3&&t>5.58?studies[i].end:0);
    const fn=arm==='B'?Original.draw:sceneFrame;
    if(!touch)return fn(i,t);
    switch(i){
      case 0:return fn(i,t,.26*sin(t*1.17),.55*cos(1.6*t),1,1.58*sin(1.32*t));
      case 1:return fn(i,t,.68*sin(t*2.21),.46*cos(t*3),1);
      case 2:return fn(i,t,.75*sin(3*t),.51*cos(2.1*t),1,-1.11*pulse(3.76,4.12,4.48,t)-.91*pulse(4.48,4.72,5.02,t));
      case 3:return fn(i,t,.67*cos(2.05*t),.72*sin(2.3*t),1);
      case 4:return fn(i,t,.85*sin(2.3*t),.67*cos(2.21*t),1);
      default:return fn(i,t);
    }
  }
  async function startGroup(spec,guard,hz){
    const scene=studies[spec.id],begin=now();
    if(!await prepare(spec.id))throw Error('Scene preparation superseded');
    guard();
    Original.attach({gl,renderer,dpr,program,scaleLoc,vao,buf,textures});
    const pixels=[gl.drawingBufferWidth,gl.drawingBufferHeight];
    if(pixels[0]!==780||pixels[1]!==1688)throw Error('Unexpected render size '+pixels.join(' × '));
    const g={...spec,hz,pixels,msaa:gl.getParameter(gl.SAMPLES),durationMs:Math.round(scene.end*1000),
      prepareMs:rounded(now()-begin),startedAt:new Date().toISOString(),firstDraw:{},plays:[],samples:[],parity:[]};
    for(let j=0;j<2;j++){
      stroke(spec.id,j===1);
      for(const arm of spec.order.slice(0,3)){
        const start=now();
        draw(spec.id,scene.peak,arm,j===1);
        read();errorCheck();
        if(!j)g.firstDraw[arm]=rounded(now()-start);
        await frame();guard();
      }
    }
    g.readyMs=rounded(now()-begin);
    return g;
  }
  async function settle(g,arm,touch,guard){
    stroke(g.id,touch);
    draw(g.id,0,arm,touch);
    read();errorCheck();
    await frame();await frame();guard();
  }
  function play(g,arm,touch,guard){
    return new Promise((resolve,reject)=>{
      const ticks=[],starts=[],submit=[];
      let start,wall,peakMiB=0;
      function tick(ts){
        try{
          guard();
          if(start===undefined){start=ts;wall=now()}
          const elapsed=ts-start;
          if(elapsed>=g.durationMs){
            const endMs=rounded(elapsed);
            const wallMs=rounded(now()-wall);
            errorCheck();
            resolve({arm,touch,endMs,wallMs,ticks,starts,submit,peakMiB,...FX.playback(ticks,endMs)});
            return;
          }
          const a=now();
          const st=draw(g.id,elapsed/1000,arm,touch);
          submit.push(rounded(now()-a));starts.push(rounded(a-wall));ticks.push(rounded(elapsed));
          peakMiB=Math.max(peakMiB,st.textureMiB);
          requestAnimationFrame(tick);
        }catch(e){reject(e)}
      }
      requestAnimationFrame(tick);
    });
  }
  const permutations=['ABC','CBA','BAC','CAB','ACB','BCA'];
  async function cost(g,guard){
    const span=studies[g.id].end;
    for(let j=0;j<24;j++){
      const t=.36+(span-.72)*(((j%12)*7)%12+.5)/12;
      const touch=j>=12;
      stroke(g.id,touch);
      const order=permutations[(g.id+j)%6];
      for(const arm of order){
        guard();
        const begin=now();
        draw(g.id,t,arm,touch);
        read();
        g.samples.push({arm,t,touch,ms:rounded(now()-begin)});
        errorCheck();
      }
      await frame();
    }
    g.summary=FX.summarize(g);
  }
  // Read full images only after all timing probes. Compare every color channel.
  // Reuse two buffers across the entire check, including retries.
  let before,after;
  async function verify(g,guard){
    const [w,h]=g.pixels;
    before??=new Uint8Array(w*h*4);after??=new Uint8Array(w*h*4);
    const scene=studies[g.id];
    for(const [t,touch] of [[.55,false],[scene.peak,false],[scene.peak+.34,true],[scene.end-.57,true]]){
      guard();stroke(g.id,touch);
      for(const arm of 'BC'){
        draw(g.id,t,arm,touch);
        gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,arm==='B'?before:after);
        errorCheck();
      }
      let count=0,max=0,first=null;
      for(let k=0;k<before.length;k+=4){
        const d=Math.max(Math.abs(before[k]-after[k]),Math.abs(before[k+1]-after[k+1]),
          Math.abs(before[k+2]-after[k+2]),Math.abs(before[k+3]-after[k+3]));
        if(!d)continue;
        count++;max=Math.max(max,d);
        if(!first)first={x:(k/4)%w,y:h-1-Math.floor(k/4/w),old:Array.from(before.slice(k,k+4)),fast:Array.from(after.slice(k,k+4))};
      }
      g.parity.push({t,touch,count,max,first});
      await frame();
    }
    stroke(g.id,false);
    Original.release();
  }
  return {environment,identify,calibration,fetchPack,startGroup,play,settle,cost,verify};
})();
