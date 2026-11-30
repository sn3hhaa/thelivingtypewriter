// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-30-08-513Z-49-planter.md
import * as THREE from 'three';
import { paint } from '../../materials/standard.ts';
import { C } from '../../materials/palette.ts';
import { type Component } from '../../scene/types.ts';
import { rng } from '../../animation/loop.ts';
import { heartLeaf } from '../../geometry/leaf.ts';

/**
 * Planter box: mound of philodendron leaves and mixed flowers.
 * Long side running along Z, placed to the right of the typewriter.
 */
export function createPlanter(): Component {
  const group = new THREE.Group();
  // Rotate 90deg about Y, set to specific fixed coordinate
  group.rotation.y = Math.PI / 2;
  group.position.set(5.95, 0, 1.85);

  // Box
  const boxGeom = new THREE.BoxGeometry(2.0, 0.8, 1.2);
  const box = new THREE.Mesh(boxGeom, paint(C.planter));
  box.position.y = 0.4;
  const rimGeom = new THREE.BoxGeometry(2.1, 0.15, 1.3);
  const rim = new THREE.Mesh(rimGeom, paint(C.planterRim));
  rim.position.y = 0.875;
  group.add(box, rim);

  const random = rng(9982);
  const leafCols = ['#4E8A3E', '#6E9A48', '#8DB35F', '#3F6B3A'].map(c => new THREE.Color(c));
  const flowerCols = ['#E9A3A0', '#F2D36B', '#F0A35E', '#F6EFE3', '#D9584A'].map(c => new THREE.Color(c));

  // Leaves
  const leafGeom = heartLeaf({ length: 0.6, widthRatio: 0.55, fold: 0.2 });
  const leaves = new THREE.InstancedMesh(leafGeom, paint('#ffffff', { side: THREE.DoubleSide }), 240);

  // Flowers
  const flowerGeom = new THREE.SphereGeometry(0.065, 8, 8);
  const flowers = new THREE.InstancedMesh(flowerGeom, paint('#ffffff'), 60);

  const dummy = new THREE.Object3D();
  const P = new THREE.Vector3();
  const N = new THREE.Vector3();

  // Populate Leaves (240)
  for (let i = 0; i < 240; i++) {
    const rx = (random() - 0.5) * 1.8;
    const rz = (random() - 0.5) * 1.0;
    const dist = Math.sqrt(Math.pow(rx / 0.9, 2) + Math.pow(rz / 0.5, 2));
    const y = 0.95 + 0.7 * (1.0 - Math.min(1, dist));
    
    P.set(rx, y, rz);
    N.set(rx * 0.5, 0.5, rz * 0.5).normalize();
    
    dummy.position.copy(P);
    dummy.lookAt(P.clone().add(N));
    dummy.rotateZ(random() * Math.PI * 2);
    dummy.rotateX(random() * 0.4);
    const s = 0.3 + random() * 0.1;
    dummy.scale.setScalar(s);
    
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);
    leaves.setColorAt(i, leafCols[Math.floor(random() * leafCols.length)]);
  }

  // Populate Flowers (60)
  for (let i = 0; i < 60; i++) {
    const rx = (random() - 0.5) * 1.8;
    const rz = (random() - 0.5) * 1.0;
    const dist = Math.sqrt(Math.pow(rx / 0.9, 2) + Math.pow(rz / 0.5, 2));
    const y = 0.95 + 0.7 * (1.0 - Math.min(1, dist));
    
    dummy.position.set(rx, y + 0.05, rz);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    flowers.setMatrixAt(i, dummy.matrix);
    flowers.setColorAt(i, flowerCols[Math.floor(random() * flowerCols.length)]);
  }

  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
  group.add(leaves, flowers);

  return { group };
}
