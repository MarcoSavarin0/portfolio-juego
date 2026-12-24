import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const item = new THREE.Mesh(geometry, material);
  item.position.set(x, y, z);
  parent.add(item);
  return item;
}

export function group(parent, x, y, z) {
  const part = new THREE.Group();
  part.position.set(x, y, z);
  parent.add(part);
  return part;
}

export function enamel(color, roughness = .56) {
  return new THREE.MeshStandardMaterial({ color, roughness });
}

export function box(parent, material, w, h, d, r, x, y, z) {
  return mesh(parent, new RoundedBoxGeometry(w, h, d, r > .12 ? 5 : 2, r), material, x, y, z);
}

export function tube(parent, material, points, radius) {
  const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  return mesh(parent, new THREE.TubeGeometry(path, 48, radius, 10, false), material);
}

export function texture(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

// A stack of rounded rectangular contours, from the outside in. The z offsets
// form the bevel around the CRT and the slight curvature of the glass.
export function shell(rings, cap = true) {
  const positions = [], uvs = [], indices = [];
  const [width, height] = rings[0];
  const segments = 10;
  const count = 4 * (segments + 1);
  for (const [w, h, r, z] of rings) {
    const start = positions.length / 3;
    for (let i = 0; i < count; i++) {
      const corner = Math.floor(i / (segments + 1));
      const a = (corner + (i % (segments + 1)) / segments) * Math.PI / 2;
      const x = (corner === 0 || corner === 3 ? 1 : -1) * (w / 2 - r) + r * Math.cos(a);
      const y = (corner < 2 ? 1 : -1) * (h / 2 - r) + r * Math.sin(a);
      positions.push(x, y, z);
      uvs.push(x / width + .5, y / height + .5);
      if (start) {
        const j = start + i, k = start + (i + 1) % count;
        indices.push(j - count, k - count, j, k - count, k, j);
      }
    }
  }
  if (cap) {
    const end = positions.length / 3;
    for (let i = end - count + 1; i < end - 1; i++) indices.push(end - count, i, i + 1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.computeVertexNormals();
  return geometry;
}

// Soft contact shadows, local to each object. No shadow maps or post-processing.
export function shadow(parent, x, z, width, depth, radius, strength = .48) {
  const map = texture(256, 256, ctx => {
    ctx.fillStyle = '#37200f';
    for (const blur of [18, 5]) {
      ctx.filter = 'blur(' + blur + 'px)';
      ctx.globalAlpha = blur === 18 ? .85 : .65;
      ctx.beginPath();
      ctx.roundRect(48, 48, 160, 160, radius);
      ctx.fill();
    }
  });
  const mat = new THREE.MeshBasicMaterial({ map, transparent: true, opacity: strength, depthWrite: false });
  mesh(parent, new THREE.PlaneGeometry(width * 1.6, depth * 1.6), mat, x, 0, z).rotation.x = -Math.PI / 2;
}

// Polished steel reflects long, bright strips of studio light.
export function steel() {
  const matcap = texture(256, 256, ctx => {
    const gradient = ctx.createLinearGradient(0, 76, 256, 165);
    for (const [pos, color] of [
      [0, '#51473c'], [.1, '#ecdfc9'], [.24, '#fff'], [.3, '#6d6864'], [.45, '#3e3832'],
      [.48, '#cdc3b4'], [.56, '#fff'], [.7, '#b2afae'], [.78, '#4f4946'], [.94, '#e3d6be'], [1, '#fff'],
    ]) gradient.addColorStop(pos, color);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
  });
  return new THREE.MeshMatcapMaterial({ matcap });
}
