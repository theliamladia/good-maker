// CRATES® (/crates): every GOOD® CRATE, with your balance and how much of each you've collected.
(() => {
  const coin = '<span class="coin" aria-hidden="true"></span>';
  const wallet = document.getElementById('wallet');
  // SIDE BY SIDE: newest first; the chase is the crate's rarest tier, its chance the odds of any of them.
  const CRATES = [[4, 'IM WEEWY SOWWY', 'xmas#crateT'], [3, 'DYNAMICS® I', 'dynamics#crateT'], [2, 'ART® IN MOTION', 'inmotion'], [1, 'GOOD® CRATE', 'crate']];
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  function compare(lists, owned) {
    document.querySelector('.rl-cmp-you').hidden = !owned;
    document.getElementById('cmp').replaceChildren(...CRATES.filter(([n]) => lists[n - 1].length).map(([n, name, href]) => {
      const list = lists[n - 1], chase = list.filter((it) => it.tier === 'chase' || it.tier === 'gold'), tr = el('tr');
      const td = (label, cls, ...kids) => { const c = el('td', cls); c.dataset.l = label; c.append(...kids); tr.append(c); };
      const th = el('th'); th.scope = 'row'; th.append(el('span', 'mono', `Nº00${n}`), el('b', null, name)); tr.append(th);
      td('PIECES', 'mono', String(list.length));
      td('THE CHASE', '', ...chase.map((it) => el('span', 'rl-cmp-p', `${it.name} ${it.color}`)));
      td('CHANCE OF ONE', 'mono', `${+chase.reduce((s, it) => s + it.pct, 0).toFixed(1)}%`);
      if (owned) td('YOURS', 'mono', `${list.filter((it) => owned.has(it.id)).length} OF ${list.length}`);
      const go = el('a', 'mono', 'OPEN →'); go.href = href; go.setAttribute('aria-label', `Open GOOD® CRATE Nº00${n}`); td('', 'rl-cmp-go', go);
      return tr;
    }));
  }
  const crate = (n) => fetch(n === '1' ? '/api/crate' : `/api/crate?crate=${n}`).then((r) => r.json()).then((c) => (c.items || []).filter((it) => it.tier !== 'ticket')).catch(() => []);
  Promise.all([fetch('/api/me', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})), crate('1'), crate('2'), crate('3'), crate('4')]).then(([me, ...lists]) => {
    window.GoodNav?.update(me && me.user);
    compare(lists, me && me.user ? new Set((me.inventory || []).map((e) => e && e.item)) : null);
    if (!me || !me.user) {
      // A sentence, not a balance: let it wrap (white.css keeps the balance on one line).
      wallet.style.whiteSpace = 'normal';
      wallet.innerHTML = '<a class="foot-link" href="account">SIGN IN</a> TO GET GOOD® COINS AND TRACK YOUR COLLECTION.';
      return;
    }
    wallet.innerHTML = `YOU HAVE ${coin}${me.user.coins || 0} GOOD® COINS`;
    const owned = new Set((me.inventory || []).map((e) => e && e.item));
    for (const [i, list] of lists.entries()) {
      const el = document.querySelector(`.rl-crate-got[data-crate="${i + 1}"]`);
      if (!el || !list.length) continue;
      const n = list.filter((it) => owned.has(it.id)).length;
      el.textContent = `${Math.floor((n / list.length) * 100)}% COLLECTED · ${n} OF ${list.length}`;
      el.hidden = false;
    }
  });
})();
