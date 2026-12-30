/* ============================================================================
   HYPE RIVALS: Training Grounds, a route module of rivals.js (startup cut 1a, 2026-10-24).
   rivals.js asks for this file once its first screen's pictures are in, or when Training Grounds is first opened,
   through the preloader (ensureRouteModule), at the content address the core-script manifest names under `modules`
   and under its SRI digest. It defines one install function and its generation, and nothing else: install(app) is
   handed the names of rivals.js's closure this route reads (routeModuleApp in rivals.js) and answers the route's
   screen. The code is rivals.js's own, moved as it was. Edit it as part of rivals.js: a change to the names it reads
   moves routeModuleApp with it, and any edit of this file moves its marker, RIVALS_ROUTE_TRAINING_Vn, here and in
   ROUTE_MODULES, so a copy of one deploy never runs beside rivals.js from another.
   ========================================================================== */
(function(){
'use strict';
const modules=globalThis.__HYPE_RIVALS_ROUTE_MODULES__||(globalThis.__HYPE_RIVALS_ROUTE_MODULES__={});
modules.training=function install(app){
const {L,RivalsAPI,Runtime,activeLocale,backHead,el,esc,onboardingStepMap,ridesJobRows,svg,tutorialCatalog}=app;
function tutorialProgress(){const steps=onboardingStepMap(),list=tutorialCatalog();return{list,done:list.filter(t=>steps.get(t.step_id||t.stepId)?.completed),steps};}

/* ---- TRAINING GROUNDS (the coached lessons and the optional drills) ----
   Nothing here counts progress towards anything: the drills are optional and reward-free, open
   once the chain is closed and locked before that because the server refuses them until then.
   The lessons are listed for the same reason drills are. This screen used to say Your First Show
   "is replayed from its own result screen", and that was true only of a LOST one: a win replaces
   Retry with FIND RIVAL, so the one lesson every player is taught became unreachable the moment
   they passed it -- while RivalsOnboardingService has always accepted a replay of a completed
   step, and a C# fixture asserts it. A cleared lesson is a shelf item like any other now.
   Free Match sits here too. Owner ruling 2026-08-08 keeps Training Grounds and Practice out of
   Home and in the options menu, and that ruling is untouched: this is a SECOND entry point on
   the screen the menu already points at, not a move. */
const screen = { async render(params,navScope){
  /* A player of the ride match reads here what every kind of fighter does, instead of the drills (client/rides/jobs.js). */
  const jobs=ridesJobRows(navScope);
  await RivalsAPI.getOnboarding();
  const progress=tutorialProgress(),drills=progress.list.filter(t=>t.kind==='drill');
  /* CLEARED lessons only. This shelf is for replaying something the player has finished, not a
     second driver for a chain that already has one: a lesson still ahead of them is reached from
     onboarding, and listing it here would offer a row the server is entitled to refuse. */
  const lessons=progress.list.filter(t=>t.kind==='lesson'&&progress.steps.get(t.step_id||t.stepId)?.completed===true);
  /* A row that opens something ends in the game's list-row chevron, as the Menu, Inbox and Rivals rows do (owner,
     2026-11-14). It ended in a gold play triangle, which no other row in the game draws. The chevron turns with
     the reading direction (rivals.css, [dir="rtl"] .i-chev); the triangle pointed right in Arabic and Persian too. */
  const chevron=svg('i-chev','','flex:none;width:.9rem;height:.9rem;color:var(--ink-faint)');
  const row=(t)=>{const state=progress.steps.get(t.step_id||t.stepId),isDone=!!state?.completed,unlocked=isDone||!!state?.current||(t.kind==='drill'&&Runtime.onboarding?.completed===true);
    /* Each lesson and drill wears a mark of its own (art handoff of 2026-10-10, section A6.4) where every
       row wore one target: the picture is named after the row, is no launch asset, and until it is in
       hand the row draws the target in its disc as before. The picture fills the disc box and the disc
       is not drawn under it (.tg-badge in rivals.css). */
    // A drill teaches one skill. Leave the lesson and in-match Coach lines untouched.
    const tip=t.id==='stop_the_show'?L('rivals.ui.training_drill_stop')
      :t.id==='split_the_spotlight'?L('rivals.ui.training_drill_split'):t.teaches;
    const mark=unlocked?svg('i-target','','','mark-'+String(t.id).replace(/_/g,'-')):'';
    const badge = unlocked
      ? '<span class="tg-badge'+(/\bmeta-art\b/.test(mark)?' meta-on':'')+'" style="flex:none;display:grid;place-items:center;width:2.2rem;height:2.2rem;border-radius:50%;background:linear-gradient(180deg,#8ff0e6,#17b3c6);color:#04262a;">'+mark+'</span>'
      : '<span style="flex:none;display:grid;place-items:center;width:2.2rem;height:2.2rem;border-radius:50%;background:rgba(255,255,255,.08);color:var(--ink-faint);">'+svg('i-lock','','width:1rem;height:1rem')+'</span>';
    return '<div '+(unlocked?'class="tap" data-act="train:'+t.id+'"':'')+' style="display:flex;align-items:center;gap:.7rem;padding:.68rem .7rem;border-radius:1rem;background:rgba(255,255,255,'+(unlocked?'.05':'.02')+');box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);'+(unlocked?'':'opacity:.5;')+'">'
      +badge
      +'<div style="flex:1;min-width:0;"><div style="font-size:var(--fs-body);font-weight:800;">'+esc(t.title)+'</div><div style="font-size:var(--fs-micro);color:var(--ink-dim);margin-top:.05rem;line-height:1.35;overflow-wrap:anywhere;">'+esc(tip||'')+'</div></div>'
      +(unlocked?chevron:svg('i-lock','','flex:none;width:.9rem;height:.9rem;color:var(--ink-faint)'))+'</div>';
  };
  const node=el('div',{class:'screen'});
  node.innerHTML = backHead(L('rivals.ui.training_grounds'))
    +'<div class="scr-body" style="padding:.2rem 1rem calc(1.4rem + var(--rr-inset-bottom, 0px));">'
      /* The one line under the title, said as the Rivals and Blocked screens say theirs: plain dim text, no box.
         It sat in a raised card with an icon in a well, which read as a button and did nothing (owner,
         2026-11-14). The header bar already names this screen, so the line carries only what it does not say. */
      +'<div style="margin:-.1rem .35rem 1rem;font-size:var(--fs-label);color:var(--ink-dim);line-height:1.45;overflow-wrap:anywhere;">'+esc(L('rivals.ui.training_sub'))+'</div>'
      +(lessons.length?'<div class="training-heading">'+esc(L('rivals.ui.onboarding_title'))+'</div>'
        +'<div style="display:flex;flex-direction:column;gap:.5rem;margin-bottom:.9rem;">'+lessons.map(row).join('')+'</div>':'')
      +(drills.length?'<div class="training-heading">'+esc(L('rivals.ui.training_drills_caps'))+'</div>'
        +'<div style="display:flex;flex-direction:column;gap:.5rem;">'+drills.map(row).join('')+'</div>':'')
      /* Free Match is a real match against a real queue with no coaching and no Trophies, so it
         belongs beside the coached shelf rather than only in a menu row nothing points at. */
      +'<div class="training-heading"'+(drills.length?' style="margin-top:.9rem;"':'')+'>'+esc(L('rivals.ui.training_solo'))+'</div>'
      +'<div class="tap" data-act="practice" style="display:flex;align-items:center;gap:.7rem;padding:.68rem .7rem;border-radius:1rem;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);">'
        +'<span style="flex:none;display:grid;place-items:center;width:2.2rem;height:2.2rem;border-radius:50%;background:linear-gradient(180deg,#b8f7cb,#3fae5f);color:#04240f;">'+svg('i-bolt','','width:1.15rem;height:1.15rem')+'</span>'
        +'<div style="flex:1;min-width:0;"><div style="font-size:var(--fs-body);font-weight:800;overflow-wrap:anywhere;">'+esc(L('rivals.ui.practice_match'))+'</div><div style="font-size:var(--fs-micro);color:var(--ink-dim);margin-top:.05rem;line-height:1.35;overflow-wrap:anywhere;">'+esc(L('rivals.ui.training_free'))+'</div></div>'
        +chevron+'</div>'
    +'</div>';
  // Keep the original node and its scroll position. A late response belongs only to this visit.
  void jobs.then(html=>{
    if(html&&!navScope?.disposed)node.querySelector('.scr-body').insertAdjacentHTML('beforeend',html);
  }).catch(()=>{});
  return node;
}};
return screen;
};
globalThis.__HYPE_RIVALS_ROUTE_TRAINING__ = "RIVALS_ROUTE_TRAINING_V9";
})();
/* RIVALS_ROUTE_TRAINING_V9 */
