/* Draws the board: stages, rides, fighters and, on top of everything, what a drop will do (aim.js works that out). Changes nothing in the match.
   Every height comes from match.js (MID, TOP, BOT, rideY, barY, hitY), so the board may be taller or shorter. */
'use strict';
const A = window.CombatAim;
// blue is you and round, red is the rival and pointed: the shape says the side as well as the colour
const TINT = [
  { base: '#1f62d6', bar: '#58a2ff', ride: '#3a86ff', soft: '#7db4ff' },
  { base: '#c51f3d', bar: '#ff5a72', ride: '#ef3f5c', soft: '#ff7686' },
];
const EDGE = 60, // no figure stands further than this from the middle of its stage (owner's rule D-205)
  REACH = 74; // and no wide move goes further than the wooden frame beside it
// ---- figures
const spans = {};
// how far a figure reaches to the left and right of its feet in one of its moves, for a height of 1
function reach(key, clip) {
  const k = key + clip;
  if (spans[k]) return spans[k];
  const a = atlas && atlas[key];
  if (!a) return [-0.36, 0.36];
  let l = 0,
    r = 0;
  for (const i of a.c[clip] || a.c.idle) {
    const f = a.f[i];
    l = Math.min(l, f[4]);
    r = Math.max(r, f[4] + f[2]);
  }
  return (spans[k] = [l / 102, r / 102]);
}
// l = the stage it belongs to
function sprite(key, clip, i, x, y, h, al = 1, c, l) {
  const a = atlas[key],
    p = pic(key);
  if (!a || !p) {
    const q = c && pic('c' + c.n);
    cx.globalAlpha = al;
    cx.fillStyle = '#3a2168';
    cx.beginPath();
    cx.arc(x, y - h * 0.45, h * 0.36, 0, 7);
    cx.fill();
    if (q) cx.drawImage(q, x - h * 0.3, y - h * 0.75, h * 0.6, h * 0.6);
    cx.globalAlpha = 1;
    if (!q && c) label(c.name.split(' ')[0], x, y - h * 0.45, 12, '#fff');
    return;
  }
  const ids = a.c[clip] || a.c.idle,
    f = a.f[ids[Math.max(0, Math.min(ids.length - 1, i))]],
    k = h / 102,
    wide = f[2] * k;
  let x0 = x + f[4] * k;
  // a wide move (an open tail) steps in from the edge, so it never reaches over the wooden frame of its own stage
  const far = clip === 'ko' ? EDGE : REACH, // who falls stays on its own stage
    cut = l !== undefined && wide > REACH * 2;
  if (l !== undefined) x0 = wide > far * 2 ? LX[l] - wide / 2 : Math.max(LX[l] - far, Math.min(LX[l] + far - wide, x0));
  if (cut) {
    cx.save();
    cx.beginPath();
    cx.rect(LX[l] - REACH, 0, REACH * 2, H);
    cx.clip();
  }
  cx.globalAlpha = al;
  if (!F.stamp(key, p, f, x0, y + f[5] * k, k)) cx.drawImage(p, f[0], f[1], f[2], f[3], x0, y + f[5] * k, f[2] * k, f[3] * k);
  cx.globalAlpha = 1;
  if (cut) cx.restore();
}
const tall = (c) => (BIG.has(c.id) ? 112 : c.cat === 'attraction' ? 100 : c.n < 0 ? 56 : c.count > 1 ? 68 : 92);
// ---- where everybody stands
/* The front fighter stands alone in the middle, nearest the rival, and is the biggest. The others stand behind in pairs. With no rival on the stage the
   whole team walks up to the ride. Raiders (Shadow Raccoon) stand beside the rival's ride, past everybody. Up to five fit between the middle line and the
   ride's health bar, whatever the height of the board. list: [{c, key}] in the engine's order; returns [{x, y, h}]. */
function seats(s, l, list, clear) {
  const D = s ? MID - barY(1) - 15 : barY(0) - MID,
    team = list.filter((q) => !q.c.raid),
    n = team.length,
    rows = n > 1 ? 1 + ((n - 2) >> 1) : 0,
    gap = D * (rows > 1 ? 0.25 : 0.36), // a single one behind stands higher, so a big one in front does not hide it
    out = new Map();
  let base = 0;
  team.forEach((q, i) => {
    const row = i ? 1 + ((i - 1) >> 1) : 0,
      two = row && (i & 1 ? i + 1 < n : true),
      room = clear ? 200 : s ? D - 18 - row * gap - (row ? 10 : 20) : row ? 200 : Math.max(D - 36 - rows * gap, 60);
    let h = Math.min(tall(q.c) * (row ? (rows > 1 ? 0.76 : 0.82) : rows > 1 ? 0.92 : rows ? 0.96 : 1), room);
    const [a, b] = reach(q.key, 'idle'),
      w = (b - a) * h,
      most = !row ? EDGE * 2 : two ? 80 : 98,
      [a1, b1] = reach(q.key, 'hit');
    h *= Math.min(1, most / w, (REACH * 2) / ((b1 - a1) * h));
    if (!row) base = clear ? (s ? barY(0) - 18 : barY(1) + 41 + h) : s ? MID - 16 : MID + 28 + h;
    // those behind stand as far apart as their size allows, so the front one hides as little of them as possible
    const off = !row ? 0 : (i & 1 ? -1 : 1) * Math.max(two ? 28 : 20, Math.min(40, EDGE - ((b - a) * h) / 2)),
      x = Math.max(-EDGE - a * h, Math.min(EDGE - b * h, off));
    const w1 = Math.min(Math.max(17, h * 0.36), (EDGE - Math.abs(x)) / 1.12),
      y = s ? base - row * gap : clear ? base + row * gap : Math.min(base + row * Math.min(gap, rows ? (barY(0) - 9 - base) / rows : gap), barY(0) - 1 - w1 * 0.34);
    out.set(q, { x: LX[l] + x, y, h, w: w1 });
  });
  list
    .filter((q) => q.c.raid)
    .forEach((q, i) => {
      const h = 60,
        [a, b] = reach(q.key, 'idle');
      out.set(q, { x: LX[l] + Math.max(-EDGE - a * h, Math.min(EDGE - b * h, (i & 1 ? -1 : 1) * (i > 1 ? 14 : 34))), y: (s ? BOT - 10 : rideY(1) - 1) - (i > 1 ? 12 : 0), h, w: 20 });
    });
  return list.map((q) => out.get(q));
}
// nobody stands or is about to land in front of side s on stage l, so its team walks up to the ride
const alone = (s, l) => !g.army[1 - s][l].length && !facing.some((q) => q[0] !== s && q[1] === l) && !g.pend.some((e) => e.s !== s && e.l === l && !e.c.trick);
/* While a card is held over a stage, a team that has walked up to the ride steps back to the middle, exactly as it will when the card lands: then the
   shadow of the fighter and its numbers have a free place. facing = [[who comes, stage], ...], filled at the start of every picture. */
let facing = [];
function faces(side, hot) {
  if (!hot || hot.gone || hot.lane === null || hot.lane === undefined || g.win !== null) return;
  const f = A.foresee(g, side, hot.id, hot.lane, hot.u);
  if (f.land) facing.push([side, hot.lane]);
  else if (f.move && !f.move.stuck) facing.push([1 - side, f.move.to]);
}
// everybody on side s of stage l: those who stand there, those on their way, and `extra` (a card held over the stage)
function lineup(s, l, extra) {
  const list = g.army[s][l].map((u) => ({ c: u.c, u, key: (U.get(u.id) || 0).key || keyOf(u) }));
  const add = (c, o) => {
    for (let i = 0; i < c.count; i++) {
      const q = { c, i, key: keyOf({ c, i }), ...o };
      let k = list.length;
      if (!c.raid) while (k > 0 && list[k - 1].c.raid) k--;
      list.splice(k, 0, q);
    }
  };
  for (const e of g.pend) if (e.s === s && e.l === l && !e.c.trick) add(e.c, { e });
  if (extra) add(extra, { held: true });
  seats(s, l, list, alone(s, l)).forEach((p, i) => Object.assign(list[i], p));
  return list;
}
// place of the i-th fighter, for events() in match.js
function spot(s, l, i) {
  const q = lineup(s, l)[i];
  return q ? [q.x, q.y] : [LX[l], s ? MID - 16 : MID + 120];
}
// two people face to face (duo.js): one figure of the far side is drawn turned around between flip and flop. Does nothing otherwise
function flip(s, x, y, h) {}
function flop(s) {}
// ---- small shapes
// a shape that is needed again and again is painted once and then stamped: outlines and round corners are dear on a slow phone
function stamp(k, w, h, paint) {
  let c = tags.get(k);
  if (!c) {
    if (tags.size > 260) for (const q of [...tags.keys()].slice(0, 80)) tags.delete(q);
    c = document.createElement('canvas');
    c.width = Math.ceil(w * dpr);
    c.height = Math.ceil(h * dpr);
    c.w = c.width / dpr;
    c.h = c.height / dpr;
    const q = c.getContext('2d');
    q.scale(dpr, dpr);
    paint(q);
    tags.set(k, c);
  }
  return c;
}
const pill = (w, h, col, r) =>
  stamp('pill' + w + '|' + h + '|' + col + r, w, h, (q) => {
    q.fillStyle = col;
    q.beginPath();
    q.roundRect ? q.roundRect(0, 0, w, h, r) : q.rect(0, 0, w, h);
    q.fill();
  });
function bar(x, y, w, h, f, col, ghost, s = 0) {
  if (F.plain && h < 7) {
    // a slow phone: the thin bars without round corners
    cx.fillStyle = '#1a1030';
    cx.fillRect(x - w / 2 - 1.5, y - 1.5, w + 3, h + 3);
    if (ghost > f) (cx.fillStyle = '#776f86'), cx.fillRect(x - w / 2, y, w * Math.min(1, ghost), h);
    if (f > 0) (cx.fillStyle = col), cx.fillRect(x - w / 2, y, Math.max(2, w * Math.min(1, f)), h);
    return;
  }
  const r = s ? 2 : h / 2,
    b = pill(w + 3, h + 3, '#1a1030', r + 1.5),
    part = (v, c, least) => {
      // round at the left, cut straight at the right: the cut is the health
      const p = pill(w, h, c, r),
        k = Math.max(least, w * Math.min(1, v));
      F.blit(p, x - w / 2, y, k);
    };
  F.blit(b, x - w / 2 - 1.5, y - 1.5);
  if (ghost > f) part(ghost, '#776f86', 2);
  if (f > 0) part(f, col, 2);
}
function rr(x, y, w, h, r) {
  cx.beginPath();
  cx.roundRect ? cx.roundRect(x, y, w, h, r) : cx.rect(x, y, w, h);
}
// the mark under a fighter's feet: round for you, a diamond for the rival
function foot(s, x, y, w, q = cx) {
  const h = w * 0.32;
  q.beginPath();
  if (s) {
    q.moveTo(x - w * 1.12, y);
    q.lineTo(x, y - h * 1.15);
    q.lineTo(x + w * 1.12, y);
    q.lineTo(x, y + h * 1.15);
    q.closePath();
  } else q.ellipse(x, y, w, h, 0, 0, 7);
}
// lettering is drawn once per word, colour and size, then reused as a picture: outlined text is the dearest thing to draw on a slow phone
function tag(t, size, col) {
  if (size < 18) size = Math.max(size * big, 11 / scale); // never under 11 pixels on the glass
  const k = t + '|' + size + '|' + col;
  let c = tags.get(k);
  if (!c) {
    if (tags.size > 260) for (const q of [...tags.keys()].slice(0, 80)) tags.delete(q);
    const f = `800 ${size}px "Baloo 2",system-ui,sans-serif`;
    cx.font = f;
    const w = Math.ceil(cx.measureText(t).width + size * 0.8),
      h = Math.ceil(size * 1.6);
    c = document.createElement('canvas');
    c.width = w * dpr;
    c.height = h * dpr;
    c.w = w;
    c.h = h;
    const q = c.getContext('2d');
    q.scale(dpr, dpr);
    q.font = f;
    q.textAlign = 'center';
    q.textBaseline = 'middle';
    q.lineJoin = 'round';
    q.lineWidth = size / 4.5;
    q.strokeStyle = '#1a1030e6';
    c.tall = 0.3; // so much of its height above and below the middle is really covered
    if (col === FATE.falls) {
      // a warning stands on a dark plate, like a refusal
      c.tall = 0.46;
      q.beginPath();
      q.roundRect ? q.roundRect(1, 1, w - 2, h - 2, h / 2 - 1) : q.rect(1, 1, w - 2, h - 2);
      q.fillStyle = '#1a1030f0';
      q.fill();
      q.strokeStyle = col;
      q.lineWidth = 1.5;
      q.stroke();
    } else q.strokeText(t, w / 2, h / 2);
    q.fillStyle = col;
    q.fillText(t, w / 2, h / 2);
    tags.set(k, c);
  }
  return c;
}
function label(t, x, y, size, col, al = 1) {
  const c = tag(t, size, col);
  cx.globalAlpha = al;
  F.blit(c, x - c.w / 2, y - c.h / 2);
  cx.globalAlpha = 1;
}
// the numbers and signs that must always stay readable: ride health, health and level of fighters, a closed stage
function signs() {
  const q = [];
  for (let l = 0; l < 3; l++)
    if (closed[l]) q.push([LX[l] - 52, MID - 28, LX[l] + 52, MID + 28]);
    else for (let s = 0; s < 2; s++) q.push([LX[l] - 47, barY(s) - 2, LX[l] + 47, barY(s) + 17]);
  for (const r of U.values())
    if (r.o && r.box && (r.front || r.bm)) q.push(r.front ? r.box : Object.assign([r.box[0], r.box[1], r.bx - r.bw / 2 + 5, r.box[3]], { weak: true })); // a thin bar may be covered, its badge may not
  return q;
}
// words that only fly past (damage, healing, "Double knockout!"): inside the board, on a free place, big ones first. They give way to the aim preview
const RISE = 22;
function flyers(now) {
  for (let i = floats.length - 1; i >= 0; i--) if (now - floats[i].t >= floats[i].d) floats.splice(i, 1);
  if (!floats.length) return;
  const fixed = signs(),
    flown = [];
  for (const big of [1, 0])
    for (let i = floats.length - 1; i >= 0; i--) {
      const f = floats[i];
      if (!f.big !== !big) continue;
      if (now < f.t) continue; // not born yet
      const size = f.big ? 16 : 13,
        c = f.paint ? f : tag(f.text, size, f.c), // f.paint: a number that draws itself (show.js), f.w and f.h its size
        w = c.w / 2,
        h = c.h * 0.3,
        x = Math.max(w + 1, Math.min(W - w - 1, f.x)),
        way = (y) => [x - w + 2, y - RISE - h, x + w - 2, y + h];
      if (f.dy === undefined) {
        // its place is chosen once, for its whole way up
        const old = floats.filter((o) => o !== f && o.way && (o.big || !f.big)).map((o) => o.way),
          k = [0, -12, 12, -24, 24, -36, 36, -48, 48, -60, 60].find((d) => {
            const b = way(f.y + d);
            return b[1] > TOP && b[3] < BOT && !fixed.some((o) => hits2(b, o)) && !old.some((o) => hits2(b, o));
          });
        f.dy = k || 0;
        f.way = way(f.y + f.dy);
      }
      const t = Math.max(0, (now - f.t) / f.d),
        y = f.y + f.dy - (still ? 0 : RISE * t),
        b = [x - w + 2, y - h, x + w - 2, y + h];
      if (said.some((o) => hits2(b, o)) || fixed.some((o) => hits2(b, o)) || flown.some((o) => hits2(b, o))) continue;
      flown.push(b);
      if (f.paint) f.paint(x, y, t);
      else label(f.text, x, y, size, f.c, t > 0.7 ? (1 - t) / 0.3 : 1);
    }
}
// words and numbers of the aim preview look for a free place, so two of them never lie on each other
let taken = [],
  said = []; // the words of the last frame's preview
const hits2 = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
// where a word may stand: anywhere, or, for a word about a fighter, on its own stage and never up on a ride (it would look like a hit on the ride)
let yard = null;
const near = (r) => (yard = r && !(r.o && r.o.c.raid) ? [LX[r.l] - 62, LX[r.l] + 62, barY(1) + 14, barY(0) + 2] : null);
function note(t, x, y, size, col, dir = -1, far = 26) {
  const c = tag(t, size, col),
    w = c.w / 2 - (c.tall > 0.4 ? 0 : 3),
    h = c.h * c.tall;
  const [x0, x1, y0, y1] = yard || [0, W, side ? 2 : TOP + 8, BOT + 4]; // never under the strip of words
  x = Math.max(x0 + w + 2, Math.min(x1 - w - 2, x));
  let box = null;
  for (let i = 0; i < far; i++) {
    const k = (i + 1) >> 1,
      q = y + (i & 1 ? dir : -dir) * k * 6,
      b = [x - w, q - h, x + w, q + h];
    if (b[1] < y0 || b[3] > y1) continue;
    if (taken.some((o) => hits2(b, o))) continue;
    box = b;
    y = q;
    break;
  }
  if (!box) return false;
  taken.push(box);
  said.push(box);
  cx.drawImage(c, x - c.w / 2, y - c.h / 2, c.w, c.h);
  return true;
}
// everything that does not move is painted once: the park, the lanes and, from Hype x2 on, their warm edges
function backdrop() {
  const c = document.createElement('canvas');
  c.width = cv.width;
  c.height = cv.height;
  const q = c.getContext('2d');
  q.scale(dpr, dpr);
  paintPark(q);
  for (let l = 0; l < 3; l++) {
    const x = LX[l] - LW / 2 + 9,
      w = LW - 18,
      shape = (y, h, r) => {
        q.beginPath();
        q.roundRect ? q.roundRect(x, y, w, h, r) : q.rect(x, y, w, h);
        q.fill();
      };
    let f = q.createLinearGradient(0, TOP, 0, MID);
    f.addColorStop(0, '#e0304e99');
    f.addColorStop(1, '#e0304e18');
    q.fillStyle = f;
    shape(TOP + 9, MID - TOP - 9, [44, 44, 0, 0]);
    f = q.createLinearGradient(0, MID, 0, BOT);
    f.addColorStop(0, '#2f7bff18');
    f.addColorStop(1, '#2f7bffa0');
    q.fillStyle = f;
    shape(MID, BOT - MID - 9, [0, 0, 44, 44]);
    if (hype > 1) {
      const a = Math.min(0.75, 0.22 * hype);
      f = q.createLinearGradient(x, 0, x + w, 0);
      for (const [o, k] of [
        [0, a],
        [0.22, 0],
        [0.78, 0],
        [1, a],
      ])
        f.addColorStop(o, `rgba(255,190,60,${k})`);
      q.fillStyle = f;
      shape(TOP + 9, BOT - TOP - 18, 44);
    }
    q.fillStyle = '#ffe9b0bf';
    q.fillRect(x, MID - 1, w, 2);
  }
  bgHype = hype;
  return (bgC = c);
}
// ---- one frame
let lastDraw = 0;
// moves every fighter a little towards its place and lists them from back to front
function gather(now) {
  const dt = Math.max(0, Math.min(100, now - lastDraw)),
    k = still ? 1 : 1 - Math.pow(0.86, dt / 16.7),
    order = [];
  lastDraw = now;
  for (let s = 0; s < 2; s++)
    for (let l = 0; l < 3; l++) {
      if (!g.army[s][l].length) continue;
      const row = lineup(s, l),
        lead = g.army[s][l][0];
      for (const q of row) {
        if (!q.u) continue;
        const r = U.get(q.u.id);
        if (!r) continue;
        if (r.h === undefined) r.h = q.h;
        r.x += (q.x - r.x) * k;
        r.y += (q.y - r.y) * k;
        r.h += (q.h - r.h) * k;
        r.o = q.u;
        r.w = q.w;
        r.l = l;
        r.front = q.u === lead;
        r.raid = q.c.raid;
        order.push(r);
      }
    }
  return order.sort((a, b) => a.y - b.y);
}
function lanes(hot, side = 0) {
  for (let l = 0; l < 3; l++) {
    if (!hot || closed[l]) continue;
    const ok = !A.refusal(g, side, C[hot.id], l),
      on = hot.lane === l || (ok && C[hot.id].wide && hot.lane !== null && hot.lane !== undefined);
    // light on the chosen stage, dark where the card can't go; the others stay as they are (large see-through areas are dear to draw)
    if (!ok || (hot.lane === l && F.Q > 0.5)) {
      cx.globalAlpha = ok ? 0.15 : on ? 0.45 : 0.3;
      cx.fillStyle = ok ? '#fff3b8' : '#000';
      cx.fillRect(LX[l] - LW / 2 + 9, TOP + 20, LW - 18, BOT - TOP - 40);
      cx.globalAlpha = 1;
    }
    if (on && ok) {
      edge(LX[l] - LW / 2 + 9, TOP + 10, LW - 18, BOT - TOP - 20, 44);
    }
  }
}
function rides(now) {
  for (let s = 0; s < 2; s++)
    for (let l = 0; l < 3; l++) {
      if (closed[l]) continue;
      const f = g.hp[s][l] / g.max[s],
        sh = now - shake[s][l] < 260 && !still ? Math.sin(now / 18) * 2.2 : 0,
        p = pic('ride' + l),
        y = rideY(s);
      if (!p) continue;
      const h = 68,
        w = (p.width / p.height) * h;
      flip(s, LX[l], y, h);
      if (f < 0.6) {
        cx.save();
        cx.translate(LX[l] + sh, y);
        cx.rotate((l & 1 ? 1 : -1) * (f < 0.3 ? 0.13 : 0.06));
        cx.drawImage(p, -w / 2, -h, w, h);
        cx.restore();
      } else if (!F.stamp('ride' + l, p, [0, 0, p.width, p.height], LX[l] - w / 2 + sh, y - h, h / p.height)) cx.drawImage(p, LX[l] - w / 2 + sh, y - h, w, h);
      cx.globalAlpha = 1;
      flop(s);
    }
}
// health of the rides: after the fighters, so nobody ever stands in front of the number
function rideHealth(now) {
  for (let s = 0; s < 2; s++)
    for (let l = 0; l < 3; l++) {
      if (closed[l]) continue;
      const f = g.hp[s][l] / g.max[s];
      shownHp[s][l] += (g.hp[s][l] - shownHp[s][l]) * 0.12;
      const by = barY(s);
      bar(LX[l], by, 90, 15, f, f < 0.3 ? '#ff9b2f' : TINT[s].ride, shownHp[s][l] / g.max[s], s);
      label(A.fmt(g.hp[s][l]), LX[l], by + 8.5, 13, '#fff');
    }
}
// raiders run past everybody: their trail shows it
function trails(now) {
  for (let s = 0; s < 2; s++)
    for (let l = 0; l < 3; l++) {
      if (closed[l]) continue;
      for (const u of g.army[s][l]) {
        const r = u.c.raid && U.get(u.id);
        if (!r) continue;
        const x = LX[l] + (r.x < LX[l] ? -1 : 1) * 47,
          y0 = s ? MID - 20 : MID + 20,
          y1 = r.y + (s ? -r.h - 12 : 14);
        cx.strokeStyle = TINT[s].soft;
        cx.globalAlpha = 0.75;
        cx.lineWidth = 3;
        cx.lineCap = 'round';
        cx.setLineDash([1, 9]);
        cx.lineDashOffset = still ? 0 : (-now / 45) % 10;
        cx.beginPath();
        cx.moveTo(x, y0);
        cx.lineTo(x, y1);
        cx.stroke();
        cx.setLineDash([]);
        cx.globalAlpha = 1;
      }
    }
}
// fighters on their way: a clear outline of who lands where, and a ring that closes as they land
function arriving(now) {
  for (let s = 0; s < 2; s++)
    for (let l = 0; l < 3; l++) {
      if (closed[l] || !g.pend.some((e) => e.s === s && e.l === l && !e.c.trick)) continue;
      for (const q of lineup(s, l)) {
        if (!q.e) continue;
        const left = F.left(q.e);
        flip(s, q.x, q.y, q.h, l);
        cx.globalAlpha = 0.35;
        cx.fillStyle = TINT[s].base;
        foot(s, q.x, q.y, q.w);
        cx.fill();
        cx.globalAlpha = 1;
        cx.strokeStyle = TINT[s].soft;
        cx.lineWidth = 3;
        cx.beginPath();
        cx.ellipse(q.x, q.y, q.w + 5, q.w * 0.32 + 4, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - left));
        cx.stroke();
        sprite(q.key, 'idle', 0, q.x, q.y, q.h, still ? 0.5 : 0.4 + 0.15 * Math.sin(now / 130), q.c, l);
        flop(s);
      }
    }
}
// two animals stand up on their hind legs to hit: they step back first, so that the head has room under the health bar.
// [how far, starts, is back, goes forward again, stands in its place], for a figure 102 high; times in ms of the blow
const REAR = { bulldozer_beetle: [50, 0, 80, 320, 420], marching_mammoth: [36, 60, 160, 320, 420] };
function fighter(r, now) {
  const u = r.o,
    c = u.c,
    h = r.h,
    w = r.w,
    t = now - r.ct,
    gt = g.win === null ? g.t / 10 + acc / 1000 : now / 1000,
    ice = g.t < u.fz,
    stun = g.t < u.st;
  let clip = 'idle',
    i = Math.floor((gt + r.bob * 0.5) * 8) % 8,
    dy = still ? 0 : -2.2 * Math.abs(Math.sin(gt * TWO));
  if (ice) i = 0;
  else if (stun && atlas[r.key] && atlas[r.key].c.fear) {
    clip = 'fear';
    i = Math.floor(now / 120) % 4;
  } else if (r.clip === 'hit' && t < 480) {
    clip = 'hit';
    i = Math.floor(t / 80);
    dy = still ? 0 : Math.sin(Math.min(1, t / 220) * Math.PI) * (r.s ? 11 : -11);
  } else if (r.clip === 'ouch' && t < 260) {
    clip = 'ouch';
    i = Math.floor(t / 87);
  }
  const rear = clip === 'hit' && REAR[c.id],
    back = rear ? ((rear[0] * h) / 102) * Math.max(0, Math.min(1, (t - rear[1]) / (rear[2] - rear[1]), (rear[4] - t) / (rear[4] - rear[3]))) : 0;
  r.y += back;
  const lt = now - r.land,
    drop = lt < 160 && !still ? (1 - lt / 160) * 26 : 0;
  F.foot(r.s, r.x, r.y, w, r.front);
  // getting ready: a gold ring fills around the feet, then the first hit comes
  const rd = RULES.warm && !ice && !stun ? (g.t + acc / 100 - u.start) / RULES.warm : 9;
  if (rd < 1) {
    cx.strokeStyle = '#3a2208aa';
    cx.lineWidth = 6;
    cx.beginPath();
    cx.ellipse(r.x, r.y, w + 5, w * 0.32 + 4, 0, 0, 7);
    cx.stroke();
    cx.strokeStyle = '#ffd84d';
    cx.lineWidth = 4;
    cx.beginPath();
    cx.ellipse(r.x, r.y, w + 5, w * 0.32 + 4, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0, rd));
    cx.stroke();
  } else if (rd < 1.2 && !still) {
    const q = (rd - 1) / 0.2;
    cx.globalAlpha = 1 - q;
    cx.strokeStyle = '#fff3b8';
    cx.lineWidth = 4 * (1 - q) + 1;
    cx.beginPath();
    cx.ellipse(r.x, r.y, w + 5 + 12 * q, w * 0.32 + 4 + 5 * q, 0, 0, 7);
    cx.stroke();
    cx.globalAlpha = 1;
  }
  // a leap stays low enough that the face never goes behind the health bar: only the height above the floor is taken away
  // (true for every pose: some figures also hop while they wait; a fighter that is just dropping in is left alone)
  const ap = !drop && r.bw && atlas[r.key],
    cl = ap && ap.c[clip];
  if (cl) {
    const f = ap.f[cl[Math.max(0, Math.min(cl.length - 1, i))]],
      k = h / 102,
      over = r.by + r.bh - 5 - (r.y + dy + f[5] * k), // so much of it would lie behind the bar
      air = -dy - (f[5] + f[3]) * k; // so high are its feet above the floor
    dy += Math.max(0, Math.min(over, air));
  }
  r.pose = [clip, i, r.y - drop + dy];
  F.aura(u, r, now, h);
  sprite(r.key, clip, i, r.x, r.y - drop + dy, h, 1, c, r.l);
  F.mark(u, r, now, h);
  r.y -= back;
}
// health: a number for the front fighter of each side, a thin bar for the others; a gold badge with the level when it is higher than your cards
function health(order) {
  const done = [];
  for (let s = 0; s < 2; s++) for (let l = 0; l < 3; l++) done.push([LX[l] - 47, barY(s) - 1, LX[l] + 47, barY(s) + 16]);
  for (const lead of [true, false])
    for (const r of order) {
      if (!!r.front !== lead) continue;
      const u = r.o,
        w = lead ? 58 : u.c.n < 0 || u.c.count > 1 ? 28 : 36,
        h = lead ? 13 : 5,
        y = r.y - r.h - (lead ? 18 : 9);
      r.lv = Math.round((u.z - K.HP) / RULES.lvStep) + 1;
      r.br = Math.max(lead ? 9.5 : 7.5, 8.2 / scale); // the level badge
      r.bw = w;
      r.bh = h;
      r.shown = r.shown === undefined ? u.hp : r.shown + (u.hp - r.shown) * 0.12;
      // the nearest free place: first up and down, then a little to the side. In a dense crowd a thin bar goes without its badge
      place: for (const m of r.lv > LEVEL ? [r.br * 2 - 4, 0] : [0]) {
        const e = Math.max(2, m && r.br - h / 2 + 1),
          lo = LX[r.l] - EDGE + w / 2 + m,
          hi = LX[r.l] + EDGE - w / 2 - 1;
        r.bm = m;
        for (const dx of [0, -9, 9, -18, 18, -27, 27])
          for (let i = 0; i < 23; i++) {
            const x = (r.bx = Math.max(lo, Math.min(hi, r.x + dx))),
              t = (r.by = y + (i & 1 ? -1 : 1) * ((i + 1) >> 1) * 5);
            r.box = [x - w / 2 - m, t - e, x + w / 2 + 1, t + h + e];
            if (!u.c.raid && (t < barY(1) + 18 || t + h > barY(0) - 2)) continue; // never on the far side of a ride's number
            if (!done.some((o) => hits2(r.box, o))) break place;
          }
        r.bx = Math.max(lo, Math.min(hi, r.x));
        r.by = y;
        r.box = [r.bx - w / 2 - m, y - e, r.bx + w / 2 + 1, y + h + e];
      }
      done.push(r.box);
      plate(r);
    }
}
// what a full bar stands for: all its health, or more while a shield comes on top
const whole = (u) => Math.max(u.max, u.hp + u.sh);
// one health bar: with the number for the front fighter, with a gold badge when the rival's card has a higher level than yours
function plate(r) {
  const u = r.o;
  const all = whole(u);
  bar(r.bx, r.by, r.bw, r.bh, u.hp / all, TINT[r.s].bar, r.shown / all, r.s);
  if (u.sh > 0) {
    // the shield: a light piece after the health, it goes first
    const a = r.bx - r.bw / 2 + (r.bw * u.hp) / all;
    cx.fillStyle = '#eafaff';
    cx.fillRect(a, r.by, Math.max(2, (r.bw * u.sh) / all), r.bh);
    cx.fillStyle = '#7fd4ff';
    cx.fillRect(a, r.by, Math.max(2, (r.bw * u.sh) / all), Math.max(1.5, r.bh * 0.24));
  }
  if (r.front) label(A.fmt(u.hp + u.sh), r.bx, r.by + 7.2, 12, '#fff');
  if (!r.bm) return;
  const c = r.bx - r.bw / 2 - r.br + 5;
  cx.fillStyle = '#ffd257';
  cx.beginPath();
  cx.arc(c, r.by + r.bh / 2, r.br, 0, 7);
  cx.fill();
  cx.strokeStyle = '#1a1030';
  cx.lineWidth = 1.5;
  cx.stroke();
  label(String(r.lv), c, r.by + r.bh / 2 + 0.7, r.front ? 11.5 : 9.5, '#fff');
}
// where a rival that is not there yet will stand
function future(u) {
  const q = lineup(u.s, u.l).filter((q) => q.e === u.e)[u.i];
  return q ? { x: q.x, y: q.y, h: q.h, w: q.w, l: u.l, by: q.y - q.h - 9, bx: q.x, bw: 0, bh: 5, s: u.s, o: u } : null;
}
const seen = (u) => (u.e ? future(u) : U.get(u.id));
// words that must always be there: in a dense crowd they may stand further away, or at last cover a level badge
function must(...q) {
  if (note(...q) || note(...q, -1, 70)) return true;
  taken = taken.filter((o) => !o.weak);
  return note(...q, -1, 70);
}
function ring(x, y, rx, ry, now) {
  const p = still ? 1 : 1 + 0.035 * Math.sin(now / 150),
    w = rx * 2 + 8,
    h = ry * 2 + 8,
    c = stamp('ring' + Math.round(rx) + '|' + Math.round(ry), w, h, (q) => {
      for (const [col, b] of [
        ['#1a1030cc', 6.5],
        ['#ffe66b', 3],
      ]) {
        q.strokeStyle = col;
        q.lineWidth = b;
        q.beginPath();
        q.ellipse(w / 2, h / 2, rx, ry, 0, 0, 7);
        q.stroke();
      }
    });
  cx.drawImage(c, x - (c.w * p) / 2, y - (c.h * p) / 2, c.w * p, c.h * p);
}
// the golden edge of a stage: two straight sides and two small round ends, because one long round line is dear on a slow phone
function edge(x, y, w, h, r) {
  const c = stamp('arch' + w + '|' + r, w + 4, r + 2, (q) => {
    q.strokeStyle = '#ffe66b';
    q.lineWidth = 3;
    q.beginPath();
    q.moveTo(2, r + 2);
    q.arcTo(2, 2, 2 + r, 2, r);
    q.arcTo(w + 2, 2, w + 2, r + 2, r);
    q.lineTo(w + 2, r + 2);
    q.stroke();
  });
  cx.fillStyle = '#ffe66b';
  cx.fillRect(x - 1.5, y + r - 0.5, 3, h - 2 * r + 1);
  cx.fillRect(x + w - 1.5, y + r - 0.5, 3, h - 2 * r + 1);
  cx.drawImage(c, x - 2, y - 2, c.w, c.h);
  cx.save();
  cx.translate(0, 2 * y + h);
  cx.scale(1, -1);
  cx.drawImage(c, x - 2, y - 2, c.w, c.h);
  cx.restore();
}
function arrow(x0, y0, x1, y1, col) {
  const d = x1 > x0 ? 1 : -1,
    m = Math.min(y0, y1) - 34;
  cx.lineCap = 'round';
  for (const [c, w] of [
    ['#1a1030cc', 9],
    [col, 5],
  ]) {
    cx.strokeStyle = cx.fillStyle = c;
    cx.lineWidth = w;
    cx.beginPath();
    cx.moveTo(x0, y0);
    cx.quadraticCurveTo((x0 + x1) / 2, m - 14, x1 - d * 6, y1 - 6);
    cx.stroke();
    cx.beginPath();
    cx.moveTo(x1 + d * 5, y1 + 6);
    cx.lineTo(x1 - d * 15, y1 + 1);
    cx.lineTo(x1 + d * 3, y1 - 16);
    cx.closePath();
    cx.fill();
    if (w > 5) {
      cx.lineWidth = 4;
      cx.stroke();
    }
  }
}
// the part of a health bar that is about to go
function bite(x, y, w, h, from, to, now) {
  if (to >= from) return;
  cx.globalAlpha = still ? 0.85 : 0.55 + 0.4 * Math.sin(now / 110);
  cx.fillStyle = '#fff7c9';
  const a = x - w / 2 + w * Math.max(0, to);
  cx.fillRect(a, y, Math.max(2, w * Math.min(1, from) - w * Math.max(0, to)), h);
  cx.globalAlpha = 1;
}
// the place for the number a ride is about to lose: beyond the ride, so its picture stays free
const overRide = (s) => (s ? TOP + 34 : BOT - 14);
const secs = (ms) => ms / 1000 + ' s';
/* What a drop will do. side = who holds the card (0 below, 1 above), hot = {id, lane, u}: lane null = no stage chosen yet, then every stage shows its answer. */
// a card that waits for the last bit of Energy: its shadow stands where it will land, or its picture on the target, and a gold ring closes until it starts
function waiting(w, tell, now) {
  const c = C[w.id],
    left = Math.max(0, Math.min(1, (A.wait(g, w.s, c) - acc / 100) / w.ticks)),
    r = w.lock && U.get(w.lock.id),
    q = !c.trick && lineup(w.s, w.l, c).find((x) => x.held),
    x = q ? q.x : r ? r.x : LX[w.l],
    y = q ? q.y - q.h * 0.45 : r ? r.y - r.h * 0.42 : c.own === !w.s ? MID + HALF * 0.3 : MID - HALF * 0.3,
    k = q ? Math.max(26, q.h * 0.5) : 24;
  if (tell) preview(w.s, { id: w.id, lane: w.l, u: w.u, let: true }, now);
  else if (q) {
    flip(w.s, q.x, q.y, q.h, w.l);
    sprite(q.key, 'idle', 0, q.x, q.y, q.h, 0.4, c, w.l);
    flop(w.s);
  }
  const p = c.trick && pic('c' + c.n);
  if (p) {
    cx.save();
    cx.beginPath();
    cx.arc(x, y, k - 2, 0, 7);
    cx.clip();
    cx.globalAlpha = 0.75;
    cx.drawImage(p, x - k, y - k, k * 2, k * 2);
    cx.restore();
  }
  for (const [col, wd] of [
    ['#1a1030cc', 8],
    ['#ffd84d', 4.5],
  ]) {
    cx.strokeStyle = col;
    cx.lineWidth = wd;
    cx.beginPath();
    cx.arc(x, y, k, -Math.PI / 2, -Math.PI / 2 + TWO * (1 - left));
    cx.stroke();
  }
}
// the match moves ten times a second, the picture sixty: each answer is worked out once
const known = new Map();
function ahead(side, id, l, u) {
  const now = `${g.t}|${g.log.length}|${g.p[side].en}`,
    k = `${side}|${id}|${l}|${u ? u.id : ''}`;
  if (known.g !== g || known.t !== now) {
    known.clear();
    known.g = g;
    known.t = now;
  }
  if (!known.has(k)) known.set(k, A.foresee(g, side, id, l, u));
  return known.get(k);
}
function preview(side, hot, now) {
  if (!hot || g.win !== null) return;
  const c = C[hot.id],
    focus = hot.lane !== null && hot.lane !== undefined;
  // the numbers that must stay readable
  taken = signs();
  if (hot.gone) return note('Target gone', LX[hot.goneLane === undefined ? hot.lane : hot.goneLane], MID, 16, '#fff');
  const where = focus ? [hot.lane] : c.wide ? [0, 1, 2].filter((l) => !closed[l]).slice(0, 1) : [0, 1, 2];
  for (const l of where) {
    if (closed[l]) continue;
    const f = ahead(side, hot.id, l, focus ? hot.u : null);
    if (!f.ok) {
      if (focus) refused(f, l);
      continue;
    }
    forecast(f, side, focus, now);
    if (c.target === 'pull' && !focus) break;
  }
  // while a fighter is held over one stage, the good news of the others stays, so a player who drags sees where else to go (not for a card already let go)
  if (focus && !c.trick && !hot.let)
    for (let l = 0; l < 3; l++) {
      if (closed[l] || l === hot.lane) continue;
      const f = ahead(side, hot.id, l, null),
        to = f.ok && f.land && f.land.to && seen(f.land.to),
        fate = to && outlook(f, side);
      if (!fate || fate.k !== 'wins') continue;
      near(to);
      must(fate.text, to.x, to.by - 11, 13, FATE.wins);
      near(null);
    }
}
// why a card cannot be played here: one dark plate over everything, so it can always be read
function refused(f, l) {
  // in two lines when it is wider than its stage, so it never reaches over another one
  let lines = [f.text];
  if (tag(f.text, 13, '#fff').w > LW - 8) {
    const at = f.text.split(' '),
      wide = (n) => Math.max(tag(at.slice(0, n).join(' '), 13, '#fff').w, tag(at.slice(n).join(' '), 13, '#fff').w);
    let n = 1;
    for (let i = 2; i < at.length; i++) if (wide(i) < wide(n)) n = i;
    lines = [at.slice(0, n).join(' '), at.slice(n).join(' ')];
  }
  const w = Math.max(...lines.map((t) => tag(t, 13, '#fff').w)) + 8,
    row = 15 * big,
    h = 15 + row * lines.length,
    full = signs();
  let y = MID;
  for (let i = 0; i < 26; i++) {
    const t = MID + 6 - h / 2 + (i & 1 ? -1 : 1) * ((i + 1) >> 1) * 6;
    if (full.some((o) => hits2([LX[l] - w / 2, t - h / 2, LX[l] + w / 2, t + h / 2], o))) continue;
    y = t; // the nearest place to the middle that covers no number
    break;
  }
  said.push([LX[l] - w / 2, y - h / 2, LX[l] + w / 2, y + h / 2]);
  cx.fillStyle = '#1a1030f0';
  rr(LX[l] - w / 2, y - h / 2, w, h, 16);
  cx.fill();
  cx.strokeStyle = '#ff9aa5';
  cx.lineWidth = 2;
  cx.stroke();
  lines.forEach((t, i) => label(t, LX[l], y + 1 + (i - (lines.length - 1) / 2) * row, 13, '#fff'));
}
// how a fighter would fare among the rivals of a stage: the ring it lands in and one line in the same colour
const FATE = { wins: '#8dffa8', holds: '#ffe66b', falls: '#ffb3a1' },
  outlook = (f, side) => (f.fate === undefined ? (f.fate = A.fate(A.stand(g, side, f.c.id, f.l))) : f.fate); // f itself is worked out once a tick
function forecast(f, side, focus, now) {
  const foe = 1 - side,
    c = f.c,
    one = f.hits.length === 1,
    big1 = focus ? 17 : 14;
  // rides that lose health
  for (const h of f.rides) {
    const y = overRide(foe),
      hp = g.hp[foe][h.l],
      all = h.every ? h.n * h.times : h.n;
    ring(LX[h.l], hitY(foe) - 1, 45, 37, now);
    bite(LX[h.l], barY(foe), 90, 15, hp / g.max[foe], (hp - all) / g.max[foe], now);
    label(A.fmt(hp), LX[h.l], barY(foe) + 8.5, 13, '#fff');
    if (h.out) note('Breaks the ride', LX[h.l], y, 14, '#ffe66b');
    else note(`-${A.fmt(h.n)}${h.every ? ' a second' : ''}`, LX[h.l], y, h.every ? 13 : big1 + 1, '#ffe66b');
  }
  // rivals that lose health; the nearest first, so their numbers get the best places
  const spots = f.hits
    .map((h) => [h, seen(h.u)])
    .filter((q) => q[1])
    .sort((a, b) => b[1].y - a[1].y);
  for (const [, r] of spots)
    if (one) {
      // around the whole figure, but inside its stage
      const w = Math.min(EDGE - 6, Math.max(30, r.h * 0.5)),
        x = Math.max(LX[r.l] - EDGE + 2 + w, Math.min(LX[r.l] + EDGE - 2 - w, r.x));
      ring(x, r.y - r.h * 0.42, w, Math.max(30, r.h * 0.52), now);
    } else ring(r.x, r.y, r.w + 4, r.w * 0.32 + 4, now);
  // after all rings, so no ring ever lies on a number
  if (spots.length) for (const r of U.values()) if (r.o && r.front && r.bw && !spots.some((q) => q[1] === r) && spots.some((q) => q[1].l === r.l)) plate(r);
  for (const [h, r] of spots) {
    const hp = r.o.hp + r.o.sh,
      loss = h.every ? h.n * h.times : h.n;
    if (r.bw) bite(r.bx, r.by, r.bw, r.bh, hp / whole(r.o), (hp - loss) / whole(r.o), now);
    if (r.front && r.bw) label(A.fmt(hp), r.bx, r.by + 7.2, 12, '#fff');
  }
  for (const [h, r] of spots) {
    const y = r.by - (r.front ? 11 : 9);
    near(r);
    if (h.n) {
      const t = `-${A.fmt(h.n)}`;
      if (one) {
        must(h.out ? 'KO ' + t : t, r.x, y, big1, h.out ? '#ffe66b' : '#fff');
        if (!h.out && h.every && focus) must(`a second, ${secs(h.every * h.times)}`, r.x, y - 16, 11, '#fff');
      } else note(h.out ? 'KO ' + t : t, r.x, y, 13, h.out ? '#ffe66b' : '#fff', -1, r.front ? 13 : 7); // left out in a dense crowd rather than far from its fighter; the bar shows it too
    }
    if (one && focus && (h.freeze || h.stun)) must(h.freeze ? `Frozen ${secs(h.freeze)}` : `Stunned ${secs(h.stun)}`, r.x, y - 17, 13, '#bff0ff');
  }
  near(null);
  if (!one && focus) {
    const q = f.hits.find((h) => h.freeze || h.stun);
    if (q) note(q.freeze ? `Freezes ${secs(q.freeze)}` : `Stuns ${secs(q.stun)}`, LX[f.l], MID - 2, 13, '#bff0ff', 1);
    else if (f.hits.length && f.hits[0].every) note(`every second, ${secs(f.hits[0].every * f.hits[0].times)}`, LX[f.l], MID - 2, 12, '#fff', 1);
  }
  // own fighters that are healed or made stronger
  for (const h of f.mends) {
    const r = h.u.id && U.get(h.u.id);
    if (!r) continue;
    ring(r.x, r.y, r.w + 4, r.w * 0.32 + 4, now);
    note(h.n ? `+${A.fmt(h.n)}` : 'Full', r.x, r.by - 10, h.n ? 14 : 11, h.n ? '#8dffa8' : '#fff');
  }
  for (const h of f.boosts) {
    const r = U.get(h.u.id);
    if (!r) continue;
    ring(r.x, r.y, r.w + 4, r.w * 0.32 + 4, now);
    note(h.k < 0.8 ? `+${Math.round(h.k * 100)}%` : `Hits ×${Math.round(10 + 10 * h.k) / 10}`, r.x, r.by - 10, 13, '#ffc06b');
  }
  // the fighter itself: where it lands, whom it hits first and when
  if (f.land) {
    const d = f.land,
      me = lineup(side, f.l, c).filter((q) => q.held),
      to = d.to && seen(d.to),
      // no stage chosen yet and the rival stands at the ride: only the number, the shadow would stand on top of it
      atRide = !focus && !!to && (side ? to.y < MID - 40 : to.y > MID + 30),
      fate = outlook(f, side);
    for (const q of atRide ? [] : me) {
      flip(side, q.x, q.y, q.h, f.l);
      cx.globalAlpha = focus ? 0.7 : 0.4;
      cx.fillStyle = TINT[side].base;
      foot(side, q.x, q.y, q.w);
      cx.fill();
      cx.globalAlpha = 1;
      cx.strokeStyle = FATE[fate ? fate.k : 'holds'];
      cx.lineWidth = 2.5;
      cx.setLineDash([5, 4]);
      cx.stroke();
      cx.setLineDash([]);
      sprite(q.key, 'idle', 0, q.x, q.y, q.h, focus ? 0.85 : 0.45, c, f.l);
      flop(side);
    }
    const hit = f.hits.some((h) => h.n) || f.rides.length;
    if (d.ride) {
      if (!f.rides.length) {
        ring(LX[f.l], hitY(foe) - 1, 45, 37, now);
        note(`-${A.fmt(d.n * d.count)}${focus ? ' a second' : ''}`, LX[f.l], overRide(foe), focus ? 13 : 14, '#fff');
      }
    } else if (to && !hit) {
      if (!f.hits.some((h) => h.u === d.to)) ring(to.x, to.y, to.w + 4, to.w * 0.32 + 4, now);
      near(to);
      if (focus || !fate) must(`-${A.fmt(d.n * d.count)}${focus ? ' a second' : ''}`, to.x, to.by - 11, focus ? 13 : 14, '#fff');
      near(null);
    }
    // no stage chosen yet: how it would fare on each of them, so they can be compared at a glance; the hits are nearly the same everywhere
    if (!focus && fate && to) {
      near(to);
      must(fate.text, to.x, to.by - (hit ? 27 : 11), 13, FATE[fate.k]);
      near(null);
    }
    if (focus && fate) {
      // under its feet, on the side of its own ride. A team that is turned round for a player at the other end of the table has them at the upper end (table.js)
      const { y, h } = me[0];
      flip(side, 0, y, h);
      const over = cx.getTransform().d < 0;
      flop(side);
      note(fate.text, LX[f.l], over ? Math.max(y - h - 18, barY(1) + 27) : side ? y + 18 : Math.min(y + 18, barY(0) - 8), 13, FATE[fate.k], over ? -1 : 1);
    }
  }
  // who is pushed or pulled, and where to
  if (f.move && focus) {
    const m = f.move,
      r = seen(m.u);
    if (r && m.stuck) note(m.last ? 'No other stage' : 'No room to move', r.x, r.y + 14, 12, '#fff', 1);
    else if (r) {
      const q = lineup(foe, m.to, m.u.c).filter((x) => x.held)[0];
      cx.strokeStyle = '#ffe66b';
      cx.lineWidth = 2.5;
      flip(foe, q.x, q.y, q.h, m.to);
      cx.setLineDash([5, 4]);
      foot(foe, q.x, q.y, q.w);
      cx.stroke();
      cx.setLineDash([]);
      sprite(r.key || q.key, 'idle', 0, q.x, q.y, q.h, 0.5, m.u.c, m.to);
      flop(foe);
      for (const o of U.values()) if (o.o && o.front && o.bw && o.l === m.to) plate(o); // the numbers there stay readable
      arrow(r.x + (q.x > r.x ? 26 : -26), r.y - r.h * 0.5, q.x + (q.x > r.x ? -22 : 22), q.y - q.h * 0.55, '#ffe66b');
    }
  }
}
// a fighter the player tapped to read about
function looked(now) {
  if (!look) return;
  if (look.ride !== undefined) {
    if (closed[look.l]) return;
    cx.strokeStyle = '#fff';
    cx.lineWidth = 3;
    cx.beginPath();
    cx.ellipse(LX[look.l], hitY(look.s) - 1, 45, 37, 0, 0, 7);
    cx.stroke();
    return;
  }
  const r = U.get(look.id);
  if (!r) return;
  cx.strokeStyle = '#fff';
  cx.lineWidth = 3;
  cx.beginPath();
  cx.ellipse(r.x, r.y - r.h * 0.42, Math.max(28, r.h * 0.5), Math.max(28, r.h * 0.54), 0, 0, 7);
  cx.stroke();
}
// what the player is holding or has chosen, and over which stage
function held2() {
  if (drag && drag.moved) return { id: drag.id, lane: drag.lane, u: aimU, gone: drag.gone };
  if (sel) return { id: sel, lane: hov, u: aimU, gone: null };
  return null;
}
function draw(now) {
  if (!bgC || bgHype !== hype) backdrop();
  F.begin(cx);
  const [zf, ox, oy, qx, qy] = F.cam(now); // zoom, its middle, and the shake
  cx.setTransform(zf, 0, 0, zf, ox * dpr, oy * dpr);
  cx.drawImage(bgC, 0, 0);
  cx.setTransform(dpr * zf, 0, 0, dpr * zf, (qx + ox) * dpr, (qy + oy) * dpr);
  heed(now);
  const hot = auto ? null : held2();
  facing = [];
  faces(0, hot);
  for (const w of later) if (w && w.g === g) faces(w.s, { id: w.id, lane: w.l, u: w.u });
  lanes(hot);
  rides(now);
  F.under(now);
  trails(now);
  arriving(now);
  const order = gather(now);
  leaving(now);
  for (const r of order) fighter(r, now);
  F.over(now);
  lesson(now); // its marks lie under all numbers
  health(order);
  rideHealth(now);
  looked(now);
  F.top(now);
  said = [];
  if (hot && !paused) preview(0, hot, now);
  for (const w of later) if (w && w.g === g) waiting(w, !hot && !w.s, now);
}
// who was knocked out falls where it stood
function leaving(now) {
  for (let i = ghosts.length - 1; i >= 0; i--) {
    const r = ghosts[i],
      t = (now - r.dead) / 460;
    if (t >= 1 || closed[r.l]) {
      ghosts.splice(i, 1);
      continue;
    }
    if (!r.o) continue;
    const h = r.h || tall(r.o.c);
    flip(r.s, r.x, r.y, h, r.l);
    sprite(r.key, r.ko ? 'ko' : 'idle', Math.floor(t * 4), r.x, r.y + (r.ko ? 0 : -10 * t), h, 1 - t, r.o.c, r.l);
    flop(r.s);
  }
}
