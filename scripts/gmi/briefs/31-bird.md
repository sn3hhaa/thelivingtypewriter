# Bird — match the reference (image: LEFT reference, RIGHT ours) — `bird.ts` attached

Ours is a round snowman. The reference bird is an UPRIGHT, ELONGATED white duck: height ≈ 1.7 × width;
a broad rounded bottom narrowing smoothly up into a smaller round head (no separate ball, no neck seam),
a slightly forward-leaning head; a clear orange-red beak (#E0603A) pointing LEFT (screen-left) and a
little down, about 0.35 of the head width long; tiny black dot eyes; a soft wing shape on its side; a
small red (#C2402E) block of feet at the bottom front, sitting on a CURLED olive leaf (#A3B04A with a
lighter '#C5CF7A' tip and a darker edge), not a flat bright-green disc.
Build (keep the rod, pad position, motion schedule, exact t=0 rest pose):
- Body+head as ONE LatheGeometry silhouette (r, y): (0,0) (0.30,0.03) (0.40,0.18) (0.40,0.40) (0.33,0.58)
  (0.22,0.72) (0.19,0.82) (0.22,0.95) (0.21,1.08) (0.14,1.18) (0,1.21), 48 segments, C.bird,
  roughness 0.95, emissive '#FFFFFF' 0.18; tilt the top 8 deg forward.
- Beak: cone radius 0.07, length 0.2 at y 0.98, pointing to screen-left: direction (-0.85, -0.2, 0.45).
- Eyes r 0.025 on both sides of the head, front-facing enough that both are visible.
- Wing: white flattened ellipsoid on the camera side (0.08 x 0.3 x 0.22) with a C.birdShade lower edge.
- Feet: red box 0.18 x 0.08 x 0.12 under the front.
- Leaf pad: `heartLeaf({ length: 1, widthRatio: 0.55, fold: 0.35, curl: 0.3 })` scaled 1.0, lying
  near-horizontal, tip pointing left, colour as above.
- Total bird height 1.35 above the pad (scale after building with a Box3 measurement).
Return the complete file.
