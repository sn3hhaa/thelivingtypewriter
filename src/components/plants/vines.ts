// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-32-00-988Z-52-cleanup.md
// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-31-35-811Z-51-vines.md
import * as THREE from 'three';
import { type Component } from '../../scene/types.ts';
import { C } from '../../materials/palette.ts';
import { paint } from '../../materials/standard.ts';
import { heartLeaf } from '../../geometry/leaf.ts';
import { rng, osc } from '../../animation/loop.ts';

export function createVines(): Component {
  const group = new THREE.Group();
  const getRng = rng(98765);

  const STRANDS = [
    [[-4.9, 3.6, -1.1], [-5.35, 3.45, -0.8], [-5.5, 2.6, -0.1], [-5.45, 1.6, 0.6]],
    [[-4.6, 3.6, -0.6], [-5.2, 3.5, -0.2], [-5.4, 2.7, 0.5], [-5.35, 1.9, 1.1]],
    [[-5.0, 3.6, -1.8], [-5.4, 3.4, -1.4], [-5.55, 2.8, -0.6], [-5.5, 2.2, 0.2]],
    [[-5.2, 4.3, -3.2], [-5.5, 3.9, -2.8], [-5.6, 3.2, -2.2], [-5.6, 2.6, -1.6]],
    [[-4.4, 3.6, -0.4], [-4.8, 3.4, 0.2], [-5.0, 2.8, 0.8], [-5.0, 2.3, 1.3]],
    [[-3.6, 4.7, -3.35], [-3.0, 4.72, -3.2], [-2.4, 4.7, -3.3], [-1.8, 4.66, -3.3]],
    [[-4.4, 4.66, -3.3], [-4.6, 4.5, -3.0], [-4.7, 3.9, -2.6]],
    [[5.3, 4.3, -3.3], [5.6, 3.9, -3.0], [5.75, 3.0, -2.5], [5.75, 2.0, -2.2], [5.7, 1.0, -2.0]],
    [[5.25, 4.2, -3.0], [5.55, 3.7, -2.4], [5.7, 2.8, -1.6], [5.7, 1.8, -1.2], [5.65, 0.9, -1.0]]
  ].map(s => s.map(p => new THREE.Vector3(p[0], p[1], p[2])));

  const COLORS = [
    { c: new THREE.Color('#6E9A48'), w: 0.4 },
    { c: new THREE.Color('#8DB35F'), w: 0.4 },
    { c: new THREE.Color('#3F6B3A'), w: 0.2 }
  ];

  interface LeafInst {
    basePos: THREE.Vector3;
    baseQ: THREE.Quaternion;
    scale: number;
    colIdx: number;
    leafPhase: number;
  }
  const leafData: LeafInst[] = [];

  STRANDS.forEach((pts) => {
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    const spacing = 0.22;
    const len = curve.getLength();
    const n = Math.floor(len / spacing);
    
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.015, 5), paint(C.stem)));

    for (let k = 0; k < n; k++) {
      const u = (k + 0.5) / n;
      const P = curve.getPointAt(u);
      const T = curve.getTangentAt(u);
      
      const side = (k % 2 === 0 ? 1 : -1);
      const normal = new THREE.Vector3().crossVectors(T, new THREE.Vector3(0, 1, 0)).normalize();
      const pos = P.clone().add(normal.multiplyScalar(side * 0.1));
      
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), T);
      const qTilt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -0.61);
      const qSide = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), side * 0.4);
      q.multiply(qSide).multiply(qTilt);

      let weight = getRng();
      let colIdx = 0, acc = 0;
      for(let i=0; i<COLORS.length; i++) {
        acc += COLORS[i].w;
        if(weight <= acc) { colIdx = i; break; }
      }

      leafData.push({
        basePos: pos,
        baseQ: q,
        scale: 0.25 + getRng() * 0.08,
        colIdx,
        leafPhase: getRng() * 2
      });
    }
  });

  const leafGeo = heartLeaf({ length: 1, widthRatio: 1.0, lobe: 0.3, fold: 0.2, curl: 0.1 });
  const mesh = new THREE.InstancedMesh(leafGeo, paint('#ffffff', { side: THREE.DoubleSide, rough: 0.5 }), leafData.length);
  leafData.forEach((d, i) => mesh.setColorAt(i, COLORS[d.colIdx].c));
  group.add(mesh);

  const m = new THREE.Matrix4();
  const qFlutter = new THREE.Quaternion();

  return {
    group,
    update(t: number) {
      leafData.forEach((d, i) => {
        const flutter = 0.05 * osc(t, 2, d.leafPhase);
        qFlutter.setFromAxisAngle(new THREE.Vector3(0, 0, 1), flutter);
        m.compose(d.basePos, d.baseQ.clone().multiply(qFlutter), new THREE.Vector3().setScalar(d.scale));
        mesh.setMatrixAt(i, m);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
  };
}
