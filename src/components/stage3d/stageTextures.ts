/**
 * High-detail procedural PBR CanvasTexture generators for Phase 10 3D Stage Environments
 * (`Sunlit Terrace`, `Zen Loft`, `Dark Studio`).
 * Zero network downloads, crisp mipmapped wood/grass/sky/leaf textures.
 */

import {
  CanvasTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  RepeatWrapping,
  SRGBColorSpace,
} from 'three';

function finalizeTex(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  mipmaps = true,
): CanvasTexture {
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.generateMipmaps = mipmaps;
  tex.minFilter = mipmaps ? LinearMipmapLinearFilter : LinearFilter;
  tex.anisotropy = mipmaps ? 4 : 1;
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

/** Deterministic PRNG (Mulberry32) so procedural textures look identical on every device. */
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
 * Crisp 512×512 PBR wooden plank texture (`cedar` for Sunlit Terrace, `walnut` for Zen Loft).
 */
export function createWoodPlankTexture(style: 'cedar' | 'walnut'): CanvasTexture | null {
  const size = 512;
  const canvas = makeCanvas(size, size);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return null;

  const rand = mulberry32(style === 'cedar' ? 104729 : 224737);
  const plankCount = 8;
  const plankH = size / plankCount;

  const basePalette =
    style === 'cedar'
      ? [
          [206, 144, 88],
          [194, 132, 78],
          [214, 152, 96],
          [186, 124, 72],
        ]
      : [
          [122, 82, 54],
          [108, 70, 46],
          [130, 88, 58],
          [98, 64, 42],
        ];

  for (let row = 0; row < plankCount; row += 1) {
    const y = row * plankH;
    const col = basePalette[row % basePalette.length] ?? [180, 124, 76];
    const jitter = (rand() - 0.5) * 16;
    const r = Math.min(255, Math.max(0, Math.round(col[0]! + jitter)));
    const g = Math.min(255, Math.max(0, Math.round(col[1]! + jitter * 0.85)));
    const b = Math.min(255, Math.max(0, Math.round(col[2]! + jitter * 0.7)));

    const plankGrad = ctx.createLinearGradient(0, y, 0, y + plankH);
    plankGrad.addColorStop(
      0,
      `rgb(${Math.min(255, r + 8)}, ${Math.min(255, g + 6)}, ${Math.min(255, b + 4)})`,
    );
    plankGrad.addColorStop(0.5, `rgb(${r}, ${g}, ${b})`);
    plankGrad.addColorStop(
      1,
      `rgb(${Math.max(0, r - 10)}, ${Math.max(0, g - 8)}, ${Math.max(0, b - 6)})`,
    );
    ctx.fillStyle = plankGrad;
    ctx.fillRect(0, y, size, plankH);

    // Rich horizontal wood grain fibers
    for (let s = 0; s < 34; s += 1) {
      const gy = y + rand() * plankH;
      const dark = rand() > 0.42;
      ctx.fillStyle = dark ? 'rgba(42, 22, 8, 0.085)' : 'rgba(255, 232, 200, 0.075)';
      ctx.fillRect(0, gy, size, 1 + rand() * 2.2);
    }

    // Staggered vertical plank end joint
    const jointX = Math.floor(((row * 197 + 91) % size) * 0.88 + 20);
    ctx.fillStyle = 'rgba(26, 14, 6, 0.42)';
    ctx.fillRect(jointX, y, 2, plankH);
    ctx.fillStyle = 'rgba(255, 235, 205, 0.1)';
    ctx.fillRect(jointX + 2, y, 1, plankH);

    // Crisp horizontal plank bevel seam
    ctx.fillStyle = style === 'cedar' ? 'rgba(54, 28, 10, 0.48)' : 'rgba(18, 10, 4, 0.6)';
    ctx.fillRect(0, y, size, 2.5);
    ctx.fillStyle = 'rgba(255, 236, 208, 0.12)';
    ctx.fillRect(0, y + 2.5, size, 1);
  }

  return finalizeTex(canvas, style === 'cedar' ? 2.4 : 3.0, style === 'cedar' ? 2.0 : 2.6, true);
}

/**
 * Rich 512×512 sunlit natural lawn texture with organic grass tufts & warm highlights.
 */
export function createGrassTexture(): CanvasTexture | null {
  const size = 512;
  const canvas = makeCanvas(size, size);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return null;

  ctx.fillStyle = '#68993b';
  ctx.fillRect(0, 0, size, size);

  const rand = mulberry32(73856);
  // Soft sunlit meadow patches
  for (let i = 0; i < 120; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 18 + rand() * 44;
    ctx.fillStyle = rand() > 0.45 ? 'rgba(154, 204, 72, 0.16)' : 'rgba(62, 108, 34, 0.15)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine directional grass blade speckles
  for (let i = 0; i < 4200; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 1.5 + rand() * 2.5;
    const h = 3 + rand() * 7;
    const pick = rand();
    ctx.fillStyle =
      pick > 0.65
        ? 'rgba(176, 218, 88, 0.34)'
        : pick > 0.3
          ? 'rgba(72, 122, 38, 0.3)'
          : 'rgba(202, 232, 114, 0.22)';
    ctx.fillRect(x, y, w, h);
  }

  return finalizeTex(canvas, 8, 8, true);
}

/**
 * Bright 512×256 hilltop blue sky dome texture with expansive sky, soft wispy clouds,
 * warm morning sun halo, and a subtle hazy distant mountain-valley horizon.
 */
export function createSkyDomeTexture(): CanvasTexture | null {
  const w = 512;
  const h = 256;
  const canvas = makeCanvas(w, h);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return null;

  // Expansive blue sky down to a lower hilltop horizon (0.58)
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, '#1a68db');
  grad.addColorStop(0.24, '#389af2');
  grad.addColorStop(0.46, '#8ac7fa');
  grad.addColorStop(0.56, '#d9eefc');
  grad.addColorStop(0.61, '#f3f7f4');
  grad.addColorStop(0.68, '#7ea082');
  grad.addColorStop(1.0, '#4d7c36');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Warm morning sun glow halo
  const sun = ctx.createRadialGradient(w * 0.24, h * 0.34, 4, w * 0.24, h * 0.34, 96);
  sun.addColorStop(0, 'rgba(255, 253, 240, 0.92)');
  sun.addColorStop(0.32, 'rgba(254, 243, 199, 0.36)');
  sun.addColorStop(1, 'rgba(254, 243, 199, 0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h);

  // Soft painterly clouds across the open sky
  const rand = mulberry32(99173);
  for (let c = 0; c < 18; c += 1) {
    const cx = rand() * w;
    const cy = h * (0.16 + rand() * 0.26);
    const puffs = 4 + Math.floor(rand() * 4);
    for (let p = 0; p < puffs; p += 1) {
      const px = cx + (p - puffs * 0.5) * (12 + rand() * 10);
      const py = cy + (rand() - 0.5) * 9;
      const rx = 18 + rand() * 26;
      const ry = 7 + rand() * 9;
      const cloudGrad = ctx.createRadialGradient(px, py, 1, px, py, rx);
      cloudGrad.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
      cloudGrad.addColorStop(0.6, 'rgba(241, 248, 255, 0.14)');
      cloudGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = cloudGrad;
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(1, ry / rx);
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Subtle, low hazy distant mountain/valley silhouette right along the horizon (seamless wrap)
  const drawRidge = (baseY: number, amp: number, color: string, phase: number) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 4) {
      const a = (x / w) * Math.PI * 2;
      const y =
        baseY -
        (Math.sin(a * 2 + phase) * 0.5 +
          Math.sin(a * 3 - phase * 0.7) * 0.32 +
          Math.cos(a * 5 + phase * 1.3) * 0.18) *
          amp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  };
  drawRidge(h * 0.585, 7, 'rgba(138, 174, 194, 0.55)', 0.6);
  drawRidge(h * 0.605, 5.5, 'rgba(108, 148, 142, 0.62)', 2.1);

  return finalizeTex(canvas, 1, 1, false);
}

/**
 * Procedural 512×512 bright cool-stone Venetian plaster wall texture for Zen Loft.
 * Provides crisp figure-ground contrast against both warm skin tones and dark workout gear.
 */
export function createPlasterWallTexture(): CanvasTexture | null {
  const size = 512;
  const canvas = makeCanvas(size, size);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#d8dfe6');
  grad.addColorStop(0.55, '#e6ebf0');
  grad.addColorStop(1, '#cbd4dd');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const rand = mulberry32(48611);
  for (let i = 0; i < 900; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 4 + rand() * 24;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 255, 255, 0.03)' : 'rgba(30, 41, 59, 0.025)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTex(canvas, 1, 1, true);
}

/**
 * Procedural 128×256 variegated Sansevieria (snake plant) leaf texture with
 * natural dark/sage horizontal striping and warm chartreuse leaf margins.
 */
export function createSnakeLeafTexture(): CanvasTexture | null {
  const w = 128;
  const h = 256;
  const canvas = makeCanvas(w, h);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return null;

  ctx.fillStyle = '#2d6336';
  ctx.fillRect(0, 0, w, h);

  // Horizontal sage tiger-striping bands
  const rand = mulberry32(31337);
  for (let y = 0; y < h; y += 12) {
    const bandH = 4 + rand() * 5;
    ctx.fillStyle = 'rgba(134, 186, 108, 0.42)';
    ctx.fillRect(10, y + rand() * 3, w - 20, bandH);
  }

  // Warm chartreuse-yellow outer leaf margins
  ctx.fillStyle = '#b7d46c';
  ctx.fillRect(0, 0, 10, h);
  ctx.fillRect(w - 10, 0, 10, h);

  return finalizeTex(canvas, 1, 1, true);
}

/**
 * Crisp 512×512 pale sun-bleached travertine stone patio tile texture for Sunlit Terrace.
 * Uses staggered running-bond stone pavers with subtle mineral veining and warm-taupe grout
 * so the trainer's warm skin tones and dark charcoal mat read with high contrast.
 */
export function createTravertineTileTexture(): CanvasTexture | null {
  const size = 512;
  const canvas = makeCanvas(size, size);
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx) return null;

  // Soft warm-taupe mortar grout base
  ctx.fillStyle = '#bfb6a6';
  ctx.fillRect(0, 0, size, size);

  const rand = mulberry32(60757);
  const rows = 4;
  const cols = 2;
  const tileH = size / rows;
  const tileW = size / cols;
  const grout = 5;

  const stonePalette: Array<[number, number, number]> = [
    [237, 231, 220],
    [231, 224, 211],
    [241, 236, 226],
    [226, 219, 206],
  ];

  for (let row = 0; row < rows; row += 1) {
    const offset = row % 2 === 1 ? tileW * 0.5 : 0;
    for (let col = -1; col <= cols; col += 1) {
      const tx = col * tileW + offset;
      const ty = row * tileH;
      const x0 = tx + grout * 0.5;
      const y0 = ty + grout * 0.5;
      const w = tileW - grout;
      const h = tileH - grout;

      const base = stonePalette[(row * 3 + col + 4) % stonePalette.length] ?? [234, 228, 216];
      const jitter = (rand() - 0.5) * 10;
      const r = Math.min(255, Math.max(0, Math.round(base[0] + jitter)));
      const g = Math.min(255, Math.max(0, Math.round(base[1] + jitter * 0.95)));
      const b = Math.min(255, Math.max(0, Math.round(base[2] + jitter * 0.9)));

      const tileGrad = ctx.createLinearGradient(x0, y0, x0 + w, y0 + h);
      tileGrad.addColorStop(
        0,
        `rgb(${Math.min(255, r + 5)}, ${Math.min(255, g + 5)}, ${Math.min(255, b + 4)})`,
      );
      tileGrad.addColorStop(0.55, `rgb(${r}, ${g}, ${b})`);
      tileGrad.addColorStop(
        1,
        `rgb(${Math.max(0, r - 7)}, ${Math.max(0, g - 7)}, ${Math.max(0, b - 6)})`,
      );
      ctx.fillStyle = tileGrad;
      ctx.fillRect(x0, y0, w, h);

      // Subtle organic travertine mineral veining & pores
      for (let v = 0; v < 14; v += 1) {
        const vy = y0 + rand() * h;
        const vw = w * (0.25 + rand() * 0.65);
        const vx = x0 + rand() * (w - vw);
        ctx.fillStyle = rand() > 0.45 ? 'rgba(160, 148, 132, 0.09)' : 'rgba(255, 253, 248, 0.14)';
        ctx.fillRect(vx, vy, vw, 1 + rand() * 2.2);
      }
      for (let p = 0; p < 22; p += 1) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(136, 124, 108, 0.08)' : 'rgba(255, 255, 252, 0.12)';
        ctx.fillRect(x0 + rand() * w, y0 + rand() * h, 1.5 + rand() * 3, 1 + rand() * 1.5);
      }

      // Soft top-left sunlit stone bevel highlight
      ctx.fillStyle = 'rgba(255, 253, 248, 0.28)';
      ctx.fillRect(x0, y0, w, 1.5);
    }
  }

  return finalizeTex(canvas, 4, 4, true);
}
