// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T16-57-59-289Z-57-cascade.md
import * as THREE from 'three';

/**
 * Creates the procedural paper artwork for the typewriter.
 * Mapping: u in [-2.5, 2.5], v in [0, 5.0].
 */
export function paperArtTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  const toPx = (u: number, v: number) => ({
    x: ((u + 2.5) / 5.0) * 1024,
    y: (1.0 - v / 5.0) * 1024
  });

  // Background: Pure White
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 1024, 1024);

  const topYpx = toPx(0, 4.95).y;

  const drawHill = (isLeft: boolean) => {
    const path = new Path2D();
    const points = isLeft 
      ? [[-2.5, 1.6], [-2.5, 4.55], [-2.1, 4.9], [-1.75, 4.7], [-1.35, 4.95], [-0.95, 4.75], [-0.6, 4.5], [-0.6, 3.95], [-0.8, 3.9], [-0.8, 3.05], [-1.0, 3.0], [-1.0, 2.15], [-1.2, 2.1], [-1.2, 1.6]]
      : [[2.5, 1.6], [2.5, 4.45], [2.15, 4.7], [1.8, 4.92], [1.35, 4.6], [0.95, 4.8], [0.6, 4.45], [0.6, 3.95], [0.8, 3.9], [0.8, 3.05], [1.0, 3.0], [1.0, 2.15], [1.2, 2.1], [1.2, 1.6]];

    const startPos = toPx(points[0][0], points[0][1]);
    path.moveTo(startPos.x, startPos.y);
    for (let i = 0; i < points.length - 1; i++) {
      const mid = { x: (points[i][0] + points[i+1][0]) / 2, y: (points[i][1] + points[i+1][1]) / 2 };
      const mPx = toPx(mid.x, mid.y);
      const p2Px = toPx(points[i+1][0], points[i+1][1]);
      path.quadraticCurveTo(toPx(points[i][0], points[i][1]).x, toPx(points[i][0], points[i][1]).y, mPx.x, mPx.y);
      if (i === points.length - 2) path.lineTo(p2Px.x, p2Px.y);
    }
    path.closePath();

    ctx.save();
    ctx.clip(path);
    ctx.fillStyle = "#A85C37";
    ctx.fill(path);
    for (let k = 0; k < 60; k++) {
      const y = topYpx - 10 + k * 14;
      ctx.beginPath();
      for (let x = 0; x <= 1024; x += 16) {
        ctx.lineTo(x, y + 5 * Math.sin(x * 0.012 + k * 0.7) + 3 * Math.sin(x * 0.031 + k));
      }
      ctx.lineWidth = 7;
      ctx.strokeStyle = k % 2 ? "#7B3D23" : "#C47C4C";
      ctx.globalAlpha = 0.85;
      ctx.stroke();
    }
    ctx.restore();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#7B3D23";
    ctx.stroke(path);
  };

  drawHill(true);
  drawHill(false);

  // Central Rock
  const rock = new Path2D();
  const rMin = toPx(-0.22, 3.85);
  const rMax = toPx(0.22, 4.62);
  rock.roundRect(rMin.x, rMax.y, rMax.x - rMin.x, rMin.y - rMax.y, 10);
  ctx.fillStyle = "#B4653B";
  ctx.fill(rock);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#7A3B22";
  ctx.stroke(rock);

  // Gorge Waterfall Area
  const grad = ctx.createLinearGradient(0, 0, 0, 1024);
  grad.addColorStop(0, '#6FCBCB');
  grad.addColorStop(1, '#3FAEB8');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(toPx(-0.6, 4.55).x, toPx(-0.6, 4.55).y);
  ctx.lineTo(toPx(0.6, 4.55).x, toPx(0.6, 4.55).y);
  ctx.lineTo(toPx(1.2, 1.6).x, toPx(1.2, 1.6).y);
  ctx.lineTo(toPx(-1.2, 1.6).x, toPx(-1.2, 1.6).y);
  ctx.fill();

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 10;
  [3.9, 3.0, 2.1].forEach(v => {
    ctx.beginPath();
    const p1 = toPx(-0.6, v);
    const p2 = toPx(0.6, v);
    ctx.moveTo(p1.x, p1.y);
    ctx.quadraticCurveTo(512, toPx(0, v + 0.3).y, p2.x, p2.y);
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
