/* Card wording and whole numbers. Shown numbers are the engine's numbers times ten, at the card's level. */
(function(root){
const num=(v,z)=>Math.round(v*z/7),sec=ms=>(ms/1000).toString().replace(/\.0$/,'');
function lines(c,z){const o=[],n=v=>num(v,z).toLocaleString('en');
  for(const e of c.fx){const A=e.amount!==undefined?n(e.amount):'',D=e.durationMs?sec(e.durationMs):'',P=e.periodMs?sec(e.periodMs):'';
    if(c.cat==='trick'){
      if(e.op==='damage')o.push(e.trigger==='zone'?`Hits every rival on the stage for ${A} each second, for ${D} s.`:{all_enemies:`Hits every rival on the stage for ${A}.`,all_enemies_all_open:`Hits every rival on all open stages for ${A}.`,front_nonhuge_performer:`Hits one rival performer for ${A}. Not for Huge ones.`,pull:`Hits it for ${A}.`}[e.target]||`Hits one rival for ${A}.`);
      if(e.op==='freeze')o.push(e.target==='all_enemies'?`Freezes every rival on the stage for ${D} s.`:`Freezes that rival for ${D} s.`);
      if(e.op==='startle')o.push(e.target==='all_enemies'?`Stuns every rival on the stage for ${D} s.`:`Stuns that rival for ${D} s. Not for Huge ones.`);
      if(e.op==='push')o.push('Pushes it to another open stage.');if(e.op==='pull')o.unshift('Pulls the strongest rival performer from another stage to this one.');
      if(e.op==='encore')o.push(`Heals all your fighters here by ${A} and gives them up to ${D} s more.`);
      if(e.op==='shower')o.push(`Heals all your fighters here by ${n(e.heal!==undefined?e.heal:e.amount)} and hits every rival here for ${A}.`);
      if(e.op==='amp')o.push(`Your fighters on the stage hit ${Math.round(e.pct*100)}% harder for ${D} s.`);
    }else if(e.trigger==='entrance'){
      const w=e.condition==='no_enemy_act'?'If no rival is there, lands':e.condition==='no_other_ally_act'?'If alone on your side, lands':'Lands';
      if(e.op==='damage')o.push(`${w} with an extra hit of ${A}.`);if(e.op==='heal')o.push(`Lands and heals your most hurt fighter here by ${A}.`);if(e.op==='startle')o.push(`Lands and stuns the newest rival for ${D} s. Not for Huge ones.`);
    }else if(e.trigger==='finale'){
      if(e.op==='damage')o.push(e.target==='all_enemies'?`Last act: hits every rival here for ${A}.`:`Last act: hits the front rival or the ride for ${A}.`);if(e.op==='heal')o.push(`Last act: heals all your fighters here by ${A}.`);
      if(e.op==='startle')o.push(`Last act: stuns the newest rival for ${D} s. Not for Huge ones.`);if(e.op==='rebirth')o.push(`Last act: comes back with ${n(e.unit.hp)} health and hits of ${n(e.unit.attack??e.unit.atk)} for ${sec(e.unit.durationMs??e.unit.life*100)} s.`);
    }else if(e.trigger==='pulse'){
      if(e.op==='crescendo')o.push(`Hits ${A} harder every ${P} s, up to ${n(e.cap)}.`);if(e.op==='heal')o.push(e.target==='all_allied_performers'?`Heals all your performers here by ${A} every ${P} s.`:`Heals your most hurt fighter here by ${A} every ${P} s.`);
      if(e.op==='spawn')o.push(`Sends out a small helper every ${P} s: ${n(e.unit.hp)} health, hits of ${n(e.unit.attack??e.unit.atk)}.`);if(e.op==='damage')o.push(`Every ${P} s hits the front rival or the ride for ${A}.`);if(e.op==='startle')o.push(`Every ${P} s stuns the strongest rival for ${D} s. Not for Huge ones.`);
    }else if(e.trigger==='aura')o.push(`Your other fighters here hit ${Math.round(e.pct*100)}% harder.`);
    else if(e.op==='shield')o.push(`Starts with a shield of ${A}.`)}
  if(c.traits.includes('huge'))o.push('Huge.');if(c.traits.includes('sneak'))o.push('No Trick can be aimed here.');if(c.traits.includes('slipAway'))o.push('Slips away from the first Trick aimed here.');if(c.traits.includes('freezeImmune'))o.push('Cannot be frozen.');
  return o.join(' ')}
function face(c,z){if(c.cat!=='trick')return`${num(c.atk,z)} · ${num(c.hp,z).toLocaleString('en')}`;const e=c.fx[0];if(e.op==='freeze')return`Freeze ${sec(e.durationMs)} s`;if(e.op==='startle')return`Stun ${sec(e.durationMs)} s`;if(e.op==='amp')return`+${Math.round(e.pct*100)}% hits`;if(e.op==='encore')return`Heal ${num(e.amount,z).toLocaleString('en')}`;if(c.fx[1]&&c.fx[1].op==='push')return'Push';if(c.fx[1]&&c.fx[1].op==='pull')return'Pull';return e.trigger==='zone'?`${num(e.amount,z).toLocaleString('en')} a second`:`Hit ${num(e.amount,z).toLocaleString('en')}`}
root.CardText={num,lines,face,sec};
})(typeof window!=='undefined'?window:globalThis);
