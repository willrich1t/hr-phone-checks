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
    VF.validate(o);
    const panel=get('report');panel.replaceChildren();
    const {byMode,trials}=VF.summarize(o);
    const n=trials.length+(o.quality?1:0);
    get('returnPhone').textContent='Victory Forge 2× · '+n+' of 9 checks';
    get('resultTitle').textContent=n===9&&!o.e?'Done':n?'Partial results':'Check stopped';
    if(o.e)element(panel,'p',o.e,'warn');
    if(o.quality){
      const [count,pixels,different]=o.quality;
      element(panel,'p',different
        ? different.toLocaleString()+' pixels differed in the restored trophy. Keep the original artwork path.'
        : 'All '+count+' restored views match. Every one of the '+pixels.toLocaleString()+' pixels was checked.',
        'status '+(different?'warn':'good'));
    }
    const variants=Object.values(byMode);
    if(variants.length){
      element(panel,'h2','Playback at 2×');
      element(panel,'p','Average FPS and the slowest rolling second. Miss counts frames that needed a substitute trophy angle.','muted');
      const line=table(panel,['Version','FPS','Low','Miss']);
      for(const g of variants){
        const flagged=g.low<30||g.misses||g.name==='packed'&&o.quality?.[2]>0;
        line([VF.names[g.name],g.rate.toFixed(1),g.low,g.name==='base'?'—':g.misses],flagged?'warn':'good');
      }
      element(panel,'p','Browser animation counts on captured screens. A low below 30 or a substitute angle needs investigation. Android can display fewer frames.','muted');
      element(panel,'h2','Texture loading');
      element(panel,'p','Peak scene texture size, slowest setup and number of trophy uploads during playback.','muted');
      const load=table(panel,['Version','MiB','Prep ms','Uploads']);
      for(const g of variants)load([VF.names[g.name],g.peakMiB.toFixed(1),Math.round(g.load),g.uploads]);
      const more=element(panel,'details');
      element(more,'summary','Individual runs and long frames');
      element(more,'p','Frame intervals in milliseconds. P95 covers 95% of frame gaps. The last column counts gaps above 50 ms.');
      const rows=table(more,['Version','Low','P95','Max','>50']);
      for(const r of trials)rows([VF.names[r.mode],r.low,r.p95.toFixed(1),Math.round(r.max),r.over50]);
      if(o.draw.some(Boolean)){
        const cost=element(panel,'details');
        element(cost,'summary','Isolated drawing time');
        element(cost,'p','Median milliseconds per draw with forced readback, measured separately from playback. The original trophy angle is loaded first. This can hide stalls that occur in motion.');
        const row=table(cost,['Version','Base','Effect','Change']);
        o.draw.forEach((p,i)=>{
          if(!p)return;
          const [a,b,d]=p;
          row([VF.names[VF.modes[i+1]],a.toFixed(2),b.toFixed(2),d===null?'—':(d>0?'+':'')+d.toFixed(1)+'%']);
        });
      }
    }
    const [gpu,browser,model,,,,hz]=o.d;
    element(panel,'p',[model,browser,gpu,hz?hz+' Hz estimated':'',o.i+' interruptions',o.x].filter(Boolean).join(' · '),'muted');
  }
  return {render};
})();
