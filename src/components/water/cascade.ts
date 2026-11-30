// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-57-59-289Z-57-cascade.md
import * as THREE from 'three';
import { ribbon } from '../../geometry/ribbon.ts';
import { waterfallMaterial, waterSurfaceMaterial, emitter } from '../../materials/water.ts';
import { GORGE } from '../typewriter/paper.ts';
import type { Component } from '../../scene/types.ts';

const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const V2 = (x: number, y: number) => new THREE.Vector2(x, y);

function fall(points: THREE.Vector3[], width: number | ((s: number) => number), o: { speed?: number; opacity?: number; foamTop?: number; foamBottom?: number; order?: number; bulge?: number } = {}) {
  const wFunc = typeof width === 'number' ? () => width : width;
  const { geometry, length } = ribbon(points, { width: wFunc, segments: 40, across: 12, bulge: o.bulge ?? 0 });
  const m = new THREE.Mesh(geometry, waterfallMaterial({ 
    length, 
    width: typeof width === 'number' ? width : 0.5, 
    speed: o.speed ?? 1.2, 
    opacity: o.opacity ?? 0.85, 
    foamTop: o.foamTop ?? 0.06, 
    foamBottom: o.foamBottom ?? 0.1 
  }));
  m.renderOrder = o.order ?? 3;
  return m;
}

export function createCascade(paperFrame: THREE.Group): Component {
  const group = new THREE.Group();
  const z = 0.04;
  const ledgeWidths = [1.25, 1.75, 2.2];

  // 1. Two top streams
  const topStreamsX = [-0.33, 0.33];
  topStreamsX.forEach(x => {
    group.add(fall([V3(x, 4.6, z), V3(x, 3.9, z)], 0.22, { speed: 1.8, foamTop: 0.06 }));
  });

  // 2. Cascade down ledges
  GORGE.ledges.forEach((l, i) => {
    const yTop = l[2];
    const width = ledgeWidths[i];
    
    const foamPts = Array.from({ length: 11 }, (_, k) => 
      V3(-width / 2 + width * k / 10, yTop + 0.035 * Math.sin(k * 1.7) + 0.02 * Math.sin(k * 3.1), z + 0.055)
    );
    group.add(fall(foamPts, 0.1, { foamTop: 1.0, foamBottom: 1.0, opacity: 0.95, order: 4 }));

    const nextY = i < GORGE.ledges.length - 1 ? GORGE.ledges[i + 1][2] : 1.6;
    const cascadePts = Array.from({ length: 5 }, (_, k) => {
        const s = k / 4;
        return V3(0.07 * Math.sin(s * Math.PI * 2), yTop - (yTop - nextY) * s, z);
    });
    const cascade = fall(cascadePts, (s: number) => width * (1 + 0.15 * s), { speed: 1.2 });
    group.add(cascade);

    group.add(emitter({ 
      count: 35, 
      origin: V3(0, yTop, z + 0.08), 
      spread: V3(width * 0.3, 0, 0), 
      vel: V3(0, 0.3, 0.2), 
      velJitter: V3(0.2, 0.1, 0.1), 
      cycles: 15, 
      size: 0.045, 
      seed: 50 + i 
    }));
  });

  const poolGeo = new THREE.PlaneGeometry(2.2, 0.4);
  const pool = new THREE.Mesh(poolGeo, waterSurfaceMaterial(V2(2.2, 0.4), { flow: V2(0, -0.15), opacity: 0.7, edgeFoam: 0.5 }));
  pool.position.set(0, 1.6, z + 0.005);
  group.add(pool);

  paperFrame.add(group);
  return { group };
}
