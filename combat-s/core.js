/* Combat S engine, version 4.2. One rule set, used by the simulations (Node) and by the playable match (browser).
   Time unit ("tick"): 100 ms. Health and hits are whole numbers inside; the screen shows them divided by 7.

   One moment, always in this order, and always for both players at the same time:
     1. cards and abilities (landings, Tricks, clouds, timed abilities): all damage and all healing are added up first, then knockouts
     2. hits: every fighter that is still there, ready and not stunned hits once
     3. pushes and pulls: at most one move per fighter
     4. rides at zero close their stage; two rides that break in the same moment both count
   So the order in which two players act inside one moment can never change the result. */
(function (root) {
  'use strict';
  const HP = 70, SEC = 10, SHOW = 7, INF = 1e9, AREA = { all_enemies: 1, all_enemies_all_open: 1 };
  const RULES = {
    ride: 900,          // ride health at level 15, before the level scale
    rideLv: 1.75,          // ride health grows with the average level of both decks
    lvStep: 1.75,       // one card level = +1.75 on a base of 70
    start: 5, cap: 10, eMs: 2800, eSteps: null, // Energy; eSteps [[tick, times], ...] only for special modes
    settle: 5,          // a fighter lands about half a second after the card, on the beat
    beat: 5, summon: 10,
    trick: 1,           // a Trick works a tenth of a second after the card
    warm: 10,           // first hit one second after landing, then one hit a second
    slots: 5,           // fighters a side on one stage
    ramp: { from: 900, per: 150, times: 2, max: 8 }, // fighters hit rides x1, from 1:30 on twice as hard every 15 seconds (x2, x4 from 1:45, x8 from 2:00)
    trickMax: 1,        // the most a Trick's number is multiplied on a ride: 1 = a Trick always does the number on the card
    need: 2, end: 3000, // break 2 rides, or be ahead at 5:00
    back: 1,            // the Energy comes back when the stage closes before the fighter has landed
    ampLv: 84,          // Amp Up grows with its level: its number is true at level 9 (70 + 1.75 x 8)
  };
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  function hash(...a) { let h = 2166136261; for (const c of a.join('|')) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) } return h >>> 0 }
  function compile(list) {
    const out = {};
    const one = c => {
      const k = { ...c, trick: c.cat === 'trick', perf: c.cat === 'performer', cast: {}, fx: (c.fx || []).map(e => ({ ...e })) };
      k.raid = k.traits.includes('raider');
      for (const e of k.fx) {
        if (e.unit) e.unit = one({ n: -c.n, id: e.unit.id, name: e.unit.name || e.unit.id, cat: 'performer', cost: 0, hp: e.unit.hp, atk: e.unit.attack, count: 1, traits: [], fx: [] });
        if (e.periodMs) e.step = Math.round(e.periodMs / 100);
        if (e.durationMs) e.len = Math.round(e.durationMs / 100);
        (k.cast[e.trigger] = k.cast[e.trigger] || []).push(e);
      }
      k.target = k.trick && k.cast.trick ? k.cast.trick[0].target : null;
      // chip = the damage this Trick would do to one target, and to an empty ride
      k.chip = k.trick ? (k.cast.trick || []).reduce((a, e) => a + (e.op === 'damage' ? e.amount : 0), 0) + (k.cast.zone || []).reduce((a, e) => a + (e.op === 'damage' ? e.amount * e.len / e.step : 0), 0) : 0;
      k.own = k.trick && (k.cast.trick || []).some(e => e.op === 'encore'); if (k.own) k.target = null;
      k.wide = k.target === 'all_enemies_all_open';
      k.aimed = !!k.target && k.target !== 'pull' && !AREA[k.target];
      k.pulse = (k.cast.pulse || [null])[0]; k.aura = (k.cast.aura || [null])[0];
      k.shield = (k.cast.static || []).reduce((a, e) => a + (e.op === 'shield' ? e.amount : 0), 0);
      return k;
    };
    for (const c of list) out[c.id] = one(c);
    return out;
  }
  // who a Trick or an ability hits when nobody was chosen: the front fighter, or the one with the strongest hit
  function pickTarget(us, key) {
    if (!us.length) return null;
    if (!key.startsWith('strongest')) return us[0];
    let best = us[0]; for (const u of us) if (u.atk > best.atk) best = u; return best;
  }
  class Match {
    constructor(cards, rules, A, B) { // A, B: {deck: [8 ids], level: number or one per card, seed}
      this.C = cards; this.R = rules; this.E = rules.eMs / 100; this.t = 0; this.uid = 0;
      this.army = [[[], [], []], [[], [], []]]; // army[side][stage]; the first one is the front fighter
      this.booked = [[0, 0, 0], [0, 0, 0]]; this.open = [true, true, true]; this.score = [0, 0];
      this.pend = []; this.zones = []; this.next = INF; this.first = 0; this.leader = -1; this.win = null; this.log = null; this.peak = 0;
      this.hit = []; this.moves = [];
      this.p = [A, B].map(d => {
        const r = rng(d.seed), h = d.deck.slice();
        for (let i = h.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [h[i], h[j]] = [h[j], h[i]] }
        const lv = d.deck.reduce((o, id, i) => (o[id] = Array.isArray(d.level) ? d.level[i] : d.level, o), {});
        return { hand: h.slice(0, 4), q: h.slice(4), en: rules.start * this.E, spent: 0, plays: 0, tricks: 0, leak: 0, lv, avg: d.deck.reduce((a, id) => a + lv[id], 0) / d.deck.length, opens: 0, answers: 0 };
      });
      // both players always get the same rides
      const avg = (this.p[0].avg + this.p[1].avg) / 2, f = Math.round(rules.rideLv ? rules.ride * HP * (HP + rules.rideLv * (avg - 1)) / (HP + rules.rideLv * 14) : rules.ride * HP);
      this.max = [f, f]; this.hp = [[f, f, f], [f, f, f]];
    }
    energy(s) { return this.p[s].en / this.E }
    z(s, id) { return HP + this.R.lvStep * (this.p[s].lv[id] - 1) }
    mulAt(t) { const q = this.R.ramp, n = Math.max(0, Math.floor((t - q.from) / q.per) + 1); return Math.min(q.max || INF, q.times ? q.times ** n : 1 + n * q.add) } // how hard fighters hit rides at time t
    mul() { return this.mulAt(this.t) }
    mulr() { return Math.min(this.mul(), this.R.trickMax) }                                                                     // Tricks on rides
    room(s, l) { return this.R.slots - this.army[s][l].length - this.booked[s][l] }
    can(s, id, l) {
      const c = this.C[id], p = this.p[s];
      if (this.win !== null || !p.hand.includes(id) || c.cost * this.E > p.en + 1e-9 || !this.open[l]) return false;
      if (!c.trick) return this.room(s, l) >= c.count;
      return !c.own || this.army[s][l].length > 0;
    }
    // the rivals a Trick would hit if it were dropped on stage l now (an empty list = it hits the ride)
    targets(s, c, l) {
      const foe = this.army[1 - s];
      if (!c.target) return [];
      if (c.target === 'pull') { let b = null; for (let k = 0; k < 3; k++) if (k !== l && this.open[k]) for (const u of foe[k]) if (!b || u.atk > b.atk) b = u; b = b || pickTarget(foe[l], 'strongest'); return b ? [b] : [] }
      if (c.wide) return [0, 1, 2].flatMap(k => this.open[k] ? foe[k] : []);
      if (AREA[c.target]) return foe[l];
      const u = pickTarget(foe[l], c.target); return u ? [u] : [];
    }
    // Plays a card. `aim`: the rival fighter the player chose for a single-target Trick. Returns false, and costs nothing, when that fighter is gone.
    play(s, id, l, aim) {
      const c = this.C[id], p = this.p[s]; let lock = null;
      if (aim && c.aimed) { if (!aim.live || aim.s === s || aim.l !== l) return false; lock = aim }
      else if (c.target === 'pull' || c.aimed) lock = this.targets(s, c, l)[0] || null;
      p.hand.splice(p.hand.indexOf(id), 1); p.q.push(id); p.en -= c.cost * this.E; p.spent += c.cost; p.plays++;
      if (c.trick) p.tricks++; else { if (this.army[1 - s][l].length) p.answers++; else p.opens++; this.booked[s][l] += c.count }
      const b = this.R.beat, t = c.trick ? this.t + this.R.trick : Math.ceil((this.t + this.R.settle - 2) / b) * b;
      this.book({ t, s, c, l, lock, z: this.z(s, id), draw: true });
      if (this.log) this.log.push({ t: this.t, k: 'play', s, id, l, lock: lock && lock.id, due: t });
      return true;
    }
    book(e) { let i = this.pend.length; while (i > 0 && this.pend[i - 1].t > e.t) i--; this.pend.splice(i, 0, e); if (e.t < this.next) this.next = e.t }
    refund(s, l, c) { const p = this.p[s]; if (this.R.back) { p.en = Math.min(this.R.cap * this.E, p.en + c.cost * this.E); p.spent -= c.cost } if (this.log) this.log.push({ t: this.t, k: 'late', s, l, id: c.id, back: this.R.back ? c.cost : 0 }) }
    summon(u, c) { // a helper takes its place now and appears a second later, on the beat
      if (this.room(u.s, u.l) < 1) return;
      const b = this.R.beat; this.booked[u.s][u.l]++; this.book({ t: Math.ceil((this.t + this.R.summon) / b) * b, s: u.s, c, l: u.l, lock: null, z: u.z, draw: false });
    }
    unit(c, s, l, z, g) { const hp = Math.round(c.hp * z); return { id: ++this.uid, c, s, l, z, hp, max: hp, atk: Math.round(c.atk * z), sh: Math.round(c.shield * z), start: this.t, end: INF, pulse: c.pulse ? this.t + c.pulse.step : INF, st: 0, fz: 0, live: true, g, d: 0, h: 0, on: false } }
    enter(u) { const a = this.army[u.s][u.l]; let i = a.length; if (!u.c.raid) while (i > 0 && a[i - 1].c.raid) i--; a.splice(i, 0, u) } // somebody who runs to the ride never stands in front
    touch(u) { if (!u.on) { u.on = true; this.hit.push(u) } }
    dmg(u, n, why, by) { if (!u.live) return; this.touch(u); u.d += n; if (this.log) this.log.push({ t: this.t, k: 'dmg', u: u.id, s: u.s, l: u.l, n, why, by }) }
    mend(u, n) { if (!u.live) return; this.touch(u); u.h += n }
    ride(s, l, n, why, by) { n = Math.round(n); this.hp[s][l] -= n; if (this.log) this.log.push({ t: this.t, k: 'ride', s, l, n, why, by }) } // side s loses ride health
    front(s, l, n, why, by) { const f = this.army[1 - s][l]; if (f.length) this.dmg(f[0], n, why, by); else this.ride(1 - s, l, n * this.mul(), why, by) } // the front rival, or the ride when nobody stands there
    halt(u, e) { // stunned or frozen: the fighter is paused, so its next ability comes that much later too
      const old = Math.max(this.t, u.st, u.fz), k = e.op === 'freeze' ? 'fz' : 'st'; u[k] = Math.max(u[k], this.t + e.len);
      const more = Math.max(u.st, u.fz) - old; if (more > 0 && u.pulse < INF) { const b = this.R.beat; u.pulse = Math.ceil((u.pulse + more) / b) * b }
      if (this.log) this.log.push({ t: this.t, k: e.op, u: u.id });
    }
    effect(e, s, l, z, src, lock, by) {
      const us = this.army[s][l], foe = this.army[1 - s][l], A = Math.round(e.amount * z), tr = e.trigger === 'trick' || e.trigger === 'zone';
      switch (e.op) {
        case 'damage':
          if (e.target === 'front_or_ride') this.front(s, l, A, e.trigger, by);
          else if (lock) this.dmg(lock, A, 'trick', by);
          else if (tr && !foe.length) this.ride(1 - s, l, A * this.mulr(), 'trick', by);
          else if (AREA[e.target]) for (const u of foe) this.dmg(u, A, tr ? 'trick' : e.trigger, by);
          break;
        case 'encore': for (const u of us) this.mend(u, A); break;
        case 'heal': for (const u of us) this.mend(u, A); break;
        case 'push': { const u = lock || (tr ? null : foe[0]); if (u) this.moves.push([u, -1]); break }
        case 'pull': if (lock) this.moves.push([lock, l]); break;
        case 'freeze': case 'startle': if (lock) this.halt(lock, e); else if (AREA[e.target]) for (const u of foe) this.halt(u, e); else if (foe.length) this.halt(pickTarget(foe, e.target), e); break;
        case 'spawn': case 'rebirth': this.summon(src, e.unit); break;
        case 'crescendo': { const a = Math.min(Math.round(e.cap * z), src.atk + A); if (a > src.atk) { src.atk = a; if (this.log) this.log.push({ t: this.t, k: 'grow', u: src.id }) } break }
      }
    }
    // adds up everything that happened to every fighter, then removes the knocked out ones; their last acts belong to the same moment
    settle() {
      while (this.hit.length) {
        const list = this.hit, fin = []; this.hit = []; let any = false;
        for (const u of list) { u.on = false; const d = Math.max(0, u.d - u.sh); u.sh = Math.max(0, u.sh - u.d); const low = u.hp - d; u.hp = Math.min(u.max, low + u.h); if (this.log && u.h && u.hp > low && u.hp > 0) this.log.push({ t: this.t, k: 'heal', u: u.id, n: u.hp - low }); u.d = u.h = 0; if (u.hp <= 0) { u.live = false; any = true; if (u.c.cast.finale) fin.push(u); if (this.log) this.log.push({ t: this.t, k: 'out', u: u.id, s: u.s, l: u.l, ko: true }) } }
        if (any) for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) { const a = this.army[s][l]; if (a.length && a.some(u => !u.live)) this.army[s][l] = a.filter(u => u.live) }
        for (const u of fin) for (const e of u.c.cast.finale) this.effect(e, u.s, u.l, u.z, u, null, u.c.id);
      }
    }
    dest(u) { let k = -1; for (let q = 0; q < 3; q++) if (q !== u.l && this.open[q] && this.room(u.s, q) > 0 && (k < 0 || this.army[u.s][q].length < this.army[u.s][k].length)) k = q; return k } // a pushed fighter goes to the open stage with the fewest of its friends
    resolve() {
      const t = this.t, R = this.R, W0 = R.warm; this.next = INF;
      // ---- 1. cards and abilities
      const due = [], fire = [];
      while (this.pend.length && this.pend[0].t <= t) {
        const e = this.pend.shift(), { s, c, l, z } = e;
        if (e.draw) { const p = this.p[s]; if (p.q.length) p.hand.push(p.q.shift()) }
        if (!c.trick) this.booked[s][l] -= c.count;
        if (!this.open[l] && !c.wide) { if (e.draw) this.refund(s, l, c); continue }
        if (c.trick) { due.push([e, null]); continue }
        const g = ++this.uid; for (let i = 0; i < c.count; i++) { const u = this.unit(c, s, l, z, g); u.i = i; this.enter(u); if (c.cast.entrance) due.push([e, u]); if (this.log) this.log.push({ t, k: 'in', u: u.id, s, l }) }
      }
      for (let l = 0; l < 3; l++) if (this.open[l]) for (let s = 0; s < 2; s++) { const a = this.army[s][l]; if (a.length > this.peak) this.peak = a.length; for (const u of a) if (t >= u.pulse && t >= u.st && t >= u.fz) { fire.push(u); u.pulse = t + u.c.pulse.step } }
      for (const [e, u] of due) {
        const { s, c, l, z } = e, lock = e.lock && e.lock.live ? e.lock : c.aimed || c.target === 'pull' ? pickTarget(this.army[1 - s][l], c.target === 'pull' ? 'strongest' : c.target) : null; // somebody who lands in this very moment on a stage that was empty is hit like anybody else
        if (c.cast.zone) { // the same cloud or song again on the same stage starts afresh
          const old = this.zones.findIndex(q => q.s === s && q.l === l && q.c === c); if (old >= 0) { const q = this.zones[old], a = t - q.t; if (q.e.op === 'damage' && a > 0 && a % q.e.step === 0) this.effect(q.e, s, l, q.z, null, null, c.id); this.zones.splice(old, 1) }
          this.zones.push({ s, l, c, t, e: c.cast.zone[0], z }); if (this.log) this.log.push({ t, k: 'zone', s, l, id: c.id }); continue;
        }
        for (const fx of c.cast[c.trick ? 'trick' : 'entrance']) if (c.wide) { for (let k = 0; k < 3; k++) if (this.open[k]) this.effect(fx, s, k, z, u, null, c.id) } else this.effect(fx, s, l, z, u, lock, c.id);
        if (this.log && c.trick) this.log.push({ t, k: 'cast', s, l, id: c.id, lock: lock && lock.id });
      }
      const amp = [[0, 0, 0], [0, 0, 0]];
      if (this.zones.length) this.zones = this.zones.filter(q => {
        const a = t - q.t; if (!this.open[q.l]) return false;
        if (q.e.op === 'amp') { if (a < q.e.len) amp[q.s][q.l] = q.e.pct * q.z / R.ampLv } else if (a && a <= q.e.len && a % q.e.step === 0) this.effect(q.e, q.s, q.l, q.z, null, null, q.c.id);
        if (a >= q.e.len) return false; if (q.e.op !== 'amp') this.next = Math.min(this.next, t + q.e.step - a % q.e.step); return true;
      });
      for (const u of fire) this.effect(u.c.pulse, u.s, u.l, u.z, u, null, u.c.id);
      this.settle();
      // ---- 2. hits: everybody hits from where they stand, whoever is in front, or the ride if nobody is
      const blow = [];
      for (let l = 0; l < 3; l++) if (this.open[l]) for (let s = 0; s < 2; s++) {
        const us = this.army[s][l]; if (!us.length) continue;
        let au = null, top = 0, two = 0; for (const u of us) if (u.c.aura && t >= u.st && t >= u.fz) { const p = u.c.aura.pct; if (p > top) { two = top; top = p; au = u } else if (p > two) two = p } // only the largest boost counts, and nobody boosts themselves
        const foe = this.army[1 - s][l], m = this.mul(); let n = 0, raid = 0;
        for (const u of us) {
          const a = t - u.start; if (a < W0 || (a - W0) % SEC || t < u.st || t < u.fz) continue;
          const k = Math.max(u === au ? two : top, amp[s][l]), h = u.atk + Math.round(k * u.atk), free = u.c.raid || !foe.length; if (free) raid += h; else n += h;
          if (this.log && h) this.log.push({ t, k: 'swing', u: u.id, s, l, n: h, to: free ? 0 : foe[0].id, ride: free, eff: free ? h * m : h });
        }
        if (n || raid) blow.push([s, l, n, raid, foe[0], m]);
      }
      for (const [s, l, n, raid, f, m] of blow) {
        if (n) { if (this.log) { const k = Math.min(1, (f.hp + f.sh) / n); if (k < 1) for (const e of this.log) if (e.k === 'swing' && e.t === t && e.s === s && e.l === l && !e.ride) e.eff = Math.round(e.n * k) } this.dmg(f, n, 'hit') }
        if (raid) this.ride(1 - s, l, raid * m, 'hit');
      }
      this.settle();
      // ---- 3. pushes and pulls: one move per fighter, a pull before a push
      if (this.moves.length) {
        const go = new Map(); for (const [u, k] of this.moves) if (u.live && (k >= 0 || !go.has(u))) go.set(u, k); this.moves = [];
        for (const [u, to] of [...go].sort((a, b) => a[0].id - b[0].id)) {
          const k = to < 0 ? this.dest(u) : to; if (k < 0 || k === u.l || !this.open[k] || this.room(u.s, k) < 1 || !this.open[u.l]) { if (this.log && k !== u.l) this.log.push({ t, k: 'stuck', u: u.id, s: u.s, l: u.l }); continue }
          const from = u.l, a = this.army[u.s]; a[from] = a[from].filter(x => x !== u); u.l = k; this.enter(u); if (this.log) this.log.push({ t, k: 'move', u: u.id, s: u.s, l: k, from });
        }
      }
      // ---- 4. rides
      const was = this.first; for (let l = 0; l < 3; l++) if (this.open[l]) {
        const a = this.hp[0][l] <= 0, b = this.hp[1][l] <= 0; if (!a && !b) continue;
        this.open[l] = false; if (a) { this.hp[0][l] = 0; this.score[1]++ } if (b) { this.hp[1][l] = 0; this.score[0]++ } if (!this.first) this.first = t;
        if (this.log) this.log.push({ t, k: 'close', w: a && b ? 2 : a ? 1 : 0, l });
        for (let s = 0; s < 2; s++) { for (const u of this.army[s][l]) u.live = false; this.army[s][l] = [] }
      }
      if (!was && this.first && this.score[0] !== this.score[1]) this.leader = this.score[1] > this.score[0] ? 1 : 0;
      // ---- when does something happen next?
      for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) for (const u of this.army[s][l]) { const a = t - u.start, h = a < W0 ? u.start + W0 : t + SEC - (a - W0) % SEC; if (h < this.next) this.next = h; if (u.pulse < this.next) this.next = Math.max(t + 1, u.pulse) }
      if (this.pend.length) this.next = Math.min(this.next, this.pend[0].t);
    }
    tick(to) { // advances to time `to` and resolves everything due on the way
      while (this.win === null && this.t < to) {
        const R = this.R; let n = Math.min(to, this.next, this.t < R.end ? R.end : INF), m = 1;
        if (R.eSteps) { for (const [a, k] of R.eSteps) if (this.t >= a) m = k; for (const [a] of R.eSteps) if (this.t < a && a < n) n = a }
        const dt = (n - this.t) * m, c = R.cap * this.E; for (const p of this.p) { p.en += dt; if (p.en > c) { p.leak += p.en - c; p.en = c } }
        this.t = n; if (n >= this.next) this.resolve(); this.judge();
      }
    }
    left(s) { let v = 0; for (let l = 0; l < 3; l++) if (this.open[l]) v += Math.max(1, Math.round(this.hp[s][l] / SHOW)); return v } // ride health left, exactly as the screen shows it
    // more broken rides win; if that is equal, more ride health left; if that is equal too, a draw
    judge() {
      const [x, y] = this.score, over = Math.max(x, y) >= this.R.need; if (this.win !== null || !over && this.t < this.R.end) return;
      const d = x - y || this.left(0) - this.left(1); this.win = d > 0 ? 0 : d < 0 ? 1 : -1; this.why = over ? 'two' : 'limit'; this.by = x !== y ? 'rides' : d ? 'health' : 'equal';
    }
  }
  const API = { HP, SEC, SHOW, INF, RULES, rng, hash, compile, pickTarget, Match, AREA };
  if (typeof module !== 'undefined') module.exports = API; else root.CombatS = API;
})(typeof window !== 'undefined' ? window : globalThis);
