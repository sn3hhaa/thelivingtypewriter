# Bird faces front + clearly moving head — `bird.ts` (attached; image LEFT reference, RIGHT ours)

Reference bird FACES THE VIEWER: body front toward the camera, both eyes visible, beak turned slightly to screen-left. Ours stands in side profile. And the user cannot see the head move (turns only happen in short windows). Copy verbatim except:
1. Rest orientation: the whole bird group yaw so its front (beak direction at zero head yaw) points toward the camera horizontal direction (0.5, 0, 0.87) rotated 25 deg toward screen-left, i.e. toward (0.06, 0, 1.0) normalised.
2. Head motion (continuous and obvious, still loops): yaw = 0.55*osc(t, 2) + 0.3*osc(t, 5, 0.25); pitch = 0.12*osc(t, 3, 0.1) + 0.2*pulse(t, 4.2, 4.9) + 0.2*pulse(t, 11.0, 11.7); head bob y = 0.015*osc(t, 6). These are all zero-mean except the pulses, which are zero at t = 0.
3. Keep the beak size, feet, leaf pad, body and breathing.
