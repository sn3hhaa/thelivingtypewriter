# Second attempt: you dropped `export interface KeyInfo` and `export const KEY_POSITIONS` last time — the fish module imports them. Keep BOTH exports, listing exactly the keys built.

# Match the reference keys — `src/components/typewriter/keyboard.ts` (your file attached)

Image: LEFT = reference keys, RIGHT = ours. Differences to fix (keep rows/positions, `KEY_POSITIONS`,
nodding, space bar):
1. **Height**: reference keys stand TALL — the cap underside is ~0.45 above the water surface, with a
   clearly visible dark stem between water and cap. Set CAP_LIFT = L.waterDepth + 0.45.
2. **Stems**: dark brown-black '#3A2420', radius 0.055, visible.
3. **Caps are cups**: thick red rim with a darker recessed dish. Lathe profile (r, y), CAP_R = 0.34:
   (0,0.04) (CAP_R-0.03,0) (CAP_R,0.04) (CAP_R,0.17) (CAP_R-0.03,0.21) (CAP_R-0.09,0.21)
   (CAP_R-0.12,0.15) (0,0.13)  — outer wall C.key '#B23A2C', and a separate inner dish disc
   (radius CAP_R-0.12, at y 0.135, colour '#8C2A20') so the centre reads darker, the rim top lighter
   (rim highlight ring '#CF5A44', thin, at y 0.212, between radii CAP_R-0.09 and CAP_R-0.02 — not coplanar
   with anything).
4. **Ring keys** (front row + the big one): same height and stem; hollow ring profile with inner radius
   0.6·CAP_R, lighter top ring, water visible through the hole.
Return the complete file.
