/* The hand, and how a player picks a card, a stage and a target: with a finger, a mouse, the keyboard or a screen reader. All four ways see the same
   preview (board.js draws it, aim.js works it out) and end in tryPlay(). */
'use strict';
// ---- the hand: four fixed places. A new card appears where the old one was, and the buttons stay, so a finger or the keyboard focus never loses its card
let slots = [null, null, null, null],
  slotsOf = null,
  handKey = '',
  look = null; // a fighter or ride the player tapped to read about
function hand() {
  const p = g.p[0],
    box = $('cards');
  if (slotsOf !== g) {
    slotsOf = g;
    look = keys = null;
    mark = { u: null, l: null, lost: -1e9 };
    slots = p.hand.slice(0, 4);
    box.textContent = '';
  } else {
    slots = slots.map((id) => (p.hand.includes(id) ? id : null));
    for (const id of p.hand) if (!slots.includes(id)) slots[slots.indexOf(null)] = id;
  }
  while (box.children.length < 4) box.append(document.createElement('button'));
  slots.forEach((id, i) => {
    const b = box.children[i];
    if ((b.dataset.id || '') === (id || '') && b.className) return;
    const c = id && C[id];
    b.className = 'card' + (!c ? ' gap' : c.trick ? ' trick' : '');
    b.disabled = !c;
    if (!c) {
      delete b.dataset.id;
      b.setAttribute('aria-label', `Place ${i + 1}: the next card is on its way`);
      b.innerHTML = '';
      return;
    }
    b.dataset.id = id;
    b.setAttribute('aria-label', `${c.name}, costs ${c.cost}. ${X.lines(c, ZL)}`);
    b.innerHTML = X.cardFace
      ? X.cardFace(c, ZL) + '<i></i>'
      : `<img src="${thumb(c)}" alt="" draggable="false"><i></i><b>${c.cost}</b>${X.tag(c) ? `<em>${X.tag(c)}</em>` : ''}<span>${c.trick ? X.face(c, ZL) : `<s>✦</s>${X.num(c.atk, ZL)} <s class="h">♥</s>${X.num(c.hp, ZL)}`}</span>`;
    if (g.t > 5 && !still && b.animate) b.animate([{ transform: 'translateY(26px) scale(.8)', opacity: 0 }, {}], { duration: 200, easing: 'ease-out' });
  });
  const n = p.q[0];
  $('next').innerHTML = n ? `<small>Next</small><img src="${thumb(C[n])}" alt="Next: ${C[n].name}">` : '';
  handKey = '';
}
// ---- what the tapped fighter is and does, in one short text
function lookText(q) {
  if (q.ride !== undefined)
    return closed[q.l]
      ? ''
      : `<b>${q.s ? 'The rival’s ride' : 'Your ride'}</b> ${A.fmt(g.hp[q.s][q.l])} of ${A.fmt(g.max[q.s])} health. ${q.s ? 'Break two of these to win.' : 'Lose two of these and you lose.'}`;
  const u = g.army.flat(2).find((x) => x.id === q.id);
  if (!u) return '';
  // two short lines: how it stands now, and what it does. Side, level and the full bar stand on the board
  const c = u.c,
    d = A.danger(g, u),
    lv = Math.round((u.z - K.HP) / RULES.lvStep) + 1,
    now = [`health ${A.fmt(u.hp)}`];
  if (u.sh) now.push(`shield ${A.fmt(u.sh)}`);
  if (u.atk) now.push(`hits ${A.fmt(u.atk)}`);
  if (lv !== LEVEL) now.push(`level ${lv}`);
  else if (d && !u.sh) now.push(`falls in ${d.hits} s`);
  return `<b>${c.name}</b> <i>${now.join(', ')}</i><br>${c.n > 0 ? X.lines(c, u.z) : c.id === 'phoenix_reborn' ? 'Back from a knockout, once.' : 'A helper.'}`;
}
const say = (x) => {
  $('live').textContent = x;
};
// what the rival plays, for the screen reader: a voice of its own, so it never cuts off what the player has just heard
const voice2 = $('live').cloneNode(false);
voice2.id = 'live2';
voice2.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)';
$('live').after(voice2);
const heard = new WeakSet();
function hear() {
  for (const e of g.pend) {
    if (!e.draw || heard.has(e)) continue;
    heard.add(e);
    if (e.s || auto) voice2.textContent = `${e.s ? 'Rival' : 'You'}: ${e.c.name}, ${A.STAGE[e.l]} stage.`;
  }
}
// one short line for refusals: above the stages when hints.js is there, else on the board
function refuse(l, text) {
  play('bad', 0.4);
  if (window.tellLine) tellLine(text, { ms: 1400, bad: true });
  else {
    say(text);
    if (l !== null) floats.push({ x: LX[l], y: MID + 40, t: performance.now(), d: 1100, text, c: '#fff', big: 1 });
  }
}
// ---- aiming
function at(e) {
  const r = cv.getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
}
function laneAt(x, y) {
  if (y > BOT + 4 || y < 20) return null;
  const l = x < (LX[0] + LX[1]) / 2 ? 0 : x < (LX[1] + LX[2]) / 2 ? 1 : 2;
  return Math.abs(x - LX[l]) < LW / 2 + 8 ? l : null;
}
// the rival fighter under the finger, or null: then the card's own rule chooses (the front one, or the strongest)
function aimAt(id, x, y, l, side = 0) {
  const c = C[id];
  if (!c.trick || l === null || !c.aimed) return null;
  let best = null,
    d0 = 1.15;
  for (const u of g.army[1 - side][l]) {
    const r = U.get(u.id);
    if (!r) continue;
    const h = r.h || 80,
      d = Math.hypot((r.x - x) / Math.max(34, h * 0.45), (r.y - h * 0.45 - y) / Math.max(38, h * 0.6));
    if (d < d0) {
      d0 = d;
      best = u;
    }
  }
  return best;
}
/* A Trick never jumps to somebody the player did not see: `mark` remembers who the preview shows. When that fighter is knocked out or moved away, a chosen
   target cancels the aim until the finger moves on; a target the card chose by itself blocks the drop for a third of a second. */
let mark = { u: null, l: null, lost: -1e9, x: 0, y: 0 };
const gone = (u, l) => !u.live || u.l !== l;
function watch(now) {
  const h = held2();
  if (!h || h.lane === null || h.lane === undefined || !C[h.id].trick) {
    mark = { u: null, l: null, lost: -1e9, id: h && h.id };
    return;
  }
  const c = C[h.id];
  if (drag && drag.gone) return;
  if (aimU && gone(aimU, h.lane)) {
    if (drag) {
      drag.gone = true;
      drag.gx = drag.x;
      drag.gy = drag.y;
    }
    aimU = null;
    mark = { u: null, l: h.lane, lost: now, id: h.id };
    return;
  }
  const f = c.aimed || c.target === 'pull' ? A.foresee(g, 0, h.id, h.lane, aimU) : null,
    u = f && f.ok ? f.lock : null;
  if (mark.u && mark.id === h.id && mark.l === h.lane && mark.u !== u && !mark.u.live) mark.lost = now;
  mark.u = u;
  mark.l = h.lane;
  mark.id = h.id;
}
const slipped = () => performance.now() - mark.lost < 350;
/* A card dropped a blink too early waits on its stage as a pale shadow and starts by itself when the Energy is there. One card per side can wait; a new drop,
   or picking the card up again, takes it back. When its target goes in the meantime, it comes back too and nothing is spent. */
const later = [null, null];
function park(s, id, l, u) {
  const f = A.foresee(g, s, id, l, u || null);
  const lock = f.lock || null;
  later[s] = { g, s, id, l, u: u || (C[id].aimed && lock) || null, lock, at: lock && lock.l, ticks: Math.max(1, f.wait) };
}
function due() {
  for (const s of [0, 1]) {
    const w = later[s];
    if (!w) continue;
    if (w.g !== g || g.win !== null || !g.p[s].hand.includes(w.id)) {
      later[s] = null;
      continue;
    }
    const f = A.foresee(g, s, w.id, w.l, w.u),
      lost = !!w.lock && gone(w.lock, w.at);
    if (f.ok && !lost && f.wait) continue;
    later[s] = null;
    const ok = f.ok && !lost && put(s, w.id, w.l, w.u);
    if (s) continue;
    if (ok) say(`${C[w.id].name}, ${A.STAGE[w.l]} stage. ${A.words(f, g)}`);
    else refuse(w.l, lost ? 'Target gone' : f.text || 'Target gone');
    hand();
    hud(true);
  }
}
// every way of playing a card ends here. u = the fighter the player chose, or nothing. A refused card costs nothing and stays in the hand
function tryPlay(id, l, u) {
  if (!g || g.win !== null || paused || auto) return false;
  $('emo').hidden = true;
  const f = A.foresee(g, 0, id, l, u || null),
    soon = f.ok && f.wait > 0,
    ok = f.ok && (soon || put(0, id, l, u || null));
  if (ok) {
    later[0] = null;
    if (soon) park(0, id, l, u);
    sel = null;
    aimU = null;
    hov = null;
    keys = null;
    mark.lost = -1e9;
    say(`${C[id].name}, ${A.STAGE[l]} stage. ${A.words(f, g)}`);
    hand();
    hud(true);
  } else refuse(l, f.text || 'Target gone');
  tip();
  return ok;
}
function choose1(id) {
  if (later[0] && later[0].id === id) later[0] = null;
  sel = sel === id ? null : id;
  look = null;
  aimU = null;
  hov = null;
  keys = null;
  tip();
  if (g) hud(true);
}
function letGo() {
  drag = null;
  aimU = null;
  $('ghost').hidden = true;
}
// a drag belongs to one finger (owner's rule D-111): others do nothing until it is over
$('cards').addEventListener('pointerdown', (e) => {
  const b = e.target.closest('.card');
  if (!b || !b.dataset.id || auto || !running || e.button > 0) return;
  e.preventDefault();
  if (drag) return;
  wake();
  look = null;
  if (later[0] && later[0].id === b.dataset.id) later[0] = null; // picked up again
  drag = { id: b.dataset.id, x0: e.clientX, y0: e.clientY, moved: false, lane: null, pid: e.pointerId, was: sel === b.dataset.id };
  sel = b.dataset.id;
  aimU = null;
  hov = null;
  tip();
  hud(true);
});
// the picture of the card travels with the finger only between the hand and the board; over a stage the board itself shows what will happen
function ghost() {
  const d = $('ghost'),
    c = C[drag.id],
    over = drag.lane !== null && !A.refusal(g, 0, c, drag.lane);
  d.hidden = over;
  if (over) return;
  d.style.transform = `translate(${drag.x - 34}px,${drag.y - 62}px)`;
  if (d.dataset.id !== drag.id) {
    d.dataset.id = drag.id;
    d.innerHTML = `<img src="${thumb(c)}" alt="">`;
  }
}
function track(e) {
  const [x, y] = at(e);
  drag.x = x;
  drag.y = y;
  if (drag.gone && Math.hypot(x - drag.gx, y - drag.gy) < 14) return; // the target is gone and the finger rests: nothing new is aimed at
  drag.gone = false;
  drag.lane = laneAt(x, y);
  aimU = aimAt(drag.id, x, y, drag.lane);
}
addEventListener('pointermove', (e) => {
  if (!drag) {
    if (sel && running && e.pointerType === 'mouse') {
      const [x, y] = at(e),
        l = laneAt(x, y);
      hov = l;
      aimU = aimAt(sel, x, y, l);
      keys = null;
    }
    return;
  }
  if (e.pointerId !== drag.pid) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 8) drag.moved = true;
  if (drag.moved) {
    track(e);
    ghost();
  }
});
const drop = (e) => {
  if (!drag || e.pointerId !== drag.pid) return;
  const d = drag;
  if (d.moved && e.type === 'pointerup') {
    track(e);
    const u = aimU,
      l = d.lane,
      stop = d.gone || (l !== null && C[d.id].trick && slipped());
    letGo();
    if (!d.board) sel = null;
    if (l !== null) stop ? refuse(l, 'Target gone') : tryPlay(d.id, l, u);
  } else {
    letGo();
    if (d.moved) sel = d.board ? sel : null;
    else if (d.was) sel = null;
  }
  tip();
  if (g) hud(true);
};
// A finger that starts on a card belongs to the game: otherwise the browser takes the movement for a scroll, and the next tap only stops that scroll and is lost
$('game').addEventListener(
  'touchmove',
  (e) => {
    if (e.cancelable && e.target.closest && e.target.closest('#cards, #cv')) e.preventDefault();
  },
  { passive: false },
);
addEventListener('pointerup', drop);
addEventListener('pointercancel', drop);
// with a card chosen, a press on the board aims and letting go plays, so a slow tap shows the preview and sliding off cancels; without one, a tap reads
cv.addEventListener('pointerdown', (e) => {
  if (!running || drag || e.button > 0) return;
  const [x, y] = at(e);
  if (sel && !auto) {
    drag = { id: sel, x0: e.clientX, y0: e.clientY, moved: true, lane: null, pid: e.pointerId, board: true };
    track(e);
    return;
  }
  const q = under1(x, y);
  look = q && look && q.id === look.id && q.l === look.l && q.ride === look.ride ? null : q;
  tip();
  if (look) say($('tip').textContent);
});
// the fighter or ride at a point of the board
function under1(x, y) {
  let best = null,
    d0 = 1;
  for (const u of g.army.flat(2)) {
    const r = U.get(u.id);
    if (!r || !r.h) continue;
    const d = Math.hypot((r.x - x) / Math.max(24, r.h * 0.4), (r.y - r.h * 0.45 - y) / Math.max(28, r.h * 0.62));
    if (d < d0) {
      d0 = d;
      best = { id: u.id, l: u.l, s: u.s };
    }
  }
  if (best) return best;
  const l = laneAt(x, y);
  if (l !== null && !closed[l]) for (const s of [0, 1]) if (Math.abs(y - hitY(s)) < 58) return { ride: 1, s, l };
  return null;
}
// ---- keyboard: 1 to 4 choose a card, A S D play it on a stage at once; or arrows choose the stage and the target, Enter plays, Escape lets go.
// Without a card the arrows walk over the fighters and read them out
let keys = null; // {lane, i}: what the arrows point at; i = -1 the stage itself, 0.. a fighter
function pointed() {
  if (!keys) return [];
  const c = sel && C[sel];
  if (c) return c.aimed ? g.army[1][keys.lane] : [];
  return [...g.army[1][keys.lane]].reverse().concat(g.army[0][keys.lane]);
}
function steer(dx, dy) {
  const open = [0, 1, 2].filter((l) => !closed[l]);
  if (!open.length) return;
  if (!keys) keys = { lane: open.includes(1) ? 1 : open[0], i: -1 };
  else if (dx) keys = { lane: open[(open.indexOf(keys.lane) + dx + open.length) % open.length], i: -1 };
  const a = pointed();
  if (dy) keys.i = ((keys.i + 1 + dy + a.length + 1) % (a.length + 1)) - 1;
  const u = a[keys.i] || null;
  if (sel) {
    hov = keys.lane;
    aimU = u;
    const f = A.foresee(g, 0, sel, keys.lane, u);
    say(`${A.STAGE[keys.lane]} stage${u ? `, ${u.c.name}, ${A.fmt(u.hp)} health` : ''}: ${A.words(f, g)}`);
  } else {
    look = u ? { id: u.id, l: u.l, s: u.s } : null;
    tip();
    say(u ? $('tip').textContent : A.scene(g, keys.lane));
  }
}
addEventListener('keydown', (e) => {
  if (!running || auto || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const k = e.key.toLowerCase(),
    inside = e.target.closest && e.target.closest('#lanes');
  if (k === 'p') return pause();
  if (paused) return;
  if (k === 'escape') {
    if (drag) letGo();
    if (sel || later[0]) say('Card put back');
    later[0] = null;
    sel = look = hov = aimU = keys = null;
    tip();
    hud(true);
  } else if ('1234'.includes(k) && slots[k - 1]) choose1(slots[k - 1]);
  else if ('asd'.includes(k) && sel) tryPlay(sel, 'asd'.indexOf(k));
  else if (/^arrow/.test(k) && !inside) {
    e.preventDefault();
    steer(k === 'arrowleft' ? -1 : k === 'arrowright' ? 1 : 0, k === 'arrowup' ? 1 : k === 'arrowdown' ? -1 : 0);
  } else if ((k === 'enter' || k === ' ') && sel && keys && !inside) {
    e.preventDefault();
    if (slipped()) refuse(keys.lane, 'Target gone');
    else tryPlay(sel, keys.lane, aimU);
  }
});
$('cards').addEventListener('click', (e) => {
  const b = e.target.closest('.card');
  if (b && b.dataset.id && e.detail === 0 && running && !auto) {
    choose1(b.dataset.id);
    if (sel) say(`${C[sel].name} chosen. Choose a stage.`);
    stages(true);
  }
});
// ---- the same board as buttons, for a screen reader and the Tab key: three stages with everything that stands there and what the chosen card would do
const laneBox = $('lanes');
laneBox.setAttribute('role', 'group');
laneBox.setAttribute('aria-label', 'Stages');
laneBox.innerHTML = [0, 1, 2].map((l) => `<div data-g="${l}"><button data-l="${l}"></button></div>`).join('');
let stagesAt = 0;
const put1 = (b, t, short) => {
  if (b.textContent !== short) b.textContent = short;
  if (b.getAttribute('aria-label') !== t) b.setAttribute('aria-label', t);
};
function stages(now) {
  if (now !== true && now - stagesAt < 700) return;
  stagesAt = now === true ? 0 : now;
  if (!g) return;
  for (const box of laneBox.children) {
    const l = +box.dataset.g,
      c = sel && C[sel],
      f = c && A.foresee(g, 0, sel, l, null);
    box.hidden = !!closed[l];
    if (closed[l]) continue;
    put1(box.firstChild, (c ? `${c.name} here: ${A.words(f, g)} ` : '') + A.scene(g, l), ['Left', 'Middle', 'Right'][l]);
    const us = c ? (c.aimed ? g.army[1][l] : []) : g.army[1][l].concat(g.army[0][l]),
      want = new Set(us.map((u) => String(u.id)));
    for (const b of [...box.children].slice(1)) if (!want.has(b.dataset.u)) b.remove();
    for (const u of us) {
      let b = [...box.children].find((q) => q.dataset.u === String(u.id));
      if (!b) {
        b = document.createElement('button');
        b.dataset.u = u.id;
        box.append(b);
      }
      put1(
        b,
        c
          ? `${c.name} on ${u.c.name}, ${A.fmt(u.hp)} health: ${A.words(A.foresee(g, 0, sel, l, u), g)}`
          : `${u.s ? 'Rival' : 'Your'} ${u.c.name}, ${A.fmt(u.hp)} health${g.army[u.s][l][0] === u ? ', in front' : ''}`,
        `${c ? '' : u.s ? 'Rival ' : 'Your '}${u.c.name}`,
      );
    }
  }
}
laneBox.addEventListener('focusin', () => stages(true));
laneBox.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || !running) return;
  const l = +b.parentNode.dataset.g,
    u = b.dataset.u && g.army.flat(2).find((x) => String(x.id) === b.dataset.u);
  if (sel && !auto) {
    if (b.dataset.u && !u) refuse(l, 'Target gone');
    else if (tryPlay(sel, l, u || null)) (document.querySelector('#cards .card[data-id]') || b).focus();
  } else if (u) {
    look = { id: u.id, l, s: u.s };
    tip();
    say($('tip').textContent);
  } else say(A.scene(g, l));
  stages(true);
});
// once a frame, from draw(): keeps the aim honest and the texts fresh
function heed(now) {
  watch(now);
  if (!paused) due();
  if (!duo) hear();
  const w = later[0] ? later[0].id : '';
  if (w !== heed.w) {
    heed.w = w;
    for (const b of $('cards').children) b.classList.toggle('going', !!w && b.dataset.id === w);
  }
  if (look && !sel && !drag) {
    if (now - (heed.t || 0) > 250) {
      heed.t = now;
      if (look.id && !U.has(look.id)) look = null;
      tip();
    }
  }
  stages(now);
}
