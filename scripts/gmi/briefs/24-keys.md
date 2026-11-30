# Remove ALL ring keys — `src/components/typewriter/keyboard.ts` (attached)

Image: current render — the front row still shows hollow rings with water inside (the user rejected
those: "keys are like empty circles"). Your file still has `ring: true` on the front row, a `ringGeo`, and
an `isRing` branch. Return the file identical except:
- delete `ringGeo` and the `isRing` branch; every key (front row and the big front-right key too) uses
  the solid cap + filled top disc + rim highlight path;
- set `ring: false` on every row (or remove the field) and keep `KeyInfo.isRing` but always `false`.
Nothing else changes.
