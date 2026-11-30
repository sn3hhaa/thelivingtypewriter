// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-50-45-459Z-54-syntax.md
// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-50-20-124Z-53-notch.md
// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-29-04-614Z-48-notch.md
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { L } from '../../scene/layout.ts';
import { C } from '../../materials/palette.ts';
import { paint } from '../../materials/standard.ts';
import { waterFloorMaterial, waterSurfaceMaterial } from '../../materials/water.ts';
import { extrudeAlongX, roundedPolygonShape, roundedPolygonPath, lathe, type P2 } from '../../geometry/shapes.ts';
import type { Component } from '../../scene/types.ts';

export const WINDOW: readonly P2[] = [[3.45, 0.98], [3.45, 2.5], [0.15, 2.5], [0.15, 0.98]];
export const RIGHT_SPILL = { x0: 2.35, x1: 3.6 } as const;

export function createBody(): Component {
  const group = new THREE.Group();
  group.name = 'body';
  const yellow = paint(C.body);
  const base = paint(C.base);
  const cream = paint(C.cream);
  const interior = paint(C.interior);

  const plinth = new THREE.Mesh(new RoundedBoxGeometry(L.plinth.x1 - L.plinth.x0, L.plinth.h, L.plinth.z1 - L.plinth.z0, 5, 0.26), base);
  plinth.position.set(0, L.plinth.h / 2, -0.05);
  group.add(plinth);

  const deckShape = roundedPolygonShape([[L.deck.zFront, L.plinth.h - 0.05], [L.deck.zFront, L.deck.yFront - 0.07], [L.deck.zBack, L.deck.yBack - 0.07], [L.deck.zBack, L.plinth.h - 0.05]], 0.02);
  group.add(new THREE.Mesh(extrudeAlongX(deckShape, L.deck.x0 - 0.05, L.deck.x1 + 0.05, 0.02), yellow));

  const wallPts: P2[] = [[3.92, L.plinth.h - 0.05], [3.92, 2.55], [3.6, 2.8], [-0.3, 2.8], [-0.3, L.plinth.h - 0.05]];
  const wallR = roundedPolygonShape(wallPts, [0, 0.3, 0.3, 0.05, 0]);
  wallR.holes.push(roundedPolygonPath(WINDOW, 0.28));
  group.add(new THREE.Mesh(extrudeAlongX(wallR, L.wallR.x0, L.wallR.x1), yellow));

  const tankInset = 0.12;
  const tankGeo = extrudeAlongX(roundedPolygonShape(WINDOW.map(([z, y]) => [z - tankInset, y - tankInset]), 0.1), L.wallR.x1 - 0.25, L.wallR.x1 - 0.02, 0);
  const tank = new THREE.Mesh(tankGeo, new THREE.MeshStandardMaterial({ color: '#3AA9B8', side: THREE.BackSide, roughness: 0.3 }));
  group.add(tank);

  const pebbleBack = new THREE.Mesh(new THREE.PlaneGeometry(3.45 - 0.15 - 0.24, 2.5 - 0.98 - 0.24), waterFloorMaterial(new THREE.Vector2(3.0, 1.2), { pebbleScale: 3.0, caustic: 0.8, deep: '#2B9BAD', mid: '#62C9CF', light: '#B4EDE6' }));
  pebbleBack.rotation.y = Math.PI / 2;
  pebbleBack.position.set(L.wallR.x1 - 0.25, 1.74, 1.8);
  group.add(pebbleBack);

  const waterFront = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.2), waterSurfaceMaterial(new THREE.Vector2(3.0, 1.2), { flow: new THREE.Vector2(0, -0.2), opacity: 0.25, glint: 1.2 }));
  waterFront.rotation.y = -Math.PI / 2;
  waterFront.position.set(L.wallR.x1 - 0.01, 1.74, 1.8);
  waterFront.renderOrder = 2;
  group.add(waterFront);

  const lipProfile = roundedPolygonShape([[L.deck.zFront, 1.0], [L.deck.zFront + 0.1, 1.12], [L.deck.zFront + 0.12, 1.0]], 0);
  group.add(new THREE.Mesh(extrudeAlongX(lipProfile, L.spillGap.x1, RIGHT_SPILL.x0, 0), yellow));
  group.add(new THREE.Mesh(extrudeAlongX(lipProfile, RIGHT_SPILL.x1, L.wallR.x0, 0), yellow));
  const lowLip = roundedPolygonShape([[L.deck.zFront, 1.0], [L.deck.zFront + 0.05, 1.12], [L.deck.zFront + 0.07, 1.0]], 0);
  group.add(new THREE.Mesh(extrudeAlongX(lowLip, RIGHT_SPILL.x0, RIGHT_SPILL.x1, 0), yellow));

  const H = L.housing;
  const R = L.recess;
  const lowerHousingShape = roundedPolygonShape([[H.z1, L.plinth.h - 0.05], [H.z1, H.yRecess], [H.z0, H.yRecess], [H.z0, L.plinth.h - 0.05]], 0);
  group.add(new THREE.Mesh(extrudeAlongX(lowerHousingShape, H.x0, H.x1), yellow));
  
  const floor = new THREE.Mesh(new THREE.BoxGeometry(R.x1 - R.x0, 0.02, R.z1 - R.z0), interior);
  floor.position.set((R.x0 + R.x1) / 2, H.yRecess + 0.01, (R.z0 + R.z1) / 2);
  group.add(floor);

  const hood = (zFront: number) => roundedPolygonShape([[zFront, H.yRecess - 0.02], [zFront, H.yTop - 0.18], [zFront - 0.35, H.yTop], [H.z0, H.yTop], [H.z0, H.yRecess - 0.02]], [0, 0.2, 0.25, 0.12, 0]);
  group.add(new THREE.Mesh(extrudeAlongX(hood(H.z1), H.x0, R.x0 + 0.04), yellow));
  group.add(new THREE.Mesh(extrudeAlongX(hood(H.z1), R.x1 - 0.04, H.x1), yellow));
  
  for (const s of [L.spoolL, L.spoolR]) {
    const cup = new THREE.Mesh(lathe([[0,0], [s.r-0.05, 0], [s.r, 0.06], [s.r, 0.42], [s.r-0.04, 0.48], [s.r-0.13, 0.48], [s.r-0.13, 0.42], [0, 0.42]], 56), paint(C.spool));
    cup.position.set(s.x, H.yTop, s.z);
    group.add(cup);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(s.r - 0.13, s.r - 0.13, 0.02, 32), cream);
    top.position.set(s.x, H.yTop + 0.43, s.z);
    group.add(top);
  }

  return { group };
}
