'use strict'
const Focus=(()=>{
 const build='AH11.2'
 const plan=FX.plan.slice(0,3).map((spec,i)=>{
  const sequence=['ABCDDCBA','BDCAACDB','CDABBADC'][i]
  if(sequence.replaceAll('D','')!==spec.order)throw Error('Order mismatch')
  return {...spec,sequence}
 })
 function previous(g){
  const p=g.previous
  const stats=p.map(run=>FX.playback(run.ticks,run.endMs))
  const duration=p[0].endMs+p[1].endMs
  return [FX.round2(1000*(stats[0].frames+stats[1].frames)/duration),
   Math.min(...stats.map(x=>x.low)),Math.max(...stats.map(x=>x.longest)),
   stats[0].over25+stats[1].over25,stats[0].fps,stats[1].fps]
 }
 function compact(report){
  // Keep the established AH11.1 timing payload and add a separate identifier
  // for these three comparisons. The original results reader is unchanged.
  const data=FX.compact(report)
  data.focus=build
  data.more=report.groups.map(g=>[
   previous(g),
   g.details.map(d=>d.prior.changed),
   g.details.map(d=>d.revision.changed),
   g.details.map(d=>d.control?.changed??null),
   Math.max(...g.details.map(d=>d.revision.maxDelta)),
   g.details.reduce((acc,d)=>acc+d.frozen.lighter,0),
   g.details.reduce((acc,d)=>acc+d.frozen.darker,0)
  ])
  return validate(data)
 }
 function validate(data){
  FX.validate(data)
  const bad=()=>{throw Error('Use a complete 11.2 follow-up link.')}
  const value=v=>Number.isFinite(v)&&v>=0
  const count=v=>Number.isInteger(v)&&v>=0&&v<=780*1688
  if(data.focus!==build||data.R.length>3||!Array.isArray(data.more)||data.more.length!==data.R.length)bad()
  data.more.forEach((r,i)=>{
   if(!Array.isArray(r)||r.length!==7||!Array.isArray(r[0])||r[0].length!==6||!r[0].every(value)||
    !r.slice(1,4).every(x=>Array.isArray(x)&&x.length===4)||!r[1].every(count)||!r[2].every(count)||
    !r[3].every(v=>i===0?count(v):v===null)||!Number.isInteger(r[4])||!value(r[4])||r[4]>255||
    !r.slice(5).every(x=>Number.isInteger(x)&&value(x))||r[5]+r[6]>data.R[i][6].reduce((a,b)=>a+b,0))bad()
  })
  return data
 }
 async function unpack(s){return validate(await FX.unpack(s.trim().replace(/^HRO2-/,'')))}
 async function pack(d){return FX.pack(validate(d))}
 return {plan,build,compact,validate,unpack,pack}
})()
if(typeof module!=='undefined')module.exports=Focus

const Results=(()=>{
 const get=id=>document.getElementById(id)
 function add(parent,tag,content,style=''){
  const node=document.createElement(tag)
  node.className=style
  if(content!=null)node.textContent=content
  parent.appendChild(node)
  return node
 }
 function table(panel,head){
  const table=add(add(panel,'div',null,'tablebox'),'table')
  const header=add(add(table,'thead'),'tr')
  for(const k of head)add(header,'th',k)
  const body=add(table,'tbody')
  return (values,style='')=>{
   const row=add(body,'tr')
   values.forEach((s,i)=>add(row,'td',s,i===values.length-1?style:''))
  }
 }
 function render(o){
  Focus.validate(o)
  const panel=get('report'),n=o.R.length
  panel.replaceChildren()
  get('resultTitle').textContent=n===3&&!o.e?'Done':n?'Partial results':'Check stopped'
  get('returnPhone').textContent=FX.devices[o.ph]+' • '+n+' of 3 checks'
  if(o.e)add(panel,'p',o.e,'warn')
  if(n){
   const total=a=>a.reduce((s,k)=>s+k,0)
   const pass=r=>r[3][13]===1&&r[10]>0&&total(r[6])===0
   const qualified=o.R.filter(pass).length
   add(panel,'h2','Playback')
   add(panel,'p',qualified+' of '+n+' sustained 60 FPS in both runs with multisampling and matching original images.',qualified===n?'good':'warn')
   const row=table(panel,['Effect','11.1','11.2','Low'])
   for(const r of o.R){
    const i=r[0],c=r[3]
    row([FX.labels[i],o.more[i][0][0].toFixed(2),c[0].toFixed(2),c[1]],pass(r)?'good':'warn')
   }
   add(panel,'p','Low is the fewest frames in any full rolling second of 11.2. A 60 Hz display can measure just under 60 even on a still screen.','muted')
   add(panel,'h2','Image checks')
   const pix=table(panel,['Effect','11.1 vs original','11.2 vs original'])
   for(const r of o.R){
    const i=r[0],d=o.more[i]
    pix([FX.labels[i],total(d[1]),total(r[6])],total(r[6])?'warn':'good')
   }
   add(panel,'p','Each count covers four full frames. Little Orbit also tests the original highlight calculation with the 11.1 geometry.')
   const ctrl=total(o.more[0][3]),changed=total(o.more[0][2])
   add(panel,'p','Little Orbit differed from the original by '+ctrl+' pixels with the original highlight. The difference between 11.1 and 11.2 was '+changed+' pixels.',ctrl||changed?'warn':'good')
   const more=add(panel,'details')
   add(more,'summary','Frame gaps and drawing cost')
   const play=table(more,['Effect','Plain','Original','11.2','MSAA'])
   const ms=table(more,['Effect','Worst 11.1','Worst 11.2','>25 ms'])
   const draw=table(more,['Effect','Plain','Original','11.2'])
   for(const [i,a,b,c,,,,,,,aa] of o.R){
    play([FX.labels[i],a[0],b[0],c[0],aa+'×'])
    ms([FX.labels[i],o.more[i][0][2],c[3],c[4]])
    draw([FX.labels[i],a[6],b[6],c[6]])
   }
   add(more,'p','Tables show average FPS, worst gaps in milliseconds and the number over 25 ms in 11.2, then median synchronized drawing times in milliseconds. Readbacks occur outside playback.')
  }
  add(panel,'p',[o.focus,o.d[7],o.d[1],o.d[0],o.d[4]?o.d[4]+' Hz':'',o.i+' interruptions'].filter(Boolean).join(' • '),'muted')
 }
 return {render}
})()
