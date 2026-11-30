# Cleanup — unused variables that fail `tsc --noUnusedLocals` (your files attached)

Return the four complete files with ONLY these changes (no behaviour changes):
- `src/components/plants/philodendron.ts`: parameter `phase` declared but never read — either use it in
  the leaf sway (`osc(t, 1, phase)`) or remove it.
- `src/components/plants/vines.ts`: `sIdx` declared but never read — remove it.
- `src/components/water/pool.ts`: unused import `paint` — remove it.
- `src/components/fish/koiGeometry.ts`: no change needed unless it has unused locals; return it only if
  you changed it.
