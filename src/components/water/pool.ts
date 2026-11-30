// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-10-11-869Z-33-pool.md
// Written by gemini-4-carbon via GMI Cloud
import * as THREE from 'three';
import { L } from '../../scene/layout.ts';
import { C } from '../../materials/palette.ts';
import { waterFloorMaterial, waterSurfaceMaterial, emitter } from '../../materials/water.ts';
import { osc } from '../../animation/loop.ts';
import type { Component } from '../../scene/types.ts';

const V2 = (x: number, y: number) => new THREE.Vector2(x, y);
const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const V4 = (x: number, y: number, z: number, w: number) => new THREE.Vector4(x, y, z, w);

function createLilyTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128; canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  
  // Fill lily pad body
  ctx.fillStyle = C.lily;
  ctx.beginPath();
  // V-notch circle
  ctx.moveTo(64, 64);
  ctx.arc(64, 64, 60, 0.5, 2 * Math.PI - 0.5);
  ctx.fill();
  
  // Rim
  ctx.strokeStyle = C.lilyRim;
  ctx.lineWidth = 4;
  ctx.stroke();
  
  // Veins
  ctx.strokeStyle = '#55743A';
  ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(64 + Math.cos(a) * 8, 64 + Math.sin(a) * 8);
    ctx.lineTo(64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPool(): Component {
  const group = new THREE.Group();
  const updaters: ((t: number) => void)[] = [];
  const R = L.recess;
  const poolW = R.x1 - R.x0, poolD = R.z1 - R.z0;
  const poolCx = (R.x0 + R.x1) / 2, poolCz = (R.z1 + R.z0) / 2;
  const land = L.landing;
  const landUV = V2(land.x - R.x0, land.z - R.z0);
  const lilyTex = createLilyTexture();

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(poolW, poolD).rotateX(-Math.PI / 2),
    waterFloorMaterial(V2(poolW, poolD), { deep: '#13707F', mid: '#2FA3B2', light: '#7FD3D0' })
  );
  floor.position.set(poolCx, L.housing.yRecess + 0.11, poolCz);
  group.add(floor);

  const surface = new THREE.Mesh(
    new THREE.PlaneGeometry(poolW, poolD).rotateX(-Math.PI / 2),
    waterSurfaceMaterial(V2(poolW, poolD), {
      tint: '#4FBFC6',
      opacity: 0.55,
      ripples: [V4(landUV.x, landUV.y, 0.26, 1.0), V4(landUV.x, landUV.y, 0.4, 0.0)],
      foams: [V4(landUV.x, landUV.y, 1.2, 1.0)],
    })
  );
  surface.position.set(poolCx, R.water, poolCz);
  group.add(surface);

  const pads = [
    { x: R.x0 + 0.8, z: R.z1 - 0.7, r: 0.6 },
    { x: R.x0 + 1.8, z: R.z1 - 1.3, r: 0.5 },
    { x: R.x0 + 1.2, z: R.z0 + 0.6, r: 0.3 },
  ];

  pads.forEach((p, i) => {
    const disk = new THREE.Mesh(
      new THREE.CircleGeometry(p.r, 32),
      new THREE.MeshStandardMaterial({ map: lilyTex, roughness: 0.6, side: THREE.DoubleSide, transparent: true })
    );
    disk.rotation.x = -Math.PI / 2;
    disk.position.set(p.x, R.water + 0.005, p.z);
    group.add(disk);
    updaters.push((t) => {
      disk.rotation.z = 0.05 * osc(t, 1, i * 0.3);
      disk.position.y = R.water + 0.005 + 0.01 * osc(t, 2, i * 0.1);
    });
  });

  group.add(
    emitter({ count: 220, origin: land, spread: V3(0.2, 0, 0.2), vel: V3(0, 1.9, 0), velJitter: V3(1.0, 0.7, 0.6), gravity: V3(0, -6, 0), cycles: 15, size: 0.08, minY: R.water, seed: 1 }),
    emitter({ count: 70, origin: land, spread: V3(0.4, 0, 0.4), vel: V3(0, 0.1, 0), velJitter: V3(0.1, 0, 0.1), gravity: V3(0, 0, 0), cycles: 5, size: 0.38, opacity: 0.35, seed: 2 })
  );

  return { group, update: (t) => updaters.forEach(u => u(t)) };
}
