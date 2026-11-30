# Match the reference planter — `src/components/environment/planter.ts` (your file attached)

Image: LEFT reference planter, RIGHT ours. Reference: a dark green box (slightly tapered, lighter rim)
overflowing with a lush dome of small rounded leaves in several greens (dark '#2E5A34', mid '#4E8A3E',
light '#86B860') and MANY tiny flowers in orange '#E8843B', red '#D6473A', yellow '#F2C94C' and a few
white-pink '#F6D7D0' — flowers on top of the dome and around the edges, leaves spilling over the rim.
Ours: sparse, uniform dark leaves, few orange dots.
Change only the foliage: 220 leaves (instanced small flattened spheres or `heartLeaf` length 0.16-0.24,
random orientation via `rng`, colours varied per instance), dome height 0.65 above the rim and spilling
0.1 over the edges; 90 flowers (instanced spheres r 0.035-0.05) over the dome surface with the four
colours. Keep box, position, sway. Return the complete file.
