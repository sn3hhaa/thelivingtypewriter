# Retry — `water/index.ts` main fall + `cascade.ts` splashes (both attached)

Your previous answer cut index.ts from 124 lines to 52 and was rejected. The attached index.ts is the current file: COPY IT VERBATIM (all ~124 lines: helpers, pool, keyboard stream, the three spill sheets, foams, jets, lower-left spill, puddle, emitters) and change ONLY the `mainPts` array and the main fall width:
```
const mainPts = [
  toWorld(0.0, 1.45, 0.05), toWorld(0.0, 0.9, 0.06), toWorld(0.0, 0.3, 0.07),
  V3(L.paper.x, Rr.y + Rr.r + 0.06, Rr.z + 0.05), V3(L.paper.x, Rr.y + Rr.r - 0.06, Rr.z + 0.45),
  V3(L.paper.x, Rr.y + 0.05, Rr.z + 0.95), V3(L.paper.x, R.water + 0.45, land.z - 0.12), V3(L.paper.x, R.water - 0.02, land.z),
];
width: (s) => 2.0 - 0.7 * Math.min(1, s * 1.4)
```
(remove the now-unused `l3`/`pz` locals if nothing else uses them).
For cascade.ts: copy it verbatim but restore small splash emitters (35 particles, size 0.045, origin z 0.08) at each foam lip (v 3.9, 3.0, 2.1), using the imported `emitter`.
Return both complete files.
