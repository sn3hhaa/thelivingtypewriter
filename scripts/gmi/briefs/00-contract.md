# Project contract — "The Living Typewriter"

You are building, in code only, a cinematic isometric 3D recreation of the attached reference illustration
(a yellow-green vintage typewriter turned into a living miniature water garden). The final deliverable is an
MP4 rendered frame-by-frame from this Three.js scene. No Blender, no external models, no image textures
other than ones you draw procedurally (canvas or shader).

## The reference (first attached image), element by element
- **Body**: vintage yellow (#ECD84B) upper body, olive-yellow (#C9C63E) base slab, cream (#F5E9A2) highlights.
  Rounded, soft, chunky toy-like forms. Sloping keyboard deck at the front.
- **Keyboard**: ~37 individual round keys in 4 staggered rows; red-brown caps (#B3402F) with lighter tops
  (#C65039) on thin dark stems; the front row are hollow ring keys. A long cream space bar across the front.
  The whole deck is flooded: turquoise water with a visible pebble floor, keys standing out of it.
  The left side of the keyboard tray is open/transparent so the water is visible right to the edge, and it
  spills out of the lower-left corner down to a puddle on the floor with a little splash.
- **Upper housing**: yellow block behind the keys with a recessed pool (dark interior, turquoise water,
  3 lily pads) where the main waterfall lands with white foam. Two red-brown ribbon spools with cream tops
  (left one behind-left of the pool, right one on the right front of the housing).
- **Carriage**: light grey platen roller across the back, gold fluted knobs at both ends, thin silver bail
  rods in front of the roller, olive frame pieces at the right end.
- **Paper**: white sheet standing in the roller. On it, organic rounded wooden cliffs (layered brown wood
  grain, #A85C37 / #C47C4C / #7B3D23) left and right, with a waterfall cascading in 3–4 steps down the gorge
  between them, then flowing down the sheet, over the roller and falling into the pool.
- **Life**: two koi (white with orange-red and a few black patches): one swimming in the keyboard water at
  the back-left, one visible through a window in the right side panel. Big dark-green heart-shaped
  philodendron leaves with pale veins right of the paper. Hanging pothos-style vines with small round leaves
  draped down the left side and the right side, and small sprigs on the roller. A small white bird (duck/gull
  shape, orange beak) perched on a green twig sticking out left of the left knob. A dark green rectangular
  planter at the lower right with small leaves and tiny orange / red / yellow flowers.
- **Look**: soft illustrated colours, rounded shapes, soft shadows, miniature diorama. **Background must be
  pure white** (art-direction override — not the beige of the reference). Do not render the artist signature.

## Hard technical constraints
1. **Determinism + seamless loop.** Loop length `LOOP = 15` s (see `src/animation/loop.ts`). Every animated
   value must be a pure function of `t ∈ [0, LOOP)` with periods that divide LOOP (use `osc`, `saw`,
   integer cycle counts). No `Math.random()` at runtime (use `rng(seed)` at build time), no accumulated state
   between frames, no `performance.now()`. Frame `t` must render identically whenever it is requested.
2. **Fixed orthographic isometric camera** (`src/camera/isometric.ts`). The entire scene incl. paper top,
   bird, puddle and planter must be in frame at 16:9 with comfortable margins.
3. Three.js r187, TypeScript 7 strict (`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`,
   `erasableSyntaxOnly` — so no enums, no parameter properties, use `import type` for types).
   Imports use explicit `.ts` extensions. Addons import from `three/addons/...`. GLSL files are imported with
   `?raw`. Shader materials must end with `#include <colorspace_fragment>`.
4. Every component exports a factory returning `Component` (`{ group, update?(t) }`, `src/scene/types.ts`).
   `src/scene/world.ts` assembles them and supports `stage` = geometry | structure | water | full.
5. Only lit materials (MeshStandardMaterial) cast/receive shadows; water is unlit ShaderMaterial,
   transparent, `depthWrite: false`, with sensible `renderOrder`.
6. Particles are stateless (closed-form position from seed and time).
7. Performance target: offline render, but keep it sane (< ~400k triangles, a few hundred particles per emitter).

## World coordinates
+X = typewriter's right, +Y up, +Z = its front (space-bar side). Units ≈ the typewriter is ~10.6 wide.
`src/scene/layout.ts` is the single source of truth for placement; extend it rather than hard-coding.

## Completeness (previous answers failed these)
- **Never omit code "for brevity"**, never leave placeholder comments or TODOs: every geometry needs its
  index buffer / faces, every listed feature must be implemented. Long answers are fine.
- **Loop check**: every `osc`/`saw` call uses an INTEGER cycle count; never `Math.sin(t * k)` on raw time;
  anything depending on `t` must return to the same value at t = 15.
- No unused imports or locals (the build runs `tsc` with `noUnusedLocals`).

## Output format
For every file you create or change, output a line `=== FILE: <relative path> ===` followed by ONE fenced
code block with the complete file contents. Then, after all files, a short "Notes" section (≤ 15 lines):
what you changed and anything the integrator must know. Do not output files you did not change.
