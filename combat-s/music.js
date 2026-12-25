/* The score of the new match. Nothing is a finished recording: every bar is put together while you play, from single notes that our own code made
   (tools: band.py, syn.py) and four bars of parade drums from the released game's third music layer. Eight tunes, each in its own style, with changing
   keys, lead instruments and order of parts, so fifty matches in a row do not sound the same. It always runs on the clock of the match: one beat is half a
   second, landings and hits fall on beats. It grows with the match, lifts with every step of the ride hits, breaks off when a ride breaks, and ends in
   its own key: a fanfare, a kind goodbye or an open question. */
(function (root) {
  // note samples: [seconds per note in the file, the notes]
  const W = {
    mar: [0.95, [48,54,60,66,72,78,84]],
    glo: [1.15, [74,80,86,92]],
    vib: [1.7, [60,66,72,78]],
    piz: [0.9, [43,49,55,61,67,73,79]],
    uke: [1.0, [55,61,67,73,79]],
    ban: [0.9, [55,61,67,73,79]],
    twa: [1.3, [40,46,52,58,64,70,76]],
    cla: [0.6, [40,46,52,58,64,70,76]],
    bra: [1.4, [48,54,60,66,72,78]],
    tub: [0.9, [29,34,39,44,49,54]],
    sba: [0.85, [28,33,38,43,48,53]],
    aba: [0.65, [28,33,38,43,48,53]],
    acc: [1.2, [55,60,65,70,75,80]],
    cal: [1.3, [60,66,72,78,84,90]],
    whi: [1.55, [70,75,80,85,90]],
    str: [0.8, [40,46,52,58,64,70,76]],
    pad: [1.95, [49,55,61,67,73]],
  };
  const DR = { kick: [0.12, 0.43], kick2: [0.58, 0.43], sn: [1.04, 0.456], sn2: [1.526, 0.36], clap: [1.916, 0.554], hat: [2.5, 0.13], ohat: [2.66, 0.35], shk: [3.04, 0.126], tam: [3.196, 0.31], tomh: [3.536, 0.763], tomm: [4.329, 0.636], toml: [4.995, 0.721], crash: [5.746, 1.71], swell: [7.486, 2.01], ride: [9.526, 0.71], cow: [10.266, 0.349], wood: [10.645, 0.291], agh: [10.966, 0.489], agl: [11.485, 0.437], sur: [11.952, 0.61], sur2: [12.592, 0.61], tim: [13.232, 1.306] };
  const LINE = [0.12, 2, 4]; // the parade drums: start, seconds per bar, bars
  const FIRST = 0.12,
    MARK = 0.02;
  // side (-1 left to 1 right), share sent to the hall, how fast a released note fades
  const CH = {
    mar: [-0.25, 0.22, 0.08], glo: [0.3, 0.3, 0.2], vib: [0.2, 0.35, 0.2], piz: [0.3, 0.3, 0.08], uke: [-0.35, 0.18, 0.05], ban: [0.35, 0.18, 0.05], twa: [-0.15, 0.4, 0.12], cla: [0.3, 0.12, 0.03],
    bra: [0.08, 0.28, 0.06], tub: [0, 0.1, 0.04], sba: [0, 0.04, 0.04], aba: [0, 0.04, 0.03], acc: [-0.3, 0.2, 0.05], cal: [0.12, 0.3, 0.06], whi: [0, 0.4, 0.07], str: [-0.3, 0.3, 0.05], pad: [0.15, 0.4, 0.25], drums: [0, 0.12, 0.05], line: [0, 0.08, 0.05],
  };
  const N = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const pc = (s) => N[s[0].toLowerCase()] + (s[1] === '#' ? 1 : s[1] === 'b' && s.length > 1 ? -1 : 0);
  const Q = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11], 6: [0, 4, 7, 9], m6: [0, 3, 7, 9], o: [0, 3, 6, 9], s: [0, 5, 7], '7s': [0, 5, 7, 10] };
  const chord = (t) => {
    const m = /^([A-G][#b]?)(.*)$/.exec(t);
    return { r: pc(m[1]), q: Q[m[2]] };
  };
  // chords: bars with spaces between, a comma splits a bar. Notes: name, octave, ':' length in steps; 'r' is a rest; '|' ends a bar
  const notes = (t) =>
    t.split('|').map((b) => {
      let at = 0;
      const o = [];
      for (const w of b.trim().split(/\s+/)) {
        const m = /^(?:([a-g][#b]?)(\d)|r):(\d+)$/.exec(w);
        if (m[1]) o.push([at, +m[3], pc(m[1]) + 12 * (+m[2] + 1)]);
        at += +m[3];
      }
      o.len = at;
      return o;
    });
  const TUNES = [
    {
      name: 'Grand parade', vol: 0.87, div: 16, minor: 0, root: 5,
      A: ['F F C7 F F,D7 Gm Bb,C7 F', 'c5:2 f5:4 e5:2 f5:4 a5:4|g5:2 a5:2 f5:4 c5:8|c5:2 e5:4 d5:2 e5:4 g5:4|f5:2 g5:2 a5:4 f5:4 r:4|c5:2 f5:4 e5:2 f#5:4 a5:4|bb5:6 a5:2 g5:4 d5:4|d5:2 f5:4 d5:2 e5:2 g5:4 bb5:2|a5:4 c6:4 f5:4 r:4'],
      B: ['Bb F Gm D7 Gm Bb,F C7 C7', 'd5:6 eb5:2 d5:4 bb4:4|c5:6 d5:2 c5:4 a4:4|bb4:4 d5:4 g5:8|f#5:4 a5:4 c6:6 a5:2|bb5:6 a5:2 g5:4 bb5:4|d5:4 f5:4 a5:4 f5:4|g5:4 e5:2 g5:2 bb5:4 g5:4|c6:4 bb5:2 g5:2 e5:4 r:4'],
      bass: ['tub', 'R--.5--.R--.5--.', 'R--.5--.R--.5-L.'], comp: [['acc', 'uke'], '..x...x...x...x.', '..x...xx..x...xx'], arp: ['piz', '0.1.2.1.3.1.2.1.'], soft: ['glo', 'mar', 'cal'], loud: ['bra', 'cal', 'bra'],
      drums: { a: { sur: 'X.......x.......', tam: '....x.......x...', shk: 'o.x.o.x.o.x.o.x.' }, b: { kick: 'X.......X.......', sn2: '..x.x.xx..x.x.xx', tam: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.' }, c: { kick: 'X...X...X...X...', sn2: 'x.xxx.xxx.xxxxxx', crash: 'x...............' }, line: 1 },
    },
    {
      name: 'Night fair', div: 16, swing: 0.08, minor: 1, root: 2,
      A: ['Dm Dm A7 Dm Gm Dm Bb,A7 Dm', 'd5:3 e5:1 f5:2 a5:2 g#5:2 a5:2 f5:4|e5:2 f5:2 e5:2 d5:2 a4:8|c#5:3 d5:1 e5:2 g5:2 f5:2 e5:2 c#5:4|d5:2 e5:2 f5:2 e5:2 d5:8|g5:3 a5:1 bb5:2 a5:2 g5:2 f5:2 d5:4|f5:3 g5:1 a5:2 f5:2 e5:2 d5:2 a4:4|bb4:2 d5:2 f5:2 d5:2 c#5:2 e5:2 g5:2 e5:2|f5:2 e5:2 d5:4 d5:4 r:4'],
      B: ['F C Dm A7 F C7 Gm,A7 Dm', 'a5:6 g5:2 f5:4 c5:4|g5:6 f5:2 e5:4 c5:4|f5:4 a5:4 d6:6 a5:2|a5:4 g5:2 f5:2 e5:4 c#5:4|a5:4 a5:2 bb5:2 c6:4 a5:4|g5:4 g5:2 a5:2 bb5:4 g5:4|g5:2 bb5:2 d6:4 c#6:2 a5:2 e5:4|d5:4 a5:4 d6:4 r:4'],
      bass: ['sba', 'R--...R-..5-....', 'R--.R-R-..5-R-L.'], comp: [['acc', 'uke'], '....x.......x...', '..x...x...x..xx.'], arp: ['ban', '0.12.1202.12.120'], soft: ['mar', 'piz', 'whi'], loud: ['cal', 'bra', 'acc'],
      drums: { a: { sur: 'X.....x...x.....', tam: '....x.......x...', shk: 'x.o.x.o.x.o.x.o.' }, b: { kick: 'X.....X...x.....', clap: '....X.......X...', hat: 'x.xxx.xxx.xxx.xx', tam: '..x...x...x...x.' }, c: { kick: 'X..xX...X..xX...', sn: '....X.......X..x', ohat: '..x...x...x...x.' } },
    },
    {
      name: 'Big top gallop', div: 16, minor: 0, root: 0,
      A: ['C C G7 C C A7 D7,G7 C', 'g5:2 f#5:1 f5:1 e5:2 g5:2 c6:2 b5:1 bb5:1 a5:2 c6:2|g5:4 e5:4 g5:4 r:4|f5:2 e5:1 eb5:1 d5:2 f5:2 b5:2 a5:1 ab5:1 g5:2 f5:2|e5:4 g5:4 c6:4 r:4|g5:2 f#5:1 f5:1 e5:2 g5:2 c6:2 b5:1 c6:1 d6:2 e6:2|c#6:4 a5:4 e6:4 c#6:4|d6:2 c6:1 b5:1 a5:2 f#5:2 g5:2 a5:1 b5:1 d6:2 b5:2|c6:4 g5:2 g5:2 c6:4 r:4'],
      B: ['F F C C G7 G7 C,A7 D7,G7', 'a5:4 c6:4 a5:2 g5:2 f5:4|c5:2 f5:2 a5:2 f5:2 c6:8|g5:4 c6:4 g5:2 f5:2 e5:4|c5:2 e5:2 g5:2 e5:2 c6:8|b5:4 d6:4 b5:2 a5:2 g5:4|d5:2 g5:2 b5:2 g5:2 f6:4 d6:4|e6:4 c6:4 c#6:4 a5:4|d6:2 c6:2 a5:2 f#5:2 g5:4 b5:4'],
      bass: ['tub', 'R-..5-..R-..5-..', 'R-..5-..R-..5-L.'], comp: [['uke', 'acc'], '..x...x...x...x.', '..x...x...x...x.'], arp: ['mar', '0121012101210121'], soft: ['cal', 'glo', 'piz'], loud: ['cal', 'bra', 'bra'],
      drums: { a: { sur: 'X...x...X...x...', wood: 'x.xxx.xxx.xxx.xx' }, b: { kick: 'X...X...X...X...', sn2: '..x...x...x...xx', cow: 'x.......x.......', hat: 'x.x.x.x.x.x.x.x.' }, c: { kick: 'X...X...X...X...', sn2: 'x.xxx.xxx.xxx.xx', tam: '..x...x...x...x.' }, line: 1 },
    },
    {
      name: 'Carnival', div: 16, swing: 0.1, minor: 1, root: 9,
      A: ['Am7 D7 G C F Dm E7 Am', 'e5:3 a5:3 a5:2 b5:2 c6:3 b5:3|a5:3 f#5:3 d5:2 r:2 d5:2 e5:2 f#5:2|d5:3 g5:3 g5:2 a5:2 b5:3 a5:3|g5:3 e5:3 c5:2 r:2 c5:2 d5:2 e5:2|c5:3 f5:3 f5:2 g5:2 a5:3 g5:3|f5:3 d5:3 a5:2 r:2 a5:2 g5:2 f5:2|e5:3 g#5:3 b5:2 d6:3 b5:3 g#5:2|a5:6 e5:2 a5:4 r:4'],
      B: ['F G Em Am F G C E7', 'a5:6 c6:4 a5:2 f5:4|b5:6 d6:4 b5:2 g5:4|g5:3 b5:3 e6:6 d6:2 b5:2|c6:3 b5:3 a5:10|a5:2 a5:2 r:2 c6:4 a5:2 f5:4|b5:2 b5:2 r:2 d6:4 b5:2 g5:4|e6:3 d6:3 c6:2 g5:3 a5:3 c6:2|b5:4 g#5:4 e5:4 r:4'],
      bass: ['sba', 'R--.5.5-R--.5.5-', 'R-.R5.5-R-.R5.L-'], comp: [['uke'], 'x..x..x.x..x..x.', 'x..x..x...x.x..x'], arp: ['mar', '02.13.2002.13.20'], soft: ['whi', 'mar', 'piz'], loud: ['bra', 'whi', 'cal'],
      drums: { a: { sur: 'o...X...o...X...', shk: 'xoxoxoxoxoxoxoxo', agh: 'x..x....x.......', agl: '......x.....x.x.' }, b: { sur: 'o...X..oo...X..o', kick2: 'x..x..x.x..x..x.', shk: 'XoxoXoxoXoxoXoxo', agh: 'x..x....x.......', agl: '......x.....x.x.', sn2: 'o..oo.o.oo.oo.ox' }, c: { kick: 'X..xX..xX..xX..x', sn2: 'xooxxoxoxxoxxoxx', tam: 'x.x.x.x.x.x.x.x.' }, line: 1 },
    },
    {
      name: 'Backstage groove', div: 16, swing: 0.22, minor: 1, root: 4,
      A: ['Em7 Em7 A7 A7 Em7 Em7 C,B7 Em7', 'e5:1 r:1 g5:1 a5:2 r:1 bb5:1 a5:1 g5:2 e5:2 d5:2 e5:2|r:4 b4:2 d5:2 e5:4 r:4|a5:1 r:1 g5:1 a5:2 r:1 c#6:1 b5:1 a5:2 g5:2 e5:2 g5:2|r:4 e5:2 g5:2 a5:4 r:4|e5:1 r:1 g5:1 a5:2 r:1 bb5:1 a5:1 g5:2 e5:2 d5:2 e5:2|r:4 b5:2 a5:2 g5:2 a5:2 b5:4|c6:3 b5:1 g5:4 b5:3 a5:1 f#5:4|e5:2 g5:2 b5:2 d6:2 e6:4 r:4'],
      B: ['G D C G Am Em C D', 'b5:4 a5:2 g5:6 d5:4|a5:4 g5:2 f#5:6 d5:4|g5:4 e5:2 c5:4 e5:2 g5:4|d5:12 r:4|c6:4 b5:2 a5:6 e5:4|b5:4 a5:2 g5:6 e5:4|c5:2 e5:2 g5:2 c6:2 e6:4 c6:4|d6:2 c6:2 a5:2 f#5:2 d5:4 r:4'],
      bass: ['sba', 'R--.R.8.R..5R.L.', 'R-.RR.8.R.35R.8L'], comp: [['cla'], '..x.x..x..x.x..x', 'x.xx.xx.x.xx.xx.'], arp: ['vib', '0..2..1...3..2..'], soft: ['mar', 'vib', 'twa'], loud: ['bra', 'cla', 'bra'],
      drums: { a: { kick2: 'X......xX.......', clap: '....x.......x...', shk: 'x.x.x.x.x.x.x.x.' }, b: { kick: 'X..x...xX.x.....', sn: '....X..o.o..X...', hat: 'x.xxx.xxx.xxx.xx' }, c: { kick: 'X..xX..xX.x.X...', sn: '....X..x.x..X.xx', ohat: '..x...x...x...x.', cow: 'x...x...x...x...' } },
    },
    {
      name: 'High noon', vol: 1.12, div: 16, minor: 1, root: 9,
      A: ['Am Am G Am F C E7 Am', 'a5:6 e5:2 a5:2 c6:2 b5:2 a5:2|e5:12 r:4|g5:6 d5:2 g5:2 b5:2 a5:2 g5:2|a5:12 r:4|c6:6 a5:2 c6:2 d6:2 c6:2 a5:2|g5:6 e5:2 g5:8|g#5:4 b5:4 e6:6 d6:2|c6:2 b5:2 a5:8 r:4'],
      B: ['C G Am F C G E E7', 'e6:6 d6:2 c6:4 g5:4|d6:6 b5:2 g5:8|c6:6 b5:2 a5:4 e5:4|f5:4 a5:4 c6:8|e6:4 g5:2 c6:2 e6:4 c6:4|b5:4 d6:4 g5:8|g#5:4 b5:4 e5:4 g#5:4|b5:12 r:4'],
      bass: ['twa', 'R-----5-R-----5-', 'R-..R-5-R-..R-L-'], comp: [['str', 'uke'], 'x.xxx.xxx.xxx.xx', 'X.xxX.xxX.xxX.xx'], arp: ['ban', '0.1.2.1.0.1.2.3.'], soft: ['whi', 'twa', 'whi'], loud: ['bra', 'whi', 'twa'],
      drums: { a: { tim: 'x...............', tam: '....x.......x...', wood: 'o.xoo.xoo.xoo.xo' }, b: { kick: 'X..xX...X..xX...', sn2: '..xo..xo..xo..xo', tam: '....x.......x...' }, c: { kick: 'X..xX..xX..xX..x', sn2: 'x.xxx.xxx.xxx.xx', tim: 'X.......X.......' }, line: 1 },
    },
    {
      name: 'Carousel', vol: 1.1, div: 12, minor: 0, root: 7,
      A: ['G C D7 G G C D7 G', 'g5:2 b5:1 d6:2 b5:1 g5:2 b5:1 d6:3|e6:2 c6:1 g5:2 e5:1 c5:3 r:3|f#5:2 a5:1 c6:2 a5:1 d5:2 f#5:1 a5:3|b5:2 a5:1 b5:2 c6:1 d6:3 r:3|g5:2 b5:1 d6:2 b5:1 g5:2 b5:1 d6:3|e6:2 d6:1 c6:2 b5:1 a5:3 e5:3|d5:1 e5:1 f#5:1 g5:1 a5:1 b5:1 c6:2 a5:1 f#5:3|g5:3 d5:2 d5:1 g5:3 r:3'],
      B: ['Em Bm C G Em A7 D7 D7', 'b5:5 a5:1 g5:3 e5:3|d6:5 b5:1 f#5:6|c6:5 b5:1 a5:3 e5:3|b5:5 a5:1 g5:6|g5:2 a5:1 b5:2 g5:1 e6:6|c#6:2 b5:1 a5:2 g5:1 e5:6|d5:2 f#5:1 a5:2 c6:1 d6:6|c6:2 a5:1 f#5:2 e5:1 d5:3 r:3'],
      bass: ['tub', 'R-.5-.R-.5-.', 'R-.5-.R-.5-L'], comp: [['acc', 'uke'], '..x..x..x..x', '..x..x..x..x'], arp: ['piz', '012321012321'], soft: ['cal', 'glo', 'vib'], loud: ['cal', 'acc', 'bra'],
      drums: { a: { sur: 'X.....x.....', tam: '...x.....x..', shk: 'x.ox.ox.ox.o' }, b: { kick: 'X.....X.....', sn: '...x.....x.x', hat: 'x.xx.xx.xx.x' }, c: { kick: 'X..X..X..X..', sn2: '..x..x..x.xx', tam: 'x..x..x..x..', cow: 'x.....x.....' } },
    },
    {
      name: 'Neon night', vol: 0.87, div: 16, swing: 0.06, minor: 1, root: 9,
      A: ['Am7 Dm7 G7 C F Dm E7 Am7', 'a5:2 r:1 c6:3 b5:2 a5:2 g5:2 e5:4|f5:2 r:1 a5:3 g5:2 f5:2 e5:2 d5:4|g5:2 r:1 b5:3 a5:2 g5:2 f5:2 d5:4|e5:6 g5:2 c6:4 r:4|a5:2 r:1 c6:3 a5:2 f5:4 c5:4|d5:2 f5:2 a5:2 d6:6 c6:2 a5:2|b5:4 g#5:2 e5:2 g#5:2 b5:2 d6:4|c6:3 b5:3 a5:6 r:4'],
      B: ['F G Em Am F G C E7', 'c6:2 c6:2 a5:2 c6:6 a5:4|d6:2 d6:2 b5:2 d6:6 b5:4|e6:4 d6:2 b5:2 g5:8|c6:4 b5:2 a5:2 e5:8|a5:2 c6:2 f6:6 e6:2 c6:4|g5:2 b5:2 d6:6 e6:2 d6:4|e6:6 d6:2 c6:4 g5:4|g#5:2 b5:2 e6:4 d6:2 b5:2 g#5:4'],
      bass: ['aba', 'R.8.R.8.R.8.R.8.', 'R.8.R.8.R.8.R.8L'], comp: [['cla', 'str'], '..x...x...x..x..', '..xx..x...xx.x..'], arp: ['mar', '0120312003120120'], soft: ['vib', 'mar', 'cal'], loud: ['bra', 'cal', 'str'],
      drums: { a: { kick2: 'X...X...X...X...', shk: '..x...x...x...x.' }, b: { kick: 'X...X...X...X...', clap: '....X.......X...', ohat: '..x...x...x...x.', hat: 'x.x.x.x.x.x.x.x.' }, c: { kick: 'X...X...X...X...', sn: '....X.......X..x', ohat: '..x...x...x...x.', hat: 'xxxxxxxxxxxxxxxx', cow: '..x..x....x..x..' } },
    },
  ];
  for (const t of TUNES)
    for (const p of ['A', 'B']) {
      const [c, m] = t[p];
      t[p] = { ch: c.split(' ').map((b) => b.split(',').map(chord)), me: notes(m) };
    }
  const FORMS = ['AABACABA', 'ABAACBAB', 'ABCABAAB', 'AACBABAC', 'ACABAACB'];
  const rnd = (a) => () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // loudness of each part, set by measuring them (see mix.js)
  const MIX = { bass: 0.54, comp: 0.42, arp: 0.34, lead: 0.9, harm: 0.42, high: 0.36, pad: 0.34, drums: 0.52, line: 0.48, end: 0.7 };
  // some instruments speak softer than others in the same role
  const EVEN = { glo: 1.35, mar: 1.2, vib: 1.5, piz: 1.4, whi: 1, cal: 0.95, bra: 1, acc: 1.35, uke: 1.05, cla: 0.8, str: 0.8, ban: 1.2, twa: 1.05, tub: 1.1, sba: 0.95, aba: 1.05 };
  const DEEP = { mar: 1, vib: 1, piz: 1, acc: 1, cla: 1, twa: 1, str: 1, bra: 1, ban: 1, uke: 1 }; // these play the tune an octave lower, warm and out of the way of the hits
  const nearest = (r, c) => c + ((((r - c) % 12) + 18) % 12) - 6; // the note r (0 to 11) nearest to c
  // all eight tunes come by, in a new order each round, and never the same one twice in a row
  function order(k) {
    const r = rnd(k * 31 + 7),
      o = TUNES.map((_, i) => i);
    for (let i = o.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [o[i], o[j]] = [o[j], o[i]];
    }
    if (k > 0 && o[0] === order(k - 1)[7]) o.push(o.shift());
    return o;
  }
  // what a match gets: tune, key, instruments, order of parts
  function show(n) {
    const r = rnd((n % 1680) * 7919 + 13),
      L = TUNES.length,
      k = Math.floor(n / L) % 210,
      T = TUNES[order(k)[n % L]],
      pick = (l, o = 0) => l[(k + o) % l.length];
    const key = [0, 2, -2, 1, -1, 3, -3][(k * 3 + TUNES.indexOf(T)) % 7];
    return { n, T, key, soft: pick(T.soft), soft2: pick(T.soft, 1), loud: pick(T.loud), loud2: pick(T.loud, 1), comp: pick(T.comp[0]), form: FORMS[Math.floor(r() * FORMS.length)], swap: r() < 0.5, r };
  }
  // the released game's own score, three recordings of the same sixteen bars, each fuller than the last. The band only plays its breaks, its steps and its end, in its key
  const KEEP = { n: -1, tape: ['m1', 'm2', 'm3'], cents: -12, key: 0, T: { name: "Today's music", div: 16, minor: 1, root: 3, bass: ['sba'] } };
  const files = (s) => s.tape ? ['drums', 'bra', 'sba', 'glo', 'vib', 'pad', 'mar'] : [...new Set([s.T.bass[0], s.comp, s.soft, 'drums', s.T.arp[0], s.soft2, s.loud, 'bra', s.loud2, 'glo', ...(s.T.drums.line ? ['line'] : []), 'pad'])]; // in the order they are needed
  /* one bar of music. i: number of the bar, sec: letter of the part and which of its eight bars, lv: 1 to 6. Gives [step, part, instrument, note, length in steps, loudness] */
  function bar(S, sec, b, lv, up, r, opt = {}) {
    const { T } = S,
      D = T.div,
      half = D / 2,
      P = T[sec === 'B' ? 'B' : 'A'],
      ch = P.ch[b],
      key = S.key + up,
      at = (s) => ch[ch.length > 1 && s >= half ? 1 : 0],
      nx = P.ch[(b + 1) % 8][0],
      out = [];
    // played by people, not by a machine: a little swing, a hair early or late, never twice equally loud
    const sw = T.swing || 0;
    const put = (s, p, k, m, d, v) => out.push([s + (s % 2 === 1 ? sw : 0) + (p === 'comp' || p === 'arp' || p === 'harm' ? 0.09 * r() : 0), p, k, m, d, v * (0.92 + 0.16 * r())]);
    // bass
    const bp = T.bass[1 + (lv > 2 ? 1 : 0)],
      bk = T.bass[0],
      lowest = W[bk][1][0];
    for (let s = 0; s < D; s++) {
      const c = bp[s];
      if (c === '.' || c === '-') continue;
      let d = 1;
      while (bp[s + d] === '-') d++;
      const h = at(s),
        root = nearest(h.r + key, lowest + 7);
      const m = c === 'R' ? root : c === '8' ? root + 12 : c === '5' ? root + (h.q[2] || 7) - (root + 7 > lowest + 14 ? 12 : 0) : c === '3' ? root + h.q[1] : nearest(nx.r + key, lowest + 7) - 1;
      put(s, 'bass', bk, m, d, s ? 0.86 : 1);
    }
    // chords
    const cp = T.comp[1 + (lv > 2 ? 1 : 0)],
      mid = { acc: 64, uke: 66, cla: 60, str: 55 }[S.comp] || 64;
    if (sec !== 'C' || lv > 1)
      for (let s = 0; s < D; s++) {
        if (cp[s] === '.') continue;
        const h = at(s),
          v = cp[s] === 'X' ? 1 : 0.8,
          q = h.q.length > 3 ? [h.q[0], h.q[1], h.q[3]] : h.q;
        for (const i of S.comp === 'str' ? [q[0], q[2]] : q) put(s, 'comp', S.comp, nearest(h.r + i + key, mid), S.comp === 'acc' ? 1.6 : S.comp === 'uke' ? 3 : 1.2, v);
      }
    // the running figure
    if ((lv > 1 && (lv > 2 || sec !== 'A')) || sec === 'C') {
      const ap = T.arp[1],
        ak = T.arp[0],
        base = W[ak][1][0] > 70 ? 79 : 67;
      for (let s = 0; s < D; s++) {
        if (ap[s] === '.') continue;
        const h = at(s),
          l = h.q.map((x) => nearest(h.r + x + key, base)).sort((x, y) => x - y),
          j = +ap[s];
        put(s, 'arp', ak, l[j % l.length] + 12 * Math.floor(j / l.length), 2, s % (D / 4) ? 0.8 : 1);
      }
    }
    // long chords below, when it gets serious
    if (lv > 3 || sec === 'C')
      for (const [s, d] of ch.length > 1 ? [[0, half], [half, half]] : [[0, D]]) {
        const h = at(s);
        for (const i of h.q.slice(0, 3)) put(s, 'pad', 'pad', nearest(h.r + i + key, 60), d - 0.3, 0.9);
      }
    // the tune
    if (sec !== 'C') {
      const big = lv > 2,
        other = (sec === 'B') !== S.swap,
        k = big ? (other ? S.loud2 : S.loud) : other ? S.soft2 : S.soft;
      let me = P.me[b].map((x) => [...x]);
      if (opt.vary)
        me = me.flatMap(([s, d, m]) => {
          if (d < 4 || d > 6 || r() > 0.45) return [[s, d, m]];
          const h = at(s),
            c = h.q.map((x) => nearest(h.r + x, m + (r() < 0.6 ? 4 : -4))).filter((x) => x !== m);
          return [[s, d / 2, m], [s + d / 2, d / 2, c.length ? c[Math.floor(r() * c.length)] : m]];
        });
      const list = W[k][1],
        top = list[list.length - 1] + 3,
        low = list[0] - 3;
      const hi = Math.max(...P.me.flat().map((x) => x[2])) + key,
        lo = Math.min(...P.me.flat().map((x) => x[2])) + key,
        oc = DEEP[k] || hi > top + 3 ? -12 : lo < low - 2 ? 12 : 0;
      for (const [s, d, m] of me) {
        const n = m + key + oc,
          v = s % (D / 4) ? 0.88 : 1;
        put(s, 'lead', k, n, d * 0.94, v);
        const h = at(s);
        if (big && d > 1) {
          // a second voice on the next note of the chord below
          let g2 = null;
          for (const i of h.q) {
            const x = nearest(h.r + i + key, n - 6);
            if (x <= n - 3 && x >= n - 9 && (g2 === null || x > g2)) g2 = x;
          }
          if (g2 !== null) put(s, 'harm', k === 'whi' ? 'mar' : k, g2, d * 0.9, v);
        }
        if (lv > 3 && k !== 'glo' && s % 2 === 0) put(s, 'high', 'glo', nearest((n % 12) + 0, 86), 3, v);
      }
    }
    // drums: light, full, and more for each step of the last minute
    const k = [T.drums.a];
    if (lv > 1) k[0] = T.drums.b;
    if (lv > 3) k[0] = { ...T.drums.b, ...T.drums.c };
    if (sec === 'C' && lv < 4) k[0] = T.drums.a;
    const pat = { ...k[0] };
    if (lv > 4) pat.hat = D === 12 ? 'xxxxxxxxxxxx' : 'XoxoXoxoXoxoXoxo';
    if (lv > 5) pat.kick = D === 12 ? 'X..X..X..X..' : 'X...X...X...X...';
    const fill = b === 7 && lv > 1 && !opt.build;
    for (const [n, p] of Object.entries(pat))
      for (let s = 0; s < D; s++) {
        if (p[s] === '.' || (n === 'crash' && b % 4)) continue;
        if ((fill && s >= D * 0.75 && n !== 'kick') || (opt.build && s >= half && n !== 'hat')) continue;
        put(s, 'drums', n, 0, 0, (p[s] === 'X' ? 1 : p[s] === 'x' ? 0.72 : 0.4) * (lv > 3 ? 0.86 : 1));
      }
    if (T.drums.line && lv > 2 && sec !== 'C' && !opt.build) out.push([0, 'line', 'line', [0, 2, 3, 1][b % 4], D, 1]);
    if (fill) {
      const f = [['sn', 'sn', 'tomh', 'toml'], ['tomh', 'tomm', 'toml', 'kick'], ['sn2', 'sn2', 'sn2', 'sn'], ['clap', 'clap', 'sn', 'sn']][Math.floor(r() * 4)];
      for (let s = 0; s < D / 4; s++) put(D * 0.75 + s, 'drums', f[Math.floor((s / (D / 4)) * 4)], 0, 0, 0.6 + (0.35 * s) / (D / 4));
    }
    if (opt.build) {
      // the bar before a step: a roll that opens into it
      for (let s = half; s < D; s += 0.5) put(s, 'drums', 'sn2', 0, 0, 0.25 + (0.6 * (s - half)) / half);
      put(0, 'drums', 'swell', 0, 0, 0.9);
    }
    if (opt.crash) put(0, 'drums', 'crash', 0, 0, lv > 2 ? 0.9 : 0.6), put(0, 'drums', 'kick', 0, 0, 1);
    return out;
  }
  // the three endings, in the key of the tune; steps of an eighth of a second
  function ending(S, kind, up, last) {
    const K = 60 + ((((S.T.root + S.key + up) % 12) + 12) % 12) - (((S.T.root + S.key + up + 120) % 12) > 6 ? 12 : 0), // the home note between F#3 and F4... near 60
      o = [],
      p = (s, k, m, d, v = 1) => o.push([s, 'end', k, m, d, v]),
      dr = (s, k, v = 1) => o.push([s, 'drums', k, 0, 0, v]);
    if (kind === 'win') {
      for (const [s, d, a] of [[0, 1.7, [7]], [2, 0.8, [7]], [3, 0.8, [7]], [4, 2.7, [12, 7, 4]], [7, 0.8, [14, 11, 5]], [8, 2.7, [16, 12, 9]], [11, 0.8, [17, 14, 9]], [12, 3.8, [19, 14, 11]], [16, 14, [24, 19, 16, 12]]]) for (const x of a) p(s, 'bra', K + x, d, s === 16 ? 0.95 : 0.85);
      for (const [s, d, a] of [[4, 3, 0], [8, 3, -3], [12, 3, -5], [16, 10, -12], [16, 10, 0]]) p(s, S.T.bass[0], K - 12 + a + (K - 12 + a < W[S.T.bass[0]][1][0] - 3 ? 12 : 0), d);
      [7, 9, 11, 12, 14, 16, 17, 19].forEach((a, i) => p(12 + i / 2, 'glo', K + 12 + a, 4, 0.7));
      [24, 28, 31, 36].forEach((a, i) => p(16 + i, 'glo', K + a, 10, 0.8));
      for (let s = 12; s < 16; s += 0.5) dr(s, 'sn', 0.3 + (s - 12) * 0.15);
      dr(4, 'crash', 0.7), dr(4, 'kick'), dr(8, 'kick'), dr(12, 'kick'), dr(16, 'crash'), dr(16, 'kick'), dr(16, 'tim', 0.9), dr(0, 'sn2', 0.7), dr(2, 'sn2', 0.7), dr(3, 'sn2', 0.8);
      if (!last) for (const s of [18, 19, 20]) dr(s, 'tam', 0.5);
      dr(22, 'kick', 0.9), dr(22, 'crash', 0.6);
      for (const x of [24, 19, 16, 12]) p(22, 'bra', K + x, 1.4, 1);
      p(22, S.T.bass[0], K - 12 + (K - 24 < W[S.T.bass[0]][1][0] - 3 ? 0 : -12), 2);
      return o;
    }
    if (kind === 'lose') {
      // the subdominant turning soft, then home: a goodbye, not a joke about the loser
      for (const [s, d, m] of [[0, 4, 21], [4, 4, 19], [8, 4, 20], [12, 4, 17], [16, 12, 16]]) p(s, 'vib', K + m, d, 0.9);
      for (const [s, d, a] of [[0, 7.6, [5, 9, 12]], [8, 7.6, [5, 8, 12]], [16, 14, [4, 7, 12]]]) for (const x of a) p(s, 'pad', K + x, d, 1);
      for (const [s, m] of [[0, 5], [8, 5], [16, 0]]) p(s, S.T.bass[0], K - 12 + m - (K - 12 + m > W[S.T.bass[0]][1][0] + 16 ? 12 : 0), 6, 0.8);
      [12, 16, 19, 24].forEach((a, i) => p(18 + i * 2, 'mar', K + a, 6, 0.55 - i * 0.07));
      return o;
    }
    for (const [s, m] of [[0, 12], [2, 16], [4, 19], [8, 17], [10, 14], [12, 19]]) p(s, 'mar', K + m, 3, 0.9), p(s, 'glo', K + m + 12, 3, 0.4);
    for (const x of [7, 12, 14, 17]) p(12, 'pad', K + x, 12, 1);
    p(0, S.T.bass[0], K - 12, 3), p(8, S.T.bass[0], K - 7, 3), p(12, S.T.bass[0], K - 5, 10);
    dr(0, 'kick2'), dr(12, 'tim', 0.7), dr(12, 'ride', 0.8);
    return o;
  }
  // ---- the player. A bar lasts two seconds of the match; notes are handed to the sound chip a moment ahead
  const BAR = 2,
    AHEAD = 0.42,
    RATE = 0.9375, // the recordings are 128 beats a minute, the match is 120
    TBAR = 1.875,
    LOOP = 16 * TBAR,
    TAPE = 1; // so that both kinds of music are equally loud
  function make(ac, dest, load) {
    const runs = () => ac.state === 'running' || ac.length > 0; // the second one: when a test writes the music into a file
    const out = ac.createGain(),
      dip = ac.createBiquadFilter(),
      hall = ac.createGain(),
      TOP = Math.min(16000, ac.sampleRate / 2 - 100);
    const FULL = [0, 0.3, 0.37, 0.41, 0.42, 0.43, 0.44], // it starts softly and grows
      swell = (t) => out.gain.setTargetAtTime((S.tape ? 0.4 : FULL[lv] * (S.T.vol || 1)) * (1 + 0.08 * Math.min(4, climb)), t, 0.15); // every step of the ride hits a little louder
    out.gain.value = 0.3;
    dip.type = 'lowpass';
    dip.frequency.value = TOP;
    dip.Q.value = 0.3;
    const warm = ac.createBiquadFilter(),
      soft = ac.createBiquadFilter();
    warm.type = 'peaking';
    warm.frequency.value = 270;
    warm.Q.value = 0.6;
    warm.gain.value = 4;
    soft.type = 'highshelf';
    soft.frequency.value = 2600;
    soft.gain.value = -5;
    out.connect(warm).connect(soft).connect(dip).connect(dest);
    const tape = ac.createGain();
    tape.gain.value = TAPE;
    tape.connect(dip);
    let conv = null;
    function room(on) {
      if (on && !conv) {
        const n = (ac.sampleRate * 1.25) | 0,
          b = ac.createBuffer(2, n, ac.sampleRate),
          r = rnd(5);
        for (let c = 0; c < 2; c++) {
          const d = b.getChannelData(c);
          let y = 0;
          for (let i = 0; i < n; i++) {
            const t = i / ac.sampleRate,
              a = 0.25 + 0.55 * Math.exp(-t * 3.5); // the tail gets darker
            y += a * ((r() * 2 - 1) * Math.exp(-t * 4.6) * Math.min(1, t / 0.012) - y);
            d[i] = y;
          }
        }
        conv = ac.createConvolver();
        conv.buffer = b;
        hall.connect(conv).connect(out);
      }
      hall.gain.value = on ? 1 : 0;
    }
    room(true);
    const chan = {};
    const ch = (k) => {
      if (chan[k]) return chan[k];
      const g = ac.createGain(),
        [pan, send] = CH[k];
      if (ac.createStereoPanner && pan) {
        const p = ac.createStereoPanner();
        p.pan.value = pan;
        g.connect(p).connect(out);
      } else g.connect(out);
      const s = ac.createGain();
      s.gain.value = send;
      g.connect(s).connect(hall);
      return (chan[k] = g);
    };
    let S = null,
      buf = {},
      off = {},
      want = false,
      on = false,
      map = 0, // sound clock minus match clock
      next = 0, // the next bar to write
      queue = [],
      live = new Set(),
      lv = 1,
      base = 1,
      from = 0, // the bar where the current run of parts began
      boost = 0,
      hold = -1,
      up = 0,
      steps = [],
      climb = 0, // how many steps of the ride hits are behind us
      ended = false,
      src = null, // the recordings that run
      pos = 0,
      at = 0,
      speed = RATE,
      asked = false;
    const start = (b) => {
      const d = b.getChannelData(0),
        n = Math.min(d.length, (b.sampleRate * 0.09) | 0);
      let m = 0,
        at = 0;
      for (let i = 0; i < n; i++) if (Math.abs(d[i]) > m) (m = Math.abs(d[i])), (at = i);
      return at / b.sampleRate - MARK;
    };
    function note(t, part, k, m, d, v) {
      const b = buf[k];
      if (!b) return;
      if (off[k] === undefined) off[k] = start(b);
      let at,
        len,
        rate = 1,
        gate = 0;
      const now = ac.currentTime;
      if (t < now - 0.03) return;
      t = Math.max(t, now);
      if (k === 'line') (at = LINE[0] + m * LINE[1]), (len = d);
      else {
        const [w, l] = W[k];
        let i = 0;
        for (let j = 1; j < l.length; j++) if (Math.abs(l[j] - m) < Math.abs(l[i] - m)) i = j;
        rate = Math.pow(2, (m - l[i] + (S.cents || 0) / 100) / 12);
        at = FIRST + i * w;
        len = (w - 0.03) / rate;
        gate = d;
      }
      voice(t, k, b, off[k] + at, len, rate, v * MIX[part] * (EVEN[k] || 1), gate);
    }
    function voice(t, k, b, at, len, rate, v, gate) {
      const s = ac.createBufferSource(),
        g = ac.createGain(),
        rel = CH[k][2];
      s.buffer = b;
      s.playbackRate.value = rate;
      g.gain.setValueAtTime(v, t);
      let end = t + len;
      if (gate && gate < len) {
        g.gain.setValueAtTime(v, t + gate);
        g.gain.setTargetAtTime(0, t + gate, rel);
        end = Math.min(end, t + gate + rel * 6);
      }
      s.connect(g).connect(ch(k));
      s.start(t, Math.max(0, at), len * rate + 0.01);
      s.stop(end);
      const x = { s, g, t };
      live.add(x);
      s.onended = () => {
        live.delete(x);
        g.disconnect();
      };
    }
    const drum = (t, n, v) => {
      const b = buf.drums,
        d = DR[n];
      if (!b || !d || t < ac.currentTime - 0.03) return;
      if (off.drums === undefined) off.drums = start(b);
      voice(Math.max(t, ac.currentTime), 'drums', b, off.drums + d[0], d[1], 1, v * MIX.drums, 0);
    };
    const send = (e) => (e[1] === 'drums' ? drum(e.at, e[2], e[5]) : note(e.at, e[1], e[2], e[3], e.len, e[5]));
    const cut = (after, fade = 0.05) => {
      const n = ac.currentTime;
      for (const x of live) {
        if (x.t >= after) {
          try {
            x.s.stop();
          } catch (e) {}
          live.delete(x);
        } else if (fade) {
          x.g.gain.cancelScheduledValues(n);
          x.g.gain.setTargetAtTime(0, n, fade);
        }
      }
    };
    // the step itself: one short call of the brass, home, fifth and octave, a little higher every time
    const stab = (g, root, v) => {
      const K = nearest(root, 58);
      for (const [n, k] of [[K, 1], [K + 7, 0.75], [K + 12, 0.9], [K + 19, 0.45]]) queue.push(Object.assign([0, 'end', 'bra', n, 0, v * k], { g, len: 0.55 }));
    };
    function write(i) {
      const t0 = i * BAR;
      // the steps of the ride hits always open a new part
      const st = steps.findIndex((s) => Math.abs(s - t0) < BAR / 2 && s >= t0 - 0.01),
        soon = steps.some((s) => s >= t0 + BAR - 0.01 && s < t0 + 2 * BAR - 0.01);
      let crash = i === 0 || (i - from) % 8 === 0;
      if (st >= 0) {
        from = i;
        up = [2, 3, 4, 5][st] || 5; // the whole tune moves up with every step
        crash = true;
      }
      if (hold >= 0 && i >= hold) {
        from = i;
        hold = -1;
        crash = true;
      }
      const done = steps.filter((s) => s <= t0 + 0.01).length;
      lv = Math.min(6, Math.max(base, done ? 3 + done : 0, i < boost ? 3 : 0)); // 6 is the fullest there is, however many steps the rules have
      if (climb !== done) (climb = done), swell(Math.max(ac.currentTime, t0 + map));
      if (S.tape) {
        const p = (s, k, v) => queue.push(Object.assign([s, 'drums', k, 0, 0, v], { g: t0 + s / 8, len: 0 }));
        if (soon) for (let s = 8; s < 16; s += 0.5) p(s, 'sn2', 0.25 + (0.5 * (s - 8)) / 8);
        if (soon) p(0, 'swell', 0.9);
        if (st >= 0 || i === boost - 8) p(0, 'crash', 0.8), p(0, 'kick', 0.8);
        if (st >= 0) stab(t0, S.T.root + S.key + [0, 3, 5, 7][Math.min(3, st)], 0.95 + 0.15 * Math.min(3, st));
        // every step adds a drum on top of the recording: hats, claps, a kick on every beat, and hats twice as fast
        if (done) for (let s = 0; s < 16; s += done > 3 ? 1 : 2) if (!soon || s < 8) p(s, 'hat', (s % 4 === 2 ? 0.8 : 0.5) + 0.08 * done);
        if (done > 1) for (const s of [4, 12]) if (!soon || s < 8) p(s, 'clap', 0.5 + 0.12 * done);
        if (done > 2) for (const s of [0, 4, 8, 12]) if ((s || st < 0) && (!soon || s < 8)) p(s, 'kick', 0.5 + 0.1 * done);
        queue.sort((a, b) => a.g - b.g);
        if (src) loud(0.3);
        return;
      }
      swell(Math.max(ac.currentTime, t0 + map));
      if (st >= 0) stab(t0, S.T.root + S.key + up, 0.55 + 0.08 * Math.min(3, st));
      const n = i - from,
        k = Math.floor(n / 8),
        sec = i < boost || done ? 'AB'[k % 2] : S.form[k % S.form.length];
      const D = S.T.div;
      for (const e of bar(S, sec, ((n % 8) + 8) % 8, lv, up, S.r, { crash: crash && i > 0, build: soon, vary: k > 1 || (i > 24 && k > 0) })) {
        e.g = t0 + (e[0] / D) * BAR;
        e.len = (e[4] / D) * BAR;
        queue.push(e);
      }
      queue.sort((a, b) => a.g - b.g);
    }
    // ---- the recordings
    const wrap = (x) => ((x % LOOP) + LOOP) % LOOP;
    const head = (b) => {
      const d = b.getChannelData(0),
        n = Math.min(d.length, (b.sampleRate * 0.4) | 0);
      for (let i = 0; i < n; i++) if (Math.abs(d[i]) > 0.35) return i / b.sampleRate + 0.15;
      return 0.2;
    };
    const take = () => Math.min(3, lv) - 1;
    function thread(i, when, p) {
      const b = buf[S.tape[i]],
        s = ac.createBufferSource(),
        g = ac.createGain(),
        o = head(b) + TBAR;
      s.buffer = b;
      s.loop = true;
      s.loopStart = o;
      s.loopEnd = o + LOOP;
      s.playbackRate.value = speed;
      g.gain.value = 0;
      s.connect(g).connect(tape);
      s.start(when, o + p);
      src.push({ s, g, i });
      loud(0.05);
    }
    function loud(f) {
      let best = -1; // the fullest one that is loaded and allowed
      for (const x of src) if (x.i <= take() && x.i > best) best = x.i;
      for (const x of src) x.g.gain.setTargetAtTime(x.i === best ? 1 : 0, ac.currentTime, f);
    }
    function unthread(fade) {
      if (!src) return;
      for (const x of src) {
        try {
          x.g.gain.cancelScheduledValues(ac.currentTime);
          x.g.gain.setTargetAtTime(0, ac.currentTime, fade / 3);
          x.s.stop(ac.currentTime + fade);
        } catch (e) {}
      }
      src = null;
    }
    // keeps the beat of the recordings on the beat of the match: tiny changes of speed nobody hears, or a fresh start after a pause
    function wind(game) {
      const n = ac.currentTime;
      if (!buf[S.tape[0]]) return;
      if (src && n >= at) {
        pos = wrap(pos + (n - at) * speed);
        at = n;
      }
      let e = wrap(game * RATE) - pos;
      if (e > LOOP / 2) e -= LOOP;
      if (e < -LOOP / 2) e += LOOP;
      if (!src || Math.abs(e) > 0.3) {
        unthread(0.08);
        src = [];
        at = n + 0.03;
        pos = wrap((game + 0.03) * RATE);
        speed = RATE;
      } else if (n >= at) {
        const r = Math.abs(e) < 0.006 ? RATE : RATE * (1 + Math.max(-0.02, Math.min(0.02, e * 0.6)));
        if (r !== speed) {
          speed = r;
          for (const x of src) x.s.playbackRate.value = r;
        }
        root.__beat = e;
      }
      S.tape.forEach((k, i) => buf[k] && !src.some((x) => x.i === i) && thread(i, Math.max(n, at), pos));
    }
    function pump() {
      const n = ac.currentTime;
      while (queue.length && queue[0].g + map < n + AHEAD) {
        const e = queue.shift();
        e.at = e.g + map;
        send(e);
      }
    }
    function seek(game) {
      queue = [];
      next = Math.max(0, Math.floor(game / BAR));
      if (from > next) from = next - (next % 8);
    }
    return {
      out,
      get show() {
        return S;
      },
      get level() {
        return lv;
      },
      get state() {
        return { tune: S && S.T.name, n: S && S.n, lv, up, bar: next - 1, live: live.size, on, map, ready: S ? files(S).filter((k) => buf[k]).length + '/' + files(S).length : '', tape: src && src.length };
      },
      hall: room,
      // before the match: which tune, and its instruments
      ready(n, times, today) {
        S = today ? KEEP : show(n);
        steps = times;
        const own = (k) => files(S).includes(k) || (S.tape || []).includes(k);
        for (const k of Object.keys(buf)) if (!own(k)) delete buf[k], delete off[k];
        const get = async (k) => buf[k] || load(/^m\d$/.test(k) ? k : 'band/' + k).then((b) => b && S && own(k) && (buf[k] = b));
        asked = false;
        if (S.tape) return get('m1').then(() => S === KEEP && Promise.all(['m2', 'm3'].map(get)));
        const me = S,
          l = files(S);
        // what the first bars need comes first, the rest while they play
        return Promise.all(l.slice(0, 4).map(get)).then(() => S === me && Promise.all(l.slice(4).map(get)));
      },
      begin() {
        next = from = boost = up = climb = 0;
        lv = base = 1;
        hold = -1;
        ended = false;
        queue = [];
        want = true;
        on = false;
      },
      play() {
        want = true;
      },
      stop(fade = 0.2) {
        want = on = false;
        queue = [];
        unthread(Math.max(0.05, fade));
        cut(ac.currentTime, fade / 3);
      },
      mood(n) {
        base = n;
      },
      // every frame: keeps the clock of the music on the clock of the match
      sync(game) {
        if (!want || !S || ended || !runs()) return;
        const n = ac.currentTime,
          m = n - game;
        if (!on || Math.abs(m - map) > 0.1) {
          cut(n, 0.03);
          map = m;
          seek(game);
          on = true;
        } else map += Math.max(-0.0015, Math.min(0.0015, (m - map) * 0.06));
        if (S.tape) {
          wind(game);
          if (!asked && game > 20) {
            asked = true;
            for (const k of files(S)) if (!buf[k]) load('band/' + k).then((b) => b && S === KEEP && (buf[k] = b));
          }
        } else root.__beat = m - map;
        this.tick();
      },
      // in between: hands over the notes that are due, also when the picture is slow
      tick() {
        if (!on || ended) return;
        const n = ac.currentTime;
        while (next * BAR + map < n + AHEAD + 0.1) write(next++);
        pump();
      },
      // a ride broke: the tune stops short, drums carry on to the next bar, and there it comes back bigger
      stage(good, game) {
        if (!on || ended) return;
        const n = ac.currentTime,
          b = Math.floor(game / BAR) + 1;
        cut(n + 0.02, 0.06);
        const left = b * BAR - game;
        const to = left < 0.6 ? b + 1 : b;
        queue = [];
        next = hold = to;
        boost = to + 8;
        const f = dip.frequency;
        f.cancelScheduledValues(n);
        f.setValueAtTime(TOP, n);
        f.exponentialRampToValueAtTime(700, n + 0.12);
        f.setValueAtTime(700, n + 0.5);
        f.exponentialRampToValueAtTime(TOP, n + Math.max(0.9, left));
        const K = nearest(S.T.root + S.key + up, 58);
        if (S.tape) {
          tape.gain.cancelScheduledValues(n);
          tape.gain.setTargetAtTime(TAPE * 0.35, n, 0.05);
          tape.gain.setTargetAtTime(TAPE, ac.currentTime + (to * BAR - game) - 0.02, 0.02);
        }
        for (const x of good ? [0, 4, 7, 12] : [-4, 0, 3, 8]) note(n + 0.03, 'end', 'bra', K + x, good ? 1.0 : 0.7, 0.62);
        drum(n + 0.03, 'tim', 0.8);
        // the way back: toms from the next half second on
        for (let g = Math.ceil(game * 2 + 1) / 2; g < to * BAR - 0.01; g += 0.125) {
          const u = 1 - (to * BAR - g) / 2.2,
            e = [0, 'drums', (g * 8) % 4 < 1 ? 'kick' : ['sn2', 'tomh', 'tomm', 'toml'][Math.min(3, Math.max(0, Math.floor(u * 4)))], 0, 0, 0.35 + 0.4 * Math.max(0, u)];
          e.g = g;
          queue.push(e);
        }
        queue.sort((a, c) => a.g - c.g);
      },
      end(kind) {
        if (!S || ended) return false;
        ended = true;
        want = false;
        queue = [];
        const n = ac.currentTime;
        cut(n, 0.07);
        unthread(0.25);
        dip.frequency.cancelScheduledValues(n);
        dip.frequency.setValueAtTime(TOP, n);
        if (!runs() || !on || !files(S).every((k) => buf[k] || k === 'line')) return (on = false);
        const t0 = n + (kind === 'win' ? 0.62 : 0.5);
        out.gain.cancelScheduledValues(n);
        out.gain.setTargetAtTime(kind === 'win' ? 0.44 : 0.38, n + 0.2, 0.1);
        for (const e of ending(S, kind, up)) {
          e.at = t0 + e[0] * 0.125;
          e.len = e[4] * 0.125;
          send(e);
        }
        on = false;
        return true;
      },
    };
  }
  root.Music = { TUNES, W, DR, MIX, FORMS, show, files, bar, ending, make };
})(typeof window === 'undefined' ? globalThis : window);
