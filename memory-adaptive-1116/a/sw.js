"use strict";
const SCOPE = new URL("./", self.location).pathname;
const EXPORT = "hradaptive1116";
let MAP = null, loading = null;
const load = () => MAP ? Promise.resolve(MAP) : loading || (loading = fetch(SCOPE + "site-manifest.json?" + EXPORT, { cache: "force-cache" })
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
        // These paths are immutable and pinned by the two test manifests. The preparation
        // step verified each source and packed B before either game. The v= query is not
        // part of this local cache key. Unlisted assets retain the game's normal requests.
        const art=/^\/img\/rivals\/(park-gpu|park)\/frames\//.test(name);
        const warm=m.local?.[name];
        if(art&&warm){
            let saved;
            try {
                const key=new URL('../art/'+warm[0],self.location).href;
                saved=await caches.match(key,{cacheName:'hr.memory.adaptive.1116.art'});
            }catch(_){}
            if(saved){
                const headers=new Headers(saved.headers);
                headers.set('X-HR-Art','prepared');
                headers.set('Accept-Ranges','bytes');
                if(req.method==='HEAD')return new Response(null,{headers});
                if(!range)return new Response(saved.body,{headers});
                // Preserve single byte ranges on the actual prepared representation.
                const parts=/^bytes=(\d*)-(\d*)$/.exec(range);
                if(parts&&(parts[1]||parts[2])){
                    const size=Number(headers.get('Content-Length'));
                    const lo=parts[1]?Number(parts[1]):Math.max(0,size-Number(parts[2]));
                    const hi=parts[1]&&parts[2]?Math.min(size-1,Number(parts[2])):size-1;
                    if(lo>hi||lo>=size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
                    headers.set('Content-Range','bytes '+lo+'-'+hi+'/'+size);
                    headers.set('Content-Length',String(hi-lo+1));
                    return new Response((await saved.arrayBuffer()).slice(lo,hi+1),{headers,status:206});
                }
                return new Response(saved.body,{headers});
            }
        }
        if(req.signal)init.signal=req.signal;
        let res;
        try { res = await fetch(SCOPE + e.f + u.search, init); }
        catch (err) { if(req.signal?.aborted)return Response.error(); if(req.cache==="only-if-cached")return new Response(null,{status:204,headers:{"X-HR-Local-Miss":"1"}}); await report(err?.name==="AbortError" ? "cancelled" : "network failure",name); return new Response("", { status: 502 }); }
        if (!res.ok && res.status !== 206) { await report("HTTP " + res.status, name); return res; }
        const headers = new Headers();
        if(art)headers.set('X-HR-Art',warm?'evicted':'unprepared');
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
