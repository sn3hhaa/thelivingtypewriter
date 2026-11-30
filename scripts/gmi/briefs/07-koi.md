# Fix — `src/components/fish/koi.ts` (your current file attached)

Images: (1) reference, (2) current render. **Neither fish is visible**: your geometry has no index buffer
("Indices omitted for brevity"). Also `Math.sin(t * 2)` breaks the 15 s loop, and the fish do not swim.

Return the complete file, still exporting `createKoiPair(): Component`. Required:
1. Body: closed tube of elliptical rings along +X (≥20 rings × 12 segments) WITH an index buffer, end caps,
   `computeVertexNormals()`; profile: slim tail stock → widest at 60% → rounded head; length 0.9;
   width (z) ≈ 0.2, height (y) ≈ 0.14 at the widest point. Vertex colours: white with 2–3 smooth orange
   patches on the back from a deterministic 2D noise, orange head cap; fish A also 3–4 small black spots.
2. Tail fin: fan of triangles (indexed) behind the tail, ≈0.35 wide, horizontal-ish, translucent
   (opacity 0.85, DoubleSide, white→orange vertex colours). Two pectoral fins, two black eye spheres.
3. Swim: store original positions; each frame displace vertex z by
   `A(s) * sin(TAU*(6*t/LOOP) - 5*s)` (s = 0 at head → 1 at tail, A growing to ≈0.07 at the tail);
   tail fin and fins follow the displacement of the tail tip. Integer cycles only.
4. Fish A path in the deck frame: closed smooth curve (CatmullRomCurve3, closed) in x −4.0…−1.8,
   s 0.6…0.95 (local z = −s·DECK_LEN), local y 0.16, keeping ≥0.15 from every `KEY_POSITIONS` stem
   (import it). Position = curve.getPointAt(saw(t, 1)), heading = tangent (rotation about local Y).
5. Fish B: closed loop inside `L.cavity` in the z–y plane at x = (x0+x1)/2, its back facing +X so it is
   seen from the side window, one lap per 15 s, scale 0.75.
