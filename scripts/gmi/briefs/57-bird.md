# Bird like the reference, bigger — `bird.ts` (attached; image LEFT reference, RIGHT ours)

Reference: a TALL upright white duck (height about the spool diameter, ~1.7 units), pear-shaped body whose head flows smoothly out of the body (no separate ball look), a big orange-red beak (#E0603A) to screen-left, two small black dot eyes, a soft wing outline on the side, red-orange (#C2402E) feet visible on a curved olive leaf pad (#A3B04A, lighter tip). Ours is a small snowman (round ball head on a round body).
Copy the file verbatim (rod, pad position, bird.rotation.y = 1.63, head motion) except the bird build:
- body lathe (r, y): (0,0) (0.36,0.04) (0.46,0.22) (0.46,0.5) (0.4,0.72) (0.31,0.9) (0.27,1.0), open top at 1.0;
- head group pivot at (0, 0.98, 0); head = lathe (r, y) relative to the pivot: (0.27,0) (0.3,0.1) (0.29,0.24) (0.22,0.38) (0.1,0.45) (0,0.47) — it continues the body silhouette so body+head read as ONE smooth duck shape;
- beak cone r 0.11, length 0.32 at head height 0.2, pointing to the head front (-X) and 15 deg down; eyes r 0.035;
- wing: white flattened ellipsoid on each side (0.06 x 0.42 x 0.3) at y 0.45 with a C.birdShade lower rim;
- feet: red-orange blocks 0.18 x 0.1 x 0.15 at the body front bottom, visible;
- leaf pad 1.25x larger;
- everything scaled so the bird is ~1.7 tall above the pad.
