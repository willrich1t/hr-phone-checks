"use strict";
const SCOPE = new URL("./", self.location).pathname;
const EXPORT = "hrtextures1115";
let MAP = null, loading = null;
const load = () => MAP ? Promise.resolve(MAP) : loading || (loading = fetch(SCOPE + "site-manifest.json?" + EXPORT, { cache: "no-cache" })
    .then(r => r.json()).then(m => (MAP = m)).catch(e => { loading = null; throw e; }));
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(load()); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
async function tell(clientId, issue) {
    try { const c = clientId && await self.clients.get(clientId); if (c) c.postMessage({ missing: issue }); } catch (_) {}
}
self.addEventListener("fetch", event => {
    const req = event.request;
    let u;
    try { u = new URL(req.url); } catch (_) { return; }
    if (u.origin !== self.location.origin){event.respondWith(Response.error());return;}
    if(u.pathname.startsWith(SCOPE)||u.pathname.startsWith(new URL("../",self.location).pathname))return;
    event.respondWith((async () => {
        if (req.method !== "GET" && req.method !== "HEAD") return new Response(null, { status: 204 });
        // Only copy names already in the public file list. Never include a query or error text.
        const report = (reason, name) => tell(event.clientId || event.resultingClientId,
            [reason, req.cache === 'only-if-cached' ? 'cache probe' : req.destination || 'fetch', name].filter(Boolean).join(' · '));
        let m;
        try { m = await load(); } catch (_) { await report("manifest unavailable"); return new Response("", { status: 503 }); }
        

        if (Array.isArray(m.hold) && m.hold.indexOf(u.pathname) >= 0) return new Promise(() => {});
        let name = u.pathname;
        if (!Object.hasOwn(m.p, name)) {
            try { name = decodeURIComponent(name); } catch (_) {}
            if (!Object.hasOwn(m.p, name)) {
                await report("outside file list");
                return new Response("", { status: 404 });
            }
        }
        const e = m.p[name];
        const init = { method: req.method, credentials: "same-origin", mode: "same-origin", cache: req.cache, headers: {} };
        const range = req.headers.get("range");
        if (range) init.headers.range = range;
        if (req.cache === "only-if-cached") init.mode = "same-origin";
        let res;
        try { res = await fetch(SCOPE + e.f + u.search, init); }
        catch (err) { if(req.cache==="only-if-cached")return new Response(null,{status:204,headers:{"X-HR-Local-Miss":"1"}}); await report(err?.name==="AbortError" ? "cancelled" : "network failure",name); return new Response("", { status: 502 }); }
        if (!res.ok && res.status !== 206) { await report("HTTP " + res.status, name); return res; }
        const headers = new Headers();
        headers.set("content-type", e.t || res.headers.get("content-type") || "application/octet-stream");
        
        for (const h of ["content-range", "accept-ranges", "etag", "last-modified"]) { const v = res.headers.get(h); if (v) headers.set(h, v); }
        if(e.length&&!range&&res.status===200)headers.set('content-length',String(e.length));
        if(e.c&&req.method==='GET'&&res.status===200){
            let bytes;
            try { bytes=compactKtx(new Uint8Array(await res.arrayBuffer()),e.c); }
            catch (_) { await report("texture read or packing failed",name); return Response.error(); }
            headers.delete('etag');headers.delete('accept-ranges');headers.set('content-length',String(bytes.byteLength));
            return new Response(bytes,{headers});
        }
        return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
    })());
});



function compactKtx(source,plan){
 const [before,width,height,runs]=plan;
 const view=new DataView(source.buffer,source.byteOffset,source.byteLength);
 if(source.length!==before||view.getUint32(64,true)!==before-68)throw Error('bad fixture page');
 const next=new Uint8Array(68+width*height/25*16),head=new DataView(next.buffer);
 next.set(source.subarray(0,84));head.setUint32(36,width,true);head.setUint32(40,height,true);head.setUint32(64,next.length-68,true);
 const body=next.subarray(68);
 for(let n=16;n<body.length;n*=2)body.copyWithin(n,0,n);
 const stride=view.getUint32(36,true)/5;
 for(const [start,end,w,h] of runs)for(let r=0;r<h;r++){
  const from=68+(start+r*stride)*16;
  body.set(source.subarray(from,from+w*16),(end+r*width/5)*16);
 }
 return next;
}
