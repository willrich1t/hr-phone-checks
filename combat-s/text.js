/* The words and numbers of a card. Every sentence says exactly what core.js does. One short sentence a card; the small print is only in the deck maker and in the card list. */
(function (root) {
  const K = root.CombatS,
    AMP = K ? K.RULES.ampLv : 84, // the strength of Amp Up is 100% at this strength of level
    L9 = K ? K.HP + 8 * K.RULES.lvStep : 84,
    num = (v, z) => Math.round((v * z) / 7),
    sec = (ms) => String(Math.round(ms / 100) / 10);
  // fighters without an ability: what their numbers are good for
  const ROLE = {
    bruno_the_bear: 'Good health, good hits. Works on any stage.',
    piano_llama: 'Hits hard. Put somebody big in front of it.',
    sir_slothington: 'Lots of health. Stands in front and takes the hits.',
    rollercoaster_rex: 'Tough and strong, for a high price.',
    squeaky_mouse: 'Small, cheap and quick to play.',
    beach_ball_crew: '# in a row: one takes the hits, all hit back.',
    pretzel_pigeons: '# cheap fighters that hold up a big rival.',
    ferret_duo: '# hard hitters for a small price.',
    drumline_ducks: '# in a row: hard to clear one by one.',
    firefly_swarm: '# small ones. A Trick on the whole stage hits them all.',
  };
  const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five'];
  // 0.31 = 31% harder, 1 = twice as hard, 1.41 = 2.4 times as hard: nobody understands a percentage over 100
  const times = (k) => String(Math.round((1 + k) * 10) / 10),
    twice = (k) => (k < 0.8 ? Math.round(k * 100) + '% harder' : times(k) === '2' ? 'twice as hard' : times(k) + ' times as hard');
  function lines(c, z) {
    const n = (v) => num(v, z).toLocaleString('en'),
      f = (op) => c.fx.find((e) => e.op === op),
      o = [];
    if (c.trick) {
      const d = f('damage'),
        A = d && n(d.amount),
        s = (e) => sec(e.durationMs || 0) + ' s';
      if (f('amp')) return `Your side of one stage hits ${twice((f('amp').pct * z) / AMP)} for ${s(f('amp'))}.`;
      if (f('encore')) return `Heals your team on one stage by ${n(f('encore').amount)}.`;
      if (d.trigger === 'zone') return `Hits every rival on one stage for ${A} each second, for ${s(d)}.`;
      if (f('pull')) return `Pulls the hardest hitter from another stage here and hits it for ${A}.`;
      const wide = d.target === 'all_enemies_all_open',
        all = wide || d.target === 'all_enemies',
        it = all ? 'them' : 'it',
        and = f('freeze') ? ` and freezes ${it} for ${s(f('freeze'))}` : f('startle') ? ` and stuns ${it} for ${s(f('startle'))}` : f('push') ? ` and shoves ${it} to another stage` : '';
      return `Hits ${wide ? 'every rival on all stages' : all ? 'every rival on one stage' : 'one rival'} for ${A}${and}.`;
    }
    for (const e of c.fx) {
      const A = e.amount !== undefined ? n(e.amount) : '',
        D = e.durationMs ? sec(e.durationMs) + ' s' : '',
        all = e.target === 'all_enemies';
      const deed = {
        damage: all ? `hits every rival here for ${A}` : `hits the front rival or the ride for ${A}`,
        heal: `heals your team here by ${A}`,
        startle: `stuns ${all ? 'every rival here' : 'the front rival'} for ${D}`,
        freeze: `freezes ${all ? 'every rival here' : 'the front rival'} for ${D}`,
        push: 'shoves the front rival to another stage',
        spawn: e.unit ? `sends a helper: ${n(e.unit.hp)} health, hits ${n(e.unit.atk || e.unit.attack)}` : '',
        crescendo: `its hits grow by ${A}`,
      }[e.op];
      if (e.trigger === 'entrance') o.push(e.op === 'spawn' ? `Brings ${deed.slice(6)}.` : `On landing, ${deed}.`);
      else if (e.trigger === 'finale') o.push(e.op === 'rebirth' ? `When knocked out, comes back once with ${n(e.unit.hp)} health.` : `When knocked out, ${deed}.`);
      else if (e.trigger === 'pulse') o.push(`Every ${sec(e.periodMs)} s, ${deed}.`);
      else if (e.trigger === 'aura') o.push(`Its friends on this stage hit ${twice(e.pct)}.`);
      else if (e.op === 'shield') o.push(`Its shield takes the first ${A} damage.`);
    }
    if (c.raid) o.push('Runs past all rivals and always hits the ride.');
    if (!o.length) o.push((ROLE[c.id] || (c.count > 1 ? '# fighters: one takes the hits, all of them hit.' : c.hp >= 70 ? 'A wall in front of your ride.' : 'No tricks, just good numbers.')).replace('#', COUNT[c.count] || c.count));
    return o.join(' ');
  }
  // the small print: true, but a new player can live without it
  function fine(c, z = L9) {
    const f = (op) => c.fx.find((e) => e.op === op),
      d = f('damage');
    if (c.trick) {
      if (f('amp')) return 'Only the biggest boost counts. Fighters that come later get it too.';
      if (f('encore')) return 'Does not refill a shield.';
      if (d.trigger === 'zone') return 'Hits the ride while nobody stands there. Played there again, it starts from the beginning.';
      if (f('pull')) return 'With no rival elsewhere, it hits the hardest hitter here.';
      if (d.target === 'all_enemies_all_open') return 'Where nobody stands, it hits the ride.';
      if (d.target === 'all_enemies') return 'If nobody stands there, it hits the ride.';
      const who = String(d.target).startsWith('strongest') ? 'the hardest hitter' : 'the front one';
      return `Aim at one, or it takes ${who}. Nobody there: the ride.${f('push') ? ' Goes where it has fewer friends.' : ''}`;
    }
    if (f('spawn')) return 'Only while your side has a free place (5 a stage).';
    if (f('push')) return 'It goes where it has fewer friends.';
    if (f('shield')) return 'Healing does not refill the shield.';
    if (c.fx.some((e) => e.trigger === 'aura')) return 'Only the biggest boost counts. It does not boost itself.';
    if (c.raid) return 'Never stands in front while a friend is there.';
    if (c.fx.some((e) => e.op === 'damage' && e.target === 'front_or_ride')) return 'On a ride it counts more later in the match, like every hit.';
    const u = f('crescendo');
    if (u && ((u.cap - c.atk) / u.amount) * u.periodMs < 9e4) return `Up to ${num(u.cap, z).toLocaleString('en')} a hit.`; // no word about a limit nobody reaches
    return '';
  }
  // the numbers on a hand card
  function face(c, z) {
    const n = (v) => String(num(v, z));
    if (!c.trick) return `<s class="a"></s>${n(c.atk)}<s class="h"></s>${n(c.hp)}`;
    const f = (k) => c.fx.find((x) => x.op === k),
      d = f('damage'),
      two = (x) => `Hit ${n(d.amount)}<br>${x}`;
    if (f('amp')) {
      const k = (f('amp').pct * z) / AMP;
      return k < 0.8 ? `+${Math.round(k * 100)}% hits` : `Hits ×${times(k)}`;
    }
    if (f('encore')) return `Heal ${n(f('encore').amount)}`;
    if (f('push')) return two('Shove');
    if (f('pull')) return `Pull here<br>Hit ${n(d.amount)}`;
    if (f('freeze')) return two(`Freeze ${sec(f('freeze').durationMs || 0)} s`);
    if (f('startle')) return two(`Stun ${sec(f('startle').durationMs || 0)} s`);
    return d.trigger === 'zone' ? `${n(d.amount)} a second` : `Hit ${n(d.amount)}`;
  }
  // a small tag: how many fighters, or how far a Trick reaches
  function tag(c) {
    if (!c.trick) return c.count > 1 ? '×' + c.count : '';
    const a = c.fx.map((e) => e.target);
    return a.includes('all_enemies_all_open') ? 'All 3' : a.includes('all_enemies') || c.own || (c.cast && c.cast.zone) ? 'Stage' : '';
  }
  const thumbOf = (c) => `c/c${String(c.n).padStart(2, '0')}.webp`;
  // the inside of a card, the same in the hand, in the deck maker and in the lists
  function cardFace(c, z, o = {}) {
    const f = face(c, z),
      len = f.replace(/<br>.*/, '').replace(/<[^>]*>/g, '').length + (c.trick ? 0 : 2),
      t = tag(c);
    return `<img src="${thumbOf(c)}" alt="${c.name}" draggable="false"${o.lazy ? ' loading="lazy"' : ''}>${o.wait ? '<i></i>' : ''}${t ? `<em>${t}</em>` : ''}<b>${c.cost}</b>${o.plain ? '' : `<span${len > 8 ? ' class="long"' : ''}>${f}</span>`}`;
  }
  root.CardText = { tag, num, lines, fine, face, sec, cardFace };
  root.cardFace = cardFace;
})(typeof window !== 'undefined' ? window : globalThis);
