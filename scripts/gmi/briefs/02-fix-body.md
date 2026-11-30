# Fix round — `src/components/typewriter/body.ts` (+ `src/scene/layout.ts`)

Images: (1) reference, (2) render of YOUR previous version of these files (attached below as they are now).

Return the two complete files. Fix exactly these defects visible in image 2, keep everything else:

1. **Spools lost their cream tops.** Restore them: lathe cup (C.spool) with a small raised lip, and an
   inset cream disc (C.spoolTop, radius r−0.13) sitting just below the lip, as in the reference.
2. **Recess spill lip missing.** Restore the low lip across the front of the recess: x from R.x0−0.05 to
   R.x1+0.05, z from H.z1−0.3 to H.z1, top at y 2.94 (pool water is at 3.05 and spills over it).
3. **Left glass floats as a strip above the deck.** Instead: a yellow sill on the left side from the plinth
   up to (deck surface + 0.18) along the whole slope, and on top of it a glass pane filling the region
   where the old wall was, i.e. from the sill up to `wallTopY(z)`, same x range as `L.wallL`. Same glass
   material as before (transparent, depthWrite false, `userData.noCast = true`).
4. **Koi window shows dark triangles.** The cavity doesn't cover the hole. `WINDOW` spans z 0.55…2.85 and
   y 1.02…2.27; make `L.cavity` cover it with ~0.08 margin on every side, x from 3.82 to 5.12, and build
   it as an opaque inner tank: BackSide box (MeshStandardMaterial, '#1f7f8f', its own material instance —
   do not mutate a cached `paint()` material).
5. **Hood not changed.** For the upper-left and upper-right housing blocks use a profile whose front face
   leans back (≈0.25 from bottom to top) and whose top-front corner has radius ≈0.4, overhanging the deck
   by ~0.15 at the bottom — like the rounded hood in the reference.
