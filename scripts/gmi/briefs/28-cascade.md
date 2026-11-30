# Flat animated cascade over the drawn picture — `src/components/water/cascade.ts` (attached)

Images: (1) reference sheet close-up, (2) current render.
A parallel task turns the wooden hills into a flat drawing on the sheet and sets
`GORGE = { ledges: [[-0.55,0.55,3.9,0.03], [-0.8,0.8,3.0,0.03], [-1.1,1.1,2.1,0.03]], topY: 4.6, rockX: 0 }`
(paper-local; depth 0.03 = flush with the sheet). Rewrite cascade.ts so the moving water lies FLAT on the
paper (z 0.035–0.06), like water painted into the picture that moves:
1. Falls: flat `fall()` ribbons (all points at z 0.04) from topY to ledge 0 as two streams at x -0.22 and
   0.22 (width 0.36 each), then from each ledge's yTop down to the next ledge's yTop spanning 90% of the
   next ledge width, then from the last ledge down to v 1.6 (the drawn pool), width 2.1.
2. At every ledge yTop: a horizontal white foam band — a flat `fall()` ribbon 0.12 tall spanning the ledge
   width with foamTop 1.0, opacity 0.95, at z 0.05.
3. A flat animated pool band: `flatSurface` is horizontal — instead use a vertical PlaneGeometry
   (2.3 x 0.4) at y 1.45, z 0.045 with `waterSurfaceMaterial` (flow (0.15, 0), opacity 0.55, edgeFoam 0.5).
4. Splash emitters (30–40 small particles) at each ledge, origin z 0.08, small forward velocity.
5. The group is added to `paperFrame` inside createCascade and returned; index.ts must NOT add it again.
Return the complete file. No unused locals.
