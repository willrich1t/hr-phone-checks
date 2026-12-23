/* The final round's heat and battery run (22 Dec 2026): matches back to back in one page, as a player plays them (a
   match, its end show, the result, Home, the next), for `heat` minutes on one build; lab.js main() calls it for a step
   with `heat`. Each match is the lab's busy match, the ladder free, with the player's own deck kept and the rival's
   changed, as on a real evening (the measuring thread, 23 Dec 2026: with the very same match each time every picture is
   at hand from the fifth on, which no player gets). RIVALS rivals take turns, so every match from the fourth on has the
   same match earlier in the run, on a cooler phone: read heat between those two, never between neighbours. Before each
   match a fixed piece of work is timed on Home: it takes longer only when the phone runs its processor slower. What it
   keeps a match: the frames a second, the slowest second, the time under 30, the 95th
   percentile frame, stops, the page's ms a frame, the graphics memory at its most and what Home held after it, the
   ladder's share of time, and the battery. Android tells the page its battery at every 1%: the time from the first
   change to the last gives the drain, finer than the two ends. An iPhone tells nothing: the round's page asks for the
   number before, between and after. The row is saved after every match, so a page that dies keeps what it had. */
(function () {
    "use strict";
    const PLAY = 100, RESULT_MS = 6000, HOME_MS = 6000, RIVALS = 3;
    /* the fixed work, ms: whole numbers and square roots, no memory asked for. The best of four, so a compile, a core
       still asleep or another task does not count: what is left is how fast the phone lets its processor run now. (An
       iPhone's clock counts whole milliseconds, so one go has to take some fifty.) The round's page times it too, before
       each side */
    const fixedWork = window.__labWork = () => {
        let best = 1e9, s = 1, x = 0;
        for (let k = 0; k < 4; k++) { const t = performance.now(); for (let i = 0; i < 2e7; i++) { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; x += Math.sqrt(s & 1023); } best = Math.min(best, performance.now() - t); }
        window.__labWorked = x; return Math.round(best * 10) / 10;
    };
    window.__labHeat = async function (X) {
        const { H, M, cards, cfg, stageOf, watch, framesIn, workIn, memIn, badge, save, sleep, waitFor, mb, r1, vis, versusFirst } = X;
        const st = stageOf(M); if (!st || !st.textures) throw new Error("no graphics board on this phone");
        const S = window.__matchCost, T0 = performance.now(), until = T0 + cfg.heat * 60000, matches = [], levels = [];
        const at = () => Math.round((performance.now() - T0) / 1000), pct = b => b ? Math.round(b.level * 100) : null;
        let batt = null; try { batt = await navigator.getBattery?.() || null; } catch (_) { }
        if (batt) { levels.push([0, pct(batt)]); batt.addEventListener("levelchange", () => levels.push([at(), pct(batt)])); }
        /* a phone short of room throws a site's files and its worker away, also while its page is open: every picture asked
           after that is missing, without an error (the Galaxy A50, 23 Dec 2026, from the fifth match on). Looked at on Home
           before each match: [files kept, 1 when the worker had to be made again]; the files then come over the line */
        const ruled = !!navigator.serviceWorker?.controller;
        const stand = async () => {
            if (!ruled) return null; let made = 0, n = null;
            try {
                const reg = await navigator.serviceWorker.getRegistration();
                if (!reg || !reg.active || !navigator.serviceWorker.controller) {
                    made = 1; await navigator.serviceWorker.register("sw.js?lighter4b-20261223-1335", { scope: "./" });
                    for (let i = 0; i < 200 && !(navigator.serviceWorker.controller && navigator.serviceWorker.controller.state === "activated"); i++) await sleep(100);
                }
                n = (await (await caches.open("hr-lighter4b-20261223-1335")).keys()).length;
            } catch (e) { return [n, made, String(e && e.message || e).slice(0, 60)]; }
            return [n, made];
        };
        const own = S.build({ cards, scene: "busy", seed: 1, secs: 10 }).decks.blue;
        const b0 = pct(batt), out = () => ({ matches, b0, b1: pct(batt), charging: batt ? (batt.charging ? 1 : 0) : null, levels, perHour: drain(levels), secs: at() });
        for (let n = 1; performance.now() < until; n++) {
            const rival = (n - 1) % RIVALS + 1, secs = cfg.play, cpu = fixedWork(), script = S.build({ cards, scene: "busy", seed: rival, secs: secs + 10, own });
            if (script.decks.blue.map(c => c.id).join() !== own.map(c => c.id).join()) throw new Error("the match script does not keep the own deck");
            const files = await stand();
            if (n > 1) H.setMatchId("lab-heat-" + n);
            badge(`${cfg.label}, match ${n}: do not touch`);
            const w = watch(st, M), base = w.gfx(), from = at(); let asked = performance.now(), m0 = w.mark(); versusFirst(() => { asked = performance.now(); m0 = w.mark(); });
            const play = await S.play(H, script);
            await waitFor(() => w.at.length && w.at[w.at.length - 1] >= asked, 40000, "match " + n + "'s first frame");
            const a = w.at.find(t => t >= asked), b = a + secs * 1000;
            await sleep(Math.max(0, b - performance.now()));
            const m1 = w.mark(), f = framesIn(w.at, w.up, a, b, true), work = workIn(m0, m1), mem = memIn(w, base, a, b); w.stop();
            /* the end: the last Ovation, the final snapshot, the end show and the result behind it */
            const id = M.parkMatchId?.(); let lv = null, lost = 0;
            try { const d = M.parkRenderer(id); if (d) { lv = [d.lvFull, d.lvD1, d.lvD2, d.lvD3, d.lvStill, d.lvBase, d.lvTk1, d.lvTk2]; lost = d.lost || 0; } } catch (_) { }
            await play.finale();
            await waitFor(() => M.m?.phase === "result" && document.querySelector("#screen .rs-col") && !document.querySelector(".pfx-end"), 40000, "match " + n + "'s result");
            badge(`${cfg.label}, match ${n}: result`);
            await sleep(RESULT_MS);
            const home = document.querySelector('#screen [data-m="home"], [data-m="home"]'); if (home) home.click(); else window.RR.App.go("home");
            await waitFor(() => window.RR.App.route === "home" && document.querySelector("[data-act='find']"), 30000, "Home after match " + n);
            /* the harness keeps every match's connection, and through it the finished match; the game lets its own go */
            if (H.connections) H.connections.length = 0;
            await sleep(HOME_MS);
            matches.push({ n, files, at: from, fps: f.fps, low: f.low, under: f.under, p95: f.p95, g100: f.g100, g250: f.g250, big: (f.big || []).slice(0, 3), gc: f.gc ? f.gc.length : null, rival, cpu, sent: [work.tex.uploads, work.tex.regrets + work.tex.idleRegrets, mb(work.tex.regretBytes)], page: work.page, top: mem ? mem.top : null, home: mb((st.textures.bytes || 0) + (st.textures.targetBytes || 0) + (st.textures.otherBytes || 0)), lost, lv, batt: pct(batt) });
            save({ heat: out() });
        }
        return { ...out(), filesEnd: await stand() };
    };
    /* % an hour between the first and the last change of level (a level's own start is not known) */
    function drain(L) {
        const c = L.slice(1); if (c.length < 2) return null;
        const d = c[0][1] - c[c.length - 1][1], s = c[c.length - 1][0] - c[0][0]; return s > 0 ? Math.round(d * 36000 / s) / 10 : null;
    }
})();
