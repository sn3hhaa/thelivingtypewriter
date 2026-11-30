# Fix — `src/components/water/pool.ts` and `src/components/plants/vines.ts` (your files attached)

Images: (1) reference pool close-up, (2) reference left-side vines, (3) current render.
Return both complete files. Do not touch anything else and do not remove features.

## pool.ts
1. Ripple and foam centres are in WORLD UNITS of the plane (the shader does `p = vUv * uSize`), not 0..1:
   use `V4(landUV.x, landUV.y, 0.26, 1.0)` (ripple) and `V4(landUV.x, landUV.y, 0.95, 1.0)` (foam).
   Note PlaneGeometry rotated -90 deg about X: uv.y runs from the back (z0) to the front (z1), so
   landUV = (land.x - R.x0, land.z - R.z0) is correct.
2. Still reads olive-green: the bed at `yRecess + 0.02` is below the body's interior box (top at
   yRecess + 0.035). Put the bed at `L.housing.yRecess + 0.06` and give the surface `edgeFoam: 0.25`.
3. Lily pads have no veins: give each pad a CanvasTexture (128 px, drawn once): C.lily fill, 11 thin
   darker radial lines from the centre, lighter rim — like the reference — on the CircleGeometry
   (keep the V-notch).

## vines.ts
1. The leaves are specks: `heartLeaf({ length: 0.28 })` scaled again by 0.2–0.34 makes them ~0.07 long.
   Build the geometry with `length: 1` and scale each instance to 0.22–0.34 (reference leaves are about
   half a key wide).
2. Strands must be visibly lush: 22 leaves per strand, overlapping, offset alternately ±0.07.
3. Remove the unused local `v`.
