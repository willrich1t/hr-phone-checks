/* The final check's hook in the deck thread's bare page (13 Dec 2026). export.mjs --bare copies that page into the
   folder bare/ and loads this file in front of its scripts. On a round's step (?run=n&ret=...&key=...) the page calls
   window.__bareDone(result) when it has measured: the result (a small object, its short line) is written into the
   round's row as that step's result and the page goes back to the round page; window.__bareAuto tells the page that a
   round runs it (start at once, no button). Without ?run it does nothing and the page shows its own line. A page that
   never calls back is written down as such after six minutes and the round goes on. The screen is kept on as on every
   page of the round. Nothing is sent anywhere. */
(function () {
  "use strict";
  var Q = new URLSearchParams(location.search);
  var run = Q.has("run") ? Number(Q.get("run")) : -1, ret = Q.get("ret") || "", key = Q.get("key") || "hrRound";
  var lock = null;
  var awake = function () {
    if (document.visibilityState !== "visible" || (lock && !lock.released)) return;
    try { if (navigator.wakeLock) navigator.wakeLock.request("screen").then(function (l) { lock = l; }, function () { }); } catch (_) { }
  };
  document.addEventListener("visibilitychange", awake);
  awake();
  window.__bareAuto = run >= 0 && !!ret;
  var done = false;
  var write = function (res) {
    try {
      var r = JSON.parse(localStorage.getItem(key) || "{}") || {};
      r.results = Array.isArray(r.results) ? r.results : [];
      r.results[run] = res;
      localStorage.setItem(key, JSON.stringify(r));
    } catch (_) { }
  };
  window.__bareDone = function (result) {
    if (!window.__bareAuto || done) return false;
    done = true;
    var json = "";
    try { json = JSON.stringify(result === undefined ? null : result); } catch (_) { json = "null"; }
    /* (kept small: it travels in the results link) */
    write(json.length > 1500 ? { v: 1, kind: "bare", err: "bare result " + json.length + " characters" } : { v: 1, kind: "bare", bare: JSON.parse(json) });
    setTimeout(function () { location.replace(ret); }, 300);
    return true;
  };
  if (window.__bareAuto) setTimeout(function () {
    if (done) return;
    done = true;
    write({ v: 1, kind: "bare", err: "the bare page did not finish in 6 minutes" });
    location.replace(ret);
  }, 360000);
})();
