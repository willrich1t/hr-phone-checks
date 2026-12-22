/* The phone round's service worker (match renderer wave, stage 5). The game asks for its files by absolute path
   (/img/..., /production/..., /harness/..., /js/...), and a GitHub Pages project site lives under /hr-phone-checks/, so
   this answers every same-origin request outside the page's own folder from the export's copy under it
   (site-manifest.json: path -> file and type). Requests inside the folder are not touched. The cache mode the page
   asked for is kept (the picture store's cache-only proof asks with 'only-if-cached'), and so is the query (the
   browser's cache keys on it). A file the export does not hold answers 404 and is reported to the page, which counts
   it in its result. A write the game makes to its server (a fault report, a beacon) answers 204: there is no server.
   A path on the map's hold list is never answered (a provoked step: the game waits on it for the whole match).
   Export 20261222-1430-b. */
"use strict";
const SCOPE = new URL("./", self.location).pathname;
const EXPORT = "20261222-1430-b";
/* (PR 1028's round, 22 Dec 2026: every file is kept in one Cache Storage row both builds' workers read, so each build
   gets its pictures the same way and the network has no part in a step; the round page fills it before the first step) */
const KEPT = "hr-keep-files-1";
let MAP = null, loading = null;
const load = () => MAP ? Promise.resolve(MAP) : loading || (loading = fetch(SCOPE + "site-manifest.json?" + EXPORT, { cache: "no-cache" })
    .then(r => r.json()).then(m => (MAP = m)).catch(e => { loading = null; throw e; }));
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(load()); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
async function tell(clientId, path) {
    try { const c = clientId && await self.clients.get(clientId); if (c) c.postMessage({ missing: path }); } catch (_) {}
}
self.addEventListener("fetch", event => {
    const req = event.request;
    let u;
    try { u = new URL(req.url); } catch (_) { return; }
    if (u.origin !== self.location.origin || u.pathname.startsWith(SCOPE)) return;
    event.respondWith((async () => {
        if (req.method !== "GET" && req.method !== "HEAD") return new Response(null, { status: 204 });
        let m;
        try { m = await load(); } catch (_) { return new Response("", { status: 503 }); }
        /* (a provoked step's folder, the final check 13 Dec: the map's hold list is never answered, so the game waits on
           those files for the whole match; the final review's PB/PB0, the podium pictures) */
        if (Array.isArray(m.hold) && m.hold.indexOf(u.pathname) >= 0) return new Promise(() => {});
        const e = m.q[u.pathname + u.search] || m.p[u.pathname] || m.p[decodeURIComponent(u.pathname)];
        if (!e) { tell(event.clientId || event.resultingClientId, u.pathname); return new Response("", { status: 404 }); }
        const init = { method: req.method, credentials: "same-origin", mode: "same-origin", cache: req.cache, headers: {} };
        const range = req.headers.get("range");
        if (range) init.headers.range = range;
        if (req.cache === "only-if-cached") init.mode = "same-origin";
        const key = new URL(SCOPE + e.f, self.location.origin).href;
        let res = null, kept = null;
        if (!range) { try { kept = await caches.open(KEPT); res = await kept.match(key) || null; } catch (_) { kept = null; res = null; } }
        if (!res) {
            try { res = await fetch(SCOPE + e.f + u.search, init); }
            catch (err) { if (req.cache === "only-if-cached") throw err; return new Response("", { status: 502 }); }
            if (kept && res.status === 200 && req.method === "GET") { try { event.waitUntil(kept.put(key, res.clone()).catch(() => {})); } catch (_) {} }
        }
        if (!res.ok && res.status !== 206) { tell(event.clientId, u.pathname + " " + res.status); return res; }
        const headers = new Headers();
        headers.set("content-type", e.t || res.headers.get("content-type") || "application/octet-stream");
        /* (never content-length: GitHub Pages sends text gzipped, and the stream here is the decoded body) */
        for (const h of ["content-range", "accept-ranges", "etag", "last-modified"]) { const v = res.headers.get(h); if (v) headers.set(h, v); }
        return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
    })());
});
