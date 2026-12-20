# Victory Forge · 2× phone check

Open this folder on the Galaxy A50 in Chrome. Keep it in portrait, turn off battery saver and leave it visible for about a minute. Still screens are timed. At the end, copy the results link. Save JSON for all the frame timings. A pause, rotation or hidden tab discards the interrupted pass. Continue runs that pass again.

The check has its own storage key and result reader. It shares the original PixiJS 8.23.0 bundle, measurements, fonts and images under ../effects/. Results remain on the phone until shared. The part after # contains a compressed summary, including device details and performance. No sign-in or analytics. The game artwork belongs to Hype Rivals.

## What changes

All passes use the same captured game screens, 780 × 1,688 WebGL 2 buffer, 5.2-second timing and full scene geometry. All trophy versions use the same 49 original 672 × 672 WebP files. The test never loads the smaller 1× artwork.

- **Screen alone** redraws the original board and result control.
- **Original** loads nearby angles during the spin and may display the nearest available view.
- **Full preload** keeps the 49 decoded angles in GPU textures before the effect starts. Drawing selects the requested texture directly.
- **Packed tiles** omits 16 × 16 regions containing only transparent pixels. A GPU draw packs each angle into a 512 × 464 texture before playback. When the angle changes, one GPU draw restores the full image into a reusable 672 × 672 texture. An integer texel fetch preserves premultiplied RGBA8. The final transform, filtering and UVs are unchanged. Regenerate the occupancy map with Python 3 and Pillow using `python3 tiles.py` if the source art changes.

The two new paths release their trophy textures after each pass. Their estimated scene texture sizes include the two captured screens, common effects textures, offscreen backdrop and the trophy cache, including the reconstruction target where applicable. The estimates exclude the display buffers, CPU copies, decoded browser images, driver allocations and vertex buffers. Packed geometry bytes are in the JSON.

## How to read it

Playback order is screen, original, full, packed, then the reverse. Every variant runs twice. The reported FPS is total frames over total time. Low is the lowest count in any full rolling second in either run. A miss is a frame where the requested angle was unavailable during the same 710–5,050 ms window as the first check. Uploads counts new trophy image uploads during playback. Prep is the slower load time of the two runs, excluding the network, shader warm-up and verification. When comparing small differences, remember that the first pass also loads shared screen textures and later passes may benefit from browser caching.

The extra timing probes use 14 matched timestamps after each effect pass, reversing screen/effect order in the return pass. The original angle is requested first. Draw times include a synchronous one-pixel readback. The per-variant percentage compares the medians of 28 samples per condition. It measures isolated drawing work. Frame delivery during motion, including stalls due to texture loading, is reported separately.

The last step rebuilds the packed cache, reads all 49 restored textures and compares all 22,127,616 pixels to independent uploads from the original images on this device. Any difference is reported. Verification and readbacks are outside the real-time playback windows.

Look for zero changed pixels, no angle substitutions and a minimum of 30 in every rolling second. A long frame can still occur above that threshold. Browser animation callbacks cannot confirm OS presentation timing or the performance of a live game.

This check uses a copy of the renderer from the original phone check at 6f2e7e5. Its two small changes count uploads and route the trophy draw through the selected cache. The original check remains independent.
