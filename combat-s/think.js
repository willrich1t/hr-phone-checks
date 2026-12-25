/* A look-ahead player: tries every card on every stage, and waiting, by playing the rest of the match in its head many times. It never sees the rival's hand. */
(function(root){
'use strict';
const K=typeof module!=='undefined'?require('./core.js'):root.CombatS,P=typeof module!=='undefined'?require('./pilot.js'):root.CombatPilot;
function clone(g){const h=Object.create(K.Match.prototype);Object.assign(h,g);const m=new Map(),cu=u=>{if(!u)return u;let v=m.get(u);if(!v){v=Object.assign(Object.create(null),u);m.set(u,v)}return v};
  h.log=null;h.army=g.army.map(a=>a.map(l=>l.map(cu)));h.booked=g.booked.map(b=>b.slice());h.open=g.open.slice();h.score=g.score.slice();h.hp=g.hp.map(b=>b.slice());
  h.pend=g.pend.map(e=>({...e,lock:cu(e.lock)}));h.zones=g.zones.map(z=>({...z}));h.p=g.p.map(p=>({...p,hand:p.hand.slice(),q:p.q.slice()}));return h}
const FAST={noise:.35,stray:.02,patience:.4,won:1,focus:.2,free:.5,urg:1};
class Thinker{
  constructor(o={}){this.o={n:10,every:15,wA:FAST,wB:FAST,noTrick:false,prior:2,...o};this.r=K.rng((o.seed||1)^0x77);this.next=4+Math.floor(this.r()*8);this.stat={open:0,block:0,join:0,trick:0,wait:0}}
  margin(g,s){if(g.win!==null)return g.win===s?1:g.win===1-s?0:.5;const f=k=>[0,1,2].reduce((a,l)=>a+(g.open[l]?g.hp[k][l]/g.max[k]:0),0)+1.2*g.score[k];return .5+.25*Math.tanh(f(s)-f(1-s))}
  choose(g,s){const p=g.p[s],opts=[null],o=this.o,seen=new Set();
    for(const id of p.hand)for(let l=0;l<3;l++){if(!g.can(s,id,l)||o.noTrick&&g.C[id].trick)continue;const c=g.C[id];if(c.target==='all_enemies_all_open'){if(seen.has(id))continue;seen.add(id)}opts.push([id,l]);if(c.aimed&&g.army[1-s][l].length>1){const d=K.pickTarget(g.army[1-s][l],c.target,null,true),n=c.chip*g.z(s,id),th=g.army[1-s][l],x=new Set([th[0],th.find(u=>u.c.raid),th.filter(u=>u.hp+u.sh<=n).sort((a,b)=>b.atk-a.atk)[0]]);for(const u of x)if(u&&u!==d)opts.push([id,l,u.id])}}
    if(opts.length<2)return null;const sc=opts.map(()=>0),base=Math.floor(this.r()*1e9);let live=opts.map((_,i)=>i);
    if(o.prior){const m=new P.Pilot(o.wA,base+5).move(g,s),i=m?opts.findIndex(x=>x&&x[0]===m[0]&&x[1]===m[1]&&(!m[2]||!x[2]||x[2]===m[2].id)):0;if(i>=0)sc[i]+=o.prior} // the player's first instinct starts a little ahead, so few guesses cannot talk it into a bad move
    const go=(i,k)=>{const h=clone(g),q=h.p[1-s],r=K.rng(base+k*7919);const all=q.hand.concat(q.q);if(!o.peek)for(let a=all.length-1;a>0;a--){const b=Math.floor(r()*(a+1));[all[a],all[b]]=[all[b],all[a]]}q.hand=all.slice(0,q.hand.length);q.q=all.slice(q.hand.length);
      const A=new P.Pilot(o.wA,base+k*31+1),B=new P.Pilot(o.wB,base+k*17+2);A.next=g.t+(opts[i]?9:o.every);B.next=g.t+1+Math.floor(r()*12);if(opts[i])h.play(s,opts[i][0],opts[i][1],opts[i][2]?h.army[1-s][opts[i][1]].find(u=>u.id===opts[i][2]):null);
      while(h.win===null){h.tick(Math.min(A.next,B.next));if(h.win!==null)break;A.act(h,s);B.act(h,1-s)}
      const d=h.win===s?1:h.win<0?.5:0;sc[i]+=d+.15*Math.tanh((h.t-g.t)/400)*(d?-.3:.3)+.1*(h.score[s]-h.score[1-s])/2};
    const n1=Math.ceil(o.n/3);for(let k=0;k<n1;k++)for(const i of live)go(i,k);
    live=live.sort((a,b)=>sc[b]-sc[a]).slice(0,Math.max(3,Math.ceil(opts.length/2.5)));for(let k=n1;k<o.n;k++)for(const i of live)go(i,k);
    live.sort((a,b)=>sc[b]-sc[a]);return opts[live[0]]}
  act(g,s){if(g.t<this.next)return;const m=this.choose(g,s);this.next=g.t+(m?9:this.o.every);if(!m){this.stat.wait++;return}
    const c=g.C[m[0]];if(c.trick)this.stat.trick++;else if(g.army[1-s][m[1]].length)this.stat.block++;else if(g.army[s][m[1]].length)this.stat.join++;else this.stat.open++;g.play(s,m[0],m[1],m[2]?g.army[1-s][m[1]].find(u=>u.id===m[2]):null)}
}
const API={Thinker,clone,FAST};if(typeof module!=='undefined')module.exports=API;else root.CombatThink=API;
})(typeof window!=='undefined'?window:globalThis);
