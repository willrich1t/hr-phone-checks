/* What every event of the match engine looks, sounds and feels like. The engine writes a list (g.log) in every tenth of a second; this file turns it into effects and empties it. */
'use strict';
(() => {
const hh = (r) => F.hh(r),
  RY = (s) => F.RY(s),
  HY = (s) => F.HY(s),
  mid = (r) => F.mid(r),
  spotOn = (...a) => F.spotOn(...a),
  hitNum = (...a) => F.hitNum(...a);
const P2 = (n) => String(n).padStart(2, '0'),
  dK = (c) => (c.n < 0 ? (c.id === 'marcher' ? 'u_marcher' : c.id === 'phoenix_reborn' ? 'u_phoenix' : 'u_bouncer') : 'd' + P2(c.n)),
  shown = (n) => Math.round(n / 7),
  heavy = (c) => (BIG.has(c.id) || c.cat === 'attraction' ? 2 : c.cost >= 4 && c.count < 2 ? 1 : 0),
  OWNC = '#ffffff',
  LOSSC = '#ff9aa5';
let lastSec = 0;
// fighters hit rides harder from now on: a ring and the new number on every ride, a line beside the clock, a sound. From step to step it gets warmer, higher and louder. Nothing covers the fight (owner's rule D-209)
F.step = (m) => {
  F.minute();
  tellLine(`Hits on rides now count ×${m}`, { ms: 3200, gold: true });
  // every step a little higher and louder than the one before, and more people cheer; the last one has its own sound
  const k = F.heat(m),
    end = k >= 1;
  Snd.play(end ? 'last' : 'hype', { v: 0.48 + 0.17 * k, rate: end ? 1 : 1 + 0.2 * k, duck: 0.8, top: 1 });
  Snd.play('crowd', { v: 0.1 + 0.24 * k, wait: 0.12, top: 1 });
  Buzz(end ? [30, 50, 30] : 18);
};
function events() {
  F.fresh();
  const now = performance.now(),
    log = g.log,
    fall = g.score[0] > 1 || g.score[1] > 1 || g.win !== null;
  // who was hit by which card in this moment, so that one effect can reach all its targets
  const did = [],
    moves = new Map(),
    outs = new Set(),
    drums = [0, 0],
    first = new Set(),
    felled = new Set(); // the stages on which rivals were knocked out in this moment
  let corn = false;
  for (const e of log) {
    if ((e.k === 'dmg' || e.k === 'ride') && e.by) did.push(e);
    else if (e.k === 'move') moves.set(e.u, e);
    else if (e.k === 'out') outs.add(e.u);
  }
  const reach = (id, why, s, l) =>
    did
      .filter((e) => e.by === id && e.why === why && e.s === 1 - s && (l === null || e.l === l))
      .map((e) => {
        const u = e.u && U.get(e.u);
        return u ? { x: u.x, y: u.y, h: hh(u), l: e.l, u: e.u } : { x: LX[e.l], y: RY(1 - s), h: 68, l: e.l, ride: 1 };
      });
  const seen = (us, l) => us.map((u) => [u.id, U.get(u.id)]).filter((q) => q[1]).map(([u, r]) => ({ x: r.x, y: r.y, h: hh(r), l, u }));
  const friends = (s, l) => seen(g.army[s][l], l);
  // an ability goes from the fighter to whatever it hit
  const act = (c, r, why, s, l, d, wait = 0) => {
    let q = reach(c.id, why, s, l);
    if (!q.length) {
      // stuns, ice and pushes write no damage: everybody it reaches, or the one in front, or the ride
      const e = why === 'pulse' ? c.pulse : (c.cast[why] || [])[0],
        mv = e && e.op === 'push' && [...moves.values()].find((m) => m.s === 1 - s && m.from === l),
        was = mv && U.get(mv.u);
      q = was ? [{ x: was.x, y: was.y, h: hh(was), l }] : seen(e && e.target === 'all_enemies' ? g.army[1 - s][l] : g.army[1 - s][l].slice(0, 1), l);
      if (!q.length) q = [{ x: LX[l], y: RY(1 - s), h: 68, l }];
    }
    const b = q[0];
    F.add({ k: 'act', id: c.id, s, a: [r.x, mid(r)], b: [b.x, b.y - b.h * 0.45], x0: LX[l], q: why === 'heal' ? friends(s, l) : q, aim: why === 'heal' ? 0 : 1, src: r.o && r.o.live ? r.o.id : 0, d, t: now + wait });
  };
  for (const e of log) {
    const u = e.u && U.get(e.u);
    if (e.k === 'in') {
      const army = g.army[e.s][e.l],
        i = Math.max(0, army.findIndex((x) => x.id === e.u)),
        o = army[i] && army[i].id === e.u ? army[i] : null,
        [x, y] = spot(e.s, e.l, i);
      U.set(e.u, { x, y, s: e.s, l: e.l, o, key: o ? keyOf(o) : null, clip: 'idle', ct: 0, at: now, land: now, bob: e.u & 1, pl: o ? o.pulse : 0 });
      if (!o) continue;
      const c = o.c,
        r = U.get(e.u),
        w = heavy(c),
        touch = now + 130; // the feet reach the floor
      F.add({ k: 'land', x, y, s: e.s, w, t: touch, d: [420, 480, 640][w] });
      F.add({ k: 'sign', id: c.id, x, y, w, sd: e.u, t: touch, d: 560 });
      if (w > 1) {
        F.add({ k: 'decal', name: 'crack-floor', x, y: y + 2, w: 96, al: 0.75, t: touch, d: 1900 });
        F.kick(4.5, 130);
      }
      if (!first.has(c.id + e.s)) {
        first.add(c.id + e.s);
        const v = e.s ? 0.42 : 0.64;
        Snd.play(dK(c), { v, lane: e.l, cd: 60 });
        Snd.play(['land', 'land2', 'land3'][w], { v: v * [0.45, 0.6, 0.85][w], lane: e.l, cd: 60, wait: 0.1, rate: 0.96 + 0.02 * (e.u % 5) });
        if (!e.s && w > 1) Buzz([0, 110, 26]);
        const en = c.cast.entrance && c.cast.entrance[0];
        if (en && en.op !== 'heal') act(c, r, 'entrance', e.s, e.l, 640, 60);
        else if (en) act(c, r, 'heal', e.s, e.l, 700, 80);
        if (c.id === 'phoenix_reborn') F.add({ k: 'act', id: 'phoenix_chick', s: e.s, a: [x, y - 24], b: [x, y - 24], d: 700 });
      }
    } else if (e.k === 'swing' && u) {
      if (!u.o) continue;
      const id = u.o.c.id,
        big = Math.min(1, e.n / ZL / 16),
        foe = e.to ? g.army[1 - e.s][e.l].find((x) => x.id === e.to) || { id: e.to } : null,
        b = spotOn(u.o, foe, e.s, e.l);
      stat.by[e.s + id] = (stat.by[e.s + id] || 0) + (e.eff || 0);
      F.cut('shot', (f) => f.uid !== e.u);
      if (u.went !== 2) {
        u.clip = 'hit';
        u.ct = now - 200;
      }
      // the lowest steps leave out the sparks of the fighters behind the first two
      if (F.Q > 0.5 || g.army[e.s][e.l].findIndex((x) => x.id === e.u) < 2) F.add({ k: 'imp', id, x: b[0], y: b[1], z: 6.5 + 6 * big, m: big, i: e.u, s: e.s, d: 200 + 60 * big });
      if (drums[e.s]++ < 3)
        Snd.hit(u.o.c, { v: (e.s ? 0.2 : 0.28) * (0.7 + 0.6 * big), lane: e.l, u: e.u, i: drums[e.s] - 1, m: big });
    } else if (e.k === 'dmg' && u) {
      const top = u.o ? u.o.max : 1;
      u.hurt = now;
      u.blow = Math.min(1, e.n / top / 0.22);
      if (u.o && u.dome) Snd.play('block', { v: 0.32, lane: u.l, cd: 300 });
      if (e.why === 'hit') continue;
      u.clip = 'ouch';
      u.ct = now;
      const dead = outs.has(e.u),
        tr = e.why === 'trick',
        last = tr && C[e.by] && C[e.by].cast.zone; // a cloud hits every second: smaller numbers than a Trick that hits once
      if (e.n >= ZL * 3) hitNum(u.x, u.y - hh(u) * 0.45, '-' + shown(e.n), dead ? '#ffd257' : e.s ? OWNC : LOSSC, last ? 15 : tr ? 19 : 16, tr ? 0 : 130, 0, e.u);
      if (last && e.by === 'popcorn_blast' && !corn) {
        corn = true;
        for (let i = 0; i < 3; i++) Snd.play('pop', { v: 0.13, rate: 1.45 + 0.2 * i, lane: u.l, wait: 0.07 * i });
      }
    } else if (e.k === 'ride') {
      const f = g.hp[e.s][e.l] / g.max[e.s],
        part = e.n / g.max[e.s],
        tr = e.why !== 'hit',
        x = LX[e.l];
      shake[e.s][e.l] = now;
      if (e.s === 0) stat.mine += e.n;
      if (e.why === 'trick') hitNum(x, HY(e.s), '-' + shown(e.n), e.s ? '#ffe08a' : LOSSC, 23);
      else if (tr) hitNum(x, HY(e.s), '-' + shown(e.n), e.s ? '#ffe08a' : LOSSC, 19, 130);
      else hurt[e.s][e.l] += e.n;
      F.add({ k: 'chips', x, y: HY(e.s), fy: RY(e.s), cnt: 2 + Math.min(8, Math.round(part * 60)), big: part > 0.09, sd: g.t & 63, up: e.s ? 0.6 : 1, d: 620 });
      Snd.play('ride', { v: 0.22 + 0.22 * Math.min(1, part * 8) + 0.1 * (1 - Math.max(0, f)), lane: e.l, cd: 90, rate: 1.12 - 0.27 * (1 - Math.max(0, f)) });
      if (part > 0.09) F.kick(3);
      const lv = f < 0.25 ? 2 : f < 0.55 ? 1 : 0;
      if (f > 0 && lv > cracked[e.s][e.l]) {
        cracked[e.s][e.l] = lv;
        Snd.play('crack', { v: 0.65, lane: e.l, rate: lv > 1 ? 0.84 : 1 });
        F.add({ k: 'chips', x, y: HY(e.s), fy: RY(e.s), big: true, sd: e.l * 9, up: e.s ? 0.6 : 1, cnt: 9, d: 760 });
        F.kick(3);
        if (lv > 1 && e.s === 0) {
          Snd.play('warn', { v: 0.5, cd: 4000 });
          Buzz(40);
        }
      }
    } else if (e.k === 'move' && u) {
      const [x1, y1] = spot(e.s, e.l, Math.max(0, g.army[e.s][e.l].findIndex((q) => q.id === e.u)));
      F.add({ k: 'trail', x: u.x, y: mid(u), fy: u.y, x1, d: 420 });
      F.add({ k: 'land', x: x1, y: y1, s: e.s, w: 0, t: now + 260, d: 420 });
      u.l = e.l;
      u.moved = now;
      Snd.play('push', { v: 0.45, lane: e.l, cd: 80 });
    } else if (e.k === 'freeze' && u) {
      u.ice = now;
      F.add({ k: 'burst', names: ['ice-shard-1', 'ice-shard-3', 'snowflake'], n: 7, u: e.u, x: u.x, y: mid(u), o: { v: 58, w: 15, g: 40, sd: e.u, spin: 4 }, d: 520 });
      Snd.play('frozen', { v: 0.42, lane: u.l, cd: 120 });
    } else if (e.k === 'startle' && u) {
      F.add({ k: 'burst', names: ['dizzy-star'], n: 5, u: e.u, x: u.x, y: u.y - hh(u), o: { v: 44, w: 15, sq: 0.6, sd: e.u, spin: 4 }, d: 460 });
      Snd.play('stunned', { v: 0.38, lane: u.l, cd: 120 });
    } else if (e.k === 'heal' && u) {
      u.healed = (u.healed || 0) + e.n;
      F.add({ k: 'plus', u: e.u, x: u.x, y: mid(u), d: 760 });
      if (e.n >= ZL * 3) hitNum(u.x, u.y - hh(u) * 0.45, '+' + shown(e.n), '#7dffa8', 16, 60, 0, e.u);
      Snd.play('heal', { v: e.n >= ZL * 12 ? 0.34 : 0.22, lane: u.l, cd: 200 });
    } else if (e.k === 'grow' && u) {
      F.add({ k: 'grow', u: e.u, x: u.x, y: u.y, d: 560 });
      Snd.play('grow', { v: 0.13, lane: u.l, cd: 260 });
    } else if (e.k === 'cast' || e.k === 'zone') {
      const c = C[e.id],
        kind = c.own || (e.k === 'zone' && c.cast.zone[0].op === 'amp'),
        ts = kind ? e.s : 1 - e.s, // whose side of the stage it lands on
        hits = kind ? friends(ts, e.l).map((q) => ({ ...q, l: e.l })) : reach(c.id, 'trick', e.s, c.wide || c.target === 'pull' ? null : e.l),
        q0 = e.lock && U.get(e.lock),
        only = hits.length === 1 || !!q0,
        t0 = q0 ? { x: q0.x, y: q0.y, h: hh(q0) } : hits[0],
        mv = e.lock && moves.get(e.lock),
        ride = hits.length && hits[0].ride;
      let x = LX[e.l],
        y = ts ? MID - 20 : MID + 104,
        b = 34;
      if (e.k === 'cast' && t0) {
        if (only || ride) {
          x = t0.x;
          y = t0.y;
          b = ride ? 36 : t0.h * 0.45;
        } else y = hits.reduce((a, q) => a + q.y, 0) / hits.length;
      }
      const pull = c.id === 'magnet_beam' && q0;
      // a Trick for the whole park shows on every open stage, where its targets stand
      const lanes = c.wide ? [0, 1, 2].filter((l) => g.open[l]).map((l) => {
        const on = hits.filter((h) => h.l === l);
        return { x: LX[l], y: on.length ? on.reduce((a, h) => a + h.y, 0) / on.length : y, l };
      }) : null;
      if (e.k === 'zone' && !kind) {
        const q = F.lies({ s: e.s, l: e.l, c });
        y = q[1] - 6;
      }
      const f = {
        k: 'trick',
        lanes,
        id: c.id,
        s: e.s,
        l: e.l,
        x: pull ? LX[e.l] : x,
        y: pull ? (ts ? MID - 12 : MID + 108) : y,
        b,
        from: pull ? q0.x : undefined,
        y0: pull ? q0.y : undefined,
        dir: mv ? Math.sign(LX[mv.l] - LX[mv.from]) || 1 : 1,
        q: hits.filter((h) => !h.ride),
        hits: hits.length ? hits : [{ x, y, l: e.l }],
        top: TOP + 8,
        h: BOT - TOP - 20,
        mid: MID - 20,
        sd: (g.t * 7) & 255,
        d: F.LEN[c.id],
      };
      F.add(f);
      const fl = F.T[c.id].floor;
      if (fl && e.k === 'cast') for (const o of lanes || [f]) F.add({ k: 'decal', name: fl[0], x: o.x, y: o.y + 2, w: fl[1], al: 0.9, d: fl[2] });
      if (F.T[c.id].shake) F.kick(F.T[c.id].shake);
      if (e.s) floats.push({ x: LX[e.l], y: Math.max(TOP + 150, (ride ? RY(0) - 96 : y - b * 2 - 34)), t: now, d: 1100, text: c.name, c: '#ffc2c8' });
      Snd.play('t' + P2(c.n), { v: e.s ? 0.62 : 0.85, lane: c.wide ? 1 : e.l, duck: 0.35, top: 1 });
      if (!e.s) Buzz(c.cost > 2 ? 26 : 16);
      if (c.own) Snd.play('heal', { v: 0.2, lane: e.l, cd: 200, wait: 0.12 });
    } else if (e.k === 'late') {
      floats.push({ x: LX[e.l], y: e.s ? MID - 80 : MID + 80, t: now, d: 1300, text: e.back ? `${e.back} Energy back` : 'Stage closed', c: '#fff' });
      if (e.back && !e.s) {
        F.add({ k: 'orb', x: LX[e.l], y: MID + 90, b: [W / 2, H - 20], cnt: e.back, d: 900 });
        Snd.play('back', { v: 0.4 });
      }
    } else if (e.k === 'stuck' && u) {
      floats.push({ x: u.x, y: u.y - hh(u) - 20, t: now, d: 900, text: 'No room to move', c: '#fff' });
      u.hurt = now;
    } else if (e.k === 'out' && u) {
      u.dead = now;
      u.ko = e.ko;
      if (e.ko && u.o) {
        const c = u.o.c,
          big = heavy(c) > 1;
        F.add({ k: 'ko', key: u.key, x: u.x, y: u.y, h: hh(u), s: u.s, vx: ((e.u % 5) - 2) * 14 + (e.u & 1 ? 9 : -9), big, sd: e.u, d: big ? 760 : 600 });
        const last = c.cast.finale;
        if (last) {
          const op = last[0].op;
          act(c, u, op === 'heal' ? 'heal' : 'finale', u.s, u.l, op === 'rebirth' ? 800 : 700, 40);
        }
        Snd.play(last ? 'finale' : big ? 'poof2' : 'poof', { v: big ? 0.52 : 0.42, lane: u.l, cd: 70 });
        if (big) F.kick(3.5);
        if (u.s) {
          kos++;
          combo = now - comboT < 1600 ? combo + 1 : 1;
          comboT = now;
          best = Math.max(best, combo);
          if (combo < 2) (felled.clear(), felled.add(u.l), Buzz(12));
          if (combo > 1) {
            foeMood('wow', 0.5);
            Buzz(25);
            Snd.play('pop', { v: 0.55, rate: Math.min(2, Math.pow(1.1225, combo - 1)), wait: 0.05 });
            if (combo > 2) Snd.play('stars', { v: 0.5, cd: 900 });
            felled.add(u.l);
          }
        }
      }
      U.delete(e.u);
    } else if (e.k === 'close') {
      closed[e.l] = { w: e.w, t: now };
      const sides = e.w === 2 ? [0, 1] : [e.w ? 0 : 1];
      say(e.w === 2 ? 'Both rides broke. Both of you win this stage.' : e.w ? 'Your ride broke. The rival wins a stage.' : 'You broke a ride and win a stage.');
      foeMood(e.w ? 'wow' : 'cry', 0.6);
      if (g.score[0] + g.score[1] === 1 && e.w === 1) stat.lostFirst = true;
      for (const s of sides) {
        F.add({ k: 'fall', l: e.l, s, x: LX[e.l], y: RY(s), good: !!s, d: 1650 });
        F.add({ k: 'decal', name: 'scorch', x: LX[e.l], y: RY(s) + 2, w: 116, al: 0.9, t: now + 110, d: 1400 });
      }
      F.kick(9, 110);
      F.kick(4, 260);
      if (fall) {
        fin = { t: now, l: e.l, s: e.w === 1 ? 0 : 1 };
      } else Snd.stage(e.w ? (auto ? 1 : -1) : 1);
      // the last break is shown at half speed, so its sounds come later too
      const at = (q) => (!fall || still ? q : q < 0.55 ? q * 2 : q + 0.55);
      Snd.play('fall', { v: 0.98, lane: e.l, duck: 1.3, top: 1, wait: at(0.08) });
      Snd.play('boom', { v: 0.8, top: 1, wait: at(0.1) });
      Snd.play('close', { v: 0.6, wait: at(0.72), top: 1 });
      Snd.play('crowd', { v: e.w === 1 ? 0.2 : 0.5, wait: 0.3, top: 1 });
      Buzz(fall ? [40, 50, 60, 50, 120] : [30, 40, 60]);
      for (const [id, q] of U)
        if (q.l === e.l) {
          if (q.o) F.add({ k: 'leave', key: q.key, x: q.x, y: q.y, h: hh(q), good: e.w === 2 || q.s === e.w, vx: ((id % 5) - 2) * 16 + (id & 1 ? 8 : -8), d: 1150 });
          U.delete(id);
        }
    }
  }
  log.length = 0;
  // several knockouts in a row: one word with the highest number, never two of them above each other
  if (felled.size && combo > 1) {
    // over the middle when several stages are concerned, but never on a closed curtain: its own words stand there
    const open = [...felled].filter((l) => !closed[l]),
      x = LX[felled.size > 1 && !closed[1] ? 1 : open.length ? open[0] : [...felled][0]];
    for (let i = floats.length - 1; i >= 0; i--) if (floats[i].kos) floats.splice(i, 1);
    floats.push({ x, y: MID + 3, t: now, d: 1300, text: `KO ×${combo}`, c: '#ffd257', big: 1, kos: 1 });
  }
  // timed abilities write nothing in the list themselves: their clock starting afresh gives them away
  for (let s = 0; s < 2; s++)
    for (let l = 0; l < 3; l++)
      for (const u of g.army[s][l]) {
        const r = U.get(u.id);
        if (!r || !u.c.pulse) continue;
        if (r.pl <= g.t && u.pulse > g.t && u.c.pulse.op !== 'crescendo') {
          const op = u.c.pulse.op;
          act(u.c, r, op === 'heal' ? 'heal' : 'pulse', s, l, op === 'startle' ? 900 : 720);
          r.clip = 'hit';
          r.ct = now;
          Snd.play('a_' + op, { v: s ? 0.3 : 0.42, lane: l, cd: 120 });
        }
        r.pl = u.pulse;
      }
  for (let l = 0; l < 3; l++) if (g.open[l]) stat.minMine = Math.min(stat.minMine, g.hp[0][l] / g.max[0]);
  for (const q of U.values()) q.from = LX[q.l];
  // numbers of plain hits on a ride are added up and shown once in a while
  for (let s = 0; s < 2; s++)
    for (let l = 0; l < 3; l++) {
      if (!hurt[s][l]) continue;
      const w = (hurt.w = hurt.w || {}),
        k = s * 3 + l;
      if (closed[l]) hurt[s][l] = 0;
      else if (now - (w[k] || 0) > 900) {
        w[k] = now;
        hitNum(LX[l] + (((g.t / 10) | 0) & 1 ? 25 : -25), HY(s) + 16, '-' + shown(hurt[s][l]), s ? '#ffe08a' : LOSSC, 14 + 5 * Math.min(1, hurt[s][l] / g.max[s] / 0.12));
        hurt[s][l] = 0;
      }
    }
  Snd.mood(g, auto);
  const e10 = g.energy(0) >= RULES.cap - 0.01;
  if (e10 && !wasFull) fullAt = g.t;
  if (e10 && !wasFull && !auto) Snd.play('full', { v: 0.3 });
  wasFull = e10;
  const nag = e10 && !auto && g.win === null && g.t - fullAt >= 20;
  if (nag !== nagged) {
    nagged = nag;
    $('energy').classList.toggle('full', nag);
    hud(true);
  }
  // the last ten seconds of the five minutes are counted out loud
  const q = Math.ceil((RULES.end - g.t) / 10);
  if (q !== lastSec && q <= 10 && q > 0 && g.win === null) Snd.play('tick', { v: q < 4 ? 0.6 : 0.4, rate: q < 4 ? 1.12 : 1 });
  lastSec = q;
}
// ---- vibration: its own switch, so it works with the sound off. Not every phone can (iPhones cannot from a page)
const Buzz = (() => {
  const can = !!navigator.vibrate;
  let on = true;
  try {
    on = localStorage.getItem('combat-s-buzz') !== '0';
  } catch (e) {}
  const f = (p) => {
    if (on && can && !auto)
      try {
        navigator.vibrate(p);
      } catch (e) {}
  };
  Object.defineProperties(f, { on: { get: () => on }, can: { value: can } });
  f.set = (v) => {
    on = !!v;
    try {
      localStorage.setItem('combat-s-buzz', on ? '1' : '0');
    } catch (e) {}
    if (on) f(20);
  };
  return f;
})();
window.Buzz = Buzz;
window.events = events;
})();
