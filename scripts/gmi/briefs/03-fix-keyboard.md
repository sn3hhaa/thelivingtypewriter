# Fix round 2 — `src/components/typewriter/keyboard.ts`

Images: (1) reference, (2) render of your current file (attached).

Return the complete file. The layout is right now — keep rows, sizes, rings, the big ring key, stems,
space bar, nodding, `KEY_POSITIONS`. Fix only:

1. **Star-shaped flicker on every key top** (z-fighting): the top disc is half inside the cap's flat top.
   Lathe the cap with a slightly recessed top (outer rim at CAP_H, centre at CAP_H − 0.025) and place the
   lighter disc (C.keyTop, height 0.012) so its top face sits 0.006 above the recessed centre and below the
   rim — no coplanar faces anywhere.
2. Give the ring keys the same rim/inset treatment so their tops read as a lighter ring (C.keyTop inset ring).
