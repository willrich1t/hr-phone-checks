/* The phone round's driver (match renderer wave, stage 5, 12 Dec 2026). Loaded by play.html BEFORE the client harness
   (fake-signalr.js, fixture.js), it plays one scripted match on the real client and measures it, then hands the result
   to the round page (index.html) and goes back to it. Nothing here is the game: the game is the production client the
   export copied from the client harness, with the harness's fake API in the page and the renderer's switch sent as the
   server sends it (?match_renderer=gpu: {surface:'gpu', why:'test'}; off: today's canvases).

   One run is play.html?run=<n> (the round page's plan, read from localStorage hrRound.plan[n]) or the same fields as
   query parameters (the export's crawl and the cloud check). Fields:
     arm    today | gpu                      the board's Surface (with the matching match_renderer in the URL)
     store  0 | 1                            __PARK_STORE_SHEETS__: the performers drawn from the picture store's pages
     kind   busy | worst | big | nodraw | rm | loss | scale | touch | long | cel
     cel    1 | 0 (kind cel)                 the knockout and the win confetti on or off (?celebrate=0 in the URL)
     lights 1 | 0                            the show lights the owner picked (14 Dec 2026): beams, dust, glint and moment
                                             light on (__PARK_SHOW_BEAMS__, _MOTES__, _SHEEN__, _MOOD__ true; glass off)
     ko     full | light | flash (kind cel)  the knockout's way (globalThis.__PARK_CEL_KO__); unset = as built
     tides  1 | 0                            the Liquid Tides drawn on the GPU scene (globalThis.__PARK_SCENE_TIDES__, PR 723;
                                             it needs a build with SCENE_STROKE_LAYERS on) or by the document, with
                                             the floor and effects layers on the scene too (__PARK_SCENE_FX_UNDER__,
                                             __PARK_SCENE_FX_OVER__)
     warm, settle, secs                      seconds of the cast's warm pass, of settling, of measuring
   The script is lab method v2's busy match (tools/perf/renderer-lab/method-v2/live.mjs) on a fixed cast, so the export
   holds a bounded set of pictures: four acts at the start, one more every 2.4 s up to 12, a Trick every 4.2 s and a
   crowd pop every 6.1 s; `worst` is live.mjs's worst case (both sides full, a Trick from each side every 1.2 s, a crowd
   pop every 2 s, an Ovation every 5 s, the match end played over it as the window closes). Before measuring, every
   performer of the cast enters once and the page waits until no picture has been asked for 1.5 s, so the window
   measures drawing, not downloads (the early check's lesson, plan section 7).

   What a run reads, in its window only: its own animation-frame intervals (fps, p95, p99, longest, over 50 ms, gaps
   of a second or more left out and counted), the time from each frame's timestamp to this script's callback (lag) and
   from the callback to the thread being free again (work), the game's own frame report for the window
   (Match.frameRateOf after Match._frameTimes is reset at its start), the renderer's report for the window
   (Match.parkRenderer after the stage's mark is moved to its start: rend, why, texMb, draws, overdraw, lost, ...),
   the picture store's report (Textures.report: bytes, peak, budget, standBytes, evictions, ...), the park module's
   steps in effect (paceNow, picAllowance, frameCap), shader compiles and links in the window and during the stage's
   start, long tasks where the browser reports them, the page's JS heap where it is readable, and every page error.
   Nothing personal: no account, no address, no identifier of the phone beyond what its browser names itself. */
(function () {
    "use strict";
    const T0 = performance.now();
    const Q = new URLSearchParams(location.search);
    const STORE_KEY = "hrRoundCast";
    const freshBench=arm=>({
        arm,mode:-1,turns:0,first:null,last:0,total:0,peak:0,colours:0,peakColours:0,working:false,sheets:0,
        cold:0,coldMs:0,coldMax:0,live:0,liveMs:0,liveMax:0,resumed:0,start:null,windowTurns:0,windowPeak:0,
        turn(fn){
            const u=this;
            return function(...args){
                const before=u.colours,at=performance.now();
                if(u.first===null)u.first=at;
                u.working=true;
                try{return fn.apply(this,args);}
                finally{
                    const end=performance.now(),dt=end-at;
                    u.working=false;u.last=end;u.turns++;u.total+=dt;u.peak=Math.max(u.peak,dt);
                    u.peakColours=Math.max(u.peakColours,u.colours-before);
                    if(u.start!==null){u.windowTurns++;u.windowPeak=Math.max(u.windowPeak,dt);}
                }
            };
        }
    });
    const readRound = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {}; } catch (_) { return {}; } };
    const writeRound = r => { try { localStorage.setItem(STORE_KEY, JSON.stringify(r)); return true; } catch (_) { return false; } };
    const round = readRound();
    const runIndex = Q.has("run") ? Number(Q.get("run")) : -1;
    const planned = runIndex >= 0 && Array.isArray(round.plan) ? round.plan[runIndex] || null : null;
    const pick = (k, d) => planned && planned[k] != null ? planned[k] : Q.has(k) ? Q.get(k) : d;
    window.piecesBench=freshBench(0);window.copyBench={arm:+String(pick("label","")).startsWith("B"),mode:-1,skips:0,active:false,n:0,ms:0,peak:0,slow:0,turns:0,turnAt:-1,stale:0,shared:0};
    const cfg = {
        arm: String(pick("arm", Q.get("match_renderer") === "gpu" ? "gpu" : "today")),
        store: String(pick("store", "0")) === "1",
        kind: String(pick("kind", "busy")),
        warm: Number(pick("warm", 14)), settle: Number(pick("settle", 4)), secs: Number(pick("secs", 12)),
        seed: Number(pick("seed", 1)) >>> 0 || 1,
        minutes: Number(pick("minutes", 30)), play: Number(pick("play", 100)),
        ret: String(pick("ret", Q.get("ret") || "")),
        /* the celebrations' sub-arm of kind cel: 1 on (the server's switch with the GPU Surface), 0 off (?celebrate=0) */
        cel: String(pick("cel", Q.get("celebrate") === "0" ? "0" : "1")) !== "0",
        tides: String(pick("tides", "0")) === "1",
        label: String(pick("label", "")),
        /* the knockout's variant (kind cel, celebrations on): 'full' | 'light' | 'flash' sets globalThis.__PARK_CEL_KO__ */
        ko: String(pick("ko", "")),
        /* the show lights (the next round, 14 Dec): the four parts the owner kept, glass left off */
        lights: String(pick("lights", "0")) === "1"
    };
    if (cfg.kind === "worst") cfg.secs = Math.max(cfg.secs, 10);
    /* The screen stays on through the whole round (13 Dec: on the A50's first run the round stalled between two steps,
       and a phone's screen timeout turns the screen off during matches nobody touches, which pauses the page). The
       lock goes with the page, so every page of the round asks for it, and asks again when shown again. Any time the
       page was hidden anyway is counted in the run's result (vis: times hidden, ms hidden, lock held), so a run
       measured with the screen off can be told apart. */
    const vis = { hidden: 0, ms: 0, wake: 0, since: document.visibilityState === "hidden" ? performance.now() : null };
    let wakeLock = null;
    const keepAwake = async () => {
        if (document.visibilityState !== "visible" || (wakeLock && !wakeLock.released)) return;
        try { wakeLock = navigator.wakeLock ? await navigator.wakeLock.request("screen") : null; if (wakeLock) vis.wake = 1; } catch (_) { }
    };
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") { vis.hidden++; vis.since = performance.now(); }
        else { if (vis.since != null) vis.ms += performance.now() - vis.since; vis.since = null; keepAwake(); }
    });
    keepAwake();
    const visNow = () => ({ hidden: vis.hidden, ms: Math.round(vis.ms + (vis.since != null ? performance.now() - vis.since : 0)), wake: vis.wake });
    /* The GPU stage's faults and its fallback, with the error's words (13 Dec: the Xiaomi's worst case on the new board
       fell back to today's canvases with why 'fault', and on this head a stage's fault reaches no report). The stage is
       reachable once a board is up; its instance's _fault and fallBack are wrapped, nothing else changes. */
    const faultLog = [], lateFaults = { n: 0 };
    let hookedStage = null;
    /* (and the game's own catch of a throw in the board's work, Match.parkFault(part, error): the Redmi's fall of 13 Dec
       had no stage fault, the board's frame threw (ViewFrame), the game gave the GPU Surface up, then fallBack('fault').
       The final review thread, 13 Dec 13:27 UTC: keep the part, the error's name and words and its first three stack
       lines) */
    const hookParkFault = () => {
        try {
            const M = window.RR && window.RR.Match, f0 = M && M.parkFault;
            if (typeof f0 !== "function" || f0.__lab) return;
            const wrapped = function (part, error) {
                /* (a performer late is counted, and only its first two kept: with the podium pictures held (PB, PB0)
                   they come by the dozen and would push the fall's own words out of the log) */
                if (part === "PerformerLate" && ++lateFaults.n > 2) return f0.apply(this, arguments);
                try { if (faultLog.length < 16) faultLog.push({ t: Math.round(performance.now() - T0), pf: 1, n: String(part || "") + " " + String(error && error.name || ""), m: String(error && (error.message || error) || "").slice(0, 160),
                    s: String(error && error.stack || "").split("\n").slice(0, 4).join(" | ").slice(0, 500) }); } catch (_) { }
                return f0.apply(this, arguments);
            };
            wrapped.__lab = true;
            M.parkFault = wrapped;
        } catch (_) { }
    };
    const hookStage = () => {
        hookParkFault();
        let st = null;
        try { const M = window.RR && window.RR.Match; st = M && (M._parkRend?.drawn?.stage || M._parkView?.surf?.stage) || null; } catch (_) { st = null; }
        if (!st || st === hookedStage) return;
        hookedStage = st;
        const at = () => Math.round(performance.now() - T0);
        const f0 = st._fault, b0 = st.fallBack;
        if (typeof f0 === "function") st._fault = function (error) {
            try { if (faultLog.length < 16) faultLog.push({ t: at(), m: String(error && (error.message || error) || "").slice(0, 160), n: String(error && error.name || ""),
                s: String(error && error.stack || "").split("\n").slice(0, 5).join(" | ").slice(0, 500) }); } catch (_) { }
            return f0.apply(this, arguments);
        };
        if (typeof b0 === "function") st.fallBack = function (why) {
            try { faultLog.push({ t: at(), fallBack: String(why), fallen: !!this.fallen }); } catch (_) { }
            return b0.apply(this, arguments);
        };
    };
    const hookTimer = setInterval(() => { hookStage(); if (readPictures) readPictures(); }, 200);
    /* the store's manifests that failed to read in this run, when (page clock, ms), and the browser's timing of each
       (the store thread, 13 Dec 12:23 UTC: the A50's 'manifest' page misses) */
    const manifestFails = () => {
        try {
            const T = hookedStage && hookedStage.textures, list = T && T.manifests ? [...T.manifests].filter(([u, m]) => m && m.failedMs) : [];
            return list.slice(0, 8).map(([u, m]) => {
                let e = null;
                try { e = performance.getEntriesByName(new URL(u, location.href).href).slice(-1)[0] || null; } catch (_) { e = null; }
                return { u: String(u).slice(0, 160), failedMs: Math.round(m.failedMs), dur: e ? Math.round(e.duration) : null, size: e ? e.transferSize : null,
                    status: e && "responseStatus" in e ? e.responseStatus : null, start: e ? Math.round(e.startTime) : null };
            });
        } catch (_) { return []; }
    };
    /* The game asks the browser's "Leave site?" when a page the player has touched unloads during a match (rivals.js
       LeaveGuard, on a web page). Between two steps the round leaves on purpose, so it says so the game's way
       (HypeRivalsLeaveGuard.intend), and a listener registered before the game's own stops the question if anything
       still asks it (13 Dec: the Xiaomi's "Leave site?" after a step; the A50's stall was most likely the same
       question answered Cancel). */
    let leaving = false;
    addEventListener("beforeunload", e => { if (leaving) e.stopImmediatePropagation(); });
    const leaveTo = (url, assign) => {
        leaving = true;
        try { if (window.HypeRivalsLeaveGuard && typeof window.HypeRivalsLeaveGuard.intend === "function") window.HypeRivalsLeaveGuard.intend("phone-round"); } catch (_) { }
        if (assign) location.assign(url); else location.replace(url);
    };
    window.__lab = { cfg, T0, done: false, result: null, log: [] };
    /* A run the browser started again (it restarts a page whose graphics or memory gave out, Safari after "A problem
       repeatedly occurred") is not played twice: it is written down as such, and the round goes on. */
    if (runIndex >= 0 && cfg.ret) {
        round.started = round.started && typeof round.started === "object" ? round.started : {};
        if (round.started[runIndex] && !(Array.isArray(round.results) && round.results[runIndex])) {
            round.results = Array.isArray(round.results) ? round.results : [];
            round.results[runIndex] = { v: 1, kind: cfg.kind, arm: cfg.arm, store: cfg.store ? 1 : 0, label: cfg.label, err: "reloaded",
                note: "the page started again during this run: the browser restarted it", live: round.live || null };
            delete round.live;
            writeRound(round);
            window.__lab.done = true; window.__lab.result = round.results[runIndex];
            location.replace(cfg.ret);
            return;
        }
        round.started[runIndex] = Date.now();
        writeRound(round);
    }
    /* Inside Telegram: what the game asks of it on a phone (rivals.js requestTelegramFullscreen, the swipe hold), sent
       the way telegram-web-app.js sends it, without loading Telegram's script. Fullscreen is asked on the round page;
       a page loaded inside the same sheet keeps it. */
    const tgPost = (type, data) => {
        try {
            if (window.TelegramWebviewProxy !== undefined) { window.TelegramWebviewProxy.postEvent(type, JSON.stringify(data === undefined ? "" : data)); return true; }
            if (window.external && "notify" in window.external) { window.external.notify(JSON.stringify({ eventType: type, eventData: data === undefined ? "" : data })); return true; }
        } catch (_) { }
        return false;
    };
    if (tgPost("web_app_ready")) tgPost("web_app_setup_swipe_behavior", { allow_vertical_swipe: false });
    const note = s => { window.__lab.log.push(Math.round(performance.now()) + " " + s); if (window.__lab.log.length > 60) window.__lab.log.shift(); };

    /* ---- before the game: every run starts as a fresh launch ----
       The harness's emulated server keeps its rows in this origin's localStorage and sessionStorage (fixture.js, "THE
       EMULATED SERVER'S ROWS"), and the client keeps its own settings there: a second run in the same browser opened
       on the first run's ended match ("Timed out waiting for server matchmaking projection", phase unavailable, seen in
       the first crawl). The suites get a fresh browser context per test; a phone has one browser, so each run clears
       both stores but the round's own row. The browser's HTTP cache and the game's Cache Storage stay, as they do for
       a returning player. */
    try {
        const fixtureKey = key => /^(hype-fixture-|hype-rivals-|fixture[.]|hr_state_)/.test(key);
        for (let i = localStorage.length - 1; i >= 0; i -= 1) {
            const k = localStorage.key(i);
            if (k !== null && fixtureKey(k)) localStorage.removeItem(k);
        }
        for (let i = sessionStorage.length - 1; i >= 0; i--) {const k = sessionStorage.key(i);if (k && fixtureKey(k)) sessionStorage.removeItem(k);}
    } catch (_) { }

    /* ---- before the game: switches the run needs ---- */
    if (cfg.store) globalThis.__PARK_STORE_SHEETS__ = true;
    /* (the knockout and the win confetti off: the switch says so with ?celebrate=0, and the lab's own word wins too) */
    if (cfg.kind === "cel" && !cfg.cel) globalThis.__PARK_CELEBRATE__ = false;
    /* (the knockout's lighter variants, Headroom 13 Dec: read by their build of the gpu module; unset = as built) */
    if (cfg.kind === "cel" && cfg.cel && (cfg.ko === "full" || cfg.ko === "light" || cfg.ko === "flash")) globalThis.__PARK_CEL_KO__ = cfg.ko;
    /* (the show lights, PR 814's switches: a global set true asks for a part on any host, read as the board's Surface is
       made. The owner's picks of 14 Dec 06:53 UTC: beams, dust (motes), glint (sheen) and moment light (mood); no glass) */
    if (cfg.lights) { globalThis.__PARK_SHOW_BEAMS__ = true; globalThis.__PARK_SHOW_MOTES__ = true; globalThis.__PARK_SHOW_SHEEN__ = true; globalThis.__PARK_SHOW_MOOD__ = true; }
    /* (the tides on the scene, B of Tides' A-B, ruled 12 Dec 14:12 UTC: set before the match board is made) */
    /* (the floor and the effects layers on the scene too, judged with the tides: Integration 12 Dec 15:37 UTC; each
     switch reads its own global when the board is made, and a build without them reads nothing here) */
    if (cfg.tides) { globalThis.__PARK_SCENE_TIDES__ = true; globalThis.__PARK_SCENE_FX_UNDER__ = true; globalThis.__PARK_SCENE_FX_OVER__ = true; }

    /* ---- what the page's errors were ---- */
    const errors = [];
    addEventListener("error", e => { errors.push(String(e.message || e.error || "error").slice(0, 160)); });
    addEventListener("unhandledrejection", e => { errors.push("rejection " + String(e.reason && (e.reason.message || e.reason) || "").slice(0, 160)); });
    {
        const ce = console.error.bind(console);
        let n = 0;
        console.error = (...a) => { n++; window.__lab.consoleErrors = n; try { if (n <= 5) errors.push("console " + a.map(x => String(x && x.message || x)).join(" ").slice(0, 160)); } catch (_) {} return ce(...a); };
    }
    /* the export's service worker says when a file the game asked for was not in the export */
    const missing = [];
    try { navigator.serviceWorker?.addEventListener("message", e => { if (e.data && e.data.missing) missing.push(String(e.data.missing).slice(0, 120)); }); } catch (_) {}

    /* ---- shader compiles and links (D8, the goal's "no shader-compile hitch"): time spent in the calls that make
       a program, by phase (start: before the match; match: inside the measured window; other) ---- */
    const glt = { phase: "start", start: { n: 0, ms: 0, max: 0 }, match: { n: 0, ms: 0, max: 0 }, other: { n: 0, ms: 0, max: 0 } };
    for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) {
        if (!C) continue;
        for (const name of ["compileShader", "linkProgram", "getProgramParameter", "getShaderParameter"]) {
            const orig = C.prototype[name];
            if (typeof orig !== "function") continue;
            C.prototype[name] = function (...args) {
                const t = performance.now();
                try { return orig.apply(this, args); } finally {
                    const d = performance.now() - t, b = glt[glt.phase] || glt.other;
                    if (name === "compileShader" || name === "linkProgram") b.n++;
                    b.ms += d; if (d > b.max) b.max = d;
                }
            };
        }
    }
    /* ---- the engine's renderer start (D8): PixiJS's WebGLRenderer.init, timed where the engine file defines it ---- */
    const engine = { evalAt: null, initMs: null, initAt: null };
    try {
        let held;
        Object.defineProperty(globalThis, "HypeRivalsPixi", {
            configurable: true, enumerable: false,
            get() { return held; },
            set(v) {
                held = v; engine.evalAt = Math.round(performance.now());
                try {
                    const R = v && v.WebGLRenderer;
                    if (R && R.prototype && typeof R.prototype.init === "function" && !R.prototype.__labTimed) {
                        const init = R.prototype.init;
                        R.prototype.init = async function (...a) { const t = performance.now(); try { return await init.apply(this, a); } finally { engine.initMs = Math.round((performance.now() - t) * 10) / 10; engine.initAt = Math.round(performance.now()); } };
                        R.prototype.__labTimed = true;
                    }
                } catch (_) {}
            }
        });
    } catch (_) {}
    /* ---- long tasks, where the browser reports them ---- */
    const longTasks = [];
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) longTasks.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({ type: "longtask", buffered: true }); } catch (_) {}
    /* ---- long animation frames (Chromium 123 and later): each frame of 50 ms and over, with the scripts that ran in it.
       A long task says how long the page's thread was held and nothing of whose work it was. A long frame names its
       entry points (the frame callback, a timer, a message, a promise's answer: the function and its file), how long
       each ran and how much of that was layout it forced, and when the frame's own rendering and its style and layout
       began. Kept as numbers and short words, 2,000 frames at most. (The Android worst case thread, 13 Dec 2026: the
       A50's worst case holds 13 to 26 long tasks a window, today's board 19, and nothing a phone sent back said whose
       they were; the short link carried no count of them either.) ---- */
    const longFrames = [];
    const longFramesOn = (() => { try { return PerformanceObserver.supportedEntryTypes.includes("long-animation-frame"); } catch (_) { return false; } })();
    const lafScript = s => {
        let file = "";
        try { file = String(s.sourceURL || "").split(/[?#]/)[0].split("/").pop().slice(0, 28); } catch (_) {}
        return [String(s.invokerType || "").slice(0, 16), String(s.sourceFunctionName || s.invoker || "").slice(0, 40), file, Math.round(s.duration || 0), Math.round(s.forcedStyleAndLayoutDuration || 0)];
    };
    const lafKeep = list => { for (const e of list) { if (longFrames.length >= 2000) return;
        longFrames.push([e.startTime, e.duration, e.blockingDuration || 0, e.renderStart || 0, e.styleAndLayoutStart || 0, Array.from(e.scripts || [], lafScript)]); } };
    let lafObserver = null;
    try { if (longFramesOn) { lafObserver = new PerformanceObserver(l => lafKeep(l.getEntries())); lafObserver.observe({ type: "long-animation-frame", buffered: true }); } } catch (_) { lafObserver = null; }
    /* A window's long frames (those begun at t0 or later, of the frames kept from `from` on): how many, their sum, the
       part of it that blocked (what each of their tasks ran over 50 ms), the longest, the sum of their rendering (from
       the frame's own callbacks to its end) and of its style and layout; their entry points by their time (eight at
       most: kind, function, file, times, ms, longest, forced layout ms); and the frames one by one (twenty-four at
       most: ms from t0, ms, the place of its longest entry point in that list or -1). Null where the browser has none. */
    function longFramesIn(from, t0) {
        if (!longFramesOn) return null;
        try { if (lafObserver) lafKeep(lafObserver.takeRecords()); } catch (_) {}
        const list = longFrames.slice(from).filter(e => e[0] >= t0), by = new Map();
        let ms = 0, block = 0, max = 0, render = 0, layout = 0;
        for (const e of list) {
            const end = e[0] + e[1];
            ms += e[1]; block += e[2]; if (e[1] > max) max = e[1];
            if (e[3] > 0) render += end - e[3];
            if (e[4] > 0) layout += end - e[4];
            for (const s of e[5]) {
                const k = s[0] + "|" + s[1] + "|" + s[2];
                let a = by.get(k);
                if (!a) by.set(k, a = [s[0], s[1], s[2], 0, 0, 0, 0]);
                a[3]++; a[4] += s[3]; if (s[3] > a[5]) a[5] = s[3]; a[6] += s[4];
            }
        }
        const top = [...by.values()].sort((a, b) => b[4] - a[4]).slice(0, 8);
        const at = list.slice(0, 24).map(e => {
            let best = -1, most = 0;
            for (const s of e[5]) if (s[3] > most) { most = s[3]; best = top.findIndex(a => a[0] === s[0] && a[1] === s[1] && a[2] === s[2]); }
            return [Math.round(e[0] - t0), Math.round(e[1]), best];
        });
        return { n: list.length, ms: Math.round(ms), block: Math.round(block), max: Math.round(max), render: Math.round(render), layout: Math.round(layout), by: top, at };
    }
    /* ---- pictures still coming: the last time a resource finished ---- */
    let lastResource = performance.now();
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) lastResource = Math.max(lastResource, e.responseEnd || performance.now()); }).observe({ type: "resource", buffered: true }); } catch (_) {}
    /* ---- input to the next paint (Event Timing; Chromium only) for the touch run ---- */
    const events = [];
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (/^pointer|^touch|^click/.test(e.name)) events.push([e.name, Math.round(e.duration), Math.round(e.processingEnd - e.processingStart)]); }).observe({ type: "event", durationThreshold: 16, buffered: false }); } catch (_) {}

    /* ---- the frame probe: animation frames as this page gets them ---- */
    /* keep (the opening's probe): every frame over 34 ms with its time from the probe's start, and the first frames' times
       one by one, so the round's opening shows a single frame that uploads too much at once (Integration, 13 Dec 01:37
       UTC: the store's upload cap per turn, PR 755) */
    // Wall time through the cold opening, including the wait for the first callback. The callbacks
    // can tell us a second had too few opportunities to present, never how many flips reached a display.
    function coldWindow(ticks,start,end,firstStamp) {
        const spans=[];
        let prev=start,over=0,stalls=0,seconds=0,early=0;
        for(let i=0;i<=ticks.length;i++) {
            const t=i===ticks.length?end:ticks[i], gap=t-prev;
            if(i<ticks.length&&t<=start+2000)early++;
            if(gap>1000/30)over++;
            if(gap>100)stalls++;
            if(gap>=1000)seconds++;
            spans.push(gap);prev=t;
        }
        // For (start, start+1s] the count can fall only when another callback ages out.
        let worst=ticks.length,at=0,hi=0;
        for(let i=-1;i<ticks.length;i++){
            const left=i<0?start:ticks[i];
            if(left+1000>end)break;
            while(hi<ticks.length&&ticks[hi]<=left+1000)hi++;
            if(hi-i-1<worst){worst=hi-i-1;at=left-start;}
        }
        spans.sort((a,b)=>a-b);
        return [Math.round(end-start),ticks.length,Math.round((ticks[0]??end)-start),early,worst,Math.round(at),
                Math.round(spans[Math.ceil(spans.length*.95)-1]*10),Math.round(spans[spans.length-1]),over,stalls,seconds,Math.round(firstStamp)];
    }
    function frameProbe(keep,ticks) {
        const bins = new Uint32Array(1001);
        const slow = [], firstGaps = [], keepFirst = keep ? 600 : 0;
        let n = 0, sum = 0, last = 0, max = 0, over50 = 0, over33 = 0, skipped = 0, lagSum = 0, lagMax = 0, lagN = 0, workSum = 0, workMax = 0, workN = 0, raf = 0, on = true, seq = 0;
        /* frames in each whole second of the window (the frame rate second by second: a picture peak lets go at the
           pace of the frames, Integration 12 Dec 18:07 UTC) */
        const perSec = []; let t0 = 0;
        const ch = typeof MessageChannel === "function" ? new MessageChannel() : null;
        let pending = null;
        if (ch) ch.port1.onmessage = e => { if (!pending || e.data !== pending.seq) return; const w = performance.now() - pending.at; workSum += w; workN++; if (w > workMax) workMax = w; pending = null; };
        const tick = ts => {
            if (!on) return;
            const now = performance.now();
            if(ticks)ticks.push(now);
            if (!t0) t0 = ts;
            else { const k = Math.floor((ts - t0) / 1000); perSec[k] = (perSec[k] || 0) + 1; }
            if (last > 0) {
                const g = ts - last;
                if (g >= 1000) skipped++;
                else if (g > 0) { bins[Math.min(1000, Math.floor(g))]++; n++; sum += g; if (g > max) max = g; if (g > 50) over50++; if (g > 34) over33++;
                    if (keep) { if (g > 34 && slow.length < 150) slow.push([Math.round(ts - t0), Math.round(g)]); if (firstGaps.length < keepFirst) firstGaps.push(Math.round(g * 10) / 10); } }
            }
            last = ts;
            const lag = now - ts; if (lag >= 0 && lag < 1000) { lagSum += lag; lagN++; if (lag > lagMax) lagMax = lag; }
            if (ch) { pending = { seq: ++seq, at: now }; ch.port2.postMessage(seq); }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        /* (the last second is cut short by the stop, so only the whole ones count) */
        const whole = () => { const a = Array.from(perSec, v => v | 0); return a.slice(0, Math.max(0, Math.floor((last - t0) / 1000))); };
        const pct = q => { const want = Math.ceil(n * q); let seen = 0; for (let i = 0; i <= 1000; i++) { seen += bins[i]; if (seen >= want) return i + 1; } return 1000; };
        return {
            stop() {
                on = false; cancelAnimationFrame(raf);
                const r1 = v => Math.round(v * 10) / 10;
                return n ? { fps: r1(n * 1000 / sum), frames: n, p50: pct(0.5), p95: pct(0.95), p99: pct(0.99), longest: Math.ceil(max), over50, over33, skipped,
                    lag: lagN ? r1(lagSum / lagN) : null, lagMax: r1(lagMax), work: workN ? r1(workSum / workN) : null, workMax: r1(workMax),
                    perSec: whole(), minSec: whole().length ? Math.min(...whole()) : null, ...(keep ? { slow, firstGaps } : {}) } : { fps: 0, frames: 0, skipped, err: "did not start" };
            }
        };
    }

    /* ---- the scripted match (live.mjs's, on a fixed cast) ---- */
    const CAST = ["rocket_rabbit", "bruno_the_bear", "beach_ball_crew", "piano_llama", "disco_panda", "ninja_lemur", "peacock_prince", "snow_cone_yeti", "strongman_otter", "hype_dragon"];
    /* the cast's highest levels, for the board of a few big acts */
    const BIG = ["ninja_lemur", "strongman_otter", "piano_llama", "peacock_prince", "bruno_the_bear", "hype_dragon"];
    const LEVEL = { rocket_rabbit: 3, bruno_the_bear: 7, beach_ball_crew: 1, piano_llama: 11, disco_panda: 5, ninja_lemur: 15, peacock_prince: 9, snow_cone_yeti: 2, strongman_otter: 13, hype_dragon: 6 };
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const waitFor = async (fn, ms, what) => { const end = performance.now() + ms; for (;;) { let v = null; try { v = fn(); } catch (_) {} if (v) return v; if (performance.now() > end) throw new Error("timed out waiting for " + what); await sleep(100); } };

    function script(cards, worst, quiet) {
        const num = Object.fromEntries(cards.map(c => [c.id, c.specNumber]));
        const performers = CAST.filter(id => num[id] != null);
        const tricks = cards.filter(c => c.type === "trick").map(c => c.id);
        let s = cfg.seed;
        const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
        const pickOf = list => list[Math.floor(rnd() * list.length)];
        let nextId = 300;
        const act = (slug, owner, stageId, t, over = {}) => ({ instanceId: nextId++, cardId: num[slug], owner, stageId, type: "performer",
            level: LEVEL[slug] || 1, remainingShowMs: 30000, printedShowMs: 30000, zoneCutRemainder: 0, shieldMs: 0,
            frozenUntilMs: 0, startledUntilMs: 0, settleAtMs: t + 1000, settled: false, entranceState: "entering", huge: false,
            sneak: false, slipReady: false, crescendoRateMilliHypePerSecond: 0, effectiveRateMilliHypePerSecond: 0,
            crescendoClockRemainingMs: 0, pulseClockRemainingMs: 0, spawnClockRemainingMs: 0, moveImmuneUntilMs: 0, ...over });
        return { num, performers, tricks, rnd, pickOf, act };
    }

    const receipts = [];
    let startMeasuring=0;
    async function playMatch(H, M, cards, opts) {
        const { worst = false, quiet = false, big = false, warmSecs = 0, onWindow = null } = opts;
        /* what the cel run adds to every snapshot: a pending Trick, a won stage */
        const extra = { pending: [], stageOverrides: null };
        const S = script(cards, worst, quiet);
        const every = quiet || big ? Infinity : worst ? 1000 : 2400, maxActs = quiet ? 4 : big ? 6 : worst ? 24 : 12;
        const trickEvery = quiet ? Infinity : big ? 3000 : worst ? 1200 : 4200, popEvery = quiet ? Infinity : big ? 2500 : worst ? 2000 : 6100, ovationEvery = worst ? 5000 : 0;
        const startT = 30000, live = [];
        if (big) {
            /* A FEW BIG ACTS (Integration, 13 Dec 01:37 UTC): the worst case for the pictures a board pins, six Huge acts of
               the cast's highest levels, one a side on every stage, entering at the opening and staying all match; Tricks
               and crowd pops make them play their cut reactions and cheers. The store's count at iPhone 3x: 6 big acts
               89.5-89.9 MiB against 14 acts 75.4 (budget 80) */
            BIG.filter(id => S.num[id] != null).slice(0, 6).forEach((slug, i) => live.push({ ...S.act(slug, i % 2 ? "blue" : "red", Math.floor(i / 2) % 3, startT,
                { huge: true, settleAtMs: startT + 1000 }), born: 0, dies: Infinity }));
            /* (the fixture's third stage is won and closed at the match's start: open it, so all six are on the board) */
            extra.stageOverrides = { 2: { isOpen: true, winner: "none", blueHypeMilli: 90000, redHypeMilli: 120000 } };
        } else if (worst) {
            for (let i = 0; i < 24; i++) live.push({ ...S.act(S.pickOf(S.performers), i % 2 ? "blue" : "red", Math.floor(i / 2) % 3, startT,
                { settled: true, entranceState: "resolved", settleAtMs: startT - 2000, huge: i % 4 === 3 }), born: 0, dies: (20 + S.rnd() * 40) * 1000 });
        } else {
            for (let i = 0; i < 4; i++) live.push({ ...S.act(S.pickOf(S.performers), i % 2 ? "blue" : "red", i % 2, startT,
                { settled: true, entranceState: "resolved", settleAtMs: startT - 2000 }), born: 0, dies: quiet ? Infinity : (8 + i * 6) * 1000 });
        }
        const bare = list => list.map(({ born, dies, ...a }) => a);
        const hand=["shove","amp_up","beach_ball_crew","rocket_rabbit"];
        const legalIntents=()=>hand.map(id=>({
            cardId:S.num[id],stageId:id==="rocket_rabbit"||id==="beach_ball_crew"?1:0,
            targetInstanceId:id==="shove"?101:id==="freeze_pop"?102:null
        }));
        const snap = t => H.emitSnapshot({ hand:[...hand],legalIntents:legalIntents(), timeMs: t == null ? Math.round(M.displayClockMs()) : t, acts: bare(live), pendingTricks: extra.pending, zones: [], energy: 10,
            ...(extra.stageOverrides ? { stageOverrides: extra.stageOverrides } : {}) });
        await H.openMatch({ hand:[...hand],legalIntents:legalIntents(), timeMs: startT, acts: bare(live), pendingTricks: [], zones: [], ...(extra.stageOverrides ? { stageOverrides: extra.stageOverrides } : {}) });
        await waitFor(() => M._parkView, 60000, "the park view");
        // Wait for the scripted opening, including copies for the initial hand. Neither
        // arm can deal new cards until the same four settled acts and the hand are ready.
        const holdAt=performance.now();
        let quietAt=null;
        await waitFor(()=>{
            const T=stageOf(M)?.textures,F=T?.frameCopies,R=F?.report(),H=M.parkHealth?.();
            if (!(H?.figures>=4 && H.drawn===H.figures && R?.made>=6 && F.holds.size>=4 &&
                   !F.busy() && !T.cur && !T.queue.length && [...F.holds].every(h=>h.ready) &&
                   performance.now()-lastResource>600)){
                quietAt=null;return false;
            }
            if(quietAt===null)quietAt=performance.now();
            return performance.now()-quietAt>600;
        },45000,"the opening performers and hand");
        hand[2]="freeze_pop";
        await snap();
        await sleep(1800);
        await waitFor(()=>{
            const T=stageOf(M)?.textures,F=T?.frameCopies;
            return F && !F.busy() && !T.cur && !T.queue.length &&
                   F.holds.size>0 && [...F.holds].every(h=>h.ready);
        },20000,"a settled hand");
        window.copyBench.setup=Math.round(performance.now()-holdAt);
        const t0 = performance.now();
        const clock = () => Math.round(M.displayClockMs());
        const trickEvents = (n, t) => {
            const out = [];
            for (let i = 0; i < n && live.length; i++) {
                const target = S.pickOf(live), caster = target.owner === "red" ? "blue" : "red", trick = S.pickOf(S.tricks);
                out.push({ type: "trick_resolved", seat: caster, cardId: S.num[trick], stageId: target.stageId, instanceId: target.instanceId, timeMs: t },
                    { type: "act_cut", seat: null, cardId: S.num[trick], stageId: target.stageId, instanceId: target.instanceId, amount: 2000, timeMs: t });
            }
            return out;
        };
        /* the warm pass: every performer of the cast enters once, two at a time, on top of what the script plays */
        const warmQueue = warmSecs > 0 ? [...S.performers] : [];
        let side = 0, lastAdd = -every, lastTrick = 0, lastPop = 0, lastOvation = 0, ovationStage = 0, lastWarm = -1e9;
        let running = true, finished = false;
        const original = H.connection.invoke.bind(H.connection);
        let invoked = null;
        H.connection.invoke = async function(method,...args){
            if(method==="PlayCard"){invoked=args[1].CommandId;return null;}
            return original(method,...args);
        };
        const old=M.onServerUpdate;
        let passes=0;
        M.onServerUpdate=function(...args){passes++;return old.apply(this,args)};
        const step = async () => {
            const el = performance.now() - t0, t = clock();
            let played = null;
            let changed = false;
            const counts=window.copyBench;
            if(counts.active){
                const ms=performance.now()-counts.at;
                const crew=ms>=400&&ms<6000||ms>=8300&&ms<14500;
                const next=crew?"beach_ball_crew":"freeze_pop";
                if(hand[2]!==next){hand[2]=next;changed=true;counts.deals++;}
            }
            for (const a of live) if (!a.settled && t >= a.settleAtMs) { a.settled = true; a.entranceState = "resolved"; changed = true; }
            const gone = live.filter(a => el >= a.dies);
            if (gone.length) {
                for (const a of gone) live.splice(live.indexOf(a), 1);
                await H.emitEvents(gone.map(a => ({ type: "act_died", seat: a.owner, cardId: a.cardId, stageId: a.stageId, instanceId: a.instanceId, timeMs: t })));
                changed = true;
            }
            if (warmQueue.length && el - lastWarm >= 700) {
                lastWarm = el;
                const slug = warmQueue.shift();
                live.push({ ...S.act(slug, warmQueue.length % 2 ? "blue" : "red", warmQueue.length % 3 === 0 ? 2 : warmQueue.length % 2, t), born: el, dies: el + 5000 });
                changed = true;
            }
            if (el < 14000 && el - lastAdd >= every && live.length < maxActs + (warmQueue.length ? 4 : 0)) {
                lastAdd = el; side ^= 1;
                live.push({ ...S.act(S.pickOf(S.performers), side ? "blue" : "red", Math.floor(S.rnd() * (worst ? 3 : 2)), t, worst && S.rnd() < 0.25 ? { huge: true } : {}),
                    born: el, dies: el + 15000 + S.rnd() * 25000 });
                if (side && !warmQueue.length) played=live[live.length-1];
                changed = true;
            }
            if (changed && played) {
                const sequence=++H.sequence,commandId="hype_phone_"+sequence;
                const pending=window.HypeRivalsMatch.playCard(M.context(),played.cardId,played.stageId,null,commandId);
                await Promise.resolve();
                if(invoked!==commandId)throw Error("play was not delivered");
                const snap=H.buildSnapshot({hand:[...hand],legalIntents:legalIntents(),timeMs:t,acts:bare(live),pendingTricks:extra.pending,zones:[],energy:10});
                const t0=performance.now(), before=passes;
                const accepted=H.connection.emit("Events",[{sequence,timeMs:t,kind:"command_accepted",seat:"blue",commandId}]);
                const placed=H.connection.emit("Snapshot",snap);
                const at=performance.now();
                const direct=H.connection.emit("CommandAccepted",{commandId,accepted:true,sequence:sequence-1});
                const [answer]=await Promise.all([pending,accepted,placed,direct]);
                if(answer?.transport!=="event"||!answer.accepted)throw Error("no event answer");
                if(glt.phase==="match")receipts.push([Math.round(performance.now()-t0),Math.round(performance.now()-at),passes-before,Math.round(t0-startMeasuring),live.length]);
                await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
            } else if (changed) await snap(t);
            if (el - lastTrick >= trickEvery && live.length) { lastTrick = el; await H.emitEvents(trickEvents(worst ? 2 : 1, t)); }
            if (ovationEvery && el - lastOvation >= ovationEvery) {
                lastOvation = el; ovationStage = (ovationStage + 1) % 3;
                await H.emitEvents([{ type: "stage_won", seat: ovationStage % 2 ? "red" : "blue", stageId: ovationStage, timeMs: t }]);
            }
            if (el - lastPop >= popEvery && live.length) {
                lastPop = el;
                const a = S.pickOf(live);
                await H.emitEvents([{ type: "crowd_pop_resolved", seat: a.owner, cardId: a.cardId, stageId: a.stageId, amount: 10000, timeMs: t }]);
            }
        };
        const loop = (async () => {
            while (running) {
                try { await step(); } catch (e) { errors.push("script " + String(e && e.message || e).slice(0, 120)); }
                await sleep(100);
            }
        })();
        return {
            live, S, extra, snap: () => snap(),
            warmDone: () => warmQueue.length === 0,
            async stop() { running = false; await loop; },
            async finale() {
                const t = clock();
                await H.emitEvents([...[0, 1, 2].map(stageId => ({ type: "stage_won", seat: stageId === 1 ? "red" : "blue", stageId, timeMs: t })), ...trickEvents(4, t)]);
                await sleep(1500);
                running = false; await loop;
                H.finalizeLiveMatch();
                await H.connection.emit("MatchEnded", H.buildSnapshot({ timeMs: 90000, isFinal: true, winner: "blue", endReason: "second_ovation", blueOvations: 2, redOvations: 0 }));
                finished = true;
            },
            finished: () => finished
        };
    }

    /* ---- reading the window ---- */
    const stageOf = M => { try { return M._parkRend?.drawn?.stage || M._parkView?.surf?.stage || null; } catch (_) { return null; } };
    const r1 = v => v == null || !Number.isFinite(+v) ? null : Math.round(v * 10) / 10;
    /* the browser's engine and its version, and on an iPhone the iOS, from the user agent (Integration, 12 Dec 17:48 UTC:
       the deck's copy path is cheap on WebKit only from Safari 17, and iOS 16 keeps today's layers). Every iPhone browser
       is WebKit, and Safari's version follows the iOS. Since iOS 26 Safari's UA freezes the OS token at 18_6 while its
       Version token stays true, so the iOS comes from Version where Safari gives it; a web view (Telegram) gives only
       the OS token, which may be that frozen 18.6 (frozen: 1), still telling iOS 16 apart */
    function engineOf() {
        try {
            const U = String(navigator.userAgent || ""), m = (re) => re.exec(U);
            const os = m(/\b(?:iPhone|iPad|iPod)\b[^)]*? OS (\d+)[_.](\d+)/), ver = m(/\bVersion\/(\d+)(?:\.(\d+))?/);
            const cr = m(/\b(?:HeadlessChrome|Chrome|Chromium)\/(\d+)/), ff = m(/\bFirefox\/(\d+)/), ios = !!os;
            const e = ios ? "webkit" : cr ? "blink" : ff ? "gecko" : /AppleWebKit/.test(U) ? "webkit" : "other";
            const v = ios ? (ver ? ver[1] + "." + (ver[2] || "0") : os[1] + "." + os[2]) : cr ? cr[1] : ff ? ff[1] : ver ? ver[1] + "." + (ver[2] || "0") : null;
            const app = ios ? (/\bCriOS\//.test(U) ? "chrome" : /\bFxiOS\//.test(U) ? "firefox" : /\bEdgiOS\//.test(U) ? "edge" : /\bSafari\//.test(U) && ver ? "safari" : "webview")
                : /\bEdgA?\//.test(U) ? "edge" : /\bSamsungBrowser\//.test(U) ? "samsung" : /; wv\)/.test(U) ? "webview" : cr ? "chrome" : ff ? "firefox" : "other";
            const fromVer = ios && ver && app === "safari", frozen = ios && !fromVer && +os[1] === 18 && +os[2] === 6;
            return { e, v, app, ios: ios ? (fromVer ? ver[1] + "." + (ver[2] || "0") : os[1] + "." + os[2]) : null, frozen: frozen ? 1 : undefined };
        } catch (_) { return null; }
    }
    /* where the Liquid Tides are drawn: on the scene (B: the view says so, #m-board carries data-pk-tides and the scene
       has its canvas.pk-tide) or by the document (A); and the floor with the effects under the performers (under) and
       over them (over): the view's fxOnScene(k), and today's floor canvas marked data-hr-held while the scene draws it */
    /* the deck of the effects over the performers (Integration, 12 Dec 17:48 UTC; names from the effects thread, 17:52):
       the view's probe().deck is {path, copies}, path 'bitmap' (Chromium), 'copy' (WebKit from Safari 17) or '' where
       the engine rule keeps that step off (iOS 16, a WebKit that would read back, Firefox: then the tides, the floor and
       the effects are the page's again, and '' is the proof the rule ran); copies since the board went up. null where
       the over switch is off, and on a build without it. With the over step on, one canvas.gpu-deck shows the air and
       the effects over the marks (pk-fig and the three pk-air are held on the GPU board already, so their
       data-hr-held tells nothing here) */
    /* WHAT A MATCH HELD (the board's picture peak since it went up: decoded frame copies, sheets, scenery and canvases;
       what the match's frame report sends as mb), from the view's probe().sheets.mem.held.most: Integration's ruling of
       12 Dec 18:07 UTC, asked by Effects for the strokes. The probe is heavy, so it is read only outside the measured
       window: at the end of the warm pass and after the measuring */
    function heldNow(M) {
        try {
            const h = typeof M._parkView?.probe === "function" ? M._parkView.probe()?.sheets?.mem?.held : null;
            if (h && Number.isFinite(h.most)) return { mb: r1(h.most / 1e6), lost: Number.isFinite(h.lost) ? h.lost : null };
        } catch (_) {}
        /* the worst case ends its match inside the window, and the match's end can put the board away before this
           reading (seen at iPhone 3x on WB, 13 Dec): the board's module keeps the last match's sample, as the frame
           report reads it (ParkBoard.matchHeld, whole MB) */
        try {
            const P = window.RR?.__test?.parkBoardNow?.(), m = P && typeof P.matchHeld === "function" ? P.matchHeld() : null;
            return m && Number.isFinite(m.mb) ? { mb: m.mb, lost: Number.isFinite(m.lost) ? m.lost : null, after: 1 } : null;
        } catch (_) { return null; }
    }
    /* (the deck's patch path, the deck thread 13 Dec 13:21 UTC: path 'patch' on WebKit, and beside copies: reads, frames
       with one strip read; patches, boxes put on the deck's canvas; patchPx, pixels read in all; stripBytes, the strip
       target held; fulls, frames that took the whole copy on the patch path; dropped, true once a fault sent the page to
       'copy' for good, its path then reading 'copy') */
    const DECK_NUMS = ["reads", "patches", "patchPx", "stripBytes", "fulls", "lates", "boxes"];
    function deckNow(v) {
        try {
            const pr = typeof v?.probe === "function" ? v.probe() : null, d = pr ? pr.deck : null;
            if (!d || typeof d !== "object") return null;
            const o = { path: typeof d.path === "string" ? d.path : null, copies: Number.isFinite(d.copies) ? d.copies : null };
            for (const k of DECK_NUMS) if (Number.isFinite(d[k])) o[k] = d[k];
            if (d.dropped != null) o.dropped = !!d.dropped;
            /* (the patch way's page-thread ms, summed: boxes and plan, strip drawn and read, the pixels' loop, the puts) */
            if (Array.isArray(d.ms)) o.ms = d.ms.slice(0, 4);
            return o;
        } catch (_) { return null; }
    }
    function tidesNow(M) {
        try {
            const b = document.querySelector("#m-board"), v = M._parkView;
            const fx = k => { try { return typeof v?.fxOnScene === "function" ? v.fxOnScene(k) === true : null; } catch (_) { return null; } };
            const r = { scene: typeof v?.tidesOnScene === "function" ? v.tidesOnScene() === true : null,
                attr: !!(b && b.hasAttribute("data-pk-tides")), canvases: b ? b.querySelectorAll("canvas.pk-tide").length : 0,
                /* over: the deck says it (a 'bitmap' or 'copy' path). The view's fxOnScene('over') answers true on the
                   store's arm without the over switch too (the store's test layers put pk-air in the scene, PR 762's
                   onScene('air')), so it is kept as overView and tells nothing alone */
                under: fx("under"), overView: fx("over"), floorHeld: document.querySelectorAll("canvas.pk-floor[data-hr-held]").length,
                deckCanvas: document.querySelectorAll("canvas.gpu-deck").length,
                deck: deckNow(v) };
            r.over = r.deck ? r.deck.path === "bitmap" || r.deck.path === "copy" || r.deck.path === "patch" : r.overView == null ? null : false;
            return r;
        } catch (_) { return null; }
    }
    /* THE 60 FPS TUNING's signs on the stage (PR 819, the next round of 14 Dec): whether the cells rule ran (isoPackOk,
       ISO_PACK's answer for this page; a folder of its own flips it), the corner grid it measured (subpixel), the lays
       round the deck's patches drawn as one mesh or a piece at a time and the meshes written (layMeshN, layCutN,
       layWriteN: counts since the stage began), and the show lights' parts the board's Surface took (showOn). A build
       without one of them reads null there (PR 808's head has none). Light: read after the window. */
    function gpuNow(M) {
        try {
            const st = stageOf(M), dr = M._parkDrawn || M._parkRend?.drawn || null, n = v => Number.isFinite(v) ? v : null;
            /* (the board's GPU Surface, as the celebrations' run reads it; the view's own handle as a second way) */
            const sf = dr && dr.surface && typeof dr.surface === "object" ? dr.surface : M._parkView?.surf || null;
            const sh = sf && sf.showOn ? Object.keys(sf.showOn).filter(k => sf.showOn[k] === true) : sf && "showOn" in sf ? [] : null;
            return { iso: st && typeof st.isoPackOk === "boolean" ? st.isoPackOk : null, cells: st && typeof st.isoCellsOk === "boolean" ? st.isoCellsOk : null,
                sub: st ? n(st.subpixel) : null, mesh: st ? n(st.layMeshN) : null, cut: st ? n(st.layCutN) : null, write: st ? n(st.layWriteN) : null,
                show: sh, told: sf && "showTold" in sf ? !!sf.showTold : null };
        } catch (_) { return null; }
    }
    function heapMb() { try { const m = performance.memory; return m ? r1(m.usedJSHeapSize / 1048576) : null; } catch (_) { return null; } }
    function steps() {
        try { const P = window.RR?.__test?.parkBoardNow?.(); return P ? { pace: P.paceNow?.(), pics: P.picAllowance?.(), cap: P.frameCap?.() } : null; } catch (_) { return null; }
    }
    function texReport(M) {
        const st = stageOf(M);
        try {
            const t = st?.textures?.report?.();
            if (!t) return null;
            const mb = v => v == null ? null : r1(v / 1048576);
            return { mb: mb(t.total), peakMb: mb(t.peak), budgetMb: mb(t.budget), bytesMb: mb(t.bytes), targetsMb: mb(t.targets), otherMb: mb(t.other),
                standMb: mb(t.standBytes), copies: t.copies, files: t.files, pics: t.pics, texSet: t.texSet, astc: t.astc, thread: t.thread, cacheOnly: t.cacheOnly,
                evicted: t.evicted ?? t.evictions ?? null, overMb: mb(t.overBytes ?? null), slowWebp: t.slowWebp ?? null, uploads: t.uploads ?? null,
                longestUploadMs: t.longestMs ?? null, failed: t.failed ?? null, pagesUp: t.pagesUp ?? null, pageMisses: t.pageMisses ?? null,
                pageMissWhy: t.pageMissWhy || "", standIns: t.standIns ?? null, standDraws: t.standDraws ?? null };
        } catch (_) { return null; }
    }
    // Fixed input sequence, sent straight to the same handlers as touch. It measures
    // handler work. The screen, digitizer and browser dispatch path are not measured.
    // All tests open on the original clock. Check only settled acts on the existing 200 ms timer.
    // A tile marked 1 has actually drawn a bitmap. Its owner can now be flying on the effects layer.
    let readPictures = null;
    function watchPictures(M, secs) {
        const waiting = new Map(), lifts = [0, 0, 0], previews = [];
        let n = 0, peak = 0, last = 0, shown = 0, missing = 0, longest = 0, failed = 0, errors = 0;
        const sample = () => {
            try {
                const acts = M.m?.acts, by = M._parkGeo?.by, view = M._parkView;
                if (!by || !view || !Array.isArray(acts)) return;
                const t = performance.now();
                n++; last = 0; shown = 0; missing = 0;
                for (const a of acts) {
                    const id = String(a.uid);
                    if (a.entering || a.dying || a.pending || M._rivalUnseen?.has(id) || M.m.stages?.[a.stageIdx]?.closed) continue;
                    const tile = by[id]?.tile, mark = tile?.getAttribute("data-pk-fig");
                    last++;
                    if (mark === "0") failed++;
                    if (mark === "1") { shown++; continue; }
                    // A loaded picture held for an entrance or a carry is not a missing file.
                    if (tile && view.drawable(id) && (view.inEntrance(id) || view.unshown(id))) continue;
                    missing++;
                    const prior = waiting.get(id), since = prior?.n === n - 1 ? prior.since : t;
                    waiting.set(id, { n, since });
                    longest = Math.max(longest, t - since);
                }
                peak = Math.max(peak, shown);
            } catch (_) { errors++; }
        };
        readPictures = sample;
        return {
            lift(i) {
                if (!i) previews.push(0);
                if (M.drag?.clone?.hasAttribute("data-pk-drag")) {
                    lifts[i]++;
                    previews[previews.length - 1] |= 1 << i;
                }
            },
            previews,
            finish(rows) {
                readPictures = null; last = 0; sample();
                let expected = 0;
                while (expected < (secs > 3 ? 10 : 1) && 880 + 2050 * expected <= secs * 1000 - 750) expected++;
                const valid = rows.filter(r => r[3] && r[1] >= 0).length;
                const ok = n > 1 && peak > 0 && last > 0 && !errors && !failed && longest < 2000 && !lateFaults.n
                    && expected > 0 && rows.length === expected && valid === expected && lifts[2] === expected;
                return [+ok, n, peak, last, shown, missing, Math.round(longest), failed, errors, lateFaults.n,
                    expected, rows.length, valid, ...lifts];
            }
        };
    }
    async function sampleLifts(M, secs, start, rows, watch) {
        const count=secs>3 ? 10 : 1;
        const waitUntil=async t=>{const left=t-performance.now();if(left>0)await sleep(left)};
        for(let k=0;k<count;k++){
            const due=start+880+k*2050;
            await waitUntil(due);
            if(performance.now()>start+secs*1000-750)break;
            const wantCrew=k===2||k===6;
            const chosen=wantCrew?"beach_ball_crew":"rocket_rabbit";
            const i=M.m?.handYou?.findIndex(c=>c&&c.id===chosen);
            const slot=document.querySelector('[data-m="hand:'+i+'"]');
            const target=document.getElementById('st1-box');
            if(!slot || !target || M.drag || M.sel!=null || M.aimKind(M.m.handYou[i])!=='stage')continue;
            const r=slot.getBoundingClientRect(),stage=target.getBoundingClientRect();
            const x=r.left+r.width/2,y=r.top+r.height/2,tx=stage.left+stage.width/2,ty=stage.top+stage.height/2;
            const event=(cx,cy)=>({target:slot,pointerId:731,pointerType:'touch',button:0,buttons:1,clientX:cx,clientY:cy,preventDefault(){}});
            try{
                M.onPointerDown(event(x,y));
                if(!M.drag)continue;
                await sleep(55);
                const first=k%2===0?event(x,y-16):event(tx,ty);
                let n=0;
                const sync=M.sync;
                M.sync=function(...args){n++;return sync.apply(this,args)};
                const at=performance.now();
                try {M.onPointerMove(first);}finally{M.sync=sync;}
                const ms=performance.now()-at;
                const valid=!!(M.drag?.moved && M.drag?.clone?.isConnected && M.sel===i && M._selId===chosen && slot.getAttribute("aria-pressed")==="true");
                const row=[Math.round(ms*10),-1,n,valid?1:0, Math.round(at-start)];
                rows.push(row); if(wantCrew&&valid)window.copyBench.crew++; watch.lift(0);
                requestAnimationFrame(()=>{row[1]=Math.round(performance.now()-at);});
                await sleep(120); watch.lift(1);
                M.onPointerMove(event(tx+3,ty));
                await sleep(170); watch.lift(2);
            } finally {M.onPointerCancel(event(tx,ty));}
            if(M.drag || M.sel!=null || document.getElementById("m-draglabel"))throw Error("Card still held");
        }
    }

    async function measure(M, secs) {
        const lifts=[], watch=watchPictures(M,secs);
        const st = stageOf(M);
        glt.phase = "match";
        const gl0 = { ...glt.match };
        const lt0 = longTasks.length, lf0 = longFrames.length;
        try { M._frameTimes = null; } catch (_) {}
        try { if (st && M._parkRend) M._parkRend.mark = st.mark(); } catch (_) {}
        const lost0 = st ? st.stats?.lost || 0 : 0;
        const ticks=[],probe = frameProbe(false,ticks);let firstStamp=-1;
        const gaps=[];
        let slowest=Infinity,atWorst=0,stamps=0,late=0,miss30=0,early=0,earlyLate=0;
        const note=M.noteFrameTime;
        M.noteFrameTime=function(ts){
            const prev=this._frameTimes?.last,f=note.call(this,ts);
            if (f && prev && ts>prev) {
                if(!stamps)firstStamp=ts-startMeasuring;
                stamps++;
                if(ts-prev>1000/30)late++;
                // Estimated missed 30 Hz intervals. The browser does not report physical display flips.
                miss30+=Math.max(0,Math.round((ts-prev)*.03)-1);
                if(ts-startMeasuring<=2000){ early++;if(ts-prev>1000/30)earlyLate++; }
                if(ts-prev>100 && gaps.length<40)gaps.push([Math.round(ts-startMeasuring),Math.round(ts-prev)]);
                if(f.worst<slowest){slowest=f.worst;atWorst=Math.round(ts-startMeasuring);}
            }
            return f;
        };
        const u=window.piecesBench;
        const tStart = startMeasuring = performance.now();
        u.start=tStart;const initialRenders=st?.renders??0;const C=window.copyBench;C.at=tStart;C.active=true;C.skips=0;C.deals=0;C.crew=0;
        await Promise.all([sleep(secs * 1000),sampleLifts(M,secs,tStart,lifts,watch)]);
        M.noteFrameTime=note;
        const end=performance.now();
        const frames = probe.stop();
        const elapsed=coldWindow(ticks,tStart,end,firstStamp);
        const readiness=watch.finish(lifts);
        glt.phase = "other";
        const id = M.parkMatchId?.();
        let game = null, drawn = null;
        try { game = M.frameRateOf(id); } catch (_) {}
        try { drawn = M.parkRenderer(id); } catch (_) {}
        const lt = longTasks.slice(lt0).filter(([s]) => s >= tStart);
        const trend=[atWorst,stamps,late,frames.perSec,gaps,receipts.slice(0,20).map(r=>[r[3],r[0]])];
        const tenths=z=>Math.round(z*10);
        const timing=[u.mode,u.turns,u.first===null?null:Math.round(u.first-tStart),u.last?Math.round(u.last-tStart):null,
            tenths(u.peak),tenths(u.total),u.colours,u.peakColours,u.sheets,
            u.cold,tenths(u.coldMs),tenths(u.coldMax),u.live,tenths(u.liveMs),tenths(u.liveMax),u.resumed,
            miss30,frames.skipped,early,earlyLate,u.windowTurns,tenths(u.windowPeak),st?st.renders-initialRenders:null];
        C.active=false;
        const copies=[C.mode,C.skips,C.n,tenths(C.ms),tenths(C.peak),C.slow,C.turns,C.stale,C.shared,C.deals,C.crew,C.setup];
        return { elapsed,previews:watch.previews,readiness,lifts,trend,timing,copies,
            frames, game, drawn: drawn ? { rend: drawn.rend, why: drawn.why, scale: drawn.scale, step: drawn.step, texMb: drawn.texMb, texSet: drawn.texSet,
                draws: drawn.draws, binds: drawn.binds, targets: drawn.targets, overdraw: drawn.overdraw, p99Ms: drawn.p99Ms, longestMs: drawn.longestMs,
                lost: drawn.lost, restored: drawn.restored, skipped: drawn.skipped, fallback: drawn.fallback, faults: drawn.faults, warnings: drawn.warnings } : null,
            tex: texReport(M), steps: steps(), heapMb: heapMb(),
            compiles: { n: glt.match.n - gl0.n, ms: r1(glt.match.ms - gl0.ms), max: r1(glt.match.max) },
            /* (at: the first twenty-four, ms from the window's start and ms) */
            longTasks: { n: lt.length, ms: lt.reduce((a, [, d]) => a + d, 0), max: lt.reduce((a, [, d]) => Math.max(a, d), 0), at: lt.slice(0, 24).map(([s, d]) => [Math.round(s - tStart), d]) },
            longFrames: longFramesIn(lf0, tStart),
            lostInWindow: st ? (st.stats?.lost || 0) - lost0 : 0,
            tides: tidesNow(M), gpu: gpuNow(M)
        };
    }

    /* ---- the runs ---- */
    function overlay(html) {
        let el = document.getElementById("lab-overlay");
        if (!el) {
            el = document.createElement("div"); el.id = "lab-overlay";
            el.style.cssText = "position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:2147483000;background:rgba(10,10,14,.92);color:#fff;font:15px/1.35 system-ui,sans-serif;border-radius:14px;padding:12px;box-shadow:0 4px 18px #0008";
            document.body.appendChild(el);
        }
        el.innerHTML = html; el.style.display = html ? "block" : "none";
        return el;
    }
    function badge(text) {
        let el = document.getElementById("lab-badge");
        if (!el) { el = document.createElement("div"); el.id = "lab-badge"; el.style.cssText = "position:fixed;left:50%;top:calc(4px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147483000;background:#000a;color:#fff;font:12px system-ui,sans-serif;padding:3px 8px;border-radius:8px;pointer-events:none"; document.body.appendChild(el); }
        el.textContent = text; el.style.display = text ? "block" : "none";
    }

    /* The page's frames for ms from now: the longest gap between two frames (from now to the first frame, and from the
       last one to the window's end, count too), how many frames, the first frame's wait. The picture store's ask of
       12 Dec 18:19 UTC: the context-loss suite's case A waits up to 4 s for the board's frames to go on after a loss
       (the cloud's one-thread GPU process holds the page's frames 0.1-0.7 s at 3x), and the phone's own gap is the
       number its bound tightens to; the suite prints the same three numbers. */
    function framesFor(ms) {
        return new Promise(res => {
            const t0 = performance.now(), end = t0 + ms;
            let last = t0, max = 0, n = 0, first = null, done = false;
            const fin = () => { if (done) return; done = true; const tail = Math.min(performance.now(), end) - last; if (tail > max) max = tail;
                res({ maxGap: r1(max), frames: n, windowMs: ms, firstMs: first }); };
            const tick = () => {
                if (done) return;
                const now = performance.now();
                if (now > end) { fin(); return; }
                const g = now - last; if (g > max) max = g; last = now; n++; if (first == null) first = r1(now - t0);
                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            setTimeout(fin, ms + 50);
        });
    }
    async function lossRun(M) {
        const st = stageOf(M);
        const gl = st && (st.gl || st.renderer?.gl);
        const ext = gl && gl.getExtension("WEBGL_lose_context");
        if (!ext) return { err: "no WEBGL_lose_context" };
        const before = texReport(M);
        const lost0 = st.stats?.lost || 0, rest0 = st.stats?.restored || 0, r0 = st.stats?.renders || 0;
        /* the 2 s from the moment the stage hears the loss (its canvas's webglcontextlost, the event the stage listens
           to), and the 2 s from the moment the context is back (webglcontextrestored); the context stays lost through the
           first window, so the two never overlap */
        const cv = gl.canvas;
        const heard = (type, ms) => new Promise(res => {
            const t = performance.now(); let got = false;
            try { cv.addEventListener(type, () => { if (got) return; got = true; const at = performance.now(); framesFor(2000).then(w => res({ ...w, heardMs: r1(at - t) })); }, { once: true }); } catch (_) {}
            setTimeout(() => { if (!got) { got = true; res(null); } }, ms);
        });
        /* the stage waits 3 s for a lost context before it falls to today's canvases (case B's); this step reads a
           restore, so it holds that wait longer as the suite's case A does (the module's own knob), and gives it back */
        const wait0 = st.waitLostMs;
        if (typeof wait0 === "number") st.waitLostMs = 30000;
        const lostWin = heard("webglcontextlost", 5000);
        const tLose = performance.now();
        ext.loseContext();
        const lostGap = await lostWin;
        await sleep(200);
        const backWin = heard("webglcontextrestored", 15000);
        const tRestore = performance.now();
        ext.restoreContext();
        let back = null;
        try { await waitFor(() => (st.stats?.restored || 0) > rest0 && !st.lost, 15000, "restore"); back = r1(performance.now() - tRestore); } catch (_) {}
        let firstRender = null;
        try { const r1n = st.stats?.renders || 0; await waitFor(() => (st.stats?.renders || 0) > r1n, 5000, "a render"); firstRender = r1(performance.now() - tRestore); } catch (_) {}
        const backGap = await backWin;
        if (typeof wait0 === "number") st.waitLostMs = wait0;
        await sleep(1000);
        const after = texReport(M);
        let drawn = null; try { drawn = M.parkRenderer(M.parkMatchId?.()); } catch (_) {}
        return { lostGap, backGap, lostForMs: r1(tRestore - tLose), lost: (st.stats?.lost || 0) - lost0, restored: (st.stats?.restored || 0) - rest0, restoreMs: back, firstRenderMs: firstRender, rendersAfter: (st.stats?.renders || 0) - r0,
            picsBefore: before?.pics ?? null, picsAfter: after?.pics ?? null, mbBefore: before?.mb ?? null, mbAfter: after?.mb ?? null, rend: drawn?.rend, why: drawn?.why, fallback: st.fallen || false };
    }

    async function scaleRun(M) {
        const st = stageOf(M);
        if (!st || typeof st._scaleTo !== "function") return { err: "no stage scale" };
        const scales = [0.95, 0.9, 0.85, 0.75];
        const trials = [];
        let s = (cfg.seed * 2654435761) >>> 0 || 7;
        const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
        for (const v of scales) for (let k = 0; k < 2; k++) trials.push({ v, aIsFull: rnd() < 0.5 });
        for (let i = trials.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [trials[i], trials[j]] = [trials[j], trials[i]]; }
        const out = [];
        for (let i = 0; i < trials.length; i++) {
            const tr = trials[i], A = tr.aIsFull ? 1 : tr.v, B = tr.aIsFull ? tr.v : 1;
            let showing = "A"; st._scaleTo(A);
            const answer = await new Promise(res => {
                const el = overlay(`<div style="font-weight:600;margin-bottom:6px">Sharpness check ${i + 1} of ${trials.length}</div>
<div style="margin-bottom:8px;color:#ccd">The board is shown two ways, A and B. Tap A and B as often as you like to switch, and look at the performers and the scenery. Then say which looks sharper.</div>
<div style="display:flex;gap:8px;margin-bottom:8px"><button data-v="A" style="flex:1;min-height:46px;border-radius:10px;border:2px solid #ff8a3d;background:#ff8a3d;color:#000;font:600 17px system-ui">Showing A</button><button data-v="B" style="flex:1;min-height:46px;border-radius:10px;border:2px solid #ff8a3d;background:transparent;color:#fff;font:600 17px system-ui">Show B</button></div>
<div style="display:flex;gap:6px"><button data-a="A" style="flex:1;min-height:44px;border-radius:10px;border:0;background:#fff;color:#000;font:600 15px system-ui">A is sharper</button><button data-a="=" style="flex:1;min-height:44px;border-radius:10px;border:0;background:#555;color:#fff;font:600 15px system-ui">Can't tell</button><button data-a="B" style="flex:1;min-height:44px;border-radius:10px;border:0;background:#fff;color:#000;font:600 15px system-ui">B is sharper</button></div>`);
                const [bA, bB] = el.querySelectorAll("button[data-v]");
                let toggles = 0;
                const paint = () => { bA.textContent = showing === "A" ? "Showing A" : "Show A"; bB.textContent = showing === "B" ? "Showing B" : "Show B"; bA.style.background = showing === "A" ? "#ff8a3d" : "transparent"; bA.style.color = showing === "A" ? "#000" : "#fff"; bB.style.background = showing === "B" ? "#ff8a3d" : "transparent"; bB.style.color = showing === "B" ? "#000" : "#fff"; };
                el.querySelectorAll("button[data-v]").forEach(b => b.onclick = () => { if (showing !== b.dataset.v) { showing = b.dataset.v; toggles++; st._scaleTo(showing === "A" ? A : B); paint(); } });
                const t = performance.now();
                el.querySelectorAll("button[data-a]").forEach(b => b.onclick = () => res({ a: b.dataset.a, toggles, ms: Math.round(performance.now() - t) }));
                /* (the lab's own driver, when no one is there to answer) */
                if (Q.get("auto") === "1") setTimeout(() => res({ a: "=", toggles: 0, ms: 0, auto: true }), 600);
            });
            const fullIs = tr.aIsFull ? "A" : "B";
            out.push({ scale: tr.v, pick: answer.a === "=" ? "same" : answer.a === fullIs ? "full" : "lower", toggles: answer.toggles, ms: answer.ms });
            overlay("");
            st._scaleTo(1);
            await sleep(400);
        }
        const by = {};
        for (const o of out) { const k = Math.round(o.scale * 100); (by[k] = by[k] || { full: 0, same: 0, lower: 0 })[o.pick]++; }
        return { trials: out, by };
    }

    async function touchRun(M, secs) {
        events.length = 0;
        const probe = frameProbe();
        let left = secs;
        overlay(`<div style="font-weight:600">Your turn: drag cards</div><div id="lab-touch" style="color:#ccd">For ${secs} seconds, drag cards from your hand onto the board, one after another, as in a match.</div>`);
        while (left > 0) { await sleep(1000); left--; const el = document.getElementById("lab-touch"); if (el) el.textContent = `Keep dragging cards onto the board: ${left} s left.`; }
        overlay("");
        const frames = probe.stop();
        const d = events.map(e => e[1]).sort((a, b) => a - b), q = p => d.length ? d[Math.min(d.length - 1, Math.floor(p * d.length))] : null;
        return { frames, events: d.length, p50: q(0.5), p95: q(0.95), max: d.length ? d[d.length - 1] : null, api: "PerformanceEventTiming" in window, note: "time to the next paint, rounded to 8 ms by the browser" };
    }

    async function longRun(H, M, cards) {
        /* the 30-minute run: busy matches in a row, each played `play` seconds, its end, the result, Home */
        let wake = null;
        try { wake = await navigator.wakeLock?.request("screen"); } catch (_) { wake = null; }
        const until = performance.now() + cfg.minutes * 60000;
        const matches = [];
        let battery = null;
        try { battery = await navigator.getBattery?.(); } catch (_) { battery = null; }
        const b0 = battery ? Math.round(battery.level * 100) : null;
        while (performance.now() < until) {
            const n = matches.length + 1;
            badge(`30-minute run: match ${n}, ${Math.max(0, Math.round((until - performance.now()) / 60000))} min left`);
            if (M.parkGl && cfg.arm === "gpu") { try { await waitFor(() => M.parkGl() !== "pending", 60000, "the stage"); } catch (_) {} }
            const play = await playMatch(H, M, cards, { worst: false });
            await sleep(6000);
            const win = await measure(M, Math.max(10, Math.min(cfg.play, (until - performance.now()) / 1000 - 15)));
            await play.finale();
            try { await waitFor(() => M.m?.phase === "result", 60000, "the result"); } catch (_) {}
            await sleep(6000);
            try { window.RR.App.go("home"); await waitFor(() => window.RR.App.route === "home", 30000, "Home"); } catch (_) {}
            await sleep(3000);
            if (wake && wake.released) { try { wake = await navigator.wakeLock.request("screen"); } catch (_) {} }
            matches.push({ n, at: Math.round((performance.now() - T0) / 1000), fps: win.frames.fps, p95: win.frames.p95, p99: win.frames.p99, longest: win.frames.longest, over50: win.frames.over50,
                texMb: win.drawn?.texMb ?? null, mb: win.tex?.mb ?? null, heapMb: heapMb(), battery: battery ? Math.round(battery.level * 100) : null, charging: battery ? battery.charging : null,
                rend: win.drawn?.rend ?? null, lost: win.drawn?.lost ?? null });
            save({ partial: true, matches });
        }
        badge("");
        return { matches, minutes: cfg.minutes, wakeLock: !!wake, battery0: b0, battery1: battery ? Math.round(battery.level * 100) : null };
    }

    /* The celebrations' run (owner, 12 Dec: knockout and win confetti "if there's no performance loss"; Integration: judged
       in this round, with against without, A-B-B-A). On the busy match as it plays: five knockouts by your Shove of a
       rival's act, one every 3 s from 1 s (test-park-effects koPunch's events: the act, then the Shove pending 0.7 s, then
       trick_resolved, act_cut, crowd_pop, act_died and a snapshot without it), then one Ovation of yours at 15 s (stage_won
       and the stage closed). Every animation frame is kept, and read per window (a knockout: its act_died to +1.5 s; the
       Ovation: +0.4 s to +5.2 s) and over the gaps between them. */
    async function celRun(H, M, play) {
        const st = stageOf(M), drawn = M._parkDrawn || M._parkRend?.drawn || null, fx = M._parkFxView;
        const clock = () => Math.round(M.displayClockMs());
        const report = () => { try { return drawn?.stage?.celebrations?.() ?? st?.celebrations?.() ?? null; } catch (_) { return null; } };
        const on = drawn?.surface?.celebrations === true;
        const c0 = (() => { try { return fx.stats().clock; } catch (_) { return 0; } })();
        const start = report();
        /* the deck's passes behind each window's frame rate (the knockout thread, 13 Dec 14:02 UTC: with everything on the
           confetti and the flash ask the lower pass every frame of their window): stage.deckInfo()'s lows and copies,
           read at each window's start and end and summed by kind */
        const deckAt = () => { try { const d = st && typeof st.deckInfo === "function" ? st.deckInfo() : null; return d ? { lows: Number(d.lows) || 0, copies: Number(d.copies) || 0 } : null; } catch (_) { return null; } };
        const deckWin = { ko: { lows: 0, copies: 0, n: 0 }, ovation: { lows: 0, copies: 0, n: 0 } };
        const deckSpan = (kind, ms) => { const a = deckAt(); if (a) setTimeout(() => { const b = deckAt(); if (!b) return; const w = deckWin[kind]; w.lows += b.lows - a.lows; w.copies += b.copies - a.copies; w.n++; }, ms); };
        try { M._frameTimes = null; } catch (_) {}
        try { if (st && M._parkRend) M._parkRend.mark = st.mark(); } catch (_) {}
        glt.phase = "match";
        const gl0 = { ...glt.match };
        const stamps = [];
        let recording = true;
        const tick = ts => { stamps.push(ts); if (recording) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
        const T = performance.now() + 250;
        const at = ms => sleep(Math.max(0, T + ms - performance.now()));
        const windows = [];
        for (let k = 0; k < 5; k++) {
            const koAt = 1000 + 3000 * k, stage = k % 2;
            await at(koAt - 1200);
            const now = clock();
            const target = { ...play.S.act("bruno_the_bear", "red", stage, now, { remainingShowMs: 3000, settled: true, entranceState: "resolved", settleAtMs: now - 5000 }),
                instanceId: 9100 + k, born: 0, dies: Infinity };
            play.live.push(target); await play.snap();
            await at(koAt - 800);
            play.extra.pending = [{ playSequence: 95 + k, dueAtMs: clock() + 700, seat: "blue", stageId: stage, cardId: "shove", level: 7, targetInstanceId: target.instanceId }];
            await play.snap();
            await at(koAt);
            const t = clock(), w0 = performance.now();
            await H.emitEvents([
                { type: "trick_resolved", seat: "blue", cardId: "shove", stageId: stage, instanceId: target.instanceId, timeMs: t },
                { type: "act_cut", seat: null, cardId: "shove", stageId: stage, instanceId: target.instanceId, amount: 3000, detail: "requested=4000;absorbed=0", timeMs: t },
                { type: "crowd_pop_resolved", seat: "blue", cardId: "shove", stageId: stage, amount: 8000, detail: "effect", timeMs: t },
                { type: "act_died", seat: "red", cardId: "bruno_the_bear", stageId: stage, instanceId: target.instanceId, timeMs: t }]);
            const i = play.live.indexOf(target); if (i >= 0) play.live.splice(i, 1);
            play.extra.pending = [];
            await play.snap();
            windows.push({ name: "ko" + (k + 1), a: w0, b: w0 + 1500 });
            deckSpan("ko", 1500);
        }
        await at(15000);
        const tw = clock(), o0 = performance.now();
        await H.emitEvents([{ type: "stage_won", seat: "blue", stageId: 2, timeMs: tw }]);
        play.extra.stageOverrides = { 2: { isOpen: false, winner: "blue", blueHypeMilli: 270000 } };
        await play.snap();
        windows.push({ name: "ovation", a: o0 + 400, b: o0 + 5200 });
        setTimeout(() => deckSpan("ovation", 4800), Math.max(0, o0 + 400 - performance.now()));
        await at(15000 + 5700);
        recording = false;
        const end = performance.now();
        glt.phase = "other";
        /* every frame interval goes to the window its frame ends in, or to the gaps */
        const read = list => {
            if (!list.length) return { frames: 0 };
            const d = list.slice().sort((x, y) => x - y), sum = list.reduce((x, y) => x + y, 0), q = p => Math.ceil(d[Math.min(d.length - 1, Math.ceil(d.length * p) - 1)]);
            return { frames: list.length, fps: r1(list.length * 1000 / sum), p95: q(0.95), p99: q(0.99), longest: Math.ceil(d[d.length - 1]),
                over33: list.filter(x => x > 33.4).length, over50: list.filter(x => x > 50).length };
        };
        const per = Object.fromEntries(windows.map(w => [w.name, []])), gaps = [];
        let skipped = 0;
        for (let i = 1; i < stamps.length; i++) {
            const g = stamps[i] - stamps[i - 1], t = stamps[i];
            if (g >= 1000) { skipped++; continue; }
            if (t < T) continue;
            const w = windows.find(x => t >= x.a && t < x.b);
            if (w) per[w.name].push(g); else if (t < end) gaps.push(g);
        }
        const koAll = windows.filter(w => w.name.startsWith("ko")).flatMap(w => per[w.name]);
        let played = [];
        try { played = (fx.stats().celebrated || []).filter(q => q.t >= c0 - 0.01).map(q => q.kind); } catch (_) {}
        let drawnNow = null; try { drawnNow = M.parkRenderer(M.parkMatchId?.()); } catch (_) {}
        return { on, has: typeof drawn?.surface?.celebrate === "function", played, start, end: report(), ko: read(koAll), ovation: read(per.ovation), gaps: read(gaps),
            each: Object.fromEntries(windows.map(w => [w.name, read(per[w.name])])), skipped, deck: deckWin.ko.n || deckWin.ovation.n ? deckWin : null,
            texMb: drawnNow?.texMb ?? null, tex: texReport(M), rend: drawnNow?.rend ?? null, why: drawnNow?.why ?? null,
            compiles: { n: glt.match.n - gl0.n, ms: r1(glt.match.ms - gl0.ms), max: r1(glt.match.max) } };
    }

    function save(extra) {
        const r = readRound();
        r.live = { run: runIndex, at: Date.now(), ...extra };
        writeRound(r);
    }
    function finish(result) {
        clearInterval(hookTimer);
        if (result && typeof result === "object" && result.vis == null) result.vis = visNow();
        if (result && typeof result === "object" && faultLog.length) result.faultLog = faultLog.slice(0, 16);
        if (result && typeof result === "object" && lateFaults.n) result.lateFaults = lateFaults.n;
        if (result && typeof result === "object") { const mf = manifestFails(); if (mf.length) result.manifestFails = mf; }
        window.__lab.result = result; window.__lab.done = true;
        const r = readRound();
        r.results = Array.isArray(r.results) ? r.results : [];
        if (runIndex >= 0 && result && typeof result === "object" && r.retried && r.retried[runIndex]) result.retried = 1;
        if (runIndex >= 0) r.results[runIndex] = result; else r.results.push(result);
        delete r.live;
        /* (the round page times the way back: a hop that took long is in the link) */
        if (runIndex >= 0) r.hop = { run: runIndex, at: Date.now() };
        writeRound(r);
        badge("");
        if (cfg.ret) {
            setTimeout(() => leaveTo(cfg.ret), 300);
            /* if this page is still here 10 s on, a button to tap (the A50's stall, 13 Dec) */
            setTimeout(() => {
                const el = overlay(`<div style="font-weight:600;margin-bottom:6px">This test match is done</div><div style="margin-bottom:10px;color:#ccd">Tap Next to go on to the next step.</div><button style="width:100%;min-height:48px;border-radius:12px;border:0;background:#ff8a3d;color:#000;font:600 17px system-ui">Next</button>`);
                const b = el && el.querySelector("button"); if (b) b.onclick = () => leaveTo(cfg.ret, true);
            }, 10000);
        }
    }

    async function main() {
        const step = cfg.label === "W" ? "Warm-up" : (cfg.label || "Match");
        let where = "Loading game";
        const progress = word => {
            where = word;
            badge(step + " · " + word + "…");
        };
        progress("Loading game");
        const pending = setInterval(() => {
            if (window.__lab.done || window.RR?.Match?._parkView) { clearInterval(pending); return; }
            badge(step + " · " + where + " · " + Math.round((performance.now() - T0) / 1000) + " s");
        }, 2000);
        const H = await waitFor(() => window.__harness && (window.__harness.ready === true || window.__harness.bootError) && window.__harness, 120000, "the game to start");
        progress("Loading cards");
        if (H.bootError) throw new Error("the game did not start: " + JSON.stringify(H.bootError).slice(0, 200));
        const bootMs = Math.round(performance.now() - T0);
        const M = window.RR.Match;
        const cards = (() => { try { const d = JSON.parse(document.getElementById("cards-v2")?.textContent || "null"); if (d) return Array.isArray(d) ? d : d.cards; } catch (_) {} return null; })()
            || await fetch("/img/rivals/v2/cards.hype.v2.json").then(r => r.json()).then(d => Array.isArray(d) ? d : d.cards);
        if (cfg.kind === "rm") {
            const s = window.RR.Store.get(); s.settings.reduceMotion = true; window.RR.Store.save(); document.getElementById("app")?.classList.add("rm");
        }
        /* the stage answers before the match, as the game's own wait in the fixture (a match that starts while the stage
           starts is drawn on today's canvases, why 'late') */
        let stageMs = null;
        progress("Preparing graphics");
        if (cfg.arm === "gpu") {
            try { await waitFor(() => typeof M.parkGl !== "function" || M.parkGl() !== "pending", 90000, "the GPU stage"); } catch (e) { errors.push(String(e.message)); }
            stageMs = Math.round(performance.now() - T0);
        }
        glt.phase = "other";
        const startGl = { n: glt.start.n, ms: r1(glt.start.ms), max: r1(glt.start.max) };
        progress("Starting board");
        /* (which service worker answered this page's files: a second build's folder has its own, ctl) */
        let ctl = null;
        try { ctl = navigator.serviceWorker && navigator.serviceWorker.controller ? new URL(navigator.serviceWorker.controller.scriptURL).pathname : ""; } catch (_) { ctl = null; }
        const result = { v: 1, kind: cfg.kind, arm: cfg.arm, store: cfg.store ? 1 : 0, label: cfg.label, env: engineOf(), ctl, bootMs, stageMs, engine: { ...engine }, startGl,
            dpr: devicePixelRatio, vw: innerWidth, vh: innerHeight };
        if (cfg.kind === "long") {
            result.long = await longRun(H, M, cards);
        } else {
            /* the frames of the opening and the warm pass too, from before the match opens: the cast's pictures are
               uploaded and cut then, and the peak is often there (a big board has no warm pass: its opening is all of it) */
            const warmProbe = frameProbe(true);
            const play = await playMatch(H, M, cards, { worst: cfg.kind === "worst", big: cfg.kind === "big", quiet: cfg.kind === "scale" || cfg.kind === "touch",
                warmSecs: cfg.kind === "scale" || cfg.kind === "touch" || cfg.kind === "big" ? 0 : cfg.warm });
            clearInterval(pending);
            badge(step + " · Loading performers");
            try { await waitFor(() => play.warmDone(), (cfg.warm + 20) * 1000, "the cast"); } catch (_) {}
            const quietSince = () => performance.now() - lastResource >= 1500;
            const tw = performance.now();
            try { if (cfg.warm > 0) await waitFor(quietSince, 25000, "the pictures"); } catch (_) { result.picturesStillComing = true; }
            result.warmMs = Math.round(performance.now() - tw);
            if (cfg.kind === "nodraw") {
                try { M.paintParkBoard = function () {}; } catch (_) {}
                const css = document.createElement("style"); css.textContent = "#m-board canvas,.gpu-stage{visibility:hidden!important}"; document.head.appendChild(css);
            }
            /* (read before the settling, so the probe's own cost never lands in the measured window) */
            result.warmFrames = warmProbe.stop();
            result.heldWarm = heldNow(M);
            badge(cfg.label ? cfg.label + ": settling" : "settling");
            await sleep(cfg.settle * 1000);
            if (cfg.kind === "scale") { badge(""); result.scale = await scaleRun(M); }
            else if (cfg.kind === "cel") {
                badge(cfg.label ? cfg.label + ": measuring, do not touch" : "measuring");
                result.cel = await celRun(H, M, play);
                result.drawn = { rend: result.cel.rend, why: result.cel.why, texMb: result.cel.texMb };
                result.gpu = gpuNow(M);
            }
            else if (cfg.kind === "touch") { badge(""); result.touch = await touchRun(M, cfg.secs); }
            else {
                badge(cfg.label ? cfg.label + ": measuring, do not touch" : "measuring");
                if (cfg.kind === "worst") {
                    const win = measure(M, cfg.secs);
                    await sleep(Math.max(0, cfg.secs * 1000 - 9000));
                    /* (the scene's signs before the finale ends the match and the board is put away: WG, 13 Dec) */
                    const tidesEarly = tidesNow(M);
                    play.finale().catch(() => {});
                    Object.assign(result, await win);
                    if (!result.tides || result.tides.scene == null) result.tides = tidesEarly;
                } else {Object.assign(result, await measure(M, cfg.secs)); result.delivery=receipts;
                    try {
                        const p=M._parkView?.probe?.(),a=p?.adapt,s=p?.sheets; result.queue=[p?.late?.blank?.length,s?.line?.waiting?.length,s?.line?.flying?.length,p?.late?.watching,s?.failed?.length,s?.gaveUp,p?.gfxResets];
                        result.knobs=a?[a.on,a.n,a.log.length]:null;
                        
                    }catch(_){}}
                result.held = heldNow(M);
                if (cfg.kind === "loss") { badge(cfg.label ? cfg.label + ": graphics reset test" : "reset test"); result.loss = await lossRun(M); }
            }
            await play.stop().catch(() => {});
        }
        result.errors = errors.slice(0, 8); result.errorCount = errors.length; result.consoleErrors = window.__lab.consoleErrors || 0;
        result.missing = [...new Set(missing)].slice(0, 40); result.missingCount = missing.length;
        result.totalMs = Math.round(performance.now() - T0);
        return result;
    }
    /* A match that did not open because the emulated server answered 'unavailable' (the fixture's hang detector, 60 s)
       is opened once more from a fresh page (14 Dec, the tuning round's cloud check: Linux WebKit, 1 step in 6 to 9
       after a knockout run, a different step each time). The emulated server keeps its rows in localStorage; a write
       from the step before that reaches the storage after this page's clear leaves it an ended match. A page loaded
       again clears the rows again. The run says so (retried) and a second stall is its result as before. */
    const startMain = () => main().then(finish, e => {
        const msg = String(e && e.message || e);
        if (runIndex >= 0 && cfg.ret && /server matchmaking projection/.test(msg) && /phase=unavailable/.test(msg)) {
            const r = readRound();
            r.retried = r.retried && typeof r.retried === "object" ? r.retried : {};
            if (!r.retried[runIndex]) {
                r.retried[runIndex] = Date.now();
                if (r.started && typeof r.started === "object") delete r.started[runIndex];
                writeRound(r);
                leaveTo(location.href);
                return;
            }
        }
        finish({ v: 1, kind: cfg.kind, arm: cfg.arm, store: cfg.store ? 1 : 0, label: cfg.label, err: msg.slice(0, 200), errors: errors.slice(0, 8), missing: missing.slice(0, 8), log: window.__lab.log.slice(-5) });
    });
    if (cfg.kind === "long" && Q.get("auto") !== "1") {
        /* a tap first: the screen's wake lock asks for one in some browsers */
        addEventListener("DOMContentLoaded", () => {
            const el = overlay(`<div style="font-weight:600;margin-bottom:6px">30-minute run</div><div style="margin-bottom:10px;color:#ccd">Tap Start, then put the phone down with the screen on. It plays matches for 30 minutes by itself and shows the results at the end.</div><button style="width:100%;min-height:48px;border-radius:12px;border:0;background:#ff8a3d;color:#000;font:600 17px system-ui">Start</button>`);
            el.querySelector("button").onclick = () => { overlay(""); startMain(); };
        });
    } else startMain();
})();
