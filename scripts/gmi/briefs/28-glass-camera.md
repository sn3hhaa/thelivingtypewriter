# Bigger framing + glass right panel — `isometric.ts` and `body.ts` (attached)

Images: (1) reference close-up — the RIGHT side of the keyboard section is a big GLASS panel: bright
turquoise water with light streaks and bubbles, a koi clearly swimming behind it; (2) current render.

## isometric.ts — return identical except
`viewHeight: 14.7` (the typewriter must be bigger in frame; target and angles unchanged).

## body.ts — return identical except
1. Bigger window, like the reference's glass panel: `WINDOW` = [[3.45, 0.92], [3.45, 1.55], [0.05, 2.6],
   [0.05, 0.92]], corner radius 0.16 (stays under `wallTopY`). Keep the shallow tank technique (inset
   prism 0.12, x from L.wallR.x1 - 0.26 to L.wallR.x1 - 0.02, BackSide) but colour it bright turquoise
   '#3AA9B8'.
2. Pebble back plate as now but `waterFloorMaterial(..., { pebbleScale: 3.0, caustic: 0.8, deep: '#2B9BAD',
   mid: '#62C9CF', light: '#B4EDE6' })`.
3. Glass front plane: `waterSurfaceMaterial(..., { flow: (0, -0.2), opacity: 0.18, glint: 1.2, streak: 1 })`
   plus a thin white glass highlight: a narrow transparent white plane (opacity 0.35) diagonal across the
   window, like the reference's reflections.
