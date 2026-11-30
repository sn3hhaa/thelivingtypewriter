// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T15-16-47-590Z-06-bird.md
import * as THREE from 'three';
import type { Component } from '../../scene/types.ts';
import { createBird } from './bird.ts';
import { createPlanter } from './planter.ts';
// Imports assumed to be available as per instructions
import { createKoiPair } from '../fish/koi.ts';
import { createPhilodendron, createVines } from '../plants/plants.ts';

export function createLife(): Component {
  const group = new THREE.Group();
  const components: Component[] = [
    createKoiPair(),
    createPhilodendron(),
    createVines(),
    createBird(),
    createPlanter()
  ];
  
  components.forEach(c => group.add(c.group));
  
  return {
    group,
    update: (t: number) => {
      components.forEach(c => c.update?.(t));
    }
  };
}
