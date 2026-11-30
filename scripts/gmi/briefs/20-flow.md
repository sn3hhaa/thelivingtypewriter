# More water flow from the middle and right — `src/components/water/index.ts` (attached)

Images: (1) LEFT reference pool/spill vs RIGHT ours, (2) full reference.
The user wants water flowing from the MIDDLE and RIGHT as well, like the reference where the pool
overflows broadly toward the keyboard. Change only:
1. Replace the single spill sheet over the recess lip with THREE spill sheets (each a `fall()` with the
   same 4-point profile over the lip down to the keyboard surface): centred at x = -1.5 (width 1.1),
   x = 0.0 (width 1.3) and x = 1.3 (width 0.9), opacities 0.8 / 0.85 / 0.8, slightly different speeds
   (1.1 / 1.3 / 1.2).
2. Keyboard surface: make the flow vector point toward the front-left spill (flow (-0.12, 0.45)) and add
   foam sources where each spill sheet meets the keyboard water (uv-space world units: x = sheetX - L.deck.x0,
   y ≈ 0.25), radius 0.6, strength 0.6. Keep at most 4 foam sources (drop the weakest existing one).
3. Add small splash emitters (40 particles each) where each spill sheet lands.
Everything else unchanged. Return the complete file.
