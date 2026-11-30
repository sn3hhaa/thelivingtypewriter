# Tank must line the window tunnel — `src/components/typewriter/body.ts` (attached)

Image: our window shows pale yellow instead of turquoise water. Cause: the right wall is 1.5 thick, so
the WINDOW hole is a deep tunnel; seen at the camera's steep angle you mostly see the tunnel's yellow
side walls. The cavity BoxGeometry is slightly LARGER than the hole, so all its inner faces are hidden
behind those yellow tunnel walls.

Return the file identical except: replace the cavity BoxGeometry with a prism that exactly lines the
tunnel from the inside:
```ts
const inset = WINDOW.map(([z, y]) => [z + (z > 1.7 ? -0.05 : 0.05), y + (y > 1.2 ? -0.05 : 0.05)] as const);
const tankGeo = extrudeAlongX(roundedPolygonShape(inset, 0.15), L.wallR.x0 + 0.06, L.wallR.x1 - 0.02, 0);
const tank = new THREE.Mesh(tankGeo, new THREE.MeshStandardMaterial({ color: '#1d6f7c', side: THREE.BackSide, roughness: 0.6 }));
```
(so its inner faces are in front of the yellow tunnel walls), keep the pebble back plate (move it to
x = L.wallR.x0 + 0.08, rotation.y = Math.PI / 2) and the glass/water front plane.
