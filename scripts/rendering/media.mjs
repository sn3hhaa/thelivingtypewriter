#!/usr/bin/env node
/**
 * README media from the finished film (FFmpeg only).
 *
 *   node scripts/rendering/media.mjs [--film film/the-living-typewriter.mp4] [--out docs/media]
 *
 * Writes banner.jpg, poster.jpg, shot_*.jpg (detail crops), loop.gif and
 * contact_sheet.jpg. Crop boxes are in 1920×1080 film pixels (fixed camera).
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const arg = (k, d) => {
  const i = process.argv.indexOf(`--${k}`);
  return i >= 0 ? process.argv[i + 1] : d;
};
const film = arg('film', 'film/the-living-typewriter.mp4');
const out = arg('out', 'docs/media');
mkdirSync(out, { recursive: true });

const ff = (args) => {
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${args.join(' ')}`);
};
const at = (t, vf, file, q = 3) => ff(['-ss', String(t), '-i', film, '-frames:v', '1', '-vf', vf, '-q:v', String(q), path.join(out, file)]);

// Full frame and a wide banner around the typewriter.
at(3, 'scale=1920:-1', 'poster.jpg', 2);
at(3, 'crop=1120:500:420:30,scale=1600:-1', 'banner.jpg', 2);

// Detail shots [x, y, w, h] in film pixels, scaled to 640 wide.
const SHOTS = {
  cascade: [1040, 40, 380, 420, 2.0],
  pool: [860, 440, 460, 260, 4.0],
  keys: [640, 560, 600, 340, 9.0],
  bird: [550, 180, 240, 170, 5.6],
  window: [1170, 720, 260, 230, 1.0],
  spill: [920, 820, 320, 230, 6.0],
};
for (const [name, [x, y, w, h, t]] of Object.entries(SHOTS)) {
  at(t, `crop=${w}:${h}:${x}:${y},scale=640:-1`, `shot_${name}.jpg`, 2);
}

// Contact sheet: 8 moments across the loop.
const tmp = path.join(out, '_cs');
mkdirSync(tmp, { recursive: true });
for (let i = 0; i < 8; i++) at((i * 15) / 8, 'crop=1100:1040:430:20,scale=480:-1', `_cs/${i}.jpg`, 3);
ff(['-i', path.join(tmp, '%d.jpg'), '-frames:v', '1', '-vf', 'tile=4x2:padding=8:color=white', '-q:v', '3', path.join(out, 'contact_sheet.jpg')]);
rmSync(tmp, { recursive: true, force: true });

// Loop GIF: whole loop at 10 fps, 560 px wide, two-pass palette (kept small for the README).
ff(['-i', film, '-vf', 'crop=1100:1040:430:20,fps=10,scale=560:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle', path.join(out, 'loop.gif')]);

console.log(`wrote README media to ${out}/`);
