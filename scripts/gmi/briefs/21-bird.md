# Fix placement ONLY — `src/components/environment/bird.ts` (attached; keep the new pear-shaped bird)

Image: reference bird on its leaf pad vs ours: our bird floats ~0.5 above the rod and the leaf pad is not
visible. Return the file identical except:
1. The leaf pad must lie almost FLAT (horizontal, slightly cupped/tilted 10 deg toward the viewer) at the
   rod's left end: rotate it so its face normal points up (+Y) — e.g. `pad.rotation.set(-Math.PI/2 + 0.17, 0, Math.PI/2)`
   for a heartLeaf whose face is +Z and tip +Y — colour '#A9C46A', size about 0.75 x 0.45.
2. The rod must reach the pad: rod from x -5.0 to x -6.45 at y 4.46, z -2.95.
3. Bird feet ON the pad: bird group y = 4.5 (pad top), x -6.6, z -2.95. Keep scale/orientation/motion.
