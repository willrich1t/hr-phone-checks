# Hype Rivals • After Hours 11.1

Use Chrome on the [Galaxy A50](./?phone=a50) or [Redmi](./?phone=redmi) in portrait. Close other apps, set brightness halfway, disable battery saver and start with a cool phone. Tap **Start the check** once and keep the tab visible. Allow about 5–6 minutes. Still screens, repeated scenes and scripted touches are expected. The scenes include bright, flashing effects.

At **Done**, tap **Copy the results link** and send the entire link back. **Save JSON** includes every frame and detailed diagnostic samples. A paused check restarts the interrupted scene and keeps previously completed comparisons on that phone. There is no sign-in or automatic report upload. The results link includes device and graphics details, browser, timings and interruption count in the URL fragment. Share it only with the people reviewing the run.

## Scope

Little Orbit, Glassbreaker, Needle Drop, Paper Flight, Home Crowd and Skywriter all run on the Hype Rivals PixiJS 8.23.0 WebGL 2 renderer. Each scene uses the same 780 × 1,688 drawing buffer, artwork, timing, multisampling request and underlying screen throughout. The captures use local game fixtures at RichDog revision 65ff57138. The phone check is silent. Pixel density stays at 2× throughout the test.

A redraws the captured screen. B plays the original After Hours 11 animation. C plays the optimized version. Each plays once unassisted and once with scripted input. The order reverses on the second pass and varies across the six scenes. For Skywriter, a custom heart replaces the crown in the second pass. Every pass follows texture preparation and warm-up. Network, preparation, draw probes and image comparisons are outside the playback windows.

## Reading a result

- Each run includes the gap after its last frame. The optimized effect must average at least 60 FPS before rounding and reach 60 frames in every full rolling second of **both** runs. An effect also needs multisample antialiasing and zero differing pixels on the device. A 60 Hz panel can report 59.94 even with a plain screen. The result preserves that difference.
- Frame rates measure browser animation callbacks that submitted draws. The JSON includes their timestamps, actual start times, CPU submission durations, setup time and estimated display rate. Browser callbacks cannot verify physical Android frame presentation. Production UI, simulation, network load and audio need separate checks in the app.
- **Drawing time and cost** uses 24 matched samples per version and scene. Each sample ends with a one-pixel synchronous readback. Order rotates through all six permutations. Change is the percentage difference in median draw time against B. Overhead uses A. The readback can be costly on tile-based GPUs. No synchronous readback is added to ordinary playback.
- **Image comparison and setup** compares four full RGBA images per scene at identical times and gestures on the same device. The JSON includes the first differing pixel and maximum channel difference. Texture memory is an estimate for scene textures, excluding the framebuffer and driver overhead. The optimized backdrop retains about 5 MiB extra per active scene except Paper Flight.

The page reuses the adjacent effects directory for PixiJS, shared graphics and fonts. To run locally, serve the repository root and open /eleven/. Run `node --test eleven/metrics.test.cjs` with Node 22 or newer to check scoring and report decoding.
