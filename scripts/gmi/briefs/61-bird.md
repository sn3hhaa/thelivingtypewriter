# Bird eyes visible like the reference — `bird.ts` (attached; image: ours at two times — one eye hidden behind the head, the other on the silhouette edge)

Reference: both small black eyes are clearly visible on the FRONT of the face, just above the beak. Copy verbatim except:
1. Head rest turn: `-1.11 + yaw` -> `-0.55 + yaw` (face mostly toward the camera, beak still angled to screen-left).
2. Eyes: black spheres r 0.045 at head-local (-0.26, 0.17, 0.1) and (-0.26, 0.17, -0.1) — on the face front above the beak, both visible from the camera; add a tiny white highlight sphere r 0.012 on each, offset (-0.035, 0.015, 0) from the eye centre.
3. Neck filler sphere r 0.28 -> 0.25 (its edge showed as a frill through the head).
