//# allFunctionsCalledOnLoad @preserve
/* (the line above, the file's first: THE MATCH'S CODE READ AHEAD, rivals-route-park.js) */
/* The module is a factory since 2026-11-07 (how each card plays, in its details dialog): called once at load for the
   live match's transport (window.HypeRivalsMatch), exactly as the IIFE it was, and again for every card replay
   (window.HypeRivalsMatchReplay.create), which gets a transport of its own -- its own snapshot, cursor, transients and
   page server clock -- fed by recorded engine frames instead of a socket. A replay never opens a connection, never
   repairs a gap, never sounds and never touches the live transport's state. */
(() => {
    "use strict";
    /* The presentation clock (area E, 2026-11-11). Every moment the board shows for a second or two -- a fizzle, the
       celebration of a stage, a Cut, an Encore, a Crowd Pop, a trait signal -- is stamped here and expired by the board
       (rivals.js) on this clock, and so are the short timers of the board itself (the Cut kick, the 2x Energy and
       Sudden Death bands, a Rookie line, the emote pause, the backstop of a pending tile). They all ran on the wall
       clock (Date.now), which moves whenever the time of the phone does: set back by hand or by a network time
       correction, every one of them stayed up for the length of the jump (ten minutes back, ten minutes of FIZZLED, of
       a crown, of a greyed emote button); set forward, they were gone before they were drawn. The monotonic clock alone
       (performance.now) is no cure: it stops while the phone sleeps, so a phone locked mid-match would wake to
       everything that was up when it slept, for whatever was left of it. So this clock runs on the monotonic one,
       anchored to the wall clock once, at load, so its readings still look like Date.now() and meet it where older code
       or a test compares them; and when the page comes back from hidden it adds the time the monotonic clock missed
       while the page was away -- the gap of the wall clock less its own -- and never takes any back, so a sleep passes
       and a wall clock moved back while hidden does not. A page that sleeps without ever being hidden wakes as the
       monotonic clock would. ONE clock for the live match and every card replay: their stamps meet in the same board
       code. The hold is for tests alone (test hooks): a held clock keeps a moment under test on the board while a
       starved runner reads it, with frames, animations and timers running. */
    const presentationClock = (() => {
        const monotonic = () => (typeof performance !== "undefined" && typeof performance.now === "function"
            ? performance.now() : Date.now());
        let anchorMs = Date.now() - monotonic(), away = null, heldMs = null;
        const now = () => heldMs ?? Math.floor(anchorMs + monotonic());
        const leave = () => { if (!away) away = { wallMs: Date.now(), monotonicMs: monotonic() }; };
        const back = () => {
            if (!away) return;
            const missedMs = (Date.now() - away.wallMs) - (monotonic() - away.monotonicMs);
            away = null;
            if (missedMs > 0) anchorMs += missedMs;
        };
        const doc = typeof document === "undefined" ? null : document;
        const win = typeof window === "undefined" ? null : window;
        try {
            doc?.addEventListener?.("visibilitychange", () => (doc.visibilityState === "hidden" ? leave() : back()));
            win?.addEventListener?.("pagehide", leave);
            win?.addEventListener?.("pageshow", back);
        } catch { /* a realm with no page events keeps the monotonic reading */ }
        return Object.freeze({
            now,
            hold() { heldMs = now(); return heldMs; },
            release() { heldMs = null; }
        });
    })();
    window.HypeRivalsPresentationClock = Object.freeze(window.__HYPE_RIVALS_TEST_HOOKS__ === true
        ? presentationClock : { now: presentationClock.now });
    const createHypeRivalsMatch = REPLAY => {

    /* Where the API is. On the web this is the identity function and the two literals below reach
       the wire exactly as they were written; inside a native shell there is no origin of ours to
       resolve against, and the host answers with the absolute API url. It is read through a
       function rather than captured, because this module is loaded before rivals-host.js on no
       path that matters but must not depend on the order either way. */
    function hostUrl(path) {
        try {
            const host = globalThis.HypeRivalsHost;
            if (host && typeof host.url === "function") return host.url(path);
        } catch { /* a frozen or absent global is the web answer */ }
        return path;
    }

    const HEARTBEAT_INTERVAL_MS = 5_000;
    const APP_PING_INTERVAL_MS = 3_000;
    const APP_PING_DEGRADED_RTT_MS = 1_000;
    const APP_PONG_TIMEOUT_MS = 3_000;
    /* How long a connection loss stays silent: one second, the time a card takes to come on (owner,
       2026-10-01; it was half a second from the owner report of 2026-09-24, and three seconds before
       that). A lost link that recovers inside the time the game already spends on every card's
       Entrance is absorbed by the game, and so is a deploy that swaps the worker or a phone that
       changes networks: the rejoin of a live match measured 397 ms at the median on the two-worker
       swap rig, and the half-second window still let the slow tail of those through. The player must
       feel nothing. Nothing about the connection is shown before this -- no banner, no band, no
       toast, no sound, no dimmed hand -- and from here on the reconnect is disclosed as it always
       was, so a catch-up that is about to redraw the board does not arrive unannounced.
       This is the ONE number for that rule: the shell reads it from here for its offline band, and a
       command made during an undisclosed loss waits for the rejoin exactly this long before it tries
       the REST leg instead, so nothing a REST leg could answer is shown inside the window either. */
    const CONNECTION_NOTICE_GRACE_MS = 1_000;
    /* How long a hole in the event stream may hold the board before the authoritative snapshot is
       accepted in its place. The events exist for presentation -- what the acts did on their way
       to the state the snapshot already describes -- so a hole that cannot be filled is a reason
       to lose an animation, never a reason to stop the match. Long enough for five rungs of the
       connection retry ladder plus a heartbeat, so every repair that can work is given its chance
       first. */
    const EVENT_GAP_RESYNC_MS = 8_000;
    /* One missed lifecycle heartbeat plus slack. While REST is still landing authoritative
       snapshots inside this window there is no reconnect to disclose -- the match is being
       carried, only its live delivery is gone. */
    const REST_AUTHORITY_FRESH_MS = 8_000;
    /* The longest a server that has come back stands a match still from any snapshot it sent: its longest wait for the
       players, then its 3-2-1 (RivalsV2DowntimePause MaximumWaitMs and CountdownMs). */
    const SERVER_PAUSE_LONGEST_MS = 13_000;
    function restCarriesAuthority() {
        return moduleState.restCarriedAtMs > 0
            && nowMs() - moduleState.restCarriedAtMs < REST_AUTHORITY_FRESH_MS;
    }
    /* A stalled socket has to be NOTICED before it can be repaired, and in a three-minute
       race every second of not noticing is a second the rival plays unopposed. Keep-alives
       run often enough that four in a row must be lost before the transport is declared
       dead. */
    const SIGNALR_SERVER_TIMEOUT_MS = 5_000;
    const SIGNALR_KEEP_ALIVE_INTERVAL_MS = 1_200;
    /* SignalR's own console lines for what a phone's link does every day, and what this client already answers on its
       own (the ladder, the REST leg, the quiet socket replacement): a page frozen in the background, a socket closed
       with 1006, a negotiation or a start that failed while the network was away, a request that did not reach the
       server. Printed as errors and warnings they read as faults of the game (the console of the colleague's Redmi
       Note 11, 2026-11-20: twenty errors, every one of them one of these), so they go to the console's verbose level,
       where a developer who asks for them still finds them. Anything else SignalR says is printed as before, at its
       own level, in its own format. The levels are SignalR's LogLevel numbers (Warning 3, Error 4, Critical 5).
       "Failed to start the HttpConnection before stop() was called." is this client's own design at work: a socket
       whose start hangs is abandoned by the attempt's bound and started again (its browser socket is closed under it,
       closeConnectingSockets), and the abandoned start says so at Error level (flaky register 229, a hub upgrade 5.2 s
       slow under WebKit load, 2026-11-24). "Failed to start the transport 'WebSockets': ..." is the same design on the page's
       other socket: still opening when the match dials, it is closed to let the match through and opened again seconds later
       (giveUpHubConnects, rivals.js). A new player's match dials within a tenth of a second of it since batch 1125. */
    const SIGNALR_LINK_NOISE = /page is being frozen|WebSocket closed with status code|Failed to complete negotiation|Failed to start the (?:connection|transport)|Error from HTTP request|Connection disconnected with error|Failed to fetch|Server timeout elapsed|stopped during negotiation|underlying connection being closed|connection was stopped|before stop\(\) was called/i;
    const signalRConsoleLogger = Object.freeze({
        log(level, message) {
            const value = Number(level);
            if (!(value >= 3) || value >= 6) return;
            const text = String(message ?? "");
            const line = `[${new Date().toISOString()}] ${["Trace", "Debug", "Information", "Warning", "Error", "Critical"][value]}: ${text}`;
            try {
                if (value < 5 && SIGNALR_LINK_NOISE.test(text)) console.debug(line);
                else if (value >= 4) console.error(line);
                else console.warn(line);
            } catch (_) { }
        }
    });
    const COMMAND_ACK_TIMEOUT_MS = 5_000;
    /* A socket can stay open and stop answering (owner video, 2026-11-08: an installed iPhone app
       whose three plays flashed "sending" for fifteen seconds while the keep-alives went on both
       ways, so no timeout fired and nothing was disclosed). The hub runs one invocation per
       connection at a time (MaximumParallelInvocationsPerClient = 1), so one invocation the server
       never answers holds every play, ping and beat behind it, and the play's hub leg used to wait
       for its invoke with no bound at all: the 5 s acknowledgement timer above only started once
       the invoke had come back. Two bounds now, both counted from the moment the call was asked
       (owner, 2026-11-08: "Isn't 5 s too long? You'll lose in the game this way"):
       - a play with no reply on the socket after about a second -- the time a card takes to come
         on -- goes over REST as well, under the same command id, so the server runs it once
         whichever copy arrives first; a link this page has measured as slow gets two of its round
         trips instead, so a slow socket that is answering is not doubled on every play;
       - any reply three seconds late (three round trips on a measured slow link) -- a play's or
         the app ping's -- means the socket answers nothing, and it is replaced at once, quietly:
         plays meanwhile go over REST, and a replacement that fails to connect is a real loss and
         is disclosed the ordinary way. */
    const COMMAND_HUB_REPLY_MS = 1_000;
    const COMMAND_HUB_REPLY_RTT_ALLOWANCE = 2;
    const HUB_REPLY_STALL_MS = 3_000;
    const HUB_REPLY_STALL_RTT_ALLOWANCE = 3;
    const V2_EVENT_KINDS = [
        "phase_changed", "horn_reached", "command_accepted", "command_rejected", "card_played",
        "trick_resolved", "trick_fizzled", "act_entered", "act_settled", "act_moved", "act_cut",
        "act_frozen", "act_freeze_expired", "act_startled", "act_startle_expired", "act_encored",
        "act_died", "finale_resolved", "finale_skipped_frozen", "pulse_resolved", "spawn_resolved",
        "burst_resolved", "crowd_pop_resolved", "zone_started", "zone_refreshed", "zone_ended",
        "rate_changed", "meter_checkpoint", "hype_changed", "energy_changed", "draw_scheduled",
        "card_drawn", "draw_blocked", "stage_contested", "stage_contest_resolved", "stage_won",
        "overtime_started", "tiebreak_evaluated", "match_ended"
    ];
    const V2_END_REASONS = [
        "none", "second_ovation", "overtime_ovation", "regulation_ovations", "final_tiebreak", "true_draw", "match_ended"
    ];
    const V2_VISIBLE_FIZZLES = new Set([
        "locked_target_gone_or_illegal", "slip_away", "stage_closed"
    ]);
    const V2_TRANSIENT_MS = 1_900;
    /* The most board receipts kept at a time. Each lives 1.1 s at most, so the list is as long as one busy second: a Grand
       Parade over three stages with every body it ends and their Finales is some thirty. (It was twelve, and that
       second's own bow-outs pushed its Cuts out before the board had drawn them.) */
    const V2_TRANSIENT_EFFECTS_MAX = 48;
    const V2_PROJECTION_PULSE_MS = 250;
    /* A projection drawn this close to a whole pulse ago is due now (startProjectionPulse): a timer's own jitter never
       puts a second pass a few ms behind the first. */
    const V2_PROJECTION_PULSE_SLACK_MS = 30;
    const V2_CONTENT_RETRY_DELAYS_MS = [500, 1_500, 4_000, 10_000];
    /* The reconnect cadence (owner report 2026-09-24, and the owner's correction of the same day:
       the fastest possible reconnect on any loss or change of network). Counted from the moment the
       loss is noticed, attempts start at 250 ms, 750 ms and about 1.75 s, and every later one about
       two seconds after the one before it, for as long as the match is live: never slower, and never
       giving up while the match is on screen. Only the end of the match (D-139) stops it, and only a
       budget refusal the server actually answered stretches it (RATE_LIMIT_* below). At least two
       attempts land inside the first second, which is what makes a deploy swap invisible.
       Each entry is the gap before one attempt, measured from the START of the attempt before it
       (the first from the loss), so an attempt that is slow to fail does not push the next one
       back; the last entry repeats. ONE schedule drives both mechanisms that reconnect: SignalR's
       automatic reconnect takes its delays from here, and the app ladder, which takes over when
       SignalR stops trying, when the server closed the socket without allowing a reconnect, or when
       an attempt has hung, continues the same schedule rather than starting it again. The two never
       attempt at the same time: while SignalR is attempting the ladder only watches it. Gaps from
       the third on spread by up to a tenth either way, so every player a deploy cut off at once does
       not come back in the same instant; the first two stay exact. */
    const CONNECTION_RETRY_DELAYS_MS = [250, 500, 1_000, 2_000];
    const CONNECTION_RETRY_JITTER_RATIO = 0.1;
    /* Attempts are single-flight, and one that has neither connected nor failed -- a dead network can
       leave a socket opening or a handshake pending for tens of seconds -- is abandoned after this
       long, so it never holds the next attempt past the two-second cadence. The one exception is a
       link this page has itself measured as slow: an attempt there gets five of its round trips (a
       connect is four -- TCP, TLS, the upgrade and the hub handshake), up to the ceiling, because a
       bound shorter than a connect can ever take would abandon every attempt and never reconnect. The ceiling
       was 5 s, shorter than the connect of any link slower than 1.25 s a round trip: there every attempt was
       abandoned from the first drop to the end of the match (area C audit, 2026-11-11: 1.5 s round trips, 21
       sockets in 40 s and none joined). It was 10 s from then, which still abandoned every attempt on a link slower
       than 2 s a round trip (in-flight Wi-Fi, a saturated satellite link). It is five round trips of the slowest
       link the app ping can measure now (a pong later than APP_PONG_TIMEOUT_MS reads as missing and measures
       nothing), 15 s, which lets a link of up to 3 s round trips connect (owner, 2026-11-12: "you can increase 2s
       to 3s"). Every link faster than 2 s keeps the bound it had, the floor and the cadence are unchanged, an
       attempt is only held that long on a link measured that slow, and a network that comes back or changes still
       preempts it (reconnectNow). It is not the heartbeat's bound (HEARTBEAT_HUB_LEG_STALE_MS), which stays. */
    const CONNECTION_ATTEMPT_TIMEOUT_MS = 2_000;
    const CONNECTION_ATTEMPT_RTT_ALLOWANCE = 5;
    const CONNECTION_ATTEMPT_TIMEOUT_MAX_MS = CONNECTION_ATTEMPT_RTT_ALLOWANCE * APP_PONG_TIMEOUT_MS;
    /* A ladder attempt asks the shell whether the match is still on before it builds a socket
       (D-139). The answer is worth waiting for only briefly: on a link that swallows requests it
       would hold every attempt behind a request that is never answered. Past this the attempt goes
       ahead, and an answer that the match has ended still stands everything down when it lands. */
    const CONNECTION_AVAILABILITY_WAIT_MS = 500;
    /* The realtime budget (RivalsV2RealtimeHttpIngressLimiter) is sixteen requests a second per
       player in a fixed one-second window, shared by the socket, every hub call but the clock
       sync and the ping, and every realtime REST route. A refusal is policy and says nothing
       about the match or the link, so it is answered by waiting the window out: never by
       rebuilding the socket (a rebuild spends five more requests), never by falling back to REST
       (which spends the same budget), and never by surfacing an error. Consecutive refusals widen
       the wait up to the ceiling, and the jitter keeps two tabs from landing on the same edge
       (D-139). */
    const RATE_LIMIT_BACKOFF_MS = 1_000;
    /* Connects of a start that failed in a row before its readiness receipt goes over REST (sendReadinessOverRest). */
    const REST_READINESS_AFTER_FAILURES = 2;
    const RATE_LIMIT_BACKOFF_MAX_MS = 6_000;
    const RATE_LIMIT_JITTER_MS = 400;
    /* Refusals further apart than this are separate bursts, and each starts again from one window. */
    const RATE_LIMIT_STREAK_RESET_MS = 10_000;
    /* iOS fires visibilitychange, focus, pageshow and resume within a few milliseconds of the
       same return to the foreground, and each one used to start its own superseding heartbeat --
       four REST posts in one burst on exactly the link that was already struggling (D-139). */
    const LIFECYCLE_RESUME_COALESCE_MS = 1_000;
    const ASSET_DEADLINE_REFRESH_RETRY_DELAYS_MS = [0, 500, 1_500];
    /* The REST leg out of staging: the only exit that does not need a hub push, so it runs for the
       whole staging window and asks matches/current -- a profile read, a pointer cleanup with a
       save, terminal delivery and a full match summary -- every time it fires. The hub push is the
       fast path and this is the floor under it, and a floor does not have to beat a second: at two
       seconds a staging window still gets more than twenty asks, and a player whose socket is dead
       waits at worst one extra second for a readiness flip that the server takes far longer than
       that to produce. The INITIAL delay is a different quantity and stays where it is -- it is
       the first-response latency of the leg, it fires once, and it is nobody's poll. */
    const ASSET_READY_POLL_INTERVAL_MS = 2_000;
    const ASSET_READY_INITIAL_POLL_DELAY_MS = 250;
    /* How long a match with no board yet may wait on an exchange of its OWN before the socket
       carrying it is treated as stalled and replaced (owner report 2026-10-01: the VS card held
       Preparing your match for good, and the match started the moment the player left the app and
       came back). Two exchanges are bounded: the readiness receipt (connect, clock sync, the
       AssetReady answer) and, once the match is ready, the join (JoinMatch, then the first
       snapshot). Waiting on the RIVAL is neither, and is never bounded here.
       Either exchange could hang for good while the page stayed visible. A first connect has no
       attempt deadline, and the hub runs one invocation per connection at a time
       (MaximumParallelInvocationsPerClient = 1), so an AssetReady the server is slow to answer
       queues every later Heartbeat, Ping and JoinMatch behind it while the keep-alive goes on
       arriving and the socket reads healthy: no close, no ladder, no readiness poll (that is armed
       by the AssetReady answer) and no REST heartbeat (that waits for the hub one). Only the
       foreground handler ever replaced such a socket, which is why leaving the app and coming back
       started the match. The visible page now does the same thing by itself: the same immediate
       attempt a return to the foreground makes, with the readiness poll armed beside it. Long
       enough for a connect on a slow link plus a handshake (on a link slower than 2 s a round trip a
       socket that has opened by then is let finish, openedSocketHoldMs), far inside the server's 120 s
       readiness window, and nothing is shown for it: there is no board yet, so no reconnect episode
       is opened. */
    const PRESTART_ATTACH_TIMEOUT_MS = 10_000;
    /* Replacing a socket abandons the exchange it carried, and the server cancels it with the
       connection. A server that is only SLOW -- a contended readiness transaction that would have
       answered in twelve seconds -- would then be asked again and cut off again at ten, for good.
       So every replacement doubles the bound for the next exchange of the same match, up to this:
       a stuck socket is still replaced at ten seconds, and a slow server is given the time it
       needs on the next one. */
    const PRESTART_ATTACH_TIMEOUT_MAX_MS = 40_000;
    /* A heartbeat whose hub leg was never answered -- an invocation queued behind a stalled one, or
       one sent on a socket that was abandoned rather than closed -- used to hold every later beat
       off for as long as it went unanswered, REST leg included, because only a return to the
       foreground superseded it. A hub leg two beats old is retired the same way. Only the hub leg:
       a REST leg is bounded by its own request timeout, and retiring it early would only stack a
       second request on a server that is already slow. */
    const HEARTBEAT_HUB_LEG_STALE_MS = 2 * HEARTBEAT_INTERVAL_MS;
    const INITIAL_JOIN_FAILURE_LIMIT = 3;
    const HUB_AFFINITY_REPAIR_MAX_ATTEMPTS = 3;
    const CONNECTION_STOP_GRACE_MS = 250;
    const CONNECTION_STOP_RETRY_DELAYS_MS = [0, 50, 150, 500, 1_000, 2_000, 5_000];
    const CONNECTION_STOP_MAX_ATTEMPTS = CONNECTION_STOP_RETRY_DELAYS_MS.length;
    const CONNECTION_STOP_ATTEMPT_TIMEOUT_MS = 1_000;
    const CONNECTION_STOP_DEADLINE_MS = 30_000;
    /* How long the screen stays held with no news of the match, and the touches that may ask for it again after a
       refusal (THE SCREEN DURING A MATCH). */
    const SCREEN_HOLD_LAPSE_MS = 60_000;
    const SCREEN_HOLD_CHECK_MS = 15_000;
    const SCREEN_HOLD_TOUCH_ASKS = 3;
    /* The longest a socket is kept for the result the server pushes behind the final board (stopAfterFinalResult): the
       ended board, a second full snapshot, comes ahead of it, and on a slow link that is seconds. */
    const FINAL_RESULT_HOLD_MS = 10_000;
    const EMOTE_COMMAND_DEDUPE_LIMIT = 128;
    const CONNECTION_EVENT_NAMES = Object.freeze([
        "Snapshot", "Resume", "Events", "CommandAccepted", "CommandRejected", "Emote",
        "MatchEnded", "TerminalResult", "AssetReadinessChanged", "MatchReady", "MatchStartCancelled"
    ]);
    const PRESENTATION_PHASE_IDS = Object.freeze(["opening_act", "main_event", "grand_finale"]);

    function clampPercent(value) {
        return Math.max(0, Math.min(100, Number(value) || 0));
    }

    function validatePresentationPhaseCurve(value) {
        if (!Array.isArray(value) || value.length !== PRESENTATION_PHASE_IDS.length) return null;
        const phases = [];
        let expectedStartMs = 0;
        for (let index = 0; index < value.length; index += 1) {
            const raw = value[index];
            const id = String(raw?.id || "");
            const startMs = Number(raw?.start_ms);
            const endMs = Number(raw?.end_ms);
            const energyMultiplier = Number(raw?.energy_multiplier);
            if (id !== PRESENTATION_PHASE_IDS[index]
                || !Number.isSafeInteger(startMs)
                || !Number.isSafeInteger(endMs)
                || !Number.isSafeInteger(energyMultiplier)
                || startMs !== expectedStartMs
                || endMs <= startMs
                || energyMultiplier <= 0) {
                return null;
            }
            phases.push(Object.freeze({
                id,
                start_ms: startMs,
                end_ms: endMs,
                energy_multiplier: energyMultiplier
            }));
            expectedStartMs = endMs;
        }
        return Object.freeze(phases);
    }

    function presentationPhaseAt(curve, timeMs) {
        const phases = validatePresentationPhaseCurve(curve);
        const normalizedTimeMs = Number(timeMs);
        if (!phases || !Number.isSafeInteger(normalizedTimeMs) || normalizedTimeMs < 0) return null;
        return phases.find(phase => normalizedTimeMs >= phase.start_ms && normalizedTimeMs < phase.end_ms) || null;
    }

    /* A match may run an Energy curve of its own: a 2x Energy friendly is x2 from the first second
       to the last, overtime included. The server sends the multiplier of each authored phase with
       every snapshot, and only the multipliers are taken from it -- the phase ids and bounds stay the
       authored ones, so the phase words and the music keep their meaning. Anything but exactly one
       positive integer per phase is ignored and the authored curve stands, which is also what a
       server that sends no curve at all gets.
       The staged First Show starts its clock late, at its coach overlay's clock_zero_ms, and every clock boundary moves
       with it (ClockAt on the server), the Energy phases as much as the horn (regulationEndMs, the same rule):
       the opening runs from 0 to the zero plus its authored end and each later phase from the zero plus its own start,
       which is still one curve from 0 with no gap. On engine time the lesson's bar was projected at x2, and its music
       moved on, a whole opening before the server's x2. */
    function normalizeEnergyPhaseMultipliers(value) {
        if (!Array.isArray(value) || value.length !== PRESENTATION_PHASE_IDS.length) return null;
        const multipliers = value.map(Number);
        return multipliers.every(multiplier => Number.isSafeInteger(multiplier) && multiplier > 0)
            ? Object.freeze(multipliers)
            : null;
    }

    function phaseCurveFromContext(ctx, multipliers = null, clockZeroMs = 0) {
        const authored = validatePresentationPhaseCurve(ctx?.state?.pack?.rules?.phases);
        const zero = Number(clockZeroMs);
        const curve = authored && Number.isSafeInteger(zero) && zero > 0
            ? validatePresentationPhaseCurve(authored.map((phase, index) => ({
                ...phase,
                start_ms: index === 0 ? phase.start_ms : phase.start_ms + zero,
                end_ms: phase.end_ms + zero
            }))) || authored
            : authored;
        const own = normalizeEnergyPhaseMultipliers(multipliers);
        if (!curve || !own) return curve;
        return validatePresentationPhaseCurve(curve.map((phase, index) => ({
            ...phase,
            energy_multiplier: own[index]
        })));
    }

    function wireUtcMs(value) {
        const numeric = typeof value === "number"
            ? value
            : typeof value === "string" && /^\d+$/.test(value.trim()) ? Number(value) : Number.NaN;
        return Number.isFinite(numeric) && numeric > 0
            ? numeric
            : Date.parse(String(value || ""));
    }

    // This anchor is page-lifetime state, not match-continuity state. REST
    // idempotency receipts can be replayed byte-for-byte with an older server
    // timestamp, so observations may advance this clock but never rewind it.
    const pageServerClock = {
        anchorUnixMs: null,
        anchorClientMs: null
    };

    function currentServerTimeMs(clientNowMs = nowMs()) {
        if (!Number.isFinite(pageServerClock.anchorUnixMs)
            || !Number.isFinite(pageServerClock.anchorClientMs)) {
            return null;
        }
        return pageServerClock.anchorUnixMs
            + Math.max(0, clientNowMs - pageServerClock.anchorClientMs);
    }

    function observeServerTime(value, observedAtClientMs = nowMs(), transitAdjustmentMs = 0) {
        const sampledUnixMs = wireUtcMs(value);
        const clientMs = Number(observedAtClientMs);
        const adjustmentMs = Number(transitAdjustmentMs);
        if (!Number.isFinite(sampledUnixMs)
            || !Number.isFinite(clientMs)
            || !Number.isFinite(adjustmentMs)
            || adjustmentMs < 0) {
            return false;
        }

        const candidateUnixMs = sampledUnixMs + adjustmentMs;
        const projectedUnixMs = currentServerTimeMs(clientMs);
        if (Number.isFinite(projectedUnixMs) && candidateUnixMs < projectedUnixMs) {
            return false;
        }

        pageServerClock.anchorUnixMs = candidateUnixMs;
        pageServerClock.anchorClientMs = clientMs;
        return true;
    }

    const moduleState = {
        matchId: "",
        desiredMatchId: "",
        // Matches the shell has committed an authoritative final result for.
        // See matchIsOver: a result can reach the screen without this socket
        // ever seeing a final snapshot.
        terminalMatchIds: new Set(),
        connection: null,
        /* The socket opened while the search runs, before there is a match to put on it (warmConnection, THE SOCKET
           AHEAD OF THE MATCH): taken by the match the search finds, or let go. */
        standby: null,
        /* When this match's start reached each step, on the page's clock (startTimes, THE WAIT BEFORE A MATCH'S STEPS). */
        startTimes: null,
        starting: null,
        connectionTransition: null,
        connectionIntentPromise: null,
        connectionIntentGeneration: 0,
        intentionallyStoppedConnections: new WeakSet(),
        connectionStopPromises: new WeakMap(),
        /* The browser sockets of a connection that have not opened yet (closeConnectingSockets). */
        connectingSockets: new WeakMap(),
        lingeringConnections: new Set(),
        abandonedConnections: new WeakSet(),
        abandonedConnectionCount: 0,
        snapshot: null,
        events: [],
        error: "",
        transientFizzle: null,
        transientCelebrations: [],
        /* How long a stage won's celebration stands: V2_TRANSIENT_MS, or about 4 s while the park match board draws the
           match (D-204: its Standing Ovation stands about 4 s, with the game's words on its ribbon; setCelebrationMs). */
        celebrationMs: 0,
        transientEffects: [],
        traitEvents: [],
        transientTimer: 0,
        lastJoinMatchId: "",
        joinInFlight: null,
        joinInFlightConnection: null,
        joinInFlightMatchId: "",
        joinFlightToken: null,
        joinHubRejected: false,
        awaitingAssetReady: false,
        matchReady: false,
        assetReceiptMatchId: "",
        assetDeadlineTimer: 0,
        /* The bound on an exchange of its own that a match with no board is waiting on, and the
           connection it was armed for (PRESTART_ATTACH_TIMEOUT_MS). */
        attachWatchdogTimer: 0,
        attachWatchdogConnection: null,
        /* How many stalled sockets this match has had replaced (PRESTART_ATTACH_TIMEOUT_MAX_MS). */
        attachStallMatchId: "",
        attachStallCount: 0,
        finalNotifiedMatchId: "",
        /* The instant the edge last answered for a server that is down (originDownStatus), while the
           socket was down too; 0 otherwise. The server stands the match still while it is away
           (2026-10-28), so the board is not carried on through it. */
        originDownSinceMs: 0,
        /* The first 503 the server wrote in its own JSON to a heartbeat while the socket was down, or 0: how long
           it has refused to run the match here, which only a refusal that outlasts a handoff makes an outage
           (originDownStatus). */
        serverRefusedSinceMs: 0,
        reconnecting: false,
        reconnectEpisode: 0,
        reconnectEpisodeActive: false,
        reconnectEpisodeMatchId: "",
        reconnectSnapshotReceived: false,
        reconnectStartedAtMs: 0,
        reconnectVisibilityTimer: 0,
        reconnectVisibilityExposed: false,
        reconnectReadyWaiters: new Set(),
        audioJoinSuppressionMatchId: "",
        pulseTimer: 0,
        pulseMatchId: "",
        /* The pulse's catch-up (startProjectionPulse), and the monotonic instant the board last drew the match. */
        pulseCatchUp: 0,
        projectedAtMs: -Infinity,
        /* The board draw a live Events frame owes, until the Snapshot sent behind it draws it (renderEventsNextFrame). */
        eventsRender: null,
        retryTimer: 0,
        retryRepairsHubAffinity: false,
        /* The armed rung only watches SignalR's own loop (it attempts nothing while that loop runs). */
        retryWatchesAutomatic: false,
        /* Attempts made in this reconnect episode, which is the index of the next gap in the shared
           schedule; when the latest ladder attempt started (the next gap runs from there); when that
           attempt is abandoned if it has not connected; and a generation that retires an attempt
           a newer one has replaced while it was still waiting. */
        connectionRetryAttempt: 0,
        connectionAttemptAtMs: 0,
        connectionAttemptDeadlineAtMs: 0,
        connectionAttemptGeneration: 0,
        /* The socket an attempt has connected and is still rejoining on (its clock sync, readiness receipt and
           JoinMatch), and when that rejoin is given up: a rung that lands inside it waits instead of tearing it down. */
        handshakeConnection: null,
        handshakeBegunAtMs: 0,
        /* When the ladder attempt that owns connectionAttemptDeadlineAtMs began, and when a connect no attempt owns (a
           match's first) did: how long either still has is read from these as the link is measured. And what a new
           reading asks of the connect in flight (startConnectionWithin). */
        connectionAttemptBegunAtMs: 0,
        untimedConnectBegunAtMs: 0,
        recheckConnect: null,
        /* When the device last asked for an attempt at once (its network came back or changed, or
           the page returned to the foreground with the socket down), and what it last said its
           network was. */
        immediateAttemptAtMs: -Infinity,
        networkSignature: "",
        /* Where SignalR's own automatic reconnect is in the shared schedule: how many attempts it
           has asked for in this loop, and when the latest of them was due to start. */
        automaticReconnectRetries: 0,
        automaticReconnectAttemptAtMs: 0,
        /* REST commands sent while the socket was down. The socket coming back ends them, so a play
           held on a request that is not answering is sent again, at once, over the live socket. */
        restCommandAborts: new Set(),
        rateLimitedUntilMs: 0,
        rateLimitStreak: 0,
        lastLifecycleResumeAtMs: -Infinity,
        initialJoinFailureCount: 0,
        initialJoinFailed: false,
        connectionTerminal: false,
        hubAffinityRepairMatchId: "",
        hubAffinityRepairAttempts: 0,
        hubAffinityRepairRequestedMatchId: "",
        hubAffinityRepairInFlight: null,
        heartbeatTimer: 0,
        lifecycleHandlers: null,
        endNetworkWatch: null,
        heartbeatMatchId: "",
        heartbeatInFlight: false,
        heartbeatHubRejected: false,
        heartbeatFlightToken: null,
        /* When the flight in progress sent its hub Heartbeat, while that leg is still unanswered. */
        heartbeatHubLegSinceMs: 0,
        /* The hold the page puts on every beat while a request that may end the match is on its way (holdHeartbeat). */
        heartbeatHold: null,
        appPingTimer: 0,
        appPingWatchdogTimer: 0,
        appPingInFlight: false,
        appPingFlightToken: null,
        appPingRttMs: null,
        /* The link's last two round trips, whatever measured them (noteLinkRtt), kept when the quality above clears its
           own reading: a reconnect's connect is bounded by them. And how many answers have measured it since the match
           lost its socket. */
        linkRttsMs: [],
        linkAnswers: 0,
        connectionQuality: "unknown",
        /* Replies this page is still waiting for on its socket (a play's, the app ping's), each
           with the connection and the instant it was asked (COMMAND_HUB_REPLY_MS). */
        hubReplyWaits: new Set(),
        /* The socket that left a reply HUB_REPLY_STALL_MS late: it takes no more calls and is
           being replaced. Cleared with the connection. */
        unansweredHubConnection: null,
        commandSequence: 0,
        pendingCommandAcks: new Map(),
        eventCursor: 0,
        /* Instant Hype the server has already granted and this client has already been told
           about, but which is not in the snapshot on screen yet. Every entry carries the event
           sequence that produced it and is discarded the moment a snapshot at or past that
           sequence lands, so this reconciles an authoritative fact forward by one message --
           it never predicts one. See applyHypeReconciliation. */
        hypeReconciliation: [],
        eventGap: false,
        eventGapAtMs: 0,
        restCarriedAtMs: 0,
        /* The last stopConnection kept the match (commandMatchHeld). */
        stopPreservesMatch: false,
        /* The socket of an ended match, kept for its result (stopAfterFinalResult). */
        finalHoldTimer: 0,
        socketStoodForCommandId: "",
        /* The rival's emotes that came ahead of this page's first board (holdEmoteForBoard). */
        emotesForBoard: [],
        /* The connects of a match with no board yet that failed in a row (noteStartConnectLost), and whether the socket
           its search asked for had failed before it. */
        startTrouble: null,
        standbyConnectFailed: false,
        /* The shell context of a search that asked for its socket while the match before it still held one
           (openWantedStandby). */
        standbyWanted: null,
        v2ContentStatus: "idle",
        v2ArtStatus: "idle",
        v2ContentStarting: null,
        v2ContentStartingGeneration: -1,
        v2ContentGeneration: 0,
        v2ContentRetryAttempt: 0,
        v2ContentRetryTimer: 0,
        v2ContentRevision: 0,
        v2CardDefs: new Map(),
        artByCardId: new Map(),
        phaseCurve: null,
        lastEmoteKey: "",
        lastEmoteReceivedAtMs: 0,
        seenEmoteCommandIds: new Set(),
        seenEmoteCommandOrder: [],
        seenEmoteOutboxSignatures: new Map(),
        renderContext: null
    };

    /* `commandId` lets a caller deliver ONE play more than once. A play made while the link is
       down is retried until it lands (D-131), and a retry must carry the id of the first try:
       if that try did reach the server and only its answer was lost, the same id returns the
       receipt the server already journalled, where a fresh id would be refused as a second play
       of a card the server has already spent. */
    /* `targetCardId` names the card of the performer a ride match's player aimed at. That match runs ahead on the phone, so
       a number it aims at can be another performer's by the server's count: the server refuses the play then. */
    async function playCard(ctx, cardId, stageId, targetInstanceId = null, commandId = null, targetCardId = null) {
        const matchId = ctx.state.currentMatch?.match?.match_id || ctx.state.currentMatch?.match?.id || moduleState.matchId;
        const normalizedCardId = normalizeCardId(cardId);
        const normalizedStageId = normalizeCommandStageId(stageId);
        const normalizedTargetInstanceId = normalizeTargetInstanceId(targetInstanceId);
        if (!matchId || normalizedCardId == null || normalizedStageId == null) return;
        if (targetInstanceId != null && targetInstanceId !== "" && normalizedTargetInstanceId == null) return;
        const request = {
            command_id: typeof commandId === "string" && /^hype_[A-Za-z0-9_]{1,120}$/.test(commandId)
                ? commandId
                : nextCommandId(),
            card_id: normalizedCardId,
            stage_id: normalizedStageId
        };
        if (normalizedTargetInstanceId != null) request.target_instance_id = normalizedTargetInstanceId;
        const seenCardId = normalizedTargetInstanceId != null && Number.isSafeInteger(targetCardId) ? targetCardId : null;
        if (seenCardId != null) request.target_card_id = seenCardId;
        const response = await sendCommand(
            ctx,
            matchId,
            "PlayCard",
            [matchId, {
                CommandId: request.command_id,
                CardId: normalizedCardId,
                StageId: normalizedStageId,
                TargetInstanceId: normalizedTargetInstanceId,
                ...(seenCardId != null ? { TargetCardId: seenCardId } : {})
            }],
            "play-card",
            request);
        if (response?.accepted && matchIntentIsCurrent(matchId) && !moduleState.snapshot?.is_final) renderOwedUpdate(ctx);
        /* Never awaited: the answer is in, and a connect still under way (up to fifteen seconds on a very slow link) used
           to hold it back. A card refused over REST stayed on the stage that long, and a play with no answer waited it
           out before it was sent again (round 3 audit, 2026-12-25). A connect that fails answers for itself. */
        if (matchIntentIsCurrent(matchId) && !moduleState.snapshot?.is_final) void ensureConnection(ctx, matchId);
        return response || null;
    }

    function nextCommandId() {
        moduleState.commandSequence = (moduleState.commandSequence + 1) % 1_000_000;
        const cryptoId = window.crypto?.randomUUID?.().replace(/-/g, "")
            || (window.crypto?.getRandomValues
                ? Array.from(window.crypto.getRandomValues(new Uint32Array(2))).map(value => value.toString(36)).join("")
                : "");
        return `hype_${Date.now().toString(36)}_${moduleState.commandSequence.toString(36)}${cryptoId ? `_${cryptoId}` : ""}`;
    }

    async function emote(ctx, emoteId) {
        const matchId = ctx.state.currentMatch?.match?.match_id || ctx.state.currentMatch?.match?.id || moduleState.matchId;
        if (!matchId || !emoteId) return;
        const commandId = nextCommandId();
        const send = () => sendCommand(
            ctx,
            matchId,
            "Emote",
            [matchId, { CommandId: commandId, EmoteId: String(emoteId) }],
            "emote",
            { command_id: commandId, emote_id: emoteId });
        let response = await send();
        // The socket came back and ended the REST request this emote was on: once
        // more, over the socket and under the same id, as a play is (deliverPlay in
        // rivals.js). The server answers an id it has already taken as taken.
        if (response?.rejoined) response = await send();
        if (response?.accepted
            && response.transport === "rest"
            && matchIntentIsCurrent(matchId)) {
            // The REST transport has no server-pushed envelope for the sender's
            // own emote, so carry the authoritative absolute expiry the command
            // receipt returned. Without it the shared render path -- which now
            // refuses every envelope lacking a live expiry -- drops this echo.
            applyEmoteEnvelope(ctx, {
                matchId,
                commandId,
                emoteId,
                sender: "self",
                expiresUtcMs: readValue(response, "emoteExpiresUtcMs", "EmoteExpiresUtcMs", "emote_expires_utc_ms")
            });
        }
        // Never awaited, as after a play (playCard): the answer is in.
        if (matchIntentIsCurrent(matchId) && !moduleState.snapshot?.is_final) void ensureConnection(ctx, matchId);
        // The board takes a refused emote back and says why (sendTaunt).
        return response || null;
    }

    function renderServerUpdate(ctx) {
        const mark = window.HypeRivalsFreezeStep;
        const priorStep = mark?.("projection");
        try {
        cancelEventsRender();
        moduleState.projectedAtMs = nowMs();
        ctx?.render?.();
        } finally {
            mark?.(priorStep);
        }
    }

    /* Every delivery is an Events frame with the Snapshot of the same batch right behind it
       (RivalsV2RealtimeDeliveryCoordinator.DeliverPlayerAsync), and each used to draw the whole board:
       onServerUpdate, sync and the clock paint, twice per delivery, the first against the snapshot
       the second immediately replaced (C4-performance-leaks#2, 2026-10-31). A live Events frame now
       applies at once -- cursor, acknowledgements, presentation and sound -- and owes one draw on the
       next frame, which is the first time anything it draws could reach the screen anyway. Any draw
       before that frame pays it, the Snapshot's above all; a frame whose Snapshot never comes (a
       batch superseded on the server, a refused stale snapshot) is drawn on that frame. An engine
       with no animation frames waits a turn of the event loop instead. */
    function renderEventsNextFrame(ctx) {
        if (moduleState.eventsRender) return;
        const owed = { frame: 0, timer: 0 };
        const run = () => {
            if (moduleState.eventsRender !== owed) return;
            moduleState.eventsRender = null;
            renderServerUpdate(ctx);
        };
        moduleState.eventsRender = owed;
        if (typeof window.requestAnimationFrame === "function") owed.frame = window.requestAnimationFrame(run);
        else owed.timer = window.setTimeout(run, 0);
    }

    function cancelEventsRender() {
        const owed = moduleState.eventsRender;
        if (!owed) return;
        moduleState.eventsRender = null;
        if (owed.frame) window.cancelAnimationFrame?.(owed.frame);
        if (owed.timer) window.clearTimeout(owed.timer);
    }

    /* An accepted play is answered three times over: by the command_accepted event and the Snapshot of its batch, by the
       CommandAccepted behind them, and by the receipt its caller waits on. The board is drawn by the Snapshot, and the
       caller draws its own card put down (Match.tryPlay); the other two used to draw the whole board again in the same
       task, before any frame, and never wrote a thing (lighter matches, 2026-12-22: 0 of 18 passes, replayed from two
       recorded matches). They say nothing the board shows, so they draw only what is still owed: an Events frame whose
       Snapshot has not come yet, drawn now as it always was, or an error this answer has just taken away. */
    function renderOwedUpdate(ctx, changed = false) {
        if (changed || moduleState.eventsRender) renderServerUpdate(ctx);
    }

    /* `attemptDeadlineAtMs` bounds the connect of a ladder attempt (CONNECTION_ATTEMPT_TIMEOUT_MS). A
       connect nobody is timing -- the first of a match, or one the player asked for -- is not bounded. */
    function ensureConnection(ctx, matchId, { attemptDeadlineAtMs = 0 } = {}) {
        if (!matchId) return;
        if (!window.signalR) {
            /* The library answered with a 200 and defined nothing. Returning here used to
               strand the match in silence: without the match intent every command is
               superseded, so the socket play is a no-op AND the REST fallback refuses to
               run, while a public error nobody set left the player no retry to press.
               Record the intent, then state the failure the way every other one is stated. */
            moduleState.matchId = matchId;
            moduleState.desiredMatchId = matchId;
            moduleState.initialJoinFailed = true;
            moduleState.error = "rivals.ui.connection_retry";
            renderServerUpdate(ctx);
            return;
        }
        if (moduleState.matchId === matchId && (moduleState.snapshot?.is_final || matchIsOver(matchId))) return;
        if (moduleState.connection
            && moduleState.matchId === matchId
            && moduleState.desiredMatchId === matchId) return moduleState.starting;
        if (moduleState.desiredMatchId === matchId && moduleState.connectionIntentPromise) {
            return moduleState.connectionIntentPromise;
        }

        void ensureV2Content(ctx);
        moduleState.desiredMatchId = matchId;
        const generation = ++moduleState.connectionIntentGeneration;
        const transition = enqueueConnectionTransition(async () => {
            if (!connectionIntentIsCurrent(generation, matchId)) return;
            const continuingMatch = moduleState.matchId === matchId;
            if (moduleState.connection) {
                const stopping = stopTrackedConnection(moduleState.connection, { preserveMatch: continuingMatch });
                await waitForConnectionStopBoundary(stopping);
                if (!connectionIntentIsCurrent(generation, matchId)) return;
            }

            moduleState.matchId = matchId;
            startMatchHeartbeat(ctx, matchId);
            /* Started here, with the match, and not after connection.start() resolves: a rejoin
               that takes eight seconds is eight seconds the board must keep counting through. */
            startProjectionPulse(ctx, matchId);
            startMatchLifecycleWatch(ctx);
            moduleState.audioJoinSuppressionMatchId = matchId;
            /* The page names the audio route a match joins under (2026-10-17 evening): "match", but for a First Show board
               held before its lesson is live, whose match audio waits for that live snapshot (rivals.js, THE FIRST SHOW'S
               MATCH AUDIO). A page that names none joins under "match", as every match did. */
            window.HypeRivalsAudio?.setRoute(typeof ctx.audioRoute === "function" ? ctx.audioRoute() : "match");
            if (!continuingMatch) {
                moduleState.startTimes = { matchId: String(matchId), socket: null, receipt: null, ready: null };
                moduleState.connectionRetryAttempt = 0;
                moduleState.initialJoinFailureCount = 0;
                moduleState.initialJoinFailed = false;
                moduleState.connectionTerminal = false;
                resetHubAffinityRepair();
                moduleState.snapshot = null;
                moduleState.events = [];
                moduleState.eventCursor = 0;
                moduleState.hypeReconciliation = [];
                moduleState.eventGap = false;
                moduleState.eventGapAtMs = 0;
                moduleState.restCarriedAtMs = 0;
                moduleState.appPingRttMs = null;
                moduleState.linkRttsMs = [];
                moduleState.linkAnswers = 0;
                moduleState.connectionQuality = "unknown";
                moduleState.awaitingAssetReady = false;
                moduleState.matchReady = false;
                moduleState.assetReceiptMatchId = "";
                moduleState.attachStallMatchId = "";
                moduleState.attachStallCount = 0;
                moduleState.lastEmoteKey = "";
                moduleState.lastEmoteReceivedAtMs = 0;
                clearTransientPresentation();
            }
            // A disclosed reconnect keeps its public reason across the attempt
            // it just armed, exactly as it keeps the banner itself. Clearing it
            // would report a healthy connection underneath a live spinner.
            moduleState.error = moduleState.reconnectEpisodeActive
                && moduleState.reconnectVisibilityExposed
                ? "rivals.ui.connection_retry"
                : "";
            moduleState.lastJoinMatchId = "";
            moduleState.awaitingAssetReady = false;
            moduleState.matchReady = false;
            moduleState.finalNotifiedMatchId = "";
            moduleState.reconnecting = moduleState.reconnectEpisodeActive
                && moduleState.reconnectVisibilityExposed;
            if (!connectionIntentIsCurrent(generation, matchId)) return;
            const hubOptions = {
                accessTokenFactory: socketTokenFactory(ctx, !continuingMatch),
                transport: signalR.HttpTransportType.WebSockets,
                skipNegotiation: true
            };
            /* What the policy answered as SignalR opened its loop: that first ask comes while the
               connection still reads connected, so onreconnecting records the attempt it scheduled. */
            let openingDelayMs = CONNECTION_RETRY_DELAYS_MS[0];
            const reconnectPolicy = {
                nextRetryDelayInMilliseconds: retryContext => {
                    const retryCount = Math.max(0, Number(retryContext?.previousRetryCount) || 0);
                    const elapsedMs = Math.max(0, Number(retryContext?.elapsedMilliseconds) || 0);
                    if (elapsedMs >= CONNECTION_STOP_DEADLINE_MS) return null;
                    const reconnecting = connection.state === (window.signalR?.HubConnectionState?.Reconnecting || "Reconnecting")
                        && trackedConnectionIsCurrent(connection, generation, matchId);
                    // The shared cadence, each gap counted from the start of the attempt that just
                    // failed, and never inside a window the realtime budget refused.
                    const gapMs = reconnectDelayMs(retryCount);
                    const scheduledMs = reconnecting && retryCount > 0
                        ? Math.max(0, automaticReconnectAttemptStartMs() + gapMs - nowMs())
                        : gapMs;
                    const delayMs = Math.max(rateLimitCooldownMs(), scheduledMs);
                    // An attempt that would land past the absolute deadline is the app ladder's: it
                    // takes it at the same time on the same schedule, rather than SignalR cutting a
                    // gap short to squeeze one more in before it stops.
                    if (retryCount > 0 && elapsedMs + delayMs > CONNECTION_STOP_DEADLINE_MS) return null;
                    if (retryCount === 0) openingDelayMs = delayMs;
                    // Recorded only while SignalR is really reconnecting: an ask made of a live
                    // connection is nobody's attempt.
                    if (reconnecting) {
                        moduleState.automaticReconnectRetries = retryCount + 1;
                        moduleState.automaticReconnectAttemptAtMs = nowMs() + delayMs;
                    }
                    return delayMs;
                }
            };
            /* The socket the search opened (THE SOCKET AHEAD OF THE MATCH), where it is up or on its way: the
               match takes it as its own, with its reconnect policy from here, in place of a new one. */
            const standby = takeStandby(reconnectPolicy);
            const connection = standby ? standby.connection : buildMatchConnection(hubOptions, reconnectPolicy);
            if (!connectionIntentIsCurrent(generation, matchId)) {
                void stopSupersededConnection(connection);
                return;
            }
            moduleState.connection = connection;
            moduleState.untimedConnectBegunAtMs = attemptDeadlineAtMs > 0 ? 0 : nowMs();
            /* A match with no board on this page: its connect, clock sync and readiness receipt
               are bounded from here (PRESTART_ATTACH_TIMEOUT_MS), and a connect the search began is
               bounded from where the search began it. */
            const standbyConnecting = Boolean(standby) && standbyStateIs(connection, "Connecting");
            armAttachWatchdog(ctx, connection, matchId,
                standbyConnecting ? Math.max(0, nowMs() - standby.startedAtMs) : 0);

            const current = () => trackedConnectionIsCurrent(connection, generation, matchId);
            const liveAudioProjection = () => canSonifyLiveProjection(matchId);
            /* Behind a final board the socket is kept for the result and its emotes alone (stopAfterFinalResult). What
               else still comes on it is let by, as it was when that board closed the socket: a board read just before the
               end put the match back in play, and the refusal of a card played as it ended sounded and showed an error
               over the ending (round 3 audit, 2026-12-26). */
            const playing = () => current() && !moduleState.snapshot?.is_final;
            connection.on("Snapshot", snapshot => {
                if (!playing()) return;
                const sonify = liveAudioProjection();
                applySnapshot(ctx, snapshot, false, { sonify });
            });
            connection.on("Resume", resume => {
                if (!playing()) return;
                applyResume(ctx, resume, matchId);
            });
            connection.on("Events", events => {
                if (!playing()) return;
                applyEvents(ctx, events, { render: false });
                renderEventsNextFrame(ctx);
            });
            connection.on("CommandAccepted", receipt => {
                if (!playing()) return;
                const commandId = String(readValue(receipt, "commandId", "CommandId", "command_id") || "");
                settlePendingCommandAck(commandId, { accepted: true, transport: "signalr", receipt });
                const cleared = Boolean(moduleState.error);
                moduleState.error = "";
                renderOwedUpdate(ctx, cleared);
            });
            connection.on("CommandRejected", error => {
                if (!playing()) return;
                const errorCode = readValue(error, "code", "Code") || "rivals.ui.error_generic";
                const commandId = String(readValue(error, "commandId", "CommandId", "command_id") || "");
                /* The hub refuses every call from a socket that has not joined yet with this, before the match or its
                   journal sees the call. It says nothing about the join, and nothing was judged (round 3 audit, below). */
                const joinRequired = errorCode === "rivals.match.join_required";
                // Heartbeat is fire-and-forget on the hub: it rejects by sending this and
                // returning normally, so the invoke resolves and the caller would otherwise
                // record a refresh that never happened. A refusal that names a command answers
                // that play or emote and says nothing about the beat: one that landed while a
                // beat was out used to send the beat again over REST, beside a socket that had
                // just answered it (flaky register 792, 2026-12-22).
                if (moduleState.heartbeatInFlight && !commandId) moduleState.heartbeatHubRejected = true;
                // JoinMatch answers exactly the same way, and a rejected join recorded as a
                // success is the one mistake nothing recovers from -- see joinCurrentMatch. A
                // play refused while a join is out is no refusal of the join either, and neither is
                // join_required: JoinMatch never answers it. It is the answer to a beat that reached
                // the hub just ahead of the join, and read as the join's it threw away a socket that
                // had joined (round 3 audit, 2026-12-25).
                if (moduleState.joinFlightToken && !commandId && !joinRequired) moduleState.joinHubRejected = true;
                /* A play or an emote that reached the socket before its join is not answered (D-131): its id is unspent,
                   so its wait ends here and sendCommand sends the same command over REST, with no cue and nothing said.
                   Taken for the server's answer, a card let go in the round trip between a rebuilt socket and its join
                   went back to the hand without a word (round 3 audit, 2026-12-25). */
                if (joinRequired && commandId) {
                    cancelPendingCommandAck(commandId);
                    return;
                }
                const routeRepairRequired = isHubRouteRepairCode(errorCode);
                if (routeRepairRequired) {
                    // The stale node did not execute the command. Resolve the
                    // correlated wait as transport-unavailable so sendCommand
                    // retries the same idempotent command through REST.
                    cancelPendingCommandAck(commandId);
                } else {
                    settlePendingCommandAck(commandId, {
                        accepted: false,
                        transport: "signalr",
                        error_key: errorCode
                    });
                }
                if (errorCode === "rivals.match.event_cursor_invalid" || errorCode === "event_cursor_invalid") {
                    resetContinuityGeneration();
                }
                const retryableConnectionError = isConnectionUnavailableCode(errorCode);
                moduleState.error = errorCode === "rivals.match.connection_limit"
                    ? errorCode
                    : retryableConnectionError ? "rivals.ui.connection_retry" : errorCode;
                /* The refusal cue and its buzz answer a command the PLAYER made, and a command is what
                   carries an id: PlayCard and Emote are the only hub calls that send one, and the hub
                   names it on every answer to them. A refusal that names none answers a call of the
                   transport's own -- its heartbeat, its join, its readiness receipt, the connection cap
                   -- and is no news for the player's ear or hand. It used to be told as one. The
                   lifecycle heartbeat of a start that has not begun is refused by construction (the
                   socket joins only once the match is ready, and the hub answers a beat from a socket
                   that has joined nothing with join_required), so every healthy start that outlasted
                   the first beat, five seconds in, played the error cue and buzzed on the VS card: 7 of
                   26 starts measured on 2026-10-11. So did a socket SignalR had restored in the middle
                   of a match and that had joined nothing yet, once a match. */
                if (!retryableConnectionError && commandId) {
                    const energyRejected = /(?:energy.*insufficient|insufficient.*energy|not[_-]?enough[_-]?energy)/i.test(String(errorCode));
                    window.HypeRivalsAudio?.trigger(energyRejected ? "match.energy_insufficient" : "ui.command_rejected", {
                        eventId: `rejected:${matchId}:${commandId}`
                    });
                }
                if (routeRepairRequired) requestHubAffinityRepair(ctx, matchId);
                else if (isTerminalMatchCode(errorCode)) {
                    recordTerminalConnectionFailure(ctx, matchId, errorCode);
                    return;
                }
                else if (retryableConnectionError) scheduleConnectionRetry(ctx, matchId);
                renderServerUpdate(ctx);
            });
            connection.on("Emote", envelope => {
                if (!current()) return;
                if (moduleState.snapshot) applyEmoteEnvelope(ctx, envelope);
                else holdEmoteForBoard(envelope);
            });
            connection.on("MatchEnded", snapshot => {
                // The final board is up already: this one says it again, ahead of the result.
                if (!playing()) return;
                const sonify = liveAudioProjection();
                applySnapshot(ctx, snapshot, true, { sonify });
            });
            connection.on("TerminalResult", delivery => {
                if (!current()) return;
                applyTerminalSocialEnvelopes(delivery, ctx);
                Promise.resolve(ctx.onTerminalResult?.(delivery)).catch(() => {});
                // What the socket was kept for.
                if (moduleState.snapshot?.is_final) void stopConnection({ preserveMatch: true });
            });
            connection.on("AssetReadinessChanged", readiness => {
                if (!playing()) return;
                moduleState.awaitingAssetReady = true;
                moduleState.matchReady = false;
                ctx?.onAssetReadinessChanged?.(readiness);
                renderServerUpdate(ctx);
            });
            connection.on("MatchReady", readiness => {
                if (!playing()) return;
                noteStartStep(matchId, "ready");
                clearAssetDeadlineRefresh();
                moduleState.awaitingAssetReady = false;
                moduleState.matchReady = true;
                ctx?.onMatchReady?.(readiness);
                void joinCurrentMatch(connection, matchId).catch(error => {
                    if (!current()) return;
                    if (isRateLimitRefusal(error)) {
                        noteRateLimited(error);
                        moduleState.error = "rivals.ui.connection_retry";
                        scheduleConnectionRetry(ctx, matchId);
                    } else {
                        moduleState.error = connectionErrorCode(error) || "rivals.ui.connection_retry";
                    }
                    renderServerUpdate(ctx);
                });
            });
            connection.on("MatchStartCancelled", cancellation => {
                if (!playing()) return;
                clearAssetDeadlineRefresh();
                moduleState.awaitingAssetReady = false;
                moduleState.matchReady = false;
                void stopConnection();
                ctx?.onMatchStartCancelled?.(cancellation);
            });
            connection.onreconnecting(() => {
                if (!current()) return;
                if (matchIsOver(matchId)) return void stopConnection({ preserveMatch: true });
                beginReconnectEpisode(matchId, ctx);
                noteAutomaticOpen(openingDelayMs);
            });
            connection.onreconnected(async () => {
                if (!current()) return;
                /* SignalR's loop is over; a rejoin that fails from here is taken on by the ladder at
                   the point of the schedule SignalR had reached, not from its first rung again. */
                handAutomaticReconnectToLadder();
                beginReconnectEpisode(matchId, ctx);
                /* The restored socket has joined nothing until a JoinMatch answers on it. The join
                   stamp from the socket that was lost used to survive here, so a rejoin the hub
                   refused (event_cursor_invalid after a worker handoff, join_rate_limited on a
                   flapping link) still read as attached once a REST heartbeat ended the episode:
                   the retry it armed settled on the spot and the player stayed on an unjoined
                   socket, fed only by heartbeats (measured on the swap rig, 2026-09-24). */
                moduleState.lastJoinMatchId = "";
                /* A restored socket of a match with no board hands in its readiness receipt again,
                   and that exchange is bounded exactly as the first one was. */
                armAttachWatchdog(ctx, connection, matchId);
                beginHandshake(connection, matchId);
                let joinInvoked = false;
                try {
                    const clockSync = syncTime(connection, matchId);
                    if (!clockSyncMayOverlapRejoin()) await clockSync;
                    await waitOutRateLimit();
                    if (!current() || moduleState.snapshot?.is_final) return;
                    joinInvoked = true;
                    await stageOrJoinCurrentMatch(connection, ctx, matchId);
                    if (!current() || moduleState.snapshot?.is_final) return;
                    resetV2ContentRetry(ctx);
                    completeReconnectEpisode(matchId);
                    replanRefusedRejoin(ctx, connection, matchId);
                    void sendAppPing(ctx, connection, matchId);
                } catch (error) {
                    endHandshake(connection);
                    if (!current() || moduleState.snapshot?.is_final) return;
                    const errorCode = connectionErrorCode(error);
                    if (isRateLimitRefusal(error)) noteRateLimited(error);
                    if (joinInvoked && recordInitialJoinFailure(errorCode)) {
                        void stopConnection({ preserveMatch: true });
                        renderServerUpdate(ctx);
                        return;
                    }
                    if (isTerminalMatchCode(errorCode)) {
                        void stopConnection({ preserveMatch: true });
                        recordTerminalConnectionFailure(ctx, matchId, errorCode);
                        return;
                    }
                    // Schedule before disclosure: disclosure arms a plain
                    // attempt of its own, and a pending timer would swallow the
                    // route repair this failure actually asked for.
                    scheduleConnectionRetry(ctx, matchId, isHubRouteRepairCode(errorCode));
                    exposeReconnectEpisodeIfDue(matchId, ctx);
                } finally {
                    endHandshake(connection);
                }
                if (!current()) return;
                renderServerUpdate(ctx);
            });
            /* Either SignalR ran its automatic reconnect to the deadline, and the ladder continues its
               schedule from there, or the server closed the socket without allowing a reconnect (a
               worker handing over to its replacement can), and the ladder starts the schedule: 250 ms,
               then 500 ms. */
            connection.onclose(() => {
                if (moduleState.intentionallyStoppedConnections.has(connection)
                    || !current()
                    || matchIsOver(matchId)) return;
                handAutomaticReconnectToLadder();
                beginReconnectEpisode(matchId, ctx);
                scheduleConnectionRetry(ctx, matchId);
            });

            const starting = (async () => {
                let joinInvoked = false;
                try {
                    if (standby) await standbyStartedWithin(standby, attemptDeadlineAtMs);
                    else await startConnectionWithin(connection, attemptDeadlineAtMs);
                    if (!current() || moduleState.snapshot?.is_final) {
                        await stopSupersededConnection(connection);
                        return;
                    }
                    settleConnectionAttempt(attemptDeadlineAtMs);
                    moduleState.untimedConnectBegunAtMs = 0;
                    if (standbyConnecting) {
                        /* Up in time: what is left of the start has a bound of its own. */
                        clearAttachWatchdog(connection);
                        armAttachWatchdog(ctx, connection, matchId);
                    }
                    beginHandshake(connection, matchId);
                    startPulse(ctx, connection, matchId);
                    /* A socket the search opened has synced the clock already (THE SOCKET AHEAD OF THE MATCH): its
                       answer is this connection's, and the readiness receipt goes at once. */
                    if (standby?.syncedRttMs != null) noteLinkRtt(standby.syncedRttMs);
                    const clockSync = standby?.syncedRttMs != null ? null : syncTime(connection, matchId);
                    if (clockSync && !clockSyncMayOverlapRejoin()) await clockSync;
                    noteStartConnected();
                    noteStartStep(matchId, "socket");
                    await waitOutRateLimit();
                    if (!current() || moduleState.snapshot?.is_final) {
                        await stopSupersededConnection(connection);
                        return;
                    }
                    joinInvoked = true;
                    await stageOrJoinCurrentMatch(connection, ctx, matchId);
                    if (!current() || moduleState.snapshot?.is_final) {
                        await stopSupersededConnection(connection);
                    } else {
                        completeReconnectEpisode(matchId);
                        replanRefusedRejoin(ctx, connection, matchId);
                    }
                } catch (error) {
                    endHandshake(connection);
                    if (!current() || moduleState.snapshot?.is_final) {
                        await stopSupersededConnection(connection);
                        return;
                    }
                    // Failed, or given up at its deadline: the next attempt waits only for its gap.
                    settleConnectionAttempt(attemptDeadlineAtMs, { failed: true });
                    moduleState.untimedConnectBegunAtMs = 0;
                    // The ladder owns what happens next, and the next attempt is bounded afresh.
                    clearAttachWatchdog(connection);
                    const errorCode = connectionErrorCode(error);
                    if (isRateLimitRefusal(error)) noteRateLimited(error);
                    if (joinInvoked && recordInitialJoinFailure(errorCode)) {
                        void stopConnection({ preserveMatch: true });
                        renderServerUpdate(ctx);
                        return;
                    }
                    if (isTerminalMatchCode(errorCode)) {
                        void stopConnection({ preserveMatch: true });
                        recordTerminalConnectionFailure(ctx, matchId, errorCode);
                        return;
                    }
                    // A rung that fails while REST is still carrying the match is a
                    // report about live delivery, not about the match. Publishing it
                    // blocks the board on the way to a recovery that already happened.
                    moduleState.error = errorCode === "rivals.match.connection_limit"
                        ? errorCode
                        : restCarriesAuthority() ? moduleState.error : "rivals.ui.connection_retry";
                    scheduleConnectionRetry(ctx, matchId, isHubRouteRepairCode(errorCode));
                    if (!joinInvoked) noteStartConnectLost(ctx, matchId);
                    renderServerUpdate(ctx);
                } finally {
                    endHandshake(connection);
                }
            })();
            moduleState.starting = starting;
        });
        moduleState.connectionIntentPromise = transition;
        transition.then(() => {
            if (moduleState.connectionIntentPromise === transition) moduleState.connectionIntentPromise = null;
        }, () => {
            if (moduleState.connectionIntentPromise === transition) moduleState.connectionIntentPromise = null;
        });
        return transition;
    }

    /* What this client has actually received, in the form a route can take. Every REST payload
       that carries events back is anchored on it: a window that starts anywhere else hands this
       client a hole nothing will fill, which reads as an out-of-date view and freezes the board
       for eight seconds. Sent as a query parameter so no command body -- and no mutation
       receipt built from one -- changes shape. */
    function eventCursorParam() {
        const cursor = Number(moduleState.eventCursor);
        return Number.isFinite(cursor) && cursor > 0 ? Math.floor(cursor) : 0;
    }

    async function sendRestCommand(ctx, matchId, command, body, hubLeftUnanswered = false) {
        if (!commandMatchHeld(matchId) || moduleState.snapshot?.is_final) return null;
        if (!ctx.api) {
            moduleState.error = "rivals.ui.connection_retry";
            renderServerUpdate(ctx);
            return null;
        }

        /* Bounded like the hub leg, and ended by the socket coming back. A request into a link that
           has stopped answering used to hold the play it carried for the whole REST budget --
           fifteen seconds, twice -- while the socket beside it had already rejoined, and the player
           had been told the play would go "as soon as connection recovers". Ended, the command is
           simply not answered yet: its caller delivers it again, under the same id, over the socket. */
        const abort = typeof AbortController === "function" ? new AbortController() : null;
        const inFlight = abort ? { controller: abort, rejoined: false } : null;
        if (inFlight) moduleState.restCommandAborts.add(inFlight);
        try {
            const response = await ctx.api(
                `/rivals/matches/${encodeURIComponent(matchId)}/commands/${command}`
                    + `?afterEventSequence=${eventCursorParam()}`, {
                    method: "POST",
                    body,
                    timeoutMs: COMMAND_ACK_TIMEOUT_MS,
                    ...(abort ? { signal: abort.signal } : {})
                });
            /* The answer belongs to the MATCH, not to the connection intent that was current when
               it was asked. The retry ladder stops and rebuilds the socket with the match
               preserved, and a play queued on a dead link is answered exactly then, as the link
               comes back: discarding that answer made the play go out a second time over the new
               socket, which doubled the recovery burst the realtime budget saw (D-139). The same
               command id makes the resend safe; it was never free. */
            if (moduleState.matchId !== String(matchId) || moduleState.snapshot?.is_final || matchIsOver(matchId)) return null;
            if (response && typeof response === "object") response.transport = "rest";
            if (matchIntentIsCurrent(matchId)) applyCommandResponse(ctx, response, matchId, String(body?.command_id || ""));
            return response;
        } catch (error) {
            if (!matchIntentIsCurrent(matchId) || moduleState.snapshot?.is_final) return null;
            /* Ended because the socket rejoined: not a failure of anything and nothing to report --
               a command that is not answered YET, which its caller sends again straight away. */
            if (inFlight?.rejoined) return { accepted: null, transport: "rest", rejoined: true };
            /* A budget refusal reached the server and was not executed. It is not a reason to
               rebuild a socket that is attached (that spends five more requests of the same
               budget), and not an error to show over a board that is still live (D-139). */
            if (isRateLimitRefusal(error)) {
                noteRateLimited(error);
                if (!connectionAttachedTo(matchId)) {
                    if (!restCarriesAuthority()) moduleState.error = "rivals.ui.connection_retry";
                    scheduleConnectionRetry(ctx, matchId);
                }
                renderServerUpdate(ctx);
                return null;
            }
            const errorCode = error?.message || "rivals.ui.connection_retry";
            const retryable = isRetryableTransportFailure(error, errorCode);
            /* Same reset the hub leg performs. A refused cursor is refused on every transport,
               so retrying with it is retrying with the thing that was refused. */
            if (errorCode === "rivals.match.event_cursor_invalid" || errorCode === "event_cursor_invalid") {
                resetContinuityGeneration();
            }
            /* A request that failed beside a socket that is attached and answering says nothing about that socket. The
               retry it armed opened an episode, the episode made the socket read as not attached (connectionAttachedTo),
               and the rung tore a good link down, with Reconnecting over it (round 3 audit, 2026-12-25). As for a budget
               refusal above, the socket stands. A code that says the match is not to be reached here, or a refused
               cursor, which has just emptied the board, still asks for its rejoin. So does a play that socket took and
               never answered, and one that failed both ways twice: then neither way reaches the match, and the player is
               told so (owner report, 2026-09-24). */
            const commandId = String(body?.command_id || "");
            const socketStands = retryable && !isConnectionUnavailableCode(errorCode) && connectionAttachedTo(matchId)
                && !hubLeftUnanswered && (!commandId || moduleState.socketStoodForCommandId !== commandId);
            if (socketStands) moduleState.socketStoodForCommandId = commandId;
            if (!socketStands) moduleState.error = isConnectionUnavailableCode(errorCode) || retryable
                ? "rivals.ui.connection_retry"
                : errorCode;
            if (isHubRouteRepairCode(errorCode)) requestHubAffinityRepair(ctx, matchId);
            else if (isTerminalMatchCode(errorCode)) {
                recordTerminalConnectionFailure(ctx, matchId, errorCode);
                return null;
            }
            // The command reached no authority. Anything transient must leave
            // an attempt pending, or this rejection is the last thing that ever
            // happens to the match.
            else if (retryable && !socketStands) scheduleConnectionRetry(ctx, matchId);
            renderServerUpdate(ctx);
            return null;
        } finally {
            if (inFlight) moduleState.restCommandAborts.delete(inFlight);
        }
    }

    /* The socket is live again: every REST command still waiting on the link it replaced is ended,
       so the play it carries goes out over the socket now rather than when that request gives up. */
    function releaseRestCommandsToSocket() {
        for (const inFlight of [...moduleState.restCommandAborts]) {
            moduleState.restCommandAborts.delete(inFlight);
            inFlight.rejoined = true;
            try { inFlight.controller.abort(); } catch { }
        }
    }

    function applyCommandResponse(ctx, response, expectedMatchId = moduleState.matchId, sentCommandId = "") {
        if (!response || !matchIntentIsCurrent(expectedMatchId)) return;
        if (Array.isArray(response.events)) {
            /* A REST answer carries every event after this client cursor and the snapshot after the
               command -- on a degraded link, seconds of play at once. It is judged by freshness
               exactly as a resume is (D-81), against the clock of the snapshot it arrived with, so a
               moment already over draws nothing. Presented as happening now, a fizzle long over put
               FIZZLED and its locked-target sentence up at the instant the next card landed (owner
               report 2026-10-01). It is still presented BEFORE that snapshot is applied, so a Cut is
               sided from the body the previous snapshot holds, as on the live channel. An answer
               with no snapshot has no clock to judge by and is read as live, as it always was. */
            const appliedEvents = applyEvents(ctx, response.events, { render: false, present: false, sonify: false });
            if (appliedEvents.length > 0) {
                const answeredAtMs = normalizeSnapshot(response.snapshot)?.time_ms ?? null;
                captureTransientPresentation(ctx, appliedEvents, { authoritativeTimeMs: answeredAtMs });
                /* Heard by the same rule (round 3 audit, 2026-12-25). Seconds of play used to sound at once on a socket
                   that had stopped answering, and on one not joined yet the player's own card made no sound at all. */
                sonifyAnsweredEvents(appliedEvents.filter(event => momentAgeMs(event, answeredAtMs) != null));
            }
        }
        if (response.snapshot) {
            applySnapshot(ctx, response.snapshot, Boolean(response.match_ended), { render: false });
            /* As on the live channel: a card refused because the match was over sounds and shows nothing over the final
               board its own answer brought (round 3 audit, 2026-12-26). */
            if (moduleState.snapshot?.is_final) {
                moduleState.error = "";
                renderServerUpdate(ctx);
                return;
            }
        }
        const responseError = response.error_key || "rivals.ui.error_generic";
        moduleState.error = response.accepted
            ? ""
            : isConnectionUnavailableCode(responseError) ? "rivals.ui.connection_retry" : responseError;
        if (response.accepted === false && !isConnectionUnavailableCode(responseError)) {
            const energyRejected = /(?:energy.*insufficient|insufficient.*energy|not[_-]?enough[_-]?energy)/i.test(String(responseError));
            /* Told apart by the command that was sent: a REST answer does not name it, and keyed on its reason alone, the
               second refusal of one kind in a match made no sound and no buzz (round 3 audit, 2026-12-25). */
            const commandId = String(sentCommandId || response.command_id || response.commandId || "");
            window.HypeRivalsAudio?.trigger(energyRejected ? "match.energy_insufficient" : "ui.command_rejected", {
                eventId: `rejected:${expectedMatchId}:${commandId || responseError}`
            });
        }
        renderServerUpdate(ctx);
    }

    function enqueueConnectionTransition(task) {
        const previous = moduleState.connectionTransition || Promise.resolve();
        const transition = previous.catch(() => { }).then(task);
        moduleState.connectionTransition = transition;
        transition.then(() => {
            if (moduleState.connectionTransition === transition) moduleState.connectionTransition = null;
        }, () => {
            if (moduleState.connectionTransition === transition) moduleState.connectionTransition = null;
        });
        return transition;
    }

    function connectionIntentIsCurrent(generation, matchId) {
        return moduleState.connectionIntentGeneration === generation
            && moduleState.desiredMatchId === matchId;
    }

    function matchIntentIsCurrent(matchId) {
        return Boolean(matchId)
            && moduleState.matchId === matchId
            && moduleState.desiredMatchId === matchId;
    }

    /*
     * Whether the match this transport is attached to is over.
     *
     * The lifecycle handlers below used to ask `moduleState.snapshot?.is_final`,
     * which is only true when the terminal arrived as a Snapshot over this
     * socket. The shell reaches its result screen from four places and only one
     * of them is that socket: a result recovered over REST, an unresolved
     * terminal marker replayed on mount, and the reconciliation loop all present
     * a finished match while the last snapshot this transport saw is still a
     * live one. In that state every guard here failed open, so a foreground or a
     * dropped socket reopened a reconnect episode, re-joined, and surfaced a
     * generic error on top of a result the player had already been shown.
     *
     * The shell tells us directly instead, and the snapshot remains a fallback
     * for the socket path.
     */
    function matchIsOver(matchId = moduleState.matchId) {
        return Boolean(moduleState.snapshot?.is_final)
            || (Boolean(matchId) && moduleState.terminalMatchIds.has(String(matchId)));
    }

    /* Called by the shell the moment it commits an authoritative final result,
       whichever path produced it. Bounded: a session can only settle so many
       matches, but the set is trimmed anyway so a long session cannot grow it
       without limit. */
    function markTerminal(matchId) {
        const normalized = String(matchId || "");
        if (!normalized) return;
        moduleState.terminalMatchIds.add(normalized);
        while (moduleState.terminalMatchIds.size > 32) {
            moduleState.terminalMatchIds.delete(moduleState.terminalMatchIds.values().next().value);
        }
        if (moduleState.matchId === normalized || moduleState.desiredMatchId === normalized) {
            standDownEndedMatch(normalized);
        }
    }

    /* Recording the id was not enough (D-139). A final SNAPSHOT already stops the heartbeat, the
       projection pulse and the socket; an ending the shell learned any other way -- the
       availability check, a TerminalResult, a recovered marker -- left all three running against
       the last live frame. The pulse then repainted that frame over the presented result, the
       ladder kept rebuilding a socket for a match that no longer existed, and its next
       availability check raised Something went wrong. Every recovery path stands down here, the
       way the final snapshot stands them down, and nothing is published as an error: an ended
       match is not an unreachable one. The last snapshot is kept for the post-match readers. */
    function standDownEndedMatch(matchId) {
        releaseScreen();
        clearAssetDeadlineRefresh();
        stopMatchHeartbeat();
        stopProjectionPulse();
        resetConnectionRetry();
        resetHubAffinityRepair(matchId);
        clearReconnectVisibilityTimer();
        moduleState.reconnectEpisodeActive = false;
        moduleState.reconnectEpisodeMatchId = "";
        moduleState.reconnectSnapshotReceived = false;
        moduleState.reconnectStartedAtMs = 0;
        moduleState.reconnectVisibilityExposed = false;
        moduleState.reconnecting = false;
        moduleState.originDownSinceMs = 0;
        moduleState.serverRefusedSinceMs = 0;
        if (moduleState.error === "rivals.ui.connection_retry") moduleState.error = "";
        settleReconnectReadyWaiters(matchId, null);
        void stopConnection({ preserveMatch: true });
    }

    function trackedConnectionIsCurrent(connection, generation, matchId) {
        return moduleState.connection === connection
            && moduleState.matchId === matchId
            && !moduleState.abandonedConnections.has(connection)
            && connectionIntentIsCurrent(generation, matchId);
    }

    function clearConnectionState({ preserveMatch = false } = {}) {
        retireHeartbeatHubLeg(moduleState.connection);
        /* Its replies are no longer awaited there, and a socket that was not answering is gone. */
        moduleState.hubReplyWaits.clear();
        moduleState.unansweredHubConnection = null;
        moduleState.connection = null;
        moduleState.starting = null;
        /* The bounds belonged to the connection that is going; the next one arms its own. */
        clearAttachWatchdog();
        if (moduleState.finalHoldTimer) window.clearTimeout(moduleState.finalHoldTimer);
        moduleState.finalHoldTimer = 0;
        /* The automatic reconnect belonged to the connection that is going; a ladder that took it
           over has already carried its place in the schedule forward. */
        moduleState.automaticReconnectRetries = 0;
        moduleState.automaticReconnectAttemptAtMs = 0;
        if (!preserveMatch) {
            clearAssetDeadlineRefresh();
            stopMatchHeartbeat();
            stopMatchLifecycleWatch();
            moduleState.matchId = "";
            moduleState.snapshot = null;
            moduleState.events = [];
            moduleState.error = "";
            moduleState.initialJoinFailureCount = 0;
            moduleState.initialJoinFailed = false;
            moduleState.connectionTerminal = false;
            endStartTrouble();
            releaseScreen();
            moduleState.emotesForBoard = [];
            clearTransientPresentation();
            moduleState.lastJoinMatchId = "";
            moduleState.finalNotifiedMatchId = "";
            moduleState.eventCursor = 0;
            moduleState.hypeReconciliation = [];
            moduleState.eventGap = false;
            moduleState.eventGapAtMs = 0;
            moduleState.restCarriedAtMs = 0;
            moduleState.appPingRttMs = null;
            moduleState.linkRttsMs = [];
            moduleState.linkAnswers = 0;
            moduleState.connectionQuality = "unknown";
        }
        if (!preserveMatch) {
            moduleState.reconnectEpisodeActive = false;
            moduleState.reconnectEpisodeMatchId = "";
            moduleState.reconnectSnapshotReceived = false;
            moduleState.reconnectStartedAtMs = 0;
            moduleState.reconnectVisibilityExposed = false;
            moduleState.connectionAttemptAtMs = 0;
            moduleState.connectionAttemptDeadlineAtMs = 0;
            moduleState.audioJoinSuppressionMatchId = "";
            clearReconnectVisibilityTimer();
            settleReconnectReadyWaiters("", null);
        }
        moduleState.reconnecting = preserveMatch
            && moduleState.reconnectEpisodeActive
            && moduleState.reconnectVisibilityExposed;
        if (moduleState.retryTimer) {
            window.clearTimeout(moduleState.retryTimer);
            moduleState.retryTimer = 0;
            moduleState.retryRepairsHubAffinity = false;
        }
        /* The app ping dies with its connection; the projection pulse does not. A preserved match
           keeps dead-reckoning its own board across the whole reconnect -- see startProjectionPulse
           and owner report 5. Only a teardown that gives the match up stops the clock. */
        stopAppPing();
        if (!preserveMatch) stopProjectionPulse();
        /* A draw an Events frame still owes belongs to the match, like the pulse. */
        if (!preserveMatch) cancelEventsRender();
        cancelPendingCommandAcks();
    }

    function stopTrackedConnection(connection, { preserveMatch = false } = {}) {
        if (!connection) {
            clearConnectionState({ preserveMatch });
            return Promise.resolve();
        }
        moduleState.intentionallyStoppedConnections.add(connection);
        if (moduleState.connection === connection) clearConnectionState({ preserveMatch });
        closeConnectingSockets(connection);
        const existing = moduleState.connectionStopPromises.get(connection);
        if (existing) return existing;

        moduleState.lingeringConnections.add(connection);
        const stopping = (async () => {
            const startedAtMs = nowMs();
            for (let attempt = 0; attempt < CONNECTION_STOP_MAX_ATTEMPTS; attempt += 1) {
                const elapsedMs = Math.max(0, nowMs() - startedAtMs);
                if (elapsedMs >= CONNECTION_STOP_DEADLINE_MS) break;
                const delay = CONNECTION_STOP_RETRY_DELAYS_MS[
                    Math.min(attempt, CONNECTION_STOP_RETRY_DELAYS_MS.length - 1)];
                if (delay > 0) await new Promise(resolve => window.setTimeout(resolve, delay));
                const remainingMs = CONNECTION_STOP_DEADLINE_MS - Math.max(0, nowMs() - startedAtMs);
                if (remainingMs <= 0) break;
                await stopConnectionAttempt(connection, Math.min(CONNECTION_STOP_ATTEMPT_TIMEOUT_MS, remainingMs));
                if (String(connection.state || "").toLowerCase() === "disconnected") return;
            }
            abandonTrackedConnection(connection);
        })();
        moduleState.connectionStopPromises.set(connection, stopping);
        stopping.finally(() => {
            moduleState.lingeringConnections.delete(connection);
            if (moduleState.connectionStopPromises.get(connection) === stopping) {
                moduleState.connectionStopPromises.delete(connection);
            }
        });
        return stopping;
    }

    function stopConnectionAttempt(connection, timeoutMs) {
        return new Promise(resolve => {
            let settled = false;
            const finish = () => {
                if (settled) return;
                settled = true;
                window.clearTimeout(timer);
                resolve();
            };
            const timer = window.setTimeout(finish, Math.max(1, timeoutMs));
            Promise.resolve().then(() => connection.stop()).then(finish, finish);
        });
    }

    function detachConnectionHandlers(connection) {
        if (typeof connection?.off !== "function") return;
        for (const eventName of CONNECTION_EVENT_NAMES) {
            try { connection.off(eventName); } catch { }
        }
    }

    function abandonTrackedConnection(connection) {
        if (!connection || moduleState.abandonedConnections.has(connection)) return;
        moduleState.abandonedConnections.add(connection);
        moduleState.abandonedConnectionCount += 1;
        detachConnectionHandlers(connection);
        moduleState.lingeringConnections.delete(connection);
        window.HypeRivalsTelemetry?.track?.({
            category: "match-connection-cleanup",
            reason: "stop_abandoned",
            attempts: CONNECTION_STOP_MAX_ATTEMPTS,
            deadline_ms: CONNECTION_STOP_DEADLINE_MS
        });
    }

    async function waitForConnectionStopBoundary(stopping) {
        if (!stopping) return;
        await Promise.race([
            stopping.catch(() => { }),
            new Promise(resolve => window.setTimeout(resolve, CONNECTION_STOP_GRACE_MS))
        ]);
    }

    function stopSupersededConnection(connection) {
        if (!connection) return Promise.resolve();
        return stopTrackedConnection(connection, { preserveMatch: true });
    }

    function stopConnection({ preserveMatch = false } = {}) {
        /* Whether the match outlives this stop (commandMatchHeld): the retry ladder's rebuild keeps it, leaving it does
           not, and a leave asked while a rebuild is still stopping the socket ends it. */
        const stopKeepsMatch = moduleState.stopPreservesMatch === true;
        moduleState.stopPreservesMatch = preserveMatch === true
            && (moduleState.desiredMatchId !== "" || stopKeepsMatch);
        /* The stop under way is the answer only where it does what is asked (round 3 audit, 2026-12-25): a leave handed
           one that keeps the match cleared nothing, and the rung waiting on that stop connected the match again behind
           Home, its sounds and its beat with it, to the match's end. */
        if (moduleState.desiredMatchId === "" && moduleState.connectionIntentPromise
            && (preserveMatch || !stopKeepsMatch)) {
            return moduleState.connectionIntentPromise;
        }
        const alreadyStopped = !moduleState.connection
            && !moduleState.connectionTransition
            && !moduleState.starting
            && !moduleState.pulseTimer
            && !moduleState.heartbeatTimer
            && (preserveMatch || (!moduleState.matchId && !moduleState.snapshot));
        if (moduleState.desiredMatchId === "" && alreadyStopped) return Promise.resolve();

        moduleState.desiredMatchId = "";
        const generation = ++moduleState.connectionIntentGeneration;
        const transition = enqueueConnectionTransition(async () => {
            if (!connectionIntentIsCurrent(generation, "")) return;
            const connection = moduleState.connection;
            if (connection) {
                const stopping = stopTrackedConnection(connection, { preserveMatch });
                await waitForConnectionStopBoundary(stopping);
                if (!connectionIntentIsCurrent(generation, "")) return;
            } else {
                clearConnectionState({ preserveMatch });
            }
        });
        moduleState.connectionIntentPromise = transition;
        const settled = () => {
            if (moduleState.connectionIntentPromise === transition) moduleState.connectionIntentPromise = null;
            if (!preserveMatch) openWantedStandby();
        };
        transition.then(settled, settled);
        return transition;
    }

    /* The final board is up. The server sends the result right behind it on the same socket (MatchEnded, then
       TerminalResult), and the page used to close that socket on the final board, throw the result away and ask for it
       over HTTP: a round trip on a good link, and on phones 24 waits of over ten seconds in 10,000 matches (round 3
       audit, 2026-12-25, X4). The socket is kept until the result is in, the shell has one of its own (markTerminal),
       the player leaves or the link is lost, and ten seconds at most. Nothing else runs on it: the beat, the ping and
       every rejoin stand down on a final board, and what else the server still sends is let by (playing). */
    function stopAfterFinalResult(matchId) {
        if (moduleState.finalHoldTimer) return;
        if (!answeringConnection(moduleState.connection) || !liveStreamReaches(matchId)) {
            void stopConnection({ preserveMatch: true });
            return;
        }
        // A card still waiting for its answer waits no longer: the match is over, and the shell is told that.
        cancelPendingCommandAcks();
        moduleState.finalHoldTimer = window.setTimeout(() => {
            moduleState.finalHoldTimer = 0;
            if (matchIntentIsCurrent(matchId)) void stopConnection({ preserveMatch: true });
        }, FINAL_RESULT_HOLD_MS);
    }

    async function dispose() {
        moduleState.v2ContentGeneration += 1;
        moduleState.v2ContentStarting = null;
        moduleState.v2ContentStartingGeneration = -1;
        moduleState.v2ContentRetryAttempt = 0;
        moduleState.connectionRetryAttempt = 0;
        resetHubAffinityRepair();
        if (moduleState.v2ContentRetryTimer) {
            window.clearTimeout(moduleState.v2ContentRetryTimer);
            moduleState.v2ContentRetryTimer = 0;
        }
        moduleState.renderContext = null;
        moduleState.phaseCurve = null;
        releaseStandby();
        await stopConnection();
    }

    /* JoinMatch is fire-and-forget on the hub exactly as Heartbeat is: every failure exit in
       RivalsMatchHub.JoinMatch pushes CommandRejected and then returns normally, so a resolved
       invoke is no proof at all that this connection is attached to the match. Recording one
       anyway is the single unrecoverable mistake available here -- a stamped lastJoinMatchId
       short-circuits recordInitialJoinFailure forever, so initialJoinFailed can never be raised
       again, the connect-error screen never appears, and the player is left on the opening
       curtain with no board behind it and no retry to press. Positive attachment state is
       therefore written only when the invoke resolves with no rejection pushed against it,
       which leaves the Snapshot and Resume handlers as the only other writers -- and those
       carry actual state.
       The flight is coalesced per connection and match for the same reason it is latched. The
       hub adds the caller to the prestart group BEFORE it broadcasts MatchReady, so the
       second-ready client has the pushed join and the staging continuation racing each other
       for one seat; the duplicate wins nothing, spends the presence rate limiter, and its
       retryable rejection then races the other join's success. */
    function joinCurrentMatch(connection = moduleState.connection, expectedMatchId = moduleState.matchId) {
        if (!connection || !expectedMatchId
            || moduleState.connection !== connection || !matchIntentIsCurrent(expectedMatchId)) return Promise.resolve();
        if (moduleState.joinInFlight
            && moduleState.joinInFlightConnection === connection
            && moduleState.joinInFlightMatchId === expectedMatchId) return moduleState.joinInFlight;
        const flightToken = { expectedMatchId };
        moduleState.joinFlightToken = flightToken;
        moduleState.joinHubRejected = false;
        moduleState.joinInFlightConnection = connection;
        moduleState.joinInFlightMatchId = expectedMatchId;
        /* The join of a match with no board on this page ends when its first snapshot lands, and
           is bounded until then (PRESTART_ATTACH_TIMEOUT_MS): a JoinMatch queued behind a stalled
           invocation is answered by nothing, and every later join is coalesced into it. */
        armAttachWatchdog(moduleState.renderContext, connection, expectedMatchId);
        const flight = (async () => {
            await connection.invoke("JoinMatch", expectedMatchId, moduleState.eventCursor);
            if (moduleState.connection !== connection || !matchIntentIsCurrent(expectedMatchId)) return;
            if (moduleState.joinFlightToken === flightToken && moduleState.joinHubRejected) return;
            clearRateLimitStreak();
            moduleState.initialJoinFailureCount = 0;
            moduleState.initialJoinFailed = false;
            moduleState.connectionTerminal = false;
            moduleState.lastJoinMatchId = expectedMatchId;
            if (moduleState.audioJoinSuppressionMatchId === expectedMatchId) {
                moduleState.audioJoinSuppressionMatchId = "";
            }
            if (moduleState.reconnectEpisodeActive && moduleState.reconnectEpisodeMatchId === expectedMatchId) {
                completeReconnectEpisode(expectedMatchId);
            }
            /* The end of an episode hands the plays still waiting on a REST request over to the socket
               (completeReconnectEpisode). A socket replaced quietly, or one that comes back while REST carries the match,
               joins with no episode open, and a play whose request had died with the old link stayed on it for up to ten
               seconds more, on a board that was live again (round 3 audit, 2026-12-25). With an episode still open the
               play would only go back to REST, so there the snapshot that ends it does this. */
            if (!moduleState.reconnectEpisodeActive && answeringConnection(connection)) releaseRestCommandsToSocket();
        })();
        moduleState.joinInFlight = flight;
        // Released on settlement rather than in a finally inside the body: a synchronous
        // throw out of invoke would otherwise release the flight before it was recorded.
        const release = () => releaseJoinFlight(flightToken);
        flight.then(release, release);
        return flight;
    }

    function releaseJoinFlight(flightToken) {
        if (moduleState.joinFlightToken !== flightToken) return;
        moduleState.joinFlightToken = null;
        moduleState.joinHubRejected = false;
        moduleState.joinInFlight = null;
        moduleState.joinInFlightConnection = null;
        moduleState.joinInFlightMatchId = "";
    }

    /* Whether the readiness answer is still worth asking for. It used to be "is this the same
       connection OBJECT that armed the timer", and that is the bug behind three minutes on
       the VS card: the reconnect ladder stops the connection with `preserveMatch:true`, which
       DELIBERATELY keeps this timer alive across a swap that invalidates the object it was
       compared against -- so the pending timer fired once into a mismatch, returned without
       rescheduling, and the poll was gone for the rest of the match. After that the only exit
       left from staging was a hub push, and the hub has no backplane; during an IIS overlap
       there is nobody on the other end of it.
       The read is REST and needs no socket, so it is scoped to the MATCH and to the question
       still being open. A repair channel anchored on the repairer rather than on the caller is
       a shape this client has now paid for twice. */
    function assetPollIsWanted(expectedMatchId) {
        return matchIntentIsCurrent(expectedMatchId)
            && !moduleState.matchReady
            && moduleState.snapshot?.is_final !== true;
    }

    function clearAssetDeadlineRefresh() {
        if (moduleState.assetDeadlineTimer) window.clearTimeout(moduleState.assetDeadlineTimer);
        moduleState.assetDeadlineTimer = 0;
    }

    /* The match summary this page holds still names a match that has not started. */
    function prestartSummary(ctx, matchId) {
        const summary = ctx?.match || {};
        if (String(summary.match_id || summary.id || "") !== String(matchId || "")) return false;
        const status = String(readValue(summary,
            "asset_readiness_status", "assetReadinessStatus", "AssetReadinessStatus") || "").toLowerCase();
        return status === "awaiting_assets" || status === "awaiting_players";
    }

    function clearAttachWatchdog(connection = null) {
        if (connection && moduleState.attachWatchdogConnection !== connection) return;
        if (moduleState.attachWatchdogTimer) window.clearTimeout(moduleState.attachWatchdogTimer);
        moduleState.attachWatchdogTimer = 0;
        moduleState.attachWatchdogConnection = null;
    }

    /* The bound for the next exchange of this match: doubled for every socket it has already had
       replaced as stalled (PRESTART_ATTACH_TIMEOUT_MAX_MS). */
    function prestartAttachTimeoutMs(matchId) {
        const stalls = moduleState.attachStallMatchId === String(matchId || "") ? moduleState.attachStallCount : 0;
        return Math.min(PRESTART_ATTACH_TIMEOUT_MAX_MS, PRESTART_ATTACH_TIMEOUT_MS * 2 ** Math.min(stalls, 8));
    }

    /* Bounds one exchange of its own that a match with no board on this page is waiting on
       (PRESTART_ATTACH_TIMEOUT_MS). Nothing is armed for a match that has gone live here: its
       sockets are the reconnect ladder, on the cadence of D-145. A bound already running on this
       socket is kept, never pushed back: a join that a readiness answer over REST starts on a socket
       whose own receipt is stalled waits in the same queue, and is no reason to wait longer. A connect
       that was already running when the match took its socket has that long behind it (runningForMs). */
    function armAttachWatchdog(ctx, connection, matchId, runningForMs = 0) {
        if (!connection || !matchId || matchWentLive(matchId)) return;
        if (moduleState.attachWatchdogConnection === connection && moduleState.attachWatchdogTimer) return;
        clearAttachWatchdog();
        moduleState.attachWatchdogConnection = connection;
        const stalled = () => {
            moduleState.attachWatchdogTimer = 0;
            if (moduleState.attachWatchdogConnection !== connection) return;
            /* A connect that has opened its socket is answered or not a moment from now: it is given that moment here
               too, as an attempt of the ladder is (round 3 audit, 2026-12-25). */
            const holdMs = openedSocketHoldMs(connection);
            if (holdMs > 0) {
                moduleState.attachWatchdogTimer = window.setTimeout(stalled, Math.ceil(holdMs));
                return;
            }
            moduleState.attachWatchdogConnection = null;
            if (moduleState.connection !== connection
                || !matchIntentIsCurrent(matchId)
                || matchIsOver(matchId)
                || matchWentLive(matchId)
                || moduleState.connectionTerminal
                || moduleState.initialJoinFailed) return;
            const normalized = String(matchId);
            if (moduleState.attachStallMatchId !== normalized) {
                moduleState.attachStallMatchId = normalized;
                moduleState.attachStallCount = 0;
            }
            moduleState.attachStallCount += 1;
            const held = ctx || moduleState.renderContext;
            /* The connect given up here is one that failed: its own attempt is not the current one any more when it ends,
               so nothing else counts it, and the receipt went over REST one hung connect later than it had to. */
            if (held) noteStartConnectLost(held, matchId);
            replaceStalledAttachment(held, matchId);
        };
        moduleState.attachWatchdogTimer = window.setTimeout(stalled,
            Math.max(CONNECTION_ATTEMPT_TIMEOUT_MS, prestartAttachTimeoutMs(matchId) - runningForMs));
    }

    /* What a return to the foreground does for a socket that is down (reconnectNow), made for a
       socket that reads connected and answers nothing: it is replaced now, by the same immediate
       attempt, on the shared schedule from there. The REST leg out of staging, which only an
       AssetReady answer arms, is armed beside it, so a start the server decides while sockets keep
       stalling (it starts, or the readiness window voids it) still reaches this page. */
    function replaceStalledAttachment(ctx, matchId) {
        if (!ctx) return;
        if (!moduleState.matchReady && prestartSummary(ctx, matchId)) scheduleAssetDeadlineRefresh(null, ctx, matchId);
        if (moduleState.retryTimer) window.clearTimeout(moduleState.retryTimer);
        moduleState.retryTimer = 0;
        moduleState.retryRepairsHubAffinity = false;
        moduleState.retryWatchesAutomatic = false;
        moduleState.connectionAttemptDeadlineAtMs = 0;
        scheduleConnectionRetry(ctx, matchId, false, { now: true });
    }

    /* The result this account has not read yet, as matches/current reports it, names this match. The server mints one
       only for a match that was played: a start voided before play leaves none. */
    function deliveredResultNames(payload, matchId) {
        const delivery = payload?.terminal_delivery ?? payload?.data?.terminal_delivery ?? null;
        return Boolean(delivery) && String(delivery.match_id || "") === String(matchId || "");
    }

    /* A match this page was handed as already begun, by a relaunch or on a second device: it had no start left to cancel,
       whichever result the server owes first (terminal_delivery is the oldest one owed, and none is where the other
       device has read it). */
    function handedAsBegun(ctx, matchId) {
        const summary = ctx?.match || {};
        return String(summary.match_id || summary.id || "") === String(matchId)
            && String(readValue(summary, "asset_readiness_status", "assetReadinessStatus", "AssetReadinessStatus") || "").toLowerCase() === "ready";
    }

    async function refreshAuthoritativeAssetState(connection, ctx, expectedMatchId) {
        if (!assetPollIsWanted(expectedMatchId)) return false;
        const payload = await ctx?.api?.("/rivals/matches/current", { cache: "no-store" });
        if (!assetPollIsWanted(expectedMatchId)) return false;
        /* An answer with no JSON in it -- a Wi-Fi sign-in page's 200, which the shell's api() hands back
           as null -- is no answer: this route always answers an object (area C audit, 2026-11-11). Read
           as "no match", it cancelled a start the server was still making, stopped the socket and sent
           the player off the VS card. It is asked again on the poll's own schedule. */
        if (!payload || typeof payload !== "object") return false;
        const current = payload?.match ?? payload?.data?.match ?? null;
        const currentId = String(current?.match_id || current?.id || "");
        if (!current || current.active === false || currentId !== String(expectedMatchId)) {
            clearAssetDeadlineRefresh();
            moduleState.awaitingAssetReady = false;
            moduleState.matchReady = false;
            if (matchWentLive(expectedMatchId) || handedAsBegun(ctx, expectedMatchId) || deliveredResultNames(payload, expectedMatchId)) {
                /* A match this client watched being played did not have its START cancelled: it
                   ENDED while the socket was away, and its ending is a result to present. Sent
                   Home with a Match ended toast, the player lost the result the next launch
                   then showed them (D-139). The shell owns that answer. A page that slept on its
                   VS card through the whole match never watched it, and the undelivered result is
                   what says it was played: a new ranked search opened in place of the result
                   (round 3 audit, 2026-12-25). A shell whose own read failed is asked again. */
                const reachable = await Promise.resolve(ctx?.onMatchUnavailable?.(expectedMatchId)).catch(() => true);
                return reachable === false;
            }
            ctx?.onMatchStartCancelled?.(prestartCancellationReport(payload, expectedMatchId));
            void stopConnection();
            return true;
        }
        const status = String(readValue(current,
            "asset_readiness_status", "assetReadinessStatus", "AssetReadinessStatus") || "").toLowerCase();
        if (status === "ready") {
            await takeReadyOverRest(ctx, expectedMatchId, current);
            return true;
        }
        ctx?.onAssetReadinessChanged?.(current);
        renderServerUpdate(ctx);
        return false;
    }

    /* Both seats are ready, by an answer over REST. Whatever socket is live NOW, which is not necessarily the one
       that armed the readiness poll. With none that is up, a beat asks REST for the board: before the first
       snapshot nothing else is armed that would, and the start stood on GET READY until the next five-second beat
       while an attempt hung (round 3 audit, 2026-12-25). The socket stages or joins when it comes; the readiness
       answer is durable. */
    async function takeReadyOverRest(ctx, matchId, report) {
        clearAssetDeadlineRefresh();
        moduleState.awaitingAssetReady = false;
        moduleState.matchReady = true;
        ctx?.onMatchReady?.(report);
        const live = moduleState.connection;
        if (isConnectionConnected(live)) await joinCurrentMatch(live, matchId);
        else void sendHeartbeat(ctx, { supersedeInFlight: true });
    }

    /* A START WITHOUT A SOCKET (round 3 audit, 2026-12-25). A match that loses its socket is played over REST (D-131).
       One that never had a socket could not begin: the receipt that says this seat is ready went over the hub alone, so
       on a network that refuses WebSockets -- a hotel, a school, an office that reads its traffic -- every match found
       ended in Reconnecting and a cancelled start, for the player and for the one who waited on them. After two connects
       in a row that failed (the search's own counts as one) the receipt goes over REST; the server's `ready`, in the
       answer or in the readiness poll, asks for the board. One receipt a match, sent again only where nothing answered,
       at the pace of the connects that go on failing beside it. A server without the route says 404 and nothing changes. */
    function noteStartConnectLost(ctx, matchId) {
        if (!matchIntentIsCurrent(matchId) || moduleState.snapshot) return;
        let trouble = moduleState.startTrouble;
        if (trouble?.matchId !== matchId) {
            endStartTrouble();
            trouble = moduleState.startTrouble = {
                matchId, failures: moduleState.standbyConnectFailed ? 1 : 0, sinceMs: 0, timer: 0, receipt: null, sending: false, answered: false
            };
        }
        trouble.failures += 1;
        if (!trouble.sinceMs) {
            trouble.sinceMs = nowMs();
            trouble.timer = window.setTimeout(() => {
                trouble.timer = 0;
                if (startIsStalled()) renderServerUpdate(ctx);
            }, CONNECTION_NOTICE_GRACE_MS + 1);
        }
        // A join that ends with its socket is the next connect's to make again, not a fault of the page.
        if (trouble.failures >= REST_READINESS_AFTER_FAILURES) void sendReadinessOverRest(ctx, matchId, trouble).catch(() => {});
    }

    /* A socket is up, or the board is here: the start is not in trouble any more. What the receipt was answered stands. */
    function noteStartConnected() {
        moduleState.standbyConnectFailed = false;
        const trouble = moduleState.startTrouble;
        if (!trouble) return;
        window.clearTimeout(trouble.timer);
        trouble.timer = 0;
        trouble.sinceMs = 0;
        trouble.failures = 0;
    }

    function endStartTrouble() {
        if (moduleState.startTrouble) window.clearTimeout(moduleState.startTrouble.timer);
        moduleState.startTrouble = null;
    }

    /* The match this page is starting has no board yet, and its connects have been failing for the notice's own grace
       (viewState().startStalled). The episode behind Reconnecting opens only over a board, and `error` is cleared at
       every attempt. */
    function startIsStalled() {
        const trouble = moduleState.startTrouble;
        return Boolean(trouble?.sinceMs) && !moduleState.snapshot && matchIntentIsCurrent(trouble.matchId)
            && nowMs() - trouble.sinceMs > CONNECTION_NOTICE_GRACE_MS;
    }

    async function sendReadinessOverRest(ctx, matchId, trouble) {
        if (trouble.sending || trouble.answered || !ctx?.api || rateLimitCooldownMs() > 0
            || moduleState.assetReceiptMatchId === matchId || !prestartSummary(ctx, matchId)) return;
        const revisions = trouble.receipt ||= readinessRevisions(ctx);
        trouble.sending = true;
        let answer = null;
        try {
            answer = await ctx.api(`/rivals/matches/${encodeURIComponent(matchId)}/assets/ready`, {
                method: "POST",
                body: {
                    asset_bundle_hash: revisions.bundleHash,
                    asset_visual_revision: revisions.expectedVisualRevision,
                    asset_audio_revision: revisions.expectedAudioRevision,
                    asset_observed_visual_revision: revisions.actualVisualRevision,
                    asset_observed_audio_revision: revisions.actualAudioRevision
                }
            });
        } catch (error) {
            if (isRateLimitRefusal(error)) noteRateLimited(error);
            // A refusal is this match's answer; a link or a server that failed is asked again at the next failed connect.
            else if (Number(error?.status) >= 400 && Number(error.status) < 500 && error.retryable !== true) trouble.answered = true;
            return;
        } finally {
            trouble.sending = false;
        }
        const status = String(readValue(answer, "asset_readiness_status", "assetReadinessStatus", "AssetReadinessStatus") || "").toLowerCase();
        if (!status) return;
        trouble.answered = true;
        if (moduleState.startTrouble !== trouble || !matchIntentIsCurrent(matchId) || moduleState.snapshot) return;
        moduleState.assetReceiptMatchId = matchId;
        noteStartStep(matchId, "receipt");
        if (status === "cancelled") {
            clearAssetDeadlineRefresh();
            ctx.onMatchStartCancelled?.(answer);
            void stopConnection();
        } else if (status === "ready") {
            noteStartStep(matchId, "ready");
            await takeReadyOverRest(ctx, matchId, answer);
        } else {
            scheduleAssetDeadlineRefresh(null, ctx, matchId);
            ctx.onAssetReadinessChanged?.(answer);
            renderServerUpdate(ctx);
        }
    }

    /* The cancellation of a start as matches/current reports it to the readiness poll: the match, and
       why when the server says so -- a ranked start whose second seat never became ready, told from
       the side of this seat (start_cancellation). The shell decides what a reason means. */
    function prestartCancellationReport(payload, expectedMatchId) {
        const report = { match_id: expectedMatchId };
        const cancellation = payload?.start_cancellation ?? payload?.data?.start_cancellation ?? null;
        if (cancellation && String(cancellation.match_id || "") === String(expectedMatchId || "")) {
            const reason = String(cancellation.reason || "");
            if (reason) report.reason = reason;
        }
        return report;
    }

    function scheduleAssetDeadlineRefreshAttempt(connection, ctx, expectedMatchId, attempt) {
        clearAssetDeadlineRefresh();
        const delay = Math.max(rateLimitCooldownMs(), ASSET_DEADLINE_REFRESH_RETRY_DELAYS_MS[Math.min(
            attempt,
            ASSET_DEADLINE_REFRESH_RETRY_DELAYS_MS.length - 1)]);
        moduleState.assetDeadlineTimer = window.setTimeout(async () => {
            moduleState.assetDeadlineTimer = 0;
            if (!assetPollIsWanted(expectedMatchId)) return;
            try {
                const resolved = await refreshAuthoritativeAssetState(connection, ctx, expectedMatchId);
                if (resolved || !assetPollIsWanted(expectedMatchId)) return;
            } catch (error) {
                if (isRateLimitRefusal(error)) noteRateLimited(error);
                if (!assetPollIsWanted(expectedMatchId)) return;
            }
            const nextAttempt = attempt + 1;
            if (nextAttempt < ASSET_DEADLINE_REFRESH_RETRY_DELAYS_MS.length) {
                scheduleAssetDeadlineRefreshAttempt(connection, ctx, expectedMatchId, nextAttempt);
                return;
            }
            moduleState.error = "rivals.ui.connection_retry";
            renderServerUpdate(ctx);
            scheduleConnectionRetry(ctx, expectedMatchId);
        }, delay);
    }

    function scheduleAssetDeadlineRefresh(connection, ctx, expectedMatchId, requestedDelayMs = ASSET_READY_INITIAL_POLL_DELAY_MS) {
        clearAssetDeadlineRefresh();
        const deadlineMs = wireUtcMs(readValue(ctx?.match,
            "asset_ready_deadline_utc", "assetReadyDeadlineUtc", "AssetReadyDeadlineUtc"));
        if (!Number.isFinite(deadlineMs)) return;

        const observedServerNowMs = currentServerTimeMs();
        const remainingMs = observedServerNowMs == null
            ? Number.POSITIVE_INFINITY
            : deadlineMs - observedServerNowMs;
        if (remainingMs <= 50) {
            scheduleAssetDeadlineRefreshAttempt(connection, ctx, expectedMatchId, 0);
            return;
        }

        moduleState.assetDeadlineTimer = window.setTimeout(async () => {
            moduleState.assetDeadlineTimer = 0;
            if (!assetPollIsWanted(expectedMatchId)) return;
            try {
                const resolved = await refreshAuthoritativeAssetState(connection, ctx, expectedMatchId);
                if (resolved || !assetPollIsWanted(expectedMatchId)) return;
            } catch (error) {
                if (isRateLimitRefusal(error)) noteRateLimited(error);
                if (!assetPollIsWanted(expectedMatchId)) return;
                const errorCode = connectionErrorCode(error);
                if (isHubRouteRepairCode(errorCode)) {
                    requestHubAffinityRepair(ctx, expectedMatchId);
                    return;
                }
            }

            const refreshedServerNowMs = currentServerTimeMs();
            if (refreshedServerNowMs != null && refreshedServerNowMs >= deadlineMs - 50) {
                scheduleAssetDeadlineRefreshAttempt(connection, ctx, expectedMatchId, 0);
                return;
            }
            // MatchReady is process-local SignalR state. During an IIS drain the
            // candidate may start the match while both players are still routed
            // to the old worker, so poll the durable REST summary promptly and
            // repair stale hub affinity instead of waiting for the full deadline.
            scheduleAssetDeadlineRefresh(
                connection,
                ctx,
                expectedMatchId,
                ASSET_READY_POLL_INTERVAL_MS);
        }, Math.max(0, Math.min(requestedDelayMs, remainingMs - 50)));
    }

    /* A rejoin of a match that went live on this page, and whose readiness receipt this page has
       already handed the server, sends JoinMatch alone. AssetReady there buys nothing but a round
       trip: the server answers `ready` for a Live match, and since 2026-09-24 adopts one this worker
       does not hold -- which JoinMatch does itself, through the same lookup and the same fenced CAS.
       What else AssetReady carries is owed once per page and match, never per socket: the prestart
       group only ever hears MatchReady and the prestart cancellations, which a Live match is past;
       the observed-revision drift report was made by the first receipt of this page, and a page
       keeps the assets it launched with; and onMatchReady is a no-op on a board that is being
       played. So the first join of every page, and every join of a match still staging, keeps
       AssetReady exactly as before -- including the first join after a reload, even when a REST
       answer has already drawn the board. Measured on the two-worker swap rig (2026-09-25, twelve
       swaps a side on one binary): the rejoin's median fell from 507 ms to 397 ms, and none of the
       four swaps that had crossed the 500 ms silent window still did; in production it is also one
       network round trip off every reconnect. */
    function liveRejoinSkipsReadiness(matchId) {
        return matchWentLive(matchId) && moduleState.assetReceiptMatchId === String(matchId || "");
    }

    /* The audio revision a match was staged for, against the one the audio module launched (2026-10-17; its twin is
       checkMatchAudioRevision in rivals-preload.js). The module is optional, arrives after app-ready, and its status()
       names a launchRevision only once its own launch gate has passed, so a match staged first -- a launch straight
       into a First Show, a resumed one -- read "" and reported presentation_revision_drift for audio that had simply
       not arrived. A revision the module has not published is not known: the drift report leaves audio out of it,
       and the match's revision is compared once the module publishes one -- at the next snapshot handed to the audio
       module (applySnapshot) or the next staging, whichever comes first -- and a real mismatch is reported then.
       The server reads a blank observation the same way (HasDrifted). Nothing waits for it: AssetReady still carries
       what this device has, "" included, and a status() that throws is not known either. */
    let audioRevisionAwaitingLaunch = null;
    function launchedAudioRevision() {
        try {
            return String(window.HypeRivalsAudio?.status?.()?.launchRevision || "").replace(/^sha256-/, "").toLowerCase();
        } catch (_) {
            return "";
        }
    }
    function reportAudioRevisionOnceLaunched() {
        if (audioRevisionAwaitingLaunch === null) return;
        const launched = launchedAudioRevision();
        if (!launched) return;
        const expected = audioRevisionAwaitingLaunch;
        audioRevisionAwaitingLaunch = null;
        if (expected === launched) return;
        window.HypeRivalsTelemetry?.track?.({
            category: "asset-staging",
            reason: "presentation_revision_drift",
            expected_audio_revision: expected,
            actual_audio_revision: launched,
            checked: "after_audio_launch"
        });
    }

    /* What a readiness receipt says: the server's own assignment for this match, and what this device actually has.
       A difference is reported and gates nothing. */
    function readinessRevisions(ctx) {
        const summary = ctx?.match || {};
        const bundleHash = String(summary.asset_bundle_hash || "").toLowerCase();
        if (!/^[a-f0-9]{64}$/.test(bundleHash)) {
            window.HypeRivalsTelemetry?.track?.({
                category: "asset-staging",
                reason: "presentation_bundle_metadata_invalid"
            });
        }
        const expectedVisualRevision = String(readValue(summary,
            "asset_visual_revision", "assetVisualRevision", "AssetVisualRevision") || "");
        const expectedAudioRevision = String(readValue(summary,
            "asset_audio_revision", "assetAudioRevision", "AssetAudioRevision") || "").toLowerCase();
        const actualVisualRevision = String(window.HypeRivalsLaunchPreloader?.status?.().revision || "");
        // An earlier match's revision, if the audio module has published one since (see launchedAudioRevision).
        reportAudioRevisionOnceLaunched();
        const actualAudioRevision = launchedAudioRevision();
        if (!/^sha256-[a-f0-9]{64}$/.test(expectedVisualRevision)
            || !/^[a-f0-9]{64}$/.test(expectedAudioRevision)) {
            window.HypeRivalsTelemetry?.track?.({
                category: "asset-staging",
                reason: "presentation_revision_metadata_invalid",
                expected_visual_revision: expectedVisualRevision,
                expected_audio_revision: expectedAudioRevision
            });
        }
        if (expectedVisualRevision !== actualVisualRevision
            || (actualAudioRevision && expectedAudioRevision !== actualAudioRevision)) {
            window.HypeRivalsTelemetry?.track?.({
                category: "asset-staging",
                reason: "presentation_revision_drift",
                expected_visual_revision: expectedVisualRevision,
                actual_visual_revision: actualVisualRevision,
                expected_audio_revision: expectedAudioRevision,
                actual_audio_revision: actualAudioRevision
            });
        }
        audioRevisionAwaitingLaunch = actualAudioRevision ? null : expectedAudioRevision;
        return { bundleHash, expectedVisualRevision, expectedAudioRevision, actualVisualRevision, actualAudioRevision };
    }

    async function stageOrJoinCurrentMatch(connection, ctx, expectedMatchId) {
        if (liveRejoinSkipsReadiness(expectedMatchId)) {
            /* The state a `ready` answer would have left, without asking for it. */
            clearAssetDeadlineRefresh();
            moduleState.awaitingAssetReady = false;
            moduleState.matchReady = true;
            await joinCurrentMatch(connection, expectedMatchId);
            return;
        }
        const { bundleHash, expectedVisualRevision, expectedAudioRevision, actualVisualRevision, actualAudioRevision }
            = readinessRevisions(ctx);
        moduleState.awaitingAssetReady = true;
        renderServerUpdate(ctx);
        const readiness = await connection.invoke("AssetReady", expectedMatchId, {
            assetBundleHash: bundleHash,
            assetVisualRevision: expectedVisualRevision,
            assetAudioRevision: expectedAudioRevision,
            // The three fields above echo the server's own assignment straight back at it,
            // which is why it can safely ignore them. These two carry what this device
            // actually has -- the only part of the handshake the server cannot already know.
            // Advisory, and only advisory: the 2026-08-01 owner ruling holds that a browser
            // presentation check must never block AssetReady, so a mismatch here is reported
            // and counted server-side and gates nothing. The client already proves that by
            // sending them alongside a readiness it goes on to accept either way.
            assetObservedVisualRevision: actualVisualRevision,
            assetObservedAudioRevision: actualAudioRevision
        }).catch(error => {
            /* A receipt that FAILED leaves nothing to wait on: the attempt that sent it has failed and
               the ladder owns the next one. Left raised, the flag read as a join on its way
               (liveStreamReaches), so a REST answer that drew the board before that rung stood the
               ladder down and nothing re-armed it: a socket up and joined to nothing, fed by the
               five-second heartbeat alone. */
            if (moduleState.connection === connection) moduleState.awaitingAssetReady = false;
            clearAttachWatchdog(connection);
            throw error;
        });
        /* Answered: what follows is the rival (never bounded here) or the join (bounded on its own).
           A join already on its way -- a MatchReady the prestart group heard while this receipt was
           still being answered -- keeps the bound it is running under. */
        if (!(moduleState.joinFlightToken && moduleState.joinInFlightConnection === connection)) clearAttachWatchdog(connection);
        /* The server has this page's receipt once it ANSWERS one; a refusal answers null (pushed
           as CommandRejected), and the next attempt asks again. */
        if (readiness && typeof readiness === "object") moduleState.assetReceiptMatchId = String(expectedMatchId);
        if (moduleState.connection !== connection || !matchIntentIsCurrent(expectedMatchId)) return;
        noteStartStep(expectedMatchId, "receipt");
        const status = String(readValue(readiness, "asset_readiness_status", "assetReadinessStatus", "AssetReadinessStatus") || "").toLowerCase();
        if (status === "cancelled") {
            clearAssetDeadlineRefresh();
            moduleState.awaitingAssetReady = false;
            moduleState.matchReady = false;
            ctx?.onMatchStartCancelled?.(readiness);
            void stopConnection();
            return;
        }
        const ready = status === "ready" || readValue(readiness, "match_ready", "matchReady", "MatchReady") === true;
        if (!ready && matchWentLive(expectedMatchId)) {
            /* A match that has already been played is not waiting on the assets of either seat. The hub
               answers a readiness it will not grant with a CommandRejected, which has already
               armed the retry or the route repair; arming the prestart deadline poll as well
               read a match that ENDED while the socket was away as a start that was cancelled. */
            moduleState.awaitingAssetReady = false;
            return;
        }
        moduleState.awaitingAssetReady = !ready;
        moduleState.matchReady = ready;
        if (!ready) {
            scheduleAssetDeadlineRefresh(connection, ctx, expectedMatchId);
            ctx?.onAssetReadinessChanged?.(readiness);
            renderServerUpdate(ctx);
            return;
        }
        clearAssetDeadlineRefresh();
        noteStartStep(expectedMatchId, "ready");
        ctx?.onMatchReady?.(readiness);
        await joinCurrentMatch(connection, expectedMatchId);
    }

    /* THE WAIT BEFORE A MATCH'S STEPS (first-match loading budget, 2026-12-16): when this match's first socket was up
       with the clock synced (socket), when its readiness receipt was answered (receipt) and when the server said it
       was ready, both seats staged (ready), each the first time, on the page's clock. The shell's report of the way to
       the first card splits its wait from found to Live by them (rivals.js ClientJourney). */
    function noteStartStep(matchId, step) {
        const times = moduleState.startTimes;
        if (!times || times.matchId !== String(matchId || "") || times[step] !== null) return;
        /* (the page's own clock, which the shell's report reads; a sandbox without one records nothing) */
        if (typeof performance !== "undefined" && typeof performance.now === "function") times[step] = performance.now();
    }

    function startTimesOf(matchId) {
        const times = moduleState.startTimes;
        return times && times.matchId === String(matchId || "")
            ? { socket: times.socket, receipt: times.receipt, ready: times.ready }
            : null;
    }

    async function syncTime(connection = moduleState.connection, expectedMatchId = moduleState.matchId) {
        if (!connection || moduleState.connection !== connection || !matchIntentIsCurrent(expectedMatchId)) return;
        const startedAtClientMs = nowMs();
        try {
            const response = await connection.invoke("TimeSync");
            const endedAtClientMs = nowMs();
            if (moduleState.connection !== connection || !matchIntentIsCurrent(expectedMatchId)) return;
            const serverUnixMs = numberValue(readValue(response, "serverUnixMs", "ServerUnixMs"), null);
            if (serverUnixMs == null) return;
            noteLinkRtt(endedAtClientMs - startedAtClientMs);
            /* Observed as the LOWER bound it is, like every other sample: the server read its clock
               before this answer reached us. It used to be carried forward by half the round trip, the
               midpoint guess, and this clock only ever ratchets forward, so a sample whose way out was
               slower than its way back -- an upload slower than the download, a request queued behind
               the socket's handshake -- held the whole page AHEAD of the server for as long as it
               lived. The board draws Energy on this clock, and a clock ahead of the server lit a card a
               hair before the server could pay for it (owner report 2026-11-01: a 2 Energy card the
               bar showed as ready was refused for Energy at the start of a 2x Energy friendly). Behind
               by at most the way back, the bar can only reach a cost after the server has, and the tap
               then takes its own way there on top. */
            observeServerTime(serverUnixMs, endedAtClientMs);
        } catch (error) {
            /* Rendering is still driven by server snapshots if sync is unavailable. A budget
               refusal still tells the rest of the handshake to wait. */
            if (isRateLimitRefusal(error)) noteRateLimited(error);
        }
    }

    /* The lifecycle heartbeat belongs to the match, not to one socket. Tearing
       it down with the connection stops it exactly when the socket is gone --
       when its authenticated REST leg is the only channel left that can refresh
       presence and deliver the snapshot which ends the reconnect. */
    function startMatchHeartbeat(ctx, expectedMatchId) {
        const normalized = String(expectedMatchId || "");
        if (!normalized) return;
        if (moduleState.heartbeatTimer && moduleState.heartbeatMatchId === normalized) return;
        stopMatchHeartbeat();
        moduleState.heartbeatMatchId = normalized;
        moduleState.heartbeatTimer = window.setInterval(() => {
            if (!matchIntentIsCurrent(normalized) || moduleState.snapshot?.is_final) return;
            void sendHeartbeat(ctx);
        }, HEARTBEAT_INTERVAL_MS);
    }

    /* iOS freezes a backgrounded or screen-locked page: timers stop and the socket dies
       silently, so a page that comes back and waits up to HEARTBEAT_INTERVAL_MS for its
       next tick spends that whole interval blind while the match runs on without it. No
       result rides on this any more -- inactivity never ends a match -- but every frozen
       second is a second of play the returning player cannot see or answer. Returning to
       the foreground therefore reconnects and pulls a fresh snapshot immediately, instead
       of waiting for an interval that was not running. */
    /* THE SCREEN DURING A MATCH (round 3 audit, 2026-12-25, G1). Nothing kept it on: a phone set to lock after fifteen or
       thirty seconds without a touch dimmed and locked while its player saved Energy or watched a stage play out, and the
       match went on without them. It is asked for with the first live board and let go at the end, on leaving, and when no
       news of the match has come for a minute, so a phone left with a dead link still sleeps. The browser drops it each
       time the page is hidden, so a return asks again. A refusal is ignored; an iPhone gives it only inside a touch, so
       the next touches ask once more. Without it, or in a card's replay, nothing happens. */
    const screenHold = { wanted: false, sentinel: null, asking: false, timer: 0, touchAsks: 0 };

    function screenWakeLock() {
        try {
            const wakeLock = window.navigator?.wakeLock;
            return typeof wakeLock?.request === "function" ? wakeLock : null;
        } catch {
            return null;
        }
    }

    function letScreenGo(sentinel) {
        Promise.resolve().then(() => sentinel?.release?.()).catch(() => { });
    }

    function askForScreen() {
        const wakeLock = screenWakeLock();
        if (!wakeLock || !screenHold.wanted || screenHold.sentinel || screenHold.asking || document.visibilityState === "hidden") return;
        screenHold.asking = true;
        Promise.resolve(wakeLock.request("screen")).then(sentinel => {
            screenHold.asking = false;
            if (!screenHold.wanted) {
                letScreenGo(sentinel);
                return;
            }
            screenHold.sentinel = sentinel;
            sentinel?.addEventListener?.("release", () => {
                if (screenHold.sentinel === sentinel) screenHold.sentinel = null;
            });
        }).catch(() => { screenHold.asking = false; });
    }

    function askForScreenOnTouch() {
        if (screenHold.sentinel || screenHold.asking || screenHold.touchAsks >= SCREEN_HOLD_TOUCH_ASKS) return;
        screenHold.touchAsks += 1;
        askForScreen();
    }

    function holdScreen() {
        if (REPLAY || screenHold.wanted || !screenWakeLock()) return;
        screenHold.wanted = true;
        screenHold.touchAsks = 0;
        document.addEventListener("touchend", askForScreenOnTouch, { capture: true, passive: true });
        let reachedAtMs = nowMs();
        const check = () => {
            // A held lesson can go minutes without a snapshot: a socket that answers is news enough.
            if (answeringConnection(moduleState.connection)) reachedAtMs = nowMs();
            reachedAtMs = Math.max(reachedAtMs, Number(moduleState.snapshot?.client_received_ms) || 0);
            if (nowMs() - reachedAtMs >= SCREEN_HOLD_LAPSE_MS) releaseScreen();
            else screenHold.timer = window.setTimeout(check, SCREEN_HOLD_CHECK_MS);
        };
        screenHold.timer = window.setTimeout(check, SCREEN_HOLD_CHECK_MS);
        askForScreen();
    }

    function releaseScreen() {
        if (!screenHold.wanted) return;
        screenHold.wanted = false;
        window.clearTimeout(screenHold.timer);
        document.removeEventListener("touchend", askForScreenOnTouch, { capture: true });
        const sentinel = screenHold.sentinel;
        screenHold.sentinel = null;
        letScreenGo(sentinel);
    }

    function startMatchLifecycleWatch(ctx) {
        stopMatchLifecycleWatch();
        const resumed = () => {
            const matchId = moduleState.matchId;
            if (!matchIntentIsCurrent(matchId) || matchIsOver(matchId)) return;
            askForScreen();
            if (typeof document !== "undefined" && document.visibilityState === "hidden") {
                // Going away re-arms the next return, however soon it comes.
                moduleState.lastLifecycleResumeAtMs = -Infinity;
                return;
            }
            // One return to the foreground is one probe, whichever of its events arrives first.
            const resumedAtMs = nowMs();
            if (resumedAtMs - moduleState.lastLifecycleResumeAtMs < LIFECYCLE_RESUME_COALESCE_MS) return;
            moduleState.lastLifecycleResumeAtMs = resumedAtMs;
            // A socket that no longer reads connected is disclosed at once so the ladder can
            // rebuild it rather than wait for an interval that was not running, and it is
            // attempted now (reconnectNow). One that still reads connected is NOT torn down here
            // on suspicion: an episode opened over a healthy socket shows a reconnect banner on
            // every foreground and schedules a teardown nothing asked for. The superseding
            // heartbeat below is the probe instead, and when a frozen socket turns out to be dead
            // its failure opens the episode through the ordinary path in sendHeartbeat.
            if (!isConnectionConnected(moduleState.connection)) {
                beginReconnectEpisode(matchId, ctx);
                reconnectNow(ctx);
            }
            // Supersede: a flight suspended by the freeze would otherwise swallow this refresh.
            void sendHeartbeat(ctx, { supersedeInFlight: true });
        };
        /* The device reports a network interface back, or a different network (owner report
           2026-09-24). Neither is an answer about our origin -- a VPN flips the online flag while
           its tunnel carries everything -- but it is the moment an attempt is most likely to
           succeed, so a socket that is down is attempted now rather than at the end of its gap. One
           that still reads connected may have been left behind on the network the phone has just
           changed from, with nothing to say so (second audit, 2026-12-23): it is asked at once, by the
           probe a return to the foreground makes, where it used to wait for the next app ping and that
           ping's own stall bound, up to six seconds of the rival's plays unseen. */
        const online = () => {
            if (isConnectionConnected(moduleState.connection)) resumed();
            /* The beat goes with it, as on a return to the foreground (round 3 audit, 2026-12-25): one round trip
               brings the board, where the socket needs six, and it is what says how slow the network come back is. */
            else if (reconnectNow(ctx)) void sendHeartbeat(ctx, { supersedeInFlight: true });
        };
        // Resolved through typeof, never by naming the global directly: this adapter is also
        // loaded outside a browser, where a bare document reference is a ReferenceError that
        // would take the whole connection down rather than just skipping the watch.
        const doc = typeof document === "undefined" ? null : document;
        const win = typeof window === "undefined" ? null : window;
        const networkInformation = win?.navigator?.connection || null;
        moduleState.networkSignature = networkSignature(networkInformation);
        const networkChanged = () => {
            const signature = networkSignature(networkInformation);
            if (signature === moduleState.networkSignature) return;
            const typeBefore = moduleState.networkSignature.split("|")[0];
            const type = String(networkInformation?.type || "");
            moduleState.networkSignature = signature;
            /* Only another network cuts an attempt off (round 3 audit, 2026-12-25). A new speed rating of the one the
               phone is on comes when a link has just got slow, and starting its connect again then costs what the first
               had done; and the loss of every network is no moment to try, let alone to spend the immediate attempt that
               its return is owed. A socket that still reads connected is asked either way. */
            if (type !== typeBefore && type !== "none") online();
            else if (isConnectionConnected(moduleState.connection)) resumed();
        };
        moduleState.lifecycleHandlers = [
            ["visibilitychange", resumed, doc],
            ["pageshow", resumed, win],
            ["resume", resumed, doc],
            ["focus", resumed, win],
            ["online", online, win],
            ["change", networkChanged, networkInformation]
        ].filter(([, , target]) => target);
        for (const [name, handler, target] of moduleState.lifecycleHandlers)
            target?.addEventListener?.(name, handler);
        /* An iPhone's web view has no navigator.connection, so a change from Wi-Fi to mobile data in the middle of a
           match said nothing here, and the board waited three to six seconds for the socket's own bounds (round 3 audit,
           2026-12-25, X1). The store app's shell knows it. Safari and Telegram on an iPhone have no such signal. */
        if (!networkInformation) moduleState.endNetworkWatch = win?.HypeRivalsHost?.network?.changed?.(online) || null;
    }

    function stopMatchLifecycleWatch() {
        for (const [name, handler, target] of moduleState.lifecycleHandlers || [])
            target?.removeEventListener?.(name, handler);
        moduleState.lifecycleHandlers = null;
        moduleState.endNetworkWatch?.();
        moduleState.endNetworkWatch = null;
    }

    /* ---- A SOCKET THAT STAYS OPEN AND ANSWERS NOTHING (owner video, 2026-11-08) ----
       See COMMAND_HUB_REPLY_MS. The bounds belong to the link as this page last measured it (the
       app ping's round trip on this socket), and each is fixed when the call is asked. */
    function commandHubReplyMs() {
        const rttMs = moduleState.appPingRttMs;
        return Math.min(COMMAND_ACK_TIMEOUT_MS, Math.max(COMMAND_HUB_REPLY_MS,
            Number.isFinite(rttMs) ? COMMAND_HUB_REPLY_RTT_ALLOWANCE * rttMs : 0));
    }

    function hubReplyStallMs() {
        const rttMs = moduleState.appPingRttMs;
        return Math.min(HEARTBEAT_HUB_LEG_STALE_MS, Math.max(HUB_REPLY_STALL_MS,
            Number.isFinite(rttMs) ? HUB_REPLY_STALL_RTT_ALLOWANCE * rttMs : 0));
    }

    /* A socket this page still sends calls to: up, and not one that has left a reply stalled. */
    function answeringConnection(connection) {
        return isConnectionConnected(connection) && moduleState.unansweredHubConnection !== connection;
    }

    /* A reply this page now waits for on `connection`. If it has not come by the stall bound, the
       socket is replaced (noteHubUnanswered). Any answer -- a refusal, or the invoke failing because
       the socket closed -- ends the wait (hubReplyArrived). */
    function awaitHubReply(ctx, connection, matchId) {
        const wait = { connection, atMs: nowMs() };
        moduleState.hubReplyWaits.add(wait);
        window.setTimeout(() => {
            if (moduleState.hubReplyWaits.has(wait)) noteHubUnanswered(ctx || moduleState.renderContext, connection, matchId);
        }, hubReplyStallMs());
        return wait;
    }

    function hubReplyArrived(wait) {
        moduleState.hubReplyWaits.delete(wait);
    }

    /* An earlier reply on this socket is already past the play bound: the hub runs one invocation per
       connection at a time, so a call sent now would only queue behind it. */
    function hubReplyOverdue(connection) {
        const boundMs = commandHubReplyMs();
        const atMs = nowMs();
        for (const wait of moduleState.hubReplyWaits) {
            if (wait.connection === connection && atMs - wait.atMs >= boundMs) return true;
        }
        return false;
    }

    /* How a play's hub leg ends: "answered" (its CommandAccepted or CommandRejected arrived, or its
       wait was cancelled), "invoked" (the invoke came back first), or "late" (neither inside the
       bound). A failed invoke rejects, as it always did. */
    function hubReplyWithin(invocation, acknowledgement, boundMs) {
        return new Promise((resolve, reject) => {
            const timer = window.setTimeout(() => resolve("late"), boundMs);
            invocation.then(
                () => { window.clearTimeout(timer); resolve("invoked"); },
                error => { window.clearTimeout(timer); reject(error); });
            acknowledgement.promise.then(() => { window.clearTimeout(timer); resolve("answered"); });
        });
    }

    /* The socket left a reply HUB_REPLY_STALL_MS late while it still reads connected: nothing more is
       sent on it, and it is replaced now, by the same immediate attempt a foreground return makes
       for a socket that is down. Quietly, like the rejoin that repairs a hole in the event stream:
       nothing was lost that REST is not already carrying (plays go over REST meanwhile), and an
       attempt that then fails to connect opens its episode the ordinary way. Only for a match that
       went live here: one still staging has its own bound (PRESTART_ATTACH_TIMEOUT_MS). */
    function noteHubUnanswered(ctx, connection, matchId) {
        const normalized = String(matchId || "");
        if (!ctx
            || !connection
            || moduleState.connection !== connection
            || moduleState.unansweredHubConnection === connection
            || !isConnectionConnected(connection)
            || !matchIntentIsCurrent(normalized)
            || matchIsOver(normalized)
            || moduleState.snapshot?.is_final
            || !matchWentLive(normalized)) return false;
        moduleState.unansweredHubConnection = connection;
        if (moduleState.retryTimer) window.clearTimeout(moduleState.retryTimer);
        moduleState.retryTimer = 0;
        moduleState.retryRepairsHubAffinity = false;
        moduleState.retryWatchesAutomatic = false;
        moduleState.connectionAttemptDeadlineAtMs = 0;
        scheduleConnectionRetry(ctx, normalized, false, { quiet: true, now: true });
        return true;
    }

    /* A hub beat still unanswered on a socket the transport is letting go of is retired with that
       socket (2026-10-01). Nothing will ever answer it there, and while it stayed in flight every
       tick was dropped until HEARTBEAT_HUB_LEG_STALE_MS retired it: the socket that replaced a
       stalled one carried no beat, and the server heard none from this seat, for one or two more
       intervals. Retired here -- whatever let the socket go: the attach bound, the Retry on the
       staging error card, a rung of the ladder -- the next tick beats on the new socket, or over
       REST while none is connected. Only an unanswered HUB leg is retired: a flight already on its
       REST leg is answered by the match, not by a socket, and runs on. The orphaned invoke is a
       no-op when it settles, exactly like a flight superseded after an iOS freeze. */
    function retireHeartbeatHubLeg(connection) {
        const flight = moduleState.heartbeatFlightToken;
        if (!connection || !flight || flight.hubConnection !== connection || moduleState.heartbeatHubLegSinceMs <= 0) return;
        moduleState.heartbeatInFlight = false;
        moduleState.heartbeatFlightToken = null;
        moduleState.heartbeatHubLegSinceMs = 0;
    }

    function stopMatchHeartbeat() {
        if (moduleState.heartbeatTimer) {
            window.clearInterval(moduleState.heartbeatTimer);
            moduleState.heartbeatTimer = 0;
        }
        moduleState.heartbeatMatchId = "";
        moduleState.heartbeatInFlight = false;
        moduleState.heartbeatFlightToken = null;
        moduleState.heartbeatHubLegSinceMs = 0;
    }

    /* "I've played before" ends the First Show on the server inside the skip's own request
       (RivalsController.SkipOnboarding, EndFirstShowForSkipAsync), and the page stands the lesson down
       only once that answer and the boot payload's re-read are in (rivals.js tutskipgo, up to
       TUTORIAL_SKIP_REREAD_WAIT_MS later). The beat kept going meanwhile, so a tick in that window
       asked for a match the server had just ended: the hub refused it, its REST leg answered 404
       rivals_match_not_found, and the browser wrote a console error (batch 1088 live pass, Z1, 52 ms
       after the skip; there since 2026-10-14). The page holds every beat from the tap instead: the
       interval keeps its place and ticks into nothing, a return to the foreground probes nothing, and
       a beat already on its way sends no REST leg (its flight token is let go, as stopMatchHeartbeat
       lets it go). The release the page is handed lets the beat go on: after a refused skip the lesson
       beats again at its next tick, and after a skip that landed the match has already been let go
       (Match.standDownForSkip), so nothing beats for it. Only the latest hold is released by its own
       release, so a release that comes late never frees a hold made after it. */
    function holdHeartbeat() {
        const hold = {};
        moduleState.heartbeatHold = hold;
        moduleState.heartbeatInFlight = false;
        moduleState.heartbeatFlightToken = null;
        moduleState.heartbeatHubLegSinceMs = 0;
        return () => {
            if (moduleState.heartbeatHold === hold) moduleState.heartbeatHold = null;
        };
    }

    /* The projection pulse belongs to the MATCH, not to one socket -- exactly the correction the
       lifecycle heartbeat above already got, for exactly the same reason. It used to be started
       and stopped with the connection, so clearConnectionState stopped it, scheduleConnectionRetry
       stopped it through stopConnection({preserveMatch:true}), and nothing started it again until
       a fresh connection.start() resolved. The board was therefore frozen for the whole of every
       reconnect attempt: the match countdown stopped, the Show Time rings stopped, the meters
       stopped. Owner report 5 (2026-09-08) names precisely that -- "if your connection is spotty
       even the show time timers around the cards lag ... everything should be smooth and 100%
       client-predicted." A projection is dead reckoning off the last authoritative snapshot and
       needs no socket to do it, so it is keyed on the match id, survives a preserved-match
       teardown, and is retired only when the match itself is: a full stop, a dispose, or the
       final snapshot it refuses to project past.

       The app ping is the opposite case and stays with the connection, because what it measures
       is THAT socket's round trip -- a ping outliving its connection would report the quality of
       a channel nobody is listening on. */
    /* THE PULSE THAT DOUBLES (2026-12-16, thread "Remove the match hitches under 30 fps"; the field's reports after
       batch 1104: a weak phone's board drew a frame of 0.1 s or more every 2.4 s). The pulse is there so the board never
       goes a whole pulse without the match drawn at its time; every draw of the match does that, and a Snapshot, an
       Events frame, a transient's end or a play's receipt draws it as surely as the pulse does. The pulse used to draw
       again on its own beat whatever had drawn just before: at a weak phone's speed (the lab, Chrome's CPU throttle 6)
       eight in ten of its passes wrote nothing to the page at all, and one that came a few ms after a Snapshot's was a
       second whole board pass inside the same frame's time, which is where the stalls were (the update passes took
       25% of the stalled frames' time against 9% of all of it). So a beat that finds the match drawn less than a pulse
       ago (V2_PROJECTION_PULSE_SLACK_MS short of it counts as a pulse) draws nothing, and draws a pulse after that draw
       instead (pulseCatchUp) unless another draw came first: the board still goes at most a pulse without the match
       drawn at its time, as before, and never draws it twice within one. The interval keeps its beat and its match. */
    function startProjectionPulse(ctx, expectedMatchId = moduleState.matchId) {
        const normalized = String(expectedMatchId || "");
        if (!normalized) return;
        if (moduleState.pulseTimer && moduleState.pulseMatchId === normalized) return;
        stopProjectionPulse();
        moduleState.pulseMatchId = normalized;
        const beat = () => {
            if (!matchIntentIsCurrent(normalized)) return;
            // A final snapshot is the end of projection: nothing is left to dead-reckon, so the
            // pulse retires itself rather than running a no-op timer for the life of the tab.
            if (moduleState.snapshot?.is_final) { stopProjectionPulse(); return; }
            if (!moduleState.snapshot) return;
            const since = nowMs() - moduleState.projectedAtMs;
            if (!(since < V2_PROJECTION_PULSE_MS - V2_PROJECTION_PULSE_SLACK_MS)) { updateProjectedDom(ctx); return; }
            if (moduleState.pulseCatchUp) window.clearTimeout(moduleState.pulseCatchUp);
            moduleState.pulseCatchUp = window.setTimeout(() => {
                moduleState.pulseCatchUp = 0;
                if (moduleState.pulseMatchId === normalized) beat();
            }, Math.max(0, V2_PROJECTION_PULSE_MS - since));
        };
        moduleState.pulseTimer = window.setInterval(beat, V2_PROJECTION_PULSE_MS);
    }

    function startPulse(ctx, connection = moduleState.connection, expectedMatchId = moduleState.matchId) {
        startProjectionPulse(ctx, expectedMatchId);
        stopAppPing();
        void sendAppPing(ctx, connection, expectedMatchId);
        moduleState.appPingTimer = window.setInterval(() => {
            if (moduleState.connection !== connection || !matchIntentIsCurrent(expectedMatchId)) return;
            void sendAppPing(ctx, connection, expectedMatchId);
        }, APP_PING_INTERVAL_MS);
    }

    /* A ping changes the transport's timeouts and quality reading. Nothing on the board
       reads either. The reconnect notice draws its own pass in exposeReconnectEpisodeIfDue. */
    function updateConnectionQuality(ctx, quality, rttMs) {
        moduleState.connectionQuality = quality;
        moduleState.appPingRttMs = Number.isFinite(rttMs) ? Math.max(0, rttMs) : null;
        if (Number.isFinite(rttMs)) {
            noteLinkRtt(rttMs);
            moduleState.linkAnswers = 0;
        }
    }

    async function sendAppPing(
        ctx,
        connection = moduleState.connection,
        expectedMatchId = moduleState.matchId) {
        if (moduleState.appPingInFlight
            || !isConnectionConnected(connection)
            || moduleState.connection !== connection
            || !matchIntentIsCurrent(expectedMatchId)
            || moduleState.snapshot?.is_final
            || rateLimitCooldownMs() > 0) return;

        const startedAtMs = nowMs();
        const flightToken = {
            connection,
            expectedMatchId,
            intentGeneration: moduleState.connectionIntentGeneration
        };
        const flightIsCurrent = () => moduleState.appPingFlightToken === flightToken
            && moduleState.connection === connection
            && moduleState.connectionIntentGeneration === flightToken.intentGeneration
            && matchIntentIsCurrent(expectedMatchId)
            && !moduleState.snapshot?.is_final;
        moduleState.appPingInFlight = true;
        moduleState.appPingFlightToken = flightToken;
        const detectMissingPong = () => {
            moduleState.appPingWatchdogTimer = 0;
            if (!flightIsCurrent()) return;
            const elapsedMs = Math.max(0, nowMs() - startedAtMs);
            if (elapsedMs <= APP_PONG_TIMEOUT_MS) {
                moduleState.appPingWatchdogTimer = window.setTimeout(
                    detectMissingPong,
                    APP_PONG_TIMEOUT_MS - elapsedMs + 1);
                return;
            }
            updateConnectionQuality(ctx, "unstable", null);
            if (moduleState.appPingFlightToken === flightToken) {
                moduleState.appPingInFlight = false;
                moduleState.appPingFlightToken = null;
            }
        };
        moduleState.appPingWatchdogTimer = window.setTimeout(detectMissingPong, APP_PONG_TIMEOUT_MS);
        /* The label above is read by nobody; a pong this late is what replaces the socket. */
        const replyWait = awaitHubReply(ctx, connection, expectedMatchId);

        let pongReceived = false;
        try {
            await connection.invoke("Ping");
            if (!flightIsCurrent()) return;
            const rttMs = Math.max(0, nowMs() - startedAtMs);
            pongReceived = true;
            updateConnectionQuality(
                ctx,
                rttMs > APP_PING_DEGRADED_RTT_MS ? "degraded" : "healthy",
                rttMs);
        } catch (error) {
            /* The watchdog owns the public transition: an immediate transport
               exception is not unstable until the same >3 s no-pong boundary. */
            if (isRateLimitRefusal(error)) noteRateLimited(error);
        } finally {
            /* Any answer, a refusal or a closed socket included, is not a socket that answers nothing. */
            hubReplyArrived(replyWait);
            if (moduleState.appPingFlightToken === flightToken) {
                if (pongReceived && moduleState.appPingWatchdogTimer) {
                    window.clearTimeout(moduleState.appPingWatchdogTimer);
                    moduleState.appPingWatchdogTimer = 0;
                }
                if (pongReceived) {
                    moduleState.appPingInFlight = false;
                    moduleState.appPingFlightToken = null;
                }
            }
        }
    }

    async function sendHeartbeat(ctx, { supersedeInFlight = false } = {}) {
        if (moduleState.heartbeatHold) return;
        if (!matchIntentIsCurrent(moduleState.matchId) || moduleState.snapshot?.is_final) return;
        /* A beat inside a refused budget window is refused too; the next interval tick is at most
           five seconds away and the retry ladder owns the socket meanwhile (D-139). */
        if (rateLimitCooldownMs() > 0) return;
        if (moduleState.heartbeatInFlight) {
            /* An iOS freeze suspends an invoke mid-flight. On thaw the suspended flight still
               has to run out its own clock -- the SignalR server timeout, then the REST request
               timeout -- and while it does, this bare in-flight boolean drops every interval
               tick and every foreground resume, which is the exact moment a fresh snapshot
               matters most. A caller that knows the page just came back may therefore supersede
               it: nulling the flight token orphans the frozen invoke, and the flightIsCurrent()
               token check below already makes an orphan a no-op when it finally settles. A hub leg
               two beats unanswered is retired the same way by the next tick
               (HEARTBEAT_HUB_LEG_STALE_MS): a visible page has no foreground return to wait for. */
            const hubLegStalled = moduleState.heartbeatHubLegSinceMs > 0
                && nowMs() - moduleState.heartbeatHubLegSinceMs >= HEARTBEAT_HUB_LEG_STALE_MS;
            if (!supersedeInFlight && !hubLegStalled) return;
            moduleState.heartbeatFlightToken = null;
        }
        const expectedMatchId = moduleState.matchId;
        const flightToken = { expectedMatchId, intentGeneration: moduleState.connectionIntentGeneration };
        moduleState.heartbeatInFlight = true;
        moduleState.heartbeatFlightToken = flightToken;
        moduleState.heartbeatHubLegSinceMs = 0;
        // The REST leg is answered by the match, not by a socket, so only the
        // match intent may invalidate it. Binding it to the connection
        // generation instead means the reconnect ladder discards every resume
        // it races -- which is exactly when REST is the only channel left.
        const flightIsCurrent = () => moduleState.heartbeatFlightToken === flightToken
            && matchIntentIsCurrent(expectedMatchId);
        const hubFlightIsCurrent = () => flightIsCurrent()
            && moduleState.connectionIntentGeneration === flightToken.intentGeneration;
        let askAgain = false, restSentAtMs = 0;
        try {
            const connection = moduleState.connection;
            /* A socket that has left a reply stalled is being replaced: the beat goes over REST now. */
            if (answeringConnection(connection)) {
                try {
                    moduleState.heartbeatHubRejected = false;
                    flightToken.hubConnection = connection;
                    moduleState.heartbeatHubLegSinceMs = nowMs();
                    /* Watched like every hub call a live match waits on (area C audit, 2026-11-11): a beat
                       with no reply by the stall bound replaces the socket, quietly (noteHubUnanswered). The
                       beat a return to the foreground sends is that return's probe of a socket that may have
                       died while the page was frozen, so it waits on the hub only as long as a play does
                       (commandHubReplyMs) before its REST leg asks for the board. Back from a screen lock on
                       a socket that read connected and answered nothing, the board stood stale, with nothing
                       on it, until the next app ping's own stall bound: up to six seconds of the rival's
                       plays unseen. */
                    const invocation = connection.invoke("Heartbeat", expectedMatchId);
                    const replyWait = awaitHubReply(ctx, connection, expectedMatchId);
                    invocation.then(() => hubReplyArrived(replyWait), () => hubReplyArrived(replyWait));
                    const reply = supersedeInFlight
                        ? await hubReplyWithin(invocation, { promise: new Promise(() => { }) }, commandHubReplyMs())
                        : await invocation.then(() => "invoked");
                    if (moduleState.heartbeatFlightToken === flightToken) moduleState.heartbeatHubLegSinceMs = 0;
                    if (reply === "invoked" && (!hubFlightIsCurrent() || moduleState.snapshot?.is_final)) return;
                    // A resolved invoke is NOT proof of liveness. RivalsMatchHub.Heartbeat
                    // answers join_required / not_found / route-stale / rate-limited by
                    // sending CommandRejected and returning, so treating "no throw" as
                    // success leaves a socket that is connected but not joined believing it
                    // is in the match while presence is never touched and no snapshot lands.
                    // Falling through to REST is what re-establishes the seat.
                    if (reply === "invoked" && !moduleState.heartbeatHubRejected) return;
                } catch (error) {
                    if (moduleState.heartbeatFlightToken === flightToken) moduleState.heartbeatHubLegSinceMs = 0;
                    /* Authenticated REST heartbeat keeps presence and snapshots flowing while SignalR recovers.
                       Not after a budget refusal: REST spends the very budget that was refused. */
                    if (isRateLimitRefusal(error)) {
                        noteRateLimited(error);
                        return;
                    }
                }
            }
            if (!flightIsCurrent() || moduleState.snapshot?.is_final) return;
            if (!ctx.api) return;
            restSentAtMs = nowMs();
            const resume = await ctx.api(
                `/rivals/matches/${encodeURIComponent(expectedMatchId)}/heartbeat`
                    + `?afterEventSequence=${eventCursorParam()}`, {
                    method: "POST"
                });
            /* A beat answered too late to measure the link by has usually waited out the loss: the link is back, and
               one more beat now says how fast, instead of the next one up to five seconds on. And one more while
               attempts are held for a slow link: the slower of two readings rules (noteLinkRtt), so it takes two
               answers to say that the link is fast again. */
            noteLinkAnswer(restSentAtMs);
            askAgain = !isConnectionConnected(moduleState.connection)
                && moduleState.linkAnswers < (connectionAttemptTimeoutMs() > CONNECTION_ATTEMPT_TIMEOUT_MS ? 2 : 1);
            if (flightIsCurrent() && !moduleState.snapshot?.is_final) applyResume(ctx, resume, expectedMatchId);
        } catch (error) {
            /* A refusal is an answer too. A start with no board hears nothing else over REST. */
            if (restSentAtMs > 0 && Number(error?.status) > 0) noteLinkAnswer(restSentAtMs);
            if (isRateLimitRefusal(error)) noteRateLimited(error);
            if (flightIsCurrent() && !moduleState.snapshot?.is_final) {
                /* The beat was refused because the session behind this page has ended (D-139 follow-up 4): no socket,
                   beat or read of this match gets through without one, and the shell's availability check is what
                   stands the transport down and shows the sign-in card. While SignalR's automatic reconnect runs the
                   ladder only watches, so that check used to come only when the loop gave up: "Reconnecting..." for
                   thirty seconds on a link that worked, a socket attempt every two seconds on the token the server
                   had refused, and one /auth/token request a beat (area C audit, 2026-11-11). */
                if (error?.accountSessionEnded === true) {
                    void Promise.resolve(ctx?.onMatchUnavailable?.(expectedMatchId)).catch(() => { });
                    return;
                }
                const errorCode = connectionErrorCode(error);
                /* So was a match that is over: the server knows no such match any more. "Reconnecting" stood over the
                   finished board for up to thirty seconds, every beat answered, where the network lets requests
                   through and refuses the socket at once (round 3 audit, 2026-12-25). */
                if (errorCode === "rivals.match.not_found" && matchWentLive(expectedMatchId)) {
                    void Promise.resolve(ctx?.onMatchUnavailable?.(expectedMatchId)).catch(() => { });
                }
                if (errorCode === "rivals.match.event_cursor_invalid" || errorCode === "event_cursor_invalid") {
                    resetContinuityGeneration();
                }
                const routeRepairRequired = isHubRouteRepairCode(errorCode);
                const socketLost = !isConnectionConnected(moduleState.connection);
                if (socketLost) noteServerRefusal(error);
                /* Both channels lost and the edge saying the server is down: the server stands the
                   match still while it is away (2026-10-28), so the board stops here too -- every match
                   the server stands still, which the staged First Show is not (standsStillForServer). */
                if (socketLost && originDownStatus(error) && !moduleState.originDownSinceMs
                    && standsStillForServer(moduleState.snapshot)) {
                    moduleState.originDownSinceMs = currentServerUnixMs();
                }
                /* Nor does REST carry a match whose beat has just failed. */
                if (socketLost && !isRateLimitRefusal(error)) moduleState.restCarriedAtMs = 0;
                if (routeRepairRequired || socketLost) {
                    beginReconnectEpisode(expectedMatchId, ctx);
                }
                if (routeRepairRequired) requestHubAffinityRepair(ctx, expectedMatchId);
                else if (isTerminalMatchCode(errorCode)) {
                    recordTerminalConnectionFailure(ctx, expectedMatchId, errorCode);
                } else if (socketLost && isRetryableTransportFailure(error, errorCode)) {
                    // Both channels answered a fault at once. Opening the
                    // episode without an attempt behind it is what turns the
                    // banner into a state nothing can leave.
                    scheduleConnectionRetry(ctx, expectedMatchId);
                }
            }
        } finally {
            if (moduleState.heartbeatFlightToken === flightToken) {
                moduleState.heartbeatInFlight = false;
                moduleState.heartbeatFlightToken = null;
                moduleState.heartbeatHubLegSinceMs = 0;
                if (askAgain) void sendHeartbeat(ctx);
            }
        }
    }

    function updateProjectedDom(ctx) {
        renderServerUpdate(ctx);
    }

    function stopProjectionPulse() {
        if (moduleState.pulseTimer) {
            window.clearInterval(moduleState.pulseTimer);
            moduleState.pulseTimer = 0;
        }
        if (moduleState.pulseCatchUp) {
            window.clearTimeout(moduleState.pulseCatchUp);
            moduleState.pulseCatchUp = 0;
        }
        moduleState.pulseMatchId = "";
    }

    function stopPulse() {
        stopProjectionPulse();
        stopAppPing();
    }

    function stopAppPing() {
        if (moduleState.appPingTimer) {
            window.clearInterval(moduleState.appPingTimer);
            moduleState.appPingTimer = 0;
        }
        if (moduleState.appPingWatchdogTimer) {
            window.clearTimeout(moduleState.appPingWatchdogTimer);
            moduleState.appPingWatchdogTimer = 0;
        }
        moduleState.appPingInFlight = false;
        moduleState.appPingFlightToken = null;
    }

    function applyResume(ctx, resume, expectedMatchId = moduleState.matchId) {
        if (!resume || typeof resume !== "object" || !matchIntentIsCurrent(expectedMatchId)) return;
        const events = readValue(resume, "events", "Events") || [];
        const eventWindow = readValue(resume, "eventWindow", "EventWindow", "event_window");
        const appliedEvents = applyEvents(ctx, events, { eventWindow, render: false, present: false, sonify: false });
        if (!matchIntentIsCurrent(expectedMatchId)) return;
        const snapshotApplied = applySnapshot(
            ctx,
            readValue(resume, "snapshot", "Snapshot"),
            false,
            { render: false, sonify: false });
        /* Everything a resume recovers used to be applied with the presentation switched off, and
           then exactly ONE kind of moment -- a fizzle -- was handed back by name. So a client that
           repaired a single lost frame, reconnected, or simply fell back to the REST heartbeat took
           the whole window in silence: no Cut burst, no bow-out, no Finale flourish, no stage
           ovation. The state was right and the moment was gone, which is how one player watched a
           Cut land and the other only ever saw the telegraph that preceded it.

           The freshness rule is the one the fizzle already used, applied to every kind instead of
           being spelled out for one of them: recovering an hour-old event must draw nothing, and
           recovering a 300ms-old one must draw it with 300ms already spent. Presentation runs after
           the snapshot here rather than before it, which is the one place this reads differently
           from the live channel -- a Cut whose victim did not survive the same window can no longer
           be sided from the snapshot and is skipped, and the bow-out for that body carries the
           moment instead. It stays silent: sonifying a recovered window would put its voices out of
           order with the live stream, and the audio module's own reconnect suppression already
           rules on that. */
        if (snapshotApplied && matchIntentIsCurrent(expectedMatchId) && !moduleState.snapshot?.is_final) {
            captureTransientPresentation(ctx, appliedEvents, {
                authoritativeTimeMs: moduleState.snapshot?.time_ms
            });
        }
        renderServerUpdate(ctx);
        releaseEmotesForBoard(ctx);
    }

    /* A join replays the emotes of the last seconds ahead of the board they are drawn on. On a page just loaded into a
       match they were heard and never seen, the player's own said a second time among them (round 3 audit, 2026-12-25).
       The rival's wait for the first board; their expiry, the mute and the dedupe are asked then. */
    function holdEmoteForBoard(envelope) {
        if (String(readValue(envelope, "sender", "Sender") || "").toLowerCase() !== "rival") return;
        moduleState.emotesForBoard = moduleState.emotesForBoard.concat(envelope).slice(-8);
    }

    function releaseEmotesForBoard(ctx) {
        if (!moduleState.snapshot || !moduleState.emotesForBoard.length) return;
        const held = moduleState.emotesForBoard;
        moduleState.emotesForBoard = [];
        for (const envelope of held) applyEmoteEnvelope(ctx, envelope);
    }

    function applyEvents(ctx, events, { eventWindow = null, render = true, present = true, sonify = true } = {}) {
        const mark = window.HypeRivalsFreezeStep;
        const priorStep = mark?.("events");
        try {
        const incoming = Array.isArray(events) ? events.map(normalizeEvent).filter(Boolean) : [];
        const normalized = [];
        let detectedGap = false;
        let advanced = false;
        for (const event of incoming) {
            if (event.sequence <= 0) {
                normalized.push(event);
                continue;
            }
            if (event.sequence <= moduleState.eventCursor) continue;
            if (event.sequence !== moduleState.eventCursor + 1) {
                detectedGap = true;
                markEventGap(ctx);
                break;
            }
            moduleState.eventCursor = event.sequence;
            advanced = true;
            normalized.push(event);
        }

        const windowAfter = integerValue(readValue(eventWindow, "afterSequence", "AfterSequence", "after_sequence"), null);
        const windowThrough = integerValue(readValue(eventWindow, "throughSequence", "ThroughSequence", "through_sequence"), null);
        if (windowAfter != null && windowAfter > moduleState.eventCursor) {
            detectedGap = true;
            markEventGap(ctx);
        }
        if (windowThrough != null && windowThrough > moduleState.eventCursor) {
            detectedGap = true;
            markEventGap(ctx);
        }

        if (normalized.length > 0) {
            for (const event of normalized) {
                if (event.type === "command_accepted" && event.command_id) {
                    settlePendingCommandAck(event.command_id, {
                        accepted: true,
                        transport: "event",
                        receipt: event
                    });
                } else if (event.type === "command_rejected" && event.command_id) {
                    settlePendingCommandAck(event.command_id, {
                        accepted: false,
                        transport: "event",
                        error_key: event.detail?.startsWith?.("rivals.")
                            ? event.detail
                            : `rivals.match.${event.detail || "command_rejected"}`
                    });
                }
            }
            rememberHypeReconciliation(normalized);
            /* (a ride match replays its plays from this list, back to its last snapshot) */
            moduleState.events = moduleState.events.concat(normalized)
                .slice(moduleState.snapshot?.match_rules === "rides" ? -240 : -18);
            if (present) {
                captureTransientPresentation(ctx, normalized);
            }
            if (sonify) sonifyFilteredEvents(ctx, normalized);
        }
        /* A window proves the hole closed when it names a through-sequence this client has
           reached. A LIVE `Events` frame carries no window at all, so before this the ladder
           could deliver every missing event, advance the cursor across the whole hole, and
           still leave the gap latched -- nothing in the frame was allowed to clear it, and the
           board stayed frozen until a snapshot happened along or the eight-second adoption
           fired. A contiguous run that detected no hole is the same proof the window gives. */
        if (!detectedGap && windowThrough != null && windowThrough <= moduleState.eventCursor) clearEventGap();
        else if (!detectedGap && advanced && windowThrough == null) clearEventGap();
        if (!moduleState.eventGap) moduleState.error = "";
        if (render) renderServerUpdate(ctx);
        return normalized;
        } finally {
            mark?.(priorStep);
        }
    }

    /* How old a moment is on the clock of the snapshot it came with: 0 with no clock (it is happening now), null once it
       is over. */
    function momentAgeMs(event, authoritativeTimeMs) {
        /* Number(null) is 0 and 0 is finite, so the null default has to be excluded by hand:
           without it every LIVE batch reads as a recovery against a clock of zero, every event
           is older than that, and the board stops drawing anything at all. */
        if (authoritativeTimeMs == null || !Number.isFinite(Number(authoritativeTimeMs))) return 0;
        const ageMs = Number(authoritativeTimeMs) - Number(event.time_ms);
        return ageMs >= 0 && ageMs < V2_TRANSIENT_MS ? ageMs : null;
    }

    /* `authoritativeTimeMs` turns this into the RECOVERY reading of the same events: a resume can
       carry anything from one lost frame to half a minute of play, and replaying half a minute of
       impacts at once would be a lie about when they happened. Passing the snapshot's own clock
       keeps only what is still inside the transient window and ages each effect by how old it
       already is, so a Cut that landed 300ms ago finishes its wave 300ms early and one that landed
       four seconds ago draws nothing. Without it the caller means "these are happening now". */
    function captureTransientPresentation(ctx, events, { authoritativeTimeMs = null } = {}) {
        const now = presentationClock.now();
        const recovering = authoritativeTimeMs != null && Number.isFinite(Number(authoritativeTimeMs));
        for (const event of events) {
            const ageMs = momentAgeMs(event, authoritativeTimeMs);
            if (ageMs == null) continue;
            const receivedAt = now - ageMs;
            recordTraitEvent(event, receivedAt);
            if (event.type === "trick_fizzled" && V2_VISIBLE_FIZZLES.has(event.detail)) {
                const fizzleId = event.event_id || `fizzle:${event.sequence}`;
                if (moduleState.transientFizzle?.id === fizzleId) continue;
                /* Stage and seat are recorded HERE, with the event that carries them, exactly the
                   way transientCelebrations below already records them. They used to be re-derived
                   on every projection from `moduleState.events`, which is an eighteen-entry ring:
                   eighteen legitimate plays after a failed Trick, the event was evicted, the
                   derivation fell through to stage 0 and to the rival seat, and the chip explaining
                   that Trick moved to an unrelated lane while it was still on screen -- six
                   reproductions across both seats, all three stages and every fizzle cause (QA
                   2026-09-13, BATTLE-003). A transient that outlives its own event has to carry
                   everything it needs to draw itself. */
                moduleState.transientFizzle = {
                    id: fizzleId,
                    detail: event.detail,
                    cardId: event.card_id,
                    seat: event.seat,
                    stageId: normalizeCommandStageId(event.stage_id),
                    expiresAt: receivedAt + V2_TRANSIENT_MS
                };
            }
            if (event.type === "stage_won") {
                /* A list, not one slot: two stages can be taken in one moment, or a few seconds apart, and each
                   Ovation is its own. In one slot the second took the first one's place before a frame was drawn. */
                const celebrationId = event.event_id || `stage-won:${event.sequence}`;
                moduleState.transientCelebrations = moduleState.transientCelebrations
                    .filter(celebration => celebration.id !== celebrationId)
                    .concat({
                        id: celebrationId,
                        seat: event.seat,
                        stageId: normalizeCommandStageId(event.stage_id),
                        expiresAt: receivedAt + (moduleState.celebrationMs > 0 ? moduleState.celebrationMs : V2_TRANSIENT_MS)
                    });
            }
            const effectStageId = normalizeCommandStageId(event.stage_id);
            if (event.type === "act_moved" && effectStageId != null) {
                const originStageId = normalizeCommandStageId(
                    moduleState.snapshot?.acts?.find(act => act.instance_id === event.instance_id)?.stage_id);
                if (originStageId != null && originStageId !== effectStageId) {
                    appendTransientEffect(event, "transit-pull", originStageId, receivedAt, 850);
                }
                appendTransientEffect(event, "transit-push", effectStageId, receivedAt, 850);
            } else if (event.type === "act_died" && effectStageId != null) {
                /* As long as the board still draws the death itself (STALE_MS, rivals-route-parkfx.js). It was 850 ms: a
                   death a resume brought 0.9 to 1.5 s late, or one a stopped page drew late, had lost how it left, so
                   a body a Cut had ended took its bow. Its end asks for no pass (V2_ENDS_UNSEEN). */
                appendTransientEffect(event, "bow-out", effectStageId, receivedAt, 1_500);
            } else if (event.type === "finale_resolved" && effectStageId != null) {
                appendTransientEffect(event, "finale", effectStageId, receivedAt, 1_500);   // (as its body's way out, which says a Finale played)
            } else if (event.type === "finale_skipped_frozen" && effectStageId != null) {
                /* A Finale the Freeze denied. ResolveDeathTransaction emits act_died for every
                   dying body and then EITHER finale_resolved OR this, so with no branch of its own
                   a denied Finale drew the ordinary bow-out: the player watched the payoff they
                   were counting on not happen, and the board said nothing about why. Same window
                   as the flourish it stands in for, because it is the same moment. */
                appendTransientEffect(event, "finale-denied", effectStageId, receivedAt, 1_100);
            } else if (event.type === "act_encored" && effectStageId != null) {
                /* Time GIVEN. This is the only keyword interaction that hands a body its show
                   back, and it had no presentation at all: the cue played and the board said
                   nothing, so a player watched a Performer they had written off keep going with
                   no account of why. The same one moment and the same 1.1s life as the Cut it
                   mirrors, because it is the same kind of moment read the other way up. */
                appendImpactEffect(event, "encore", effectStageId, event.seat, receivedAt);
            } else if (event.type === "act_cut" && effectStageId != null && !isContinuousZoneCut(event)) {
                /* act_cut is emitted with seat null, so the side has to come from the victim -- and
                   the side is the whole of what this effect says about ownership, because a Cut only
                   ever reaches the caster's rival. A victim we cannot find gets no effect at all
                   rather than one drawn on the wrong half of the stage. */
                const victim = moduleState.snapshot?.acts?.find(act => act.instance_id === event.instance_id);
                if (victim?.seat) appendImpactEffect(event, "cut", effectStageId, victim.seat, receivedAt);
            } else if (event.type === "crowd_pop_resolved" && effectStageId != null && event.seat) {
                /* Hype BANKED, by a card that leaves nothing behind.
                   Owner, 2026-09-09: "after 1 second the hype on one of their stages went to 5 ...
                   Which card does it? I didn't see any cards on that stage." Popcorn Blast, and it
                   was working exactly as authored. A Trick is not an Act -- PlayCard never calls
                   CreateAct for one -- so no body enters, no tile is drawn and no ring appears; and
                   a stage-aimed Trick landing where the rival has built nothing cuts nobody, so
                   act_cut produces no impact either. The whole of what the board said was a meter
                   moving. The 1.0s cast telegraph is torn down at the instant of resolution, which
                   is the instant a player looks up.
                   Only crowd_pop_resolved is drawn. burst_resolved is the same effect cast by a
                   PERFORMER, and that one always seats a tile the player can already see.
                   The level comes off the pending trick the snapshot is still holding: the engine's
                   event carries none, and adding one would move the deterministic event ledger for
                   the sake of a caption. On the LIVE channel that lookup always succeeds -- the
                   snapshot predates the resolution and lists the trick for the whole entrance
                   second, exactly as the Cut above finds its victim. On the RECOVERY channel
                   presentation runs after the snapshot, so the trick may already be gone; the level
                   is then 0, which statedLevel draws as art with no numeral. A level nobody stated
                   is never defaulted to one, because that would be a lie about a rival's
                   collection. */
                const cast = (moduleState.snapshot?.pending_tricks || []).find(trick =>
                    trick.card_id === event.card_id
                    && trick.seat === event.seat
                    && normalizeCommandStageId(trick.stage_id) === effectStageId);
                appendPopEffect(event, effectStageId, event.seat, receivedAt, cast?.level);
            }
        }
        if (recovering) {
            /* An effect recovered later than its own window is not a moment any more. */
            moduleState.transientEffects = moduleState.transientEffects.filter(effect => effect.expiresAt > now);
        }
        scheduleTransientExpiry(ctx);
    }

    /* A Cut zone drains continuously and flushes its act_cut receipts at semantic boundaries --
       long after the depletion the player has been watching the ring do. Bursting on those would
       fire at the wrong moment and repeat, so only one-shot Cuts get an impact. The detail prefix
       is the only discriminator the wire carries; card_id is null on a zone tick too, but it is
       also null for a transit Cut, which IS a one-shot. */
    function isContinuousZoneCut(event) {
        return String(event?.detail || "").startsWith("kind=continuous_zone;");
    }

    /* A stage Cut is ONE moment, not one per body. The engine emits an act_cut for every victim on
       the same timestamp, so one kind, one time, one stage and one side are one entry, with a list of the
       bodies it reached.
       The time is the engine's own, to the millisecond. It was a bucket of 80 ms (the audio's voice window) until
       2026-12-25: a second Cut inside the same 80 ms was added to an entry the board had already drawn, and its
       numbers never showed. And the side is part of it: your Trick that ends a rival's Fireworks Tower cuts the rival,
       and the Tower's Finale cuts you in the same millisecond; as one entry it was drawn on one half alone, so one of
       the two players was never told what the moment had cost.
       Each victim carries the milliseconds it ACTUALLY lost -- amount is applied after Shield, so a
       Shielded body can be cut for nothing, and an Encore is clipped at printed Show Time so a
       near-full Performer gains nothing. Encore is the same shape read the other way up: one
       moment, one card, a list of bodies and what each of them got.
       The FIRST card stated in a moment owns it, and a later cardless receipt never clears that
       name. One moment really can hold receipts from two sources: Magnet Beam pulls a body and
       the move itself charges a two-second transit toll with no card behind it, then the card's
       own four-second cut lands at the same millisecond. Those seconds have always added up into one
       total, which is the honest thing for one moment -- so the label has to survive the same
       merge rather than being overwritten by whichever receipt happened to arrive last. */
    function appendImpactEffect(event, kind, stageId, seat, receivedAt) {
        const id = `${kind}:${Number(event.time_ms || 0)}:${stageId}:${seat}`;
        const previous = moduleState.transientEffects.find(effect => effect.id === id);
        const victims = (previous?.victims || []).concat({
            instanceId: event.instance_id,
            appliedMs: Math.max(0, Number(event.amount) || 0)
        });
        const named = previous?.cardId != null && previous?.cardId !== "";
        moduleState.transientEffects = moduleState.transientEffects
            .filter(effect => effect.id !== id)
            .concat({
                id,
                kind,
                stageId,
                seat,
                cardId: named ? previous.cardId : event.card_id,
                level: named ? previous.level : Math.max(0, Number(event.level) || 0),
                actKey: "",
                instanceId: event.instance_id,
                victims,
                expiresAt: receivedAt + 1_100
            })
            .slice(-V2_TRANSIENT_EFFECTS_MAX);
    }

    /* A Crowd Pop has no victim list, so it carries an amount instead. Two Pops on one stage
       at one time add up, exactly as two Cuts on one tile do, because the
       chip stands for the moment rather than for the card -- and printing one of two Pops would
       claim a stage moved by less than it did. Keyed by seat as well as stage: both players may
       Pop the same stage at the same time, and those are two chips on two halves. */
    function appendPopEffect(event, stageId, seat, receivedAt, level) {
        const id = `pop:${Number(event.time_ms || 0)}:${stageId}:${seat}`;
        const previous = moduleState.transientEffects.find(effect => effect.id === id);
        const named = previous?.cardId != null && previous?.cardId !== "";
        moduleState.transientEffects = moduleState.transientEffects
            .filter(effect => effect.id !== id)
            .concat({
                id,
                kind: "pop",
                stageId,
                seat,
                cardId: named ? previous.cardId : event.card_id,
                level: named ? previous.level : Math.max(0, Number(level) || 0),
                actKey: "",
                instanceId: null,
                victims: [],
                amount: Math.max(0, Number(previous?.amount) || 0) + Math.max(0, Number(event.amount) || 0),
                expiresAt: receivedAt + 1_100
            })
            .slice(-V2_TRANSIENT_EFFECTS_MAX);
    }

    /* The board's trait signals (rivals.js, the Card Trait Signals the owner approved 2026-11-06): what a card
       carries, played as it happens -- an Entrance Burst's stars, a Finale's rocket, an Attraction's pulse, a push or
       a pull, a Shield taking a Cut. Each moment is read off the events of one boundary together (a Kraken Tank's pulse
       and the move it caused share a time_ms), so the events themselves are kept here a little longer than a frame,
       each with the stage it left when it is a move (the snapshot still seats the body there). Its own list, so the
       board receipts above are never evicted by it. Live and recovered alike, inside the same window. */
    const TRAIT_EVENT_TYPES = new Set([
        "act_settled", "burst_resolved", "pulse_resolved", "spawn_resolved", "act_moved", "act_encored", "act_cut",
        "finale_resolved", "finale_skipped_frozen", "act_startled", "act_frozen", "act_died", "trick_fizzled",
        "trick_resolved", "crowd_pop_resolved"
    ]);
    function recordTraitEvent(event, receivedAt) {
        if (!TRAIT_EVENT_TYPES.has(event?.type)) return;
        const id = String(event.event_id || `${event.type}:${event.sequence}:${event.instance_id ?? ""}`);
        if (moduleState.traitEvents.some(entry => entry.id === id)) return;
        const fromStageId = event.type === "act_moved"
            ? normalizeCommandStageId(moduleState.snapshot?.acts?.find(act => act.instance_id === event.instance_id)?.stage_id)
            : null;
        const victim = event.type === "act_cut"
            ? moduleState.snapshot?.acts?.find(act => act.instance_id === event.instance_id)
            : null;
        moduleState.traitEvents = moduleState.traitEvents
            .filter(entry => entry.expiresAt > receivedAt - V2_TRANSIENT_MS)
            .concat({
                id,
                type: event.type,
                timeMs: Number(event.time_ms) || 0,
                seat: event.seat || victim?.seat || null,
                stageId: normalizeCommandStageId(event.stage_id),
                fromStageId,
                instanceId: event.instance_id ?? null,
                cardId: event.card_id ?? null,
                actKey: event.act_key || "",
                amount: Number(event.amount) || 0,
                detail: String(event.detail || ""),
                shieldBeforeMs: victim ? Math.max(0, Number(victim.shield_ms) || 0) : 0,
                receivedAt,
                expiresAt: receivedAt + V2_TRANSIENT_MS
            })
            .slice(-64);
    }

    function appendTransientEffect(event, kind, stageId, receivedAt, durationMs) {
        const baseId = event.event_id || `${event.sequence}:${event.instance_id ?? ""}`;
        const id = `${baseId}:${kind}`;
        moduleState.transientEffects = moduleState.transientEffects
            .filter(effect => effect.id !== id)
            .concat({
                id,
                kind,
                stageId,
                seat: event.seat,
                cardId: event.card_id,
                actKey: event.act_key,
                instanceId: event.instance_id,
                expiresAt: receivedAt + durationMs
            })
            .slice(-V2_TRANSIENT_EFFECTS_MAX);
    }

    /* What runs out unseen owes the board no draw of its own (lighter matches, 2026-12-23). An Encore, a Crowd Pop and a
       Cut on one body are drawn by motions that have faded to nothing before their entry runs out (1.06 s of 1.1 s:
       cutchip, cutwave and cutflash, rivals.css), and a body's way out and its Finale are drawn once, as they begin
       (Match.paintActExits). Each used to ask for a pass as it ran out, one in six of all passes in a busy match, to take
       away a node nobody could see. The pass that comes next, a pulse later at most, takes it away now (Match.passLight).
       A Cut on several bodies reaches the far ones up to 110 ms late (Match.paintCut, CUT_STAGGER_MS), so their numbers
       are still fading as it runs out; a line of words and a body crossing to another stage are seen until they end too.
       Those still end on their own moment; and a lesson keeps every end, because its Coach reads the Cuts still listed
       (Match.lightDrillCue). */
    const V2_ENDS_UNSEEN = new Set(["cut", "encore", "pop", "bow-out", "finale"]);
    const endsUnseen = effect => V2_ENDS_UNSEEN.has(effect.kind) && !(effect.kind === "cut" && effect.victims?.length > 1);

    function scheduleTransientExpiry(ctx) {
        if (moduleState.transientTimer) window.clearTimeout(moduleState.transientTimer);
        const expiries = [
            moduleState.transientFizzle?.expiresAt,
            ...moduleState.transientCelebrations.map(celebration => celebration.expiresAt),
            ...moduleState.transientEffects.map(effect => effect.expiresAt)
        ]
            .filter(value => Number.isFinite(value));
        if (!expiries.length) {
            moduleState.transientTimer = 0;
            return;
        }
        moduleState.transientTimer = window.setTimeout(() => {
            moduleState.transientTimer = 0;
            const now = presentationClock.now();
            const seen = !!moduleState.snapshot?.coach_overlay
                || moduleState.transientFizzle?.expiresAt <= now
                || moduleState.transientCelebrations.some(celebration => celebration.expiresAt <= now)
                || moduleState.transientEffects.some(effect => effect.expiresAt <= now && !endsUnseen(effect));
            if (moduleState.transientFizzle?.expiresAt <= now) moduleState.transientFizzle = null;
            moduleState.transientCelebrations = moduleState.transientCelebrations.filter(celebration => celebration.expiresAt > now);
            moduleState.transientEffects = moduleState.transientEffects.filter(effect => effect.expiresAt > now);
            if (seen) renderServerUpdate(ctx);
            scheduleTransientExpiry(ctx);
        }, Math.max(0, Math.min(...expiries) - presentationClock.now()) + 16);
    }

    function clearTransientPresentation() {
        if (moduleState.transientTimer) window.clearTimeout(moduleState.transientTimer);
        moduleState.transientTimer = 0;
        moduleState.transientFizzle = null;
        moduleState.transientCelebrations = [];
        moduleState.transientEffects = [];
        moduleState.traitEvents = [];
    }

    function presentationMatchId(ctx) {
        return String(ctx?.match?.match_id
            || ctx?.match?.id
            || ctx?.state?.currentMatch?.match?.match_id
            || ctx?.state?.currentMatch?.match?.id
            || moduleState.matchId
            || "");
    }

    /* The answer to an emote the client sent over REST rather than the hub -- an earned emote, which the
       server checks against what the player owns there (rivals.js sendTaunt) -- applied as the sender's
       own envelope, exactly as emote() applies its own REST answer. The server echoes a sent emote only
       to a hub connection it holds, so with the socket down or being repaired this answer is all the
       sender hears back; until 2026-10-06 it was dropped, and such an emote made no sound for its sender
       (owner relay of a test report from Android, inside Telegram, behind a VPN). When the hub does echo
       it, the echo carries the same command id and applyEmoteEnvelope drops whichever of the two lands
       second. */
    function acknowledgeRestEmote(ctx, matchId, commandId, emoteId, response) {
        const normalizedMatchId = String(matchId || "");
        if (response?.accepted !== true || !normalizedMatchId || !matchIntentIsCurrent(normalizedMatchId)) return false;
        return applyEmoteEnvelope(ctx, {
            matchId: normalizedMatchId,
            commandId: String(commandId || ""),
            emoteId: String(emoteId || ""),
            sender: "self",
            expiresUtcMs: readValue(response, "emoteExpiresUtcMs", "EmoteExpiresUtcMs", "emote_expires_utc_ms")
        });
    }

    function applyTerminalSocialEnvelopes(source, ctx = moduleState.renderContext) {
        const delivery = source?.terminal_delivery || source?.terminalDelivery || source;
        const payload = delivery?.payload;
        if (!payload || typeof payload !== "object" || Array.isArray(payload)) return 0;
        const matchId = String(readValue(delivery, "matchId", "MatchId", "match_id")
            || readValue(payload, "matchId", "MatchId", "match_id")
            || "");
        const expectedMatchId = presentationMatchId(ctx);
        if (!matchId || !expectedMatchId || matchId !== expectedMatchId) return 0;
        const social = readValue(payload, "socialEmotes", "SocialEmotes", "social_emotes");
        if (!Array.isArray(social) || social.length === 0) return 0;

        let applied = 0;
        for (const envelope of social) {
            if (!envelope || typeof envelope !== "object" || Array.isArray(envelope)) continue;
            const envelopeMatchId = String(readValue(envelope, "matchId", "MatchId", "match_id") || "");
            if (envelopeMatchId !== matchId) continue;
            // Absolute expiry is enforced once, inside applyEmoteEnvelope, so the
            // live, reconnect-replay and terminal-recovery consumers cannot drift
            // apart. Re-checking it here would let a consumer that skips the
            // shared path keep rendering an aged-out envelope.
            if (applyEmoteEnvelope(ctx, envelope)) applied += 1;
        }
        return applied;
    }

    function applyEmoteEnvelope(ctx, envelope) {
        if (!envelope || typeof envelope !== "object") return false;
        const matchId = String(readValue(envelope, "matchId", "MatchId", "match_id") || "");
        const emoteId = String(readValue(envelope, "emoteId", "EmoteId", "emote_id") || "");
        const commandId = String(readValue(envelope, "commandId", "CommandId", "command_id") || "");
        const sender = String(readValue(envelope, "sender", "Sender") || "").toLowerCase();
        const senderSeat = String(readValue(envelope, "senderSeat", "SenderSeat", "sender_seat") || "").toLowerCase();
        const rawOutboxSequence = readValue(envelope,
            "outboxSequence", "OutboxSequence", "outbox_sequence");
        const outboxSequence = rawOutboxSequence == null || rawOutboxSequence === ""
            ? null
            : Number(rawOutboxSequence);
        // Absolute expiry is authority-required on EVERY delivery DTO -- live
        // SignalR, mailbox drain, reconnect replay and terminal recovery. This is
        // the one shared dedupe/render path, so enforcing it here is what makes
        // an aged-out envelope unrenderable no matter which consumer produced it.
        const expiresUtcMs = Number(readValue(envelope,
            "expiresUtcMs", "ExpiresUtcMs", "expires_utc_ms"));
        if (!Number.isSafeInteger(expiresUtcMs)
            || expiresUtcMs <= (currentServerTimeMs() ?? Date.now())) return false;
        if (matchId !== presentationMatchId(ctx) || !/^\d+$/.test(emoteId) || (sender !== "self" && sender !== "rival")) return false;
        if (senderSeat && senderSeat !== "blue" && senderSeat !== "red") return false;
        if (outboxSequence != null && (!Number.isSafeInteger(outboxSequence) || outboxSequence <= 0)) return false;
        if (outboxSequence != null && (!commandId || !senderSeat)) return false;
        if (sender === "rival" && rivalEmotesMuted(ctx, matchId)) return false;

        const receivedAtMs = nowMs();
        const selfSeat = String(moduleState.snapshot?.self?.seat || "").toLowerCase();
        if (senderSeat && (selfSeat === "blue" || selfSeat === "red")) {
            const expectedSender = senderSeat === selfSeat ? "self" : "rival";
            if (sender !== expectedSender) return false;
        }
        const outboxKey = outboxSequence == null ? "" : `${matchId}:outbox:${outboxSequence}`;
        const commandKey = commandId ? `${matchId}:${sender}:${commandId}` : "";
        const outboxSignature = outboxKey ? `${commandId}:${senderSeat}:${emoteId}` : "";
        const priorOutboxSignature = outboxKey
            ? moduleState.seenEmoteOutboxSignatures.get(outboxKey)
            : null;
        if (priorOutboxSignature) {
            if (priorOutboxSignature !== outboxSignature) {
                console.warn("[rivals emote] rejected conflicting durable outbox replay", {
                    matchId,
                    outboxSequence
                });
            }
            return false;
        }
        if ((outboxKey && moduleState.seenEmoteCommandIds.has(outboxKey))
            || (commandKey && moduleState.seenEmoteCommandIds.has(commandKey))) return false;
        const durableEmoteKey = outboxKey || commandKey;
        for (const key of [outboxKey, commandKey].filter(Boolean)) {
            moduleState.seenEmoteCommandIds.add(key);
            moduleState.seenEmoteCommandOrder.push(key);
            if (key === outboxKey) moduleState.seenEmoteOutboxSignatures.set(key, outboxSignature);
            while (moduleState.seenEmoteCommandOrder.length > EMOTE_COMMAND_DEDUPE_LIMIT) {
                const expiredKey = moduleState.seenEmoteCommandOrder.shift();
                moduleState.seenEmoteCommandIds.delete(expiredKey);
                moduleState.seenEmoteOutboxSignatures.delete(expiredKey);
            }
        }
        const emoteKey = durableEmoteKey || `${matchId}:${sender}:${emoteId}`;
        if (!durableEmoteKey && moduleState.lastEmoteKey === emoteKey
            && receivedAtMs - moduleState.lastEmoteReceivedAtMs < 750) return false;
        moduleState.lastEmoteKey = emoteKey;
        moduleState.lastEmoteReceivedAtMs = receivedAtMs;

        const seat = senderSeat || (sender === "self" ? selfSeat : (selfSeat === "blue" ? "red" : selfSeat === "red" ? "blue" : ""));
        const event = {
            event_id: durableEmoteKey ? `emote:${durableEmoteKey}` : `emote:${emoteKey}:${receivedAtMs}`,
            sequence: 0,
            time_ms: Number(projectSnapshot(moduleState.snapshot)?.elapsed_ms || moduleState.snapshot?.elapsed_ms || 0),
            type: "emote",
            kind: "emote",
            seat,
            stage_id: null,
            card_id: "",
            instance_id: null,
            amount: 0,
            detail: "",
            command_id: commandId,
            data: { emote_id: emoteId, outbox_sequence: outboxSequence, sender }
        };
        moduleState.events = moduleState.events.concat(event).slice(-18);
        /* An emote is heard as it is drawn, whichever seat sent it. The emote id rides along so an
           animated emote sounds its own cue in place of the taunt cue -- once that cue is decoded; the
           audio module decides, and never waits to. The rival's used to reach the module through the
           board's sonified stream, whose join and reconnect gates keep a REPLAYED window of play quiet,
           and a rejoin is exactly when an emote is replayed: the server sends every live one ahead of
           the Resume. So a rival emote that arrived while the link was being repaired was drawn and
           never heard, and on a link that keeps dropping that was most of them (owner relay of a test
           report, 2026-10-06: Android, inside Telegram, behind a VPN). An emote is drawn only until its
           own expiry, which is the only bound its sound needs. */
        window.HypeRivalsAudio?.trigger(sender === "self" ? "social.taunt.sent" : "social.taunt.received",
            { eventId: event.event_id, emoteId });
        try { ctx?.onEmote?.(event); } catch (_) {}
        renderServerUpdate(ctx);
        return true;
    }

    function applySnapshot(ctx, rawSnapshot, ended = false, { render = true, sonify = true } = {}) {
        const mark = window.HypeRivalsFreezeStep;
        const priorStep = mark?.("snapshot");
        try {
        const snapshot = normalizeSnapshot(rawSnapshot);
        if (!snapshot) return false;
        if (snapshot.is_v2 && !matchIntentIsCurrent(snapshot.match_id)) return false;
        const priorSequence = integerValue(moduleState.snapshot?.last_event_sequence, -1);
        const priorTimeMs = integerValue(moduleState.snapshot?.time_ms, -1);
        if (snapshot.is_v2 && snapshot.last_event_sequence < priorSequence) return false;
        if (snapshot.is_v2
            && snapshot.last_event_sequence === priorSequence
            /* Match time stands still in a server pause: there, when the server read them tells two answers apart. An
               older one over REST put a 3-2-1 back to "The server is restarting" (round 3 audit, 2026-12-25). */
            && (snapshot.time_ms < priorTimeMs
                || (snapshot.time_ms === priorTimeMs && snapshot.server_unix_ms != null
                    && snapshot.server_unix_ms < Number(moduleState.snapshot?.server_unix_ms ?? 0)))) return false;

        snapshot.client_received_ms = nowMs();
        snapshot.client_received_unix_ms = Date.now();
        moduleState.originDownSinceMs = 0;
        moduleState.serverRefusedSinceMs = 0;
        // Which channel carried this authority, so recovery can tell a match that
        // is merely degraded from one that has actually gone dark.
        /* Credited to the socket only once it is this match's live stream. One that is up and has not joined yet has
           delivered nothing: crediting it took the evidence away from the episode opened a few lines down, and
           "Reconnecting" came up with its cue just as REST had refreshed the board (round 3 audit, 2026-12-25). */
        moduleState.restCarriedAtMs = liveStreamReaches(snapshot.match_id) ? 0 : nowMs();
        if (snapshot.server_unix_ms != null) {
            observeServerTime(snapshot.server_unix_ms, snapshot.client_received_ms);
        }
        moduleState.phaseCurve = phaseCurveFromContext(ctx, snapshot.energy_phase_multipliers, snapshot.coach_overlay?.clock_zero_ms);
        moduleState.snapshot = snapshot;
        moduleState.initialJoinFailureCount = 0;
        moduleState.initialJoinFailed = false;
        moduleState.connectionTerminal = false;
        let restOnlyRecovery = false;
        if (moduleState.reconnectEpisodeActive && moduleState.reconnectEpisodeMatchId === snapshot.match_id) {
            moduleState.reconnectSnapshotReceived = true;
            restOnlyRecovery = completeReconnectEpisode(snapshot.match_id)
                && !isConnectionConnected(moduleState.connection);
        }
        /* A snapshot is proof of authority, never proof of delivery. While a hole in the event
           stream is still open the repair ladder is mid-climb, and zeroing its attempt counter
           on every accepted snapshot restarts that climb at its first rung -- a full socket
           rebuild every 150ms on a connection that is working. Leave the climbing ladder alone;
           clearEventGap resets it the moment the hole closes. */
        if (!moduleState.eventGap) resetConnectionRetry();
        if ((restOnlyRecovery || !liveStreamReaches(snapshot.match_id))
            && !snapshot.is_final && matchIntentIsCurrent(snapshot.match_id)) {
            // Authoritative play resumed over REST while live delivery is still
            // gone. Clearing the ladder here would leave the match on the
            // heartbeat cadence with nothing left trying to restore the socket --
            // including the case where the socket never came up at all, which
            // opens no episode to recover from and so re-armed nothing, and the
            // case where it came up and joined nothing.
            scheduleConnectionRetry(ctx, snapshot.match_id);
        }
        if (snapshot.is_v2 && snapshot.is_final) clearEventGap();
        else if (snapshot.is_v2 && snapshot.last_event_sequence > moduleState.eventCursor) {
            /* The snapshot IS the state: hype, energy, hands, acts, stages and clock, all at the
               sequence it names. The events behind it only say how the board got there. Ask for
               the missing window while there is any chance of getting it, but once the repair
               ladder has run its course, adopt the snapshot's sequence and let the match carry
               on. A hole nobody could fill used to hold the board for the rest of the clock --
               reconnecting banner up, every card refused, the rival playing on -- and nothing
               was left that could ever clear it, because the only thing that cleared it was a
               snapshot at a sequence the stalled cursor could no longer reach. */
            if (eventGapIsUnbridgeable()) {
                moduleState.eventCursor = snapshot.last_event_sequence;
                clearEventGap();
            } else markEventGap(ctx);
        }
        else if (snapshot.is_v2) clearEventGap();
        if (!moduleState.eventGap) moduleState.error = "";
        moduleState.reconnecting = moduleState.reconnectEpisodeActive
            && moduleState.reconnectVisibilityExposed;
        /* A card replay (HypeRivalsMatchReplay) plays in a dialog, never in a match: it sounds nothing. */
        if (!REPLAY && snapshot.match_rules === "rides") reportAudioRevisionOnceLaunched();
        else if (!REPLAY) {
        window.HypeRivalsAudio?.handleMatchSnapshot(moduleState.snapshot, {
            sonify,
            phaseCurve: moduleState.phaseCurve
        });
        reportAudioRevisionOnceLaunched();
        /* Deliberately NOT behind `sonify`. That flag suppresses a BACKLOG -- the window a join
           or a reconnect replays, whose voices would land out of order with the live stream --
           and a terminal is neither replayed nor out of order: it is the last thing that
           happened and the player is looking at it right now. A resume or a reconnect that
           landed on a final snapshot showed VICTORY in complete silence, which is the one
           moment in the game that has no business being quiet. handleMatchEnd is idempotent per
           match, so the live path that already sounded its ending is untouched. */
        if (ended || snapshot.is_final) window.HypeRivalsAudio?.handleMatchEnd(moduleState.snapshot);
        }
        notifyMatchEnded(ctx);
        if (render) {
            renderServerUpdate(ctx);
            releaseEmotesForBoard(ctx);
        }
        if (snapshot.is_final) {
            stopMatchHeartbeat();
            releaseScreen();
            stopAfterFinalResult(snapshot.match_id);
        } else if (matchIntentIsCurrent(snapshot.match_id)) holdScreen();
        return true;
        } finally {
            mark?.(priorStep);
        }
    }

    /* A hole in the event stream is not a lost link. While the socket is up, the rejoin that repairs
       the hole is scheduled without opening a reconnect episode, so nothing about the connection is
       disclosed for it (owner report 2026-09-24): a hole the rejoin cannot fill used to re-open an
       episode after every rejoin, and with the notice at half a second the band would come and go
       over a socket that was working. A rejoin that then fails to connect is a real loss and opens
       its episode the ordinary way. */
    function markEventGap(ctx) {
        if (REPLAY) return;
        const quiet = isConnectionConnected(moduleState.connection);
        if (moduleState.eventGap) {
            /* A gap that outlives its first repair keeps the ladder armed. Without this the one
               attempt scheduled when the gap opened was the only attempt ever made: every later
               call landed here and returned, so a hole the first rebuild could not bridge left
               nothing at all still trying to bridge it. */
            if (!moduleState.retryTimer) scheduleConnectionRetry(ctx, moduleState.matchId, false, { quiet });
            return;
        }
        moduleState.eventGap = true;
        moduleState.eventGapAtMs = nowMs();
        moduleState.error = "rivals.ui.connection_retry";
        scheduleConnectionRetry(ctx, moduleState.matchId, false, { quiet });
    }

    /* True once the repair ladder has had its full run at a hole and still not closed it. */
    function eventGapIsUnbridgeable() {
        return moduleState.eventGap
            && moduleState.eventGapAtMs > 0
            && nowMs() - moduleState.eventGapAtMs >= EVENT_GAP_RESYNC_MS;
    }

    function clearEventGap() {
        if (!moduleState.eventGap) return;
        moduleState.eventGap = false;
        moduleState.eventGapAtMs = 0;
        moduleState.error = "";
        moduleState.connectionRetryAttempt = 0;
        if (moduleState.retryTimer) {
            window.clearTimeout(moduleState.retryTimer);
            moduleState.retryTimer = 0;
            moduleState.retryRepairsHubAffinity = false;
        }
    }

    function normalizeSnapshot(snapshot) {
        if (!snapshot || typeof snapshot !== "object") return null;
        const match = readValue(snapshot, "match", "Match");
        if (!match || typeof match !== "object") return null;
        return normalizeV2Snapshot(snapshot, match);
    }

    function normalizeV2Snapshot(hosted, match) {
        const timeMs = Math.max(0, integerValue(readValue(match, "timeMs", "TimeMs", "time_ms"), 0));
        const regulationMs = Math.max(1, integerValue(readValue(hosted, "regulationMs", "RegulationMs", "regulation_ms"), 180_000));
        const overtimeEndMs = Math.max(regulationMs, integerValue(readValue(hosted, "overtimeEndMs", "OvertimeEndMs", "overtime_end_ms"), 300_000));
        const energyCap = Math.max(1, integerValue(readValue(hosted, "energyCap", "EnergyCap", "energy_cap"), 10));
        const energyUnitDenominator = Math.max(1, integerValue(readValue(hosted, "energyUnitDenominator", "EnergyUnitDenominator", "energy_unit_denominator"), 2_800));
        const crowdMilliHype = Math.max(1, integerValue(readValue(hosted, "crowdMilliHype", "CrowdMilliHype", "crowd_milli_hype"), 100_000));
        const blue = normalizeV2Player(readValue(match, "blue", "Blue"), energyUnitDenominator);
        const red = normalizeV2Player(readValue(match, "red", "Red"), energyUnitDenominator);
        const self = blue.is_private ? blue : red.is_private ? red : blue;
        const rival = self.seat === "red" ? blue : red;
        const acts = (readValue(match, "acts", "Acts") || []).map(act => normalizeV2Act(act, timeMs));
        const stages = (readValue(match, "stages", "Stages") || []).map(stage =>
            normalizeV2Stage(stage, acts, crowdMilliHype));
        const ended = Boolean(readValue(hosted, "isFinal", "IsFinal", "is_final")
            ?? readValue(match, "ended", "Ended"));
        const overtime = Boolean(readValue(match, "overtime", "Overtime"));
        const targetableIntentValue = readValue(
            hosted,
            "targetableIntents",
            "TargetableIntents",
            "targetable_intents");
        return {
            is_v2: true,
            match_id: String(readValue(match, "matchId", "MatchId", "match_id") || moduleState.matchId || ""),
            time_ms: timeMs,
            elapsed_ms: timeMs,
            last_event_sequence: Math.max(0, integerValue(readValue(match, "lastEventSequence", "LastEventSequence", "last_event_sequence"), 0)),
            server_unix_ms: numberValue(readValue(hosted, "serverUnixMs", "ServerUnixMs", "server_unix_ms"), null),
            /* The server's wall-clock instant at which time_ms was the match's own time (2026-11-18), which is where the
               board is carried forward from (projectSnapshot). Null from a server that does not send it. */
            match_time_at_unix_ms: numberValue(readValue(hosted, "matchTimeAtUnixMs", "MatchTimeAtUnixMs", "match_time_at_unix_ms"), null),
            regulation_ms: regulationMs,
            overtime_end_ms: overtimeEndMs,
            main_clock_remaining_ms: Math.max(0, regulationMs - timeMs),
            overtime_remaining_ms: timeMs < regulationMs ? overtimeEndMs - regulationMs : Math.max(0, overtimeEndMs - timeMs),
            overtime,
            crowd_milli_hype: crowdMilliHype,
            max_energy: energyCap,
            energy_unit_denominator: energyUnitDenominator,
            energy_phase_multipliers: normalizeEnergyPhaseMultipliers(readValue(
                hosted, "energyPhaseMultipliers", "EnergyPhaseMultipliers", "energy_phase_multipliers")),
            is_final: ended,
            winner: normalizeWinner(readValue(hosted, "winner", "Winner") ?? readValue(match, "winner", "Winner")),
            end_reason: normalizeEnum(readValue(hosted, "endReason", "EndReason", "end_reason")
                ?? readValue(match, "endReason", "EndReason", "end_reason"), V2_END_REASONS),
            match_commitment: String(readValue(hosted, "matchCommitment", "MatchCommitment", "match_commitment") || ""),
            viewer_permutation: [...(readValue(hosted, "viewerPermutation", "ViewerPermutation", "viewer_permutation") || [])]
                .map(normalizeCardId).filter(cardId => cardId != null),
            viewer_levels: [...(readValue(hosted, "viewerLevels", "ViewerLevels", "viewer_levels") || [])],
            self_lifecycle: normalizeLifecycle(readValue(hosted, "selfLifecycle", "SelfLifecycle", "self_lifecycle")),
            legal_intents: (readValue(hosted, "legalIntents", "LegalIntents", "legal_intents") || []).map(normalizeLegalIntent).filter(Boolean),
            targetable_intents: Array.isArray(targetableIntentValue)
                ? targetableIntentValue.map(normalizeLegalIntent).filter(Boolean)
                : null,
            self,
            rival,
            players: [blue, red],
            stages,
            acts,
            zones: (readValue(match, "zones", "Zones") || []).map(normalizeZone),
            pending_tricks: (readValue(match, "pendingTricks", "PendingTricks", "pending_tricks") || []).map(normalizePendingTrick),
            coach_overlay: normalizeCoach(readValue(hosted, "coachOverlay", "CoachOverlay", "coach_overlay")),
            server_pause: normalizeServerPause(readValue(hosted, "paused", "Paused", "server_pause")),
            ...normalizeRides(hosted)
        };
    }

    /* A match played on rides (docs/plans/2026-12-26-ride-match/CONTRACT.md, section 4): its rules' name and its whole
       public state, numbers in lists, as the server wrote them. The hub writes a member by its C# name and REST by its
       short one, so both are read. Every other match carries neither, and its snapshot is the one it always was. */
    const RIDES_FIELDS = ["v", "t", "uid", "max", "hp", "open", "broken", "army", "pend", "zones", "sum"];
    function normalizeRides(hosted) {
        if (readValue(hosted, "matchRules", "MatchRules", "match_rules") !== "rides") return null;
        const raw = readValue(hosted, "rides", "Rides");
        if (!raw || typeof raw !== "object") return { match_rules: "rides", rides: null };
        const rides = {};
        for (const field of RIDES_FIELDS) rides[field] = readValue(raw, field, field[0].toUpperCase() + field.slice(1));
        return { match_rules: "rides", rides };
    }

    /* A match the server lost stands still until everyone is back and a 3-2-1 has run (2026-10-28):
       how long it has stood still so far and, once the countdown is decided, how long is left of it.
       Null while the match runs, which is every snapshot of a match the server never lost. */
    function normalizeServerPause(pause) {
        if (!pause || typeof pause !== "object") return null;
        const resumeInMs = readValue(pause, "resumeInMs", "ResumeInMs", "resume_in_ms");
        return {
            resume_in_ms: resumeInMs == null ? null : Math.max(0, integerValue(resumeInMs, 0)),
            down_ms: Math.max(0, integerValue(readValue(pause, "downMs", "DownMs", "down_ms"), 0))
        };
    }

    /* What the edge answers for a server that is down: the 5xx of the origin itself while IIS stops or
       starts, and the one Cloudflare gives while it cannot reach it at all. Anything else is the server answering.
       So is an answer the app wrote in its own JSON (api() marks it appAnswered), as the server card reads it:
       its 500 is a fault of one request, never an outage, and the board froze on it while the server ran the
       match on. Its 503 (runtime_unavailable, runtime_owned_elsewhere) is the server up and refusing to run the
       match here, which a planned handoff answers for well under a second and the worker that took over from a
       crashed one answers for as long as the lease of the dead one holds. So it says the server is away only
       once it has held for SERVER_REFUSAL_PAUSE_MS, the shortest gap the server itself stands a match still for
       (RivalsV2DowntimePause.ShortestPausedGapMs): a handoff runs on, as the server runs it on. */
    const SERVER_REFUSAL_PAUSE_MS = 3_000;
    function originDownStatus(error) {
        const status = Number(error?.status ?? error?.httpStatus);
        if (error?.appAnswered === true) {
            return status === 503 && moduleState.serverRefusedSinceMs > 0
                && nowMs() - moduleState.serverRefusedSinceMs >= SERVER_REFUSAL_PAUSE_MS;
        }
        return status === 500 || status === 502 || status === 503 || status === 504
            || (status >= 520 && status <= 527) || status === 530;
    }
    /* The first 503 the app wrote itself while the socket is down starts the wait originDownStatus counts. */
    function noteServerRefusal(error) {
        if (error?.appAnswered !== true || Number(error?.status ?? error?.httpStatus) !== 503) return;
        if (!moduleState.serverRefusedSinceMs) moduleState.serverRefusedSinceMs = nowMs();
    }

    /* Whether the server stands this match still while it is away (2026-10-28): every match but the staged
       First Show, the one snapshot that names a beat. The server lets a lesson run on through an outage to its
       next hold and never pauses it (RivalsV2MatchRuntime), so its board is carried as on any lost link, no
       further than its hold horizon (D-172), and nothing tells the learner it is frozen and nothing is lost. */
    function standsStillForServer(snapshot) {
        return !snapshot?.coach_overlay?.beat;
    }

    /* An Ovation that looked early.
     *
     * The meter the client draws is dead-reckoned from the acts on the board: projectV2Stage sums
     * effective_rate_milli_hype_per_second and integrates it. That covers everything a card earns
     * over TIME and nothing a card grants at an INSTANT -- an Entrance Burst, a Crowd Pop, a
     * Finale detonation, a pulse. Those arrive as hype_changed events, which were parsed, stored
     * and then dropped on the floor. So a stage genuinely sitting at 190 could take a 30-Hype
     * Finale, cross the Crowd, and win, while the bar on screen still read 190 out of 220. The
     * meter was not wrong about the rate. It simply did not know about the grant.
     *
     * This folds those grants back in. It is a RECONCILIATION, not a prediction: the amount was
     * decided by the engine, sent to us, and acknowledged by our own event cursor. Each entry is
     * dropped as soon as a snapshot arrives whose last_event_sequence has caught up, so the
     * number the server sends always wins and the overlay can never drift.
     *
     * The clamp is at the Crowd, deliberately. Reaching a full bar is not claiming the Ovation --
     * the latch still comes only from stage_won, exactly as the spec requires. What it stops is
     * the opposite error: a bar drawn past the threshold on a stage the server has not closed. */
    function rememberHypeReconciliation(events) {
        for (const event of events) {
            if (!event || event.type !== "hype_changed") continue;
            if (!(event.sequence > 0) || !(event.amount > 0)) continue;
            if (event.stage_id == null) continue;
            if (event.seat !== "blue" && event.seat !== "red") continue;
            moduleState.hypeReconciliation.push({
                sequence: event.sequence,
                stage_id: event.stage_id,
                seat: event.seat,
                amount: event.amount
            });
        }
        /* Bounded like the event tail beside it. A match cannot accumulate unbounded pending
           grants -- a snapshot retires them within a message -- so this is a leak guard, not a
           policy, and it drops the OLDEST, which are the ones a snapshot is about to retire. */
        if (moduleState.hypeReconciliation.length > 64) {
            moduleState.hypeReconciliation = moduleState.hypeReconciliation.slice(-64);
        }
    }

    function applyHypeReconciliation(snapshot) {
        if (!snapshot || !snapshot.is_v2 || !Array.isArray(snapshot.stages)) return snapshot;
        if (moduleState.hypeReconciliation.length === 0) return snapshot;
        const cursor = integerValue(snapshot.last_event_sequence, 0);
        const pending = moduleState.hypeReconciliation.filter(entry => entry.sequence > cursor);
        if (pending.length !== moduleState.hypeReconciliation.length) {
            moduleState.hypeReconciliation = pending;
        }
        if (pending.length === 0) return snapshot;
        /* No Crowd, nothing to clamp against and nothing to divide by. Clamping to a floor of 1
           would draw every meter at zero, which is a far worse answer than drawing the
           snapshot exactly as it arrived. */
        const crowd = integerValue(snapshot.crowd_milli_hype, 0);
        if (!(crowd > 0)) return snapshot;
        let touched = false;
        const stages = snapshot.stages.map(stage => {
            /* A contested stage holds both meters AT the Crowd and settles on the contest deltas
               instead, so adding to its hype would be drawing a number the rules do not use. */
            if (!stage.is_open || stage.contested_at_crowd) return stage;
            let next = null;
            for (const entry of pending) {
                if (String(entry.stage_id) !== String(stage.stage_id)) continue;
                const prefix = entry.seat === "blue" ? "blue" : "red";
                next = next || { ...stage };
                next[prefix + "_hype_milli"] = Math.min(
                    crowd,
                    Math.max(0, integerValue(next[prefix + "_hype_milli"], 0)) + entry.amount);
            }
            if (!next) return stage;
            touched = true;
            for (const prefix of ["blue", "red"]) {
                next[prefix + "_hype_percent"] =
                    clampPercent(next[prefix + "_hype_milli"] * 100 / crowd);
            }
            return next;
        });
        return touched ? { ...snapshot, stages } : snapshot;
    }

    /* The edge has said that the server is away, and nothing has answered since. The board stands still exactly while
       the shell is told so: one reading for both. */
    function serverIsAway() {
        return moduleState.originDownSinceMs > 0 && Boolean(moduleState.reconnectEpisodeActive);
    }

    function projectSnapshot(snapshot) {
        if (!snapshot || snapshot.is_final || snapshot.client_received_ms == null) return snapshot;
        /* Ahead of the time projection and ahead of its own early-out: an instant grant is
           true the moment it is acknowledged, and waiting 25ms to draw it is the whole bug. */
        const reconciled = applyHypeReconciliation(snapshot);
        /* The staged First Show (2026-10-14): a hold stands the whole match still on the server --
           its time, its Energy, every meter and the rival -- so nothing is projected through one. */
        if (reconciled.coach_overlay?.held === true) return reconciled;
        /* A server that is away stands the match still, and so does one that has just come back with
           it (2026-10-28): it runs again only once its 3-2-1 is over, from where it stood. The board
           stands where it was drawn when the edge said so (round 3 audit, 2026-12-25): it used to go
           back to the last snapshot, seconds of clock and Energy the server had run and gave back when
           it returned. A 3-2-1 the last snapshot carried is no longer true while the server is away
           again: the server decides it afresh once it is back (RivalsV2DowntimePause.Resolve), so the
           band says the server is away and never "Resuming in 3" for the whole of a second outage. */
        const away = serverIsAway();
        const nowUnixMs = away ? moduleState.originDownSinceMs : currentServerUnixMs();
        const pause = reconciled.server_pause;
        if (pause) {
            /* A pause the server had not decided yet is over at the latest one wait and one 3-2-1 after it was read.
               A link lost in those seconds hears nothing more, and "The server is restarting" stood over a match that
               ran, every play refused, for as long as the link was away (round 3 audit, 2026-12-25). */
            const undecided = pause.resume_in_ms == null;
            if (undecided && away) return reconciled;
            const runMs = Math.floor(nowUnixMs
                - ((snapshot.server_unix_ms ?? nowUnixMs) + (undecided ? SERVER_PAUSE_LONGEST_MS : pause.resume_in_ms)));
            if (runMs < 0) {
                return undecided ? reconciled
                    : { ...reconciled, server_pause: { ...pause, resume_in_ms: away ? null : -runMs } };
            }
            const running = { ...reconciled, server_pause: null };
            return runMs < 25 ? running : projectV2Snapshot(running, runMs);
        }
        const delta = Math.max(0, Math.floor(nowUnixMs - snapshotStatedAtUnixMs(snapshot)));
        if (delta < 25) return reconciled;
        return projectV2Snapshot(reconciled, delta);
    }

    /* The server's wall-clock instant at which the snapshot's time_ms was the match's own time: the board is carried
       forward from there (owner's video, 2026-11-18, a slow network: the Energy bar stood still at a full segment and
       stepped back). server_unix_ms is when the server READ the snapshot, and it reads one well after the engine last
       moved -- behind the sends to a slow connection, after a play applied at its arrival -- so carrying time_ms from
       server_unix_ms put the board back by that lateness on every such snapshot, and a run of them read before the
       engine moved again held it still while the clock ran. A server that does not send the instant is read as before. */
    function snapshotStatedAtUnixMs(snapshot) {
        const readAt = snapshot.server_unix_ms ?? currentServerUnixMs();
        const statedAt = Number(snapshot.match_time_at_unix_ms);
        return Number.isFinite(statedAt) && snapshot.match_time_at_unix_ms != null
            ? Math.min(readAt, statedAt)
            : readAt;
    }

    /* The engine millisecond regulation ends at. The staged First Show starts its clock late, at the coach
       overlay's clock_zero_ms (the end of its opening), so its horn sounds at clock zero plus the regulation and its
       overtime is what is left before the absolute final horn; every other match sends no clock zero and its horn is
       the regulation itself. Projecting a lesson to the ordinary 180 s horn stood its clock still for as long as
       the lesson ran past it (PQA-004, 2026-10-19). */
    function regulationEndMs(snapshot) {
        const zero = Number(snapshot?.coach_overlay?.clock_zero_ms);
        return Number.isSafeInteger(zero) && zero > 0
            ? Math.min(snapshot.overtime_end_ms, zero + snapshot.regulation_ms)
            : snapshot.regulation_ms;
    }

    function projectV2Snapshot(snapshot, delta) {
        /* The staged First Show is projected no further than its hold horizon (normalizeCoach): past it the server may
           be standing the lesson still, and its time, its Energy, every meter and every Show Time with it. Every other
           match sends none. */
        const horizonMs = snapshot.coach_overlay?.hold_horizon_ms;
        const regulationEnd = regulationEndMs(snapshot);
        const projectionEndMs = Math.min(
            snapshot.overtime ? snapshot.overtime_end_ms : regulationEnd,
            Number.isSafeInteger(horizonMs) ? Math.max(snapshot.time_ms, horizonMs) : Infinity);
        /* Never behind the instant the server stated: a projection only ever carries the board forward. */
        const timeMs = Math.max(snapshot.time_ms, Math.min(projectionEndMs, snapshot.time_ms + delta));
        const projectedDelta = Math.max(0, timeMs - snapshot.time_ms);
        const meterProjectionEndMs = v2MeterProjectionEnd(snapshot, timeMs);
        const projectedActs = snapshot.acts.map(act => projectActDeadlines(
            act,
            meterProjectionEndMs,
            snapshot.time_ms,
            snapshot.zones));
        const actsById = new Map(projectedActs.map(act => [act.instance_id, act]));
        const meterProjectionDelta = Math.max(0, meterProjectionEndMs - snapshot.time_ms);
        const projectedStages = snapshot.stages.map(stage => projectV2Stage(
            stage,
            snapshot,
            meterProjectionDelta));
        return {
            ...snapshot,
            time_ms: timeMs,
            elapsed_ms: timeMs,
            /* The instant the projected Acts and meters are valid at. The clock above runs on to
               timeMs, but every Show Time and every meter stops at the first boundary the server
               may still answer (v2MeterProjectionEnd), so a presentation that decays them further
               has to start from HERE. Decaying them from timeMs instead restarted each ring from
               this value on every 250 ms pulse while the link was stalled: the Show Time went
               down, jumped back up, went down again, and the card then left all at once (D-131). */
            meter_projection_end_ms: meterProjectionEndMs,
            /* The viewer's Energy as the server last stated it, at the instant it was true. The
               projected `self` below is capped the way the engine caps it, and a cap applied BEFORE
               the plays still on their way are taken off is a meter that stops refilling for as long
               as the link is down (owner report 2026-09-24): the shell integrates its own Energy from
               here instead, taking each such play off at the instant it was made. */
            energy_origin: {
                time_ms: snapshot.time_ms,
                energy: snapshot.self?.energy ?? null,
                units: snapshot.self?.energy_units_remainder ?? null
            },
            main_clock_remaining_ms: Math.max(0, regulationEnd - timeMs),
            overtime_remaining_ms: timeMs < regulationEnd
                ? snapshot.overtime_end_ms - regulationEnd
                : Math.max(0, snapshot.overtime_end_ms - timeMs),
            overtime: snapshot.overtime,
            /* Inside the staged First Show's opening Energy waits for M4 while the board runs, so the
               bar is not projected until the server says it runs; every other match sends no flag. */
            self: snapshot.coach_overlay?.energy_running === false
                ? snapshot.self
                : projectV2Player(
                    snapshot.self,
                    projectedDelta,
                    snapshot.time_ms,
                    snapshot.max_energy,
                    snapshot.energy_unit_denominator,
                    moduleState.phaseCurve),
            rival: snapshot.rival,
            acts: projectedActs,
            stages: projectedStages.map(stage => ({
                ...stage,
                acts: stage.acts.map(act => actsById.get(act.instance_id) || act)
            }))
        };
    }

    function resetContinuityGeneration() {
        moduleState.snapshot = null;
        moduleState.originDownSinceMs = 0;
        moduleState.serverRefusedSinceMs = 0;
        moduleState.events = [];
        moduleState.eventCursor = 0;
        moduleState.hypeReconciliation = [];
        moduleState.eventGap = false;
        moduleState.eventGapAtMs = 0;
        moduleState.restCarriedAtMs = 0;
        clearTransientPresentation();
    }

    function projectActDeadlines(card, projectedTimeMs, authoritativeTimeMs = projectedTimeMs, zones = []) {
        const startTimeMs = Math.max(0, Number(authoritativeTimeMs) || 0);
        const endTimeMs = Math.max(startTimeMs, Number(projectedTimeMs) || startTimeMs);
        const settleAtMs = Math.max(0, Number(card.settle_at_ms) || 0);
        const projectedSettled = Boolean(card.settled || (settleAtMs > 0 && endTimeMs >= settleAtMs));
        const naturalStartMs = card.settled
            ? startTimeMs
            : Math.max(startTimeMs, settleAtMs || startTimeMs);
        const naturalLossMs = Math.max(0, endTimeMs - naturalStartMs);
        let zoneNumerator = Math.max(0, Number(card.zone_cut_remainder) || 0);
        for (const zone of zones || []) {
            if (zone.stage_id !== card.stage_id || zone.owner === card.seat || Number(zone.cut_ms_per_second) <= 0) continue;
            const activeMs = Math.max(0, Math.min(endTimeMs, Number(zone.expires_at_ms) || 0) - startTimeMs);
            zoneNumerator += activeMs * Number(zone.cut_ms_per_second);
        }
        const zoneCutMs = Math.max(0, Math.floor(zoneNumerator / 1000));
        const shieldMs = Math.max(0, Number(card.shield_ms) || 0);
        const unshieldedZoneCutMs = Math.max(0, zoneCutMs - shieldMs);
        return {
            ...card,
            remaining_show_ms: Math.max(0,
                (Number(card.remaining_show_ms) || 0) - naturalLossMs - unshieldedZoneCutMs),
            shield_ms: Math.max(0, shieldMs - zoneCutMs),
            shield: Math.max(0, shieldMs - zoneCutMs),
            zone_cut_remainder: Math.max(0, Math.floor(zoneNumerator % 1000)),
            settled: projectedSettled,
            entrance_state: projectedSettled ? "resolved" : card.entrance_state,
            settle_remaining_ms: card.settle_at_ms == null ? card.settle_remaining_ms : Math.max(0, card.settle_at_ms - projectedTimeMs),
            freeze_remaining_ms: card.frozen_until_ms == null ? card.freeze_remaining_ms : Math.max(0, card.frozen_until_ms - projectedTimeMs),
            startle_remaining_ms: card.startled_until_ms == null ? card.startle_remaining_ms : Math.max(0, card.startled_until_ms - projectedTimeMs),
            move_immune_remaining_ms: card.move_immune_remaining_ms == null ? null : Math.max(0, card.move_immune_remaining_ms)
        };
    }

    function v2MeterProjectionEnd(snapshot, requestedEndMs) {
        const startTimeMs = snapshot.time_ms;
        let validUntilMs = Math.max(startTimeMs, requestedEndMs);
        const include = value => {
            const deadline = Number(value);
            if (Number.isFinite(deadline) && deadline > startTimeMs && deadline < validUntilMs) validUntilMs = deadline;
        };
        const includeBefore = value => {
            const deadline = Number(value);
            if (!Number.isFinite(deadline) || deadline <= startTimeMs) {
                validUntilMs = startTimeMs;
                return;
            }
            validUntilMs = Math.min(validUntilMs, Math.max(startTimeMs, Math.floor(deadline) - 1));
        };
        include(regulationEndMs(snapshot));
        if (snapshot.overtime) include(snapshot.overtime_end_ms);
        for (const zone of snapshot.zones || []) include(zone.expires_at_ms);
        for (const trick of snapshot.pending_tricks || []) include(trick.due_at_ms);
        for (const stage of snapshot.stages || []) {
            if (!stage.is_open) continue;
            const rates = { blue: 0, red: 0 };
            for (const act of snapshot.acts || []) {
                if (act.stage_id === stage.stage_id && (act.seat === "blue" || act.seat === "red")) {
                    rates[act.seat] += Math.max(0, Number(act.effective_rate_milli_hype_per_second) || 0);
                }
            }
            if (stage.contested_at_crowd) {
                const resolutionElapsed = firstContestedResolutionElapsed(
                    stage,
                    rates,
                    Math.max(0, Math.floor(validUntilMs - startTimeMs)));
                if (resolutionElapsed != null) includeBefore(startTimeMs + resolutionElapsed);
                continue;
            }
            for (const seat of ["blue", "red"]) {
                const rate = rates[seat];
                if (rate <= 0) continue;
                const prefix = seat;
                const current = Number(stage[`${prefix}_hype_milli`]) || 0;
                const threshold = snapshot.crowd_milli_hype;
                const remainder = Number(stage[`${prefix}_hype_remainder`]) || 0;
                const needed = threshold - current;
                if (needed <= 0) {
                    validUntilMs = startTimeMs;
                    continue;
                }
                const numeratorNeeded = needed * 1000 - remainder;
                const elapsed = Math.max(1, Math.ceil(numeratorNeeded / rate));
                includeBefore(startTimeMs + elapsed);
            }
        }
        for (const act of snapshot.acts || []) {
            if (!act.settled) include(act.settle_at_ms);
            include(act.frozen_until_ms);
            include(act.startled_until_ms);
            // Pulse and spawn clocks pause for Entrance and Freeze. Crescendo
            // additionally pauses for Startle. Treating either as wall time
            // from the snapshot would clamp unrelated meter projection before
            // an authoritative boundary is due.
            const entranceAndFreezeOriginMs = Math.max(
                startTimeMs,
                act.settled ? startTimeMs : Number(act.settle_at_ms) || startTimeMs,
                Number(act.frozen_until_ms) > startTimeMs ? Number(act.frozen_until_ms) : startTimeMs);
            const crescendoOriginMs = Math.max(
                entranceAndFreezeOriginMs,
                Number(act.startled_until_ms) > startTimeMs ? Number(act.startled_until_ms) : startTimeMs);
            if (Number(act.crescendo_clock_remaining_ms) > 0) {
                include(crescendoOriginMs + Number(act.crescendo_clock_remaining_ms));
            }
            for (const remaining of [act.pulse_clock_remaining_ms, act.spawn_clock_remaining_ms]) {
                if (Number(remaining) > 0) include(entranceAndFreezeOriginMs + Number(remaining));
            }
            if (projectActDeadlines(act, validUntilMs, startTimeMs, snapshot.zones).remaining_show_ms <= 0) {
                let low = startTimeMs;
                let high = validUntilMs;
                while (low < high) {
                    const mid = low + Math.floor((high - low) / 2);
                    if (projectActDeadlines(act, mid, startTimeMs, snapshot.zones).remaining_show_ms <= 0) high = mid;
                    else low = mid + 1;
                }
                include(low);
            }
        }
        return validUntilMs;
    }

    function firstContestedResolutionElapsed(stage, rates, maximumElapsedMs) {
        const blueBase = Math.max(0, Math.floor(Number(stage.blue_contest_delta_milli) || 0));
        const redBase = Math.max(0, Math.floor(Number(stage.red_contest_delta_milli) || 0));
        if (blueBase !== redBase) return 0;
        const blueRate = Math.max(0, Math.floor(Number(rates.blue) || 0));
        const redRate = Math.max(0, Math.floor(Number(rates.red) || 0));
        const blueRemainder = Math.max(0, Math.floor(Number(stage.blue_contest_remainder) || 0) % 1000);
        const redRemainder = Math.max(0, Math.floor(Number(stage.red_contest_remainder) || 0) % 1000);
        if (blueRate === redRate && blueRemainder === redRemainder) return null;

        // Contest resolution is defined at the first exact integer millisecond
        // whose raw contest-local deltas differ, even if the slower side would
        // catch up later in the same integration interval. Never infer from the
        // interval totals.
        for (let elapsed = 1; elapsed <= maximumElapsedMs; elapsed++) {
            const blueDelta = blueBase + Math.floor((blueRemainder + blueRate * elapsed) / 1000);
            const redDelta = redBase + Math.floor((redRemainder + redRate * elapsed) / 1000);
            if (blueDelta !== redDelta) return elapsed;
        }
        return null;
    }

    function projectV2Stage(stage, snapshot, delta) {
        if (!stage.is_open || delta <= 0) return stage;
        const rates = { blue: 0, red: 0 };
        for (const act of snapshot.acts || []) {
            if (act.stage_id !== stage.stage_id || (act.seat !== "blue" && act.seat !== "red")) continue;
            rates[act.seat] += Math.max(0, Number(act.effective_rate_milli_hype_per_second) || 0);
        }
        const projected = { ...stage };
        for (const seat of ["blue", "red"]) {
            const prefix = seat === "blue" ? "blue" : "red";
            if (stage.contested_at_crowd) {
                projected[`${prefix}_hype_milli`] = snapshot.crowd_milli_hype;
                const contestNumerator = Math.max(0, Number(stage[`${prefix}_contest_remainder`]) || 0) + rates[seat] * delta;
                projected[`${prefix}_contest_delta_milli`] = Math.max(0,
                    Number(stage[`${prefix}_contest_delta_milli`]) || 0) + Math.floor(contestNumerator / 1000);
                projected[`${prefix}_contest_remainder`] = Math.floor(contestNumerator % 1000);
            } else {
                const numerator = Math.max(0, Number(stage[`${prefix}_hype_remainder`]) || 0) + rates[seat] * delta;
                const gain = Math.floor(numerator / 1000);
                projected[`${prefix}_hype_milli`] = Math.max(0, Number(stage[`${prefix}_hype_milli`]) || 0) + gain;
                projected[`${prefix}_hype_remainder`] = Math.floor(numerator % 1000);
            }
            const percent = projected[`${prefix}_hype_milli`] * 100 / snapshot.crowd_milli_hype;
            projected[`${prefix}_hype_percent`] = clampPercent(percent);
        }
        return projected;
    }

    function projectV2Player(player, delta, startTimeMs, cap, denominator, phaseCurve = moduleState.phaseCurve) {
        if (!player || player.energy == null || player.energy_units_remainder == null) return player;
        const phases = validatePresentationPhaseCurve(phaseCurve);
        const projectionEndMs = Number(startTimeMs) + Number(delta);
        if (!phases
            || !Number.isSafeInteger(startTimeMs)
            || !Number.isSafeInteger(delta)
            || delta < 0
            || startTimeMs < phases[0].start_ms
            || projectionEndMs > phases.at(-1).end_ms) {
            return player;
        }
        let energy = Math.max(0, Number(player.energy) || 0);
        let units = Math.max(0, Number(player.energy_units_remainder) || 0);
        let cursor = startTimeMs;
        let remaining = delta;
        while (remaining > 0 && energy < cap) {
            const phase = presentationPhaseAt(phases, cursor);
            if (!phase) return player;
            const span = Math.min(remaining, phase.end_ms - cursor);
            if (span <= 0) return player;
            units += span * phase.energy_multiplier;
            energy += Math.floor(units / denominator);
            units %= denominator;
            if (energy >= cap) {
                energy = cap;
                units = 0;
                break;
            }
            cursor += span;
            remaining -= span;
        }
        return {
            ...player,
            energy,
            energy_units_remainder: units,
            energy_accumulator_ms: units,
            ms_per_energy: denominator
        };
    }

    function normalizeCoach(coach) {
        if (!coach || typeof coach !== "object") return null;
        return {
            tutorial_id: coach.tutorial_id || coach.tutorialId || coach.TutorialId || "",
            staging: coach.staging || coach.Staging || "",
            /* The player's half of the first-card test ("coach" or "wait"), at M1 while the server runs it. */
            first_card: coach.first_card || coach.firstCard || coach.FirstCard || "",
            step_id: coach.step_id || coach.stepId || coach.StepId || "",
            lesson: coach.lesson ?? coach.Lesson ?? 0,
            title_key: coach.title_key || coach.titleKey || coach.TitleKey || "",
            body_key: coach.body_key || coach.bodyKey || coach.BodyKey || "",
            prompt_key: coach.prompt_key || coach.promptKey || coach.PromptKey || "",
            suggested_card_id: normalizeCardId(
                coach.suggested_card_id ?? coach.suggestedCardId ?? coach.SuggestedCardId),
            suggested_stage_id: coach.suggested_stage_id ?? coach.suggestedStageId ?? coach.SuggestedStageId ?? null,
            suggested_target_instance_id: coach.suggested_target_instance_id ?? coach.suggestedTargetInstanceId ?? coach.SuggestedTargetInstanceId ?? null,
            /* Stage zero is a real stage, so this reads through `??` like its neighbours: a
               `||` chain would turn "avoid stage 0" into "avoid nothing". */
            avoid_stage_id: coach.avoid_stage_id ?? coach.avoidStageId ?? coach.AvoidStageId ?? null,
            /* The staged First Show (2026-10-14): its beat ("m1".."m8", "m4b"), whether the match
               stands still in a hold, whether its clock and Energy run yet, the engine millisecond
               its clock read 3:00 at, and the stage the rival holds shut. Every other coach sends
               no beat, never holds, and runs its clock and Energy from zero, which is also what an
               absent member means. Stage zero is a real stage and zero a real millisecond, so both
               read through `??`. */
            beat: coach.beat || coach.Beat || "",
            held: Boolean(coach.held ?? coach.Held),
            clock_running: Boolean(coach.clock_running ?? coach.clockRunning ?? coach.ClockRunning ?? true),
            clock_zero_ms: Number(coach.clock_zero_ms ?? coach.clockZeroMs ?? coach.ClockZeroMs ?? 0) || 0,
            energy_running: Boolean(coach.energy_running ?? coach.energyRunning ?? coach.EnergyRunning ?? true),
            locked_stage_id: coach.locked_stage_id ?? coach.lockedStageId ?? coach.LockedStageId ?? null,
            /* And its hold horizon (2026-10-17): the match millisecond before which no hold can begin unless the
               learner plays. The board is carried on no further than it (projectV2Snapshot here, the frame writer's
               clock in rivals.js), so a link lost before a hold never draws the lesson past the instant the server
               stood it still. Absent or not a whole number means no horizon: an older server, a hold already standing,
               or any other coach. */
            hold_horizon_ms: integerValue(coach.hold_horizon_ms ?? coach.holdHorizonMs ?? coach.HoldHorizonMs, null),
            completion_type: coach.completion_type || coach.completionType || coach.CompletionType || "",
            completed: Boolean(coach.completed ?? coach.Completed),
            active_cue_id: coach.active_cue_id || coach.activeCueId || coach.ActiveCueId || ""
        };
    }

    function normalizeV2Player(player, energyUnitDenominator) {
        player ||= {};
        const handValue = readValue(player, "hand", "Hand");
        const energy = integerValue(readValue(player, "exactEnergy", "ExactEnergy", "exact_energy"), null);
        const remainder = integerValue(readValue(player, "energyUnitsRemainder", "EnergyUnitsRemainder", "energy_units_remainder"), null);
        const hand = Array.isArray(handValue)
            ? handValue.map(normalizeCardId).filter(cardId => cardId != null)
            : null;
        return {
            seat: normalizeSeat(readValue(player, "seat", "Seat")),
            is_private: energy != null && hand != null,
            energy,
            energy_units_remainder: remainder,
            energy_accumulator_ms: remainder,
            ms_per_energy: energyUnitDenominator,
            hand,
            next_preview: normalizeCardId(
                readValue(player, "nextPreview", "NextPreview", "next_preview")),
            /* The card behind it, on the viewer's own half only (2026-10-15); absent from an older
               server, which reads as not named. */
            next_after_preview: normalizeCardId(
                readValue(player, "nextAfterPreview", "NextAfterPreview", "next_after_preview")),
            ovations: Math.max(0, integerValue(readValue(player, "ovations", "Ovations"), 0)),
            pending_draws: (readValue(player, "pendingDraws", "PendingDraws", "pending_draws") || []).map(draw => ({
                due_at_ms: integerValue(readValue(draw, "dueAtMs", "DueAtMs", "due_at_ms"), 0),
                play_sequence: integerValue(readValue(draw, "playSequence", "PlaySequence", "play_sequence"), 0),
                blocked_notified: Boolean(readValue(draw, "blockedNotified", "BlockedNotified", "blocked_notified"))
            })),
            observed_cards: []
        };
    }

    function normalizeV2Stage(stage, acts, crowdMilliHype) {
        const stageId = normalizeCommandStageId(readValue(stage, "stageId", "StageId", "stage_id"));
        const blueHypeMilli = Math.max(0, integerValue(readValue(stage, "blueHypeMilli", "BlueHypeMilli", "blue_hype_milli"), 0));
        const redHypeMilli = Math.max(0, integerValue(readValue(stage, "redHypeMilli", "RedHypeMilli", "red_hype_milli"), 0));
        const stageActs = acts.filter(act => act.stage_id === stageId);
        const winner = normalizeSeat(readValue(stage, "winner", "Winner"));
        return {
            stage_id: stageId,
            is_open: Boolean(readValue(stage, "isOpen", "IsOpen", "is_open")),
            winner,
            contested_at_crowd: Boolean(readValue(stage, "contestedAtCrowd", "ContestedAtCrowd", "contested_at_crowd")),
            blue_hype_milli: blueHypeMilli,
            red_hype_milli: redHypeMilli,
            blue_hype_remainder: integerValue(readValue(stage, "blueHypeRemainder", "BlueHypeRemainder", "blue_hype_remainder"), 0),
            red_hype_remainder: integerValue(readValue(stage, "redHypeRemainder", "RedHypeRemainder", "red_hype_remainder"), 0),
            blue_contest_delta_milli: integerValue(readValue(stage, "blueContestDeltaMilli", "BlueContestDeltaMilli", "blue_contest_delta_milli"), 0),
            red_contest_delta_milli: integerValue(readValue(stage, "redContestDeltaMilli", "RedContestDeltaMilli", "red_contest_delta_milli"), 0),
            blue_contest_remainder: integerValue(readValue(stage, "blueContestRemainder", "BlueContestRemainder", "blue_contest_remainder"), 0),
            red_contest_remainder: integerValue(readValue(stage, "redContestRemainder", "RedContestRemainder", "red_contest_remainder"), 0),
            blue_overflow_milli: integerValue(readValue(stage, "blueOverflowMilli", "BlueOverflowMilli", "blue_overflow_milli"), 0),
            red_overflow_milli: integerValue(readValue(stage, "redOverflowMilli", "RedOverflowMilli", "red_overflow_milli"), 0),
            blue_hype_percent: Math.max(0, Math.min(100, blueHypeMilli * 100 / crowdMilliHype)),
            red_hype_percent: Math.max(0, Math.min(100, redHypeMilli * 100 / crowdMilliHype)),
            acts: stageActs
        };
    }

    function normalizeV2Act(act, matchTimeMs) {
        const instanceId = integerValue(readValue(act, "instanceId", "InstanceId", "instance_id"), 0);
        const stageId = normalizeCommandStageId(readValue(act, "stageId", "StageId", "stage_id"));
        const settleAtMs = integerValue(readValue(act, "settleAtMs", "SettleAtMs", "settle_at_ms"), matchTimeMs);
        const frozenUntilMs = integerValue(readValue(act, "frozenUntilMs", "FrozenUntilMs", "frozen_until_ms"), 0);
        const startledUntilMs = integerValue(readValue(act, "startledUntilMs", "StartledUntilMs", "startled_until_ms"), 0);
        const huge = Boolean(readValue(act, "huge", "Huge"));
        const sneak = Boolean(readValue(act, "sneak", "Sneak"));
        const slipReady = Boolean(readValue(act, "slipReady", "SlipReady", "slip_ready"));
        const authoredEntranceState = String(readValue(act, "entranceState", "EntranceState", "entrance_state") || "").toLowerCase();
        return {
            instance_id: instanceId,
            card_id: normalizeCardId(readValue(act, "cardId", "CardId", "card_id")),
            act_key: String(readValue(act, "actKey", "ActKey", "act_key") || ""),
            seat: normalizeSeat(readValue(act, "owner", "Owner")),
            owner: normalizeSeat(readValue(act, "owner", "Owner")),
            stage_id: stageId,
            kind: normalizeEnum(readValue(act, "type", "Type"), ["performer", "trick", "attraction"]),
            level: Math.max(1, integerValue(readValue(act, "level", "Level"), 1)),
            remaining_show_ms: Math.max(0, integerValue(readValue(act, "remainingShowMs", "RemainingShowMs", "remaining_show_ms"), 0)),
            printed_show_ms: Math.max(0, integerValue(readValue(act, "printedShowMs", "PrintedShowMs", "printed_show_ms"), 0)),
            zone_cut_remainder: Math.max(0, integerValue(readValue(act, "zoneCutRemainder", "ZoneCutRemainder", "zone_cut_remainder"), 0)),
            shield_ms: Math.max(0, integerValue(readValue(act, "shieldMs", "ShieldMs", "shield_ms"), 0)),
            frozen_until_ms: frozenUntilMs,
            startled_until_ms: startledUntilMs,
            settle_at_ms: settleAtMs,
            settled: Boolean(readValue(act, "settled", "Settled")),
            entrance_state: authoredEntranceState || (Boolean(readValue(act, "settled", "Settled")) ? "resolved" : "entering"),
            huge,
            sneak,
            slip_ready: slipReady,
            tags: [huge ? "huge" : "", sneak ? "sneak" : "", slipReady ? "slip_away" : ""].filter(Boolean),
            crescendo_rate_milli_hype_per_second: integerValue(readValue(act, "crescendoRateMilliHypePerSecond", "CrescendoRateMilliHypePerSecond", "crescendo_rate_milli_hype_per_second"), 0),
            effective_rate_milli_hype_per_second: integerValue(readValue(act, "effectiveRateMilliHypePerSecond", "EffectiveRateMilliHypePerSecond", "effective_rate_milli_hype_per_second"), 0),
            crescendo_clock_remaining_ms: integerValue(readValue(act, "crescendoClockRemainingMs", "CrescendoClockRemainingMs", "crescendo_clock_remaining_ms"), 0),
            pulse_clock_remaining_ms: integerValue(readValue(act, "pulseClockRemainingMs", "PulseClockRemainingMs", "pulse_clock_remaining_ms"), 0),
            spawn_clock_remaining_ms: integerValue(readValue(act, "spawnClockRemainingMs", "SpawnClockRemainingMs", "spawn_clock_remaining_ms"), 0),
            settle_remaining_ms: Math.max(0, settleAtMs - matchTimeMs),
            freeze_remaining_ms: Math.max(0, frozenUntilMs - matchTimeMs),
            startle_remaining_ms: Math.max(0, startledUntilMs - matchTimeMs)
        };
    }

    function normalizeLegalIntent(intent) {
        const stageId = normalizeCommandStageId(readValue(intent, "stageId", "StageId", "stage_id"));
        const cardId = normalizeCardId(readValue(intent, "cardId", "CardId", "card_id"));
        const rawTarget = readValue(intent, "targetInstanceId", "TargetInstanceId", "target_instance_id");
        const targetInstanceId = normalizeTargetInstanceId(rawTarget);
        if (cardId == null || stageId == null || (rawTarget != null && targetInstanceId == null)) return null;
        return { card_id: cardId, stage_id: stageId, target_instance_id: targetInstanceId };
    }

    function normalizeLifecycle(lifecycle) {
        if (!lifecycle || typeof lifecycle !== "object") return null;
        return {
            connected: Boolean(readValue(lifecycle, "connected", "Connected")),
            last_activity_at_ms: integerValue(readValue(lifecycle, "lastActivityAtMs", "LastActivityAtMs", "last_activity_at_ms"), 0),
            afk_deadline_at_ms: integerValue(readValue(lifecycle, "afkDeadlineAtMs", "AfkDeadlineAtMs", "afk_deadline_at_ms"), null),
            disconnected_at_ms: integerValue(readValue(lifecycle, "disconnectedAtMs", "DisconnectedAtMs", "disconnected_at_ms"), null),
            disconnect_grace_ends_at_ms: integerValue(readValue(lifecycle, "disconnectGraceEndsAtMs", "DisconnectGraceEndsAtMs", "disconnect_grace_ends_at_ms"), null)
        };
    }

    function normalizeZone(zone) {
        return {
            stage_id: normalizeCommandStageId(readValue(zone, "stageId", "StageId", "stage_id")),
            owner: normalizeSeat(readValue(zone, "owner", "Owner")),
            source_card_id: normalizeCardId(readValue(zone, "sourceCardId", "SourceCardId", "source_card_id")),
            expires_at_ms: integerValue(readValue(zone, "expiresAtMs", "ExpiresAtMs", "expires_at_ms"), 0),
            cut_ms_per_second: integerValue(readValue(zone, "cutMsPerSecond", "CutMsPerSecond", "cut_ms_per_second"), 0),
            amp_milli_hype_per_second: integerValue(readValue(zone, "ampMilliHypePerSecond", "AmpMilliHypePerSecond", "amp_milli_hype_per_second"), 0),
            /* A field outlives the moment that laid it, and its chip is the only place the card
               behind it can still be read. 0 means the host did not state one. */
            level: Math.max(0, integerValue(readValue(zone, "level", "Level"), 0))
        };
    }

    function normalizePendingTrick(trick) {
        return {
            due_at_ms: integerValue(readValue(trick, "dueAtMs", "DueAtMs", "due_at_ms"), 0),
            play_sequence: integerValue(readValue(trick, "playSequence", "PlaySequence", "play_sequence"), 0),
            seat: normalizeSeat(readValue(trick, "seat", "Seat")),
            card_id: normalizeCardId(readValue(trick, "cardId", "CardId", "card_id")),
            stage_id: normalizeCommandStageId(readValue(trick, "stageId", "StageId", "stage_id")),
            target_instance_id: normalizeTargetInstanceId(readValue(trick, "targetInstanceId", "TargetInstanceId", "target_instance_id")),
            level: Math.max(0, integerValue(readValue(trick, "level", "Level"), 0))
        };
    }

    function normalizeEvent(event) {
        if (!event || typeof event !== "object") return null;
        const sequence = Math.max(0, integerValue(readValue(event, "sequence", "Sequence"), 0));
        const detail = String(readValue(event, "detail", "Detail") || "");
        const commandId = String(readValue(event, "commandId", "CommandId", "command_id") || "");
        const type = normalizeEnum(readValue(event, "kind", "Kind") ?? event.type ?? event.Type, V2_EVENT_KINDS);
        const data = { ...(event.data || event.Data || {}) };
        if (detail) data.detail = detail;
        if (commandId) data.command_id = commandId;
        return {
            event_id: event.event_id || event.eventId || event.EventId || (sequence > 0 ? String(sequence) : ""),
            sequence,
            time_ms: event.time_ms ?? event.timeMs ?? event.TimeMs ?? 0,
            type,
            kind: type,
            seat: normalizeSeat(event.seat ?? event.Seat),
            stage_id: event.stage_id ?? event.stageId ?? event.StageId ?? null,
            card_id: normalizeCardId(event.card_id ?? event.cardId ?? event.CardId),
            act_key: String(event.act_key || event.actKey || event.ActKey || ""),
            instance_id: event.instance_id ?? event.instanceId ?? event.InstanceId ?? null,
            amount: integerValue(readValue(event, "amount", "Amount"), 0),
            /* The level the CASTER held for the card that caused this event. A Trick creates no
               Act, so at impact this and card_id are the only things that can name what took a
               body. 0 where no single card owns the moment -- a transit toll, or the pooled
               remainder a zone tick flushes, which has no single caster to name. */
            level: Math.max(0, integerValue(readValue(event, "level", "Level"), 0)),
            detail,
            command_id: commandId,
            data
        };
    }

    function sonifyFilteredEvents(ctx, events) {
        const selfSeat = moduleState.snapshot?.self?.seat || "";
        if (!selfSeat
            || moduleState.snapshot?.match_rules === "rides"
            || moduleState.audioJoinSuppressionMatchId === moduleState.matchId
            || moduleState.reconnectEpisodeActive) return;
        sonifyAnsweredEvents(events);
    }

    function sonifyAnsweredEvents(events) {
        // (a ride match sounds its own plays, whichever way their answer came: rivals-route-rides.js)
        const selfSeat = moduleState.snapshot?.self?.seat || "";
        if (!selfSeat || !events.length || moduleState.snapshot?.match_rules === "rides") return;
        window.HypeRivalsAudio?.handleMatchEvents(events, {
            matchId: moduleState.matchId,
            selfSeat
        });
    }

    function canSonifyLiveProjection(
        matchId,
        joinSuppressionMatchId = moduleState.audioJoinSuppressionMatchId,
        reconnectEpisodeActive = moduleState.reconnectEpisodeActive) {
        return String(joinSuppressionMatchId || "") !== String(matchId || "")
            && reconnectEpisodeActive !== true;
    }

    function isConnectionUnavailableCode(code) {
        return code === "rivals.match.not_found"
            || code === "rivals.match.hub_route_stale"
            || code === "rivals.match.runtime_unavailable"
            || code === "rivals.match.event_cursor_invalid"
            || code === "rivals.match.runtime_owned_elsewhere"
            || code === "rivals.match.runtime_recovery_required"
            || code === "rivals.match.join_rate_limited"
            || code === "rivals.match.connection_limit";
    }

    function isHubRouteRepairCode(code) {
        return code === "rivals.match.hub_route_stale"
            || code === "rivals.match.runtime_unavailable"
            || code === "rivals.match.runtime_owned_elsewhere"
            || code === "rivals.match.runtime_recovery_required";
    }

    function connectionErrorCode(error) {
        const message = String(error?.message || error || "");
        return message.match(/rivals\.(?:match|transport)\.[a-z0-9_]+/i)?.[0]?.toLowerCase() || "";
    }

    function isRateLimitCode(code) {
        return code === "rivals.transport.rate_limited" || code === "rivals.match.rate_limited";
    }

    /* A budget refusal on either transport: the hub answers an invocation with the stable key in
       its error text, and REST answers 429 with a Retry-After. */
    function isRateLimitRefusal(error) {
        return isRateLimitCode(connectionErrorCode(error))
            || error?.messageKey === "rivals.match.rate_limited"
            || Number(error?.status) === 429;
    }

    function noteRateLimited(error) {
        const stated = Number(error?.retryAfterMs);
        const floorMs = Number.isFinite(stated) && stated > 0 ? stated : RATE_LIMIT_BACKOFF_MS;
        if (nowMs() - moduleState.rateLimitedUntilMs > RATE_LIMIT_STREAK_RESET_MS) moduleState.rateLimitStreak = 0;
        moduleState.rateLimitStreak = Math.min(moduleState.rateLimitStreak + 1, 6);
        const backoffMs = Math.min(RATE_LIMIT_BACKOFF_MAX_MS, floorMs * moduleState.rateLimitStreak);
        const jitterMs = Math.floor(Math.random() * RATE_LIMIT_JITTER_MS);
        moduleState.rateLimitedUntilMs = Math.max(moduleState.rateLimitedUntilMs, nowMs() + backoffMs + jitterMs);
    }

    function rateLimitCooldownMs() {
        return Math.max(0, moduleState.rateLimitedUntilMs - nowMs());
    }

    function clearRateLimitStreak() {
        moduleState.rateLimitStreak = 0;
    }

    /* Resolves once a standing budget refusal has run out, never later than its ceiling. A call
       made inside the refused window is refused again and spends another round trip saying so. */
    function waitOutRateLimit() {
        const waitMs = Math.min(rateLimitCooldownMs(), RATE_LIMIT_BACKOFF_MAX_MS + RATE_LIMIT_JITTER_MS);
        return waitMs > 0 ? new Promise(resolve => window.setTimeout(resolve, waitMs)) : Promise.resolve();
    }

    /* The live socket is up and joined to this match with no hole in its stream, so whatever armed
       a rebuild has already been repaired by another path -- the automatic reconnect of SignalR, most often.
       Tearing that socket down to build another spent a second full handshake inside the same
       second, which is part of how a legitimate client reached the realtime budget (D-139). */
    function connectionAttachedTo(matchId) {
        /* A socket that leaves its replies stalled is attached to nothing, however it reads. */
        return answeringConnection(moduleState.connection)
            && moduleState.lastJoinMatchId === String(matchId || "")
            && !moduleState.eventGap
            && !moduleState.reconnectEpisodeActive;
    }

    /* The live stream reaches this match: the socket is up and joined to it, or its join is on the
       way. A socket that is up and joined to nothing -- a rejoin the hub refused on a socket SignalR
       restored -- delivers nothing, so a snapshot carried over REST at that moment must leave the
       ladder armed rather than stand it down (swap rig, 2026-09-24: the player sat on such a socket
       fed by the five-second REST heartbeat alone). A start still waiting on asset readiness has
       not joined yet by design and is not a lost stream. A join counts as on its way from the
       moment its flight opens (the token, the socket and the match are set before JoinMatch is
       invoked): the snapshot the hub pushes while answering the join can arrive inside that
       invoke, before the flight promise itself has been stored. */
    function liveStreamReaches(matchId) {
        const connection = moduleState.connection;
        /* Nor does a socket that leaves its replies stalled: a REST snapshot keeps the ladder armed. */
        if (!answeringConnection(connection)) return false;
        const normalized = String(matchId || "");
        return moduleState.lastJoinMatchId === normalized
            || moduleState.awaitingAssetReady
            || (Boolean(moduleState.joinFlightToken)
                && moduleState.joinInFlightConnection === connection
                && moduleState.joinInFlightMatchId === normalized);
    }

    /* A snapshot of this match has been applied, so it went live: a missing current match is the
       END of a match that was played, never the cancellation of a start. */
    function matchWentLive(matchId) {
        return Boolean(matchId) && String(moduleState.snapshot?.match_id || "") === String(matchId);
    }

    /* A live match this player still owns is unreachable, and no further
       attempt can change that. The set is closed and small on purpose: every
       code outside it -- including the generic key an unclassified server fault
       answers with -- keeps recovery armed. */
    const TERMINAL_MATCH_CODES = Object.freeze([
        "rivals.match.player_not_participant",
        "rivals.match.id_required",
        "rivals.match.mode_invalid"
    ]);

    function isTerminalMatchCode(code) {
        return TERMINAL_MATCH_CODES.includes(String(code || ""));
    }

    /* Recovery is armed by the shape of a failure, never by recognising its
       code. A typed retryable envelope, a server fault, a rate limit, and a
       request that never reached a server are all transient; only a stated
       non-retryable answer the caller must itself correct is not. An
       unrecognised failure carries no such statement, so it retries. */
    function isRetryableTransportFailure(error, code) {
        const normalized = String(code || "");
        if (isConnectionUnavailableCode(normalized) || isHubRouteRepairCode(normalized)) return true;
        if (isTerminalMatchCode(normalized)) return false;
        if (error?.retryable === true) return true;
        const status = Number(error?.status);
        if (!Number.isFinite(status)) return error?.retryable !== false;
        return status >= 500 || status === 408 || status === 429;
    }

    function recordInitialJoinFailure(errorCode) {
        if (moduleState.snapshot || moduleState.lastJoinMatchId === moduleState.matchId) return false;
        const normalized = String(errorCode || "");
        /* A budget refusal is the server asking for a second, not saying the match is unreachable.
           Counted as a failed join it raised the actionable error screen on the first refusal,
           and Retry then spent the same budget again (D-139). */
        if (isConnectionUnavailableCode(normalized) || isRateLimitCode(normalized)) return false;
        /* A call that failed because its socket was lost says nothing about the match either: only an answer on a
           socket that still stands counts. Three quick losses in a start's first seconds stood on "Something went
           wrong" over a link that then held (round 3 audit, 2026-12-25). */
        if (!normalized && !isConnectionConnected(moduleState.connection)) return false;
        moduleState.initialJoinFailureCount += 1;
        const terminal = Boolean(normalized)
            || moduleState.initialJoinFailureCount >= INITIAL_JOIN_FAILURE_LIMIT;
        if (!terminal) return false;
        resetConnectionRetry();
        moduleState.initialJoinFailed = true;
        moduleState.error = "rivals.ui.error_generic";
        return true;
    }

    /* The match cannot be reached again on any channel. Recovery stands down
       and the public state says so, because a spinner that keeps turning for a
       condition no attempt can clear leaves the player with nothing to do. */
    function recordTerminalConnectionFailure(ctx, matchId, errorCode) {
        const normalized = String(matchId || "");
        resetConnectionRetry();
        resetHubAffinityRepair(normalized);
        // Recovery has stood down, so its keep-alive stands down with it. The
        // player's explicit retry re-establishes both through the connect path.
        stopMatchHeartbeat();
        clearReconnectVisibilityTimer();
        moduleState.reconnectEpisodeActive = false;
        moduleState.reconnectEpisodeMatchId = "";
        moduleState.reconnectSnapshotReceived = false;
        moduleState.reconnectStartedAtMs = 0;
        moduleState.reconnectVisibilityExposed = false;
        moduleState.reconnecting = false;
        moduleState.connectionTerminal = true;
        moduleState.error = String(errorCode || "") || "rivals.ui.error_generic";
        settleReconnectReadyWaiters(normalized, null);
        renderServerUpdate(ctx);
        return true;
    }

    /* The schedule starts again. An attempt still in flight keeps its deadline: a rung armed after
       this waits for it (single-flight) and then counts its gap from now. */
    function resetConnectionRetry() {
        if (moduleState.retryTimer) window.clearTimeout(moduleState.retryTimer);
        moduleState.retryTimer = 0;
        moduleState.retryRepairsHubAffinity = false;
        moduleState.connectionRetryAttempt = 0;
        moduleState.connectionAttemptAtMs = 0;
    }

    function resetHubAffinityRepair(expectedMatchId = "") {
        const normalized = String(expectedMatchId || "");
        if (normalized
            && moduleState.hubAffinityRepairMatchId
            && moduleState.hubAffinityRepairMatchId !== normalized) return;
        moduleState.hubAffinityRepairMatchId = "";
        moduleState.hubAffinityRepairAttempts = 0;
        moduleState.hubAffinityRepairRequestedMatchId = "";
        moduleState.hubAffinityRepairInFlight = null;
    }

    function prepareHubAffinityRepair(expectedMatchId) {
        const normalized = String(expectedMatchId || "");
        if (!normalized) return false;
        if (moduleState.hubAffinityRepairMatchId !== normalized) {
            resetHubAffinityRepair();
            moduleState.hubAffinityRepairMatchId = normalized;
        }
        if (moduleState.hubAffinityRepairAttempts >= HUB_AFFINITY_REPAIR_MAX_ATTEMPTS) {
            moduleState.hubAffinityRepairRequestedMatchId = "";
            return false;
        }
        moduleState.hubAffinityRepairRequestedMatchId = normalized;
        return true;
    }

    function requestHubAffinityRepair(ctx, expectedMatchId) {
        if (!prepareHubAffinityRepair(expectedMatchId)) {
            // Three immediate attempts form one bounded burst. Keep the repair
            // intent, but move the next attempt onto the ordinary reconnect
            // backoff so a lease that becomes claimable later still recovers.
            moduleState.hubAffinityRepairRequestedMatchId = String(expectedMatchId || "");
            if (moduleState.retryTimer && moduleState.retryRepairsHubAffinity) return;
            if (moduleState.retryTimer) {
                window.clearTimeout(moduleState.retryTimer);
                moduleState.retryTimer = 0;
                moduleState.retryRepairsHubAffinity = false;
            }
            scheduleConnectionRetry(ctx, expectedMatchId, true);
            return;
        }
        // A known stale route should not wait behind the ordinary reconnect
        // backoff. Keep one timer and at most three repair calls per episode.
        if (moduleState.retryTimer) {
            window.clearTimeout(moduleState.retryTimer);
            moduleState.retryTimer = 0;
            moduleState.retryRepairsHubAffinity = false;
        }
        scheduleConnectionRetry(ctx, expectedMatchId, true);
    }

    async function tryRepairHubAffinity(ctx, expectedMatchId) {
        const normalized = String(expectedMatchId || "");
        if (!prepareHubAffinityRepair(normalized) || !ctx?.api) return false;
        if (moduleState.hubAffinityRepairInFlight) {
            return moduleState.hubAffinityRepairInFlight;
        }

        moduleState.hubAffinityRepairAttempts += 1;
        const repair = (async () => {
            try {
                const response = await ctx.api(
                    `/rivals/matches/${encodeURIComponent(normalized)}/hub-affinity/repair`,
                    { method: "POST" });
                if (!matchIntentIsCurrent(normalized) || moduleState.snapshot?.is_final) return false;
                return readHubAffinityRepairReset(response);
            } catch {
                return false;
            }
        })();
        moduleState.hubAffinityRepairInFlight = repair;
        try {
            return await repair;
        } finally {
            if (moduleState.hubAffinityRepairInFlight === repair) {
                moduleState.hubAffinityRepairInFlight = null;
            }
            if (moduleState.hubAffinityRepairAttempts >= HUB_AFFINITY_REPAIR_MAX_ATTEMPTS) {
                moduleState.hubAffinityRepairRequestedMatchId = "";
            }
        }
    }

    function readHubAffinityRepairReset(response) {
        const payload = response?.data && typeof response.data === "object"
            ? response.data
            : response;
        return payload?.affinity_reset === true;
    }

    function clearReconnectVisibilityTimer() {
        if (!moduleState.reconnectVisibilityTimer) return;
        window.clearTimeout(moduleState.reconnectVisibilityTimer);
        moduleState.reconnectVisibilityTimer = 0;
    }

    function armReconnectVisibilityTimer(matchId, ctx, episode) {
        clearReconnectVisibilityTimer();
        const elapsedMs = Math.max(0, nowMs() - moduleState.reconnectStartedAtMs);
        const delayMs = Math.max(1, CONNECTION_NOTICE_GRACE_MS - elapsedMs + 1);
        moduleState.reconnectVisibilityTimer = window.setTimeout(() => {
            moduleState.reconnectVisibilityTimer = 0;
            if (!moduleState.reconnectEpisodeActive
                || moduleState.reconnectEpisode !== episode
                || moduleState.reconnectEpisodeMatchId !== matchId) return;
            exposeReconnectEpisodeIfDue(matchId, ctx);
        }, delayMs);
    }

    function exposeReconnectEpisodeIfDue(matchId, ctx = moduleState.renderContext) {
        const normalized = String(matchId || "");
        if (!moduleState.reconnectEpisodeActive
            || moduleState.reconnectEpisodeMatchId !== normalized
            || moduleState.reconnectVisibilityExposed) return false;
        const elapsedMs = Math.max(0, nowMs() - moduleState.reconnectStartedAtMs);
        if (elapsedMs <= CONNECTION_NOTICE_GRACE_MS) {
            armReconnectVisibilityTimer(normalized, ctx, moduleState.reconnectEpisode);
            return false;
        }
        clearReconnectVisibilityTimer();
        moduleState.reconnectVisibilityExposed = true;
        moduleState.reconnecting = true;
        moduleState.error = "rivals.ui.connection_retry";
        updateConnectionQuality(ctx, "unstable", null);
        // From disclosure on the episode owns an attempt, whatever opened it:
        // a visible reconnect with nothing pending behind it is a state the
        // player cannot leave. While SignalR is still attempting, that pending
        // attempt is the watch over it, never a second socket.
        if (!moduleState.retryTimer) scheduleConnectionRetry(ctx, normalized);
        window.HypeRivalsAudio?.trigger("connection.reconnecting", {
            eventId: `reconnect:${normalized.length}:${normalized}:${moduleState.reconnectEpisode}:open`
        });
        renderServerUpdate(ctx);
        return true;
    }

    function beginReconnectEpisode(matchId, ctx = moduleState.renderContext) {
        const normalized = String(matchId || "");
        if (!normalized || !moduleState.snapshot || matchIsOver(normalized)) return 0;
        if (moduleState.reconnectEpisodeActive && moduleState.reconnectEpisodeMatchId === normalized) {
            if (!moduleState.reconnectVisibilityTimer && !moduleState.reconnectVisibilityExposed) {
                armReconnectVisibilityTimer(normalized, ctx, moduleState.reconnectEpisode);
            }
            return moduleState.reconnectEpisode;
        }
        if (restCarriesAuthority()) {
            /* Degraded, not disconnected. REST is still landing authoritative snapshots and
               the ladder still runs, so there is no reconnect to disclose. Opening one here
               is what turned a blocked transport into a board the player could touch for
               150ms out of every heartbeat -- the loop was driven by recovery SUCCEEDING. */
            updateConnectionQuality(ctx, "degraded", null);
            armRestAuthorityLapse(normalized, ctx);
            return 0;
        }
        moduleState.reconnectEpisode += 1;
        moduleState.reconnectEpisodeActive = true;
        moduleState.reconnectEpisodeMatchId = normalized;
        moduleState.reconnectSnapshotReceived = false;
        moduleState.reconnectStartedAtMs = nowMs();
        /* Every loss starts the cadence from its first gap, counted from now. */
        moduleState.connectionRetryAttempt = 0;
        moduleState.connectionAttemptAtMs = 0;
        moduleState.reconnectVisibilityExposed = false;
        moduleState.reconnecting = false;
        if (moduleState.error === "rivals.ui.connection_retry") moduleState.error = "";
        /* The two ends of a reconnect, and nothing about which match, which player or which
           error: a code and the episode number. This pair is the whole reason the RUM sender
           exists -- a transport that recovers is invisible to every other signal we have, and a
           transport that does not is the failure players actually report. */
        window.HypeRivalsClientRum?.record?.("reconnect_attempt", null, moduleState.reconnectEpisode);
        armReconnectVisibilityTimer(normalized, ctx, moduleState.reconnectEpisode);
        return moduleState.reconnectEpisode;
    }

    /* REST carries the match only while it goes on answering: with no socket, the end of its window is the loss
       (round 3 audit, 2026-12-25). One answer on a link that came back for a moment and went dark again kept the
       episode from opening, and nothing asked again until an attempt failed after the window: the rival's plays had
       stopped for nine to sixteen seconds before a word was said. A later answer moves the window on, and the timer
       that finds it open is set again. */
    function armRestAuthorityLapse(matchId, ctx) {
        if (moduleState.reconnectVisibilityTimer) return;
        moduleState.reconnectVisibilityTimer = window.setTimeout(() => {
            moduleState.reconnectVisibilityTimer = 0;
            if (moduleState.matchId !== matchId
                || moduleState.connectionTerminal
                || isConnectionConnected(moduleState.connection)) return;
            beginReconnectEpisode(matchId, ctx);
        }, Math.max(1, moduleState.restCarriedAtMs + REST_AUTHORITY_FRESH_MS - nowMs() + 1));
    }

    /* Whichever channel actually recovered ends the episode. A fresh
       authoritative snapshot is that proof and either channel can carry it: the
       hub sends one with its Resume, and the REST heartbeat sends one while the
       socket is still down. Demanding a hub JoinMatch as well strands a player
       whose one working channel has already resumed authoritative play, while
       accepting a bare Join would end the episode on a stale route that
       answered the invocation and delivered no state. */
    function reconnectChannelRecovered() {
        return moduleState.reconnectSnapshotReceived;
    }

    function completeReconnectEpisode(matchId) {
        const normalized = String(matchId || "");
        if (!moduleState.reconnectEpisodeActive
            || moduleState.reconnectEpisodeMatchId !== normalized
            || !reconnectChannelRecovered()) return false;
        const episode = moduleState.reconnectEpisode;
        const visibilityWasExposed = moduleState.reconnectVisibilityExposed;
        /* How long the episode ran, in whole milliseconds, and nothing else. Paired with the
           reconnect_attempt above it is the only way to tell a transport that recovers quickly
           from one that recovers after the player has already given up. */
        window.HypeRivalsClientRum?.record?.("reconnect_recovered", null,
            Math.max(0, nowMs() - moduleState.reconnectStartedAtMs));
        clearReconnectVisibilityTimer();
        moduleState.reconnectEpisodeActive = false;
        moduleState.reconnectEpisodeMatchId = "";
        moduleState.reconnectSnapshotReceived = false;
        moduleState.reconnectStartedAtMs = 0;
        moduleState.reconnectVisibilityExposed = false;
        moduleState.reconnecting = false;
        resetHubAffinityRepair(normalized);
        if (moduleState.error === "rivals.ui.connection_retry") moduleState.error = "";
        settleReconnectReadyWaiters(normalized, answeringConnection(moduleState.connection)
            ? moduleState.connection : null);
        if (answeringConnection(moduleState.connection)) releaseRestCommandsToSocket();
        if (visibilityWasExposed) {
            window.HypeRivalsAudio?.trigger("connection.restored", {
                eventId: `reconnect:${normalized.length}:${normalized}:${episode}:restored`
            });
        }
        return true;
    }

    function settleReconnectReadyWaiters(matchId, connection) {
        const normalized = String(matchId || "");
        for (const waiter of [...moduleState.reconnectReadyWaiters]) {
            if (normalized && waiter.matchId !== normalized) continue;
            moduleState.reconnectReadyWaiters.delete(waiter);
            if (waiter.timer) window.clearTimeout(waiter.timer);
            waiter.resolve(connection);
        }
    }

    function waitForReconnectReady(matchId) {
        const normalized = String(matchId || "");
        if (!moduleState.reconnectEpisodeActive
            || moduleState.reconnectEpisodeMatchId !== normalized) {
            return Promise.resolve(isConnectionConnected(moduleState.connection)
                ? moduleState.connection : null);
        }
        const elapsedMs = Math.max(0, nowMs() - moduleState.reconnectStartedAtMs);
        const remainingMs = Math.max(0, CONNECTION_NOTICE_GRACE_MS - elapsedMs + 1);
        if (remainingMs <= 0) return Promise.resolve(null);
        return new Promise(resolve => {
            const waiter = { matchId: normalized, resolve, timer: 0 };
            waiter.timer = window.setTimeout(() => {
                moduleState.reconnectReadyWaiters.delete(waiter);
                resolve(null);
            }, remainingMs);
            moduleState.reconnectReadyWaiters.add(waiter);
        });
    }

    /* The gap before attempt `attemptIndex` (0-based) of an episode on the shared schedule, counted
       from the start of the attempt before it (the first from the loss): exact for the first two,
       spread by up to a tenth either way after that. */
    function reconnectDelayMs(attemptIndex) {
        const index = Math.max(0, Math.min(
            Math.floor(Number(attemptIndex) || 0),
            CONNECTION_RETRY_DELAYS_MS.length - 1));
        const baseMs = CONNECTION_RETRY_DELAYS_MS[index];
        if (index < 2) return baseMs;
        const spreadMs = Math.round(baseMs * CONNECTION_RETRY_JITTER_RATIO);
        return baseMs - spreadMs + Math.floor(Math.random() * (2 * spreadMs + 1));
    }

    /* SignalR's automatic reconnect is attempting for the tracked connection right now. */
    function automaticReconnectInProgress() {
        const reconnecting = window.signalR?.HubConnectionState?.Reconnecting || "Reconnecting";
        return Boolean(moduleState.connection) && moduleState.connection.state === reconnecting;
    }

    /* When SignalR's latest attempt started, or is due to. With none on record its first is one
       opening gap after the loss. */
    function automaticReconnectAttemptStartMs() {
        if (moduleState.automaticReconnectAttemptAtMs > 0) return moduleState.automaticReconnectAttemptAtMs;
        if (moduleState.reconnectStartedAtMs > 0) return moduleState.reconnectStartedAtMs + CONNECTION_RETRY_DELAYS_MS[0];
        return nowMs();
    }

    /* SignalR has just opened its loop, with its first attempt `delayMs` from now. That first ask of
       the policy comes while the connection still reads connected, so it is recorded here. */
    function noteAutomaticOpen(delayMs) {
        moduleState.automaticReconnectRetries = 1;
        moduleState.automaticReconnectAttemptAtMs = nowMs() + Math.max(0, Number(delayMs) || 0);
    }

    /* ---- HOW SLOW THE LINK IS (round 3 audit, 2026-12-25) ----
       One reading, from any round trip: a clock sync, a pong, and while the match has no socket every answered request,
       a refusal included. The link is the slower of the last two. There used to be a number for each source and the
       largest won, with nothing able to lower one while the socket was down: a clock sync that had taken 2.5 s on a busy
       phone minutes earlier held each attempt of the next outage for 12.5 s. The newest reading alone is no better: on a
       link that jitters, one lucky answer cut a sound connect short. A round trip over APP_PONG_TIMEOUT_MS measures
       nothing: it may have waited out the outage itself.
       How long an attempt has is read from this while it runs, not fixed as it begins, so a new reading is asked of the
       connect in flight at once, and of the watch over SignalR's own attempt. Answers whether this one measured the
       link. */
    function noteLinkRtt(rttMs) {
        if (!(rttMs >= 0) || rttMs > APP_PONG_TIMEOUT_MS) return false;
        moduleState.linkRttsMs = [...moduleState.linkRttsMs, rttMs].slice(-2);
        moduleState.recheckConnect?.();
        if (moduleState.retryTimer && moduleState.retryWatchesAutomatic) {
            window.clearTimeout(moduleState.retryTimer);
            moduleState.retryTimer = 0;
            scheduleConnectionRetry(moduleState.renderContext, moduleState.matchId);
        }
        return true;
    }

    /* How long one attempt may hold the schedule: CONNECTION_ATTEMPT_TIMEOUT_MS, or five round trips
       of a link this page has measured as too slow to connect inside that, up to the ceiling. */
    function connectionAttemptTimeoutMs() {
        /* The link as this page last measured it (area C audit, 2026-11-11). This read the app ping's reading, which the
           loss itself clears (disclosure marks the link "unstable", a REST-carried loss "degraded", neither with a round
           trip), so after a short outage every attempt was bounded at the 2 s floor or at the first TimeSync's round
           trip, taken while the link was fast. On a link that had slowed to 900 ms each 3.6 s connect was abandoned at
           2 s, and the socket never came back while the link stayed that slow. */
        const rttMs = Math.max(0, ...moduleState.linkRttsMs);
        return Math.min(CONNECTION_ATTEMPT_TIMEOUT_MAX_MS,
            Math.max(CONNECTION_ATTEMPT_TIMEOUT_MS, rttMs * CONNECTION_ATTEMPT_RTT_ALLOWANCE));
    }

    /* The link while the match has no socket, measured by the requests that still get through (second audit,
       2026-12-23). The app ping measures it only on a live socket, so a link that came back slower than it left (a
       tunnel, a lift, Wi-Fi handed to a weak cell) kept the bound of the fast link it had been: on a real host, 60 ms
       round trips before a six-second outage and one second after it, every four-second connect was given up at two
       and the board stepped along on the five-second beat for the rest of the match. An answered request says how
       slow the link is now, and the attempt gets five of those. A dark network answers nothing, so its attempts
       keep the two-second cadence (D-145). Answers whether this one measured the link. */
    function noteLinkAnswer(sentAtMs) {
        if (isConnectionConnected(moduleState.connection)) return true;
        const tookMs = Math.max(0, nowMs() - sentAtMs);
        if (!noteLinkRtt(tookMs)) return false;
        moduleState.linkAnswers += 1;
        return true;
    }

    /* How much longer SignalR's current attempt is left to finish. One that has neither connected nor
       failed within the attempt timeout has hung, and the ladder takes the episode over from it. */
    function automaticReconnectWatchMs() {
        return Math.max(automaticReconnectAttemptStartMs() + connectionAttemptTimeoutMs() - nowMs(),
            openedSocketHoldMs(moduleState.connection));
    }

    /* The ladder continues the schedule from wherever SignalR's own loop had reached, so a loss that
       outlived the automatic reconnect never goes back to 250 ms, and one that SignalR never started
       begins there. Its next gap runs from the start of SignalR's latest attempt. */
    function handAutomaticReconnectToLadder() {
        moduleState.connectionRetryAttempt = Math.min(
            Math.max(moduleState.connectionRetryAttempt, moduleState.automaticReconnectRetries),
            CONNECTION_RETRY_DELAYS_MS.length);
        if (moduleState.automaticReconnectRetries > 0) {
            moduleState.connectionAttemptAtMs = Math.max(moduleState.connectionAttemptAtMs,
                Math.min(nowMs(), automaticReconnectAttemptStartMs()));
        }
        moduleState.automaticReconnectRetries = 0;
        moduleState.automaticReconnectAttemptAtMs = 0;
        /* A watch armed over SignalR's loop is timed to that loop, not to the schedule: the ladder's
           next rung is planned afresh, from where the loop had reached. */
        if (moduleState.retryTimer && moduleState.retryWatchesAutomatic) {
            window.clearTimeout(moduleState.retryTimer);
            moduleState.retryTimer = 0;
            moduleState.retryRepairsHubAffinity = false;
        }
        moduleState.retryWatchesAutomatic = false;
    }

    /* A ladder attempt starts now. The next gap runs from here, it has until its deadline to connect,
       and an older attempt still waiting on something is retired by it. */
    function beginConnectionAttempt() {
        const atMs = nowMs();
        moduleState.connectionAttemptGeneration += 1;
        moduleState.connectionAttemptAtMs = atMs;
        moduleState.connectionAttemptBegunAtMs = atMs;
        moduleState.connectionAttemptDeadlineAtMs = atMs + connectionAttemptTimeoutMs();
        return moduleState.connectionAttemptGeneration;
    }

    /* The attempt that owned this deadline has connected or failed, so the next one waits only for
       its gap. A deadline that a newer attempt has replaced is left alone. */
    function settleConnectionAttempt(deadlineAtMs, { failed = false } = {}) {
        if (deadlineAtMs > 0 && moduleState.connectionAttemptDeadlineAtMs === deadlineAtMs) {
            moduleState.connectionAttemptDeadlineAtMs = 0;
            /* Disclosure during connect can leave the next retry waiting for this deadline. Recompute
               it on failure, keeping any route repair or watch over SignalR's own reconnect intact. */
            if (failed && moduleState.retryTimer && !moduleState.retryRepairsHubAffinity && !moduleState.retryWatchesAutomatic) {
                window.clearTimeout(moduleState.retryTimer);
                moduleState.retryTimer = 0;
            }
        }
    }

    /* How long the attempt in flight still holds the next one: attempts are single-flight. The first connect of a match
       belongs to no attempt, and of one that is live already (a page opened into it on a slow link) it holds the ladder
       the same way: REST drew the board while it was under way, and the rung that armed tore it down, five sockets in a
       row at 1.5 s a round trip (round 3 audit, 2026-12-25). */
    function connectionAttemptPendingMs() {
        const begunAtMs = moduleState.connectionAttemptDeadlineAtMs > 0 ? moduleState.connectionAttemptBegunAtMs
            : matchWentLive(moduleState.matchId) ? moduleState.untimedConnectBegunAtMs : 0;
        return begunAtMs > 0
            ? Math.max(0, begunAtMs + connectionAttemptTimeoutMs() - nowMs(), openedSocketHoldMs(moduleState.connection))
            : 0;
    }

    /* A socket that has opened has an answering server behind it, and only the hub's handshake left: one round trip,
       after the three or more its set-up took. It is given half as long again as it took to open, past its attempt's
       bound if need be (second audit, 2026-12-24). The bound is five round trips from the attempt's start, which also
       holds the availability question and whatever else the set-up met, so on a very slow link a connect could be given
       up a moment before that last answer, and the next began from nothing: 1.5 s round trips on WebKit, a real host,
       a match live 16 s after a short drop instead of 8 to 9 s. A dark network opens no socket, so its cadence is the
       same (D-145), and one that goes dark in this moment costs half a connect at most. */
    function openedSocketHoldMs(connection) {
        const opened = connection ? moduleState.connectingSockets.get(connection)?.opened : null;
        return opened ? Math.max(0, opened.answerDueAtMs - nowMs()) : 0;
    }

    /* A socket that has connected is rejoining: a clock sync, perhaps a readiness receipt, then JoinMatch, a round trip
       each (area C audit, 2026-11-11). Its attempt's deadline bounded the connect alone, and a rung armed while the
       connect was in flight (the loss being disclosed arms one) is due at that deadline, which on a slow link falls
       inside the rejoin: the rung found the socket not yet attached, stopped it and built another, which met the same
       rung. On a 900 ms link, measured in the browser harness, two sockets were torn down mid-rejoin and the board
       was live again at 14.7 s instead of 5.7 s. The rejoin of a match that has gone live is given as long as a
       connect on this link, and a rung that lands inside it waits for it; one that fails, or outlasts that, is the
       ladder's as before. */
    function beginHandshake(connection, matchId) {
        /* The hub's answer to a socket that has just opened is one round trip, and the first reading of this link there
           is (round 3 audit, 2026-12-25, X1). A start had none until its clock sync answered, so the board that REST
           drew meanwhile put this exchange on the ladder's two-second bound: at 2.6 s a round trip a sound socket was
           closed there, and the match began at 30 s in place of 18. */
        const answeredInMs = moduleState.connectingSockets.get(connection)?.opened?.answeredInMs;
        if (answeredInMs != null) noteLinkRtt(answeredInMs);
        moduleState.handshakeConnection = connection;
        moduleState.handshakeBegunAtMs = nowMs();
    }

    function endHandshake(connection) {
        if (moduleState.handshakeConnection !== connection) return;
        moduleState.handshakeConnection = null;
        moduleState.handshakeBegunAtMs = 0;
    }

    /* The hub refuses a join by a push, and the call comes back as if it had joined (round 3 audit, 2026-12-25). The
       exchange is over, so its hold ends and the next attempt keeps the cadence: it waited out a hold meant for an
       exchange still going on, two seconds at least, and after a refusal that is no word about the connection, for
       whatever asked next. */
    function replanRefusedRejoin(ctx, connection, matchId) {
        if (moduleState.connectionTerminal || moduleState.initialJoinFailed) return;
        if (moduleState.handshakeConnection !== connection && !moduleState.reconnectEpisodeActive) return;
        if (!isConnectionConnected(connection) || liveStreamReaches(matchId)) return;
        endHandshake(connection);
        if (moduleState.retryTimer) {
            if (moduleState.retryRepairsHubAffinity || moduleState.retryWatchesAutomatic) return;
            window.clearTimeout(moduleState.retryTimer);
            moduleState.retryTimer = 0;
        }
        scheduleConnectionRetry(ctx, matchId);
    }

    function handshakePendingMs() {
        const connection = moduleState.connection;
        if (!connection || moduleState.handshakeConnection !== connection || !answeringConnection(connection)) return 0;
        /* A start's own exchange (a match with no board yet) is bounded by its attach watchdog instead; one whose board
           comes over REST meanwhile is held from there. A live match whose cursor the server refused has no board
           either, and its episode is open: a rung tore that rejoin down on a slow link, twice (round 3 audit,
           2026-12-25). */
        if (!matchWentLive(moduleState.matchId) && !moduleState.reconnectEpisodeActive) return 0;
        return Math.max(0, moduleState.handshakeBegunAtMs + connectionAttemptTimeoutMs() - nowMs());
    }

    /* The access token a match socket opens with. The server closes a socket when the token it was opened with runs out
       (CloseOnAuthenticationExpiration), and a socket was given whatever token the page held, down to a minute of its
       fifteen: a match started late in a token's life was cut in the middle, rejoined, and on a slow link said
       Reconnecting (round 3 audit, 2026-12-25). The socket a match is first played on, the search's or its own, asks for
       one that outlives the match (ctx.matchToken); every connect after it takes the token in hand, which is still good. */
    function socketTokenFactory(ctx, first) {
        let outliveMatch = first;
        return async () => {
            if (outliveMatch && typeof ctx.matchToken === "function") {
                outliveMatch = false;
                return await ctx.matchToken();
            }
            return typeof ctx.accessToken === "function" ? await ctx.accessToken() : ctx.state?.token || "";
        };
    }

    /* A match socket, built as every match builds its own (WebSockets, no negotiation, MessagePack where the page has
       it), not yet started. */
    function buildMatchConnection(hubOptions, reconnectPolicy) {
        /* A connect given up while its access token was still being fetched dials nothing when the token comes (round 3
           audit, 2026-12-25): SignalR waits for the token before it makes the socket, so there was none to close, and
           every attempt of an outage dialled together at the end of it, oldest first, ahead of the live one. */
        const askToken = hubOptions.accessTokenFactory;
        hubOptions.accessTokenFactory = async () => {
            const token = await askToken();
            if (moduleState.intentionallyStoppedConnections.has(connection)) {
                throw new Error("rivals.transport.connect_given_up");
            }
            return token;
        };
        const connecting = holdConnectingSockets(hubOptions);
        let builder = new signalR.HubConnectionBuilder()
            .withUrl(hostUrl("/api/ws/rivals-match"), hubOptions)
            .withAutomaticReconnect(reconnectPolicy)
            .configureLogging(signalRConsoleLogger);
        if (signalR.protocols?.msgpack?.MessagePackHubProtocol) {
            builder = builder.withHubProtocol(new signalR.protocols.msgpack.MessagePackHubProtocol());
        }
        const connection = builder.build();
        connection.serverTimeoutInMilliseconds = SIGNALR_SERVER_TIMEOUT_MS;
        connection.keepAliveIntervalInMilliseconds = SIGNALR_KEEP_ALIVE_INTERVAL_MS;
        if (connecting) moduleState.connectingSockets.set(connection, connecting);
        return connection;
    }

    /* ---- A CONNECT GIVEN UP IS A CONNECT CLOSED (second audit, 2026-12-23) ----
       A browser opens one WebSocket at a time to one address (RFC 6455, section 4.1): Chromium, the Android app and
       Telegram's web view with it, holds the next one until the one before it has connected or failed. And stopping a
       SignalR connection does not close a socket that is still opening: stop() waits for the start it interrupts. So a
       connect that hung on a network gone dark (its packets are dropped and nothing says so) stayed open after its
       attempt was given up, and every later attempt of the ladder waited behind it, unsent, until TCP itself asked
       again, at 1, 3, 7, 15 and 31 s: the longer the outage, the longer the match stayed on Reconnecting after the
       link was back (measured on a real host, a link dark for 14 s: live again 5.6 s after its return, then nine
       sockets at once as the queue let go, each a sign-in and a place in the player's four). So the page keeps the
       browser's own socket of a connection while it opens, and whoever stops the connection closes it.
       The page's other socket to this address (purchases and notifications, rivals.js) can hold the match's place in
       that queue the same way, so each connect of the match says so first (MATCH_DIAL_EVENT): a socket there that is
       still opening gives way and dials again later. */
    const MATCH_DIAL_EVENT = "hype-rivals-match-dial";

    function holdConnectingSockets(hubOptions) {
        const BrowserSocket = window.WebSocket;
        if (typeof BrowserSocket !== "function") return null;
        const connecting = new Set();
        hubOptions.WebSocket = class extends BrowserSocket {
            constructor(...args) {
                try { window.dispatchEvent(new Event(MATCH_DIAL_EVENT)); } catch { }
                super(...args);
                connecting.add(this);
                const dialledAtMs = nowMs();
                this.addEventListener("open", () => {
                    connecting.delete(this);
                    const atMs = nowMs();
                    connecting.opened = { socket: this, openedAtMs: atMs, answeredInMs: null, answerDueAtMs: atMs + (atMs - dialledAtMs) / 2 };
                });
                this.addEventListener("message", () => {
                    const opened = connecting.opened;
                    if (opened?.socket === this && opened.answeredInMs == null) opened.answeredInMs = nowMs() - opened.openedAtMs;
                });
                this.addEventListener("close", () => {
                    connecting.delete(this);
                    if (connecting.opened?.socket === this) connecting.opened = null;
                });
            }
        };
        return connecting;
    }

    function closeConnectingSockets(connection) {
        for (const socket of [...(moduleState.connectingSockets.get(connection) || [])]) {
            try { socket.close(); } catch { }
        }
    }

    /* ---- THE SOCKET AHEAD OF THE MATCH (first-match loading budget, 2026-12-16) ----
       A match used to open its socket when the search answered: the connect (a new TCP and TLS connection, the
       WebSocket upgrade through the edge to the server, SignalR's handshake) and then the clock sync, five round trips
       or more before the readiness receipt could go, all of it inside the wait from found to Live (3 s at the median on
       Telegram Android, 16 Dec 2026, against the budget's 2 s at the 75th percentile). The hub's socket names no match
       (OnConnectedAsync registers the player's connection and nothing else), so the search opens it as it starts
       (warmConnection, from rivals.js Match.startQueue): it connects and syncs the clock while the search runs, and the
       match the search finds takes it as its own (takeStandby, in ensureConnection) and sends its readiness receipt at
       once. A socket the match finds down, or failed, is let go and the match builds its own as before. Nothing else
       changes: the match registers every handler of its own on it, arms its own watchdog and owns its reconnects from
       the moment it takes it; until then the socket reconnects never (a dropped one is let go), and one not taken in
       STANDBY_IDLE_MS, or by a search that ended without a match (releaseStandby), is closed.
       A connect that hangs (its packets lost as the search began, and nothing says so) is given up too (second audit,
       2026-12-23), on the bound a match's own start has, doubling the same way (PRESTART_ATTACH_TIMEOUT_MS): the search
       opens another, and a match that takes one still connecting counts that bound from when the search began it. It
       used to have a bound only from the take, ten seconds on the VS card with nothing happening; a ranked rival's own
       ready seat waits ten seconds for this one before the start is cancelled (D-160). */
    const STANDBY_IDLE_MS = 120_000;

    function standbyStateIs(connection, name) {
        const states = window.signalR?.HubConnectionState || {};
        return String(connection?.state || "") === String(states[name] || name);
    }

    function warmConnection(ctx, stalls = 0) {
        if (!window.signalR || !ctx) return false;
        if (moduleState.standby) return true;
        /* A match on its socket, or one on its way to it, keeps the page's one: there is nothing to open ahead of. */
        if (moduleState.connection || moduleState.desiredMatchId || moduleState.starting) {
            moduleState.standbyWanted = ctx;
            return false;
        }
        moduleState.standbyWanted = null;
        if (rateLimitCooldownMs() > 0) return false;
        const holder = {
            connection: null, started: null, policy: null, adopted: false, syncedRttMs: null,
            startedAtMs: nowMs(), timer: 0, connectTimer: 0
        };
        let connection;
        try {
            connection = buildMatchConnection({
                accessTokenFactory: socketTokenFactory(ctx, true),
                transport: signalR.HttpTransportType.WebSockets,
                skipNegotiation: true
            }, {
                /* No reconnect of its own: a socket that drops before a match takes it is let go. The match's own
                   policy from the moment it is taken (takeStandby). */
                nextRetryDelayInMilliseconds: retryContext => holder.policy
                    ? holder.policy.nextRetryDelayInMilliseconds(retryContext)
                    : null
            });
        } catch {
            return false;
        }
        holder.connection = connection;
        connection.onclose(() => {
            if (!holder.adopted) dropStandby(holder);
        });
        moduleState.standby = holder;
        holder.timer = window.setTimeout(() => dropStandby(holder), STANDBY_IDLE_MS);
        const stalled = () => {
            holder.connectTimer = 0;
            if (moduleState.standby !== holder || standbyStateIs(connection, "Connected")) return;
            const holdMs = openedSocketHoldMs(connection);
            if (holdMs > 0) {
                holder.connectTimer = window.setTimeout(stalled, Math.ceil(holdMs));
                return;
            }
            moduleState.standbyConnectFailed = true;
            dropStandby(holder);
            warmConnection(ctx, stalls + 1);
        };
        holder.connectTimer = window.setTimeout(stalled,
            Math.min(PRESTART_ATTACH_TIMEOUT_MAX_MS, PRESTART_ATTACH_TIMEOUT_MS * 2 ** Math.min(stalls, 8)));
        holder.started = Promise.resolve().then(() => connection.start()).then(async () => {
            moduleState.standbyConnectFailed = false;
            if (holder.adopted || moduleState.standby !== holder) return true;
            /* The clock, while nothing waits on it (syncTime's own reading: the server's clock as a lower bound). */
            const startedAtClientMs = nowMs();
            try {
                const response = await connection.invoke("TimeSync");
                const endedAtClientMs = nowMs();
                const serverUnixMs = numberValue(readValue(response, "serverUnixMs", "ServerUnixMs"), null);
                if (serverUnixMs != null) {
                    observeServerTime(serverUnixMs, endedAtClientMs);
                    holder.syncedRttMs = Math.max(0, endedAtClientMs - startedAtClientMs);
                }
            } catch (error) {
                if (isRateLimitRefusal(error)) noteRateLimited(error);
            }
            return true;
        }, () => {
            // Refused or lost by itself, not let go by this page: the match found next starts one failed connect in.
            if (!holder.adopted && !moduleState.intentionallyStoppedConnections.has(connection)) moduleState.standbyConnectFailed = true;
            dropStandby(holder);
            return false;
        });
        return true;
    }

    function clearStandbyTimers(holder) {
        window.clearTimeout(holder.timer);
        window.clearTimeout(holder.connectTimer);
        holder.timer = 0;
        holder.connectTimer = 0;
    }

    /* The socket the search opened, for the match it found: taken where it is up or still connecting, with the match's
       reconnect policy from now on; one that is down is closed and the match builds its own. */
    function takeStandby(reconnectPolicy) {
        const holder = moduleState.standby;
        moduleState.standbyWanted = null;
        if (!holder) return null;
        moduleState.standby = null;
        clearStandbyTimers(holder);
        const connection = holder.connection;
        if (!standbyStateIs(connection, "Connected") && !standbyStateIs(connection, "Connecting")) {
            void stopTrackedConnection(connection);
            return null;
        }
        holder.adopted = true;
        holder.policy = reconnectPolicy;
        return holder;
    }

    /* A socket the search opened and no match took: closed, once. */
    function dropStandby(holder) {
        if (!holder || holder.adopted) return;
        if (moduleState.standby === holder) moduleState.standby = null;
        clearStandbyTimers(holder);
        if (holder.connection && !moduleState.intentionallyStoppedConnections.has(holder.connection)) {
            void stopTrackedConnection(holder.connection);
        }
    }

    function releaseStandby() {
        moduleState.standbyWanted = null;
        dropStandby(moduleState.standby);
    }

    /* A start the server cancelled is searched again at once, while its own socket is still being let go (round 3 audit,
       2026-12-25). That ask was refused and never made again, so the match the search then found built its socket on the
       VS card: five round trips. It is opened once the cancelled match has let go. */
    function openWantedStandby() {
        const ctx = moduleState.standbyWanted;
        if (!ctx || moduleState.connection || moduleState.desiredMatchId || moduleState.starting) return;
        warmConnection(ctx);
    }

    /* The start of a socket the search opened, waited for as a connect of the match's own would be (its deadline); one
       that failed is a failed connect, which the ladder takes on with a socket of its own. */
    function standbyStartedWithin(holder, deadlineAtMs) {
        const started = Promise.resolve(holder.started).then(up => {
            if (up !== true || !standbyStateIs(holder.connection, "Connected")) {
                throw new Error("rivals.transport.standby_down");
            }
        });
        if (!(deadlineAtMs > 0)) return started;
        return new Promise((resolve, reject) => {
            const timer = window.setTimeout(
                () => reject(new Error("rivals.transport.connect_timeout")),
                Math.max(1, deadlineAtMs - nowMs()));
            started.then(value => {
                window.clearTimeout(timer);
                resolve(value);
            }, error => {
                window.clearTimeout(timer);
                reject(error);
            });
        });
    }

    /* One connect, given up at its bound if it has neither connected nor failed by then, or when a
       socket that has opened has had its time to answer (openedSocketHoldMs). The bound is the link's
       as it is now measured, so an answer that says how slow the link has become gives a slow connect
       its time, and one that says it is fast again ends a connect that hung (noteLinkRtt). Its socket
       is released by the next attempt, which is due by that time. */
    function startConnectionWithin(connection, deadlineAtMs) {
        const started = connection.start();
        if (!(deadlineAtMs > 0)) return started;
        return new Promise((resolve, reject) => {
            const begunAtMs = moduleState.connectionAttemptBegunAtMs;
            const settle = (finish, value) => {
                if (moduleState.recheckConnect === giveUpWhenDue) moduleState.recheckConnect = null;
                window.clearTimeout(timer);
                finish(value);
            };
            const giveUpWhenDue = () => {
                window.clearTimeout(timer);
                const holdMs = Math.max(begunAtMs + connectionAttemptTimeoutMs() - nowMs(), openedSocketHoldMs(connection));
                if (holdMs > 0) timer = window.setTimeout(giveUpWhenDue, Math.ceil(holdMs));
                else settle(reject, new Error("rivals.transport.connect_timeout"));
            };
            let timer = window.setTimeout(giveUpWhenDue, Math.max(1, deadlineAtMs - nowMs()));
            moduleState.recheckConnect = giveUpWhenDue;
            Promise.resolve(started).then(value => settle(resolve, value), error => settle(reject, error));
        });
    }

    /* The shell's answer to whether the match is still on, waited for no longer than
       CONNECTION_AVAILABILITY_WAIT_MS and never past the attempt deadline. No answer in time counts
       as still on: a late answer that the match ended reaches markTerminal all the same. The shell is
       given noteLinkAnswer, to call with the instant (performance.now()) it asked the server at. */
    function awaitMatchAvailability(ctx, expectedMatchId, deadlineAtMs) {
        let asked;
        try {
            asked = Promise.resolve(ctx.onMatchUnavailable(expectedMatchId, noteLinkAnswer));
        } catch {
            return Promise.resolve(true);
        }
        const waitMs = Math.max(1, Math.min(CONNECTION_AVAILABILITY_WAIT_MS, deadlineAtMs - nowMs()));
        return new Promise(resolve => {
            const timer = window.setTimeout(() => resolve(true), waitMs);
            asked.then(answer => {
                window.clearTimeout(timer);
                resolve(answer !== false);
            }, () => {
                window.clearTimeout(timer);
                resolve(true);
            });
        });
    }

    /* A rejoin sends its clock sync without waiting for the answer. The page clock is anchored from
       before the loss, the hub runs a connection's invocations one at a time and in order (so that
       answer still lands first), and a fresh socket has its whole budget: one round trip less between
       a restored socket and the board it restores. A first connect, and a handshake made under a
       budget refusal, still waits for it (D-139). It asked only whether an episode was open, so the
       rejoin of a match that REST was carrying, and every quiet replacement of a silent socket, still
       paid that round trip, with the socket up and joined to nothing meanwhile (round 3 audit,
       2026-12-25). The episode is asked too: a refused cursor drops the snapshot in the middle of one. */
    function clockSyncMayOverlapRejoin() {
        return (Boolean(moduleState.reconnectEpisodeActive) || matchWentLive(moduleState.matchId))
            && currentServerTimeMs() != null
            && rateLimitCooldownMs() <= 0;
    }

    /* The device says its network is back or has changed, or the page came back to the foreground
       with the socket down: the moment an attempt is most likely to succeed. One starts now, in place
       of an attempt still in flight on the network that went away and of any gap SignalR is still
       waiting out, and the cadence begins again from its first gap after it. One burst of such
       signals is one attempt, and a budget refusal is still waited out (D-139). */
    function reconnectNow(ctx) {
        const matchId = moduleState.matchId;
        if (!matchIntentIsCurrent(matchId) || matchIsOver(matchId) || moduleState.snapshot?.is_final) return false;
        if (isConnectionConnected(moduleState.connection)) return false;
        const atMs = nowMs();
        if (atMs - moduleState.immediateAttemptAtMs < LIFECYCLE_RESUME_COALESCE_MS) return false;
        /* One made while the device reports no network leaves the next return its own. */
        moduleState.immediateAttemptAtMs = window.navigator?.onLine === false ? -Infinity : atMs;
        if (moduleState.retryTimer) {
            window.clearTimeout(moduleState.retryTimer);
            moduleState.retryTimer = 0;
            moduleState.retryRepairsHubAffinity = false;
        }
        moduleState.connectionRetryAttempt = 0;
        moduleState.connectionAttemptDeadlineAtMs = 0;
        moduleState.automaticReconnectRetries = 0;
        moduleState.automaticReconnectAttemptAtMs = 0;
        scheduleConnectionRetry(ctx, matchId, false, { now: true });
        return true;
    }

    /* What the device says its network is. A change in what kind of link it is, or in its class, is a
       change of network; a new bandwidth or latency estimate on the same link is not. */
    function networkSignature(info) {
        return info ? `${info.type || ""}|${info.effectiveType || ""}` : "";
    }

    /* `quiet` is a rejoin of a socket that is still up (markEventGap): nothing was lost, so no
       reconnect episode is opened for it and nothing about the link can be disclosed on its account.
       `now` is an attempt the device just asked for (reconnectNow): it goes at once, in place of an
       automatic reconnect that may be waiting out a gap and of an attempt still in flight. */
    function scheduleConnectionRetry(ctx, expectedMatchId, repairHubAffinity = false, { quiet = false, now = false } = {}) {
        if (REPLAY) return;
        if (!expectedMatchId || moduleState.snapshot?.is_final || matchIsOver(expectedMatchId)) return;
        let repairAfterBackoff = false;
        if (repairHubAffinity && !prepareHubAffinityRepair(expectedMatchId)) {
            repairAfterBackoff = moduleState.hubAffinityRepairMatchId === String(expectedMatchId)
                && moduleState.hubAffinityRepairAttempts >= HUB_AFFINITY_REPAIR_MAX_ATTEMPTS;
            if (!repairAfterBackoff) repairHubAffinity = false;
        }
        if (moduleState.retryTimer) return;
        if (!quiet) beginReconnectEpisode(expectedMatchId, ctx);
        /* SignalR's automatic reconnect is already taking this episode's attempts, on this same
           schedule. A rung that stopped it to build a socket of its own would restart the schedule
           and race the attempt that was about to succeed, so while it runs this rung only watches
           it, and builds a socket only if the attempt in progress has hung. */
        const watchingAutomatic = !repairHubAffinity && !now && automaticReconnectInProgress();
        const retryIndex = Math.min(
            moduleState.connectionRetryAttempt,
            CONNECTION_RETRY_DELAYS_MS.length - 1);
        /* The next gap runs from the start of the attempt before it (from the loss, for the first).
           A rung never lands inside a refused budget window: it would be refused again and spend a
           socket build finding that out (D-139). Nor, unless the device asked for it, while the
           ladder attempt before it is still in flight: that one is given up at its deadline. */
        let delay;
        if (watchingAutomatic) {
            delay = Math.max(1, automaticReconnectWatchMs() + 1);
        } else if ((repairHubAffinity && !repairAfterBackoff) || now) {
            delay = rateLimitCooldownMs();
        } else {
            const anchorMs = moduleState.connectionAttemptAtMs || moduleState.reconnectStartedAtMs || nowMs();
            delay = Math.max(rateLimitCooldownMs(), connectionAttemptPendingMs(), handshakePendingMs(),
                anchorMs + reconnectDelayMs(retryIndex) - nowMs());
        }
        moduleState.retryRepairsHubAffinity = repairHubAffinity;
        moduleState.retryWatchesAutomatic = watchingAutomatic;
        moduleState.retryTimer = window.setTimeout(async () => {
            moduleState.retryTimer = 0;
            moduleState.retryRepairsHubAffinity = false;
            moduleState.retryWatchesAutomatic = false;
            if (!matchIntentIsCurrent(expectedMatchId) || moduleState.snapshot?.is_final || matchIsOver(expectedMatchId)) return;
            if (rateLimitCooldownMs() > 0) {
                // A refusal landed while this rung was waiting: take the rung again after it.
                scheduleConnectionRetry(ctx, expectedMatchId, repairHubAffinity, { quiet });
                return;
            }
            if (watchingAutomatic && !automaticReconnectInProgress()) {
                // It was armed to watch a loop that has since ended. A loss still open gets its rung
                // planned on the schedule; a socket that came back needs none.
                if (moduleState.reconnectEpisodeActive) scheduleConnectionRetry(ctx, expectedMatchId, false, { quiet });
                return;
            }
            if (!repairHubAffinity && !now && automaticReconnectInProgress()) {
                // Still attempting on its own and not hung: keep watching it.
                if (automaticReconnectWatchMs() > 0) {
                    scheduleConnectionRetry(ctx, expectedMatchId);
                    return;
                }
                // Hung on one attempt: take the episode over at the point it had reached. This rung
                // is its next attempt.
                handAutomaticReconnectToLadder();
            }
            /* A socket that opened or connected while this rung waited is still answering or rejoining: it is let finish
               (openedSocketHoldMs, handshakePendingMs). */
            if (!repairHubAffinity && !now && Math.max(connectionAttemptPendingMs(), handshakePendingMs()) > 0) {
                scheduleConnectionRetry(ctx, expectedMatchId, false, { quiet });
                return;
            }
            /* Spend a gap only when this attempt starts. Disclosure can arm a timer while the current
               attempt is checking availability, and the socket rebuild then cancels that timer. */
            if (!now && (!repairHubAffinity || repairAfterBackoff)) {
                moduleState.connectionRetryAttempt = Math.min(
                    moduleState.connectionRetryAttempt + 1,
                    CONNECTION_RETRY_DELAYS_MS.length);
            }
            const attempt = beginConnectionAttempt();
            let attemptDeadlineAtMs = moduleState.connectionAttemptDeadlineAtMs;
            const attemptIsCurrent = () => moduleState.connectionAttemptGeneration === attempt;

            if (repairHubAffinity) {
                if (repairAfterBackoff) {
                    moduleState.hubAffinityRepairAttempts = 0;
                    moduleState.hubAffinityRepairRequestedMatchId = String(expectedMatchId);
                }
                /* The repair is a request like any other and can hang, up to thirty seconds with its retry: it is
                   waited for as long as an attempt is, and the connect behind it then has a bound of its own. */
                await Promise.race([
                    tryRepairHubAffinity(ctx, expectedMatchId),
                    new Promise(resolve => window.setTimeout(resolve, connectionAttemptTimeoutMs()))
                ]);
                if (!attemptIsCurrent() || !matchIntentIsCurrent(expectedMatchId) || moduleState.snapshot?.is_final) return;
                moduleState.connectionAttemptBegunAtMs = nowMs();
                attemptDeadlineAtMs = moduleState.connectionAttemptDeadlineAtMs =
                    moduleState.connectionAttemptBegunAtMs + connectionAttemptTimeoutMs();
            }

            const shouldRetry = ctx.onMatchUnavailable
                ? await awaitMatchAvailability(ctx, expectedMatchId, attemptDeadlineAtMs)
                : true;
            // The device asked for a newer attempt while this one was waiting: that one owns the episode.
            if (!attemptIsCurrent()) return;

            /* The shell found this match over and has taken its ending (markTerminal stood the
               transport down). An ended match is not an unreachable one, so it raises nothing. */
            if (matchIsOver(expectedMatchId)) {
                renderServerUpdate(ctx);
                return;
            }
            if (moduleState.matchId !== expectedMatchId
                || moduleState.desiredMatchId !== expectedMatchId
                || moduleState.snapshot?.is_final) return;
            if (shouldRetry && !repairHubAffinity && connectionAttachedTo(expectedMatchId)) {
                settleConnectionAttempt(attemptDeadlineAtMs);
                renderServerUpdate(ctx);
                return;
            }
            const stopPromise = stopConnection({ preserveMatch: true });
            const stopGeneration = moduleState.connectionIntentGeneration;
            await stopPromise;
            if (!shouldRetry) {
                // The SPA checked the durable record and this match is no
                // longer reachable. Stand recovery down rather than leave a
                // banner turning against an attempt that will never be made.
                recordTerminalConnectionFailure(ctx, expectedMatchId, "rivals.ui.error_generic");
                return;
            }
            if (moduleState.connectionIntentGeneration === stopGeneration
                && moduleState.desiredMatchId === ""
                && moduleState.matchId === expectedMatchId
                && !moduleState.snapshot?.is_final) {
                ensureConnection(ctx, expectedMatchId, { attemptDeadlineAtMs });
                // A transport that refused even to be attempted still owes the
                // player the next attempt; the exposed episode has nothing else
                // left to end it.
                if (moduleState.desiredMatchId !== expectedMatchId && !moduleState.retryTimer) {
                    scheduleConnectionRetry(ctx, expectedMatchId);
                }
            }
            renderServerUpdate(ctx);
        }, delay);
    }

    /* The match a command is still answered for: the one this page is playing, through a rebuild of its socket too.
       The retry ladder stops the socket with the match preserved and then starts the next one, and between the two
       the connection intent is empty. A play whose answer was due in that moment was answered as refused and handed
       back -- its card back in the hand, its Energy back on the bar -- while the server, which had it, spent it on the
       next snapshot, and the bar stepped back by the card's cost (owner, 2026-11-20, a slow network: "energy going
       back"). Only leaving the match, another match, or its end supersedes a command; the same command id makes the
       REST leg below safe to send while the socket is away. */
    function commandMatchHeld(matchId) {
        if (!matchId) return false;
        if (matchIntentIsCurrent(matchId)) return true;
        return moduleState.matchId === matchId
            && moduleState.desiredMatchId === ""
            && moduleState.stopPreservesMatch === true;
    }

    /* The receipt a command gets when there is no longer a match to send it to: another match
       took over, the final frame arrived, or the match was marked ended (D-139). Null while the
       command still has somewhere to go. */
    function commandSuperseded(matchId) {
        if (commandMatchHeld(matchId) && !moduleState.snapshot?.is_final && !matchIsOver(matchId)) return null;
        return {
            accepted: false,
            final: Boolean(moduleState.snapshot?.is_final) || matchIsOver(matchId),
            transport: "superseded"
        };
    }

    async function sendCommand(ctx, matchId, hubMethod, hubArgs, restCommand, restBody) {
        // Inside a refused budget window a command waits it out, then is re-checked (D-139).
        if (!commandSuperseded(matchId) && rateLimitCooldownMs() > 0) await waitOutRateLimit();
        const superseded = commandSuperseded(matchId);
        if (superseded) return superseded;
        let connection = moduleState.connection;
        if (moduleState.reconnectEpisodeActive
            && moduleState.reconnectEpisodeMatchId === String(matchId)) {
            connection = await waitForReconnectReady(matchId);
            /* The rejoin can bring the final board: there is nothing left to send this to, and it waited up to five
               seconds for an answer behind the ending (round 3 audit, 2026-12-26). */
            const over = commandSuperseded(matchId);
            if (over) return over;
        }
        /* Never on a socket that has left a reply stalled, nor behind a reply already past the play
           bound on this one: the hub would only queue it there, so the play goes over REST now. */
        const connected = answeringConnection(connection)
            && !moduleState.reconnectEpisodeActive
            && !hubReplyOverdue(connection);
        let leftUnanswered = false;
        if (connected) {
            const commandId = String(restBody?.command_id || "");
            const acknowledgement = commandId ? waitForCommandAck(commandId, matchId) : null;
            let invokeFailed = false;
            const replyWait = awaitHubReply(ctx, connection, matchId);
            try {
                const invocation = connection.invoke(hubMethod, ...hubArgs);
                invocation.then(() => hubReplyArrived(replyWait), () => hubReplyArrived(replyWait));
                if (!acknowledgement) {
                    await invocation;
                    return { accepted: null, transport: "signalr" };
                }
                /* Bounded (COMMAND_HUB_REPLY_MS): the invoke used to be awaited with no bound, and the
                   play behind it waited for good on a socket that kept its keep-alives and answered
                   nothing. A play with no reply inside the bound falls through to REST below, under the
                   same command id; the socket's own reply, if it ever comes, is the same receipt. */
                const reply = await hubReplyWithin(invocation, acknowledgement, commandHubReplyMs());
                if (acknowledgement.result) return acknowledgement.result;
                if (reply === "invoked") {
                    const result = await acknowledgement.promise;
                    if (result) return result;
                }
            } catch (error) {
                hubReplyArrived(replyWait);
                /* Refused by the budget before the hub ran it, so nothing was executed and the
                   REST fallback would spend the same budget to be refused again. No answer is
                   the honest answer: the caller delivers the same command id again. */
                if (isRateLimitRefusal(error)) {
                    noteRateLimited(error);
                    return null;
                }
                invokeFailed = true;
                // Events are delivered before the final snapshot/direct receipt.
                // Preserve a correlated acknowledgement that settled while the
                // final snapshot intentionally stopped the socket.
                await Promise.resolve();
                if (acknowledgement?.settled && acknowledgement.result) return acknowledgement.result;
            } finally {
                if (commandId) cancelPendingCommandAck(commandId);
            }
            if (!invokeFailed && acknowledgement?.result) return acknowledgement.result;
            leftUnanswered = !invokeFailed;
        }
        if (!commandMatchHeld(matchId) || moduleState.snapshot?.is_final) {
            return { accepted: false, final: Boolean(moduleState.snapshot?.is_final), transport: "authoritative-final" };
        }
        return sendRestCommand(ctx, matchId, restCommand, restBody, leftUnanswered);
    }

    function waitForCommandAck(commandId, matchId) {
        cancelPendingCommandAck(commandId);
        const acknowledgement = { matchId, settled: false, result: null, promise: null, resolve: null, timer: 0 };
        acknowledgement.promise = new Promise(resolve => {
            acknowledgement.resolve = resolve;
            const timer = window.setTimeout(() => {
                const pending = moduleState.pendingCommandAcks.get(commandId);
                if (!pending) return;
                moduleState.pendingCommandAcks.delete(commandId);
                pending.settled = true;
                pending.result = null;
                pending.resolve(null);
            }, COMMAND_ACK_TIMEOUT_MS);
            acknowledgement.timer = timer;
            moduleState.pendingCommandAcks.set(commandId, acknowledgement);
        });
        return acknowledgement;
    }

    function settlePendingCommandAck(commandId, result) {
        if (!commandId) return false;
        const pending = moduleState.pendingCommandAcks.get(commandId);
        if (!pending) return false;
        moduleState.pendingCommandAcks.delete(commandId);
        window.clearTimeout(pending.timer);
        pending.settled = true;
        pending.result = result;
        pending.resolve(result);
        return true;
    }

    function cancelPendingCommandAck(commandId) {
        const pending = moduleState.pendingCommandAcks.get(commandId);
        if (!pending) return;
        moduleState.pendingCommandAcks.delete(commandId);
        window.clearTimeout(pending.timer);
        pending.settled = true;
        pending.result = null;
        pending.resolve(null);
    }

    function cancelPendingCommandAcks() {
        for (const commandId of [...moduleState.pendingCommandAcks.keys()]) cancelPendingCommandAck(commandId);
    }

    function notifyMatchEnded(ctx) {
        if (!moduleState.snapshot?.is_final || !moduleState.matchId || moduleState.finalNotifiedMatchId === moduleState.matchId) return;
        moduleState.finalNotifiedMatchId = moduleState.matchId;
        Promise.resolve(ctx.onMatchEnded?.(moduleState.matchId)).catch(() => {
            moduleState.finalNotifiedMatchId = "";
        });
    }

    function rivalEmotesMuted(ctx, matchId = moduleState.matchId) {
        const match = ctx?.match || ctx?.state?.currentMatch?.match;
        const resolvedMatchId = matchId || match?.match_id || match?.id || "";
        const globallyMuted = Boolean(
            ctx?.state?.notifications?.rival_emotes_disabled
            || ctx?.state?.notificationSettings?.rival_emotes_disabled
            || ctx?.state?.settings?.muteEmotes
        );
        const matchMuted = Boolean(ctx?.state?.matchMutes?.[resolvedMatchId] ?? match?.rival_emotes_muted);
        return globallyMuted || matchMuted;
    }

    const v2ViramaCodePoints = new Set([
        0x094d, 0x09cd, 0x0a4d, 0x0acd, 0x0b4d, 0x0bcd, 0x0c4d, 0x0ccd,
        0x0d3b, 0x0d3c, 0x0d4d, 0x0dca, 0x1039, 0x103a, 0x1714, 0x1734,
        0x17d2, 0x1a60, 0x1b44, 0x1baa, 0x1bab, 0xa806, 0xa8c4, 0xa953,
        0xa9c0, 0xaaf6, 0xabed, 0x10a3f, 0x11046, 0x11070, 0x1107f,
        0x11133, 0x11134, 0x111c0, 0x11235, 0x112ea, 0x1134d, 0x11442,
        0x114c2, 0x115bf, 0x1163f, 0x116b6, 0x1172b, 0x11839, 0x1193d,
        0x1193e, 0x119e0, 0x11a34, 0x11a47, 0x11a99, 0x11c3f, 0x11d44,
        0x11d45, 0x11d97, 0x11f41, 0x11f42
    ]);

    function v2FallbackGraphemes(value) {
        const clusters = [];
        let cluster = "";
        let joinNext = false;
        let regionalCount = 0;
        for (const point of String(value || "")) {
            const code = point.codePointAt(0);
            const mark = /\p{M}/u.test(point);
            const variation = (code >= 0xfe00 && code <= 0xfe0f) || (code >= 0xe0100 && code <= 0xe01ef);
            const modifier = code >= 0x1f3fb && code <= 0x1f3ff;
            const tag = code >= 0xe0020 && code <= 0xe007f;
            const joiner = code === 0x200d;
            const virama = v2ViramaCodePoints.has(code);
            const regional = code >= 0x1f1e6 && code <= 0x1f1ff;
            const joinRegionalPair = regional && regionalCount % 2 === 1;
            if (!cluster) {
                cluster = point;
            } else if (mark || variation || modifier || tag || joiner || virama || joinNext || joinRegionalPair) {
                cluster += point;
            } else {
                clusters.push(cluster);
                cluster = point;
            }
            joinNext = joinNext ? mark || variation : false;
            if (joiner || virama) joinNext = true;
            regionalCount = regional ? regionalCount + 1 : 0;
        }
        if (cluster) clusters.push(cluster);
        return clusters;
    }

    function v2Graphemes(value, locale) {
        try {
            if (typeof Intl?.Segmenter === "function") {
                return [...new Intl.Segmenter(locale, { granularity: "grapheme" }).segment(value)]
                    .map(part => part.segment);
            }
        } catch {
            // Invalid or unsupported locale: use the deterministic local segmenter.
        }
        return v2FallbackGraphemes(value);
    }

    function v2LocaleUpper(value, locale) {
        try {
            return value.toLocaleUpperCase(locale);
        } catch {
            return value.toUpperCase();
        }
    }

    function v2NameInitials(value, locale) {
        const normalized = String(value || "").normalize("NFKC").trim();
        if (!normalized) return "HR";
        const letters = v2Graphemes(normalized, locale)
            .filter(grapheme => /[\p{L}\p{N}]/u.test(grapheme));
        const upper = v2LocaleUpper(letters.slice(0, 2).join(""), locale);
        return v2Graphemes(upper, locale).slice(0, 2).join("") || "HR";
    }

    function nowMs() {
        return Math.floor(performance.now());
    }

    function currentServerUnixMs() {
        return currentServerTimeMs() ?? Date.now();
    }

    function readValue(source, ...names) {
        if (!source || typeof source !== "object") return undefined;
        for (const name of names) {
            if (Object.prototype.hasOwnProperty.call(source, name) && source[name] !== undefined) return source[name];
        }
        return undefined;
    }

    function numberValue(value, fallback = 0) {
        if (value == null || value === "") return fallback;
        const number = Number(value);
        return Number.isFinite(number) ? number : fallback;
    }

    function integerValue(value, fallback = 0) {
        const number = numberValue(value, null);
        return number != null && Number.isSafeInteger(number) ? number : fallback;
    }

    function normalizeCardId(value) {
        return typeof value === "number"
            && Number.isSafeInteger(value)
            && value >= 1
            && value <= 52
                ? value
                : null;
    }

    function normalizeEnum(value, names) {
        if (value == null || value === "") return "";
        const numeric = typeof value === "number" || /^\d+$/.test(String(value))
            ? integerValue(value, null)
            : null;
        if (numeric != null) return names[numeric] || "";
        return String(value)
            .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
            .replace(/[\s-]+/g, "_")
            .toLowerCase();
    }

    function normalizeSeat(value) {
        const normalized = normalizeEnum(value, ["blue", "red"]);
        return normalized === "blue" || normalized === "red" ? normalized : "";
    }

    function normalizeWinner(value) {
        return normalizeEnum(value, ["none", "blue", "red", "draw"]);
    }

    function normalizeCommandStageId(value) {
        const stageId = integerValue(value, null);
        return stageId != null && stageId >= 0 && stageId <= 2 ? stageId : null;
    }

    function normalizeTargetInstanceId(value) {
        if (value == null || value === "") return null;
        const instanceId = integerValue(value, null);
        return instanceId != null && instanceId > 0 ? instanceId : null;
    }

    function isConnectionConnected(connection) {
        return Boolean(connection
            && (connection.state === window.signalR?.HubConnectionState?.Connected || connection.state === "Connected"));
    }

    async function ensureV2Content(ctx) {
        if (moduleState.v2ContentStatus === "ready" && moduleState.v2ArtStatus === "ready") return;
        const generation = moduleState.v2ContentGeneration;
        if (moduleState.v2ContentStarting && moduleState.v2ContentStartingGeneration === generation) {
            return moduleState.v2ContentStarting;
        }
        if (moduleState.v2ContentRetryTimer) return;
        moduleState.v2ContentStatus = "loading";
        moduleState.v2ArtStatus = "loading";
        moduleState.v2CardDefs = new Map();
        moduleState.artByCardId = new Map();
        const artContract = window.HypeRivalsV2Art;
        const starting = (artContract?.load
            ? artContract.load()
            : Promise.reject(new Error("v2 art contract is unavailable"))).then(resource => {
            if (moduleState.v2ContentGeneration !== generation) return;
            moduleState.v2CardDefs = resource.cardDefs;
            moduleState.artByCardId = resource.artByCardId;
            moduleState.v2ContentStatus = "ready";
            moduleState.v2ArtStatus = "ready";
        }).catch(() => {
            if (moduleState.v2ContentGeneration !== generation) return;
            moduleState.v2CardDefs = new Map();
            moduleState.artByCardId = new Map();
            moduleState.v2ContentStatus = "error";
            moduleState.v2ArtStatus = "error";
        }).then(() => {
            if (moduleState.v2ContentGeneration !== generation) return;
            moduleState.v2ContentRevision += 1;
            if (moduleState.v2ContentStatus === "ready" && moduleState.v2ArtStatus === "ready") {
                moduleState.v2ContentRetryAttempt = 0;
            } else {
                scheduleV2ContentRetry(ctx, generation);
            }
            if (moduleState.renderContext === ctx) renderServerUpdate(ctx);
        }).finally(() => {
            if (moduleState.v2ContentStarting === starting) {
                moduleState.v2ContentStarting = null;
                moduleState.v2ContentStartingGeneration = -1;
            }
        });
        moduleState.v2ContentStarting = starting;
        moduleState.v2ContentStartingGeneration = generation;
        return starting;
    }

    function scheduleV2ContentRetry(ctx, generation = moduleState.v2ContentGeneration) {
        if (moduleState.v2ContentRetryTimer
            || moduleState.v2ContentRetryAttempt >= V2_CONTENT_RETRY_DELAYS_MS.length) return;
        const delay = V2_CONTENT_RETRY_DELAYS_MS[moduleState.v2ContentRetryAttempt++];
        moduleState.v2ContentRetryTimer = window.setTimeout(() => {
            moduleState.v2ContentRetryTimer = 0;
            if (moduleState.v2ContentGeneration !== generation || moduleState.renderContext !== ctx) return;
            void ensureV2Content(ctx);
        }, delay);
    }

    function resetV2ContentRetry(ctx = moduleState.renderContext) {
        if (moduleState.v2ContentRetryTimer) window.clearTimeout(moduleState.v2ContentRetryTimer);
        moduleState.v2ContentRetryTimer = 0;
        moduleState.v2ContentRetryAttempt = 0;
        if (moduleState.v2ContentStatus === "error") moduleState.v2ContentStatus = "idle";
        if (moduleState.v2ArtStatus === "error") moduleState.v2ArtStatus = "idle";
        if (ctx) void ensureV2Content(ctx);
    }

    function isActive() {
        return Boolean(moduleState.matchId && moduleState.connection && moduleState.snapshot && !moduleState.snapshot.is_final);
    }

    /* Production handoff bridge. The approved SPA owns the visible board; this
       module owns only the authenticated SignalR/REST transport, cursor recovery,
       exact server projection and correlated command receipts. */
    /* `rebuild` is the player asking for this match again from a card that offers Retry (the
       staging card): a socket this transport already holds for the match is replaced rather than
       reused, because the one it holds may be the very attempt that stalled. A plain connect to a
       match the transport already carries is a no-op by design, so Retry used to put the spinner
       back over a socket that would never answer. */
    function connect(ctx, { rebuild = false } = {}) {
        moduleState.renderContext = ctx;
        const matchId = ctx?.match?.match_id || ctx?.match?.id || "";
        /* Only a snapshot of THIS match names its curve; one still held from the match before is
           another match, and the first snapshot of this one sets the curve either way. */
        const held = moduleState.snapshot && String(moduleState.snapshot.match_id || "") === String(matchId)
            ? moduleState.snapshot
            : null;
        moduleState.phaseCurve = phaseCurveFromContext(ctx, held?.energy_phase_multipliers, held?.coach_overlay?.clock_zero_ms);
        if (!matchId) {
            void stopConnection();
            return viewState();
        }
        if (rebuild && moduleState.matchId === String(matchId) && !matchIsOver(matchId)) return retryConnection(ctx);
        void ensureV2Content(ctx);
        void ensureConnection(ctx, matchId);
        return viewState();
    }

    function retryConnection(ctx) {
        moduleState.renderContext = ctx;
        const matchId = ctx?.match?.match_id || ctx?.match?.id || moduleState.matchId || "";
        if (!matchId) return viewState();
        if (matchIsOver(matchId)) {
            /* Retry on a match that has already ended has nothing to reconnect to. Rebuilding the
               socket was the loop the owner pressed Retry into: board, Reconnecting, error, again.
               The shell is asked for the ending instead, which is what a relaunch would find. */
            void Promise.resolve(ctx?.onMatchUnavailable?.(String(matchId))).catch(() => { });
            return viewState();
        }
        resetConnectionRetry();
        // The player's own retry takes the place of any attempt still in flight.
        moduleState.connectionAttemptDeadlineAtMs = 0;
        resetHubAffinityRepair();
        moduleState.initialJoinFailureCount = 0;
        moduleState.initialJoinFailed = false;
        moduleState.connectionTerminal = false;
        moduleState.error = "";
        moduleState.reconnecting = false;
        // A dead socket is still tracked as the current one, so the ordinary
        // connect path would treat this match as already connected and the
        // player's retry would do nothing. Release it first, then reconnect.
        const stopping = stopConnection({ preserveMatch: true });
        const stopGeneration = moduleState.connectionIntentGeneration;
        void stopping.then(() => {
            // Left, or asked for anew, while the socket was stopping: this retry owes nothing more.
            if (moduleState.connectionIntentGeneration !== stopGeneration
                || moduleState.matchId !== matchId || moduleState.snapshot?.is_final) return;
            ensureConnection(ctx, matchId);
        }, () => { });
        renderServerUpdate(ctx);
        return viewState();
    }

    function viewState() {
        return Object.freeze({
            snapshot: projectSnapshot(moduleState.snapshot),
            events: moduleState.events.slice(),
            transientFizzle: moduleState.transientFizzle ? { ...moduleState.transientFizzle } : null,
            transientCelebrations: moduleState.transientCelebrations.map(celebration => ({ ...celebration })),
            transientEffects: moduleState.transientEffects.map(effect => (effect.victims
                ? { ...effect, victims: effect.victims.map(victim => ({ ...victim })) }
                : { ...effect })),
            traitEvents: moduleState.traitEvents.filter(entry => entry.expiresAt > presentationClock.now()).map(entry => ({ ...entry })),
            error: moduleState.error || "",
            initialJoinFailed: Boolean(moduleState.initialJoinFailed),
            connectionTerminal: Boolean(moduleState.connectionTerminal),
            awaitingAssetReady: Boolean(moduleState.awaitingAssetReady),
            matchReady: Boolean(moduleState.matchReady),
            reconnecting: Boolean(moduleState.reconnecting),
            /* No board yet, and the connection has been failing for that long (startIsStalled). */
            startStalled: startIsStalled(),
            /* A loss is being repaired, disclosed or not yet. `reconnecting` is the only one of the
               two a screen may SHOW (it is true only past CONNECTION_NOTICE_GRACE_MS); this one says
               when the repair ends, which is when a play waiting on the link goes out again. */
            reconnectPending: Boolean(moduleState.reconnectEpisodeActive),
            /* The edge says the server is away while the link is down (originDownStatus): the board
               stands still and the shell says the show is on pause, not that the link is bad. */
            serverDown: serverIsAway(),
            eventGap: Boolean(moduleState.eventGap),
            lastEventSequence: Math.max(
                Number.isSafeInteger(moduleState.eventCursor) ? moduleState.eventCursor : 0,
                Math.max(0, Number(moduleState.snapshot?.last_event_sequence) || 0)),
            connectionQuality: moduleState.connectionQuality,
            pingRttMs: moduleState.appPingRttMs
        });
    }

    if (!REPLAY) window.addEventListener("online", () => resetV2ContentRetry());

    if (REPLAY) {
        /* A card replay's transport: the recorded frames go through the very handlers the hub's messages reach
           (applyResume, applyEvents, applySnapshot), so the board draws them exactly as it draws a match. */
        return Object.freeze({
            viewState,
            currentServerTimeMs,
            /* A replay starts at its first snapshot, whose board the events before it built: the cursor stands at its
               sequence, as a join's event window leaves it, and the next frame's events follow on from there. */
            begin(ctx, matchId, snapshot, lastEventSequence) {
                moduleState.matchId = String(matchId);
                moduleState.desiredMatchId = String(matchId);
                moduleState.renderContext = ctx;
                moduleState.eventCursor = Math.max(0, Math.trunc(Number(lastEventSequence) || 0));
                return applySnapshot(ctx, snapshot, false, { sonify: false });
            },
            events(ctx, events) {
                applyEvents(ctx, events, { render: false, sonify: false });
                renderEventsNextFrame(ctx);
            },
            snapshot(ctx, snapshot) { return applySnapshot(ctx, snapshot, false, { sonify: false }); },
            dispose() {
                cancelEventsRender();
                clearTransientPresentation();
                moduleState.snapshot = null;
                moduleState.events = [];
                moduleState.renderContext = null;
                moduleState.matchId = "";
                moduleState.desiredMatchId = "";
            }
        });
    }

    window.HypeRivalsMatch = {
        /* Read by the shell's own connection notice, so the whole client keeps one silent window. */
        CONNECTION_NOTICE_GRACE_MS,
        /* And by the shell's own socket (rivals.js ensurePaymentHub), so both say the same about the same link. */
        signalRConsoleLogger,
        connect,
        /* THE SOCKET AHEAD OF THE MATCH: opened as a search starts (rivals.js Match.startQueue), let go when it ends
           without a match. */
        warm: ctx => { try { return warmConnection(ctx); } catch { return false; } },
        release: () => { try { releaseStandby(); } catch { } },
        startTimes: matchId => { try { return startTimesOf(matchId); } catch { return null; } },
        retryConnection,
        viewState,
        playCard,
        newCommandId: () => nextCommandId(),
        emote,
        acknowledgeRestEmote,
        applyTerminalSocialEnvelopes,
        markTerminal,
        isActive,
        dispose,
        holdHeartbeat,
        observeServerTime: value => observeServerTime(value),
        /* The park match board's Ovation (D-204): a stage won's celebration stands `ms` (about 4 s), or the board's own
           1.9 s again when given nothing. Read when the next stage_won arrives; nothing on the wire moves. */
        setCelebrationMs: ms => { const value = Number(ms); moduleState.celebrationMs = Number.isFinite(value) && value > 0 && value <= 10_000 ? value : 0; },
        currentServerTimeMs
    };
    if (window.__HYPE_RIVALS_TEST_HOOKS__ === true) {
        window.HypeRivalsMatch.__test = {
            normalizeSnapshot,
            normalizeCoach,
            normalizeServerPause,
            originDownStatus,
            validatePresentationPhaseCurve,
            normalizeEnergyPhaseMultipliers,
            phaseCurveFromContext,
            presentationPhaseAt,
            projectSnapshot,
            projectV2Player,
            v2NameInitials,
            canSonifyLiveProjection,
            readHubAffinityRepairReset,
            v2TransportState: () => ({
                eventCursor: moduleState.eventCursor,
                eventGap: moduleState.eventGap,
                snapshotCursor: Number(moduleState.snapshot?.last_event_sequence ?? 0),
                snapshotTimeMs: Number(moduleState.snapshot?.time_ms ?? -1),
                acceptedEventSequences: moduleState.events
                    .map(event => Number(event?.sequence || 0))
                    .filter(sequence => Number.isSafeInteger(sequence) && sequence > 0)
            }),
            signalRTimingState: () => ({
                connectionQuality: moduleState.connectionQuality,
                pingRttMs: moduleState.appPingRttMs,
                reconnecting: moduleState.reconnecting,
                reconnectEpisodeActive: moduleState.reconnectEpisodeActive,
                reconnectVisibilityExposed: moduleState.reconnectVisibilityExposed,
                serverTimeoutMs: moduleState.connection?.serverTimeoutInMilliseconds ?? null,
                keepAliveIntervalMs: moduleState.connection?.keepAliveIntervalInMilliseconds ?? null,
                hubOptions: moduleState.connection?.options || null,
                reconnectPolicy: moduleState.connection?.reconnectPolicy || null
            }),
            connectionRecoveryState: () => ({
                matchId: moduleState.matchId,
                desiredMatchId: moduleState.desiredMatchId,
                heartbeatInFlight: moduleState.heartbeatInFlight,
                lastJoinMatchId: moduleState.lastJoinMatchId,
                assetReceiptMatchId: moduleState.assetReceiptMatchId,
                joinInFlight: Boolean(moduleState.joinInFlight),
                initialJoinFailureCount: moduleState.initialJoinFailureCount,
                terminal: Boolean(moduleState.connectionTerminal),
                retryPending: Boolean(moduleState.retryTimer),
                // Either a scheduled attempt or one already under way. A live
                // match must never be in neither, whatever opened the episode.
                recoveryArmed: Boolean(moduleState.retryTimer
                    || moduleState.connectionIntentPromise
                    || moduleState.starting
                    || moduleState.connectionTransition),
                retryAttempt: moduleState.connectionRetryAttempt,
                reconnectEpisodeActive: moduleState.reconnectEpisodeActive,
                reconnectVisibilityExposed: moduleState.reconnectVisibilityExposed,
                reconnectSnapshotReceived: moduleState.reconnectSnapshotReceived,
                eventGap: Boolean(moduleState.eventGap),
                eventGapAgeMs: moduleState.eventGapAtMs > 0 ? nowMs() - moduleState.eventGapAtMs : 0,
                eventCursor: moduleState.eventCursor,
                error: moduleState.error || ""
            }),
            isRetryableTransportFailure,
            isTerminalMatchCode,
            hubAffinityRepairState: () => ({
                matchId: moduleState.hubAffinityRepairMatchId,
                attempts: moduleState.hubAffinityRepairAttempts,
                requestedMatchId: moduleState.hubAffinityRepairRequestedMatchId,
                inFlight: Boolean(moduleState.hubAffinityRepairInFlight)
            }),
            connectionCleanupState: () => ({
                lingering: moduleState.lingeringConnections.size,
                abandoned: moduleState.abandonedConnectionCount
            }),
            sendAppPing: () => sendAppPing(
                moduleState.renderContext,
                moduleState.connection,
                moduleState.matchId),
            stopPulse,
            /* The two halves of what used to be one timer, exposed so a fixture can prove the
               split it exists for: the app ping dies with its socket, the projection pulse does
               not (owner report 5, 2026-09-08). */
            startProjectionPulse,
            stopAppPing
        };
    }
    };
    createHypeRivalsMatch(false);
    window.HypeRivalsMatchReplay = Object.freeze({ create: () => createHypeRivalsMatch(true) });
})();
globalThis.__HYPE_RIVALS_FORGIVING_MATCH__ = "RIVALS_FORGIVING_MATCH_V131";
/* RIVALS_FORGIVING_MATCH_V131 */
