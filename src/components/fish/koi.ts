// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-25-16-112Z-46-koi.md
import * as THREE from 'three';
import { LOOP, TAU, saw } from '../../animation/loop.ts';
import { L, createDeckFrame, DECK_LEN } from '../../scene/layout.ts';
import { type Component } from '../../scene/types.ts';
import { buildKoi } from './koiGeometry.ts';

export function createKoiPair(): Component {
  const group = new THREE.Group();
  const fishA = buildKoi({ seed: 1.3, black: true });
  fishA.group.scale.setScalar(1.55);
  const deckFrame = createDeckFrame();
  group.add(deckFrame);
  deckFrame.add(fishA.group);

  const pointsA = [
    new THREE.Vector3(-4.1, 0.2, -0.85 * DECK_LEN),
    new THREE.Vector3(-4.05, 0.2, -0.88 * DECK_LEN),
    new THREE.Vector3(-3.4, 0.2, -0.96 * DECK_LEN),
    new THREE.Vector3(-2.95, 0.2, -0.82 * DECK_LEN),
    new THREE.Vector3(-3.05, 0.2, -0.55 * DECK_LEN),
    new THREE.Vector3(-3.65, 0.2, -0.48 * DECK_LEN),
  ];
  const curve = new THREE.CatmullRomCurve3(pointsA, true, 'centripetal');

  const fishB = buildKoi({ seed: 4.1, black: false });
  fishB.group.scale.setScalar(1.25); 
  const holder = new THREE.Group();
  holder.position.set(L.wallR.x1 - 0.2, 1.72, 1.8);
  const m = new THREE.Matrix4().makeBasis(
    new THREE.Vector3(0, 0, -1),
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(0, -1, 0)
  );
  holder.quaternion.setFromRotationMatrix(m);
  holder.add(fishB.group);
  group.add(holder);

  [fishA, fishB].forEach(f => {
    f.group.traverse(o => {
      if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).renderOrder = 6;
    });
  });

  return {
    group,
    update(t: number) {
      const u = saw(t, 1);
      const p = curve.getPointAt(u);
      const tangent = curve.getTangentAt(u);
      fishA.group.position.copy(p);
      fishA.group.rotation.y = Math.atan2(-tangent.z, tangent.x);
      fishA.swim(t);

      const a = (TAU * t) / LOOP;
      fishB.group.position.set(0.6 * Math.cos(a), 0, 0.1 * Math.sin(a));
      fishB.group.rotation.y = Math.atan2(-0.1 * Math.cos(a), -0.6 * Math.sin(a));
      fishB.swim(t);
    }
  };
}
