# Paper drawing — match the reference (image: LEFT reference sheet, RIGHT ours) — `paperArt.ts` attached

Ours: jagged spiky hill tops, flat straight stripes, a flat turquoise band. Reference: two SOFT rounded
hills of layered wood/rock in warm orange-browns, many curved strata following the hill shape, a wide
turquoise cascade stepping down the middle with white foam steps, a pool at the bottom.
Return the complete file (same export, same u/v -> canvas mapping):
1. Hill silhouette with `bezierCurveTo`: LEFT hill top passes through (u,v) (-2.45,4.55) (-1.9,4.95)
   (-1.35,4.7) (-0.95,4.85) (-0.55,4.5), then the inner edge steps down: (-0.5,3.95) (-0.75,3.9)
   (-0.75,3.05) (-1.0,3.0) (-1.0,2.15) (-1.15,2.1) down to v 1.55; RIGHT hill mirrored with tops
   (0.55,4.45) (0.95,4.8) (1.4,4.6) (1.95,4.9) (2.45,4.6). Smooth curves only — NO zig-zag lines.
2. Fill each hill '#B4653B'; draw 55 strata as smooth curves: for i in 0..54, the top curve shifted down
   by i*0.055 v-units with a small sine wobble, stroke width 2-4 px, colours cycling '#C98250',
   '#8F4A2A', '#D49364', '#A0552F'; clip to the hill; then a soft shadow gradient darker toward the
   gorge; outline the top edge with 3 px '#7A3B22'.
3. Gorge (between the inner edges): vertical gradient '#A8E3DF' -> '#55C2C8'; at v 3.9, 3.0, 2.1 draw
   wavy white foam lines 6 px thick spanning the gorge width.
4. Pool: rounded rectangle u -1.6..1.6, v 1.2..1.65, '#5CC7CC', lighter ripple ellipses, white wavy edge.
5. Background off-white '#FBF8F1' everywhere else (no tan tint), faint paper grain.
Deterministic (`rng`). No unused locals.
