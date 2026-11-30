# Big koi window like the reference — `body.ts`, `layout.ts`, `koi.ts` (attached)

Images: (1) reference right-side panel: a LARGE window filling most of the panel, turquoise water with
pebbles and light, a koi clearly visible; (2) our render: the window is a small dark slit.
Return the three files, identical except:

## body.ts
- `WINDOW` (z, y profile) = [[3.3, 0.95], [3.3, 1.5], [0.2, 2.47], [0.2, 0.95]] (just under the wall's
  top line `wallTopY`), corner radius 0.2.
- Inside the cavity, in addition to the dark BackSide box: an inner back plate at x = L.cavity.x0 + 0.02
  facing +X (PlaneGeometry rotated -PI/2 about Y, size cavity depth x height) with
  `waterFloorMaterial(new THREE.Vector2(w, h), { pebbleScale: 2.6, caustic: 0.6 })` imported from
  '../../materials/water.ts' (its uv covers the plane), and a glass/water front plane at
  x = L.wallR.x1 - 0.03 with `waterSurfaceMaterial(new THREE.Vector2(w, h), { flow: new THREE.Vector2(0, -0.15),
  opacity: 0.25, glint: 1 })`, renderOrder 2.
## layout.ts
- `L.cavity` = { x0: 3.82, x1: 5.12, z0: 0.1, z1: 3.4, y0: 0.88, y1: 2.55 }.
## koi.ts — fish B only
- scale 1.0; holder x = L.cavity.x1 - 0.35; ellipse radii 0.75 (z) and 0.18 (y); centre z 1.75, y 1.5.
  Keep the `makeBasis` orientation and fish A unchanged.
