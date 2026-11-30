# Paper drawing, round 3 — `paperArt.ts` (attached; image LEFT reference sheet, RIGHT ours)

Ours now has a TAN background and fan-shaped rays instead of horizontal wood strata. Follow this exactly (complete file, same export and u/v mapping helpers):
```
fill whole canvas #FBF8F1 (off-white — NOT tan/yellow), then for each hill:
  path = new Path2D(); start at bottom-outer corner (u = ±2.5, v = 1.6)
  up the outer edge to the first top point, then bezierCurveTo through the top points (given below),
  then down the inner terrace steps, back along v = 1.6. close.
  ctx.save(); ctx.clip(path); ctx.fillStyle = "#B4653B"; ctx.fill(path);
  for (k = 0; k < 60; k++) {             // HORIZONTAL bands, each a gentle wave
    y = topYpx - 10 + k * 14;            // topYpx = canvas y of v 4.95
    ctx.beginPath(); for (x = 0; x <= 1024; x += 16) ctx.lineTo(x, y + 5*Math.sin(x*0.012 + k*0.7) + 3*Math.sin(x*0.031 + k));
    ctx.lineWidth = 7; ctx.strokeStyle = k % 2 ? "#8F4A2A" : "#D49364"; ctx.globalAlpha = 0.85; ctx.stroke(); }
  ctx.restore(); ctx.lineWidth = 4; ctx.strokeStyle = "#7A3B22"; ctx.stroke(path);
```
Top points LEFT (u,v): (-2.5,4.55) (-2.1,4.9) (-1.75,4.7) (-1.35,4.95) (-0.95,4.75) (-0.6,4.5); steps: (-0.6,3.95) (-0.8,3.9) (-0.8,3.05) (-1.0,3.0) (-1.0,2.15) (-1.2,2.1) (-1.2,1.6).
RIGHT mirrored: (0.6,4.45) (0.95,4.8) (1.35,4.6) (1.8,4.92) (2.15,4.7) (2.5,4.5); steps mirrored.
Then the gorge gradient, foam lines at v 3.9/3.0/2.1 and the pool exactly as in the current file. Deterministic.
