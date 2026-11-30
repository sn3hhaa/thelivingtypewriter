# Fix — paper canyon, carriage (`paper.ts`, `carriage.ts`, `textures.ts`)

Images: (1) reference, (2) render of the current scene (your current files attached; the water is a
separate module that reads `GORGE`).

Return the three complete files. Fix:

1. **Sheet placement**: the sheet must stand in the roller and rise from it: local y from −0.2 to
   L.paper.h − 0.2 (it currently starts 1.2 below the roller and its top is too low).
2. **Canyon looks like flat boxes.** In the reference the wood forms two big rounded *hills* with
   irregular, bumpy top silhouettes covering the upper ~60% of the sheet, made of many thin horizontal
   strata, stepping down toward a central gorge. Build each side from several overlapping rounded slabs of
   varying width/height/depth (deterministic `rng`), tops rounded, the lower slabs protruding further
   toward the viewer than the upper ones. Keep `GORGE` (same shape of export) and put the three ledges
   inside the gorge so the cascade steps down them; ledge depth must reach the front of the slabs beside it.
3. **Wood texture**: the current one is pale with a few bars. Draw dense, wavy horizontal strata (3–10 px
   bands, 60–90 of them on a 512 canvas) alternating C.woodA / C.woodB / C.woodC with thin dark grain
   lines, like the reference. Map it so strata stay horizontal and ~0.08 world units thick on every slab
   (set `repeat` per slab from its size).
4. **Carriage**: restore what was dropped — a slim paper table behind the roller (C.frame), small rod-end
   caps, and two olive frame rods curving up and back at the right end (see reference, right of the
   roller). Remove the unused `tube` import if you don't use it (TypeScript `noUnusedLocals` fails).
