(() => {
    "use strict";

    const CARDS_URL = "/img/rivals/v2/cards.hype.v2.json";
    const ART_MANIFEST_URL = "/img/rivals/v2/art-order.hype.v2.json";
    const CARDS_ASSET_ID = "content.cards_v2";
    const ART_MANIFEST_ASSET_ID = "content.art_order_v2";
    const MAX_CONTENT_BYTES = 2 * 1024 * 1024;
    const REQUEST_TIMEOUT_MS = 8_000;
    const CARD_ID_PATTERN = /^[a-z0-9]+(?:_[a-z0-9]+)*$/;
    const LOWER_SHA256_PATTERN = /^[0-9a-f]{64}$/;
    const FINAL_ART_PATH_PATTERN = /^img\/rivals\/v2\/final\/static\/c(?:0[1-9]|[1-4][0-9]|5[0-2])-[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/;
    const CARD_TYPES = new Set(["performer", "trick", "attraction"]);
    const SPAWN_ALIASES = Object.freeze({
        bounce_house: Object.freeze(["bouncer"]),
        parade_float: Object.freeze(["marcher"])
    });
    const PIPELINE = Object.freeze({
        renderer: "static_webp",
        format: "webp",
        widthPx: 512,
        heightPx: 512,
        maxEncodedBytes: 204_800,
        alpha: "optional",
        stagePresentation: "same_static_asset"
    });
    let validatedResourcePromise = null;

    function diagnoseArt(code, detail = "") {
        const safeCode = String(code || "art_delivery").replace(/[^a-z0-9_.:-]/gi, "_").slice(0, 96);
        const safeDetail = String(detail || "").replace(/[\r\n\t]+/g, " ").slice(0, 180);
        try { console.info("Hype Rivals art continued without a presentation binding", safeCode, safeDetail); } catch { }
    }

    function load(fetchImpl = window.fetch?.bind(window)) {
        if (validatedResourcePromise) return validatedResourcePromise;
        const pending = loadUncached(fetchImpl).catch(error => {
            if (validatedResourcePromise === pending) validatedResourcePromise = null;
            throw error;
        });
        validatedResourcePromise = pending;
        return pending;
    }

    async function loadUncached(fetchImpl) {
        if (typeof fetchImpl !== "function") throw new Error("v2 content fetch is unavailable");
        const launchAssets = window.HypeRivalsLaunchPreloader;
        const cardsUrl = launchAssets?.assetUrl?.(CARDS_ASSET_ID) || CARDS_URL;
        const artManifestUrl = launchAssets?.assetUrl?.(ART_MANIFEST_ASSET_ID) || ART_MANIFEST_URL;
        const [cardsResource, artResource] = await Promise.all([
            fetchJson(cardsUrl, fetchImpl),
            fetchJson(artManifestUrl, fetchImpl)
        ]);
        const cardDefs = parseCardsDocument(cardsResource.document);
        const artByCardId = parseArtDocumentForRuntime(
            artResource.document,
            cardsResource.document,
            cardsResource.sha256
        );
        const resource = Object.freeze({
            cardsSha256: cardsResource.sha256,
            cardDefs,
            artByCardId
        });
        if (typeof window.CustomEvent === "function" && typeof window.dispatchEvent === "function") {
            window.dispatchEvent(new window.CustomEvent("hype-rivals-v2-art-ready", { detail: resource }));
        }
        return resource;
    }

    async function fetchJson(url, fetchImpl) {
        const runtimeOrigin = window.location?.origin || "https://invalid.local";
        const absolute = new URL(url, runtimeOrigin);
        if (absolute.origin !== runtimeOrigin) {
            throw new Error("v2 content must be same-origin");
        }
        const controller = typeof window.AbortController === "function" ? new window.AbortController() : null;
        let timeoutId = 0;
        const timeout = new Promise((_, reject) => {
            timeoutId = window.setTimeout(
                () => {
                    controller?.abort();
                    reject(new Error(`v2 content timed out: ${url}`));
                },
                REQUEST_TIMEOUT_MS
            );
        });
        try {
            const response = await Promise.race([
                fetchImpl(url, {
                    cache: "force-cache",
                    credentials: "same-origin",
                    headers: { "X-Rivals-Launch-Integrity-Fetch": "1" },
                    ...(controller ? { signal: controller.signal } : {})
                }),
                timeout
            ]);
            if (!response?.ok) throw new Error(`v2 content unavailable: ${url}`);
            const bytes = await Promise.race([response.arrayBuffer(), timeout]);
            if (bytes.byteLength <= 0 || bytes.byteLength > MAX_CONTENT_BYTES) {
                throw new Error(`v2 content size is invalid: ${url}`);
            }
            const subtle = window.crypto?.subtle;
            let sha256 = "";
            if (subtle) {
                const digest = await subtle.digest("SHA-256", bytes);
                sha256 = Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, "0")).join("");
            } else {
                diagnoseArt("art_sha256_unavailable", absolute.pathname);
            }
            const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
            return Object.freeze({ document: JSON.parse(text), sha256 });
        } finally {
            window.clearTimeout(timeoutId);
        }
    }

    function parseCardsDocument(cardsDocument) {
        if (cardsDocument?.version !== "hype.v2"
            || !Array.isArray(cardsDocument?.cards)
            || cardsDocument.cards.length !== 52) {
            throw new Error("incomplete v2 card mirror");
        }
        const cardDefs = new Map();
        for (const [index, card] of cardsDocument.cards.entries()) {
            const cardId = typeof card?.id === "string" ? card.id : "";
            if (!CARD_ID_PATTERN.test(cardId)
                || card?.specNumber !== index + 1
                || !CARD_TYPES.has(card?.type)
                || cardDefs.has(cardId)) {
                throw new Error("invalid v2 card mirror");
            }
            cardDefs.set(cardId, Object.freeze({ ...card }));
        }
        return cardDefs;
    }

    function parseArtDocument(artDocument, cardsDocument, cardsSha256) {
        validateArtHeader(artDocument, cardsSha256);
        if (!Array.isArray(cardsDocument?.cards) || cardsDocument.cards.length !== 52) {
            throw new Error("v2 cards and art mirrors are not byte-bound");
        }
        const artByCardId = new Map();
        for (const [index, entry] of artDocument.cards.entries()) {
            const card = cardsDocument.cards[index];
            const specNumber = index + 1;
            const cardId = typeof entry?.cardId === "string" ? entry.cardId : "";
            const expectedAliases = SPAWN_ALIASES[cardId] || [];
            if (!exactKeys(entry, ["cardType", "cardId", "provenance", "spawnAliases", "specNumber", "static", "status"])
                || !CARD_ID_PATTERN.test(cardId)
                || artByCardId.has(cardId)
                || entry.specNumber !== specNumber
                || card?.specNumber !== specNumber
                || cardId !== card?.id
                || entry.cardType !== card?.type
                || !exactStringArray(entry.spawnAliases, expectedAliases)) {
                throw new Error("invalid v2 art manifest identity");
            }
            if (entry.status === "placeholder") {
                validatePlaceholderEntry(entry, specNumber, cardId);
            } else if (entry.status === "final") {
                validateFinalEntry(entry, specNumber, cardId);
            } else {
                throw new Error("invalid v2 art manifest status");
            }
            const frozen = freezeEntry(entry);
            artByCardId.set(cardId, frozen);
            for (const alias of expectedAliases) {
                if (artByCardId.has(alias)) throw new Error("invalid v2 spawn art alias");
                artByCardId.set(alias, frozen);
            }
        }
        if (artDocument.cards.length !== 52 || artByCardId.size !== 54) {
            throw new Error("incomplete v2 art manifest");
        }
        return artByCardId;
    }

    function parseArtDocumentForRuntime(artDocument, cardsDocument, cardsSha256) {
        try { return parseArtDocument(artDocument, cardsDocument, cardsSha256); }
        catch (error) { diagnoseArt("art_manifest_binding", error?.message); }
        if (!Array.isArray(cardsDocument?.cards) || cardsDocument.cards.length === 0
            || !Array.isArray(artDocument?.cards)) throw new Error("incomplete v2 art manifest");
        const entries = new Map(artDocument.cards.map(entry => [String(entry?.cardId || ""), entry]));
        const artByCardId = new Map();
        for (const card of cardsDocument.cards) {
            const cardId = String(card?.id || "");
            const entry = entries.get(cardId);
            const relativePath = String(entry?.static?.relativePath || "");
            if (!CARD_ID_PATTERN.test(cardId) || !entry || !FINAL_ART_PATH_PATTERN.test(relativePath)
                || relativePath.includes("..") || relativePath.includes("\\")) {
                throw new Error("invalid v2 art manifest identity");
            }
            const expectedAliases = SPAWN_ALIASES[cardId] || [];
            const runtimeEntry = freezeEntry({
                ...entry,
                cardId,
                cardType: card.type,
                specNumber: card.specNumber,
                status: "final",
                static: { ...entry.static, relativePath },
                spawnAliases: [...expectedAliases],
                provenance: entry.provenance && typeof entry.provenance === "object" ? entry.provenance : {}
            });
            artByCardId.set(cardId, runtimeEntry);
            for (const alias of expectedAliases) artByCardId.set(alias, runtimeEntry);
        }
        return artByCardId;
    }

    function validateArtHeader(artDocument, cardsSha256) {
        if (!exactKeys(artDocument, ["$schema", "bindings", "cards", "gameplayVersion", "pipeline", "placeholderPolicy", "schemaVersion"])
            || artDocument.$schema !== "richdog://hype-rivals/art-order.hype.v2.schema.json"
            || artDocument.schemaVersion !== "rivals.art-order.hype.v2"
            || artDocument.gameplayVersion !== "hype.v2"
            || !Array.isArray(artDocument.cards)
            || artDocument.cards.length !== 52) {
            throw new Error("unsupported v2 art manifest");
        }
        const bindings = artDocument.bindings;
        if (!exactKeys(bindings, ["aiProxyArtifactHash", "cardsAuthoritySha256", "editorialContentRebindSha256", "gameplayContentHash", "mechanicsProjectionSha256", "phase4OwnerWaiverSha256"])
            || !lowerSha256(cardsSha256)
            || bindings.cardsAuthoritySha256 !== cardsSha256
            || !lowerSha256(bindings.editorialContentRebindSha256)
            || !lowerSha256(bindings.gameplayContentHash)
            || !lowerSha256(bindings.mechanicsProjectionSha256)
            || !lowerSha256(bindings.phase4OwnerWaiverSha256)
            || !lowerSha256(bindings.aiProxyArtifactHash)) {
            throw new Error("v2 cards and art mirrors are not byte-bound");
        }
        const pipeline = artDocument.pipeline;
        const staticPipeline = pipeline?.static;
        if (!exactKeys(pipeline, ["perCardVideoAllowed", "renderer", "stagePresentation", "static"])
            || !exactKeys(staticPipeline, ["alpha", "format", "heightPx", "maxEncodedBytes", "widthPx"])
            || pipeline.renderer !== PIPELINE.renderer
            || staticPipeline.format !== PIPELINE.format
            || staticPipeline.widthPx !== PIPELINE.widthPx
            || staticPipeline.heightPx !== PIPELINE.heightPx
            || staticPipeline.maxEncodedBytes !== PIPELINE.maxEncodedBytes
            || staticPipeline.alpha !== PIPELINE.alpha
            || pipeline.stagePresentation !== PIPELINE.stagePresentation
            || pipeline.perCardVideoAllowed !== false) {
            throw new Error("unsupported v2 art pipeline");
        }
        const placeholderPolicy = artDocument.placeholderPolicy;
        if (!exactKeys(placeholderPolicy, ["legacyV1PatternsForbidden", "namespace", "provenance"])
            || placeholderPolicy.namespace !== "rivals.hype.v2.placeholder"
            || placeholderPolicy.provenance !== "generated_v2_neutral"
            || !exactStringArray(placeholderPolicy.legacyV1PatternsForbidden, ["Card_[0-9]+.webp", "Loop_[0-9]+.webp"])) {
            throw new Error("unsupported v2 placeholder policy");
        }
    }

    function validatePlaceholderEntry(entry, specNumber, cardId) {
        const cardNumber = String(specNumber).padStart(2, "0");
        const slug = cardId.replaceAll("_", "-");
        const asset = entry.static;
        const provenance = entry.provenance;
        if (!exactKeys(asset, ["assetId", "heightPx", "relativePath", "widthPx"])
            || asset.assetId !== `rivals.hype.v2.placeholder.static.c${cardNumber}.${cardId}`
            || asset.relativePath !== `img/rivals/v2/placeholders/static/c${cardNumber}-${slug}.webp`
            || asset.widthPx !== PIPELINE.widthPx
            || asset.heightPx !== PIPELINE.heightPx
            || !exactKeys(provenance, ["authoringSource", "kind"])
            || provenance.kind !== "generated_placeholder"
            || provenance.authoringSource !== "tools/generate_cards_v2.py") {
            throw new Error("invalid v2 placeholder art entry");
        }
    }

    function validateFinalEntry(entry, specNumber, cardId) {
        const cardNumber = String(specNumber).padStart(2, "0");
        const slug = cardId.replaceAll("_", "-");
        const asset = entry.static;
        const provenance = entry.provenance;
        if (!exactKeys(asset, ["assetId", "encodedBytes", "hasAlpha", "heightPx", "relativePath", "sha256", "widthPx"])
            || asset.assetId !== `rivals.hype.v2.final.static.c${cardNumber}.${cardId}`
            || asset.relativePath !== `img/rivals/v2/final/static/c${cardNumber}-${slug}.webp`
            || !FINAL_ART_PATH_PATTERN.test(asset.relativePath)
            || asset.widthPx !== PIPELINE.widthPx
            || asset.heightPx !== PIPELINE.heightPx
            || !lowerSha256(asset.sha256)
            || !Number.isInteger(asset.encodedBytes)
            || asset.encodedBytes < 1
            || asset.encodedBytes > PIPELINE.maxEncodedBytes
            || typeof asset.hasAlpha !== "boolean"
            || !exactKeys(provenance, ["approvedBy", "approvedUtc", "generationReference", "kind", "previewUri", "sourceUri"])
            || provenance.kind !== "final_asset"
            || !nonBlank(provenance.sourceUri)
            || !nonBlank(provenance.generationReference)
            || !nonBlank(provenance.previewUri)
            || !nonBlank(provenance.approvedBy)
            || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,7})?Z$/.test(provenance.approvedUtc)) {
            throw new Error("invalid v2 final art entry");
        }
    }

    function finalAssetUrl(asset) {
        const relativePath = typeof asset?.relativePath === "string" ? asset.relativePath : "";
        const revision = typeof asset?.sha256 === "string" ? asset.sha256 : "";
        if (!FINAL_ART_PATH_PATTERN.test(relativePath)) return "";
        return lowerSha256(revision) ? `/${relativePath}?v=${revision}` : `/${relativePath}`;
    }

    function cardArtUrl(artByCardId, cardId) {
        if (!(artByCardId instanceof Map)) return "";
        const entry = artByCardId.get(String(cardId || ""));
        return entry?.status === "final" ? finalAssetUrl(entry.static) : "";
    }

    function freezeEntry(entry) {
        return Object.freeze({
            ...entry,
            static: Object.freeze({ ...entry.static }),
            spawnAliases: Object.freeze([...entry.spawnAliases]),
            provenance: Object.freeze({ ...entry.provenance })
        });
    }

    function exactKeys(value, expected) {
        if (!value || typeof value !== "object" || Array.isArray(value)) return false;
        const actual = Object.keys(value).sort();
        const ordered = [...expected].sort();
        return actual.length === ordered.length && actual.every((key, index) => key === ordered[index]);
    }

    function exactStringArray(value, expected) {
        return Array.isArray(value)
            && value.length === expected.length
            && value.every((item, index) => typeof item === "string" && item === expected[index]);
    }

    function lowerSha256(value) {
        return typeof value === "string" && LOWER_SHA256_PATTERN.test(value);
    }

    function nonBlank(value) {
        return typeof value === "string" && /\S/.test(value);
    }

    window.HypeRivalsV2Art = Object.freeze({
        cardsUrl: CARDS_URL,
        manifestUrl: ART_MANIFEST_URL,
        load,
        parseCardsDocument,
        parseArtDocument,
        finalAssetUrl,
        cardArtUrl
    });
})();
