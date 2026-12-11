/* One synthetic park match, the same pixels for every renderer: the layers, sizes and kinds of drawing the live
   board has (lab layer dump, 11 Dec 2026), from the game's own art. Each layer gives a list of draws for time t. */
'use strict';
const SC={};
SC.W=innerWidth;SC.H=innerHeight;SC.dpr=devicePixelRatio||1;
SC.N=+(new URLSearchParams(location.search).get('n')||10);
const colX=c=>SC.W*(c*2+1)/6;
/* the live board's layers (box in CSS px; z as on the page) */
SC.layers=[
  {k:'ground',x:0,y:0,w:SC.W,h:SC.H,still:true,opaque:true},
  {k:'zone1',x:-0.5,y:95,w:SC.W+1,h:103},
  {k:'zone2',x:-0.5,y:300,w:SC.W+1,h:166},
  {k:'sky',x:0,y:-47,w:SC.W,h:118},
  {k:'front',x:0,y:SC.H-125,w:SC.W,h:125},
  {k:'tides',dom:true},
  {k:'floor',x:0,y:80,w:SC.W,h:664},
  {k:'pfxu',x:65,y:100,w:231,h:615},
  {k:'fig',x:0,y:0,w:SC.W,h:747},
  {k:'stages',dom:true},
  {k:'air0',x:4,y:100,w:112,h:613},
  {k:'air1',x:124,y:100,w:112,h:613},
  {k:'air2',x:244,y:100,w:112,h:613},
  {k:'pfxc',x:0,y:0,w:SC.W,h:SC.H},
];
const FIG_NAMES=Object.keys(window.FR);
async function bitmapOf(url){const b=await (await fetch(url)).blob();return createImageBitmap(b);}
function painted(w,h,paint){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);return createImageBitmap(c);}
SC.load=async()=>{
  const A={};
  const files=['screen-2x','live','bumper_boulevard-sky','bumper_boulevard-front',...FIG_NAMES];
  await Promise.all(files.map(async f=>{A[f]=await bitmapOf('assets/'+f+'.webp');}));
  A.soft=await painted(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=g;x.fillRect(0,0,w,h);});
  A.cloud=await painted(256,128,(x,w,h)=>{x.scale(1,.5);const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(10,0,30,.55)');g.addColorStop(1,'rgba(10,0,30,0)');x.fillStyle=g;x.fillRect(0,0,256,256);});
  A.shadow=await painted(64,16,(x,w,h)=>{x.scale(1,.25);const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);});
  A.spark=await painted(32,32,(x)=>{x.fillStyle='#fff8d0';x.beginPath();for(let i=0;i<8;i++){const r=i%2?4:16,a=i*Math.PI/4;x.lineTo(16+r*Math.cos(a),16+r*Math.sin(a));}x.fill();});
  A.dots=await painted(64,16,(x)=>{['#ff5a7a','#ffd34d','#5ad1ff','#9dff6a'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.arc(8+i*16,8,6,0,7);x.fill();});});
  A.tide=await painted(32,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(216,48,95,.55)');g.addColorStop(1,'rgba(216,48,95,0)');x.fillStyle=g;x.fillRect(0,0,w,h);});
  A.tideS=await painted(32,256,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);g.addColorStop(0,'rgba(36,131,214,.55)');g.addColorStop(1,'rgba(36,131,214,0)');x.fillStyle=g;x.fillRect(0,0,w,h);});
  SC.A=A;return A;
};
/* a draw: [img, sx,sy,sw,sh, dx,dy,dw,dh (CSS px in the layer's box), alpha, additive] */
const D=(img,sx,sy,sw,sh,dx,dy,dw,dh,a=1,add=false)=>[img,sx,sy,sw,sh,dx,dy,dw,dh,a,add];
const wave=(t,k,p)=>0.5+0.5*Math.sin(t*k+p);
SC.draws=(k,t)=>{
  const A=SC.A,L=[];const W=SC.W;
  switch(k){
  case 'ground':{const s=A['screen-2x'];const r=Math.max(W/s.width,SC.H/s.height);const w=s.width*r,h=s.height*r;L.push(D('screen-2x',0,0,s.width,s.height,(W-w)/2,(SC.H-h)/2,w,h));break;}
  case 'zone1':case 'zone2':{const z=k==='zone1'?0:1;for(let i=0;i<8;i++){const sx=(i%8)*256,sy=z*512+(i%2)*256;L.push(D('live',sx,sy,256,148,i*46-6,(i%2)*20+4,96,56,wave(t,3+i*.7,i+z),false));}break;}
  case 'sky':for(let i=0;i<6;i++){L.push(D('bumper_boulevard-sky',(i%3)*400,(i>>1)%2*500,400,400,((t*18+i*70)%(W+80))-40,8+(i%2)*14,90,90,wave(t,2,i)*.9,true));}break;
  case 'front':{for(let i=0;i<3;i++)L.push(D('bumper_boulevard-front',i*480,1200,480,600,i*120-10,10,140,110,wave(t,1.3,i)));for(let i=0;i<20;i++)L.push(D('dots',(i%4)*16,0,16,16,(i*41+t*25)%W,20+((i*29+t*12)%90),5,5,.8));break;}
  case 'floor':{for(let i=0;i<3;i++)L.push(D('cloud',0,0,256,128,((t*10+i*150)%(W+220))-110,120+i*170,220,110,1));for(let i=0;i<30;i++)L.push(D('dots',(i%4)*16,0,16,16,(i*53+t*14)%W,(i*97+t*9)%640,4,4,.6));break;}
  case 'pfxu':for(let i=0;i<2;i++){const s=0.7+0.3*wave(t,4,i);L.push(D('soft',0,0,128,128,40+i*90-30*s,220+i*150-30*s,120*s,120*s,.7,true));}break;
  case 'fig':for(let i=0;i<SC.N;i++){
      const name=FIG_NAMES[i%FIG_NAMES.length],F=window.FR[name],fr=F.frames[Math.floor(t*F.fps+i*3)%F.n];
      const c=i%3,row=Math.floor(i/3),X=colX(c)+((i*37)%30-15),Y=260+row*125+Math.sin(t*2+i)*3,s=72/F.standH;
      L.push(D('shadow',0,0,64,16,X-26,Y-6,52,13,1));
      L.push(D(name,fr[0],fr[1],fr[2],fr[3],X+fr[4]*s,Y+fr[5]*s,fr[2]*s,fr[3]*s,1));
    }break;
  case 'air0':case 'air1':case 'air2':{const j=+k[3];for(let i=0;i<4;i++)L.push(D('spark',0,0,32,32,10+((i*29+j*13+t*20)%90),40+((i*131+t*30*(1+j*.2))%540),14,14,wave(t,5,i+j)));break;}
  case 'pfxc':{for(let i=0;i<40;i++){const p=(t*0.6+i/40)%1;L.push(D('dots',(i%4)*16,0,16,16,colX(i%3)+Math.sin(i*7.1)*70*p,420-260*p+Math.sin(t*3+i)*6,6,6,1-p));}
    for(let i=0;i<2;i++){const s=0.6+0.4*wave(t,2.5,i*2);L.push(D('soft',0,0,128,128,colX(i*2)-90*s,300-90*s,180*s,180*s,.55,true));}break;}
  }
  return L;
};
/* the DOM parts both renderers share: the stages' frames (over the figures) */
SC.domStages=()=>{const b=document.getElementById('board');for(let c=0;c<3;c++){const d=document.createElement('div');d.className='stagebox';d.style.left=(c*120+4)+'px';d.style.width='112px';b.appendChild(d);}
  for(let c=0;c<3;c++){const m=document.createElement('div');m.className='meter';m.style.left=(c*120+18)+'px';m.innerHTML='<i></i>';document.body.appendChild(m);}};
/* the frame clock every renderer reads: frames drawn, their gaps, and how long the page's thread worked on each one
   (the game's own measure, Match.frameWorkAsk: a message posted from the animation frame arrives once the thread has
   done that frame's work, style, layout, paint and the hand-over to the compositor; a frame whose work took under half
   its gap was a frame the page was done with early, and waited on the screen, its compositor or the app around it) */
SC.stats={frames:0,start:0,gaps:[],works:[]};
SC.work={seq:0,at:0,work:-1,port:null};
try{const ch=new MessageChannel();ch.port1.onmessage=e=>{const W=SC.work;if(e.data===W.seq&&W.at>0&&W.work<0)W.work=Math.max(0,performance.now()-W.at);};SC.work.port=ch.port2;}catch(_){}
SC.tick=(now)=>{const S=SC.stats,W=SC.work;if(!S.start)S.start=now;
  if(S.last){const gap=now-S.last;S.gaps.push(gap);S.works.push(W.work>=0?Math.min(W.work,gap):-1);}
  S.last=now;S.frames++;W.work=-1;W.seq++;W.at=now;if(W.port)try{W.port.postMessage(W.seq);}catch(_){}
  if(S.frames%30===0){const g=S.gaps.slice(-60);const avg=g.reduce((a,b)=>a+b,0)/g.length;const st=document.getElementById('stat');if(st)st.textContent=(window.ARM_NAME||'')+' '+(1000/avg).toFixed(0)+' fps';}};
/* measure mode (the phone check): after WARM s, MEAS s of frames, the result sent to the page that holds this one:
   fps, the worst whole second, frames over 50 ms, the 95th percentile gap, early (the percent of frames the page was
   done with in under half their gap) and busy (the percent of the frames' time the page's thread was at work) */
(()=>{const q=new URLSearchParams(location.search).get('measure');if(!q)return;const [w,m]=q.split(',').map(Number);
  setTimeout(()=>{const S=SC.stats,g0=S.gaps.length,t0=performance.now();
    setTimeout(()=>{const g=S.gaps.slice(g0),k=S.works.slice(g0),ms=performance.now()-t0;const per=[];let acc=0,n=0;for(const d of g){acc+=d;n++;if(acc>=1000){per.push(n*1000/acc);acc=0;n=0;}}
      let kn=0,early=0,busy=0,span=0;for(let i=0;i<g.length;i++){if(k[i]<0)continue;kn++;busy+=k[i];span+=g[i];if(k[i]*2<g[i])early++;}
      const s=g.slice().sort((a,b)=>a-b);const r={arm:window.ARM_NAME||'?',fps:+(g.length*1000/ms).toFixed(1),worst:per.length?+Math.min(...per).toFixed(1):0,p95:+(s[Math.floor(s.length*.95)]||0).toFixed(1),long:g.filter(d=>d>50).length,
        early:kn?Math.round(early*100/kn):-1,busy:span>0?Math.round(busy*100/span):-1,vw:innerWidth,vh:innerHeight,got:window.__armGot||'',err:window.__armError||''};
      try{parent.postMessage({check:r},'*');}catch(_){}},m*1000);},w*1000);})();
window.SC=SC;
