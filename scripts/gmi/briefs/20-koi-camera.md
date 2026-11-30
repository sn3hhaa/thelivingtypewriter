# Make both koi clearly visible — `koi.ts` and `camera/isometric.ts` (attached)

Images: (1) reference keyboard koi, (2) reference window koi, (3) our render — the user says "there is no
fish": ours is too small, too deep and the window koi is invisible.

## isometric.ts
The reference shows the right side panel (with the koi window) much wider than our camera does. Use
azimuth 30, elevation 30, viewHeight 16.3, target (-1.45, 3.18, -1.28) (pre-computed to frame the whole
scene with 7% margins). Change nothing else.

## koi.ts
1. Fish A: scale 2.0; swim just under the surface at local y 0.27 so its back almost breaks the surface;
   path through the open water at the back-left like the reference (x, s): (-4.0, 0.85), (-3.4, 0.97),
   (-2.6, 0.95), (-2.35, 0.86), (-2.9, 0.79), (-3.6, 0.78).
2. Fish B (window tank): scale 1.25, holder at x = L.cavity.x1 - 0.12 (right behind the glass), ellipse
   radii 0.55 (z) and 0.18 (y), centred at z 1.4, y 1.5.
3. Render order: set `renderOrder = 6` on every koi mesh and on their materials `depthWrite = true`,
   so they draw after the water surfaces and are not washed out.
Return both complete files.
