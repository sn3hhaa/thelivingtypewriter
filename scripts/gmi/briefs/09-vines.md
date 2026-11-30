# Task — `src/components/plants/vines.ts` (new) and `src/components/plants/plants.ts` (replace)

Images: (1) close-up of the reference's left side (vine spilling from the housing's top-left corner down
the left side, sprigs trailing over the left knob and along the roller), (2) close-up of the right side
(long vine curtain from the right knob down the right side), (3) current render.

Return TWO complete files:
- `src/components/plants/vines.ts` exporting `createVines(): Component`
- `src/components/plants/plants.ts` containing only these two lines:
  export { createPhilodendron } from './philodendron.ts';
  export { createVines } from './vines.ts';
  (philodendron.ts is written in parallel.)

Vines (pothos-like, as in the close-ups: rounded heart leaves 0.2-0.32 long, alternating dark C.leafDark,
mid C.vine and light C.vineLight greens, densely packed, overlapping, drooping):
- InstancedMesh with `heartLeaf({ length: 1, segT: 18, segR: 4, fold: 0.2, curl: 0.25 })` scaled per
  instance, material `paint('#ffffff', { side: THREE.DoubleSide, rough: 0.6 })`, colours via `setColorAt`.
- Stems: TubeGeometry r 0.018, C.stem, along each strand path.
- Strands (CatmullRom paths; each strand is its own THREE.Group pivoting at its anchor):
  LEFT  - 4 strands anchored along the housing's top-left edge (x -5.0..-4.2, y 3.55, z -2.6..-0.6), each
          arching out to x ~ -5.45 and hanging down to y 1.3-2.3; plus 3 sprigs draping over the left
          knob/roller end (anchors x -4.6..-3.8, y 4.6, z -3.4) hanging 0.5-0.9 down the front.
  RIGHT - 4 strands from the right knob/frame (x 4.9..5.3, y 4.0-4.4, z -3.4..-2.6) and the right housing
          corner (x 5.2, y 3.55, z -1.0..-0.3), arching out to x ~ 5.55 and hanging down to y 0.9-1.8.
  TOP   - 2 sprigs lying along the roller top (x -3.4..-1.6, y 4.68, z -3.35) and 1 near the right spool
          (x 2.2, y 4.05, z -2.3).
- Leaves every 0.12 along each path (at least 260 in total), alternating sides, offset 0.06 sideways,
  oriented so the leaf face points outward from the typewriter and toward the camera (+Z/+X), with
  deterministic `rng` jitter (+-25 deg), slightly larger near the top of each strand.
- Motion: strand group rotation = a*osc(t, 1 or 2, phase) about a horizontal axis (<= 3 deg); per-leaf
  flutter osc(t, 3, phase) <= 6 deg (recompute instance matrices each frame from stored base transforms).
  Leaves stay attached because stems and leaves share the strand group (use one InstancedMesh per strand
  or compose matrices with the strand transform).
Integer cycles only; `rng(seed)` at build time. No unused imports/locals; nothing omitted.
