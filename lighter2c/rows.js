/* The round's results: the short form the results link carries, and the tables made from it. One file for the round page
   (index.html), the reader page (r.html) and the lab's reader (../read.mjs). */
(function (G) {
    "use strict";
    const F = ["fps", "n", "low", "lowAt", "under", "p50", "p95", "max", "g100", "g250", "per", "big", "lt"];
    const W = ["page", "script", "busy", "free", "draws", "binds", "targets", "fill", "skipped", "hatched", "bottom", "tex"];
    const X = ["uploads", "evicted", "regrets", "regretBytes", "idleRegrets", "bytesBack", "pageAgain", "pageMisses", "standIns", "standSkips", "failed", "decodedBytes", "waits"];
    const M = ["avg", "top", "topAt", "pics", "targets", "other", "split"], P = ["n", "avg", "p50", "p95"], L = ["n", "ms", "render", "style", "by"];
    const T = ["s", "fps", "each", "raf", "page", "script", "free", "gpu", "p95", "g100", "low", "lf", "lms", "forced", "proof"];
    const G0 = ["fps", "worst", "under", "p95", "p99", "longest", "low1", "stalls", "stalls250", "stallsPass", "stallsDraw", "stallsPage", "stallsWait", "stallsDrawGpu", "stallsWaitGpu", "busy", "script", "free"];
    const H = ["n", "at", "fps", "low", "under", "p95", "g100", "g250", "page", "top", "home", "lost", "lv", "batt"];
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
            d: { m: d.model, name: d.name, os: d.os, b: d.browser, dpr: d.dpr, s: d.screen, p: d.page, gl: d.gl, r: d.renderer, mt: d.maxTex, a: d.astc ? 1 : 0, tq: d.timer ? 1 : 0, c: d.cores, dm: d.deviceMemory || undefined, hz: d.hz, hzp: d.hzp, rm: d.reducedMotion ? 1 : 0, pf: d.profiler ? 1 : 0, bt: d.battery }, b: r.batt, R: [] };
        (r.plan || []).forEach((p, i) => {
            const x = (r.results || [])[i];
            if (!x) { out.R.push([p.label, "-"]); return; }
            if (x.err) { out.R.push([p.label, "err", String(x.err).slice(0, 90), (x.errors || []).slice(0, 2), x.live || null]); return; }
            const m = x.match, extra = { e: x.errorCount ? (x.errors || []).slice(0, 2) : undefined, mi: x.missingCount ? [x.missingCount, (x.missing || []).slice(0, 3)] : undefined, fl: (x.faults || []).length ? x.faults.slice(0, 4) : undefined, vh: x.vis && x.vis.hidden ? [x.vis.hidden, x.vis.ms] : undefined, wk: x.vis ? x.vis.wake : null, rt: x.retried ? 1 : undefined, ctl: String(x.ctl || "").split("/").slice(-2).join("/") };
            const head = [p.label, "ok", { ...extra, bd: x.build, bo: x.bootMs, sg: x.stageMs, tot: x.totalMs, dpr: x.dpr, pg: x.page, dir: p.dir || "" }];
            if (x.heat) { out.R.push([...head, null, { ...x.heat, matches: (x.heat.matches || []).map(q => enc(H, q)) }]); return; }
            if (!m) { out.R.push(head); return; }
            head[2] = { ...head[2], o: m.openMs, ad: m.adapt, la: m.late, h: m.home, hp: m.heap, a30: m.at30, gw: m.gpuWay, ld: m.ladder, vs: m.vsync, fu: m.full, gm: enc(G0, m.game), dr: m.drawn, fi: m.first, tx: m.tex, k: m.keep, dk: m.deck, sz: m.stage, fa: m.fallen ? 1 : undefined, hs: i === 0 ? m.homeSplit : undefined,
                tn: m.turns ? m.turns.map(t => enc(T, t)) : undefined, tk: m.kind, pr: m.prof ? { o: profile(m.prof.open, 20, 20), p: profile(m.prof.play, 40, 50) } : undefined };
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
            const top = Math.max(x.open?.m?.top ?? 0, x.play?.m?.top ?? 0), notes = [x.e && "errors: " + x.e.join("; "), x.mi && x.mi[0] + " files missing", x.fl && "faults: " + x.fl.map(q => q.slice(1).join(" ")).join("; "), x.vh && "hidden " + x.vh[0] + "x", x.fa && "fell back", x.rt && "opened twice", x.dr && x.dr.lost ? "graphics lost " + x.dr.lost + "x" : ""].filter(Boolean).join(", ");
            return [x.label, (x.dir || "a/") + " " + x.bd, n(x.all.fps), n(x.all.low), n(x.all.under), n(x.all.p95), n(x.all.max), n(x.all.g100), n(x.all.g250), n(x.play?.w?.page ?? x.open?.w?.page), n(top), n(x.o), notes];
        })]);
        const play = ok.filter(x => x.play);
        const row = (name, get) => [name, ...play.map(x => { try { return n(get(x)); } catch (_) { return "-"; } })];
        if (play.length) out.push(["After the opening", ["", ...play.map(x => x.label)], [row("fps drawn", x => x.play.f.fps), row("fps the page got", x => x.play.raf), row("slowest second", x => x.play.f.low), row("% under 30", x => x.play.f.under), row("median frame ms", x => x.play.f.p50), row("p95 ms", x => x.play.f.p95), row("over 100 ms", x => x.play.f.g100), row("over 250 ms", x => x.play.f.g250),
            row("page ms a frame", x => x.play.w.page), row("of it the frame writer", x => x.play.w.script), row("page busy %", x => x.play.w.busy), row("fps when the page was done early", x => x.play.w.free), row("GPU ms a frame", x => x.play.g && x.play.g.avg), row("GPU p95 ms", x => x.play.g && x.play.g.p95), row("GPU read by", x => x.gw), row("draws", x => x.play.w.draws), row("program changes", x => x.play.w.binds), row("target switches", x => x.play.w.targets), row("screens of fill", x => x.play.w.fill),
            row("uploads", x => x.play.w.tex.uploads), row("sent again", x => (x.play.w.tex.regrets || 0) + (x.play.w.tex.idleRegrets || 0)), row("memory mean MB over Home", x => x.play.m.avg), row("memory top MB over Home", x => x.play.m.top), row("pictures MB", x => x.play.m.pics), row("render targets MB", x => x.play.m.targets), row("screen period ms", x => x.vs), row("% at the screen's full rate", x => x.fu), row("long tasks (n, ms, longest)", x => (x.play.f.lt || []).join(" / "))]]);
        const op = ok.filter(x => x.open);
        const rowO = (name, get) => [name, ...op.map(x => { try { return n(get(x)); } catch (_) { return "-"; } })];
        if (op.length) out.push(["The opening (first 10 s)", ["", ...op.map(x => x.label)], [rowO("opens in ms", x => x.o), rowO("fps drawn", x => x.open.f.fps), rowO("slowest second", x => x.open.f.low), rowO("over 100 ms", x => x.open.f.g100), rowO("over 250 ms", x => x.open.f.g250), rowO("longest ms", x => x.open.f.max), rowO("page ms a frame", x => x.open.w.page), rowO("uploads", x => x.open.w.tex.uploads), rowO("Home MB", x => x.h), rowO("memory top MB over Home", x => x.open.m.top), rowO("pictures MB", x => x.open.m.pics), rowO("render targets MB", x => x.open.m.targets), rowO("game started ms", x => x.bo)]]);
        const lad = ok.filter(x => (x.ld || []).length);
        if (lad.length) out.push(["Quality steps over time (seconds: share of sharpness, life still, base look, Trick looks)", ["Step", "Changes", "Share of time: full, 0.75x, 0.6x, 1x, still, base, tk1, tk2"], lad.map(x => [x.label, x.ld.map(e => e[0] + " s: " + e[1]).join("; "), ((x.dr || {}).lv || []).join(", ")])]);
        out.push(["Frames in each second", ["Step", "from the board's first frame"], ok.map(x => [x.label, (x.all.per || []).join(" ")])]);
        const big = ok.filter(x => (x.open?.f?.big || []).length || (x.play?.f?.big || []).length);
        if (big.length) out.push(["Stops over 250 ms (at ms, ms, longest task in it, uploads in it)", ["Step", "Opening", "After"], big.map(x => [x.label, (x.open?.f?.big || []).map(b => b.join("/")).join("  "), (x.play?.f?.big || []).map(b => b.join("/")).join("  ")])]);
        const split = ok.filter(x => x.play?.m?.split || x.open?.m?.split);
        if (split.length) out.push(["Render targets at their most, MB", ["Step", "Opening", "After"], split.map(x => [x.label, Object.entries(x.open?.m?.split || {}).map(e => e.join(" ")).join(", "), Object.entries(x.play?.m?.split || {}).map(e => e.join(" ")).join(", ")])]);
        out.push(["The picture store and the deck", ["Step", "peak, budget, floor, room MB", "kept copies (on, takes, takes B, lays, lays B, MB)", "deck"], ok.map(x => [x.label, x.tx ? [x.tx.peak, x.tx.budget, x.tx.floor, x.tx.room].join(", ") + " " + x.tx.set : "-", (x.k || []).join(", "), (x.dk || []).map(v => Array.isArray(v) ? v.join("/") : v).join(", ")])]);
        const STATE = { asis: "as it is", nodraw: "the chip draws nothing", bare: "page layers hidden", low: "board at 1x", page: "the whole page hidden", hand: "the hand hidden", energy: "the Energy bar hidden", hud: "the top bar hidden", stages: "the stages' page parts hidden",
            one: "one pass", two: "two passes", one75: "one pass at 0.75x", two75: "two passes at 0.75x", cells: "deck in cells", sheet: "deck on one sheet", quads: "a particle once", corners: "a particle four times" };
        for (const x of ok) if (x.turns) out.push([`Turns inside one match (${x.label}, ${x.dir ? "side B" : "side A"})`, ["State", "fps", "each", "slowest second", "page's fps", "page ms", "writer ms", "fps when done early", "GPU ms", "p95 ms", ">100 ms", "long frames a s", "their ms a s", "forced layout ms a s", "proof"],
            x.turns.map(t => [STATE[t.s] || t.s, n(t.fps), (t.each || []).join(" "), n(t.low), n(t.raf), n(t.page), n(t.script), n(t.free), n(t.gpu), n(t.p95), n(t.g100), n(t.lf), n(t.lms), n(t.forced), (t.proof || []).map(p => p ? p.join("/") : "-").join(" ")])]);
        out.push(["The game's own frame report", ["", ...G0], ok.map(x => [x.label, ...G0.map(k => n(x.game && x.game[k]))])]);
        for (const x of ok) for (const [h, name] of [[x.open, "opening"], [x.play, "after"]]) if (h && h.lf && h.lf.n > 2 && (x.label === "A3" || x.label === "B3" || x.prof)) out.push([`Long frames, ${x.label} ${name}: ${h.lf.n}, ${h.lf.ms} ms, rendering ${h.lf.render}, style and layout to paint ${h.lf.style}`, ["Kind", "Function", "File", "Times", "ms", "forced layout ms"], h.lf.by]);
        for (const x of ok) if (x.prof) for (const k of ["open", "play"]) { const p = x.prof[k]; if (!p || p.err) { if (p) out.push([`Profile ${k}`, [""], [[p.err]]]); continue; }
            const pc = v => (v * 100 / p.n).toFixed(1); out.push([`The page's thread, sampled, ${k === "open" ? "opening" : "after"}: ${p.n} samples of ${p.step} ms, ${pc(p.idle)}% idle ${JSON.stringify(p.marks)}`, ["% itself", "function|file|line", "% with what it calls", "function|file|line"], Array.from({ length: Math.max(p.self.length, p.incl.length) }, (_, i) => [p.self[i] ? pc(p.self[i][1]) : "", p.self[i] ? p.self[i][0] : "", p.incl[i] ? pc(p.incl[i][1]) : "", p.incl[i] ? p.incl[i][0] : ""])]); }
        /* an iPhone's tester typed these: at the start, between the two sides, at the end */
        if (R.steps.some(x => x.heat) && (R.b || []).length > 2) out.push(["Battery, typed by the tester", ["", ...R.steps.map(x => x.label)], [["From, to %", ...R.steps.map((x, i) => `${n(R.b[i])} to ${n(R.b[i + 1])}`)], ["% an hour", ...R.steps.map((x, i) => x.heat && x.heat.secs && R.b[i] && R.b[i + 1] ? Math.round((R.b[i] - R.b[i + 1]) * 36000 / x.heat.secs) / 10 : "-")]]]);
        for (const x of R.steps) if (x.heat) {
            out.push([`Matches back to back, ${x.label}`, ["Match", "from s", "fps", "slowest second", "% under 30", "p95", ">100", ">250", "page ms", "memory top MB", "Home MB after", "lost", "steps", "battery"], x.heat.matches.map(m => H.map(k => n(Array.isArray(m[k]) ? m[k].join(" ") : m[k])))]);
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
