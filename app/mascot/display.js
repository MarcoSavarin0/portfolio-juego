import * as THREE from 'three';
import { mesh, shell, texture } from './shapes';

function glass(ctx, width, height) {
  const shade = ctx.createRadialGradient(290, 147, 18, 320, 230, 385);
  shade.addColorStop(0, '#363436');
  shade.addColorStop(.64, '#252327');
  shade.addColorStop(1, '#0f0d10');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#ffffff04';
  for (let i = 0; i < height; i += 5) ctx.fillRect(0, i, width, 2);

  const light = ctx.createLinearGradient(20, 0, 130, 140);
  light.addColorStop(0, '#ffffff88');
  light.addColorStop(1, '#ffffff00');
  ctx.fillStyle = light;
  ctx.beginPath();
  ctx.moveTo(32, 184);
  ctx.quadraticCurveTo(20, 26, 105, 27);
  ctx.lineTo(185, 26);
  ctx.lineTo(39, 210);
  ctx.fill();
  ctx.fillStyle = '#ffffff26';
  ctx.beginPath();
  ctx.roundRect(91, 26, 81, 9, 5);
  ctx.fill();
}

function writeMessage(ctx, text) {
  const lines = text.split('\n');
  const longest = Math.max(...lines.map(line => line.length));
  const size = Math.min(lines.length === 1 ? 210 : 178, Math.floor(853 / longest));
  ctx.save();
  ctx.font = 'bold ' + size + 'px monospace';
  ctx.fillStyle = '#ff923b';
  ctx.strokeStyle = ctx.fillStyle;
  ctx.lineWidth = 4;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowBlur = 12;
  lines.forEach((line, index) => {
    const y = 248 + (index - (lines.length - 1) / 2) * 166;
    ctx.strokeText(line, 320, y, 530);
    ctx.fillText(line, 320, y, 530);
  });
  ctx.restore();
}

export function display(parent) {
  const surface = texture(640, 480, glass);
  const map = texture(640, 480, () => {});
  map.generateMipmaps = false;
  map.minFilter = THREE.LinearFilter;
  const ctx = map.image.getContext('2d');
  mesh(parent, shell([
    [2.84, 2.16, .34, 0], [2.81, 2.13, .33, .045],
    [2.68, 2.01, .31, .09], [2.35, 1.76, .31, .13], [1.75, 1.27, .26, .16], [.9, .65, .16, .18],
  ]), new THREE.MeshBasicMaterial({ map }), 0, 2.36, 1.015);

  let last;
  function draw(x, y, expression, key, message) {
    const state = message || [x, y, expression, key].join(':');
    if (last === state) return;
    last = state;
    ctx.drawImage(surface.image, 0, 0);
    ctx.fillStyle = '#ff741a';
    ctx.shadowColor = '#ff510069';
    ctx.shadowBlur = 20;
    if (message) {
      writeMessage(ctx, message);
    } else if (key) {
      ctx.font = 'bold ' + (key.length > 1 ? 120 : 250) + 'px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(key, 320, 251);
    } else {
      ctx.save();
      ctx.translate(x * 6, y * 3);
      const h = expression === 'blink' ? 26 : 106;
      for (const eye of [243, 397]) {
        if (expression === 'happy') {
          for (let i = -2; i <= 2; i++) ctx.fillRect(eye - 14 + i * 22, 126 + Math.abs(i) * 21, 29, 34);
        } else if (expression === 'wink' && eye === 397) {
          for (let i = -2; i <= 2; i++) ctx.fillRect(350 + Math.abs(i) * 25, 155 + i * 21, 46, 26);
        } else ctx.fillRect(eye - 23, 167 - h / 2, 46, h);
      }
      ctx.restore();
      ctx.fillRect(241, 338, 158, 36);
      for (const [i, w, h] of [[0, 44, 41], [1, 50, 33], [2, 51, 32], [3, 55, 31]]) {
        const px = 134 + i * 30, py = 240 + i * 26;
        ctx.fillRect(px, py, w, h);
        ctx.fillRect(640 - px - w, py, w, h);
      }
    }
    ctx.shadowBlur = 0;
    map.needsUpdate = true;
  }
  surface.dispose();
  return { draw };
}
