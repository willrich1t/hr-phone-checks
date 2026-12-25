/* Sound for the new match. Every landing and every hit falls on a beat of the score (music.js), half a second long. */
(function (root) {
  const LOUD = 0.42; // the score against the effects
  let ac = null,
    out = null,
    fx = null,
    mus = null,
    mode = 'all',
    buf = {},
    busy = {},
    gainOf = {},
    last = {},
    live = 0;
  const mk = (v, to) => {
    const g = ac.createGain();
    g.gain.value = v;
    g.connect(to);
    return g;
  };
  function wake() {
    if (mode === 'off') return;
    if (!ac) {
      try {
        ac = new (root.AudioContext || root.webkitAudioContext)();
      } catch (e) {
        return;
      }
      const c = ac.createDynamicsCompressor();
      c.threshold.value = -16;
      c.ratio.value = 5;
      c.attack.value = 0.003;
      c.release.value = 0.16;
      // the last guard: nothing ever clips, not even three rides' worth of noise at once
      const lim = ac.createDynamicsCompressor();
      lim.threshold.value = -5;
      lim.knee.value = 0;
      lim.ratio.value = 20;
      lim.attack.value = 0.001;
      lim.release.value = 0.09;
      c.connect(lim);
      lim.connect(mk(0.74, ac.destination));
      out = mk(0.9, c);
      fx = mk(1, out);
      mus = mk(LOUD, out);
      load(['tap', 'count', 'draw', 'bad']);
      setTimeout(rest, 900);
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
  }
  // the other sounds and the music come after the pictures of a match that is starting
  let all = false;
  function rest(now) {
    if (all) return;
    if (now !== true && document.body.classList.contains('playing') && typeof running !== 'undefined' && !running) return void setTimeout(rest, 400);
    all = true;
    load(CORE).then(() => prepare(false));
  }
  const CORE =
    'tap draw bad full land count horn hype last frozen stunned poof pop stars finale block unshield grow spawn miss push ride crack warn fall crown close crowd win lose tie slam hu land2 land3 heal thaw poof2 boom tick thump'.split(
      ' ',
    );
  const SAME = { a_spawn: 'spawn' };
  const file = (k) => (root.SND_V && root.SND_V[k]) || `s/${k}.mp3`;
  function load(l) {
    if (!ac) return Promise.resolve();
    return Promise.all(
      l.map(
        (k) =>
          buf[k] ||
          (busy[k] =
            busy[k] ||
            fetch(file(k), { priority: 'low' }) // pictures first
              .then((r) => r.arrayBuffer())
              .then(
                (b) =>
                  new Promise((ok, no) => {
                    const p = ac.decodeAudioData(b, ok, no);
                    p && p.catch && p.catch(no);
                  }),
              )
              .then((b) => {
                buf[k] = b;
              })
              .catch(() => {
                busy[k] = null;
              })),
      ),
    );
  }
  // v loudness, rate pitch, lane 0..2 left to right, cd shortest gap in ms for the same sound, wait seconds from now
  function play(k, o = {}) {
    if (!ac || mode === 'off' || ac.state !== 'running' || (live > 22 && !o.top)) return;
    k = SAME[k] || k;
    const b = buf[k];
    if (!b) {
      load([k]);
      return;
    }
    const n = ac.currentTime;
    if (o.cd && n - (last[k] || -9) < o.cd / 1000) return;
    last[k] = n;
    const s = ac.createBufferSource();
    s.buffer = b;
    s.playbackRate.value = o.rate || 1;
    const g = ac.createGain();
    g.gain.value = (o.v === undefined ? 0.6 : o.v) * Math.pow(10, ((root.SND_GAIN && root.SND_GAIN[k]) || 0) / 30);
    s.connect(g);
    if (o.lane !== undefined && ac.createStereoPanner) {
      const p = ac.createStereoPanner();
      p.pan.value = (o.lane - 1) * 0.4;
      g.connect(p);
      p.connect(fx);
    } else g.connect(fx);
    live++;
    s.onended = () => {
      live--;
    };
    s.start(n + (o.wait || 0));
    if (o.duck) duck(o.duck);
  }
  function duck(sec) {
    if (!mus || mode !== 'all') return;
    const g = mus.gain,
      n = ac.currentTime;
    g.cancelScheduledValues(n);
    g.setTargetAtTime(0.14, n, 0.03);
    g.setTargetAtTime(LOUD, n + sec, 0.35);
  }
  // ---- the score lives in music.js; here it gets its turn, its level and its end
  let M = null, // the player
    no = -1, // which show plays now, or comes next
    used = false,
    played = false, // this match has had music
    readying = null,
    beat = 0,
    sang = false, // the music has ended this match by itself
    tunes = 'today'; // 'today': the released game's score, 'new': the eight tunes
  try {
    if (localStorage.getItem('combat-s-music') === 'new') tunes = 'new';
  } catch (e) {}
  const RAMP = () => {
    // the moments when hits on rides get stronger, in seconds
    const o = [];
    try {
      let was = 1;
      for (let t = 0; t <= RULES.end; t += 10) {
        const m = g && g.mulAt ? g.mulAt(t) : 1;
        if (m > was) o.push(t / 10), (was = m);
      }
    } catch (e) {}
    return o.length ? o : [90, 110, 130];
  };
  function nextShow() {
    if (no < 0) {
      try {
        no = parseInt(localStorage.getItem('combat-s-show'), 10);
      } catch (e) {}
      if (!(no >= 0)) no = Math.floor(Math.random() * 168);
    } else no++;
    try {
      localStorage.setItem('combat-s-show', no + 1);
    } catch (e) {}
    used = false;
  }
  function prepare(fresh) {
    if (!ac || !root.Music || mode !== 'all') return;
    if (!M)
      M = root.Music.make(ac, mus, (k) =>
        load([k]).then(() => {
          const b = buf[k];
          delete buf[k];
          busy[k] = null;
          return b;
        }),
      );
    if (tunes === 'new' && (no < 0 || (fresh && used))) nextShow();
    readying = M.ready(no, RAMP(), tunes === 'today');
  }
  function startMusic(game) {
    if (!ac || mode !== 'all') return;
    if (game === 0 || !M || !M.show) {
      prepare(true);
      if (!M) return;
      if (game === 0) M.begin();
      used = true;
    }
    played = true;
    mus.gain.cancelScheduledValues(ac.currentTime);
    mus.gain.setTargetAtTime(LOUD, ac.currentTime, 0.05);
    M.play();
    if (game) M.sync(game);
    if (!beat) beat = setInterval(() => M.state.on && ac.state === 'running' && M.tick(), 120);
  }
  const stopMusic = (fade = 0.4) => {
    if (M) M.stop(fade);
    used = used || played;
  };
  function sync(game) {
    if (!M || mode !== 'all' || ac.state !== 'running') return;
    M.sync(game);
  }
  // how full the band plays: 1 at the start, 2 when the first rides are hit, 3 when one is in danger or gone, 4 when the next break decides
  function mood(g, auto) {
    if (!M) return;
    let low = 1,
      sum = 0,
      gone = 0;
    for (let l = 0; l < 3; l++) {
      if (!g.open[l]) {
        gone++;
        continue;
      }
      for (let s = 0; s < 2; s++) {
        const f = g.hp[s][l] / g.max[s];
        low = Math.min(low, f);
        sum += 1 - f;
      }
    }
    M.mood(gone > 1 || (gone && low < 0.35) ? 4 : gone || low < 0.55 || g.t > 480 ? 3 : sum > 0.12 || g.t > 160 ? 2 : 1);
  }
  // ---- plain hits: one recording per fighter, never twice in a row at the same pitch; when many land on one beat, the strongest are heard
  let pile = null,
    turn = {};
  function hit(c, o) {
    if (!ac || mode === 'off') return;
    if (!pile) {
      pile = [];
      Promise.resolve().then(() => {
        const l = pile.sort((a, b) => b[1].v - a[1].v).slice(0, 6);
        pile = null;
        l.forEach(([c, o], i) => {
          const n = (turn[o.u] = (turn[o.u] || 0) + 1),
            big = o.m || 0;
          const rate = [1, 0.95, 1.045, 0.975, 1.02][(n + (o.u || 0)) % 5] * (1.05 - 0.13 * big);
          play(c.n > 0 ? 'h' + String(c.n).padStart(2, '0') : 'hu', { v: o.v * (1 - 0.07 * i) * [1, 0.9, 0.96][n % 3], lane: o.lane, rate, wait: i * 0.004 });
          if (big > 0.6 && !i) play('thump', { v: o.v * 0.9, lane: o.lane, cd: 60 });
        });
        if (Object.keys(turn).length > 400) turn = {};
      });
    }
    pile.push([c, o]);
  }
  function setMode(m) {
    mode = m;
    if (m === 'off') {
      stopMusic(0.1);
      if (ac) ac.suspend().catch(() => {});
    } else {
      wake();
      if (ac) ac.resume().catch(() => {});
      if (m !== 'all') stopMusic(0.2);
      else prepare(false);
    }
  }
  root.SND_GAIN = {
    d01: -1,
    d02: -1,
    d03: -1,
    d04: -1,
    d05: -1,
    d06: -1,
    d07: -1,
    d08: -1,
    d09: -1,
    d10: -1,
    d11: -1,
    d12: -1,
    d13: -1,
    d14: -1,
    d15: -1,
    d16: -1,
    d17: -1,
    d18: -1,
    d19: -1,
    d20: -1,
    d21: -1,
    d22: -1,
    d23: -1,
    d24: -1,
    d25: -1,
    d26: -1,
    d27: -1,
    d28: -1,
    d29: -1,
    d30: -1,
    d31: -1,
    d32: -1,
    d33: -1,
    d34: -1,
    d35: -1,
    d36: -1,
    d37: -1,
    d38: -1,
    d39: -1,
    d40: -1,
    d41: -1,
    d42: -1,
    d43: -1,
    d44: -1,
    d45: -1,
    d46: -1,
    d47: -1,
    d48: -1,
    d49: -1,
    d50: -1,
    d51: -1,
    d52: -1,
    t07: -1,
    t08: -1,
    t10: -1,
    t14: -1,
    t16: -1,
    t17: -1,
    t19: -1,
    t22: -1,
    t24: -1,
    t27: -1,
    t32: -1,
    t37: -1,
    t45: -1,
    t51: -1,
    frozen: 0,
    stunned: -1,
    poof: -1,
    pop: 0,
    full: -3,
    draw: -4,
    hype: 0,
    last: 0,
    slam: 0,
    crown: 0,
    stars: -2,
    finale: 0,
    block: -1,
    unshield: -1,
    grow: -3,
    spawn: -1,
    pull: -1,
    push: -1,
    miss: 0,
    count: -1,
    tap: 5,
    u_bouncer: -1,
    u_marcher: -1,
    u_phoenix: -1,
    tie: 0,
    e_hello: -5,
    e_laugh: -5,
    e_wow: -5,
    e_well_played: -5,
    e_cry: -5,
    e_thanks: -5,
    bad: -2,
    close: 0,
    crowd: 0,
    horn: 0,
    land: 0,
    lose: 0,
    trick: -1,
    warn: 0,
    win: 0,
  };
  root.Snd = {
    hit,
    mood,
    stage(n) {
      if (M && mode === 'all') M.stage(n > 0, g.t / 10 + acc / 1000);
    },
    // the match is over: 'win', 'lose' or 'tie'. The band ends in its own key; without music the short jingles of the released game play (result.js)
    end(kind) {
      sang = !!(M && mode === 'all' && played) && M.end(kind);
      played = false;
      used = true;
      setTimeout(() => {
        if (used && !M.state.on) prepare(true);
      }, 7000);
    },
    get ends() {
      return sang;
    },
    wake,
    load(l) {
      rest(true); // match.js asks for the sounds of the cards when the pictures are there
      return load(l);
    },
    play,
    duck,
    startMusic,
    stopMusic,
    level() {},
    sync,
    setMode,
    light(on) {
      if (M) M.hall(!on);
    },
    get mode() {
      return mode;
    },
    // the choice in the settings: 'today', 'new' or 'off' (effects only)
    get music() {
      return mode === 'all' ? tunes : 'off';
    },
    setMusic(k) {
      if (k === 'off') return setMode('fx');
      const same = k === tunes && M && M.show;
      tunes = k;
      try {
        localStorage.setItem('combat-s-music', k);
      } catch (e) {}
      if (mode !== 'all') setMode('all');
      if (!M || same) return;
      M.stop(0.3);
      prepare(false);
      if (typeof running !== 'undefined' && running && !paused) {
        M.begin();
        startMusic(g.t / 10 + acc / 1000);
      }
    },
    get state() {
      return { ac: ac && ac.state, loaded: Object.keys(buf).length, playing: live, music: !!(M && M.state.on), off: root.__beat, now: ac && ac.currentTime, show: M && M.state };
    },
  };
})(window);
