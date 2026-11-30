# Tweak — `src/components/fish/koi.ts` (your file attached; it now works — keep it)

Images: (1) reference koi close-up, (2) current render close-up: fish A is visible but too small; fish B in
the window tank cannot be seen (the camera sees the right-wall window at a steep angle).

Return the complete file with only these changes:
1. Fish A: `fishA.group.scale.setScalar(1.35)` (in the reference a koi is about 1.5 keys long).
2. Fish B: scale 1.05; holder at x = L.cavity.x1 - 0.18 (right behind the window glass); ellipse radii
   0.62 (along z) and 0.2 (along y) so it stays inside the window opening (z 0.55..2.85, y 1.02..2.27,
   the opening is a parallelogram whose top edge drops from y 2.27 at z 0.55 to y 1.55 at z 2.85 —
   keep the fish below that line: centre it at z = 1.35, y = 1.55).
