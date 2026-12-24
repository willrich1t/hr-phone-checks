/* Card wording and whole numbers. Every fighter has one plain ability at most, and every sentence fits on one short line. */
(function(root){
const num=(v,z)=>Math.round(v*z/7),sec=ms=>(ms/1000).toString().replace(/\.0$/,'');
function lines(c,z){const o=[],n=v=>num(v,z).toLocaleString('en');
  for(const e of c.fx){const A=e.amount!==undefined?n(e.amount):'',D=e.durationMs?sec(e.durationMs):'',P=e.periodMs?sec(e.periodMs):'',all=e.target==='all_enemies';
    const deed={damage:all?`hits every rival here for ${A}`:`hits for ${A}`,heal:`heals your team here by ${A}`,startle:all?`stuns every rival here for ${D} s`:`stuns the front rival for ${D} s`,freeze:`freezes the front rival for ${D} s`,push:'shoves the front rival to another stage'}[e.op];
    if(c.trick){
      if(e.op==='damage'){const w=e.target==='all_enemies',x=c.fx.find(q=>q.op!=='damage'),y=x?{freeze:` and freezes ${w?'them':'it'} for ${sec(x.durationMs||0)} s`,startle:` and stuns them for ${sec(x.durationMs||0)} s`,push:' and shoves it to another stage'}[x.op]||'':'';
        o.push(e.trigger==='zone'?`Hits every rival on the stage for ${A} each second, for ${D} s.`:e.target==='pull'?`Pulls the strongest rival over from another stage and hits it for ${A}.`:`${w?'Hits every rival on the stage':e.target==='all_enemies_all_open'?'Hits every rival on every stage':'Hits one rival'} for ${A}${y}.`)}
      if(e.op==='encore')o.push(`Heals your team on the stage by ${A}.`);if(e.op==='amp')o.push(`Your team on the stage hits ${e.pct===1?'twice as hard':Math.round(e.pct*100)+'% harder'} for ${D} s.`);
    }else if(e.trigger==='entrance')o.push(`Lands and ${deed}.`);
    else if(e.trigger==='finale')o.push(e.op==='rebirth'?'Comes back once after a knockout.':`When knocked out, ${deed}.`);
    else if(e.trigger==='pulse')o.push(e.op==='crescendo'?`Hits ${A} harder every ${P} s.`:e.op==='spawn'?`Sends out a helper every ${P} s.`:`Every ${P} s ${deed}.`);
    else if(e.trigger==='aura')o.push(`Your team here hits ${Math.round(e.pct*100)}% harder.`);
    else if(e.op==='shield')o.push(`Starts with a shield of ${A}.`)}
  if(c.raid)o.push('Sneaks past rivals and always hits the ride.');
  if(!c.trick&&!o.length)o.push(c.count>1?'Strength in numbers.':c.hp>=70?'Big and hard to stop.':'Simple and strong.');
  return o.join(' ')}
function face(c,z){if(!c.trick)return`${num(c.atk,z)} · ${num(c.hp,z).toLocaleString('en')}`;const e=c.fx[0],f=k=>c.fx.find(x=>x.op===k),N=num(e.amount||0,z).toLocaleString('en');if(f('push'))return'Shove';if(f('pull'))return'Pull';if(f('freeze'))return`Freeze ${sec(f('freeze').durationMs)} s`;if(f('startle'))return`Stun ${sec(f('startle').durationMs)} s`;if(e.op==='amp')return e.pct===1?'Hits ×2':`+${Math.round(e.pct*100)}% hits`;if(e.op==='encore')return`Heal ${N}`;return e.trigger==='zone'?`${N} a second`:`Hit ${N}`}
root.CardText={num,lines,face,sec};
})(typeof window!=='undefined'?window:globalThis);
