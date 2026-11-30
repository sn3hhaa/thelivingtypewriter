# Task 1.2 — `src/components/typewriter/keyboard.ts`

Images: (1) reference, (2) current render of the `structure` stage made from the attached files.

Return exactly one complete file: `src/components/typewriter/keyboard.ts`.

## MUST KEEP
- [ ] the deck frame (`createDeckFrame`) with keys counter-rotated so stems stand vertical
- [ ] lathe-profiled caps (C.key) with lighter top discs (C.keyTop) on dark stems (C.keyStem)
- [ ] front row of hollow ring keys (lathe profile, not a torus)
- [ ] cream space bar on two short stems at the front
- [ ] a few keys nodding gently (deterministic, `osc` with integer cycles, `rng` at build time)
- [ ] the exported `KEY_POSITIONS: { x: number; s: number }[]` (x = world x, s = slope fraction 0..1),
      matching the keys actually built (other modules use it to keep fish away from stems)

## CHANGE (match the reference more closely)
1. Chunkier checker-like caps: radius ≈0.3, height ≈0.2, a soft rounded top edge, a slightly darker
   lower rim band, top disc inset ≈0.04. Caps sit ≈0.2 above the water surface
   (water surface = deck + `L.waterDepth`).
2. Rows: 4 staggered rows as now, plus one larger ring key at the front-right corner as in the reference.
3. Space bar: thicker, rounded, sitting on the front lip (top of lip ≈ y 1.56 at z ≈ 3.45).
4. Keep geometry shared between keys (create each geometry once).

Constraints: TypeScript strict, `.ts` imports, no unused locals/params. Complete file only.
