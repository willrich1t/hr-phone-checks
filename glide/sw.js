/* The match has no network path. Only the setup page can ask for a download, and only
   for files in this export. A failed read invalidates the run, even if the game recovers. */
"use strict";
const ID = "20261221-1723", BASE=self.registration.scope, HERE=new URL(BASE).pathname;
const SHELL = ["index.html","play.html","site-manifest.json","cache-only.js","probes.js","r.html"];
const cacheName="hr-test-"+ID, dataName="hr-phone-assets-v1", missName=cacheName+"-unavailable";
const local=(p)=>new URL(p,BASE).href;
const key=h=>new URL("/hr-phone-checks/verified-v1/"+h,BASE).href;
const sha=async buf=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",buf)),v=>v.toString(16).padStart(2,"0")).join("");
let manifest=null, assets=null;
function load(){
    return manifest || (manifest=caches.open(cacheName).then(c=>c.match(local("site-manifest.json"))).then(r=>r.json()).then(m=>{
        if(m.id!==ID)throw Error("Wrong export");
        return m;
    }).catch(e=>{manifest=null;throw e;}));
}
function files(){return assets || (assets=caches.open(dataName).catch(err=>{assets=null;throw err;}));}
self.addEventListener("install",e=>e.waitUntil((async()=>{
    const c=await caches.open(cacheName);
    for(const p of SHELL){
        const r=await fetch(local(p),{cache:"reload"});
        if(!r.ok||r.redirected)throw Error(p);
        const b=await r.arrayBuffer();
        if(await sha(b)!==HASHES[p])throw Error("Incomplete download "+p);
        await c.put(local(p),new Response(b,{headers:{"Content-Type":r.headers.get("Content-Type")||"application/octet-stream"}}));
    }
    await load();await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
const lookup=(m,p)=>m.q[p]||m.p[p.split("?")[0]]||m.p[decodeURIComponent(p.split("?")[0])];
async function unavailable(path,id){
    try{
        const c=await caches.open(missName);
        await c.put(local("miss/"+encodeURIComponent(path)),new Response(path));
    }catch(_){}
    try{const w=id&&await self.clients.get(id);if(w)w.postMessage({missing:path});}catch(_){}
    return new Response("",{status:503});
}
async function serve(e){
    const r=e.request,u=new URL(r.url),path=u.pathname+u.search;
    try{
        if(r.method!=="GET"&&r.method!=="HEAD")return new Response(null,{status:204});
        if(u.origin!==self.location.origin)return unavailable("outside",e.clientId);
        // Synthetic local lobby. Keep its connectivity check off the wire too.
        if(u.pathname==="/rivals.webmanifest")return new Response("{}",{headers:{"Content-Type":"application/manifest+json"}});
        if(u.pathname==="/health/live"||u.pathname==="/favicon.ico")return new Response(null,{status:204});
        if(u.pathname.startsWith(HERE)){
            const f=u.pathname.slice(HERE.length)||"index.html";
            if(SHELL.includes(f)){
                const hit=await (await caches.open(cacheName)).match(local(f));
                return hit||unavailable("shell/"+f,e.clientId);
            }
        }
        const m=await load(),b=lookup(m,path);
        const hit=b&&await (await files()).match(key(b.h));
        if(!hit||hit.headers.get("x-verified")!==b.h){
            if(r.cache==="only-if-cached")return Response.error();
            return unavailable(b?path:u.pathname,e.clientId);
        }
        const headers=new Headers({"Content-Type":b.t,"Accept-Ranges":"bytes","X-Local":"verified"});
        const range=r.headers.get("range");
        if(range){
            const a=/^bytes=(\d*)-(\d*)$/.exec(range);
            if(!a||!a[1]&&!a[2])return unavailable(path,e.clientId);
            const from=a[1]?Number(a[1]):Math.max(0,b.n-Number(a[2])),end=a[1]&&a[2]?Math.min(b.n-1,Number(a[2])):b.n-1;
            if(from>end)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+b.n}});
            headers.set("Content-Range","bytes "+from+"-"+end+"/"+b.n);
            return new Response(r.method==="HEAD"?null:(await hit.blob()).slice(from,end+1),{status:206,headers});
        }
        return new Response(r.method==="HEAD"?null:hit.body,{headers});
    }catch(_){return unavailable(path,e.clientId);}
}
self.addEventListener("fetch",e=>e.respondWith(serve(e)));
async function checkOne(m,p,retry){
    const b=lookup(m,p),cache=await files();
    if(!b)throw Error("File missing from this export");
    const k=key(b.h);
    let cached=null;
    try{
      cached=await cache.match(k);
      if(cached&&await sha(await cached.arrayBuffer())===b.h&&cached.headers.get("x-verified")===b.h)return 0;
    }catch(_){retry=true;}
    const url=new URL(b.f,BASE);
    if(/\.ktx$|gpu-astc5x5-\d+\.json$/.test(url.pathname))url.search="?v="+b.h.slice(0,16);
    else if(m.q[p])url.search=new URL(p,BASE).search;
    if(url.origin!==self.location.origin||!url.pathname.startsWith("/hr-phone-checks/"))throw Error("Unknown asset");
    const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),120000);
    try{
        const res=await fetch(url,{credentials:"same-origin",cache:(retry||cached)?"reload":"force-cache",redirect:"error",signal:ctl.signal});
        if(!res.ok||res.status!==200)throw Error("File unavailable");
        const bytes=await res.arrayBuffer();
        if(bytes.byteLength!==b.n||await sha(bytes)!==b.h)throw Error("Incomplete file");
        await cache.put(k,new Response(bytes,{headers:{"x-verified":b.h}}));
        return b.n;
    }finally{clearTimeout(timer);}
}
self.addEventListener("message", e=>{
    const port=e.ports[0];if(!port||e.data?.id!==ID||!e.source)return;
    const url=new URL(e.source.url);if(url.origin!==self.location.origin||![HERE,HERE+"index.html"].includes(url.pathname))return;
    e.waitUntil((async()=>{
        const m=await load(),act=e.data.action;
        if(act==="claim"&&url.pathname===HERE+"index.html"&&url.searchParams.has("next")){
            await self.clients.claim();
            return {id:ID};
        }
        if(act==="inventory"){
            const c=await caches.open(missName),missing=(await c.keys()).map(r=>decodeURIComponent(r.url.split("/miss/").pop()));
            return {id:ID,missing,unmapped:missing.some(p=>!lookup(m,p))};
        }
        if(act==="reset")return {ok:await caches.delete(missName)};
        if(act==="check")return {bytes:await checkOne(m,e.data.path,e.data.retry)};
        throw Error("Unknown action");
    })().then(result=>port.postMessage(result),e=>port.postMessage({err:e.name==="QuotaExceededError"?"Free up space and resume.":String(e.message||e.name).slice(0,70)})));
});
const HASHES={"index.html": "ff3f360b46b66cc2d8c9ba76cc4969eaa614baa305927edd309003279bc98509", "r.html": "9a46ef438afb1e6c848052aa794973b6d3213369e2968fb9ec4c7eb76c6c2f7f", "play.html": "4c089480bac22aa27e22a1d64eaeea84d422c12459b2cb9f79506cd05cf10ddf", "site-manifest.json": "76e41721c31c096c97d108bc32b06b4bc224b71b789e09123494990b60a0afda", "cache-only.js": "d903dfe25173980a7e33f1ede1f6b884408c6e89919ea5068233e150ff1ecacb", "probes.js": "4d3e09dd23938c2137bc43453b2c8f7d7dcc3e401c1b8ac8e3391b85d201267c"};
