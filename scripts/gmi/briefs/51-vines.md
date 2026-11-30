# Vine strands — `vines.ts` (attached). Your last edit replaced the right strands with straight vertical lines at x 5.0/5.2 that run THROUGH the side wall to the floor (leaves glued to the wall) and dropped the sprigs and two left strands.

Copy the file verbatim except: the strand paths must be EXACTLY these 9 (control points x,y,z), with `isRight` true for the last two:
```
LEFT:  [[-4.9,3.6,-1.1],[-5.35,3.45,-0.8],[-5.5,2.6,-0.1],[-5.45,1.6,0.6]]
       [[-4.6,3.6,-0.6],[-5.2,3.5,-0.2],[-5.4,2.7,0.5],[-5.35,1.9,1.1]]
       [[-5.0,3.6,-1.8],[-5.4,3.4,-1.4],[-5.55,2.8,-0.6],[-5.5,2.2,0.2]]
       [[-5.2,4.3,-3.2],[-5.5,3.9,-2.8],[-5.6,3.2,-2.2],[-5.6,2.6,-1.6]]
       [[-4.4,3.6,-0.4],[-4.8,3.4,0.2],[-5.0,2.8,0.8],[-5.0,2.3,1.3]]
SPRIG: [[-3.6,4.7,-3.35],[-3.0,4.72,-3.2],[-2.4,4.7,-3.3],[-1.8,4.66,-3.3]]
       [[-4.4,4.66,-3.3],[-4.6,4.5,-3.0],[-4.7,3.9,-2.6]]
RIGHT: [[5.3,4.3,-3.3],[5.6,3.9,-3.0],[5.75,3.0,-2.5],[5.75,2.0,-2.2],[5.7,1.0,-2.0]]
       [[5.25,4.2,-3.0],[5.55,3.7,-2.4],[5.7,2.8,-1.6],[5.7,1.8,-1.2],[5.65,0.9,-1.0]]
```
(all right points have x >= 5.25, outside the wall at x 5.2). Keep spacing/scale rules, colours and the motion.
