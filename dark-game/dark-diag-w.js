/* Readout swatches for dark-game/ (14 Dec 2026): each paint fills its box with the same gold and reads one input of
   a different kind, so a phone that dims some and not others shows which kind of input sends a paint where its dark
   mode dims it. */
'use strict';
const GOLD = '#F7C454';
const fill = (ctx, size) => { ctx.fillStyle = GOLD; ctx.fillRect(0, 0, size.width, size.height); };
const kinds = { 'dg-u': '--dgu', 'dg-c': '--dgc', 'dg-l': '--dgl', 'dg-n': '--dgn', 'dg-s': '--dgs' };
for (const [name, prop] of Object.entries(kinds)) {
  registerPaint(name, class {
    static get inputProperties() { return [prop]; }
    paint(ctx, size, props) { try { props.get(prop); } catch (_) { } fill(ctx, size); }
  });
}
/* the same gold through a gradient, a path and a blur, reading only an unregistered input */
registerPaint('dg-g', class {
  static get inputProperties() { return ['--dgu']; }
  paint(ctx, size) {
    const g = ctx.createLinearGradient(0, 0, 0, size.height);
    g.addColorStop(0, GOLD); g.addColorStop(1, GOLD);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(0, 0, size.width, size.height, 6); ctx.fill();
  }
});
registerPaint('dg-b', class {
  static get inputProperties() { return ['--dgu']; }
  paint(ctx, size) { ctx.filter = 'blur(0.5px)'; fill(ctx, size); ctx.filter = 'none'; fill(ctx, size); }
});
