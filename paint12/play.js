/* A whole match on a phone, without a server: the client harness's page with its fake API, the tests' match host as the
   server (rides-wire-host.mjs, rides-lesson-host.mjs) and a rival that thinks (pilot.js). This file puts them together: it
   clears what the match before left on the device, waits for a tap (a phone plays no sound before one), looks for a match,
   lets the host answer it, plays the rival, writes the result the server would, and measures the frames.
   play.html is a match, first.html the first minutes of a new player: the welcome page and the first match with the Coach. */
(function () {
  'use strict';
  const FIRST = /first\.html$/.test(location.pathname), q = new URLSearchParams(location.search), here = new URL('./', location.href).pathname, KEY = 'paint-check-v1:' + here; // (every export keeps its own runs)
  const TENTS = PaintTents.of(location.search); // (which of the three games the start page chose: the lists of cards.js, the host's rules and the rival's nets)
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { return {}; } };
  const kept = read(), write = () => { try { localStorage.setItem(KEY, JSON.stringify(kept)); } catch (_) { } };
  if (!navigator.serviceWorker || !navigator.serviceWorker.controller) { location.replace(here + '?again=' + (FIRST ? 'first' : 'match')); return; }
  /* only what the game and its fake server wrote: the other test pages of this address keep their results in the same store */
  const OURS = /^(hype[-_]|hr[-_]|rr[-_]|rivals[._-])/;
  for (const store of ['localStorage', 'sessionStorage']) try { const s = window[store]; for (const k of Object.keys(s)) if (OURS.test(k)) s.removeItem(k); } catch (_) { }
  write(); if (!FIRST) try { localStorage.setItem('hype-rivals-rides-story-v1', '1'); } catch (_) { }
  const faults = [], missing = []; let result = null, started = 0;
  addEventListener('error', (e) => { if (e.message) faults.push(String((e.error && e.error.stack) || e.message).slice(0, 300)); });
  addEventListener('unhandledrejection', (e) => faults.push('promise ' + String((e.reason && e.reason.stack) || e.reason).slice(0, 300)));
  navigator.serviceWorker.addEventListener('message', (e) => { if (e.data && e.data.missing) missing.push(e.data.missing); });
  const nap = (ms) => new Promise((done) => setTimeout(done, ms));
  const until = async (test, ms) => { const t0 = performance.now(); for (;;) { let v = null; try { v = test(); } catch (_) { } if (v) return v; if (performance.now() - t0 > ms) return null; await nap(40); } };
  const match = () => window.RR && RR.Match, hubs = () => window.__harness.connections.filter((c) => String(c.url || '').includes('/api/ws/rivals-match'));
  const joined = () => { const c = hubs().at(-1); return c && c.state === 'Connected' && c.invocations.some((i) => i.method === 'JoinMatch') ? c : null; };

  /* ---- the frames: every interval while the match runs, a second of them at a time */
  const frames = { all: [], slow: [], from: 0, on: false, away: 0, stage: null, gpu: null }; // (stage: how long the match waited for the graphics, ms, -1 not in time; gpu: the match's second its board went up on them)
  const stage = () => { try { return RR.__test.matchPageStage(); } catch (_) { return null; } };
  document.addEventListener('visibilitychange', () => { frames.from = 0; if (document.hidden) frames.away++; }); // (a page put away draws nothing: no gap of ours)
  (function beat(now) { if (frames.on && frames.gpu === null && stage()?.active) frames.gpu = rideHost.match ? rideHost.match.t / 10 : 0; if (frames.on && !document.hidden) { if (frames.from) { const d = now - frames.from; frames.all.push(d); if (d > 100) frames.slow.push({ d, end: now, t: rideHost.match ? rideHost.match.t / 10 : 0 }); } frames.from = now; } else frames.from = 0; requestAnimationFrame(beat); })(performance.now());
  /* what the page itself did in a long pause, where the browser tells it (Chrome 123 and later): its longest script and the
     time for styles and layout. A pause without either lies outside the page: the graphics driver, or the phone. */
  const work = []; try { new PerformanceObserver((list) => { for (const e of list.getEntries()) if (e.duration > 60) work.push(e); }).observe({ type: 'long-animation-frame', buffered: true }); } catch (_) { }
  function pauses() {
    return frames.slow.slice().sort((a, b) => b.d - a.d).slice(0, 8).sort((a, b) => a.end - b.end).map(({ d, end, t }) => {
      const here = work.filter((e) => e.startTime < end && e.startTime + e.duration > end - d), scripts = here.flatMap((e) => [...e.scripts]).sort((a, b) => b.duration - a.duration), top = scripts[0];
      const style = here.reduce((n, e) => n + (e.styleAndLayoutStart ? e.startTime + e.duration - e.styleAndLayoutStart : 0), 0);
      return [Math.round(t), Math.round(d), Math.round(scripts.reduce((n, s) => n + s.duration, 0)), Math.round(style), top ? [top.sourceFunctionName || top.invoker, String(top.sourceURL).split('/').pop().split('?')[0], top.sourceCharPosition, Math.round(top.duration)].join(' ').slice(0, 80) : ''];
    });
  }
  function measured() {
    const a = frames.all; if (a.length < 60) return null; // (a picture that stood for two seconds and more counts like every other)
    const total = a.reduce((x, y) => x + y, 0), seconds = []; let t = 0, n = 0;
    for (const d of a) { t += d; n++; if (t >= 1000) { seconds.push(n * 1000 / t); t = 0; n = 0; } }
    seconds.sort((x, y) => x - y); const sorted = a.slice().sort((x, y) => x - y);
    return { fps: Math.round(a.length * 1000 / total), low: Math.round(seconds[Math.floor(seconds.length * 0.05)] || 0), long: a.filter((d) => d > 100).length, worst: Math.round(sorted.at(-1)), stood: a.filter((d) => d >= 2000).length, away: frames.away, secs: Math.round(total / 1000), pauses: pauses() };
  }
  function keep() {
    const m = measured(); if (!m) return; let how = ''; try { how = RR.MatchRenderer?.report?.()?.rend || ''; } catch (_) { }
    kept.runs = [...(kept.runs || []).slice(-5), { at: new Date().toISOString().slice(0, 16), kind: FIRST ? 'first' : 'match', tents: TENTS, won: result ? result.draw ? 0 : result.won ? 1 : -1 : null, park: Number(q.get('match_arena')), deck: kept.turn || 0, ...m, how, graphics: [frames.stage, frames.gpu], rival: [Math.round(thought.all), Math.round(thought.worst)], w: innerWidth, h: innerHeight, dpr: devicePixelRatio, faults: faults.slice(0, 2), missing: missing.slice(0, 3) }]; write();
  }

  /* ---- what the server writes when a match is over */
  const thought = { all: 0, worst: 0 }, swings = [], falls = [], kos = new Map(); let units = new Map();
  const listen = (m) => {
    swings.length = falls.length = 0; kos.clear(); units = new Map(); const push = Array.prototype.push, seen = (u) => u && units.get(u);
    // A helper carries the negative number of the card that called it. Its own id is absent from the card deck.
    for (const side of m.army) for (const l of side) for (const u of l) units.set(u.id, Math.abs(u.c.n));
    m.log.push = function (e) {
      if (e.k === 'in') units.set(e.u, Math.abs(m.find(e.u).c.n)); else if (e.k === 'swing') swings.push(e);
      else if (e.k === 'out' && e.ko) { const last = swings.findLast((x) => x.s !== e.s && x.l === e.l); if (last) { const k = last.s + ':' + seen(last.u); kos.set(k, (kos.get(k) || 0) + 1); } }
      else if (e.k === 'close') for (const s of e.w === 2 ? [0, 1] : [e.w]) { const last = swings.findLast((x) => x.s === s && x.l === e.l); falls.push({ side: 1 - s, stage: e.l, ms: e.t * 100, card: (last && seen(last.u)) || 2 }); }
      return push.call(this, e);
    };
    return units;
  };
  function written(m) {
    const h = window.__harness, me = 0, id = String(RR.Match._summary?.match_id || ''), won = m.win === me, draw = m.win < 0;
    const best = [0, 1].map((s) => { const by = new Map(); for (const e of swings) if (e.s === s) { const n = units.get(e.u); by.set(n, (by.get(n) || 0) + (e.eff ?? e.n)); } const top = [...by].sort((a, b) => b[1] - a[1])[0]; return top ? { card: top[0], damage: Math.round(top[1]), kos: kos.get(s + ':' + top[0]) || 0 } : null; });
    // Keep the resolver's units, as RivalsRidesResultFacts does. Rescaling to a sample tent can change a close tiebreak.
    const rides = { v: 1, max: m.max[0], hp: m.hp.map((a) => a.slice()), fell: falls.slice(0, 6), best };
    const reason = m.by === 'rides' ? (m.t > m.R.reg ? 'overtime_ovation' : m.why === 'two' ? 'second_ovation' : 'regulation_ovations') : m.by === 'health' ? 'final_tiebreak' : 'true_draw';
    h.matchResult = {
      match: { match_id: id, player_side: h.selfSeat, mode: 'pvp', active: false, result_available: true, match_rules: 'rides', ride_cards: 2, result: won ? 'player_a' : draw ? 'draw' : 'player_b', end_reason: reason, rival_display_name: 'Pixel Pilot', rival_trophies: 1502, rival_emotes_muted: false },
      trophy_deltas: { blue: won ? 30 : draw ? 0 : -18 },
      final_shares: { blue_ovations: m.score[0], red_ovations: m.score[1], stages: [0, 1, 2].map((l) => ({ stage_id: l, open: m.open[l], winner: null, blue_hype_milli: rides.max - rides.hp[1][l], red_hype_milli: rides.max - rides.hp[0][l] })), rides },
      terminal_delivery: { delivery_id: 'rides-delivery', match_id: id, player_id: '9001', final_result_version: 1, payload: { match_id: id, player_id: '9001', rides_tips: [] } },
    };
    result = { won, draw };
  }
  /* the last frame of a match must find the result written: it is written before the frame leaves */
  const watch = () => rideHost.mangle((name, body) => { const m = rideHost.match; if (name === 'Snapshot' && body.IsFinal && m && m.win !== null && !result) { if (FIRST) result = { won: m.win === 0 }; else written(m); frames.on = false; keep(); } return body; });

  /* ---- a match against the thinking rival */
  function boardReady() {
    const game = match(), card = game?.root?.querySelector('#m-hand .rd-card[data-card-id]:enabled');
    if (document.hidden || game?.m?.phase !== 'playing' || !card || !document.querySelector('link[data-rides-style]')?.sheet
      || document.querySelector('#pc,.m-vs-exit,.rd-cover') || getComputedStyle(game.root).opacity === '0') return false;
    const r = card.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && card.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
  }
  // The other seat can count Energy from the clock and the prices paid. Only cards already shown can be
  // counted in its cycle, even while a draw is pending. Its hand, next draw and card levels stay private.
  function rivalView(m) {
    const { plays, opens, tricks, spent, q } = m.p[0];
    const sides = [{ plays, opens, tricks, spent, q: q.slice(Math.max(0, q.length - plays)) }, m.p[1]];
    return new Proxy(m, { get(o, k) {
      if (k === 'p') return sides;
      if (k === 'energy') return s => o.energy(s);
      if (k === 'play') return (_, id, l, u) => rideHost.sendRivalPlay(rideHost.C[id].n, l, u?.id);
      return o[k];
    } });
  }
  function rival(level) {
    // Medium uses the bench's fair reader on the same card list, levels and Energy as the other two.
    const hard = level === 'strong', medium = level === 'medium';
    const profile = hard ? window.CombatStrong : medium
      ? { ...window.CombatStrong, miss: 1.484, slow: 17, vary: 19, first: 4.939, gap: 5.686, pat: 0, blind: .365, stray: .201, rash: .398, aim: 0 }
      : { slow: 14, vary: 16, noise: 1.1, stray: 0.09 };
    const bot = new window.CombatPilot.Pilot(profile, 77 + Date.now() % 1e6);
    // RivalsRidesBot.FirstLookAtMs and NotYet. The phone's host can be running while the versus card still covers the hand.
    const delay = (min, span) => min + Math.floor(Math.random() * span);
    const opening = thought.opening = { ready: null, wait: delay(2500, 900), looked: null };
    let plays = 0, reactAt = 0;
    function look() {
      const m = rideHost.match; if (!m || m.win !== null || result) return;
      const now = performance.now();
      if (plays !== m.p[0].plays) { plays = m.p[0].plays; reactAt = now + delay(hard ? 330 : medium ? 460 : 590, 380); }
      if (opening.looked === null) {
        if (!boardReady()) { opening.ready = null; return setTimeout(look, 100); }
        opening.ready ??= now;
        const left = opening.ready + opening.wait - now;
        if (left > 0) return setTimeout(look, Math.min(100, Math.ceil(left)));
        opening.looked = now;
      }
      if (m.t < bot.next || now < reactAt) return setTimeout(look, 100);
      if (m.pend.some(e => !e.c.trick && e.t - m.t <= 1) || m.army.some(side => side.some(lane => lane.some(u => m.t - u.start <= 1))))
        return setTimeout(look, delay(150, 250));
      const seen = rivalView(m);
      const t0 = performance.now(); try { bot.act(seen, 1); } catch (e) { faults.push('rival ' + String(e && e.stack).slice(0, 200)); return; }
      const took = performance.now() - t0; thought.all += took; thought.worst = Math.max(thought.worst, took);
      setTimeout(look, 100);
    }
    look();
  }
  const script = (src) => new Promise((yes, no) => { const s = document.createElement('script'); s.src = src; s.onload = yes; s.onerror = () => no(new Error(src)); document.head.appendChild(s); });

  /* ---- the tap before the first sound */
  const door = document.createElement('div'); let say = null;
  door.innerHTML = '<style>#pc{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:#1b1147;color:#fff;font:800 20px/1.3 "Baloo 2",system-ui,sans-serif;text-align:center}#pc button{font:inherit;font-size:24px;color:#3b2100;background:#ffc93c;border:0;border-radius:18px;padding:16px 44px;box-shadow:0 5px 0 #c98a10}#pc p{margin:0 24px 18px}#pc[data-wait] button{visibility:hidden}</style><div id="pc" data-wait><div><p>Loading the match…</p><button type="button">Play</button></div></div>';
  const put = () => { document.body.appendChild(door); say = (t, ready) => { door.querySelector('p').textContent = t; door.querySelector('#pc').toggleAttribute('data-wait', !ready); }; };
  if (document.body) put(); else addEventListener('DOMContentLoaded', put, { once: true });
  const tapped = () => new Promise((done) => door.querySelector('button').addEventListener('click', done, { once: true }));

  async function run() {
    const ok = await until(() => window.__harness && (window.__harness.ready === true || window.__harness.bootError), 90000);
    if (!ok || window.__harness.bootError) { say('The page did not start: ' + String(window.__harness?.bootError?.message || window.__harness?.bootError || 'too slow')); keep(); return; }
    await until(() => window.rideHost, 5000); window.CombatS = rideHost.K;
    window.__harness.matchRules = 'rides'; window.__paintCheck = { frames, thought, faults, missing, get result() { return result; }, measured, listen };
    if (FIRST) return first();
    await script(here + 'pilot.js'); window.CombatStrong = (await (await fetch(here + 'cards.json')).json()).strong;
    Object.assign(window.CombatPilot.NETS, (await (await fetch(here + 'nets.json')).json())[TENTS]); // each list has a rival of its own
    /* in the game a player stands at Home while the graphics start, and a first match waits for them (rivals.js, FirstShowHold.rides, to its bound of 8 s) */
    const t0 = performance.now();
    frames.stage = await until(() => stage()?.settled, 8000) ? Math.round(performance.now() - t0) : -1;
    say('Ready.', true); await tapped(); door.remove(); started = performance.now();
    match().begin(); await until(() => match().m?.phase === 'opening', 30000);
    /* the opening card stands as long as it does in the game, and no longer than that */
    if (!(await until(joined, 6500))) { match().startPlay(); await until(joined, 30000); }
    const decks = DECKS, chosen = Number(q.get('deck'));
    const turn = kept.turn = Number.isInteger(chosen) && chosen > 0 && chosen <= decks.length
      ? chosen - 1 : ((kept.turn ?? -1) + 1) % decks.length;
    const other = (turn + 1 + Math.floor(Math.random() * (decks.length - 1))) % decks.length; write();
    rideHost.start({ decks: [decks[turn], decks[other]], levels: 9, me: 0, rival: 'none', lag: 40, jitter: 20, seed: 1 + Date.now() % 100000, prepare: listen });
    watch(); frames.on = true; rival(q.get('rival') || 'medium');
    await until(() => result, 400000); await until(() => match().m?.phase === 'result', 30000); played();
    /* Home leaves the match route but keeps the old result in memory. Play again starts a new match on the same route. */
    const next = await until(() => {
      if (RR.App.route === 'home') return { again: false };
      const phase = match().m?.phase;
      return phase && phase !== 'result' && { again: true };
    }, 3600000);
    if (next && next.again) { q.set('match_arena', String(1 + Number(q.get('match_arena')) % 18)); location.replace(location.pathname + '?' + q); } else location.replace(here);
  }
  /* on the result: which of the three games this one was, in small letters */
  function played() {
    const p = document.createElement('p'); p.id = 'pc-played'; p.textContent = PaintTents.names[TENTS];
    p.style.cssText = 'position:fixed;left:18px;top:calc(34px + env(safe-area-inset-top));z-index:2147483000;margin:0;padding:2px 10px;border-radius:9px;background:#1b1147cc;color:#fff;font:600 12px/1.4 "Baloo 2",system-ui,sans-serif;white-space:nowrap;pointer-events:none';
    document.body.appendChild(p); const see = setInterval(() => { if (match().m?.phase !== 'result') { p.remove(); clearInterval(see); } }, 200);
  }
  async function first() {
    say('A device that has never seen the game.', true); await tapped(); door.remove();
    /* Start on the welcome page asks for the first match; the host answers as soon as the page has joined it */
    window.__harness.releaseQueue(); await until(joined, 3600000);
    rideHost.startLesson({ lag: 40 }); watch(); frames.on = true;
    /* the match's last moment is seen; what follows (the first reward, Home) needs a server */
    await until(() => result, 1800000); await until(() => !document.querySelector('.m-root') || match().m?.phase !== 'playing', 5200); location.replace(here + '?done=first');
  }
  /* in the order of the start page's list. Every job and every Trick is in one of them */
  const DECKS = [
    ['bruno_the_bear', 'rocket_rabbit', 'beach_ball_crew', 'confetti_kid', 'sir_slothington', 'balloon_vendor', 'spotlight_flick', 'popcorn_blast'],
    ['rocket_rabbit', 'mailman_sprint', 'hype_train', 'strongman_otter', 'beach_ball_crew', 'popcorn_blast', 'snowball_toss', 'piano_llama'],
    ['lifeguard_capybara', 'marching_mammoth', 'snack_cart', 'cannonball_coyote', 'bruno_the_bear', 'ferret_duo', 'encore_flowers', 'freeze_pop'],
    ['firefly_swarm', 'beach_ball_crew', 'pretzel_pigeons', 'drumline_ducks', 'balloon_vendor', 'strongman_otter', 'amp_up', 'disco_panda'],
    ['drumroll_dog', 'peacock_prince', 'inferno_tortoise', 'lifeguard_capybara', 'squeaky_mouse', 'amp_up', 'freeze_pop', 'bruno_the_bear'],
    ['ghost_conductor', 'snow_cone_yeti', 'magnet_beam', 'shadow_raccoon', 'ninja_lemur', 'drumroll_dog', 'squeaky_mouse', 'startle_horn'],
    ['rollercoaster_rex', 'bruno_the_bear', 'squeaky_mouse', 'big_splash', 'ferret_duo', 'pretzel_pigeons', 'hype_dragon', 'rocket_rabbit'],
    ['rocket_rabbit', 'mailman_sprint', 'ferret_duo', 'beach_ball_crew', 'shove', 'big_splash', 'bruno_the_bear', 'water_balloon'],
    ['slippery_seal', 'kraken_tank', 'grand_parade', 'fireworks_tower', 'carousel', 'big_splash', 'stink_cloud', 'hype_hamster'],
    ['bulldozer_beetle', 'phoenix_chick', 'bounce_house', 'parade_float', 'blizzard', 'startle_horn', 'popcorn_blast', 'confetti_kid'],
  ];
  run().catch((e) => { faults.push(String(e && e.stack).slice(0, 300)); keep(); if (say) say('Something stopped: ' + String(e && e.message)); });
})();
