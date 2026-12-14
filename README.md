# Phone check pages

Small pages that time how a phone draws a card game's match board, run in the phone's browser or inside Telegram.

- `index.html`: the phone frame check. It times a nearly empty page, an empty WebGL surface, the board as stacked
  Canvas 2D layers and the board as one WebGL surface, and shows frames a second with a short result code.
- `dark/`: a one-screen colour test for a browser that darkens pages by force (Samsung Internet in dark mode). Row
  A draws six colours on a canvas; every other row draws the same colours another way, so a screenshot shows which
  ways the browser leaves exactly as they are. The lines at the top print what script can read about the filter.
- `dark/2/`: the second colour test for the same browser: text in six ways, coloured rims, pictures and icons,
  each row beside a canvas reference, so a screenshot shows which ways keep text, rims and pictures exact.
- `dark/3/`: the third colour test: letters drawn as colour glyphs (Nunito and Baloo 2 with a one-colour palette),
  text shadows, glows, a picture with see-through edges and icons, each beside a canvas reference. The fonts are the
  SIL Open Font License copies the game ships, with their licence notices beside them.

PixiJS 8.23.0 (MIT licence) is bundled in `lib/pixi.min.js` with its licence notice. The pictures under `assets/` are
the game's own art, all rights reserved; they are here only so the check can draw them.
