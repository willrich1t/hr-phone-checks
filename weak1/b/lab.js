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
     turns  a kind of TURNS (below; real: WHAT A REAL MATCH HAS): after the opening, one match in turns of a few seconds with one thing changed, so
              both sides of the question share the phone, its heat and the match
     prof   1: the browser's own sampling profile of the page's thread (Chromium; the worker sends the header it needs)
     ovation 1: after the opening an Ovation of yours every OVATION_SECS through the match's own events, a Snowball Toss with
              it and one in between; the game picks the storm's form itself, as a player gets it
     trials the build's own trials decided for the step (rivals.js, TRIALS BY LOTS), {name: true|false}, or only the
              names of those that are on ("rehearse,opensteps")
     storms with ovation: how your storms are painted: "old" whole, "trim" only where they show, "rich" trimmed and in
              the strong form from 40 frames a second; "turns" each of the three in turn, an Ovation each, on each stage once
     x3     1: the page told the screen is 3x (an iPhone XR drawing an 11 Pro Max's pixels)
     opening 1: a page's first match from the tap to six seconds of play, then your first two Tricks (openingRun): a
              search of OPENING.search ms, the versus card, the board going up; the deck holds OPENING.tricks
              (its trials are OPENING.trials: those not named are off)
     early   with opening: the tap comes this many ms after the game started, not once the graphics board is up
     cold    1: every shader's text is one the phone has never seen, as after a release that changed them
     heat   minutes: matches back to back, each with its end, its result and Home, with the battery

   Every rate is of the frames the BOARD drew (the stage's own count and clock); the page's animation frames are kept
   beside them. Nothing personal is read: the browser's user agent, the phone's model as the browser names it, the GPU's
   name and the screen. */
(function () {
    "use strict";
    const T0 = performance.now(), OPEN_SECS = 10, TURN_SKIP_MS = 1000;
    const Q = new URLSearchParams(location.search);
    const KEY = "hrLighter-weak1" + (Q.get("row") || "");
    const readRow = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (_) { return {}; } };
    const writeRow = r => { try { localStorage.setItem(KEY, JSON.stringify(r)); return true; } catch (_) { return false; } };
    const row = readRow(), runIndex = Q.has("run") ? Number(Q.get("run")) : -1;
    const planned = runIndex >= 0 && Array.isArray(row.plan) ? row.plan[runIndex] || null : null;
    const pick = (k, d) => planned && planned[k] != null ? planned[k] : Q.has(k) ? Q.get(k) : d;
    const on = (k, d) => String(pick(k, d)) === "1";
    /* a step's trials: {ladder: true, storm: false}, or in words (an address, or a step that only names those that are on):
       "ladder:1,storm:0" or "rehearse,opensteps" */
    const trialsOf = s => !s ? null : typeof s === "object" ? { ...s } : Object.fromEntries(String(s).split(/[ ,]+/).filter(Boolean).map(p => p.split(":")).map(([k, v]) => [k, v == null || v === "1"]));
    const cfg = {
        label: String(pick("label", "")), scene: String(pick("scene", "busy")), seed: Number(pick("seed", 1)) >>> 0 || 1, secs: Number(pick("secs", 45)),
        ship: on("ship", 1), keep: on("keep", 1), gpu: on("gpu", 0), turns: String(pick("turns", "") || ""), prof: on("prof", 0), ovation: on("ovation", 0), bands: String(pick("bands", "") || ""), x3: on("x3", 0),
        trials: trialsOf(pick("trials", null)), storms: String(pick("storms", "") || ""), opening: on("opening", 0), cold: on("cold", 0),
        early: Number(pick("early", 0)) || 0, heat: Number(pick("heat", 0)) || 0, play: Number(pick("play", 100)) || 100, home: Number(pick("home", 2500)), ret: String(Q.get("ret") || "")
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
        for (let i = localStorage.length - 1; i >= 0; i -= 1) { const k = localStorage.key(i); if (k !== null && !k.startsWith("hrLighter-weak1")) localStorage.removeItem(k); }
        sessionStorage.clear();
    } catch (_) { }

    /* ---- the switches a run needs, before the game's scripts ---- */
    if (cfg.ship) globalThis.__fixtureLighter = "all"; /* (make.mjs lets the harness's switch carry it, as the server's LighterFamilies) */
    if (!cfg.keep) globalThis.__PARK_TL_KEEP__ = false;
    if (cfg.turns === "storm") { globalThis.__PARK_STORM_FORM__ = "rich"; globalThis.__PARK_STORM_KEEP__ = false; }
    /* (a loopback page keeps the storm's watch and memory off, a public one has them: the cloud check must play the public one's) */
    if (cfg.ovation && /^(127\.|localhost$|\[::1\]$)/.test(location.hostname)) { globalThis.__PARK_STORM_WATCH__ = true; globalThis.__PARK_STORM_KEEP__ = true; }
    if (cfg.trials) globalThis.__MATCH_TRIALS__ = { ...cfg.trials };
    /* (in turns, no storm may leave its memory to the next one, which is painted another way) */
    if (cfg.storms === "turns") globalThis.__PARK_STORM_KEEP__ = false;
    /* (the two cuts of the match's opening, rivals.js 23 Dec 2026, each named on or off, so the server's lots never decide) */
    const OPENING = { search: 7000, card: 1200, after: 6000, quiet: 2000, aim: 1000, land: 2600, trials: ["rehearse", "opensteps"], tricks: ["water_balloon", "grand_parade"] };
    if (cfg.opening) globalThis.__MATCH_TRIALS__ = Object.fromEntries(OPENING.trials.map(n => [n, cfg.trials?.[n] === true]));
    /* (the browser keeps a compiled program by its shaders' text; one more line makes it a new one) */
    if (cfg.cold) for (const C of [window.WebGL2RenderingContext, window.WebGLRenderingContext]) if (C) {
        const real = C.prototype.shaderSource, line = "\n// " + Date.now().toString(36) + Math.random().toString(36).slice(2);
        C.prototype.shaderSource = function (shader, text) { return real.call(this, shader, text + line); };
    }
    /* (what a stop of the opening held: the start's own parts and the graphics calls that waited, [from, ms, name]) */
    const notes = [], noted = (o, k, name, min) => { const f = o && o[k]; if (typeof f !== "function") return; o[k] = function (...a) { const t = performance.now(); try { return f.apply(this, a); } finally { const d = performance.now() - t; if (d >= min && notes.length < 4000) notes.push([t, d, name]); } }; };
    if (cfg.opening) {
        for (const C of [window.WebGL2RenderingContext]) if (C) for (const k of ["getProgramParameter", "getShaderParameter", "linkProgram", "compileShader", "getUniformLocation", "getActiveUniform", "texImage2D", "texSubImage2D", "texStorage2D", "bufferData", "bufferSubData", "getBufferSubData", "readPixels", "clientWaitSync", "getError", "finish", "flush", "drawElements", "drawElementsInstanced", "drawArraysInstanced", "clear", "blitFramebuffer", "generateMipmap"]) noted(C.prototype, k, "gl." + k, 8);
        if (window.OffscreenCanvas) noted(OffscreenCanvas.prototype, "transferToImageBitmap", "gl.toBitmap", 8);
        if (window.ImageBitmapRenderingContext) noted(ImageBitmapRenderingContext.prototype, "transferFromImageBitmap", "fromBitmap", 8);
    }
    /* (the graphics start in some sixty steps, each in an idle moment waited for up to 2 s on Home: the Galaxy A50 took 20 to
       85 s, two steps ran out of the 90 s below. They are asked at once here, save where the tap is early) */
    let idleBack = null;
    if (cfg.opening && !cfg.early && typeof requestIdleCallback === "function") { const ask = window.requestIdleCallback, end = window.cancelIdleCallback; idleBack = () => { window.requestIdleCallback = ask; window.cancelIdleCallback = end; idleBack = null; };
        window.requestIdleCallback = f => setTimeout(() => f({ didTimeout: true, timeRemaining: () => 0 }), 0); window.cancelIdleCallback = id => clearTimeout(id); }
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
                Array.from(e.scripts || [], s => [String(s.invokerType || "").slice(0, 14), String(s.sourceFunctionName || s.invoker || "").slice(0, 32), String(s.sourceURL || "").split(/[?#]/)[0].split("/").pop().slice(0, 24), s.duration || 0, s.forcedStyleAndLayoutDuration || 0, s.startTime || 0])]); }).observe({ type: "long-animation-frame", buffered: true });
        else longFrames.none = true;
    } catch (_) { longFrames.none = true; }
    /* the browser's whole collections: it says nothing of them to a page, but an object that lives with the old ones and
       is let go is told of only after one. Sixty are made as the page loads (its own collections move them to the old
       ones) and one a second after that; the oldest is let go each second. When some are told of, a whole collection
       has just ended: good to about the next free moment of the thread, never its length */
    const collections = [];
    try {
        const ring = [], told = new FinalizationRegistry(() => { const t = performance.now(), last = collections[collections.length - 1]; if (last == null || t - last > 200) collections.push(t); });
        const add = () => { const o = { made: performance.now() }; told.register(o, 1); ring.push(o); };
        for (let i = 0; i < 60; i++) add();
        setInterval(() => { ring.shift(); add(); }, 1000);
    } catch (_) { collections.none = true; }
    /* a second clock off the page's thread: a worker looks at the time every 50 ms and tells only of a look that came over
       100 ms after the last. Late in the same stop as the page: the whole browser or phone stood still. On time: the stop
       is the page's own thread. The same on both sides; [when the late look's wait began, how long] on the page's clock */
    const worker = [];
    try {
        const url = URL.createObjectURL(new Blob(["let l=performance.now();setInterval(()=>{const t=performance.now();if(t-l>100)postMessage([performance.timeOrigin+l,t-l]);l=t},50);postMessage(0)"], { type: "text/javascript" }));
        const w = new Worker(url); worker.none = true; w.onerror = () => { worker.none = true; };
        w.onmessage = e => { if (!e.data) worker.none = false; else if (worker.length < 3000) worker.push([e.data[0] - performance.timeOrigin, e.data[1]]); };
    } catch (_) { worker.none = true; }
    /* what stood in one stop, from its last frame to its next: the whole collections told of until 150 ms after it, the
       worker's late looks, the long tasks, then
       each long frame and in it each script the browser names (over 5 ms): from the stop's start in ms, how long, and for
       a script its forced layout. What no script owns is the browser's own: a collection, style, layout, paint */
    function inStop(from, to) {
        const rel = t => Math.round(t - from), list = longFrames.none ? [] : longFrames.filter(e => e[0] < to && e[0] + e[1] > from).slice(0, 6);
        return { c: collections.none ? null : collections.filter(t => t >= from && t <= to + 150).map(rel), w: worker.none ? null : worker.filter(([s, d]) => s < to && s + d > from).slice(0, 6).map(([s, d]) => [rel(s), Math.round(d)]),
            t: longTasks.filter(([s, d]) => s < to && s + d > from).slice(0, 8).map(([s, d]) => [rel(s), Math.round(d)]),
            f: list.map(e => [rel(e[0]), Math.round(e[1]), e[2] > 0 ? rel(e[2]) : null, e[3] > 0 ? rel(e[3]) : null, e[4].slice().sort((x, y) => y[3] - x[3]).slice(0, 6).map(s => [s[1] + " " + s[2], rel(s[5]), Math.round(s[3]), Math.round(s[4])])]) };
    }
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
    const COUNTS = ["uploads", "evicted", "regrets", "regretBytes", "idleRegrets", "bytesBack", "pageAgain", "pageMisses", "standIns", "standSkips", "failed", "decodedBytes", "waits", "headsFar", "headsLate"];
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
            return { t: performance.now(), tex: Object.fromEntries(COUNTS.map(k => [k, Number(X.stats[k]) || 0])), st: Object.fromEntries(STAGE.map(k => [k, Number(st.stats[k]) || 0])), ft: f ? Object.fromEntries(FT.map(k => [k, Number(f[k]) || 0])) : null, id: f ? f.id : "", way: wayNow(f) };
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
            if (g > 250) big.push([Math.round(from - a), Math.round(g), Math.round(longTasks.reduce((m, [s, d]) => Math.max(m, Math.min(to, s + d) - Math.max(from, s)), 0)), up && uf != null && i < F.length ? U[i] - uf : null, long ? inStop(from, to) : undefined]);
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
            g100: gaps.filter(g => g > 100).length, g250: big.length, per, big: long ? big.sort((x, y) => y[1] - x[1]).slice(0, 5) : undefined, gc: long && !collections.none ? collections.filter(t => t >= a && t < b).map(t => Math.round(t - a)) : undefined, lt: [lt.length, Math.round(lt.reduce((s, e) => s + e[1], 0)), Math.round(lt.reduce((m, e) => Math.max(m, e[1]), 0))] };
    }
    /* the page's thread and the board's own numbers between two marks: page ms a frame (from the frame's time until the
       thread was free: Match.frameWorkAsk) and the frame writer's part of it; draws, binds, target switches and screens
       of fill a frame; what the picture store did */
    /* where a frame's time went (the game's own count: rivals.js, WHERE A FRAME'S TIME GOES), and the frames that began with
       the graphics chip still on the one before (its fence, read as each step begins). A turn's way, a frame: ms before
       the drawing's step, in it, after it, idle, then what a page that waited got its frame late by, then that percent */
    const WAY = ["n", "lead", "step", "after", "idle", "ready", "host"], REST = ["tail", "late", "gate", "chip"], fence = { asked: 0, behind: 0 };
    function fenceCounted(M) {
        if (typeof M.frameAheadTake !== "function" || M.frameAheadTake.lab) return;
        const real = M.frameAheadTake;
        M.frameAheadTake = function (timed, ...more) { const r = real.call(this, timed, ...more); if (timed && this._aheadGpu >= 0) { fence.asked++; fence.behind += this._aheadGpu; } return r; };
        M.frameAheadTake.lab = true;
    }
    function wayNow(f) { fenceCounted(window.RR.Match); return f && f.way ? { ...Object.fromEntries(WAY.map(k => [k, Number(f.way[k]) || 0])), ...Object.fromEntries(REST.map(k => [k, Number(f.way.rest && f.way.rest[k]) || 0])), ...fence } : null; }
    function wayIn(x, y) {
        if (!x.way || !y.way || x.id !== y.id) return null;
        const d = less(x.way, y.way), of = (v, n) => n > 0 ? r1(v / n) : null; if (!(d.n > 0)) return null;
        return [of(d.lead, d.n), of(d.step, d.n), of(d.after, d.n), of(d.idle, d.n), of(d.host, d.ready), d.asked > 0 ? Math.round(d.behind * 100 / d.asked) : null,
            /* (BETWEEN TWO STEPS: the page's work after its step, a frame; then what a thread that came free after its frame's time waited for
               its step, and the percent of the frames that did; the percent whose thread was free before) */
            of(d.tail, d.n), of(d.gate, d.late), Math.round(d.late * 100 / d.n), Math.round(d.ready * 100 / d.n)];
    }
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

    /* ---- the turns: one match, one thing changed every few seconds, each state as often early as late ----
       A turn's first TURN_SKIP_MS are left out. states: the names (setTurn does each, turnsRun reads them); order: an index a
       turn; secs: a turn's length; read: the seconds read from its start, where not the rest of the turn; tell(M, st):
       numbers that prove the turn was what it says, their growth over the turn a frame (see proofOf).
         asks   round one's: as it is, the chip told to draw nothing, the page over the board hidden, the board at 1x
         page   the page's parts over the board hidden one at a time (visibility, the canvases left standing)
         page2  its first two states alone, for the build beside it
         pass   the upper deck drawn in the board's own pass where nothing stands between (Android's way), on and off,
                at full sharpness and at 1x, where the ladder holds the P20 Lite (round two asked at 0.75, and one pass
                always had the first turn, in the opening's tail)
         cells  the iPhone's upper deck in cells or on one sheet
         look   the ladder's own ways of drawing less (the draws and ladder thread, 23 Dec 2026): full sharpness, the
                lighter effects, 1x, both; two seconds left out, for a change of sharpness sends pictures
         storm  the Ovation's storm and the Tricks' particles from one quad each (instances) or four corners each; every
                turn starts a storm on the middle stage and a Snowball Toss under it */
    const AB = [0, 1, 1, 0, 0, 1, 1, 0];
    /* WHAT A REAL MATCH HAS AND THIS PAGE HAD NOT (24 Dec 2026, thread "Stop match freezes and long pauses"). The same phones
       in Telegram draw 48 to 57 frames a second here and often under 30 in a player's match. A Galaxy A50's recording of a
       real match there named two things this page leaves out: the sound, whose threads (the page's own at 465 wakes a
       second, Android's mixer, Telegram's track, the driver) take half a processor core all through the match, and the
       network, a quarter of one, while a page's first match downloads some 30 MB of performers' clips; this page read every
       file ahead. So one match in turns:
         none    as this page always was
         sound   the game's own sound graph (rivals-audio.js createGraph: `interactive`, the smallest buffers), its match
                 music from a media element and a card's cue every 0.7 s, as in Telegram
         calm    the same with `playback`, larger buffers
         files   pictures' pages fetched at REAL.kbs, two at a time, read as the game reads them; thrown away after
         all     sound and files
       Nothing the board draws differs. Every fetched address is a new one, so it always comes over the network; what the
       browser still holds of them at the end tells how much its own cache keeps (keptOf). */
    const REAL = {
        states: ["none", "sound", "calm", "files", "all"], order: [0, 1, 4, 2, 3, 1, 2, 0, 3, 4, 2, 3, 1, 4, 0, 3, 4, 2, 0, 1, 4, 0, 3, 1, 2], kbs: 500, cueMs: 700,
        music: "/audio/rivals/music/music_match.6af2eaf09787.webm",
        cues: ["01_rocket_rabbit_v1.5c621a5c5866", "04_piano_llama_v1.336181dd3f77", "09_squeaky_mouse_v1.05d53238c9a7", "18_drumline_ducks_v1.79e3e7c90323", "38_disco_panda_v1.688193e86f30"].map(n => `/audio/rivals/sfx/card_deploy_${n}.webm`),
        pages: /\/park-gpu\/frames\/(?:acts|clips)\/.+-(?:58|70)\.astc5x5\.ktx$/
    };
    const realTurns = () => /^real/.test(cfg.turns);
    async function realMade() {
        const X = lab.real = { now: "", snd: {}, on: false, run: false, urls: [], n: 0, kb: 0, got: [], id: Date.now().toString(36), tap: 0, cues: 0 };
        const bytes = async p => { const r = await fetch(p); if (!r.ok) throw new Error(r.status + " for " + p); return r.arrayBuffer(); };
        const music = URL.createObjectURL(new Blob([await bytes(REAL.music)], { type: "audio/webm" })), cues = await Promise.all(REAL.cues.map(bytes)), C = window.AudioContext || window.webkitAudioContext;
        for (const way of ["sound", "calm"]) {
            const c = new C({ latencyHint: way === "calm" ? "playback" : "interactive" }), g = v => { const n = c.createGain(); n.gain.value = v; return n; };
            const master = g(1), song = g(.55), duck = g(1), sfx = g(.85), ui = g(.8), limit = c.createDynamicsCompressor();
            limit.threshold.value = -3; limit.knee.value = 0; limit.ratio.value = 20; limit.attack.value = .001; limit.release.value = .18;
            song.connect(duck); duck.connect(master); sfx.connect(master); ui.connect(master); master.connect(limit); limit.connect(c.destination);
            const el = new Audio(); el.loop = true; el.preload = "auto"; el.src = music; c.createMediaElementSource(el).connect(song);
            X.snd[way] = { c, el, sfx, cues: await Promise.all(cues.map(b => c.decodeAudioData(b.slice(0)))) };
        }
        /* (a browser that starts no sound without a tap on this very page asks for one: Chrome does, Telegram's view does not) */
        const S = Object.values(X.snd), start = () => Promise.all(S.map(s => Promise.all([s.c.resume(), s.el.play()]))), up = () => S.every(s => s.c.state === "running" && !s.el.paused);
        start().catch(() => { }); await sleep(1500);
        if (!up()) {
            const b = document.createElement("button"); b.id = "lab-sound"; b.textContent = "Tap here once. This match plays with sound";
            b.style.cssText = "position:fixed;left:12px;right:12px;top:40%;min-height:72px;z-index:2147483001;border:0;border-radius:14px;background:#ff8a3d;color:#111;font:600 18px system-ui,sans-serif";
            document.body.appendChild(b); await new Promise(r => b.onclick = () => { X.tap = 1; start().catch(() => { }).then(r); setTimeout(r, 3000); }); b.remove();
            await sleep(500); if (!up()) throw new Error("the sound did not start: " + S.map(s => s.c.state).join(" "));
        }
        for (const s of S) { s.el.pause(); await s.c.suspend(); }
        X.hear = Object.fromEntries(Object.entries(X.snd).map(([k, s]) => [k, [s.c.sampleRate, Math.round((s.c.baseLatency || 0) * 1e4) / 10, Math.round((s.c.outputLatency || 0) * 1e4) / 10]]));
        /* (every published page of a performer in a middle size: 0.1 to 0.6 MB each) */
        /* (the cloud's crawl, which lists the match's files, has no published copy and no worker) */
        const man = navigator.serviceWorker && navigator.serviceWorker.controller ? await (await fetch("site-manifest.json")).json().catch(() => null) : null, at = new URL("./", location.href);
        X.urls = man && man.p ? Object.keys(man.p).filter(k => REAL.pages.test(k)).sort().map(k => new URL(man.p[k].f, at).href) : [];
        X.timer = setInterval(() => { const s = X.snd[X.now]; if (!s) return; const n = s.c.createBufferSource(); n.buffer = s.cues[X.cues++ % s.cues.length]; n.connect(s.sfx); n.start(); }, REAL.cueMs);
    }
    async function realFiles(X) {
        if (X.run || !X.urls.length) return; X.run = true;
        const t0 = performance.now(); let sent = 0;
        const line = async () => {
            while (X.on) {
                if (performance.now() - t0 < sent / REAL.kbs * 1000) { await sleep(40); continue; }
                const i = X.n++, u = X.urls[(i * 7) % X.urls.length] + "?net=" + X.id + i;
                try {
                    const r = await fetch(u, { credentials: "same-origin", priority: "low" }), parts = []; let kb = 0;
                    for (const from = r.body.getReader(); ;) { const x = await from.read(); if (x.done) break; parts.push(x.value); kb += x.value.length / 1024; sent += x.value.length / 1024; X.kb += x.value.length / 1024; }
                    new Blob(parts); X.got.push([u, Math.round(kb)]);
                } catch (e) { errors.push("file " + String(e && e.message || e).slice(0, 80)); await sleep(500); }
            }
        };
        await Promise.all([line(), line()]); X.run = false; if (X.on) realFiles(X);
    }
    function realTurn(name) {
        const X = lab.real, want = name === "all" ? "sound" : X.snd[name] ? name : "";
        if (want !== X.now) {
            const was = X.snd[X.now], s = X.snd[want]; X.now = want;
            if (was) { was.el.pause(); was.c.suspend().catch(() => { }); }
            if (s) { s.c.resume().catch(() => { }); s.el.play().catch(e => errors.push("music " + String(e && e.message || e).slice(0, 80))); }
        }
        X.on = name === "files" || name === "all"; if (X.on) realFiles(X);
    }
    /* how much of what this page fetched the browser's own cache still holds, asked without the network: of the turns'
       files, and of the files the round read ahead (those stand in the page's Cache Storage too, which this does not ask) */
    async function keptOf(X) {
        const held = async list => {
            let n = 0, mbs = 0, all = 0; const L = list.slice();
            await Promise.all([0, 1, 2, 3].map(async () => { for (let x; (x = L.pop());) { all += x[1]; try { const r = await fetch(x[0], { cache: "only-if-cached", mode: "same-origin", credentials: "same-origin" }); if (r.ok) { n++; mbs += x[1]; } r.body?.cancel?.(); } catch (_) { } } }));
            return [list.length, r1(all / 1024), n, r1(mbs / 1024)];
        };
        const ahead = []; try { const c = await caches.open("hr-weak1-20261225-0413"); for (const q of await c.keys()) { const r = await c.match(q), kb = r ? (await r.blob()).size / 1024 : 0; if (kb > 64) ahead.push([q.url, kb]); } } catch (_) { }
        let quota = null; try { const e = await navigator.storage.estimate(); quota = [mb(e.usage), mb(e.quota)]; } catch (_) { }
        return { turns: await held(X.got), ahead: await held(ahead), quota };
    }
    const WEAK = [0, 1, 4, 2, 3, 1, 2, 0, 3, 4, 2, 3, 1, 4, 0, 3, 4, 2, 0, 1, 4, 0, 3, 1, 2], weakTurns = () => cfg.turns === "weak" || cfg.turns === "weak2";
    const TURNS = {
        asks: { states: ["asis", "nodraw", "bare", "low"], order: [0, 1, 2, 3, 3, 2, 1, 0, 1, 0, 3, 2] },
        page: { states: ["asis", "page", "hand", "energy", "hud", "stages"], order: [0, 1, 2, 3, 4, 5, 5, 4, 3, 2, 1, 0, 2, 5, 0, 4, 1, 3] },
        page2: { states: ["asis", "page"], order: AB },
        pass: { states: ["one", "two", "one1x", "two1x"], order: [1, 0, 0, 1, 3, 2, 2, 3, 3, 2, 2, 3, 1, 0, 0, 1] },
        cells: { states: ["cells", "sheet"], order: AB },
        storm: { states: ["quads", "corners"], order: AB, secs: 5, read: 3.6 },
        look: { states: ["sharp", "base", "x1", "x1base"], order: [0, 1, 2, 3, 3, 2, 1, 0, 1, 0, 3, 2, 2, 3, 0, 1], secs: 5, skip: 2 },
        /* (WHAT A REAL MATCH HAS, below: each state five times, after every other one once; the second match in the other order) */
        real: { states: REAL.states, order: REAL.order, secs: 6, skip: 2 },
        real2: { states: REAL.states, order: [...REAL.order].reverse(), secs: 6, skip: 2 },
        /* (the next frame's step drawn while the page waits for that frame, 24 Dec 2026: rivals.js, THE STEP BEFORE ITS
           FRAME; at full sharpness throughout; and the same with the graphics chip told of it at once) */
        prestep: { states: ["asis", "pre", "prechip"], order: [0, 1, 2, 2, 1, 0, 1, 0, 2, 2, 0, 1, 2, 1, 0, 0, 1, 2], secs: 5, skip: 1.5 },
        /* (THE WEAKEST PHONES IN TELEGRAM, 25 Dec 2026: what fills a frame there around the game's own drawing. As it is, held
           on the ladder's last step as such a phone's matches are; with the page's parts over the board unseen; with the
           chip drawing nothing; the next frame's step drawn in the wait; the board's small stores taking turns. Each
           state five times, after every other one once, and the second match in the other order) */
        weak: { states: ["asis", "page", "nodraw", "pre", "stores"], order: WEAK, secs: 5, skip: 1.5 },
        weak2: { states: ["asis", "page", "nodraw", "pre", "stores"], order: [...WEAK].reverse(), secs: 5, skip: 1.5 }
    };
    /* (the ladder's own steps, held; adaptForce, which make.mjs lets through on the public page) */
    const LOOKS = { sharp: [], base: ["base"], x1: ["d1", "d2", "d3"], x1base: ["d1", "d2", "d3", "base"] };
    const turnSecs = K => K.secs || 4, HIDE = {
        page: ".m-root :not(canvas):not(.gpu-deck)", hand: "#m-hand,#m-hand *,.bt-rail,.bt-rail *", energy: "#m-energy,#m-energy *", hud: "#m-hud,#m-hud *",
        stages: "#m-board>:not(canvas):not(.gpu-deck),#m-board>:not(canvas):not(.gpu-deck) :not(canvas):not(.gpu-deck)"
    };
    function turnStyles() {
        const css = document.createElement("style");
        css.textContent = ".lab-hid,.lab-hid *{visibility:hidden!important}\n" + Object.entries(HIDE).map(([k, v]) => v.split(",").map(q => `html.lab-off-${k} ${q}`).join(",") + "{visibility:hidden!important}").join("\n")
            /* (a canvas whose holder is hidden stands on, unless the board itself hid it: that is said inline) */
            + "\nhtml[class*=lab-off-] .m-root canvas,html[class*=lab-off-] .m-root .gpu-deck{visibility:visible}\nhtml[class*=lab-off-] .m-root .gpu-deck canvas{visibility:inherit}";
        document.head.appendChild(css);
    }
    /* the board at a share of its sharpness, as a ladder's step draws it (ParkView.adaptLook) */
    function sharpness(want) {
        const v = viewOf(); if (!v || !v.surf || (v.labShare || 1) === want) return;
        v.labShare = want;
        let k = 0; try { k = Number(v.surf.density(want)) || 0; } catch (_) { k = 0; }
        v.adaptK = want < 1 && k > 0 && k < devicePixelRatio ? k : 0; v.adaptShare = v.adaptK > 0 ? want : 1;
        try { v.sharpen(); } catch (e) { errors.push("sharpen " + String(e && e.message || e).slice(0, 80)); }
    }
    const lab = {};
    function setTurn(kind, name, st) {
        const gl = st.gl || (st.renderer && st.renderer.gl), root = document.documentElement;
        if (kind === "asks") {
            try { if (gl && gl.RASTERIZER_DISCARD) name === "nodraw" ? gl.enable(gl.RASTERIZER_DISCARD) : gl.disable(gl.RASTERIZER_DISCARD); } catch (_) { }
            /* the page's layers: every element of the match beside the board's own canvases and what holds them */
            for (const e of document.querySelectorAll(".lab-hid")) e.classList.remove("lab-hid");
            if (name === "bare") {
                const keep = new Set(document.querySelectorAll("canvas"));
                const walk = e => { for (const c of e.children) { if (keep.has(c)) continue; if (c.querySelector("canvas")) walk(c); else c.classList.add("lab-hid"); } };
                walk(document.getElementById("app") || document.body);
            }
            sharpness(name === "low" ? 0.25 : 1);
        } else if (kind === "page" || kind === "page2") {
            for (const k of Object.keys(HIDE)) root.classList.toggle("lab-off-" + k, k === name);
        } else if (kind === "pass") {
            const D = st.deck, one = !name.startsWith("two");
            sharpness(name.endsWith("1x") ? 0.25 : 1);
            if (D && one && lab.between) { D.between = lab.between; lab.between = null; D.one = false; D.clear = D.rest = 0; st.renderNow(); }
            else if (D && !one && D.between) { lab.between = D.between; D.between = null; D.one = false; D.clear = D.rest = 0; st.renderNow(); }
        } else if (kind === "cells") {
            if (name === "sheet") globalThis.__GPU_DECK_CELLS__ = false; else delete globalThis.__GPU_DECK_CELLS__;
        } else if (kind === "look") {
            globalThis.__labForce = true;
            if (!window.RR.__test.parkBoardNow()?.adaptForce(LOOKS[name], { hold: true })) throw new Error("the ladder's steps can't be held on this page");
        } else if (realTurns()) {
            realTurn(name);
        } else if (weakTurns()) {
            const M = window.RR.Match; if (typeof M.preStepAsk !== "function" || typeof st.storeTurns !== "boolean") throw new Error("this build has not all of the turns' ways");
            if (!lab.pre) { lab.pre = 1; M.preStepSecond = () => { }; globalThis.__labForce = true; if (!window.RR.__test.parkBoardNow()?.adaptForce(LOOKS.x1base, { hold: true })) throw new Error("the ladder's steps can't be held on this page"); }
            root.classList.toggle("lab-off-page", name === "page");
            try { if (gl && gl.RASTERIZER_DISCARD) name === "nodraw" ? gl.enable(gl.RASTERIZER_DISCARD) : gl.disable(gl.RASTERIZER_DISCARD); } catch (_) { }
            M._preFor = M.parkMatchId(); M._preTrial = true; M._prePace = { slow: name === "pre", calm: 0, wait: 1e9 }; st.storeTurns = name === "stores";
        } else if (kind === "prestep") {
            const M = window.RR.Match; if (typeof M.preStepAsk !== "function") throw new Error("this build draws no step before its frame");
            if (!lab.pre) { lab.pre = 1; M.preStepSecond = () => { }; globalThis.__labForce = true; window.RR.__test.parkBoardNow()?.adaptForce(LOOKS.sharp, { hold: true }); }
            M._preFor = M.parkMatchId(); M._preTrial = true; M._prePace = { slow: name !== "asis", calm: 0, wait: 1e9 }; st.early = name === "prechip" ? "both" : "";
        } else if (kind === "storm") {
            const S = lab.storm; if (!S) return;
            const w = S[name] || S.quads; st.stL = w.storm; if (st.tl) Object.assign(st.tl, w.parts);
        }
    }
    /* the storm and the Tricks' particles made a second time with four corners a particle (make.mjs lets __labCorners say
       so), both kept through the match; before the turns, for a program is compiled */
    function stormsMade(st) {
        const on = st.stL || (typeof st._stormGlBuild === "function" ? st._stormGlBuild() : null), tl = st.tl; if (!on) throw new Error("no storm on this board");
        const S = lab.storm = { quads: { storm: on, parts: {} }, corners: { storm: on, parts: {} } };
        globalThis.__labCorners = true;
        try { S.corners.storm = new on.constructor(st, on.way); S.corners.storm.warm(); } finally { delete globalThis.__labCorners; }
        if (tl && tl.instancing === true) {
            tl.instancing = false;
            try { for (const [k, o] of [["under", { capacity: 256, seed: 0x7a11, add: false }], ["norm", { capacity: 1536, seed: 0x7a12, add: false }], ["add", { capacity: 1024, seed: 0x7a13, add: true }]]) if (tl[k]) { S.quads.parts[k] = tl[k]; S.corners.parts[k] = new tl[k].constructor(tl, o); } }
            finally { tl.instancing = true; }
        }
    }
    /* a turn's storm: on the middle stage's box, off its performers, and a Snowball Toss a moment after */
    function stormNow(H, script, play) {
        const v = viewOf(), g = v && v.G && v.G.st && v.G.st[1]; if (!g || !v.surf) return;
        const keep = [...(v.G.tiles || [])].filter(t => t && t.w > 0 && t.h > 0).slice(0, 16).map(t => ({ x: t.x, y: t.y, w: t.w, h: t.h }));
        const form = v.surf.storm({ x: g.x + g.w / 2, y: g.mid || g.y + g.h / 2, box: { x: g.x, y: g.y, w: g.w, h: g.h }, keep, seed: 0x5707a });
        lab.stormed = (lab.stormed || 0) + (form === "webgl" ? 1 : 0);
        snowball(H, script, play);
    }
    /* a Snowball Toss at one of the acts on the board */
    function snowball(H, script, play) {
        const el = performance.now() - play.t0; let last = null; for (const s of script.steps) { if (s.at > el) break; last = s; }
        const t = (last ? last.acts : script.opening).map(id => script.all[id]).filter(a => a && el >= a.settle && a.dies - el > 2500)[0]; if (!t) return;
        const timeMs = script.startT + Math.round(el), seat = t.owner === "red" ? "blue" : "red", e = { cardId: 17, stageId: t.stageId, instanceId: t.id, timeMs };
        H.emitEvents([{ type: "trick_resolved", seat, ...e }, { type: "act_cut", seat: null, amount: 2000, ...e }]).catch(e => errors.push("snowball " + String(e && e.message || e).slice(0, 80)));
    }
    /* THE OVATION AS A PLAYER GETS IT (the effects thread, 23 Dec 2026): step X held the storm in its strong form, but the
       game takes that one only where the board drew 85% of 60 over the last 2 s, cuts one that runs slow and remembers it.
       So: your side wins a stage through the match's own event, 10 s apart (the 2 s before a storm must not be the last
       storm's), a Snowball Toss with it and one 5 s on. Each Ovation keeps the forms its storm took, by the particles
       drawn (12288 strong, 3072 simple, fewer when cut again), the 4 s after it, and 4 s from the second Snowball on,
       the same board without a storm */
    const OVATION_SECS = 10, OVATION_READ_MS = 4000;
    /* bands: the straight sides of a big shape in one band (#1125) or, "old", in bands of 16 rows as before; "turns" and
       "turns2": one Ovation each way in turns, the second with the other first. Every Ovation is also read in parts: up to
       0.4 s, to 1.6 s, to 2.6 s (the flash and the closing curtain are the big shapes) and to its end */
    const PARTS_MS = [400, 1600, 2600], bandsOld = k => cfg.bands === "old" || (cfg.bands.startsWith("turns") && AB[k % 8] === (cfg.bands === "turns" ? 0 : 1));
    /* storms: the ways' words, and nine Ovations in turns, each way once on each stage and as often early as late */
    const STORM_WAYS = { old: [false, false], trim: [true, false], rich: [true, true] }, STORM_TURNS = ["old", "trim", "rich", "rich", "old", "trim", "trim", "rich", "old"];
    const stormWay = k => cfg.storms === "turns" ? STORM_TURNS[k % 9] : cfg.storms;
    function stormsAs(way) {
        const W = STORM_WAYS[way]; if (!W) return;
        globalThis.__PARK_STORM_TRIM__ = W[0]; lab.rich = W[1];
        /* (a page keeps a trial's answer once it was asked, so the trial's own question is answered here, storm by storm) */
        if (!lab.trial && typeof window.HypeRivalsTrial === "function") { const was = lab.trial = window.HypeRivalsTrial; window.HypeRivalsTrial = name => name === "storm" ? lab.rich : was(name); }
    }
    async function ovationsRun(H, st, w, from, until, script, play) {
        const out = [], look = () => { const p = st.stPlay; return p ? p.form === "webgpu" ? "gpu" : st.stL && st.stL.stats ? st.stL.stats.last : 0 : null; };
        for (let k = 0, t = from + 500; t + OVATION_SECS * 1000 <= until + 500; k++, t += OVATION_SECS * 1000) {
            await sleep(Math.max(0, t - performance.now()));
            if (cfg.bands) st.bandTall = bandsOld(k) ? false : undefined;
            const way = stormWay(k); stormsAs(way);
            const x = w.mark(), parts = [], forms = [], n0 = st.stL && st.stL.stats ? st.stL.stats.frames : 0;
            H.emitEvents([{ type: "stage_won", seat: "blue", stageId: k % 3, timeMs: script.startT + Math.round(performance.now() - play.t0) }]).catch(e => errors.push("ovation " + String(e && e.message || e).slice(0, 80)));
            setTimeout(() => snowball(H, script, play), 80);
            while (performance.now() < t + OVATION_READ_MS) { await sleep(Math.min(100, Math.max(1, (parts.length < 3 ? x.t + PARTS_MS[parts.length] : 1e12) - performance.now()))); if (parts.length < 3 && performance.now() >= x.t + PARTS_MS[parts.length]) parts.push(w.mark()); const f = look(); if (f && f !== forms[forms.length - 1] && (f === "gpu" || st.stL.stats.frames > n0)) forms.push(f); }
            const y = w.mark();
            await sleep(Math.max(0, t + 5000 - performance.now())); snowball(H, script, play); const x2 = w.mark();
            await sleep(Math.max(0, t + 5000 + OVATION_READ_MS - performance.now())); out.push({ forms, x, y, x2, y2: w.mark(), parts, old: bandsOld(k), way });
        }
        return out;
    }
    /* what proves a turn: read at its start and its end */
    function proofOf(kind, st) {
        const D = st.deck || {};
        if (kind === "pass") return [D.ones || 0, D.hands || 0, st.dpr || 0, D.between ? 1 : 0];
        if (kind === "cells") return [D.cells ? (D.cells.on ? 1 : 0) : -1, D.cells ? D.cells.n : 0, mb(D.bytes || 0)];
        if (kind === "page" || kind === "page2") return [D.ones || 0, D.between ? 1 : 0];
        if (realTurns()) { const X = lab.real, s = X.snd[X.now]; return [Math.round(X.kb), s ? s.c.state === "running" ? r1(s.c.currentTime) : s.c.state : 0, s ? r1(s.el.currentTime) : 0]; }
        if (weakTurns()) { const P = window.RR.Match._pre || { n: 0, old: 0, late: 0 }; return [P.n, P.old, P.late, st.storeTurns ? 1 : 0, (viewOf() || {}).adaptShare || 1]; }
        if (kind === "prestep") { const P = window.RR.Match._pre || { n: 0, old: 0, late: 0 }; return [P.n, P.old, P.late, st.early || "late"]; }
        if (kind === "look") { const v = viewOf(); return [0, v ? r2(v.adaptShare || 1) : null, v && v.adaptBase ? "base" : "all"]; }
        if (kind === "storm") return [st.stL && st.stL.stats ? st.stL.stats.frames : 0, st.stL ? st.stL.stats.last : 0, r1((st.stL && st.stL.bufferBytes || 0) / 1048576 + (st.tl && st.tl.norm ? (st.tl.under.bytes + st.tl.norm.bytes + st.tl.add.bytes) / 1048576 : 0)), lab.stormed || 0];
        return null;
    }
    async function turnsRun(H, st, w, from, script, play) {
        const kind = cfg.turns, K = TURNS[kind], out = []; let t = from;
        turnStyles();
        if (kind === "storm") stormsMade(st);
        for (const i of K.order) {
            await sleep(Math.max(0, t - performance.now()));
            const name = K.states[i]; window.__labNow = name; setTurn(kind, name, st);
            if (kind === "storm") { await sleep(60); stormNow(H, script, play); await sleep(80); }
            else await sleep(Math.max(0, t + (K.skip * 1000 || TURN_SKIP_MS) - performance.now()));
            const x = w.mark(), p = proofOf(kind, st), end = K.read ? x.t + K.read * 1000 : t + turnSecs(K) * 1000; t += turnSecs(K) * 1000;
            await sleep(Math.max(0, end - performance.now()));
            out.push({ s: name, x, y: w.mark(), p, q: proofOf(kind, st) });
        }
        setTurn(kind, K.states[0], st); sharpness(1);
        return out;
    }

    /* ---- the page ---- */
    function badge(text) {
        let el = document.getElementById("lab-badge");
        if (!el) { el = document.createElement("div"); el.id = "lab-badge"; el.style.cssText = "position:fixed;left:50%;top:calc(4px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147483000;background:#000a;color:#fff;font:12px system-ui,sans-serif;padding:3px 8px;border-radius:8px;pointer-events:none;white-space:nowrap"; document.body.appendChild(el); }
        el.textContent = text; el.style.display = text ? "block" : "none";
    }
    const save = live => { const r = readRow(); r.live = { run: runIndex, at: Date.now(), ...live }; writeRow(r); };

    /* a player looks at the versus card for some seconds before the board goes up, and its pictures come in meanwhile; the
       harness finds the match and starts it in the same breath, so rounds one and two opened the board in the middle of
       that reading (told by the effects thread, 23 Dec 2026). The first startPlay of a match waits this long, once, on
       both sides; up() is told when it goes on, and the opening counts from there */
    const VERSUS_MS = 3500;
    function versusFirst(up) {
        const M = window.RR.Match, real = M.startPlay;
        M.startPlay = function (...a) { M.startPlay = real; setTimeout(() => { up(); real.apply(this, a); }, VERSUS_MS); };
    }

    /* how the page ran while that card stood: its frames a second, then its three longest gaps, each [ms after the card
       came, ms long] (the first is the match screen being built) */
    function versusRan(raf, from, to) {
        const T = [from, ...raf.filter(t => t > from && t < to), to], gaps = T.slice(1).map((t, i) => [Math.round(T[i] - from), Math.round(t - T[i])]);
        return [Math.round((T.length - 2) * 10000 / (to - from)) / 10, ...gaps.sort((x, y) => y[1] - x[1]).slice(0, 3)];
    }

    /* the script's match, opened and playing; it stops with stop() */
    function startMatch(H, cards, secs, keep) {
        const S = window.__matchCost;
        if (!S) throw new Error("the match script did not load");
        /* (two of the lab's own: calm, the busy scene without its Tricks, for the storm's turns throw their own and every
           turn then holds the same; few, the busy scene with six performers at most, for the turns of the upper deck: on a
           full board something of the page always stands under it, and one pass is never taken) */
        if (S.SCENES && !S.SCENES.calm) { S.SCENES.calm = { ...S.SCENES.busy, trick: 0, tricks: 0 }; S.SCENES.few = { ...S.SCENES.busy, max: 6 }; }
        const script = S.build({ cards, scene: cfg.scene, seed: cfg.seed, secs });
        if (keep) keep.script = script;
        return S.play(H, script);
    }

    async function matchRun(H, M, cards) {
        const st = stageOf(M);
        if (!st || !st.textures) throw new Error("no graphics board on this phone");
        hookFaults(st, M);
        /* Home, settled: what the page held before the match */
        await sleep(cfg.home);
        if (realTurns()) await realMade();
        const w = watch(st, M), base = w.gfx(), heap0 = heapMb(), homeSplit = targetsOf(st);
        badge((cfg.label ? cfg.label + ": " : "") + "do not touch");
        /* (what stood ready as the versus card went: the background's files sent up behind it, the rows' and the numbers'
           sheets made on Home. A build without them says null) */
        const T = st.textures.stats, early0 = T.earlies; let ready = null;
        let asked = performance.now(), m0 = w.mark(); versusFirst(() => { ready = [T.earlies == null ? null : T.earlies - early0, ...(globalThis.__labSheets ? globalThis.__labSheets() : [null, null])]; asked = performance.now(); m0 = w.mark(); });
        const total = cfg.turns ? OPEN_SECS + TURNS[cfg.turns].order.length * turnSecs(TURNS[cfg.turns]) : cfg.secs, kept = {};
        const play = await startMatch(H, cards, total + 20, kept);
        await waitFor(() => w.at.length && w.at[w.at.length - 1] >= asked, 40000, "the board's first frame");
        hookFaults(stageOf(M), M);
        if (cfg.bands) stageOf(M).bandTall = bandsOld(0) ? false : undefined;
        const a = w.at.find(t => t >= asked), openSecs = Math.min(OPEN_SECS, total * 0.4), mid = a + openSecs * 1000, b = a + total * 1000;
        const g = cfg.gpu ? gpuClock(st) : null;
        let p1 = cfg.prof ? profiler() : null, p2 = null, prof = null;
        await sleep(Math.max(0, mid - performance.now()));
        const m1 = w.mark(), adapt = viewOf() ? (viewOf().adaptWant === true ? 1 : 0) : null;
        if (cfg.prof) { p2 = profiler(); prof = { open: await profileOf(p1) }; }
        let turns = null;
        let ovations = null;
        if (cfg.turns) turns = await turnsRun(H, st, w, mid, kept.script, play);
        else if (cfg.ovation) ovations = await ovationsRun(H, st, w, mid, b, kept.script, play);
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
        const out = { adapt, late: play && play.late != null ? [play.late, play.lateMax, play.sent] : null, scriptAt: play && play.t0 != null ? Math.round(play.t0 - a) : null, openMs: Math.round(a - asked), ready, versus: versusRan(w.raf, asked - VERSUS_MS, asked), first5: w.at.filter(t => t >= a).slice(0, 5).map(t => Math.round(t - asked)), first8: Array.from({ length: 8 }, (_, i) => w.at.filter(t => t >= a + i * 250 && t < a + (i + 1) * 250).length), home: mb(base), homeSplit: Object.fromEntries(Object.entries(homeSplit).map(([k, v]) => [k, mb(v)])), heap: [heap0, ...(w.heap.length ? [r1(w.heap.reduce((s, h) => s + h[1], 0) / w.heap.length), Math.max(...w.heap.map(h => h[1]))] : [null, null])],
            open: half(m0, m1, a, mid), play: cfg.turns ? null : half(m1, m2, mid, end), all: framesIn(w.at, null, a, end), at30: w.at30 ? mb(w.at30 - base) : null, gpuWay: g ? g.way : null,
            ladder: w.ladder.filter(e => e[0] >= asked).map(e => [Math.max(0, Math.round((e[0] - a) / 100) / 10), e[1]]), vsync: w.pace.length ? w.pace[w.pace.length - 1][1] : null, full: w.pace.length ? Math.round(w.pace.filter(p => p[2]).length * 100 / w.pace.length) : null, prof };
        if (ovations) out.ovations = ovations.map(o => { const one = (x, y) => { const f = framesIn(w.at, null, x.t, y.t); return [f.fps, f.low, f.max, workIn(x, y).page]; }; return [Math.round((o.x.t - a) / 100) / 10, (o.forms.join(">") || "none") + (o.way ? " " + o.way : ""), ...one(o.x, o.y), ...one(o.x2, o.y2)]; });
        if (cfg.trials || cfg.storms) out.tried = Object.fromEntries(Object.keys(cfg.trials || { storm: 0 }).map(name => { try { return [name, window.HypeRivalsTrial?.(name) === true ? 1 : 0]; } catch (_) { return [name, null]; } }));
        if (cfg.trials && cfg.trials.prestep != null) try { const P = window.RR.Match._pre; out.tried.ahead = P ? [P.n, P.old, P.late] : [0, 0, 0]; } catch (_) { out.tried.ahead = null; }
        /* [the ms it began after the first frame, old bands or not (or how its storm was painted), then fps, slowest second or longest gap and page ms of each part] */
        if (ovations && (cfg.bands !== "" || cfg.storms)) out.bands = ovations.map(o => { const E = [o.x, ...o.parts, o.y]; return [Math.round(o.x.t - a), o.way || (o.old ? 1 : 0), E.slice(1).map((y, i) => { const f = framesIn(w.at, null, E[i].t, y.t); return [Math.round(y.t - E[i].t), f.fps, f.max, workIn(E[i], y).page]; })]; });
        if (turns) {
            /* each turn's own numbers, then each state's mean; forced: the ms a second its long frames spent in layouts a
               script asked for */
            const secsOf = t => (t.y.t - t.x.t) / 1000;
            const one = t => ({ f: framesIn(w.at, null, t.x.t, t.y.t), raf: framesIn(w.raf, null, t.x.t, t.y.t).fps, w: workIn(t.x, t.y), g: g ? gpuIn(g, t.x.t, t.y.t) : null, l: longFrames.none ? null : longFrames.filter(e => e[0] >= t.x.t && e[0] < t.y.t), secs: secsOf(t) });
            const rows = turns.map(t => ({ s: t.s, p: t.p, q: t.q, renders: t.y.st.renders - t.x.st.renders, way: wayIn(t.x, t.y), ...one(t) }));
            out.turns = TURNS[cfg.turns].states.map(s => {
                const L = rows.filter(r => r.s === s), mean = f => { const v = L.map(f).filter(x => x != null && Number.isFinite(x)); return v.length ? r2(v.reduce((x, y) => x + y, 0) / v.length) : null; };
                return { s, fps: mean(r => r.f.fps), each: L.map(r => r.f.fps), raf: mean(r => r.raf), page: mean(r => r.w.page), script: mean(r => r.w.script), free: mean(r => r.w.free), gpu: mean(r => r.g && r.g.avg), p95: mean(r => r.f.p95), g100: L.reduce((n, r) => n + (r.f.g100 || 0), 0),
                    low: L.reduce((n, r) => r.f.low == null ? n : Math.min(n, r.f.low), 999), lf: mean(r => r.l && r.l.length / r.secs), lms: mean(r => r.l && r.l.reduce((n, e) => n + e[1], 0) / r.secs), forced: mean(r => r.l && r.l.reduce((n, e) => n + e[4].reduce((m, q) => m + q[4], 0), 0) / r.secs),
                    way: L.some(r => r.way) ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => mean(r => r.way && r.way[k])) : undefined,
                    proof: L.map(r => r.p ? [r.q[0] - r.p[0], r.renders, ...r.q.slice(1)] : null) };
            });
            out.kind = cfg.turns;
            if (realTurns()) { const X = lab.real; clearInterval(X.timer); await sleep(500); out.real = { tap: X.tap, hear: X.hear, late: Object.fromEntries(Object.entries(X.snd).map(([k, s]) => [k, Math.round((s.c.outputLatency || 0) * 1e4) / 10])), files: X.got.length, mb: r1(X.kb / 1024), kept: await keptOf(X) }; }
        }
        /* (from here on nothing is measured) */
        out.at = w.at.filter(t => t >= a && t <= end).map((t, i, L) => i ? Math.round((t - L[i - 1]) * 10) : 0);
        const id = M.parkMatchId?.();
        try { out.game = M.frameRateOf(id); } catch (_) { }
        try { const d = M.parkRenderer(id); out.drawn = d ? { rend: d.rend, why: d.why, texSet: d.texSet, texMb: d.texMb, fallback: d.fallback, faults: d.faults, lost: d.lost, lv: [d.lvFull, d.lvD1, d.lvD2, d.lvD3, d.lvStill, d.lvBase, d.lvTk1, d.lvTk2] } : null; } catch (_) { }
        try { const P = window.RR?.__test?.parkBoardNow?.(), f = P?.firstFigures?.(), s = v => v && Number.isFinite(v.shown) ? Math.round(v.shown - asked) : null; out.first = f ? [s(f.you), s(f.rival)] : null; } catch (_) { }
        try { const r = st.textures.report(); out.tex = { peak: mb(r.peak), budget: mb(r.budget), floor: mb(r.balance.floor), room: mb(r.balance.room), base: mb(r.balance.base), ceiling: mb(r.balance.ceiling), small: r.balance.small ? 1 : 0, pics: r.pics, copies: r.copies, set: r.texSet, thread: r.thread, why: r.pageMissWhy || "" }; } catch (_) { }
        /* null: this build keeps no copies (gone with #1083) */
        if (typeof st.keepInfo !== "function") out.keep = null;
        else try { const k = st.keepInfo(); out.keep = [k.on ? 1 : 0, k.takes, k.takesB, k.lays, k.laysB, mb(k.bytes)]; } catch (_) { }
        try { const s = viewOf()?.surf, d = s?.deckInfo ? s.deckInfo() : st.deckInfo(); out.deck = d ? [d.path, d.copies, d.reads ?? null, d.patches ?? null, d.patchPx ?? null, mb(d.stripBytes || 0), d.fulls ?? null, d.dropped ? 1 : 0, d.hands ?? null, d.ms || null] : null; } catch (_) { }
        out.stage = [st.canvas ? st.canvas.width : 0, st.canvas ? st.canvas.height : 0]; out.fallen = !!st.fallen;
        try { await play?.stop?.(); } catch (_) { }
        return out;
    }

    /* A PAGE'S FIRST MATCH FROM THE TAP (23 Dec 2026): the search held as long as a player's, the versus card, then the
       board, with nothing measured but where the page stood still. Three parts, each with its longest gap between two of
       the page's frames and its longest task (Chromium): the search, where the practice runs unseen; the versus card; and
       the first six seconds from the moment play is asked for. The board's own practice draws on the same stage, so the
       match's first frame is the first one after play is asked for. Then the deck's two Tricks, one after the other, each
       from the cast to 2.6 s after it lands: a page's first cast of a Trick makes its look for the first time (the
       practice casts them too, 24 Dec 2026). The scene is the one without Tricks, and
       from here on no one else walks on. The search is held as long as a player's is on average (the server draws 4 to
       8 s): the practice of a phone five times slower than the cloud's processor takes 4 to 6 s of it. */
    async function openingRun(H, M, cards) {
        /* (with an early tap there may be no stage yet: it is looked for in every frame) */
        let st = stageOf(M);
        if ((!st || !st.textures) && !cfg.early) throw new Error("no graphics board on this phone");
        if (st) hookFaults(st, M);
        /* (each part of the practice and of the start, by name; a note over 8 ms) */
        const R = window.RR.__test.matchRehearsal?.();
        if (R) { const parts = R.parts; R.parts = function (run) { return parts.call(this, run).map((s, i) => { const o = { s }; noted(o, "s", "p" + i, 8); return () => o.s(); }); }; noted(R, "end", "practice's end", 8); }
        for (const [k, name] of [["paintPhase", "screen"], ["startParkBoard", "board"], ["parkAhead", "ahead"], ["paintParkBoard", "draw"], ["parkPresent", "show"], ["printVersus", "sheet"], ["sync", "sync"]]) noted(M, k, name, 8);
        /* (an early tap: cfg.early ms after the game started, whether or not the graphics are up; when they were, after the tap) */
        let up = null; const seeUp = tap => { if (up === null) { let v = "pending"; try { v = M.parkGl(); } catch (_) { v = null; } if (v !== "pending") up = Math.round(performance.now() - tap); } };
        await sleep(cfg.early || cfg.home);
        /* (the player's own deck, which the practice casts from: two Tricks in it, the dearest of the cloud lab) */
        const deck = window.RR.Store.get().deck, byId = Object.fromEntries(cards.map(c => [c.id, c])), acts = deck.filter(id => byId[id] && byId[id].type !== "trick");
        for (const c of cards) if (acts.length < 6 && c.type === "performer" && !acts.includes(c.id)) acts.push(c.id);
        deck.splice(0, deck.length, ...acts.slice(0, 6), ...OPENING.tricks);
        const real = window.fetch; let held = false;
        window.fetch = function (u, ...a) {
            if (held || !/matchmaking\/queue/.test(String(u && u.url || u))) return real.call(this, u, ...a);
            held = true; return sleep(OPENING.search).then(() => real.call(this, u, ...a));
        };
        const raf = [], drawn = []; let live = true, renders = 0, found = 0, asked = 0;
        const tick = ts => { if (!live) return; raf.push(performance.now()); if (!st && (st = stageOf(M))) hookFaults(st, M); if (st && st.stats.renders !== renders) { renders = st.stats.renders; drawn.push(performance.now()); } requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
        const play0 = M.startPlay;
        M.startPlay = function (...a) { M.startPlay = play0; found = performance.now(); setTimeout(() => { asked = performance.now(); play0.apply(this, a); }, OPENING.card); };
        badge((cfg.label ? cfg.label + ": " : "") + "do not touch");
        /* (each snapshot the script sends is kept, and holds the Trick on its way) */
        const send = H.emitSnapshot, coming = []; let last = null;
        H.emitSnapshot = function (o) { last = o; return send.call(this, { ...o, pendingTricks: coming.slice() }); };
        cfg.scene = "calm";
        const kept = {}, heap0 = heapMb(), tap = performance.now(), upAt = setInterval(() => seeUp(tap), 50); seeUp(tap);
        const play = await startMatch(H, cards, 60, kept);
        await waitFor(() => asked && drawn.some(t => t >= asked), cfg.early ? 60000 : 40000, "the board's first frame");
        await sleep(Math.max(0, asked + OPENING.after - performance.now()));
        /* (the script says no more from here: no one walks on beside a Trick) */
        play.stop(); await sleep(OPENING.quiet);
        const clock = () => kept.script.startT + Math.round(performance.now() - play.t0), again = () => H.emitSnapshot({ ...last, timeMs: clock() }), casts = [];
        for (const [i, id] of OPENING.tricks.entries()) {
            const at = clock(), t = (last?.acts || []).filter(a => a.owner === "red" && a.settled && a.remainingShowMs > 6000)[0]; if (!t || !byId[id]) { casts.push([id, 0, 0]); continue; }
            const from = performance.now(), e = { cardId: byId[id].specNumber, stageId: t.stageId, instanceId: t.instanceId };
            coming.push({ playSequence: 900 + i, dueAtMs: at + OPENING.aim, seat: "blue", stageId: t.stageId, cardId: id, level: 5, targetInstanceId: id === "grand_parade" ? null : t.instanceId });
            void again(); await sleep(OPENING.aim);
            coming.length = 0; H.emitEvents([{ type: "trick_resolved", seat: "blue", ...e }, { type: "act_cut", seat: null, amount: 1500, ...e }].map(x => ({ ...x, timeMs: clock() }))).catch(x => errors.push("cast " + String(x && x.message || x).slice(0, 80)));
            void again(); await sleep(OPENING.land); casts.push([id, from, performance.now(), M._parkFxView?.stats?.().played?.["trick:" + id] || 0]);
        }
        live = false; window.fetch = real; H.emitSnapshot = send; clearInterval(upAt);
        /* the five longest stops of a part: from when, ms, its tasks' ms, the notes in it (the longest four), its longest frame: ms,
           ms before its drawing, its scripts */
        const inside = (a, b) => {
            const list = []; let was = a; for (const t of raf) { if (t <= a) continue; const to = Math.min(t, b); list.push([was, to]); was = to; if (t >= b) break; }
            return list.filter(([p, q]) => q - p > 70).sort((x, y) => y[1] - y[0] - x[1] + x[0]).slice(0, 5).map(([p, q]) => {
                const over = (s, d) => Math.min(s + d, q) - Math.max(s, p), tasks = longTasks.reduce((n, e) => n + Math.max(0, over(e[0], e[1])), 0);
                const by = new Map(); for (const [s, d, name] of notes) if (over(s, d) > 0) by.set(name, (by.get(name) || 0) + d);
                const lf = longFrames.none ? null : longFrames.filter(e => over(e[0], e[1]) > 5).sort((x, y) => y[1] - x[1])[0];
                return [Math.round(p - a), Math.round(q - p), Math.round(tasks), [...by].sort((x, y) => y[1] - x[1]).slice(0, 4).map(([k, v]) => k + " " + Math.round(v)).join(", "),
                    lf ? [Math.round(lf[1]), lf[2] ? Math.round(lf[2] - lf[0]) : null, lf[4].slice().sort((x, y) => y[3] - x[3]).slice(0, 2).map(s => (s[1] || s[0]) + " " + Math.round(s[3])).join(", ")] : null];
            });
        };
        const part = (a, b) => {
            const gaps = []; let was = a; for (const t of raf) { if (t <= a) continue; const to = Math.min(t, b); gaps.push([Math.round(was - a), Math.round(to - was)]); was = to; if (t >= b) break; }
            const tasks = longTasks.filter(e => e[0] + e[1] > a && e[0] < b).map(e => [Math.round(e[0] - a), Math.round(e[1])]), big = (x, y) => y[1] - x[1];
            return { ms: Math.round(b - a), gap: Math.max(0, ...gaps.map(g => g[1])), task: tasks.length ? Math.max(...tasks.map(t => t[1])) : null, g100: gaps.filter(g => g[1] > 100).length, g250: gaps.filter(g => g[1] > 250).length,
                still: gaps.reduce((n, g) => n + Math.max(0, g[1] - 100), 0), busy: tasks.reduce((n, t) => n + t[1], 0), gaps: gaps.sort(big).slice(0, 5), tasks: tasks.sort(big).slice(0, 5) };
        };
        const first = drawn.find(t => t >= asked);
        const out = { trials: globalThis.__MATCH_TRIALS__, cold: cfg.cold ? 1 : 0, early: cfg.early || 0, up, inside: [inside(tap, found), inside(found, asked), inside(asked, asked + OPENING.after)], search: part(tap, found), card: part(found, asked), open: part(asked, asked + OPENING.after), openMs: Math.round(first - asked), frames: drawn.filter(t => t >= asked).length,
            casts: casts.map(([id, a, b, played]) => ({ id, played, ...(b > a ? part(a, b) : { ms: 0 }) })),
            practised: drawn.filter(t => t < asked).length, heap: [heap0, heapMb()],
            frames5: longFrames.none ? null : longFrames.filter(e => e[0] + e[1] > asked && e[0] < asked + OPENING.after).sort((x, y) => y[1] - x[1]).slice(0, 5).map(e => [Math.round(e[0] - asked), Math.round(e[1]), e[4].slice().sort((x, y) => y[3] - x[3]).slice(0, 3).map(s => [s[1] || s[0], s[2], Math.round(s[3])])]) };
        try { const d = M.parkRenderer(M.parkMatchId?.()); out.drawn = d ? { rend: d.rend, why: d.why, faults: d.faults, lost: d.lost } : null; } catch (_) { }
        try { await play?.stop?.(); } catch (_) { }
        return out;
    }

    async function main() {
        /* the page is there but its game is not: the phone threw the site's files and its worker away (the Galaxy A50, 23 Dec
           2026: Chrome does so when the phone is short of room). Told at once, and the round's page mends it (index.html stand) */
        await waitFor(() => window.__harness || document.readyState === "complete", 120000, "the page to load");
        if (!window.__harness) { await sleep(500); if (!window.__harness) throw new Error("the game's files did not come" + (navigator.serviceWorker?.controller ? "" : ", no worker")); }
        const H = await waitFor(() => window.__harness && (window.__harness.ready === true || window.__harness.bootError) && window.__harness, 120000, "the game to start")
            .catch(e => { let at = ""; try { at = window.__harness.describeLaunch(); } catch (_) { } throw new Error(e.message + (navigator.serviceWorker?.controller ? "" : ", no worker") + ": " + String(at).slice(0, 150)); });
        if (H.bootError) throw new Error("the game did not start: " + JSON.stringify(H.bootError).slice(0, 200));
        const bootMs = Math.round(performance.now() - T0), M = window.RR.Match;
        const cards = await fetch("/img/rivals/v2/cards.hype.v2.json").then(r => r.json()).then(d => Array.isArray(d) ? d : d.cards);
        /* a match that starts while the stage starts would be drawn on today's canvases ('late') */
        badge(cfg.label ? cfg.label + ": starting" : "starting");
        /* (its start waits for an idle moment before each of its steps, up to 2 s each: a page that only waits for it has them
           go at once. The A50's and the Redmi's six steps of the thirty4 page that gave up after 90 s, 24 Dec 2026) */
        if (!cfg.early) {
            let rush = null;
            await waitFor(() => { if (!rush) rush = globalThis.__labRush?.() || null; return typeof M.parkGl !== "function" || M.parkGl() !== "pending"; }, 180000, "the graphics board");
            try { rush?.(); } catch (_) { }
        }
        idleBack?.();
        const result = { v: 1, label: cfg.label, cfg: { ...cfg, ret: undefined }, bootMs, stageMs: Math.round(performance.now() - T0), build: (/V\d+$/.exec(String(window.__HYPE_RIVALS_FORGIVING_APP__ || "")) || [""])[0], dpr: devicePixelRatio, page: [innerWidth, innerHeight] };
        try { result.ctl = navigator.serviceWorker?.controller ? new URL(navigator.serviceWorker.controller.scriptURL).pathname : ""; } catch (_) { result.ctl = null; }
        if (cfg.heat) await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "heat.js"; s.onload = ok; s.onerror = () => no(new Error("the heat run did not load")); document.head.appendChild(s); });
        if (cfg.heat) result.heat = await window.__labHeat({ H, M, cards, cfg, stageOf, watch, framesIn, workIn, memIn, badge, save, sleep, waitFor, mb, r1, versusFirst, vis });
        else if (cfg.opening) result.opening = await openingRun(H, M, cards);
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
        if ((r.retried && r.retried[runIndex]) || (r.replayed && r.replayed[runIndex])) { result.retried = 1; result.retriedWhy = r.why && r.why[runIndex] || (r.replayed && r.replayed[runIndex] ? "the page was hidden" : ""); }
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
        const start = /^timed out waiting for the (?:game to start|page to load)|^the game's files|^the game did not start/.test(msg);
        if (runIndex >= 0 && cfg.ret && (start || /matchmaking projection/.test(msg))) {
            const r = readRow(); r.retried = r.retried || {};
            /* (a start that failed goes by the round's page, which looks if the files still stand) */
            const back = new URL(cfg.ret); back.searchParams.set("next", String(runIndex));
            if (!r.retried[runIndex]) { r.retried[runIndex] = 1; r.why = r.why || {}; r.why[runIndex] = msg.slice(0, 600); if (r.started) delete r.started[runIndex]; delete r.live; writeRow(r); leaveTo(start ? back.href : location.href); return; }
        }
        finish({ v: 1, label: cfg.label, cfg: { ...cfg, ret: undefined }, err: msg.slice(0, 300) });
    });
})();
