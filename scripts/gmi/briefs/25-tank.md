# Two one-line fixes (files attached) — return both files identical except these lines

1. `src/components/typewriter/body.ts`: `backPlate.rotation.y = -Math.PI / 2` makes the plane face -X
   (away from the camera); its ShaderMaterial is FrontSide, so it is invisible. Use
   `backPlate.rotation.y = Math.PI / 2` (normal +X, toward the window). Also set the cavity box colour to
   '#1d6f7c'.
2. `src/components/fish/koi.ts`: the tank holder lost its orientation again, so fish B lies flat (back up)
   in the narrow vertical tank and only its tail edge shows. Right after creating `holder`, add:
   `holder.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, -1, 0)));`
   (keep the position line). In update, the ellipse lives in the holder's local XZ plane:
   `fishB.group.position.set(0.75 * Math.cos(a), 0, 0.18 * Math.sin(a))` and heading
   `fishB.group.rotation.y = Math.atan2(-0.18 * Math.cos(a), -0.75 * Math.sin(a))`.
