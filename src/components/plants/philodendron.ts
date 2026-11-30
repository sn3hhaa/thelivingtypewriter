// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-51-48-205Z-55-philo.md
import * as THREE from 'three';
import { leafMaterial } from '../../materials/standard.ts';
import { heartLeaf } from '../../geometry/leaf.ts';
import { osc } from '../../animation/loop.ts';
import type { Component } from '../../scene/types.ts';

const CAM = new THREE.Vector3(0.5, 0.5, 0.87).normalize();

/** Orients leaf tip towards local +Y and face towards Camera. */
function orient(tip: THREE.Vector3): THREE.Quaternion {
  const Y = tip.clone().normalize();
  const Z = CAM.clone().sub(Y.clone().multiplyScalar(CAM.dot(Y))).normalize();
  const X = new THREE.Vector3().crossVectors(Y, Z);
  const mat = new THREE.Matrix4().makeBasis(X, Y, Z);
  return new THREE.Quaternion().setFromRotationMatrix(mat);
}

/**
 * Philodendron: Two heart-shaped leaves on the right of the paper.
 */
export function createPhilodendron(): Component {
  const group = new THREE.Group();
  const material = leafMaterial("#7A9E4E", "#F4F0C8", 1.0);

  const configs = [
    { 
      tip: new THREE.Vector3(-0.25, 1, -0.1), 
      pos: new THREE.Vector3(3.5, 5.05, -3.8), 
      len: 1.35 
    },
    { 
      tip: new THREE.Vector3(0.75, 0.55, 0.3), 
      pos: new THREE.Vector3(3.95, 4.85, -2.95), 
      len: 1.2 
    }
  ];

  const leaves: { pivot: THREE.Group; baseQuat: THREE.Quaternion }[] = [];

  configs.forEach((cfg) => {
    const pivot = new THREE.Group();
    pivot.position.copy(cfg.pos);
    
    const leaf = new THREE.Mesh(
      heartLeaf({ length: cfg.len, widthRatio: 0.72, lobe: 0.32, fold: 0.22, curl: 0.1, segT: 48, segR: 12 }),
      material
    );
    leaf.castShadow = true;
    
    const baseQuat = orient(cfg.tip);
    pivot.quaternion.copy(baseQuat);
    
    pivot.add(leaf);
    group.add(pivot);
    leaves.push({ pivot, baseQuat });
  });

  return {
    group,
    update: (t: number) => {
      leaves.forEach((l, i) => {
        const sway = osc(t, 2, i * 0.3) * 0.04;
        const qSway = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), sway);
        l.pivot.quaternion.copy(l.baseQuat).multiply(qSway);
      });
    }
  };
}
