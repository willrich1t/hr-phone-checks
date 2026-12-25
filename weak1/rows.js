/* The round's results: the short form the results link carries, and the tables made from it. One file for the round page
   (index.html), the reader page (r.html) and the lab's reader (../read.mjs). */
(function (G) {
    "use strict";
    const CAUSES = ["stallsPageBefore", "stallsPageScript", "stallsPageRender", "stallsPageAfter", "stallsBeforeCall", "stallsBeforeEvent", "stallsBeforePromise", "stallsBeforeLate", "stallsBeforeTasks", "stallsBeforeFrame", "stallsBeforeStart", "stallsBeforeOwn", "stallsBeforeOther",
        "stallsTasksApp", "stallsTasksMatch", "stallsTasksBoard", "stallsTasksSocket", "stallsTasksTelegram", "stallsTasksRest", "stallsLateHeld", "stallsLateGpu", "stallsLateFree", "stallsLateUnseen"];
    /* (a new name goes at an array's end: a result read back by a newer page keeps its places) */
    const F = ["fps", "n", "low", "lowAt", "under", "p50", "p95", "max", "g100", "g250", "per", "big", "lt", "gc"];
    const W = ["page", "script", "busy", "free", "draws", "binds", "targets", "fill", "skipped", "hatched", "bottom", "tex"];
    const X = ["uploads", "evicted", "regrets", "regretBytes", "idleRegrets", "bytesBack", "pageAgain", "pageMisses", "standIns", "standSkips", "failed", "decodedBytes", "waits", "headsFar", "headsLate"];
    const M = ["avg", "top", "topAt", "pics", "targets", "other", "split"], P = ["n", "avg", "p50", "p95"], L = ["n", "ms", "render", "style", "by"];
    const T = ["s", "fps", "each", "raf", "page", "script", "free", "gpu", "p95", "g100", "low", "lf", "lms", "forced", "proof", "way"];
    const G0 = ["fps", "worst", "under", "p95", "p99", "longest", "low1", "stalls", "stalls250", "stallsPass", "stallsDraw", "stallsPage", "stallsWait", "stallsDrawGpu", "stallsWaitGpu", "busy", "script", "free",
        /* (from here on since the final round: what the game's own report found before and in the page's gaps; a full results file of an older page holds them too) */
        ...CAUSES];
    const H = ["n", "at", "fps", "low", "under", "p95", "g100", "g250", "page", "top", "home", "lost", "lv", "batt", "gc", "rival", "cpu", "sent", "big"];
    const enc = (k, o) => o ? k.map(n => o[n] === undefined ? null : o[n]) : null, dec = (k, a) => a ? Object.fromEntries(k.map((n, i) => [n, a[i]])) : null;
    const s36 = a => Array.isArray(a) ? a.map(v => Math.min(1295, v | 0).toString(36).padStart(2, "0")).join("") : a, u36 = s => typeof s === "string" ? (s.match(/../g) || []).map(v => parseInt(v, 36)) : s;
    const f = x => x ? enc(F, { ...x, per: s36(x.per) }) : null, uf = a => { const o = dec(F, a); if (o) o.per = u36(o.per); return o; };
    const w = x => x ? enc(W, { ...x, tex: enc(X, x.tex) }) : null, uw = a => { const o = dec(W, a); if (o) o.tex = dec(X, o.tex); return o; };
    const half = h => h ? [f(h.f), h.raf, w(h.w), enc(M, h.m), enc(P, h.g), enc(L, h.lf)] : null;
    const uhalf = a => a ? { f: uf(a[0]), raf: a[1], w: uw(a[2]), m: dec(M, a[3]), g: dec(P, a[4]), lf: dec(L, a[5]) } : null;
    const profile = (p, s, i) => p ? p.err ? { err: p.err } : [p.n, p.idle, p.marks, p.step, p.self.slice(0, s), p.incl.slice(0, i)] : null;
    const uprofile = p => p && Array.isArray(p) ? { n: p[0], idle: p[1], marks: p[2], step: p[3], self: p[4], incl: p[5] } : p;

    function short(r, EXPORT) {
        const d = r.device || {};
        const out = { v: 2, x: EXPORT, m: r.mode, w: r.where, t: r.startedAt, el: r.doneAt && r.startedAt ? Math.round((r.doneAt - r.startedAt) / 1000) : null, sw: r.sw && !r.sw.ok ? r.sw.why : undefined, pre: r.pre ? [r.pre.n, r.pre.missed, r.pre.mb, r.pre.ms, r.pre.err || undefined] : null,
            d: { m: d.model, name: d.name, os: d.os, b: d.browser, dpr: d.dpr, s: d.screen, p: d.page, gl: d.gl, r: d.renderer, mt: d.maxTex, a: d.astc ? 1 : 0, tq: d.timer ? 1 : 0, c: d.cores, dm: d.deviceMemory || undefined, hz: d.hz, hzp: d.hzp, rm: d.reducedMotion ? 1 : 0, pf: d.profiler ? 1 : 0, bt: d.battery }, b: r.batt, cl: r.cool, R: [] };
        (r.plan || []).forEach((p, i) => {
            const x = (r.results || [])[i];
            if (!x) { out.R.push([p.label, "-"]); return; }
            if (x.err) { out.R.push([p.label, "err", String(x.err).slice(0, 90), (x.errors || []).slice(0, 2), x.live || null]); return; }
            const m = x.match, extra = { e: x.errorCount ? (x.errors || []).slice(0, 2) : undefined, mi: x.missingCount ? [x.missingCount, (x.missing || []).slice(0, 3)] : undefined, fl: (x.faults || []).length ? x.faults.slice(0, 4) : undefined, vh: x.vis && x.vis.hidden ? [x.vis.hidden, x.vis.ms] : undefined, wk: x.vis ? x.vis.wake : null, rt: x.retried ? String(x.retriedWhy || "").slice(0, 160) || 1 : undefined, ctl: String(x.ctl || "").split("/").slice(-2).join("/") };
            const head = [p.label, "ok", { ...extra, bd: x.build, bo: x.bootMs, sg: x.stageMs, tot: x.totalMs, dpr: x.dpr, pg: x.page, dir: p.dir || "" }];
            if (x.heat) { out.R.push([...head, null, { ...x.heat, matches: (x.heat.matches || []).map(q => enc(H, q)) }]); return; }
            if (x.opening) { const o = x.opening, p = q => [q.ms, q.gap, q.task, q.g100, q.g250, q.still, q.busy]; head[2].op = [Object.keys(o.trials || {}).filter(k => o.trials[k]).join(" "), o.cold, o.openMs, p(o.search), p(o.card), p(o.open), o.open.gaps, o.practised, o.frames, o.drawn && o.drawn.rend, (o.casts || []).map(c => [c.id, c.gap, c.task, c.g100, c.g250]), o.inside, o.early, o.up]; }
            if (!m) { out.R.push(head); return; }
            head[2] = { ...head[2], o: m.openMs, f5: m.first5, rd: m.ready || undefined, vc: m.versus || undefined, q8: m.first8, ad: m.adapt, la: m.late, sa: m.scriptAt == null ? undefined : m.scriptAt, h: m.home, hp: m.heap, a30: m.at30, gw: m.gpuWay, ld: m.ladder, vs: m.vsync, fu: m.full, gm: enc(G0, m.game), dr: m.drawn, fi: m.first, tx: m.tex, k: m.keep, dk: m.deck, sz: m.stage, fa: m.fallen ? 1 : undefined, hs: i === 0 ? m.homeSplit : undefined,
                tn: m.turns ? m.turns.map(t => enc(T, t)) : undefined, tk: m.kind, rl: m.real, tr: m.tried, gl: m.game && m.game.goal ? { pauses: m.game.goal.pauses, way: m.game.goal.way, ladder: m.game.goal.ladder } : undefined, ov: m.ovations, pr: m.prof ? { o: profile(m.prof.open, 20, 20), p: profile(m.prof.play, 40, 50) } : undefined };
            out.R.push([...head, [half(m.open), half(m.play), f(m.all)]]);
        });
        return out;
    }
    /* the short form read back: one object a step */
    function read(s) {
        return { ...s, steps: s.R.map(r => {
            const o = { label: r[0], state: r[1] };
            if (r[1] === "err") return { ...o, err: r[2], errors: r[3], live: r[4] };
            if (r[1] !== "ok") return o;
            const x = r[2] || {}; Object.assign(o, x, { game: dec(G0, x.gm), turns: x.tn ? x.tn.map(t => dec(T, t)) : null, prof: x.pr ? { open: uprofile(x.pr.o), play: uprofile(x.pr.p) } : null });
            if (r[3]) { o.open = uhalf(r[3][0]); o.play = uhalf(r[3][1]); o.all = uf(r[3][2]); }
            if (r[4]) o.heat = { ...r[4], matches: (r[4].matches || []).map(m => dec(H, m)) };
            return o;
        }) };
    }

    /* ---- the link ---- */
    const b64 = bytes => { let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
    async function pack(obj) {
        const raw = new TextEncoder().encode(JSON.stringify(obj));
        if (typeof CompressionStream === "function") try { return "1" + b64(new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer())); } catch (_) { }
        return "0" + b64(raw);
    }
    async function unpack(code) {
        const c = String(code).trim().replace(/^.*#/s, "").replace(/\s+/g, ""), bin = atob(c.slice(1).replace(/-/g, "+").replace(/_/g, "/")), bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
        const raw = c[0] === "1" ? new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()) : bytes;
        return JSON.parse(new TextDecoder().decode(raw));
    }

    /* ---- the tables: [title, head, rows] each, for the pages and the lab's reader ---- */
    const n = v => v == null ? "-" : typeof v === "number" ? String(v) : String(v);
    function tables(s) {
        const R = read(s), ok = R.steps.filter(x => x.state === "ok" && x.all), out = [];
        const d = s.d || {};
        out.push(["The phone", ["", ""], [["Phone", [d.name, d.m].filter(Boolean).join(", ") || "not named"], ["System and browser", [d.os, d.b].filter(Boolean).join(", ")], ["Graphics chip", d.r], ["Screen", `${(d.s || []).join("x")} at ${d.dpr}x, page ${(d.p || []).join("x")}, ${d.hz} Hz on an empty page (90th percentile gap ${d.hzp} ms)`],
            ["GPU timer queries", d.tq ? "yes" : "no"], ["Files read ahead", s.pre ? `${s.pre[0]} files, ${s.pre[1]} missed, ${s.pre[2]} MB in ${Math.round(s.pre[3] / 1000)} s` : "-"], ["The round took", s.el ? `${Math.floor(s.el / 60)} min ${s.el % 60} s` : "-"], ["Battery", (s.b || []).map(v => v == null ? "-" : v + "%").join(" to ")], ["Export", s.x]]]);
        out.push(["Each step", ["Step", "Build", "fps", "Slowest second", "% of time under 30", "p95 ms", "Longest ms", ">100 ms", ">250 ms", "Page ms", "Memory top MB", "Opens ms", "Notes"], R.steps.map(x => {
            if (x.state !== "ok") return [x.label, "", x.state === "err" ? "error: " + x.err : "not run", ...Array(10).fill("")];
            if (!x.all) return [x.label, x.bd, x.heat ? "heat run, below" : "-", ...Array(10).fill("")];
            const top = Math.max(x.open?.m?.top ?? 0, x.play?.m?.top ?? 0), notes = [x.e && "errors: " + x.e.join("; "), x.mi && x.mi[0] + " files missing", x.fl && "faults: " + x.fl.map(q => q.slice(1).join(" ")).join("; "), x.vh && "hidden " + x.vh[0] + "x", x.fa && "fell back", x.rt && "opened twice" + (x.rt === 1 ? "" : " (" + x.rt + ")"), x.dr && x.dr.lost ? "graphics lost " + x.dr.lost + "x" : ""].filter(Boolean).join(", ");
            return [x.label, (x.dir || "a/") + " " + x.bd, n(x.all.fps), n(x.all.low), n(x.all.under), n(x.all.p95), n(x.all.max), n(x.all.g100), n(x.all.g250), n(x.play?.w?.page ?? x.open?.w?.page), n(top), n(x.o), notes];
        })]);
        /* (a page's first match, lab.js openingRun: the parts' longest gap between two frames of the page, then its longest task) */
        const first = R.steps.filter(x => x.op);
        if (first.length) out.push(["A page's first match, from the tap", ["Step", "Cuts on", "Shaders", "Longest stop of the opening, ms", "Its longest task", "Stops over 100 ms", "over 250 ms", "Stood still over 100 ms, ms", "Board up after ms", "Longest stop on the versus card", "in the search", "Frames practised", "Board", "Longest stop at your first Trick", "its longest task", "at your second Trick", "its longest task"],
            first.map(x => { const [on, cold, up, se, ca, op, , pr, , rend, tr = []] = x.op; return [x.label, on || "none", cold ? "new" : "known", ...[op[1], op[2], op[3], op[4], op[5], up, ca[1], se[1], pr, rend, tr[0]?.[1], tr[0]?.[2], tr[1]?.[1], tr[1]?.[2]].map(n)]; })]);
        const held = first.flatMap(x => (x.op[11] || []).flatMap((l, i) => l.map(s => [x.label, ["search", "versus card", "opening"][i], s[0], s[1], s[2], s[3] || "-", s[4] ? `${s[4][0]} ms, draws from ${n(s[4][1])}: ${s[4][2] || "no script"}` : "-"])));
        if (first.some(x => x.op[12])) out.push(["The tap before the graphics were up", ["Step", "Tap, ms after the game started", "Graphics up, ms after the tap", "Frames practised"], first.filter(x => x.op[12]).map(x => [x.label, x.op[12], n(x.op[13]), n(x.op[7])])]);
        if (held.length) out.push(["What stood in each part's longest stops", ["Step", "Part", "From, ms", "ms", "Of it tasks", "The game's parts and graphics calls in it, ms", "Its longest frame"], held]);
        const play = ok.filter(x => x.play);
        const row = (name, get) => [name, ...play.map(x => { try { return n(get(x)); } catch (_) { return "-"; } })];
        if (play.length) out.push(["After the opening", ["", ...play.map(x => x.label)], [row("fps drawn", x => x.play.f.fps), row("fps the page got", x => x.play.raf), row("slowest second", x => x.play.f.low), row("% under 30", x => x.play.f.under), row("median frame ms", x => x.play.f.p50), row("p95 ms", x => x.play.f.p95), row("over 100 ms", x => x.play.f.g100), row("over 250 ms", x => x.play.f.g250),
            row("page ms a frame", x => x.play.w.page), row("of it the frame writer", x => x.play.w.script), row("page busy %", x => x.play.w.busy), row("fps when the page was done early", x => x.play.w.free), row("GPU ms a frame", x => x.play.g && x.play.g.avg), row("GPU p95 ms", x => x.play.g && x.play.g.p95), row("GPU read by", x => x.gw), row("draws", x => x.play.w.draws), row("program changes", x => x.play.w.binds), row("target switches", x => x.play.w.targets), row("screens of fill", x => x.play.w.fill),
            row("uploads", x => x.play.w.tex.uploads), row("sent again", x => (x.play.w.tex.regrets || 0) + (x.play.w.tex.idleRegrets || 0)), ...(ok.some(x => x.play?.w?.tex?.headsFar != null) ? [row("performers asked over the network, late on the board", x => x.play.w.tex.headsFar + ", " + x.play.w.tex.headsLate)] : []), row("memory mean MB over Home", x => x.play.m.avg), row("memory top MB over Home", x => x.play.m.top), row("pictures MB", x => x.play.m.pics), row("render targets MB", x => x.play.m.targets), row("screen period ms", x => x.vs), row("% at the screen's full rate", x => x.fu), row("long tasks (n, ms, longest)", x => (x.play.f.lt || []).join(" / "))]]);
        const op = ok.filter(x => x.open);
        const rowO = (name, get) => [name, ...op.map(x => { try { return n(get(x)); } catch (_) { return "-"; } })];
        if (op.length) out.push(["The opening (first 10 s)", ["", ...op.map(x => x.label)], [rowO("opens in ms", x => x.o), ...(op.some(x => x.f5) ? [rowO("the first five frames, ms after play is asked for", x => x.f5 && x.f5.join(" "))] : []), ...(op.some(x => x.vc) ? [rowO("the versus card's 3.5 s: page's fps, its longest gaps in ms, @ ms after the card came", x => x.vc && [x.vc[0], ...x.vc.slice(1).map(g => g[1] + "@" + g[0])].join(" "))] : []), ...(op.some(x => x.rd && x.rd.some(v => v != null)) ? [rowO("ready behind the versus card: background files sent, rows' sheet, numbers' sheet", x => x.rd && x.rd.map(v => v == null ? "-" : v).join(" "))] : []), ...(op.some(x => x.q8) ? [rowO("frames in each quarter of the first two seconds", x => x.q8 && x.q8.join(" "))] : []), rowO("fps drawn", x => x.open.f.fps), rowO("slowest second", x => x.open.f.low), rowO("over 100 ms", x => x.open.f.g100), rowO("over 250 ms", x => x.open.f.g250), rowO("longest ms", x => x.open.f.max), rowO("page ms a frame", x => x.open.w.page), rowO("uploads", x => x.open.w.tex.uploads), rowO("Home MB", x => x.h), rowO("memory top MB over Home", x => x.open.m.top), rowO("pictures MB", x => x.open.m.pics), rowO("render targets MB", x => x.open.m.targets), rowO("game started ms", x => x.bo)]]);
        /* THE TRIALS (24 Dec 2026): every trial that was on in some of the round's matches and off in others, each read from all
           of them (index.html, "thirty": every pair of trials is on together as often as apart, so one does not colour another) */
        const TR = ok.filter(x => x.tr && x.play && /^[MNO]\d$/.test(x.label)), names = [...new Set(TR.flatMap(x => Object.keys(x.tr)))].filter(t => TR.some(x => x.tr[t] === 1) && TR.some(x => x.tr[t] === 0));
        if (names.length) {
            const mean = (L, get) => { const v = L.map(x => { try { return get(x); } catch (_) { return null; } }).filter(v => v != null && isFinite(v)); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length * 10) / 10 : null; };
            const held = (x, by) => x.gl ? Object.entries(x.gl.pauses || {}).reduce((s, [k, c]) => { const [when, kind, step] = k.split("|"); return s + (when === "play" && kind !== "long" && (!by || step === by) ? c : 0); }, 0) : null;
            const gets = [["fps", x => x.play.f.fps], ["slowest second", x => x.play.f.low], ["% under 30", x => x.play.f.under], ["stops over 0.1 s", x => x.play.f.g100], ["of them held by the drawing (gpu_draw)", x => held(x, "gpu_draw")], ["by a copy (gpu_copy)", x => held(x, "gpu_copy")], ["p95 ms", x => x.play.f.p95], ["page ms a frame", x => x.play.w.page], ["page's fps", x => x.play.raf]];
            out.push(["The trials, off to on (means over the matches with it off and with it on)", ["Trial", "matches", ...gets.map(g => g[0])], names.map(t => { const off = TR.filter(x => x.tr[t] === 0), on = TR.filter(x => x.tr[t] === 1); return [t, off.length + " and " + on.length, ...gets.map(([, g]) => n(mean(off, g)) + " to " + n(mean(on, g)))]; })]);
            out.push(["The same matches one by one", ["Match", "on", ...gets.map(g => g[0])], TR.map(x => [x.label, names.filter(t => x.tr[t] === 1).join(" ") || "none", ...gets.map(([, g]) => n(mean([x], g)))])]);
        }
        const lad = ok.filter(x => (x.ld || []).length);
        if (lad.length) out.push(["Quality steps over time (seconds: share of sharpness, life still, base look, Trick looks)", ["Step", "Changes", "Share of time: full, 0.75x, 0.6x, 1x, still, base, tk1, tk2"], lad.map(x => [x.label, x.ld.map(e => e[0] + " s: " + e[1]).join("; "), ((x.dr || {}).lv || []).join(", ")])]);
        out.push(["Frames in each second", ["Step", "from the board's first frame"], ok.map(x => [x.label, (x.all.per || []).join(" ")])]);
        const big = ok.filter(x => (x.open?.f?.big || []).length || (x.play?.f?.big || []).length);
        if (big.length) out.push(["Stops over 250 ms (at ms, ms, longest task in it, uploads in it)", ["Step", "Opening", "After"], big.map(x => [x.label, (x.open?.f?.big || []).map(b => b.slice(0, 4).join("/")).join("  "), (x.play?.f?.big || []).map(b => b.slice(0, 4).join("/")).join("  ")])]);
        /* each stop from the inside (since the final round): the second of the match, and what stood in it */
        const inside = [], at = (l, from, b) => { const s = b[4]; if (s) inside.push([l, Math.round((from + b[0]) / 100) / 10, b[1], s.c == null ? "-" : s.c.length ? "yes, at " + s.c.join(", ") : "no", s.w == null ? "-" : s.w.map(t => t[1] + " at " + t[0]).join(", ") || "no", (s.t || []).map(t => t[1] + " at " + t[0]).join(", ") || "-",
            (s.f || []).map(q => `${q[1]} at ${q[0]}${q[2] == null ? "" : ", draws from " + q[2]}: ${q[4].map(z => `${z[0]} ${z[2]}${z[3] ? " (" + z[3] + " layout)" : ""}`).join(", ") || "no script"}`).join("; ") || "-"]); };
        for (const x of ok) { for (const b of x.open?.f?.big || []) at(x.label, 0, b); for (const b of x.play?.f?.big || []) at(x.label, 10000, b); }
        for (const x of R.steps) for (const m of x.heat?.matches || []) for (const b of m.big || []) at(x.label + " match " + m.n, 0, b);
        if (inside.length) out.push(["Inside each stop over 250 ms", ["Step", "Second of the match", "ms", "A whole collection ended in it", "The worker's clock stood too, ms at ms", "Tasks, ms at ms", "Long frames, ms at ms, and the scripts over 5 ms in them"], inside.sort((x, y) => y[2] - x[2])]);
        const why = ok.filter(x => x.game && CAUSES.some(k => x.game[k] > 0)), named = CAUSES.filter(k => why.some(x => x.game[k] > 0));
        if (why.length) out.push(["Where the game's own report puts the page's gaps over 100 ms", ["Step", ...named.map(k => k.slice(6))], why.map(x => [x.label, ...named.map(k => n(x.game[k]))])]);
        const split = ok.filter(x => x.play?.m?.split || x.open?.m?.split);
        if (split.length) out.push(["Render targets at their most, MB", ["Step", "Opening", "After"], split.map(x => [x.label, Object.entries(x.open?.m?.split || {}).map(e => e.join(" ")).join(", "), Object.entries(x.play?.m?.split || {}).map(e => e.join(" ")).join(", ")])]);
        out.push(["The picture store and the deck", ["Step", "peak, budget, floor, room MB", "kept copies (on, takes, takes B, lays, lays B, MB)", "deck"], ok.map(x => [x.label, x.tx ? [x.tx.peak, x.tx.budget, x.tx.floor, x.tx.room].join(", ") + " " + x.tx.set : "-", (x.k || []).join(", "), (x.dk || []).map(v => Array.isArray(v) ? v.join("/") : v).join(", ")])]);
        const STATE = { none: "silent, every file at hand", sound: "the game's sound", calm: "the same sound, larger buffers", files: "pictures downloading", all: "sound and downloads", asis: "as it is", pre: "the next frame drawn in the wait", prechip: "that, and the chip told at once", nodraw: "the chip draws nothing", bare: "page layers hidden", low: "board at 1x", page: "the whole page hidden", hand: "the hand hidden", energy: "the Energy bar hidden", hud: "the top bar hidden", stages: "the stages' page parts hidden",
            one: "one pass", two: "two passes", one75: "one pass at 0.75x", two75: "two passes at 0.75x", one1x: "one pass at 1x", two1x: "two passes at 1x", cells: "deck in cells", sheet: "deck on one sheet", sharp: "full sharpness, nothing lighter", base: "full sharpness, lighter effects", x1: "board at 1x", x1base: "board at 1x, lighter effects", quads: "a particle once", corners: "a particle four times", early: "the chip starts at once", stores: "the small stores take turns", fill: "the page fills its idle time", work: "a worker that never rests" };
        const ov = ok.filter(x => x.ov && x.ov.length);
        if (ov.length) out.push(["Your Ovations as a player gets them (a storm and a Snowball Toss, then a Snowball Toss alone, 4 s each)", ["Step", "Build", "At second", "Storm's particles", "fps", "slowest second", "longest ms", "page ms", "alone: fps", "slowest second", "longest ms", "page ms"],
            ov.flatMap(x => x.ov.map(o => [x.label, x.dir ? "side B" : "side A", ...o.map(n)]))]);
        /* (WHAT A REAL MATCH HAS, lab.js: the sound's own numbers, and what the browser's cache still held at the end) */
        const rl = ok.filter(x => x.rl);
        if (rl.length) out.push(["Sound and downloads", ["", ...rl.map(x => x.label)], [["a tap was needed for the sound", x => x.rl.tap ? "yes" : "no"], ["the game's sound: rate, buffer ms, output ms", x => (x.rl.hear?.sound || []).join(" / ")], ["larger buffers: the same", x => (x.rl.hear?.calm || []).join(" / ")], ["output ms at the end, both", x => Object.values(x.rl.late || {}).join(" / ")],
            ["fetched in the turns", x => `${x.rl.files} files, ${x.rl.mb} MB`], ["of those the browser still held", x => `${x.rl.kept?.turns?.[2]} files, ${x.rl.kept?.turns?.[3]} MB`], ["read ahead at the start", x => `${x.rl.kept?.ahead?.[0]} files, ${x.rl.kept?.ahead?.[1]} MB`], ["of those the browser still held", x => `${x.rl.kept?.ahead?.[2]} files, ${x.rl.kept?.ahead?.[3]} MB`], ["the site's storage, used / allowed MB", x => (x.rl.kept?.quota || []).join(" / ")]].map(([k, f]) => [k, ...rl.map(f)])]);
        for (const x of ok) if (x.turns) out.push([`Turns inside one match (${x.label}, ${x.dir ? "side B" : "side A"})`, ["State", "fps", "each", "slowest second", "page's fps", "page ms", "writer ms", "fps when done early", "GPU ms", "p95 ms", ">100 ms", "long frames a s", "their ms a s", "forced layout ms a s", "a frame's ms before / in / after the drawing / idle / handed over late", "% chip still busy", "after the step until the thread is free / then waiting for the next step / % of frames so / % free before their time", "proof"],
            x.turns.map(t => [STATE[t.s] || t.s, n(t.fps), (t.each || []).join(" "), n(t.low), n(t.raf), n(t.page), n(t.script), n(t.free), n(t.gpu), n(t.p95), n(t.g100), n(t.lf), n(t.lms), n(t.forced), t.way ? t.way.slice(0, 5).map(n).join(" / ") : "-", n(t.way && t.way[5]), t.way && t.way.length > 6 ? t.way.slice(6).map(n).join(" / ") : "-", (t.proof || []).map(p => p ? p.join("/") : "-").join(" ")])]);
        const G1 = G0.filter(k => !CAUSES.includes(k)); out.push(["The game's own frame report", ["", ...G1], ok.map(x => [x.label, ...G1.map(k => n(x.game && x.game[k]))])]);
        for (const x of ok) for (const [h, name] of [[x.open, "opening"], [x.play, "after"]]) if (h && h.lf && h.lf.n > 2 && (x.label === "A3" || x.label === "B3" || x.prof)) out.push([`Long frames, ${x.label} ${name}: ${h.lf.n}, ${h.lf.ms} ms, rendering ${h.lf.render}, style and layout to paint ${h.lf.style}`, ["Kind", "Function", "File", "Times", "ms", "forced layout ms"], h.lf.by]);
        for (const x of ok) if (x.prof) for (const k of ["open", "play"]) { const p = x.prof[k]; if (!p || p.err) { if (p) out.push([`Profile ${k}`, [""], [[p.err]]]); continue; }
            const pc = v => (v * 100 / p.n).toFixed(1); out.push([`The page's thread, sampled, ${k === "open" ? "opening" : "after"}: ${p.n} samples of ${p.step} ms, ${pc(p.idle)}% idle ${JSON.stringify(p.marks)}`, ["% itself", "function|file|line", "% with what it calls", "function|file|line"], Array.from({ length: Math.max(p.self.length, p.incl.length) }, (_, i) => [p.self[i] ? pc(p.self[i][1]) : "", p.self[i] ? p.self[i][0] : "", p.incl[i] ? pc(p.incl[i][1]) : "", p.incl[i] ? p.incl[i][0] : ""])]); }
        /* an iPhone's tester typed these: at the start, between the two sides, at the end */
        if (R.steps.some(x => x.heat) && (R.b || []).length > 2) out.push(["Battery, typed by the tester", ["", ...R.steps.map(x => x.label)], [["From, to %", ...R.steps.map((x, i) => `${n(R.b[i])} to ${n(R.b[i + 1])}`)], ["% an hour", ...R.steps.map((x, i) => x.heat && x.heat.secs && R.b[i] && R.b[i + 1] ? Math.round((R.b[i] - R.b[i + 1]) * 36000 / x.heat.secs) / 10 : "-")]]]);
        if (R.cl) out.push(["The phone's own speed: a fixed piece of work, ms, timed before each side", ["", "ms"], [["Before the first side", n(R.cl.first)], ["As the first side ended", n(R.cl.warm)], ["After the rest, before the second", n(R.cl.last)], ["Rested, s", n(R.cl.waited)]]]);
        for (const x of R.steps) if (x.heat) {
            out.push([`Matches back to back, ${x.label}`, ["Match", "from s", "fps", "slowest second", "% under 30", "p95", ">100", ">250", "page ms", "memory top MB", "Home MB after", "lost", "steps", "battery", "whole collections", "rival", "fixed work on Home before it, ms", "pictures sent, again"], x.heat.matches.map(m => H.filter(k => k !== "big").map(k => n(Array.isArray(m[k]) ? m[k].join(" ") : m[k])))]);
            const twice = [...new Set(x.heat.matches.map(m => m.rival))].filter(r => r).map(r => x.heat.matches.filter(m => m.rival === r)).filter(L => L.length > 1).map(L => [L[0], L[L.length - 1]]);
            if (twice.length) out.push([`Heat, ${x.label}: the same match, first and last time in the run`, ["Rival", "matches", "fps", "slowest second", "% under 30", "page ms", "fixed work, ms"], twice.map(([a, z]) => [a.rival, a.n + " and " + z.n, ...["fps", "low", "under", "page", "cpu"].map(k => n(a[k]) + " to " + n(z[k]))])]);
            if (x.heat.b0 != null) out.push([`Battery, ${x.label}`, ["", ""], [["From, to %", [x.heat.b0, x.heat.b1].join(" to ")], ["Charging", n(x.heat.charging)], ["Changes (s, %)", (x.heat.levels || []).map(l => l.join(" s ")).join(", ")], ["% an hour", n(x.heat.perHour)]]]);
        }
        return out;
    }
    /* the two sides, each number's mean over its steps */
    function sides(s) {
        const R = read(s), by = l => R.steps.find(x => x.label === l && x.all), mean = (ls, f) => { const v = ls.map(by).filter(Boolean).map(x => { try { return f(x); } catch (_) { return null; } }).filter(v => v != null && isFinite(v)); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length * 10) / 10 : null; };
        const top = x => Math.max(x.open?.m?.top ?? 0, x.play?.m?.top ?? 0), dpr = (s.d && s.d.dpr) || 1;
        /* the mean share of the phone's own density over the step, from the steps the ladder took (0.25 stands for 1x) */
        const sharp = x => { const L = x.ld || [], T = (x.all.per || []).length; if (!L.length || !T) return null; let sum = 0; L.forEach((e, i) => { const to = i + 1 < L.length ? L[i + 1][0] : T, k = Number(String(e[1]).split(" ")[0]); sum += Math.max(0, Math.min(T, to) - e[0]) * (k === 0.25 ? 1 / dpr : k); }); return sum * 100 / T; };
        const rows = [["Frames a second", x => x.all.fps], ["Slowest second", x => x.all.low], ["Slowest second after the opening", x => x.play.f.low], ["% of time under 30", x => x.all.under], ["Stops over 0.1 s", x => x.all.g100], ["Stops over 0.25 s", x => x.all.g250], ["Page's work a frame, ms", x => x.play.w.page], ["Graphics memory of the match at its most, MB", top], ["Match opens in, ms", x => x.o],
            /* (the ladder's step a quarter of a second: a saving may go into sharpness instead of frames) */
            ["Sharpness drawn, % of full, mean", x => sharp(x)], ["Graphics memory after the opening, mean MB", x => x.play.m.avg], ["Draws a frame", x => x.play.w.draws], ["Pictures sent again", x => (x.play.w.tex.regrets || 0) + (x.play.w.tex.idleRegrets || 0)]];
        return { head: ["", "Side A", "Side B", "Side A, full quality", "Side B, full quality"], rows: rows.map(([name, f]) => [name, ...[["A1", "A2"], ["B1", "B2"], ["A3", "A4"], ["B3", "B4"]].map(l => mean(l, f))]) };
    }
    G.HRRows = { short, read, pack, unpack, tables, sides };
})(typeof window !== "undefined" ? window : globalThis);
