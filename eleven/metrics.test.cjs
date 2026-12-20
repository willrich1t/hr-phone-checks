// Run with node --test metrics.test.cjs (Node 22 or newer).
'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const FX = require('./metrics.js')

const series = hz => Array.from({length:hz*4}, (_,i) => Math.floor(i*1000/hz))

test('a refresh cap never turns a near miss into 60 FPS', () => {
 for(const hz of [59,60,90,120]){
  const run=FX.playback(series(hz),4000)
  assert.equal(run.fps,hz)
  assert.equal(run.low,hz)
  assert.equal(run.meets60,hz>=60)
 }
 const almost=FX.playback(series(60),4000.1)
 assert.equal(almost.fps,60) // only the displayed value rounds
 assert.equal(almost.meets60,false)
 const capped=FX.playback(series(60).map(t=>t*1.001),4004)
 assert.equal(capped.fps,59.94)
 assert.equal(capped.meets60,false)
 assert.throws(()=>FX.playback([0,16,16],2000))
 assert.throws(()=>FX.playback([0,25],999))
})

test('a good average cannot hide a bad second', () => {
 const bad=series(90).filter(t=>t<1720||t>=2170)
 const run=FX.playback(bad,4000)
 assert(run.fps>60)
 assert.equal(run.over50,1)
 assert(run.low<60)
 assert.equal(run.meets60,false)
 // Compare against every possible integral window start, including boundaries.
 for(const ticks of [bad,series(60),[0,1000,1123,2000,2354,3000,3998],[0,2999,3001]]){
  let expected=Infinity
  for(let t=0;t<=3000;t++)expected=Math.min(expected,ticks.filter(x=>x>=t&&x<t+1000).length)
  assert.equal(FX.slowest(ticks,4000),expected)
 }
})

function makeGroup(spec){
 const plays=[...spec.order].map((arm,j)=>{
  const ticks=series(arm==='C'&&j>=3?59:90)
  return {arm,ticks,endMs:4000,submit:ticks.map(()=>1),peakMiB:23}
 })
 const samples=Array.from({length:24},()=>[... 'ABC'].map((arm,i)=>({arm,ms:[4,10,8][i]}))).flat()
 const summary=FX.summarize({...spec,plays,samples})
 return {...spec,plays,samples,summary,parity:Array.from({length:4},()=>({count:0,max:0})),hz:90,msaa:4,prepareMs:47}
}

test('two runs are required and cost is separate from frame rate', () => {
 for(const spec of FX.plan){
  assert.equal([...spec.order.slice(0,3)].sort().join(''),'ABC')
  assert.equal(spec.order.slice(3),[...spec.order.slice(0,3)].reverse().join(''))
  const g=makeGroup(spec)
  assert.equal(g.summary.fast.meets60,false)
  assert.deepEqual(g.summary.fast.rate,[90,59])
  assert.equal(g.summary.versusBase,100)
  assert.equal(g.summary.versusOriginal,-20)
  assert.throws(()=>FX.summarize({...g,samples:g.samples.slice(1)}))
  assert.throws(()=>FX.summarize({...g,plays:g.plays.slice(1)}))
 }
})

test('share links, partial checks, plain codes and damaged results',async()=>{
 const report={
  phone:'a50',startedAt:new Date().toISOString(),interruptions:[],lockHeld:true,
  device:{gpu:'GPU',browser:'Chrome',model:'A50',page:[360,800],hz:60,memory:4,dpr:3,cores:8,samples:4},
  groups:FX.plan.map(makeGroup)
 }
 for(const n of [0,2,6]){
  const data=FX.compact({...report,groups:report.groups.slice(0,n)})
  const code=await FX.pack(data)
  assert.deepEqual(await FX.unpack('https://example.org/eleven/r.html#'+code),data)
  const raw='0'+Buffer.from(JSON.stringify(data)).toString('base64url')
  assert.deepEqual(await FX.unpack('HR11-'+raw),data)
  assert.throws(()=>FX.validate({...data,ph:'constructor'}))
  assert.throws(()=>FX.validate({...data,x:'another study'}))
 }
 const invalid=FX.compact(report)
 invalid.R[0][3][13]=1
 assert.throws(()=>FX.validate(invalid))
 await assert.rejects(FX.unpack('1brokenresult'))
})
