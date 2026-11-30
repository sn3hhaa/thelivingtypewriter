# Fix — three regressions from your last answers (code only, no visual changes wanted)

Return the three complete files.

1. `src/components/typewriter/paper.ts` — **you removed the `GORGE` export**; the water module does
   `import { GORGE } from '../typewriter/paper.ts'` and iterates `GORGE.ledges` as
   `[x0, x1, yTop, depth]` tuples (typed `as const`) and reads `GORGE.topY`. Restore it, consistent with
   your canyon: three ledges stepping down the gorge, each ledge's depth reaching the front of the slabs
   beside it, `topY` = top of the gorge where the first fall starts. Keep the rest of your file.

2. `src/shaders/waterfall.frag` — **breaks the seamless 15 s loop**: `yCoord = vUv.y*uRep − phase*speed`
   with `speed` varying along y, and `noisePos.z = phase*0.2`, are not periodic in uTime with period
   uLoop, so the picture jumps at the loop point. Rules: every time-dependent term must be
   `TAU * (k * uTime * uCycles / uLoop)` with integer k, used only inside `sin/cos`, or the
   cylinder-sampling trick: `th = TAU * (vUv.y*uRep − uTime*uCycles/uLoop)` and sample
   `fbm(vec3(x, cos(th)*R, sin(th)*R))`. Acceleration along the fall can be faked by warping vUv.y
   *before* the phase (e.g. `yw = pow(vUv.y, 0.7)`), never by multiplying the phase. Keep your look
   (streaks, lip, foam, ragged edges).

3. `src/components/typewriter/carriage.ts` — remove the unused `RoundedBoxGeometry` import
   (`noUnusedLocals` fails). No other changes.
