/* Combat S engine. One rule set, used by both the simulations (Node) and the playable match (browser). Time unit: 100 ms. */
(function(root){
'use strict';
const HP=70, SEC=10, INF=1e9, AREA={all_enemies:1,all_enemies_all_open:1};
const RULES={ride:1200,start:5,cap:5,eMs:2800,eSteps:null,settle:1,trick:1,summon:1,slots:12,
  power:'spend',steps:[[20,2],[30,4],[40,8],[50,16]],   // by Energy spent; 'time' = [[tick,mult],...]; 'ramp' = {from,per,add}
  pw:'all',lossE:0,answer:1,open:0,land:0,landK:1,trickRide:0,trickHype:0,spill:'crew',reg:1800,end:3000,ot:0,rideLv:0,lvStep:3,heal19:1};
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(...a){let h=2166136261;for(const c of a.join('|')){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function compile(list){
  const out={};
  const one=c=>{const k={...c,life:Math.round(c.dur/100),trick:c.cat==='trick',perf:c.cat==='performer',cast:{},fx:(c.fx||[]).map(e=>({...e}))};
    k.huge=k.traits.includes('huge');k.sneak=k.traits.includes('sneak');k.slip=k.traits.includes('slipAway');k.immune=k.traits.includes('freezeImmune');k.raid=k.traits.includes('raider');
    for(const e of k.fx){if(e.unit)e.unit=one({n:-c.n,id:e.unit.id,name:e.unit.id,cat:'performer',cost:0,hp:e.unit.hp,atk:e.unit.attack,dur:e.unit.durationMs,count:1,traits:[],fx:[]});
      if(e.periodMs)e.step=Math.round(e.periodMs/100);if(e.durationMs)e.len=Math.round(e.durationMs/100);(k.cast[e.trigger]=k.cast[e.trigger]||[]).push(e)}
    k.target=k.trick&&k.cast.trick?k.cast.trick[0].target:null;k.chip=k.trick&&k.target!=='all_enemies_all_open'?(k.cast.trick||[]).reduce((a,e)=>a+(e.op==='damage'?e.amount:0),0)+(k.cast.zone||[]).reduce((a,e)=>a+(e.op==='damage'?e.amount*e.len/e.step:0),0):0;k.own=k.trick&&(k.cast.trick||[]).some(e=>e.op==='encore');if(k.own)k.target=null;k.aimed=!!k.target&&k.target!=='pull'&&!AREA[k.target];k.pulse=(k.cast.pulse||[null])[0];k.aura=(k.cast.aura||[null])[0];k.shield=(k.cast.static||[]).reduce((a,e)=>a+(e.op==='shield'?e.amount:0),0);return k};
  for(const c of list)out[c.id]=one(c);return out}
function pickTarget(us,key,src,locked){
  let best=null;
  if(key==='other_ally_performer_most_missing_hp'){for(const u of us)if(u.c.perf&&u!==src&&u.hp<u.max&&(!best||u.max-u.hp>best.max-best.hp))best=u;return best}
  const nh=key.endsWith('nonhuge_performer');
  for(const u of us){if(locked&&u.c.sneak||nh&&(!u.c.perf||u.c.huge))continue;
    if(key.startsWith('newest'))best=u;else if(key.startsWith('strongest')){if(!best||u.atk>best.atk)best=u}else return u}
  return best}
class Match{
  constructor(cards,rules,A,B){ // A,B: {deck:[ids], level|levels, seed}
    this.C=cards;this.R=rules;this.E=rules.eMs/100;this.t=0;this.uid=0;this.army=[[[],[],[]],[[],[],[]]];this.booked=[[0,0,0],[0,0,0]];this.open=[true,true,true];
    this.score=[0,0];this.pend=[];this.zones=[];this.next=INF;this.first=0;this.leader=-1;this.win=null;this.log=null;this.ab=null;this.peak=0;
    this.p=[A,B].map((d,s)=>{const r=rng(d.seed),h=d.deck.slice();for(let i=h.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[h[i],h[j]]=[h[j],h[i]]}
      const lv=d.deck.reduce((o,id,i)=>(o[id]=Array.isArray(d.level)?d.level[i]:d.level,o),{});
      return{hand:h.slice(0,4),q:h.slice(4),en:rules.start*this.E,spent:0,plays:0,tricks:0,leak:0,lv,avg:d.deck.reduce((a,id)=>a+lv[id],0)/d.deck.length,opens:0,answers:0}});
    const avg=(this.p[0].avg+this.p[1].avg)/2,f=()=>Math.round(rules.rideLv?rules.ride*HP*(HP+rules.rideLv*(avg-1))/(HP+rules.rideLv*14):rules.ride*HP);   // both players always get the same rides; `ride` is the level 15 figure
    this.max=[f(0),f(1)];this.hp=[0,1].map(s=>[0,1,2].map(()=>this.max[s]))}
  energy(s){return this.p[s].en/this.E}
  z(s,id){return HP+this.R.lvStep*(this.p[s].lv[id]-1)}
  mul(s){const R=this.R;let v=1;if(R.power==='spend'){for(const[a,m]of R.steps)if(this.p[s].spent>=a)v=m}
    else if(R.power==='time'){for(const[a,m]of R.steps)if(this.t>=a)v=m}
    else if(R.power==='ramp'){v=1+Math.max(0,Math.floor((this.t-R.ramp.from)/R.ramp.per)+1)*R.ramp.add;if(R.ramp.max)v=Math.min(v,R.ramp.max)}
    if(R.ot&&this.t>=R.reg)v*=1+R.ot*Math.floor((this.t-R.reg)/100+1);return v}
  mulr(s){return this.R.trickHype?this.mul(s):1}
  can(s,id,l){const c=this.C[id],p=this.p[s];if(this.win!==null||!p.hand.includes(id)||c.cost*this.E>p.en+1e-9||!this.open[l])return false;
    if(!c.trick)return this.army[s][l].length+this.booked[s][l]+c.count<=this.R.slots;
    if(c.own)return this.army[s][l].length>0;
    return !c.target||!!this.R.trickRide||!!this.targets(s,c,l).length}
  targets(s,c,l){const foe=this.army[1-s];if(!c.target)return[];if(c.target==='pull'){let b=null;for(let k=0;k<3;k++)if(k!==l&&this.open[k])for(const u of foe[k])if(!u.c.huge&&!u.c.sneak&&(!b||u.atk>b.atk))b=u;b=b||pickTarget(foe[l],'strongest_act',null,true);return b?[b]:[]}
    if(c.target==='all_enemies_all_open')return[0,1,2].flatMap(k=>this.open[k]?foe[k]:[]);
    if(AREA[c.target])return foe[l];const u=pickTarget(foe[l],c.target,null,true);return u?[u]:[]}
  play(s,id,l,aim){ // aim: optional unit for a single-target Trick
    const c=this.C[id],p=this.p[s];let lock=null;
    if(c.target==='pull')lock=this.targets(s,c,l)[0]||null;else if(c.trick&&c.target&&!AREA[c.target]){lock=aim&&aim.live&&aim.s!==s&&aim.l===l&&!aim.c.sneak&&!(c.target.endsWith('nonhuge_performer')&&(!aim.c.perf||aim.c.huge))?aim:pickTarget(this.army[1-s][l],c.target,null,true)}
    p.hand.splice(p.hand.indexOf(id),1);p.q.push(id);p.en-=c.cost*this.E;p.spent+=c.cost;p.plays++;if(c.trick)p.tricks++;
    else{if(this.army[1-s][l].length)p.answers++;else p.opens++;this.booked[s][l]+=c.count}
    // fighters land on the beat of the music, 0.8 to 1.2 s after the card
    const b=this.R.beat,t=c.trick||!b?this.t+(c.trick?this.R.trick:this.R.settle):Math.ceil((this.t+this.R.settle-2)/b)*b;this.book({t,s,c,l,lock,z:this.z(s,id),draw:true});
    if(this.log)this.log.push({t:this.t,k:'play',s,id,l,lock:lock&&lock.id,due:t})}
  book(e){let i=this.pend.length;while(i>0&&this.pend[i-1].t>e.t)i--;this.pend.splice(i,0,e);if(e.t<this.next)this.next=e.t}
  summon(u,c){if(this.army[u.s][u.l].length+this.booked[u.s][u.l]>=this.R.slots)return;this.booked[u.s][u.l]++;this.book({t:this.t+this.R.summon,s:u.s,c,l:u.l,lock:null,z:u.z,draw:false})}
  unit(c,s,l,z,g){const hp=Math.round(c.hp*z);return{id:++this.uid,c,s,l,z,hp,max:hp,atk:Math.round(c.atk*z),sh:Math.round(c.shield*z),out:-1,start:this.t,end:this.R.stay?INF:this.t+c.life,pulse:c.pulse?this.t+c.pulse.step:INF,fz:0,st:0,slip:c.slip,live:true,g,d:0}}
  dmg(u,n,why){if(!u.live)return;if(!u.d)this.hit.push(u);u.d+=n;if(this.log)this.log.push({t:this.t,k:'dmg',u:u.id,s:u.s,l:u.l,n,why})}
  strike(s,l,n,why){ // hits the front rival, or the ride when nobody stands there
    const foe=this.army[1-s][l],sp=this.R.spill;
    if(this.R.pw==='ride'){if(!foe.length&&!(why==='trick'&&!this.R.trickHype))n*=this.mul(s)}else if(!(this.ab==='entrance'||this.ab==='pulse'||this.ab==='finale'))n*=this.mul(s);
    if(!foe.length){this.hp[1-s][l]-=n;if(this.log)this.log.push({t:this.t,k:'ride',s:1-s,l,n,why});return}
    if(this.ab||sp==='none'||sp==='crew'&&foe[0].c.count<2){this.dmg(foe[0],n,why);return}
    const f=foe[0];for(const u of foe){if(n<=0||sp==='crew'&&u.g!==f.g)break;const d=Math.min(n,u.hp+u.sh-(u.used||0));if(d>0){u.used=(u.used||0)+d;this.usedList.push(u);this.dmg(u,d,why);n-=d}}}
  effect(e,s,l,z,src,lock){const us=this.army[s][l],foe=this.army[1-s][l],A=Math.round(e.amount*z),R=this.R,tr=e.trigger==='trick'||e.trigger==='zone';this.ab=e.trigger;
    switch(e.op){
      case'damage':if(e.target==='front_or_ride'){if(e.condition==='no_enemy_act'&&foe.length||e.condition==='no_other_ally_act'&&us.length>1)break;this.strike(s,l,A,e.trigger)}
        else if(tr&&R.trickRide&&!foe.length&&!lock){if(e.target!=='all_enemies_all_open'||R.parade)this.strike(s,l,A,'trick')}else if(AREA[e.target]){for(const u of foe)this.dmg(u,A,e.trigger)}else if(lock)this.dmg(lock,A,'trick');break;
      case'shower':for(const u of us)u.hp=Math.min(u.max,u.hp+(e.heal!==undefined?Math.round(e.heal*z):A));for(const u of foe)this.dmg(u,A,'trick');break;
      case'encore':for(const u of us){u.hp=Math.min(u.max,u.hp+A);if(!this.R.stay)u.end=Math.max(u.end,Math.min(u.end+e.len,this.t+u.c.life));if(this.log)this.log.push({t:this.t,k:'heal',u:u.id})}break;
      case'push':lock=lock||(e.trigger==='trick'?null:foe[0]);if(lock)this.moves.push([lock,-1]);break;
      case'pull':if(lock)this.moves.push([lock,l]);break;
      case'freeze':case'startle':if(AREA[e.target])for(const u of foe)this.status(u,e);else{const u=lock||pickTarget(foe,e.target);if(u)this.status(u,e)}break;
      case'heal':if(e.target==='friends'){for(const u of us)if(u.hp<u.max){u.hp=Math.min(u.max,u.hp+A);if(this.log)this.log.push({t:this.t,k:'heal',u:u.id})}}else if(e.target==='all_allied_performers'){for(const u of us)if(u.c.perf)u.hp=Math.min(u.max,u.hp+A)}else{const u=pickTarget(us,e.target,src);if(u)u.hp=Math.min(u.max,u.hp+A)}break;
      case'spawn':case'rebirth':this.summon(src,e.unit);break;
      case'crescendo':src.atk=Math.min(Math.round(e.cap*z),src.atk+A);if(this.log)this.log.push({t:this.t,k:'grow',u:src.id});break}
    this.ab=null}
  room(s,l){return this.R.slots-this.army[s][l].length-this.booked[s][l]}
  dest(u){let k=-1;for(let q=0;q<3;q++)if(q!==u.l&&this.open[q]&&this.room(u.s,q)>0&&(k<0||this.army[u.s][q].length<this.army[u.s][k].length))k=q;return k}   // where a shove sends a fighter: the other open stage with the fewest of its friends
  shift(u,k){const a=this.army[u.s];a[u.l]=a[u.l].filter(x=>x!==u);u.l=k;a[k].push(u);if(this.log)this.log.push({t:this.t,k:'move',u:u.id,s:u.s,l:k})}
  status(u,e){const until=this.t+e.len;if(e.op==='freeze'){if(!u.c.immune)u.fz=Math.max(u.fz,until)}else{u.st=Math.max(u.st,until);if(!this.R.plain&&u.c.pulse&&u.c.pulse.op==='crescendo'){u.atk=u.c.atk*u.z;u.pulse=u.st+u.c.pulse.step}}
    if(this.log)this.log.push({t:this.t,k:e.op,u:u.id})}
  resolve(){const t=this.t,R=this.R;this.next=INF;this.hit=[];this.usedList=[];this.moves=[];
    // arrivals and Tricks
    if(this.pend.length&&this.pend[0].t<=t){
      const empty=[[0,0,0],[0,0,0]];for(let s=0;s<2;s++)for(let l=0;l<3;l++)empty[s][l]=this.army[s][l].length?0:this.army[1-s][l].length?1:2;
      const due=[],first=[];
      while(this.pend.length&&this.pend[0].t<=t){const e=this.pend.shift(),{s,c,l,z}=e;
        if(e.draw){const p=this.p[s];if(p.q.length)p.hand.push(p.q.shift())}
        if(!c.trick)this.booked[s][l]-=c.count;
        if(!this.open[l]&&c.target!=='all_enemies_all_open'){if(this.log&&e.draw)this.log.push({t,k:'late',s,l,id:c.id});continue}
        if(!c.trick){let lead=null;const g=++this.uid;for(let i=0;i<c.count;i++){const u=this.unit(c,s,l,z,g);u.i=i;this.army[s][l].push(u);lead=lead||u;if(c.cast.entrance)due.push([e,u]);if(this.log)this.log.push({t,k:'in',u:u.id,s,l})}
          if(e.draw&&empty[s][l]){first.push([lead,empty[s][l]]);if(empty[s][l]===1)empty[s][l]=0;else empty[s][l]=0}}
        else due.push([e,null])}
      for(const[e,u]of due){const{s,c,l,z}=e;let lock=e.lock;
        if(R.trickRide&&c.trick&&c.target&&!lock&&!AREA[c.target]&&this.army[1-s][l].length)lock=pickTarget(this.army[1-s][l],c.target,null,true);
        if(lock&&(!lock.live||lock.slip)){if(lock.live)lock.slip=false;if(this.log)this.log.push({t,k:'miss',s,l,id:c.id,slip:lock.live});continue}
        if(!R.trickRide&&AREA[c.target]&&![0,1,2].some(k=>(c.target==='all_enemies_all_open'?this.open[k]:k===l)&&this.army[1-s][k].length)){if(this.log)this.log.push({t,k:'miss',s,l,id:c.id});continue}
        if(c.cast.zone){const old=this.zones.findIndex(q=>q.s===s&&q.l===l&&q.c===c);if(old>=0){const q=this.zones[old],a=t-q.t;if(q.e.op==='damage'&&a>0&&a<=q.e.len&&a%q.e.step===0)this.effect(q.e,s,l,q.z);this.zones.splice(old,1)}
          this.zones.push({s,l,c,t,e:c.cast.zone[0],z});if(this.log)this.log.push({t,k:'zone',s,l,id:c.id});continue}
        for(const fx of c.cast[c.trick?'trick':'entrance'])if(fx.target==='all_enemies_all_open'){for(let k=0;k<3;k++)if(this.open[k])this.effect(fx,s,k,z,u,lock)}else this.effect(fx,s,l,z,u,lock);
        if(this.log&&c.trick)this.log.push({t,k:'cast',s,l,id:c.id,lock:lock&&lock.id})}
      for(const[u,k]of first){if(!this.open[u.l])continue;const v=k===1?R.answer:R.open;if(v)this.strike(u.s,u.l,u.c.atk*u.z*v,k===1?'answer':'open')}}
    // zones
    const amp=[[0,0,0],[0,0,0]];
    if(this.zones.length)this.zones=this.zones.filter(q=>{const a=t-q.t;if(!this.open[q.l]||a>q.e.len)return false;
      if(q.e.op==='amp'){if(a<q.e.len)amp[q.s][q.l]=q.e.pct?-q.e.pct:Math.max(amp[q.s][q.l],q.e.amount*q.z)}else if(a&&a%q.e.step===0)this.effect(q.e,q.s,q.l,q.z);
      if(a>=q.e.len)return false;if(q.e.op!=='amp')this.next=Math.min(this.next,t+q.e.step-a%q.e.step);return true});
    // a fighter that this moment's Tricks and landings knock out neither moves nor hits any more
    for(const u of this.hit)if(u.d>=u.hp+u.sh)u.out=t;
    for(const[u,to]of this.moves){if(!u.live||u.out===t)continue;const k=to<0?this.dest(u):to;if(k>=0&&k!==u.l&&this.open[k]&&this.room(u.s,k)>0)this.shift(u,k)}
    // timed abilities
    for(let l=0;l<3;l++)if(this.open[l])for(let s=0;s<2;s++){const ar=this.army[s][l];if(ar.length>this.peak)this.peak=ar.length;for(const u of ar.slice())if(t===u.pulse){const e=u.c.pulse;u.pulse+=e.step;if(t>=u.fz&&u.out!==t&&!(this.R.plain&&t<u.st))this.effect(e,s,l,u.z,u)}}
    // normal hits: a fighter gets ready for `warm` ticks after landing, then hits once a second
    const W0=R.warm||0;
    for(let l=0;l<3;l++)if(this.open[l])for(let s=0;s<2;s++){const us=this.army[s][l];if(!us.length)continue;
      let bonus=null;const add=(src,amt)=>{if(amt<0){bonus=bonus||new Map();for(const u of us)if(u!==src)bonus.set(u,R.boostAdd?(bonus.get(u)||0)+Math.round(-amt*u.atk):Math.max(bonus.get(u)||0,Math.round(-amt*u.atk)));return}const o=us.filter(u=>u.c.perf&&u!==src).sort((a,b)=>b.atk-a.atk);bonus=bonus||new Map();for(let i=0;i<3&&i<o.length;i++)bonus.set(o[i],Math.max(bonus.get(o[i])||0,amt))};
      for(const u of us)if(u.c.aura&&t>=u.fz&&t>=u.st&&u.out!==t)add(u,u.c.aura.pct?-u.c.aura.pct:u.c.aura.amount*u.z);if(amp[s][l])add(null,amp[s][l]);
      let n=0,raid=0;const foe=this.army[1-s][l],m0=this.log?this.log.length:0;for(const u of us){const a=t-u.start;if((a||R.land)&&a>=W0&&(a-W0)%SEC===0&&t>=u.fz&&t>=u.st&&u.out!==t){let h=u.atk+(bonus?bonus.get(u)||0:0);if(!a&&this.army[1-s][l].length)h*=R.landK;if(u.c.raid)raid+=h;else n+=h;if(this.log&&h)this.log.push({t,k:'swing',u:u.id,s,l,n:h,to:u.c.raid||!foe.length?0:foe[0].id,ride:u.c.raid||!foe.length})}
        if(t<u.end)this.next=Math.min(this.next,a<W0?u.start+W0:t+SEC-(a-W0)%SEC,u.pulse,u.end)}
      if(raid){const d=raid*this.mul(s);this.hp[1-s][l]-=d;if(this.log)this.log.push({t,k:'ride',s:1-s,l,n:d,why:'raid'})}
      // what each hit was really worth, for the star of the match: ride hits with their multiplier, nothing beyond a rival's last health
      if(this.log&&(n||raid)){const k=foe.length&&n?Math.min(1,Math.max(0,foe[0].hp+foe[0].sh-foe[0].d)/n):0;for(let i=m0;i<this.log.length;i++){const e=this.log[i];if(e.k==='swing')e.eff=e.ride?e.n*this.mul(s):Math.round(e.n*k)}}
      if(n)this.strike(s,l,n,'hit')}
    // damage, closures, exits
    for(let guard=0;guard<99;guard++){
      for(const u of this.hit){const d=u.d;u.hp-=Math.max(0,d-u.sh);u.sh=Math.max(0,u.sh-d);u.d=0}for(const u of this.usedList)u.used=0;this.hit=[];this.usedList=[];
      const fin=[];
      for(let l=0;l<3;l++){if(!this.open[l])continue;const a=this.hp[0][l]<=0,b=this.hp[1][l]<=0;
        if(a&&b){this.open[l]=false;this.hp[0][l]=this.hp[1][l]=0;this.score[0]++;this.score[1]++;if(!this.first)this.first=t;if(this.log)this.log.push({t,k:'close',w:2,l});this.army[0][l].concat(this.army[1][l]).forEach(u=>u.live=false);this.army[0][l]=[];this.army[1][l]=[];continue}
        else if(a||b){const w=a?1:0;this.open[l]=false;this.hp[a?0:1][l]=0;this.score[w]++;if(R.lossE&&!this.first)this.p[1-w].en=Math.min(R.cap*this.E,this.p[1-w].en+R.lossE*this.E);if(!this.first)this.first=t;if(this.log)this.log.push({t,k:'close',w,l});this.army[0][l].concat(this.army[1][l]).forEach(u=>u.live=false);this.army[0][l]=[];this.army[1][l]=[];continue}
        for(let s=0;s<2;s++){const ar=this.army[s][l];let gone=false;for(const u of ar)if(u.hp<=0||t>=u.end){u.live=false;gone=true;if(u.c.cast.finale)fin.push(u);if(this.log)this.log.push({t,k:'out',u:u.id,s,l,ko:u.hp<=0})}if(gone)this.army[s][l]=ar.filter(u=>u.live)}}
      if(!fin.length)break;fin.sort((a,b)=>a.id-b.id);for(const u of fin)for(const e of u.c.cast.finale)this.effect(e,u.s,u.l,u.z,u)}
    if(this.first===t&&this.score[0]!==this.score[1])this.leader=this.score[1]>this.score[0]?1:0;
    if(this.pend.length)this.next=Math.min(this.next,this.pend[0].t)}
  tick(to){ // advance to time `to`, resolving everything due on the way
    while(this.win===null&&this.t<to){const R=this.R;let n=Math.min(to,this.next);
      for(const b of [R.reg,R.end])if(this.t<b&&b<n)n=b;
      let dt=0,m=1;if(R.eSteps){for(const[a,k]of R.eSteps)if(this.t>=a)m=k;for(const[a]of R.eSteps)if(this.t<a&&a<n)n=a}dt=(n-this.t)*m;
      for(const p of this.p){p.en+=dt;const c=R.cap*this.E;if(p.en>c){p.leak+=p.en-c;p.en=c}}
      this.t=n;if(n>=this.next)this.resolve();this.judge()}}
  judge(){const[x,y]=this.score,t=this.t,R=this.R;if(this.win!==null)return;if(x>=2||y>=2||t>=R.reg&&x!==y){this.win=x>y?0:x<y?1:-1;this.why=Math.max(x,y)>=2?'two':t<=R.reg?'horn':'golden';return}
    if(t>=R.end){const f=s=>[0,1,2].reduce((v,l)=>v+(this.open[l]?this.hp[s][l]:0),0),d=f(0)-f(1);this.win=d>0?0:d<0?1:-1;this.why='limit'}}
}
const API={HP,SEC,INF,RULES,rng,hash,compile,pickTarget,Match,AREA};
if(typeof module!=='undefined')module.exports=API;else root.CombatS=API;
})(typeof window!=='undefined'?window:globalThis);
