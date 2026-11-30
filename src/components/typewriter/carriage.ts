// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-17-06-454Z-40-wrap.md
// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-16-26-971Z-39-carriage.md
import * as THREE from 'three';
import { L } from '../../scene/layout.ts';
import { C } from '../../materials/palette.ts';
import { paint } from '../../materials/standard.ts';
import { lathe } from '../../geometry/shapes.ts';
import type { Component } from '../../scene/types.ts';

function knobGeometry(r: number, w: number): THREE.BufferGeometry {
  const g = lathe(
    [[0, 0], [r * 0.82, 0], [r, w * 0.15], [r, w * 0.85], [r * 0.82, w], [r * 0.4, w * 1.02], [0, w * 1.02]],
    72,
  );
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const rad = Math.hypot(x, z);
    if (rad < r * 0.9) continue;
    const a = Math.atan2(z, x);
    const k = 1 + 0.035 * Math.max(0, Math.cos(a * 18));
    p.setX(i, x * k);
    p.setZ(i, z * k);
  }
  g.computeVertexNormals();
  return g;
}

export function createCarriage(): Component {
  const group = new THREE.Group();
  const R = L.roller;

  // Roller
  const roller = new THREE.Mesh(new THREE.CylinderGeometry(R.r, R.r, R.x1 - R.x0, 64), paint(C.roller, { rough: 0.85 }));
  roller.rotation.z = Math.PI / 2;
  roller.position.set(0, R.y, R.z);
  group.add(roller);

  // Full cylinder paper wrap overlay
  const paperGeom = new THREE.CylinderGeometry(R.r + 0.012, R.r + 0.012, 5.0, 64);
  const paper = new THREE.Mesh(paperGeom, paint(C.paper, { rough: 0.9 }));
  paper.rotation.z = Math.PI / 2;
  paper.position.set(L.paper.x, R.y, R.z);
  group.add(paper);

  // Rods
  const rodMat = paint(C.rod, { rough: 0.3 });
  rodMat.metalness = 0.6;
  
  const upperRod = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, R.x1 - R.x0 + 0.6, 16), rodMat);
  upperRod.rotation.z = Math.PI / 2;
  upperRod.position.set(0, R.y + 0.42, R.z + 0.5);
  group.add(upperRod);

  const lowerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, R.x1 - R.x0 + 0.6, 16), rodMat);
  lowerRod.rotation.z = Math.PI / 2;
  lowerRod.position.set(0, R.y - 0.3, R.z + 0.55);
  group.add(lowerRod);

  // Rubber wheels
  const wheelGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.12, 16);
  const wheelMat = paint('#CFCFCF', { rough: 0.9 });
  for (const xPos of [-2.5, -0.9, 2.6, 3.8]) {
    const w = new THREE.Mesh(wheelGeom, wheelMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(xPos, R.y + 0.42, R.z + 0.5);
    group.add(w);
  }

  // Knobs
  const kg = knobGeometry(0.55, 0.4);
  for (const side of [-1, 1] as const) {
    const k = new THREE.Mesh(kg, paint(C.knob, { rough: 0.4 }));
    k.rotation.z = side < 0 ? Math.PI / 2 : -Math.PI / 2;
    k.position.set(side < 0 ? R.x0 - 0.25 : R.x1 + 0.25, R.y, R.z);
    group.add(k);
    
    // Olive end frame caps
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.15, 16), paint(C.frame));
    cap.rotation.z = Math.PI / 2;
    cap.position.set(side < 0 ? R.x0 - 0.1 : R.x1 + 0.1, R.y, R.z);
    group.add(cap);
  }

  return { group };
}
