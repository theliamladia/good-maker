// A Very GOOD® Christmas (/xmas): the intro. A snowy night; Santa Claus, in GOOD® BLUE, drives the GOOD® BLUE
// sleigh across the sky behind four reindeer, leaving a trail of sparkle. Then the title and the line, and
// the night lifts to the page. Pixel art drawn to one canvas, frame by frame from the clock (not CSS
// animation, so Android's "Remove animations" can't skip it). It plays for everyone; SKIP is always there.
(() => {
  const intro = document.getElementById('intro'), cv = document.getElementById('sky'), title = document.getElementById('introTitle');
  if (!intro || !cv) return;
  const x = cv.getContext('2d');
  const C = { blue: '#0000ff', suit: '#1f1fff', hi: '#4d4dff', white: '#ffffff', alb: '#e4e6e8', chrome: '#c9ced6', skin: '#f2c9a0',
    cheek: '#e8a0a0', ink: '#14141b', gold: '#ffd92e', ruby: '#9e1030', elk: '#7a5638', bison: '#4a3326', peyote: '#c4b294', ecru: '#ece4d2', night: '#1c2340' };
  const R = (c, ...r) => [c, r];   // a colour and rects [x, y, w, h, ...]

  // Sprites, in sprite pixels, facing right. Each is a list of [colour, [x, y, w, h, x, y, w, h, ...]].
  const SLEIGH = [
    R(C.ruby, 5, 2, 7, 10), R(C.alb, 7, 2, 3, 1, 8, 3, 1, 1),                     // the sack, tied in ALBATROSS
    R(C.blue, 2, 6, 6, 7, 4, 12, 23, 6, 26, 9, 4, 7, 28, 7, 3, 3),               // the hull, high back, front curl
    R(C.hi, 5, 13, 21, 1, 3, 7, 1, 5),                                          // highlight
    R(C.white, 2, 6, 6, 1, 4, 12, 22, 1, 28, 7, 3, 1),                           // trim
    R(C.alb, 6, 15, 19, 1),
    R(C.chrome, 8, 18, 1, 2, 22, 18, 1, 2, 3, 20, 29, 1, 31, 18, 1, 2, 30, 19, 1, 1),   // runners
    // Santa Claus, in GOOD® BLUE with white fur
    R(C.suit, 12, 4, 8, 8, 13, -4, 6, 3, 19, 6, 4, 2),
    R(C.white, 12, 11, 8, 1, 13, -1, 6, 1, 19, -3, 2, 2, 13, 1, 7, 5, 22, 6, 1, 2),
    R(C.skin, 14, 0, 5, 1), R(C.cheek, 18, 1, 1, 1), R(C.ink, 17, 0, 1, 1, 12, 9, 8, 1, 23, 6, 1, 2), R(C.gold, 16, 9, 1, 1),
  ];
  const DEER = (leg) => [
    R(C.elk, 2, 6, 13, 5, 13, 3, 3, 5, 15, 2, 4, 4, 14, 2, 1, 1),
    R(C.peyote, 4, 10, 9, 1), R(C.white, 1, 6, 2, 2), R(C.bison, 18, 4, 2, 2), R(C.ink, 16, 3, 1, 1),
    R(C.ecru, 15, 0, 1, 2, 17, 0, 1, 2, 14, 0, 1, 1, 18, 0, 1, 1),                 // antlers
    R(C.blue, 13, 7, 3, 1), R(C.gold, 14, 8, 1, 1),                              // a GOOD® BLUE collar and a bell
    leg ? R(C.elk, 14, 11, 1, 1, 15, 12, 1, 1, 12, 11, 1, 1, 12, 12, 1, 1, 4, 11, 1, 1, 3, 12, 1, 1, 6, 11, 1, 1, 6, 12, 1, 1)
        : R(C.elk, 13, 11, 1, 2, 11, 11, 1, 2, 5, 11, 1, 2, 3, 11, 1, 2),
    leg ? R(C.bison, 16, 13, 1, 1, 13, 13, 1, 1, 2, 13, 1, 1, 5, 13, 1, 1) : R(C.bison, 13, 13, 1, 1, 11, 13, 1, 1, 5, 13, 1, 1, 3, 13, 1, 1),
  ];
  const DEERS = [DEER(0), DEER(1)];
  const draw = (sp, ox, oy, s) => { for (const [c, r] of sp) { x.fillStyle = c; for (let i = 0; i < r.length; i += 4) x.fillRect(Math.round(ox + r[i] * s), Math.round(oy + r[i + 1] * s), Math.ceil(r[i + 2] * s), Math.ceil(r[i + 3] * s)); } };

  let W = 0, H = 0, s = 3, stars = [], snow = [], trail = [];
  const rnd = (a, b) => a + Math.random() * (b - a);
  function size() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    s = Math.max(2.6, Math.min(6, W / 230));   // a phone still sees the team clearly
    stars = Array.from({ length: Math.round(W * H / 9000) }, () => ({ x: rnd(0, W), y: rnd(0, H * 0.7), p: rnd(0, 6) }));
    snow = Array.from({ length: Math.round(W * H / 6000) }, () => ({ x: rnd(0, W), y: rnd(0, H), v: rnd(18, 55), d: rnd(0, 6), z: Math.random() < 0.25 ? 2 : 1 }));
  }
  size(); addEventListener('resize', size);

  const TEAM = 36 + 4 * 22;   // the sleigh, then four reindeer: the team's width in sprite pixels
  const FLY = 5600, TITLE = 4300, END = 9200;
  let t0 = null, last = 0, done = false;
  const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
  function frame(now) {
    if (done) return;
    if (t0 == null) { t0 = now; last = now; }
    const t = now - t0, dt = Math.min(0.05, (now - last) / 1000); last = now;
    // the night
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.night); g.addColorStop(1, '#0a0f3a');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (const st of stars) { x.fillStyle = `rgba(255,255,255,${0.35 + 0.3 * Math.sin(t / 600 + st.p)})`; x.fillRect(st.x, st.y, 2, 2); }
    // the moon, in ALBATROSS
    const mr = Math.min(W, H) * 0.07, mx = W * 0.8, my = H * 0.2;
    x.fillStyle = 'rgba(228,230,232,.12)'; x.beginPath(); x.arc(mx, my, mr * 1.7, 0, 7); x.fill();
    x.fillStyle = C.alb; x.beginPath(); x.arc(mx, my, mr, 0, 7); x.fill();
    // the team: across the sky, climbing a little, bobbing
    const p = Math.min(1, t / FLY), tw = TEAM * s;
    const ox = -tw + ease(p) * (W + tw * 1.15), oy = H * 0.44 - p * H * 0.14 + Math.sin(t / 380) * s * 3;
    if (p < 1) {
      for (let i = 0; i < 4; i++) {
        const dx = ox + (36 + i * 22) * s, dy = oy + 3 * s + Math.sin(t / 260 + i * 1.3) * s * 1.5;
        x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = Math.max(1, s / 2);
        x.beginPath(); x.moveTo(ox + 23 * s, oy + 7 * s); x.lineTo(dx + 14 * s, dy + 7.5 * s); x.stroke();   // the reins
        draw(DEERS[(Math.floor(t / 170) + i) % 2], dx, dy, s);
      }
      draw(SLEIGH, ox, oy, s);
      for (let k = 0; k < 3; k++) trail.push({ x: ox + rnd(2, 10) * s, y: oy + rnd(17, 21) * s, a: 1, c: Math.random() < 0.3 ? C.gold : C.white, z: Math.random() < 0.3 ? 2 : 1 });
    }
    for (const q of trail) { q.a -= dt * 0.9; q.y += dt * 12; if (q.a > 0) { x.globalAlpha = q.a; x.fillStyle = q.c; x.fillRect(q.x, q.y, s * q.z / 1.5, s * q.z / 1.5); } }
    x.globalAlpha = 1; trail = trail.filter((q) => q.a > 0);
    // snow
    x.fillStyle = 'rgba(255,255,255,.85)';
    for (const f of snow) { f.y += f.v * dt; f.x += Math.sin(t / 900 + f.d) * 0.3; if (f.y > H) { f.y = -4; f.x = rnd(0, W); } x.fillRect(f.x, f.y, f.z * 2, f.z * 2); }
    // the title, then the night lifts
    title.style.opacity = String(Math.max(0, Math.min(1, (t - TITLE) / 900)));
    if (t > END) intro.style.opacity = String(Math.max(0, 1 - (t - END) / 700));
    if (t > END + 700) return finish();
    requestAnimationFrame(frame);
  }
  function finish() {
    if (done) return; done = true;
    intro.hidden = true; document.body.classList.remove('intro');
  }
  document.getElementById('skip').onclick = finish;
  addEventListener('keydown', (e) => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish(); });
  // ?still=<ms> draws one frame and stops there (for the share image and checks)
  const still = +new URLSearchParams(location.search).get('still');
  if (still) { t0 = performance.now() - still; requestAnimationFrame((n) => { t0 = n - still; frame(n); done = true; }); }
  else requestAnimationFrame(frame);
  window.GoodXmasIntro = { finish };
})();
