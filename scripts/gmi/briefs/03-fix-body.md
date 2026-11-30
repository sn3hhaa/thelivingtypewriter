# Fix round 2 — `src/components/typewriter/body.ts`

Images: (1) reference, (2) render of your current file (attached).

Return the complete file (layout.ts unchanged — do not return it). Fix exactly these, keep everything else:

1. **You can see straight through the housing** (white background visible through the recess). The lower
   housing block is missing. Restore it: profile (z, y) = [(H.z1, plinth.h−0.05), (H.z1, H.yRecess),
   (H.z0, H.yRecess), (H.z0, plinth.h−0.05)], extruded H.x0…H.x1. The recess must read as a shallow
   basin: dark interior floor (C.interior) at y = H.yRecess + 0.01, the back block behind it, the upper
   left/right blocks beside it, and the low spill lip (top y 2.94) along its front edge.
2. **Spool cream tops are hidden** inside the closed lathe cup. Make the cup an open cup: profile
   (0,0) → (r−0.05,0) → (r,0.06) → (r,0.42) → (r−0.04,0.48) → (r−0.13,0.48) → (r−0.13,0.42) → (0,0.42),
   and put the cream disc (C.spoolTop, radius r−0.13, height 0.02) at y = H.yTop + 0.43 so its top face is
   visible inside the rim.
