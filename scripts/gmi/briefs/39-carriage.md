# Carriage details — `carriage.ts` (attached; image LEFT reference roller area, RIGHT ours)

Reference: the white paper wraps around the FRONT of the roller (the roller reads white with grey ends), and two prominent silver bail rods run across in front of it (one above, one below the roller centre) with small silver roller-wheels on the upper rod; dark olive frame pieces at the right end. Ours: a plain grey roller, no visible rods.
Return the complete file (keep exports and the gold knobs):
- paper wrap: a partial cylinder (CylinderGeometry with thetaStart/thetaLength covering the front-upper 200 deg) radius R.r + 0.012 over x -1.6..3.4 (the sheet width, centred at L.paper.x), colour C.paper;
- upper bail rod: radius 0.07, C.rod, metalness 0.6, roughness 0.3, at (y R.y + 0.42, z R.z + 0.5), spanning x R.x0-0.3..R.x1+0.3, with 4 small rubber wheels (cylinder r 0.12, length 0.12, #CFCFCF) on it at x -2.5, -0.9, 2.6, 3.8;
- lower rod: radius 0.06 at (y R.y - 0.3, z R.z + 0.55), same span;
- rod end caps and the olive frame pieces at the right end as before.
