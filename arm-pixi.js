/* ONE SURFACE: the same draws in one PixiJS v8 canvas (WebGL or WebGPU), batched sprites in one pass, each sheet one
   texture (a performer frame is a rectangle of its sheet: nothing cut), the tides drawn in it too; the stages' frames,
   meters, hand and top bar stay DOM over it. */
'use strict';
window.startArm=async(arm)=>{
  const want=arm==='pixi-webgpu'?'webgpu':'webgl';
  const A=await SC.load(),dpr=SC.dpr,board=document.getElementById('board'),P=window.PIXI;
  const app=new P.Application();
  await app.init({width:SC.W,height:SC.H,resolution:dpr,autoDensity:true,antialias:false,preference:want,background:0x000000,autoStart:false,sharedTicker:false,powerPreference:'low-power',hello:false});
  window.ARM_NAME='pixi-'+(app.renderer.type===0x2||app.renderer.name==='webgpu'?'webgpu':app.renderer.name||'?');
  window.__rendererName=app.renderer.name;
  /* a context that failed must never read as WebGL: PixiJS falls back to its canvas renderer without a word */
  if(want==='webgl'&&app.renderer.name!=='webgl'){const got=app.renderer.name||'nothing';try{app.destroy(true);}catch(_){}throw new Error('no WebGL here (PixiJS fell back to '+got+')');}
  window.__armGot=want==='webgl'?'WebGL '+(app.renderer.context&&app.renderer.context.webGLVersion||'?'):String(app.renderer.name);
  Object.assign(app.canvas.style,{position:'absolute',left:'0',top:'0',zIndex:'1',pointerEvents:'none',width:SC.W+'px',height:SC.H+'px'});
  board.appendChild(app.canvas);
  SC.domStages();
  const base={};for(const k of Object.keys(A))base[k]=new P.Texture({source:new P.ImageSource({resource:A[k]})});
  const subs=new Map();
  const sub=(img,sx,sy,sw,sh)=>{const k=img+'|'+sx+'|'+sy+'|'+sw+'|'+sh;let t=subs.get(k);if(!t){const b=base[img];t=new P.Texture({source:b.source,frame:new P.Rectangle(sx,sy,sw,sh)});subs.set(k,t);}return t;};
  const pools=[];
  for(const L of SC.layers){
    if(L.dom&&L.k==='stages')continue;
    const c=new P.Container();app.stage.addChild(c);
    if(L.k==='tides'){const T=[];for(let i=0;i<12;i++){const s=new P.Sprite(base[i%2?'tideS':'tide']);s.x=Math.floor(i/4)*120+10+(i%4)*24;s.width=46;s.height=300;c.addChild(s);T.push({s,per:3+i*.37});}pools.push({L,c,tides:T});continue;}
    pools.push({L,c,sprites:[]});
  }
  const paint=(o,t)=>{
    if(o.tides){for(const {s,per} of o.tides){const p=(t%per)/per,e=0.5-0.5*Math.cos(p*2*Math.PI);s.y=140+300*(-0.2+0.6*e);}return;}
    const L=o.L,dr=SC.draws(L.k,t),sp=o.sprites;
    if(L.still&&o.done)return;o.done=true;
    while(sp.length<dr.length){const s=new P.Sprite();o.c.addChild(s);sp.push(s);}
    for(let i=0;i<sp.length;i++){
      const s=sp[i],d=dr[i];
      if(!d){s.visible=false;continue;}
      const [img,sx,sy,sw,sh,dx,dy,dw,dh,a,ad]=d;
      s.visible=true;s.texture=sub(img,sx,sy,sw,sh);
      s.x=L.x+dx;s.y=L.y+dy;s.width=dw;s.height=dh;s.alpha=a;s.blendMode=ad?'add':'normal';
    }
  };
  const frame=now=>{SC.tick(now);const t=now/1000;for(const o of pools)paint(o,t);app.render();requestAnimationFrame(frame);};
  requestAnimationFrame(frame);
  window.__armInfo={renderer:app.renderer.name,canvases:1,canvasMpx:app.canvas.width*app.canvas.height/1e6,textures:Object.keys(base).length,textureMB:Object.values(A).reduce((s,b)=>s+b.width*b.height*4,0)/1e6};
};
