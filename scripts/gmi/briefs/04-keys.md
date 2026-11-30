# Fix — `src/components/typewriter/keyboard.ts`

Images: (1) reference, (2) render of the current scene (your current file attached).

Return the complete file. Keep everything (rows, sizes, stems, top discs, nodding, space bar,
`KEY_POSITIONS`). Fix only:

1. **Front-row ring keys are solid again.** Every key of the front row (s ≈ 0.1) and the big front-right
   key must be *hollow rings*: lathe a ring profile with an open centre (inner radius ≈ 0.55 × outer) so the
   water shows through the hole, rim top slightly lighter (C.keyTop inset ring 0.012 thick, not coplanar).
   No top disc on ring keys.
