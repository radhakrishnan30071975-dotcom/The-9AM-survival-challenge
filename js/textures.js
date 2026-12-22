// Procedural HTML5 Canvas textures for crisp, Roblox-inspired blocky surfaces and signs.
import * as THREE from '../vendor/three/three.module.min.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function createFaceTexture(mood = 'happy') {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  // Warm golden skin tone
  ctx.fillStyle = '#ffcf96';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle rosy cheeks
  ctx.fillStyle = 'rgba(255, 130, 130, 0.28)';
  ctx.beginPath();
  ctx.ellipse(66, 152, 22, 12, 0, 0, Math.PI * 2);
  ctx.ellipse(190, 152, 22, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#1e293b';
  if (mood === 'panic') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(88, 108, 22, 0, Math.PI * 2);
    ctx.arc(168, 108, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(88, 108, 9, 0, Math.PI * 2);
    ctx.arc(168, 108, 9, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.ellipse(88, 112, 14, 18, 0, 0, Math.PI * 2);
    ctx.ellipse(168, 112, 14, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(92, 104, 5, 0, Math.PI * 2);
    ctx.arc(172, 104, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Eyebrows
  ctx.strokeStyle = '#3b2416';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (mood === 'sleepy') {
    ctx.moveTo(64, 86); ctx.lineTo(110, 92);
    ctx.moveTo(146, 92); ctx.lineTo(192, 86);
  } else if (mood === 'panic') {
    ctx.moveTo(62, 82); ctx.lineTo(108, 70);
    ctx.moveTo(148, 70); ctx.lineTo(194, 82);
  } else {
    ctx.moveTo(64, 82); ctx.lineTo(110, 78);
    ctx.moveTo(146, 78); ctx.lineTo(192, 82);
  }
  ctx.stroke();

  // Mouth
  ctx.strokeStyle = '#3b2416';
  ctx.lineWidth = 10;
  ctx.beginPath();
  if (mood === 'panic') {
    ctx.fillStyle = '#7f1d1d';
    ctx.ellipse(128, 174, 26, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (mood === 'sleepy') {
    ctx.arc(128, 170, 14, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.arc(128, 152, 34, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRoadTexture(theme = 'city') {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = theme === 'market' ? '#49474d' : theme === 'park' ? '#3d484d' : '#39414a';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle asphalt grain
  for (let i = 0; i < 1600; i++) {
    const shade = 52 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgba(${shade},${shade},${shade},0.32)`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 3, 3);
  }

  // Outer road shoulder stripes
  ctx.fillStyle = theme === 'market' ? '#fbbf24' : '#f8fafc';
  ctx.fillRect(18, 0, 10, 512);
  ctx.fillRect(484, 0, 10, 512);

  // Dashed lane dividers for 3 lanes
  ctx.fillStyle = '#fde68a';
  for (let y = 0; y < 512; y += 96) {
    ctx.fillRect(166, y + 10, 12, 52);
    ctx.fillRect(334, y + 10, 12, 52);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 24);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBuildingFacadeTexture(baseColor, windowColor = '#bae6fd', rows = 5, cols = 3) {
  const c = makeCanvas(256, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 512);

  // Subtle floor ledge lines
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  const rowH = 512 / rows;
  for (let r = 0; r < rows; r++) {
    ctx.fillRect(0, r * rowH + rowH - 6, 256, 6);
  }

  const colW = 256 / cols;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const lit = Math.random() > 0.25;
      ctx.fillStyle = lit ? windowColor : '#334155';
      const x = k * colW + 18;
      const y = r * rowH + 18;
      ctx.fillRect(x, y, colW - 36, rowH - 38);
      // Window frame reflection
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(x + 4, y + 4, (colW - 36) * 0.35, rowH - 46);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSignTexture(title, subtitle = '', bg = '#1e3a8a', fg = '#fef08a') {
  const c = makeCanvas(1024, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 256);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 14;
  ctx.strokeRect(12, 12, 1000, 232);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 58px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 512, subtitle ? 96 : 128, 920);

  if (subtitle) {
    ctx.fillStyle = fg;
    ctx.font = '600 38px system-ui, -apple-system, sans-serif';
    ctx.fillText(subtitle, 512, 178, 920);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createClockTexture(label = '08:00') {
  const c = makeCanvas(256, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 244, 116);
  ctx.fillStyle = '#fb7185';
  ctx.font = 'bold 72px ui-monospace, SFMono-Regular, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWhiteboardTexture(arrivalLabel = '09:00 AM') {
  const c = makeCanvas(1024, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 18;
  ctx.strokeRect(10, 10, 1004, 492);

  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 62px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CS-204 · MORNING ATTENDANCE', 512, 110);

  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(140, 152);
  ctx.lineTo(884, 152);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = '600 44px system-ui, sans-serif';
  ctx.fillText('Cutoff: 09:00 AM Sharp', 512, 238);

  ctx.fillStyle = '#059669';
  ctx.font = 'bold 54px system-ui, sans-serif';
  ctx.fillText(`Last Check-in: ${arrivalLabel}`, 512, 336);

  ctx.fillStyle = '#475569';
  ctx.font = '500 32px system-ui, sans-serif';
  ctx.fillText("Today's Topic: Data Structures & Algorithms", 512, 422);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createHoodieTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(0, 0, 256, 256);
  // Gold varsity stripe
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 186, 256, 22);
  // Pocket
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(58, 128, 140, 48);
  // Emblem
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 74px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('A9', 128, 78);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
