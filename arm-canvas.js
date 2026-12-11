/* TODAY'S WAY: a Canvas 2D canvas a layer (the live board's 11 drawing layers), each one that changes cleared whole and
   drawn again every frame ("whole or nothing"), pictures as ImageBitmaps, performers' frames cut ahead into their own
   ImageBitmaps at the screen's size (the board's frame copies), the tides as DOM layers moved by the compositor. */
'use strict';
window.startArm=async(arm)=>{
  window.ARM_NAME='canvas2d';
  const A=await SC.load(),dpr=SC.dpr,board=document.getElementById('board');
  /* the frame copies: every performer frame cut to its drawn size, once */
  const CUT=new Map();
  for(const name of Object.keys(window.FR)){const F=window.FR[name],s=72/F.standH;
    for(const fr of F.frames){const k=name+'|'+fr[0]+'|'+fr[1];if(CUT.has(k))continue;
      CUT.set(k,await createImageBitmap(A[name],fr[0],fr[1],fr[2],fr[3],{resizeWidth:Math.max(1,Math.round(fr[2]*s*dpr)),resizeHeight:Math.max(1,Math.round(fr[3]*s*dpr)),resizeQuality:'high'}));}}
  const layers=[];let z=0;
  for(const L of SC.layers){
    z++;
    if(L.dom){
      if(L.k==='tides'){for(let i=0;i<12;i++){const d=document.createElement('div');d.className='tide '+(i%2?'s':'r');d.style.left=(Math.floor(i/4)*120+10+(i%4)*24)+'px';d.style.zIndex=z;d.style.animation='glide '+(3+i*.37).toFixed(2)+'s ease-in-out infinite';board.appendChild(d);}}
      else SC.domStages();
      continue;
    }
    const c=document.createElement('canvas');c.className='lc';c.dataset.k=L.k;
    c.width=Math.round(L.w*dpr);c.height=Math.round(L.h*dpr);
    c.style.cssText='position:absolute;left:'+L.x+'px;top:'+L.y+'px;width:'+L.w+'px;height:'+L.h+'px;z-index:'+z+';pointer-events:none';
    board.appendChild(c);
    layers.push({L,c,x:c.getContext('2d',L.opaque?{alpha:false}:undefined),drawn:false});
  }
  const paint=(o,t)=>{
    const {x,L}=o;
    if(L.still&&o.drawn)return;
    o.drawn=true;
    x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
    if(!L.opaque)x.clearRect(0,0,o.c.width,o.c.height);
    let add=false;
    for(const d of SC.draws(L.k,t)){
      const [img,sx,sy,sw,sh,dx,dy,dw,dh,a,ad]=d;
      if(ad!==add){add=ad;x.globalCompositeOperation=ad?'lighter':'source-over';}
      x.globalAlpha=a;
      const cut=L.k==='fig'?CUT.get(img+'|'+sx+'|'+sy):null;
      if(cut)x.drawImage(cut,Math.round(dx*dpr),Math.round(dy*dpr));
      else x.drawImage(A[img],sx,sy,sw,sh,dx*dpr,dy*dpr,dw*dpr,dh*dpr);
    }
  };
  const frame=now=>{SC.tick(now);const t=now/1000;for(const o of layers)paint(o,t);requestAnimationFrame(frame);};
  requestAnimationFrame(frame);
  window.__armInfo={canvases:layers.length,canvasMpx:layers.reduce((s,o)=>s+o.c.width*o.c.height,0)/1e6,cuts:CUT.size,cutMB:[...CUT.values()].reduce((s,b)=>s+b.width*b.height*4,0)/1e6};
};
