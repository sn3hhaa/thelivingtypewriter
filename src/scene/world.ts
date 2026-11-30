import * as THREE from 'three';
import { LOOP, globalUniforms } from '../animation/loop.ts';
import { createIsoCamera } from '../camera/isometric.ts';
import { addLights } from '../lighting/lights.ts';
import { C } from '../materials/palette.ts';
import { createBody } from '../components/typewriter/body.ts';
import { createKeyboard } from '../components/typewriter/keyboard.ts';
import { createCarriage } from '../components/typewriter/carriage.ts';
import { createPaper } from '../components/typewriter/paper.ts';
import { createWater } from '../components/water/index.ts';
import { createLife } from '../components/environment/index.ts';
import type { Component, Stage } from './types.ts';

export interface WorldOptions {
  width: number;
  height: number;
  pixelRatio: number;
  stage: Stage;
  preserve: boolean;
}

export function createWorld(o: WorldOptions) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    preserveDrawingBuffer: o.preserve,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(o.pixelRatio);
  renderer.setSize(o.width, o.height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(C.background);
  const camera = createIsoCamera(o.width / o.height);
  addLights(scene);

  const comps: Component[] = [];
  const add = (c: Component) => {
    scene.add(c.group);
    comps.push(c);
  };

  add(createBody());
  add(createKeyboard());
  if (o.stage !== 'geometry') {
    add(createCarriage());
    const paper = createPaper();
    add(paper.comp);
    if (o.stage === 'water' || o.stage === 'full') add(createWater(paper.frame));
    if (o.stage === 'full') add(createLife());
  }

  scene.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (!m.isMesh) return;
    const mat = m.material as THREE.Material;
    const lit = mat instanceof THREE.MeshStandardMaterial;
    m.castShadow = lit && !obj.userData.noCast && !mat.transparent;
    m.receiveShadow = lit;
  });

  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  globalUniforms.uPixelScale.value = size.y / ((camera.top - camera.bottom) / camera.zoom);

  function render(time: number) {
    const t = ((time % LOOP) + LOOP) % LOOP;
    globalUniforms.uTime.value = t;
    for (const c of comps) c.update?.(t);
    renderer.render(scene, camera);
  }

  return { canvas: renderer.domElement, render, renderer, scene, camera };
}
