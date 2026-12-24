/* The playable match. The rules live in core.js; this file only draws them and takes your moves. */
{
const $=i=>document.getElementById(i),K=window.CombatS,P=window.CombatPilot,X=window.CardText;
const W=390,H=844,LX=[68.4,195,321.6],LW=121,TOP=56,BOT=716,MID=386,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const LIST=window.CARDS,C=K.compile(LIST),RULES={...K.RULES,...window.RULE_SET},LEVEL=9,ZL=K.HP+RULES.lvStep*(LEVEL-1);
const slug=id=>id.replace(/_/g,'-'),thumb=c=>`c/c${String(c.n).padStart(2,'0')}.webp`;
const DECKS={
 starter:['Starter','rocket_rabbit bruno_the_bear beach_ball_crew confetti_kid sir_slothington balloon_vendor spotlight_flick popcorn_blast'],
 rush:['Quick feet','squeaky_mouse rocket_rabbit ferret_duo mailman_sprint ninja_lemur cannonball_coyote startle_horn spotlight_flick'],
 heavy:['Big ones','sir_slothington rollercoaster_rex hype_dragon bruno_the_bear squeaky_mouse freeze_pop water_balloon snack_cart'],
 control:['Cool heads','piano_llama strongman_otter shadow_raccoon peacock_prince big_splash water_balloon carousel blizzard'],
 swarm:['Many feet','beach_ball_crew parade_float drumline_ducks firefly_swarm pretzel_pigeons bounce_house balloon_vendor water_balloon'],
 support:['Good friends','balloon_vendor spotlight_flick lifeguard_capybara peacock_prince bruno_the_bear piano_llama encore_flowers water_balloon'],
 finale:['Last acts','confetti_kid phoenix_chick ghost_conductor fireworks_tower hype_train grand_parade water_balloon snowball_toss'],
 circus:['Main tent','shove magnet_beam bulldozer_beetle kraken_tank slippery_seal marching_mammoth squeaky_mouse piano_llama']};
const FOES={easy:['Easy',{...P.STD,noise:1.2,stray:.15,gap:7,first:5}],fair:['Fair',{...P.STD,noise:.6,gap:2,first:2}],strong:['Strong',null]};
const pics={},img=(k,src)=>pics[k]||(pics[k]=new Promise(ok=>{const i=new Image();i.onload=()=>{pics[k]=i;ok(i)};i.onerror=()=>ok(null);i.src=src}));
const pic=k=>pics[k]instanceof Image?pics[k]:null;
let atlas=null;const cv=$('board'),cx=cv.getContext('2d');let scale=1,dpr=1;
function fit(){const r=$('fit').getBoundingClientRect();scale=Math.min(r.width/W,Math.max(420,innerHeight-($('fit').dataset.pad|0))/H,1.12);$('game').style.transform=`scale(${scale})`;$('fit').style.height=H*scale+'px';$('game').style.left=(r.width-W*scale)/2+'px';dpr=Math.min(2.5,(devicePixelRatio||1)*scale);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
addEventListener('resize',fit);
// ---- sound
let ac=null,mute=false;const snd={};const AU=['land','trick','close','crowd','horn','win','lose','bad'];
function wake(){if(ac||mute)return;try{ac=new(window.AudioContext||window.webkitAudioContext)();for(const k of AU)fetch(`s/${k}.mp3`).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(b=>snd[k]=b).catch(()=>{})}catch(e){ac=null}}
function play(k,v=.5){if(!ac||mute||!snd[k])return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=snd[k];g.gain.value=v;s.connect(g).connect(ac.destination);s.start()}
// ---- match state
let g=null,foe=null,me=null,worker=null,running=false,paused=false,acc=0,last=0,U=new Map(),ghosts=[],fx=[],floats=[],shake=[[0,0,0],[0,0,0]],hurt=[[0,0,0],[0,0,0]],closed=[null,null,null],sel=null,drag=null,plays=[],ask=0,busy=false,nextAsk=0,hype=1,banner=null,opts={deck:'starter',foe:'fair'},auto=false,aimU=null,late=0,shownHp=[[0,0,0],[0,0,0]];
const keyOf=u=>{const c=u.c,s=slug(c.id);if(s==='bouncer'||s==='marcher')return'unit-'+s;if(s==='phoenix-reborn')return'phoenix-chick';if(c.count>1){let n=1;while(atlas[`crew-${s}-${n+1}`])n++;return`crew-${s}-${(u.i||0)%n+1}`}return s};
const keysOfCard=c=>{const s=slug(c.id);const o=c.trick?[]:c.count>1?Object.keys(atlas).filter(k=>k.startsWith(`crew-${s}-`)):[s];for(const e of c.fx)if(e.unit)o.push(e.unit.id==='phoenix_reborn'?'phoenix-chick':'unit-'+e.unit.id);return o};
async function start(){
  wake();$('menu').hidden=true;$('end').hidden=true;$('wait').hidden=false;atlas=atlas||await fetch('a/atlas.json').then(r=>r.json());
  const seed=Math.floor(Math.random()*1e9),A=DECKS[opts.deck][1].split(' '),names=Object.keys(DECKS),B=DECKS[names[Math.floor(Math.random()*names.length)]][1].split(' ');
  const need=[...new Set([...A,...B].flatMap(id=>keysOfCard(C[id])))];
  await Promise.all([img('board','b/board.webp'),...[0,1,2].map(i=>img('ride'+i,`b/ride${i}.webp`)),img('db','b/drape-blue.webp'),img('dr','b/drape-red.webp'),...need.map(k=>img(k,`a/${k}.webp`))]);
  g=new K.Match(C,RULES,{deck:A,level:LEVEL,seed},{deck:B,level:LEVEL,seed:seed+1});g.log=[];U=new Map();ghosts=[];fx=[];floats=[];closed=[null,null,null];hurt=[[0,0,0],[0,0,0]];shownHp=g.hp.map(a=>a.slice());sel=null;drag=null;plays=[];busy=false;ask=0;nextAsk=6;hype=1;acc=0;banner=null;
  if(worker){worker.terminate();worker=null}foe=null;
  if(FOES[opts.foe][1])foe=new P.Pilot(FOES[opts.foe][1],seed+7);else{try{worker=new Worker('worker.js');worker.onmessage=({data:d})=>{busy=false;if(d.n!==ask||!g||g.win!==null)return;if(d.move&&g.can(1,d.move[0],d.move[1])){put(1,d.move[0],d.move[1]);nextAsk=g.t+9}else nextAsk=g.t+14};worker.onerror=()=>{worker=null;foe=new P.Pilot(P.STD,seed+7)};worker.postMessage({init:{cards:LIST,rules:RULES,A:{deck:A,level:LEVEL,seed},B:{deck:B,level:LEVEL,seed:seed+1},seed:seed+9}})}catch(e){foe=new P.Pilot(P.STD,seed+7)}}
  me=auto?new P.Pilot({...P.STD,noise:.4,urg:1.2,gap:1.5},seed+3):null;
  $('wait').hidden=true;running=true;paused=false;last=performance.now();$('pause').textContent='Pause';hand();hud(true);tip();requestAnimationFrame(frame)}
function put(s,id,l,u){if(!g.can(s,id,l))return false;plays.push({t:g.t,s,id,l,aim:u?u.id:0});g.play(s,id,l,u);return true}
function step(){g.tick(g.t+1);if(foe){if(g.win===null&&g.t>=foe.next){const h=g.p[1].plays;foe.act(g,1)}}else if(worker&&!busy&&g.win===null&&g.t>=nextAsk&&g.energy(1)>=1){busy=true;worker.postMessage({n:++ask,t:g.t,side:1,plays:plays.splice(0)})}
  if(me&&g.win===null&&g.t>=me.next){const h=g.p[0].hand.join();me.act(g,0);if(g.p[0].hand.join()!==h)hand()}}
// ---- where a fighter stands: the front one near the middle, the rest behind in pairs; with no rival in the way they walk up to the ride
function spot(s,l,i,clear){const row=i?1+((i-1)>>1):0,side=i?(i&1?-1:1)*26:0;return s?[LX[l]+side,(clear?MID+96:MID-12)-row*52]:[LX[l]+side,(clear?MID-70:MID+92)+row*52]}
function events(){for(const e of g.log){const u=e.u&&U.get(e.u);
    if(e.k==='in'){const o=g.army.flat(2).find(x=>x.id===e.u)||null;const army=g.army[e.s][e.l],i=Math.max(0,army.findIndex(x=>x.id===e.u)),[x,y]=spot(e.s,e.l,i,!g.army[1-e.s][e.l].length);U.set(e.u,{x,y,s:e.s,l:e.l,o,key:o?keyOf(o):null,clip:'idle',ct:0,at:performance.now(),land:performance.now(),bob:Math.random()*9});play('land',e.s?.18:.32);fx.push({k:'ring',x,y,s:e.s,t:performance.now(),d:420})}
    else if(e.k==='swing'&&u){u.clip='hit';u.ct=performance.now();const t=g.army[1-e.s][e.l][0],q=t&&U.get(t.id);fx.push({k:'star',a:[u.x,u.y-28],b:q?[q.x,q.y-26]:[LX[e.l],e.s?655:118],s:e.s,t:performance.now()+90,d:190})}
    else if(e.k==='dmg'&&u){u.hurt=performance.now();if(e.why!=='hit'){u.clip='ouch';u.ct=performance.now();if(e.n>=ZL*4)floats.push({x:u.x,y:u.y-58,t:performance.now(),d:850,text:'-'+Math.round(e.n/7),c:'#fff'})}if(e.why==='answer'||e.why==='open')floats.push({x:LX[e.l],y:MID+(e.s?-64:64),t:performance.now(),d:1100,text:e.why==='open'?'Big opening ×3':'Step in ×2',c:'#ffe08a',big:1})}
    else if(e.k==='ride'){shake[e.s][e.l]=performance.now();hurt[e.s][e.l]+=e.n;if(e.why==='open')floats.push({x:LX[e.l],y:MID+(e.s?64:-64),t:performance.now(),d:1200,text:'Big opening ×3',c:'#ffe08a',big:1})}
    else if(e.k==='move'&&u){u.l=e.l;floats.push({x:LX[e.l],y:e.s?MID-110:MID+30,t:performance.now(),d:900,text:'Moved!',c:'#ffe08a'})}
    else if(e.k==='freeze'&&u)u.ice=performance.now();
    else if(e.k==='cast'){const c=C[e.id],q=e.lock&&U.get(e.lock),ys=!!e.s!==!!c.own?MID+90:MID-90;fx.push({k:'burst',x:q?q.x:LX[e.l],y:q?q.y-28:ys,r:q?34:62,c:c.fx[0].op==='freeze'?'#9fe4ff':c.own?'#ffb3d1':'#ffd257',t:performance.now(),d:480});floats.push({x:LX[e.l],y:(q?q.y:ys)-66,t:performance.now(),d:1000,text:c.name,c:e.s?'#ffb1b8':'#bfe0ff'});play('trick',.5)}
    else if(e.k==='zone')floats.push({x:LX[e.l],y:e.s?MID+70:MID-70,t:performance.now(),d:1100,text:C[e.id].name,c:e.s?'#ffb1b8':'#bfe0ff'});
    else if(e.k==='miss')floats.push({x:LX[e.l],y:MID-70,t:performance.now(),d:900,text:e.slip?'Slipped away':'Missed',c:'#fff'});
    else if(e.k==='out'&&u){u.dead=performance.now();u.ko=e.ko;ghosts.push(u);U.delete(e.u)}
    else if(e.k==='close'){closed[e.l]={w:e.w,t:performance.now()};play('close',.6);play('crowd',.35);for(const[id,q]of U)if(q.l===e.l)U.delete(id);const own=g.score[0]+g.score[1]===1;if(own&&RULES.lossE)floats.push(e.w===0?{x:195,y:80,t:performance.now(),d:1600,text:`Rival gets +${RULES.lossE} Energy`,c:'#ffb1b8'}:{x:195,y:700,t:performance.now(),d:1800,text:`You get +${RULES.lossE} Energy`,c:'#e2b8ff',big:1})}
  }g.log.length=0}
function frame(now){if(!running)return;requestAnimationFrame(frame);let dt=Math.min(250,now-last);last=now;if(!paused){acc+=dt;let n=0;while(acc>=100&&g.win===null&&n<4){acc-=100;n++;const h0=g.p[0].hand.length;step();events();if(g.p[0].hand.length!==h0)hand()}}
  const m=g.mul(0);if(m!==hype){hype=m;banner={t:now,a:`Hype ×${m}`,b:m===2?'Every hit on a ride now counts double':`Every hit on a ride now counts ${m} times`};play('horn',.4)}
  draw(now);hud();if(g.win!==null&&running){running=false;setTimeout(over,1300);const go=t=>{if(!$('end').hidden)return;draw(t);if($('end').hidden)requestAnimationFrame(go)};requestAnimationFrame(go)}}
// ---- drawing
function sprite(key,clip,i,x,y,h,al=1){const a=atlas[key],p=pic(key);if(!a||!p)return;const ids=a.c[clip]||a.c.idle,f=a.f[ids[Math.max(0,Math.min(ids.length-1,i))]],k=h/102;cx.globalAlpha=al;cx.drawImage(p,f[0],f[1],f[2],f[3],x+f[4]*k,y+f[5]*k,f[2]*k,f[3]*k);cx.globalAlpha=1}
const tall=c=>c.huge?90:c.cat==='attraction'?84:c.n<0?48:c.count>1?56:74;
function bar(x,y,w,h,f,col,ghost){cx.fillStyle='#1a1030';rr(x-w/2-1.5,y-1.5,w+3,h+3,h/2+1.5);cx.fill();if(ghost>f){cx.fillStyle='#fff6';rr(x-w/2,y,Math.max(h,w*ghost),h,h/2);cx.fill()}if(f>0){cx.fillStyle=col;rr(x-w/2,y,Math.max(h*.9,w*f),h,h/2);cx.fill()}}
function rr(x,y,w,h,r){cx.beginPath();cx.roundRect?cx.roundRect(x,y,w,h,r):cx.rect(x,y,w,h)}
function star(x,y,r,rot){cx.beginPath();for(let i=0;i<10;i++){const a=rot+i*Math.PI/5,q=i&1?r*.45:r;cx.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}cx.closePath();cx.fill()}
function label(t,x,y,size,col,al=1){cx.globalAlpha=al;cx.font=`800 ${size}px "Baloo 2",system-ui,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';cx.lineWidth=size/4.5;cx.strokeStyle='#1a1030cc';cx.strokeText(t,x,y);cx.fillStyle=col;cx.fillText(t,x,y);cx.globalAlpha=1}
function draw(now){cx.setTransform(dpr,0,0,dpr,0,0);const b=pic('board');if(b)cx.drawImage(b,0,0,W,H);else{cx.fillStyle='#24123f';cx.fillRect(0,0,W,H)}
  const hot=drag&&drag.moved?drag:sel?{id:sel,lane:null}:null;
  for(let l=0;l<3;l++){const x=LX[l]-LW/2+9,w=LW-18;let q=cx.createLinearGradient(0,TOP,0,MID);q.addColorStop(0,'#e0304e99');q.addColorStop(1,'#e0304e18');cx.fillStyle=q;rr(x,TOP+9,w,MID-TOP-9,[44,44,0,0]);cx.fill();q=cx.createLinearGradient(0,MID,0,BOT);q.addColorStop(0,'#2f7bff18');q.addColorStop(1,'#2f7bffa0');cx.fillStyle=q;rr(x,MID,w,BOT-MID-9,[0,0,44,44]);cx.fill();cx.fillStyle='#ffe9b0';cx.globalAlpha=.75;cx.fillRect(x,MID-1,w,2);cx.globalAlpha=1;
    if(hot&&!closed[l]){const ok=g.can(0,hot.id,l),on=hot.lane===l;cx.globalAlpha=on?.4:.14;cx.fillStyle=ok?'#fff3b8':'#000';cx.fillRect(x,TOP+20,w,BOT-TOP-40);cx.globalAlpha=1;if(on){const c=C[hot.id],why=ok?null:g.energy(0)<c.cost?'Not enough Energy':c.own?'No fighter here':c.trick?'No rival here':'Stage is full';if(why)label(why,LX[l],MID,13,'#fff')}}}
  // rides
  for(let s=0;s<2;s++)for(let l=0;l<3;l++){if(closed[l])continue;const f=g.hp[s][l]/g.max[s];shownHp[s][l]+=(g.hp[s][l]-shownHp[s][l])*.12;const sh=now-shake[s][l]<260&&!still?Math.sin(now/18)*2.2:0,p=pic('ride'+l),y=s?148:690;if(p){const h=68,w=p.width/p.height*h;cx.drawImage(p,LX[l]-w/2+sh,y-h,w,h)}
    const by=s?152:606;bar(LX[l],by,90,15,f,f<.3?'#ff9b2f':s?'#ef3f5c':'#3a86ff',shownHp[s][l]/g.max[s]);label(Math.max(0,Math.round(g.hp[s][l]/7)).toLocaleString('en'),LX[l],by+8.5,13,'#fff');
    if(hurt[s][l]&&now-(hurt.t||0)>0){if(!hurt.w)hurt.w={};const k=s*3+l;if(now-(hurt.w[k]||0)>700){hurt.w[k]=now;floats.push({x:LX[l]+(Math.random()*30-15),y:s?178:590,t:now,d:900,text:'-'+Math.round(hurt[s][l]/7),c:s?'#ffe08a':'#ff9aa5',big:hurt[s][l]>ZL*60});hurt[s][l]=0}}}
  // zones
  for(const z of g.zones)if(!closed[z.l]){const amp=z.e.op==='amp',side=amp?z.s:1-z.s,y0=side?170:MID;cx.globalAlpha=.2+.06*Math.sin(now/250);cx.fillStyle=amp?'#ffd257':'#8fd05a';cx.fillRect(LX[z.l]-50,y0,100,side?MID-170:215);cx.globalAlpha=1}
  // arriving fighters: a clear outline of who lands where, and a ring that closes as they land
  for(const e of g.pend){if(e.c.trick||closed[e.l])continue;const n=g.army[e.s][e.l].length,left=(e.t-g.t-acc/100)/10;for(let i=0;i<e.c.count;i++){const[x,y]=spot(e.s,e.l,n+i,!g.army[1-e.s][e.l].length),k=keyOf({c:e.c,i});cx.strokeStyle=e.s?'#ff7686':'#7db4ff';cx.lineWidth=2.5;cx.beginPath();cx.ellipse(x,y,24,8,0,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0,Math.min(1,1-left)));cx.stroke();sprite(k,'idle',0,x,y,tall(e.c),.35+.2*Math.sin(now/130))}}
  // fighters
  const order=[];for(let s=0;s<2;s++)for(let l=0;l<3;l++)g.army[s][l].forEach((u,i)=>{const r=U.get(u.id);if(!r)return;const[x,y]=spot(s,l,i,!g.army[1-s][l].length),k=still?1:.14;r.x+=(x-r.x)*k;r.y+=(y-r.y)*k;r.o=u;r.front=!i;order.push(r)});
  order.sort((a,b)=>a.y-b.y);
  for(let i=ghosts.length-1;i>=0;i--){const r=ghosts[i],t=(now-r.dead)/460;if(t>=1||closed[r.l]){ghosts.splice(i,1);continue}if(r.o)sprite(r.key,r.ko?'ko':'idle',Math.floor(t*4),r.x,r.y+(r.ko?0:-10*t),tall(r.o.c),1-t)}
  const aims=hot&&C[hot.id].trick?(aimU&&hot.lane!==null?[aimU]:hot.lane!==null&&!closed[hot.lane]?g.targets(0,C[hot.id],hot.lane):[]):[];
  const outs=[];for(const r of order){const u=r.o,c=u.c,h=tall(c);const t=now-r.ct;let clip='idle',i=Math.floor((now/1000+r.bob)*8)%8,dy=0;const ice=g.t<u.fz,stun=g.t<u.st;if(ice)i=0;else if(stun&&atlas[r.key]&&atlas[r.key].c.fear){clip='fear';i=Math.floor(now/120)%4}else if(r.clip==='hit'&&t<480){clip='hit';i=Math.floor(t/80);dy=still?0:Math.sin(Math.min(1,t/220)*Math.PI)*(r.s?7:-7)}else if(r.clip==='ouch'&&t<260){clip='ouch';i=Math.floor(t/87)}
    const lt=now-r.land,drop=lt<160&&!still?(1-lt/160)*26:0,al=1;
    cx.fillStyle=r.s?'#c51f3d':'#1f62d6';cx.globalAlpha=.85;cx.beginPath();cx.ellipse(r.x,r.y,h*.36,h*.115,0,0,7);cx.fill();cx.globalAlpha=1;cx.strokeStyle='#ffe3a0';cx.lineWidth=1.4;cx.stroke();
    if(aims.includes(u)){cx.strokeStyle='#ffe66b';cx.lineWidth=3;cx.beginPath();cx.arc(r.x,r.y-h*.42,h*.52,0,7);cx.stroke()}
    if(aims.includes(u)){const q=C[hot.id].fx.reduce((a,e)=>a+(e.op==='damage'&&e.trigger==='trick'?e.amount*ZL:0),0);if(q)outs.push([r.x,r.y-h-20,q>=u.hp+u.sh])}
    sprite(r.key,clip,i,r.x,r.y-drop+dy,h,al);
    if(ice){cx.fillStyle='#9fe4ff80';rr(r.x-h*.36,r.y-h*.95,h*.72,h,10);cx.fill();cx.strokeStyle='#dff6ff';cx.lineWidth=1.5;cx.stroke()}if(stun)label('Stunned',r.x,r.y-h-13,10,'#ffe08a');
    if(u.sh>0){cx.strokeStyle='#8fd3ffcc';cx.lineWidth=2.5;cx.beginPath();cx.arc(r.x,r.y-h*.42,h*.5,0,7);cx.stroke()}
    const bw=c.huge?46:c.n<0||c.count>1?26:38,byy=r.y-h-7;bar(r.x,byy,bw,5,u.hp/u.max,r.s?'#ff5a72':'#58a2ff');const life=Math.max(0,(u.end-g.t)/c.life);cx.fillStyle='#ffd257';cx.fillRect(r.x-bw/2,byy+7.4,bw*life,1.8)}
  for(let i=fx.length-1;i>=0;i--){const f=fx[i],t=(now-f.t)/f.d;if(t<0)continue;if(t>=1){fx.splice(i,1);continue}
    if(f.k==='star'){const x=f.a[0]+(f.b[0]-f.a[0])*t,y=f.a[1]+(f.b[1]-f.a[1])*t-Math.sin(t*Math.PI)*14;cx.fillStyle='#ffd84d';star(x,y,7,t*6)}
    else if(f.k==='ring'){cx.strokeStyle=f.s?'#ff9aa5':'#a8d0ff';cx.lineWidth=4*(1-t);cx.beginPath();cx.ellipse(f.x,f.y,20+30*t,7+10*t,0,0,7);cx.stroke()}
    else{cx.globalAlpha=1-t;cx.fillStyle=f.c;for(let k=0;k<9;k++){const a=k*.698,q=f.r*(.25+t*.9);star(f.x+Math.cos(a)*q,f.y+Math.sin(a)*q*.8,8*(1-t)+3,a+t*3)}cx.globalAlpha=1}}
  for(const[x,y,o]of outs)label(o?'Knocks out':'Survives',x,y,14,o?'#ffe66b':'#fff');
  // curtains
  for(let l=0;l<3;l++){const c=closed[l];if(!c)continue;const t=Math.min(1,(now-c.t)/520),e=1-(1-t)**3,win=c.w===0,p=pic(win?'db':'dr'),x=LX[l]-LW/2+8,w=LW-16,h=(BOT-TOP-24)*e;cx.save();rr(x,TOP+12,w,BOT-TOP-24,46);cx.clip();if(p){cx.drawImage(p,0,0,p.width,p.height,x,TOP+12-(BOT-TOP)*(1-e),w,BOT-TOP)}cx.restore();if(t>.6){label(win?'STAGE':'STAGE',LX[l],MID-14,21,'#fff');label(win?'WON':'LOST',LX[l],MID+12,25,win?'#ffe08a':'#ffd0d5')}}
  for(let i=floats.length-1;i>=0;i--){const f=floats[i],t=(now-f.t)/f.d;if(t>=1){floats.splice(i,1);continue}label(f.text,Math.max(46,Math.min(W-46,f.x)),f.y-22*t,f.big?16:13,f.c,t>.7?(1-t)/.3:1)}
  if(!auto&&!paused&&g.win===null&&g.t>30&&g.p[0].plays<1&&!drag){const a=.75+.25*Math.sin(now/260);label(sel?'Now tap a stage':'Drag a card onto a stage',W/2,MID+34,19,'#ffe66b',a)}
  if(banner){const t=(now-banner.t)/1900;if(t>=1)banner=null;else{const a=t<.1?t*10:t>.8?(1-t)*5:1;cx.globalAlpha=.86*a;cx.fillStyle='#2a1150';cx.fillRect(0,MID-46,W,92);cx.globalAlpha=1;label(banner.a,W/2,MID-13,36,'#ffd257',a);label(banner.b,W/2,MID+22,15,'#fff',a)}}
}
// ---- panel around the board
let handKey='';function hand(){const p=g.p[0];$('cards').innerHTML=p.hand.map(id=>{const c=C[id];return`<button class="card ${c.trick?'trick':''}" data-id="${id}" aria-label="${c.name}, costs ${c.cost}"><img src="${thumb(c)}" alt="" draggable="false"><b>${c.cost}</b><i></i><span>${c.trick?X.face(c,ZL):`<s>✦</s>${X.num(c.atk,ZL)} <s class="h">♥</s>${X.num(c.hp,ZL).toLocaleString('en')}`}</span></button>`}).join('');const n=p.q[0];$('next').innerHTML=n?`<small>Next</small><img src="${thumb(C[n])}" alt="Next: ${C[n].name}">`:'';handKey=''}
function hud(force){const e=g.energy(0),p=g.p[0],k=[Math.floor(e*20),g.score.join(),hype,Math.floor(g.t/10),sel].join('|');if(k===handKey&&!force)return;handKey=k;$('en').style.width=e*10+'%';$('enn').textContent=Math.floor(e+1e-6);
  document.querySelectorAll('#cards .card').forEach(b=>{const c=C[b.dataset.id],f=Math.min(1,e/c.cost);b.classList.toggle('dim',f<1);b.classList.toggle('on',sel===b.dataset.id);b.children[2].style.height=(1-f)*100+'%'});
  $('you').textContent=g.score[0];$('them').textContent=g.score[1];$('dial').textContent='×'+hype;const per=RULES.ramp.per,a=g.t%per/per;$('dialb').style.width=a*100+'%';const s=Math.floor(g.t/10);$('clock').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function tip(){const id=drag?drag.id:sel,t=$('tip');if(!id){t.hidden=true;return}const c=C[id];t.hidden=false;t.innerHTML=`<b>${c.name}</b> ${c.trick?'':`${c.count>1?c.count+' fighters, each: ':''}${X.num(c.hp,ZL).toLocaleString('en')} health, hits ${X.num(c.atk,ZL)} a second, stays ${X.sec(c.dur)} s. `}${X.lines(c,ZL)}`}
const at=e=>{const r=$('game').getBoundingClientRect();return[(e.clientX-r.left)/scale,(e.clientY-r.top)/scale]},laneAt=(x,y)=>y>BOT+4||y<20?null:x<131?0:x<259?1:2;
function aimAt(id,x,y,l){const c=C[id];if(!c.trick||!c.target||c.target==='pull'||K.AREA[c.target]||l===null)return null;let best=null,d0=44;for(const u of g.army[1][l]){const r=U.get(u.id);if(!r||u.c.sneak||c.target.endsWith('nonhuge_performer')&&(!u.c.perf||u.c.huge))continue;const d=Math.hypot(r.x-x,r.y-30-y);if(d<d0){d0=d;best=u}}return best}
function tryPlay(id,l,u){if(!g||g.win!==null||paused||auto)return;if(put(0,id,l,u)){sel=null;aimU=null;hand();hud(true)}else{play('bad',.4);const c=C[id];floats.push({x:LX[l],y:MID+40,t:performance.now(),d:1000,text:closed[l]?'Stage closed':g.energy(0)<c.cost?'Not enough Energy':c.own?'No fighter here':c.trick?'No rival here':'Stage is full',c:'#fff',big:1})}tip()}
$('cards').addEventListener('pointerdown',e=>{const b=e.target.closest('.card');if(!b||auto||!running)return;e.preventDefault();wake();drag={id:b.dataset.id,x0:e.clientX,y0:e.clientY,moved:false,lane:null,pid:e.pointerId,was:sel===b.dataset.id};sel=b.dataset.id;tip();hud(true)});
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.pid){if(sel&&running&&e.pointerType==='mouse'){const[x,y]=at(e),l=laneAt(x,y);aimU=aimAt(sel,x,y,l)}return}if(!drag.moved&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)>8)drag.moved=true;if(drag.moved){const[x,y]=at(e);drag.lane=laneAt(x,y);aimU=aimAt(drag.id,x,y,drag.lane);const d=$('ghost');d.hidden=false;d.style.transform=`translate(${x-34}px,${y-62}px)`;if(d.dataset.id!==drag.id){d.dataset.id=drag.id;d.innerHTML=`<img src="${thumb(C[drag.id])}" alt="">`}}});
const drop=e=>{if(!drag||e.pointerId!==drag.pid)return;const d=drag;drag=null;$('ghost').hidden=true;if(d.moved){sel=null;if(e.type==='pointerup'&&d.lane!==null)tryPlay(d.id,d.lane,aimU);aimU=null}else if(d.was)sel=null;tip();if(g)hud(true)};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
cv.addEventListener('pointerdown',e=>{if(!sel||!running)return;const[x,y]=at(e),l=laneAt(x,y);if(l!==null)tryPlay(sel,l,aimAt(sel,x,y,l))});
addEventListener('keydown',e=>{if(!running||auto||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.toLowerCase();if('1234'.includes(k)&&k){const id=g.p[0].hand[k-1];if(id){sel=sel===id?null:id;tip();hud(true)}}else if('asd'.includes(k)&&sel)tryPlay(sel,'asd'.indexOf(k));else if(k==='p')pause()});
function pause(){if(!running)return;paused=!paused;$('pause').textContent=paused?'Resume':'Pause';$('hold').hidden=!paused}
$('pause').onclick=pause;$('hold').onclick=pause;$('mute').onclick=()=>{mute=!mute;$('mute').textContent=mute?'Sound off':'Sound on';if(!mute)wake()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running&&!paused)pause()});
function over(){const w=g.win,s=g.score,t=Math.round(g.t/10);play(w===0?'win':'lose',.55);$('endt').textContent=auto?(w===0?'Blue wins':'Red wins'):w===0?'You win!':w===1?'You lose':'Draw';$('ends').textContent=`Stages ${s[0]} to ${s[1]} in ${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}. ${auto?'Blue':'You'} played ${g.p[0].plays} cards, ${auto?'red':'the rival'} played ${g.p[1].plays}.`;$('end').hidden=false}
function menu(){running=false;g=null;$('end').hidden=true;$('hold').hidden=true;$('menu').hidden=false;$('tip').hidden=true;$('cards').innerHTML='';$('next').innerHTML='';auto=false;picks()}
function picks(){$('decks').innerHTML=Object.entries(DECKS).map(([k,[n,ids]])=>`<button data-k="${k}" class="${opts.deck===k?'on':''}" aria-pressed="${opts.deck===k}">${n}<span>${ids.split(' ').slice(0,4).map(i=>`<img src="${thumb(C[i])}" alt="">`).join('')}</span></button>`).join('');$('foes').innerHTML=Object.entries(FOES).map(([k,[n]])=>`<button data-k="${k}" class="${opts.foe===k?'on':''}" aria-pressed="${opts.foe===k}">${n}</button>`).join('')}
const choose=(box,key)=>$(box).addEventListener('click',e=>{const b=e.target.closest('button');if(b){opts[key]=b.dataset.k;try{localStorage.setItem('combat-s',JSON.stringify(opts))}catch(x){}picks()}});choose('decks','deck');choose('foes','foe');
try{const o=JSON.parse(localStorage.getItem('combat-s'));if(o&&DECKS[o.deck]&&FOES[o.foe])opts=o}catch(x){}
$('go').onclick=()=>{auto=false;start()};$('watch').onclick=()=>{auto=true;start()};$('again').onclick=()=>start();$('change').onclick=menu;$('quit').onclick=menu;
picks();fit();new ResizeObserver(fit).observe($('fit'));img('board','b/board.webp').then(()=>{const c=cx;cx.setTransform(dpr,0,0,dpr,0,0);if(pic('board'))cx.drawImage(pic('board'),0,0,W,H)});
window.__s={get g(){return g},tryPlay,get U(){return U},LX,opts,start,pause,set auto(v){auto=v}};
}
