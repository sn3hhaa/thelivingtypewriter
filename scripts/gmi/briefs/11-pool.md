# Task — recess pool module: `src/components/water/pool.ts` (new) + `src/components/water/index.ts`

Images: (1) reference close-up of the pool (turquoise water in a dark-rimmed basin, 3 lily pads with
radial veins, white foam where the fall lands), (2) current render: the pool reads olive-green.

Attached: the current water module `index.ts` (a draft by another developer), `body.ts` (your recess
geometry), materials. Move everything about the recess pool out of `index.ts` into a new
`src/components/water/pool.ts` exporting `createPool(): Component`:
- pool bed (waterFloorMaterial), pool surface (waterSurfaceMaterial with ripples + foam at `L.landing`),
  lily pads, the spill sheet over the front lip into the keyboard, and the landing splash/mist emitters.
Fix:
1. **Green tint**: the bed is hidden under the body's dark interior box, so the transparent surface shows
   olive. Read the interior's actual top in body.ts and put the bed 0.02 above it; keep the surface at
   `L.recess.water`. Bed colours: deep '#1E8FA3', mid '#45B9C4', light '#8FDCD8'; surface tint C.waterMid,
   opacity 0.5.
2. **Lily pads**: 3 pads (r 0.42, 0.36, 0.3) at the left part of the pool as in the reference, colour
   C.lily with a lighter rim and 10–12 thin radial vein lines (darker green) — e.g. a CircleGeometry with
   vertex colours or a tiny canvas texture — and the V-notch. Drift ≤ 0.05 and slow rotation with
   integer cycles.
3. Foam: a bright white foam ring where the fall lands, plus the existing splash particles.
Return `pool.ts` and the updated `index.ts` (same `createWater(paperFrame)` export; it now calls
`createPool()` and adds its group/update; everything else in index.ts unchanged). Complete files only.
