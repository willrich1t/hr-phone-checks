








































(function(){
'use strict';
const modules=globalThis.__HYPE_RIVALS_ROUTE_MODULES__||(globalThis.__HYPE_RIVALS_ROUTE_MODULES__={});
modules.parkfx=function install(app){



const FRAMES={"aim-ring-blue":[0,0,1009,238,102,25,21,288,144],"aim-ring-red":[0,240,1009,238,102,25,21,288,144],"applause-star-blue":[0,198,1113,64,63,4,4,72,72],"applause-star-gold":[0,264,1113,64,63,4,4,72,72],"applause-star-red":[0,330,1113,64,63,4,4,72,72],"badge-amp":[0,1677,1009,64,64,4,4,72,72],"badge-anchor":[0,1743,1009,64,64,4,4,72,72],"badge-crescendo":[0,1809,1009,64,64,4,4,72,72],"badge-frozen":[0,1875,1009,64,64,4,4,72,72],"badge-shield":[0,1941,1009,64,64,4,4,72,72],"badge-slip":[0,0,1113,64,64,4,4,72,72],"badge-sneak":[0,66,1113,64,64,4,4,72,72],"badge-startled":[0,132,1113,64,64,4,4,72,72],"balloon-scraps":[0,1752,1113,58,43,3,10,64,64],"confetti-cannon":[0,830,874,109,111,9,8,128,128],"crack-floor":[0,720,1009,234,99,27,22,288,144],"crate":[0,1154,514,140,164,26,14,192,192],"crate-board-1":[0,1624,1179,88,24,4,12,96,48],"crate-board-2":[0,1714,1179,87,20,5,14,96,48],"crate-board-3":[0,516,1113,88,60,4,18,96,96],"crowd-pop-plaque":[0,1320,874,109,103,9,12,128,128],"dizzy-star":[0,830,1179,36,36,0,0,36,36],"drape-panel-blue":[0,303,0,150,490,21,43,192,576],"drape-panel-red":[0,455,0,150,490,21,43,192,576],"flame-swirl":[0,877,0,124,276,18,22,160,320],"frost-burst":[0,407,514,194,181,15,22,224,224],"frost-floor":[0,956,1009,234,98,27,23,288,144],"fx-dust-1":[0,416,874,132,120,14,20,160,160],"fx-dust-2":[0,550,874,138,116,11,22,160,160],"fx-dust-ring":[0,1431,874,242,102,23,21,288,144],"fx-flare":[0,0,514,221,196,17,30,256,256],"fx-floor-pool":[0,1675,874,242,102,23,21,288,144],"fx-glow":[0,1828,0,216,216,20,20,256,256],"fx-gold-dust":[0,606,1113,80,59,8,18,96,96],"fx-ground-ring":[0,941,874,244,104,22,20,288,144],"fx-ray":[0,1812,1113,221,40,16,12,256,64],"fx-ring":[0,1606,0,220,220,18,18,256,256],"fx-smoke-1":[0,1187,874,131,104,14,28,160,160],"fx-smoke-2":[0,302,874,112,130,24,15,160,160],"fx-smoke-3":[0,655,1179,141,38,9,61,160,160],"fx-sparkle-gold":[0,1093,1113,40,54,12,5,64,64],"fx-spotlight":[0,743,0,132,276,14,22,160,320],"fx-starburst":[0,223,514,182,187,21,18,224,224],"fx-streak":[0,1034,1179,214,31,21,17,256,64],"fx-trail":[0,1327,1113,232,48,13,8,256,64],"ice-block-back":[0,168,712,128,160,13,16,154,192],"ice-block-front":[0,298,712,127,160,13,16,154,192],"ice-shard-1":[0,1135,1113,46,52,5,2,56,56],"ice-shard-2":[0,1561,1113,47,48,5,4,56,56],"ice-shard-3":[0,474,1179,42,40,6,8,56,56],"lift-ring":[0,480,1009,238,101,25,22,288,144],"lock-reticle":[0,0,874,134,133,13,14,160,160],"magnet-beam":[0,607,0,134,282,13,19,160,320],"note-1":[0,1229,1113,42,52,7,2,56,56],"note-2":[0,1273,1113,52,49,2,3,56,56],"phase-banner":[0,757,712,494,140,73,10,640,160],"phase-banner-red":[0,1253,712,494,140,73,10,640,160],"popcorn-1":[0,906,1179,36,34,0,1,36,36],"popcorn-2":[0,868,1179,36,36,0,0,36,36],"popcorn-3":[0,944,1179,36,34,0,1,36,36],"prop-air-horn":[0,1192,1009,164,98,14,47,192,192],"prop-bouquet":[0,1296,514,134,164,29,14,192,192],"prop-glove":[0,136,874,164,130,14,31,192,192],"prop-ice-pop":[0,769,514,124,166,35,13,192,192],"prop-life-ring":[0,0,712,166,160,13,16,192,192],"prop-magnet":[0,603,514,164,166,14,13,192,192],"prop-parade-drum":[0,427,712,166,152,13,20,192,192],"prop-popcorn-bucket":[0,1432,514,134,164,29,14,192,192],"prop-snowball":[0,1698,514,164,163,14,14,192,192],"prop-speaker":[0,895,514,100,166,46,13,192,192],"prop-spotlight":[0,1568,514,128,164,32,14,192,192],"prop-spring":[0,1654,1113,96,44,0,2,96,48],"prop-water-balloon":[0,997,514,155,164,18,14,192,192],"puddle":[0,1358,1009,159,69,16,13,192,96],"ribbon-left":[0,171,1179,163,40,15,4,192,48],"ribbon-right":[0,0,1179,169,40,11,4,192,48],"rose":[0,688,1113,70,56,6,12,80,80],"scorch":[0,1519,1009,156,66,18,15,192,96],"shield-dome":[0,1864,514,132,163,11,14,154,192],"shield-shard-1":[0,1183,1113,44,52,5,2,56,56],"shield-shard-2":[0,982,1179,50,32,2,11,56,56],"sneak-wisp-1":[0,336,1179,136,40,11,26,160,80],"sneak-wisp-2":[0,518,1179,135,39,12,26,160,80],"snow-chunk-1":[0,1610,1113,42,46,3,1,48,48],"snow-chunk-2":[0,1250,1179,42,31,3,8,48,48],"snow-vortex":[0,1359,0,245,239,21,24,288,288],"splash-crown":[0,595,712,160,146,16,22,192,192],"stink-puff-1":[0,690,874,138,116,11,22,160,160],"stink-puff-2":[0,1869,712,139,138,10,11,160,160],"stink-puff-3":[0,1749,712,118,139,22,10,160,160],"streamer-blue":[0,1294,1179,98,30,7,13,112,56],"streamer-gold":[0,1394,1179,98,30,7,13,112,56],"streamer-red":[0,1494,1179,98,30,7,13,112,56],"the-hook":[0,1003,0,105,259,7,31,120,320],"ticket-blue":[0,760,1113,109,54,10,5,128,64],"ticket-gold":[0,871,1113,109,54,10,5,128,64],"ticket-red":[0,982,1113,109,54,10,5,128,64],"ticket-stub-blue":[0,396,1113,58,63,7,5,72,72],"ticket-stub-red":[0,456,1113,58,63,7,5,72,72],"water-drop-1":[0,798,1179,30,38,5,1,40,40],"water-drop-2":[0,1594,1179,28,30,6,5,40,40],"wave-crest":[0,1110,0,247,251,20,18,288,288],"zone-amp":[0,167,0,134,512,18,0,171,512],"zone-stink":[0,0,0,165,512,3,0,171,512]};
const ATLAS_PAGE='fx/fx-0.webp';

const SHEET6=Object.freeze({src:'live/fx.webp',names:['bubble','confetti-a','confetti-b','confetti-c','ember','firefly-glow','leaf-autumn','leaf-green','petal-pink','sky-lantern','snowflake','spark-neon','steam-puff'],size:64,pitch:66});


const PICS=Object.freeze([ATLAS_PAGE,SHEET6.src]);
const BUDGET=Object.freeze({perEffect:60,onScreen:160,cosmeticAbove:140,decalsPerStage:6,dpr:2});
const DEFAULT_ART=path=>'/img/rivals/park/'+String(path||'');

const IMAGES=new Map();








const TINTS=new Map();
let TINTS_OF=null,BEADS=null;
















let GPU_CANVAS=null,GPU_PARTS=null;
const canvasOf=doc=>GPU_CANVAS?GPU_CANVAS(1,1):doc.createElement('canvas');
function gpuAdopt(surface){
  if(GPU_CANVAS||!surface||typeof surface.offscreen!=='function')return;
  GPU_CANVAS=(w,h)=>surface.offscreen(w,h);
  
  if(typeof surface.byParts==='function'){GPU_PARTS=img=>surface.byParts(img);for(const e of IMAGES.values())byParts(e);}
  
  TINTS.clear();TINTS_OF=null;BEADS=null;
}






function byParts(e){if(GPU_PARTS&&e.parts&&e.img)try{GPU_PARTS(e.img);}catch(_){}}





function pictureSource(img,url){
  try{if(new URL(url,document.baseURI).origin!==location.origin)img.crossOrigin='anonymous';}catch(_){}
  img.src=url;
}
function picture(url,parts){
  let e=IMAGES.get(url);
  if(e){if(parts===true&&!e.parts){e.parts=true;byParts(e);}return e;}
  e={img:null,url,ok:false,failed:false,ready:null,parts:parts===true};IMAGES.set(url,e);
  const element=()=>new Promise(resolve=>{
    const img=new Image();try{img.decoding='async';}catch(_){}
    img.onload=()=>{const done=()=>{if(img.naturalWidth){e.img=img;e.ok=true;byParts(e);}else e.failed=true;resolve(e.ok);};if(typeof img.decode==='function')img.decode().then(done,done);else done();};
    img.onerror=()=>{e.failed=true;resolve(false);};
    pictureSource(img,url);
  });
  const bitmap=()=>fetch(url,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw new Error(String(r.status));return r.blob();}).then(b=>createImageBitmap(b))
    .then(bm=>{if(!bm||!bm.width)throw new Error('empty');try{Object.defineProperty(bm,'naturalWidth',{value:bm.width});Object.defineProperty(bm,'naturalHeight',{value:bm.height});}catch(_){}e.img=bm;e.ok=true;byParts(e);return true;});
  e.ready=typeof createImageBitmap==='function'&&typeof fetch==='function'?bitmap().catch(element):element();
  return e;
}
const usable=e=>!!e&&e.ok&&!!e.img;



function pictureAgain(e){
  if(!e||!e.ok||!e.img||typeof e.img.close!=='function')return Promise.resolve(false);
  if(e.again)return e.again;
  const old=e.img;
  e.again=fetch(e.url,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw new Error(String(r.status));return r.blob();}).then(b=>createImageBitmap(b))
    .then(bm=>{if(!bm||!bm.width)throw new Error('empty');try{Object.defineProperty(bm,'naturalWidth',{value:bm.width});Object.defineProperty(bm,'naturalHeight',{value:bm.height});}catch(_){}e.img=bm;byParts(e);try{old.close();}catch(_){}return true;})
    .catch(()=>false).then(ok=>{e.again=null;return ok;});
  return e.again;
}
try{globalThis.addEventListener('rivals-pictures-lost',()=>{for(const e of IMAGES.values())pictureAgain(e);});}catch(_){}

const PI=Math.PI,TAU=PI*2;
const R=(a,b)=>a+Math.random()*(b-a),pick=l=>l[Math.floor(Math.random()*l.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));





const PACE_MS=1000/60;
const paceClock=()=>({now:-1,ok:false,at:-1e9,due:0});
function paceStep(P,now,vs,T){
  if(now===P.now)return P.ok;
  let ok=!(now-P.at<4);
  if(ok&&T>0&&vs>0){
    if(T>vs*1.5){
      const early=.45*vs;
      if(now<P.due-early)ok=false;
      else P.due=(now-P.due<=early?P.due+(now-P.due)*.25:now)+T;
    }
  }else if(ok&&!(vs>=PACE_MS-2)){
    if(now<P.due-(vs>0?.45*vs:4))ok=false;
    else P.due=P.due+PACE_MS>now?P.due+PACE_MS:now+PACE_MS;
  }
  P.now=now;P.ok=ok;if(ok)P.at=now;return ok;
}
const EZ={
  lin:k=>k,out:k=>1-(1-k)**2,out3:k=>1-(1-k)**3,in:k=>k*k,in3:k=>k*k*k,
  io:k=>(k<.5?2*k*k:1-2*(1-k)**2),
  back:k=>{const c=1.9;return 1+(c+1)*(k-1)**3+c*(k-1)**2;},
  elastic:k=>(k<=0?0:k>=1?1:2**(-9*k)*Math.sin((k*10-.75)*2.1)+1)
};

function kf(K,u,d){
  if(K===undefined||K===null)return d===undefined?1:d;
  if(typeof K==='number')return K;
  if(u<=K[0][0])return K[0][1];
  for(let i=1;i<K.length;i++)if(u<=K[i][0]){const u0=K[i-1][0],v0=K[i-1][1],u1=K[i][0],v1=K[i][1],e=K[i][2],k=(u-u0)/((u1-u0)||1);return v0+(v1-v0)*(EZ[e]||EZ.lin)(k);}
  return K[K.length-1][1];
}
const COL=Object.freeze({rival:[242,51,79],you:[60,134,255],gold:[255,200,80],white:[255,255,255],warm:[255,236,190],cyan:[110,225,255],
  ice:[190,240,255],green:[150,225,80],violet:[175,110,255],orange:[255,150,60],pink:[255,120,190],grey:[150,140,165],yellow:[255,230,80]});
const colOf=c=>Array.isArray(c)?c:(COL[c]||COL.white);
const rgb=c=>colOf(c).join(',');
const other=side=>side==='you'?'rival':'you';
const presentationNow=()=>{try{const c=globalThis.HypeRivalsPresentationClock;if(c&&typeof c.now==='function'){const v=Number(c.now());if(Number.isFinite(v))return v;}}catch(_){}return Date.now();};

const TRICKS=new Set(['spotlight_flick','water_balloon','startle_horn','shove','snowball_toss','popcorn_blast','encore_flowers','amp_up','stink_cloud','magnet_beam','big_splash','freeze_pop','blizzard','grand_parade']);

const PROPS=Object.freeze({water_balloon:['prop-water-balloon',28,'cyan',true],snowball_toss:['prop-snowball',26,'ice',false],freeze_pop:['prop-ice-pop',28,'ice',false],
  encore_flowers:['prop-bouquet',30,'pink',false],popcorn_blast:['prop-popcorn-bucket',34,'warm',false]});

const STALE_MS=1500;

const MOVE_ROWS_S=1.2;


const GULP_SPOT_S=1.2;

const REGULATION_MS=180000,OVERTIME_END_MS=300000;







const ARM=Object.freeze({src:'fx/kraken-arm.webp',coil:Object.freeze([0,0,92,95,46,2,93]),seg:Object.freeze([94,0,22,148,11,2,144]),tip:Object.freeze([0,97,48,71,14,0,69])});



function armCurve(P,E){
  const d=Math.hypot(E.x-P.x,E.y-P.y),f=clamp(d/150,0,1),mx=(P.x+E.x)/2+30*f,my=Math.min(P.y,E.y)-50*f;
  const h=Math.hypot(mx-P.x,my-P.y)*2/3,ax=P.x,ay=P.y-h,bx=E.x+(mx-E.x)*2/3,by=E.y+(my-E.y)*2/3;
  const pt=t=>{const s=1-t;return [s*s*s*P.x+3*s*s*t*ax+3*s*t*t*bx+t*t*t*E.x,s*s*s*P.y+3*s*s*t*ay+3*s*t*t*by+t*t*t*E.y];};
  const way=t=>{const s=1-t,x=3*s*s*(ax-P.x)+6*s*t*(bx-ax)+3*t*t*(E.x-bx),y=3*s*s*(ay-P.y)+6*s*t*(by-ay)+3*t*t*(E.y-by),l=Math.hypot(x,y);return l>1e-9?[x/l,y/l]:[0,-1];};
  const N=48,L=[0];let q=pt(0);
  for(let i=1;i<=N;i++){const r=pt(i/N);L.push(L[i-1]+Math.hypot(r[0]-q[0],r[1]-q[1]));q=r;}
  const len=L[N],tOf=s=>{if(s<=0)return 0;if(s>=len)return 1;let lo=0,hi=N;while(hi-lo>1){const m=(lo+hi)>>1;if(L[m]<s)lo=m;else hi=m;}return (lo+(s-L[lo])/((L[hi]-L[lo])||1))/N;};
  return {len,at(s){const t=tOf(s),p=pt(t),v=way(t);return {x:p[0],y:p[1],tx:v[0],ty:v[1]};}};
}







function drawArm(c,img,R,E,o){
  const u=o.u,cs=o.coil,coilH=ARM.coil[6]*u*cs,P={x:R.x,y:R.y-coilH},K=armCurve(P,E),S=K.len;
  const tp=ARM.tip,sg=ARM.seg,tipL=tp[6]*u,rowL=u*o.st,segL=sg[6]*rowL,runL=Math.max(0,S-tipL);
  const m=c.getTransform(),D=m.a,ox=m.e,oy=m.f,OV=.3;let n=0;
  
  const slice=(pc,s0,s1,r0,r1,mirror)=>{
    const p=K.at((s0+s1)/2),cosA=-p.ty,sinA=p.tx,k=mirror?-1:1,h=s1-s0+2*OV;
    c.setTransform(D*cosA*k,D*sinA*k,-D*sinA,D*cosA,D*p.x+ox,D*p.y+oy);
    const a=Math.max(pc[5]-2,pc[5]+r0),b=Math.min(pc[5]+pc[6]+2,pc[5]+r1);if(b-a<=0)return;
    c.drawImage(img,pc[0],pc[1]+a,pc[2],b-a,-pc[4]*u,-h/2,pc[2]*u,h);n++;
  };
  const TIP=3,RUN=6;
  for(let s1=S;s1>runL+1e-6;s1-=TIP){const s0=Math.max(runL,s1-TIP);if(s1<=0)break;slice(tp,Math.max(0,s0),s1,(S-s1-OV)/u,(S-Math.max(0,s0)+OV)/u,o.flip);}
  for(let d0=0;d0<runL-1e-6;){const j=Math.floor(d0/segL+1e-9),d1=Math.min(d0+RUN,(j+1)*segL,runL);
    slice(sg,runL-d1,runL-d0,(d0-j*segL-OV)/rowL,(d1-j*segL+OV)/rowL,false);d0=d1;}
  c.setTransform(m);
  if(cs>0&&o.alpha>0){const a=c.globalAlpha;c.globalAlpha=a*Math.min(1,o.alpha);const w=ARM.coil[2]*u*cs;
    c.drawImage(img,ARM.coil[0],ARM.coil[1]+ARM.coil[5],ARM.coil[2],ARM.coil[6],R.x-ARM.coil[4]*u*cs,P.y,w,coilH);c.globalAlpha=a;n++;}
  return {n,len:S,run:runL,segs:segL>0?Math.ceil(runL/segL-1e-9):0,top:P,line:K};
}


function makeView(opts){
  const o=opts||{},board=o.board,root=o.root&&o.root.contains&&o.root.contains(board)?o.root:board,park=o.park||null;
  const art=typeof o.art==='function'?o.art:DEFAULT_ART;
  const doc=board.ownerDocument||document,win=doc.defaultView||globalThis;
  const missing=new Set();
  
  const pv=(name,...args)=>{const f=park&&park[name];if(typeof f!=='function'){missing.add(name);return undefined;}try{return f.apply(park,args);}catch(_){return undefined;}};
  

  const surf=o.surface&&o.surface.kind==='gpu'&&typeof o.surface.context==='function'?o.surface:null;
  const onScene=which=>!!surf&&!!park&&typeof park.fxOnScene==='function'&&pv('fxOnScene',which)===true;
  if(onScene('under')||onScene('over'))gpuAdopt(surf);
  const pics={};
  for(const p of PICS)pics[p]=picture(art(p),p===ATLAS_PAGE);
  const page=pics[ATLAS_PAGE],sheet=pics[SHEET6.src];
  

  let armPic=null;const wantArm=()=>armPic||(armPic=picture(art(ARM.src)));
  const cv=doc.createElement('canvas');
  cv.className='pfx-c';cv.setAttribute('aria-hidden','true');cv.setAttribute('data-parkfx-canvas','');
  


  cv.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:7;visibility:hidden;contain:strict;';
  board.appendChild(cv);
  

  const cScene=onScene('over');
  

  const abilities=[],abilityList=[],discos=new Map(),abilityCounts=Object.create(null);
  const abilityLife={fan:1.56,mail:1.83,fire:1.94,slip:1.63,push:1.48,stars:1.94,pull:2.5,club:1.76};
  let abilityShown=false,gripping=false;
  const abilityOn=()=>!rm&&cScene&&surf?.abilityReady?.()===true;
  function abilityPose(out,g,unit){
    out.cx=g.cx/unit;out.cy=(g.feet-g.h*.48)/unit;out.foot=g.feet/unit;
    out.u=clamp(Math.max(g.w,g.h)/(72*unit),.38,1);
    return out;
  }
  function abilityCue(kind,g,target){
    if(!g||!abilityOn()||shut[g.i]||abilities.length>=8)return null;
    const st=stageBox(g.i);if(!st||!(st.w>0))return null;
    const unit=st.w/121,mid=st.mid/unit,sign=g.side==='you'?1:-1;
    const source=abilityPose({},g,unit),victim=target?abilityPose({},target,unit):null;
    const c={kind,uid:g.uid,stage:g.i,side:g.side,at:T,life:abilityLife[kind],unit,mid,sign,
      center:(st.x+st.w/2)/unit,meter:mid+sign*25,by:{source,target:victim},progress:0,fit:victim?victim.u:1,
      dir:target&&target.i!==g.i?Math.sign(target.i-g.i):g.i===2?-1:1,targets:[],alpha:1};
    if(target){
      c.startX=victim.cx;c.startY=victim.foot;c.rise=victim.foot-victim.cy;
      c.toX=c.startX;c.toY=c.startY;
    }
    if(kind==='mail'||kind==='club'||kind==='stars'){
      const h=halfOf(g.i,kind==='stars'?other(g.side):g.side);
      c.top=h.y/unit+(h.y>=st.mid-1?24:14);c.bottom=(h.y+h.h)/unit-(h.y>=st.mid-1?14:24);
      c.busy=actsOn(g.i,g.side,q=>q.uid!==g.uid).length>0;
    }
    abilities.push(c);abilityCounts[kind]=(abilityCounts[kind]||0)+1;
    return c;
  }
  
  
  function syncDisco(first){
    if(!abilityOn())return;
    for(const d of discos.values())d.live=false;
    for(const r of acts.values()){
      if(r.cardId!=='disco_panda'||!r.ampSource||r.entering||r.frozenUntil>lastClock||r.startledUntil>lastClock||shut[r.stageIdx])continue;
      const key=r.side+r.stageIdx;
      if(discos.get(key)?.live||!ampTargets(r).length)continue;
      let d=discos.get(key);
      if(!d){
        const q=first?null:abilityCue('club',geoOf(r.uid));if(!first&&!q)continue;
        d={q,live:true};discos.set(key,d);
      }
      d.live=true;if(d.q)d.q.uid=r.uid;
    }
    for(const [key,d] of discos)if(!d.live){if(d.q)d.q.stop=T;discos.delete(key);}
  }
  

  function passage(c,g){
    const i=(g.i+c.dest)/2,h=halfOf(i,g.side),u=c.unit;
    let lo=h.y/u+(g.side==='you'?21:6),hi=(h.y+h.h)/u-(g.side==='you'?6:21);
    const rows=[];
    const occupied=a=>{
      if(!a||a.i!==i||a.side!==g.side)return;
      const b=a._at;
      rows.push([Math.max(lo,Math.min(a.feet-a.h,b.y)/u),Math.min(hi,Math.max(a.feet,b.y+b.h)/u)]);
    };
    for(const q of acts.values())if(q.stageIdx===i&&q.side===g.side)occupied(geoOf(q.uid));
    for(const l of landings.values())if(!l.done)occupied(l.from);
    rows.sort((a,b)=>a[0]-b[0]);
    let best=-1,center=(lo+hi)*.5;
    for(const row of rows.concat([[hi,hi]])){
      const gap=row[0]-lo;
      if(gap>best){best=gap;center=lo+gap/2;}
      lo=Math.max(lo,row[1]+3);
    }
    c.clearY=center;c.clearScale=clamp((best-8)/Math.max(1,g.h/u),.36,.90);
    c.crest=center;c.rev=gVer;
  }
  function abilityRoute(c,g,dest){
    c.dest=dest;c.cross=Math.abs(g.i-dest)===2;
    c.flyer=c.kind==='slip'?c.by.source:c.by.target;
    if(c.kind==='push')c.dir=Math.sign(dest-g.i)||c.dir;
    if(c.cross)passage(c,g);
    const unit=c.unit,sx=c.startX,sy=c.startY-c.rise;
    const limit=(g.side==='you'?stageBox(g.i).mid+21*unit:stageBox(g.i).y)/unit+c.rise+4;
    const crowded=actsOn(g.i,g.side,q=>q.uid!==g.uid).length>0;
    const smooth=u=>u*u*(3-2*u);
    const turn=p=>smooth(clamp(p/.26,0,1))*smooth(clamp((1-p)/.26,0,1));
    c.size=p=>c.flyer.u*(c.cross?1+(c.clearScale-1)*turn(p):1);
    c.flight=p=>{
      const x=sx+(c.toX-sx)*(c.cross?.46*p+.54*smooth(p):p);
      const ey=c.toY-c.rise;
      let y=sy+(ey-sy)*p;
      if(c.cross)y+=(c.clearY-y)*turn(p);
      else if(crowded)y=sy+(ey-sy)*smooth(clamp((p-.40)/.60,0,1));
      else y-=Math.sin(PI*p)*Math.min(42,Math.max(0,Math.min(ey,sy)-limit));
      return [x,y];
    };
    c.fly=(p,u,to)=>{
      if(c.cross&&c.rev!==gVer&&u<.15)passage(c,g);
      c.toX=to.x/unit;c.toY=to.y/unit;c.progress=u;
      const f=c.flyer,b=c.flight(u);
      c.fit=c.size(u);f.cx=b[0];f.cy=b[1];f.foot=b[1]+c.rise*c.fit/f.u;
      p.x=f.cx*unit;p.y=f.foot*unit;
    };
    return c;
  }
  function abilityFrame(){
    if(!abilities.length&&!abilityShown&&!gripping)return;
    const on=abilityOn();
    abilityList.length=0;
    let pull=false;
    for(let i=0;i<abilities.length;){
      const c=abilities[i],t=c.age=T-c.at;
      const st=stageBox(c.stage);
      if(c.stop!=null)c.alpha=1-clamp((T-c.stop)/.14,0,1);
      if(!on||!st||Math.abs(st.w-121*c.unit)>.5||t>=c.life||c.alpha<=0||shut[c.stage]||(c.dest!=null&&shut[c.dest])){
        if(c.kind==='club'){const d=discos.get(c.side+c.stage);if(d?.q===c)d.q=null;}
        abilities.splice(i,1);continue;
      }
      i++;
      if(t<0)continue;
      if(c.kind==='pull')pull=true;
      if(c.kind!=='slip'&&c.kind!=='stars'){
        const g=geoOf(c.uid);
        if(g&&g.i===c.stage)abilityPose(c.by.source,g,c.unit);
      }
      if(c.flyer&&c.carried&&!landings.has(c.carried)){
        const g=geoOf(c.carried);
        if(g&&g.i===c.dest){abilityPose(c.flyer,g,c.unit);c.fit=c.flyer.u;}
      }
      if(c.kind==='stars')for(const v of c.targets){
        const g=geoOf(v.uid);
        if(g&&g.i===c.stage)abilityPose(v,g,c.unit);
      }
      abilityList.push(c);
    }
    if(!on)discos.clear();
    if(abilityShown||abilityList.length){
      const told=surf.abilityFrame(abilityList,tlStep());
      abilityShown=told&&abilityList.length>0;
      if(!told){abilityList.length=0;abilities.length=0;discos.clear();pull=false;}
    }
    if(pull!==gripping){gripping=pull;pv('abilityMeters',pull);}
  }
  function starFigures(){
    for(const c of abilityList)if(c.kind==='stars')for(const [i,v] of c.targets.entries()){
      const age=c.age-.475-.20*i/Math.max(1,c.targets.length-1);
      const actor=acts.get(v.uid);
      if(!actor||actor.stageIdx!==c.stage||landings.has(v.uid)||actor.frozenUntil>lastClock)continue;
      const a=clamp((age+.065)/.185,0,1)*clamp((1.06-age)/.38,0,1);
      tf('portrait',v.uid,a,{age});
    }
  }


  
  let bothOn;const sceneBoth=()=>bothOn===undefined?(bothOn=cScene&&onScene('under')):bothOn;
  const ctx=cScene?surf.context(cv,{layer:'pfx-c',keep:true}):cv.getContext('2d');
  

  const lends=!!park&&typeof park.drawFigure==='function'&&typeof park.hideFigure==='function';
  page.ready.then(ok=>{if(ok&&!dead)try{board.setAttribute('data-parkfx',lends?'ready figures':'ready');}catch(_){}
    

    if(ok&&!dead&&park&&typeof park.lendAtlas==='function')pv('lendAtlas',page.img,{puddle:FRAMES.puddle,'sneak-wisp-1':FRAMES['sneak-wisp-1'],'sneak-wisp-2':FRAMES['sneak-wisp-2']});
    
    if(ok&&!dead&&lends&&typeof park.giftBoxes==='function')pv('giftBoxes',true);
    

    if(ok&&!dead)setTimeout(()=>{
      if(dead)return;
      

      const scene=sceneBoth();
      for(const c of [COL.rival,COL.you,COL.gold,COL.warm,COL.cyan,COL.ice,COL.violet,COL.orange]){
        const col=rgb(c),side=c===COL.rival||c===COL.you||c===COL.gold;
        tinted('fx-glow',col,.9);
        if(!scene||side||c===COL.ice||c===COL.violet)tinted('fx-glow',col,.85);
        if(!scene||side||c===COL.violet)tinted('fx-glow',col,.8);
        if(!scene||side||c===COL.warm)tinted('fx-glow',col,.7);
        if(!scene||side)tinted('fx-trail',col,.85);
        if(!scene||c===COL.warm||c===COL.cyan||c===COL.ice)tinted('fx-trail',col,.8);
      }
      

      if(G&&(!scene||o.skipAmpWarm?.()!==true))beadStrip();},400);});

  

  const picturesLost=()=>{if(dead)return;TINTS.clear();TINTS_OF=null;BEADS=null;uSig='';mSig='';
    pictureAgain(page).then(ok=>{if(ok&&!dead&&park&&typeof park.lendAtlas==='function')pv('lendAtlas',page.img,{puddle:FRAMES.puddle,'sneak-wisp-1':FRAMES['sneak-wisp-1'],'sneak-wisp-2':FRAMES['sneak-wisp-2']});});};
  try{win.addEventListener('rivals-pictures-lost',picturesLost);}catch(_){}
  
  let dead=false,T=0,lastNow=0,hold=0,rm=!!o.rm,lit=false,marksAt=-1e9;const ownPace=paceClock();
  


  let showTold=null,showHid=0;const showUid=['','',''],showBox=[null,null,null],showNew=[null,null,null];
  let parts=[],pending=null,timers=[],live=0,liveUnder=0;
  let W=1,H=1,OX=0,OY=0,DPR=1,G=null,gVer=-1,lastM=null,lastUnseen=null,primed=false;
  let prevBox=null,fullClear=true,anchors={},statusDraws=0;
  

  let FW=1,FH=1,FL=0,FT=0,BX=0,BY=0,bOver=0;
  const decals=[[],[],[]];
  
  const leaving=new Map();
  const seen=new Set(),casts=new Map(),acts=new Map(),lastGeo=new Map(),zones=new Map(),meter=new Map();
  

  const held=new Set();
  



  const rowsUntil=new Map();
  const spawns=[],reborn=[];
  let phaseText=null,overtime=null,lastTen=-1,fxSeq=0,CUR=null,pumpAt=0;
  const stats={played:Object.create(null),log:[],celebrated:[],stormed:[],peak:0,peakEffect:0,refused:0,frames:0,drawn:0,shakes:0,sounds:[],calm:0,curtained:0,wiped:0,floorKept:0,halved:0};
  
  let halfOdd=false;
  

  const born=[];
  const effectCounts=new Map();
  const note=(kind,id)=>{stats.played[kind]=(stats.played[kind]||0)+1;stats.log.push({kind,id:String(id||''),t:+T.toFixed(3),clockMs:lastClock,at:Math.round(performance.now())});if(stats.log.length>400)stats.log.splice(0,200);};
  let lastClock=0;
  const markSeen=id=>{seen.add(id);if(seen.size>2048){const keep=[...seen].slice(-1024);seen.clear();for(const k of keep)seen.add(k);}};
  



  const fault=typeof o.fault==='function'?o.fault:null;
  

  function report(error){
    const said=error&&typeof error==='object'&&error.message!=null?String(error.name||'Error')+': '+String(error.message):String(error),stack=error&&error.stack?String(error.stack):'';
    stats.error=stack.startsWith(said)?stack:said+(stack?'\n'+stack:'');if(fault)try{fault(error);}catch(_){}
  }

  
  function tinted(key,col,mix){
    if(!usable(page))return null;
    
    if(TINTS_OF!==page.img){TINTS.clear();TINTS_OF=page.img;BEADS=null;}
    const id=key+'|'+col+'|'+mix;let c=TINTS.get(id);if(c)return c;
    
    let f=FRAMES[key],src=page.img;
    if(!f&&key.startsWith('r6:')){const i=SHEET6.names.indexOf(key.slice(3));if(i<0||!usable(sheet))return null;f=[0,i*SHEET6.pitch,0,SHEET6.size,SHEET6.size];src=sheet.img;}
    if(!f)return null;
    

    c=canvasOf(doc);c.width=f[3];c.height=f[4];const x=c.getContext('2d',{willReadFrequently:true});
    x.drawImage(src,f[1],f[2],f[3],f[4],0,0,f[3],f[4]);
    x.globalCompositeOperation='source-atop';x.fillStyle='rgba('+col+','+mix+')';x.fillRect(0,0,f[3],f[4]);
    if(TINTS.size>160)TINTS.clear();
    TINTS.set(id,c);
    if(typeof createImageBitmap==='function'){const c0=c;try{createImageBitmap(c0).then(b=>{if(TINTS.get(id)===c0)TINTS.set(id,b);},()=>{});}catch(_){}}
    return c;
  }
  function sprite(c,key,w,ax,ay,tint,mix){
    if(ax===undefined)ax=.5;if(ay===undefined)ay=.5;
    if(key.charCodeAt(0)===114&&key.startsWith('r6:')){
      const i=SHEET6.names.indexOf(key.slice(3));if(i<0||!usable(sheet))return;
      if(tint){const t=tinted(key,rgb(tint),mix===undefined?1:mix);if(t){c.drawImage(t,0,0,SHEET6.size,SHEET6.size,-w*ax,-w*ay,w,w);return;}}
      c.drawImage(sheet.img,i*SHEET6.pitch,0,SHEET6.size,SHEET6.size,-w*ax,-w*ay,w,w);return;
    }
    const f=FRAMES[key];if(!f)return;
    const x=f[1],y=f[2],fw=f[3],fh=f[4],ox=f[5],oy=f[6],FW=f[7],FH=f[8],k=w/FW;
    if(tint){const t=tinted(key,rgb(tint),mix===undefined?1:mix);if(t)c.drawImage(t,0,0,fw,fh,(ox-ax*FW)*k,(oy-ay*FH)*k,fw*k,fh*k);return;}
    if(!usable(page))return;
    c.drawImage(page.img,x,y,fw,fh,(ox-ax*FW)*k,(oy-ay*FH)*k,fw*k,fh*k);
  }

  
  



  const measure=typeof o.rect==='function'?el=>o.rect(el):el=>el.getBoundingClientRect();
  function rectIn(el){if(!el||!el.getBoundingClientRect)return null;const r=measure(el),b=measure(board);return r.width||r.height?{x:r.left-b.left,y:r.top-b.top,w:r.width,h:r.height}:null;}
  
  

  function parkSharp(){try{const s=park&&typeof park.sharpness==='function'?Number(park.sharpness()):NaN;return s>0?s:Infinity;}catch(_){return Infinity;}}
  

  function fxDensity(){return Math.min(sceneBoth()?Infinity:BUDGET.dpr,Number(win.devicePixelRatio)||1,parkSharp());}
  function place(g){
    let left=0,top=0,w=g&&g.w||board.clientWidth||1,h=g&&g.h||board.clientHeight||1;
    try{
      const b=measure(board),r=measure(root);
      if(root!==board&&r.width>0&&r.height>0){left=Math.min(0,r.left-b.left);top=Math.min(0,r.top-b.top);w=Math.max(w,r.right-b.left)-left;h=Math.max(h,r.bottom-b.top)-top;}
      const q=sel=>root.querySelector?root.querySelector(sel):null;
      anchors={clock:rectIn(q('#m-timer')||q('#m-clock')),phase:rectIn(q('#m-phase'))||rectIn(q('#m-clock')),hand:rectIn(q('#m-hand')),energy:rectIn(q('#m-epips')||q('#m-energy'))};
    }catch(_){}
    OX=-left;OY=-top;
    








    const dpr=fxDensity();
    const pw=Math.max(1,Math.round(w*dpr)),ph=Math.max(1,Math.round(h*dpr));
    W=w;H=h;DPR=dpr;FW=pw;FH=ph;FL=left;FT=top;
    
    BX=0;BY=0;bOver=0;
    if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph;fullClear=false;prevBox=null;}
    layFx();
  }
  
  function layFx(){
    const kx=W/FW,ky=H/FH,l=(FL+BX*kx).toFixed(2),t=(FT+BY*ky).toFixed(2),w=(cv.width*kx).toFixed(2),h=(cv.height*ky).toFixed(2),css=l+','+t+','+w+','+h;
    if(cv._pfxBox!==css){cv._pfxBox=css;cv.style.left=l+'px';cv.style.top=t+'px';cv.style.width=w+'px';cv.style.height=h+'px';}
  }
  function show(on){if(on!==lit){lit=on;cv.style.visibility=on?'visible':'hidden';}}

  
  const stageBox=i=>G&&G.st&&G.st[i]||null;
  function geoOf(uid){
    uid=String(uid);
    const e=G&&G.by&&G.by[uid];
    if(!e)return lastGeo.get(uid)||null;
    
    const was=lastGeo.get(uid);if(was&&was._ver===gVer&&was._box===e&&!pv('sliding',uid)&&(was.fx!=null||!pv('figureBox',uid)))return was;
    
    const tn=pv('tileNow',uid),at=tn&&tn.stage===e.stage&&tn.w>0&&tn.h>0?tn:e;
    let x=at.x,y=at.y,w=at.w,h=at.h;
    const fb=pv('figureBox',uid),sp=pv('spotOf',uid);
    


    const rb=fb&&fb.rest&&fb.rest.w>0&&fb.rest.h>0?fb.rest:fb;
    if(rb&&rb.w>0&&rb.h>0){x=rb.x;y=rb.y;w=rb.w;h=rb.h;}
    const s=Math.max(8,Math.min(w,h)),feet=y+h-2;
    
    const g={uid,tile:e.uid,i:e.stage,side:e.side,x:x+(w-s)/2,y:feet-s,s,e:Math.max(s,42),cx:x+w/2,cy:feet-s*.44,feet,head:feet-s*.8,w,h,
      fx:fb&&fb.fx!=null?fb.fx:null,fy:fb&&fb.fy!=null?fb.fy:null,reachUp:fb&&fb.up>0?fb.up:0,reachSide:fb&&fb.side>0?fb.side:0,card:e.cardId||'',_ver:pv('sliding',uid)?-1:gVer,_box:e,_at:at,_seen:was?was._seen:T,
      

      k:sp&&sp.k>0?sp.k:null};
    lastGeo.set(uid,g);return g;
  }
  

  const railCache=new Map();
  function rail(i,side){
    const st=stageBox(i);if(!st)return null;
    const key=i+side+'|'+st.x+','+st.y+','+st.w+','+st.h+','+st.mid;
    let r=railCache.get(key);if(r)return r;
    
    const own=pv('railOf',i,side);
    if(own&&own.paths&&own.paths.length===2){
      r=own.paths.map(P=>{const pts=[];for(let s=0;s<=P.L;s+=1)pts.push(P.at(s));return {pts,L:pts.length};});
      railCache.set(key,r);if(railCache.size>24)railCache.delete(railCache.keys().next().value);return r;
    }
    const MD=6,MR=Math.max(6,Math.min(30,st.w*.25)),c=st.x+st.w/2,mid=st.mid||(st.y+st.h/2);
    const sg=side==='rival'?1:-1,ey=side==='rival'?st.y+MD:st.y+st.h-MD,end=side==='rival'?mid-7:mid+7;
    const paths=[-1,1].map(dir=>{
      const pts=[],edge=dir<0?st.x+MD:st.x+st.w-MD,x1=edge-dir*MR,run=Math.max(0,Math.abs(x1-c));
      for(let s=0;s<=run;s+=1)pts.push([c+dir*s,ey]);
      const ccx=x1,ccy=ey+sg*MR,a0=sg>0?-PI/2:PI/2,a1=dir>0?0:PI;
      let da=a1-a0;while(da>PI)da-=TAU;while(da<-PI)da+=TAU;
      const L=Math.abs(da)*MR;
      for(let s=1;s<=L;s+=1){const a=a0+da*s/L;pts.push([ccx+Math.cos(a)*MR,ccy+Math.sin(a)*MR]);}
      for(let y=ccy;sg>0?y<=end:y>=end;y+=sg)pts.push([edge,y]);
      return {pts,L:pts.length};
    });
    r=paths;railCache.set(key,r);if(railCache.size>24)railCache.delete(railCache.keys().next().value);return r;
  }
  const railAt=(P,s)=>P.pts[clamp(Math.round(s),0,P.L-1)];
  const crowdAt=i=>{const st=stageBox(i);return st?{x:st.x+st.w/2,y:st.mid||st.y+st.h/2}:{x:W/2,y:H/2};};
  function halfOf(i,side){
    const st=stageBox(i);if(!st)return {x:0,y:0,w:W,h:H,cx:W/2,cy:H/2};
    const h=st.half&&st.half[side]||{x:st.x,y:side==='rival'?st.y:st.y+st.h/2,w:st.w,h:st.h/2};
    return {x:h.x,y:h.y,w:h.w,h:h.h,cx:h.x+h.w/2,cy:h.y+h.h/2};
  }
  









  function floorOf(i,side){
    const k=pv('stageClip',i);if(!k||!(k.w>0&&k.h>0))return null;
    if(!side)return k;
    const h=halfOf(i,side),y0=Math.max(k.y,h.y),y1=Math.min(k.y+k.h,h.y+h.h);
    return y1>y0?{x:k.x,y:y0,w:k.w,h:y1-y0,r:k.r}:null;
  }
  function floorPath(c,i,D){
    const k=floorOf(i);if(!k)return false;const u=typeof D==='function'?D:(v=>v);
    roundBox(c,u(k.x),u(k.y),u(k.w),u(k.h),u(Math.max(0,Math.min(k.r,k.w/2,k.h/2))));return true;
  }
  



  function tideAt(i,side,x){
    const st=stageBox(i);if(!st)return {x:W/2,y:H/2,frac:0,inset:0,half:halfOf(i,side)};
    const h=halfOf(i,side),R0=pv('railOf',i,side),frac=R0&&Number.isFinite(R0.frac)?clamp(R0.frac,0,1):0,inset=10*(st.w||120)/120;
    const depth=clamp(frac*h.h,inset+2,h.h),y=side==='rival'?h.y+depth:h.y+h.h-depth;
    return {x:clamp(x==null?h.cx:x,st.x+inset+4,st.x+st.w-inset-4),y,frac,inset,half:h};
  }
  
  function handOf(i,side){
    const st=stageBox(i),cx=st?st.x+st.w/2:W/2;
    if(side==='you'){const h=anchors.hand;return {x:cx,y:h?h.y+Math.min(30,h.h*.4):(st?st.y+st.h+30:H-40)};}
    return {x:cx,y:st?st.y-14:10};
  }
  const actsOn=(i,side,filter)=>{const out=[];for(const r of acts.values())if(r.stageIdx===i&&(!side||r.side===side)&&(!filter||filter(r))){const g=geoOf(r.uid);if(g)out.push(g);}return out;};
  const performers=(i,side)=>actsOn(i,side,r=>r.type!=='attraction');
  const strongest=list=>list.slice().sort((a,b)=>b.s-a.s||a.y-b.y)[0];
  const openStages=()=>{const m=lastM,out=[];for(let i=0;i<3;i++)if(!(m&&m.stages&&m.stages[i]&&m.stages[i].closed))out.push(i);return out;};

  
  

  let snap=false;const SNAP_S=1.25;
  





  const CLOCK_EPS=1e-6;
  const at=(d,fn)=>{if(snap&&rm&&(d||0)<=SNAP_S)d=0;timers.push({at:T+Math.max(0,d||0),fn,ctx:CUR,snap});};
  

  let frames=0;
  const atNext=fn=>{timers.push({at:T,fn,ctx:CUR,snap,frame:frames});};
  

  function holdRows(list,d){
    if(rm||!(d>0))return;const u=T+d;
    for(const r of list){const k=String(r.uid);if(!(rowsUntil.get(k)>=u))rowsUntil.set(k,u);}
  }
  function effect(kind,id,fn){
    const c={id:++fxSeq,kind,ev:String(id==null?'':id),n:0,peak:0},prev=CUR;CUR=c;
    let d=0;try{d=fn()||0;}catch(error){report(error);}finally{CUR=prev;}
    effectCounts.set(c.id,c);if(effectCounts.size>64)effectCounts.delete(effectCounts.keys().next().value);
    note(kind,id);return d;
  }

  




  function rmStill(p){
    

    if(p.path){try{const q=p.path(.999,p);p.x=q[0];p.y=q[1];}catch(_){}}
    p.vx=p.vy=p.ax=p.ay=p.vr=0;p.path=null;p.sway=0;
    if(p.tick&&!p.rmTick)p.tick=null;
    if(!p.hold)p.life=p.rmLife||Math.min(p.life||.5,.5);
    if(p.rmA)return;
    let best=0,bu=0;for(let u=0;u<=1.0001;u+=.125){const a=kf(p.a,u);if(a>best+1e-3){best=a;bu=u;}}
    p.uFix=bu;
  }
  

  function rmEnv(p){const L=p.life||0;if(!(L>0))return 1;const t=Math.max(0,p.age);return clamp(Math.min(t/.08,(L-t)/Math.min(.3,L*.4)),0,1);}
  


  let lessonHide=[];
  function onHidden(x,y){
    if(!lessonHide.length||!G||!G.st)return false;
    for(const i of lessonHide){const g=G.st[i];if(g&&x>=g.x-8&&x<=g.x+g.w+8&&y>=g.y-14&&y<=g.y+g.h+14)return true;}
    return false;
  }
  



















  let covers=[],shut=[false,false,false],OVER=false;
  
  function homeOf(x,y){
    if(!G||!G.st)return -1;
    for(let i=0;i<3;i++){const g=G.st[i];if(g&&x>=g.x&&x<=g.x+g.w&&y>=g.y&&y<=g.y+g.h)return i;}
    return -1;
  }
  
  function readCovers(now){
    const was=shut;covers=[];shut=[false,false,false];
    if(!G||!G.st)return;
    for(let i=0;i<3;i++){
      const g=G.st[i],k=Math.min(1,Number(pv('curtainOf',i,now))||0);if(!g||!(k>0))continue;
      const L=pv('stageClip',i);if(!L||!(L.w>0&&L.h>0))continue;
      const s=(L.r/22)||1,cy=Number.isFinite(g.mid)?g.mid:g.y+g.h/2,band=k>=1?[cy-7*s,cy+7*s]:null;
      covers.push({i,k,L,band,x0:k>=1?g.x:L.x,x1:k>=1?g.x+g.w:L.x+L.w,y0:band?Math.min(L.y,band[0]):L.y,y1:band?Math.max(L.y+L.h,band[1]):L.y+L.h});
      if(k>=1)shut[i]=true;
    }
    for(let i=0;i<3;i++)if(shut[i]&&!was[i])shutStage(i);
  }
  function shutStage(i){
    for(const p of parts)if(!p.dead&&!p.over&&p.home===i){kill(p);stats.curtained++;}
    decals[i]=[];
  }
  
  function overCurtain(fn){const was=OVER;OVER=true;try{fn();}finally{OVER=was;}}
  
  function ctShut(inst){
    if(!shut[inst.stage]||inst.id==='grand_parade'||inst.id==='spotlight_flick')return false;
    if(inst.toStage!=null&&!shut[inst.toStage])return false;
    const a=inst.aimUid&&acts.get(String(inst.aimUid));if(a&&!shut[a.stageIdx])return false;
    const f=inst.from;if(f&&f.i!=null&&!shut[f.i])return false;
    return true;
  }
  const meetsCover=(b,c)=>!b||(b[0]<c.x1&&c.x0<b[2]&&b[1]<c.y1&&c.y0<b[3]);
  

  function coverPath(c,v){
    const L=v.L,r=Math.max(0,Math.min(L.r,L.w/2,L.h/2));
    const side=(x,w,left)=>{const q=Math.max(0,Math.min(r,w,L.h/2)),y=L.y,h=L.h;
      if(left){c.moveTo(x+w,y);c.lineTo(x+q,y);c.arcTo(x,y,x,y+q,q);c.lineTo(x,y+h-q);c.arcTo(x,y+h,x+q,y+h,q);c.lineTo(x+w,y+h);}
      else{c.moveTo(x,y);c.lineTo(x+w-q,y);c.arcTo(x+w,y,x+w,y+q,q);c.lineTo(x+w,y+h-q);c.arcTo(x+w,y+h,x+w-q,y+h,q);c.lineTo(x,y+h);}
      c.closePath();};
    if(v.k>=1){
      c.moveTo(L.x+r,L.y);c.arcTo(L.x+L.w,L.y,L.x+L.w,L.y+L.h,r);c.arcTo(L.x+L.w,L.y+L.h,L.x,L.y+L.h,r);c.arcTo(L.x,L.y+L.h,L.x,L.y,r);c.arcTo(L.x,L.y,L.x+L.w,L.y,r);c.closePath();
      if(v.band){const h=v.band[1]-v.band[0];c.rect(v.x0,v.band[0],L.x-v.x0,h);c.rect(L.x+L.w,v.band[0],v.x1-L.x-L.w,h);}
      return;
    }
    const hw=L.w/2*v.k;if(!(hw>0))return;
    side(L.x,hw,true);side(L.x+L.w-hw,hw,false);
  }
  
  function wipeCovers(reach){
    for(let n=0;n<covers.length;n++){
      const b=reach[n];if(b===undefined)continue;const v=covers[n];
      const x0=Math.max(v.x0,b?b[0]:-1e9)-1,y0=Math.max(v.y0,b?b[1]:-1e9)-1,x1=Math.min(v.x1,b?b[2]:1e9)+1,y1=Math.min(v.y1,b?b[3]:1e9)+1;
      if(!(x1>x0&&y1>y0))continue;
      ctx.save();base(ctx);ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-out';
      ctx.beginPath();ctx.rect(x0,y0,x1-x0,y1-y0);ctx.clip();
      ctx.beginPath();coverPath(ctx,v);ctx.fill();
      ctx.restore();stats.wiped++;
    }
  }
  function add(p){
    const c=CUR;
    if(lessonHide.length&&onHidden(Number(p.x)||0,Number(p.y)||0))return null;
    
    if(OVER)p.over=true;
    p.home=homeOf(Number(p.x)||0,Number(p.y)||0);
    if(!p.over&&p.home>=0&&shut[p.home]){stats.curtained++;return null;}
    
    if(rm&&(p.cos||p.flying||(p.draw&&p.draw._fig&&!p.rmFig)))return null;
    if(rm&&snap&&p.delay>0&&p.delay<=SNAP_S)p.delay=0;
    


    const fig=!!(p.draw&&p.draw._fig),over=!!c&&c.n>=BUDGET.perEffect;
    
    if(fig&&leaving.size){const q=leaving.get(p.draw._uid);if(q&&q.c!==c&&T<q.until)return null;}
    if(over&&!fig){stats.refused++;return null;}
    const n=live+statusDraws;
    if(p.cos&&n>BUDGET.cosmeticAbove){stats.refused++;return null;}
    if(n>=BUDGET.onScreen){
      if(!p.must&&!fig){stats.refused++;return null;}
      let k=-1;for(let j=0;j<parts.length;j++)if(parts[j].cos&&!parts[j].dead){k=j;break;}
      if(k>=0)kill(parts[k]);else if(!fig){stats.refused++;return null;}
    }
    if(c&&!over){c.n++;if(c.n>c.peak)c.peak=c.n;p.fx=c;}
    


    if(p.fol===undefined&&c&&c.fol&&!p.kept&&!(p.draw&&p.draw._uid&&p.draw._uid!==c.fol.uid))p.fol=c.fol;
    p.age=-(p.delay||0);p.born=T;p.vx=p.vx||0;p.vy=p.vy||0;p.rot=p.rot||0;
    if(rm)rmStill(p);
    if(p.trace){born.push({t:p.trace,x:+(+p.x||0).toFixed(1),y:+(+p.y||0).toFixed(1),h:p.traceH===undefined?null:+(+p.traceH).toFixed(1),T:+(T+(p.delay||0)).toFixed(3)});if(born.length>300)born.splice(0,100);}
    live++;if(p.under)liveUnder++;(pending||parts).push(p);
    return p;
  }
  function kill(p){if(p&&!p.dead){p.dead=true;live--;if(p.under)liveUnder--;if(p.fx)p.fx.n--;}}
  







  function step(DT){
    pending=[];
    const keep=[];
    for(const p of parts){
      if(p.dead)continue;
      if(p.kill){kill(p);if(p.onKill)try{p.onKill(p);}catch(_){}continue;}
      const dt=p.born===T?0:DT;
      p.age+=dt;
      if(p.age<0){keep.push(p);continue;}
      if(!p.started){p.started=true;if(p.onStart)try{p.onStart(p);}catch(_){}}
      const u=p.life?Math.min(1,p.age/p.life):0;
      try{
        if(p.tick)p.tick(p,dt,u);
        else if(p.path){const q=p.path(p.pe?EZ[p.pe](u):u,p);p.x=q[0];p.y=q[1];}
        else if(!rm){
          p.vx+=(p.ax||0)*dt;p.vy+=(p.ay||0)*dt;
          if(p.drag){const f=Math.exp(-p.drag*dt);p.vx*=f;p.vy*=f;}
          p.x+=p.vx*dt+(p.sway?Math.sin(p.age*(p.swf||7)+(p.ph||0))*p.sway*dt:0);p.y+=p.vy*dt;
          if(p.floor!==undefined&&p.y>p.floor){p.y=p.floor;p.vy=-Math.abs(p.vy)*(p.bounce||0);p.vx*=.55;p.vr=(p.vr||0)*.45;}
        }
      }catch(_){p.kill=true;}
      if(!rm)p.rot+=(p.vr||0)*dt;
      if(p.life&&p.age>=p.life-CLOCK_EPS){kill(p);if(p.onEnd)try{p.onEnd(p);}catch(_){}continue;}
      if(p.kill){kill(p);if(p.onKill)try{p.onKill(p);}catch(_){}continue;}
      keep.push(p);
    }
    parts=keep.concat(pending.filter(p=>!p.dead));pending=null;
  }
  
  


  let box=null;
  const grow=(x,y,r)=>{(box||(box=[])).push([x-r,y-r,x+r,y+r]);};
  const meets=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3];
  function joined(list){
    const out=[];
    for(const r of list){let q=r;for(let k=out.length-1;k>=0;k--)if(meets(out[k],q)){const o=out.splice(k,1)[0];q=[Math.min(o[0],q[0]),Math.min(o[1],q[1]),Math.max(o[2],q[2]),Math.max(o[3],q[3])];k=out.length;}out.push(q);}
    return out;
  }
  function base(c){c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);}
  




  function clear(){
    ctx.setTransform(1,0,0,1,0,0);
    if(fullClear||prevBox){ctx.clearRect(0,0,cv.width,cv.height);fullClear=false;}
  }
  














  const FX_PAD=6,FIG_ROOM=24;
  const pcLink=()=>{const o=globalThis.__PARK_PC_SHEETS__;if(o===true||o===false)return o;try{return document.documentElement.hasAttribute('data-rr-pc');}catch(_){return false;}};
  function fitBox(st,list){
    let r=null,whole=false;
    const add=(x0,y0,x1,y1)=>{if(r){if(x0<r[0])r[0]=x0;if(y0<r[1])r[1]=y0;if(x1>r[2])r[2]=x1;if(y1>r[3])r[3]=y1;}else r=[x0,y0,x1,y1];};
    for(const s of st){if(s.rect)add(s.rect[0],s.rect[1],s.rect[2],s.rect[3]);else if(s.r)add(s.x-s.r,s.y-s.r,s.x+s.r,s.y+s.r);else{whole=true;break;}}
    if(!whole)for(const p of list){
      const u=p.uFix!==undefined?p.uFix:(p.life?Math.min(1,p.age/p.life):0);
      if(kf(p.a,u)*(p.alpha===undefined?1:p.alpha)<=.004)continue;
      if(p.big){whole=true;break;}
      if(p.kept){add(p.kept[0],p.kept[1],p.kept[2],p.kept[3]);continue;}
      
      let px=p.x,py=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];px=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;py=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;}
      const k=Math.abs(kf(p.s,u)*Math.max(kf(p.sx,u),kf(p.sy,u))),e=(p.ext||(p.w||30)*1.2+20)*Math.max(1,k)*Math.max(1,fk)+FX_PAD;
      add(px-e,py-e,px+e,py+e);
      if(p.draw&&p.draw._fig){if(p._fbR==null){whole=true;break;}const q=p._fbR*Math.max(1,k/(p._fbK||1))+FIG_ROOM;add(px-q,py-q,px+q,py+q);}
    }
    if(whole)return [0,0,FW,FH];
    if(!r)return null;
    const x0=Math.max(0,Math.floor((r[0]+OX)*DPR)-2),y0=Math.max(0,Math.floor((r[1]+OY)*DPR)-2),x1=Math.min(FW,Math.ceil((r[2]+OX)*DPR)+2),y1=Math.min(FH,Math.ceil((r[3]+OY)*DPR)+2);
    return x1>x0&&y1>y0?[x0,y0,x1,y1]:null;
  }
  function fit(st,list){
    const B=fitBox(st,list);if(!B)return;
    let w=B[2]-B[0],h=B[3]-B[1],x0=B[0],y0=B[1];
    



    const pc=pcLink()&&cv.width>1&&cv.height>1,was=!!prevBox||pc,big=cv.width*cv.height;
    bOver=was&&big>1.6*w*h?bOver+1:0;
    if(was&&cv.width>=w&&cv.height>=h&&(pc||big<=4*w*h&&bOver<30)){w=cv.width;h=cv.height;x0=Math.max(0,Math.min(x0,FW-w));y0=Math.max(0,Math.min(y0,FH-h));}
    

    if((cv.width!==w||cv.height!==h)&&was&&(w>cv.width||h>cv.height)){const w2=Math.min(FW,Math.max(cv.width,Math.ceil(w*1.1))),h2=Math.min(FH,Math.max(cv.height,Math.ceil(h*1.1)));
      x0=Math.max(0,Math.min(x0-((w2-w)>>1),FW-w2));y0=Math.max(0,Math.min(y0-((h2-h)>>1),FH-h2));w=w2;h=h2;}
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;bOver=0;prevBox=null;fullClear=false;}
    else if(x0!==BX||y0!==BY)fullClear=true;
    







    BX=x0;BY=y0;layFx();
  }
  function draw(){
    const st=statusList();
    

    let over=live+st.length-BUDGET.onScreen;
    for(const pass of [p=>p.cos,p=>!p.must,()=>true]){if(over<=0)break;for(const p of parts){if(over<=0)break;if(!p.dead&&pass(p)){kill(p);over--;}}}
    keepHidden(parts,frameNow());
    
    const list=parts.filter(p=>p.age>=0&&!p.dead&&!p.under).sort((a,b)=>(a.z||0)-(b.z||0));
    fit(st,list);
    clear();box=null;let n=0;
    
    const ox=OX,oy=OY;OX=ox-BX/DPR;OY=oy-BY/DPR;
    try{
    

    const reach=covers.length?[]:null,late=reach?[]:null;
    
    const reached=(b,st)=>{for(let j=0;j<covers.length;j++){if((st!=null&&covers[j].i!==st)||!meetsCover(b,covers[j]))continue;const r=reach[j];if(r===null)continue;
      reach[j]=!b?null:r===undefined?[b[0],b[1],b[2],b[3]]:[Math.min(r[0],b[0]),Math.min(r[1],b[1]),Math.max(r[2],b[2]),Math.max(r[3],b[3])];}};
    


    const reachOf=(p,k)=>{
      if(p.big)return null;if(p.kept)return p.kept;if(p.draw&&p.draw._fig&&!p._fb)return null;
      
      let px=p.x,py=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];px=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;py=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;}
      const e=(p.ext||(p.w||30))*Math.max(1,Math.abs(k))*Math.max(1,fk),b=[px-e,py-e,px+e,py+e];
      return p._fb?[Math.min(b[0],p._fb[0]),Math.min(b[1],p._fb[1]),Math.max(b[2],p._fb[2]),Math.max(b[3],p._fb[3])]:b;
    };
    
    const overCover=(p,k)=>{
      if(!p.over&&!p.flying)return false;
      const b=reachOf(p,k);
      for(const c of covers)if(meetsCover(b,c)&&(p.over||p.home!==c.i))return true;
      return false;
    };
    let si=0;
    const drawStatus=upto=>{while(si<st.length&&(st[si].z||0)<=upto){const s=st[si++];try{ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';base(ctx);s.draw(ctx);ctx.restore();}catch(_){try{ctx.restore();}catch(_){}}if(s.rect)(box||(box=[])).push(s.rect);else if(s.r)grow(s.x,s.y,s.r);else fullClear=true;n++;
      if(reach)reached(s.rect||(s.r?[s.x-s.r,s.y-s.r,s.x+s.r,s.y+s.r]:null),s.st);}};
    
    const paint=(p,u,a,s,sx,sy)=>{
      ctx.globalAlpha=Math.min(1,a);ctx.globalCompositeOperation=p.blend||'source-over';
      
      let X=p.x,Y=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];X=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;Y=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;p._X=X;p._Y=Y;}
      const ks=fk!==1&&!(p.draw&&p.draw._fig)?fk:1;
      ctx.setTransform(DPR,0,0,DPR,(X+OX)*DPR,(Y+OY)*DPR);
      if(p.rot)ctx.rotate(p.rot);
      if(s*ks!==1||sx!==1||sy!==1)ctx.scale(s*sx*ks,s*sy*ks);
      p._fb=null;
      try{if(p.draw)p.draw(ctx,p,u);else sprite(ctx,p.k,p.w,p.ax0===undefined?.5:p.ax0,p.ay0===undefined?.5:p.ay0,p.tint,p.mix);}catch(_){}
      
      const e=(p.ext||(p.w||30)*1.2+20)*Math.max(1,Math.abs(s*Math.max(sx,sy)));
      if(p.big)fullClear=true;else if(p.kept)(box||(box=[])).push(p.kept);
      else{if(p._fb)(box||(box=[])).push(p._fb);grow(X,Y,e*Math.max(1,fk));}
      n++;
    };
    for(const p of list){
      drawStatus(p.z||0);
      const u=p.uFix!==undefined?p.uFix:(p.life?Math.min(1,p.age/p.life):0);
      const a=kf(p.a,u)*(p.uFix!==undefined?rmEnv(p):1)*(p.alpha===undefined?1:p.alpha)*(p.fol?p.fol()[3]:1);if(a<=.004)continue;
      const s=kf(p.s,u),sx=kf(p.sx,u),sy=kf(p.sy,u);p._k=s*Math.max(sx,sy);p._a=Math.min(1,a);
      if(reach&&overCover(p,p._k)){late.push([p,u,a,s,sx,sy]);continue;}
      paint(p,u,a,s,sx,sy);
      if(reach)reached(reachOf(p,p._k));
    }
    drawStatus(Infinity);
    if(reach){wipeCovers(reach);for(const q of late)paint(q[0],q[1],q[2],q[3],q[4],q[5]);}
    }finally{OX=ox;OY=oy;}
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.setTransform(1,0,0,1,0,0);
    prevBox=box?joined(box):null;stats.drawn=n;if(n>stats.peak)stats.peak=n;
    return n;
  }

  
  











  const HAND_MS=20,hidUntil=new Map();
  function hideTo(uid,until){uid=String(uid);hidUntil.set(uid,until);pv('hideFigure',uid,until);}
  function carry(g,ms){if(g&&!rm)hideTo(g.uid,frameNow()+Math.max(0,ms));}
  


  function frameNow(){return lastNow||performance.now();}
  












  const BOX_LIFE=.9,BOX_OPEN=.78,BOX_SOLID=.12,BOX_HOLD_MS=250,BOX_A=[[0,0],[.12,1]],BOX_S=[[0,.2],[.22,1.12,'out'],[.33,.94],[.42,1]];
  const boxes=new Map();
  let spawnAlpha=null;
  const boxPulse=()=>{if(typeof spawnAlpha!=='function')return 1;try{const v=Number(spawnAlpha(frameNow(),false));return v>0&&v<=1?v:1;}catch(_){return 1;}};
  function boxScan(){
    if(rm||!G||!usable(page)||!park||typeof park.giftBox!=='function')return;
    for(const t of G.tiles||[]){
      const el=t.tile,d=el&&el.dataset;
      if(!d||d.pending!=='1'||d.pendingKind!=='attraction'||boxes.has(el))continue;
      
      if(pv('giftBox',t.uid)!==true)continue;
      effect('setup-box',t.uid,()=>boxWaits(t));
    }
  }
  function boxWaits(t){
    const uid=String(t.uid),node=t.tile,g=geoOf(uid);if(!g)return 0;
    
    glow(g.cx,g.feet-g.s*.35,g.e*1.3,'gold',{life:.35,peak:.7});sparkles(g.cx,g.feet-g.s*.35,10,{v0:40,v1:100,g:50,l0:.35,l1:.6});
    smoke(g.cx,g.feet-4,4,{tint:'violet',mix:.25,w0:16,w1:24,spread:40,vy0:-14,vy1:-2});
    const box=add({k:'crate',x:g.cx,y:g.feet,w:g.e*.85,z:36,ext:g.e*2,must:true,box:uid,alpha:0,
      tick(p){
        
        const e=G&&G.by&&G.by[uid],d=node.dataset;
        if(!e||e.tile!==node||!d||d.pending!=='1'){p.kill=true;return;}
        
        const q=geoOf(uid);if(q){p.x=q.cx;p.y=q.feet;p.w=q.e*.85;p.ext=q.e*2;}
        hideTo(uid,frameNow()+BOX_HOLD_MS);
        p.alpha=kf(BOX_A,Math.min(1,p.age/BOX_LIFE))*boxPulse();
      },
      draw(c,p){const k=kf(BOX_S,Math.min(1,p.age/BOX_LIFE));c.scale(k,k);sprite(c,'crate',p.w,.5,.92);},
      onKill(p){if(boxes.get(node)===p)boxes.delete(node);}});
    if(!box)return 0;
    boxes.set(node,box);hideTo(uid,frameNow()+BOX_HOLD_MS);
    
    at(.25,()=>{if(box.dead&&!box.opened)return;const q=geoOf(box.opened||uid)||g;cue('crate');impact(q.cx,q.feet-4,{size:.7,fy:q.feet,shake:2});});
    return BOX_LIFE;
  }
  


  const handBack=g=>p=>carry(g,Math.max(0,p.life-Math.max(0,p.age))*1000-HAND_MS);
  function keepHidden(list,now){
    if(rm)return;
    let ends=null;
    for(const p of list){const u=p.draw&&p.draw._uid;if(!u||p.dead||!p.life||p.age<0)continue;const e=now+(p.life-p.age)*1000-HAND_MS;(ends||(ends=new Map())).set(u,Math.max(ends.get(u)||0,e));}
    if(ends)for(const [u,e] of ends)if(e>(hidUntil.get(u)||0))hideTo(u,e);
  }
  




  function drewAt(p,b,dk){if(p&&b.length===4){const q=p._fb=[b[0]/DPR-OX,b[1]/DPR-OY,b[2]/DPR-OX,b[3]/DPR-OY];p._dk=dk>0?dk:null;
    
    const cx=p.fol&&p._X!=null?p._X:p.x,cy=p.fol&&p._Y!=null?p._Y:p.y;
    p._fbR=Math.max(Math.abs(q[0]-cx),Math.abs(q[2]-cx),Math.abs(q[1]-cy),Math.abs(q[3]-cy));p._fbK=Math.max(1e-3,Math.abs(p._k||1));}}
  



















  const FOL_FADE_MS=200;
  


  function ride(g){const fol=rm?null:follow(g);if(CUR&&fol)CUR.fol=fol;return fol;}
  function follow(g,grow){
    const b0=g?pv('spotOf',g.uid):null;if(!b0||!(b0.k>0))return null;
    let at=-1,last=[0,0,1,1],lost=0;
    const f=()=>{const now=frameNow();if(at!==now){at=now;const b=pv('spotOf',g.uid);
      if(b&&b.k>0){lost=0;last=[b.fx-b0.fx,b.fy-b0.fy,grow===false?Math.min(1,b.k/b0.k):b.k/b0.k,1];}
      else{if(!lost)lost=now;last=[last[0],last[1],last[2],Math.max(0,1-(now-lost)/FOL_FADE_MS)];}}return last;};
    f.ax=b0.fx;f.ay=b0.fy;f.uid=String(g.uid);return f;
  }
  function figDraw(g,o){
    o=o||{};
    





    let dx=0,dy=0,got=false;
    const feet=()=>{if(got||!g)return;const q=g.fx!=null?g:geoOf(g.uid);if(q&&q.fx!=null&&q.fy!=null){dx=q.fx-g.cx;dy=q.fy-g.feet;got=true;}};
    feet();
    const f=(c,p)=>{
      if(!g)return;
      feet();
      const k=o.clip,b=[];
      if(k){
        const m0=c.getTransform();c.save();c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);c.beginPath();c.rect(k.x,k.y,k.w,k.h);c.clip();c.setTransform(m0);
        const O={x:dx,y:dy,scale:o.scale||1,rot:0,alpha:c.globalAlpha,bounds:b,k:kAt(o,p),act:!!o.act};
        pv('drawFigure',c,g.uid,O);tlCarried(c,g.uid,O,true);
        c.restore();drewAt(p,b,O.drawnK);return;
      }
      const O={x:dx,y:dy,scale:o.scale||1,rot:0,alpha:c.globalAlpha,bounds:b,k:kAt(o,p),act:!!o.act};
      
      
      const transit=p?.transit;
      if(transit&&abilityOn()&&abilities.includes(transit)&&tlLayer('flight')?.c){
        tlCarried(c,g.uid,O,false);
        const cr=TL_CARRY.get(g.uid);if(cr){cr.body=p;transit.frame=frames;return;}
      }
      pv('drawFigure',c,g.uid,O);tlCarried(c,g.uid,O,false);if(o.ice)icy(c,b);else if(o.green)sickly(c,b,typeof o.green==='function'?o.green(p):o.green);drewAt(p,b,O.drawnK);
    };
    f._fig=true;f._uid=g?String(g.uid):null;return f;
  }
  


  function icy(c,b){if(b.length!==4)return;c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha*=.42;c.fillStyle='rgb(150,215,255)';c.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);c.restore();}
  

  function sickly(c,b,a){if(b.length!==4||!(a>0))return;c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha*=Math.min(1,a);c.fillStyle='rgb(132,206,52)';c.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);c.restore();}
  
  function inStage(i,draw){
    const st0=stageBox(i);
    const w=(c,p,u)=>{const st=stageBox(i)||st0;if(!st){draw(c,p,u);return;}const m0=c.getTransform();c.save();c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);c.beginPath();
      if(c.roundRect)c.roundRect(st.x+7,st.y+7,st.w-14,st.h-14,20);else c.rect(st.x+7,st.y+7,st.w-14,st.h-14);c.clip();c.setTransform(m0);draw(c,p,u);c.restore();};
    w._fig=!!draw._fig;w._clip=draw._clip;w._uid=draw._uid;return w;
  }
  


  let ampBeads=[];
  
  let reticles=[];
  







  



  const GOLD_SOFT=.5;
  const BEAD_Q=33,BEAD_P=4;
  function beadStrip(){
    
    const t=tinted('fx-glow',rgb(COL.gold),.9),f=FRAMES['fx-glow'];if(!t||!f)return null;
    if(BEADS&&BEADS.dpr===DPR&&BEADS.of===TINTS_OF)return BEADS;
    const big=f[3]/f[7]*10*DPR,cell=2*Math.ceil(big/2+2),half=cell/2;
    const cv2=canvasOf(doc);cv2.width=cell*BEAD_Q;cv2.height=cell*BEAD_P*BEAD_P;const x=cv2.getContext('2d',{willReadFrequently:true});if(!x)return null;
    for(let j=0;j<BEAD_Q;j++){const wave=j/(BEAD_Q-1),d=f[3]/f[7]*(6+4*wave)*DPR;x.globalAlpha=.35+.55*wave;
      for(let fy=0;fy<BEAD_P;fy++)for(let fx=0;fx<BEAD_P;fx++)x.drawImage(t,0,0,f[3],f[4],j*cell+half+fx/BEAD_P-d/2,(fy*BEAD_P+fx)*cell+half+fy/BEAD_P-d/2,d,d);}
    const beads=BEADS={cv:cv2,cell,half,dpr:DPR,of:TINTS_OF};
    

    const bb=beads;if(typeof createImageBitmap==='function')try{createImageBitmap(cv2).then(b=>{if(BEADS===bb)bb.cv=b;},()=>{});}catch(_){}
    return beads;
  }
  function headOf(g){const b=pv('figureBox',g.uid);return b&&b.w>0&&b.h>0?[b.x+b.w/2,b.y]:[g.cx,g.head];}
  function ampTargets(r){const out=[];for(const q of acts.values())if(q!==r&&q.side===r.side&&q.stageIdx===r.stageIdx&&q.type!=='attraction'&&!q.entering)out.push(q);return out;}
  function ampLink(r,q){
    const a=geoOf(r.uid),b=geoOf(q.uid);if(!a||!b)return null;
    const A=headOf(a),B=headOf(b),y0=A[1]-4,y1=B[1]-4,dx=B[0]-A[0],cy=Math.min(y0,y1)-18-Math.abs(dx)*.18,len=Math.hypot(dx,y1-y0);
    return {n:Math.max(8,Math.round(len/7)),at:u=>[A[0]+dx*u,(1-u)**2*y0+2*(1-u)*u*cy+u*u*y1],mx:(A[0]+B[0])/2,my:(cy+Math.max(y0,y1))/2,r:Math.max(Math.abs(dx),Math.max(y0,y1)-cy)/2+30};
  }
  



  const ampLayers=new Set();let ampLayersVer=-1;
  function standDownAmpLinks(){
    if(ampLayersVer===gVer||!usable(page))return;ampLayersVer=gVer;
    for(let i=0;i<3;i++)for(const id of ['-amp','-ampf']){const el=board.querySelector('#st'+i+id);if(el&&!ampLayers.has(el)){ampLayers.add(el);el.style.visibility='hidden';
      try{if(typeof el.getAnimations==='function')for(const a of el.getAnimations({subtree:true}))a.cancel();}catch(_){}}}
    for(const el of ampLayers)if(!el.isConnected)ampLayers.delete(el);
  }
  
  















  function react(g,keys,ms,delay){
    if(!g||rm)return;
    const life=ms/1000,d=delay||0,bw=Math.max(g.s,g.w||0),bh=Math.max(g.s,(g.h||0)-2);
    

    const fx=g.fx!=null?g.fx:g.cx,fy=g.fy!=null?g.fy:g.feet,up=(g.reachUp||0)*1.09+8,sd=(g.reachSide||0)*1.05;
    const x0=Math.min(g.cx-bw*.65,fx-sd)-4,x1=Math.max(g.cx+bw*.65,fx+sd)+4,y0=Math.min(g.feet-bh*1.35,fy-up)-4,y1=Math.max(g.feet,fy)+bh*.02+2;
    const k={x:x0,y:y0,w:x1-x0,h:y1-y0},k0={x:k.x,y:k.y,w:k.w,h:k.h},kept=[k.x,k.y,k.x+k.w,k.y+k.h];
    








    const fol=follow(g),rideK=fol?()=>{const q=fol(),fk=q[2],ax=fol.ax,ay=fol.ay;
      k.x=ax+q[0]+(k0.x-ax)*fk;k.y=ay+q[1]+(k0.y-ay)*fk;k.w=k0.w*fk;k.h=k0.h*fk;kept[0]=k.x;kept[1]=k.y;kept[2]=k.x+k.w;kept[3]=k.y+k.h;}:null;
    add({x:g.cx,y:g.feet,life,delay:d+.02,z:30,sx:keys.sx,sy:keys.sy,fol:fol||null,
      tick:rideK||keys.tick?((p,dt,u)=>{if(rideK)rideK();if(keys.tick)keys.tick(p,u,g);}):null,
      onStart:handBack(g),
      draw:inStage(g.i,figDraw(g,{clip:k})),kept});
  }
  const flinch=(g,o)=>{o=o||{};const dd=o.dir||1;if(!g||rm)return;
    const run=()=>{if(drawn(g,'flinch')!=='code')return;react(g,{sx:[[0,1],[.2,1.12],[.55,.93],[1,1]],sy:[[0,1],[.2,.8],[.55,1.07],[1,1]],tick:(p,u)=>{p.x=g.cx+(u<.2?3*dd*u/.2:u<.55?3*dd-5*dd*(u-.2)/.35:-2*dd*(1-(u-.55)/.45));}},o.ms||420,0);};
    if(o.delay>0)at(o.delay,run);else run();};
  const hop=(g,h,delay,ms)=>react(g,{sx:[[0,1],[.15,1.08],[.45,.93],[.8,1.06],[1,1]],sy:[[0,1],[.15,.88],[.45,1.09],[.8,.92],[1,1]],tick:(p,u)=>{p.y=g.feet-(u>.15&&u<.8?Math.sin((u-.15)/.65*PI)*(h||6):0);}},ms||420,delay);
  





  function drawn(g,clip,o){if(!g||rm)return 'none';const r=pv('react',g.uid,clip,o||{});return r==='clip'||r==='none'?r:'code';}
  const clipInfo=(g,clip)=>g?pv('clipInfo',g.uid,clip)||null:null;
  

  function clipFig(g,clip,o){o=o||{};const dx=g&&g.fx!=null&&!o.centre?g.fx-g.cx:0,dy=g&&g.fy!=null&&!o.centre?g.fy-g.feet:0;
    const f=(c,p)=>{if(!g)return;const b=[],O={x:dx,y:dy,scale:1,rot:0,alpha:c.globalAlpha,clip,t:Math.max(0,p?p.age:0)+(o.t||0),centre:!!o.centre,bounds:b,k:kAt(o,p)};pv('drawFigure',c,g.uid,O);drewAt(p,b,O.drawnK);};f._fig=true;f._clip=clip;f._uid=g?String(g.uid):null;return f;}
  

  function kAt(o,p){const k=typeof o.k==='function'?o.k(p):o.k;return k>0?k:undefined;}

  
  const glow=(x,y,w,col,o)=>{o=o||{};return add({k:'fx-glow',x,y,w,life:o.life===undefined?.4:o.life,delay:o.delay,z:o.z===undefined?24:o.z,blend:'lighter',tint:col==='white'?null:colOf(col),mix:o.mix===undefined?.9:o.mix,
    a:o.a||[[0,o.peak===undefined?.9:o.peak],[1,0]],s:o.s||[[0,.5],[1,1.15,'out']],cos:o.cos,must:o.must,trace:o.trace});};
  function sparkles(x,y,n,o){
    o=o||{};
    for(let k=0;k<n;k++){
      const a=(o.dir===undefined?-PI/2:o.dir)+R(-(o.spread===undefined?PI:o.spread),o.spread===undefined?PI:o.spread),v=R(o.v0===undefined?40:o.v0,o.v1===undefined?120:o.v1);
      add({k:o.key||'fx-sparkle-gold',x:x+R(-3,3),y:y+R(-3,3),w:R(o.w0||6,o.w1||11),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:o.g===undefined?90:o.g,drag:o.drag===undefined?2.4:o.drag,
        life:R(o.l0||.45,o.l1||.9),delay:(o.delay||0)+R(0,o.jit||0),z:o.z===undefined?27:o.z,vr:R(-5,5),blend:o.blend||'lighter',tint:o.tint,
        s:[[0,.3],[.15,1.1],[1,.4]],a:[[0,1],[.6,1],[1,0]],cos:true});
    }
  }
  




  function stars(i,side,x,y,gain,o){
    o=o||{};
    if(!(gain>0))return 0;
    const m=lastM,stg=m&&m.stages&&m.stages[i];if(stg&&stg.closed&&!o.closed)return 0;
    const n=o.n||Math.max(3,Math.min(14,Math.round(gain/2))),gold=!!o.gold,col=gold?COL.gold:colOf(side);
    if(rm){at(o.delay||0,()=>{pv('pulseSign',i,side);cue('stars');const q=tideAt(i,side,null);add({k:'fx-glow',x:q.x,y:q.y,w:40,life:.5,z:40,blend:'lighter',tint:col,mix:.8,hold:false});});return .5;}
    const key=gold?'applause-star-gold':side==='rival'?'applause-star-red':'applause-star-blue';
    
    let longest=0,chimed=false;const burst=CUR;
    for(let k=0;k<n;k++){
      const ang=(o.dir===undefined?-PI/2:o.dir)+R(-1.25,1.25),sp=R(70,150),ta=R(.26,.4);
      const st={phase:0,bx:0,by:0,ex:0,ey:0,tb:.3,dx:0,dy:0,t0:0};
      longest=Math.max(longest,(o.delay||0)+k*(o.gap||.05)+1.2);
      add({k:key,w:o.w||14,x,y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,delay:(o.delay||0)+k*(o.gap||.05),life:6,z:40,rot:R(-.4,.4),vr:R(-5,5),must:true,flying:true,ext:40,
        s:[[0,.2],[.02,1.15,'out'],[.05,1]],
        tick(p,dt){
          if(st.phase===0){
            p.vy+=300*dt;const f=Math.exp(-2*dt);p.vx*=f;p.vy*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;
            if(p.age>=ta){
              
              const q=tideAt(i,side,p.x);
              born.push({t:'tide',i,side,x:+q.x.toFixed(1),y:+q.y.toFixed(1),lit:q.frac,T:+T.toFixed(3)});if(born.length>300)born.splice(0,100);
              st.ex=q.x;st.ey=q.y;st.bx=p.x;st.by=p.y;st.t0=p.age;
              st.tb=clamp(Math.hypot(st.ex-p.x,st.ey-p.y)/360,.16,.45);st.phase=1;
            }
          }else{
            
            st.ey=tideAt(i,side,st.ex).y;
            const u=Math.min(1,(p.age-st.t0)/st.tb),e=EZ.io(u),cx=(st.bx+st.ex)/2,cy=Math.min(st.by,st.ey)-26;
            const nx=(1-e)**2*st.bx+2*(1-e)*e*cx+e*e*st.ex,ny=(1-e)**2*st.by+2*(1-e)*e*cy+e*e*st.ey;
            st.dx=nx-p.x;st.dy=ny-p.y;p.x=nx;p.y=ny;
            if(u>=1){
              p.kill=true;pv('pulseSign',i,side);if(!chimed){chimed=true;cue('stars',burst);}
              glow(nx,ny,34,gold?'gold':side,{life:.3,peak:.7,cos:true});sparkles(nx,ny,2,{v0:30,v1:70,l1:.5});
            }
          }
        },
        draw(c,p){
          if(st.phase>0&&(st.dx||st.dy)){c.save();c.rotate(-p.rot+Math.atan2(st.dy,st.dx));c.globalCompositeOperation='lighter';sprite(c,'fx-trail',30,.96,.5,col,.85);c.restore();}
          c.save();c.globalCompositeOperation='lighter';sprite(c,'fx-glow',30,.5,.5,col,.7);c.restore();
          sprite(c,key,o.w||14);
        }});
    }
    return longest;
  }
  

  


  const TIX=[];
  function stub(x,y,side,o){
    o=o||{};
    const when=T+(o.delay||0);let at_=-1;
    if(G&&G.st)G.st.forEach((st,k)=>{if(st&&x>=st.x&&x<st.x+st.w)at_=k;});
    while(TIX.length&&TIX[0].t<when-2)TIX.shift();
    if(!o.must&&TIX.filter(q=>q.i===at_&&Math.abs(q.t-when)<.9).length>=3)return;
    TIX.push({t:when,i:at_});
    
    if(rm){add({k:side==='rival'?'ticket-stub-red':'ticket-stub-blue',x:x+10,y,w:o.big?17:12,delay:o.delay,life:.9,rmLife:.9,z:44,rot:.35,must:true,trace:'rm-stub'});return;}
    add({k:'fx-glow',x,y,w:o.big?44:32,life:.3,delay:o.delay,z:44,blend:'lighter',tint:colOf(side),mix:.7,a:[[0,.7],[1,0]],cos:true});
    add({k:side==='rival'?'ticket-stub-red':'ticket-stub-blue',x:x+10,y,w:o.big?17:12,delay:(o.delay||0)+.16,life:o.big?1.6:1.25,z:44,vx:R(14,34),vy:-30,ay:150,drag:.9,vr:R(5,9),sway:26,swf:8,a:[[0,1],[.75,1],[1,0]],flying:true});
  }
  
  function goldTicket(g,o){
    o=o||{};const d=o.delay||0;
    

    const y0=g.y+g.s*.3,y1=g.y+g.s+6;
    sparkles(g.cx,y0,6,{delay:d,v0:20,v1:50,l0:.3,l1:.5});
    add({x:g.cx,y:y0,life:.62,delay:d,z:45,path:u=>[g.cx,y0+(y1-y0)*EZ.in(clamp((u-.32)/.68,0,1))],rot:.12,vr:-.25,flying:true,trace:'gold',traceH:g.head,a:[[0,0],[.14,1]],s:[[0,.2],[.24,1.12,'out'],[.34,1]],draw(c){sprite(c,'ticket-gold',28);},
      onEnd:()=>{glow(g.cx,g.y+g.s+6,30,'gold',{life:.35});sparkles(g.cx,g.y+g.s+6,4,{v0:20,v1:60});}});
  }
  




  function crowdPop(i,side,x,y,n,o){
    o=o||{};
    


    


    if(o.plaque!==false){const h=halfOf(i,side),w=o.w||48,pc=popChip(i,side);let at0={x:h.cx,y:h.cy};
      if(pc){at0=clearSpot(i,h.cx,h.cy,w*.86,w*.8,{rect:h,rise:26,delay:o.delay,life:1.1});pc.layer.setAttribute('data-pfx-at','');pc.chip.style.left=(at0.x-pc.o[0]).toFixed(1)+'px';pc.chip.style.top=(at0.y-pc.o[1]).toFixed(1)+'px';
        born.push({t:'chip',x:+(pc.o[0]+parseFloat(pc.chip.style.left)).toFixed(1),y:+(pc.o[1]+parseFloat(pc.chip.style.top)).toFixed(1),T:+T.toFixed(3)});}
      add({k:'crowd-pop-plaque',x:at0.x,y:at0.y,w,delay:o.delay,life:1.06,rmLife:1.06,z:43,vy:-16,drag:1.2,trace:'plaque',s:rm?1:[[0,.1],[.14,1.25,'back'],[.25,1]],a:[[0,1],[.72,1],[1,0]]});}
    

    glow(x,y,46,side==='rival'?'rival':'gold',{delay:o.delay,life:.35,peak:.6});
    const d=stars(i,side,x,y,n,{delay:(o.delay||0)+.12,closed:o.closed});
    if(side==='you'&&n>=(o.front||10))at((o.delay||0)+.1,()=>frontConfetti(16,i));
    return d;
  }
  


  function frontConfetti(n,i){
    const st=stageBox(i),m=lastM;if(!st||(m&&m.stages&&m.stages[i]&&m.stages[i].closed))return;
    for(let k=0;k<n;k++){const left=k%2===0,x=left?st.x+st.w*.12:st.x+st.w*.88,y=st.y+st.h-st.w*.3,a=-PI/2+(left?R(.15,.55):-R(.15,.55)),v=R(170,260);
      add({k:pick(['r6:confetti-a','r6:confetti-b','r6:confetti-c']),x,y,w:R(9,13),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:260,drag:1.4,vr:R(-8,8),sway:30,swf:R(5,9),ph:R(0,6),
        life:R(1.3,1.8),delay:R(0,.1),z:52,a:[[0,0],[.06,1],[.8,1],[1,0]],s:[[0,.4],[.1,1]],cos:true,trace:'front'});}
  }
  function confetti(x,y,n,o){
    o=o||{};
    for(let k=0;k<n;k++){
      const a=(o.dir===undefined?-PI/2:o.dir)+R(-(o.spread||.7),o.spread||.7),v=R(o.v0||140,o.v1||280);
      add({k:pick(['r6:confetti-a','r6:confetti-b','r6:confetti-c']),x,y,w:R(8,13),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:240,drag:1.8,vr:R(-9,9),
        sway:26,swf:R(5,9),ph:R(0,6),life:R(1.2,1.9),delay:(o.delay||0)+R(0,.08),z:50,a:[[0,1],[.8,1],[1,0]],cos:true});
    }
  }
  function streamers(x,y,n,cols,o){
    o=o||{};
    for(let k=0;k<n;k++){
      const a=(o.dir===undefined?-PI/2:o.dir)+R(-.8,.8),v=R(120,220);
      add({k:'streamer-'+cols[k%cols.length],x,y,w:R(20,28),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:200,drag:2,rot:R(0,6),vr:R(-6,6),sway:20,ph:R(0,6),
        life:R(1.3,1.8),delay:(o.delay||0)+R(0,.1),z:49,a:[[0,1],[.8,1],[1,0]],cos:true});
    }
  }
  

  














  const haptic=typeof o.haptic==='function'?o.haptic:null,sound=typeof o.sound==='function'?o.sound:null;
  function cue(kind,ctx){
    const c=ctx||CUR,key=kind+':'+(c?c.ev+':'+(c.cues=(c.cues||0)+1):'free:'+(++fxSeq));
    stats.sounds.push({kind,key,t:+T.toFixed(3),at:Math.round(performance.now())});if(stats.sounds.length>200)stats.sounds.splice(0,100);
    if(sound)try{sound(kind,key);}catch(error){report(error);}
  }
  function shake(px,dur){
    if(px&&haptic)try{haptic();}catch(_){}
    if(rm||!px)return;
    dur=dur||.32;
    const keys=[];for(let k=0;k<=8;k++){const d=px*(1-k/8);keys.push({translate:R(-d,d).toFixed(1)+'px '+R(-d,d).toFixed(1)+'px'});}
    keys[8]={translate:'0px 0px'};
    stats.shakes++;
    for(const c of board.querySelectorAll('canvas'))if(c.animate&&(c===cv||getComputedStyle(c).pointerEvents==='none'))try{c.animate(keys,{duration:dur*1000,easing:'linear'});}catch(_){}
    

    if(o.surface&&typeof o.surface.animate==='function')try{o.surface.animate(keys,{duration:dur*1000,easing:'linear'});}catch(_){}
  }
  const hitStop=ms=>{if(!rm)hold=Math.max(hold,ms/1000);};
  function impact(x,y,o){
    o=o||{};const z=o.size||1;
    add({k:'fx-starburst',x,y,w:56*z,life:rm?.5:.3,z:30,blend:'lighter',rot:R(0,6.28),tint:o.tint?colOf(o.tint):null,mix:.55,
      s:rm?1:[[0,.35],[.35,1.1,'out'],[1,1.25]],a:rm?1:[[0,1],[.4,.9],[1,0]],must:true});
    glow(x,y,84*z,o.tint||'white',{life:.34,z:29});
    if(o.ring!==false)add({k:'fx-ground-ring',x,y:o.fy===undefined?y:o.fy,w:62*z,life:.45,z:4,s:[[0,.3],[1,1.3,'out']],a:[[0,.8],[1,0]],cos:true});
    for(let k=0;k<(o.dust===undefined?3:o.dust);k++)add({k:pick(['fx-dust-1','fx-dust-2']),x:x+R(-6,6),y:(o.fy===undefined?y:o.fy)-2,w:R(16,24)*z,vx:R(-45,45),vy:R(-26,-6),drag:3,
      life:R(.5,.8),z:22,s:[[0,.5],[1,1.4,'out']],a:[[0,.8],[1,0]],cos:true});
    if(o.shake)shake(o.shake);
    if(o.stop)hitStop(o.stop);
  }
  


  function decal(i,key,x,y,w,life,o){
    o=o||{};life=life||4.5;
    const list=decals[i]=(decals[i]||[]).filter(q=>!q.dead&&q.age<q.life);
    while(list.length>=BUDGET.decalsPerStage){const old=list.shift();old.age=Math.max(old.age,old.life*.9);}
    const top=o.alpha===undefined?.85:o.alpha;
    const p=add({k:key,x,y,w,life,delay:o.delay,z:-5,a:[[0,0],[.05,top],[.7,top],[1,0]],s:o.s||[[0,.55],[.07,1,'out']],tint:o.tint,mix:o.mix,must:true,decal:true,
      under:true,ext:w*.56,extY:w*.3});
    if(p)list.push(p);return p;
  }
  function shadowUnder(from,to,w,dur,o){
    o=o||{};
    add({x:from.x,y:from.y,life:dur,delay:o.delay,z:4,path:u=>[from.x+(to.x-from.x)*u,from.y+(to.y-from.y)*u],a:[[0,0],[.15,.38],[1,.45]],flying:true,
      draw(c,p,u){c.fillStyle='#0c0618';c.beginPath();c.ellipse(0,0,w*(.3+.2*Math.sin(u*PI)),w*.12,0,0,7);c.fill();}});
  }
  



  function throwProp(key,from,to,o){
    o=o||{};
    const dur=o.dur||clamp(Math.hypot(to.x-from.x,to.y-from.y)/900,.35,.55),arc=o.arc===undefined?70:o.arc,w=o.w||26;
    if(rm){const p=add({k:key,x:to.x,y:to.y,w,life:.5,delay:o.delay,z:31});if(o.onHit)at((o.delay||0)+.5,o.onHit);return p;}
    const cx=(from.x+to.x)/2,cy=Math.min(from.y,to.y)-arc;
    const B2=(a,b,c2,u)=>(1-u)**2*a+2*(1-u)*u*b+u*u*c2;
    if(o.shadow!==false)shadowUnder({x:from.x,y:from.y+8},{x:to.x,y:o.floorY===undefined?to.y+10:o.floorY},w,dur,{delay:o.delay});
    const p=add({x:from.x,y:from.y,w,life:dur+(o.hover||0),delay:o.delay,z:33,vr:o.spin===undefined?5:o.spin,rot:o.rot0===undefined?-.4:o.rot0,must:true,ext:w*3,a:o.a,trace:o.trace,
      tick(q,dt){const u=Math.min(1,q.age/dur),d=o.track&&o.track()||to;if(u<1){q.x=B2(from.x,cx,d.x,u);q.y=B2(from.y,cy,d.y,u);}else{q.x=d.x+Math.sin(q.age*14)*1.5;q.y=d.y+Math.cos(q.age*9)*1.5;q.vr=1.5;}},
      s:o.s||[[0,.5],[.5*dur/(dur+(o.hover||0)),1.2],[dur/(dur+(o.hover||0)),1]],
      sx:o.wobble?[[0,1],[.25,1.12],[.5,.9],[.75,1.1],[1,.95]]:1,sy:o.wobble?[[0,1],[.25,.9],[.5,1.1],[.75,.9],[1,1.05]]:1,
      onEnd:()=>{if(o.onHit)o.onHit();},
      draw(c,q){
        const u=Math.min(1,q.age/dur);
        if(u<1){const dx=2*(1-u)*(cx-from.x)+2*u*(to.x-cx),dy=2*(1-u)*(cy-from.y)+2*u*(to.y-cy);
          c.save();c.rotate(-q.rot+Math.atan2(dy,dx));c.globalCompositeOperation='lighter';c.globalAlpha*=.7;sprite(c,'fx-trail',w*2.2,.9,.5,colOf(o.trail||'warm'),.8);c.restore();}
        sprite(c,key,w);
      }});
    return p;
  }
  

  function release(i,side){
    const f=handOf(i,side);
    glow(f.x,f.y,76,'gold',{life:.35,peak:.8});glow(f.x,f.y,40,'white',{life:.25});
    add({k:'fx-gold-dust',x:f.x,y:f.y,w:46,life:.8,z:34,vy:side==='you'?-40:40,drag:2,blend:'lighter',s:[[0,.6],[1,1.3]],a:[[0,1],[1,0]],cos:true});
    sparkles(f.x,f.y,8,{v0:60,v1:140,g:140});
    return f;
  }
  


  


  function settleGlow(g,side,dur,o){
    o=o||{};const c0=colOf(side),d=o.delay||0;
    if(!rm)at(d+dur,()=>{add({k:'fx-floor-pool',x:g.cx,y:g.feet-2,w:g.e*1.35,life:.45,z:2,blend:'lighter',tint:c0,mix:.55,trace:'settle',a:[[0,.8],[1,0]]});sparkles(g.cx,g.feet-4,5,{v0:25,v1:60,g:40,l0:.3,l1:.5});});
  }
  function smoke(x,y,n,o){
    o=o||{};
    for(let k=0;k<n;k++)add({k:pick(['fx-smoke-1','fx-smoke-2','fx-smoke-3']),x:x+R(-8,8),y:y+R(-3,3),w:R(o.w0||18,o.w1||28),vx:R(-1,1)*(o.spread===undefined?40:o.spread),vy:R(o.vy0===undefined?-30:o.vy0,o.vy1===undefined?-8:o.vy1),
      drag:2.2,life:R(o.l0||.7,o.l1||1.1),delay:(o.delay||0)+R(0,o.jit===undefined?.08:o.jit),z:o.z===undefined?23:o.z,tint:o.tint?colOf(o.tint):null,mix:o.mix===undefined?.35:o.mix,rot:R(0,6),
      s:[[0,.45],[1,1.5,'out']],a:[[0,0],[.15,o.peak===undefined?.75:o.peak],[1,0]],cos:!o.must,must:!!o.must});
  }
  function dizzy(g,dur,o){
    o=o||{};
    for(let k=0;k<3;k++)add({k:'dizzy-star',x:g.cx,y:g.head,w:8,life:dur,delay:o.delay,z:46,flying:true,a:[[0,0],[.08,1],[.85,1],[1,0]],
      path:(u,p)=>{const a=p.age*7+k*2.09;return [g.cx+Math.cos(a)*g.s*.3,g.head-4+Math.sin(a)*g.s*.09];}});
  }
  
  function fireworks(x,o){
    o=o||{};const st=stageBox(o.i===undefined?0:o.i),y=o.y===undefined?Math.max(-OY+18,(st?st.y:20)-R(4,40)):o.y;
    const pal=o.pal||[pick([[255,214,90],[255,120,160],[110,210,255],[180,255,140]]),[255,240,200]];
    glow(x,y,60,pal[0],{life:.5,delay:o.delay,peak:.8,z:51,trace:o.trace});
    const n=o.n||16;
    for(let k=0;k<n;k++){const a=k/n*TAU+R(-.08,.08),v=R(70,120);add({k:'fx-sparkle-gold',x,y,w:R(6,9),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:60,drag:1.6,life:R(.8,1.2),delay:o.delay,z:51,blend:'lighter',tint:pal[k%2],mix:.6,
      s:[[0,.4],[.2,1.1],[1,.4]],a:[[0,1],[.7,.9],[1,0]],cos:true});}
  }
  function rocket(x0,y0,x1,y1,o){
    o=o||{};const dur=o.dur||.55,k=o.big?1.7:1;
    add({x:x0,y:y0,life:dur,delay:o.delay,z:51,flying:true,onEnd:()=>(o.big?bigBurst(x1,y1,{pal:o.pal,trace:o.trace}):fireworks(x1,{y:y1,pal:o.pal,i:o.i,n:o.n,trace:o.trace})),
      tick(p,dt,u){p.x=x0+(x1-x0)*u;p.y=y0+(y1-y0)*EZ.out(u);if(Math.random()<.45)smoke(p.x,p.y+4,1,{w0:6*k,w1:10*k,vy0:4,vy1:14,l0:.4,l1:.7,spread:6,z:50,tint:'grey'});
        if(o.big&&Math.random()<.6)add({k:'fx-sparkle-gold',x:p.x+R(-2,2),y:p.y+4,w:R(5,8),vx:R(-20,20),vy:R(20,60),ay:120,life:R(.3,.5),z:50,blend:'lighter',a:[[0,1],[1,0]],cos:true});},
      draw(c){c.globalCompositeOperation='lighter';sprite(c,'fx-glow',14*k,.5,.5,COL.warm,.9);if(o.big)sprite(c,'fx-glow',8);c.rotate(Math.atan2(y1-y0,x1-x0));sprite(c,'fx-streak',22*k,.95,.5,COL.warm,.6);}});
  }
  

  function bigBurst(x,y,o){
    o=o||{};const pal=o.pal||[pick([[255,214,90],[255,120,160],[110,210,255],[180,255,140]]),[255,240,200]],n=o.n||20,d=o.delay||0;
    glow(x,y,80,pal[0],{life:.45,delay:d,peak:.85,z:51,mix:.8});add({k:'fx-flare',x,y,w:44,life:.3,delay:d,z:52,blend:'lighter',a:[[0,1],[1,0]],s:[[0,.3],[.3,1.1,'out'],[1,.8]],trace:o.trace});
    for(let k=0;k<n;k++){const a=k/n*TAU+R(-.1,.1),v=R(90,150);add({k:'fx-sparkle-gold',x,y,w:R(8,12),vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:70,drag:1.7,life:R(.9,1.3),delay:d,z:51,blend:'lighter',tint:pal[k%2],mix:.55,
      s:[[0,.4],[.15,1.15],[1,.4]],a:[[0,1],[.65,.9],[1,0]],cos:true});}
  }
  





  function move(g,toIdx,side,o){
    o=o||{};if(!g)return 0;
    

    const L=landings.get(String(g.uid)),mine=L&&!L.done&&L.toIdx===toIdx?L:null,ended=()=>!!(mine&&mine.ended);
    if(mine)mine.claimed=true;
    


    const was=mine&&mine.from;if(was&&g.i===toIdx&&was.i!==toIdx)g=was;
    const src=was&&was.i===g.i?was:g,stand=mine&&mine.stand;
    const dur=o.dur||.45,from={x:src.cx,y:src.feet},d=o.delay||0;
    

    const k0=src.k,kTo=()=>{const q=pv('spotOf',g.uid);return q&&q.k>0?q.k:k0;};
    const kFly=k0>0?p=>{const u=p&&p.life?clamp(p.age/p.life,0,1):0;const k=k0+(kTo()-k0)*EZ.io(u);return o.ability?k*o.ability.size(EZ.io(u))/o.ability.flyer.u:k;}:undefined;
    


    const ox=g.fx!=null?g.fx-g.cx:0,oy=g.fy!=null?g.fy-g.feet:0;
    const seatIn=n=>{const q=pv('spotOf',g.uid);return q&&q.fx!=null&&q.fy!=null?{x:q.fx-ox,y:q.fy-oy}:{x:n.x+n.w/2,y:n.y+n.h-2};};
    

    let seatWas=null;
    const dest=()=>{const n=G&&G.by&&G.by[g.uid];if(n&&n.stage===toIdx)return seatWas=seatIn(n);if(seatWas)return seatWas;if(ended())return mine.spot||(mine.spot=freeFeet(toIdx,side,g));const h=halfOf(toIdx,side);return {x:h.cx,y:h.cy+g.s*.4};};
    
    const landed=t=>{const n=G&&G.by&&G.by[g.uid];return n&&n.stage===toIdx&&!ended()?geoOf(g.uid)||geoAt(g,t.x,t.y,toIdx):geoAt(g,t.x,t.y,toIdx);};
    if(rm){at(d,()=>{const t=dest();add({k:'fx-dust-ring',x:t.x,y:t.y,w:g.e*1.3,life:.5,z:22});if(mine)runLanding(mine,landed(t));});return d+.5;}
    if(!o.ability)for(let k=0;k<3;k++)add({k:'fx-streak',x:src.cx+R(-6,6),y:src.cy+R(-8,8),w:26,life:.3,delay:d,z:30,blend:'lighter',rot:PI,a:[[0,.8],[1,0]],cos:true});
    const SQUASH=.35;
    at(d+.02,()=>carry(g,(dur+SQUASH)*1000+40));
    
    holdRows([g],d+dur+SQUASH+.1);
    
    pv('holdHalf',g.i,g.side,(d+.3)*1000);
    let to=dest();
    const transit=o.ability&&o.ability.kind!=='push'?o.ability:null;
    if(transit){transit.carried=g.uid;if(stand)stand.transit=transit;}
    if(o.ability){o.ability.toX=to.x/o.ability.unit;o.ability.toY=to.y/o.ability.unit;}
    else shadowUnder({x:from.x,y:from.y},to,g.s,dur,{delay:d});
    

    const tumble=o.slide?'code':drawn(g,'tumble',{until:(d+dur+.02)*1000});
    const fig=tumble==='clip'?clipFig(g,'tumble',{centre:true,k:kFly}):figDraw(g,{k:kFly}),draw=o.badge?(()=>{const f=(c,p,u)=>{fig(c,p,u);c.save();c.translate(g.s/2-6,-g.s+6);sprite(c,o.badge,13);c.restore();};f._fig=true;f._uid=fig._uid;return f;})():fig;
    
    const fly=add({transit,x:from.x,y:from.y,life:dur,delay:d+.02,z:36,vr:tumble==='clip'?0:o.spin===undefined?11:o.spin,ext:g.s*2,flying:true,
      onStart:()=>{if(stand){kill(stand);mine.stand=null;}},
      tick(p,dt,u){to=dest();if(o.ability){o.ability.fly(p,EZ.io(u),to);return;}const e=EZ.io(u),cx=(from.x+to.x)/2,cy=Math.min(from.y,to.y)-(o.arc===undefined?90:o.arc);p.x=(1-e)**2*from.x+2*(1-e)*e*cx+e*e*to.x;p.y=(1-e)**2*from.y+2*(1-e)*e*cy+e*e*to.y;if(o.onTick)o.onTick(p);},
      draw,s:o.ability?1:[[0,1],[.5,1.15],[1,1]],
      onEnd:()=>{
        if(!o.ability)add({k:'fx-dust-ring',x:to.x,y:to.y,w:g.e*1.3,life:.5,z:22,s:[[0,.4],[1,1.2,'out']],a:[[0,.9],[1,0]]});
        const land=Object.assign({},g,{cx:to.x,feet:to.y,head:to.y-g.s*.78,x:to.x-g.s/2,y:to.y-g.s});
        const seat=()=>{const n=G&&G.by&&G.by[g.uid];return n&&n.stage===toIdx?seatIn(n):null;};
        

        if(seat()){add({transit,x:to.x,y:to.y,life:SQUASH,z:35,draw:figDraw(g),tick(p){const q=seat();if(!q){p.kill=true;return;}p.x=q.x;p.y=q.y;},
          sx:[[0,1.25],[.34,.9],[.7,1.04],[1,1]],sy:[[0,.75],[.34,1.1],[.7,.97],[1,1]],ext:g.s*1.5});carry(g,SQUASH*1000-HAND_MS);}
        
        if(!ended()&&!o.ability)dizzy(land,.6);
        stub(to.x,to.y-g.s*.95,side);
        if(o.badge)add({k:o.badge,x:to.x+g.s/2-6,y:to.y-g.s+6,w:13,life:.5,z:47,s:[[0,1],[.5,1],[1,0,'in']]});
        if(o.onLand)o.onLand(land);
        if(mine)runLanding(mine,landed(to));
      }});
    if(!fly&&stand)at(d+.02,()=>{kill(stand);if(mine.stand===stand)mine.stand=null;});
    return d+dur;
  }
  








  const landings=new Map();
  












  const STAND_S=1.6,movedFrom=new Map();
  
  function stoodAt(uid){const L=landings.get(String(uid));return L&&!L.done&&L.from?L.from:geoOf(uid);}
  function fromOf(uid,toIdx){const g=geoOf(uid);if(g&&g.i!==toIdx)return g;const w=movedFrom.get(String(uid));return w&&w.g.i!==toIdx&&T-w.t<1?w.g:null;}
  function standIn(g){
    if(rm||!g)return null;
    const p=add({x:g.cx,y:g.feet,life:STAND_S,z:35,must:true,stood:true,ext:g.s*1.5,draw:figDraw(g,{k:g.k,act:true}),tick(){pv('holdHalf',g.i,g.side,320);}});
    if(p)hideTo(g.uid,frameNow()+STAND_S*1000-HAND_MS);
    return p;
  }
  
  function geoAt(g,x,feet,i){
    const dx=x-g.cx,dy=feet-g.feet,b=g._box;
    return Object.assign({},g,{i,cx:x,feet,cy:g.cy+dy,head:g.head+dy,x:g.x+dx,y:g.y+dy,fx:g.fx!=null?g.fx+dx:null,fy:g.fy!=null?g.fy+dy:null,
      _box:b?Object.assign({},b,{x:b.x+dx,y:b.y+dy,stage:i}):b,_ver:-1});
  }
  
  function freeFeet(i,side,g){const q=spotIn(i,side,g.s*.9,g.s,null);return {x:q.x,y:q.y+g.s/2};}
  


  function shoveTo(here,side){
    const key=side==='you'?'exactYou':'exactRiv',m=lastM||{};
    const to=(m.stages||[]).filter(s=>!s.closed&&s.idx!==here).sort((a,b)=>(Number(a[key])||0)-(Number(b[key])||0)||a.idx-b.idx)[0];
    return to?to.idx:null;
  }
  




  function punchWay(g,to){
    if(g&&to!=null&&to!==g.i){const a=stageBox(to),b=stageBox(g.i),s=a&&b?Math.sign(a.x+a.w/2-(b.x+b.w/2)):Math.sign(to-g.i);if(s)return {x:s,y:0};}
    return {x:0,y:g&&g.side==='you'?1:-1};
  }
  
  const koWays=new Map();
  




  function koWay(g,r,dep){
    const k=koWays.get(String(g.uid));if(k&&T-k.t<4)return k.w;
    return punchWay(g,dep&&dep.exit&&dep.exit.shove&&!(r&&r.huge)?shoveTo(g.i,g.side):null);
  }
  


  function knockedOut(g,inst){
    const was=inst&&inst.sendTo,to=was!=null&&was!==g.i&&openStages().includes(was)?was:shoveTo(g.i,g.side),w=punchWay(g,to);
    koWays.set(String(g.uid),{w,t:T});if(koWays.size>24)koWays.delete(koWays.keys().next().value);
    return {to,w};
  }
  function armLanding(L){
    if(L.armed)return;L.armed=true;
    at(1,()=>{if(!L.claimed)runLanding(L,null);});
    at(3,()=>{if(!L.done)runLanding(L,null);});
  }
  function runLanding(L,land){
    if(!L||L.done)return;L.done=true;
    if(landings.get(L.uid)===L)landings.delete(L.uid);
    
    if(L.stand){const st=L.stand;L.stand=null;if(!st.dead){kill(st);hideTo(L.uid,0);}}
    if(!L.fns.length)return;
    if(!land){
      const g=lastGeo.get(L.uid)||geoOf(L.uid);
      if(g){const f=freeFeet(L.toIdx,L.side,g);land=geoAt(g,f.x,f.y,L.toIdx);}
      else{const h=halfOf(L.toIdx,L.side),s=Math.max(24,Math.min(h.w,h.h)*.4);land={uid:L.uid,i:L.toIdx,side:L.side,x:h.cx-s/2,y:h.cy-s/2,s,e:Math.max(s,42),cx:h.cx,cy:h.cy,feet:h.cy+s/2,head:h.cy-s*.3,w:s,h:s,fx:null,fy:null,reachUp:0,reachSide:0,card:'',_ver:-1,_box:null};}
    }
    for(const fn of L.fns){try{fn(land);}catch(error){report(error);}}
  }

  
  function iceGrow(r){return rm||r.iceAt===undefined?1:clamp((T-r.iceAt)/.3,0,1);}
  




  function domeBox(r,g,key){
    const e=g&&(g._at||g._box),f=FRAMES[key];if(!e||!f||!(e.w>0))return null;
    const M=pv('markGeo',e.w,!!(r&&r.huge),e.h),D=M&&M.dome;if(!D)return null;
    const bw=2*D.R,bh=D.cy+D.ry-D.top,w=bw*f[7]/f[3];
    return {x:e.x+D.cx,y:e.y+D.cy+D.ry,w,sy:bh/(f[4]*w/f[7]),ax:(f[5]+f[3]/2)/f[7],ay:(f[6]+f[4])/f[8],bw,bh};
  }
  function statusList(){
    const out=[];statusDraws=0;ampBeads=[];reticles=[];
    if(!G)return out;
    const clock=lastClock;
    for(const r of acts.values()){
      
      if(shut[r.stageIdx])continue;
      const g=geoOf(r.uid);if(!g)continue;
      if(r.frozenUntil>clock&&T>=(r.iceAt===undefined?-1:r.iceAt)){
        const k=iceGrow(r);
        const B=domeBox(r,g,'ice-block-front');
        if(B)out.push({z:39,st:r.stageIdx,x:B.x,y:B.y-B.bh/2,r:Math.max(B.bw,B.bh),draw(c){c.translate(B.x,B.y);c.globalAlpha=.92;c.scale(1,EZ.out(k)*B.sy);sprite(c,'ice-block-front',B.w,B.ax,B.ay);}});
        else out.push({z:39,st:r.stageIdx,x:g.cx,y:g.feet-g.s*.4,r:g.s*1.2,draw(c){c.translate(g.cx,g.feet+1);c.globalAlpha=.92;c.scale(1,EZ.out(k));sprite(c,'ice-block-front',g.s*1.1,.5,.92);}});
      }
      


      
      

      if(r.ampSource&&!r.entering)for(const q of ampTargets(r)){
        const L=ampLink(r,q);if(!L)continue;const n=L.n,pts=[];for(let k=1;k<n;k++)pts.push(L.at(k/n));ampBeads.push({from:r.uid,to:q.uid,a:L.at(0),b:L.at(1),pts});
        out.push({z:30,st:r.stageIdx,x:L.mx,y:L.my,r:L.r,draw(c){c.globalCompositeOperation='lighter';const base=c.globalAlpha,B=beadStrip();if(!B)return;c.globalAlpha=base*GOLD_SOFT;
          
          c.setTransform(1,0,0,1,0,0);
          for(let k=1;k<n;k++){const u=k/n,q2=pts[k-1],wave=rm?.5:.5+.5*Math.sin(T*7-u*9),j=Math.round(wave*(BEAD_Q-1));
            const X=(q2[0]+OX)*DPR*BEAD_P,Y=(q2[1]+OY)*DPR*BEAD_P,xq=Math.round(X),yq=Math.round(Y),fx=((xq%BEAD_P)+BEAD_P)%BEAD_P,fy=((yq%BEAD_P)+BEAD_P)%BEAD_P;
            c.drawImage(B.cv,j*B.cell,(fy*BEAD_P+fx)*B.cell,B.cell,B.cell,(xq-fx)/BEAD_P-B.half,(yq-fy)/BEAD_P-B.half,B.cell,B.cell);}
          c.globalAlpha=base;}});
      }
    }
    
    ctFrame=ctLive();
    for(const inst of ctFrame){const r=inst.rect,b=stageBox(inst.stage);out.push({z:43.5,x:b?b.x+b.w/2:W/2,y:b?b.y+b.h/2:H/2,rect:r,draw(c){ctPaint(c,inst,'over');}});}
    ctStills(out);
    

    for(const c0 of casts.values()){
      if(c0.done||!c0.pendingNow||!c0.aimUid||c0.classic)continue;const g=geoOf(c0.aimUid);if(!g||shut[g.i])continue;
      const red=c0.owner==='rival',spin=rm?0:T*2.2,br=rm?rmBreath(c0):1,A=aimOn(g);
      reticles.push({uid:String(c0.aimUid),x:+A.x.toFixed(1),y:+A.y.toFixed(1),s:+A.s.toFixed(1)});
      out.push({z:44,st:g.i,x:A.x,y:A.y,r:A.s,draw(c){c.globalAlpha*=br;c.translate(A.x,A.y);c.rotate(spin);if(red)sprite(c,'lock-reticle',A.s*.95,.5,.5,COL.rival,.55);else sprite(c,'lock-reticle',A.s*.95,.5,.5,COL.you,.45);}});
      out.push({z:2,st:g.i,x:A.x,y:g.feet,r:A.s,draw(c){c.translate(A.x,g.feet-1);sprite(c,red?'aim-ring-red':'aim-ring-blue',A.ring);}});
    }
    



    for(const z of zones.values()){
      if(!(z.until>clock)||shut[z.stageIdx])continue;
      
      if(CT.size&&ctFrame.some(q=>q.hitT!=null&&q.stage===z.stageIdx&&q.caster===z.owner&&(q.id==='amp_up'?z.kind==='amp':q.id==='stink_cloud'&&z.kind==='cut')))continue;
      const h=halfOf(z.stageIdx,z.kind==='amp'?z.owner:other(z.owner));
      const fade=rm?.7:Math.min(1,(T-z.t0)/.5)*Math.min(1,(z.until-clock)/600)*.75;
      out.push({z:-4,st:z.stageIdx,x:h.cx,y:h.cy,r:Math.max(h.w,h.h),draw(c){if(floorPath(c,z.stageIdx))c.clip();c.globalAlpha=fade;c.translate(h.cx,h.cy);c.scale(h.w/100,h.h/(z.kind==='amp'?512*100/171:512*100/171));sprite(c,z.kind==='amp'?'zone-amp':'zone-stink',100);}});
    }
    
    aimRing=null;
    if(aim&&aim.uid){const g=geoOf(aim.uid);if(g){const u=rm?1:clamp((T-aim.t0)/.15,0,1),k=1.3-.3*EZ.out(u),A=aimOn(g);
      
      out.push({z:2,st:g.i,x:A.x,y:g.feet,r:A.s*1.4,draw(c){c.globalAlpha*=u;c.translate(A.x,g.feet-1);c.scale(k,k);sprite(c,'aim-ring-blue',A.ring);aimRing={x:A.x,y:g.feet-1,w:A.ring};}});}}
    const shown=lessonHide.length?out.filter(s=>!onHidden(Number(s.x)||0,Number(s.y)||0)):out;
    shown.sort((a,b)=>(a.z||0)-(b.z||0));
    statusDraws=shown.length;
    return shown;
  }

  
  
  function entrance(r,o){
    o=o||{};const g=geoOf(r.uid);if(!g)return 0;
    



    ride(g);
    const d=o.delay||0,side=r.side,left=Math.max(.3,(r.settleAt-lastClock)/1000);
    const from=o.from||handOf(g.i,side);
    




    




    let clipIn=false,decided=false;
    













    const replay=pv('replaying')===true;
    const ready=o.ready||(()=>entersDrawn(g.uid)),waits=o.waiting||(()=>pv('canReact',g.uid,'entrance')==='wait');
    const lead=o.lead!=null?o.lead:replay||pv('unshown',g.uid)===false?.15:0;
    if(lead>0&&!o.noLight)light(d);
    const decide=()=>{
      if(decided)return;
      const seen=replay||pv('unshown',g.uid)===false;
      if(seen?waits()&&T<t0+d+.5:!ready()&&T<t0+d+.9){
        

        if(!seen)pv('holdEntry',g.uid,frameNow()+250);
        at(.016,decide);return;}
      decided=true;clipIn=drawn(g,'entrance')==='clip';
      go();
      

      if(g.fx==null){const q=geoOf(r.uid);if(q&&q!==g&&q.fx!=null)Object.assign(g,q);}
      
      if(clipIn)hideTo(g.uid,0);
      if(clipIn){if(r.huge){const land=(clipInfo(g,'entrance')||{land:.55}).land;at(land,()=>{impact(g.cx,g.feet-4,{size:1.5,fy:g.feet,shake:5,dust:5,stop:70});decal(g.i,'crack-floor',g.cx,g.feet,g.s*1.6,4);
        add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*2,life:.6,z:2,s:[[0,.4],[1,1.2,'out']],a:[[0,1],[1,0]]});
        actsOn(g.i,null,q=>q.uid!==r.uid).forEach((q,k)=>hop(q,7,k*.03));});}return;}
      





      if(!r.huge){
        const grow=add({x:g.cx,y:g.feet,life:.4,z:35,ext:g.s*1.5,trace:'grow',draw:figDraw(g),onStart:handBack(g),a:[[0,0],[.18,1]],
          sy:[[0,.2],[.4,1.2,'out'],[.65,.87],[.85,1.04],[1,1]],sx:[[0,.35],[.4,.9],[.65,1.1],[.85,.98],[1,1]]});
        



        at(.08,()=>{if(grow&&!grow.started&&!grow.dead)carry(g,420-HAND_MS);});
        return;}
      const e=-.15;
      
      const h=halfOf(g.i,side),drop=clamp(g.feet-g.s-(h.y+6),24,150),y0=g.feet-drop;
      at(e+.18,()=>carry(g,790-HAND_MS));
      glow(g.cx,y0-g.s*.5,g.e*1.4,'gold',{delay:e+.16,life:.35,peak:.7});
      sparkles(g.cx,y0-g.s*.5,10,{delay:e+.16,v0:40,v1:100,g:40,l0:.4,l1:.7});
      smoke(g.cx,y0-g.s*.45,3,{delay:e+.16,tint:'violet',mix:.25,w0:16,w1:24,spread:40,vy0:-10,vy1:6,z:36});
      shadowUnder({x:g.cx,y:g.feet},{x:g.cx,y:g.feet},g.s*1.2,.55,{delay:e+.2});
      add({x:g.cx,y:g.feet,life:.55,delay:e+.2,z:35,flying:true,draw:figDraw(g),path:u=>[g.cx,g.feet-drop*(1-EZ.in(u))],a:[[0,0],[.16,1]],sy:[[0,1.2],[.98,1.2],[1,.8]],sx:[[0,.9],[.98,.9],[1,1.15]],ext:g.s*2,
        onEnd:()=>{impact(g.cx,g.feet-4,{size:1.5,fy:g.feet,shake:5,dust:5,stop:70});decal(g.i,'crack-floor',g.cx,g.feet,g.s*1.6,4);
          add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*2,life:.6,z:2,s:[[0,.4],[1,1.2,'out']],a:[[0,1],[1,0]]});
          actsOn(g.i,null,q=>q.uid!==r.uid).forEach((q,k)=>hop(q,7,k*.03));}});
      add({x:g.cx,y:g.feet,life:.22,delay:e+.75,z:35,draw:figDraw(g),onStart:handBack(g),sx:[[0,1.12],[1,1]],sy:[[0,.88],[1,1]],ext:g.s*1.5});
    };
    





    function light(dl){add({x:from.x,y:from.y,life:.22,delay:dl,z:40,flying:true,path:u=>[from.x+(g.cx-from.x)*u,from.y+(g.feet-10-from.y)*u-Math.sin(u*PI)*30],pe:'in',
      draw(c){c.globalCompositeOperation='lighter';sprite(c,'fx-glow',22,.5,.5,COL.gold,.9);sprite(c,'fx-glow',10);}});}
    const go=()=>{
      if(!(lead>0)&&!o.noLight)light(0);
      if(!r.huge){
        

        glow(g.cx,g.feet-g.s*.3,g.e*1.1,'gold',{life:.3,peak:.75});
        sparkles(g.cx,g.feet-g.s*.25,9,{v0:40,v1:95,g:50,l0:.35,l1:.6});
        at(.2,()=>{add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*1.35,life:.5,z:2,s:[[0,.4],[1,1.2,'out']],a:[[0,.9],[1,0]]});sparkles(g.cx,g.feet-g.s*.4,7,{v0:50,v1:110,g:70});});
      }
      settleGlow(g,side,Math.max(.15,Math.min(1.2,left)-Math.max(0,T-t0-d)));
    };
    const t0=T;if(d+lead>0)at(d+lead,decide);else decide();
    return d+lead+1.15;
  }
  

  function entersDrawn(uid){return pv('drawable',uid)!==false||pv('canReact',uid,'entrance')==='clip';}
  
  function entranceHype(r,amount){
    const g=geoOf(r.uid);if(!g)return 0;
    if(amount>0&&(r.cardId==='peacock_prince'||r.cardId==='mailman_sprint')){
      const c=abilityCue(r.cardId==='peacock_prince'?'fan':'mail',g);
      if(c){hop(g,8);return c.life;}
    }
    hop(g,8);add({k:'fx-flare',x:g.cx,y:g.head,w:g.e*1.1,life:.35,z:44,blend:'lighter',s:[[0,0],[.4,1],[1,.6]],a:[[0,1],[1,0]]});
    

    return crowdPop(g.i,r.side,g.cx,g.head-8,amount,{plaque:false,front:8});
  }
  function crewEntrance(list){
    const first=list[0],g0=geoOf(first.uid),from=g0?handOf(g0.i,first.side):null;
    
    const ready=()=>list.every(q=>entersDrawn(q.uid)),waiting=()=>list.some(q=>pv('canReact',q.uid,'entrance')==='wait');
    

    const lead=pv('replaying')===true||list.some(q=>pv('unshown',q.uid)===false)?.15:0;
    

    list.forEach((r,k)=>{const c={id:++fxSeq,kind:'entrance-crew',ev:String(r.uid),n:0,peak:0},prev=CUR;CUR=c;
      

      try{entrance(r,{noLight:k>0,from,ready,waiting,lead});}finally{CUR=prev;effectCounts.set(c.id,c);if(effectCounts.size>64)effectCounts.delete(effectCounts.keys().next().value);}});
    return 1.4+lead;
  }
  function attractionSetup(r){
    const g=geoOf(r.uid);if(!g)return 0;
    




    const e0=G&&G.by&&G.by[String(r.uid)],w0=e0&&e0.tile?boxes.get(e0.tile):null,box=w0&&!w0.dead?w0:null;
    const el=box?clamp(T-box.born,0,BOX_OPEN):0,dim=box?boxPulse():1;
    if(box){boxes.delete(e0.tile);box.opened=String(r.uid);kill(box);}
    ride(g);
    at(0,()=>carry(g,1400-el*1000-HAND_MS));
    

    if(!box){glow(g.cx,g.feet-g.s*.35,g.e*1.3,'gold',{life:.35,peak:.7});sparkles(g.cx,g.feet-g.s*.35,10,{v0:40,v1:100,g:50,l0:.35,l1:.6});
      smoke(g.cx,g.feet-4,4,{tint:'violet',mix:.25,w0:16,w1:24,spread:40,vy0:-14,vy1:-2});}
    const crate=add({k:'crate',x:g.cx,y:g.feet,w:g.e*.85,ax0:.5,ay0:.92,life:BOX_LIFE,z:36,ext:g.e*2,a:BOX_A,s:BOX_S,
      
      tick(p){const t=p.age;p.sy=t>BOX_OPEN?1+(t-BOX_OPEN)*2:1;if(box)p.alpha=dim+(1-dim)*clamp((t-el)/BOX_SOLID,0,1);pv('standFor',g.uid);},
      draw(c,p){c.scale(1,p.sy||1);sprite(c,'crate',g.e*.85,.5,.92);}});
    if(box&&crate){crate.age=el;crate.alpha=dim;}
    if(!box)at(.25,()=>{cue('crate');impact(g.cx,g.feet-4,{size:.7,fy:g.feet,shake:2});});
    at(.9-el,()=>{glow(g.cx,g.cy,g.e*1.6,'warm',{life:.3});
      for(let k=0;k<7;k++)add({k:pick(['crate-board-1','crate-board-2','crate-board-3']),x:g.cx+R(-6,6),y:g.cy,w:R(14,20),vx:R(-130,130),vy:R(-200,-80),ay:440,vr:R(-12,12),floor:g.feet+R(-2,6),bounce:.3,life:1.2,z:37,a:[[0,1],[.8,1],[1,0]]});
      

      if(drawn(g,'entrance')==='clip'){hideTo(g.uid,0);return;}
      add({x:g.cx,y:g.feet,life:.5,z:35,draw:figDraw(g),onStart:handBack(g),sx:[[0,.1],[.6,1.15,'out'],[1,1]],sy:[[0,.1],[.6,1.15,'out'],[1,1]],ext:g.s*1.5});});
    


    const ry=g.y+g.s*.6,st=stageBox(g.i),rw=st?Math.max(8,Math.min(g.e*.78,st.x+st.w-6-g.cx,g.cx-st.x-6)):g.e*.78,sag=.13;
    for(const sd of [-1,1])add({k:sd<0?'ribbon-left':'ribbon-right',x:g.cx,y:ry,w:rw,ax0:sd<0?1:0,ay0:.5,life:1,delay:1.3-el,z:38,rot:-sd*sag,sy:1.45,sx:[[0,.15],[.14,1,'out']],trace:'ribbon',
      tick(p){if(p.age>.5){const t=p.age-.5;p.x=g.cx+sd*70*t;p.y=ry+140*t*t;p.rot=-sd*sag+sd*t*4.5;}},a:[[0,0],[.08,1],[.8,1],[1,0]]});
    add({k:'fx-glow',x:g.cx,y:ry,w:16,life:.55,delay:1.3-el,z:39,blend:'lighter',tint:COL.gold,mix:.8,a:[[0,0],[.3,.9],[.85,1],[1,0]]});
    at(1.8-el,()=>{add({k:'fx-flare',x:g.cx,y:ry,w:34,life:.3,z:39,blend:'lighter',a:[[0,1],[1,0]]});sparkles(g.cx,ry,10,{v0:60,v1:140});confetti(g.cx,ry,16,{spread:1,v0:100,v1:200});settleGlow(g,r.side,1.6);});
    return 3.6-el;
  }
  










  const LEAP_UNDER_EXIT_Z=34.5;
  
  function leapsUnder(uid){for(const p of pending?parts.concat(pending):parts)if(!p.dead&&p.outOf===uid)p.z=LEAP_UNDER_EXIT_Z;}
  function spawned(r,home){
    const g=geoOf(r.uid);if(!g)return 0;
    const from=home?{x:home.cx,y:home.cy}:{x:g.cx,y:g.feet-40};
    const out=home?String(home.uid):null,lv=out?leaving.get(out):null;
    if(home)hop(home,5);
    smoke(from.x,from.y,2,{w0:10,w1:14,l0:.4,l1:.6});sparkles(from.x,from.y,6,{v0:30,v1:70,l0:.3,l1:.5});
    
    ride(g);
    at(0,()=>carry(g,520-HAND_MS));
    
    add({x:from.x,y:from.y,life:.5,delay:.02,z:lv&&T<lv.until?LEAP_UNDER_EXIT_Z:36,outOf:out,flying:true,path:u=>[from.x+(g.cx-from.x)*u,from.y+(g.feet-from.y)*u-Math.sin(u*PI)*(60+Math.abs(g.cx-from.x)*.3)],pe:'io',draw:figDraw(g),onStart:handBack(g),ext:g.s*1.5,
      a:[[0,0],[.12,1]],s:[[0,.3],[.75,.9],[.9,1.08],[1,1]],
      onEnd:()=>{smoke(g.cx,g.feet-2,3,{w0:10,w1:15,l0:.4,l1:.6,spread:30});
        
        if(drawn(g,'entrance',{from:'land'})==='clip')hideTo(g.uid,0);else hop(g,4);
        settleGlow(g,r.side,1.2);}});
    return 2;
  }
  
  function rebirth(g,d,noFig,wings){
    d=d||0;if(!g)return 0;
    

    if(!noFig)ride(g);
    if(!noFig)at(d,()=>carry(g,1050-HAND_MS));
    

    const st=stageBox(g.i),top=st?(g.side==='you'?(st.mid||st.y+st.h/2)+st.w*.13:st.y+6):g.feet-g.s*1.35,H=Math.max(g.s*.8,Math.min(g.s*1.35,g.feet-top)),fk=H/(g.e*1.05*2*1.1*.93);
    if(!wings)add({k:'flame-swirl',x:g.cx,y:g.feet+2,w:g.e*1.05,ax0:.5,ay0:.93,life:1.6,delay:d,z:34,blend:'lighter',trace:'flame',traceH:H,sy:[[0,0],[.25,1.1*fk,'out'],[.8,fk],[1,.4*fk]],a:[[0,0],[.1,1],[.8,.9],[1,0]]});
    if(!wings)for(let k=0;k<16;k++)add({k:'r6:ember',x:g.cx,y:g.feet,w:R(5,8),life:1.3,delay:d+.1+k*.05,z:36,blend:'lighter',cos:true,
      path:u=>{const a=u*8+k;return [g.cx+Math.cos(a)*g.s*.42*(1-u*.4),g.feet-u*H*.95+Math.sin(a)*4];},a:[[0,0],[.1,1],[1,0]]});
    
    

    if(!noFig)at(d+.55,()=>{if(drawn(g,'rebirth')==='clip'){hideTo(g.uid,0);return;}
      add({x:g.cx,y:g.feet,life:.5,z:35,draw:figDraw(g),onStart:handBack(g),a:[[0,0],[.3,1]],sy:[[0,.2],[.5,1.15,'out'],[.8,.95],[1,1]],sx:[[0,.3],[.5,.95],[.8,1.05],[1,1]],ext:g.s*1.5});});
    if(wings)return d+1.8;
    add({k:'fx-flare',x:g.cx,y:g.cy,w:g.e*1.8,life:.5,delay:d+1,z:44,blend:'lighter',tint:COL.orange,mix:.4,s:[[0,0],[.3,1.2,'out'],[1,.8]],a:[[0,1],[1,0]]});
    glow(g.cx,g.cy,g.e*2.2,'orange',{delay:d+1,life:.5,peak:.8});
    return d+1.8;
  }
  


  function exit(r,dep,g,landed){
    if(!g)return 0;
    const cause=dep&&dep.exit?dep.exit.cause:'natural',frozen=r.frozenUntil>(dep&&dep.exit&&dep.exit.moment!=null?dep.exit.moment:lastClock-1)&&!(dep&&dep.exit&&dep.exit.finale);
    if(rm)return rmExit(r,dep,g,cause,frozen,landed);
    



    const uid=String(g.uid);
    for(const q of pending?parts.concat(pending):parts)if(!q.dead&&!q.flying&&q.draw&&q.draw._uid===uid)kill(q);
    leaving.set(uid,{c:CUR,until:T+8});if(leaving.size>40)for(const [u,q] of leaving)if(q.until<=T)leaving.delete(u);
    



    const lead=!landed&&acts.has(uid)&&!((hidUntil.get(uid)||0)>frameNow());
    const opens=fn=>{if(lead){carry(g,1000);atNext(fn);}else fn();};
    

    
    const held=r.type==='attraction'?'power-down':!r.unit&&!frozen&&cause!=='cut'&&cause!=='ko'?'bow':null;
    const heldClip=!!held&&drawn(g,held)==='clip',HL=heldClip?(clipInfo(g,held)||{len:0}).len:0;
    

    
    const stink=cause==='cut'&&!!(dep&&dep.exit&&dep.exit.stink);
    const onSpot=1000*(r.type==='attraction'?Math.max(1.1,HL+.35):r.unit&&cause==='natural'?.5:frozen?.8:stink?GULP_SPOT_S:cause==='cut'||cause==='ko'?.75:Math.max(1.2,HL+.6));
    if(!rm&&!landed&&pv('holdSpot',g.uid,g.i,g.side,onSpot)!==true)pv('holdHalf',g.i,g.side,onSpot);
    const fol=rm||landed?null:follow(g,false);if(CUR&&fol)CUR.fol=fol;
    if(r.type==='attraction'){
      

      if(cause==='natural')cue('power-down');
      const nb=9;
      if(!rm)for(let k=0;k<nb;k++){const a=-PI/2+k/nb*TAU,bx=g.cx+Math.cos(a)*g.s*.4,by=g.y+g.s*.5+Math.sin(a)*g.s*.42,off=.08+k*.07,L=off+.16;
        add({k:'fx-glow',x:bx,y:by,w:10,life:L,z:36,blend:'lighter',tint:COL.warm,mix:.7,a:[[0,0],[.04/L,.95],[off/L,.95],[(off+.05)/L,1],[1,0]],trace:'bulb'});}
      

      const P=heldClip?HL+.35:1.12,B=heldClip?HL:.86;
      if(heldClip)opens(()=>add({x:g.cx,y:g.feet,life:P,z:35,draw:clipFig(g,held),ext:g.s*1.5,trace:'power-down',a:[[0,1],[(P-.04)/P,1],[1,0]]}));
      else add({x:g.cx,y:g.feet,life:1.12,z:35,draw:figDraw(g),ext:g.s*1.5,a:[[0,1],[.97,1],[1,0]],sx:[[0,1],[.64,1],[1,1.06]],sy:[[0,1],[.64,1],[1,.55,'in']]});
      
      leapsUnder(uid);
      at(B,()=>{smoke(g.cx,g.feet-g.s*.25,7,{w0:g.s*.45,w1:g.s*.7,spread:46,vy0:-26,vy1:-6,l0:.8,l1:1.1,peak:.9,tint:'grey',mix:.2,jit:.06,must:true,z:36});
        impact(g.cx,g.feet-6,{size:1.2,fy:g.feet,dust:5,shake:2});
        for(let k=0;k<6;k++)add({k:pick(['crate-board-1','crate-board-2','crate-board-3']),x:g.cx+R(-8,8),y:g.cy,w:R(14,20),vx:R(-110,110),vy:R(-170,-90),ay:420,vr:R(-10,10),floor:g.feet+R(-3,4),bounce:.3,life:1.3,z:37,a:[[0,1],[.8,1],[1,0]]});});
      return B+1.54;
    }
    

    if(r.unit&&cause==='natural'){smoke(g.cx,g.cy,7,{w0:g.s*.5,w1:g.s*.78,l0:.5,l1:.75,spread:36,vy0:-14,vy1:-2,tint:'violet',mix:.3,peak:.9,jit:.04,must:true,z:36});
      glow(g.cx,g.cy,g.s*1.2,'violet',{life:.3,peak:.5});sparkles(g.cx,g.cy,6,{v0:40,v1:90,g:40,l0:.3,l1:.5});
      

      const D=.06,U=.32,L=D+U;
      add({x:g.cx,y:g.feet,life:L,z:35,draw:figDraw(g),ext:g.s*1.5,trace:'unit-out',s:[[0,1],[D/L,1],[(D+.3*U)/L,1.08],[1,.2,'in']],a:[[0,1],[(D+.7*U)/L,1],[1,0]]});return .8;}
    if(frozen){
      

      const B=domeBox(r,g,'ice-block-front');
      


      add({x:g.cx,y:g.feet,life:.75,z:35,draw:figDraw(g,{ice:true}),ext:g.s*1.5,trace:'frozen-out',a:[[0,1],[.55,1],[1,0]]});
      crackPiece('ice-block-front',B?B.x:g.cx,B?B.y:g.feet+1,B?B.w:g.s*1.08,B?B.ax:.5,B?B.ay:.92,{dur:.75,z:39,floor:g.feet+3,n:6,sy:B?B.sy:1,
        onBreak:()=>{shards(g,'ice',8);smoke(g.cx,g.feet-6,4,{tint:'ice',mix:.55,peak:.55,l0:.5,l1:.7,spread:40,z:40});}});
      return 1.6;
    }
    






    if(cause==='ko'){
      const st=stageBox(g.i),w=koWay(g,r,dep),vx=w.x,vy=w.y,D0=.06,L=.42;
      const dist=(st?vx>0?st.x+st.w-g.cx:vx<0?g.cx-st.x:vy>0?st.y+st.h-g.feet:g.feet-st.y:120)+g.s*1.15;
      
      if(g.side==='rival')celebrateSoon('ko');
      


      add({x:g.cx,y:g.feet,life:D0,z:35,draw:inStage(g.i,figDraw(g)),ext:g.s*1.5});
      at(D0,()=>{
        
        if(g.side==='rival')celebrate('ko',g.cx,g.cy);
        
        const tum=drawn(g,'tumble',{until:L*1000})==='clip';
        add({x:g.cx,y:g.feet,life:L,z:36,draw:inStage(g.i,tum?clipFig(g,'tumble',{centre:true}):figDraw(g)),vr:tum?0:(vx||vy)*13,flying:true,ext:g.s*2,trace:'ko',
          tick(p,dt,u){const e=EZ.out(u);p.x=g.cx+vx*dist*e;p.y=g.feet+vy*dist*e-(vx?Math.sin(PI*Math.min(1,u*1.4))*g.s*.3:0);}});
        for(let k=0;k<4;k++)add({k:'fx-streak',x:g.cx,y:g.cy+(vx?R(-8,8):0),w:34,life:.3,delay:k*.03,z:34,blend:'lighter',rot:Math.atan2(vy,vx)+PI,vx:vx*300,vy:vy*300,a:[[0,.8],[1,0]],cos:true,draw:inStage(g.i,c=>sprite(c,'fx-streak',34))});
      });
      
      at(D0+L*.5,()=>{const x=st&&vx?(vx>0?st.x+st.w-8:st.x+8):g.cx,y=st&&!vx?(vy>0?st.y+st.h-10:st.y+10):g.cy;
        sparkles(x,y,10,{key:'dizzy-star',blend:'source-over',v0:60,v1:140,g:160});smoke(x,y,4,{tint:'violet',mix:.2,w0:16,w1:24});});
      return 2.2;
    }
    if(stink)return gulp(g);
    if(cause==='cut'){
      const st=stageBox(g.i),left=st?g.cx<st.x+st.w/2:true,edge=st?(left?st.x-4:st.x+st.w+4):g.cx-60,dir=left?-1:1,hy=g.cy;
      const hookAt=u=>edge+(g.cx+dir*g.s*.18-edge)*u;
      
      add({k:'the-hook',x:edge,y:hy,w:30,ax0:.3,ay0:.16,life:1.05,z:37,rot:-dir*PI/2,sx:dir,flying:true,ext:120,draw:inStage(g.i,c=>sprite(c,'the-hook',30,.3,.16)),
        tick(p){const t=p.age;p.x=t<.3?hookAt(EZ.out(t/.3)):t<.45?hookAt(1):hookAt(1)+dir*EZ.in3(Math.min(1,(t-.45)/.3))*170;p.rot=-dir*PI/2+(t<.3?dir*.3*(1-EZ.out(t/.3)):t<.45?0:-dir*.15);}});
      

      add({x:g.cx,y:g.feet,life:.45,z:35,draw:inStage(g.i,figDraw(g)),ext:g.s*1.5});
      at(.45,()=>{
        
        const tum=drawn(g,'tumble',{until:320})==='clip';
        add({x:g.cx,y:g.feet,life:.3,z:36,draw:inStage(g.i,tum?clipFig(g,'tumble',{centre:true}):figDraw(g)),vr:tum?0:dir*14,flying:true,ext:g.s*2,tick(p,dt,u){p.x=g.cx+dir*EZ.in3(u)*170;p.y=g.feet-u*10;}});
        for(let k=0;k<4;k++)add({k:'fx-streak',x:g.cx,y:g.cy+R(-8,8),w:34,life:.3,delay:k*.03,z:34,blend:'lighter',rot:dir>0?PI:0,vx:dir*300,a:[[0,.8],[1,0]],cos:true,draw:inStage(g.i,c=>sprite(c,'fx-streak',34))});});
      at(.72,()=>{const x=st?(left?st.x+8:st.x+st.w-8):g.cx;sparkles(x,hy,10,{key:'dizzy-star',blend:'source-over',v0:60,v1:140,g:160});smoke(x,hy,4,{tint:'violet',mix:.2,w0:16,w1:24});});
      return 2.2;
    }
    


    
    



    const B=heldClip?HL:.6;
    const bow=()=>{
      if(heldClip)add({x:g.cx,y:g.feet,life:B,z:35,draw:clipFig(g,held),ext:g.s*1.5,trace:'bow'});
      else add({x:g.cx,y:g.feet,life:.6,z:35,draw:figDraw(g),rot:0,tick(p,dt,u){p.rot=rm?0:Math.sin(Math.min(1,u/.5)*PI*.5)*.2*(u<.6?1:1-(u-.6)/.4);},sy:[[0,1],[.45,.92],[.6,.92],[1,1]],ext:g.s*1.5});
      at(B,()=>{add({x:g.cx,y:g.feet,life:.6,z:35,draw:heldClip?clipFig(g,held,{t:B}):figDraw(g),a:[[0,1],[1,0]],s:[[0,1],[1,.92]],ext:g.s*1.5});
        for(let k=0;k<3;k++)add({k:'fx-gold-dust',x:g.cx+R(-8,8),y:g.cy+R(-6,6),w:g.e*R(.7,1),vy:-28,drag:1,life:1,delay:k*.08,z:36,blend:'lighter',s:[[0,.6],[1,1.3]],a:[[0,1],[1,0]],trace:k?undefined:'exit'});
        sparkles(g.cx,g.cy,10,{v0:20,v1:60,g:-40,l0:.7,l1:1.1});});
    };
    if(heldClip)opens(bow);else bow();
    return B+1.8;
  }
  











  function gulp(g){
    const A=Math.max(g.s,Math.min(g.h||0,g.s*1.6)),K=A/76,cx=g.cx,cy=g.feet-A*.44,full=tlStep()>=2,n=full?8:4,lift=g.feet-cy;
    const ramp=(t,a,b)=>clamp((t-a)/(b-a),0,1),GAS=[66,128,22];
    
    const st=stageBox(g.i),room=st?Math.max(A*.4,Math.min(cx-st.x,st.x+st.w-cx)-12):A*.92,roomY=st?Math.max(A*.3,Math.min(cy-st.y,st.y+st.h-cy)-12):A*.7;
    
    const primed=p=>{if(p&&p.tick){const a=p.age;p.age=Math.max(0,a);p.tick(p,0,0);p.age=a;}return p;};
    drawn(g,'flinch');
    
    const fig=figDraw(g,{green:p=>p.green||0});
    const body=(c,p,u)=>{if(p.off)c.translate(0,p.off);fig(c,p,u);};body._fig=true;body._uid=fig._uid;
    primed(add({x:cx,y:cy,life:.9,z:35,draw:inStage(g.i,body),ext:A*1.6,trace:'stink-gulp',a:[[0,1],[.92,1],[1,0]],
      tick(p){const sp=ramp(p.age,.3,.88);p.s=Math.max(.03,1-sp*sp);p.rot=sp*sp*sp*PI*2.6;p.off=lift*(1-sp);p.green=.25*ramp(p.age,0,.3)+.35*sp;}}));
    
    if(full){
      add({k:'fx-glow',x:cx,y:cy,w:70*K,life:.8,delay:.25,z:34,blend:'lighter',tint:[150,240,60],mix:1,s:[[0,1],[1,.6]],a:[[0,0],[.5,.55],[1,0]],cos:true});
      const r0=Math.min(38*K,room);
      add({x:cx,y:cy,w:2*r0,life:.8,delay:.25,z:36,ext:r0+6,cos:true,
        draw(c,p,u){c.globalAlpha*=Math.sin(u*PI)*.75;c.strokeStyle='rgba(70,140,25,.95)';c.lineWidth=3*K;c.lineCap='round';c.lineJoin='round';
          const t=.25+p.age;for(let arm=0;arm<2;arm++){c.beginPath();for(let s=0;s<=1.0001;s+=.04){const r=r0*(1-u*.6)*(1-s*.85),ang=t*9+arm*PI+s*5.2,x=Math.cos(ang)*r,y=Math.sin(ang)*r*.75;if(s)c.lineTo(x,y);else c.moveTo(x,y);}c.stroke();}}});
    }
    
    for(let k=0;k<n;k++){const a0=k/n*TAU,puff=k%2===0;
      const swirl=(p,t)=>{const u0=EZ.out3(ramp(t,0,.3)),r=(70+(34-70)*u0)*K*(1-.85*ramp(t,.3,.92)**2),ang=a0+ramp(t,.25,.95)**2*PI*3.2+t*.6;
        p.x=cx+Math.cos(ang)*Math.min(r,room);p.y=cy+Math.sin(ang)*Math.min(r*.75,roomY);p.alpha=.9*ramp(t,0,.18);return [ang,(28+10*u0)*K*(1-.35*ramp(t,.6,.95))];};
      primed(add({k:k%4<2?'fx-smoke-1':'fx-smoke-2',x:cx,y:cy,w:28*K,life:.95,z:37,tint:GAS,mix:.9,a:[[0,1],[.9,1],[1,0]],
        tick(p){const q=swirl(p,p.age);p.rot=q[0];p.w=q[1];}}));
      if(puff)primed(add({k:k%4?'stink-puff-2':'stink-puff-1',x:cx,y:cy,w:17*K,life:.95,z:37,a:[[0,.82],[.9,.82],[1,0]],
        tick(p){const q=swirl(p,p.age);p.rot=-q[0];p.w=q[1]*.6;}}));
    }
    
    const gulpAt=(p,t,dx,dy)=>{const u=ramp(t,.85,1.05),v=ramp(t,1.05,1.45),e=EZ.out3(u),w=Math.sin(v*PI*3)*(1-v),b=1-EZ.out(ramp(v,0,.35));
      p.sx=u<1?.55+.65*e:1+.2*b+.12*w;p.sy=u<1?.55+.45*e:1-.1*w;p.x=cx+(dx||0)*p.sx;p.y=cy-v*12*K+(dy||0)*p.sy;p.alpha=.95*(1-v*v);};
    add({k:'fx-smoke-1',x:cx,y:cy,w:84*K,life:.6,delay:.85,z:38,tint:GAS,mix:.9,tick(p){gulpAt(p,.85+p.age);}});
    
    if(full)for(const [dx,dy,w,k] of [[-30,4,40,'fx-smoke-2'],[30,2,42,'fx-smoke-1'],[-14,-22,36,'fx-smoke-1'],[16,-20,34,'fx-smoke-2']])
      add({k,x:cx+dx*K,y:cy+dy*K,w:w*K,life:.6,delay:.85,z:38,tint:GAS,mix:.9,rot:dx*.05,tick(p){gulpAt(p,.85+p.age,dx*K,dy*K);p.alpha*=.9;}});
    add({k:'stink-puff-1',x:cx,y:cy,w:46*K,life:.6,delay:.85,z:38,tick(p){gulpAt(p,.85+p.age);p.alpha*=.95;}});
    
    const nb=full?3:1;
    for(let k=0;k<nb;k++){const j=full?k-1:0,x0=cx+j*14*K,w0=(15+3*k)*K;
      add({k:'r6:bubble',x:x0,y:cy-18*K,w:w0,life:.42,delay:1.02+k*.08,z:39,tint:[150,225,60],mix:.55,fol:null,cos:true,a:[[0,.95],[.8,.95],[1,0]],
        tick(p,dt,w){p.x=x0+Math.sin(w*7+k)*3*K;p.y=cy-(18+42*w)*K;p.s=w<.8?1:1+(w-.8)*4;}});
    }
    for(let k=0;k<2;k++){const x0=cx+(k?10:-10)*K;
      add({k:'stink-puff-3',x:x0,y:cy-28*K,w:16*K,life:.52-k*.1,delay:1.08+k*.1,z:39,rot:k?.3:-.3,fol:null,a:[[0,0],[.5,1],[1,0]],
        tick(p,dt,w){p.y=cy-28*K-w*24*K;}});
    }
    if(full)for(let k=0;k<3;k++){const a=-PI/2+(k-1)*.9;
      add({x:cx,y:cy-10*K,w:6*K,life:.45,delay:1.05,z:40,fol:null,cos:true,ext:8*K,a:[[0,1],[1,0]],
        tick(p,dt,w){p.x=cx+Math.cos(a)*w*40*K;p.y=cy-10*K+Math.sin(a)*w*34*K+Math.sin(w*20+k)*3*K;},
        draw(c,p){const f=Math.abs(Math.sin(p.age*38)),q=1.8*K;c.scale(q,q);c.fillStyle='rgba(225,245,215,.55)';
          for(const s of [-1,1]){c.beginPath();c.ellipse(1.3*s,-1.4,1.6,.7+f*1.1,.5*s,0,TAU);c.fill();}
          c.fillStyle='#20280f';c.beginPath();c.ellipse(0,0,1.5,1.1,0,0,TAU);c.fill();}});
    }
    return 1.8;
  }
  

  function shards(g,kind,n,o){
    o=o||{};const keys=kind==='ice'?['ice-shard-1','ice-shard-2','ice-shard-3']:['shield-shard-1','shield-shard-2'];
    if(kind==='ice')add({k:'frost-burst',x:g.cx,y:g.cy,w:g.e*1.15,life:.4,z:41,blend:'lighter',s:[[0,.5],[1,1.15,'out']],a:[[0,.8],[1,0]]});
    else glow(g.cx,g.cy,g.e*1.5,'cyan',{life:.35,peak:.6,z:41});
    for(let k=0;k<n;k++){const a=R(-PI,0),v=R(80,170)*(o.v||.8);
      add({k:pick(keys),x:g.cx+R(-g.s*.3,g.s*.3),y:g.cy+R(-g.s*.25,g.s*.2),w:R(8,13),vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,ay:420,drag:.6,vr:R(-12,12),floor:g.feet+R(-2,4),bounce:.35,life:R(.9,1.3),z:42,a:[[0,1],[.75,1],[1,0]]});}
    smoke(g.cx,g.cy,3,{tint:kind==='ice'?'ice':'cyan',mix:.5,peak:.5,l0:.4,l1:.6,z:40});
  }
  
  function cut(g,amountMs,o){
    o=o||{};if(!g)return;
    if(rm){rmHit(g,amountMs,o);return;}
    flinch(g,{delay:o.delay||0});
    if(amountMs>=500)at(o.delay||0,()=>stub(g.cx,g.head-6,g.side,{big:o.big}));
  }
  




















  const RM_BOW_S=1;
  function rmHit(g,amountMs,o){
    const d=o.delay||0;
    add({k:'fx-glow',x:g.cx,y:g.cy,w:g.e*1.5,life:.6,rmLife:.6,rmA:true,delay:d,z:36,blend:'lighter',tint:colOf(other(g.side)),mix:.8,a:[[0,0],[.12,.85],[1,0]],must:true,trace:'rm-hit'});
    if(amountMs>=500)stub(g.cx,g.head-6,g.side,{big:o.big,delay:d});
  }
  
  function rmExit(r,dep,g,cause,frozen,landed){
    const hit=cause==='cut'||cause==='ko'||cause==='toll',bow=!hit&&!frozen&&!r.unit&&r.type!=='attraction';
    const L=bow?RM_BOW_S:.8,col=frozen?'ice':hit?other(g.side):r.unit?'violet':'gold';
    if(r.type==='attraction'&&cause==='natural')cue('power-down');
    

    if(!landed)pv('holdHalf',g.i,g.side,L*1000);
    hideTo(g.uid,frameNow()+L*1000-HAND_MS);
    add({x:g.cx,y:g.feet,life:L,rmLife:L,rmA:true,rmFig:true,z:35,draw:inStage(g.i,figDraw(g)),ext:g.s*1.5,trace:'rm-exit',a:hit?[[0,1],[.4,1],[1,0]]:bow?[[0,1],[.45,1],[1,0]]:[[0,1],[.25,1],[1,0]]});
    

    if(bow)return L;
    add({k:'fx-glow',x:g.cx,y:g.cy,w:g.e*(hit?1.7:1.4),life:hit?.6:.5,rmLife:hit?.6:.5,rmA:true,z:36,blend:'lighter',tint:colOf(col),mix:.85,a:[[0,0],[.12,hit?.9:.6],[1,0]],must:true,trace:'rm-exit-glow'});
    return L;
  }
  function encore(g,o){
    o=o||{};if(!g)return 0;const d=o.delay||0;
    at(d+.15,()=>drawn(g,'cheer'));   
    for(let k=0;k<14;k++)add({k:'fx-sparkle-gold',x:g.cx,y:g.feet,w:R(6,10),life:.9,delay:d+k*.035,z:37,blend:'lighter',cos:true,
      path:u=>{const a=u*9+k*.9;return [g.cx+Math.cos(a)*g.s*.38*(1-u*.3),g.feet-u*g.s*1.05+Math.sin(a)*g.s*.08];},a:[[0,0],[.1,1],[.8,1],[1,0]]});
    

    add({k:'fx-floor-pool',x:g.cx,y:g.feet-2,w:g.e*1.45,life:.8,delay:d+.1,z:-1,blend:'lighter',tint:COL.gold,mix:.55,a:[[0,0],[.2,.7],[1,0]]});
    goldTicket(g,{delay:d+.3});
    return d+.9;
  }
  function freezeOnset(r,delay){
    const d=delay||0,big=r.cold?1.25:1;
    r.iceAt=T+d;
    const g=geoOf(r.uid);if(!g)return;
    add({k:'frost-burst',x:g.cx,y:g.cy,w:g.e*1.5*big,life:.45,delay:d,z:38,blend:'lighter',s:[[0,.3],[1,1.25,'out']],a:[[0,1],[1,0]]});
    for(let k=0;k<5;k++)add({k:'r6:snowflake',x:g.cx,y:g.cy,w:R(5,8),life:1.2,delay:d+k*.06,z:40,cos:true,
      path:u=>{const a=u*7+k*.8;return [g.cx+Math.cos(a)*g.s*(.6-u*.25),g.cy-u*14+Math.sin(a)*g.s*.18];},a:[[0,0],[.15,1],[1,0]]});
  }
  function thaw(r){
    const g=geoOf(r.uid);if(!g)return;
    shards(g,'ice',6,{v:.65});
    for(let k=0;k<6;k++)add({k:pick(['water-drop-1','water-drop-2']),x:g.cx+R(-g.s*.35,g.s*.35),y:g.y+R(g.s*.3,g.s*.7),w:R(4,6),vy:R(10,40),ay:300,life:.6,delay:R(0,.4),z:40,floor:g.feet,cos:true,a:[[0,1],[.8,1],[1,0]]});
  }
  function startleOnset(r,delay){
    const g=geoOf(r.uid);if(!g)return;const d=delay||0;
    add({k:'fx-starburst',x:g.cx,y:g.head-2,w:g.e*.9,life:.3,delay:d,z:44,blend:'lighter',tint:COL.yellow,mix:.7,rot:R(0,6),s:[[0,.3],[.4,1.1,'out'],[1,1.2]],a:[[0,1],[1,0]]});
    

    at(d,()=>{if(drawn(g,'startled',{loop:true,until:Math.max(0,r.startledUntil-lastClock)+120})!=='code')return;react(g,{sx:[[0,1],[.3,.88],[.7,1.08],[1,1]],sy:[[0,1],[.3,1.18],[.7,.92],[1,1]],tick:(p,u)=>{p.y=g.feet-(u<.3?9*u/.3:u<.7?9*(1-(u-.3)/.4):0);}},420,0);});
    if(r.steps>0)for(let k=0;k<4;k++)add({k:pick(['note-1','note-2']),x:g.cx+R(-g.s*.3,g.s*.3),y:g.head,w:10,vy:R(20,50),ay:200,life:.7,delay:d+k*.05,z:43,a:[[0,1],[1,0]],cos:true});
  }
  function shieldHit(g,broke){
    if(!g)return;
    const B=domeBox(acts.get(String(g.uid)),g,'shield-dome');
    if(B){
      

      add({k:'shield-dome',x:B.x,y:B.y,w:B.w,ax0:B.ax,ay0:B.ay,sy:B.sy,s:[[0,.6],[.1,1,'back']],life:broke?.45:1.2,z:39,a:broke?[[0,0],[.15,.9],[1,.9]]:[[0,0],[.08,.95],[.3,1],[.5,.55],[.9,.5],[1,0]]});
      add({k:'fx-ring',x:g.cx,y:g.cy,w:g.e*1.2,life:.4,z:41,blend:'lighter',tint:COL.cyan,mix:.6,s:[[0,.4],[1,1.25,'out']],a:[[0,1],[1,0]]});
      glow(g.cx,g.cy,g.e*1.4,'cyan',{life:.3});sparkles(g.cx-g.s*.3,g.cy-g.s*.2,8,{tint:COL.white,v0:70,v1:150,g:200});
      if(broke)crackPiece('shield-dome',B.x,B.y,B.w,B.ax,B.ay,{delay:.45,dur:.45,z:39,floor:g.feet+3,n:7,at:.6,part:1.2,a:.9,sy:B.sy,glint:'rgb(120,230,255)',onBreak:()=>shards(g,'glass',8)});
      return;
    }
    

    add({k:'shield-dome',x:g.cx,y:g.feet+2,w:g.s*1.15,ax0:.5,ay0:.93,life:broke?.45:1.2,z:39,a:broke?[[0,0],[.15,.9],[1,.9]]:[[0,0],[.08,.95],[.3,1],[.5,.55],[.9,.5],[1,0]],s:[[0,.6],[.1,1,'back']]});
    add({k:'fx-ring',x:g.cx,y:g.cy,w:g.e*1.2,life:.4,z:41,blend:'lighter',tint:COL.cyan,mix:.6,s:[[0,.4],[1,1.25,'out']],a:[[0,1],[1,0]]});
    glow(g.cx,g.cy,g.e*1.4,'cyan',{life:.3});sparkles(g.cx-g.s*.3,g.cy-g.s*.2,8,{tint:COL.white,v0:70,v1:150,g:200});
    if(broke)crackPiece('shield-dome',g.cx,g.feet+2,g.s*1.15,.5,.93,{delay:.45,dur:.45,z:39,floor:g.feet+3,n:7,at:.6,part:1.2,a:.9,glint:'rgb(120,230,255)',onBreak:()=>shards(g,'glass',8)});
  }
  



  function crackPiece(key,x,y,w,ax,ay,o){
    o=o||{};const f=FRAMES[key],h=f?w*f[8]/f[7]:w,n=o.n||6,oy=-h*(ay-(o.at===undefined?.45:o.at)),R0=Math.hypot(w,h)*1.6,a0=R(0,TAU),cracks=[],big=Math.max(w,h);
    for(let k=0;k<n;k++){const a=a0+k*TAU/n+R(-.22,.22),pts=[[0,oy]];let r=0;
      while(r<R0){r+=R(.08,.16)*big;const j=r>R0*.9?0:R(-.2,.2),rr=Math.min(r,R0);pts.push([Math.cos(a+j)*rr,oy+Math.sin(a+j)*rr]);}
      let len=0;for(let m=1;m<pts.length;m++)len+=Math.hypot(pts[m][0]-pts[m-1][0],pts[m][1]-pts[m-1][1]);cracks.push({a,pts,len});}
    const W=[];for(let k=0;k<n;k++){const A=cracks[k],B=cracks[(k+1)%n],mid=(A.a+B.a+(k===n-1?TAU:0))/2,poly=A.pts.concat(B.pts.slice().reverse());
      let cx=0,cy=0,m=0;for(const q of poly)if(Math.hypot(q[0],q[1]-oy)<big*.6){cx+=q[0];cy+=q[1];m++;}
      W.push({poly,mid,c:m?[cx/m,cy/m]:[Math.cos(mid)*w*.25,oy+Math.sin(mid)*h*.25]});}
    const dur=o.dur||.7,part=o.part||1.6,d=o.delay||0;
    const path=(c,poly)=>{c.beginPath();for(let m=0;m<poly.length;m++){if(m)c.lineTo(poly[m][0],poly[m][1]);else c.moveTo(poly[m][0],poly[m][1]);}c.closePath();};
    add({x,y,life:dur,delay:d,z:o.z||39,must:true,ext:big*1.3,a:o.a===undefined?1:o.a,trace:'crack',
      draw(c,p,u){
        if(o.sy&&o.sy!==1)c.scale(1,o.sy);
        if(rm){sprite(c,key,w,ax,ay);return;}
        const k=Math.min(1,u/.75),open=EZ.in(clamp((u-.35)/.65,0,1))*part,b=c.globalAlpha;
        for(const q of W){c.save();c.translate(Math.cos(q.mid)*open,Math.sin(q.mid)*open);path(c,q.poly);c.clip();sprite(c,key,w,ax,ay);c.restore();}
        c.save();path(c,[[-w*ax,-h*ay],[w*(1-ax),-h*ay],[w*(1-ax),h*(1-ay)],[-w*ax,h*(1-ay)]]);c.clip();c.lineCap='round';c.lineJoin='round';c.globalCompositeOperation='lighter';
        for(const A of cracks){let left=big*.75*EZ.out(k);c.beginPath();c.moveTo(A.pts[0][0],A.pts[0][1]);
          for(let m=1;m<A.pts.length&&left>0;m++){const x0=A.pts[m-1][0],y0=A.pts[m-1][1],x1=A.pts[m][0],y1=A.pts[m][1],L=Math.hypot(x1-x0,y1-y0),ff=Math.min(1,left/L);c.lineTo(x0+(x1-x0)*ff,y0+(y1-y0)*ff);left-=L;}
          c.globalAlpha=b*.45;c.strokeStyle=o.glint||'rgb(150,220,255)';c.lineWidth=2.6;c.stroke();c.globalAlpha=b*.95;c.strokeStyle='rgb(240,252,255)';c.lineWidth=.9;c.stroke();}
        c.restore();
        if(k>.05){c.globalCompositeOperation='lighter';c.globalAlpha=b*(1-u)*.9;c.translate(0,oy);sprite(c,'fx-flare',w*.5);}
      }});
    at(d+dur,()=>{
      if(!rm)for(const q of W){const v=R(70,140)*(o.v||1);
        add({x:x+q.c[0],y:y+q.c[1]*(o.sy||1),vx:Math.cos(q.mid)*v,vy:Math.sin(q.mid)*v-70,ay:520,drag:.5,vr:R(-7,7),floor:o.floor,bounce:.3,life:R(.55,.8),z:(o.z||39)+2,ext:big,trace:'wedge',
          a:[[0,1],[.6,1],[1,0]],s:[[0,1],[1,.75]],draw(c){c.save();if(o.sy&&o.sy!==1)c.scale(1,o.sy);c.translate(-q.c[0],-q.c[1]);path(c,q.poly);c.clip();sprite(c,key,w,ax,ay);c.restore();}});}
      if(o.onBreak)o.onBreak();
    });
    return d+dur;
  }
  function fizzle(x,y,key,w,o){
    o=o||{};
    if(o.splash)add({k:'splash-crown',x,y:y+8,w:26,ax0:.5,ay0:.9,life:.35,z:34,sy:[[0,.3],[1,1,'out']],a:[[0,1],[1,0]]});
    add({k:key,x,y,w,life:.6,z:33,sx:[[0,1],[.3,1.15],[1,1.3]],sy:[[0,1],[.3,.8],[1,.25]],rot:.4,a:[[0,1],[.5,.9],[1,0]],must:true});
    smoke(x,y+4,3,{tint:'grey',mix:.55,w0:12,w1:18,l0:.5,l1:.8,must:true});
    for(let k=0;k<4;k++)add({k:'fx-sparkle-gold',x:x+R(-6,6),y,w:6,vx:R(-20,20),vy:R(-30,0),ay:200,life:.7,delay:R(0,.2),z:34,tint:COL.grey,mix:.7,a:[[0,1],[1,0]],cos:true});
  }
  



  function tideGlow(i,side,col,o){
    o=o||{};const st0=stageBox(i);if(!st0)return null;
    const life=o.life||.6,c0=colOf(col),fill='rgb('+c0[0]+','+c0[1]+','+c0[2]+')';
    return add({x:0,y:0,life,delay:o.delay,z:39,blend:'lighter',a:o.a||[[0,0],[.15,1],[.6,1],[1,0]],big:true,
      draw(c,p){
        const b=c.globalAlpha,st=stageBox(i)||st0,q=tideAt(i,side,null);if(!(q.frac>0))return;
        base(c);
        let a=1;
        if(o.pulse&&!rm)a*=.35+.65*Math.max(0,Math.sin(p.age*o.pulse*TAU));
        if(a<=.03)return;
        const h=q.half,inset=q.inset,r=22*inset/10,x0=st.x+inset,w=st.w-2*inset,end=side==='rival'?h.y+inset:h.y+h.h-inset,surf=q.y;
        const top=Math.min(end,surf),ht=Math.abs(surf-end);if(!(ht>.5))return;
        c.save();c.beginPath();
        if(c.roundRect)c.roundRect(x0,top,w,ht,side==='rival'?[r,r,0,0]:[0,0,r,r]);else c.rect(x0,top,w,ht);c.clip();
        c.fillStyle=fill;
        if(o.chase&&!rm){
          
          const head=(p.age/life)*1.3-.15,band=Math.max(10,ht*.18),y=side==='rival'?end+head*ht:end-head*ht;
          c.globalAlpha=b*a*.55;c.fillRect(x0,side==='rival'?y-band:y,w,band);
        }else{c.globalAlpha=b*a*.24;c.fillRect(x0,top,w,ht);}
        c.restore();
        
        c.globalAlpha=b*a*.85;c.fillStyle=fill;c.fillRect(x0,surf-1.5,w,3);
      }});
  }
  function tidesFlash(col,dur,chase){for(const i of openStages())for(const side of ['rival','you'])tideGlow(i,side,col,{life:chase?dur*1.6:dur,chase});}

  

  function parkCastTrick(c0){
    const i=c0.stageIdx,side=c0.owner,card=c0.cardId,left=Math.max(0,(c0.dueClock-lastClock)/1000);
    c0.castT=T;
    return effect('cast:'+card,c0.key,()=>{
      const from=release(i,side);
      const prop=PROPS[card];
      if(prop){
        const to=castTarget(c0);
        const dur=clamp(Math.hypot(to.x-from.x,to.y-from.y)/900,.35,.55),fly=Math.min(dur,Math.max(.2,left)),wait=Math.max(0,left-fly);
        c0.prop=throwProp(prop[0],from,to,{w:prop[1],trail:prop[2],wobble:prop[3],dur:fly,delay:wait,hover:1.6,spin:card==='freeze_pop'?14:card==='popcorn_blast'?1:5,
          track:c0.aimUid?()=>{const g=geoOf(c0.aimUid);return g?{x:g.cx,y:g.cy}:null;}:null});
        if(c0.prop)c0.prop.a=[[0,1],[.85,1],[1,0]];
      }else if(card==='spotlight_flick'){
        const g=c0.aimUid?geoOf(c0.aimUid):null;if(g){const st=stageBox(g.i),lft=st?g.cx>st.x+st.w/2:true,fx=st?(lft?st.x+4:st.x+st.w-4):g.cx,fy=g.cy+34,ang=Math.atan2(g.cy-fy,g.cx-fx);
          c0.fix={fx,fy,ang,g};const aim=ang-(lft?-.6:-2.54);
          c0.prop=add({k:'prop-spotlight',x:fx,y:fy,w:24,life:Math.min(left,.3)+1.4,delay:Math.max(0,left-.3),z:38,sx:lft?1:-1,must:true,tick(p){const k=EZ.back(Math.min(1,p.age/.22));p.rot=aim+(lft?-1:1)*1.1*(1-k);},a:[[0,0],[.05,1],[.9,1],[1,0]]});}
      }else if(card==='startle_horn'){
        

        const h=halfOf(i,side),q=spotIn(i,side,34,26,{x:h.cx,y:side==='you'?h.y+h.h-24:h.y+24}),hx=q.x,hy=q.y;c0.fix={hx,hy};
        c0.prop=add({k:'prop-air-horn',x:hx,y:hy,w:30,life:Math.min(left,.5)+1.6,delay:Math.max(0,left-.5),z:40,rot:side==='you'?-PI/2+.2:PI/2-.2,must:true,s:[[0,0],[.08,1.15,'back'],[.14,1]],a:[[0,1],[.9,1],[1,0]]});
      }else if(card==='magnet_beam'){
        

        const h=halfOf(i,side),q=spotIn(i,side,30,30,{x:h.cx,y:side==='you'?h.y+34:h.y+h.h-34}),mx=q.x,my=q.y,dl=Math.max(0,left-.45);c0.fix={mx,my};
        glow(mx,my,40,'warm',{life:.3,peak:.6,delay:dl});sparkles(mx,my,6,{v0:30,v1:70,l0:.3,l1:.5,delay:dl});
        c0.prop=add({k:'prop-magnet',x:mx,y:my,w:28,life:Math.min(left,.45)+2,delay:dl,z:40,rot:PI,must:true,s:[[0,.25],[.08,1.12,'out'],[.13,1]],tick(p){p.y=my-14*(1-EZ.out(Math.min(1,p.age/.3)));},a:[[0,0],[.05,1],[.92,1],[1,0]]});
      }else if(card==='big_splash'){
        const g=c0.aimUid?geoOf(c0.aimUid):null;if(g){const ww=g.s*1.9;c0.fix={g,ww};
          

          const st=stageBox(g.i),wx=st?clamp(g.cx,st.x+ww*.42+4,st.x+st.w-ww*.42-4):g.cx,ry=st?Math.max(st.y+14,g.feet-ww*.8):g.feet-ww*.8;
          c0.prop=add({k:'wave-crest',x:wx,y:g.feet+4,w:ww,ax0:.5,ay0:.92,delay:Math.max(0,left-.75),life:Math.min(left,.75)+1.6,z:38,must:true,
            tick(p){const k=Math.min(1,p.age/.75);p.sy=.05+.95*EZ.out(k);p.sx=.8+.2*k;},draw:inStage(g.i,(c,p)=>{c.scale(p.sx||1,p.sy||1);sprite(c,'wave-crest',ww,.5,.92);}),a:[[0,.9],[.3,1],[1,1]]});
          add({k:'prop-life-ring',x:g.cx+6,y:ry,w:16,life:.75,delay:Math.max(0,left-.75),z:39,draw:inStage(g.i,c=>sprite(c,'prop-life-ring',16)),tick(p){const k=EZ.out(Math.min(1,p.age/.55));p.y=g.feet-(g.feet-ry)*k+Math.sin(p.age*12)*2;p.rot=Math.sin(p.age*8)*.3;},a:[[0,0],[.2,1]]});}
      }else if(card==='blizzard'){
        const h=halfOf(i,other(side)),vx=h.cx,vy=h.cy;c0.fix={vx,vy};
        c0.prop=add({k:'snow-vortex',x:vx,y:vy,w:90,life:Math.min(left,.6)+2.4,delay:Math.max(0,left-.6),z:36,blend:'lighter',vr:-7,must:true,tick(p){p.y=vy-160*(1-EZ.out(Math.min(1,p.age/.5)));},s:[[0,.3],[.2,1,'out'],[.85,1.1],[1,.6]],a:[[0,0],[.08,.95],[.8,.9],[1,0]]});
      }else if(card==='grand_parade'){
        
        const y=(G?G.h:H)-6,x0=26,x1=(G?G.w:W)-26;c0.fix={y};
        smoke(x0,y-8,4,{w0:14,w1:22,l0:.4,l1:.6});at(left+3-.05,()=>smoke(x1,y-8,4,{w0:14,w1:22,l0:.4,l1:.6}));
        c0.prop=add({k:'prop-parade-drum',x:x0,y,w:40,life:left+3,z:53,must:true,ext:60,big:true,tick(p,dt,u){p.x=x0+(x1-x0)*u;p.y=y-Math.abs(Math.sin(p.age*9))*6;p.rot=Math.sin(p.age*9)*.08;}});
        for(let t=.2;t<left+3;t+=.3)at(t,()=>{if(!c0.prop||c0.prop.dead)return;add({k:'fx-ring',x:c0.prop.x,y:y-6,w:30,life:.3,z:52,blend:'lighter',tint:COL.gold,mix:.6,sy:.5,s:[[0,.5],[1,1.4,'out']],a:[[0,.8],[1,0]],cos:true});});
      }else if(card==='amp_up'){
        const q=spotIn(i,side,40,35);c0.fix={sx:q.x,sy:q.y+35*.4};
      }
      
      if(rm&&c0.prop&&!c0.prop.dead&&!c0.prop.hold)c0.prop.life=Math.max(c0.prop.life||.5,left+Math.min(0,c0.prop.age)+1.6);
      return left+.6;
    });
  }
  



















  const trickOf=typeof o.trickFx==='function'?o.trickFx:null,cardArtOf=typeof o.cardArt==='function'?o.cardArt:null,levelTextOf=typeof o.levelText==='function'?o.levelText:null;
  
  const CT=new Map(),CT_UNDER=new Set(['water_balloon','big_splash','shove','encore_flowers','amp_up','magnet_beam']),CARDIMG=new Map();
  


  const CT_MARGIN=48,CT_REACH=Object.freeze({water_balloon:150,big_splash:150,snowball_toss:130});
  let CTE=null,cteAskT=-1e9,mSeq=0,ctFrame=[];
  function ctEngine(){
    if(CTE)return CTE;if(!trickOf||T-cteAskT<1)return null;cteAskT=T;
    let e=null;try{e=trickOf();}catch(_){e=null;}
    if(e&&typeof e.build==='function'&&typeof e.has==='function'&&e.TI>e.TA){CTE=e;
      
      if(GPU_CANVAS&&typeof e.canvases==='function')try{e.canvases(GPU_CANVAS);}catch(_){}
      


      let deck=null;
      if(sceneBoth())try{const ids=o.trickDeck?.();if(typeof ids?.has==='function')deck=ids;}catch(_){}
      for(const k of TRICKS)if(!deck||deck.has(k))ctCard(k);
    }
    return CTE;
  }
  const classicOn=()=>!rm&&!!ctEngine();
  function ctCard(card){
    if(CARDIMG.has(card))return CARDIMG.get(card);let im=null;
    try{const url=cardArtOf&&cardArtOf(card),Img=win.Image||globalThis.Image;if(url&&typeof Img==='function'){im=new Img();im.decoding='async';pictureSource(im,url);}}catch(_){im=null;}
    CARDIMG.set(card,im);return im;
  }
  const ctSc=()=>{const b=stageBox(0)||stageBox(1)||stageBox(2);return b&&b.w>0?b.w/118:1;};
  









  const restSeen=new Map();
  function ctRest(g){
    if(!g)return null;if(g.rest)return g.rest;
    const uid=String(g.uid),q=pv('restOf',uid);
    if(q&&q.s>0&&(q.stage==null||q.stage===g.i)){const r={cx:q.cx,cy:q.cy,s:q.s};restSeen.delete(uid);restSeen.set(uid,{i:g.i,r,t:T});if(restSeen.size>96)restSeen.delete(restSeen.keys().next().value);return r;}
    const w=restSeen.get(uid);if(w&&w.i===g.i&&T-w.t<2)return w.r;
    const e=pv('tileNow',uid)||G&&G.by&&G.by[uid];if(e&&e.stage===g.i)return {cx:e.x+e.w/2,cy:e.y+e.h/2,s:Math.min(e.w,e.h)*.8};
    return {cx:g.cx,cy:g.cy,s:g.s};
  }
  const ctGeo=g=>g?Object.assign({},g,{rest:ctRest(g)}):null;
  




  function aimOn(g){
    const q=ctRest(g),s=Math.max(8,Math.min(g.s,q&&q.s>0?q.s:g.s)),st=stageBox(g.i);
    let x=q?q.cx:g.cx,ring=s*1.25;
    if(st){ring=Math.min(ring,Math.max(8,st.w-16));x=clamp(x,st.x+8+ring/2,st.x+st.w-8-ring/2);}
    return {x,y:q?q.cy:g.cy,s,ring};
  }
  

  function ctHold(inst){
    if(inst.hold>0||inst.hitT==null)return;
    const f=inst.id==='startle_horn'?'startledUntil':(inst.id==='snowball_toss'||inst.id==='freeze_pop'||inst.id==='blizzard')?'frozenUntil':'';if(!f)return;
    let h=0;for(const u of (inst.aimUid?[inst.aimUid]:[...(inst.victims||[])])){const r=acts.get(String(u));if(r&&r[f]>lastClock)h=Math.max(h,(r[f]-lastClock)/1000);}
    if(h>0)inst.hold=h+(T-inst.hitT);
  }
  







  function ctBodiesGone(inst){
    if(inst.bodiesGoneT!=null||inst.hitT==null)return;
    const bodies=inst.aimUid?[String(inst.aimUid)]:[...(inst.victims||[])].map(String);
    if(!bodies.length||bodies.some(u=>acts.has(u)))return;
    inst.bodiesGoneT=Math.max(T,inst.hitT);
  }
  function ctZone(inst){
    if(inst.id!=='amp_up'&&inst.id!=='stink_cloud')return;if(inst.zone>0||inst.hitT==null)return;
    const z=(lastM&&lastM.zones||[]).find(z=>z.stageIdx===inst.stage&&z.owner===inst.caster&&z.cardId===inst.id);
    if(z){inst.zone=Math.max(.5,(Number(z.until)-lastClock)/1000+(T-inst.hitT));if(z.ampRate>0)inst.rateText='+'+(Math.round(z.ampRate*10)/10)+'/s';if(z.cutRate>0)inst.tickText='\u2212'+(z.cutRate/1000)+'s';}
  }
  




  const ctHubs=new Map();
  function ctHub(i){
    const box=root.querySelector?root.querySelector('#st'+i+'-box'):null;if(!box)return null;
    const chip=box.querySelector(':scope > .st-chip'),key=gVer+'|'+!!chip,was=ctHubs.get(i);
    if(was&&was.key===key)return was.r;
    let r=null;const hb=rectIn(box.querySelector('.pk-hype'));
    if(hb){r={top:hb.y,foot:hb.y+hb.h};const c=chip&&rectIn(chip);if(c){r.top=Math.min(r.top,c.y);r.foot=Math.max(r.foot,c.y+c.h);}}
    if(r)ctHubs.set(i,{key,r});return r;
  }
  



  function ctScene(inst){
    const sc=ctSc(),D=v=>v/sc,open=new Set(openStages());
    const st=[0,1,2].map(i=>{const b=stageBox(i);if(!b)return null;const hr=halfOf(i,'rival'),hy=halfOf(i,'you'),Hh=h=>({x:D(h.x),y:D(h.y),w:D(h.w),h:D(h.h)}),hub=ctHub(i),fl=floorOf(i);
      return {x:D(b.x),y:D(b.y),w:D(b.w),h:D(b.h),mid:D(hr.y+hr.h),r:D(fl?fl.r+Math.max(0,fl.x-b.x):22),open:open.has(i),half:{rival:Hh(hr),you:Hh(hy)},hub:hub?{top:D(hub.top),foot:D(hub.foot)}:null,
        pill:{you:{x:D(b.x+b.w/2)-8,y:D(hy.y),w:16,h:14},rival:{x:D(b.x+b.w/2)-8,y:D(hr.y+hr.h)-14,w:16,h:14}}};});
    const tileOf=g=>{if(!g)return null;const q=ctRest(g);return {uid:String(g.uid),uids:[String(g.uid)],side:g.side,stage:g.i,cx:D(q.cx),cy:D(q.cy),size:D(Math.min(q.s*.9,46)),tile:null,url:''};};
    const tiles=[];for(const r of acts.values()){const e=tileOf(geoOf(r.uid));if(e)tiles.push(e);}
    const by={};for(const e of tiles)by[e.uid]=e;
    const cas=inst.caster,vic=inst.id==='encore_flowers'||inst.id==='amp_up'?cas:other(cas),set=inst.victims;
    const lv=inst.level||0;let lt='';if(lv>0){try{lt=levelTextOf?String(levelTextOf(lv)||''):'';}catch(_){lt='';}}
    const S={park:true,caster:cas,victims:vic,dir:vic==='rival'?-1:1,col:cas==='you'?'#7CC8FF':'#FF9DB8',stage:inst.stage,st,W:D(W),H:D(H),
      hold:inst.hold||0,zone:inst.zone||0,rateText:inst.rateText||'',tickText:inst.tickText||'',aim:null,from:null,dest:null,bodiesGone:inst.bodiesGoneT!=null&&inst.hitT!=null?Math.max(0,inst.bodiesGoneT-inst.hitT):null,
      
      level:lv,levelText:lt,cardImg:inst.hitT!=null&&sceneBoth()?undefined:ctCard(inst.id)};
    
    if(inst.id==='amp_up'&&midCtx())S.midLayer=true;
    S.victimActs=s=>tiles.filter(a=>a.side===vic&&(s==null||a.stage===s)&&(!set||a.uids.some(u=>set.has(u))));
    S.liveVictims=s=>tiles.filter(a=>a.side===vic&&(s==null||a.stage===s));
    S.casterActs=s=>tiles.filter(a=>a.side===cas&&(s==null||a.stage===s));
    S.halfRect=(i,side)=>{const s=st[i];return s?s.half[side]:{x:0,y:0,w:0,h:0};};
    




    const floorClip=(c,i)=>{if(floorPath(c,i,D))c.clip();};
    S.floorFoot=i=>{const k=floorOf(i),s0=st[i];if(!k)return s0?s0.y+s0.h:0;return D(k.y+k.h);};
    S.floorRect=(i,side)=>{const f=floorOf(i,side);return f?{x:D(f.x),y:D(f.y),w:D(f.w),h:D(f.h)}:S.halfRect(i,side);};
    S.clipHalf=(c,i,side)=>{floorClip(c,i);const h=S.halfRect(i,side);c.beginPath();c.rect(h.x,h.y,h.w,h.h);c.clip();};
    S.clipBox=(c,i)=>{const s=st[i];if(!s)return;if(floorPath(c,i,D)){c.clip();return;}CTE.rr(c,s.x,s.y,s.w,s.h,s.r);c.clip();};
    S.launch=(i,o)=>{const s=st[i]||st.find(Boolean);return s?[s.x+s.w/2+(o||0),cas==='you'?s.y+s.h-40:s.y+40]:[0,0];};
    S.art=()=>null;
    const spot=(i,size)=>{const s=st[i];if(!s)return null;const h=s.half[vic];return {uid:'',uids:[],side:vic,stage:i,cx:h.x+h.w/2,cy:h.y+h.h/2,size:size||30,tile:null};};
    const m=lastM||{};
    

    if(inst.id==='shove'){
      if(inst.hitT!=null){S.from=tileOf(inst.from)||by[inst.aimUid]||null;S.aim=inst.toStage!=null?spot(inst.toStage,S.from&&S.from.size):(by[inst.aimUid]||S.from);S.dest=S.aim;
        

        if(inst.toStage==null&&inst.koTo!=null&&S.aim&&inst.koTo!==S.aim.stage){S.dest=spot(inst.koTo,S.aim.size)||S.aim;S.ko=true;}}
      else{S.aim=by[inst.aimUid]||inst.lastAim||null;
        
        if(S.aim){const act=(m.acts||[]).find(a=>String(a.uid)===String(inst.aimUid)),here=act?act.stageIdx:S.aim.stage;if(act)inst.huge=!!act.huge;
          const to=inst.huge?null:shoveTo(here,act?act.owner:vic);
          S.dest=to!=null?spot(to,S.aim.size)||S.aim:S.aim;inst.sendTo=to;}}
    }else if(inst.id==='magnet_beam'){
      if(inst.hitT!=null){S.from=tileOf(inst.from);S.aim=S.from;S.dest=spot(inst.stage,S.from&&S.from.size);}
      else{const num=u=>Number(u)||0;
        const pick=(m.acts||[]).filter(a=>a.owner===vic&&a.stageIdx!==inst.stage&&open.has(a.stageIdx)&&!a.huge&&!a.dying&&a.type==='performer')
          .sort((a,b)=>(Number(b.rankRate)||0)-(Number(a.rankRate)||0)||(Number(b.showMs)||0)-(Number(a.showMs)||0)||num(a.uid)-num(b.uid))[0];
        S.aim=pick?by[String(pick.uid)]||null:null;if(S.aim)S.dest=spot(inst.stage,S.aim.size)||S.aim;
        if(pick){const g=geoOf(pick.uid);if(g&&g.i!==inst.stage)inst.aimGeo=ctGeo(g);}}
    }else if(inst.aimUid)S.aim=by[inst.aimUid]||inst.lastAim||null;
    if(S.aim&&inst.aimUid&&by[inst.aimUid])inst.lastAim=by[inst.aimUid];
    return S;
  }
  
  function ctRect(inst,S){
    if(inst.id==='spotlight_flick'||inst.id==='grand_parade')return null;
    const set=new Set([inst.stage]);for(const q of [S&&S.aim,S&&S.from,S&&S.dest])if(q&&q.stage!=null)set.add(q.stage);if(inst.toStage!=null)set.add(inst.toStage);
    let r=null;for(const i of set){const b=stageBox(i);if(!b)continue;r=r?[Math.min(r[0],b.x),Math.min(r[1],b.y),Math.max(r[2],b.x+b.w),Math.max(r[3],b.y+b.h)]:[b.x,b.y,b.x+b.w,b.y+b.h];}
    const m=(CT_REACH[inst.id]||CT_MARGIN)*ctSc();
    return r?[r[0]-m,r[1]-m,r[2]+m,r[3]+m]:null;
  }
  



  let ctSlideFrame=-1,ctSlideSig='';
  function ctSlides(){
    if(ctSlideFrame===frames)return ctSlideSig;ctSlideFrame=frames;
    let s='';
    for(const r of acts.values()){const uid=String(r.uid);if(!pv('sliding',uid))continue;const g=geoOf(uid),q=g&&ctRest(g);if(q)s+=uid+':'+Math.round(q.cx)+','+Math.round(q.cy)+','+Math.round(q.s)+';';}
    return ctSlideSig=s;
  }
  

  function ctBuild(inst){
    ctHold(inst);ctZone(inst);ctBodiesGone(inst);
    const sig=(inst.hitT==null?'a':'h')+'|'+gVer+'|'+mSeq+'|'+(inst.hold||0)+'|'+(inst.zone||0)+'|'+(inst.toStage==null?'':inst.toStage)+'|'+(inst.bodiesGoneT==null?'':'g')+'|'+ctSlides();
    if(inst.sig===sig)return inst.F;
    inst.sig=sig;let F=null,S=null;
    try{S=ctScene(inst);F=CTE.build(inst.id,S);}catch(error){report(error);F=null;}
    
    {const q=S&&(S.from||S.aim),sc=ctSc();inst.aimAt=q?{uid:q.uid||null,x:q.cx*sc,y:q.cy*sc,s:q.size*sc}:null;}
    
    if(inst.id==='shove'&&S&&S.dest){const o=S.from||S.aim;inst.punch=o?(Math.hypot(S.dest.cx-o.cx,S.dest.cy-o.cy)>4?Math.sign(S.dest.cx-o.cx)||1:0):null;inst.ko=!!S.ko;}
    inst.F=F||null;inst.rect=F?ctRect(inst,S):null;inst.urect=F?ctUnderRect(inst):null;
    return inst.F;
  }
  



  function ctUnderRect(inst){
    if(inst.id==='amp_up'){const h=halfOf(inst.stage,inst.caster);if(h&&h.w>0&&h.h>0)return [h.x-1,h.y-1,h.x+h.w+1,h.y+h.h+1];}
    return inst.rect;
  }
  
  function ctLive(){
    if(!CT.size)return [];
    if(!CTE||rm){CT.clear();return [];}
    const out=[];
    for(const inst of [...CT.values()]){
      const c0=inst.c0;
      if(inst.hitT==null&&c0&&!c0.pendingNow&&c0.goneT!==undefined&&T-c0.goneT>.7){CT.delete(inst.key);continue;}
      
      if(ctShut(inst)){CT.delete(inst.key);stats.curtained++;continue;}
      const t=inst.hitT==null?Math.min(CTE.TI-1e-4,Math.max(CTE.TA,CTE.TI-Math.max(0,inst.landT-T))):CTE.TI+(T-inst.hitT);
      const F=ctBuild(inst);
      if(!F){if(inst.hitT!=null&&T-inst.hitT>4)CT.delete(inst.key);continue;}
      if(t>F.dur){CT.delete(inst.key);continue;}
      
      if(inst.look===undefined)inst.look=tlOn()&&!!TLK[inst.id];
      inst.t=t;out.push(inst);
    }
    return out;
  }
  function ctPaint(c,inst,layer){
    const F=inst.F;if(!F||!F.draw)return;
    


    if(inst.look&&inst.t>=CTE.TI)return;
    c.save();
    const r=layer==='under'&&inst.urect!==undefined?inst.urect:inst.rect;if(r){c.beginPath();c.rect(r[0],r[1],r[2]-r[0],r[3]-r[1]);c.clip();}
    const sc=ctSc();c.scale(sc,sc);
    try{F.draw(c,inst.t,layer);}catch(error){report(error);}
    c.restore();
  }
  
  function ctCast(c0){
    const left=Math.max(0,(c0.dueClock-lastClock)/1000);
    c0.classic=true;c0.castT=T;c0.landT=T+left;
    if(c0.aimUid){const g=geoOf(c0.aimUid);if(g)c0.fromGeo=ctGeo(g);}
    CT.set(c0.key,{key:c0.key,id:c0.cardId,caster:c0.owner,stage:c0.stageIdx,aimUid:c0.aimUid,level:c0.level||0,landT:c0.landT,hitT:null,c0});
    return effect('cast:'+c0.cardId,c0.key,()=>left+.6);
  }
  function castTrick(c0){return classicOn()?ctCast(c0):parkCastTrick(c0);}
  function resolveTrick(card,side,i,G0,c0){
    if(rm){const was=snap;snap=true;try{return parkResolveTrick(card,side,i,G0,c0);}finally{snap=was;}}
    return (c0?c0.classic&&!rm&&!!CTE:classicOn())?ctResolve(card,side,i,G0,c0):parkResolveTrick(card,side,i,G0,c0);
  }
  

  function retire(p){if(!p||p.dead)return;if(rm&&p.age>=0&&p.uFix!==undefined)p.life=Math.min(p.life,p.age+.25);else kill(p);}
  

  function standsAt(uid,was){
    const g=uid==null?null:stoodAt(uid);
    return g&&(!was||g.i===was.i)?ctGeo(g):was||ctGeo(g);
  }
  
  function ctLand(card,side,i,c0,cutsOf,moved,encored){
    let inst=c0?CT.get(c0.key):null;
    if(!inst){inst={key:'r:'+card+':'+side+':'+T.toFixed(3),id:card,caster:side,stage:i,aimUid:c0&&c0.aimUid||null,level:c0&&c0.level||0,landT:T,c0:null};CT.set(inst.key,inst);}
    inst.hitT=T;inst.sig='';
    const vic=card==='encore_flowers'||card==='amp_up'?side:other(side);
    inst.victims=new Set(cutsOf.map(e=>String(e.uid)).concat(encored.map(e=>String(e.uid))));
    const unit=['spotlight_flick','water_balloon','shove','snowball_toss','freeze_pop','encore_flowers','big_splash'].includes(card);
    if(unit&&!inst.aimUid&&inst.victims.size)inst.aimUid=[...inst.victims][0];
    if(!unit&&card!=='magnet_beam'&&!inst.victims.size){const parade=card==='grand_parade';for(const r of acts.values())if(r.side===vic&&(parade||r.stageIdx===i))inst.victims.add(String(r.uid));}
    



    if(card==='shove'){const mv=moved.find(e=>String(e.uid)===String(inst.aimUid));inst.from=standsAt(inst.aimUid,c0&&c0.fromGeo);if(mv)inst.toStage=Number(mv.stageIdx);}
    if(card==='magnet_beam'){const mv=moved[0];if(mv){inst.aimUid=String(mv.uid);inst.from=standsAt(mv.uid,inst.aimGeo&&String(inst.aimGeo.uid)===String(mv.uid)?inst.aimGeo:null);inst.toStage=Number(mv.stageIdx);}}
    
    if(card==='amp_up'||card==='stink_cloud')for(const [k,q] of CT)if(q!==inst&&q.id===card&&q.stage===i&&q.caster===side&&q.hitT!=null)CT.delete(k);
    return inst;
  }
  

  function ctResolve(card,side,i,G0,c0){
    const vSide=other(side),cutsOf=G0.filter(e=>e.type==='act_cut'&&e.card===card),pop=G0.filter(e=>e.type==='crowd_pop_resolved'&&e.card===card);
    const popAt=k=>Math.floor((pop.find(e=>e.stageIdx===k)||pop[0]||{amount:0}).amount/1000);
    const victims=cutsOf.map(e=>({g:stoodAt(e.uid),amount:Number(e.amount)||0,uid:e.uid,stageIdx:e.stageIdx})).filter(v=>v.g);
    const moved=G0.filter(e=>e.type==='act_moved');
    const encored=G0.filter(e=>e.type==='act_encored'&&e.card===card);
    const frozen=new Set(G0.filter(e=>e.type==='act_frozen').map(e=>String(e.uid)));
    const target=c0&&c0.aimUid?stoodAt(c0.aimUid):victims[0]&&victims[0].g;
    const ci=ctLand(card,side,i,c0,cutsOf,moved,encored);
    if(c0)c0.done=true;
    const payoff=(x,y,d)=>{const n=popAt(i);if(n>0)crowdPop(i,side,x,y,n,{delay:d||0,plaque:false});};
    const hx=halfOf(i,vSide),st=stageBox(i),sc=ctSc();
    const flagFreeze=(cold,delay)=>{for(const uid of frozen){const r=acts.get(uid);if(r){r.cold=cold;r.freezeBy=card;r.pendingIce=(delay||{})[uid]||0;}}};
    switch(card){
      case 'spotlight_flick':{const g=target;if(!g)break;victims.forEach(v=>cut(v.g,v.amount,{delay:.04}));payoff(g.cx,g.cy+22,.3);return 2.4;}
      case 'water_balloon':{const g=target;if(!g)break;
        actsOn(g.i,g.side,q=>q.uid!==g.uid).filter(q=>Math.hypot(q.cx-g.cx,q.cy-g.cy)<g.s*1.8).forEach(q=>flinch(q,{dir:q.cx<g.cx?-1:1,delay:.06}));
        victims.forEach(v=>cut(v.g,v.amount));payoff(g.cx,g.cy+24,.2);return 2.6;}
      case 'startle_horn':{
        const mid=st?(st.mid||st.y+st.h/2):H/2,mx=st?st.x+st.w/2:W/2,my=mid+(vSide==='rival'?18:-18)*sc;
        const dl=g=>Math.max(0,(Math.hypot(g.cx-mx,g.cy-my)-12*sc)/(480*sc));
        for(const e of G0.filter(e=>e.type==='act_startled')){const r=acts.get(String(e.uid)),g=r&&geoOf(r.uid);if(g)r.startleDelay=dl(g);}
        victims.forEach(v=>cut(v.g,v.amount,{delay:dl(v.g)+.05}));payoff(hx.cx,hx.cy,.2);return 2.8;}
      case 'shove':{const g=target;if(!g)break;
        const mv=moved.find(e=>String(e.uid)===String(g.uid)),huge=acts.get(String(g.uid))&&acts.get(String(g.uid)).huge;
        
        const fg=ci.from&&String(ci.from.uid)===String(g.uid)?ci.from:g;
        
        const died=!mv&&G0.some(e=>e.type==='act_died'&&String(e.uid)===String(g.uid)),ko=died&&!huge;
        if(ko){const k=knockedOut(g,ci);ci.koTo=k.to;ci.way=k.w;}else ci.way=punchWay(g,mv?Number(mv.stageIdx):null);
        



        victims.forEach(v=>{if((mv||died)&&String(v.uid)===String(g.uid)){if(v.amount>=500)stub(fg.cx,fg.head-6,fg.side,{delay:.04});}else cut(v.g,v.amount,{delay:.04});});
        if(mv)move(fg,mv.stageIdx,g.side,{delay:.04,dur:.58});
        else if(huge&&!died)at(.04,()=>{drawn(g,'flinch');add({k:'badge-anchor',x:g.x+g.s-6,y:g.y+6,w:13,life:1.6,z:47,s:rm?1:[[0,0],[.15,1.25,'back'],[.25,1],[.85,1],[1,0,'in']]});});
        payoff(g.cx,g.cy+26,.3);return 2.6;}
      case 'snowball_toss':case 'freeze_pop':{const g=target;if(!g)break;flagFreeze(card==='freeze_pop');victims.forEach(v=>cut(v.g,v.amount,{delay:.1}));payoff(g.cx,g.cy+26,.3);return 2.4;}
      case 'popcorn_blast':{const up=vSide==='rival';victims.forEach((v,n)=>cut(v.g,v.amount,{delay:(up?.3:.55)+n*.03}));payoff(hx.cx,hx.cy,.35);return 3.2;}
      case 'encore_flowers':{const g=target||(encored[0]&&geoOf(encored[0].uid));if(!g)break;hop(g,4);encored.forEach(e=>encore(geoOf(e.uid),{delay:.15}));if(!encored.length)encore(g,{delay:.15});payoff(g.cx,g.head-8,.3);return 2.4;}
      case 'amp_up':{
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='amp'),life=z?Math.max(1,(z.until-lastClock)/1000):6;
        const yours=performers(i,side);for(let t=.5;t<Math.min(life,24);t+=1)at(t,()=>{if(!zones.size)return;yours.forEach(q=>hop(q,2,0,260));});
        const h=halfOf(i,side);payoff(h.cx,h.cy,.2);return life+.8;}
      case 'stink_cloud':{
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='cut'),life=z?Math.max(1,(z.until-lastClock)/1000):8;
        for(let t=1;t<=Math.min(life,16);t+=1)at(t-.2,()=>{if(!zones.size)return;performers(i,vSide).forEach((q,n)=>{flinch(q,{delay:n*.04,ms:300});stub(q.cx,q.head-4,q.side,{delay:n*.04});});});
        payoff(hx.cx,hx.cy+40,.4);return Math.min(life,16)+.4;}
      case 'magnet_beam':{
        const mv=moved[0],g=mv?stoodAt(mv.uid):target;
        if(g){const moving=mv?String(mv.uid):null;victims.forEach(v=>{if(String(v.uid)!==moving)cut(v.g,v.amount);});if(mv){const fg=ci&&ci.from&&String(ci.from.uid)===String(mv.uid)?ci.from:g;move(fg,mv.stageIdx,g.side,{arc:20,dur:.42,spin:0});}}
        const h=halfOf(i,side);payoff(h.cx,h.cy,.5);return 3.2;}
      case 'big_splash':{const g=target;if(!g)break;victims.forEach(v=>cut(v.g,v.amount,{big:true,delay:.2}));payoff(g.cx,g.cy+30,.3);return 2.6;}
      case 'blizzard':{
        const delays={};for(const uid of frozen){const g=geoOf(uid);if(g)delays[uid]=.25+Math.max(0,g.cx-hx.x)/(400*sc);}
        flagFreeze(false,delays);victims.forEach(v=>cut(v.g,v.amount,{delay:(delays[v.uid]||.25)+.05}));payoff(hx.cx,hx.cy+40,.4);return 3.6;}
      case 'grand_parade':{
        

        const order=openStages().slice().sort((a,b)=>a-b);
        order.forEach((k,n)=>at(.2+n*.25,()=>effect('trick:grand_parade:'+k,'parade:'+k+':'+T.toFixed(3),()=>{
          G0.filter(e=>e.type==='act_cut'&&e.card===card&&e.stageIdx===k).forEach((e,m)=>{const q=geoOf(e.uid);if(q)cut(q,e.amount,{delay:m*.05});});
          const n2=popAt(k),s=stageBox(k);if(n2>0&&s)stars(k,side,s.x+s.w/2,(s.mid||s.y+s.h/2)+(side==='you'?40:-40),n2,{delay:.1});return 2;})));
        return order.length*.25+2.4;}
    }
    const g=target||(victims[0]&&victims[0].g);
    victims.forEach(v=>cut(v.g,v.amount));
    payoff(g?g.cx:hx.cx,g?g.cy+24:hx.cy,.15);
    return 1.6;
  }
  
















  let tlOk=null,tlLast=false,TLQ=[],TLF=[],tlCarryAt=-1;
  



  const TL_CARRY=new Map();
  function tlCarried(c,uid,O,clipped){
    if(!tlOk&&!abilities.length)return;
    if(tlCarryAt!==frames){TL_CARRY.clear();tlCarryAt=frames;}
    let m=null;try{m=c.getTransform();}catch(_){m=null;}
    TL_CARRY.set(String(uid),clipped||!m?null:{m:[m.a,m.b,m.c,m.d,m.e+BX,m.f+BY],O:{x:O.x,y:O.y,scale:O.scale,rot:0,alpha:O.alpha,k:O.k,act:O.act}});
  }
  const TLL=new Map();
  const tlOn=()=>{if(tlOk===null)tlOk=!!surf&&surf.trickOn===true&&typeof surf.trickLooks==='function'&&onScene('under');return tlOk&&!rm;};
  
  const TL_TINT=Object.freeze({gold:[1,.8,.38],ghost:[.6,.8,1],ice:[0,1,0],frost:[0,1,0]});
  const rampU=(u,a,b)=>clamp((u-a)/((b-a)||1e-6),0,1);
  const envU=(u,a,b,c,d)=>rampU(u,a,b)*(1-rampU(u,c,d));
  const c01=c=>colOf(c).map(v=>v/255);
  const WATER=[.62,.86,1],ICE=[.78,.94,1],GOLD=[1,.82,.4],VIOLET=[.72,.5,1],CYAN=[.45,.9,1],PINK=[1,.42,.85],WARM=[1,.93,.78];
  function tlSeed(inst){if(inst.tlSeed==null){let h=0;const s=String(inst.key);for(let k=0;k<s.length;k++)h=(h*31+s.charCodeAt(k))|0;inst.tlSeed=((h>>>0)%997)/997;}return inst.tlSeed;}
  

  const tq=o=>{o.k='q';TLQ.push(o);};
  const tb=(inst,name,p,x,y,o,extra)=>{TLQ.push(Object.assign({k:'b',id:inst.key+'|'+name,p,x,y,o:o||null},extra||null));};
  const tf=(look,uid,a,extra)=>{if(uid!=null&&a>.004)TLF.push(Object.assign({look,uid:String(uid),a:Math.min(1,a)},extra||null));};
  const tGlow=(x,y,rx,ry,c,a,o)=>{if(a>.003)tq(Object.assign({x,y,w:rx,h:ry,m:'glow',c:[c[0],c[1],c[2],a],b:'add'},o||null));};
  const tRing=(x,y,r,w,c,a,chroma,o)=>{if(!(a>.003))return;const R=r+w*3+2;tq(Object.assign({x,y,w:R,h:R,m:'ring',p:[r/R,w/R,chroma?1:0,0],c:[c[0],c[1],c[2],a],b:'add'},o||null));};
  const tShock=(x,y,r,w,a,o)=>{if(!(a>.003))return;const R=r+w*2+2;tq(Object.assign({x,y,w:R,h:R,m:'shock',p:[r/R,w/R,a,0],c:[1,1,1,1],b:'add'},o||null));};
  


  const tClip=b=>b&&b.ft!=null?[Math.max(0,b.y-b.ft),Math.max(0,b.fb-(b.y+b.h))]:null;
  const tBox=(b,m,p,c,o)=>{if(b&&b.w>0&&b.h>0)tq(Object.assign({x:b.x+b.w/2,y:b.y+b.h/2,w:b.w/2,h:b.h/2,m,p,c,cl:tClip(b)},o||null));};
  
  const tBeam=(x0,y0,x1,y1,r,top,a,dust,c,o)=>{if(!(a>.003))return;const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1;
    tq(Object.assign({x:(x0+x1)/2,y:(y0+y1)/2,w:r,h:L/2,rot:Math.atan2(-dx,dy),m:'beam',p:[top,a,dust,0],c:[c[0],c[1],c[2],1],b:'add'},o||null));};
  
  const tStreak=(x0,y0,x1,y1,h,c,a,o)=>{if(!(a>.003))return;const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy);
    tq(Object.assign({x:(x0+x1)/2,y:(y0+y1)/2,w:Math.max(4,L/2+h),h,rot:Math.atan2(dy,dx),m:'streak',p:[2.4,1.2/Math.max(1,L/40),0,0],c:[c[0],c[1],c[2],a],b:'add'},o||null));};
  const tWalls=i=>{const f=floorOf(i)||stageBox(i);return f?[f.x+3,f.x+f.w-3]:null;};
  const tHalf=(i,side)=>{const f=floorOf(i,side),k=floorOf(i);if(f&&k)return {x:f.x,y:f.y,w:f.w,h:f.h,r:Math.max(0,Math.min(k.r||0,k.w/2,k.h/2)),ft:k.y,fb:k.y+k.h};
    const h=halfOf(i,side),st=stageBox(i);return st?{x:h.x,y:h.y,w:h.w,h:h.h,r:12,ft:st.y,fb:st.y+st.h}:{x:h.x,y:h.y,w:h.w,h:h.h,r:12};};
  const tStage=i=>{const f=floorOf(i);if(f)return {x:f.x,y:f.y,w:f.w,h:f.h,r:Math.max(0,Math.min(f.r||0,f.w/2,f.h/2))};const s=stageBox(i);return s?{x:s.x,y:s.y,w:s.w,h:s.h,r:16}:null;};
  
  const tTarget=inst=>{const g=inst.aimUid!=null?geoOf(inst.aimUid):null;return g||inst.from||null;};
  const tFeetX=g=>g.fx!=null?g.fx:g.cx;
  
  function tVictims(inst,i,side){
    const out=[];
    for(const r of acts.values()){if(r.stageIdx!==i||r.side!==side||r.type==='attraction')continue;if(inst.victims&&inst.victims.size&&!inst.victims.has(String(r.uid)))continue;const g=geoOf(r.uid);if(g)out.push(g);}
    return out;
  }
  
  function tFlying(uid){
    for(const p of parts)if(!p.dead&&p.flying&&p.draw&&p.draw._uid===String(uid)&&p.age>=0)return p;
    return null;
  }
  const TLK={
    

    water_balloon(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const walls=tWalls(g.i),feet=g.feet,hx=g.cx,hy=g.head+g.s*.12,s=g.s,sd=tlSeed(inst);
      tb(inst,'crown','drops',hx,hy,{floor:feet+2,walls,rest:[.25,.35]});
      tb(inst,'spray','drops',hx,hy,{n:[18,24],speed:[60,170],size:[1.1,2],floor:feet+2,walls});
      tb(inst,'mist','mist',hx,hy,{n:[4,6],radius:s*.2,size:[5,9],alpha:.22});
      for(let n=0;n<4;n++)tb(inst,'drip'+n,'drops',hx+(n%2?-1:1)*s*(.16+.05*n),g.cy+s*.1,{n:[3,4],angle:PI/2,spread:.3,speed:[10,40],gravity:[520,620],size:[1.2,1.9],life:[.35,.5],floor:feet+2,walls},{delay:.55+n*.45});
      const k=rampU(u,0,.45);
      tRing(hx,hy,s*.18+s*1.05*EZ.out(k),3.2*(1-k)+.8,WATER,.85*(1-rampU(u,.12,.45)),true);
      tGlow(hx,hy,s*.9,s*.9,WATER,.24*(1-rampU(u,0,.3)));
      const pd=envU(u,.06,.3,end-1.2,end-.2);
      tq({x:tFeetX(g),y:feet+1,w:s*.78,h:s*.2,m:'puddle',p:[pd,0,0,0],c:[.42,.72,1,1],t:u,s:sd,under:true});
      tf('wet',g.uid,envU(u,0,.12,end-1.1,end-.2));
      tf('reflect',g.uid,.6*pd,{flip:feet,reach:s*.32,wide:s*.66});
    },
    

    big_splash(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const i=g.i,hf=tHalf(i,g.side),walls=tWalls(i),s=g.s,sd=tlSeed(inst),hx=g.cx,hy=g.head+s*.1;
      tb(inst,'crown','drops',hx,hy,{n:[64,76],speed:[140,380],size:[1.8,3.4],floor:g.feet+2,walls,rest:[.22,.32]});
      tb(inst,'crown2','drops',hx,hy,{n:[30,40],speed:[60,170],spread:Math.PI,floor:g.feet+2,walls},{delay:.06});
      tb(inst,'mist','mist',hx,hy,{n:[8,10],radius:s*.35,size:[8,14],alpha:.3});
      const k=rampU(u,0,.5);
      tRing(hx,hy,s*.25+s*1.6*EZ.out(k),4*(1-k)+1,WATER,.9*(1-rampU(u,.15,.5)),true);
      tGlow(hx,hy,s*1.4,s*1.4,WATER,.32*(1-rampU(u,0,.35)));
      const lvl=.66*EZ.out(rampU(u,.05,.45))*(1-EZ.io(rampU(u,end-1.25,end-.25)));
      if(lvl>.004){
        tBox(hf,'water',[lvl,hf.r,6.5*(1-rampU(u,0,1.7))+1.4,.95],[1,1,1,1],{t:u,s:sd});
        const wh=hf.h*lvl;tBox(Object.assign({},hf,{y:hf.y+hf.h-wh,h:wh}),'caustic',[.6,hf.r,42,0],[.7,.95,1,1],{b:'add',under:true,t:u,s:sd});
        for(let n=0;n<5;n++)tb(inst,'bub'+n,'bubbles',hf.x+hf.w*(.2+.15*n),hf.y+hf.h-6,{box:[hf.w*.12,4],n:[4,6]},{delay:.35+n*.3});
      }
      for(const v of tVictims(inst,i,g.side))tf('wet',v.uid,(String(v.uid)===String(g.uid)?1:.7)*envU(u,.05,.25,end-.9,end-.15));
    },
    

    snowball_toss(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const walls=tWalls(g.i),s=g.s,th=inst.hold>0?inst.hold:Math.max(.6,end-.9),hx=g.cx,hy=g.cy-s*.18,sd=tlSeed(inst);
      tb(inst,'burst','snow',hx,hy,{floor:g.feet+2,walls,rest:[.18,.28]});
      tb(inst,'powder','powder',hx,hy,{radius:s*.18,alpha:.4});
      tb(inst,'sparkle','sparkles',hx,hy,{n:[10,14],colors:[0xffffff,0xd8f0ff]});
      const k=rampU(u,0,.4);
      tRing(hx,hy,s*.2+s*.9*EZ.out(k),3*(1-k)+.8,ICE,.8*(1-rampU(u,.1,.4)),false);
      tGlow(hx,hy,s*.8,s*.8,ICE,.28*(1-rampU(u,0,.3)));
      tq({x:tFeetX(g),y:g.feet+1,w:s*.72,h:s*.2,m:'frostfloor',p:[EZ.out(rampU(u,0,.45)),rampU(u,th,th+.5),0,0],c:[1,1,1,1],s:sd,under:true});
      tf('snow',g.uid,EZ.out(rampU(u,0,.3))*(1-rampU(u,th,th+.35)));
      if(u>=th){tb(inst,'flakeoff','snow',g.cx,g.cy-s*.1,{n:[16,20],speed:[30,110],spread:1.3,size:[1.6,2.8],floor:g.feet+2,walls,box:[s*.5,s*.6]});
        tb(inst,'thawpuff','powder',g.cx,g.cy,{n:[6,8],radius:s*.2,alpha:.4});}
    },
    

    freeze_pop(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const walls=tWalls(g.i),s=g.s,sd=tlSeed(inst),gone=inst.bodiesGoneT!=null&&inst.hitT!=null?Math.max(0,inst.bodiesGoneT-inst.hitT):Infinity;
      const th=Math.min(gone,inst.hold>0?inst.hold:Math.max(.6,end-.9)),cx=g.cx,cy=g.feet-s*.5;
      tq({x:tFeetX(g),y:g.feet+1,w:s*1.3,h:s*.38,m:'frostfloor',p:[EZ.out(rampU(u,0,.35)),rampU(u,th,th+.5),0,0],c:[1,1,1,1],s:sd,under:true});
      tb(inst,'powder','powder',cx,g.feet-s*.15,{n:[8,10],radius:s*.3,alpha:.35});
      tb(inst,'glints','sparkles',cx,cy,{n:[12,16],radius:s*.4,colors:[0xffffff,0xcff1ff]});
      tb(inst,'strike','shards',cx,cy,{n:[12,16],speed:[180,380],floor:g.feet+2,walls,rest:[.15,.25]});
      tRing(cx,cy,s*.3+s*1.1*EZ.out(rampU(u,0,.4)),5*(1-rampU(u,0,.4))+1.2,ICE,(1-rampU(u,.15,.45)),true);
      tRing(cx,cy,s*.2+s*.7*EZ.out(rampU(u,.06,.4)),3*(1-rampU(u,.06,.4))+.8,[1,1,1],.8*(1-rampU(u,.15,.4)),false);
      tGlow(cx,cy,s*1.1,s*1.1,[.85,.95,1],.55*(1-rampU(u,0,.3)));
      const on=EZ.out(rampU(u,0,.45))*(1-rampU(u,th,th+.12)),blk=rampU(u,.12,.5)*(1-rampU(u,th,th+.08));
      tf('ice',g.uid,on,{crack:rampU(u,th-.75,th-.05)});
      if(blk>.004){
        const bw=s*.44,bh=s*.58;
        tq({x:cx,y:cy,w:bw,h:bh,m:'frostglass',p:[.34,8,1-blk,0],c:[1,1,1,1],s:sd});
        tq({x:cx,y:cy,w:bw+9,h:bh+9,q:[bw,bh,0,0],m:'neon',p:[.5*blk*(.85+.15*Math.sin(u*3)),8,3.5,0],c:[ICE[0],ICE[1],ICE[2],1],b:'add'});
      }
      {const n=Math.floor((u-.5)/1.4);if(n>=0&&.5+n*1.4<th-.4)tb(inst,'vapour'+n,'steam',cx+(n%2?-1:1)*s*.18,cy-s*.5,{n:[4,6],colors:[0xeaf8ff],alpha:.28});}
      if(u>=th&&gone>=th){
        tb(inst,'shatter','shards',cx,cy,{box:[s*.7,s*.95],floor:g.feet+2,walls,rest:[.2,.3]});
        tb(inst,'shatter2','sparkles',cx,cy,{n:[16,20],radius:s*.4,speed:[60,200]});
        tb(inst,'thawpuff','powder',cx,cy,{n:[8,10],radius:s*.3,alpha:.45});
        const k=rampU(u,th,th+.4);tRing(cx,cy,s*.35+s*1.2*EZ.out(k),3*(1-k)+.8,[1,1,1],.9*(1-k),true);tGlow(cx,cy,s*1.1,s*1.1,ICE,.5*(1-k));
      }
    },
    

    blizzard(inst,u,end){
      const i=inst.stage;if(u<-.3||!stageBox(i))return;
      const vs=other(inst.caster),hf=tHalf(i,vs),walls=tWalls(i),sd=tlSeed(inst),sc=ctSc();
      const th=inst.hold>0?inst.hold:Math.max(1,end-.9);
      tBox(hf,'frostglass',[.42*EZ.out(rampU(u,-.3,.9)),hf.r,rampU(u,th,th+.8),0],[1,1,1,1],{s:sd});
      if(u<0)return;
      const storm=.72*envU(u,0,.3,1.7,3.2)+.2*envU(u,.3,1,th-.3,th+.6);
      tBox(hf,'fog',[storm,hf.r,EZ.out(rampU(u,0,.5)),0],[.96,.99,1,1],{q:[.6,.72,.88,0],t:u*1.6+sd*10,s:sd});
      {const n=Math.floor(u/.3);if(n<9)tb(inst,'snow'+n,'flakes',hf.x+hf.w/2,hf.y+8,{n:[14,18],box:[hf.w,10],angle:PI/2-.55,spread:.3,speed:[70,170],life:[.9,1.4],walls});}
      tGlow(hf.x+hf.w/2,hf.y+hf.h/2,hf.w*.8,hf.h*.6,ICE,.3*(1-rampU(u,0,.5)));
      for(const v of tVictims(inst,i,vs)){
        const d=.25+Math.max(0,v.cx-hf.x)/(400*sc);
        tf('snow',v.uid,EZ.out(rampU(u,d,d+.4))*(1-rampU(u,th,th+.4)));
        tq({x:tFeetX(v),y:v.feet+1,w:v.s*.7,h:v.s*.2,m:'frostfloor',p:[EZ.out(rampU(u,d,d+.4)),rampU(u,th,th+.5),0,0],c:[1,1,1,1],s:sd+v.cx*.01,under:true});
      }
    },
    

    spotlight_flick(inst,u,end){
      const g=tTarget(inst);if(!g)return;
      const st=stageBox(g.i),s=g.s;if(!st)return;
      const pre=EZ.io(rampU(inst.t,CTE.TA+.15,CTE.TI-.05)),dim=.5*pre*(1-rampU(u,.25,1));
      if(dim>.004)tq({x:FL+W/2,y:FT+H/2,w:W/2,h:H/2,m:'dim',p:[g.cx-(FL+W/2),g.cy-(FT+H/2),s*.62,s*.55],c:[0,0,.03,dim]});
      const lx=st.x+st.w*.5+(g.i-1)*st.w*.6,ly=FT-60,ba=pre*(1-rampU(u,.7,1.5));
      tBeam(lx,ly,g.cx,g.feet+s*.12,s*.7,.1,.5*ba,.4,WARM);
      tGlow(tFeetX(g),g.feet+1,s*.62,s*.16,WARM,.55*ba,{under:true});
      if(u<0)return;
      tf('flash',g.uid,1-EZ.out(rampU(u,0,.5)));
      const k=1-rampU(u,0,.5);
      tq({x:g.cx,y:g.cy,w:Math.max(90,st.w*1.5),h:10,m:'streak',p:[3,2,0,0],c:[.86,.95,1,1.1*k],b:'add'});
      tq({x:g.cx,y:g.cy,w:s*.9,h:6,rot:PI/2,m:'streak',p:[3,2.4,0,0],c:[.86,.95,1,.8*k],b:'add'});
      tGlow(g.cx,g.cy,s*2.2,s*2.2,[1,1,1],.85*(1-rampU(u,0,.28)));
      tGlow(FL+W/2,FT+H/2,W/2,H/2,[1,1,1],.22*(1-rampU(u,0,.16)),{p:[.4,0,0,0]});
      tb(inst,'burst','burst',g.cx,g.cy,{n:[34,42]});
      tb(inst,'sparkles','sparkles',g.cx,g.cy,{n:[14,18],radius:s*.4,colors:[0xffffff,0xfff1c4]},{delay:.12});
    },
    

    startle_horn(inst,u,end){
      if(u<0)return;
      const i=inst.stage,vs=other(inst.caster),st=stageBox(i),fl=tStage(i),sc=ctSc();if(!st||!fl)return;
      const mx=st.x+st.w/2,my=(st.mid||st.y+st.h/2)+(vs==='rival'?18:-18)*sc,sd=tlSeed(inst);
      for(let n=0;n<3;n++){const uu=u-n*.13;if(uu<0||uu>.8)continue;const k=uu/.8;tShock(mx,my,st.w*1.35*EZ.out(k),11*(1-k)+2,1-k);}
      if(u<.4)tq({x:mx,y:my,w:st.w*.95,h:st.w*.95,m:'speed',p:[.22,.85*(1-rampU(u,0,.4)),0,0],c:[1,1,1,1],b:'add',s:sd});
      tGlow(mx,my,st.w*.7,st.w*.7,[1,.85,.55],.5*(1-rampU(u,0,.4)));
      const sh=Math.abs(Math.sin(u*48))*(1-rampU(u,0,.9));
      if(sh>.01)tq({x:fl.x+fl.w/2+Math.sin(u*71)*1.6*(1-rampU(u,0,.9)),y:fl.y+fl.h/2,w:fl.w/2+10,h:fl.h/2+10,q:[fl.w/2,fl.h/2,0,0],m:'neon',p:[.9*sh,fl.r,5,0],c:[1,.92,.7,1],b:'add'});
      tb(inst,'notes','notes',mx,my,{n:[8,10],spread:1.2,speed:[60,120]});
      for(const v of tVictims(inst,i,vs)){
        const d=Math.max(0,(Math.hypot(v.cx-mx,v.cy-my)-12*sc)/(480*sc)),pop=envU(u-d,0,.08,.32,.55);
        if(pop>.01)tq({x:v.cx+v.s*.18,y:v.head-v.s*.1,w:v.s*.26*EZ.back(rampU(u-d,0,.12)),h:v.s*.26*EZ.back(rampU(u-d,0,.12)),m:'star',p:[4,pop,0,0],c:[1,.95,.55,1],b:'add',s:.3});
      }
    },
    

    shove(inst,u,end){
      if(u<0)return;
      const g0=inst.from||tTarget(inst);if(!g0)return;
      const s=g0.s,sd=tlSeed(inst),pop=EZ.back(rampU(u,0,.12)),fa=1-rampU(u,.22,.4),col=c01(inst.caster==='you'?'you':'rival');
      if(fa>.01){
        tq({x:g0.cx,y:g0.cy,w:s*.78*pop,h:s*.78*pop,m:'star',p:[9,fa,0,0],c:[1,.86,.3,1],s:sd});
        tq({x:g0.cx,y:g0.cy,w:s*.48*pop,h:s*.48*pop,m:'star',p:[9,fa,0,0],c:[1,1,.92,1],s:sd});
      }
      if(u<.35)tq({x:g0.cx,y:g0.cy,w:s*1.3,h:s*1.3,m:'speed',p:[.3,.9*(1-rampU(u,0,.35)),0,0],c:[1,1,1,1],b:'add',s:sd});
      tb(inst,'sparks','sparks',g0.cx,g0.cy,{n:[22,28],colors:[0xfff1b0,0xffffff,0xffd34d]});
      tb(inst,'dust','dust',g0.cx,g0.feet,{n:[10,12]});
      
      const p=tFlying(inst.aimUid);
      const H0=inst.tlHist||(inst.tlHist=[]);
      if(p){H0.push([p.x,p.y-s*.45,u]);if(H0.length>40)H0.shift();inst.tlFly=true;}
      else if(inst.tlFly&&inst.tlLand==null&&H0.length){inst.tlLand=u;}
      if(H0.length>1&&(p||u-(H0[H0.length-1][2])<.2)){
        const fade=p?1:1-rampU(u-H0[H0.length-1][2],0,.2);
        for(let n=H0.length-1;n>0&&H0[H0.length-1][2]-H0[n-1][2]<.16;n--){const a=H0[n],b=H0[n-1],k=(H0[H0.length-1][2]-b[2])/.16;tStreak(b[0],b[1],a[0],a[1],s*.22*(1-k*.6),col,.7*(1-k)*fade);tStreak(b[0],b[1],a[0],a[1],s*.08,[1,1,1],.6*(1-k)*fade);}
      }
      if(inst.tlLand!=null&&H0.length){const L=H0[H0.length-1],k=rampU(u-inst.tlLand,0,.5);tShock(L[0],L[1]+s*.45,s*.2+s*1.1*EZ.out(k),6*(1-k)+1,.8*(1-k));
        tb(inst,'land','dust',L[0],L[1]+s*.45,{n:[12,14],spread:1.4});}
    },
    

    encore_flowers(inst,u,end){
      const g=tTarget(inst);if(!g||u<0)return;
      const s=g.s,a=EZ.out(rampU(u,0,.25))*(1-rampU(u,end-.9,end-.15));
      tf('gold',g.uid,a);
      tBeam(g.cx,g.head-s*.75,g.cx,g.feet+s*.06,s*.6,.32,.55*a,.55,GOLD);
      tGlow(tFeetX(g),g.feet+1,s*.6,s*.16,GOLD,.6*a,{under:true});
      for(let n=0;n<7;n++){const th=n*1.15,y=g.feet-s*.1-n*s*.12;tb(inst,'spiral'+n,'petals',g.cx+Math.cos(th)*s*.45,y,{n:[5,7],angle:-PI/2+Math.cos(th)*.6,spread:.5,speed:[50,120],life:[1.2,1.8]},{delay:n*.1});}
      tb(inst,'shower','petals',g.cx,g.head-s*.4,{n:[26,32],spread:Math.PI,speed:[40,140],gravity:[70,120]},{delay:.6});
      tb(inst,'gold','sparkles',g.cx,g.cy,{n:[16,20],radius:s*.45,colors:[0xffe9a8,0xffd34d,0xffffff]},{delay:.1});
      tRing(g.cx,g.cy,s*.3+s*.9*EZ.out(rampU(u,0,.5)),2.5*(1-rampU(u,0,.5))+.6,GOLD,.7*(1-rampU(u,.1,.5)),false);
    },
    

    popcorn_blast(inst,u,end){
      if(u<0)return;
      const i=inst.stage,vs=other(inst.caster),hf=tHalf(i,vs),walls=tWalls(i);
      const x0=hf.x+hf.w/2,y0=hf.y+hf.h-10,floor=hf.y+hf.h-4;
      for(let n=0;n<3;n++){const d=n*.13;if(u<d)continue;
        tb(inst,'pop'+n,'kernels',x0+(n-1)*hf.w*.18,y0,{n:[16,20],speed:[380,640],spread:.9,life:[2,2.6],floor,walls,box:[hf.w*.3,6]});
        tb(inst,'steam'+n,'steam',x0+(n-1)*hf.w*.18,y0,{n:[4,5]});
        const k=rampU(u-d,0,.35);tGlow(x0+(n-1)*hf.w*.18,y0-8,hf.w*.45,hf.w*.4,[1,.85,.45],.55*(1-k));
        tRing(x0+(n-1)*hf.w*.18,y0-8,6+hf.w*.4*EZ.out(k),2.5*(1-k)+.6,[1,.9,.55],.7*(1-k),false);}
      tb(inst,'butter','sparks',x0,y0,{n:[18,22],colors:[0xfff0a0,0xffd34d,0xffffff],angle:-PI/2,spread:.9});
    },
    

    amp_up(inst,u,end){
      if(u<0)return;
      const i=inst.stage,cs=inst.caster,hf=tHalf(i,cs),st=stageBox(i),Z=inst.zone>0?inst.zone:Math.max(1,end-.6),sd=tlSeed(inst);
      const live=rampU(u,0,.35)*(1-rampU(u,Z,Z+.6));if(live<=.003||!st)return;
      const BEAT=.5,ph=(u%BEAT)/BEAT,beat=Math.exp(-ph*6),nb=Math.floor(u/BEAT),col=nb%2?PINK:CYAN;
      tBox(hf,'tiles',[ph,.62*live,Math.max(8,hf.w/8),hf.r],[.4,.75,1,1],{q:[1/BEAT,cs==='you'?1:0,0,0],b:'add',under:true,t:u,s:sd});
      tq({x:hf.x+hf.w/2,y:hf.y+hf.h/2,w:hf.w/2+10,h:hf.h/2+10,q:[hf.w/2,hf.h/2,0,0],m:'neon',p:[(.3+.7*beat)*live,hf.r,4.5,0],c:[col[0],col[1],col[2],1],b:'add',cl:tClip(hf)});
      const ey=cs==='you'?hf.y+hf.h-12:hf.y+12;
      tq({x:hf.x+hf.w/2,y:ey,w:hf.w/2-8,h:10,rot:cs==='you'?0:PI,m:'bars',p:[8,(.35+.65*beat)*live,.85*live,2],c:[1,.35,.8,1],q:[1,.85,.35,0],t:u,s:sd,b:'add'});
      const k=rampU(u,0,.6);tRing(st.x+st.w/2,ey,10+hf.w*1.2*EZ.out(k),8*(1-k)+1,[1,.83,.45],1-k,true);
      const nn=Math.floor((u-.15)/(BEAT*2));
      if(nn>=0&&u<Z)for(const a of performers(i,cs))tb(inst,'note'+a.uid+':'+nn,'notes',a.cx,a.head,{n:[1,2],colors:[0xfff1c8,0xffd46e,0xffb3e6]});
      for(const a of performers(i,cs))tGlow(a.cx,a.feet,a.s*.5,a.s*.13,col,.45*beat*live,{under:true});
    },
    

    stink_cloud(inst,u,end){
      if(u<0)return;
      const i=inst.stage,vs=other(inst.caster),hf=tHalf(i,vs),walls=tWalls(i),Z=inst.zone>0?inst.zone:Math.max(1,end-.1),sd=tlSeed(inst);
      const live=rampU(u,0,.6)*(1-rampU(u,Z-.5,Z+.1));if(live<=.003)return;
      
      tBox(hf,'fog',[live*(.34+.42*(1-rampU(u,1.4,2.8))),hf.r,.05+.95*EZ.out(rampU(u,0,1.3)),0],[.74,.96,.38,1],{q:[.44,.7,.2,0],t:u+sd*10,s:sd});
      
      tb(inst,'blast','steam',hf.x+hf.w/2,hf.y+hf.h*.55,{n:[12,16],colors:[0x9be05a,0xc8f27a,0x7cc443],alpha:.55,size:[16,30],speed:[50,150],spread:1.6,box:[hf.w*.3,hf.h*.2],walls});
      tGlow(hf.x+hf.w/2,hf.y+hf.h*.55,hf.w*.75,hf.h*.5,[.62,.95,.3],.5*(1-rampU(u,0,.55)));
      tb(inst,'flies','flies',hf.x+hf.w/2,hf.y+hf.h*.45,{box:[hf.w*.6,hf.h*.5],walls});
      {const n=Math.floor(u-.4);if(n>=0&&u<Z-.5)tb(inst,'puff'+n,'steam',hf.x+hf.w*(.25+.5*((n*.37+sd)%1)),hf.y+hf.h-14,{n:[3,4],colors:[0x9be05a,0xc8f27a],alpha:.4,size:[6,11]});}
      for(const v of tVictims(inst,i,vs))tf('haze',v.uid,.75*live);
    },
    

    magnet_beam(inst,u,end){
      if(u<-.25)return;
      const g0=inst.from||tTarget(inst);if(!g0)return;
      const side=g0.side,hb=halfOf(inst.stage,side),A={x:g0.cx,y:g0.cy},B={x:hb.cx,y:hb.cy},sd=tlSeed(inst);
      const p=u>=0?tFlying(inst.aimUid):null;if(p)A.x=p.x,A.y=p.y-g0.s*.45;
      const a=envU(u,-.25,0,.5,.9),fl=.75+.25*Math.sin(u*90)*Math.sin(u*37);
      if(a>.004){
        const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,rot=Math.atan2(dy,dx);
        tq({x:(A.x+B.x)/2,y:(A.y+B.y)/2,w:L/2,h:30,rot,m:'arc',p:[13,1.6,22,a*fl],c:[VIOLET[0],VIOLET[1],VIOLET[2],1],b:'add',t:u,s:sd});
        tq({x:(A.x+B.x)/2,y:(A.y+B.y)/2,w:L/2,h:24,rot,m:'arc',p:[8,1,31,.8*a*fl],c:[CYAN[0],CYAN[1],CYAN[2],1],b:'add',t:u,s:sd+.5});
        tGlow(A.x,A.y,34,34,VIOLET,.7*a*fl);tGlow(B.x,B.y,40,40,CYAN,.6*a*fl);
        for(const k of new Set([g0.i,inst.stage])){const b=tStage(k);if(b)tGlow(b.x+b.w/2,b.y+b.h/2,b.w*.9,b.h*.45,VIOLET,.16*a*fl,{p:[1.6,0,0,0]});}
        const hs=stageBox(inst.stage);if(hs)tq({x:B.x,y:B.y,w:hs.w*.5,h:hs.w*.5,m:'fieldlines',p:[.75*a,0,0,0],c:[VIOLET[0],VIOLET[1],VIOLET[2],1],b:'add',t:u});
      }
      if(u>=0){tb(inst,'sparksA','sparks',g0.cx,g0.cy,{n:[20,26],colors:[0xd9c2ff,0xffffff,0x9fe8ff]});}
      if(u>=.46){tb(inst,'sparksB','sparks',B.x,B.y,{n:[18,22],colors:[0xd9c2ff,0xffffff,0x9fe8ff]});const k=rampU(u,.46,.9);tShock(B.x,B.y,g0.s*.2+g0.s*1.2*EZ.out(k),5*(1-k)+1,.7*(1-k));}
      if(u>=.5)tf('jolt',inst.aimUid,.85*(1-rampU(u,.6,1.4)));
    },
    

    grand_parade(inst,u,end){
      const vs=other(inst.caster),order=openStages().slice().sort((a,b)=>a-b),cols=[[1,.84,.4],[1,.45,.8],[.45,.85,1]],fws=[0xffd34d,0xff6fb5,0x6fd6ff];
      order.forEach((k,n)=>{
        const st=stageBox(k);if(!st)return;
        const hv=tHalf(k,vs),d=.2+n*.25,P={x:hv.x+hv.w/2,y:hv.y+hv.h*(vs==='rival'?.36:.42)},c=cols[n%3];
        if(u>=d-.58)tb(inst,'rocket'+k,'rockets',P.x,P.y+224,{speed:[560,560],gravity:[400,400],drag:[.45,.45],life:[.58,.58],spread:0});
        if(u<d)return;
        const uu=u-d,kk=rampU(uu,0,.7);
        tb(inst,'fw'+k,'firework',P.x,P.y,{colors:[fws[n%3],0xffffff]});
        tb(inst,'fw2'+k,'sparkles',P.x,P.y,{n:[10,14],radius:st.w*.3,colors:[fws[n%3],0xffffff]},{delay:.25});
        tGlow(P.x,P.y,st.w*1.5,st.w*1.5,c,.55*(1-rampU(uu,0,.6)));
        tRing(P.x,P.y,10+st.w*.75*EZ.out(kk),3*(1-kk)+.8,c,.8*(1-kk),true);
        tb(inst,'confetti'+k,'confetti',hv.x+hv.w/2,hv.y+hv.h-6,{n:[34,42],box:[hv.w*.6,6],walls:tWalls(k)},{delay:.05});
        for(const v of tVictims(inst,k,vs))tf('flash',v.uid,.55*(1-rampU(uu,0,.4)));
      });
    }
  };
  
  
  function tlLayer(look){
    let L=TLL.get(look);if(L)return L;
    const el=doc.createElement('canvas');el.className='pfx-l pfx-l-'+look;el.setAttribute('aria-hidden','true');
    el.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:1;visibility:hidden;contain:strict;';
    const fig=board.querySelector&&board.querySelector('canvas.pk-fig');
    if(fig&&fig.parentNode===board)board.insertBefore(el,look==='reflect'?fig:fig.nextSibling);else board.appendChild(el);
    const attrs={layer:'pfx-l-'+look,keep:true,look,lookColor:(TL_TINT[look]||[0,0,0]).slice()};
    if(look==='flight')attrs.look=null;
    let c=null;try{c=surf.context(el,attrs);}catch(_){c=null;}
    L={el,c,attrs,lit:false,box:''};TLL.set(look,L);return L;
  }
  function tlFigures(){
    const by=new Map();
    
    for(const f of TLF){const r=acts.get(String(f.uid));f.frozen=!!r&&r.frozenUntil>lastClock;const k=f.look==='snow'&&f.frozen?'frost':f.look;
      let l=by.get(k);if(!l)by.set(k,l=[]);l.push(f);}
    for(const [look,L] of TLL)if(!by.has(look)&&L.lit){try{L.c.setTransform(1,0,0,1,0,0);L.c.clearRect(0,0,L.el.width,L.el.height);}catch(_){}L.lit=false;L.el.style.visibility='hidden';}
    for(const [look,list] of by){
      const L=tlLayer(look),c=L&&L.c;if(!c)continue;
      if(L.el.width!==FW||L.el.height!==FH){L.el.width=FW;L.el.height=FH;}
      const css=FL+','+FT+','+W+','+H;if(L.box!==css){L.box=css;L.el.style.left=FL+'px';L.el.style.top=FT+'px';L.el.style.width=W+'px';L.el.style.height=H+'px';}
      c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,FW,FH);
      if(look==='portrait')L.attrs.lookColor[0]=list[0].age;
      if(look==='ice')L.attrs.lookColor[0]=list.reduce((m,f)=>Math.max(m,f.crack||0),0);
      let drew=false;
      for(const f of list){
        const g=geoOf(f.uid);if(!g)continue;
        const x=g.fx!=null?g.fx:g.cx,y=g.fy!=null?g.fy:g.feet;
        if(tlCarryAt===frames&&TL_CARRY.has(f.uid)){
          const cr=TL_CARRY.get(f.uid);if(!cr||f.flip!=null)continue;
          c.save();c.setTransform(cr.m[0],cr.m[1],cr.m[2],cr.m[3],cr.m[4],cr.m[5]);
          const O=Object.assign({},cr.O,{alpha:clamp(f.a*(cr.O.alpha==null?1:cr.O.alpha),0,1)});
          if(look==='flight')O.bounds=[];
          let ok=false;try{ok=pv('drawFigure',c,f.uid,O)===true;}catch(error){report(error);}
          if(ok&&O.bounds)drewAt(cr.body,O.bounds,O.drawnK);
          c.restore();drew=ok||drew;stats.tlCarried=(stats.tlCarried||0)+1;if(!ok)stats.tlMiss=(stats.tlMiss||0)+1;continue;
        }
        c.save();
        if(f.flip!=null){
          const ft=f.flip,sq=.55;c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);c.beginPath();c.rect(x-f.wide,ft,f.wide*2,f.reach);c.clip();
          c.setTransform(DPR,0,0,-sq*DPR,OX*DPR,(OY+ft*(1+sq))*DPR);
        }else c.setTransform(DPR,0,0,DPR,OX*DPR,OY*DPR);
        let ok=false;try{ok=pv('drawFigure',c,f.uid,f.frozen?{x,y,alpha:clamp(f.a,0,1),act:true}:{x,y,alpha:clamp(f.a,0,1)})===true;}catch(error){report(error);}
        c.restore();drew=ok||drew;stats.tlFigs=(stats.tlFigs||0)+1;if(!ok)stats.tlMiss=(stats.tlMiss||0)+1;
      }
      const on=drew;if(on!==L.lit){L.lit=on;L.el.style.visibility=on?'visible':'hidden';}
    }
  }
  

  const tlStep=()=>{try{const s=park&&typeof park.trickStep==='function'?park.trickStep():2;return s===0||s===1?s:2;}catch(_){return 2;}};
  

  function tlFrame(){
    tlOn();if(!tlOk&&!abilityShown&&!TLL.get('portrait')?.lit&&!TLL.get('flight')?.lit)return;
    TLQ=[];TLF=[];
    if(tlOk&&!rm&&CTE)for(const inst of ctFrame){
      if(!inst.look)continue;const f=TLK[inst.id];if(!f||inst.t==null)continue;
      const end=(inst.F&&inst.F.dur>CTE.TI?inst.F.dur:CTE.TI+2)-CTE.TI;
      try{f(inst,inst.t-CTE.TI,end);}catch(error){report(error);}
    }
    if(TLQ.length||tlLast){
      let ok=false;try{ok=surf.trickLooks(TLQ,tlStep())===true;}catch(_){ok=false;}
      tlLast=TLQ.length>0;stats.tlTold=(stats.tlTold||0)+1;
      

      if(!ok&&TLQ.length){stats.tlRefused=(stats.tlRefused||0)+1;tlOk=false;tlLast=false;for(const q of CT.values())q.look=false;TLF=[];}
    }
    if(abilityShown){
      for(const c of abilityList)if(c.frame===frames)tf('flight',c.carried,1);
      starFigures();
    }
    try{tlFigures();}catch(error){report(error);}
  }
  


  let UV=null,UX=null,uPrev=null,uLit=false,uBox=null,uOver=0,uScene=false;
  function underCtx(){
    if(UX||UV)return UX;
    try{UV=doc.createElement('canvas');UV.className='pfx-u';UV.setAttribute('aria-hidden','true');UV.setAttribute('data-parkfx-under','');
      UV.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:1;visibility:hidden;contain:strict;';
      const fig=board.querySelector&&board.querySelector('canvas.pk-fig');
      if(fig&&fig.parentNode===board)board.insertBefore(UV,fig);else board.insertBefore(UV,board.firstChild);
      

      uScene=onScene('under');
      UX=uScene?surf.context(UV,{layer:'pfx-u',keep:true}):UV.getContext('2d');}catch(_){UX=null;}
    return UX;
  }
  





  function underBox(boxes){
    let r=null;
    for(const b of boxes){if(b==='whole')return [0,0,FW,FH];
      r=r?[Math.min(r[0],b[0]),Math.min(r[1],b[1]),Math.max(r[2],b[2]),Math.max(r[3],b[3])]:[b[0],b[1],b[2],b[3]];}
    if(!r)return null;
    const x0=Math.max(0,Math.floor((r[0]+OX)*DPR)),y0=Math.max(0,Math.floor((r[1]+OY)*DPR)),x1=Math.min(FW,Math.ceil((r[2]+OX)*DPR)),y1=Math.min(FH,Math.ceil((r[3]+OY)*DPR));
    return x1>x0&&y1>y0?[x0,y0,x1,y1]:null;
  }
  






  function ctUnderAt(inst){
    const F=inst.F,r=inst.urect!==undefined?inst.urect:inst.rect;
    if(typeof F.under!=='function')return r||'whole';
    let b=null;try{b=F.under(inst.t);}catch(error){report(error);return r||'whole';}
    if(!b)return null;
    const sc=ctSc(),pad=2/DPR;let q=[b[0]*sc-pad,b[1]*sc-pad,b[2]*sc+pad,b[3]*sc+pad];
    if(r)q=[Math.max(q[0],r[0]),Math.max(q[1],r[1]),Math.min(q[2],r[2]),Math.min(q[3],r[3])];
    return q[2]>q[0]&&q[3]>q[1]?q:null;
  }
  
















  const FLOOR_REDRAW_MS=500;
  let uSig='',uSigAt=-1e9,uFloor=[],uImg=null;
  
  function floorPieces(mid){
    const out=[];
    for(const p of parts){
      if(p.dead||!p.under||!p.mid!==!mid||p.age<0)continue;
      const u=p.uFix!==undefined?p.uFix:(p.life?Math.min(1,p.age/p.life):0);
      const a=Math.min(1,kf(p.a,u)*(p.uFix!==undefined?rmEnv(p):1)*(p.alpha===undefined?1:p.alpha)*(p.fol?p.fol()[3]:1));if(a<=.004)continue;
      let X=p.x,Y=p.y,fk=1;
      if(p.fol){const q=p.fol();fk=q[2];X=p.fol.ax+q[0]+(p.x-p.fol.ax)*fk;Y=p.fol.ay+q[1]+(p.y-p.fol.ay)*fk;}
      const s=kf(p.s,u),sx=kf(p.sx,u),sy=kf(p.sy,u),k=Math.max(1,Math.abs(s*Math.max(sx,sy)))*Math.max(1,fk);
      const ex=(p.ext||(p.w||30)*1.2+20)*k+FX_PAD,ey=(p.extY!==undefined?p.extY:(p.ext||(p.w||30)*1.2+20))*k+FX_PAD;
      out.push({p,u,a,X,Y,S:s*fk,sx,sy,box:[X-ex,Y-ey,X+ex,Y+ey]});
    }
    return out.sort((q,r)=>(q.p.z||0)-(r.p.z||0));
  }
  function floorPaint(c,q,bx,by){
    const p=q.p;
    c.setTransform(DPR,0,0,DPR,(q.X+OX)*DPR-bx,(q.Y+OY)*DPR-by);
    c.globalAlpha=q.a;c.globalCompositeOperation=p.blend||'source-over';
    if(p.rot)c.rotate(p.rot);
    if(q.S!==1||q.sx!==1||q.sy!==1)c.scale(q.S*q.sx,q.S*q.sy);
    try{if(p.draw)p.draw(c,p,q.u);else sprite(c,p.k,p.w,p.ax0===undefined?.5:p.ax0,p.ay0===undefined?.5:p.ay0,p.tint,p.mix);}catch(error){report(error);}
  }
  function ctUnder(list){
    const want=[],boxes=[];
    for(const q of list){if(!CT_UNDER.has(q.id)||!q.F||q.look&&q.t>=CTE.TI)continue;const b=ctUnderAt(q);if(b){want.push(q);boxes.push(b);}}
    const floor=floorPieces();uFloor=floor;
    for(const q of floor)boxes.push(q.box);
    if(!want.length&&!floor.length&&!uLit)return;
    const c=underCtx();if(!c)return;
    const B=boxes.length?underBox(boxes):null;if(!B){want.length=0;floor.length=0;}
    if(B){
      



      let w=B[2]-B[0],h=B[3]-B[1],x0=B[0],y0=B[1];
      uOver=uLit&&UV.width*UV.height>1.25*w*h?uOver+1:0;
      if(uLit&&UV.width*UV.height<=4*w*h&&uOver<30){w=Math.min(FW,Math.max(w,UV.width));h=Math.min(FH,Math.max(h,UV.height));x0=Math.max(0,Math.min(x0,FW-w));y0=Math.max(0,Math.min(y0,FH-h));}
      if(UV.width!==w||UV.height!==h){UV.width=w;UV.height=h;uPrev=null;uOver=0;}
      uBox=[x0,y0,x0+w,y0+h];
      const key=uBox.join(',')+'|'+FW+'x'+FH+'|'+FL+','+FT+','+W+','+H;
      if(UV._pfxBox!==key){UV._pfxBox=key;const kx=W/FW,ky=H/FH,l=FL,tp=FT;
        UV.style.left=(l+x0*kx)+'px';UV.style.top=(tp+y0*ky)+'px';UV.style.width=(w*kx)+'px';UV.style.height=(h*ky)+'px';}
    }
    
    let sig='';
    if(!want.length&&floor.length&&floor.every(q=>!q.p.draw)){
      sig=uBox.join(',')+'|'+FW+'x'+FH+'|'+DPR+'|'+(+OX).toFixed(2)+','+(+OY).toFixed(2);
      for(const q of floor)sig+='|'+q.p.k+','+q.X.toFixed(2)+','+q.Y.toFixed(2)+','+Math.round(q.a*255)+','+(q.S*q.sx).toFixed(3)+','+(q.S*q.sy).toFixed(3)+','+(q.p.rot||0).toFixed(3);
      if(uPrev&&uLit&&sig===uSig&&uImg===page.img&&frameNow()-uSigAt<FLOOR_REDRAW_MS){stats.floorKept++;return;}
    }
    c.setTransform(1,0,0,1,0,0);
    if(uPrev)c.clearRect(0,0,UV.width,UV.height);
    const bx=uBox?uBox[0]:0,by=uBox?uBox[1]:0;
    for(const inst of want){c.setTransform(DPR,0,0,DPR,OX*DPR-bx,OY*DPR-by);c.globalAlpha=1;c.globalCompositeOperation='source-over';ctPaint(c,inst,'under');}
    for(const q of floor)floorPaint(c,q,bx,by);
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
    uPrev=want.length||floor.length?boxes:null;uSig=sig;uSigAt=frameNow();uImg=page.img;
    const on=want.length>0||floor.length>0;if(on!==uLit){uLit=on;UV.style.visibility=on?'visible':'hidden';}
  }
  















  let MV=null,MX=null,mOff=false,mLit=false,mBox=null,mScene=false,mSig='',mSigAt=-1e9,mImg=null,mHeld=[],mKept=0;
  function midCtx(){
    if(MX||mOff)return MX;
    mOff=true;
    try{const fig=board.querySelector&&board.querySelector('canvas.pk-fig');
      if(!fig||fig.parentNode!==board)return null;
      MV=doc.createElement('canvas');MV.className='pfx-m';MV.setAttribute('aria-hidden','true');MV.setAttribute('data-parkfx-mid','');
      MV.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;pointer-events:none;z-index:1;visibility:hidden;contain:strict;';
      board.insertBefore(MV,fig.nextSibling);
      
      mScene=cScene;
      MX=mScene?surf.context(MV,{layer:'pfx-m',keep:true}):MV.getContext('2d');
      mOff=!MX;}catch(_){MX=null;}
    if(!MX&&MV){try{MV.remove();}catch(_){}MV=null;}
    return MX;
  }
  function ctMid(list){
    const want=[],boxes=[];
    for(const q of list){const F=q.F;if(!F||typeof F.mid!=='function')continue;
      let b=null;try{b=F.mid(q.t);}catch(error){report(error);}
      if(!b)continue;
      const sc=ctSc(),pad=2/DPR;want.push(q);boxes.push([b[0]*sc-pad,b[1]*sc-pad,b[2]*sc+pad,b[3]*sc+pad]);}
    const held=liveUnder>0?floorPieces(true):[];mHeld=held;
    for(const q of held)boxes.push(q.box);
    if(!want.length&&!held.length&&!mLit)return;
    const c=midCtx();if(!c)return;
    const B=boxes.length?underBox(boxes):null;
    if(!B){
      if(mLit){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,MV.width,MV.height);mLit=false;MV.style.visibility='hidden';}
      mSig='';mBox=null;return;
    }
    const w=B[2]-B[0],h=B[3]-B[1];
    if(MV.width!==w||MV.height!==h){MV.width=w;MV.height=h;mSig='';}
    mBox=B;
    const key=B.join(',')+'|'+FW+'x'+FH+'|'+FL+','+FT+','+W+','+H;
    if(MV._pfxBox!==key){MV._pfxBox=key;const kx=W/FW,ky=H/FH;mSig='';
      MV.style.left=(FL+B[0]*kx)+'px';MV.style.top=(FT+B[1]*ky)+'px';MV.style.width=(w*kx)+'px';MV.style.height=(h*ky)+'px';}
    
    let sig='';
    if(!want.length){
      sig=key+'|'+DPR+'|'+(+OX).toFixed(2)+','+(+OY).toFixed(2)+'|'+(rm?1:0);
      for(const q of held){const p=q.p;sig+='|'+p.k+','+q.X.toFixed(2)+','+q.Y.toFixed(2)+','+Math.round(q.a*255)+','+(q.S*q.sx).toFixed(3)+','+(q.S*q.sy).toFixed(3)+','+(p.rot||0).toFixed(3)+','+(+(p.k0===undefined?1:p.k0)).toFixed(3);}
      if(mLit&&sig===mSig&&mImg===page.img&&frameNow()-mSigAt<FLOOR_REDRAW_MS){mKept++;return;}
    }
    c.setTransform(1,0,0,1,0,0);
    c.clearRect(0,0,MV.width,MV.height);
    for(const inst of want){c.setTransform(DPR,0,0,DPR,OX*DPR-B[0],OY*DPR-B[1]);c.globalAlpha=1;c.globalCompositeOperation='source-over';ctPaint(c,inst,'mid');}
    for(const q of held)floorPaint(c,q,B[0],B[1]);
    c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
    mSig=sig;mSigAt=frameNow();mImg=page.img;
    if(!mLit){mLit=true;MV.style.visibility='visible';}
  }
  

  

  const rmFades=[];
  const rmBreath=c0=>{const t=Math.max(0,T-(c0.castT===undefined?c0.seenT:c0.castT));return Math.min(1,t/.15)*(.8+.2*Math.cos(t*TAU/.9));};
  function rmFade(c0){if(c0&&c0.rmShown&&!c0.rmFaded&&c0.still&&c0.still.S){c0.rmFaded=true;rmFades.push({S:c0.still.S,i:c0.stageIdx,t0:T});}}
  function ctStills(out){
    for(let k=rmFades.length-1;k>=0;k--)if(!rm||T-rmFades[k].t0>=.35)rmFades.splice(k,1);
    if(!rm||!ctEngine()||typeof CTE.card!=='function')return;
    const put=(S,i,k)=>{const b=stageBox(i),m=CT_MARGIN*ctSc();if(!S||!b||!(k>0))return;
      out.push({z:43.5,x:b.x+b.w/2,y:b.y+b.h/2,rect:[b.x-m,b.y-m,b.x+b.w+m,b.y+b.h+m],draw(c){const sc=ctSc();c.scale(sc,sc);c.globalAlpha*=Math.min(1,k);CTE.card(c,S);}});};
    for(const c0 of casts.values()){
      if(c0.done||!c0.pendingNow){rmFade(c0);continue;}
      if(!c0.still||c0.still.v!==gVer){let S=null;try{S=ctScene({id:c0.cardId,caster:c0.owner,stage:c0.stageIdx,aimUid:c0.aimUid,level:c0.level||0,hitT:null});}catch(error){report(error);}c0.still={v:gVer,S};}
      c0.rmShown=true;put(c0.still.S,c0.stageIdx,rmBreath(c0));
    }
    for(const f of rmFades)put(f.S,f.i,1-(T-f.t0)/.35);
  }

  

  function spotIn(i,side,w,h,near){
    const hh=halfOf(i,side),boxes=[],nx=near?near.x:hh.cx,ny=near?near.y:hh.cy;
    if(G&&G.tiles)for(const t of G.tiles)if(t&&t.stage===i&&t.side===side)boxes.push([t.x+t.w*.1,t.y+t.h*.05,t.x+t.w*.9,t.y+t.h*1.02]);
    let best=null,bc=Infinity;
    for(let x=hh.x+w/2+6;x<=hh.x+hh.w-w/2-6;x+=4)for(let y=hh.y+h/2+10;y<=hh.y+hh.h-h/2-10;y+=6){
      let c=Math.hypot(x-nx,y-ny)*.8;
      for(const b of boxes)c+=Math.max(0,Math.min(b[2],x+w/2)-Math.max(b[0],x-w/2))*Math.max(0,Math.min(b[3],y+h/2)-Math.max(b[1],y-h/2));
      if(c<bc){bc=c;best={x,y};}
    }
    return best||{x:nx,y:ny};
  }
  




  const PLACED=[];
  function offIn(n){let x=0,y=0;while(n&&n!==board){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent;}return n===board?[x,y]:null;}
  



  const plates=new WeakMap();
  function plateOf(e){
    let q=plates.get(e);if(q)return q;
    q=[e.x+e.w*.12,e.y+e.h*.9];let keep=true;
    try{const lv=e.tile&&e.tile.querySelector&&e.tile.querySelector('.mlvl');
      if(lv&&lv.offsetWidth){let n=lv,x=0,y=0;while(n&&n!==e.tile){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent;}if(n===e.tile)q=[e.x+x+lv.offsetWidth/2,e.y+y+lv.offsetHeight/2];
        if(board&&board.getBoundingClientRect&&typeof e.tile.getAnimations==='function'){
          if(e.tile.getAnimations().some(a=>a.id!=='spawnPulse'))keep=false;
          else{const b=board.getBoundingClientRect(),r=lv.getBoundingClientRect();if(r.width>0)q=[r.left-b.left+r.width/2,r.top-b.top+r.height/2];}}}}catch(_){}
    if(keep)plates.set(e,q);return q;
  }
  const plateBoxes=new WeakMap();
  function plateBox(e){
    let b=plateBoxes.get(e);if(b)return b;
    const q=plateOf(e);let w=e.w*.34,h=e.w*.2;
    try{const lv=e.tile&&e.tile.querySelector&&e.tile.querySelector('.mlvl');if(lv&&lv.offsetWidth){w=lv.offsetWidth;h=lv.offsetHeight;}}catch(_){}
    b=[q[0]-w/2-2,q[1]-h/2-2,q[0]+w/2+2,q[1]+h/2+2];plateBoxes.set(e,b);return b;
  }
  function keepOut(i,own){
    const st=stageBox(i),out=[];if(!st)return out;
    if(G&&G.tiles)for(const e of G.tiles){if(!e||e.stage!==i)continue;const b=plateBox(e);out.push([b[0],b[1],b[2],b[3],6]);if(e.uid!==own)out.push([e.x+e.w*.08,e.y+e.h*.05,e.x+e.w*.92,e.y+e.h*.95,1.5]);}
    const c=st.x+st.w/2,m=st.mid||(st.y+st.h/2),k=st.w;
    out.push([c-k*.12,m-k*.12,c+k*.12,m+k*.12,9],[st.x+k*.57,m-k*.09,st.x+k*.96,m+k*.09,9]);
    for(const sd of ['rival','you']){const b=st.sign&&st.sign[sd];if(b&&b.w>0)out.push([b.x-3,b.y-3,b.x+b.w+3,b.y+b.h+3,9]);}
    for(const q of PLACED)if(q.i===i&&q.t1>T)out.push([q.b[0],q.b[1],q.b[2],q.b[3],3]);
    return out;
  }
  function clearSpot(i,x,y,w,h,o){
    o=o||{};const r=o.rect||stageBox(i);if(!r)return {x,y};
    const boxes=keepOut(i,o.own),rise=o.rise||0;
    const cost=(cx,cy)=>{const a0=cx-w/2,a1=cx+w/2,b0=cy-h/2-rise,b1=cy+h/2;let c=Math.hypot(cx-x,cy-y)*.6;
      for(const b of boxes){const ox=Math.min(b[2],a1)-Math.max(b[0],a0);if(ox<=0)continue;const oy=Math.min(b[3],b1)-Math.max(b[1],b0);if(oy>0)c+=ox*oy*b[4];}return c;};
    const xa=r.x+w/2+2,xb=r.x+r.w-w/2-2,ya=r.y+h/2+rise+2,yb=r.y+r.h-h/2-2;
    let bx=xa>xb?r.x+r.w/2:clamp(x,xa,xb),by=ya>yb?r.y+r.h/2:clamp(y,ya,yb),bc=cost(bx,by);
    if(xa<=xb&&ya<=yb)for(let cx=xa;cx<=xb;cx+=3)for(let cy=Math.max(ya,by-160);cy<=Math.min(yb,by+160);cy+=3){const c=cost(cx,cy);if(c<bc){bc=c;bx=cx;by=cy;}}
    PLACED.push({i,b:[bx-w/2,by-h/2-rise,bx+w/2,by+h/2],t1:T+(o.delay||0)+(o.life||1.1)});if(PLACED.length>48)PLACED.shift();
    return {x:bx,y:by};
  }
  

  function popChip(i,side){
    try{const fx=board.querySelector('#st'+i+'-fx');if(!fx)return null;
      const layers=[...fx.querySelectorAll('.pop-hit[data-cut-side="'+side+'"]')].filter(l=>!l.hasAttribute('data-pfx-at'));
      for(let k=layers.length-1;k>=0;k--){const chip=layers[k].querySelector('u,em'),o=offIn(layers[k]);if(chip&&o)return {layer:layers[k],chip,o};}}catch(_){}
    return null;
  }
  function castTarget(c0){
    if(c0.aimUid){const g=geoOf(c0.aimUid);if(g)return {x:g.cx,y:g.cy};}
    if(c0.cardId==='popcorn_blast')return c0.spot||(c0.spot=spotIn(c0.stageIdx,other(c0.owner),34,34));
    const h=halfOf(c0.stageIdx,c0.cardId==='amp_up'||c0.cardId==='encore_flowers'?c0.owner:other(c0.owner));
    return {x:h.cx,y:c0.cardId==='popcorn_blast'?(c0.owner==='you'?h.y+h.h-30:h.y+30):h.cy};
  }
  
  function parkResolveTrick(card,side,i,G0,c0){
    const vSide=other(side),cutsOf=G0.filter(e=>e.type==='act_cut'&&e.card===card),pop=G0.filter(e=>e.type==='crowd_pop_resolved'&&e.card===card);
    const popAt=k=>Math.floor((pop.find(e=>e.stageIdx===k)||pop[0]||{amount:0}).amount/1000);
    const victims=cutsOf.map(e=>({g:stoodAt(e.uid),amount:Number(e.amount)||0,uid:e.uid,stageIdx:e.stageIdx})).filter(v=>v.g);
    const moved=G0.filter(e=>e.type==='act_moved');
    const encored=G0.filter(e=>e.type==='act_encored'&&e.card===card);
    const frozen=new Set(G0.filter(e=>e.type==='act_frozen').map(e=>String(e.uid)));
    if(c0){c0.done=true;if(c0.prop)retire(c0.prop);}
    const target=c0&&c0.aimUid?stoodAt(c0.aimUid):victims[0]&&victims[0].g;
    const payoff=(x,y,d)=>{const n=popAt(i);if(n>0)crowdPop(i,side,x,y,n,{delay:d||0});};
    const hx=halfOf(i,vSide);
    const flagFreeze=(cold,delay)=>{for(const uid of frozen){const r=acts.get(uid);if(r){r.cold=cold;r.freezeBy=card;r.pendingIce=(delay||{})[uid]||0;}}};
    switch(card){
      case 'spotlight_flick':{
        const f=c0&&c0.fix;const g=target;if(!g)break;
        const fx=f?f.fx:g.cx-40,fy=f?f.fy:g.cy+34,ang=Math.atan2(g.cy-fy,g.cx-fx),len=Math.hypot(g.cx-fx,g.cy-fy)+6;
        if(c0&&c0.prop){c0.prop.life=c0.prop.age+.9;}
        glow(fx,fy,30,'warm',{life:.2});
        add({k:'fx-ray',x:fx,y:fy,w:len,ax0:0,ay0:.5,rot:ang,life:.7,z:36,blend:'lighter',tint:COL.warm,mix:.3,sy:[[0,.2],[.1,1.4],[1,1.2]],a:[[0,0],[.08,1],[.6,.8],[1,0]],ext:len});
        add({k:'fx-flare',x:g.cx,y:g.cy,w:g.e*1.4,life:.4,z:44,blend:'lighter',rot:R(0,1),s:[[0,.2],[.3,1.1,'out'],[1,.8]],a:[[0,1],[1,0]]});
        glow(g.cx,g.cy,g.e*1.6,'white',{life:.3});
        victims.forEach(v=>cut(v.g,v.amount,{delay:.15}));payoff(g.cx,g.cy+22,.25);
        return 2.2;
      }
      case 'water_balloon':{
        const g=target;if(!g)break;
        impact(g.cx,g.cy,{size:.7,tint:'cyan',dust:0,shake:2});
        add({k:'splash-crown',x:g.cx,y:g.feet+2,w:g.e*1.35,ax0:.5,ay0:.88,life:.5,z:39,sy:[[0,.2],[.4,1.05,'out'],[1,1.1]],a:[[0,1],[.6,1],[1,0]]});
        for(let k=0;k<3;k++)add({k:'balloon-scraps',x:g.cx,y:g.cy,w:12,vx:R(-120,120),vy:R(-160,-60),ay:420,vr:R(-10,10),floor:g.feet+4,bounce:.2,life:1,z:40,a:[[0,1],[.8,1],[1,0]]});
        for(let k=0;k<14;k++){const a=R(-PI,0);add({k:pick(['water-drop-1','water-drop-2']),x:g.cx,y:g.cy,w:R(4,7),vx:Math.cos(a)*R(60,170),vy:Math.sin(a)*R(80,200),ay:460,life:R(.6,.9),z:40,floor:g.feet+R(0,10),a:[[0,1],[.8,1],[1,0]],cos:true});}
        actsOn(g.i,g.side,q=>q.uid!==g.uid).filter(q=>Math.hypot(q.cx-g.cx,q.cy-g.cy)<g.s*1.8).forEach(q=>flinch(q,{dir:q.cx<g.cx?-1:1,delay:.06}));
        decal(g.i,'puddle',g.cx,g.feet+1,g.s*1.3,4.5);victims.forEach(v=>cut(v.g,v.amount));payoff(g.cx,g.cy+24,.15);
        return 2.6;
      }
      case 'startle_horn':{
        const f=c0&&c0.fix,h=halfOf(i,side),hx=f?f.hx:h.cx,hy=f?f.hy:(side==='you'?h.y+h.h-22:h.y+22),span=Math.max(60,(stageBox(i)||{h:400}).h-60),up=side==='you'?-1:1;
        if(c0&&c0.prop){c0.prop.sx=[[0,1],[.02,.82],[.06,1.1],[.1,1]];c0.prop.life=c0.prop.age+1.2;}
        for(let k=0;k<3;k++)add({k:'fx-ring',x:hx,y:hy,w:40,life:.9,delay:k*.14,z:30,blend:'lighter',tint:COL.yellow,mix:.5,sy:.55,ext:span,big:true,tick(p,dt,u){p.y=hy+up*u*span;p.s=.6+u*1.6;},a:[[0,.9],[1,0]]});
        const startled=G0.filter(e=>e.type==='act_startled').map(e=>acts.get(String(e.uid))).filter(Boolean);
        for(const r of startled){const g=geoOf(r.uid);if(!g)continue;r.startleDelay=clamp(Math.abs(g.cy-hy)/span*.9,0,.9);}
        victims.forEach(v=>cut(v.g,v.amount,{delay:clamp(Math.abs(v.g.cy-hy)/span*.9,0,.9)+.05}));
        payoff(hx,hy+up*40,.15);
        return 2.8;
      }
      case 'shove':{
        const g=target;if(!g)break;
        const mv=moved.find(e=>String(e.uid)===String(g.uid));
        const huge=acts.get(String(g.uid))&&acts.get(String(g.uid)).huge;
        





        const died=!mv&&G0.some(e=>e.type==='act_died'&&String(e.uid)===String(g.uid)),ko=died&&!huge,w=ko?knockedOut(g,null).w:punchWay(g,mv?Number(mv.stageIdx):null);
        const st=stageBox(g.i),hx=g.cx-w.x*g.s*.4,hy=g.cy-w.y*g.s*.4,room=st?(w.x>0?hx-st.x:w.x<0?st.x+st.w-hx:w.y>0?hy-st.y:st.y+st.h-hy)-2:50,reach=clamp(room,30,64);
        const flip=w.x<0,turn=w.x?0:Math.atan2(w.y,0);
        add({x:hx-w.x*reach,y:hy-w.y*reach,life:.95,z:38,a:[[0,1],[.75,1],[1,0]],ext:reach+30,trace:'glove',
          draw(c,p){const t=p.age,k=rm?1:t<.16?EZ.out(t/.16):t<.3?1:1-EZ.elastic(Math.min(1,(t-.3)/.55)),len=Math.max(0,reach*k);
            if(flip)c.scale(-1,1);else if(turn)c.rotate(turn);for(let x=0;x<len-4;x+=12){c.save();c.translate(x+7,0);sprite(c,'prop-spring',14);c.restore();}
            c.save();c.translate(len,0);sprite(c,'prop-glove',24,.1,.52);c.restore();}});
        at(.16,()=>{
          

          impact(g.cx-w.x*g.s*.2,g.cy-w.y*g.s*.2,{size:.9,stop:80,shake:3,dust:0});victims.forEach(v=>{if((mv||died&&!rm)&&String(v.uid)===String(g.uid)){if(v.amount>=500)stub(g.cx,g.head-6,g.side);}else cut(v.g,v.amount);});
          if(mv)move(g,mv.stageIdx,g.side,{delay:.05});
          else if(huge&&!(died&&!rm)){drawn(g,'flinch');sparkles(g.cx-g.s*.35,g.cy,8,{tint:COL.white,v0:80,v1:160,g:220,dir:PI,spread:.8});add({k:'badge-anchor',x:g.x+g.s-6,y:g.y+6,w:13,life:1.6,z:47,s:rm?1:[[0,0],[.15,1.25,'back'],[.25,1],[.85,1],[1,0,'in']]});}
          payoff(g.cx,g.cy+26,.2);});
        return 2.6;
      }
      case 'snowball_toss':case 'freeze_pop':{
        const g=target;if(!g)break;
        if(card==='snowball_toss'){
          impact(g.cx,g.cy,{size:.7,tint:'ice',dust:0});
          for(let k=0;k<7;k++)add({k:pick(['snow-chunk-1','snow-chunk-2']),x:g.cx,y:g.cy,w:R(7,11),vx:R(-130,130),vy:R(-150,-40),ay:420,vr:R(-8,8),floor:g.feet+3,bounce:.2,life:.9,z:41,a:[[0,1],[.8,1],[1,0]]});
          smoke(g.cx,g.cy,4,{tint:'white',mix:.8,peak:.7,w0:14,w1:22,spread:70,l0:.4,l1:.7,z:41});
          flagFreeze(false);
        }else{
          

          const st=stageBox(g.i),sd=st&&g.cx>st.x+st.w/2?-1:1,px=st?clamp(g.cx+sd*g.s*.45,st.x+12,st.x+st.w-12):g.cx+g.s*.45,py=g.feet-2;
          add({k:'prop-ice-pop',x:px,y:py,w:28,ax0:.5,ay0:.85,life:3.6,z:38,rot:.15,sy:[[0,1.2],[.03,.85],[.06,1]],a:[[0,1],[.92,1],[1,0]]});
          shards(Object.assign({},g,{cx:px,cy:py-8,feet:py+4}),'ice',5);
          add({k:'frost-burst',x:px,y:py-6,w:g.e*1.6,life:.45,z:40,blend:'lighter',s:[[0,.3],[1,1.3,'out']],a:[[0,1],[1,0]]});
          flagFreeze(true);
        }
        victims.forEach(v=>cut(v.g,v.amount,{delay:.1}));payoff(g.cx,g.cy+26,.25);
        return 2.4;
      }
      case 'popcorn_blast':{
        const to=c0?castTarget(c0):{x:hx.cx,y:hx.cy},bx=to.x,by=to.y;
        impact(bx,by+8,{size:.8,fy:by+12,shake:2});
        add({k:'prop-popcorn-bucket',x:bx,y:by,w:34,life:1.6,z:33,sx:[[0,1.2],[.06,.9],[.1,1],[.2,1.08],[.25,.95],[.3,1.08],[.35,1]],tick(p){p.rot=p.age<.5?Math.sin(p.age*40)*.12:0;},a:[[0,1],[.85,1],[1,0]]});
        at(.3,()=>{glow(bx,by-10,40,'warm',{life:.3});
          for(let k=0;k<14;k++)add({k:pick(['popcorn-1','popcorn-2','popcorn-3']),x:bx,y:by-8,w:R(6,9),vx:R(-70,70),vy:R(-280,-180),ay:520,vr:R(-10,10),life:1,z:42,a:[[0,1],[.8,1],[1,0]],cos:true});
          victims.slice(0,12).forEach((v,n)=>{const q=v.g,d=.15+n*.08;throwProp(pick(['popcorn-1','popcorn-2','popcorn-3']),{x:bx,y:by-20},{x:q.cx+R(-6,6),y:q.cy+R(-6,6)},{w:9,arc:60,dur:.35,delay:d,spin:8,trail:'warm',shadow:false});
            at(d+.37,()=>{add({k:'fx-starburst',x:q.cx,y:q.cy,w:22,life:.2,z:41,blend:'lighter',tint:COL.warm,mix:.4,a:[[0,1],[1,0]]});cut(q,v.amount);});});
          payoff(bx,by-16,.1);});
        return 3.2;
      }
      case 'encore_flowers':{
        const g=target||(encored[0]&&geoOf(encored[0].uid));if(!g)break;
        hop(g,4);for(let k=0;k<12;k++){const a=R(0,6.28);add({k:'r6:petal-pink',x:g.cx,y:g.cy,w:R(6,9),vx:Math.cos(a)*R(40,110),vy:Math.sin(a)*R(40,110)-40,ay:120,drag:2,vr:R(-6,6),sway:20,life:1.1,z:41,a:[[0,1],[.8,1],[1,0]],cos:true});}
        encored.forEach(e=>encore(geoOf(e.uid),{delay:.15}));if(!encored.length)encore(g,{delay:.15});
        payoff(g.cx,g.head-8,.3);
        return 2.4;
      }
      case 'amp_up':{
        const f=c0&&c0.fix,h=halfOf(i,side),sx=f?f.sx:h.cx,sy=f?f.sy:h.cy;
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='amp');
        const life=z?Math.max(1,(z.until-lastClock)/1000):6;
        

        glow(sx,sy-18,50,'gold',{life:.35,peak:.7});sparkles(sx,sy-18,9,{v0:40,v1:90,g:50,l0:.35,l1:.6});
        

        add({k:'prop-speaker',x:sx,y:sy,w:40,ax0:.5,ay0:.9,life:life+.5,z:34,must:true,hold:true,...(midCtx()?{under:true,mid:true}:null),tick(p){const t=p.age;p.sy=t>life?Math.max(0,1-(t-life)*2):1;p.k0=t<.3?(t<.12?.2+.95*EZ.out(t/.12):t<.2?1.15-.2*(t-.12)/.08:.95+.05*(t-.2)/.1):1;},rmTick:false,
          draw(c,p){const k=rm?1:p.k0||1;c.scale(k*(p.sx||1),k*(p.sy||1));sprite(c,'prop-speaker',40,.5,.9);}});
        at(.3,()=>{impact(sx,sy-6,{size:.9,fy:sy,shake:3});payoff(sx,sy-30,.1);});
        const yours=performers(i,side);
        for(let t=.5;t<Math.min(life,24);t+=.5)at(t,()=>{if(!zones.size)return;add({k:'fx-ring',x:sx,y:sy-14,w:40,life:.5,z:32,blend:'lighter',tint:COL.gold,mix:.6,sy:.6,s:[[0,.4],[1,1.5,'out']],a:[[0,.8],[1,0]],cos:true});if(Math.round(t*2)%2===0)yours.forEach(q=>hop(q,2,0,260));});
        for(let t=.6;t<Math.min(life,24);t+=.45)add({k:pick(['note-1','note-2']),x:sx+R(-30,30),y:sy-20,w:R(8,11),vy:-30,sway:14,ph:R(0,6),life:1.2,delay:t,z:35,a:[[0,0],[.2,1],[.7,1],[1,0]],cos:true});
        at(life,()=>smoke(sx,sy-4,4,{w0:14,w1:20,l0:.5,l1:.7}));
        return life+.8;
      }
      case 'stink_cloud':{
        const z=[...zones.values()].find(z=>z.stageIdx===i&&z.owner===side&&z.kind==='cut'),life=z?Math.max(1,(z.until-lastClock)/1000):8;
        

        for(let k=0;k<6;k++){const x1=hx.x+R(24,hx.w-24),x0=x1+(k%2?10:-10),y=hx.y+R(30,hx.h-30);
          add({k:pick(['stink-puff-1','stink-puff-2','stink-puff-3']),x:x0,y,w:R(22,32),life,delay:k*.06,z:30,hold:true,a:[[0,0],[.06,.5],[.9,.45],[1,0]],
            tick(p,dt,u){p.x=x0+(x1-x0)*EZ.out(Math.min(1,p.age/1.2))+Math.sin(p.age*1.3+k)*4;p.y=y+Math.cos(p.age*1.1+k)*3;p.rot=Math.sin(p.age+k)*.1;}});}
        for(let t=1;t<=Math.min(life,16);t+=1)at(t-.2,()=>{if(!zones.size)return;performers(i,vSide).forEach((q,n)=>{flinch(q,{delay:n*.04,ms:300});stub(q.cx,q.head-4,q.side,{delay:n*.04});});});
        payoff(hx.cx,hx.cy+40,.4);
        return Math.min(life,16)+.4;
      }
      case 'magnet_beam':{
        const f=c0&&c0.fix,h=halfOf(i,side),mx=f?f.mx:h.cx,my=f?f.my:h.cy;
        const mv=moved[0],g=mv?stoodAt(mv.uid):target;
        if(c0&&c0.prop)c0.prop.life=c0.prop.age+2.2;
        if(g){const dist=Math.hypot(g.cx-mx,g.cy-my),ang=Math.atan2(g.cy-my,g.cx-mx);
          add({k:'magnet-beam',x:mx,y:my,w:34,ax0:.5,ay0:.06,life:1.3,z:31,blend:'lighter',rot:ang-PI/2,ext:dist+40,big:true,sy:[[0,.05],[.25,dist/(34*2)/.9,'out'],[.6,dist/(34*2)/.9],[1,.1,'in']],a:[[0,.9],[.85,.9],[1,0]]});
          

          at(.35,()=>{const moving=mv?String(mv.uid):null;victims.forEach(v=>{if(String(v.uid)!==moving)cut(v.g,v.amount);});
            if(mv)move(g,mv.stageIdx,g.side,{arc:20,dur:.8,spin:3});payoff(mx,my+30,.3);});}
        else payoff(mx,my+30,.3);
        return 3.2;
      }
      case 'big_splash':{
        const g=target;if(!g)break;
        if(c0&&c0.prop){c0.prop.life=c0.prop.age+.35;c0.prop.a=[[0,1],[1,0]];}
        impact(g.cx,g.cy,{size:1.3,tint:'cyan',shake:4,stop:80,fy:g.feet,dust:0});
        add({k:'splash-crown',x:g.cx,y:g.feet+3,w:g.e*2,ax0:.5,ay0:.88,life:.6,z:40,sy:[[0,.2],[.4,1.1,'out'],[1,1.15]],a:[[0,1],[.6,1],[1,0]],draw:inStage(g.i,c=>sprite(c,'splash-crown',g.e*2,.5,.88))});
        for(let k=0;k<20;k++){const a=R(-PI,0);add({k:pick(['water-drop-1','water-drop-2']),x:g.cx,y:g.cy,w:R(4,8),vx:Math.cos(a)*R(80,220),vy:Math.sin(a)*R(100,240),ay:480,life:R(.7,1),z:41,floor:g.feet+R(0,14),a:[[0,1],[.8,1],[1,0]],cos:true});}
        add({k:'prop-life-ring',x:g.cx+6,y:g.cy-10,w:16,vx:R(60,90),vy:-160,ay:500,vr:8,floor:g.feet+2,bounce:.45,life:1.4,z:42,a:[[0,1],[.8,1],[1,0]],draw:inStage(g.i,c=>sprite(c,'prop-life-ring',16))});
        decal(g.i,'puddle',g.cx,g.feet+2,g.s*1.9,5);victims.forEach(v=>cut(v.g,v.amount,{big:true}));payoff(g.cx,g.cy+30,.2);
        return 2.6;
      }
      case 'blizzard':{
        const f=c0&&c0.fix,vx=f?f.vx:hx.cx,vy=f?f.vy:hx.cy;
        if(c0&&c0.prop)c0.prop.life=c0.prop.age+1.6;
        for(let k=0;k<20;k++)add({k:'r6:snowflake',x:hx.x-10,y:hx.y+R(10,hx.h),w:R(5,8),vx:R(160,240),vy:R(10,40),life:R(.6,1),delay:R(0,1.2),z:37,vr:R(-6,6),a:[[0,0],[.1,1],[.9,1],[1,0]],cos:true});
        for(let k=0;k<5;k++)add({k:'fx-streak',x:hx.x-20,y:hx.y+R(20,hx.h-20),w:50,vx:300,life:.5,delay:.1+k*.2,z:36,blend:'lighter',tint:COL.ice,mix:.6,rot:PI,a:[[0,0],[.2,.7],[1,0]],cos:true});
        const delays={};
        for(const uid of frozen){const g=geoOf(uid);if(g)delays[uid]=Math.hypot(g.cx-vx,g.cy-vy)/160;}
        flagFreeze(false,delays);
        

        add({k:'fx-floor-pool',x:vx,y:vy+20,w:Math.min(120,hx.w*1.2),sy:2.2,life:3,delay:.2,z:-4,blend:'lighter',tint:COL.ice,mix:.7,a:[[0,0],[.15,.4],[.75,.35],[1,0]]});
        victims.forEach(v=>cut(v.g,v.amount,{delay:(delays[v.uid]||0)+.1}));payoff(vx,vy+40,.3);
        return 3.6;
      }
      case 'grand_parade':{
        const open=openStages(),order=open.slice().sort((a,b)=>a-b);
        if(c0&&c0.prop)c0.prop.life=c0.prop.age+1.4;
        order.forEach((k,n)=>at(n*.35,()=>{
          const cy=crowdAt(k).y,st=stageBox(k);if(!st)return;shake(2);
          for(const fx of [st.x+6,st.x+st.w-6]){const lft=fx<st.x+st.w/2,dir=lft?-PI/2+.5:-PI/2-.5;
            add({k:'confetti-cannon',x:fx,y:cy,w:18,life:.9,z:48,sx:lft?1:-1,s:[[0,0],[.15,1.2,'back'],[.25,1],[.85,1],[1,0]]});
            confetti(fx,cy-8,10,{dir,spread:.45,v0:160,v1:260,delay:.1});streamers(fx,cy-8,2,['red','blue','gold'],{dir,delay:.1});}
          G0.filter(e=>e.type==='act_cut'&&e.card===card&&e.stageIdx===k).forEach((e,m)=>{const q=geoOf(e.uid);if(q){impact(q.cx,q.cy,{size:.5,dust:0,ring:false});cut(q,e.amount,{delay:m*.05});}});
          const n2=popAt(k);if(n2>0)stars(k,side,st.x+st.w/2,cy+(side==='you'?40:-40),n2,{delay:.1});
          rocket(st.x+st.w/2,st.y+20,st.x+st.w/2+R(-20,20),Math.max(-OY+18,st.y-R(10,40)),{dur:.5,delay:.1,i:k});}));
        return order.length*.35+2.4;
      }
    }
    
    const g=target||(victims[0]&&victims[0].g);
    if(g)impact(g.cx,g.cy,{size:.7,dust:0});
    victims.forEach(v=>cut(v.g,v.amount));
    payoff(g?g.cx:hx.cx,g?g.cy+24:hx.cy,.15);
    return 1.6;
  }

  
  function pulse(e,G0){
    const r=acts.get(String(e.uid)),g=geoOf(e.uid);if(!g)return 0;
    const card=e.card,side=e.side||(r&&r.side)||g.side,i=e.stageIdx==null?g.i:e.stageIdx;
    const enc=G0.filter(x=>x.type==='act_encored'&&x.card===card),burst=G0.find(x=>x.type==='burst_resolved'&&String(x.uid)===String(e.uid)),mv=G0.find(x=>x.type==='act_moved');
    if(card==='snack_cart'){hop(g,3);smoke(g.cx,g.head,2,{w0:8,w1:12,tint:'white',mix:.5});
      

      enc.forEach(x=>{const q=geoOf(x.uid);if(!q)return;const from={x:g.cx,y:g.head+4};sparkles(from.x,from.y,4,{v0:20,v1:50,l0:.25,l1:.4});
        throwProp('prop-popcorn-bucket',from,{x:q.cx,y:q.cy},{w:19,arc:26+Math.abs(q.cx-g.cx)*.2,dur:clamp(Math.hypot(q.cx-from.x,q.cy-from.y)/420,.4,.6),spin:3,shadow:false,a:[[0,0],[.12,1]],onHit:()=>{hop(q,4);encore(q);
          for(let k=0;k<5;k++)add({k:pick(['popcorn-1','popcorn-2','popcorn-3']),x:q.cx,y:q.cy,w:R(6,8),vx:R(-60,60),vy:R(-120,-60),ay:420,vr:R(-8,8),floor:q.feet,bounce:.2,life:.8,z:42,a:[[0,1],[.75,1],[1,0]],cos:true});}});});return 1.8;}
    if(card==='carousel'){add({k:'fx-ground-ring',x:g.cx,y:g.feet,w:40,life:.9,z:1,blend:'lighter',tint:COL.gold,mix:.7,s:[[0,.4],[1,5,'out']],a:[[0,1],[1,0]],ext:200});
      glow(g.cx,g.cy,g.s*2,'gold',{life:.5});enc.forEach(x=>{const q=geoOf(x.uid);if(q)encore(q,{delay:Math.hypot(q.cx-g.cx,q.cy-g.cy)/180});});return 2.2;}
    if(card==='hype_train'){const fx=g.x+g.s*.32,fy=g.y+g.s*.25;
      for(let k=0;k<5;k++)smoke(fx,fy,1,{delay:k*.08,w0:12,w1:18,vy0:-50,vy1:-30,tint:'white',mix:.7,peak:.85,l0:.8,l1:1.1,spread:14,must:true});
      hop(g,3);return crowdPop(i,side,fx,fy-8,Math.floor((burst?burst.amount:12000)/1000),{delay:.2,plaque:false})+.2;}
    







    if(card==='kraken_tank'&&mv){const q=stoodAt(mv.uid);if(!q)return 0;const from={x:g.cx,y:g.cy-g.s*.08},grab={x:q.cx,y:q.feet-q.s*.42},tip={x:grab.x,y:grab.y,held:false,end:null,t1:0};
      const c=g.card===card&&abilityCue('pull',g,q);
      if(c){
        move(q,mv.stageIdx,q.side,{ability:abilityRoute(c,q,mv.stageIdx),dur:.81,delay:.69,slide:true,spin:0});
        return c.life;
      }
      const pic=wantArm(),painted=usable(pic),u=clamp(g.s/76,.3,1);let st=1,flip=false;
      if(painted){const K=armCurve({x:from.x,y:from.y-ARM.coil[6]*u},grab),run=Math.max(1,K.len-ARM.tip[6]*u),seg=ARM.seg[6]*u;st=run/(clamp(Math.round(run/seg),2,4)*seg);
        const a=K.at(K.len*.5),b=K.at(K.len);flip=a.tx*b.ty-a.ty*b.tx<0;}
      add({x:0,y:0,life:2.2,z:32,big:true,kraken:tip,draw(c,p){base(c);const t=p.age,back=tip.end?Math.min(1,Math.max(0,(t-tip.t1)/.6)):0;
        let cs=1,ca=1;if(painted&&!rm){if(t<.15){const k=t/.15;cs=.3+.7*EZ.back(k);ca=Math.min(1,k*2.5);}if(back>.6){const k=(back-.6)/.4;cs=1-.7*EZ.in(k);ca=1-k;}}
        const root=painted?{x:from.x,y:from.y-ARM.coil[6]*u*cs}:from;let ex,ey;
        if(rm){ex=grab.x;ey=grab.y;}else if(t<.45){const e=EZ.out(t/.45);ex=root.x+(grab.x-root.x)*e;ey=root.y+(grab.y-root.y)*e;}
        else if(!tip.end){ex=tip.held?tip.x:grab.x;ey=tip.held?tip.y:grab.y;}
        else{const e=EZ.io(back);ex=tip.end.x+(root.x-tip.end.x)*e;ey=tip.end.y+(root.y-tip.end.y)*e;if(e>=1)p.kill=true;}
        tip.x=ex;tip.y=ey;
        if(painted){p.arm=drawArm(c,pic.img,from,{x:ex,y:ey},{u,st,flip,coil:cs,alpha:ca});p.arm.coil=cs;return;}
        const mx=(from.x+ex)/2+30,my=Math.min(from.y,ey)-50;p.arm=null;
        c.lineCap='round';for(const s of [[9,'rgba(20,120,170,.75)'],[6,'rgba(90,210,250,.9)'],[2,'rgba(230,255,255,.9)']]){c.lineWidth=s[0];c.strokeStyle=s[1];c.beginPath();c.moveTo(from.x,from.y);c.quadraticCurveTo(mx,my,ex,ey);c.stroke();}}});
      at(.55,()=>{tip.held=true;move(q,mv.stageIdx,q.side,{dur:.7,arc:0,spin:0,onTick:fp=>{tip.x=fp.x;tip.y=fp.y-q.s*.42;},onLand:land=>{tip.end={x:land.cx,y:land.feet-q.s*.42};tip.t1=0;for(const p of parts)if(p.kraken===tip)tip.t1=p.age;}});});return 2.4;}
    if(burst){hop(g,3);return crowdPop(i,side,g.cx,g.head-8,Math.floor(burst.amount/1000),{plaque:false});}
    glow(g.cx,g.cy,g.s*1.6,'gold',{life:.4});return .6;
  }
  function finale(e,G0){
    const g=geoOf(e.uid);if(!g)return 0;
    const card=e.card,side=e.side||g.side,i=e.stageIdx==null?g.i:e.stageIdx;
    const burst=G0.find(x=>x.type==='burst_resolved'&&x.card===card),amount=Math.floor((burst?burst.amount:0)/1000);
    
    if(amount>=9)actsOn(i,side,q=>q.uid!==g.uid).forEach((q,n)=>at(.5+n*.06,()=>drawn(q,'cheer')));
    if(card==='confetti_kid'){glow(g.cx,g.head,50,'white',{life:.25});confetti(g.cx,g.head,30,{v0:180,v1:320,spread:.5});streamers(g.cx,g.head,6,['red','blue','gold']);return crowdPop(i,side,g.cx,g.head-10,amount||9,{delay:.5,plaque:false})+.3;}
    if(card==='cannonball_coyote'){
      at(.42,()=>{impact(g.cx+g.s*.2,g.head,{size:1.1,stop:70,shake:4,dust:0});add({k:'fx-flare',x:g.cx+g.s*.2,y:g.head,w:g.e*1.6,life:.3,z:44,blend:'lighter',a:[[0,1],[1,0]]});
        add({k:'fx-ring',x:g.cx+g.s*.2,y:g.head-4,w:g.s,life:.7,z:40,tint:COL.grey,mix:.6,s:[[0,.3],[1,1.6,'out']],a:[[0,.9],[1,0]]});
        smoke(g.cx+g.s*.2,g.head-4,5,{tint:'grey',mix:.3,spread:70,vy0:-40,vy1:-10,must:true});
        const st=stageBox(i);rocket(g.cx,g.head,g.cx+R(-10,10),Math.max(-OY+18,(st?st.y:40)-20),{dur:.45,i});decal(i,'scorch',g.cx,g.feet,g.s*1.3,5);});
      at(.9,()=>crowdPop(i,side,g.cx,g.head-10,amount||24,{plaque:false}));return 3;}
    if(card==='strongman_otter'){
      at(.32,()=>{impact(g.cx,g.feet-3,{size:1.2,fy:g.feet,shake:4,dust:4});add({k:'fx-dust-ring',x:g.cx,y:g.feet,w:g.e*1.8,life:.6,z:2,s:[[0,.4],[1,1.25,'out']],a:[[0,1],[1,0]]});});
      const mv=G0.find(x=>x.type==='act_moved');if(mv){const q=stoodAt(mv.uid);if(q)at(.6,()=>move(q,mv.stageIdx,q.side));}
      return 2.6;}
    if(card==='phoenix_chick'){
      
      const wings=g.card===card&&abilityOn();
      reborn.push({side,stageIdx:i,g,t:T,wings});
      return wings?abilityLife.fire:rebirth(g,0,true);
    }
    if(card==='ghost_conductor'){
      const enc=G0.filter(x=>x.type==='act_encored'&&x.card===card);
      add({k:'fx-flare',x:g.cx+g.s*.3,y:g.head,w:30,life:.4,z:44,blend:'lighter',a:[[0,1],[1,0]]});
      enc.forEach((x,n)=>{const q=geoOf(x.uid);if(!q)return;for(let k=0;k<4;k++)add({k:k%2?'note-1':'note-2',x:g.cx,y:g.head,w:10,life:.7,delay:.2+n*.15+k*.05,z:44,flying:true,
        path:u=>[g.cx+(q.cx-g.cx)*u+Math.sin(u*9+k)*6,(1-u)**2*g.head+2*(1-u)*u*(Math.min(g.head,q.head)-40)+u*u*q.head],pe:'io',a:[[0,0],[.1,1],[.9,1],[1,0]]});
        encore(q,{delay:.9+n*.15});});
      return 2.4+enc.length*.15;}
    if(card==='fireworks_tower'){
      const PAL=[[[255,214,90],[255,120,160]],[[110,210,255],[255,214,90]]],st=stageBox(i);
      const cs=G0.filter(x=>x.type==='act_cut'&&x.card===card),hit=cs.map(x=>geoOf(x.uid)).filter(Boolean);
      
      if(g.card===card&&hit.length&&hit.length===cs.length&&hit.every(q=>q.i===i&&q.side!==side)
        &&!cs.some(x=>/absorbed=[1-9]/.test(x.detail||''))){
        const c=abilityCue('stars',g);
        if(c){
          c.targets=hit.map(q=>Object.assign(abilityPose({},q,c.unit),{uid:q.uid}));
          hit.forEach((q,n)=>cut(q,cs[n].amount,{delay:.475+.2*n/Math.max(1,hit.length-1)}));
          return c.life;
        }
      }
      






      if(!cs.length){const h=halfOf(i,side),pal=side==='rival'?[COL.rival,[255,190,200]]:[[255,214,90],[255,240,200]];
        for(let k=0;k<3;k++)at(.1+k*.16,()=>{smoke(g.cx+(k-1)*4,g.head,1,{w0:8,w1:12,l0:.4,l1:.6,tint:'grey'});
          rocket(g.cx+(k-1)*4,g.head,g.cx+(k-1)*g.s*.32,clamp(g.head-R(10,26),h.y+14,h.y+h.h-14),{dur:.32,pal,i,n:10,trace:'tower-dud'});});
        return 2;}
      const vh=halfOf(i,side==='rival'?'you':'rival');
      for(let k=0;k<5;k++)at(.1+k*.12,()=>{smoke(g.cx+(k-2)*4,g.head,1,{w0:8,w1:12,l0:.4,l1:.6,tint:'grey'});
        

        const q=hit.length?hit[k%hit.length]:null,far=st?st.w*R(.25,.6):0;
        const x1=q?clamp(q.cx+(k<hit.length?0:R(-.5,.5)*q.s),vh.x+10,vh.x+vh.w-10):(st?st.x+st.w*.18:g.cx-40)+k*((st?st.w:100)*.64)/4;
        const y1=q?clamp(q.head-R(6,26),vh.y+12,vh.y+vh.h-12):st?(side==='rival'?st.y+st.h-far:st.y+far):40;
        rocket(g.cx+(k-2)*4,g.head,x1,y1,{dur:.5,pal:PAL[k%2],i,big:true,trace:'tower'});});
      at(1.1,()=>cs.forEach((x,n)=>{const q=geoOf(x.uid);if(!q)return;for(let k=0;k<3;k++)add({k:'fx-sparkle-gold',x:q.cx+R(-q.s*.4,q.s*.4),y:q.y-50-R(0,30),w:R(6,9),vy:R(140,200),life:.45,delay:n*.08+k*.03,z:40,blend:'lighter',a:[[0,1],[1,.3]],cos:true});
        cut(q,x.amount,{delay:.4+n*.08});}));
      return 2.8;}
    glow(g.cx,g.cy,g.s*1.6,'gold',{life:.4});
    if(amount>0)return crowdPop(i,side,g.cx,g.head-10,amount,{plaque:false});
    return .6;
  }

  






  function celebrate(kind,x,y){
    const s=o.surface;
    if(rm||!s||typeof s.celebrate!=='function')return false;
    let on=false;try{on=s.celebrate(kind,{x,y})===true;}catch(_){on=false;}
    if(on){stats.celebrated.push({kind,t:+T.toFixed(3),x:+x.toFixed(1),y:+y.toFixed(1)});if(stats.celebrated.length>16)stats.celebrated.shift();}
    return on;
  }
  






  function storm(i,c,st){
    const s=o.surface;
    if(rm||!s||typeof s.storm!=='function')return '';
    const keep=[];
    for(const q of acts.values()){
      const g=geoOf(q.uid);
      if(g&&g.w>0&&g.h>0)keep.push({x:g.cx-g.w/2,y:g.feet+2-g.h,w:g.w,h:g.h,d:Math.hypot(g.cx-c.x,g.cy-c.y)});
    }
    keep.sort((a,b)=>a.d-b.d);
    let form='';
    try{form=s.storm({x:c.x,y:c.y,box:{x:st.x,y:st.y,w:st.w,h:st.h},keep:keep.slice(0,16).map(k=>({x:k.x,y:k.y,w:k.w,h:k.h}))})||'';}catch(_){form='';}
    if(form){stats.stormed.push({form,t:+T.toFixed(3),i,keep:Math.min(16,keep.length)});if(stats.stormed.length>8)stats.stormed.shift();}
    return form;
  }
  
  function celebrateSoon(kind){
    const s=o.surface;
    if(rm||!s||typeof s.celebrateSoon!=='function')return false;
    try{return s.celebrateSoon(kind)===true;}catch(_){return false;}
  }

  
  function ovation(i,side){
    const yours=side==='you',c=crowdAt(i),st=stageBox(i);if(!st)return 0;
    

    hitStop(80);
    add({x:st.x,y:st.y,life:.36,z:54,blend:'lighter',big:true,a:[[0,yours?.62:.5],[1,0]],draw(cc){cc.beginPath();if(cc.roundRect)cc.roundRect(0,0,st.w,st.h,Math.min(22,st.w*.2));else cc.rect(0,0,st.w,st.h);cc.fillStyle=yours?'rgb(255,246,220)':'rgb(242,51,79)';cc.fill();}});
    
    

    {const open=new Set(openStages());let n=0;for(const q of acts.values())if(q.side===side&&q.stageIdx!==i&&open.has(q.stageIdx)&&!q.entering){const g=geoOf(q.uid);if(g){const k=n++;at(.45+k*.06,()=>drawn(g,'cheer'));}}}
    

    if(yours){
      at(.45,()=>{add({k:'fx-flare',x:c.x,y:c.y,w:80,life:.5,z:44,blend:'lighter',s:[[0,.2],[.3,1.2,'out'],[1,.8]],a:[[0,1],[1,0]]});
        add({k:'fx-ring',x:c.x,y:c.y,w:40,life:.5,z:43,blend:'lighter',tint:COL.gold,mix:.5,s:[[0,.4],[1,2.2,'out']],a:[[0,1],[1,0]]});
        sparkles(c.x,c.y,12,{v0:60,v1:150,g:80});
        

        celebrate('win',c.x,c.y);storm(i,c,st);});
      at(.55,()=>{for(const fx of [st.x+6,st.x+st.w-6]){const lft=fx<c.x,dir=-PI/2+(lft?.55:-.55);
        add({k:'confetti-cannon',x:fx,y:c.y,w:20,life:1.1,z:48,sx:lft?1:-1,s:[[0,0],[.12,1.2,'back'],[.2,1],[.85,1],[1,0]]});
        confetti(fx,c.y-8,12,{dir,spread:.5,v0:180,v1:300});streamers(fx,c.y-8,3,['blue','gold'],{dir});}
        

        for(let k=0;k<9;k++)add({k:'rose',x:st.x+R(14,st.w-14),y:st.y+R(30,80),w:20,vy:R(-120,-60),vx:R(-20,20),ay:260,vr:R(-3,3),floor:st.y+R(80,st.h-60),bounce:.1,life:.85,delay:R(0,.2),z:47,a:[[0,0],[.1,1],[.75,1],[1,0]],flying:true});});
      at(.7,()=>{for(let k=0;k<3;k++)rocket(c.x+(k-1)*22,st.y+10,c.x+(k-1)*34,Math.max(-OY+18,st.y-R(10,48)),{dur:.5,delay:k*.12,i});});
    }
    
    const gone=[...lastGeo.values()].filter(g=>g.i===i&&g.side===other(side));
    

    at(yours?1.2:.42,()=>gone.slice(0,12).forEach(g=>add({k:'fx-gold-dust',x:g.cx,y:g.cy,w:g.s,vy:-24,life:yours?.8:.6,z:34,blend:'lighter',a:[[0,1],[1,0]],cos:true})));
    



    at(yours?2.7:1.65,()=>overCurtain(()=>{
      cue('slam');impact(c.x,c.y,{size:yours?1.3:1,shake:yours?4:2,dust:3,ring:false,tint:yours?null:'rival'});
      if(yours)glow(c.x,c.y,120,'gold',{life:.5});
    }));
    return yours?4:2.6;
  }
  




  function phasePop(red){
    if(rm)return;
    const col=red?'#ff4d6d':'#ffd65a',els=[];
    for(const sel of ['#m-phase','#m-emult']){
      let el=null;try{el=root.querySelector&&root.querySelector(sel);}catch(_){el=null;}
      if(!el||typeof el.animate!=='function'||(sel==='#m-emult'&&el.style.display==='none'))continue;
      els.push(el);
    }
    let org=null;
    if(els.length>1){try{const rs=els.map(el=>el.getBoundingClientRect());
      if(rs.every(r=>r.width>0)){const mid=(Math.min(...rs.map(r=>r.left))+Math.max(...rs.map(r=>r.right)))/2;org=rs.map(r=>((mid-r.left)/r.width*100).toFixed(2)+'% 50%');}}catch(_){org=null;}}
    els.forEach((el,k)=>{const o=f=>org?Object.assign(f,{transformOrigin:org[k]}):f;
      try{el.animate([o({scale:'1',filter:'none'}),o({scale:'1.35',filter:'drop-shadow(0 0 10px '+col+') brightness(1.3)',offset:.3}),o({scale:'1',filter:'none'})],{duration:900,easing:'ease-out'});}catch(_){}});
  }
  function phaseBanner(text,kind){
    if(kind==='overtime'){phasePop(true);for(let k=0;k<3;k++)at(.4+k*.8,()=>tidesFlash('rival',.7));return 2.8;}
    if(kind==='grand_finale'){phasePop(false);for(let k=0;k<3;k++)at(.3+k*.62,()=>tidesFlash('gold',.45,true));
      for(let k=0;k<6;k++)at(.5+k*.25,()=>{const i=k%3,st=stageBox(i);if(st)fireworks(st.x+st.w/2+R(-20,20),{i});});clockGlow(true,.7);return 2.8;}
    phasePop(false);at(.35,()=>tidesFlash('gold',.5));
    at(.5,()=>{const a=stageBox(0),b=stageBox(2);if(a)fireworks(a.x+a.w/2,{i:0});if(b)fireworks(b.x+b.w/2,{i:2,delay:.2});
      const e=anchors.energy;if(e)add({k:'fx-glow',x:e.x+e.w/2,y:e.y+e.h/2,w:e.w*1.1,life:.5,z:56,blend:'lighter',tint:COL.violet,mix:.8,sy:.25,a:[[0,.8],[1,0]]});});
    return 2.4;
  }
  

  function clockGlow(big,life){
    const c=anchors.clock;if(!c)return;
    const x=c.x+c.w/2,y=c.y+c.h/2,w=Math.max(c.w,c.h)*(big?2.6:1.9);
    add({k:'fx-glow',x,y,w,life:life||.4,z:56,blend:'lighter',tint:big?COL.rival:COL.gold,mix:.85,s:rm?1:[[0,.6],[.3,big?1.2:1.05,'out'],[1,1]],a:[[0,big?.95:.7],[1,0]],must:true});
    if(big)add({k:'fx-ring',x,y,w:w*.7,life:.45,z:56,blend:'lighter',tint:COL.rival,mix:.7,s:[[0,.5],[1,1.4,'out']],a:[[0,.8],[1,0]]});
  }
  function nearCrowd(i,side){tideGlow(i,side,side,{life:1.6,pulse:1.9,a:[[0,0],[.1,1],[.85,1],[1,0]]});return 1.6;}

  








  let aim=null,aimRing=null;
  const nodeIn=sel=>{try{return root.querySelector?root.querySelector(sel):null;}catch(_){return null;}};
  function handSlot(slot){const box=nodeIn('#m-hand'),n=box&&box.children?box.children[slot]:null,r=n?rectIn(n):null;return r?{node:n,r}:null;}
  
  function roundBox(c,x,y,w,h,r){c.beginPath();if(typeof c.roundRect==='function'){c.roundRect(x,y,w,h,r);return;}c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  
  function nodePulse(el,frames,o){if(rm||!el||typeof el.animate!=='function')return false;try{el.animate(frames,o);return true;}catch(_){return false;}}
  
  function hudAffordable(o){
    const h=handSlot(Number(o&&o.slot));if(!h)return 0;
    const r=h.r,k=r.w/79;
    const shine=add({x:r.x,y:r.y,life:.55,z:56,ext:r.w*1.5,trace:'hud-shine',draw(c,p,u){c.save();roundBox(c,0,0,r.w,r.h,9*k);c.clip();c.globalCompositeOperation='lighter';c.translate((-30+u*140)*k,40*k);c.rotate(-.9);sprite(c,'fx-ray',80*k,.5,.5,COL.warm,.6);c.restore();}});
    if(shine&&rm)shine.uFix=.45;
    nodePulse(h.node.querySelector('.energy-cost-badge'),[{scale:'1',filter:'brightness(1)'},{scale:'1.35',filter:'brightness(1.5)',offset:.4},{scale:'1',filter:'brightness(1)'}],{duration:420,delay:300,easing:'ease-out'});
    return .9;
  }
  


  function hudDrawn(o){
    if(!o)return 0;
    const b=measure(board),ms=Math.max(.1,(Number(o.ms)||300)/1000),lift=Number(o.lift)||26,k=(Number(o.toSize)||79)/79;
    const fx=o.fromX-b.left+o.fromSize/2,fy=o.fromY-b.top+o.fromSize/2,tx=o.toX-b.left+o.toSize/2,ty=o.toY-b.top+o.toSize/2;
    if(![fx,fy,tx,ty].every(Number.isFinite))return 0;
    const flight=u=>{const e=1-Math.pow(1-u,3);return [fx+(tx-fx)*e,fy+(ty-fy)*e-Math.sin(PI*u)*lift];};
    add({x:fx,y:fy,life:ms,z:56,tick(p,dt,u){const q=flight(u);p.x=q[0];p.y=q[1];sparkles(p.x,p.y,1,{v0:10,v1:30,l0:.3,l1:.5,w0:5,w1:8,z:57});},draw(){}});
    at(rm?0:ms,()=>{glow(tx,ty,80*k,'gold',{life:.3,peak:.6,z:57,trace:'hud-landing'});sparkles(tx,ty-30*k,6,{v0:30,v1:70,z:57});});
    return ms+.5;
  }
  


  function aimTo(o){
    const stage=o&&Number.isInteger(o.stage)&&o.stage>=0?o.stage:-1,uid=o&&o.uid!=null&&o.uid!==''?String(o.uid):null;
    if(stage<0&&!uid){const was=!!aim;aim=null;return was;}
    if(aim&&aim.stage===stage&&aim.uid===uid)return false;
    aim={stage,uid,t0:T,chaseAt:T};
    return true;
  }
  function aimChase(){
    if(!aim||aim.stage<0||rm||T<aim.chaseAt)return;
    aim.chaseAt=T+1.1;
    const i=aim.stage,P=rail(i,'you');if(!P)return;
    effect('hud:aim-chase',i,()=>{
      for(const path of P)for(let k=0;k<10;k++)add({x:0,y:0,life:1.1,delay:.2+k*.06,z:39,blend:'lighter',a:[[0,0],[.1,1],[.9,1],[1,0]],chase:true,
        tick(p){const q=railAt(path,3+Math.round((p.age*240%path.L)/7.5)*7.5);p.x=q[0];p.y=q[1];},
        draw(c){sprite(c,'fx-glow',11,.5,.5,COL.white,1);sprite(c,'fx-glow',5);}});
      return 1.1;
    });
  }
  
  function hudIllegal(o){
    const g=o?geoOf(o.uid):null;if(!g)return 0;
    const r=acts.get(String(o.uid)),cx=g.cx,fy=g.feet-1;
    add({k:'aim-ring-red',x:cx,y:fy,w:g.s*1.25,life:.9,z:1,trace:'hud-illegal',a:[[0,1],[.5,.9],[1,0]],
      tick(p){p.x=cx+Math.sin(p.age*60)*3*Math.max(0,1-p.age*2)+Math.max(0,p.age-.45)*40;p.y=fy;}});
    if(r&&r.sneak)add({k:'sneak-wisp-1',x:cx,y:g.feet-2,w:g.s*1.3,life:1,z:3,a:[[0,0],[.2,1],[1,0]],sy:[[0,1],[.4,1.6]]});
    return 1;
  }
  

  function hudNoEnergy(o){
    const h=handSlot(Number(o&&o.slot));
    if(h)nodePulse(h.node,[0,-5,5,-4,4,-2,0].map(x=>({translate:x+'px 0'})),{duration:360,easing:'linear'});
    const pips=nodeIn('#m-epips');if(!pips)return h?.4:0;
    const whole=Math.max(0,Math.floor(Number(o&&o.whole)||0));
    for(let k=whole;k<pips.children.length;k++){
      const seg=pips.children[k],q=rectIn(seg);if(!q)continue;
      add({k:'fx-glow',x:q.x+q.w/2,y:q.y+q.h/2,w:q.w*2.1,sy:.62,life:.54,z:56,trace:'hud-noenergy',blend:'lighter',tint:COL.rival,mix:.9,a:[[0,0],[.1,.95],[.42,.12],[.58,.95],[1,0]]});
      nodePulse(seg,[{backgroundColor:'#b3264d',offset:.4}],{duration:270,iterations:2});
    }
    return .6;
  }
  

  function hudEnergy(o){
    const pips=nodeIn('#m-epips');if(!pips)return 0;
    const from=Math.max(0,Math.floor(Number(o&&o.from)||0)),whole=Math.min(pips.children.length,Math.floor(Number(o&&o.whole)||0)),max=Number(o&&o.max)||pips.children.length;
    if(!(whole>from))return 0;
    let n=0;
    for(let k=from;k<whole;k++){
      const seg=pips.children[k],q=rectIn(seg);if(!q)continue;
      const x=q.x+q.w/2,y=q.y+q.h/2;
      at(n++*.08,()=>{sparkles(x,y,4,{tint:COL.violet,v0:20,v1:60,l1:.5,z:57});glow(x,y,22,'violet',{life:.3,z:57,trace:'hud-spark'});nodePulse(seg,[{filter:'brightness(1)'},{filter:'brightness(1.9)'},{filter:'brightness(1)'}],{duration:300});});
    }
    if(whole>=max){
      const a=rectIn(pips.children[0]),z=rectIn(pips.children[pips.children.length-1]);
      if(a&&z){const w=z.x+z.w-a.x;at(n*.08+.35,()=>{const sh=add({x:a.x,y:a.y,life:.7,z:57,ext:w+60,trace:'hud-shimmer',
        draw(c,p,u){c.save();roundBox(c,0,0,w,a.h,5);c.clip();c.globalCompositeOperation='lighter';c.translate(-30+u*(w+60),a.h/2);c.rotate(-.5);sprite(c,'fx-ray',60,.5,.5,COL.violet,.4);c.restore();}});
        if(sh&&rm)sh.uFix=.5;});}
    }
    return n*.08+1;
  }
  const HUD=Object.freeze({affordable:hudAffordable,drawn:hudDrawn,illegal:hudIllegal,'no-energy':hudNoEnergy,energy:hudEnergy});
  function hud(kind,o){
    if(dead||!G)return false;
    if(kind==='aim'){if(aimTo(o))effect('hud:aim',aim?(aim.uid||'stage '+aim.stage):'none',()=>.2);return true;}
    const fn=Object.prototype.hasOwnProperty.call(HUD,kind)?HUD[kind]:null;if(!fn)return false;
    let d=0;effect('hud:'+kind,o&&(o.uid!=null?o.uid:o.slot!=null?o.slot:o.whole!=null?o.whole:'')||'',()=>(d=fn(o)||0));
    return d>0;
  }

  












  function showTell(moved){
    const s=o.surface;if(!s||!s.showOn||typeof s.showLights!=='function')return;
    const first=showTold===null,N=showTold||(showTold=new Float64Array(1+3*6).fill(NaN)),m=lastM,nw=showNew;
    let changed=first||N[0]!==(rm?1:0);N[0]=rm?1:0;
    nw[0]=nw[1]=nw[2]=null;
    for(const a of acts.values()){const i=a.stageIdx;if(i>=0&&i<3&&(nw[i]===null||a.born>=nw[i].born))nw[i]=a;}
    const hid=(lessonHide.includes(0)?1:0)|(lessonHide.includes(1)?2:0)|(lessonHide.includes(2)?4:0),hidMoved=hid!==showHid;showHid=hid;
    for(let i=0;i<3;i++){
      
      if(moved||first||hidMoved){
        const b=hid&(1<<i)?null:pv('stageClip',i)||null,w=showBox[i];
        if(!b!==!w||b&&(b.x!==w.x||b.y!==w.y||b.w!==w.w||b.h!==w.h||b.r!==w.r))changed=true;
        showBox[i]=b;
      }
      const r=nw[i],st=m&&m.stages&&m.stages[i];
      let x=0,y=0,h=0,f=0,fw=0,u='';
      if(r){
        const a=pv('restOf',r.uid);
        if(a&&Number.isFinite(a.cx)&&Number.isFinite(a.cy)){x=a.cx;y=a.cy;h=Number(a.s)||0;u=r.uid;f=Number.isFinite(a.feet)?a.feet:y+h/2;fw=Number(a.w)>0?Number(a.w):h;}
        else{const q=pv('tileNow',r.uid);if(q&&Number.isFinite(q.x)&&Number.isFinite(q.y)){x=q.x+q.w/2;y=q.y+q.h/2;h=q.h*.6;u=r.uid;f=y+h/2;fw=q.w;}}
      }
      const k=1+i*6,X=Math.round(x*4)/4,Y=Math.round(y*4)/4,Hh=Math.round(h*4)/4,F=Math.round(f*4)/4,FW=Math.round(fw*4)/4,won=st&&st.closed?1:0;
      if(N[k]!==X||N[k+1]!==Y||N[k+2]!==Hh||N[k+3]!==F||N[k+4]!==FW||N[k+5]!==won||showUid[i]!==u){N[k]=X;N[k+1]=Y;N[k+2]=Hh;N[k+3]=F;N[k+4]=FW;N[k+5]=won;showUid[i]=u;changed=true;}
    }
    if(!changed)return;
    const targets=showUid.map((u,i)=>u?{x:N[1+i*6],y:N[2+i*6],s:N[3+i*6],f:N[4+i*6],w:N[5+i*6],uid:u}:null);
    try{s.showLights({rm,stages:showBox.slice(),targets,closed:[N[6]===1,N[12]===1,N[18]===1]});}catch(_){}
  }

  
  function ingest(m,S){
    const first=!primed;primed=true;
    const clock=Number(S.clockMs)||Number(m.clockMs)||0;lastClock=clock;
    const pnow=presentationNow();
    
    const liveIds=new Set(),entrants=[],all=new Set();
    const unseen=S&&S.unseen instanceof Set?S.unseen:null;
    for(const a of (m.acts||[])){
      

      if(!a||a.pending)continue;const uid=String(a.uid);all.add(uid);
      if(unseen&&unseen.has(uid)){held.add(uid);continue;}
      liveIds.add(uid);
      let r=acts.get(uid);
      


      const wasHeld=held.delete(uid)&&!(clock-(Number(a.settleAt)||0)>STALE_MS);
      if(!r){r={uid,born:T,iceAt:undefined};acts.set(uid,r);if(!first&&(a.entering||wasHeld||a.actKey==='phoenix_reborn'&&abilityOn()))entrants.push(r);}
      const card=String(a.cardId||''),wasFrozen=r.frozenUntil>clock,wasStartled=r.startledUntil>clock,wasStage=r.stageIdx;
      if(card==='kraken_tank'&&!armPic&&!abilityOn())wantArm();
      Object.assign(r,{side:a.owner==='you'?'you':'rival',stageIdx:Number(a.stageIdx)||0,cardId:card,type:a.type==='attraction'?'attraction':'performer',huge:!!a.huge,
        chick:a.actKey==='phoenix_reborn',unit:!!a.actKey&&a.actKey!==card,entering:!!a.entering,settleAt:Number(a.settleAt)||0,frozenUntil:Number(a.frozenUntil)||0,startledUntil:Number(a.startledUntil)||0,
        shieldMs:Number(a.shieldMs)||0,sneak:!!a.sneak,slip:!!a.slipReady,low:!a.entering&&Number(a.showMs)>0&&Number(a.showMs)<=3000,
        steps:a.traits?Number(a.traits.steps)||0:0,lit:a.traits?Number(a.traits.lit)||0:0,ampSource:!!(a.traits&&a.traits.ampSource),rate:Number(a.rate)||0});
      const frozen=r.frozenUntil>clock,startled=r.startledUntil>clock;
      
      if(!first&&wasStage!==undefined&&wasStage!==r.stageIdx)holdRows([r],MOVE_ROWS_S);
      if(frozen&&!wasFrozen){if(first)r.iceAt=T-1;else{const d=rm?0:r.pendingIce||0;r.pendingIce=0;effect('freeze',uid,()=>{freezeOnset(r,d);return d+.5;});}}
      else if(!frozen&&wasFrozen&&!first)effect('thaw',uid,()=>{thaw(r);return .8;});
      if(startled&&!wasStartled&&!first){const d=rm?0:r.startleDelay||0;r.startleDelay=0;effect('startle',uid,()=>{startleOnset(r,d);return d+.5;});}
      if(r.steps>0&&r.lit>=r.steps&&r.litTop!==true&&!first){r.litTop=true;effect('crescendo-top',uid,()=>{const g=geoOf(uid);if(!g)return 0;add({k:'fx-flare',x:g.cx,y:g.head,w:g.e*1.4,life:.45,z:44,blend:'lighter',s:[[0,0],[.3,1.2,'out'],[1,.7]],a:[[0,1],[1,0]]});glow(g.cx,g.head,g.e*2,'gold',{life:.5});
        for(let k=0;k<10;k++){const an=k/10*TAU;add({k:k%2?'note-1':'note-2',x:g.cx,y:g.head,w:11,vx:Math.cos(an)*90,vy:Math.sin(an)*60,drag:2.5,life:.9,z:44,a:[[0,1],[.7,1],[1,0]],flying:true});}return 1;});}
      if(r.lit<r.steps)r.litTop=false;
    }
    for(const uid of held)if(!all.has(uid))held.delete(uid);
    
    const gone=[];for(const [uid,r] of acts)if(!liveIds.has(uid)){gone.push(r);acts.delete(uid);rowsUntil.delete(uid);}
    for(const [uid,g] of lastGeo)if(!liveIds.has(uid)&&!gone.some(r=>r.uid===uid)&&g._seen!==undefined&&T-g._seen>6)lastGeo.delete(uid);
    for(const g of lastGeo.values())if(liveIds.has(g.uid))g._seen=T;
    
    const castIds=new Set();
    for(const p of (m.pending||[])){
      if(!p||p.kind!=='trick')continue;
      const key='cast:'+p.owner+':'+p.seq+':'+p.cardId;castIds.add(key);
      if(casts.has(key))continue;
      const c0={key,cardId:String(p.cardId||''),owner:p.owner==='you'?'you':'rival',stageIdx:Number(p.stageIdx)||0,aimUid:p.aim&&p.aim.type==='unit'?String(p.aim.uid):null,level:Number(p.level)||0,dueClock:Number(p.at)||clock,seenT:T,done:false,pendingNow:true};
      casts.set(key,c0);
      if(first||c0.dueClock<clock-200){c0.done=!!first;continue;}
      castTrick(c0);
    }
    for(const [k,c0] of casts){c0.pendingNow=castIds.has(k);if(!c0.pendingNow){c0.goneT=c0.goneT===undefined?T:c0.goneT;if(c0.done||T-c0.goneT>2){rmFade(c0);casts.delete(k);}}}
    
    const fresh=[];
    for(const e of (m.traitEvents||[])){
      if(!e||!e.id||seen.has(e.id))continue;markSeen(e.id);
      if(first)continue;
      if(e.receivedAt&&pnow-e.receivedAt>STALE_MS)continue;
      fresh.push(e);
    }
    const groups=new Map();for(const e of fresh){const k=e.timeMs;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(e);}
    const departures=new Map((m.departures||[]).filter(d=>d&&d.reason==='bow-out').map(d=>[String(d.instanceId),d]));
    for(const G0 of groups.values())boundary(G0,departures,gone);
    syncDisco(first);
    
    
    if(entrants.length){
      const crews=new Map();
      for(const r of entrants){const k=(r.chick?r.uid:r.cardId)+'@'+r.settleAt+'@'+r.side;if(!crews.has(k))crews.set(k,[]);crews.get(k).push(r);}
      for(const list of crews.values()){
        const r=list[0];
        const comes=(kind,fn)=>effect(kind,r.uid,fn);
        if(list.length>1&&r.type!=='attraction'){comes('entrance-crew',()=>crewEntrance(list));continue;}
        if(r.type==='attraction'){comes('setup',()=>attractionSetup(r));continue;}
        if(r.unit){
          const rb=r.chick&&reborn.find(s=>s.side===r.side&&s.stageIdx===r.stageIdx&&T-s.t<3&&!s.used);
          if(rb){
            rb.used=true;
            const chick=geoOf(r.uid),wings=rb.wings&&abilityCue('fire',chick);
            comes('rebirth',()=>rebirth(chick,.1,false,wings));continue;
          }
          const sp=spawns.find(s=>s.side===r.side&&s.stageIdx===r.stageIdx&&T-s.t<2);
          if(sp){comes('spawned',()=>spawned(r,sp.g));continue;}
          comes('spawned',()=>spawned(r,null));continue;
        }
        comes(r.huge?'entrance-huge':'entrance',()=>entrance(r));
      }
    }
    for(let k=spawns.length-1;k>=0;k--)if(T-spawns[k].t>3)spawns.splice(k,1);
    for(let k=reborn.length-1;k>=0;k--)if(T-reborn[k].t>4)reborn.splice(k,1);
    
    const zl=new Set();
    for(const z of (m.zones||[])){
      if(!z)continue;const key='zone:'+z.stageIdx+':'+z.owner+':'+z.kind+':'+z.until;zl.add(key);
      if(zones.has(key))continue;
      zones.set(key,{key,stageIdx:Number(z.stageIdx)||0,owner:z.owner==='you'?'you':'rival',kind:z.kind==='amp'?'amp':'cut',until:Number(z.until)||0,t0:first?T-1:T});
    }
    for(const k of [...zones.keys()])if(!zl.has(k))zones.delete(k);
    
    for(const a of (m.announces||[])){
      if(!a||a.kind!=='ovation')continue;const key='ov:'+a.id;
      if(seen.has(key))continue;markSeen(key);
      if(first)continue;
      effect(a.side==='you'?'ovation-yours':'ovation-rival',a.id,()=>ovation(Number(a.stageIdx)||0,a.side==='you'?'you':'rival'));
    }
    

    const crowd=Math.max(1,Number(m.crowd)||1);
    (m.stages||[]).forEach((s,i)=>{
      if(!s)return;
      for(const side of ['you','rival']){
        const k=i+side,v=(side==='you'?Number(s.meterYou):Number(s.meterRiv))/crowd,was=meter.get(k);
        const over=!s.closed&&v>=.8;meter.set(k,over);
        if(over&&was===false&&!first)effect('near-crowd',k,()=>{
          

          const sf=o.surface;if(sf&&typeof sf.showGlint==='function')try{sf.showGlint(i);}catch(_){}
          return nearCrowd(i,side);});
      }
    });
    
    let label='';try{const n=root.querySelector&&root.querySelector('#m-phase');label=n?String(n.textContent||'').trim():'';}catch(_){}
    let mult='';try{const n=root.querySelector&&root.querySelector('#m-emult');mult=n&&n.style.display!=='none'?String(n.textContent||'').trim():'';}catch(_){}
    const ot=!!m.overtime;
    if(phaseText===null){phaseText=label;overtime=ot;}
    else{
      if(ot&&!overtime){overtime=true;phaseText=label;effect('phase-overtime',label,()=>phaseBanner(label,'overtime'));}
      else if(label&&label!==phaseText){const was=phaseText;phaseText=label;const kind=was?'grand_finale':'main_event';effect(kind==='grand_finale'?'phase-finale':'phase-main',label,()=>phaseBanner(label+(mult?' '+mult:''),kind));}
      else if(!label)phaseText=label;
    }
    
    const zero=Number(m.coach&&m.coach.clock_zero_ms),regEnd=Number.isSafeInteger(zero)&&zero>0?Math.min(OVERTIME_END_MS,zero+REGULATION_MS):REGULATION_MS;
    const end=ot?OVERTIME_END_MS:regEnd,left=end-clock;
    if(left>0&&left<=10000){const sec=Math.ceil(left/1000);if(sec!==lastTen){lastTen=sec;if(!first)effect('last-ten',sec,()=>{clockGlow(sec<=3,sec<=3?.42:.3);return .5;});}}
    else lastTen=-1;
  }
  function boundary(G0,departures,gone){
    const used=new Set(),take=e=>{used.add(e.id);return e;},of=t=>G0.filter(e=>e.type===t&&!used.has(e.id));
    

    const movedNow=new Map();
    for(const e of G0)if(e.type==='act_moved'){
      const uid=String(e.uid),was=landings.get(uid);if(was&&!was.done)runLanding(was,null);
      const q=lastGeo.get(uid)||acts.get(uid),side=q&&q.side?q.side:e.side||'rival';
      const L={uid,toIdx:Number(e.stageIdx)||0,side,ended:G0.some(x=>x.type==='act_died'&&String(x.uid)===uid),fns:[],claimed:false,done:false,armed:false,spot:null,from:null,stand:null};
      landings.set(uid,L);movedNow.set(uid,L);
      
      if(!rm){L.from=fromOf(uid,L.toIdx);L.stand=standIn(L.from);}
    }
    


    const landsAt=e=>{const L=movedNow.get(String(e.uid));return L&&e.stageIdx===L.toIdx&&!/^kind=continuous_zone;/.test(e.detail||'')?L:null;};
    
    
    const results=e=>{
      const list=[];
      for(let i=G0.indexOf(e)+1;i<G0.length;i++){
        const x=G0[i];
        if(/^(act_settled|trick_resolved|finale_resolved|pulse_resolved|spawn_resolved)$/.test(x.type))break;
        if(!used.has(x.id))list.push(x);
      }
      return list;
    };
    
    
    let moveOwners=null;
    if(movedNow.size&&abilityOn()&&G0.some(e=>e.card==='kraken_tank'||e.card==='bulldozer_beetle'||e.detail==='slip_away')){
      moveOwners=new Map();
      let cause=null;
      for(const e of G0){
        if(e.type==='act_settled'||e.type==='pulse_resolved'||e.type==='trick_resolved'||e.type==='finale_resolved')cause=e;
        if(e.type==='act_moved')moveOwners.set(String(e.uid),cause);
        if(e.type==='trick_fizzled'&&e.detail==='slip_away'&&e.uid)moveOwners.set(String(e.uid),e);
      }
    }
    const movesFor=(source,events=G0)=>moveOwners?events.filter(x=>x.type!=='act_moved'||moveOwners.get(String(x.uid))===source):events;
    
    const tricks=new Map();
    for(const e of G0)if((e.type==='trick_resolved'||e.type==='crowd_pop_resolved'||e.type==='act_cut')&&TRICKS.has(e.card)){
      

      if(e.type==='act_cut'&&!e.side)continue;
      const side=e.type==='act_cut'?other(e.side):(e.side||'you'),k=e.card+'|'+side;
      if(!tricks.has(k))tricks.set(k,{card:e.card,side,stageIdx:null,rank:9,id:e.id});
      const t=tricks.get(k),rank=e.type==='trick_resolved'?0:e.type==='crowd_pop_resolved'?1:2;
      if(e.type==='trick_resolved')t.source=e;
      if(rank<t.rank&&e.stageIdx!=null){t.rank=rank;t.stageIdx=e.stageIdx;t.id=e.id;}
    }
    for(const t of tricks.values()){
      let c0=null;for(const c of casts.values())if(!c.done&&c.cardId===t.card&&c.owner===t.side&&(t.card==='grand_parade'||c.stageIdx===t.stageIdx)&&(!c0||c.dueClock<c0.dueClock))c0=c;
      


      let own=G0;
      if(tricks.size>1){
        const victim=other(t.side);
        own=t.source?[t.source,...results(t.source)]:G0.filter(e=>
          e.type==='act_moved'||e.type==='act_died'?e.side===victim:e.card===t.card&&e.side===(e.type==='act_cut'?victim:t.side));
      }
      for(const e of own)if(e.card===t.card&&(e.type==='trick_resolved'||e.type==='crowd_pop_resolved'||e.type==='act_cut'||e.type==='act_encored'))take(e);
      if(t.card==='shove'||t.card==='magnet_beam'){
        if(t.source)own=movesFor(t.source,own);
        for(const e of own)if(e.type==='act_moved')take(e);
      }
      for(const e of own)if(e.type==='act_frozen'||e.type==='act_startled')take(e);
      effect('trick:'+t.card,t.id,()=>resolveTrick(t.card,t.side,Number(t.stageIdx)||0,own,c0));
    }
    
    for(const e of of('trick_fizzled')){
      take(e);
      let c0=null;for(const c of casts.values())if(!c.done&&c.cardId===e.card&&c.owner===(e.side||'you')&&(!c0||c.dueClock<c0.dueClock))c0=c;
      effect('fizzle',e.id,()=>{
        const to0=c0?castTarget(c0):halfOf(e.stageIdx||0,other(e.side||'you'));const prop=PROPS[e.card]||['prop-snowball',20];
        if(c0){c0.done=true;if(c0.prop)retire(c0.prop);}
        const own=!!(c0&&c0.classic);
        

        const ti=c0?c0.stageIdx:(e.stageIdx||0),tx=to0.x||to0.cx,ty=to0.y||to0.cy,slip=e.detail==='slip_away';
        const to=slip?{x:tx,y:ty}:spotIn(ti,G&&G.st&&G.st[ti]&&ty<G.st[ti].mid?'rival':'you',26,26,{x:tx,y:ty});
        if(!own)fizzle(to.x,to.y,prop[0],prop[1],{splash:slip});
        

        if(slip){
          const aim=e.uid||c0?.aimUid;
          const mv=of('act_moved').find(x=>aim?String(x.uid)===String(aim):!abilityOn());
          if(mv){
            take(mv);const g=stoodAt(mv.uid);
            if(g){
              const c=g.card==='slippery_seal'&&abilityCue('slip',g,g);
              if(c)move(g,mv.stageIdx,g.side,{ability:abilityRoute(c,g,mv.stageIdx),spin:0,dur:.64,delay:.05,slide:true});
              else{
                decal(g.i,'puddle',g.cx,g.feet,g.s*1.2,3);
                add({k:'badge-slip',x:g.x+g.s-6,y:g.y+6,w:13,life:.12,z:47,s:rm?1:[[0,0],[.6,1.25,'back'],[1,1]]});
                move(g,mv.stageIdx,g.side,{arc:10,spin:0,dur:.5,badge:'badge-slip',slide:true});
              }
            }
          }
        }
        return 1.6;
      });
    }
    
    for(const e of of('act_settled')){
      take(e);
      const b=G0.find(x=>x.type==='burst_resolved'&&!used.has(x.id)&&String(x.uid)===String(e.uid)&&x.detail==='entrance');
      const r=acts.get(String(e.uid));
      if(r&&e.card==='bulldozer_beetle'&&abilityOn()){
        const g=geoOf(e.uid);
        
        const rival=x=>{const q=stoodAt(x.uid);return g&&q&&q.i===g.i&&q.side!==g.side;};
        const outcome=results(e);
        const mv=outcome.find(x=>x.type==='act_moved'&&rival(x));
        const hit=mv||outcome.find(x=>x.type==='act_cut'&&x.card===e.card&&rival(x));
        if(hit&&g.card===e.card){
          const q=stoodAt(hit.uid),c=abilityCue('push',g,q);
          if(c){
            c.blocked=!mv;
            if(mv){
              take(mv);
              
              const lag=Array.from(movedNow.values()).some(l=>l.from?.i===mv.stageIdx&&l.side===q.side)?.53:0;
              c.at+=lag;
              effect('move',mv.id,()=>move(q,mv.stageIdx,q.side,{ability:abilityRoute(c,q,mv.stageIdx),dur:.49,delay:.34+lag,slide:true,spin:0})+1);
            }
          }
        }
      }
      if(b&&r){take(b);effect('entrance-hype',e.id,()=>entranceHype(r,Math.floor(b.amount/1000)));}
      const enc=G0.filter(x=>x.type==='act_encored'&&!used.has(x.id)&&x.card===e.card);
      if(enc.length){enc.forEach(take);effect('encore',e.id+':enc',()=>{enc.forEach(x=>encore(geoOf(x.uid)));return 1;});}
    }
    for(const e of of('pulse_resolved')){
      take(e);
      const pull=e.card==='kraken_tank'&&abilityOn();
      const mv=pull&&results(e).find(x=>x.type==='act_moved'&&x.stageIdx===e.stageIdx&&stoodAt(x.uid)?.side===other(e.side));
      for(const x of G0)if(!used.has(x.id)&&((x.type==='act_encored'&&x.card===e.card)||(x.type==='burst_resolved'&&String(x.uid)===String(e.uid))||(x.type==='act_moved'&&(pull?x===mv:e.card==='kraken_tank'))))take(x);
      effect('pulse:'+e.card,e.id,()=>pulse(e,pull?(mv?[mv]:[]):G0));
    }
    for(const e of of('spawn_resolved')){take(e);const g=geoOf(e.uid);spawns.push({side:e.side,stageIdx:e.stageIdx,g,t:T});}
    for(const e of of('finale_resolved')){
      take(e);
      const own=e.card==='strongman_otter'?movesFor(e):abilityOn()&&e.card==='fireworks_tower'?results(e):G0;
      for(const x of own)if(!used.has(x.id)&&x.card===e.card&&(x.type==='burst_resolved'||x.type==='act_cut'||x.type==='act_encored'))take(x);
      if(e.card==='strongman_otter')for(const x of own)if(x.type==='act_moved')take(x);
      effect('finale:'+e.card,e.id,()=>finale(e,own));
    }
    

    for(const e of G0){
      if(e.type!=='act_cut')continue;
      const absorbed=Number((/absorbed=(\d+)/.exec(e.detail||'')||[])[1])||0;if(!(absorbed>0))continue;
      const broke=e.shieldBeforeMs>0&&absorbed>=e.shieldBeforeMs,kind=broke?'shield-break':'shield-block',L=landsAt(e);
      if(L){L.fns.push(land=>effect(kind,e.id+':sh',()=>{shieldHit(land,broke);return 1.2;}));armLanding(L);continue;}
      effect(kind,e.id+':sh',()=>{shieldHit(geoOf(e.uid),broke);return 1.2;});
    }
    


    for(const e of of('act_cut')){take(e);if(/^kind=continuous_zone;/.test(e.detail||''))continue;
      const L=landsAt(e);if(L){if(e.card&&!L.ended){L.fns.push(land=>effect('cut',e.id,()=>{impact(land.cx,land.cy,{size:.6,dust:0,ring:false});cut(land,e.amount);return 1.2;}));armLanding(L);}continue;}
      

      const dep=departures.get(String(e.uid)),ko=!rm&&!!(dep&&dep.exit&&dep.exit.cause==='ko')&&G0.some(x=>x.type==='act_died'&&String(x.uid)===String(e.uid));
      const g=geoOf(e.uid);if(g)effect('cut',e.id,()=>{impact(g.cx,g.cy,{size:.6,dust:0,ring:false});if(!ko)cut(g,e.amount);else if(e.amount>=500)stub(g.cx,g.head-6,g.side);return 1.2;});}
    for(const e of of('act_moved')){take(e);const g=stoodAt(e.uid);if(g)effect('move',e.id,()=>move(g,e.stageIdx,g.side)+1);}
    for(const e of of('act_encored')){take(e);const g=geoOf(e.uid);if(g)effect('encore',e.id,()=>encore(g));}
    for(const e of [...of('burst_resolved'),...of('crowd_pop_resolved')]){
      take(e);const g=e.uid?geoOf(e.uid):null,i=e.stageIdx==null?(g?g.i:0):e.stageIdx,side=e.side||(g?g.side:'you'),h=halfOf(i,side),n=Math.floor((Number(e.amount)||0)/1000);
      if(n>0)effect('crowd-pop',e.id,()=>crowdPop(i,side,g?g.cx:h.cx,g?g.head-8:h.cy,n,{plaque:e.type==='crowd_pop_resolved'}));
    }
    
    for(const e of of('act_died')){
      take(e);
      const uid=String(e.uid),r=gone.find(q=>q.uid===uid)||acts.get(uid)||{uid,side:e.side||'rival',stageIdx:e.stageIdx||0,type:'performer'};
      const g=lastGeo.get(uid)||geoOf(uid),dep=departures.get(uid)||null,kind=d=>r.type==='attraction'?'attraction-ends':r.unit?'unit-ends':'exit:'+(d&&d.exit?d.exit.cause:'natural');
      






      let L=movedNow.get(uid);
      if(!L){const q=landings.get(uid);if(q&&!q.done){q.ended=true;L=q;}}
      if(L&&L.ended){
        
        L.fns.push(land=>{const d=dep||((lastM&&lastM.departures)||[]).find(x=>x&&x.reason==='bow-out'&&String(x.instanceId)===uid)||null;effect(kind(d),e.id,()=>exit(r,d,land,true));});
        armLanding(L);continue;
      }
      effect(kind(dep),e.id,()=>exit(r,dep,g));
    }
    
    for(const L of movedNow.values())if(!L.fns.length&&!L.claimed&&landings.get(L.uid)===L)at(1.5,()=>{if(!L.done&&!L.claimed)runLanding(L,null);});
  }

  
  function steady(){
    if(rm||!G)return;
    if(T>=pumpAt){
      pumpAt=T+1.4;
      for(const i of openStages())for(const side of ['you','rival']){
        let best=null;for(const r of acts.values())if(r.stageIdx===i&&r.side===side&&!r.entering&&r.rate>0&&(!best||r.rate>best.rate))best=r;
        if(!best)continue;const g=geoOf(best.uid);if(!g)continue;
        

        effect('pumping',best.uid,()=>{add({k:'fx-floor-pool',x:g.cx,y:g.feet-2,w:g.e*1.1,life:.5,z:-2,blend:'lighter',a:[[0,0],[.2,.55],[1,0]],cos:true,amb:true});return 1.4;});
      }
    }
    for(const r of acts.values()){
      
      if(r.entering||shut[r.stageIdx])continue;
      if(r.steps>0&&r.lit>0&&!(r.startledUntil>lastClock)){
        const gap=Math.max(.25,.9-.6*r.lit/Math.max(1,r.steps));
        if(!(r.noteAt>T)){r.noteAt=T+gap;const g=geoOf(r.uid);if(g)add({amb:true,k:pick(['note-1','note-2']),x:g.cx+R(-g.s*.3,g.s*.3),y:g.head,w:R(9,13),vy:R(-38,-26),vx:R(-10,10),sway:18,ph:R(0,6),life:1.4,z:43,a:[[0,0],[.15,GOLD_SOFT],[.75,GOLD_SOFT],[1,0]],rot:R(-.3,.3),cos:true});}
      }
      if(r.sneak&&!(r.wispAt>T)){r.wispAt=T+.9;const g=geoOf(r.uid);if(g)add({k:pick(['sneak-wisp-1','sneak-wisp-2']),x:g.cx+R(-4,4),y:g.feet-2,w:g.e*1.15,life:1.8,z:3,vx:R(-6,6),sx:[[0,.8],[1,1.15]],a:[[0,0],[.3,.85],[1,0]],cos:true,amb:true});}
      if(r.ampSource&&!(r.ampAt>T)){r.ampAt=T+1;for(const q of ampTargets(r)){const L=ampLink(r,q);if(!L)continue;
        add({k:'note-1',x:L.at(0)[0],y:L.at(0)[1],w:9,life:.7,z:31,path:u=>(ampLink(r,q)||L).at(u),pe:'io',a:[[0,0],[.15,GOLD_SOFT],[.85,GOLD_SOFT],[1,0]],cos:true});}}
    }
    for(const z of zones.values()){
      if(z.kind!=='cut'||!(z.until>lastClock)||z.puffAt>T||shut[z.stageIdx])continue;z.puffAt=T+.7;
      const h=halfOf(z.stageIdx,other(z.owner));add({k:pick(['stink-puff-1','stink-puff-2','stink-puff-3']),x:h.x+R(20,h.w-20),y:h.y+R(24,h.h-24),w:R(22,32),vx:R(-4,4),vy:R(-5,5),life:2.2,z:30,a:[[0,0],[.2,.45],[.8,.4],[1,0]],cos:true,amb:true});
    }
  }

  
  function frame(S){
    if(dead||!S)return;
    const now=Number(S.now)||performance.now();
    



    const vs=Number(S.vsync)||0,per=Number(S.pace)||0;if(!(park&&typeof park.paced==='function'?park.paced(now,vs,per):paceStep(ownPace,now,vs,per)))return;
    


    if(!S.rm&&!aim&&park&&typeof park.effectsHalf==='function'&&park.effectsHalf()&&!(S.G&&G&&(S.G!==G||S.G.ver!==gVer))){halfOdd=!halfOdd;if(halfOdd){stats.halved++;return;}}
    stats.frames++;
    
    const gapMs=lastNow?now-lastNow:1e9;
    let dt=lastNow?Math.min(.1,Math.max(0,(now-lastNow)/1000)):0;lastNow=now;
    const wasRm=rm;rm=!!S.rm;
    
    if(rm&&!wasRm){for(const p of parts){if(p.dead)continue;if(p.cos||p.flying||(p.draw&&p.draw._fig))kill(p);else rmStill(p);}CT.clear();}
    const moved=!!(S.G&&(S.G!==G||S.G.ver!==gVer));
    

    if(!moved&&G&&fxDensity()!==DPR)place(G);
    if(moved){G=S.G;gVer=G.ver;place(G);railCache.clear();
      
      for(const uid in (G.by||{})){const was=lastGeo.get(uid);if(was&&was.i!==G.by[uid].stage)movedFrom.set(uid,{g:was,t:T});geoOf(uid);}
      if(movedFrom.size)for(const [uid,w] of movedFrom)if(T-w.t>2)movedFrom.delete(uid);}
    if(!G)return;
    lessonHide=S.lesson&&Array.isArray(S.lesson.hide)?S.lesson.hide.map(Number).filter(i=>i>=0&&i<3):[];
    
    readCovers(now);
    if(hold>0){const h=Math.min(hold,dt);hold-=h;dt-=h;}
    T+=dt;frames++;
    if(S.clockMs!=null)lastClock=Number(S.clockMs)||lastClock;
    
    if(S.m&&(S.m!==lastM||(S.unseen||null)!==lastUnseen)){lastM=S.m;mSeq++;lastUnseen=S.unseen||null;try{ingest(S.m,S);}catch(error){report(error);}}
    
    spawnAlpha=S.spawnAlpha||null;
    if(moved)try{boxScan();}catch(error){report(error);}
    showTell(moved);
    try{steady();standDownAmpLinks();aimChase();}catch(error){report(error);}
    for(let k=0;k<timers.length;k++){const t=timers[k];if(t.at<=T+CLOCK_EPS&&t.frame!==frames){timers.splice(k--,1);const prev=CUR,ps=snap;CUR=t.ctx;snap=!!t.snap;try{t.fn();}catch(error){report(error);}finally{CUR=prev;snap=ps;}}}
    step(dt);
    
    const busy=live>liveUnder||statusAny();
    ctFrame=[];
    


    if(busy){
      

      const sa=pv('sceneAt'),due=(typeof sa==='number'?sa===now:now-marksAt+gapMs>MARKS_MS)||now-marksAt>=100;
      if(lit&&!moved&&!due&&calmMarks())stats.calm++;else{show(true);draw();marksAt=now;}
    }
    else if(lit){clear();prevBox=null;stats.drawn=0;show(false);}
    try{ctUnder(ctFrame);}catch(error){report(error);}
    try{abilityFrame();}catch(error){report(error);}
    try{tlFrame();}catch(error){report(error);}
    try{ctMid(ctFrame);}catch(error){report(error);}
  }
  

  function busy(){return !dead&&(abilities.length>0||live>0||timers.length>0||statusAny());}
  







  const MARKS_MS=34;
  function calmMarks(){
    if(aim||CT.size||rmFades.length)return false;
    if(live>liveUnder)for(const p of parts)if(!p.dead&&!p.amb&&!p.under)return false;
    for(const c of casts.values())if(!c.done&&c.pendingNow)return false;
    for(const z of zones.values())if(z.until>lastClock&&!rm&&T-z.t0<.5)return false;
    for(const r of acts.values()){
      if(r.entering)return false;
      if(r.frozenUntil>lastClock&&!rm&&r.iceAt!==undefined&&T-r.iceAt<.3)return false;
      if(pv('sliding',r.uid))return false;
    }
    return true;
  }
  function statusAny(){
    if(aim)return true;
    if(CT.size)return true;
    if(casts.size)for(const c of casts.values())if(!c.done&&c.pendingNow&&(c.aimUid||rm)&&!shut[c.stageIdx])return true;
    if(rmFades.length)return true;
    if(zones.size)for(const z of zones.values())if(z.until>lastClock&&!shut[z.stageIdx])return true;
    for(const r of acts.values())if(!shut[r.stageIdx]&&(r.frozenUntil>lastClock||r.startledUntil>lastClock||(r.ampSource&&!r.entering)))return true;
    return false;
  }
  function destroy(){
    if(dead)return;dead=true;try{win.removeEventListener('rivals-pictures-lost',picturesLost);}catch(_){}
    if(abilityShown)surf.abilityFrame([],0);
    if(gripping)pv('abilityMeters',false);
    abilities.length=abilityList.length=0;discos.clear();
    parts=[];timers=[];live=0;liveUnder=0;casts.clear();acts.clear();zones.clear();boxes.clear();
    if(park&&typeof park.giftBoxes==='function')pv('giftBoxes',false);
    for(const el of ampLayers)try{el.style.visibility='';}catch(_){}
    ampLayers.clear();
    try{cv.remove();}catch(_){}
    CT.clear();try{if(UV)UV.remove();}catch(_){}
    for(const L of TLL.values())try{L.el.remove();L.el.width=0;L.el.height=0;}catch(_){}
    TLL.clear();
    try{if(MV)MV.remove();}catch(_){}
    


    for(const c of [cv,UV,MV])if(c)try{c.width=0;c.height=0;}catch(_){}
    try{if(board.getAttribute('data-parkfx'))board.removeAttribute('data-parkfx');}catch(_){}
  }
  return Object.freeze({
    frame,destroy,busy,
    

    rowsOff(uid){
      uid=String(uid);const u=rowsUntil.get(uid);
      if(u!=null){if(T<u&&!rm)return true;rowsUntil.delete(uid);return false;}
      return false;
    },
    

    hud,
    



    stats(){const alive=parts.filter(p=>!p.dead);return {abilities:Object.assign({},abilityCounts),abilityActive:abilities.map(c=>[c.kind,c.age]),tickets:TIX.map(q=>[+q.t.toFixed(3),q.i]),props:alive.filter(p=>p.age>=0&&/^(prop-|crate$)/.test(p.k||'')).map(p=>({k:p.k,x:p.x,y:p.y,a:p._a})),figures:alive.filter(p=>p.age>=0&&p.draw&&p.draw._fig).map(p=>({uid:p.draw._uid||null,z:p.z||0,x:p.fol&&p._X!=null?p._X:p.x,y:p.fol&&p._Y!=null?p._Y:p.y,rides:!!p.fol,flying:!!p.flying,stood:!!p.stood,clip:p.draw._clip||null,kept:p.kept||null,fb:p._fb?p._fb.map(v=>+v.toFixed(1)):null,dk:p._dk?+p._dk.toFixed(4):null,k:p._k==null?null:+p._k.toFixed(3),a:p._a==null?null:+p._a.toFixed(3)})),
      


      rides:alive.filter(p=>p.age>=0&&p.fol).map(p=>{const f=p.fol();return {k:p.k||null,uid:p.fol.uid||null,fig:!!(p.draw&&p.draw._fig),of:p.draw&&p.draw._uid||null,x:p._X==null?null:+p._X.toFixed(1),y:p._Y==null?null:+p._Y.toFixed(1),dy:+f[1].toFixed(1),fk:+f[2].toFixed(3),shown:f[3]===undefined?1:+f[3].toFixed(3)};}),
      
      boxes:[...boxes.values()].filter(p=>!p.dead).map(p=>({uid:p.box,x:+p.x.toFixed(2),y:+p.y.toFixed(2),w:+p.w.toFixed(2),age:+p.age.toFixed(3),a:p._a==null?null:+p._a.toFixed(3)})),
      puffs:alive.filter(p=>p.age>=0&&/^stink-puff/.test(p.k||'')).map(p=>({x:p.x,y:p.y,a:p._a})),played:Object.assign({},stats.played),log:stats.log.slice(),celebrated:stats.celebrated.slice(),stormed:stats.stormed.slice(),sounds:stats.sounds.slice(),particles:live,aim:aim?{stage:aim.stage,uid:aim.uid}:null,aimRing:aim&&aim.uid?aimRing:null,reticles:reticles.slice(),chase:alive.filter(p=>p.chase&&p.age>=0).map(p=>({x:p.x,y:p.y})),shakes:stats.shakes,
      gold:alive.filter(p=>p.trace==='gold'&&p.age>=0&&p._a>0).map(p=>({x:p.x,y:p.y,k:p._k==null?null:+p._k.toFixed(3)})),moving:alive.filter(p=>p.age>=0&&(p.vx||p.vy||p.ax||p.ay||p.path||p.tick||p.vr)).length,lifeMax:Math.max(0,...alive.filter(p=>!p.hold).map(p=>p.life||0)),movingKinds:alive.filter(p=>p.age>=0&&(p.vx||p.vy||p.ax||p.ay||p.path||p.tick||p.vr)).map(p=>(p.k||'draw')+(p.fx?'@'+p.fx.kind:'')),stars:alive.filter(p=>/^applause-star/.test(p.k||'')).length,statuses:statusDraws,drawn:stats.drawn,peak:stats.peak,refused:stats.refused,
      decals:decals.map(l=>l.filter(p=>!p.dead&&p.age<p.life).length),perEffectPeak:Math.max(0,...[...effectCounts.values()].map(c=>c.peak)),frames:stats.frames,halved:stats.halved,calm:stats.calm,clock:+T.toFixed(3),error:stats.error||null,
      

      curtain:{covers:covers.map(c=>({i:c.i,k:+c.k.toFixed(3)})),shut:shut.slice(),curtained:stats.curtained,wiped:stats.wiped},
      
      looks:{on:tlOk===true,told:stats.tlTold||0,refused:stats.tlRefused||0,figs:stats.tlFigs||0,miss:stats.tlMiss||0,carried:stats.tlCarried||0},
      amp:ampBeads.map(l=>({from:l.from,to:l.to,a:l.a,b:l.b,pts:l.pts})),missing:[...missing].sort(),rm,canvas:cv.isConnected?{w:FW,h:FH,dpr:DPR,visible:lit,box:[BX,BY,cv.width,cv.height],grid:[FL,FT,W,H]}:null,
      


      classic:[...CT.values()].map(q=>({id:q.id,caster:q.caster,stage:q.stage,hit:q.hitT!=null,t:q.t==null?null:+q.t.toFixed(3),rect:q.rect?q.rect.map(v=>+v.toFixed(1)):null,way:q.way||null,koTo:q.koTo==null?null:q.koTo,punch:q.punch==null?null:q.punch,ko:!!q.ko,
        aim:q.aimGeo&&q.aimGeo.uid!=null?String(q.aimGeo.uid):q.aimUid!=null?String(q.aimUid):null,sendTo:q.sendTo==null?null:q.sendTo,
        

        at:q.aimAt?{uid:q.aimAt.uid,x:+q.aimAt.x.toFixed(1),y:+q.aimAt.y.toFixed(1),s:+q.aimAt.s.toFixed(1)}:null,
        hold:q.hold?+q.hold.toFixed(3):0,gone:q.bodiesGoneT!=null&&q.hitT!=null?+(q.bodiesGoneT-q.hitT).toFixed(3):null})),
      under:UV&&UV.isConnected?{lit:uLit,scene:uScene,w:UV.width,h:UV.height,left:UV.style.left,top:UV.style.top,floor:uFloor.map(q=>({k:q.p.k,x:+q.X.toFixed(1),y:+q.Y.toFixed(1),w:q.p.w,a:+q.a.toFixed(3)})),kept:stats.floorKept}:null,
      

      mid:MV&&MV.isConnected?{lit:mLit,scene:mScene,w:MV.width,h:MV.height,left:MV.style.left,top:MV.style.top,after:!!(MV.previousElementSibling&&MV.previousElementSibling.classList.contains('pk-fig')),held:mHeld.map(q=>({k:q.p.k,x:+q.X.toFixed(1),y:+q.Y.toFixed(1),w:q.p.w,a:+q.a.toFixed(3)})),kept:mKept}:null,casts:casts.size,born:born.slice(),ready:usable(page),bitmap:usable(page)&&typeof ImageBitmap==='function'&&page.img instanceof ImageBitmap,
      


      arm:armPic?(usable(armPic)?'ready':armPic.failed?'failed':'asked'):null,
      kraken:alive.filter(p=>p.kraken&&p.age>=0&&p.arm!==undefined).map(p=>{const A=p.arm;if(!A)return {painted:false,tip:{x:p.kraken.x,y:p.kraken.y}};const pts=[];for(let s=0;s<=A.len;s+=4){const q=A.line.at(s);pts.push([+q.x.toFixed(1),+q.y.toFixed(1)]);}
        return {painted:true,env:p.uFix!==undefined?+rmEnv(p).toFixed(3):1,slices:A.n,len:+A.len.toFixed(1),run:+A.run.toFixed(1),segs:A.segs,coil:+A.coil.toFixed(3),top:[+A.top.x.toFixed(1),+A.top.y.toFixed(1)],tip:{x:p.kraken.x,y:p.kraken.y},pts};})};},
    canvas:cv
  });
}






























const END_FALL=2.1,END_SHUT=2.6,END_OPEN=2.85;
function endShow(opts){
  const o=opts||{},host=o.root;if(!host||!host.appendChild)return {destroy(){}};
  const art=typeof o.art==='function'?o.art:DEFAULT_ART,rm=!!o.rm,result=o.result==='win'||o.result==='loss'||o.result==='draw'?o.result:'draw';
  const doc=host.ownerDocument||document,win=doc.defaultView||globalThis;
  const page=picture(art(ATLAS_PAGE)),sheet=picture(art(SHEET6.src));
  const cv=doc.createElement('canvas');cv.className='pfx-end';cv.setAttribute('aria-hidden','true');cv.setAttribute('data-end',result);
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:'+(Number.isInteger(o.z)?o.z:60)+';';
  const w=host.clientWidth||390,h=host.clientHeight||844,full=Math.min(BUDGET.dpr,Number(win.devicePixelRatio)||1);
  const dpr=Number.isFinite(o.boardDpr)&&o.boardDpr>0?Math.min(full,o.boardDpr):full;
  cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
  
  const sx=dpr<full?cv.width/w:dpr,sy=dpr<full?cv.height/h:dpr;
  

  let c;
  try{c=cv.getContext('2d');}catch(_){return null;}
  if(!c)return null;
  host.appendChild(cv);
  

  const curtain=result!=='win'||o.closes===true,shutAt=rm?0:END_SHUT,P=[];
  const c0=curtain&&result==='win'&&!rm?END_OPEN:0,life=rm?.6:result==='win'?c0+4.3:curtain?END_OPEN+.75:4.3,openAt=rm?life-.75:END_OPEN;
  
  let shut=false,t0=performance.now();
  const S6=(k,x,y,s)=>{const i=SHEET6.names.indexOf(k);if(i>=0&&usable(sheet))c.drawImage(sheet.img,i*SHEET6.pitch,0,SHEET6.size,SHEET6.size,x-s/2,y-s/2,s,s);};
  const glow=(x,y,s,col,a)=>{const f=FRAMES['fx-glow'];if(!f||!usable(page))return;c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';c.drawImage(page.img,f[1],f[2],f[3],f[4],x-s/2,y-s/2,s,s);c.restore();void col;};
  const halfShow=result==='draw',flip=!!o.flip;
  

  const openX=halfShow?(flip?w/2:0):0,openW=halfShow?w/2:w;
  


  let cx=halfShow?openX+openW/2:w/2,cy=halfShow?h*.25:h*.42,placed=false;
  

  const place=()=>{placed=true;let A=o.anchor;if(typeof A==='function'){try{A=A();}catch(_){A=null;}}A=A||{};
    cx=halfShow?openX+openW/2:Number.isFinite(A.x)?A.x:w/2;cy=Number.isFinite(A.y)?A.y:halfShow?h*.25:h*.42;for(const p of P){p.x=cx;p.y=cy;}};
  if(!rm&&result!=='loss')for(let k=0;k<(halfShow?20:56);k++){const a=R(0,TAU),v=R(160,320);P.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,k:pick(['confetti-a','confetti-b','confetti-c']),s:R(9,15),d:1+R(0,.08)});}
  if(typeof o.anchor!=='function')place();
  
  const BURSTS=[];if(!rm&&result!=='loss')for(let k=0;k<(halfShow?4:10);k++){const n=16,a0=R(0,TAU);BURSTS.push({t0:1+k*.22,x:(halfShow?(flip?R(.58,.92):R(.08,.42)):R(.12,.88))*w,y:(k%3===0?R(.1,.25):R(.25,.7))*h,sp:[...Array(n)].map((_,m)=>({a:a0+m/n*TAU,v:R(90,150)}))});}
  const spark=(x,y,s,a)=>{const f=FRAMES['fx-sparkle-gold'];if(!f||!usable(page)||a<=0)return;c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';c.drawImage(page.img,f[1],f[2],f[3],f[4],x-s/2,y-s/2,s,s*f[4]/f[3]);c.restore();};
  






  let cur=null;const blue=result==='win';
  if(curtain&&typeof o.curtain==='function'){try{cur=o.curtain(result==='draw'?w/2:w,h,dpr,{side:blue?'you':'rival',s:w/390,fold:40,vh:62,hem:5});}catch(_){cur=null;}}
  let raf=0,dead=false,lastT=0;
  

  const frame=now=>{
    let t=(now-t0)/1000;
    if(curtain&&!shut&&t>shutAt){t0=now-shutAt*1000;t=shutAt;}
    c.setTransform(sx,0,0,sy,0,0);c.globalAlpha=1;c.clearRect(0,0,w,h);
    
    if(curtain&&(rm||t<openAt+.65)){
      


      const half=result==='draw',x0=half&&!flip?w/2:0,ww=half?w/2:w,fall=END_FALL,rise=openAt;
      
      const k=rm?1:t<fall?Math.min(1.02,EZ.in(t/fall)*1.02):t<rise?1+Math.sin(Math.min(1,(t-fall)/.5)*PI)*-.012:1-EZ.in(Math.min(1,(t-rise)/.62));
      c.globalAlpha=rm?.6:.6*Math.min(1,t/.6)*(t>rise?Math.max(0,1-(t-rise)/.6):1);c.fillStyle='#05020c';c.fillRect(x0,0,ww,h);c.globalAlpha=1;
      const foot=k*h,hh=cur?cur.hemH:6;
      if(foot>1){
        if(cur){const cut=Math.min(h,foot-hh*.5);if(cut>0)c.drawImage(cur.cloth,0,0,cur.cloth.width,cut*cur.cloth.height/h,x0,0,ww,cut);c.drawImage(cur.hem,x0,foot-hh,ww,hh);}
        else{c.fillStyle=blue?'#0e348a':'#7a0c24';c.fillRect(x0,0,ww,foot);}
        
        const sh=c.createLinearGradient(0,0,0,Math.max(1,foot));sh.addColorStop(0,'rgba(20,0,10,.55)');sh.addColorStop(.25,'rgba(20,0,10,0)');sh.addColorStop(1,'rgba(40,0,15,.22)');
        c.fillStyle=sh;c.fillRect(x0,0,ww,Math.max(0,foot-hh*.35));
        if(foot<h){const g=c.createLinearGradient(0,foot,0,foot+26);g.addColorStop(0,'rgba(5,2,12,.55)');g.addColorStop(1,'rgba(5,2,12,0)');c.fillStyle=g;c.fillRect(x0,foot,ww,26);}}
      if(cur){const th=cur.topH,u=rm?1:EZ.out(Math.min(1,t/.45)),a=rm?1:t>rise+.4?Math.max(0,1-(t-rise-.4)/.22):1;
        c.save();c.globalAlpha=a;c.beginPath();c.rect(x0,0,ww,th*u);c.clip();c.drawImage(cur.top,x0,0,ww,th);c.restore();}
    }
    if(result!=='loss'&&t>=c0){
      if(!placed)place();
      
      c.save();if(halfShow){c.beginPath();c.rect(openX,0,openW,h);c.clip();}
      

      const tc=t-c0;
      for(const B of BURSTS){const u=tc-B.t0;if(u<0||u>1.3)continue;if(u<.45)glow(B.x,B.y,80*(1-u/.45)+20,'gold',.85*(1-u/.45));
        const e=(1-Math.exp(-1.7*u))/1.7;for(const q of B.sp)spark(B.x+Math.cos(q.a)*q.v*e,B.y+Math.sin(q.a)*q.v*e+35*u*u,13*(u<.15?.4+u*4:1-u*.5),u<.8?1:Math.max(0,1-(u-.8)/.5));}
      


      if(!rm){const step=Math.min(.1,Math.max(0,t-lastT)),drag=Math.pow(.985,step/.016);
        for(const p of P){const u=tc-p.d;if(u<0)continue;p.vy+=240*step;p.vx*=drag;p.vy*=drag;p.x+=p.vx*step;p.y+=p.vy*step;c.globalAlpha=Math.max(0,1-u/1.6);S6(p.k,p.x,p.y,p.s);}}
      c.restore();c.globalAlpha=1;}
    lastT=t;
    
    if(curtain&&!shut&&t>=shutAt){shut=true;try{o.closed?.();}catch(_){}}
    return t;
  };
  


  const pace=paceClock();
  const tick=()=>{if(dead)return;const now=performance.now(),vs=typeof o.vsync==='function'?Number(o.vsync())||0:0,per=typeof o.pace==='function'?Number(o.pace())||0:0;
    if(!paceStep(pace,now,vs,per)){raf=win.requestAnimationFrame(tick);return;}
    const t=frame(now);if(t<life)raf=win.requestAnimationFrame(tick);else destroy();};
  
  const shutNow=()=>{if(dead||!curtain||shut)return;const now=performance.now();if((now-t0)/1000<shutAt)t0=now-shutAt*1000;frame(now);};
  function destroy(){if(dead)return;dead=true;try{win.cancelAnimationFrame(raf);}catch(_){}try{cv.remove();}catch(_){}try{cv.width=0;cv.height=0;}catch(_){}}
  raf=win.requestAnimationFrame(tick);
  return {destroy,canvas:cv,shutAt:curtain?shutAt:null,openAt:curtain?openAt:null,life,shut:shutNow,endsIn:()=>t0+life*1000-performance.now()};
}

const ParkFx=Object.freeze({
  
  assetsFor(need){const art=need&&typeof need.art==='function'?need.art:DEFAULT_ART;return PICS.map(p=>art(p));},
  
  prepare(need){const art=need&&typeof need.art==='function'?need.art:DEFAULT_ART;return Promise.all(PICS.map(p=>picture(art(p)).ready)).then(list=>list.every(Boolean));},
  
  create(opts){if(!opts||!opts.board||!opts.board.appendChild)return Object.freeze({frame(){},destroy(){},busy(){return false;},stats(){return null;}});return makeView(opts);},
  
  endShow,
  BUDGET
});
return Object.freeze({ParkFx});
};
globalThis.__HYPE_RIVALS_ROUTE_PARKFX__ = "RIVALS_ROUTE_PARKFX_V96";
})();
/* RIVALS_ROUTE_PARKFX_V96 */
