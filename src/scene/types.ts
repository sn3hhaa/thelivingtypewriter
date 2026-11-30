// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-15-08-442Z-38-lights.md
import * as THREE from 'three';

export interface Component {
  group: THREE.Group;
  update?: (t: number) => void;
}

export type Stage = 'geometry' | 'structure' | 'water' | 'full';
