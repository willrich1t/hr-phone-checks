/* The phone round's driver (match renderer wave, stage 5, 12 Dec 2026). Loaded by play.html BEFORE the client harness
   (fake-signalr.js, fixture.js), it plays one scripted match on the real client and measures it, then hands the result
   to the round page (index.html) and goes back to it. Nothing here is the game: the game is the production client the
   export copied from the client harness, with the harness's fake API in the page and the renderer's switch sent as the
   server sends it (?match_renderer=gpu: {surface:'gpu', why:'test'}; off: today's canvases).

   One run is play.html?run=<n> (the round page's plan, read from localStorage hrRound.plan[n]) or the same fields as
   query parameters (the export's crawl and the cloud check). Fields:
     arm    today | gpu                      the board's Surface (with the matching match_renderer in the URL)
     store  0 | 1                            __PARK_STORE_SHEETS__: the performers drawn from the picture store's pages
     kind   busy | worst | big | nodraw | rm | loss | scale | touch | long | cel | trick
     cel    1 | 0 (kind cel)                 the knockout and the win confetti on or off (?celebrate=0 in the URL)
     lights 1 | 0                            the show lights the owner picked (14 Dec 2026): beams, dust, glint and moment
                                             light on (__PARK_SHOW_BEAMS__, _MOTES__, _SHEEN__, _MOOD__ true; glass off)
     looks  1 | 0                            the new Trick looks of PR 824 (14 Dec 2026) on (__PARK_TRICK_LOOKS__ true);
                                             kind trick plays all 14 Tricks one at a time on a seated board (trickRun)
     hash   1 | 0                            with looks: their noise worked out at each pixel as first built
                                             (__PARK_TL_HASH__ true; PR 824 @ 0c4036c2d reads it from a 256x256 table);
                                             "0" the table (__PARK_TL_HASH__ false; tricks2/, PR 824 @ b73dab9d3 works it
                                             out by default); unset leaves the build's own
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
    const STORE_KEY = "hrRoundAbil";
    const readRound = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {}; } catch (_) { return {}; } };
    const writeRound = r => { try { localStorage.setItem(STORE_KEY, JSON.stringify(r)); return true; } catch (_) { return false; } };
    const round = readRound();
    const runIndex = Q.has("run") ? Number(Q.get("run")) : -1;
    const planned = runIndex >= 0 && Array.isArray(round.plan) ? round.plan[runIndex] || null : null;
    const pick = (k, d) => planned && planned[k] != null ? planned[k] : Q.has(k) ? Q.get(k) : d;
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
        lights: String(pick("lights", "0")) === "1",
        /* the new Trick looks (the Trick looks thread, 14 Dec: T1 against T0, today's Tricks, on the same build) */
        looks: String(pick("looks", "0")) === "1",
        /* the looks' noise worked out at each pixel (the cheaper looks' re-test, 14 Dec: T2 against T1's table) */
        hash: String(pick("hash", "")),
        /* THE DISPLAY'S OWN PACE (the faster screens' check, 14 Dec, folder hz/): the lab word __PARK_PACE__ sets the
           same cap on either board: cap60 (THE CAP, 60 a second), native (every frame of the screen), auto (as it
           ships: an even step at 60 or more, the screen's own rate once earned), even (an even step only: 45 at 90 Hz)
           or a number (that many a second at most); '' leaves the build's own rule */
        pace: String(pick("pace", "")),
        /* THE MARKS IN THE SCENE (the deck readbacks thread, 14 Dec, 55955f853, built off): the level circles, Show Time
           bars, Crescendo bulbs and Hype meters drawn in the scene, where the deck goes the patch way (WebKit) */
        marks: String(pick("marks", "0")) === "1",
        /* (the page's texture uploads and pixel reads counted at the GL calls, for the deck arms) */
        up: String(pick("up", "0")) === "1",
        /* THE BOARD KEPT UNDER THE LOOKS (PR 824 @ 0cbbc3d4f, TL_KEEP true as built): "0" sets __PARK_TL_KEEP__ false (the
           whole lower pass redrawn under a look, as before), "1" true, "" leaves the build's own */
        keep: String(pick("keep", "")),
        /* THE DECK WITH NO READ-BACK (deck2/, 14 Dec 2026 evening; the deck readbacks thread, PR 840 @ 4ed93868d): "p" runs
           its why-sampler on the patch way (start() at the measured window's start, out() at its end), "b" its
           bitmapCheck() at the window's start and end (the deck canvas's and the stage's opaque share: a right picture
           reads d about 0.2 and s 1; d near 1 is the board drawn over the hand and the HUD) */
        why: String(pick("why", "")),
        /* THE ADRENO 610 CHECK (16 Dec 2026, folder a610/; the thread "Fix the new board's slowness in Telegram on
           Android", the owner's card 12:47 UTC "Colleague's Redmi Note 11"): the board's adaptive steps on as the server
           ships them (lighter 1: the fixture's gpu bootstrap with lighter "all", read from __fixtureLighter); every step
           held at its lowest rung (ad "bottom": RR.__test.parkBoardNow().adaptForce(every knob, {hold: true}) once the
           board is up); and the upper deck's way named (deck 'bitmap' | 'patch' | 'none': __GPU_DECK_PATH__). The
           folder's build lets both lab words through off a loopback host where __hrLabRound is true; the game never sets it */
        lighter: String(pick("lighter", "0")) === "1",
        ad: String(pick("ad", "")),
        deck: String(pick("deck", "")),
        /* THE CARD ABILITIES' CUES ON WEAK PHONES (16 Dec 2026, folder abil/; the thread "Validate the eight GPU effects
           PR", the owner's 17:51 UTC "Let's run the effects on a couple of our weak test phones first"): ab "1" plays the
           eight card abilities through the busy match, the server's events as lab method v2's moments send them
           (live.mjs moment()): one every 1.5 s in turn, a pull, a disco floor and a fireworks finale at once every sixth,
           yours for one round of eight and the rival's for the next. cues "0" draws them with the board's earlier effects
           (__PARK_ABILITIES__ false; the folder's build lets it through off a loopback host where __hrLabRound is true);
           step "0" | "1" | "2" holds the Trick looks' and the cues' step (__PARK_TL_STEP__: 0 the simplest, what the
           adaptive steps' tk1 and tk2 give a phone under 30) */
        ab: String(pick("ab", "0")) === "1",
        cues: String(pick("cues", "")),
        step: String(pick("step", ""))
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
    const hookTimer = setInterval(hookStage, 200);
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
        const keep = new Set([STORE_KEY]);
        for (let i = localStorage.length - 1; i >= 0; i -= 1) {
            const k = localStorage.key(i);
            if (k !== null && !keep.has(k)) localStorage.removeItem(k);
        }
        sessionStorage.clear();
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
    /* (the new Trick looks, PR 824's switch TRICK_LOOKS: a global set true asks for them on any host, read as the board's
       Surface is made; owner's card 10:50 UTC 14 Dec, "On once phones confirm") */
    if (cfg.looks) globalThis.__PARK_TRICK_LOOKS__ = true;
    /* (the Adreno 610 check's three words, read as the board's Surface and stage are made) */
    if (cfg.lighter) globalThis.__fixtureLighter = "all";
    if (cfg.ad === "bottom" || cfg.deck) globalThis.__hrLabRound = true;
    if (cfg.deck === "bitmap" || cfg.deck === "patch" || cfg.deck === "none") globalThis.__GPU_DECK_PATH__ = cfg.deck;
    /* (the card abilities' check: the cues off, or their step held; read as the board's stage is made and each frame) */
    if (cfg.cues === "0") { globalThis.__hrLabRound = true; globalThis.__PARK_ABILITIES__ = false; }
    if (cfg.step === "0" || cfg.step === "1" || cfg.step === "2") globalThis.__PARK_TL_STEP__ = Number(cfg.step);
    const AD_ALL = ["tk1", "tk2", "d1", "d2", "still", "d3", "base"];
    /* every step held at its lowest rung, on every board that runs them, again until the page's steps say so (the board
       may be made after the first try); the list the page holds, or null where it never took */
    let adHeld = null;
    function forceBottom() {
        try {
            const P = window.RR?.__test?.parkBoardNow?.();
            if (!P || typeof P.adaptForce !== "function") return null;
            const got = P.adaptForce(AD_ALL, { hold: true });
            if (Array.isArray(got)) adHeld = got.join("+");
            return got;
        } catch (_) { return null; }
    }
    /* (the cheaper looks' other arm, PR 824 @ 0c4036c2d: the noise's hashes worked out at each pixel, as the owner saw
       the looks, where the head reads them from a 256x256 table; read as the looks are made) */
    if (cfg.hash === "1") globalThis.__PARK_TL_HASH__ = true; else if (cfg.hash === "0") globalThis.__PARK_TL_HASH__ = false;
    /* (the deck readbacks thread's sampler, deck-readback/why-sampler.js as it sent it at 21:55 UTC 14 Dec, run as the
       page starts: on every frame the patch way read, the deck layers in that read's patches; on every twentieth read,
       the page elements under them; and bitmapCheck() for the bitmap way. Page-side only, no product change) */
    function installWhy() {
        /* Deck read-backs: a light "why does it read" sampler for a phone round (14 Dec 2026, thread "Remove the iPhone deck's
           pixel readbacks"). Page-side only, no product change. Put it in the round page as an init script, then call
           __deckWhy.start() at the measured window's start and read __deckWhy.out() at its end.

           On every frame where the WebKit patch way read the strip (deck.reads went up), it counts which deck layers have
           draws in this read's patches (DeckPatch.mask, one bit per layer from DeckPatch.from). On every 20th read it also names
           the page elements under each patch (innermost element, short class path) and the deck layers whose draws meet that
           patch. That sample costs a few getBoundingClientRect calls on one frame in twenty reads.

           out() is compact: {f: frames, r: reads, L: {layerName: reads}, E: {"element <= layers": count}, n: patches a read}.
           Keep it under ~600 bytes in a link by taking the top 6 of L and E. */
        (() => {
            if (window !== window.top) return;
            const S = { on: false, f: 0, r: 0, L: {}, E: {}, pn: 0, last: -1 };
            const stageOf = () => { try { const M = window.RR.Match, v = M._parkView; return v?.surf?.stage ?? M._parkRend?.drawn?.stage ?? M._parkDrawn?.stage ?? null; } catch (_) { return null; } };
            const short = (el, root) => {
                const names = [];
                for (let e = el; e && e !== root && names.length < 3; e = e.parentNode) {
                    const id = e.id ? "#" + e.id.replace(/\d+/g, "N") : "", cls = typeof e.className === "string" && e.className ? "." + e.className.trim().split(/\s+/)[0] : "";
                    names.push((e.localName || "?") + (id || cls));
                }
                return names.reverse().join(">");
            };
            const sample = (st, D, PW) => {
                const root = PW.root, list = PW.list, kinds = PW.kinds; if (!root || !list || !kinds) return;
                const k = st.dpr || 1, rr = root.getBoundingClientRect(), cx = rr.left + (root.clientLeft || 0), cy = rr.top + (root.clientTop || 0);
                const boxes = [];
                for (const el of list) {
                    const kd = kinds.get(el);
                    if (!kd || kd.gone || !kd.paint && !kd.before && !kd.after) continue;
                    if (kd.top !== null && (kd.top > 7 || kd.top < -1)) continue;
                    if (el === st.canvas || el === D.el || el.__hrLayer || el.ownerSVGElement) continue;
                    const r = el.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) continue;
                    boxes.push([el, (r.left - cx) * k - 12, (r.top - cy) * k - 12, (r.right - cx) * k + 12, (r.bottom - cy) * k + 12]);
                }
                const layers = st.layers || [], from = PW.from, R = PW.rect;
                for (let q = 0; q < PW.n; q++) {
                    const x0 = R[4 * q], y0 = R[4 * q + 1], x1 = R[4 * q + 2], y1 = R[4 * q + 3];
                    let name = "(none)";
                    for (const b of boxes) if (!(b[1] >= x1 || b[3] <= x0 || b[2] >= y1 || b[4] <= y0)) name = short(b[0], root);
                    const hit = new Set();
                    for (let i = from; i < layers.length; i++) {
                        const l = layers[i], p = l.place; if (!p || !p.visible || l.n === 0) continue;
                        const o = l.ops;
                        for (let j = 0; j < l.n; j++) {
                            const b = j * 25;
                            if (o[b + 23] <= o[b + 21] || o[b + 24] <= o[b + 22]) continue;
                            if (p.dx + o[b + 21] - 1 >= x1 || p.dx + o[b + 23] + 1 <= x0 || p.dy + o[b + 22] - 1 >= y1 || p.dy + o[b + 24] + 1 <= y0) continue;
                            hit.add(l.name); break;
                        }
                    }
                    const key = name + " <= " + [...hit].sort().join(",");
                    S.E[key] = (S.E[key] || 0) + 1;
                }
            };
            const tick = () => {
                requestAnimationFrame(tick);
                if (!S.on) return;
                const st = stageOf(); if (!st) return;
                const D = st.deck, PW = D && D.patch; if (!PW) return;
                S.f++;
                if (D.reads === S.last) return;
                const first = S.last < 0; S.last = D.reads; if (first) return;
                S.r++; S.pn += PW.n;
                const layers = st.layers || [], m = PW.mask >>> 0;
                for (let i = PW.from, b = 0; i < layers.length && b < 32; i++, b++) if (m & (b >= 31 ? 0x80000000 : 1 << b)) { const nm = layers[i].name || "?"; S.L[nm] = (S.L[nm] || 0) + 1; }
                if (S.r % 20 === 0) { try { sample(st, D, PW); } catch (_) {} }
            };
            requestAnimationFrame(tick);
            const top = (o, n) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n));
            window.__deckWhy = {
                start() { S.on = true; S.f = 0; S.r = 0; S.L = {}; S.E = {}; S.pn = 0; S.last = -1; },
                stop() { S.on = false; },
                out(n = 6) { return { f: S.f, r: S.r, n: S.r ? +(S.pn / S.r).toFixed(1) : 0, L: top(S.L, n), E: top(S.E, n) }; },
                /* (the bitmap arm's picture check: how much of the deck's canvas and of the stage's is opaque, read through a
                   2D canvas an eighth of the size. A right deck is clear but for the air and the effects (well under half);
                   a deck that was handed the lower pass instead is opaque nearly everywhere, the board over the hand and the
                   HUD. {p: path, d: deck opaque share, s: stage opaque share} or {p, e: why not read}) */
                bitmapCheck() {
                    const st = stageOf(); const D = st && st.deck; if (!st || !D) return { e: "no stage or deck" };
                    const share = c => {
                        if (!c || !(c.width > 0 && c.height > 0)) return -1;
                        const w = Math.max(1, c.width >> 3), h = Math.max(1, c.height >> 3), x = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
                        x.canvas.width = w; x.canvas.height = h; x.clearRect(0, 0, w, h); x.drawImage(c, 0, 0, w, h);
                        const d = x.getImageData(0, 0, w, h).data; let o = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 250) o++;
                        return +(o / (w * h)).toFixed(3);
                    };
                    try { return { p: D.path, d: share(D.el), s: share(st.canvas) }; } catch (e) { return { p: D.path, e: String(e && e.message || e).slice(0, 80) }; }
                }
            };
        })();
    }
    if (cfg.why) installWhy();
    /* (the marks in the scene: sceneSwitch reads the global as the view is made, on any host) */
    if (cfg.marks) globalThis.__PARK_SCENE_MARKS__ = true;
    /* (the kept board under the looks: the stage reads the global at every lower pass, on any host) */
    if (cfg.keep === "0") globalThis.__PARK_TL_KEEP__ = false; else if (cfg.keep === "1") globalThis.__PARK_TL_KEEP__ = true;
    /* THE PAGE'S UPLOADS AND READS (the next round, 14 Dec; the deck readbacks thread asked texture uploads and reads a
       second): every texImage2D and texSubImage2D (bytes at four a pixel: what the call sends, whatever its format) and
       every compressed one (its data's bytes), and every readPixels and getBufferSubData with the page's time in it, the
       phone's wait for a read (the cloud's SwiftShader answers at once). Wrapped on both contexts' prototypes before the
       page's scripts run, only where a step asks (up); a counter a call, nothing kept. iOS Safari's clock steps by 1 ms,
       so a read's time there is a sum of whole milliseconds */
    const glUp = { up: 0, upB: 0, cup: 0, cupB: 0, rp: 0, rpMs: 0, gb: 0, gbMs: 0, al: 0 };
    if (cfg.up) {
        const area = o => { try { const w = o && (o.width || o.videoWidth || o.displayWidth) || 0, h = o && (o.height || o.videoHeight || o.displayHeight) || 0; return w * h; } catch (_) { return 0; } };
        const count = (P, name, fn) => { const o = P[name]; if (typeof o !== "function") return; P[name] = function () { try { fn(arguments); } catch (_) {} return o.apply(this, arguments); }; };
        const timed = (P, name, n, ms) => { const o = P[name]; if (typeof o !== "function") return; P[name] = function () { const t = performance.now(); try { return o.apply(this, arguments); } finally { glUp[n]++; glUp[ms] += performance.now() - t; } }; };
        for (const C of [globalThis.WebGL2RenderingContext, globalThis.WebGLRenderingContext]) {
            const P = C && C.prototype;
            if (!P) continue;
            /* (bytes as sent: a typed array's own length, a picture source at four a pixel; a texImage2D with no
               pixels only makes room, so it is counted apart (al) and sends nothing: the Android gap thread's trace of
               deck/'s Redmi rows, 14 Dec 19:38 UTC, found the first count about four times the real bytes, MaskAtlas's
               one-byte masks and the layers' float data counted at four a pixel and the targets' room counted as sent) */
            const sent = (src, w, h) => src == null ? null : ArrayBuffer.isView(src) ? src.byteLength : typeof src === "number" ? (w * h * 4 || 0) : area(src) * 4;
            count(P, "texImage2D", a => { const b = a.length >= 8 ? sent(a[8], a[3], a[4]) : sent(a[5]); if (b == null) glUp.al++; else { glUp.up++; glUp.upB += b; } });
            count(P, "texSubImage2D", a => { glUp.up++; glUp.upB += (a.length >= 8 ? sent(a[8], a[4], a[5]) : sent(a[6])) || 0; });
            count(P, "compressedTexImage2D", a => { glUp.cup++; glUp.cupB += a[6] && a[6].byteLength || 0; });
            count(P, "compressedTexSubImage2D", a => { glUp.cup++; glUp.cupB += a[7] && a[7].byteLength || 0; });
            timed(P, "readPixels", "rp", "rpMs");
            timed(P, "getBufferSubData", "gb", "gbMs");
        }
    }
    /* (since a count: [uploads, MB, compressed uploads, MB, reads, ms, buffer reads, ms, room made (no pixels)]; null where
       nothing was asked. deck/ (published 18:47 UTC) has the first count: uploads and MB there include the room made, at
       four bytes a pixel of every call) */
    const upSince = u0 => cfg.up ? [glUp.up - u0.up, r1((glUp.upB - u0.upB) / 1048576), glUp.cup - u0.cup, r1((glUp.cupB - u0.cupB) / 1048576),
        glUp.rp - u0.rp, r1(glUp.rpMs - u0.rpMs), glUp.gb - u0.gb, r1(glUp.gbMs - u0.gbMs), glUp.al - u0.al] : null;
    /* (the pace word, read by Match.paceRule on every frame, today's board and the new one alike) */
    if (/^(cap60|auto|native|even)$/.test(cfg.pace)) globalThis.__PARK_PACE__ = cfg.pace;
    else if (/^\d{2,3}$/.test(cfg.pace)) globalThis.__PARK_PACE__ = Number(cfg.pace);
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
    function frameProbe(keep) {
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
                    /* (frames of 100 ms or more: a whole collection's stall, the worst case thread 14 Dec) */
                    over100: bins.slice(100).reduce((x, y) => x + y, 0),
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

    async function playMatch(H, M, cards, opts) {
        const { worst = false, quiet = false, big = false, warmSecs = 0, onWindow = null, abil = false } = opts;
        /* what the cel run adds to every snapshot: a pending Trick, a won stage */
        const extra = { pending: [], stageOverrides: null, zones: null };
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
        const bare = list => list.map(({ born, dies, ability, ...a }) => a);
        const snap = t => H.emitSnapshot({ timeMs: t == null ? Math.round(M.displayClockMs()) : t, acts: bare(live), pendingTricks: extra.pending, zones: extra.zones || [], energy: 10,
            ...(extra.stageOverrides ? { stageOverrides: extra.stageOverrides } : {}) });
        await H.openMatch({ timeMs: startT, acts: bare(live), pendingTricks: [], zones: [], ...(extra.stageOverrides ? { stageOverrides: extra.stageOverrides } : {}) });
        await waitFor(() => M._parkView, 60000, "the park view");
        const t0 = performance.now();
        const clock = () => Math.round(M.displayClockMs());
        const trickEvents = (n, t) => {
            const out = [];
            for (let i = 0; i < n && live.length; i++) {
                const target = S.pickOf(live), caster = target.owner === "red" ? "blue" : "red", trick = S.pickOf(S.tricks);
                out.push({ type: "trick_resolved", seat: caster, cardId: S.num[trick], stageId: target.stageId, instanceId: target.instanceId, timeMs: t },
                    { type: "act_cut", seat: caster, cardId: S.num[trick], stageId: target.stageId, instanceId: target.instanceId, amount: 2000, timeMs: t });
            }
            return out;
        };
        /* THE CARD ABILITIES (abil/): live.mjs's moments, the server's events of one ability on the next of the first
           two stages (the fixture's third is closed); `flip` plays it from the other side (the rival's cue, in its red).
           The acts an ability brings stay 3 to 6 s; its cue is the board's own reading of those events */
        const ABIL = ["fan", "mail", "fire", "club", "stars", "pull", "slip", "push"], ABIL_YOURS = new Set(["fan", "mail", "fire", "club", "stars"]);
        const abFired = { n: 0, by: {} };
        let abStage = 1, abSingles = 0, abCount = 0, lastAb = -1e9;
        const fireAbility = async (one, flip, t) => {
            const el = performance.now() - t0, own = ABIL_YOURS.has(one) !== flip ? "blue" : "red", opp = own === "blue" ? "red" : "blue";
            const add = (slug, owner, stageId, over = {}, life = 4000) => { const a = { ...S.act(slug, owner, stageId, t, { settled: true, entranceState: "resolved", settleAtMs: t - 1500, ...over }), born: el, dies: el + life }; live.push(a); return a; };
            const ev = (type, a, x = {}) => ({ type, instanceId: a.instanceId, seat: a.owner, stageId: a.stageId, cardId: a.cardId, timeMs: t, ...x });
            const drop = a => { const i = live.indexOf(a); if (i >= 0) live.splice(i, 1); };
            abStage ^= 1;
            const st = abStage, other = 1 - st;
            const sideAct = (owner, stageId) => live.find(a => a.owner === owner && a.stageId === stageId && a.settled && a.type !== "attraction" && !a.ability);
            if (one === "fan" || one === "mail") {
                const a = add(one === "fan" ? "peacock_prince" : "mailman_sprint", own, st, { settled: false, entranceState: "entering", settleAtMs: t + 300 });
                await snap(t); await H.emitEvents([ev("act_settled", a), ev("burst_resolved", a, { detail: "entrance", amount: one === "fan" ? 10000 : 6000 })]);
            } else if (one === "fire") {
                const egg = add("phoenix_chick", own, st, { remainingShowMs: 200 }, 0);
                await snap(t); drop(egg);
                const chick = add("phoenix_chick", own, st, { actKey: "phoenix_reborn", settled: false, entranceState: "entering", settleAtMs: t + 1500 });
                await H.emitEvents([ev("act_died", egg), ev("finale_resolved", egg)]); await snap(t); chick.ability = true;
            } else if (one === "club") {
                add("rocket_rabbit", own, st, {}, 3000);
                add("disco_panda", own, st, {}, 3000).ability = true;
                await snap(t);
            } else if (one === "stars") {
                /* (the acts it cuts stay on, lit by their portraits as the stars land; the tower goes with its finale) */
                const victims = [add("rocket_rabbit", opp, st, {}, 3000), add("pretzel_pigeons", opp, st, {}, 3000)];
                const tower = add("fireworks_tower", own, st, { type: "attraction" }, 0);
                await snap(t);
                await H.emitEvents([ev("finale_resolved", tower), ...victims.map(v => ({ ...ev("act_cut", v), seat: null, cardId: tower.cardId, amount: 6000, detail: "requested=6000;absorbed=0" }))]);
                for (const v of victims) v.ability = true;
                drop(tower);
                await H.emitEvents([ev("act_died", tower)]); await snap(t);
            } else if (one === "pull") {
                const tank = add("kraken_tank", own, st, { type: "attraction" }, 3000);
                const victim = sideAct(opp, other) || add("rocket_rabbit", opp, other, {}, 6000);
                await snap(t);
                await H.emitEvents([ev("pulse_resolved", tank), ev("act_moved", victim, { stageId: st })]);
                victim.stageId = st; tank.ability = true; await snap(t);
            } else if (one === "slip") {
                const seal = add("slippery_seal", own, st, { slipReady: true }, 3000);
                await snap(t);
                await H.emitEvents([ev("act_moved", seal, { stageId: other }), ev("trick_fizzled", seal, { seat: opp, cardId: S.num.water_balloon, detail: "slip_away" })]);
                seal.stageId = other; seal.slipReady = false; seal.ability = true; await snap(t);
            } else if (one === "push") {
                const victim = sideAct(opp, st) || add("rocket_rabbit", opp, st, {}, 6000);
                const beetle = add("bulldozer_beetle", own, st, { settled: false, entranceState: "entering", settleAtMs: t + 300 }, 3000);
                await snap(t);
                await H.emitEvents([ev("act_settled", beetle), ev("act_moved", victim, { stageId: other })]);
                victim.stageId = other; beetle.ability = true; await snap(t);
            }
            abFired.n++; abFired.by[one + (own === "blue" ? "" : "R")] = (abFired.by[one + (own === "blue" ? "" : "R")] || 0) + 1;
        };
        const abilityStep = async (el, t) => {
            if (!abil || el - lastAb < 1500) return false;
            lastAb = el;
            const flip = Math.floor(abSingles / ABIL.length) % 2 === 1;
            if (++abCount % 6 === 0) { for (const one of ["pull", "club", "stars"]) await fireAbility(one, flip, t); }
            else await fireAbility(ABIL[abSingles++ % ABIL.length], flip, t);
            return true;
        };
        /* the warm pass: every performer of the cast enters once, two at a time, on top of what the script plays */
        const warmQueue = warmSecs > 0 ? [...S.performers] : [];
        let side = 0, lastAdd = -every, lastTrick = 0, lastPop = 0, lastOvation = 0, ovationStage = 0, lastWarm = -1e9;
        let running = true, finished = false;
        const step = async () => {
            const el = performance.now() - t0, t = clock();
            let changed = false;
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
            if (el - lastAdd >= every && live.length < maxActs + (warmQueue.length ? 4 : 0)) {
                lastAdd = el; side ^= 1;
                live.push({ ...S.act(S.pickOf(S.performers), side ? "blue" : "red", Math.floor(S.rnd() * (worst ? 3 : 2)), t, worst && S.rnd() < 0.25 ? { huge: true } : {}),
                    born: el, dies: el + 15000 + S.rnd() * 25000 });
                changed = true;
            }
            if (changed) await snap(t);
            await abilityStep(el, t);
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
            abFired,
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
                show: sh, told: sf && "showTold" in sf ? !!sf.showTold : null,
                /* (the new Trick looks: the Surface's trickOn, PR 824; null on a build without them) */
                tk: sf && "trickOn" in sf ? sf.trickOn === true : null };
        } catch (_) { return null; }
    }
    /* THE DISPLAY'S OWN PACE, read after the window (the faster screens' check, 14 Dec): the screen's frame period the
       game read (vs, ms), the rule it paced by (max a second; force: every frame; even: an even step only), the board's
       period at the end (T, ms; 0 is THE CAP's own clock), whether the full rate was held and how often given back, the
       seconds it takes to earn, and the window's seconds by the rate drawn (the frame report's cap). Then the board's
       own draws in the window, from the view's drawGaps (whole-ms gaps between two draws): how many, a second, and how
       many came 1, 2, 3 or 4+ screen frames apart (even pacing puts them all in one), and the six commonest gaps. */
    function paceOf(M, gaps, secs) {
        try {
            const v = M._vsync || {}, rule = typeof M.paceRule === "function" ? M.paceRule() : null;
            const T = typeof M.pacePeriod === "function" ? M.pacePeriod() : null, ft = M._frameTimes;
            const r2 = x => x == null || !Number.isFinite(+x) ? null : Math.round(x * 100) / 100;
            const out = { word: cfg.pace || "", vs: r2(v.ms), rule: rule ? { max: rule.max, force: rule.force ? 1 : 0, even: rule.even ? 1 : 0 } : null, T: r2(T),
                full: v.full ? 1 : 0, lost: v.lost || 0, wait: v.wait ?? null, rates: ft && ft.rates ? { ...ft.rates } : null, draws: null, dps: null, k: null, top: null };
            if (Array.isArray(gaps)) {
                let n = 0; const top = [], k = [0, 0, 0, 0];
                gaps.forEach((c, ms) => {
                    if (!c) return;
                    n += c; top.push([ms, c]);
                    if (v.ms > 0) k[Math.min(4, Math.max(1, Math.round(ms / v.ms))) - 1] += c;
                });
                top.sort((a, b) => b[1] - a[1]);
                Object.assign(out, { draws: n, dps: secs > 0 ? r1(n / secs) : null, k: v.ms > 0 ? k : null, top: top.slice(0, 6) });
            }
            return out;
        } catch (_) { return null; }
    }
    const drawGaps = (M, clear) => { try { return typeof M._parkView?.drawGaps === "function" ? M._parkView.drawGaps(clear === true) : null; } catch (_) { return null; } };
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
    async function measure(M, secs) {
        const st = stageOf(M);
        glt.phase = "match";
        const gl0 = { ...glt.match };
        const lt0 = longTasks.length, lf0 = longFrames.length;
        try { M._frameTimes = null; } catch (_) {}
        try { if (st && M._parkRend) M._parkRend.mark = st.mark(); } catch (_) {}
        const lost0 = st ? st.stats?.lost || 0 : 0;
        /* (the window's own uploads, reads and the deck's counts: the deck's count from the board's start take the warm
           pass in, so the window's are these differences) */
        const up0 = { ...glUp }, dk0 = deckNow(M._parkView);
        const probe = frameProbe();
        drawGaps(M, true);
        /* (deck2/: the sampler's window, or the bitmap way's picture at the window's start) */
        const why0 = cfg.why === "b" ? whyCheck() : null;
        if (cfg.why === "p") try { window.__deckWhy?.start(); } catch (_) {}
        const tStart = performance.now();
        await sleep(secs * 1000);
        const frames = probe.stop();
        const pace = paceOf(M, drawGaps(M, false), (performance.now() - tStart) / 1000);
        glt.phase = "other";
        const id = M.parkMatchId?.();
        let game = null, drawn = null;
        try { game = M.frameRateOf(id); } catch (_) {}
        try { drawn = M.parkRenderer(id); } catch (_) {}
        const lt = longTasks.slice(lt0).filter(([s]) => s >= tStart);
        return {
            frames, game, drawn: drawn ? { rend: drawn.rend, why: drawn.why, scale: drawn.scale, step: drawn.step, texMb: drawn.texMb, texSet: drawn.texSet,
                draws: drawn.draws, binds: drawn.binds, targets: drawn.targets, overdraw: drawn.overdraw, p99Ms: drawn.p99Ms, longestMs: drawn.longestMs,
                lost: drawn.lost, restored: drawn.restored, skipped: drawn.skipped, fallback: drawn.fallback, faults: drawn.faults, warnings: drawn.warnings,
                /* (THE ADAPTIVE STEPS, PR 839 @ 39a94bd35: the window's drawn time at the full look, d1, d2 and the life held
                   still, whole percents; null on a build without them) */
                lv: drawn.lvFull != null ? [drawn.lvFull, drawn.lvD1 ?? null, drawn.lvD2 ?? null, drawn.lvStill ?? null] : null } : null,
            tex: texReport(M), steps: steps(), heapMb: heapMb(),
            compiles: { n: glt.match.n - gl0.n, ms: r1(glt.match.ms - gl0.ms), max: r1(glt.match.max) },
            /* (at: the first twenty-four, ms from the window's start and ms) */
            longTasks: { n: lt.length, ms: lt.reduce((a, [, d]) => a + d, 0), max: lt.reduce((a, [, d]) => Math.max(a, d), 0), at: lt.slice(0, 24).map(([s, d]) => [Math.round(s - tStart), d]) },
            longFrames: longFramesIn(lf0, tStart),
            lostInWindow: st ? (st.stats?.lost || 0) - lost0 : 0,
            tides: tidesNow(M), gpu: gpuNow(M), pace,
            win: { up: upSince(up0), deck: deckSince(dk0, deckNow(M._parkView)), marks: marksOf(M), adapt: adaptOf(M), why: cfg.why === "p" ? whyOut() : cfg.why === "b" ? { a: why0, z: whyCheck() } : null, secs: r1((performance.now() - tStart) / 1000) }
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
    /* (the deck's counts in a window: frames with a strip read, boxes put, frames that took the whole copy, late reads) */
    function deckSince(a, b) {
        if (!a || !b) return null;
        const d = k => Number.isFinite(a[k]) && Number.isFinite(b[k]) ? b[k] - a[k] : null;
        return [d("reads"), d("patches"), d("fulls"), d("lates"), b.path || null];
    }
    /* (whether the board drew its marks in the scene: the view puts data-pk-marks on its board while it does, so
       rivals.css takes the page's paint away; ParkView.marksOn itself is not on the view's outside. 0 on a build
       without the marks too) */
    /* THE ADAPTIVE STEPS (the adaptive quality thread, 14 Dec, PR 839 @ 2093ddad4; on for every phone by the owner's card
       of 18:01 UTC): the view's probe().adapt where the server switch asked them (null where not): the steps on, how
       far (k), the life held still, the readings taken, and the log's last eight entries, each cut to 80 characters */
    function adaptOf(M) {
        try {
            const a = M._parkView?.probe?.()?.adapt;
            if (!a) return null;
            /* (deck2/, PR 839 @ 39a94bd35 and later: until, gain, hold, back, the knob being judged and the one being
               probed, as a sixth entry; null on a build without them) */
            const rnd2 = o => o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([q, v]) => [q, typeof v === "number" ? Math.round(v * 100) / 100 : v])) : o ?? null;
            const more = a.until || a.gain || a.judge !== undefined ? { u: rnd2(a.until), g: rnd2(a.gain), h: a.hold ?? null, b: a.back ?? null, j: a.judge ?? null, p: a.probe ?? null } : null;
            return [Array.isArray(a.on) ? a.on.join("+") : null, a.k ?? null, a.still ? 1 : 0, a.n ?? null, (Array.isArray(a.log) ? a.log.slice(-8) : []).map(e => { try { return JSON.stringify(e).slice(0, 80); } catch (_) { return "?"; } }), more];
        } catch (_) { return null; }
    }
    function whyCheck() { try { return window.__deckWhy ? window.__deckWhy.bitmapCheck() : null; } catch (e) { return { e: String(e && e.message || e).slice(0, 80) }; } }
    function whyOut() { try { return window.__deckWhy ? window.__deckWhy.out() : null; } catch (_) { return null; } }
    /* THE HOME SCREEN AND BACK (deck2/, the deck readbacks thread: WebKit can blank an offscreen WebGL canvas while the
       page is in the background, and the bitmap way draws through one). 5 s of frames; the tester is asked to go to the
       home screen for about 5 s and come back; 1.5 s to settle, 5 s of frames; bitmapCheck() before and after; then
       the tester's answer, whether the board came back whole. verify.mjs sets window.__hrLabHomeSim on every page: the
       page is never hidden there, so the step waits 5 s in place of the trip and answers "sim" (hid -1) */
    async function homeRun(M) {
        const sim = window.__hrLabHomeSim === true;
        const out = { a: whyCheck(), before: null, hid: 0, awayMs: null, waitMs: null, after: null, z: null, ans: null };
        let p = frameProbe(); await sleep(5000); out.before = p.stop();
        overlay(`<b>Now go to the home screen</b> (swipe up from the bottom, or press the Home button). Wait about 5 seconds, then come back to this page. The check carries on by itself.`);
        const t0 = performance.now();
        if (sim) { await sleep(5000); out.hid = -1; out.awayMs = 5000; }
        else {
            while (!document.hidden && performance.now() - t0 < 120000) await sleep(200);
            out.waitMs = Math.round(performance.now() - t0);
            if (document.hidden) { out.hid = 1; const h0 = Date.now(); while (document.hidden) await sleep(200); out.awayMs = Date.now() - h0; }
        }
        overlay("Welcome back. Measuring: please don't touch the phone for a few seconds.");
        await sleep(1500);
        p = frameProbe(); await sleep(5000); out.after = p.stop();
        out.z = whyCheck();
        const bs = "flex:1;font:16px system-ui,sans-serif;padding:12px 6px;border-radius:10px;border:0;background:#2f6fde;color:#fff";
        const el = overlay(`<b>Is the whole board back?</b> The stage, the performers and your cards, with nothing blank, black or missing.<div style="display:flex;gap:8px;margin-top:10px"><button data-a="y" style="${bs}">Yes, all of it</button><button data-a="n" style="${bs};background:#b33">No</button><button data-a="?" style="${bs};background:#555">Not sure</button></div>`);
        out.ans = sim ? "sim" : await new Promise(res => {
            const tm = setTimeout(() => res(null), 120000);
            el.querySelectorAll("button").forEach(b => { b.onclick = () => { clearTimeout(tm); res(b.dataset.a); }; });
        });
        overlay("");
        return out;
    }
    function marksOf(M) { try { return M._parkView ? (document.querySelector("[data-pk-marks]") ? 1 : 0) : null; } catch (_) { return null; } }
    /* THE BOARD'S RETURN AFTER A GRAPHICS RESET (the context-loss thread, 14 Dec, 9d00e4b74, the owner's card B: while the
       graphics are away the page shows the park board without its pictures, cards on their tiles): the busy match's 10 s,
       then the context lost with the stage's wait held at 30 s (so it does not fall to today's canvases), the board read
       half a second into the lost second, the context given back a second after the loss, the time until the board is
       back whole, the next 10 s, and the stage's own counts (lost, restored, backs, backMs, backCapped, faults, fallen,
       away). The thread's own crawl: lose at 20 s into the match, restore 1 s later, read at 32 s */
    async function backRun(M) {
        const st = stageOf(M);
        const gl = st && (st.gl || st.renderer?.gl);
        const ext = gl && gl.getExtension("WEBGL_lose_context");
        if (!ext) return { err: "no WEBGL_lose_context" };
        const before = await measure(M, 10);
        const s0 = { lost: st.stats?.lost || 0, restored: st.stats?.restored || 0, backs: st.stats?.backs || 0 };
        const wait0 = st.waitLostMs;
        st.waitLostMs = 30000;
        const tLose = performance.now();
        ext.loseContext();
        await sleep(500);
        let mid = null;
        try { const h = M.parkHealth(); mid = { away: st.away === true ? 1 : st.away === false ? 0 : null, lost: st.lost ? 1 : 0, figures: h.figures, drawn: h.drawn, plain: document.querySelectorAll("#m-board canvas").length }; } catch (_) {}
        await sleep(Math.max(0, 1000 - (performance.now() - tLose)));
        const tRestore = performance.now();
        ext.restoreContext();
        let backAt = null;
        try {
            await waitFor(() => Number.isFinite(st.stats?.backs) ? st.stats.backs > s0.backs : (st.stats?.restored || 0) > s0.restored && !st.lost && st.away !== true, 15000, "the board back");
            backAt = r1(performance.now() - tRestore);
        } catch (_) {}
        const after = await measure(M, 10);
        if (typeof wait0 === "number") st.waitLostMs = wait0;
        let h = null, rend = null;
        try { h = M.parkHealth(); } catch (_) {}
        try { rend = M.parkRenderer().rend; } catch (_) {}
        return { before, after, mid, backAtMs: backAt, readAtMs: r1(performance.now() - tLose),
            lost: (st.stats?.lost || 0) - s0.lost, restored: (st.stats?.restored || 0) - s0.restored,
            backs: Number.isFinite(st.stats?.backs) ? st.stats.backs - s0.backs : null, backMs: st.stats?.backMs ?? null, capped: st.stats?.backCapped ?? null,
            faults: st.stats?.faults ?? null, fallen: st.fallen === true, away: st.away === true, rend: rend ?? null,
            figures: h ? h.figures : null, drawn: h ? h.drawn : null };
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
            /* (the sustained-play check, folder heat/, 14 Dec: the board's own draws a second, the window's seconds by the
               rate drawn, the full rate held at its end and given back so far (the page's whole run), the slowest whole
               second, frames over 33 ms, and THE ADAPTIVE STEPS on at its end: [steps, density, life held still]) */
            const pc = win.pace || null, ad = win.win?.adapt || null;
            matches.push({ n, at: Math.round((performance.now() - T0) / 1000), fps: win.frames.fps, p95: win.frames.p95, p99: win.frames.p99, longest: win.frames.longest, over50: win.frames.over50,
                texMb: win.drawn?.texMb ?? null, mb: win.tex?.mb ?? null, heapMb: heapMb(), battery: battery ? Math.round(battery.level * 100) : null, charging: battery ? battery.charging : null,
                rend: win.drawn?.rend ?? null, lost: win.drawn?.lost ?? null,
                dps: pc ? pc.dps ?? null : null, rates: pc ? pc.rates || null : null, full: pc ? pc.full ?? null : null, given: pc ? pc.lost ?? null : null, vs: pc ? pc.vs ?? null : null,
                rule: pc ? pc.rule ?? null : null, T: pc ? pc.T ?? null : null,
                minSec: win.frames.minSec ?? null, over33: win.frames.over33 ?? null, adapt: ad ? [ad[0], ad[1], ad[2]] : null, lv: win.drawn?.lv ?? null });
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

    /* THE TRICK LOOKS' PAIR (the Trick looks thread, 14 Dec 2026; the owner's card of 10:50 UTC, "On once phones
       confirm"): T0 today's Tricks against T1 PR 824's new looks (looks=1) on the same build, T0 T1 T1 T0. The busy
       match's own script is stopped and the board seated as the thread's recorder seats it (record-tricks.mjs): two acts
       a side on each stage from the cast, every stage open, every act at rest. Then each of the 14 Tricks in turn, cast by
       you on the middle stage: a calm board for 0.5 s, the Trick pending (its aim) for 1.1 s, then the server's resolution
       (trick_resolved, its Cuts, its freeze, startle, encore or move, the Crowd Pop, the snapshot after it, Amp Up's and
       Stink Cloud's fields) and its window, the landing to +3.2 s (Freeze Pop +7.4 s and Blizzard +6.4 s, their thaws
       inside). Every animation frame is kept, read per Trick (each), over all the Tricks' windows (tk), over their aims
       (aim) and over the calm boards between (gaps); the shader programs made inside (compiles: a look's first use). */
    const TRICKS = ["water_balloon", "big_splash", "snowball_toss", "freeze_pop", "blizzard", "spotlight_flick", "startle_horn", "shove",
        "encore_flowers", "popcorn_blast", "amp_up", "stink_cloud", "magnet_beam", "grand_parade"];
    const TRICK_UNIT = ["spotlight_flick", "water_balloon", "shove", "snowball_toss", "freeze_pop", "encore_flowers", "big_splash"];
    const TRICK_TAIL = { freeze_pop: 7400, blizzard: 6400 };
    async function trickRun(H, M, play) {
        await play.stop();
        const S = play.S, num = S.num, seat = "blue", foe = "red", stageId = 1;
        const dr = M._parkDrawn || M._parkRend?.drawn || null, st = dr?.stage || stageOf(M), fx = M._parkFxView;
        const clock = () => Math.round(M.displayClockMs());
        const STAGES = { 0: { isOpen: true, winner: "none", blueHypeMilli: 95000, redHypeMilli: 120000 }, 1: { isOpen: true, winner: "none", blueHypeMilli: 118000, redHypeMilli: 92000 },
            2: { isOpen: true, winner: "none", blueHypeMilli: 70000, redHypeMilli: 64000 } };
        const P = S.performers, n = P.length;
        const board0 = t => {
            const list = [];
            for (let s = 0; s < 3; s++) for (let k = 0; k < 2; k++) {
                const i = s * 2 + k, rest = { remainingShowMs: 60000, printedShowMs: 60000, settled: true, entranceState: "resolved", settleAtMs: t - 2000 };
                list.push(S.act(P[i % n], "red", s, t, { ...rest, instanceId: 9300 + i }));
                list.push(S.act(P[(i + 6) % n], "blue", s, t, { ...rest, instanceId: 9320 + i }));
            }
            return list;
        };
        let acts = [];
        const snap = (pending, zones) => H.emitSnapshot({ timeMs: clock(), acts, pendingTricks: pending || [], zones: zones || [], energy: 10, stageOverrides: STAGES });
        const onNow = () => { try { return dr?.surface && "trickOn" in dr.surface ? dr.surface.trickOn === true : st?.active ? st.active.trickOn === true : null; } catch (_) { return null; } };
        const looks = () => { try { return typeof st?.trickReport === "function" ? st.trickReport() : null; } catch (_) { return null; } };
        const fxLooks = () => { try { return fx.stats().looks ?? null; } catch (_) { return null; } };
        /* (which noise the looks took: true worked out at each pixel, false the table, null no looks on this stage) */
        const hashNow = () => { try { return st?.tl ? st.tl.hash === true : null; } catch (_) { return null; } };
        /* (the kept board, Stage.keepInfo where the build has it: [on, lower passes that laid the copy, copies taken,
           passes it was not worth taking, copies made], counts since the stage began: one stage a Trick run; PR 824 @
           1a876f087 adds the second copy (the whole board under the figures, only the moving bands' boxes drawn again):
           [5] passes laid from it, [6] boxes drawn again over it) */
        const keepNow = () => { try { const k = typeof st?.keepInfo === "function" ? st.keepInfo() : null; return k ? [k.on ? 1 : 0, k.lays ?? null, k.takes ?? null, k.skips ?? null, k.made ?? null, k.laysB ?? null, k.boxLays ?? null] : null; } catch (_) { return null; } };
        acts = board0(clock());
        await snap();
        await sleep(2000);
        const start = looks();
        try { M._frameTimes = null; } catch (_) {}
        try { if (st && M._parkRend) M._parkRend.mark = st.mark(); } catch (_) {}
        glt.phase = "match";
        const gl0 = { ...glt.match };
        const stamps = [];
        let recording = true;
        const tick = ts => { stamps.push(ts); if (recording) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
        const T = performance.now() + 100;
        const at = ms => sleep(Math.max(0, T + ms - performance.now()));
        const windows = [], aims = [], notCast = [];
        let ms = 0, seq = 900;
        for (const card of TRICKS) {
            if (num[card] == null) { notCast.push(card); continue; }
            await at(ms);
            acts = board0(clock());
            await snap();
            ms += 500; await at(ms);
            const hit = card === "encore_flowers" || card === "amp_up" ? seat : foe;
            const unit = TRICK_UNIT.includes(card);
            const here = acts.filter(a => a.owner === hit && a.stageId === stageId);
            const target = unit && here[0] ? here[0].instanceId : null;
            const victims = ["encore_flowers", "amp_up", "magnet_beam"].includes(card) ? [] : card === "grand_parade" ? acts.filter(a => a.owner === hit) : unit ? here.slice(0, 1) : here;
            const pulled = card === "magnet_beam" ? acts.find(a => a.owner === foe && a.stageId === 2) : null;
            const p0 = performance.now();
            await snap([{ playSequence: seq++, dueAtMs: clock() + 1100, seat, stageId, cardId: card, level: 7, targetInstanceId: target }]);
            ms += 1100; await at(ms);
            const t1 = clock(), w0 = performance.now();
            aims.push({ name: card, a: p0, b: w0 });
            const list = [{ type: "trick_resolved", seat, cardId: card, stageId, instanceId: target }];
            for (const v of victims) list.push({ type: "act_cut", seat: null, cardId: card, stageId: v.stageId, instanceId: v.instanceId, amount: 1500, detail: "requested=1500;absorbed=0" });
            if (["snowball_toss", "freeze_pop", "blizzard"].includes(card)) for (const v of victims) list.push({ type: "act_frozen", seat: null, stageId: v.stageId, instanceId: v.instanceId });
            if (card === "startle_horn") for (const v of victims) list.push({ type: "act_startled", seat: null, stageId: v.stageId, instanceId: v.instanceId });
            if (card === "encore_flowers") list.push({ type: "act_encored", seat, cardId: card, stageId, instanceId: target, amount: 4000 });
            const moved = card === "shove" ? [target, (stageId + 1) % 3] : pulled ? [pulled.instanceId, stageId] : null;
            if (moved) list.push({ type: "act_moved", seat, cardId: card, stageId: moved[1], instanceId: moved[0] });
            list.push({ type: "crowd_pop_resolved", seat, cardId: card, stageId, amount: 3000 });
            const hold = card === "freeze_pop" ? 6000 : card === "blizzard" ? 5000 : card === "snowball_toss" ? 2000 : 0, tail = TRICK_TAIL[card] || 3200;
            const hitIds = new Set(victims.map(v => v.instanceId));
            acts = acts.map(a => {
                let b = a;
                if (hitIds.has(a.instanceId)) b = { ...b, remainingShowMs: b.remainingShowMs - 1500 };
                if (hold && hitIds.has(a.instanceId)) b = { ...b, frozenUntilMs: t1 + hold };
                if (card === "startle_horn" && hitIds.has(a.instanceId)) b = { ...b, startledUntilMs: t1 + 1500 };
                if (moved && a.instanceId === moved[0]) b = { ...b, stageId: moved[1] };
                return b;
            });
            const zones = card === "amp_up" || card === "stink_cloud" ? [{ stageId, owner: seat, sourceCardId: card, expiresAtMs: t1 + tail,
                cutMsPerSecond: card === "stink_cloud" ? 1000 : 0, ampMilliHypePerSecond: card === "amp_up" ? 800 : 0, level: 7 }] : [];
            await H.emitEvents(list.map(e => ({ ...e, timeMs: t1, cardId: e.cardId == null ? e.cardId : num[e.cardId] ?? e.cardId })));
            await snap(null, zones);
            windows.push({ name: card, a: w0, b: w0 + tail });
            ms += tail;
        }
        await at(ms + 300);
        recording = false;
        const end = performance.now();
        glt.phase = "other";
        acts = board0(clock());
        await snap().catch(() => {});
        const read = list => {
            if (!list.length) return { frames: 0 };
            const d = list.slice().sort((x, y) => x - y), sum = list.reduce((x, y) => x + y, 0), q = p => Math.ceil(d[Math.min(d.length - 1, Math.ceil(d.length * p) - 1)]);
            return { frames: list.length, fps: r1(list.length * 1000 / sum), p95: q(0.95), p99: q(0.99), longest: Math.ceil(d[d.length - 1]),
                over33: list.filter(x => x > 33.4).length, over50: list.filter(x => x > 50).length };
        };
        const per = Object.fromEntries(windows.map(w => [w.name, []])), perAim = [], gaps = [];
        let skipped = 0;
        for (let i = 1; i < stamps.length; i++) {
            const g = stamps[i] - stamps[i - 1], t = stamps[i];
            if (g >= 1000) { skipped++; continue; }
            if (t < T) continue;
            const w = windows.find(x => t >= x.a && t < x.b);
            if (w) { per[w.name].push(g); continue; }
            if (aims.some(x => t >= x.a && t < x.b)) perAim.push(g); else if (t < end) gaps.push(g);
        }
        let drawnNow = null; try { drawnNow = M.parkRenderer(M.parkMatchId?.()); } catch (_) {}
        return { on: onNow(), hash: hashNow(), keep: keepNow(), looks: looks(), start, fx: fxLooks(), tk: read(windows.flatMap(w => per[w.name])), aim: read(perAim), gaps: read(gaps),
            each: Object.fromEntries(windows.map(w => [w.name, read(per[w.name])])), cast: windows.length, notCast, skipped,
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
        const H = await waitFor(() => window.__harness && (window.__harness.ready === true || window.__harness.bootError) && window.__harness, 120000, "the game to start");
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
        if (cfg.arm === "gpu") {
            try { await waitFor(() => typeof M.parkGl !== "function" || M.parkGl() !== "pending", 90000, "the GPU stage"); } catch (e) { errors.push(String(e.message)); }
            stageMs = Math.round(performance.now() - T0);
        }
        glt.phase = "other";
        const startGl = { n: glt.start.n, ms: r1(glt.start.ms), max: r1(glt.start.max) };
        badge(cfg.label ? cfg.label + ": starting" : "starting");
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
            const play = await playMatch(H, M, cards, { worst: cfg.kind === "worst", big: cfg.kind === "big", quiet: cfg.kind === "scale" || cfg.kind === "touch" || cfg.kind === "trick",
                warmSecs: cfg.kind === "scale" || cfg.kind === "touch" || cfg.kind === "big" ? 0 : cfg.warm, abil: cfg.ab && cfg.kind === "busy" });
            badge(cfg.label ? cfg.label + ": warming up" : "warming up");
            /* (the Adreno 610 check: the lowest rung held from the board's first frames, so the warm pass asks its pictures) */
            let adTimer = null;
            if (cfg.ad === "bottom") {
                forceBottom();
                adTimer = setInterval(() => { let v = null; try { v = window.RR?.Match?._parkView; } catch (_) { } if (v) { forceBottom(); clearInterval(adTimer); adTimer = null; } }, 250);
            }
            try { await waitFor(() => play.warmDone(), (cfg.warm + 20) * 1000, "the cast"); } catch (_) {}
            const quietSince = () => performance.now() - lastResource >= 1500;
            const tw = performance.now();
            try { await waitFor(quietSince, 25000, "the pictures"); } catch (_) { result.picturesStillComing = true; }
            result.warmMs = Math.round(performance.now() - tw);
            if (cfg.kind === "nodraw") {
                try { M.paintParkBoard = function () {}; } catch (_) {}
                const css = document.createElement("style"); css.textContent = "#m-board canvas,.gpu-stage{visibility:hidden!important}"; document.head.appendChild(css);
            }
            /* (read before the settling, so the probe's own cost never lands in the measured window) */
            result.warmFrames = warmProbe.stop();
            result.heldWarm = heldNow(M);
            if (cfg.ad === "bottom") { if (adTimer) clearInterval(adTimer); forceBottom(); result.adHeld = adHeld; }
            badge(cfg.label ? cfg.label + ": settling" : "settling");
            await sleep(cfg.settle * 1000);
            if (cfg.kind === "scale") { badge(""); result.scale = await scaleRun(M); }
            else if (cfg.kind === "cel") {
                badge(cfg.label ? cfg.label + ": measuring, do not touch" : "measuring");
                result.cel = await celRun(H, M, play);
                result.drawn = { rend: result.cel.rend, why: result.cel.why, texMb: result.cel.texMb };
                result.gpu = gpuNow(M);
            }
            else if (cfg.kind === "trick") {
                badge(cfg.label ? cfg.label + ": measuring, do not touch" : "measuring");
                result.trick = await trickRun(H, M, play);
                result.drawn = { rend: result.trick.rend, why: result.trick.why, texMb: result.trick.texMb };
                result.gpu = gpuNow(M);
                /* (the scene's signs, as the busy match reads them: the shipping build's four steps and its deck) */
                result.tides = tidesNow(M);
            }
            else if (cfg.kind === "home") {
                badge(cfg.label ? cfg.label + ": follow the box at the bottom" : "follow the box");
                result.home = await homeRun(M);
                try { const d = M.parkRenderer(M.parkMatchId?.()); result.drawn = d ? { rend: d.rend, why: d.why, scale: d.scale, texMb: d.texMb, texSet: d.texSet, lost: d.lost, restored: d.restored, fallback: d.fallback, faults: d.faults } : null; } catch (_) {}
                result.held = heldNow(M);
                result.tides = tidesNow(M);
                badge("");
            }
            else if (cfg.kind === "touch") { badge(""); result.touch = await touchRun(M, cfg.secs); }
            else if (cfg.kind === "back") {
                badge(cfg.label ? cfg.label + ": graphics reset test, do not touch" : "reset test");
                const b = await backRun(M);
                if (b.after) Object.assign(result, b.after);
                result.back = Object.assign({}, b, { after: null, before: b.before ? { frames: b.before.frames, longTasks: b.before.longTasks, win: b.before.win } : null });
                result.held = heldNow(M);
            }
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
                } else if (cfg.ab) {
                    /* (the card abilities' check: the stage's cue counts over the window [frames drawn with a cue, their
                       draws, the rival's cues in red, frames whose cues did not fit, the most bytes a frame], the
                       abilities fired in it; null counts where the build has no cues, the A arm) */
                    const abNow = () => { try { const st = stageOf(M), a = st && typeof st.abilityReport === "function" ? st.abilityReport() : null; return a ? { ...a } : null; } catch (_) { return null; } };
                    const a0 = abNow(), n0 = play.abFired.n, by0 = { ...play.abFired.by };
                    Object.assign(result, await measure(M, cfg.secs));
                    const a1 = abNow(), d = k => a0 && a1 ? (a1[k] || 0) - (a0[k] || 0) : null;
                    const by = {}; for (const [k, v] of Object.entries(play.abFired.by)) if (v - (by0[k] || 0)) by[k] = v - (by0[k] || 0);
                    result.ab = { on: a1 ? 1 : 0, frames: d("frames"), draws: d("draws"), foe: d("foe"), skipped: d("skipped"), portraits: d("portraits"), peak: a1 ? a1.peak : null,
                        fired: play.abFired.n - n0, by, step: cfg.step || "", cues: cfg.cues || "" };
                } else Object.assign(result, await measure(M, cfg.secs));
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
