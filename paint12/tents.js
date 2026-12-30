/* The three games a phone can choose between on the start page (export.mjs --lists): their names, for that page and for a match. */
window.PaintTents = {
  names: { a: 'A: tents throw at every attacker', c: 'C: tents throw at the one in front', now: 'As it is now' },
  of(query) { const id = new URLSearchParams(query).get('tents'); return this.names[id] ? id : 'a'; },
};
