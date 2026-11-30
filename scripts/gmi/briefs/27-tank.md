# Shallow aquarium behind the window glass — `body.ts` and `koi.ts` (attached)

Debugging showed: the window hole is a 1.5-deep tunnel; at the camera's steep angle you see mostly its
yellow side walls, and the hole's bevel (0.07) covers the tank's inner faces (inset only 0.05). Make the
aquarium SHALLOW, right behind the glass, like a picture window:

## body.ts — return identical except
- Tank prism: inset the WINDOW profile by 0.12 (instead of 0.05) and extrude it only from
  x = L.wallR.x1 - 0.26 to x = L.wallR.x1 - 0.02 (BackSide, '#1d6f7c').
- Pebble back plate: x = L.wallR.x1 - 0.25, `rotation.y = Math.PI / 2`, sized to the inset window's
  bounding box, `waterFloorMaterial(..., { pebbleScale: 3.0, caustic: 0.7 })`.
- Glass/water front plane stays at x = L.wallR.x1 - 0.03.
## koi.ts — fish B only
- holder x = L.wallR.x1 - 0.14 (import nothing new; use L.wallR.x1), scale 0.85; keep the makeBasis
  orientation; ellipse radii 0.7 (along the holder's local X) and 0.15; centre z 1.75, y 1.45.
  The fish's thickness along world X is its local Y (~0.12), so it fits in the 0.24-deep tank.
