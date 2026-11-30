# Bird details — `bird.ts` (attached; image: reference, then ours at t=0 and t=5.6). Copy verbatim except:

In body-local coordinates the bird FRONT is -X (beak direction) and its SIDES are ±Z.
1. Head rest turn: the body faces the camera, but the head must be turned toward screen-left so the beak shows in PROFILE like the reference. Add a constant rest yaw: `headGroup.rotation.y = -1.11 + yaw` (yaw = the existing motion) — at t = 0 the beak points screen-left.
2. Beak: cone radius 0.12, length 0.34, colour #E0603A, base at the head front (local -X, y = head centre - 0.03), tip direction (-1, -0.25, 0) in head space.
3. Eyes: black spheres r 0.04 at head-local (-0.2, +0.1, +0.12) and (-0.2, +0.1, -0.12).
4. Wings: they are currently on the FRONT (they read as a ring on the chest). Put them on the SIDES: flattened ellipsoids scale (0.38, 0.28, 0.07) at body-local (0.02, 0.5, ±0.44), white with a C.birdShade lower rim.
5. Feet: two red-orange (#C2402E) rounded blocks 0.17 x 0.1 x 0.14 at body-local (-0.32, 0.05, ±0.13), resting on the pad (visible in front of the body).
