import * as THREE from 'three';

export interface SignboardSpec {
  kanji: string;
  title: string;
  subtitle: string;
  accent?: 'vermilion' | 'gold' | 'indigo';
}

export interface PosterSpec {
  kanji: string;
  heading: string;
  lines: string[];
  seal?: string;
}

/**
 * Generates an aged Japanese cedar Kanban signboard texture with brass corner pins,
 * vermilion kanji stamp, and crisp Mincho-style English lettering.
 */
export function createSignboardTexture({
  kanji,
  title,
  subtitle,
  accent = 'vermilion',
}: SignboardSpec): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  // Rich aged cedar plank base
  const grad = ctx.createLinearGradient(0, 0, 512, 192);
  grad.addColorStop(0, '#2a1b13');
  grad.addColorStop(0.5, '#352318');
  grad.addColorStop(1, '#22160f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 192);

  // Subtle horizontal wood grain
  ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
  for (let y = 12; y < 192; y += 16) {
    ctx.fillRect(0, y, 512, 2);
  }

  // Outer carved frame & brass corner pins
  ctx.strokeStyle = '#d4a65a';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 172);

  ctx.fillStyle = '#e5be75';
  [
    [22, 22],
    [490, 22],
    [22, 170],
    [490, 170],
  ].forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Left Kanji Stamp Box
  const stampFill =
    accent === 'vermilion' ? '#a8322a' : accent === 'indigo' ? '#253352' : '#7a5722';
  ctx.fillStyle = stampFill;
  ctx.fillRect(28, 38, 92, 116);
  ctx.strokeStyle = '#f2e6cf';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 42, 84, 108);

  ctx.fillStyle = '#fbf3e4';
  ctx.font = 'bold 38px "Shippori Mincho", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(kanji, 74, 96);

  // Crisp Bold Japanese-Styled English Signboard Text
  ctx.textAlign = 'left';
  ctx.fillStyle = '#f7efe0';
  ctx.font = '400 28px "Shojumaru", "RocknRoll One", "Shippori Mincho", sans-serif';
  ctx.fillText(title, 140, 74, 345);

  ctx.fillStyle = '#e5bf77';
  ctx.font = '400 16px "Shojumaru", "RocknRoll One", "Zen Kaku Gothic New", sans-serif';
  ctx.fillText(subtitle, 140, 122, 345);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a readable Washi-and-Silk hanging wall poster / Kakejiku scroll
 * written in crisp English + Japanese seal so players understand each room in-world.
 */
export function createWallPosterTexture({
  kanji,
  heading,
  lines,
  seal = '創',
}: PosterSpec): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  // Dark brocade silk mounting
  ctx.fillStyle = '#201b18';
  ctx.fillRect(0, 0, 512, 640);

  // Gold silk trim inner border
  ctx.strokeStyle = '#b98d48';
  ctx.lineWidth = 4;
  ctx.strokeRect(22, 24, 468, 592);

  // Warm rice-paper (Washi) sheet
  const paperGrad = ctx.createLinearGradient(0, 44, 0, 596);
  paperGrad.addColorStop(0, '#efe5d1');
  paperGrad.addColorStop(1, '#dfd2b8');
  ctx.fillStyle = paperGrad;
  ctx.fillRect(36, 44, 440, 552);

  // Subtle paper fibers
  ctx.fillStyle = 'rgba(110, 88, 60, 0.05)';
  for (let y = 55; y < 590; y += 18) {
    ctx.fillRect(42, y, 428, 1);
  }

  // Top Kanji header
  ctx.fillStyle = '#9c2f28';
  ctx.font = 'bold 24px "Shippori Mincho", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(kanji, 256, 92);

  // Heading
  ctx.fillStyle = '#191512';
  ctx.font = '400 29px "Shojumaru", "RocknRoll One", "Shippori Mincho", sans-serif';
  ctx.fillText(heading, 256, 138, 405);

  // Horizontal sumi divider
  ctx.fillStyle = '#8b6835';
  ctx.fillRect(76, 162, 360, 3);

  // Body lines
  ctx.textAlign = 'left';
  ctx.fillStyle = '#241e1a';
  ctx.font = '600 22px "Zen Kaku Gothic New", sans-serif';
  let curY = 216;
  const maxLines = lines.slice(0, 7);
  for (const line of maxLines) {
    ctx.fillText(line, 64, curY, 388);
    curY += 48;
  }

  // Traditional Vermilion Hanko Stamp bottom-right
  ctx.fillStyle = '#c43a31';
  ctx.fillRect(392, 514, 52, 52);
  ctx.strokeStyle = '#efe5d1';
  ctx.lineWidth = 2;
  ctx.strokeRect(396, 518, 44, 44);
  ctx.fillStyle = '#fbf3e4';
  ctx.font = 'bold 26px "Shippori Mincho", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(seal, 418, 540);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a split-panel traditional Japanese Noren doorway curtain texture.
 */
export function createNorenTexture(kanji: string, bgHex = '#1d2740'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 256, 192);

  // Center cloth split seam & side hems
  ctx.fillStyle = '#0c0a0e';
  ctx.fillRect(124, 34, 8, 158);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillRect(0, 26, 256, 3);

  // Circular white Kamon crest & kanji across center-left / center-right
  ctx.strokeStyle = '#efe5d1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(64, 108, 30, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#efe5d1';
  ctx.font = 'bold 28px "Shippori Mincho", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(kanji[0] ?? '創', 64, 109);

  ctx.beginPath();
  ctx.arc(192, 108, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillText(kanji[1] ?? '生', 192, 109);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates an ornamental Gold-Leaf Folding Byobu Screen painted with mist & mountain silhouettes.
 */
export function createByobuScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const goldGrad = ctx.createLinearGradient(0, 0, 512, 256);
  goldGrad.addColorStop(0, '#c89e54');
  goldGrad.addColorStop(0.5, '#e2be76');
  goldGrad.addColorStop(1, '#b68b42');
  ctx.fillStyle = goldGrad;
  ctx.fillRect(0, 0, 512, 256);

  // Ink wash mountain ridges
  ctx.fillStyle = 'rgba(32, 25, 20, 0.72)';
  ctx.beginPath();
  ctx.moveTo(0, 256);
  ctx.lineTo(0, 170);
  ctx.lineTo(110, 110);
  ctx.lineTo(220, 185);
  ctx.lineTo(350, 92);
  ctx.lineTo(512, 168);
  ctx.lineTo(512, 256);
  ctx.closePath();
  ctx.fill();

  // Golden mist band
  ctx.fillStyle = 'rgba(255, 232, 180, 0.35)';
  ctx.fillRect(0, 165, 512, 26);

  // 4 Folding Screen Panel Hinges
  ctx.fillStyle = '#1d1510';
  for (let x = 0; x <= 512; x += 128) {
    ctx.fillRect(x - 3, 0, 6, 256);
  }
  ctx.strokeStyle = '#1d1510';
  ctx.lineWidth = 10;
  ctx.strokeRect(0, 0, 512, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
