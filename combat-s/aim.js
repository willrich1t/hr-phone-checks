/* What a drop will do, worked out before the finger lets go. Reads a match, never changes it, draws nothing. The board, the keyboard, the screen reader
   and the tests all use the same answer, so what a player sees is what the engine does (node bench/aimtest.js compares the two). */
(function (root) {
  'use strict';
  const K = typeof module !== 'undefined' ? require('./core.js') : root.CombatS,
    { AREA, SHOW, pickTarget } = K;
  const shown = (n) => Math.round(n / SHOW),
    fmt = (n) => Math.max(n > 0 ? 1 : 0, shown(n)).toLocaleString('en'); // whoever still stands shows at least 1
  // rivals that land before moment `t`, in the order they arrive; they count as there
  const coming = (g, s, l, t) => g.pend.filter((e) => e.s === s && e.l === l && !e.c.trick && e.t <= t);
  // a fighter that has not landed yet, with the values it will land with
  const future = (g, e, i) => ({
    c: e.c,
    s: e.s,
    l: e.l,
    z: e.z,
    hp: Math.round(e.c.hp * e.z),
    max: Math.round(e.c.hp * e.z),
    atk: Math.round(e.c.atk * e.z),
    sh: Math.round(e.c.shield * e.z),
    i,
    due: e.t,
    e,
    live: true,
  });
  // everybody who stands on side s of stage l at moment t, the front one first
  function crowd(g, s, l, t) {
    const a = g.army[s][l].slice();
    for (const e of coming(g, s, l, t))
      for (let i = 0; i < e.c.count; i++) {
        let k = a.length;
        if (!e.c.raid) while (k > 0 && a[k - 1].c.raid) k--;
        a.splice(k, 0, future(g, e, i));
      }
    return a;
  }
  // the strongest boost a fighter gets on its stage: only the largest counts, and nobody boosts themselves
  function boost(g, s, l, t, me) {
    let k = 0;
    for (const u of crowd(g, s, l, t)) if (u !== me && u.c.aura && !(t < u.st || t < u.fz)) k = Math.max(k, u.c.aura.pct);
    for (const q of g.zones) if (q.s === s && q.l === l && q.e.op === 'amp' && t < q.t + q.e.len) k = Math.max(k, (q.e.pct * q.z) / g.R.ampLv);
    return k;
  }
  // a pushed fighter goes to the open stage with the fewest of its friends (the engine's dest(), with those who land by then)
  function away(g, s, l, t) {
    let k = -1,
      n = 0;
    for (let q = 0; q < 3; q++) {
      if (q === l || !g.open[q] || g.room(s, q) < 1) continue;
      const m = crowd(g, s, q, t).length;
      if (k < 0 || m < n) {
        k = q;
        n = m;
      }
    }
    return k;
  }
  // how many times fighters' hits on rides count at moment t
  const times = (g, t) => g.mulAt(t);
  // a card dropped a blink too early is not refused: up to a second of Energy may be missing, then it waits on its stage and starts by itself
  const SOON = 10,
    wait = (g, s, c) => Math.max(0, Math.ceil((c.cost - g.energy(s)) * g.E - 1e-6));
  const NEED = (n) => (n === 1 ? 'No free place' : `Needs ${n} free places`);
  function refusal(g, s, c, l) {
    if (!g.open[l]) return ['closed', 'Stage closed'];
    if (wait(g, s, c) > SOON) return ['energy', `${c.cost} Energy needed`];
    if (!c.trick && g.room(s, l) < c.count) return ['full', g.room(s, l) > 0 ? NEED(c.count) : 'Stage is full'];
    if (c.own && !g.army[s][l].length) return ['friend', 'No fighter of yours here'];
    return null;
  }
  /* id = card, l = stage, aim = the fighter the player chose (or nothing).
     hits: rivals that lose health; rides: rival rides that lose health; mends / boosts: own fighters; move: who is pushed or pulled where; land: where and when a fighter arrives. */
  function foresee(g, s, id, l, aim) {
    const c = g.C[id],
      z = g.z(s, id),
      f = { c, s, l, ok: true, why: null, text: '', hits: [], rides: [], mends: [], boosts: [], move: null, land: null, over: false, wait: wait(g, s, c) },
      T = g.t + f.wait, // when it is really played
      no = refusal(g, s, c, l);
    if (no) {
      f.ok = false;
      f.why = no[0];
      f.text = no[1];
      return f;
    }
    if (aim && c.aimed && (!aim.live || aim.l !== l)) {
      f.ok = false;
      f.why = 'gone';
      f.text = 'Target gone';
      return f;
    }
    const hit = (u, n, more) => {
        let h = f.hits.find((q) => q.u === u);
        if (!h) f.hits.push((h = { u, n: 0, out: false, stun: 0, freeze: 0, every: 0, times: 1 }));
        h.n += n;
        Object.assign(h, more);
        h.out = !h.every && h.n >= u.hp + u.sh;
      },
      ride = (k, n, more) => {
        let h = f.rides.find((q) => q.l === k);
        if (!h) f.rides.push((h = { l: k, n: 0, out: false, every: 0, times: 1 }));
        h.n += Math.round(n);
        Object.assign(h, more);
        h.out = !h.every && h.n >= g.hp[1 - s][k];
      };
    if (c.trick) {
      const t = T + g.R.trick,
        zone = c.cast.zone && c.cast.zone[0];
      if (zone) {
        if (zone.op === 'amp') for (const u of g.army[s][l]) f.boosts.push({ u, k: (zone.pct * z) / g.R.ampLv, ms: zone.len * 100 });
        else {
          const n = Math.round(zone.amount * z),
            more = { every: zone.step * 100, times: Math.round(zone.len / zone.step) },
            foe = crowd(g, 1 - s, l, t);
          if (foe.length) for (const u of foe) hit(u, n, more);
          else ride(l, n * g.mulr(), more);
        }
        return f;
      }
      const lock = aim && c.aimed ? aim : c.target === 'pull' || c.aimed ? g.targets(s, c, l)[0] || null : null;
      f.lock = lock;
      f.auto = !!lock && lock !== aim;
      for (const e of c.cast.trick || [])
        for (const k of c.wide ? [0, 1, 2] : [l]) {
          if (!g.open[k]) continue;
          const n = e.amount !== undefined ? Math.round(e.amount * z) : 0,
            foe = crowd(g, 1 - s, k, t);
          // nobody was there when the Trick was dropped, but somebody lands just before it works
          const late = !lock && c.aimed && foe.length ? pickTarget(foe, c.target) : !lock && c.target === 'pull' && foe.length ? pickTarget(foe, 'strongest') : null;
          const one = lock || late;
          if (e.op === 'damage') {
            if (one) hit(one, n);
            else if (!foe.length) ride(k, n * g.mulr());
            else if (AREA[e.target]) for (const u of foe) hit(u, n);
          } else if (e.op === 'encore') for (const u of g.army[s][k]) f.mends.push({ u, n: Math.min(n, u.max - u.hp) });
          else if (e.op === 'freeze' || e.op === 'startle') {
            const m = { [e.op === 'freeze' ? 'freeze' : 'stun']: e.len * 100 };
            if (one) hit(one, 0, m);
            else if (AREA[e.target]) for (const u of foe) hit(u, 0, m);
          } else if (e.op === 'push' && one) shift(one, -1);
          else if (e.op === 'pull' && one) shift(one, l);
        }
    } else {
      const b = g.R.beat,
        due = Math.ceil((T + g.R.settle - 2) / b) * b,
        first = due + g.R.warm,
        foe = crowd(g, 1 - s, l, due),
        at1 = crowd(g, 1 - s, l, first),
        me = { c },
        k = boost(g, s, l, first, me),
        atk = Math.round(c.atk * z),
        n = atk + Math.round(k * atk),
        free = c.raid || !at1.length;
      f.land = { due, first, n: free ? n * times(g, first) : n, each: atk, count: c.count, ride: free, to: free ? null : at1[0], hp: Math.round(c.hp * z), sh: Math.round(c.shield * z) };
      for (const e of c.cast.entrance || [])
        for (let i = 0; i < c.count; i++) {
          const a = e.amount !== undefined ? Math.round(e.amount * z) : 0,
            m = e.op === 'freeze' ? { freeze: e.len * 100 } : { stun: e.len * 100 };
          if (e.op === 'damage') {
            if (e.target === 'front_or_ride') {
              if (foe.length) hit(foe[0], a);
              else ride(l, a * times(g, due));
            } else for (const u of foe) hit(u, a);
          } else if (e.op === 'heal') for (const u of crowd(g, s, l, due)) f.mends.push({ u, n: Math.min(a, u.max - u.hp) });
          else if (e.op === 'push' && foe.length) shift(foe[0], -1);
          else if ((e.op === 'freeze' || e.op === 'startle') && foe.length)
            if (AREA[e.target]) for (const u of foe) hit(u, 0, m);
            else hit(pickTarget(foe, e.target), 0, m);
        }
    }
    function shift(u, to) {
      const k = to < 0 ? away(g, 1 - s, u.l, c.trick ? T + g.R.trick : f.land.due) : to;
      if (k === u.l) return;
      f.move = { u, from: u.l, to: k, stuck: k < 0 || !g.open[k] || g.room(1 - s, k) < 1, last: to < 0 && [0, 1, 2].every((q) => q === u.l || !g.open[q]) };
    }
    // a fighter that is knocked out does not move and is not frozen
    for (const h of f.hits) if (h.out) h.freeze = h.stun = 0;
    if (f.move && f.hits.some((h) => h.u === f.move.u && h.out)) f.move = null;
    f.over = g.score[s] + f.rides.filter((r) => r.out).length >= g.R.need;
    return f;
  }
  /* How the fight on stage l would go if this fighter were dropped there now and nobody played another card: a copy of the match plays on for up to half
     a minute. Only what stands on the board or is on its way counts, so it tells nothing a player cannot see.
     won = the rivals of the stage are gone first, ms = otherwise the time from the landing until nobody of side s stands there any more (0 = somebody still does
     when the copy ends). Null when no rival is there. Who lands last stands last in line, so this is also how long the new fighter itself stands. */
  function stand(g, s, id, l) {
    const h = (typeof module !== 'undefined' ? require('./think.js') : root.CombatThink).clone(g),
      c = g.C[id],
      b = g.R.beat,
      t = g.t + wait(g, s, c),
      due = Math.ceil((t + g.R.settle - 2) / b) * b,
      empty = (k) => !h.army[k][l].length && !h.pend.some((e) => e.s === k && e.l === l && !e.c.trick);
    if (c.trick) return null;
    h.tick(t);
    h.p[s].en = g.R.cap * g.E; // the copy only has to be allowed to play the card
    if (!h.can(s, id, l)) return null;
    h.play(s, id, l);
    h.tick(due);
    if (!h.open[l] || !h.army[s][l].length || !h.army[1 - s][l].length) return null;
    while (h.win === null && h.open[l] && h.t < due + 300) {
      h.tick(Math.min(h.next, due + 300));
      if (!h.open[l]) break;
      if (empty(s)) return { won: false, ms: (h.t - due) * 100 };
      if (empty(1 - s)) return { won: true, ms: 0 };
    }
    return { won: false, ms: 0 };
  }
  // how much a fighter loses at the next beat it is hit, and how many such hits it can still take
  function danger(g, u) {
    if (!u.live || g.army[u.s][u.l][0] !== u) return null;
    let n = 0;
    for (const q of g.army[1 - u.s][u.l]) if (!q.c.raid && g.t >= q.st && g.t >= q.fz) n += q.atk + Math.round(boost(g, q.s, q.l, g.t, q) * q.atk);
    return n ? { n, hits: Math.ceil((u.hp + u.sh) / n) } : null;
  }
  /* The same in a few words. `falls` is the warning: of 100 fighters that Strong drops over rivals 4 fall within 5 seconds, of a beginner's 34.
     A beginner who heeds the warning beats his equal 62 to 38, one who only drops where he reads "You win here" 69 to 31 (bench/lab/heed.js). */
  const SHORT = 5;
  function fate(o) {
    if (!o) return null;
    if (o.won) return { k: 'wins', text: 'You win here', say: 'you win this fight if nobody plays another card' };
    if (!o.ms) return { k: 'holds', text: 'You hold', say: 'you hold this stage' };
    const n = Math.max(1, Math.round(o.ms / 1000)),
      t = `${n} second${n > 1 ? 's' : ''}`;
    return n > SHORT ? { k: 'holds', text: `You hold ${n} s`, say: `you hold for about ${t}` } : { k: 'falls', text: `You fall in ${n} s`, say: `you fall after about ${t}` };
  }
  const STAGE = ['left', 'middle', 'right'],
    list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]),
    secs = (ms) => (ms / 1000).toString().replace(/\.0$/, '') + (ms === 1000 ? ' second' : ' seconds');
  // the same answer in words, for the screen reader
  function words(f, g) {
    if (!f.ok) return f.text + '.';
    const o = f.wait ? ['starts as soon as the Energy is there'] : [],
      name = (h) => h.u.c.name;
    if (f.land) {
      const d = f.land,
        e = fate(stand(g, f.s, f.c.id, f.l));
      o.push(`hits ${d.ride ? 'the ride' : d.to.c.name} for ${f.c.count > 1 ? f.c.count + ' times ' : ''}${fmt(d.n)} a second`);
      if (e) o.push(e.say);
    }
    const out = f.hits.filter((h) => h.out),
      hurt = f.hits.filter((h) => !h.out && h.n);
    if (out.length) o.push(`knocks out ${list(out.map(name))}`);
    if (hurt.length) o.push(`hits ${list(hurt.map((h) => `${name(h)} for ${fmt(h.n)}${h.every ? ' a second' : ''}`))}`);
    for (const r of f.rides) o.push(r.out ? `breaks the ${STAGE[r.l]} ride` : `hits the ${STAGE[r.l]} ride for ${fmt(r.n)}${r.every ? ' a second' : ''}`);
    const fz = f.hits.find((h) => h.freeze),
      st = f.hits.find((h) => h.stun);
    if (fz) o.push(`freezes for ${secs(fz.freeze)}`);
    if (st) o.push(`stuns for ${secs(st.stun)}`);
    if (f.move) o.push(f.move.stuck ? `${f.move.u.c.name} cannot move` : `moves ${f.move.u.c.name} to the ${STAGE[f.move.to]} stage`);
    const m = f.mends.filter((h) => h.n);
    if (f.mends.length) o.push(m.length ? `heals ${list(m.map((h) => `${name(h)} by ${fmt(h.n)}`))}` : 'everybody is at full health');
    if (f.boosts.length) o.push(`${list(f.boosts.map(name))} hit ${Math.round(f.boosts[0].k * 100)}% harder for ${secs(f.boosts[0].ms)}`);
    else if (f.c.cast.zone && f.c.cast.zone[0].op === 'amp') o.push('none of your fighters is here yet');
    const t = o.join(', ');
    return t ? t[0].toUpperCase() + t.slice(1) + '.' : '';
  }
  // one stage in words
  function scene(g, l) {
    const S = STAGE[l][0].toUpperCase() + STAGE[l].slice(1) + ' stage';
    if (!g.open[l]) return S + ', closed.';
    const who = (s) => {
      const a = g.army[s][l],
        f = a[0];
      if (!f) return 'nobody';
      return `${f.c.name} in front with ${fmt(f.hp)} health${a.length > 1 ? `, ${a.length - 1} more behind` : ''}`;
    };
    return `${S}. Your side: ${who(0)}. Your ride ${fmt(g.hp[0][l])}. Rival's side: ${who(1)}. Rival's ride ${fmt(g.hp[1][l])}.`;
  }
  const API = { foresee, refusal, wait, SOON, crowd, boost, danger, stand, fate, words, scene, fmt, shown, STAGE };
  if (typeof module !== 'undefined') module.exports = API;
  else root.CombatAim = API;
})(typeof window !== 'undefined' ? window : globalThis);
