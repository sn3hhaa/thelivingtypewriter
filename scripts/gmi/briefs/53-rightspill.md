# Wider right spill — `water/index.ts` (attached; copy the file VERBATIM except the right spill)

The right spill should be about twice as wide: its `fall()` width (s) => 1.1 - 0.35*s (was ~0.55 - 0.2*s); its puddle scaled 1.25 and centred at (spillRX + 0.45, 0.012, 5.05); splash emitter spread x 0.45; add a second, narrower trickle `fall()` (width 0.25) at spillRX + 0.55 with speed 1.4 for an uneven, natural look.
