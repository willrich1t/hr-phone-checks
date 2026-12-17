/* Does this browser keep to its cache when a page asks it to (fetch with cache 'only-if-cached')? The match renderer's
   picture store draws a returning player's figure from today's WebP sheet while its page comes (the WebP stand-in,
   Integration's ruling B of 11 Dec 2026) only where the sheet can be found in the cache without asking the server, so
   this answer decides whether a phone's browser can have the stand-in at all. The picture store's call, two legs, same
   origin as the page:
     A, a miss: a real small file of the page with a query no cache can hold. Refused (a TypeError) means the browser
        kept to its cache; answered 200 means it asked the server (Playwright's WebKit did, 11 Dec).
     B, a hit: the same file fetched plainly and read to its end, 500 ms, then the same call on that address: 200
        expected, and a transfer size of 0 says the cache answered.
   yes: A refused and B answered from the cache; no: A answered by the server; other: anything else (the raw values
   say what). */
window.HRCacheOnly = async function cacheOnly(file) {
    const ask = async url => {
        const t0 = performance.now();
        try {
            const r = await fetch(url, { cache: "only-if-cached", mode: "same-origin", credentials: "same-origin" });
            await r.arrayBuffer().catch(() => null);
            return { out: r.ok ? "server" : "status " + r.status, status: r.status, ms: Math.round((performance.now() - t0) * 10) / 10, name: "" };
        } catch (e) {
            return { out: "cache", status: 0, ms: Math.round((performance.now() - t0) * 10) / 10, name: String(e && e.name || "Error") };
        }
    };
    const word = Math.random().toString(36).slice(2, 10);
    const a = await ask(file + (file.includes("?") ? "&" : "?") + "proof=" + word);
    let b = { status: 0, ms: 0, size: null, out: "" };
    try {
        const plain = new URL(file, location.href).href;
        await (await fetch(plain, { credentials: "same-origin" })).arrayBuffer();
        await new Promise(r => setTimeout(r, 500));
        performance.clearResourceTimings?.();
        const hit = await ask(plain);
        const entry = performance.getEntriesByName(plain).pop();
        b = { status: hit.status, ms: hit.ms, size: entry ? entry.transferSize : null, out: hit.out };
    } catch (e) { b.out = "failed: " + String(e && e.name || "Error"); }
    /* (a miss answered by the server is a plain no; a refused miss with the hit answered is yes) */
    const verdict = a.out === "server" ? "no" : a.out === "cache" && b.status === 200 ? "yes" : "other";
    return { verdict, a, b };
};
