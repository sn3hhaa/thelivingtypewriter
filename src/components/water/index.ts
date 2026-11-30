// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-52-33-729Z-56-ts.md
// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-50-24-182Z-53-rightspill.md
// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T17-45-00-000Z-patch.md
import * as THREE from 'three';
import { L, DECK_LEN, createDeckFrame } from '../../scene/layout.ts';
import { C } from '../../materials/palette.ts';
import { ribbon } from '../../geometry/ribbon.ts';
import { waterFloorMaterial, waterSurfaceMaterial, waterfallMaterial, emitter } from '../../materials/water.ts';
import { createPool } from './pool.ts';
import { createCascade } from './cascade.ts';
import { RIGHT_SPILL } from '../typewriter/body.ts';
import type { Component } from '../../scene/types.ts';

const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const V2 = (x: number, y: number) => new THREE.Vector2(x, y);
const V4 = (x: number, y: number, z: number, w: number) => new THREE.Vector4(x, y, z, w);

function fall(points: THREE.Vector3[], width: (_s: number) => number, o: { speed?: number; opacity?: number; foamTop?: number; foamBottom?: number; order?: number } = {}) {
  const { geometry, length } = ribbon(points, { width, segments: 80, across: 12, bulge: 0.12 });
  const m = new THREE.Mesh(geometry, waterfallMaterial({ length, width: width(0.5), speed: o.speed, opacity: o.opacity, foamTop: o.foamTop, foamBottom: o.foamBottom }));
  m.renderOrder = o.order ?? 3;
  return m;
}

function flatSurface(w: number, d: number, o: Parameters<typeof waterSurfaceMaterial>[1]) {
  const geo = new THREE.PlaneGeometry(w, d);
  geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, waterSurfaceMaterial(V2(w, d), o));
  m.renderOrder = 2;
  return m;
}

export function createWater(paperFrame: THREE.Group): Component {
  const group = new THREE.Group();
  group.name = 'water';
  const updaters: ((t: number) => void)[] = [];

  const pool = createPool();
  group.add(pool.group);
  if (pool.update) updaters.push(pool.update);

  const deck = createDeckFrame();
  group.add(deck);
  const trayW = L.deck.x1 - L.deck.x0;
  const trayCx = (L.deck.x0 + L.deck.x1) / 2;
  {
    const floorGeo = new THREE.PlaneGeometry(trayW, DECK_LEN);
    floorGeo.rotateX(-Math.PI / 2);
    const floor = new THREE.Mesh(floorGeo, waterFloorMaterial(V2(trayW, DECK_LEN), { pebbleScale: 2.1, caustic: 0.5 }));
    floor.position.set(trayCx, 0.02, -DECK_LEN / 2);
    deck.add(floor);

    const surf = flatSurface(trayW, DECK_LEN, {
      flow: V2(-0.12, 0.45),
      opacity: 0.38,
      tint: C.waterMid,
      streak: 0.9,
      glint: 0.9,
      ripples: [V4(4.1, 0.25, 0.22, 0.6), V4(3.65, 1.75, 0.2, 0.5), V4(4.25, 2.05, 0.2, 0.45)],
      foams: [V4(1.5, 0.25, 0.6, 0.6), V4(0.0, 0.25, 0.6, 0.6), V4(-1.5, 0.25, 0.6, 0.6)],
      edgeFoam: 0.35,
    });
    surf.position.set(trayCx, L.waterDepth, -DECK_LEN / 2);
    deck.add(surf);
  }

  const R = L.recess;
  const spills = [
    { x: -1.5, w: 1.1, s: 1.1, o: 0.8 },
    { x: 0.0, w: 1.3, s: 1.3, o: 0.85 },
    { x: 1.3, w: 0.9, s: 1.2, o: 0.8 }
  ];

  spills.forEach(({ x, w, s, o }, i) => {
    const pts = [V3(x, R.water, R.z1 - 0.35), V3(x, R.water - 0.06, R.z1 + 0.02), V3(x, 2.75, R.z1 + 0.16), V3(x, 2.5, R.z1 + 0.28)];
    group.add(fall(pts, () => w, { speed: s, opacity: o, foamTop: 0.3, foamBottom: 0.35 }));
    group.add(emitter({ count: 40, origin: V3(x, R.water - 0.1, R.z1 - 0.3), spread: V3(w * 0.4, 0, 0), vel: V3(0, 0.2, 0.4), velJitter: V3(0.2, 0.1, 0.2), cycles: 15, size: 0.04, seed: 10 + i }));
  });

  const cascade = createCascade(paperFrame);
  if (cascade.update) updaters.push(cascade.update);

  paperFrame.updateMatrixWorld(true);
  const toWorld = (x: number, y: number, z: number) => paperFrame.localToWorld(V3(x, y, z));
  const Rr = L.roller;
  const land = L.landing;
  const mainPts = [
    toWorld(0.0, 1.45, 0.05), toWorld(0.0, 0.9, 0.06), toWorld(0.0, 0.3, 0.07),
    V3(L.paper.x, Rr.y + Rr.r + 0.06, Rr.z + 0.05), V3(L.paper.x, Rr.y + Rr.r - 0.06, Rr.z + 0.45),
    V3(L.paper.x, Rr.y + 0.05, Rr.z + 0.95), V3(L.paper.x, R.water + 0.45, land.z - 0.12), V3(L.paper.x, R.water - 0.02, land.z),
  ];
  group.add(fall(mainPts, (s) => 2.0 - 0.7 * Math.min(1, s * 1.4), { speed: 2.6, opacity: 0.88, foamTop: 0.04, foamBottom: 0.07, order: 4 }));

  const spillX = (L.spillGap.x0 + L.spillGap.x1) / 2 + 0.05;
  group.add(fall([V3(spillX, 1.45, 3.15), V3(spillX, 1.18, 3.6), V3(spillX - 0.02, 1.0, 4.02), V3(spillX - 0.06, 0.55, 4.2), V3(spillX - 0.1, 0.03, 4.36)], (s) => 0.62 - 0.22 * s, { speed: 1.8, opacity: 0.85, foamTop: 0.15, foamBottom: 0.2 }));
  
  const shape = new THREE.Shape();
  const N = 64;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const r = 1 + 0.12 * Math.sin(3 * a + 1) + 0.08 * Math.sin(5 * a + 2) + 0.05 * Math.sin(8 * a);
    const x = Math.cos(a) * r * 1.25, y = Math.sin(a) * r * 0.85;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  const geo = new THREE.ShapeGeometry(shape, 1);
  geo.rotateX(-Math.PI / 2);
  const hit = V2(spillX - 0.1 - L.puddle.x, -(4.36 - L.puddle.z));
  const puddle = new THREE.Mesh(geo, waterSurfaceMaterial(V2(1, 1), { flow: V2(0, 0), opacity: 0.82, tint: '#8ED8D6', streak: 0.35, glint: 0.6, ripples: [V4(hit.x, hit.y, 0.22, 1.0)], foams: [V4(hit.x, hit.y, 0.45, 0.8)], edgeFoam: 0.35 }));
  puddle.position.set(L.puddle.x, 0.012, L.puddle.z);
  puddle.renderOrder = 1;
  group.add(puddle);

  group.add(emitter({ count: 70, origin: V3(spillX - 0.1, 0.03, 4.36), spread: V3(0.18, 0.01, 0.12), vel: V3(0, 1.1, 0.25), velJitter: V3(0.5, 0.4, 0.4), gravity: V3(0, -7, 0), cycles: 25, size: 0.055, minY: 0.0, seed: 5 }));

  const spillRX = (RIGHT_SPILL.x0 + RIGHT_SPILL.x1) / 2;
  group.add(fall([V3(spillRX, 1.45, 3.15), V3(spillRX, 1.18, 3.6), V3(spillRX + 0.02, 1.0, 4.02), V3(spillRX + 0.06, 0.55, 4.2), V3(spillRX + 0.1, 0.03, 4.36)], (s) => 1.1 - 0.35 * s, { speed: 1.7, opacity: 0.85 }));
  group.add(fall([V3(spillRX + 0.55, 1.45, 3.15), V3(spillRX + 0.55, 1.18, 3.6), V3(spillRX + 0.53, 1.0, 4.02), V3(spillRX + 0.48, 0.55, 4.2), V3(spillRX + 0.42, 0.03, 4.36)], (_s) => 0.25, /* lint rename by Claude */ { speed: 1.4, opacity: 0.85 }));
  
  const puddleRGeo = new THREE.ShapeGeometry(shape, 1);
  puddleRGeo.rotateX(-Math.PI / 2);
  const puddleR = new THREE.Mesh(puddleRGeo, waterSurfaceMaterial(V2(1.25, 1.25), { flow: V2(0, 0), opacity: 0.82, tint: '#8ED8D6', ripples: [V4(0, 0, 0.2, 1.0)], foams: [V4(0, 0, 0.4, 0.6)] }));
  puddleR.position.set(spillRX + 0.45, 0.012, 5.05);
  puddleR.scale.set(1.25, 1.25, 1.25);
  puddleR.renderOrder = 1;
  group.add(puddleR);
  group.add(emitter({ count: 60, origin: V3(spillRX + 0.1, 0.03, 4.36), spread: V3(0.18, 0.01, 0.1), vel: V3(0, 1.0, 0.2), velJitter: V3(0.3, 0.3, 0.3), cycles: 20, size: 0.05, seed: 99 }));
  
  deck.updateMatrixWorld(true);
  for (const [x, s, seed] of [[-0.95, 0.66, 21], [-0.55, 0.47, 22]] as const) {
    const base = deck.localToWorld(V3(x, L.waterDepth, -s * DECK_LEN));
    group.add(emitter({ count: 110, origin: base, spread: V3(0.01, 0.0, 0.01), vel: V3(0, 2.6, 0), velJitter: V3(0.05, 0.1, 0.05), gravity: V3(0, -6.5, 0), cycles: 30, size: 0.075, minY: base.y, opacity: 0.9, seed }));
    group.add(fall([base, base.clone().add(V3(0, 0.55, 0))], () => 0.09, { opacity: 0.7, speed: 0 }));
  }
  
  group.add(emitter({ count: 25, origin: V3(spillX, 1.2, 3.75), spread: V3(0.25, 0.02, 0.05), vel: V3(0, 0.3, 0.6), velJitter: V3(0.2, 0.2, 0.2), gravity: V3(0, -9, 0), cycles: 20, size: 0.045, minY: 0.02, seed: 30 }));
  return { group, update: (t) => updaters.forEach((u) => u(t)) };
}
