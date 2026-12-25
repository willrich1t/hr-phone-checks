/* Ties the effects to the running match: camera, floor, what every fighter wears, curtains, numbers and words. Changes nothing in the match.
   Reads the match (g, U, closed, ...) from match.js. Drawing pieces come from fx.js. */
'use strict';
(() => {
const hh = (r) => r.h || (r.o ? tall(r.o.c) : 80),
  RY = (s) => rideY(s), // foot of a ride's picture
  HY = (s) => hitY(s), // its middle
  mid = (r) => r.y - hh(r) * 0.45;
if (/[?&]lag=\d/.test(location.search)) document.head.append(Object.assign(document.createElement('script'), { src: 'lag.js' })); // the test of a slow connection
window.FxHost = {
  get still() {
    return still;
  },
  now: () => performance.now(),
  ride: (l) => pic('ride' + l),
  snap: (...a) => snap(...a),
  at: (u) => U.get(u), // where a fighter is at this moment
  // turned or shaken figures are drawn the usual way, not copied
  sprite(k, clip, i, x, y, h, al) {
    const o = open;
    open = true;
    sprite(k, clip, i, x, y, h, al);
    open = o;
  },
};
// The sheet with all effect pieces. A processor that draws by itself copies five times faster from a painted sheet than from a picture file, so from the first step down it gets one
let sheetPic = null,
  sheetCopy = null;
const setSheet = () => {
  if (!sheetPic) return;
  if (keep && !sheetCopy) {
    sheetCopy = document.createElement('canvas');
    sheetCopy.width = sheetPic.width;
    sheetCopy.height = sheetPic.height;
    sheetCopy.getContext('2d').drawImage(sheetPic, 0, 0);
  }
  F.art(keep ? sheetCopy : sheetPic);
};
img('fx', 'f/fx.webp').then((p) => {
  if (!p) return;
  sheetPic = p;
  setSheet();
});
// ---- numbers: every digit is painted once per colour, so a new number costs nothing
const digits = new Map();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => (digits.clear(), tags.clear()));
function num(text, x, y, size, col, al = 1, grow = 1) {
  const Z = 56,
    k = (size * grow) / 40;
  let w = 0;
  const cs = [...text].map((ch) => {
    let d = digits.get(ch + col);
    if (!d) {
      d = document.createElement('canvas');
      const q = d.getContext('2d'),
        f = '800 40px "Baloo 2",system-ui,sans-serif';
      q.font = f;
      d.a = q.measureText(ch).width;
      d.width = Math.ceil(d.a + 14);
      d.height = Z;
      q.font = f;
      q.textBaseline = 'middle';
      q.lineJoin = 'round';
      q.lineWidth = 9;
      q.strokeStyle = '#1a1030';
      q.strokeText(ch, 7, Z / 2);
      q.fillStyle = col;
      q.fillText(ch, 7, Z / 2);
      digits.set(ch + col, d);
    }
    w += d.a;
    return d;
  });
  cx.globalAlpha = al;
  let p = Math.max(4, Math.min(W - 4 - w * k, x - (w * k) / 2)) - 7 * k;
  if (grow === 1 && plain() && !(typeof duo !== 'undefined' && duo && duo.turn)) {
    // a slow phone: digits painted once in this size too, then only copied (table.js turns single digits for the player at the top, so not there)
    for (const d of cs) {
      const q = small(d, k);
      copy(q, p, y - (Z / 2) * k);
      p += d.a * k;
    }
    cx.globalAlpha = 1;
    return;
  }
  for (const d of cs) {
    cx.drawImage(d, p, y - (Z / 2) * k, d.width * k, Z * k);
    p += d.a * k;
  }
  cx.globalAlpha = 1;
}
const small = (d, k) => {
  const h = Math.max(6, Math.round(d.height * k * dpr)),
    m = (d.by = d.by || new Map());
  let c = m.get(h);
  if (!c) {
    if (m.size > 12) m.clear();
    c = document.createElement('canvas');
    c.height = h;
    c.width = Math.max(1, Math.round((d.width * h) / d.height));
    const q = c.getContext('2d');
    q.imageSmoothingQuality = 'high';
    q.drawImage(d, 0, 0, c.width, h);
    m.set(h, c);
  }
  return c;
};
let jolts = [],
  minuteAt = -1e9,
  lastG = null;
// a number that jumps out of a fighter or a ride. board.js finds the free place for it (flyers), here it is only painted
const wide = (text, size) => {
  let w = 0;
  for (const ch of text) w += ch === '-' || ch === ',' || ch === '+' ? 0.44 : 0.62;
  return w * size + 8;
};
const hitNum = (x, y, n, col, size = 17, wait = 0, big = 0, u = 0) => {
  const r = u && U.get(u);
  size = Math.max(size, 11.6 / scale); // never smaller than the owner's 11.4 real pixels
  floats.push({
    x,
    y,
    u: r ? u : 0,
    ox: r ? x - r.x : 0,
    oy: r ? y - r.y : 0,
    t: performance.now() + wait,
    d: 950,
    text: n,
    c: col,
    big: big || size > 18 ? 1 : 0,
    w: wide(n, size),
    h: size * 1.6,
    paint: (px, py, t) => num(n, px, py, size, col, F.fade(t, 0.7), still ? 1 : t < 0.14 ? 1.5 - 0.5 * F.out3(t / 0.14) : 1),
  });
};
function fresh() {
  if (lastG === g) return;
  lastG = g;
  F.clear();
  covers = {};
  jolts = [];
  minuteAt = -1e9;
}
F.fresh = fresh;
F.kick = (a, wait = 0) => {
  if (!still) jolts.push({ a, t: performance.now() + wait });
};
F.minute = () => (minuteAt = performance.now());
// how far the end of the match has come, 0 to 1: from the first to the last step of the hits on rides, whatever the rule says
F.heat = (m = g.mul()) => {
  const top = g.mulAt(1e6);
  return top > 1 && m > 1 ? Math.log(m) / Math.log(top) : 0;
};
const WARM = ['#ffd257', '#ffb648', '#ff9140', '#ff6f3c'];
// ---- camera: [zoom, shift x, shift y, shake x, shake y]
F.cam = (now) => {
  fresh();
  before.length = 0; // a new picture starts
  seenAt = now;
  let x = 0,
    y = 0,
    z = 1,
    zx = 0,
    zy = 0;
  if (!still) {
    jolts = jolts.filter((j) => now - j.t < 520);
    let a = 0;
    for (const j of jolts) if (now >= j.t) a += j.a * (1 - (now - j.t) / 520) ** 2;
    a = Math.min(9, a);
    if (a > 0.05) {
      x = Math.sin(now / 15) * a;
      y = Math.cos(now / 18.5) * a * 0.8;
    }
    for (let l = 0; l < 3; l++) {
      const c = closed[l];
      if (!c || fin) continue;
      const t = (now - c.t) / 520;
      if (t > 0 && t < 1) {
        z = 1 + 0.045 * Math.sin(Math.PI * Math.min(1, t * 1.6)) * (t < 0.625 ? 1 : 0);
        zx = LX[l];
        zy = HY(c.w ? c.w - 1 : 1);
      }
    }
    if (fin) {
      z = 1 + 0.3 * F.out3(F.clamp((now - fin.t) / 260));
      zx = LX[fin.l];
      zy = fin.s ? RY(1) : RY(0) - 50;
    }
  }
  camZ = z;
  camX = x;
  camY = y;
  return [z, zx - zx * z, zy - zy * z, x, y];
};
// ---- where a cloud lies: over the rivals it hits, wherever they stand, and over their ride when nobody is there. It glides after them. Gives [top, bottom]
let covers = {};
F.lies = (q) => {
  const now = performance.now(),
    s = 1 - q.s,
    us = g.army[s][q.l].map((u) => U.get(u.id)).filter(Boolean),
    k = q.s + '.' + q.l + '.' + q.c.id;
  let a = us.length ? Math.min(...us.map((r) => r.y - hh(r) * 0.8)) : RY(s) - 68,
    b = us.length ? Math.max(...us.map((r) => r.y)) + 4 : RY(s) + 4;
  const more = (96 - (b - a)) / 2;
  if (more > 0) (a -= more), (b += more);
  let c = covers[k];
  if (!c || now - c.t > 400) c = covers[k] = { a, b, t: now };
  const e = still ? 1 : 1 - Math.exp((c.t - now) / 190);
  c.a += (a - c.a) * e;
  c.b += (b - c.b) * e;
  c.t = now;
  return [c.a, c.b];
};
// ---- under the fighters
F.under = (now) => {
  fresh();
  F.begin(cx);
  const gt = g.t + acc / 100;
  // clouds and light that stay on a stage; they get thinner in their last second, so the end never comes as a surprise
  for (const q of g.zones) {
    if (closed[q.l]) continue;
    const amp = q.e.op === 'amp',
      corn = q.c.id === 'popcorn_blast',
      s = amp ? q.s : 1 - q.s,
      left = (q.t + q.e.len - gt) / 10,
      a = Math.min(1, left / 0.9, (gt - q.t) / 3),
      x = LX[q.l],
      y0 = s ? barY(1) + 22 : MID + 12,
      h = (s ? MID - barY(1) : barY(0) - MID) - 28;
    if (a <= 0) continue;
    if (amp) {
      if (F.Q > 0.5) F.L('fx-floor-pool', x, y0 + h * 0.5, 116, 0.55 * a, 0, { col: '#ffc93c', h: h * 1.25 });
      for (let i = 0; i < (F.Q < 0.5 ? 3 : 6); i++) {
        const p = still ? 0.3 + 0.1 * (i % 3) : (now / 1100 + F.r(i)) % 1;
        F.S('fx-ground-ring', x, y0 + h - p * h, 104 - 34 * p, 0.7 * a * (1 - p) * (i < 3 ? 1 : 0), 0, { col: '#ffe27a' });
        F.S('badge-amp', x + (i - 2.5) * 19, y0 + h - 8 - p * h * 0.8, 15, i >= 3 ? 0.9 * a * (1 - p) : 0);
      }
    } else {
      const [ya, yb] = F.lies(q),
        sp = yb - ya;
      if (corn) {
        // popcorn all over the floor; every second, with the hit, the bucket hops and more of it pops up (F.over)
        const b = ((gt - q.t) / q.e.step) % 1,
          hop = still ? 0 : Math.sin(Math.PI * F.clamp(b / 0.3));
        for (let i = 0, m = F.Q < 0.5 ? 6 : 13; i < m; i++) F.S('popcorn-' + (1 + (i % 3)), x + (F.r(i + 3) - 0.5) * 100, ya + 14 + sp * ((i + 0.5) / m) - 3 * hop * F.r(i + 50), 15 + 5 * F.r(i + 9), a * 0.95, F.r(i) * 6);
        F.S('prop-popcorn-bucket', x, (ya + yb) / 2 - 7 * hop, 46 + 5 * hop, a, still ? 0 : 0.1 * Math.sin(now / 45) * hop);
      } else
        for (let i = 0, m = F.Q < 0.5 ? 4 : 7; i < m; i++) {
          const p = (still ? 0 : now / 3100) + F.r(i) * 7;
          F.S(
            'stink-puff-' + (1 + (i % 2)),
            x + Math.sin(p + i * 2) * 28,
            ya + sp * (0.08 + (0.84 * (i + 0.5)) / m) + Math.cos(p * 1.3 + i) * 6,
            Math.max(64 + 16 * F.r(i + 20), (sp / m) * 1.7),
            a * (0.5 + 0.08 * Math.sin(p * 2)),
            0.12 * Math.sin(p),
            i & 1 ? { flip: true } : null,
          );
        }
    }
  }
  // rides that are nearly gone smoke and burn
  for (let s = 0; s < 2; s++)
    for (let l = 0; l < 3; l++) {
      if (closed[l]) continue;
      const f = g.hp[s][l] / g.max[s];
      if (f < 0.5) {
        const m = f < 0.25 ? 3 : 2;
        for (let k = 0; k < m; k++) {
          const p = still ? 0.35 : (now / 1700 + k / m + l * 0.3) % 1;
          F.S('fx-smoke-1', LX[l] + Math.sin(k * 2.3 + p * 3) * 12, RY(s) - 44 - p * 30, 16 + 22 * p, 0.55 * (1 - p), 0, { col: '#4a3f5e' });
        }
      }
      if (f < 0.25) for (let k = 0; k < 2; k++) F.S('flame-swirl', LX[l] + (k ? 15 : -13), RY(s) - 30 - (k ? 8 : 0), 15 + (still ? 0 : 2.5 * Math.sin(now / 70 + k * 2)), 0.95, still ? 0 : 0.12 * Math.sin(now / 90 + k));
      // the minute step: every ride that still stands lights up once, with the new number on it
      const t = (now - minuteAt) / 1500;
      const hot = F.heat(),
        col = WARM[Math.min(3, Math.max(0, Math.ceil(hot * 4) - 1))];
      // and it stays: warm light at the foot of every ride, a little stronger with every step, coming up slowly
      if (hot > 0 && F.Q > 0.5) F.L('fx-floor-pool', LX[l], RY(s) - 6, 124, (0.16 + 0.44 * hot) * (still ? 1 : 0.6 + 0.4 * F.clamp(t)), 0, { col, h: 74 });
      if (t >= 0 && t < 1) {
        F.ring(LX[l], RY(s) - 4, 118 + 26 * hot, F.clamp(t * 1.8), col);
        num('×' + g.mul(), LX[l] + 34, RY(s) - 46 - 10 * F.out3(t), 22 + 8 * hot, col, F.fade(t, 0.7), still ? 1 : F.pop(F.clamp(t * 1.6)));
      }
    }
  F.floor(now);
};
// ---- one fighter: behind its picture (and the squash of a landing or a blow), then in front of it
const PULSE = { heal: '#6dff9c', spawn: '#ffd257', damage: '#ff9d3c', startle: '#6fe3ff' };
let open = false;
const boost = (u) => g.zones.some((z) => z.e.op === 'amp' && z.s === u.s && z.l === u.l && g.t < z.t + z.e.len) || g.army[u.s][u.l].some((v) => v !== u && v.c.aura && g.t >= v.st && g.t >= v.fz);
const paintRing = (q, x, y, a, b, p, col, thick, held) => {
  q.globalAlpha = 0.55;
  q.strokeStyle = '#1a1030';
  q.lineWidth = 6;
  q.beginPath();
  q.ellipse(x, y, a, b, 0, 0, 7);
  q.stroke();
  q.globalAlpha = 1;
  q.strokeStyle = col;
  q.lineWidth = thick;
  if (held) q.setLineDash([5, 4]);
  q.beginPath();
  q.ellipse(x, y, a, b, 0, -Math.PI / 2, -Math.PI / 2 + TWO * p);
  q.stroke();
  if (held) q.setLineDash([]);
};
F.aura = (u, r, now, h) => {
  const gt = g.t + acc / 100,
    c = u.c,
    ice = g.t < u.fz,
    halt = Math.max(u.st, u.fz);
  r.h = h;
  // hits harder than it says on the card: warm light on the floor, stronger the more it has grown
  const grown = c.pulse && c.pulse.op === 'crescendo' ? F.clamp((u.atk / (c.atk * u.z) - 1) / Math.max(0.1, c.pulse.cap / c.atk)) : 0;
  if (grown > 0.05) F.L('fx-floor-pool', r.x, r.y, h * (0.9 + 0.5 * grown), 0.35 + 0.6 * grown, 0, { col: '#ff8a2b' });
  else if (F.Q > 0.5 && boost(u)) F.L('fx-floor-pool', r.x, r.y, h, 0.7, 0, { col: '#ffd257' });
  // the ring of a timed ability fills around the feet. Stunned or frozen: it stops and turns grey, and goes on afterwards
  if (c.pulse && c.pulse.step >= 40 && u.pulse < 1e8 && (g.t >= u.start + RULES.warm || g.t < halt)) {
    const held = g.t < halt,
      left = u.pulse - (held ? halt : gt),
      p = F.clamp(1 - left / c.pulse.step),
      a = (r.w || h * 0.36) + 6,
      b = (r.w || h * 0.36) * 0.32 + 5,
      col = held ? '#c3cbe6' : PULSE[c.pulse.op] || '#ffd257';
    const thick = !held && left < 10 && !still ? 4 + 1.5 * Math.sin(now / 60) : 4;
    if (plain()) {
      // a slow phone: the ring painted once for every one of its 32 steps, then only copied
      const n = Math.round(p * 32),
        q = Math.round(a),
        v = Math.round(b);
      stampOf(`ring${q}.${v}.${n}.${col}.${thick > 4.7 ? 1 : 0}`, q + 5, v + 5, r.x, r.y, (z, x, y) => paintRing(z, x, y, q, v, n / 32, col, thick > 4.7 ? 5.5 : 4, held));
    } else paintRing(cx, r.x, r.y, a, b, p, col, thick, held);
  }
  if (ice) F.S('ice-block-back', r.x, r.y - h * 0.5, h * 0.84, 0.9, 0, { h: h * 1.1 });
  // squash and stretch around the feet
  let sx = 1,
    sy = 1,
    dx = 0,
    dy = 0;
  if (!still && !ice) {
    const lt = now - r.land - 150;
    if (lt > 0 && lt < 220) {
      const q = Math.sin((lt / 220) * Math.PI) * (lt < 110 ? 0.17 : -0.05);
      sx += q;
      sy -= q;
    }
    const ht = now - (r.hurt || -1e9);
    if (ht < 150) {
      const q = (1 - ht / 150) * (0.35 + 0.65 * (r.blow || 0));
      dy = (r.s ? -1 : 1) * 5 * q;
      dx = Math.sin(ht / 12) * 2.4 * q;
      sy -= 0.07 * q;
      sx += 0.05 * q;
    }
    if (g.t < u.st) dx += Math.sin(now / 140) * 1.6;
  }
  open = sx !== 1 || sy !== 1 || dx || dy;
  if (open) {
    cx.save();
    cx.translate(r.x + dx, r.y + dy);
    cx.scale(sx, sy);
    cx.translate(-r.x, -r.y);
  }
};
F.mark = (u, r, now, h) => {
  const ht = now - (r.hurt || -1e9);
  if (ht < 90 && r.pose && F.Q > 0.5 && !still) {
    cx.globalCompositeOperation = 'lighter';
    sprite(r.key, r.pose[0], r.pose[1], r.x, r.pose[2], h, 0.55 * (1 - ht / 90) * (0.4 + 0.6 * (r.blow || 0)), u.c, r.l);
    cx.globalCompositeOperation = 'source-over';
  }
  if (open) cx.restore();
  open = false;
  const secs = (t) => Math.ceil((t - g.t) / 10);
  if (g.t < u.fz) {
    const k = secs(u.fz),
      sh = k < 2 && !still ? Math.sin(now / 22) * 1.2 : 0;
    F.S('ice-block-front', r.x + sh, r.y - h * 0.5, h * 0.84, 1, 0, { h: h * 1.1 });
    const top = r.y - h * 0.3; // on the ice itself
    F.S('snowflake', r.x - 9, top, 17);
    num(String(k), r.x + 8, top + 1, 16, '#d6f7ff');
    r.iced = true;
  } else if (r.iced) {
    r.iced = false;
    F.add({ k: 'ice', x: r.x, y: r.y, h, sd: u.id, d: 620 });
    if (g.win === null) Snd.play('thaw', { v: 0.4, lane: u.l, cd: 90 });
  }
  if (g.t < u.st && !(g.t < u.fz)) {
    // one star for every hit it will miss
    const k = secs(u.st);
    for (let i = 0; i < k; i++) {
      const a = still ? 0 : now / 420 + (i / k) * TWO,
        x = still ? (i - (k - 1) / 2) * 17 : Math.cos(a) * 21,
        z = still ? 1 : 0.86 + 0.2 * Math.sin(a);
      F.S('dizzy-star', r.x + x, r.y - h + 5 + (still ? 0 : Math.sin(a) * 6), 18 * z, 1, still ? 0 : a);
    }
  }
  if (u.sh > 0) {
    const f = u.sh / Math.max(1, Math.round(u.c.shield * u.z));
    F.S('shield-dome', r.x, r.y - h * 0.47, h * 0.92, 0.55 + 0.45 * f, 0, { h: h * 1.12 });
    r.dome = true;
  } else if (r.dome) {
    r.dome = false;
    F.add({ k: 'shield', x: r.x, y: r.y, h, sd: u.id, d: 600 });
    Snd.play('unshield', { v: 0.45, lane: u.l, cd: 90 });
  }
  cx.globalAlpha = 1;
};
// ---- hits: the arm goes back early, so that the blow lands exactly when the health changes and the drum sounds
const spotOn = (u, foe, s, l) => {
  const q = foe && U.get(foe.id);
  return q ? [q.x + ((u.id % 3) - 1) * 9, q.y - hh(q) * (0.4 + 0.1 * (u.id % 2)), foe.id] : [LX[l] + ((u.id % 3) - 1) * 15, HY(1 - s) + ((u.id * 5) % 9) - 4, 0];
};
function windUp(now) {
  if (g.win !== null || paused) return;
  // a Trick flies from the hand (or from the rival's side) and arrives exactly when it works
  for (const e of g.pend) {
    if (!e.c.trick) continue;
    if (e.flew) {
      // put off or brought forward while it flies (a slow connection): it goes on from where it is, slower or faster
      if (e.flew !== e.t && e.fly) {
        const p = Math.min(0.999, (now - e.fly.t) / e.fly.d);
        e.fly.d = Math.max(60, (e.t - g.t - acc / 100) * 100) / (1 - p);
        e.fly.t = now - p * e.fly.d;
        e.flew = e.t;
      }
      continue;
    }
    e.flew = e.t;
    const kind = e.c.own || (e.c.cast.zone && e.c.cast.zone[0].op === 'amp'),
      side = kind ? e.s : 1 - e.s,
      v = e.lock ? U.get(e.lock.id) : g.army[side][e.l].map((u) => U.get(u.id)).filter(Boolean)[0],
      b = v ? [v.x, mid(v)] : kind || e.c.cast.zone ? [LX[e.l], (MID + barY(side)) / 2] : [LX[e.l], HY(side)];
    e.fly = F.add({ k: 'prop', id: e.c.id, s: e.s, a: e.s ? [LX[e.l] + 30, -20] : [LX[e.l] - 20, BOT + 30], b, d: Math.max(90, (e.t - g.t - acc / 100) * 100) });
  }
  const gt = g.t + acc / 100,
    W0 = RULES.warm;
  for (let l = 0; l < 3; l++)
    if (g.open[l])
      for (let s = 0; s < 2; s++) {
        const foe = g.army[1 - s][l];
        for (const u of g.army[s][l]) {
          const r = U.get(u.id);
          if (!r) continue;
          const a = gt - u.start,
            w = u.start + W0 + (a <= W0 ? 0 : Math.ceil((a - W0) / 10 - 1e-6) * 10);
          if (r.nx !== w) {
            r.nx = w;
            r.went = 0;
          }
          const left = (w - gt) * 100;
          if (left > 235 || w < u.st || w < u.fz || r.went === 2) continue;
          if (!r.went) {
            r.went = 1;
            r.clip = 'hit';
            r.ct = now - (235 - left);
          }
          if (left <= 150) {
            r.went = 2;
            const b = spotOn(u, u.c.raid ? null : foe[0], s, l);
            if (F.Q > 0.5 || g.army[s][l].indexOf(u) < 2) F.add({ k: 'shot', id: u.c.id, uid: u.id, s, i: u.id, z: 6.5 + 6 * Math.min(1, u.atk / ZL / 16), a: [r.x, mid(r)], b, d: Math.max(30, left) });
          }
        }
      }
}
// how much of its way a fighter that is about to land still has before it, 1 to 0. If its landing is put off, the rest of the ring goes on slower: it never runs back
const ways = new WeakMap();
F.left = (e) => {
  const t = g.t + acc / 100;
  let w = ways.get(e);
  if (!w) ways.set(e, (w = { due: e.t, l: 0, t: 0 }));
  const left = () => Math.max(0, Math.min(1, w.t ? (w.l * (w.due - t)) / Math.max(0.1, w.due - w.t) : (w.due - t) / 10));
  if (e.t !== w.due) (w.l = left()), (w.t = t), (w.due = e.t);
  return left();
};
F.over = (now) => {
  windUp(now);
  // popcorn pops up between the rivals with every hit of its ten seconds
  if (!still)
    for (const q of g.zones) {
      if (q.c.id !== 'popcorn_blast' || closed[q.l]) continue;
      const at = (g.t + acc / 100 - q.t) / q.e.step,
        k = Math.floor(at);
      if (k < 1) continue;
      const [ya, yb] = F.lies(q);
      for (let i = 0, m = F.Q < 0.5 ? 5 : 10; i < m; i++) {
        const r = (j) => F.r(i * 7 + (k % 9) * 31 + j),
          t = (at - k - 0.12 * r(1)) / 0.62;
        if (t <= 0 || t >= 1) continue;
        F.S('popcorn-' + (1 + (i % 3)), LX[q.l] + (r(2) - 0.5) * 84 + (r(3) - 0.5) * 46 * t, ya + 22 + (yb - ya - 14) * ((i + 0.5) / m) - (110 + 90 * r(4)) * t * (1 - t) * 1.6, 15 + 6 * r(5), F.fade(t, 0.8), (r(6) - 0.5) * 9 * t);
      }
    }
  F.air(now);
  F.begin(cx);
};
// ---- above everything: curtains, numbers, words, emotes
F.top = (now) => {
  for (let l = 0; l < 3; l++) {
    const c = closed[l];
    if (!c) continue;
    const ms = now - c.t - (still ? 0 : 640);
    if (ms <= 0) continue;
    const t = Math.min(1, ms / (still ? 200 : 460)),
      e = still ? 1 : t < 0.72 ? (t / 0.72) ** 2 : 1 - 0.035 * Math.sin(((t - 0.72) / 0.28) * Math.PI),
      win = c.w !== 1,
      p = pic(win ? 'db' : 'dr'),
      x = LX[l] - LW / 2 + 8,
      w = LW - 16,
      h = (BOT - TOP - 24) * e;
    cx.save();
    cx.globalAlpha = still ? t : 1;
    rr(x, TOP + 12, w, BOT - TOP - 24, 46);
    cx.clip();
    if (p) cx.drawImage(p, 0, 0, p.width, p.height, x, TOP + 12 - (BOT - TOP) * (1 - e), w, BOT - TOP);
    cx.restore();
    void h;
    if (t >= 0.72 && !c.down) {
      c.down = true;
      if (!still) {
        F.kick(2.5);
        for (const d of [-1, 1]) F.add({ k: 'burst', names: ['fx-dust-2', 'fx-dust-1'], n: 3, x: LX[l] + d * 26, y: BOT - 26, o: { v: 44, a0: -Math.PI, a1: 0, w: 36, any: 0, f: 0.2, sq: 0.5, sd: l + d }, d: 620 });
      }
    }
    const q = F.clamp((ms - 330) / 260);
    if (q > 0) {
      const z = still ? 1 : F.back(q);
      cx.save();
      cx.translate(LX[l], MID);
      cx.scale(z, z);
      label(c.w === 2 ? 'BOTH' : 'RIDE', 0, -14, 21, '#fff', Math.min(1, q * 2));
      label(win ? 'BROKEN' : 'LOST', 0, 12, win ? 23 : 25, win ? '#ffe08a' : '#ffd0d5', Math.min(1, q * 2));
      cx.restore();
    }
  }
  // a number stays with its fighter when it runs on
  for (const f of floats) {
    const r = f.u && U.get(f.u);
    if (r) (f.x = r.x + f.ox), (f.y = r.y + f.oy);
  }
  flyers(now);
  for (let s = 0; s < 2; s++) {
    const m = emo[s];
    if (!m) continue;
    const t = (now - m.t) / 2100;
    if (t >= 1) {
      emo[s] = null;
      continue;
    }
    const p = pic('e_' + m.k);
    if (!p) {
      m.t = now; // no empty bubble while its picture is still on the way
      if (now - (m.born = m.born || now) > 1500) emo[s] = null;
      continue;
    }
    const z = still ? 1 : t < 0.08 ? (t / 0.08) * 1.1 : t < 0.13 ? 1.1 - (t - 0.08) * 2 : t > 0.92 ? (1 - t) / 0.08 : 1;
    cx.save();
    cx.translate(s ? 52 : W - 52, s ? barY(1) - 42 : barY(0) + 60);
    cx.scale(z, z);
    cx.fillStyle = '#fffaf0';
    cx.strokeStyle = s ? '#ef3f5c' : '#3a86ff';
    cx.lineWidth = 3;
    rr(-40, -40, 80, 80, 24);
    cx.fill();
    cx.stroke();
    cx.drawImage(p, (still ? 0 : Math.floor(now / 170) % 4) * 128, 0, 128, 128, -37, -39, 74, 74);
    cx.restore();
  }
  // you won the match: confetti from both lower corners of the screen
  if (fin && g.win === 0 && !still) {
    const t = (now - fin.t - 480) / 2100;
    if (t > 0 && t < 1) {
      cx.save();
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cs = ['confetti-a', 'confetti-b', 'confetti-c', 'streamer-gold'].filter((k) => FXART[k]);
      for (const d of [0, 1]) F.B(cs, 38, d ? W + 6 : -6, BOT - 30, t, { v: 800, a0: d ? -2.4 : -1.38, a1: d ? -1.76 : -0.74, g: 640, w: 21, sd: 3 + d * 40, spin: 7, sway: 9, f: 0.75, any: 1 });
      cx.restore();
    }
  }
  cx.globalAlpha = 1;
};

// ---- figures and foot marks painted once at the size of the screen, then only copied: four to seven times cheaper for a processor that has to draw by itself
let camZ = 1,
  camX = 0,
  camY = 0,
  keep = false; // on from the first step of the ladder down
const turned = () => typeof duo !== 'undefined' && duo && (duo.turn === undefined ? duo.turn : duo.turn); // two people at one screen: something is drawn upside down right now
// Copies go dot by dot to one place of the screen, so they are only right while the surface itself is not moved, turned or zoomed. The surface says so itself:
// whoever moves it (here, in board.js, table.js or later) gets the usual way of drawing without having to know about copies.
const RAW = CanvasRenderingContext2D.prototype,
  before = [];
let moved = false;
cx.save = function () {
  before.push(moved);
  RAW.save.call(this);
};
cx.restore = function () {
  moved = before.length ? before.pop() : false;
  RAW.restore.call(this);
};
cx.translate = function (x, y) {
  moved = true;
  RAW.translate.call(this, x, y);
};
cx.scale = function (x, y) {
  moved = true;
  RAW.scale.call(this, x, y);
};
cx.rotate = function (a) {
  moved = true;
  RAW.rotate.call(this, a);
};
cx.setTransform = function (a, b, c, d, e, f) {
  moved = a !== dpr || d !== dpr || b !== 0 || c !== 0 || Math.abs(e - camX * dpr) > 0.01 || Math.abs(f - camY * dpr) > 0.01;
  RAW.setTransform.call(this, a, b, c, d, e, f);
};
const toDots = () => RAW.setTransform.call(cx, 1, 0, 0, 1, 0, 0),
  toBoard = () => RAW.setTransform.call(cx, dpr, 0, 0, dpr, camX * dpr, camY * dpr);
const plain = () => keep && !moved && !open && camZ === 1 && !turned(); // nothing is turned, shaken or zoomed at the moment
const kept = new Map();
let keptPx = 0,
  seenAt = 0; // the time of the picture that is being drawn
const KEEP = 9e6, // pixels, 36 MB at the most
  MANY = 2000; // and no more copies than this
let swept = -1e9;
function room(px) {
  const full = keptPx + px >= KEEP,
    now = performance.now();
  if (!full && (kept.size < MANY || now - swept < 1500)) return;
  swept = now;
  for (const [k, q] of kept) if (now - q.t > 1500) (keptPx -= q.width * q.height), kept.delete(k);
  if (keptPx + px >= KEEP) (kept.clear(), (keptPx = 0));
}
function copy(c, x, y) {
  c.t = seenAt;
  if (dpr === 1 && !camX && !camY) return cx.drawImage(c, Math.round(x), Math.round(y));
  toDots();
  cx.drawImage(c, Math.round((x + camX) * dpr), Math.round((y + camY) * dpr));
  toBoard();
}
// key: which figure, p its sheet, f = [x, y, w, h, ...] the piece, x y its corner, k its scale. Says false when it has to be drawn the usual way
F.stamp = (key, p, f, x, y, k) => {
  if (!plain()) return false;
  const q = Math.max(2, Math.round((k * f[3]) / 2) * 2) / f[3], // heights in steps of two dots
    id = key + f[0] + '.' + f[1] + '.' + q;
  let c = kept.get(id);
  if (!c) {
    const w = Math.max(1, Math.round(f[2] * q * dpr)),
      h = Math.max(1, Math.round(f[3] * q * dpr));
    room(w * h);
    c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g2 = c.getContext('2d');
    g2.imageSmoothingQuality = 'high';
    g2.drawImage(p, f[0], f[1], f[2], f[3], 0, 0, w, h);
    kept.set(id, c);
    keptPx += w * h;
  }
  copy(c, x, y);
  return true;
};
// the same for small pieces of effects: a few sizes, 8 directions
const TURN = Math.PI / 4;
function snap(id, src, sx, sy, sw, sh, x, y, w, h, rot, flip) {
  if (!plain()) return false;
  const e = w < 24 ? 3 : w < 48 ? 6 : 10,
    q = Math.max(e, Math.round(w / e) * e),
    v = Math.max(1, Math.round((h * q) / w)),
    d = rot ? ((Math.round(rot / TURN) % 8) + 8) % 8 : 0,
    n = id + '|' + q + '|' + v + '|' + d + (flip < 0 ? 'f' : '');
  let c = kept.get(n);
  if (!c) {
    const a = d * TURN,
      bw = Math.abs(Math.cos(a)) * q + Math.abs(Math.sin(a)) * v,
      bh = Math.abs(Math.sin(a)) * q + Math.abs(Math.cos(a)) * v;
    c = document.createElement('canvas');
    c.width = Math.ceil(bw * dpr) + 2;
    c.height = Math.ceil(bh * dpr) + 2;
    c.ox = c.width / dpr / 2;
    c.oy = c.height / dpr / 2;
    const g2 = c.getContext('2d');
    g2.setTransform(dpr, 0, 0, dpr, c.width / 2, c.height / 2);
    if (a) g2.rotate(a);
    if (flip < 0) g2.scale(-1, 1);
    g2.drawImage(src, sx, sy, sw, sh, -q / 2, -v / 2, q, v);
    room(c.width * c.height);
    kept.set(n, c);
    keptPx += c.width * c.height;
  }
  copy(c, x - c.ox, y - c.oy);
  return true;
}
const paintFoot = (q, s, x, y, w, front) => {
  const h = w * 0.32;
  q.beginPath();
  if (s) {
    q.moveTo(x - w * 1.12, y);
    q.lineTo(x, y - h * 1.15);
    q.lineTo(x + w * 1.12, y);
    q.lineTo(x, y + h * 1.15);
    q.closePath();
  } else q.ellipse(x, y, w, h, 0, 0, 7);
  q.globalAlpha = 0.88;
  q.fillStyle = TINT[s].base;
  q.fill();
  q.globalAlpha = 1;
  q.strokeStyle = front ? '#fff' : '#1a1030';
  q.lineWidth = front ? 3.5 : 1.5;
  q.lineJoin = 'round';
  q.stroke();
};
F.foot = (s, x, y, w, front) => {
  if (!plain()) return paintFoot(cx, s, x, y, w, front);
  const q = Math.round(w);
  stampOf('foot' + s + (front ? 1 : 0) + q, q * 1.12 + 6, q * 0.37 + 5, x, y, (g2, a, b) => paintFoot(g2, s, a, b, q, front));
};
// any small drawing around the point x, y, half as wide and high as given: painted once per name, then copied
function stampOf(id, hw, hv, x, y, paint) {
  let c = kept.get(id);
  if (!c) {
    c = document.createElement('canvas');
    c.width = Math.ceil(hw * 2 * dpr);
    c.height = Math.ceil(hv * 2 * dpr);
    const g2 = c.getContext('2d');
    g2.scale(dpr, dpr);
    paint(g2, hw, hv);
    room(c.width * c.height);
    kept.set(id, c);
    keptPx += c.width * c.height;
  }
  copy(c, x - hw, y - hv);
}
// a word or a bar that is already painted at the size of the screen (board.js): copied dot by dot where that is possible. w: only its left part
F.blit = (c, x, y, w = c.w) => {
  const n = w >= c.w ? c.width : Math.max(1, Math.round(w * dpr));
  if (!plain()) return cx.drawImage(c, 0, 0, n, c.height, x, y, w >= c.w ? c.w : w, c.h);
  toDots();
  cx.drawImage(c, 0, 0, n, c.height, Math.round((x + camX) * dpr), Math.round((y + camY) * dpr), n, c.height);
  toBoard();
};
// ---- speed: a phone that stays under 30 frames a second first gets copied figures (looks the same), then fewer pieces per effect, then a softer picture.
// It climbs back as soon as it keeps up. [sharpness, pieces of an effect, copied figures]
const STEPS = [
  [2.5, 1, false],
  [2.5, 0.6, true],
  [1.9, 0.6, true],
  [1.5, 0.6, true],
  [1.5, 0.35, true],
  [1.2, 0.35, true],
  [1, 0.35, true],
];
let lvl = 0,
  busyMs = 0,
  easyMs = 0,
  calmMs = 0,
  mean = 17, // how long a picture takes at the moment
  since = -1e9, // on this step since
  tried = false, // came here from the step below
  settleAt = 0;
const waits = STEPS.map(() => 4000); // how long it has to run well before this step is tried again; longer every time the step was too much
function setStep(k) {
  lvl = Math.max(0, Math.min(STEPS.length - 1, k));
  F.Q = STEPS[lvl][1];
  keep = STEPS[lvl][2];
  setSheet();
  if (!keep || Math.abs(sharp - STEPS[lvl][0]) > 0.01) (kept.clear(), (keptPx = 0)); // the same sharpness: the copies stay good
  if (Math.abs(sharp - STEPS[lvl][0]) > 0.01) {
    sharp = STEPS[lvl][0];
    fit();
  }
  busyMs = easyMs = calmMs = 0;
  mean = 17;
  since = performance.now();
  settleAt = since + 500;
}
F.pace = (dt) => {
  const now = performance.now();
  if (now < settleAt || document.hidden) return;
  mean += (dt - mean) * 0.12;
  busyMs = Math.max(0, busyMs + Math.min(60, dt - 35)); // how far behind 30 pictures a second it is; one long wait alone changes nothing
  easyMs = Math.max(0, easyMs + (dt < 21 ? dt : dt > 34 ? -dt * 6 : -dt)); // nearly every picture at 60: there is room, soon a step up
  calmMs = Math.max(0, calmMs + (dt > 34 ? -dt * 6 : dt)); // holds 30, but nobody knows how much room there is: a try now and then
  if (busyMs > 350) {
    if (now - since > 8000) waits[lvl] = 4000;
    else if (tried) waits[lvl] = Math.min(60000, waits[lvl] * 2.5);
    tried = false;
    // steps that change nothing on this screen are skipped, and a phone far below 30 goes down faster
    let k = lvl + 1;
    const real = (devicePixelRatio || 1) * scale;
    while (k < STEPS.length - 1 && STEPS[k][1] === F.Q && STEPS[k][2] === keep && Math.min(real, STEPS[k][0]) >= dpr - 0.02) k++;
    k += mean > 85 ? 2 : mean > 55 ? 1 : 0;
    if (lvl < STEPS.length - 1) setStep(k);
    else busyMs = 0;
  } else if (lvl > 0 && (easyMs > waits[lvl - 1] || calmMs > waits[lvl - 1] * 3)) (setStep(lvl - 1), (tried = true));
};
// ---- the figures of the next match come while the player still looks at the menu, so Play starts at once
let aheadAt = 0;
function ahead() {
  clearTimeout(aheadAt);
  if (running || (navigator.connection && navigator.connection.saveData)) return;
  aheadAt = setTimeout(async () => {
    try {
      atlas = atlas || (await getJson('a/atlas.json'));
      const a = (DECKS[opts.deck] || DECKS[SAMPLES[0]]).ids,
        b = (FOES[opts.foe] || {}).deck || [];
      for (const id of [...a, ...b])
        for (const k of keysOfCard(C[id])) {
          if (running) return; // the match itself knows better what it needs first
          await img(k, `a/${k}.webp`);
        }
    } catch (e) {} // only a head start: the match loads what is missing
  }, 500);
}
if (document.readyState === 'complete') ahead();
else addEventListener('load', ahead);
$('menu').addEventListener('click', ahead);
Object.defineProperty(F, 'plain', { get: () => keep, set: (v) => (keep = v) }); // true: small bars and marks without round corners
Object.defineProperty(F, 'rung', { get: () => lvl, set: setStep });
Object.assign(F, { hh, RY, HY, mid, hitNum, spotOn });
})();
