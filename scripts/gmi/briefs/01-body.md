# Task 1.1 — `src/components/typewriter/body.ts` (+ additions to `src/scene/layout.ts`)

Images: (1) reference, (2) current render of the `structure` stage made from the attached files.

Return exactly two complete files: `src/components/typewriter/body.ts` and `src/scene/layout.ts`.

## MUST KEEP (every one of these exists now and must still exist, improved)
- [ ] plinth (olive base slab) and the cream band along its front top edge
- [ ] sloped deck block under the water (top at L.deck yFront → yBack)
- [ ] front lip with sloped outer face (x from L.spillGap.x1 to L.wallR.x1)
- [ ] LOW spill lip at the front-left (x from L.wallL.x1 to L.spillGap.x1) — the water pours over it
- [ ] right side wall with the `WINDOW` hole (export `WINDOW` and `wallTopY` unchanged)
- [ ] housing lower block; upper-left block; upper-right block; back block behind the recess;
      spill lip at the front of the recess; dark interior floor of the recess
- [ ] two spools: lathe cups (C.spool) with cream top discs (C.spoolTop)
- [ ] every field and export of layout.ts (`L.*`, `DECK_ANGLE`, `DECK_LEN`, `createDeckFrame`)

## CHANGE
1. **Left wall → glass.** Replace the yellow left wall with: a low yellow sill (≈0.18 above the deck
   surface, following the slope) + a clear glass pane on top with the same side profile
   (MeshStandardMaterial, color '#e8fbf8', transparent, opacity ≈0.22, roughness 0.1, depthWrite false,
   `userData.noCast = true`). In the reference the water is visible from the left side through it.
2. **Koi window cavity.** Add `L.cavity = { x0, x1, z0, z1, y0, y1 }` (inside the right wall, just inside
   the WINDOW hole) and build it in body.ts: a box rendered `BackSide` in a dark turquoise ('#1f7f8f',
   MeshStandardMaterial) so the hole reads as a water-filled tank; leave the outer face open (water + glass
   will be added by the water module).
3. **Hood.** Make the upper-left and upper-right housing blocks read like the reference's rounded hood:
   front face leaning back slightly with a big soft radius on the top front edge, overhanging the back row
   of keys by ~0.15.
4. Soften: slightly larger bevels on the plinth and walls; keep the toy-like chunky look.

Constraints: TypeScript strict, `.ts` imports, no unused locals/params, only the helpers already imported
(you may import more from `../../geometry/shapes.ts`). Complete files only, no diffs.
