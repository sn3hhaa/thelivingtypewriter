# Fix — `src/components/fish/koi.ts` (your current file attached) — second attempt

Your last version is not acceptable: fish A swims under the key caps (hidden), fish B sits at the tank
edge (hidden), there is no tail fin, no pectoral fins, no eyes and no swimming motion, and it contains a
"dummy usage" loop that does nothing. Do not game the rules — implement the behaviour.

Return the complete file exporting `createKoiPair(): Component`, with ALL of:

1. `buildKoi(seed, hasBlack)` → `{ group, body, tail, base: Float32Array, s: Float32Array }`:
   - body: 22 rings × 14 segments, indexed, closed with a nose vertex and a tail vertex; ring i at
     x = 0.45 − 0.9·u (u = i/21, head at +x); radius profile r(u) = 0.11·sin(π·min(1, u·1.15))^0.6 + 0.015;
     cross-section width (z) = r, height (y) = 0.7·r. Store `s[i] = u` per vertex and `base` = a copy of
     the positions. Vertex colours: white; orange where `sin(7u+seed)·cos(3·angle+seed) > 0.25` on the
     upper half; orange head for u < 0.18; if `hasBlack`, black where a second pattern > 0.8 (3–4 dots).
   - tail: indexed fan of 9 triangles from (−0.45,0,0) spreading to x −0.75, z ±0.2 (horizontal),
     MeshStandardMaterial transparent opacity 0.85, DoubleSide, colour C.koiOrange mixed toward white.
   - two pectoral fins (small flat ovals at u ≈ 0.3, z ±0.12, angled down 30°), two black eye spheres
     (r 0.018) at x 0.38, z ±0.06, y 0.03.
2. `swim(k, t)`: for every body vertex, z = base.z + A·(s)²·sin(TAU·6·t/LOOP − 6·s) with A = 0.08; the
   tail group's position.z and rotation.y follow the displacement and slope at s = 1. Call it each frame.
3. Fish A: put it in `createDeckFrame()` at local y 0.17. Path: closed `CatmullRomCurve3` through local
   points (x, 0, −s·DECK_LEN) for (x, s) = (−4.0, 0.84), (−3.2, 0.95), (−2.45, 0.9), (−2.6, 0.82),
   (−3.4, 0.8). Position = path.getPointAt(saw(t, 1)); heading: `rotation.y = atan2(−tangent.z, tangent.x)`.
4. Fish B: group placed at x = L.cavity.x1 − 0.28 (just behind the window glass), oriented with
   `quaternion.setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(0,0,-1), new Vector3(1,0,0), new Vector3(0,-1,0)))`
   so its back faces +X; it swims a closed ellipse in z–y: z = zc + 0.75·cos(TAU·t/LOOP),
   y = yc + 0.28·sin(TAU·t/LOOP) (zc, yc = cavity centre), heading along the ellipse tangent
   (rotate about world X), scale 0.75.
Integer cycles only. No unused variables.
