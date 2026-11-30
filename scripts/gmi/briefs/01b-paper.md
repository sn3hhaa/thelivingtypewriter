# Task 1b — carriage and paper canyon

(Part 2 of Task 1. Part 1a already handled framing, lighting, body and keyboard: do not change those files.)

Images attached: (1) the reference illustration, (2) the current render of the `structure` stage.

1. **Carriage**: platen roller, gold fluted knobs, silver bail rods in front of the roller, olive frame pieces at the right end, paper table — closer to the reference.
2. **Paper canyon**: the wood is currently boxy. Make organic, rounded, layered rock-like masses with wood
   grain (canvas texture in `src/materials/textures.ts` is fine to improve), bigger relative to the sheet as
   in the reference (upper ~60% of the paper), with a stepped gorge in the middle. Export the gorge ledge
   positions (`GORGE`) so the water module can place the cascade on them — keep the same shape of export:
   `GORGE.ledges: [x0, x1, yTop, depth][]` in paper-local space and `GORGE.topY`.

Files you may rewrite: src/components/typewriter/carriage.ts, src/components/typewriter/paper.ts, src/materials/textures.ts (and add helpers under src/geometry/ if useful). Keep the export names used elsewhere (createCarriage, createPaper, GORGE).
