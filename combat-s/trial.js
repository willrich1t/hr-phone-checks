/* test.html: a test with people. Everybody plays Combat S and the released game, half of them in the other order, and answers the same questions about both.
   Nothing is sent by this page: at the end the tester reads the result and sends it by hand. The match itself is the one of index.html, unchanged. */
'use strict';
{
  const box = $('trial'),
    KEY = 'combat-s-trial',
    LIVE = 'https://hyperivals.app/rivals.html',
    LETTERS = 'BCDFGHJKLMNPQRSTVWXZ',
    fresh = () => {
      const q = new URLSearchParams(location.search).get('g');
      return {
        id: Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * 20)]).join(''),
        g: q === '1' || q === '2' ? +q : 1 + Math.floor(Math.random() * 2),
        step: 0,
        at: Date.now(),
        loads: 0,
        err: [],
        m: [],
        foe: 0,
        a: {},
      };
    };
  let T = store.get(KEY, null);
  if (!T || !T.id || !Array.isArray(T.m)) T = fresh();
  T.loads++;
  const keep = () => store.set(KEY, T),
    ORDER = () => (T.g === 1 ? ['hello', 'playS', 'askS', 'playH', 'askH', 'last', 'send'] : ['hello', 'playH', 'askH', 'playS', 'askS', 'last', 'send']),
    first = (k) => (k === 'S') === (T.g === 1), // was this game the first one for this tester?
    esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  keep();
  document.body.classList.add('trial');
  const note = (t) => {
    if (T.err.length < 5) T.err.push(String(t).slice(0, 120));
    keep();
  };
  addEventListener('error', (e) => e.message && note(`${e.message} ${(e.filename || '').split('/').pop().split('?')[0]}:${e.lineno}`));
  addEventListener('unhandledrejection', (e) => note(e.reason && e.reason.message ? e.reason.message : e.reason));

  // ---- what the match tells: the pace of the pictures, refused cards, pauses
  let M = null;
  const pace = (now) => {
    if (!M || !running) return;
    requestAnimationFrame(pace);
    const d = now - M.last;
    M.last = now;
    if (paused || document.hidden || M.skip) {
      M.skip = paused || document.hidden;
      return;
    }
    M.n++;
    M.sum += d;
    if (d > 34) M.slow += d;
    if (d > M.worst) M.worst = d;
  };
  const refuse0 = refuse;
  refuse = (l, text) => {
    if (M) M.no++;
    refuse0(l, text);
  };
  const pause0 = pause;
  pause = (on) => {
    const was = paused;
    pause0(on);
    if (M && paused && !was) M.breaks++;
  };
  async function match1() {
    opts.deck = 'starter';
    opts.foe = TIERS[Math.min(T.foe, TIERS.length - 1)];
    opts.me = opts.them = 9;
    auto = false;
    M = null;
    document.body.classList.remove('asking');
    scrollTo(0, 0);
    fit();
    await start();
    if (!running) return;
    M = { last: performance.now(), n: 0, sum: 0, slow: 0, worst: 0, no: 0, breaks: 0, skip: true };
    requestAnimationFrame(pace);
  }
  function write(left) {
    if (!M || !g) return;
    const mine = record.filter((m) => !m.s);
    T.m.push({
      foe: opts.foe,
      end: left ? 'left' : g.win < 0 ? 'draw' : g.win ? 'lost' : 'won',
      score: g.score.join(':'),
      sec: Math.round(g.t / 10),
      first: mine[0] ? mine[0].t / 10 : null,
      cards: mine.length,
      tricks: g.p[0].tricks,
      green: N.greens,
      falls: N.falls,
      no: M.no,
      waste: Math.floor(g.p[0].leak / g.E),
      breaks: M.breaks,
      fps: M.sum ? Math.round((1000 * M.n) / M.sum) : 0,
      slow: M.sum ? Math.round((1000 * M.slow) / M.sum) / 10 : 0,
      worst: Math.round(M.worst),
      sharp: Math.round(dpr * 100) / 100,
      code: replayCode(),
    });
    M = null;
  }
  // the end of a match: the page's own result, with the test's buttons
  const row = document.createElement('div');
  row.id = 'tgo';
  row.className = 'row';
  $('tip1').after(row);
  const over0 = over;
  over = () => {
    write(false);
    if (g.win === 0) T.foe = Math.min(T.foe + 1, TIERS.length - 1);
    keep();
    over0();
    const n = T.m.length;
    row.innerHTML = n < 2 ? '<button class="go" data-t="more">Second match</button>' : '<button class="ghostb" data-t="more">One more match</button><button class="ghostb" data-t="stop">That’s enough</button>';
    row.firstChild.focus({ preventScroll: true });
  };
  row.onclick = (e) => {
    const k = e.target.dataset.t;
    if (k === 'more') match1();
    else if (k === 'stop') next();
  };
  // "Leave the match" in the pause, and "Back to the menu" when pictures did not load
  const menu0 = menu;
  menu = () => {
    write(true);
    keep();
    menu0();
    $('menu').hidden = true;
    show();
  };

  // ---- the pages
  // an answer is its own words, or a pair [short name, words]
  const pick = (name, q, list, ends) =>
    `<fieldset data-need="${name}"><legend>${q}</legend><div class="opts">${list
      .map((x) => (Array.isArray(x) ? x : [x, x]))
      .map(([v, x]) => `<label><input type="radio" name="${name}" value="${esc(v)}"${T.a[name] === String(v) ? ' checked' : ''}><span>${x}</span></label>`)
      .join('')}</div>${ends ? `<div class="ends" aria-hidden="true"><span>1 = ${ends[0]}</span><span>5 = ${ends[1]}</span></div>` : ''}</fieldset>`;
  const text = (name, q, need) => `<label class="ask" for="${name}"${need ? ` data-need="${name}"` : ''}>${q}</label><textarea id="${name}" name="${name}" maxlength="300">${esc(T.a[name] || '')}</textarea>`;
  const FIVE = [1, 2, 3, 4, 5];
  const five = (k) =>
    text(k + 'win', 'In your own words: how do you win? If you don’t know, write that.', 1) +
    pick(k + 'easy', 'How easy was it to understand?', FIVE, ['very hard', 'very easy']) +
    pick(k + 'fun', 'How much fun was it?', FIVE, ['none', 'a lot']) +
    pick(k + 'why', 'Did you know why you won or lost?', ['Yes', 'Partly', 'No']) +
    pick(k + 'smooth', 'Did it run smoothly?', ['Yes', 'It stuttered a little', 'It stuttered a lot']);
  const NAME = { S: ['three rides', `The ${first('S') ? 'first' : 'second'} one, breaking rides`], H: ['Hype Rivals', `The ${first('H') ? 'first' : 'second'} one, Hype Rivals`] };
  const PAGES = {
    hello: () => `<h1>Test two games</h1><p>You play two games and answer a few questions after each one, about 20 minutes in all. It works best on a phone with the sound on.</p>
      <p>You are not being tested, the games are. Honest answers help most, also when you don’t like something.</p>
      <p>This page sends nothing by itself and does not ask your name. At the end you see everything it wrote down, and you send it to the person who invited you.</p>
      ${pick('been', 'Have you played Hype Rivals before?', ['Never', 'A little', 'Often'])}${pick('often', 'How often do you play games on your phone?', ['Every day', 'Sometimes', 'Hardly ever'])}
      <label class="check"><input type="checkbox" id="old">I am 13 or older</label><p id="older" role="alert" hidden>Please tick the box. The test is only for people of 13 or older.</p><button class="go" data-t="ok">Begin</button>`,
    playS: () => {
      const n = T.m.length;
      return n
        ? `<h1>${T.m[n - 1].end === 'left' ? 'You left the match' : 'Go on with the test'}</h1><p>${T.m[n - 1].end === 'left' ? 'That is fine. ' : ''}You can play another match, or stop here and answer the questions.</p><button class="go" data-t="match">Play a match</button><button class="ghostb" data-t="ok">Go on to the questions</button>`
        : `<h1>Now the ${first('S') ? 'first' : 'second'} game</h1><p>Nobody explains it to you. That is part of the test, so just start.</p><p>Play two matches, about 2 minutes each. After that, play on only if you want to.</p><button class="go" data-t="match">Start</button>`;
    },
    askS: () => `<h1>About the game you just played</h1>${five('S')}${text('Swords', 'While you hold a fighter, words like “You win here” appear. What do they tell you?', 1)}${text('Sbad', 'Was anything annoying, confusing or broken?')}<button class="go" data-t="ok">Go on</button>`,
    playH: () => `<h1>Now the ${first('H') ? 'first' : 'second'} game</h1><ol><li>Open it with the button below and tap Start. You don’t need an account.</li><li>It begins with a short lesson. Play it to the end.</li><li>Then play one match against a rival. After that, play on only if you want to.</li><li>Come back to this page.</li></ol><p>If it asks to install something or to send you messages, you can say no.</p>
      <a class="go" href="${LIVE}" target="_blank" rel="noopener" data-t="open">Open the game</a><button class="ghostb" data-t="ok" ${T.open ? '' : 'hidden'}>I have played it, go on</button>`,
    askH: () => `<h1>About the game you just played</h1>${pick('Hshow', 'Did you finish the lesson at the start?', ['Yes', 'No, I stopped', 'The game did not open'])}${pick('Hn', 'How many matches did you play after the lesson?', ['0', '1', '2', '3', '4 or more'])}${five('H')}${text('Hbad', 'Was anything annoying, confusing or broken?')}<button class="go" data-t="ok">Go on</button>`,
    last: () => `<h1>Last question</h1>${pick('prefer', 'Which game would you rather play again?', [first('S') ? NAME.S : NAME.H, first('S') ? NAME.H : NAME.S, ['both the same', 'Both the same'], ['neither', 'Neither']])}${text('pwhy', 'Why?', 1)}<button class="go" data-t="ok">Show my result</button>`,
    send: () => `<h1>Thank you!</h1><p>Please send this result to the person who invited you. It holds your answers, how your matches went, and the kind of phone or computer you used.</p>
      ${navigator.share ? '<button class="go" data-t="share">Send my result</button>' : ''}<button class="${navigator.share ? 'ghostb' : 'go'}" data-t="copy">Copy my result</button><p id="done" role="status"></p>
      <label class="ask" for="out">Everything in your result</label><textarea id="out" class="code" readonly>${esc(result())}</textarea><button class="ghostb" data-t="new">Start again for another person</button>`,
  };
  const show = () => {
    const o = ORDER(),
      k = o[T.step];
    document.body.classList.add('asking');
    box.dataset.page = k;
    box.innerHTML = `<p class="where">Part ${T.step + 1} of ${o.length}</p>${PAGES[k]()}`;
    scrollTo(0, 0);
    box.focus({ preventScroll: true });
  };
  const next = () => {
    if (g && !running) Snd.stopMusic(0.3);
    T.step = Math.min(T.step + 1, ORDER().length - 1);
    if (ORDER()[T.step] === 'send' && !T.end) T.end = Date.now();
    keep();
    show();
  };
  // every answer is kept at once, so a closed tab loses nothing
  box.addEventListener('input', (e) => {
    const f = e.target;
    if (!f.name) return;
    T.a[f.name] = f.value;
    keep();
    const miss = box.querySelector(`[data-need="${f.name}"]`);
    if (miss) miss.classList.remove('miss');
  });
  box.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-t]');
    if (!b) return;
    const k = b.dataset.t;
    if (k === 'match') match1();
    else if (k === 'open') {
      T.open = 1;
      keep();
      box.querySelector('[data-t=ok]').hidden = false;
    } else if (k === 'ok') {
      const miss = [...box.querySelectorAll('[data-need]')].filter((x) => {
        const bad = !String(T.a[x.dataset.need] || '').trim();
        x.classList.toggle('miss', bad);
        return bad;
      });
      const old = $('old');
      if (miss.length) {
        miss[0].scrollIntoView({ block: 'center' });
        const f = miss[0].querySelector('input') || $(miss[0].dataset.need);
        if (f) f.focus({ preventScroll: true });
      } else if (old && !old.checked) {
        $('older').hidden = false;
        old.focus();
      } else next();
    } else if (k === 'share') {
      try {
        await navigator.share({ text: result() });
        $('done').textContent = 'Thank you. You can close this page now.';
      } catch (x) {
        if (x.name !== 'AbortError') $('done').textContent = 'That did not work. Please copy the result and paste it into a message.';
      }
    } else if (k === 'copy') {
      let ok = false;
      try {
        await navigator.clipboard.writeText(result());
        ok = true;
      } catch (x) {
        $('out').focus();
        $('out').select();
        try {
          ok = document.execCommand('copy');
        } catch (y) {}
      }
      $('done').textContent = ok ? 'Copied. Now paste it into a message to the person who invited you.' : 'Please select the text below, copy it and send it.';
    } else if (k === 'new' && confirm('Start again? The result on this page is deleted.')) {
      store.set('combat-s-learned', []);
      store.set(KEY, null);
      location.reload();
    }
  });

  // ---- the result: plain words, one line a fact, so the tester can read all of it; bench/trialread.js reads it too
  const line = (t) => String(t || '-').replace(/\s+/g, ' ').trim().slice(0, 300);
  const device = () => {
    const u = navigator.userAgent,
      os = (u.match(/Android [\d.]+|(?:iPhone|CPU) OS [\d_]+|Windows NT [\d.]+|Mac OS X [\d_.]+|CrOS|Linux/) || ['?'])[0].replace(/_/g, '.').replace('CPU OS', 'iPad OS'),
      br = (u.match(/(?:Edg|SamsungBrowser|Firefox|FxiOS|CriOS|OPR|Chrome|Version)\/\d+/) || ['?'])[0].replace('Version', 'Safari').replace('/', ' ');
    return `${os}, ${br}${/; wv\)|FBAN|Instagram|Telegram/i.test(u) ? ' inside an app' : ''}, ${innerWidth}x${innerHeight} at ${Math.round((devicePixelRatio || 1) * 100) / 100}, ${matchMedia('(pointer: coarse)').matches ? 'touch' : 'mouse'}, ${navigator.hardwareConcurrency || '?'} cores, ${navigator.deviceMemory || '?'} GB`;
  };
  function result() {
    const a = T.a,
      q = (k) => [
        `win: ${line(a[k + 'win'])}`,
        `easy: ${a[k + 'easy']}, fun: ${a[k + 'fun']}, knew why: ${a[k + 'why']}, smooth: ${a[k + 'smooth']}`,
        ...(k === 'S' ? [`green words: ${line(a.Swords)}`] : []),
        `annoying: ${line(a[k + 'bad'])}`,
      ];
    return [
      `GAME TEST ${T.id}, version ${VERSION}, group ${T.g}, ${Math.round(((T.end || Date.now()) - T.at) / 60000)} minutes`,
      `me: played before ${a.been}, plays games ${a.often}`,
      `device: ${device()}`,
      `loads: ${T.loads}, sound: ${Snd.mode}, faults: ${T.err.length ? T.err.map(line).join(' | ') : 'none'}`,
      '== three rides',
      ...T.m.map(
        (m, i) =>
          `match ${i + 1}: ${m.foe} ${m.end} ${m.score} in ${m.sec} s; first card ${m.first === null ? 'never' : m.first + ' s'}; ${m.cards} cards, ${m.tricks} Tricks, ${m.green} green, ${m.falls} falls, ${m.no} refused, ${m.waste} wasted, ${m.breaks} breaks; ${m.fps} fps, ${m.slow}% slow, worst ${m.worst} ms, sharp ${m.sharp}`,
      ),
      ...q('S'),
      '== Hype Rivals',
      `lesson: ${a.Hshow}, matches: ${a.Hn}`,
      ...q('H'),
      '== both',
      `again: ${a.prefer}`,
      `why: ${line(a.pwhy)}`,
      ...T.m.slice(0, 3).map((m, i) => `replay ${i + 1}: ${m.code}`),
      'end',
    ].join('\n');
  }
  window.__t = { get T() { return T; }, result: () => result() };
  $('menu').hidden = true;
  show();
}
