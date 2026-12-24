{
const box=document.getElementById('all'),lv=document.getElementById('lvl'),X=window.CardText,C=window.CombatS.compile(window.CARDS),R={...window.CombatS.RULES,...window.RULE_SET};
if(box){const show=()=>{const z=70+R.lvStep*(lv.value-1);document.getElementById('lvn').textContent=lv.value;box.innerHTML=Object.values(C).sort((a,b)=>a.arena-b.arena||a.n-b.n).map(c=>`<div class="it"><div><img src="c/c${String(c.n).padStart(2,'0')}.webp" alt="" loading="lazy"><em>${c.cost}</em></div><div><b>${c.name}</b><p>${c.trick?'':`${c.count>1?c.count+' fighters, each: h':'H'}ealth ${X.num(c.hp,z).toLocaleString('en')}, hits ${X.num(c.atk,z)} a second, stays ${X.sec(c.dur)} s. `}${X.lines(c,z)}</p></div></div>`).join('')};lv.oninput=show;show()}
}
