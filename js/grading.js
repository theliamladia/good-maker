// UBIQUITY® on a profile: the GRADING section (profile.html, drawn by js/profile.js once the profile loads).
//   Everyone: the count by rank and THE SLABS (every graded copy, best first).
//   You, on your own profile: AT THE ATELIER (sent, with the time left) and READY TO GRADE
//   (your crate pieces not graded yet, SEND IT IN for 10 GOOD® COINS, a second tap to confirm).
// The grade is rolled on the server when a piece is sent and only comes back after 24 hours;
// the page learns it then, from /api/me, and the slab appears. Pieces are drawn to canvas only.
window.GoodGrading = (() => {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const when = (iso, time) => { const d = new Date(iso); if (isNaN(d)) return ''; return `${d.getDate()} ${MONTHS[d.getMonth()]}${time ? ` · ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` : ''}`; };
  const left = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return [s / 3600, (s % 3600) / 60, s % 60].map((v) => String(Math.floor(v)).padStart(2, '0')).join(':'); };
  const COST = 10, DAY = 24 * 3600e3;
  const NAMES = { prestige: 'PRESTIGE™', sterling: 'STERLING™', patina: 'PATINA™' };
  const cross = (rank) => { const i = el('i', `gr-x ${rank}`); i.setAttribute('aria-hidden', 'true'); return i; };
  let ctx = null, timer = 0;

  // MAKER® link for a piece: the colour it unlocks, worn (tops, bottoms or the accessory slot).
  const wearHref = (it) => {
    const id = [].concat(it && it.unlock || [])[0];
    if (!id) return './';
    return `./?${it.bottom ? 'bottom' : it.accessory ? 'acc' : 'top'}=${encodeURIComponent(id)}`;
  };
  const piece = (it, rank) => {
    const cv = el('canvas', 'gr-cv'); cv.setAttribute('aria-hidden', 'true');
    if (it && it.tex && window.GoodItems) GoodItems.draw(it, cv, rank).catch(() => {});
    if (it && (it.bottom || it.accessory)) cv.classList.add('tall');
    return cv;
  };

  function slab(e, it, fresh) {
    const rank = e.rank || (e.grade >= 10 ? 'prestige' : e.grade === 9 ? 'sterling' : 'patina');
    const wrap = el('figure', `gr-item${fresh ? ' gr-new' : ''}`);
    const s = el('div', `gr-slab${rank === 'prestige' ? ' prestige' : ''}`);
    const lab = el('div', 'gr-lab');
    const n = el('span', 'n'); const big = el('b', 'gr-num', String(e.grade)); const em = el('em'); em.append(cross(rank), NAMES[rank]); n.append(big, em);
    lab.append(el('b', 'gr-name', it ? it.name : String(e.item).toUpperCase()), el('small', 'mono', `${it ? it.color : ''} · ${e.serial}`), n);
    const win = el('div', 'gr-win'); win.append(piece(it, rank));
    const ft = el('div', 'gr-ft mono'); ft.append(el('span', null, 'CERTIFIED GOOD® GRADED'), el('span', null, e.cert ? `#${e.cert}` : ''));
    s.append(lab, win, ft);
    const below = el('figcaption', 'gr-below mono');
    below.append(el('span', null, e.ready || e.graded ? `GRADED ${when(e.ready || e.graded)}` : 'GRADED'));
    if (ctx.mine) { const a = el('a', 'gr-wear', 'WEAR IT →'); a.href = wearHref(it); below.append(a); }
    wrap.setAttribute('aria-label', `${it ? `${it.name} ${it.color}` : e.item}, serial ${e.serial}, grade ${e.grade}, ${NAMES[rank]}`);
    wrap.append(s, below);
    return wrap;
  }

  function atelierRow(e, it) {
    const row = el('div', 'gr-q');
    const spot = el('div', 'gr-q-pc'); spot.append(piece(it));
    const txt = el('div');
    txt.append(el('p', 'gr-q-name', `${it ? `${it.name} · ${it.color}` : e.item} · ${e.serial}`), el('p', 'gr-q-sent mono', `SENT ${when(e.sent, true)}`));
    const t = el('p', 'gr-q-left'); t.setAttribute('aria-live', 'off');
    const bar = el('div', 'gr-q-bar'); const fill = el('i'); bar.append(fill);
    txt.append(t, bar);
    row.append(spot, txt);
    row._tick = () => {
      const ms = Date.parse(e.ready) - Date.now();
      t.textContent = ms > 0 ? left(ms) : 'BACK NOW…';
      fill.style.width = `${Math.min(100, Math.max(0, 100 - (ms / DAY) * 100))}%`;
      return ms;
    };
    row._tick();
    return row;
  }

  function readyCard(e, it) {
    const card = el('div', 'gr-r');
    const spot = el('div', 'gr-r-pc'); spot.append(piece(it));
    const b = el('button', 'gr-send mono', `SEND IT IN · ${COST} COINS`); b.type = 'button';
    let armed = 0;
    b.onclick = async () => {
      if (b.disabled) return;
      if (!armed) { armed = setTimeout(() => { armed = 0; b.textContent = `SEND IT IN · ${COST} COINS`; b.classList.remove('sure'); }, 4000); b.textContent = `SURE? · ${COST} COINS`; b.classList.add('sure'); return; }
      clearTimeout(armed); armed = 0; b.disabled = true; b.textContent = 'SENDING…';
      try {
        const j = await ctx.post('api/crate', { action: 'grade', entry: e.id });
        ctx.toast('SENT TO THE ATELIER. BACK IN 24 HOURS.');
        if ($('coins')) $('coins').textContent = j.coins;
        await refresh();
      } catch (err) {
        b.disabled = false; b.classList.remove('sure'); b.textContent = `SEND IT IN · ${COST} COINS`;
        ctx.toast(err.code === 'coins' ? `YOU NEED ${COST} GOOD® COINS.` : err.code === 'already_graded' ? 'THAT ONE IS ALREADY GRADED.' : err.code === 'not_found' ? 'THAT COPY ISN’T IN YOUR INVENTORY ANY MORE.' : 'COULDN’T SEND IT. TRY AGAIN.');
      }
    };
    card.append(spot, el('p', 'gr-r-name', `${it ? `${it.name} · ${it.color}` : e.item}`), el('p', 'gr-r-ser mono', e.serial), b);
    return card;
  }

  // Graded copies, best first (then the lowest certificate).
  const best = (a, b) => b.grade - a.grade || String(a.cert).localeCompare(String(b.cert));

  function draw(fresh = new Set()) {
    const { items, mine } = ctx;
    const inv = mine ? ctx.me.inventory || [] : ctx.p.inventory || [];
    const graded = inv.filter((e) => e.grade && !e.atelier).sort(best);
    const atelier = mine ? inv.filter((e) => e.atelier) : [];
    const ready = mine ? inv.filter((e) => e.gradable && !e.atelier) : [];
    const sec = $('grading');
    sec.hidden = !mine && !graded.length;
    if (sec.hidden) return;
    const by = (r) => graded.filter((e) => (e.rank || '') === r).length;
    $('gCount').textContent = `${graded.length} GRADED`;
    $('gSum').replaceChildren(...[['GRADED', graded.length, null], ['PRESTIGE™', by('prestige'), 'prestige'], ['STERLING™', by('sterling'), 'sterling'], ['PATINA™', by('patina'), 'patina']].map(([label, n, r]) => {
      const d = el('div'); const s = el('span', 'mono'); if (r) s.append(cross(r)); s.append(label); d.append(el('b', null, String(n)), s); return d;
    }));
    $('gAtWrap').hidden = !atelier.length; $('gAtN').textContent = atelier.length;
    const rows = atelier.sort((a, b) => Date.parse(a.ready) - Date.parse(b.ready)).map((e) => atelierRow(e, items[e.item]));
    $('gAtelier').replaceChildren(...rows);
    $('gSlabs').replaceChildren(...graded.map((e) => slab(e, items[e.item], fresh.has(e.id))));
    $('gEmpty').hidden = graded.length > 0;
    $('gReadyWrap').hidden = !mine || !ready.length; $('gReadyN').textContent = ready.length;
    // One card per copy, newest pull first.
    $('gReady').replaceChildren(...ready.sort((a, b) => String(b.at || '').localeCompare(String(a.at || ''))).map((e) => readyCard(e, items[e.item])));
    $('gNone').hidden = !mine || ready.length || atelier.length || graded.length;
    clearInterval(timer);
    if (rows.length) {
      timer = setInterval(() => {
        let due = false;
        for (const r of rows) if (r._tick() <= 0) due = true;
        if (due) { clearInterval(timer); setTimeout(refresh, 1500); }
      }, 1000);
    }
  }

  // Fetch your inventory again (after sending, and when a piece is due back).
  async function refresh() {
    const before = new Set((ctx.me.inventory || []).filter((e) => e.grade && !e.atelier).map((e) => e.id));
    try {
      const j = await fetch('/api/me', { cache: 'no-store' }).then((r) => r.json());
      if (!j.user) return;
      ctx.me = j; window.__goodMe = Promise.resolve(j);
      if (window.GoodNav) GoodNav.update(j.user);
      const back = (j.inventory || []).filter((e) => e.grade && !e.atelier && !before.has(e.id));
      for (const e of back) { const it = ctx.items[e.item]; ctx.toast(`BACK FROM THE ATELIER: ${it ? it.name : 'YOUR PIECE'} · GRADE ${e.grade}.`); }
      draw(new Set(back.map((e) => e.id)));
    } catch { /* keep what's on screen */ }
  }

  function mount(opts) {
    ctx = { ...opts, me: opts.me || {} };
    draw();
  }
  return { mount };
})();
