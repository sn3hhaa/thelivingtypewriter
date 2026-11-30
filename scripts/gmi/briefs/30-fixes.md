# Three small fixes — return each file identical except the listed lines

Image: current render (bird is a tiny ball; no koi visible behind the glass).

1. `src/components/typewriter/body.ts`: the opaque pebble plate is at `L.wallR.x1 - 0.03`, IN FRONT of the
   tank koi (at x1 - 0.14), hiding it. Move it to the back of the tank: `pebbleBack.position.set(L.wallR.x1 - 0.25, 1.75, 1.75)`.
2. `src/components/environment/bird.ts`: the bird renders ~0.35 tall. After building the bird group
   (before adding it to the scene), measure it and scale it so it is 1.35 tall with its feet on the pad:
   ```ts
   const box = new THREE.Box3().setFromObject(bird);
   const s = 1.35 / (box.max.y - box.min.y);
   bird.scale.multiplyScalar(s);
   // then set bird.position.y so its lowest point sits on the pad top (pad y + 0.02)
   ```
   Make sure the motion code multiplies (not overwrites) this base scale.
