// MOBILE® REVAMPED®: on phones MAKER® keeps the player on screen. The model holds the
// top of the screen; the fit sits in a panel under it, one tab at a time (SHIRT ·
// PANTS · SHOE · ACC.), with the cards in a strip you swipe sideways. Pull the panel
// up for a full grid. YOUR SKIN opens as a sheet; GOOD® ME floats on the stage; SAVE
// TO WARDROBE and SHARE stay under your thumb. The tabs are on desktop too (at the top of
// the fit panel, so one kind of piece shows at a time); the rest only shows under 701px,
// and the pieces it moves go back when the screen widens.
(() => {
  const $ = (id) => document.getElementById(id);
  const body = document.body;
  const right = document.querySelector('.right-col'), panel = document.querySelector('.panel.right');
  const left = document.querySelector('.panel.left'), stage = document.querySelector('.viewer-wrap');
  if (!right || !panel || !left || !stage) return;
  body.classList.add('m-maker');   // the phone styles in style.css apply only here
  const mq = matchMedia('(max-width: 700px)');

  // ---------- Tabs (with the pull handle) ----------
  const tabs = document.createElement('div');
  tabs.className = 'm-tabs mono';
  tabs.innerHTML = '<span class="m-handle" aria-hidden="true"></span><div class="m-tablist" role="tablist" aria-label="Pick a piece">'
    + [['shirt', 'SHIRT'], ['pants', 'PANTS'], ['shoe', 'SHOE'], ['acc', 'ACC.']].map(([k, l]) => `<button type="button" role="tab" data-mtab="${k}">${l}</button>`).join('')
    + '</div><button type="button" class="m-grow" aria-expanded="false" aria-label="Show every piece">⌃</button>';
  right.prepend(tabs);
  const tabBtn = (k) => tabs.querySelector(`[data-mtab="${k}"]`);
  function setTab(k) {
    body.dataset.mtab = k;
    tabs.querySelectorAll('[data-mtab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.mtab === k)));
    panel.scrollTop = 0;
  }
  tabs.querySelector('.m-tablist').onclick = (e) => { const b = e.target.closest('[data-mtab]'); if (b) setTab(b.dataset.mtab); };
  // SHOE and ACC. only when there is something to pick
  function syncTabs() {
    const shoe = $('shoeSection'), acc = $('accSection');
    tabBtn('shoe').hidden = !shoe || shoe.hidden;
    tabBtn('acc').hidden = !acc;
    if (tabBtn(body.dataset.mtab || 'shirt').hidden) setTab('pants');
  }
  setTab('shirt');
  new MutationObserver(syncTabs).observe(panel, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
  syncTabs();

  // ---------- Pull up / down ----------
  const grow = tabs.querySelector('.m-grow');
  function setOpen(open) {
    body.classList.toggle('m-open', open);
    grow.setAttribute('aria-expanded', String(open));
    grow.setAttribute('aria-label', open ? 'Back to the strip' : 'Show every piece');
    if (!open) panel.scrollTop = 0;   // back to the strip with the filters and cards in view
  }
  grow.onclick = () => setOpen(!body.classList.contains('m-open'));
  let y0 = null;
  tabs.addEventListener('touchstart', (e) => { y0 = e.touches[0].clientY; }, { passive: true });
  tabs.addEventListener('touchend', (e) => {
    if (y0 === null) return;
    const dy = e.changedTouches[0].clientY - y0; y0 = null;
    if (dy < -30) setOpen(true); else if (dy > 30) setOpen(false);
  });

  // ---------- On the stage: body type, YOUR SKIN, GOOD® ME ----------
  const ctr = document.createElement('div');
  ctr.className = 'm-stage';
  ctr.innerHTML = '<div class="m-body mono" role="radiogroup" aria-label="Body type"><button type="button" role="radio" data-b="classic">CLASSIC</button><button type="button" role="radio" data-b="slim">SLIM</button></div>'
    + '<button type="button" class="m-skin mono">YOUR SKIN</button>'
    + '<button type="button" class="m-dl mono" ><span aria-hidden="true">↓</span> DOWNLOAD</button>'
    + '<button type="button" class="m-undo mono" hidden>↶ UNDO</button>';
  stage.append(ctr);
  ctr.querySelector('.m-body').onclick = (e) => { const b = e.target.closest('[data-b]'); if (b) $('body').querySelector(`[data-body="${b.dataset.b}"]`)?.click(); };
  const syncBody = () => ctr.querySelectorAll('[data-b]').forEach((b) => b.setAttribute('aria-checked', $('body').querySelector(`[data-body="${b.dataset.b}"]`)?.getAttribute('aria-checked') || 'false'));
  new MutationObserver(syncBody).observe($('body'), { subtree: true, attributes: true, attributeFilter: ['aria-checked'] });
  syncBody();
  // Nothing to download yet? Say why, and go to what's missing.
  ctr.querySelector('.m-dl').onclick = () => {
    const dl = $('download');
    if (!dl.disabled) { dl.click(); return; }
    if (body.classList.contains('look-locked')) { lock.classList.remove('m-nudge'); void lock.offsetWidth; lock.classList.add('m-nudge'); return; }
    if (window.GoodApp && GoodApp.current().isDemo) you(true);
  };
  const back = ctr.querySelector('.m-undo');
  back.setAttribute('aria-label', 'Undo the last change');
  back.onclick = () => window.GoodApp && GoodApp.undo();
  document.addEventListener('good:undo', (e) => { back.hidden = !e.detail; });

  // YOUR SKIN: the left panel as a sheet over everything, with DONE
  const done = document.createElement('button');
  done.type = 'button'; done.className = 'm-done mono'; done.textContent = 'DONE';
  left.prepend(done);
  // While it's open it holds the page (GoodUI.hold: Tab stays in, focus goes back to YOUR SKIN).
  let release = null;
  const you = (open) => {
    body.classList.toggle('m-you', open);
    if (open) { left.scrollTop = 0; if (!release && window.GoodUI) { release = GoodUI.hold(left); done.focus({ preventScroll: true }); } }
    else if (release) { release(); release = null; }
  };
  ctr.querySelector('.m-skin').onclick = () => you(true);
  done.onclick = () => you(false);
  // Escape closes the top layer only: the wardrobe, help or a dialog opened from the sheet close
  // themselves and leave the sheet open. (Capture, so this runs before they've closed.)
  const LAYERS = '.help-modal:not([hidden]), .wd-sheet:not([hidden]), .rw-modal:not([hidden]), .gu-modal';
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('m-you') && !document.querySelector(LAYERS)) you(false);
  }, true);

  // ---------- The bar: SAVE TO WARDROBE + SHARE ----------
  const bar = document.createElement('div');
  bar.className = 'm-bar';
  const share = document.createElement('button');
  share.type = 'button'; share.className = 'm-share mono'; share.setAttribute('aria-label', 'Share this fit'); share.textContent = 'SHARE ↗';
  share.onclick = async () => {
    const url = location.href;
    try { if (navigator.share) { await navigator.share({ title: 'My fit · MAKER® · GOOD®', url }); return; } } catch { return; }
    try { await navigator.clipboard.writeText(url); share.textContent = 'COPIED ✓'; setTimeout(() => { share.textContent = 'SHARE ↗'; }, 1600); }
    catch { if (window.GoodUI) GoodUI.ask({ title: 'SHARE THIS FIT', label: 'COPY THE LINK', value: url, ok: 'DONE', cancel: '', allowEmpty: true }); }   // no share, no clipboard: copy it by hand
  };
  // A locked piece in the look: the note under DOWNLOAD (hidden on phones) comes up over the bar,
  // with its SWAP FOR … button (js/app.js handles [data-swap] wherever it is).
  const lock = document.createElement('div');
  lock.className = 'm-lock mono'; lock.hidden = true; lock.setAttribute('role', 'status');
  const syncLock = () => {
    const on = body.classList.contains('look-locked');
    lock.hidden = !on;
    if (on) lock.innerHTML = $('downloadHint').innerHTML;
  };
  new MutationObserver(syncLock).observe($('downloadHint'), { childList: true, subtree: true, characterData: true });
  new MutationObserver(syncLock).observe(body, { attributes: true, attributeFilter: ['class'] });
  // The account toast (js/account.js) comes up above the bar (and the lock note), not over SAVE TO WARDROBE.
  const toastEl = $('acctToast');
  const liftToast = () => {
    if (!toastEl || toastEl.hidden) return;
    const top = Math.min(...[bar, lock].filter((el) => el.isConnected && !el.hidden).map((el) => el.getBoundingClientRect().top), innerHeight);
    toastEl.style.bottom = mq.matches && bar.isConnected ? `${Math.round(innerHeight - top + 12)}px` : '';
  };
  if (toastEl) new MutationObserver(liftToast).observe(toastEl, { attributes: true, attributeFilter: ['hidden'] });
  const save = $('saveLook');
  // Desktop: the actions (DOWNLOAD SKIN, SAVE TO WARDROBE, MINECRAFT STAND) sit together under the model.
  const acts = document.createElement('div');
  acts.className = 'mk-actions';
  stage.after(acts);
  acts.append($('download'), $('downloadHint'), save, $('mcStand'));
  // GOOD® COINS, in one line: under the actions on a computer, at the foot of the pieces on phones.
  const coins = document.createElement('p');
  coins.className = 'mk-coins';
  coins.innerHTML = '<a href="account">GOOD® COINS</a> are free. Save a fit, earn 10. <a href="crates">Open a crate</a> for 5.';
  // Move SAVE TO WARDROBE into the bar on phones, and back on wider screens.
  function place() {
    const m = mq.matches;
    (m ? panel : acts).append(coins);
    if (m && tabs.parentNode !== right) right.prepend(tabs);
    if (!m && tabs.parentNode !== panel) panel.prepend(tabs);
    if (m && save.parentNode !== bar) { bar.append(save, share); right.append(lock, bar); }
    if (!m && save.parentNode === bar) { acts.insertBefore(save, $('mcStand')); bar.remove(); lock.remove(); setOpen(false); you(false); }
    // the stage sits under the header, however tall it wraps
    const h = document.querySelector('.site-header');
    if (h) document.documentElement.style.setProperty('--mh', `${h.offsetHeight}px`);
  }
  mq.addEventListener('change', place);
  addEventListener('resize', place);
  place();
})();
