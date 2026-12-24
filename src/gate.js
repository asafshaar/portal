import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { PATH, WIDTH } from './wordmark.js';

// Units are metres. The opening is 2R wide, straight up to SPRING, then a half circle.
const R = 2, SPRING = 3.7, DEPTH = 1.3, TOP = SPRING + R;
const button = document.getElementById('gate');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const span = (a, b) => a + rnd() * (b - a);

function canvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  return c;
}
function tex(c, metres, srgb) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (metres) t.repeat.set(1 / metres, 1 / metres);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function speckle(g, w, h, n, max, dark, light) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = rnd() < 0.5 ? dark : light;
    g.globalAlpha = rnd() * 0.16;
    g.beginPath();
    g.ellipse(rnd() * w, rnd() * h, span(0.6, max), span(0.6, max * 0.6), rnd() * 3, 0, 7);
    g.fill();
  }
  g.globalAlpha = 1;
}

function stone() {
  const S = 2048, rows = 14, rh = S / rows, blocks = [];
  for (let r = 0; r < rows; r++) {
    const n = 6 + Math.floor(rnd() * 3), cuts = [];
    for (let i = 0; i < n; i++) cuts.push((i + span(-0.2, 0.2) + (r % 2) / 2) * S / n);
    cuts.forEach((x, i) => blocks.push([x, r * rh, (i < n - 1 ? cuts[i + 1] : cuts[0] + S) - x, rh, rnd()]));
  }
  const paint = (g, base, face) => {
    g.fillStyle = base; g.fillRect(0, 0, S, S);
    for (const [x, y, w, h, v] of blocks) for (const o of [-S, 0, S]) {
      g.fillStyle = face(v); g.beginPath();
      g.roundRect(x + o + 4, y + 4, w - 8, h - 8, 9); g.fill();
    }
  };
  const color = canvas(S, S, g => {
    paint(g, '#5d5a58', v => `hsl(${32 + v * 12} ${10 + v * 10}% ${62 + v * 13}%)`);
    speckle(g, S, S, 16000, 9, '#4b4540', '#fff6e2');
  });
  const bump = canvas(S, S, g => {
    paint(g, '#000', v => `hsl(0 0% ${58 + v * 26}%)`);
    speckle(g, S, S, 22000, 8, '#000', '#fff');
  });
  return { map: tex(color, 7, true), bumpMap: tex(bump, 7) };
}
function planks() {
  const S = 1024, n = 8, w = S / n;
  const run = (g, base, line, a, b) => {
    for (let i = 0; i < n; i++) {
      g.fillStyle = base(rnd()); g.fillRect(i * w, 0, w, S);
      for (let k = 0; k < 60; k++) {
        g.strokeStyle = rnd() < 0.5 ? a : b; g.globalAlpha = rnd() * 0.22; g.lineWidth = span(0.5, 2.5);
        const x = i * w + rnd() * w, d = span(-5, 5);
        g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + d, S / 3, x - d, S / 1.5, x, S); g.stroke();
      }
      g.globalAlpha = 1; g.fillStyle = line; g.fillRect(i * w - 3, 0, 6, S);
    }
  };
  return {
    map: tex(canvas(S, S, g => run(g, v => `hsl(${194 + v * 6} ${62 - v * 8}% ${29 + v * 7}%)`, '#07222d', '#06303f', '#6fb3c2')), 2, true),
    bumpMap: tex(canvas(S, S, g => run(g, () => '#aaa', '#000', '#444', '#fff')), 2),
  };
}

// The mark: a gate that is also the letter shin. One half sits on each door leaf.
function markHalf(side) {
  const p = [], a = 66 * Math.PI / 180, X = x => side * (50 - x) / 100, Y = y => (92.5 - y) / 100;
  const at = (x, y) => p.push(new THREE.Vector2(X(x), Y(y)));
  at(50, 92.5); at(7.5, 92.5);
  for (let i = 0; i <= 24; i++) at(50 - 42.5 * Math.cos(a * i / 24), 48 - 42.5 * Math.sin(a * i / 24));
  for (let i = 24; i >= 0; i--) at(50 - 29.5 * Math.cos(a * i / 24), 48 - 29.5 * Math.sin(a * i / 24));
  at(20.5, 79.5); at(43.5, 79.5); at(43.5, 40); at(50, 40);
  return new THREE.Shape(p);
}

function start() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  button.append(renderer.domElement);
  document.documentElement.classList.add('live');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 120);
  const add = (geo, mat, parent = scene) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // Sky and ground
  const sky = canvas(4, 512, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, 0, h);
    [[0, '#6f9bb8'], [0.4, '#a9c3c6'], [0.62, '#ffe3a6'], [0.8, '#ffc983'], [1, '#f2a566']].forEach(s => l.addColorStop(...s));
    g.fillStyle = l; g.fillRect(0, 0, w, h);
  });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(70, 22), new THREE.MeshBasicMaterial({ map: tex(sky, 0, true), toneMapped: false }));
  back.position.set(0, 8, -26); scene.add(back);

  const st = stone();
  const wallMat = new THREE.MeshStandardMaterial({ ...st, bumpScale: 5, roughness: 0.95 });
  const pave = new THREE.MeshStandardMaterial({ map: st.map.clone(), bumpMap: st.bumpMap.clone(), bumpScale: 1.5, roughness: 0.8, color: '#c9c2b8' });
  pave.map.repeat.set(9, 9); pave.bumpMap.repeat.set(9, 9);
  const ground = add(new THREE.PlaneGeometry(64, 64), pave);
  ground.rotation.x = -Math.PI / 2;

  // Wall with the arched opening
  const wall = new THREE.Shape([[-26, 0], [-R, 0]].map(p => new THREE.Vector2(...p)));
  wall.lineTo(-R, SPRING); wall.absarc(0, SPRING, R, Math.PI, 0, true);
  wall.lineTo(R, 0); wall.lineTo(26, 0); wall.lineTo(26, 16); wall.lineTo(-26, 16);
  add(new THREE.ExtrudeGeometry(wall, { depth: DEPTH, bevelEnabled: false, curveSegments: 48 }), wallMat).position.z = -DEPTH;

  // Dressed stones round the opening
  const cut = (shape, depth) => {
    const m = dressed.clone();
    m.color.setHSL(0.1, 0.22, span(0.8, 1));
    add(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 6 }), m).position.z = -0.12;
  };
  const plain = (base, n) => tex(canvas(1024, 1024, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speckle(g, w, h, n, 8, '#4b4540', '#fff6e2'); }), 3, base !== '#888');
  const dressed = new THREE.MeshStandardMaterial({ map: plain('#d3c6b2', 5000), bumpMap: plain('#888', 7000), bumpScale: 5, roughness: 0.92 });
  const N = 15, gap = 0.012;
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N + gap, b = Math.PI * (i + 1) / N - gap, key = i === 7;
    const s = new THREE.Shape();
    s.absarc(0, SPRING, R + 0.03, a, b, false);
    s.absarc(0, SPRING, R + (key ? 1.12 : i % 2 ? 0.72 : 0.86), b, a, true);
    cut(s, key ? 0.34 : 0.24);
  }
  for (const side of [-1, 1]) for (let i = 0, y = 0; i < 7; i++, y += SPRING / 7) {
    const x = R + 0.03, w = i % 2 ? 0.6 : 1, h = SPRING / 7 - 0.05;
    cut(new THREE.Shape([[x, y + 0.025], [x + w, y + 0.025], [x + w, y + h], [x, y + h]].map(([u, v]) => new THREE.Vector2(side * u, v))), 0.24);
  }

  // Door leaves
  const wood = new THREE.MeshStandardMaterial({ ...planks(), bumpScale: 4, roughness: 0.62 });
  const iron = new THREE.MeshStandardMaterial({ color: '#1b2229', roughness: 0.5, metalness: 0.45 });
  const brass = new THREE.MeshStandardMaterial({ color: '#f0b04c', roughness: 0.34, metalness: 0.3, emissive: '#5a3205', emissiveIntensity: 0.5 });
  const leaves = [-1, 1].map(side => {
    const g = new THREE.Group();
    g.position.set(side * R, 0, -DEPTH + 0.1);
    scene.add(g);
    const inner = new THREE.Group();
    inner.position.x = -side * R;
    g.add(inner);
    const e = 0.007, r = R - 0.02, s = new THREE.Shape();
    s.moveTo(side * e, 0.03); s.lineTo(side * r, 0.03); s.lineTo(side * r, SPRING);
    for (let i = 1; i <= 32; i++) { const a = i / 32 * Math.PI / 2; s.lineTo(side * Math.max(e, r * Math.cos(a)), SPRING + r * Math.sin(a)); }
    add(new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: false }), wood, inner);
    const stud = new THREE.SphereGeometry(0.045, 12, 8);
    for (const y of [0.45, 1.75, 4.62]) {
      const w = y > SPRING ? Math.sqrt(r * r - (y - SPRING) ** 2) - 0.06 : r - 0.04;
      const bar = add(new THREE.BoxGeometry(w, 0.17, 0.05), iron, inner);
      bar.position.set(side * (w / 2 + 0.03), y, 0.18);
      for (let k = 0; k < 6; k++) add(stud, iron, inner).position.set(side * (0.16 + k * (w - 0.26) / 5), y, 0.21);
    }
    const ring = add(new THREE.TorusGeometry(0.15, 0.025, 10, 32), brass, inner);
    ring.position.set(side * 0.3, 1.36, 0.23);
    add(new THREE.SphereGeometry(0.05, 14, 10), brass, inner).position.set(side * 0.3, 1.52, 0.22);
    const m = add(new THREE.ExtrudeGeometry(markHalf(side), { depth: 0.035, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.012, bevelSegments: 2 }), brass, inner);
    m.scale.set(2.3, 2.3, 1.6); m.position.set(side * 0.012, 2.2, 0.17);
    return { g, side };
  });

  // The logo waiting behind the doors
  const logo = new THREE.Group();
  const ink = new THREE.MeshBasicMaterial({ color: '#123a4c', toneMapped: false, side: THREE.DoubleSide });
  for (const side of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.ShapeGeometry(markHalf(side)), ink);
    m.scale.setScalar(2.35); m.position.y = 0.95; logo.add(m);
  }
  const k = 3.05 / WIDTH;
  const svg = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${PATH}"/></svg>`);
  for (const p of svg.paths) {
    const m = new THREE.Mesh(new THREE.ShapeGeometry(p.toShapes(), 10), ink);
    m.scale.set(k, -k, 1); m.position.set(-1.525, 0.3, 0); logo.add(m);
  }
  logo.position.set(0, 1.55, -3.6);
  scene.add(logo);

  // Light: cool evening in front, low sun behind
  scene.add(new THREE.HemisphereLight('#9db9dc', '#4a4656', 1.15));
  const moon = new THREE.DirectionalLight('#c3d4f2', 2);
  moon.position.set(-5, 9, 13);
  const sun = new THREE.DirectionalLight('#ffc46e', 7);
  sun.position.set(-3.2, 7.2, -15);
  sun.target.position.set(0.6, 0, 3);
  for (const [l, s] of [[moon, 9], [sun, 9]]) {
    l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.03;
    Object.assign(l.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 40 });
    scene.add(l, l.target);
  }
  const spill = new THREE.PointLight('#ffb866', 0, 14, 1.6);
  spill.position.set(0, 2.4, 1.6); scene.add(spill);
  const halo = canvas(256, 256, g => {
    const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, 'rgba(255,214,140,1)'); r.addColorStop(0.45, 'rgba(255,180,95,.35)'); r.addColorStop(1, 'rgba(255,160,80,0)');
    g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  });
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(halo, 0, true), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true }));
  glow.position.set(0, 2.9, 0.6); glow.scale.set(11, 11, 1); scene.add(glow);

  // Dust in the light
  const D = 220, pos = new Float32Array(D * 3), home = [];
  for (let i = 0; i < D; i++) home.push([span(-1.9, 2.4), span(0.1, 5), span(-3.5, 5), rnd() * 7, span(0.3, 1)]);
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ map: tex(halo, 0, true), color: '#ffdca0', size: 0.055, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  dust.frustumCulled = false; scene.add(dust);

  let dist = 14;
  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w * h > 2.5e6 ? 1.25 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const t = Math.tan(camera.fov * Math.PI / 360);
    dist = Math.max(7.5 / 2 / t, 5.4 / 2 / (t * camera.aspect));
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();

  let from = 0, to = calm ? 1 : 0, at = -1e9, mx = 0, my = 0, cx = 0, cy = 0;
  const DUR = 5200;
  const ease = x => x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2;
  const value = now => {
    const x = Math.min(1, Math.max(0, (now - at) / (calm ? 1 : DUR * Math.max(0.35, Math.abs(to - from)))));
    return from + (to - from) * ease(x);
  };
  const go = target => { const n = performance.now(); from = value(n); to = target; at = n; };
  button.addEventListener('click', () => go(to ? 0 : 1));
  if (!calm) addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; });

  function frame(now) {
    const o = value(now), s = calm ? 0 : now / 1000;
    for (const { g, side } of leaves) g.rotation.y = -side * 1.53 * o;
    cx += (mx - cx) * 0.04; cy += (my - cy) * 0.04;
    const d = dist * (1.04 - 0.14 * o);
    camera.position.set(cx * 1.1, 2.1 - cy * 0.35, d);
    camera.lookAt(cx * 0.15, 3, 0);
    spill.intensity = 26 * o;
    glow.material.opacity = 0.24 * o;
    dust.material.opacity = 0.85 * o;
    home.forEach(([x, y, z, p, v], i) => {
      pos[i * 3] = x + Math.sin(s * 0.25 * v + p) * 0.35;
      pos[i * 3 + 1] = (y + s * 0.05 * v) % 5;
      pos[i * 3 + 2] = z + Math.cos(s * 0.2 * v + p) * 0.35;
    });
    dustGeo.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  }
  frame(performance.now());
  renderer.domElement.classList.add('on');
  if (!calm) setTimeout(() => { if (!to && !from) go(1); }, 1500);
  renderer.setAnimationLoop(frame);
}

try { start(); } catch (e) { document.documentElement.classList.remove('live'); console.warn(e); }
