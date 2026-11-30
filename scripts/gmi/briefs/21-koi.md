# Number tweaks ONLY — `src/components/fish/koi.ts` (attached; it works — do not restructure it)

Return the file IDENTICAL to the attached one except these edits (a previous attempt rewrote the file,
removed the deck frame and the tank holder orientation, and both fish disappeared — do not do that):
1. Fish A: `fishA.group.scale.setScalar(2.0)`; local y of every path point 0.27 (was 0.2).
2. Fish A path (x, s) points: (-4.0, 0.85), (-3.4, 0.97), (-2.6, 0.95), (-2.35, 0.86), (-2.9, 0.79),
   (-3.6, 0.78) — still `-s * DECK_LEN` inside the deck frame.
3. Fish B: scale 1.25; holder x = `L.cavity.x1 - 0.12`; ellipse radii 0.55 and 0.18; keep the
   `makeBasis` holder orientation exactly.
4. After building each fish: `fish.group.traverse(o => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).renderOrder = 6; })`.
