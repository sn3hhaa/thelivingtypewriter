# Fix round — `src/components/typewriter/keyboard.ts`

Images: (1) reference, (2) render of YOUR previous version of this file (attached below as it is now).

Return the complete file. Fix exactly these defects, keep everything else (shared geometry, top discs,
stems, nodding keys, space bar on stems, `KEY_POSITIONS` export):

1. **The front row must be hollow ring keys** — every key in the front row (look at the reference: the
   row nearest the space bar is rings), not a single ring at the end of the back row.
2. Plus one **larger ring key** (radius ≈0.4) at the front-right corner (x ≈ 3.05, s ≈ 0.07), as in the
   reference.
3. **Keys are too small and too dense.** Reference keys are ≈0.7 across: use CAP_R ≈ 0.34, CAP_H ≈ 0.2,
   spacing dx ≈ 0.8, stems radius ≈ 0.055. Five rows, staggered by half a key:
   s = 0.1 (rings, 9 keys), 0.29 (10), 0.48 (10), 0.67 (9), 0.85 (7, shifted right so the back-left area
   x < −2.3 stays free for a fish).
4. Only build keys whose cap fits inside the deck: `L.deck.x0 + 0.4 ≤ x ≤ L.deck.x1 − 0.4`, and make
   `KEY_POSITIONS` list exactly the keys built (including the big ring key).
