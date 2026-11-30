# Fix — `src/components/environment/bird.ts` and `planter.ts` (current files attached)

Images: (1) reference, (2) current render. The bird reads as a tiny grey blob and its twig floats in
the air, not attached to the left knob. The planter is too small.

Return both complete files (same exports). Required:
1. Twig: TubeGeometry (r 0.05, C.branch) from INSIDE the left knob cap (−5.35, 4.1, −3.4) curving out
   to (−6.9, 4.45, −2.7), with one small leaf (`heartLeaf`, C.leafMid) at the tip.
2. Bird ≈ 1.0 tall, standing on the twig at (−6.35, 4.5, −2.85): plump white body (ellipsoid
   0.42 × 0.5 × 0.36, C.bird, roughness 0.9), wings (C.birdShade) folded on the sides, round head
   (r 0.2) on a short neck, orange beak cone (C.beak), black eyes, small upturned tail, two orange legs
   gripping the twig. Facing toward +Z/+X (the viewer), as in the reference.
   Motion (integer cycles / `pulse`): breathing scale ±1.5 % (`osc(t, 5)`), head turns at 3–5 s and
   9–11 s (yaw ±0.6 rad), a small tail flick at 7 s; exact rest pose at t = 0.
3. Planter: box 2.0 × 1.0 × 1.2 (RoundedBoxGeometry, C.planter) with rim (C.planterRim) at `L.planter`,
   soil top, a dome of 140 leaves and 45 flowers rising ≈0.55 above the rim (as in the reference).
