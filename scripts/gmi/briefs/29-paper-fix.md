# Two fixes — return both files identical except these lines

1. `src/components/typewriter/paper.ts`:
   - Keep the original return shape `{ comp: Component; frame: THREE.Group }` and `return { comp: { group }, frame };`
     (world.ts reads `paper.frame`; renaming it broke the build).
   - Do NOT mutate the shared cached `paint('#FFFFFF')` material (other parts reuse cached materials).
     Use a dedicated `new THREE.MeshStandardMaterial({ map: paperArtTexture(), roughness: 0.9 })`, and
     remove the unused `paint` import.
2. `src/components/water/cascade.ts`: `depth` is declared but never read (line 36) — remove it from the
   destructuring.
