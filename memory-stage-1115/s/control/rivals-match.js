




(() => {
    "use strict";
    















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
        } catch {  }
        return Object.freeze({
            now,
            hold() { heldMs = now(); return heldMs; },
            release() { heldMs = null; }
        });
    })();
    window.HypeRivalsPresentationClock = Object.freeze(window.__HYPE_RIVALS_TEST_HOOKS__ === true
        ? presentationClock : { now: presentationClock.now });
    const createHypeRivalsMatch = REPLAY => {

    




    function hostUrl(path) {
        try {
            const host = globalThis.HypeRivalsHost;
            if (host && typeof host.url === "function") return host.url(path);
        } catch {  }
        return path;
    }

    const HEARTBEAT_INTERVAL_MS = 5_000;
    const APP_PING_INTERVAL_MS = 3_000;
    const APP_PING_DEGRADED_RTT_MS = 1_000;
    const APP_PONG_TIMEOUT_MS = 3_000;
    











    const CONNECTION_NOTICE_GRACE_MS = 1_000;
    





    const EVENT_GAP_RESYNC_MS = 8_000;
    


    const REST_AUTHORITY_FRESH_MS = 8_000;
    function restCarriesAuthority() {
        return moduleState.restCarriedAtMs > 0
            && nowMs() - moduleState.restCarriedAtMs < REST_AUTHORITY_FRESH_MS;
    }
    



    const SIGNALR_SERVER_TIMEOUT_MS = 5_000;
    const SIGNALR_KEEP_ALIVE_INTERVAL_MS = 1_200;
    










    const SIGNALR_LINK_NOISE = /page is being frozen|WebSocket closed with status code|Failed to complete negotiation|Failed to start the connection|Error from HTTP request|Connection disconnected with error|Failed to fetch|Server timeout elapsed|stopped during negotiation|underlying connection being closed|connection was stopped|before stop\(\) was called/i;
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
    

    const V2_CUT_COALESCE_MS = 80;
    const V2_PROJECTION_PULSE_MS = 250;
    

    const V2_PROJECTION_PULSE_SLACK_MS = 30;
    const V2_CONTENT_RETRY_DELAYS_MS = [500, 1_500, 4_000, 10_000];
    















    const CONNECTION_RETRY_DELAYS_MS = [250, 500, 1_000, 2_000];
    const CONNECTION_RETRY_JITTER_RATIO = 0.1;
    














    const CONNECTION_ATTEMPT_TIMEOUT_MS = 2_000;
    const CONNECTION_ATTEMPT_RTT_ALLOWANCE = 5;
    const CONNECTION_ATTEMPT_TIMEOUT_MAX_MS = CONNECTION_ATTEMPT_RTT_ALLOWANCE * APP_PONG_TIMEOUT_MS;
    



    const CONNECTION_AVAILABILITY_WAIT_MS = 500;
    







    const RATE_LIMIT_BACKOFF_MS = 1_000;
    const RATE_LIMIT_BACKOFF_MAX_MS = 6_000;
    const RATE_LIMIT_JITTER_MS = 400;
    
    const RATE_LIMIT_STREAK_RESET_MS = 10_000;
    


    const LIFECYCLE_RESUME_COALESCE_MS = 1_000;
    const ASSET_DEADLINE_REFRESH_RETRY_DELAYS_MS = [0, 500, 1_500];
    







    const ASSET_READY_POLL_INTERVAL_MS = 2_000;
    const ASSET_READY_INITIAL_POLL_DELAY_MS = 250;
    


















    const PRESTART_ATTACH_TIMEOUT_MS = 10_000;
    





    const PRESTART_ATTACH_TIMEOUT_MAX_MS = 40_000;
    





    const HEARTBEAT_HUB_LEG_STALE_MS = 2 * HEARTBEAT_INTERVAL_MS;
    const INITIAL_JOIN_FAILURE_LIMIT = 3;
    const HUB_AFFINITY_REPAIR_MAX_ATTEMPTS = 3;
    const CONNECTION_STOP_GRACE_MS = 250;
    const CONNECTION_STOP_RETRY_DELAYS_MS = [0, 50, 150, 500, 1_000, 2_000, 5_000];
    const CONNECTION_STOP_MAX_ATTEMPTS = CONNECTION_STOP_RETRY_DELAYS_MS.length;
    const CONNECTION_STOP_ATTEMPT_TIMEOUT_MS = 1_000;
    const CONNECTION_STOP_DEADLINE_MS = 30_000;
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
        
        
        
        terminalMatchIds: new Set(),
        connection: null,
        

        standby: null,
        
        startTimes: null,
        starting: null,
        connectionTransition: null,
        connectionIntentPromise: null,
        connectionIntentGeneration: 0,
        intentionallyStoppedConnections: new WeakSet(),
        connectionStopPromises: new WeakMap(),
        lingeringConnections: new Set(),
        abandonedConnections: new WeakSet(),
        abandonedConnectionCount: 0,
        snapshot: null,
        events: [],
        error: "",
        transientFizzle: null,
        transientCelebration: null,
        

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
        

        attachWatchdogTimer: 0,
        attachWatchdogConnection: null,
        
        attachStallMatchId: "",
        attachStallCount: 0,
        finalNotifiedMatchId: "",
        


        originDownSinceMs: 0,
        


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
        
        pulseCatchUp: 0,
        projectedAtMs: -Infinity,
        
        eventsRender: null,
        retryTimer: 0,
        retryRepairsHubAffinity: false,
        
        retryWatchesAutomatic: false,
        



        connectionRetryAttempt: 0,
        connectionAttemptAtMs: 0,
        connectionAttemptDeadlineAtMs: 0,
        connectionAttemptGeneration: 0,
        

        handshakeConnection: null,
        handshakeDeadlineAtMs: 0,
        


        immediateAttemptAtMs: -Infinity,
        networkSignature: "",
        

        automaticReconnectRetries: 0,
        automaticReconnectAttemptAtMs: 0,
        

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
        heartbeatMatchId: "",
        heartbeatInFlight: false,
        heartbeatHubRejected: false,
        heartbeatFlightToken: null,
        
        heartbeatHubLegSinceMs: 0,
        
        heartbeatHold: null,
        appPingTimer: 0,
        appPingWatchdogTimer: 0,
        appPingInFlight: false,
        appPingFlightToken: null,
        appPingRttMs: null,
        

        measuredLinkRttMs: null,
        connectionQuality: "unknown",
        

        hubReplyWaits: new Set(),
        

        unansweredHubConnection: null,
        commandSequence: 0,
        pendingCommandAcks: new Map(),
        eventCursor: 0,
        




        hypeReconciliation: [],
        eventGap: false,
        eventGapAtMs: 0,
        restCarriedAtMs: 0,
        timeSyncRttMs: null,
        
        stopPreservesMatch: false,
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

    




    async function playCard(ctx, cardId, stageId, targetInstanceId = null, commandId = null) {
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
        const response = await sendCommand(
            ctx,
            matchId,
            "PlayCard",
            [matchId, {
                CommandId: request.command_id,
                CardId: normalizedCardId,
                StageId: normalizedStageId,
                TargetInstanceId: normalizedTargetInstanceId
            }],
            "play-card",
            request);
        if (response?.accepted && matchIntentIsCurrent(matchId) && !moduleState.snapshot?.is_final) renderServerUpdate(ctx);
        if (matchIntentIsCurrent(matchId) && !moduleState.snapshot?.is_final) {
            await ensureConnection(ctx, matchId);
        }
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
        const response = await sendCommand(
            ctx,
            matchId,
            "Emote",
            [matchId, { CommandId: commandId, EmoteId: String(emoteId) }],
            "emote",
            { command_id: commandId, emote_id: emoteId });
        if (response?.accepted
            && response.transport === "rest"
            && matchIntentIsCurrent(matchId)) {
            
            
            
            
            applyEmoteEnvelope(ctx, {
                matchId,
                commandId,
                emoteId,
                sender: "self",
                expiresUtcMs: readValue(response, "emoteExpiresUtcMs", "EmoteExpiresUtcMs", "emote_expires_utc_ms")
            });
        }
        if (matchIntentIsCurrent(matchId) && !moduleState.snapshot?.is_final) {
            await ensureConnection(ctx, matchId);
        }
    }

    function renderServerUpdate(ctx) {
        cancelEventsRender();
        moduleState.projectedAtMs = nowMs();
        ctx?.render?.();
    }

    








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

    

    function ensureConnection(ctx, matchId, { attemptDeadlineAtMs = 0 } = {}) {
        if (!matchId) return;
        if (!window.signalR) {
            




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
            

            startProjectionPulse(ctx, matchId);
            startMatchLifecycleWatch(ctx);
            moduleState.audioJoinSuppressionMatchId = matchId;
            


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
                moduleState.timeSyncRttMs = null;
                moduleState.appPingRttMs = null;
                moduleState.measuredLinkRttMs = null;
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
            const accessTokenFactory = async () => typeof ctx.accessToken === "function"
                ? await ctx.accessToken()
                : ctx.state.token || "";

            const hubOptions = {
                accessTokenFactory,
                transport: signalR.HttpTransportType.WebSockets,
                skipNegotiation: true
            };
            

            let openingDelayMs = CONNECTION_RETRY_DELAYS_MS[0];
            const reconnectPolicy = {
                nextRetryDelayInMilliseconds: retryContext => {
                    const retryCount = Math.max(0, Number(retryContext?.previousRetryCount) || 0);
                    const elapsedMs = Math.max(0, Number(retryContext?.elapsedMilliseconds) || 0);
                    if (elapsedMs >= CONNECTION_STOP_DEADLINE_MS) return null;
                    const reconnecting = connection.state === (window.signalR?.HubConnectionState?.Reconnecting || "Reconnecting")
                        && trackedConnectionIsCurrent(connection, generation, matchId);
                    
                    
                    const gapMs = reconnectDelayMs(retryCount);
                    const scheduledMs = reconnecting && retryCount > 0
                        ? Math.max(0, automaticReconnectAttemptStartMs() + gapMs - nowMs())
                        : gapMs;
                    const delayMs = Math.max(rateLimitCooldownMs(), scheduledMs);
                    
                    
                    
                    if (retryCount > 0 && elapsedMs + delayMs > CONNECTION_STOP_DEADLINE_MS) return null;
                    if (retryCount === 0) openingDelayMs = delayMs;
                    
                    
                    if (reconnecting) {
                        moduleState.automaticReconnectRetries = retryCount + 1;
                        moduleState.automaticReconnectAttemptAtMs = nowMs() + delayMs;
                    }
                    return delayMs;
                }
            };
            

            const standby = takeStandby(reconnectPolicy);
            const connection = standby ? standby.connection : buildMatchConnection(hubOptions, reconnectPolicy);
            if (!connectionIntentIsCurrent(generation, matchId)) {
                void stopSupersededConnection(connection);
                return;
            }
            moduleState.connection = connection;
            

            armAttachWatchdog(ctx, connection, matchId);

            const current = () => trackedConnectionIsCurrent(connection, generation, matchId);
            const liveAudioProjection = () => canSonifyLiveProjection(matchId);
            connection.on("Snapshot", snapshot => {
                if (!current()) return;
                const sonify = liveAudioProjection();
                applySnapshot(ctx, snapshot, false, { sonify });
            });
            connection.on("Resume", resume => {
                if (!current()) return;
                applyResume(ctx, resume, matchId);
            });
            connection.on("Events", events => {
                if (!current()) return;
                applyEvents(ctx, events, { render: false });
                renderEventsNextFrame(ctx);
            });
            connection.on("CommandAccepted", receipt => {
                if (!current()) return;
                const commandId = String(readValue(receipt, "commandId", "CommandId", "command_id") || "");
                settlePendingCommandAck(commandId, { accepted: true, transport: "signalr", receipt });
                moduleState.error = "";
                renderServerUpdate(ctx);
            });
            connection.on("CommandRejected", error => {
                if (!current()) return;
                const errorCode = readValue(error, "code", "Code") || "rivals.ui.error_generic";
                
                
                
                if (moduleState.heartbeatInFlight) moduleState.heartbeatHubRejected = true;
                
                
                if (moduleState.joinFlightToken) moduleState.joinHubRejected = true;
                const commandId = String(readValue(error, "commandId", "CommandId", "command_id") || "");
                const routeRepairRequired = isHubRouteRepairCode(errorCode);
                if (routeRepairRequired) {
                    
                    
                    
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
                applyEmoteEnvelope(ctx, envelope);
            });
            connection.on("MatchEnded", snapshot => {
                if (!current()) return;
                const sonify = liveAudioProjection();
                applySnapshot(ctx, snapshot, true, { sonify });
            });
            connection.on("TerminalResult", delivery => {
                if (!current()) return;
                applyTerminalSocialEnvelopes(delivery, ctx);
                Promise.resolve(ctx.onTerminalResult?.(delivery)).catch(() => {});
            });
            connection.on("AssetReadinessChanged", readiness => {
                if (!current()) return;
                moduleState.awaitingAssetReady = true;
                moduleState.matchReady = false;
                ctx?.onAssetReadinessChanged?.(readiness);
                renderServerUpdate(ctx);
            });
            connection.on("MatchReady", readiness => {
                if (!current()) return;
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
                if (!current()) return;
                clearAssetDeadlineRefresh();
                moduleState.awaitingAssetReady = false;
                moduleState.matchReady = false;
                void stopConnection();
                ctx?.onMatchStartCancelled?.(cancellation);
            });
            connection.onreconnecting(() => {
                if (!current() || matchIsOver(matchId)) return;
                beginReconnectEpisode(matchId, ctx);
                noteAutomaticOpen(openingDelayMs);
            });
            connection.onreconnected(async () => {
                if (!current()) return;
                

                handAutomaticReconnectToLadder();
                beginReconnectEpisode(matchId, ctx);
                





                moduleState.lastJoinMatchId = "";
                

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
                    
                    
                    
                    scheduleConnectionRetry(ctx, matchId, isHubRouteRepairCode(errorCode));
                    exposeReconnectEpisodeIfDue(matchId, ctx);
                } finally {
                    endHandshake(connection);
                }
                if (!current()) return;
                renderServerUpdate(ctx);
            });
            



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
                    beginHandshake(connection, matchId);
                    startPulse(ctx, connection, matchId);
                    

                    if (standby?.syncedRttMs != null) moduleState.timeSyncRttMs = standby.syncedRttMs;
                    const clockSync = standby?.syncedRttMs != null ? null : syncTime(connection, matchId);
                    if (clockSync && !clockSyncMayOverlapRejoin()) await clockSync;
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
                    }
                } catch (error) {
                    endHandshake(connection);
                    if (!current() || moduleState.snapshot?.is_final) {
                        await stopSupersededConnection(connection);
                        return;
                    }
                    
                    settleConnectionAttempt(attemptDeadlineAtMs, { failed: true });
                    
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
                    
                    
                    
                    moduleState.error = errorCode === "rivals.match.connection_limit"
                        ? errorCode
                        : restCarriesAuthority() ? moduleState.error : "rivals.ui.connection_retry";
                    scheduleConnectionRetry(ctx, matchId, isHubRouteRepairCode(errorCode));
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

    




    function eventCursorParam() {
        const cursor = Number(moduleState.eventCursor);
        return Number.isFinite(cursor) && cursor > 0 ? Math.floor(cursor) : 0;
    }

    async function sendRestCommand(ctx, matchId, command, body) {
        if (!commandMatchHeld(matchId) || moduleState.snapshot?.is_final) return null;
        if (!ctx.api) {
            moduleState.error = "rivals.ui.connection_retry";
            renderServerUpdate(ctx);
            return null;
        }

        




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
            





            if (moduleState.matchId !== String(matchId) || moduleState.snapshot?.is_final || matchIsOver(matchId)) return null;
            if (response && typeof response === "object") response.transport = "rest";
            if (matchIntentIsCurrent(matchId)) applyCommandResponse(ctx, response, matchId);
            return response;
        } catch (error) {
            if (!matchIntentIsCurrent(matchId) || moduleState.snapshot?.is_final) return null;
            

            if (inFlight?.rejoined) return { accepted: null, transport: "rest", rejoined: true };
            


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
            

            if (errorCode === "rivals.match.event_cursor_invalid" || errorCode === "event_cursor_invalid") {
                resetContinuityGeneration();
            }
            moduleState.error = isConnectionUnavailableCode(errorCode) || retryable
                ? "rivals.ui.connection_retry"
                : errorCode;
            if (isHubRouteRepairCode(errorCode)) requestHubAffinityRepair(ctx, matchId);
            else if (isTerminalMatchCode(errorCode)) {
                recordTerminalConnectionFailure(ctx, matchId, errorCode);
                return null;
            }
            
            
            
            else if (retryable) scheduleConnectionRetry(ctx, matchId);
            renderServerUpdate(ctx);
            return null;
        } finally {
            if (inFlight) moduleState.restCommandAborts.delete(inFlight);
        }
    }

    

    function releaseRestCommandsToSocket() {
        for (const inFlight of [...moduleState.restCommandAborts]) {
            moduleState.restCommandAborts.delete(inFlight);
            inFlight.rejoined = true;
            try { inFlight.controller.abort(); } catch { }
        }
    }

    function applyCommandResponse(ctx, response, expectedMatchId = moduleState.matchId) {
        if (!response || !matchIntentIsCurrent(expectedMatchId)) return;
        if (Array.isArray(response.events)) {
            







            const appliedEvents = applyEvents(ctx, response.events, { render: false, present: false });
            if (appliedEvents.length > 0) {
                captureTransientPresentation(ctx, appliedEvents, {
                    authoritativeTimeMs: normalizeSnapshot(response.snapshot)?.time_ms ?? null
                });
            }
        }
        if (response.snapshot) {
            applySnapshot(ctx, response.snapshot, Boolean(response.match_ended), { render: false });
        }
        const responseError = response.error_key || "rivals.ui.error_generic";
        moduleState.error = response.accepted
            ? ""
            : isConnectionUnavailableCode(responseError) ? "rivals.ui.connection_retry" : responseError;
        if (response.accepted === false && !isConnectionUnavailableCode(responseError)) {
            const energyRejected = /(?:energy.*insufficient|insufficient.*energy|not[_-]?enough[_-]?energy)/i.test(String(responseError));
            const commandId = String(response.command_id || response.commandId || "");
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

    















    function matchIsOver(matchId = moduleState.matchId) {
        return Boolean(moduleState.snapshot?.is_final)
            || (Boolean(matchId) && moduleState.terminalMatchIds.has(String(matchId)));
    }

    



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

    







    function standDownEndedMatch(matchId) {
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
        
        moduleState.hubReplyWaits.clear();
        moduleState.unansweredHubConnection = null;
        moduleState.connection = null;
        moduleState.starting = null;
        
        clearAttachWatchdog();
        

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
            clearTransientPresentation();
            moduleState.lastJoinMatchId = "";
            moduleState.finalNotifiedMatchId = "";
            moduleState.eventCursor = 0;
            moduleState.hypeReconciliation = [];
            moduleState.eventGap = false;
            moduleState.eventGapAtMs = 0;
            moduleState.restCarriedAtMs = 0;
            moduleState.timeSyncRttMs = null;
            moduleState.appPingRttMs = null;
            moduleState.measuredLinkRttMs = null;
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
        


        stopAppPing();
        if (!preserveMatch) stopProjectionPulse();
        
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
        

        moduleState.stopPreservesMatch = preserveMatch === true
            && (moduleState.desiredMatchId !== "" || moduleState.stopPreservesMatch === true);
        if (moduleState.desiredMatchId === "" && moduleState.connectionIntentPromise) {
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
        transition.then(() => {
            if (moduleState.connectionIntentPromise === transition) moduleState.connectionIntentPromise = null;
        }, () => {
            if (moduleState.connectionIntentPromise === transition) moduleState.connectionIntentPromise = null;
        });
        return transition;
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
        })();
        moduleState.joinInFlight = flight;
        
        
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

    










    function assetPollIsWanted(expectedMatchId) {
        return matchIntentIsCurrent(expectedMatchId)
            && !moduleState.matchReady
            && moduleState.snapshot?.is_final !== true;
    }

    function clearAssetDeadlineRefresh() {
        if (moduleState.assetDeadlineTimer) window.clearTimeout(moduleState.assetDeadlineTimer);
        moduleState.assetDeadlineTimer = 0;
    }

    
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

    

    function prestartAttachTimeoutMs(matchId) {
        const stalls = moduleState.attachStallMatchId === String(matchId || "") ? moduleState.attachStallCount : 0;
        return Math.min(PRESTART_ATTACH_TIMEOUT_MAX_MS, PRESTART_ATTACH_TIMEOUT_MS * 2 ** Math.min(stalls, 8));
    }

    




    function armAttachWatchdog(ctx, connection, matchId) {
        if (!connection || !matchId || matchWentLive(matchId)) return;
        if (moduleState.attachWatchdogConnection === connection && moduleState.attachWatchdogTimer) return;
        clearAttachWatchdog();
        moduleState.attachWatchdogConnection = connection;
        moduleState.attachWatchdogTimer = window.setTimeout(() => {
            moduleState.attachWatchdogTimer = 0;
            if (moduleState.attachWatchdogConnection !== connection) return;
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
            replaceStalledAttachment(ctx || moduleState.renderContext, matchId);
        }, prestartAttachTimeoutMs(matchId));
    }

    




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

    async function refreshAuthoritativeAssetState(connection, ctx, expectedMatchId) {
        if (!assetPollIsWanted(expectedMatchId)) return false;
        const payload = await ctx?.api?.("/rivals/matches/current", { cache: "no-store" });
        if (!assetPollIsWanted(expectedMatchId)) return false;
        



        if (!payload || typeof payload !== "object") return false;
        const current = payload?.match ?? payload?.data?.match ?? null;
        const currentId = String(current?.match_id || current?.id || "");
        if (!current || current.active === false || currentId !== String(expectedMatchId)) {
            clearAssetDeadlineRefresh();
            moduleState.awaitingAssetReady = false;
            moduleState.matchReady = false;
            if (matchWentLive(expectedMatchId)) {
                



                void Promise.resolve(ctx?.onMatchUnavailable?.(expectedMatchId)).catch(() => { });
                return true;
            }
            ctx?.onMatchStartCancelled?.(prestartCancellationReport(payload, expectedMatchId));
            void stopConnection();
            return true;
        }
        const status = String(readValue(current,
            "asset_readiness_status", "assetReadinessStatus", "AssetReadinessStatus") || "").toLowerCase();
        if (status === "ready") {
            clearAssetDeadlineRefresh();
            moduleState.awaitingAssetReady = false;
            moduleState.matchReady = true;
            ctx?.onMatchReady?.(current);
            



            const live = moduleState.connection;
            if (live) await joinCurrentMatch(live, expectedMatchId);
            return true;
        }
        ctx?.onAssetReadinessChanged?.(current);
        renderServerUpdate(ctx);
        return false;
    }

    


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
            
            
            
            
            scheduleAssetDeadlineRefresh(
                connection,
                ctx,
                expectedMatchId,
                ASSET_READY_POLL_INTERVAL_MS);
        }, Math.max(0, Math.min(requestedDelayMs, remainingMs - 50)));
    }

    













    function liveRejoinSkipsReadiness(matchId) {
        return matchWentLive(matchId) && moduleState.assetReceiptMatchId === String(matchId || "");
    }

    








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

    async function stageOrJoinCurrentMatch(connection, ctx, expectedMatchId) {
        if (liveRejoinSkipsReadiness(expectedMatchId)) {
            
            clearAssetDeadlineRefresh();
            moduleState.awaitingAssetReady = false;
            moduleState.matchReady = true;
            await joinCurrentMatch(connection, expectedMatchId);
            return;
        }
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
        moduleState.awaitingAssetReady = true;
        renderServerUpdate(ctx);
        const readiness = await connection.invoke("AssetReady", expectedMatchId, {
            assetBundleHash: bundleHash,
            assetVisualRevision: expectedVisualRevision,
            assetAudioRevision: expectedAudioRevision,
            
            
            
            
            
            
            
            assetObservedVisualRevision: actualVisualRevision,
            assetObservedAudioRevision: actualAudioRevision
        }).catch(error => {
            




            if (moduleState.connection === connection) moduleState.awaitingAssetReady = false;
            clearAttachWatchdog(connection);
            throw error;
        });
        


        if (!(moduleState.joinFlightToken && moduleState.joinInFlightConnection === connection)) clearAttachWatchdog(connection);
        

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

    



    function noteStartStep(matchId, step) {
        const times = moduleState.startTimes;
        if (!times || times.matchId !== String(matchId || "") || times[step] !== null) return;
        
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
            moduleState.timeSyncRttMs = Math.max(0, endedAtClientMs - startedAtClientMs);
            









            observeServerTime(serverUnixMs, endedAtClientMs);
        } catch (error) {
            

            if (isRateLimitRefusal(error)) noteRateLimited(error);
        }
    }

    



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

    






    function startMatchLifecycleWatch(ctx) {
        stopMatchLifecycleWatch();
        const resumed = () => {
            const matchId = moduleState.matchId;
            if (!matchIntentIsCurrent(matchId) || matchIsOver(matchId)) return;
            if (typeof document !== "undefined" && document.visibilityState === "hidden") {
                
                moduleState.lastLifecycleResumeAtMs = -Infinity;
                return;
            }
            
            const resumedAtMs = nowMs();
            if (resumedAtMs - moduleState.lastLifecycleResumeAtMs < LIFECYCLE_RESUME_COALESCE_MS) return;
            moduleState.lastLifecycleResumeAtMs = resumedAtMs;
            
            
            
            
            
            
            
            if (!isConnectionConnected(moduleState.connection)) {
                beginReconnectEpisode(matchId, ctx);
                reconnectNow(ctx);
            }
            
            void sendHeartbeat(ctx, { supersedeInFlight: true });
        };
        



        const online = () => { reconnectNow(ctx); };
        
        
        
        const doc = typeof document === "undefined" ? null : document;
        const win = typeof window === "undefined" ? null : window;
        const networkInformation = win?.navigator?.connection || null;
        moduleState.networkSignature = networkSignature(networkInformation);
        const networkChanged = () => {
            const signature = networkSignature(networkInformation);
            if (signature === moduleState.networkSignature) return;
            moduleState.networkSignature = signature;
            reconnectNow(ctx);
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
    }

    function stopMatchLifecycleWatch() {
        for (const [name, handler, target] of moduleState.lifecycleHandlers || [])
            target?.removeEventListener?.(name, handler);
        moduleState.lifecycleHandlers = null;
    }

    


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

    
    function answeringConnection(connection) {
        return isConnectionConnected(connection) && moduleState.unansweredHubConnection !== connection;
    }

    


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

    

    function hubReplyOverdue(connection) {
        const boundMs = commandHubReplyMs();
        const atMs = nowMs();
        for (const wait of moduleState.hubReplyWaits) {
            if (wait.connection === connection && atMs - wait.atMs >= boundMs) return true;
        }
        return false;
    }

    


    function hubReplyWithin(invocation, acknowledgement, boundMs) {
        return new Promise((resolve, reject) => {
            const timer = window.setTimeout(() => resolve("late"), boundMs);
            invocation.then(
                () => { window.clearTimeout(timer); resolve("invoked"); },
                error => { window.clearTimeout(timer); reject(error); });
            acknowledgement.promise.then(() => { window.clearTimeout(timer); resolve("answered"); });
        });
    }

    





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

    















    










    function startProjectionPulse(ctx, expectedMatchId = moduleState.matchId) {
        const normalized = String(expectedMatchId || "");
        if (!normalized) return;
        if (moduleState.pulseTimer && moduleState.pulseMatchId === normalized) return;
        stopProjectionPulse();
        moduleState.pulseMatchId = normalized;
        const beat = () => {
            if (!matchIntentIsCurrent(normalized)) return;
            
            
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

    

    function updateConnectionQuality(ctx, quality, rttMs) {
        moduleState.connectionQuality = quality;
        moduleState.appPingRttMs = Number.isFinite(rttMs) ? Math.max(0, rttMs) : null;
        if (Number.isFinite(rttMs)) moduleState.measuredLinkRttMs = moduleState.appPingRttMs;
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
            

            if (isRateLimitRefusal(error)) noteRateLimited(error);
        } finally {
            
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
        

        if (rateLimitCooldownMs() > 0) return;
        if (moduleState.heartbeatInFlight) {
            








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
        
        
        
        
        const flightIsCurrent = () => moduleState.heartbeatFlightToken === flightToken
            && matchIntentIsCurrent(expectedMatchId);
        const hubFlightIsCurrent = () => flightIsCurrent()
            && moduleState.connectionIntentGeneration === flightToken.intentGeneration;
        try {
            const connection = moduleState.connection;
            
            if (answeringConnection(connection)) {
                try {
                    moduleState.heartbeatHubRejected = false;
                    flightToken.hubConnection = connection;
                    moduleState.heartbeatHubLegSinceMs = nowMs();
                    







                    const invocation = connection.invoke("Heartbeat", expectedMatchId);
                    const replyWait = awaitHubReply(ctx, connection, expectedMatchId);
                    invocation.then(() => hubReplyArrived(replyWait), () => hubReplyArrived(replyWait));
                    const reply = supersedeInFlight
                        ? await hubReplyWithin(invocation, { promise: new Promise(() => { }) }, commandHubReplyMs())
                        : await invocation.then(() => "invoked");
                    if (moduleState.heartbeatFlightToken === flightToken) moduleState.heartbeatHubLegSinceMs = 0;
                    if (reply === "invoked" && (!hubFlightIsCurrent() || moduleState.snapshot?.is_final)) return;
                    
                    
                    
                    
                    
                    
                    if (reply === "invoked" && !moduleState.heartbeatHubRejected) return;
                } catch (error) {
                    if (moduleState.heartbeatFlightToken === flightToken) moduleState.heartbeatHubLegSinceMs = 0;
                    

                    if (isRateLimitRefusal(error)) {
                        noteRateLimited(error);
                        return;
                    }
                }
            }
            if (!flightIsCurrent() || moduleState.snapshot?.is_final) return;
            if (!ctx.api) return;
            const resume = await ctx.api(
                `/rivals/matches/${encodeURIComponent(expectedMatchId)}/heartbeat`
                    + `?afterEventSequence=${eventCursorParam()}`, {
                    method: "POST"
                });
            if (flightIsCurrent() && !moduleState.snapshot?.is_final) applyResume(ctx, resume, expectedMatchId);
        } catch (error) {
            if (isRateLimitRefusal(error)) noteRateLimited(error);
            if (flightIsCurrent() && !moduleState.snapshot?.is_final) {
                





                if (error?.accountSessionEnded === true) {
                    void Promise.resolve(ctx?.onMatchUnavailable?.(expectedMatchId)).catch(() => { });
                    return;
                }
                const errorCode = connectionErrorCode(error);
                if (errorCode === "rivals.match.event_cursor_invalid" || errorCode === "event_cursor_invalid") {
                    resetContinuityGeneration();
                }
                const routeRepairRequired = isHubRouteRepairCode(errorCode);
                const socketLost = !isConnectionConnected(moduleState.connection);
                if (socketLost) noteServerRefusal(error);
                


                if (socketLost && originDownStatus(error) && !moduleState.originDownSinceMs
                    && standsStillForServer(moduleState.snapshot)) {
                    moduleState.originDownSinceMs = nowMs();
                }
                if (routeRepairRequired || socketLost) {
                    beginReconnectEpisode(expectedMatchId, ctx);
                }
                if (routeRepairRequired) requestHubAffinityRepair(ctx, expectedMatchId);
                else if (isTerminalMatchCode(errorCode)) {
                    recordTerminalConnectionFailure(ctx, expectedMatchId, errorCode);
                } else if (socketLost && isRetryableTransportFailure(error, errorCode)) {
                    
                    
                    
                    scheduleConnectionRetry(ctx, expectedMatchId);
                }
            }
        } finally {
            if (moduleState.heartbeatFlightToken === flightToken) {
                moduleState.heartbeatInFlight = false;
                moduleState.heartbeatFlightToken = null;
                moduleState.heartbeatHubLegSinceMs = 0;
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
        















        if (snapshotApplied && matchIntentIsCurrent(expectedMatchId) && !moduleState.snapshot?.is_final) {
            captureTransientPresentation(ctx, appliedEvents, {
                authoritativeTimeMs: moduleState.snapshot?.time_ms
            });
        }
        renderServerUpdate(ctx);
    }

    function applyEvents(ctx, events, { eventWindow = null, render = true, present = true, sonify = true } = {}) {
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
            moduleState.events = moduleState.events.concat(normalized).slice(-18);
            if (present) {
                captureTransientPresentation(ctx, normalized);
            }
            if (sonify) sonifyFilteredEvents(ctx, normalized);
        }
        





        if (!detectedGap && windowThrough != null && windowThrough <= moduleState.eventCursor) clearEventGap();
        else if (!detectedGap && advanced && windowThrough == null) clearEventGap();
        if (!moduleState.eventGap) moduleState.error = "";
        if (render) renderServerUpdate(ctx);
        return normalized;
    }

    





    function captureTransientPresentation(ctx, events, { authoritativeTimeMs = null } = {}) {
        const now = presentationClock.now();
        


        const recovering = authoritativeTimeMs != null && Number.isFinite(Number(authoritativeTimeMs));
        for (const event of events) {
            const ageMs = recovering ? Number(authoritativeTimeMs) - Number(event.time_ms) : 0;
            if (recovering && !(ageMs >= 0 && ageMs < V2_TRANSIENT_MS)) continue;
            const receivedAt = now - ageMs;
            recordTraitEvent(event, receivedAt);
            if (event.type === "trick_fizzled" && V2_VISIBLE_FIZZLES.has(event.detail)) {
                const fizzleId = event.event_id || `fizzle:${event.sequence}`;
                if (moduleState.transientFizzle?.id === fizzleId) continue;
                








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
                moduleState.transientCelebration = {
                    id: event.event_id || `stage-won:${event.sequence}`,
                    seat: event.seat,
                    stageId: normalizeCommandStageId(event.stage_id),
                    expiresAt: receivedAt + (moduleState.celebrationMs > 0 ? moduleState.celebrationMs : V2_TRANSIENT_MS)
                };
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
                appendTransientEffect(event, "bow-out", effectStageId, receivedAt, 850);
            } else if (event.type === "finale_resolved" && effectStageId != null) {
                appendTransientEffect(event, "finale", effectStageId, receivedAt, 1_100);
            } else if (event.type === "finale_skipped_frozen" && effectStageId != null) {
                




                appendTransientEffect(event, "finale-denied", effectStageId, receivedAt, 1_100);
            } else if (event.type === "act_encored" && effectStageId != null) {
                




                appendImpactEffect(event, "encore", effectStageId, event.seat, receivedAt);
            } else if (event.type === "act_cut" && effectStageId != null && !isContinuousZoneCut(event)) {
                



                const victim = moduleState.snapshot?.acts?.find(act => act.instance_id === event.instance_id);
                if (victim?.seat) appendImpactEffect(event, "cut", effectStageId, victim.seat, receivedAt);
            } else if (event.type === "crowd_pop_resolved" && effectStageId != null && event.seat) {
                



















                const cast = (moduleState.snapshot?.pending_tricks || []).find(trick =>
                    trick.card_id === event.card_id
                    && trick.seat === event.seat
                    && normalizeCommandStageId(trick.stage_id) === effectStageId);
                appendPopEffect(event, effectStageId, event.seat, receivedAt, cast?.level);
            }
        }
        if (recovering) {
            

            moduleState.transientEffects = moduleState.transientEffects.filter(effect => effect.expiresAt > now);
        }
        scheduleTransientExpiry(ctx);
    }

    




    function isContinuousZoneCut(event) {
        return String(event?.detail || "").startsWith("kind=continuous_zone;");
    }

    














    function appendImpactEffect(event, kind, stageId, seat, receivedAt) {
        const bucketMs = Math.floor(Number(event.time_ms || 0) / V2_CUT_COALESCE_MS) * V2_CUT_COALESCE_MS;
        const id = `${kind}:${bucketMs}:${stageId}`;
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
            .slice(-12);
    }

    




    function appendPopEffect(event, stageId, seat, receivedAt, level) {
        const bucketMs = Math.floor(Number(event.time_ms || 0) / V2_CUT_COALESCE_MS) * V2_CUT_COALESCE_MS;
        const id = `pop:${bucketMs}:${stageId}:${seat}`;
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
            .slice(-12);
    }

    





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
            .slice(-12);
    }

    function scheduleTransientExpiry(ctx) {
        if (moduleState.transientTimer) window.clearTimeout(moduleState.transientTimer);
        const expiries = [
            moduleState.transientFizzle?.expiresAt,
            moduleState.transientCelebration?.expiresAt,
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
            if (moduleState.transientFizzle?.expiresAt <= now) moduleState.transientFizzle = null;
            if (moduleState.transientCelebration?.expiresAt <= now) moduleState.transientCelebration = null;
            moduleState.transientEffects = moduleState.transientEffects.filter(effect => effect.expiresAt > now);
            renderServerUpdate(ctx);
            scheduleTransientExpiry(ctx);
        }, Math.max(0, Math.min(...expiries) - presentationClock.now()) + 16);
    }

    function clearTransientPresentation() {
        if (moduleState.transientTimer) window.clearTimeout(moduleState.transientTimer);
        moduleState.transientTimer = 0;
        moduleState.transientFizzle = null;
        moduleState.transientCelebration = null;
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
        








        window.HypeRivalsAudio?.trigger(sender === "self" ? "social.taunt.sent" : "social.taunt.received",
            { eventId: event.event_id, emoteId });
        try { ctx?.onEmote?.(event); } catch (_) {}
        renderServerUpdate(ctx);
        return true;
    }

    function applySnapshot(ctx, rawSnapshot, ended = false, { render = true, sonify = true } = {}) {
        const snapshot = normalizeSnapshot(rawSnapshot);
        if (!snapshot) return false;
        if (snapshot.is_v2 && !matchIntentIsCurrent(snapshot.match_id)) return false;
        const priorSequence = integerValue(moduleState.snapshot?.last_event_sequence, -1);
        const priorTimeMs = integerValue(moduleState.snapshot?.time_ms, -1);
        if (snapshot.is_v2 && snapshot.last_event_sequence < priorSequence) return false;
        if (snapshot.is_v2
            && snapshot.last_event_sequence === priorSequence
            && snapshot.time_ms < priorTimeMs) return false;

        snapshot.client_received_ms = nowMs();
        snapshot.client_received_unix_ms = Date.now();
        moduleState.originDownSinceMs = 0;
        moduleState.serverRefusedSinceMs = 0;
        
        
        moduleState.restCarriedAtMs = answeringConnection(moduleState.connection) ? 0 : nowMs();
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
        




        if (!moduleState.eventGap) resetConnectionRetry();
        if ((restOnlyRecovery || !liveStreamReaches(snapshot.match_id))
            && !snapshot.is_final && matchIntentIsCurrent(snapshot.match_id)) {
            
            
            
            
            
            
            scheduleConnectionRetry(ctx, snapshot.match_id);
        }
        if (snapshot.is_v2 && snapshot.is_final) clearEventGap();
        else if (snapshot.is_v2 && snapshot.last_event_sequence > moduleState.eventCursor) {
            







            if (eventGapIsUnbridgeable()) {
                moduleState.eventCursor = snapshot.last_event_sequence;
                clearEventGap();
            } else markEventGap(ctx);
        }
        else if (snapshot.is_v2) clearEventGap();
        if (!moduleState.eventGap) moduleState.error = "";
        moduleState.reconnecting = moduleState.reconnectEpisodeActive
            && moduleState.reconnectVisibilityExposed;
        
        if (!REPLAY) {
        window.HypeRivalsAudio?.handleMatchSnapshot(moduleState.snapshot, {
            sonify,
            phaseCurve: moduleState.phaseCurve
        });
        reportAudioRevisionOnceLaunched();
        






        if (ended || snapshot.is_final) window.HypeRivalsAudio?.handleMatchEnd(moduleState.snapshot);
        }
        notifyMatchEnded(ctx);
        if (render) renderServerUpdate(ctx);
        if (snapshot.is_final) {
            stopMatchHeartbeat();
            void stopConnection({ preserveMatch: true });
        }
        return true;
    }

    





    function markEventGap(ctx) {
        if (REPLAY) return;
        const quiet = isConnectionConnected(moduleState.connection);
        if (moduleState.eventGap) {
            



            if (!moduleState.retryTimer) scheduleConnectionRetry(ctx, moduleState.matchId, false, { quiet });
            return;
        }
        moduleState.eventGap = true;
        moduleState.eventGapAtMs = nowMs();
        moduleState.error = "rivals.ui.connection_retry";
        scheduleConnectionRetry(ctx, moduleState.matchId, false, { quiet });
    }

    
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
            server_pause: normalizeServerPause(readValue(hosted, "paused", "Paused", "server_pause"))
        };
    }

    


    function normalizeServerPause(pause) {
        if (!pause || typeof pause !== "object") return null;
        const resumeInMs = readValue(pause, "resumeInMs", "ResumeInMs", "resume_in_ms");
        return {
            resume_in_ms: resumeInMs == null ? null : Math.max(0, integerValue(resumeInMs, 0)),
            down_ms: Math.max(0, integerValue(readValue(pause, "downMs", "DownMs", "down_ms"), 0))
        };
    }

    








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
    
    function noteServerRefusal(error) {
        if (error?.appAnswered !== true || Number(error?.status ?? error?.httpStatus) !== 503) return;
        if (!moduleState.serverRefusedSinceMs) moduleState.serverRefusedSinceMs = nowMs();
    }

    



    function standsStillForServer(snapshot) {
        return !snapshot?.coach_overlay?.beat;
    }

    

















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
        


        const crowd = integerValue(snapshot.crowd_milli_hype, 0);
        if (!(crowd > 0)) return snapshot;
        let touched = false;
        const stages = snapshot.stages.map(stage => {
            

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

    function projectSnapshot(snapshot) {
        if (!snapshot || snapshot.is_final || snapshot.client_received_ms == null) return snapshot;
        

        const reconciled = applyHypeReconciliation(snapshot);
        

        if (reconciled.coach_overlay?.held === true) return reconciled;
        




        if (moduleState.originDownSinceMs > 0) {
            return reconciled.server_pause?.resume_in_ms != null
                ? { ...reconciled, server_pause: { ...reconciled.server_pause, resume_in_ms: null } }
                : reconciled;
        }
        const pause = reconciled.server_pause;
        if (pause) {
            if (pause.resume_in_ms == null) return reconciled;
            const runMs = Math.floor(currentServerUnixMs()
                - ((snapshot.server_unix_ms ?? currentServerUnixMs()) + pause.resume_in_ms));
            if (runMs < 0) return { ...reconciled, server_pause: { ...pause, resume_in_ms: -runMs } };
            const running = { ...reconciled, server_pause: null };
            return runMs < 25 ? running : projectV2Snapshot(running, runMs);
        }
        const delta = Math.max(0, Math.floor(currentServerUnixMs() - snapshotStatedAtUnixMs(snapshot)));
        if (delta < 25) return reconciled;
        return projectV2Snapshot(reconciled, delta);
    }

    





    function snapshotStatedAtUnixMs(snapshot) {
        const readAt = snapshot.server_unix_ms ?? currentServerUnixMs();
        const statedAt = Number(snapshot.match_time_at_unix_ms);
        return Number.isFinite(statedAt) && snapshot.match_time_at_unix_ms != null
            ? Math.min(readAt, statedAt)
            : readAt;
    }

    




    function regulationEndMs(snapshot) {
        const zero = Number(snapshot?.coach_overlay?.clock_zero_ms);
        return Number.isSafeInteger(zero) && zero > 0
            ? Math.min(snapshot.overtime_end_ms, zero + snapshot.regulation_ms)
            : snapshot.regulation_ms;
    }

    function projectV2Snapshot(snapshot, delta) {
        


        const horizonMs = snapshot.coach_overlay?.hold_horizon_ms;
        const regulationEnd = regulationEndMs(snapshot);
        const projectionEndMs = Math.min(
            snapshot.overtime ? snapshot.overtime_end_ms : regulationEnd,
            Number.isSafeInteger(horizonMs) ? Math.max(snapshot.time_ms, horizonMs) : Infinity);
        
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
            





            meter_projection_end_ms: meterProjectionEndMs,
            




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
        moduleState.timeSyncRttMs = null;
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
            step_id: coach.step_id || coach.stepId || coach.StepId || "",
            lesson: coach.lesson ?? coach.Lesson ?? 0,
            title_key: coach.title_key || coach.titleKey || coach.TitleKey || "",
            body_key: coach.body_key || coach.bodyKey || coach.BodyKey || "",
            prompt_key: coach.prompt_key || coach.promptKey || coach.PromptKey || "",
            suggested_card_id: normalizeCardId(
                coach.suggested_card_id ?? coach.suggestedCardId ?? coach.SuggestedCardId),
            suggested_stage_id: coach.suggested_stage_id ?? coach.suggestedStageId ?? coach.SuggestedStageId ?? null,
            suggested_target_instance_id: coach.suggested_target_instance_id ?? coach.suggestedTargetInstanceId ?? coach.SuggestedTargetInstanceId ?? null,
            

            avoid_stage_id: coach.avoid_stage_id ?? coach.avoidStageId ?? coach.AvoidStageId ?? null,
            





            beat: coach.beat || coach.Beat || "",
            held: Boolean(coach.held ?? coach.Held),
            clock_running: Boolean(coach.clock_running ?? coach.clockRunning ?? coach.ClockRunning ?? true),
            clock_zero_ms: Number(coach.clock_zero_ms ?? coach.clockZeroMs ?? coach.ClockZeroMs ?? 0) || 0,
            energy_running: Boolean(coach.energy_running ?? coach.energyRunning ?? coach.EnergyRunning ?? true),
            locked_stage_id: coach.locked_stage_id ?? coach.lockedStageId ?? coach.LockedStageId ?? null,
            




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
            



            level: Math.max(0, integerValue(readValue(event, "level", "Level"), 0)),
            detail,
            command_id: commandId,
            data
        };
    }

    function sonifyFilteredEvents(ctx, events) {
        const selfSeat = moduleState.snapshot?.self?.seat || "";
        if (!selfSeat
            || moduleState.audioJoinSuppressionMatchId === moduleState.matchId
            || moduleState.reconnectEpisodeActive) return;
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

    

    function waitOutRateLimit() {
        const waitMs = Math.min(rateLimitCooldownMs(), RATE_LIMIT_BACKOFF_MAX_MS + RATE_LIMIT_JITTER_MS);
        return waitMs > 0 ? new Promise(resolve => window.setTimeout(resolve, waitMs)) : Promise.resolve();
    }

    



    function connectionAttachedTo(matchId) {
        
        return answeringConnection(moduleState.connection)
            && moduleState.lastJoinMatchId === String(matchId || "")
            && !moduleState.eventGap
            && !moduleState.reconnectEpisodeActive;
    }

    








    function liveStreamReaches(matchId) {
        const connection = moduleState.connection;
        
        if (!answeringConnection(connection)) return false;
        const normalized = String(matchId || "");
        return moduleState.lastJoinMatchId === normalized
            || moduleState.awaitingAssetReady
            || (Boolean(moduleState.joinFlightToken)
                && moduleState.joinInFlightConnection === connection
                && moduleState.joinInFlightMatchId === normalized);
    }

    

    function matchWentLive(matchId) {
        return Boolean(matchId) && String(moduleState.snapshot?.match_id || "") === String(matchId);
    }

    



    const TERMINAL_MATCH_CODES = Object.freeze([
        "rivals.match.player_not_participant",
        "rivals.match.id_required",
        "rivals.match.mode_invalid"
    ]);

    function isTerminalMatchCode(code) {
        return TERMINAL_MATCH_CODES.includes(String(code || ""));
    }

    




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
        


        if (isConnectionUnavailableCode(normalized) || isRateLimitCode(normalized)) return false;
        moduleState.initialJoinFailureCount += 1;
        const terminal = Boolean(normalized)
            || moduleState.initialJoinFailureCount >= INITIAL_JOIN_FAILURE_LIMIT;
        if (!terminal) return false;
        resetConnectionRetry();
        moduleState.initialJoinFailed = true;
        moduleState.error = "rivals.ui.error_generic";
        return true;
    }

    


    function recordTerminalConnectionFailure(ctx, matchId, errorCode) {
        const normalized = String(matchId || "");
        resetConnectionRetry();
        resetHubAffinityRepair(normalized);
        
        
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
            



            updateConnectionQuality(ctx, "degraded", null);
            return 0;
        }
        moduleState.reconnectEpisode += 1;
        moduleState.reconnectEpisodeActive = true;
        moduleState.reconnectEpisodeMatchId = normalized;
        moduleState.reconnectSnapshotReceived = false;
        moduleState.reconnectStartedAtMs = nowMs();
        
        moduleState.connectionRetryAttempt = 0;
        moduleState.connectionAttemptAtMs = 0;
        moduleState.reconnectVisibilityExposed = false;
        moduleState.reconnecting = false;
        if (moduleState.error === "rivals.ui.connection_retry") moduleState.error = "";
        



        window.HypeRivalsClientRum?.record?.("reconnect_attempt", null, moduleState.reconnectEpisode);
        armReconnectVisibilityTimer(normalized, ctx, moduleState.reconnectEpisode);
        return moduleState.reconnectEpisode;
    }

    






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

    


    function reconnectDelayMs(attemptIndex) {
        const index = Math.max(0, Math.min(
            Math.floor(Number(attemptIndex) || 0),
            CONNECTION_RETRY_DELAYS_MS.length - 1));
        const baseMs = CONNECTION_RETRY_DELAYS_MS[index];
        if (index < 2) return baseMs;
        const spreadMs = Math.round(baseMs * CONNECTION_RETRY_JITTER_RATIO);
        return baseMs - spreadMs + Math.floor(Math.random() * (2 * spreadMs + 1));
    }

    
    function automaticReconnectInProgress() {
        const reconnecting = window.signalR?.HubConnectionState?.Reconnecting || "Reconnecting";
        return Boolean(moduleState.connection) && moduleState.connection.state === reconnecting;
    }

    

    function automaticReconnectAttemptStartMs() {
        if (moduleState.automaticReconnectAttemptAtMs > 0) return moduleState.automaticReconnectAttemptAtMs;
        if (moduleState.reconnectStartedAtMs > 0) return moduleState.reconnectStartedAtMs + CONNECTION_RETRY_DELAYS_MS[0];
        return nowMs();
    }

    

    function noteAutomaticOpen(delayMs) {
        moduleState.automaticReconnectRetries = 1;
        moduleState.automaticReconnectAttemptAtMs = nowMs() + Math.max(0, Number(delayMs) || 0);
    }

    

    function connectionAttemptTimeoutMs() {
        




        const rttMs = Math.max(Number(moduleState.measuredLinkRttMs) || 0, Number(moduleState.timeSyncRttMs) || 0);
        return Math.min(CONNECTION_ATTEMPT_TIMEOUT_MAX_MS,
            Math.max(CONNECTION_ATTEMPT_TIMEOUT_MS, rttMs * CONNECTION_ATTEMPT_RTT_ALLOWANCE));
    }

    

    function automaticReconnectWatchMs() {
        return automaticReconnectAttemptStartMs() + connectionAttemptTimeoutMs() - nowMs();
    }

    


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
        

        if (moduleState.retryTimer && moduleState.retryWatchesAutomatic) {
            window.clearTimeout(moduleState.retryTimer);
            moduleState.retryTimer = 0;
            moduleState.retryRepairsHubAffinity = false;
        }
        moduleState.retryWatchesAutomatic = false;
    }

    

    function beginConnectionAttempt() {
        const atMs = nowMs();
        moduleState.connectionAttemptGeneration += 1;
        moduleState.connectionAttemptAtMs = atMs;
        moduleState.connectionAttemptDeadlineAtMs = atMs + connectionAttemptTimeoutMs();
        return moduleState.connectionAttemptGeneration;
    }

    

    function settleConnectionAttempt(deadlineAtMs, { failed = false } = {}) {
        if (deadlineAtMs > 0 && moduleState.connectionAttemptDeadlineAtMs === deadlineAtMs) {
            moduleState.connectionAttemptDeadlineAtMs = 0;
            

            if (failed && moduleState.retryTimer && !moduleState.retryRepairsHubAffinity && !moduleState.retryWatchesAutomatic) {
                window.clearTimeout(moduleState.retryTimer);
                moduleState.retryTimer = 0;
            }
        }
    }

    
    function connectionAttemptPendingMs() {
        return moduleState.connectionAttemptDeadlineAtMs > 0
            ? Math.max(0, moduleState.connectionAttemptDeadlineAtMs - nowMs())
            : 0;
    }

    







    function beginHandshake(connection, matchId) {
        
        if (!matchWentLive(matchId)) return;
        moduleState.handshakeConnection = connection;
        moduleState.handshakeDeadlineAtMs = nowMs() + connectionAttemptTimeoutMs();
    }

    function endHandshake(connection) {
        if (moduleState.handshakeConnection !== connection) return;
        moduleState.handshakeConnection = null;
        moduleState.handshakeDeadlineAtMs = 0;
    }

    function handshakePendingMs() {
        const connection = moduleState.connection;
        if (!connection || moduleState.handshakeConnection !== connection || !answeringConnection(connection)) return 0;
        return Math.max(0, moduleState.handshakeDeadlineAtMs - nowMs());
    }

    

    function buildMatchConnection(hubOptions, reconnectPolicy) {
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
        return connection;
    }

    











    const STANDBY_IDLE_MS = 120_000;

    function standbyStateIs(connection, name) {
        const states = window.signalR?.HubConnectionState || {};
        return String(connection?.state || "") === String(states[name] || name);
    }

    function warmConnection(ctx) {
        if (!window.signalR || !ctx) return false;
        if (moduleState.standby) return true;
        
        if (moduleState.connection || moduleState.desiredMatchId || moduleState.starting) return false;
        if (rateLimitCooldownMs() > 0) return false;
        const holder = { connection: null, started: null, policy: null, adopted: false, syncedRttMs: null, timer: 0 };
        let connection;
        try {
            connection = buildMatchConnection({
                accessTokenFactory: async () => typeof ctx.accessToken === "function"
                    ? await ctx.accessToken()
                    : ctx.state?.token || "",
                transport: signalR.HttpTransportType.WebSockets,
                skipNegotiation: true
            }, {
                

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
        holder.started = Promise.resolve().then(() => connection.start()).then(async () => {
            if (holder.adopted || moduleState.standby !== holder) return true;
            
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
            dropStandby(holder);
            return false;
        });
        return true;
    }

    

    function takeStandby(reconnectPolicy) {
        const holder = moduleState.standby;
        if (!holder) return null;
        moduleState.standby = null;
        if (holder.timer) window.clearTimeout(holder.timer);
        holder.timer = 0;
        const connection = holder.connection;
        if (!standbyStateIs(connection, "Connected") && !standbyStateIs(connection, "Connecting")) {
            void stopTrackedConnection(connection);
            return null;
        }
        holder.adopted = true;
        holder.policy = reconnectPolicy;
        return holder;
    }

    
    function dropStandby(holder) {
        if (!holder || holder.adopted) return;
        if (moduleState.standby === holder) moduleState.standby = null;
        if (holder.timer) window.clearTimeout(holder.timer);
        holder.timer = 0;
        if (holder.connection && !moduleState.intentionallyStoppedConnections.has(holder.connection)) {
            void stopTrackedConnection(holder.connection);
        }
    }

    function releaseStandby() {
        dropStandby(moduleState.standby);
    }

    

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

    

    function startConnectionWithin(connection, deadlineAtMs) {
        const started = connection.start();
        if (!(deadlineAtMs > 0)) return started;
        return new Promise((resolve, reject) => {
            const timer = window.setTimeout(
                () => reject(new Error("rivals.transport.connect_timeout")),
                Math.max(1, deadlineAtMs - nowMs()));
            Promise.resolve(started).then(value => {
                window.clearTimeout(timer);
                resolve(value);
            }, error => {
                window.clearTimeout(timer);
                reject(error);
            });
        });
    }

    


    function awaitMatchAvailability(ctx, expectedMatchId, deadlineAtMs) {
        let asked;
        try {
            asked = Promise.resolve(ctx.onMatchUnavailable(expectedMatchId));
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

    




    function clockSyncMayOverlapRejoin() {
        return Boolean(moduleState.reconnectEpisodeActive)
            && currentServerTimeMs() != null
            && rateLimitCooldownMs() <= 0;
    }

    




    function reconnectNow(ctx) {
        const matchId = moduleState.matchId;
        if (!matchIntentIsCurrent(matchId) || matchIsOver(matchId) || moduleState.snapshot?.is_final) return false;
        if (isConnectionConnected(moduleState.connection)) return false;
        const atMs = nowMs();
        if (atMs - moduleState.immediateAttemptAtMs < LIFECYCLE_RESUME_COALESCE_MS) return false;
        moduleState.immediateAttemptAtMs = atMs;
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

    

    function networkSignature(info) {
        return info ? `${info.type || ""}|${info.effectiveType || ""}` : "";
    }

    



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
        



        const watchingAutomatic = !repairHubAffinity && !now && automaticReconnectInProgress();
        const retryIndex = Math.min(
            moduleState.connectionRetryAttempt,
            CONNECTION_RETRY_DELAYS_MS.length - 1);
        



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
                
                scheduleConnectionRetry(ctx, expectedMatchId, repairHubAffinity, { quiet });
                return;
            }
            if (watchingAutomatic && !automaticReconnectInProgress()) {
                
                
                if (moduleState.reconnectEpisodeActive) scheduleConnectionRetry(ctx, expectedMatchId, false, { quiet });
                return;
            }
            if (!repairHubAffinity && !now && automaticReconnectInProgress()) {
                
                if (automaticReconnectWatchMs() > 0) {
                    scheduleConnectionRetry(ctx, expectedMatchId);
                    return;
                }
                
                
                handAutomaticReconnectToLadder();
            }
            
            if (!repairHubAffinity && !now && handshakePendingMs() > 0) {
                scheduleConnectionRetry(ctx, expectedMatchId, false, { quiet });
                return;
            }
            

            if (!now && (!repairHubAffinity || repairAfterBackoff)) {
                moduleState.connectionRetryAttempt = Math.min(
                    moduleState.connectionRetryAttempt + 1,
                    CONNECTION_RETRY_DELAYS_MS.length);
            }
            const attempt = beginConnectionAttempt();
            const attemptDeadlineAtMs = moduleState.connectionAttemptDeadlineAtMs;
            const attemptIsCurrent = () => moduleState.connectionAttemptGeneration === attempt;

            if (repairHubAffinity) {
                if (repairAfterBackoff) {
                    moduleState.hubAffinityRepairAttempts = 0;
                    moduleState.hubAffinityRepairRequestedMatchId = String(expectedMatchId);
                }
                await tryRepairHubAffinity(ctx, expectedMatchId);
                if (!attemptIsCurrent() || !matchIntentIsCurrent(expectedMatchId) || moduleState.snapshot?.is_final) return;
            }

            const shouldRetry = ctx.onMatchUnavailable
                ? await awaitMatchAvailability(ctx, expectedMatchId, attemptDeadlineAtMs)
                : true;
            
            if (!attemptIsCurrent()) return;

            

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
                
                
                
                recordTerminalConnectionFailure(ctx, expectedMatchId, "rivals.ui.error_generic");
                return;
            }
            if (moduleState.connectionIntentGeneration === stopGeneration
                && moduleState.desiredMatchId === ""
                && moduleState.matchId === expectedMatchId
                && !moduleState.snapshot?.is_final) {
                ensureConnection(ctx, expectedMatchId, { attemptDeadlineAtMs });
                
                
                
                if (moduleState.desiredMatchId !== expectedMatchId && !moduleState.retryTimer) {
                    scheduleConnectionRetry(ctx, expectedMatchId);
                }
            }
            renderServerUpdate(ctx);
        }, delay);
    }

    






    function commandMatchHeld(matchId) {
        if (!matchId) return false;
        if (matchIntentIsCurrent(matchId)) return true;
        return moduleState.matchId === matchId
            && moduleState.desiredMatchId === ""
            && moduleState.stopPreservesMatch === true;
    }

    


    function commandSuperseded(matchId) {
        if (commandMatchHeld(matchId) && !moduleState.snapshot?.is_final && !matchIsOver(matchId)) return null;
        return {
            accepted: false,
            final: Boolean(moduleState.snapshot?.is_final) || matchIsOver(matchId),
            transport: "superseded"
        };
    }

    async function sendCommand(ctx, matchId, hubMethod, hubArgs, restCommand, restBody) {
        
        if (!commandSuperseded(matchId) && rateLimitCooldownMs() > 0) await waitOutRateLimit();
        const superseded = commandSuperseded(matchId);
        if (superseded) return superseded;
        let connection = moduleState.connection;
        if (moduleState.reconnectEpisodeActive
            && moduleState.reconnectEpisodeMatchId === String(matchId)) {
            connection = await waitForReconnectReady(matchId);
        }
        

        const connected = answeringConnection(connection)
            && !moduleState.reconnectEpisodeActive
            && !hubReplyOverdue(connection);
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
                



                const reply = await hubReplyWithin(invocation, acknowledgement, commandHubReplyMs());
                if (acknowledgement.result) return acknowledgement.result;
                if (reply === "invoked") {
                    const result = await acknowledgement.promise;
                    if (result) return result;
                }
            } catch (error) {
                hubReplyArrived(replyWait);
                


                if (isRateLimitRefusal(error)) {
                    noteRateLimited(error);
                    return null;
                }
                invokeFailed = true;
                
                
                
                await Promise.resolve();
                if (acknowledgement?.settled && acknowledgement.result) return acknowledgement.result;
            } finally {
                if (commandId) cancelPendingCommandAck(commandId);
            }
            if (!invokeFailed && acknowledgement?.result) return acknowledgement.result;
        }
        if (!commandMatchHeld(matchId) || moduleState.snapshot?.is_final) {
            return { accepted: false, final: Boolean(moduleState.snapshot?.is_final), transport: "authoritative-final" };
        }
        return sendRestCommand(ctx, matchId, restCommand, restBody);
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

    


    




    function connect(ctx, { rebuild = false } = {}) {
        moduleState.renderContext = ctx;
        const matchId = ctx?.match?.match_id || ctx?.match?.id || "";
        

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
            


            void Promise.resolve(ctx?.onMatchUnavailable?.(String(matchId))).catch(() => { });
            return viewState();
        }
        resetConnectionRetry();
        
        moduleState.connectionAttemptDeadlineAtMs = 0;
        resetHubAffinityRepair();
        moduleState.initialJoinFailureCount = 0;
        moduleState.initialJoinFailed = false;
        moduleState.connectionTerminal = false;
        moduleState.error = "";
        moduleState.reconnecting = false;
        
        
        
        void stopConnection({ preserveMatch: true }).then(() => {
            if (moduleState.matchId !== matchId || moduleState.snapshot?.is_final) return;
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
            transientCelebration: moduleState.transientCelebration ? { ...moduleState.transientCelebration } : null,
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
            


            reconnectPending: Boolean(moduleState.reconnectEpisodeActive),
            

            serverDown: moduleState.originDownSinceMs > 0 && Boolean(moduleState.reconnectEpisodeActive),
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
        

        return Object.freeze({
            viewState,
            currentServerTimeMs,
            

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
        
        CONNECTION_NOTICE_GRACE_MS,
        
        signalRConsoleLogger,
        connect,
        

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
            


            startProjectionPulse,
            stopAppPing
        };
    }
    };
    createHypeRivalsMatch(false);
    window.HypeRivalsMatchReplay = Object.freeze({ create: () => createHypeRivalsMatch(true) });
})();
globalThis.__HYPE_RIVALS_FORGIVING_MATCH__ = "RIVALS_FORGIVING_MATCH_V111";
/* RIVALS_FORGIVING_MATCH_V111 */
