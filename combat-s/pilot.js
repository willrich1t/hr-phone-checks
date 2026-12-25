/* Simulated players. Every habit is a number ("gene"), so a search can look for the strongest one. */
(function(root){
'use strict';
const K=typeof module!=='undefined'?require('./core.js'):root.CombatS,{HP,AREA,pickTarget,rng}=K;
const w_t=w=>w.tcost;
const STD={won:1.5,focus:.4,urg:.5,lost:1,threat:0,strength:0,alone:0,free:0,tmul:1,tadd:0,noise:.7,stray:.035,patience:.72,cost:.12,bank:.25,open:0,minAns:0,slow:9,vary:10,first:0,gap:0,tcost:0,quiet:0,keep:0,burn:0};
class Pilot{
  constructor(w,seed){this.w={...STD,...w};this.r=rng(seed);const f=[0,1,2];for(let i=2;i>0;i--){const j=Math.floor(this.r()*(i+1));[f[i],f[j]]=[f[j],f[i]]}this.fav=f;this.save=null;this.next=5;this.last=-999}
  value(g,s,c,ts,us){ // worth of a Trick, in the same units as a fighter
    if(c.n===27){const f=us.filter(u=>u.c.perf&&u.end-g.t>30);if(c.fx[0].pct)return f.reduce((a,u)=>a+u.atk*Math.min(c.fx[0].len,u.end-g.t)/10,0)*c.fx[0].pct/(g.z(s,c.id)*(6+w_t(this.w)))-.2;return .65*Math.min(3,f.length)-.25}
    const z=g.z(s,c.id);let pts=0;
    for(const e of c.fx)for(const u of ts){const left=Math.max(0,(u.end-g.t-10)/10);if(!left)continue;
      if(e.op==='damage'||e.op==='shower')pts+=Math.min(e.amount*(e.trigger==='zone'?Math.min(left,e.len/10):1),(u.hp+u.sh)/z);
      if((e.op==='freeze'&&!u.c.immune)||e.op==='startle')pts+=Math.min(left,e.len/10)*u.atk/z}
    for(const e of c.fx){if(e.op==='encore')for(const u of us)pts+=.6*Math.min(e.amount,(u.max-u.hp)/z);if(e.op==='push'||e.op==='pull')for(const u of ts)pts+=(e.op==='push'?.25:.12)*Math.min(8,Math.max(0,(u.end-g.t)/10))*u.atk/z}
    for(const e of c.fx)if(e.op==='shower')for(const u of us)pts+=.6*Math.min(e.heal!==undefined?e.heal:e.amount,(u.max-u.hp)/z);
    return pts/(6*Math.max(1,c.cost)+this.w.tcost)-.2}
  move(g,s){const w=this.w,p=g.p[s],t=g.t,R=g.R;
    if(t<w.first*10||t<this.last+w.gap*10||!p.hand.length)return null;
    const en=Math.floor(p.en/g.E+1e-9),C=g.C,r=this.r;if(en<1||t<w.quiet*10&&en<w.keep)return null;
    if(this.save===null){this.save=Math.max(1,...p.hand.filter(i=>!C[i].trick).map(i=>C[i].cost));if(r()>w.bank)this.save=1}
    if(en<Math.min(this.save,R.cap)&&![0,1,2].some(l=>g.open[l]&&g.hp[s][l]<g.max[s]*.3&&g.army[1-s][l].length&&!g.army[s][l].length))return null;
    const aff=p.hand.filter(i=>C[i].cost<=en);if(!aff.length)return null;
    let best=-999,play=null;const focus=this.fav.find(l=>g.open[l]);
    for(const l of this.fav){if(!g.open[l])continue;const us=g.army[s][l],th=g.army[1-s][l];
      const won=1-g.hp[1-s][l]/g.max[1-s],lost=1-g.hp[s][l]/g.max[s],f=a=>a.reduce((x,u)=>x+u.atk*Math.min(1,(u.end-t)/40),0)/(6*HP);
      const strength=f(us),threat=f(th),urg=Math.max(0,Math.min(1,threat-strength/2));
      const base=w.won*won+w.focus*(l===focus)+w.urg*urg+w.lost*lost*urg-w.threat*threat-w.strength*strength+w.alone*(!us.length&&th.length>0)+w.free*(!th.length);
      for(const id of aff){const c=C[id];let v,at=null;
        if(!c.trick){if(us.length+g.booked[s][l]+c.count>R.slots)continue;if(!th.length&&en<w.open)continue;
          v=1+base+w.cost*c.cost+.7*(c.cost===this.save&&this.save>=4)+.25*Math.min(strength,1);if(c.aura)v+=.38*Math.min(2,us.length);if(c.count>1&&!strength&&threat>1)v-=.25;}
        else{if(c.target==='all_enemies_all_open'&&l!==focus)continue;if(c.own&&!us.length)continue;let ts=c.chip&&!c.target?th:g.targets(s,c,l);if(!ts.length&&(c.target||c.chip)){if(!R.trickRide||!c.chip||c.target&&th.length)continue;const n=c.chip*g.mul(s);v=w.burn*n/(6*Math.max(1,c.cost)+w.tcost)-.1;if(n*g.z(s,id)>=g.hp[1-s][l])v+=3;else if(en>=R.cap-1)v=Math.max(v,.05)}
          else if(c.aimed&&th.length>1){v=-9;for(const u of th){const q=this.value(g,s,c,[u],us);if(q>v){v=q;at=u}}}else v=this.value(g,s,c,ts,us);if(!(v>=0))continue;v=v*w.tmul+w.tadd+(c.target==='all_enemies_all_open'?.8:base)}
        v+=(r()*2-1)*w.noise;if(r()<w.stray)v+=2.2;if(v>best){best=v;play=[id,l,at]}}}
    if(!play)return null;const[id]=play,l=play[1];
    if(en<Math.max(Math.min(5,R.cap),Math.max(...p.hand.map(i=>C[i].cost)))&&p.hand.some(i=>C[i].cost>en&&!C[i].trick)){if(!(g.army[1-s][l].length&&!g.army[s][l].length)&&en<5&&r()<w.patience)return null}
    if(best<0&&en<6)return null;
    return play}
  act(g,s){if(g.t<this.next)return;const m=this.move(g,s);this.next=g.t+this.w.slow+Math.floor(this.r()*(this.w.vary+1));if(m){this.save=null;this.last=g.t;g.play(s,m[0],m[1],m[2])}}
}
function run(cards,rules,A,B,log){const g=new K.Match(cards,rules,A,B);if(log)g.log=[];const a=A.pilot||new Pilot(A.w,A.seed^0x5bd1),b=B.pilot||new Pilot(B.w,B.seed^0x5bd1);
  while(g.win===null){g.tick(Math.min(a.next,b.next));if(g.win!==null)break;
    if(g.t===a.next&&g.t===b.next&&(g.t&1)){b.act(g,1);a.act(g,0)}else{a.act(g,0);b.act(g,1)}}
  return g}
const API={STD,Pilot,run};if(typeof module!=='undefined')module.exports=API;else root.CombatPilot=API;
})(typeof window!=='undefined'?window:globalThis);
