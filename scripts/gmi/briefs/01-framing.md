# Task 1.3 — framing and lighting: `src/camera/isometric.ts` and `src/lighting/lights.ts`

Images: (1) reference, (2) current render (16:9, 1280×720) made with the attached camera and lights.

Return exactly two complete files.

## Framing facts (world units; +X right, +Y up, +Z front)
Extremes of the full scene once everything is added:
- paper top: (0.9, 9.45, −4.8)            – highest point
- bird: about (−6.4, 5.4, −2.6)            – far left
- puddle: centred (−4.55, 0, 5.05), radius ≈1.3 – front-left, lowest on screen
- planter: x 5.4…7.3, z 2.2…3.3, height 1.0 – lower right
- base front-right bottom corner: (5.3, 0, 4.0)
The current camera (azimuth 24°, elevation 31°, viewHeight 13.2, target (0.55, 3.75, 0.4)) crops the
paper top. Choose values so the whole set fits a 16:9 frame with ≈8% margin top and bottom, horizontally
centred, keeping the reference's viewing angle (we see the front and a narrow strip of the right side;
the keyboard rows run gently down to the right). Projection maths is in the attached file.

## MUST KEEP in lights.ts
- [ ] warm hemisphere fill (keeps shadows from going muddy), warm key light from the upper front-left with
      shadows, a weak cool rim light from the back-right
- [ ] white `ShadowMaterial` ground plane (background must stay pure white) with `userData.noCast = true`
- [ ] shadow map 4096 with a frustum covering the framing above

## CHANGE
- Soft, light illustration shadows (`PCFShadowMap` + `shadow.radius`, or VSM); tune intensities so the
  yellow reads like the reference (#ECD84B lit, olive base darker on side faces), never washed out.

Constraints: TypeScript strict, `.ts` imports, no unused locals/params. Complete files only.
