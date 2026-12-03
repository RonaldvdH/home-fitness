/**
 * Procedural CanvasTexture generators for Phase 10 3D Stage Environments
 * (`Sunlit Terrace`, `Zen Loft`, `Dark Studio`).
 * Zero network downloads, zero extra PWA asset size, and < 1.5 MB total GPU RAM.
 */

import { CanvasTexture, LinearFilter, RepeatWrapping, SRGBColorSpace } from 'three';

function finalizeTex(canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1): CanvasTexture {
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = LinearFilter;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = RepeatWrapping;
    tex.wrapT = RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

function makeCanvas(width: number, height: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/** Deterministic PRNG (Mulberry32) so procedural wood/grass grain looks identical on every device. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Procedural 128×128 wooden plank texture (`cedar` for Sunlit Terrace, `walnut` for Zen Loft).
 * Only 64 KB uncompressed GPU RAM with seamless RepeatWrapping.
 */
export function createWoodPlankTexture(style: 'cedar' | 'walnut'): CanvasTexture | null {
  const size = 128;
  const canvas = makeCanvas(size, size);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return null;

  const rand = mulberry32(style === 'cedar' ? 104729 : 224737);
  const plankCount = 6;
  const plankH = size / plankCount;

  const basePalette =
    style === 'cedar'
      ? [
          [194, 134, 82],
          [184, 124, 74],
          [202, 142, 88],
          [176, 118, 70],
        ]
      : [
          [116, 78, 52],
          [104, 68, 44],
          [124, 84, 56],
          [96, 62, 40],
        ];

  for (let row = 0; row < plankCount; row += 1) {
    const y = row * plankH;
    const col = basePalette[row % basePalette.length] ?? [160, 110, 70];
    const jitter = (rand() - 0.5) * 14;
    const r = Math.min(255, Math.max(0, Math.round(col[0]! + jitter)));
    const g = Math.min(255, Math.max(0, Math.round(col[1]! + jitter * 0.85)));
    const b = Math.min(255, Math.max(0, Math.round(col[2]! + jitter * 0.7)));

    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    ctx.fillRect(0, y, size, plankH);

    for (let s = 0; s < 10; s += 1) {
      const gy = y + rand() * plankH;
      const dark = rand() > 0.45;
      ctx.fillStyle = dark ? 'rgba(35, 18, 8, 0.08)' : 'rgba(255, 228, 196, 0.06)';
      ctx.fillRect(0, gy, size, 1);
    }

    const jointX = Math.floor(((row * 53 + 29) % size) * 0.9);
    ctx.fillStyle = 'rgba(28, 16, 8, 0.35)';
    ctx.fillRect(jointX, y, 1, plankH);

    ctx.fillStyle = style === 'cedar' ? 'rgba(54, 30, 12, 0.42)' : 'rgba(20, 12, 6, 0.55)';
    ctx.fillRect(0, y, size, 1.5);
  }

  return finalizeTex(canvas, style === 'cedar' ? 2.6 : 3.4, style === 'cedar' ? 2.2 : 3.0);
}

/**
 * Procedural 128×128 warm-gray plaster wall texture for Zen Loft.
 */
export function createPlasterWallTexture(): CanvasTexture | null {
  const size = 128;
  const canvas = makeCanvas(size, size);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#a8a29a');
  grad.addColorStop(0.55, '#bcb5ac');
  grad.addColorStop(1, '#948d84');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const rand = mulberry32(48611);
  for (let i = 0; i < 320; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 1.5 + rand() * 8;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 250, 244, 0.035)' : 'rgba(40, 34, 28, 0.035)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTex(canvas);
}

/**
 * Procedural 128×128 sunlit natural lawn texture for Sunlit Terrace.
 */
export function createGrassTexture(): CanvasTexture | null {
  const size = 128;
  const canvas = makeCanvas(size, size);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return null;

  ctx.fillStyle = '#5c8c38';
  ctx.fillRect(0, 0, size, size);

  const rand = mulberry32(73856);
  for (let i = 0; i < 500; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 1.5 + rand() * 3.5;
    const h = 1.5 + rand() * 3.5;
    const pick = rand();
    ctx.fillStyle =
      pick > 0.66
        ? 'rgba(134, 184, 72, 0.28)'
        : pick > 0.33
          ? 'rgba(66, 112, 36, 0.25)'
          : 'rgba(164, 206, 92, 0.16)';
    ctx.fillRect(x, y, w, h);
  }

  return finalizeTex(canvas, 9, 9);
}

/**
 * Procedural 128×128 clear blue sky gradient with soft warm sunlit horizon glow.
 */
export function createSkyDomeTexture(): CanvasTexture | null {
  const w = 128;
  const h = 128;
  const canvas = makeCanvas(w, h);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, '#2563eb');
  grad.addColorStop(0.24, '#38bdf8');
  grad.addColorStop(0.45, '#93c5fd');
  grad.addColorStop(0.52, '#e0f2fe');
  grad.addColorStop(0.58, '#fef3c7');
  grad.addColorStop(1.0, '#4d7c0f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle warm sun glow halo near upper-left sky
  const sun = ctx.createRadialGradient(w * 0.28, h * 0.34, 1, w * 0.28, h * 0.34, 26);
  sun.addColorStop(0, 'rgba(255, 251, 235, 0.72)');
  sun.addColorStop(0.4, 'rgba(254, 243, 199, 0.25)');
  sun.addColorStop(1, 'rgba(254, 243, 199, 0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h);

  return finalizeTex(canvas);
}
