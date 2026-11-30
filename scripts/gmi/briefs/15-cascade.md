# Task — `src/components/water/cascade.ts` (new) + `src/components/water/index.ts` (attached)

Images: (1) reference canyon/cascade close-up next to the current render, (2) current full render.
In the reference the cascade is WIDE: two streams split by a middle rock at the top, merging below,
each ledge edged with a bright white foam line, splashes at every step, and a wide turquoise pool at the
bottom of the gorge before the water runs down the sheet. Ours is one narrow ribbon.

1. New file `src/components/water/cascade.ts` exporting `createCascade(paperFrame: THREE.Group): Component`
   that builds everything on the paper (paper-local coordinates, children of `paperFrame`):
   - top falls: TWO sheets from `GORGE.topY` down to ledge 0, centred at x = -0.38 and x = +0.36
     (either side of `GORGE.rockX`), width 0.55 each, then one sheet per lower ledge spanning ~85% of
     that ledge's width (use `GORGE.ledges`, which a parallel task widens; read all values from it);
   - on each ledge a flat pool surface (`waterSurfaceMaterial`, opacity 0.75, `edgeFoam` 0.5) and a
     white foam LINE along its front lip (a thin `waterfallMaterial` ribbon 0.12 tall with foamTop 1.0,
     or a white emitter line);
   - splash emitters at each step (40-60 particles, small).
   Reuse the `fall()` and `flatSurface()` helper logic from index.ts (copy them into cascade.ts).
2. `index.ts`: remove ONLY the "Cascade on the paper" section and the cascade splash emitters, and call
   `createCascade(paperFrame)` instead (add its group and update). The MAIN fall must still start from
   the last ledge (`GORGE.ledges[2]`) as now — keep that and everything else exactly.
Return both complete files.
