









(function(){
'use strict';
const modules=globalThis.__HYPE_RIVALS_ROUTE_MODULES__||(globalThis.__HYPE_RIVALS_ROUTE_MODULES__={});
modules.training=function install(app){
const {L,RivalsAPI,Runtime,activeLocale,backHead,el,esc,onboardingStepMap,svg,tutorialCatalog}=app;
function tutorialProgress(){const steps=onboardingStepMap(),list=tutorialCatalog();return{list,done:list.filter(t=>steps.get(t.step_id||t.stepId)?.completed),steps};}












const screen = { async render(){
  await RivalsAPI.getOnboarding();const progress=tutorialProgress(),drills=progress.list.filter(t=>t.kind==='drill');
  


  const lessons=progress.list.filter(t=>t.kind==='lesson'&&progress.steps.get(t.step_id||t.stepId)?.completed===true);
  


  const chevron=svg('i-chev','','flex:none;width:.9rem;height:.9rem;color:var(--ink-faint)');
  const row=(t)=>{const state=progress.steps.get(t.step_id||t.stepId),isDone=!!state?.completed,unlocked=isDone||!!state?.current||(t.kind==='drill'&&Runtime.onboarding?.completed===true);
    



    
    const tip=t.id==='stop_the_show'?L('rivals.ui.training_drill_stop')
      :t.id==='split_the_spotlight'?L('rivals.ui.training_drill_split'):t.teaches;
    const badge = unlocked
      ? '<span class="tg-badge" style="flex:none;display:grid;place-items:center;width:2.2rem;height:2.2rem;border-radius:50%;background:linear-gradient(180deg,#8ff0e6,#17b3c6);color:#04262a;">'+svg('i-target','','','mark-'+String(t.id).replace(/_/g,'-'))+'</span>'
      : '<span style="flex:none;display:grid;place-items:center;width:2.2rem;height:2.2rem;border-radius:50%;background:rgba(255,255,255,.08);color:var(--ink-faint);">'+svg('i-lock','','width:1rem;height:1rem')+'</span>';
    return '<div '+(unlocked?'class="tap" data-act="train:'+t.id+'"':'')+' style="display:flex;align-items:center;gap:.7rem;padding:.68rem .7rem;border-radius:1rem;background:rgba(255,255,255,'+(unlocked?'.05':'.02')+');box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);'+(unlocked?'':'opacity:.5;')+'">'
      +badge
      +'<div style="flex:1;min-width:0;"><div style="font-size:var(--fs-body);font-weight:800;">'+esc(t.title)+'</div><div style="font-size:var(--fs-micro);color:var(--ink-dim);margin-top:.05rem;line-height:1.35;overflow-wrap:anywhere;">'+esc(tip||'')+'</div></div>'
      +(unlocked?chevron:svg('i-lock','','flex:none;width:.9rem;height:.9rem;color:var(--ink-faint)'))+'</div>';
  };
  const node=el('div',{class:'screen'});
  node.innerHTML = backHead(L('rivals.ui.training_grounds'))
    +'<div class="scr-body" style="padding:.2rem 1rem calc(1.4rem + var(--rr-inset-bottom, 0px));">'
      


      +'<div style="margin:-.1rem .35rem 1rem;font-size:var(--fs-label);color:var(--ink-dim);line-height:1.45;overflow-wrap:anywhere;">'+esc(L('rivals.ui.training_sub'))+'</div>'
      +(lessons.length?'<div class="training-heading">'+esc(L('rivals.ui.onboarding_title'))+'</div>'
        +'<div style="display:flex;flex-direction:column;gap:.5rem;margin-bottom:.9rem;">'+lessons.map(row).join('')+'</div>':'')
      +'<div class="training-heading">'+esc(L('rivals.ui.training_drills_caps'))+'</div>'
      +'<div style="display:flex;flex-direction:column;gap:.5rem;">'+drills.map(row).join('')+'</div>'
      

      +'<div class="training-heading" style="margin-top:.9rem;">'+esc(L('rivals.ui.training_solo'))+'</div>'
      +'<div class="tap" data-act="practice" style="display:flex;align-items:center;gap:.7rem;padding:.68rem .7rem;border-radius:1rem;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);">'
        +'<span style="flex:none;display:grid;place-items:center;width:2.2rem;height:2.2rem;border-radius:50%;background:linear-gradient(180deg,#b8f7cb,#3fae5f);color:#04240f;">'+svg('i-bolt','','width:1.15rem;height:1.15rem')+'</span>'
        +'<div style="flex:1;min-width:0;"><div style="font-size:var(--fs-body);font-weight:800;overflow-wrap:anywhere;">'+esc(L('rivals.ui.practice_match'))+'</div><div style="font-size:var(--fs-micro);color:var(--ink-dim);margin-top:.05rem;line-height:1.35;overflow-wrap:anywhere;">'+esc(L('rivals.ui.training_free'))+'</div></div>'
        +chevron+'</div>'
    +'</div>';
  return node;
}};
return screen;
};
globalThis.__HYPE_RIVALS_ROUTE_TRAINING__ = "RIVALS_ROUTE_TRAINING_V5";
})();
/* RIVALS_ROUTE_TRAINING_V5 */
