# Two small fixes (files attached)

## A. `src/components/water/index.ts` — the cascade is invisible
`createCascade` adds its group to `paperFrame`, then index.ts does `group.add(cascade.group)`, which
RE-PARENTS it into world space (inside the typewriter body). In index.ts remove `group.add(cascade.group)`
(keep pushing `cascade.update` if present). Change nothing else. Return the complete file.

## B. `src/components/typewriter/paper.ts` — canyon layout (keep your rounded-box technique)
The attached version renders correctly; only replace its `GORGE` and `BLOCKS` constants with exactly
these values (paper-local; BLOCKS entries are [x0, x1, y0, y1, depth]) and keep everything else:
```
export const GORGE = {
  ledges: [
    [-0.75, 0.75, 4.25, 0.62],
    [-0.95, 0.92, 3.4, 0.76],
    [-1.2, 1.15, 2.55, 0.92],
  ] as const,
  topY: 4.9,
  rockX: 0,
};
BLOCKS:
  // left hill: bottom terrace, middle terrace, 3 humps on top
  [-2.45, -1.2, 1.95, 2.75, 0.95], [-2.45, -0.95, 2.6, 3.6, 0.78],
  [-2.45, -1.55, 3.45, 4.7, 0.6], [-1.75, -0.75, 3.45, 4.95, 0.6], [-2.35, -1.85, 4.5, 5.05, 0.5],
  // right hill
  [1.15, 2.45, 1.95, 2.75, 0.95], [0.92, 2.45, 2.6, 3.6, 0.78],
  [0.75, 1.65, 3.45, 4.85, 0.6], [1.5, 2.45, 3.45, 4.6, 0.6], [1.0, 1.55, 4.6, 5.1, 0.5],
  // middle rock splitting the top falls
  [-0.16, 0.16, 3.4, 4.65, 0.5],
  // ledges (top face = GORGE yTop)
  [-0.75, 0.75, 4.05, 4.25, 0.62], [-0.95, 0.92, 3.2, 3.4, 0.76], [-1.2, 1.15, 2.35, 2.55, 0.92],
```
Use corner radius min(0.18, 0.3 × the smallest box dimension). Return the complete file.
