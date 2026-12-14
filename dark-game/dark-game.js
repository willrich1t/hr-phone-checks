/* The test copy's one addition to the game (hr-phone-checks dark-game/, 14 Dec 2026). Its server is the client
   harness's fake, which stops a match at the opening (a client suite plays the rest), so Play opens the harness's
   busy match board here: the same search and opening, then a live board with both sides' performers on stage. */
(function () {
    "use strict";
    const hook = () => {
        const M = window.RR && window.RR.Match, H = window.__harness;
        if (!M || !H || typeof H.openMatch !== "function" || typeof M.begin !== "function") return false;
        const begin = M.begin;
        let inside = false;
        M.begin = function () {
            if (inside) return begin.apply(this, arguments);
            inside = true;
            Promise.resolve(H.openMatch({ dense: true }))
                .catch(e => console.warn("test match:", e && e.message))
                .finally(() => { inside = false; });
        };
        return true;
    };
    const timer = setInterval(() => { if (hook()) clearInterval(timer); }, 200);
})();
