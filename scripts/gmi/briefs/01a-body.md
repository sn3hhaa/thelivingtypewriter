# Task 1a — framing, lighting, body and keyboard

(Part 1 of Task 1. Part 1b, done separately, covers the carriage and the paper canyon: do NOT change carriage.ts or paper.ts here, but keep their imports from layout.ts working.)

Images attached: (1) the reference illustration, (2) the current render of the `structure` stage
(typewriter + carriage + paper, no water or life yet), produced from the draft files below.

The draft files were written quickly by another developer as a starting point. You own them now: rewrite
whatever you need to get a much closer match to the reference. Specifically:

1. **Framing / camera**: the paper top is cropped and the composition is too zoomed. Choose azimuth,
   elevation, view height and target so the whole diorama (paper top ≈ y 9.5 at the back, puddle at the
   front-left at y 0, planter lower right at x ≈ 6–7.5, bird left of the left knob at x ≈ −6.5) sits in a
   16:9 frame like the reference composition, centred, with ~8% margins.
2. **Keyboard tray**: in the reference the water is visible right to the left edge (the left side of the
   tray reads as glass / open), and the front-left corner is where it spills. Make the left wall low or a
   transparent glass pane (a lit transparent material is fine) so the water reads from the side. Keep the
   right wall solid with the koi window (`WINDOW` profile in body.ts) — the window must be a real opening
   with an inner cavity box where a koi and water will go later (export the cavity bounds in layout.ts).
3. **Keys**: chunkier checker-like caps as in the reference, rows staggered, ring keys in the front row,
   space bar. Expose `KEY_POSITIONS` so the fish path can avoid them.
4. **Upper housing**: closer to the reference silhouette (rounded hood over the back of the keys, recess
   pool opening with dark interior, spools placement).
5. **Lighting**: soft, warm illustration lighting on pure white; shadows soft and not too dark.
   Note: `PCFSoftShadowMap` was removed in r187 — use `PCFShadowMap` (its `shadow.radius` still softens) or
   VSM if you prefer.

## Important — improve, never remove
The draft is already fairly complete. A previous attempt at this task returned *simplified* files that
deleted working features; that is not acceptable. Rules:
- Keep **every** existing export and every field of `L` in layout.ts (other modules import `L.recess`,
  `L.roller`, `L.paper`, `L.landing`, `L.puddle`, `L.planter`, `L.spoolL/R`, `L.housing.yRecess/yTop`, …).
  Add new fields freely; change values only when placement needs it.
- Keep every existing feature of the body (plinth, cream band, deck block, front lip + low spill lip, both
  side walls, right-wall window hole, housing with recess + spill lip + dark interior, spools with cream
  tops) and of the keyboard (lathe caps with lighter top discs, lathe ring keys, stems, space bar on
  stems, gently nodding keys) — and make each of them closer to the reference.
- Return complete files (they replace the old ones). It is fine for the answer to be long.
