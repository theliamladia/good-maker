// A Very GOOD® Christmas (/xmas): the GOOD® CRATE Nº004 in 3D. A present in GOOD® BLUE (16×16 pixel faces,
// a little shading in the weave), tied with an ALBATROSS™ ribbon and a bow on the lid, snow settled on top,
// the lid tipped back on its hinge, Nº004 pieces folded inside. Their textures come scrambled from /api/outfit and are decoded
// straight to pixels. Drag to turn. window.XmasCrate.open() plays the opening (a shake, the lid swings back, the
// pieces rise), .reset() puts the lid back; js/xmas.js drives both. Driven from the clock, so it plays for
// everyone (only the idle bob and turn rest for reduced motion). (From js/dynamics-crate.js.)
(() => {
  const canvas = document.getElementById('crate3d');
  if (!canvas || !window.THREE) return;
  const T = window.THREE;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Pixel textures ----------
  const tex = (c) => { const t = new T.CanvasTexture(c); t.magFilter = T.NearestFilter; t.minFilter = T.NearestFilter; t.colorSpace = T.SRGBColorSpace; return t; };
  const px = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); return c; };
  let seed = 25; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);   // the same box every visit
  const blue = (k) => `rgb(0,0,${Math.round(255 * k)})`;
  const alb = (k) => `rgb(${Math.round(228 * k)},${Math.round(230 * k)},${Math.round(232 * k)})`;

  // A face of the box: GOOD® BLUE with a faint weave, the ribbon down the middle (and across, on the lid).
  function face({ ribbon = true, cross = false, inner = false } = {}) {
    return px(16, 16, (x) => {
      for (let y = 0; y < 16; y++) for (let i = 0; i < 16; i++) {
        let k = inner ? 0.42 + rnd() * 0.05 : 0.9 + rnd() * 0.1;
        if (!inner && (i + y) % 4 === 0) k *= 0.94;
        x.fillStyle = blue(k); x.fillRect(i, y, 1, 1);
      }
      if (inner) return;
      x.fillStyle = blue(0.7);                                   // the box edge
      x.fillRect(0, 0, 16, 1); x.fillRect(0, 15, 16, 1); x.fillRect(0, 0, 1, 16); x.fillRect(15, 0, 1, 16);
      const band = (horiz) => { for (let j = 0; j < 16; j++) for (let w = 6; w < 10; w++) { x.fillStyle = alb(w === 6 || w === 9 ? 0.86 : 0.97 + rnd() * 0.03); horiz ? x.fillRect(j, w, 1, 1) : x.fillRect(w, j, 1, 1); } };
      if (ribbon) band(false);
      if (cross) band(true);
    });
  }

  // ---------- Scene ----------
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(32, 1, 1, 400);
  camera.position.set(0, 36, 60); camera.lookAt(0, 5, 0);
  scene.add(new T.AmbientLight(0xffffff, 1.35));
  const key = new T.DirectionalLight(0xffffff, 2); key.position.set(30, 50, 40); scene.add(key);
  const rim = new T.DirectionalLight(0xb8c4ff, 1); rim.position.set(-40, 20, -30); scene.add(rim);

  const root = new T.Group(); scene.add(root);
  const mat = (c, extra = {}) => new T.MeshLambertMaterial({ map: tex(c), ...extra });
  const solid = (c) => new T.MeshLambertMaterial({ color: c });

  // The box: open, 16 units a side, walls 1 thick.
  const crate = new T.Group(); root.add(crate);
  const side = face(), inside = face({ inner: true }), floor = face({ ribbon: false });
  const wall = (w, h, d, x, y, z) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), [mat(side), mat(side), mat(inside), mat(floor), mat(side), mat(side)]);
    m.position.set(x, y, z); crate.add(m); return m;
  };
  wall(16, 16, 1, 0, 0, 7.5); wall(16, 16, 1, 0, 0, -7.5); wall(1, 16, 14, 7.5, 0, 0); wall(1, 16, 14, -7.5, 0, 0); wall(14, 1, 14, 0, -7.5, 0);
  for (const [w, h, x, z, ry] of [[14, 15, 0, 6.99, Math.PI], [14, 15, 0, -6.99, 0], [14, 15, 6.99, 0, -Math.PI / 2], [14, 15, -6.99, 0, Math.PI / 2]]) {
    const p = new T.Mesh(new T.PlaneGeometry(w, h), mat(inside)); p.position.set(x, 0.5, z); p.rotation.y = ry; crate.add(p);
  }

  // The lid: a shallow box with the ribbon crossing it, the bow on top and snow dusted over it. Hinged at the
  // back edge, so it sits tipped back with the pieces peeking out.
  const hinge = new T.Group(); hinge.position.set(0, 8, -8.5); crate.add(hinge);
  const lidGroup = new T.Group(); lidGroup.position.set(0, 1.1, 8.5); hinge.add(lidGroup);
  const lidSide = px(16, 16, (x) => { for (let y = 0; y < 16; y++) for (let i = 0; i < 16; i++) { x.fillStyle = (i >= 6 && i < 10) ? alb(0.95) : blue(0.86 + rnd() * 0.08); x.fillRect(i, y, 1, 1); } });
  lidGroup.add(new T.Mesh(new T.BoxGeometry(17, 2.2, 17), [mat(lidSide), mat(lidSide), mat(face({ cross: true })), mat(inside), mat(lidSide), mat(lidSide)]));
  const ribbonMat = solid(0xe4e6e8), knotMat = solid(0xd0d3d7), snowMat = solid(0xffffff);
  for (const [x, y, z, w, h, d, m] of [
    [-2.6, 2.3, 0, 4, 2.4, 1.4, ribbonMat], [2.6, 2.3, 0, 4, 2.4, 1.4, ribbonMat],     // the bow's loops
    [-3.9, 3.2, 0, 1.4, 1.2, 1.4, ribbonMat], [3.9, 3.2, 0, 1.4, 1.2, 1.4, ribbonMat],
    [0, 1.9, 0, 1.6, 1.8, 1.6, knotMat],                                             // the knot
    [-1.4, 1.5, 1.6, 1, 0.6, 2.6, ribbonMat], [1.4, 1.5, 1.6, 1, 0.6, 2.6, ribbonMat], // the tails
  ]) { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); lidGroup.add(b); }
  // snow: a soft dusting over the lid (thin, a little deeper toward the corners), the ribbon left clear
  seed = 7;
  for (let i = -7.5; i <= 7.5; i += 1) for (let j = -7.5; j <= 7.5; j += 1) {
    if (Math.abs(i) < 2.5 || Math.abs(j) < 2.5) continue;
    const corner = Math.min(Math.abs(i), Math.abs(j)) > 5, r = rnd();
    if (r < (corner ? 0.15 : 0.45)) continue;
    const h = 0.18 + rnd() * 0.22 + (corner ? 0.2 : 0);
    const sn = new T.Mesh(new T.BoxGeometry(1, h, 1), snowMat); sn.position.set(i, 1.1 + h / 2, j); lidGroup.add(sn);
  }
  const lidOpen = 1.05; hinge.rotation.x = -lidOpen;

  // ---------- The pieces inside (Nº004) ----------
  function faceCanvas(img, ox, oy, w, d, h, which, over) {
    const R = { top: [ox + d, oy, w, d], bottom: [ox + d + w, oy, w, d], right: [ox, oy + d, d, h], front: [ox + d, oy + d, w, h], left: [ox + d + w, oy + d, d, h], back: [ox + 2 * d + w, oy + d, w, h] }[which];
    return px(R[2], R[3], (x) => {
      x.putImageData(new ImageData(new Uint8ClampedArray(img.data), 64, 64), -R[0], -R[1]);
      if (over) {
        const c = document.createElement('canvas'); c.width = c.height = 64; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(img.data), 64, 64), 0, 0);
        x.drawImage(c, R[0] + over[0], R[1] + over[1], R[2], R[3], 0, 0, R[2], R[3]);
      }
    });
  }
  function part(img, ox, oy, w, d, h, over) {
    const f = (s) => mat(faceCanvas(img, ox, oy, w, d, h, s, over), { transparent: true, alphaTest: 0.5 });
    return new T.Mesh(new T.BoxGeometry(w, h, d), [f('left'), f('right'), f('top'), f('bottom'), f('front'), f('back')]);
  }
  const pieces = new T.Group(); crate.add(pieces);
  const pixels = (bmp) => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.drawImage(bmp, 0, 0); return x.getImageData(0, 0, 64, 64); };
  async function locked(id) {
    for (let i = 0; i < 3; i++) {
      const r = await fetch(`/api/outfit?id=${id}`, { cache: 'no-store' });
      if (r.ok) {
        const { k, d } = await r.json();
        const kb = Uint8Array.from(atob(k), (c) => c.charCodeAt(0));
        const bmp = await createImageBitmap(new Blob([Uint8Array.from(atob(d), (c, j) => c.charCodeAt(0) ^ kb[j % kb.length])]));
        const img = pixels(bmp); bmp.close(); return img;
      }
      if (r.status < 500) break;
      await new Promise((ok) => setTimeout(ok, 600 * (i + 1)));
    }
    throw new Error('unavailable');
  }
  const torsoOf = (img) => part(img, 16, 16, 8, 4, 12, [0, 16]);
  function pantsOf(img) {
    const g = new T.Group();
    const r = part(img, 0, 16, 4, 4, 12, [0, 16]); r.position.x = -2; g.add(r);
    const l = part(img, 16, 48, 4, 4, 12, [-16, 0]); l.position.x = 2; g.add(l);
    return g;
  }
  const ITEMS = [
    { id: 'c4-goodie-im-weewy-sowwy-classic', pos: [0.4, 7.2, 0.6], rot: [-0.12, 0.15, -0.14] },
    { id: 'c4-doubbie-ii-ruby-albatross-classic', pos: [-3.6, 5.2, -2.8], rot: [-0.25, -0.35, 0.32] },
    { id: 'c4-shirt-ii-forest-ruby-classic', pos: [3.8, 4.4, 3.2], rot: [0.32, 0.4, -0.42] },
    { id: 'c4-rugby-electric-tangerine-good-blue-classic', pos: [-4.2, 4.4, 3.6], rot: [0.38, -0.5, 0.42] },
    { id: 'c4-goodie-forest-ruby-classic', pos: [4.4, 5.6, -3.2], rot: [-0.3, 0.6, -0.38] },
    { id: 'c4-mosaic-springsteen-ruby', bottom: true, pos: [-9.7, 3.2, 0.5], rot: [0, -Math.PI / 2, 0.06] },     // over the left wall
    { id: 'c4-cord-volt', bottom: true, pos: [9.7, 3.6, -0.5], rot: [0, Math.PI / 2, -0.06] },          // over the right wall
  ];
  for (const it of ITEMS) {
    locked(it.id).then((img) => { const t = it.bottom ? pantsOf(img) : torsoOf(img); t.position.set(...it.pos); t.rotation.set(...it.rot); pieces.add(t); }).catch(() => {});
  }

  // ---------- Size, drag to turn, open ----------
  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.position.z = w / h < 0.9 ? 88 : 74;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', size); size();
  if (window.ResizeObserver) new ResizeObserver(size).observe(canvas);

  let rotY = -0.55, vel = 0, drag = null;
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, r: rotY }; canvas.setPointerCapture(e.pointerId); const h = document.getElementById('crateHint'); if (h) h.style.opacity = 0; });
  canvas.addEventListener('pointermove', (e) => { if (!drag) return; const nr = drag.r + (e.clientX - drag.x) * 0.01; vel = nr - rotY; rotY = nr; });
  const end = () => { drag = null; };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);

  // The opening: a shake, the lid swings back, the pieces rise. 1.4 s, for everyone.
  let opening = 0, closing = 0, rise = 0;
  window.XmasCrate = {
    open() { opening = performance.now(); closing = 0; },
    reset() { if (opening) { closing = performance.now(); opening = 0; } },
    duration: 1400,
  };

  let seen = true;
  if (window.IntersectionObserver) new IntersectionObserver((es) => { seen = es.some((e) => e.isIntersecting); }).observe(canvas);
  let last = performance.now();
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!seen && !opening && !closing) return;
    if (!drag) { vel *= 0.92; rotY += vel; if (!reduce && Math.abs(vel) < 0.002) rotY += dt * 0.18; }
    root.rotation.y = rotY;
    const t = now / 1000;
    if (opening) {
      const p = Math.min(1, (now - opening) / 1400), e = 1 - (1 - p) ** 3;
      crate.rotation.z = p < 0.35 ? Math.sin(now / 22) * 0.04 * (1 - p / 0.35) : 0;
      hinge.rotation.x = -(lidOpen + e * 0.75); rise = e * 7;
    } else if (closing) {
      const p = Math.min(1, (now - closing) / 600);
      hinge.rotation.x = -(lidOpen + (1 - p) * 0.75); rise = (1 - p) * 7; crate.rotation.z = 0;
      if (p >= 1) closing = 0;
    } else if (!reduce) hinge.rotation.x = -(lidOpen + Math.sin(t * 2.2) * 0.04);   // the lid breathes
    pieces.position.y = rise + (reduce ? 0 : Math.sin(t * 1.6) * 0.25);
    root.position.y = reduce ? 0 : Math.sin(t * 0.9) * 0.6;
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);
})();
