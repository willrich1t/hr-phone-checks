/* The list of all cards under the match, at any level. */
{
  const box = document.getElementById('all'),
    lv = document.getElementById('lvl'),
    X = window.CardText,
    C = window.CombatS.compile(window.CARDS),
    R = { ...window.CombatS.RULES, ...window.RULE_SET };
  if (box) {
    const show = () => {
      const z = window.CombatS.HP + R.lvStep * (lv.value - 1);
      document.getElementById('lvn').textContent = lv.value;
      box.innerHTML = Object.values(C)
        .filter((c) => c.n > 0)
        .sort((a, b) => a.arena - b.arena || a.n - b.n)
        .map(
          (c) =>
            `<div class="it"><div><img src="c/c${String(c.n).padStart(2, '0')}.webp" alt="" loading="lazy"><em>${c.cost}</em></div><div><b>${c.name}</b><p>${c.trick ? '' : `${c.count > 1 ? c.count + ' fighters, each: h' : 'H'}ealth ${X.num(c.hp, z).toLocaleString('en')}, hits ${X.num(c.atk, z)} a second. `}${X.lines(c, z)}${X.fine(c, z) ? ` <small>${X.fine(c, z)}</small>` : ''}</p></div></div>`,
        )
        .join('');
    };
    lv.oninput = show;
    show();
  }
}
// ---- the numbers in the rules come from the engine, so the page can never say something else than the match does
{
  const R = RULES,
    at = Object.create(K.Match.prototype),
    steps = [],
    cards = window.CARDS.filter((c) => c.n > 0),
    names = (f) => cards.filter(f).map((c) => c.name).join(', ').replace(/, (?=[^,]*$)/, ' and '),
    raid = names((c) => c.traits.includes('raider'));
  at.R = R;
  for (let t = 0, n = 0; t < R.end; t += 10) {
    if (at.mulAt(t) !== n) steps.push([t, (n = at.mulAt(t))]);
  }
  const text = {
    start: R.start,
    pay: +(R.eMs / 1000).toFixed(1),
    cap: R.cap,
    slots: R.slots,
    last: names((c) => c.fx.some((e) => e.trigger === 'zone')),
    raid: raid && ` ${raid} never stand${/ and /.test(raid) ? '' : 's'} in front while a friend is there.`,
    steps: `They count ×1 at first, ${steps
      .slice(1)
      .map(([t, n], i, a) => `${i && i === a.length - 1 ? 'and ' : ''}×${n} from ${mmss(t / 10)} on`)
      .join(', ')
      .replace(/ on(?=,)/g, '')}.`,
  };
  for (const e of document.querySelectorAll('[data-r]')) if (text[e.dataset.r] !== undefined) e.textContent = text[e.dataset.r];
}
// ---- the ladder of rivals, straight from rivals.js: `beats` = how often each wins against the one before it
{
  const e = document.getElementById('steps');
  if (e)
    e.innerHTML = window.RIVALS.map(
      (r, i) =>
        `<li><b>${r.name}</b><u>${!i ? 'start' : r.beats ? r.beats + '%' : ''}</u>${i && r.beats ? `<i style="--w:${r.beats}%"></i>` : ''}<span>${r.about || r.line}</span></li>`,
    ).join('');
}
