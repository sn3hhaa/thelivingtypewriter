# Right-side spill notch — `body.ts` (attached)

Water will also spill over the FRONT-RIGHT of the keyboard tray (mirror of the lower-left spill). Copy the file verbatim except the front lip: export `RIGHT_SPILL = { x0: 2.85, x1: 3.55 } as const`; split the front lip into two extrusions (L.spillGap.x1..2.85 and 3.55..L.wallR.x1) and add a LOW lip between 2.85 and 3.55 with the same profile as the existing low left lip (top y 1.0 front, 1.12 back) so water can pour over it.
