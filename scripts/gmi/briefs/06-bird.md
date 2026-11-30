# Task — bird, planter and life assembly

Images: (1) reference, (2) current render.

Return THREE complete files:
- `src/components/environment/bird.ts` exporting `createBird(): Component`
- `src/components/environment/planter.ts` exporting `createPlanter(): Component`
- `src/components/environment/index.ts` exporting `createLife(): Component`, which combines
  `createKoiPair()` from '../fish/koi.ts', `createPhilodendron()` and `createVines()` from
  '../plants/plants.ts', `createBird()` and `createPlanter()` into one group whose `update(t)` calls
  each child's update. (Those modules are being written in parallel with exactly those export names.)

Deterministic, seamless 15 s loop; `rng(seed)` at build time only.

1. Bird: small plump white duck/gull-like bird (≈0.9 tall incl. head), C.bird body with slightly greyer
   wing (C.birdShade), round head, small orange beak (C.beak) and orange feet, black eyes, short tail.
   Perched on a short green twig (C.branch, TubeGeometry) that sticks out to the left from the left knob
   (knob centre ≈ (−5.1, 4.1, −3.4)) to about (−6.8, 4.6, −2.6), with one small leaf at the twig tip.
   Bird stands on the twig at ≈ (−6.2, 4.55, −2.8), body facing the viewer/right as in the reference.
   Motion: breathing (tiny scale pulse), 2–3 head turns at scheduled times (use `pulse(t, start, end)`
   from loop.ts), one small shuffle/tail flick; returns exactly to its rest pose at t = 0 = 15.
2. Planter: dark-green rectangular box (C.planter, rim C.planterRim, ~1.9 × 0.95 × 1.15, rounded) on the
   floor at `L.planter` (x 6.35, z 2.75), soil top (C.soil), a dome of ~120 small round leaves
   (InstancedMesh, greens) and ~40 tiny flowers (InstancedMesh spheres, C.flowerA/B/C), very slight sway.
