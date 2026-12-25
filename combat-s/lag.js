/* Only with ?lag=200 in the address of the page: the match as it looks when the server is 200 ms away, there and back. Nothing of this runs in an ordinary match.
   What it shows: the card leaves the hand at once, the Trick flies at once and the shadow of a fighter stands on its place at once. The server's word comes later and only
   says on which beat the card works. If that is another beat than the page expected, the rest of the ring goes on slower or faster: nothing jumps, nothing is drawn twice.
   ?lag=200          the card carries the moment of the tap, and the server keeps that moment as long as its beat has not begun (what the live game should do)
   ?lag=200&stamp=0  the server counts from the moment the card arrives (simpler, but every card works later)
   The trip is not always the same: up to 30% shorter or longer. LAG.list holds what happened to every card. */
'use strict';
(() => {
  const P = new URLSearchParams(location.search),
    L = Math.max(0, Math.min(2000, +P.get('lag') || 0)) / 100, // in tenths of a second, the ticks of the match
    stamp = P.get('stamp') !== '0',
    list = [];
  let way = [],
    a = 77;
  const rnd = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // the tick on which the server lets a card work that was tapped at tick t and needed `trip` ticks to get there and back
  const due = (c, t, trip) => {
    const b = RULES.beat;
    if (c.trick) return Math.ceil(t + trip) + RULES.trick;
    const now = Math.ceil((t + RULES.settle - 2) / b) * b;
    return stamp ? Math.max(now, Math.ceil((t + trip + 1) / b) * b) : Math.ceil((t + trip + RULES.settle - 2) / b) * b;
  };
  const move = (e, t) => {
    const i = g.pend.indexOf(e);
    if (i < 0 || e.t === t) return;
    g.pend.splice(i, 1);
    e.t = t;
    g.book(e);
  };
  const real = put,
    tick = step;
  put = (s, id, l, u) => {
    const had = new Set(g.pend);
    if (!real(s, id, l, u)) return false;
    const e = s === 0 && L && g.pend.find((q) => !had.has(q) && q.s === 0 && q.c.id === id);
    if (e) {
      const trip = L * (0.7 + 0.6 * rnd()),
        q = { g, e, id, trick: e.c.trick, tap: g.t, plain: e.t, guess: due(e.c, g.t, L), due: due(e.c, g.t, trip), at: g.t + trip, held: 0 };
      move(e, q.guess);
      way.push(q);
      list.push(q);
    }
    return true;
  };
  step = () => {
    way = way.filter((q) => {
      if (q.g !== g || !g.pend.includes(q.e)) return false;
      if (g.t + 1 >= q.at) {
        // the answer is here
        move(q.e, Math.max(q.due, g.t + 1));
        return false;
      }
      // no answer yet, although the card should work now: it goes on waiting. Without the server's word nothing lands
      if (q.e.t <= g.t + 1) (q.held++, move(q.e, q.e.t + (q.trick ? 1 : RULES.beat)));
      return true;
    });
    tick();
  };
  window.LAG = { list, ms: L * 100, stamp };
})();
