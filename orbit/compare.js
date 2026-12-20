'use strict'
const Compare=(()=>{
 const frame=()=>new Promise(done=>requestAnimationFrame(done))
 const pixel=new Uint8Array(4)
 const check=()=>{
  if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error('WebGL error. Reload and continue.')
 }
 async function warmPrevious(g,guard){
  g.previous=[]
  try{
   revision=1
   sceneFrame(g.id,studies[g.id].peak)
   gl.readPixels(32,30,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
   check()
   await frame()
   guard()
  }finally{revision=2}
 }
 async function play(g,arm,touch,guard){
  // The same cadence, scripted input and frame accounting drive both paths.
  // D reuses the C playback function with the earlier renderer selected.
  try{
   const previous=arm==='D',kind=previous?'C':arm
   revision=previous?1:2
   await Bench.settle(g,kind,touch,guard)
   const p=await Bench.play(g,kind,touch,guard)
   p.arm=arm
   if(previous)g.previous.push(p)
   else g.plays.push(p)
  }finally{revision=2}
 }
 function inputs(i,t,touch){
  if(!touch)return [i,t]
  if(i===0)return [i,t,.26*sin(t*1.17),.55*cos(1.6*t),1,1.58*sin(1.32*t)]
  if(i===1)return [i,t,.68*sin(t*2.21),.46*cos(t*3),1]
  return [i,t,.75*sin(3*t),.51*cos(2.1*t),1,-1.11*pulse(3.76,4.12,4.48,t)-.91*pulse(4.48,4.72,5.02,t)]
 }
 function compare(a,b){
  let changed=0,lighter=0,darker=0,maxDelta=0
  for(let k=0;k<a.length;k+=4){
   const delta=Math.max(Math.abs(a[k]-b[k]),Math.abs(a[k+1]-b[k+1]),Math.abs(a[k+2]-b[k+2]),Math.abs(a[k+3]-b[k+3]))
   if(delta===0)continue
   changed++
   maxDelta=Math.max(maxDelta,delta)
   const sign=b[k]+b[k+1]+b[k+2]-a[k]-a[k+1]-a[k+2]
   if(sign>0)lighter++
   if(sign<0)darker++
  }
  return {changed,lighter,darker,maxDelta}
 }
 let original,prior,scratch
 async function images(g,guard){
  const [w,h]=g.pixels,n=w*h*4,scene=studies[g.id]
  original??=new Uint8Array(n)
  prior??=new Uint8Array(n)
  scratch??=new Uint8Array(n)
  g.details=[]
  function read(fn,p,out){
   fn(...p)
   gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,out)
   check()
  }
  // No readback or diagnostic shader enters the time measurements.
  try{
   for(const [t,touch] of [[.55,false],[scene.peak,false],[scene.peak+.34,true],[scene.end-.57,true]]){
    guard()
    const p=inputs(g.id,t,touch)
    read(Original.draw,p,original)
    revision=1
    read(sceneFrame,p,prior)
    const record={t,touch,prior:compare(original,prior)}
    if(g.id===0){
     revision=0
     read(sceneFrame,p,scratch)
     record.control=compare(original,scratch)
    }
    revision=2
    read(sceneFrame,p,scratch)
    record.revision=compare(prior,scratch)
    record.frozen=compare(original,scratch)
    g.details.push(record)
    await frame()
   }
  }finally{revision=2}
 }
 function validate(g){
  if(g.previous.length!==2||g.previous[0].touch||!g.previous[1].touch||g.details.length!==4)throw Error('Incomplete follow-up')
  for(let i=0;i<4;i++){
   const x=g.parity[i],r=g.details[i]
   if(x.t!==r.t||x.touch!==r.touch||x.count!==r.frozen.changed||x.max!==r.frozen.maxDelta)
    throw Error('Repeated image comparisons disagree. Retry this scene.')
  }
 }
 return {warmPrevious,play,images,validate}
})()
