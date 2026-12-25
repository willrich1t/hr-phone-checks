/* What happened in the match, in plain words: which ride fell when and to whom, why it ended, the best card, one tip, and a text to copy.
   notes() reads the events of every step before events() uses them up; it changes nothing in the match. */
'use strict';
let N = null;
const STAGE = ['left', 'middle', 'right'],
  cardOf = (id) => PARENT[id] || id,
  shown = (v) => Math.round(v / K.SHOW),
  many = (n, one, more) => `${n} ${n === 1 ? one : more || one + 's'}`;
function notesStart() {
  N = {
    fell: [
      [null, null, null],
      [null, null, null],
    ], // fell[side][stage] = {t, by}
    toRide: [0, 1].map(() => [{}, {}, {}]), // damage each card did to that side's ride
    done: [{}, {}], // damage each side's cards did, to fighters and rides, without what went to waste
    kos: [0, 0],
    combo: 0,
    comboT: -99,
    best: 0,
    hp: g.hp.map((a) => a.slice()),
    who: new Map(),
    low: 1,
    first: -1, // who lost the first ride
    bareT: [-99, -99, -99],
    bare: [0, 0, 0], // tenths of a second my ride was hit with nobody in front although a fighter was payable
    onRide: 0, // my Tricks that found no rival
    falls: 0, // fighters I dropped although the stage said "You fall in 3 s"
    greens: 0, // fighters I dropped where it said "You win here"
    answers: [0, 0, 0], // fighters I sent against rivals to a stage where nobody of mine stood, while all six rides stand
    apart: 0, // my Tricks on a stage without a fighter of mine, while one of them was fighting elsewhere
  };
}
// just before one of my cards is played
function notePlay(c, l) {
  const mine = (k) => g.army[0][k].length + g.booked[0][k];
  if (!c.trick) {
    const f = fateAt(c.id, l);
    N.falls += f === 'falls';
    N.greens += f === 'wins';
    if (!g.score[0] && !g.score[1] && g.army[1][l].length && !mine(l)) N.answers[l]++;
  } else if (!c.wide && c.target && g.army[1][l].length && !mine(l)) N.apart += [0, 1, 2].some((k) => g.open[k] && g.army[0][k].length && g.army[1][k].length);
}
function notes() {
  const rides = {},
    direct = new Map();
  for (const e of g.log) {
    if (e.k === 'swing') {
      const w = N.who.get(e.u);
      if (!w) continue;
      if (e.ride) (rides[`${1 - e.s}${e.l}`] = rides[`${1 - e.s}${e.l}`] || []).push([w.id, e.eff]);
      else N.done[e.s][w.id] = (N.done[e.s][w.id] || 0) + e.eff;
    } else if (e.k === 'ride' && e.why !== 'hit') (rides[`${e.s}${e.l}`] = rides[`${e.s}${e.l}`] || []).push([cardOf(e.by), e.n]);
    else if (e.k === 'dmg' && e.why !== 'hit') {
      if (!direct.has(e.u)) direct.set(e.u, []);
      direct.get(e.u).push(e);
    } else if (e.k === 'out') {
      N.kos[1 - e.s]++;
      if (e.s) {
        N.combo = g.t - N.comboT <= 16 ? N.combo + 1 : 1;
        N.comboT = g.t;
        N.best = Math.max(N.best, N.combo);
      }
    }
  }
  const mineOnRide = new Set(g.log.filter((e) => e.k === 'ride' && e.why === 'trick' && e.s === 1 && !C[e.by].cast.zone && !C[e.by].wide).map((e) => e.by));
  N.onRide += mineOnRide.size;
  for (const [u, list] of direct) {
    const w = N.who.get(u),
      all = list.reduce((a, e) => a + e.n, 0),
      k = w ? Math.min(1, w.left / all) : 1;
    for (const e of list) N.done[1 - e.s][cardOf(e.by)] = (N.done[1 - e.s][cardOf(e.by)] || 0) + e.n * k;
  }
  for (const key in rides) {
    const s = +key[0],
      l = +key[1],
      all = rides[key].reduce((a, x) => a + x[1], 0),
      k = Math.min(1, N.hp[s][l] / all);
    for (const [id, n] of rides[key]) {
      N.toRide[s][l][id] = (N.toRide[s][l][id] || 0) + n * k;
      N.done[1 - s][id] = (N.done[1 - s][id] || 0) + n * k;
    }
    if (!s && rides[key].some(([id]) => !C[id].raid)) {
      const need = Math.min(99, ...g.p[0].hand.filter((i) => !C[i].trick && g.room(0, l) >= C[i].count).map((i) => C[i].cost));
      if (g.open[l] && !g.army[0][l].length && !g.booked[0][l] && g.energy(0) >= need && g.t - N.bareT[l] >= 10) {
        N.bare[l] += 10;
        N.bareT[l] = g.t;
      }
    }
  }
  for (const e of g.log)
    if (e.k === 'close')
      for (let s = 0; s < 2; s++)
        if (g.hp[s][e.l] <= 0) {
          const top = Object.entries(N.toRide[s][e.l]).sort((a, b) => b[1] - a[1])[0];
          N.fell[s][e.l] = { t: g.t, by: top ? top[0] : null };
          if (N.first < 0 && e.w < 2) N.first = s;
        }
  N.hp = g.hp.map((a) => a.slice());
  N.who.clear();
  for (let s = 0; s < 2; s++)
    for (let l = 0; l < 3; l++) {
      if (g.open[l] && !s) {
        N.low = Math.min(N.low, g.hp[0][l] / g.max[0]);
      }
      for (const u of g.army[s][l]) N.who.set(u.id, { id: cardOf(u.c.id), left: u.hp + u.sh });
    }
}
// ---- the words
const clockAt = (t) => mmss(Math.round(t / 10));
function whyText() {
  const w = g.win,
    [x, y] = g.score,
    left = [g.left(0), g.left(1)].map((v) => v.toLocaleString('en')),
    a = auto ? 'Blue' : 'You',
    b = auto ? 'Red' : 'Your rival',
    who = w === 0 ? a : b,
    health = w < 0 ? `Ride health was exactly equal${x ? ' too' : ''}.` : `${who} had more ride health left: ${left[w]} to ${left[1 - w]}.`;
  if (g.why === 'two') {
    if (g.by === 'rides') return Math.min(x, y) >= RULES.need ? `Rides fell on both sides at once. ${who} broke more: ${Math.max(x, y)} to ${Math.min(x, y)}.` : `${who} broke ${Math.max(x, y)} rides first.`;
    return `Both broke ${x} rides at the same moment. ${health}`;
  }
  if (g.by === 'rides') return `Time was up. ${who} broke more rides: ${Math.max(x, y)} to ${Math.min(x, y)}.`;
  return `Time was up${x ? ` with ${x} to ${y} rides` : ' and no ride was broken'}. ${health}`;
}
// one short line per stage, also read aloud
function stageText(l) {
  const mine = N.fell[0][l],
    theirs = N.fell[1][l],
    by = (f) => (f.by ? ` to ${C[f.by].name}` : '');
  const [a, b] = auto ? ['Blue’s', 'Red’s'] : ['Your', 'The rival’s'];
  const o = [];
  if (theirs) o.push(`${b} ${STAGE[l]} ride fell after ${clockAt(theirs.t)}${by(theirs)}.`);
  if (mine) o.push(`${a} ${STAGE[l]} ride fell after ${clockAt(mine.t)}${by(mine)}.`);
  return o.join(' ');
}
const swept = () => g.win === 0 && g.score[0] >= RULES.need && !g.score[1];
function awards() {
  const [x, y] = g.score,
    a = [];
  if (g.win !== 0) {
    if (N.best > 2) a.push(N.best === 3 ? 'Triple knockout' : `${N.best} in one go`);
    if (g.win === 1 && x === 1 && [0, 1, 2].some((l) => g.open[l] && g.hp[1][l] < g.max[1] * 0.15)) a.push('So close');
    return a;
  }
  const sweep = swept();
  if (sweep && g.hp[0].every((v) => v >= g.max[0])) a.push('Not a scratch');
  else if (sweep) a.push('Clean sweep');
  if (N.first === 0) a.push('Comeback');
  if (N.low < 0.1) a.push('Close call');
  if (g.why === 'two' && g.t <= 750) a.push('Lightning win');
  if (N.best > 2) a.push(N.best === 3 ? 'Triple knockout' : `${N.best} in one go`);
  return a.slice(0, 3);
}
// one tip that fits what happened: the clearest lost chance wins; nothing when there was none
let told = store.get('combat-s-told', ''); // the kind of the last tip
function tipText() {
  const p = g.p[0],
    waste = Math.floor(p.leak / g.E),
    firstPlay = record.find((m) => m.s === 0),
    o = [],
    say1 = (k, v, x) => o.push([v, x, k]);
  const bare = N.bare.map((v, k) => (Math.round(v / 10) >= 4 ? v * (N.fell[0][k] ? 1.6 : N.fell[1][k] ? 0.5 : 1) : 0)), // a ride that fell counts more, a stage that was won less
    l = bare.indexOf(Math.max(...bare)),
    sec = Math.round(N.bare[l] / 10);
  if (sec >= 4) say1('bare', bare[l] / 10, `Your ${STAGE[l]} ride took hits for ${sec} seconds with nobody in front. Put a fighter there sooner.`);
  if (waste >= 3) say1('waste', waste * 1.4, `${waste} Energy went to waste because the bar was full. Play a card before it reaches ${RULES.cap}.`);
  if (firstPlay && firstPlay.t > 120) say1('late', firstPlay.t / 10 - 4, `Your first card came after ${Math.round(firstPlay.t / 10)} seconds. An early fighter hits for free.`);
  if (N.onRide >= 2) say1('onride', N.onRide * 3, `${N.onRide} of your Tricks hit only a ride. They do more when you drop them on rivals.`);
  if (g.win !== 0 && N.falls >= 2) say1('falls', N.falls * 4, `${N.falls === 2 ? 'Twice' : N.falls + ' times'} you dropped a fighter where it said “You fall”. Drop it where it says “${WIN}”.`);
  if (g.win !== 0 && N.apart >= 2) say1('apart', N.apart * 3, `${N.apart} of your Tricks fell where no fighter of yours stood. Drop them where your fighter needs help.`);
  for (let k = 0; k < 3; k++) {
    const f = N.fell[0][k];
    if (f && f.by && C[f.by].raid) say1('raid', 9, `${C[f.by].name} runs past your fighters. Drop a Trick on it as soon as it lands.`);
  }
  // the second loss in a row against one of the first five rivals: the ready deck that is kind to beginners
  const kind = Object.values(DECKS).find((d) => d.tag === 'Easy to play');
  if (g.win === 1 && kind && opts.deck !== kind.key && TIERS.indexOf(opts.foe) < 5 && /^lost/.test(past[past.length - 1] || '')) say1('kind', 30, `Try the deck “${kind.name}”. It is easy to play.`);
  const cost = g.decks[0].reduce((a, i) => a + C[i].cost, 0) / 8;
  if (g.win !== 0 && opts.deck === 'own' && cost >= 3.8) say1('dear', 5, `Your deck costs ${cost.toFixed(1)} Energy a card. One or two cheaper cards help you answer in time.`);
  if (g.win !== 0 && !p.tricks && g.decks[0].some((i) => C[i].trick)) say1('notrick', 6, 'You played no Trick. One Trick on several rivals can turn a stage.');
  // who has learned the green words: letting one stage go is the next big step (worth 39 matches of 100 to a good player)
  if (g.win === 1 && learned.has('win') && N.answers.every((v) => v)) say1('three', 40, 'You answered on all three stages. Give up a stage to win two.');
  if (g.win === 1) say1('watch', 1, 'Watch the rival’s Energy: right after a dear card it cannot answer you on another stage.');
  o.sort((a, b) => b[0] - a[0]);
  const tip = o.find((x) => x[2] !== told) || o[0]; // not the same advice twice in a row, when there is another one
  if (!tip || (g.win === 0 && tip[0] < 8)) return '';
  store.set('combat-s-told', (told = tip[2]));
  return tip[1];
}
// who has won everything gets no advice, only what they did well: every second time at most, and only when it is true
function wellText() {
  const say = N.greens >= 3 && told !== 'well';
  store.set('combat-s-told', (told = say ? 'well' : ''));
  return say ? `You dropped ${N.greens} fighters where it said “${WIN}”. Keep doing that.` : '';
}
const rivalName = () => (standIn ? `${standIn} (${FOES[opts.foe].name} could not load)` : FOES[opts.foe].name);
let beaten = [].concat(store.get('combat-s-beaten', [])), // rivals won against, shown with a star in the menu
  goNext = null,
  past = store.get('combat-s-past', []); // the last ten matches in a few words, only on this device
if (!Array.isArray(past)) past = [];
function over() {
  const w = g.win,
    end = $('end');
  if (!Snd.ends) Snd.play(w < 0 ? 'tie' : w === 0 || auto ? 'win' : 'lose', { v: 0.6, top: 1 });
  $('endt').textContent = w < 0 ? 'Draw' : auto ? (w === 0 ? 'Blue wins' : 'Red wins') : w === 0 ? 'You win!' : 'You lose';
  end.className = 'sheet ' + (w === 0 ? 'won' : w === 1 && !auto ? 'lost' : '');
  $('ends').textContent = whyText();
  // the three stages, as they stood on the board
  $('stages').innerHTML = [0, 1, 2]
    .map((l) => {
      const a = N.fell[1][l],
        b = N.fell[0][l],
        k = a && b ? 'both' : a ? 'won' : b ? 'lost' : 'open',
        f = a || b,
        c = f && f.by ? C[f.by] : null,
        head = { both: 'Both broke', won: auto ? 'Blue broke it' : 'You broke it', lost: auto ? 'Red broke it' : 'Yours fell', open: 'Still open' }[k];
      return `<div class="${k}" aria-label="${stageText(l) || STAGE[l] + ' stage still open'}"><img class="ride" src="b/ride${l}.webp" alt=""><b>${head}</b>${
        f
          ? `<u>after ${clockAt(f.t)}</u><span${c && /\S{12}/.test(c.name) ? ' class="long"' : ''}>${c ? `<img src="${thumb(c)}" alt="">${c.name}` : ''}</span>`
          : `<u>${[g.hp[0][l], g.hp[1][l]].map((v) => `<i>${Math.max(1, shown(v)).toLocaleString('en')}</i>`).join(' : ')}</u><span>${auto ? 'Blue’s : Red’s' : 'yours : rival’s'}</span>`
      }</div>`;
    })
    .join('');
  $('aw').innerHTML = (auto ? [] : awards()).map((x, i) => `<b style="animation-delay:${0.15 + i * 0.18}s">${x}</b>`).join('');
  const side1 = auto && w === 1 ? 1 : 0,
    top = Object.entries(N.done[side1]).sort((a, b) => b[1] - a[1])[0],
    c = top && C[top[0]];
  $('mvp').innerHTML = c && shown(top[1]) > 0
    ? `<img src="${thumb(c)}" alt=""><span>${auto || w === 0 ? 'Star of the match' : 'Your best card'}<br><b>${c.name}</b><br>did ${shown(top[1]).toLocaleString('en')} damage</span>`
    : '';
  const clean = swept(),
    t = auto || duo ? '' : clean ? wellText() : tipText();
  $('tip1').innerHTML = t ? `<b>${clean ? 'Well done' : 'Tip'}</b> ${t}` : '';
  $('tip1').hidden = !t;
  let nx = null;
  if (!auto && !duo) {
    opts.row = w === 0 ? (opts.row || 0) + 1 : 0;
    if (w === 0) nx = TIERS[TIERS.indexOf(opts.foe) + 1] || (LEVEL2 < 15 ? '+' : null);
    save();
    if (w === 0 && !beaten.includes(opts.foe)) store.set('combat-s-beaten', (beaten = [...beaten, opts.foe]));
    past = [...past, `${w < 0 ? 'draw' : w ? 'lost' : 'won'} ${g.score.join(':')} v ${rivalName()} ${clockAt(g.t)}`].slice(-10);
    store.set('combat-s-past', past);
  }
  $('endr').textContent = duo ? '' : `${auto ? 'Red was' : 'Rival:'} ${rivalName()}${auto || (LEVEL === 9 && LEVEL2 === 9) ? '' : `, card levels ${LEVEL} and ${LEVEL2}`}. ${opts.row > 1 && !auto ? opts.row + ' wins in a row.' : ''}`;
  say(`${$('endt').textContent}. ${$('ends').textContent} ${[0, 1, 2].map(stageText).join(' ')} ${t}`);
  if (!auto && w === 0 && N.best > 2) Snd.play('stars', { v: 0.4, wait: 0.6 });
  goNext = nx;
  $('next1').hidden = !nx;
  $('next1').textContent = nx === '+' ? `${FOES[opts.foe].name} with level ${LEVEL2 + 1} cards` : nx ? `Next rival: ${FOES[nx].name}` : '';
  $('again').textContent = auto ? 'Watch another' : 'Play again';
  $('again').className = nx ? 'ghostb' : 'go';
  $('copy').textContent = 'Copy my results';
  end.hidden = false;
  end.scrollTop = 0;
  (nx ? $('next1') : $('again')).focus({ preventScroll: true });
}
// ---- a text that colleagues can send. The last line holds the whole match, so it can be played again exactly
function replayCode() {
  const d = (k) => g.decks[k].map((i) => C[i].n).join('.') + '@' + (k ? LEVEL2 : LEVEL);
  return `s${seed}${duo ? '/' + duo.sb : ''} a${d(0)} b${d(1)} p${record.map((m) => `${m.t}${m.s ? 'b' : 'a'}${C[m.id].n}${'lmr'[m.l]}${m.aim || ''}`).join(',')}`;
}
function resultText() {
  const [x, y] = g.score,
    names = (k) => g.decks[k].map((i) => C[i].name).join(', '),
    mine = record.filter((m) => !m.s),
    head = auto ? 'Watched a match' : g.win === 0 ? 'I won' : g.win === 1 ? 'I lost' : 'Draw',
    top = Object.entries(N.done[0]).sort((a, b) => b[1] - a[1])[0];
  return [
    `Hype Rivals Combat S, version ${VERSION}`,
    `${head} ${x} to ${y}${duo ? '' : ` against ${rivalName()}`} after ${clockAt(g.t)}`,
    whyText(),
    ...[0, 1, 2].map(stageText).filter(Boolean),
    `My deck: ${duo ? '' : (DECKS[opts.deck] || {}).name + ', '}level ${LEVEL} (${names(0)})`,
    `Rival’s deck: level ${LEVEL2} (${names(1)})`,
    `I played ${many(mine.length, 'card')}, ${g.p[0].tricks} of them Tricks, the first after ${mine[0] ? clockAt(mine[0].t) : 'never'}. ${many(Math.floor(g.p[0].leak / g.E), 'Energy', 'Energy')} wasted.${top ? ` Best card: ${C[top[0]].name}, ${shown(top[1]).toLocaleString('en')} damage.` : ''}`,
    past.length > 1 && !auto && !duo ? `My last matches: ${past.join(', ')}` : '',
    `Replay: ${replayCode()}`,
  ]
    .filter(Boolean)
    .join('\n');
}
async function copyResult() {
  const t = resultText();
  let ok = false;
  try {
    await navigator.clipboard.writeText(t);
    ok = true;
  } catch (e) {}
  const box = $('copied');
  if (!ok) {
    box.hidden = false;
    box.value = t;
    box.focus();
    box.select();
    try {
      ok = document.execCommand('copy');
    } catch (e) {}
  }
  box.hidden = ok;
  $('copy').textContent = ok ? 'Copied. Paste it anywhere' : 'Select the text above and copy it';
  say($('copy').textContent);
}
