/* Everything around the match: menu, decks, deck maker, sound, emotes, buttons. Loaded last, so it also starts the page. */
'use strict';
const save = () => store.set('combat-s', opts);
// ---- three switches, the same in the settings and in the pause: sound, vibration, motion
const SM = [
  ['all', 'Sound on'],
  ['fx', 'Effects only'],
  ['off', 'Sound off'],
];
document.querySelectorAll('.sw').forEach(
  (b) =>
    (b.innerHTML = `<button class="ghostb mute"></button>${!window.Buzz || Buzz.can ? '<button class="ghostb vib"></button>' : ''}<button class="ghostb mot"></button>`),
);
let vibes = store.get('combat-s-vibes', true); // only until fx.js brings its own Buzz
if (!window.Buzz) window.Buzz = { get on() { return vibes; }, can: !!navigator.vibrate, set: (v) => store.set('combat-s-vibes', (vibes = v)) };
function paintSwitches() {
  const t = (k, x) => document.querySelectorAll(k).forEach((b) => (b.textContent = x));
  t('.mute', (SM.find((x) => x[0] === Snd.mode) || SM[0])[1]);
  t('.vib', Buzz.on ? 'Vibration on' : 'Vibration off');
  t('.mot', still ? 'Motion: less' : 'Motion: full');
  for (const b of $('music').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.m === Snd.music);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('.mute, .vib, .mot');
  if (!b) return;
  if (b.classList.contains('mute')) {
    const m = SM[(SM.findIndex((x) => x[0] === Snd.mode) + 1) % 3][0];
    Snd.setMode(m);
    soundSet();
    if (m === 'all' && running && !paused) Snd.startMusic(g.t / 10 + acc / 1000);
  } else if (b.classList.contains('vib')) {
    Buzz.set(!Buzz.on);
    if (Buzz.on) buzz(30);
  } else setStill(!still);
  paintSwitches();
});
// what plays: the released game's music, the new tunes, or none (sound.js brings the tunes and remembers the choice)
function soundSet() {
  mute = Snd.mode === 'off';
  store.set('combat-s-sound', Snd.mode);
}
$('music').hidden = !Snd.setMusic;
$('music').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b || b.getAttribute('aria-pressed') === 'true') return; // "Off" with all sound off must not bring the effects back
  Snd.setMusic(b.dataset.m);
  soundSet();
  paintSwitches();
};
$('calm').hidden = !phoneCalm;
$('chsets').onclick = () => open1('sets');
$('setx').onclick = () => open1('menu', $('chsets'));
// ---- pause, by hand and by itself
$('pause').onclick = () => pause();
$('resume').onclick = () => pause(false);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause(true);
});
if ('IntersectionObserver' in window)
  new IntersectionObserver((l) => {
    if (l[l.length - 1].intersectionRatio < 0.35) pause(true); // scrolled down to the rules: the match waits
  }, { threshold: [0, 0.35, 0.7] }).observe($('fit'));
// the Tab key goes round inside a running match; P pauses it and opens the way out
addEventListener('keydown', (e) => {
  if (e.key !== 'Tab' || !running || paused) return;
  const all = [...$('fit').querySelectorAll('button')].filter((b) => !b.disabled && b.getClientRects().length),
    i = all.indexOf(document.activeElement),
    out = !$('fit').contains(document.activeElement);
  if (!all.length || !(out || (e.shiftKey ? i <= 0 : i === all.length - 1))) return;
  e.preventDefault();
  all[e.shiftKey && !out ? all.length - 1 : 0].focus({ preventScroll: true });
});
// ---- emotes: the six the game already gives every player
const EM = ['hello', 'laugh', 'wow', 'well_played', 'cry', 'thanks'];
function emote(s, k) {
  const n = performance.now();
  if (emo[s] && n - emo[s].t < 1500) return;
  emo[s] = { k, t: n };
  img('e_' + k, `e/${k}.webp`);
  if (!(s && mute)) Snd.play('e_' + k, { v: s ? 0.4 : 0.55 });
}
let foeSays = 0;
function foeMood(k, p) {
  const n = performance.now(),
    mine = match;
  if (auto || n - foeSays < 9000 || Math.random() > p) return;
  foeSays = n;
  setTimeout(
    () => {
      if (mine === match && g && running) emote(1, k);
    },
    500 + Math.random() * 700,
  );
}
$('emo').innerHTML = EM.map((k) => `<button data-k="${k}" aria-label="${k.replace('_', ' ')}"><i style="background-image:url(e/${k}.webp)"></i></button>`).join('');
$('emo').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b && running && !auto) {
    wake();
    emote(0, b.dataset.k);
    $('emo').hidden = true;
    if (b.dataset.k === 'hello') foeMood('hello', 0.8);
  }
});
$('say').onclick = () => {
  $('emo').hidden = !$('emo').hidden || !running || auto;
};
// ---- the menu
const SHEETS = ['menu', 'sets', 'decksheet', 'maker', 'wait', 'end', 'hold'];
// opens one sheet and closes the others. The keyboard goes along: to `to`, or to the first button of the sheet
const open1 = (k, to) => {
  for (const s of SHEETS) $(s).hidden = s !== k;
  $(k).scrollTop = 0;
  const e = to || $(k).querySelector('button:not([hidden]):not(:disabled)');
  if (e) e.focus({ preventScroll: true });
};
function menu() {
  match++;
  dropWorker();
  running = paused = false;
  sel = drag = null;
  g = null;
  auto = false;
  msg = hint = null;
  strip();
  document.body.classList.remove('playing');
  for (const k of ['emo', 'tip', 'demo', 'ghost', 'say', 'turn']) $(k).hidden = true;
  Snd.stopMusic(0.3);
  $('cards').innerHTML = '';
  $('next').innerHTML = '';
  picks();
  open1('menu', $('go'));
  blocked();
}
const thumbs = (ids) => ids.map((i) => `<img src="${thumb(C[i])}" alt="${C[i].name}" title="${C[i].name}. ${X.lines(C[i], ZL)}">`).join('');
const summary = (ids) => {
  const d = ids.map((i) => C[i]),
    tr = d.filter((c) => c.trick).length,
    av = d.length ? d.reduce((a, c) => a + c.cost, 0) / d.length : 0;
  return `${many(d.length - tr, 'fighter')}, ${many(tr, 'Trick')}, average price ${av.toFixed(1)}`;
};
function picks() {
  const saved = OWN(),
    fault = saved && deckFault(saved);
  if (!DECKS[opts.deck]) opts.deck = SAMPLES[0];
  setLevels(opts.me, opts.them);
  const d = DECKS[opts.deck];
  $('dname').textContent = d.name;
  $('dinfo').innerHTML = thumbs(d.ids);
  $('dsum').textContent = fault && opts.wantOwn ? `Your own deck needs a change: ${fault.toLowerCase()}.` : `${summary(d.ids)}.`;
  $('own').textContent = saved ? 'Edit my deck' : 'Make your own';
  $('foes').style.setProperty('--n', TIERS.length < 6 ? TIERS.length : Math.ceil(TIERS.length / 2));
  $('foes').innerHTML = TIERS.map((k) => `<button data-k="${k}" class="${opts.foe === k ? 'on' : ''}${beaten.includes(k) ? ' beat' : ''}" aria-pressed="${opts.foe === k}">${FOES[k].name}</button>`).join(''); // a star: you have won against this one
  $('fline').textContent = FOES[opts.foe].line || '';
  for (const [k, v] of [
    ['lva', opts.me],
    ['lvb', opts.them],
  ]) {
    $(k).value = v;
    $(k + 't').textContent = v;
  }
}
for (const [k, o] of [
  ['lva', 'me'],
  ['lvb', 'them'],
])
  $(k).oninput = () => {
    opts[o] = +$(k).value;
    $(k + 't').textContent = opts[o];
    setLevels(opts.me, opts.them);
    save();
  };
$('foes').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (opts.foe !== b.dataset.k) opts.row = 0;
  opts.foe = b.dataset.k;
  save();
  $('foes').querySelectorAll('button').forEach((x) => {
    x.classList.toggle('on', x === b);
    x.setAttribute('aria-pressed', x === b);
  });
  $('fline').textContent = FOES[opts.foe].line || '';
});
$('hintsnew').onclick = () => {
  forgetHints();
  $('hintsnew').textContent = 'The hints are back';
};
// ---- choosing a deck
$('chdeck').onclick = () => {
  const row = (d) =>
    `<button data-k="${d.key}" class="${opts.deck === d.key ? 'on' : ''}" aria-pressed="${opts.deck === d.key}">${d.tag ? `<i>${d.tag}</i>` : ''}<b>${d.name}</b> <small>${d.idea}</small><span>${thumbs(d.ids)}</span></button>`;
  $('decks').innerHTML =
    (DECKS.own ? row(DECKS.own) : '') +
    SAMPLES.map((k) => row(DECKS[k])).join('') +
    '<h4>Hard to beat: the strongest decks we found</h4>' +
    Object.values(DECKS)
      .filter((d) => d.pick)
      .map(row)
      .join('');
  const on = $('decks').querySelector('.on');
  open1('decksheet', on);
  if (on) on.scrollIntoView({ block: 'nearest' });
};
$('decks').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  opts.deck = b.dataset.k;
  opts.wantOwn = b.dataset.k === 'own';
  save();
  picks();
  open1('menu', $('chdeck'));
});
$('deckx').onclick = () => open1('menu', $('chdeck'));
// ---- the deck maker. The eight stand in a fixed row; a ninth card asks which one it should replace
let bag = [],
  ninth = null;
const bagInfo = (c) => {
  const f = X.fine(c, ZL);
  $('bagc').innerHTML = `${cardLine(c, ZL)}${f ? ` <small>${f}</small>` : ''}`;
};
function bagPaint() {
  const fault = deckFault(bag);
  $('bagt').textContent = ninth ? `${C[ninth].name}: which card goes out?` : bag.length < 8 ? `Your deck: ${bag.length} of 8` : fault || 'Your deck is ready';
  $('bags').textContent = bag.length ? summary(bag) : 'Tap a card to add it';
  $('slots').classList.toggle('ask', !!ninth);
  [...$('slots').children].forEach((b, i) => {
    const c = C[bag[i]],
      k = c ? c.id : '';
    if (b.dataset.id !== k) {
      b.dataset.id = k;
      b.innerHTML = c ? cardFace(c, ZL, { plain: 1 }) : '';
    }
    b.disabled = !c;
    b.setAttribute('aria-label', c ? (ninth ? `Replace ${c.name}` : `Take out ${c.name}`) : 'Empty place');
  });
  for (const b of $('pick').children) {
    const on = bag.includes(b.dataset.id);
    b.classList.toggle('on', on);
    b.classList.toggle('new', b.dataset.id === ninth);
    b.setAttribute('aria-pressed', on);
  }
  $('bagok').disabled = !!fault;
}
$('slots').innerHTML = Array.from({ length: 8 }, () => '<button></button>').join('');
$('own').onclick = () => {
  bag = (OWN() || DECKS[opts.deck].ids).slice();
  ninth = null;
  open1('maker');
  $('pick').innerHTML = Object.values(C)
    .filter((c) => c.n > 0)
    .sort((a, b) => a.cost - b.cost || a.trick - b.trick || a.n - b.n)
    .map((c) => `<button data-id="${c.id}" class="${c.trick ? 'trick' : ''}" aria-label="${c.name}, costs ${c.cost}. ${X.lines(c, ZL)}">${cardFace(c, ZL, { lazy: 1 })}</button>`)
    .join('');
  $('pick').scrollTop = 0;
  $('pick').firstElementChild.focus({ preventScroll: true });
  $('bagc').textContent = 'Tap a card to read it and add it. Tap again to take it out.';
  bagPaint();
};
$('pick').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const id = b.dataset.id;
  if (id === ninth) ninth = null;
  else if (bag.includes(id)) {
    bag = bag.filter((x) => x !== id);
    ninth = null;
  } else if (bag.length < 8) bag.push(id);
  else ninth = id;
  bagInfo(C[id]);
  bagPaint();
});
$('slots').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || !b.dataset.id) return;
  const i = bag.indexOf(b.dataset.id);
  if (ninth) {
    bag[i] = ninth;
    bagInfo(C[ninth]);
    ninth = null;
  } else {
    bagInfo(C[bag[i]]);
    bag.splice(i, 1);
  }
  bagPaint();
});
$('bagx').onclick = () => {
  picks();
  open1('menu', $('own'));
};
$('bagok').onclick = () => {
  if (deckFault(bag)) return;
  store.set('combat-s-deck', bag);
  ownDeck();
  opts.deck = 'own';
  opts.wantOwn = true;
  save();
  picks();
  open1('menu', $('go'));
};
// ---- buttons
$('retry').onclick = () => start();
$('waitx').onclick = () => menu();
$('go').onclick = () => {
  auto = false;
  start();
};
$('watch').onclick = () => {
  auto = true;
  start();
};
$('again').onclick = () => start();
$('next1').onclick = () => {
  if (goNext === '+') opts.them = Math.min(15, LEVEL2 + 1);
  else if (goNext) opts.foe = goNext;
  goNext = null;
  save();
  start();
};
$('change').onclick = () => menu();
$('quit').onclick = () => menu();
$('copy').onclick = () => copyResult();
// ---- start of the page
{
  const o = store.get('combat-s', null);
  if (o && typeof o === 'object') {
    if (DECKS[o.deck]) opts.deck = o.deck;
    opts.wantOwn = !!o.wantOwn || o.deck === 'own';
    if (FOES[o.foe]) opts.foe = o.foe;
    for (const k of ['me', 'them']) if (o[k] >= 1 && o[k] <= 15) opts[k] = Math.round(o[k]);
    opts.row = o.row | 0;
  }
  const m = store.get('combat-s-sound', 'all');
  if (SM.some((x) => x[0] === m) && m !== Snd.mode) {
    Snd.setMode(m);
    mute = m === 'off';
  }
  paintSwitches();
}
picks();
fit();
new ResizeObserver(fit).observe($('fit').parentElement);
img('board', 'b/board.webp').then(() => {
  if (g) return;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  paintPark(cx);
});
window.__s = {
  get g() {
    return g;
  },
  get U() {
    return U;
  },
  get N() {
    return N;
  },
  get record() {
    return record;
  },
  tryPlay,
  LX,
  opts,
  learned,
  start,
  pause,
  resultText: () => resultText(),
  set auto(v) {
    auto = v;
  },
};
