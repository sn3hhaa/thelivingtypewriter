# Task — `src/components/fish/koiGeometry.ts` (new file)

Images: (1) close-up of the koi in the reference, (2) the full reference.

Return ONE complete file exporting exactly:

    export interface Koi { group: THREE.Group; swim(t: number): void }
    export function buildKoi(o: { seed: number; black: boolean }): Koi

(Another file, written in parallel, imports these.) Local frame: head toward +X, back toward +Y,
length 0.9 from tail tip to nose. No placement/path code here.

Build (all procedural, indexed BufferGeometry, `computeVertexNormals()`):
1. Body: 24 rings x 16 segments + nose and tail-stock cap vertices. Ring k: u = k/23 (0 = tail stock,
   1 = nose), x = -0.3 + 0.72*u; half-width (z) w(u) = 0.105*sin(PI*(0.08 + 0.92*u))^0.55, half-height
   (y) = 0.72*w(u), belly flattened (y*0.75 when y < 0). Vertex colours (MeshStandardMaterial
   `vertexColors`, roughness 0.4): base C.koiWhite; orange (C.koiOrange) where the deterministic field
   f = sin(9u + seed) + 0.8*cos(5*angle + 2*seed) + 0.6*sin(13*u*angle + seed) > 0.7 AND the vertex is on
   the upper half; orange cap on the head for u > 0.85 on the upper half; if `black`, black (C.koiBlack)
   where sin(17u + 3*seed)*cos(4*angle - seed) > 0.82 (a few small dots).
2. Tail fin: indexed fan from the tail stock (x -0.3) spreading back to x -0.6, half-span 0.17 at the
   end with a V-notch in the middle; horizontal (XZ plane) with slight droop; material transparent,
   opacity 0.75, DoubleSide, vertex colours fading from C.koiOrange at the root to white.
3. Two pectoral fins: small ovals (0.12 x 0.06) at x 0.18, z +-0.1, angled down 25 deg and back 30 deg,
   same fin material. Optional thin low dorsal ridge from x -0.1 to 0.2.
4. Eyes: black spheres r 0.016 at (0.36, 0.035, +-0.055).
5. `swim(t)`: keep a copy of the original body positions; every call set
   z = z0 + 0.075*v^2*sin(TAU*(6*t/LOOP) - 5.5*v) where v = 1 - u (0 at nose, 1 at tail stock);
   recompute normals; the tail fin group follows: position.z = displacement at v = 1 and
   rotation.y = 1.4 * slope of the wave there; pectoral fins flap rotation.x = 0.25*sin(TAU*12*t/LOOP).
   Integer cycles only - the loop is 15 s.
No unused imports/locals, no placeholders, no omitted code.
