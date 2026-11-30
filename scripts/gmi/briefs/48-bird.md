# Moving bird head — `bird.ts` (attached; image LEFT reference bird, RIGHT ours)

The head must visibly move. The body and head are one lathe, so nothing can turn. Rebuild as: BODY lathe (current profile cut at y 0.78, closed with a rounded top), and a separate HEAD group at the neck (0, 0.8, 0) containing a sphere r 0.21 (centre y +0.17), the beak (same orientation as now, relative to the head) and the two eyes. Same colours/materials/size/feet/leaf pad as now.
Head motion (deterministic, 15 s loop, exact rest pose at t = 0): yaw = 0.5*(pulse(t,1.5,3.5) - pulse(t,6,8)) + 0.35*pulse(t,10.5,12.5) + 0.06*osc(t,3); pitch (nod) = 0.15*pulse(t,4.2,4.8) + 0.12*pulse(t,13,13.6); small head bob y = 0.01*osc(t,6). Keep breathing and tail flick. Return the complete file.
