// GOOD® CRATE: the odds, the coins, ARE YOU SURE?, and the reveal. The roll
// itself happens on the server (/api/crate); this page only shows the result.
(() => {
  // One /api/me per page load, shared by every script that needs it.
  const meOnce = () => (window.__goodMe ||= fetch('/api/me').then((r) => (r.ok ? r.json() : { user: null })).catch(() => ({ user: null })));
  const $ = (id) => document.getElementById(id);
  const btn = $('open'), wallet = $('wallet'), again = $('again'), wrap = $('dropWrap'), closeX = $('dropClose');
  // The unboxing plays for everyone, like Nº002 and Nº003: Android's "remove animations" setting asks
  // for reduced motion, and skipping the reel there meant the result just appeared with no roll.
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let me = null, table = [], price = 5, refund = 2, state = 'idle', sureT, sureAt = 0;

  const TIER = { gold: 'GOLD ROLL', ticket: 'SECRET', rare: 'RARE', runway: 'RUNWAY®' };
  const pct = (p) => `${p < 1 ? p.toFixed(1) : String(p).replace(/\.0$/, '')}%`;
  const coin = '<span class="coin" aria-hidden="true"></span>';

  function drawNav() {
    window.GoodNav?.update(me);
  }
  function drawButton() {
    clearTimeout(sureT);
    btn.classList.toggle('cr-sure', state === 'sure');
    // The ✕ does nothing while the reel runs, so it says so.
    closeX.disabled = state === 'busy'; closeX.setAttribute('aria-disabled', String(state === 'busy'));
    if (!me) { btn.disabled = false; btn.textContent = 'SIGN IN TO OPEN'; wallet.innerHTML = 'SIGN IN WITH YOUR EMAIL TO GET GOOD® COINS.'; return; }
    wallet.innerHTML = `YOU HAVE ${coin}${me.coins} GOOD® COINS`;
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

  // CONTAINS: every piece, flat, with its odds per crate.
  function drawContents() {
    const row = $('contents');
    row.replaceChildren(...table.map((it) => {
      const card = document.createElement('div');
      card.className = `cr-card cr-t-${it.tier}`;
      card.innerHTML = `<canvas class="cr-card-fig${it.bottom ? ' cr-fig-b' : ''}${it.id === 'golden-ticket' ? ' cr-fig-t' : ''}" aria-hidden="true"></canvas>
        <span class="cr-card-n"></span><span class="cr-card-c mono"></span>
        <span class="cr-card-r mono"><b>${pct(it.pct)}</b> ${TIER[it.tier]}${it.chase ? ' · THE CHASE' : ''}</span>`;
      card.querySelector('.cr-card-n').textContent = it.name;
      card.querySelector('.cr-card-c').textContent = it.color;
      GoodItems.draw(it, card.querySelector('canvas')).catch(() => {});
      return card;
    }));
  }

  async function openCrate() {
    state = 'busy'; drawButton(); again.disabled = true;
    // A dropped connection (fetch rejects) gets the same TRY AGAIN as a server error.
    const r = await fetch('api/crate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'open' }) }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    if (!r || !r.ok) {
      state = 'idle'; again.disabled = false;
      if (typeof j.coins === 'number') me.coins = j.coins;
      drawButton();
      if (!wrap.hidden) again.focus();
      wallet.innerHTML = j.error === 'coins' ? `NOT ENOUGH GOOD® COINS. YOU HAVE ${coin}${me.coins}.` : j.error === 'signed_out' ? 'SIGN IN FIRST.' : 'COULDN’T OPEN IT. TRY AGAIN.';
      return;
    }
    const roll = j.roll, item = table.find((t) => t.id === roll.item) || roll;
    window.GoodCrate && GoodCrate.open();
    await wait(900);
    const drop = $('drop'); show(); drop.className = 'cr-drop';
    $('got').hidden = true; $('gold').hidden = true;
    $('dropTag').textContent = 'OPENING…';
    // The reel, like a Counter-Strike case: the I'M SOWWY pieces hide behind one ★ GOLD card.
    const main = table.filter((t) => t.tier !== 'gold');
    const goldPct = table.filter((t) => t.tier === 'gold').reduce((a, t) => a + t.pct, 0);
    await spin([...main, { id: 'GOLD', name: '★ GOLD ROLL', color: "I'M SOWWY", tier: 'gold', pct: goldPct }], roll.gold ? 'GOLD' : roll.item);
    if (roll.gold) {
      $('dropTag').textContent = '★ GOLD ROLL ★';
      drop.className = 'cr-drop cr-t-gold';
      await wait(600);
      await spin(table.filter((t) => t.tier === 'gold'), roll.item);
    }
    await wait(500);
    $('reel').hidden = true;
    drop.className = `cr-drop cr-t-${roll.tier}`;
    $('dropTag').textContent = roll.tier === 'ticket' ? 'YOU FOUND' : 'YOU UNBOXED';
    const fig = $('gotFig'); fig.className = `cr-got-fig${item.bottom ? ' cr-fig-b' : ''}${roll.item === 'golden-ticket' ? ' cr-fig-t' : ''}`;
    GoodItems.draw(item, fig).catch(() => {});
    $('gotName').innerHTML = ''; $('gotName').append(item.name + ' ', Object.assign(document.createElement('span'), { textContent: item.color }));
    $('wear').href = GoodItems.wearHref(item) || '/';   // this piece, on your fit
    $('wear').hidden = !GoodItems.wearHref(item);
    $('gotSerial').textContent = roll.serial;
    $('gotMeta').innerHTML = `${TIER[roll.tier]} · ${pct(item.pct)} · ADDED TO MY INVENTORY®${roll.dup ? ` · YOU ALREADY HAD ONE: +${roll.refund} ${coin} REFUNDED` : ''}`;
    if ((j.achievements || []).length) $('gotMeta').innerHTML += j.achievements.map((a) => `<br><b class="cr-ach">★ ACHIEVEMENT UNLOCKED: ${a.name}</b>`).join('');
    $('gotMeta').innerHTML += `<br><b class="cr-left">${coin}${j.coins} GOOD® COINS REMAINING</b>`;   // what's left after this one
    window.GoodProgress && GoodProgress.refresh();
    $('got').hidden = false;
    me.coins = j.coins; drawNav();
    state = 'idle'; drawButton();
    closeX.focus();
    again.textContent = me.coins >= price ? `OPEN ANOTHER · ${price} GOOD® COINS` : `NEED ${price} GOOD® COINS`;
    again.disabled = me.coins < price;
    setTimeout(() => window.GoodCrate && GoodCrate.reset(), 2500);
  }

  // One reel: a strip of ~60 cards, filler weighted by the odds, the winner at
  // card 50; it scrolls, slows like a case opening and stops under the marker.
  function reelCard(it) {
    const c = document.createElement('div');
    c.className = `cr-reel-card cr-t-${it.tier}`;
    if (it.id === 'GOLD') c.innerHTML = '<span class="cr-reel-star">★</span>';
    else { const cv = document.createElement('canvas'); c.append(cv); GoodItems.draw(it, cv).catch(() => {}); }
    const n = document.createElement('span'); n.className = 'cr-reel-n'; n.textContent = it.id === 'GOLD' ? '★ GOLD ROLL' : `${it.name} ${it.color}`;
    c.append(n);
    return c;
  }
  function weighted(pool) {
    const total = pool.reduce((a, t) => a + t.pct, 0);
    let r = Math.random() * total;
    for (const t of pool) { r -= t.pct; if (r < 0) return t; }
    return pool[pool.length - 1];
  }
  // cubic-bezier(x1, y1, x2, y2) as a function of progress 0..1 (the case-opening slow-down).
  function bezier(x1, y1, x2, y2) {
    const c = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
    return (p) => { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (c(x1, x2, mid) < p) lo = mid; else hi = mid; } return c(y1, y2, (lo + hi) / 2); };
  }
  async function spin(pool, winnerId) {
    const reel = $('reel'), strip = $('strip');
    reel.hidden = false;
    const N = 60, WIN = 50;
    const cards = Array.from({ length: N }, (_, i) => (i === WIN ? pool.find((t) => t.id === winnerId) : weighted(pool)));
    strip.replaceChildren(...cards.map(reelCard));
    strip.style.transform = 'translateX(0)';
    await new Promise(requestAnimationFrame);
    const card = strip.children[WIN], step = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
    const jitter = (Math.random() - 0.5) * card.offsetWidth * 0.7;
    const x = -(card.offsetLeft + card.offsetWidth / 2 - reel.clientWidth / 2 + jitter);
    // Driven frame by frame from the clock (not the browser's animation engine): Android's "Remove
    // animations" can end CSS/Web Animations instantly, and then the item just popped up with no roll.
    const ease = bezier(0.1, 0.55, 0.08, 1), DUR = 6200, t0 = performance.now();
    let lastIdx = -1;
    await new Promise((done) => {
      const tick = (now) => {
        const p = Math.max(0, Math.min(1, (now - t0) / DUR)), m = x * ease(p);
        strip.style.transform = `translateX(${m}px)`;
        const idx = Math.round((reel.clientWidth / 2 - m - card.offsetWidth / 2) / step);
        if (idx !== lastIdx && strip.children[idx]) { strip.children[lastIdx]?.classList.remove('cr-under'); strip.children[idx].classList.add('cr-under'); lastIdx = idx; }
        if (p < 1) requestAnimationFrame(tick); else done();
      };
      requestAnimationFrame(tick);
    });
    strip.children[lastIdx]?.classList.remove('cr-under');
    card.classList.add('cr-won');
    await wait(900);
  }

  // The result is a modal (same as Nº002): OPEN ANOTHER inside it skips ARE YOU SURE? (you just did).
  again.onclick = () => { if (state === 'idle') openCrate(); };
  // While it's open the page behind doesn't scroll, and focus starts in the dialog and stays there.
  const show = () => {
    wrap.hidden = false; document.documentElement.classList.add('cr-lock');
    if (!wrap.contains(document.activeElement) || document.activeElement.disabled) $('drop').focus();
  };
  const close = () => { if (state !== 'busy') { wrap.hidden = true; document.documentElement.classList.remove('cr-lock'); btn.focus(); } };
  closeX.onclick = close;
  wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
  addEventListener('keydown', (e) => {
    if (wrap.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key !== 'Tab') return;
    const f = [...wrap.querySelectorAll('button, a[href]')].filter((el) => !el.disabled && el.offsetParent);
    const first = f[0], last = f[f.length - 1], at = document.activeElement;
    if (!f.length) { e.preventDefault(); $('drop').focus(); }
    else if (e.shiftKey && (at === first || !wrap.contains(at) || at === $('drop'))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (at === last || !wrap.contains(at))) { e.preventDefault(); first.focus(); }
  });
  btn.onclick = () => {
    if (!me) { location.href = 'account'; return; }
    if (state === 'idle') { state = 'sure'; sureAt = performance.now(); drawButton(); return; }
    // A double-click lands its second click here ~100 ms later: that isn't an answer to ARE YOU SURE?.
    if (state === 'sure' && performance.now() - sureAt > 400) openCrate();
  };

  Promise.all([
    fetch('api/crate').then((r) => r.json()),
    meOnce(),
  ]).then(([c, m]) => {
    table = c.items || []; price = c.price || 5; refund = c.refund || 2;
    me = m.user; drawNav(); drawContents(); drawButton();
  }).catch(() => { wallet.textContent = 'THE CRATE IS RESTING. TRY AGAIN SOON.'; });
})();
