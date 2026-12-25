/* The strong rival thinks here, off the page's own thread. It mirrors the match move by move and is never told your hand. */
importScripts('core.js?v=c42f11c0','pilot.js?v=c42f11c0','think.js?v=c42f11c0');
let g=null,brain=null;
onmessage=({data:d})=>{
  if(d.init){const C=CombatS.compile(d.init.cards);g=new CombatS.Match(C,d.init.rules,d.init.A,d.init.B);brain=new CombatThink.Thinker({seed:d.init.seed,n:d.init.n||8,wA:d.init.w,wB:d.init.w});return}
  for(const p of d.plays){g.tick(p.t);const u=p.aim?g.army[1-p.s][p.l].find(x=>x.id===p.aim):null;g.play(p.s,p.id,p.l,u)}
  g.tick(d.t);postMessage({n:d.n,move:g.win===null?brain.choose(g,d.side):null});
};
