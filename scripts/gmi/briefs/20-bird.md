# Match the reference bird — `src/components/environment/bird.ts` (your file attached)

Image: LEFT = reference bird, RIGHT = ours. Ours reads as a grey ball seen from behind — no beak, no
face. The reference: a white duck-like bird standing upright on the leaf pad, body a smooth PEAR shape
(wide bottom, narrowing into the head without a visible neck seam), head facing LEFT-FRONT (toward -X
and +Z) with a short orange-red beak (#E0633A) pointing left, two small black dot eyes, a faint wing line,
red-orange blocky feet (#C9452F) on the pad.
Fix (keep the rod extension, leaf pad, motion schedule and exact rest pose):
1. Body: LatheGeometry pear profile (r, y): (0,0) (0.26,0.04) (0.34,0.2) (0.32,0.42) (0.24,0.6)
   (0.2,0.72) (0.21,0.86) (0.15,0.98) (0,1.02), 40 segments; MeshStandardMaterial C.bird,
   roughness 0.9, emissive '#FFFFFF' emissiveIntensity 0.18 (so it reads white, not grey).
2. Orientation: the whole bird group yaw so the beak points toward (-0.8, 0, 0.6) (left-front).
3. Beak: cone r 0.05, length 0.14 at the head front (y 0.86), pointing along the facing direction.
   Eyes: black spheres r 0.022 on both sides of the head, slightly forward.
4. Wings: two flattened ellipsoids (C.birdShade, emissive 0.1) hugging the sides at y 0.35-0.55.
5. Feet: two small red-orange rounded boxes on the pad.
Keep the scale so it is ~1.3 tall standing on the pad. Return the complete file.
