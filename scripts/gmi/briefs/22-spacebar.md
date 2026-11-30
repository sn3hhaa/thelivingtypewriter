# Small fixes ONLY (files attached) — return each file identical except the listed edits

Image: current render — the cream SPACE BAR now lies on the floor in front of the typewriter.

1. `src/components/typewriter/keyboard.ts`:
   - The space bar must sit on the front lip, parallel to the front edge: a RoundedBoxGeometry
     (4.8, 0.2, 0.45) in WORLD space at (-0.55, 1.68, 3.5) with NO rotation, added to `group` (not to the
     tilted deck frame), on two short dark stems (y 1.45..1.6) at x -2.2 and 1.1, z 3.5.
   - Remove the unused `topMat`.
2. `src/components/environment/planter.ts`: remove the unused `leafMat` and `flowerMat`.
