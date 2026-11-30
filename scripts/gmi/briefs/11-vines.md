# Fix — `src/components/plants/vines.ts` (your file attached). No vine leaves are visible at all.

Root cause: in `update` you call `dummy.matrix.makeBasis(...)`, then change `dummy.position`, call
`rotateZ/rotateX`, set `dummy.scale` — but never rebuild the matrix, and pass `dummy.matrix` (basis only,
no translation, no scale) to `setMatrixAt`. Every leaf is therefore at the world origin inside the
typewriter base. Fix it like this:
- build the rotation once per leaf at build time: `q.setFromRotationMatrix(new Matrix4().makeBasis(X, Y, Z))`,
  multiply by the jitter rotation; store base position, base quaternion, scale;
- each frame: `m.compose(position, quaternion * sway(t) * flutter(t), scaleVec)` and `setMatrixAt(i, m)`.
Also:
- `pathIdx: Math.floor(Math.random() * ...)` is forbidden and wrong: leaf i belongs to strand
  `Math.floor(i / leafCountPerStrand)`; use `rng` only.
- `setColorAt` once at build time (not every frame, and not `new THREE.Color` per frame).
- Curves: give each strand an arch: points a, a + (out*0.35, -0.15, fwd*0.2), mid hanging, b — so leaves
  hang out from the body instead of inside it.
- Remove unused imports/locals (`LOOP`, `up`).
Return the complete file.
