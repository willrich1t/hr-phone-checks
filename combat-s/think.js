/* The rivals that think ahead (Master, Legend). Before every card they imagine many ways the match could go on, for every sensible card and stage and for waiting, and take the one that wins most often.
   They know only what a person at the table can know:
     - the board, their own hand, and the cards the rival has already shown. Every card not seen yet is guessed anew in every imagined match, from all cards a deck may hold
     - the rival's Energy, because everybody starts with the same and every card shows its price. `count: 1` counts exactly (Legend), otherwise the guess is up to one Energy off (Master)
     - where the shown cards are in the rival's cycle, but only with `count: 1`
     - not even their own next card, until every card of the deck has been in their hand once */
(function (root) {
  'use strict';
  const K = typeof module !== 'undefined' ? require('./core.js') : root.CombatS, P = typeof module !== 'undefined' ? require(process.env.PILOT || './pilot.js') : root.CombatPilot;
  // a copy of the match to play on in one's head. Fighters are copied field by field in the engine's order, so that the browser treats copies like originals (about three times as quick as a loop over the fields)
  const twin = u => { const v = { id: u.id, c: u.c, s: u.s, l: u.l, z: u.z, hp: u.hp, max: u.max, atk: u.atk, sh: u.sh, start: u.start, end: u.end, pulse: u.pulse, st: u.st, fz: u.fz, live: u.live, g: u.g, d: u.d, h: u.h, on: u.on }; if (u.i !== undefined) v.i = u.i; return v };
  function clone(g) {
    const h = Object.create(K.Match.prototype), a = g.army; h.C = g.C; h.R = g.R; h.E = g.E; h.t = g.t; h.uid = g.uid;
    h.army = [[a[0][0].map(twin), a[0][1].map(twin), a[0][2].map(twin)], [a[1][0].map(twin), a[1][1].map(twin), a[1][2].map(twin)]];
    h.booked = [g.booked[0].slice(), g.booked[1].slice()]; h.open = g.open.slice(); h.score = g.score.slice(); h.pend = []; h.zones = g.zones.map(z => ({ s: z.s, l: z.l, c: z.c, t: z.t, e: z.e, z: z.z })); h.next = g.next; h.first = g.first; h.leader = g.leader; h.win = g.win; h.log = null; h.peak = g.peak; h.hit = []; h.moves = [];
    h.p = g.p.map(p => ({ hand: p.hand.slice(), q: p.q.slice(), en: p.en, spent: p.spent, plays: p.plays, tricks: p.tricks, leak: p.leak, lv: p.lv, avg: p.avg, opens: p.opens, answers: p.answers })); h.max = g.max; h.hp = [g.hp[0].slice(), g.hp[1].slice()];
    for (const e of g.pend) { const f = { ...e }; if (e.lock) { const { s, l } = e.lock, k = a[s][l].indexOf(e.lock); f.lock = k >= 0 ? h.army[s][l][k] : twin(e.lock) } h.pend.push(f) } return h;
  }
  class Thinker {
    constructor(o = {}) { this.o = { n: 10, far: 100, every: 15, n0: 10, first1: .074, keepOld: .5, sure: .25, keep: 6, count: 0, ms: 0, first: 0, ...o }; this.o.w = { ...this.o.w, first: 0, gap: 0 }; this.o.roll = { ...this.o.w, slow: 16, vary: 9, ...this.o.roll }; // the imagined players look at the board a little less often, that is twice as quick and just as good
      this.r = K.rng((o.seed || 1) ^ 0x77); this.next = 4 + Math.floor(this.r() * 8); this.last = -99; this.start = this.o.first * 10 * (.75 + .5 * this.r()); this.stat = { open: 0, block: 0, join: 0, trick: 0, wait: 0 }; this.shown = new Set(); this.had = new Set(); this.n = 0; this.pool = null }
    // what has been seen so far: the rival's played cards and the own hand
    watch(g, s) { const p = g.p[1 - s], k = Math.min(p.plays - this.n, p.q.length); for (let i = 0; i < k; i++) this.shown.add(p.q[p.q.length - 1 - i]); this.n = p.plays; for (const id of g.p[s].hand) this.had.add(id) }
    // the match as a person sees it, with everything unknown filled in at random
    guess(g, s, r) {
      const h = clone(g), q = h.p[1 - s], me = h.p[s], n = q.hand.length, all = q.hand.concat(q.q), known = this.shown, C = g.C; this.pool = this.pool || Object.keys(C).filter(i => C[i].n > 0);
      let f = 0; for (const id of all) if (known.has(id) && !C[id].trick) f++; let hidden = 0; for (const id of all) if (!known.has(id)) hidden++;
      const got = new Set(known), fill = []; while (fill.length < hidden) { const id = this.pool[Math.floor(r() * this.pool.length)], c = C[id]; if (got.has(id) || c.trick && 3 - f >= hidden - fill.length) continue; got.add(id); fill.push(id); if (!c.trick) f++ } // a deck holds at least 3 fighters
      if (hidden) { q.lv = { ...q.lv }; for (const id of fill) q.lv[id] = q.avg } for (let i = 0; i < 8 && i < all.length; i++) if (!known.has(all[i])) all[i] = fill.pop();
      if (!this.o.count) { for (let a = all.length - 1; a > 0; a--) { const b = Math.floor(r() * (a + 1));[all[a], all[b]] = [all[b], all[a]] } q.en = Math.max(0, Math.min(g.R.cap * g.E, q.en + (r() * 2 - 1) * g.E)) }
      q.hand = all.slice(0, n); q.q = all.slice(n);
      const free = []; me.q.forEach((id, i) => { if (!this.had.has(id)) free.push(i) }); const mine = free.map(i => me.q[i]).sort(); for (const i of free) me.q[i] = mine.splice(Math.floor(r() * mine.length), 1)[0]; // the own next cards, in any order
      return h;
    }
    // every card on every stage and every target, best first at first sight; the same card on two equal stages is one idea
    options(g, s) { const m = this.me = this.me || new P.Pilot({ ...this.o.w, miss: 0 }, 9), all = m.list(g, s), l = []; for (const x of all) { if (l.length >= this.o.keep) break; if (!l.some(y => y.id === x.id && Math.abs(y.v - x.v) < 1e-9)) l.push(x) } l.now = all.now; return l }
    // the same imagined player again, with fresh dice
    hire(k, w, seed) { const p = this[k]; if (p && p.again) return p.again(seed); return this[k] = new P.Pilot(w, seed) }
    choose(g, s) {
      const o = this.o; this.watch(g, s); if (g.t < this.start) return null; const t0 = o.ms ? Date.now() : 0, all = this.options(g, s); if (!all.length) return null;
      this.eye = this.eye || new P.Pilot({ ...o.w, ...(P.NETS && P.NETS.value ? { net: 'value' } : {}) }, 9); // says how good a position is
      const opts = [null, ...all], N = opts.length, sum = new Float64Array(N), cnt = new Float64Array(N), base = Math.floor(this.r() * 1e9), w = o.roll, key = x => x.id + x.l + (x.aim || ''), old = this.memo && g.t - this.memo.t < 40 ? this.memo.m : null; let live = opts.map((_, i) => i).slice(1);
      const itch = o.first1 * this.me.restless(g, s, g.energy(s), g.t); // nobody sits in front of a full bar for long
      const go = (i, k) => { // one imagined future: play option i, then both sides go on with quick habits; after `far` tenths of a second the judge says who is ahead
        const h = this.guess(g, s, K.rng(base + k * 7919)), A = this.hire('pa', w, base + k * 31 + 1), B = this.hire('pb', w, base + k * 17 + 2), x = opts[i], r = K.rng(base + k * 13 + 3);
        A.next = g.t + (x ? 9 : o.every); B.next = g.t + 1 + Math.floor(r() * 12); if (x) h.play(s, x.id, x.l, x.aim ? h.army[1 - s][x.l].find(u => u.id === x.aim) : undefined);
        const stop = o.far ? g.t + o.far : K.INF; while (h.win === null) { h.tick(Math.min(A.next, B.next, stop)); if (h.win !== null || h.t >= stop) break; A.act(h, s); B.act(h, 1 - s) }
        return h.win === null ? 1 / (1 + Math.exp(-this.eye.look0(h, s))) : h.win === s ? 1 - .0001 * (h.t - g.t) : h.win < 0 ? .5 : .0001 * (h.t - g.t);
      };
      // how much better than waiting? The first instinct counts like `n0` futures, what it thought a moment ago counts a little too
      const good = i => { let a = sum[i], n = cnt[i]; const q = old && old.get(key(opts[i])); if (q) { a += q.d * q.n * o.keepOld; n += q.n * o.keepOld } return (a + o.n0 * o.first1 * opts[i].v) / (n + o.n0) };
      let k = 0; for (const [upTo, stay] of [[Math.ceil(o.n / 4), .5], [Math.ceil(o.n / 2), .5], [o.n, 0]]) { for (; k < upTo; k++) { const z = go(0, k); for (const i of live) { sum[i] += go(i, k) - z; cnt[i]++ } if (o.ms && Date.now() - t0 > o.ms) { k = o.n; break } } live.sort((a, b) => good(b) - good(a)); if (stay) { live = live.slice(0, Math.max(3, Math.ceil(live.length * stay))); if (o.sure) { const x = good(live[0]), y = live.length > 1 ? good(live[1]) : -1, z = o.sure / Math.sqrt(k); if (x < -z || x > z && x - y > z) break } } }
      const i = live[0], b = good(i) > -itch ? opts[i] : null; if (b) { this.last = g.t; this.memo = null } else { const m = new Map(); for (let i = 1; i < N; i++) { const q = old && old.get(key(opts[i])), u = q ? q.n * o.keepOld : 0; m.set(key(opts[i]), { d: (sum[i] + (q ? q.d * u : 0)) / Math.max(1, cnt[i] + u), n: cnt[i] + u }) } this.memo = { t: g.t, m } }
      return b ? [b.id, b.l, b.aim] : null;
    }
    act(g, s) {
      if (g.t < this.next) return; const m = this.choose(g, s); this.next = g.t + (m ? 9 : this.o.every); if (!m) { this.stat.wait++; return }
      const c = g.C[m[0]]; if (c.trick) this.stat.trick++; else if (g.army[1 - s][m[1]].length) this.stat.block++; else if (g.army[s][m[1]].length) this.stat.join++; else this.stat.open++;
      g.play(s, m[0], m[1], m[2] ? g.army[1 - s][m[1]].find(u => u.id === m[2]) : undefined);
    }
  }
  const API = { Thinker, clone }; if (typeof module !== 'undefined') module.exports = API; else root.CombatThink = API;
})(typeof window !== 'undefined' ? window : globalThis);
