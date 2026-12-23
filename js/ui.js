// GoodUI: the house dialog, in place of the browser's prompt() and confirm(), and the
// two-step button (first press asks, second press does it) used for small removals.
//   const name = await GoodUI.ask({ title: 'RENAME FIT', label: '…', value, max: 32 });   // string, or null
//   if (await GoodUI.confirm({ title: 'DELETE ACCOUNT?', body: '…', ok: 'DELETE', danger: true })) …
//   if (!GoodUI.arm(btn, 'REMOVE?')) return;   // in a click handler: true on the second press
//   const release = GoodUI.hold(dialogEl); … release();   // a dialog holds the page while it's open
(() => {
  // A dialog that's open holds the page: the page behind doesn't scroll, Tab stays inside it, and
  // when it lets go, focus goes back to whatever opened it. They stack (the newest holds Tab).
  const holds = [];
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function hold(el) {
    const h = { el, prev: document.activeElement };
    const root = document.documentElement;
    if (!holds.length) {
      const bar = innerWidth - root.clientWidth;   // keep the page where it is when the scrollbar goes
      document.body.style.overflow = 'hidden'; root.style.paddingRight = bar > 0 ? `${bar}px` : '';
    }
    holds.push(h);
    return () => {
      const i = holds.indexOf(h);
      if (i < 0) return;
      holds.splice(i, 1);
      if (!holds.length) { document.body.style.overflow = ''; root.style.paddingRight = ''; }
      if (h.prev && h.prev.isConnected && h.prev.focus) h.prev.focus({ preventScroll: true });
    };
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !holds.length) return;
    const el = holds[holds.length - 1].el;
    const f = [...el.querySelectorAll(FOCUSABLE)].filter((x) => x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden');
    if (!f.length) { e.preventDefault(); return; }
    const first = f[0], last = f[f.length - 1], at = document.activeElement;
    if (!el.contains(at)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
    else if (e.shiftKey && at === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
  });

  function open({ title, body, label, value, max, ok = 'OK', cancel = 'CANCEL', danger = false, input = false, allowEmpty = false }) {
    return new Promise((resolve) => {
      const back = document.createElement('div');
      back.className = 'gu-modal';
      back.innerHTML = `<form class="gu-card" role="dialog" aria-modal="true" aria-labelledby="guTitle">
        <h2 class="gu-title mono" id="guTitle"></h2><p class="gu-body"></p>
        <label class="gu-field mono" hidden><span></span><input type="text" autocomplete="off" spellcheck="false"></label>
        <div class="gu-actions"><button type="button" class="gu-cancel mono"></button><button type="submit" class="gu-ok mono"></button></div>
      </form>`;
      const $ = (s) => back.querySelector(s);
      $('.gu-title').textContent = title || '';
      $('.gu-body').textContent = body || ''; $('.gu-body').hidden = !body;
      $('.gu-ok').textContent = ok; $('.gu-cancel').textContent = cancel; $('.gu-cancel').hidden = !cancel;
      $('.gu-ok').classList.toggle('danger', danger);
      const field = $('.gu-field'), inp = $('input');
      if (input) {
        field.hidden = false; field.querySelector('span').textContent = label || '';
        inp.value = value || ''; if (max) inp.maxLength = max;
      } else field.remove();   // .gu-field's display: block beats [hidden]: a confirm showed an empty input you could Tab into
      let release = () => {};
      const done = (v) => { back.remove(); document.removeEventListener('keydown', key); release(); resolve(v); };
      const key = (e) => { if (e.key === 'Escape') done(input ? null : false); };
      $('.gu-cancel').onclick = () => done(input ? null : false);
      back.onclick = (e) => { if (e.target === back) done(input ? null : false); };
      $('form').onsubmit = (e) => {
        e.preventDefault();
        if (!input) return done(true);
        const v = inp.value.trim();
        if (!v && !allowEmpty) { inp.focus(); return; }
        done(v);
      };
      document.addEventListener('keydown', key);
      document.body.append(back);
      release = hold(back);
      // A danger dialog opens on CANCEL, so a second Enter (a key repeat, a double press) can't confirm it.
      (input ? inp : danger && cancel ? $('.gu-cancel') : $('.gu-ok')).focus();
      if (input) inp.select();
    });
  }
  const ask = (o) => open({ ok: 'SAVE', ...o, input: true });
  const confirm = (o) => open(o);

  // Two-step button: the first press swaps its label for the question for a few seconds.
  function arm(btn, question = 'ARE YOU SURE?', ms = 4000) {
    if (btn.dataset.armed) { clearTimeout(+btn.dataset.armed); delete btn.dataset.armed; btn.textContent = btn.dataset.label; btn.classList.remove('armed'); return true; }
    btn.dataset.label = btn.textContent; btn.textContent = question; btn.classList.add('armed');
    btn.dataset.armed = setTimeout(() => { delete btn.dataset.armed; btn.textContent = btn.dataset.label; btn.classList.remove('armed'); }, ms);
    return false;
  }
  window.GoodUI = { ask, confirm, arm, hold };
})();
