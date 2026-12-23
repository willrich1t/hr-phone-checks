/* The lighter-matches phone round's service worker. The game asks for its files by absolute path (/img/..., /production/...,
   /harness/..., /js/...), and a GitHub Pages project site lives under /hr-phone-checks/, so this answers those requests
   from the export's copy (site-manifest.json: path -> file and type). The cache mode and the query the page asked with are
   kept. A file the export does not hold answers 404 and is told to the page, which counts it in its result. A write to
   the (absent) server answers 204.
   A request under the site itself is never touched, the other checks' folders among them: this round's map answers most
   pictures from folders published before it (../steps/s/...), and keep/'s worker (22 Dec 2026) looked those addresses up
   in its map when the page read them ahead, found none and answered 404, so its read-ahead kept nothing of them.
   Every file is kept in one Cache Storage row both builds' workers read, filled before the first step, so a step's
   pictures come from the phone and the network has no part in the numbers.
   Export lighter4b-20261223-1335. */
"use strict";
const SCOPE = new URL("./", self.location).pathname, EXPORT = "lighter4b-20261223-1335", KEPT = "hr-lighter4b-20261223-1335";
const SITE = SCOPE.split("/").length > 3 ? "/" + SCOPE.split("/")[1] + "/" : SCOPE;
let MAP = null, loading = null;
/* (the browser stops a worker that has nothing to do and starts it again later: the map is read from the phone then, so
   a line that is down for a moment does not matter) */
const load = () => MAP ? Promise.resolve(MAP) : loading || (loading = (async () => {
    const at = new URL(SCOPE + "site-manifest.json?" + EXPORT, self.location.origin).href; let row = null, res = null;
    try { row = await caches.open(KEPT); res = await row.match(at) || null; } catch (_) { row = null; res = null; }
    if (!res) { res = await fetch(at, { cache: "no-cache" }); if (!res.ok) throw new Error("map " + res.status); if (row) await row.put(at, res.clone()).catch(() => { }); }
    return MAP = await res.json();
})().catch(e => { loading = null; throw e; }));
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(load()); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
async function tell(clientId, path) {
    try { const c = clientId && await self.clients.get(clientId); if (c) c.postMessage({ missing: path }); } catch (_) { }
}
self.addEventListener("fetch", event => {
    const req = event.request;
    let u; try { u = new URL(req.url); } catch (_) { return; }
    if (u.origin !== self.location.origin) return;
    if (u.pathname.startsWith(SITE)) {
        /* (a profiled run's page: the header Chromium's sampling profiler asks for, which GitHub Pages cannot send) */
        if (req.mode === "navigate" && u.pathname.startsWith(SCOPE) && u.searchParams.get("prof") === "1") event.respondWith((async () => {
            const res = await fetch(req.url, { cache: "no-cache", credentials: "same-origin" }), h = new Headers(res.headers);
            h.set("document-policy", "js-profiling"); h.delete("content-encoding"); h.delete("content-length");
            return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
        })());
        return;
    }
    event.respondWith((async () => {
        if (req.method !== "GET" && req.method !== "HEAD") return new Response(null, { status: 204 });
        let m; try { m = await load(); } catch (_) { tell(event.clientId || event.resultingClientId, u.pathname + " no map"); return new Response("", { status: 503 }); }
        const e = m.q[u.pathname + u.search] || m.p[u.pathname] || m.p[decodeURIComponent(u.pathname)];
        if (!e) { tell(event.clientId || event.resultingClientId, u.pathname); return new Response("", { status: 404 }); }
        const key = new URL(SCOPE + e.f, self.location.origin).href, range = req.headers.get("range");
        let res = null, kept = null;
        if (!range) { try { kept = await caches.open(KEPT); res = await kept.match(key) || null; } catch (_) { kept = null; res = null; } }
        if (!res) {
            try { res = await fetch(key + u.search, { method: req.method, credentials: "same-origin", mode: "same-origin", cache: req.cache, headers: range ? { range } : {} }); }
            catch (err) { if (req.cache === "only-if-cached") throw err; tell(event.clientId, u.pathname + " network"); return new Response("", { status: 502 }); }
            if (kept && res.status === 200 && req.method === "GET") { const copy = res.clone(); event.waitUntil(kept.put(key, copy).catch(() => { })); }
        }
        if (!res.ok && res.status !== 206) { tell(event.clientId, u.pathname + " " + res.status); return res; }
        const h = new Headers();
        h.set("content-type", e.t || res.headers.get("content-type") || "application/octet-stream");
        /* (never content-length: GitHub Pages sends text gzipped, and the stream here is the decoded body) */
        for (const k of ["content-range", "accept-ranges", "etag", "last-modified"]) { const v = res.headers.get(k); if (v) h.set(k, v); }
        return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
    })());
});
