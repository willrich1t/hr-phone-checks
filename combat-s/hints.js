/* The words of a match, all on one strip above the stages and never over the board (owner's rule D-209): the hints of the first match,
   what the card in your hand does, why a card was refused, the minute steps. Also the numbers at the top and the pause. One thing at a time.
   A hint counts as learned only when the player did it, or when it stood there long enough to be read. */
'use strict';
let msg = null, // a short message: {text, until, bad, gold}
  hint = null, // the hint on show: {k, text, html, l, s, id, t0, seen}
  hintRest = 0,
  hintT = 0,
  stripKey = '',
  markKey = '';
const learned = new Set(store.get('combat-s-learned', [])),
  shownTimes = {},
  READ = { ride: 2600 }, // learned by seeing it this long (ms); the others only by doing them
  STAY = { put: 1e9, win: 9000, stop: 9000, trick: 7000, ride: 2700 },
  MOST = { win: 3, trick: 2, ride: 1 }, // so often in one match; the others three times
  WIN = 'You win here'; // the words of aim.js on the stage
function tellLine(text, { ms = 1800, bad = false, gold = false } = {}) {
  msg = { text, until: performance.now() + ms, bad, gold };
  say(text);
  strip();
}
function know(k) {
  if (!learned.has(k)) {
    learned.add(k);
    store.set('combat-s-learned', [...learned]);
  }
  if (hint && hint.k === k) {
    hint = null;
    hintRest = performance.now() + 1500;
  }
}
function forgetHints() {
  learned.clear();
  store.set('combat-s-learned', []);
}
function hintsStart() {
  hint = null;
  msg = null;
  lastPlay = 0;
  hintRest = 0;
  for (const k in shownTimes) delete shownTimes[k];
}
// just before one of your cards is played: was it the thing a hint wants to teach?
let lastPlay = 0,
  stuck = 0; // Tricks dropped while no fighter was in the hand
function learnPlay(id, l) {
  const c = C[id];
  if (!g.can(0, id, l)) return;
  lastPlay = g.t;
  notePlay(c, l);
  if (!c.trick) {
    know('put');
    if (hint && hint.k === 'win' && hint.seen > 400 && fateAt(id, l) === 'wins') know('win');
    if (g.army[1][l].length && !g.army[0][l].length) know('stop');
  } else if (c.target && g.targets(0, c, l).length && (g.p[0].hand.some((i) => !C[i].trick) || ++stuck > 2)) know('trick'); // with nothing but Tricks in the hand it helps three times
}
// how the fight on stage l would go with this fighter: 'wins', 'holds', 'falls', or '' when no rival stands there. The same answer as the words on the board
const fates = new Map();
let fatesAt = null;
function fateAt(id, l, ms) {
  const t = match + '|' + g.t + '|' + g.p[0].plays;
  if (t !== fatesAt) {
    fatesAt = t;
    fates.clear();
  }
  const k = id + l;
  if (!fates.has(k)) {
    const o = CombatAim.stand(g, 0, id, l),
      f = CombatAim.fate(o);
    fates.set(k, f ? { k: f.k, ms: o.won || !o.ms ? 1e9 : o.ms } : { k: '', ms: 0 });
  }
  return ms ? fates.get(k).ms : fates.get(k).k;
}
const holding = () => (drag ? drag.id : sel),
  payable = () => g.p[0].hand.filter((i) => !C[i].trick && C[i].cost <= g.energy(0)),
  // a fighter that can be paid and a stage where it wins, first where nobody of mine stands
  winner = () => {
    const ls = [0, 1, 2].filter((l) => g.open[l] && g.army[1][l].length).sort((a, b) => g.army[0][a].length - g.army[0][b].length);
    for (const l of ls) for (const id of payable()) if (fateAt(id, l) === 'wins') return { id, l };
    return null;
  };
const FIND = {
  // the very first match starts with this one; later it helps somebody who has not played a card for ten seconds
  put() {
    if (g.p[0].plays > g.p[0].tricks || (learned.has('put') && g.t < 100)) return null;
    const text = sel && !drag ? 'Now tap a stage' : 'Drag a fighter onto a stage';
    if (hint && hint.k === 'put' && payable().includes(hint.id) && g.open[hint.l] && fateAt(hint.id, hint.l) !== 'falls') return { id: hint.id, l: hint.l, s: 0, text }; // stay with one
    const w = winner(),
      id = payable()[0],
      free = [1, 0, 2].find((k) => g.open[k] && !g.army[1][k].length);
    return w ? { ...w, s: 0, text } : id ? { id, l: free === undefined ? g.open.indexOf(true) : free, s: 0, text } : null;
  },
  // the main lesson: while a fighter is held every stage says how the fight there would go
  win() {
    if (g.p[0].plays - g.p[0].tricks < 1) return null;
    const say1 = { text: `Drop where it says ${WIN}`, html: `Drop where it says <em>${WIN}</em>`, s: 0, id: undefined, l: undefined },
      id = holding();
    if (id) return C[id] && !C[id].trick && [0, 1, 2].some((l) => !CombatAim.refusal(g, 0, C[id], l) && fateAt(id, l) === 'wins') ? say1 : null; // only while the words really stand on the board
    if (g.t - lastPlay < 15) return null; // first look at what the last card does
    if (hint && hint.k === 'win' && hint.id && payable().includes(hint.id) && g.open[hint.l] && fateAt(hint.id, hint.l) === 'wins') return { ...say1, id: hint.id, l: hint.l }; // stay with one
    const w = winner();
    return w ? { ...say1, ...w } : null;
  },
  stop() {
    let l = -1;
    for (let k = 0; k < 3; k++)
      if (g.open[k] && !g.army[0][k].length && !g.booked[0][k] && g.army[1][k].some((u) => !u.c.raid && g.t - u.start >= 12) && (l < 0 || g.hp[0][k] < g.hp[0][l])) l = k;
    if (hint && hint.k === 'stop' && l >= 0 && g.open[hint.l] && !g.army[0][hint.l].length && g.army[1][hint.l].length) l = hint.l; // stay with one stage
    if (l < 0) return null;
    // the fighter that wins there, or else the one that stands longest; one that would fall at once only when there is Energy to spare
    const ids = payable().sort((a, b) => fateAt(b, l, 1) - fateAt(a, l, 1)),
      id = ids.find((i) => fateAt(i, l) === 'wins') || ids.find((i) => fateAt(i, l) === 'holds' || (g.energy(0) >= 7 && fateAt(i, l)));
    if (!id && !(hint && hint.k === 'stop')) return null; // nothing to do about it yet: say it when it can be done
    return { l, s: 0, id, text: 'Your ride is hit! Put a fighter here' };
  },
  trick() {
    const must = g.p[0].hand.every((i) => C[i].trick); // no fighter left to play: any stage with rivals will do, as often as it is needed
    if ((g.p[0].plays < 2 && !must) || g.t - lastPlay < 30) return null; // not while the player is busy anyway
    for (const id of g.p[0].hand) {
      const c = C[id];
      if (!c.trick || !c.target || c.target === 'pull' || c.cost > g.energy(0)) continue;
      const ls = [0, 1, 2].filter((k) => g.open[k] && (must || g.army[0][k].length) && g.targets(0, c, k).length).sort((a, b) => !!g.army[0][b].length - !!g.army[0][a].length || g.army[1][b].length - g.army[1][a].length); // where a friend is fighting
      if (ls.length) return { id, l: ls[0], s: 1, must, text: K.AREA[c.target] ? 'Drop this Trick on the rivals' : 'Drop this Trick on a rival' };
    }
    return null;
  },
  ride() {
    const l = [0, 1, 2].find((k) => g.open[k] && !g.army[1][k].length && g.army[0][k].some((u) => !u.c.raid && g.t - u.start >= RULES.warm));
    return l === undefined ? null : { l, s: 1, ride: true, text: 'Nobody in front? It hits the ride!' };
  },
};
const ORDER = ['put', 'win', 'stop', 'trick', 'ride'];
// called at the end of every drawn picture
function lesson(now) {
  const dt = Math.min(100, now - hintT);
  hintT = now;
  if (!running || auto || paused || duo || g.win !== null) hint = null;
  else {
    if (hint) {
      const f = FIND[hint.k](),
        done = learned.has(hint.k) ? hint.k !== 'put' || (lastPlay && g.t - lastPlay < 5) : ['put', 'trick'].includes(hint.k) && lastPlay && g.t - lastPlay < 5; // the player did it: away with it at once
      hint.past = !f && !done && now - hint.t0 < 1600; // no longer true: the light goes out, the words stay until they can be read
      if (hint.past) Object.assign(hint, { id: undefined, seen: hint.seen + dt });
      else if (!f || done || (now - hint.t0 > STAY[hint.k] && !(hint.k === 'win' && holding()))) {
        hint = null;
        hintRest = now + 1600;
      } else {
        Object.assign(hint, { id: undefined }, f);
        if (!msg && (hint.k === 'win' || (!drag && !(sel && hint.k !== 'put')))) hint.seen += dt; // it can only be read while nothing else stands on the strip
        if (READ[hint.k] && hint.seen >= READ[hint.k]) know(hint.k);
      }
    }
    // a ride under attack does not wait for another hint to end
    const alarm = !learned.has('stop') && (shownTimes.stop || 0) < 3 && (hint ? !['stop', 'put', 'win'].includes(hint.k) && now - hint.t0 > 1000 : now < hintRest) && FIND.stop(),
      // the main lesson comes the moment a fighter is held and the words stand on the board
      now1 = !learned.has('win') && (shownTimes.win || 0) < 3 && holding() && !(hint && ['put', 'win', 'stop'].includes(hint.k)) && FIND.win();
    if (alarm || now1) {
      hint = null;
      hintRest = 0;
    }
    if (!hint && now > hintRest && (now1 || (!msg && !drag)))
      for (const k of now1 ? ['win'] : ORDER) {
        if (learned.has(k) && k !== 'put') continue;
        const f = FIND[k]();
        if (!f || (!f.must && (shownTimes[k] || 0) >= (MOST[k] || 3))) continue;
        hint = { k, t0: now, seen: 0, ...f };
        if (!f.must) shownTimes[k] = (shownTimes[k] || 0) + 1;
        say(f.text);
        break;
      }
  }
  if (msg && now > msg.until) msg = null;
  strip();
  hintMarks(now);
}
// ---- the strip
function cardLine(c, z, short) {
  const n = c.trick || short // while a card is held its numbers stand on the card itself
    ? ''
    : `<i>${c.count > 1 ? c.count + ' fighters, each ' : ''}${X.num(c.hp, z).toLocaleString('en')} health, hits ${X.num(c.atk, z)}</i>`;
  return `<b>${c.name}</b> ${n}${short ? '' : '<br>'}${X.lines(c, z).replace(/(\d) s\b/g, '$1\u00a0s')}`; // "2 s" stays on one line
}
function strip() {
  const e = $('line'),
    id = drag ? drag.id : sel,
    looked = typeof look !== 'undefined' && look && typeof lookText === 'function' ? lookText(look) : '';
  let h = '',
    c = '';
  if (running && !paused) {
    if (msg && msg.bad) {
      h = msg.text;
      c = 'bad';
    } else if (hint && (hint.k === 'put' || (hint.k === 'win' && id && !hint.past))) {
      h = hint.html || hint.text;
      c = 'gold';
    } else if (id && C[id]) {
      h = cardLine(C[id], ZL, 1);
      c = 'card1';
    } else if (looked) {
      h = looked;
      c = 'card1';
    } else if (msg) {
      h = msg.text;
      c = msg.gold ? 'gold' : 'say1';
    } else if (hint) {
      h = hint.html || hint.text;
      c = 'gold';
    }
  }
  if (c + h === stripKey) return;
  stripKey = c + h;
  e.className = c;
  e.innerHTML = h;
  e.hidden = !h;
}
function tip() {
  strip();
  $('tip').textContent = $('line').textContent; // read out loud by play.js
}
// ---- light on what the hint is about: the card in the hand, the stage, the fighter. No words on the board
const low = (h) => !h.s || !g.army[0][h.l].length; // a rival with nobody in front has walked into your half
let flight;
function hintMarks(now) {
  const h = hint && !hint.past ? hint : null,
    p = still ? 0.8 : 0.55 + 0.45 * Math.sin(now / 190),
    key = h && h.id && !drag && running ? [h.id, h.l, low(h), g.p[0].hand.join(), side, scale, !sel].join('|') : '';
  if (key !== markKey) {
    markKey = key;
    document.querySelectorAll('#cards .card').forEach((b) => b.classList.toggle('lit', !!key && b.dataset.id === h.id));
    const b = key && document.querySelector(`#cards .card[data-id="${h.id}"]`),
      G = $('game').getBoundingClientRect(),
      d = $('demo');
    d.hidden = !b || !!sel;
    if (flight) flight = flight.cancel(); // the card that flies from the hand to the stage
    if (b && !d.hidden) {
      const r = b.getBoundingClientRect(),
        v = cv.getBoundingClientRect();
      const x0 = (r.left + r.width / 2 - G.left) / scale,
        y0 = (r.top + r.height / 2 - G.top) / scale,
        x1 = (v.left - G.left) / scale + LX[h.l],
        y1 = low(h) ? MID + HALF * 0.42 : MID - HALF * 0.3,
        at = (x, y, offset, opacity = 1) => ({ transform: `translate(${x}px, ${y}px)`, opacity, offset, easing: 'ease' });
      d.style.setProperty('--x0', x0 + 'px');
      d.style.setProperty('--y0', y0 + 'px');
      // plain numbers: from keyframes with var() Chrome went on painting the stage of the lesson before
      if (!still) flight = d.animate([at(x0, y0, 0), at(x0, y0, 0.12), at(x1, y1, 0.68), at(x1, y1, 0.82), at(x1, y1, 1, 0)], { duration: 1900, iterations: Infinity });
      d.innerHTML = still ? '' : `<img src="${thumb(C[h.id])}" alt=""><u></u>${h.k === 'win' ? `<em>${WIN}</em>` : ''}`;
      d.classList.toggle('stands', still);
    }
  }
  if ($('demo').hidden === false && sel) $('demo').hidden = true;
  // the goal, for the first two and a half seconds: these are the rides to break
  if (running && !paused && !auto && g.t < 34 && g.win === null)
    for (let l = 0; l < 3; l++) ringBox(LX[l] - 47, TOP + 18, 94, 98, p);
  if (!h || paused || !running) return;
  if (h.ride) ringBox(LX[h.l] - 47, TOP + 18, 94, 98, p);
  else if (h.l !== undefined) {
    const y = low(h) ? MID + 8 : TOP + 118,
      hh = HALF - 126;
    ringBox(LX[h.l] - LW / 2 + 11, y, LW - 22, hh, p, h.k === 'win' ? '#8dffa8' : undefined);
  }
}
function ringBox(x, y, w, h, al, col = '#ffe66b') {
  cx.save();
  cx.globalAlpha = 0.35 + 0.6 * al;
  cx.lineWidth = 7;
  cx.strokeStyle = '#1a1030';
  cx.beginPath();
  cx.roundRect ? cx.roundRect(x, y, w, h, 22) : cx.rect(x, y, w, h);
  cx.stroke();
  cx.lineWidth = 4;
  cx.strokeStyle = col;
  cx.stroke();
  cx.restore();
}
// ---- the numbers at the top. The clock counts one way for the whole match: the time that is left
let hudKey = '';
const mmss = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
// the next step of the hits on rides, read from the engine, so any rule of steps works: {t, n, len} or null
function nextStep() {
  const q = RULES.ramp,
    k = Math.max(0, Math.floor((g.t - q.from) / q.per) + 1),
    t = q.from + q.per * k,
    n = g.mulAt(t);
  return n > g.mul() && t < RULES.end ? { t, n, len: k ? q.per : q.from } : null;
}
const write = (e, t) => e.textContent !== String(t) && (e.textContent = t);
function hud(force) {
  const e = g.energy(0),
    left = Math.max(0, Math.ceil((RULES.end - g.t) / 10)),
    st = nextStep(),
    top = !st,
    to = st ? st.t - g.t : 0, // time until the next step
    k = [Math.floor(e * 20), g.score.join(), hype, left, sel, nagged, Math.floor(g.t / 5)].join('|');
  if (k === hudKey && !force) return;
  hudKey = k;
  $('en').style.transform = `scaleX(${(e / RULES.cap).toFixed(3)})`;
  write($('enn'), nagged ? 'Full! Play a card' : Math.floor(e + 1e-6));
  document.querySelectorAll('#cards .card').forEach((b) => {
    const c = C[b.dataset.id],
      f = c ? Math.min(1, e / c.cost) : 1;
    b.classList.toggle('dim', f < 1);
    b.classList.toggle('on', !!c && sel === c.id);
    const i = b.querySelector('i');
    if (i) i.style.transform = `scaleY(${(1 - f).toFixed(3)})`;
  });
  for (const [box, n, who] of [
    ['them', g.score[1], 'The rival'],
    ['you', g.score[0], 'You'],
  ]) {
    const p = $(box).parentElement;
    if (!p.hasAttribute('aria-label')) $(box).textContent = ''; // the first match: write the label too
    if ($(box).textContent === String(n)) continue;
    $(box).textContent = n;
    p.querySelectorAll('.pip').forEach((x, i) => x.classList.toggle('on', i < n));
    p.setAttribute('aria-label', `${who}: ${n} of ${RULES.need} rides broken`);
  }
  const soon = !top && to <= 50 && g.win === null;
  write($('dialt'), soon ? `×${st.n} in ${Math.max(1, Math.ceil(to / 10))}` : 'Ride hits');
  write($('dial'), soon ? '' : '×' + g.mul());
  $('dialb').style.transform = `scaleX(${(top ? 1 : 1 - to / st.len).toFixed(3)})`;
  $('dialw').classList.toggle('soon', soon);
  const end = left <= 60 && g.win === null;
  write($('clock'), end ? left + ' s' : mmss(left));
  $('clock').classList.toggle('last', end);
  if (end && !hud.told && g.t > 10) tellLine('Last minute! More broken rides wins', { ms: 3000, gold: true });
  hud.told = end;
}
// ---- pause. It also comes by itself when the page is hidden, scrolled away or too low to play
function pause(on) {
  if (!running) return;
  const to = typeof on === 'boolean' ? on : !paused;
  if (to === paused) return;
  if (!to && !$('turn').hidden) return;
  paused = to;
  if (paused) {
    drag = null;
    $('ghost').hidden = $('emo').hidden = $('demo').hidden = true;
    markKey = '';
    Snd.stopMusic(0.25);
  } else {
    last = performance.now();
    if (held) {
      const f = held;
      held = null;
      f();
    }
    Snd.startMusic(g.t / 10 + acc / 1000);
  }
  $('hold').hidden = !paused;
  $('pause').setAttribute('aria-label', paused ? 'Go on' : 'Pause');
  strip();
  if (paused) $('resume').focus({ preventScroll: true });
  else if ($('hold').contains(document.activeElement) || document.activeElement === document.body) $('pause').focus({ preventScroll: true });
}
// only a window too low for any layout is covered, and then the match waits
function blocked() {
  const low = innerHeight < 240;
  $('turn').hidden = !low;
  if (low && running) pause(true);
}
