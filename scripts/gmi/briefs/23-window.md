# Uncover the koi window — `vines.ts` and `koi.ts` (attached). Return both files identical except:

Image: LEFT reference right-side panel (clear window, koi visible, vines only at the back-right corner),
RIGHT ours (the right vine curtain covers the window; the tank fish pokes outside the window edges).

## vines.ts — RIGHT strands only
The koi window is on the right wall at z 0.55..2.85. Move all RIGHT strands behind it: anchors at
z -3.4..-1.0 and every control point z <= -0.75, hanging down the back-right corner of the body
(x 5.4..5.65). Keep the counts, leaf construction, colours and motion. LEFT and sprigs unchanged.

## koi.ts — Fish B only
It is too big for the window: scale 0.85; ellipse radii 0.32 (along z) and 0.14 (along y); centre
z 1.65, y 1.45; holder x `L.cavity.x1 - 0.15`. Keep the holder `makeBasis` orientation and everything
for fish A unchanged.
