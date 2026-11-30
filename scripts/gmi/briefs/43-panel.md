# Right side panel like the reference — `body.ts` (attached; image: 1st panel = reference right side, then ours at 4 times)

Reference: the right side of the keyboard section is a TALL yellow block with a horizontal top (under the hood) and a big RECTANGULAR framed glass window with rounded corners. Ours follows the sloped keyboard wall, so a diagonal yellow bar cuts across a slanted parallelogram window. Return the file identical except:
1. Right wall profile (z, y): [[3.92, plinth.h-0.05], [3.92, 2.55], [3.6, 2.8], [-0.3, 2.8], [-0.3, plinth.h-0.05]] with radii [0, 0.3, 0.3, 0.05, 0] (top is horizontal at y 2.8; it is still extruded from L.wallR.x0 to L.wallR.x1).
2. WINDOW (export kept) = [[3.45, 0.98], [3.45, 2.5], [0.15, 2.5], [0.15, 0.98]] with corner radius 0.28 — a rounded rectangle.
3. Keep the shallow tank prism, pebble back plate (at L.wallR.x1 - 0.25), glass front plane and highlight, all sized from the new WINDOW (inset 0.12). Keep everything else (left glass wall, housing, spools...).
