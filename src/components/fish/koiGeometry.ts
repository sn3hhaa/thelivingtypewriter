// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-26-05-023Z-47-tsfix.md
// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-25-16-112Z-46-koi.md
import * as THREE from 'three';
import { C } from '../../materials/palette.ts';
import { paint } from '../../materials/standard.ts';
import { TAU, LOOP } from '../../animation/loop.ts';

export interface Koi { group: THREE.Group; swim(t: number): void }

export function buildKoi(o: { seed: number; black: boolean }): Koi {
  const group = new THREE.Group();
  const rings = 24;
  const segments = 16;
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const cWhite = new THREE.Color(C.koiWhite);
  const cOrange = new THREE.Color(C.koiOrange);
  const cBlack = new THREE.Color(C.koiBlack);

  const getPos = (u: number, ang: number) => {
    const x = -0.3 + 0.72 * u;
    const w = 0.105 * Math.pow(Math.sin(Math.PI * (0.08 + 0.92 * u)), 0.55);
    const h = 0.72 * w;
    const y = (ang < 0) ? h * 0.75 : h;
    return new THREE.Vector3(x, y * Math.sin(ang), w * Math.cos(ang));
  };

  for (let i = 0; i <= rings; i++) {
    const u = i / rings;
    for (let j = 0; j < segments; j++) {
      const ang = (j / segments) * TAU;
      const p = getPos(u, ang);
      positions.push(p.x, p.y, p.z);
      const noise = Math.sin(9 * u + o.seed) + 0.8 * Math.cos(5 * ang + 2 * o.seed);
      let col = cWhite;
      if (noise > 0.15) col = cOrange;
      if (u > 0.75) {
        if (o.black && Math.sin(17 * u + 3 * o.seed) > 0.6) col = cBlack;
        else col = cOrange;
      }
      colors.push(col.r, col.g, col.b);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < segments; j++) {
      const a = i * segments + j;
      const b = a + segments;
      const c = i * segments + (j + 1) % segments;
      const d = b + (j + 1) % segments;
      indices.push(a, c, b, b, c, d);
    }
  }
  geom.setIndex(indices);
  geom.computeVertexNormals();
  const body = new THREE.Mesh(geom, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, side: THREE.DoubleSide }));
  group.add(body);

  const finMat = paint(C.koiWhite, { opacity: 0.6 });
  const tailGroup = new THREE.Group();
  const tail = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.3, 0, 0), 
      new THREE.Vector3(-0.52, 0, 0.12), 
      new THREE.Vector3(-0.52, 0, -0.12)
  ]), finMat);
  tailGroup.add(tail);
  group.add(tailGroup);

  const pectoral = new THREE.Mesh(new THREE.SphereGeometry(0.092, 8, 8), finMat);
  const pL = pectoral.clone(); pL.position.set(0.18, -0.05, 0.12); pL.rotation.set(-0.61, 0, 0.7);
  const pR = pectoral.clone(); pR.position.set(0.18, -0.05, -0.12); pR.rotation.set(0.61, 0, 0.7);
  group.add(pL, pR);

  const originalPositions = new Float32Array(geom.attributes['position'].array);
  return {
    group,
    swim(t: number) {
      const pos = geom.attributes['position'].array as Float32Array;
      for (let i = 0; i <= rings; i++) {
        const u = i / rings;
        const zDisp = 0.075 * (1 - u) * (1 - u) * Math.sin(TAU * (6 * t / LOOP) - 5.5 * (1 - u));
        for (let j = 0; j < segments; j++) {
          const idx = (i * segments + j) * 3 + 2;
          pos[idx] = originalPositions[idx] + zDisp;
        }
      }
      geom.attributes['position'].needsUpdate = true;
      tailGroup.position.z = 0.075 * Math.sin(TAU * (6 * t / LOOP) - 5.5);
    }
  };
}
