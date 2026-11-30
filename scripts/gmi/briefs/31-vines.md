# Vine leaves — match the reference (images: reference vines vs ours) — `vines.ts` attached

Reference pothos leaves are ROUND HEARTS (almost as wide as long), olive to mid green, in loose chains:
'#7FA65A', '#5E8A43', '#A9C46A', '#3F6B3A'. Ours are narrow pointed fern-like leaves in dark greens.
Return `vines.ts` identical except:
- leaf geometry `heartLeaf({ length: 1, widthRatio: 1.0, lobe: 0.3, fold: 0.15, curl: 0.15, segT: 20, segR: 4 })`;
- leaf scale 0.2-0.3; spacing along strands 0.15 (looser chains, leaves alternating sides by 0.09);
- instance colours from the four reference greens above.
Strand paths, motion and everything else unchanged.
