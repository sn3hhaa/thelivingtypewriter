// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T15-13-17-678Z-04-waterfall.md
import * as THREE from 'three';
import { C } from './palette.ts';
import { globalUniforms, LOOP } from '../animation/loop.ts';
import common from '../shaders/common.glsl?raw';
import waterVert from '../shaders/water.vert?raw';
import floorFrag from '../shaders/waterFloor.frag?raw';
import surfaceFrag from '../shaders/waterSurface.frag?raw';
import fallFrag from '../shaders/waterfall.frag?raw';
import particlesVert from '../shaders/particles.vert?raw';
import particlesFrag from '../shaders/particles.frag?raw';

const col = (hex: string) => new THREE.Color(hex);
const shared = () => ({ uTime: globalUniforms.uTime, uLoop: globalUniforms.uLoop });

export function waterFloorMaterial(size: THREE.Vector2, o: { pebbleScale?: number; caustic?: number; deep?: string; mid?: string; light?: string } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...shared(),
      uSize: { value: size },
      uDeep: { value: col(o.deep ?? C.waterDeep) },
      uMid: { value: col(o.mid ?? C.waterMid) },
      uLight: { value: col(o.light ?? C.waterLight) },
      uPebbleScale: { value: o.pebbleScale ?? 2.4 },
      uCaustic: { value: o.caustic ?? 0.55 },
      uCausticCycles: { value: 4 },
    },
    vertexShader: waterVert,
    fragmentShader: common + floorFrag,
  });
}

export interface SurfaceOptions {
  flow?: THREE.Vector2;
  opacity?: number;
  tint?: string;
  streak?: number;
  glint?: number;
  ripples?: THREE.Vector4[];
  foams?: THREE.Vector4[];
  edgeFoam?: number;
  flowCycles?: number;
}

export function waterSurfaceMaterial(size: THREE.Vector2, o: SurfaceOptions = {}) {
  const pad = (a: THREE.Vector4[] = []) => [...a, ...Array.from({ length: 4 - a.length }, () => new THREE.Vector4())].slice(0, 4);
  return new THREE.ShaderMaterial({
    uniforms: {
      ...shared(),
      uSize: { value: size },
      uFlow: { value: o.flow ?? new THREE.Vector2(0, 0.25) },
      uOpacity: { value: o.opacity ?? 0.45 },
      uFlowCycles: { value: o.flowCycles ?? 10 },
      uStreak: { value: o.streak ?? 1 },
      uGlint: { value: o.glint ?? 0.8 },
      uRippleCycles: { value: 22 },
      uTint: { value: col(o.tint ?? C.waterMid) },
      uLight: { value: col(C.waterLight) },
      uFoam: { value: col(C.waterFoam) },
      uRipples: { value: pad(o.ripples) },
      uRippleCount: { value: o.ripples?.length ?? 0 },
      uFoams: { value: pad(o.foams) },
      uFoamCount: { value: o.foams?.length ?? 0 },
      uEdgeFoam: { value: o.edgeFoam ?? 0 },
    },
    vertexShader: waterVert,
    fragmentShader: common + surfaceFrag,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

export interface FallOptions {
  length: number;
  width: number;
  speed?: number;
  patternLength?: number;
  opacity?: number;
  foamTop?: number;
  foamBottom?: number;
}

export function waterfallMaterial(o: FallOptions) {
  const patternLength = o.patternLength ?? 1.2;
  const rep = Math.max(1, Math.round(o.length / patternLength));
  const period = o.length / rep;
  const cycles = Math.max(1, Math.round(((o.speed ?? 1.5) * LOOP) / period));
  return new THREE.ShaderMaterial({
    uniforms: {
      ...shared(),
      uCycles: { value: cycles },
      uRep: { value: rep },
      uWidth: { value: o.width },
      uOpacity: { value: o.opacity ?? 0.9 },
      uFoamTop: { value: o.foamTop ?? 0.15 },
      uFoamBottom: { value: o.foamBottom ?? 0.2 },
      uDeep: { value: col(C.waterDeep) },
      uMid: { value: col(C.waterMid) },
      uLight: { value: col(C.waterLight) },
      uFoam: { value: col(C.waterFoam) },
    },
    vertexShader: waterVert,
    fragmentShader: common + fallFrag,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

export interface EmitterOptions {
  count: number;
  origin: THREE.Vector3;
  spread: THREE.Vector3;
  vel: THREE.Vector3;
  velJitter: THREE.Vector3;
  gravity?: THREE.Vector3;
  cycles: number;
  size: number;
  color?: string;
  opacity?: number;
  minY?: number;
  wobble?: number;
  ring?: boolean;
  seed?: number;
}

export function emitter(o: EmitterOptions): THREE.Points {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(o.count * 3), 3));
  const seeds = new Float32Array(o.count * 4);
  let s = (o.seed ?? 1) * 9301 + 49297;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < seeds.length; i++) seeds[i] = r();
  g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 4));
  const m = new THREE.ShaderMaterial({
    uniforms: {
      ...shared(),
      uPixelScale: globalUniforms.uPixelScale,
      uCycles: { value: o.cycles },
      uOrigin: { value: o.origin },
      uSpread: { value: o.spread },
      uVel: { value: o.vel },
      uVelJitter: { value: o.velJitter },
      uGravity: { value: o.gravity ?? new THREE.Vector3(0, -9, 0) },
      uSize: { value: o.size },
      uMinY: { value: o.minY ?? -1e4 },
      uWobble: { value: o.wobble ?? 0 },
      uColor: { value: col(o.color ?? C.waterFoam) },
      uOpacity: { value: o.opacity ?? 0.9 },
      uRing: { value: o.ring ? 1 : 0 },
    },
    vertexShader: particlesVert,
    fragmentShader: particlesFrag,
    transparent: true,
    depthWrite: false,
  });
  const pts = new THREE.Points(g, m);
  pts.frustumCulled = false;
  pts.renderOrder = 5;
  return pts;
}
