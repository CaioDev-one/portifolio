(() => {
  'use strict';

  const canvas = document.getElementById('hero-art');
  if (!canvas) return;

  let context;
  try { context = canvas.getContext('2d', { alpha: true }); } catch (_) { return; }
  if (!context) return;

  const toggle = document.getElementById('motion-toggle');
  const label = document.getElementById('motion-label');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2;
  const rings = 208;
  const strands = 28;
  const vertices = [];
  const faces = [];
  const projected = [];
  const visibleFaces = [];
  const palettes = { silver: [], blue: [] };
  let width = 1;
  let height = 1;
  let pixelRatio = 1;
  let frame = 0;
  let lastTime = 0;
  let lastPaint = 0;
  let elapsed = 0;
  let inView = true;
  let enabled = !reducedMotion.matches;
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

  const normalize = (x, y, z) => {
    const length = Math.hypot(x, y, z) || 1;
    return [x / length, y / length, z / length];
  };

  // A continuous trefoil, wrapped in many fine longitudinal metal filaments.
  // The closed tube is shaded before its strands, so crossings have real depth.
  for (let ring = 0; ring <= rings; ring += 1) {
    const t = ring / rings * TAU;
    const ct = Math.cos(2 * t);
    const st = Math.sin(2 * t);
    const c3 = Math.cos(3 * t);
    const s3 = Math.sin(3 * t);
    const radius = 1.88 + 0.62 * c3;
    const center = [radius * ct, radius * st, 0.92 * s3];
    const tangent = normalize(
      -1.86 * s3 * ct - 2 * radius * st,
      -1.86 * s3 * st + 2 * radius * ct,
      2.76 * c3
    );
    const dot = ct * tangent[0] + st * tangent[1];
    const normal = normalize(
      ct - dot * tangent[0],
      st - dot * tangent[1],
      -dot * tangent[2]
    );
    const binormal = [
      tangent[1] * normal[2] - tangent[2] * normal[1],
      tangent[2] * normal[0] - tangent[0] * normal[2],
      tangent[0] * normal[1] - tangent[1] * normal[0]
    ];

    for (let strand = 0; strand < strands; strand += 1) {
      const angle = strand / strands * TAU + 0.35 * Math.sin(3 * t);
      const cosine = Math.cos(angle);
      const sine = Math.sin(angle);
      const nx = normal[0] * cosine + binormal[0] * sine;
      const ny = normal[1] * cosine + binormal[1] * sine;
      const nz = normal[2] * cosine + binormal[2] * sine;
      const thickness = 0.34;
      vertices.push({
        x: center[0] + thickness * nx,
        y: center[1] + thickness * ny,
        z: center[2] + thickness * nz,
        nx, ny, nz
      });
      projected.push({ x: 0, y: 0, z: 0, wx: 0, wy: 0, nx: 0, ny: 0, nz: 0 });
    }
  }

  for (let ring = 0; ring < rings; ring += 1) {
    for (let strand = 0; strand < strands; strand += 1) {
      const next = (strand + 1) % strands;
      faces.push({
        a: ring * strands + strand,
        b: (ring + 1) * strands + strand,
        c: (ring + 1) * strands + next,
        d: ring * strands + next,
        blue: strand < 6 || strand === 19,
        cross: ring % 8 === 0,
        depth: 0,
        shade: 0
      });
    }
  }

  for (let index = 0; index < 64; index += 1) {
    const value = index / 63;
    palettes.silver.push({
      fill: `rgb(${Math.round(16 + value * 28)},${Math.round(21 + value * 34)},${Math.round(28 + value * 43)})`,
      wire: `rgba(${Math.round(137 + value * 108)},${Math.round(151 + value * 101)},${Math.round(170 + value * 85)},${0.43 + value * 0.54})`,
      cross: `rgba(204,225,246,${0.13 + value * 0.18})`
    });
    palettes.blue.push({
      fill: `rgb(${Math.round(7 + value * 18)},${Math.round(26 + value * 38)},${Math.round(48 + value * 76)})`,
      wire: `rgba(${Math.round(45 + value * 88)},${Math.round(125 + value * 83)},${Math.round(232 + value * 23)},${0.68 + value * 0.32})`,
      cross: `rgba(135,202,255,${0.21 + value * 0.22})`
    });
  }

  function paint() {
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);

    const pitch = 0.73 + pointer.y * 0.12;
    const yaw = -0.17 + elapsed * 0.055 + pointer.x * 0.19;
    const roll = -0.39 + Math.sin(elapsed * 0.12) * 0.065;
    const cx = Math.cos(pitch), sx = Math.sin(pitch);
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cz = Math.cos(roll), sz = Math.sin(roll);
    const scale = Math.min(width, height) * 0.135;
    const camera = 8.6;
    const centerX = width * 0.5;
    const centerY = height * 0.49;

    // One rotation matrix is shared by positions and surface normals.
    const m00 = cz * cy;
    const m01 = cz * sy * sx - sz * cx;
    const m02 = cz * sy * cx + sz * sx;
    const m10 = sz * cy;
    const m11 = sz * sy * sx + cz * cx;
    const m12 = sz * sy * cx - cz * sx;
    const m20 = -sy;
    const m21 = cy * sx;
    const m22 = cy * cx;

    for (let i = 0; i < vertices.length; i += 1) {
      const v = vertices[i];
      const p = projected[i];
      const x = m00 * v.x + m01 * v.y + m02 * v.z;
      const y = m10 * v.x + m11 * v.y + m12 * v.z;
      const z = m20 * v.x + m21 * v.y + m22 * v.z;
      const perspective = camera / (camera - z);
      p.wx = x;
      p.wy = y;
      p.x = centerX + x * perspective * scale;
      p.y = centerY + y * perspective * scale;
      p.z = z;
      p.nx = m00 * v.nx + m01 * v.ny + m02 * v.nz;
      p.ny = m10 * v.nx + m11 * v.ny + m12 * v.nz;
      p.nz = m20 * v.nx + m21 * v.ny + m22 * v.nz;
    }

    visibleFaces.length = 0;
    for (const face of faces) {
      const a = projected[face.a];
      const c = projected[face.c];
      const nx = (a.nx + c.nx) * 0.5;
      const ny = (a.ny + c.ny) * 0.5;
      const nz = (a.nz + c.nz) * 0.5;
      const facing = -nx * (a.wx + c.wx) * 0.5 - ny * (a.wy + c.wy) * 0.5 + nz * (camera - (a.z + c.z) * 0.5);
      if (facing <= 0) continue;
      const diffuse = Math.max(0, -nx * 0.45 - ny * 0.58 + nz * 0.68);
      const edge = Math.pow(Math.max(0, 1 - nz), 2) * 0.24;
      face.depth = (a.z + c.z) * 0.5;
      face.shade = Math.min(63, Math.round((diffuse * 0.82 + edge + 0.05) * 63));
      visibleFaces.push(face);
    }
    visibleFaces.sort((a, b) => a.depth - b.depth);

    context.lineJoin = 'round';
    context.lineCap = 'round';
    context.lineWidth = width < 400 ? 0.48 : 0.62;

    for (const face of visibleFaces) {
      const a = projected[face.a];
      const b = projected[face.b];
      const c = projected[face.c];
      const d = projected[face.d];
      const colors = (face.blue ? palettes.blue : palettes.silver)[face.shade];
      context.beginPath();
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.lineTo(c.x, c.y);
      context.lineTo(d.x, d.y);
      context.closePath();
      context.fillStyle = colors.fill;
      context.fill();

      context.beginPath();
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.strokeStyle = colors.wire;
      context.stroke();

      if (face.cross) {
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(d.x, d.y);
        context.strokeStyle = colors.cross;
        context.stroke();
      }
    }
  }

  function canAnimate() {
    return enabled && inView && !document.hidden;
  }

  function animate(time) {
    frame = 0;
    if (!canAnimate()) { lastTime = 0; return; }
    if (time - lastPaint >= 1000 / 30) {
      const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.08) : 0;
      elapsed += delta;
      pointer.x += (pointer.targetX - pointer.x) * 0.065;
      pointer.y += (pointer.targetY - pointer.y) * 0.065;
      lastTime = time;
      lastPaint = time;
      paint();
    }
    frame = window.requestAnimationFrame(animate);
  }

  function syncAnimation() {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    if (canAnimate()) frame = window.requestAnimationFrame(animate);
    if (label) label.textContent = enabled ? 'Pausar movimento' : 'Ativar movimento';
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(enabled));
      toggle.setAttribute('aria-label', enabled ? 'Pausar movimento da escultura' : 'Ativar movimento da escultura');
    }
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    paint();
  }

  if (toggle) toggle.addEventListener('click', () => {
    enabled = !enabled;
    syncAnimation();
  });

  const onMotionPreference = () => {
    enabled = !reducedMotion.matches;
    pointer.targetX = 0;
    pointer.targetY = 0;
    syncAnimation();
    if (!enabled) paint();
  };
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', onMotionPreference);
  else if (reducedMotion.addListener) reducedMotion.addListener(onMotionPreference);

  canvas.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches || !enabled) return;
    const bounds = canvas.getBoundingClientRect();
    pointer.targetX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
    pointer.targetY = (event.clientY - bounds.top) / bounds.height * 2 - 1;
  }, { passive: true });
  canvas.addEventListener('pointerleave', () => {
    pointer.targetX = 0;
    pointer.targetY = 0;
  }, { passive: true });
  document.addEventListener('visibilitychange', syncAnimation);

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize, { passive: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      syncAnimation();
    }, { rootMargin: '80px' }).observe(canvas);
  }

  resize();
  syncAnimation();
})();
