/* A rival that thinks ahead works here, off the page's own thread. It follows the match move by move, like somebody who sits at the table:
   it is told its own deck, the levels, and every card that is played. It is never told your deck or your hand: here your cards are blanks until you play them. */
importScripts('core.js?v=eea98746', 'pilot.js?v=eea98746', 'think.js?v=eea98746');
let g = null,
  brain = null,
  side = 1;
const blank = (i) => '?' + i;
onmessage = ({ data: d }) => {
  if (d.init) {
    const q = d.init,
      C = CombatS.compile(q.cards);
    side = q.side ?? 1;
    const me = q.me || q.B, // its own deck, level and shuffle
      you = { deck: [0, 1, 2, 3, 4, 5, 6, 7].map(blank), level: (q.you || q.A).level, seed: 1 };
    g = new CombatS.Match(C, q.rules, side ? you : me, side ? me : you);
    brain = new CombatThink.Thinker({ seed: q.seed, n: q.n || 8, w: q.w, ms: 250, ...q.o, ...q.opt });
    return;
  }
  for (const p of d.plays) {
    g.tick(p.t);
    const q = g.p[p.s];
    if (p.s !== side && !q.hand.includes(p.id)) {
      // a card seen for the first time takes the place of a blank one
      const i = q.hand.findIndex((x) => x[0] === '?');
      q.hand[i < 0 ? 0 : i] = p.id;
      q.lv[p.id] = p.lv || q.avg;
    }
    const u = p.aim ? g.army[1 - p.s][p.l].find((x) => x.id === p.aim) : null;
    g.play(p.s, p.id, p.l, u);
    brain.watch(g, side);
  }
  g.tick(d.t);
  postMessage({ n: d.n, move: g.win === null ? brain.choose(g, side) : null });
};
