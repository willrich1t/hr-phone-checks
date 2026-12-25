/* Two people on one screen. Blue sits below and uses the page's own hand. Red sits above, with an own hand, own Energy and own aiming.
   Face to face: everything of Red is turned by 180 degrees, so each player reads their own side. Side by side: Red's half stands upright and is played with the keys.
   The match is the ordinary one; nothing here changes a rule. */
'use strict';
(() => {
  const ROOM = 72, // extra height above the board
    now = () => performance.now(),
    make = (html) => {
      const d = document.createElement('div');
      d.innerHTML = html;
      const e = d.firstElementChild;
      $('game').append(e);
      return e;
    };
  let on = false, // a match on one screen is open
    turned = false, // Red's half is turned around
    want = matchMedia('(pointer: coarse)').matches ? 1 : 0, // face to face where people touch the screen
    decks = [null, null],
    fsel = null, // Red's chosen card
    fdrag = null, // Red's finger: {id, pid, x, y, lane, u, moved, gone, board, was}
    fkeys = null, // Red's arrows: {lane, i}
    fslots = [null, null, null, null],
    slotsFor = null,
    fkey = '',
    fseen = { u: null, id: null, l: null, lost: -1e9 },
    fullSince = -1,
    reader = null, // whose texts are being drawn: 0 below, 1 above, null = whoever sits nearer
    inFlip = false,
    done = false, // F.blit below has decided about this word
    raised = false; // the ground under the figures is being painted, with the signs on the rides
  const far = make('<div id="far" hidden><div id="fnext"></div><div id="fcards"></div><div id="fenergy"><div id="fen"></div><b id="fenn">0</b></div></div>'),
    ftip = make('<div id="ftip" hidden></div>'),
    btip = make('<div id="btip" hidden></div>'), // an own line, because the page hides #tip whenever it likes
    fghost = make('<div id="fghost" hidden></div>'),
    strips = [0, 1].map((s) => make(`<div class="strip" data-s="${s}" hidden><b class="me"></b><i>:</i><b class="you"></b><u></u><span></span>${s ? '' : '<button aria-label="Pause">II</button>'}</div>`)),
    fend = make('<div id="fend" hidden></div>');
  strips[0].querySelector('button').onclick = () => pause();
  const G = $('game');

  // ---- the board, seen from both sides
  const flat = CanvasRenderingContext2D.prototype.drawImage;
  // lettering turns towards its reader (every text of the board is a small canvas with w and h, see tag() in board.js)
  const turnText = function (p, ...a) {
    if (raised && !inFlip && p.a && a[1] < MID) {
      // one digit of a sign on Red's ride: around the middle of that ride (show.js writes 34 to its right)
      const c = LX.reduce((m, x) => (Math.abs(a[0] + a[2] / 2 - 34 - x) < Math.abs(a[0] + a[2] / 2 - 34 - m) ? x : m));
      this.save();
      this.translate(W, 2 * MID);
      this.scale(-1, -1);
      flat.call(this, p, a[0] + W - 2 * c, a[1] + rideY(0) - rideY(1), a[2], a[3]);
      this.restore();
      return;
    }
    if (p.w === undefined || a.length !== 4 || inFlip || done) return flat.call(this, p, ...a);
    const x = a[0] + a[2] / 2,
      y = a[1] + a[3] / 2;
    if (!(reader === null ? y < MID : reader)) return flat.call(this, p, ...a);
    this.save();
    this.translate(2 * x, 2 * y);
    this.scale(-1, -1);
    flat.call(this, p, ...a);
    this.restore();
  };
  flip = function (s, x, y, h, l) {
    if (!turned || !s) return;
    turning(true);
    cx.save();
    if (l !== undefined) {
      cx.beginPath();
      cx.rect(LX[l] - EDGE, 0, EDGE * 2, H);
      cx.clip();
    }
    cx.translate(2 * x, 2 * y - h);
    cx.scale(-1, -1);
  };
  flop = function () {
    if (inFlip) cx.restore();
    turning(false);
  };
  // while something is drawn turned around, show.js may not use its painted copies (they are stamped straight)
  const turning = (v) => {
    inFlip = v;
    if (duo) duo.turn = v;
  };
  const sprite0 = sprite,
    seats0 = seats,
    gather0 = gather,
    fighter0 = fighter,
    health0 = health,
    bite0 = bite,
    lanes0 = lanes,
    preview0 = preview,
    waiting0 = waiting,
    label0 = label,
    events0 = events,
    draw0 = draw,
    hud0 = hud,
    fit0 = fit,
    pause0 = pause,
    over0 = over,
    start0 = start,
    lesson0 = lesson,
    tip0 = tip,
    refuse0 = refuse,
    text0 = resultText,
    tell0 = tellLine;
  sprite = function (key, clip, i, x, y, h, al, c, l) {
    return sprite0(key, clip, i, x, y, h, al, c, inFlip ? undefined : l);
  };
  // Red's side is Blue's side turned around the middle of the board. y stays the lower edge of the figure on the screen, so effects still find its body
  seats = function (s, l, list, clear) {
    if (!turned || !s) return seats0(s, l, list, clear);
    return seats0(0, 2 - l, list, clear).map((q) => ({ ...q, x: W - q.x, y: 2 * MID - q.y + q.h }));
  };
  gather = function (t) {
    if (on) faces(1, fhot()); // Blue's team steps back from the ride while Red holds a fighter over the stage
    const o = gather0(t);
    if (!turned) return o;
    return o
      .filter((r) => r.s)
      .sort((a, b) => b.y - b.h - (a.y - a.h))
      .concat(o.filter((r) => !r.s));
  };
  fighter = function (r, t) {
    if (!turned || !r.s) return fighter0(r, t);
    flip(1, r.x, r.y, r.h, r.l);
    const k = t - r.ct;
    if (r.clip === 'hit' && k < 480 && !still) cx.translate(0, -22 * Math.sin(Math.min(1, k / 220) * Math.PI)); // the leap goes towards the middle
    fighter0(r, t);
    flop();
  };
  // health bars of Red: laid out by the page's own code on a mirror image of the board, then drawn turned around
  health = function (order) {
    if (!turned) return health0(order);
    health0(order.filter((r) => !r.s));
    const back = order.filter((r) => r.s).map((r) => Object.assign(Object.create(r), { x: W - r.x, y: 2 * MID - r.y + r.h, l: 2 - r.l }));
    cx.save();
    cx.translate(W, 2 * MID);
    cx.scale(-1, -1);
    turning(true);
    health0(back);
    turning(false);
    cx.restore();
    for (const m of back) {
      const r = Object.getPrototypeOf(m);
      Object.assign(r, { bx: W - m.bx, by: 2 * MID - m.by - m.bh, bw: m.bw, bh: m.bh, bm: m.bm, br: m.br, lv: m.lv, shown: m.shown, turned: true });
      if (m.box) r.box = [W - m.box[2], 2 * MID - m.box[3], W - m.box[0], 2 * MID - m.box[1]];
    }
  };
  bite = function (x, y, w, h, from, to, t) {
    let back = false;
    if (turned) for (const r of U.values()) if (r.turned && r.bx === x && r.by === y) back = true;
    if (!back) return bite0(x, y, w, h, from, to, t);
    cx.save();
    cx.translate(2 * x, 0);
    cx.scale(-1, 1);
    bite0(x, y, w, h, from, to, t);
    cx.restore();
  };
  const fhot = () => (!on ? null : fdrag && fdrag.moved ? { id: fdrag.id, lane: fdrag.lane, u: fdrag.u, gone: fdrag.gone } : fsel ? { id: fsel, lane: fkeys ? fkeys.lane : null, u: fkeys && fkeys.u } : null);
  lanes = function (hot, side = 0) {
    lanes0(hot, side);
    if (on && !side && fhot()) lanes0(fhot(), 1);
  };
  preview = function (side, hot, t) {
    const was = reader;
    if (turned) reader = side;
    preview0(side, hot, t);
    reader = was;
  };
  // a card of Red that waits for the last bit of Energy shows its numbers too, as Blue's does (play.js: later)
  waiting = function (w, tell, t) {
    waiting0(w, on && w.s ? !fhot() : tell, t);
  };
  // the curtain of a closed stage says who won it, to both
  const CURTAIN = new Set(['STAGE', 'RIDE', 'BOTH', 'WON', 'BROKEN', 'LOST']);
  label = function (t, x, y, size, col, al) {
    if (on && CURTAIN.has(t)) return;
    label0(t, x, y, size, col, al);
  };
  // figures that leave the board (knocked out, or their stage closed) and the winners' last dance are drawn by the effects:
  // Red's own stay turned towards Red. The key of the figure carries the note, FxHost.sprite reads it
  const add0 = F.add,
    host = FxHost.sprite;
  // the page cheers for Blue: "KO ×2" for his knockouts, and the names of Red's Tricks. Here Red gets the same
  const BLUE = '#a9d4ff',
    RED = '#ffc2c8',
    row = { n: 0, t: -1e9, on: new Set(), hot: false }, // Red's knockouts in a row
    told = []; // the Tricks of this moment
  const downed = (f) => {
    const t = now();
    row.n = t - row.t < 1600 ? row.n + 1 : 1;
    row.t = t;
    if (row.n < 2) row.on.clear();
    row.on.add([0, 1, 2].reduce((m, l) => (Math.abs(LX[l] - f.x) < Math.abs(LX[m] - f.x) ? l : m)));
    if (row.n < 2) return;
    row.hot = true;
    Buzz(25);
    Snd.play('pop', { v: 0.55, rate: Math.min(2, Math.pow(1.1225, row.n - 1)), wait: 0.05 });
    if (row.n > 2) Snd.play('stars', { v: 0.5, cd: 900 });
  };
  const cheer = () => {
    const t = now(),
      LOW = MID - 37, // a word that begins here stays on Red's half on its whole way up,
      HIGH = MID + 59; // and here on Blue's: both on the fighter in front, clear of the health
    for (const f of floats)
      if (f.kos && f.red === undefined) {
        f.red = false; // Blue made these knockouts, so the word stands for Blue, in Blue's colour, on the one who made them
        f.y = HIGH; // at MID itself the health of the winner, who walks there, would hide it
        f.c = BLUE;
      }
    if (row.hot) {
      for (let i = floats.length - 1; i >= 0; i--) if (floats[i].row) floats.splice(i, 1);
      const open = [...row.on].filter((l) => !closed[l]),
        l = row.on.size > 1 && !closed[1] ? 1 : open.length ? open[0] : [...row.on][0];
      floats.push({ x: LX[l], y: LOW, t, d: 1300, text: `KO ×${row.n}`, c: RED, big: 1, row: 1, red: true });
    }
    // the name of a Trick is told to the other player, on the half of the stage where it works
    if (told.length) floats = floats.filter((f) => f.c !== RED || f.big || f.red !== undefined);
    for (const f of told) {
      const ride = f.hits[0] && f.hits[0].ride,
        wide = C[f.id].wide,
        up = f.y < MID; // it works on Red's half
      let y = up ? f.y + (turned ? 46 : 14) : f.y - f.b * 2 - 34;
      if (ride) y = up ? (turned ? 2 * MID - rideY(0) + 96 : barY(1) + 46) : rideY(0) - 96;
      if (wide) y = MID;
      y = up ? Math.max(TOP + 40, Math.min(LOW, y)) : Math.min(BOT - 30, Math.max(HIGH, y));
      floats.push({ x: wide && g.open[1] ? LX[1] : f.x, y, t, d: 1100, text: C[f.id].name, c: f.s ? RED : BLUE, red: !f.s });
    }
  };
  F.add = (f) => {
    if (on && f && f.k === 'ko' && !f.s) downed(f);
    if (on && f && f.k === 'trick') told.push(f);
    if (turned && f && f.key) {
      let s = f.s; // which side: a closing stage does not say it, the figure still standing there does
      if (s === undefined) for (const r of U.values()) if (r.key === f.key && r.x === f.x && r.y === f.y) s = r.s;
      if (s) f.key = { key: f.key, f };
    }
    return add0(f);
  };
  FxHost.sprite = (key, clip, i, x, y, h, al) => {
    if (!key || !key.key) return host(key, clip, i, x, y, h, al);
    const f = key.f,
      hop = f.k === 'leave' && f.good ? 2 * Math.abs(Math.sin((now() - f.t) / 150)) * 13 : 0; // a hop goes up as Red sees it
    cx.save();
    cx.translate(2 * x, 2 * y - h + hop);
    cx.scale(-1, -1);
    turning(true);
    host(key.key, clip, i, x, y, h, al);
    turning(false);
    cx.restore();
  };
  // words and numbers that fly out of Red's half are read by Red, and nothing turns over on its way across the middle
  const flyers0 = flyers;
  const wordFor = (s, f, x, y, t, size) => {
    const was = reader;
    reader = s;
    label(f.text, x, y, size, f.c, t > 0.7 ? (1 - t) / 0.3 : 1);
    reader = was;
  };
  flyers = function (now) {
    if (turned)
      for (const f of floats) {
        if (f.both) continue;
        f.both = true;
        const p = f.paint,
          who = f.u && U.get(f.u);
        if (who && f.red === undefined) f.red = !!who.s; // a number walks with its fighter, so it stands for the fighter's owner
        if (p)
          f.paint = (x, y, t) => {
            if (f.red === undefined) f.red = y < MID;
            if (!f.red) return p(x, y, t);
            cx.save();
            cx.translate(2 * x, 2 * y);
            cx.scale(-1, -1);
            turning(true);
            p(x, y, t);
            turning(false);
            cx.restore();
          };
        else {
          const size = f.big ? 16 : 13,
            c = tag(f.text, size, f.c);
          f.w = c.w;
          f.h = c.h;
          f.paint = (x, y, t) => {
            if (f.red === undefined) f.red = y < MID;
            wordFor(+f.red, f, x, y, t, size);
          };
        }
      }
    flyers0(now);
  };
  // the words on a finished stage stand twice, once for each of the two: words that fly past keep off both, and may stand between them
  const signs0 = signs;
  signs = function () {
    const q = signs0();
    if (!turned) return q;
    const n = q.filter((b) => !closed.some((on, l) => on && b[0] === LX[l] - 52 && b[1] === MID - 28));
    for (let l = 0; l < 3; l++) if (closed[l]) for (const y of [MID - 94, MID + 40]) n.push([LX[l] - 52, y, LX[l] + 52, y + 54]);
    return n;
  };
  // "×2" on the rides when hits begin to count more: Red's rides show it to Red, at the place where Blue's rides show it to Blue
  const under0 = F.under,
    minute0 = F.minute;
  let lit = -1e9;
  F.minute = function () {
    lit = performance.now();
    return minute0();
  };
  F.under = function (t) {
    raised = turned && performance.now() - lit < 1600;
    if (raised) duo.turn = true; // no painted copies while the signs are up: they are turned digit by digit
    under0(t);
    if (raised) duo.turn = inFlip;
    raised = false;
  };
  // whoever wins on this screen, one of the two in front of it has won: never the sound of a lost stage or match
  const sound0 = Snd.play;
  // words that are already painted (board.js): Red gets a copy that is painted the other way round, so it is as quick as Blue's
  const blit0 = F.blit;
  const back = (c) => {
    if (!c.back) {
      const q = (c.back = Object.assign(document.createElement('canvas'), { width: c.width, height: c.height, w: c.w, h: c.h, isBack: true })),
        z = q.getContext('2d');
      z.setTransform(-1, 0, 0, -1, c.width, c.height);
      z.drawImage(c, 0, 0);
    }
    return c.back;
  };
  // on a slow phone (F.plain) Red's figures, words and bars are copied dot by dot too, from pictures that are painted turned.
  // x y w h: the place as the turned board counts it. Says false when something is also stretched or zoomed: then it is drawn the usual way
  const place = CanvasRenderingContext2D.prototype.setTransform; // the plain one: show.js keeps watch over the one of cx
  const lay = (q, sx, sw, x, y, w, h) => {
    const m = cx.getTransform();
    if (m.b || m.c || Math.abs(m.a + dpr) > 0.001 || Math.abs(m.d + dpr) > 0.001) return false;
    place.call(cx, 1, 0, 0, 1, 0, 0);
    flat.call(cx, q, sx, 0, sw, q.height, Math.round(m.e - (x + w) * dpr), Math.round(m.f - (y + h) * dpr), sw, q.height);
    place.call(cx, m);
    return true;
  };
  F.blit = function (c, x, y, w = c.w) {
    if (inFlip && turned && F.plain) {
      const n = w >= c.w ? c.width : Math.max(1, Math.round(w * dpr));
      if (lay(back(c), c.width - n, n, x, y, n / dpr, c.h)) return;
    }
    // the filled part of a bar has nothing to read, it stays as it is
    const other = turned && !inFlip && w >= c.w && (reader === null ? y + c.h / 2 < MID : reader);
    done = true; // whichever way show.js copies it: it is turned already, or it needs no turning
    blit0(other ? back(c) : c, x, y, w);
    done = false;
  };
  const stamp0 = F.stamp,
    figs = new Map();
  let figPx = 0,
    figAt = 0;
  F.stamp = function (key, p, f, x, y, k) {
    if (!inFlip || !turned || !F.plain) return stamp0(key, p, f, x, y, k);
    if (figAt !== dpr) figs.clear(), (figPx = 0), (figAt = dpr); // another sharpness
    const v = Math.max(2, Math.round((k * f[3]) / 2) * 2) / f[3], // heights in steps of two dots, as in show.js
      id = key + f[0] + '.' + f[1] + '.' + v;
    let q = figs.get(id);
    if (!q) {
      q = document.createElement('canvas');
      q.width = Math.max(1, Math.round(f[2] * v * dpr));
      q.height = Math.max(1, Math.round(f[3] * v * dpr));
      const z = q.getContext('2d');
      z.imageSmoothingQuality = 'high';
      z.setTransform(-1, 0, 0, -1, q.width, q.height);
      z.drawImage(p, f[0], f[1], f[2], f[3], 0, 0, q.width, q.height);
      if ((figPx += q.width * q.height) > 5e6 || figs.size > 900) figs.clear(), (figPx = q.width * q.height); // 20 MB at the most
      figs.set(id, q);
    }
    return lay(q, 0, q.width, x, y, q.width / dpr, q.height / dpr);
  };
  Snd.play = (k, o) => sound0(on && k === 'lose' ? 'win' : k, o);
  const end0 = Snd.end,
    stage0 = Snd.stage;
  Snd.end = (k) => end0.call(Snd, on && k === 'lose' ? 'win' : k);
  Snd.stage = (d) => stage0.call(Snd, on ? 1 : d);
  events = function () {
    row.on.clear();
    row.hot = false;
    told.length = 0;
    events0();
    if (on) cheer();
    if (!turned) return;
    for (const f of fx) {
      if ((f.k !== 'ring' && f.k !== 'dust') || f.seen2) continue;
      f.seen2 = true;
      for (const [id, r] of U)
        if (r.s && r.x === f.x && r.y === f.y) {
          const q = lineup(1, r.l).find((p) => p.u && p.u.id === id);
          f.y -= r.h || (q ? q.h : 80);
          break;
        }
    }
  };
  // the page's own words speak to one player only
  lesson = function (t) {
    if (!on) lesson0(t);
  };
  tellLine = function (text, o) {
    if (on) say(text);
    else tell0(text, o);
  };
  refuse = function (l, text) {
    if (!on) return refuse0(l, text);
    play('bad', 0.4);
    say(text);
    words1[0] = { text, until: now() + 1500 };
    line(0);
  };
  function words(t) {
    for (let l = 0; l < 3; l++) {
      const c = closed[l],
        k = c ? (t - c.t - 520) / 520 : 0;
      if (k <= 0.6) continue;
      const win = (s) => c.w === 2 || c.w === s,
        two = (s, y) => {
          label0(c.w === 2 ? 'BOTH' : 'RIDE', LX[l], y - 13, 19, '#fff');
          label0(win(s) ? 'BROKEN' : 'LOST', LX[l], y + 13, 23, win(s) ? '#ffe08a' : '#ffd0d5');
        };
      if (turned) {
        // each player reads both lines in the own half
        two(0, MID + 64);
        turning(true);
        cx.save();
        cx.translate(2 * LX[l], 2 * MID);
        cx.scale(-1, -1);
        two(1, MID + 64);
        cx.restore();
        turning(false);
      } else {
        label0(c.w === 2 ? 'BOTH' : c.w ? 'RED' : 'BLUE', LX[l], MID - 13, 23, '#ffe08a');
        label0('WON', LX[l], MID + 13, 23, '#fff');
      }
    }
  }
  // confetti for Red, from the two corners of Red's own side (Blue's comes with the page)
  function party(t) {
    if (!fin || g.win !== 1 || still) return;
    const k = (t - fin.t - 480) / 2100,
      names = ['confetti-a', 'confetti-b', 'confetti-c', 'streamer-gold'].filter((n) => FXART[n]);
    if (k <= 0 || k >= 1) return;
    cx.save();
    duo.turn = turned;
    turned ? cx.setTransform(-dpr, 0, 0, -dpr, W * dpr, 2 * MID * dpr) : cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const d of [0, 1]) F.B(names, 38, d ? W + 6 : -6, BOT - 30, k, { v: 800, a0: d ? -2.4 : -1.38, a1: d ? -1.76 : -0.74, g: 640, w: 21, sd: 3 + d * 40, spin: 7, sway: 9, f: 0.75, any: 1 });
    cx.restore();
    duo.turn = false;
    cx.globalAlpha = 1;
  }
  let began = 0;
  draw = function (t) {
    if (!on) return draw0(t);
    if (turned) cx.drawImage = turnText;
    draw0(t);
    fwatch(t);
    const h = fhot();
    if (h && g.win === null && !paused) preview(1, h, t);
    words(t);
    line(0);
    line(1);
    delete cx.drawImage;
    party(t);
  };

  // ---- Red's hand
  function fhand() {
    const p = g.p[1],
      box = far.querySelector('#fcards');
    if (slotsFor !== g) {
      slotsFor = g;
      fslots = p.hand.slice(0, 4);
      box.textContent = '';
    } else {
      fslots = fslots.map((id) => (p.hand.includes(id) ? id : null));
      for (const id of p.hand) if (!fslots.includes(id)) fslots[fslots.indexOf(null)] = id;
    }
    while (box.children.length < 4) box.append(document.createElement('button'));
    fslots.forEach((id, i) => {
      const b = box.children[i],
        c = id && C[id];
      if ((b.dataset.id || '') === (id || '') && b.className) return;
      b.className = 'card' + (!c ? ' gap' : c.trick ? ' trick' : '');
      b.disabled = !c;
      if (!c) {
        delete b.dataset.id;
        b.innerHTML = '';
        return;
      }
      b.dataset.id = id;
      b.setAttribute('aria-label', `Red: ${c.name}, costs ${c.cost}. ${X.lines(c, zl())}`);
      b.innerHTML =
        (X.cardFace
          ? X.cardFace(c, zl(), { level: duo.level }) + '<i></i>'
          : `<img src="${thumb(c)}" alt="" draggable="false"><i></i><b>${c.cost}</b>${X.tag(c) ? `<em>${X.tag(c)}</em>` : ''}<span>${c.trick ? X.face(c, zl()) : `<s>✦</s>${X.num(c.atk, zl())} <s class="h">♥</s>${X.num(c.hp, zl())}`}</span>`) +
        (turned ? '' : `<kbd>${i + 1}</kbd>`);
    });
    const n = p.q[0];
    far.querySelector('#fnext').innerHTML = n ? `<small>Next</small><img src="${thumb(C[n])}" alt="">` : '';
    fkey = '';
  }
  const zl = () => K.HP + RULES.lvStep * (duo.level - 1);
  const write = (e, t) => e.textContent === t || (e.textContent = t); // an unchanged text costs nothing
  function fhud() {
    const e = g.energy(1),
      full = e >= RULES.cap - 0.01;
    if (!full) fullSince = -1;
    else if (fullSince < 0) fullSince = g.t;
    const nag = full && g.t - fullSince >= 20 && g.win === null,
      k = [Math.floor(e * 20), g.score.join(), hype, Math.floor(g.t / 10), fsel, fslots.join(), nag, g.p[1].hand.join(), later[1] && later[1].id].join('|');
    if (k === fkey) return;
    if (g.p[1].hand.length !== fslots.filter(Boolean).length || g.p[1].hand.some((id) => !fslots.includes(id))) fhand();
    fkey = k;
    $('fen').style.width = (e / RULES.cap) * 100 + '%';
    write($('fenn'), nag ? 'Full! Play a card' : String(Math.floor(e + 1e-6)));
    $('fenergy').classList.toggle('full', nag);
    for (const b of $('fcards').children) {
      const c = C[b.dataset.id];
      if (!c) continue;
      const f = Math.min(1, e / c.cost);
      b.classList.toggle('dim', f < 1);
      b.classList.toggle('on', fsel === c.id);
      b.classList.toggle('going', !!later[1] && later[1].id === c.id);
      b.querySelector('i').style.transform = `scaleY(${(1 - f).toFixed(3)})`;
    }
    const q = Math.max(0, Math.ceil((RULES.end - g.t) / 10)),
      st = nextStep(),
      left = st ? st.t - g.t : 1e9,
      soon = left <= 50;
    strips.forEach((b, s) => {
      write(b.querySelector('.me'), `${s ? 'Red' : 'Blue'} ${g.score[s]}`);
      write(b.querySelector('.you'), `${g.score[1 - s]} ${s ? 'Blue' : 'Red'}`);
      write(b.querySelector('u'), soon ? `×${st.n} in ${Math.max(1, Math.ceil(left / 10))}` : 'Ride hits ×' + hype);
      b.querySelector('u').className = soon ? 'soon' : '';
      write(b.querySelector('span'), Math.floor(q / 60) + ':' + String(q % 60).padStart(2, '0'));
      b.querySelector('span').className = q <= 60 ? 'last' : '';
    });
  }
  hud = function (force) {
    hud0(force);
    if (on) fhud();
  };
  // one line of words for each player in place of the score line, so nothing ever lies on the board: why a card was refused,
  // what the card in the hand does, or what to do first
  const words1 = [null, null], // {text, until}: a refusal
    lineKey = ['', ''];
  const held1 = (s) => (s ? (fdrag ? fdrag.id : fsel) : drag ? drag.id : sel);
  function line(s) {
    const e = s ? ftip : btip,
      t = now(),
      id = held1(s);
    let cls = '',
      html = '';
    if (words1[s] && t > words1[s].until) words1[s] = null;
    if (!g || g.win !== null) html = '';
    else if (words1[s]) {
      cls = 'bad';
      html = words1[s].text;
    } else if (id) html = `<b>${C[id].name}</b> ${X.lines(C[id], zl())}`;
    else if (t - began < 2800) html = `<b>Break 2 of the 3 rides ${turned || !s ? 'on the other side' : 'at the bottom'}</b>`;
    else if (!g.p[s].plays) html = `<b>${turned || !s ? 'Drag a card onto a stage' : 'Press 1 to 4, then A, S or D'}</b>`;
    if (cls + html === lineKey[s]) return;
    lineKey[s] = cls + html;
    e.hidden = !html;
    e.className = cls;
    if (!html) return;
    e.innerHTML = `<span>${html}</span>`;
    // a long text takes two lines: between the cards and the rides there is just enough room for them
    const b = e.firstChild,
      wide = e.clientWidth - 16;
    if (b.offsetWidth > wide) e.classList.add('two');
    const k = Math.min(1, wide / b.offsetWidth, e.clientHeight / b.offsetHeight + 0.1);
    if (k < 1) b.style.transform = `scale(${k})`;
  }
  tip = function () {
    if (!on) return tip0();
    look = null; // reading a fighter would help only one of the two
    line(0);
    $('tip').textContent = btip.hidden ? '' : btip.textContent; // read out loud by play.js
  };
  const back1 = (id) => {
    if (later[1] && (!id || later[1].id === id)) later[1] = null; // picked up again: the waiting card is taken back
  };
  const refresh = () => {
    line(1);
    fkey = '';
    if (g) fhud();
  };
  function frefuse(text) {
    play('bad', 0.4);
    say('Red: ' + text);
    words1[1] = { text, until: now() + 1500 };
  }
  function fplay(id, l, u) {
    if (!g || g.win !== null || paused) return;
    const f = A.foresee(g, 1, id, l, u || null),
      soon = f.ok && f.wait > 0; // a blink too early: the card waits on its stage and starts by itself (play.js: due)
    if (f.ok && (soon || put(1, id, l, u || null))) {
      later[1] = null;
      if (soon) park(1, id, l, u);
      fsel = fkeys = null;
      say(`Red: ${C[id].name}, ${A.STAGE[l]} stage.`);
      fhand();
    } else frefuse(f.text || 'Target gone');
    refresh();
  }
  // the same promise as for Blue (play.js): a Trick never jumps to somebody the player did not see
  const lostU = (u, l) => !u.live || u.l !== l;
  function fwatch(t) {
    const h = fhot();
    if (!h || h.lane === null || h.lane === undefined || !C[h.id].trick) {
      fseen = { u: null, id: h && h.id, l: null, lost: -1e9 };
      return;
    }
    if (h.gone) return;
    if (h.u && lostU(h.u, h.lane)) {
      if (fdrag) {
        fdrag.gone = true;
        fdrag.gx = fdrag.x;
        fdrag.gy = fdrag.y;
        fdrag.u = null;
      } else fkeys.u = null;
      fseen = { u: null, id: h.id, l: h.lane, lost: t };
      return;
    }
    const c = C[h.id],
      f = c.aimed || c.target === 'pull' ? A.foresee(g, 1, h.id, h.lane, h.u) : null,
      u = f && f.ok ? f.lock : null;
    if (fseen.u && fseen.id === h.id && fseen.l === h.lane && fseen.u !== u && !fseen.u.live) fseen.lost = t;
    Object.assign(fseen, { u, id: h.id, l: h.lane });
  }
  function ftrack(e) {
    const [x, y] = at(e);
    Object.assign(fdrag, { x, y });
    if (fdrag.gone && Math.hypot(x - fdrag.gx, y - fdrag.gy) < 14) return;
    fdrag.gone = false;
    const l = x < (LX[0] + LX[1]) / 2 ? 0 : x < (LX[1] + LX[2]) / 2 ? 1 : 2;
    fdrag.lane = y < TOP - 4 || y > BOT + 4 || Math.abs(x - LX[l]) >= LW / 2 + 8 ? null : l;
    fdrag.u = aimAt(fdrag.id, x, y, fdrag.lane, 1);
    const over = fdrag.lane !== null && !A.refusal(g, 1, C[fdrag.id], fdrag.lane);
    fghost.hidden = over || fdrag.board;
    if (fghost.hidden) return;
    fghost.style.transform = turned ? `translate(${x - 34}px,${y - 6}px) rotate(180deg)` : `translate(${x - 34}px,${y - 62}px)`;
    if (fghost.dataset.id !== fdrag.id) {
      fghost.dataset.id = fdrag.id;
      fghost.innerHTML = `<img src="${thumb(C[fdrag.id])}" alt="">`;
    }
  }
  const usable = () => on && running && g && g.win === null && !paused;
  far.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.card');
    if (!b || !b.dataset.id || !usable() || e.button > 0) return;
    e.preventDefault();
    if (fdrag) return;
    wake();
    back1(b.dataset.id);
    fdrag = { id: b.dataset.id, pid: e.pointerId, x0: e.clientX, y0: e.clientY, moved: false, lane: null, u: null, was: fsel === b.dataset.id };
    fsel = b.dataset.id;
    fkeys = null;
    refresh();
  });
  // a tap on the board belongs to whoever holds a card; if both do, to the one who sits nearer
  $('game').addEventListener(
    'pointerdown',
    (e) => {
      if (e.target !== cv || !fsel || fdrag || !usable() || e.button > 0) return;
      if (sel && at(e)[1] >= MID) return;
      e.stopImmediatePropagation();
      fdrag = { id: fsel, pid: e.pointerId, x0: e.clientX, y0: e.clientY, moved: true, lane: null, u: null, board: true };
      ftrack(e);
    },
    true,
  );
  addEventListener('pointermove', (e) => {
    if (!fdrag || e.pointerId !== fdrag.pid) return;
    if (!fdrag.moved && Math.hypot(e.clientX - fdrag.x0, e.clientY - fdrag.y0) > 8) fdrag.moved = true;
    if (fdrag.moved) ftrack(e);
  });
  const fdrop = (e) => {
    if (!fdrag || e.pointerId !== fdrag.pid) return;
    if (fdrag.moved && e.type === 'pointerup') ftrack(e);
    const d = fdrag;
    fdrag = null;
    fghost.hidden = true;
    if (d.moved && e.type === 'pointerup') {
      if (!d.board) fsel = null;
      if (d.lane !== null) d.gone || (C[d.id].trick && now() - fseen.lost < 350) ? frefuse('Target gone') : fplay(d.id, d.lane, d.u);
    } else if (d.moved ? !d.board : d.was) fsel = null;
    refresh();
  };
  // a card that is flicked would leave the browser 'rolling', and it would swallow the next tap on any button. Nothing rolls on this screen
  G.addEventListener('touchmove', (e) => on && e.cancelable && !e.target.closest('.sheet') && e.preventDefault(), { passive: false });
  addEventListener('pointerup', fdrop);
  addEventListener('pointercancel', fdrop);
  // Red on the keys: 1 to 4 card, A S D stage; or arrows choose stage and target, Enter plays, Escape puts back
  addEventListener(
    'keydown',
    (e) => {
      if (!on || !running || !g || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      const k = e.key.toLowerCase(),
        eat = () => {
          e.preventDefault();
          e.stopImmediatePropagation();
        };
      if (k === 'p') return;
      if (k === 'tab' || !usable()) return;
      if ('1234'.includes(k) && fslots[k - 1]) {
        eat();
        back1(fslots[k - 1]);
        fsel = fsel === fslots[k - 1] ? null : fslots[k - 1];
        fkeys = null;
        refresh();
      } else if ('asd'.includes(k)) {
        eat();
        if (fsel) fplay(fsel, 'asd'.indexOf(k), null);
      } else if (k === 'escape') {
        eat();
        fsel = fkeys = null;
        back1();
        refresh();
      } else if (/^arrow/.test(k)) {
        eat();
        const open = [0, 1, 2].filter((l) => g.open[l]);
        if (!fsel || !open.length) return;
        const dx = k === 'arrowleft' ? -1 : k === 'arrowright' ? 1 : 0,
          dy = k === 'arrowdown' ? 1 : k === 'arrowup' ? -1 : 0;
        if (!fkeys) fkeys = { lane: open.includes(1) ? 1 : open[0], i: -1, u: null };
        else if (dx) fkeys = { lane: open[(open.indexOf(fkeys.lane) + dx + open.length) % open.length], i: -1, u: null };
        if (dy && C[fsel].aimed) {
          const a = g.army[0][fkeys.lane];
          fkeys.i = ((fkeys.i + 1 + dy + a.length + 1) % (a.length + 1)) - 1;
          fkeys.u = a[fkeys.i] || null;
        }
      } else if ((k === 'enter' || k === ' ') && fsel && fkeys) {
        eat();
        now() - fseen.lost < 350 ? frefuse('Target gone') : fplay(fsel, fkeys.lane, fkeys.u);
      }
    },
    true,
  );

  // ---- opening, closing, pausing
  fit = function () {
    fit0();
    if (!on) return;
    const free = innerHeight - (H + ROOM) * scale;
    $('game').style.top = ROOM * scale + Math.max(0, free / 2) + 'px';
    $('game').style.setProperty('--mid', MID + 'px');
    $('game').style.setProperty('--px', 1 / scale + 'px'); // one real pixel, for the sheet that has the whole window
    $('game').style.setProperty('--w', innerWidth);
    $('game').style.setProperty('--h', innerHeight);
    // a phone on its side is too low for two hands: say so, and wait
    if (innerHeight < 480 && innerWidth > innerHeight) {
      if (Two.view !== 'low') {
        if (running) pause(true);
        Two.show('low', '<h1>Turn the screen upright</h1><p>Then lay it between you, one of you at each short side.</p><button class="ghostb" data-do="leave">Back to the menu</button>');
      }
    } else if (Two.view === 'low') {
      if (running && paused && g.t > 10) pauseSheet();
      else {
        Two.show(null);
        if (running && paused) pause();
      }
    }
  };
  addEventListener('resize', () => on && fit());
  function open() {
    on = true;
    document.body.classList.add('two');
    if (matchMedia('(pointer: coarse)').matches && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen()
        .then(() => want && screen.orientation && screen.orientation.lock && screen.orientation.lock('portrait'))
        .catch(() => {});
    look2();
  }
  function look2() {
    turned = !!want;
    G.classList.toggle('turned', turned);
    G.classList.add('table');
    far.hidden = false;
    for (const b of strips) b.hidden = false;
    fend.hidden = true;
    fit();
  }
  Two.left = () => {
    if (!on) return;
    on = turned = false;
    fsel = fdrag = fkeys = null;
    document.body.classList.remove('two');
    G.classList.remove('turned', 'table');
    for (const e of [far, ftip, btip, fghost, fend, ...strips]) e.hidden = true;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    fit();
  };
  start = async function () {
    if (Two.kind !== 'table') return start0();
    duo.sa = Two.rnd();
    duo.sb = Two.rnd();
    fsel = fdrag = fkeys = null;
    fullSince = -1;
    look2();
    await start0();
    if (!on || !g) return;
    began = now();
    words1[0] = words1[1] = null;
    fhand();
    fhud();
    if (Two.view === 'low' && !paused) pause(true); // the phone lies on its side: the match waits from its first moment
  };
  function pauseSheet() {
    Two.show(
      'pause',
      '<h1>Paused</h1><button class="go" data-do="go">Go on</button><div class="row"><button class="ghostb mute"></button><button class="ghostb mot"></button></div><button class="ghostb" data-do="table">New match</button><button class="ghostb" data-do="leave">Back to the menu</button>',
    );
    paintSwitches();
  }
  pause = function (v) {
    pause0(v);
    if (!on) return;
    $('hold').hidden = true;
    fdrag = null;
    fghost.hidden = true;
    if (!paused) Two.show(null);
    else if (Two.view !== 'low') pauseSheet();
  };
  // the three stages at the end, seen by Red (Blue's own row comes from result.js)
  const tiles = () =>
    [0, 1, 2]
      .map((l) => {
        const a = N.fell[0][l],
          b = N.fell[1][l],
          f = a || b,
          c = f && f.by ? C[f.by] : null;
        return `<div class="${a && b ? 'both' : a ? 'won' : b ? 'lost' : 'open'}"><img class="ride" src="b/ride${l}.webp" alt=""><b>${a && b ? 'Both broke' : a ? 'You broke it' : b ? 'Yours fell' : 'Still open'}</b>${
          f
            ? `<u>after ${clockAt(f.t)}</u><span>${c ? `<img src="${thumb(c)}" alt="">${c.name}` : ''}</span>`
            : `<u>${[g.hp[1][l], g.hp[0][l]].map((v) => Math.max(1, shown(v)).toLocaleString('en')).join(' : ')}</u><span>yours : rival\u2019s</span>`
        }</div>`;
      })
      .join('');
  // why the match ended, as Red would say it
  const why1 = () =>
    whyText()
      .replace(/Your rival|\bYou\b/g, (m) => (m === 'You' ? 'Your rival' : 'You'))
      .replace(/with (\d) to (\d) rides/, 'with $2 to $1 rides');
  over = function () {
    if (!on) return over0();
    const w = g.win,
      t = (s) => (w < 0 ? 'Draw' : w === s ? 'You win!' : 'You lose');
    auto = !turned; // side by side the page speaks about Blue and Red, as it does when you watch a match
    over0();
    auto = false;
    $('again').textContent = 'Play again';
    fsel = null;
    fend.hidden = !turned;
    if (turned) fend.innerHTML = `<h1>${t(1)}</h1><p>${why1()}</p><div class="fst">${tiles()}</div>`;
    refresh();
  };
  resultText = function () {
    if (!on) return text0();
    auto = true;
    const t = text0(),
      w = g.win;
    auto = false;
    return t
      .replace(/Watched a match (\d) to (\d)/, (m, x, y) => (w < 0 ? `Draw ${x} to ${y}` : w ? `Red won ${y} to ${x}` : `Blue won ${x} to ${y}`))
      .replace('My deck: ', 'Blue\u2019s deck: ')
      .replace('Rival\u2019s deck', 'Red\u2019s deck')
      .replace(/^I played/m, 'Blue played')
      .replace(/\nReplay:/, `\nRed played ${many(g.p[1].plays, 'card')}, ${g.p[1].tricks} of them Tricks.\nTwo people on one screen, ${turned ? 'face to face' : 'side by side'}.\nReplay:`);
  };
  // ---- before the match
  const pick = (s) =>
    `<label><b>${s ? 'Red' : 'Blue'}</b> <select data-s="${s}" aria-label="${s ? 'Red' : 'Blue'}: deck">${Object.entries(DECKS)
      .map(([k, d]) => `<option value="${k}" ${decks[s] === k ? 'selected' : ''}>${d.name}</option>`)
      .join('')}</select></label>${Two.faces(decks[s])}`;
  function setup() {
    if (!DECKS[decks[0]]) decks = [opts.deck, opts.deck];
    Two.show(
      'table',
      `<h1>One screen</h1><div class="pick b">${pick(0)}</div><div class="pick r">${pick(1)}</div>
      <div class="row"><button class="ghostb ${want ? 'on' : ''}" data-do="face" aria-pressed="${!!want}">Face to face</button><button class="ghostb ${want ? '' : 'on'}" data-do="beside" aria-pressed="${!want}">Side by side</button></div>
      <p>${want ? 'Lay the screen flat between you. Red’s half is turned around. Both of you can drag cards at the same time.' : 'Blue plays with the mouse or a finger. Red plays at the top: keys 1 to 4 choose a card, A S D play it on a stage. Arrows and Enter choose a target.'}</p>
      <button class="go" data-do="play">Play</button><button class="ghostb" data-do="leave">Back</button>`,
    );
    for (const e of Two.sheet.querySelectorAll('select'))
      e.onchange = () => {
        decks[e.dataset.s] = e.value;
        setup();
      };
  }
  Object.assign(Two.acts, {
    table: () => {
      setup();
    },
    face: () => {
      want = 1;
      setup();
    },
    beside: () => {
      want = 0;
      setup();
    },
    play: () => {
      Two.kind = 'table';
      auto = false;
      duo = { A: Two.deckOf(decks[0]), B: Two.deckOf(decks[1]), sa: 1, sb: 2, level: LEVEL, top: ROOM };
      Two.show(null);
      open();
      start();
    },
    go: () => pause(),
  });
  window.__t = {
    get s() {
      return { on, turned, fsel, fdrag, fslots, fkeys, fhot: fhot() };
    },
    fplay,
    far,
    hold(id) {
      fsel = id;
      line(1);
    },
  };
})();
