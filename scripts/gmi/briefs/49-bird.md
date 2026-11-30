# Bird look — `bird.ts` (attached; image: ours at 3 times — a snowman with a white ring at the neck and a tiny beak)

Keep the separate moving head group and all motion. Fix the look so it matches the reference duck:
- No visible seam/ring at the neck: the body lathe must end with a ROUNDED dome (profile continues (0.19,0.78) (0.14,0.86) (0,0.9)), and the head sphere (r 0.24) is centred at y +0.12 above the neck pivot so it overlaps the body by ~0.1 — the two read as one smooth white form.
- Same material on body and head (C.bird, emissive #FFFFFF 0.18, roughness 0.95).
- Beak: cone r 0.085, length 0.24, colour #E0603A, from the head front pointing along the head facing direction and 20 deg down — clearly visible.
- Eyes: black spheres r 0.03.
Return the complete file.
