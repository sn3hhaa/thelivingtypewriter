# Task — `src/components/plants/philodendron.ts` (new)

Images: (1) close-up of the reference's philodendron (right of the paper), (2) current render.

Return ONE complete file exporting `createPhilodendron(): Component`.
In the reference: 3 large heart-shaped leaves, deep green (C.leafDark) with a pale midrib and pale curved
lateral veins (`leafMaterial(C.leafDark, C.leafVein, 0.7)` draws the veins from the `leafCoord` attribute
of `heartLeaf`), glossy, slightly folded along the midrib, overlapping each other, rising from behind the
right half of the roller and leaning out to the right beside the paper's right edge; the largest leaf on
top facing the viewer, the others lower and turned more to the side.
- Leaves: `heartLeaf({ length: L, widthRatio: 0.66, fold: 0.3, curl: 0.12, lobe: 0.16 })` with
  L = 2.0, 1.7, 1.45; stems TubeGeometry r 0.035 (C.stem) from (x 2.9..3.6, y 4.3, z -3.95) curving up to
  the petioles at y 7.4, 6.4, 5.5 and x 3.9, 4.4, 4.0 (the paper's right edge is at x ~ 3.4; the paper
  plane leans back from z -3.75 at y 4.35).
- Orientation: each leaf's face (+Z of the leaf geometry) toward the camera (camera azimuth 22 deg from +Z
  toward +X, elevation 28 deg), tips pointing up-right, yaw spread +-35 deg between leaves, so all three
  read clearly.
- Motion: each leaf pivots at its petiole by <= 3 deg with `osc(t, 1 or 2, phase)`; stems static.
Integer cycles only. No unused imports/locals.
