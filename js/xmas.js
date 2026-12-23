// A Very GOOD® Christmas (/xmas): GOOD® CRATE Nº004 · IM WEEWY SOWWY. The items (each on a white model, sealed)
// with their odds, the countdown to 4 December, the SOWWY set (the completionist bonus) and, once
// it's open, the crate itself: ARE YOU SURE?, the reel and the reveal. The roll happens on the server
// (POST /api/crate { action: 'open', crate: 4 }); before OPEN the server refuses it. (From js/dynamics-open.js.)
(() => {
  const meOnce = () => (window.__goodMe ||= fetch('/api/me').then((r) => (r.ok ? r.json() : { user: null })).catch(() => ({ user: null })));
  const $ = (id) => document.getElementById(id);
  const btn = $('open'), again = $('again'), wallet = $('wallet'), drop = $('drop');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));   // the unboxing plays for everyone
  const coin = '<span class="coin" aria-hidden="true"></span>';
  const TIER = { chase: 'THE CHASE', scarf: 'SCARF®', rare: 'RARE', core: 'COMMON' };
  const tm = (c) => c.split('/').map((p) => (/[™®ⓤ]/.test(p) ? p : `${p}™`)).join('/');   // colour names take ™ (GOOD® BLUE keeps its ®)
  const pct = (p) => `${Math.round(p * 10) / 10}%`;
  const HEX = { RUBY: '#9e1030', FOREST: '#2f4a33', ALBATROSS: '#e4e6e8', 'NIGHT HOUR': '#1c2340', 'ROSE QUARTZ': '#f7cac9', SERENITY: '#92a8d1',
    'ELECTRIC TANGERINE': '#ff7a1a', 'GOOD® BLUE': '#0000ff', LEATHER: '#6b3f26', 'AFTER HOURS': '#14141b', MARSHMALLOW: '#f7f2ea', COCOA: '#5a3a2a',
    'ECRU TWILL': '#ddd2b8', MERLOT: '#6e1f2e', SPRINGSTEEN: '#37baf7', VOLT: '#c8ff2e', 'IM WEEWY SOWWY': ['#92a8d1', '#f7cac9'], "I'M SOWWY": ['#f7cac9', '#92a8d1'] };
  const dots = (color) => {
    const span = document.createElement('span'); span.className = 'xm-dots';
    for (const part of color.split('/')) for (const h of [].concat(HEX[part.replace(/[™®]$/, '').replace(/™$/, '')] || [])) { const i = document.createElement('i'); i.style.background = h; span.append(i); }
    return span;
  };
  let me = null, table = [], price = 5, open = false, opensAt = 0, state = 'idle', sureT;

  // Each piece on a white model (sealed: api/_locked/c4-look-*.enc, served scrambled, drawn to canvas;
  // never an image URL). Lazy: fetched when the canvas comes near the screen.
  const lookId = (id) => `c4-look-${String(id).replace(/^c4-/, '')}`;
  const bmps = new Map();
  const bitmap = (id) => {
    if (!bmps.has(id)) bmps.set(id, (async () => {
      for (let i = 0; i < 3; i++) {
        const r = await fetch(`/api/outfit?id=${encodeURIComponent(id)}`, { cache: 'no-store' });
        if (r.ok) {
          const { k, d } = await r.json();
          const kb = Uint8Array.from(atob(k), (c) => c.charCodeAt(0));
          return createImageBitmap(new Blob([Uint8Array.from(atob(d), (c, j) => c.charCodeAt(0) ^ kb[j % kb.length])]));
        }
        if (r.status < 500) break;
        await wait(600 * (i + 1));
      }
      throw new Error('unavailable');
    })());
    return bmps.get(id);
  };
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { seen.unobserve(e.target); paint(e.target); } }), { rootMargin: '400px' });
  const paint = (cv) => bitmap(cv.dataset.look).then((b) => { cv.width = b.width; cv.height = b.height; const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(b, 0, 0); cv.classList.remove('gi-wait'); }).catch(() => {});
  function look(cv, id, now) {
    cv.dataset.look = lookId(id); cv.width = 420; cv.height = 640; cv.classList.add('gi-wait');
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    if (now) paint(cv); else seen.observe(cv);
    return cv;
  }

  // ---- 01 THE ITEMS ----
  function card(it) {
    const f = document.createElement('figure'); f.className = `xm-item xm-t-${it.tier}`;
    f.innerHTML = '<canvas aria-hidden="true"></canvas><figcaption><span class="p"></span><span class="c"></span><span class="r"></span></figcaption>';
    f.querySelector('.p').textContent = it.name;
    f.querySelector('.c').replaceChildren(dots(it.color), ' ', tm(it.color));
    f.querySelector('.r').textContent = `${pct(it.pct)} · ${TIER[it.tier]}`;
    look(f.querySelector('canvas'), it.id);
    if (me && (me.unlocks || []).includes(it.unlock)) f.classList.add('xm-own');
    return f;
  }
  function drawItems() {
    const of = (t) => table.filter((i) => i.tier === t);
    $('itemsChase').replaceChildren(...of('chase').map(card));
    $('itemsScarf').replaceChildren(...of('scarf').map(card));
    $('itemsRare').replaceChildren(...of('rare').map(card));
    $('itemsCore').replaceChildren(...of('core').map(card));
    $('itemsCount').textContent = `${table.length} PIECES · ODDS PER CRATE`;
  }
  // ---- 02 THE ODDS: one row per tier and chance ----
  function drawOdds() {
    const rows = [];
    for (const t of ['chase', 'scarf', 'rare', 'core']) {
      const byPct = new Map();
      for (const it of table.filter((i) => i.tier === t)) byPct.set(it.pct, [...(byPct.get(it.pct) || []), it]);
      for (const [p, its] of [...byPct].sort((a, b) => a[0] - b[0])) {
        const tr = document.createElement('tr');
        const what = its.map((i) => `${i.name} ${tm(i.color)}`).join(' · ');
        tr.innerHTML = '<td></td><td></td><td></td>';
        tr.children[0].textContent = TIER[t];
        tr.children[1].textContent = what;
        tr.children[2].textContent = `${pct(p)} EACH · ${pct(p * its.length)}`;
        rows.push(tr);
      }
    }
    $('odds').replaceChildren(...rows);
  }
  // ---- the SOWWY set (completionist bonus) ----
  function drawSet() {
    const un = new Set((me && me.unlocks) || []);
    const fig = (item, name, color, have) => {
      const f = document.createElement('figure');
      f.innerHTML = '<canvas aria-hidden="true"></canvas><figcaption><b></b><span class="c"></span><span class="h"></span></figcaption>';
      f.querySelector('b').textContent = name;
      f.querySelector('.c').textContent = color;
      if (me && have != null) { f.querySelector('.h').textContent = have ? 'YOU HAVE IT ✓' : 'NOT YET'; if (have) f.querySelector('.h').className = 'h xm-have'; }
      look(f.querySelector('canvas'), item.id);
      return f;
    };
    const op = (c) => Object.assign(document.createElement('span'), { className: 'xm-op', textContent: c });
    const pair = (two, ...kids) => { const d = document.createElement('div'); d.className = `xm-pair${two ? ' xm-two' : ''}`; d.append(...kids); return d; };
    const haveOld = un.has('shirt-ii-im-sowwy') || un.has('shirt-im-sowwy'), haveNew = un.has('c4-shirt-ii-im-weewy-sowwy');
    $('setRow').replaceChildren(
      pair(false,
        fig({ id: 'shirt-ii-im-sowwy' }, 'SHIRT® II · Nº001', "I'M SOWWY™", haveOld), op('+'),
        fig({ id: 'c4-shirt-ii-im-weewy-sowwy' }, 'SHIRT® II · Nº004', 'IM WEEWY SOWWY™', haveNew)),
      Object.assign(op('='), { className: 'xm-op xm-eq' }),
      pair(true,
        fig({ id: 'c4-doubbie-ii-sowwy-weewy' }, 'DOUBBIE® II', "I'M SOWWY™/IM WEEWY SOWWY™", me ? un.has('c4-doubbie-ii-sowwy-weewy') : null),
        fig({ id: 'c4-doubbie-ii-weewy-sowwy' }, 'DOUBBIE® II', "IM WEEWY SOWWY™/I'M SOWWY™", me ? un.has('c4-doubbie-ii-weewy-sowwy') : null)));
  }

  // ---- the countdown to 4 December ----
  const pad = (n) => String(n).padStart(2, '0');
  function tick() {
    const ms = opensAt - Date.now();
    if (ms <= 0 && !open) { setTimeout(reload, 3000); return; }   // the server decides; ask again shortly
    if (open) {
      $('timerTag').textContent = 'OPEN NOW';
      $('count').className = 'xm-count xm-live'; $('count').textContent = 'The crate is open. Merry Christmas.';
      return;
    }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, sec = Math.floor(ms / 1e3) % 60;
    const b = $('count').querySelectorAll('b'); [d, h, m, sec].forEach((v, i) => { b[i].textContent = pad(v); });
    setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
  }

  // ---- 03 THE CRATE ----
  function drawButton() {
    clearTimeout(sureT);
    btn.classList.toggle('xm-sure', state === 'sure');
    if (!open) { btn.disabled = true; btn.textContent = 'UNLOCKS 4 DECEMBER'; wallet.innerHTML = me ? `${me.name} · YOU HAVE ${coin}${me.coins} GOOD® COINS · SAVE UP: 5 A CRATE` : '<a href="/account">SIGN IN</a> TO COLLECT GOOD® COINS BEFORE IT OPENS'; return; }
    if (!me) { btn.disabled = false; btn.textContent = 'SIGN IN TO OPEN'; wallet.innerHTML = '<a href="/account">SIGN IN</a> TO COLLECT GOOD® COINS AND OPEN THE CRATE'; return; }
    wallet.innerHTML = `${me.name} · YOU HAVE ${coin}${me.coins} GOOD® COINS`;
    if (state === 'busy') { btn.disabled = true; btn.textContent = 'OPENING…'; return; }
    if (me.coins < price) { btn.disabled = true; btn.textContent = `NEED ${price} GOOD® COINS`; wallet.innerHTML += ' · SAVE NEW FITS IN MAKER®: +10 EACH, 4 A DAY'; return; }
    btn.disabled = false;
    if (state === 'sure') {
      btn.textContent = 'ARE YOU SURE?';
      wallet.innerHTML = `OPENING COSTS ${coin}${price} GOOD® COINS. CLICK AGAIN TO OPEN.`;
      sureT = setTimeout(() => { state = 'idle'; drawButton(); }, 5000);
      return;
    }
    btn.textContent = `OPEN THE CRATE · ${price} GOOD® COINS`;
  }
  function reelCard(it) {
    const c = document.createElement('div'); c.className = `xm-reel-card xm-t-${it.tier}`;
    const cv = document.createElement('canvas'); c.append(look(cv, it.id, true));
    const n = document.createElement('span'); n.className = 'mono'; n.textContent = `${it.name} ${tm(it.color)}`; c.append(n);
    return c;
  }
  function weighted(pool) {
    const total = pool.reduce((a, t) => a + t.pct, 0);
    let r = Math.random() * total;
    for (const t of pool) { r -= t.pct; if (r < 0) return t; }
    return pool[pool.length - 1];
  }
  function bezier(x1, y1, x2, y2) {
    const c = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
    return (p) => { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (c(x1, x2, mid) < p) lo = mid; else hi = mid; } return c(y1, y2, (lo + hi) / 2); };
  }
  async function spin(winnerId) {
    const reel = $('reel'), strip = $('strip');
    reel.hidden = false;
    const N = 60, WIN = 50;
    const cards = Array.from({ length: N }, (_, i) => (i === WIN ? table.find((t) => t.id === winnerId) : weighted(table)));
    strip.replaceChildren(...cards.map(reelCard));
    strip.style.transform = 'translateX(0)';
    await new Promise(requestAnimationFrame);
    const card = strip.children[WIN], step = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
    const jitter = (Math.random() - 0.5) * card.offsetWidth * 0.7;
    const x = -(card.offsetLeft + card.offsetWidth / 2 - reel.clientWidth / 2 + jitter);
    // frame by frame from the clock, so Android's "Remove animations" can't skip the roll
    const ease = bezier(0.1, 0.55, 0.08, 1), DUR = 6200, t0 = performance.now();
    let lastIdx = -1;
    await new Promise((done) => {
      const step1 = (now) => {
        const p = Math.max(0, Math.min(1, (now - t0) / DUR)), m = x * ease(p);
        strip.style.transform = `translateX(${m}px)`;
        const idx = Math.round((reel.clientWidth / 2 - m - card.offsetWidth / 2) / step);
        if (idx !== lastIdx && strip.children[idx]) { strip.children[lastIdx]?.classList.remove('xm-under'); strip.children[idx].classList.add('xm-under'); lastIdx = idx; }
        if (p < 1) requestAnimationFrame(step1); else done();
      };
      requestAnimationFrame(step1);
    });
    strip.children[lastIdx]?.classList.remove('xm-under');
    card.classList.add('xm-won');
    await wait(900);
  }
  async function openCrate() {
    state = 'busy'; drawButton(); again.disabled = true;
    const r = await fetch('/api/crate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'open', crate: 4 }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      state = 'idle'; again.disabled = false;
      if (typeof j.coins === 'number') me.coins = j.coins;
      drawButton();
      wallet.innerHTML = j.error === 'coins' ? `NOT ENOUGH GOOD® COINS. YOU HAVE ${coin}${me.coins}.` : j.error === 'not_open' ? 'NOT YET: IT UNLOCKS 4 DECEMBER.' : j.error === 'signed_out' ? 'SIGN IN FIRST.' : 'COULDN’T OPEN IT. TRY AGAIN.';
      return;
    }
    const roll = j.roll, item = table.find((t) => t.id === roll.item) || roll;
    if (window.XmasCrate && drop.hidden) { $('crate3d').scrollIntoView({ behavior: 'smooth', block: 'center' }); window.XmasCrate.open(); await wait(window.XmasCrate.duration + 200); }   // the present opens first
    drop.hidden = false; document.body.classList.add('xm-dropping');
    $('got').hidden = true; $('dropTag').textContent = 'OPENING…';
    await spin(roll.item);
    await wait(400);
    $('reel').hidden = true;
    $('dropTag').textContent = 'YOU UNBOXED';
    look($('gotFig'), item.id, true);
    $('gotName').replaceChildren(item.name, Object.assign(document.createElement('span'), { className: 'xm-got-c', textContent: tm(item.color) }));
    $('wear').href = GoodItems.wearHref(item) || '/';   // this piece, on your fit
    $('wear').hidden = !GoodItems.wearHref(item);
    $('gotSerial').textContent = roll.serial;
    $('gotMeta').innerHTML = `${TIER[item.tier]} · ${pct(item.pct)} · ADDED TO MY INVENTORY® AND UNLOCKED IN MAKER®${roll.dup ? ` · YOU ALREADY HAD ONE: +${roll.refund} ${coin} REFUNDED` : ''}`;
    if ((j.achievements || []).length) $('gotMeta').innerHTML += j.achievements.map((a) => `<br><b class="xm-ach">★ ACHIEVEMENT UNLOCKED: ${a.name}</b>`).join('');
    if ((j.bonus || []).length) $('gotMeta').innerHTML += `<br><b class="xm-ach">★ THE SOWWY SET IS COMPLETE: ${j.bonus.map((b) => `${b.name} ${tm(b.color)}`).join(' AND ')} UNLOCKED IN MAKER®</b>`;
    $('gotMeta').innerHTML += `<br><b>${coin}${j.coins} GOOD® COINS REMAINING</b>`;
    window.GoodProgress && GoodProgress.refresh();
    $('got').hidden = false;
    me.coins = j.coins;
    window.GoodNav?.update(me);
    window.__goodMe = null; meOnce().then((m) => { me = m.user || me; drawSet(); drawItems(); });   // the SOWWY set and YOURS marks follow the pull
    state = 'idle'; drawButton(); again.disabled = false;
    again.textContent = me.coins >= price ? `OPEN ANOTHER · ${price} GOOD® COINS` : `NEED ${price} GOOD® COINS`;
    again.disabled = me.coins < price;
  }

  btn.onclick = () => {
    if (!open) return;
    if (!me) { location.href = '/account'; return; }
    if (state === 'idle') { state = 'sure'; drawButton(); return; }
    if (state === 'sure') openCrate();
  };
  again.onclick = () => { if (state === 'idle') openCrate(); };
  const close = () => { if (state === 'busy') return; drop.hidden = true; document.body.classList.remove('xm-dropping'); window.XmasCrate?.reset(); };
  $('dropClose').onclick = close;
  drop.addEventListener('click', (e) => { if (e.target === drop) close(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drop.hidden) close(); });

  function reload() {
    return Promise.all([fetch('/api/crate?crate=4', { cache: 'no-store' }).then((r) => r.json()), meOnce()]).then(([c, m]) => {
      table = c.items || []; price = c.price || 5; open = !!c.open; opensAt = Date.parse(c.opensAt) || Date.parse('2026-12-04T00:00:00-05:00');
      me = m.user;
      drawItems(); drawOdds(); drawSet(); drawButton(); tick();
    }).catch(() => { wallet.textContent = 'THE CRATE IS RESTING. TRY AGAIN SOON.'; });
  }
  reload();
})();

// Snow, falling softly behind the whole page (one fixed canvas; it rests while the tab is hidden).
(() => {
  const cv = document.createElement('canvas'); cv.className = 'xm-snow'; cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  const x = cv.getContext('2d'); let W, H, flakes = [], last = 0;
  const size = () => {
    const dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({ length: Math.round(W * H / 11000) }, () => ({ x: Math.random() * W, y: Math.random() * H, v: 14 + Math.random() * 30, d: Math.random() * 6, z: Math.random() < 0.2 ? 3 : Math.random() < 0.5 ? 2 : 1.5 }));
  };
  size(); addEventListener('resize', size);
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    x.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.v * dt; f.x += Math.sin(now / 1400 + f.d) * 0.25;
      if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      x.fillStyle = `rgba(255,255,255,${f.z > 2 ? 0.8 : 0.55})`; x.fillRect(f.x, f.y, f.z, f.z);
    }
    if (!document.hidden) requestAnimationFrame(tick);
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = performance.now(); requestAnimationFrame(tick); } });
  requestAnimationFrame(tick);
})();
