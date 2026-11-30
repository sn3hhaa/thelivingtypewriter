# Planter leaves are edge-on grass blades, flowers invisible — `planter.ts` (attached; image LEFT reference, RIGHT ours)

Fix the foliage construction (box, rim, position and sway stay):
- Mound: points on an upper hemisphere-like dome over the box top (centre at the box top centre, radius x 0.9 / z 0.5 of the box half-sizes, height 0.5).
- Each LEAF at dome point P with outward normal N: `dummy.position.copy(P); dummy.lookAt(P.clone().add(N));` (leaf face +Z now points outward), then `dummy.rotateZ(rng() * Math.PI * 2)` and a small random tilt; scale 0.22-0.3 of a `heartLeaf({ length: 1, widthRatio: 0.55, fold: 0.2 })`. 200 leaves.
- Each FLOWER: a small sphere r 0.03 at P + N * 0.03 on the dome surface (70 flowers), colours pink #E9A3A0 / yellow #F2D36B / peach #F0A35E / white #F6EFE3 / coral #D9584A via instance colour on a white material.
- Leaf colours #4E8A3E / #6E9A48 / #8DB35F / #3F6B3A via instance colour on a white DoubleSide material. Return the complete file.
