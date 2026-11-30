# Natural foam lips and curved sheets — `cascade.ts` (attached; image LEFT reference, RIGHT ours). Copy verbatim except:

1. Foam lips: replace each straight foam bar with a WAVY band built directly with `ribbon()` (imported from ../../geometry/ribbon.ts) using `side: new THREE.Vector3(0, 1, 0)` (so the band runs horizontally): points for k = 0..10: `x = x0 + (x1 - x0) * k / 10`, `y = yLip + 0.035 * Math.sin(k * 1.7) + 0.02 * Math.sin(k * 3.1)`, `z = 0.055`; width () => 0.1; material `waterfallMaterial({ length, width: 0.1, foamTop: 1.0, foamBottom: 1.0, opacity: 0.95 })`.
2. Step sheets: give each step a slight S-curve so its edges are not straight: use 5 path points with x offset `0.07 * Math.sin(s * Math.PI * 2)` and a width that widens by 15% toward the bottom.
Keep the two top streams, splashes and everything else.
