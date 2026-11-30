# Fix — `src/components/plants/vines.ts` (your file attached)

Images: (1) reference left side, (2) reference right side, (3) current render: the vines are almost
invisible. Bugs to fix, then return the complete file:

1. Only 4 strands x 12 leaves = 48 leaves. Required: the 14 strands listed in the brief below and a leaf
   every 0.12 along each (>= 260 leaves). Use ONE InstancedMesh sized to the total count.
2. `Math.random()` is forbidden (frames must be deterministic): use `rng(seed)` from loop.ts at build time.
3. Every leaf has the same orientation (`rotation.set(0, 0, rot)`), so most are edge-on. For each leaf:
   build a basis from the strand tangent T and an outward direction O (from the typewriter centre
   (0, y, -1) toward the leaf, horizontal) blended 50/50 with the camera direction
   (0.375, 0.47, 0.8) normalised; leaf +Y (tip) ~ along -T rotated toward O, leaf +Z (face) ~ O; then add
   rng jitter +-25 deg. Alternate sides by offsetting 0.06 along the binormal.
4. The camera sees the FRONT and RIGHT faces; the left side face (x = -5.2) is hidden. So the left strands
   must hang at the front-left corner: anchors along the housing top-left edge at z -1.2..-0.3 and the
   left knob, arching out to x -5.5 AND forward to z 0..+1.2 as they fall to y 1.3-2.3, so they drape
   over the front-left of the keyboard like in image 1.
5. Colours: per-instance `setColorAt` cycling C.leafDark / C.vine / C.vineLight / C.leafMid with rng;
   material `paint('#ffffff', { side: THREE.DoubleSide, rough: 0.6 })`. Leaf size 0.2-0.34.
6. Remove unused locals (`vineMat`, `isKnob`, `i`).

Strands (anchor -> end; arch out then hang):
LEFT  (5): (-4.9,3.6,-1.1)->(-5.45,1.6,0.6), (-4.6,3.6,-0.6)->(-5.35,1.9,1.1), (-5.0,3.6,-1.8)->(-5.5,2.2,0.2),
           (-5.2,4.3,-3.2)->(-5.6,2.6,-1.6), (-4.4,3.6,-0.4)->(-5.0,2.3,1.3)
SPRIGS(3): along the roller top (-3.6,4.7,-3.35)->(-1.8,4.66,-3.3), (-4.4,4.66,-3.3)->(-4.7,3.9,-2.6),
           near the right spool (2.0,4.05,-2.5)->(2.7,3.7,-1.9)
RIGHT (6): (5.1,4.4,-3.4)->(5.55,1.4,-2.2), (5.3,4.2,-2.9)->(5.6,1.0,-1.4), (5.2,3.6,-1.0)->(5.55,1.2,0.0),
           (5.2,3.6,-0.4)->(5.5,1.6,0.5), (4.9,4.0,-2.6)->(5.4,2.2,-1.2), (5.25,3.6,-1.6)->(5.6,0.9,-0.8)
Motion as before (strand sway <= 3 deg, leaf flutter <= 6 deg, integer cycles).
