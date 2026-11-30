# Right-side spill water — `water/index.ts` (attached; copy the ~124-line file VERBATIM except these additions)

Add, mirroring the lower-left spill (`spillX` fall + puddle + splash emitters):
- `import { RIGHT_SPILL } from "../typewriter/body.ts";` and `const spillRX = (RIGHT_SPILL.x0 + RIGHT_SPILL.x1) / 2;`
- a `fall()` over the right notch: points (spillRX,1.45,3.15) (spillRX,1.18,3.6) (spillRX+0.02,1.0,4.02) (spillRX+0.06,0.55,4.2) (spillRX+0.1,0.03,4.36), width (s) => 0.55 - 0.2*s, speed 1.7, opacity 0.85;
- a second puddle (same irregular shape code, scaled 0.8) centred at (spillRX + 0.35, 0.012, 4.95) with ripples/foam at the landing point;
- a splash emitter (60 particles) at (spillRX+0.1, 0.03, 4.36) and a drip emitter at the lip like the left one;
- one extra keyboard-surface foam source near the right notch is optional (keep at most 4).
