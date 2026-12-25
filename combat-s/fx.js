/* Every effect of the match, drawn on the one board canvas with the painted pieces of the released game (f/fx.webp, places in fxart.js).
   All of them are plain functions of time, so a slow phone skips frames and never slows an effect down.
   The board calls: cam (shake and zoom) → under (floor and arrivals) → aura / mark around every fighter → over (everything in the air) → top (curtains, numbers, words).
   Three rules hold everywhere: a small moment stays small, no large area brightens more than three times a second, and with less motion the same facts are shown standing still. */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2,
    A = root.FXART || {},
    R = [];
  {
    let a = 77;
    for (let i = 0; i < 512; i++) {
      a = (Math.imul(a, 1103515245) + 12345) & 0x7fffffff;
      R.push(a / 0x7fffffff);
    }
  }
  const r = (i) => R[i & 511],
    clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
    out = (t) => 1 - (1 - t) * (1 - t),
    out3 = (t) => 1 - (1 - t) ** 3,
    io = (t) => t * t * (3 - 2 * t),
    back = (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
    seg = (t, a, b) => clamp((t - a) / (b - a)),
    fade = (t, a = 0.6) => (t < a ? 1 : (1 - t) / (1 - a)),
    lerp = (a, b, t) => a + (b - a) * t;
  let c = null,
    sheet = null,
    list = [],
    seen = null,
    Q = 1; // Q = how many pieces an effect uses: 1 all, 0.6 fewer, 0.35 few. The effect itself never changes.
  const n = (k) => Math.max(1, Math.round(k * Q));
  // ---- drawing one painted piece: centre x,y, width w
  const tints = new Map();
  function tint(k, col) {
    const id = k + col;
    let t = tints.get(id);
    if (!t && sheet) {
      const f = A[k];
      t = document.createElement('canvas');
      t.width = f[2];
      t.height = f[3];
      const q = t.getContext('2d');
      q.drawImage(sheet, f[0], f[1], f[2], f[3], 0, 0, f[2], f[3]);
      q.globalCompositeOperation = 'source-in';
      q.fillStyle = col;
      q.fillRect(0, 0, f[2], f[3]);
      tints.set(id, t);
    }
    return t;
  }
  // Never more than three big flashes a second, whatever is played: when three Tricks have gone off within a second, the bright pieces of the next ones stay pale until it is over
  const BRIGHT = Object.fromEntries('fx-starburst fx-flare fx-glow fx-spotlight fx-floor-pool frost-burst splash-crown wave-crest snow-vortex fx-dust-ring fx-smoke-1 p-claw magnet-beam'.split(' ').map((k) => [k, 1]));
  let soft = 1,
    blasts = [];
  const gauge = (f) => {
    if (f.k !== 'trick' && f.k !== 'fall') return;
    blasts = blasts.filter((q) => f.t - q[0] < 1100 && q[0] <= f.t + 1);
    const n = f.lanes ? 2 : 1; // one that covers all three stages counts twice
    if (f.k === 'trick' && blasts.reduce((a, q) => a + (f.t - q[0] > 60 ? q[1] : 0), 0) >= 2) f.soft = 0.3;
    else {
      const q = blasts.find((q) => Math.abs(f.t - q[0]) <= 60); // Tricks of the same moment are one flash
      if (q) q[1] = Math.max(q[1], n);
      else blasts.push([f.t, n]);
    }
  };
  function S(k, x, y, w, al = 1, rot = 0, o) {
    const f = A[k];
    if (!f || !sheet || al <= 0.01 || w < 0.5) return;
    const h = o && o.h ? o.h : (w * f[3]) / f[2],
      t = o && o.col ? tint(k, o.col) : null,
      fx = o && o.flip ? -1 : 1;
    if (soft < 1 && BRIGHT[k]) al *= soft;
    c.globalAlpha = al > 1 ? 1 : al;
    const src = t || sheet,
      sx = t ? 0 : f[0],
      sy = t ? 0 : f[1];
    // lowest steps: all but the biggest pieces are painted once per size and direction and then only copied
    if (Q < 0.5 && w < 140 && h < 140 && root.FxHost.snap && root.FxHost.snap(k + (t ? o.col : ''), src, sx, sy, f[2], f[3], x, y, w, h, rot, fx)) return;
    if (rot || fx < 0) {
      c.save();
      c.translate(x, y);
      if (rot) c.rotate(rot);
      if (fx < 0) c.scale(-1, 1);
      c.drawImage(src, sx, sy, f[2], f[3], -w / 2, -h / 2, w, h);
      c.restore();
    } else c.drawImage(src, sx, sy, f[2], f[3], x - w / 2, y - h / 2, w, h);
  }
  // a glow is the only thing that adds light; phones on the lowest step leave it out
  function G(col, x, y, w, al, h) {
    if (Q < 0.5) return;
    c.globalCompositeOperation = 'lighter';
    S('fx-glow', x, y, w, al, 0, { col, h: h || w });
    c.globalCompositeOperation = 'source-over';
  }
  const L = (k, x, y, w, al, rot, o) => {
    c.globalCompositeOperation = 'lighter';
    S(k, x, y, w, al, rot, o);
    c.globalCompositeOperation = 'source-over';
  };
  // pieces thrown from one point: names, count, start, time 0..1, o: {v speed, a0..a1 angles, g fall, w size, spin, sd seed, sq flatten, from when they fade}
  function B(names, k, x, y, t, o) {
    const m = n(k),
      sd = o.sd || 0,
      a0 = o.a0 === undefined ? 0 : o.a0,
      a1 = o.a1 === undefined ? TAU : o.a1,
      e = o.drag ? out3(t) : out(t) * 0.55 + t * 0.45;
    for (let i = 0; i < m; i++) {
      const u = (i + r(sd + i) * 0.9) / m,
        a = a0 + (a1 - a0) * u,
        v = o.v * (0.45 + 0.75 * r(sd + i + 40)),
        px = x + Math.cos(a) * v * e + (o.sway ? Math.sin(t * 9 + i * 2) * o.sway * t : 0),
        py = y + Math.sin(a) * v * e * (o.sq || 1) + (o.g || 0) * t * t,
        w = o.w * (0.7 + 0.6 * r(sd + i + 90)) * (o.shrink ? 1 - o.shrink * t : 1),
        q = names[(i + sd) % names.length];
      S(q, px, py, w, fade(t, o.f === undefined ? 0.6 : o.f) * (o.al || 1), (o.spin || 0) * (r(sd + i + 7) - 0.5) * 2 * t + (o.rot === 'out' ? a + Math.PI / 2 : r(i + sd) * TAU * (o.any === 0 ? 0 : 1)));
    }
  }
  const DROPS = ['water-drop-1', 'water-drop-2'],
    CORN = ['popcorn-1', 'popcorn-2', 'popcorn-3'],
    SHARD = ['ice-shard-1', 'ice-shard-2', 'ice-shard-3'],
    CONF = ['confetti-a', 'confetti-b', 'confetti-c'],
    WOOD = ['crate-board-1', 'crate-board-2', 'crate-board-3'],
    SNOW = ['snow-chunk-1', 'snow-chunk-2'],
    STREAM = ['streamer-gold', 'streamer-blue', 'streamer-red'],
    NOTES = ['note-1', 'note-2'];
  const ring = (x, y, w, t, col, al = 1) => S('fx-ground-ring', x, y, w * (0.25 + 0.75 * out3(t)), al * (1 - t), 0, { col });
  const pop = (t, a = 0.16) => (t < a ? back(t / a) : 1);
  // ---- the 14 Tricks. f: x, y (the floor under the target), b (height of the target's body), l stage, s who played it, q targets [{x, y, h}], sd seed
  const T = {
    water_balloon: {
      d: 780,
      o(t, f) {
        const y = f.y - f.b;
        G('#4fd8ff', f.x, y, 120 * pop(t), 0.5 * (1 - t));
        S('splash-crown', f.x, y - 6 * t, 104 * pop(t, 0.2) * (1 + 0.12 * t), fade(t, 0.35));
        B(DROPS, 14, f.x, y, t, { v: 92, a0: -Math.PI * 0.95, a1: -Math.PI * 0.05, g: 150, w: 15, sd: f.sd, rot: 'out', f: 0.7 });
        B(['balloon-scraps'], 3, f.x, y, t, { v: 60, a0: -2.6, a1: -0.5, g: 110, w: 26, sd: f.sd + 3, spin: 4 });
        ring(f.x, f.y, 118, t, '#c9f6ff');
      },
      floor: ['puddle', 96, 1900],
    },
    big_splash: {
      d: 980,
      o(t, f) {
        const e = io(seg(t, 0, 0.42)),
          a = fade(t, 0.55),
          x = f.x + lerp(-26, 6, e),
          up = seg(t, 0, 0.2);
        G('#36c9ff', f.x, f.y - 40, 170, 0.45 * (1 - t));
        const w = 150 * (0.55 + 0.45 * back(up));
        S('wave-crest', x, f.y + 14 - (w * 0.5 * A['wave-crest'][3]) / A['wave-crest'][2], w, a * Math.min(1, up * 3), 0.1 * e);
        if (t > 0.26) S('splash-crown', f.x + 6, f.y - 34, 112 * pop(seg(t, 0.26, 0.6), 0.5), fade(t, 0.6));
        if (t > 0.16) B(DROPS, 22, f.x + 4, f.y - 56, seg(t, 0.16, 1), { v: 138, a0: -Math.PI, a1: 0, g: 210, w: 17, sd: f.sd, rot: 'out', f: 0.7 });
        ring(f.x, f.y + 4, 150, t, '#d8fbff');
      },
      floor: ['puddle', 124, 2600],
      shake: 5,
    },
    popcorn_blast: {
      d: 1050,
      o(t, f) {
        const k = seg(t, 0, 0.14),
          a = 1 - seg(t, 0.5, 0.7);
        if (t < 0.3) S('fx-starburst', f.x, f.y - 26, 104 * out(seg(t, 0, 0.12)), 0.75 * (1 - t / 0.3), 0.3, { col: '#ffe39a' });
        S('prop-popcorn-bucket', f.x, f.y - 20 - 10 * Math.sin(Math.PI * k), 48 * (0.8 + 0.2 * back(k)), a, 0.12 * Math.sin(t * 34) * (1 - seg(t, 0, 0.5)));
        const m = n(30);
        for (let i = 0; i < m; i++) {
          const d = 0.3 * r(i + f.sd),
            q = seg(t, d, Math.min(1, d + 0.7));
          if (q <= 0) continue;
          const vx = (r(i + 60) - 0.5) * 118,
            vy = 120 + 120 * r(i + 90),
            x = f.x + (r(i + 20) - 0.5) * 22 + vx * q,
            y0 = f.y - 44 - vy * 1.5 * q + vy * 1.62 * q * q,
            fl = f.y + 4 + 16 * (r(i + 30) - 0.5),
            y = q > 0.55 ? Math.min(y0, fl) : y0;
          S(CORN[i % 3], x, y, 15 + 8 * r(i + 5), fade(q, 0.75), (r(i) - 0.5) * 9 * Math.min(q, 0.86));
        }
      },
    },
    startle_horn: {
      d: 860,
      o(t, f) {
        const up = f.s ? 1 : -1,
          y0 = f.y - f.b - up * 74,
          sh = Math.sin(t * 60) * 0.07 * (1 - t),
          k = pop(t, 0.12);
        for (let i = 0; i < 4; i++) {
          const q = clamp(t * 1.55 - i * 0.16);
          if (q <= 0 || q >= 1) continue;
          c.globalAlpha = 0.85 * (1 - q);
          c.strokeStyle = i & 1 ? '#fff6d0' : '#ffc93c';
          c.lineWidth = 8 * (1 - q) + 2;
          c.beginPath();
          c.arc(f.x, y0, 26 + 112 * q, up < 0 ? -Math.PI * 0.8 : Math.PI * 0.2, up < 0 ? -Math.PI * 0.2 : Math.PI * 0.8);
          c.stroke();
        }
        S('prop-air-horn', f.x - 3, y0 - up * 6, 66 * k, fade(t, 0.55), up * (Math.PI / 2) + sh);
        for (const u of f.q || []) S('fx-starburst', u.x, u.y - u.h * 0.55, 46 * out(seg(t, 0.05, 0.25)), 0.8 * (1 - seg(t, 0.05, 0.5)), 0.4, { col: '#ffe27a' });
      },
      shake: 3,
    },
    spotlight_flick: {
      d: 760,
      u(t, f) {
        const k = Math.min(1, t * 9) * fade(t, 0.3);
        L('fx-floor-pool', f.x, f.y, 108, 0.9 * k, 0, { col: '#ffe9a0' });
      },
      o(t, f) {
        const k = Math.min(1, t * 9) * fade(t, 0.3),
          sway = (f.sd & 1 ? 1 : -1) * 0.1 * (1 - out3(seg(t, 0, 0.25)));
        c.save();
        c.translate(f.x, f.y + 8);
        c.rotate(sway);
        L('fx-spotlight', 0, -170, 104, 0.95 * k, 0, { col: '#fff0b8', h: 340 });
        c.restore();
        const e = seg(t, 0.04, 0.4);
        S('fx-flare', f.x, f.y - f.b, 92 * Math.sin(Math.PI * e), 1, 0.5 * e);
        B(['fx-sparkle-gold', 'spark-neon'], 9, f.x, f.y - f.b, seg(t, 0.04, 1), { v: 66, w: 15, sd: f.sd, g: 18, any: 0, shrink: 0.6 });
      },
    },
    shove: {
      d: 700,
      o(t, f) {
        const d = f.dir || 1,
          k = t < 0.2 ? out3(t / 0.2) : 1 - 0.28 * io(seg(t, 0.38, 0.8)),
          x = f.x - d * (118 - 84 * k),
          a = Math.min(1, t * 12) * fade(t, 0.62),
          y = f.y - f.b;
        S('fx-trail', x - d * 62, y, 120, 0.7 * a * (1 - seg(t, 0.2, 0.55)), 0, { flip: d < 0 });
        S('prop-spring', x - d * 46, y + 3, 54, a, 0, { h: 24 });
        S('prop-glove', x, y, 72 * (t > 0.16 && t < 0.3 ? 1.12 : 1), a, 0, { flip: d < 0 });
        if (t > 0.13) {
          const q = seg(t, 0.13, 0.5);
          S('fx-starburst', f.x - d * 8, y, 88 * out3(q), 0.95 * (1 - q), 0.2);
          B(['fx-sparkle-gold', 'dizzy-star'], 8, f.x, y, seg(t, 0.13, 1), { v: 84, a0: d > 0 ? -1.1 : Math.PI - 1.1, a1: d > 0 ? 1.1 : Math.PI + 1.1, w: 15, sd: f.sd, spin: 4 });
          S('fx-dust-2', f.x - d * 20, f.y - 10, 50 + 26 * q, 0.8 * (1 - seg(t, 0.13, 0.9)), 0, { flip: d > 0 });
        }
      },
      shake: 4,
    },
    snowball_toss: {
      d: 780,
      o(t, f) {
        const y = f.y - f.b;
        S('fx-smoke-1', f.x, y, 96 * pop(t, 0.2) * (1 + 0.2 * t), 0.75 * (1 - t), 0, { col: '#ffffff' });
        B(SNOW, 14, f.x, y, t, { v: 82, g: 105, w: 20, sd: f.sd, spin: 5 });
        B(['snowflake'], 7, f.x, y - 8, t, { v: 70, g: 30, w: 17, sd: f.sd + 11, spin: 3 });
        ring(f.x, f.y, 110, t, '#ffffff');
      },
      floor: ['frost-floor', 104, 2900],
    },
    freeze_pop: {
      d: 1000,
      o(t, f) {
        const e = seg(t, 0, 0.16),
          a = fade(t, 0.6),
          y = f.y - f.b;
        G('#8fe6ff', f.x, y, 170, 0.55 * (1 - t));
        const g = out3(seg(t, 0.08, 0.3));
        S('frost-burst', f.x, y, 156 * g, a, 0.35 * (1 - g));
        S('prop-ice-pop', f.x + 4, y - 26 - 84 * (1 - e * e), 58, a, 0.35 + 0.2 * (1 - e));
        if (t > 0.14) B(SHARD, 13, f.x, y, seg(t, 0.14, 1), { v: 112, g: 120, w: 21, sd: f.sd, spin: 5, f: 0.65 });
        ring(f.x, f.y, 140, t, '#d6f7ff');
      },
      floor: ['frost-floor', 128, 5200],
      shake: 4,
    },
    blizzard: {
      d: 1700,
      o(t0, f) {
        // the storm reaches every open stage: it comes in on the one where it was dropped and runs to the others
        for (const o of f.lanes || [f]) {
          const t = clamp(t0 * 1.1 - 0.035 * Math.abs(o.l - f.l)),
            a = Math.min(1, t * 7) * fade(t, 0.66),
            y = o.y - 34,
            sd = f.sd + o.l * 17;
          if (a <= 0 || t >= 1) continue;
          c.save();
          c.translate(o.x, y);
          c.scale(1, 0.72);
          S('snow-vortex', 0, 0, 176 * (0.6 + 0.4 * out3(seg(t, 0, 0.2))), 0.62 * a, -t * 7);
          c.restore();
          const m = n(17);
          for (let i = 0; i < m; i++) {
            const p = (r(i + sd) + t * (1.7 + 0.9 * r(i + 40))) % 1,
              q = Math.sin(p * Math.PI),
              x = o.x - 92 + r(i + 90) * 130 + p * 74,
              yy = y - 118 + p * 214;
            if (Math.abs(x - o.x) > 62) continue;
            if (i % 3) S('fx-streak', x, yy, 34, 0.75 * a * q, 1.24);
            else S('snowflake', x, yy, 12 + 9 * r(i), a * q, p * 6);
          }
          B(SHARD, 6, o.x, y, seg(t, 0.02, 0.5), { v: 96, g: 60, w: 16, sd, spin: 5 });
          ring(o.x, o.y, 150, seg(t, 0, 0.4), '#e6fbff');
        }
      },
      floor: ['frost-floor', 122, 3600],
      shake: 4,
    },
    encore_flowers: {
      d: 1250,
      u(t, f) {
        L('fx-floor-pool', f.x, f.y - 6, 124, 0.7 * Math.min(1, t * 6) * fade(t, 0.55), 0, { col: '#ff8fc4', h: 120 });
      },
      o(t, f) {
        const e = seg(t, 0, 0.2);
        S('prop-bouquet', f.x, f.y - 34 - 26 * out3(e), 60 * back(e), fade(t, 0.3), 0.1 * Math.sin(t * 16));
        const m = n(22);
        for (let i = 0; i < m; i++) {
          const p = clamp(t * 1.3 - r(i) * 0.3);
          if (p <= 0 || p >= 1) continue;
          const x = f.x + (r(i + f.sd) - 0.5) * 104 + Math.sin(p * 6 + i) * 9,
            y = f.y - 118 + p * 146;
          S(i % 4 ? 'petal-pink' : 'rose', x, y, i % 4 ? 13 : 24, Math.min(1, p * 8) * fade(p, 0.75), p * 4 * (r(i + 5) - 0.5) + i);
        }
        for (const u of f.q || []) B(['fx-sparkle-gold'], 4, u.x, u.y - u.h * 0.5, seg(t, 0.1, 0.8), { v: 40, a0: -2.6, a1: -0.5, w: 13, any: 0, sd: f.sd });
      },
    },
    amp_up: {
      d: 820,
      o(t, f) {
        const k = 1 + 0.12 * Math.max(0, Math.sin(t * 25)) * (1 - t);
        for (let i = 0; i < 3; i++) {
          const q = clamp(t * 1.5 - i * 0.22);
          if (q > 0 && q < 1) S('fx-ground-ring', f.x, f.y + 8 - 100 * q, 122 * (1 - q * 0.3), 1 - q, 0, { col: '#ffd257' });
        }
        S('prop-speaker', f.x - 32, f.y - 20, 34 * pop(t) * k, fade(t, 0.5), -0.08);
        S('prop-speaker', f.x + 32, f.y - 20, 34 * pop(t) * k, fade(t, 0.5), 0.08, { flip: true });
        B(NOTES, 6, f.x, f.y - 30, t, { v: 70, a0: -2.5, a1: -0.6, w: 18, any: 0, sd: f.sd, sway: 8 });
      },
    },
    stink_cloud: {
      d: 760,
      o(t, f) {
        for (let i = 0; i < n(8); i++) {
          const q = out3(clamp(t * 1.2 - 0.03 * i)),
            a = r(i + f.sd) * TAU;
          S('stink-puff-' + (1 + (i % 3)), f.x + Math.cos(a) * 44 * q, f.y - 34 + Math.sin(a) * 34 * q, 30 + 42 * q, 0.9 * (1 - t), (r(i) - 0.5) * 1.4 * t);
        }
      },
    },
    magnet_beam: {
      d: 820,
      o(t, f) {
        const x0 = f.from === undefined ? f.x + 110 : f.from,
          y0 = f.y0 === undefined ? f.y : f.y0,
          a = Math.min(1, t * 10) * fade(t, 0.55),
          y = f.y - f.b,
          far = Math.abs(x0 - f.x) > 20,
          d = x0 > f.x ? 1 : -1;
        if (far) {
          const len = Math.hypot(x0 - f.x, y0 - f.y),
            an = Math.atan2(y0 - f.y, x0 - f.x);
          c.save();
          c.translate((x0 + f.x) / 2, y + (y0 - f.y) / 2);
          c.rotate(an + Math.PI / 2 + (d < 0 ? 0 : Math.PI));
          S('magnet-beam', 0, 0, 74, 0.95 * a, 0, { h: len + 30, flip: ((t * 14) | 0) & 1 });
          c.restore();
        }
        for (let i = 0; i < 3; i++) {
          const q = (t * 2.6 + i / 3) % 1;
          S('fx-ring', far ? lerp(x0, f.x, q) : f.x, y, 26 + 40 * (1 - q), 0.8 * a * q, 0, { col: '#ff8fe0' });
        }
        S('prop-magnet', f.x - d * 34, y - 4, 58 * pop(t), a, d * (Math.PI / 2) + 0.06 * Math.sin(t * 50));
        S('fx-starburst', f.x, y, 74 * out3(seg(t, 0.12, 0.4)), 0.8 * (1 - seg(t, 0.12, 0.45)), 0, { col: '#ffb3ee' });
      },
    },
    grand_parade: {
      d: 1900,
      wide: true,
      o(t, f) {
        const m = n(60);
        for (let i = 0; i < m; i++) {
          const p = (t * 1.25 + r(i) * 0.35) % 1.25;
          if (p >= 1) continue;
          S(i % 6 ? CONF[i % 3] : STREAM[i % 3], r(i + f.sd) * 400 - 5 + Math.sin(p * 8 + i) * 12, f.top + p * f.h, i % 6 ? 11 : 30, Math.min(1, p * 9) * fade(t, 0.72), p * 7 * (r(i + 4) - 0.5) + i);
        }
        const k = 1 + 0.16 * Math.max(0, Math.sin(t * 30)) * (1 - t);
        S('prop-parade-drum', 195, f.mid, 92 * pop(t, 0.1) * k, fade(t, 0.35), 0.05 * Math.sin(t * 30));
        // one big burst on every open stage, a small one on everybody who is hit
        for (const o of f.lanes || f.hits || []) {
          const q = seg(t, 0.02 + 0.05 * o.l, 0.42 + 0.05 * o.l);
          if (q <= 0 || q >= 1) continue;
          S('fx-starburst', o.x, o.y - 30, 124 * out3(q), 0.85 * (1 - q), o.l, { col: ['#ffd257', '#ffb3c6', '#a8dcff'][o.l] });
          ring(o.x, o.y, 140, q, '#ffe9a0');
          B(CONF, 12, o.x, o.y - 30, q, { v: 104, g: 60, w: 13, sd: f.sd + o.l * 9, spin: 5 });
        }
        for (const h of f.q || []) {
          const q = seg(t, 0.02 + 0.05 * h.l, 0.24 + 0.05 * h.l);
          if (q > 0 && q < 1) S('fx-starburst', h.x, h.y - h.h * 0.5, 50 * out3(q), 0.9 * (1 - q), h.x);
        }
      },
      shake: 6,
    },
  };
  // with less motion a Trick is one still picture of its prop on every target, fading away
  const PROP = {
    water_balloon: 'prop-water-balloon',
    big_splash: 'wave-crest',
    popcorn_blast: 'prop-popcorn-bucket',
    startle_horn: 'prop-air-horn',
    spotlight_flick: 'fx-flare',
    shove: 'prop-glove',
    snowball_toss: 'prop-snowball',
    freeze_pop: 'prop-ice-pop',
    blizzard: 'snow-vortex',
    encore_flowers: 'prop-bouquet',
    amp_up: 'prop-speaker',
    stink_cloud: 'stink-puff-1',
    magnet_beam: 'prop-magnet',
    grand_parade: 'prop-parade-drum',
  };
  // ---- fighters: what each one throws (shot), its colour, and how it leaves the hand: 'spin' turns, 'fly' points forward, 'slash' cuts at the target, 'wave' is sound
  const HIT = {
    rocket_rabbit: ['p-rocket', '#ff9d3c', 'fly', 1.25],
    bruno_the_bear: ['p-claw', '#ffd257', 'slash', 1.25],
    beach_ball_crew: ['p-ball', '#ff7d9c', 'spin', 1.15],
    piano_llama: ['note-2', '#ffe37a', 'wob', 1.3],
    sir_slothington: ['fx-starburst', '#ffe9a0', 'slash', 1.5],
    balloon_vendor: ['p-balloon', '#ff6f8f', 'wob', 1.2],
    squeaky_mouse: ['p-cheese', '#ffd23f', 'spin', 1.05],
    pretzel_pigeons: ['p-pretzel', '#f0b05a', 'spin', 1.1],
    ferret_duo: ['ticket-stub-red', '#ff9aa5', 'spin', 0.9],
    confetti_kid: ['confetti-c', '#8be36b', 'conf', 1.1],
    mailman_sprint: ['p-letter', '#dcd4ff', 'spin', 1.1],
    drumline_ducks: ['p-stick', '#ffe0a0', 'spin', 1.1],
    cannonball_coyote: ['p-cannonball', '#ffb14d', 'fly', 1.15],
    strongman_otter: ['p-weight', '#ffd76a', 'spin', 1.25],
    drumroll_dog: ['p-stick', '#ff9aa5', 'spin', 1.2],
    hype_hamster: ['spark-neon', '#ffe37a', 'spin', 1.3],
    firefly_swarm: ['firefly-glow', '#fff59a', 'wob', 1.2],
    shadow_raccoon: ['sneak-wisp-1', '#c79bff', 'fly', 2],
    slippery_seal: ['p-bubble', '#8fe0ff', 'wob', 1.05],
    lifeguard_capybara: ['prop-life-ring', '#ff9a8a', 'spin', 1.2],
    bounce_house: ['p-ball', '#57c7ff', 'spin', 1.2],
    peacock_prince: ['p-feather', '#3fe0c5', 'fly', 1.4],
    snack_cart: ['popcorn-1', '#ffe9a8', 'spin', 1.1],
    bulldozer_beetle: ['crate-board-2', '#e8a860', 'spin', 1.5],
    snow_cone_yeti: ['prop-snowball', '#e6f8ff', 'spin', 1.15],
    disco_panda: ['fx-sparkle-gold', '#ff8fe0', 'disco', 1.3],
    phoenix_chick: ['ember', '#ff9d3c', 'fly', 1.2],
    ninja_lemur: ['p-shuriken', '#d9ccff', 'fast', 1.15],
    parade_float: ['streamer-gold', '#ffd257', 'spin', 1.6],
    rollercoaster_rex: ['p-claw', '#ff8a5c', 'slash', 1.45],
    fireworks_tower: ['p-rocket', '#7fd0ff', 'fly', 1.3],
    inferno_tortoise: ['flame-swirl', '#ff7a2f', 'wob', 0.85],
    marching_mammoth: ['fx-dust-2', '#ffe0b0', 'fly', 1.5],
    ghost_conductor: ['note-1', '#c9b0ff', 'wob', 1.25],
    carousel: ['applause-star-gold', '#ffe27a', 'spin', 1.1],
    hype_train: ['steam-puff', '#efe8ff', 'wob', 1.4],
    hype_dragon: ['flame-swirl', '#ff9d3c', 'fly', 1],
    kraken_tank: ['water-drop-1', '#5fe0e6', 'fly', 1.3],
    bouncer: ['p-ball', '#ffc93c', 'spin', 0.95],
    marcher: ['note-1', '#ffd257', 'wob', 1],
    phoenix_reborn: ['ember', '#ff9d3c', 'fly', 1.05],
  };
  const hitOf = (id) => HIT[id] || ['applause-star-gold', '#ffd257', 'spin', 1];
  const DISCO = ['#ff8fe0', '#7fd0ff', '#ffe27a', '#9dff9a'];
  function shot(f, t) {
    const [k, col, way, z0] = hitOf(f.id),
      z = f.z * z0 * 2.1,
      an = Math.atan2(f.b[1] - f.a[1], f.b[0] - f.a[0]);
    if (way === 'slash') return;
    const e = way === 'fast' ? t : 0.35 * t + 0.65 * t * t,
      x = lerp(f.a[0], f.b[0], e) + (way === 'wob' ? Math.sin(t * 9 + f.i) * 4 : 0),
      y = lerp(f.a[1], f.b[1], e) - Math.sin(t * Math.PI) * (way === 'fly' || way === 'fast' ? 3 : 14);
    if (Q > 0.5 && way !== 'conf') S('fx-trail', x - Math.cos(an) * z * 0.9, y - Math.sin(an) * z * 0.9, z * 2, 0.5, an, { col, h: z * 0.75 });
    if (way === 'conf') for (let i = 0; i < 4; i++) S(CONF[(i + f.i) % 3], x + Math.cos(t * 9 + i * 1.6) * z * 0.5, y + Math.sin(t * 9 + i * 1.6) * z * 0.5, z * 0.7, 1, t * 8 + i);
    else if (way === 'disco') S(k, x, y, z, 1, t * 6, { col: DISCO[f.i & 3] });
    else S(k, x, y, z, 1, way === 'spin' ? t * 9 * (f.s ? 1 : -1) + f.i : way === 'fly' || way === 'fast' ? an + (k === 'p-shuriken' ? t * 20 : k === 'ember' || k === 'p-feather' || k === 'flame-swirl' || k === 'water-drop-1' ? Math.PI / 2 : 0) : Math.sin(t * 12 + f.i) * 0.3);
  }
  // the moment a hit arrives. m = how strong it was, 0 to 1
  function impact(f, t) {
    const [k, col, way] = hitOf(f.id),
      z = f.z * (1 + 0.7 * f.m),
      al = 1 - t;
    if (way === 'slash') {
      const g = out3(clamp(t * 2.2));
      if (k === 'p-claw') S(k, f.x, f.y - 6 + 12 * g, z * 4.2 * (0.75 + 0.25 * g), al, f.s ? Math.PI + 0.25 : 0.25, f.id === 'rollercoaster_rex' ? { col } : null);
      else S(k, f.x, f.y, z * 5 * g, al, f.i, { col });
    } else {
      S('fx-starburst', f.x, f.y, z * 4 * (0.5 + 0.5 * out3(t)), al, f.i * 1.3, { col });
      if (t < 0.5) S('fx-starburst', f.x, f.y, z * 2.6 * (0.6 + 0.4 * out3(t)), 1 - t * 2, f.i * 1.3 + 0.4, { col: '#ffffff' });
    }
    if (f.m > 0.35 || Q > 0.8) {
      const P = { 'p-ball': 'bubble', 'p-balloon': 'balloon-scraps', 'prop-snowball': 'snow-chunk-1', 'p-cannonball': 'fx-smoke-2', 'water-drop-1': 'water-drop-2', 'confetti-c': 'confetti-a', 'crate-board-2': 'crate-board-1', 'popcorn-1': 'popcorn-2', 'p-bubble': 'water-drop-2', 'flame-swirl': 'ember', 'p-rocket': 'ember', ember: 'ember' }[k] || 'fx-sparkle-gold';
      B([P], 3 + 5 * f.m, f.x, f.y, t, { v: 26 + 34 * f.m, w: 8 + 5 * f.m, sd: f.i * 5, g: 26, spin: 4, shrink: 0.4 });
    }
  }
  // ---- a ride: chips when it is hit, smoke and fire when it is nearly gone, and its end
  const shardsOf = {};
  function shards(p, l) {
    // the ride's own picture, cut once into sixteen pointed pieces
    if (shardsOf[l]) return shardsOf[l];
    const w = 96,
      z = 2,
      h = Math.round((w * p.height) / p.width),
      cx0 = w * (0.45 + 0.1 * r(l)),
      cy0 = h * 0.5,
      N = 8,
      list = [];
    const edge = (a) => {
      const dx = Math.cos(a),
        dy = Math.sin(a),
        k = Math.min(dx > 0 ? (w - cx0) / dx : dx < 0 ? -cx0 / dx : 1e9, dy > 0 ? (h - cy0) / dy : dy < 0 ? -cy0 / dy : 1e9);
      return [cx0 + dx * k, cy0 + dy * k];
    };
    for (let i = 0; i < N; i++) {
      const a = ((i + 0.6 * r(i + l * 8)) / N) * TAU,
        b = ((i + 1 + 0.6 * r(((i + 1) % N) + l * 8)) / N) * TAU,
        m = 0.42 + 0.2 * r(i + 30),
        m2 = 0.42 + 0.2 * r(((i + 1) % N) + 30),
        ea = edge(a),
        eb = edge(b),
        ia = [lerp(cx0, ea[0], m), lerp(cy0, ea[1], m)],
        ib = [lerp(cx0, eb[0], m2), lerp(cy0, eb[1], m2)];
      const mid = [];
      for (const [qx, qy] of [[0, 0], [w, 0], [w, h], [0, h]]) {
        let an = Math.atan2(qy - cy0, qx - cx0);
        while (an < a) an += TAU;
        if (an < b) mid.push([an, qx, qy]);
      }
      mid.sort((x, y) => x[0] - y[0]);
      for (const poly of [[[cx0, cy0], ia, ib], [ia, ea, ...mid.map((q) => [q[1], q[2]]), eb, ib]]) {
        const xs = poly.map((q) => q[0]),
          ys = poly.map((q) => q[1]),
          x0 = Math.floor(Math.min(...xs)),
          y0 = Math.floor(Math.min(...ys)),
          cw = Math.ceil(Math.max(...xs)) - x0,
          ch = Math.ceil(Math.max(...ys)) - y0;
        if (cw < 2 || ch < 2) continue;
        const k = document.createElement('canvas');
        k.width = cw * z;
        k.height = ch * z;
        const q = k.getContext('2d');
        q.scale(z, z);
        q.translate(-x0, -y0);
        q.beginPath();
        poly.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y)));
        q.closePath();
        q.clip();
        q.drawImage(p, 0, 0, w, h);
        list.push({ k, x: (x0 + cw / 2) / w, y: (y0 + ch / 2) / h, w: cw / w, h: ch / h });
      }
    }
    return (shardsOf[l] = list);
  }
  function fall(f, t, ms) {
    const p = root.FxHost.ride(f.l);
    if (!p) return;
    const h = 68,
      w = (p.width / p.height) * h,
      x = f.x,
      y = f.y, // foot of the ride
      win = f.good,
      col = win ? '#ffd257' : '#ff7a6b';
    // the first tenth of a second it stands still, swollen and hot; then everything goes at once
    if (ms < 110) {
      const k = 1 + 0.12 * (ms / 110);
      c.globalAlpha = 1;
      c.drawImage(p, x - (w * k) / 2, y - h * k + 4 * (k - 1), w * k, h * k);
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = 0.55 * (ms / 110);
      c.drawImage(p, x - (w * k) / 2, y - h * k, w * k, h * k);
      c.globalCompositeOperation = 'source-over';
      return;
    }
    const m = ms - 110,
      u = clamp(m / 1500),
      b = clamp(m / 420);
    G(col, x, y - 34, 250 * (0.5 + 0.5 * out3(b)), 0.75 * (1 - b));
    S('fx-starburst', x, y - 34, 190 * out3(clamp(m / 200)), 1 - seg(m, 60, 330), 0.2 + 0.4 * b, { col: '#fff3cf' });
    ring(x, y + 2, 210, b, '#fff1c4');
    S('fx-dust-ring', x, y + 2, 70 + 130 * out3(clamp(m / 700)), 0.95 * (1 - seg(m, 200, 800)));
    const up = f.s ? 0.55 : 1; // the upper rides stand near the edge of the board: less height, more width
    const pc = shards(p, f.l);
    const ts = m / 1000;
    for (let i = 0; i < pc.length; i++) {
      const q = pc[i],
        dx = q.x - 0.5,
        dy = q.y - 0.55,
        vx = dx * 250 + (r(i + 11) - 0.5) * 90,
        vy = (dy * 150 - 150 - 120 * r(i + 21)) * up,
        a = fade(clamp(m / 1150), 0.7);
      if (a <= 0) continue;
      let px = x + dx * w + vx * ts,
        py = y - h + q.y * h + vy * ts + 430 * ts * ts;
      const g = y + 10 + 16 * r(i + 5);
      if (py > g) py = g - Math.abs(Math.sin((py - g) / 26)) * 9 * (1 - u);
      c.save();
      c.globalAlpha = a;
      c.translate(px, py);
      c.rotate((r(i + 31) - 0.5) * 13 * Math.min(ts, 0.75));
      c.drawImage(q.k, (-q.w * w) / 2, (-q.h * h) / 2, q.w * w, q.h * h);
      c.restore();
    }
    const v = clamp(m / 1100);
    if (v < 1) {
      B(WOOD, 10, x, y - 30, v, { v: 150, a0: -Math.PI, a1: 0, g: 240, w: 26, sd: f.l * 13 + 3, spin: 7, sq: up, f: 0.75 });
      B(win ? CONF : ['fx-smoke-2', 'ember'], win ? 26 : 12, x, y - 34, v, { v: win ? 190 : 120, a0: win && !f.s ? -Math.PI : 0, a1: win && !f.s ? 0 : TAU, g: win ? 120 : 40, w: win ? 14 : 22, sd: f.l * 7, spin: 6, sq: up, sway: 5, f: 0.7 });
      B(['fx-smoke-1', 'fx-dust-1', 'fx-dust-2'], 7, x, y - 14, v, { v: 84, a0: -Math.PI, a1: 0, w: 56, sd: f.l + 40, any: 0, spin: 0.6, al: 0.8, f: 0.2 });
      B(['fx-sparkle-gold'], 12, x, y - 34, v, { v: 150, w: 17, sd: f.l * 5 + 60, any: 0, g: 50, shrink: 0.5, sq: up });
    }
  }
  // ---- special moments of the fighters' own abilities, from the fighter to the target. f.a → f.b, or f.q targets
  const ACT = {
    // Lands and hits the one in front, or the ride
    rocket_rabbit: (t, f) => bolt(t, f, 'p-rocket', 30, '#ff9d3c', ['ember']),
    squeaky_mouse: (t, f) => bolt(t, f, 'p-cheese', 34, '#ffd23f', ['fx-sparkle-gold']),
    mailman_sprint: (t, f) => {
      for (let i = 0; i < 3; i++) bolt(clamp(t * 1.25 - i * 0.09), { ...f, b: [f.b[0] + (i - 1) * 12, f.b[1] + (i - 1) * 7], quiet: i !== 1 }, 'p-letter', 30, '#dcd4ff', ['p-letter']);
    },
    ninja_lemur: (t, f) => {
      const g = out3(clamp(t * 3));
      S('fx-streak', lerp(f.a[0], f.b[0], 0.5), lerp(f.a[1], f.b[1], 0.5), Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]) + 30, 0.9 * (1 - t), Math.atan2(f.b[1] - f.a[1], f.b[0] - f.a[0]), { h: 26 });
      for (const k of [-1, 1]) S('fx-streak', f.b[0], f.b[1], 120 * g, 1 - t, k * 0.8, { col: '#e6dcff', h: 18 });
      B(['p-shuriken'], 3, f.b[0], f.b[1], t, { v: 60, w: 18, spin: 9, sd: 4 });
    },
    cannonball_coyote: (t, f) => {
      bolt(clamp(t * 1.1), f, 'p-cannonball', 40, '#ffb14d', ['fx-smoke-2', 'ember']);
    },
    confetti_kid: (t, f) => {
      S('confetti-cannon', f.a[0], f.a[1] + 12, 52 * pop(t), fade(t, 0.5), f.s ? 2.2 : -0.5);
      const to = f.q && f.q.length ? f.q : [{ x: f.b[0], y: f.b[1], h: 0 }];
      for (let i = 0; i < n(24); i++) {
        const q = clamp(t * 1.6 - r(i) * 0.25),
          o = to[i % to.length];
        if (q <= 0 || q >= 1) continue;
        S(CONF[i % 3], lerp(f.a[0], o.x, q) + (r(i + 9) - 0.5) * 50 * q, lerp(f.a[1], o.y - o.h * 0.5, q) + (r(i + 19) - 0.5) * 36 * q - 26 * Math.sin(Math.PI * q), 14, fade(q, 0.7), q * 9 + i);
      }
    },
    // the shell glows and a ring of fire runs out to everybody it burns
    inferno_tortoise: (t, f) => {
      const e = out3(clamp(t * 1.5));
      G('#ff7a2f', f.a[0], f.a[1], 150, 0.6 * (1 - t));
      S('fx-ground-ring', f.a[0], f.a[1] + 26, 190 * e, 1 - t, 0, { col: '#ff8a3c' });
      S('fx-ground-ring', f.a[0], f.a[1] + 26, 130 * e, 0.8 * (1 - t), 0, { col: '#ffd257' });
      for (let i = 0; i < 4; i++) S('flame-swirl', f.a[0] + (i - 1.5) * 24, f.a[1] - 8 - 26 * e, 20, fade(t, 0.3), (i - 1.5) * 0.22);
      const q = seg(t, 0.12, 1);
      if (q > 0) for (const [i, u] of (f.q || []).entries()) if (i < 5) S('flame-swirl', u.x, u.y - u.h * 0.35 - 8 * q, u.h * 0.42 * pop(q, 0.25), fade(q, 0.45), 0.14 * Math.sin(t * 22 + i));
    },
    // sneaks around the one in front and jumps out behind it
    shadow_raccoon: (t, f) => {
      const q = io(clamp(t / 0.3)),
        up = f.s ? 1 : -1;
      if (t < 0.42) S('sneak-wisp-1', lerp(f.a[0], f.b[0], q) + 34 * Math.sin(Math.PI * q), lerp(f.a[1], f.b[1] + up * 20, q), 84, 0.95 * (1 - seg(t, 0.26, 0.42)), Math.atan2(f.b[1] - f.a[1], f.b[0] - f.a[0]) * 0.5, { flip: f.b[0] < f.a[0] });
      if (t > 0.24) {
        const e = seg(t, 0.24, 1);
        S('fx-smoke-2', f.b[0], f.b[1] + up * 14, 58 + 40 * out3(e), 0.85 * (1 - e), 0, { col: '#8a63d8' });
        for (const k of [-1, 1]) S('p-claw', f.b[0] + k * 24 * pop(e, 0.2), f.b[1] - 8, 26, fade(e, 0.35), k * 0.35, { flip: k < 0 });
      }
    },
    hype_dragon: (t, f) => {
      const m = n(12);
      for (let i = 0; i < m; i++) {
        const q = clamp(t * 1.7 - (i / m) * 0.5);
        if (q <= 0 || q >= 1) continue;
        const wx = ((i % 3) - 1) * 46 * q;
        S('flame-swirl', f.a[0] + wx, lerp(f.a[1], f.b[1] - (f.s ? -24 : 24), q), 22 + 30 * q, fade(q, 0.55), (f.s ? Math.PI : 0) + (r(i) - 0.5) * 0.8);
      }
      G('#ff7a2f', f.a[0], (f.a[1] + f.b[1]) / 2, 170, 0.55 * (1 - t));
    },
    fireworks_tower: (t, f) => {
      for (let i = 0; i < 3; i++) {
        const q = clamp(t * 1.5 - i * 0.2),
          x = f.x0 + (i - 1) * 34,
          y = f.b[1] - 6 - 18 * (i & 1),
          col = ['#ffd257', '#7fd0ff', '#ff8fc4'][i];
        if (q <= 0 || q >= 1) continue;
        S('fx-ring', x, y, 76 * out3(q), 0.8 * (1 - q), 0, { col });
        for (let k = 0; k < n(9); k++) {
          const a = (k / 9) * TAU + i;
          S('spark-neon', x + Math.cos(a) * 44 * out3(q), y + Math.sin(a) * 38 * out3(q) + 18 * q * q, 17 * (1 - q * 0.5), 1 - q, 0, { col });
        }
        G(col, x, y, 80, 0.7 * (1 - q));
      }
    },
    peacock_prince: (t, f) => {
      const u = f.s ? 1 : -1;
      for (let i = 0; i < 9; i++) {
        const a = (f.s ? Math.PI / 2 : -Math.PI / 2) + (i - 4) * 0.24,
          e = out3(clamp(t * 2.4));
        S('p-feather', f.a[0] + Math.cos(a) * 70 * e, f.a[1] + Math.sin(a) * 70 * e, 17, fade(t, 0.45), a + Math.PI / 2 - 0.6);
      }
      for (let i = 0; i < 2; i++) {
        const q = clamp(t * 1.5 - i * 0.2);
        if (q > 0 && q < 1) S('fx-ring', f.a[0], f.a[1] + u * 40 * q, 60 + 110 * q, 0.8 * (1 - q), 0, { col: '#7ff0dc' });
      }
    },
    bulldozer_beetle: (t, f) => {
      const g = out3(clamp(t * 2));
      S('crack-floor', f.b[0], f.b[1] + 26, 120 * g, fade(t, 0.6));
      B(['fx-dust-1', 'fx-dust-2'], 5, f.b[0], f.b[1] + 18, t, { v: 60, a0: -2.8, a1: -0.3, w: 44, any: 0, f: 0.2 });
      B(WOOD, 5, f.b[0], f.b[1] + 10, t, { v: 90, a0: -2.8, a1: -0.3, g: 160, w: 20, spin: 6 });
    },
    snow_cone_yeti: (t, f) => {
      S('frost-burst', f.b[0], f.b[1], 116 * out3(clamp(t * 3)), fade(t, 0.4), 0.2);
      B(SNOW, 8, f.b[0], f.b[1], t, { v: 74, g: 90, w: 18, spin: 5 });
    },
    slippery_seal: (t, f) => {
      const q = out(clamp(t * 1.6));
      for (let i = 0; i < 5; i++) S('p-bubble', lerp(f.a[0], f.b[0], q) + (r(i) - 0.5) * 60, lerp(f.a[1], f.b[1], q) + (r(i + 5) - 0.5) * 36, 12 + 12 * r(i + 9), fade(t, 0.4));
      S('splash-crown', f.b[0], f.b[1] + 6, 78 * pop(clamp(t * 1.4), 0.25), fade(t, 0.35));
    },
    lifeguard_capybara: (t, f) => {
      S('prop-life-ring', f.a[0], f.a[1], 40 + 70 * out3(t), 0.9 * (1 - t), t * 3);
      for (const u of f.q || []) S('fx-ground-ring', u.x, u.y, 76 * out3(t), 1 - t, 0, { col: '#7dffb0' });
    },
    ghost_conductor: (t, f) => {
      S('sneak-wisp-2', f.a[0], f.a[1], 110, 0.9 * (1 - t), 0.1);
      B(NOTES, 9, f.a[0], f.a[1], t, { v: 100, a0: -2.8, a1: -0.3, w: 20, any: 0, sway: 10 });
      // the last note freezes everybody who is there
      for (const u of f.q || []) {
        const q = clamp(t * 1.8);
        S('note-1', lerp(f.a[0], u.x, q), lerp(f.a[1], u.y - u.h * 0.6, q) - 20 * Math.sin(Math.PI * q), 20, fade(t, 0.5), 0, { col: '#bfeaff' });
        S('fx-ground-ring', u.x, u.y, 76 * out3(t), 1 - t, 0, { col: '#bfeaff' });
      }
    },
    snack_cart: (t, f) => {
      B(CORN, 12, f.a[0], f.a[1] - 14, t, { v: 92, a0: -2.7, a1: -0.4, g: 130, w: 17, spin: 5 });
    },
    carousel: (t, f) => {
      for (let i = 0; i < n(10); i++) {
        const a = (i / 10) * TAU + t * 5;
        S('applause-star-gold', f.a[0] + Math.cos(a) * 52 * out(t), f.a[1] + 10 + Math.sin(a) * 18 * out(t), 15, 1 - t, 0);
      }
    },
    hype_train: (t, f) => {
      for (let i = 0; i < n(8); i++) {
        const q = clamp(t * 1.5 - i * 0.05);
        if (q > 0 && q < 1) S(i & 1 ? 'fx-smoke-1' : 'fx-smoke-2', lerp(f.a[0], f.b[0], q) + (r(i) - 0.5) * 34, lerp(f.a[1], f.b[1], q), 24 + 34 * q, 0.85 * (1 - q), 0, { col: '#ffffff' });
      }
      bolt(clamp(t * 1.2), { ...f }, 'fx-starburst', 34, '#ffe9a0', ['fx-sparkle-gold']);
    },
    kraken_tank: (t, f) => {
      const g = t < 0.25 ? back(t / 0.25) : 1,
        to = f.q && f.q.length ? f.q : [{ x: f.b[0], y: f.b[1] + 20, h: 40 }];
      // an arm comes up beside everybody it scares, three at the most
      for (let i = 0; i < Math.min(3, to.length); i++) {
        const u = to[i],
          h = (i ? 84 : 118) * g;
        S('kraken-arm', u.x + (i & 1 ? -8 : 6), u.y + 10 - h / 2, i ? 48 : 66, fade(t, 0.65), 0.12 * Math.sin(t * 14 + i), { h, flip: i & 1 });
        B(DROPS, i ? 4 : 8, u.x, u.y - 6, t, { v: 90, a0: -2.8, a1: -0.3, g: 140, w: 14, rot: 'out', sd: i * 5 });
      }
    },
    bounce_house: (t, f) => {
      S('prop-spring', f.a[0], f.a[1] + 22, 70 * pop(t), 1 - t, 0, { h: 26 });
      B(['p-ball'], 3, f.a[0], f.a[1], t, { v: 80, a0: -2.4, a1: -0.7, g: 90, w: 17, spin: 5 });
    },
    parade_float: (t, f) => {
      B([...STREAM, ...CONF], 12, f.a[0], f.a[1], t, { v: 90, a0: -2.8, a1: -0.3, g: 80, w: 20, spin: 4, sway: 6 });
    },
    phoenix_chick: (t, f) => {
      const e = out(t);
      for (let i = 0; i < 3; i++) S('flame-swirl', f.a[0] + (i - 1) * 24, f.a[1] - 34 * e, 38, fade(t, 0.4), (i - 1) * 0.25);
      B(['ember'], 10, f.a[0], f.a[1], t, { v: 100, a0: -2.8, a1: -0.3, w: 15, rot: 'out' });
      G('#ff9d3c', f.a[0], f.a[1], 130, 0.6 * (1 - t));
    },
  };
  function bolt(t, f, k, w, col, bits) {
    if (t <= 0) return;
    const e = clamp(t / 0.22),
      an = Math.atan2(f.b[1] - f.a[1], f.b[0] - f.a[0]);
    if (e < 1) {
      const q = e * e,
        x = lerp(f.a[0], f.b[0], q),
        y = lerp(f.a[1], f.b[1], q);
      S('fx-trail', x - Math.cos(an) * w, y - Math.sin(an) * w, w * 2.6, 0.8, an, { col, h: w * 0.8 });
      S(k, x, y, w, 1, k === 'p-rocket' ? an : an * 0.2 + e * 5);
    } else {
      const q = seg(t, 0.22, 1);
      if (!f.quiet) {
        G(col, f.b[0], f.b[1], 110, 0.6 * (1 - q));
        S('fx-starburst', f.b[0], f.b[1], 92 * out3(clamp(q * 2)), 1 - q, 0.3, { col: q < 0.2 ? '#ffffff' : col });
      }
      B(bits, 7, f.b[0], f.b[1], q, { v: 74, g: 70, w: 15, sd: 5, spin: 6 });
    }
  }
  const LEN = Object.fromEntries(Object.entries(T).map(([k, v]) => [k, v.d]));
  // ---- the kinds of entries in the list
  const K = {
    trick(t, f) {
      if (root.FxHost.still) {
        for (const u of f.hits && f.hits.length ? f.hits : [{ x: f.x, y: f.y }]) S(PROP[f.id] || 'fx-starburst', u.x, u.y - (f.b || 30), 62, fade(t, 0.5));
        return;
      }
      T[f.id] && T[f.id].o(t, f);
    },
    prop(t, f) {
      // the Trick on its way from the hand
      const k = PROP[f.id],
        e = t * t,
        x = lerp(f.a[0], f.b[0], e),
        y = lerp(f.a[1], f.b[1], e),
        an = Math.atan2(f.b[1] - f.a[1], f.b[0] - f.a[0]);
      S('fx-trail', x - Math.cos(an) * 34, y - Math.sin(an) * 34, 96, 0.6, an, { h: 30, col: f.s ? '#ffb1b8' : '#bfe0ff' });
      S(k === 'fx-flare' || k === 'snow-vortex' || k === 'wave-crest' ? 'fx-sparkle-gold' : k, x, y, 30 + 16 * t, 1, t * 5);
    },
    shot: (t, f) => shot(f, t),
    imp: (t, f) => impact(f, t),
    act(t, f) {
      ACT[f.id] && ACT[f.id](t, f);
    },
    fall: (t, f, ms) => fall(f, t, ms),
    chips(t, f) {
      // splinters of a ride that is hit
      B(f.big ? WOOD : ['crate-board-1', 'crate-board-2'], f.cnt || 3, f.x, f.y, t, { v: f.big ? 96 : 52, a0: -Math.PI, a1: 0, g: 130, w: f.big ? 22 : 13, sd: f.sd, spin: 7, f: 0.65, sq: f.up });
      if (f.big) S('fx-dust-ring', f.x, f.fy, 60 + 70 * out3(t), 0.9 * (1 - t));
    },
    land(t, f) {
      const e = out3(t),
        w = [48, 66, 104][f.w];
      if (f.w > 1) S('fx-dust-ring', f.x, f.y, 44 + w * e, 0.95 * (1 - t));
      else for (const d of [-1, 1]) S('fx-dust-2', f.x + d * (10 + w * 0.42 * e), f.y - 7, 16 + w * 0.32 * e, 0.8 * (1 - t), 0, { flip: d < 0 });
      ring(f.x, f.y, w * 1.35, t, f.s ? '#ff9aa5' : '#a8d0ff');
    },
    // a touch of the card's own at the landing
    sign(t, f) {
      const [k, col] = hitOf(f.id);
      B([k], f.w > 1 ? 8 : 5, f.x, f.y - 12, t, { v: 46 + 20 * f.w, a0: -Math.PI * 0.95, a1: -Math.PI * 0.05, g: 62, w: k === 'flame-swirl' ? 16 : 14 + 3 * f.w, sd: f.sd, spin: 4, any: k.startsWith('note') ? 0 : 1, sway: 3 });
      void col;
    },
    ko(t, f) {
      // knocked out: spins up and away from whoever did it, then only stars and dust are left
      const e = out(t),
        d = f.s ? -1 : 1,
        y = f.y + d * 34 * e - Math.sin(Math.min(1, t * 1.15) * Math.PI) * 46,
        x = f.x + f.vx * e,
        a = fade(t, 0.55);
      c.save();
      c.translate(x, y - f.h * 0.45);
      c.rotate(f.vx * 0.045 * e * (f.big ? 0.5 : 1.3));
      c.translate(0, f.h * 0.45);
      const z = 1 - 0.18 * t;
      c.scale(z, z);
      root.FxHost.sprite(f.key, 'ko', Math.min(3, (t * 5) | 0), 0, 0, f.h, a);
      c.restore();
      if (t < 0.5) S('fx-starburst', f.x, f.y - f.h * 0.45, (f.big ? 118 : 78) * out3(t * 2), 0.95 * (1 - t * 2), 0.5, { col: '#ffe9b0' });
      B(['dizzy-star', 'fx-sparkle-gold'], f.big ? 9 : 6, f.x, f.y - f.h * 0.5, t, { v: f.big ? 92 : 64, w: 15, g: 46, sd: f.sd, spin: 4 });
      S('fx-dust-1', f.x, f.y - 12, 34 + 40 * e, 0.7 * (1 - t), 0);
    },
    leave(t, f, ms) {
      // the stage closes: the winners hop, the others tumble, until the curtain hides them
      const hop = f.good ? -Math.abs(Math.sin(ms / 150)) * 13 : 0,
        fl = f.good ? 0 : 16 * out(clamp(ms / 300));
      c.save();
      c.translate(f.x + (f.good ? 0 : f.vx * 0.3 * out(clamp(ms / 400))), f.y + hop - (f.good ? 0 : Math.sin(clamp(ms / 420) * Math.PI) * 26) + fl);
      if (!f.good) c.rotate(f.vx * 0.02 * out(clamp(ms / 420)));
      root.FxHost.sprite(f.key, f.good ? 'hit' : 'ko', f.good ? ((ms / 90) | 0) % 6 : Math.min(3, (ms / 110) | 0), 0, 0, f.h, 1);
      c.restore();
    },
    burst(t, f) {
      B(f.names, f.n, f.x, f.y, t, f.o);
    },
    plus(t, f) {
      for (let i = 0; i < 3; i++) {
        const q = clamp(t * 1.3 - i * 0.14);
        if (q <= 0 || q >= 1) continue;
        const x = f.x + (i - 1) * 15,
          y = f.y - 34 * q,
          z = 6 - i % 2;
        c.globalAlpha = 1 - q;
        c.fillStyle = '#6dff9c';
        c.fillRect(x - z, y - 2, z * 2, 4);
        c.fillRect(x - 2, y - z, 4, z * 2);
      }
      G('#5dff9a', f.x, f.y + 10, 84, 0.4 * (1 - t));
    },
    grow(t, f) {
      for (let i = 0; i < 2; i++) S('fx-ground-ring', f.x, f.y - 60 * clamp(t * 1.2 - i * 0.2), 58 * (1 - 0.3 * t), 1 - t, 0, { col: '#ffb648' });
    },
    trail(t, f) {
      S('fx-trail', lerp(f.x, f.x1, 0.5), f.y, Math.abs(f.x1 - f.x) + 20, 0.75 * (1 - t), f.x1 > f.x ? 0 : Math.PI, { h: 40 });
      S('fx-dust-2', f.x, f.fy - 8, 44, 0.8 * (1 - t), 0, { flip: f.x1 > f.x });
    },
    ice(t, f) {
      B(SHARD, 10, f.x, f.y - f.h * 0.45, t, { v: 76, g: 110, w: 17, sd: f.sd, spin: 6 });
      ring(f.x, f.y, 84, t, '#d6f7ff');
    },
    shield(t, f) {
      B(['shield-shard-1', 'shield-shard-2'], 9, f.x, f.y - f.h * 0.5, t, { v: 82, g: 80, w: 18, sd: f.sd, spin: 6 });
      S('fx-ring', f.x, f.y - f.h * 0.45, f.h * (0.9 + 0.5 * out3(t)), 0.8 * (1 - t), 0, { col: '#ffe9a0' });
    },
    orb(t, f) {
      // Energy on its way back to the bar
      const m = Math.min(f.cnt, 6);
      for (let i = 0; i < m; i++) {
        const q = io(clamp(t * 1.4 - i * 0.07));
        if (q <= 0 || q >= 1) continue;
        const x = lerp(f.x, f.b[0], q) + Math.sin(q * Math.PI) * (i - m / 2) * 16,
          y = lerp(f.y, f.b[1], q);
        G('#b46bff', x, y, 38, 0.9);
        S('spark-neon', x, y, 20, 1, 0, { col: '#ecd6ff' });
      }
    },
    decal(t, f) {
      S(f.name, f.x, f.y, Math.min(f.w, 108) * (0.7 + 0.3 * out3(clamp(t * 9))), f.al * Math.min(1, t * 14) * fade(t, 0.55));
    },
  };
  const FLOOR = { decal: 1, land: 1 },
    CALM = { trick: 1, plus: 1, decal: 1, leave: 1 }; // what stays when the player asked for less motion
  function add(f) {
    if (root.FxHost.still && !CALM[f.k]) return;
    if (list.length > 170) list.shift();
    f.t = f.t === undefined ? root.FxHost.now() : f.t;
    gauge(f);
    list.push(f);
    follow(f);
    return f;
  }
  // fighters run on while an effect lasts: whatever belongs to a fighter goes with it
  const go = (o) => {
    const r = o.u && root.FxHost.at && root.FxHost.at(o.u);
    if (!r) return;
    if (o.ox === undefined) (o.ox = o.x - r.x), (o.oy = o.y - r.y);
    o.x = r.x + o.ox;
    o.y = r.y + o.oy;
  };
  function follow(f) {
    if (f.k === 'burst' || f.k === 'plus' || f.k === 'grow') return go(f);
    if (f.k !== 'act' && f.k !== 'trick') return;
    if (f.q) for (const o of f.q) go(o);
    if (f.k !== 'act') return;
    const b = f.aim && f.q[0],
      r = f.src && root.FxHost.at && root.FxHost.at(f.src);
    if (b && b.u) f.b = [b.x, b.y - b.h * 0.45];
    if (r) {
      if (f.ax === undefined) (f.ax = f.a[0] - r.x), (f.ay = f.a[1] - r.y);
      f.a = [r.x + f.ax, r.y + f.ay];
    }
  }
  function run(floor, now) {
    for (let i = 0; i < list.length; i++) {
      const f = list[i],
        ms = now - f.t,
        t = ms / f.d;
      if (t >= 1 || f.off) {
        if (floor) list.splice(i--, 1);
        continue;
      }
      if (t < 0) continue;
      if (!floor) follow(f);
      if (f.k === 'trick' && floor && T[f.id].u && !root.FxHost.still) (soft = f.soft || 1), T[f.id].u(t, f), (soft = 1);
      if (!FLOOR[f.k] === floor) continue;
      soft = f.soft || 1;
      K[f.k](t, f, ms);
      soft = 1;
    }
    c.globalAlpha = 1;
  }
  root.TrickFx = {
    LEN,
    PROP,
    T,
    S,
    G,
    L,
    B,
    tint,
    ring,
    hitOf,
    add,
    list: () => list,
    clear() {
      list = [];
    },
    cut(k, keep) {
      list = list.filter((f) => f.k !== k || keep(f));
    },
    begin(ctx) {
      c = ctx;
    },
    art(img) {
      sheet = img;
    },
    prep: shards,
    r,
    floor: (now) => run(true, now),
    air: (now) => run(false, now),
    pop,
    fade,
    clamp,
    lerp,
    out,
    out3,
    back,
    seg,
    io,
    get Q() {
      return Q;
    },
    set Q(v) {
      Q = v;
    },
  };
})(window);
