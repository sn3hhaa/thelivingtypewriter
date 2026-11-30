<h1 align="center">THE LIVING TYPEWRITER</h1>

<p align="center">
  <i>A typewriter that grew a waterfall. Fifteen seconds of water, koi and leaves, looping forever — every scene module written by Gemini 4 Carbon.</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/length-15_s_seamless_loop-2b2b2b?style=flat-square" alt="15 s seamless loop">
  <img src="https://img.shields.io/badge/1920x1080-16%3A9_%C2%B7_30_fps-2b2b2b?style=flat-square" alt="1920x1080, 30 fps">
  <img src="https://img.shields.io/badge/Three.js-procedural_%2B_GLSL-3b7ea1?style=flat-square" alt="Three.js">
  <img src="https://img.shields.io/badge/Gemini_4_Carbon-scene_code-c9a227?style=flat-square" alt="Gemini 4 Carbon">
  <img src="https://img.shields.io/badge/GMI_Cloud-inference-4b5e3a?style=flat-square" alt="GMI Cloud">
  <img src="https://img.shields.io/badge/GMI_cost-~%244-c9a227?style=flat-square" alt="GMI cost about $4">
  <img src="https://img.shields.io/badge/no_models-no_textures-7a2e2e?style=flat-square" alt="No models, no textures">
</p>

<p align="center">
  <a href="film/the-living-typewriter.mp4"><b>▶ Watch the film</b></a> &nbsp;·&nbsp;
  <a href="docs/CARBON_BUILD.md">How Carbon built it</a> &nbsp;·&nbsp;
  <a href="scripts/gmi/usage-ledger.json">Usage ledger</a> &nbsp;·&nbsp;
  <a href="docs/ASSET_CREDITS.md">Credits</a>
</p>

<br>

## The film

A yellow typewriter sits on a white table, flooded. Water runs out of the drawing on its paper — two
streams either side of a rock, down three foaming steps — pours over the roller into a dark pool with lily
pads, overflows across the keys and spills off both front corners into puddles. A koi turns in the open water
behind the keys; another drifts behind the glass panel on the side. Vines sway down both flanks, a
philodendron leans over the paper, a planter blooms below the window, and a white bird on the end of the
paper bail looks around.

One fixed isometric camera, one 15-second loop: the last frame flows straight back into the first.

<p align="center">
  <a href="film/the-living-typewriter.mp4"><img src="docs/media/loop.webp" alt="The full 15-second loop" width="800"></a><br>
  <sub>The full 15 s loop (click for the 1080p film)</sub>
</p>

| | | |
|:---:|:---:|:---:|
| <img src="docs/media/shot_cascade.jpg" width="290"><br>The drawing comes alive | <img src="docs/media/shot_pool.jpg" width="290"><br>Into the pool | <img src="docs/media/shot_keys.jpg" width="290"><br>Koi among the keys |
| <img src="docs/media/shot_bird.jpg" width="290"><br>The bird on the bail | <img src="docs/media/shot_window.jpg" width="290"><br>Behind the glass | <img src="docs/media/shot_spill.jpg" width="290"><br>Spilling over |

<details>
<summary><b>Contact sheet — eight moments across the loop</b></summary>
<br>
<img src="docs/media/contact_sheet.jpg" alt="Contact sheet" width="100%">
</details>

## The experiment

**Question:** can a language model *write* a whole animated diorama — geometry, shaders, animation — to
match an illustration, if it is directed like an artist and never touches a 3D tool?

**Setup:** one reference illustration (used locally, not redistributed), a fixed camera, a white background,
a strict loop rule. Gemini 4 Carbon received one small task at a time — usually one file, one element, with
a crop of the reference next to the current render — and returned complete TypeScript or GLSL files.
Claude Code wrote the briefs, applied the answers through a guard, rendered, compared and sent the next
round.

**Result:** 144 requests, 24 of the scene's source files written by Carbon, about $4 billed by GMI Cloud. The
scene is fully procedural and deterministic: any frame renders identically on its own.

**Where it falls short:** it is a 3D reading of a painting, not a copy. The wood on the paper is a
procedural drawing rather than hand-painted grain, shading is 3D rather than flat illustration, and the
side window is enlarged to stay readable from the reference's camera angle. Carbon often returned
shortened or unrequested rewrites of shared files — see [how it was built](docs/CARBON_BUILD.md#what-worked-and-what-did-not).

## How it was made

```mermaid
flowchart LR
  REF["Reference<br/>illustration"]
  BR["Brief<br/>one element"]
  GC["Gemini 4 Carbon<br/>GMI Cloud"]
  AP["Guard + apply<br/>provenance header"]
  SC["Three.js scene<br/>procedural · GLSL"]
  CMP["Render vs reference<br/>side by side"]
  RD["Playwright<br/>450 exact frames"]
  FF["FFmpeg<br/>H.264 1080p"]
  REF --> BR --> GC --> AP --> SC --> CMP --> BR
  SC --> RD --> FF
  classDef carbon fill:#f6efd2,stroke:#c9a227,color:#2b2b2b
  classDef render fill:#e9efe2,stroke:#4b5e3a,color:#2b2b2b
  class GC,AP carbon
  class RD,FF render
```

| Stage | Approach |
|---|---|
| Typewriter | Extruded rounded profiles, lathe-turned keys, spools and fluted knobs; a tall side block with a framed glass tank. |
| Paper | The canyon is drawn on a canvas texture — rounded hills of wavy strata, a rock, a pool — and the water runs over it as flat animated sheets with wavy foam lips. |
| Water | Falling sheets with streaks scrolled on a noise cylinder (exactly periodic), flow-mapped surfaces with ripples, glints and foam, a pebbled caustic bed, stateless particles for splashes, jets and drips. Spills at both front corners. |
| Life | Two koi with vertex-coloured markings and a travelling body wave; heart-shaped leaves with shader veins; instanced vine chains; a bird with a turning head; a flowering planter. |
| Loop | Everything is a pure function of `t` in [0, 15) with whole-number cycles, so frame 449 flows into frame 0. |
| Render | Vite serves the scene; Playwright drives headless Chrome on the GPU through 450 exact timestamps at 2× supersampling; FFmpeg encodes H.264. |

## Gemini 4 Carbon on GMI Cloud

| | |
|---|---:|
| Model | `google/gemini-4-carbon` |
| Price (verified via `/v1/models`) | $4.00 / 1M input · $20.00 / 1M output |
| Requests | 144 |
| Tokens | 1,078,279 in · 275,875 out |
| Images sent | 171 |
| **Cost (billed by GMI Cloud)** | **~$4** |
| Estimate at list price (ledger) | $9.83 |

Every request is logged in [`scripts/gmi/usage-ledger.json`](scripts/gmi/usage-ledger.json) and every
answer is kept in [`scripts/gmi/responses/`](scripts/gmi/responses/). The first line of each source file
names who wrote it — Carbon's files point to the response they came from. Details, failure modes and the
file-by-file split are in [docs/CARBON_BUILD.md](docs/CARBON_BUILD.md).

## Run it

Requires Node 22.18+, Chrome or Edge, a GPU and FFmpeg on `PATH`.

```bash
npm install
npm run dev                         # scrub the loop in a browser (space = pause, arrows = step)
npm run stills -- 0,7.5             # single frames to output/stills/
npm run render:preview              # 960×540 preview
npm run render                      # the film: 1920×1080, 30 fps, 2× supersampled → film/
npm run compare                     # side-by-side crops vs the local reference (needs assets/reference/reference.jpg)
```

To send a task to Carbon, copy `.env.example` to `.env`, add a GMI API key, then:

```bash
npm run gmi:models                                          # free: verify key and live model list
npm run gmi:task -- --task my-task --brief scripts/gmi/briefs/my-task.md --files src/...  # paid
npm run gmi:apply -- scripts/gmi/responses/<response>.md    # guarded apply
```

The finished film needs no network connection or API key to render or play.

## Repository layout

```
film/                     the finished 15 s loop (1920×1080, 30 fps, silent)
src/components/           typewriter/, water/, fish/, plants/, environment/ — the scene
src/shaders/              GLSL: falling water, flowing surface, pebbled bed, particles
src/{scene,camera,lighting,materials,geometry,animation}/
scripts/gmi/              Carbon client, briefs, responses, usage ledger, apply guard
scripts/rendering/        offline renderer and reference comparison
docs/                     how Carbon built it, credits, README media
assets/reference/         where the local reference goes (not committed)
```

## Credits and licence

- Direction and pipeline — [@sn3hhaa](https://github.com/sn3hhaa), built with Claude Code; scene code by
  Gemini 4 Carbon via GMI Cloud.
- **Unofficial recreation.** The reference illustration is by **Linh T Vo** (2025) and belongs to the
  artist; it is not included here and this project is not affiliated with or endorsed by them.
- No third-party assets are used in the film — see [docs/ASSET_CREDITS.md](docs/ASSET_CREDITS.md).
- No open-source licence has been chosen; all rights in the original code and film are reserved by the
  author.
