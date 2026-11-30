// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-08-42-215Z-32-leaf-fix.md
import * as THREE from 'three';
import { C } from './palette.ts';

const cache = new Map<string, THREE.MeshStandardMaterial>();

/** Soft, matte "painted miniature" material. Cached per colour/options. */
export function paint(color: string, o: { rough?: number; side?: THREE.Side; opacity?: number } = {}): THREE.MeshStandardMaterial {
  const key = `${color}|${o.rough ?? 0.78}|${o.side ?? 0}|${o.opacity ?? 1}`;
  let m = cache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color,
      roughness: o.rough ?? 0.78,
      metalness: 0,
      side: o.side ?? THREE.FrontSide,
      transparent: (o.opacity ?? 1) < 1,
      opacity: o.opacity ?? 1,
    });
    cache.set(key, m);
  }
  return m;
}

/**
 * Leaf material: uses UV coordinates to procedurally generate a midrib
 * and pinnate lateral veins, simulating philodendron foliage.
 */
export function leafMaterial(base: string = C.leafDark, vein: string = C.leafVein, veinAmount = 0.55): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ color: base, roughness: 0.62, side: THREE.DoubleSide });
  const veinColor = new THREE.Color(vein);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uVein = { value: veinColor };
    sh.uniforms.uVeinAmt = { value: veinAmount };
    
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vLeafUv;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLeafUv = uv;');

    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uVein;\nuniform float uVeinAmt;\nvarying vec2 vLeafUv;')
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float mid = 1.0 - smoothstep(0.006, 0.014, abs(vLeafUv.x - 0.5));
        if (vLeafUv.y < 0.02 || vLeafUv.y > 0.95) mid = 0.0;
        
        float latBase = vLeafUv.y - 0.9 * abs(vLeafUv.x - 0.5);
        float l = abs(fract(latBase * 7.0) - 0.5);
        float lat = 1.0 - smoothstep(0.03, 0.06, l);
        
        // Fade laterals near edge and base
        float fade = smoothstep(0.1, 0.3, vLeafUv.y) * (1.0 - smoothstep(0.8, 0.95, vLeafUv.y));
        float veinMask = max(mid, 0.75 * lat * fade);
        
        diffuseColor.rgb = mix(diffuseColor.rgb, uVein, veinMask * uVeinAmt);
        diffuseColor.rgb *= mix(1.1, 0.85, smoothstep(0.4, 1.0, vLeafUv.y));`,
      );
  };
  m.customProgramCacheKey = () => `leaf-${base}-${vein}-${veinAmount}`;
  return m;
}
