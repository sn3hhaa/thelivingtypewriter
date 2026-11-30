# Fix — `src/components/fish/koi.ts` (your file attached). Both fish are still invisible. Two bugs:

1. Fish A path uses `-s * 2.42` ("approximate scalar"). The deck length is NOT 2.42: import `DECK_LEN`
   from '../../scene/layout.ts' (= 3.846) and use `-s * DECK_LEN`. With 2.42 the fish swims under the
   key caps in the middle of the keyboard.
2. Fish B: `holder.applyMatrix4(rotation)` after `holder.position.set(...)` also rotates the position,
   throwing the tank fish out of the cavity. Instead: `holder.quaternion.setFromRotationMatrix(m)` and
   then `holder.position.set(L.cavity.x1 - 0.3, midY, midZ)`.
Also remove unused imports/locals (`Koi` type, `midX`). Return the complete file; change nothing else.
