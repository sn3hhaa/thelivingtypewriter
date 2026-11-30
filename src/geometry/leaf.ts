// Draft by Claude (restored after unrequested Gemini 4 Carbon rewrites removed the heart shape).
import * as THREE from 'three';

export interface LeafOptions {
  length: number;
  /** Width relative to length. */
  widthRatio?: number;
  /** V-fold along the midrib (z rise per unit of |x|). */
  fold?: number;
  /** Backward droop toward the tip (z drop at the tip, in lengths). */
  curl?: number;
  /** How deep the heart-shaped basal lobes reach behind the petiole. */
  lobe?: number;
  segT?: number;
  segR?: number;
}

/**
 * Heart-shaped leaf on a polar grid (cardioid outline) so it has interior
 * vertices to bend. Petiole at the origin, tip toward +Y, face toward +Z.
 * Adds a `leafCoord` attribute (angle / PI, radial fraction); `uv` is
 * (0.5 + x/L, y/L) for vein shading.
 */
export function heartLeaf(o: LeafOptions): THREE.BufferGeometry {
  const Lh = o.length;
  const wr = o.widthRatio ?? 0.62;
  const fold = o.fold ?? 0.25;
  const curl = o.curl ?? 0.15;
  const lobe = o.lobe ?? 0.14;
  const NT = o.segT ?? 48;
  const NR = o.segR ?? 12;

  const outline = (th: number) => {
    const c = Math.pow((1 + Math.cos(th)) / 2, 0.58);
    const tip = 1 + 0.18 * Math.exp(-th * th * 28);
    return Lh * (lobe + (1 - lobe) * c) * tip;
  };

  const pos: number[] = [];
  const coord: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];

  for (let i = 0; i <= NT; i++) {
    const th = -Math.PI + (i / NT) * Math.PI * 2;
    const r = outline(th);
    for (let j = 0; j <= NR; j++) {
      const rho = j / NR;
      const x = Math.sin(th) * r * rho * wr;
      const y = Math.cos(th) * r * rho + lobe * Lh * 0.35;
      const yn = Math.max(0, y / Lh);
      const z = Math.abs(x) * fold - curl * Lh * yn * yn;
      pos.push(x, y, z);
      coord.push(th / Math.PI, rho);
      uv.push(0.5 + x / Lh, y / Lh);
    }
  }
  const row = NR + 1;
  for (let i = 0; i < NT; i++) {
    for (let j = 0; j < NR; j++) {
      const a = i * row + j;
      const b = a + row;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('leafCoord', new THREE.Float32BufferAttribute(coord, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
