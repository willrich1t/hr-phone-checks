/* The matches the cost lab plays (tools/perf/match-cost/README.md): one seeded script, made whole before the match
   starts, every event at its own due time. The same seed is the same match on every machine and every build, however
   slow, which method-v2/live.mjs's script is not (it draws its random numbers as the wall clock lets it).
   A plain script: it works as a <script> on a phone test page and as Playwright's init script. It sets
   globalThis.__matchCost = { build, play }.

     build({ cards, scene, seed, secs, own })   the script, plain data: { scene, seed, startT, opening, steps, decks, hand };
                                           own: blue's deck, as an earlier script's decks.blue: the seed then draws only the
                                           rival's (no card of own in it), the order of play and the times
     play(H, script)                       plays it on the client harness (H = window.__harness): resolves with
                                           { t0, late, done, stop(), finale() } once the board is up; due times count
                                           from t0 (performance.now())

   Scenes (both sides play two fixed decks of eight cards drawn by the seed, as a match does: a board shows at most those
   sixteen, never the whole catalogue):
     busy    the lab's old busy match (method-v2/live.mjs): four acts seated, one more every 2.4 s up to 12, each on
             for 15 to 40 s, a Trick every 4.2 s, a Crowd Pop every 6.1 s. A crowded last minute.
     quiet   an ordinary first two minutes at 1x Energy: a card from either side every 5 s, each performer on for its
             printed Show Time (5 to 16 s), a Trick every 15 s, a Crowd Pop every 12 s: two or three acts at a time.
     still   four seated acts and nothing else: what the board costs when nothing happens.
     worst   live.mjs's worst case: 24 acts, two Tricks every 1.2 s, a Pop every 2 s, an Ovation every 5 s.
   What live.mjs's match left out and a real one always has: each act's own Show Time runs down (the bars step), the
   three stages are open and their Hype climbs, Energy fills (the hand's rings turn), and the server answers every batch
   of events with a whole snapshot. */
(function () {
    "use strict";
    const START_T = 30000;
    /* (a third of the cards' own Hype a second: nobody reaches the Ovation's 270 in the script's time, and the meters climb all the same) */
    const HYPE_SHARE = 0.3, HYPE_TOP = 262000;
    const SCENES = {
        busy: { seated: 4, every: 2400, max: 12, life: [15000, 40000], trick: 4200, tricks: 1, pop: 6100, ovation: 0 },
        quiet: { seated: 2, every: 5000, max: 12, life: null, trick: 15000, tricks: 1, pop: 12000, ovation: 0 },
        still: { seated: 4, every: 0, max: 4, life: [1e9, 1e9], trick: 0, tricks: 0, pop: 0, ovation: 0 },
        worst: { seated: 24, every: 1000, max: 24, life: [15000, 40000], trick: 1200, tricks: 2, pop: 2000, ovation: 5000 },
    };
    function build(o) {
        const scene = o.scene || "busy", S = SCENES[scene], secs = o.secs || 90, end = secs * 1000;
        if (!S) throw new Error("match-cost: no scene " + scene);
        let s = (o.seed >>> 0) || 1;
        const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
        const pick = list => list[Math.floor(rnd() * list.length)];
        const cards = Array.isArray(o.cards) ? o.cards : o.cards.cards;
        const byId = Object.fromEntries(cards.map(c => [c.id, c]));
        const shuffle = list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
        const own = o.own || null, free = id => !own || !own.some(c => c.id === id);
        const performers = shuffle(cards.filter(c => c.type === "performer").map(c => c.id)).filter(free), tricks = shuffle(cards.filter(c => c.type === "trick").map(c => c.id)).filter(free);
        const deckOf = k => [...performers.slice(k * 6, k * 6 + 6), ...tricks.slice(k * 2, k * 2 + 2)].map(id => ({ id, level: 1 + Math.floor(rnd() * 15) }));
        /* (a kept deck takes as many random numbers as a drawn one: the seed it came from still gives the very same match) */
        const decks = own ? { blue: own.map(c => (rnd(), { id: c.id, level: c.level })), red: deckOf(0) } : { blue: deckOf(0), red: deckOf(1) };
        const acts = side => decks[side].filter(c => byId[c.id].type === "performer"), trickOf = side => decks[side].filter(c => byId[c.id].type === "trick");
        const showMs = id => Math.round((byId[id].showTimeSeconds || 12) * 1000);
        const all = {};
        let nextId = 300, side = 0;
        const turn = { blue: 0, red: 0 };
        const act = (owner, stageId, at, seated, huge) => {
            /* (a side plays its own deck round, as a hand does) */
            const own = acts(owner), card = own[turn[owner]++ % own.length], C = byId[card.id], h = C.hypePerSecond || { l1: 3, l15: 4.8 };
            const life = S.life ? S.life[0] + rnd() * (S.life[1] - S.life[0]) : showMs(card.id), settle = seated ? at - 2000 : at + 1000;
            const dies = seated && S.life && S.life[0] < 1e8 ? 8000 + rnd() * 24000 : settle + life;
            const a = { id: nextId++, slug: card.id, card: C.specNumber, level: card.level, owner, stageId, settle, dies, show: Math.round(Math.max(1000, Math.min(60000, dies - settle))),
                rate: Math.round((h.l1 + (h.l15 - h.l1) * (card.level - 1) / 14) * 1000 * HYPE_SHARE), huge: !!huge };
            return (all[a.id] = a);
        };
        const live = [], steps = [];
        for (let i = 0; i < S.seated; i++) live.push(act(i % 2 ? "blue" : "red", S.seated > 6 ? Math.floor(i / 2) % 3 : i % 3, 0, true, S.seated > 6 && i % 4 === 3));
        const opening = live.map(a => a.id);
        const hype = [{ blue: 60000, red: 80000 }, { blue: 75000, red: 60000 }, { blue: 40000, red: 50000 }], opened = hype.map(h => ({ ...h }));
        /* every due moment, in order; what falls on one 50 ms beat goes out as one batch, as the server's tick sends it */
        const due = [];
        const push = (at, kind) => { if (at < end) due.push({ at, kind }); };
        if (S.every) for (let at = S.every === 5000 ? 1500 : 0; at < end; at += S.every) push(at, "add");
        if (S.trick) for (let at = S.trick; at < end; at += S.trick) push(at, "trick");
        if (S.pop) for (let at = S.pop; at < end; at += S.pop) push(at, "pop");
        if (S.ovation) for (let at = S.ovation; at < end; at += S.ovation) push(at, "ovation");
        due.sort((a, b) => a.at - b.at);
        let di = 0, ovationStage = 0;
        const settledSent = new Set(live.map(a => a.id));
        for (let at = 0; at < end; at += 50) {
            const events = []; let changed = false;
            for (const a of live) if (at >= a.settle) { const h = hype[a.stageId]; h[a.owner] = Math.min(HYPE_TOP, h[a.owner] + a.rate / 20); }
            for (const a of live) if (!settledSent.has(a.id) && at >= a.settle) { settledSent.add(a.id); changed = true; events.push({ type: "act_settled", seat: a.owner, cardId: a.card, stageId: a.stageId, instanceId: a.id }); }
            for (const a of live.filter(x => at >= x.dies)) { live.splice(live.indexOf(a), 1); changed = true; events.push({ type: "act_died", seat: a.owner, cardId: a.card, stageId: a.stageId, instanceId: a.id }); }
            for (; di < due.length && due[di].at <= at; di++) {
                const k = due[di].kind;
                if (k === "add" && live.length < S.max) {
                    side ^= 1;
                    const a = act(side ? "blue" : "red", Math.floor(rnd() * 3), at, false, scene === "worst" && rnd() < 0.25);
                    live.push(a); changed = true;
                    events.push({ type: "card_played", seat: a.owner, cardId: a.card, stageId: a.stageId, instanceId: a.id }, { type: "act_entered", seat: a.owner, cardId: a.card, stageId: a.stageId, instanceId: a.id });
                } else if (k === "trick" && live.length) {
                    for (let i = 0; i < S.tricks; i++) {
                        const target = pick(live), caster = target.owner === "red" ? "blue" : "red", trick = byId[pick(trickOf(caster)).id].specNumber;
                        events.push({ type: "trick_resolved", seat: caster, cardId: trick, stageId: target.stageId, instanceId: target.id },
                            { type: "act_cut", seat: null, cardId: trick, stageId: target.stageId, instanceId: target.id, amount: 2000 });
                    }
                    changed = true;
                } else if (k === "pop" && live.length) {
                    const a = pick(live);
                    events.push({ type: "crowd_pop_resolved", seat: a.owner, cardId: a.card, stageId: a.stageId, amount: 10000 }); changed = true;
                } else if (k === "ovation") {
                    ovationStage = (ovationStage + 1) % 3;
                    events.push({ type: "stage_won", seat: ovationStage % 2 ? "red" : "blue", stageId: ovationStage });
                }
            }
            if (events.length || changed) steps.push({ at, events, acts: live.map(a => a.id), hype: hype.map(h => [Math.round(h.blue), Math.round(h.red)]) });
        }
        return { scene, seed: (o.seed >>> 0) || 1, secs, startT: START_T, all, opening, openHype: opened.map(h => [h.blue, h.red]), steps, decks,
            hand: decks.blue.slice(0, 3).map(c => c.id).concat(trickOf("blue")[0].id),
            wire: { you: decks.blue.map(c => ({ card_id: byId[c.id].specNumber, level: c.level })), rival: decks.red.map(c => ({ card_id: byId[c.id].specNumber, level: c.level })) } };
    }
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    /* one act as a snapshot carries it, `el` ms into the script (its Show Time runs from its settling to its end) */
    const wireAct = (a, el) => {
        const left = Math.max(1, Math.min(a.show, Math.round(a.dies - Math.max(el, a.settle)))), settled = el >= a.settle;
        return { instanceId: a.id, cardId: a.card, owner: a.owner, stageId: a.stageId, type: "performer", level: a.level, remainingShowMs: left, printedShowMs: a.show, zoneCutRemainder: 0, shieldMs: 0,
            frozenUntilMs: 0, startledUntilMs: 0, settleAtMs: Math.max(0, START_T + Math.round(a.settle)), settled, entranceState: settled ? "resolved" : "entering", huge: a.huge, sneak: false, slipReady: false,
            crescendoRateMilliHypePerSecond: 0, effectiveRateMilliHypePerSecond: settled ? a.rate : 0, crescendoClockRemainingMs: 0, pulseClockRemainingMs: 0, spawnClockRemainingMs: 0, moveImmuneUntilMs: 0 };
    };
    async function play(H, script) {
        const M = window.RR.Match, errors = [], P = script;
        const snapshot = (el, ids, hype, t) => ({ timeMs: t, acts: ids.map(id => wireAct(P.all[id], el)), pendingTricks: [], zones: [], hand: P.hand, blueOvations: 0, redOvations: 0,
            energy: 1 + Math.floor(el / 2800) % 6, energyUnitsRemainder: Math.floor(el % 2800),
            stageOverrides: Object.fromEntries(hype.map((h, i) => [i, { isOpen: true, winner: "none", blueHypeMilli: h[0], redHypeMilli: h[1] }])) });
        H.matchDecks = P.wire;
        await H.openMatch(snapshot(0, P.opening, P.openHype, P.startT));
        for (let i = 0; i < 1200 && !M._parkView; i++) await sleep(50);
        if (!M._parkView) errors.push("no park view");
        const t0 = performance.now(), out = { t0, late: 0, lateMax: 0, sent: 0, done: false, errors };
        let i = 0, timer = 0, stopped = false, end = () => {};
        const finished = new Promise(r => { end = r; });
        const fire = () => {
            timer = 0;
            if (stopped) return;
            const el = performance.now() - t0;
            if (i < P.steps.length && P.steps[i].at <= el + 1) {
                const st = P.steps[i++], late = el - st.at;
                if (late > 100) out.late++;
                if (late > out.lateMax) out.lateMax = Math.round(late);
                try {
                    const t = P.startT + st.at;
                    /* (as the server sends a tick: its events, then the whole snapshot) */
                    if (st.events.length) H.emitEvents(st.events.map(e => ({ ...e, timeMs: t }))).catch(e => errors.push("events " + String(e && e.message || e).slice(0, 120)));
                    H.emitSnapshot(snapshot(st.at, st.acts, st.hype, t)).catch(e => errors.push("snapshot " + String(e && e.message || e).slice(0, 120)));
                    out.sent++;
                } catch (e) { errors.push("step " + String(e && e.message || e).slice(0, 120)); }
            }
            if (i >= P.steps.length) { out.done = true; end(); return; }
            timer = setTimeout(fire, Math.max(0, P.steps[i].at - (performance.now() - t0)));
        };
        timer = setTimeout(fire, 0);
        out.finished = finished;
        out.stop = () => { stopped = true; clearTimeout(timer); end(); };
        /* the match won by blue over whatever stands on the board: the last Ovation, then the end 1.5 s on */
        out.finale = async () => {
            const t = P.startT + Math.round(performance.now() - t0);
            out.stop();
            await H.emitEvents([{ type: "stage_won", seat: "blue", stageId: 1, timeMs: t }]);
            await sleep(1500);
            H.finalizeLiveMatch();
            await H.connection.emit("MatchEnded", H.buildSnapshot({ timeMs: t + 1500, isFinal: true, winner: "blue", endReason: "second_ovation", blueOvations: 2, redOvations: 0 }));
        };
        return out;
    }
    globalThis.__matchCost = { build, play, SCENES };
})();
