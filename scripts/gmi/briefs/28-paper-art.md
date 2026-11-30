# The landscape is DRAWN on the paper — `paper.ts` (attached) + new `src/materials/paperArt.ts`

Images: (1) reference close-up of the sheet, (2) current render.
In the reference the wooden hills are an ILLUSTRATION printed on the sheet — flat, not 3D. Only the
water seems to come out of the picture and pour over the roller. Our 3D wooden blocks and ledges look
like empty objects standing on the paper: remove them all.

## New file `src/materials/paperArt.ts`
Export `paperArtTexture(): THREE.CanvasTexture` (sRGB, anisotropy 8) drawing a 1024 x 1088 canvas that
maps onto the sheet (sheet is 5.0 wide x 5.2 tall in paper-local units; canvas x = (u + 2.5) / 5 * 1024,
canvas y = (5.0 - v) / 5.2 * 1088 for paper-local (u, v)). Draw, in this order:
1. Off-white paper '#FBF8F1' fill with a faint warm vignette.
2. Two wooden HILLS (left u -2.45..-0.45, right u 0.45..2.45), each a filled path whose bottom is at
   v 1.55 and whose top is a bumpy line with 3 rounded humps between v 4.3 and 4.95 (left) / 4.2 and 4.85
   (right); inner edges step down toward the gorge at v 3.9, 3.0, 2.1 (terraces). Fill '#A85C37', then
   60-80 thin wavy horizontal strata lines inside each hill (clipped to the hill path) alternating
   '#C47C4C', '#7B3D23', '#B66A3F', 1.5-4 px, plus a darker outline along the top edge.
3. The gorge between the hills (u -0.45..0.45, widening to -1.1..1.1 at the bottom) painted pale
   turquoise '#7FD0CF' as the backdrop of the falls.
4. A turquoise pool band across the bottom of the hills: v 1.25..1.65, '#5CC7CC' with white foam
   squiggles along its top edge.
Use only deterministic `rng` from loop.ts for any jitter.

## paper.ts — return the complete file
- Sheet: RoundedBoxGeometry(L.paper.w, L.paper.h, 0.03) at y = L.paper.h/2 - 0.2 with
  `MeshStandardMaterial({ map: paperArtTexture(), roughness: 0.9 })`. NO other meshes (delete BLOCKS,
  ledges, wood boxes).
- Export exactly:
```
export const GORGE = {
  ledges: [[-0.55, 0.55, 3.9, 0.03], [-0.8, 0.8, 3.0, 0.03], [-1.1, 1.1, 2.1, 0.03]] as const,
  topY: 4.6,
  rockX: 0,
};
```
  (the animated cascade module draws flat water over the painted gorge at those steps).
