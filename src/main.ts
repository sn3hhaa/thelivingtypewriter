import { createWorld } from './scene/world.ts';
import { LOOP } from './animation/loop.ts';
import type { Stage } from './scene/types.ts';

/**
 * Two modes:
 *  - capture (?capture=1): the offline renderer drives `window.LT.frame(t)`.
 *  - preview (default): real-time playback for scrubbing. Space = pause,
 *    arrows = step one frame (1/30 s), shift+arrows = 1 s.
 */
const q = new URLSearchParams(location.search);
const capture = q.has('capture');
const width = Number(q.get('w') ?? 1920);
const height = Number(q.get('h') ?? 1080);
const pixelRatio = Number(q.get('ss') ?? 1);
const stage = (q.get('stage') ?? 'full') as Stage;

const world = createWorld({ width, height, pixelRatio, stage, preserve: capture });
document.body.appendChild(world.canvas);

declare global {
  interface Window {
    LT: { ready: boolean; loop: number; frame: (t: number) => string };
  }
}

window.LT = {
  ready: true,
  loop: LOOP,
  frame(t: number) {
    world.render(t);
    return world.canvas.toDataURL('image/png');
  },
};

if (!capture) {
  let t = Number(q.get('t') ?? 0);
  let playing = !q.has('t');
  let last = performance.now();
  const hud = document.createElement('div');
  hud.id = 'hud';
  document.body.appendChild(hud);
  addEventListener('keydown', (e) => {
    if (e.code === 'Space') playing = !playing;
    const step = e.shiftKey ? 1 : 1 / 30;
    if (e.code === 'ArrowRight') t += step;
    if (e.code === 'ArrowLeft') t -= step;
  });
  const tick = (now: number) => {
    if (playing) t += (now - last) / 1000;
    last = now;
    t = ((t % LOOP) + LOOP) % LOOP;
    world.render(t);
    hud.textContent = `${t.toFixed(2)}s / ${LOOP}s  frame ${Math.round(t * 30)}  ${playing ? '▶' : '❚❚'}  [${stage}]`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
