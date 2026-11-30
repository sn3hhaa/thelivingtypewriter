# Task — plants: `src/components/plants/plants.ts`

Images: (1) reference, (2) current render (no plants yet).

Return ONE complete file `src/components/plants/plants.ts` exporting exactly
`createPhilodendron(): Component` and `createVines(): Component` (another file imports those names).
Use the existing `heartLeaf` (src/geometry/leaf.ts) and `leafMaterial`/`paint` (src/materials/standard.ts).
Deterministic, seamless 15 s loop (`osc` integer cycles), `rng(seed)` at build time only.

1. Philodendron: 3–4 large dark-green heart leaves (length 1.4–2.0, `leafMaterial()` with pale veins) on
   thin stems (C.stem) rising from behind the roller at its right part (x ≈ 2.6…4.2, y ≈ 4.3, z ≈ −3.9)
   up beside the right edge of the paper (paper at x 0.9 ± 2.5, rising from y 4.35, tilted back), facing
   the viewer (+Z, slightly toward +X) as in the reference. Gentle sway (a few degrees, 1–2 cycles/loop).
2. Vines (pothos): InstancedMesh of small heart leaves (length 0.22–0.34, `heartLeaf` low-res,
   colours varied between C.vine, C.vineLight, C.leafMid via instance colour) along thin stems
   (TubeGeometry, C.stem). Strands:
   - left side: 3 strands from the left end of the carriage/housing top (x ≈ −4.9…−4.3, y ≈ 3.6–4.2,
     z ≈ −3.2…−1.2) draping over the edge and hanging down the left side to y ≈ 1.2–2.0 (x ≈ −5.5);
   - right side: 3 strands from near the right knob (x ≈ 5.0, y ≈ 4.2, z ≈ −3.3) and the right housing
     corner (x ≈ 5.2, y ≈ 3.5, z ≈ −0.8), hanging down the right side to y ≈ 1.0–1.6 (x ≈ 5.5);
   - 2 short sprigs lying on top of the roller (x ≈ −3.5…−1.5, y ≈ 4.65, z ≈ −3.4) and one near the right
     spool (x ≈ 2.2, y ≈ 4.0, z ≈ −2.5).
   Leaves every ~0.16 along each strand, alternating sides, facing outward/toward the camera.
   Motion: each strand swings like a pendulum about its anchor (amplitude growing toward the tip,
   ≤ 4°), plus a tiny per-leaf flutter. Rebuild stem tubes per frame or bend them consistently with the
   leaves — leaves must stay attached to their stem.
