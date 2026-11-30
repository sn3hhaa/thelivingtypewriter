import * as THREE from 'three';

export type P2 = readonly [number, number];

/** A closed polygon with every corner rounded by `radius` (clamped per edge). */
export function roundedPolygonShape(pts: readonly P2[], radius: number | readonly number[]): THREE.Shape {
  const shape = new THREE.Shape();
  appendRounded(shape, pts, radius);
  return shape;
}

/** Same as roundedPolygonShape but as a hole Path. */
export function roundedPolygonPath(pts: readonly P2[], radius: number): THREE.Path {
  const path = new THREE.Path();
  appendRounded(path, pts, radius);
  return path;
}

function appendRounded(path: THREE.Path, pts: readonly P2[], radius: number | readonly number[]): void {
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n]!;
    const cur = pts[i]!;
    const next = pts[(i + 1) % n]!;
    const r = typeof radius === 'number' ? radius : (radius[i] ?? 0);
    const d1 = Math.hypot(prev[0] - cur[0], prev[1] - cur[1]);
    const d2 = Math.hypot(next[0] - cur[0], next[1] - cur[1]);
    const rr = Math.min(r, d1 * 0.45, d2 * 0.45);
    const a: P2 = [cur[0] + ((prev[0] - cur[0]) / d1) * rr, cur[1] + ((prev[1] - cur[1]) / d1) * rr];
    const b: P2 = [cur[0] + ((next[0] - cur[0]) / d2) * rr, cur[1] + ((next[1] - cur[1]) / d2) * rr];
    if (i === 0) path.moveTo(a[0], a[1]);
    else path.lineTo(a[0], a[1]);
    path.quadraticCurveTo(cur[0], cur[1], b[0], b[1]);
  }
  path.closePath();
}

/**
 * Extrude a side profile drawn in the (z, y) plane along world X, spanning
 * x0..x1 (bevel included). Used for every slab of the typewriter body.
 */
export function extrudeAlongX(shape: THREE.Shape, x0: number, x1: number, bevel = 0.07): THREE.BufferGeometry {
  const depth = Math.max(0.01, x1 - x0 - 2 * bevel);
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 10,
  });
  g.rotateY(-Math.PI / 2); // shape x -> world +Z, extrusion -> world -X
  g.computeBoundingBox();
  g.translate(x0 - g.boundingBox!.min.x, 0, 0);
  g.computeVertexNormals();
  return g;
}

/** Lathe a (radius, y) profile around +Y. */
export function lathe(profile: readonly P2[], segments = 40): THREE.LatheGeometry {
  return new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), segments);
}

/** A tube through world points (static). */
export function tube(points: THREE.Vector3[], radius: number, segments = 32, radial = 6): THREE.TubeGeometry {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), segments, radius, radial, false);
}
