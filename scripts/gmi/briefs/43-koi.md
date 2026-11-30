# Koi fins must stay inside — `koiGeometry.ts` and `koi.ts` (attached; image: right side, the window koi fins poke out past the glass and frame)

Return both files identical except:
- koiGeometry.ts: tail fin and pectoral fins 1.15x their ORIGINAL size (not 1.4x); pectoral fins angled down 35 deg and back 40 deg so they hug the body.
- koi.ts fish A: scale 2.0, local depth y 0.2 (fully under the water surface at 0.32).
- koi.ts fish B: scale 1.25; holder x = L.wallR.x1 - 0.2 (deeper behind the glass so no fin crosses it); centre z 1.8, y 1.72 (middle of the new rounded-rectangle window z 0.15..3.45, y 0.98..2.5); ellipse radii 0.6 (along local X) and 0.1. Keep the makeBasis orientation.
