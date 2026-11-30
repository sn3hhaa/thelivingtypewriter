// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-25-08-999Z-46-keys.md
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { L, DECK_ANGLE, DECK_LEN, createDeckFrame } from '../../scene/layout.ts';
import { C } from '../../materials/palette.ts';
import { paint } from '../../materials/standard.ts';
import { lathe } from '../../geometry/shapes.ts';
import { osc, rng } from '../../animation/loop.ts';
import type { Component } from '../../scene/types.ts';

export interface KeyInfo { x: number; s: number; isRing: boolean }
export const KEY_POSITIONS: KeyInfo[] = [];

const CAP_R = 0.29;
const STEM_R = 0.04;
const CAP_LIFT = L.waterDepth + 0.35;

export function createKeyboard(): Component {
  const group = new THREE.Group();
  group.name = 'keyboard';
  const frame = createDeckFrame();
  group.add(frame);

  const capMat = paint(C.key);
  const topMat = paint(C.keyTop);
  const stemMat = paint(C.keyStem);

  const stemGeo = new THREE.CylinderGeometry(STEM_R, STEM_R, 1, 8);
  
  const capProfile: [number, number][] = [
    [0, 0.02], [CAP_R - 0.02, 0], [CAP_R, 0.03], [CAP_R, 0.15],
    [CAP_R - 0.02, 0.18], [0, 0.17]
  ];
  const capGeo = lathe(capProfile, 32);
  const topGeo = new THREE.CylinderGeometry(CAP_R - 0.03, CAP_R - 0.03, 0.02, 32);

  const rows = [
    { s: 0.1, n: 8 },
    { s: 0.3, n: 9 },
    { s: 0.5, n: 9 },
    { s: 0.7, n: 8 },
    { s: 0.88, n: 6 },
  ] as const;

  const bobbers: { obj: THREE.Object3D; base: number; phase: number }[] = [];
  const rand = rng(42);

  rows.forEach((row, rowIndex) => {
    const rowWidth = (row.n - 1) * 0.86;
    const startX = -rowWidth / 2;
    for (let i = 0; i < row.n; i++) {
      const x = startX + i * 0.86 + (rowIndex % 2 === 0 ? 0 : 0.43);
      const isRing = (rowIndex === 4);
      
      // Open water pocket constraint
      if (row.s >= 0.45 && x < -2.85) continue;
      
      KEY_POSITIONS.push({ x, s: row.s, isRing });

      const key = new THREE.Group();
      key.position.set(x, 0, -row.s * DECK_LEN);
      key.rotation.x = -DECK_ANGLE;

      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.scale.y = CAP_LIFT;
      stem.position.y = CAP_LIFT / 2;
      key.add(stem);

      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = CAP_LIFT;
      key.add(cap);
      
      if (!isRing) {
        const top = new THREE.Mesh(topGeo, topMat);
        top.position.y = CAP_LIFT + 0.16;
        key.add(top);
      } else {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(CAP_R - 0.05, 0.03, 8, 32), topMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = CAP_LIFT + 0.15;
        key.add(ring);
      }

      frame.add(key);
      if (rand() < 0.15) bobbers.push({ obj: key, base: 0, phase: rand() });
    }
  });

  const spaceBar = new THREE.Mesh(new RoundedBoxGeometry(5.2, 0.24, 0.5, 3, 0.1), paint(C.cream));
  spaceBar.position.set(-0.5, 1.82, 3.42);
  group.add(spaceBar);
  
  const stemGeoS = new THREE.CylinderGeometry(0.06, 0.06, 0.2, 8);
  const stemL = new THREE.Mesh(stemGeoS, paint(C.interior));
  stemL.position.set(-2.4, 1.6, 3.42);
  group.add(stemL);
  const stemR = new THREE.Mesh(stemGeoS, paint(C.interior));
  stemR.position.set(1.4, 1.6, 3.42);
  group.add(stemR);
  
  const update = (t: number) => {
    for (const b of bobbers) b.obj.position.y = b.base - 0.03 * Math.max(0, osc(t, 2, b.phase)) ** 2;
  };
  return { group, update };
}
