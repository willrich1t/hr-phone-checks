/* The lighter-matches phone round's driver (22 Dec 2026). play.html loads it BEFORE the client harness (fake-signalr.js,
   fixture.js) and cost-script.js (the measuring lab's own match, tools/perf/match-cost/script.js, so a phone and the lab
   play the same match). It plays one scripted match on the real client, measures it, hands the result to the round's
   page and goes back to it. Nothing here is the game: the game is the production client make.mjs exported, on the
   harness's fake API in the page.

   One run is play.html?run=<n>&row=<row>, the round page's plan read from localStorage. Its fields:
     scene  busy | quiet | still     which of the script's matches
     secs   seconds measured, from the board's first drawn frame; the first OPEN_SECS are read apart (the opening)
     ship   1: the quality ladder on, as the server ships it; 0: every match at full quality
     keep   0: __PARK_TL_KEEP__=false, the Trick looks' two kept copies of the board off (the iPhone thread's question)
     gpu    1: the graphics chip's time a frame: timer queries where the browser has them, else a fence to its signal
     turns  1: after the opening, one match in turns of TURN_SECS: as it is, the chip told to draw nothing
              (RASTERIZER_DISCARD), the page's own layers over the board hidden, the board at 1x
     prof   1: the browser's own sampling profile of the page's thread (Chromium; the worker sends the header it needs)
     x3     1: the page told the screen is 3x (an iPhone XR drawing an 11 Pro Max's pixels)
     heat   minutes: matches back to back, each with its end, its result and Home, with the battery

   Every rate is of the frames the BOARD drew (the stage's own count and clock); the page's animation frames are kept
   beside them. Nothing personal is read: the browser's user agent, the phone's model as the browser names it, the GPU's
   name and the screen. */
(function () {
    "use strict";
    const T0 = performance.now(), OPEN_SECS = 10, TURN_SECS = 4, TURN_SKIP_MS = 1000;
    const Q = new URLSearchParams(location.search);
    const KEY = "hrLighter-lighter1" + (Q.get("row") || "");
    const readRow = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (_) { return {}; } };
    const writeRow = r => { try { localStorage.setItem(KEY, JSON.stringify(r)); return true; } catch (_) { return false; } };
    const row = readRow(), runIndex = Q.has("run") ? Number(Q.get("run")) : -1;
    const planned = runIndex >= 0 && Array.isArray(row.plan) ? row.plan[runIndex] || null : null;
    const pick = (k, d) => planned && planned[k] != null ? planned[k] : Q.has(k) ? Q.get(k) : d;
    const on = (k, d) => String(pick(k, d)) === "1";
    const cfg = {
        label: String(pick("label", "")), scene: String(pick("scene", "busy")), seed: Number(pick("seed", 1)) >>> 0 || 1, secs: Number(pick("secs", 45)),
        ship: on("ship", 1), keep: on("keep", 1), gpu: on("gpu", 0), turns: on("turns", 0), prof: on("prof", 0), x3: on("x3", 0),
        heat: Number(pick("heat", 0)) || 0, play: Number(pick("play", 100)) || 100, home: Number(pick("home", 2500)), ret: String(Q.get("ret") || "")
    };
    window.__lab = { cfg, T0, done: false, result: null };
    const r1 = v => v == null || !Number.isFinite(+v) ? null : Math.round(v * 10) / 10, r2 = v => v == null || !Number.isFinite(+v) ? null : Math.round(v * 100) / 100;
    const mb = v => v == null ? null : r1(v / 1048576);
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const waitFor = async (fn, ms, what) => { const end = performance.now() + ms; for (;;) { let v = null; try { v = fn(); } catch (_) { } if (v) return v; if (performance.now() > end) throw new Error("timed out waiting for " + what); await sleep(50); } };

    /* ---- the screen stays on; a time the page was hidden is counted, so such a run can be told apart ---- */
    const vis = { hidden: 0, ms: 0, wake: 0, since: document.visibilityState === "hidden" ? performance.now() : null };
    let lock = null;
    const keepAwake = async () => {
        if (document.visibilityState !== "visible" || (lock && !lock.released)) return;
        try { lock = navigator.wakeLock ? await navigator.wakeLock.request("screen") : null; if (lock) vis.wake = 1; } catch (_) { }
    };
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") { vis.hidden++; vis.since = performance.now(); }
        else { if (vis.since != null) vis.ms += performance.now() - vis.since; vis.since = null; keepAwake(); }
    });
    keepAwake();

    /* ---- leaving: the game asks "Leave site?" during a match; the round leaves on purpose ---- */
    let leaving = false;
    addEventListener("beforeunload", e => { if (leaving) e.stopImmediatePropagation(); });
    const leaveTo = url => {
        leaving = true;
        try { window.HypeRivalsLeaveGuard?.intend?.("phone-round"); } catch (_) { }
        location.replace(url);
    };

    /* ---- a run the browser started again (memory, a crash) is written down as such, never played twice ---- */
    if (runIndex >= 0 && cfg.ret) {
        row.started = row.started && typeof row.started === "object" ? row.started : {};
        row.results = Array.isArray(row.results) ? row.results : [];
        if (row.started[runIndex] && !row.results[runIndex]) {
            row.results[runIndex] = { label: cfg.label, err: "reloaded", live: row.live || null };
            delete row.live; writeRow(row);
            window.__lab.done = true;
            location.replace(cfg.ret);
            return;
        }
        row.started[runIndex] = Date.now(); writeRow(row);
    }

    /* ---- every run starts as a fresh launch: the harness's emulated server keeps its rows in this origin's stores ---- */
    try {
        for (let i = localStorage.length - 1; i >= 0; i -= 1) { const k = localStorage.key(i); if (k !== null && !k.startsWith("hrLighter-lighter1")) localStorage.removeItem(k); }
        sessionStorage.clear();
    } catch (_) { }

    /* ---- the switches a run needs, before the game's scripts ---- */
    if (cfg.ship) globalThis.__fixtureLighter = "all"; /* (make.mjs lets the harness's switch carry it, as the server's LighterFamilies) */
    if (!cfg.keep) globalThis.__PARK_TL_KEEP__ = false;
    if (cfg.x3) try { Object.defineProperty(window, "devicePixelRatio", { configurable: true, get: () => 3 }); } catch (_) { }

    /* ---- what went wrong ---- */
    const errors = [], missing = [], faults = [];
    addEventListener("error", e => { errors.push(String(e.message || e.error || "error").slice(0, 160)); });
    addEventListener("unhandledrejection", e => { errors.push("rejection " + String(e.reason && (e.reason.message || e.reason) || "").slice(0, 160)); });
    try { navigator.serviceWorker?.addEventListener("message", e => { if (e.data && e.data.missing) missing.push(String(e.data.missing).slice(0, 120)); }); } catch (_) { }

    /* ---- long tasks and long frames, where the browser reports them (Chromium) ---- */
    const longTasks = [], longFrames = [];
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) longTasks.push([e.startTime, e.duration]); }).observe({ type: "longtask", buffered: true }); } catch (_) { }
    try {
        if (PerformanceObserver.supportedEntryTypes.includes("long-animation-frame"))
            new PerformanceObserver(l => { for (const e of l.getEntries()) if (longFrames.length < 3000) longFrames.push([e.startTime, e.duration, e.renderStart || 0, e.styleAndLayoutStart || 0,
                Array.from(e.scripts || [], s => [String(s.invokerType || "").slice(0, 14), String(s.sourceFunctionName || s.invoker || "").slice(0, 32), String(s.sourceURL || "").split(/[?#]/)[0].split("/").pop().slice(0, 24), s.duration || 0, s.forcedStyleAndLayoutDuration || 0])]); }).observe({ type: "long-animation-frame", buffered: true });
        else longFrames.none = true;
    } catch (_) { longFrames.none = true; }
    /* a window's long frames: how many, their ms, their rendering and their style-to-paint part, and the scripts in
       them by time (six: kind, function, file, times, ms, forced layout ms) */
    function longFramesIn(a, b) {
        if (longFrames.none) return null;
        const list = longFrames.filter(e => e[0] >= a && e[0] < b), by = new Map();
        let ms = 0, render = 0, style = 0;
        for (const e of list) {
            const end = e[0] + e[1]; ms += e[1]; if (e[2] > 0) render += end - e[2]; if (e[3] > 0) style += end - e[3];
            for (const s of e[4]) { const k = s[0] + "|" + s[1] + "|" + s[2]; let t = by.get(k); if (!t) by.set(k, t = [s[0], s[1], s[2], 0, 0, 0]); t[3]++; t[4] += s[3]; t[5] += s[4]; }
        }
        return { n: list.length, ms: Math.round(ms), render: Math.round(render), style: Math.round(style), by: [...by.values()].sort((x, y) => y[4] - x[4]).slice(0, 6).map(t => [t[0], t[1], t[2], t[3], Math.round(t[4]), Math.round(t[5])]) };
    }

    /* ---- the stage ---- */
    const stageOf = M => { try { return M._parkRend?.drawn?.stage || M._parkView?.surf?.stage || window.RR?.__test?.matchPageStage?.() || null; } catch (_) { return null; } };
    /* the board's own view (make.mjs lets the park module name it to the lab, weakly; the page's handle has no reading of
       the ladder's steps) */
    const viewOf = () => { try { return globalThis.__labView?.deref?.() || null; } catch (_) { return null; } };
    const pxOf = t => { try { return t && t.source ? t.source.pixelWidth * t.source.pixelHeight * 4 : 0; } catch (_) { return 0; } };
    /* the render targets one by one, as Textures._targets counts them */
    function targetsOf(st) {
        const o = {}, own = st.glc || st.canvas, D = st.deck;
        const add = (k, n) => { if (n > 0) o[k] = (o[k] || 0) + n; };
        add("own", own ? own.width * own.height * 4 : 0); add("out", st.outBytes || 0); add("deck", D ? D.bytes || 0 : 0);
        try { add("strip", D && D.patch ? D.patch.stripBytes() : 0); } catch (_) { }
        add("low", pxOf(st.lowRT)); add("bottom", pxOf(st.bottom && st.bottom.rt)); add("keep", pxOf(st.keep && st.keep.rt)); add("keepB", pxOf(st.keep && st.keep.rtB)); add("ko", pxOf(st.cel && st.cel.rt));
        for (const s of st.surfaces || []) for (const l of s.layers || []) add("L:" + String(l.name).split(" ")[0].slice(0, 16), pxOf(l.rt));
        return o;
    }
    const sum = o => { let s = 0; for (const k in o) s += o[k]; return s; };
    /* what the stage calls a fault or a fall, with its words */
    function hookFaults(st, M) {
        for (const [o, k] of [[st, "_fault"], [st, "fallBack"], [M, "parkFault"]]) {
            const f = o && o[k]; if (typeof f !== "function" || f.__lab) continue;
            const w = function (x, y) { if (faults.length < 12) faults.push([Math.round(performance.now() - T0), k, String((x && x.message) || x || "").slice(0, 80), String((y && y.message) || y || "").slice(0, 100)]); return f.apply(this, arguments); };
            w.__lab = true; o[k] = w;
        }
    }

    /* ---- the graphics chip's time a frame ----
       timer: EXT_disjoint_timer_query_webgl2 round the stage's render; fence: from the render's end to the moment its
       fence is found signalled (looked at every few ms, so it reads long, and long by the same amount on both sides). */
    function gpuClock(st) {
        const gl = st.gl || (st.renderer && st.renderer.gl), out = { way: "none", at: [], ms: [], stop() { } };
        if (!gl || typeof gl.fenceSync !== "function") return out;
        const x = gl.getExtension("EXT_disjoint_timer_query_webgl2"), real = st._render;
        if (typeof real !== "function") return out;
        const free = [], wait = []; let timer = 0;
        out.way = x ? "timer" : "fence";
        const collect = () => {
            timer = 0;
            try {
                if (gl.isContextLost()) { wait.length = 0; return; }
                if (x && wait.length && gl.getParameter(x.GPU_DISJOINT_EXT)) { for (const p of wait) p.bad = true; }
                while (wait.length) {
                    const p = wait[0];
                    if (x) {
                        if (!gl.getQueryParameter(p.q, gl.QUERY_RESULT_AVAILABLE)) break;
                        if (!p.bad) { out.at.push(p.t); out.ms.push(gl.getQueryParameter(p.q, gl.QUERY_RESULT) / 1e6); }
                        free.push(p.q);
                    } else {
                        if (gl.getSyncParameter(p.q, gl.SYNC_STATUS) !== gl.SIGNALED) break;
                        out.at.push(p.t); out.ms.push(performance.now() - p.t); gl.deleteSync(p.q);
                    }
                    wait.shift();
                }
                if (wait.length > 64) { for (const p of wait.splice(0, 32)) try { x ? gl.deleteQuery(p.q) : gl.deleteSync(p.q); } catch (_) { } }
            } catch (_) { wait.length = 0; }
            if (!x && wait.length && !timer) timer = setTimeout(collect, 1);
        };
        st._render = function () {
            const before = st.renders; let q = null;
            if (x) { collect(); try { q = free.pop() || gl.createQuery(); gl.beginQuery(x.TIME_ELAPSED_EXT, q); } catch (_) { q = null; } }
            try { return real.apply(this, arguments); }
            finally {
                try {
                    if (q) { gl.endQuery(x.TIME_ELAPSED_EXT); wait.push({ q, t: performance.now(), bad: st.renders === before }); }
                    else if (!x && st.renders !== before) { const s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); if (s) { wait.push({ q: s, t: performance.now() }); if (!timer) timer = setTimeout(collect, 1); } }
                } catch (_) { }
            }
        };
        out.stop = () => { delete st._render; };
        return out;
    }

    /* ---- the watch: one tick on every animation frame, the same work in every run ---- */
    const COUNTS = ["uploads", "evicted", "regrets", "regretBytes", "idleRegrets", "bytesBack", "pageAgain", "pageMisses", "standIns", "standSkips", "failed", "decodedBytes", "waits"];
    const STAGE = ["draws", "binds", "targets", "overdraw", "renders", "lost", "restored", "skipped", "hatched", "bottomMade", "bottomLaid"];
    const FT = ["n", "ms", "bn", "bms", "bgap", "script", "rn", "rms"];
    const heapMb = () => { try { const m = performance.memory; return m ? r1(m.usedJSHeapSize / 1048576) : null; } catch (_) { return null; } };
    function watch(st, M) {
        const X = st.textures, w = { at: [], up: [], raf: [], mem: [], split: [], heap: [], ladder: [], pace: [] };
        let last = st.stats.renders, live = true, memAt = -1e9, splitAt = -1e9, heapAt = -1e9, was = "";
        const look = ts => {
            const now = performance.now();
            if (ts) w.raf.push(ts);
            if (st.stats.renders !== last) { last = st.stats.renders; const t = st.last; if (t > (w.at.length ? w.at[w.at.length - 1] : 0)) { w.at.push(t); w.up.push(X.stats.uploads || 0); } }
            if (now - memAt >= 250) {
                memAt = now; w.mem.push([now, X.bytes || 0, X.targetBytes || 0, X.otherBytes || 0]);
                const v = viewOf(), k = v ? [v.adaptShare == null ? 1 : v.adaptShare, v.adaptStill ? 1 : 0, v.adaptBase ? 1 : 0, v.trickTier == null ? 2 : v.trickTier].join(" ") : "";
                if (v && k !== was) { was = k; w.ladder.push([now, k]); }
            }
            if (now - splitAt >= 500) { splitAt = now; const o = targetsOf(st); w.split.push([now, sum(o), o]); }
            if (now - heapAt >= 1000) { heapAt = now; const h = heapMb(); if (h != null) w.heap.push([now, h]); const V = M._vsync; if (V && V.ms > 0) w.pace.push([now, r1(V.ms), V.full ? 1 : 0]); }
        };
        const tick = ts => { if (!live) return; look(ts); requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
        w.gfx = () => (X.bytes || 0) + (X.targetBytes || 0) + (X.otherBytes || 0);
        w.mark = () => {
            const f = M._frameTimes;
            return { t: performance.now(), tex: Object.fromEntries(COUNTS.map(k => [k, Number(X.stats[k]) || 0])), st: Object.fromEntries(STAGE.map(k => [k, Number(st.stats[k]) || 0])), ft: f ? Object.fromEntries(FT.map(k => [k, Number(f[k]) || 0])) : null, id: f ? f.id : "" };
        };
        w.stop = () => { look(0); live = false; };
        return w;
    }
    const less = (a, b) => Object.fromEntries(Object.keys(b).map(k => [k, b[k] - ((a && a[k]) || 0)]));

    /* the frames in list T (ms, rising) from a to b: how many a second, the slowest rolling second and when it began, the
       share of rolling seconds under 30, the median and 95th percentile frame, the longest, and the gaps over 100 and 250 ms
       (the wait to the first frame and after the last count); each long gap with the longest task and the uploads in it */
    function framesIn(T, up, a, b, long) {
        const F = [], U = [];
        for (let i = 0; i < T.length; i++) if (T[i] >= a && T[i] <= b) { F.push(T[i]); U.push(up ? up[i] : 0); }
        const secs = (b - a) / 1000;
        if (!F.length || !(secs > 0)) return { fps: 0, n: F.length };
        const gaps = [], big = [];
        let from = a, uf = null;
        for (let i = 0; i <= F.length; i++) {
            const to = i < F.length ? F[i] : b, g = to - from;
            if (i < F.length || g > 100) gaps.push(g);
            if (g > 250) big.push([Math.round(from - a), Math.round(g), Math.round(longTasks.reduce((m, [s, d]) => Math.max(m, Math.min(to, s + d) - Math.max(from, s)), 0)), up && uf != null && i < F.length ? U[i] - uf : null]);
            from = to; if (i < F.length) uf = U[i];
        }
        gaps.sort((x, y) => x - y);
        const q = p => r1(gaps[Math.max(0, Math.ceil(gaps.length * p) - 1)]);
        let low = null, lowAt = 0, under = 0, all = 0, j = 0, k = 0;
        for (let s = a; s + 1000 <= b; s += 50) {
            while (j < F.length && F[j] <= s) j++;
            while (k < F.length && F[k] <= s + 1000) k++;
            const c = k - j; all++; if (c < 30) under++;
            if (low == null || c < low) { low = c; lowAt = s - a; }
        }
        const per = [];
        for (let s = a, i = 0; s + 1000 <= b + 1; s += 1000) { let c = 0; while (i < F.length && F[i] < s) i++; for (let m = i; m < F.length && F[m] < s + 1000; m++) c++; per.push(c); }
        const lt = longTasks.filter(([s]) => s >= a && s < b);
        return { fps: r1(F.length / secs), n: F.length, low, lowAt: Math.round(lowAt), under: all ? Math.round(under * 1000 / all) / 10 : null, p50: q(0.5), p95: q(0.95), max: r1(gaps[gaps.length - 1]),
            g100: gaps.filter(g => g > 100).length, g250: big.length, per, big: long ? big.sort((x, y) => y[1] - x[1]).slice(0, 5) : undefined, lt: [lt.length, Math.round(lt.reduce((s, e) => s + e[1], 0)), Math.round(lt.reduce((m, e) => Math.max(m, e[1]), 0))] };
    }
    /* the page's thread and the board's own numbers between two marks: page ms a frame (from the frame's time until the
       thread was free: Match.frameWorkAsk) and the frame writer's part of it; draws, binds, target switches and screens
       of fill a frame; what the picture store did */
    function workIn(x, y) {
        const ft = y.ft ? less(x.id === y.id ? x.ft : null, y.ft) : null, st = less(x.st, y.st), n = st.renders;
        const mean = k => n > 0 ? r2(st[k] / n) : null;
        return { page: ft && ft.bn > 0 ? r2(ft.bms / ft.bn) : null, script: ft && ft.n > 0 ? r2(ft.script / ft.n) : null, busy: ft && ft.bgap > 0 ? r1(ft.bms * 100 / ft.bgap) : null, free: ft && ft.rn > 20 ? r1(ft.rn * 1000 / ft.rms) : null,
            draws: mean("draws"), binds: mean("binds"), targets: mean("targets"), fill: mean("overdraw"), skipped: st.skipped, hatched: st.hatched, bottom: [st.bottomMade, st.bottomLaid], tex: less(x.tex, y.tex) };
    }
    function memIn(w, base, a, b) {
        const L = w.mem.filter(m => m[0] >= a && m[0] <= b); if (!L.length) return null;
        let top = L[0], all = 0, pics = 0, tg = 0, other = 0;
        for (const m of L) { const t = m[1] + m[2] + m[3]; all += t; if (t > top[1] + top[2] + top[3]) top = m; pics = Math.max(pics, m[1]); tg = Math.max(tg, m[2]); other = Math.max(other, m[3]); }
        const S = w.split.filter(s => s[0] >= a && s[0] <= b); let peak = null; for (const s of S) if (!peak || s[1] > peak[1]) peak = s;
        return { avg: mb(all / L.length - base), top: mb(top[1] + top[2] + top[3] - base), topAt: Math.round(top[0] - a), pics: mb(pics), targets: mb(tg), other: mb(other), split: peak ? Object.fromEntries(Object.entries(peak[2]).sort((p, q) => q[1] - p[1]).slice(0, 14).map(([k, v]) => [k, mb(v)])) : null };
    }
    const gpuIn = (g, a, b) => {
        const L = []; for (let i = 0; i < g.at.length; i++) if (g.at[i] >= a && g.at[i] < b) L.push(g.ms[i]);
        if (!L.length) return null; L.sort((x, y) => x - y);
        return { n: L.length, avg: r2(L.reduce((s, v) => s + v, 0) / L.length), p50: r2(L[L.length >> 1]), p95: r2(L[Math.max(0, Math.ceil(L.length * 0.95) - 1)]) };
    };

    /* ---- the page's thread, sampled by the browser (Chromium's JS Self-Profiling: play.html needs the header
       Document-Policy: js-profiling, which sw.js adds for a prof run) ---- */
    function profiler() {
        if (typeof window.Profiler !== "function") return null;
        try { return new window.Profiler({ sampleInterval: 10, maxBufferSize: 30000 }); } catch (e) { errors.push("profiler " + String(e && e.message || e).slice(0, 100)); return null; }
    }
    async function profileOf(p) {
        if (!p) return null;
        try {
            const t = await p.stop(), self = new Map(), incl = new Map(), marks = {};
            const name = i => { const f = t.frames[i], file = f.resourceId != null ? String(t.resources[f.resourceId] || "").split(/[?#]/)[0].split("/").pop() : ""; return (f.name || "(anonymous)") + "|" + file.slice(0, 26) + "|" + (f.line || 0); };
            let idle = 0;
            for (const s of t.samples) {
                if (s.marker) marks[s.marker] = (marks[s.marker] || 0) + 1;
                if (s.stackId == null) { if (!s.marker) idle++; continue; }
                let i = s.stackId, first = true; const seen = new Set();
                while (i != null) { const K = t.stacks[i], n = name(K.frameId); if (first) { self.set(n, (self.get(n) || 0) + 1); first = false; } if (!seen.has(n)) { seen.add(n); incl.set(n, (incl.get(n) || 0) + 1); } i = K.parentId; }
            }
            const top = (m, k) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, k);
            return { n: t.samples.length, idle, marks, step: p.sampleInterval, self: top(self, 45), incl: top(incl, 60) };
        } catch (e) { return { err: String(e && e.message || e).slice(0, 100) }; }
    }

    /* ---- the turns ---- */
    const STATES = ["asis", "nodraw", "bare", "low"];
    const ORDER = [[0, 1, 2, 3], [3, 2, 1, 0], [1, 0, 3, 2]];
    function setState(name, st, M) {
        const gl = st.gl || (st.renderer && st.renderer.gl), v = viewOf();
        try { if (gl && gl.RASTERIZER_DISCARD) name === "nodraw" ? gl.enable(gl.RASTERIZER_DISCARD) : gl.disable(gl.RASTERIZER_DISCARD); } catch (_) { }
        /* the page's layers: every element of the match beside the board's own canvases and what holds them */
        for (const e of document.querySelectorAll(".lab-hid")) e.classList.remove("lab-hid");
        if (name === "bare") {
            const keep = new Set(document.querySelectorAll("canvas"));
            const walk = e => { for (const c of e.children) { if (keep.has(c)) continue; if (c.querySelector("canvas")) walk(c); else c.classList.add("lab-hid"); } };
            walk(document.getElementById("app") || document.body);
        }
        /* the board at 1x, as the ladder's 'd3' draws it (ParkView.adaptLook) */
        const want = name === "low" ? 0.25 : 1;
        if (v && v.surf && (v.labShare || 1) !== want) {
            v.labShare = want;
            let k = 0; try { k = Number(v.surf.density(want)) || 0; } catch (_) { k = 0; }
            v.adaptK = want < 1 && k > 0 && k < devicePixelRatio ? k : 0; v.adaptShare = v.adaptK > 0 ? want : 1;
            try { v.sharpen(); } catch (e) { errors.push("sharpen " + String(e && e.message || e).slice(0, 80)); }
        }
    }
    async function turnsRun(st, M, w, from) {
        const css = document.createElement("style"); css.textContent = ".lab-hid,.lab-hid *{visibility:hidden!important}"; document.head.appendChild(css);
        const out = []; let t = from;
        for (const round of ORDER) for (const i of round) {
            await sleep(Math.max(0, t - performance.now()));
            setState(STATES[i], st, M);
            await sleep(Math.max(0, t + TURN_SKIP_MS - performance.now()));
            const x = w.mark(); t += TURN_SECS * 1000;
            await sleep(Math.max(0, t - performance.now()));
            out.push({ s: STATES[i], x, y: w.mark() });
        }
        setState("asis", st, M);
        return out;
    }

    /* ---- the page ---- */
    function badge(text) {
        let el = document.getElementById("lab-badge");
        if (!el) { el = document.createElement("div"); el.id = "lab-badge"; el.style.cssText = "position:fixed;left:50%;top:calc(4px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147483000;background:#000a;color:#fff;font:12px system-ui,sans-serif;padding:3px 8px;border-radius:8px;pointer-events:none;white-space:nowrap"; document.body.appendChild(el); }
        el.textContent = text; el.style.display = text ? "block" : "none";
    }
    const save = live => { const r = readRow(); r.live = { run: runIndex, at: Date.now(), ...live }; writeRow(r); };

    /* the script's match, opened and playing; it stops with stop() */
    function startMatch(H, cards, secs) {
        const S = window.__matchCost;
        if (!S) throw new Error("the match script did not load");
        return S.play(H, S.build({ cards, scene: cfg.scene, seed: cfg.seed, secs }));
    }

    async function matchRun(H, M, cards) {
        const st = stageOf(M);
        if (!st || !st.textures) throw new Error("no graphics board on this phone");
        hookFaults(st, M);
        /* Home, settled: what the page held before the match */
        await sleep(cfg.home);
        const w = watch(st, M), base = w.gfx(), heap0 = heapMb(), homeSplit = targetsOf(st);
        badge((cfg.label ? cfg.label + ": " : "") + "do not touch");
        const asked = performance.now(), m0 = w.mark();
        const total = cfg.turns ? OPEN_SECS + ORDER.length * STATES.length * TURN_SECS : cfg.secs;
        const play = await startMatch(H, cards, total + 20);
        await waitFor(() => w.at.length && w.at[w.at.length - 1] >= asked, 40000, "the board's first frame");
        hookFaults(stageOf(M), M);
        const a = w.at.find(t => t >= asked), openSecs = Math.min(OPEN_SECS, total * 0.4), mid = a + openSecs * 1000, b = a + total * 1000;
        const g = cfg.gpu ? gpuClock(st) : null;
        let p1 = cfg.prof ? profiler() : null, p2 = null, prof = null;
        await sleep(Math.max(0, mid - performance.now()));
        const m1 = w.mark(), adapt = viewOf() ? (viewOf().adaptWant === true ? 1 : 0) : null;
        if (cfg.prof) { p2 = profiler(); prof = { open: await profileOf(p1) }; }
        let turns = null;
        if (cfg.turns) turns = await turnsRun(st, M, w, mid);
        else {
            const at30 = a + 30000;
            if (b > at30 + 500) { await sleep(Math.max(0, at30 - performance.now())); w.at30 = w.gfx(); }
            await sleep(Math.max(0, b - performance.now()));
        }
        const m2 = w.mark();
        w.stop(); if (g) g.stop();
        if (p2) prof.play = await profileOf(p2);
        const end = Math.min(b, m2.t);
        const half = (x, y, from, to) => ({ f: framesIn(w.at, w.up, from, to, true), raf: framesIn(w.raf, null, from, to).fps, w: workIn(x, y), m: memIn(w, base, from, to), g: g ? gpuIn(g, from, to) : null, lf: longFramesIn(from, to) });
        const out = { adapt, late: play && play.late != null ? [play.late, play.lateMax, play.sent] : null, openMs: Math.round(a - asked), home: mb(base), homeSplit: Object.fromEntries(Object.entries(homeSplit).map(([k, v]) => [k, mb(v)])), heap: [heap0, ...(w.heap.length ? [r1(w.heap.reduce((s, h) => s + h[1], 0) / w.heap.length), Math.max(...w.heap.map(h => h[1]))] : [null, null])],
            open: half(m0, m1, a, mid), play: cfg.turns ? null : half(m1, m2, mid, end), all: framesIn(w.at, null, a, end), at30: w.at30 ? mb(w.at30 - base) : null, gpuWay: g ? g.way : null,
            ladder: w.ladder.filter(e => e[0] >= asked).map(e => [Math.max(0, Math.round((e[0] - a) / 100) / 10), e[1]]), vsync: w.pace.length ? w.pace[w.pace.length - 1][1] : null, full: w.pace.length ? Math.round(w.pace.filter(p => p[2]).length * 100 / w.pace.length) : null, prof };
        if (turns) {
            /* each turn's own numbers, then each state's mean */
            const one = t => ({ f: framesIn(w.at, null, t.x.t, t.y.t), raf: framesIn(w.raf, null, t.x.t, t.y.t).fps, w: workIn(t.x, t.y), g: g ? gpuIn(g, t.x.t, t.y.t) : null });
            const rows = turns.map(t => ({ s: t.s, ...one(t) }));
            out.turns = STATES.map(s => {
                const L = rows.filter(r => r.s === s), mean = f => { const v = L.map(f).filter(x => x != null && Number.isFinite(x)); return v.length ? r2(v.reduce((x, y) => x + y, 0) / v.length) : null; };
                return { s, fps: mean(r => r.f.fps), each: L.map(r => r.f.fps), raf: mean(r => r.raf), page: mean(r => r.w.page), script: mean(r => r.w.script), free: mean(r => r.w.free), gpu: mean(r => r.g && r.g.avg), p95: mean(r => r.f.p95), g100: L.reduce((n, r) => n + (r.f.g100 || 0), 0) };
            });
        }
        /* (from here on nothing is measured) */
        out.at = w.at.filter(t => t >= a && t <= end).map((t, i, L) => i ? Math.round((t - L[i - 1]) * 10) : 0);
        const id = M.parkMatchId?.();
        try { out.game = M.frameRateOf(id); } catch (_) { }
        try { const d = M.parkRenderer(id); out.drawn = d ? { rend: d.rend, why: d.why, texSet: d.texSet, texMb: d.texMb, fallback: d.fallback, faults: d.faults, lost: d.lost, lv: [d.lvFull, d.lvD1, d.lvD2, d.lvD3, d.lvStill, d.lvBase, d.lvTk1, d.lvTk2] } : null; } catch (_) { }
        try { const P = window.RR?.__test?.parkBoardNow?.(), f = P?.firstFigures?.(), s = v => v && Number.isFinite(v.shown) ? Math.round(v.shown - asked) : null; out.first = f ? [s(f.you), s(f.rival)] : null; } catch (_) { }
        try { const r = st.textures.report(); out.tex = { peak: mb(r.peak), budget: mb(r.budget), floor: mb(r.balance.floor), room: mb(r.balance.room), base: mb(r.balance.base), ceiling: mb(r.balance.ceiling), small: r.balance.small ? 1 : 0, pics: r.pics, copies: r.copies, set: r.texSet, thread: r.thread, why: r.pageMissWhy || "" }; } catch (_) { }
        try { const k = st.keepInfo(); out.keep = [k.on ? 1 : 0, k.takes, k.takesB, k.lays, k.laysB, mb(k.bytes)]; } catch (_) { }
        try { const s = viewOf()?.surf, d = s?.deckInfo ? s.deckInfo() : st.deckInfo(); out.deck = d ? [d.path, d.copies, d.reads ?? null, d.patches ?? null, d.patchPx ?? null, mb(d.stripBytes || 0), d.fulls ?? null, d.dropped ? 1 : 0, d.hands ?? null, d.ms || null] : null; } catch (_) { }
        out.stage = [st.canvas ? st.canvas.width : 0, st.canvas ? st.canvas.height : 0]; out.fallen = !!st.fallen;
        try { await play?.stop?.(); } catch (_) { }
        return out;
    }

    async function main() {
        const H = await waitFor(() => window.__harness && (window.__harness.ready === true || window.__harness.bootError) && window.__harness, 120000, "the game to start");
        if (H.bootError) throw new Error("the game did not start: " + JSON.stringify(H.bootError).slice(0, 200));
        const bootMs = Math.round(performance.now() - T0), M = window.RR.Match;
        const cards = await fetch("/img/rivals/v2/cards.hype.v2.json").then(r => r.json()).then(d => Array.isArray(d) ? d : d.cards);
        /* a match that starts while the stage starts would be drawn on today's canvases ('late') */
        badge(cfg.label ? cfg.label + ": starting" : "starting");
        await waitFor(() => typeof M.parkGl !== "function" || M.parkGl() !== "pending", 90000, "the graphics board");
        const result = { v: 1, label: cfg.label, cfg: { ...cfg, ret: undefined }, bootMs, stageMs: Math.round(performance.now() - T0), build: (/V\d+$/.exec(String(window.__HYPE_RIVALS_FORGIVING_APP__ || "")) || [""])[0], dpr: devicePixelRatio, page: [innerWidth, innerHeight] };
        try { result.ctl = navigator.serviceWorker?.controller ? new URL(navigator.serviceWorker.controller.scriptURL).pathname : ""; } catch (_) { result.ctl = null; }
        if (cfg.heat) await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "heat.js"; s.onload = ok; s.onerror = () => no(new Error("the heat run did not load")); document.head.appendChild(s); });
        if (cfg.heat) result.heat = await window.__labHeat({ H, M, cards, cfg, stageOf, watch, framesIn, workIn, memIn, badge, save, sleep, waitFor, mb, r1, startMatch, vis });
        else result.match = await matchRun(H, M, cards);
        result.totalMs = Math.round(performance.now() - T0);
        return result;
    }
    /* a step whose page was hidden on the way (a call, a notification opened, the screen locked: an iPhone gives a page
       the wake lock only after a tap on that very page, so its steps have none) is played again, once, when it is seen */
    async function replay(result) {
        if (runIndex < 0 || !cfg.ret || result.err || !vis.hidden || cfg.heat) return false;
        const r = readRow(); r.replayed = r.replayed || {}; if (r.replayed[runIndex]) return false;
        while (document.visibilityState !== "visible") await sleep(500);
        r.replayed[runIndex] = 1; if (r.started) delete r.started[runIndex]; delete r.live; writeRow(r); leaveTo(location.href); return true;
    }
    async function finish(result) {
        if (await replay(result)) return;
        Object.assign(result, { errors: errors.slice(0, 6), errorCount: errors.length, missing: [...new Set(missing)].slice(0, 20), missingCount: missing.length, faults: faults.slice(0, 12), vis: { hidden: vis.hidden, ms: Math.round(vis.ms), wake: vis.wake } });
        window.__lab.result = result; window.__lab.done = true;
        const r = readRow(); r.results = Array.isArray(r.results) ? r.results : [];
        if ((r.retried && r.retried[runIndex]) || (r.replayed && r.replayed[runIndex])) result.retried = 1;
        if (runIndex >= 0) r.results[runIndex] = result;
        delete r.live;
        if (!writeRow(r)) { delete (result.match || {}).at; writeRow(r); }
        badge("");
        if (!cfg.ret) return;
        setTimeout(() => leaveTo(cfg.ret), 200);
        /* (still here after 10 s: a button, the A50's stall of 13 Dec) */
        setTimeout(() => { const el = document.createElement("div"); el.style.cssText = "position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000"; el.innerHTML = '<button style="width:100%;min-height:56px;border:0;border-radius:14px;background:#ff8a3d;color:#111;font:600 18px system-ui">Next</button>'; document.body.appendChild(el); el.firstChild.onclick = () => leaveTo(cfg.ret); }, 10000);
    }
    /* (the harness's emulated server answers 'unavailable' now and then after a run: opened once more from a fresh page) */
    main().then(finish, e => {
        const msg = String(e && e.message || e);
        if (runIndex >= 0 && cfg.ret && /matchmaking projection/.test(msg)) {
            const r = readRow(); r.retried = r.retried || {};
            if (!r.retried[runIndex]) { r.retried[runIndex] = 1; if (r.started) delete r.started[runIndex]; writeRow(r); leaveTo(location.href); return; }
        }
        finish({ v: 1, label: cfg.label, cfg: { ...cfg, ret: undefined }, err: msg.slice(0, 200) });
    });
})();
