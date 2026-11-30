# Paper drawing, round 4 — `paperArt.ts` (attached; image LEFT reference, RIGHT ours)

Much better (off-white paper, horizontal wood bands). Remaining: the hill TOPS are spiky zig-zags because the top points are joined with straight segments. Return the file identical except:
1. Draw each hill top as a SMOOTH curve: for consecutive top points P[i], P[i+1] use `quadraticCurveTo(P[i].x, P[i].y, (P[i].x+P[i+1].x)/2, (P[i].y+P[i+1].y)/2)` (midpoint technique), finishing with a lineTo the last point — rounded humps like the reference, no peaks.
2. Round the terrace steps the same way (radius ~12 px corners).
3. Gorge: make the backdrop deeper turquoise #6FCBCB -> #3FAEB8 so the white foam lines read; foam lines 10 px, wavy.
4. Remove the unused local `sign` (tsc noUnusedLocals).
