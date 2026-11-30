# Bird exactly like the reference — `src/components/environment/bird.ts` (attached)

Images: (1) reference close-up of the bird, (2) current render.
Reference: a plump white duck sitting on a light-green leaf at the end of the silver rod; body is a big
soft rounded pear, head round and big (~0.55 of body width) with NO visible neck, small black dot eyes,
a short orange-red beak pointing LEFT and slightly down, little red-orange feet on the leaf, a short tail
point at the back right. It faces left (toward -X / screen-left) with its body turned 3/4 to the viewer.
Keep the rod, the leaf pad position, motion schedule and t = 0 rest pose; return the complete file with:
- body: SphereGeometry scaled (0.46, 0.5, 0.42), C.bird, emissive '#FFFFFF' 0.2, roughness 0.95;
- head: sphere r 0.27 at (−0.12, 0.55, 0.05) relative to the body centre (overlapping the body);
- beak: cone r 0.075 length 0.2 from the head toward (−1, −0.25, 0.35), colour '#E0603A';
- eyes: black spheres r 0.028 on the head's front-left, both visible to the camera (camera direction
  (0.5, 0.5, 0.87));
- wing: a white flattened ellipsoid on the visible side with a soft grey (C.birdShade) edge;
- tail: small cone pointing back-right-up;
- feet: two small red-orange ('#C9452F') boxes on the leaf pad;
- whole bird ~1.35 tall from pad to head top, feet exactly on the pad.
