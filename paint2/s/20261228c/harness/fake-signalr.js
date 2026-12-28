(() => {
    "use strict";

    const query = new URLSearchParams(location.search);
    const timeoutRequests = [];
    const intervalRequests = [];
    const timeoutScale = Number(query.get("timeScale") || 1);
    /* A delay of this many ms or fewer keeps its true length under timeScale: a page that runs its minutes fast can still
       give a read the few hundred milliseconds the client gives it, which scaled down no read of the fixture keeps. */
    const timeoutFloor = Number(query.get("timeFloor") || 0);
    const nativeSetInterval = window.setInterval.bind(window);
    window.setInterval = (callback, delay = 0, ...args) => {
        const numericDelay = Math.max(0, Number(delay) || 0);
        intervalRequests.push({ requestedDelayMs: numericDelay, atMonotonicMs: performance.now() });
        return nativeSetInterval(callback, numericDelay, ...args);
    };
    if (Number.isFinite(timeoutScale) && timeoutScale > 0 && timeoutScale !== 1) {
        const nativeSetTimeout = window.setTimeout.bind(window);
        window.setTimeout = (callback, delay = 0, ...args) => {
            const numericDelay = Math.max(0, Number(delay) || 0);
            timeoutRequests.push({ requestedDelayMs: numericDelay, atMonotonicMs: performance.now() });
            return nativeSetTimeout(callback, numericDelay <= timeoutFloor ? numericDelay : Math.max(1, numericDelay * timeoutScale), ...args);
        };
    }

    class FakeHubConnection {
        constructor(url, options, reconnectPolicy) {
            this.url = url;
            this.options = options;
            this.reconnectPolicy = reconnectPolicy;
            this.state = "Disconnected";
            this.handlers = new Map();
            this.reconnectingHandlers = [];
            this.reconnectedHandlers = [];
            this.closeHandlers = [];
            this.invocations = [];
            this.stopCalls = [];
            this.startCalls = [];
            this.startRelease = null;
            this.stopRelease = null;
            /* The match this socket has joined, as the server's connection registry holds it: set by a
               JoinMatch the hub answered, and forgotten with the server's connection when the transport
               drops (a reconnect is a new connection to the server, which has joined nothing). */
            this.joinedMatchId = "";
        }

        on(name, handler) {
            const handlers = this.handlers.get(name) || [];
            handlers.push(handler);
            this.handlers.set(name, handlers);
        }

        onreconnecting(handler) {
            this.reconnectingHandlers.push(handler);
        }

        onreconnected(handler) {
            this.reconnectedHandlers.push(handler);
        }

        onclose(handler) {
            this.closeHandlers.push(handler);
        }

        async start() {
            this.startCalls.push({
                ordinal: this.startCalls.length + 1,
                atUnixMs: Date.now(),
                atMonotonicMs: performance.now()
            });
            /* Connecting while the start is open, as SignalR's own HubConnection reads (a socket the search
               opened ahead of its match is taken while it connects: rivals-match.js takeStandby). */
            this.state = "Connecting";
            if (window.__harness.deferredStartsRemaining > 0) {
                window.__harness.deferredStartsRemaining -= 1;
                await new Promise(resolve => {
                    this.startRelease = resolve;
                    window.__harness.deferredStartConnections.push(this);
                });
            }
            const matchScopedFailure = String(this.url || "").includes("/api/ws/rivals-match")
                && window.__harness.matchStartFailuresRemaining > 0;
            if (matchScopedFailure || window.__harness.startFailuresRemaining > 0) {
                if (matchScopedFailure) window.__harness.matchStartFailuresRemaining -= 1;
                else window.__harness.startFailuresRemaining -= 1;
                this.state = "Disconnected";
                throw new Error(window.__harness.startFailureCode || "rivals.match.connection_limit");
            }
            this.state = "Connected";
            // A deliberately stale deferred start must not replace the fixture's
            // pointer to the most recently built match connection. The shared
            // payment-notification hub is intentionally a separate connection.
            const latestMatchConnection = window.__harness.connections
                .filter(connection => String(connection.url || "").includes("/api/ws/rivals-match"))
                .at(-1);
            if (this === latestMatchConnection) window.__harness.connection = this;
        }

        releaseStart() {
            const release = this.startRelease;
            this.startRelease = null;
            release?.();
        }

        async stop() {
            const receipt = {
                ordinal: this.stopCalls.length + 1,
                atUnixMs: Date.now(),
                atMonotonicMs: performance.now(),
                deferred: false,
                outcome: "pending",
                settledAtMonotonicMs: null
            };
            this.stopCalls.push(receipt);
            if (window.__harness.deferredStopsRemaining > 0) {
                window.__harness.deferredStopsRemaining -= 1;
                receipt.deferred = true;
                await new Promise(resolve => {
                    this.stopRelease = resolve;
                    window.__harness.deferredStopConnections.push(this);
                });
            }
            if (window.__harness.stopFailuresRemaining > 0) {
                window.__harness.stopFailuresRemaining -= 1;
                receipt.outcome = "rejected";
                receipt.settledAtMonotonicMs = performance.now();
                throw new Error(window.__harness.stopFailureCode || "fixture stop rejected");
            }
            this.state = "Disconnected";
            this.joinedMatchId = "";
            receipt.outcome = "disconnected";
            receipt.settledAtMonotonicMs = performance.now();
        }

        releaseStop() {
            const release = this.stopRelease;
            this.stopRelease = null;
            release?.();
        }

        releasePing() {
            const release = this.pingRelease;
            this.pingRelease = null;
            release?.();
        }

        async invoke(method, ...args) {
            this.invocations.push({
                ordinal: this.invocations.length + 1,
                method,
                args: structuredClone(args),
                atUnixMs: Date.now(),
                atMonotonicMs: performance.now()
            });
            if (method === "TimeSync") return { serverUnixMs: Date.now() };
            /* Houses (wire contract section 8): OpenHouseFeed answers a word -- ok, no_house, disabled
               or rate_limited -- which a suite may choose; CloseHouseFeed answers nothing. */
            if (method === "OpenHouseFeed") return window.__harness.houseFeedOpenAnswer || "ok";
            if (method === "CloseHouseFeed") return null;
            /* The Members view roster registration (QA PQA-104): the same four words, its own choice. */
            if (method === "OpenHouseRoster") return window.__harness.houseRosterOpenAnswer || "ok";
            if (method === "CloseHouseRoster") return null;
            if (method === "AssetReady") return { assetReadinessStatus: "ready", matchReady: true };
            if (method === "JoinMatch" && window.__harness.joinFailuresRemaining > 0) {
                window.__harness.joinFailuresRemaining -= 1;
                throw new Error(window.__harness.joinFailureCode || "fixture JoinMatch server failure");
            }
            if (method === "JoinMatch") this.joinedMatchId = String(args[0] ?? "");
            /* RivalsMatchHub.Heartbeat answers a beat from a socket that has not joined that match by
               pushing CommandRejected join_required, naming no command, and returning normally -- which is
               what sends the transport to the REST heartbeat. A fake that took every beat hid the refusal
               every start meets before its join (the VS card error cue of 2026-10-11, start-wait). */
            if (method === "Heartbeat" && this.joinedMatchId !== String(args[0] ?? "")) {
                window.__harness.unjoinedHeartbeatsRefused += 1;
                await this.emit("CommandRejected", {
                    matchId: String(args[0] ?? ""),
                    code: "rivals.match.join_required",
                    commandId: ""
                });
                return null;
            }
            if (method === "Ping") {
                if (window.__harness.deferredPingsRemaining > 0) {
                    window.__harness.deferredPingsRemaining -= 1;
                    await new Promise(resolve => {
                        this.pingRelease = resolve;
                        window.__harness.deferredPingConnections.push(this);
                    });
                }
                return { serverUnixMs: Date.now() };
            }
            if (method === "PlayCard") {
                // Mirror the host's command receipt so the production client
                // does not exercise its five-second REST fallback in a healthy
                // realtime case (and accidentally consume a stale fixture
                // snapshot that no real accepted command would return).
                await this.emit("CommandAccepted", {
                    commandId: args[1]?.CommandId || "",
                    accepted: true
                });
            }
            return null;
        }

        async emit(name, payload) {
            const handlers = this.handlers.get(name) || [];
            for (const handler of handlers) await handler(structuredClone(payload));
        }

        /* A question from the server that waits for its answer: a SignalR client result, which the server's
           InvokeAsync makes (the friendly start's RivalsFriendlyHere, owner 2026-11-07). The one handler's return
           value is the answer, and a method with no handler is answered with the error SignalR's own client
           sends, which is what an app from before the question gives the server. */
        async ask(name, ...args) {
            const handlers = this.handlers.get(name) || [];
            if (handlers.length === 0) throw new Error("Client didn't provide a result.");
            if (handlers.length > 1) throw new Error(`Client returned multiple results for '${name}'.`);
            return await handlers[0](...args.map(arg => structuredClone(arg)));
        }

        async triggerReconnecting(error = new Error("fixture reconnect")) {
            this.state = "Reconnecting";
            this.joinedMatchId = "";
            for (const handler of this.reconnectingHandlers) await handler(error);
        }

        async triggerReconnected(connectionId = "fixture-reconnected") {
            this.state = "Connected";
            this.joinedMatchId = "";
            for (const handler of this.reconnectedHandlers) await handler(connectionId);
        }

        async triggerClose(error = new Error("fixture close")) {
            this.state = "Disconnected";
            this.joinedMatchId = "";
            for (const handler of this.closeHandlers) await handler(error);
        }
    }

    class FakeHubConnectionBuilder {
        withUrl(url, options) {
            this.url = url;
            this.options = options;
            return this;
        }

        withHubProtocol() {
            return this;
        }

        withAutomaticReconnect(policy) {
            this.reconnectPolicy = policy;
            return this;
        }

        configureLogging() {
            return this;
        }

        build() {
            const connection = new FakeHubConnection(this.url, this.options, this.reconnectPolicy);
            window.__harness.connections.push(connection);
            return connection;
        }
    }

    class FakeMessagePackHubProtocol {}

    window.__harness = {
        ready: false,
        connections: [],
        connection: null,
        renderLog: [],
        patchCalls: 0,
        routeLog: [],
        notifications: [],
        audioCalls: [],
        deferredStartsRemaining: Number(query.get("deferStarts") || 0),
        deferredStartConnections: [],
        startFailuresRemaining: Number(query.get("startFailures") || 0),
        matchStartFailuresRemaining: Number(query.get("matchStartFailures") || 0),
        startFailureCode: query.get("startFailureCode") || "rivals.match.connection_limit",
        joinFailuresRemaining: Number(query.get("joinFailures") || 0),
        joinFailureCode: query.get("joinFailureCode") || "fixture JoinMatch server failure",
        deferredStopsRemaining: Number(query.get("deferStops") || 0),
        deferredStopConnections: [],
        stopFailuresRemaining: Number(query.get("stopFailures") || 0),
        stopFailureCode: query.get("stopFailureCode") || "fixture stop rejected",
        timeoutScale,
        timeoutRequests,
        intervalRequests,
        deferredPingsRemaining: 0,
        deferredPingConnections: [],
        unjoinedHeartbeatsRefused: 0,
        fixtureVersion: "rivals-v2-phase5-browser-fixture-v2"
    };

    window.signalR = {
        HubConnectionBuilder: FakeHubConnectionBuilder,
        HubConnectionState: {
            Connected: "Connected",
            Connecting: "Connecting",
            Disconnected: "Disconnected",
            Reconnecting: "Reconnecting"
        },
        HttpTransportType: { WebSockets: 1 },
        protocols: {
            msgpack: { MessagePackHubProtocol: FakeMessagePackHubProtocol }
        },
        LogLevel: { Warning: 3 }
    };
})();
