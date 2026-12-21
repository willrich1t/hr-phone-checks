"use strict";
const SCOPE = new URL("./", self.location).pathname;
const EXPORT = "hrreuse1114";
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
    if (u.origin !== self.location.origin){event.respondWith(Response.error());return;}
    if(u.pathname.startsWith(SCOPE)||u.pathname.startsWith(new URL("../",self.location).pathname))return;
    event.respondWith((async () => {
        if (req.method !== "GET" && req.method !== "HEAD") return new Response(null, { status: 204 });
        let m;
        try { m = await load(); } catch (_) { return new Response("", { status: 503 }); }
        

        if (Array.isArray(m.hold) && m.hold.indexOf(u.pathname) >= 0) return new Promise(() => {});
        const e = m.q[u.pathname + u.search] || m.p[u.pathname] || m.p[decodeURIComponent(u.pathname)];
        if (!e) { await tell(event.clientId || event.resultingClientId, u.pathname); return new Response("", { status: 404 }); }
        const init = { method: req.method, credentials: "same-origin", mode: "same-origin", cache: req.cache, headers: {} };
        const range = req.headers.get("range");
        if (range) init.headers.range = range;
        if (req.cache === "only-if-cached") init.mode = "same-origin";
        let res;
        try { res = await fetch(SCOPE + e.f + u.search, init); }
        catch (err) { if(req.cache==="only-if-cached")return new Response(null,{status:204,headers:{"X-HR-Local-Miss":"1"}}); await tell(event.clientId,u.pathname); return new Response("", { status: 502 }); }
        if (!res.ok && res.status !== 206) { await tell(event.clientId, u.pathname + " " + res.status); return res; }
        const headers = new Headers();
        headers.set("content-type", e.t || res.headers.get("content-type") || "application/octet-stream");
        
        for (const h of ["content-range", "accept-ranges", "etag", "last-modified"]) { const v = res.headers.get(h); if (v) headers.set(h, v); }
        return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
    })());
});
