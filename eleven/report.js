'use strict';
const Results = (()=>{
  const get=id=>document.getElementById(id);
  function element(parent,tag,value,style=''){
    const child=document.createElement(tag);
    child.className=style;
    if(value!=null)child.textContent=value;
    parent.appendChild(child);
    return child;
  }
  function table(parent,columns){
    const t=element(element(parent,'div',null,'tablebox'),'table');
    const headers=element(element(t,'thead'),'tr');
    for(const c of columns)element(headers,'th',c);
    const body=element(t,'tbody');
    return (items,style='')=>{
      const row=element(body,'tr');
      items.forEach((n,i)=>element(row,'td',n,i===items.length-1?style:''));
    };
  }
  function render(o){
    const panel=get('report');
    panel.replaceChildren();
    const n=o.R.length;
    const done=n===FX.plan.length&&!o.e;
    get('resultTitle').textContent=done?'Done':n?'Partial results':'Check stopped';
    get('returnPhone').textContent=FX.devices[o.ph]+' · '+n+' of '+FX.plan.length+' checks';
    if(o.e)element(panel,'p',o.e,'warn');
    if(n){
      const different=o.R.filter(r=>r[6].some(v=>v>0));
      const pass=r=>r[3][13]===1&&r[10]>0&&r[6].every(p=>p===0);
      const hit=o.R.filter(pass).length;
      element(panel,'h2','60 FPS check');
      element(panel,'p',hit+' of '+n+' effects sustained 60 FPS in both runs, with antialiasing and matching sample images.',hit===n?'good':'warn');
      if(o.R.some(r=>!r[10]))element(panel,'p','The browser did not provide multisample antialiasing. Full image quality is unconfirmed.','warn');
      if(different.length)element(panel,'p','Different pixels found in '+different.map(r=>FX.labels[r[0]]).join(', ')+'. Keep the JSON for diagnosis.','warn');
      const row=table(panel,['Scene','Plain','New','Low']);
      const fmt=x=>x.toFixed(2);
      for(const r of o.R){
        row([FX.labels[r[0]],fmt(r[1][0]),fmt(r[3][0]),r[3][1]],pass(r)?'good':'warn');
      }
      element(panel,'p','Low is the fewest frames in any full rolling second. Counts come from browser animation callbacks. A 60 Hz phone may land just below 60 FPS even on a still screen.','muted');
      const speed=element(panel,'details');
      element(speed,'summary','Playback and long frames');
      element(speed,'p','Original and new FPS. P95 and worst show frame gaps in milliseconds on the optimized version.');
      const play=table(speed,['Scene','Original','New','P95','Worst']);
      for(const [id,,b,c]of o.R)play([FX.labels[id],fmt(b[0]),fmt(c[0]),c[2],c[3]],c[3]>25?'warn':'');
      const more=table(speed,['Scene','Normal','Touch','>25 ms','>50 ms']);
      for(const [id,,,c] of o.R)more([FX.labels[id],fmt(c[8]),fmt(c[9]),c[4],c[5]]);
      const draws=element(panel,'details');
      element(draws,'summary','Drawing time and cost');
      element(draws,'p','Medians in milliseconds. Change compares the optimized draw with the original effect. These separate samples include a one-pixel graphics readback.');
      const line=table(draws,['Scene','Plain','Original','New','Change']);
      const pct=x=>x===null?'—':(x>0?'+':'')+x.toFixed(1)+'%';
      for(const [id,a,b,c,q]of o.R)line([FX.labels[id],fmt(a[6]),fmt(b[6]),fmt(c[6]),pct(q)],q!==null&&q<=0?'good':'');
      element(draws,'p','Overhead compares each new effect with the plain screen. One draw takes about 16.67 ms at 60 FPS. A synchronized probe is a different workload from normal playback.');
      const cost=table(draws,['Scene','Overhead','New P95','Submit P95']);
      for(const [id,,,c,,delta]of o.R)cost([FX.labels[id],pct(delta),fmt(c[7]),fmt(c[12])]);
      const pixels=element(panel,'details');
      element(pixels,'summary','Image comparison and setup');
      element(pixels,'p','Four full 780 × 1,688 frames per scene are compared on this phone. Changes counts pixels that differ. Prep measures picture upload and background preparation in milliseconds.');
      const p=table(pixels,['Scene','Changes','Prep','MSAA','Textures']);
      for(const [id,,,c,,,diff,,prep,,aa] of o.R){
        const mismatch=diff.reduce((a,b)=>a+b,0);
        p([FX.labels[id],mismatch,Math.round(prep),aa+'×',c[14]+' MiB'],mismatch||!aa?'warn':'');
      }
      element(panel,'p','This preview uses captured screens. The live game and Android display pipeline still need separate verification.','muted');
    }
    const [gpu,browser,page,,hz,,,model]=o.d;
    element(panel,'p',[model,browser,gpu,page.join(' × '),hz?hz+' Hz estimated':'',o.i+' interruptions',o.x].filter(Boolean).join(' · '),'muted');
  }
  return {render};
})();
