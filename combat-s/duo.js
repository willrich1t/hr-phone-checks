/* Two people play each other: on two devices over a direct connection (link.js), or on one screen. Loaded last. It wraps a few functions of the page and brings its own sheets. */
'use strict';
const Two = (() => {
  const L = window.CombatLink,
    HOME = 'https://willrich1t.github.io/hr-phone-checks/combat-s/',
    VER = K.hash(JSON.stringify(RULES) + JSON.stringify(LIST) + K.Match + L.Lockstep) & 0xffff,
    now = () => performance.now(),
    rnd = () => (crypto.getRandomValues ? crypto.getRandomValues(new Uint32Array(1))[0] : Math.floor(Math.random() * 4294967296)) >>> 0,
    clock = (t) => Math.floor(t / 600) + ':' + String(Math.floor(t / 10) % 60).padStart(2, '0'),
    el = (html, box) => {
      const d = document.createElement('div');
      d.innerHTML = html;
      const e = d.firstElementChild;
      (box || $('game')).append(e);
      return e;
    };
  let kind = null, // 'link': two devices. 'table': one screen. null: against the computer
    view = null, // which of my sheets is open
    busyStart = false;
  const sheet = el('<div id="duo" class="sheet" hidden role="dialog" aria-label="Two players"></div>'),
    note = el('<div id="dnote" hidden role="status"></div>');
  const show = (name, html) => {
    const again = view === name && document.activeElement && document.activeElement.dataset.do;
    view = name;
    sheet.hidden = !name;
    sheet.dataset.view = name || '';
    if (name) sheet.innerHTML = html;
    for (const b of sheet.querySelectorAll('[data-do]')) b.onclick = () => acts[b.dataset.do](b);
    const to = name && ((again && sheet.querySelector(`[data-do=${again}]`)) || sheet.querySelector('.go:not(:disabled), button:not(:disabled)'));
    if (to) to.focus({ preventScroll: true });
    sheet.scrollTop = 0;
  };
  const hint = (t) => {
    if (note.textContent !== t) note.textContent = t;
    note.hidden = !t;
  };
  const deckOf = (k) => (DECKS[k] || DECKS[SAMPLES[0]]).ids,
    chips = (k, side) =>
      `<div class="chips" data-side="${side || 0}">${Object.entries(DECKS)
        .map(([q, d]) => `<button data-do="deck" data-k="${q}" class="${q === k ? 'on' : ''}" aria-pressed="${q === k}">${d.name}</button>`)
        .join('')}</div>`,
    faces = (k) => `<div class="faces">${deckOf(k).map((i) => `<img src="${thumb(C[i])}" alt="${C[i].name}" title="${C[i].name}">`).join('')}</div>`;
  const copy = async (text, b, done) => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (e) {
      const t = document.createElement('textarea');
      t.value = text;
      document.body.append(t);
      t.select();
      try {
        ok = document.execCommand('copy');
      } catch (x) {}
      t.remove();
    }
    const was = b.textContent;
    b.textContent = ok ? done || 'Copied' : 'Hold the text above to copy it';
    setTimeout(() => (b.textContent = was), 1800);
  };

  // ------------------------------------------------------------------ two devices
  let line = null, // the connection
    code = '', // my own code, an invitation or an answer
    role = '', // 'host' invited, 'guest' answered
    net = null, // the running match (Lockstep)
    pace = new L.Pace(),
    round = 0, // number of the running match, 0 = none
    you = null, // the last word of the other device: {n, r, k, lv, m, q}
    heard = 0,
    echo = null,
    sent = 0,
    said = [0, ''], // my last emote: count and name
    saw = 0,
    stuck = 0, // since when the match has been waiting
    met = 0, // matches already played together
    wins = [0, 0],
    log = { stalls: 0, trips: [] },
    lag = null; // tests only: (text, send) => ...
  const me = { n: rnd(), deck: opts.deck, r: 0 };
  const nums = (ids) => ids.map((i) => C[i].n),
    byNum = Object.fromEntries(Object.values(C).filter((c) => c.n > 0).map((c) => [c.n, c.id])),
    named = (ns) => {
      const d = Array.isArray(ns) ? ns.map((n) => byNum[n]) : [];
      return deckFault(d) ? null : d;
    };
  const send = () => {
    if (!line || !line.up) return;
    const t = now(),
      p = { v: VER, n: me.n, r: me.r, k: nums(deckOf(me.deck)), lv: LEVEL, m: round, q: paused || document.hidden ? 1 : 0, p: Math.round(t), x: said };
    if (echo) p.e = [echo[0], Math.round(t - echo[1])];
    if (round && net && net.live) p.g = net.out();
    if (round && net && net.live && you && you.n !== net.mate) p.o = { ...net.give(), m: round }; // the other device has lost the match: here it is
    sent = t;
    const s = JSON.stringify(p);
    lag ? lag(s, (x) => line && line.send(x)) : line.send(s);
  };
  const packet = (s) => {
    let p;
    try {
      p = JSON.parse(s);
    } catch (e) {
      return;
    }
    const t = now();
    if (p.bye) return left();
    if (!p || !p.n) return;
    if (p.v !== VER) return show('ver', `<h1>Different versions</h1><p>One of you has an older copy of this page. Load it again on both devices, then invite again.</p><button class="ghostb" data-do="leave">Back</button>`);
    heard = t;
    if (!echo || p.p > echo[0]) echo = [p.p, t];
    if (p.e) {
      const trip = t - p.e[0] - p.e[1];
      if (trip >= 0 && trip < 20000) pace.trip(trip);
    }
    const first = !you || you.n !== p.n,
      was = you;
    you = p;
    if (first) {
      saw = p.x[0];
      if (!round && !p.o) lobby();
    }
    if (!round && p.o) return adopt(p.o); // not only in the first packet: the other one has to hear me first
    if (p.x[0] > saw) {
      saw = p.x[0];
      if (EM.includes(p.x[1])) emoteOf(1, p.x[1]);
    }
    if (net && round && p.m === round) net.mate = p.n; // it has the match again
    if (net && round && g && g.win === null && /^(host|guest)/.test(view || '')) show(null);
    if (p.g && net && p.m === round) {
      net.take(p.g);
      if (net.live) pace.at(p.g.t, t);
    }
    if (me.r > round && p.r === me.r && (!round || !net || net.g.win !== null)) begin(me.r);
    else if (view === 'lobby' && (!was || was.r !== p.r || was.k.join() !== p.k.join())) lobby();
  };
  const seedOf = (r, host) => K.hash('two', Math.min(me.n, you.n), Math.max(me.n, you.n), r, host ? 1 : 2);
  async function begin(r) {
    const mine = role === 'host',
      B = named(you.k);
    if (!B) return;
    round = r;
    const set = { A: deckOf(me.deck), B, sa: seedOf(r, mine), sb: seedOf(r, !mine), level: role === 'host' ? LEVEL : you.lv };
    net = new L.Lockstep(C, RULES, set, mine);
    net.mate = you.n;
    await open(set);
  }
  // a match that was running before this page was loaded again
  async function adopt(o) {
    net = L.Lockstep.from(C, RULES, o);
    net.mate = you.n;
    net.upTo = o.t;
    round = me.r = o.m;
    await open(net.set);
  }
  async function open(set) {
    duo = { ...set };
    auto = false;
    show(null);
    const mine = net;
    busyStart = true;
    const p = start0();
    busyStart = false;
    await p;
    if (net !== mine || !g || !running) return;
    attach();
    pace.begin();
    mine.want = mine.delay = pace.want;
    mine.live = true;
    stuck = 0;
    send();
  }
  // the page plays on this device's engine; cards on their way count as played
  function attach() {
    g = net.g;
    g.log = [];
    g.decks = [net.set.A, net.set.B];
    record = net.rec;
    if (!g.t) notesStart();
    while (g.t < (net.upTo || 0) && net.ready) {
      net.run(); // the part that was played before this page came back
      notes();
      g.log.length = 0;
    }
    net.upTo = 0;
    hype = g.mul();
    const e = g.energy;
    g.can = (s, id, l) => (s ? net.count.call(g, s, id, l) : net.can(id, l));
    g.energy = (s) => (s ? e.call(g, s) : Math.max(0, e.call(g, 0) - net.held));
    shownHp = g.hp.map((a) => a.slice());
    for (let l = 0; l < 3; l++) if (!g.open[l]) closed[l] = { w: g.hp[0][l] <= 0 ? (g.hp[1][l] <= 0 ? 2 : 1) : 0, t: now() - 5000 };
    for (const u of g.army.flat(2)) g.log.push({ t: g.t, k: 'in', u: u.id, s: u.s, l: u.l });
    if (g.t) events();
    hand();
    hud(true);
  }
  function stepLink() {
    const t = now();
    if (!net.live || !net.ready) {
      acc = 99.9;
      if (!stuck) stuck = t;
      return;
    }
    if (stuck) {
      if (t - stuck > 60) pace.waited(t - stuck);
      if (g.t && t - stuck > 100) log.stalls += t - stuck;
      stuck = 0;
      hint('');
    }
    const late = net.run();
    net.want = pace.tick(net.ht - g.t);
    const lead = pace.lead(g.t, t);
    if (lead > 0.6) acc -= Math.min(12, 4 + 4 * lead); // a little ahead: a little slower, never a jump
    for (const [id, l, why] of late) {
      play('bad', 0.4);
      floats.push({ x: LX[l], y: MID + 40, t, d: 1300, text: { closed: 'Stage closed, card back', gone: 'Target gone, card back', no: 'No room, card back' }[why], c: '#fff', big: 1 });
    }
    if (late.length) hand();
    if (net.bad && !net.healed) heal();
    if (t - sent > 30) send();
  }
  // the two checksums differ: play the whole match again from the list of plays and go on with that
  function heal() {
    net.healed = 1;
    const at = net.bad,
      r = net.replay();
    if (r.sum() !== net.sum()) {
      net.g = r.g;
      net.im = r.im;
      net.it = r.it;
      net.bad = null;
      net.healed = 0;
      net.sums = r.sums;
      attach();
    } else log.apart = at;
  }
  function rematch() {
    if (!line) return;
    me.r = Math.max(round, me.r > round ? me.r : round + 1);
    lobby();
    send();
    if (you && you.r === me.r) begin(me.r);
  }
  function lobby() {
    const r = me.r > round,
      ok = you && you.r > round,
      ms = Math.round(pace.rtt / 2),
      t = $('end').hidden ? 0 : 1;
    show(
      'lobby',
      `<h1>${met ? 'Next match' : 'You are connected'}</h1><p>${met ? `You ${wins[0]}, your friend ${wins[1]}.` : 'You both play with the same rules and the same card level.'}</p>
      <h3>Your deck</h3>${chips(me.deck)}${faces(me.deck)}
      <button class="go" data-do="ready" ${r ? 'disabled' : ''}>${r ? 'Waiting for your friend' : 'I am ready'}</button>
      <p role="status">${ok ? 'Your friend is ready.' : 'Your friend is choosing a deck.'}</p>
      <button class="ghostb" data-do="${t ? 'result' : 'leave'}">${t ? 'Back to the result' : 'Leave'}</button>`,
    );
  }
  // ---- getting connected
  const embedded = () => {
      try {
        return window.top !== window || !/^http/.test(location.protocol);
      } catch (e) {
        return true;
      }
    },
    address = (k, c) => (embedded() ? HOME : location.origin + location.pathname) + `#${k}=${c}`,
    codeIn = (s) => {
      const m = String(s).match(/[#&][ja]=([\w-]+)/) || String(s).match(/([\w-]{80,})/);
      return m ? m[1] : '';
    };
  const wire = () => {
    drop();
    line = new L.Line(
      {
        open: () => {
          heard = now();
          kind = 'link';
          if (location.hash) history.replaceState(null, '', location.pathname + location.search);
          send();
        },
        packet,
        lost: () => {},
        state: (s) => {
          if (s === 'failed' && !line.up && view === 'host2') problem();
        },
      },
      Two.help,
    );
    kind = 'link';
  };
  const drop = () => {
    if (line) line.close();
    line = null;
  };
  const direct = '<p>The two devices connect directly, so your friend\u2019s device learns your internet address.</p>',
    small = '<p class="tiny">To find out that address, your browser asks a public address server (Google or Cloudflare). It sees the address, but nothing of the match.</p>';
  const sendBox = (k, text, what) =>
    `<textarea readonly rows="2" aria-label="${what}" onfocus="this.select()">${text}</textarea><div class="row">${navigator.share ? `<button class="ghostb on" data-do="share">Send ${k}</button>` : ''}<button class="ghostb ${navigator.share ? '' : 'on'}" data-do="copy">Copy ${k}</button></div>`;
  const problem = (t) => {
    const p = sheet.querySelector('.err');
    if (p) {
      p.textContent = t || 'These two networks do not let the devices talk directly. Put both on the same Wi-Fi and invite again, or play on one screen.';
      p.hidden = false;
    }
  };
  async function invite() {
    if (!window.RTCPeerConnection) return show('no', '<h1>Not possible here</h1><p>This browser cannot connect two devices directly. Open the page in Chrome or Safari.</p><button class="ghostb" data-do="two">Back</button>');
    role = 'host';
    show('host1', '<h1>One moment</h1><p>Making your invitation.</p>');
    wire();
    const mine = line;
    try {
      code = await line.invite(VER);
    } catch (e) {
      return show('no', '<h1>Not possible here</h1><p>This browser does not allow a direct connection. Open the page in Chrome or Safari.</p><button class="ghostb" data-do="two">Back</button>');
    }
    if (mine !== line) return;
    show(
      'host2',
      `<h1>Invite your friend</h1><ol><li><b>Send this link to your friend.</b>${sendBox('link', address('j', code), 'Your invitation')}</li><li><b>Your friend sends an answer back. Paste it here.</b><div class="row"><input id="dpaste" autocomplete="off" placeholder="Answer" aria-label="Your friend's answer"><button class="ghostb on" data-do="paste">Connect</button></div></li></ol>
      <p class="err" role="alert" hidden></p><p>Keep this page open. The link holds your internet address: send it only to your friend.</p><button class="ghostb" data-do="two">Back</button>`,
    );
  }
  let asked = '';
  // sure = the player has already agreed, or the match is running and only the connection is new
  async function join(c, sure) {
    const d = L.Code.open(c);
    if (!d || d.kind !== 'offer') return show('no', '<h1>The link is not complete</h1><p>Copy the whole link from your friend\u2019s message and open it again.</p><button class="ghostb" data-do="two">Back</button>');
    if (d.ver !== VER) return show('ver', '<h1>Different versions</h1><p>One of you has an older copy of this page. Load it again on both devices, then invite again.</p><button class="ghostb" data-do="two">Back</button>');
    if (!window.RTCPeerConnection) return show('no', '<h1>Not possible here</h1><p>This browser cannot connect two devices directly. Open the link in Chrome or Safari.</p>');
    if (!sure) {
      asked = c;
      return show('guest0', `<h1>Your friend invites you</h1><p>Play Hype Rivals against each other, each on your own device.</p>${direct}<button class="go" data-do="join">Join</button><button class="ghostb" data-do="leave">No, thanks</button>${small}`);
    }
    role = 'guest';
    show('guest1', '<h1>One moment</h1><p>Writing your answer.</p>');
    wire();
    const mine = line;
    try {
      code = await line.answer(c, VER);
    } catch (e) {
      return show('no', '<h1>Not possible here</h1><p>This browser does not allow a direct connection. Open the link in Chrome or Safari.</p>');
    }
    if (mine !== line) return;
    show(
      'guest2',
      `<h1>Almost there</h1><ol><li><b>Send this answer back to your friend.</b>${sendBox('answer', address('a', code), 'Your answer')}</li><li><b>Wait here.</b> The match opens when your friend has pasted your answer.</li></ol><p class="err" role="alert" hidden></p><p>Keep this page open.</p><button class="ghostb" data-do="leave">Back</button>`,
    );
  }
  async function pasted(s) {
    const c = codeIn(s),
      d = c && L.Code.open(c);
    if (!d) return problem('That is not the whole answer. Copy your friend\u2019s complete message.');
    if (d.kind === 'offer') return c === code ? problem('That is your own invitation. Paste the answer your friend sends back.') : join(c, true);
    if (role !== 'host' || !line || !code || d.tag !== L.Code.tag(code)) return problem('This answer belongs to another invitation. Invite again and send the new link.');
    if (d.ver !== VER) return problem('Your friend has another version of this page. Load it again on both devices, then invite again.');
    problem('Connecting\u2026');
    try {
      await line.accept(c);
    } catch (e) {
      return problem('This answer was already used. Invite again and send the new link.');
    }
    const mine = line;
    setTimeout(() => mine === line && !line.up && view === 'host2' && problem(), 20000);
  }
  // the answer opened as a link in another tab of the same browser: hand it to the tab that waits
  function relay(c) {
    let done = false;
    const say2 = (h, p, b) => show('relay', `<h1>${h}</h1><p>${p}</p>${b || ''}`);
    try {
      const ch = new BroadcastChannel('combat-s-two');
      ch.onmessage = (e) => {
        if (e.data === 'took') {
          done = true;
          say2('Done', 'Go back to the page where you made the invitation. The match opens there.');
        }
      };
      ch.postMessage({ answer: c });
    } catch (e) {}
    say2('One moment', 'Handing the answer over.');
    setTimeout(() => {
      if (done) return;
      code = c;
      say2('Copy this answer', 'Paste it on the page where you made the invitation.', sendBox('answer', address('a', c), 'The answer') + '<button class="ghostb" data-do="two">Back</button>');
    }, 1500);
  }
  try {
    const ch = new BroadcastChannel('combat-s-two');
    ch.onmessage = (e) => {
      const c = e.data && e.data.answer,
        d = c && L.Code.open(c);
      if (d && role === 'host' && line && !line.up && d.tag === L.Code.tag(code)) {
        ch.postMessage('took');
        pasted(c);
      }
    };
  } catch (e) {}

  // ---- the other one is silent, or has left
  function lostSheet() {
    show(
      'lost',
      `<h1>Connection lost</h1><p>The match waits at ${clock(g.t)}. It goes on by itself as soon as the connection is back.</p><div class="row"><button class="ghostb" data-do="invite">Invite again</button></div><p>Or paste the new link your friend sends you:</p><div class="row"><input id="dpaste" autocomplete="off" placeholder="Link" aria-label="New link from your friend"><button class="ghostb on" data-do="paste">Connect</button></div><p class="err" role="alert" hidden></p><button class="go" data-do="solo">Finish against the computer</button><button class="ghostb" data-do="leave">Leave the match</button>`,
    );
  }
  function left() {
    drop();
    you = null;
    const run = net && g && g.win === null && running;
    if (!run) {
      if (view === 'lobby' || !$('end').hidden || !g) show('left', '<h1>Your friend has left</h1><p>You can invite again at any time.</p><button class="ghostb" data-do="leave">Back to the menu</button>');
      return;
    }
    show('left', `<h1>Your friend has left</h1><p>The match stands at ${clock(g.t)}.</p><button class="go" data-do="solo">Finish against the computer</button><button class="ghostb" data-do="leave">Leave the match</button>`);
  }
  function solo() {
    for (const w of net.waiting) net.mine.pop();
    delete g.can;
    delete g.energy;
    net = null;
    drop();
    kind = null; // duo stays until the next match: the result is still one of two people
    round = me.r = 0;
    you = null;
    foe = new P.Pilot((FOES[opts.foe].think ? QUICK : FOES[opts.foe]).w, rnd());
    foe.next = g.t + 10;
    const go = g.play.bind(g);
    g.play = (s, id, l, u) => {
      const m = { t: g.t, s, id, l, aim: u ? u.id : 0 },
        ok = go(s, id, l, u);
      if (ok) record.push(m);
      return ok;
    };
    acc = 0;
    show(null);
    hint('');
    hand();
    hud(true);
    if (paused) pause0(false);
  }
  function leave() {
    if (line && line.up)
      for (let k = 0; k < 5; k++) line.send('{"bye":1}');
    const old = line;
    line = null;
    if (old) setTimeout(() => old.close(), 400);
    kind = null;
    duo = null;
    net = null;
    round = me.r = met = 0;
    wins = [0, 0];
    you = null;
    code = '';
    hint('');
    show(null);
    if (api.left) api.left();
    menu0();
  }
  setInterval(() => {
    if (!line) return;
    const t = now(),
      play1 = net && net.live && g && g === net.g;
    if (t - sent > (play1 && g.win === null ? 45 : 240)) send();
    if (!play1 || g.win !== null || !running) return;
    const quiet = t - heard;
    if (quiet > 8000 && !view) lostSheet();
    else if (view === 'lost' && quiet < 1000) show(null);
    if (!view && stuck && t - stuck > 500) hint(you && you.q && quiet < 2500 ? 'Your friend has paused' : 'Waiting for your friend');
    else if (view) hint('');
  }, 25);

  // ------------------------------------------------------------------ what the page does differently with two people
  const start0 = start,
    step0 = step,
    put0 = put,
    due0 = due,
    over0 = over,
    menu0 = menu,
    pause0 = pause,
    hand0 = hand,
    draw0 = draw,
    emote0 = emote,
    mood0 = foeMood,
    text0 = resultText;
  start = function () {
    if (!kind) duo = null;
    if (kind === 'link' && !busyStart) return net && !net.live ? open(net.set) : rematch(); // 'Try again' after missing pictures, or 'Play again'
    return start0();
  };
  step = function () {
    return net && kind === 'link' ? stepLink() : step0();
  };
  put = function (s, id, l, u) {
    if (!net || kind !== 'link' || s) return put0(s, id, l, u);
    if (!g.can(0, id, l) || (u && (!u.live || u.l !== l))) return false;
    net.command(id, l, u);
    send();
    return true;
  };
  // a card that waits for the last bit of Energy goes out as early as the way to the other device takes, so it starts the moment the Energy is there
  due = function () {
    const w = later[0];
    if (net && kind === 'link' && w && w.g === g && g.win === null && (!w.lock || (w.lock.live && w.lock.l === w.at)) && g.can(0, w.id, w.l) && A.foresee(g, 0, w.id, w.l, w.u).ok) {
      later[0] = null;
      put(0, w.id, w.l, w.u);
      hand();
      hud(true);
    }
    due0();
  };
  hand = function () {
    hand0();
    if (net && kind === 'link') for (const [, id] of net.waiting) for (const b of document.querySelectorAll(`#cards [data-id="${id}"]`)) b.classList.add('going');
  };
  const emoteOf = (s, k) => emote0(s, k);
  emote = function (s, k) {
    if (kind && s) return; // no computer rival makes faces here
    emote0(s, k);
    if (kind === 'link') {
      said = [said[0] + 1, k];
      send();
    }
  };
  foeMood = function (k, p) {
    if (!kind) mood0(k, p);
  };
  draw = function (t) {
    if (!net || kind !== 'link') return draw0(t);
    // a card on its way already shows its landing place; the ring closes exactly when the fighter lands
    const w = net.waiting,
      real = g.pend,
      b = RULES.beat;
    if (w.length)
      g.pend = real.concat(w.filter((x) => !C[x[1]].trick).map(([at, id, l]) => ({ t: Math.ceil((at + RULES.settle - 2) / b) * b, s: 0, c: C[id], l, lock: null, draw: true })));
    draw0(t);
    g.pend = real;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const [, id, l, ref] of w) {
      const c = C[id],
        p = pic('c' + c.n);
      if (!c.trick || !p) continue;
      const u = ref && g.army[1][l].find((q) => q.ref === ref),
        r = u && U.get(u.id),
        x = r ? r.x : LX[l],
        y = r ? r.y - 30 : MID + (c.own ? 72 : -72);
      cx.globalAlpha = still ? 0.85 : 0.7 + 0.25 * Math.sin(t / 60);
      cx.drawImage(p, x - 24, y - 24, 48, 48);
      cx.globalAlpha = 1;
    }
  };
  over = function () {
    over0();
    $('change').textContent = duo ? 'Change deck' : 'Change deck or rival';
    if (kind !== 'link') return;
    met++;
    if (g.win >= 0) wins[g.win]++;
    if (met > 1) $('endr').textContent = `Matches so far: you ${wins[0]}, your friend ${wins[1]}.`;
    show(null);
    hint('');
  };
  // what two people add to the text of "Copy my results"
  resultText = function () {
    const t = text0();
    if (kind !== 'link') return t;
    const more = [
      `Two people on two devices, match ${met}${met > 1 ? `, so far ${wins[0]} to ${wins[1]}` : ''}. A card takes effect ${(net.delay / 10).toFixed(1)} s after the drop, the way there and back takes ${Math.round(pace.rtt)} ms, the match waited ${(log.stalls / 1000).toFixed(1)} s for the line.`,
      `Check number ${net.sum().toString(36)}: it is the same on both devices${net.bad ? '. The two devices did NOT agree here' : ''}.`,
    ];
    return t.replace('Rival\u2019s deck', 'My friend\u2019s deck').replace(/\nReplay:/, `\n${more.join('\n')}\nReplay:`);
  };
  menu = function () {
    if (kind) return leave();
    menu0();
  };
  $('change').onclick = () => (kind === 'link' && line ? lobby() : kind === 'table' ? acts.table() : menu());
  $('quit').onclick = () => menu();

  const acts = {
    two: () => {
      drop();
      kind = null;
      hint('');
      show(
        'two',
        `<h1>Two players</h1><button class="go" data-do="table">One screen</button><p>Put the phone or tablet between you, or share a computer.</p><button class="go" data-do="invite">Two devices</button><p>Each of you plays on your own phone or computer. You send your friend a link.</p>${direct}<button class="ghostb" data-do="leave">Back</button>${small}`,
      );
    },
    invite,
    join: () => join(asked, true),
    paste: () => pasted(sheet.querySelector('#dpaste').value),
    copy: (b) => copy(sheet.querySelector('textarea').value, b),
    share: (b) => navigator.share({ url: sheet.querySelector('textarea').value, title: 'Hype Rivals' }).catch(() => {}),
    deck: (b) => {
      if (kind === 'link') {
        if (me.r > round) return;
        opts.deck = me.deck = b.dataset.k;
        save();
        lobby();
        send();
      }
    },
    ready: () => rematch(),
    result: () => show(null),
    leave,
    solo,
  };
  const btn = document.createElement('button');
  btn.id = 'twob';
  btn.className = 'ghostb';
  btn.textContent = 'With a friend';
  btn.onclick = () => {
    wake();
    me.deck = opts.deck;
    acts.two();
  };
  ($('play') || $('go').parentElement).append(btn);
  SHEETS.push('duo');
  const open0 = () => {
    const m = location.hash.match(/^#([ja])=([\w-]+)/);
    if (!m) return;
    if (m[1] === 'j') join(m[2]);
    else relay(m[2]);
  };
  addEventListener('hashchange', open0);
  setTimeout(open0, 0);
  addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.id === 'dpaste') acts.paste();
  });
  const api = {
    help: L.HELP,
    get state() {
      return { kind, view, role, round, met, wins, code, up: !!(line && line.up), rtt: pace.rtt, delay: net && net.delay, bad: net && net.bad, ok: net && net.ok, apart: log.apart, stalls: Math.round(log.stalls), t: g && g.t, sum: net && net.sum() };
    },
    get net() {
      return net;
    },
    get line() {
      return line;
    },
    set lag(f) {
      lag = f;
    },
    acts,
    pasted,
    drop,
    show,
    sheet,
    rnd,
    chips,
    faces,
    deckOf,
    left: null, // table.js tidies up here
    get view() {
      return view;
    },
    get kind() {
      return kind;
    },
    set kind(k) {
      kind = k;
    },
  };
  return api;
})();
window.Two = Two;
