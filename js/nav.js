// Mobile nav: on small screens the header links fold into a hamburger menu
// (the button is hidden on wider screens by CSS). Works for the site header
// (.site-nav) and STUDY®'s (.st-nav).
(() => {
  const nav = document.querySelector('.site-nav, .st-nav');
  if (!nav) return;
  const header = nav.parentElement;
  nav.id ||= 'mainNav';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-burger';
  btn.setAttribute('aria-controls', nav.id);
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', 'Menu');
  btn.innerHTML = '<span></span><span></span><span></span>';
  header.insertBefore(btn, nav);
  const phone = matchMedia('(max-width: 700px)');
  const set = (open) => {
    header.classList.toggle('nav-open', open);
    // the menu scrolls (CSS), the page behind it doesn't
    document.documentElement.style.overflow = open && phone.matches ? 'hidden' : '';
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  };
  btn.onclick = (e) => { e.stopPropagation(); set(!header.classList.contains('nav-open')); };
  nav.addEventListener('click', (e) => { if (e.target.closest('a, button')) set(false); });
  document.addEventListener('click', (e) => { if (!header.contains(e.target)) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && header.classList.contains('nav-open')) { set(false); btn.focus(); } });
  matchMedia('(min-width: 701px)').addEventListener('change', (m) => { if (m.matches) set(false); });
})();

// On white pages (body.w-page): MAKER®, DROPS® (with CRATES® and MARKET® under it, below) and
// CASINO® in the header, the rest under MORE ▾. The phone menu still lists every link (the
// originals stay in the nav).
(() => {
  const nav = document.querySelector('.w-page .site-nav');
  if (!nav) return;
  const key = (a) => (a.getAttribute('href') || '').replace(/^\.?\//, '').replace(/\.html$/, '') || 'maker';
  const PRIMARY = ['maker', 'releases', 'crates', 'market', 'casino'];
  const links = [...nav.querySelectorAll('a.nav-link:not([data-acct])')];
  const acct = nav.querySelector('[data-acct]');
  let at = nav.firstChild;
  for (const k of PRIMARY) { const a = links.find((l) => key(l) === k); if (a) { nav.insertBefore(a, at); at = a.nextSibling; } }
  const rest = links.filter((l) => !PRIMARY.includes(key(l)));
  if (!rest.length) return;
  const more = document.createElement('div'); more.className = 'nav-more';
  const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = 'MORE ▾';
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-haspopup', 'true');
  const menu = document.createElement('div'); menu.className = 'nav-more-menu';
  for (const l of rest) {
    l.classList.add('nav-more-sec');
    const c = document.createElement('a'); c.href = l.getAttribute('href'); c.textContent = l.textContent;
    if (l.hasAttribute('aria-current')) { c.setAttribute('aria-current', 'page'); more.classList.add('here'); }
    menu.append(c);
  }
  more.append(btn, menu); nav.insertBefore(more, acct);
  const set = (o) => { more.classList.toggle('open', o); btn.setAttribute('aria-expanded', String(o)); };
  btn.onclick = (e) => { e.stopPropagation(); set(!more.classList.contains('open')); };
  document.addEventListener('click', (e) => { if (!more.contains(e.target)) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && more.classList.contains('open')) { set(false); btn.focus(); } });
  // Tabbing out of the menu closes it; the arrow keys move through it
  more.addEventListener('focusout', (e) => { if (!more.contains(e.relatedTarget)) set(false); });
  more.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const items = [...menu.querySelectorAll('a')], i = items.indexOf(document.activeElement);
    e.preventDefault(); set(true);
    items[e.key === 'ArrowDown' ? (i + 1) % items.length : (i <= 0 ? items.length : i) - 1].focus();
  });
})();

// DROPS® (it goes to /releases) holds CRATES® and MARKET®: point at it, tab into it, or tap it once
// on a touch screen, and the two open under it. Desktop only: the phone menu keeps every link flat
// (the originals stay in the nav and only hide above 700px).
(() => {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const key = (a) => (a.getAttribute('href') || '').replace(/^\.?\//, '').replace(/\.html$/, '') || 'maker';
  const links = [...nav.querySelectorAll('a.nav-link:not([data-acct])')];
  const drops = links.find((l) => key(l) === 'releases');
  const subs = links.filter((l) => key(l) === 'crates' || key(l) === 'market');
  if (!drops || !subs.length) return;
  const white = !!document.querySelector('.w-page');
  const bg = (() => { for (let e = nav; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (c && c !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(c)) return c; } return '#0000ff'; })();
  const css = document.createElement('style');
  css.textContent = `.nav-drop { position: relative; display: flex; align-items: center; }
    .nav-drop > .nav-link { white-space: nowrap; }
    .nav-drop-menu { position: absolute; top: 100%; left: 50%; transform: translateX(-50%); min-width: 190px; display: none; flex-direction: column; z-index: 1000; }
    .nav-drop-menu::before { content: ''; position: absolute; left: 0; right: 0; top: -14px; height: 14px; }
    .nav-drop:hover .nav-drop-menu, .nav-drop:focus-within .nav-drop-menu, .nav-drop.open .nav-drop-menu { display: flex; }
    .nav-drop.shut .nav-drop-menu { display: none; }
    ${white ? '.w-page .nav-drop-menu.nav-more-menu { right: auto; top: calc(100% - 2px); }'
      : `.nav-drop-menu { padding: 8px 0; margin-top: 6px; background: ${bg}; border: 1px solid rgba(255,255,255,.28); box-shadow: 0 18px 44px rgba(0,0,40,.3); }
    .site-nav .nav-drop-menu a.nav-link { padding: 10px 18px; white-space: nowrap; }
    .site-nav .nav-drop-menu a.nav-link[aria-current="page"] { border-bottom-color: transparent; text-decoration: underline; text-underline-offset: 4px; }`}
    @media (min-width: 701px) { .site-nav .nav-grouped { display: none !important; } }
    @media (max-width: 700px) { .nav-drop { display: none !important; } }`;
  document.head.append(css);
  const wrap = document.createElement('div'); wrap.className = 'nav-drop';
  const top = drops.cloneNode(true); top.setAttribute('aria-haspopup', 'true'); top.setAttribute('aria-expanded', 'false');
  const here = [drops, ...subs].some((l) => l.hasAttribute('aria-current'));
  if (here) top.setAttribute('aria-current', 'page'); else top.removeAttribute('aria-current');
  const menu = document.createElement('div'); menu.className = 'nav-drop-menu' + (white ? ' nav-more-menu' : '');
  for (const l of subs) {
    const c = white ? document.createElement('a') : l.cloneNode(true);
    if (white) { c.href = l.getAttribute('href'); c.textContent = l.textContent; if (l.hasAttribute('aria-current')) c.setAttribute('aria-current', 'page'); }
    menu.append(c);
  }
  wrap.append(top, menu);
  nav.insertBefore(wrap, drops);
  [drops, ...subs].forEach((l) => l.classList.add('nav-grouped'));
  const set = (o) => { wrap.classList.toggle('open', o); top.setAttribute('aria-expanded', String(o)); };
  wrap.addEventListener('mouseenter', () => { wrap.classList.remove('shut'); top.setAttribute('aria-expanded', 'true'); });
  wrap.addEventListener('focusout', (e) => { if (!wrap.contains(e.relatedTarget)) { wrap.classList.remove('shut'); set(false); } });
  wrap.addEventListener('mouseleave', () => set(false));
  // A touch screen has no hover: the first tap opens the two, the second goes to DROPS®.
  top.addEventListener('click', (e) => { if (matchMedia('(hover: none)').matches && !wrap.classList.contains('open')) { e.preventDefault(); set(true); } });
  document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) set(false); });
  wrap.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { set(false); wrap.classList.add('shut'); top.focus(); }
    if (e.key === 'ArrowDown') { e.preventDefault(); wrap.classList.remove('shut'); set(true); const a = [...menu.querySelectorAll('a')]; (a[a.indexOf(document.activeElement) + 1] || a[0]).focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); const a = [...menu.querySelectorAll('a')], i = a.indexOf(document.activeElement); (i > 0 ? a[i - 1] : top).focus(); }
  });
})();

// You, in the nav: a pill with your face, name and GOOD® COINS once you're signed in, SIGN IN
// (as words) before. Page scripts that already have the account call GoodNav.update(me);
// pass fresh = true after the home skin changes.
(() => {
  const links = [...document.querySelectorAll('[data-acct]')];
  if (!links.length) return;
  const BLANK = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect width="16" height="16" fill="currentColor" opacity="0.18"/><rect x="5" y="3" width="6" height="6" fill="currentColor" opacity="0.55"/><path d="M2 16V14q0-3 3-3h6q3 0 3 3v2" fill="currentColor" opacity="0.55"/></svg>';
  let face = null, faceFor = null, waiting = true;
  // Until /api/me answers, the pill keeps its place but shows nothing (no SIGN IN flash for players)
  links.forEach((a) => { a.style.visibility = 'hidden'; });
  setTimeout(() => { if (waiting) paint(null); }, 2500);
  const span = (cls, t) => { const e = document.createElement('span'); e.className = cls; e.textContent = t; return e; };
  const paint = (me) => links.forEach((a) => {
    waiting = false; a.style.visibility = '';
    a.classList.add('nav-acct'); a.classList.toggle('in', !!me);
    a.setAttribute('aria-label', me ? `${me.name}: your account, ${me.coins} GOOD® COINS` : 'Sign in');
    a.removeAttribute('title');
    if (!me) { a.textContent = 'SIGN IN'; return; }
    let pic;
    if (face) {
      pic = document.createElement('canvas'); pic.width = pic.height = 8; pic.setAttribute('aria-hidden', 'true');
      pic.getContext('2d').drawImage(face, 0, 0);
    } else { const t = document.createElement('template'); t.innerHTML = BLANK; pic = t.content.firstChild; }
    a.replaceChildren(pic, span('na-name', me.name), span('na-coins', `${me.coins ?? 0} COINS`));
  });
  async function update(me, fresh) {
    if (me && me.hasSkin && (fresh || faceFor !== me.name || !face)) {
      try {
        const r = await fetch('/api/me?skin=1', { cache: 'no-store' });
        if (r.ok) {
          const bmp = await createImageBitmap(await r.blob());
          const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d');
          x.drawImage(bmp, 8, 8, 8, 8, 0, 0, 8, 8);                        // the face
          if (bmp.height >= 64 || bmp.width >= 64) x.drawImage(bmp, 40, 8, 8, 8, 0, 0, 8, 8);   // and its hat layer
          face = c; faceFor = me.name;
        }
      } catch { face = null; }
    }
    if (!me || !me.hasSkin) face = null;
    paint(me);
  }
  window.GoodNav = { update };
  (window.__goodMe ||= fetch('/api/me').then((r) => (r.ok ? r.json() : { user: null })).catch(() => ({ user: null }))).then((j) => update(j.user));
})();

// GOOD® CASINO: its chip sits beside the word in the header and the phone menu, so people see it's
// there without it floating over what they're reading.
(() => {
  const links = [...document.querySelectorAll('.site-nav a, .st-nav a')].filter((a) => /^\/?(\.\.\/)?casino$/.test(a.getAttribute('href') || ''));
  if (!links.length) return;
  const css = document.createElement('style');
  css.textContent = '.nav-chip { display: inline-block; width: 15px; height: 15px; margin-right: 7px; vertical-align: -3px; }'
    + ' .nav-chip svg { width: 100%; height: 100%; display: block; } @media (max-width: 700px) { .nav-chip { width: 18px; height: 18px; vertical-align: -4px; } }';
  document.head.append(css);
  const CHIP = '<svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="27" fill="#fff"/>'
    + '<circle cx="28" cy="28" r="22" fill="none" stroke="#0000ff" stroke-width="6" stroke-dasharray="5.76 5.76"/>'
    + '<circle cx="28" cy="28" r="14" fill="#0000ff"/>'
    + '<path d="M28 19c3 4 8 6 8 10.5 0 2.6-2 4.4-4.3 4.4-1.4 0-2.5-.6-3.1-1.5.3 2 1 3.4 2.2 4.6h-5.6c1.2-1.2 1.9-2.6 2.2-4.6-.6.9-1.7 1.5-3.1 1.5-2.3 0-4.3-1.8-4.3-4.4C20 25 25 23 28 19z" fill="#fff"/></svg>';
  for (const a of links) {
    const i = document.createElement('span'); i.className = 'nav-chip'; i.setAttribute('aria-hidden', 'true'); i.innerHTML = CHIP;
    a.prepend(i);
  }
})();
