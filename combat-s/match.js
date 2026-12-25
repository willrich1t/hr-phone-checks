/* The playable match: the measures of the board, pictures, starting a match, the rival and the clock. The rules live in core.js,
   what an event looks and sounds like in events.js, the board in board.js, the words above the stages in hints.js, the result in result.js. */
'use strict';
const $ = (i) => document.getElementById(i),
  K = window.CombatS,
  P = window.CombatPilot,
  X = window.CardText;
const VERSION = window.COMBAT_VERSION || 'S';
// ---- the measures of the board. It is always 390 wide; its height follows the screen, so letters and fighters stay as big as possible.
// s = 1 is the rival above, s = 0 is you below. Nothing else may keep a fixed height.
const W = 390,
  LX = [68.4, 195, 321.6],
  LW = 121,
  MINH = 690,
  MAXH = 900;
let H = 844,
  TOP = 72,
  BOT = 716,
  MID = 394,
  HALF = 322,
  duo = null, // two people on this page (duo.js): {A, B, sa, sb, level, top}
  side = false; // side = the wide layout for a phone held sideways: numbers left, board in the middle, hand right
const rideY = (s) => (s ? TOP + 92 : BOT - 26), // feet of the ride's picture, 68 high
  barY = (s) => (s ? TOP + 96 : BOT - 110), // top of its health bar, 15 high
  hitY = (s) => (s ? TOP + 56 : BOT - 61); // its middle, where hits land
const TWO = Math.PI * 2;
const LIST = window.CARDS,
  C = K.compile(LIST),
  RULES = { ...K.RULES, ...window.RULE_SET };
// card levels of both sides, set with the two sliders in the menu
let LEVEL = 9,
  LEVEL2 = 9,
  ZL = 0,
  ZR = 0;
const zOf = (lv) => K.HP + RULES.lvStep * (lv - 1);
function setLevels(a, b) {
  LEVEL = Math.max(1, Math.min(15, a | 0 || 9));
  LEVEL2 = Math.max(1, Math.min(15, b | 0 || 9));
  ZL = zOf(LEVEL);
  ZR = zOf(LEVEL2);
}
setLevels(9, 9);
const slug = (id) => id.replace(/_/g, '-'),
  thumb = (c) => `c/c${String(c.n).padStart(2, '0')}.webp`;
// a helper's work counts for the card that sent it
const PARENT = {};
for (const c of Object.values(C)) for (const e of c.fx) if (e.unit) PARENT[e.unit.id] = c.id;
const BIG = new Set('sir_slothington snow_cone_yeti rollercoaster_rex inferno_tortoise marching_mammoth hype_dragon'.split(' '));
// ---- decks. One check for every way a deck can get here: sample decks, the deck maker, a saved deck, a new version of the cards
const MINF = 3;
const deckFault = (ids) =>
  !Array.isArray(ids) || ids.length !== 8
    ? 'A deck needs 8 cards'
    : new Set(ids).size !== 8
      ? 'Every card only once'
      : ids.some((i) => !C[i] || C[i].n < 0)
        ? 'One card no longer exists'
        : ids.filter((i) => !C[i].trick).length < MINF
          ? `Take at least ${MINF} fighters`
          : '';
const store = {
  get(k, d) {
    try {
      const v = JSON.parse(localStorage.getItem(k));
      return v === null ? d : v;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  },
};
// less motion is the game's own switch, as in the released game: the phone's setting never takes effects away without a word
let still = store.get('combat-s-still', false) === true;
const phoneCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function setStill(v) {
  still = !!v;
  store.set('combat-s-still', still);
  document.body.classList.toggle('still', still);
}
document.body.classList.toggle('still', still);
const DECKS = {};
for (const d of window.DECK_LIST || []) if (!deckFault(d.ids)) DECKS[d.key] = d;
// the eight sample decks: the rival takes one of these
const SAMPLES = Object.keys(DECKS).filter((k) => !DECKS[k].pick);
const OWN = () => {
  const a = store.get('combat-s-deck', null);
  return Array.isArray(a) ? a.filter((i, n) => C[i] && C[i].n > 0 && a.indexOf(i) === n).slice(0, 8) : null;
};
const ownDeck = () => {
  const a = OWN();
  if (a && !deckFault(a)) DECKS.own = { key: 'own', name: 'My deck', idea: 'Your own eight cards.', ids: a };
  else delete DECKS.own;
};
ownDeck();
// ---- rivals, easiest first (rivals.js)
const FOES = {};
for (const r of window.RIVALS) FOES[r.key] = r;
const TIERS = Object.keys(FOES),
  QUICK = [...window.RIVALS].reverse().find((r) => !r.think) || window.RIVALS[0]; // the best rival that needs no worker
// ---- pictures
const pics = {},
  img = (k, src) =>
    pics[k] ||
    (pics[k] = new Promise((ok) => {
      let n = 0;
      const go = () => {
        const i = new Image();
        i.onload = () => {
          const f = () => {
            pics[k] = i;
            ok(i);
          };
          i.decode ? i.decode().then(f, f) : f();
        };
        i.onerror = () => {
          if (++n < 3) setTimeout(go, 500 * n);
          else {
            delete pics[k];
            ok(null);
          }
        };
        i.src = src;
      };
      go();
    }));
const getJson = async (u) => {
  for (let n = 0; ; n++)
    try {
      const q = await fetch(u);
      if (!q.ok) throw Error(q.status);
      return await q.json();
    } catch (e) {
      if (n > 1) throw e;
      await new Promise((k) => setTimeout(k, 500 * (n + 1)));
    }
};
const pic = (k) => (pics[k] instanceof Image ? pics[k] : null);
let atlas = null;
const cv = $('board'),
  cx = cv.getContext('2d');
// a card whose picture never comes shows its name instead
addEventListener('error', (e) => e.target.tagName === 'IMG' && e.target.classList.add('gone'), true);
let big = 1,
  scale = 1,
  dpr = 1,
  sharp = 2.5,
  bgC = null,
  bgHype = 0;
const tags = new Map();
function fit() {
  const box = $('fit'),
    vw = box.clientWidth || innerWidth,
    vh = Math.max(200, innerHeight);
  const up = duo ? duo.top | 0 : 0; // room above the board for a second player's hand
  side = vw > vh * 1.2 && vh < 560 && !up;
  let w = W;
  if (side) {
    TOP = 8;
    HALF = 245;
    H = TOP + 2 * HALF + 8;
    scale = vh / H;
    w = Math.min(vw / scale, 1100);
    if (w < W + 380) scale *= w / (W + 380); // very narrow windows: smaller rather than cut off
    w = Math.max(w, W + 380);
  } else {
    const want = Math.min(vw / W, up ? Math.min(1.7, Math.max(1.08, vh / (760 + up))) : 1.08); // letters first: no smaller than the width allows
    H = Math.max(MINH, Math.min(MAXH, Math.round(vh / want) - up));
    scale = Math.min(vw / W, vh / (H + up), up ? 1.7 : 1.4);
    TOP = 72;
    HALF = (H - 128 - TOP) / 2;
  }
  BOT = TOP + 2 * HALF;
  MID = TOP + HALF;
  big = Math.max(1, Math.min(1.45, 0.9 / scale));
  const G = $('game');
  G.classList.toggle('side', side);
  G.classList.toggle('small', scale < 0.86);
  G.style.setProperty('--big', big);
  G.style.setProperty('--tap', Math.max(44, Math.min(58, 44 / scale)) + 'px'); // a finger needs 44 real pixels
  G.style.width = w + 'px';
  G.style.setProperty('--cz', Math.min(1.85, (w / 2 - 223 - 12) / 170));
  G.style.height = H + 'px';
  G.style.transform = `scale(${scale})`;
  G.style.left = (vw - w * scale) / 2 + 'px';
  G.style.top = up * scale + 'px';
  cv.style.height = H + 'px';
  cv.style.left = (w - W) / 2 + 'px';
  box.style.height = Math.max((H + up) * scale, Math.min(vh, (H + up) * scale + 60)) + 'px';
  dpr = Math.min(sharp, (devicePixelRatio || 1) * scale);
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  bgC = null;
  tags.clear();
  if (typeof blocked === 'function') blocked();
}
addEventListener('resize', fit);
// the park behind the stages: the corners of the painted stages keep their shape, only the straight middle gets shorter
function paintPark(q) {
  const b = pic('board');
  if (!b) {
    q.fillStyle = '#24123f';
    q.fillRect(0, 0, W, H);
    return;
  }
  const k = b.height / 844,
    from = [0, 60, 108, 664, 712, 844],
    to = [0, TOP + 4, TOP + 52, BOT - 52, BOT - 4, Math.max(H, BOT + 8)];
  for (let i = 0; i < 5; i++) q.drawImage(b, 0, from[i] * k, b.width, (from[i + 1] - from[i]) * k, 0, to[i], W, to[i + 1] - to[i] + (i < 4 ? 0.6 : 0));
}
// ---- sound
const F = window.TrickFx,
  Snd = window.Snd;
let mute = false;
const wake = () => Snd.wake(),
  play = (k, v = 0.5, o) => Snd.play(k, { v, ...o });
const buzz = (p) => {
  if (window.Buzz ? Buzz.on : !mute && navigator.vibrate)
    try {
      navigator.vibrate(p);
    } catch (e) {}
};
// ---- match state
const three = () => [
  [0, 0, 0],
  [0, 0, 0],
];
let match = 0,
  held = null,
  hov = null,
  g = null,
  foe = null,
  me = null,
  worker = null,
  running = false,
  paused = false,
  acc = 0,
  last = 0,
  U = new Map(),
  ghosts = [],
  fx = [],
  floats = [],
  shake = three(),
  hurt = three(),
  closed = [null, null, null],
  sel = null,
  drag = null,
  plays = [], // moves the thinking rival has not heard of yet
  record = [], // every move of the match, for "Copy my results"
  ask = 0,
  busy = false,
  askedAt = 0,
  nextAsk = 0,
  hype = 1,
  opts = { deck: 'starter', foe: TIERS[0], me: 9, them: 9 },
  auto = false,
  aimU = null,
  late = 0,
  kos = 0,
  combo = 0,
  best = 0,
  comboT = 0,
  quake = 0,
  shownHp = three(),
  stat = null,
  fin = null,
  emo = [null, null],
  cracked = three(),
  lastSync = 0,
  wasFull = false,
  fullAt = 0,
  nagged = false,
  spare = null, // plays by instinct while the thinking rival takes too long
  standIn = null, // the name of the rival that plays because the chosen one failed
  played = 0,
  seed = 0;
const keyOf = (u) => {
  const c = u.c,
    s = slug(c.id);
  if (s === 'bouncer' || s === 'marcher') return 'unit-' + s;
  if (s === 'phoenix-reborn') return 'phoenix-chick';
  if (c.count > 1) {
    let n = 1;
    while (atlas[`crew-${s}-${n + 1}`]) n++;
    return `crew-${s}-${((u.i || 0) % n) + 1}`;
  }
  return s;
};
const keysOfCard = (c) => {
  const s = slug(c.id);
  const o = c.trick ? [] : c.count > 1 ? Object.keys(atlas).filter((k) => k.startsWith(`crew-${s}-`)) : [s];
  for (const e of c.fx) if (e.unit) o.push(e.unit.id === 'phoenix_reborn' ? 'phoenix-chick' : 'unit-' + e.unit.id);
  return o;
};
// ---- the rival. Quick ones play on this page; thinking ones in a worker that mirrors the match move by move
function dropWorker() {
  if (worker) worker.terminate();
  worker = null;
  busy = false;
}
function stepIn() {
  dropWorker();
  spare = null;
  standIn = QUICK.name;
  foe = new P.Pilot(QUICK.w, seed + 7);
  foe.next = g ? g.t + 5 : 5;
  tellLine(`${FOES[opts.foe].name} could not load. ${QUICK.name} plays.`, { ms: 4000 });
}
function rival(mine, A, B) {
  foe = null;
  const f = FOES[opts.foe];
  if (!f.think) {
    foe = new P.Pilot(f.w, seed + 7);
    return;
  }
  const take = (d) => {
    if (mine !== match || !g || g.win !== null) return;
    busy = false;
    if (d.n !== ask || spare) {
      spare = null; // it thought too long and a quick card was played meanwhile: ask again
      nextAsk = g.t + 1;
      return;
    }
    const m = d.move;
    if (m && g.can(1, m[0], m[1])) {
      const u = m[2] ? g.army[0][m[1]].find((x) => x.id === m[2]) : null;
      nextAsk = !m[2] || u ? (g.play(1, m[0], m[1], u), g.t + 9) : g.t + 2; // its target has gone: think again
    } else nextAsk = g.t + 14;
  };
  try {
    worker = new Worker('worker.js?v=029edbea');
    worker.onmessage = ({ data: d }) => {
      if (paused) held = () => take(d);
      else take(d);
    };
    worker.onerror = () => {
      if (mine === match && worker) stepIn();
    };
    worker.postMessage({ init: { cards: LIST, rules: RULES, side: 1, me: B, you: { level: A.level }, seed: seed + 9, n: f.think, w: { ...f.w }, opt: f.o } }); // it is not told your deck
  } catch (e) {
    stepIn();
  }
}
const loading = (t, failed) => {
  $('wait').hidden = false;
  $('waitt').textContent = t;
  $('retry').hidden = $('waitx').hidden = !failed;
};
async function start() {
  wake();
  for (const k of ['menu', 'end', 'emo', 'maker', 'decksheet', 'sets', 'hold']) $(k).hidden = true;
  loading('Setting the stage');
  const mine = ++match;
  running = false;
  dropWorker();
  document.body.classList.add('playing');
  try {
    atlas = atlas || (await getJson('a/atlas.json'));
  } catch (e) {
    if (mine === match) loading('The pictures did not load', true);
    return;
  }
  if (duo) setLevels(duo.level, duo.level);
  else setLevels(opts.me, opts.them);
  seed = duo ? duo.sa : Math.floor(Math.random() * 1e9);
  const A = duo ? duo.A : (DECKS[opts.deck] || DECKS[SAMPLES[0]]).ids,
    kept = FOES[opts.foe].deck, // the first rivals always play the same cards, so a new player learns what comes
    B = duo ? duo.B : kept && !deckFault(kept) ? kept : DECKS[SAMPLES[Math.floor(Math.random() * SAMPLES.length)]].ids,
    pa = { deck: A, level: LEVEL, seed },
    pb = { deck: B, level: LEVEL2, seed: duo ? duo.sb : seed + 1 },
    figures = (l) => [...new Set(l.flatMap((id) => keysOfCard(C[id])))].map((k) => img(k, `a/${k}.webp`)),
    // only the first five cards of both sides have to be there, the other figures come while the match runs
    first = new K.Match(C, RULES, pa, pb).p.flatMap((q) => [...q.hand, q.q[0]]);
  await Promise.all([
    img('board', 'b/board.webp'),
    ...[0, 1, 2].map((i) => img('ride' + i, `b/ride${i}.webp`)),
    img('db', 'b/drape-blue.webp'),
    img('dr', 'b/drape-red.webp'),
    img('fx', 'f/fx.webp'),
    ...figures(first),
    ...[...A, ...B].map((id) => img('c' + C[id].n, thumb(C[id]))),
  ]);
  if (mine !== match) return;
  figures([...A, ...B]);
  g = new K.Match(C, RULES, pa, pb);
  g.log = [];
  g.decks = [A, B];
  plays = [];
  record = [];
  // every move of both sides goes through here: the thinking rival must hear all of them, and the result can be copied
  const go = g.play.bind(g);
  g.play = (s, id, l, u) => {
    const m = { t: g.t, s, id, l, aim: u ? u.id : 0 };
    if (s === 0 && !auto) learnPlay(id, l);
    if (!go(s, id, l, u)) return false;
    if (worker) plays.push(m);
    record.push(m);
    return true;
  };
  kos = combo = best = comboT = quake = 0;
  stat = { by: {}, minMine: 1, lostFirst: false, mine: 0 };
  fin = null;
  standIn = null;
  emo = [null, null];
  cracked = three();
  wasFull = nagged = false;
  $('energy').classList.remove('full');
  Snd.load(
    [...A, ...B]
      .flatMap((id) => {
        const c = C[id],
          n = String(c.n).padStart(2, '0');
        return c.trick ? ['t' + n, 'd' + n] : ['d' + n, 'h' + n];
      })
      .concat(['u_bouncer', 'u_marcher', 'u_phoenix']),
  );
  Snd.level(1);
  U = new Map();
  ghosts = [];
  fx = [];
  floats = [];
  closed = [null, null, null];
  hurt = three();
  shownHp = g.hp.map((a) => a.slice());
  sel = drag = held = hov = aimU = null;
  busy = false;
  spare = null;
  ask = 0;
  nextAsk = 6;
  hype = 1;
  acc = 0;
  bgC = null;
  hintsStart();
  notesStart();
  foe = null;
  if (!duo) rival(mine, pa, pb);
  me = auto ? new P.Pilot({ ...QUICK.w }, seed + 3) : null;
  $('wait').hidden = true;
  $('say').hidden = auto;
  running = true;
  paused = false;
  if (!auto) played++;
  cv.tabIndex = -1;
  cv.focus({ preventScroll: true }); // the Tab key goes on from here: Pause, the cards, the stages
  last = performance.now();
  Snd.play('count', { v: 0.7 });
  Snd.startMusic(0);
  tellLine('Break 2 of the 3 rides at the top', { ms: 3400, gold: true });
  hand();
  hud(true);
  tip();
  requestAnimationFrame(frame);
  if (document.hidden || !$('turn').hidden) pause(true);
}
function put(s, id, l, u) {
  return g.can(s, id, l) && g.play(s, id, l, u);
}
function step() {
  g.tick(g.t + 1);
  if (g.win !== null) return;
  if (foe) {
    if (g.t >= foe.next) foe.act(g, 1);
  } else if (worker && !busy && g.t >= nextAsk && g.energy(1) >= 1) {
    busy = true;
    askedAt = g.t;
    worker.postMessage({ n: ++ask, t: g.t, side: 1, plays: plays.splice(0) });
  } else if (worker && busy && g.t - askedAt > 60) {
    // a slow phone: no answer for six seconds. The same rival plays by instinct until the answer comes; only when nothing comes for 40 seconds somebody else steps in
    if (g.t - askedAt > 400) stepIn();
    else {
      if (!spare) (spare = new P.Pilot({ ...FOES[opts.foe].w }, seed + 11)).next = g.t;
      if (g.t >= spare.next) spare.act(g, 1);
    }
  }
  if (me && g.t >= me.next) {
    const h = g.p[0].hand.join();
    me.act(g, 0);
    if (g.p[0].hand.join() !== h) hand();
  }
}
let slow = 0;
function frame(now) {
  if (!running) return;
  requestAnimationFrame(frame);
  let dt = Math.min(250, now - last);
  last = now;
  if (F.pace) F.pace(dt);
  else {
    slow = Math.max(0, slow + (dt > 34 ? dt : -dt * 1.5));
    if (slow > 1600 && dpr > 1) {
      sharp = Math.max(1, dpr * 0.78);
      slow = 0;
      fit();
    }
  }
  if (!paused) {
    acc += dt;
    let n = 0;
    while (acc >= 100 && g.win === null && n < 4) {
      acc -= 100;
      n++;
      const h0 = g.p[0].hand.join();
      step();
      notes();
      events();
      if (g.p[0].hand.join() !== h0) hand();
    }
  }
  const m = g.mul();
  if (m !== hype) {
    hype = m;
    if (!F.step) {
      tellLine(`Hits on rides now count ×${m}`, { ms: 3200, gold: true });
      Snd.play(m > 2 ? 'last' : 'hype', { v: 0.6, duck: 0.8, top: 1 });
    } else F.step(m);
  }
  if (now - lastSync > 240) {
    lastSync = now;
    if (!paused) Snd.sync(g.t / 10 + acc / 1000);
  }
  draw(now);
  hud();
  if (g.win !== null && running) finish(now);
}
// the last moment plays on for a breath, then the result opens
function finish(now) {
  running = false;
  Snd.end(g.win < 0 ? 'tie' : auto || g.win === 0 ? 'win' : 'lose');
  $('emo').hidden = $('tip').hidden = true;
  $('say').hidden = true;
  const mine = match;
  setTimeout(
    () => {
      if (mine === match && g) over();
    },
    still || !fin ? 1300 : 2300,
  );
  const go = (t) => {
    if (mine !== match || !g || !$('end').hidden) return;
    draw(still ? t : now + (t - now) * (t - now < 1100 ? 0.5 : 1) - (t - now < 1100 ? 0 : 550));
    if ($('end').hidden) requestAnimationFrame(go);
  };
  requestAnimationFrame(go);
}
