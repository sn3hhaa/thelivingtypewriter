# Improve — `src/components/typewriter/paper.ts` (your file attached): organic wooden hills

Images: (1) reference canyon close-up, (2) current render: the canyon is two stacks of plain rounded boxes.

In the reference each side is a big wooden *hill* with a bumpy, rounded top silhouette (3–4 humps), made
of thin horizontal strata, stepping down in terraces toward the central gorge, the lower terraces
protruding further toward the viewer. Return the complete file (keep `createPaper`, `GORGE` export and
its tuple shape, the sheet and its placement). Build each side like this:
- For each terrace k = 0..2 (top to bottom): a `THREE.Shape` in paper-local (x, y): bottom edge straight,
  inner edge (toward the gorge) slightly curved, top edge = bumpy curve
  y = yTop_k + 0.12*sin(x*3.1 + k) + 0.07*sin(x*7.3 + 2k) (sampled every 0.05), outer edge straight.
- `ExtrudeGeometry(shape, { depth: d_k, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08,
  bevelSegments: 4, curveSegments: 8 })`, depths 0.5 / 0.68 / 0.86 (lower terraces deeper), placed at
  z = 0.03.
- Wood material: the existing `woodTexture` with UVs from paper-local position (set uv = (x/1.6, y/0.9)
  for every vertex after extrusion) so the strata stay horizontal and continuous across terraces.
- Terrace tops: left side y = 4.95 / 4.05 / 3.2, right side y = 4.85 / 3.95 / 3.1, each terrace
  ~0.9 tall, the inner edges stepping toward the gorge exactly at the `GORGE.ledges` x-ranges so the
  cascade sits in the gorge; keep the three ledges.
No unused locals; nothing omitted.
