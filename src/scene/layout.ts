// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T15-54-51-023Z-24-window.md
import * as THREE from 'three';

export const L = {
  plinth: { x0: -5.3, x1: 5.3, z0: -4.1, z1: 4.0, h: 0.75 },
  deck: { x0: -4.5, x1: 3.7, zFront: 3.45, zBack: -0.25, yFront: 1.12, yBack: 2.17 },
  waterDepth: 0.32,
  wallL: { x0: -5.2, x1: -4.5 },
  wallR: { x0: 3.7, x1: 5.2 },
  spillGap: { x0: -4.5, x1: -3.75 },
  housing: { x0: -5.2, x1: 5.2, z0: -4.0, z1: -0.3, yRecess: 2.75, yTop: 3.55 },
  recess: { x0: -2.3, x1: 1.9, z0: -2.7, z1: -0.3, water: 3.05 },
  cavity: { x0: 3.82, x1: 5.12, z0: 0.1, z1: 3.4, y0: 0.88, y1: 2.55 },
  spoolL: { x: -3.45, z: -1.45, r: 0.85 },
  spoolR: { x: 3.25, z: -1.25, r: 0.85 },
  roller: { x0: -4.6, x1: 4.6, y: 4.1, z: -3.4, r: 0.55 },
  paper: { x: 0.9, y: 4.35, z: -3.75, tilt: -0.2, w: 5.0, h: 5.2 },
  landing: new THREE.Vector3(0.9, 3.05, -1.55),
  puddle: { x: -4.55, z: 5.05 },
  planter: { x: 6.35, z: 2.75 },
} as const;

export const DECK_ANGLE = Math.atan2(L.deck.yBack - L.deck.yFront, L.deck.zFront - L.deck.zBack);
export const DECK_LEN = Math.hypot(L.deck.yBack - L.deck.yFront, L.deck.zFront - L.deck.zBack);

export function createDeckFrame(): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0, L.deck.yFront, L.deck.zFront);
  g.rotation.x = DECK_ANGLE;
  return g;
}
