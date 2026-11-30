# Match the reference pool — `src/components/water/pool.ts` (your file attached)

Image: LEFT reference pool vs RIGHT ours. Reference: the fall lands on the RIGHT-middle of a DEEP, dark
basin; a big bright-white splash and foam ring where it lands, droplets flying, rings spreading; the water
is turquoise and clearer toward the front, darker toward the back; 2 large lily pads (radial veins) on the
left. Ours: pale, flat, splash barely visible.
Change only:
1. Bed colours darker toward the back: deep '#13707F', mid '#2FA3B2', light '#7FD3D0'; surface tint
   '#4FBFC6', opacity 0.55.
2. Splash: landing emitter count 220, size 0.08, vel y 1.9, jitter (1.0, 0.7, 0.6); mist emitter count
   70, size 0.38, opacity 0.35; foam source radius 1.2, strength 1.0; add a second ripple source at the
   landing with wavelength 0.4.
3. Lily pads: two large pads (r 0.5 and 0.42) at the left (x R.x0+0.7 and R.x0+1.45, z R.z1-0.6 and
   R.z1-1.1) plus one small (r 0.25) — keep the vein texture and drift.
Return the complete file.
