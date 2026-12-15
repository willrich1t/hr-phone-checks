/* The phone round's quick probes (match renderer wave, stage 5), run on the round page before the game runs:
   - HRProbes.device(): what this phone and browser are and can do (WebGL 2 or 1, the GPU's name, the compressed
     texture formats, the largest texture, what the page's tools have: service worker, wake lock, battery, event timing).
   - HRProbes.resize(): plan D9's open question. Today's board copies each performer frame with
     createImageBitmap(sheet, frame, {resizeQuality:'high'}) and the new renderer draws it with one bilinear fetch from
     the sheet (shrinking) or a 16-tap Mitchell (enlarging), which match Chromium's copy to within a level or a few. What
     Safari's 'high' is cannot be measured in the cloud. This makes the copy on the phone at D9's scales from three real
     sheets and compares it, in premultiplied 8-bit RGBA, with the renderer's two paths (drawn here with WebGL) and with
     reference kernels in script (box, triangle, Catmull-Rom, Mitchell, Lanczos 2 and 3, each widened by the shrink),
     after tools/perf/renderer-lab/baseline-2026-12-11/performer-filter/run.mjs, on a 160-pixel window of each frame so
     a slow phone finishes in seconds. The answer: per scale band, the mean and largest difference of the renderer's
     path, and the kernel that comes closest. */
(function () {
    "use strict";
    const r2 = v => Math.round(v * 100) / 100;
    function glInfo() {
        const out = { gl: 0, renderer: "", vendor: "", maxTex: 0, astc: false, etc2: false, etc1: false, s3tc: false, pvrtc: false, highp: null, caveat: null };
        for (const [v, name] of [[2, "webgl2"], [1, "webgl"]]) {
            try {
                const c = document.createElement("canvas"); c.width = c.height = 1;
                const gl = c.getContext(name, { failIfMajorPerformanceCaveat: true }) || c.getContext(name);
                if (!gl) continue;
                out.gl = v;
                const d = gl.getExtension("WEBGL_debug_renderer_info");
                out.renderer = String(gl.getParameter(d ? d.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || "").slice(0, 80);
                out.vendor = String(gl.getParameter(d ? d.UNMASKED_VENDOR_WEBGL : gl.VENDOR) || "").slice(0, 40);
                out.maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) | 0;
                out.astc = !!gl.getExtension("WEBGL_compressed_texture_astc");
                out.etc2 = !!gl.getExtension("WEBGL_compressed_texture_etc");
                out.etc1 = !!gl.getExtension("WEBGL_compressed_texture_etc1");
                out.s3tc = !!gl.getExtension("WEBGL_compressed_texture_s3tc");
                out.pvrtc = !!gl.getExtension("WEBGL_compressed_texture_pvrtc") || !!gl.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
                const p = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT); out.highp = !!(p && p.precision > 0);
                try { const c2 = document.createElement("canvas"); out.caveat = !c2.getContext(name, { failIfMajorPerformanceCaveat: true }); } catch (_) {}
                gl.getExtension("WEBGL_lose_context")?.loseContext();
                break;
            } catch (_) {}
        }
        return out;
    }
    function device() {
        const UA = String(navigator.userAgent || "");
        const tgA = /Telegram-Android\/([\d.]+) \(([^;()]*); Android ([\d.]+); SDK (\d+); (LOW|AVERAGE|HIGH)\)/.exec(UA);
        const proxy = window.TelegramWebviewProxy && typeof window.TelegramWebviewProxy.postEvent === "function";
        /* (Telegram iOS and Desktop answer telegram-web-app.js through window.external.notify; Android through the proxy) */
        const tgI = !!(window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.performAction)
            || !!(/iPhone|iPad/.test(UA) && window.external && "notify" in window.external);
        const g = glInfo();
        return {
            ua: UA.slice(0, 220), tg: tgA || proxy ? "android" : tgI ? "ios" : "", tgVersion: tgA ? tgA[1] : "", tgClass: tgA ? tgA[5] : "", tgModel: tgA ? tgA[2] : "",
            screen: [screen.width, screen.height], dpr: r2(devicePixelRatio || 1), page: [innerWidth, innerHeight], cores: navigator.hardwareConcurrency || 0, deviceMemory: navigator.deviceMemory || 0,
            ...g,
            sw: "serviceWorker" in navigator, wakeLock: "wakeLock" in navigator, battery: typeof navigator.getBattery === "function",
            eventTiming: "PerformanceEventTiming" in window, longTask: (() => { try { return PerformanceObserver.supportedEntryTypes.includes("longtask"); } catch (_) { return false; } })(),
            memory: !!(performance && performance.memory), compression: typeof CompressionStream === "function", offscreen: typeof OffscreenCanvas === "function",
            reducedMotion: !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)
        };
    }

    /* ---- the resize probe ---- */
    const premul = d => { const o = new Uint8ClampedArray(d.length); for (let i = 0; i < d.length; i += 4) { const a = d[i + 3] / 255; o[i] = Math.round(d[i] * a); o[i + 1] = Math.round(d[i + 1] * a); o[i + 2] = Math.round(d[i + 2] * a); o[i + 3] = d[i + 3]; } return o; };
    const sinc = x => { if (Math.abs(x) < 1e-7) return 1; x *= Math.PI; return Math.sin(x) / x; };
    const lanc = a => x => { x = Math.abs(x); return x < a ? sinc(x) * sinc(x / a) : 0; };
    const bc = (B, C) => x => { x = Math.abs(x); const x2 = x * x, x3 = x2 * x; if (x < 1) return ((12 - 9 * B - 6 * C) * x3 + (-18 + 12 * B + 6 * C) * x2 + (6 - 2 * B)) / 6; if (x < 2) return ((-B - 6 * C) * x3 + (6 * B + 30 * C) * x2 + (-12 * B - 48 * C) * x + (8 * B + 24 * C)) / 6; return 0; };
    const K = { box: [x => (x >= -.5 && x < .5 ? 1 : 0), .5], triangle: [x => Math.max(0, 1 - Math.abs(x)), 1], catrom: [bc(0, .5), 2], mitchell: [bc(1 / 3, 1 / 3), 2], lanczos2: [lanc(2), 2], lanczos3: [lanc(3), 3] };
    const resize1 = (src, sw, sh, dw, kf, R) => {
        const o = new Float32Array(dw * sh * 4), inv = sw / dw, k = Math.max(1, inv);
        for (let x = 0; x < dw; x++) {
            const c = (x + .5) * inv, lo = Math.max(0, Math.floor(c - R * k)), hi = Math.min(sw - 1, Math.ceil(c + R * k)); const w = []; let ws = 0;
            for (let i = lo; i <= hi; i++) { const v = kf((i + .5 - c) / k); w.push(v); ws += v; }
            for (let y = 0; y < sh; y++) { let r = 0, g = 0, b = 0, a = 0; for (let i = lo; i <= hi; i++) { const v = w[i - lo], p = (y * sw + i) * 4; r += v * src[p]; g += v * src[p + 1]; b += v * src[p + 2]; a += v * src[p + 3]; }
                const q = (y * dw + x) * 4; o[q] = r / ws; o[q + 1] = g / ws; o[q + 2] = b / ws; o[q + 3] = a / ws; }
        }
        return o;
    };
    const transpose = (src, w, h) => { const o = new Float32Array(src.length); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = (y * w + x) * 4, q = (x * h + y) * 4; o[q] = src[p]; o[q + 1] = src[p + 1]; o[q + 2] = src[p + 2]; o[q + 3] = src[p + 3]; } return o; };
    const jsResize = (srcF, sw, sh, dw, dh, name) => { const [kf, R] = K[name]; const h1 = resize1(srcF, sw, sh, dw, kf, R); const t = transpose(h1, dw, sh); const v = resize1(t, sh, dw, dh, kf, R); const b = transpose(v, dh, dw); const o = new Uint8ClampedArray(dw * dh * 4); for (let i = 0; i < o.length; i++) o[i] = Math.round(b[i]); return o; };
    const stats = (a, b, w, h, m) => {
        let max = 0, sum = 0, n = 0;
        for (let y = m; y < h - m; y++) for (let x = m; x < w - m; x++) { const p = (y * w + x) * 4; if (a[p + 3] === 0 && b[p + 3] === 0) continue; let d = 0; for (let c = 0; c < 4; c++) { const e = Math.abs(a[p + c] - b[p + c]); if (e > d) d = e; sum += e; } n++; if (d > max) max = d; }
        return { mean: n ? sum / (4 * n) : 0, max, n };
    };
    /* the renderer's two paths, in GLSL ES 1.00 so a WebGL 1 phone runs it too: one bilinear fetch (mode 0), and the
       Mitchell weights on 16 bilinear fetches over a grid stretched by the shrink (mode 1, the enlarging path) */
    const FS = `precision highp float;
uniform sampler2D uTex; uniform vec2 uTexSize; uniform vec2 uInv; uniform float uDh; uniform int uMode; uniform float uPad;
float bc(float x){ float B=1.0/3.0, C=1.0/3.0; x=abs(x); float x2=x*x,x3=x2*x;
  if(x<1.0) return ((12.0-9.0*B-6.0*C)*x3+(-18.0+12.0*B+6.0*C)*x2+(6.0-2.0*B))/6.0;
  if(x<2.0) return ((-B-6.0*C)*x3+(6.0*B+30.0*C)*x2+(-12.0*B-48.0*C)*x+(8.0*B+24.0*C))/6.0; return 0.0; }
vec4 lin(vec2 c){ return texture2D(uTex,(c+uPad)/uTexSize); }
void main(){ vec2 c=vec2(gl_FragCoord.x,uDh-gl_FragCoord.y)*uInv; vec2 k=max(vec2(1.0),uInv);
  if(uMode==0){ gl_FragColor=lin(c); return; }
  vec2 p=c/k; vec2 tc=floor(p-0.5)+0.5; vec4 s=vec4(0.0); float ws=0.0;
  for(int j=-1;j<=2;j++){ float wy=bc(tc.y+float(j)-p.y); for(int i=-1;i<=2;i++){ float wx=bc(tc.x+float(i)-p.x); s+=wx*wy*lin((tc+vec2(float(i),float(j)))*k); ws+=wx*wy; } }
  gl_FragColor=s/ws; }`;
    function glRig() {
        const c = document.createElement("canvas"); c.width = c.height = 4;
        const gl = c.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true });
        if (!gl) return null;
        const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
        const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 a; void main(){ gl_Position=vec4(a,0.0,1.0); }")); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
        if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
        gl.useProgram(pr); const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const U = n => gl.getUniformLocation(pr, n);
        return { c, gl, U, done() { gl.getExtension("WEBGL_lose_context")?.loseContext(); } };
    }
    const tick = () => new Promise(r => setTimeout(r, 0));
    async function resize(files, onStep) {
        const SCALES = [0.6, 0.72, 0.875, 1.0, 1.04], WIN = 160, PAD = 16;
        if (typeof createImageBitmap !== "function") return { err: "no createImageBitmap" };
        const rig = (() => { try { return glRig(); } catch (e) { return { err: String(e.message || e).slice(0, 80) }; } })();
        const rows = [];
        let highSupported = null;
        for (const file of files) {
            const blob = await (await fetch(file)).blob();
            const sheet = await createImageBitmap(blob);
            /* a window in the middle of the first frame (the frame: the strip's first block, as run.mjs takes it) */
            const fw = Math.min(sheet.width, Math.round(sheet.height * 0.82)), fh = sheet.height;
            const w = Math.min(WIN, fw), h = Math.min(WIN, fh), sx = Math.floor((fw - w) / 2), sy = Math.floor((fh - h) / 2);
            const sc = document.createElement("canvas"); sc.width = w; sc.height = h;
            const sctx = sc.getContext("2d", { willReadFrequently: true }); sctx.drawImage(sheet, sx, sy, w, h, 0, 0, w, h);
            const srcU = premul(sctx.getImageData(0, 0, w, h).data), srcF = new Float32Array(srcU);
            let tex = null, tw = w + 2 * PAD, th = h + 2 * PAD;
            if (rig && rig.gl) {
                const gl = rig.gl, data = new Uint8Array(tw * th * 4);
                for (let y = 0; y < h; y++) data.set(srcU.subarray(y * w * 4, (y + 1) * w * 4), ((y + PAD) * tw + PAD) * 4);
                tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
                for (const [p, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, p, v);
            }
            for (const s of SCALES) {
                onStep && onStep(file, s);
                await tick();
                const dw = Math.round(w * s), dh = Math.round(h * s);
                const copy = async q => { const b = await createImageBitmap(sheet, sx, sy, w, h, { resizeWidth: dw, resizeHeight: dh, resizeQuality: q }); const c = document.createElement("canvas"); c.width = dw; c.height = dh; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(b, 0, 0); b.close?.(); return premul(x.getImageData(0, 0, dw, dh).data); };
                const ref = await copy("high");
                const low = await copy("low");
                const row = { file: file.split("/").pop(), s, w: dw, h: dh, k: {} };
                const sl = stats(ref, low, dw, dh, 4); row.highIsLow = sl.max === 0;
                if (highSupported === null || sl.max > 0) highSupported = sl.max > 0 ? true : highSupported;
                for (const name of Object.keys(K)) { const st = stats(ref, jsResize(srcF, w, h, dw, dh, name), dw, dh, 4); row.k[name] = [r2(st.mean), st.max]; await tick(); }
                if (tex) {
                    const gl = rig.gl; rig.c.width = dw; rig.c.height = dh; gl.viewport(0, 0, dw, dh);
                    gl.uniform1i(rig.U("uTex"), 0); gl.uniform2f(rig.U("uTexSize"), tw, th); gl.uniform2f(rig.U("uInv"), w / dw, h / dh); gl.uniform1f(rig.U("uDh"), dh); gl.uniform1f(rig.U("uPad"), PAD);
                    for (const [mode, name] of [[0, "gl-bilinear"], [1, "gl-mitchell16"]]) {
                        gl.uniform1i(rig.U("uMode"), mode); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
                        const px = new Uint8Array(dw * dh * 4); gl.readPixels(0, 0, dw, dh, gl.RGBA, gl.UNSIGNED_BYTE, px);
                        const flip = new Uint8ClampedArray(dw * dh * 4); for (let y = 0; y < dh; y++) flip.set(px.subarray((dh - 1 - y) * dw * 4, (dh - y) * dw * 4), y * dw * 4);
                        const st = stats(ref, flip, dw, dh, 4); row.k[name] = [r2(st.mean), st.max];
                    }
                }
                rows.push(row);
            }
            if (tex) rig.gl.deleteTexture(tex);
            sheet.close?.();
        }
        rig && rig.done && rig.done();
        /* per band: shrinking (below 1), 1, enlarging (above 1): the renderer's path and the nearest kernel */
        const bands = { shrink: rows.filter(r => r.s < 1), same: rows.filter(r => r.s === 1), grow: rows.filter(r => r.s > 1) };
        const sum = {};
        for (const [band, list] of Object.entries(bands)) {
            if (!list.length) continue;
            const names = Object.keys(list[0].k), agg = {};
            for (const n of names) { let m = 0, x = 0; for (const r of list) { m += r.k[n][0]; x = Math.max(x, r.k[n][1]); } agg[n] = [r2(m / list.length), x]; }
            const best = names.slice().sort((a, b) => agg[a][0] - agg[b][0])[0];
            const ours = band === "grow" ? "gl-mitchell16" : "gl-bilinear";
            sum[band] = { best, bestMean: agg[best][0], ours, oursMean: agg[ours] ? agg[ours][0] : null, oursMax: agg[ours] ? agg[ours][1] : null, all: agg };
        }
        return { rows, sum, highDiffersFromLow: highSupported, gl: rig && rig.gl ? 1 : 0, glErr: rig && rig.err || null };
    }
    /* ---- WebGPU (the storm round, 15 Dec 2026): has the browser a WebGPU adapter, what is it, and does a device come up.
       The game's own storm asks for the high-performance adapter the same way (rivals-route-gpu.js StormGpu); here it
       is asked once, before any match, and its device destroyed at once. Every step bounded: a browser that never
       answers is written down as such. */
    async function webgpu() {
        const out = { has: !!(navigator.gpu && typeof navigator.gpu.requestAdapter === "function"), adapter: 0, fb: null, info: "", device: 0, why: "", ms: 0, maxBuf: 0, wgX: 0, f16: null };
        if (!out.has) { out.why = "nogpu"; return out; }
        const t0 = performance.now();
        const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r("timeout"), ms))]);
        try {
            const a = await within(navigator.gpu.requestAdapter({ powerPreference: "high-performance" }), 5000);
            if (a === "timeout") { out.why = "adapter-timeout"; return out; }
            if (!a) { out.why = "adapter"; return out; }
            out.adapter = 1;
            const i = a.info || {};
            out.fb = a.isFallbackAdapter === true || i.isFallbackAdapter === true ? 1 : 0;
            out.info = [i.vendor, i.architecture, i.device, i.description].filter(Boolean).join(" ").slice(0, 80);
            out.maxBuf = Math.round((a.limits && a.limits.maxStorageBufferBindingSize || 0) / 1048576);
            out.wgX = a.limits && a.limits.maxComputeWorkgroupSizeX || 0;
            out.f16 = a.features && typeof a.features.has === "function" ? (a.features.has("shader-f16") ? 1 : 0) : null;
            const d = await within(a.requestDevice(), 5000);
            if (d === "timeout") { out.why = "device-timeout"; return out; }
            if (!d) { out.why = "device"; return out; }
            out.device = 1;
            try { d.destroy(); } catch (_) {}
        } catch (e) { out.why = "err " + String(e && e.message || e).slice(0, 60); }
        finally { out.ms = Math.round(performance.now() - t0); }
        return out;
    }
    window.HRProbes = { device, resize, webgpu };
})();
