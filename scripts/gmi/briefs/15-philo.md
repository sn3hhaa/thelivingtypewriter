# Improve — `src/components/plants/philodendron.ts` (your file attached — keep its structure)

Images: (1) reference philodendron close-up, (2) current render: our leaves are long and narrow.
In the reference the 3 leaves are BROAD hearts (width ≈ 0.75 × length) with deep basal lobes, dark green
with bright yellow-green midrib and 5-6 pairs of curved lateral veins, overlapping, one big leaf upright
facing the viewer, one lower pointing right, one lower-left partly behind the paper edge.
Changes:
- `heartLeaf({ length: L, widthRatio: 0.82, lobe: 0.26, fold: 0.22, curl: 0.1 })`, L = 1.8 / 1.5 / 1.3;
- `leafMaterial(C.leafDark, '#CFE38F', 0.85)`;
- tilt the leaves back less and spread them (yaw +-40 deg) so all three show their faces to the camera.
Return the complete file.
