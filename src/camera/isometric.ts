// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-01-14-830Z-28-glass-camera.md
import * as THREE from 'three';

export interface IsoCameraOptions {
  azimuth: number;
  elevation: number;
  viewHeight: number;
  target: THREE.Vector3;
}

export const DEFAULT_ISO: IsoCameraOptions = {
  azimuth: 30,
  elevation: 30,
  viewHeight: 14.7,
  target: new THREE.Vector3(-1.45, 3.18, -1.28),
};

export function createIsoCamera(aspect: number, o: IsoCameraOptions = DEFAULT_ISO): THREE.OrthographicCamera {
  const h = o.viewHeight / 2;
  const w = h * aspect;
  const cam = new THREE.OrthographicCamera(-w, w, h, -h, 0.1, 200);
  const az = THREE.MathUtils.degToRad(o.azimuth);
  const el = THREE.MathUtils.degToRad(o.elevation);
  const dist = 70;
  cam.position.set(
    o.target.x + dist * Math.cos(el) * Math.sin(az),
    o.target.y + dist * Math.sin(el),
    o.target.z + dist * Math.cos(el) * Math.cos(az),
  );
  cam.lookAt(o.target);
  cam.updateProjectionMatrix();
  return cam;
}
