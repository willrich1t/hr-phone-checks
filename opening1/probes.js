/* What this phone and browser are and can do (WebGL 2 or 1, the GPU's name, the compressed texture formats, the largest
   texture, the page's tools): the phone round's page/probes.js device(), without its picture probe. */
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
    window.HRProbes = { device };
})();
