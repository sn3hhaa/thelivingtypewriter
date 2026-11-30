# Natural cascade on the paper — `cascade.ts` and `paperArt.ts` (attached; image LEFT reference sheet, RIGHT ours)

Ours is a rigid "pagoda": rectangular sheets with straight edges, straight foam bars, a rectangular pool band. Reference: two streams pour from NOTCHES between the hill tops, either side of a central brown ROCK, over wide UNEVEN steps; foam lines are WAVY white bands; water sheets have irregular, curving edges that widen downward; a foamy pool at the bottom.
## paperArt.ts
- Add a central rock in the gorge: rounded brown shape (u -0.18..0.18, v 3.0..4.3) with the same strata style; notches in the hill tops at u -0.35 and +0.35 (v ~4.55) where the streams start.
## cascade.ts (paper-local, flat, z 0.04-0.06)
- Two top streams from (±0.35, 4.55) down to v 3.9, each a `fall()` whose width grows 0.25 -> 0.55 and whose centre path curves slightly outward.
- Steps: 3.9 -> 3.05 (width 0.9 -> 1.4), 3.05 -> 2.15 (1.3 -> 1.8), 2.15 -> 1.55 (1.7 -> 2.3): width functions that taper/widen smoothly, centre paths with a gentle S-curve (x offset 0.06*sin) so edges are not straight lines.
- Foam: replace each straight foam bar with a WAVY ribbon: a `fall()` through 9 points along the step edge with y offset 0.04*sin(k*1.3), 0.12 tall, foamTop 1.0.
- Pool: remove the rectangular animated band; instead a flat `fall()` ribbon 2.4 wide x 0.35 tall shaped as an ellipse-ish band (width function 2.4*sqrt(1-((s-0.5)/0.5)^2)) with low opacity 0.6 + foam particles along its top edge.
- Keep the splash emitters. Return BOTH complete files.
