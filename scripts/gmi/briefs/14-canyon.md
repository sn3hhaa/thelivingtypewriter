# Fix — `src/components/typewriter/paper.ts` (your file attached)

Image: current render — the canyon is thin jagged shards. Bugs in your file:
1. All three terraces are drawn into ONE `THREE.Shape` path (moveTo only once, then lines jumping between
   terraces) -> a self-intersecting outline -> shards. Make `createTerrace(side, k)` that builds its OWN
   closed Shape: start at bottom-outer corner, up the outer edge, along the bumpy top (outer -> inner),
   down the inner edge, back along the bottom. Six meshes total (3 per side).
2. Every terrace uses `depths[0]`. Use depths[k] = 0.5 / 0.68 / 0.86 (k = 0 top ... 2 bottom).
3. Terrace extents (paper-local x): LEFT k: x from -2.45 to innerL[k] with innerL = [-0.5, -0.8, -1.2];
   RIGHT k: from innerR[k] = [0.5, 0.8, 1.2] to 2.45. Each terrace spans y from tops[k] - 0.95 to the
   bumpy top (tops: left 4.95/4.05/3.2, right 4.85/3.95/3.1) so terraces overlap slightly vertically.
4. The ledges under the cascade were dropped. Restore three wooden ledge slabs (RoundedBoxGeometry,
   same wood material): ledge k spans x innerL[k]..innerR[k], top at y = tops_left[k] - 0.85, height
   0.22, depth depths[k]. Export `GORGE.ledges` = those values as [x0, x1, yTop, depth] and
   `GORGE.topY` = 4.75 (where the first fall starts between the top terraces).
5. Sheet: RoundedBoxGeometry(L.paper.w, L.paper.h, 0.03) at y = L.paper.h/2 - 0.2 (it must start just
   below the roller top, not 0.5 below).
6. Remove the fake `Float2BufferAttribute` alias — use `THREE.Float32BufferAttribute`; remove unused
   locals (`startX`, `xMax`).
Return the complete file.
