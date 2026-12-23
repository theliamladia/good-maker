// GOOD® ACCOUNT page: sign in by email link; signed in, the home skin, the
// GOOD® COINS and the WARDROBE, each fit drawn on your home skin. Clicking a
// fit opens it in MAKER® (your home skin loads there automatically).
(() => {
  // One /api/me per page load, shared by every script that needs it.
  const meOnce = () => (window.__goodMe ||= fetch('/api/me').then((r) => (r.ok ? r.json() : { user: null })).catch(() => ({ user: null })));
  const $ = (id) => document.getElementById(id);
  const DEMO = 'samples/spurdo.png';
  const post = async (url, body) => {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.error || r.status), { code: j.error });
    return j;
  };
  let toastT;
  const toast = (m) => { const t = $('toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2800); };
  const lookHref = ({ ft, ...L }) => `./?${new URLSearchParams(L)}`;   // FINE TUNING stays with the saved fit

  let me = null, wardrobe = [], skin = null, inventory = [], crateItems = {}, achievements = [];

  function card(w) {
    const a = document.createElement('a');
    a.className = 'ac-card'; a.href = lookHref(w.look); a.hidden = true;
    a.innerHTML = '<span class="ac-fig"></span><span class="ac-fit-title"></span><span class="ac-piece"></span><span class="ac-cw mono"></span><button type="button" class="ac-x mono" aria-label="Remove from wardrobe">×</button>';
    a.querySelector('.ac-fit-title').textContent = w.title || '';
    const rn = document.createElement('button');
    rn.type = 'button'; rn.className = 'ac-rename mono'; rn.textContent = 'RENAME';
    rn.onclick = async (e) => {
      e.preventDefault(); e.stopPropagation();
      const t = await GoodUI.ask({ title: 'NAME THIS FIT', label: 'UP TO 32 CHARACTERS. LEAVE IT EMPTY TO CLEAR THE NAME.', value: w.title || '', max: 32, allowEmpty: true });
      if (t === null) return;
      try { const j = await post('api/me', { action: 'title', id: w.id, title: t }); w.title = j.title; a.querySelector('.ac-fit-title').textContent = j.title; toast(j.title ? 'FIT RENAMED.' : 'NAME CLEARED.'); } catch { toast('COULDN’T RENAME. TRY AGAIN.'); }
    };
    a.append(rn);
    a.querySelector('.ac-x').onclick = async (e) => {
      e.preventDefault(); e.stopPropagation();
      const x = e.currentTarget;
      if (!GoodUI.arm(x, 'REMOVE?')) return;
      x.disabled = true;
      try { await post('api/me', { action: 'remove', id: w.id }); }
      catch { x.disabled = false; toast('COULDN’T REMOVE. TRY AGAIN.'); return; }   // the fit is still there: keep the card
      wardrobe = wardrobe.filter((v) => v !== w); a.remove(); count(); syncFits(); toast('REMOVED FROM YOUR WARDROBE.');
    };
    GoodCompose.compose(skin, w.look).then(({ merged, slim, top, bottom }) => {
      a.querySelector('.ac-fig').append(GoodCompose.front(merged, slim));
      a.querySelector('.ac-piece').textContent = [top && top.name, bottom && bottom.name].filter(Boolean).join(' + ');
      a.querySelector('.ac-cw').textContent = [top && top.color, bottom && bottom.color].filter(Boolean).join(' / ');
      a.setAttribute('aria-label', `${[GoodCompose.label(top), GoodCompose.label(bottom)].filter(Boolean).join(' and ')}. Open in MAKER®.`);
      a.hidden = false;
      fits.set(w, [top, bottom]); story();
    }).catch(() => a.remove());   // a retired piece
    return a;
  }
  // SHOW ALL (N): a grid shows its first few children until opened (as on a profile).
  const more = (btn, grid, first, noun) => {
    const sync = () => {
      const n = grid.children.length, open = grid.classList.contains('all');
      btn.hidden = n <= first;
      btn.textContent = open ? `SHOW FEWER ${noun}` : `SHOW ALL (${n})`;
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.onclick = () => { grid.classList.toggle('all'); sync(); if (!grid.classList.contains('all')) grid.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
    return sync;
  };
  let syncFits = () => {}, syncInv = () => {};
  const count = () => { $('wCount').textContent = `${wardrobe.length} / 60`; $('wEmpty').hidden = wardrobe.length > 0; story(); };

  // YOUR COLOR STORY: every colour in the wardrobe's colourways (from COLORS®),
  // one bar each, as wide as how often it's worn. Most worn first.
  const COLORS = new Map((window.GOOD_COLORS || []).map((c) => [c.name, c]));
  const fits = new Map();   // wardrobe entry -> [top, bottom] once drawn
  function story() {
    const tally = new Map();
    for (const w of wardrobe) for (const piece of fits.get(w) || []) {
      for (const n of (piece && piece.palette) || String((piece && piece.color) || '').split('/')) {
        const c = COLORS.get(n.replace(/™/g, '').trim());
        if (c) tally.set(c, (tally.get(c) || 0) + 1);
      }
    }
    const rows = [...tally].sort((a, b) => b[1] - a[1]);
    $('story').hidden = !rows.length;
    const total = rows.reduce((a, [, n]) => a + n, 0);
    const label = (c) => (c.mark ? `${c.name}${c.mark}` : c.pantone || c.name.includes('®') ? c.name : `${c.name}™`);
    $('storyStrip').replaceChildren(...rows.map(([c, n]) => {
      const b = document.createElement('span');
      const h = Array.isArray(c.hex) ? c.hex : [c.hex];
      b.className = 'ac-story-bar'; b.setAttribute('role', 'listitem');
      b.style.setProperty('--n', n);
      b.style.background = h.length > 1 ? `linear-gradient(to bottom, ${h[0]} 50%, ${h[1]} 50%)` : h[0];
      const text = `${label(c)} · ${Math.round((n / total) * 100)}%`;
      b.setAttribute('aria-label', text); b.title = text;
      b.onmouseenter = () => { $('storyRead').textContent = text; };
      return b;
    }));
    $('storyStrip').onmouseleave = () => { $('storyRead').innerHTML = '&nbsp;'; };
  }

  async function render() {
    $('loading').hidden = true;
    $('out').hidden = !!me; $('in').hidden = !me;
    window.GoodNav?.update(me);
    if (!me) return;
    $('name').textContent = me.name;
    if (me.owner) { const b = document.createElement('span'); b.className = 'mb-admin mono'; b.textContent = 'ADMIN'; $('name').append(b); }
    $('coins').textContent = me.coins;
    if (me.profile) { $('profileLink').hidden = false; $('profileLink').href = `/profiles/${me.profile}`; $('profileLink').textContent = 'VIEW MY PUBLIC PROFILE →'; } else $('profileLink').hidden = true;
    try { skin = me.hasSkin ? await GoodCompose.load(`api/me?skin=1&t=${Date.now()}`) : await GoodCompose.load(DEMO); } catch { skin = await GoodCompose.load(DEMO); }
    GoodHeads.draw($('avatar'), me.hasSkin ? `api/me?skin=1&t=${Date.now()}` : null);
    $('grid').replaceChildren(...wardrobe.map(card));
    syncFits = more($('wMore'), $('grid'), 8, 'FITS'); syncFits();
    count();
    drawInventory();
    drawAchievements();
  }

  // MY INVENTORY®: every GOOD® CRATE pull, identical pieces stacked (lowest serial on top).
  function drawInventory() {
    $('iCount').textContent = `${inventory.length} ${inventory.length === 1 ? 'PIECE' : 'PIECES'}`;
    $('iEmpty').hidden = inventory.length > 0;
    $('invReset').hidden = !(me && me.owner && inventory.some((e) => e.serial !== 'GD-999'));
    $('inv').replaceChildren(...GoodItems.inventoryCards(inventory, crateItems, { actions: true }));
    syncInv = more($('iMore'), $('inv'), 12, 'PIECES'); syncInv();
  }

  // ACHIEVEMENTS: earned ones first, each with the % of players who have it.
  function drawAchievements() {
    const got = achievements.filter((a) => a.earned).length;
    $('aCount').textContent = `${got} / ${achievements.length}`;
    GoodAch.draw($('ach'), achievements.map((a) => ({ ...a, earned: !!a.earned })));   // js/ach-row.js
  }

  // Owner: the ledger of every serialized pull (not the GD-999 set), latest first, ten rows a
  // page, searchable by owner or piece.
  const PER = 10;
  let ledger = [], ledgerPage = 0;
  function drawLedgerPage() {
    const q = $('ledgerQ').value.trim().toLowerCase();
    const rows = q ? ledger.filter((r) => r.owner.toLowerCase().includes(q) || r.piece.toLowerCase().includes(q)) : ledger;
    const pages = Math.max(1, Math.ceil(rows.length / PER));
    ledgerPage = Math.min(ledgerPage, pages - 1);
    $('ledgerCount').textContent = q ? `${rows.length} OF ${ledger.length} PULLS` : `${ledger.length} PULLS`;
    $('ledgerRows').replaceChildren(...rows.slice(ledgerPage * PER, ledgerPage * PER + PER).map((r) => {
      const tr = document.createElement('tr');
      for (const t of [r.serial, r.piece, r.owner, r.at]) { const td = document.createElement('td'); td.textContent = t; tr.append(td); }
      return tr;
    }));
    if (!rows.length) { const tr = document.createElement('tr'), td = document.createElement('td'); td.colSpan = 4; td.textContent = 'NOTHING MATCHES.'; tr.append(td); $('ledgerRows').append(tr); }
    $('ledgerPage').textContent = `PAGE ${ledgerPage + 1} / ${pages}`;
    $('ledgerPrev').disabled = ledgerPage === 0;
    $('ledgerNext').disabled = ledgerPage >= pages - 1;
    $('ledgerPages').hidden = pages < 2;
  }
  $('ledgerQ').addEventListener('input', () => { ledgerPage = 0; drawLedgerPage(); });
  $('ledgerPrev').onclick = () => { ledgerPage--; drawLedgerPage(); };
  $('ledgerNext').onclick = () => { ledgerPage++; drawLedgerPage(); };
  function drawLedger() {
    if (!(me && me.owner)) { $('ledger').hidden = true; return; }
    fetch('api/crate?ledger=1').then((r) => (r.ok ? r.json() : null)).then((j) => {
      if (!j) return;
      $('ledger').hidden = false;
      // Latest pulls first (by the moment of the pull; same moment: higher serial first).
      ledger = [...j.rows].sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')) || String(b.serial).localeCompare(String(a.serial))).map((r) => {
        const it = crateItems[r.item] || { name: r.item, color: '' };
        return { serial: r.serial, piece: `${it.name} ${it.color}`.trim(), owner: r.name || '', at: (r.at || '').slice(0, 10) };
      });
      drawLedgerPage();
    }).catch(() => {});
  }

  // SUGGESTION BOX: anyone signed in can drop one in; the owner reads them all here.
  let suggesting = false;   // one at a time: a double tap drops in one suggestion
  $('suggestForm').onsubmit = async (e) => {
    e.preventDefault();
    if (suggesting) return;
    const text = $('suggestText').value.trim();
    if (text.length < 3) { toast('WRITE A LITTLE MORE FIRST.'); return; }
    const b = $('suggestForm').querySelector('button[type="submit"]');
    suggesting = true; b.disabled = true;
    try { await post('api/me', { action: 'suggest', text }); $('suggestText').value = ''; toast('IN THE BOX. THANK YOU!'); drawSuggestions(); }
    catch (err) { toast(err.code === 'slow_down' ? 'THAT’S A LOT OF IDEAS. TRY AGAIN IN AN HOUR.' : 'COULDN’T SEND IT. TRY AGAIN.'); }
    finally { suggesting = false; b.disabled = false; }
  };
  function drawSuggestions() {
    if (!(me && me.owner)) { $('suggestions').hidden = true; return; }
    fetch('api/me?suggestions=1').then((r) => (r.ok ? r.json() : null)).then((j) => {
      if (!j) return;
      $('suggestions').hidden = false;
      $('suggestCount').textContent = `${j.suggestions.length} IN THE BOX`;
      $('suggestRows').replaceChildren(...j.suggestions.map((sg) => {
        const li = document.createElement('li');
        const meta = document.createElement('small'); meta.textContent = `${sg.name} · ${(sg.at || '').slice(0, 16).replace('T', ' ')} UTC`;
        li.append(meta, document.createTextNode(sg.text));
        return li;
      }));
    }).catch(() => {});
  }

  $('invReset').onclick = async () => {
    if (!(await GoodUI.confirm({ title: 'CLEAR YOUR TEST PULLS?', body: 'Your own GOOD® CRATE test pulls go. Serials are never reused.', ok: 'CLEAR', danger: true }))) return;
    try { await post('api/crate', { action: 'reset' }); inventory = inventory.filter((e) => e.serial === 'GD-999'); drawInventory(); drawLedger(); toast('CRATE TEST RESET.'); } catch { toast('COULDN’T RESET. TRY AGAIN.'); }
  };

  $('form').onsubmit = async (e) => {
    e.preventDefault();
    $('msg').textContent = 'SENDING…';
    try { await post('api/auth', { action: 'request', email: $('email').value }); $('msg').textContent = 'CHECK YOUR EMAIL. NOT THERE? PLEASE CHECK YOUR SPAM FOLDER. THE LINK WORKS FOR 15 MINUTES.'; }
    catch (err) { $('msg').textContent = err.code === 'email_not_configured' ? 'SIGN-IN OPENS SOON.' : err.code === 'email' ? 'THAT EMAIL DOESN’T LOOK RIGHT.' : err.code === 'slow_down' ? 'SLOW DOWN. TRY AGAIN IN A MINUTE.' : 'COULDN’T SEND. TRY AGAIN.'; }
  };
  // MAKER® keeps the last skin you loaded in this browser (js/app.js); it leaves with you.
  const forgetSkin = () => { try { localStorage.removeItem('good:skin'); } catch { /* private mode */ } };
  $('signout').onclick = async () => { await post('api/auth', { action: 'logout' }).catch(() => {}); forgetSkin(); me = null; render(); };
  $('rename').onclick = async () => {
    const n = await GoodUI.ask({ title: 'CHANGE YOUR NAME', body: 'It’s on your comments, and it’s your profile link.', label: '2 TO 16 LETTERS OR NUMBERS', value: me.name, max: 16 });
    if (!n || n === me.name) return;
    try { const j = await post('api/me', { action: 'name', name: n }); me.name = j.name; me.profile = j.profile; render(); toast(`YOU’RE ${j.name} NOW.`); } catch (e) { toast(e.code === 'taken' ? 'THAT NAME IS TAKEN. TRY ANOTHER.' : '2 TO 16 LETTERS OR NUMBERS.'); }
  };
  $('delete').onclick = async () => {
    if (!(await GoodUI.confirm({ title: 'DELETE YOUR ACCOUNT?', body: 'Your GOOD® account, home skin, wardrobe and GOOD® COINS go for good. This can’t be undone.', ok: 'DELETE FOREVER', danger: true }))) return;
    try { await post('api/me', { action: 'delete' }); forgetSkin(); }
    catch { toast('COULDN’T DELETE. TRY AGAIN.'); return; }   // still signed in: the account is still there
    me = null; render(); toast('ACCOUNT DELETED.');
  };

  const q = new URLSearchParams(location.search);
  const signin = q.get('signin');
  if (signin) history.replaceState(null, '', location.pathname);
  meOnce().then(async (j) => {
    me = j.user; wardrobe = j.wardrobe || []; inventory = j.inventory || []; achievements = j.achievements || [];
    // Signed out: the sign-in form now (the drops' pieces are only for drawing a wardrobe).
    if (me) {
      // The released drops' pieces (GUD™, WANDERING®) from the server, so saved fits with them draw,
      // and the private pieces (owner and guests). All at once, added in this order before the wardrobe draws.
      const cat = (u) => fetch(u, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
      const urls = ['gud=1', 'drop=wandering', 'drop=qg', 'drop=friday', 'drop=farther', 'drop=cozy'].map((q) => `api/outfit?${q}`).concat('api/crate?house=mine');
      if (me.owner || me.private) urls.push('api/outfit?private=1');
      for (const c of await Promise.all(urls.map(cat))) if (c) GoodCompose.addPrivate(c);
    }
    render();
    // Both crates' pieces (Nº001 and Nº002), so every pull in MY INVENTORY® has its name.
    Promise.all(['api/crate', 'api/crate?crate=2', 'api/crate?crate=3', 'api/crate?crate=4', 'api/crate?crate=house'].map((u) => fetch(u).then((r) => r.json()).catch(() => ({ items: [] })))).then((cs) => ({ items: cs.flatMap((c) => c.items || []) })).then((c) => { crateItems = Object.fromEntries((c.items || []).map((i) => [i.id, i])); if (me) { drawInventory(); drawLedger(); drawSuggestions(); } }).catch(() => {});
    if (signin === 'ok' && me) toast(`SIGNED IN AS ${me.name}.`);
    if (signin === 'expired') toast('THAT LINK EXPIRED. ASK FOR A NEW ONE.');
  });
})();
