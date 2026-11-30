# Better drawing — `src/materials/paperArt.ts` (your file attached)

Images: (1) reference close-up of the sheet, (2) our sheet: hills are flat brown rectangles with jagged
spikes and a flat turquoise band — it must look like the reference illustration.
Return the complete file (same export `paperArtTexture()` and the same u/v -> canvas mapping). Redraw:
1. Each hill: a SMOOTH silhouette — use `bezierCurveTo` / `quadraticCurveTo` for 3 soft rounded humps
   (no spikes), the hill's bottom at v 1.55, the inner edge stepping down in 3 rounded terraces toward the
   gorge (v 3.9, 3.0, 2.1).
2. Wood: base fill '#B0623A'; 70 strata drawn as SMOOTH curves that follow the hill's top shape
   (offset copies of the top curve moved down by i * 6 px with slight wobble), alternating '#C97F4E',
   '#8E4728', '#BE7044', width 2-5 px, clipped to the hill; a 3 px darker outline '#7A3B22' on the top
   edge; soft shading darker toward the gorge.
3. Gorge backdrop: vertical gradient '#9ADBD8' -> '#5CC7CC'; drawn white foam lines at each terrace step.
4. Pool at the bottom (v 1.2..1.65): rounded turquoise shape '#5CC7CC' with lighter ripple ellipses and a
   white foam edge, spanning u -1.6..1.6 (not the full width).
5. Paper margins stay off-white around the picture (like the reference).
Deterministic only (`rng`). No unused locals.
