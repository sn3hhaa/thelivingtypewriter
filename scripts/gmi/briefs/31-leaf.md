# Leaf veins + philodendron colour — `standard.ts` (leafMaterial) and `philodendron.ts` (attached)

Image: LEFT reference philodendron (olive-green leaves, cream midrib, cream lateral veins branching from
the midrib toward the edge in a pinnate pattern), RIGHT ours (dark green with concentric rings — wrong).
1. `src/materials/standard.ts` — rewrite only `leafMaterial`: compute veins from the existing `uv`
   attribute of `heartLeaf` (uv.x = 0.5 + x/L across, uv.y = y/L along, tip at uv.y≈1) instead of the
   polar `leafCoord` pattern. In the fragment shader (via onBeforeCompile, keep lighting):
   - midrib: `1 - smoothstep(0.006, 0.014, abs(uv.x - 0.5))` for uv.y in 0.02..0.95;
   - laterals: lines `uv.y - 0.9*abs(uv.x-0.5)` = constant, 7 per leaf:
     `l = abs(fract((uv.y - 0.9*abs(uv.x - 0.5)) * 7.0) - 0.5)`, `lat = 1 - smoothstep(0.03, 0.06, l)`,
     faded near the edge and the base;
   - colour = mix(base, vein, max(mid, 0.75*lat) * amount); slight darkening toward the rim.
   Keep the function signature and `customProgramCacheKey`. Do not change `paint`.
2. `src/components/plants/philodendron.ts`: use `leafMaterial('#4F7A3A', '#E3E6B0', 0.9)` (olive-green
   with cream veins as in the reference), keep everything else.
Return both complete files.
