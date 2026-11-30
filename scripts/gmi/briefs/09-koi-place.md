# Task — `src/components/fish/koi.ts` (replace)

Images: (1) close-up of the koi in the reference (one in the keyboard water at the back-left, one in the
right-side window tank), (2) current render.

Another file written in parallel provides:

    // src/components/fish/koiGeometry.ts
    export interface Koi { group: THREE.Group; swim(t: number): void }
    export function buildKoi(o: { seed: number; black: boolean }): Koi   // head +X, back +Y, length 0.9

Return ONE complete file `src/components/fish/koi.ts` exporting `createKoiPair(): Component` that:
1. Fish A = buildKoi({seed: 1.3, black: true}), inside `createDeckFrame()` (local -Z up the slope, +Y =
   deck normal) at local y 0.17. Path: closed `THREE.CatmullRomCurve3` (closed = true, 'centripetal')
   through local points (x, 0.17, -s*DECK_LEN) for (x, s) = (-4.0, 0.84), (-3.3, 0.96), (-2.5, 0.92),
   (-2.45, 0.83), (-3.2, 0.79). Each frame: u = saw(t, 1); p = curve.getPointAt(u);
   tangent = curve.getTangentAt(u); fishA.group.position.copy(p);
   fishA.group.rotation.y = Math.atan2(-tangent.z, tangent.x); then fishA.swim(t).
2. Fish B = buildKoi({seed: 4.1, black: false}), group scale 0.75, in world space inside `L.cavity`
   ({x0,x1,z0,z1,y0,y1}): a holder group at (L.cavity.x1 - 0.3, cavity centre y, cavity centre z) whose
   quaternion comes from
   `new THREE.Matrix4().makeBasis(new THREE.Vector3(0,0,-1), new THREE.Vector3(1,0,0), new THREE.Vector3(0,-1,0))`
   (so the fish's back faces +X, toward the window). Inside the holder the fish swims a closed ellipse in
   the holder's local XZ plane: x = 0.7*cos(a), z = 0.25*sin(a), a = TAU*t/LOOP, heading along the
   tangent (rotation about the holder's local Y), then fishB.swim(t).
Integer cycles only; `saw`, `TAU`, `LOOP` from loop.ts. No unused imports/locals.
