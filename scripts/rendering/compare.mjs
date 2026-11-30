#!/usr/bin/env node
/**
 * Side-by-side comparison of the reference and a rendered frame, per element.
 *
 *   node scripts/rendering/compare.mjs [--frame output/previews/wip-frame.png] [--out output/compare]
 *
 * Writes <out>/<element>.png (reference crop | render crop, equal height) and
 * <out>/full.png. Crop boxes are fixed because the camera is fixed; they are
 * given as [x, y, w, h] in the reference (736 x 736) and in a 1920 x 1080 frame.
 * Requires FFmpeg. The reference image is local-only (git-ignored).
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const arg = (k, d) => {
  const i = process.argv.indexOf(`--${k}`);
  return i >= 0 ? process.argv[i + 1] : d;
};
const frame = arg('frame', 'output/previews/wip-frame.png');
const out = arg('out', 'output/compare');
const ref = 'assets/reference/reference.jpg';
mkdirSync(out, { recursive: true });

const ELEMENTS = {
  bird: { ref: [140, 110, 130, 120], cur: [580, 200, 200, 160] },
  paper: { ref: [300, 40, 320, 240], cur: [1030, 30, 380, 470] },
  philodendron: { ref: [490, 110, 140, 190], cur: [1290, 100, 260, 340] },
  keyboard: { ref: [80, 340, 400, 260], cur: [560, 540, 720, 400] },
  pool: { ref: [220, 230, 360, 160], cur: [740, 380, 640, 300] },
  window: { ref: [460, 370, 160, 160], cur: [1150, 700, 230, 260] },
  planter: { ref: [470, 450, 170, 170], cur: [1190, 860, 240, 210] },
  'vines-left': { ref: [100, 160, 240, 260], cur: [560, 280, 300, 380] },
  'vines-right': { ref: [520, 220, 180, 280], cur: [1330, 440, 230, 420] },
  puddle: { ref: [20, 470, 160, 140], cur: [400, 760, 300, 200] },
};

const ff = (args) => {
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${args.join(' ')}`);
};
const H = 360;
for (const [name, { ref: a, cur: b }] of Object.entries(ELEMENTS)) {
  ff(['-i', ref, '-i', frame, '-filter_complex',
    `[0]crop=${a[2]}:${a[3]}:${a[0]}:${a[1]},scale=-2:${H}:flags=lanczos[r];[1]crop=${b[2]}:${b[3]}:${b[0]}:${b[1]},scale=-2:${H}:flags=lanczos[c];[r][c]hstack`,
    path.join(out, `${name}.png`)]);
}
ff(['-i', ref, '-i', frame, '-filter_complex', `[0]scale=-2:720[r];[1]crop=1150:1080:385:0,scale=-2:720[c];[r][c]hstack`, path.join(out, 'full.png')]);
console.log(`wrote ${Object.keys(ELEMENTS).length + 1} comparisons to ${out}/`);
