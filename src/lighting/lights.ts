// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-15-08-442Z-38-lights.md
import * as THREE from 'three';
import { C } from '../materials/palette.ts';

/**
 * Lighting tuned for illustration:
 * - Hemilight uses white/cream to ensure the yellow body stays vibrant.
 * - Directional key light mimics the bright, soft-shadow look of the reference.
 * - Rim light added to maintain edge definition in the isometric view.
 */
export function addLights(scene: THREE.Scene): void {
  // Soft ambient fill - warmer/brighter per requirement
  const ambient = new THREE.HemisphereLight('#fffdf6', '#e9e2cc', 1.75);
  scene.add(ambient);

  // Key light: Directional with soft shadows
  const key = new THREE.DirectionalLight('#fffdf5', 1.7);
  key.position.set(-8, 18, 12);
  key.target.position.set(0, 3, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(4096, 4096);
  
  const s = 14;
  key.shadow.camera.left = -s;
  key.shadow.camera.right = s;
  key.shadow.camera.top = s;
  key.shadow.camera.bottom = -s;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 60;
  
  key.shadow.bias = -0.001;
  key.shadow.normalBias = 0.04;
  key.shadow.radius = 8; 
  scene.add(key, key.target);

  // Rim light: Subtle cool light to separate back edges
  const rim = new THREE.DirectionalLight('#e0eaff', 0.45);
  rim.position.set(10, 5, -5);
  scene.add(rim);

  // Shadow catcher
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.ShadowMaterial({ color: C.shadow, opacity: 0.14 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.05;
  ground.receiveShadow = true;
  ground.userData.noCast = true;
  scene.add(ground);
}
