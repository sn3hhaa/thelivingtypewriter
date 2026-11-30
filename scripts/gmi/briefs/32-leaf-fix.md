# Shader compile error — `src/materials/standard.ts` (attached)

The browser reports "Fragment shader is not compiled" for the leaf material: `vUv` is only declared by
three.js when the material has a map (USE_UV). Pass the uv yourself. Return the file identical except in
`leafMaterial`'s onBeforeCompile:
- vertex: `.replace('#include <common>', '#include <common>\nvarying vec2 vLeafUv;')` and
  `.replace('#include <begin_vertex>', '#include <begin_vertex>\nvLeafUv = uv;')`;
- fragment: declare `varying vec2 vLeafUv;` next to the uniforms and use `vLeafUv` instead of `vUv`
  everywhere.
