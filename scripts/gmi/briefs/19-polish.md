# Polish (files attached) — small, safe changes only

Images: (1) reference keyboard close-up (two white fountain jets rising among the keys), (2) reference,
(3) current render.

1. `src/materials/palette.ts`: our body reads slightly golden next to the reference's lemon/greenish
   yellow. Set body '#E6D84A', bodyWarm '#DCCB3F', base '#C3C43C', cream '#F3EAA6'. Change nothing else.
2. `src/components/water/index.ts`: the two fountain jets among the keys are barely visible. For those two
   emitters only: count 110, size 0.075, vel y 2.6, add a thin vertical `fall()` ribbon (width 0.09,
   opacity 0.7) from the water surface up 0.55 at each jet origin so each jet reads as a white column with
   droplets on top, like the reference. Change nothing else.
3. `src/components/water/cascade.ts`: remove the unused `V4` helper (tsc noUnusedLocals). Nothing else.
Return the three complete files.
