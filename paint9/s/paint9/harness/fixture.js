(() => {
    "use strict";

    const fixture = window.__harness;
    const nativeFetch = window.fetch.bind(window);
    /* The park module looks for a file it marked as fetched in the browser's own cache first. This harness serves pictures
       no-store and its page routes switch that cache off, so every look would be refused. The Node case in
       test-park-board.mjs (THE FILE THE PHONE THREW AWAY) keeps it on. */
    window.__PARK_LOOK__ = false;
    /* What the client itself reports on this host when a step gives up ("[rivals live asset recovery failed]",
       "[rivals matchmaking failed]", printed only on 127.0.0.1 and localhost), the last five kept, so a hang can
       say WHY the board went to staging-error rather than only that it did (flaky register §204, seen a second
       time on 2026-11-20). The console still receives every call as before. */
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
    /* `?match_id=` names a DIFFERENT match for this page load. The per-match emote mute is keyed
       by match, so "a new match starts unmuted" needs a second id to be true of; every suite that
       does not pass one keeps the id it always had. */
    const MATCH_ID = new URLSearchParams(location.search).get("match_id") || "phase5-production-fixture";
    const CROWD_MILLI_HYPE = 270_000;
    // Tutorial scenarios drive exactly this authored lesson; every field the emulated
    // server reports for it is read out of the generated pack entry, never copied here.
    const TUTORIAL_SCENARIO_LESSON_ID = "first_show";
    // The drill scenarios drive this one instead. Drills are optional and reward-free and
    // never advance stored onboarding, so a live drill is the case that proves the drill
    // surfaces without the coached lesson's completion machinery standing behind it.
    const DRILL_SCENARIO_LESSON_ID = "stop_the_show";
    // The optional drills, named here only because the generated pack does not flag them
    // until the catalog is re-authored. Every other field of the drill projection below is
    // still read out of the pack entry, and a flagged entry is honored the moment it ships.
    const DRILL_SCENARIO_LESSON_IDS = Object.freeze([
        DRILL_SCENARIO_LESSON_ID,
        "split_the_spotlight"
    ]);
    const PREFERENCE_STORAGE_KEY = "hr_state_v2";
    const PREFERENCE_SCHEMA_VERSION = 6;
    /**
     * Every Rookie Coach cue the production client may spend, once per device, out of the
     * preference blob's `coach.seen` ledger. Suites read the list off `fixture.rookieCueIds`
     * rather than restating it, so a cue added to the client is a one-line move here.
     */
    const ROOKIE_CUE_IDS = Object.freeze([
        "rival_took_stage",
        "let_stage_go",
        "warning_80_trick",
        "energy_at_cap",
        "first_fizzle",
        "first_show_time_expiry"
    ]);
    /**
     * The Casting Call snake, from RivalsFriendlyService.PickIsSenders: requester first, then
     * you 1 - them 2 - you 2 - them 2 - you 2 - them 2 - you 2 - them 1 - you 1 - them 1.
     * Sixteen picks, eight each, and the single opening pick is what makes the rest balance.
     * `picks` on the wire is the interleaved list in pick order, and the two per-seat lists are
     * derived from it here exactly as SplitDraftPicks derives them -- so a suite advancing a
     * draft pushes onto ONE list and the other three follow.
     */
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
    /* RivalsFriendlyService.DraftPickWindow and DraftPickGrace. A turn runs out when the server
       clock passes its deadline plus the grace, and the next turn is a full window from the
       instant that one fell due: the deadline it replaced plus the grace
       (RivalsFriendlyService.NextDeadlineAfterClockPick, D-192). */
    const FRIENDLY_DRAFT_PICK_WINDOW_MS = 10_000;
    const FRIENDLY_DRAFT_PICK_GRACE_MS = 3_000;
    /* RivalsFriendlyService.DraftLateStartSlack (D-137). A clock completion read more than this after
       its last pick fell due was watched by nobody: its picks are written and it starts no match,
       so Play starts it later. RivalsFriendlyMatchFixtureTests holds these four numbers equal to
       the server ones. */
    const FRIENDLY_DRAFT_LATE_START_SLACK_MS = 30_000;
    /* RivalsFriendlyService.DraftOpeningAllowance (owner report 2026-10-21). A board opens with its
       first turn HELD: the tap that opens it writes a deadline this much more than a whole window
       away, and the sender board saying it is on screen starts the whole window from then. */
    const FRIENDLY_DRAFT_OPENING_ALLOWANCE_MS = 8_000;
    /* RivalsFriendlyCancelLimiter (D-138). This many player cancels of requests with the same other
       player, no more than the window apart, hold the canceller off CREATING a request to them until
       a window after the last one; the other player is held off nothing. RivalsFriendlyMatchFixtureTests
       holds both numbers equal to the server ones. */
    const FRIENDLY_CANCEL_COOLDOWN_CANCELS = 2;
    const FRIENDLY_CANCEL_COOLDOWN_WINDOW_MS = 3_600_000;
    /**
     * RivalsFriendlyService.DraftBoardSize, and the server SORTS the board before it sends it.
     * Thirty-six of the fifty-two spec numbers, spread across the whole pack rather than taken
     * off the front of it: the client drops anything outside 1..52 rather than drawing a hole,
     * so a board that was not spec numbers would render an empty grid and every geometry
     * assertion over it would be vacuous while staying green.
     */
    const FRIENDLY_DRAFT_BOARD_SIZE = 36;
    const FRIENDLY_DRAFT_BOARD = Object.freeze(
        Array.from({ length: 52 }, (_, index) => index + 1)
            .filter(spec => ![2, 5, 8, 11].includes(spec % 13))
            .slice(0, FRIENDLY_DRAFT_BOARD_SIZE));
    /*
     * TRIPLE DRAFT. Eight rounds; in each one both seats choose one card out of three of their OWN
     * at the same time, and the two they leave are thrown away. The row keeps one append-only log
     * of picks, `tdPicks`, as {seat, round, card[, auto]} with seat 0 the sender and 1 the receiver,
     * and every projection is derived from it -- the server keeps the same thing as sixteen slots,
     * [2*round + seat], with 0 meaning not picked yet, which is exactly what `tripleDraftSlots`
     * rebuilds. An append-only log is what lets two pages write their own seat of one round without
     * erasing each other through the shared store.
     *
     * The offers are a deterministic stand-in for the server's HMAC deal, not a copy of it: each
     * seat has its own permutation of the fifty-two spec numbers, seeded by the request, and round r
     * deals positions 3r..3r+2 sorted. So a card is never dealt twice to one seat, a seat never holds
     * a card twice, both seats may be dealt the same card, and the offers differ by seat -- the four
     * properties the client can observe. The clock pick is one of the three, by a rule as fixed.
     */
    const FRIENDLY_TDRAFT_ROUNDS = 8;
    const FRIENDLY_TDRAFT_OFFER_SIZE = 3;
    /* RivalsFriendlyTripleDraft.RoundWindow; the grace is FRIENDLY_DRAFT_PICK_GRACE_MS, shared with
       the Casting Call exactly as the server shares it. */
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
    /** The sixteen slots the server keeps, rebuilt from the log; the first entry for a seat and round wins. */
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
    /** The first round with an empty slot, 0-based; FRIENDLY_TDRAFT_ROUNDS once the draft is complete. */
    function tripleDraftCurrentRound(slots) {
        for (let round = 0; round < FRIENDLY_TDRAFT_ROUNDS; round += 1) {
            if (!slots[2 * round] || !slots[2 * round + 1]) return round;
        }
        return FRIENDLY_TDRAFT_ROUNDS;
    }
    /*
     * PICK AND PASS (2026-11-07), Clash Royale's friendly Draft with pairs. Each seat has four rounds
     * of its OWN pair; in each it keeps one card and the other goes into the rival's deck, so a deck is
     * the seat's four kept cards and the four the rival passed to it. Each seat picks at its own pace
     * (its round is its own first empty slot) against ONE clock for the whole draft, and when that
     * clock and its grace have run out every empty slot is kept for its seat at once.
     *
     * The server keeps eight slots, [2*round + seat], holding the KEPT card (0 = not yet). This file
     * keeps them as the Triple Draft does, as the append-only log `tdPicks` of {seat, round, card[,
     * auto]} with `round` the seat's own, rebuilt by `pickAndPassSlots` -- the same row key, so two
     * pages writing their own seat at once travel through the store's existing append-only merge
     * and never erase each other. Only one of the two modes is ever on a row.
     *
     * The pairs are a deterministic stand-in for the server's role-shaped HMAC deal, not a copy of
     * it: one more permutation of the fifty-two spec numbers seeded by the request (`tdSeed`), dealt
     * two at a time, so the sixteen cards are all different, a pair is ascending, pair 2*round + seat
     * is that seat's pair in that round, and no pair depends on a pick -- the properties the client
     * can observe. The clock keeps one card of the pair by a rule as fixed.
     */
    const FRIENDLY_PP_ROUNDS = 4;
    const FRIENDLY_PP_PAIR_SIZE = 2;
    /* RivalsFriendlyPickAndPass.DraftWindow: the whole draft, both seats at once. The grace is
       FRIENDLY_DRAFT_PICK_GRACE_MS, shared as the server shares it. */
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
    /** The eight slots the server keeps, rebuilt from the log; the first entry for a seat and round wins. */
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
    /** The seat's own first empty round, 0-based; FRIENDLY_PP_ROUNDS once it has kept all four. */
    function pickAndPassCurrentRound(slots, seat) {
        for (let round = 0; round < FRIENDLY_PP_ROUNDS; round += 1) {
            if (!slots[2 * round + seat]) return round;
        }
        return FRIENDLY_PP_ROUNDS;
    }
    /** The card of a decided pair that went to the other deck. */
    function pickAndPassPassed(seed, slots, seat, round) {
        const pair = pickAndPassPair(seed, seat, round), kept = slots[2 * round + seat];
        return pair[0] === kept ? pair[1] : pair[0];
    }
    /** RivalsFriendlyPickAndPass.Split: each seat's four kept cards in round order, then the four the
        rival passed to it in the rival's round order. Only a complete draft has decks. */
    function pickAndPassDecks(seed, slots) {
        if (!slots.every(Boolean)) return null;
        const rounds = Array.from({ length: FRIENDLY_PP_ROUNDS }, (_, round) => round);
        return {
            sender: [...rounds.map(round => slots[2 * round]), ...rounds.map(round => pickAndPassPassed(seed, slots, 1, round))],
            receiver: [...rounds.map(round => slots[2 * round + 1]), ...rounds.map(round => pickAndPassPassed(seed, slots, 0, round))]
        };
    }
    /** How many picks in a row this seat still has from here, one or two. */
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
    // Framing identity, not content identity: the localization revision of the fixed
    // all-`a`/all-`b` input pair. It moves only if this mirror stops agreeing with
    // RivalsConfigDelivery.ComputeTranslationContentHash.
    const TRANSLATION_REVISION_ALGORITHM_VECTOR =
        "6fd8e49371b50ca3cd620a56a74c2255549ce46c77e34e2b2c9492353eb4e809";
    const FIXTURE_SERVER_STARTED_UNIX_MS = Date.now();
    const FIXTURE_SERVER_STARTED_MONOTONIC_MS = performance.now();
    let wireCardIds = new Map();

    function fixtureServerNowMs() {
        return FIXTURE_SERVER_STARTED_UNIX_MS
            + Math.max(0, performance.now() - FIXTURE_SERVER_STARTED_MONOTONIC_MS);
    }

    /* Epoch milliseconds, because that is what the server actually writes: Program.cs registers
       DateTimeEpochMillisecondsConverter on the one MVC serializer, so every DateTime on every
       Rivals response is a JSON number. This used to answer with an ISO string, and the whole
       client battery therefore tested a wire shape that has never existed -- which is how a
       Date.parse of the TON wallet deadline reached production returning NaN and refused every
       crypto purchase. A fixture that models the wrong wire cannot fail on it. */
    function fixtureServerUtc(offsetMs = 0) {
        return Math.trunc(fixtureServerNowMs() + offsetMs);
    }

    function hex(buffer) {
        return [...new Uint8Array(buffer)].map(byte => byte.toString(16).padStart(2, "0")).join("");
    }

    async function sha256Hex(bytes) {
        return hex(await crypto.subtle.digest("SHA-256", bytes));
    }

    /**
     * Mirror of RivalsConfigDelivery.ComputeTranslationContentHash: SHA-256 over the
     * revision domain, the meta content hash, and the exact translations file hash, each
     * framed by its big-endian 64-bit UTF-8 byte length so no two field splits collide.
     */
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
        /* A wallet round trip whose answer this page never hears. In a mobile browser the tab is in
           the background while the wallet holds the foreground, and the bridge answer -- a decline
           included -- can be lost with it, so sendTransaction simply never settles. `hang` models
           that; a suite that wants the answer to arrive after all hands one of `rejected`, `sent` or
           `lost` to answerPendingSends. */
        pendingSends: [],
        /* How long the wallet deadline of a TON purchase intent is, from issuance. The server issues
           fifteen minutes; the fixture keeps its one minute unless a suite needs the deadline to pass
           while it watches. */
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
    /* The SDK refusals that are raised BEFORE a request reaches a wallet. Nothing is signed and
       nothing is broadcast, so the client must release the durable intent immediately instead of
       reporting a created purchase and blocking every later checkout. */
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
                    /* A stored session is restored ASYNCHRONOUSLY, exactly as the SDK does it, so
                       a client that reads `wallet` the instant it constructs sees null about a
                       wallet that is about to appear. Anything asking whether a wallet is
                       connected has to wait on this. */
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

                /* Ending the session is all the SDK does; no address is stored server side by a
                   connect, so there is nothing for this to detach. */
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

                /* The list of wallets the library reads from TON's own address, once, before it opens anything.
                   `holdWalletList` is an address that neither answers nor refuses, until releaseWalletList. */
                getWallets() {
                    fixture.tonConnect.walletList ||= !fixture.tonConnect.holdWalletList ? Promise.resolve([])
                        : new Promise(resolve => { fixture.tonConnect.releaseWalletList = () => resolve([]); });
                    return fixture.tonConnect.walletList;
                }

                async connectWallet() {
                    await this.getWallets();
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
                        /* A request that never reached the wallet: the bridge could not take it, so
                           TON Connect UI never called the page's onRequestSent and never opened the
                           wallet. `unreached-closed` is the player closing the waiting sheet (the UI's
                           own error class); `unreached-lost` is the bridge failing on its own. */
                        if (fixture.tonConnect.sendMode === "unreached-closed") {
                            throw new FixtureTonConnectUiError("Transaction was not sent");
                        }
                        if (fixture.tonConnect.sendMode === "unreached-lost") {
                            throw new TypeError("Fixture bridge could not be reached.");
                        }
                        if (fixture.tonConnect.sendMode === "never-broadcast") {
                            throw new FixtureTonWalletNotConnectedError();
                        }
                        /* Every other mode models a request the bridge delivered: the UI reports it
                           through onRequestSent (with its open-the-wallet callback) before the
                           wallet's answer, or its silence, comes back. */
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
    /* The mode the answerable match reports, as RivalsMatchReadService.ModeName spells it, and the
       rival tag BuildMatchSummaryDataAsync discloses on a friendly and on nothing else. Null keeps
       the summary every suite has always read, with no mode on it. */
    fixture.matchMode = null;
    fixture.matchRivalTag = null;
    /* The mode a friendly match names on its summary (friendly_mode, PQA-105). Null reads the mode of
       the friendly request this page last read, which is the one the match was made from. */
    fixture.matchFriendlyMode = null;
    /* The asset readiness the answerable match reports on the REST summary the staging poll reads.
       Null keeps awaiting_assets, the answer every suite has always read; a suite whose rival
       readies later sets ready. */
    fixture.matchAssetReadiness = null;
    fixture.matchResult = null;
    fixture.matchResultReads = 0;
    fixture.matchResultFailuresRemaining = 0;
    fixture.failMatchResultMetaFanout = false;
    fixture.bootstrapFailuresRemaining = 0;
    /* Reads answered the way the server answers a fault of its own: 500, in its own JSON, on every ask
       until a suite takes the path back out. Keyed by the path of the GET. `?fail_read=<path>` (repeatable)
       fails one from the boot on, which is the only way to fail a read the launch's first Home makes. */
    fixture.failedReads = new Set(new URLSearchParams(location.search).getAll("fail_read"));
    fixture.notificationSettingsFailuresRemaining = 0;
    /* D-138. How many OTHER web push devices the account still has registered once the page
       unregisters its own. The server answers that question about the ACCOUNT, and zero is the
       one-phone player every suite has always booted. */
    fixture.webPushOtherDevices = 0;
    fixture.profileRenameFailuresRemaining = 0;
    fixture.profileRenameDelayMs = 0;
    fixture.failNextPurchaseIntentTransport = false;
    /* D-138, PAY fifth follow-up. How many purchase-intent creations are answered the way a transient
       issuance fault is -- 503 rivals.store.invoice_create_failed, retryable, naming the attempt the
       server keeps for its retry -- before one is answered normally. The attempt is KEPT, invoice_failed,
       under the request that made it (PQA-001), as RivalsController keeps it: the exact replay of that
       request resumes it, and the boot payload projects it resumable with that request. */
    fixture.purchaseIntentIssuanceFaultsRemaining = 0;
    /* PQA-001. Purchase limits held the way RivalsPurchaseLimitService holds them, for the offers a suite
       names: an attempt on such an offer holds its slot while it is invoice_failed, pending or completed,
       so the catalog answers the offer unavailable, payment-options and every NEW request are refused
       rivals.store.purchase_limit_lifetime, and only the exact replay of the attempt's own request gets
       past. Opt-in, because the suites written before it set `available` by hand; durable for the tab,
       like the intents, so a reload reads the same server. */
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
    /* The attempt holding a modelled offer's slot: one stored for the offer that is invoice_failed (the
       fault keeps it), pending or completed. Null for an offer no suite named. */
    fixture.purchaseLimitHolder = offerId => {
        if (!Object.prototype.hasOwnProperty.call(fixture.modeledPurchaseLimits, String(offerId))) return null;
        return [...fixture.purchaseIntentsByRequest.values()].find(intent =>
            String(intent.offer_id) === String(offerId)
                && ["invoice_failed", "pending_provider", "completed"].includes(intent.state)) || null;
    };
    /* The catalog as BuildStoreOfferDataAsync answers it: an offer whose modelled slot is held is
       `available: false`, which the Shop does not draw. The live store object itself while nothing is held. */
    fixture.purchaseLimitedCatalog = () => {
        const offers = fixture.store.offers;
        if (!offers.some(offer => fixture.purchaseLimitHolder(offer.offer_id))) return fixture.store;
        return {
            ...fixture.store,
            offers: offers.map(offer => fixture.purchaseLimitHolder(offer.offer_id) ? { ...offer, available: false } : offer)
        };
    };
    fixture.upgradeFailure = null;
    /* An upgrade the server actually APPLIES. The default answer is an idempotent replay -- the
       card before and after are the same -- which is what every suite that only needs the
       confirmation step has always relied on. A suite that needs the celebration turns this on:
       the row gains a level, pays its copies and coins, and every applied upgrade is recorded so a
       case can prove it landed exactly once. */
    fixture.upgradeApplies = false;
    fixture.upgradeCalls = [];
    /* Two deliberate holes, kept because the client has to defend against exactly these shapes.
       `loadoutSaveBlind` makes the loadout save answer an empty success without storing anything,
       which is what a server that accepted and dropped the write looks like from here.
       `leaderboardAnonymous` serves a board with no own_entry and no self row among the entries. */
    fixture.loadoutSaveBlind = false;
    fixture.loadoutStaleVersionOnce = false;
    /* Several decks (owner, 2026-09-24). A save to a slot that holds no row CREATES it, the way
       RivalsController.SaveLoadout does for `expected_version` 0; `loadoutCreateConflictOnce` makes
       the next create find its slot already made by another device (the row appears, with other
       cards, and the save is refused 409 stale_version). `loadoutActivateFailure` answers the next
       activation with that error key instead, and `loadoutActivations` records every activation the
       client sent. */
    fixture.loadoutCreateConflictOnce = false;
    fixture.loadoutActivateFailure = null;
    fixture.loadoutActivations = [];
    /* Deleting a deck (owner, 2026-09-29). `loadoutDeleteFailure` answers the next delete with that
       error key instead (409 for the conflicts the route answers with one, 400 otherwise), and
       `loadoutDeletes` records every delete the client sent. */
    fixture.loadoutDeleteFailure = null;
    fixture.loadoutDeletes = [];
    fixture.tournamentUnranked = false;
    /* Between cohorts: the League read answers no tournament at all, the way the server does before
       the first cohort of a week is drawn, so the screen is its empty state. `true`, or an object
       whose prior_claim is the prize of the last cohort still waiting (the empty state carries it). */
    fixture.tournamentAbsent = false;
    /* The League claim (POST tournaments/{id}/claim-reward). `tournamentClaims` records the cohort of every
       claim the client sent; `tournamentClaimHold`, a promise, holds the answer until it settles, which is how a
       suite reads what the tap itself drew; `tournamentClaimFailure` ({ key, status, retryable }) answers the
       next claim with that refusal instead. */
    fixture.tournamentClaims = [];
    fixture.tournamentClaimHold = null;
    fixture.tournamentClaimFailure = null;
    /* The Season Road claim (POST season-road/claim). `seasonClaimHold`, a promise, holds every answer until it
       settles; `seasonClaimFailures` answers the next claims, one entry each and in order, instead of the route:
       { key, status } a refusal in the server's envelope, { status: 429, retryAfter } the per-player mutation budget's
       bare answer, no body and a Retry-After header (RivalsV2TransportLimits). */
    fixture.seasonClaimHold = null;
    fixture.seasonClaimFailures = [];
    /* The trophy road as a CAUGHT-UP player sees it: every reward taken, nothing waiting, and
       a peak that sits above where they are standing now. That is the ordinary state of this
       screen rather than an edge case, and it is the one state that draws BOTH road markers --
       `showPersonalBest` needs a peak above the current count, and `stackedMarker` needs the
       anchor and the current stop to be the same row. The shipped fixture has two rewards
       claimable, so the anchor is one of those, `anchorIsPersonalBest` is false, and the
       PERSONAL BEST pill was drawn in ZERO locales -- on the very screen whose two markers the
       owner photographed printed one over the other. */
    fixture.trophyRoadCaughtUp = false;
    /* Thresholds this session has claimed. The road GET is composed fresh for every request, so
       a claim has to be remembered here for the next read to answer the way the server does --
       the stop taken, not waiting. */
    fixture.trophyRoadClaimed = new Set();
    /* Stops a case authors itself, by threshold: `{ 1600: [items] }` makes the road serve those items for
       that stop and its claim answer the way RivalsController answers an arena gate -- the stop's own
       lines on the receipt and every chest among them granted Queued, on `queued_chests`. Unset, every
       claim keeps the one fixed receipt the instant-claim suites read. */
    fixture.trophyRoadStops = null;
    /* The same memory for the Collection Road, whose claim the fixture answers below. */
    fixture.collectionRoadClaimed = new Set();
    /* The Seasonal Road above 14,000 (D-197). `seasonalRoadOnRoad`, when set, is the `seasonal_road` member the Trophy
       Road read answers (contract section 7: the bootstrap's object plus `stops` and `previous`); unset, the read carries
       no member, as an older server's does. The boot payload's `player.seasonal_road` is staged on bootstrapPlayer.
       `seasonalRoadClaims` records every claim; `seasonalRoadClaimFailure` answers the next one with { key, status }
       in the server's envelope. A claim marks the stop taken on the staged road and pays its coins and gems. */
    fixture.seasonalRoadOnRoad = undefined;
    /* The count the Trophy Road read answers, when a case stages one: the server answers the player's own count, which
       says whether they stand on the Seasonal Road (at 14,000 or above) or below it. Unset, the road's own 1,450. */
    fixture.trophyRoadCurrentTrophies = undefined;
    fixture.seasonalRoadClaims = [];
    fixture.seasonalRoadClaimFailure = null;
    /* The medals the public profile read answers for the player looked at and for the viewer (seasonal_road_medal). */
    fixture.publicProfileMedal = undefined;
    fixture.viewerMedal = undefined;
    /* The Collection Level a case walks across Home and the road. Unset, the road answers 247 and
       the boot payload keeps its own 203; set, both payloads carry this one level. And the boot
       payload of a server older than the milestone ladder, which carries no ladder at all. */
    fixture.collectionRoadLevel = undefined;
    fixture.collectionLadderAbsent = false;
/* Seats are spelled the way the match summary spells them, because the client normalizes
   both through one function. player_b is the rival of the seeded player. */
fixture.resultTaunts = [];
fixture.resultTauntsSent = [];
    fixture.leaderboardAnonymous = false;
    /* A board other than the seeded nine rows: an array answers in their place ([] is a board nobody
       is on yet, three rows a board that is its podium and nothing under it), null keeps the seed. */
    fixture.leaderboardEntries = null;
    /* Two shapes the public profile dialog has to survive: a player already reported by this
       viewer, and a player this viewer has never met. */
    fixture.publicProfileReported = false;
    fixture.publicProfileNeverMet = false;
    /* The friendlies the pair has played, which the head to head counts beside its ranked record
       (owner report 2026-11-02); the latest finished twenty seconds before the read. */
    fixture.publicProfileFriendlies = 0;
    /* What the pair's latest friendly request is (friendly_request_state), null for the field an older server leaves
       out. */
    fixture.publicProfileRequestState = null;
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
    /* Cancels whose request never reaches the server: both of api()'s attempts fail in transit. */
    fixture.cancelTransportFailuresRemaining = 0;
    /* Cancels held open until a suite releases them, so the control that sent one can be watched
       while it waits for its answer. */
    fixture.holdCancels = false;
    fixture.cancelHolds = [];
    fixture.releaseCancels = () => {
        const waiting = fixture.cancelHolds.splice(0);
        for (const release of waiting) release();
        return waiting.length;
    };
    /* What Stripe answers the expire call a card-checkout back-out makes (D-139): null closes the checkout
       unpaid and the cancel ends it; "paid" is a session Stripe already completed, which RivalsController
       answers 409 still confirming and ends nothing; "unavailable" is a Stripe that could not answer, which
       it answers 503 and ends nothing. */
    fixture.stripeBackOutAnswer = null;
    /* A hosted checkout answered the way RivalsController answers one: a NOWPayments or Stripe intent stays
       pending_provider and carries the provider's page as provider.invoice_url, which the client reaches by
       NAVIGATING this page (owner report 2026-09-23: "Purchase created", and no checkout ever opened). Empty
       by default, where the web flavor draws NOWPayments unavailable and a Stripe tap completes at once; a
       suite names the page before the sheet opens and answers that page itself. */
    fixture.hostedCheckoutUrl = "";
    /* The rails a payment-options answer may name, for a suite that narrows it: null answers what the server
       projects for the surface, and an array keeps only the methods it lists -- which is how a suite stands up an
       answer naming no rail the page offers (owner, 2026-10-01: GRAM and USDT are Telegram only). */
    fixture.paymentOptionRails = null;
    /* The surface the payment-options answer is projected for. The server reads it from the SESSION, which is
       not always the page: a legacy Rich Dog session upgraded for a Telegram-born id reads as the Mini App
       wherever it is used. Empty answers for the surface the request names, which is the ordinary case. */
    fixture.paymentOptionsSurface = "";
    /* The connected wallet's USDT, as GET /rivals/payments/ton/usdt-holding answers it (RivalsController
       .TonUsdtHolding): true holds some, false holds none, and "unavailable" is a TON Center that could not
       answer (503, retryable). */
    fixture.usdtHolding = true;
    /* A USDT purchase refused because the payer's wallet holds no USDT, 400 rivals.store.insufficient_usdt_balance,
       as RivalsController answers one when TON Center knows no USDT jetton wallet for the payer. */
    fixture.usdtRefusesEmptyWallet = false;
    /* Verifies held before the server reads them, so a payment poll's request can be caught in flight
       across another request that changes the intent it asks about. */
    fixture.holdVerifies = false;
    fixture.verifyHolds = [];
    fixture.releaseVerifies = () => {
        const waiting = fixture.verifyHolds.splice(0);
        for (const release of waiting) release();
        return waiting.length;
    };
    /* Verifies the server reads the moment they arrive and answers only when released: an answer read a moment
       before the intent changed, still on its way back after (flaky register §196, a TON transfer landing while the
       payment poll's verify is out). `?hold_verify_answers=1` holds from the page's first verify, the restored poll's
       at boot. */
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
    /* The server ending an intent on its own authority, the way the finalized-chain release scan
       ends a TON payment nobody sent: verify then answers the terminal refusal and the bootstrap
       projection lists the row as ended. Durable for the tab, like the intents themselves, so a
       reload reads the same server. */
    fixture.resolvePurchaseIntent = (purchaseIntentId, state) => {
        const id = String(purchaseIntentId || "");
        let resolved = false;
        for (const intent of fixture.purchaseIntentsByRequest.values()) {
            if (intent.purchase_intent_id !== id) continue;
            intent.state = state;
            resolved = true;
        }
        /* A checkout this tab did not start -- the row a bootstrap projected after a return from a
           hosted checkout page -- is ended the same way. */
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
    /* The Trick and spawn effects module (js/rivals-route-fx.js, 2026-11-02). Without `?fx_module=` the harness runs it
       before the app (below). `?fx_module=missing` withholds it, as a deploy that replaced it while the app was open, or
       a link that never brings it, does: every ask of it is refused as a script element that failed is refused.
       `?fx_module=held` holds every ask of it, as a slow link does, until the suite calls __harness.releaseFxModule(). */
    const fxModuleMode = ["missing", "held"].includes(fixtureSearch.get("fx_module")) ? fixtureSearch.get("fx_module") : "";
    const fxModuleWithheld = fxModuleMode !== "";
    const fxModuleHeld = fxModuleMode === "held" ? new Promise(resolve => { fixture.releaseFxModule = resolve; }) : null;
    const rankedFinishedParam = /^[0-9]{1,4}$/.test(fixtureSearch.get("ranked_finished") || "") ? fixtureSearch.get("ranked_finished") : null;
/* Curtain Call (owner ruling D-175): `?offers=1` boots an account the wave reaches (the bootstrap's offers block, every
   family on, products allowed); without it the payload carries no block, as a server without the service sends. */
const offersParam = fixtureSearch.get("offers") === "1";
/* ...&offer_poster=welcome_back: the block also names a Home offer. */
const offerPosterParam = fixtureSearch.get("offer_poster");
    /* `?asset_readiness=ready`: the answerable match reports itself started on the REST summary from the
       first read, so a page booting into it resumes a running match rather than one still staging (the
       First Show relaunched in the middle of a beat, onboarding rethink 2026-10-14). */
    if (fixtureSearch.get("asset_readiness") === "ready") fixture.matchAssetReadiness = "ready";
    /* `?friendly_waiting=N`: the Home Challengers badge at boot, before any request is staged -- the
       count RivalsBootstrapData.FriendlyWaitingCount and GET friendly/waiting both answer with while
       `friendlyWaitingOverride` holds. A suite moves it later by assigning the field. */
    if (/^[0-9]{1,4}$/u.test(fixtureSearch.get("friendly_waiting") || "")) {
        fixture.friendlyWaitingOverride = Number(fixtureSearch.get("friendly_waiting"));
    }
    /* A page that boots into a card-checkout return can name Stripe's answer before its first request. */
    if (["paid", "unavailable"].includes(fixtureSearch.get("stripe_back_out") || "")) {
        fixture.stripeBackOutAnswer = fixtureSearch.get("stripe_back_out");
    }
    /* And how many of its cancels the link loses. */
    if (Number(fixtureSearch.get("cancel_lost")) > 0) fixture.cancelTransportFailuresRemaining = Number(fixtureSearch.get("cancel_lost"));
    /* Or that its first cancel hangs, to be let go by releaseCancels(). */
    if (fixtureSearch.get("cancel_held") === "1") fixture.holdCancels = true;
    const telegramRequiredScenario = fixture.scenario === "telegram_required";
    /* A web launch whose refresh the server refuses outright -- the HR-A01 Session expired card,
       reached before any content pack exists (QA audit 2026-09-11, AUTH-001). */
    const webSigninRequiredScenario = fixture.scenario === "web_signin_required";
    /* The browser of that launch holds a session to restore, which is what makes the client ask for a restore:
       the authType hint cookie the server set with its last answer. Without it the launch asked for a NEW GUEST,
       and a guest request the route refuses with 401 is nothing the server ever answers -- so since 2026-10-10
       the client reads one as a request that did not get through, never as a session that expired. */
    if (webSigninRequiredScenario) { try { document.cookie = "authType=refresh; path=/"; } catch (_) { } }
    const authHandoffRetryScenario = fixture.scenario === "auth_handoff_retry";
    const authHandoffRejectedScenario = fixture.scenario === "auth_handoff_rejected";
    const authHandoffReloadScenario = fixture.scenario === "auth_handoff_reload";
    const earlyAuthAdoptionScenario = fixture.scenario === "early_auth_adoption";
    const localeReconciliationScenario = fixture.scenario === "locale_reconciliation";
    const firstRunScenario = fixture.scenario === "first_run";
    /* The welcome page (W4, 2026-10-15). `welcome=1`: a browser with nothing to restore. The token route answers a
       launch that asks to create nothing (createAccount:false) with new_player, as AuthController.NoAccountYet does,
       and the request without the flag creates the account; the account then stands for the rest of the tab (a reload
       restores it). `welcome=gone`: the jar of a guest the server deleted -- the hint cookie, the account marker and the
       record of the guest are on the device -- whose restore the server answers new_player and whose session cookies
       it deletes. Pair either with `scenario=first_run`, whose boot payload is a new account's. */
    const welcomeScenario = ["1", "gone"].includes(fixtureSearch.get("welcome") || "") ? fixtureSearch.get("welcome") : "";
    if (welcomeScenario === "gone") {
        try {
            document.cookie = "authType=local; path=/";
            localStorage.setItem("hype-rivals-account-established-v1", "1");
            localStorage.setItem("hype-rivals-account-last-v1", JSON.stringify({ v: 1, identity: "jwt-subject:-9123", provider: "local" }));
        } catch (_) { }
    }
    const welcomeAccountCreated = () => { try { return sessionStorage.getItem("hype-fixture-welcome-created") === "1"; } catch (_) { return false; } };
    /* The account sheet (D-139) against an emulated account server, switched on by `?account=1`. Its
       state lives in localStorage rather than on the page, because the flows it serves reload the
       app, leave for a provider page and come back, and span two tabs of one browser -- the reach
       the real refresh cookie has. The rules are the server's, in the server's order:
       SocialAccountLinkPolicy first, then the AuthController social arms, then
       RivalsAccountSessionService for signing out. Nothing here is looser than the real endpoint. */
    const accountScenario = fixtureSearch.get("account") === "1";
    /* `account_apple=web`: the providers answer offers Sign in with Apple the way the server answers on hyperivals.app,
       the one host whose return page the web Services ID registers (owner decision 2026-10-14). Without it Apple is
       not offered, as on every other host that serves the web game; the harness page is one of those. */
    const appleWebProvider = () => fixtureSearch.get("account_apple") === "web"
        ? { id: "apple", available: true, client_id: "app.hyperivals.game.web", bot_id: null, flow: "redirect",
            redirect_uri: `${location.origin}/rivals-account-apple-return.html` }
        : { id: "apple", available: false, client_id: null, bot_id: null };
    const ACCOUNT_FIXTURE_KEY = "hype-fixture-account-v1";
    const seedAccountFixture = () => {
        const requested = fixtureSearch.get("account_provider");
        /* `account_provider=apple`: an account signed in with Apple, which the web offers on hyperivals.app alone
           (owner decision 2026-10-14); the harness page is served from another host, as richdog.io is. */
        const provider = requested === "google" || requested === "telegram" || requested === "apple" ? requested : "local";
        const players = {
            "-9001": {
                provider,
                label: provider === "google" ? "ba•••@example.com" : provider === "telegram" ? "@bumperbaron"
                    : provider === "apple" ? "ba•••@privaterelay.appleid.com" : null,
                notif: fixtureSearch.get("account_self_notif") === "1"
            },
            /* Two players who already own a provider identity, so a link can meet one. */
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
            /* Owner report 2026-09-26: the guest holds a checkout nothing moved for. The switch guard answers the
               blocked key naming the open checkout, and lets a confirmed switch through once it says to leave it. */
            switchOpenCheckout: fixtureSearch.get("account_switch_open_checkout") === "1",
            providersAvailable: fixtureSearch.get("account_providers") !== "none",
            /* D-139 follow-up. Something in front of the sign-out route -- an edge -- answering with a status of
               its own and an HTML page, the way a WAF refusal reaches a browser. */
            signOutEdgeStatus: Number(fixtureSearch.get("account_sign_out_edge") || 0),
            /* D-139 follow-up 2. The same edge in front of /auth/token, refusing a restore before the server sees it. */
            refreshEdgeStatus: Number(fixtureSearch.get("account_refresh_edge") || 0),
            /* RefreshSessionService.BindAuthHandoff and TryReplayAuthHandoffAsync (2026-10-12): every social sign-in
               the server answered, by its attempt nonce, with the digest of the assertion it carried (here the
               assertion itself), the session it started, the session it replaced (the one path a jar whose answer
               was lost may still take to it, for two minutes and once) and when. `loseSocialAnswers` is how many of
               the next social sign-ins the server commits while the jar never hears the answer: the session cookie
               does not land, and the page's request fails the way a dropped connection fails it. */
            authHandoffs: {},
            loseSocialAnswers: Number(fixtureSearch.get("account_lose_social_answers") || 0),
            /* 2026-10-10. The same edge refusing the guest a first launch asks for, and the answer of a server whose
               store apps are switched off. Neither says anything about a session. */
            localEdgeStatus: Number(fixtureSearch.get("account_local_edge") || 0),
            tokenSwitchedOff: fixtureSearch.get("account_token_switched_off") === "1",
            /* D-176: a parent or guardian withdrew consent for the account this jar holds. */
            consentWithdrawn: fixtureSearch.get("account_consent_withdrawn") === "1",
            /* 2026-10-10. The refresh cookie in this jar is two or more generations behind its session: the jar of an
               installed iPhone app that began as a copy of the browser's cookies, a restored phone, a web view closed
               before it wrote its newest cookie. A case sets it; the next answered request puts the live cookie back. */
            cookieBehind: fixtureSearch.get("account_cookie_behind") === "1",
            /* The serial that tells one session from the next: the seeded session is the first.
               Then the rule as it stands since the lead's decision of 2026-10-10. A restore whose cookie is behind its
               session and whose request proves nothing is REFUSED and the session is left exactly as it stood:
               `staleRefusals` counts those answers and `sessionsLeftAlone` names the sessions they did not touch.
               `endedSessions` is the server's list of sessions a DECISION ended -- a sign-out, or an answer that
               replaced a session the jar could still restore. `session` and `cookieBehind` are this JAR's; the rest of
               this object is the one server, so a case that plays two cookie jars of one session in two browser
               contexts carries the server's part from one copy of this state to the other. */
            sessionSerial: fixtureSearch.get("account_session") === "none" ? 0 : 1,
            staleRefusals: 0,
            sessionsLeftAlone: [],
            endedSessions: [],
            /* Sign out of all devices (2026-10-11), the server's part. `everywhereThrough` names, per player, the
               last session serial the act ended: every session of that player up to it is over, on every jar, and
               one started afterwards is not. `bearersEndedBefore` is RivalsEndedSessionsFence: per player, the
               moment (ms) the act happened and the two seconds the server records it ahead by, so a request whose
               bearer was issued at or before that is answered 401 before any route runs. `signOutsEverywhere` lists
               the acts and `everywhereRepeats` the exact retries
               answered as done. `signOutEverywhereEdgeStatus` answers the route with a page of that status and
               nothing else: 404 is a server that does not know the route. */
            everywhereThrough: {},
            bearersEndedBefore: {},
            signOutsEverywhere: [],
            everywhereRepeats: 0,
            signOutEverywhereEdgeStatus: Number(fixtureSearch.get("account_sign_out_everywhere_edge")) || 0,
            /* D-139 follow-up 4. The sign-out route's answer, computed when the request arrives, held back from the page
               while this stays true: the server has signed out, the browser has not heard. Any page of the browser
               releases it by writing it false, so a case never has to reach into the page that is waiting. */
            signOutAnswerHold: false,
            /* Every access token issued before this moment (ms) has expired, so the server answers a request carrying one
               with 401 before the route runs. A case sets it on live tabs -- with `session: null` when the session behind
               those tokens ended on the server too. A token issued afterwards, by a restore or a sign-in, is accepted. */
            bearersExpireBefore: 0,
            /* 2026-10-10. A server whose game routes refuse a bearer its own token route has just signed: two workers
               that disagree about a key or a clock while a deploy swaps them, or something in front of the routes
               answering for them. "bare" is the JwtBearer challenge -- 401 and no body, whatever the token's age --
               and "reauth" is a route saying in the server's own JSON that this account must sign in again. Every
               /rivals route that carries a bearer answers it; the token route goes on answering. */
            routesRefuseBearers: ["bare", "reauth"].includes(fixtureSearch.get("account_routes_refuse_bearer"))
                ? fixtureSearch.get("account_routes_refuse_bearer")
                : "",
            /* This device's push destinations, as RivalsNotificationDevices holds them: one row per player and
               token. `account_device=<token>` starts the seeded player with one. */
            devices: fixtureSearch.has("account_device") ? [{ player_id: "-9001", token: fixtureSearch.get("account_device") }] : [],
            deviceRegistrations: [],
            deviceLeaves: [],
            replacedSessions: [],
            tokenCalls: [],
            signOuts: []
        };
    };
    /* THE EMULATED SERVER'S ROWS (2026-10-12). This state was ONE localStorage row that every emulated request read
       whole and wrote back whole, GETs included. Two documents of one browser context each keep their own copy of
       localStorage, and a document busy with a launch does not see another's write until it yields (1.2 s of stale
       reads measured, 2026-10-11): a second tab's launch wrote the row back over a sign-out the first tab had just
       made, and the sign-out was gone (memory rivals-account-sheet-blind-waits-and-shared-row, section 5). So the
       state lives in rows of its own now, and a write touches only what its own request changed:
         - every field is a row (`hype-fixture-account-v2/<field>`) holding its value;
         - an append-only log (the token calls, the sign-outs, the ended sessions...) holds each entry in a row of
           its own, named by the time it was written, so two documents appending at once both keep theirs;
         - a map (the players, the identities, the per-player fences) holds each member in a row of its own.
       A request's changes are what differs from the state it READ, so a document with a stale copy writes only the
       rows its own request changed and leaves every other row as another document left it. Two documents changing
       the same row at the same moment still have the later one win, as a server row would; a log only grows.
       The name the suites read and write, ACCOUNT_FIXTURE_KEY, answers for the rows in every document this harness
       runs in (see accountRowsCompatibility below), and a seed a suite wrote under it before this script ran is
       taken into the rows when it loads. */
    const ACCOUNT_ROW_PREFIX = "hype-fixture-account-v2/";
    const ACCOUNT_ROWS_MARKER = JSON.stringify({ rows: ACCOUNT_ROW_PREFIX });
    const ACCOUNT_LOG_FIELDS = new Set(["tokenCalls", "signOuts", "endedSessions", "sessionsLeftAlone", "replacedSessions",
        "deviceRegistrations", "deviceLeaves", "signOutsEverywhere", "deletions"]);
    const ACCOUNT_MAP_FIELDS = new Set(["players", "identities", "everywhereThrough", "bearersEndedBefore", "authHandoffs"]);
    const storageGetItem = Storage.prototype.getItem;
    const storageSetItem = Storage.prototype.setItem;
    const storageRemoveItem = Storage.prototype.removeItem;
    /* Rows go through localStorage's own methods as they stand when the row is touched, so a suite that wraps
       Storage.prototype.setItem in a page to hold it between a read and a write holds these writes too. */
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
    /* The state the rows hold, or null when nothing has seeded them. */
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
    /* Writes what `next` changed against `base`, the state its writer read: nothing else. */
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
    /* A state handed out remembers what it was when it was read, so writing it back writes only its changes. */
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
    /* What the suites do with ACCOUNT_FIXTURE_KEY keeps working: in a document of this harness, reading it assembles
       the rows, writing a whole state there writes what it changed against the state that document last read there
       (or against the rows, when it read none), and removing it removes the rows. The key itself keeps a marker, which
       is not empty: a suite's init script that seeds the key only when it is empty seeds once per context, as it did.
       A seed written under it before this script ran -- such an init script, in this document -- is taken in here. */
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
    /* The claims of the fixture JWT a request carries, read the way the server reads them. */
    const accountBearerClaims = headers => {
        const match = /^Bearer\s+([^.\s]+)\.([^.\s]+)\./u.exec(String(headers?.get?.("Authorization") || ""));
        if (!match) return null;
        try {
            return JSON.parse(atob(match[2].replace(/-/gu, "+").replace(/_/gu, "/").padEnd(Math.ceil(match[2].length / 4) * 4, "=")));
        } catch { return null; }
    };
    /* The player a request's bearer names. */
    const accountBearerId = headers => {
        const payload = accountBearerClaims(headers);
        return /^-?[1-9][0-9]*$/u.test(String(payload?.sub || "")) ? String(payload.sub) : null;
    };
    /* RivalsNotificationDeviceService.UnregisterFirebaseTokenAsync: exactly this player's row for exactly this token. */
    const removeAccountDevice = (state, playerId, token) => {
        const before = state.devices.length;
        state.devices = state.devices.filter(row => !(row.player_id === playerId && row.token === token));
        return state.devices.length !== before;
    };
    fixture.accountBearerId = accountBearerId;
    /* A JWT the client can read a subject and an expiry out of, exactly as it reads the real one. Each carries the
       moment it was issued and an id of its own, so a case can expire the tokens a tab holds without expiring the
       one a later restore issues to the same player. */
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
    /* RefreshSessionService.CreateSessionProof (2026-10-10): one value per session, the same at every rotation of
       it, in the shape the server mints -- 43 characters of the base64url alphabet. */
    const accountSessionProof = session => session
        ? `fixtureProof${String(session.player_id).replace(/[^0-9]/gu, "n")}s${Number(session.serial || 0)}`.padEnd(43, "_").slice(0, 43)
        : null;
    fixture.accountSessionProof = accountSessionProof;
    /* Whether a decision ended a session: a sign-out or a replacement of that one session, or the act that ended
       every session its player had at the time (Sign out of all devices). */
    const accountSessionEnded = (state, playerId, serial) => serial > 0
        && ((state.endedSessions || []).includes(serial)
            || serial <= Number((state.everywhereThrough || {})[playerId] || 0));
    /* What RefreshSessionService.HashAuthHandoffAssertion digests: the provider and the credential the browser
       presented, which for the two providers this emulation signs in is the id token. */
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
            locale: body?.locale ?? null,
            leaveOpenCheckouts: body?.leaveOpenCheckouts === true,
            sessionProof: body?.sessionProof ?? null
        });
        /* AuthController.TryResolveDeclaredSurface and RefusesFamilySurface while Rivals:Native:Enabled is false:
           403 and the word native_disabled, before anything about a session is read. */
        if (state.tokenSwitchedOff) return accountAnswer(state, { error: "native_disabled", error_key: "rivals.auth.native_disabled" }, 403);
        /* Owner ruling D-176 (AuthController.ConsentWithdrawn): the account this jar's session names is stopped by a
           parent's withdrawn consent, so every door answers 403 and the word consent_withdrawn, and the session is
           left exactly where it is -- a guest's session is the account itself and must open it again after a lift. */
        if (state.consentWithdrawn && state.session?.player_id) return accountAnswer(state, { error: "consent_withdrawn" }, 403);
        /* The session the cookie in this jar names, and the restore question the server asks of it before any arm
           acts (RefreshSessionService.IsRestorableAsync, one predicate for the rotation, the mint guard and every
           sign-in arm). A session a decision ended is restorable by nobody. A cookie its session has rotated past is
           answered for a guest (owner ruling 2026-09-18) and for a signed-in player whose request carries the session's
           proof (2026-10-10); from anybody else it names no session this jar may restore, replace or end. So
           `standing` below is the session this request can RESTORE, which is what every arm of the real endpoint
           decides on. */
        const jarId = state.session?.player_id || null;
        const jarPlayer = jarId ? state.players[jarId] || null : null;
        const jarSerial = Number(state.session?.serial || 0);
        const sessionEnded = accountSessionEnded(state, jarId, jarSerial);
        const staleUnproven = state.cookieBehind === true && !!jarPlayer && jarPlayer.provider !== "local"
            && body?.sessionProof !== accountSessionProof(state.session);
        const standingId = sessionEnded || staleUnproven ? null : jarId;
        const standing = standingId ? state.players[standingId] || null : null;
        /* AuthController.LeavesOpenCheckouts: only a confirmed switch that says so leaves them. */
        const openCheckoutFences = request => state.switchOpenCheckout && !(request?.linkMode === "switch" && request?.leaveOpenCheckouts === true);
        const openCheckoutRefusal = () => accountAnswer(state, { message_key: "rivals.auth.account_switch_blocked", switch_blocker: "open_checkout" }, 409);
        /* Every answer that carries a session hands back that session's proof, and puts its live cookie in the jar.
           RefreshSessionService.ReplaceAfterAuthentication: a session this jar could restore is ended by the answer
           that replaces it, and a session it could not restore is not this jar's to end -- the answer starts a session
           of its own beside it. A restore (a refresh, or a launch's plain request over a live session) carries the
           session on. A social sign-in REPLACES it whoever it names: every arm of AuthController that issues for a
           Google, Telegram or Apple identity calls ReplaceAfterAuthentication with the session the jar can restore,
           the same player's included ("reauthenticated" for the owner of the identity, "account_linked" for a guest
           linked in place), which ends that family and starts a new one. Until 2026-10-12 this kept the session through
           a sign-in of the same player, so no browser case could see the session a link ends (the returning jar's
           rules for what each cookie gets after a link are pinned at the real endpoint:
           RivalsAccountSheetFixtureTests.ReturningJar.cs). */
        const issue = (playerId, { replaces = false, handoff = null } = {}) => {
            const held = standingId && jarSerial > 0 ? jarSerial : 0;
            const serial = held && standingId === playerId && !replaces
                ? held
                : (state.sessionSerial = Number(state.sessionSerial || 0) + 1);
            if (held && held !== serial) state.endedSessions = [...(state.endedSessions || []), held];
            /* AuthController.BindSocialAuthHandoff: a social sign-in that carried an attempt nonce binds the session it
               started to that nonce and its assertion, and to the session it replaced. */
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
        /* AuthController's refresh arm with nothing it can restore. A cookie its session has rotated past, with no
           proof beside it (the lead's decision of 2026-10-10): the request is refused with the answer a restore with
           nothing behind it gets, and the cookies of THIS jar are deleted. Nothing is written to the session: the jar
           that holds its live cookie is answered as if this request had never been made. Until then this answer ended
           the session for every jar that held it, which is what reached the owner's installed app. And no cookie, or
           one whose session a decision ended (D-139 follow-up 2): a refused rotation deletes both cookies, and the
           answer is 401 with the reauthentication key in the app's own JSON. */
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
            /* AuthTokenRequestValidator: a guest request takes continue or switch, and nothing else. */
            if (mode !== null && mode !== "continue" && mode !== "switch") return refuse(400);
            /* The plain request every launch sends: a live session is restored, never minted over. And since 2026-10-11
               a session of a SIGNED-IN player that this jar can no longer restore -- a decision ended it, or its cookie
               fell behind with no proof beside it -- is answered as the restore the launch should have asked for
               (AuthController's mint guard, RefreshSessionService.NamesSignedInSessionAsync): 401 with the
               reauthentication key. Until then it was the first launch of a new guest, started in silence over an
               account the player still has. A guest's own dead cookie, and a jar with none, still are. */
            if (mode === null && standing) return issue(standingId);
            if (mode === null && jarPlayer && jarPlayer.provider !== "local") {
                state.guestLaunchesRefused = Number(state.guestLaunchesRefused || 0) + 1;
                return refusedRestore();
            }
            /* SocialAccountLinkPolicy.DecideFreshGuest, in the server's order: a guest still standing pauses, a confirmed
               switch over it goes through the guard, and only a guest that can really be started spends the per-network
               limit (D-139 follow-up 2) -- so a refusal by the guard costs no slot, and says its own reason even on a
               network with none left. Nothing is ever restored. */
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
        /* RefreshSessionService.TryReplayAuthHandoffAsync, asked before the provider is (2026-10-12). A sign-in that
           repeats an answered one -- its nonce or its assertion -- is never a second sign-in. One handoff row must
           match both, its session must still stand, and then: the jar that holds that session is answered with it,
           at any age, and nothing is started or ended; a jar that still holds the session the sign-in replaced (its
           answer never arrived) is handed the new session ONCE, within two minutes of the sign-in; anything else is
           refused 401 with no body. Until then this emulation took a repeated sign-in as a new one: it ended the
           session the first had started and began a third. */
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
                /* The jar's cookie proves the first answer arrived: the way back for the replaced session closes. */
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
        /* A continue from the signed-out screen pauses exactly where a link would over a guest still standing. */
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
            if (standing && standingId !== ownerId && standing.provider !== "local" && provider === "telegram" && body.linkMode !== "continue") {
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
    /* A social sign-in whose answer the jar never hears (`loseSocialAnswers`, above): the server has done all of it --
       the session it started, the session it ended, the handoff it bound -- and the cookie that would carry the new
       session to this jar never landed, so the jar holds what it held, and the page's request fails as a dropped
       connection fails it. The attempt is the client's to repeat, and the repeat meets the handoff. */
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
        /* An access token the server no longer accepts. JwtBearer answers before the action runs: 401, no body. */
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
            /* RivalsController.SignOutAccount, device_only: only this device leaves the bearer's account. */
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
            /* A sign-out is a decision: the session is ended on the server, for every jar that holds it. */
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
        /* RivalsController.SignOutAccountEverywhere (2026-10-11), by the server rules and in the server order: the
           restore question sign-out asks, the exact retry answered as done, 401 with the reauthentication key for a
           jar that can restore nothing, 409 for a jar another tab moved to another account, 400 for an account
           nobody can sign back in to, and then the act -- every session the player has, every push destination,
           and every bearer issued so far. */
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
                /* The exact retry: the session this jar presents is one this account's own act ended. */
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
            /* RivalsEndedSessionsFence.InFlightMargin: recorded two seconds ahead, so the token a request already on
               its way mints a moment after the act is refused with the rest. */
            state.bearersEndedBefore = { ...(state.bearersEndedBefore || {}), [standingId]: Date.now() + 2000 };
            state.devices = state.devices.filter(row => row.player_id !== standingId);
            state.session = null;
            document.cookie = "authType=; path=/; max-age=0";
            return envelopeOf({ signed_out_everywhere: true });
        }
        /* RivalsController.DeleteRivalsAccount (2026-10-12, for the account deletion cases), by the server rules and in
           the server order: the confirmation word; the live session the request came from, read as sign-out reads it
           (auth audit 2026-09-30, A12: the bearer alone deletes nothing, so a jar that can restore nothing is told to
           sign in again, and a jar another tab moved to another account is 409); then the deletion. A Telegram account
           is deleted as the shared variant (D-N6) and every other one in full, which erases the identity so no sign-in
           finds the player again. Either way every session the account had is over and the browser is handed its
           cookies back deleted (ClearBrowserSessionAfterAccountDeletionAsync), so the next launch is a new guest. */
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
    /* A launch that carries a deep link does not land on Home, and that IS the thing under test.
       Boot readiness therefore waits for a committed route frame rather than for Home whenever
       one of the two deep-link parameters is present -- a launch that is supposed to land
       somewhere else must not be reported as a boot failure for landing there. */
    const deepLinkScenario = fixtureSearch.has("screen") || fixtureSearch.has("startapp");
    const activeDrillScenario = fixture.scenario === "active_drill";
    const coachMutedScenario = fixture.scenario === "coach_muted";
    /**
     * The CR-shaped economy projections (`?economy=1`, or `scenario=economy`). They are a separate
     * switch rather than part of the default payload on purpose: every existing suite reads the
     * pre-economy shapes, and the new surfaces -- the Home daily meter, two-track Season Road,
     * daily card offers, store chests, banked copies -- add real DOM to Home, Shop, Season Road and
     * Collection. Composing as a flag rather than a scenario keeps it usable alongside
     * `scenario=first_run` and friends.
     */
    const economyScenario = fixtureSearch.get("economy") === "1" || fixture.scenario === "economy";
    /**
     * The same economy projections for a player who holds NO season pass (`?economy=1&pass=none`).
     * The road's refusals -- a paid lane that shows a lock instead of a claim, names the pass on
     * its title, routes to the store -- only exist in this state, and with the Gold tier retired
     * there is no longer a second paid tier to reach them through: any nonzero `pass_tier` now
     * owns the one pass there is. A one-line override rather than a scenario, so it composes with
     * the economy flag the road suites already boot on.
     */
    const noSeasonPassScenario = economyScenario && fixtureSearch.get("pass") === "none";
    /**
     * A Home with nothing waiting to be opened (`?economy=1&chest_queue=empty`). The economy flag
     * queues two chests, and a queued chest raises its ceremony over Home the moment the app
     * boots -- a non-dismissible overlay over every control on the screen. A suite that has to
     * drive Home, the tab bar and the daily rewards panel with real taps starts with the queue
     * empty rather than opening two chests first, and a chest one of its cases grants then
     * arrives in an empty queue, so the ceremony that follows can only be that chest.
     */
    const emptyChestQueueScenario = economyScenario && fixtureSearch.get("chest_queue") === "empty";
    /**
     * A new player's opening week (owner ruling D-223): `?economy=1&opening_week=<gifts taken>`, with
     * `opening_week_ready=1` for a next gift that can be taken now. The seven gifts are the ones of
     * RivalsOpeningWeek.Gifts, and the claim route below answers as RivalsController does: the week moved on,
     * the card in the starter card's place in the active deck, the chest queued, a day already taken paid nothing.
     */
    const openingWeekParam = economyScenario && /^[0-7]$/u.test(fixtureSearch.get("opening_week") || "")
        ? Number(fixtureSearch.get("opening_week"))
        : null;
    const OPENING_WEEK_GIFTS = [
        { day: 1, card: "squeaky_mouse", replaces: "popcorn_blast" },
        { day: 2, card: "startle_horn", replaces: "spotlight_flick" },
        { day: 3, card: "pretzel_pigeons", replaces: "rocket_rabbit" },
        { day: 4, chest: "encore_chest" },
        { day: 5, card: "piano_llama", replaces: "confetti_kid" },
        { day: 6, chest: "spotlight_chest" },
        { day: 7, card: "ferret_duo", replaces: "beach_ball_crew", chest: "standing_ovation_chest" }
    ];
    const openingWeekOpensAt = offsetMs => new Date(fixtureServerUtc(offsetMs)).toISOString().replace(/\.\d+Z$/u, "Z");
    /**
     * WHICH SEAT OF THE FRIENDLY PAIR THIS BROWSER CONTEXT IS (`?friendly_viewer=receiver`).
     *
     * A friendly has two people in it and every projection on the wire is written from ONE seat --
     * `i_sent`, `i_played`, `they_played`, `your_turn`, `your_picks` all mean the opposite thing on
     * the other side of the same row. Serving only one seat is what made every friendly test in
     * this directory single-sided, and it is exactly where the two owner reports of 2026-09-07
     * lived: a sender and a receiver looking at ONE request see different controls.
     *
     * Threaded as a query parameter, like `?server_locale=`, because it is a property of the
     * browser context and not of the pair: two Playwright pages point at the same harness with
     * different values and read the same row from opposite seats. Absent (every existing suite)
     * means the seat `fixture.friendly.viewerIsSender` names, which is the sender -- so nothing
     * that ships today changes.
     */
    const requestedFriendlyViewer = String(fixtureSearch.get("friendly_viewer") || "").trim().toLowerCase();
    /**
     * A RANKED MATCH ALREADY LIVE AT BOOT (`?live_match=1`), and which seat this player holds in
     * it (`?seat=red`, default blue).
     *
     * The tutorial scenarios boot into a live match too, but a coached lesson is not the match a
     * reload-into-the-same-match report is about. With this flag the bootstrap names the match as
     * active and both current-match reads answer it, so the production client resumes it through
     * `Match.resume` exactly as a relaunch does; `fixture.resumeLiveMatch()` then hands the board
     * its snapshot. `fixture.liveMatchActive = false` ends it for every later read.
     *
     * The seat moves which half of the snapshot carries the private fields -- that is how the
     * client decides who it is -- and what the summary says in `player_side`.
     */
    const liveMatchScenario = fixtureSearch.get("live_match") === "1";
    fixture.liveMatchActive = liveMatchScenario;
    /* A Weekly Boss battle (Houses, C8) at boot: `?match_mode=boss` stands the answerable match up as
       one, so a relaunch into a live or settled Boss battle reads the mode a reload would read. The
       Boss is a card (`fixture.matchBossCardId`, Disco Panda by default). */
    if (fixtureSearch.get("match_mode") === "boss") fixture.matchMode = "boss";
    fixture.matchBossCardId = 38;
    fixture.selfSeat = String(fixtureSearch.get("seat") || "").trim().toLowerCase() === "red" ? "red" : "blue";
    /**
     * The per-match emote mute the server keeps for this seat (POST social/mute-rival and
     * social/unmute-rival), answered the way RivalsController answers it and read back as
     * `rival_emotes_muted` on every match summary. It lives in sessionStorage, keyed by match id,
     * so a reload of this page reads back what the save stored -- the relaunch case -- while a
     * different `?match_id=` starts with nothing stored. A settled or unknown match is refused
     * the way the controller refuses it.
     *
     * `emoteMuteRequests` records every save. `emoteMuteFailures` refuses that many saves with
     * `emoteMuteFailure`; `emoteMuteHold` parks each save until the suite calls
     * `releaseEmoteMute()`, which is how a case observes the control while its save is out.
     */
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
    /**
     * A LIVE MATCH THE SERVER HAS SETTLED (`fixture.finalizeLiveMatch()`), the way
     * RivalsMatchPersistenceService settles one: the match leaves both current-match reads and the
     * bootstrap pointer, the per-match mute routes refuse it as over, and a terminal result is minted
     * for this seat. That delivery is served by the three reads the server serves it from -- the
     * bootstrap and matches/current (LoadOldestAsync) and matches/{id}/result (LoadForMatchAsync) --
     * until this seat acknowledges it.
     *
     * Settlement scrubs the social document, so the per-match mute survives only as the
     * `rival_emotes_muted` this seat's payload is minted with (D-137): this seat's OWN stored answer at
     * the moment of settlement, the same boolean for any rival, and nothing about the rival's choice.
     * `recordMute: false` mints a payload from before that field existed. `rivalEmote` carries one
     * still-live rival emote envelope in the payload, which the client applies when it presents.
     *
     * The record lives in sessionStorage beside the stored mute, so a reload -- the app closed after
     * the match ended and before its result screen drew -- boots into the settled match.
     */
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
    /* `trophyBreakdown` is the lines RivalsTerminalMatchDeliveryService.ExplainTrophyChange writes into a
       RANKED seat's payload (PQA-109), and `trophyDelta` the delta they sum to, which the payload and the
       result both carry; a suite names them, and every other finalized match carries no lines, as an
       older payload does. */
    fixture.finalizeLiveMatch = ({ recordMute = true, rivalEmote = null, boss = null, trophyBreakdown = null, trophyDelta = null } = {}) => {
        const records = storedFinalizedMatches();
        const record = { finalized_utc: fixtureServerUtc(), acknowledged: false };
        if (Array.isArray(trophyBreakdown)) record.trophy_breakdown = trophyBreakdown.map(line => ({ ...line }));
        if (Number.isSafeInteger(trophyDelta)) record.trophy_delta = trophyDelta;
        if (recordMute) record.rival_emotes_muted = fixture.storedMatchEmoteMutes()[MATCH_ID] === true;
        /* A Boss battle settles in its own mode, with the boss block of the terminal payload (wire
           contract section 5) and no Trophy delta. */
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
    /* RivalsTerminalMatchDeliveryEnvelope around RivalsTerminalMatchDeliveryService.BuildPayload, for
       this seat, while the settled match is still owed to it. */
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
            /* Appended last, as ExplainTrophyChange appends it to the minted payload. */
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
    /**
     * SHORTEN A NAMED CLIENT CADENCE (`?interval_remap=20000:250,2000:120`).
     *
     * The pair page renews its presence lease every twenty seconds and the Casting Call board polls
     * every two, and both are `setInterval` on the navigation scope. A suite that has to watch one
     * of those beats carry state cannot wait twenty seconds per assertion, and a suite that reaches
     * into the client to shorten the constant is testing a client nobody ships.
     *
     * So the CLIENT is untouched: it still asks for exactly the cadence it ships with, and only the
     * scheduler's wait is compressed. Every remap is recorded with the delay the client ASKED for,
     * which is what lets a suite assert the shipped cadence is the one it shortened rather than
     * assuming it. Keyed on the exact requested delay rather than scaled globally, so the 200ms
     * countdown redraw and every match timer keep their real timing.
     *
     * `fake-signalr.js` already scales setTimeout through `?timeScale=`; intervals were untouched by
     * it, and are the only clock the friendly surfaces run on.
     */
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
    // The two ways into an unspent Rookie ledger. Everything else -- every existing suite
    // included -- boots with the ledger already spent, see seedRookieCoachLedger.
    const freshRookieLedgerScenario = fixture.scenario === "rookie_coach_normal"
        || coachMutedScenario
        || fixtureSearch.get("rookie_ledger") === "fresh";
    // An unspent ledger is half of a rookie match. The Rookie Coach used to ask where the ACCOUNT
    // stands as well (it asks the rookie window now, and so does the idle ghost hand of a board
    // with no Coach since 2026-10-14), and the standing boot player -- Collection Level 203 -- is
    // long past its first matches, so a fresh ledger on it is exactly the owner's report of
    // 2026-10-07: a new device, an old account, and no Coach. `rookie_coach_normal` is therefore
    // the graduate those lines are written for (the first Arena, the eight starter cards at
    // level one), and `rookie_account=graduate` asks for that account under any other page.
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
    /* The projection names its offer and rail when a suite asks it to, the way the server projects
       RivalsPendingPurchaseRecoveryItem, so a row recovered from a hosted checkout is a row the Shop
       knows the offer of. */
    const projectedPendingOffer = String(fixtureSearch.get("pending_offer") || "");
    const projectedPendingMethod = String(fixtureSearch.get("pending_method") || "");
    /* The season a Diamond Pass attempt was struck for, as the item states it. */
    const projectedPendingSeason = String(fixtureSearch.get("pending_season") || "");
    /* The page of a hosted checkout the server still offers, as RivalsPendingPurchaseRecoveryItem states it. */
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
            ...(/^[1-9][0-9]{0,9}$/.test(projectedPendingSeason) ? { season_id: Number(projectedPendingSeason) } : {}),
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
                /* The server knows the checkout it issued: a hosted one this tab bought is projected with
                   its page while it is open, as RivalsPendingPurchaseRecoveryItem.checkout_url is. */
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
    /* What the busy answer says to wait (Retry-After, in seconds); a case that needs another wait sets it. */
    fixture.queueRetryAfterSeconds = 1;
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
    /* `?queue_steps=apart` is a server from before 2026-12-25, whose lesson queue does not complete the chain's
       two steps ahead of it. */
    fixture.queueBringsSteps = fixtureSearch.get("queue_steps") !== "apart";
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
    /* The stored quiet-hours offset the server reports. It defaults to the zone the page is
       actually running in, which is the settled state: every other scenario boots without the
       timezone reconciliation writing anything, exactly as a returning player in their own zone
       does. `notif_offset` serves a STALE stored offset instead -- the whole player base sat at
       UTC before the client started reporting this -- so a suite can exercise the write.
       `notif_settings_fail` rejects the first settings write; boot-time writes land before any
       statement in a test can run, so an injected failure has to be seeded from the URL rather
       than assigned onto the harness after the page settles. */
    const storedNotificationOffset = fixtureSearch.has("notif_offset")
        ? Number(fixtureSearch.get("notif_offset"))
        : -new Date().getTimezoneOffset();
    if (fixtureSearch.get("notif_settings_fail") === "1") fixture.notificationSettingsFailuresRemaining = 1;
    /* `notif_boot_creates=1`: this launch is the account's FIRST, and its server knows the launch offset
       (performance pass 2026-11-01, E2-6). Whichever of the launch's two reads reaches it first creates the
       profile holding the whole, non-zero `local_utc_offset_minutes` that read carried, as RivalsController's
       profile creation does, and the settings it answers from then on say so. Without it the harness is a server
       that ignores the parameter: an older deploy, or a profile that already existed. */
    fixture.bootCreatesProfile = fixtureSearch.get("notif_boot_creates") === "1";
    /* The default harness is the web flavor. This scenario runs the SAME page inside Telegram, so
       the flavor-dependent wallet wiring -- manifest choice and the TWA return link -- is exercised
       rather than only spelled. */
    const telegramFlavorScenario = fixture.scenario === "telegram_flavor";
    if (telegramNotificationScenario || telegramFlavorScenario) {
        window.Telegram = { WebApp: {
            initData: "fixture-telegram-init-data",
            platform: "tdesktop",
            ready() {}, expand() {}, disableVerticalSwipes() {},
            BackButton: { onClick() {} }
        } };
    }
    /* The browser's own notification permission, modelled honestly: it SURVIVES a reload, and it
       goes back to `default` when the player resets it in site settings. Chromium hands a fixture
       page a permanent `default`, so without this the suite could not distinguish "the player
       answered under `granted`" from "the player has since reset it" -- which is the whole of the
       report that the game never asks again after a reset. */
    const FIXTURE_NOTIFICATION_PERMISSION_KEY = "fixture.notification.permission";
    /* A suite may already have shadowed the permission through addInitScript to stand a page up as
       a granted or a denied browser. That shadow is the STARTING state, so it is read through
       rather than replaced; only something this session actually did -- a granted request, or a
       reset -- overrides it. */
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
    /* What the owner did from Chrome's site settings, and the only way to reach that state here. */
    fixture.resetNotificationPermission = () => writeFixtureNotificationPermission("default");
    fixture.grantNotificationPermission = () => writeFixtureNotificationPermission("granted");
    /* The third one, so a suite can put a page into the state a browser reaches on its own and
       the client has to read back out of. It is written the same way the other two are, because
       the client is not allowed to tell which of the three it is looking at by how it arrived. */
    fixture.denyNotificationPermission = () => writeFixtureNotificationPermission("denied");
    /* Transient user activation, as this page would have it with no test driver attached (QS-NEW-cache-12).
       A permission prompt and the install prompt both need it: Firefox and Safari refuse
       Notification.requestPermission() from anywhere but a tap, and Chromium's own prompt() rejects
       NotAllowedError. navigator.userActivation cannot say so on its own here: every Playwright read hands the
       page activation for five seconds (tests/rivals-v2-client/user-activation.mjs), so a boot-time request
       would read as "in a tap" whenever a suite had evaluated recently, and a synthetic element.click() inside
       an evaluate would carry a gesture no player made. So the stubs also require REAL input: a trusted
       activation-triggering event within the transient window -- the HTML list: keydown other than Escape,
       a mouse's pointerdown, a touch or pen's pointerup, touchend. */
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
    // Every gated call a stub refused for want of a tap, in order. A suite that expects none asserts it empty.
    fixture.gestureRefusals = [];
    const refuseWithoutGesture = api => {
        fixture.gestureRefusals.push(api);
        console.error(`fixture: ${api} was called without transient user activation -- a real browser refuses it`);
    };
    /* The ask itself, which the client owns now. It has to: the FCM SDK raises a permission
       request of its OWN inside getToken whenever `Notification.permission` still reads `default`
       when it runs, so a client that leaves the property unsettled hands the player a second
       native dialog -- which is exactly the Samsung Internet report. Chromium answers a fixture
       page `denied` for every origin and grantPermissions() does not move it, so leaving the real
       implementation in place would make every opt-in case here measure a refusal instead of the
       behaviour it was written for.

       Four knobs, because those are the four axes real browsers actually differ on: what the
       ask answers, whether it answers through the returned promise or only through the legacy
       callback (some Android browsers, Samsung Internet among them, shipped only the callback and
       return undefined from the promise form), how long `Notification.permission` takes to catch
       up with the answer, and whether a `denied` read is the site's own refusal. The third is the
       Samsung defect: the property is a separate global and a client that trusts it immediately
       reads the pre-answer value.

       The fourth is the Chrome Android one. A site the browser has itself refused answers its own
       ask -- `requestPermission` resolves `denied` and shows nothing, which is exactly why asking
       a refused browser again costs the player nothing. The state the owner hit is the other one:
       Chrome reports `denied` for EVERY origin while the browser is missing Android's own
       notification permission, so the site has never been asked, and there the ask reaches the
       system dialog and can still come back granted. `deniedBySite` is which of those two this
       browser is, and it defaults to the ordinary one.

       Either way the CALL happened. Whether a dialog appeared is the browser's business, so the
       count below counts asks, and a suite that wants to know a refused browser was asked again
       reads it rather than looking for a prompt that correctly never appeared. */
    fixture.notification = { requestCalls: 0, answer: "granted", form: "promise", settleDelayMs: 0, deniedBySite: true };
    try {
        if (window.Notification) window.Notification.requestPermission = function (callback) {
            fixture.notification.requestCalls += 1;
            /* The browser's own record, not `window.Notification.permission`: the client may be
               holding a granted read over that property while it mints, and a browser does not
               forget what it recorded because someone is lying to the SDK about it. */
            const recorded = readFixtureNotificationPermission();
            /* Only a question needs a tap: an answered permission answers as it stands, with or without one.
               Asked outside a gesture, Firefox and Safari show nothing, answer "denied" and keep their record. */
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
    /* The install prompt Chromium hands an installable page, for a suite to fire when it wants it to arrive
       (QS-NEW-cache-12). prompt() is Chromium's own contract: NotAllowedError without transient user
       activation, InvalidStateError on a second call. window.__nativeInstaller counts the dialogs shown. */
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
    /* D-138. `firebase_init_hold=1` is the real manager on a slow launch: it knows no token until init
       has read the existing subscription, and init does not finish until a suite calls
       `firebase.releaseInit()`. That is the window in which a player can turn the switch off before
       the launch has registered the device it is still starting. Seeded from the URL, because the
       launch calls init before any statement in a suite can run. */
    const firebaseInitHeld = fixtureSearch.get("firebase_init_hold") === "1";
    let releaseFirebaseInit = () => { };
    const firebaseInitGate = firebaseInitHeld ? new Promise(resolve => { releaseFirebaseInit = resolve; }) : null;
    /* D-139 follow-up. `push_subscription=1` is the subscription a real device keeps on the Hype Rivals worker
       registration, kept in localStorage because it outlives a reload the way a real one does. Every FCM token
       is minted from it: while it stands the manager reads the token `fcm_token` names, once it has been
       unsubscribed the manager finds none, and a later mint subscribes again under a NEW token. The page reaches
       it through navigator.serviceWorker.getRegistration for the /rivals.html scope, as production does. */
    const pushSubscriptionScenario = fixtureSearch.get("push_subscription") === "1";
    /* D-139 follow-up 4. `push_unsubscribe_hold=1`: the FIRST unsubscribe of this browser never answers, the way a push
       service that does not reply leaves it, so the page waits out its own bound; every later one answers at once. */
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
                /* Init reads the subscription as it stands when it finishes, which a sign-out may have ended. */
                if (pushSubscriptionScenario) fixture.firebase.currentToken = readPushSubscription()?.subscribed ? readPushSubscription().token : "";
                if (fixture.firebase.currentToken) fixture.firebase.emitReady(fixture.firebase.currentToken);
                return true;
            }
            if (this.currentToken) fixture.firebase.emitReady(this.currentToken);
            return true;
        },
        async requestPermission() {
            fixture.firebase.permissionCalls += 1;
            /* The manager does NOT move Notification.permission, and modelling it as if it did was
               hiding the defect this stub sits in front of. What both it and the compat SDK
               underneath it actually do is read THE PROPERTY: firebase-config.js skips its own ask
               only when the property already says granted, and the getToken bundle is literally
               `"default" === Notification.permission && await Notification.requestPermission()`
               followed by `"granted" !== Notification.permission && throw permission-blocked`. So a
               caller that hands this a property still reading `default` gets a SECOND native dialog
               and then a failure, which is the whole of the Samsung Internet report -- and a stub
               that skipped the read could not tell that caller from a correct one.

               The property, and deliberately not the browser's record behind it. A client is
               allowed to answer this read with the grant the browser already gave it, for the
               length of the mint, and that is the only thing standing between a lagging property
               and the second dialog -- so a stub that consulted the record would carry a caller
               that never installed it and fail one that did. */
            if (String(window.Notification.permission) !== "granted") {
                await window.Notification.requestPermission();
                if (String(window.Notification.permission) !== "granted") {
                    /* firebase-config.js:543, verbatim, and bare: production raises this sentence
                       with no `code` on it at all. The stub used to invent the SDK's own
                       permission-blocked instead -- a different message and a code nothing reads --
                       so a manager-level permission failure was classified one way in here and the
                       opposite way out there, and every case built on it was green on behaviour
                       production does not have. A fixture that rejects with an error production
                       never raises is a fixture nothing is being tested against. */
                    throw new Error("Notification permission denied");
                }
            }
            /* A mint with no subscription standing subscribes again, and FCM hands the new subscription a new token. */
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
        /* The surface the app probes before it believes a device cannot do this. The real manager
           is published only when the SDK genuinely arrived, and reports why when it did not. */
        isSdkAvailable() { return true; },
        getLastFailure() { return null; },
        getBoundScope() { return "/rivals.html"; },
        async hasPushSubscription() { return pushSubscriptionScenario ? Boolean(readPushSubscription()?.subscribed) : Boolean(this.currentToken); },
        async resubscribeAfterServiceWorkerReset() { return this.currentToken || ""; },
        onTokenReady(listener) { firebaseListeners.tokenReady.push(listener); },
        onTokenRefreshed(listener) { firebaseListeners.tokenRefreshed.push(listener); }
    };

    /* Every wait of this harness is a hang detector, and gives up only after a look that began past its deadline
       (2026-10-12). It used to read the clock before it looked and stop as soon as the clock had passed, so a page
       frozen past the deadline in the very task that made the condition true -- a laptop in standby, a renderer
       starved for the whole of it -- never looked again, and was called hung while what it waited for stood there.
       waitForLanding took that one more look on its own since the same morning; every wait takes it here. */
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

    /* What the page shows, in one line: for the message of a launch that did not land, here or in a suite's own wait
       (harness-server.mjs, waitForHarnessLaunch). Where the launch had got to, what is on the screen and over it,
       what the bands say, and the last requests it made: a document that failed to boot, a launch still on its way,
       a failure card and a launch parked on a request nothing answers are each a different thing to fix, and the old
       sentence ("Timed out waiting for production home screen.") was the same for all of them. */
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

    /* HOW LONG A LAUNCH IS GIVEN TO LAND before this harness calls it hung, in every scenario: a HANG DETECTOR, never a
       contract, and it stands BEHIND the suites' own waits. Nothing between a launch's first request and its landing
       waits on a timer (every read and the token route are answered in the page at once), so the time is page work
       alone, and it stretches with whatever the machine is doing. Measured from the token request to the landing
       (account scenario, 2026-10-11): 89 ms at the median and 255 ms at most alone; beside 58 busy threads on 22,
       178 ms at the median, 736 ms at the 95th percentile and 5.2 s at most (403 launches); 4.5 to 33 s with the page
       CPU slowed twenty times. Every scenario but the account one gave a launch eight seconds until 2026-10-12, and
       one that landed in the ninth was marked failed for the life of its document while the page went on, healthy:
       about sixty suites read that as a boot that failed. The suites wait for a launch themselves (30 s by default,
       up to 90 s) and, since the same day, say what the page shows when one does not arrive (waitForHarnessLaunch);
       so a launch that is only slow is theirs to wait for, and this fires only for a launch that never lands, two
       minutes in, with what the page shows. `?launch_hang_ms=` shortens it for the harness's own suite. */
    const LAUNCH_LANDING_HANG_MS = (() => {
        const asked = Number(fixtureSearch.get("launch_hang_ms"));
        return Number.isSafeInteger(asked) && asked > 0 ? asked : 120_000;
    })();
    async function waitForLanding(reached, waitingFor) {
        fixture.landing = { waitingFor, startedAt: performance.now(), landedAt: null };
        try {
            /* waitFor looks once more after its deadline, so a page frozen past it (a laptop in standby, a renderer
               starved for the whole of it) in the task that drew the landing is a landing, not a hang. */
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

    /**
     * Fills the coach overlay the emulated server publishes on a hosted snapshot.
     *
     * The members an intent beat carries are appended, never substituted: a suite that
     * emits today's card-named overlay gets back exactly the fields it wrote, and the new
     * ones ride at the defaults the server omits them at (`avoidStageId` null, the three
     * vocabulary members empty), so a suite can opt into one at a time. Every casing
     * `normalizeCoach` accepts is accepted here too. `promptKey` is served verbatim: an
     * intent beat's key is templated with `{card}` and it is the client that substitutes
     * the card name, so resolving it here would hide the case under test.
     */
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

    /* The Energy profile of the match this page answers for: `fixture.matchEnergyProfile` when a
       suite names one, else "double" while the friendly row this page last read is a 2x Energy
       request whose match is running -- a 2x Energy friendly makes a 2x Energy match, which is what
       RivalsMatchSummaryData.energy_profile and the snapshot curve then both say. */
    function fixtureEnergyProfile() {
        if (fixture.matchEnergyProfile !== undefined) return fixture.matchEnergyProfile || null;
        const friendly = fixture.friendly;
        return friendly && friendly.mode === "double_energy" && friendly.state === "live" && friendly.matchSettled !== true
            ? "double"
            : null;
    }

    /* The win rule of the match this page answers for (2026-11-07): `fixture.matchWinRule` when a suite
       names one, else "sudden_death" while the friendly row this page last read is a Sudden Death request
       whose match is running -- the first stage won takes that match, which is what
       RivalsMatchSummaryData.win_rule then says. Every other match carries no win rule at all. */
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
        /* The viewer is whichever half carries the private fields, which is how the client decides
           who it is. `fixture.selfSeat` (from `?seat=`) picks that half; blue is every older case. */
        const privateHalf = seat => ({
            seat,
            exactEnergy: options.energy ?? 9,
            energyUnitsRemainder: options.energyUnitsRemainder ?? 0,
            hand: (options.hand || ["shove", "amp_up", "freeze_pop", "rocket_rabbit"]).map(publicCardId),
            /* The card the server will deal next and the draws it has already scheduled.
               The defaults are what every older case was written against; a case about
               the predicted draw (D-131) states the queue the engine would really hold. */
            nextPreview: options.nextPreview === null ? null : publicCardId(options.nextPreview ?? "spotlight_flick"),
            /* The card behind it (a server since 2026-10-15 names it on the owner's half): sent only when a
               case states it, so every older case reads as an older server's snapshot. */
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
            /* The server instant at which timeMs was the match's own time (RivalsV2HostedSnapshot.MatchTimeAtUnixMs,
               2026-11-18): sent only when a case states it, so every older case reads as an older server's snapshot. A
               snapshot read after the engine last moved states an instant earlier than serverUnixMs. */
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
                /* The wire carries a NUMERIC spec id on both of these, and normalizeCardId in
                   rivals-match.js accepts nothing else -- so a fixture written with the readable
                   slug every other harness field takes had its card identity silently coerced to
                   null. That was invisible while nothing read it; it stops being invisible the
                   moment a zone chip or a cast telegraph has to name the card behind it. Both
                   spellings work here now, exactly as they do on an event. */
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
                // The live server always sends afkDeadlineAtMs null -- owner
                // ruling 2026-08-10 retired every timeout adjudication, and
                // RivalsRealtimeHostFixtureTests pins that. This fixture keeps a
                // nonnull value on purpose, to exercise the client wire
                // tolerance for a pre-ruling payload. It is not a claim that a
                // deadline is still published.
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
            /* The Energy multiplier of each authored phase for THIS match, sent on every snapshot as
               an explicit curve (RivalsV2MatchRuntime.CreateHostedSnapshotUnsafe): the standard 1, 2,
               3, or a flat 2, 2, 2 for a 2x Energy friendly. `options.energyPhaseMultipliers: null`
               leaves the member out, which is a server from before the member existed. */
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
            /* `|| "blue"` could not express the seatless events the engine really emits: act_cut
               is emitted with seat null, and a harness that silently seats it blue lets a test
               pass on a side-resolution path production never takes. An explicit seat, including
               null, is now carried through; only an absent one defaults. */
            seat: "seat" in event ? event.seat : "blue",
            cardId: event.cardId == null ? null : publicCardId(event.cardId),
            stageId: event.stageId ?? 0,
            instanceId: event.instanceId ?? null,
            targetInstanceId: event.targetInstanceId ?? null,
            /* Dropped on the floor before: every injected event arrived with amount 0, so nothing
               that reads a magnitude -- a Cut's applied milliseconds, a burst's Hype -- could be
               tested at all. */
            amount: event.amount ?? 0,
            /* The level the caster held for the card behind this event. A Trick creates no Act,
               so at impact this and cardId are the only things that can name what took a body --
               a closed field list here would drop it in silence and every assertion downstream
               would be measuring the default. */
            level: event.level ?? 0,
            commandId: event.commandId || "",
            detail: event.detail || ""
        };
    }

    /**
     * Hands the production client its device-local Rookie Coach ledger before the client
     * boots and reads it.
     *
     * The Rookie Coach spends each cue once per device out of `hr_state_v2`, so an unspent
     * ledger makes every ranked match a rookie match: the banner band is decided at the
     * first playing frame and would render at its taller coach height for the whole match,
     * and a rookie cue would pre-empt the alert the existing suites read out of it. The
     * default is therefore a FULLY SPENT ledger, and a suite opts into cues through the
     * `rookie_coach_normal` / `coach_muted` scenarios, the `rookie_ledger=fresh` search
     * parameter, or `fixture.seedRookieLedger([])` before it opens a match.
     *
     * The ledger is only the device half. Since 2026-10-07 the Rookie Coach is also refused
     * to an account past its first matches, and the standing boot player is one, so of those
     * doors only `rookie_coach_normal` -- which boots the graduate account as well -- still
     * opens a rookie match by itself; the others need `rookie_account=graduate` beside them
     * (see `rookieGraduateAccount`).
     *
     * Since the onboarding rethink (2026-10-14) the client reads NEITHER: the Rookie Coach speaks
     * for an account in its rookie window, which only `?ranked_finished=<n>` opens (fewer than
     * three), and says each line once a match. The ledger is still seeded, because the stored blob
     * keeps its place (nothing migrates) and the preference suites read it.
     *
     * A blob a suite seeded itself keeps every field it wrote -- schema version, locale and
     * settings included -- so the migration and malformed-preference scenarios still
     * exercise exactly what they seeded. Only the two members this ledger owns are added,
     * and a value that blob already declares is left standing, the two exceptions being
     * named below. Seeding runs on every page load, so it survives a navigation or a reload
     * that dropped the ledger.
     */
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
                    notif: false, muteEmotes: false, coachTips
                }
            };
        } else {
            const settings = stored.settings;
            const hasSettings = Boolean(settings) && typeof settings === "object" && !Array.isArray(settings);
            // A coachTips the suite chose for itself stands, except under coach_muted,
            // whose entire subject is that toggle being off.
            const keepChosenCoachTips = hasSettings
                && typeof settings.coachTips === "boolean"
                && !coachMutedScenario;
            stored = hasSettings && !keepChosenCoachTips
                ? { ...stored, settings: { ...settings, coachTips } }
                : { ...stored };
        }
        // A blob that already carries a ledger keeps it -- that is a suite saying exactly
        // which cues are spent -- but an explicit seedRookieLedger([...]) always wins.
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

    /* ---------------------------------------------------------------- ANIMATED EMOTES
     *
     * `?emotes=1` turns the authored switch social.animated_emotes_enabled on in the served pack, adds
     * the kind "emote" rows when the built pack does not carry them yet (the server branch authors the
     * real ones), stages inventory.emotes_owned, and answers img/rivals/emotes/emotes.hype.v2.json with
     * a SYNTHETIC index whose atlases, pose thumbnails and effect sprites are drawn on a canvas the
     * first time the client asks and handed over as blob URLs -- so nothing is committed under wwwroot,
     * and the drawn frames carry their own number for a screenshot to read. `?emotes=dark` stages the
     * same rows and owned ids with the switch still OFF, the case the switch has to hold on its own;
     * `?emotes_owned=101,131` replaces the owned ids. Without the parameter none of this runs and an
     * index request falls through to the harness server and its 404, which is how a suite proves the
     * client never asked.
     * Two rows ship no atlas on purpose (132, 162) and one names an atlas that is not there (133), so
     * the fallbacks have something to fall back from. */
    const EMOTE_FIXTURE_INDEX_PATH = "/img/rivals/emotes/emotes.hype.v2.json";
    const EMOTE_FIXTURE_ROWS = Object.freeze([
        // id, set, asset_key, performer card, English name, drawn poses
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
        /* WebP where the engine encodes it (Chromium); WebKit answers PNG for the same call, which an
           <img> decodes all the same. */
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
        /* `?seasonal_emotes=1` adds the six emotes of the Seasonal Road (D-197, contract section 4: set road, earned by
           finishing stage 1 in a season of the theme) while the pack does not carry them yet, with their English names. */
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
        /* The two client keys and the names are the server branch's copy; until it lands they are
           served here, in English, to every locale that does not carry them. */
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
        /* `?emote_order=114,101` stages the player's saved order exactly as written. The inventory answers
           the EFFECTIVE order built from it (see the emote_order getter on the inventory below), so an
           absent parameter is an empty saved order, and the inventory then answers the default order. */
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
            /* What the index route answers: "ok" the synthetic index, "fail" a 500, "invalid" a
               document of another schema, "hold" nothing until releaseIndex(). A suite may also hand
               over a whole document to serve instead (indexDocument), the atlas tool's sample.
               `?emote_index=hold` starts held, for a page that asks for the index as it boots. */
            indexMode: ["fail", "invalid", "hold"].includes(fixtureSearch.get("emote_index")) ? fixtureSearch.get("emote_index") : "ok",
            indexDocument: null,
            indexRequests: 0,
            index: null,
            holds: [],
            releaseIndex() { const waiting = state.holds.splice(0); for (const release of waiting) release(); return waiting.length; },
            /* The saving half of `order` above (Collection > Emotes, 2026-10-06): `order` is what
               RivalsProfiles.EmoteOrder holds -- null while the player has never arranged, else the ids saved,
               which may name emotes no longer owned -- and POST rivals/emotes/order writes it. `orderRequests`
               records every save; `orderFailures` refuses that many with `orderFailure`; `orderHold` parks each
               one until the suite calls releaseOrder(). */
            orderRequests: [],
            orderFailures: 0,
            orderFailure: { status: 400, message_key: "rivals.request.invalid_body", retryable: false },
            orderHold: false,
            orderReleases: [],
            orderReceipts: new Map(),
            releaseOrder() { const release = state.orderReleases.shift(); release?.(); return Boolean(release); },
            /* The EFFECTIVE order the server sends as emote_order: the saved ids still owned, then every other
               owned emote in the default order (set rank, then sort_order, then id), each once. */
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
                        /* A path the atlas tool never writes (it writes <key>.webp and fx/ only), so the atlas
                           stays missing now that real atlases are served from that folder. */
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

    /* A script's error event carries no cause, so a boot that failed to load one could not say
       whether the harness answered an error or the browser never got an answer (flaky register
       section 39). Ask the same path once more and put what came back in the message. */
    function scriptLoadFailure(source) {
        return nativeFetch(source, { cache: "no-store" })
            .then(async response => ({
                answered: response.ok,
                cause: response.ok
                    ? `a fetch of it then answered ${response.status}`
                    : `a fetch of it then answered ${response.status}: ${(await response.text()).slice(0, 200)}`
            }), error => ({ answered: false, cause: `a fetch of it failed too: ${error && error.message}` }));
    }

    /* A script the harness loads, loaded again when the load failed and the same path then answered 200: the
       harness served it, so the browser lost the request (network service or memory pressure, section 39), and that
       is not a boot that failed. Until 2026-10-12 the boot failed for good on it while the page went on, and every
       suite that booted read a boot error. A load that fails three times with the path answering every time, or once
       with the path not answering, is still a boot failure, and says every try. The failed element is removed first:
       it never ran, and a new element asks the network again. */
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

    /* `?audio=real`: the production audio module, /js/rivals-audio.js, in place of the recording stub.
       It is loaded before the client boots, so the client binds it at init with the settings it stored
       (the order a slow launch gives it, when the client's own recovery loads the module before the
       boot payload has answered), and launched in the background as the preloader launches it. Nothing
       in it is altered: its manifest and encodes come from this origin, where a suite can hold, slow or
       fail them with page.route, and with no service worker on this page every admission's worker
       message is refused and diagnosed while playback reads the network, as on a first launch. Every
       call the CLIENT makes into it is still recorded in `audioCalls`, with the time it was made; of the
       match event batches, only the ones carrying an emote or a taunt, which is how a rival's emote
       reaches the module when the transport sonifies it as a match event. */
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
        /* Houses (fixture-house.js) are switched on only for a page that names a House scenario --
           `?house=`, `?age=` or `?week=` -- and every other suite keeps them off, exactly as the
           server keeps them with Rivals:HousesEnabled off (see the House routes in the fetch below). */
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
        /* Animated emotes, only for a page that asks (see installEmoteFixture). */
        const emoteFixture = fixtureSearch.has("emotes") ? installEmoteFixture({ pack, translations }) : null;
        fixture.emotes = emoteFixture;

        // Every content value this fixture serves is read out of the generated pack, so the
        // emulated server cannot disagree with the pack the production client admits.
        // Admission therefore proves only that the pack still exposes the shapes those
        // projections are read from.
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
        // Noncompetitive authored sessions stage only their exact player+bot union, exactly
        // as RivalsV2MatchAssetBundleIdentity.RequiredCardArtIds derives it -- for whichever
        // authored session the scenario actually runs, the coached lesson or a drill.
        const scenarioDecks = activeDrillScenario
            ? { starter: scenarioLesson.starter_deck, bot: scenarioLesson.bot_deck }
            : { starter: tutorialLesson.starter_deck, bot: tutorialLesson.bot_deck };
        const tutorialRequiredCardArtIds = [...new Set([
            ...scenarioDecks.starter,
            ...scenarioDecks.bot
        ])].sort((left, right) => left - right);
        // The onboarding chain the emulated server advances, composed exactly as
        // RivalsOnboardingService.StepIds is: the two manually completed steps ahead of the
        // pack's own lesson steps. Drills are excluded -- they never advance stored state --
        // but they are still lesson steps, so only their own match may clear them.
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
        /**
         * The onboarding projection for a set of cleared steps, mirroring what
         * BuildOnboardingState reports: the next step is the first one not yet cleared, and
         * the whole chain being cleared is what `completed` means. `drills` rides along only
         * when the scenario asked for it, so every existing suite keeps today's DTO shape.
         */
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
        /* The production preloader resolves by PATH as well as by id, and the raster icon wiring
           in rivals.js asks it that way -- an asset the manifest does not enumerate answers with
           an empty string and the client keeps its stroke glyph, with no request made. A stub
           missing this method answered undefined for everything, which looks identical to
           "no art shipped yet" and would hide a regression in that wiring completely. */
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
        /* The idle art pass, as far as rivals.js is concerned (2026-10-07): what it plans on a Home commit, when it asks
           for the pass, and when it holds it for a match. The pass itself is rivals-preload.js and has suites of its
           own; this stub runs none, and only keeps what the app told it, in the order it was told (figures: the park
           board's lobby walk, 2026-11-25, which a suite may run itself with a turn of its own). */
        fixture.idlePrefetch = { calls: [], arenaIds: [], pictures: null, figures: null, deck: null, held: false };
        /* Every locale the welcome page's language sheet asked the launch dictionary of (2026-10-24: one file per
           locale, and a launch loads its own). Answered as rivals-preload.js answers it: true once the page holds the
           locale, the file loaded by a script element when it does not, false for a file that did not arrive. */
        fixture.launchLocaleAsks = [];
        /* Every route module rivals.js asked for (startup cut 1a, 2026-10-24), by path. Answered as rivals-preload.js
           answers it, the content address aside: the module's file by a script element, true once it has run and
           says the generation rivals.js names, a rejection otherwise. */
        fixture.routeModuleAsks = [];
        const launchLocaleHeld = locale => Boolean(window.HypeRivalsLaunchI18n?.locales?.[locale]);
        /* The platform's own language (rivals-preload.js platformLocale, 2026-10-31), named by the page's
           `?platform_locale=`: the stub reads no navigator, so a suite's browser locale never raises the
           Traditional Chinese offer (rivals.js openLocaleOffer) in a suite that is not about it. Null by default. */
        const requestedPlatformLocale = String(fixtureSearch.get("platform_locale") || "");
        fixture.platformLocale = /^[a-z]{2}(?:-Hant)?$/.test(requestedPlatformLocale) ? requestedPlatformLocale : null;
        /* A page that is leaving, as rivals-preload.js tells one (its LEAVE_HOLD_MS, pageLeaving and whileStaying,
           2026-11-03, flaky register §159): from beforeunload (or a pagehide with none before it) until the page comes
           back out of the back-forward cache, or until no pagehide has followed within fifteen seconds. A route module's
           element the departure cut is loaded again once the page stays, and nothing is asked while it is leaving, so
           rivals.js never hears of a module a reload cut and never asks the origin about one (routeModuleFailure):
           WebKit refuses every fetch a leaving page starts, with a console error line of its own. */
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
            /* The stylesheet's rescue (rivals-preload.js, THE STYLESHEET RESCUED BEFORE THE GAME NEEDS IT, 2026-12-08):
               what a suite planted from its first moment as window.__fixtureStylesheetRescue (read each time), else none. */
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
                    /* An element that failed is refused as the preloader's loadScript refuses it: a RivalsLaunchAssetError
                       naming the file, with the exact address that failed and no cause and no status, which rivals.js
                       asks the origin about (routeModuleFailure). */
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
                /* (what the pass waits for after its first arena: your deck's acts, YOUR DECK FIRST, 2026-12-11) */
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
                    /* (the idle pass's state, only where a case says it: idlePrefetch.state, as the preloader's
                       "none" | "running" | "held" | "done"; THE PAGES READ AHEAD waits for "done") */
                    ...(typeof fixture.idlePrefetch.state === "string" ? { deferredPrefetch: fixture.idlePrefetch.state } : {})
                };
            },
            /* A dynamic bundle (match_cards, match_arena, home_arena) is answered with what it was asked for, as the
               preloader resolves one. `scenario=held_match_assets` holds a match's own art admission -- the arena its
               assignment asks for (an asset set of the arena's pictures since 2026-10-17 evening) -- until the case
               lets it go. */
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
                /* The House routes admit route_house, as rivals-preload.js ensureRouteAssets does: a
                   harness that never admitted it could not tell a House surface drawn OUTSIDE those
                   routes (the Join a House sheet over Home) from one that admitted its own art. */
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
        /* The rungs of the Collection Road, once, because two payloads carry them: the road itself
           and the ladder on the boot payload, which is what Home draws its level bar on before the
           road has been read. Mirrors the authored pack, as the road below always has. */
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
                // D-150: the permanent ladder's cap, which the arena card names above it.
                seasonal_trophy_start: 14000,
                collection_level: rookieGraduateAccount ? 8 : 203,
                collection_level_rank: 42,
                /* The server always names the Arena (the one the best Trophies reached). The standing
                   player leaves it out, so every suite that moves `trophies` still moves the arena
                   with it; the graduate states the first one, as a new account's payload does. */
                ...(rookieGraduateAccount ? { arena_id: 1 } : {}),
                /* RivalsBootstrapPlayer.RankedMatchesFinished (the rookie window, onboarding rethink 2026-10-14):
                   the finished ranked matches the server counts. Left out unless a page names it with
                   `?ranked_finished=<n>`, so every other suite boots an account the client keeps out of the
                   window, which is what a payload without the count means. */
                ...(rankedFinishedParam !== null ? { ranked_matches_finished: Number(rankedFinishedParam) } : {})
            },
            /* Only the ladder: the server builds this summary from the same authored road, and the
               client reads nothing else out of it. */
            collection_summary: {
                collection_level: rookieGraduateAccount ? 8 : 203,
                collection_road_milestone_levels: collectionRoadAuthored.map(row => row.level)
            },
            inbox_unread_count: 0,
            /* Delivered once, at boot: a template plus the two numbers needed to build a path.
               It is never a list of avatars -- 10,000 files ship, which is what
               RivalsAvatarCatalog.ShippedCatalogSize serves and what this mirrors. The number is
               informational either way: avatarSrc shards an id and validates it against nothing,
               so a fixture that understated it was only ever a stale note, never a limit. */
            avatar_catalog: {
                url_template: "/img/rivals/avatars/{shard}/av-{id}.webp",
                catalog_size: 10000,
                shard_count: 100,
                immutable: true
            },
            config_manifest: manifest,
            /* Two real artworks with their real digests, so the client's splash URL guard --
               which demands an exact same-origin, content-addressed path before it will let a
               stored value reach a CSS url() -- is exercised rather than bypassed. The rotation
               itself is the server's; the fixture only has to be shaped like one. */
            splash: {
                today: { id: "001-rocket-crownline", art: "/img/rivals/splash/001-rocket-crownline.webp?v=5d349e397b255c3dd8c87301b6d590ef9a1520631ec137895071eb38867ada1d", lqip: "/img/rivals/splash/001-rocket-crownline_lqip.webp?v=8bcec32529c278959f864c09a8adde609f21d8c2f6febb6cccc554c7e5185c36" },
                tomorrow: { id: "002-mailman-moonbridge", art: "/img/rivals/splash/002-mailman-moonbridge.webp?v=869659961ad50ea06e45eefec3bed542c96f02e0d425fd61e320cbd7657ed15a", lqip: "/img/rivals/splash/002-mailman-moonbridge_lqip.webp?v=211298903504688034ba2ac5417d4591b66d3e73c14810907c421ab2d2a068b2" },
                rotates_at: Date.UTC(2026, 7, 32)
            },
            ...(offersParam ? { offers: {
                on: true, products: true, personal: true,
                personal_switch: { on: true, locked: false },
                families: { for_you: true, coins_short: true, encore_ladder: true },
                poster: offerPosterParam ? { moment: offerPosterParam, offer_key: null, marker: null, season_days_left: null, arena_id: null } : null, coins_per_gem: 15, gem_pack: { gems: 550, cents: 499 }
            } } : {})
        };
        fixture.bootstrap = bootstrap;
        const inventory = {
            wallet: { coins: 12500, gems: 350, wild_cards: { common: 10, rare: 5, epic: 2, legendary: 1 } },
            /* cards_arena=5: a player who has reached Arena 5, the cards of the later ones are still to come */
            cards: pack.cards.map(card => Number(fixtureSearch.get("cards_arena")) > 0 && card.arena > Number(fixtureSearch.get("cards_arena")) ? { card_id: card.spec_number, unlocked: false, level: 0, copies: 0 } : ({
                card_id: card.spec_number,
                unlocked: true,
                level: 9,
                copies: 20,
                next_upgrade: { required_copies: 40, coin_cost: 1000, gem_cost_for_missing_copies: 60 }
            })),
            /* One deck in slot 1, the shape a new player has: the real server numbers its deck slots
               1..max_loadouts and marks exactly one row active, with the summary naming the same
               slot. The multi-deck suites add rows here by reference. */
            loadouts: [{ loadout_id: 1, active: true, version: 1, card_ids: deck }],
            summary: { active_loadout_id: 1, starter_loadout_id: 1, max_loadouts: 7 },
            /* RivalsInventoryData.EmotesOwned: the owned animated emotes, by reference so a case can
               grant one and have the next read carry it. Only an emote page names any. */
            ...(emoteFixture ? { emotes_owned: emoteFixture.owned } : {}),
            ...(emoteFixture?.order ? { emote_order: emoteFixture.order } : {})
        };
        /* RivalsInventoryData.EmoteOrder as the server sends it: the EFFECTIVE order (every owned id once, the
           saved ones first; docs/specs/2026-10-06-hype-rivals-emotes-tab-build.md section 1), worked out on
           every read from the saved order and the owned list as they stand, so a grant or a save is in the next
           answer. It replaces the raw saved order the line above hands over, which the client reads the same
           way. */
        if (emoteFixture) Object.defineProperty(inventory, "emote_order", { enumerable: true, get: () => emoteFixture.effectiveOrder() });
        /* RivalsInventoryData.AvatarsOwned (owner, 2026-11-07: the Avatars and Collect dots): the owned faces, ascending,
           worked out on every read from the one mutable Avatars collection the avatars read and the equip answer serve, so
           a face a case or a reward grants there is in the next answer. `?avatars_owned=absent` stages a server that
           predates the member, which the client reads as unknown. */
        if (fixtureSearch.get("avatars_owned") !== "absent") {
            Object.defineProperty(inventory, "avatars_owned", {
                enumerable: true,
                get: () => [...new Set((fixture.avatars?.owned_avatars || []).map(row => Number(row.avatar_id)))].sort((a, b) => a - b)
            });
        }
        /* The strip and the streak have to agree: three wins newest-first is what a current
           streak of 3 means, and a fixture that showed six marks contradicting the number beside
           them would let the profile card ship saying two different things at once. */
        const profile = {
            best_trophies: 1600, matches: 120, wins: 68, current_win_streak: 3,
            recent_results: ["win", "win", "win", "loss", "win", "draw"]
        };
        /* Both are handed to suites by reference so a route can flip a state the fixture cannot
           hold two of at once -- an account with no published Collection rank, or one whose
           aggregate predates the record column -- and put it back. The route handlers read these
           objects live, so a mutation lands on the next request without a reload. */
        fixture.profile = profile;
        fixture.bootstrapPlayer = bootstrap.player;
        /* The account the emulated session holds is the account the boot payload names. */
        if (accountScenario) {
            const accountState = readAccountFixture();
            const standingId = accountState.session?.player_id;
            if (standingId && accountState.players[standingId]) {
                bootstrap.player.player_id = String(standingId);
                bootstrap.player.auth_provider = accountState.players[standingId].provider;
            }
        }
        /* A House scenario adds the House blocks to the boot payload (houses_enabled, house, chat,
           age) and takes the server clock this harness answers with. */
        window.__houseFixture?.install({ bootstrap, serverNowMs: fixtureServerNowMs });
        fixture.house = window.__houseFixture || null;
        /* The board a match draws, as the boot payload says it (`match_board`): the park board, the only match board since
           D-217 (2026-12-03); the client reads none of it, a client cached from before D-217 does. */
        bootstrap.match_board = "park";
        /* A player of the ride match (`?rides=1`, 2026-12-26): the boot payload says so, and nobody else's says anything. */
        if (new URLSearchParams(location.search).get("rides") === "1") bootstrap.match_rules = "rides";
        /* ...and which cards it is played with, here and in every ride match's summary: those that have jobs (2026-12-28), or
           the ones from before (`&ride_cards=1`, as with the server's emergency switch), of which nothing is said */
        if (new URLSearchParams(location.search).get("rides") === "1" && new URLSearchParams(location.search).get("ride_cards") !== "1") bootstrap.ride_cards = fixture.rideCards = 2;
        /* (`&welcome_friend=rides|hype`: a friend's invitation came behind the welcome page, and the account has the friend's match) */
        if (new URLSearchParams(location.search).has("welcome_friend")) { if (new URLSearchParams(location.search).get("welcome_friend") === "rides") bootstrap.match_rules = "rides"; else delete bootstrap.match_rules; }
        /* ...and the match they come back to is one, from its first summary on (`&match_rules=rides`) */
        if (new URLSearchParams(location.search).get("match_rules") === "rides") fixture.matchRules = "rides";
        /* Their words, as RivalsRidesTextsController serves them: the boot payload names the pack by its hash. A page that
           brings its own (rides-meta-page.mjs, with the texts still on their way) is answered with those. */
        const ridesTextsBytes = bootstrap.match_rules === "rides" && !window.__ridesWords ? await nativeFetch("/harness/rides-texts.v1.json").then(response => response.arrayBuffer()) : null;
        const ridesTexts = bootstrap.match_rules !== "rides" ? null : window.__ridesWords || { hash: await sha256Hex(ridesTextsBytes), locales: JSON.parse(new TextDecoder("utf-8").decode(ridesTextsBytes)).locales };
        if (ridesTexts) bootstrap.rides_texts = ridesTexts.hash;
        fixture.ridesTexts = ridesTexts;
        /* The match renderer's switch (match renderer wave, 2026-12-11), as the server sends it: `?match_renderer=gpu` a
           test account's ({surface:"gpu", why:"test"}), `kill` the kill switch's, `control` an account outside a share
           (the split's control half), `off` the default's; without it the payload carries none, as a server from before
           the switch sends. */
        {
            /* ...or, without one, the switch the harness server was started with (RIVALS_MATCH_RENDERER, harness-server.mjs) */
            const matchRenderer = new URLSearchParams(location.search).get("match_renderer") ?? globalThis.__fixtureMatchRenderer ?? null;
            /* (`celebrate`: the knockout's and the win confetti's switch, on with the GPU Surface as the server ships it,
               RivalsMatchRenderer.Celebrations; `?celebrate=0` sends it off as the server does with Celebrations false, and
               a lab or the parity harness turns them off with globalThis.__PARK_CELEBRATE__ = false) */
            const celebrate = new URLSearchParams(location.search).get("celebrate") === "0" ? "" : "1";
            /* (`fps`: the most frames a second the GPU Surface's board is drawn at, as the server sends its FrameCap,
               RivalsMatchRenderer.FrameCap: empty, the screen's own rate, as it ships; `?fps=60` the cap as it was) */
            const fps = new URLSearchParams(location.search).get("fps") ?? "";
            if (matchRenderer === "gpu") bootstrap.match_renderer = { surface: "gpu", why: "test", webgpu: "", canvas: "", celebrate, fps };
            else if (matchRenderer === "kill") bootstrap.match_renderer = { surface: "canvas", why: "kill", webgpu: "", canvas: "" };
            else if (matchRenderer === "control") bootstrap.match_renderer = { surface: "canvas", why: "share", webgpu: "", canvas: "" };
            else if (matchRenderer === "off") bootstrap.match_renderer = { surface: "canvas", why: "off", webgpu: "", canvas: "" };
            /* (`ahead`: today's canvases for an account whose lobby reads the GPU pages ahead, the server's PagesAhead) */
            else if (matchRenderer === "ahead") bootstrap.match_renderer = { surface: "canvas", why: "off", webgpu: "", canvas: "", scale: "", lighter: "", ahead: "1" };
            /* (`trials`: the changes tried on a part of the matches, as the server sends RivalsMatchRenderer.Trials) */
            const trials = new URLSearchParams(location.search).get("trials");
            if (trials) bootstrap.match_renderer = { surface: "canvas", why: "off", webgpu: "", canvas: "", ...(bootstrap.match_renderer || {}), trials };
        }
        const inbox = { messages: [], unread_count: 0 };
        /* By reference, like the two above: a suite seeds messages here and the next inbox read
           answers with them. */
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
        /* Two views of the same record, and the difference matters. `notificationSettings` is the
           live server row: a settings POST assigns into it. `notificationSettingsServed` is what
           the boot GET reported, frozen before any write can fold back into it, so a suite proving
           the timezone write echoed the stored fields rather than recomputing them has something
           to compare against that the write itself did not touch. */
        fixture.notificationSettings = notifications;
        fixture.notificationSettingsServed = { ...notifications };
        const activeTutorialScenario = fixture.scenario === "active_tutorial" || fixture.scenario === "active_tutorial_completed";
        const keywordUnlockScenario = fixture.scenario === "keyword_unlock";
        const tutorialScenario = fixture.scenario === "queued_tutorial"
            || activeTutorialScenario
            || activeDrillScenario;
        const tutorialMatchScenario = tutorialScenario || Boolean(fixture.queueConflictKey);
        const tutorialCompleted = fixture.scenario === "active_tutorial_completed";
        // `active_tutorial_completed` means the learner just cleared the LAST lesson, so it
        // must report the whole ladder cleared. Reporting a single in-progress step made the
        // Curtain Call unreachable and only happened to work while the final lesson used a
        // finish_match completion.
        const clearedLadder = pack.tutorials.map(entry => ({
            step_id: entry.step_id,
            current: false,
            completed: true
        }));
        const onboarding = keywordUnlockScenario
            ? { completed: true, next_step: null, steps: [], pending_keyword_unlock: { ...pack.keyword_unlocks[0] } }
            // `first_run` is the account that has never played: nothing cleared, no match
            // anywhere, the carousel owed. `active_drill` is its opposite -- the whole chain
            // behind it, a live drill in front of it, and the drills unlocked.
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
                /* The prize ladder the server resolves for THIS tournament, best band first, with
                   every band's max rank already resolved against the paid cutoff. Without it the
                   screen holds only the gem figure on the rows it happens to have been sent, which
                   is how a panel with 1,839 rivals could not name the smallest prize, the rank that
                   reaches it, or anything between -- and drew a full progress bar at zero. */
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
        /* By reference, like the profile above: a case that needs the League to end at a chosen
           server instant writes `tournament.end_utc` here, and the next tournament read answers it. */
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
        /* Unclaimed prizes on the two roads Home is told a COUNT of rather than handed. Default
           zero so every suite that does not care about the badge keeps rendering a Home without
           one; the economy scenario below turns it on. */
        fixture.roadClaims = { trophy_road: 0, collection_road: 0 };

        /* ---------------------------------------------------------------- BRING A RIVAL
         *
         * Three Rivals in three different states, a ladder with exactly one claimable stop, and
         * an account that may still name who brought it, because those are the three shapes the
         * invites screen has to draw at once and none of them is reachable from a screenshot of
         * the other two. `attach` is a bare boolean and carries no deadline beside it: owner
         * ruling 2026-09-06 took the clock out of the program entirely, so `closes_utc` and
         * `attach_window_days` left the wire and the authored rules with it, and a fixture that
         * still answered either would be handing the client a member the server cannot send.
         * Every OTHER instant here is EPOCH MILLISECONDS: Program.cs registers
         * DateTimeEpochMillisecondsConverter on the one MVC serializer, so a fixture that
         * answered an ISO string would be testing a wire that has never existed.
         *
         * `enabled: true` because that is what the checked-in appsettings.json carries. The
         * kill-switch case is the absence of this block, and a suite proves the dark client by
         * deleting it from the live object rather than by booting a second fixture. */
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
        /* What rides the bootstrap, and it is deliberately NOT the whole projection: the screen
           reads the rest on its own endpoint, and Home may act on nothing it was not handed. */
        bootstrap.referral = {
            enabled: true,
            state: "none",
            from_display_name: "",
            from_avatar_id: null,
            ladder_claimable: 1
        };

        /* ---------------------------------------------------------------- CASTING CALL
         *
         * One pair page, mirroring RivalsController.FriendlyPair: the two of them, the presence
         * lease, the meetings they have played, and the one request they may have open -- which
         * for a Casting Call carries the shared board. Nothing here was reachable before: the
         * route answered the fall-through `{}`, `RivalsAPI.getFriendlyPair` adapted that into a
         * pair with a null request, and `SCREENS.draft` rendered a board of zero tiles. A screen
         * a suite cannot put on screen is a screen no suite is testing, which is exactly how
         * owner report 15 -- the draft overflowing its own frame at 2:3 -- reached players with
         * every gate in this directory green.
         *
         * THE PAIR IS THE AUTHORITY, AND THE WIRE IS A PROJECTION OF IT.
         *
         * This object used to be the projection itself, written from one seat with `i_played` and
         * `they_played` hard-coded true, so there was exactly one viewer and nothing it did could
         * be observed by anybody else. The row below is what the SERVER stores instead -- two seats,
         * one acceptance bit, one board, one pick list, one lease per player -- and every read is
         * derived from it for the seat that asked (`friendlyPairProjection`), the way
         * BuildFriendlyRequest and BuildFriendlyDraft derive theirs from the row. That is what lets
         * two browser contexts hold the same request and see the opposite of each other.
         *
         * The viewer holds the SENDER seat by default. The sender picks first, so the sender is
         * on turn at the opening step and at every even step of the snake, and a board on the
         * other seat's turn draws every tile as a plain div rather than a button -- which would
         * leave a control sweep over #screen counting nothing at all.
         *
         * The deadline is recomputed on every read. A fixed one expires ten seconds into any
         * suite that looks at this screen and turns the client's own poll on (see
         * friendlyDraftShouldPoll), which is a race rather than a test; setting
         * `deadlineUtc` to a number pins it instead, which is what a suite driving the countdown
         * wants. Every instant here is EPOCH MILLISECONDS, like the rest of this wire.
         */
        fixture.friendly = {
            /* Which seat a viewer with no `?friendly_viewer=` holds. Every suite that shipped
               before 2026-09-07 reads the sender's, which is what this keeps answering. */
            viewerIsSender: true,
            /* The two seats, by public tag. The sender is the viewer row and the receiver is the
               rival row, which is what `viewerIsSender: true` has always meant here. */
            senderTag: "bumperbaro606",
            receiverTag: "brightowl117",
            /* The acceptance, and the ONE bit both `i_played` and `they_played` are derived from:
               sending IS the sender's first tap, so the sender has always played and the only open
               question about a request is whether the RECEIVER has tapped. It is true here so the
               request this fixture has always served is byte for byte the one it served before. */
            receiverPlayed: true,
            requestId: "7301",
            state: "accepted",
            mode: "casting_call",
            /* OPEN is a persisted deadline, and it is what routes the client to the board at all:
               an accepted Casting Call whose partner is away has a board and no clock, and
               friendlyBoardIsOpen keeps that player on the pair page. */
            open: true,
            board: [...FRIENDLY_DRAFT_BOARD],
            /* Seven picks in, so the eighth belongs to the sender and two of them run together.
               Spread across the board rather than taken off its front, so the ticks land in
               different rows and a taken tile is measured beside an untaken one. */
            picks: FRIENDLY_DRAFT_BOARD.filter((_, index) => index % 5 === 0).slice(0, 7),
            deadlineUtc: null,
            deadlineOffsetMs: 9_000,
            createdOffsetMs: -4 * 3_600_000,
            expiresOffsetMs: 44 * 3_600_000,
            matchId: null,
            /* Has the match this request named ENDED? The row it belongs to stays `live` either
               way -- a request's lifecycle ends when the match is made, and settlement writes only
               the meeting -- so this is the bit the server answers by asking the MATCH, and the
               shape this fixture could not previously represent at all. `live` with a meeting for
               its own match_id was unreachable here, which is exactly why every suite passed while
               a finished Casting Call drew Starting..., a PLAY button and a Cancel link forever. */
            matchSettled: false,
            /* Which seat cancelled, so the two sides can be told apart in copy. Null unless the
               request was cancelled, exactly like the `cancelled_by_me` it feeds. */
            cancelledByTag: null,
            /* Why the match a completed draft is owed cannot be admitted right now, as the message
               key StartMatchAsync refuses with (rivals.friendly.busy), or null when it can be. With
               it set, a draft that completes keeps its sixteen picks, starts no match and says why;
               Play refuses with it too, until a suite clears it. */
            startRefusal: null,
            /* Beside a rivals.friendly.busy refusal: "rival" when it is the other player who is in a match. */
            startRefusalReason: null,
            /* The wire the server sent before the 2026-09-11 audit fix, for proving the CLIENT on its
               own: OPEN read off the persisted deadline alone, so a cancelled or expired request
               reported its board open. The fixed server never sends this. */
            legacyTerminalOpen: false,
            /* A Triple Draft: the append-only pick log (see tripleDraftSlots) and the seed its offers
               are dealt from. The seed is the request's own, so a replacement request is dealt new
               cards. The round clock is the Casting Call one: a PINNED `deadlineUtc` runs out and the
               read that sees it writes the clock picks; unpinned, it rolls this far ahead of every
               read -- a stable board for a suite that is only looking at it. */
            tdPicks: [],
            tdSeed: 7301,
            tdDeadlineOffsetMs: 12_000,
            /* A Pick and Pass keeps its slots in the same log and deals from the same seed (see
               pickAndPassSlots); its one clock, unpinned, rolls this far ahead of every read. */
            ppDeadlineOffsetMs: 20_000,
            /* Does the tap that opens a board PIN its clock as the server writes it -- the first turn
               held, FRIENDLY_DRAFT_OPENING_ALLOWANCE_MS more than a whole window away (owner report
               2026-10-21)? Off, the opening keeps the rolling clock every suite before it was written
               against; the suite about the held opening turns it on. */
            heldOpening: false,
            /* With the held opening on, the server waits for BOTH seats before any clock runs (owner
               report 2026-11-05): the instant the tap opened the board, the instant each seat showed
               up for it (its tap, or its board saying it is on screen) by tag, and the tags the server
               told it had put a board back because they never came. See friendlyOpeningAnchor. */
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
            /* The viewer's own row on this wire is the RivalsProfile projection, whose public tag
               is a real pattern-shaped id -- bootstrap.player.public_tag is the older display
               spelling and would be refused by friendlyTag at every door into the feature. The
               name, face and numbers are still the ones the rest of the app draws for this
               player, so the draft names whoever Home does. */
            viewer: {
                public_tag: "bumperbaro606",
                display_name: bootstrap.player.display_name,
                avatar_id: bootstrap.player.avatar_id,
                trophies: bootstrap.player.trophies,
                collection_level: bootstrap.player.collection_level,
                arena_id: 5
            },
            /* The seed both leases start from, and the answer for any tag that is not one of the
               two seats. `presenceByTag` is the authority: a lease belongs to the PLAYER holding
               it, and what a viewer is told is the lease of the OTHER seat -- so two contexts each
               renewing their own is what makes one of them able to see the other arrive. */
            presence: { here: true, in_game: true, last_seen_utc: fixtureServerUtc(-15_000) },
            presenceByTag: {
                bumperbaro606: { here: true, in_game: true, last_seen_utc: fixtureServerUtc(-15_000) },
                brightowl117: { here: true, in_game: true, last_seen_utc: fixtureServerUtc(-15_000) }
            },
            /* Ovations are bounded by the STAGE COUNT rather than by the two that win, so a match
               is 0-0, 1-0, 1-1, 2-0, 2-1 or 3-0 and nothing else -- a stage closes exactly once,
               so the two tallies can never sum past three. 3-0 is the SWEEP: every stage crossing
               the crowd number inside one resolution tick is awarded before the win is read, so a
               match whose last stages close together settles at three. It is first here because
               it is also the row the rivals list draws as `last_meeting`, and because a client
               that clamps at two turns it into a 2-0 that names a match nobody played. Then one
               of each of the three outcomes. */
            meetings: [
                { match_id: "friendly-9104", outcome: "win", self_ovations: 3, rival_ovations: 0, mode: "casting_call", duration_ms: 132_000, played_utc: fixtureServerUtc(-1 * 86_400_000) },
                { match_id: "friendly-9101", outcome: "win", self_ovations: 2, rival_ovations: 1, mode: "casting_call", duration_ms: 168_000, played_utc: fixtureServerUtc(-2 * 86_400_000) },
                { match_id: "friendly-9102", outcome: "loss", self_ovations: 0, rival_ovations: 2, mode: "own_deck", duration_ms: 141_000, played_utc: fixtureServerUtc(-5 * 86_400_000) },
                { match_id: "friendly-9103", outcome: "draw", self_ovations: 1, rival_ovations: 1, mode: "casting_call", duration_ms: 180_000, played_utc: fixtureServerUtc(-9 * 86_400_000) }
            ],
            blocked: false,
            rankTitleKey: "rivals.leaderboard.rank_title.042"
        };

        /* ---- ONE ROW, TWO BROWSER CONTEXTS ----------------------------------------------------
         *
         * Two viewers is two PAGES, and a page cannot see another page's `window.__harness`. So the
         * mutable half of the row travels through an optional store the harness installs before the
         * document runs: `window.__harnessFriendlyPairStore(op, value)`, read at the start of every
         * friendly request and written back at the end of every one that mutates.
         *
         * With no store installed -- which is every suite that shipped before this one -- the row in
         * this page IS the authority and not one extra byte moves. That is deliberate: a fixture
         * that only works when a suite remembers to wire something up is a fixture that fails open.
         *
         * Only what a request can CHANGE travels. The two player profiles, the board seed and the
         * rank title are the same in both pages by construction, and shipping them would let one
         * page's cosmetic edit overwrite the other's. */
        const friendlyMutableKeys = Object.freeze([
            "requestId", "state", "mode", "senderTag", "receiverTag", "receiverPlayed", "open",
            "picks", "deadlineUtc", "matchId", "matchSettled", "cancelledByTag", "presenceByTag",
            "meetings", "blocked", "createdOffsetMs", "expiresOffsetMs", "startRefusal", "startRefusalReason",
            "legacyTerminalOpen", "tdPicks", "tdSeed", "heldOpening", "openingAnchorUtc", "shownUp", "withdrawnFor"
        ]);
        /* The snake, published so a suite driving both seats can say whose turn each of the sixteen
           steps is without restating a table that would then have to be kept in step with two
           other copies of it. */
        fixture.friendlyPickIsSenders = FRIENDLY_PICK_IS_SENDERS;
        /* The Triple Draft deal, published for the same reason: a suite asks what a seat (0 the
           sender, 1 the receiver) is dealt in a round (0-based), and which card the clock would take
           for it, rather than restating a rule this file owns. */
        fixture.tripleDraftOffer = (seat, round) => tripleDraftOffer(fixture.friendly.tdSeed, seat, round);
        fixture.tripleDraftAutoPick = (seat, round) => tripleDraftAutoPick(fixture.friendly.tdSeed, seat, round);
        fixture.tripleDraftSlots = log => tripleDraftSlots(log === undefined ? fixture.friendly.tdPicks : log);
        /* A Triple Draft row in a named state, as a patch for friendlyPublish or Object.assign.
           `round` is the 1-based round now running; every round before it was chosen by both seats.
           `senderPicked` / `receiverPicked` say who has already chosen in it; `complete` writes all
           sixteen slots. Each seat takes a different card of its three, so the staged decks are
           plainly not the first card of every offer. */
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
        /* The Pick and Pass deal and clock, published for the same reason: a suite asks for a seat's
           pair in a round (0-based), the card the clock would keep for it, the slots a log rebuilds to,
           and the two decks a complete draft plays. */
        fixture.pickAndPassPairs = () => pickAndPassPairs(fixture.friendly.tdSeed);
        fixture.pickAndPassPair = (seat, round) => pickAndPassPair(fixture.friendly.tdSeed, seat, round);
        fixture.pickAndPassAutoPick = (seat, round) => pickAndPassAutoPick(fixture.friendly.tdSeed, seat, round);
        fixture.pickAndPassSlots = log => pickAndPassSlots(log === undefined ? fixture.friendly.tdPicks : log);
        fixture.pickAndPassDecks = log => pickAndPassDecks(fixture.friendly.tdSeed,
            pickAndPassSlots(log === undefined ? fixture.friendly.tdPicks : log));
        /* A Pick and Pass row as a patch, with `sender` / `receiver` cards already kept (0..4 each);
           the sender keeps the second card of each pair and the receiver the first, so the staged decks
           are plainly not one rule. */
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
        /* Persistent id allocators, so a second request or a second match after a cancel cannot be
           confused with the first one -- the client keys its own state on the request id. */
        fixture.friendlyNextRequestId = 7302;
        fixture.friendlyNextMatchId = 8401;
        /* RivalsFriendlyCancelLimiter, one list per ORDERED pair `actor>other`: the last
           FRIENDLY_CANCEL_COOLDOWN_CANCELS player cancels as {requestId, at}, oldest first. It stays in
           this page rather than on the shared row, because a cancel is recorded by the page whose
           player made it and only that same player creating a request ever reads it -- the server
           keeps it in process memory for the same reason it may. */
        fixture.friendlyCancels = {};
        const friendlyCancelKey = (actorTag, otherTag) => `${actorTag}>${otherTag}`;
        /* The limiter's clock is the harness SERVER clock, the one every `server_time_utc` and `_utc` field
           on this wire is read from, so the hold the pair page is told about ends on the clock the client
           measures it against. */
        const friendlyCooldownNowMs = () => fixtureServerUtc();
        /* RivalsFriendlyCancelLimiter.HoldEndsUtc, the rule in one place here as it is there: the last
           FRIENDLY_CANCEL_COOLDOWN_CANCELS kept cancels -- plus one more at `cancelAtMs` when the question is
           what a cancel right now would do -- hold the actor off a new request when no more than a window
           separates the oldest from the newest, until a window after the newest. */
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
        /* The kept cancels of one ordered pair, as the store holds them at `nowMs`: a slot is forgotten
           once its newest cancel is MORE than a window old. */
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
        /* RivalsFriendlyCancelLimiter.Standing as the pair read and the cancel answer carry it (D-138): the
           ACTOR's own hold and whether a cancel right now would start or restart it, never the other
           direction of the pair. `friendlyWithholdStanding` answers the pair read as a read taken before a
           hold began somewhere else -- another device -- would: no hold, and no warning. The cancel answer
           is never stale, because the cancel it answers is the one it counted. */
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
        /* THE LIMITER CLOCK, CONTROLLED. Every cancel this page has kept moves `ms` into the past, which is
           exactly what `ms` of time passing does to the store -- and, unlike moving the clock itself, it
           leaves the wire clock the client keeps untouched, so a suite can make an hour-long hold end a few
           seconds from now and watch the page answer it without waiting the hour. */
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
        /* The row as this page last READ it, so a commit can send only what THIS request changed.
           A commit used to write the whole row back, and every store call is an async round trip
           out of the page: the receiver's presence beat -- every 250 ms in the two-seat suite --
           read the row, the sender created a challenge and committed it, and the beat then wrote
           its stale copy back over the challenge. The sender's pair page redrew its Challenge
           button, and the send waited 15 s for a request the shared row no longer held. Only a
           release gate's load made the window wide enough to hit, which is how it surfaced. */
        let friendlyLoadedRow = null;
        /* ONE friendly request at a time on this page, from its read of the shared row to the answer
           it projects. A page keeps one in-memory copy of the row and one baseline for the commit,
           and every store call is an async round trip out of the page -- so a board poll whose read
           was issued while a Challenge was being created landed after the create had already
           written its new request into that copy and before the create answered. The poll put the
           request it had read back into the copy, and the create answered with the request it had
           just replaced: the receiver was handed id 7820 for its brand-new 7821 (the 2026-09-13
           release gate, MULTI-002 immediate replacement, under the owner-ui lane's six jobs). Across
           pages the merge store keeps two seats from erasing each other; within a page this queue
           keeps every answer describing the row its own request read and wrote. A held answer waits
           OUTSIDE the queue (friendlyAnswerWithHold), so the page keeps polling while it is in the
           air. */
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
                    /* A lease belongs to ONE seat, so only the seats this request renewed travel --
                       two seats beating at once must not erase each other either. */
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
                    /* A draft only ever GROWS by the picks a request adds, so those are what travel;
                       a whole list computed on a stale read would erase the other seat's pick. A
                       list that did not simply grow -- a new request resetting it -- is set whole. */
                    appendPicks = current[key].slice(before.length);
                    continue;
                }
                /* The Triple Draft log grows the same way, and two seats DO write one round at once:
                   each travels as the entries it added, never as a whole log read before the other
                   seat's pick landed. */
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
            /* A store that does not know how to merge answers anything but "merged", and gets the
               whole row exactly as before rather than a change it would silently drop. */
            if (await store("merge", JSON.stringify({ set, presence, appendPicks, appendTdPicks })) !== "merged") {
                await store("write", friendlyRowSnapshot());
            }
        }
        /* Publish this page's row as the shared one, replacing whatever is there. A suite that has
           staged a scenario in one context calls this before either context asks for a friendly
           route, so the seed is the staged row and not whichever page happened to load first. The
           staged keys are applied inside the exclusive section, never beside a request in flight. */
        fixture.friendlyPublish = staged => friendlyExclusive(async () => {
            if (staged) Object.assign(fixture.friendly, staged);
            await friendlyReplaceRow();
        });
        /* Change a few keys of the SHARED row the way a request does -- read it, change it, commit
           only what changed -- so a suite moving one thing mid-scenario (a clock, a refusal) cannot
           write a stale copy of everything else back over what the other page just did. */
        fixture.friendlyAmend = patch => friendlyExclusive(async () => {
            await friendlyLoadRow();
            Object.assign(fixture.friendly, patch);
            await friendlyCommitRow();
        });
        /* Hold ONE call of a friendly route in flight until the suite releases it. By default the
           route does its work against the row at once and its ANSWER waits -- a response delayed on
           its way back. With `beforeWork` the REQUEST waits and the work happens on release -- a
           request delayed on its way in, judged against whatever the row has become by then. Both are
           the shape of an old reply landing after the screen has moved on. `answered` turns true
           once the answer has been handed back to the page. Both waits sit outside the page's
           exclusive section, so a held call never stalls the polls and beats queued behind it. */
        fixture.friendlyHolds = [];
        /* Every call that reached POST friendly/blocks/remove, as {tag, clientRequestId}. */
        fixture.friendlyUnblockRequests = [];
        /* Every call that reached POST friendly/blocks, the same way. */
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

        /* ---- THE SEAT THIS CONTEXT HOLDS ------------------------------------------------------ */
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
        /* Open and Accepted are the two active states; Live, Cancelled and Expired are not.
           RivalsFriendlyService.IsActive. */
        const friendlyStateIsActive = state => state === "open" || state === "accepted";
        /* RivalsFriendlyService.StateName(state, matchStillRunning). Live says a match was MADE,
           never that one is still being PLAYED, and nothing rewrites the row afterwards -- so the
           wire name for a Live row is decided by the match and `played` is what a finished one
           carries. */
        const friendlyMatchStillRunning = () =>
            fixture.friendly.state === "live" && fixture.friendly.matchSettled !== true;
        const friendlyWireState = () =>
            fixture.friendly.state === "live" && !friendlyMatchStillRunning()
                ? "played"
                : fixture.friendly.state;
        /* The profile row for a tag. A tag that is neither seat is answered with the rival row
           wearing that tag, which is what this route has always done -- the pair page is reachable
           from a typed id and must not fail a tag it has never heard of. */
        function friendlyPlayerRow(tag) {
            /* By the PLAYER, never by the seat: a player who sends the next challenge becomes its
               sender without becoming somebody else. */
            if (tag === fixture.friendly.viewer.public_tag) return { ...fixture.friendly.viewer };
            if (tag === fixture.friendly.rival.public_tag) return { ...fixture.friendly.rival };
            return { ...fixture.friendly.rival, public_tag: tag };
        }
        function friendlyLeaseOf(tag) {
            const lease = fixture.friendly.presenceByTag?.[tag];
            return lease ? { ...lease } : { ...fixture.friendly.presence };
        }
        /* RivalsFriendlyMatchService.PresenceDisclosedFor: a pair that has played sees each other,
           and otherwise only the person who was CALLED OUT may see the caller. The sender of an
           unanswered request is told nothing about where the receiver is -- which is the state the
           owner reported, and the reason its card has no presence line under the headline. */
        function friendlyPresenceDisclosed(viewerTag) {
            if ((fixture.friendly.meetings || []).length > 0) return true;
            return Boolean(fixture.friendly.requestId)
                && friendlyStateIsActive(fixture.friendly.state)
                && fixture.friendly.senderTag !== viewerTag;
        }
        /* RivalsFriendlyService.CanStart, with the tap that is being judged folded in the way
           PlayAsync folds it: the receiver's own tap counts as the acceptance before it is
           written, which is what lets a receiver who finds the sender there start on ONE tap. */
        function friendlyCanStart(viewerTag) {
            const friendly = fixture.friendly;
            if (!friendly.requestId || !friendlyStateIsActive(friendly.state)) return false;
            if (!friendlyLeaseOf(friendlyPeerTagOf(viewerTag)).here) return false;
            const viewerIsReceiver = viewerTag === friendly.receiverTag;
            return viewerIsReceiver || friendly.receiverPlayed === true;
        }
        /* RivalsController.BuildFriendlyDraft over RivalsFriendlyMatchService.BuildDraftView: the
           board exactly as the row holds it -- no pick the row does not hold is ever projected --
           and OPEN is RivalsFriendlyService.IsDraftOpen, a running clock on a request that is still
           ACTIVE with picks left to make. `open` on the row is the persisted deadline, which a cancel
           leaves in place just as the server does, so a cancelled board is closed here because of
           its state and never because a cancel tidied the flag away. Nobody is on turn on a board
           that is not open, and it shows no clock. `legacyTerminalOpen` answers as the server did
           before the audit fix, for a suite proving the client alone. */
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
        /* RivalsFriendlyMatchService.SettleDraftAsync: the read that observes clock picks WRITES
           them, and a write that completes the draft ON TIME starts the match -- or, with
           `startRefusal` set, leaves all sixteen picks written, no clock and no match, and reports
           the refusal. A completion read LATE (D-137: its last pick fell due more than
           FRIENDLY_DRAFT_LATE_START_SLACK_MS before this reading, so nobody was watching) writes
           the picks, closes the clock and starts nothing, and reports no refusal either; the start
           is left to a tap of Play, which the play route judges under the ordinary start rule.
           The due instant is the COMPLETING pick own chained deadline plus the grace, read off the
           row, exactly as RivalsFriendlyService.SettleDueAutoPicks dates it.
           Only a PINNED `deadlineUtc` ever runs out: the rolling `deadlineOffsetMs` stays ahead of
           the clock, so a suite that pins nothing sees exactly the board it always saw. The clock
           pick is the first free tile in board order, a stand-in for the seeded pick that is just
           as deterministic -- the client is tested on the picks being WRITTEN and on what the
           answer says afterwards, never on which card a seed would have chosen. */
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
        /* The start a completed draft is owed (StartMatchAsync after the sixteenth pick): the clock
           goes, and the match is made unless it cannot be admitted. */
        function friendlyStartDraftedMatch() {
            const friendly = fixture.friendly;
            friendly.open = false;
            friendly.deadlineUtc = null;
            if (friendly.startRefusal) return { started: false, refusal: String(friendly.startRefusal) };
            friendly.state = "live";
            friendly.matchId = friendly.matchId || String(fixture.friendlyNextMatchId++);
            return { started: true, refusal: null };
        }

        /* ---- TRIPLE DRAFT, the server half -----------------------------------------------------
           Seat 0 is the sender and seat 1 the receiver, as in the server's slots. */
        const tripleSeatOf = viewerTag => (viewerTag === fixture.friendly.receiverTag ? 1 : 0);
        function tripleDraftState() {
            const slots = tripleDraftSlots(fixture.friendly.tdPicks);
            const round = tripleDraftCurrentRound(slots);
            return { slots, round, complete: round >= FRIENDLY_TDRAFT_ROUNDS };
        }
        /* RivalsController.BuildFriendlyTripleDraft over RivalsFriendlyTripleDraft.View, for the seat
           that asked, member for member: both offers of the round now running (only while the board
           is open), this seat's own picks in round order, and of the other seat only a COUNT and
           whether it has chosen in this round -- never a card it took, which is the delivery-privacy
           rule the client suites assert on the wire itself. Open is IsTripleDraftOpen: an active
           request, a running clock and an empty slot. */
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
            /* Both counts run over EVERY filled slot, the round now running included, exactly as View
               counts them: a rival pick is a count (and a card back) the moment it is written, and
               this seat's own choice is in its list as soon as it is made. Once the draft is complete
               both seats have picked, and View says so. */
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
        /* SettleDueTripleDraft: the read that observes a round the clock has run out WRITES the clock
           pick of every seat that has not chosen, and each expired round hands the next a full window
           measured from the instant it fell due, the deadline it replaced plus the grace (D-192), so any
           two readers reach the same draft. A
           completion is on time only within the late-start slack of its completing round falling due
           (D-137, the Casting Call rule reused unchanged). Only a PINNED deadline ever runs out. */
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
        /* ---- PICK AND PASS, the server half (2026-11-07) ------------------------------------------
           Seat 0 is the sender and seat 1 the receiver, as in the server's slots. */
        function pickAndPassState() {
            const slots = pickAndPassSlots(fixture.friendly.tdPicks);
            return { slots, complete: slots.every(Boolean) };
        }
        /* RivalsController.BuildFriendlyPickAndPass over RivalsFriendlyPickAndPass.View, for the seat that
           asked, member for member and in the server's order: this seat's own pair (only while the board is
           open and this seat still has one to pick from), the cards it kept and the cards it passed, in its
           round order, and of the other seat only a COUNT -- never a card it kept and never a card it passed
           to this seat, which is the delivery-privacy rule the client suites assert on the wire itself. Open
           is IsPickAndPassOpen: an active request, a running clock and an empty slot. */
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
        /* The server writes `pick_and_pass` only for its own mode (JsonIgnore WhenWritingNull), so every
           other request, pick answer and board-ready answer keeps exactly the bytes it had. */
        function friendlyPickAndPassMember(viewerTag) {
            return fixture.friendly.mode === "pick_and_pass" ? { pick_and_pass: friendlyPickAndPassProjection(viewerTag) } : {};
        }
        /* RivalsFriendlyPickAndPass.SettleDue: one clock for the whole draft. Once its deadline and the
           grace have passed, the read that sees it keeps the clock's card for EVERY empty slot at once, so
           the draft is complete; a completion on time starts the match, and one read later than the D-137
           slack after it fell due starts nothing (the Casting Call rule reused unchanged). Only a PINNED
           deadline ever runs out. */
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
        /* Whichever board the row holds settles by its own rule. */
        function friendlySettleBoard() {
            if (friendlyWithdrawOpeningIfDue()) return { wrote: 1, started: false, refusal: null };
            if (fixture.friendly.mode === "pick_and_pass") return friendlySettlePickAndPass();
            return fixture.friendly.mode === "triple_draft" ? friendlySettleTripleDraft() : friendlySettleDraft();
        }
        /* ---- WAITING FOR BOTH (owner report 2026-11-05) -----------------------------------------
           RivalsFriendlyService.OpeningAnchor and OpeningShowedUp, for a held opening only: a friend
           killed the app, the lease it left behind opened the board, and the held clock made her first
           pick. Now an opening still unplayed (no Casting Call pick, a Triple Draft still in round one)
           waits until both seats have shown up inside the allowance and its grace after the tap that
           opened it: the tapper by that tap, the other by its board saying it is on screen, or by a
           Triple Draft pick. Until then a pick is refused and nobody is on turn; past that window a
           read puts the board back, still Accepted with nothing picked, ends the absent lease and
           tells the absent seat (withdrawnFor). Every board that is not held is as it always was. */
        function friendlyOpeningAnchor() {
            const friendly = fixture.friendly;
            if (friendly.heldOpening !== true || !Number.isFinite(friendly.openingAnchorUtc)
                || !friendlyStateIsActive(friendly.state) || friendly.open !== true) return null;
            if (friendly.mode === "casting_call") return (friendly.picks || []).length === 0 ? friendly.openingAnchorUtc : null;
            if (friendly.mode === "triple_draft") return tripleDraftState().round === 0 ? friendly.openingAnchorUtc : null;
            /* RivalsFriendlyPickAndPass.IsOpeningUnplayed: a seat has not kept its first card yet. */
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
            /* A Pick and Pass seat that has kept its first card has shown up, as in a Triple Draft. */
            if (friendly.mode === "pick_and_pass") return pickAndPassSlots(friendly.tdPicks)[tripleSeatOf(tag)] !== 0;
            return false;
        }
        /* waiting_for_rival for the viewer: the board is held and the OTHER seat has not shown up. */
        function friendlyOpeningWaitsOnRival(viewerTag) {
            const anchor = friendlyOpeningAnchor();
            return anchor !== null && !friendlyOpeningShowedUp(friendlyPeerTagOf(viewerTag), anchor);
        }
        /* TryWithdrawOpeningAsync, on a read past the window with a seat still missing. */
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
        /* OpeningAdmitsPickAsync: a pick waits for the other seat, and past the window for this one too. */
        function friendlyOpeningAdmitsPick(viewerTag) {
            const anchor = friendlyOpeningAnchor();
            if (anchor === null) return true;
            if (!friendlyOpeningShowedUp(friendlyPeerTagOf(viewerTag), anchor)) return false;
            return friendlyOpeningShowedUp(viewerTag, anchor) || fixtureServerUtc() <= friendlyOpeningShowUpBy(anchor);
        }
        /* RivalsFriendlyService.BoardReadyDeadline: what a board saying it is on screen does to the
           clock -- the deadline a whole window from now, or null when it changes nothing. Either
           seat, only while the opening is unplayed (no Casting Call pick yet, or no sender pick in
           Triple Draft round one), only once the OTHER seat has shown up too (a board that is not
           held has nobody to wait for), and only ever EARLIER, so a repeat writes nothing. A rolling
           clock is read where it stands this instant, ahead of a whole window by less than one, so a
           suite that pins nothing is never written to. */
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
                /* One clock for the whole draft, held the same way, until the sender keeps its first card. */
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
        /* PickAsync for a Triple Draft (plan 1.2.2, step 4): the clock picks first; a tap naming a
           round that has closed, or a card this seat was not dealt in this round, is refused as
           card_unavailable; a second pick in one round is a success that changes nothing; otherwise
           the card fills this seat's slot, and the pick that fills a round moves a pinned clock to a
           full window from now. The sixteenth slot starts the match. */
        async function friendlyTriplePick(viewerTag, card, body) {
            const friendly = fixture.friendly;
            const answer = start => envelope({
                draft: null,
                triple_draft: friendlyTripleProjection(viewerTag),
                started: start.started,
                match_id: start.started ? friendly.matchId : null,
                start_refusal: start.refusal,
                start_refusal_reason: start.refusal ? friendly.startRefusalReason ?? null : null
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
        /* PickPickAndPassAsync (2026-11-07): the clock first -- a clock that has run out keeps a card for
           every empty slot and so ends the draft, and that write is the answer; a seat that has kept all four
           is answered with the board and nothing changes; a tap naming another round than this seat's own is
           a repeat of the round it has just kept (a success that changes nothing) or else card_unavailable,
           as is a card that is not in this seat's pair; otherwise the card is kept and the other one passed.
           A pick never moves the one clock, and the eighth slot starts the match. */
        async function friendlyPassPick(viewerTag, card, body) {
            const friendly = fixture.friendly;
            const answer = start => envelope({
                draft: null,
                triple_draft: null,
                pick_and_pass: friendlyPickAndPassProjection(viewerTag),
                started: start.started,
                match_id: start.started ? friendly.matchId : null,
                start_refusal: start.refusal,
                start_refusal_reason: start.refusal ? friendly.startRefusalReason ?? null : null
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
        /* RivalsFriendlyMatchService.PlayAsync, said once for both routes that answer a tap of Play on
           the row this page has loaded: the play route, and a challenge that crossed the other
           player's standing one in its own mode, which is the viewer's acceptance of it (owner request
           2026-10-06). It commits what it changes and answers with a refusal or with the play answer's
           fields: started and its match, nudged, or neither when it opened a board. */
        async function friendlyPlayTap(viewerTag) {
            const friendly = fixture.friendly;
            const answer = (started, nudged) => ({
                answer: {
                    started, nudged, match_id: started ? friendly.matchId : null,
                    request: friendlyRequestProjection(viewerTag)
                }
            });
            /* PlayAsync refuses a request whose match is still being PLAYED -- the client
               must never ask, the live card resumes into the match it already has. A match
               that has ENDED is not a conflict: answering with the row is what lets the pair
               page redraw as it now stands instead of being told, forever, that a finished
               match had already started. */
            if (friendlyMatchStillRunning()) return { refusal: refusal("rivals.friendly.already_live", 409) };
            if (friendly.state === "live" || !friendlyStateIsActive(friendly.state)) return answer(false, false);
            /* PlayAsync settles a running clock before anything else, and a write that
               completes the draft on time starts the match -- or answers the tap with the
               refusal. A LATE completion starts nothing from the settle, and this tap falls
               through to the ordinary start rule below, like a tap on a draft that was
               already complete: the peer on the pair page starts it, the peer away is a nudge. */
            const settled = friendlySettleBoard();
            if (settled.wrote) {
                await friendlyCommitRow();
                if (settled.started) return answer(true, false);
                if (settled.refusal) return { refusal: refusal(settled.refusal, 409) };
            }
            const viewerIsReceiver = viewerTag === friendly.receiverTag;
            if (!friendlyCanStart(viewerTag)) {
                /* Acceptance is sticky and is recorded whether or not the match starts: a
                   player can walk away after accepting and the acceptance still stands. */
                if (viewerIsReceiver && friendly.receiverPlayed !== true) {
                    friendly.state = "accepted";
                    friendly.receiverPlayed = true;
                }
                await friendlyCommitRow();
                return answer(false, true);
            }
            /* OpenTripleDraftAsync is OpenDraftAsync for the other draft mode: the same tap opens
               its board, and its sixteenth slot starts the match. */
            const opensTheBoard = (friendly.mode === "casting_call"
                && (friendly.picks || []).length < FRIENDLY_DRAFT_TOTAL_PICKS)
                || (friendly.mode === "triple_draft" && !tripleDraftState().complete)
                /* Pick and Pass is the same state machine on eight slots and one clock (2026-11-07). */
                || (friendly.mode === "pick_and_pass" && !pickAndPassState().complete);
            /* StartMatchAsync refuses before it writes anything, so the tap changes nothing. */
            if (!opensTheBoard && friendly.startRefusal) return { refusal: refusal(String(friendly.startRefusal), 409) };
            friendly.state = "accepted";
            friendly.receiverPlayed = true;
            /* A Casting Call is not started by a tap of Play: the draft IS the acceptance and
               the sixteenth pick starts the match, so a tap that satisfies the start condition
               while the board is still open OPENS the board. The pick clock starts here and is
               never extended -- a second tap must not buy the tapper another turn. */
            if (opensTheBoard) {
                friendly.open = true;
                /* RivalsFriendlyService.OpeningDeadline, when the suite asked for it: never over a
                   clock already running, which is the never-extended rule above. */
                if (friendly.heldOpening === true && !Number.isFinite(friendly.deadlineUtc)) {
                    friendly.deadlineUtc = fixtureServerUtc(FRIENDLY_DRAFT_OPENING_ALLOWANCE_MS
                        + (friendly.mode === "triple_draft" ? FRIENDLY_TDRAFT_ROUND_WINDOW_MS
                            : friendly.mode === "pick_and_pass" ? FRIENDLY_PP_DRAFT_WINDOW_MS : FRIENDLY_DRAFT_PICK_WINDOW_MS));
                    /* OpeningTransition: the tap that opens the board is the tapper showing up. */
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
        /* RivalsController.BuildFriendlyRequest. `withDraft` is false on every LIST row: a board is
           thirty-six card ids plus two pick lists and a list of twenty rivals would carry twenty
           boards nobody is looking at. */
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
                /* Sending IS the sender's first tap, so the sender has always played; what the
                   receiver has done is the only thing either of these two flags is asking. */
                i_played: iSent || receiverPlayed,
                they_played: iSent ? receiverPlayed : true,
                cancelled_by_me: friendly.state === "cancelled"
                    ? friendly.cancelledByTag === viewerTag
                    : null,
                created_utc: fixtureServerUtc(friendly.createdOffsetMs),
                expires_utc: fixtureServerUtc(friendly.expiresOffsetMs),
                match_id: friendly.matchId,
                /* Null on Your Own Deck, exactly as withDraft/Mode gate it server side -- a mode
                   with no board must not be handed an empty one. */
                draft: withDraft ? friendlyDraftProjection(viewerTag) : null,
                /* A Triple Draft's own projection, and the Casting Call `draft` stays null for it: the
                   shared-board `picks` list names both seats' cards, so it is never sent for a mode
                   whose rival picks are hidden. */
                triple_draft: withDraft ? friendlyTripleProjection(viewerTag) : null,
                /* Pick and Pass rides its own member, written only for its own mode and only with the
                   board, as the server omits it everywhere else. */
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
                /* RivalsController.FriendlyPair: the viewer's own cancel standing with this peer. */
                ...friendlyCancelStanding(viewerTag, peerTag, friendlyCooldownNowMs(), { forPairRead: true })
            };
        }
        /* RivalsFriendlyMatchService.ListRivalsAsync. "Waiting on you" is exactly an OPEN request
           somebody else sent -- an Accepted one is no longer waiting on anybody, the answer has
           been given and it still stands. Everything else the viewer has a request or a history
           with is a rival; this pair is the only one either list can hold. */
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
            /* A block hides the two of them from each other, so a blocked pair is not a rival and
               does not appear at all -- it is counted instead. */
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

        /* ============================================================ CR-SHAPED ECONOMY (D6-D14)
         *
         * The projections the economy surfaces read, exactly as the client is coded against them
         * (CLIENT-IMPLEMENTATION-REPORT.md section 2). Every object below is reachable from
         * `window.__harness` and every route handler reads the live object, so a suite proves the
         * "a missing member hides the feature" contract by deleting a member and re-rendering
         * rather than by booting a second fixture.
         *
         * Nothing here is invented from an authored constant: the numbers are the projection, and
         * the suites assert that what the client prints came from these numbers.
         */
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
        /* The four card identities the economy payloads name. They are picked out of the generated
           pack rather than hard-coded so a card rename cannot silently retarget an assertion, and
           the locked one is deliberately outside the active loadout -- a deck slot the client
           cannot draw would be a different bug wearing this one's clothes. */
        const deckCardIds = new Set(deck);
        const spareCards = pack.cards.filter(card => !deckCardIds.has(card.spec_number));
        /* `card_offer.card_id` is the ONE card id on the whole wire the server sends as a string:
           RivalsCardOfferData.CardId carries the authored public slug, while every other card_id
           -- including the `card_copies` reward items below -- is the numeric spec ordinal.
           Modelling it as a number here is what hid a production defect for the entire life of
           the offer: the client resolved the fixture number, rendered the art, and every gate
           went green while real players saw an empty box. */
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
            /* The same four identities in the OTHER spelling. `card_offer.card_id` is the only
               card id on the wire that is an authored slug rather than a spec number, so a suite
               re-seeding a card offer has to reach for these and not for `cards`. */
            cardSlugs: {
                dailyOffer: cardSlug(economyCards.dailyOffer),
                rareOffer: cardSlug(economyCards.rareOffer)
            },
            /* Both flows that queue a chest allocate from here, so a suite can always tell the
               chest a claim produced from the two the day already owed. */
            nextChestId: 9200,
            /* The reward payload each queued chest opens into, keyed by chest id. Written at grant
               in the real server (section 7), so the fixture writes it at grant too. */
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

        /* Two tracks, free and the paid Diamond track, which is the shape the server projects
           since the Gold tier was retired. */
        const seasonThreshold = (progress, unlocked, claims, overrides = {}) => ({
            progress,
            unlocked,
            free_claimed: claims.free === true,
            diamond_claimed: claims.diamond === true,
            diamond_entitled: !noSeasonPassScenario,
            free_reward: { items: [{ item_type: "coins", quantity: progress * 25 }] },
            /* Three items so the lane prints its more-badge, a chest so a claim can prove it chains
               into the ordinary ceremony, and COINS FIRST because that is the order every authored
               Diamond threshold uses -- the lane has to pick its art by what the prize is worth,
               not by which item happens to be written first. The free track carries a named copy
               of the season's featured card, which D-83 put back on the road. */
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
            /* --- Home: the daily reward meter (D13, section 6.7) --- */
            Object.assign(fixture.rewardMeters, rewardMeters);
            if (openingWeekParam !== null) {
                fixture.rewardMeters.opening_week = {
                    taken: openingWeekParam,
                    ready: openingWeekParam < 7 && fixtureSearch.get("opening_week_ready") === "1",
                    ...(openingWeekParam > 0 && openingWeekParam < 7
                        ? { opens_at: openingWeekOpensAt(fixtureSearch.get("opening_week_ready") === "1" ? -60_000 : 21 * 3_600_000 + 60_000) }
                        : {}),
                    days: OPENING_WEEK_GIFTS.map(gift => ({
                        day: gift.day,
                        ...(gift.card ? { card_id: publicCardId(gift.card) } : {}),
                        ...(gift.chest ? { chest_key: gift.chest, rarity: CHEST_TIER_BY_KEY[gift.chest] || "common" } : {})
                    }))
                };
            }
            bootstrap.reward_meters = fixture.rewardMeters;
            Object.assign(fixture.roadClaims, { trophy_road: 2, collection_road: 1 });

            /* --- Chests: one that earns the tap ceremony, one Bonus Reward (D7) --- */
            const ceremonyChest = chestRow(9101, "spotlight_chest", { tap_count: 3 });
            const bonusChest = chestRow(9102, "stage_case", { ceremony: false, tap_count: 1 });
            chests.chests = emptyChestQueueScenario ? [] : [ceremonyChest, bonusChest];
            economyState.payloadByChestId.set(ceremonyChest.chest_id, {
                items: [
                    { item_type: "coins", quantity: 600 },
                    { item_type: "card_copies", card_id: economyCards.dailyOffer, rarity: "common", quantity: 18 },
                    /* The first copy of a card the player did not own: the NEW CARD! beat. */
                    { item_type: "card_copies", card_id: economyCards.newUnlock, rarity: "rare", quantity: 3, new_unlock: true },
                    /* A copy that landed on a maxed card, converted by the server (section 7.4): the line is the coins it
                       paid, and names the card and the copies beside them (RivalsRewardItemData). */
                    {
                        item_type: "coins", item_id: "", rarity: "", quantity: 1000,
                        converted_to_coins: true, conversion_reason: "CopyCap", converted_coins: 1000,
                        converted_card_id: economyCards.maxed, converted_copies: 2
                    }
                ]
            });
            economyState.payloadByChestId.set(bonusChest.chest_id, {
                items: [
                    { item_type: "coins", quantity: 120 },
                    { item_type: "card_copies", card_id: economyCards.dailyOffer, rarity: "common", quantity: 5 }
                ]
            });

            /* --- Season Road: the shipped road, two tracks, a gem tier skip ---
               The CR-exact road as RivalsController.BuildSeasonRoadData serves it (owner rulings
               2026-09-16/17): credited in WINS on the metered counter, 12 credit a win and 14 a
               prize, 48 more on the UTC day's first win, 84 a day. It was the retired Ovation-point
               road -- 2 a prize, 2 a win -- until 2026-09-18, on which a count divided by the price
               of a prize and one divided by what a win pays are the same number, so no suite booting
               this scenario could tell the two apart. Now they differ on every surface: 329 credit
               is Prize 23 and 27 of the 30 wins this 25-prize road takes, and 7 credit short of
               Prize 24. The day's first win is spent (12 + 48 = 60 of 84), so two more count today.
               `progress` is the raw competitive-win counter, which credits nothing. */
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
                    /* A named-card prize: the tile has to draw the card itself, which is the only
                       reason to name it rather than pay a wild card. */
                    seasonThreshold(23, true, {}, {
                        free_reward: {
                            items: [{ item_type: "card_copies", card_id: economyCards.dailyOffer, rarity: "common", quantity: 5 }]
                        }
                    }),
                    /* A second named card, deliberately a DIFFERENT one: the generic card mark is
                       a single image, so two card tiles drawing the same src is exactly the bug. */
                    seasonThreshold(24, false, {}, {
                        free_reward: {
                            items: [{ item_type: "card_copies", card_id: economyCards.newUnlock, rarity: "rare", quantity: 2 }]
                        }
                    }),
                    /* A track that pays nothing at this threshold. The server has projected these
                       since the road was authored -- an empty payload is a legal reward -- and the
                       lane used to draw a pile of coins for it, because an empty item list fell
                       through to the coin fallback. Locked on purpose: nothing about the claim
                       flows should have to care. */
                    seasonThreshold(25, false, {}, { free_reward: { items: [] } })
                ],
                /* What BuildBonusVaultData answers for this road: 329 credited against a road whose
                   last prize here is 25, so the vault opens at 25 x 14 = 350 and is still locked; each
                   vault after it is 48 credit, four wins, and pays the shipped free payload. */
                bonus_vault: {
                    unlocked: false, earned_claims: 0, available_claims: 0, claimed: 0, next_claim_number: 1,
                    next_progress: 398, credited_progress: 329, unlock_progress: 350, counter_start: 350,
                    progress_per_claim: 48, daily_claims_remaining: 3, track: "free",
                    reward: { items: [{ item_type: "coins", quantity: 600 }, { item_type: "wild_cards", rarity: "common", quantity: 4 }] }
                }
            });
            delete season.pass_owned;

            /* --- Inventory: banked copies and rarity start levels (D8, D12) --- */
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
                /* One card at the cap, deliberately, and deliberately inside the active loadout.
                   The copy-cap conversion this economy introduces (spec 7.4) only ever fires on a
                   maxed card, so a fixture that shows the conversion beat while every card in the
                   deck sits at Level 9 is describing a state that cannot happen. It is also the
                   first time the shipped layout gates see a maxed card tile at all -- see
                   CLIENT-SUITES-REPORT.md, which records what that turned up. */
                if (row.card_id === economyCards.maxed) {
                    row.level = 15;
                    row.next_upgrade = null;
                }
            }

            /* --- Store: the season pass, coin card offers, chests, arena-scaled bundles (D11) --- */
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
                    /* Authored as `wild_cards`, as the meta pack authors it: it holds more than one thing,
                       so the Shop draws it once, as the Spotlight, and never again among the Wild Cards.
                       The fixture said `bundle` until 2026-10-10, so no suite could see it drawn twice. */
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
                    /* Already multiplied by the server's m for this player's arena -- the client
                       renders the resolved quantity and never scales one itself. */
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
                    /* The card the SERVER resolved for this player and period. The authored offer
                       carries a rule; the id only ever exists on the projection. */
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
        /* Grant a chest the way the server does: allocate the row, resolve the payload immediately,
           and hand back the whole queue so the caller adopts one consistent projection. */
        const grantChest = (chestKey, payloadItems, extra = {}) => {
            const row = chestRow(economyState.nextChestId++, chestKey, { source: "Daily", ...extra });
            chests.chests = [...chests.chests, row];
            economyState.payloadByChestId.set(row.chest_id, { items: payloadItems });
            return row;
        };
        /* A chest and a balance another player's match pays this one, with nothing on the wire but a hint: what a
           case hands the harness before it speaks the hint (RivalsReferralRewardService). */
        fixture.payReferral = ({ coins = 0, gems = 0, chestKey = "" }) => {
            inventory.wallet.coins += coins;
            inventory.wallet.gems += gems;
            return chestKey ? grantChest(chestKey, [{ item_type: "coins", quantity: 250 }], { source: "referral" }).chest_id : null;
        };
        /* The Bonus Vault as RivalsController.BuildBonusVaultData answers it (D-139): the Season Road
           carried past its last prize. It opens once the road has CREDITED its final prize -- on a
           metered road the final threshold times tier_points -- and earns one vault per
           progress_per_claim credited units past it. A road is metered exactly when
           RivalsSeasonRoadService.IsMeteredProgressRoad says so: the shipped "wins" road and the
           retired "ovation_points" road both credit the metered counter, `ovation_points`, which the
           UTC-day cap bounds. This model used to treat every metric but "ovation_points" as the raw
           counter, so a road seated as it ships -- "wins" -- opened its vault on the raw season wins
           past the final prize NUMBER: the very defect D-139 fixed on the server. Only a road still
           authored on the raw competitive-win metric (and the projection's blank default, which the
           server spells "competitive_wins") credits `progress`.
           A case hands the harness the server half of the vault in `fixture.bonusVaultServer` (claims
           taken, how many of the first of them were taken on the raw-win rule before D-139 as
           `legacy_claims`, claims taken today, the cadence, the daily cap, the payload); from then on
           every road read projects the vault from the road it sits under, and
           `POST /rivals/bonus-vault/claim` refuses and grants the way the server does -- every claim it
           grants is a claim on the credited road. `counter_start` is BonusVaultCounterStart: the final
           prize before any claim and after a claim on the raw-win rule, that vault boundary after a claim
           on the credited road. A case that seats `season.bonus_vault` itself and sets no server half
           keeps exactly what it seated. */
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
        /* The staging window of an assignment opens when the assignment is MADE, which is when the
           server stamps asset_ready_deadline_utc. This was one value taken when the fixture booted,
           so every search a page made once it had lived two minutes was handed a match that had
           already expired: the client correctly refused it (deadline-elapsed), cancelled staging,
           searched again, was handed the same dead match and parked on queue-error. The owner-UI
           page crosses two minutes before its first search whenever the machine is busy, which is
           how a release gate failed a match that never started (D-139). Each queue admission now
           opens a fresh window, the way each admission the server answers with a match is a new
           assignment. Everything else keeps the window it has: a page that boots into an assignment
           (a lesson, a drill, a live match, a queued ticket, a queue conflict) keeps the one it
           booted with, and an assignment a suite stands up by setting matchQueued or assignedMatch
           itself keeps the window of the page or of its last admission. */
        const ASSIGNMENT_STAGING_WINDOW_MS = 120_000;
        let assignmentDeadlineUtc = fixtureServerUtc(ASSIGNMENT_STAGING_WINDOW_MS);
        /* THE MATCH ROW BEHIND THE REST HEARTBEAT (2026-10-12). RivalsController.HeartbeatHypeMatch finds the caller's
           runtime for the match, and a match that has not started -- a Created row, its seats still readying -- has
           none: the beat is answered 404 rivals.match.assets_not_ready, not retryable (RivalsV2RuntimeAttachmentService:
           Created => AssetsNotReady; HypeRuntimeLookupError). A Live match's beat is answered with the board. This
           harness answered every REST beat with a board, which no server does, and no suite heard it while the fake
           hub took a beat from any socket. Since the fake hub refuses a beat from a socket that has joined nothing, as
           the server does (fake-signalr.js), every beat of a start not yet begun goes over REST, and a start held in
           staging past one beat had a board replace its card (client.friendly.two-client-pair answered the beat itself
           until this). The server starts a match once and the row never goes back; here it is Live, from the page's
           latest assignment on, when the page booted into a running match (a live match, an active lesson or drill),
           when the summary the staging poll reads has the rival ready (`matchAssetReadiness`), when a JoinMatch for it
           reached the hub (the client joins only a match it was told is ready), or when the client's transport has
           been told it is ready -- by an AssetReady answer, a MatchReady push or a ready summary, whoever gave it.
           That last is read from the client because a suite that stages a rival who never readies rewrites the hub's
           answer on its way back: the fake hub itself said ready, and only the answer the client got says what this
           harness's server said. A queue admission is a new assignment and a new row, Created until it starts, and so
           since the same day is a match a suite stands up itself: `matchQueued` or `assignedMatch` going from false to
           true is the server assigning a match, which is a new row whatever the one before it did. (Until then a
           second match stood up that way in one document kept the first one's start, and its beats were answered
           with a board while it staged.) `matchStarted` still forces the answer (true or false; null derives it). */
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
        /* A match a suite stands up by setting one of these from false to true is a new row (see above). The staging
           window stays the page's or its last admission's, as it always has for such a match. */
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
        /* A queue that asks for a lesson is answered with the summary the server writes for one (2026-10-17): mode
           tutorial, its tutorial id, the lesson's own card union (the starter and the bot deck, as
           RivalsV2MatchAssetBundleIdentity.RequiredCardArtIds derives it), and a rival with no name, no avatar and 0
           Trophies -- RivalsController.LoadPublicRivalIdentityAsync mints a tutorial rival none of them (owner ruling
           2026-08-09; the client names the Coach). That is the default of `scenario=first_run`, the account whose First
           Show is queued (owner, 2026-10-17 evening: until then it was answered with the ranked-shaped summary below --
           no mode, all 52 cards, a rival named Pixel Pilot with avatar 11 -- which no lesson ever carries).
           `?lesson_summary=1` asks for the lesson's answer under any other scenario; `?lesson_summary=0` keeps the old
           ranked-shaped answer, for a suite that needs it and says so. */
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
            /* `?match_arena=<ordinal>` puts the match in another arena than the player's own (a First Show whose
               backdrop must change when its lesson answers). */
            arena_id: fixture.scenario === "held_match_assets" ? 1 : (Number(fixtureSearch.get("match_arena")) || 5),
            /* The Crowd the ENGINE resolved for this match, which the opening card promises before
               the first snapshot arrives. It is deliberately NOT the crowd tier of `arena_id`: the
               arena on a match row is one of the two players', chosen by an ordinal key, while the
               threshold comes from the arena of their average trophies -- and in a lesson it is
               shorter still. A fixture that let the two agree could not tell the card reading the
               server from the card looking the number up itself. */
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
            /* A Boss match summary carries no avatar and no trophies for its rival (wire contract
               section 5), so a Boss battle here has neither; the display name stays, to prove the
               client names the Boss from its card and not from this field. */
            get rival_trophies() { return fixture.matchMode === "boss" ? undefined : lessonSummaryDoor && fixture.lessonQueued ? 0 : 1470; },
            get rival_avatar_id() { return lessonAnswered() || fixture.matchMode === "boss" ? null : 11; },
            active: true,
            /* Read at serialization, so every summary answers with what the last mute save stored
               for THIS match -- the way BuildMatchSummaryDataAsync reads the live social state. */
            get rival_emotes_muted() { return fixture.storedMatchEmoteMutes()[MATCH_ID] === true; },
            /* Read at serialization too, so a suite can stand the answerable match up as a friendly
               (fixture.matchMode) without every other suite reading a mode it never had. */
            get mode() { return fixture.matchMode || (lessonSummaryDoor && fixture.lessonQueued ? "tutorial" : undefined); },
            get tutorial_id() { return lessonSummaryDoor && fixture.lessonQueued ? fixture.lessonQueued : undefined; },
            get rival_public_tag() { return fixture.matchMode === "friendly" ? (fixture.matchRivalTag || undefined) : undefined; },
            /* RivalsMatchSummaryData.friendly_mode (PQA-105): the mode a friendly was challenged in, on a
               friendly only -- `fixture.matchFriendlyMode` when a suite names one, else the mode of the
               request this page last read -- and absent on every other summary. */
            get friendly_mode() { return fixture.matchMode === "friendly" ? (fixture.matchFriendlyMode || fixture.friendly?.mode || undefined) : undefined; },
            /* RivalsMatchSummaryData.energy_profile: "double" for a 2x Energy match, absent otherwise
               (the server sends null; an absent member reads the same to the client). */
            get energy_profile() { return fixtureEnergyProfile() || undefined; },
            /* RivalsMatchSummaryData.win_rule: "sudden_death" for a Sudden Death match, and the key omitted
               on every other summary, as the server omits it. */
            get win_rule() { return fixtureWinRule() || undefined; },
            /* RivalsMatchSummaryData.match_rules: "rides" for a ride match (rides-wire-host.mjs sets it), and the key
               omitted everywhere else. */
            get match_rules() { return fixture.matchRules || undefined; },
            /* RivalsMatchSummaryData.ride_cards: 2 where its cards have jobs, and the key omitted otherwise. */
            get ride_cards() { return fixture.matchRules === "rides" && fixture.rideCards || undefined; },
            /* A Boss match summary names the Boss by its card and carries no persona (wire contract
               section 5); every other summary carries no card_id at all. */
            get card_id() { return fixture.matchMode === "boss" ? fixture.matchBossCardId : undefined; },
            /* RivalsMatchSummaryData.your_deck and rival_deck (the owner, 2026-11-25): both committed decks, each card
               and its level in card order, from the moment the match is found. Absent unless a suite stands them up
               (fixture.matchDecks = { you, rival }), so every other suite reads the summary it always has. */
            get your_deck() { return fixture.matchDecks?.you || undefined; },
            get rival_deck() { return fixture.matchDecks?.rival || undefined; },
            ...(tutorialMatchScenario ? { mode: "tutorial", tutorial_id: scenarioTutorialId } : {})
        };
        fixture.matchSummary = matchSummary;

        /* The in-page origin is on the far side of the network, like the real one (QS-NEW-cache-13). A suite that
           cuts the network with context.setOffline(true) cuts this too, with cutNetwork(true): every request the
           harness answers in the page then fails the way a cut network fails a fetch. Otherwise a REST answer can
           still LAND with the browser offline, and a landed answer is proof of a network -- Net.observeAnswer
           takes the offline notice down on it, correctly, in a world no player can be in. */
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
            /* The request as the page made it, member for member (the launch content warm, 2026-11-01): the url, the method,
               the headers in the order they were given, the cache and credentials modes and the body, so a request the head
               of rivals.html made can be compared with the app's own line for line. A mode nobody set is the default one. */
            fixture.requestLines.push({
                route, search: url.search, method,
                headers: options.headers && typeof options.headers === "object" && !(options.headers instanceof Headers)
                    ? Object.entries(options.headers) : [...requestHeaders],
                cache: options.cache || "default", credentials: options.credentials || "same-origin", mode: options.mode || "cors",
                body: options.body ?? null, at: performance.now()
            });
            /* A card's replays for its details dialog (CardReplay): the frames the server builds, from the harness's fixtures
               (harness-server.mjs); a card with none answers no cases, and its dialog draws no section. */
            const cardReplay = /^\/rivals\/cards\/([^/]+)\/explainer$/.exec(route);
            if (cardReplay && method === "GET") return nativeFetch(`/harness/card-replays/${encodeURIComponent(decodeURIComponent(cardReplay[1]))}.json`, { cache: "no-store" });
            /* The store apps' update ask (2026-11-18, RivalsController.NativeUpdate): what the server owes the build the page
               names. A suite stages the answer as `window.__fixtureNativeUpdate` ({store, apk}) before the page runs; with
               none, nothing is owed at either door, which is what the server answers every build it asks nothing of. */
            if (method === "GET" && route === "/rivals/native/update") {
                const closed = { update: "none", url: "", build: 0 };
                const staged = window.__fixtureNativeUpdate && typeof window.__fixtureNativeUpdate === "object" ? window.__fixtureNativeUpdate : {};
                return jsonResponse({ ok: true, server_time_utc: Date.now(), request_id: "native-update-fixture",
                    data: { store: staged.store || closed, apk: staged.apk || closed } });
            }
            /* `early_restore_hold_manifest=1` holds the content manifest's answer until the app has taken the head's restore
               (rivals.js deletes takeHypeRivalsEarlyAuth when it takes): the head then finds the app already running. */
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
                /* RivalsEndedSessionsFence (Sign out of all devices): a bearer issued at or before the moment its
                   account ended every session fails authentication, on every route, before the route runs. */
                const endedAt = Number((readAccountFixture().bearersEndedBefore || {})[accountBearerId(requestHeaders)] || 0);
                if (endedAt > 0 && !(Number(accountBearerClaims(requestHeaders)?.iat_ms) > endedAt)) {
                    return new Response("", { status: 401, headers: { "WWW-Authenticate": "Bearer error=\"invalid_token\"" } });
                }
            }
            if (accountScenario && route.startsWith("/rivals/account")) {
                const answered = accountRoute(method, route, body, accountBearerId(requestHeaders), accountBearerClaims(requestHeaders)?.iat_ms ?? null);
                if (answered) return answered;
            }
            /* The device rows behind the two device routes, kept per player the way RegisterFirebaseTokenAsync moves
               ownership of a token and UnregisterFirebaseTokenAsync removes one player's row. The answers below
               are the ordinary fixture answers. */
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
            /* The multilingual layout walk raises the guest-leaving confirmation of the signed-out screen, which
               only a Continue as Guest over a guest still standing answers. That is this knob and that request,
               and the launch never sends it. */
            if (!accountScenario && fixtureSearch.get("account_providers") === "fixture"
                && route === "/auth/token" && body?.authType === "local" && body?.linkMode === "continue") {
                return jsonResponse({ message_key: "rivals.auth.account_switch_confirmation_required" }, 409);
            }
            /* ...and the same confirmation fenced only by a checkout nothing moved for (owner report 2026-09-26): while
               the walk asks for it, the confirmed switch answers the blocked key naming the open checkout, so the
               dialog draws its longest sentence and Switch anyway. The walk never taps Switch anyway. */
            if (!accountScenario && fixtureSearch.get("account_providers") === "fixture"
                && route === "/auth/token" && body?.authType === "local" && body?.linkMode === "switch"
                && body?.leaveOpenCheckouts !== true && sessionStorage.getItem("hype-fixture-open-checkout") === "1") {
                return jsonResponse({ message_key: "rivals.auth.account_switch_blocked", switch_blocker: "open_checkout" }, 409);
            }
            /* A suite that draws the account sheet over the ordinary fixture player -- the multilingual
               layout gate -- asks for both providers with `account_providers=fixture`, and routes the
               Google client script itself. Without it the providers answer is the empty envelope and
               the sheet says neither provider is available, so no suite loads a script from Google. */
            /* The store apps' provider rows (spec 2026-09-26 section 2): Google through the platform SDK,
               Apple natively on iOS and through a system authentication session on Android, Telegram's
               own sign-in through that session in both. The suite reads what a native sheet runs. */
            /* POST account/delete, answered the way RivalsController.DeleteRivalsAccount answers: a Telegram account
               -- here the Mini App's, the one Telegram account this emulation deletes -- is deleted as the shared
               variant (its Telegram sign-in is kept), every other one in full.
               The bearer alone deletes nothing (auth audit 2026-09-30, A12): the request presents its surface's live
               credential -- a store app its Keychain family token, the Mini App the initData Telegram handed the page,
               the web nothing but the cookie it carries -- or it is sent to sign in again. The body is kept in
               sessionStorage, because the deletion reloads the page before a suite can read the call log. */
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
            /* Google in the iOS app (2026-10-16) is the iOS client's code flow in the system authentication
               session, back on the client's reversed-id scheme; `google_flow=native` stands up the platform SDK
               row the server named before. The iOS app's Telegram row names the app's own return page, the
               universal link Telegram opens once the player confirms in the Telegram app. */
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
                        /* Telegram's Native Login (2026-10-20): the app's own address on Telegram's domain, once BotFather
                           registered the app (`telegram_app_login=1`). */
                        app_redirect_uri: fixtureSearch.get("telegram_app_login") === "1"
                            ? (ios ? "https://app7654321-login.tg.dev" : "https://app1234567-login.tg.dev/tglogin") : null }
                ] });
            }
            /* POST /auth/google-code (GoogleIosCodeController): the code the system session came back with, traded for
               Google's ID token. Kept in sessionStorage, because the sign-in reloads the page before a suite reads it. */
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
                    /* (?welcome_renderer=share: every new account of the platform draws on the new renderer, so the answer
                       says so, as AuthController.NoAccountYet does; without it, a server that does not say) */
                    const drawn = fixtureSearch.get("welcome_renderer");
                    /* (a ride player's page, `rides=1`: the answer names the match drawn from the key the ask carried) */
                    const rides = fixtureSearch.get("rides") === "1" && fixtureSearch.get("welcome_rides") !== "0" && ["rides", "rides-jobs", "rides-entry"].every(name => String(body.matchRules || "").split(",").includes(name)) && /^[A-Za-z0-9_-]{16,40}$/.test(String(body.matchDraw || ""));
                    return jsonResponse({ new_player: true, ...(rides ? { match_rules: "rides" } : {}), ...(fixtureSearch.get("welcome_counted") === "1" ? { match_counted: true } : {}), ...(drawn ? { match_renderer: { surface: "gpu", why: drawn, webgpu: "", canvas: "" } } : {}) });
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
                    /* AuthController's refresh arm refusing a restore: both cookies deleted, and 401 with the
                       reauthentication key in the app's own JSON, the one answer that says a session is over.
                       A page that names `linked_provider` stands for a session a LINK ended (2026-10-12): the
                       refusal names the provider the guest linked, as RefreshSessionEnded does for it. */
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
                /* A store app keeps its session as a family token in the Keychain or the Keystore, so the
                   answer to a native surface carries one (the cookie carries it everywhere else). */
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
            if (route.startsWith("/rivals/rides/texts/")) {
                const locale = decodeURIComponent(route.split("/").pop() || ""), strings = fixture.ridesTexts?.locales[locale];
                if (fixture.ridesTextsFailures > 0) { fixture.ridesTextsFailures -= 1; return jsonResponse({ ok: false, error: { message_key: "rivals.ui.connection_retry", retryable: true } }, 503); }
                if (!strings || url.searchParams.get("h") !== fixture.ridesTexts.hash) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.config.unavailable", retryable: false } }, strings ? 409 : 404);
                }
                return envelope({ content_hash: fixture.ridesTexts.hash, locale, strings });
            }
            /* The House routes (wire contract 2026-09-25). A House scenario answers every one of them
               from fixture-house.js; without one, Houses are off, and the server answers every route
               the switch covers 503 rivals.config.unavailable (implementation plan C1). */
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
            /* D-176: the iOS app's own app transaction, reported once a launch (RivalsController.ReportAppTransaction).
               Only the iOS store app is answered; every other surface is refused as not native, as the server does. */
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
            if (key === "POST /rivals/payments/cancel" && fixture.holdCancels) {
                await new Promise(release => fixture.cancelHolds.push(release));
            }
            if (key === "POST /rivals/payments/cancel" && fixture.cancelTransportFailuresRemaining > 0) {
                fixture.cancelTransportFailuresRemaining -= 1;
                throw new TypeError("fixture payment-cancel transport failure");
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
            // Mirrors RivalsController.CompleteOnboardingStep, refusal order included: a
            // lesson step is refused before its order is ever considered, because only its
            // own match may clear it, and an unknown step is neither a lesson nor in the
            // chain so it falls through to the invalid-step refusal Advance raises.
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
            // Mirrors RivalsController.SkipOnboarding: the whole chain is marked cleared, the
            // answer is the ordinary onboarding projection, and a second call is a replay that
            // writes nothing. It carries a client_request_id for the same reason every other
            // mutation here does -- that is what enrols the route in the server's durable fence,
            // and a route that reaches it without one is refused before anything moves.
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
                /* RivalsController.StorePaymentOptions asks the new-purchase limit gate first, and that gate
                   counts the slot an attempt still holds -- a faulted one included (PQA-001). */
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
                    /* The server prints a Stars price with its currency code (FormatResolvedStorePrice). */
                    display_text: "999 RSTAR",
                    available: false,
                    disabled_reason_key: "rivals.store.insufficient_bank_balance",
                    bank_balance: 125,
                    bank_shortfall: 874
                };
                /* A suite may stand the bank up with Stars that cover the price, the way the server answers
                   a balance at or over it: no shortfall, no reason, available. */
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
                    /* The server still projects GRAM and USDT for pwa_web (RivalsPaymentEligibilityPolicy), and the
                       client hides them off Telegram (owner, 2026-10-01), so the web answer keeps them: a web sheet
                       without them proves the client rule rather than an answer that never named them. */
                    /* NOWPayments is offered on no Hype Rivals surface since 2026-10-15 (owner: "Hide NowPayments as
                       payment option in Hype Rivals altogether"), so the web answer no longer names it; a NOWPayments
                       purchase opened before is still followed through its pending row and its provider return. */
                    /* The Rich Bank is offered inside the Mini App alone since 2026-10-29 (D-148: nothing on
                       hyperivals.app names Rich App), so the server's pwa_web answer no longer names it either. A web
                       page whose session reads as the Mini App is still answered the bank (paymentOptionsSurface), and
                       the client hides it there by the surface the page loaded on. */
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
                /* The server puts away any lesson whose card is unlocked, the first one waiting or a later one, and answers
                   one put away before with the state as it is (RivalsController.AcknowledgeKeywordUnlock). */
                if (body?.keyword !== fixture.onboarding?.pending_keyword_unlock?.keyword) {
                    fixture.keywordUnlockQueue = fixture.keywordUnlockQueue.filter(entry => entry.keyword !== body?.keyword);
                    return envelope({ ...fixture.onboarding, idempotent_replay: true });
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
            /* The post-match taunt relay. A settled match has no runtime, no socket and no
               social column, so this pair is the whole of the channel -- and BOTH halves answer
               200 for a participant whatever the other side is doing, because a taunt nobody is
               there to hear is wasted rather than an error. `fixture.resultTaunts` is what the
               other seat has said; `fixture.resultTauntsSent` records what this one sent. */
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
                /* The relay hands back its own high-water mark whatever was asked, so a relay that began again answers
                   a lower one (RivalsV2PostMatchTauntRelay.Read); only a match it does not know echoes the caller's. */
                const said = fixture.resultTaunts.concat(fixture.resultTauntsSent).map(row => Number(row.seq));
                const cursor = said.length ? Math.max(...said) : after;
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
            /* Production authors 140 arena-road rewards and every one of them carries items, so a
               fixture that answers `rewards: []` hides the whole surface from a playtest. This is a
               representative slice across the arenas the seeded player has passed and the ones
               ahead: gate rewards on the arena thresholds, milestone rewards between them, and one
               of each reward kind the client can render. */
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
                /* Everything up to the last claimed threshold is spent; the two rewards the player has
                   reached but not taken are claimable, and everything above max is neither. */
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
            /* The same road, for a player who has taken everything and has since slipped below
               their peak. 1450 is a reward stop and 1500 is between stops, so the anchor -- the
               highest milestone at or under the peak -- lands on 1450, which is also the highest
               reward stop at or under the current count. Both markers therefore land on ONE row,
               which is precisely the geometry in the owner's screenshot: PERSONAL BEST painted
               under YOU with only its tail showing. Nothing is claimable, because a claimable
               stop would take the anchor and neither marker would be drawn. */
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
            /* The Collection Road, on its own route since 2026-08-27. Rungs mirror the authored
               pack so the fixture cannot drift into a shape the server never serves; the level
               sits three short of 250 so the screen has one claimable rung, a run of spent ones
               below it and a locked tail above -- every state the row can take. */
            const collectionRoadState = (() => {
                const collectionLevel = Number.isSafeInteger(fixture.collectionRoadLevel) ? fixture.collectionRoadLevel : 247;
                const authored = collectionRoadAuthored;
                /* Everything below the last spent rung is claimed; the highest rung the level has
                   reached is the one still waiting. */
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
            /* The global board. `own_entry` is the sticky self row, and `leaderboardAnonymous` takes
               it away along with the self flag on the listed rows -- the shape that used to make the
               client draw rank #0 at Collection Level 0 for a player it could already name. */
            const leaderboardEntries = [
                { rank: 1, public_tag: "confetti101", display_name: "Confetti Czar", avatar_id: 1, collection_level: 402, collection_level_gained: 9, trophies: 6120, rank_title_key: "rivals.leaderboard.rank_title.001" },
                { rank: 2, public_tag: "mascotmog202", display_name: "Mascot Mogul", avatar_id: 2, collection_level: 377, collection_level_gained: 7, trophies: 5880, rank_title_key: "rivals.leaderboard.rank_title.002" },
                { rank: 3, public_tag: "popcorn303", display_name: "Popcorn Prince", avatar_id: 3, collection_level: 351, collection_level_gained: 6, trophies: 5410, rank_title_key: "rivals.leaderboard.rank_title.003" },
                { rank: 4, public_tag: "ferrisfix404", display_name: "Ferris Fixer", avatar_id: 4, collection_level: 318, collection_level_gained: 5, trophies: 4990, rank_title_key: "rivals.leaderboard.rank_title.004" },
                { rank: 5, public_tag: "balloon505", display_name: "Balloon Baron", avatar_id: 19, collection_level: 286, collection_level_gained: 4, trophies: 4620, rank_title_key: "rivals.leaderboard.rank_title.005" },
                { rank: 6, public_tag: "bumperbaro606", display_name: "Bumper Baron", avatar_id: 7, collection_level: 203, collection_level_gained: 3, trophies: 1450, rank_title_key: "rivals.leaderboard.rank_title.006", is_self: true },
                { rank: 7, public_tag: "tickettyc707", display_name: "Ticket Tycoon", avatar_id: null, collection_level: 188, collection_level_gained: 2, trophies: 1390, rank_title_key: "rivals.leaderboard.rank_title.007" },
                /* The tail of a Top 100 board, and the only reason it is here: every rank the board
                   served used to be a single digit, and ranks 1-3 go to the podium, so no gate had
                   ever rendered a two- or three-digit rank badge. The badge was a hard 1.75rem box
                   holding a font with a 13px floor, so "#100" spilled straight out of it on every
                   real phone while the ink-spill sweep in test-multilingual-layout.mjs reported a
                   clean board. A fixture that cannot produce the shape cannot defend it. */
                { rank: 99, public_tag: "midwaystay909", display_name: "Midway Mainstay", avatar_id: 11, collection_level: 96, collection_level_gained: 1, trophies: 640, rank_title_key: "rivals.leaderboard.rank_title.099" },
                { rank: 100, public_tag: "sideshow100", display_name: "Sideshow Starter", avatar_id: 5, collection_level: 91, collection_level_gained: 1, trophies: 610, rank_title_key: "rivals.leaderboard.rank_title.100" }
            ];
            /* The Avatars tab. One MUTABLE collection shared by the read and the equip write,
               so committing a face is visible to the next read exactly as it is on the server.
               Ten owned faces across every rail that can grant one, so the grid wraps past a
               single row and all six provenance captions are exercised -- an unknown source
               renders no caption, so a list carrying one rail would leave five unmeasured.
               The referral row is the D-135 addition: the caption a grid measured in twenty-two
               locales is the one a locale can set two or three times longer than English, and a
               rail absent from this list is measured in none of them. */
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
                    /* the match renderer's switch as the server now sends it (a kill between two matches reaches the next
                       one through the boot payload refreshAfterMatch adopts) */
                    ...(fixture.matchRenderer !== undefined ? { match_renderer: fixture.matchRenderer } : {}),
                    /* RivalsBootstrapData.FriendlyWaitingCount: the Home Challengers badge at boot. */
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
                                /* PQA-001: a faulted attempt is resumable, apart from terminal, until its deadline,
                                   and the row carries the request whose exact replay resumes it. */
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
                                // RivalsPendingPurchaseRecoveryItem names the offer and the rail.
                                offer_id: intent.offer_id,
                                payment_method: intent.payment_method || null,
                                // ...and the page of a hosted checkout that is still open and unpaid.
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
                /* RivalsLoadoutsData: the summary rides with the list, as it does on the server. */
                "GET /rivals/loadouts": { summary: inventory.summary, loadouts: inventory.loadouts },
                "GET /rivals/inbox": inbox,
                "GET /rivals/chests": chests,
                "GET /rivals/notifications/settings": notifications,
                "GET /rivals/season-road": season,
                "GET /rivals/rewards/meters": fixture.rewardMeters,
                /* The state the prize panel was worst at: on the roster but with no Trophy
                   change, so unranked and paid nothing. It has to reach adaptTournament for real --
                   overriding the adapted board afterwards would exercise the render and leave the
                   arithmetic that drew a full bar at zero completely untested. */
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
                    /* A whole road's rewards (the live arena road is 140), for the off-match freeze lab. */
                    ...(Array.isArray(fixture.trophyRoadRewards) ? { rewards: fixture.trophyRoadRewards } : {})
                },
                "GET /rivals/collection-road": collectionRoadState,
                /* The Avatars tab. Nine owned faces across every rail that can grant one, so the
                   grid wraps past one row and every provenance caption is exercised in whatever
                   locale the sweep is running -- an unknown source renders no caption, so a list
                   that only carried one rail would leave four of the five strings unmeasured. */
                "GET /rivals/avatars": fixtureAvatars
            };
            if (key === "POST /rivals/matchmaking/queue") {
                fixture.queueAdmissionCount += 1;
                /* `?queue_hold=1` holds the queue answer until a suite releases it
                   (`__harness.releaseQueue()`), which is how a First Show board drawn before its
                   lesson exists is staged and played on (onboarding rethink, 2026-10-14). */
                if (fixture.queueGate) await fixture.queueGate;
                /* RivalsController.QueueMatch locks the deck in the slot the body names, and a slot with
                   no row -- a deck deleted on another device since this client last read its decks --
                   is refused before any ticket exists (deleting a deck, 2026-09-29). */
                const queuedSlot = Number(body?.loadout_id);
                if (Number.isSafeInteger(queuedSlot) && queuedSlot >= 1 && queuedSlot <= (Number(inventory.summary?.max_loadouts) || 7)
                    && inventory.loadouts.length > 0
                    && !inventory.loadouts.some(row => String(row.loadout_id) === String(queuedSlot))) {
                    return jsonResponse({ ok: false, error: { message_key: "rivals.loadout.not_found", retryable: false } }, 400);
                }
                /* RivalsController.QueueMatch: the First Show of an open chain brings the two steps ahead of it, where its
                   queue says it is the chain's own; any other queue of it is refused while the chain stands on them. */
                if (body?.mode === "tutorial" && body?.tutorial_id === "first_show"
                    && ["welcome", "starter_loadout"].includes(String(fixture.onboarding?.next_step || ""))) {
                    if (!fixture.queueBringsSteps || body?.onboarding !== true) {
                        return jsonResponse({ ok: false, error: { message_key: "rivals.onboarding.tutorial_not_available", retryable: false } }, 400);
                    }
                    fixture.onboarding = projectOnboarding(["welcome", "starter_loadout"]);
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
                        headers: { "content-type": "application/json", "Retry-After": String(fixture.queueRetryAfterSeconds) }
                    });
                }
                /* The lesson the queue asked for, answered as a lesson under `?lesson_summary=1` (see matchSummary). */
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
                    avatar_id: bootstrap.player.avatar_id,
                    idempotent_replay: false
                });
            }
            /* Equip. Mirrors the real endpoint: it authorises on OWNERSHIP, echoes the whole
               collection back, and reports whether the write was a replay. A fixture that just
               said ok:true would let a client adopt whatever it tapped and still look correct,
               which is exactly the bug the suite is written to catch. */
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
                /* Recorded so a suite can prove the request SHAPE, not just its effect. The
                   fixture answers fetch in-page, so nothing outside the page ever sees the
                   call and a Playwright request listener records zero of them. */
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
            /* ---- Bring a Rival. The read is the live object, so a suite mutates
               `window.__harness.referral` and re-enters the route rather than booting a second
               fixture, and the three mutations answer the shapes the client is coded against. */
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
                /* D-134. An authored avatar reward names NO face -- the id is resolved at the
                   claim, against the ids the player does not already own -- so the RECEIPT is the
                   only place the face is ever named. Ladder stops 1 and 10 both pay one, which
                   made this the first reward Bring a Rival ever handed anybody, and echoing
                   `stop.reward` sent the faceless authored line home: the client drew a
                   silhouette over an avatar the player really owns.
                   The grant is recorded per stop and a replay reads that record back rather than
                   falling to the authored line, which is what the server does off the inventory
                   ledger row it wrote. (The server keys its replay on the idempotency hash; this
                   harness keys it, as it always has, on the stop already being taken.)
                   `referralAvatarId` is the face this harness picks, 4307 unless a case names
                   another. */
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
                            /* "referral" since D-135. RivalsAvatarSourceType.Referral is member 8
                               and AvatarSourceName answers it now, so a ladder-won face carries
                               its rail on the wire and the Avatars tab captions it like every
                               other. Until that case existed the honest stub was the EMPTY
                               string, because a fixture may not hand the client a member the
                               server cannot send -- and that is what made the gap invisible. */
                            owned.unshift({ avatar_id: granted, source: "referral" });
                            fixture.avatars.owned_avatar_ids?.unshift(granted);
                        }
                        return { ...item, avatar_id: granted };
                    })
                };
                /* The first claim pays, and names the chests it granted (BuildQueuedChests); the claim of a stop
                   already taken names what it paid and grants nothing. */
                const ladderChests = [];
                if (!replay) {
                    for (const item of ladderReward.items) {
                        if (item.item_type === "coins") inventory.wallet.coins += Number(item.quantity) || 0;
                        if (item.item_type === "gems") inventory.wallet.gems += Number(item.quantity) || 0;
                        if (item.item_type === "chest")
                            ladderChests.push(grantChest(String(item.item_id), [{ item_type: "coins", quantity: 250 }], { source: "referral" }));
                    }
                }
                return envelope({
                    threshold,
                    wallet: walletEnvelope(),
                    reward: ladderReward,
                    queued_chests: ladderChests,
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
                /* A malformed code and an unknown code answer identically, on purpose: a distinct
                   refusal is an oracle for which guesses were even addressable. */
                if (code !== "quietfern203") {
                    return jsonResponse({
                        ok: false,
                        error: { message_key: "rivals.referral.code_not_found", retryable: false }
                    }, 404);
                }
                /* Referred on another device since the screen was read (fixture.referralAttachClosed). */
                if (fixture.referralAttachClosed === true) {
                    fixture.referral.attach = { eligible: false };
                    return jsonResponse({ ok: false, error: { message_key: "rivals.referral.attach_closed", retryable: false } }, 409);
                }
                /* The one thing that closes this door is walking through it: Referrer_Id is
                   write-once, and since the 2026-09-06 ruling nothing else -- no clock, no
                   Trophy ceiling -- can turn `eligible` back off. */
                fixture.referral.attach = { eligible: false };
                /* Signed in and past the First Show (fixture.referralAttachPays), the attach pays the pack itself. */
                const packPaid = fixture.referralAttachPays === true;
                if (packPaid) fixture.payReferral({ coins: 500, chestKey: "encore_chest" });
                fixture.referral.welcome_pack = {
                    state: packPaid ? "granted" : "waiting_identity", from_display_name: "Paper Lantern", from_avatar_id: 88
                };
                bootstrap.referral.state = fixture.referral.welcome_pack.state;
                bootstrap.referral.from_display_name = "Paper Lantern";
                bootstrap.referral.from_avatar_id = 88;
                return envelope(fixture.referral);
            }
            /* Deliberately unfenced: a prepared Telegram message lives minutes, so a replayed
               receipt would hand back an id that has already expired. It carries no
               client_request_id and is named in the controller census as unenrolled. */
            if (key === "POST /rivals/referrals/share-message") return envelope({ message_id: "fixture-prepared-message" });
            if (key === "POST /rivals/social/report") return envelope({
                report_id: "fixture-report",
                public_tag: String(body?.public_tag || ""),
                state: "received",
                idempotent_replay: false
            });
            /* The per-match emote mute, answered as RivalsController.SetRivalEmoteMuteAsync answers
               it: a participant of a live match gets 200 with the value it asked for, stored for
               every later summary of that match; a match that is not live is 409
               `rivals.match.result_not_ready` (not retryable); an unknown match is 404. */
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
            /* The emote order (Collection > Emotes, 2026-10-06), answered as the server contract reads
               (docs/specs/2026-10-06-hype-rivals-emotes-tab-build.md section 1): a client request id is required
               and its replay answers the first answer; the list is forgiving -- ids not owned or unknown are
               dropped and a duplicate keeps its first place -- and the filtered list is stored exactly; an
               unchanged list writes nothing (idempotent_replay); more than 256 ids, a body that is no list and
               the switch off are refused, with the keys RivalsController.SaveEmoteOrder answers them with
               (400 rivals.request.invalid_client_request_id, rivals.request.invalid_body, rivals.match.invalid_emote;
               a lost profile race is 409 rivals.request.in_progress, retryable, which `orderFailure` can stage).
               The answer carries the effective order and the owned list. */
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
            /* ---- Play With Friends: ONE PAIR, READ AND WRITTEN FROM TWO SEATS ----
               Every route below loads the shared row first and commits it after any change, so
               what one browser context does the other one reads. The projections are derived per
               requesting viewer -- `i_sent`, `i_played`, `they_played`, `your_turn`, `your_picks`
               and the presence disclosure all mean the opposite thing on the other side of the
               same row -- which is what makes a sender and a receiver of ONE request able to be
               looking at two different screens.

               The rules are the server's, not a convenience: CanStart wants the peer present and,
               when the tapper is the sender, the receiver to have played; a tap of Play on an open
               Casting Call OPENS the board rather than starting a match; the snake decides whose
               pick it is; and the sixteenth pick raises the curtain. */
            if (key === "GET /rivals/friendly/rivals") {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                return envelope(friendlyListProjection(friendlyViewerTag()));
                });
            }
            /* RivalsController.FriendlyWaiting: the list's first section, counted -- the one number the
               Home Challengers button badges. `friendlyWaitingOverride` lets a suite pin the count
               without staging a whole request. */
            if (key === "GET /rivals/friendly/waiting") {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                const waiting = Number.isInteger(fixture.friendlyWaitingOverride)
                    ? fixture.friendlyWaitingOverride
                    : friendlyListProjection(friendlyViewerTag()).waiting_on_you.length;
                return envelope({ waiting_count: waiting });
                });
            }
            /* RivalsController.FriendlyBlocks (ListBlockedAsync), for the Blocked players page. The one pair
               this fixture carries is the only player the viewer can have blocked, so the list is that
               player while `blocked` holds and empty otherwise -- the same flag that hides the pair
               from the roster above, so the two screens can never disagree. */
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
            /* RivalsController.FriendlyBlock (BlockAsync): the pair this fixture carries is the one player the viewer
               can block, so blocking it raises `blocked`, which hides the pair from the roster and lists it on the
               Blocked page; blocking a player already blocked writes nothing and is still a success. The server also
               ends a request still open between them; the flag already hides the pair here, and no suite reads the
               request after a block. `friendlyBlockRequests` records every call that reached the route. */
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
            /* RivalsController.FriendlyUnblock (UnblockAsync): deleting this viewer's one block row is the
               whole of unblocking, so the pair this fixture carries leaves the Blocked list and comes back
               to the roster with its history. A tag that names nobody blocked deletes nothing and is still
               a success, and a missing request id or an unreadable tag is refused before anything moves.
               `friendlyUnblockRequests` records every call that reached the route. */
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
                /* Holdable like a pick (holdFriendlyRoute): a read of the pair whose answer is still on
                   its way back while the row moves on is how a hint landing during a poll is tested. */
                return friendlyAnswerWithHold(method, route, () => friendlyExclusive(async () => {
                await friendlyLoadRow();
                const peerTag = decodeURIComponent(route.split("/").pop() || "")
                    || fixture.friendly.rival.public_tag;
                /* RivalsController.FriendlyPair settles the board it is about to report. */
                if (friendlySettleBoard().wrote) await friendlyCommitRow();
                return envelope(friendlyPairProjection(friendlyViewerTag(), peerTag));
                }));
            }
            /* Ruling 2: one active request per pair. A Challenge against a pair that already has
               one answers with THAT request and navigate_to_pair rather than creating a second.
               RivalsFriendlyMatchService.CreateAsync (owner request 2026-10-06): when that request is
               the OTHER player's challenge to the viewer, in the mode the viewer asks for, this
               challenge is the viewer's acceptance of it -- the answer to a tap of Play on it, with
               accepted_their_challenge beside it. A challenge in another mode accepts nothing. */
            if (key === "POST /rivals/friendly/requests") {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                const friendly = fixture.friendly;
                const viewerTag = friendlyViewerTag();
                const peerTag = String(body?.public_tag || "");
                if (!peerTag || peerTag === viewerTag) {
                    return refusal("rivals.player.not_found", 404);
                }
                /* RivalsController.RivalsFriendlyRequestEnvelope writes every member on every answer:
                   the acceptance three are false and null unless this challenge accepted theirs. */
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
                /* PQA-105: a match the pair is playing right now stands between them too, so a rematch
                   from the result of an earlier one is answered with the running request. */
                if (friendly.requestId && friendly.state === "live" && friendly.matchId && friendly.matchSettled !== true) {
                    return answer(true);
                }
                /* RivalsFriendlyMatchService.CreateAsync: the cancel cooldown refuses a NEW request only,
                   after the answer above, as a 409 that is not retryable with a Retry-After of the whole
                   seconds left -- RivalsController.FriendlyCooldownRefusal. */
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
                /* Ids only grow, as the server identity does, including past one a suite staged --
                   so a newer request can never carry an older id than the one it replaced. */
                const nextRequestId = Math.max(fixture.friendlyNextRequestId, Number(friendly.requestId || 0) + 1);
                fixture.friendlyNextRequestId = nextRequestId + 1;
                friendly.requestId = String(nextRequestId);
                friendly.state = "open";
                friendly.mode = String(body?.mode || "casting_call");
                /* Sending IS the sender's first tap and NOTHING else has happened yet. This one
                   bit is the whole of owner report 14: until the receiver taps, the sender is
                   `i_played` with `they_played` false, and there is no Play button to draw. */
                friendly.receiverPlayed = false;
                friendly.picks = [];
                /* A Triple Draft deals from its own request's seed and starts with no picks. */
                friendly.tdPicks = [];
                friendly.tdSeed = nextRequestId;
                friendly.open = false;
                /* A new request carries no clock of its own -- nothing of the one it replaced. */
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
                /* Refusing on the state alone is what wedged a settled pair: the row stays live
                   for good, so every Cancel from then on answered "That match has already
                   started" about a match that had finished. Once it is over there is nothing left
                   to cancel, which is the same no-op success the terminal states already give. */
                if (friendlyMatchStillRunning()) {
                    return refusal("rivals.friendly.already_live", 409);
                }
                /* D-145 (RivalsFriendlyMatchService.CancelRequestAsync): a running board is the game,
                   and a player's own cancel of it is refused as a game already started. Only a block
                   or the request's own lifetime can still end one -- friendlyEndUnderThePlayers. */
                const standing = friendlyRequestProjection(viewerTag);
                if (friendlyStateIsActive(friendly.state)
                    && ((standing?.draft?.open === true && standing.draft.complete !== true)
                        || (standing?.triple_draft?.open === true && standing.triple_draft.complete !== true)
                        || (standing?.pick_and_pass?.open === true && standing.pick_and_pass.complete !== true))) {
                    return refusal("rivals.friendly.already_live", 409);
                }
                /* RivalsController.FriendlyCancel answers with the canceller's standing AFTER the cancel,
                   read at the instant the cancel was kept. */
                const cancelNowMs = friendlyCooldownNowMs();
                if (friendly.state === "live") {
                    return envelope({
                        request: friendlyRequestProjection(viewerTag),
                        navigate_to_pair: false,
                        ...friendlyCancelStanding(viewerTag, friendlyPeerTagOf(viewerTag), cancelNowMs)
                    });
                }
                /* Only a cancel that ends a STANDING request counts toward the canceller's cooldown. */
                const endsAStandingRequest = friendlyStateIsActive(friendly.state);
                friendly.state = "cancelled";
                friendly.cancelledByTag = viewerTag;
                if (endsAStandingRequest) {
                    friendlyRecordCancel(viewerTag, friendlyPeerTagOf(viewerTag), friendly.requestId, cancelNowMs);
                }
                /* The server leaves the draft deadline on a cancelled row, so `open` stays as it
                   was; the projection closes the board because the request has ended. */
                await friendlyCommitRow();
                return envelope({
                    request: friendlyRequestProjection(viewerTag),
                    navigate_to_pair: false,
                    ...friendlyCancelStanding(viewerTag, friendlyPeerTagOf(viewerTag), cancelNowMs)
                });
                });
            }
            /* The heartbeat. It renews THIS viewer's lease and answers with the pair request as it
               stands -- which is the floor under the hub hint, and the only thing that advances a
               player whose websocket a proxy ate. Deliberately not fenced by the mutation ledger:
               a lease renewal is idempotent by construction. */
            if (key === "POST /rivals/friendly/presence") {
                return friendlyExclusive(async () => {
                await friendlyLoadRow();
                const friendly = fixture.friendly;
                const viewerTag = friendlyViewerTag();
                const peerTag = String(body?.public_tag || "") || friendlyPeerTagOf(viewerTag);
                /* RivalsController.FriendlyPresence: a block in either direction leaves nobody to tell. */
                if (friendly.blocked === true) return refusal("rivals.player.not_found", 404);
                if (!friendly.presenceByTag) friendly.presenceByTag = {};
                friendly.presenceByTag[viewerTag] = {
                    here: body?.visible === true,
                    in_game: true,
                    last_seen_utc: fixtureServerUtc()
                };
                await friendlyCommitRow();
                return envelope({
                    presence: friendlyPresenceDisclosed(viewerTag) ? friendlyLeaseOf(peerTag) : null,
                    /* The request of the player asked about, as the pair read above has it: this row is the pair of one. */
                    request: peerTag === friendlyPeerTagOf(viewerTag) ? friendlyRequestProjection(viewerTag) : null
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
                /* The row is the newest request, and an id below it names one that request replaced:
                   PickAsync answers a pick on that ended request as a closed board, never with the
                   replacement. */
                if (friendly.requestId && Number(requestKey) < Number(friendly.requestId)) {
                    return refusal("rivals.friendly.draft_closed", 409);
                }
                if (!friendly.requestId
                    || requestKey !== String(friendly.requestId)
                    || (friendly.mode !== "casting_call" && friendly.mode !== "triple_draft" && friendly.mode !== "pick_and_pass")) {
                    return refusal("rivals.friendly.not_found", 404);
                }
                /* The board made its match while the tap was in the air: that match is the answer. */
                if (friendlyMatchStillRunning()) {
                    return envelope({
                        draft: friendlyDraftProjection(viewerTag),
                        triple_draft: friendlyTripleProjection(viewerTag),
                        ...friendlyPickAndPassMember(viewerTag),
                        started: true,
                        match_id: friendly.matchId
                    });
                }
                /* The settle the pick makes first puts back a board one seat never came to. */
                if (friendlyWithdrawOpeningIfDue()) {
                    await friendlyCommitRow();
                    return refusal("rivals.friendly.draft_closed", 409);
                }
                /* Only an OPEN board takes a pick: IsDraftOpen, which also refuses a board nobody
                   has opened -- a pick never opens one. */
                if (!friendlyStateIsActive(friendly.state) || friendly.open !== true) {
                    return refusal("rivals.friendly.draft_closed", 409);
                }
                /* And a held opening takes none until both seats have shown up (owner report 2026-11-05). */
                if (!friendlyOpeningAdmitsPick(viewerTag)) {
                    return refusal("rivals.friendly.draft_closed", 409);
                }
                if (friendly.mode === "triple_draft") return await friendlyTriplePick(viewerTag, card, body);
                if (friendly.mode === "pick_and_pass") return await friendlyPassPick(viewerTag, card, body);
                if ((friendly.picks || []).length >= FRIENDLY_DRAFT_TOTAL_PICKS) {
                    return refusal("rivals.friendly.draft_closed", 409);
                }
                /* The clock picks first, exactly as PickAsync writes them before admitting a tap. */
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
                /* The number of the pick the tapped board stood at (PickAsync): a tap from an earlier turn. */
                const turn = Number(body?.round || 0);
                if (turn && Math.floor(turn / 2) !== Math.floor((picks.length + 1) / 2)) {
                    return refusal("rivals.friendly.draft_closed", 409);
                }
                /* The snake, and the ONE rule the board's own markup already states by drawing a
                   plain div instead of a button on the other seat's turn. RivalsFriendlyStatus
                   .Refused is a 400, which is what the client turns into its refusal copy. */
                if (FRIENDLY_PICK_IS_SENDERS[picks.length] !== viewerIsSender) {
                    return refusal("rivals.friendly.not_your_turn", 400);
                }
                if (!friendly.board.map(Number).includes(card) || picks.includes(card)) {
                    return refusal("rivals.friendly.card_unavailable", 400);
                }
                picks.push(card);
                friendly.picks = picks;
                const complete = picks.length >= FRIENDLY_DRAFT_TOTAL_PICKS;
                /* Eight each, curtain up. The draft IS the acceptance: both of them have been
                   picking, which is the strongest acceptance there is. A match that cannot be
                   admitted leaves the pick written and says why beside a success. A pinned clock
                   moves to a full window from this pick, as the server moves it. */
                const start = complete ? friendlyStartDraftedMatch() : { started: false, refusal: null };
                if (!complete && Number.isFinite(friendly.deadlineUtc)) {
                    friendly.deadlineUtc = fixtureServerUtc(FRIENDLY_DRAFT_PICK_WINDOW_MS);
                }
                await friendlyCommitRow();
                return envelope({
                    draft: friendlyDraftProjection(viewerTag),
                    started: start.started,
                    match_id: start.started ? friendly.matchId : null,
                    start_refusal: start.refusal,
                    start_refusal_reason: start.refusal ? friendly.startRefusalReason ?? null : null
                });
                }));
            }
            /* RivalsController.FriendlyDraftReady: the sender board is on screen. No body, and outside
               the mutation ledger like the heartbeat, since a repeat writes nothing. Answered like a
               pick, with the board as this seat may see it; only the held opening is ever written. */
            if (method === "POST" && /^\/rivals\/friendly\/draft\/[^/]+\/ready$/.test(route)) {
                return friendlyAnswerWithHold(method, route, () => friendlyExclusive(async () => {
                await friendlyLoadRow();
                const friendly = fixture.friendly;
                const viewerTag = friendlyViewerTag();
                const requestKey = decodeURIComponent(route.split("/").at(-2) || "");
                /* An id below the row names a request it replaced: the server answers with that ended
                   request, whose board is closed, and this page holds only the newest row. */
                if (friendly.requestId && Number(requestKey) < Number(friendly.requestId)) {
                    return envelope({ draft: null, triple_draft: null });
                }
                if (!friendly.requestId
                    || requestKey !== String(friendly.requestId)
                    || (friendly.mode !== "casting_call" && friendly.mode !== "triple_draft" && friendly.mode !== "pick_and_pass")) {
                    return refusal("rivals.friendly.not_found", 404);
                }
                /* BoardReadyAsync: past the window this answers the board as it stands (the next read
                   puts it back); inside it the call shows this seat up, and starts the clock once the
                   other seat has shown up too. */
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
                    /* One request id is one upgrade: asked again, the server answers what it answered (its mutation
                       journal keeps the whole answer), and a price that is not the one it would charge now is refused
                       (RivalsCardUpgradeService.IsExactQuoteAuthorization). */
                    const receipts = fixture.upgradeReceipts = fixture.upgradeReceipts || {};
                    const receiptId = String(body?.client_request_id || "");
                    if (receipts[receiptId]) return jsonResponse(JSON.parse(receipts[receiptId]));
                    const row = inventory.cards.find(card => Number(card.card_id) === cardId);
                    if (!row) return refusal("rivals.upgrade.card_not_found", 404);
                    const quote = row.next_upgrade || { required_copies: 0, coin_cost: 0 };
                    if (Number(body?.expected_card_level) !== Number(row.level)
                        || Number(body?.expected_required_copies) !== Number(quote.required_copies || 0)
                        || Number(body?.expected_coin_cost) !== Number(quote.coin_cost || 0)) return refusal("rivals.upgrade.stale_quote", 409);
                    /* Coins short (D-175): the coins it holds and gems for the rest, at the number of gems it was shown. */
                    const coinCost = Number(quote.coin_cost || 0), coinsHeld = Number(inventory.wallet.coins);
                    const coinGems = coinsHeld >= coinCost ? 0 : body?.use_gems_for_missing_coins === true
                        ? Math.ceil((coinCost - coinsHeld) / Number(bootstrap.offers?.coins_per_gem || 15)) : NaN;
                    if (Number.isNaN(coinGems)) return refusal("rivals.upgrade.not_enough_coins", 400);
                    const shownCoinGems = body?.expected_gem_cost_for_missing_coins;
                    if (body?.use_gems_for_missing_coins === true && shownCoinGems !== undefined && Number(shownCoinGems) !== coinGems) return refusal("rivals.upgrade.stale_quote", 409);
                    const before = { ...row, next_upgrade: { ...quote } };
                    /* The Gems route buys the copies the card is short of, so it spends every copy it
                       has plus the quoted Gems; the copies route spends exactly the quoted copies. */
                    const gemsForCopies = body?.use_gems_for_missing_copies === true;
                    /* The Wild Cards route fills the copies the card is short of from the Wild Cards of its
                       rarity, the whole shortfall or nothing (RivalsCardUpgradeService.PlanUpgrade). Asked for with
                       gems as well (Wild Cards + gems, 2026-11-17), it spends every Wild Card it holds up to the
                       shortfall and the gems buy the copies they leave, at the quote's price a copy; the request
                       names the Wild Cards it was shown and another balance is a stale quote. */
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
                    inventory.wallet.gems = Math.max(0, Number(inventory.wallet.gems) - gemsSpent - coinGems);
                    if (wildSpent) inventory.wallet.wild_cards[wildRarity] = Number(inventory.wallet.wild_cards[wildRarity]) - wildSpent;
                    fixture.upgradeCalls.push({ card_id: cardId, level: row.level, client_request_id: String(body?.client_request_id || ""), wild_cards: wildSpent });
                    const receipt = envelope({
                        card_before: before,
                        card_after: { ...row },
                        wallet: inventory.wallet,
                        spent: { coins: Math.min(coinsHeld, coinCost), copies: copiesSpent, gems: gemsSpent + coinGems, wild_cards: wildSpent },
                        idempotent_replay: false
                    });
                    if (receiptId) receipts[receiptId] = await receipt.clone().text();
                    return receipt;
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
            /* Making a deck the active one (owner, 2026-09-24): POST /rivals/loadouts/{id}/activate
               answers the same shape as GET /rivals/loadouts -- the summary naming the active slot
               and every row with its `active` flag -- or refuses with the error key a suite staged. */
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
            /* Deleting a deck (owner, 2026-09-29): POST /rivals/loadouts/{id}/delete, the way
               RivalsController.DeleteLoadout answers it -- the slot must be one the player may own, the
               body names a positive version, slot 1 and the active deck are refused, a version the row
               does not hold is stale, a slot with no row is already deleted, and the answer is the
               GET /rivals/loadouts shape. */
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
            /* The loadout save. It echoes the deck it stored, which is what lets the client confirm an
               equip against something other than the envelope; with `loadoutSaveBlind` it answers the
               empty success the route used to fall through to and stores nothing at all. */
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
                    /* RivalsController.SaveLoadout on a slot that holds no row: the slot must be one
                       the player may own (1..max_loadouts, else invalid_id), `expected_version` 0 or
                       absent means "I expect no row at all" and CREATES it at version 1, and any other
                       version is a claim about a row that does not exist. */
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
                    /* Another device made this slot a moment ago, with a deck of its own. */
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
                /* The row version is a concurrency token and the save is refused when the caller
                   names a different one -- the real behaviour, which the fixture used to omit
                   entirely, so a client that sent no version at all passed here and was refused by
                   production on every single equip. `null`/absent means the caller could not
                   discover a version and asks the server to read it, which production accepts.
                   `loadoutStaleVersionOnce` refuses exactly one save so the resync-and-retry can
                   be exercised without leaving the fixture permanently hostile. */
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
            /* Any tag the board serves resolves to a profile, because the dialog is opened by
               tapping a row and a row the board drew must never open an empty dialog. The viewer
               half is the self row, so the comparison is real rather than symmetric. A player a
               House screen draws (a housemate, a requester, a member of another House page) is a
               real account too, and the server answers any real account by its tag. */
            const publicProfileMatch = method === "GET" && /^\/rivals\/players\/([^/]+)\/profile$/.exec(route);
            if (publicProfileMatch) {
                const tag = decodeURIComponent(publicProfileMatch[1]);
                const housePerson = window.__houseFixture?.state?.people?.[tag];
                /* The rival of the friendly pair is a player like any other: the server answers the profile of any
                   tag, so the pair page's picture opens the card of the player it shows (owner, 2026-10-16). */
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
                    ...(fixture.publicProfileRequestState !== null ? { friendly_request_state: fixture.publicProfileRequestState } : {}),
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
                /* ReplayExistingPurchaseIntentCreationAsync: the exact replay of a request answers its own
                   attempt -- and RESUMES one whose issuance faulted (ResumePurchaseIntentCreationAsync), but
                   only for the same request (IsExactRecoverableIntent) and only until the deadline the fault
                   answered with. Nothing on that path asks a purchase limit. */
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
                /* A NEW request meets the new-purchase limit gate, which counts the slot an attempt still
                   holds, a faulted one included (PQA-001). */
                if (!replay && fixture.purchaseLimitHolder(body?.offer_id)) {
                    return jsonResponse({ ok: false, server_time_utc: fixtureServerUtc(),
                        error: { message_key: "rivals.store.purchase_limit_lifetime", retryable: false } }, 409);
                }
                const paymentMethod = String(body?.payment_method || "");
                if (!replay && paymentMethod === "usdt" && fixture.usdtRefusesEmptyWallet) {
                    return jsonResponse({ ok: false, server_time_utc: fixtureServerUtc(),
                        error: { message_key: "rivals.store.insufficient_usdt_balance", retryable: false } }, 400);
                }
                /* Minted before the provider block because a transfer comment names its own intent
                   now: `RD-<intent>-<authenticator>`. A resumed attempt keeps the id it was struck with. */
                const purchaseIntentId = replay ? Number(replay.purchase_intent_id) : ++fixture.purchaseIntentSequence;
                if (fixture.purchaseIntentIssuanceFaultsRemaining > 0) {
                    fixture.purchaseIntentIssuanceFaultsRemaining -= 1;
                    /* RivalsController keeps a faulted attempt, and its slot, for the same request to resume,
                       and says until when (BuildFaultedIssuanceStatusData): a card checkout while a resumed
                       session could still be given Stripe's thirty-minute minimum, every other rail until the
                       attempt's own expiry an hour after it began. */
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
                // A hosted checkout is offered for the hour RivalsPurchaseService.IntentMinutesToLive names.
                const expiresUtc = fixtureServerUtc(paymentMethod === "gram" || paymentMethod === "usdt"
                    ? fixture.tonConnect.intentWindowMs
                    : hostedCheckout ? 3_600_000 : 60_000);
                const payerAccount = `0:${"1".repeat(64)}`;
                /* Nothing on the client authenticates the trailing group of the transfer comment, but a
                   reference addressing a different intent than the one it ships with would be a shape the
                   server can never produce, which is why the id is minted above. */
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
                    // BuildPurchaseIntentData echoes the locked rail.
                    payment_method: paymentMethod || "gems",
                    currency: body?.currency || "GEMS",
                    price_amount: body?.expected_price_amount ?? 75,
                    expires_utc: expiresUtc,
                    // A resumed attempt is answered as the replay it is (ResumePurchaseIntentCreationAsync).
                    idempotent_replay: !!replay,
                    rewards: { items: [] },
                    provider: chainProvider || (hostedCheckout
                        ? {
                            // CreateProviderPayloadAsync: the provider's page, one per intent.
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
                /* What the server reads now; `holdVerifyAnswers` (above) answers it only when released. */
                const answer = (() => {
                    if (fixture.scenario === "provider_failure_recovery") {
                        return jsonResponse({ ok: false, error: { message_key: "rivals.store.invoice_create_failed", retryable: false } }, 409);
                    }
                    const requestedId = String(body?.purchase_intent_id || "");
                    const requestedIntent = [...fixture.purchaseIntentsByRequest.values()]
                        .find(intent => intent.purchase_intent_id === requestedId);
                    const projectedIntent = fixture.serverPendingPurchases
                        .find(intent => intent.purchase_intent_id === requestedId);
                    /* An intent the server has ended without a grant -- cancelled, or a TON payment the
                       finalized chain proved unpaid -- answers the terminal refusal VerifyRivalsPayment
                       gives, carrying the ended state the client finalizes from. */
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
                // CancelPendingIntentAfterLockedReadAsync ends the intent, so a later bootstrap and
                // verify read it as ended rather than as a payment still in flight. An intent that
                // has already ended is answered as it stands, the way the server replays it; and an
                // issued TON transfer ends as expired (D-138), the state that still settles a payment
                // the wallet had already sent, while every other checkout is cancelled.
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
            if (key === "POST /rivals/onboarding/opening-week/claim") {
                const week = fixture.rewardMeters.opening_week;
                const day = Number(body?.day);
                const gift = OPENING_WEEK_GIFTS[day - 1];
                const active = inventory.loadouts.find(row => row.active || row.is_active) || inventory.loadouts[0];
                const held = () => !!gift?.card && active.card_ids.includes(publicCardId(gift.card));
                if (week && gift && day <= week.taken) {
                    return envelope({
                        day, opening_week: { ...week }, wallet: walletEnvelope(), reward: { items: [] },
                        queued_chests: { chests: [] }, in_deck: held(), idempotent_replay: true
                    });
                }
                if (!week || !gift || day !== week.taken + 1 || week.ready !== true) {
                    return refusal("rivals.opening_week.not_open");
                }
                if (gift.card && !fixture.openingWeekDeckChanged) {
                    active.card_ids = active.card_ids.map(id => id === publicCardId(gift.replaces) ? publicCardId(gift.card) : id);
                    if (!held()) active.card_ids = [...active.card_ids.slice(0, -1), publicCardId(gift.card)];
                }
                const granted = gift.chest ? [grantChest(gift.chest, [{ item_type: "coins", quantity: 112 }])] : [];
                const next = { ...week, taken: day, ready: false };
                if (day < 7) next.opens_at = openingWeekOpensAt(21 * 3_600_000 + 60_000);
                else delete next.opens_at;
                fixture.rewardMeters.opening_week = next;
                return envelope({
                    day, opening_week: next, wallet: walletEnvelope(),
                    reward: { items: [
                        ...(gift.card ? [{ item_type: "card_copies", card_id: publicCardId(gift.card), rarity: "common", quantity: 2, new_unlock: true }] : []),
                        ...(gift.chest ? [{ item_type: "chest", item_id: gift.chest, quantity: 1 }] : [])
                    ] },
                    queued_chests: { chests: granted }, in_deck: held(), idempotent_replay: false
                });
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
                /* No road in a mutation receipt: the server's idempotency ledger is bounded at
                   32 KiB and an authored road is two to three times that, so a receipt carrying
                   one is rolled back and answered as a generic 500. The client re-reads the
                   road's own GET after every claim. The fixture answers the same shape. */
                return envelope({
                    wallet: inventory.wallet,
                    reward: { items: [
                        { item_type: "coins", quantity: 250 },
                        { item_type: "gems", quantity: 7 },
                        { item_type: "card_copies", card_id: publicCardId("rocket_rabbit"), rarity: "common", quantity: 12 }
                    ] }
                });
            }
            /* The Seasonal Road claim (D-197, contract section 6): the stop's coins and gems, once, keyed by season and
               stop; a replay answers idempotent_replay and pays nothing again. */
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
            /* The Collection Road claim, answered the way the server answers it: the rung's own
               authored payload, once, and refused for a rung that is not waiting. */
            if (key === "POST /rivals/collection-road/claim") {
                const level = Number(body?.level);
                const rung = collectionRoadState.milestones.find(row => row.level === level);
                if (!rung) return refusal("rivals.collection_road.milestone_not_found", 404);
                if (!rung.claimable) return refusal("rivals.collection_road.not_claimable");
                fixture.collectionRoadClaimed.add(level);
                return envelope({ wallet: inventory.wallet, reward: rung.reward });
            }
            /* The League as the server answers it (CurrentTournament, TournamentLeaderboard). `summary=true`, the only
               way the client asks it, leaves out the player's own entry, the standings and the prize ladder while the
               standings are live, and says own_played instead; the two pages of a League carry the standings, the own
               entry and the ladder. A payload without a tournament_id is no League the server could name, and keeps
               the whole answer it always had. */
            if (key === "GET /rivals/tournaments/current" && !fixture.tournamentAbsent && tournament.tournament.tournament_id) {
                const whole = dataByRoute[key], played = Number(whole.own_entry?.rank) > 0;
                const live = ["", "intake_open", "active", "ending_soon", "closed_for_scoring", "finalizing"].includes(String(tournament.tournament.state || ""));
                if (!live || url.searchParams.get("summary") !== "true") return envelope({ ...whole, own_played: played });
                const { rank_rewards: _ladder, ...cohort } = whole.tournament;
                return envelope({ ...whole, tournament: cohort, own_entry: null, own_played: played, entries: [] });
            }
            const tournamentPage = /^GET \/rivals\/tournaments\/(\d+)\/leaderboard$/.exec(key);
            if (tournamentPage && !fixture.tournamentAbsent && Number(tournament.tournament.tournament_id) === Number(tournamentPage[1])) {
                const whole = dataByRoute["GET /rivals/tournaments/current"];
                return envelope({ tournament: whole.tournament, entries: whole.entries, own_entry: whole.own_entry });
            }
            /* The League claim, answered the way RivalsController.ClaimTournamentReward answers it: the prize of
               the cohort the path names, once -- the current cohort while its own entry's reward is claimable, or
               the cohort prior_claim names -- and refused for a cohort with nothing to take. */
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
            /* The two inbox writes, answered the way RivalsController answers them. Read all marks
               every message at or below the id the client names and ECHOES that id: the client
               checks its receipt against the echo, so the empty success these used to fall through
               to was a receipt the client refused, and Read all could only ever fail here. */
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
                /* The match row behind the beat (matchRowHasStarted, above): a match that has not started has no runtime. */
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
            /* RivalsController.EmoteHypeMatch, the entitlement-checked REST command an earned emote goes out
               on: accepted, with the accepted emote's absolute expiry. The server pushes the sender's own
               echo only to a hub connection it holds, so this answer is all a sender with no live socket
               hears back. It carries no snapshot here, so an emote never moves a suite's board. */
            if (key === `POST /rivals/matches/${MATCH_ID}/commands/emote`) {
                /* A refusal of the runtime (the cap of a match, the pause between two) is this route's 200 with
                   accepted false and its key (RivalsController.BuildHypeCommandResponse), never an error status. */
                if (fixture.emoteRefusal) {
                    return envelope({ accepted: false, error_key: fixture.emoteRefusal, events: [], match_ended: false, idempotent_replay: false });
                }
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
                    /* RivalsController.MatchResult over the settled row: BuildMatchResultDataAsync plus the
                       delivery LoadForMatchAsync still owes this seat. The summary is built from a row whose
                       social document settlement scrubbed, so it reads unmuted whatever the match said --
                       the payload is the only place the in-match answer survives. */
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
            /* RivalsController.AcknowledgeMatchResult: the render stamp retires this seat's delivery, so
               every later read -- bootstrap, current, result -- stops carrying it. */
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
            /* ---------------------------------------------- CR-shaped economy write flows -------
             *
             * Each of these refuses before it grants, exactly where the server does, so a suite can
             * prove the client echoes the server's quote rather than its own arithmetic: change the
             * price under the client and the mutation is refused, not silently repriced.
             */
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
                /* The mutation filter in front of RivalsController.SkipSeasonTier: a request id it has answered
                   is answered again from what it stored, and charges nothing. A refusal is never stored. */
                const skipReceipts = fixture.skipTierReceipts = fixture.skipTierReceipts || new Map();
                const replayed = skipReceipts.get(String(body?.client_request_id || ""));
                if (replayed) return envelope(replayed);
                const tiers = Math.max(0, Number(body?.tiers) || 0);
                const cost = Number(season.tier_skip_gem_cost) * tiers;
                if (!tiers || !Number.isFinite(cost) || cost <= 0) return refusal("rivals.ui.error_generic", 400);
                if (Number(body?.season_id) !== Number(season.season_id)) return refusal("rivals.store.stale_quote");
                /* A prize unlocked since the sheet was drawn is answered as unlocked, and nothing is sold. */
                if (body?.from_tier !== undefined && Number(body.from_tier) !== Number(season.tier)) {
                    if (Number(body.from_tier) > Number(season.tier)) return refusal("rivals.season_road.threshold_locked");
                    return envelope({ wallet: walletEnvelope(), tiers_skipped: 0, ovation_points: season.ovation_points, gems_spent: 0 });
                }
                if (inventory.wallet.gems < cost) return refusal("rivals.store.insufficient_gems");
                inventory.wallet.gems -= cost;
                /* Up to the last prize and never past it, as RivalsSeasonRoadService.TierSkipAwardPoints
                   awards: past it every credited point is Bonus Vault progress, which gems may not buy.
                   The prize and what the next one still needs are then read off the credit, as
                   TierForPoints and PointsToNextTier answer them -- not stepped by the tiers asked
                   for, which on an odd total stops a prize short of where the credit stands. */
                const skipTierPoints = Math.max(1, Number(season.tier_points) || 1);
                const lastPrize = (season.thresholds || []).reduce((max, row) => Math.max(max, Number(row.progress) || 0), 0);
                const lastPrizePoints = lastPrize * skipTierPoints;
                season.ovation_points += Math.min(tiers * skipTierPoints, Math.max(0, lastPrizePoints - Number(season.ovation_points || 0)));
                season.tier = Math.min(lastPrize, Math.floor(Number(season.ovation_points) / skipTierPoints));
                season.points_to_next_tier = season.tier >= lastPrize ? 0 : (season.tier + 1) * skipTierPoints - Number(season.ovation_points);
                /* `progress` is the raw season WINS counter and the server skip never touches it:
                   RivalsController.SkipSeasonTier moves OvationPoints and SkippedTiers only. This
                   used to copy the points total into it, which is a row the product has never
                   written -- and the exact counter the Bonus Vault reads (QA audit 2026-09-11,
                   ECON-004), so a vault case run after a skip would have measured wins the player
                   never won. */
                for (const threshold of season.thresholds) {
                    if (Number(threshold.progress) <= season.tier) threshold.unlocked = true;
                }
                fixture.economySkips = (fixture.economySkips || 0) + tiers;
                const skipReceipt = { wallet: walletEnvelope(), tiers_skipped: tiers, ovation_points: season.ovation_points, gems_spent: cost, idempotent_replay: false };
                if (body?.client_request_id) skipReceipts.set(String(body.client_request_id), skipReceipt);
                return envelope(skipReceipt);
            }
            /* Last season's vault, claimed through the claim grace against its own season id
               (RivalsController.ClaimBonusVault resolves the season the claim names): answered from
               previous_season.bonus_vault, in the order the route keeps -- the next number, and no more
               than the vault holds today. `priorVaultClaims` records every claim number sent. */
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
            /* RivalsController.ClaimBonusVault, in its order: a vault already granted replays its
               receipt; a vault the road has not opened refuses every new claim as locked; then the
               claim order, the earned count and the daily cap. Every answer is recorded, so a case can
               tell a refusal the client provoked from one it never sent. */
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
                /* A claim that names LAST season (the claim grace) is marked on previous_season, so a road read
                   after it no longer offers it, as the server's would not. Its payload is the prior row's own
                   when a case authored one there, and otherwise this season's row of the same prize. */
                const prior = season.previous_season && Number(body?.season_id) === Number(season.previous_season.season_id)
                    ? season.previous_season : null;
                const current = (season.thresholds || []).find(row => Number(row.progress) === progress);
                const threshold = prior ? (prior.thresholds || []).find(row => Number(row.progress) === progress) : current;
                if (!threshold) return refusal("rivals.season.threshold_not_found", 404);
                if (!threshold.unlocked) return refusal("rivals.season.threshold_locked");
                /* The server normalizes every retired spelling of the paid track onto diamond,
                   so the fixture does too -- a stale client that still says "gold" or "premium"
                   claims the payload those rewards were merged into, it does not 400. */
                const normalized = { free: "free", diamond: "diamond", gold: "diamond", premium: "diamond", pass: "diamond", paid: "diamond" }[track];
                if (normalized === undefined) return refusal("rivals.ui.error_generic", 400);
                const entitlement = normalized === "free" ? 0 : 1;
                /* The refusal the client turns into "Unlock the Diamond Pass": it must name the
                   pass, because that is what the client keys the locked toast on. */
                if (Number((prior || season).pass_tier || 0) < entitlement) return refusal("rivals.season.pass_required");
                const claimedField = { free: "free_claimed", diamond: "diamond_claimed" }[normalized];
                if (threshold[claimedField] === true) return refusal("rivals.season.already_claimed");
                threshold[claimedField] = true;
                const rewardField = { free: "free_reward", diamond: "diamond_reward" }[normalized];
                const authoredReward = threshold[rewardField] || (prior && current?.[rewardField]) || { items: [] };
                /* The server picks WHICH catalogue avatar at the claim and names it on the receipt
                   line; the authored tile names none (D-88, D-133). The harness picks
                   `roadAvatarId` -- 4242 unless a case sets it -- and files it as the server does. */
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
                /* `queued_chests` is read in two shapes by two client paths -- the season claim
                   reads a bare array, the store free-gift claim reads the `/rivals/chests`
                   envelope. That divergence used to be a live hazard and is now absorbed by
                   `chestListOf`, which accepts either; the fixture still answers each route in
                   the shape that route reads, because matching the server is what a fixture is
                   for. No road rides in this receipt: see the trophy-road note above.

                   It answers with only the chests THIS claim granted, never the whole queue:
                   `claimseason` celebrates everything the response names, so a season claim that
                   echoed the standing queue would open the day's match-win chests as if the claim
                   had paid them. (The free-gift path defends itself by diffing the queue around the
                   call; the season path does not.) */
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
                /* A Coin look is one avatar, sold once for good: refused by the lifetime limit, no more on sale once bought, and
                   filed in the avatars the player owns, under the Shop's own rail. */
                const look = (offer.rewards?.items || []).find(item => item.item_type === "avatar");
                if (offer.sold_out === true) return refusal(look ? "rivals.store.purchase_limit_lifetime" : "rivals.store.offer_limit_reached");
                if (inventory.wallet.coins < Number(quoted.amount)) return refusal("rivals.store.insufficient_coins");
                inventory.wallet.coins -= Number(quoted.amount);
                offer.sold_out = true;
                if (look) {
                    offer.available = false;
                    fixtureAvatars.owned_avatars.unshift({ avatar_id: Number(look.item_id), source: "purchase" });
                    fixtureAvatars.owned_avatar_ids.unshift(Number(look.item_id));
                    return envelope({ wallet: walletEnvelope(), reward: { items: [{ ...look, avatar_id: Number(look.item_id) }] }, idempotent_replay: false });
                }
                /* Back to the NUMERIC spec id: `card_offer.card_id` is a slug, but a `card_copies`
                   reward item is a spec ordinal like every other card id on the wire, and the
                   client refuses a reward it cannot resolve. The two spellings meet here. */
                const reward = card
                    ? { items: [{ item_type: "card_copies", card_id: publicCardId(card.card_id), rarity: card.rarity, quantity: card.copies }] }
                    : { items: offer.rewards?.items || [] };
                return envelope({ wallet: walletEnvelope(), reward, idempotent_replay: false });
            }
            if (key === "POST /rivals/store/free-gift/claim") {
                const offer = economyOffer(body?.offer_id);
                /* A free Encore Ladder step (D-175) is claimed on this route too, as RivalsController takes it: only
                   the week's step to take, which the claim marks done and whose next step becomes the one to take.
                   A test seats the week's rows in __harness.store.offers; the fixture's own catalog holds none. */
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
                        /* The receipt lists the chests this claim granted, and a step grants none. */
                        queued_chests: { ...chests, chests: [] },
                        reward: { items: offer.rewards?.items || [] },
                        idempotent_replay: false
                    });
                }
                /* The real refusal is the purchase-limit fence. RivalsPurchaseLimitService
                   counts the reservation and the route answers rivals.store.purchase_limit_day
                   with a 409; modelling a friendlier key here would let the client ship a
                   refusal path the server never takes, which is how a refused daily gift got
                   to keep its live CLAIM button in the field. */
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
                    /* This claim's own chest, never the queue it joins (StoreFreeGift's receipt: appliedReward.QueuedChests). */
                    queued_chests: { ...chests, chests: chests.chests.filter(chest => chest.chest_id === granted.chest_id) },
                    reward: { items: offer.rewards?.items || [] },
                    idempotent_replay: false
                });
            }
            /* The rival forecast (RivalsParkController.Warm, owner 2026-11-28): the cards a test set in
               window.__parkWarmCards ({ card_id, level }), none otherwise; each ask counted in window.__parkWarmAsks. */
            if (method === "GET" && route === "/rivals/park/warm") {
                window.__parkWarmAsks = (window.__parkWarmAsks || 0) + 1;
                /* (window.__parkWarmFail: the next so many asks are refused by the host, as a server going away does) */
                if (window.__parkWarmFail > 0) { window.__parkWarmFail--; return new Response("{\"ok\":false}", { status: 503, headers: { "content-type": "application/json" } }); }
                return envelope({ cards: Array.isArray(window.__parkWarmCards) ? window.__parkWarmCards : [], boss: Array.isArray(window.__parkWarmBoss) ? window.__parkWarmBoss : [] });
            }
            if (Object.hasOwn(dataByRoute, key)) return envelope(dataByRoute[key]);
            return envelope({});
        };
        /* A House scenario decorates the answers of the surfaces that carry House data (the profile
           reads, the leaderboards, the friends lists, the pair page, the notification settings), the
           way the server adds it; every other page keeps these answers exactly (fixture-house.js). */
        if (window.__houseFixture?.decorateFetch) window.fetch = window.__houseFixture.decorateFetch(window.fetch);

        /* `?audio=real` runs the production audio module instead of this recording stub (see
           loadRealAudioModule below); every other page keeps the stub. */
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
            /* A Trick's dialog sounds the rest of the Trick at its moments (CARD DIALOG SEQUENCE in rivals-audio.js). */
            prepareCardDialogSounds(cardId, semantics) { fixture.audioCalls.push({ method: "prepareCardDialogSounds", cardId, semantics: [...(semantics || [])] }); },
            playCardDialogSound(cardId, semantic) { fixture.audioCalls.push({ method: "playCardDialogSound", cardId, semantic, at: performance.now() }); return "played"; },
            stopCardDialogSounds(cardId) { fixture.audioCalls.push({ method: "stopCardDialogSounds", cardId, at: performance.now() }); },
            handleCommerceReceipt(receipt, options) {
                fixture.audioCalls.push({ method: "handleCommerceReceipt", receipt, options });
                return false;
            },
            trigger(name, payload) { fixture.audioCalls.push({ method: "trigger", name, payload }); },
            /* The haptic dispatcher is part of the module's surface: the client pulses directly
               for a refusal, without a cue. A stub missing it turns every failure toast in the
               game into a TypeError, which is how this line came to be written. */
            pulseHaptic(name) { fixture.audioCalls.push({ method: "pulseHaptic", name }); return false; },
            /* Coach Bravo's voice (the onboarding rethink, 2026-10-14): what the First Show asks of it is recorded and
               nothing is played; enabled() answers what the client's own switches say. The real module runs under
               ?audio=real (client.audio.coach-voice). */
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
        /* The daily posters (owner, 2026-11-07): the Diamond Pass poster and the Refer a Rival poster are each drawn once
           a local day for the account (rivals.js, Daily promos). A page that does not name `?promos=1` boots on a day both
           have been drawn already, so a suite about something else never meets a poster over the screen it reads. */
        if (fixtureSearch.get("promos") !== "1") {
            const today = new Date(), day = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
            try { localStorage.setItem("rivals.promo_days.v1", JSON.stringify({ account: String(fixture.bootstrap?.player?.player_id || "9001"), pass: day, refer: day, at: 0 })); } catch {}
        }
        // Must run before rivals.js: Store.load() reads the ledger once, at boot.
        seedRookieCoachLedger();

        /* Startup cut 2 (2026-10-24). `?early_restore=1` runs the head of the production shell before the app, as a
           launch does: its first script, lifted from rivals.html the way client.launch-preloader lifts it, with its
           early authentication started as the preloader starts it (beforePrepare), before any core script loads. A web
           launch with a session then sends its restore from there, through this page's fetch, under the session cookie
           lock, and rivals.js takes the answer. `early_restore_proof=<proof>` stores another proof once that request
           is out (another tab's, so rivals.js builds a request that is not the one sent), and `early_restore_take=old`
           takes the answer the way an app from before the restore does, asking for no restore. A first visit's guest ask
           goes out the same way (step two, 2026-10-25), and `early_restore_take=restore` takes it the way an app of step
           one does, asking for restores only. */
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
            /* `early_restore_app_delay_ms=<ms>` loads the app (and lets an older app take) that long after the head started,
               as a phone does whose rivals.js is still downloading (the launch content warm, 2026-11-01). */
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
        /* The Trick and spawn effects module (2026-11-02) runs before the app, as on a launch whose module landed while
           its init asked for it: the app installs it at init, so every board and card dialog draws its effects as it did
           while they were part of rivals.js. A suite of the module's own absence names `?fx_module=missing` (above). */
        if (!fxModuleWithheld) await loadScript("/js/rivals-route-fx.js");
        await loadScript("/production/rivals.js");
        const exposeProductionApi = document.createElement("script");
        exposeProductionApi.textContent = "window.RR = RR;";
        document.body.appendChild(exposeProductionApi);
        /* Where each scenario's launch lands. Every one is waited for the same way (waitForLanding, above): a launch
           that is slow lands whenever it lands, and only one that never does is called hung. */
        if (telegramRequiredScenario || webSigninRequiredScenario) {
            /* Resolved is a treatment drawn, or Home drawn: never the route alone. App.route reads "home" from the
               app's first frame, before the boot has decided anything, and since 2026-10-12 a startup failure card
               decodes its picture first (up to 250 ms), so a bare route landed this launch before its card. */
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
            /* A launch whose session ended, or whose restore did not get through, lands on its startup card (D-139 account
               follow-up 4): that card is where such a launch is ready. */
            await waitForLanding(() => document.querySelector('#overlay [data-account-surface="gate"]')
                    || document.querySelector('[role="alertdialog"] [data-global-error-action]')
                    || (window.RR?.App?.route === "home" && document.querySelector("[data-act='find']")),
                "account scenario landing: Home, the signed-out screen or a startup card");
        } else if (welcomeScenario && !welcomeAccountCreated()) {
            /* A launch with no account lands on the welcome page (W4, 2026-10-15), which is no route. */
            await waitForLanding(() => document.querySelector("#screen [data-welcome] [data-act='welcomestart']"),
                "production welcome page");
        } else if (firstRunScenario) {
            /* A launch whose account has an open chain lands in the First Show (the welcome page's Start, or a
               relaunch before the lesson is over), whose board is drawn before the lesson exists
               (Match.firstShowPreliveModel). */
            await waitForLanding(() => window.RR?.App?.route === "match"
                    && window.RR?.Match?.training?.id === "first_show"
                    && document.querySelector("#m-board [data-stage], .rd [data-stage]"),
                "production first-run First Show board");
        } else if (deepLinkScenario) {
            await waitForLanding(() => typeof window.RR?.App?.route === "string" && window.RR.App.route !== ""
                    && document.querySelector("#screen .scr-body,[data-act='find']"),
                "production deep-linked screen");
        } else {
            await waitForLanding(() => window.RR?.App?.route === "home" && document.querySelector("[data-act='find']"),
                "production home screen");
        }

        /* The three waits in openMatch are HANG DETECTORS, not contract assertions (QS-NEW-layout-12).
           Between Match.begin() and phase "opening" nothing in the chain waits on a timer: the queue
           POST, matches/current and matchmaking/current are answered in-page at once, the fake hub
           takes Ping, TimeSync, AssetReady and JoinMatch as they come, and onMatchReady sets
           "opening" -- measured 25-50 ms end to end, all of it page work, so it stretches with every
           slowdown the machine applies: 0.3 s with the page CPU slowed 4x, 0.6-2.1 s at 12x, up to
           9.3 s at 24x and 10.3 s at 48x. The only deadline the product sets on this path is the
           asset-ready window, which the harness opens fresh for every queue admission (120 s). So 8 s
           asserted nothing the product promises; it read an overloaded gate as a failure (a
           22-locale walk failed "Timed out waiting for server matchmaking projection" with the
           phase already "opening"). 60 s is six times the slowest run measured and half the asset
           window, so only a stall reaches it, and a stall still fails here, with the phase, the
           transport and the last calls, before the product's own window could mask it. */
        const OPEN_MATCH_HANG_MS = 60_000;
        /* The board stands: the playing screen painted and, behind the VS card, the last of the board's steps done and the
           card let go (rivals.js, THE BOARD PUT UP IN STEPS; for every page whose paint takes PARK_START_APART_MS since
           25 Dec 2026). Before that the screen under the card is unseen and the board's pictures come one by one, so a
           suite that read the board there read half of it. */
        const boardStands = () => {
            const M = window.RR.Match;
            return M.m?.phase === "playing" && !!document.querySelector(".cardgrid") && M._parkHeld !== true && M.root?.style.opacity !== "0";
        };
        fixture.openMatch = async options => {
            /* A suite run with RIVALS_MATCH_RENDERER=gpu (harness-server.mjs; a page whose own URL names the switch waits
               as its suite chooses): the page's stage starts in idle steps and never while a park board is up (the
               renderer's Stage.start), so the match opens once the stage has answered, with any board put away first
               as the match's end does, and its board goes up on the GPU Surface every run. */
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
            await waitFor(boardStands, "production match board", OPEN_MATCH_HANG_MS);
            return snapshot;
        };
        /* The board of a match the client RESUMED at boot (`?live_match=1`): the transport is
           already connecting through Match.resume, so this waits for it and hands the board its
           snapshot exactly as openMatch does after it began a search. Its three waits are the same
           hang detectors as openMatch's, for the same reason: nothing on the path waits on a timer
           of the product's that is shorter, and all of it is page work that stretches with the
           machine. They were 15 s each until 2026-10-12, where openMatch's had been 60 s since
           QS-NEW-layout-12, so a resume slowed past fifteen seconds failed a suite that a search
           slowed as much would have passed; and a resume that does stall says now, as openMatch
           does, where it stood. */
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
            /* (a match gone back to while it runs has no opening card: the client asks to join and waits for the board) */
            await resumeHang(() => ["opening", "playing"].includes(window.RR.Match.m?.phase)
                || connection.invocations.some(call => call.method === "JoinMatch"), "resumed match readiness");
            const snapshot = buildSnapshot(options);
            await connection.emit("Resume", {
                snapshot,
                events: [
                    normalizeEvent({ sequence: 1, timeMs: snapshot.match.timeMs, type: "match_started", detail: "phase5_fixture" }),
                    normalizeEvent({ sequence: 2, timeMs: snapshot.match.timeMs, type: "boundary_processed", detail: "phase5_fixture" })
                ],
                eventWindow: { afterSequence: 0, throughSequence: 2 }
            });
            await resumeHang(boardStands, "resumed match board");
            return snapshot;
        };
        fixture.emitSnapshot = async options => {
            const snapshot = buildSnapshot(options);
            await fixture.connection.emit("Snapshot", snapshot);
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            return snapshot;
        };
        /* The First Show as the server sends it since the onboarding rethink (2026-10-14): a lesson
           snapshot on the lesson's Crowd whose coach overlay names its beat, the holds and the lesson
           clock (the wire contract of the server builder: beat, held, clock_running, clock_zero_ms,
           energy_running, locked_stage_id, with prompt_key and body_key the two sentences of the beat).
           The members are written in the snake_case the normalized overlay carries; buildCoachOverlay
           passes them through. `firstShowOverlay` defaults each beat as the spec stages it: M1, M5, M6
           and M7 held, and the paced staging's Cut beats M4c and M4d (2026-10-15); M4e (first_show_v3,
           2026-10-17) timed, never held; Energy frozen until it arrives at M4; the clock unstarted until M5 and running
           from M8. A case overrides any of it. */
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
            /* 0 until the clock starts, as the server sends it (the learner's first play after the first
               stage is won, or 75 s of match time at the latest). */
            clock_zero_ms: ["m5", "m6", "m7", "m8"].includes(beat) ? 20_000 : 0,
            energy_running: !["m1", "m2", "m3"].includes(beat),
            locked_stage_id: null,
            ...overrides
        });
        fixture.firstShowSnapshot = (beat, options = {}) => {
            const deck = (firstShowLesson?.starter_deck || []).map(Number);
            const quiet = { isOpen: true, winner: "none", blueHypeMilli: 0, redHypeMilli: 0 };
            /* The event cursor of a lesson this page has only just joined is where the transport left it
               (0 on a fresh join), so the snapshot names no event the page has not seen: a sequence past
               the cursor is an event gap, which the transport repairs by joining again. */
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
