# Hype Rivals • After Hours 11.2

This is a short follow-up to the six-effect check in /eleven/. Open the [Galaxy A50 link](./?phone=a50) or [Redmi link](./?phone=redmi) in Chrome on a cool phone in portrait. Disable battery saver, set brightness halfway and close other apps. Tap **Start the check** and leave it visible for about 3–4 minutes. This check includes bright, flashing effects. At **Done**, copy the entire results link or save the JSON file.

Reports stay on the device until shared. The link carries browser, model, graphics and timing details in its URL fragment. The JSON adds per-frame timestamps and diagnostic data. An interrupted scene restarts from the beginning. Completed scenes have a separate save slot from the six-effect test.

## What changes

- Little Orbit uses the same indexed geometry, shading equations and high-precision inputs. The terrain and rides now use separate shader programs. This avoids evaluating the terrain noise on the rides. The terrain shares repeated lattice coordinates, and emissive lights skip work that does not affect their output. The new version keeps all 110,928 indices.
- Glassbreaker reuses shard data, shares bevel vertices and avoids computing offscreen edge highlights. It draws every visible effect, including flashes that extend beyond their shard. The rings derive their tangents from the endpoints.
- Needle Drop draws the background through the same multisampled path as the original. This isolates rounding differences from the single-sample backdrop cache. The moving parts keep their earlier optimizations.

## Measurement

Four paths run at 780 × 1,688. A redraws the captured screen. B is the frozen original. C is the new candidate. D is the first optimization from 11.1. They play once with no input and once with the same scripted input, in reverse order. The original PixiJS 8.23.0 renderer, original reference code, timing functions, fonts and artwork come from the same commit as the six-effect test. The three candidates are independent of the live game.

The 60 FPS requirement is unchanged. Both candidate plays must average at least 60 FPS before rounding and each full rolling second must contain at least 60 submitted frames. Full-quality qualification also requires multisampling and zero differing pixels across four original-versus-candidate comparisons. A 60 Hz device may report just below 60 FPS on the plain screen. Browser callback timing alone cannot establish Android presentation rate.

The main timing summary covers A, B and C. Each has 24 synchronized draw probes after the playback windows. D has two additional complete playback traces in the JSON under previous. The shared link uses the original AH11.1 timing format with focus set to AH11.2 and a separate more section. For each effect, more contains prior playback statistics, per-frame pixel counts for original versus prior, prior versus new and original versus the lighting control, maximum prior-to-new channel delta and the number of pixels that became lighter or darker versus the original.

## Lighting control

GLSL leaves pow(x, y) undefined when x is negative. The original highlight raises a cosine to the tenth power. Both 11.1 and 11.2 use its absolute value to preserve the intended even power for every input. An additional image-only test restores the original shader on the 11.1 geometry. A control difference of zero, combined with zero changed pixels between 11.1 and 11.2, isolates the difference to this expression on the sampled frames. The original comparison remains visible and authoritative even if the control explains a discrepancy.

Run `node --test eleven/metrics.test.cjs orbit/checks.test.cjs` from the root with Node 22 or newer. Serve the root as a static site and open /orbit/ to run the phone check.
