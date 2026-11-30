# Task — `src/components/environment/bird.ts` (replace)

Images: (1) close-up of the reference's bird, (2) current render.

In the reference the bird stands on a light-green LEAF PAD at the end of the silver bail rod, which
extends to the left past the left knob - it is not a twig. Return ONE complete file exporting
`createBird(): Component`:
1. Rod extension: silver cylinder (C.rod, r 0.06) continuing the upper bail rod line from
   (-5.0, 4.46, -2.95) to (-6.6, 4.46, -2.95); at its end a flattened leaf pad (scaled `heartLeaf` or a
   squashed rounded disc, colour '#A9C46A', 0.6 x 0.35, slightly cupped) lying almost flat, tip pointing left.
2. Bird (about 0.95 tall), standing on the pad at (-6.55, 4.5, -2.95), facing the viewer (+Z, turned
   25 deg toward +X): plump teardrop body (C.bird, roughness 0.95; sphere scaled 0.42/0.46/0.36, tilted
   back 15 deg), short upturned tail (cone), folded wings (C.birdShade ellipsoids on the sides), round head
   r 0.2 on top-front, small orange-red beak (C.beak cone, pointing forward), black eyes r 0.025 on both
   sides, two short orange legs + feet (C.beak) on the pad.
3. Motion (deterministic, exact rest pose at t = 0): breathing body scale 1 + 0.015*osc(t, 5);
   head yaw = 0.55*(pulse(t, 2.5, 4.5) - pulse(t, 8.5, 10.5)); a quick tail flick during 6.5-7.0 s
   (pulse); a tiny body bob (y +- 0.01, osc(t, 5)).
Integer cycles only; `pulse`, `osc` from loop.ts. No unused imports/locals.
