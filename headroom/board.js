/* The headroom demo's board: the renderer lab's twin of the park board (tools/perf/renderer-lab/check/scene.js and
   arm-pixi.js, 11 Dec 2026) drawn on the game's own trimmed engine (HypeRivalsPixi) instead of the full PixiJS: the
   same layers, sizes and kinds of drawing as the live board, from the game's own art, in one WebGL scene. It is a
   stand-in for the board, not today's look: the demo's building blocks are drawn over it.
   HRBoard.start(P, renderer, stage, base) -> {paint(t), fig(i) -> {x, y, h}, col(c) -> x, W, H, N} */
'use strict';
window.HRBoard=(()=>{
  const wave=(t,k,p)=>0.5+0.5*Math.sin(t*k+p);
  async function bitmapOf(url){const b=await (await fetch(url)).blob();return createImageBitmap(b);}
  function painted(w,h,paint){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);return createImageBitmap(c);}
  async function load(base,names){
    const A={};
    const files=['screen-2x','live','bumper_boulevard-sky','bumper_boulevard-front',...names];
    await Promise.all(files.map(async f=>{A[f]=await bitmapOf(base+f+'.webp');}));
    A.soft=await painted(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=g;x.fillRect(0,0,w,h);});
    A.cloud=await painted(256,128,(x)=>{x.scale(1,.5);const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(10,0,30,.55)');g.addColorStop(1,'rgba(10,0,30,0)');x.fillStyle=g;x.fillRect(0,0,256,256);});
    A.shadow=await painted(64,16,(x)=>{x.scale(1,.25);const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);});
    A.spark=await painted(32,32,(x)=>{x.fillStyle='#fff8d0';x.beginPath();for(let i=0;i<8;i++){const r=i%2?4:16,a=i*Math.PI/4;x.lineTo(16+r*Math.cos(a),16+r*Math.sin(a));}x.fill();});
    A.dots=await painted(64,16,(x)=>{['#ff5a7a','#ffd34d','#5ad1ff','#9dff6a'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.arc(8+i*16,8,6,0,7);x.fill();});});
    A.tide=await painted(32,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(216,48,95,.55)');g.addColorStop(1,'rgba(216,48,95,0)');x.fillStyle=g;x.fillRect(0,0,w,h);});
    A.tideS=await painted(32,256,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);g.addColorStop(0,'rgba(36,131,214,.55)');g.addColorStop(1,'rgba(36,131,214,0)');x.fillStyle=g;x.fillRect(0,0,w,h);});
    return A;
  }
  async function start(P,renderer,stage,base,n){
    const FR=window.FR,NAMES=Object.keys(FR),N=n||10;
    const W=renderer.screen.width,H=renderer.screen.height;
    const colX=c=>W*(c*2+1)/6;
    const layers=[
      {k:'ground',x:0,y:0,still:true},{k:'zone1',x:-0.5,y:95},{k:'zone2',x:-0.5,y:300},{k:'sky',x:0,y:-47},
      {k:'front',x:0,y:H-125},{k:'tides'},{k:'floor',x:0,y:80},{k:'pfxu',x:65,y:100},{k:'fig',x:0,y:0},
      {k:'air0',x:4,y:100},{k:'air1',x:124,y:100},{k:'air2',x:244,y:100},{k:'pfxc',x:0,y:0},
    ];
    const A=await load(base,NAMES);
    const tex={};for(const k of Object.keys(A))tex[k]=new P.Texture({source:new P.ImageSource({resource:A[k]})});
    const subs=new Map();
    const sub=(img,sx,sy,sw,sh)=>{const k=img+'|'+sx+'|'+sy+'|'+sw+'|'+sh;let t=subs.get(k);if(!t){t=new P.Texture({source:tex[img].source,frame:new P.Rectangle(sx,sy,sw,sh)});subs.set(k,t);}return t;};
    const figY=i=>260+Math.floor(i/3)*125;
    const figX=i=>colX(i%3)+((i*37)%30-15);
    const draws=(k,t)=>{
      const L=[];const D=(img,sx,sy,sw,sh,dx,dy,dw,dh,a=1,add=false)=>L.push([img,sx,sy,sw,sh,dx,dy,dw,dh,a,add]);
      switch(k){
      case 'ground':{const s=A['screen-2x'];const r=Math.max(W/s.width,H/s.height);const w=s.width*r,h=s.height*r;D('screen-2x',0,0,s.width,s.height,(W-w)/2,(H-h)/2,w,h);break;}
      case 'zone1':case 'zone2':{const z=k==='zone1'?0:1;for(let i=0;i<8;i++)D('live',(i%8)*256,z*512+(i%2)*256,256,148,i*46-6,(i%2)*20+4,96,56,wave(t,3+i*.7,i+z));break;}
      case 'sky':for(let i=0;i<6;i++)D('bumper_boulevard-sky',(i%3)*400,(i>>1)%2*500,400,400,((t*18+i*70)%(W+80))-40,8+(i%2)*14,90,90,wave(t,2,i)*.9,true);break;
      case 'front':{for(let i=0;i<3;i++)D('bumper_boulevard-front',i*480,1200,480,600,i*120-10,10,140,110,wave(t,1.3,i));for(let i=0;i<20;i++)D('dots',(i%4)*16,0,16,16,(i*41+t*25)%W,20+((i*29+t*12)%90),5,5,.8);break;}
      case 'floor':{for(let i=0;i<3;i++)D('cloud',0,0,256,128,((t*10+i*150)%(W+220))-110,120+i*170,220,110,1);for(let i=0;i<30;i++)D('dots',(i%4)*16,0,16,16,(i*53+t*14)%W,(i*97+t*9)%640,4,4,.6);break;}
      case 'pfxu':for(let i=0;i<2;i++){const s=0.7+0.3*wave(t,4,i);D('soft',0,0,128,128,40+i*90-30*s,220+i*150-30*s,120*s,120*s,.7,true);}break;
      case 'fig':for(let i=0;i<N;i++){
          const name=NAMES[i%NAMES.length],F=FR[name],fr=F.frames[(Math.floor(Math.max(0,t)*F.fps)+i*3)%F.n];
          const X=figX(i),Y=figY(i)+Math.sin(t*2+i)*3,s=72/F.standH;
          D('shadow',0,0,64,16,X-26,Y-6,52,13,1);
          D(name,fr[0],fr[1],fr[2],fr[3],X+fr[4]*s,Y+fr[5]*s,fr[2]*s,fr[3]*s,1);
        }break;
      case 'air0':case 'air1':case 'air2':{const j=+k[3];for(let i=0;i<4;i++)D('spark',0,0,32,32,10+((i*29+j*13+t*20)%90),40+((i*131+t*30*(1+j*.2))%540),14,14,wave(t,5,i+j));break;}
      case 'pfxc':{for(let i=0;i<40;i++){const p=(t*0.6+i/40)%1;D('dots',(i%4)*16,0,16,16,colX(i%3)+Math.sin(i*7.1)*70*p,420-260*p+Math.sin(t*3+i)*6,6,6,1-p);}
        for(let i=0;i<2;i++){const s=0.6+0.4*wave(t,2.5,i*2);D('soft',0,0,128,128,colX(i*2)-90*s,300-90*s,180*s,180*s,.55,true);}break;}
      }
      return L;
    };
    const pools=[];
    for(const L of layers){
      const c=new P.Container();stage.addChild(c);
      if(L.k==='tides'){const T=[];for(let i=0;i<12;i++){const s=new P.Sprite(tex[i%2?'tideS':'tide']);s.x=Math.floor(i/4)*(W/3)+10+(i%4)*24;s.width=46;s.height=300;c.addChild(s);T.push({s,per:3+i*.37});}pools.push({L,c,tides:T});continue;}
      pools.push({L,c,sprites:[]});
    }
    const paint=t=>{
      for(const o of pools){
        if(o.tides){for(const {s,per} of o.tides){const p=(t%per)/per,e=0.5-0.5*Math.cos(p*2*Math.PI);s.y=140+300*(-0.2+0.6*e);}continue;}
        const L=o.L;if(L.still&&o.done)continue;o.done=true;
        const dr=draws(L.k,t),sp=o.sprites;
        while(sp.length<dr.length){const s=new P.Sprite();o.c.addChild(s);sp.push(s);}
        for(let i=0;i<sp.length;i++){
          const s=sp[i],d=dr[i];
          if(!d){s.visible=false;continue;}
          const [img,sx,sy,sw,sh,dx,dy,dw,dh,a,ad]=d;
          s.visible=true;s.texture=sub(img,sx,sy,sw,sh);
          s.x=L.x+dx;s.y=L.y+dy;s.width=dw;s.height=dh;s.alpha=a;s.blendMode=ad?'add':'normal';
        }
      }
    };
    return {paint,W,H,N,col:colX,fig:i=>({x:figX(i),y:figY(i),h:72}),textureMB:Object.values(A).reduce((s,b)=>s+b.width*b.height*4,0)/1e6};
  }
  return {start};
})();
