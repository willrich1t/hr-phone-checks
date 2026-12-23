/* What the app around the page costs (README.md). No game, no server: animation frames alone, then a little more work step
   by step, so the same page in Chrome, in Telegram over a quiet chat and in Telegram over a moving chat says what each
   of them leaves for a game. Everything stays in this browser until the tester hands the file over. */
"use strict";
(() => {
    const Q = new URLSearchParams(location.search), $ = id => document.getElementById(id), KEY = "hrHostCost4", SECS = +(Q.get("secs") || 3), QUICK = SECS < 1 ? .2 : 1, TOP = +(Q.get("steps") || 99);
    const tg = window.Telegram?.WebApp, inTelegram = !!tg?.initData || /tgWebApp/u.test(location.hash) || !!window.TelegramWebviewProxy;
    const sleep = ms => new Promise(r => setTimeout(r, ms)), round = (x, d = 1) => +(+x).toFixed(d);
    const stage = $("stage"), bar = $("bar");
    const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
    const save = rows => { try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch { /* a full store: the rows are still on the page */ } };
    let period = 16.7, sink = 0;

    /* frames for ms after a warm-up: [frames a second, median gap, 95th percentile gap, longest gap, percent of the screen's ticks missed, and how
       long after its own time a frame reached the page: the middle one and the 95th percentile] */
    function frames(ms, each = null, warm = 400) {
        warm *= QUICK;
        return new Promise(done => {
            const gaps = [], leads = []; let from = 0, last = 0;
            const tick = ts => {
                if (!from) from = ts;
                if (last && ts - from > warm) { gaps.push(ts - last); leads.push(Math.max(0, performance.now() - ts)); }
                last = ts;
                if (each) each(ts, ts - from > warm);
                if (ts - from < warm + ms) return void requestAnimationFrame(tick);
                gaps.sort((a, b) => a - b); leads.sort((a, b) => a - b); const sum = gaps.reduce((a, b) => a + b, 0), at = p => gaps[Math.min(gaps.length - 1, Math.floor(gaps.length * p))] || 0;
                const ticks = gaps.reduce((a, g) => a + Math.max(1, Math.round(g / period)), 0);
                done({ fps: gaps.length * 1000 / Math.max(1, sum), p50: at(.5), p95: at(.95), max: gaps[gaps.length - 1] || 0, miss: 100 * (1 - gaps.length / Math.max(1, ticks)), lead: leads[leads.length >> 1] || 0, lead95: leads[Math.min(leads.length - 1, Math.floor(leads.length * .95))] || 0 });
            };
            requestAnimationFrame(tick);
        });
    }
    const row = f => [round(f.fps), round(f.p50), round(f.p95), Math.round(f.max), Math.round(f.miss), round(f.lead), round(f.lead95)];

    /* one unit of the page's own work: a fixed sum, so its time says how fast the phone runs the page's thread right now */
    function unit() { let x = 2463534242; for (let i = 0; i < 60000; i++) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; } sink ^= x; }

    let gl = null, canvas = null, program = null, chip = "";
    function makeCanvas(scale) {
        canvas?.remove(); canvas = document.createElement("canvas"); canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
        canvas.width = Math.round(innerWidth * scale); canvas.height = Math.round(innerHeight * scale); stage.appendChild(canvas);
        /* (the game's own context attributes, rivals-route-gpu.js) */
        gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: "low-power" }); if (!gl) return false;
        const info = gl.getExtension("WEBGL_debug_renderer_info"); chip = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)).slice(0, 80);
        const shader = (type, text) => { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); return s; };
        program = gl.createProgram();
        gl.attachShader(program, shader(gl.VERTEX_SHADER, "#version 300 es\nout vec2 v;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));v=p;gl_Position=vec4(p*2.-1.,0.,1.);}"));
        gl.attachShader(program, shader(gl.FRAGMENT_SHADER, "#version 300 es\nprecision mediump float;uniform sampler2D t;uniform vec2 o;in vec2 v;out vec4 c;void main(){c=texture(t,v*3.+o)*.08;}"));
        gl.linkProgram(program); gl.useProgram(program);
        const size = 256, px = new Uint8Array(size * size * 4); for (let i = 0; i < px.length; i++) px[i] = (i * 2654435761 >>> 13) & 255;
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.generateMipmap(gl.TEXTURE_2D);
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.viewport(0, 0, canvas.width, canvas.height);
        return true;
    }
    const at = { o: null };
    function draw(ts, layers) {
        gl.clearColor(.1, .12 + .02 * Math.sin(ts / 200), .27, 1); gl.clear(gl.COLOR_BUFFER_BIT);
        at.o ||= gl.getUniformLocation(program, "o");
        for (let i = 0; i < layers; i++) { gl.uniform2f(at.o, ts / 9000 + i * .13, i * .07); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    }
    const box = () => { const b = document.createElement("div"); b.style.cssText = "position:absolute;left:0;top:45%;width:48px;height:48px;background:#ff8a3d;will-change:transform"; stage.appendChild(b); return b; };
    const veil = () => { const v = document.createElement("div"); v.style.cssText = "position:absolute;inset:0;background:rgba(255,255,255,.02);will-change:transform"; stage.appendChild(v); return v; };
    const bar2 = own => { const b = document.createElement("div"); b.style.cssText = "position:absolute;left:0;right:0;bottom:60px;height:14px;background:#ffd25c;transform-origin:0 0;will-change:transform"; stage.appendChild(b); if (!own) b.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 2800, iterations: Infinity }); return b; };
    function spinner() { const w = new Worker(URL.createObjectURL(new Blob(["let x=1;for(;;){x^=x<<13;x^=x>>>17;x^=x<<5;}"], { type: "text/javascript" }))); return () => w.terminate(); }

    /* the ladder: a step more until the frames fall under 27 a second; [amount, frames a second, ...what the step adds] */
    async function ladder(steps, run) { const out = []; for (const n of steps.slice(0, TOP)) { const r = await run(n); out.push(r); if (r[1] < 27) break; } return out; }
    const highest = (rows, fps) => rows.filter(r => r[1] >= fps).reduce((m, r) => Math.max(m, r[0]), 0);

    /* the short pass leaves out what one place already answers: the sheet is read for its window alone, the full screen for the rest */
    async function pass(name, say, brief) {
        const ms = SECS * 1000, out = { name, size: [innerWidth, innerHeight, round(devicePixelRatio, 2)] }; stage.replaceChildren();
        say("frames alone"); out.idle = row(await frames(ms));
        say("a small moving box"); { const b = box(); out.box = row(await frames(ms, ts => { b.style.transform = `translateX(${(ts / 5) % (innerWidth - 48)}px)`; })); b.remove(); }
        say("a full-screen canvas, low resolution"); if (!brief) { if (!makeCanvas(1)) { out.noGl = 1; return out; } at.o = null; out.low = row(await frames(ms, ts => draw(ts, 1))); }
        say("a full-screen canvas, full resolution"); if (!makeCanvas(devicePixelRatio)) { out.noGl = 1; return out; } at.o = null; out.full = row(await frames(ms, ts => draw(ts, 1)));
        say("two see-through layers over it"); { const v = [veil(), veil()]; out.veils = row(await frames(ms, ts => { draw(ts, 1); for (const e of v) e.style.transform = `translateY(${Math.sin(ts / 300)}px)`; })); for (const e of v) e.remove(); }
        const short = Math.max(700 * QUICK, ms / 3);
        say("more and more drawing"); out.fill = await ladder([2, 4, 6, 8, 12, 16, 24, 32, 48, 64], async n => { const f = await frames(short, ts => draw(ts, n), 300); return [n, round(f.fps), Math.round(f.miss)]; });
        const work = async (n, layers, time) => { let spent = 0, units = 0; const f = await frames(time, (ts, count) => { const t = performance.now(); for (let i = 0; i < n; i++) unit(); if (count) { spent += performance.now() - t; units += n; } draw(ts, layers); }, 300); return [n, round(f.fps), round(spent / Math.max(1, units), 3), Math.round(f.miss)]; };
        say("more and more page work"); out.work = await ladder([1, 2, 4, 8, 16, 24, 32, 48, 64, 96, 128, 192], n => work(n, 1, short));
        /* half of what each could hold at 50 alone, together: a pipeline that runs side by side holds it, one that waits in turn does not */
        const n = Math.max(1, Math.round(highest(out.work, 50) / 2)), layers = Math.max(1, Math.round(highest(out.fill, 50) / 2));
        say("both at half"); out.both = [layers, ...(await work(n, layers, ms))];
        if (brief) { canvas.remove(); canvas = null; say("frames alone, once more"); out.idle2 = row(await frames(ms)); return out; }
        /* a slow board under a small bar that moves by itself (a compositor animation: the browser puts the screen together at the screen's rate,
           board or no board) or with the board's own frames; by turns there and back, once slow by drawing and once by page work */
        const slow = async (n, layers) => { const got = []; for (const own of [false, true, true, false]) { const b = bar2(own); const f = await frames(Math.max(short, ms * .7), ts => { for (let i = 0; i < n; i++) unit(); draw(ts, layers); if (own) b.style.transform = `scaleX(${(ts / 2800) % 1})`; }, 300); b.remove(); got.push(round(f.fps)); } return got; };
        const most = rows => rows[rows.length - 1][0];
        say("slow drawing under a moving bar"); out.beatDraw = [most(out.fill), ...(await slow(0, most(out.fill)))];
        say("slow page work under a moving bar"); out.beatWork = [most(out.work), ...(await slow(most(out.work), 1))];
        /* seven tenths of what each could hold, in five ways, there and back. Plain, as the game does it: page work, drawing, the rest of the page's
           work. Early: the same, and the graphics chip is told to start as soon as the drawing is written. Ahead: the frame draws at once and tells the
           chip to start, and the page's work for the next frame runs when this one has been handed over. Then plain twice more with the processor
           kept from dozing: by a worker that never rests (on a core of its own), or by the page's thread filling its own idle time, a slice at a time. */
        const N = Math.max(3, Math.round(highest(out.work, 50) * .7)), K = Math.max(2, Math.round(highest(out.fill, 50) * .7)), rest = Math.round(N * .3), main = N - rest;
        const timed = { ms: 0, n: 0 }, units = k => { const t = performance.now(); for (let i = 0; i < k; i++) unit(); timed.ms += performance.now() - t; timed.n += k; };
        const channel = new MessageChannel(), filler = new MessageChannel(); let filling = false; channel.port1.onmessage = () => units(main);
        filler.port1.onmessage = () => { if (!filling) return; const t = performance.now(); let x = 1; while (performance.now() - t < .8) for (let i = 0; i < 2000; i++) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; } sink ^= x; filler.port2.postMessage(0); };
        const plain = ts => { units(main); draw(ts, K); units(rest); };
        const ways = { plain, early: ts => { units(main); draw(ts, K); gl.flush(); units(rest); }, ahead: ts => { draw(ts, K); gl.flush(); units(rest); channel.port2.postMessage(0); }, worker: plain, filled: plain };
        out.mix = [K, N]; out.ways = {};
        for (const kind of [...Object.keys(ways), ...Object.keys(ways).reverse()]) {
            say("work and drawing, " + kind); const stop = kind === "worker" ? spinner() : null; if (stop) await sleep(200); if (kind === "filled") { filling = true; filler.port2.postMessage(0); }
            timed.ms = timed.n = 0; const f = await frames(Math.max(short, ms * .6), ways[kind], 300); stop?.(); filling = false; await sleep(60);
            (out.ways[kind] ||= []).push(round(f.fps), round(timed.ms / Math.max(1, timed.n), 3));
        }
        channel.port1.close(); filler.port1.close();
        canvas.remove(); canvas = null; say("frames alone, once more"); out.idle2 = row(await frames(ms));
        return out;
    }

    const post = (name, data) => { try { window.Telegram?.WebView?.postEvent?.(name, false, data); } catch { /* not there */ } };
    async function fullscreen(on) { if (!inTelegram || !tg?.isVersionAtLeast?.("8.0")) return false; if (tg.isFullscreen !== on) { if (on) post("web_app_request_fullscreen", { blur: false }); else tg.exitFullscreen?.(); for (let i = 0; i < 20 && tg.isFullscreen !== on; i++) await sleep(150); await sleep(900); } return tg.isFullscreen === on; }

    async function run() {
        const behind = Q.get("behind") || document.querySelector("input[name=behind]:checked")?.value || "";
        if (inTelegram && !behind) { $("ask").classList.add("miss"); return; }
        document.body.classList.add("running"); let lock = null; try { lock = await navigator.wakeLock?.request("screen"); } catch { /* the screen may go dark */ }
        const seen = { hidden: 0 }, hid = () => { if (document.hidden) seen.hidden += 1; }; document.addEventListener("visibilitychange", hid);
        period = (await frames(1200)).p50 || 16.7;
        const r = { at: new Date().toISOString().slice(0, 16), host: inTelegram ? "telegram" : "browser", behind: inTelegram ? behind : "", tg: inTelegram ? [String(tg?.version || ""), String(tg?.platform || "")] : null, period: round(period, 2), ua: navigator.userAgent.slice(0, 260), cores: navigator.hardwareConcurrency || 0, gb: navigator.deviceMemory || 0, passes: [] };
        const plan = inTelegram && tg?.isVersionAtLeast?.("8.0") ? [["fullscreen", true], ["sheet", false]] : [["page", null]];
        for (const [name, full] of plan) {
            const ok = full === null ? true : await fullscreen(full);
            r.passes.push({ ...(await pass(name, what => { bar.textContent = `${name}: ${what}`; }, name === "sheet")), ok });
        }
        if (inTelegram) await fullscreen(true);
        r.chip = chip; r.hidden = seen.hidden; document.removeEventListener("visibilitychange", hid); try { await lock?.release(); } catch { /* gone */ }
        stage.replaceChildren(); document.body.classList.remove("running"); save([...load(), r].slice(-12)); show();
    }

    const words = { idle: "frames alone", box: "small moving box", low: "canvas, low resolution", full: "canvas, full resolution", veils: "two layers over it", idle2: "frames alone, again" };
    const wayWords = { plain: "as the game does it", early: "the chip told to start early", ahead: "the next frame's page work after the hand-over", worker: "a worker that never rests beside it", filled: "the page's thread fills its idle time" };
    function text(rows) {
        const out = [];
        for (const r of rows) {
            out.push(`${r.at} ${r.host}${r.behind ? ", chat behind: " + r.behind : ""}, screen ${round(1000 / r.period)} a second, ${r.chip || "no WebGL 2"}, ${r.cores} cores, ${r.gb} GB${r.hidden ? ", HIDDEN " + r.hidden + " times" : ""}`);
            for (const p of r.passes) {
                out.push(` ${p.name}${p.ok ? "" : " (Telegram did not change)"} ${p.size.join("x")}`);
                for (const k of Object.keys(words)) if (p[k]) out.push(`  ${words[k].padEnd(24)} ${String(p[k][0]).padStart(5)} fps, ${p[k][4]}% ticks missed, longest ${p[k][3]} ms, handed over after ${p[k][5]} ms (95%: ${p[k][6]})`);
                if (p.fill) out.push(`  drawing   ${p.fill.map(x => `${x[0]}:${x[1]}`).join(" ")}`, `  page work ${p.work.map(x => `${x[0]}:${x[1]}(${x[2]})`).join(" ")}`);
                if (p.both) out.push(`  both at half ${p.both[0]} layers + ${p.both[1]} units: ${p.both[2]} fps (${p.both[3]})`);
                for (const [k, w] of [["beatDraw", "layers"], ["beatWork", "units"]]) if (p[k]) out.push(`  slow by ${p[k][0]} ${w}, a bar moving by itself ${p[k][1]} and ${p[k][4]} fps, with the frames ${p[k][2]} and ${p[k][3]}`);
                if (p.ways) { out.push(`  ${p.mix[0]} layers + ${p.mix[1]} units, five ways, there and back:`); for (const [k, w] of Object.entries(p.ways)) out.push(`    ${wayWords[k].padEnd(48)} ${w[0]} and ${w[2]} fps, a unit ${w[1]} and ${w[3]} ms`); }
            }
        }
        return out.join("\n");
    }
    function show() {
        const rows = load(); $("done").hidden = !rows.length; if (!rows.length) return;
        $("count").textContent = `${rows.length} ${rows.length === 1 ? "test is" : "tests are"} kept in this ${inTelegram ? "Telegram" : "browser"}.`;
        $("table").textContent = text(rows); $("toChrome").hidden = !inTelegram; $("file").hidden = inTelegram;
    }
    /* Telegram's web view has no share sheet and no download: its tests travel to Chrome in the link's hash, short, and leave from there as one file */
    const pack = rows => btoa(unescape(encodeURIComponent(JSON.stringify(rows)))).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
    const unpack = t => JSON.parse(decodeURIComponent(escape(atob(t.replace(/-/gu, "+").replace(/_/gu, "/")))));
    async function zip(rows) { try { const s = new Blob([JSON.stringify(rows)]).stream().pipeThrough(new CompressionStream("deflate-raw")), b = new Uint8Array(await new Response(s).arrayBuffer()); return "z" + btoa(String.fromCharCode(...b)).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, ""); } catch { return "j" + pack(rows); } }
    async function unzip(t) { if (t[0] === "j") return unpack(t.slice(1)); const b = Uint8Array.from(atob(t.slice(1).replace(/-/gu, "+").replace(/_/gu, "/")), c => c.charCodeAt(0)); return JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text()); }
    async function take() { const m = /[#&]add=([\w-]+)/u.exec(location.hash); if (!m) return; try { const have = load(), got = await unzip(m[1]), key = r => r.at + r.host + r.behind; save([...have, ...got.filter(g => !have.some(h => key(h) === key(g)))].slice(-12)); history.replaceState(null, "", location.pathname + location.search); } catch (e) { $("note").textContent = "The tests from Telegram could not be read: " + e.message; } }

    async function handOver() {
        const rows = load(), body = text(rows) + "\n\n" + JSON.stringify(rows), name = `host-test-${new Date().toISOString().slice(0, 16).replace(/[:T]/gu, "-")}.txt`, file = new File([body], name, { type: "text/plain" });
        if (navigator.canShare?.({ files: [file] })) try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === "AbortError") return; }
        const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = name; a.click();
    }
    window.__host = { run, load, text, zip, unzip, ready: false };
    $("start").onclick = run; $("file").onclick = handOver;
    $("toChrome").onclick = async () => { const url = location.origin + location.pathname + "#add=" + await zip(load()); if (tg?.openLink) tg.openLink(url, { try_browser: "chrome" }); else window.open(url, "_blank"); };
    $("clear").onclick = () => { save([]); show(); };
    (async () => {
        try { tg?.ready?.(); tg?.expand?.(); tg?.disableVerticalSwipes?.(); } catch { /* an old Telegram */ }
        $("ask").hidden = !inTelegram || !!Q.get("behind"); if (inTelegram) await fullscreen(true); await take(); show(); window.__host.ready = true; if (Q.get("auto") === "1") run();
    })();
})();
