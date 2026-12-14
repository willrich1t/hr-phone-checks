/* Samsung dark mode readout (hr-phone-checks dark-game/, 14 Dec 2026). While a card dialog is open, a strip at the
   top of the screen shows why a paint may still be dimmed on this phone:
     1  the browser, the screen and the text zoom;
     2  every input PaintKeep's paints read, as the page hands it to the paint thread: a value of a type the paint
        thread cannot take sends that element's paint to the main thread, which the dark mode dims to half;
     3  gold swatches: A the dialog's own Gems button paint, copied with fresh paint values beside the strip;
        B the same, fresh, inside the dialog; C a canvas (always exact); D the Gems button itself, read where it is;
        a second row, one gold paint per kind of input (U unregistered, C colour, L length, N number, S any, G a
        gradient and path, Bl a blur, F and K the game's own fill and gradient paints, c a plain CSS colour).
   Nothing here changes the game. */
(function () {
    const SWATCHES = false;
    "use strict";
    const ENV = ["--rr-kcur", "--rr-kem", "--rr-krem", "--rr-kvw", "--rr-kvh"];
    const SIDES = ["t", "r", "b", "l"];
    const inputsOf = name => {
        if (/^rr-k-g\d+$/.test(name)) return ["--rr-kg" + name.slice(6)].concat(ENV);
        if (name === "rr-k-f") return ["--rr-kf", "--rr-kcur"];
        if (name === "rr-k-box") {
            const k = ["--rr-ksh", "--rr-kdpr", "--rr-kout", "--rr-ksnap"];
            for (const s of SIDES) k.push("--rr-kbw-" + s, "--rr-kbs-" + s, "--rr-kbc-" + s);
            return k.concat(["--rr-kbr-tl", "--rr-kbr-tr", "--rr-kbr-br", "--rr-kbr-bl"], ENV);
        }
        return [];
    };
    const paintsOf = cs => [...String(cs.backgroundImage + " " + cs.borderImageSource).matchAll(/paint\(([\w-]+)\)/g)].map(m => m[1]);
    const tag = el => (el.id ? "#" + el.id : "") + (typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : el.tagName.toLowerCase());
    function types() {
        let painted = 0, odd = 0;
        const seen = new Map();
        for (const el of document.querySelectorAll("*")) {
            if (el.closest && el.closest("#rr-diag")) continue;
            const cs = getComputedStyle(el), names = paintsOf(cs);
            if (!names.length) continue;
            painted++;
            let map = null;
            try { map = el.computedStyleMap(); } catch (_) { }
            for (const n of new Set(names)) for (const p of inputsOf(n)) {
                let v = null, t = "none", s = "";
                try { v = map && map.get(p); } catch (e) { t = "throws"; }
                if (v) { t = v.constructor.name; s = String(v); }
                const colour = t === "CSSStyleValue" && /^(rgba?|hsla?|color)\(|^#|^[a-z]+$/i.test(s) && !/mix|light-dark|from /i.test(s);
                if (t === "CSSUnitValue" || t === "CSSKeywordValue" || t === "CSSUnparsedValue" || colour) continue;
                odd++;
                const key = p + " " + t + " " + s.slice(0, 40);
                if (!seen.has(key)) seen.set(key, tag(el));
            }
        }
        return { painted, odd, first: [...seen.entries()].slice(0, 4).map(([k, e]) => k + " @" + e) };
    }
    function fresh(btn) {
        const cs = getComputedStyle(btn);
        const copy = btn.cloneNode(true);
        copy.removeAttribute("data-act");
        copy.style.backgroundImage = cs.backgroundImage.replace(/paint\(([\w-]+)\)/g, "paint($1)");
        copy.style.borderImageSource = cs.borderImageSource;
        for (const n of new Set(paintsOf(cs))) for (const p of inputsOf(n)) {
            const v = cs.getPropertyValue(p);
            if (v) copy.style.setProperty(p, v.trim());
        }
        copy.style.pointerEvents = "none";
        return copy;
    }
    let strip = null, inDialog = null, shown = null;
    function remove() {
        try { strip && strip.remove(); inDialog && inDialog.remove(); } catch (_) { }
        strip = inDialog = shown = null;
    }
    function show(dialog) {
        remove();
        shown = dialog;
        const gems = [...dialog.querySelectorAll("button,[data-act]")].find(b => /^\s*Gems/i.test(b.textContent || ""));
        strip = document.createElement("div");
        strip.id = "rr-diag";
        strip.setAttribute("style", "position:fixed;left:0;right:0;top:0;z-index:2147483647;padding:4px 6px;background:#000;color:#fff;font:11px/1.35 system-ui,sans-serif;pointer-events:none;white-space:pre-wrap;word-break:break-all");
        const ua = navigator.userAgent, sb = (/SamsungBrowser\/([\d.]+)/.exec(ua) || [])[1] || "-", cr = (/Chrome\/([\d.]+)/.exec(ua) || [])[1] || "-";
        const root = document.documentElement, rcs = getComputedStyle(root);
        const zoom = root.getAttribute("data-rr-text-zoom") || rcs.getPropertyValue("--rr-tz").trim() || "1";
        const lines = [];
        lines.push("Samsung " + sb + " | Chrome " + cr + " | dpr " + devicePixelRatio + " | " + innerWidth + "x" + innerHeight + " | text zoom " + zoom
            + " | motion " + (matchMedia("(prefers-reduced-motion: reduce)").matches ? "reduce" : "full") + " | keep " + (window.RR && RR.__test && RR.__test.PaintKeep ? RR.__test.PaintKeep.on() : "?"));
        const t = types();
        lines.push("inputs: " + t.painted + " painted, " + t.odd + " odd" + (t.first.length ? "\n  " + t.first.join("\n  ") : ""));
        const text = document.createElement("div");
        text.textContent = lines.join("\n");
        strip.appendChild(text);
        const row = document.createElement("div");
        row.setAttribute("style", "display:flex;gap:6px;align-items:center;margin-top:3px");
        const label = s => { const b = document.createElement("b"); b.textContent = s; b.setAttribute("style", "font:700 12px system-ui;color:#fff"); return b; };
        if (gems) {
            const a = fresh(gems);
            a.style.width = "96px"; a.style.height = "40px"; a.style.flex = "none"; a.style.margin = "0";
            row.appendChild(label("A")); row.appendChild(a);
            const b = fresh(gems);
            b.style.position = "absolute"; b.style.left = "12px"; b.style.top = "12px"; b.style.width = "96px"; b.style.height = "40px"; b.style.zIndex = "50"; b.style.margin = "0";
            const tagB = document.createElement("b"); tagB.textContent = "B";
            tagB.setAttribute("style", "position:absolute;left:112px;top:20px;z-index:50;font:700 14px system-ui;color:#fff;pointer-events:none");
            inDialog = document.createElement("div");
            inDialog.setAttribute("style", "position:absolute;left:0;top:0;width:0;height:0;pointer-events:none");
            inDialog.appendChild(b); inDialog.appendChild(tagB);
            dialog.appendChild(inDialog);
        }
        const c = document.createElement("canvas");
        c.width = 96; c.height = 40;
        c.setAttribute("style", "width:96px;height:40px;flex:none");
        try { const x = c.getContext("2d"); x.fillStyle = "#F7C454"; x.fillRect(0, 0, 96, 40); } catch (_) { }
        row.appendChild(label("C")); row.appendChild(c);
        if (gems) {
            const r = gems.getBoundingClientRect();
            const d = document.createElement("span");
            d.textContent = "D = the Gems button below (" + Math.round(r.width) + "x" + Math.round(r.height) + ")";
            d.setAttribute("style", "color:#fff");
            row.appendChild(d);
        } else row.appendChild(label("no Gems button in this dialog"));
        strip.appendChild(row);
        /* (d4: the swatch rows of d2 and d3 answered their question, 14 Dec 15:00 UTC: a repeated paint is dimmed, one
           placed once is exact; the game now places every paint once, so this strip shows only the game's own Gems) */
        if (SWATCHES) {
        /* one gold swatch per kind of paint input (dark-diag-w.js): which kind does this phone dim? */
        const kinds = document.createElement("div");
        kinds.setAttribute("style", "display:flex;gap:4px;align-items:center;margin-top:3px;flex-wrap:wrap");
        const swatch = (name, style) => {
            const w = document.createElement("span");
            w.setAttribute("style", "display:inline-flex;align-items:center;gap:2px");
            const b = document.createElement("b"); b.textContent = name; b.setAttribute("style", "font:700 11px system-ui;color:#fff");
            const box = document.createElement("i");
            box.setAttribute("style", "display:block;width:30px;height:22px;" + style);
            w.appendChild(b); w.appendChild(box); kinds.appendChild(w);
        };
        swatch("U", "background-image:paint(dg-u);--dgu:1");
        swatch("C", "background-image:paint(dg-c);--dgc:#fff");
        swatch("L", "background-image:paint(dg-l);--dgl:2px");
        swatch("N", "background-image:paint(dg-n);--dgn:1");
        swatch("S", "background-image:paint(dg-s);--dgs:a");
        swatch("G", "background-image:paint(dg-g);--dgu:1");
        swatch("Bl", "background-image:paint(dg-b);--dgu:1");
        swatch("F", "background-image:paint(rr-k-f);--rr-kf:#F7C454;--rr-kcur:#fff");
        swatch("K", "background-image:paint(rr-k-g0);--rr-kg0:linear-gradient(#F7C454,#F7C454)");
        swatch("c", "background:#F7C454");
        strip.appendChild(kinds);
        /* the same gold paint in a box with a border: repeated under the border (as the game's panels are), drawn once
           over the whole box, drawn once inside it, clipped to the inside */
        const borders = document.createElement("div");
        borders.setAttribute("style", "display:flex;gap:4px;align-items:center;margin-top:3px;flex-wrap:wrap");
        const framed = (name, style) => {
            const w = document.createElement("span");
            w.setAttribute("style", "display:inline-flex;align-items:center;gap:2px");
            const b = document.createElement("b"); b.textContent = name; b.setAttribute("style", "font:700 11px system-ui;color:#fff");
            const box = document.createElement("i");
            box.setAttribute("style", "display:block;box-sizing:border-box;width:44px;height:26px;border:4px solid transparent;background-image:paint(dg-u);--dgu:1;" + style);
            w.appendChild(b); w.appendChild(box); borders.appendChild(w);
        };
        framed("T1", "");
        framed("T2", "background-origin:border-box");
        framed("T3", "background-repeat:no-repeat");
        framed("T4", "background-clip:padding-box");
        framed("T5", "background-image:paint(rr-k-f);--rr-kf:#F7C454;--rr-kcur:#fff");
        framed("T6", "background-image:paint(rr-k-f);--rr-kf:#F7C454;--rr-kcur:#fff;background-origin:border-box");
        strip.appendChild(borders);
        }
        document.body.appendChild(strip);
    }
    const look = () => {
        const dialog = document.querySelector(".card-dialog");
        if (!dialog) { if (shown) remove(); return; }
        if (dialog === shown) return;
        shown = dialog;
        setTimeout(() => { if (document.querySelector(".card-dialog") === dialog) show(dialog); }, 2500);
    };
    if (SWATCHES) try {
        const reg = (name, syntax, initialValue) => { try { CSS.registerProperty({ name, syntax, inherits: false, initialValue }); } catch (_) { } };
        reg("--dgc", "<color>", "black"); reg("--dgl", "<length>", "0px"); reg("--dgn", "<number>", "0"); reg("--dgs", "*", "x");
        CSS.paintWorklet.addModule(new URL("dark-diag-w.js?v=1", document.currentScript ? document.currentScript.src : location.href).href).catch(() => undefined);
    } catch (_) { }
    setInterval(look, 500);
})();
