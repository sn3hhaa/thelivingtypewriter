# Restore vine motion + sprigs + 2 right strands — `vines.ts` (attached)

Keep the attached file (leaf shape, colours, left/right strand paths, spacing) and ADD:
1. MOTION (it was lost in an earlier edit — the vines are now frozen). Store for every leaf: its strand anchor (first control point), base position, base quaternion, scale and a phase from rng. Return `update(t)` that, for every leaf, rotates (base position - anchor) about the X axis by `0.05 * u * osc(t, 1, strandPhase)` (u = fraction along the strand) and multiplies the quaternion by a flutter rotation about the leaf Z axis of `0.1 * osc(t, 3, leafPhase)`, then `setMatrixAt`; set `instanceMatrix.needsUpdate = true`. Import `osc` from loop.ts. Integer cycles only. Stems may stay static.
2. Roller sprigs (short strands lying on the roller top): (-3.6,4.7,-3.35)->(-3.0,4.72,-3.2)->(-2.4,4.7,-3.3)->(-1.8,4.66,-3.3) and (-4.4,4.66,-3.3)->(-4.6,4.5,-3.0)->(-4.7,3.9,-2.6).
3. Two extra RIGHT strands from the right knob: (5.3,4.2,-3.3)->(5.6,3.6,-2.9)->(5.75,2.4,-2.2)->(5.7,1.2,-1.8) and (5.25,4.3,-3.0)->(5.55,3.7,-2.4)->(5.7,2.6,-1.4)->(5.65,1.5,-1.0).
Return the complete file.
