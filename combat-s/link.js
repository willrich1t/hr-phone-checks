/* Two devices, one match. No page elements in here, so the same code runs in the browser and in the tests (Node).

   Both devices run the same engine and exchange only the plays. A play is dated a few tenths of a second ahead, so it reaches the other
   device before its moment comes, and both carry it out in the same tenth of a second. Nobody runs ahead of what the other has promised:
   every packet says "all my plays up to moment h are in here". Packets may get lost, come twice or in the wrong order: each one repeats
   everything the other has not confirmed yet. Every two seconds both compare a checksum of the whole match.

   Each device sees itself as side 0. The engine gives the same match when the two seats are swapped (bench/fair.js proves it for the
   end of a match, bench/duo.js for every two seconds of it), and `first` says whose commands are carried out first in one moment. */
(function (root) {
  'use strict';
  const K = typeof module !== 'undefined' ? require('./core.js') : root.CombatS;
  const FAR = 1e6, CHECK = 20, MIN = 2, MAX = 12;

  // ---- one match on one device
  class Lockstep {
    /* C: compiled cards, rules, set: {A, B, sa, sb, level} seen from this device (A = mine), first: do my commands go first? */
    constructor(C, rules, set, first) {
      this.C = C; this.rules = rules; this.set = set; this.first = first;
      this.mine = []; this.theirs = [];   // all plays so far: [moment, card id, stage, target or 0]
      this.im = 0; this.it = 0;           // how many of them are carried out
      this.told = 0;                      // how many of mine the other has confirmed
      this.h = -1; this.ht = -1;          // promised: "no new play of mine at or before moment h"
      this.delay = 3; this.want = 3; this.asks = 0;
      this.sums = new Map(); this.seen = new Map(); this.bad = null; this.ok = 0; this.late = [];
      this.rec = [];                      // every play as it was carried out, for the replay line of the results
      this.g = this.make();
      this.count = this.g.can;            // the engine's own test, without what is still on its way
      this.promise();
    }
    make() {
      const s = this.set, g = new K.Match(this.C, this.rules, { deck: s.A, level: s.level, seed: s.sa }, { deck: s.B, level: s.level, seed: s.sb });
      // a name for every fighter that is the same on both devices: when, where and what it is
      const unit = g.unit, seen = new Map();
      g.unit = function (c, side, l, z, k) {
        const u = unit.call(this, c, side, l, z, k), key = [this.t, side, l, c.id].join('.'), n = seen.get(key) || 0;
        seen.set(key, n + 1); u.ref = [this.t, l, c.n, n].join('.'); return u;
      };
      return g;
    }
    get waiting() { return this.mine.slice(this.im) } // my plays that are still on their way
    // may I play this card there, counting what is still on its way?
    can(id, l) {
      const g = this.g, w = this.waiting, c = this.C[id], e = Math.min(g.R.cap * g.E, g.p[0].en + this.when - g.t); // the Energy there will be when it is carried out
      if (g.win !== null || !g.p[0].hand.includes(id) || !g.open[l] || w.some(x => x[1] === id) || c.cost * g.E > e - this.held * g.E + 1e-9) return false;
      if (c.trick) return !c.own || g.army[0][l].length > 0;
      return g.room(0, l) - w.reduce((a, x) => a + (x[2] === l && !this.C[x[1]].trick ? this.C[x[1]].count : 0), 0) >= c.count;
    }
    get held() { return this.waiting.reduce((a, x) => a + this.C[x[1]].cost, 0) } // Energy that is already promised to them
    promise() { this.h = this.g.win !== null ? FAR : Math.max(this.h, this.g.t + this.delay - 1); return this.h }
    // dates one of my plays; the caller has already checked that it is allowed
    get when() { return Math.max(this.h + 1, this.g.t + this.delay) } // the moment a play made now is carried out on both devices
    command(id, l, u) { const at = this.when; this.h = Math.max(this.h, at - 1); this.mine.push([at, id, l, u ? u.ref : 0]); return at }
    get ready() { return this.g.win === null && this.g.t <= this.ht }
    // carries out one tenth of a second. Returns my plays that came too late (stage closed, target gone): they cost nothing
    run() {
      const g = this.g, late = [], go = (s, c) => {
        const [, id, l, ref] = c, u = ref ? g.army[1 - s][l].find(x => x.ref === ref) : null;
        const ok = (!ref || u) && this.count.call(g, s, id, l) && g.play(s, id, l, u || undefined) !== false;
        if (ok) this.rec.push({ t: g.t, s, id, l, aim: u ? u.id : 0 }); else if (!s) late.push([id, l, !g.open[l] ? 'closed' : ref && !u ? 'gone' : 'no']);
      };
      const me = () => { while (this.im < this.mine.length && this.mine[this.im][0] <= g.t) go(0, this.mine[this.im++]) };
      const you = () => { while (this.it < this.theirs.length && this.theirs[this.it][0] <= g.t) { if (this.theirs[this.it][0] < g.t && !this.bad) this.bad = g.t; go(1, this.theirs[this.it++]) } };
      if (this.first) { me(); you() } else { you(); me() }
      g.tick(g.t + 1);
      if (g.t % CHECK === 0 || g.win !== null) this.note(g.t, this.sum());
      this.promise();
      return late;
    }
    // the whole match in one number, the same from both seats
    sum(g = this.g) {
      const S = this.first ? [0, 1] : [1, 0];
      return K.hash(JSON.stringify([g.t, g.open, g.win === null ? 9 : g.win < 0 ? -1 : S[g.win], S.map(s => [g.score[s], g.hp[s], g.booked[s], g.p[s].en, g.p[s].hand, g.p[s].q,
        g.army[s].map(a => a.map(u => [u.ref, u.hp, u.sh, u.atk, u.pulse, u.st, u.fz]))]),
        S.map(s => g.pend.filter(e => e.s === s).map(e => [e.t, e.c.id, e.l]).sort().join()), S.map(s => g.zones.filter(z => z.s === s).map(z => [z.t, z.c.id, z.l]).sort().join())]));
    }
    note(t, v) { this.sums.set(t, v); if (this.sums.size > 200) this.sums.delete(this.sums.keys().next().value); if (this.seen.has(t)) this.match(t, this.seen.get(t)) }
    match(t, v) {
      if (!this.sums.has(t)) { this.seen.set(t, v); return }
      this.seen.delete(t);
      if (this.sums.get(t) === v) this.ok = Math.max(this.ok, t); else if (!this.bad) this.bad = t;
    }
    // the same match again from the first moment, out of nothing but the list of plays
    replay(to = this.g.t) {
      const r = new Lockstep(this.C, this.rules, this.set, this.first); r.mine = this.mine; r.theirs = this.theirs; r.ht = FAR; if (this.g.log) r.g.log = [];
      while (r.g.t < to && r.g.win === null) { r.run(); if (r.g.log) r.g.log.length = 0 } return r;
    }
    // ---- packets
    out() {
      const last = [...this.sums.entries()].slice(-2);
      return { t: this.g.t, h: this.promise(), a: this.theirs.length, i: this.told, c: this.mine.slice(this.told), s: last, d: this.want };
    }
    take(p) {
      if (p.a > this.told) this.told = Math.min(p.a, this.mine.length);
      for (let k = 0; k < p.c.length; k++) if (p.i + k === this.theirs.length) this.theirs.push(p.c[k]);
      if (p.i <= this.theirs.length && p.h > this.ht) this.ht = p.h;
      for (const [t, v] of p.s) if (t > this.ok || !this.sums.has(t)) this.match(t, v);
      this.asks = p.d; this.delay = Math.max(MIN, Math.min(MAX, Math.max(this.want, this.asks)));
    }
    // everything a device needs that has lost the match (page closed, phone restarted), told from the other side
    give() { const s = this.set; return { A: s.B, B: s.A, sa: s.sb, sb: s.sa, level: s.level, first: !this.first, mine: this.theirs, theirs: this.mine, h: this.ht, t: this.g.t } }
    static from(C, rules, q) {
      const r = new Lockstep(C, rules, { A: q.A, B: q.B, sa: q.sa, sb: q.sb, level: q.level }, q.first);
      r.mine = q.mine.slice(); r.theirs = q.theirs.slice(); r.told = r.mine.length; r.h = Math.max(r.h, q.h); r.ht = Math.max(-1, q.t - 1); return r;
    }
  }

  // ---- how far apart the two devices are, and how many tenths ahead a play must be dated
  class Pace {
    constructor() { this.trips = []; this.stall = 0; this.slack = []; this.want = 3; this.next = 0; this.their = null }
    trip(ms) { this.trips.push(ms); if (this.trips.length > 60) this.trips.shift() }
    get rtt() { const a = this.trips.slice(-30).sort((x, y) => x - y); return a.length ? a[a.length >> 1] : 0 }
    get slow() { const a = this.trips.slice().sort((x, y) => x - y); return a.length ? a[Math.floor((a.length - 1) * 0.9)] : 0 } // the slowest tenth
    begin() { this.want = Math.max(MIN, Math.min(MAX, Math.ceil(1.4 + this.slow / 200))); this.stall = 0; this.slack = []; this.next = 0; this.their = null }
    at(t, now) { if (!this.their || t >= this.their.t) this.their = { t, now } }
    // how many tenths this device is ahead of the other one (negative = behind)
    lead(t, now) { return this.their ? t - this.their.t - (now - this.their.now + this.rtt / 2) / 100 : 0 }
    waited(ms) { this.stall += ms }
    // called once per tenth: more delay after a real wait, less after ten calm seconds
    tick(spare) {
      this.slack.push(spare);
      if (this.stall > 120) { this.want = Math.min(MAX, this.want + 1); this.stall = 0; this.slack = [] }
      else if (this.slack.length >= 100) { if (Math.min(...this.slack) >= 2) this.want = Math.max(MIN, this.want - 1); this.stall = 0; this.slack = [] }
      return this.want;
    }
  }

  // ---- the short code: everything a browser must know to call the other one, in about 110 bytes
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const text = b => { let o = ''; for (let i = 0; i < b.length; i += 3) { const n = b[i] << 16 | (b[i + 1] || 0) << 8 | (b[i + 2] || 0); o += B64[n >> 18] + B64[n >> 12 & 63] + (i + 1 < b.length ? B64[n >> 6 & 63] : '') + (i + 2 < b.length ? B64[n & 63] : '') } return o };
  const bytes = s => { const o = []; for (let i = 0; i + 1 < s.length; i += 4) { const v = [0, 1, 2, 3].map(k => i + k < s.length ? B64.indexOf(s[i + k]) : 0); if (v.some(x => x < 0)) return null; const n = v[0] << 18 | v[1] << 12 | v[2] << 6 | v[3]; o.push(n >> 16 & 255); if (i + 2 < s.length) o.push(n >> 8 & 255); if (i + 3 < s.length) o.push(n & 255) } return o };
  const word = b => K.hash(b.join()) & 0xffff;
  const v6 = a => { const [x, y] = a.split('%')[0].split('::'), h = s => s ? s.split(':').flatMap(q => q.includes('.') ? (p => [p[0] << 8 | p[1], p[2] << 8 | p[3]])(q.split('.').map(Number)) : [parseInt(q, 16)]) : []; const l = h(x), r = y === undefined ? [] : h(y); return y === undefined ? l : l.concat(Array(Math.max(0, 8 - l.length - r.length)).fill(0), r) };
  const Code = {
    // desc: {kind: 'offer' | 'answer', sdp}, ver: version number of the page, tag: which invitation an answer belongs to
    pack(desc, ver, tag = 0) {
      const line = k => (desc.sdp.match(new RegExp('a=' + k + ':(.*)')) || [])[1].trim();
      const o = [1 | (desc.kind === 'answer' ? 16 : 0), ver >> 8 & 255, ver & 255, tag >> 8 & 255, tag & 255];
      for (const k of ['ice-ufrag', 'ice-pwd']) { const s = line(k), b = /^[A-Za-z0-9+/]+$/.test(s) && s.length % 4 === 0 ? bytes(s.replace(/\+/g, '-').replace(/\//g, '_')) : null; if (b) o.push(b.length | 128, ...b); else o.push(s.length, ...[...s].map(c => c.charCodeAt(0))) }
      o.push(...line('fingerprint').split(' ')[1].split(':').map(x => parseInt(x, 16)));
      const seen = new Set(), list = [];
      for (const m of desc.sdp.matchAll(/a=candidate:\S+ 1 udp (\d+) (\S+) (\d+) typ (\w+)/gi)) {
        const [, , a, port, typ] = m, key = a + port; if (seen.has(key) || typ === 'relay') continue; seen.add(key);
        const p = [port >> 8, port & 255], s = typ === 'srflx' ? 8 : 0;
        if (/\.local$/.test(a)) { const u = a.replace(/[^0-9a-f]/gi, m2 => m2 === '-' ? '' : ' ').split(' ')[0]; if (u.length === 32) list.push([2 | s, ...u.match(/../g).map(x => parseInt(x, 16)), ...p]) }
        else if (a.includes(':')) { if (!/^(::1|fe80)/i.test(a)) list.push([1 | s, ...v6(a).flatMap(x => [x >> 8, x & 255]), ...p]) }
        else list.push([s, ...a.split('.').map(Number), ...p]);
      }
      list.sort((x, y) => (y[0] & 8) - (x[0] & 8)); const keep = list.slice(0, 8); o.push(keep.length); for (const c of keep) o.push(...c);
      const w = word(o); o.push(w >> 8, w & 255); return text(o);
    },
    // returns {kind, ver, tag, sdp (without addresses), addresses: [candidate lines]} or null when the code is not complete
    open(s) {
      const b = bytes(s); if (!b || b.length < 60 || (b[0] & 15) !== 1) return null;
      const w = b.splice(-2); if (word(b) !== (w[0] << 8 | w[1])) return null;
      let i = 5; const cred = () => { const n = b[i++], raw = b.slice(i, i += n & 127); return n & 128 ? text(raw).replace(/-/g, '+').replace(/_/g, '/') : String.fromCharCode(...raw) };
      const hex = (a, j) => a.map(x => x.toString(16).padStart(2, '0')).join(j), ufrag = cred(), pwd = cred(), fp = hex(b.slice(i, i += 32), ':').toUpperCase(), addresses = [];
      for (let n = b[i++], k = 0; k < n; k++) {
        const t = b[i++], kind = t & 7, raw = b.slice(i, i += kind ? 16 : 4), port = b[i++] << 8 | b[i++], refl = t & 8;
        const a = kind === 0 ? raw.join('.') : kind === 1 ? hex(raw, '').match(/..../g).join(':') : hex(raw, '').replace(/(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-') + '.local';
        addresses.push(`candidate:${k + 1} 1 udp ${(refl ? 1694498815 : 2122260223) - k * 256} ${a} ${port} typ ${refl ? 'srflx raddr 0.0.0.0 rport 0' : 'host'}`);
      }
      const answer = !!(b[0] & 16);
      return { kind: answer ? 'answer' : 'offer', ver: b[1] << 8 | b[2], tag: b[3] << 8 | b[4], addresses, sdp: ['v=0', 'o=- 1 2 IN IP4 127.0.0.1', 's=-', 't=0 0', 'a=group:BUNDLE 0', 'm=application 9 UDP/DTLS/SCTP webrtc-datachannel', 'c=IN IP4 0.0.0.0',
        'a=ice-ufrag:' + ufrag, 'a=ice-pwd:' + pwd, 'a=fingerprint:sha-256 ' + fp, 'a=setup:' + (answer ? 'active' : 'actpass'), 'a=mid:0', 'a=sctp-port:5000', 'a=max-message-size:262144', ''].join('\r\n') };
    },
    tag(s) { return K.hash(s) & 0xffff },
  };

  // ---- the direct connection between two browsers
  const HELP = ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478']; // public address servers: they only tell a browser its own internet address
  class Line {
    constructor(on, help = HELP) {
      this.on = on; this.up = false; this.addresses = []; this.dead = false;
      const pc = this.pc = new root.RTCPeerConnection({ iceServers: help.length ? [{ urls: help }] : [] });
      const ch = this.ch = pc.createDataChannel('match', { negotiated: true, id: 0, ordered: false, maxRetransmits: 0 });
      ch.onopen = () => { this.up = true; on.open && on.open() };
      ch.onmessage = e => on.packet && on.packet(e.data);
      ch.onclose = () => { this.up = false; if (!this.dead) on.lost && on.lost() };
      pc.oniceconnectionstatechange = () => on.state && on.state(pc.iceConnectionState);
      // While the players still send their codes around, one side would give up after about 15 seconds. So it tries the known addresses again and again.
      this.again = setInterval(() => { if (!/connected|completed/.test(pc.iceConnectionState)) this.call() }, 4000);
    }
    call() { for (const a of this.addresses) this.pc.addIceCandidate({ candidate: a, sdpMid: '0', sdpMLineIndex: 0 }).catch(() => {}) }
    gathered() {
      const pc = this.pc; return new Promise(ok => {
        let soon = 0; const done = () => { clearTimeout(end); clearTimeout(soon); ok(pc.localDescription.sdp) }, end = setTimeout(done, 5000);
        if (pc.iceGatheringState === 'complete') return done();
        pc.addEventListener('icecandidate', e => { if (!e.candidate) return done(); if (/ typ srflx/.test(e.candidate.candidate) && !soon) soon = setTimeout(done, 700) });
      });
    }
    async invite(ver) { await this.pc.setLocalDescription(await this.pc.createOffer()); this.code = Code.pack({ kind: 'offer', sdp: await this.gathered() }, ver); return this.code }
    async answer(code, ver) {
      const d = Code.open(code); await this.pc.setRemoteDescription({ type: 'offer', sdp: d.sdp }); await this.pc.setLocalDescription(await this.pc.createAnswer());
      const sdp = await this.gathered(); this.addresses = d.addresses; this.call(); return Code.pack({ kind: 'answer', sdp }, ver, Code.tag(code));
    }
    async accept(code) { const d = Code.open(code); await this.pc.setRemoteDescription({ type: 'answer', sdp: d.sdp }); this.addresses = d.addresses; this.call() }
    send(s) { if (this.up && this.ch.readyState === 'open' && this.ch.bufferedAmount < 60000) try { this.ch.send(s) } catch (e) {} }
    close() { this.dead = true; clearInterval(this.again); this.up = false; try { this.pc.close() } catch (e) {} }
  }
  const API = { Lockstep, Pace, Code, Line, HELP, FAR, CHECK };
  if (typeof module !== 'undefined') module.exports = API; else root.CombatLink = API;
})(typeof window !== 'undefined' ? window : globalThis);
