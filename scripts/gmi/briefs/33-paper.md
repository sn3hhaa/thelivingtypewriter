# Paper drawing, round 2 — `paperArt.ts` (attached; image LEFT reference sheet, RIGHT ours)

Better than before, but: (a) the strata lines are invisible — the hills read as flat brown arcs; (b) each hill is one semicircle; the reference hills are WIDE masses filling the sheet top edge to edge with 3 soft humps each and terraces stepping into the gorge; (c) the gorge/cascade backdrop is too narrow.
Return the complete file:
1. Hills span u -2.5..-0.6 (left) and 0.6..2.5 (right), touching the sheet edges, top humps between v 4.4 and 4.95 drawn with bezierCurveTo through at least 6 points each, inner edges stepping down at v 3.9 / 3.0 / 2.1 (rounded steps), bottom at v 1.6.
2. Strata MUST be clearly visible: after filling the hill with #B4653B, set the clip to the hill and stroke 45 curves, each the top curve translated down by k*18 px (k = 1..45) with lineWidth 5 and alternating colours #8F4A2A (dark) and #D49364 (light) at globalAlpha 0.9 — dark/light bands like wood grain, as in the reference.
3. Gorge backdrop u -0.6..0.6 at the top widening to -1.2..1.2 at v 1.6: gradient #A8E3DF -> #55C2C8; white wavy foam lines 8 px at v 3.9, 3.0, 2.1.
4. Pool u -1.7..1.7, v 1.15..1.65, rounded, #5CC7CC with ripple ellipses and a white wavy rim.
Keep the off-white paper background and the mapping. Deterministic only.
