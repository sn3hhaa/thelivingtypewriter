# Fix — `paper.ts` and `water/index.ts` (both attached; both work — change only what is listed)

Images: (1) reference canyon close-up vs current, (2) current full render.

## paper.ts — the wood sits too high, leaving blank paper above the roller
In the reference the hills fill almost the whole sheet: from just above the roller to just below the
sheet's top edge. Apply y' = 0.3 + (y - 1.95) * 1.35 to EVERY y value: all BLOCKS y0/y1, every
`GORGE.ledges` yTop, and `GORGE.topY`. Keep x, depth, and everything else. (Sheet spans local y -0.2..5.0.)

## index.ts
1. Main fall: it currently starts at the bottom ledge and passes through hard-coded paper-local points
   (0, 1.7, 0.16) and (0, 0.9, 0.07). With the lowered canyon those are above the ledge. Derive them:
   start at the bottom ledge (`GORGE.ledges[2]`), then (0, yTop - 0.35, 0.16), then (0, 0.25, 0.07), then
   over the roller as now.
2. The spill sheet from the recess lip onto the keyboard is 3.6 wide and hides the back-left of the
   keyboard. Make it 2.2 wide, centred at x = -0.3 (reference: a moderate sheet left of the main fall).
Return both complete files.
