// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T17-34-40-226Z-61-bird.md
// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T17-00-41-154Z-60-neck.md
import * as THREE from 'three';
import { paint } from '../../materials/standard.ts';
import { C } from '../../materials/palette.ts';
import { type Component } from '../../scene/types.ts';
import { osc, pulse } from '../../animation/loop.ts';
import { heartLeaf } from '../../geometry/leaf.ts';

/** A bird perched on the typewriter roller rod, animated periodically. */
export function createBird(): Component {
  const group = new THREE.Group();

  // Rod and leaf pad
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.2, 8), paint(C.rod));
  rod.rotation.z = Math.PI / 2;
  rod.position.set(-6.1, 4.3, -2.95);
  group.add(rod);

  const pad = new THREE.Mesh(heartLeaf({ length: 1.5, widthRatio: 0.8, fold: 0.2, curl: 0.1 }), paint('#A3B04A'));
  pad.position.set(-6.8, 4.3, -2.95);
  pad.rotation.set(-Math.PI / 2 + 0.1, 0, Math.PI / 2);
  group.add(pad);

  // Bird assembly
  const bird = new THREE.Group();
  bird.position.set(-6.8, 4.3, -2.95);
  bird.rotation.y = 1.63;
  group.add(bird);

  // Body
  const bodyPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.36, 0.04),
    new THREE.Vector2(0.46, 0.22),
    new THREE.Vector2(0.46, 0.5),
    new THREE.Vector2(0.4, 0.72),
    new THREE.Vector2(0.31, 0.9),
    new THREE.Vector2(0.27, 1.0)
  ];
  const body = new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 32), paint(C.bird));
  bird.add(body);

  // Head group pivot
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.0, 0);
  bird.add(headGroup);

  // White neck filler
  const neckFiller = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), paint(C.bird));
  headGroup.add(neckFiller);

  const headPts = [
    new THREE.Vector2(0.27, 0),
    new THREE.Vector2(0.3, 0.1),
    new THREE.Vector2(0.29, 0.24),
    new THREE.Vector2(0.22, 0.38),
    new THREE.Vector2(0.1, 0.45),
    new THREE.Vector2(0, 0.47)
  ];
  const head = new THREE.Mesh(new THREE.LatheGeometry(headPts, 32), paint(C.bird));
  headGroup.add(head);

  // Beak
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.34, 12), paint('#E0603A'));
  beak.rotation.z = Math.PI / 2 + 0.25; 
  beak.position.set(-0.32, 0.12, 0);
  headGroup.add(beak);

  // Eyes and Highlights
  const eyeMat = paint('#000000');
  const highlightMat = paint('#FFFFFF');

  const createEye = (zOffset: number) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), eyeMat);
    eye.position.set(-0.26, 0.17, zOffset);
    headGroup.add(eye);
    const highlight = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 8), highlightMat);
    highlight.position.set(-0.26 - 0.035, 0.17 + 0.015, zOffset);
    headGroup.add(highlight);
  };
  createEye(0.1);
  createEye(-0.1);

  // Wings
  const wingGeom = new THREE.SphereGeometry(1, 16, 16);
  wingGeom.scale(0.3, 0.24, 0.06);
  const wingL = new THREE.Mesh(wingGeom, paint(C.birdShade));
  wingL.position.set(0.02, 0.5, 0.42);
  bird.add(wingL);
  const wingR = new THREE.Mesh(wingGeom, paint(C.birdShade));
  wingR.position.set(0.02, 0.5, -0.42);
  bird.add(wingR);

  // Feet
  const feetMat = paint('#C2402E');
  const footL = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.1, 0.14), feetMat);
  footL.position.set(-0.32, 0.05, 0.13);
  bird.add(footL);
  const footR = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.1, 0.14), feetMat);
  footR.position.set(-0.32, 0.05, -0.13);
  bird.add(footR);

  bird.scale.set(1.2, 1.2, 1.2);

  return {
    group,
    update: (t: number) => {
      const breathing = 1 + 0.02 * osc(t, 2);
      bird.scale.set(breathing * 1.2, breathing * 1.2, breathing * 1.2);

      const yaw = 0.4 * osc(t, 3) + 0.2 * osc(t, 7, 0.5);
      const pitch = 0.15 * osc(t, 4, 0.1) + 0.3 * pulse(t, 5, 5.8);
      
      headGroup.rotation.y = -0.55 + yaw;
      headGroup.rotation.x = pitch;
    }
  };
}
