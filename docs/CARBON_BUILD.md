# How Gemini 4 Carbon built the scene

The scene code was written by **Gemini 4 Carbon** (`google/gemini-4-carbon`) through
[GMI Cloud](https://gmicloud.ai)'s inference API. Claude Code directed it: wrote the briefs, applied and
checked what came back, rendered every change and compared it with the reference, then sent the
differences back as the next brief.

## The loop

```
brief  ──►  scripts/gmi/review.ts  ──►  Gemini 4 Carbon (GMI Cloud)
  ▲              (budget check, ledger)            │
  │                                                ▼
compare  ◄──  render stills  ◄──  scripts/gmi/apply.ts (guard, provenance header)
(scripts/rendering/compare.mjs)
```

1. **Brief** — a short Markdown task in `scripts/gmi/briefs/`, prefixed with the shared
   [project contract](../scripts/gmi/briefs/00-contract.md) (reference description, white background,
   15 s deterministic loop, TypeScript/Three.js rules, output format). Most briefs name one or two files
   and include a side-by-side crop: reference on the left, current render on the right.
2. **Request** — `review.ts` sends the brief, the relevant source files and the images to
   `POST /v1/chat/completions` (streamed), refuses the call if it could exceed the approved budget, and
   appends tokens and cost to [`usage-ledger.json`](../scripts/gmi/usage-ledger.json). The full answer is
   kept in [`scripts/gmi/responses/`](../scripts/gmi/responses/).
3. **Apply** — `apply.ts` writes the returned `=== FILE: path ===` blocks into `src/`, stamping each file
   with the response it came from. It refuses a file if the brief did not ask for it, if it drops an
   existing export, shrinks sharply, or contains `Math.random`, placeholders or "omitted for brevity".
4. **Check** — typecheck, render stills, check the loop seam and that every animated element still
   moves, and compare against the reference element by element.

## Model and cost

Verified from GMI Cloud's `GET /v1/models` for this account on 2026-11-30:

| Model | Input / 1M tokens | Output / 1M tokens | Context |
|---|---:|---:|---:|
| `google/gemini-4-carbon` | $4.00 | $20.00 | 1,048,576 |

| | |
|---|---:|
| Requests | 144 |
| Input tokens | 1,078,279 |
| Output tokens | 275,875 |
| Images sent (reference crops and renders) | 171 |
| **Cost billed by GMI Cloud** | **~$4** |
| Estimate at list price ($4 / $20 per 1M) | $9.83 |

Every request is in the ledger with its task name, files, images, tokens and list-price estimate. The amount actually billed by GMI Cloud for these requests was about $4 (from the GMI console), lower than the list-price estimate.

## What worked, and what did not

- **Small, single-file tasks with explicit numbers worked best.** Whole-file rewrites of several files at
  once came back shortened, with features silently removed.
- **13 of the 144 answers included files the brief did not ask for** — usually shortened rewrites of shared
  files (`world.ts`, `layout.ts`, `loop.ts`, `palette.ts`). The apply guard rejected them.
- **Recurring mistakes** that had to be sent back: `Math.random()` (breaks frame determinism), fractional
  cycle counts (break the seamless loop), "omitted for brevity" placeholders, a do-nothing loop added to
  silence a lint rule, guessed constants instead of imports, a dropped rotation line, a syntax typo, and one
  edit that removed the vine animation while removing an unused variable.
- **Regressions were restored, not rewritten:** when an answer made something worse, the previous good
  version was re-applied from its saved response (`apply.ts --only <file> --force`).
- **Visual judgement came from renders**, not from the model: every round was checked with
  `scripts/rendering/compare.mjs` against the reference.

## Who wrote what

| | Files |
|---|---|
| **Gemini 4 Carbon** (24) | typewriter body, keyboard, carriage, paper and its drawing, the cascade and pool, both koi, philodendron, vines, bird, planter, camera, lighting, palette, layout, materials (`standard.ts`, `water.ts`), the falling-water shader |
| **Claude** (12) | infrastructure and helpers: `main.ts`, `scene/world.ts`, `animation/loop.ts`, geometry helpers (`shapes.ts`, `ribbon.ts`, `leaf.ts`), the pebble-bed, water-surface and particle shaders |
| **Both** | `components/water/index.ts` — Claude's draft, revised by Carbon (spill sheets, the right-hand spill) |

Tooling (`scripts/`) — the renderer, comparison, GMI client, ledger and apply guard — was written by Claude.
Each source file's first line names its author and, for Carbon's files, the response it came from.
