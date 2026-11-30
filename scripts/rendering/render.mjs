#!/usr/bin/env node
/**
 * Offline renderer: steps the scene through exact timestamps in headless
 * Chrome (GPU), saves PNG frames, and encodes them with FFmpeg.
 *
 *   node scripts/rendering/render.mjs --stills 0,7.5 [--stage geometry] [--w 1280 --h 720]
 *   node scripts/rendering/render.mjs --w 960 --h 540 --out output/previews/animation-preview.mp4
 *   node scripts/rendering/render.mjs --ss 2 --out output/final/the-living-typewriter.mp4
 *
 * Frames are resumable: existing PNGs in the frames directory are skipped.
 */
import { createServer } from 'vite';
import { chromium } from 'playwright';
import { mkdir, writeFile, access, rm } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

function parseArgs(argv) {
  const a = { w: 1920, h: 1080, ss: 1, fps: 30, duration: 15, stage: 'full', headed: false, keep: false };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i].replace(/^--/, '');
    const next = argv[i + 1];
    if (['headed', 'keep'].includes(k)) a[k] = true;
    else { a[k] = next; i++; }
  }
  for (const k of ['w', 'h', 'ss', 'fps', 'duration']) a[k] = Number(a[k]);
  return a;
}

const run = (cmd, args) =>
  new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: 'inherit' });
    child.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`))));
  });

const exists = (p) => access(p).then(() => true, () => false);

const GPU_ARGS = ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11', '--enable-webgl', '--force_high_performance_gpu'];

const a = parseArgs(process.argv.slice(2));
const server = await createServer({ root, logLevel: 'warn', server: { port: 5199, strictPort: false } });
await server.listen();
const url = server.resolvedUrls.local[0];

let browser;
for (const channel of ['chrome', 'msedge', undefined]) {
  try { browser = await chromium.launch({ headless: !a.headed, channel, args: GPU_ARGS }); break; } catch { /* try next */ }
}
if (!browser) throw new Error('No Chromium-based browser found (install Chrome or Edge).');

const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(`[page] ${m.text()}`); });
page.on('pageerror', (e) => console.log(`[page error] ${e.message}`));
await page.goto(`${url}?capture=1&w=${a.w}&h=${a.h}&ss=${a.ss}&stage=${a.stage}`);
await page.waitForFunction(() => window.LT?.ready, null, { timeout: 120000 });
const renderer = await page.evaluate(() => {
  const gl = document.createElement('canvas').getContext('webgl2');
  const ext = gl?.getExtension('WEBGL_debug_renderer_info');
  return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'unknown';
});
console.log(`GPU: ${renderer}`);

const grab = async (t) => {
  const dataUrl = await page.evaluate((tt) => window.LT.frame(tt), t);
  return Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64');
};

try {
  if (a.stills) {
    const dir = path.resolve(root, a.dir ?? 'output/stills');
    await mkdir(dir, { recursive: true });
    for (const t of String(a.stills).split(',').map(Number)) {
      const file = path.join(dir, a.name ? `${a.name}${String(a.stills).includes(',') ? `_t${t}` : ''}.png` : `${a.stage}_t${t.toFixed(2)}.png`);
      await writeFile(file, await grab(t));
      console.log(`wrote ${path.relative(root, file)}`);
    }
  } else {
    const out = path.resolve(root, a.out ?? 'output/final/the-living-typewriter.mp4');
    const frames = path.resolve(root, a.frames ?? `output/frames/${path.basename(out, '.mp4')}`);
    await mkdir(frames, { recursive: true });
    await mkdir(path.dirname(out), { recursive: true });
    const total = Math.round(a.duration * a.fps);
    const t0 = Date.now();
    for (let i = 0; i < total; i++) {
      const file = path.join(frames, `${String(i).padStart(5, '0')}.png`);
      if (await exists(file)) continue;
      await writeFile(file, await grab(i / a.fps));
      if (i % 30 === 0 || i === total - 1) {
        const el = (Date.now() - t0) / 1000;
        console.log(`frame ${i + 1}/${total}  (${el.toFixed(0)}s elapsed)`);
      }
    }
    const vf = a.ss > 1 ? ['-vf', `scale=${a.w}:${a.h}:flags=lanczos`] : [];
    await run('ffmpeg', [
      '-y', '-loglevel', 'error', '-framerate', String(a.fps), '-i', path.join(frames, '%05d.png'),
      ...vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(a.crf ?? 16), '-pix_fmt', 'yuv420p',
      '-movflags', '+faststart', out,
    ]);
    console.log(`wrote ${path.relative(root, out)}`);
    if (!a.keep) await rm(frames, { recursive: true, force: true });
  }
} finally {
  await browser.close();
  await server.close();
}
