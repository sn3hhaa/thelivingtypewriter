# Rewrite — `src/shaders/waterfall.frag` (the falling-water sheets)

Images: (1) reference, (2) render of the current scene. The falling sheets in image 2 (cascade on the
paper, the main fall over the roller, the spill over the recess lip, the lower-left spill) all use this
shader. The current file (attached, a draft by another developer) reads as a scrolling texture.

Return the complete `src/shaders/waterfall.frag`. Keep the **exact uniform and varying interface** (the
material factory in `src/materials/water.ts`, attached, sets them) and keep `common.glsl` helpers
(`fbm`, `vnoise`, `TAU`, `voronoi`) — they are prepended to the shader.

Make it read as falling water in an illustrated style like the reference:
- vertical white streaks that stretch and speed up toward the bottom (acceleration along `vUv.y`),
- a bright smooth lip at the top (`uFoamTop`), whitewater/foam at the impact (`uFoamBottom`),
- broken, slightly ragged side edges with alpha, a darker turquoise core and lighter edges,
- subtle horizontal ripple bands.
Hard rule: **seamless 15 s loop** — any time dependence must be via `uTime * uCycles / uLoop` phases
inside `cos/sin(TAU * …)` (integer cycles), as the current file does. No `fract(uTime * k)` with
non-integer k. End with `#include <colorspace_fragment>`.
