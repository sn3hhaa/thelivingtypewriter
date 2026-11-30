# Improve — `src/components/typewriter/paper.ts` (your working version attached — build on it)

Images: (1) reference canyon close-up next to the current render, (2) current full render.
Your current file (rounded wooden boxes with strata) renders correctly — keep that technique
(RoundedBoxGeometry + the wood texture), only change the layout:

1. **Fill the sheet's width**: wood from x -2.45 to 2.45 (the sheet's edges), hills occupying the upper
   ~60% (y from ~2.2 up to 4.6-5.1), like the reference.
2. **Bumpy hill tops**: build each side from 7-9 overlapping rounded boxes of different widths (0.5-1.1),
   heights and depths (deterministic values, listed as a constant array), so the top silhouette has 3-4
   rounded humps per side and the lower boxes protrude further toward the viewer (depth 0.5 at the top ->
   0.9 at the bottom). Box corner radius 0.14-0.2.
3. **Wider gorge with a middle rock**: gorge from x -0.75 to 0.7. A narrower wooden rock in the middle of
   the gorge (x -0.12..0.12, from y 3.0 to 4.3, depth 0.55) splits the upper cascade into two streams as in
   the reference.
4. **Wider ledges**: three ledges spanning the gorge, widening downward: x (-0.75, 0.7), (-0.95, 0.9),
   (-1.25, 1.2); tops at y 4.25, 3.45, 2.6; depth 0.62 / 0.76 / 0.92; export them in `GORGE.ledges`
   ([x0, x1, yTop, depth], `as const`) and `GORGE.topY = 4.85`. Also export `GORGE.rockX = 0` (new field).
Return the complete file.
