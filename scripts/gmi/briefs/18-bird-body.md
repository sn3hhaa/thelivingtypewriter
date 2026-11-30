# Two tweaks (files attached)

Images: (1) reference bird close-up, (2) reference left side incl. the dark slot under the roller,
(3) current render.

## `src/components/environment/bird.ts`
In the reference the bird is clearly taller than the gold knob (about 1.4 x our current bird). Scale the
whole bird group by 1.4 about its feet (the feet must still stand on the leaf pad). Make the pad 1.2 x
larger. Change nothing else. Return the complete file.

## `src/components/typewriter/body.ts`
In the reference there is a DARK slot under the roller behind the pool (the paper mechanism), between the
two spools. Ours is a flat yellow block. Change only the "back block" behind the recess (x from R.x0 to
R.x1, z from H.z0 to R.z0): lower its top to `H.yRecess + 0.35` and give it the dark interior colour
(C.interior), so the area between the pool's back edge and the roller reads as a dark opening.
Return the complete file.
