# Fix — `src/components/water/pool.ts` (your file attached)

Image: reference pool close-up. Ours reads pale green with grey lily pads. Causes:
1. The bed at `yRecess + 0.06` is BELOW the top of the body's lower housing block, which is extruded
   with a 0.07 bevel (top at yRecess + 0.07). The yellow block shows through the transparent surface ->
   green. Put the bed at `L.housing.yRecess + 0.11` (surface stays at `L.recess.water` = 3.05).
2. The lily-pad CanvasTexture has no colour space -> washed-out grey. Set
   `tex.colorSpace = THREE.SRGBColorSpace`; draw pads opaque C.lily ('#7EA55A') with 11 thin darker
   ('#5E8A43') radial veins and a lighter rim (C.lilyRim); use a plain `MeshStandardMaterial({ map, roughness:
   0.6, side: DoubleSide })` on a CircleGeometry with the V-notch (thetaStart 0.3, length 2π-0.6) — no
   alphaTest/transparency needed.
Return the complete file.
