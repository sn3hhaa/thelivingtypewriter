# Solid key caps — `src/components/typewriter/keyboard.ts` (attached)

Image: LEFT reference keys, RIGHT ours. The user says our keys "look like empty circles". Make EVERY key
(including the front row and the big front-right key) a SOLID cap — no hollow rings, no dark hole:
- Cap: lathe profile (r, y), CAP_R = 0.37: (0,0.02) (CAP_R-0.03,0) (CAP_R,0.04) (CAP_R,0.17)
  (CAP_R-0.03,0.21) (CAP_R-0.08,0.215) (CAP_R-0.11,0.2) (0,0.195) — a thick red cap (C.key '#B23A2C')
  with only a very shallow dish.
- Top: a filled disc (radius CAP_R-0.1, height 0.01) at y 0.198, colour '#A8342A' (just slightly darker
  than the rim, so it reads as a filled top, not a hole), and a thin lighter rim ring '#CF5A44' at y 0.216.
- Keep: tall dark stems, CAP_LIFT, row layout, spacing, the big front-right key (now solid, radius 0.45),
  space bar placement, nodding, `KeyInfo` and `KEY_POSITIONS` exports.
Return the complete file.
