(() => {
    "use strict";

    const fixture = window.__harness;
    const nativeFetch = window.fetch.bind(window);
    



    const productReports = [];
    {
        const consoleError = console.error.bind(console);
        const describe = value => {
            if (value instanceof Error || (value && typeof value === "object" && "message" in value)) {
                const fields = ["reason", "code", "assetId", "detail", "status", "debugReason"]
                    .filter(key => value[key] != null).map(key => `${key}=${String(value[key])}`);
                const cause = value.cause ? ` <- ${describe(value.cause)}` : "";
                return `${value.name || "Error"}: ${value.message}${fields.length ? ` (${fields.join(", ")})` : ""}${cause}`;
            }
            try { return typeof value === "string" ? value : JSON.stringify(value); } catch (_) { return String(value); }
        };
        console.error = (...args) => {
            try {
                if (typeof args[0] === "string" && args[0].startsWith("[rivals ")) {
                    productReports.push(`${Math.round(performance.now())} ms ${args.map(describe).join(" ")}`.slice(0, 600));
                    if (productReports.length > 5) productReports.shift();
                }
            } catch (_) { }
            return consoleError(...args);
        };
    }
    


    const MATCH_ID = new URLSearchParams(location.search).get("match_id") || "phase5-production-fixture";
    const CROWD_MILLI_HYPE = 270_000;
    
    
    const TUTORIAL_SCENARIO_LESSON_ID = "first_show";
    
    
    
    const DRILL_SCENARIO_LESSON_ID = "stop_the_show";
    
    
    
    const DRILL_SCENARIO_LESSON_IDS = Object.freeze([
        DRILL_SCENARIO_LESSON_ID,
        "split_the_spotlight"
    ]);
    const PREFERENCE_STORAGE_KEY = "hr_state_v2";
    const PREFERENCE_SCHEMA_VERSION = 6;
    




    const ROOKIE_CUE_IDS = Object.freeze([
        "rival_took_stage",
        "let_stage_go",
        "warning_80_trick",
        "energy_at_cap",
        "first_fizzle",
        "first_show_time_expiry"
    ]);
    







    const FRIENDLY_PICK_IS_SENDERS = Object.freeze([
        true,
        false, false,
        true, true,
        false, false,
        true, true,
        false, false,
        true, true,
        false,
        true,
        false
    ]);
    const FRIENDLY_DRAFT_TOTAL_PICKS = FRIENDLY_PICK_IS_SENDERS.length;
    



    const FRIENDLY_DRAFT_PICK_WINDOW_MS = 10_000;
    const FRIENDLY_DRAFT_PICK_GRACE_MS = 3_000;
    



    const FRIENDLY_DRAFT_LATE_START_SLACK_MS = 30_000;
    


    const FRIENDLY_DRAFT_OPENING_ALLOWANCE_MS = 8_000;
    



    const FRIENDLY_CANCEL_COOLDOWN_CANCELS = 2;
    const FRIENDLY_CANCEL_COOLDOWN_WINDOW_MS = 3_600_000;
    






    const FRIENDLY_DRAFT_BOARD_SIZE = 36;
    const FRIENDLY_DRAFT_BOARD = Object.freeze(
        Array.from({ length: 52 }, (_, index) => index + 1)
            .filter(spec => ![2, 5, 8, 11].includes(spec % 13))
            .slice(0, FRIENDLY_DRAFT_BOARD_SIZE));
    














    const FRIENDLY_TDRAFT_ROUNDS = 8;
    const FRIENDLY_TDRAFT_OFFER_SIZE = 3;
    

    const FRIENDLY_TDRAFT_ROUND_WINDOW_MS = 15_000;
    function tripleDraftOrder(seed, seat) {
        const order = Array.from({ length: 52 }, (_, index) => index + 1);
        let state = (Math.abs(Math.trunc(Number(seed) || 1)) * 2_654_435_761 + (seat + 1) * 40_503) >>> 0;
        for (let index = order.length - 1; index > 0; index -= 1) {
            state = (Math.imul(state, 1_103_515_245) + 12_345) >>> 0;
            const swap = state % (index + 1);
            [order[index], order[swap]] = [order[swap], order[index]];
        }
        return order;
    }
    function tripleDraftOffer(seed, seat, round) {
        return tripleDraftOrder(seed, seat)
            .slice(round * FRIENDLY_TDRAFT_OFFER_SIZE, (round + 1) * FRIENDLY_TDRAFT_OFFER_SIZE)
            .sort((left, right) => left - right);
    }
    function tripleDraftAutoPick(seed, seat, round) {
        return tripleDraftOffer(seed, seat, round)[(Math.abs(Math.trunc(Number(seed) || 1)) + seat + round) % FRIENDLY_TDRAFT_OFFER_SIZE];
    }
    
    function tripleDraftSlots(log) {
        const slots = new Array(FRIENDLY_TDRAFT_ROUNDS * 2).fill(0);
        for (const entry of Array.isArray(log) ? log : []) {
            const round = Number(entry?.round), seat = Number(entry?.seat), card = Number(entry?.card);
            if (!Number.isSafeInteger(round) || round < 0 || round >= FRIENDLY_TDRAFT_ROUNDS) continue;
            if (seat !== 0 && seat !== 1) continue;
            if (!slots[2 * round + seat] && card >= 1 && card <= 52) slots[2 * round + seat] = card;
        }
        return slots;
    }
    
    function tripleDraftCurrentRound(slots) {
        for (let round = 0; round < FRIENDLY_TDRAFT_ROUNDS; round += 1) {
            if (!slots[2 * round] || !slots[2 * round + 1]) return round;
        }
        return FRIENDLY_TDRAFT_ROUNDS;
    }
    


















    const FRIENDLY_PP_ROUNDS = 4;
    const FRIENDLY_PP_PAIR_SIZE = 2;
    

    const FRIENDLY_PP_DRAFT_WINDOW_MS = 25_000;
    function pickAndPassPairs(seed) {
        const order = tripleDraftOrder(seed, 2);
        return Array.from({ length: FRIENDLY_PP_ROUNDS * 2 }, (_, pair) => order
            .slice(pair * FRIENDLY_PP_PAIR_SIZE, (pair + 1) * FRIENDLY_PP_PAIR_SIZE)
            .sort((left, right) => left - right));
    }
    function pickAndPassPair(seed, seat, round) {
        return pickAndPassPairs(seed)[2 * round + seat];
    }
    function pickAndPassAutoPick(seed, seat, round) {
        return pickAndPassPair(seed, seat, round)[(Math.abs(Math.trunc(Number(seed) || 1)) + seat + round) % FRIENDLY_PP_PAIR_SIZE];
    }
    
    function pickAndPassSlots(log) {
        const slots = new Array(FRIENDLY_PP_ROUNDS * 2).fill(0);
        for (const entry of Array.isArray(log) ? log : []) {
            const round = Number(entry?.round), seat = Number(entry?.seat), card = Number(entry?.card);
            if (!Number.isSafeInteger(round) || round < 0 || round >= FRIENDLY_PP_ROUNDS) continue;
            if (seat !== 0 && seat !== 1) continue;
            if (!slots[2 * round + seat] && card >= 1 && card <= 52) slots[2 * round + seat] = card;
        }
        return slots;
    }
    
    function pickAndPassCurrentRound(slots, seat) {
        for (let round = 0; round < FRIENDLY_PP_ROUNDS; round += 1) {
            if (!slots[2 * round + seat]) return round;
        }
        return FRIENDLY_PP_ROUNDS;
    }
    
    function pickAndPassPassed(seed, slots, seat, round) {
        const pair = pickAndPassPair(seed, seat, round), kept = slots[2 * round + seat];
        return pair[0] === kept ? pair[1] : pair[0];
    }
    

    function pickAndPassDecks(seed, slots) {
        if (!slots.every(Boolean)) return null;
        const rounds = Array.from({ length: FRIENDLY_PP_ROUNDS }, (_, round) => round);
        return {
            sender: [...rounds.map(round => slots[2 * round]), ...rounds.map(round => pickAndPassPassed(seed, slots, 1, round))],
            receiver: [...rounds.map(round => slots[2 * round + 1]), ...rounds.map(round => pickAndPassPassed(seed, slots, 0, round))]
        };
    }
    
    function friendlyPicksRemainingInTurn(pickIndex) {
        if (pickIndex < 0 || pickIndex >= FRIENDLY_DRAFT_TOTAL_PICKS) return 0;
        const seat = FRIENDLY_PICK_IS_SENDERS[pickIndex];
        let count = 0;
        for (let index = pickIndex;
            index < FRIENDLY_DRAFT_TOTAL_PICKS && FRIENDLY_PICK_IS_SENDERS[index] === seat;
            index += 1) count += 1;
        return count;
    }
    const SHA256_HEX = /^[a-f0-9]{64}$/;
    const TRANSLATION_REVISION_DOMAIN = "rivals.localization.revision.v2";
    
    
    
    const TRANSLATION_REVISION_ALGORITHM_VECTOR =
        "6fd8e49371b50ca3cd620a56a74c2255549ce46c77e34e2b2c9492353eb4e809";
    const FIXTURE_SERVER_STARTED_UNIX_MS = Date.now();
    const FIXTURE_SERVER_STARTED_MONOTONIC_MS = performance.now();
    let wireCardIds = new Map();

    function fixtureServerNowMs() {
        return FIXTURE_SERVER_STARTED_UNIX_MS
            + Math.max(0, performance.now() - FIXTURE_SERVER_STARTED_MONOTONIC_MS);
    }

    





    function fixtureServerUtc(offsetMs = 0) {
        return Math.trunc(fixtureServerNowMs() + offsetMs);
    }

    function hex(buffer) {
        return [...new Uint8Array(buffer)].map(byte => byte.toString(16).padStart(2, "0")).join("");
    }

    async function sha256Hex(bytes) {
        return hex(await crypto.subtle.digest("SHA-256", bytes));
    }

    




    async function computeTranslationContentHash(metaContentHash, exactTranslationsFileSha256) {
        if (!SHA256_HEX.test(metaContentHash) || !SHA256_HEX.test(exactTranslationsFileSha256)) {
            throw new Error("Localization revision inputs must be lowercase SHA-256.");
        }
        const encoder = new TextEncoder();
        const chunks = [];
        for (const field of [
            TRANSLATION_REVISION_DOMAIN,
            "meta.hype.v2.json",
            metaContentHash,
            "translations.hype.v2.json",
            exactTranslationsFileSha256
        ]) {
            const bytes = encoder.encode(field);
            const length = new Uint8Array(8);
            new DataView(length.buffer).setBigUint64(0, BigInt(bytes.length));
            chunks.push(length, bytes);
        }
        const message = new Uint8Array(chunks.reduce((total, chunk) => total + chunk.length, 0));
        let offset = 0;
        for (const chunk of chunks) {
            message.set(chunk, offset);
            offset += chunk.length;
        }
        return sha256Hex(message);
    }

    function publicCardId(value) {
        if (typeof value === "number" && Number.isSafeInteger(value) && value >= 1 && value <= 52) return value;
        const cardId = typeof value === "string" ? wireCardIds.get(value) : null;
        if (!cardId) throw new Error(`Unknown fixture card identity '${String(value)}'.`);
        return cardId;
    }

    fixture.apiCalls = [];
    fixture.requestLines = [];
    fixture.audioCalls = [];
    fixture.tonConnect = {
        constructors: [],
        instances: [],
        connectCalls: 0,
        sentTransactions: [],
        ensureCalls: 0,
        ensureMode: "ready",
        ensurePromise: null,
        admittedMember: null,
        releaseEnsure: null,
        cancelNextConnect: false,
        failNextConnect: false,
        connectSettled: 0,
        uiOptions: [],
        sendMode: "ready",
        sendSettled: 0,
        switchAccountOnIntent: false,
        switchNetworkOnIntent: false,
        disconnectCalls: 0,
        failNextDisconnect: false,
        restoreWallet: null,
        




        pendingSends: [],
        


        intentWindowMs: 60_000
    };
    class FixtureTonConnectUiError extends Error {
        constructor(message = "Fixture TON Connect UI failure.") {
            super(message);
            this.name = "TonConnectUIError";
        }
    }
    class FixtureTonUserRejectsError extends Error {
        constructor(message = "Fixture wallet request cancelled.") {
            super(message);
            this.name = "UserRejectsError";
            this.code = 300;
        }
    }
    


    class FixtureTonWalletNotConnectedError extends Error {
        constructor(message = "Fixture wallet is not connected.") {
            super(message);
            this.name = "WalletNotConnectedError";
        }
    }
    class FixtureTonBadRequestError extends Error {
        constructor(message = "Fixture wallet refused the request.") {
            super(message);
            this.name = "BadRequestError";
        }
    }
    const installTonConnectUi = () => {
        window.TON_CONNECT_UI = {
            TonConnectUIError: FixtureTonConnectUiError,
            UserRejectsError: FixtureTonUserRejectsError,
            WalletNotConnectedError: FixtureTonWalletNotConnectedError,
            BadRequestError: FixtureTonBadRequestError,
            TonConnectUI: class {
                constructor(options) {
                    this.wallet = null;
                    this.modalState = { status: "closed", closeReason: null };
                    fixture.tonConnect.constructors.push({ ...options });
                    fixture.tonConnect.instances.push(this);
                    



                    this.connectionRestored = new Promise(resolve => {
                        setTimeout(() => {
                            if (!fixture.tonConnect.restoreWallet) {
                                resolve(false);
                                return;
                            }
                            this.wallet = {
                                account: { address: fixture.tonConnect.restoreWallet, chain: "-239" }
                            };
                            this.statusCallback?.(this.wallet);
                            resolve(true);
                        }, 0);
                    });
                }

                

                async disconnect() {
                    fixture.tonConnect.disconnectCalls += 1;
                    if (fixture.tonConnect.failNextDisconnect) {
                        fixture.tonConnect.failNextDisconnect = false;
                        throw new FixtureTonConnectUiError("Fixture disconnect failed.");
                    }
                    this.wallet = null;
                    this.modalState = { status: "closed", closeReason: null };
                    this.statusCallback?.(null);
                }

                set uiOptions(value) {
                    this._uiOptions = { ...value };
                    fixture.tonConnect.uiOptions.push({ ...value });
                }

                get uiOptions() {
                    return this._uiOptions;
                }

                async connectWallet() {
                    fixture.tonConnect.connectCalls += 1;
                    this.modalState = { status: "opened", closeReason: null };
                    try {
                        if (fixture.tonConnect.cancelNextConnect) {
                            fixture.tonConnect.cancelNextConnect = false;
                            this.modalState = { status: "closed", closeReason: "action-cancelled" };
                            throw new FixtureTonConnectUiError("Fixture wallet picker dismissed.");
                        }
                        if (fixture.tonConnect.failNextConnect) {
                            fixture.tonConnect.failNextConnect = false;
                            this.modalState = { status: "closed", closeReason: null };
                            throw new FixtureTonConnectUiError("Fixture bridge unavailable.");
                        }
                        this.wallet = {
                            account: {
                                address: `0:${"1".repeat(64)}`,
                                chain: "-239"
                            }
                        };
                        this.modalState = { status: "closed", closeReason: "wallet-selected" };
                        this.statusCallback?.(this.wallet);
                        return this.wallet;
                    } finally {
                        fixture.tonConnect.connectSettled += 1;
                    }
                }

                async sendTransaction(transaction, options) {
                    fixture.tonConnect.sentTransactions.push(structuredClone(transaction));
                    try {
                        



                        if (fixture.tonConnect.sendMode === "unreached-closed") {
                            throw new FixtureTonConnectUiError("Transaction was not sent");
                        }
                        if (fixture.tonConnect.sendMode === "unreached-lost") {
                            throw new TypeError("Fixture bridge could not be reached.");
                        }
                        if (fixture.tonConnect.sendMode === "never-broadcast") {
                            throw new FixtureTonWalletNotConnectedError();
                        }
                        


                        options?.onRequestSent?.(() => {});
                        if (fixture.tonConnect.sendMode === "cancelled") {
                            throw new FixtureTonUserRejectsError("Fixture transaction rejected.");
                        }
                        if (fixture.tonConnect.sendMode === "counterfeit-rejection") {
                            throw Object.assign(new Error("Fixture lookalike rejection."), {
                                name: "UserRejectsError",
                                code: 300
                            });
                        }
                        if (fixture.tonConnect.sendMode === "wallet-refused") {
                            throw new FixtureTonBadRequestError();
                        }
                        if (fixture.tonConnect.sendMode === "ambiguous") {
                            throw new TypeError("Fixture bridge response was lost.");
                        }
                        if (fixture.tonConnect.sendMode === "hang") {
                            const answer = await new Promise(resolve => fixture.tonConnect.pendingSends.push(resolve));
                            if (answer === "rejected") throw new FixtureTonUserRejectsError("Fixture transaction rejected late.");
                            if (answer === "lost") throw new TypeError("Fixture bridge response was lost late.");
                        }
                        return { boc: "fixture-wallet-broadcast" };
                    } finally {
                        fixture.tonConnect.sendSettled += 1;
                    }
                }

                onStatusChange(callback) {
                    this.statusCallback = callback;
                    return () => { this.statusCallback = null; };
                }
            }
        };
        return window.TON_CONNECT_UI.TonConnectUI;
    };
    installTonConnectUi();
    fixture.sequence = 2;
    fixture.currentSnapshot = null;
    fixture.matchQueued = false;
    


    fixture.matchMode = null;
    fixture.matchRivalTag = null;
    

    fixture.matchFriendlyMode = null;
    


    fixture.matchAssetReadiness = null;
    fixture.matchResult = null;
    fixture.matchResultReads = 0;
    fixture.matchResultFailuresRemaining = 0;
    fixture.failMatchResultMetaFanout = false;
    fixture.bootstrapFailuresRemaining = 0;
    


    fixture.failedReads = new Set(new URLSearchParams(location.search).getAll("fail_read"));
    fixture.notificationSettingsFailuresRemaining = 0;
    


    fixture.webPushOtherDevices = 0;
    fixture.profileRenameFailuresRemaining = 0;
    fixture.profileRenameDelayMs = 0;
    fixture.failNextPurchaseIntentTransport = false;
    




    fixture.purchaseIntentIssuanceFaultsRemaining = 0;
    





    fixture.modeledPurchaseLimits = (() => {
        try {
            const stored = JSON.parse(sessionStorage.getItem("hype-fixture-purchase-limits") || "{}");
            return stored && typeof stored === "object" ? stored : {};
        } catch (_) { return {}; }
    })();
    fixture.limitPurchases = (offerId, limits) => {
        fixture.modeledPurchaseLimits[String(offerId)] = limits;
        try { sessionStorage.setItem("hype-fixture-purchase-limits", JSON.stringify(fixture.modeledPurchaseLimits)); } catch (_) {}
        const offer = fixture.store?.offers?.find(row => String(row.offer_id) === String(offerId));
        if (offer) offer.purchase_limits = limits;
    };
    

    fixture.purchaseLimitHolder = offerId => {
        if (!Object.prototype.hasOwnProperty.call(fixture.modeledPurchaseLimits, String(offerId))) return null;
        return [...fixture.purchaseIntentsByRequest.values()].find(intent =>
            String(intent.offer_id) === String(offerId)
                && ["invoice_failed", "pending_provider", "completed"].includes(intent.state)) || null;
    };
    

    fixture.purchaseLimitedCatalog = () => {
        const offers = fixture.store.offers;
        if (!offers.some(offer => fixture.purchaseLimitHolder(offer.offer_id))) return fixture.store;
        return {
            ...fixture.store,
            offers: offers.map(offer => fixture.purchaseLimitHolder(offer.offer_id) ? { ...offer, available: false } : offer)
        };
    };
    fixture.upgradeFailure = null;
    




    fixture.upgradeApplies = false;
    fixture.upgradeCalls = [];
    



    fixture.loadoutSaveBlind = false;
    fixture.loadoutStaleVersionOnce = false;
    





    fixture.loadoutCreateConflictOnce = false;
    fixture.loadoutActivateFailure = null;
    fixture.loadoutActivations = [];
    


    fixture.loadoutDeleteFailure = null;
    fixture.loadoutDeletes = [];
    fixture.tournamentUnranked = false;
    


    fixture.tournamentAbsent = false;
    



    fixture.tournamentClaims = [];
    fixture.tournamentClaimHold = null;
    fixture.tournamentClaimFailure = null;
    



    fixture.seasonClaimHold = null;
    fixture.seasonClaimFailures = [];
    







    fixture.trophyRoadCaughtUp = false;
    


    fixture.trophyRoadClaimed = new Set();
    



    fixture.trophyRoadStops = null;
    
    fixture.collectionRoadClaimed = new Set();
    




    fixture.seasonalRoadOnRoad = undefined;
    

    fixture.trophyRoadCurrentTrophies = undefined;
    fixture.seasonalRoadClaims = [];
    fixture.seasonalRoadClaimFailure = null;
    
    fixture.publicProfileMedal = undefined;
    fixture.viewerMedal = undefined;
    


    fixture.collectionRoadLevel = undefined;
    fixture.collectionLadderAbsent = false;


fixture.resultTaunts = [];
fixture.resultTauntsSent = [];
    fixture.leaderboardAnonymous = false;
    

    fixture.leaderboardEntries = null;
    

    fixture.publicProfileReported = false;
    fixture.publicProfileNeverMet = false;
    

    fixture.publicProfileFriendlies = 0;
    fixture.savedLoadouts = [];
    fixture.purchaseRefreshFailuresRemaining = 0;
    let durableFixturePurchaseIntents = [];
    try {
        const stored = JSON.parse(sessionStorage.getItem("hype-fixture-purchase-intents") || "[]");
        if (Array.isArray(stored)) durableFixturePurchaseIntents = stored;
    } catch (_) {}
    fixture.purchaseIntentsByRequest = new Map(durableFixturePurchaseIntents);
    fixture.purchaseIntentSequence = [...fixture.purchaseIntentsByRequest.values()]
        .reduce((max, intent) => Math.max(max, Number(intent?.purchase_intent_id) || 0), 0);
    fixture.cancelledPurchaseIntents = [];
    
    fixture.cancelTransportFailuresRemaining = 0;
    

    fixture.holdCancels = false;
    fixture.cancelHolds = [];
    fixture.releaseCancels = () => {
        const waiting = fixture.cancelHolds.splice(0);
        for (const release of waiting) release();
        return waiting.length;
    };
    



    fixture.stripeBackOutAnswer = null;
    




    fixture.hostedCheckoutUrl = "";
    


    fixture.paymentOptionRails = null;
    


    fixture.paymentOptionsSurface = "";
    


    fixture.usdtHolding = true;
    

    fixture.usdtRefusesEmptyWallet = false;
    

    fixture.holdVerifies = false;
    fixture.verifyHolds = [];
    fixture.releaseVerifies = () => {
        const waiting = fixture.verifyHolds.splice(0);
        for (const release of waiting) release();
        return waiting.length;
    };
    



    fixture.holdVerifyAnswers = new URLSearchParams(location.search).get("hold_verify_answers") === "1";
    fixture.verifyAnswerHolds = [];
    fixture.releaseVerifyAnswers = () => {
        const waiting = fixture.verifyAnswerHolds.splice(0);
        for (const release of waiting) release();
        return waiting.length;
    };
    fixture.tonConnect.answerPendingSends = answer => {
        const waiting = fixture.tonConnect.pendingSends.splice(0);
        for (const resolve of waiting) resolve(answer);
        return waiting.length;
    };
    



    fixture.resolvePurchaseIntent = (purchaseIntentId, state) => {
        const id = String(purchaseIntentId || "");
        let resolved = false;
        for (const intent of fixture.purchaseIntentsByRequest.values()) {
            if (intent.purchase_intent_id !== id) continue;
            intent.state = state;
            resolved = true;
        }
        

        for (const projected of fixture.serverPendingPurchases || []) {
            if (projected.purchase_intent_id !== id) continue;
            projected.state = state;
            projected.is_terminal = state !== "pending_provider";
            projected.retryable = state === "pending_provider";
            resolved = true;
        }
        try {
            sessionStorage.setItem(
                "hype-fixture-purchase-intents",
                JSON.stringify([...fixture.purchaseIntentsByRequest.entries()]));
        } catch (_) {}
        return resolved;
    };
    fixture.onboarding = null;
    fixture.keywordUnlockQueue = [];
    fixture.scenario = new URLSearchParams(location.search).get("scenario") || "default";
    const fixtureSearch = new URLSearchParams(location.search);
    



    const fxModuleMode = ["missing", "held"].includes(fixtureSearch.get("fx_module")) ? fixtureSearch.get("fx_module") : "";
    const fxModuleWithheld = fxModuleMode !== "";
    const fxModuleHeld = fxModuleMode === "held" ? new Promise(resolve => { fixture.releaseFxModule = resolve; }) : null;
    const rankedFinishedParam = /^[0-9]{1,4}$/.test(fixtureSearch.get("ranked_finished") || "") ? fixtureSearch.get("ranked_finished") : null;


const offersParam = fixtureSearch.get("offers") === "1";
    


    if (fixtureSearch.get("asset_readiness") === "ready") fixture.matchAssetReadiness = "ready";
    


    if (/^[0-9]{1,4}$/u.test(fixtureSearch.get("friendly_waiting") || "")) {
        fixture.friendlyWaitingOverride = Number(fixtureSearch.get("friendly_waiting"));
    }
    
    if (["paid", "unavailable"].includes(fixtureSearch.get("stripe_back_out") || "")) {
        fixture.stripeBackOutAnswer = fixtureSearch.get("stripe_back_out");
    }
    const telegramRequiredScenario = fixture.scenario === "telegram_required";
    

    const webSigninRequiredScenario = fixture.scenario === "web_signin_required";
    



    if (webSigninRequiredScenario) { try { document.cookie = "authType=refresh; path=/"; } catch (_) { } }
    const authHandoffRetryScenario = fixture.scenario === "auth_handoff_retry";
    const authHandoffRejectedScenario = fixture.scenario === "auth_handoff_rejected";
    const authHandoffReloadScenario = fixture.scenario === "auth_handoff_reload";
    const earlyAuthAdoptionScenario = fixture.scenario === "early_auth_adoption";
    const localeReconciliationScenario = fixture.scenario === "locale_reconciliation";
    const firstRunScenario = fixture.scenario === "first_run";
    





    const welcomeScenario = ["1", "gone"].includes(fixtureSearch.get("welcome") || "") ? fixtureSearch.get("welcome") : "";
    if (welcomeScenario === "gone") {
        try {
            document.cookie = "authType=local; path=/";
            localStorage.setItem("hype-rivals-account-established-v1", "1");
            localStorage.setItem("hype-rivals-account-last-v1", JSON.stringify({ v: 1, identity: "jwt-subject:-9123", provider: "local" }));
        } catch (_) { }
    }
    const welcomeAccountCreated = () => { try { return sessionStorage.getItem("hype-fixture-welcome-created") === "1"; } catch (_) { return false; } };
    





    const accountScenario = fixtureSearch.get("account") === "1";
    


    const appleWebProvider = () => fixtureSearch.get("account_apple") === "web"
        ? { id: "apple", available: true, client_id: "app.hyperivals.game.web", bot_id: null, flow: "redirect",
            redirect_uri: `${location.origin}/rivals-account-apple-return.html` }
        : { id: "apple", available: false, client_id: null, bot_id: null };
    const ACCOUNT_FIXTURE_KEY = "hype-fixture-account-v1";
    const seedAccountFixture = () => {
        const requested = fixtureSearch.get("account_provider");
        

        const provider = requested === "google" || requested === "telegram" || requested === "apple" ? requested : "local";
        const players = {
            "-9001": {
                provider,
                label: provider === "google" ? "ba•••@example.com" : provider === "telegram" ? "@bumperbaron"
                    : provider === "apple" ? "ba•••@privaterelay.appleid.com" : null,
                notif: fixtureSearch.get("account_self_notif") === "1"
            },
            
            "-9500": { provider: "google", label: "ot•••@example.com", notif: fixtureSearch.get("account_other_notif") === "1" },
            "-9600": { provider: "telegram", label: "@otherplayer", notif: false }
        };
        const identities = { "google:fixture-google-other": "-9500", "telegram:777000999": "-9600" };
        if (provider === "google") identities["google:fixture-google-self"] = "-9001";
        if (provider === "telegram") identities["telegram:777000001"] = "-9001";
        if (provider === "apple") identities["apple:fixture-apple-self"] = "-9001";
        return {
            session: fixtureSearch.get("account_session") === "none" ? null : { player_id: "-9001", serial: 1 },
            players,
            identities,
            nextPlayerId: -9100,
            guestMints: 0,
            guestMintLimit: fixtureSearch.has("account_guest_limit") ? Number(fixtureSearch.get("account_guest_limit")) : 5,
            signOutBlocked: fixtureSearch.get("account_sign_out_blocked") === "1",
            switchBlocked: fixtureSearch.get("account_switch_blocked") === "1",
            

            switchOpenCheckout: fixtureSearch.get("account_switch_open_checkout") === "1",
            providersAvailable: fixtureSearch.get("account_providers") !== "none",
            

            signOutEdgeStatus: Number(fixtureSearch.get("account_sign_out_edge") || 0),
            
            refreshEdgeStatus: Number(fixtureSearch.get("account_refresh_edge") || 0),
            





            authHandoffs: {},
            loseSocialAnswers: Number(fixtureSearch.get("account_lose_social_answers") || 0),
            

            localEdgeStatus: Number(fixtureSearch.get("account_local_edge") || 0),
            tokenSwitchedOff: fixtureSearch.get("account_token_switched_off") === "1",
            
            consentWithdrawn: fixtureSearch.get("account_consent_withdrawn") === "1",
            


            cookieBehind: fixtureSearch.get("account_cookie_behind") === "1",
            







            sessionSerial: fixtureSearch.get("account_session") === "none" ? 0 : 1,
            staleRefusals: 0,
            sessionsLeftAlone: [],
            endedSessions: [],
            







            everywhereThrough: {},
            bearersEndedBefore: {},
            signOutsEverywhere: [],
            everywhereRepeats: 0,
            signOutEverywhereEdgeStatus: Number(fixtureSearch.get("account_sign_out_everywhere_edge")) || 0,
            


            signOutAnswerHold: false,
            


            bearersExpireBefore: 0,
            




            routesRefuseBearers: ["bare", "reauth"].includes(fixtureSearch.get("account_routes_refuse_bearer"))
                ? fixtureSearch.get("account_routes_refuse_bearer")
                : "",
            

            devices: fixtureSearch.has("account_device") ? [{ player_id: "-9001", token: fixtureSearch.get("account_device") }] : [],
            deviceRegistrations: [],
            deviceLeaves: [],
            replacedSessions: [],
            tokenCalls: [],
            signOuts: []
        };
    };
    















    const ACCOUNT_ROW_PREFIX = "hype-fixture-account-v2/";
    const ACCOUNT_ROWS_MARKER = JSON.stringify({ rows: ACCOUNT_ROW_PREFIX });
    const ACCOUNT_LOG_FIELDS = new Set(["tokenCalls", "signOuts", "endedSessions", "sessionsLeftAlone", "replacedSessions",
        "deviceRegistrations", "deviceLeaves", "signOutsEverywhere", "deletions"]);
    const ACCOUNT_MAP_FIELDS = new Set(["players", "identities", "everywhereThrough", "bearersEndedBefore", "authHandoffs"]);
    const storageGetItem = Storage.prototype.getItem;
    const storageSetItem = Storage.prototype.setItem;
    const storageRemoveItem = Storage.prototype.removeItem;
    

    const rowGet = key => localStorage.getItem(key);
    const rowSet = (key, value) => localStorage.setItem(key, value);
    const rowRemove = key => localStorage.removeItem(key);
    const accountDocument = Math.random().toString(36).slice(2, 10);
    let accountRowSequence = 0;
    const accountStamp = () => `${String(Date.now()).padStart(15, "0")}.${accountDocument}.${String(accountRowSequence += 1).padStart(9, "0")}`;
    const accountFieldKind = (field, value) => ACCOUNT_LOG_FIELDS.has(field) && Array.isArray(value) ? "log"
        : ACCOUNT_MAP_FIELDS.has(field) && value !== null && typeof value === "object" && !Array.isArray(value) ? "map"
            : "value";
    const accountRowKeys = field => {
        const prefix = field === null ? ACCOUNT_ROW_PREFIX : `${ACCOUNT_ROW_PREFIX}${field}/`;
        const keys = [];
        for (let index = 0; index < localStorage.length; index += 1) {
            const key = localStorage.key(index);
            if (key !== null && key.startsWith(prefix)) keys.push(key);
        }
        return keys;
    };
    const parseRow = text => { try { return JSON.parse(text); } catch { return undefined; } };
    
    const readAccountRows = () => {
        const heads = new Map();
        const members = new Map();
        for (const key of accountRowKeys(null)) {
            const rest = key.slice(ACCOUNT_ROW_PREFIX.length);
            const slash = rest.indexOf("/");
            const value = parseRow(rowGet(key));
            if (value === undefined) continue;
            if (slash < 0) heads.set(rest, value);
            else {
                const field = rest.slice(0, slash);
                if (!members.has(field)) members.set(field, []);
                members.get(field).push([rest.slice(slash + 1), value]);
            }
        }
        if (heads.size === 0) return null;
        const byName = ([left], [right]) => (left < right ? -1 : left > right ? 1 : 0);
        const state = {};
        for (const [field, head] of heads) {
            const entries = members.get(field) || [];
            if (head?.kind === "log") state[field] = entries.sort(byName).map(([, entry]) => entry);
            else if (head?.kind === "map") {
                state[field] = Object.fromEntries(entries
                    .sort(([, left], [, right]) => (left.at < right.at ? -1 : left.at > right.at ? 1 : 0))
                    .map(([name, member]) => [decodeURIComponent(name), member.value]));
            } else state[field] = head?.value;
        }
        return state;
    };
    const removeAccountField = field => {
        rowRemove(`${ACCOUNT_ROW_PREFIX}${field}`);
        for (const key of accountRowKeys(field)) rowRemove(key);
    };
    const writeAccountMembers = (field, kind, value) => {
        const head = `${ACCOUNT_ROW_PREFIX}${field}`;
        if (kind === "log") {
            for (const entry of value) rowSet(`${head}/${accountStamp()}`, JSON.stringify(entry));
        } else {
            for (const [name, member] of Object.entries(value)) {
                if (member !== undefined) rowSet(`${head}/${encodeURIComponent(name)}`, JSON.stringify({ at: accountStamp(), value: member }));
            }
        }
    };
    
    const writeAccountRows = (next, base) => {
        const before = base !== null && typeof base === "object" ? base : {};
        const has = (object, name) => Object.prototype.hasOwnProperty.call(object, name) && object[name] !== undefined;
        const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
        for (const field of new Set([...Object.keys(before), ...Object.keys(next)])) {
            if (!has(next, field)) {
                if (has(before, field)) removeAccountField(field);
                continue;
            }
            const head = `${ACCOUNT_ROW_PREFIX}${field}`;
            const after = next[field];
            const kind = accountFieldKind(field, after);
            const was = has(before, field) ? accountFieldKind(field, before[field]) : null;
            if (kind !== was) {
                removeAccountField(field);
                rowSet(head, JSON.stringify(kind === "value" ? { kind, value: after } : { kind }));
                if (kind !== "value") writeAccountMembers(field, kind, after);
            } else if (kind === "value") {
                if (!same(before[field], after)) rowSet(head, JSON.stringify({ kind, value: after }));
            } else if (kind === "log") {
                const old = before[field];
                const grown = after.length >= old.length && old.every((entry, index) => same(entry, after[index]));
                if (!grown) for (const key of accountRowKeys(field)) rowRemove(key);
                writeAccountMembers(field, kind, grown ? after.slice(old.length) : after);
            } else {
                const old = before[field];
                for (const name of new Set([...Object.keys(old), ...Object.keys(after)])) {
                    const memberKey = `${head}/${encodeURIComponent(name)}`;
                    if (!has(after, name)) {
                        if (has(old, name)) rowRemove(memberKey);
                    } else if (!has(old, name) || !same(old[name], after[name])) {
                        rowSet(memberKey, JSON.stringify({ at: parseRow(rowGet(memberKey))?.at ?? accountStamp(), value: after[name] }));
                    }
                }
            }
        }
    };
    
    const accountReadAs = new WeakMap();
    const readAccountFixture = () => {
        let state = null;
        try { state = readAccountRows(); } catch { }
        if (state === null) {
            state = seedAccountFixture();
            try { writeAccountRows(state, {}); } catch { }
        }
        accountReadAs.set(state, JSON.parse(JSON.stringify(state)));
        return state;
    };
    const writeAccountFixture = state => {
        try {
            writeAccountRows(state, accountReadAs.get(state) ?? readAccountRows() ?? {});
            accountReadAs.set(state, JSON.parse(JSON.stringify(state)));
        } catch { }
    };
    




    const accountRowsCompatibility = () => {
        const raw = storageGetItem.call(localStorage, ACCOUNT_FIXTURE_KEY);
        if (raw !== null && raw !== ACCOUNT_ROWS_MARKER) {
            const seeded = parseRow(raw);
            if (seeded !== null && typeof seeded === "object" && !Array.isArray(seeded) && seeded.rows !== ACCOUNT_ROW_PREFIX) {
                writeAccountRows(seeded, readAccountRows() ?? {});
            }
            storageSetItem.call(localStorage, ACCOUNT_FIXTURE_KEY, ACCOUNT_ROWS_MARKER);
        }
        let handedOut = null;
        Storage.prototype.getItem = function getItem(key) {
            if (this !== localStorage || key !== ACCOUNT_FIXTURE_KEY) return storageGetItem.call(this, key);
            const state = readAccountRows();
            handedOut = state === null ? null : JSON.stringify(state);
            return handedOut;
        };
        Storage.prototype.setItem = function setItem(key, value) {
            if (this !== localStorage || key !== ACCOUNT_FIXTURE_KEY) return storageSetItem.call(this, key, value);
            const next = JSON.parse(String(value));
            writeAccountRows(next, handedOut !== null ? JSON.parse(handedOut) : (readAccountRows() ?? {}));
            handedOut = JSON.stringify(next);
            return storageSetItem.call(this, key, ACCOUNT_ROWS_MARKER);
        };
        Storage.prototype.removeItem = function removeItem(key) {
            if (this === localStorage && key === ACCOUNT_FIXTURE_KEY) {
                for (const row of accountRowKeys(null)) storageRemoveItem.call(this, row);
                handedOut = null;
            }
            return storageRemoveItem.call(this, key);
        };
    };
    try { accountRowsCompatibility(); } catch (error) { console.error("[phase5 fixture] account rows", error); }
    fixture.readAccountFixture = readAccountFixture;
    fixture.writeAccountFixture = writeAccountFixture;
    
    const accountBearerClaims = headers => {
        const match = /^Bearer\s+([^.\s]+)\.([^.\s]+)\./u.exec(String(headers?.get?.("Authorization") || ""));
        if (!match) return null;
        try {
            return JSON.parse(atob(match[2].replace(/-/gu, "+").replace(/_/gu, "/").padEnd(Math.ceil(match[2].length / 4) * 4, "=")));
        } catch { return null; }
    };
    
    const accountBearerId = headers => {
        const payload = accountBearerClaims(headers);
        return /^-?[1-9][0-9]*$/u.test(String(payload?.sub || "")) ? String(payload.sub) : null;
    };
    
    const removeAccountDevice = (state, playerId, token) => {
        const before = state.devices.length;
        state.devices = state.devices.filter(row => !(row.player_id === playerId && row.token === token));
        return state.devices.length !== before;
    };
    fixture.accountBearerId = accountBearerId;
    


    const accountFixtureToken = playerId => {
        const encode = value => btoa(JSON.stringify(value)).replace(/=+$/u, "").replace(/\+/gu, "-").replace(/\//gu, "_");
        const claims = { sub: String(playerId), exp: Math.floor(Date.now() / 1000) + 3600, iat_ms: Date.now(), jti: Math.random().toString(16).slice(2) };
        return `${encode({ alg: "none", typ: "JWT" })}.${encode(claims)}.fixture`;
    };
    const accountAnswer = (state, value, status = 200, headers = {}) => {
        writeAccountFixture(state);
        return new Response(value === null ? "" : JSON.stringify(value), {
            status,
            headers: { "Content-Type": "application/json; charset=utf-8", ...headers }
        });
    };
    

    const accountSessionProof = session => session
        ? `fixtureProof${String(session.player_id).replace(/[^0-9]/gu, "n")}s${Number(session.serial || 0)}`.padEnd(43, "_").slice(0, 43)
        : null;
    fixture.accountSessionProof = accountSessionProof;
    

    const accountSessionEnded = (state, playerId, serial) => serial > 0
        && ((state.endedSessions || []).includes(serial)
            || serial <= Number((state.everywhereThrough || {})[playerId] || 0));
    

    const authHandoffAssertion = body => `${body?.authType ?? ""}\n${body?.idToken ?? ""}`;
    const accountAuthTokenAnswer = body => {
        const state = readAccountFixture();
        state.tokenCalls.push({
            authType: body?.authType ?? null,
            linkMode: body?.linkMode ?? null,
            attemptNonce: body?.attemptNonce ?? null,
            idToken: body?.idToken ?? null,
            googleNonce: body?.googleNonce ?? null,
            startApp: body?.startApp ?? null,
            leaveOpenCheckouts: body?.leaveOpenCheckouts === true,
            sessionProof: body?.sessionProof ?? null
        });
        

        if (state.tokenSwitchedOff) return accountAnswer(state, { error: "native_disabled", error_key: "rivals.auth.native_disabled" }, 403);
        


        if (state.consentWithdrawn && state.session?.player_id) return accountAnswer(state, { error: "consent_withdrawn" }, 403);
        






        const jarId = state.session?.player_id || null;
        const jarPlayer = jarId ? state.players[jarId] || null : null;
        const jarSerial = Number(state.session?.serial || 0);
        const sessionEnded = accountSessionEnded(state, jarId, jarSerial);
        const staleUnproven = state.cookieBehind === true && !!jarPlayer && jarPlayer.provider !== "local"
            && body?.sessionProof !== accountSessionProof(state.session);
        const standingId = sessionEnded || staleUnproven ? null : jarId;
        const standing = standingId ? state.players[standingId] || null : null;
        
        const openCheckoutFences = request => state.switchOpenCheckout && !(request?.linkMode === "switch" && request?.leaveOpenCheckouts === true);
        const openCheckoutRefusal = () => accountAnswer(state, { message_key: "rivals.auth.account_switch_blocked", switch_blocker: "open_checkout" }, 409);
        










        const issue = (playerId, { replaces = false, handoff = null } = {}) => {
            const held = standingId && jarSerial > 0 ? jarSerial : 0;
            const serial = held && standingId === playerId && !replaces
                ? held
                : (state.sessionSerial = Number(state.sessionSerial || 0) + 1);
            if (held && held !== serial) state.endedSessions = [...(state.endedSessions || []), held];
            

            if (handoff) {
                state.authHandoffs = {
                    ...(state.authHandoffs || {}),
                    [handoff.attemptNonce]: {
                        assertion: authHandoffAssertion(handoff),
                        destination: { player_id: playerId, serial },
                        source: held && held !== serial ? { player_id: standingId, serial: held } : null,
                        at: Date.now()
                    }
                };
            }
            state.session = { player_id: playerId, serial };
            state.cookieBehind = false;
            document.cookie = `authType=${state.players[playerId].provider === "local" ? "local" : "refresh"}; path=/`;
            return accountAnswer(state, {
                accessToken: accountFixtureToken(playerId), authProvider: state.players[playerId].provider, justRegistered: false,
                sessionProof: accountSessionProof(state.session)
            });
        };
        const refuse = (status, key) => accountAnswer(state, key ? { message_key: key } : {}, status);
        






        const refusedRestore = () => {
            if (staleUnproven) {
                state.staleRefusals = Number(state.staleRefusals || 0) + 1;
                state.sessionsLeftAlone = [...(state.sessionsLeftAlone || []), { player_id: jarId, serial: jarSerial }];
                state.cookieBehind = false;
            }
            state.session = null;
            document.cookie = "authType=; path=/; max-age=0";
            return refuse(401, "rivals.auth.surface_reauthentication_required");
        };
        if (body?.authType === "local") {
            if (state.localEdgeStatus) {
                writeAccountFixture(state);
                return new Response("<!doctype html><title>Blocked</title>", {
                    status: state.localEdgeStatus,
                    headers: { "Content-Type": "text/html; charset=utf-8" }
                });
            }
            const mode = body?.linkMode ?? null;
            
            if (mode !== null && mode !== "continue" && mode !== "switch") return refuse(400);
            





            if (mode === null && standing) return issue(standingId);
            if (mode === null && jarPlayer && jarPlayer.provider !== "local") {
                state.guestLaunchesRefused = Number(state.guestLaunchesRefused || 0) + 1;
                return refusedRestore();
            }
            



            if (mode === "continue" && standing?.provider === "local") return refuse(409, "rivals.auth.account_switch_confirmation_required");
            if (mode === "switch" && standing?.provider === "local" && state.switchBlocked) return refuse(409, "rivals.auth.account_switch_blocked");
            if (mode === "switch" && standing?.provider === "local" && openCheckoutFences(body)) return openCheckoutRefusal();
            if (state.guestMints >= state.guestMintLimit) return accountAnswer(state, null, 429, { "Retry-After": "3600" });
            if (mode !== null && standing?.provider === "local") standing.abandoned = true;
            if (mode !== null && standing) state.replacedSessions.push({ player_id: standingId, provider: standing.provider });
            const id = String(state.nextPlayerId--);
            state.guestMints += 1;
            state.players[id] = { provider: "local", label: null, notif: false };
            return issue(id);
        }
        if (body?.authType === "refresh") {
            if (state.refreshEdgeStatus) {
                writeAccountFixture(state);
                return new Response("<!doctype html><title>Blocked</title>", {
                    status: state.refreshEdgeStatus,
                    headers: { "Content-Type": "text/html; charset=utf-8" }
                });
            }
            if (staleUnproven) return refusedRestore();
            if (standing) return issue(standingId);
            return refusedRestore();
        }
        if (body?.authType !== "google" && body?.authType !== "tgwidget") return refuse(400);
        if (!/^[a-f0-9]{32}$/u.test(String(body.attemptNonce || ""))) return refuse(400);
        if (body.linkMode != null && body.linkMode !== "link" && body.linkMode !== "switch" && body.linkMode !== "continue") return refuse(400);
        






        const handoffs = state.authHandoffs || {};
        const assertion = authHandoffAssertion(body);
        const byNonce = Object.hasOwn(handoffs, body.attemptNonce) ? body.attemptNonce : null;
        const byAssertion = Object.keys(handoffs).find(nonce => handoffs[nonce].assertion === assertion) ?? null;
        if (byNonce !== null || byAssertion !== null) {
            const nonce = byNonce ?? byAssertion;
            const row = handoffs[nonce];
            if ((byNonce !== null && byAssertion !== null && byNonce !== byAssertion)
                || nonce !== body.attemptNonce || row.assertion !== assertion) return refuse(401);
            const destination = row.destination;
            if (!state.players[destination.player_id]
                || accountSessionEnded(state, destination.player_id, destination.serial)) return refuse(401);
            const handOver = () => {
                state.session = { ...destination };
                state.cookieBehind = false;
                document.cookie = "authType=refresh; path=/";
                return accountAnswer(state, {
                    accessToken: accountFixtureToken(destination.player_id), authProvider: state.players[destination.player_id].provider,
                    justRegistered: false, sessionProof: accountSessionProof(state.session)
                });
            };
            if (jarId === destination.player_id && jarSerial === destination.serial) {
                
                if (row.source) state.authHandoffs = { ...handoffs, [nonce]: { ...row, source: null } };
                return handOver();
            }
            if (Date.now() > Number(row.at) + 120_000 || !row.source || state.cookieBehind === true
                || jarId !== row.source.player_id || jarSerial !== row.source.serial
                || !(state.endedSessions || []).includes(row.source.serial)) return refuse(401);
            state.authHandoffs = { ...handoffs, [nonce]: { ...row, source: null } };
            return handOver();
        }
        let provider = "";
        let subject = "";
        let label = null;
        if (body.authType === "google") {
            const match = /^fixture-google:([a-z0-9-]+):([^:]+)$/u.exec(String(body.idToken || ""));
            if (!match) return refuse(401);
            provider = "google";
            subject = match[1];
            label = match[2].replace(/^(.{2}).*(@.*)$/u, "$1•••$2");
        } else {
            let user = null;
            try {
                const bytes = Uint8Array.from(atob(String(body.idToken || "")), character => character.charCodeAt(0));
                user = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
            } catch { user = null; }
            if (!user || !/^[1-9][0-9]*$/u.test(String(user.id)) || user.hash !== "fixture-telegram-hash") return refuse(401);
            provider = "telegram";
            subject = String(user.id);
            label = typeof user.username === "string" ? `@${user.username}` : null;
        }
        const ownerId = state.identities[`${provider}:${subject}`] || null;
        
        if (body.linkMode === "continue" && standing?.provider === "local" && ownerId && ownerId !== standingId) {
            return refuse(409, "rivals.auth.account_switch_confirmation_required");
        }
        if (body.linkMode === "link") {
            if (!standing) return refuse(401, "rivals.auth.surface_reauthentication_required");
            if (!(ownerId && ownerId === standingId)) {
                if (standing.provider !== "local") {
                    return refuse(409, provider === "telegram" ? "rivals.auth.telegram_identity_collision" : "rivals.auth.identity_collision");
                }
                if (ownerId) return refuse(409, "rivals.auth.account_switch_confirmation_required");
            }
        }
        if (ownerId) {
            if (standing && standingId !== ownerId && standing.provider !== "local" && provider === "telegram") {
                return refuse(409, "rivals.auth.telegram_identity_collision");
            }
            if (standing && standingId !== ownerId && standing.provider === "local" && state.switchBlocked) {
                return refuse(409, "rivals.auth.account_switch_blocked");
            }
            if (standing && standingId !== ownerId && standing.provider === "local" && openCheckoutFences(body)) return openCheckoutRefusal();
            return issue(ownerId, { replaces: true, handoff: body });
        }
        if (standing && standing.provider === "local") {
            standing.provider = provider;
            standing.label = label;
            state.identities[`${provider}:${subject}`] = standingId;
            return issue(standingId, { replaces: true, handoff: body });
        }
        if (standing) return refuse(409, provider === "telegram" ? "rivals.auth.telegram_identity_collision" : "rivals.auth.identity_collision");
        const id = String(state.nextPlayerId--);
        state.players[id] = { provider, label, notif: false };
        state.identities[`${provider}:${subject}`] = id;
        return issue(id, { replaces: true, handoff: body });
    };
    



    const accountAuthToken = async body => {
        const social = body?.authType === "google" || body?.authType === "tgwidget";
        const before = social ? readAccountFixture() : null;
        const jarBefore = before ? { session: before.session ?? null, cookieBehind: before.cookieBehind === true } : null;
        const hintBefore = /(?:^|;\s*)authType=([^;]*)/u.exec(document.cookie)?.[1] ?? null;
        const answer = await accountAuthTokenAnswer(body);
        if (!social || answer.status !== 200) return answer;
        const state = readAccountFixture();
        if (!(Number(state.loseSocialAnswers) > 0)) return answer;
        state.loseSocialAnswers = Number(state.loseSocialAnswers) - 1;
        state.socialAnswersLost = Number(state.socialAnswersLost || 0) + 1;
        state.session = jarBefore.session;
        state.cookieBehind = jarBefore.cookieBehind;
        writeAccountFixture(state);
        document.cookie = hintBefore === null ? "authType=; path=/; max-age=0" : `authType=${hintBefore}; path=/`;
        throw new TypeError("Failed to fetch");
    };
    const accountRoute = (method, route, body, bearerId = null, bearerIssuedAt = null) => {
        const state = readAccountFixture();
        const envelopeOf = data => accountAnswer(state, { ok: true, server_time_utc: Date.now(), request_id: "phase5-fixture", data });
        const standingId = state.session?.player_id || null;
        
        const expireBefore = Number(state.bearersExpireBefore || 0);
        if (bearerId && expireBefore > 0 && !(Number(bearerIssuedAt) >= expireBefore)) {
            writeAccountFixture(state);
            return new Response("", { status: 401, headers: { "WWW-Authenticate": "Bearer error=\"invalid_token\"" } });
        }
        if (method === "GET" && route === "/rivals/account/providers") {
            const available = state.providersAvailable === true;
            return envelopeOf({ providers: [
                { id: "google", available, client_id: available ? "fixture-client.apps.googleusercontent.com" : null, bot_id: null },
                { id: "telegram", available, client_id: null, bot_id: available ? "7000000001" : null },
                available ? appleWebProvider() : { id: "apple", available: false, client_id: null, bot_id: null }
            ] });
        }
        if (method === "GET" && route === "/rivals/account") {
            if (!standingId) return accountAnswer(state, { ok: false, error: { message_key: "rivals.auth.required", retryable: false } }, 401);
            const player = state.players[standingId];
            return envelopeOf({ auth_provider: player.provider, account_label: player.label || null });
        }
        if (method === "POST" && route === "/rivals/account/sign-out") {
            if (state.signOutEdgeStatus) {
                writeAccountFixture(state);
                return new Response("<!doctype html><title>Blocked</title>", {
                    status: state.signOutEdgeStatus,
                    headers: { "Content-Type": "text/html; charset=utf-8" }
                });
            }
            const token = typeof body?.device_token === "string" ? body.device_token.trim() : "";
            const actor = bearerId || standingId;
            
            if (body?.device_only === true) {
                if (!token) return accountAnswer(state, { ok: false, error: { message_key: "rivals.notifications.invalid_device_token", retryable: false } }, 400);
                const removed = removeAccountDevice(state, actor, token);
                state.deviceLeaves.push({ player_id: actor, device_token: token, removed });
                return envelopeOf({ signed_out: false, guest_abandoned: false, device_unregistered: removed });
            }
            if (standingId && actor && actor !== standingId) {
                return accountAnswer(state, { ok: false, error: { message_key: "rivals.account.session_changed", retryable: false } }, 409);
            }
            if (state.signOutBlocked && standingId && state.players[standingId]?.provider === "local") {
                return accountAnswer(state, { ok: false, error: { message_key: "rivals.account.sign_out_blocked", retryable: false } }, 409);
            }
            state.signOuts.push({ player_id: standingId, device_token: body?.device_token ?? null, session_proof: body?.session_proof ?? null });
            const removed = Boolean(token && actor) && removeAccountDevice(state, actor, token);
            
            if (Number(state.session?.serial) > 0) state.endedSessions = [...(state.endedSessions || []), Number(state.session.serial)];
            state.session = null;
            document.cookie = "authType=; path=/; max-age=0";
            const answer = envelopeOf({ signed_out: true, guest_abandoned: false, device_unregistered: removed });
            if (!state.signOutAnswerHold) return answer;
            return new Promise(resolve => {
                const released = () => { if (readAccountFixture().signOutAnswerHold) setTimeout(released, 50); else resolve(answer); };
                released();
            });
        }
        




        if (method === "POST" && route === "/rivals/account/sign-out-everywhere") {
            if (state.signOutEverywhereEdgeStatus) {
                writeAccountFixture(state);
                return new Response("<!doctype html><title>Not here</title>", {
                    status: state.signOutEverywhereEdgeStatus,
                    headers: { "Content-Type": "text/html; charset=utf-8" }
                });
            }
            const refusal = (status, key) => accountAnswer(state, { ok: false, error: { message_key: key, retryable: false } }, status);
            const actor = bearerId || standingId;
            const jarPlayer = standingId ? state.players[standingId] || null : null;
            const jarSerial = Number(state.session?.serial || 0);
            const ended = accountSessionEnded(state, standingId, jarSerial);
            const staleUnproven = state.cookieBehind === true && !!jarPlayer && jarPlayer.provider !== "local"
                && body?.session_proof !== accountSessionProof(state.session);
            if (!standingId || !jarPlayer || ended || staleUnproven) {
                
                if (standingId && actor === standingId && jarSerial > 0
                    && jarSerial <= Number((state.everywhereThrough || {})[standingId] || 0)) {
                    state.everywhereRepeats = Number(state.everywhereRepeats || 0) + 1;
                    state.session = null;
                    document.cookie = "authType=; path=/; max-age=0";
                    return envelopeOf({ signed_out_everywhere: true });
                }
                return refusal(401, "rivals.auth.surface_reauthentication_required");
            }
            if (actor && actor !== standingId) return refusal(409, "rivals.account.session_changed");
            if (jarPlayer.provider === "local") return refusal(400, "rivals.request.invalid_body");
            state.signOutsEverywhere = [...(state.signOutsEverywhere || []), {
                player_id: standingId, serial: jarSerial, session_proof: body?.session_proof ?? null,
                device_token: body?.device_token ?? null, devices: state.devices.filter(row => row.player_id === standingId).length
            }];
            state.everywhereThrough = { ...(state.everywhereThrough || {}), [standingId]: Number(state.sessionSerial || 0) };
            

            state.bearersEndedBefore = { ...(state.bearersEndedBefore || {}), [standingId]: Date.now() + 2000 };
            state.devices = state.devices.filter(row => row.player_id !== standingId);
            state.session = null;
            document.cookie = "authType=; path=/; max-age=0";
            return envelopeOf({ signed_out_everywhere: true });
        }
        






        if (method === "POST" && route === "/rivals/account/delete") {
            const refusal = (status, key) => accountAnswer(state, { ok: false, error: { message_key: key, retryable: false } }, status);
            if (String(body?.confirmation ?? "").trim() !== "DELETE") return refusal(400, "rivals.request.invalid_body");
            const actor = bearerId || standingId;
            const jarPlayer = standingId ? state.players[standingId] || null : null;
            const jarSerial = Number(state.session?.serial || 0);
            const staleUnproven = state.cookieBehind === true && !!jarPlayer && jarPlayer.provider !== "local"
                && body?.session_proof !== accountSessionProof(state.session);
            if (!standingId || !jarPlayer || jarPlayer.deleted === true || accountSessionEnded(state, standingId, jarSerial) || staleUnproven) {
                return refusal(401, "rivals.auth.surface_reauthentication_required");
            }
            if (actor && actor !== standingId) return refusal(409, "rivals.account.session_changed");
            const variant = jarPlayer.provider === "telegram" ? "shared" : "full";
            state.deletions = [...(state.deletions || []), { player_id: standingId, variant, session_proof: body?.session_proof ?? null }];
            state.everywhereThrough = { ...(state.everywhereThrough || {}), [standingId]: Number(state.sessionSerial || 0) };
            if (variant === "full") {
                for (const [identity, owner] of Object.entries(state.identities || {})) if (owner === standingId) delete state.identities[identity];
                state.players[standingId] = { ...jarPlayer, deleted: true, label: null };
            }
            state.devices = state.devices.filter(row => row.player_id !== standingId);
            state.session = null;
            document.cookie = "authType=; path=/; max-age=0";
            return envelopeOf({ deleted: true, deleted_utc: Date.now(), variant });
        }
        return null;
    };
    



    const deepLinkScenario = fixtureSearch.has("screen") || fixtureSearch.has("startapp");
    const activeDrillScenario = fixture.scenario === "active_drill";
    const coachMutedScenario = fixture.scenario === "coach_muted";
    







    const economyScenario = fixtureSearch.get("economy") === "1" || fixture.scenario === "economy";
    







    const noSeasonPassScenario = economyScenario && fixtureSearch.get("pass") === "none";
    







    const emptyChestQueueScenario = economyScenario && fixtureSearch.get("chest_queue") === "empty";
    














    const requestedFriendlyViewer = String(fixtureSearch.get("friendly_viewer") || "").trim().toLowerCase();
    












    const liveMatchScenario = fixtureSearch.get("live_match") === "1";
    fixture.liveMatchActive = liveMatchScenario;
    


    if (fixtureSearch.get("match_mode") === "boss") fixture.matchMode = "boss";
    fixture.matchBossCardId = 38;
    fixture.selfSeat = String(fixtureSearch.get("seat") || "").trim().toLowerCase() === "red" ? "red" : "blue";
    











    const MATCH_EMOTE_MUTES_KEY = "hype-fixture-match-emote-mutes";
    fixture.storedMatchEmoteMutes = () => {
        try {
            const stored = JSON.parse(sessionStorage.getItem(MATCH_EMOTE_MUTES_KEY) || "{}");
            return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
        } catch (_) { return {}; }
    };
    fixture.emoteMuteRequests = [];
    fixture.emoteMuteFailures = 0;
    fixture.emoteMuteFailure = { status: 409, message_key: "rivals.ui.error_generic", retryable: false };
    fixture.emoteMuteHold = false;
    fixture.emoteMuteReleases = [];
    fixture.releaseEmoteMute = () => { const release = fixture.emoteMuteReleases.shift(); release?.(); return Boolean(release); };
    
















    const FINALIZED_MATCHES_KEY = "hype-fixture-finalized-matches";
    const storedFinalizedMatches = () => {
        try {
            const stored = JSON.parse(sessionStorage.getItem(FINALIZED_MATCHES_KEY) || "{}");
            return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
        } catch (_) { return {}; }
    };
    const writeFinalizedMatches = records => {
        try { sessionStorage.setItem(FINALIZED_MATCHES_KEY, JSON.stringify(records)); } catch (_) {}
    };
    fixture.finalizedMatchRecord = () => storedFinalizedMatches()[MATCH_ID] || null;
    



    fixture.finalizeLiveMatch = ({ recordMute = true, rivalEmote = null, boss = null, trophyBreakdown = null, trophyDelta = null } = {}) => {
        const records = storedFinalizedMatches();
        const record = { finalized_utc: fixtureServerUtc(), acknowledged: false };
        if (Array.isArray(trophyBreakdown)) record.trophy_breakdown = trophyBreakdown.map(line => ({ ...line }));
        if (Number.isSafeInteger(trophyDelta)) record.trophy_delta = trophyDelta;
        if (recordMute) record.rival_emotes_muted = fixture.storedMatchEmoteMutes()[MATCH_ID] === true;
        

        if (fixture.matchMode === "boss") {
            record.mode = "boss";
            record.boss = boss || { stars: 3, stages_won: 2, bonus_star: true, bonus_cards_in_deck: 3, given_back: false };
        }
        if (rivalEmote) {
            record.rival_emote = {
                emote_id: String(rivalEmote.emoteId),
                outbox_sequence: Number(rivalEmote.outboxSequence),
                expires_utc_ms: fixtureServerUtc(10 * 60_000)
            };
        }
        records[MATCH_ID] = record;
        writeFinalizedMatches(records);
        fixture.liveMatchActive = false;
        return { ...record };
    };
    fixture.terminalAcknowledgements = [];
    if (liveMatchScenario && fixture.finalizedMatchRecord()) fixture.liveMatchActive = false;
    

    const terminalDeliveryFor = playerId => {
        const record = fixture.finalizedMatchRecord();
        if (!record || record.acknowledged === true) return null;
        const selfSeat = fixture.selfSeat;
        const rivalSeat = selfSeat === "red" ? "blue" : "red";
        const payload = {
            schema_version: 1,
            match_id: MATCH_ID,
            player_id: playerId,
            player_side: selfSeat,
            state: "finalized",
            mode: record.mode || "normal",
            tutorial_id: null,
            result: selfSeat === "red" ? "player_b" : "player_a",
            outcome: "win",
            end_reason: "second_ovation",
            arena_id: 5,
            duration_ms: 150_000,
            self_ovations: 2,
            rival_ovations: 0,
            trophy_delta: record.mode === "boss" ? 0 : (Number.isSafeInteger(record.trophy_delta) ? record.trophy_delta : 30),
            rival_trophy_delta: record.mode === "boss" ? 0 : (Number.isSafeInteger(record.trophy_delta) ? -record.trophy_delta : -30),
            final_shares: null,
            tiebreaker: null,
            social_emotes: record.rival_emote
                ? [{
                    match_id: MATCH_ID,
                    command_id: `fixture-settled-rival-emote-${record.rival_emote.outbox_sequence}`,
                    emote_id: Number(record.rival_emote.emote_id),
                    sender: "rival",
                    sender_seat: rivalSeat,
                    outbox_sequence: record.rival_emote.outbox_sequence,
                    expires_utc_ms: record.rival_emote.expires_utc_ms
                }]
                : [],
            ...(typeof record.rival_emotes_muted === "boolean" ? { rival_emotes_muted: record.rival_emotes_muted } : {}),
            ...(record.boss ? { boss: { ...record.boss } } : {}),
            
            ...(Array.isArray(record.trophy_breakdown) ? { trophy_breakdown: record.trophy_breakdown.map(line => ({ ...line })) } : {})
        };
        return {
            delivery_id: `${MATCH_ID}:${playerId}:1`,
            match_id: MATCH_ID,
            player_id: playerId,
            final_result_version: 1,
            created_utc: record.finalized_utc,
            expires_utc: record.finalized_utc + 30 * 86_400_000,
            delivery_attempts: 1,
            payload
        };
    };
    fixture.terminalDeliveryFor = terminalDeliveryFor;
    
















    const intervalRemap = new Map();
    for (const pair of String(fixtureSearch.get("interval_remap") || "").split(",")) {
        const parsed = /^\s*([0-9]+)\s*:\s*([0-9]+)\s*$/.exec(pair);
        if (parsed) intervalRemap.set(Number(parsed[1]), Number(parsed[2]));
    }
    fixture.intervalRemaps = [];
    if (intervalRemap.size > 0) {
        const priorSetInterval = window.setInterval.bind(window);
        window.setInterval = (callback, delay = 0, ...args) => {
            const requested = Math.max(0, Number(delay) || 0);
            const applied = intervalRemap.has(requested) ? intervalRemap.get(requested) : requested;
            if (applied !== requested) {
                fixture.intervalRemaps.push({ requested, applied, atMonotonicMs: performance.now() });
            }
            return priorSetInterval(callback, applied, ...args);
        };
    }
    
    
    const freshRookieLedgerScenario = fixture.scenario === "rookie_coach_normal"
        || coachMutedScenario
        || fixtureSearch.get("rookie_ledger") === "fresh";
    
    
    
    
    
    
    
    const rookieGraduateAccount = fixture.scenario === "rookie_coach_normal"
        || fixtureSearch.get("rookie_account") === "graduate";
    const scenarioTutorialId = activeDrillScenario
        ? DRILL_SCENARIO_LESSON_ID
        : TUTORIAL_SCENARIO_LESSON_ID;
    const localeServerStorageKey = "hype-fixture-server-locale";
    const localeFailureStorageKey = "hype-fixture-locale-translation-failure";
    const requestedServerLocale = String(fixtureSearch.get("server_locale") || "");
    const storedServerLocale = localeReconciliationScenario
        ? String(sessionStorage.getItem(localeServerStorageKey) || "en")
        : (/^[a-z]{2}(?:-Hant)?$/.test(requestedServerLocale) ? requestedServerLocale : "en");
    fixture.serverLocale = /^[a-z]{2}(?:-Hant)?$/.test(storedServerLocale) ? storedServerLocale : "en";
    fixture.localeTranslationFailureState = localeReconciliationScenario
        ? String(sessionStorage.getItem(localeFailureStorageKey) || "idle")
        : "idle";
    const reloadFailureAlreadyObserved = authHandoffReloadScenario
        && sessionStorage.getItem("hype-fixture-auth-reload-failed") === "1";
    fixture.authFailuresRemaining = authHandoffRetryScenario || authHandoffRejectedScenario
        || (authHandoffReloadScenario && !reloadFailureAlreadyObserved) ? 1 : 0;
    const authFailureExpectedThisLoad = fixture.authFailuresRemaining > 0;
    if (authHandoffRetryScenario || authHandoffRejectedScenario) {
        let consumed = false;
        window.takeHypeRivalsAuthHandoff = () => {
            if (consumed) return null;
            consumed = true;
            return { authType: "google", idToken: "fixture-memory-only-handoff", attemptNonce: "a".repeat(32) };
        };
    }
    if (authHandoffReloadScenario) {
        let consumed = false;
        window.takeHypeRivalsAuthHandoff = () => {
            if (consumed) return null;
            consumed = true;
            try {
                const value = JSON.parse(sessionStorage.getItem("hype-rivals-auth-handoff-v1") || "null");
                return value && typeof value === "object"
                    ? { authType: value.authType, idToken: value.idToken, attemptNonce: value.attemptNonce }
                    : null;
            } catch (_) { return null; }
        };
    }
    if (earlyAuthAdoptionScenario) {
        let consumed = false;
        window.takeHypeRivalsEarlyAuth = () => {
            if (consumed) return null;
            consumed = true;
            return Promise.resolve({
                ok: true,
                status: 200,
                json: { accessToken: "phase5-fixture-early-token" }
            });
        };
    }
    const projectedPendingId = String(fixtureSearch.get("pending_id") || "");
    


    const projectedPendingOffer = String(fixtureSearch.get("pending_offer") || "");
    const projectedPendingMethod = String(fixtureSearch.get("pending_method") || "");
    
    const projectedPendingCheckout = String(fixtureSearch.get("pending_checkout") || "");
    fixture.serverPendingPurchases = fixture.scenario === "fresh_tab_pending" && /^[1-9][0-9]{0,18}$/.test(projectedPendingId)
        ? [{
            purchase_intent_id: projectedPendingId,
            state: "pending_provider",
            economic_disposition: "none",
            economic_disposition_utc: null,
            expires_utc: fixtureServerUtc(60_000),
            is_terminal: false,
            retryable: true,
            ...(/^[1-9][0-9]{0,9}$/.test(projectedPendingOffer) ? { offer_id: Number(projectedPendingOffer) } : {}),
            ...(projectedPendingMethod ? { payment_method: projectedPendingMethod } : {}),
            ...(projectedPendingCheckout ? { checkout_url: projectedPendingCheckout } : {})
        }]
        : [];
    if (fixture.serverPendingPurchases.length === 0) {
        try {
            const hint = JSON.parse(localStorage.getItem("hype-pending-purchase:9001") || "null");
            const hintedId = String(hint?.purchase_intent_id || "");
            if (/^[1-9][0-9]{0,18}$/.test(hintedId)) {
                const paymentResult = fixtureSearch.get("paymentresult") || "";
                const completed = paymentResult === "st_success" || paymentResult === "np_success";
                const terminal = fixture.scenario === "provider_failure_recovery" || completed;
                

                const hostedIntent = [...fixture.purchaseIntentsByRequest.values()].find(intent =>
                    intent.purchase_intent_id === hintedId
                        && (intent.payment_method === "nowpayments" || intent.payment_method === "stripe")
                        && intent.provider?.invoice_url);
                fixture.serverPendingPurchases.push({
                    purchase_intent_id: hintedId,
                    state: completed ? "completed" : (terminal ? "provider_failed" : "pending_provider"),
                    economic_disposition: "none",
                    economic_disposition_utc: null,
                    expires_utc: hint.expires_utc || fixtureServerUtc(60_000),
                    is_terminal: terminal,
                    retryable: !terminal,
                    ...(!terminal && hostedIntent && Number(hostedIntent.expires_utc) > fixtureServerUtc()
                        ? { checkout_url: hostedIntent.provider.invoice_url }
                        : {})
                });
            }
        } catch (_) {}
    }
    fixture.requestBudgetEnabled = fixture.scenario === "request_budget";
    fixture.requestBudgetLimit = 16;
    fixture.requestBudgetTimes = [];
    fixture.requestBudgetRejections = [];
    fixture.queueFailuresRemaining = fixture.scenario === "queue_retry_tutorial" ? 1 : 0;
    fixture.queueGate = null;
    fixture.releaseQueue = () => {};
    if (fixtureSearch.get("queue_hold") === "1") {
        fixture.queueGate = new Promise(resolve => { fixture.releaseQueue = () => { fixture.queueGate = null; resolve(); }; });
    }
    fixture.queueConflictKey = fixture.scenario === "queue_conflict_already_queued"
        ? "rivals.matchmaking.already_queued"
        : fixture.scenario === "queue_conflict_active_match"
            ? "rivals.matchmaking.active_match_exists"
            : "";
    fixture.queueConflictIssued = false;
    fixture.cancelScenario = fixture.scenario === "cancel_pending"
        || fixture.scenario === "cancel_assigned"
        || fixture.scenario === "cancel_newer_ticket"
        || fixture.scenario === "cancel_navigation_race";
    fixture.holdMatchmaking = false;
    fixture.cancelStarted = false;
    fixture.cancelServerApplied = false;
    fixture.releaseCancelResponse = null;
    fixture.cancelRequestBodies = [];
    fixture.homeAssetAdmissionStarted = false;
    fixture.releaseHomeAssetAdmission = null;
    fixture.matchAssetAdmissionStarted = false;
    fixture.releaseMatchAssetAdmission = null;
    fixture.assignedMatch = false;
    fixture.newerTicket = false;
    fixture.queueAdmissionCount = 0;
    fixture.matchmakingReads = 0;
    fixture.currentMatchReads = 0;
    fixture.fixtureVersion = "rivals-v2-phase5-browser-fixture-v2";
    let homeAssetAdmissionCount = 0;

    const telegramNotificationScenario = fixture.scenario === "notifications_telegram";
    const webNotificationScenario = fixture.scenario === "notifications_web";
    







    const storedNotificationOffset = fixtureSearch.has("notif_offset")
        ? Number(fixtureSearch.get("notif_offset"))
        : -new Date().getTimezoneOffset();
    if (fixtureSearch.get("notif_settings_fail") === "1") fixture.notificationSettingsFailuresRemaining = 1;
    




    fixture.bootCreatesProfile = fixtureSearch.get("notif_boot_creates") === "1";
    


    const telegramFlavorScenario = fixture.scenario === "telegram_flavor";
    if (telegramNotificationScenario || telegramFlavorScenario) {
        window.Telegram = { WebApp: {
            initData: "fixture-telegram-init-data",
            platform: "tdesktop",
            ready() {}, expand() {}, disableVerticalSwipes() {},
            BackButton: { onClick() {} }
        } };
    }
    




    const FIXTURE_NOTIFICATION_PERMISSION_KEY = "fixture.notification.permission";
    



    const priorPermissionDescriptor = window.Notification
        ? Object.getOwnPropertyDescriptor(window.Notification, "permission")
        : null;
    const priorPermissionGetter = typeof priorPermissionDescriptor?.get === "function"
        ? priorPermissionDescriptor.get.bind(window.Notification)
        : null;
    const readFixtureNotificationPermission = () => {
        try {
            const stored = localStorage.getItem(FIXTURE_NOTIFICATION_PERMISSION_KEY);
            if (stored) return stored;
        } catch { }
        try { return priorPermissionGetter ? String(priorPermissionGetter()) : "default"; }
        catch { return "default"; }
    };
    const writeFixtureNotificationPermission = value => {
        try { localStorage.setItem(FIXTURE_NOTIFICATION_PERMISSION_KEY, value); } catch { }
    };
    try {
        if (window.Notification) Object.defineProperty(window.Notification, "permission", {
            configurable: true,
            get: readFixtureNotificationPermission
        });
    } catch { }
    
    fixture.resetNotificationPermission = () => writeFixtureNotificationPermission("default");
    fixture.grantNotificationPermission = () => writeFixtureNotificationPermission("granted");
    


    fixture.denyNotificationPermission = () => writeFixtureNotificationPermission("denied");
    








    let lastTrustedActivationAt = -Infinity;
    const noteTrustedActivation = event => { if (event.isTrusted) lastTrustedActivationAt = performance.now(); };
    document.addEventListener("keydown", event => { if (event.key !== "Escape") noteTrustedActivation(event); }, { capture: true });
    document.addEventListener("pointerdown", event => { if (event.pointerType === "mouse") noteTrustedActivation(event); },
        { capture: true, passive: true });
    document.addEventListener("pointerup", event => { if (event.pointerType !== "mouse") noteTrustedActivation(event); },
        { capture: true, passive: true });
    document.addEventListener("touchend", noteTrustedActivation, { capture: true, passive: true });
    const TRANSIENT_ACTIVATION_MS = 5_000;
    fixture.hasTransientActivation = () => (!navigator.userActivation || navigator.userActivation.isActive)
        && performance.now() - lastTrustedActivationAt <= TRANSIENT_ACTIVATION_MS;
    
    fixture.gestureRefusals = [];
    const refuseWithoutGesture = api => {
        fixture.gestureRefusals.push(api);
        console.error(`fixture: ${api} was called without transient user activation -- a real browser refuses it`);
    };
    


























    fixture.notification = { requestCalls: 0, answer: "granted", form: "promise", settleDelayMs: 0, deniedBySite: true };
    try {
        if (window.Notification) window.Notification.requestPermission = function (callback) {
            fixture.notification.requestCalls += 1;
            


            const recorded = readFixtureNotificationPermission();
            

            if (recorded === "default" && !fixture.hasTransientActivation()) {
                refuseWithoutGesture("Notification.requestPermission");
                const refuse = () => { if (typeof callback === "function") callback("denied"); };
                if (fixture.notification.form === "callback") { setTimeout(refuse, 0); return undefined; }
                return new Promise(resolve => setTimeout(() => { refuse(); resolve("denied"); }, 0));
            }
            const answer = recorded === "denied" && fixture.notification.deniedBySite !== false
                ? "denied"
                : String(fixture.notification.answer || "default");
            const delay = Math.max(0, Number(fixture.notification.settleDelayMs) || 0);
            const settle = () => { if (answer !== "default") writeFixtureNotificationPermission(answer); };
            const deliver = () => {
                if (delay > 0) setTimeout(settle, delay); else settle();
                if (typeof callback === "function") callback(answer);
            };
            if (fixture.notification.form === "callback") { setTimeout(deliver, 0); return undefined; }
            return new Promise(resolve => setTimeout(() => { deliver(); resolve(answer); }, 0));
        };
    } catch { }
    


    fixture.install = { prompts: 0 };
    fixture.fireInstallPrompt = ({ outcome = "accepted" } = {}) => {
        const event = new Event("beforeinstallprompt", { cancelable: true });
        let prompted = false;
        event.prompt = async () => {
            if (!fixture.hasTransientActivation()) {
                refuseWithoutGesture("BeforeInstallPromptEvent.prompt");
                throw new DOMException("The prompt() method must be called with a user gesture", "NotAllowedError");
            }
            if (prompted) throw new DOMException("The prompt() method can only be used once.", "InvalidStateError");
            prompted = true;
            fixture.install.prompts += 1;
            window.__nativeInstaller = (window.__nativeInstaller || 0) + 1;
        };
        Object.defineProperty(event, "userChoice", { value: Promise.resolve({ outcome, platform: "web" }) });
        window.dispatchEvent(event);
        return true;
    };
    const firebaseListeners = { tokenReady: [], tokenRefreshed: [] };
    




    const firebaseInitHeld = fixtureSearch.get("firebase_init_hold") === "1";
    let releaseFirebaseInit = () => { };
    const firebaseInitGate = firebaseInitHeld ? new Promise(resolve => { releaseFirebaseInit = resolve; }) : null;
    




    const pushSubscriptionScenario = fixtureSearch.get("push_subscription") === "1";
    

    const pushUnsubscribeHold = fixtureSearch.get("push_unsubscribe_hold") === "1";
    const PUSH_SUBSCRIPTION_KEY = "hype-fixture-push-subscription-v1";
    const readPushSubscription = () => { try { return JSON.parse(localStorage.getItem(PUSH_SUBSCRIPTION_KEY) || "null"); } catch { return null; } };
    const writePushSubscription = value => { try { localStorage.setItem(PUSH_SUBSCRIPTION_KEY, JSON.stringify(value)); } catch { } };
    if (pushSubscriptionScenario) {
        if (!readPushSubscription()) {
            writePushSubscription({ token: fixtureSearch.get("fcm_token") || "fixture-fcm-subscribed", subscribed: true, unsubscribes: 0, renewals: 0 });
        }
        const fakeRegistration = {
            scope: `${location.origin}/rivals.html`,
            pushManager: {
                async getSubscription() {
                    const current = readPushSubscription();
                    if (!current?.subscribed) return null;
                    return {
                        endpoint: `https://fcm.fixture.invalid/${current.token}`,
                        async unsubscribe() {
                            if (pushUnsubscribeHold && !(readPushSubscription()?.heldOnce)) {
                                writePushSubscription({ ...(readPushSubscription() || {}), heldOnce: true });
                                await new Promise(() => { });
                            }
                            const latest = readPushSubscription() || {};
                            latest.subscribed = false;
                            latest.unsubscribes = (latest.unsubscribes || 0) + 1;
                            writePushSubscription(latest);
                            return true;
                        }
                    };
                }
            }
        };
        const nativeGetRegistration = navigator.serviceWorker?.getRegistration?.bind(navigator.serviceWorker);
        try {
            Object.defineProperty(navigator.serviceWorker, "getRegistration", {
                configurable: true,
                value: async clientUrl => {
                    let scopePath = "";
                    try { scopePath = new URL(String(clientUrl || ""), location.href).pathname; } catch { }
                    return scopePath === "/rivals.html" ? fakeRegistration : nativeGetRegistration?.(clientUrl);
                }
            });
        } catch { }
    }
    fixture.pushSubscription = { read: readPushSubscription };
    fixture.firebase = {
        initCalls: 0,
        permissionCalls: 0,
        releaseInit() { releaseFirebaseInit(); },
        currentToken: webNotificationScenario ? "fixture-fcm-current"
            : pushSubscriptionScenario ? (readPushSubscription()?.subscribed ? readPushSubscription().token : "")
            : (fixtureSearch.get("fcm_token") || ""),
        emitReady(token) {
            this.currentToken = token;
            window.FirebaseNotifications.currentToken = token;
            for (const listener of firebaseListeners.tokenReady) listener(new CustomEvent("tokenReady", { detail: { token, type: "existing" } }));
        },
        emitRefresh(newToken, oldToken = this.currentToken) {
            this.currentToken = newToken;
            window.FirebaseNotifications.currentToken = newToken;
            for (const listener of firebaseListeners.tokenRefreshed) listener(new CustomEvent("tokenRefreshed", { detail: { newToken, oldToken } }));
        }
    };
    window.FirebaseNotifications = {
        currentToken: firebaseInitHeld ? "" : fixture.firebase.currentToken,
        async init() {
            fixture.firebase.initCalls += 1;
            if (firebaseInitGate) {
                await firebaseInitGate;
                
                if (pushSubscriptionScenario) fixture.firebase.currentToken = readPushSubscription()?.subscribed ? readPushSubscription().token : "";
                if (fixture.firebase.currentToken) fixture.firebase.emitReady(fixture.firebase.currentToken);
                return true;
            }
            if (this.currentToken) fixture.firebase.emitReady(this.currentToken);
            return true;
        },
        async requestPermission() {
            fixture.firebase.permissionCalls += 1;
            














            if (String(window.Notification.permission) !== "granted") {
                await window.Notification.requestPermission();
                if (String(window.Notification.permission) !== "granted") {
                    






                    throw new Error("Notification permission denied");
                }
            }
            
            if (pushSubscriptionScenario && !readPushSubscription()?.subscribed) {
                const renewed = readPushSubscription() || { unsubscribes: 0, renewals: 0 };
                renewed.renewals = (renewed.renewals || 0) + 1;
                renewed.token = `fixture-fcm-renewed-${renewed.renewals}`;
                renewed.subscribed = true;
                writePushSubscription(renewed);
                this.currentToken = renewed.token;
                fixture.firebase.currentToken = renewed.token;
                return renewed.token;
            }
            return this.currentToken || "fixture-fcm-enabled";
        },
        

        isSdkAvailable() { return true; },
        getLastFailure() { return null; },
        getBoundScope() { return "/rivals.html"; },
        async hasPushSubscription() { return pushSubscriptionScenario ? Boolean(readPushSubscription()?.subscribed) : Boolean(this.currentToken); },
        async resubscribeAfterServiceWorkerReset() { return this.currentToken || ""; },
        onTokenReady(listener) { firebaseListeners.tokenReady.push(listener); },
        onTokenRefreshed(listener) { firebaseListeners.tokenRefreshed.push(listener); }
    };

    




    const waitFor = async (predicate, message, timeoutMs = 8_000) => {
        const deadline = performance.now() + timeoutMs;
        let lastError = null;
        for (;;) {
            const lastLook = performance.now() >= deadline;
            try {
                const value = await predicate();
                if (value) return value;
            } catch (error) {
                lastError = error;
            }
            if (lastLook) break;
            await new Promise(resolve => setTimeout(resolve, 20));
        }
        throw lastError || new Error(`Timed out waiting for ${message}.`);
    };

    




    fixture.describeLaunch = () => {
        const text = node => String(node?.innerText || node?.textContent || "").replace(/\s+/gu, " ").trim().slice(0, 140);
        const parts = [];
        const landing = fixture.landing;
        if (landing) {
            parts.push(landing.landedAt
                ? `landed (${landing.waitingFor}) after ${Math.round(landing.landedAt - landing.startedAt)} ms`
                : `${Math.round((performance.now() - landing.startedAt) / 100) / 10} s into waiting for ${landing.waitingFor}`);
        } else {
            parts.push("the launch has not started to land");
        }
        parts.push(`document ${document.readyState}${document.hidden ? " and hidden" : ""}`);
        parts.push(typeof window.RR === "undefined" ? "the client is not loaded" : `route ${JSON.stringify(window.RR?.App?.route ?? null)}`);
        const screen = document.querySelector("#screen");
        parts.push(`screen ${JSON.stringify(text(screen?.querySelector("h1, h2, .scr-title, .state-title")) || text(screen))}`);
        const over = document.querySelector('[role="alertdialog"], #overlay [data-account-surface], #overlay [role="dialog"], #overlay .dialog');
        if (over) {
            const surface = over.getAttribute("data-account-surface");
            parts.push(`over it ${surface ? `the ${surface} surface ` : ""}${JSON.stringify(text(over))}`);
        }
        for (const [name, selector] of [["toast", "#toast"], ["band", "#netbar"]]) {
            const said = text(document.querySelector(selector));
            if (said) parts.push(`${name} ${JSON.stringify(said)}`);
        }
        if (fixture.bootError) parts.push(`boot error ${JSON.stringify(String(fixture.bootError.message || fixture.bootError).slice(0, 240))}`);
        const calls = (fixture.apiCalls || []).slice(-6).map(call => `${call.method} ${call.route}`);
        parts.push(calls.length ? `last requests ${calls.join(", ")}` : "no request made");
        return parts.join("; ");
    };

    











    const LAUNCH_LANDING_HANG_MS = (() => {
        const asked = Number(fixtureSearch.get("launch_hang_ms"));
        return Number.isSafeInteger(asked) && asked > 0 ? asked : 120_000;
    })();
    async function waitForLanding(reached, waitingFor) {
        fixture.landing = { waitingFor, startedAt: performance.now(), landedAt: null };
        try {
            

            await waitFor(reached, waitingFor, LAUNCH_LANDING_HANG_MS);
        } catch (error) {
            const looked = error?.message && !String(error.message).startsWith("Timed out waiting for")
                ? ` (a look at the page threw: ${error.message})` : "";
            throw new Error(`The launch did not land in ${LAUNCH_LANDING_HANG_MS / 1000} s: no ${waitingFor}${looked}. `
                + `The page shows: ${fixture.describeLaunch()}.`);
        }
        fixture.landing.landedAt = performance.now();
    }

    const jsonResponse = (value, status = 200) => new Response(JSON.stringify(value), {
        status,
        headers: { "Content-Type": "application/json; charset=utf-8" }
    });
    const envelope = data => jsonResponse({
        ok: true,
        server_time_utc: fixtureServerUtc(),
        data,
        request_id: "phase5-fixture"
    });

    function makeAct(instanceId, cardId, owner, stageId, overrides = {}) {
        return {
            instanceId,
            cardId: publicCardId(cardId),
            owner,
            stageId,
            type: "performer",
            level: 9,
            remainingShowMs: 80_000,
            printedShowMs: 90_000,
            zoneCutRemainder: 0,
            shieldMs: 0,
            frozenUntilMs: 0,
            startledUntilMs: 0,
            settleAtMs: 149_000,
            settled: true,
            huge: false,
            sneak: false,
            slipReady: false,
            crescendoRateMilliHypePerSecond: 0,
            effectiveRateMilliHypePerSecond: 0,
            crescendoClockRemainingMs: 0,
            pulseClockRemainingMs: 0,
            spawnClockRemainingMs: 0,
            moveImmuneUntilMs: 0,
            entranceState: "resolved",
            ...overrides
        };
    }

    const rivalDenseIds = [
        "rocket_rabbit", "bruno_the_bear", "beach_ball_crew", "piano_llama",
        "sir_slothington", "balloon_vendor", "pretzel_pigeons", "ferret_duo",
        "drumline_ducks", "hype_hamster", "firefly_swarm", "shadow_raccoon"
    ];
    const playerIds = ["lifeguard_capybara", "bounce_house", "peacock_prince", "snack_cart"];

    function makeActs(dense = false) {
        const rivals = (dense ? rivalDenseIds : rivalDenseIds.slice(0, 5)).map((id, index) =>
            makeAct(101 + index, id, "red", 0, {
                frozenUntilMs: index === 1 ? 152_000 : 0,
                startledUntilMs: index === 2 ? 152_000 : 0,
                huge: index === 3,
                sneak: index === 4,
                slipReady: index === 5
            }));
        const players = playerIds.map((id, index) => makeAct(201 + index, id, "blue", index < 2 ? 0 : 1));
        return [...rivals, ...players];
    }

    










    function buildCoachOverlay(overlay) {
        if (!overlay || typeof overlay !== "object") return null;
        const member = (...names) => {
            for (const name of names) if (overlay[name] !== undefined) return overlay[name];
            return undefined;
        };
        return {
            avoidStageId: member("avoidStageId", "avoid_stage_id", "AvoidStageId") ?? null,
            intent: member("intent", "Intent") ?? "",
            stageRule: member("stageRule", "stage_rule", "StageRule") ?? "",
            gate: member("gate", "Gate") ?? "",
            ...overlay
        };
    }

    function makeStages(overrides = {}) {
        return [0, 1, 2].map(stageId => ({
            stageId,
            isOpen: stageId !== 2,
            winner: stageId === 2 ? "blue" : "none",
            contestedAtCrowd: false,
            blueHypeMilli: stageId === 0 ? 110_000 : stageId === 1 ? 75_000 : CROWD_MILLI_HYPE,
            redHypeMilli: stageId === 0 ? 216_000 : stageId === 1 ? 60_000 : 150_000,
            blueHypeRemainder: 0,
            redHypeRemainder: 0,
            blueContestDeltaMilli: 0,
            redContestDeltaMilli: 0,
            blueContestRemainder: 0,
            redContestRemainder: 0,
            blueOverflowMilli: 0,
            redOverflowMilli: 0,
            ...(overrides[stageId] || {})
        }));
    }

    



    function fixtureEnergyProfile() {
        if (fixture.matchEnergyProfile !== undefined) return fixture.matchEnergyProfile || null;
        const friendly = fixture.friendly;
        return friendly && friendly.mode === "double_energy" && friendly.state === "live" && friendly.matchSettled !== true
            ? "double"
            : null;
    }

    



    function fixtureWinRule() {
        if (fixture.matchWinRule !== undefined) return fixture.matchWinRule || null;
        const friendly = fixture.friendly;
        return friendly && friendly.mode === "sudden_death" && friendly.state === "live" && friendly.matchSettled !== true
            ? "sudden_death"
            : null;
    }

    function buildSnapshot(options = {}) {
        const sequence = options.lastEventSequence ?? fixture.sequence;
        const timeMs = options.timeMs ?? 150_000;
        const dense = options.dense === true;
        const acts = (options.acts || makeActs(dense)).map(act => ({ ...act }));
        const stages = makeStages(options.stageOverrides || {});
        

        const privateHalf = seat => ({
            seat,
            exactEnergy: options.energy ?? 9,
            energyUnitsRemainder: options.energyUnitsRemainder ?? 0,
            hand: (options.hand || ["shove", "amp_up", "freeze_pop", "rocket_rabbit"]).map(publicCardId),
            


            nextPreview: options.nextPreview === null ? null : publicCardId(options.nextPreview ?? "spotlight_flick"),
            

            ...(options.nextAfterPreview === undefined ? {} : {
                nextAfterPreview: options.nextAfterPreview === null ? null : publicCardId(options.nextAfterPreview)
            }),
            ovations: seat === "blue" ? options.blueOvations ?? 1 : options.redOvations ?? 0,
            pendingDraws: (options.pendingDraws || []).map(draw => ({
                dueAtMs: draw.dueAtMs,
                playSequence: draw.playSequence ?? 1,
                blockedNotified: false
            }))
        });
        const hiddenHalf = seat => ({
            seat,
            exactEnergy: null,
            energyUnitsRemainder: null,
            hand: null,
            nextPreview: null,
            ...(options.nextAfterPreview === undefined ? {} : { nextAfterPreview: null }),
            ovations: seat === "blue" ? options.blueOvations ?? 1 : options.redOvations ?? 0,
            pendingDraws: null
        });
        const host = {
            serverUnixMs: fixtureServerNowMs(),
            


            ...(options.matchTimeAtUnixMs == null ? {} : { matchTimeAtUnixMs: options.matchTimeAtUnixMs }),
            match: {
                matchId: MATCH_ID,
                timeMs,
                overtime: options.overtime === true,
                ended: options.isFinal === true,
                winner: options.winner || "none",
                endReason: options.endReason || "none",
                lastEventSequence: sequence,
                blue: fixture.selfSeat === "red" ? hiddenHalf("blue") : privateHalf("blue"),
                red: fixture.selfSeat === "red" ? privateHalf("red") : hiddenHalf("red"),
                stages,
                acts,
                





                zones: (options.zones || []).map(zone => ({
                    ...zone,
                    sourceCardId: zone.sourceCardId == null ? null : publicCardId(zone.sourceCardId)
                })),
                pendingTricks: (options.pendingTricks || []).map(trick => ({
                    ...trick,
                    cardId: trick.cardId == null ? null : publicCardId(trick.cardId)
                }))
            },
            isFinal: options.isFinal === true,
            winner: options.winner || "none",
            endReason: options.endReason || "none",
            matchCommitment: "sha256:phase5-production-fixture",
            viewerPermutation: (options.viewerPermutation || [
                "shove", "amp_up", "freeze_pop", "rocket_rabbit",
                "spotlight_flick", "encore_flowers", "ghost_conductor", "grand_parade"
            ]).map(publicCardId),
            viewerLevels: options.viewerLevels || [9, 9, 9, 9, 9, 9, 9, 9],
            selfLifecycle: {
                
                
                
                
                
                
                connected: true,
                lastActivityAtMs: timeMs,
                afkDeadlineAtMs: timeMs + 60_000,
                disconnectedAtMs: null,
                disconnectGraceEndsAtMs: null
            },
            legalIntents: options.legalIntents ?? [
                { cardId: publicCardId("shove"), stageId: 0, targetInstanceId: 101 },
                { cardId: publicCardId("amp_up"), stageId: 0, targetInstanceId: null },
                { cardId: publicCardId("freeze_pop"), stageId: 0, targetInstanceId: 102 },
                { cardId: publicCardId("rocket_rabbit"), stageId: 1, targetInstanceId: null }
            ],
            targetableIntents: options.targetableIntents ?? options.legalIntents ?? [
                { cardId: publicCardId("shove"), stageId: 0, targetInstanceId: 101 },
                { cardId: publicCardId("amp_up"), stageId: 0, targetInstanceId: null },
                { cardId: publicCardId("freeze_pop"), stageId: 0, targetInstanceId: 102 },
                { cardId: publicCardId("rocket_rabbit"), stageId: 1, targetInstanceId: null }
            ],
            coachOverlay: buildCoachOverlay(options.coachOverlay ?? null),
            crowdMilliHype: CROWD_MILLI_HYPE,
            energyCap: 10,
            regulationMs: 180_000,
            overtimeEndMs: 300_000,
            energyUnitDenominator: 2_800,
            



            ...(options.energyPhaseMultipliers === null ? {} : {
                energyPhaseMultipliers: options.energyPhaseMultipliers
                    ?? (fixtureEnergyProfile() === "double" ? [2, 2, 2] : [1, 2, 3])
            })
        };
        fixture.currentSnapshot = host;
        fixture.sequence = sequence;
        return host;
    }

    function normalizeEvent(event) {
        const sequence = event.sequence ?? ++fixture.sequence;
        fixture.sequence = Math.max(fixture.sequence, sequence);
        return {
            sequence,
            eventId: event.eventId || `phase5-event-${sequence}`,
            timeMs: event.timeMs ?? (fixture.currentSnapshot?.match?.timeMs || 150_000),
            type: event.type,
            



            seat: "seat" in event ? event.seat : "blue",
            cardId: event.cardId == null ? null : publicCardId(event.cardId),
            stageId: event.stageId ?? 0,
            instanceId: event.instanceId ?? null,
            targetInstanceId: event.targetInstanceId ?? null,
            


            amount: event.amount ?? 0,
            



            level: event.level ?? 0,
            commandId: event.commandId || "",
            detail: event.detail || ""
        };
    }

    





























    function seedRookieCoachLedger(seen) {
        const requested = Array.isArray(seen);
        const coachTips = !coachMutedScenario;
        let stored = null;
        try { stored = JSON.parse(localStorage.getItem(PREFERENCE_STORAGE_KEY) || "null"); } catch (_) { stored = null; }
        if (!stored || typeof stored !== "object" || Array.isArray(stored)) {
            stored = {
                v: PREFERENCE_SCHEMA_VERSION,
                locale: "en",
                settings: {
                    sound: true, music: true, haptics: true,
                    notif: false, muteEmotes: false, reduceMotion: false, coachTips
                }
            };
        } else {
            const settings = stored.settings;
            const hasSettings = Boolean(settings) && typeof settings === "object" && !Array.isArray(settings);
            
            
            const keepChosenCoachTips = hasSettings
                && typeof settings.coachTips === "boolean"
                && !coachMutedScenario;
            stored = hasSettings && !keepChosenCoachTips
                ? { ...stored, settings: { ...settings, coachTips } }
                : { ...stored };
        }
        
        
        if (requested || !Array.isArray(stored.coach?.seen)) {
            stored.coach = { seen: [...(requested ? seen : freshRookieLedgerScenario ? [] : ROOKIE_CUE_IDS)] };
        }
        try { localStorage.setItem(PREFERENCE_STORAGE_KEY, JSON.stringify(stored)); } catch (_) {}
        return stored;
    }

    fixture.buildSnapshot = buildSnapshot;
    fixture.makeActs = makeActs;
    fixture.waitFor = waitFor;
    fixture.rookieCueIds = ROOKIE_CUE_IDS;
    fixture.seedRookieLedger = seedRookieCoachLedger;
    fixture.readRookieLedger = () => {
        try { return JSON.parse(localStorage.getItem(PREFERENCE_STORAGE_KEY) || "null")?.coach?.seen ?? null; }
        catch (_) { return null; }
    };

    













    const EMOTE_FIXTURE_INDEX_PATH = "/img/rivals/emotes/emotes.hype.v2.json";
    const EMOTE_FIXTURE_ROWS = Object.freeze([
        
        [101, "starter", "starter-hello", "bruno_the_bear", "Welcome Wave", 4],
        [102, "starter", "starter-thanks", "sir_slothington", "Grand Bow", 4],
        [103, "starter", "starter-well-played", "confetti_kid", "Bravo", 4],
        [104, "starter", "starter-wow", "beach_ball_crew", "Jaw Drop", 4],
        [105, "starter", "starter-oops", "rocket_rabbit", "Backfire", 4],
        [106, "starter", "starter-laugh", "rocket_rabbit", "Belly Laugh", 4],
        [107, "starter", "starter-cry", "bruno_the_bear", "Waterworks", 4],
        [108, "starter", "starter-angry", "balloon_vendor", "Pop Goes the Temper", 4],
        [114, "season", "season-s04-frostlight-fair", "bruno_the_bear", "Cozy Cocoa", 4],
        [131, "arena", "arena-snack-street", "squeaky_mouse", "Popcorn Time", 3],
        [132, "arena", "arena-sugar-rush-square", "ferret_duo", "Sugar Rush", 3],
        [133, "arena", "arena-ride-queue-junction", "mailman_sprint", "Hurry Up", 3],
        [151, "special", "special-ringleader", "rocket_rabbit", "Hat Trick", 4],
        [161, "signature", "signature-rocket-rabbit", "rocket_rabbit", "Liftoff", 3],
        [162, "signature", "signature-bruno-the-bear", "bruno_the_bear", "Bear Hug", 3]
    ]);
    const EMOTE_FIXTURE_NO_ATLAS = new Set([132, 162]);
    const EMOTE_FIXTURE_MISSING_ATLAS = new Set([133]);
    const EMOTE_FIXTURE_DEFAULT_OWNED = Object.freeze([101, 102, 103, 104, 105, 106, 107, 108, 114, 132, 133, 151, 161]);
    const EMOTE_FIXTURE_COLOURS = ["#ef5d4b", "#4aa3ef", "#5cc87a", "#ecc040"];

    function canvasBlobUrl(canvas) {
        

        return new Promise(resolve => canvas.toBlob(blob => resolve(URL.createObjectURL(blob)), "image/webp", 0.92));
    }

    function drawEmoteFrame(context, x, y, size, frame, id) {
        const colour = EMOTE_FIXTURE_COLOURS[frame % EMOTE_FIXTURE_COLOURS.length];
        context.save();
        context.translate(x, y);
        context.fillStyle = "rgba(40, 30, 70, 1)";
        context.fillRect(size * 0.38, size * 0.9, size * 0.24, size * 0.08);
        context.fillStyle = colour;
        context.beginPath();
        context.ellipse(size / 2, size * 0.66, size * 0.24, size * 0.27, 0, 0, Math.PI * 2);
        context.fill();
        context.beginPath();
        context.arc(size / 2, size * 0.32, size * 0.2 + frame * size * 0.012, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#ffffff";
        context.font = `800 ${Math.round(size * 0.24)}px sans-serif`;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(String(frame + 1), size / 2, size * 0.34);
        context.font = `700 ${Math.round(size * 0.1)}px sans-serif`;
        context.fillText(String(id), size / 2, size * 0.7);
        context.restore();
    }

    async function drawEmoteAtlas(id, frames) {
        const cols = Math.min(4, frames), rows = Math.ceil(frames / 4), canvas = document.createElement("canvas");
        canvas.width = cols * 192;
        canvas.height = rows * 192;
        const context = canvas.getContext("2d");
        for (let frame = 0; frame < frames; frame += 1) drawEmoteFrame(context, (frame % 4) * 192, Math.floor(frame / 4) * 192, 192, frame, id);
        return { url: await canvasBlobUrl(canvas), cols, rows };
    }

    async function drawEmotePose(id, frame) {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 96;
        drawEmoteFrame(canvas.getContext("2d"), 0, 0, 96, frame, id);
        return canvasBlobUrl(canvas);
    }

    async function drawEmoteSprite(colour) {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 96;
        const context = canvas.getContext("2d");
        context.fillStyle = colour;
        context.beginPath();
        for (let point = 0; point < 8; point += 1) {
            const angle = -Math.PI / 2 + point * Math.PI / 4, radius = point % 2 ? 14 : 34;
            context.lineTo(48 + Math.cos(angle) * radius, 48 + Math.sin(angle) * radius);
        }
        context.closePath();
        context.fill();
        return canvasBlobUrl(canvas);
    }

    function installEmoteFixture({ pack, translations }) {
        const mode = fixtureSearch.get("emotes") === "dark" ? "dark" : "on";
        const specOf = new Map((pack.cards || []).map(card => [card.id, card.spec_number]));
        if (!(pack.emotes || []).some(row => row?.kind === "emote")) {
            pack.emotes = [...(pack.emotes || []), ...EMOTE_FIXTURE_ROWS.map(([id, set, assetKey, performer], index) => ({
                id, kind: "emote", set, asset_key: assetKey, card_id: specOf.get(performer) ?? null,
                text_key: `rivals.emote.${id}.name`, default_unlocked: set === "starter",
                pass_season_id: set === "season" ? 4 : null, unlock: null, unlock_threshold: null,
                sort_order: index + 1, enabled: true, ...(id === 151 ? { presents_taunt_id: 10 } : {})
            }))];
        }
        

        const seasonalEmoteRows = fixtureSearch.get("seasonal_emotes") === "1" && !(pack.emotes || []).some(row => row?.unlock === "seasonal_road")
            ? [[201, "frostlight_fair", "snow_cone_yeti", "Chin Up"], [202, "lantern_liftoff", "phoenix_chick", "Almost There"],
                [203, "grand_encore", "inferno_tortoise", "Good Show"], [204, "splashdown_showdown", "strongman_otter", "Shake It Off"],
                [205, "midnight_mischief", "ghost_conductor", "Who, Me?"], [206, "neon_night_market", "hype_hamster", "Again!"]]
            : [];
        if (seasonalEmoteRows.length) {
            pack.emotes = [...(pack.emotes || []), ...seasonalEmoteRows.map(([id, theme, performer], index) => ({
                id, kind: "emote", set: "road", asset_key: `road-${theme.replace(/_/g, "-")}`, card_id: specOf.get(performer) ?? null,
                text_key: `rivals.emote.${id}.name`, default_unlocked: false, pass_season_id: null, unlock: "seasonal_road",
                road_theme_id: theme, unlock_threshold: null, sort_order: 900 + index, enabled: true
            }))];
        }
        pack.social = { ...(pack.social || {}), animated_emotes_enabled: mode === "on" };
        

        const copy = {
            "rivals.ui.emotes": "Emotes",
            "rivals.ui.new_emote_caps": "NEW EMOTE!",
            ...Object.fromEntries(EMOTE_FIXTURE_ROWS.map(([id, , , , name]) => [`rivals.emote.${id}.name`, name])),
            ...Object.fromEntries(seasonalEmoteRows.map(([id, , , name]) => [`rivals.emote.${id}.name`, name]))
        };
        for (const strings of Object.values(translations.locales || {})) {
            for (const [key, value] of Object.entries(copy)) if (!(key in strings)) strings[key] = value;
        }
        const ownedParam = fixtureSearch.get("emotes_owned");
        


        const orderParam = fixtureSearch.get("emote_order");
        const state = {
            mode,
            owned: ownedParam != null
                ? ownedParam.split(",").filter(Boolean).map(Number).filter(Number.isSafeInteger)
                : [...EMOTE_FIXTURE_DEFAULT_OWNED],
            order: orderParam != null
                ? orderParam.split(",").filter(Boolean).map(Number).filter(Number.isSafeInteger)
                : null,
            rows: () => (pack.emotes || []).filter(row => row?.kind === "emote"),
            



            indexMode: ["fail", "invalid", "hold"].includes(fixtureSearch.get("emote_index")) ? fixtureSearch.get("emote_index") : "ok",
            indexDocument: null,
            indexRequests: 0,
            index: null,
            holds: [],
            releaseIndex() { const waiting = state.holds.splice(0); for (const release of waiting) release(); return waiting.length; },
            




            orderRequests: [],
            orderFailures: 0,
            orderFailure: { status: 400, message_key: "rivals.request.invalid_body", retryable: false },
            orderHold: false,
            orderReleases: [],
            orderReceipts: new Map(),
            releaseOrder() { const release = state.orderReleases.shift(); release?.(); return Boolean(release); },
            

            effectiveOrder() {
                const rank = ["starter", "season", "arena", "special", "signature"];
                const rows = new Map(state.rows().filter(row => row.enabled !== false).map(row => [Number(row.id), row]));
                const owned = [...new Set(state.owned.map(Number))].filter(id => rows.has(id));
                const order = [], placed = new Set();
                for (const id of state.order || []) if (owned.includes(id) && !placed.has(id)) { order.push(id); placed.add(id); }
                const setRank = row => { const at = rank.indexOf(String(row.set)); return at < 0 ? rank.length : at; };
                const rest = owned.filter(id => !placed.has(id)).map(id => rows.get(id))
                    .sort((a, b) => setRank(a) - setRank(b) || (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0) || Number(a.id) - Number(b.id));
                return order.concat(rest.map(row => Number(row.id)));
            },
            async buildIndex() {
                if (state.index) return state.index;
                const sparkle = await drawEmoteSprite("#f5cf4a");
                const tear = await drawEmoteSprite("#6cc4ff");
                const emotes = {};
                for (const [id, , , , , frames] of EMOTE_FIXTURE_ROWS) {
                    if (EMOTE_FIXTURE_NO_ATLAS.has(id)) continue;
                    const row = state.rows().find(candidate => Number(candidate.id) === id);
                    if (!row) continue;
                    const key = String(row.asset_key);
                    const atlas = await drawEmoteAtlas(id, frames);
                    const pose = await drawEmotePose(id, 1);
                    const hold = 24 / frames;
                    emotes[key] = {
                        asset_key: key,
                        

                        atlas: EMOTE_FIXTURE_MISSING_ATLAS.has(id)
                            ? `/img/rivals/emotes/fixture-missing/${key}.webp?v=${"0".repeat(64)}`
                            : atlas.url,
                        pose_url: pose,
                        cols: atlas.cols, rows: atlas.rows, frames, fps: 12, ticks: 24,
                        sequence: Array.from({ length: 24 }, (_, tick) => Math.min(frames - 1, Math.floor(tick / hold))),
                        pose: 1,
                        motion: [[0, 0, 0, 1, 1, 0], [1, 0, 0, 1.1, 0.9, 0], [3, 0, -0.2, 0.96, 1.06, 0], [5, 0, 0, 1.1, 0.9, 0],
                            [6, 0, 0, 1, 1, 0], [18, 0, 0, 1, 1, 0], [20, 0, 0, 1, 1, 8], [22, 0, 0, 1, 1, -8], [24, 0, 0, 1, 1, 0]],
                        fx: [
                            { t: 6, sprite: "fx-sparkle", count: 3, path: "burst", d: 8, x: 0.5, y: 0.3, spread: 0.4, size: 0.2, stagger: 0, behind: false, dist: 0 },
                            { t: 12, sprite: "fx-tear", count: 2, path: "fall", d: 8, x: 0.5, y: 0.3, spread: 0.3, size: 0.16, stagger: 1, behind: false, dist: 0.4 }
                        ]
                    };
                }
                state.index = {
                    schema: "rivals.emote-atlases.hype.v2",
                    generator: "tools/rivals_emote_atlas.py",
                    fps: 12, frame_px: 192, thumb_px: 96, fx_px: 96,
                    emotes: Object.fromEntries(Object.entries(emotes).sort(([a], [b]) => (a < b ? -1 : 1))),
                    fx: { "fx-sparkle": sparkle, "fx-tear": tear }
                };
                return state.index;
            },
            async answerIndex() {
                state.indexRequests += 1;
                if (state.indexMode === "hold") await new Promise(resolve => state.holds.push(resolve));
                if (state.indexMode === "fail") {
                    return new Response("fixture emote index failure", { status: 500, headers: { "content-type": "text/plain" } });
                }
                const body = state.indexMode === "invalid" ? { schema: "rivals.other" }
                    : state.indexDocument || await state.buildIndex();
                return new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } });
            }
        };
        return state;
    }

    


    function scriptLoadFailure(source) {
        return nativeFetch(source, { cache: "no-store" })
            .then(async response => ({
                answered: response.ok,
                cause: response.ok
                    ? `a fetch of it then answered ${response.status}`
                    : `a fetch of it then answered ${response.status}: ${(await response.text()).slice(0, 200)}`
            }), error => ({ answered: false, cause: `a fetch of it failed too: ${error && error.message}` }));
    }

    





    const SCRIPT_LOAD_TRIES = 3;
    function loadHarnessScript(source, parent) {
        return new Promise((resolve, reject) => {
            const causes = [];
            const attempt = () => {
                const script = document.createElement("script");
                script.src = source;
                script.onload = resolve;
                script.onerror = () => {
                    script.remove();
                    scriptLoadFailure(source).then(({ answered, cause }) => {
                        causes.push(cause);
                        if (answered && causes.length < SCRIPT_LOAD_TRIES) {
                            fixture.scriptLoadRetries = [...(fixture.scriptLoadRetries || []), { source, cause }];
                            attempt();
                            return;
                        }
                        reject(new Error(`Could not load ${source} (${causes.length === 1 ? causes[0]
                            : `${causes.length} tries: ${causes.join("; ")}`}).`));
                    });
                };
                parent.appendChild(script);
            };
            attempt();
        });
    }

    









    async function loadRealAudioModule(loadScript) {
        await loadScript("/js/rivals-audio.js");
        const audio = window.HypeRivalsAudio;
        if (!audio || typeof audio.trigger !== "function") throw new Error("the production audio module did not install itself");
        for (const method of ["initialize", "setSettings", "setRoute", "trigger", "handleUiAction",
            "handleMatchEvents", "prepareEmoteCues", "warmEmoteCuesWhenLive", "preloadGroup", "playCardDialogCue",
            "prepareCardDialogSounds", "playCardDialogSound", "stopCardDialogSounds"]) {
            const real = audio[method];
            if (typeof real !== "function") continue;
            audio[method] = function recordedAudioCall(...args) {
                const call = { method, at: performance.now() };
                if (method === "handleMatchEvents") {
                    const social = (Array.isArray(args[0]) ? args[0] : []).filter(event => event?.type === "emote" || event?.type === "taunt");
                    if (!social.length) return real.apply(this, args);
                    call.selfSeat = String(args[1]?.selfSeat || "");
                    call.events = social.map(event => ({ type: event.type, seat: String(event.seat || ""), emoteId: event.data?.emote_id ?? null }));
                } else if (method === "trigger") { call.name = args[0]; call.payload = args[1] ? { ...args[1] } : args[1]; }
                else if (method === "handleUiAction") { call.action = args[0]; call.payload = args[1]; }
                else if (method === "setRoute") call.route = args[0];
                else if (method === "preloadGroup") call.group = args[0];
                else if (method === "playCardDialogCue") call.cardId = args[0];
                else if (method === "prepareCardDialogSounds") { call.cardId = args[0]; call.semantics = [...(args[1] || [])]; }
                else if (method === "playCardDialogSound") { call.cardId = args[0]; call.semantic = args[1]; }
                else if (method === "stopCardDialogSounds") call.cardId = args[0];
                else if (method === "initialize" || method === "setSettings") call.settings = args[0] ? { ...args[0] } : args[0];
                else call.args = args;
                fixture.audioCalls.push(call);
                return real.apply(this, args);
            };
        }
        void Promise.resolve(audio.startBackgroundLaunch?.()).catch(() => undefined);
    }

    async function boot() {
        


        if (["house", "age", "week"].some(name => fixtureSearch.has(name))) {
            await loadHarnessScript("/harness/fixture-house.js", document.head);
        }
        const [cardsText, rulesText, pack, translationsBytes, launchManifest] = await Promise.all([
            nativeFetch("/img/rivals/v2/cards.hype.v2.json").then(response => response.text()),
            nativeFetch("/harness/match-rules.hype.v2.json").then(response => response.text()),
            nativeFetch("/harness/client-pack.hype.v2.json").then(response => response.json()),
            nativeFetch("/harness/translations.hype.v2.json").then(response => response.arrayBuffer()),
            nativeFetch("/harness/launch-assets.hype.v2.json").then(response => response.json())
        ]);
        const translations = JSON.parse(new TextDecoder("utf-8").decode(translationsBytes));
        
        const emoteFixture = fixtureSearch.has("emotes") ? installEmoteFixture({ pack, translations }) : null;
        fixture.emotes = emoteFixture;

        
        
        
        
        const tutorialLesson = Array.isArray(pack.tutorials)
            ? pack.tutorials.find(entry => entry?.id === TUTORIAL_SCENARIO_LESSON_ID)
            : null;
        const scenarioLesson = Array.isArray(pack.tutorials)
            ? pack.tutorials.find(entry => entry?.id === scenarioTutorialId)
            : null;
        const unusable = [];
        if (!SHA256_HEX.test(pack.content_hash || "")) unusable.push("content_hash");
        if (!SHA256_HEX.test(pack.gameplay_content_hash || "")) unusable.push("gameplay_content_hash");
        if (!SHA256_HEX.test(pack.rules_source_sha256 || "")) unusable.push("rules_source_sha256");
        if (!SHA256_HEX.test(pack.manifest?.source_cards_sha256 || "")) unusable.push("manifest.source_cards_sha256");
        if (!pack.manifest?.supported_locales?.length) unusable.push("manifest.supported_locales");
        if (!pack.cards?.length) unusable.push("cards");
        if (!pack.tutorials?.length) unusable.push("tutorials");
        if (!pack.keyword_unlocks?.length) unusable.push("keyword_unlocks");
        if (!tutorialLesson) {
            unusable.push(`tutorials[id=${TUTORIAL_SCENARIO_LESSON_ID}]`);
        } else {
            if (!tutorialLesson.step_id) unusable.push(`tutorials[${TUTORIAL_SCENARIO_LESSON_ID}].step_id`);
            if (!tutorialLesson.starter_deck?.length) unusable.push(`tutorials[${TUTORIAL_SCENARIO_LESSON_ID}].starter_deck`);
            if (!tutorialLesson.bot_deck?.length) unusable.push(`tutorials[${TUTORIAL_SCENARIO_LESSON_ID}].bot_deck`);
        }
        if (!scenarioLesson) {
            unusable.push(`tutorials[id=${scenarioTutorialId}]`);
        } else if (scenarioLesson !== tutorialLesson) {
            if (!scenarioLesson.step_id) unusable.push(`tutorials[${scenarioTutorialId}].step_id`);
            if (!scenarioLesson.starter_deck?.length) unusable.push(`tutorials[${scenarioTutorialId}].starter_deck`);
            if (!scenarioLesson.bot_deck?.length) unusable.push(`tutorials[${scenarioTutorialId}].bot_deck`);
        }
        if (unusable.length > 0) {
            throw new Error(
                `The generated client pack does not expose the fixture's server projections: ${unusable.join(", ")}.`);
        }
        if (await computeTranslationContentHash("a".repeat(64), "b".repeat(64))
            !== TRANSLATION_REVISION_ALGORITHM_VECTOR) {
            throw new Error("Fixture localization-revision framing diverged from the server algorithm.");
        }

        const translationContentHash = await computeTranslationContentHash(
            pack.content_hash,
            await sha256Hex(translationsBytes));
        const tutorialStepId = tutorialLesson.step_id;
        
        
        
        const scenarioDecks = activeDrillScenario
            ? { starter: scenarioLesson.starter_deck, bot: scenarioLesson.bot_deck }
            : { starter: tutorialLesson.starter_deck, bot: tutorialLesson.bot_deck };
        const tutorialRequiredCardArtIds = [...new Set([
            ...scenarioDecks.starter,
            ...scenarioDecks.bot
        ])].sort((left, right) => left - right);
        
        
        
        
        const packTutorialStepIds = pack.tutorials.map(entry => String(entry?.step_id || ""));
        const onboardingStepIds = [
            "welcome",
            "starter_loadout",
            ...pack.tutorials.filter(entry => entry?.drill !== true).map(entry => String(entry?.step_id || ""))
        ];
        const buildDrillProjection = available => pack.tutorials
            .filter(entry => entry?.drill === true || DRILL_SCENARIO_LESSON_IDS.includes(entry?.id))
            .map(entry => ({
                id: entry.id,
                step_id: entry.step_id,
                available,
                cleared: false
            }));
        





        const projectOnboarding = (clearedStepIds, withDrills = Array.isArray(fixture.onboarding?.drills)) => {
            const cleared = new Set(clearedStepIds);
            const nextStep = onboardingStepIds.find(stepId => !cleared.has(stepId)) ?? null;
            const projection = {
                completed: nextStep === null,
                next_step: nextStep,
                steps: onboardingStepIds.map(stepId => ({
                    step_id: stepId,
                    current: stepId === nextStep,
                    completed: cleared.has(stepId)
                })),
                pending_keyword_unlock: fixture.onboarding?.pending_keyword_unlock ?? null,
                idempotent_replay: false
            };
            if (withDrills) projection.drills = buildDrillProjection(nextStep === null);
            return projection;
        };
        wireCardIds = new Map(pack.cards.map(card => [card.id, card.spec_number]));

        const cardsTag = document.createElement("script");
        cardsTag.type = "application/json";
        cardsTag.id = "cards-v2";
        cardsTag.dataset.sourceSha256 = pack.manifest.source_cards_sha256;
        cardsTag.dataset.gameplayContentHash = pack.gameplay_content_hash;
        cardsTag.textContent = cardsText;
        document.head.appendChild(cardsTag);
        const rulesTag = document.createElement("script");
        rulesTag.type = "application/json";
        rulesTag.id = "rules-v2";
        rulesTag.dataset.sourceSha256 = pack.rules_source_sha256;
        rulesTag.dataset.gameplayContentHash = pack.gameplay_content_hash;
        rulesTag.textContent = rulesText;
        document.head.appendChild(rulesTag);

        const assets = new Map(launchManifest.assets.map(asset => [asset.id, asset.url]));
        




        const assetsByPath = new Map(launchManifest.assets.map(asset => [`/${asset.relativePath}`, asset.url]));
        const bundles = new Map(launchManifest.bundles.map(bundle => [bundle.id, bundle]));
        const admittedBundles = new Set(["shell"]);
        const holdMatchAssetAdmission = async () => {
            fixture.matchAssetAdmissionStarted = true;
            await new Promise(resolve => { fixture.releaseMatchAssetAdmission = resolve; });
            fixture.releaseMatchAssetAdmission = null;
        };
        const admitBundle = bundleId => {
            const bundle = bundles.get(bundleId);
            if (!bundle) throw new Error(`Unknown fixture launch bundle ${bundleId}.`);
            for (const dependency of bundle.dependsOn || []) admitBundle(dependency);
            admittedBundles.add(bundleId);
            return { assetCount: bundle.assetIds?.length || 0 };
        };
        



        fixture.idlePrefetch = { calls: [], arenaIds: [], pictures: null, figures: null, deck: null, held: false };
        


        fixture.launchLocaleAsks = [];
        


        fixture.routeModuleAsks = [];
        const launchLocaleHeld = locale => Boolean(window.HypeRivalsLaunchI18n?.locales?.[locale]);
        


        const requestedPlatformLocale = String(fixtureSearch.get("platform_locale") || "");
        fixture.platformLocale = /^[a-z]{2}(?:-Hant)?$/.test(requestedPlatformLocale) ? requestedPlatformLocale : null;
        





        const LEAVE_HOLD_MS = 15_000;
        let pageLeaving = null;
        const pageStays = () => {
            const leaving = pageLeaving;
            if (!leaving) return;
            pageLeaving = null;
            clearTimeout(leaving.timer);
            window.removeEventListener("pageshow", onPageLifecycle);
            leaving.stay();
        };
        function onPageLifecycle(event) {
            if (event.type === "pageshow") {
                if (event.persisted) pageStays();
                return;
            }
            let leaving = pageLeaving;
            if (!leaving) {
                let stay = null;
                const stays = new Promise(resolve => { stay = resolve; });
                leaving = pageLeaving = { stays, stay, timer: 0 };
            }
            clearTimeout(leaving.timer);
            if (event.type === "pagehide") {
                window.addEventListener("pageshow", onPageLifecycle);
                return;
            }
            leaving.timer = setTimeout(() => { leaving.timer = setTimeout(pageStays, LEAVE_HOLD_MS); }, 0);
        }
        for (const type of ["beforeunload", "pagehide"]) window.addEventListener(type, onPageLifecycle);
        const whileStaying = async step => {
            for (;;) {
                if (pageLeaving) await pageLeaving.stays;
                try {
                    return await step();
                } catch (error) {
                    if (!pageLeaving) throw error;
                }
            }
        };
        window.HypeRivalsLaunchPreloader = Object.freeze({
            manifest: launchManifest,
            platformLocale() { return fixture.platformLocale; },
            ensureLaunchLocale(locale) {
                fixture.launchLocaleAsks.push(locale);
                if (launchLocaleHeld(locale)) return Promise.resolve(true);
                if (!/^[a-z]{2}(?:-Hant)?$/.test(String(locale))) return Promise.resolve(false);
                return new Promise(resolve => {
                    const script = document.createElement("script");
                    script.src = `/js/rivals-launch-i18n.${locale}.js`;
                    script.onload = () => resolve(launchLocaleHeld(locale));
                    script.onerror = () => resolve(false);
                    document.head.appendChild(script);
                });
            },
            

            stylesheetRescue() {
                const planted = window.__fixtureStylesheetRescue;
                return planted && typeof planted === "object" ? Object.freeze({ ...planted }) : null;
            },
            ensureRouteModule(descriptor) {
                fixture.routeModuleAsks.push(String(descriptor?.path || ""));
                const effects = descriptor?.path === "/js/rivals-route-fx.js";
                if (effects && fxModuleMode === "missing") {
                    return Promise.reject(Object.assign(new Error(`app_script_load: ${descriptor.path}`), {
                        name: "RivalsLaunchAssetError", code: "app_script_load", detail: descriptor.path,
                        httpStatus: 0, retryAfterMs: 0, causeCode: "", scriptUrl: new URL(descriptor.path, location.href).href
                    }));
                }
                const said = () => globalThis[descriptor?.generationKey] === descriptor?.generationValue;
                if (said()) return Promise.resolve(true);
                if (!/^\/js\/rivals-route-[a-z]+\.js$/.test(String(descriptor?.path))) return Promise.reject(new Error("route_module_descriptor"));
                return (effects && fxModuleHeld || Promise.resolve()).then(() => whileStaying(() => new Promise((resolve, reject) => {
                    const script = document.createElement("script");
                    script.src = descriptor.path;
                    script.onload = () => said() ? resolve(true) : reject(new Error("route_module_generation"));
                    


                    script.onerror = () => {
                        script.remove();
                        reject(Object.assign(new Error(`app_script_load: ${descriptor.path}`), {
                            name: "RivalsLaunchAssetError", code: "app_script_load", detail: descriptor.path,
                            httpStatus: 0, retryAfterMs: 0, causeCode: "", scriptUrl: script.src
                        }));
                    };
                    document.head.appendChild(script);
                })));
            },
            planDeferredPrefetch(plan) {
                fixture.idlePrefetch.calls.push("plan");
                fixture.idlePrefetch.arenaIds = Array.from(plan?.arenaIds || []);
                fixture.idlePrefetch.pictures = typeof plan?.pictures === "function" ? plan.pictures : null;
                fixture.idlePrefetch.figures = typeof plan?.figures === "function" ? plan.figures : null;
                
                fixture.idlePrefetch.deck = typeof plan?.deck === "function" ? plan.deck : null;
            },
            startDeferredPrefetch() { fixture.idlePrefetch.calls.push("start"); },
            holdDeferredPrefetch(held) {
                fixture.idlePrefetch.calls.push(held === true ? "hold" : "release");
                fixture.idlePrefetch.held = held === true;
            },
            assetUrl(assetId) { return assets.get(assetId) || ""; },
            assetUrlByPath(pathname) { return assetsByPath.get(new URL(pathname, location.href).pathname) || ""; },
            status() {
                return {
                    prepared: true,
                    revision: launchManifest.revision,
                    admittedBundles: [...admittedBundles],
                    

                    ...(typeof fixture.idlePrefetch.state === "string" ? { deferredPrefetch: fixture.idlePrefetch.state } : {})
                };
            },
            



            async ensureBundle(bundleId, options = {}) {
                const dynamic = (launchManifest.dynamicBundles || []).find(bundle => bundle.id === bundleId);
                if (!dynamic) return admitBundle(bundleId);
                if (bundleId === "match_arena" && fixture.scenario === "held_match_assets") await holdMatchAssetAdmission();
                admittedBundles.add(bundleId);
                const keyed = dynamic.membersBySelector?.[String(options.arenaId ?? options.selector ?? "")];
                return { assetCount: Array.isArray(keyed) ? keyed.length : (options.assetIds?.length || 0) };
            },
            async ensureAssetIds(assetIds) {
                const ids = Array.from(assetIds || []);
                if (fixture.scenario === "held_match_assets" && ids.some(id => /^ui\.arena\./.test(String(id)))) await holdMatchAssetAdmission();
                return { assetCount: ids.length };
            },
            ensureOptionalGroup(groupId) {
                if (groupId !== "ton") throw new Error(`Unknown fixture optional group ${groupId}.`);
                if (typeof fixture.tonConnect.admittedMember === "function"
                    && window.TON_CONNECT_UI?.TonConnectUI === fixture.tonConnect.admittedMember) {
                    return Promise.resolve({
                        groupId,
                        ready: true,
                        member: fixture.tonConnect.admittedMember
                    });
                }
                if (fixture.tonConnect.ensurePromise) return fixture.tonConnect.ensurePromise;
                fixture.tonConnect.ensureCalls += 1;
                let task;
                task = (async () => {
                    if (fixture.tonConnect.ensureMode === "unavailable") {
                        throw new Error("Fixture TON dependency unavailable.");
                    }
                    let member;
                    if (fixture.tonConnect.ensureMode === "deferred") {
                        await new Promise(resolve => {
                            fixture.tonConnect.releaseEnsure = () => {
                                fixture.tonConnect.releaseEnsure = null;
                                member = installTonConnectUi();
                                resolve();
                            };
                        });
                    } else {
                        member = installTonConnectUi();
                    }
                    fixture.tonConnect.admittedMember = member;
                    return { groupId, ready: true, member };
                })().finally(() => {
                    if (fixture.tonConnect.ensurePromise === task) {
                        fixture.tonConnect.ensurePromise = null;
                    }
                });
                fixture.tonConnect.ensurePromise = task;
                return task;
            },
            ensureCardAssets() { return Promise.resolve(admitBundle("cards_all")); },
            ensureArenaAssets() { return Promise.resolve({ assetCount: 1 }); },
            async ensureMatchAssets() {
                if (fixture.scenario === "held_match_assets") await holdMatchAssetAdmission();
                return { assetCount: 53 };
            },
            async ensureRouteAssets(route) {
                if (route === "home") {
                    homeAssetAdmissionCount += 1;
                    if (fixture.scenario === "cancel_assigned" && homeAssetAdmissionCount > 1) {
                        fixture.homeAssetAdmissionStarted = true;
                        await new Promise(resolve => { fixture.releaseHomeAssetAdmission = resolve; });
                        fixture.releaseHomeAssetAdmission = null;
                    }
                }
                


                const routeBundle = {
                    onboarding: tutorialStepId,
                    collection: "cards_all",
                    trophyroad: "route_trophy_road",
                    tournament: "route_tournament",
                    seasonroad: "route_season_road",
                    house: "route_house",
                    housepage: "route_house",
                    houseedit: "route_house",
                    houserequests: "route_house"
                }[String(route || "").toLowerCase()];
                if (routeBundle) admitBundle(routeBundle);
                return { assetCount: 0 };
            }
        });

        const deck = [
            "shove", "amp_up", "freeze_pop", "rocket_rabbit",
            "spotlight_flick", "encore_flowers", "ghost_conductor", "grand_parade"
        ].map(publicCardId);
        const manifest = {
            content_available: true,
            version: "hype.v2",
            client_pack_version: "hype.v2",
            translation_pack_version: "hype.v2",
            engine: "rivals.realtime.v2",
            content_hash: pack.content_hash,
            translation_content_hash: translationContentHash,
            supported_locales: pack.manifest.supported_locales
        };
        


        const collectionRoadAuthored = [
            { level: 50, items: [{ item_type: "coins", quantity: 2000 }] },
            { level: 100, items: [{ item_type: "gems", quantity: 25 }] },
            { level: 150, items: [{ item_type: "wild_cards", rarity: "common", quantity: 40 }] },
            { level: 200, items: [{ item_type: "coins", quantity: 4000 }] },
            { level: 250, items: [{ item_type: "gems", quantity: 40 }] },
            { level: 300, items: [{ item_type: "wild_cards", rarity: "rare", quantity: 20 }] },
            { level: 350, items: [{ item_type: "coins", quantity: 6000 }] },
            { level: 400, items: [{ item_type: "gems", quantity: 60 }] },
            { level: 450, items: [{ item_type: "wild_cards", rarity: "epic", quantity: 8 }] },
            { level: 500, items: [{ item_type: "coins", quantity: 8000 }] },
            { level: 550, items: [{ item_type: "gems", quantity: 80 }] },
            { level: 600, items: [{ item_type: "wild_cards", rarity: "rare", quantity: 30 }] },
            { level: 650, items: [{ item_type: "coins", quantity: 12000 }] },
            { level: 700, items: [{ item_type: "gems", quantity: 100 }] },
            { level: 750, items: [{ item_type: "wild_cards", rarity: "legendary", quantity: 1 }, { item_type: "coins", quantity: 15000 }] }
        ];
        const bootstrap = {
            player: {
                player_id: "9001",
                display_name: "Bumper Baron",
                public_tag: "#BB01",
                avatar_id: 7,
                auth_provider: "local",
                locale: fixture.serverLocale,
                trophies: rookieGraduateAccount ? 90 : 1450,
                
                seasonal_trophy_start: 14000,
                collection_level: rookieGraduateAccount ? 8 : 203,
                collection_level_rank: 42,
                


                ...(rookieGraduateAccount ? { arena_id: 1 } : {}),
                



                ...(rankedFinishedParam !== null ? { ranked_matches_finished: Number(rankedFinishedParam) } : {})
            },
            

            collection_summary: {
                collection_level: rookieGraduateAccount ? 8 : 203,
                collection_road_milestone_levels: collectionRoadAuthored.map(row => row.level)
            },
            inbox_unread_count: 0,
            




            avatar_catalog: {
                url_template: "/img/rivals/avatars/{shard}/av-{id}.webp",
                catalog_size: 10000,
                shard_count: 100,
                immutable: true
            },
            config_manifest: manifest,
            



            splash: {
                today: { id: "001-rocket-crownline", art: "/img/rivals/splash/001-rocket-crownline.webp?v=5d349e397b255c3dd8c87301b6d590ef9a1520631ec137895071eb38867ada1d", lqip: "/img/rivals/splash/001-rocket-crownline_lqip.webp?v=8bcec32529c278959f864c09a8adde609f21d8c2f6febb6cccc554c7e5185c36" },
                tomorrow: { id: "002-mailman-moonbridge", art: "/img/rivals/splash/002-mailman-moonbridge.webp?v=869659961ad50ea06e45eefec3bed542c96f02e0d425fd61e320cbd7657ed15a", lqip: "/img/rivals/splash/002-mailman-moonbridge_lqip.webp?v=211298903504688034ba2ac5417d4591b66d3e73c14810907c421ab2d2a068b2" },
                rotates_at: Date.UTC(2026, 7, 32)
            },
            ...(offersParam ? { offers: {
                on: true, products: true, personal: true,
                personal_switch: { on: true, locked: false },
                families: { for_you: true, coins_short: true, encore_ladder: true },
                poster: null, coins_per_gem: 15, gem_pack: { gems: 550, cents: 499 }
            } } : {})
        };
        fixture.bootstrap = bootstrap;
        const inventory = {
            wallet: { coins: 12500, gems: 350, wild_cards: { common: 10, rare: 5, epic: 2, legendary: 1 } },
            cards: pack.cards.map(card => ({
                card_id: card.spec_number,
                unlocked: true,
                level: 9,
                copies: 20,
                next_upgrade: { required_copies: 40, coin_cost: 1000, gem_cost_for_missing_copies: 60 }
            })),
            


            loadouts: [{ loadout_id: 1, active: true, version: 1, card_ids: deck }],
            summary: { active_loadout_id: 1, starter_loadout_id: 1, max_loadouts: 7 },
            

            ...(emoteFixture ? { emotes_owned: emoteFixture.owned } : {}),
            ...(emoteFixture?.order ? { emote_order: emoteFixture.order } : {})
        };
        




        if (emoteFixture) Object.defineProperty(inventory, "emote_order", { enumerable: true, get: () => emoteFixture.effectiveOrder() });
        



        if (fixtureSearch.get("avatars_owned") !== "absent") {
            Object.defineProperty(inventory, "avatars_owned", {
                enumerable: true,
                get: () => [...new Set((fixture.avatars?.owned_avatars || []).map(row => Number(row.avatar_id)))].sort((a, b) => a - b)
            });
        }
        


        const profile = {
            best_trophies: 1600, matches: 120, wins: 68, current_win_streak: 3,
            recent_results: ["win", "win", "win", "loss", "win", "draw"]
        };
        



        fixture.profile = profile;
        fixture.bootstrapPlayer = bootstrap.player;
        
        if (accountScenario) {
            const accountState = readAccountFixture();
            const standingId = accountState.session?.player_id;
            if (standingId && accountState.players[standingId]) {
                bootstrap.player.player_id = String(standingId);
                bootstrap.player.auth_provider = accountState.players[standingId].provider;
            }
        }
        

        window.__houseFixture?.install({ bootstrap, serverNowMs: fixtureServerNowMs });
        fixture.house = window.__houseFixture || null;
        

        bootstrap.match_board = "park";
        



        {
            
            const matchRenderer = new URLSearchParams(location.search).get("match_renderer") ?? globalThis.__fixtureMatchRenderer ?? null;
            


            const celebrate = new URLSearchParams(location.search).get("celebrate") === "0" ? "" : "1";
            

            const fps = new URLSearchParams(location.search).get("fps") ?? "";
            if (matchRenderer === "gpu") bootstrap.match_renderer = { surface: "gpu", why: "test", webgpu: "", canvas: "", lighter: "all", celebrate, fps };
            else if (matchRenderer === "kill") bootstrap.match_renderer = { surface: "canvas", why: "kill", webgpu: "", canvas: "" };
            else if (matchRenderer === "control") bootstrap.match_renderer = { surface: "canvas", why: "share", webgpu: "", canvas: "" };
            else if (matchRenderer === "off") bootstrap.match_renderer = { surface: "canvas", why: "off", webgpu: "", canvas: "" };
            
            else if (matchRenderer === "ahead") bootstrap.match_renderer = { surface: "canvas", why: "off", webgpu: "", canvas: "", scale: "", lighter: "", ahead: "1" };
        }
        const inbox = { messages: [], unread_count: 0 };
        

        fixture.inbox = inbox;
        const chests = { chests: [] };
        const accountNotificationsOn = accountScenario && (() => {
            const accountState = readAccountFixture();
            return accountState.players[accountState.session?.player_id || ""]?.notif === true;
        })();
        const notifications = {
            external_enabled: telegramNotificationScenario || webNotificationScenario || accountNotificationsOn,
            telegram_bot_enabled: webNotificationScenario,
            firebase_web_push_enabled: telegramNotificationScenario || webNotificationScenario || accountNotificationsOn,
            rival_emotes_disabled: false,
            local_utc_offset_minutes: storedNotificationOffset,
            quiet_hours_local_start: "22:00",
            quiet_hours_local_end: "08:00"
        };
        




        fixture.notificationSettings = notifications;
        fixture.notificationSettingsServed = { ...notifications };
        const activeTutorialScenario = fixture.scenario === "active_tutorial" || fixture.scenario === "active_tutorial_completed";
        const keywordUnlockScenario = fixture.scenario === "keyword_unlock";
        const tutorialScenario = fixture.scenario === "queued_tutorial"
            || activeTutorialScenario
            || activeDrillScenario;
        const tutorialMatchScenario = tutorialScenario || Boolean(fixture.queueConflictKey);
        const tutorialCompleted = fixture.scenario === "active_tutorial_completed";
        
        
        
        
        const clearedLadder = pack.tutorials.map(entry => ({
            step_id: entry.step_id,
            current: false,
            completed: true
        }));
        const onboarding = keywordUnlockScenario
            ? { completed: true, next_step: null, steps: [], pending_keyword_unlock: { ...pack.keyword_unlocks[0] } }
            
            
            
            : firstRunScenario
            ? projectOnboarding([], true)
            : activeDrillScenario
            ? projectOnboarding(onboardingStepIds, true)
            : tutorialCompleted
            ? { completed: true, next_step: null, steps: clearedLadder, pending_keyword_unlock: null }
            : tutorialScenario
            ? { completed: false, next_step: tutorialStepId, steps: [{ step_id: tutorialStepId, current: true, completed: false }] }
            : { completed: true, next_step: null, steps: [] };
        fixture.onboarding = onboarding;
        bootstrap.onboarding = onboarding;
        bootstrap.queued_chests = chests;
        bootstrap.active_match = activeTutorialScenario || activeDrillScenario || (liveMatchScenario && fixture.liveMatchActive)
            ? { match_id: MATCH_ID }
            : null;
        const season = {
            season_id: 1,
            season_key: "fixture-season",
            name_key: "rivals.season.season_002_splashdown_showdown.name",
            end_utc: fixtureServerUtc(7 * 86_400_000),
            progress: 3,
            next_threshold_progress: 4,
            pass_owned: false,
            thresholds: [{ progress: 1, unlocked: true, free_claimed: true, premium_claimed: false, free_reward: { items: [] }, premium_reward: { items: [] } }],
            bonus_vault: { available_claims: 0, next_progress: 0, claimed: 0 }
        };
        const tournament = {
            tournament: {
                ...(fixture.requestBudgetEnabled ? { tournament_id: 101, arena_id: 4, state: "active" } : {}),
                name_key: "rivals.ui.tournament",
                eligible_entries: 20,
                




                rank_rewards: {
                    eligible_entries: 20,
                    paid_rank_cutoff: 10,
                    tiers: [
                        { tier_id: "base_rank_1_150", max_rank: 1, gems: 150 },
                        { tier_id: "base_rank_3_60", max_rank: 3, gems: 60 },
                        { tier_id: "base_paid_top_100_00_5", max_rank: 10, gems: 5 }
                    ]
                },
                end_utc: fixtureServerUtc(3 * 86_400_000)
            },
            entries: [],
            own_entry: {
                rank: 1,
                display_name: "Bumper Baron",
                avatar_id: 7,
                tournament_points: 0,
                rank_reward_gems: 150,
                rank_reward_tier: "base_rank_1_150",
                is_self: true
            }
        };
        

        fixture.tournamentPayload = tournament;
        const store = {
            content_hash: pack.content_hash,
            offers: [
                {
                    offer_id: 1,
                    offer_key: "fixture-exact-spend",
                    offer_type: "wild_cards",
                    deterministic: true,
                    enabled: true,
                    available: true,
                    requires_provider_payment: false,
                    title_key: "rivals.ui.wild_cards",
                    description_key: "rivals.ui.wild_cards_short_help",
                    resolved_prices: [{ currency: "GEMS", amount: 75, display_text: "75" }],
                    rewards: { items: [{ item_type: "wild_cards", rarity: "common", quantity: 5 }] }
                },
                {
                    offer_id: 2,
                    offer_key: "fixture-exact-spend-alt",
                    offer_type: "coin_pack",
                    deterministic: true,
                    enabled: true,
                    available: true,
                    requires_provider_payment: false,
                    title_key: "rivals.ui.coins",
                    description_key: "rivals.ui.coins",
                    resolved_prices: [{ currency: "GEMS", amount: 25, display_text: "25" }],
                    rewards: { items: [{ item_type: "coins", quantity: 250 }] }
                },
                {
                    offer_id: 3,
                    offer_key: "fixture-telegram-provider",
                    offer_type: "wild_cards",
                    deterministic: true,
                    enabled: true,
                    available: true,
                    requires_provider_payment: true,
                    title_key: "rivals.ui.wild_cards",
                    description_key: "rivals.ui.wild_cards_short_help",
                    rewards: { items: [{ item_type: "wild_cards", rarity: "rare", quantity: 5 }] }
                },
                {
                    offer_id: 4,
                    offer_key: "fixture-unavailable-provider",
                    offer_type: "wild_cards",
                    deterministic: true,
                    enabled: true,
                    available: false,
                    requires_provider_payment: true,
                    title_key: "rivals.ui.wild_cards",
                    description_key: "rivals.ui.wild_cards_short_help",
                    resolved_prices: [{ currency: "USD", amount: 4.99, display_text: "$4.99" }],
                    rewards: { items: [{ item_type: "wild_cards", rarity: "epic", quantity: 5 }] }
                }
            ]
        };
        fixture.store = store;
        for (const [offerId, limits] of Object.entries(fixture.modeledPurchaseLimits)) {
            const limited = store.offers.find(row => String(row.offer_id) === offerId);
            if (limited) limited.purchase_limits = limits;
        }
        fixture.contentHash = pack.content_hash;
        fixture.season = season;
        fixture.chestQueue = chests;
        fixture.inventoryProjection = inventory;
        fixture.rewardMeters = {};
        


        fixture.roadClaims = { trophy_road: 0, collection_road: 0 };

        















        fixture.referralRules = {
            join_coins: 300,
            activation_chest_key: "encore_chest",
            activation_gems: 50,
            activation_trophy_gate: 300,
            activation_gem_cap: 50,
            pass_gems: 150,
            welcome_chest_key: "encore_chest",
            welcome_coins: 500
        };
        fixture.referral = {
            code: "swiftmoth042",
            links: {
                telegram: "https://hyperivals.app/r/swiftmoth042",
                web: "https://hyperivals.app/r/swiftmoth042"
            },
            rules: fixture.referralRules,
            counts: { joined: 3, activated: 1, activated_gem_paid: 1, pending: 2 },
            ladder: [
                { threshold: 1, state: "claimed", reward: { items: [{ item_type: "avatar", item_id: "", rarity: "", quantity: 1 }] } },
                { threshold: 3, state: "claimable", reward: { items: [{ item_type: "chest", item_id: "spotlight_chest", rarity: "", quantity: 1 }] } },
                { threshold: 5, state: "locked", reward: { items: [{ item_type: "gems", item_id: "", rarity: "", quantity: 200 }] } },
                { threshold: 10, state: "locked", reward: { items: [{ item_type: "avatar", item_id: "", rarity: "", quantity: 1 }, { item_type: "chest", item_id: "standing_ovation_chest", rarity: "", quantity: 1 }] } },
                { threshold: 25, state: "locked", reward: { items: [{ item_type: "emote", item_id: "10", rarity: "", quantity: 1 }, { item_type: "gems", item_id: "", rarity: "", quantity: 500 }] } },
                { threshold: 50, state: "locked", reward: { items: [{ item_type: "chest", item_id: "headliner_chest", rarity: "", quantity: 1 }, { item_type: "wild_cards", item_id: "", rarity: "legendary", quantity: 1 }] } }
            ],
            rivals: [
                {
                    display_name: "Neon Marmoset", avatar_id: 31, public_tag: "brightowl117",
                    stage: "activated", activated: true, pass: false, gems_paid: true,
                    joined_utc: fixtureServerUtc(-6 * 86_400_000), activated_utc: fixtureServerUtc(-2 * 86_400_000)
                },
                {
                    display_name: "Paper Lantern", avatar_id: 88, public_tag: "quietfern203",
                    stage: "waiting_first_show", activated: false, pass: false, gems_paid: false,
                    joined_utc: fixtureServerUtc(-3 * 86_400_000), activated_utc: null
                },
                {
                    display_name: "Copper Wren", avatar_id: null, public_tag: "amberkite908",
                    stage: "waiting_identity", activated: false, pass: false, gems_paid: false,
                    joined_utc: null, activated_utc: null
                }
            ],
            attach: { eligible: true },
            welcome_pack: { state: "none", from_display_name: "", from_avatar_id: null }
        };
        

        bootstrap.referral = {
            enabled: true,
            state: "none",
            from_display_name: "",
            from_avatar_id: null,
            ladder_claimable: 1
        };

        































        fixture.friendly = {
            

            viewerIsSender: true,
            

            senderTag: "bumperbaro606",
            receiverTag: "brightowl117",
            



            receiverPlayed: true,
            requestId: "7301",
            state: "accepted",
            mode: "casting_call",
            


            open: true,
            board: [...FRIENDLY_DRAFT_BOARD],
            


            picks: FRIENDLY_DRAFT_BOARD.filter((_, index) => index % 5 === 0).slice(0, 7),
            deadlineUtc: null,
            deadlineOffsetMs: 9_000,
            createdOffsetMs: -4 * 3_600_000,
            expiresOffsetMs: 44 * 3_600_000,
            matchId: null,
            





            matchSettled: false,
            

            cancelledByTag: null,
            



            startRefusal: null,
            


            legacyTerminalOpen: false,
            




            tdPicks: [],
            tdSeed: 7301,
            tdDeadlineOffsetMs: 12_000,
            

            ppDeadlineOffsetMs: 20_000,
            



            heldOpening: false,
            



            openingAnchorUtc: null,
            shownUp: {},
            withdrawnFor: [],
            rival: {
                public_tag: "brightowl117",
                display_name: "Neon Marmoset",
                avatar_id: 31,
                trophies: 1620,
                collection_level: 214,
                arena_id: 5
            },
            




            viewer: {
                public_tag: "bumperbaro606",
                display_name: bootstrap.player.display_name,
                avatar_id: bootstrap.player.avatar_id,
                trophies: bootstrap.player.trophies,
                collection_level: bootstrap.player.collection_level,
                arena_id: 5
            },
            



            presence: { here: true, in_game: true, last_seen_utc: fixtureServerUtc(-15_000) },
            presenceByTag: {
                bumperbaro606: { here: true, in_game: true, last_seen_utc: fixtureServerUtc(-15_000) },
                brightowl117: { here: true, in_game: true, last_seen_utc: fixtureServerUtc(-15_000) }
            },
            







            meetings: [
                { match_id: "friendly-9104", outcome: "win", self_ovations: 3, rival_ovations: 0, mode: "casting_call", duration_ms: 132_000, played_utc: fixtureServerUtc(-1 * 86_400_000) },
                { match_id: "friendly-9101", outcome: "win", self_ovations: 2, rival_ovations: 1, mode: "casting_call", duration_ms: 168_000, played_utc: fixtureServerUtc(-2 * 86_400_000) },
                { match_id: "friendly-9102", outcome: "loss", self_ovations: 0, rival_ovations: 2, mode: "own_deck", duration_ms: 141_000, played_utc: fixtureServerUtc(-5 * 86_400_000) },
                { match_id: "friendly-9103", outcome: "draw", self_ovations: 1, rival_ovations: 1, mode: "casting_call", duration_ms: 180_000, played_utc: fixtureServerUtc(-9 * 86_400_000) }
            ],
            blocked: false,
            rankTitleKey: "rivals.leaderboard.rank_title.042"
        };

        













        const friendlyMutableKeys = Object.freeze([
            "requestId", "state", "mode", "senderTag", "receiverTag", "receiverPlayed", "open",
            "picks", "deadlineUtc", "matchId", "matchSettled", "cancelledByTag", "presenceByTag",
            "meetings", "blocked", "createdOffsetMs", "expiresOffsetMs", "startRefusal",
            "legacyTerminalOpen", "tdPicks", "tdSeed", "heldOpening", "openingAnchorUtc", "shownUp", "withdrawnFor"
        ]);
        


        fixture.friendlyPickIsSenders = FRIENDLY_PICK_IS_SENDERS;
        


        fixture.tripleDraftOffer = (seat, round) => tripleDraftOffer(fixture.friendly.tdSeed, seat, round);
        fixture.tripleDraftAutoPick = (seat, round) => tripleDraftAutoPick(fixture.friendly.tdSeed, seat, round);
        fixture.tripleDraftSlots = log => tripleDraftSlots(log === undefined ? fixture.friendly.tdPicks : log);
        




        fixture.tripleDraftRow = ({ round = 1, senderPicked = false, receiverPicked = false, complete = false,
            seed = fixture.friendly.tdSeed } = {}) => {
            const log = [];
            const through = complete ? FRIENDLY_TDRAFT_ROUNDS : Math.max(0, Math.min(FRIENDLY_TDRAFT_ROUNDS, round) - 1);
            for (let index = 0; index < through; index += 1) {
                for (const seat of [0, 1]) log.push({ seat, round: index, card: tripleDraftOffer(seed, seat, index)[(index + seat) % 3] });
            }
            if (!complete) {
                if (senderPicked) log.push({ seat: 0, round: through, card: tripleDraftOffer(seed, 0, through)[1] });
                if (receiverPicked) log.push({ seat: 1, round: through, card: tripleDraftOffer(seed, 1, through)[2] });
            }
            return {
                mode: "triple_draft", state: "accepted", receiverPlayed: true, open: !complete,
                tdPicks: log, tdSeed: seed, picks: [], deadlineUtc: null,
                matchId: null, matchSettled: false, cancelledByTag: null
            };
        };
        


        fixture.pickAndPassPairs = () => pickAndPassPairs(fixture.friendly.tdSeed);
        fixture.pickAndPassPair = (seat, round) => pickAndPassPair(fixture.friendly.tdSeed, seat, round);
        fixture.pickAndPassAutoPick = (seat, round) => pickAndPassAutoPick(fixture.friendly.tdSeed, seat, round);
        fixture.pickAndPassSlots = log => pickAndPassSlots(log === undefined ? fixture.friendly.tdPicks : log);
        fixture.pickAndPassDecks = log => pickAndPassDecks(fixture.friendly.tdSeed,
            pickAndPassSlots(log === undefined ? fixture.friendly.tdPicks : log));
        


        fixture.pickAndPassRow = ({ sender = 0, receiver = 0, seed = fixture.friendly.tdSeed } = {}) => {
            const log = [];
            for (let round = 0; round < Math.min(FRIENDLY_PP_ROUNDS, sender); round += 1) {
                log.push({ seat: 0, round, card: pickAndPassPair(seed, 0, round)[1] });
            }
            for (let round = 0; round < Math.min(FRIENDLY_PP_ROUNDS, receiver); round += 1) {
                log.push({ seat: 1, round, card: pickAndPassPair(seed, 1, round)[0] });
            }
            const complete = sender >= FRIENDLY_PP_ROUNDS && receiver >= FRIENDLY_PP_ROUNDS;
            return {
                mode: "pick_and_pass", state: "accepted", receiverPlayed: true, open: !complete,
                tdPicks: log, tdSeed: seed, picks: [], deadlineUtc: null,
                matchId: null, matchSettled: false, cancelledByTag: null
            };
        };
        

        fixture.friendlyNextRequestId = 7302;
        fixture.friendlyNextMatchId = 8401;
        




        fixture.friendlyCancels = {};
        const friendlyCancelKey = (actorTag, otherTag) => `${actorTag}>${otherTag}`;
        


        const friendlyCooldownNowMs = () => fixtureServerUtc();
        



        function friendlyHoldEndsMs(kept, nowMs, cancelAtMs = null) {
            const instants = kept.map(entry => entry.at);
            if (cancelAtMs !== null) instants.push(cancelAtMs);
            if (instants.length < FRIENDLY_CANCEL_COOLDOWN_CANCELS) return null;
            const last = instants.slice(-FRIENDLY_CANCEL_COOLDOWN_CANCELS);
            const newest = last[last.length - 1];
            if (newest - last[0] > FRIENDLY_CANCEL_COOLDOWN_WINDOW_MS) return null;
            const endsMs = newest + FRIENDLY_CANCEL_COOLDOWN_WINDOW_MS;
            return nowMs < endsMs ? endsMs : null;
        }
        

        function friendlyKeptCancels(actorTag, otherTag, nowMs) {
            const kept = fixture.friendlyCancels[friendlyCancelKey(actorTag, otherTag)] || [];
            return kept.length && nowMs - kept[kept.length - 1].at > FRIENDLY_CANCEL_COOLDOWN_WINDOW_MS ? [] : kept;
        }
        function friendlyRecordCancel(actorTag, otherTag, requestId, nowMs) {
            const kept = friendlyKeptCancels(actorTag, otherTag, nowMs);
            if (kept.some(entry => entry.requestId === String(requestId))) return;
            fixture.friendlyCancels[friendlyCancelKey(actorTag, otherTag)] = [...kept, { requestId: String(requestId), at: nowMs }]
                .slice(-FRIENDLY_CANCEL_COOLDOWN_CANCELS);
        }
        function friendlyCancelCooldownEndsMs(actorTag, otherTag, nowMs) {
            return friendlyHoldEndsMs(friendlyKeptCancels(actorTag, otherTag, nowMs), nowMs);
        }
        




        fixture.friendlyWithholdStanding = false;
        function friendlyCancelStanding(actorTag, otherTag, nowMs, { forPairRead = false } = {}) {
            if (forPairRead && fixture.friendlyWithholdStanding === true) {
                return { challenge_cooldown_ends_utc: null, next_cancel_starts_cooldown: false };
            }
            const kept = friendlyKeptCancels(actorTag, otherTag, nowMs);
            return {
                challenge_cooldown_ends_utc: friendlyHoldEndsMs(kept, nowMs),
                next_cancel_starts_cooldown: friendlyHoldEndsMs(kept, nowMs, nowMs) !== null
            };
        }
        



        fixture.friendlyAgeCancels = ms => {
            for (const key of Object.keys(fixture.friendlyCancels)) {
                fixture.friendlyCancels[key] = fixture.friendlyCancels[key]
                    .map(entry => ({ ...entry, at: entry.at - Number(ms) }));
            }
        };
        const friendlyStore = () => (typeof window.__harnessFriendlyPairStore === "function"
            ? window.__harnessFriendlyPairStore
            : null);
        function friendlyRowSnapshot() {
            const row = {};
            for (const key of friendlyMutableKeys) row[key] = fixture.friendly[key];
            return JSON.stringify(row);
        }
        






        let friendlyLoadedRow = null;
        











        let friendlyQueue = Promise.resolve();
        function friendlyExclusive(work) {
            const run = friendlyQueue.then(work, work);
            friendlyQueue = run.then(() => undefined, () => undefined);
            return run;
        }
        async function friendlyReplaceRow() {
            const store = friendlyStore();
            if (!store) return;
            await store("write", friendlyRowSnapshot());
            friendlyLoadedRow = JSON.parse(friendlyRowSnapshot());
        }
        async function friendlyCommitRow() {
            const store = friendlyStore();
            if (!store) return;
            if (!friendlyLoadedRow) { await friendlyReplaceRow(); return; }
            const current = JSON.parse(friendlyRowSnapshot());
            const set = {}, presence = {};
            let appendPicks = [], appendTdPicks = [];
            for (const key of friendlyMutableKeys) {
                if (JSON.stringify(current[key]) === JSON.stringify(friendlyLoadedRow[key])) continue;
                if (key === "presenceByTag" && current[key] && typeof current[key] === "object") {
                    

                    const before = friendlyLoadedRow[key] || {};
                    for (const tag of Object.keys(current[key])) {
                        if (JSON.stringify(current[key][tag]) !== JSON.stringify(before[tag])) presence[tag] = current[key][tag];
                    }
                    continue;
                }
                const before = friendlyLoadedRow[key];
                if (key === "picks" && Array.isArray(current[key]) && Array.isArray(before)
                    && current[key].length > before.length
                    && before.every((pick, index) => JSON.stringify(pick) === JSON.stringify(current[key][index]))) {
                    


                    appendPicks = current[key].slice(before.length);
                    continue;
                }
                


                if (key === "tdPicks" && Array.isArray(current[key]) && Array.isArray(before)
                    && current[key].length > before.length
                    && before.every((pick, index) => JSON.stringify(pick) === JSON.stringify(current[key][index]))) {
                    appendTdPicks = current[key].slice(before.length);
                    continue;
                }
                set[key] = current[key];
            }
            friendlyLoadedRow = current;
            if (!Object.keys(set).length && !Object.keys(presence).length && !appendPicks.length && !appendTdPicks.length) return;
            

            if (await store("merge", JSON.stringify({ set, presence, appendPicks, appendTdPicks })) !== "merged") {
                await store("write", friendlyRowSnapshot());
            }
        }
        



        fixture.friendlyPublish = staged => friendlyExclusive(async () => {
            if (staged) Object.assign(fixture.friendly, staged);
            await friendlyReplaceRow();
        });
        


        fixture.friendlyAmend = patch => friendlyExclusive(async () => {
            await friendlyLoadRow();
            Object.assign(fixture.friendly, patch);
            await friendlyCommitRow();
        });
        






        fixture.friendlyHolds = [];
        
        fixture.friendlyUnblockRequests = [];
        
        fixture.friendlyBlockRequests = [];
        fixture.holdFriendlyRoute = (method, routeFragment, options = {}) => {
            let release = null;
            const hold = {
                method: String(method), fragment: String(routeFragment), beforeWork: options.beforeWork === true,
                hit: false, released: false, answered: false
            };
            hold.gate = new Promise(resolve => { release = resolve; });
            hold.release = () => { hold.released = true; release(); };
            fixture.friendlyHolds.push(hold);
            return hold;
        };
        async function friendlyAnswerWithHold(method, route, work) {
            const hold = fixture.friendlyHolds.find(entry => !entry.hit
                && entry.method === method && route.includes(entry.fragment));
            if (hold) hold.hit = true;
            if (hold?.beforeWork) await hold.gate;
            const answer = await work();
            if (hold && !hold.beforeWork) await hold.gate;
            if (hold) hold.answered = true;
            return answer;
        }
        async function friendlyLoadRow() {
            const store = friendlyStore();
            if (!store) return fixture.friendly;
            const raw = await store("read", null);
            if (!raw) { await friendlyReplaceRow(); return fixture.friendly; }
            const shared = JSON.parse(raw);
            for (const key of friendlyMutableKeys) {
                if (Object.hasOwn(shared, key)) fixture.friendly[key] = shared[key];
            }
            friendlyLoadedRow = JSON.parse(friendlyRowSnapshot());
            return fixture.friendly;
        }

        
        function friendlySeatTag(which) {
            return which === "receiver" ? fixture.friendly.receiverTag : fixture.friendly.senderTag;
        }
        function friendlyViewerTag() {
            if (requestedFriendlyViewer === "sender" || requestedFriendlyViewer === "receiver") {
                return friendlySeatTag(requestedFriendlyViewer);
            }
            if (requestedFriendlyViewer) return requestedFriendlyViewer;
            return friendlySeatTag(fixture.friendly.viewerIsSender !== false ? "sender" : "receiver");
        }
        function friendlyPeerTagOf(tag) {
            return tag === fixture.friendly.receiverTag
                ? fixture.friendly.senderTag
                : fixture.friendly.receiverTag;
        }
        

        const friendlyStateIsActive = state => state === "open" || state === "accepted";
        



        const friendlyMatchStillRunning = () =>
            fixture.friendly.state === "live" && fixture.friendly.matchSettled !== true;
        const friendlyWireState = () =>
            fixture.friendly.state === "live" && !friendlyMatchStillRunning()
                ? "played"
                : fixture.friendly.state;
        


        function friendlyPlayerRow(tag) {
            

            if (tag === fixture.friendly.viewer.public_tag) return { ...fixture.friendly.viewer };
            if (tag === fixture.friendly.rival.public_tag) return { ...fixture.friendly.rival };
            return { ...fixture.friendly.rival, public_tag: tag };
        }
        function friendlyLeaseOf(tag) {
            const lease = fixture.friendly.presenceByTag?.[tag];
            return lease ? { ...lease } : { ...fixture.friendly.presence };
        }
        



        function friendlyPresenceDisclosed(viewerTag) {
            if ((fixture.friendly.meetings || []).length > 0) return true;
            return Boolean(fixture.friendly.requestId)
                && friendlyStateIsActive(fixture.friendly.state)
                && fixture.friendly.senderTag !== viewerTag;
        }
        


        function friendlyCanStart(viewerTag) {
            const friendly = fixture.friendly;
            if (!friendly.requestId || !friendlyStateIsActive(friendly.state)) return false;
            if (!friendlyLeaseOf(friendlyPeerTagOf(viewerTag)).here) return false;
            const viewerIsReceiver = viewerTag === friendly.receiverTag;
            return viewerIsReceiver || friendly.receiverPlayed === true;
        }
        







        function friendlyDraftProjection(viewerTag) {
            const friendly = fixture.friendly;
            if (friendly.mode !== "casting_call") return null;
            const picks = (friendly.picks || []).map(Number);
            const complete = picks.length >= FRIENDLY_DRAFT_TOTAL_PICKS;
            const viewerIsSender = viewerTag !== friendly.receiverTag;
            const senderPicks = picks.filter((_, index) => FRIENDLY_PICK_IS_SENDERS[index]);
            const receiverPicks = picks.filter((_, index) => !FRIENDLY_PICK_IS_SENDERS[index]);
            const legacy = friendly.legacyTerminalOpen === true;
            const open = legacy
                ? friendly.open === true
                : friendly.open === true && friendlyStateIsActive(friendly.state) && !complete;
            const clock = Number.isFinite(friendly.deadlineUtc)
                ? friendly.deadlineUtc
                : fixtureServerUtc(friendly.deadlineOffsetMs);
            return {
                board: friendly.board.map(Number),
                picks,
                your_picks: viewerIsSender ? senderPicks : receiverPicks,
                their_picks: viewerIsSender ? receiverPicks : senderPicks,
                pick_number: picks.length + 1,
                your_turn: legacy
                    ? !complete && FRIENDLY_PICK_IS_SENDERS[picks.length] === viewerIsSender
                    : open && FRIENDLY_PICK_IS_SENDERS[picks.length] === viewerIsSender,
                picks_remaining_this_turn: (legacy ? !complete : open) ? friendlyPicksRemainingInTurn(picks.length) : 0,
                deadline_utc: legacy
                    ? (complete || !open ? null : clock)
                    : (open ? clock : null),
                open,
                complete,
                waiting_for_rival: open && friendlyOpeningWaitsOnRival(viewerTag)
            };
        }
        













        function friendlySettleDraft() {
            const friendly = fixture.friendly;
            const none = { wrote: 0, started: false, refusal: null };
            if (friendly.mode !== "casting_call" || !friendlyStateIsActive(friendly.state)
                || friendly.open !== true || !Number.isFinite(friendly.deadlineUtc)) return none;
            const board = friendly.board.map(Number);
            const picks = (friendly.picks || []).map(Number);
            const now = fixtureServerUtc();
            let deadline = friendly.deadlineUtc;
            let wrote = 0;
            let completedDueUtc = null;
            while (picks.length < FRIENDLY_DRAFT_TOTAL_PICKS && now > deadline + FRIENDLY_DRAFT_PICK_GRACE_MS) {
                picks.push(board.find(card => !picks.includes(card)));
                if (picks.length >= FRIENDLY_DRAFT_TOTAL_PICKS) completedDueUtc = deadline + FRIENDLY_DRAFT_PICK_GRACE_MS;
                deadline += FRIENDLY_DRAFT_PICK_GRACE_MS + FRIENDLY_DRAFT_PICK_WINDOW_MS;
                wrote += 1;
            }
            if (!wrote) return none;
            friendly.picks = picks;
            if (picks.length < FRIENDLY_DRAFT_TOTAL_PICKS) {
                friendly.deadlineUtc = deadline;
                return { ...none, wrote };
            }
            if (now - completedDueUtc > FRIENDLY_DRAFT_LATE_START_SLACK_MS) {
                friendly.open = false;
                friendly.deadlineUtc = null;
                return { wrote, started: false, refusal: null };
            }
            return { wrote, ...friendlyStartDraftedMatch() };
        }
        

        function friendlyStartDraftedMatch() {
            const friendly = fixture.friendly;
            friendly.open = false;
            friendly.deadlineUtc = null;
            if (friendly.startRefusal) return { started: false, refusal: String(friendly.startRefusal) };
            friendly.state = "live";
            friendly.matchId = friendly.matchId || String(fixture.friendlyNextMatchId++);
            return { started: true, refusal: null };
        }

        

        const tripleSeatOf = viewerTag => (viewerTag === fixture.friendly.receiverTag ? 1 : 0);
        function tripleDraftState() {
            const slots = tripleDraftSlots(fixture.friendly.tdPicks);
            const round = tripleDraftCurrentRound(slots);
            return { slots, round, complete: round >= FRIENDLY_TDRAFT_ROUNDS };
        }
        





        function friendlyTripleProjection(viewerTag) {
            const friendly = fixture.friendly;
            if (friendly.mode !== "triple_draft") return null;
            const seat = tripleSeatOf(viewerTag), other = 1 - seat, seed = friendly.tdSeed;
            const { slots, round, complete } = tripleDraftState();
            const open = friendly.open === true && friendlyStateIsActive(friendly.state) && !complete;
            const showOffers = open && round < FRIENDLY_TDRAFT_ROUNDS;
            const clock = Number.isFinite(friendly.deadlineUtc)
                ? friendly.deadlineUtc
                : fixtureServerUtc(friendly.tdDeadlineOffsetMs ?? 12_000);
            



            const yourPicks = [];
            let theirCount = 0;
            for (let index = 0; index < FRIENDLY_TDRAFT_ROUNDS; index += 1) {
                if (slots[2 * index + seat]) yourPicks.push(slots[2 * index + seat]);
                if (slots[2 * index + other]) theirCount += 1;
            }
            const picked = side => complete || (round < FRIENDLY_TDRAFT_ROUNDS && slots[2 * round + side] !== 0);
            return {
                round: Math.min(round, FRIENDLY_TDRAFT_ROUNDS - 1) + 1,
                rounds: FRIENDLY_TDRAFT_ROUNDS,
                your_offer: showOffers ? tripleDraftOffer(seed, seat, round) : [],
                their_offer: showOffers ? tripleDraftOffer(seed, other, round) : [],
                your_picks: yourPicks,
                their_pick_count: theirCount,
                you_picked: picked(seat),
                they_picked: picked(other),
                deadline_utc: open ? clock : null,
                open,
                complete,
                waiting_for_rival: open && friendlyOpeningWaitsOnRival(viewerTag)
            };
        }
        





        function friendlySettleTripleDraft() {
            const friendly = fixture.friendly;
            const none = { wrote: 0, started: false, refusal: null };
            if (friendly.mode !== "triple_draft" || !friendlyStateIsActive(friendly.state)
                || friendly.open !== true || !Number.isFinite(friendly.deadlineUtc)) return none;
            const log = [...(friendly.tdPicks || [])];
            const now = fixtureServerUtc();
            let deadline = friendly.deadlineUtc, wrote = 0, completedDueUtc = null;
            let slots = tripleDraftSlots(log), round = tripleDraftCurrentRound(slots);
            while (round < FRIENDLY_TDRAFT_ROUNDS && now > deadline + FRIENDLY_DRAFT_PICK_GRACE_MS) {
                for (const seat of [0, 1]) {
                    if (slots[2 * round + seat]) continue;
                    log.push({ seat, round, card: tripleDraftAutoPick(friendly.tdSeed, seat, round), auto: true });
                    wrote += 1;
                }
                slots = tripleDraftSlots(log);
                const next = tripleDraftCurrentRound(slots);
                if (next >= FRIENDLY_TDRAFT_ROUNDS) completedDueUtc = deadline + FRIENDLY_DRAFT_PICK_GRACE_MS;
                deadline += FRIENDLY_DRAFT_PICK_GRACE_MS + FRIENDLY_TDRAFT_ROUND_WINDOW_MS;
                round = next;
            }
            if (!wrote) return none;
            friendly.tdPicks = log;
            if (round < FRIENDLY_TDRAFT_ROUNDS) {
                friendly.deadlineUtc = deadline;
                return { ...none, wrote };
            }
            if (now - completedDueUtc > FRIENDLY_DRAFT_LATE_START_SLACK_MS) {
                friendly.open = false;
                friendly.deadlineUtc = null;
                return { wrote, started: false, refusal: null };
            }
            return { wrote, ...friendlyStartDraftedMatch() };
        }
        

        function pickAndPassState() {
            const slots = pickAndPassSlots(fixture.friendly.tdPicks);
            return { slots, complete: slots.every(Boolean) };
        }
        





        function friendlyPickAndPassProjection(viewerTag) {
            const friendly = fixture.friendly;
            if (friendly.mode !== "pick_and_pass") return null;
            const seat = tripleSeatOf(viewerTag), other = 1 - seat, seed = friendly.tdSeed;
            const { slots, complete } = pickAndPassState();
            const round = pickAndPassCurrentRound(slots, seat);
            const youDone = round >= FRIENDLY_PP_ROUNDS;
            const open = friendly.open === true && friendlyStateIsActive(friendly.state) && !complete;
            const clock = Number.isFinite(friendly.deadlineUtc)
                ? friendly.deadlineUtc
                : fixtureServerUtc(friendly.ppDeadlineOffsetMs ?? 20_000);
            const yourPicks = [], youPassed = [];
            let theirCount = 0;
            for (let index = 0; index < FRIENDLY_PP_ROUNDS; index += 1) {
                if (slots[2 * index + seat]) {
                    yourPicks.push(slots[2 * index + seat]);
                    youPassed.push(pickAndPassPassed(seed, slots, seat, index));
                }
                if (slots[2 * index + other]) theirCount += 1;
            }
            return {
                round: Math.min(round, FRIENDLY_PP_ROUNDS - 1) + 1,
                rounds: FRIENDLY_PP_ROUNDS,
                your_pair: open && !youDone ? pickAndPassPair(seed, seat, round) : [],
                your_picks: yourPicks,
                you_passed: youPassed,
                their_pick_count: theirCount,
                you_done: complete || youDone,
                they_done: complete || theirCount >= FRIENDLY_PP_ROUNDS,
                deadline_utc: open ? clock : null,
                open,
                complete,
                waiting_for_rival: open && friendlyOpeningWaitsOnRival(viewerTag)
            };
        }
        

        function friendlyPickAndPassMember(viewerTag) {
            return fixture.friendly.mode === "pick_and_pass" ? { pick_and_pass: friendlyPickAndPassProjection(viewerTag) } : {};
        }
        




        function friendlySettlePickAndPass() {
            const friendly = fixture.friendly;
            const none = { wrote: 0, started: false, refusal: null };
            if (friendly.mode !== "pick_and_pass" || !friendlyStateIsActive(friendly.state)
                || friendly.open !== true || !Number.isFinite(friendly.deadlineUtc)) return none;
            const { slots, complete } = pickAndPassState();
            const now = fixtureServerUtc();
            if (complete || now <= friendly.deadlineUtc + FRIENDLY_DRAFT_PICK_GRACE_MS) return none;
            const log = [...(friendly.tdPicks || [])];
            let wrote = 0;
            for (let round = 0; round < FRIENDLY_PP_ROUNDS; round += 1) {
                for (const seat of [0, 1]) {
                    if (slots[2 * round + seat]) continue;
                    log.push({ seat, round, card: pickAndPassAutoPick(friendly.tdSeed, seat, round), auto: true });
                    wrote += 1;
                }
            }
            friendly.tdPicks = log;
            const completedDueUtc = friendly.deadlineUtc + FRIENDLY_DRAFT_PICK_GRACE_MS;
            if (now - completedDueUtc > FRIENDLY_DRAFT_LATE_START_SLACK_MS) {
                friendly.open = false;
                friendly.deadlineUtc = null;
                return { wrote, started: false, refusal: null };
            }
            return { wrote, ...friendlyStartDraftedMatch() };
        }
        
        function friendlySettleBoard() {
            if (friendlyWithdrawOpeningIfDue()) return { wrote: 1, started: false, refusal: null };
            if (fixture.friendly.mode === "pick_and_pass") return friendlySettlePickAndPass();
            return fixture.friendly.mode === "triple_draft" ? friendlySettleTripleDraft() : friendlySettleDraft();
        }
        








        function friendlyOpeningAnchor() {
            const friendly = fixture.friendly;
            if (friendly.heldOpening !== true || !Number.isFinite(friendly.openingAnchorUtc)
                || !friendlyStateIsActive(friendly.state) || friendly.open !== true) return null;
            if (friendly.mode === "casting_call") return (friendly.picks || []).length === 0 ? friendly.openingAnchorUtc : null;
            if (friendly.mode === "triple_draft") return tripleDraftState().round === 0 ? friendly.openingAnchorUtc : null;
            
            if (friendly.mode === "pick_and_pass") {
                const { slots } = pickAndPassState();
                return !slots[0] || !slots[1] ? friendly.openingAnchorUtc : null;
            }
            return null;
        }
        const friendlyOpeningShowUpBy = anchor => anchor + FRIENDLY_DRAFT_OPENING_ALLOWANCE_MS + FRIENDLY_DRAFT_PICK_GRACE_MS;
        function friendlyOpeningShowedUp(tag, anchor) {
            const friendly = fixture.friendly;
            const at = friendly.shownUp?.[tag];
            if (Number.isFinite(at) && at >= anchor && at <= friendlyOpeningShowUpBy(anchor)) return true;
            if (friendly.mode === "triple_draft") return tripleDraftSlots(friendly.tdPicks)[tripleSeatOf(tag)] !== 0;
            
            if (friendly.mode === "pick_and_pass") return pickAndPassSlots(friendly.tdPicks)[tripleSeatOf(tag)] !== 0;
            return false;
        }
        
        function friendlyOpeningWaitsOnRival(viewerTag) {
            const anchor = friendlyOpeningAnchor();
            return anchor !== null && !friendlyOpeningShowedUp(friendlyPeerTagOf(viewerTag), anchor);
        }
        
        function friendlyWithdrawOpeningIfDue() {
            const friendly = fixture.friendly;
            const anchor = friendlyOpeningAnchor();
            if (anchor === null || fixtureServerUtc() <= friendlyOpeningShowUpBy(anchor)) return false;
            const absent = [friendly.senderTag, friendly.receiverTag].filter(tag => !friendlyOpeningShowedUp(tag, anchor));
            if (absent.length === 0) return false;
            friendly.open = false;
            friendly.deadlineUtc = null;
            friendly.openingAnchorUtc = null;
            friendly.withdrawnFor = [...(friendly.withdrawnFor || []), ...absent];
            if (!friendly.presenceByTag) friendly.presenceByTag = {};
            for (const tag of absent) {
                friendly.presenceByTag[tag] = { here: false, in_game: false, last_seen_utc: fixtureServerUtc() };
            }
            return true;
        }
        
        function friendlyOpeningAdmitsPick(viewerTag) {
            const anchor = friendlyOpeningAnchor();
            if (anchor === null) return true;
            if (!friendlyOpeningShowedUp(friendlyPeerTagOf(viewerTag), anchor)) return false;
            return friendlyOpeningShowedUp(viewerTag, anchor) || fixtureServerUtc() <= friendlyOpeningShowUpBy(anchor);
        }
        






        function friendlyBoardReadyDeadline(viewerTag) {
            const friendly = fixture.friendly;
            if (!friendlyStateIsActive(friendly.state) || friendly.open !== true) return null;
            const anchor = friendlyOpeningAnchor();
            if (anchor !== null && !friendlyOpeningShowedUp(friendlyPeerTagOf(viewerTag), anchor)) return null;
            let windowMs, deadline;
            if (friendly.mode === "casting_call") {
                if ((friendly.picks || []).length !== 0) return null;
                windowMs = FRIENDLY_DRAFT_PICK_WINDOW_MS;
                deadline = Number.isFinite(friendly.deadlineUtc) ? friendly.deadlineUtc : fixtureServerUtc(friendly.deadlineOffsetMs);
            } else if (friendly.mode === "triple_draft") {
                const { slots, complete } = tripleDraftState();
                if (complete || slots[0] !== 0) return null;
                windowMs = FRIENDLY_TDRAFT_ROUND_WINDOW_MS;
                deadline = Number.isFinite(friendly.deadlineUtc) ? friendly.deadlineUtc : fixtureServerUtc(friendly.tdDeadlineOffsetMs ?? 12_000);
            } else if (friendly.mode === "pick_and_pass") {
                
                const { slots, complete } = pickAndPassState();
                if (complete || slots[0] !== 0) return null;
                windowMs = FRIENDLY_PP_DRAFT_WINDOW_MS;
                deadline = Number.isFinite(friendly.deadlineUtc) ? friendly.deadlineUtc : fixtureServerUtc(friendly.ppDeadlineOffsetMs ?? 20_000);
            } else {
                return null;
            }
            const started = fixtureServerUtc(windowMs);
            return started < deadline ? started : null;
        }
        




        async function friendlyTriplePick(viewerTag, card, body) {
            const friendly = fixture.friendly;
            const answer = start => envelope({
                draft: null,
                triple_draft: friendlyTripleProjection(viewerTag),
                started: start.started,
                match_id: start.started ? friendly.matchId : null,
                start_refusal: start.refusal
            });
            const settled = friendlySettleTripleDraft();
            if (settled.wrote && tripleDraftState().complete) {
                await friendlyCommitRow();
                return answer(settled);
            }
            const commitSettled = async () => { if (settled.wrote) await friendlyCommitRow(); };
            const seat = tripleSeatOf(viewerTag);
            const { slots, round, complete } = tripleDraftState();
            if (complete) {
                await commitSettled();
                return refusal("rivals.friendly.draft_closed", 409);
            }
            if (body?.round != null && Number(body.round) !== round + 1) {
                await commitSettled();
                return refusal("rivals.friendly.card_unavailable", 400);
            }
            if (slots[2 * round + seat]) {
                await commitSettled();
                return answer({ started: false, refusal: null });
            }
            if (!tripleDraftOffer(friendly.tdSeed, seat, round).includes(card)) {
                await commitSettled();
                return refusal("rivals.friendly.card_unavailable", 400);
            }
            friendly.tdPicks = [...(friendly.tdPicks || []), { seat, round, card }];
            const roundFull = slots[2 * round + (1 - seat)] !== 0;
            const done = roundFull && round === FRIENDLY_TDRAFT_ROUNDS - 1;
            const start = done ? friendlyStartDraftedMatch() : { started: false, refusal: null };
            if (!done && roundFull && Number.isFinite(friendly.deadlineUtc)) {
                friendly.deadlineUtc = fixtureServerUtc(FRIENDLY_TDRAFT_ROUND_WINDOW_MS);
            }
            await friendlyCommitRow();
            return answer(start);
        }
        





        async function friendlyPassPick(viewerTag, card, body) {
            const friendly = fixture.friendly;
            const answer = start => envelope({
                draft: null,
                triple_draft: null,
                pick_and_pass: friendlyPickAndPassProjection(viewerTag),
                started: start.started,
                match_id: start.started ? friendly.matchId : null,
                start_refusal: start.refusal
            });
            const none = { started: false, refusal: null };
            const settled = friendlySettlePickAndPass();
            if (settled.wrote) {
                await friendlyCommitRow();
                return answer(settled);
            }
            const seat = tripleSeatOf(viewerTag);
            const { slots } = pickAndPassState();
            const current = pickAndPassCurrentRound(slots, seat);
            if (current >= FRIENDLY_PP_ROUNDS) return answer(none);
            if (body?.round != null && Number(body.round) !== current + 1) {
                return Number(body.round) === current && current > 0
                    ? answer(none)
                    : refusal("rivals.friendly.card_unavailable", 400);
            }
            if (!pickAndPassPair(friendly.tdSeed, seat, current).includes(card)) {
                return refusal("rivals.friendly.card_unavailable", 400);
            }
            friendly.tdPicks = [...(friendly.tdPicks || []), { seat, round: current, card }];
            const complete = pickAndPassState().complete;
            const start = complete ? friendlyStartDraftedMatch() : none;
            await friendlyCommitRow();
            return answer(start);
        }
        




        async function friendlyPlayTap(viewerTag) {
            const friendly = fixture.friendly;
            const answer = (started, nudged) => ({
                answer: {
                    started, nudged, match_id: started ? friendly.matchId : null,
                    request: friendlyRequestProjection(viewerTag)
                }
            });
            




            if (friendlyMatchStillRunning()) return { refusal: refusal("rivals.friendly.already_live", 409) };
            if (friendly.state === "live" || !friendlyStateIsActive(friendly.state)) return answer(false, false);
            




            const settled = friendlySettleBoard();
            if (settled.wrote) {
                await friendlyCommitRow();
                if (settled.started) return answer(true, false);
                if (settled.refusal) return { refusal: refusal(settled.refusal, 409) };
            }
            const viewerIsReceiver = viewerTag === friendly.receiverTag;
            if (!friendlyCanStart(viewerTag)) {
                

                if (viewerIsReceiver && friendly.receiverPlayed !== true) {
                    friendly.state = "accepted";
                    friendly.receiverPlayed = true;
                }
                await friendlyCommitRow();
                return answer(false, true);
            }
            

            const opensTheBoard = (friendly.mode === "casting_call"
                && (friendly.picks || []).length < FRIENDLY_DRAFT_TOTAL_PICKS)
                || (friendly.mode === "triple_draft" && !tripleDraftState().complete)
                
                || (friendly.mode === "pick_and_pass" && !pickAndPassState().complete);
            
            if (!opensTheBoard && friendly.startRefusal) return { refusal: refusal(String(friendly.startRefusal), 409) };
            friendly.state = "accepted";
            friendly.receiverPlayed = true;
            



            if (opensTheBoard) {
                friendly.open = true;
                

                if (friendly.heldOpening === true && !Number.isFinite(friendly.deadlineUtc)) {
                    friendly.deadlineUtc = fixtureServerUtc(FRIENDLY_DRAFT_OPENING_ALLOWANCE_MS
                        + (friendly.mode === "triple_draft" ? FRIENDLY_TDRAFT_ROUND_WINDOW_MS
                            : friendly.mode === "pick_and_pass" ? FRIENDLY_PP_DRAFT_WINDOW_MS : FRIENDLY_DRAFT_PICK_WINDOW_MS));
                    
                    friendly.openingAnchorUtc = fixtureServerUtc();
                    friendly.shownUp = { [viewerTag]: friendly.openingAnchorUtc };
                }
                await friendlyCommitRow();
                return answer(false, false);
            }
            friendly.state = "live";
            friendly.open = false;
            friendly.matchId = friendly.matchId || String(fixture.friendlyNextMatchId++);
            await friendlyCommitRow();
            return answer(true, false);
        }
        


        function friendlyRequestProjection(viewerTag, { withDraft = true } = {}) {
            const friendly = fixture.friendly;
            if (!friendly.requestId) return null;
            const iSent = viewerTag !== friendly.receiverTag;
            const receiverPlayed = friendly.receiverPlayed === true;
            return {
                request_id: String(friendly.requestId),
                state: friendlyWireState(),
                mode: friendly.mode,
                i_sent: iSent,
                

                i_played: iSent || receiverPlayed,
                they_played: iSent ? receiverPlayed : true,
                cancelled_by_me: friendly.state === "cancelled"
                    ? friendly.cancelledByTag === viewerTag
                    : null,
                created_utc: fixtureServerUtc(friendly.createdOffsetMs),
                expires_utc: fixtureServerUtc(friendly.expiresOffsetMs),
                match_id: friendly.matchId,
                

                draft: withDraft ? friendlyDraftProjection(viewerTag) : null,
                


                triple_draft: withDraft ? friendlyTripleProjection(viewerTag) : null,
                

                ...(withDraft ? friendlyPickAndPassMember(viewerTag) : {})
            };
        }
        function friendlyPairProjection(viewerTag, peerTag) {
            const friendly = fixture.friendly;
            return {
                rival: friendlyPlayerRow(peerTag),
                viewer: friendlyPlayerRow(viewerTag),
                presence: friendlyPresenceDisclosed(viewerTag) ? friendlyLeaseOf(peerTag) : null,
                request: peerTag === friendlyPeerTagOf(viewerTag)
                    ? friendlyRequestProjection(viewerTag)
                    : null,
                meetings: friendly.meetings,
                blocked: friendly.blocked === true,
                rank_title_key: friendly.rankTitleKey,
                
                ...friendlyCancelStanding(viewerTag, peerTag, friendlyCooldownNowMs(), { forPairRead: true })
            };
        }
        



        function friendlyListProjection(viewerTag) {
            const friendly = fixture.friendly;
            const peerTag = friendlyPeerTagOf(viewerTag);
            const request = friendlyRequestProjection(viewerTag, { withDraft: false });
            const meetings = friendly.meetings || [];
            const row = {
                player: friendlyPlayerRow(peerTag),
                presence: friendlyPresenceDisclosed(viewerTag) ? friendlyLeaseOf(peerTag) : null,
                request,
                last_meeting: meetings.length > 0 ? meetings[0] : null
            };
            

            const known = friendly.blocked !== true && (Boolean(request) || meetings.length > 0);
            const waitingOnViewer = Boolean(request)
                && request.state === "open"
                && request.i_sent === false;
            const self = friendlyPlayerRow(viewerTag);
            return {
                self: {
                    public_tag: self.public_tag,
                    display_name: self.display_name,
                    avatar_id: self.avatar_id,
                    play_link: `https://hyperivals.app/p/${encodeURIComponent(self.public_tag)}`
                },
                waiting_on_you: known && waitingOnViewer ? [row] : [],
                your_rivals: known && !waitingOnViewer ? [row] : [],
                met_before: [],
                blocked_count: friendly.blocked === true ? 1 : 0
            };
        }

        










        const CHEST_TIER_BY_KEY = {
            stage_case: "common",
            encore_chest: "rare",
            spotlight_chest: "epic",
            standing_ovation_chest: "legendary",
            headliner_chest: "legendary"
        };
        const chestRow = (id, key, extra = {}) => ({
            chest_id: id,
            chest_key: key,
            rarity: CHEST_TIER_BY_KEY[key] || "common",
            name_key: `rivals.hype.v2.chest.${key}.name`,
            source: "MatchWin",
            state: "queued",
            ceremony: true,
            tap_count: 3,
            ...extra
        });
        



        const deckCardIds = new Set(deck);
        const spareCards = pack.cards.filter(card => !deckCardIds.has(card.spec_number));
        





        const cardSlug = specNumber => {
            const card = pack.cards.find(row => row.spec_number === specNumber);
            if (!card) throw new Error(`Unknown fixture card spec number '${String(specNumber)}'.`);
            return card.id;
        };
        const economyCards = {
            dailyOffer: publicCardId("rocket_rabbit"),
            newUnlock: publicCardId("amp_up"),
            maxed: publicCardId("grand_parade"),
            locked: spareCards[0]?.spec_number ?? publicCardId("freeze_pop"),
            rareOffer: spareCards[1]?.spec_number ?? publicCardId("shove")
        };
        const utcDateOf = instant => new Date(instant).toISOString().slice(0, 10);
        const economyState = {
            cards: economyCards,
            


            cardSlugs: {
                dailyOffer: cardSlug(economyCards.dailyOffer),
                rareOffer: cardSlug(economyCards.rareOffer)
            },
            

            nextChestId: 9200,
            

            payloadByChestId: new Map()
        };
        fixture.economy = economyState;

        const rewardMeters = {
            daily_gameplay: {
                used_units: 30,
                capacity_units: 100,
                rewarded_wins_today: 3,
                rewarded_wins_capacity: 10,
                next_reset_utc: fixtureServerUtc(6 * 3_600_000),
                next_chest: { chest_key: "encore_chest", rarity: "rare", ceremony: true, cycle_index: 27, is_special: false },
                next_special: { chest_key: "standing_ovation_chest", rarity: "legendary", wins_away: 7 },
                daily_goal: { wins_required: 4, wins: 3, chest_key: "encore_chest", rarity: "rare", claimed: false }
            }
        };

        

        const seasonThreshold = (progress, unlocked, claims, overrides = {}) => ({
            progress,
            unlocked,
            free_claimed: claims.free === true,
            diamond_claimed: claims.diamond === true,
            diamond_entitled: !noSeasonPassScenario,
            free_reward: { items: [{ item_type: "coins", quantity: progress * 25 }] },
            




            diamond_reward: {
                items: [
                    { item_type: "coins", quantity: progress * 40 },
                    { item_type: "wild_cards", rarity: "epic", quantity: 2 },
                    { item_type: "chest", item_id: "encore_chest", rarity: "rare", quantity: 1 }
                ]
            },
            ...overrides
        });

        if (economyScenario) {
            
            Object.assign(fixture.rewardMeters, rewardMeters);
            bootstrap.reward_meters = fixture.rewardMeters;
            Object.assign(fixture.roadClaims, { trophy_road: 2, collection_road: 1 });

            
            const ceremonyChest = chestRow(9101, "spotlight_chest", { tap_count: 3 });
            const bonusChest = chestRow(9102, "stage_case", { ceremony: false, tap_count: 1 });
            chests.chests = emptyChestQueueScenario ? [] : [ceremonyChest, bonusChest];
            economyState.payloadByChestId.set(ceremonyChest.chest_id, {
                items: [
                    { item_type: "coins", quantity: 600 },
                    { item_type: "card_copies", card_id: economyCards.dailyOffer, rarity: "common", quantity: 18 },
                    
                    { item_type: "card_copies", card_id: economyCards.newUnlock, rarity: "rare", quantity: 3, new_unlock: true },
                    
                    {
                        item_type: "card_copies", card_id: economyCards.maxed, rarity: "epic", quantity: 2,
                        converted_to_coins: true, conversion_reason: "CopyCap", converted_coins: 1000
                    }
                ]
            });
            economyState.payloadByChestId.set(bonusChest.chest_id, {
                items: [
                    { item_type: "coins", quantity: 120 },
                    { item_type: "card_copies", card_id: economyCards.dailyOffer, rarity: "common", quantity: 5 }
                ]
            });

            









            Object.assign(season, {
                progression_metric: "wins",
                ovation_points: 329,
                tier_points: 14,
                win_points: 12,
                tier: 23,
                points_to_next_tier: 7,
                daily_points_earned: 60,
                daily_cap: 84,
                first_win_of_day_bonus: 48,
                pass_tier: noSeasonPassScenario ? 0 : 1,
                tier_skip_gem_cost: 20,
                progress: 13,
                next_threshold_progress: 24,
                thresholds: [
                    seasonThreshold(22, true, { free: true }),
                    

                    seasonThreshold(23, true, {}, {
                        free_reward: {
                            items: [{ item_type: "card_copies", card_id: economyCards.dailyOffer, rarity: "common", quantity: 5 }]
                        }
                    }),
                    

                    seasonThreshold(24, false, {}, {
                        free_reward: {
                            items: [{ item_type: "card_copies", card_id: economyCards.newUnlock, rarity: "rare", quantity: 2 }]
                        }
                    }),
                    




                    seasonThreshold(25, false, {}, { free_reward: { items: [] } })
                ],
                


                bonus_vault: {
                    unlocked: false, earned_claims: 0, available_claims: 0, claimed: 0, next_claim_number: 1,
                    next_progress: 398, credited_progress: 329, unlock_progress: 350, counter_start: 350,
                    progress_per_claim: 48, daily_claims_remaining: 3, track: "free",
                    reward: { items: [{ item_type: "coins", quantity: 600 }, { item_type: "wild_cards", rarity: "common", quantity: 4 }] }
                }
            });
            delete season.pass_owned;

            
            for (const row of inventory.cards) {
                row.start_level = row.card_id % 4 === 0 ? 6 : 3;
                if (row.card_id === economyCards.locked) {
                    row.unlocked = false;
                    row.level = 0;
                    row.copies = 0;
                    row.banked_copies = 12;
                    row.start_level = 6;
                    row.next_upgrade = null;
                }
                





                if (row.card_id === economyCards.maxed) {
                    row.level = 15;
                    row.next_upgrade = null;
                }
            }

            
            store.claim_utc_date = utcDateOf(fixtureServerNowMs());
            store.offers.push(
                {
                    offer_id: 14, offer_key: "rivals_season_pass", offer_type: "season_pass", pass_tier: 2,
                    deterministic: true, enabled: true, available: true, requires_provider_payment: true,
                    title_key: "rivals.ui.diamond_pass", description_key: "rivals.ui.season_pass_pitch",
                    resolved_prices: [{ currency: "USD", amount: 11.99, display_text: "$11.99" }],
                    rewards: { items: [{ item_type: "season_pass", quantity: 1 }] }
                },
                {
                    


                    offer_id: 13, offer_key: "rivals_legendary_wild_bundle", offer_type: "wild_cards",
                    deterministic: true, enabled: true, available: true, requires_provider_payment: true,
                    title_key: "rivals.ui.wild_cards", description_key: "rivals.ui.wild_cards_short_help",
                    resolved_prices: [{ currency: "USD", amount: 19.99, display_text: "$19.99" }],
                    rewards: { items: [
                        { item_type: "wild_cards", rarity: "legendary", quantity: 4 },
                        { item_type: "wild_cards", rarity: "epic", quantity: 15 },
                        { item_type: "coins", quantity: 40_000 }
                    ] }
                },
                {
                    offer_id: 21, offer_key: "rivals_arena_bundle_small", offer_type: "bundle", arena_scaled: true,
                    deterministic: true, enabled: true, available: true, requires_provider_payment: true,
                    title_key: "rivals.ui.coins", description_key: "rivals.ui.coins",
                    resolved_prices: [{ currency: "USD", amount: 4.99, display_text: "$4.99" }],
                    

                    rewards: { items: [
                        { item_type: "coins", quantity: 8_800 },
                        { item_type: "wild_cards", rarity: "common", quantity: 88 }
                    ] }
                },
                {
                    offer_id: 24, offer_key: "rivals_store_stage_case", offer_type: "chest",
                    deterministic: true, enabled: true, available: true, requires_provider_payment: false,
                    title_key: "rivals.store.rivals_store_stage_case.title", description_key: "rivals.ui.chest_rewards",
                    resolved_prices: [{ currency: "GEMS", amount: 80, display_text: "80" }],
                    rewards: { items: [{ item_type: "chest", item_id: "stage_case", rarity: "common", quantity: 1 }] }
                },
                {
                    offer_id: 25, offer_key: "rivals_store_encore_chest", offer_type: "chest",
                    deterministic: true, enabled: true, available: true, requires_provider_payment: false,
                    title_key: "rivals.store.rivals_store_encore_chest.title", description_key: "rivals.ui.chest_rewards",
                    resolved_prices: [{ currency: "GEMS", amount: 240, display_text: "240" }],
                    rewards: { items: [{ item_type: "chest", item_id: "encore_chest", rarity: "rare", quantity: 1 }] }
                },
                {
                    offer_id: 28, offer_key: "rivals_daily_card_offer_common", offer_type: "card_offer",
                    deterministic: true, enabled: true, available: true, requires_provider_payment: false,
                    title_key: "rivals.ui.card", description_key: "",
                    

                    card_offer: { rarity: "common", copies: 20, card_id: cardSlug(economyCards.dailyOffer), rotation: "daily_unlocked_index", period: "day" },
                    sold_out: false,
                    refreshes_utc: fixtureServerUtc(9 * 3_600_000),
                    resolved_prices: [{ currency: "COINS", amount: 600, display_text: "600" }],
                    rewards: { items: [] }
                },
                {
                    offer_id: 29, offer_key: "rivals_daily_card_offer_rare", offer_type: "card_offer",
                    deterministic: true, enabled: true, available: true, requires_provider_payment: false,
                    title_key: "rivals.ui.card", description_key: "",
                    card_offer: { rarity: "rare", copies: 5, card_id: cardSlug(economyCards.rareOffer), rotation: "daily_unlocked_index", period: "day" },
                    sold_out: true,
                    refreshes_utc: fixtureServerUtc(9 * 3_600_000),
                    resolved_prices: [{ currency: "COINS", amount: 800, display_text: "800" }],
                    rewards: { items: [] }
                },
                {
                    offer_id: 19, offer_key: "rivals_daily_free_gift", offer_type: "free_gift",
                    deterministic: true, enabled: true, available: true, requires_provider_payment: false,
                    title_key: "rivals.ui.free_chest", description_key: "rivals.ui.daily_free_chest_sub",
                    claimed_today: false,
                    next_claim_utc: fixtureServerUtc(14 * 3_600_000),
                    rewards: { items: [{ item_type: "chest", item_id: "stage_case", rarity: "common", quantity: 1 }] }
                }
            );
        }

        const economyOffer = offerId => store.offers.find(offer => Number(offer.offer_id) === Number(offerId));
        const walletEnvelope = () => ({ ...inventory.wallet });
        const refusal = (messageKey, status = 409, retryable = false) =>
            jsonResponse({ ok: false, error: { message_key: messageKey, retryable } }, status);
        

        const grantChest = (chestKey, payloadItems, extra = {}) => {
            const row = chestRow(economyState.nextChestId++, chestKey, { source: "Daily", ...extra });
            chests.chests = [...chests.chests, row];
            economyState.payloadByChestId.set(row.chest_id, { items: payloadItems });
            return row;
        };
        



















        const projectBonusVault = (road, server) => {
            const metric = String(road.progression_metric || "");
            const metered = metric === "wins" || metric === "ovation_points";
            const tierPoints = Math.max(1, Number(road.tier_points) || 1);
            const credited = Math.max(0, Number(metered ? road.ovation_points : road.progress) || 0);
            const rows = road.thresholds || [];
            const finalPrize = rows.reduce((max, row) => Math.max(max, Number(row.progress) || 0), 0);
            const unlock = metered ? finalPrize * tierPoints : finalPrize;
            const per = Math.max(1, Number(server.progress_per_claim) || 1);
            const unlocked = rows.length > 0 && credited >= unlock;
            const earned = unlocked ? Math.floor((credited - unlock) / per) : 0;
            const claimed = Math.max(0, Number(server.claimed) || 0);
            const legacyClaims = Math.max(0, Number(server.legacy_claims) || 0);
            const dailyRemaining = Math.max(0, (Number(server.max_claims_per_utc_day) || 0) - (Number(server.claims_today) || 0));
            return {
                unlocked,
                earned_claims: earned,
                available_claims: Math.min(Math.max(0, earned - claimed), dailyRemaining),
                claimed,
                next_claim_number: claimed + 1,
                next_progress: unlock + (claimed + 1) * per,
                credited_progress: credited,
                unlock_progress: unlock,
                counter_start: claimed === 0 || claimed <= legacyClaims ? unlock : unlock + claimed * per,
                daily_claims_remaining: dailyRemaining,
                progress_per_claim: per,
                track: server.track || "free",
                reward: server.reward || { items: [] }
            };
        };
        fixture.projectBonusVault = projectBonusVault;
        











        const ASSIGNMENT_STAGING_WINDOW_MS = 120_000;
        let assignmentDeadlineUtc = fixtureServerUtc(ASSIGNMENT_STAGING_WINDOW_MS);
        



















        fixture.matchStarted = null;
        fixture.restHeartbeatsRefused = 0;
        let matchRowStarted = false;
        let matchRowSince = 0;
        const matchRowHasStarted = () => {
            if (fixture.matchStarted === true || fixture.matchStarted === false) return fixture.matchStarted;
            if (!matchRowStarted) {
                matchRowStarted = (matchRowSince === 0 && (liveMatchScenario || activeTutorialScenario || activeDrillScenario))
                    || fixture.matchAssetReadiness === "ready"
                    || window.HypeRivalsMatch?.viewState?.()?.matchReady === true
                    || (fixture.connections || []).some(connection => (connection.invocations || []).some(call =>
                        call.method === "JoinMatch" && String(call.args?.[0] ?? "") === MATCH_ID
                        && Number(call.atMonotonicMs) >= matchRowSince));
            }
            return matchRowStarted;
        };
        const openMatchRow = () => {
            matchRowStarted = false;
            matchRowSince = performance.now();
        };
        const openAssignmentWindow = () => {
            assignmentDeadlineUtc = fixtureServerUtc(ASSIGNMENT_STAGING_WINDOW_MS);
            openMatchRow();
        };
        

        for (const name of ["matchQueued", "assignedMatch"]) {
            let value = fixture[name];
            Object.defineProperty(fixture, name, {
                configurable: true,
                enumerable: true,
                get() { return value; },
                set(next) {
                    const assigned = next === true && value !== true;
                    value = next;
                    if (assigned) openMatchRow();
                }
            });
        }
        








        const lessonSummaryParameter = fixtureSearch.get("lesson_summary");
        const lessonSummaryDoor = lessonSummaryParameter === "1"
            || (fixture.scenario === "first_run" && lessonSummaryParameter !== "0");
        fixture.lessonQueued = "";
        const lessonAnswered = () => tutorialMatchScenario || (lessonSummaryDoor && !!fixture.lessonQueued);
        const queuedLessonCardArtIds = () => {
            const entry = (pack.tutorials || []).find(item => item?.id === fixture.lessonQueued);
            return entry
                ? [...new Set([...(entry.starter_deck || []), ...(entry.bot_deck || [])].map(Number))].sort((left, right) => left - right)
                : tutorialRequiredCardArtIds;
        };
        const matchSummary = {
            match_id: MATCH_ID,
            

            arena_id: fixture.scenario === "held_match_assets" ? 1 : (Number(fixtureSearch.get("match_arena")) || 5),
            





            crowd_milli_hype: CROWD_MILLI_HYPE,
            asset_bundle_hash: "a".repeat(64),
            asset_visual_revision: launchManifest.revision,
            asset_audio_revision: "7f2e0327c474bae87472f0776494ae7e76c6912fe0888d4db0446d94a63aaf96",
            get asset_ready_deadline_utc() { return assignmentDeadlineUtc; },
            get asset_readiness_status() { return fixture.matchAssetReadiness || "awaiting_assets"; },
            get required_card_art_ids() {
                if (tutorialMatchScenario) return tutorialRequiredCardArtIds;
                return lessonAnswered()
                    ? queuedLessonCardArtIds()
                    : Array.from({ length: 52 }, (_, index) => index + 1);
            },
            player_side: fixture.selfSeat,
            get rival_display_name() { return lessonSummaryDoor && fixture.lessonQueued ? "" : "Pixel Pilot"; },
            


            get rival_trophies() { return fixture.matchMode === "boss" ? undefined : lessonSummaryDoor && fixture.lessonQueued ? 0 : 1470; },
            get rival_avatar_id() { return lessonAnswered() || fixture.matchMode === "boss" ? null : 11; },
            active: true,
            

            get rival_emotes_muted() { return fixture.storedMatchEmoteMutes()[MATCH_ID] === true; },
            

            get mode() { return fixture.matchMode || (lessonSummaryDoor && fixture.lessonQueued ? "tutorial" : undefined); },
            get tutorial_id() { return lessonSummaryDoor && fixture.lessonQueued ? fixture.lessonQueued : undefined; },
            get rival_public_tag() { return fixture.matchMode === "friendly" ? (fixture.matchRivalTag || undefined) : undefined; },
            


            get friendly_mode() { return fixture.matchMode === "friendly" ? (fixture.matchFriendlyMode || fixture.friendly?.mode || undefined) : undefined; },
            

            get energy_profile() { return fixtureEnergyProfile() || undefined; },
            

            get win_rule() { return fixtureWinRule() || undefined; },
            

            get card_id() { return fixture.matchMode === "boss" ? fixture.matchBossCardId : undefined; },
            


            get your_deck() { return fixture.matchDecks?.you || undefined; },
            get rival_deck() { return fixture.matchDecks?.rival || undefined; },
            ...(tutorialMatchScenario ? { mode: "tutorial", tutorial_id: scenarioTutorialId } : {})
        };
        fixture.matchSummary = matchSummary;

        




        fixture.networkCut = false;
        fixture.cutNetwork = cut => { fixture.networkCut = cut === true; };
        window.fetch = async (input, options = {}) => {
            const url = new URL(typeof input === "string" ? input : input.url, location.href);
            const method = String(options.method || (typeof input === "object" && input.method) || "GET").toUpperCase();
            const route = url.pathname;
            if (emoteFixture && route === EMOTE_FIXTURE_INDEX_PATH) return emoteFixture.answerIndex();
            if (route !== "/auth/token" && route !== "/auth/google-code" && !route.startsWith("/rivals/")) return nativeFetch(input, options);
            if (fixture.networkCut) throw new TypeError("Failed to fetch");
            let body = null;
            try { body = options.body ? JSON.parse(options.body) : null; } catch { body = options.body || null; }
            const requestHeaders = new Headers(options.headers || (typeof input === "object" ? input.headers : undefined));
            const requestPlatform = requestHeaders.get("X-Platform") || "";
            fixture.apiCalls.push({ route, method, body, search: url.search, platform: requestPlatform, at: performance.now() });
            


            fixture.requestLines.push({
                route, search: url.search, method,
                headers: options.headers && typeof options.headers === "object" && !(options.headers instanceof Headers)
                    ? Object.entries(options.headers) : [...requestHeaders],
                cache: options.cache || "default", credentials: options.credentials || "same-origin", mode: options.mode || "cors",
                body: options.body ?? null, at: performance.now()
            });
            

            const cardReplay = /^\/rivals\/cards\/([^/]+)\/explainer$/.exec(route);
            if (cardReplay && method === "GET") return nativeFetch(`/harness/card-replays/${encodeURIComponent(decodeURIComponent(cardReplay[1]))}.json`, { cache: "no-store" });
            


            if (method === "GET" && route === "/rivals/native/update") {
                const closed = { update: "none", url: "", build: 0 };
                const staged = window.__fixtureNativeUpdate && typeof window.__fixtureNativeUpdate === "object" ? window.__fixtureNativeUpdate : {};
                return jsonResponse({ ok: true, server_time_utc: Date.now(), request_id: "native-update-fixture",
                    data: { store: staged.store || closed, apk: staged.apk || closed } });
            }
            

            if (route === "/rivals/config/manifest" && fixtureSearch.get("early_restore_hold_manifest") === "1") {
                await new Promise(resolve => { const check = () => typeof window.takeHypeRivalsEarlyAuth !== "function" ? resolve() : setTimeout(check, 20); check(); });
            }
            if (fixture.bootCreatesProfile && !fixture.bootCreatedProfile && method === "GET"
                && (route === "/rivals/bootstrap" || route === "/rivals/matchmaking/current")) {
                fixture.bootCreatedProfile = true;
                const reported = url.searchParams.get("local_utc_offset_minutes");
                if (/^-?[0-9]+$/.test(reported || "") && Number(reported) !== 0) {
                    fixture.notificationSettings.local_utc_offset_minutes = Number(reported);
                    fixture.notificationSettingsServed = { ...fixture.notificationSettings };
                }
            }
            if (accountScenario && route === "/auth/token") return accountAuthToken(body);
            if (accountScenario && requestHeaders.has("Authorization")) {
                const refusal = readAccountFixture().routesRefuseBearers;
                if (refusal === "bare") {
                    return new Response("", { status: 401, headers: { "WWW-Authenticate": "Bearer error=\"invalid_token\"" } });
                }
                if (refusal === "reauth") {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.auth.surface_reauthentication_required", retryable: false } }, 401);
                }
                

                const endedAt = Number((readAccountFixture().bearersEndedBefore || {})[accountBearerId(requestHeaders)] || 0);
                if (endedAt > 0 && !(Number(accountBearerClaims(requestHeaders)?.iat_ms) > endedAt)) {
                    return new Response("", { status: 401, headers: { "WWW-Authenticate": "Bearer error=\"invalid_token\"" } });
                }
            }
            if (accountScenario && route.startsWith("/rivals/account")) {
                const answered = accountRoute(method, route, body, accountBearerId(requestHeaders), accountBearerClaims(requestHeaders)?.iat_ms ?? null);
                if (answered) return answered;
            }
            


            if (accountScenario && method === "POST"
                && (route === "/rivals/notifications/register-device" || route === "/rivals/notifications/unregister-device")) {
                const state = readAccountFixture();
                const actor = accountBearerId(requestHeaders);
                const token = String(body?.token || "").trim();
                if (actor && token && route.endsWith("/register-device")) {
                    state.devices = state.devices.filter(row => row.token !== token);
                    state.devices.push({ player_id: actor, token });
                    state.deviceRegistrations.push({ player_id: actor, token });
                } else if (actor && token) {
                    removeAccountDevice(state, actor, token);
                }
                writeAccountFixture(state);
            }
            


            if (!accountScenario && fixtureSearch.get("account_providers") === "fixture"
                && route === "/auth/token" && body?.authType === "local" && body?.linkMode === "continue") {
                return jsonResponse({ message_key: "rivals.auth.account_switch_confirmation_required" }, 409);
            }
            


            if (!accountScenario && fixtureSearch.get("account_providers") === "fixture"
                && route === "/auth/token" && body?.authType === "local" && body?.linkMode === "switch"
                && body?.leaveOpenCheckouts !== true && sessionStorage.getItem("hype-fixture-open-checkout") === "1") {
                return jsonResponse({ message_key: "rivals.auth.account_switch_blocked", switch_blocker: "open_checkout" }, 409);
            }
            



            


            






            if (!accountScenario && method === "POST" && route === "/rivals/account/delete") {
                try { sessionStorage.setItem("hype-fixture-account-delete-body", JSON.stringify(body || null)); } catch (_) {}
                const nativeDelete = requestPlatform === "ios_native" || requestPlatform === "android_native";
                const miniAppDelete = requestPlatform === "telegram_mini_app";
                const storedFamily = window.__native?.secure?.["hype-rivals-refresh-token-v1"] || "";
                const credentialLive = nativeDelete
                    ? !!storedFamily && body?.refresh_token === storedFamily && body?.init_data === undefined
                    : miniAppDelete
                        ? !!window.Telegram?.WebApp?.initData && body?.init_data === window.Telegram.WebApp.initData && body?.refresh_token === undefined
                        : body?.refresh_token === undefined && body?.init_data === undefined;
                if (!credentialLive)
                    return jsonResponse({ ok: false, error: { message_key: "rivals.auth.surface_reauthentication_required", retryable: false } }, 401);
                fixture.accountDeletions = (fixture.accountDeletions || 0) + 1;
                return envelope({ deleted: true, deleted_utc: Date.now(), variant: miniAppDelete ? "shared" : "full" });
            }
            



            if (!accountScenario && fixtureSearch.get("account_providers") === "native"
                && method === "GET" && route === "/rivals/account/providers") {
                const ios = window.HypeRivalsHost?.kind === "ios";
                const googleSession = ios && fixtureSearch.get("google_flow") !== "native";
                const apiOrigin = String(window.HypeRivalsHost?.apiOrigin || location.origin);
                return envelope({ providers: [
                    { id: "google", available: true, client_id: "fixture-web.apps.googleusercontent.com", bot_id: null,
                        ios_client_id: ios ? "1234567890-fixtureios.apps.googleusercontent.com" : "",
                        flow: googleSession ? "webauth" : "native",
                        redirect_uri: googleSession ? "com.googleusercontent.apps.1234567890-fixtureios:/oauth2callback" : "" },
                    { id: "apple", available: true, client_id: ios ? "app.hyperivals.game" : "app.hyperivals.game.web", bot_id: null,
                        flow: ios ? "native" : "webauth" },
                    { id: "telegram", available: true, client_id: "7000000009", bot_id: null, flow: "webauth",
                        redirect_uri: apiOrigin + (ios ? "/rivals-account-telegram-app-return.html" : "/rivals-account-telegram-return.html"),
                        

                        app_redirect_uri: fixtureSearch.get("telegram_app_login") === "1"
                            ? (ios ? "https://app7654321-login.tg.dev" : "https://app1234567-login.tg.dev/tglogin") : null }
                ] });
            }
            

            if (!accountScenario && method === "POST" && route === "/auth/google-code") {
                try { sessionStorage.setItem("hype-fixture-google-code-body", JSON.stringify(body || null)); } catch (_) {}
                if (body?.code !== "4/fixture-google-code" || !/^[A-Za-z0-9\-._~]{43,128}$/.test(String(body?.codeVerifier || "")))
                    return jsonResponse({}, 401);
                return jsonResponse({ idToken: "fixture-google-ios-code-id-token" });
            }
            if (!accountScenario && fixtureSearch.get("account_providers") === "fixture"
                && method === "GET" && route === "/rivals/account/providers") {
                return envelope({ providers: [
                    { id: "google", available: true, client_id: "fixture-client.apps.googleusercontent.com", bot_id: null },
                    { id: "telegram", available: true, client_id: null, bot_id: "7000000001" },
                    appleWebProvider()
                ] });
            }
            if (route === "/auth/token" && welcomeScenario && !welcomeAccountCreated()) {
                if (body?.createAccount === false) {
                    if (welcomeScenario === "gone") { try { document.cookie = "authType=; path=/; max-age=0"; } catch (_) { } }
                    return jsonResponse({ new_player: true });
                }
                try { sessionStorage.setItem("hype-fixture-welcome-created", "1"); } catch (_) { }
                return jsonResponse({ accessToken: "phase5-fixture-token", justRegistered: true, authProvider: "local" });
            }
            if (route === "/auth/token") {
                if (authHandoffReloadScenario) {
                    let history = [];
                    try { history = JSON.parse(sessionStorage.getItem("hype-fixture-auth-reload-calls") || "[]"); } catch (_) {}
                    history.push(body);
                    sessionStorage.setItem("hype-fixture-auth-reload-calls", JSON.stringify(history));
                }
                if (telegramRequiredScenario) {
                    return jsonResponse({ error: "invalid_auth_request", reason: "missing_init_data" }, 400);
                }
                if (webSigninRequiredScenario) {
                    



                    try { document.cookie = "authType=; path=/; max-age=0"; } catch (_) { }
                    const linkedProvider = fixtureSearch.get("linked_provider");
                    return jsonResponse(linkedProvider
                        ? { message_key: "rivals.auth.surface_reauthentication_required", linked_provider: linkedProvider }
                        : { message_key: "rivals.auth.surface_reauthentication_required" }, 401);
                }
                if (fixture.authFailuresRemaining > 0) {
                    fixture.authFailuresRemaining -= 1;
                    if (authHandoffReloadScenario)sessionStorage.setItem("hype-fixture-auth-reload-failed", "1");
                    if (authHandoffRejectedScenario) return jsonResponse({ error: "invalid_auth_request" }, 401);
                    return jsonResponse({ error: { message_key: "rivals.ui.connection_retry", retryable: true } }, 503);
                }
                

                if (body?.surface === "ios_native" || body?.surface === "android_native") {
                    let issued = 0;
                    try { issued = Number(sessionStorage.getItem("hype-fixture-native-tokens") || 0) + 1; sessionStorage.setItem("hype-fixture-native-tokens", String(issued)); } catch (_) { issued += 1; }
                    return jsonResponse({ accessToken: "phase5-fixture-token", refreshToken: "fixture-native-refresh-" + issued,
                        authProvider: body.authType === "local" || body.authType === "refresh" ? "local" : body.authType === "tgoidc" ? "telegram" : body.authType });
                }
                return jsonResponse({ accessToken: "phase5-fixture-token" });
            }
            if (fixture.requestBudgetEnabled) {
                const now = performance.now();
                fixture.requestBudgetTimes = fixture.requestBudgetTimes.filter(at => now - at < 1_000);
                if (fixture.requestBudgetTimes.length >= fixture.requestBudgetLimit) {
                    fixture.requestBudgetRejections.push({ route, method, at: now });
                    return new Response(JSON.stringify({
                        ok: false,
                        error: { message_key: "rivals.rate_limit.exceeded", retryable: true }
                    }), {
                        status: 429,
                        headers: { "content-type": "application/json", "Retry-After": "1" }
                    });
                }
                fixture.requestBudgetTimes.push(now);
            }
            if (route.startsWith("/rivals/config/client-pack/")) return jsonResponse(pack);
            if (route.startsWith("/rivals/config/translations/")) {
                if (url.searchParams.get("h") !== translationContentHash) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.config.unavailable", retryable: true } }, 409);
                }
                const locale = decodeURIComponent(route.split("/").pop() || "");
                if (!translations.locales[locale]) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.config.unavailable", retryable: false } }, 404);
                }
                if (localeReconciliationScenario
                    && locale === fixture.serverLocale
                    && fixture.localeTranslationFailureState === "armed") {
                    sessionStorage.setItem(localeFailureStorageKey, "consumed");
                    fixture.localeTranslationFailureState = "consumed";
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.ui.connection_retry", retryable: true }
                    }, 503);
                }
                return envelope({
                    version: "hype.v2",
                    content_hash: translationContentHash,
                    locale,
                    strings: translations.locales[locale]
                });
            }
            


            const houseRoute = route === "/rivals/houses" || route.startsWith("/rivals/houses/")
                || route === "/rivals/cosmetics" || route.startsWith("/rivals/cosmetics/")
                || route === "/rivals/account/age" || route === "/rivals/account/age-signals"
                || route.startsWith("/rivals/moderation/");
            if (houseRoute) {
                const answered = window.__houseFixture ? await window.__houseFixture.answer(method, route, url, body) : null;
                if (!answered) {
                    return jsonResponse({ ok: false, server_time_utc: fixtureServerUtc(),
                        error: { message_key: "rivals.config.unavailable", retryable: true } }, 503);
                }
                return answered.status >= 400
                    ? jsonResponse({ ok: false, server_time_utc: fixtureServerUtc(), error: answered.error }, answered.status)
                    : envelope(answered.data);
            }
            

            if (route === "/rivals/account/app-transaction" && method === "POST") {
                (window.__appTransactionReports ||= []).push(body);
                if (window.HypeRivalsHost?.kind !== "ios") {
                    return jsonResponse({ ok: false, server_time_utc: fixtureServerUtc(),
                        error: { message_key: "rivals.age.not_native", retryable: false } }, 403);
                }
                return envelope({ result: "stored" });
            }
            const key = `${method} ${route}`;
            if (key === "POST /rivals/store/purchase-intent" && fixture.failNextPurchaseIntentTransport) {
                fixture.failNextPurchaseIntentTransport = false;
                throw new TypeError("fixture purchase-intent transport failure");
            }
            if (key === "POST /rivals/payments/cancel" && fixture.cancelTransportFailuresRemaining > 0) {
                fixture.cancelTransportFailuresRemaining -= 1;
                throw new TypeError("fixture payment-cancel transport failure");
            }
            if (key === "POST /rivals/payments/cancel" && fixture.holdCancels) {
                await new Promise(release => fixture.cancelHolds.push(release));
            }
            if (key === "POST /rivals/payments/verify" && fixture.holdVerifies) {
                await new Promise(release => fixture.verifyHolds.push(release));
            }
            if (key === "GET /rivals/inventory" && fixture.purchaseRefreshFailuresRemaining > 0) {
                fixture.purchaseRefreshFailuresRemaining -= 1;
                return jsonResponse({ ok: false, error: { message_key: "rivals.ui.connection_retry", retryable: true } }, 503);
            }
            if (key === "GET /rivals/bootstrap" && fixture.bootstrapFailuresRemaining > 0) {
                fixture.bootstrapFailuresRemaining -= 1;
                return jsonResponse({ ok: false, error: { message_key: "rivals.ui.connection_retry", retryable: true } }, 503);
            }
            if (method === "GET" && fixture.failedReads.has(route)) {
                return jsonResponse({ ok: false, error: { message_key: "rivals.ui.error_generic", retryable: true } }, 500);
            }
            if (fixture.failMatchResultMetaFanout
                && ["GET /rivals/inventory", "GET /rivals/profile", "GET /rivals/inbox", "GET /rivals/chests"].includes(key)) {
                return jsonResponse({ ok: false, error: { message_key: "rivals.ui.connection_retry", retryable: true } }, 503);
            }
            if (key === "GET /rivals/onboarding") return envelope(fixture.onboarding);
            
            
            
            
            if (key === "POST /rivals/onboarding/complete-step") {
                const stepId = String(body?.step_id || "");
                if (!body?.client_request_id) {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.request.client_request_id_required", retryable: false }
                    }, 400);
                }
                if (packTutorialStepIds.includes(stepId)) {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.onboarding.tutorial_match_required", retryable: false }
                    }, 400);
                }
                if (!onboardingStepIds.includes(stepId)) {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.onboarding.invalid_step", retryable: false }
                    }, 400);
                }
                const clearedStepIds = (fixture.onboarding?.steps || [])
                    .filter(step => step?.completed === true)
                    .map(step => String(step?.step_id || ""));
                if (fixture.onboarding?.completed === true || clearedStepIds.includes(stepId)) {
                    return envelope({ ...fixture.onboarding, idempotent_replay: true });
                }
                if (stepId !== String(fixture.onboarding?.next_step || "")) {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.onboarding.step_out_of_order", retryable: false }
                    }, 400);
                }
                fixture.onboarding = projectOnboarding([...clearedStepIds, stepId]);
                return envelope(fixture.onboarding);
            }
            
            
            
            
            
            if (key === "POST /rivals/onboarding/skip") {
                if (!body?.client_request_id) {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.request.client_request_id_required", retryable: false }
                    }, 400);
                }
                if (fixture.onboarding?.completed === true) {
                    return envelope({ ...fixture.onboarding, idempotent_replay: true });
                }
                fixture.onboarding = projectOnboarding(onboardingStepIds);
                return envelope(fixture.onboarding);
            }
            if (key === "GET /rivals/payments/ton/usdt-holding") {
                const account = String(url.searchParams.get("account") || "");
                if (!/^-?\d+:[0-9a-f]{64}$/u.test(account)) {
                    return jsonResponse({ ok: false, server_time_utc: fixtureServerUtc(),
                        error: { message_key: "rivals.request.invalid_body", retryable: false } }, 400);
                }
                if (fixture.usdtHolding === "unavailable") {
                    return jsonResponse({ ok: false, server_time_utc: fixtureServerUtc(),
                        error: { message_key: "rivals.ui.payment_provider_unavailable", retryable: true } }, 503);
                }
                return envelope({ account, holds_usdt: fixture.usdtHolding !== false });
            }
            if (key === "GET /rivals/store/payment-options") {
                

                if (fixture.purchaseLimitHolder(url.searchParams.get("offer_id"))) {
                    return jsonResponse({
                        ok: false,
                        server_time_utc: fixtureServerUtc(),
                        error: { message_key: "rivals.store.purchase_limit_lifetime", retryable: false }
                    }, 409);
                }
                const bank = {
                    payment_method: "bank",
                    currency: "RSTAR",
                    name_key: "rivals.ui.payment_rich_bank",
                    description_key: "rivals.ui.payment_bank_balance",
                    amount: 999,
                    
                    display_text: "999 RSTAR",
                    available: false,
                    disabled_reason_key: "rivals.store.insufficient_bank_balance",
                    bank_balance: 125,
                    bank_shortfall: 874
                };
                

                if (Number.isFinite(fixture.paymentBankBalance)) {
                    bank.bank_balance = fixture.paymentBankBalance;
                    bank.bank_shortfall = Math.max(0, bank.amount - fixture.paymentBankBalance);
                    bank.available = bank.bank_shortfall === 0;
                    if (bank.available) bank.disabled_reason_key = "";
                }
                const stripe = {
                    payment_method: "stripe",
                    currency: "STUSD",
                    name_key: "rivals.ui.payment_stripe",
                    description_key: "rivals.ui.payment_stripe_sub",
                    amount: 3.21,
                    display_text: "$3.21",
                    available: true,
                    disabled_reason_key: "",
                    bank_balance: null,
                    bank_shortfall: null
                };
                const gram = {
                    payment_method: "gram",
                    currency: "TON",
                    name_key: "rivals.ui.payment_gram",
                    description_key: "rivals.ui.payment_gram_sub",
                    amount: 3.21,
                    display_text: "1.23 GRAM",
                    available: true,
                    disabled_reason_key: "",
                    bank_balance: null,
                    bank_shortfall: null
                };
                const usdt = {
                    payment_method: "usdt",
                    currency: "USDT",
                    name_key: "rivals.ui.payment_usdt",
                    description_key: "rivals.ui.payment_usdt_sub",
                    amount: 3.21,
                    display_text: "3.21 USDT",
                    available: true,
                    disabled_reason_key: "",
                    bank_balance: null,
                    bank_shortfall: null
                };
                const answeredSurface = fixture.paymentOptionsSurface || requestPlatform;
                const optionsForPlatform = answeredSurface === "telegram_mini_app"
                    ? [bank, {
                        payment_method: "telegram",
                        currency: "XTR",
                        name_key: "rivals.ui.payment_telegram_stars",
                        description_key: "rivals.ui.payment_telegram_stars_sub",
                        amount: 42,
                        display_text: "42 XTR",
                        available: true,
                        disabled_reason_key: "",
                        bank_balance: null,
                        bank_shortfall: null
                    }, gram, usdt, stripe]
                    


                    


                    



                    : [gram, usdt, stripe];
                return envelope({
                    offer_id: 3,
                    offer_key: "fixture-telegram-provider",
                    product_id: 11_001,
                    platform: answeredSurface,
                    title_key: "rivals.ui.wild_cards",
                    content_hash: fixture.contentHash,
                    base_price_amount: 3.21,
                    bank_balance: 125,
                    options: Array.isArray(fixture.paymentOptionRails)
                        ? optionsForPlatform.filter(option => fixture.paymentOptionRails.includes(option.payment_method))
                        : optionsForPlatform
                });
            }
            if (key === "POST /rivals/onboarding/keyword-unlock/ack") {
                if (body?.expected_content_hash !== fixture.contentHash) {
                    return new Response(JSON.stringify({ ok: false, error: { message_key: "rivals.ui.content_revision_mismatch", retryable: false } }), {
                        status: 409,
                        headers: { "content-type": "application/json" }
                    });
                }
                if (body?.keyword !== fixture.onboarding?.pending_keyword_unlock?.keyword) {
                    return new Response(JSON.stringify({ ok: false, error: { message_key: "rivals.onboarding.step_out_of_order", retryable: false } }), {
                        status: 400,
                        headers: { "content-type": "application/json" }
                    });
                }
                const replayedProjection = { ...fixture.onboarding, idempotent_replay: true };
                const nextKeywordUnlock = fixture.keywordUnlockQueue.length
                    ? fixture.keywordUnlockQueue.shift()
                    : null;
                fixture.onboarding = {
                    ...fixture.onboarding,
                    pending_keyword_unlock: nextKeywordUnlock,
                    idempotent_replay: false
                };
                return envelope(replayedProjection);
            }
            if (key === "GET /rivals/matchmaking/current") {
                fixture.matchmakingReads += 1;
                if (fixture.queueConflictKey) {
                    return envelope(fixture.queueConflictIssued
                        ? { ticket: { ticket_id: "5002", state: "matched", mode: "tutorial", tutorial_id: TUTORIAL_SCENARIO_LESSON_ID }, match: matchSummary }
                        : { ticket: null, match: null });
                }
                if (fixture.scenario === "queued_tutorial") {
                    return envelope(fixture.matchmakingReads === 1
                        ? { ticket: { ticket_id: "5001", state: "queued", mode: "tutorial", tutorial_id: TUTORIAL_SCENARIO_LESSON_ID }, match: null }
                        : { ticket: { ticket_id: "5001", state: "matched", mode: "tutorial", tutorial_id: TUTORIAL_SCENARIO_LESSON_ID }, match: matchSummary });
                }
                if (activeTutorialScenario || activeDrillScenario) return envelope({ ticket: null, match: matchSummary });
                if (liveMatchScenario) return envelope({ ticket: null, match: fixture.liveMatchActive ? matchSummary : null });
                if (fixture.scenario === "cancel_navigation_race"
                    && fixture.cancelServerApplied
                    && !fixture.newerTicket) {
                    return envelope({ ticket: null, match: null });
                }
                if (fixture.holdMatchmaking) return envelope(fixture.assignedMatch
                    ? { ticket: null, match: matchSummary }
                    : { ticket: { ticket_id: fixture.newerTicket ? "7002" : "7001", state: "queued", mode: "normal" }, match: null });
                return envelope(fixture.matchQueued ? { ticket: { ticket_id: "6001", state: "matched" }, match: matchSummary } : { ticket: null, match: null });
            }
            




            if (key.startsWith("POST /rivals/matches/") && key.endsWith("/result/taunt")) {
                const seq = fixture.resultTaunts.length + fixture.resultTauntsSent.length + 1;
                fixture.resultTauntsSent.push({ seq, emote_id: String(body?.emote_id || "") });
                return envelope({ accepted: true, expires_utc_ms: Date.now() + 45_000, seq });
            }
            if (key.includes("/result/taunts")) {
                const after = Number(url.searchParams.get("after") || 0);
                const rows = fixture.resultTaunts
                    .concat(fixture.resultTauntsSent.map(row => ({ ...row, seat: "player_a" })))
                    .filter(row => Number(row.seq) > after)
                    .sort((left, right) => Number(left.seq) - Number(right.seq));
                const cursor = rows.length ? Number(rows[rows.length - 1].seq) : after;
                return envelope({ taunts: rows, cursor });
            }
            if (key === "GET /rivals/matches/current") {
                fixture.currentMatchReads += 1;
                if (fixture.queueConflictKey) return envelope({ match: fixture.queueConflictIssued ? matchSummary : null });
                if (fixture.scenario === "queued_tutorial") return envelope(fixture.currentMatchReads === 1 ? { match: null } : { match: matchSummary });
                if (activeTutorialScenario || activeDrillScenario) return envelope({ match: matchSummary });
                if (liveMatchScenario) {
                    const settled = terminalDeliveryFor(bootstrap.player.player_id);
                    return envelope({ match: fixture.liveMatchActive ? matchSummary : null, ...(settled ? { terminal_delivery: settled } : {}) });
                }
                if (fixture.holdMatchmaking) return envelope({ match: fixture.assignedMatch ? matchSummary : null });
                return envelope(fixture.matchQueued ? { match: matchSummary } : { match: null });
            }
            




            const trophyRoadState = (() => {
                const currentTrophies = 1450, maxTrophies = 1600;
                const authored = [
                    { t: 0, gate: true, items: [{ item_type: "coins", quantity: 150 }] },
                    { t: 150, gate: false, items: [{ item_type: "card_copies", card_id: 3, rarity: "common", quantity: 5 }] },
                    { t: 300, gate: true, items: [{ item_type: "chest", item_id: "stage_case", rarity: "common", quantity: 1 }] },
                    { t: 450, gate: false, items: [{ item_type: "gems", quantity: 25 }] },
                    { t: 600, gate: true, items: [{ item_type: "coins", quantity: 500 }, { item_type: "gems", quantity: 40 }] },
                    { t: 800, gate: false, items: [{ item_type: "wild_cards", rarity: "common", quantity: 12 }] },
                    { t: 1000, gate: true, items: [{ item_type: "chest", item_id: "encore_chest", rarity: "rare", quantity: 1 }] },
                    { t: 1150, gate: false, items: [{ item_type: "card_copies", card_id: 11, rarity: "rare", quantity: 10 }] },
                    { t: 1300, gate: true, items: [{ item_type: "coins", quantity: 1200 }] },
                    { t: 1450, gate: false, items: [{ item_type: "wild_cards", rarity: "rare", quantity: 6 }] },
                    { t: 1600, gate: true, items: [{ item_type: "chest", item_id: "spotlight_chest", rarity: "epic", quantity: 1 }] },
                    { t: 1800, gate: false, items: [{ item_type: "gems", quantity: 80 }] },
                    { t: 2000, gate: true, items: [{ item_type: "coins", quantity: 2000 }, { item_type: "wild_cards", rarity: "epic", quantity: 3 }] },
                    { t: 2150, gate: false, items: [{ item_type: "card_copies", card_id: 27, rarity: "epic", quantity: 4 }] },
                    { t: 2300, gate: true, items: [{ item_type: "chest", item_id: "standing_ovation_chest", rarity: "legendary", quantity: 1 }] }
                ];
                

                const claimedThrough = 1150;
                return {
                    current_trophies: currentTrophies,
                    max_trophies: maxTrophies,
                    rewards: authored.map(row => ({
                        threshold_trophies: row.t,
                        arena_gate: row.gate,
                        claimed: row.t <= claimedThrough || fixture.trophyRoadClaimed.has(row.t),
                        claimable: row.t > claimedThrough && row.t <= maxTrophies && !fixture.trophyRoadClaimed.has(row.t),
                        reward: { items: fixture.trophyRoadStops?.[row.t] || row.items }
                    }))
                };
            })();
            






            const trophyRoadCaughtUpState = {
                ...trophyRoadState,
                current_trophies: 1450,
                max_trophies: 1500,
                rewards: trophyRoadState.rewards.map(row => ({
                    ...row,
                    claimed: row.threshold_trophies <= 1500,
                    claimable: false
                }))
            };
            



            const collectionRoadState = (() => {
                const collectionLevel = Number.isSafeInteger(fixture.collectionRoadLevel) ? fixture.collectionRoadLevel : 247;
                const authored = collectionRoadAuthored;
                

                const claimedThrough = 150;
                return {
                    collection_level: collectionLevel,
                    milestones: authored.map(row => ({
                        level: row.level,
                        claimed: row.level <= claimedThrough || fixture.collectionRoadClaimed.has(row.level),
                        claimable: row.level > claimedThrough && row.level <= collectionLevel && !fixture.collectionRoadClaimed.has(row.level),
                        reward: { items: row.items }
                    }))
                };
            })();
            


            const leaderboardEntries = [
                { rank: 1, public_tag: "confetti101", display_name: "Confetti Czar", avatar_id: 1, collection_level: 402, collection_level_gained: 9, trophies: 6120, rank_title_key: "rivals.leaderboard.rank_title.001" },
                { rank: 2, public_tag: "mascotmog202", display_name: "Mascot Mogul", avatar_id: 2, collection_level: 377, collection_level_gained: 7, trophies: 5880, rank_title_key: "rivals.leaderboard.rank_title.002" },
                { rank: 3, public_tag: "popcorn303", display_name: "Popcorn Prince", avatar_id: 3, collection_level: 351, collection_level_gained: 6, trophies: 5410, rank_title_key: "rivals.leaderboard.rank_title.003" },
                { rank: 4, public_tag: "ferrisfix404", display_name: "Ferris Fixer", avatar_id: 4, collection_level: 318, collection_level_gained: 5, trophies: 4990, rank_title_key: "rivals.leaderboard.rank_title.004" },
                { rank: 5, public_tag: "balloon505", display_name: "Balloon Baron", avatar_id: 19, collection_level: 286, collection_level_gained: 4, trophies: 4620, rank_title_key: "rivals.leaderboard.rank_title.005" },
                { rank: 6, public_tag: "bumperbaro606", display_name: "Bumper Baron", avatar_id: 7, collection_level: 203, collection_level_gained: 3, trophies: 1450, rank_title_key: "rivals.leaderboard.rank_title.006", is_self: true },
                { rank: 7, public_tag: "tickettyc707", display_name: "Ticket Tycoon", avatar_id: null, collection_level: 188, collection_level_gained: 2, trophies: 1390, rank_title_key: "rivals.leaderboard.rank_title.007" },
                





                { rank: 99, public_tag: "midwaystay909", display_name: "Midway Mainstay", avatar_id: 11, collection_level: 96, collection_level_gained: 1, trophies: 640, rank_title_key: "rivals.leaderboard.rank_title.099" },
                { rank: 100, public_tag: "sideshow100", display_name: "Sideshow Starter", avatar_id: 5, collection_level: 91, collection_level_gained: 1, trophies: 610, rank_title_key: "rivals.leaderboard.rank_title.100" }
            ];
            







            fixture.avatars = fixture.avatars || {
                equipped_avatar_id: 17,
                owned_avatar_ids: [3, 17, 42, 128, 611, 900, 1234, 5000, 7777, 9999],
                owned_avatars: [
                    { avatar_id: 9999, source: "chest" },
                    { avatar_id: 7777, source: "season_road" },
                    { avatar_id: 5000, source: "trophy_road" },
                    { avatar_id: 1234, source: "collection_road" },
                    { avatar_id: 900, source: "chest" },
                    { avatar_id: 611, source: "referral" },
                    { avatar_id: 128, source: "season_road" },
                    { avatar_id: 42, source: "chest" },
                    { avatar_id: 17, source: "profile_creation" },
                    { avatar_id: 3, source: "chest" }
                ],
                catalog: {
                    url_template: "/img/rivals/avatars/{shard}/av-{id}.webp",
                    catalog_size: 10000,
                    shard_count: 100,
                    immutable: true
                },
                idempotent_replay: false
            };
            const fixtureAvatars = fixture.avatars;
            if (key === "GET /rivals/season-road" && fixture.bonusVaultServer) {
                season.bonus_vault = projectBonusVault(season, fixture.bonusVaultServer);
                season.bonus_vault_claims = season.bonus_vault.claimed;
            }
            const dataByRoute = {
                "GET /rivals/config/manifest": manifest,
                "GET /rivals/bootstrap": {
                    ...bootstrap,
                    ...((() => {
                        const level = Number.isSafeInteger(fixture.collectionRoadLevel) ? fixture.collectionRoadLevel : null;
                        if (level === null && !fixture.collectionLadderAbsent) return {};
                        const summary = { ...bootstrap.collection_summary };
                        if (level !== null) summary.collection_level = level;
                        if (fixture.collectionLadderAbsent) delete summary.collection_road_milestone_levels;
                        return {
                            player: level === null ? bootstrap.player : { ...bootstrap.player, collection_level: level },
                            collection_summary: summary
                        };
                    })()),
                    ...(liveMatchScenario ? { active_match: fixture.liveMatchActive ? { match_id: MATCH_ID } : null } : {}),
                    ...(liveMatchScenario && terminalDeliveryFor(bootstrap.player.player_id)
                        ? { terminal_delivery: terminalDeliveryFor(bootstrap.player.player_id) }
                        : {}),
                    road_claims: fixture.roadClaims,
                    

                    ...(fixture.matchRenderer !== undefined ? { match_renderer: fixture.matchRenderer } : {}),
                    
                    friendly_waiting_count: Number.isInteger(fixture.friendlyWaitingOverride) ? fixture.friendlyWaitingOverride : 0,
                    onboarding: fixture.onboarding,
                    pending_purchases: [
                        ...fixture.serverPendingPurchases,
                        ...[...fixture.purchaseIntentsByRequest.entries()]
                            .filter(([, intent]) => ["pending_provider", "expired", "cancelled", "invoice_failed"].includes(intent.state)
                                && !fixture.serverPendingPurchases.some(row => row.purchase_intent_id === intent.purchase_intent_id))
                            .map(([requestId, intent]) => ({
                                purchase_intent_id: intent.purchase_intent_id,
                                state: intent.state,
                                economic_disposition: "none",
                                economic_disposition_utc: null,
                                expires_utc: intent.expires_utc,
                                is_terminal: intent.state !== "pending_provider",
                                retryable: intent.state === "pending_provider" || intent.state === "invoice_failed",
                                

                                resumable: intent.state === "invoice_failed" && fixtureServerUtc() < Number(intent.resume_until_utc),
                                ...(intent.state === "invoice_failed" && fixtureServerUtc() < Number(intent.resume_until_utc)
                                    ? { resume: {
                                        client_request_id: requestId,
                                        currency: intent.request?.currency || "",
                                        expected_price_amount: intent.request?.expected_price_amount,
                                        expected_content_hash: intent.request?.expected_content_hash || "",
                                        ...(intent.request?.payer_account ? { payer_account: intent.request.payer_account } : {}),
                                        until_utc: Number(intent.resume_until_utc)
                                    } }
                                    : {}),
                                
                                offer_id: intent.offer_id,
                                payment_method: intent.payment_method || null,
                                
                                ...(intent.state === "pending_provider"
                                    && (intent.payment_method === "nowpayments" || intent.payment_method === "stripe")
                                    && intent.provider?.invoice_url
                                    && Number(intent.expires_utc) > fixtureServerUtc()
                                    ? { checkout_url: intent.provider.invoice_url }
                                    : {})
                            }))
                    ].slice(0, 16)
                },
                "GET /rivals/inventory": inventory,
                "GET /rivals/profile": profile,
                
                "GET /rivals/loadouts": { summary: inventory.summary, loadouts: inventory.loadouts },
                "GET /rivals/inbox": inbox,
                "GET /rivals/chests": chests,
                "GET /rivals/notifications/settings": notifications,
                "GET /rivals/season-road": season,
                "GET /rivals/rewards/meters": fixture.rewardMeters,
                



                "GET /rivals/tournaments/current": fixture.tournamentAbsent
                    ? { tournament: null, entries: [], own_entry: null, prior_claim: fixture.tournamentAbsent.prior_claim || null }
                    : fixture.tournamentUnranked
                    ? { ...tournament, own_entry: { ...tournament.own_entry, rank: 0, tournament_points: 0, rank_reward_gems: 0, rank_reward_tier: "" } }
                    : tournament,
                "GET /rivals/store/catalog": fixture.purchaseLimitedCatalog(),
                "GET /rivals/trophy-road": {
                    ...(fixture.trophyRoadCaughtUp ? trophyRoadCaughtUpState : trophyRoadState),
                    ...(Number.isSafeInteger(fixture.trophyRoadCurrentTrophies) ? { current_trophies: fixture.trophyRoadCurrentTrophies } : {}),
                    ...(fixture.seasonalRoadOnRoad !== undefined ? { seasonal_road: fixture.seasonalRoadOnRoad } : {}),
                    
                    ...(Array.isArray(fixture.trophyRoadRewards) ? { rewards: fixture.trophyRoadRewards } : {})
                },
                "GET /rivals/collection-road": collectionRoadState,
                



                "GET /rivals/avatars": fixtureAvatars
            };
            if (key === "POST /rivals/matchmaking/queue") {
                fixture.queueAdmissionCount += 1;
                


                if (fixture.queueGate) await fixture.queueGate;
                


                const queuedSlot = Number(body?.loadout_id);
                if (Number.isSafeInteger(queuedSlot) && queuedSlot >= 1 && queuedSlot <= (Number(inventory.summary?.max_loadouts) || 7)
                    && inventory.loadouts.length > 0
                    && !inventory.loadouts.some(row => String(row.loadout_id) === String(queuedSlot))) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.loadout.not_found", retryable: false } }, 400);
                }
                if (fixture.queueConflictKey) {
                    fixture.queueConflictIssued = true;
                    return new Response(JSON.stringify({
                        ok: false,
                        error: { message_key: fixture.queueConflictKey, retryable: true }
                    }), {
                        status: 409,
                        headers: { "content-type": "application/json" }
                    });
                }
                if (fixture.queueFailuresRemaining > 0) {
                    fixture.queueFailuresRemaining -= 1;
                    return new Response(JSON.stringify({
                        ok: false,
                        error: { message_key: "rivals.matchmaking.busy", retryable: true }
                    }), {
                        status: 503,
                        headers: { "content-type": "application/json", "Retry-After": "1" }
                    });
                }
                
                fixture.lessonQueued = String(body?.mode || "").toLowerCase() === "tutorial" ? String(body?.tutorial_id || "") : "";
                fixture.matchQueued = true;
                openAssignmentWindow();
                if (fixture.cancelScenario) {
                    fixture.holdMatchmaking = true;
                    if (fixture.scenario === "cancel_navigation_race"
                        && fixture.cancelServerApplied
                        && fixture.queueAdmissionCount > 1) {
                        fixture.newerTicket = true;
                        return envelope({ ticket: { ticket_id: "7002", state: "queued", mode: "normal" }, match: null });
                    }
                    return envelope({ ticket: { ticket_id: "7001", state: "queued", mode: "normal" }, match: null });
                }
                return envelope({ ticket: { ticket_id: "6001", state: "matched" }, match: matchSummary });
            }
            if (key === "POST /rivals/matchmaking/cancel") {
                fixture.cancelRequestBodies.push(body);
                if (body?.expected_ticket_id !== "7001") {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.matchmaking.ticket_changed", retryable: false } }, 409);
                }
                if (fixture.holdMatchmaking) {
                    fixture.cancelStarted = true;
                    if (fixture.scenario === "cancel_navigation_race") {
                        fixture.cancelServerApplied = true;
                    }
                    await new Promise(resolve => { fixture.releaseCancelResponse = resolve; });
                    fixture.releaseCancelResponse = null;
                    if (fixture.scenario === "cancel_assigned") {
                        fixture.assignedMatch = true;
                        return envelope({ ticket: null, match: matchSummary });
                    }
                    if (fixture.scenario === "cancel_newer_ticket") {
                        fixture.newerTicket = true;
                        return envelope({ ticket: null, match: null, idempotent_replay: true });
                    }
                    if (fixture.scenario === "cancel_navigation_race") {
                        return envelope({ ticket: null, match: null, idempotent_replay: true });
                    }
                }
                fixture.holdMatchmaking = false;
                fixture.matchQueued = false;
                return envelope({ ticket: null, match: null });
            }
            if (key === "POST /rivals/notifications/settings") {
                if (fixture.notificationSettingsFailuresRemaining > 0) {
                    fixture.notificationSettingsFailuresRemaining -= 1;
                    return jsonResponse({ ok: false, error: { message_key: "rivals.ui.error_generic", retryable: false } }, 409);
                }
                Object.assign(notifications, {
                    external_enabled: Boolean(body?.external_enabled),
                    telegram_bot_enabled: Boolean(body?.telegram_bot_enabled),
                    firebase_web_push_enabled: Boolean(body?.firebase_web_push_enabled),
                    rival_emotes_disabled: Boolean(body?.rival_emotes_disabled),
                    local_utc_offset_minutes: Number(body?.local_utc_offset_minutes || 0),
                    quiet_hours_local_start: body?.quiet_hours_local_start || "22:00",
                    quiet_hours_local_end: body?.quiet_hours_local_end || "08:00"
                });
                return envelope({ ...notifications });
            }
            if (key === "POST /rivals/profile/display-name") {
                if (fixture.profileRenameDelayMs > 0) {
                    await new Promise(resolve => setTimeout(resolve, fixture.profileRenameDelayMs));
                }
                if (fixture.profileRenameFailuresRemaining > 0) {
                    fixture.profileRenameFailuresRemaining -= 1;
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.ui.name_save_failed", retryable: true }
                    }, 503);
                }
                bootstrap.player.display_name = String(body?.display_name || "");
                return envelope({
                    display_name: bootstrap.player.display_name,
                    public_tag: bootstrap.player.public_tag,
                    idempotent_replay: false
                });
            }
            



            if (key === "POST /rivals/profile/avatar") {
                const requested = Number(body?.avatar_id);
                const ownedRow = fixtureAvatars.owned_avatars
                    .some(row => row.avatar_id === requested);
                if (!Number.isInteger(requested) || requested < 0 || !ownedRow) {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.ui.global_error_forbidden_body", retryable: false }
                    }, 403);
                }
                


                fixture.avatarEquipCalls = fixture.avatarEquipCalls || [];
                fixture.avatarEquipCalls.push({
                    avatar_id: requested,
                    client_request_id: String(body?.client_request_id || "")
                });
                const replay = fixtureAvatars.equipped_avatar_id === requested;
                fixtureAvatars.equipped_avatar_id = requested;
                bootstrap.player.avatar_id = requested;
                return envelope({ ...fixtureAvatars, idempotent_replay: replay });
            }
            if (key === "POST /rivals/profile/locale") {
                const locale = String(body?.locale || "");
                if (!pack.manifest.supported_locales.includes(locale)) {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.ui.error_generic", retryable: false }
                    }, 400);
                }
                bootstrap.player.locale = locale;
                fixture.serverLocale = locale;
                if (localeReconciliationScenario) {
                    sessionStorage.setItem(localeServerStorageKey, locale);
                    sessionStorage.setItem(localeFailureStorageKey, "armed");
                    fixture.localeTranslationFailureState = "armed";
                }
                return envelope({ locale, idempotent_replay: false });
            }
            if (key === "POST /rivals/notifications/register-device") return envelope({
                firebase_web_push_registered: true,
                has_firebase_token: true,
                updated: true
            });
            if (key === "POST /rivals/notifications/unregister-device") return envelope({
                firebase_web_push_registered: fixture.webPushOtherDevices > 0,
                has_firebase_token: fixture.webPushOtherDevices > 0,
                updated: true
            });
            


            if (key === "GET /rivals/referrals") return envelope(fixture.referral);
            if (key === "POST /rivals/referrals/ladder/claim") {
                if (!body?.client_request_id) {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.request.client_request_id_required", retryable: false }
                    }, 400);
                }
                const threshold = Number(body?.threshold);
                const stop = fixture.referral.ladder.find(entry => entry.threshold === threshold);
                if (!stop || stop.state === "locked") {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.referral.ladder_locked", retryable: false }
                    }, 409);
                }
                const replay = stop.state === "claimed";
                stop.state = "claimed";
                bootstrap.referral.ladder_claimable =
                    fixture.referral.ladder.filter(entry => entry.state === "claimable").length;
                











                const ladderGrants = fixture.referralLadderAvatarGrants
                    || (fixture.referralLadderAvatarGrants = {});
                const authoredLadderReward = stop.reward || { items: [] };
                const ladderReward = {
                    ...authoredLadderReward,
                    items: (authoredLadderReward.items || []).map(item => {
                        if (item.item_type !== "avatar") return item;
                        const granted = Number(ladderGrants[threshold])
                            || Number(fixture.referralAvatarId) || 4307;
                        ladderGrants[threshold] = granted;
                        const owned = fixture.avatars?.owned_avatars;
                        if (owned && !owned.some(row => Number(row.avatar_id) === granted)) {
                            





                            owned.unshift({ avatar_id: granted, source: "referral" });
                            fixture.avatars.owned_avatar_ids?.unshift(granted);
                        }
                        return { ...item, avatar_id: granted };
                    })
                };
                return envelope({
                    threshold,
                    wallet: walletEnvelope(),
                    reward: ladderReward,
                    queued_chests: [],
                    idempotent_replay: replay
                });
            }
            if (key === "POST /rivals/referrals/welcome/ack") {
                if (fixture.referral.welcome_pack.state !== "granted"
                    && fixture.referral.welcome_pack.state !== "revealed") {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.referral.welcome_not_granted", retryable: false }
                    }, 409);
                }
                fixture.referral.welcome_pack.state = "revealed";
                bootstrap.referral.state = "revealed";
                return envelope({ state: "revealed", idempotent_replay: false });
            }
            if (key === "POST /rivals/referrals/attach") {
                const code = String(body?.code || "").trim().toLowerCase();
                

                if (code !== "quietfern203") {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.referral.code_not_found", retryable: false }
                    }, 404);
                }
                


                fixture.referral.attach = { eligible: false };
                fixture.referral.welcome_pack = {
                    state: "waiting_identity", from_display_name: "Paper Lantern", from_avatar_id: 88
                };
                bootstrap.referral.state = "waiting_identity";
                bootstrap.referral.from_display_name = "Paper Lantern";
                bootstrap.referral.from_avatar_id = 88;
                return envelope(fixture.referral);
            }
            


            if (key === "POST /rivals/referrals/share-message") return envelope({ message_id: "fixture-prepared-message" });
            if (key === "POST /rivals/social/report") return envelope({
                report_id: "fixture-report",
                public_tag: String(body?.public_tag || ""),
                state: "received",
                idempotent_replay: false
            });
            



            if (key === "POST /rivals/social/mute-rival" || key === "POST /rivals/social/unmute-rival") {
                const muted = key.endsWith("/mute-rival");
                const matchId = String(body?.match_id || "");
                fixture.emoteMuteRequests.push({ route, muted, matchId, clientRequestId: String(body?.client_request_id || ""), at: performance.now() });
                if (fixture.emoteMuteHold) await new Promise(resolve => fixture.emoteMuteReleases.push(resolve));
                if (fixture.emoteMuteFailures > 0) {
                    fixture.emoteMuteFailures -= 1;
                    const failure = fixture.emoteMuteFailure || {};
                    return jsonResponse({
                        ok: false,
                        error: { message_key: failure.message_key || "rivals.ui.error_generic", retryable: failure.retryable === true }
                    }, failure.status || 409);
                }
                if (!body?.client_request_id) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.request.invalid_client_request_id", retryable: false } }, 400);
                }
                if (matchId !== MATCH_ID) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.match.not_found", retryable: false } }, 404);
                }
                if (!fixture.liveMatchActive && !fixture.matchQueued && !activeTutorialScenario && !activeDrillScenario) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.match.result_not_ready", retryable: false } }, 409);
                }
                const stored = fixture.storedMatchEmoteMutes();
                stored[matchId] = muted;
                try { sessionStorage.setItem(MATCH_EMOTE_MUTES_KEY, JSON.stringify(stored)); } catch (_) {}
                return envelope({ match_id: matchId, muted });
            }
            








            if (key === "POST /rivals/emotes/order") {
                const emotes = fixture.emotes;
                const requestId = String(body?.client_request_id || "");
                const ids = body?.emote_ids;
                emotes?.orderRequests.push({ emote_ids: Array.isArray(ids) ? ids.slice() : ids, client_request_id: requestId, at: performance.now() });
                if (emotes?.orderHold) await new Promise(resolve => emotes.orderReleases.push(resolve));
                if (emotes && emotes.orderFailures > 0) {
                    emotes.orderFailures -= 1;
                    const failure = emotes.orderFailure || {};
                    return jsonResponse({
                        ok: false,
                        error: { message_key: failure.message_key || "rivals.ui.error_generic", retryable: failure.retryable === true }
                    }, failure.status || 409);
                }
                if (!requestId) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.request.invalid_client_request_id", retryable: false } }, 400);
                }
                if (!Array.isArray(ids) || ids.length > 256 || ids.some(id => !Number.isSafeInteger(Number(id)))) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.request.invalid_body", retryable: false } }, 400);
                }
                if (!emotes || emotes.mode !== "on") {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.match.invalid_emote", retryable: false } }, 400);
                }
                if (emotes.orderReceipts.has(requestId)) return envelope({ ...emotes.orderReceipts.get(requestId), idempotent_replay: true });
                const owned = new Set(emotes.owned.map(Number)), known = new Set(emotes.rows().map(row => Number(row.id)));
                const kept = [];
                for (const raw of ids) { const id = Number(raw); if (owned.has(id) && known.has(id) && !kept.includes(id)) kept.push(id); }
                const replay = Array.isArray(emotes.order) && emotes.order.length === kept.length && emotes.order.every((id, at) => id === kept[at]);
                if (!replay) emotes.order = kept;
                const answer = { emote_order: emotes.effectiveOrder(), emotes_owned: [...owned].filter(id => known.has(id)).sort((a, b) => a - b), idempotent_replay: replay };
                emotes.orderReceipts.set(requestId, answer);
                return envelope(answer);
            }
            











            if (key === "GET /rivals/friendly/rivals") {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                return envelope(friendlyListProjection(friendlyViewerTag()));
                });
            }
            


            if (key === "GET /rivals/friendly/waiting") {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                const waiting = Number.isInteger(fixture.friendlyWaitingOverride)
                    ? fixture.friendlyWaitingOverride
                    : friendlyListProjection(friendlyViewerTag()).waiting_on_you.length;
                return envelope({ waiting_count: waiting });
                });
            }
            



            if (key === "GET /rivals/friendly/blocks") {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                const blockedTag = friendlyPeerTagOf(friendlyViewerTag());
                return envelope({
                    blocked: fixture.friendly.blocked === true
                        ? [{ player: friendlyPlayerRow(blockedTag), created_utc: Date.now() - 3 * 86_400_000 }]
                        : []
                });
                });
            }
            




            if (key === "POST /rivals/friendly/blocks") {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                const tag = String(body?.public_tag || "").trim().toLowerCase();
                fixture.friendlyBlockRequests.push({ tag, clientRequestId: String(body?.client_request_id || "") });
                if (!body?.client_request_id) return refusal("rivals.request.invalid_client_request_id", 400);
                const viewerTag = friendlyViewerTag();
                if (!tag || tag === viewerTag) return refusal("rivals.player.not_found", 404);
                if (tag === friendlyPeerTagOf(viewerTag) && fixture.friendly.blocked !== true) {
                    fixture.friendly.blocked = true;
                    await friendlyCommitRow();
                }
                return envelope({ blocked: true });
                });
            }
            




            if (key === "POST /rivals/friendly/blocks/remove") {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                const tag = String(body?.public_tag || "").trim().toLowerCase();
                fixture.friendlyUnblockRequests.push({ tag, clientRequestId: String(body?.client_request_id || "") });
                if (!body?.client_request_id) return refusal("rivals.request.invalid_client_request_id", 400);
                const viewerTag = friendlyViewerTag();
                if (!tag || tag === viewerTag) return refusal("rivals.player.not_found", 404);
                if (tag === friendlyPeerTagOf(viewerTag) && fixture.friendly.blocked === true) {
                    fixture.friendly.blocked = false;
                    await friendlyCommitRow();
                }
                return envelope({ blocked: false });
                });
            }
            if (method === "GET" && /^\/rivals\/friendly\/pairs\/[^/]+$/.test(route)) {
                

                return friendlyAnswerWithHold(method, route, () => friendlyExclusive(async () => {
                await friendlyLoadRow();
                const peerTag = decodeURIComponent(route.split("/").pop() || "")
                    || fixture.friendly.rival.public_tag;
                
                if (friendlySettleBoard().wrote) await friendlyCommitRow();
                return envelope(friendlyPairProjection(friendlyViewerTag(), peerTag));
                }));
            }
            





            if (key === "POST /rivals/friendly/requests") {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                const friendly = fixture.friendly;
                const viewerTag = friendlyViewerTag();
                const peerTag = String(body?.public_tag || "");
                if (!peerTag || peerTag === viewerTag) {
                    return refusal("rivals.player.not_found", 404);
                }
                

                const answer = (navigate, accepted = null) => envelope({
                    request: accepted ? accepted.request : friendlyRequestProjection(viewerTag),
                    navigate_to_pair: navigate,
                    accepted_their_challenge: accepted !== null,
                    started: accepted?.started === true,
                    nudged: accepted?.nudged === true,
                    match_id: accepted?.started === true ? accepted.match_id : null
                });
                if (friendly.requestId && friendlyStateIsActive(friendly.state)) {
                    if (friendly.receiverTag === viewerTag && friendly.mode === String(body?.mode || "")) {
                        const tap = await friendlyPlayTap(viewerTag);
                        if (tap.refusal) return tap.refusal;
                        return answer(true, tap.answer);
                    }
                    return answer(true);
                }
                

                if (friendly.requestId && friendly.state === "live" && friendly.matchId && friendly.matchSettled !== true) {
                    return answer(true);
                }
                


                const cooldownNowMs = friendlyCooldownNowMs();
                const cooldownEndsMs = friendlyCancelCooldownEndsMs(viewerTag, peerTag, cooldownNowMs);
                if (cooldownEndsMs !== null) {
                    return new Response(JSON.stringify({
                        ok: false,
                        server_time_utc: fixtureServerUtc(),
                        request_id: "phase5-fixture",
                        error: { code: "rivals_friendly_cancel_cooldown", message_key: "rivals.friendly.cancel_cooldown", retryable: false }
                    }), {
                        status: 409,
                        headers: {
                            "Content-Type": "application/json; charset=utf-8",
                            "Retry-After": String(Math.max(1, Math.ceil((cooldownEndsMs - cooldownNowMs) / 1_000)))
                        }
                    });
                }
                friendly.senderTag = viewerTag;
                friendly.receiverTag = peerTag;
                

                const nextRequestId = Math.max(fixture.friendlyNextRequestId, Number(friendly.requestId || 0) + 1);
                fixture.friendlyNextRequestId = nextRequestId + 1;
                friendly.requestId = String(nextRequestId);
                friendly.state = "open";
                friendly.mode = String(body?.mode || "casting_call");
                


                friendly.receiverPlayed = false;
                friendly.picks = [];
                
                friendly.tdPicks = [];
                friendly.tdSeed = nextRequestId;
                friendly.open = false;
                
                friendly.deadlineUtc = null;
                friendly.matchId = null;
                friendly.matchSettled = false;
                friendly.cancelledByTag = null;
                friendly.createdOffsetMs = 0;
                friendly.expiresOffsetMs = 48 * 3_600_000;
                await friendlyCommitRow();
                return answer(false);
                });
            }
            if (method === "POST" && /^\/rivals\/friendly\/requests\/[^/]+\/play$/.test(route)) {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                const friendly = fixture.friendly;
                const viewerTag = friendlyViewerTag();
                const requestKey = decodeURIComponent(route.split("/").at(-2) || "");
                if (!friendly.requestId || requestKey !== String(friendly.requestId)) {
                    return refusal("rivals.friendly.not_found", 404);
                }
                const tap = await friendlyPlayTap(viewerTag);
                return tap.refusal || envelope(tap.answer);
                });
            }
            if (method === "POST" && /^\/rivals\/friendly\/requests\/[^/]+\/cancel$/.test(route)) {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                const friendly = fixture.friendly;
                const viewerTag = friendlyViewerTag();
                const requestKey = decodeURIComponent(route.split("/").at(-2) || "");
                if (!friendly.requestId || requestKey !== String(friendly.requestId)) {
                    return refusal("rivals.friendly.not_found", 404);
                }
                



                if (friendlyMatchStillRunning()) {
                    return refusal("rivals.friendly.already_live", 409);
                }
                


                const standing = friendlyRequestProjection(viewerTag);
                if (friendlyStateIsActive(friendly.state)
                    && ((standing?.draft?.open === true && standing.draft.complete !== true)
                        || (standing?.triple_draft?.open === true && standing.triple_draft.complete !== true)
                        || (standing?.pick_and_pass?.open === true && standing.pick_and_pass.complete !== true))) {
                    return refusal("rivals.friendly.already_live", 409);
                }
                

                const cancelNowMs = friendlyCooldownNowMs();
                if (friendly.state === "live") {
                    return envelope({
                        request: friendlyRequestProjection(viewerTag),
                        navigate_to_pair: false,
                        ...friendlyCancelStanding(viewerTag, friendlyPeerTagOf(viewerTag), cancelNowMs)
                    });
                }
                
                const endsAStandingRequest = friendlyStateIsActive(friendly.state);
                friendly.state = "cancelled";
                friendly.cancelledByTag = viewerTag;
                if (endsAStandingRequest) {
                    friendlyRecordCancel(viewerTag, friendlyPeerTagOf(viewerTag), friendly.requestId, cancelNowMs);
                }
                

                await friendlyCommitRow();
                return envelope({
                    request: friendlyRequestProjection(viewerTag),
                    navigate_to_pair: false,
                    ...friendlyCancelStanding(viewerTag, friendlyPeerTagOf(viewerTag), cancelNowMs)
                });
                });
            }
            



            if (key === "POST /rivals/friendly/presence") {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                const friendly = fixture.friendly;
                const viewerTag = friendlyViewerTag();
                const peerTag = String(body?.public_tag || "") || friendlyPeerTagOf(viewerTag);
                if (!friendly.presenceByTag) friendly.presenceByTag = {};
                friendly.presenceByTag[viewerTag] = {
                    here: body?.visible === true,
                    in_game: true,
                    last_seen_utc: fixtureServerUtc()
                };
                await friendlyCommitRow();
                return envelope({
                    presence: friendlyPresenceDisclosed(viewerTag) ? friendlyLeaseOf(peerTag) : null,
                    request: friendlyRequestProjection(viewerTag)
                });
                });
            }
            if (method === "POST" && /^\/rivals\/friendly\/draft\/[^/]+\/pick$/.test(route)) {
                return friendlyAnswerWithHold(method, route, () => friendlyExclusive(async () => {
                await friendlyLoadRow();
                const friendly = fixture.friendly;
                const viewerTag = friendlyViewerTag();
                const requestKey = decodeURIComponent(route.split("/").at(-2) || "");
                const card = Number(body?.card_id);
                


                if (friendly.requestId && Number(requestKey) < Number(friendly.requestId)) {
                    return refusal("rivals.friendly.draft_closed", 409);
                }
                if (!friendly.requestId
                    || requestKey !== String(friendly.requestId)
                    || (friendly.mode !== "casting_call" && friendly.mode !== "triple_draft" && friendly.mode !== "pick_and_pass")) {
                    return refusal("rivals.friendly.not_found", 404);
                }
                
                if (friendlyMatchStillRunning()) {
                    return envelope({
                        draft: friendlyDraftProjection(viewerTag),
                        triple_draft: friendlyTripleProjection(viewerTag),
                        ...friendlyPickAndPassMember(viewerTag),
                        started: true,
                        match_id: friendly.matchId
                    });
                }
                
                if (friendlyWithdrawOpeningIfDue()) {
                    await friendlyCommitRow();
                    return refusal("rivals.friendly.draft_closed", 409);
                }
                

                if (!friendlyStateIsActive(friendly.state) || friendly.open !== true) {
                    return refusal("rivals.friendly.draft_closed", 409);
                }
                
                if (!friendlyOpeningAdmitsPick(viewerTag)) {
                    return refusal("rivals.friendly.draft_closed", 409);
                }
                if (friendly.mode === "triple_draft") return await friendlyTriplePick(viewerTag, card, body);
                if (friendly.mode === "pick_and_pass") return await friendlyPassPick(viewerTag, card, body);
                if ((friendly.picks || []).length >= FRIENDLY_DRAFT_TOTAL_PICKS) {
                    return refusal("rivals.friendly.draft_closed", 409);
                }
                
                const settled = friendlySettleDraft();
                if (settled.wrote && (friendly.picks || []).length >= FRIENDLY_DRAFT_TOTAL_PICKS) {
                    await friendlyCommitRow();
                    return envelope({
                        draft: friendlyDraftProjection(viewerTag),
                        started: settled.started,
                        match_id: settled.started ? friendly.matchId : null,
                        start_refusal: settled.refusal
                    });
                }
                const picks = (friendly.picks || []).map(Number);
                const viewerIsSender = viewerTag !== friendly.receiverTag;
                


                if (FRIENDLY_PICK_IS_SENDERS[picks.length] !== viewerIsSender) {
                    return refusal("rivals.friendly.not_your_turn", 400);
                }
                if (!friendly.board.map(Number).includes(card) || picks.includes(card)) {
                    return refusal("rivals.friendly.card_unavailable", 400);
                }
                picks.push(card);
                friendly.picks = picks;
                const complete = picks.length >= FRIENDLY_DRAFT_TOTAL_PICKS;
                



                const start = complete ? friendlyStartDraftedMatch() : { started: false, refusal: null };
                if (!complete && Number.isFinite(friendly.deadlineUtc)) {
                    friendly.deadlineUtc = fixtureServerUtc(FRIENDLY_DRAFT_PICK_WINDOW_MS);
                }
                await friendlyCommitRow();
                return envelope({
                    draft: friendlyDraftProjection(viewerTag),
                    started: start.started,
                    match_id: start.started ? friendly.matchId : null,
                    start_refusal: start.refusal
                });
                }));
            }
            


            if (method === "POST" && /^\/rivals\/friendly\/draft\/[^/]+\/ready$/.test(route)) {
                return friendlyAnswerWithHold(method, route, () => friendlyExclusive(async () => {
                await friendlyLoadRow();
                const friendly = fixture.friendly;
                const viewerTag = friendlyViewerTag();
                const requestKey = decodeURIComponent(route.split("/").at(-2) || "");
                

                if (friendly.requestId && Number(requestKey) < Number(friendly.requestId)) {
                    return envelope({ draft: null, triple_draft: null });
                }
                if (!friendly.requestId
                    || requestKey !== String(friendly.requestId)
                    || (friendly.mode !== "casting_call" && friendly.mode !== "triple_draft" && friendly.mode !== "pick_and_pass")) {
                    return refusal("rivals.friendly.not_found", 404);
                }
                


                const anchor = friendlyOpeningAnchor();
                const due = anchor !== null && fixtureServerUtc() > friendlyOpeningShowUpBy(anchor);
                const showsUp = anchor !== null && !due && !friendlyOpeningShowedUp(viewerTag, anchor);
                const started = due ? null : friendlyBoardReadyDeadline(viewerTag);
                if (showsUp) friendly.shownUp = { ...(friendly.shownUp || {}), [viewerTag]: fixtureServerUtc() };
                if (started != null) friendly.deadlineUtc = started;
                if (showsUp || started != null) await friendlyCommitRow();
                return envelope({
                    draft: friendlyDraftProjection(viewerTag),
                    triple_draft: friendlyTripleProjection(viewerTag),
                    ...friendlyPickAndPassMember(viewerTag)
                });
                }));
            }
            if (method === "POST" && /^\/rivals\/cards\/[^/]+\/upgrade$/.test(route)) {
                if (fixture.upgradeFailure?.transport) {
                    throw new TypeError("fixture upgrade transport failure");
                }
                if (fixture.upgradeFailure?.messageKey) {
                    return jsonResponse({
                        ok: false,
                        error: {
                            message_key: fixture.upgradeFailure.messageKey,
                            retryable: fixture.upgradeFailure.retryable === true
                        }
                    }, Number(fixture.upgradeFailure.status) || 409);
                }
                const cardId = Number(decodeURIComponent(route.split("/").at(-2)));
                if (fixture.upgradeApplies) {
                    const row = inventory.cards.find(card => Number(card.card_id) === cardId);
                    if (!row) return refusal("rivals.upgrade.card_not_found", 404);
                    const quote = row.next_upgrade || { required_copies: 0, coin_cost: 0 };
                    const before = { ...row, next_upgrade: { ...quote } };
                    

                    const gemsForCopies = body?.use_gems_for_missing_copies === true;
                    




                    const wildRarity = (pack.cards.find(card => Number(card.spec_number) === cardId) || {}).rarity || "common";
                    const shortfall = Math.max(0, Number(quote.required_copies || 0) - Number(row.copies));
                    const wildHeld = Number(inventory.wallet.wild_cards?.[wildRarity] || 0);
                    const useWild = body?.use_wild_cards === true;
                    const wildSpent = useWild ? (gemsForCopies ? Math.min(wildHeld, shortfall) : shortfall) : 0;
                    if (wildSpent > wildHeld) return refusal("rivals.upgrade.not_enough_copies", 409);
                    if (useWild && gemsForCopies && Number(body?.expected_wild_cards) !== wildSpent) return refusal("rivals.upgrade.stale_quote", 409);
                    const quotedGems = Number(quote.gem_cost_for_missing_copies || 0);
                    const gemsSpent = !gemsForCopies ? 0 : useWild && shortfall > 0 ? (quotedGems / shortfall) * (shortfall - wildSpent) : quotedGems;
                    fixture.upgradeBodies = [...(fixture.upgradeBodies || []), { ...body }];
                    const copiesSpent = gemsForCopies
                        ? Number(row.copies)
                        : Number(quote.required_copies || 0);
                    row.level = Number(row.level) + 1;
                    row.copies = Math.max(0, Number(row.copies) - copiesSpent);
                    inventory.wallet.coins = Math.max(0, Number(inventory.wallet.coins) - Number(quote.coin_cost || 0));
                    inventory.wallet.gems = Math.max(0, Number(inventory.wallet.gems) - gemsSpent);
                    if (wildSpent) inventory.wallet.wild_cards[wildRarity] = Number(inventory.wallet.wild_cards[wildRarity]) - wildSpent;
                    fixture.upgradeCalls.push({ card_id: cardId, level: row.level, client_request_id: String(body?.client_request_id || ""), wild_cards: wildSpent });
                    return envelope({
                        card_before: before,
                        card_after: { ...row },
                        wallet: inventory.wallet,
                        spent: { coins: Number(quote.coin_cost || 0), copies: copiesSpent, gems: gemsSpent, wild_cards: wildSpent },
                        idempotent_replay: false
                    });
                }
                const projection = {
                    card_id: cardId,
                    unlocked: true,
                    level: 9,
                    copies: 20,
                    next_upgrade: { required_copies: 40, coin_cost: 1000, gem_cost_for_missing_copies: 60 }
                };
                return envelope({
                    card_before: projection,
                    card_after: projection,
                    wallet: inventory.wallet,
                    spent: {},
                    idempotent_replay: true
                });
            }
            


            if (method === "POST" && /^\/rivals\/loadouts\/[^/]+\/activate$/.test(route)) {
                const loadoutId = decodeURIComponent(route.split("/").at(-2));
                fixture.loadoutActivations.push({ loadout_id: loadoutId, client_request_id: body?.client_request_id || "" });
                if (!body?.client_request_id) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.request.client_request_id_required", retryable: false } }, 400);
                }
                if (fixture.loadoutActivateFailure) {
                    const key = fixture.loadoutActivateFailure;
                    fixture.loadoutActivateFailure = null;
                    return jsonResponse({ ok: false, error: { message_key: key, retryable: false } }, key === "rivals.loadout.stale_version" ? 409 : 400);
                }
                const target = inventory.loadouts.find(x => String(x.loadout_id) === String(loadoutId));
                if (!target) return jsonResponse({ ok: false, error: { message_key: "rivals.loadout.not_found", retryable: false } }, 400);
                for (const row of inventory.loadouts) row.active = row === target;
                inventory.summary.active_loadout_id = target.loadout_id;
                inventory.summary.active_loadout_card_ids = [...target.card_ids];
                return envelope({ summary: { ...inventory.summary }, loadouts: inventory.loadouts.map(row => ({ ...row })) });
            }
            




            if (method === "POST" && /^\/rivals\/loadouts\/[^/]+\/delete$/.test(route)) {
                const loadoutId = decodeURIComponent(route.split("/").at(-2));
                const expectedVersion = body?.expected_version;
                fixture.loadoutDeletes.push({ loadout_id: loadoutId, expected_version: expectedVersion, client_request_id: body?.client_request_id || "" });
                const refuse = (key, status) => jsonResponse({ ok: false, error: { message_key: key, retryable: false } }, status);
                const slot = Number(loadoutId);
                const max = Number(inventory.summary?.max_loadouts) || 7;
                if (!Number.isSafeInteger(slot) || slot < 1 || slot > max) return refuse("rivals.loadout.invalid_id", 400);
                if (!body?.client_request_id) return refuse("rivals.request.client_request_id_required", 400);
                if (!Number.isSafeInteger(expectedVersion) || expectedVersion < 1) return refuse("rivals.request.invalid_body", 400);
                if (slot === 1) return refuse("rivals.loadout.delete_first", 400);
                if (fixture.loadoutDeleteFailure) {
                    const key = fixture.loadoutDeleteFailure;
                    fixture.loadoutDeleteFailure = null;
                    return refuse(key, key === "rivals.loadout.stale_version" || key === "rivals.loadout.delete_active" ? 409 : 400);
                }
                const listed = () => envelope({ summary: { ...inventory.summary }, loadouts: inventory.loadouts.map(row => ({ ...row })) });
                if (String(inventory.summary?.active_loadout_id) === String(slot)) return refuse("rivals.loadout.delete_active", 409);
                const index = inventory.loadouts.findIndex(x => String(x.loadout_id) === String(slot));
                if (index < 0) return listed();
                if (Number(inventory.loadouts[index].version || 1) !== expectedVersion) return refuse("rivals.loadout.stale_version", 409);
                inventory.loadouts.splice(index, 1);
                return listed();
            }
            


            if (method === "POST" && /^\/rivals\/loadouts\/[^/]+$/.test(route)) {
                const loadoutId = decodeURIComponent(route.split("/").at(-1));
                const cardIds = Array.isArray(body?.card_ids) ? body.card_ids.map(Number).filter(Number.isSafeInteger) : [];
                const expectedVersion = Object.prototype.hasOwnProperty.call(body || {}, "expected_version")
                    ? body.expected_version
                    : undefined;
                fixture.savedLoadouts.push({
                    loadout_id: loadoutId,
                    card_ids: cardIds,
                    expected_version: expectedVersion,
                    client_request_id: body?.client_request_id || ""
                });
                if (fixture.loadoutSaveBlind) return envelope({});
                const row = inventory.loadouts.find(x => String(x.loadout_id) === String(loadoutId));
                if (!row) {
                    



                    const slot = Number(loadoutId);
                    const max = Number(inventory.summary?.max_loadouts) || 7;
                    if (!Number.isSafeInteger(slot) || slot < 1 || slot > max) {
                        return jsonResponse({ ok: false, error: { message_key: "rivals.loadout.invalid_id", retryable: false } }, 400);
                    }
                    if (expectedVersion != null && Number(expectedVersion) !== 0) {
                        return jsonResponse({ ok: false, error: { message_key: "rivals.loadout.stale_version", retryable: false } }, 409);
                    }
                    if (cardIds.length !== 8 || new Set(cardIds).size !== 8) {
                        return jsonResponse({ ok: false, error: { message_key: "rivals.loadout.requires_eight_cards", retryable: false } }, 400);
                    }
                    
                    if (fixture.loadoutCreateConflictOnce) {
                        fixture.loadoutCreateConflictOnce = false;
                        const outsider = pack.cards.map(card => card.spec_number).find(num => !cardIds.includes(num));
                        inventory.loadouts.push({ loadout_id: slot, active: false, version: 1, card_ids: [outsider, ...cardIds.slice(1)] });
                        return jsonResponse({ ok: false, error: { message_key: "rivals.loadout.stale_version", retryable: false } }, 409);
                    }
                    const created = { loadout_id: slot, active: false, version: 1, card_ids: cardIds };
                    inventory.loadouts.push(created);
                    return envelope({ loadout: { ...created }, idempotent_replay: false });
                }
                






                if (fixture.loadoutStaleVersionOnce) {
                    fixture.loadoutStaleVersionOnce = false;
                    row.version = Number(row.version || 1) + 1;
                    return jsonResponse({ ok: false, error: { message_key: "rivals.loadout.stale_version", retryable: false } }, 409);
                }
                if (expectedVersion != null && Number(expectedVersion) !== Number(row.version || 1)) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.loadout.stale_version", retryable: false } }, 409);
                }
                if (cardIds.length) row.card_ids = cardIds;
                row.version = Number(row.version || 1) + 1;
                return envelope({ loadout: { ...row }, idempotent_replay: false });
            }
            




            const publicProfileMatch = method === "GET" && /^\/rivals\/players\/([^/]+)\/profile$/.exec(route);
            if (publicProfileMatch) {
                const tag = decodeURIComponent(publicProfileMatch[1]);
                const housePerson = window.__houseFixture?.state?.people?.[tag];
                

                const pairRival = fixture.friendly?.rival?.public_tag === tag ? fixture.friendly.rival : null;
                const row = leaderboardEntries.find(entry => entry.public_tag === tag)
                    || (housePerson ? { public_tag: tag, display_name: housePerson.display_name, avatar_id: housePerson.avatar_id ?? null, trophies: 1640, collection_level: 18, rank: 40, rank_title_key: null } : null)
                    || (pairRival ? { public_tag: tag, display_name: pairRival.display_name, avatar_id: pairRival.avatar_id ?? null, trophies: pairRival.trophies, collection_level: pairRival.collection_level, rank: 57, rank_title_key: null } : null);
                if (!row) return jsonResponse({
                    ok: false,
                    error: { code: "rivals_player_not_found", message_key: "rivals.player.not_found", retryable: false }
                }, 404);
                const self = leaderboardEntries.find(entry => entry.is_self);
                const asSide = entry => ({
                    public_tag: entry.public_tag,
                    display_name: entry.display_name,
                    avatar_id: entry.avatar_id,
                    arena_id: null,
                    trophies: entry.trophies,
                    best_trophies: entry.trophies + 120,
                    collection_level: entry.collection_level,
                    global_rank: entry.rank,
                    matches: entry.rank * 37 + 40,
                    wins: Math.round((entry.rank * 37 + 40) * 0.54),
                    win_rate_bp: 5400
                });
                return envelope({
                    ...asSide(row),
                    ...(fixture.publicProfileMedal !== undefined ? { seasonal_road_medal: fixture.publicProfileMedal } : {}),
                    rank_title_key: row.rank_title_key,
                    is_self: row.is_self === true,
                    reported: fixture.publicProfileReported === true,
                    viewer: { ...asSide(self), ...(fixture.viewerMedal !== undefined ? { seasonal_road_medal: fixture.viewerMedal } : {}) },
                    head_to_head: {
                        ...(fixture.publicProfileNeverMet === true
                            ? { meetings: 0, wins: 0, losses: 0, draws: 0, last_meeting_utc: null, recent: [] }
                            : {
                                meetings: 3,
                                wins: 1,
                                losses: 2,
                                draws: 0,
                                last_meeting_utc: fixtureServerUtc(-9 * 24 * 3_600_000),
                                recent: ["loss", "loss", "win"]
                            }),
                        friendly_meetings: Number(fixture.publicProfileFriendlies) || 0,
                        last_friendly_utc: Number(fixture.publicProfileFriendlies) > 0 ? fixtureServerUtc(-20_000) : null
                    }
                });
            }
            if (key.startsWith("GET /rivals/leaderboards/")) {
                const anonymous = fixture.leaderboardAnonymous === true;
                const seeded = Array.isArray(fixture.leaderboardEntries) ? fixture.leaderboardEntries : leaderboardEntries;
                const entries = anonymous
                    ? seeded.map(({ is_self, ...rest }) => rest)
                    : seeded.map(entry => ({ ...entry }));
                const own = seeded.find(e => e.is_self);
                return envelope({
                    entries,
                    own_entry: anonymous || !own ? null : { ...own },
                    period_end_utc: url.searchParams.get("view") === "global" ? null : fixtureServerUtc(6 * 3_600_000)
                });
            }
            if (key === "POST /rivals/store/purchase-intent") {
                const requestId = String(body?.client_request_id || "");
                const replay = fixture.purchaseIntentsByRequest.get(requestId);
                



                if (replay && replay.state !== "invoice_failed") return envelope({ ...replay, idempotent_replay: true });
                if (replay) {
                    const struck = replay.request || {};
                    if (Number(body?.offer_id) !== Number(replay.offer_id)
                        || String(body?.payment_method || "") !== String(replay.payment_method || "")
                        || String(body?.currency || "") !== String(struck.currency || "")
                        || Number(body?.expected_price_amount) !== Number(struck.expected_price_amount)
                        || String(body?.expected_content_hash || "") !== String(struck.expected_content_hash || "")
                        || String(body?.payer_account || "") !== String(struck.payer_account || "")) {
                        return jsonResponse({ ok: false, server_time_utc: fixtureServerUtc(),
                            error: { message_key: "rivals.request.idempotency_conflict", retryable: false } }, 409);
                    }
                    if (fixtureServerUtc() >= Number(replay.resume_until_utc)) {
                        return jsonResponse({ ok: false, server_time_utc: fixtureServerUtc(),
                            error: { message_key: "rivals.store.purchase_intent_expired", retryable: false } }, 410);
                    }
                }
                

                if (!replay && fixture.purchaseLimitHolder(body?.offer_id)) {
                    return jsonResponse({ ok: false, server_time_utc: fixtureServerUtc(),
                        error: { message_key: "rivals.store.purchase_limit_lifetime", retryable: false } }, 409);
                }
                const paymentMethod = String(body?.payment_method || "");
                if (!replay && paymentMethod === "usdt" && fixture.usdtRefusesEmptyWallet) {
                    return jsonResponse({ ok: false, server_time_utc: fixtureServerUtc(),
                        error: { message_key: "rivals.store.insufficient_usdt_balance", retryable: false } }, 400);
                }
                

                const purchaseIntentId = replay ? Number(replay.purchase_intent_id) : ++fixture.purchaseIntentSequence;
                if (fixture.purchaseIntentIssuanceFaultsRemaining > 0) {
                    fixture.purchaseIntentIssuanceFaultsRemaining -= 1;
                    



                    const attemptExpiresUtc = replay ? Number(replay.expires_utc) : fixtureServerUtc(3_600_000);
                    const resumeUntilUtc = paymentMethod === "stripe" ? attemptExpiresUtc - 31 * 60_000 : attemptExpiresUtc;
                    const faulted = {
                        purchase_intent_id: String(purchaseIntentId),
                        offer_id: body?.offer_id || 1,
                        state: "invoice_failed",
                        payment_method: paymentMethod,
                        currency: body?.currency || "",
                        price_amount: body?.expected_price_amount,
                        expires_utc: attemptExpiresUtc,
                        resume_until_utc: resumeUntilUtc,
                        request: {
                            currency: String(body?.currency || ""),
                            expected_price_amount: body?.expected_price_amount,
                            expected_content_hash: String(body?.expected_content_hash || ""),
                            payer_account: String(body?.payer_account || "")
                        },
                        idempotent_replay: false,
                        rewards: { items: [] },
                        provider: {}
                    };
                    fixture.purchaseIntentsByRequest.set(requestId, faulted);
                    try {
                        sessionStorage.setItem(
                            "hype-fixture-purchase-intents",
                            JSON.stringify([...fixture.purchaseIntentsByRequest.entries()]));
                    } catch (_) {}
                    return jsonResponse({
                        ok: false,
                        server_time_utc: fixtureServerUtc(),
                        error: {
                            message_key: "rivals.store.invoice_create_failed",
                            retryable: true,
                            purchase_status: {
                                purchase_intent_id: String(purchaseIntentId),
                                state: "invoice_failed",
                                economic_disposition: "none",
                                economic_disposition_utc: null,
                                ...(fixtureServerUtc() < resumeUntilUtc ? { resume_until_utc: resumeUntilUtc } : {})
                            }
                        }
                    }, 503);
                }
                const hostedCheckout = !!fixture.hostedCheckoutUrl
                    && (paymentMethod === "nowpayments" || paymentMethod === "stripe");
                const provider = ["telegram", "gram", "usdt"].includes(paymentMethod) || hostedCheckout;
                
                const expiresUtc = fixtureServerUtc(paymentMethod === "gram" || paymentMethod === "usdt"
                    ? fixture.tonConnect.intentWindowMs
                    : hostedCheckout ? 3_600_000 : 60_000);
                const payerAccount = `0:${"1".repeat(64)}`;
                


                const chainProvider = paymentMethod === "gram" || paymentMethod === "usdt"
                    ? {
                        currency: paymentMethod === "gram" ? "TON" : "USDT",
                        invoice_url: "",
                        network: "mainnet",
                        asset_code: paymentMethod === "gram" ? "GRAM" : "USDT",
                        atomic_amount: paymentMethod === "gram" ? "1234567890" : "3210000",
                        atomic_scale: paymentMethod === "gram" ? 9 : 6,
                        receiver_account: `0:${"2".repeat(64)}`,
                        payer_account: payerAccount,
                        expires_utc: expiresUtc,
                        protected_transfer_envelope: `RD-${purchaseIntentId}-K4M9XQ2P`,
                        envelope_hash: "a".repeat(64),
                        ton_connect_messages: [{
                            address: paymentMethod === "gram"
                                ? "EQAiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIp3C"
                                : "EQAzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzM7SN",
                            amount: paymentMethod === "gram" ? "1234567890" : "100000000",
                            payload: paymentMethod === "gram" ? "Z3JhbS1wYXlsb2Fk" : "dXNkdC1wYXlsb2Fk"
                        }]
                    }
                    : null;
                const intent = {
                    purchase_intent_id: String(purchaseIntentId),
                    offer_id: body?.offer_id || 1,
                    state: provider ? "pending_provider" : "completed",
                    
                    payment_method: paymentMethod || "gems",
                    currency: body?.currency || "GEMS",
                    price_amount: body?.expected_price_amount ?? 75,
                    expires_utc: expiresUtc,
                    
                    idempotent_replay: !!replay,
                    rewards: { items: [] },
                    provider: chainProvider || (hostedCheckout
                        ? {
                            
                            currency: paymentMethod === "stripe" ? "STUSD" : "NPUSD",
                            invoice_url: `${fixture.hostedCheckoutUrl}?rail=${paymentMethod}&intent=${purchaseIntentId}`
                        }
                        : provider
                        ? { currency: "XTR", invoice_url: "https://t.me/$fixture_invoice" }
                        : {}),
                    ...(provider ? {} : { grant: {} })
                };
                fixture.purchaseIntentsByRequest.set(requestId, intent);
                try {
                    sessionStorage.setItem(
                        "hype-fixture-purchase-intents",
                        JSON.stringify([...fixture.purchaseIntentsByRequest.entries()]));
                } catch (_) {}
                const tonClient = fixture.tonConnect.instances.at(-1);
                if (fixture.tonConnect.switchAccountOnIntent && tonClient?.wallet?.account) {
                    fixture.tonConnect.switchAccountOnIntent = false;
                    tonClient.wallet.account.address = `0:${"4".repeat(64)}`;
                }
                if (fixture.tonConnect.switchNetworkOnIntent && tonClient?.wallet?.account) {
                    fixture.tonConnect.switchNetworkOnIntent = false;
                    tonClient.wallet.account.chain = "-3";
                }
                return envelope(intent);
            }
            if (key === "POST /rivals/payments/verify") {
                
                const answer = (() => {
                    if (fixture.scenario === "provider_failure_recovery") {
                        return jsonResponse({ ok: false, error: { message_key: "rivals.store.invoice_create_failed", retryable: false } }, 409);
                    }
                    const requestedId = String(body?.purchase_intent_id || "");
                    const requestedIntent = [...fixture.purchaseIntentsByRequest.values()]
                        .find(intent => intent.purchase_intent_id === requestedId);
                    const projectedIntent = fixture.serverPendingPurchases
                        .find(intent => intent.purchase_intent_id === requestedId);
                    


                    const endedIntent = requestedIntent ?? projectedIntent;
                    if (endedIntent?.state === "expired" || endedIntent?.state === "cancelled") {
                        return jsonResponse({
                            ok: false,
                            server_time_utc: fixtureServerUtc(),
                            error: {
                                message_key: "rivals.store.purchase_intent_expired",
                                retryable: false,
                                purchase_status: {
                                    purchase_intent_id: requestedId,
                                    state: endedIntent.state,
                                    economic_disposition: "none",
                                    economic_disposition_utc: null
                                }
                            }
                        }, 410);
                    }
                    if (requestedIntent?.state === "pending_provider" || projectedIntent?.state === "pending_provider") {
                        return jsonResponse({ ok: false, error: { message_key: "rivals.payment.awaiting_provider_callback", retryable: true } }, 409);
                    }
                    return envelope({
                        purchase_intent_id: requestedId,
                        state: "completed",
                        economic_disposition: "fulfilled",
                        economic_disposition_utc: new Date().toISOString(),
                        is_terminal: true,
                        retryable: false,
                        grant: requestedIntent?.grant || projectedIntent?.grant || {},
                        wallet: inventory.wallet,
                        idempotent_replay: false
                    });
                })();
                if (fixture.holdVerifyAnswers) await new Promise(release => fixture.verifyAnswerHolds.push(release));
                return answer;
            }
            if (key === "POST /rivals/payments/cancel") {
                if (fixture.stripeBackOutAnswer === "paid" || fixture.stripeBackOutAnswer === "unavailable") {
                    const paid = fixture.stripeBackOutAnswer === "paid";
                    return jsonResponse({
                        ok: false,
                        server_time_utc: fixtureServerUtc(),
                        error: {
                            message_key: paid ? "rivals.payment.awaiting_provider_callback" : "rivals.ui.payment_provider_unavailable",
                            retryable: true,
                            purchase_status: {
                                purchase_intent_id: String(body?.purchase_intent_id || ""),
                                state: "pending_provider",
                                economic_disposition: "none",
                                economic_disposition_utc: null
                            }
                        }
                    }, paid ? 409 : 503);
                }
                fixture.cancelledPurchaseIntents.push(body?.purchase_intent_id || "");
                if (fixture.scenario === "stripe_cancel_granted") {
                    return envelope({
                        purchase_intent_id: body?.purchase_intent_id || "",
                        state: "completed",
                        grant: {},
                        idempotent_replay: true
                    });
                }
                
                
                
                
                
                const cancelledId = String(body?.purchase_intent_id || "");
                const cancelledIntent = [...fixture.purchaseIntentsByRequest.values()]
                    .find(intent => intent.purchase_intent_id === cancelledId);
                if (cancelledIntent && cancelledIntent.state !== "pending_provider") {
                    return envelope({ ...cancelledIntent, idempotent_replay: true });
                }
                const endedState = Array.isArray(cancelledIntent?.provider?.ton_connect_messages)
                    && cancelledIntent.provider.ton_connect_messages.length > 0
                    ? "expired"
                    : "cancelled";
                fixture.resolvePurchaseIntent(cancelledId, endedState);
                return envelope({ purchase_intent_id: cancelledId, state: endedState, idempotent_replay: false });
            }
            if (key === "POST /rivals/trophy-road/claim") {
                if (fixture.scenario === "keyword_unlock_after_reward") {
                    fixture.onboarding = { ...fixture.onboarding, pending_keyword_unlock: { ...pack.keyword_unlocks[0] } };
                }
                if (Number.isFinite(Number(body?.threshold_trophies))) fixture.trophyRoadClaimed.add(Number(body.threshold_trophies));
                const authoredStop = fixture.trophyRoadStops?.[Number(body?.threshold_trophies)];
                if (authoredStop) {
                    for (const item of authoredStop) {
                        if (item.item_type === "coins") inventory.wallet.coins += Number(item.quantity) || 0;
                        if (item.item_type === "gems") inventory.wallet.gems += Number(item.quantity) || 0;
                    }
                    const granted = authoredStop.filter(item => item.item_type === "chest").map(item =>
                        grantChest(String(item.item_id || "stage_case"), [
                            { item_type: "coins", quantity: 420 },
                            { item_type: "card_copies", card_id: publicCardId("rocket_rabbit"), rarity: "common", quantity: 6 }
                        ], { source: "TrophyRoad" }));
                    return envelope({
                        wallet: { ...inventory.wallet },
                        reward: { items: authoredStop },
                        threshold_trophies: Number(body.threshold_trophies),
                        queued_chests: { chests: granted }
                    });
                }
                



                return envelope({
                    wallet: inventory.wallet,
                    reward: { items: [
                        { item_type: "coins", quantity: 250 },
                        { item_type: "gems", quantity: 7 },
                        { item_type: "card_copies", card_id: publicCardId("rocket_rabbit"), rarity: "common", quantity: 12 }
                    ] }
                });
            }
            

            if (key === "POST /rivals/seasonal-road/claim") {
                const seasonId = Number(body?.season_id), trophies = Number(body?.trophies);
                fixture.seasonalRoadClaims.push({ season_id: seasonId, trophies, client_request_id: String(body?.client_request_id || "") });
                const failure = fixture.seasonalRoadClaimFailure;
                fixture.seasonalRoadClaimFailure = null;
                if (failure) return refusal(failure.key, failure.status ?? 409);
                const road = fixture.seasonalRoadOnRoad;
                const list = !road ? [] : Number(road.season_id) === seasonId ? road.stops || [] : Number(road.previous?.season_id) === seasonId ? road.previous.stops || [] : [];
                const stop = list.find(row => Number(row.trophies) === trophies);
                if (!road) return refusal("rivals.seasonal_road.unavailable", 409);
                if (!stop) return refusal("rivals.seasonal_road.threshold_not_found", 404);
                if (!stop.reached) return refusal("rivals.seasonal_road.threshold_locked", 409);
                const replay = stop.claimed === true;
                if (!replay) {
                    stop.claimed = true;
                    road.claimable_count = Math.max(0, (Number(road.claimable_count) || 0) - 1);
                    for (const item of stop.reward?.items || []) {
                        if (item.item_type === "coins") inventory.wallet.coins += Number(item.quantity) || 0;
                        if (item.item_type === "gems") inventory.wallet.gems += Number(item.quantity) || 0;
                    }
                }
                return envelope({ wallet: { ...inventory.wallet }, reward: { items: (stop.reward?.items || []).map(item => ({ ...item })) }, idempotent_replay: replay });
            }
            

            if (key === "POST /rivals/collection-road/claim") {
                const level = Number(body?.level);
                const rung = collectionRoadState.milestones.find(row => row.level === level);
                if (!rung) return refusal("rivals.collection_road.milestone_not_found", 404);
                if (!rung.claimable) return refusal("rivals.collection_road.not_claimable");
                fixture.collectionRoadClaimed.add(level);
                return envelope({ wallet: inventory.wallet, reward: rung.reward });
            }
            


            const tournamentClaim = /^POST \/rivals\/tournaments\/(\d+)\/claim-reward$/.exec(key);
            if (tournamentClaim) {
                const claimed = Number(tournamentClaim[1]);
                fixture.tournamentClaims.push(claimed);
                if (fixture.tournamentClaimHold) await fixture.tournamentClaimHold;
                const failure = fixture.tournamentClaimFailure;
                fixture.tournamentClaimFailure = null;
                if (failure) return refusal(failure.key, failure.status ?? 409, failure.retryable === true);
                const held = fixture.tournamentAbsent ? fixture.tournamentAbsent : tournament;
                const prior = held.prior_claim;
                if (prior && Number(prior.tournament_id) === claimed) {
                    held.prior_claim = null;
                    return envelope({ wallet: inventory.wallet, rank_reward_tier: prior.rank_reward_tier, reward: { items: [{ item_type: "gems", quantity: prior.rank_reward_gems }] } });
                }
                const own = tournament.own_entry;
                if (fixture.tournamentAbsent || Number(tournament.tournament?.tournament_id) !== claimed || own?.reward_claimable !== true) return refusal("rivals.tournament.rewards_not_claimable");
                own.reward_claimable = false;
                own.reward_claimed_utc = new Date().toISOString();
                return envelope({ wallet: inventory.wallet, rank_reward_tier: own.rank_reward_tier, reward: { items: [{ item_type: "gems", quantity: own.rank_reward_gems }] } });
            }
            if (key === "POST /rivals/inbox/fixture-reward/claim") return envelope({
                wallet: inventory.wallet,
                reward: { items: [
                    { item_type: "wild_cards", rarity: "rare", quantity: 3 },
                    { item_type: "card_copy", card_id: publicCardId("bruno_the_bear"), rarity: "common", quantity: 4 }
                ] }
            });
            



            if (method === "POST" && /^\/rivals\/inbox\/[0-9]+\/read$/.test(route)) {
                const messageId = route.split("/").at(-2);
                const message = inbox.messages.find(row => String(row.message_id) === messageId);
                if (!message) return refusal("rivals.notification.not_found", 404);
                const idempotentReplay = message.unread !== true;
                message.unread = false;
                inbox.unread_count = inbox.messages.filter(row => row.unread === true).length;
                return envelope({ message: { ...message }, idempotent_replay: idempotentReplay });
            }
            if (key === "POST /rivals/inbox/read-all") {
                const through = /^[0-9]+$/.test(String(body?.read_through_message_id ?? "")) ? String(body.read_through_message_id) : "0";
                let opened = 0;
                for (const row of inbox.messages) {
                    if (row.unread === true && BigInt(row.message_id) <= BigInt(through)) {
                        row.unread = false;
                        opened += 1;
                    }
                }
                inbox.unread_count = inbox.messages.filter(row => row.unread === true).length;
                return envelope({ opened_count: opened, idempotent_replay: opened === 0, read_through_message_id: through });
            }
            if (key.includes(`/rivals/matches/${MATCH_ID}/heartbeat`)) {
                
                if (!matchRowHasStarted()) {
                    fixture.restHeartbeatsRefused += 1;
                    return jsonResponse({
                        ok: false,
                        server_time_utc: fixtureServerUtc(),
                        request_id: "phase5-fixture",
                        error: { code: "rivals_match_assets_not_ready", message_key: "rivals.match.assets_not_ready", retryable: false }
                    }, 404);
                }
                return envelope({ snapshot: fixture.currentSnapshot || buildSnapshot(), events: [] });
            }
            if (key.includes(`/rivals/matches/${MATCH_ID}/play-card`)) return envelope({ accepted: true, snapshot: fixture.currentSnapshot || buildSnapshot(), events: [] });
            



            if (key === `POST /rivals/matches/${MATCH_ID}/commands/emote`) {
                return envelope({ accepted: true, error_key: "", events: [], match_ended: false, idempotent_replay: false,
                    emote_expires_utc_ms: Date.now() + 20_000 });
            }
            if (route === `/rivals/matches/${MATCH_ID}/result`) {
                fixture.matchResultReads += 1;
                if (fixture.matchResultFailuresRemaining > 0) {
                    fixture.matchResultFailuresRemaining -= 1;
                    return jsonResponse({ ok: false, error: { message_key: "rivals.ui.connection_retry", retryable: true } }, 503);
                }
                const settled = fixture.matchResult ? null : fixture.finalizedMatchRecord();
                if (settled) {
                    



                    const blue = fixture.selfSeat !== "red";
                    return envelope({
                        match: {
                            ...matchSummary,
                            state: "finalized",
                            active: false,
                            result_available: true,
                            result: blue ? "player_a" : "player_b",
                            end_reason: "second_ovation",
                            finalized_utc: settled.finalized_utc,
                            rival_emotes_muted: false,
                            taunts: [],
                            asset_bundle_hash: null,
                            asset_visual_revision: null,
                            asset_audio_revision: null,
                            asset_ready_deadline_utc: null,
                            asset_readiness_status: null
                        },
                        trophy_deltas: (() => {
                            if (settled.mode === "boss") return { player_a: 0, player_b: 0 };
                            const own = Number.isSafeInteger(settled.trophy_delta) ? settled.trophy_delta : 30;
                            return { player_a: blue ? own : -own, player_b: blue ? -own : own };
                        })(),
                        final_shares: { blue_ovations: blue ? 2 : 0, red_ovations: blue ? 0 : 2, stages: [] },
                        terminal_delivery: terminalDeliveryFor(bootstrap.player.player_id)
                    });
                }
                return envelope(fixture.matchResult || { match: { ...matchSummary, result_available: false } });
            }
            

            if (method === "POST" && route === `/rivals/matches/${MATCH_ID}/result/ack` && fixture.finalizedMatchRecord()) {
                const records = storedFinalizedMatches();
                const record = records[MATCH_ID];
                const version = Number(body?.final_result_version);
                if (version !== 1) return refusal("rivals.match.result_not_ready", 400);
                const replay = record.acknowledged === true;
                record.acknowledged = true;
                writeFinalizedMatches(records);
                fixture.terminalAcknowledgements.push({ matchId: MATCH_ID, version, replay });
                return envelope({ match_id: MATCH_ID, final_result_version: version, acknowledged: true, idempotent_replay: replay });
            }
            





            if (method === "POST" && /^\/rivals\/chests\/[^/]+\/open$/.test(route)) {
                const chestId = Number(decodeURIComponent(route.split("/").at(-2)));
                const row = (chests.chests || []).find(chest => Number(chest.chest_id) === chestId);
                if (!row) return refusal("rivals.chest.not_found", 404);
                if (row.state === "opened") return refusal("rivals.chest.already_opened");
                row.state = "opened";
                chests.chests = (chests.chests || []).filter(chest => chest.chest_id !== row.chest_id);
                const payload = economyState.payloadByChestId.get(row.chest_id)
                    || { items: [{ item_type: "coins", quantity: 100 }] };
                return envelope({
                    wallet: walletEnvelope(),
                    chest: { chest_id: row.chest_id, chest_key: row.chest_key, rarity: row.rarity, source: row.source },
                    reward: payload,
                    idempotent_replay: false
                });
            }
            if (key === "POST /rivals/season-road/skip-tier") {
                

                const skipReceipts = fixture.skipTierReceipts = fixture.skipTierReceipts || new Map();
                const replayed = skipReceipts.get(String(body?.client_request_id || ""));
                if (replayed) return envelope(replayed);
                const tiers = Math.max(0, Number(body?.tiers) || 0);
                const cost = Number(season.tier_skip_gem_cost) * tiers;
                if (!tiers || !Number.isFinite(cost) || cost <= 0) return refusal("rivals.ui.error_generic", 400);
                if (Number(body?.season_id) !== Number(season.season_id)) return refusal("rivals.store.stale_quote");
                if (inventory.wallet.gems < cost) return refusal("rivals.store.insufficient_gems");
                inventory.wallet.gems -= cost;
                




                const skipTierPoints = Math.max(1, Number(season.tier_points) || 1);
                const lastPrize = (season.thresholds || []).reduce((max, row) => Math.max(max, Number(row.progress) || 0), 0);
                const lastPrizePoints = lastPrize * skipTierPoints;
                season.ovation_points += Math.min(tiers * skipTierPoints, Math.max(0, lastPrizePoints - Number(season.ovation_points || 0)));
                season.tier = Math.min(lastPrize, Math.floor(Number(season.ovation_points) / skipTierPoints));
                season.points_to_next_tier = season.tier >= lastPrize ? 0 : (season.tier + 1) * skipTierPoints - Number(season.ovation_points);
                





                for (const threshold of season.thresholds) {
                    if (Number(threshold.progress) <= season.tier) threshold.unlocked = true;
                }
                fixture.economySkips = (fixture.economySkips || 0) + tiers;
                const skipReceipt = { wallet: walletEnvelope(), tiers_skipped: tiers, ovation_points: season.ovation_points, gems_spent: cost, idempotent_replay: false };
                if (body?.client_request_id) skipReceipts.set(String(body.client_request_id), skipReceipt);
                return envelope(skipReceipt);
            }
            



            const priorVault = season.previous_season?.bonus_vault;
            if (key === "POST /rivals/bonus-vault/claim" && priorVault
                && Number(body?.season_id) === Number(season.previous_season.season_id)) {
                const claimNumber = Number(body?.claim_number) || 0;
                (fixture.priorVaultClaims = fixture.priorVaultClaims || []).push(claimNumber);
                if (claimNumber !== (Number(priorVault.claimed) || 0) + 1) return refusal("rivals.bonus_vault.claim_order_required");
                if (!(Number(priorVault.available_claims) > 0)) return refusal("rivals.bonus_vault.daily_cap_reached");
                const reward = priorVault.reward || { items: [] };
                for (const item of reward.items || []) {
                    if (item.item_type === "coins") inventory.wallet.coins += Number(item.quantity) || 0;
                    if (item.item_type === "gems") inventory.wallet.gems += Number(item.quantity) || 0;
                }
                priorVault.claimed = claimNumber;
                priorVault.next_claim_number = claimNumber + 1;
                priorVault.available_claims = Number(priorVault.available_claims) - 1;
                priorVault.daily_claims_remaining = Math.max(0, (Number(priorVault.daily_claims_remaining) || 0) - 1);
                return envelope({ wallet: walletEnvelope(), reward, claim_number: claimNumber, track: priorVault.track || "free", idempotent_replay: false, queued_chests: { chests: [] } });
            }
            



            if (key === "POST /rivals/bonus-vault/claim" && fixture.bonusVaultServer) {
                const server = fixture.bonusVaultServer;
                const claimNumber = Number(body?.claim_number) || 0;
                const answer = messageKey => {
                    (fixture.bonusVaultCalls = fixture.bonusVaultCalls || []).push({ claim_number: claimNumber, answer: messageKey });
                };
                if (claimNumber <= 0) { answer("rivals.bonus_vault.invalid_claim_number"); return refusal("rivals.bonus_vault.invalid_claim_number", 400); }
                const vault = projectBonusVault(season, server);
                const reward = server.reward || { items: [] };
                if (claimNumber <= vault.claimed) {
                    answer("replay");
                    return envelope({ wallet: walletEnvelope(), reward, claim_number: claimNumber, track: vault.track, idempotent_replay: true, queued_chests: { chests: [] } });
                }
                if (!vault.unlocked) { answer("rivals.bonus_vault.locked"); return refusal("rivals.bonus_vault.locked"); }
                if (claimNumber !== vault.claimed + 1) { answer("rivals.bonus_vault.claim_order_required"); return refusal("rivals.bonus_vault.claim_order_required"); }
                if (claimNumber > vault.earned_claims) { answer("rivals.bonus_vault.locked"); return refusal("rivals.bonus_vault.locked"); }
                if (vault.daily_claims_remaining <= 0) { answer("rivals.bonus_vault.daily_cap_reached"); return refusal("rivals.bonus_vault.daily_cap_reached"); }
                for (const item of reward.items || []) {
                    if (item.item_type === "coins") inventory.wallet.coins += Number(item.quantity) || 0;
                    if (item.item_type === "gems") inventory.wallet.gems += Number(item.quantity) || 0;
                }
                server.claimed = claimNumber;
                server.claims_today = (Number(server.claims_today) || 0) + 1;
                season.bonus_vault = projectBonusVault(season, server);
                season.bonus_vault_claims = server.claimed;
                answer("granted");
                return envelope({ wallet: walletEnvelope(), reward, claim_number: claimNumber, track: vault.track, idempotent_replay: false, queued_chests: { chests: [] } });
            }
            if (key === "POST /rivals/season-road/claim") {
                if (fixture.seasonClaimHold) await fixture.seasonClaimHold;
                const failure = (fixture.seasonClaimFailures || []).shift();
                if (failure?.status === 429 && !failure.key) {
                    return new Response("", { status: 429, headers: { "Retry-After": String(failure.retryAfter ?? 1) } });
                }
                if (failure) return refusal(failure.key, failure.status ?? 409, failure.retryable === true);
                const track = String(body?.track || "");
                const progress = Number(body?.threshold_progress) || 0;
                


                const prior = season.previous_season && Number(body?.season_id) === Number(season.previous_season.season_id)
                    ? season.previous_season : null;
                const current = (season.thresholds || []).find(row => Number(row.progress) === progress);
                const threshold = prior ? (prior.thresholds || []).find(row => Number(row.progress) === progress) : current;
                if (!threshold) return refusal("rivals.season.threshold_not_found", 404);
                if (!threshold.unlocked) return refusal("rivals.season.threshold_locked");
                


                const normalized = { free: "free", diamond: "diamond", gold: "diamond", premium: "diamond", pass: "diamond", paid: "diamond" }[track];
                if (normalized === undefined) return refusal("rivals.ui.error_generic", 400);
                const entitlement = normalized === "free" ? 0 : 1;
                

                if (Number((prior || season).pass_tier || 0) < entitlement) return refusal("rivals.season.pass_required");
                const claimedField = { free: "free_claimed", diamond: "diamond_claimed" }[normalized];
                if (threshold[claimedField] === true) return refusal("rivals.season.already_claimed");
                threshold[claimedField] = true;
                const rewardField = { free: "free_reward", diamond: "diamond_reward" }[normalized];
                const authoredReward = threshold[rewardField] || (prior && current?.[rewardField]) || { items: [] };
                


                const reward = {
                    ...authoredReward,
                    items: (authoredReward.items || []).map(item => {
                        if (item.item_type !== "avatar") return item;
                        const avatarId = Number(fixture.roadAvatarId) || 4242;
                        const owned = fixture.avatars?.owned_avatars;
                        if (owned && !owned.some(row => Number(row.avatar_id) === avatarId)) {
                            owned.unshift({ avatar_id: avatarId, source: "season_road" });
                            fixture.avatars.owned_avatar_ids?.unshift(avatarId);
                        }
                        return { ...item, avatar_id: avatarId };
                    })
                };
                const grantedByThisClaim = [];
                for (const item of reward.items || []) {
                    if (item.item_type === "coins") inventory.wallet.coins += Number(item.quantity) || 0;
                    if (item.item_type === "gems") inventory.wallet.gems += Number(item.quantity) || 0;
                    if (item.item_type === "chest") {
                        grantedByThisClaim.push(grantChest(String(item.item_id || "stage_case"),
                            [{ item_type: "coins", quantity: 250 }], { source: "SeasonRoad" }));
                    }
                }
                











                return envelope({
                    wallet: walletEnvelope(), reward, track: normalized, threshold_progress: progress,
                    queued_chests: grantedByThisClaim, idempotent_replay: false
                });
            }
            if (key === "POST /rivals/store/coin-purchase") {
                const offer = economyOffer(body?.offer_id);
                if (!offer) return refusal("rivals.store.offer_not_found", 404);
                if (String(body?.expected_content_hash || "") !== String(store.content_hash || "")) {
                    return refusal("rivals.store.stale_quote");
                }
                const quoted = (offer.resolved_prices || []).find(price => String(price.currency).toUpperCase() === "COINS");
                if (!quoted || Number(body?.expected_coin_price) !== Number(quoted.amount)) {
                    return refusal("rivals.store.stale_quote");
                }
                const card = offer.card_offer || null;
                if (card && (String(body?.expected_card_id ?? "") !== String(card.card_id ?? "")
                    || Number(body?.expected_copies) !== Number(card.copies))) {
                    return refusal("rivals.store.stale_quote");
                }
                if (offer.sold_out === true) return refusal("rivals.store.offer_limit_reached");
                if (inventory.wallet.coins < Number(quoted.amount)) return refusal("rivals.store.insufficient_coins");
                inventory.wallet.coins -= Number(quoted.amount);
                offer.sold_out = true;
                


                const reward = card
                    ? { items: [{ item_type: "card_copies", card_id: publicCardId(card.card_id), rarity: card.rarity, quantity: card.copies }] }
                    : { items: offer.rewards?.items || [] };
                return envelope({ wallet: walletEnvelope(), reward, idempotent_replay: false });
            }
            if (key === "POST /rivals/store/free-gift/claim") {
                const offer = economyOffer(body?.offer_id);
                


                const ladderStep = offer?.offer_type === "ladder_step" && !(offer.prices || []).length;
                if (!offer || (offer.offer_type !== "free_gift" && !ladderStep)) return refusal("rivals.store.offer_not_found", 404);
                if (String(body?.expected_content_hash || "") !== String(store.content_hash || "")) {
                    return refusal("rivals.store.stale_quote");
                }
                if (String(body?.expected_utc_date || "") !== String(store.claim_utc_date || "")) {
                    return refusal("rivals.store.stale_quote");
                }
                if (ladderStep) {
                    if (offer.contextual?.phase !== "now") return refusal("rivals.store.offer_not_eligible", 400);
                    offer.contextual.phase = "done";
                    offer.available = false;
                    offer.sold_out = true;
                    const next = store.offers.find(row => row?.offer_type === "ladder_step"
                        && Number(row.contextual?.step) === Number(offer.contextual.step) + 1);
                    if (next) {
                        next.contextual.phase = "now";
                        next.available = true;
                    }
                    for (const item of offer.rewards?.items || []) {
                        if (item.item_type === "coins") inventory.wallet.coins += Number(item.quantity) || 0;
                    }
                    fixture.ladderClaims = [...(fixture.ladderClaims || []), offer.offer_key];
                    return envelope({
                        wallet: walletEnvelope(),
                        utc_date: store.claim_utc_date,
                        queued_chests: chests,
                        reward: { items: offer.rewards?.items || [] },
                        idempotent_replay: false
                    });
                }
                




                if (offer.claimed_today === true) return refusal("rivals.store.purchase_limit_day");
                offer.claimed_today = true;
                offer.next_claim_utc = fixtureServerUtc(24 * 3_600_000);
                const chestItem = (offer.rewards?.items || []).find(item => item.item_type === "chest");
                const granted = grantChest(String(chestItem?.item_id || "stage_case"),
                    [{ item_type: "coins", quantity: 60 },
                     { item_type: "card_copies", card_id: economyCards.dailyOffer, rarity: "common", quantity: 4 }],
                    { source: "Daily" });
                fixture.economyFreeChestId = granted.chest_id;
                return envelope({
                    wallet: walletEnvelope(),
                    utc_date: store.claim_utc_date,
                    queued_chests: chests,
                    reward: { items: offer.rewards?.items || [] },
                    idempotent_replay: false
                });
            }
            

            if (method === "GET" && route === "/rivals/park/warm") {
                window.__parkWarmAsks = (window.__parkWarmAsks || 0) + 1;
                return envelope({ cards: Array.isArray(window.__parkWarmCards) ? window.__parkWarmCards : [], boss: Array.isArray(window.__parkWarmBoss) ? window.__parkWarmBoss : [] });
            }
            if (Object.hasOwn(dataByRoute, key)) return envelope(dataByRoute[key]);
            return envelope({});
        };
        


        if (window.__houseFixture?.decorateFetch) window.fetch = window.__houseFixture.decorateFetch(window.fetch);

        

        const realAudioScenario = fixtureSearch.get("audio") === "real";
        if (!realAudioScenario) window.HypeRivalsAudio = Object.freeze({
            prepareLaunch() { fixture.audioCalls.push({ method: "prepareLaunch" }); return Promise.resolve(); },
            initialize(settings) { fixture.audioCalls.push({ method: "initialize", settings }); },
            setSettings(settings) { fixture.audioCalls.push({ method: "setSettings", settings }); },
            setRoute(route) { fixture.audioCalls.push({ method: "setRoute", route }); },
            preloadGroup(group) { fixture.audioCalls.push({ method: "preloadGroup", group }); },
            handleMatchSnapshot() {}, handleMatchEnd() {}, handleMatchEvents() {},
            handleUiAction(action, payload) { fixture.audioCalls.push({ method: "handleUiAction", action, payload }); },
            playCardDialogCue(cardId) { fixture.audioCalls.push({ method: "playCardDialogCue", cardId }); return Promise.resolve("card"); },
            
            prepareCardDialogSounds(cardId, semantics) { fixture.audioCalls.push({ method: "prepareCardDialogSounds", cardId, semantics: [...(semantics || [])] }); },
            playCardDialogSound(cardId, semantic) { fixture.audioCalls.push({ method: "playCardDialogSound", cardId, semantic, at: performance.now() }); return "played"; },
            stopCardDialogSounds(cardId) { fixture.audioCalls.push({ method: "stopCardDialogSounds", cardId, at: performance.now() }); },
            handleCommerceReceipt(receipt, options) {
                fixture.audioCalls.push({ method: "handleCommerceReceipt", receipt, options });
                return false;
            },
            trigger(name, payload) { fixture.audioCalls.push({ method: "trigger", name, payload }); },
            


            pulseHaptic(name) { fixture.audioCalls.push({ method: "pulseHaptic", name }); return false; },
            


            coachVoice: Object.freeze({
                prefetch() { fixture.audioCalls.push({ method: "coachVoice.prefetch" }); return Promise.resolve(Object.freeze({ locale: "en", clips: 0, loaded: 0 })); },
                play(beat) { fixture.audioCalls.push({ method: "coachVoice.play", beat }); },
                stop() { fixture.audioCalls.push({ method: "coachVoice.stop" }); },
                enabled() {
                    const settings = window.RR?.Store?.get?.()?.settings;
                    return settings?.sound !== false && settings?.coachVoice !== false;
                }
            }),
            status() { return { manifestLoaded: true, assetsReady: true, unlocked: false,
                launchRevision: "sha256-7f2e0327c474bae87472f0776494ae7e76c6912fe0888d4db0446d94a63aaf96" }; }
        });
        try { localStorage.setItem("rr_onboarded_v2", "1"); localStorage.setItem("rr_route", "home"); } catch {}
        


        if (fixtureSearch.get("promos") !== "1") {
            const today = new Date(), day = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
            try { localStorage.setItem("rivals.promo_days.v1", JSON.stringify({ account: String(fixture.bootstrap?.player?.player_id || "9001"), pass: day, refer: day, at: 0 })); } catch {}
        }
        
        seedRookieCoachLedger();

        








        fixture.earlyRestoreStarted = false;
        if (fixtureSearch.get("early_restore") === "1") {
            const shell = await (await nativeFetch("/rivals.html", { cache: "no-store" })).text();
            const head = shell.match(/<meta name="referrer" content="no-referrer">(?:\s*<meta[^>]*>)*\s*<script>([\s\S]*?)<\/script>/u)?.[1];
            if (!head) throw new Error("the head script of rivals.html is not where the harness lifts it from");
            const headTag = document.createElement("script");
            headTag.textContent = head;
            document.head.appendChild(headTag);
            fixture.earlyRestoreStarted = !!window.startHypeRivalsEarlyAuth?.();
            const laterProof = String(fixtureSearch.get("early_restore_proof") || "");
            if (laterProof) localStorage.setItem("hype-rivals-session-proof-v1", laterProof);
            

            const appDelayMs = Number(fixtureSearch.get("early_restore_app_delay_ms") || 0);
            if (appDelayMs > 0) await new Promise(resolve => setTimeout(resolve, appDelayMs));
            if (fixtureSearch.get("early_restore_take") === "old") fixture.earlyRestoreTakenByOldApp = window.takeHypeRivalsEarlyAuth?.() ?? null;
            if (fixtureSearch.get("early_restore_take") === "restore") fixture.earlyRestoreTakenByOldApp = window.takeHypeRivalsEarlyAuth?.("restore") ?? null;
        }
        fixture.appLoadAt = performance.now();
        const loadScript = source => loadHarnessScript(source, document.body);
        if (realAudioScenario) await loadRealAudioModule(loadScript);
        await loadScript("/production/rivals-v2-art.js");
        await loadScript("/production/rivals-match.js");
        


        if (!fxModuleWithheld) await loadScript("/js/rivals-route-fx.js");
        await loadScript("/production/rivals.js");
        const exposeProductionApi = document.createElement("script");
        exposeProductionApi.textContent = "window.RR = RR;";
        document.body.appendChild(exposeProductionApi);
        

        if (telegramRequiredScenario || webSigninRequiredScenario) {
            


            await waitForLanding(() => document.querySelector(".state-title")
                || (window.RR?.App?.route === "home" && document.querySelector("[data-act='find']")),
                "explicit Telegram launch resolution");
        } else if ((authHandoffRetryScenario || authHandoffRejectedScenario || authHandoffReloadScenario)
            && authFailureExpectedThisLoad) {
            await waitForLanding(
                () => document.querySelector('[role="alertdialog"] [data-global-error-action]'),
                "account handoff authentication failure");
        } else if (tutorialScenario) {
            await waitForLanding(() => window.RR?.App?.route === "match"
                    && window.RR?.Match?.training?.id === scenarioTutorialId,
                "production tutorial resume screen");
        } else if (liveMatchScenario) {
            await waitForLanding(() => window.RR?.App?.route === "match"
                    && String(window.RR?.Match?._summary?.match_id || "") === MATCH_ID,
                "production live match resume screen");
        } else if (accountScenario) {
            

            await waitForLanding(() => document.querySelector('#overlay [data-account-surface="gate"]')
                    || document.querySelector('[role="alertdialog"] [data-global-error-action]')
                    || (window.RR?.App?.route === "home" && document.querySelector("[data-act='find']")),
                "account scenario landing: Home, the signed-out screen or a startup card");
        } else if (welcomeScenario && !welcomeAccountCreated()) {
            
            await waitForLanding(() => document.querySelector("#screen [data-welcome] [data-act='welcomestart']"),
                "production welcome page");
        } else if (firstRunScenario) {
            


            await waitForLanding(() => window.RR?.App?.route === "match"
                    && window.RR?.Match?.training?.id === "first_show"
                    && document.querySelector("#m-board [data-stage]"),
                "production first-run First Show board");
        } else if (deepLinkScenario) {
            await waitForLanding(() => typeof window.RR?.App?.route === "string" && window.RR.App.route !== ""
                    && document.querySelector("#screen .scr-body,[data-act='find']"),
                "production deep-linked screen");
        } else {
            await waitForLanding(() => window.RR?.App?.route === "home" && document.querySelector("[data-act='find']"),
                "production home screen");
        }

        












        const OPEN_MATCH_HANG_MS = 60_000;
        fixture.openMatch = async options => {
            



            if (globalThis.__fixtureMatchRenderer === "gpu" && !new URLSearchParams(location.search).has("match_renderer")) {
                await waitFor(() => {
                    const M = window.RR.Match;
                    if (typeof M.parkGl !== "function" || M.parkGl() !== "pending") return true;
                    if (M._parkView) M.stopParkBoard();
                    return false;
                }, "the GPU stage", OPEN_MATCH_HANG_MS);
            }
            window.RR.Match.begin();
            try {
                await waitFor(() => window.RR.Match.m?.phase === "opening", "server matchmaking projection", OPEN_MATCH_HANG_MS);
            } catch (error) {
                throw new Error(`${error.message}; phase=${window.RR.Match.m?.phase}; reports=${JSON.stringify(productReports)}; transport=${JSON.stringify(window.HypeRivalsMatch?.viewState?.())}; invocations=${JSON.stringify(fixture.connection?.invocations || [])}; api=${JSON.stringify(fixture.apiCalls.slice(-8))}`);
            }
            window.RR.Match.startPlay();
            const connection = await waitFor(() => fixture.connection?.state === "Connected" && fixture.connection, "SignalR connection", OPEN_MATCH_HANG_MS);
            const snapshot = buildSnapshot(options);
            const bootstrapEvents = [
                normalizeEvent({ sequence: 1, timeMs: snapshot.match.timeMs, type: "match_started", detail: "phase5_fixture" }),
                normalizeEvent({ sequence: 2, timeMs: snapshot.match.timeMs, type: "boundary_processed", detail: "phase5_fixture" })
            ];
            await connection.emit("Resume", {
                snapshot,
                events: bootstrapEvents,
                eventWindow: { afterSequence: 0, throughSequence: 2 }
            });
            await waitFor(() => window.RR.Match.m?.phase === "playing" && document.querySelector(".cardgrid"), "production match board", OPEN_MATCH_HANG_MS);
            return snapshot;
        };
        








        const resumeHang = async (predicate, message) => {
            try {
                return await waitFor(predicate, message, OPEN_MATCH_HANG_MS);
            } catch (error) {
                throw new Error(`${error.message}; phase=${window.RR.Match.m?.phase}; reports=${JSON.stringify(productReports)}; transport=${JSON.stringify(window.HypeRivalsMatch?.viewState?.())}; connections=${JSON.stringify((fixture.connections || []).map(row => ({ url: row.url, state: row.state })))}; api=${JSON.stringify(fixture.apiCalls.slice(-8))}`);
            }
        };
        fixture.resumeLiveMatch = async options => {
            const connection = await resumeHang(() => fixture.connection?.state === "Connected" && fixture.connection,
                "resumed match SignalR connection");
            await resumeHang(() => ["opening", "playing"].includes(window.RR.Match.m?.phase), "resumed match readiness");
            const snapshot = buildSnapshot(options);
            await connection.emit("Resume", {
                snapshot,
                events: [
                    normalizeEvent({ sequence: 1, timeMs: snapshot.match.timeMs, type: "match_started", detail: "phase5_fixture" }),
                    normalizeEvent({ sequence: 2, timeMs: snapshot.match.timeMs, type: "boundary_processed", detail: "phase5_fixture" })
                ],
                eventWindow: { afterSequence: 0, throughSequence: 2 }
            });
            await resumeHang(() => window.RR.Match.m?.phase === "playing" && document.querySelector(".cardgrid"), "resumed match board");
            return snapshot;
        };
        fixture.emitSnapshot = async options => {
            const snapshot = buildSnapshot(options);
            await fixture.connection.emit("Snapshot", snapshot);
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            return snapshot;
        };
        








        const firstShowLesson = pack.tutorials.find(entry => entry?.id === "first_show") || null;
        const firstShowOpening = Number((firstShowLesson?.script || []).find(step => step?.actor === "player")?.card_id) || null;
        fixture.firstShowOpeningCard = firstShowOpening;
        fixture.firstShowOverlay = (beat, overrides = {}) => ({
            tutorialId: "first_show",
            stepId: String(firstShowLesson?.step_id || "tutorial_first_show"),
            lesson: 1,
            titleKey: "",
            promptKey: `rivals.hype.v2.tutorial.first_show.${beat}.lead`,
            bodyKey: `rivals.hype.v2.tutorial.first_show.${beat}.body`,
            suggestedCardId: beat === "m1" ? firstShowOpening : null,
            suggestedStageId: beat === "m1" ? 1 : null,
            suggestedTargetInstanceId: null,
            avoidStageId: null,
            completionType: "match_win",
            completed: false,
            activeCueId: "",
            beat,
            held: ["m1", "m4c", "m4d", "m5", "m6", "m7"].includes(beat),
            clock_running: beat === "m8",
            

            clock_zero_ms: ["m5", "m6", "m7", "m8"].includes(beat) ? 20_000 : 0,
            energy_running: !["m1", "m2", "m3"].includes(beat),
            locked_stage_id: null,
            ...overrides
        });
        fixture.firstShowSnapshot = (beat, options = {}) => {
            const deck = (firstShowLesson?.starter_deck || []).map(Number);
            const quiet = { isOpen: true, winner: "none", blueHypeMilli: 0, redHypeMilli: 0 };
            


            const cursor = Number(window.HypeRivalsMatch?.viewState?.()?.lastEventSequence) || 0;
            const snapshot = buildSnapshot({
                lastEventSequence: cursor,
                timeMs: 1_000,
                energy: 5,
                blueOvations: 0,
                redOvations: 0,
                acts: [],
                hand: deck.slice(0, 4),
                nextPreview: deck[4] ?? null,
                viewerPermutation: deck,
                viewerLevels: deck.map(() => 1),
                legalIntents: [],
                targetableIntents: [],
                ...options,
                stageOverrides: Object.fromEntries([0, 1, 2].map(stageId => [stageId, { ...quiet, ...(options.stageOverrides?.[stageId] || {}) }])),
                coachOverlay: fixture.firstShowOverlay(beat, options.overlay || {})
            });
            snapshot.crowdMilliHype = 150_000;
            return snapshot;
        };
        fixture.emitFirstShow = async (beat, options = {}) => {
            const snapshot = fixture.firstShowSnapshot(beat, options);
            if (options.resume) {
                const sequence = snapshot.match.lastEventSequence;
                await fixture.connection.emit("Resume", { snapshot, events: [], eventWindow: { afterSequence: sequence, throughSequence: sequence } });
            } else {
                await fixture.connection.emit("Snapshot", snapshot);
            }
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            return snapshot;
        };
        fixture.emitEvents = async events => {
            const normalized = events.map(normalizeEvent);
            await fixture.connection.emit("Events", normalized);
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            return normalized;
        };
        fixture.reconnect = async snapshotOptions => {
            const root = window.RR.Match.root;
            await fixture.connection.triggerReconnecting();
            const during = window.RR.Match.root;
            await fixture.connection.triggerReconnected();
            await fixture.connection.emit("Resume", { snapshot: buildSnapshot(snapshotOptions), events: [] });
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            return { rootStable: root === during && root === window.RR.Match.root };
        };
        fixture.play = (index, aim) => window.RR.Match.tryPlay(index, aim);
        fixture.ready = true;
    }

    boot().catch(error => {
        fixture.bootError = { message: error.message, stack: error.stack };
        console.error("[phase5 fixture boot]", error);
    });
})();
