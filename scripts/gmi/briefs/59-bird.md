# Bird: four exact line fixes — `bird.ts` (attached). Copy verbatim except:

1. The body-facing line was dropped in your last rebuild: right after `bird.position.set(-6.8, 4.3, -2.95);` add `bird.rotation.y = 1.63;` (turns the bird front, local -X, toward the camera; with the existing head rest yaw -1.11 the beak then points screen-left).
2. Eyes are INSIDE the head sphere (head radius ~0.29 at that height): positions (-0.27, 0.13, 0.11) and (-0.27, 0.13, -0.11).
3. Beak base out of the head: `beak.position.set(-0.32, 0.12, 0)`.
4. Size: `bird.scale.set(1.2, 1.2, 1.2)` and in update `breathing * 1.2` (was 1.5, too big); wings `wingGeom.scale(0.3, 0.24, 0.06)` at z ±0.42.
