# Planter flower colours — `planter.ts` (attached; image LEFT reference, RIGHT ours)

All flowers render orange: instance colours are multiplied by an orange material colour. Return the file identical except: the flower InstancedMesh material colour must be WHITE (`#ffffff`) so `setColorAt` shows the five pastel colours (pink #E9A3A0, yellow #F2D36B, peach #F0A35E, white #F6EFE3, coral #D9584A, equal amounts via rng); same for the leaves (white material, instance greens #5E8A43 / #7FA65A / #3F6B3A). Also make sure `instanceColor.needsUpdate = true` after setting colours.
