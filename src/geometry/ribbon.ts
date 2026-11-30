import * as THREE from 'three';

export interface RibbonOptions {
  /** Width as a function of arc fraction s (0 = start, 1 = end). */
  width: (s: number) => number;
  /** Across-direction; defaults to world X (every water flow here runs in a YZ plane). */
  side?: THREE.Vector3;
  segments?: number;
  across?: number;
  /** Outward bulge (fraction of width) so falling sheets read as rounded volumes. */
  bulge?: number;
}

/**
 * A curved strip following a Catmull-Rom path. uv.x runs across (0..1),
 * uv.y along the flow (0 at the first point). Returns the arc length so shaders
 * can keep their patterns at a constant world scale.
 */
export function ribbon(points: THREE.Vector3[], o: RibbonOptions): { geometry: THREE.BufferGeometry; length: number } {
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
  const segs = o.segments ?? 64;
  const across = o.across ?? 10;
  const side = (o.side ?? new THREE.Vector3(1, 0, 0)).clone().normalize();
  const bulge = o.bulge ?? 0.08;

  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const P = new THREE.Vector3();
  const T = new THREE.Vector3();
  const N = new THREE.Vector3();

  for (let i = 0; i <= segs; i++) {
    const s = i / segs;
    curve.getPointAt(s, P);
    curve.getTangentAt(s, T);
    N.crossVectors(T, side).normalize(); // faces the viewer side for downward flows
    if (N.z < 0) N.negate();
    const w = o.width(s);
    for (let j = 0; j <= across; j++) {
      const u = j / across;
      const b = Math.sin(Math.PI * u) * bulge * w;
      pos.push(
        P.x + side.x * (u - 0.5) * w + N.x * b,
        P.y + side.y * (u - 0.5) * w + N.y * b,
        P.z + side.z * (u - 0.5) * w + N.z * b,
      );
      uv.push(u, s);
    }
  }
  const row = across + 1;
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < across; j++) {
      const a = i * row + j;
      const b = a + row;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return { geometry: g, length: curve.getLength() };
}
