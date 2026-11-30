# Philodendron leaf orientation — `philodendron.ts` (attached; image: ours — both leaves lie horizontally pointing sideways)

Orient each leaf with an explicit basis (heartLeaf: tip = local +Y, face = local +Z):
```
const CAM = new THREE.Vector3(0.5, 0.5, 0.87).normalize();
function orient(tip: THREE.Vector3): THREE.Quaternion {
  const Y = tip.clone().normalize();
  const Z = CAM.clone().sub(Y.clone().multiplyScalar(CAM.dot(Y))).normalize(); // face toward camera, orthogonal to tip
  const X = new THREE.Vector3().crossVectors(Y, Z);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
}
```
Upper leaf: tip (-0.3, 1, -0.15) (mostly UP, leaning left), length 1.7, petiole (3.55, 5.6, -3.85). Lower leaf: tip (0.7, 0.45, 0.25) (up-right), length 1.5, petiole (3.8, 4.75, -3.5). Apply `leaf.quaternion.copy(orient(tip))` and keep the sway as a small extra rotation about the leaf Y axis. Remove unused locals (`C`, `i`). Return the complete file.
