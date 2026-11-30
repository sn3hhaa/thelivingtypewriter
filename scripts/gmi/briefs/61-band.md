# Remove the shiny band — `cascade.ts` (attached; image: our paper close-up)

At the bottom of the cascade a flat glossy turquoise RECTANGLE with a hard bright horizontal edge sits on the paper: the animated "pool band" plane (a PlaneGeometry with waterSurfaceMaterial). The pool is already drawn on the paper, so this plane only adds a shiny line. Copy the file verbatim except: delete that pool-band mesh entirely (and any now-unused helper/import), and give the last step sheet `foamBottom: 0.35` so the water ends softly in the drawn pool. Nothing else changes.
