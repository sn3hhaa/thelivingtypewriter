# Fix — `src/components/plants/vines.ts` (your file attached). Fifth attempt — follow this exactly.

Images: (1) reference left side, (2) reference right side, (3) current render: the vines are black
edge-on slivers. Causes in your file:
- material colour C.leafDark multiplied by dark instance colours -> nearly black. Use
  `paint('#ffffff', { side: THREE.DoubleSide, rough: 0.55 })` and instance colours only.
- basis `makeBasis(bitangent, normal, tan)` puts the leaf FACE (+Z of heartLeaf) along the strand, so
  every leaf is edge-on.
- 9 of the 14 strands were dropped; curves are straight lines.

Implement exactly this structure (complete file, export `createVines(): Component`):

```
const CAM = new THREE.Vector3(0.375, 0.47, 0.8).normalize();   // toward the camera
interface Strand { pts: THREE.Vector3[] }                       // 4-5 control points each
const STRANDS: Strand[] = [ /* the 14 strands below, each as anchor, arch-out point, mid, end */ ];
build:
  for each strand: curve = new CatmullRomCurve3(pts, false, 'centripetal'); len = curve.getLength();
    stem = Mesh(TubeGeometry(curve, 48, 0.018, 5), paint(C.stem)) added to group;
    n = Math.floor(len / 0.11);
    for k in 0..n-1: u = (k + 0.5) / n; P = curve.getPointAt(u); T = curve.getTangentAt(u);
      side = (k % 2 ? 1 : -1);
      out = new Vector3(P.x, 0, P.z - (-1)).setY(0).normalize();      // away from body centre (0, *, -1)
      F = out.clone().lerp(CAM, 0.55).normalize();                    // leaf face direction
      S = new Vector3().crossVectors(T, F).normalize();               // sideways
      pos = P + S * (0.07 * side);
      tip = T.clone().negate().lerp(S.clone().multiplyScalar(side), 0.6).normalize();  // leaf hangs/splays
      X = new Vector3().crossVectors(tip, F).normalize(); Y = tip; Z = new Vector3().crossVectors(X, Y);
      q = Quaternion.setFromRotationMatrix(Matrix4.makeBasis(X, Y, Z)) * jitter(rng: ±0.35 rad about Z)
      scale = 0.22 + 0.12 * rng(), bigger (×1.15) for u < 0.3
      colour = pick(C.leafDark, C.vine, C.vineLight, C.leafMid) with rng   // setColorAt ONCE here
      store { pos, q, scale, strandIndex, u, phase: rng() }
  ONE InstancedMesh(heartLeaf({ length: 1, segT: 18, segR: 4, fold: 0.2, curl: 0.25 }), material, total)
update(t):
  for each leaf: sway angle = 0.05 * u * osc(t, 1, strandPhase); flutter = 0.1 * osc(t, 3, phase)
    qq = q * Quaternion(axis Z, flutter); position = anchor + rotateAboutX(pos - anchor, sway)
    m.compose(position, qq, (scale, scale, scale)); setMatrixAt
  instanceMatrix.needsUpdate = true
```
Strands (control points; x, y, z):
LEFT  1: (-4.9,3.6,-1.1) (-5.35,3.45,-0.8) (-5.5,2.6,-0.1) (-5.45,1.6,0.6)
LEFT  2: (-4.6,3.6,-0.6) (-5.2,3.5,-0.2) (-5.4,2.7,0.5) (-5.35,1.9,1.1)
LEFT  3: (-5.0,3.6,-1.8) (-5.4,3.4,-1.4) (-5.55,2.8,-0.6) (-5.5,2.2,0.2)
LEFT  4: (-5.2,4.3,-3.2) (-5.5,3.9,-2.8) (-5.6,3.2,-2.2) (-5.6,2.6,-1.6)
LEFT  5: (-4.4,3.6,-0.4) (-4.8,3.4,0.2) (-5.0,2.8,0.8) (-5.0,2.3,1.3)
SPRIG 1: (-3.6,4.7,-3.35) (-3.0,4.72,-3.2) (-2.4,4.7,-3.3) (-1.8,4.66,-3.3)
SPRIG 2: (-4.4,4.66,-3.3) (-4.6,4.5,-3.0) (-4.7,3.9,-2.6)
SPRIG 3: (2.0,4.05,-2.5) (2.4,3.95,-2.2) (2.7,3.7,-1.9)
RIGHT 1: (5.1,4.4,-3.4) (5.5,4.1,-3.1) (5.6,2.8,-2.6) (5.55,1.4,-2.2)
RIGHT 2: (5.3,4.2,-2.9) (5.6,3.8,-2.5) (5.65,2.4,-1.9) (5.6,1.0,-1.4)
RIGHT 3: (5.2,3.6,-1.0) (5.5,3.4,-0.8) (5.6,2.3,-0.4) (5.55,1.2,0.0)
RIGHT 4: (5.2,3.6,-0.4) (5.45,3.4,-0.1) (5.55,2.5,0.2) (5.5,1.6,0.5)
RIGHT 5: (4.9,4.0,-2.6) (5.3,3.8,-2.2) (5.45,3.0,-1.7) (5.4,2.2,-1.2)
RIGHT 6: (5.25,3.6,-1.6) (5.55,3.3,-1.3) (5.65,2.1,-1.0) (5.6,0.9,-0.8)
No Math.random, no unused locals, nothing omitted.
