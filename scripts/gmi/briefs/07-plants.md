# Fix — `src/components/plants/plants.ts` (your current file attached)

Images: (1) reference, (2) current render. Problems: `osc(t, 1 + i*0.2)` breaks the 15 s loop (cycles
must be integers); the vines are almost invisible (a few thin dark lines) while the reference shows
lush cascades of bright green leaves down both sides; only one philodendron leaf reads.

Return the complete file, still exporting `createPhilodendron()` and `createVines()`. Required:
1. Philodendron: 4 leaves, length 1.5–2.0, fanned out (different yaw/pitch so all four are visible,
   facing +Z/+X toward the camera), on stems curving up from behind the roller's right half
   (x 2.6…4.2, y ≈ 4.3, z ≈ −3.9) to heights 5.2–7.0, right of the paper. Sway with integer cycles.
2. Vines: total ≥ 220 leaves (InstancedMesh, `heartLeaf({length: 0.28, segT: 16, segR: 4})`,
   `paint('#ffffff', {side: DoubleSide})` + per-instance colours from C.vine / C.vineLight / C.leafMid,
   leaf size 0.22–0.34). Strands (CatmullRom paths, stems as TubeGeometry r 0.02, C.stem):
   - left: 3 strands starting on the housing top-left (x −4.9…−4.3, y 3.6–4.2, z −3.0…−1.2), going out
     past the left edge (x ≈ −5.4) and hanging down to y 1.4–2.2;
   - right: 3 strands from near the right knob (5.0, 4.2, −3.3) and right housing corner (5.2, 3.5, −0.8),
     out past x ≈ 5.5 and down to y 1.0–1.8;
   - sprigs: 2 lying along the roller top (x −3.6…−1.4, y 4.65, z −3.4), 1 near the right spool.
   Leaves every 0.13 along each strand, alternating sides, normals facing outward and toward the camera.
3. Motion: each strand rotates about its anchor by `angle = a * osc(t, 1 or 2, phase)` with the angle
   scaled by distance along the strand (≤4° at the tip); per-leaf flutter `osc(t, 3, phase)` ≤6°.
   Recompute instance matrices each frame from the same rotation so leaves stay on their stems
   (stems may be rebuilt per frame or rotated as a whole with their strand group).
