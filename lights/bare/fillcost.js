/* fillcost.js: prices, on the phone itself, what one screen of pictures costs its graphics chip under the match
   renderer's own programs (thread "Close the Android frame-rate gap", 14 Dec 2026). One WebGL 2 canvas over the
   viewport at the device's own density with the game's context attributes; each frame draws L blended, textured,
   see-through layers that each cover the whole screen (half of them turned, as 42% of the board's picture area is),
   then waits for the chip to finish them (finish, and a one-pixel read), and times draw start to that end. Variants:
     none     the clear and the wait alone (what every other row holds too)
     bare     a texture fetch times the colour: the floor
     bareop   the same with blending off
     noclip0  the board's V_NOCLIP program as master 20e159e5e has it (edges() sums every pixel)
     noclip1  V_NOCLIP with THE INSIDE OF A DRAW, ANSWERED AT ONCE (rivals-route-gpu.js INSIDE_EDGES)
     plain0   the plain program as master has it (edges() and clips())
     plain1   the plain program with both answered at once
     calls1   64 small pictures (48 px squares, next to no pixels) in ONE draw call: the floor of the next row
     calls64  the same 64 pictures in 64 draw calls, a texture bound before each (a render of the board is 57 to 64
              draws and about 70 texture binds): its frame less calls1's, over 63, is what one more draw call costs
              this phone from the page's call to the chip's end (per, for this row alone, in ms a draw)
   The programs' text is the module's own (check.mjs compares them with rivals-route-gpu.js character by character).
   Every variant runs W warm + N measured frames, in the order given and then in reverse. Then the edge picture: 16
   turned pictures whose edges cross the screen, under a rectangle clip for the plain programs, drawn once with each
   program; x says how many of its pixels noclip1 draws apart from noclip0 and plain1 from plain0, and by how many
   levels at most (the cloud's Chromium: none; WebKit's compiler rounds a few edge pixels one level the other way
   once a function has a branch; this is how a phone's own compiler is read). The page also says whether
   the browser offers WebGPU (wg: 0 no API, 1 the API but no adapter, 2 an adapter). Raw WebGL, nothing third-party,
   nothing sent anywhere, nothing personal kept. README.md says how to read it.
   Round contract (bare-hook.js): window.__bareAuto === true starts at once; at the end window.__bareDone(compact). */
(() => {
    "use strict";
    const VERSION = "fillcost-2";
    const Q = new URLSearchParams(location.search);
    const qn = (k, d) => { const v = parseInt(Q.get(k) || "", 10); return v > 0 ? v : d; };
    const WARM = qn("warm", 8), N = qn("n", 30), LAYERS = qn("layers", 6);
    const NAMES = ["none", "bare", "bareop", "noclip0", "noclip1", "plain0", "plain1", "calls1", "calls64"];
    const CALLS = 64;
    const pick = (Q.get("variants") || "").split(",").filter(s => NAMES.includes(s));
    const RUN = pick.length ? NAMES.filter(n => pick.includes(n)) : NAMES;
    const ATTRS = { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: "low-power", desynchronized: false };
    const $ = id => document.getElementById(id);
    const r2 = x => (typeof x === "number" && isFinite(x)) ? Math.round(x * 100) / 100 : null;
    const errText = e => String((e && e.message) || e).slice(0, 160);
    const rafP = () => new Promise(res => requestAnimationFrame(res));
    const NO_EDGE = 16384;

    /* ---------- the programs: the module's text ---------- */
    const VERTEX = `in vec2 aPosition;
in vec2 aUV;
in vec4 aColor;
in vec4 aSlope;
in vec4 aClipSlope;
in vec4 aClamp;
in vec4 aEdge;
in vec4 aClip;
out vec2 vUV;
out vec4 vColor;
out vec4 vSlope;
out vec4 vClipSlope;
out vec4 vClamp;
out vec4 vEdge;
out vec4 vClip;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main(void){
  mat3 m=uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix;
  gl_Position=vec4((m*vec3(aPosition,1.0)).xy,0.0,1.0);
  vUV=aUV;vColor=aColor;vSlope=aSlope;vClipSlope=aClipSlope;vClamp=aClamp;vEdge=aEdge;vClip=aClip;
}`;
    const FRAGMENT_HEAD = `in vec2 vUV;
in vec4 vColor;
in vec4 vSlope;
in vec4 vClipSlope;
in vec4 vClamp;
in vec4 vEdge;
in vec4 vClip;
uniform sampler2D uTexture;
uniform float uScale;
`;
    const insideLine = (v, step) => `vec2 n=min(${v}.xy,${v}.zw-${v}.xy);
  if(n.x>=${step}&&n.y>=${step})return 1.0;
  `;
    const INSIDE_EDGES = insideLine("e", "1.0"), INSIDE_CLIPS = insideLine("c", "1.0");
    const area = (ie, ic) => `out vec4 finalColor;
float area(float d,float a,float b){
  float t=d+0.5*(a+b);
  if(t<=0.0)return 0.0;
  if(t>=a+b)return 1.0;
  if(b<0.002)return t/a;
  if(t<=b)return t*t/(2.0*a*b);
  if(t<=a)return (t-0.5*b)/a;
  float u=a+b-t;
  return 1.0-u*u/(2.0*a*b);
}
float strip(float d0,float d1,float a,float b){return clamp(area(d0,a,b)+area(d1,a,b)-1.0,0.0,1.0);}
float edges(void){vec4 e=vEdge*uScale;${ie}return strip(e.x,e.z-e.x,vSlope.x,vSlope.y)*strip(e.y,e.w-e.y,vSlope.z,vSlope.w);}
float clips(void){vec4 c=vClip*uScale;${ic}return strip(c.x,c.z-c.x,vClipSlope.x,vClipSlope.y)*strip(c.y,c.w-c.y,vClipSlope.z,vClipSlope.w);}
`;
    const MAIN_PLAIN = `void main(void){
  finalColor=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw))*(vColor*(edges()*clips()));
}`;
    const MAIN_NOCLIP = `void main(void){
  finalColor=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw))*(vColor*edges());
}`;
    const MAIN_BARE = `void main(void){
  finalColor=texture(uTexture,clamp(vUV,vClamp.xy,vClamp.zw))*vColor;
}`;
    const FRAGMENTS = {
        bare: FRAGMENT_HEAD + "out vec4 finalColor;\n" + MAIN_BARE,
        noclip0: FRAGMENT_HEAD + area("", "") + MAIN_NOCLIP,
        noclip1: FRAGMENT_HEAD + area(INSIDE_EDGES, INSIDE_CLIPS) + MAIN_NOCLIP,
        plain0: FRAGMENT_HEAD + area("", "") + MAIN_PLAIN,
        plain1: FRAGMENT_HEAD + area(INSIDE_EDGES, INSIDE_CLIPS) + MAIN_PLAIN,
    };
    FRAGMENTS.bareop = FRAGMENTS.calls1 = FRAGMENTS.calls64 = FRAGMENTS.bare;
    /* (for check.mjs: the texts this page compiles) */
    window.__fillSources = { VERTEX, FRAGMENT_HEAD, INSIDE_LINE: insideLine("${v}", "${step}"), INSIDE_EDGES, INSIDE_CLIPS, AREA0: area("", ""), AREA1: area(INSIDE_EDGES, INSIDE_CLIPS), MAIN_PLAIN, MAIN_NOCLIP };
    const PRE = "#version 300 es\nprecision highp float;\n";
    const ATTR = [["aPosition", 2], ["aUV", 2], ["aColor", 4], ["aSlope", 4], ["aClipSlope", 4], ["aClamp", 4], ["aEdge", 4], ["aClip", 4]];
    const VF = ATTR.reduce((s, a) => s + a[1], 0);

    function program(gl, frag) {
        const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, PRE + src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error("compile: " + gl.getShaderInfoLog(s)); return s; };
        const p = gl.createProgram();
        gl.attachShader(p, sh(gl.VERTEX_SHADER, VERTEX)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, frag));
        ATTR.forEach((a, i) => gl.bindAttribLocation(p, i, a[0]));
        gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("link: " + gl.getProgramInfoLog(p));
        return p;
    }

    /* a colourful picture with see-through parts, drawn here (no file) */
    function picture() {
        const c = document.createElement("canvas"); c.width = c.height = 1024;
        const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 1024, 1024);
        g.addColorStop(0, "#ff8a3d"); g.addColorStop(0.5, "#3d7bff"); g.addColorStop(1, "#38d39f");
        x.fillStyle = g; x.fillRect(0, 0, 1024, 1024);
        let s = 7; const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
        for (let i = 0; i < 260; i++) { x.fillStyle = `hsla(${Math.floor(rnd() * 360)},80%,${30 + Math.floor(rnd() * 50)}%,${0.3 + rnd() * 0.6})`; x.beginPath(); x.arc(rnd() * 1024, rnd() * 1024, 10 + rnd() * 70, 0, 6.2832); x.fill(); }
        return c;
    }

    /* L layers, each a quad that covers the whole screen and more: the even ones on the axes, the odd ones turned */
    const TURNS = [0, 5, 0, -12, 0, 31, 0, 17, 0, -40, 0, 8];
    function geometry(W, H, layers) {
        const V = new Float32Array(layers * 4 * VF), I = new Uint16Array(layers * 6), side = Math.ceil(Math.hypot(W, H)) + 8;
        for (let l = 0; l < layers; l++) {
            const deg = TURNS[l % TURNS.length], th = deg * Math.PI / 180, c = Math.cos(th), s = Math.sin(th);
            const qw = deg ? side : W + 8, qh = deg ? side : H + 8;
            /* the slopes as the build writes them: bytes over 255, the larger component first */
            const ac = Math.abs(c), as = Math.abs(s), a = Math.round(Math.max(ac, as) * 255) / 255, b = Math.round(Math.min(ac, as) * 255) / 255;
            const alpha = 0.3, tint = [0.6 + 0.4 * ((l * 37) % 10) / 10, 0.6 + 0.4 * ((l * 53) % 10) / 10, 0.6 + 0.4 * ((l * 71) % 10) / 10];
            for (let v = 0; v < 4; v++) {
                const u = (v & 1) ? qw : 0, w = (v & 2) ? qh : 0, lx = u - qw / 2, ly = w - qh / 2, o = (l * 4 + v) * VF;
                V[o] = W / 2 + lx * c - ly * s; V[o + 1] = H / 2 + lx * s + ly * c;
                V[o + 2] = (u / qw) * 0.9 + 0.05 * (l % 2); V[o + 3] = (w / qh) * 0.9 + 0.05 * (l % 3) / 2;
                V[o + 4] = tint[0] * alpha; V[o + 5] = tint[1] * alpha; V[o + 6] = tint[2] * alpha; V[o + 7] = alpha;
                V[o + 8] = a; V[o + 9] = b; V[o + 10] = a; V[o + 11] = b;
                V[o + 12] = 1; V[o + 13] = 0; V[o + 14] = 1; V[o + 15] = 0;
                V[o + 16] = 0; V[o + 17] = 0; V[o + 18] = 1; V[o + 19] = 1;
                V[o + 20] = u; V[o + 21] = w; V[o + 22] = qw; V[o + 23] = qh;
                V[o + 24] = NO_EDGE; V[o + 25] = NO_EDGE; V[o + 26] = 2 * NO_EDGE; V[o + 27] = 2 * NO_EDGE;
            }
            I.set([l * 4, l * 4 + 1, l * 4 + 2, l * 4 + 1, l * 4 + 3, l * 4 + 2], l * 6);
        }
        return { V, I };
    }

    /* the edge picture: 16 turned pictures, each about a third of the screen, their edges across the screen; the clip
       (the plain programs read it) a rectangle whose sides fall inside pixels */
    const EDGE_TURNS = [3, -7, 12, 20, -28, 33, 41, 45, -52, 60, 67, -75, 82, 88, 15, -38];
    function edgeGeometry(W, H) {
        const E = EDGE_TURNS.length, V = new Float32Array(E * 4 * VF), I = new Uint16Array(E * 6);
        const X0 = W * 0.13 + 0.37, Y0 = H * 0.11 + 0.61, CW = W * 0.71 + 0.29, CH = H * 0.77 + 0.43, qw = W * 0.45 + 0.3, qh = H * 0.22 + 0.7;
        for (let l = 0; l < E; l++) {
            const th = EDGE_TURNS[l] * Math.PI / 180, c = Math.cos(th), s = Math.sin(th);
            const ac = Math.abs(c), as = Math.abs(s), a = Math.round(Math.max(ac, as) * 255) / 255, b = Math.round(Math.min(ac, as) * 255) / 255;
            const cx = W * (0.14 + 0.24 * (l % 4)) + 0.21 * l, cy = H * (0.14 + 0.24 * (l >> 2)) + 0.13 * l;
            for (let v = 0; v < 4; v++) {
                const u = (v & 1) ? qw : 0, w = (v & 2) ? qh : 0, lx = u - qw / 2, ly = w - qh / 2, o = (l * 4 + v) * VF;
                const x = cx + lx * c - ly * s, y = cy + lx * s + ly * c;
                V[o] = x; V[o + 1] = y;
                V[o + 2] = 0.1 + 0.8 * (u / qw); V[o + 3] = 0.1 + 0.8 * (w / qh);
                V[o + 4] = 1; V[o + 5] = 1; V[o + 6] = 1; V[o + 7] = 1;
                V[o + 8] = a; V[o + 9] = b; V[o + 10] = a; V[o + 11] = b;
                V[o + 12] = 1; V[o + 13] = 0; V[o + 14] = 1; V[o + 15] = 0;
                V[o + 16] = 0; V[o + 17] = 0; V[o + 18] = 1; V[o + 19] = 1;
                V[o + 20] = u; V[o + 21] = w; V[o + 22] = qw; V[o + 23] = qh;
                V[o + 24] = x - X0; V[o + 25] = y - Y0; V[o + 26] = CW; V[o + 27] = CH;
            }
            I.set([l * 4, l * 4 + 1, l * 4 + 2, l * 4 + 1, l * 4 + 3, l * 4 + 2], l * 6);
        }
        return { V, I, count: E * 6 };
    }

    /* the draw calls' pictures: 64 squares of 48 px on a grid of eight by eight */
    function callGeometry(W, H) {
        const V = new Float32Array(CALLS * 4 * VF), I = new Uint16Array(CALLS * 6), q = 48;
        for (let l = 0; l < CALLS; l++) {
            const x0 = Math.round((W - q) * (0.06 + 0.125 * (l % 8))), y0 = Math.round((H - q) * (0.06 + 0.125 * (l >> 3)));
            for (let v = 0; v < 4; v++) {
                const u = (v & 1) ? q : 0, w = (v & 2) ? q : 0, o = (l * 4 + v) * VF;
                V[o] = x0 + u; V[o + 1] = y0 + w;
                V[o + 2] = 0.1 + 0.1 * (l % 8) + 0.05 * (u / q); V[o + 3] = 0.1 + 0.1 * (l >> 3) + 0.05 * (w / q);
                V[o + 4] = 1; V[o + 5] = 1; V[o + 6] = 1; V[o + 7] = 1;
                V[o + 8] = 1; V[o + 9] = 0; V[o + 10] = 1; V[o + 11] = 0;
                V[o + 12] = 1; V[o + 13] = 0; V[o + 14] = 1; V[o + 15] = 0;
                V[o + 16] = 0; V[o + 17] = 0; V[o + 18] = 1; V[o + 19] = 1;
                V[o + 20] = u; V[o + 21] = w; V[o + 22] = q; V[o + 23] = q;
                V[o + 24] = NO_EDGE; V[o + 25] = NO_EDGE; V[o + 26] = 2 * NO_EDGE; V[o + 27] = 2 * NO_EDGE;
            }
            I.set([l * 4, l * 4 + 1, l * 4 + 2, l * 4 + 1, l * 4 + 3, l * 4 + 2], l * 6);
        }
        return { V, I };
    }

    async function webgpu() {
        try { if (!navigator.gpu) return 0; const a = await Promise.race([navigator.gpu.requestAdapter(), new Promise(r => setTimeout(() => r(null), 3000))]); return a ? 2 : 1; } catch (_) { return 1; }
    }

    async function run(say) {
        const t00 = performance.now(), canvas = $("gl"), dpr = window.devicePixelRatio || 1;
        const W = Math.round(window.innerWidth * dpr), H = Math.round(window.innerHeight * dpr);
        canvas.width = W; canvas.height = H; canvas.style.width = window.innerWidth + "px"; canvas.style.height = window.innerHeight + "px";
        const gl = canvas.getContext("webgl2", ATTRS);
        const wg = await webgpu();
        if (!gl) return { v: VERSION, sz: [W, H, r2(dpr)], gl: "", wg, err: "no WebGL 2" };
        const dbg = gl.getExtension("WEBGL_debug_renderer_info"), name = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)).slice(0, 90);
        const hp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
        const progs = {}, failed = [];
        for (const n of RUN) if (FRAGMENTS[n]) { try { progs[n] = program(gl, FRAGMENTS[n]); } catch (e) { failed.push(n + ": " + errText(e)); } }
        const G = geometry(W, H, LAYERS);
        const mesh = g => {
            const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
            const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, g.V, gl.STATIC_DRAW);
            let off = 0; ATTR.forEach((a, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, a[1], gl.FLOAT, false, VF * 4, off * 4); off += a[1]; });
            const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, g.I, gl.STATIC_DRAW);
            return vao;
        };
        const EG = edgeGeometry(W, H), edgeVao = mesh(EG), callVao = mesh(callGeometry(W, H)), vao = mesh(G);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        const pic = picture();
        const texture = () => {
            const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic);
            for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
            return t;
        };
        /* (two textures of the same picture: calls64 binds them in turn, a real change of state before each draw) */
        const tex2 = texture(), tex = texture();
        const proj = new Float32Array([2 / W, 0, 0, 0, -2 / H, 0, -1, 1, 1]), ident = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
        for (const n in progs) {
            const p = progs[n]; gl.useProgram(p);
            gl.uniformMatrix3fv(gl.getUniformLocation(p, "uProjectionMatrix"), false, proj);
            gl.uniformMatrix3fv(gl.getUniformLocation(p, "uWorldTransformMatrix"), false, ident);
            gl.uniformMatrix3fv(gl.getUniformLocation(p, "uTransformMatrix"), false, ident);
            gl.uniform1i(gl.getUniformLocation(p, "uTexture"), 0);
            const us = gl.getUniformLocation(p, "uScale"); if (us) gl.uniform1f(us, 1);
        }
        gl.viewport(0, 0, W, H); gl.disable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        const px = new Uint8Array(4);
        const frame = n => {
            const t0 = performance.now();
            gl.clearColor(0.05, 0.07, 0.1, 1); gl.clear(gl.COLOR_BUFFER_BIT);
            if (n === "calls1" || n === "calls64") {
                gl.enable(gl.BLEND); gl.useProgram(progs[n]); gl.bindVertexArray(callVao);
                if (n === "calls1") gl.drawElements(gl.TRIANGLES, CALLS * 6, gl.UNSIGNED_SHORT, 0);
                else for (let i = 0; i < CALLS; i++) { gl.bindTexture(gl.TEXTURE_2D, i & 1 ? tex2 : tex); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, i * 12); }
                gl.bindTexture(gl.TEXTURE_2D, tex); gl.bindVertexArray(vao);
            } else if (n !== "none") {
                if (n === "bareop") gl.disable(gl.BLEND); else gl.enable(gl.BLEND);
                gl.useProgram(progs[n]);
                gl.drawElements(gl.TRIANGLES, LAYERS * 6, gl.UNSIGNED_SHORT, 0);
            }
            gl.finish();
            gl.readPixels(W >> 1, H >> 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
            return performance.now() - t0;
        };
        /* (for check.mjs: a variant's whole picture, hashed, and how many of its pixels are lit) */
        window.__fillHash = n => {
            frame(n);
            const all = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, all);
            let h = 0x811c9dc5 | 0, lit = 0;
            for (let i = 0; i < all.length; i++) h = Math.imul(h ^ all[i], 16777619);
            for (let i = 0; i < all.length; i += 4) if (all[i] | all[i + 1] | all[i + 2]) lit++;
            return [(h >>> 0).toString(16), lit];
        };
        /* the edge picture under a program: every pixel of the canvas */
        const edgeRead = n => {
            gl.clearColor(0.05, 0.07, 0.1, 1); gl.clear(gl.COLOR_BUFFER_BIT);
            gl.enable(gl.BLEND); gl.useProgram(progs[n]); gl.bindVertexArray(edgeVao);
            gl.drawElements(gl.TRIANGLES, EG.count, gl.UNSIGNED_SHORT, 0);
            gl.bindVertexArray(vao);
            const all = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, all);
            return all;
        };
        /* [pixels apart, the most levels apart, pixels the pictures cover] of two programs' edge pictures */
        const apart = (n0, n1) => {
            if (!progs[n0] || !progs[n1]) return [null, null, null];
            const A = edgeRead(n0), B = edgeRead(n1), bg = [A[0], A[1], A[2]];
            let n = 0, max = 0, lit = 0;
            for (let i = 0; i < A.length; i += 4) {
                if (A[i] !== bg[0] || A[i + 1] !== bg[1] || A[i + 2] !== bg[2]) lit++;
                const d = Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2]), Math.abs(A[i + 3] - B[i + 3]));
                if (d) { n++; if (d > max) max = d; }
            }
            return [n, max, lit];
        };
        window.__fillApart = apart;
        const times = {}, order = RUN.filter(n => n === "none" || progs[n]);
        for (const n of order) times[n] = [];
        const pass = async list => {
            for (const n of list) {
                say(`${n} (${order.indexOf(n) + 1} of ${order.length})`);
                for (let i = 0; i < WARM; i++) { await rafP(); frame(n); }
                for (let i = 0; i < N; i++) { await rafP(); times[n].push(frame(n)); }
                if (gl.isContextLost()) throw new Error("the graphics context was lost at " + n);
            }
        };
        let err = "";
        try { await pass(order); await pass(order.slice().reverse()); } catch (e) { err = errText(e); }
        let x = null;
        if (!err) { try { say("edge pixels"); await rafP(); const a = apart("noclip0", "noclip1"), b = apart("plain0", "plain1"); x = [a[2], a[0], a[1], b[2], b[0], b[1]]; } catch (e) { err = errText(e); } }
        const med = a => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y); return s[s.length >> 1]; };
        const p10 = a => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length * 0.1)]; };
        const m = order.map(n => r2(med(times[n]))), lo = order.map(n => r2(p10(times[n])));
        const base = order.includes("none") ? med(times.none) : 0;
        /* ms for one screen of the program: (its frame less the empty frame) over the layers */
        /* (calls64: ms for one more draw call, its frame less calls1's over the 63 more; calls1: no such number) */
        const r3 = x => (typeof x === "number" && isFinite(x)) ? Math.round(x * 1000) / 1000 : null;
        const per = order.map((n, i) => n === "none" || n === "calls1" || m[i] == null || base == null ? null
            : n === "calls64" ? (times.calls1 && times.calls1.length ? r3((med(times.calls64) - med(times.calls1)) / (CALLS - 1)) : null)
            : r2((med(times[n]) - base) / LAYERS));
        const out = { v: VERSION, sz: [W, H, r2(dpr)], gl: name, hp: hp ? hp.precision : null, wg, L: LAYERS, wn: [WARM, N], k: order, m, lo, per, x, t: Math.round((performance.now() - t00) / 1000) };
        if (failed.length) out.f = failed.map(s => s.slice(0, 80));
        if (err) out.err = err;
        return out;
    }

    function show(res) {
        $("results").hidden = false;
        $("device").textContent = `${res.gl || "no WebGL 2"} | ${res.sz.join(" x ")} | WebGPU ${["not offered", "offered, no adapter", "offered"][res.wg] || "?"} | ${navigator.userAgent}`;
        $("json").value = JSON.stringify(res);
        const xs = res.x, edge = (lit, n, max) => lit == null ? "not drawn" : n ? `${n} of ${lit} pixels apart, ${max} level${max === 1 ? "" : "s"} at most` : `the same ${lit} pixels`;
        $("edges").textContent = xs ? `Edge picture, with the cut against without: no clip ${edge(xs[0], xs[1], xs[2])}; under a clip ${edge(xs[3], xs[4], xs[5])}.` : "";
        const rows = [["program", "frame ms (median)", "frame ms (fastest tenth)", "ms for one screen of it (calls64: for one draw call)"]];
        (res.k || []).forEach((n, i) => rows.push([n, res.m[i], res.lo[i], res.per[i] == null ? "" : res.per[i]]));
        $("table").innerHTML = rows.map((r, i) => "<tr>" + r.map((c, j) => `<${i ? "td" : "th"}${j ? "" : ' class="l"'}>${c == null ? "" : c}</${i ? "td" : "th"}>`).join("") + "</tr>").join("");
    }

    let running = false;
    async function start() {
        if (running) return; running = true;
        document.body.classList.add("running");
        let res;
        try { res = await run(text => { $("bar").textContent = "Graphics test: " + text; }); }
        catch (e) { res = { v: VERSION, sz: [0, 0, 0], gl: "", wg: 0, err: errText(e) }; }
        document.body.classList.remove("running");
        window.__fillResult = res;
        show(res);
        if (typeof window.__bareDone === "function") window.__bareDone(res);
        running = false;
    }
    $("plan").textContent = `${RUN.length} programs, ${LAYERS} screens of pictures a frame, ${WARM} + ${N} frames each, twice: under a minute.`;
    $("start").addEventListener("click", start);
    $("copy").addEventListener("click", () => { const t = $("json"); t.select(); try { navigator.clipboard.writeText(t.value).then(() => { $("copied").textContent = "Copied."; }, () => { document.execCommand("copy"); $("copied").textContent = "Copied."; }); } catch (_) { try { document.execCommand("copy"); $("copied").textContent = "Copied."; } catch (__) { } } });
    if (window.__bareAuto === true || Q.get("auto") === "1") setTimeout(start, 400);
})();
