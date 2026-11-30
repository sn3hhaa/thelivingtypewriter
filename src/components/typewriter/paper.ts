// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-02-09-240Z-29-paper-fix.md
// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-01-12-563Z-28-paper-art.md
import * as THREE from 'three';
import { L } from '../../scene/layout.ts';
import { paperArtTexture } from '../../materials/paperArt.ts';
import type { Component } from '../../scene/types.ts';

export const GORGE = {
  ledges: [[-0.55, 0.55, 3.9, 0.03], [-0.8, 0.8, 3.0, 0.03], [-1.1, 1.1, 2.1, 0.03]] as const,
  topY: 4.6,
  rockX: 0,
};

export function createPaper(): { comp: Component; frame: THREE.Group } {
  const group = new THREE.Group();
  const frame = new THREE.Group();
  frame.position.set(L.paper.x, L.paper.y, L.paper.z);
  frame.rotation.x = L.paper.tilt;
  group.add(frame);

  const sheet = new THREE.Mesh(
    new THREE.BoxGeometry(L.paper.w, L.paper.h, 0.03),
    new THREE.MeshStandardMaterial({ map: paperArtTexture(), roughness: 0.9 })
  );
  sheet.position.set(0, L.paper.h / 2 - 0.2, 0);
  frame.add(sheet);

  return { comp: { group }, frame };
}
