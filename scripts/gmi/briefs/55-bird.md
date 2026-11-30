# Bird: face the camera — `bird.ts` (attached). Copy verbatim except two lines:

The beak points along the bird's local -X. Line 13 rotates the WHOLE group (rod and pad too) by 0.06 rad, so the bird still shows its side. Change: `group.rotation.y = Math.atan2(0.06, 1.0);` -> remove it (group not rotated), and after creating `bird` set `bird.rotation.y = 1.63;` (turns the beak/face toward the camera, slightly to screen-left). Keep the head motion exactly as is (it becomes a visible left-right head turn once the face is frontal).
