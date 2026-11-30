# Rebuild the bird to match the reference — `src/components/environment/bird.ts` (attached)

Image: LEFT reference bird, RIGHT ours. Keep: the silver rod extension, the pad position at the rod end,
the motion schedule (breathing, head turns, tail flick) and the exact rest pose at t = 0.
Rebuild the bird so it reads exactly like the reference:
1. FACING: the bird faces the CAMERA (camera direction from the bird, horizontally: (0.5, 0, 0.87)), with
   its head turned 30 deg to its right (screen-left), so BOTH eyes are visible and the beak points
   screen-left and slightly down.
2. Body: plump white rounded body (sphere scaled 0.42 x 0.44 x 0.38), C.bird, roughness 0.95,
   emissive '#FFFFFF' intensity 0.15; two folded wings as flattened white ellipsoids (C.birdShade) on the
   sides with a visible crease; short tail cone at the back.
3. Head: separate sphere r 0.24 sitting on top of the body, slightly forward (smooth overlap, no neck gap).
4. Beak: clearly visible orange-red ('#D9553A') cone, radius 0.07, length 0.2, from the head front,
   pointing in the facing direction and 20 deg down.
5. Eyes: two black spheres r 0.03 on the front of the head, 0.1 apart, above the beak.
6. Feet: a small red ('#C2402E') rounded block (0.16 x 0.12 x 0.12) under the front of the body on the pad.
7. Pad: a large flat olive-green leaf ('#A8B84F', lighter tip '#C6D27A'), 0.95 long x 0.5 wide, lying
   almost horizontal (tilted 10 deg toward the camera), tip pointing left, attached to the rod end.
8. Size: ~1.25 tall from pad to head top; feet resting on the pad top.
Return the complete file.
