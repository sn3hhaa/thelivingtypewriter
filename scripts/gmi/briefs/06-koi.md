# Task — koi: `src/components/fish/koi.ts`

Images: (1) reference, (2) current render (no fish yet).

Return ONE complete file `src/components/fish/koi.ts` exporting exactly `createKoiPair(): Component`
(another file imports that name). All procedural, deterministic, seamless 15 s loop (`osc`, `saw`
with integer cycles; `rng(seed)` only at build time).

Fish geometry (one builder used twice):
- Custom BufferGeometry body along +X (head at +X), ~0.9 long, elliptical cross-sections, broad back
  (seen from ~28° above), rounded head, slim tail stock. Vertex colours: white base (C.koiWhite) with
  orange-red patches (C.koiOrange) from deterministic noise on the back, an orange head patch, and a
  few black spots (C.koiBlack) on fish A only. MeshStandardMaterial vertexColors, roughness ≈0.45.
- Tail fin: a wide translucent fan (white→orange), spreading roughly horizontally so it reads from
  above; two small pectoral fins; small black eyes.
- Swimming: keep the original vertex positions, each frame recompute a travelling lateral wave along
  the body (amplitude growing toward the tail, integer beats per loop); tail and fins follow the wave.

Placement:
- Fish A: in the keyboard water, back-left area. Use `createDeckFrame()` from layout.ts (local −Z up the
  slope, local +Y = deck normal, origin at the front edge, x = world x). Swim at local y ≈ 0.16
  (between bed and surface at `L.waterDepth` = 0.32) along a smooth closed path in the region
  x −4.1…−1.6, slope fraction s 0.55…0.97 (local z = −s·DECK_LEN), keeping ≥0.15 from every key stem
  in `KEY_POSITIONS` (`import { KEY_POSITIONS } from '../typewriter/keyboard.ts'`, entries {x, s}).
  One lap = 15 s or 7.5 s; heading follows the path tangent; body bends into turns.
- Fish B: inside the koi window tank `L.cavity` ({x0,x1,z0,z1,y0,y1}) in the right wall, swimming a
  slow loop in the z–y plane at x ≈ (x0+x1)/2, seen through the window from +X; scale ≈0.75.
