'use strict'
const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
global.FX=require('../eleven/metrics.js')
const Focus=require('./report.js')

function fixture(){
 const report={build:Focus.build,phone:'redmi',startedAt:'2026-12-20T19:00:00Z',
  device:{browser:'Chrome',gpu:'GPU',page:[392,783],dpr:2.75,hz:90,cores:8,memory:4,model:'Note 11',samples:4},
  interruptions:[],lockHeld:true,groups:[]}
 for(const t of Focus.plan){
  const run=(arm,i)=>{
   const hz=arm==='C'&&i>=3&&t.id===2?59:90
   const ticks=Array.from({length:hz*3},(_,j)=>Math.floor(j*1000/hz))
   return {arm,ticks,endMs:3000,submit:ticks.map(()=>3),peakMiB:25}
  }
  const g={...t,prepareMs:150,msaa:4,hz:90,previous:[run('D',0),run('D',1)],plays:[...t.order].map(run),
   samples:Array.from({length:72},(_,i)=>({arm:'ABC'[i%3],ms:8})),
   parity:[0,1,2,3].map(i=>({count:t.id?0:i,max:t.id?0:255})),
   details:[0,1,2,3].map(i=>({
    control:t.id?undefined:{changed:0},frozen:{lighter:t.id?0:i,darker:0},
    prior:{changed:i},revision:{changed:t.id?i:0,maxDelta:t.id?1:0}
   }))}
  g.summary=FX.summarize(g)
  report.groups.push(g)
 }
 return report
}

test('each rendering path plays once per input mode and timing keeps the original order',()=>{
 for(const {sequence,order} of Focus.plan){
  assert.equal([...sequence.slice(0,4)].sort().join(''),'ABCD')
  assert.equal([...sequence.slice(4)].reverse().join(''),sequence.slice(0,4))
  assert.equal(sequence.replaceAll('D',''),order)
 }
})
test('timing, original comparison and lighting control remain separate',async()=>{
 const data=Focus.compact(fixture())
 assert.deepEqual(data.R[0][6],[0,1,2,3])
 assert.deepEqual(data.more[0][3],[0,0,0,0])
 assert.deepEqual(data.more[1][3],[null,null,null,null])
 assert.equal(data.R[0][3][13],1)
 assert.equal(data.R[2][3][13],0)
 assert.equal(data.more[2][0][0],90)
 const link='https://example.org/orbit/r.html#'+await Focus.pack(data)
 assert.deepEqual(await Focus.unpack(link),data)
 const partial=fixture()
 partial.groups=[]
 partial.error='Check paused'
 const p=Focus.compact(partial)
 assert.deepEqual(await Focus.unpack('HRO2-'+await Focus.pack(p)),p)
})
test('foreign, incomplete and invalid reports fail closed',async()=>{
 const data=Focus.compact(fixture())
 await assert.rejects(Focus.unpack(await FX.pack(FX.compact(fixture()))))
 for(const edit of [
  d=>d.more.pop(),d=>d.R[0][3][1]=57,d=>d.more[1][3][1]=0,d=>d.more[0][1][0]=-5,
  d=>d.more[0][0][0]='no',d=>d.more[1][6]=34000,d=>d.focus='AH11.1'
 ]){
  const x=structuredClone(data)
  edit(x)
  assert.throws(()=>Focus.validate(x))
 }
})
test('control uses the original shader and 11.2 uses the portable highlight',()=>{
 const a=fs.readFileSync(__dirname+'/../eleven/reference.js','utf8')
 const b=fs.readFileSync(__dirname+'/render.js','utf8')
 const frag=s=>s.split('const fairFrag=`')[1].split('`')[0]
 const original='pow(cos(ref.x*12.),10.)',portable='pow(abs(cos(ref.x*12.)),10.)'
 assert.equal(frag(b).replace(portable,original),frag(a))
 assert(b.includes("const originalHighlight=fairFrag.replace('"+portable+"','"+original+"')"))
 assert(b.split('const terrainFrag=`')[1].split('`')[0].includes(portable))
 assert(b.split('const rideFrag=`')[1].split('`')[0].includes(portable))
})
