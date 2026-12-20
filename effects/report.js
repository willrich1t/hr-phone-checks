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
      const missed=o.R.reduce((a,r)=>a+r[4],0);
      if(missed)element(panel,'p','Victory Forge used a nearby trophy angle on '+missed+' frames. Inspect the full report.','warn');
      element(panel,'h2','Playback');
      element(panel,'p','Average frames per second for the screen alone and with the effect. Low is the slowest rolling second across both effect runs.','muted');
      for(const scale of [1,2]){
        const list=o.R.filter(row=>row[1]===scale).sort((a,b)=>a[0]-b[0]);
        if(!list.length)continue;
        element(panel,'h3',scale+'×  ·  '+390*scale+' × '+844*scale);
        const row=table(panel,['Scene','Base','Effect','Low']);
        for(const [id,,a,b,miss] of list){
          row([FX.labels[id],a[0].toFixed(1),b[0].toFixed(1),b[1]],b[1]<30||miss?'warn':'good');
        }
      }
      element(panel,'p','These counts estimate browser frame delivery from animation callbacks. Android can display fewer frames. A low of 30 or more is encouraging, but does not certify a live match.','muted');
      const cost=element(panel,'details');
      element(cost,'summary','Drawing time and overhead');
      element(cost,'p','Median milliseconds per draw, including a forced one-pixel readback. Small differences may be noise. The comparison uses captured game screens and excludes the rest of the live game.');
      const line=table(cost,['Scene','Base','Effect','Change']);
      for(const [id,scale,a,b,,,delta] of o.R){
        line([FX.labels[id]+' '+scale+'×',a[5].toFixed(2),b[5].toFixed(2),
          delta===null?'—':(delta>0?'+':'')+delta.toFixed(1)+'%'],delta===null||delta>=5?'warn':'good');
      }
      const slow=element(panel,'details');
      element(slow,'summary','Longest frames and skipped views');
      element(slow,'p','Effect frame gaps in milliseconds. P95 covers 95% of intervals. Miss counts unavailable trophy angles.');
      const line2=table(slow,['Scene','P95','Max','>50','Miss']);
      for(const [id,scale,,b,miss] of o.R)line2([FX.labels[id]+' '+scale+'×',b[2].toFixed(1),b[3].toFixed(0),b[4],miss]);
    }
    const [gpu,browser,page,,hz,,,model]=o.d;
    element(panel,'p',[model,browser,gpu,page.join(' × '),hz?hz+' Hz estimated':'',o.i+' interruptions',o.x].filter(Boolean).join(' · '),'muted');
  }
  return {render};
})();
