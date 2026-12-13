/* deckcost.js: prices the upper deck's ingredients on the phone itself (match renderer wave, webkit-deck.md sections
   2, 3 and 5). One WebGL canvas over the viewport at the device's own density with the game's deck-path context
   attributes, a full-size 2D "deck" canvas over it, a calm and a busy scene of blended textured quads (the last 15%
   are the deck's layers), and each way of getting the deck's pixels onto the page, timed as the page gets its frames:
     js    the time inside the animation frame callback for the frame's work
     work  "page work after a frame" (the lab's): the callback's start to the arrival of a MessageChannel message
           posted at its start, so it holds the browser's own rendering work after the callback (WebGL present, 2D flush)
   Every variant runs W warm + N measured frames on both loads, in the order given and then in reverse.
   Raw WebGL, nothing third-party, nothing sent anywhere, nothing personal kept. README.md says how to read it.
   Round contract: window.__bareAuto === true starts at once; at the end window.__bareDone(compact) is called. */
(() => {
    "use strict";
    const VERSION = "deckcost-1";
    const Q = new URLSearchParams(location.search);
    const qn = (k, d) => { const v = parseInt(Q.get(k) || "", 10); return v > 0 ? v : d; };
    /* W=15, N=80: 16 variants x 2 loads x 2 orders x 95 frames = 6080 frames, about 100 s at 60 Hz plus the slow ones,
       160 measured frames a variant and load (the brief's W=40, N=150 would take over three minutes) */
    const WARM = qn("warm", 15), N = qn("n", 80);
    /* ?gl=1 forces WebGL 1 (to test the page's WebGL 1 path) */
    const FORCE_GL1 = Q.get("gl") === "1";
    /* holesM (not in the brief): the one pass with the deck leaving the M patches out and nothing else, the GPU-side
       price every patch variant (readS/M/L, the three split ones, drawS/M, pboM) pays on top of 'none' */
    const NAMES = ["none", "finish", "read1", "readS", "readM", "readL", "readM-only", "convM-only", "putM-only", "holesM", "copy", "drawS", "drawM", "bitmap", "pboM", "put2d"];
    const pick = (Q.get("variants") || "").split(",").filter(s => NAMES.includes(s));
    const RUN = pick.length ? NAMES.filter(n => pick.includes(n)) : NAMES;
    const LOADS = ["calm", "busy"];
    /* the frame number of the picture a check holds on screen (any variant draws the same scene at the same number) */
    const HOLD_F = 1000;
    /* 24 equal patches: S 64x42 (64.5k px, 0.26 MB), M 128x85 (261k px, 1.04 MB), L 208x140 (699k px, 2.8 MB) */
    const NP = 24, PATCH = { S: [64, 42], M: [128, 85], L: [208, 140] };
    const ATTRS = { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: "low-power", desynchronized: false };
    const $ = id => document.getElementById(id);
    const r1 = x => (typeof x === "number" && isFinite(x)) ? Math.round(x * 10) / 10 : null;
    const errText = e => String((e && e.message) || e).slice(0, 160);
    const rafP = fn => new Promise(res => requestAnimationFrame(ts => { if (fn) fn(ts); res(ts); }));
    const sleep = ms => new Promise(res => setTimeout(res, ms));
    class Skip extends Error { }

    /* ---------- the scene ---------- */
    function rng(seed) { return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

    /* quads in device pixels, top-left origin; tex 0 sprite, 1 panel, 2 / 3 the two render targets. Ranges are drawn in
       order, one draw call each: lower first, then the deck (the last 15% of the quads) */
    function buildScene(load, W, H) {
        const busy = load === "busy", rnd = rng(busy ? 7 : 3), quads = [], lower = [], deck = [], rtt = busy ? [[], []] : null;
        const S = Math.min(W, H) / 1170;
        const grp = (ranges, tex, n, make) => { const s = quads.length; for (let i = 0; i < n; i++) quads.push(make()); ranges.push({ s, n, tex }); };
        const q = (bx, by, w, h, ax, ay, sp, sc, rgb, a) => ({ bx, by, w, h, ax, ay, sp, sc, ph: rnd() * 6.2832, r: rgb[0] * a, g: rgb[1] * a, b: rgb[2] * a, a });
        const hue = () => [0.45 + 0.55 * rnd(), 0.35 + 0.65 * rnd(), 0.35 + 0.65 * rnd()];
        grp(lower, 1, 1, () => q(W / 2, H / 2, W * 1.04, H * 1.04, 6, 6, 0.01, 0, [0.55, 0.6, 0.7], 0.94));
        if (busy) {
            grp(lower, 2, 1, () => q(W * 0.32, H * 0.36, W / 2, H / 2, 40 * S, 30 * S, 0.02, 0.02, [1, 1, 1], 0.9));
            grp(lower, 3, 1, () => q(W * 0.68, H * 0.64, W / 2, H / 2, 40 * S, 30 * S, 0.017, 0.02, [1, 1, 1], 0.9));
        }
        grp(lower, 1, busy ? 6 : 2, () => q(W * (0.2 + 0.6 * rnd()), H * (0.15 + 0.7 * rnd()), W * (0.5 + 0.2 * rnd()), H * (0.2 + 0.1 * rnd()), 60 * S, 50 * S, 0.01 + 0.02 * rnd(), 0.05, hue(), 0.45));
        grp(lower, 0, busy ? 300 : 40, () => { const z = (60 + 200 * rnd()) * S; return q(W * rnd(), H * rnd(), z, z, (20 + 80 * rnd()) * S, (20 + 80 * rnd()) * S, 0.02 + 0.05 * rnd(), 0.1, hue(), 0.6 + 0.4 * rnd()); });
        grp(lower, 1, busy ? 30 : 8, () => q(W * rnd(), H * rnd(), (100 + 200 * rnd()) * S, (50 + 70 * rnd()) * S, 30 * S, 20 * S, 0.02 + 0.03 * rnd(), 0.04, hue(), 0.85));
        /* the deck: a big see-through glow over nearly all of the screen (an effect), medium panels, the figures in the air */
        grp(deck, 0, 1, () => q(W / 2, H / 2, W * 1.7, H * 1.15, 50 * S, 80 * S, 0.013, 0.03, [0.95, 0.35, 0.85], 0.4));
        if (busy) grp(deck, 1, 4, () => q(W * (0.2 + 0.6 * rnd()), H * (0.2 + 0.6 * rnd()), W * (0.3 + 0.2 * rnd()), H * (0.1 + 0.1 * rnd()), 80 * S, 60 * S, 0.02 + 0.02 * rnd(), 0.08, hue(), 0.5));
        grp(deck, 0, busy ? 55 : 8, () => { const z = (120 + 240 * rnd()) * S; return q(W * rnd(), H * rnd(), z, z, (40 + 120 * rnd()) * S, (40 + 120 * rnd()) * S, 0.03 + 0.05 * rnd(), 0.12, hue(), 0.75 + 0.25 * rnd()); });
        /* two render-to-texture passes of a quarter of the screen each, drawn above as the quads of tex 2 and 3 */
        if (busy) for (const k of [0, 1]) grp(rtt[k], 0, 30, () => { const z = (60 + 180 * rnd()) * S; return q(W / 2 * rnd(), H / 2 * rnd(), z, z, 60 * S, 60 * S, 0.03 + 0.04 * rnd(), 0.1, hue(), 0.7 + 0.3 * rnd()); });
        const nLow = lower.reduce((s, r) => s + r.n, 0), nDeck = deck.reduce((s, r) => s + r.n, 0);
        return { load, quads, lower, deck, rtt, n: quads.length, nLow, nDeck };
    }

    /* the scene at frame f, as vertices (x, y, u, v, r, g, b, a): every frame differs */
    function fill(sc, f, out) {
        const qs = sc.quads; let o = 0;
        for (let i = 0; i < qs.length; i++) {
            const d = qs[i], t = f * d.sp + d.ph, s = 1 + d.sc * Math.sin(t * 1.3);
            const cx = d.bx + d.ax * Math.sin(t), cy = d.by + d.ay * Math.cos(t * 0.8);
            const hw = d.w * s * 0.5, hh = d.h * s * 0.5, x0 = cx - hw, x1 = cx + hw, y0 = cy - hh, y1 = cy + hh;
            out[o] = x0; out[o + 1] = y0; out[o + 2] = 0; out[o + 3] = 0;
            out[o + 8] = x1; out[o + 9] = y0; out[o + 10] = 1; out[o + 11] = 0;
            out[o + 16] = x0; out[o + 17] = y1; out[o + 18] = 0; out[o + 19] = 1;
            out[o + 24] = x1; out[o + 25] = y1; out[o + 26] = 1; out[o + 27] = 1;
            for (let k = 4; k < 32; k += 8) { out[o + k] = d.r; out[o + k + 1] = d.g; out[o + k + 2] = d.b; out[o + k + 3] = d.a; }
            o += 32;
        }
        return o;
    }

    /* two 128x128 premultiplied textures: a round sprite with a ring, a rounded panel with a border */
    function makeTexData(kind) {
        const n = 128, d = new Uint8Array(n * n * 4), cl = x => x < 0 ? 0 : x > 1 ? 1 : x;
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
            const u = (x + 0.5) / n * 2 - 1, v = (y + 0.5) / n * 2 - 1;
            let r, g, b, a;
            if (kind === 0) {
                const rr = Math.hypot(u, v), ring = Math.abs(rr - 0.7) < 0.06 ? 0.55 : 1;
                a = cl((1 - rr) / 0.2); r = (1 - 0.3 * rr) * ring; g = (0.85 - 0.5 * rr) * ring; b = (0.35 + 0.4 * rr) * ring;
            } else {
                const ax = Math.abs(u), ay = Math.abs(v), dd = Math.hypot(Math.max(ax - 0.75, 0), Math.max(ay - 0.75, 0)), edge = 0.25 - dd;
                const border = edge < 0.06 || Math.max(ax, ay) > 0.92;
                a = cl(edge * 40) * (border ? 1 : 0.88);
                r = border ? 0.95 : 0.25 + 0.2 * v; g = border ? 0.9 : 0.4 + 0.2 * v; b = border ? 0.6 : 0.75 + 0.2 * v;
            }
            const i = (y * n + x) * 4;
            d[i] = Math.round(cl(r) * a * 255); d[i + 1] = Math.round(cl(g) * a * 255); d[i + 2] = Math.round(cl(b) * a * 255); d[i + 3] = Math.round(a * 255);
        }
        return d;
    }

    /* 24 patch rectangles [x, y, w, h] per size, in device pixels, on a 4 x 6 grid with the same centres for every size */
    function layoutPatches(W, H) {
        const out = {};
        for (const k of Object.keys(PATCH)) {
            const [w, h] = PATCH[k]; out[k] = [];
            for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) {
                const cx = W * (0.125 + 0.25 * c), cy = H * (0.16 + 0.135 * r);
                out[k].push([Math.max(0, Math.round(cx - w / 2)) & ~1, Math.max(0, Math.round(cy - h / 2)) & ~1, w, h]);
            }
        }
        return out;
    }

    /* ---------- the renderer (one per WebGL context) ---------- */
    const VS = "attribute vec2 a_pos;attribute vec2 a_uv;attribute vec4 a_col;uniform vec2 u_res;uniform vec2 u_off;uniform float u_ys;varying vec2 v_uv;varying vec4 v_col;" +
        "void main(){vec2 p=(a_pos+u_off)/u_res*2.0-1.0;gl_Position=vec4(p.x,p.y*u_ys,0.0,1.0);v_uv=a_uv;v_col=a_col;}";
    const FS0 = "precision mediump float;uniform sampler2D u_tex;varying vec2 v_uv;varying vec4 v_col;void main(){gl_FragColor=texture2D(u_tex,v_uv)*v_col;}";
    /* the same, leaving out the patch rectangles (the deck's layers in the one pass on the patch paths: inside a patch the
       deck canvas shows them instead) */
    const FS1 = "#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n" +
        "uniform sampler2D u_tex;uniform vec4 u_holes[24];varying vec2 v_uv;varying vec4 v_col;" +
        "void main(){vec2 p=gl_FragCoord.xy;for(int i=0;i<24;i++){vec4 h=u_holes[i];if(p.x>=h.x&&p.y>=h.y&&p.x<h.z&&p.y<h.w)discard;}gl_FragColor=texture2D(u_tex,v_uv)*v_col;}";

    function makeRenderer(gl, W, H, scenes, patches, TEX, VERT, lite) {
        const sh = (type, src) => {
            const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o);
            if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error("shader: " + gl.getShaderInfoLog(o));
            return o;
        };
        const vs = sh(gl.VERTEX_SHADER, VS);
        const prog = fs => {
            const p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
            ["a_pos", "a_uv", "a_col"].forEach((n, i) => gl.bindAttribLocation(p, i, n));
            gl.linkProgram(p);
            if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error("link: " + gl.getProgramInfoLog(p));
            const u = n => gl.getUniformLocation(p, n);
            gl.useProgram(p); gl.uniform1i(u("u_tex"), 0);
            return { p, res: u("u_res"), off: u("u_off"), ys: u("u_ys"), holes: u("u_holes[0]") || u("u_holes"), key: "" };
        };
        const P0 = prog(FS0), P1 = lite ? null : prog(FS1);
        const maxQ = Math.max(...scenes.map(s => s.n));
        const vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferData(gl.ARRAY_BUFFER, maxQ * 128, gl.DYNAMIC_DRAW);
        const idx = new Uint16Array(maxQ * 6);
        for (let i = 0; i < maxQ; i++) idx.set([4 * i, 4 * i + 1, 4 * i + 2, 4 * i + 2, 4 * i + 1, 4 * i + 3], 6 * i);
        const ibo = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 32, 0);
        gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 32, 8);
        gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 32, 16);
        gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.SCISSOR_TEST);
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.pixelStorei(gl.PACK_ALIGNMENT, 4); gl.activeTexture(gl.TEXTURE0);
        const tex = (w, h, data) => {
            const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
            return t;
        };
        const target = (w, h) => {
            const t = tex(w, h, null), fb = gl.createFramebuffer();
            gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
            const st = gl.checkFramebufferStatus(gl.FRAMEBUFFER); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
            if (st !== gl.FRAMEBUFFER_COMPLETE && !gl.isContextLost()) throw new Error("framebuffer " + w + "x" + h + " status 0x" + st.toString(16));
            return { t, fb, w, h };
        };
        const T0 = tex(128, 128, TEX[0]), T1 = tex(128, 128, TEX[1]);
        const W2 = Math.ceil(W / 2), H2 = Math.ceil(H / 2), rtA = target(W2, H2), rtB = target(W2, H2);
        const texOf = [T0, T1, rtA.t, rtB.t];
        /* the strip: 24 patches stacked (width of one patch), so each patch's rows are contiguous in the read */
        const strip = lite ? null : target(PATCH.L[0], PATCH.L[1] * NP), small = lite ? null : target(256, 64);
        const holes = {};
        if (!lite) for (const k of Object.keys(PATCH)) {
            const a = new Float32Array(NP * 4);
            patches[k].forEach((r, i) => a.set([r[0], H - r[1] - r[3], r[0] + r[2], H - r[1]], i * 4));
            holes[k] = a;
        }
        let cur = null;
        const use = (P, w, h, ys, ox, oy) => { if (cur !== P) { gl.useProgram(P.p); cur = P; } gl.uniform2f(P.res, w, h); gl.uniform1f(P.ys, ys); gl.uniform2f(P.off, ox, oy); };
        const draw = ranges => { for (const r of ranges) { gl.bindTexture(gl.TEXTURE_2D, texOf[r.tex]); gl.drawElements(gl.TRIANGLES, r.n * 6, gl.UNSIGNED_SHORT, r.s * 12); } };
        const toCanvas = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); };
        const px1 = new Uint8Array(4);
        const R = {
            gl,
            reset() { cur = null; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.SCISSOR_TEST); if (typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext) gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.bindBuffer(gl.ARRAY_BUFFER, vbo); },
            upload(sc, f) { const n = fill(sc, f, VERT); gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferSubData(gl.ARRAY_BUFFER, 0, VERT.subarray(0, n)); },
            rtt(sc) {
                if (!sc.rtt) return;
                for (const k of [0, 1]) {
                    const t = k ? rtB : rtA;
                    gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb); gl.viewport(0, 0, t.w, t.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
                    use(P0, t.w, t.h, 1, 0, 0); draw(sc.rtt[k]);
                }
            },
            /* the one pass: lower then deck; with a size, the deck leaves that size's patches out */
            pass(sc, size) {
                toCanvas(); use(P0, W, H, -1, 0, 0); draw(sc.lower);
                if (size) { use(P1, W, H, -1, 0, 0); if (P1.key !== size) { gl.uniform4fv(P1.holes, holes[size]); P1.key = size; } }
                draw(sc.deck);
            },
            lowerPass(sc) { toCanvas(); use(P0, W, H, -1, 0, 0); draw(sc.lower); },
            deckPass(sc) { toCanvas(); use(P0, W, H, -1, 0, 0); draw(sc.deck); },
            /* the deck's share of each patch, packed into the strip */
            stripDraw(sc, size) {
                const [pw, ph] = PATCH[size], rs = patches[size], hh = ph * NP;
                gl.bindFramebuffer(gl.FRAMEBUFFER, strip.fb); gl.viewport(0, 0, pw, hh);
                gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, pw, hh); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
                use(P0, pw, hh, 1, 0, 0);
                for (let i = 0; i < NP; i++) { const r = rs[i]; gl.scissor(0, i * ph, pw, ph); gl.uniform2f(P0.off, -r[0], i * ph - r[1]); draw(sc.deck); }
                gl.disable(gl.SCISSOR_TEST);
            },
            readStrip(size, dst) { const [pw, ph] = PATCH[size]; gl.bindFramebuffer(gl.FRAMEBUFFER, strip.fb); gl.readPixels(0, 0, pw, ph * NP, gl.RGBA, gl.UNSIGNED_BYTE, dst); },
            readStripTo(size) { const [pw, ph] = PATCH[size]; gl.bindFramebuffer(gl.FRAMEBUFFER, strip.fb); gl.readPixels(0, 0, pw, ph * NP, gl.RGBA, gl.UNSIGNED_BYTE, 0); },
            /* the deck's share of each patch, at its own place in the cleared canvas buffer */
            rectDraw(sc, size) {
                toCanvas(); use(P0, W, H, -1, 0, 0);
                gl.enable(gl.SCISSOR_TEST);
                for (const r of patches[size]) { gl.scissor(r[0], H - r[1] - r[3], r[2], r[3]); draw(sc.deck); }
                gl.disable(gl.SCISSOR_TEST);
            },
            read1(sc) {
                const r = patches.M[0];
                gl.bindFramebuffer(gl.FRAMEBUFFER, small.fb); gl.viewport(0, 0, small.w, small.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
                use(P0, small.w, small.h, 1, -r[0], -r[1]); draw(sc.deck);
                gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px1);
            },
        };
        return R;
    }

    /* premultiplied to straight alpha with a 256x256 table (c = round(p*255/a); the browser's round(c*a/255) gives p back) */
    const UNP = new Uint8Array(65536);
    for (let a = 1; a < 255; a++) for (let p = 0; p <= a; p++) UNP[(a << 8) | p] = Math.min(255, Math.round(p * 255 / a));
    for (let a = 1; a < 255; a++) for (let p = a + 1; p < 256; p++) UNP[(a << 8) | p] = 255;
    function convert(s8, s32, d8, d32, nPix) {
        for (let j = 0, k = 0; j < nPix; j++, k += 4) {
            const a = s8[k + 3];
            if (a === 0 || a === 255) { d32[j] = s32[j]; continue; }
            const t = a << 8;
            d8[k] = UNP[t | s8[k]]; d8[k + 1] = UNP[t | s8[k + 1]]; d8[k + 2] = UNP[t | s8[k + 2]]; d8[k + 3] = a;
        }
    }

    /* ---------- set-up ---------- */
    let started = false, hid = 0, wakeLock = null;
    const port = typeof MessageChannel === "function" ? new MessageChannel() : null;
    async function wake() {
        if (document.visibilityState !== "visible" || (wakeLock && !wakeLock.released)) return;
        try { wakeLock = navigator.wakeLock ? await navigator.wakeLock.request("screen") : null; } catch (_) { wakeLock = null; }
    }
    document.addEventListener("visibilitychange", () => { if (document.visibilityState !== "visible") hid++; else if (started) wake(); });
    const bar = t => { $("bar").textContent = t; };

    async function init() {
        const dpr = window.devicePixelRatio || 1, cssW = window.innerWidth, cssH = window.innerHeight;
        const W = Math.round(cssW * dpr), H = Math.round(cssH * dpr);
        const glc = $("gl"), deckC = $("deck"), blc = $("bl"), bdc = $("bd");
        for (const c of [glc, deckC, blc, bdc]) { c.width = W; c.height = H; c.style.width = cssW + "px"; c.style.height = cssH + "px"; }
        blc.style.visibility = bdc.style.visibility = "hidden";
        let gl = FORCE_GL1 ? null : glc.getContext("webgl2", ATTRS), glv = 2;
        if (!gl) { gl = glc.getContext("webgl", ATTRS); glv = 1; }
        if (!gl) throw new Error("no WebGL");
        let lost = false;
        glc.addEventListener("webglcontextlost", () => { lost = true; });
        let renderer = "n/a";
        try { const ext = gl.getExtension("WEBGL_debug_renderer_info"); if (ext) renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)); } catch (_) { }
        const dx = deckC.getContext("2d");
        if (!dx) throw new Error("no 2D context");
        const patches = layoutPatches(W, H);
        const scenes = { calm: buildScene("calm", W, H), busy: buildScene("busy", W, H) };
        const TEX = [makeTexData(0), makeTexData(1)];
        const VERT = new Float32Array(Math.max(scenes.calm.n, scenes.busy.n) * 32);
        const R = makeRenderer(gl, W, H, [scenes.calm, scenes.busy], patches, TEX, VERT, false);
        /* the read buffers: one reused read buffer and one reused converted buffer, sized for L; the ImageData objects are
           views on the converted one (no copy a frame) */
        const LB = PATCH.L[0] * PATCH.L[1] * NP * 4;
        const RB = new ArrayBuffer(LB), OB = new ArrayBuffer(LB);
        const buf = { r8: new Uint8Array(RB), r32: new Uint32Array(RB), o8: new Uint8Array(OB), o32: new Uint32Array(OB), views: {} };
        for (const k of Object.keys(PATCH)) {
            const [pw, ph] = PATCH[k], b = pw * ph * 4;
            buf.views[k] = { r8: new Uint8Array(RB, 0, b * NP), n: pw * ph * NP, imgs: Array.from({ length: NP }, (_, i) => new ImageData(new Uint8ClampedArray(OB, i * b, b), pw, ph)) };
        }
        /* put2d's small picture */
        const spc = document.createElement("canvas"); spc.width = spc.height = 64;
        const sx = spc.getContext("2d"), grd = sx.createRadialGradient(32, 32, 4, 32, 32, 30);
        grd.addColorStop(0, "rgba(255,240,180,1)"); grd.addColorStop(0.7, "rgba(240,90,160,0.85)"); grd.addColorStop(1, "rgba(240,90,160,0)");
        sx.fillStyle = grd; sx.fillRect(0, 0, 64, 64);
        let sprite = spc;
        try { if (typeof createImageBitmap === "function") sprite = await createImageBitmap(spc); } catch (_) { sprite = spc; }
        const env = { W, H, dpr, cssW, cssH, glv, renderer, gl, glc, deckC, blc, bdc, dx, R, patches, scenes, TEX, VERT, buf, sprite, isLost: () => lost || gl.isContextLost() };
        env.V = makeVariants(env);
        return env;
    }

    /* ---------- the variants: frame(f, scene, tick) does one frame's work ---------- */
    function makeVariants(env) {
        const { W, H, gl, glc, dx, R, patches, buf } = env;
        const conv = size => { const v = buf.views[size]; convert(buf.r8, buf.r32, buf.o8, buf.o32, v.n); };
        const put = size => { const v = buf.views[size], rs = patches[size]; for (let i = 0; i < NP; i++) dx.putImageData(v.imgs[i], rs[i][0], rs[i][1]); };
        const readPut = size => ({ frame(f, sc) { R.upload(sc, f); R.stripDraw(sc, size); R.readStrip(size, buf.views[size].r8); conv(size); put(size); R.rtt(sc); R.pass(sc, size); } });
        const drawRects = size => ({
            frame(f, sc) {
                R.upload(sc, f); R.rectDraw(sc, size);
                for (const r of patches[size]) { dx.clearRect(r[0], r[1], r[2], r[3]); dx.drawImage(glc, r[0], r[1], r[2], r[3], r[0], r[1], r[2], r[3]); }
                R.rtt(sc); R.pass(sc, size);
            }
        });
        const V = {
            none: { frame(f, sc) { R.upload(sc, f); R.rtt(sc); R.pass(sc, null); } },
            finish: { frame(f, sc) { R.upload(sc, f); R.rtt(sc); R.pass(sc, null); gl.finish(); } },
            read1: { frame(f, sc) { R.upload(sc, f); R.read1(sc); R.rtt(sc); R.pass(sc, null); } },
            readS: readPut("S"), readM: readPut("M"), readL: readPut("L"),
            "readM-only": { frame(f, sc) { R.upload(sc, f); R.stripDraw(sc, "M"); R.readStrip("M", buf.views.M.r8); R.rtt(sc); R.pass(sc, "M"); } },
            "convM-only": {
                setup(sc) { R.upload(sc, HOLD_F); R.stripDraw(sc, "M"); R.readStrip("M", buf.views.M.r8); },
                frame(f, sc) { R.upload(sc, f); conv("M"); R.rtt(sc); R.pass(sc, "M"); }
            },
            "putM-only": {
                setup(sc) { R.upload(sc, HOLD_F); R.stripDraw(sc, "M"); R.readStrip("M", buf.views.M.r8); conv("M"); },
                frame(f, sc) { R.upload(sc, f); put("M"); R.rtt(sc); R.pass(sc, "M"); }
            },
            holesM: { frame(f, sc) { R.upload(sc, f); R.rtt(sc); R.pass(sc, "M"); } },
            copy: {
                frame(f, sc) {
                    R.upload(sc, f); R.deckPass(sc);
                    dx.globalCompositeOperation = "copy"; dx.drawImage(glc, 0, 0); dx.globalCompositeOperation = "source-over";
                    R.rtt(sc); R.lowerPass(sc);
                }
            },
            drawS: drawRects("S"), drawM: drawRects("M"),
            bitmap: bitmapVariant(env),
            pboM: pboVariant(env, conv, put),
            put2d: {
                frame(f, sc) {
                    const rs = patches.M;
                    R.upload(sc, f);
                    for (let i = 0; i < NP; i++) {
                        const [x, y, w, h] = rs[i], t = f * 0.06 + i;
                        dx.save(); dx.beginPath(); dx.rect(x, y, w, h); dx.clip(); dx.clearRect(x, y, w, h);
                        dx.drawImage(env.sprite, x + (w - 64) / 2 + 24 * Math.sin(t), y + (h - 64) / 2 + 10 * Math.cos(t));
                        dx.beginPath(); dx.arc(x + w / 2 + 34 * Math.cos(t * 1.3), y + h / 2, 12 + 5 * Math.sin(t), 0, 6.2832);
                        dx.fillStyle = i & 1 ? "rgba(120,220,255,0.8)" : "rgba(255,210,90,0.8)"; dx.fill();
                        dx.restore();
                    }
                    R.rtt(sc); R.pass(sc, null);
                }
            },
        };
        for (const k of Object.keys(V)) V[k].name = k;
        return V;
    }

    /* an OffscreenCanvas's WebGL context, the deck pass handed to the deck's bitmaprenderer canvas, the lower pass to the
       visible one: two transfers a frame (the Android path) */
    function bitmapVariant(env) {
        let off = null, R2 = null, rl = null, rd = null;
        return {
            needs() {
                if (typeof OffscreenCanvas !== "function") return "no OffscreenCanvas";
                if (!("transferToImageBitmap" in OffscreenCanvas.prototype)) return "no transferToImageBitmap";
                return null;
            },
            setup() {
                if (!R2) {
                    off = new OffscreenCanvas(env.W, env.H);
                    const g = (env.glv === 2 && off.getContext("webgl2", ATTRS)) || off.getContext("webgl", ATTRS);
                    if (!g) throw new Skip("no WebGL on an OffscreenCanvas");
                    rl = env.blc.getContext("bitmaprenderer"); rd = env.bdc.getContext("bitmaprenderer");
                    if (!rl || !rd) throw new Skip("no bitmaprenderer canvas");
                    R2 = makeRenderer(g, env.W, env.H, [env.scenes.calm, env.scenes.busy], env.patches, env.TEX, env.VERT, true);
                }
                R2.reset();
                env.glc.style.visibility = env.deckC.style.visibility = "hidden";
                env.blc.style.visibility = env.bdc.style.visibility = "visible";
            },
            get R() { return R2; },
            frame(f, sc) {
                R2.upload(sc, f); R2.deckPass(sc); rd.transferFromImageBitmap(off.transferToImageBitmap());
                R2.rtt(sc); R2.lowerPass(sc); rl.transferFromImageBitmap(off.transferToImageBitmap());
            },
            teardown() {
                env.glc.style.visibility = env.deckC.style.visibility = "visible";
                env.blc.style.visibility = env.bdc.style.visibility = "hidden";
            },
        };
    }

    /* readM through a PIXEL_PACK_BUFFER and a fence, collected on a later frame once the fence has signalled: the patches
       lag; the lateness in frames is recorded */
    function pboVariant(env, conv, put) {
        const { gl, R, buf } = env;
        const ring = [];
        let pend = [], free = [], shown = -1, lates = [], dropped = 0, full = 0, m0 = 0;
        return {
            needs() { return env.glv === 2 ? null : "needs WebGL 2"; },
            setup() {
                const [pw, ph] = PATCH.M, bytes = pw * ph * 4 * NP;
                if (!ring.length) for (let i = 0; i < 4; i++) {
                    const b = gl.createBuffer(); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.bufferData(gl.PIXEL_PACK_BUFFER, bytes, gl.STREAM_READ); ring.push({ buf: b, sync: null, f: 0, i: 0 });
                }
                gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
                pend = []; free = ring.slice(); shown = -1; lates = []; dropped = 0; full = 0;
            },
            measureFrom(i) { m0 = i; },
            frame(f, sc, i) {
                R.upload(sc, f);
                let newest = -1;
                for (let k = 0; k < pend.length; k++) { if (gl.getSyncParameter(pend[k].sync, gl.SYNC_STATUS) === gl.SIGNALED) newest = k; else break; }
                if (newest >= 0) {
                    for (let k = 0; k < newest; k++) { gl.deleteSync(pend[k].sync); pend[k].sync = null; free.push(pend[k]); if (i >= m0) dropped++; }
                    const s = pend[newest];
                    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, s.buf); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, buf.views.M.r8); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
                    gl.deleteSync(s.sync); s.sync = null; free.push(s);
                    pend = pend.slice(newest + 1);
                    conv("M"); put("M");
                    if (i >= m0) lates.push(i - s.i);
                    shown = s.f;
                }
                if (free.length) {
                    const s = free.pop();
                    R.stripDraw(sc, "M");
                    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, s.buf); R.readStripTo("M"); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
                    s.sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
                    s.f = f; s.i = i; pend.push(s);
                } else if (i >= m0) full++;
                R.rtt(sc); R.pass(sc, "M");
            },
            shown() { return shown; },
            note() {
                const m = lates.length ? lates.reduce((a, b) => a + b, 0) / lates.length : null;
                return { late: [r1(m), lates.length ? Math.max(...lates) : null], dropped, full };
            },
            teardown() { for (const s of pend) if (s.sync) { gl.deleteSync(s.sync); s.sync = null; } pend = []; free = ring.slice(); },
        };
    }

    /* ---------- one run: W warm frames, N measured ---------- */
    async function runOne(env, name, load, order) {
        const v = env.V[name], sc = env.scenes[load];
        const out = { name, load, order };
        const why = v.needs ? v.needs() : null;
        if (why) { out.skip = why; return out; }
        const glOf = () => (v.R || env.R).gl;
        try {
            if (env.isLost()) throw new Error("context lost");
            env.R.reset(); glOf().getError();
            const dx = env.dx; dx.setTransform(1, 0, 0, 1, 0, 0); dx.globalCompositeOperation = "source-over"; dx.globalAlpha = 1; dx.clearRect(0, 0, env.W, env.H);
            if (v.setup) v.setup(sc);
            if (v.measureFrom) v.measureFrom(WARM);
        } catch (e) { if (e instanceof Skip) out.skip = e.message; else out.fail = errText(e); return out; }
        const js = [], work = [], iv = [];
        await new Promise(resolve => {
            let i = 0, last = 0, pending = -1, at = 0;
            if (port) port.port1.onmessage = e => { if (e.data === pending) { work.push(performance.now() - at); pending = -1; } };
            const tick = ts => {
                const t0 = performance.now(), k = i - WARM;
                if (k >= 0 && port) { pending = k; at = t0; port.port2.postMessage(k); }
                try {
                    v.frame(i, sc, i);
                    if (i === 0) { const e = glOf().getError(); if (e) throw new Error("GL error 0x" + e.toString(16) + " on the first frame"); }
                } catch (e) { out.fail = errText(e); resolve(); return; }
                const t1 = performance.now();
                if (k >= 0) { js.push(t1 - t0); if (last) iv.push(ts - last); }
                last = ts; i++;
                if (i < WARM + N) requestAnimationFrame(tick); else resolve();
            };
            requestAnimationFrame(tick);
        });
        await sleep(40);
        if (!out.fail) {
            try { const e = glOf().getError(); if (e) out.fail = "GL error 0x" + e.toString(16); if (env.isLost()) out.fail = "context lost"; } catch (e) { out.fail = errText(e); }
        }
        if (v.note) out.note = v.note();
        if (!out.fail && order === 0 && typeof window.__deckcostHold === "function") {
            try { await hold(env, v, name, load); } catch (e) { out.fail = "hold: " + errText(e); }
        }
        try { if (v.teardown) v.teardown(); } catch (_) { }
        out.js = js; out.work = work; out.iv = iv;
        return out;
    }

    /* (the cloud check only) the frame HOLD_F presented twice, then the check's hook, which takes a screenshot */
    async function hold(env, v, name, load) {
        const sc = env.scenes[load], geom = { W: env.W, H: env.H, dpr: env.dpr, bar: Math.ceil(($("bar").getBoundingClientRect().bottom || 0) * env.dpr), patches: env.patches };
        let ok = 0, k = 0, tick = WARM + N;
        for (; k < 16 && ok < 2; k++) {
            await rafP(() => v.frame(HOLD_F, sc, tick++));
            ok = (!v.shown || v.shown() === HOLD_F) ? ok + 1 : 0;
        }
        await rafP(); await sleep(30);
        await window.__deckcostHold({ v: name, load, f: HOLD_F, stale: ok < 2, presents: k, geom });
        if (name === "none") {
            /* the reference without the deck, to show where the deck's pixels are */
            env.dx.clearRect(0, 0, env.W, env.H);
            for (let j = 0; j < 2; j++) await rafP(() => { env.R.upload(sc, HOLD_F); env.R.rtt(sc); env.R.lowerPass(sc); });
            await rafP(); await sleep(30);
            await window.__deckcostHold({ v: "lower", load, f: HOLD_F, stale: false, presents: 2, geom });
        }
    }

    /* ---------- results ---------- */
    const mean = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN;
    const pct = (a, q) => { if (!a.length) return NaN; const s = Float64Array.from(a).sort(); return s[Math.min(s.length - 1, Math.max(0, Math.ceil(s.length * q) - 1))]; };
    function stats(js, work, iv) {
        const g = iv.filter(x => x > 0 && x < 1000), m = mean(g);
        return {
            js: [mean(js), pct(js, 0.5), pct(js, 0.95), js.length ? Math.max(...js) : NaN].map(r1),
            work: [mean(work), pct(work, 0.95)].map(r1),
            iv: r1(m), fps: r1(1000 / m), o20: g.filter(x => x > 20).length, o34: g.filter(x => x > 34).length, o50: g.filter(x => x > 50).length,
        };
    }

    function summarize(env, runs, ms) {
        const rows = [], failed = {}, skipped = {};
        for (const name of RUN) for (const load of LOADS) {
            const rr = runs.filter(r => r.name === name && r.load === load);
            const A = rr.find(r => r.order === 0), B = rr.find(r => r.order === 1);
            const skip = rr.find(r => r.skip), fail = rr.find(r => r.fail);
            if (skip) { skipped[name] = skip.skip; rows.push({ name, load, skip: skip.skip }); continue; }
            if (fail) { failed[name] = fail.fail; rows.push({ name, load, fail: fail.fail }); continue; }
            const all = [A, B].filter(Boolean);
            const s = stats([].concat(...all.map(r => r.js)), [].concat(...all.map(r => r.work)), [].concat(...all.map(r => r.iv)));
            s.jsA = A ? r1(mean(A.js)) : null; s.jsB = B ? r1(mean(B.js)) : null;
            const notes = all.map(r => r.note).filter(Boolean);
            if (notes.length) s.note = notes;
            rows.push(Object.assign({ name, load }, s));
        }
        const full = {
            v: VERSION, ua: navigator.userAgent, gl: env.glv, renderer: env.renderer, W: env.W, H: env.H, dpr: env.dpr, css: [env.cssW, env.cssH],
            warm: WARM, n: N, seconds: r1(ms / 1000), hid, rows, failed, skipped,
        };
        const cell = (name, load) => { const r = rows.find(x => x.name === name && x.load === load); return r && r.js ? [r.js[0], r.work[0]] : null; };
        const compact = {
            v: VERSION, sz: [env.W, env.H, r1(env.dpr)], gl: env.glv, wn: [WARM, N], t: Math.round(ms / 1000), k: RUN,
            b: RUN.map(n => cell(n, "busy")), c: RUN.map(n => cell(n, "calm")), f: Object.keys(failed), s: Object.keys(skipped),
        };
        return { full, compact };
    }

    function showResults(full, compact, deviceLine) {
        const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
        $("device").textContent = deviceLine;
        $("json").value = JSON.stringify(compact);
        const head = "<tr><th class=l>variant</th><th class=l>load</th><th>js mean</th><th>p50</th><th>p95</th><th>max</th><th>work mean</th><th>p95</th><th>fps</th><th>&gt;20</th><th>&gt;34</th><th>&gt;50</th><th>js fwd</th><th>js rev</th><th class=l>note</th></tr>";
        const body = (full.rows || []).map(r => {
            if (r.skip || r.fail) return `<tr><td class=l>${esc(r.name)}</td><td class=l>${esc(r.load)}</td><td colspan=12></td><td class=l>${r.skip ? "skipped: " + esc(r.skip) : "FAILED: " + esc(r.fail)}</td></tr>`;
            const note = r.note ? r.note.map(n => `late ${n.late[0]}/${n.late[1]} dropped ${n.dropped} full ${n.full}`).join("; ") : "";
            return `<tr><td class=l>${esc(r.name)}</td><td class=l>${r.load}</td>${[r.js[0], r.js[1], r.js[2], r.js[3], r.work[0], r.work[1], r.fps, r.o20, r.o34, r.o50, r.jsA, r.jsB].map(x => `<td>${x == null ? "" : x}</td>`).join("")}<td class=l>${esc(note)}</td></tr>`;
        }).join("");
        $("table").innerHTML = head + body;
        $("start").hidden = true; $("results").hidden = false;
    }

    async function start() {
        if (started) return;
        started = true;
        document.body.classList.add("running");
        wake();
        const t0 = performance.now();
        let env = null, runs = [], err = null;
        try {
            env = await init();
            const seq = [];
            for (const n of RUN) for (const l of LOADS) seq.push([n, l]);
            const all = seq.map(s => [s[0], s[1], 0]).concat(seq.slice().reverse().map(s => [s[0], s[1], 1]));
            for (let i = 0; i < all.length; i++) {
                const [name, load, order] = all[i];
                bar(`${name} - ${load} - ${order ? "reverse" : "forward"} - ${i + 1} of ${all.length}`);
                runs.push(await runOne(env, name, load, order));
            }
        } catch (e) { err = errText(e); }
        const ms = performance.now() - t0;
        let full, compact;
        if (env) ({ full, compact } = summarize(env, runs, ms));
        else {
            full = { v: VERSION, ua: navigator.userAgent, err, rows: [] };
            compact = { v: VERSION, sz: [Math.round(innerWidth * (devicePixelRatio || 1)), Math.round(innerHeight * (devicePixelRatio || 1)), r1(devicePixelRatio || 1)], wn: [WARM, N], k: RUN, b: [], c: [], f: RUN.slice(), s: [], e: err };
        }
        if (env && err) { full.err = err; compact.e = err; }
        window.__deckcostFull = full;
        try { if (wakeLock) await wakeLock.release(); } catch (_) { }
        document.body.classList.remove("running");
        const deviceLine = `${navigator.userAgent} | WebGL ${env ? env.glv : "none"} | ${env ? env.renderer : "-"} | canvas ${env ? env.W + "x" + env.H : "-"} | dpr ${window.devicePixelRatio || 1} | ${r1(ms / 1000)} s` + (err ? " | error: " + err : "");
        showResults(full, compact, deviceLine);
        if (typeof window.__bareDone === "function") { try { window.__bareDone(compact); } catch (_) { } }
    }

    function boot() {
        const est = Math.round(RUN.length * LOADS.length * 2 * (WARM + N) / 60 * 1.1);
        $("plan").textContent = `${RUN.length} ways x 2 scenes x 2 orders, ${WARM} + ${N} frames each: about ${est} s.`;
        $("start").addEventListener("click", start);
        $("copy").addEventListener("click", async () => {
            const s = $("json").value;
            try { await navigator.clipboard.writeText(s); $("copied").textContent = "Copied."; }
            catch (_) { const t = $("json"); t.focus(); t.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (_) { } $("copied").textContent = ok ? "Copied." : "Select the text below and copy it."; }
        });
        if (window.__bareAuto === true || Q.get("auto") === "1") start();
        else window.addEventListener("load", () => { if (window.__bareAuto === true) start(); });
    }
    boot();
})();
