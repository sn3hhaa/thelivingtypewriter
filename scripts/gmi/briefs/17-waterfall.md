# Improve — `src/shaders/waterfall.frag` (your file attached; keep the interface and the loop rule)

Images: (1) reference cascade close-up, (2) current render: our falling water shows a blocky checker
pattern of soft blue cells. In the reference falling water is a turquoise sheet with many thin, crisp,
long WHITE streak lines running down it (illustration style), lighter edges, a white lip at the top and a
white foam band at the bottom.

Rewrite `main()`:
- Streaks: sample noise with a very high ACROSS frequency and very low ALONG frequency
  (cylinder trick: th = TAU*(yw*uRep - uTime*uCycles/uLoop); n = fbm(vec3(x*14.0, cos(th)*0.18, sin(th)*0.18))),
  then `streak = smoothstep(0.62, 0.72, n)` for crisp thin lines; add a second layer at x*31 for finer
  lines with lower weight. White streaks: mix(col, uFoam, streak*0.85).
- Base: uMid in the centre, uDeep toward 30% from the edges, uLight at the edges (cylindrical shading
  across x).
- Keep: top lip foam (uFoamTop), bottom foam (uFoamBottom), ragged alpha edges, `yw = pow(vUv.y, 0.7)`
  acceleration, and `#include <colorspace_fragment>`. No blocky value-noise cells visible (avoid low
  frequencies of vnoise without fbm).
Time only through `th` (integer uCycles) — the 15 s loop must stay seamless.
Return the complete file.
