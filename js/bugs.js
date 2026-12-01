// GOOD® BUGS (/bugs): testers file tickets, with screenshots or video, and follow them to the fix.
// Everyone else gets the 404 page (the API answers 404 to them too). Files go up in 512 KB chunks.
(() => {
  const $ = (id) => document.getElementById(id);
  const CHUNK = 512 * 1024, MAX_IMAGE = 15 * 1024 * 1024, MAX_VIDEO = 60 * 1024 * 1024;
  const LABEL = { SUBMITTED: 'SUBMITTED', REVIEWED: 'REVIEWED', IMPLEMENTED: 'IMPLEMENTED', WONT_FIX: 'WON’T FIX' };
  const day = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }).toUpperCase();
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  const post = async (body) => {
    const r = await fetch('api/bugs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.error || r.status), { code: j.error });
    return j;
  };
  const b64 = (buf) => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };

  // Big phone screenshots get scaled to 2000 px and saved as JPEG before upload; videos go as they are.
  async function shrink(file) {
    if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size < 1.5 * 1024 * 1024) return file;
    try {
      const bmp = await createImageBitmap(file), s = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
      const c = document.createElement('canvas'); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.88));
      return blob ? new File([blob], file.name.replace(/\.\w+$/, '.jpg'), { type: 'image/jpeg' }) : file;
    } catch { return file; }
  }
  async function upload(id, file, onPart) {
    const buf = await file.arrayBuffer(), total = Math.max(1, Math.ceil(buf.byteLength / CHUNK));
    let mid = '';
    for (let i = 0; i < total; i++) {
      const j = await post({ action: 'media', id, mid, i, total, type: file.type, name: file.name, size: buf.byteLength, data: b64(buf.slice(i * CHUNK, (i + 1) * CHUNK)) });
      mid = j.mid; onPart(i + 1, total);
    }
  }
  async function fetchMedia(m) {
    const parts = [];
    for (let i = 0; i < m.total; i++) { const r = await fetch(`api/bugs?media=${m.mid}&i=${i}`); if (!r.ok) throw new Error('gone'); parts.push(await r.arrayBuffer()); }
    return URL.createObjectURL(new Blob(parts, { type: m.type }));
  }

  function ticket(t) {
    const li = el('li', 'bg-t');
    const meta = el('p', 'bg-meta');
    meta.append(el('span', `bg-s bg-s-${t.status}`, LABEL[t.status] || t.status), `${t.by} · ${day(t.created)} · ${t.page || '—'} · ${t.device || '—'}`);
    li.append(meta, el('h3', '', t.title), el('p', 'bg-body', t.body));
    if (t.media.length) {
      const box = el('div', 'bg-media');
      for (const m of t.media) {
        if (!m.done) { box.append(el('span', 'bg-meta', `${m.name}: UPLOAD DIDN’T FINISH`)); continue; }
        const b = el('button', '', `${m.type.startsWith('video') ? 'PLAY' : 'SHOW'} ${m.name || 'FILE'}`);
        b.type = 'button';
        b.onclick = async () => {
          b.disabled = true; b.textContent = 'LOADING…';
          try {
            const url = await fetchMedia(m);
            const v = m.type.startsWith('video') ? Object.assign(el('video'), { src: url, controls: true, playsInline: true }) : Object.assign(el('img'), { src: url, alt: m.name || 'Screenshot' });
            b.replaceWith(v);
          } catch { b.textContent = 'NO LONGER STORED'; }
        };
        box.append(b);
      }
      li.append(box);
    }
    if ((t.notes || []).length) {
      const ul = el('ul', 'bg-notes');
      for (const n of t.notes) { const x = el('li'); x.append(el('b', '', `${n.by} · ${day(n.at)}`), n.text); ul.append(x); }
      li.append(ul);
    }
    if (t.solution) { const s = el('p', 'bg-sol'); s.append(el('b', '', t.status === 'WONT_FIX' ? 'WHY NOT' : 'THE FIX'), t.solution); li.append(s); }
    if (t.status === 'SUBMITTED' || t.status === 'REVIEWED') {
      const f = el('form', 'bg-add'); const i = el('input'); i.placeholder = 'Add something…'; i.maxLength = 2000;
      const go = el('button', '', 'ADD'); go.type = 'submit'; f.append(i, go);
      f.onsubmit = async (e) => { e.preventDefault(); if (!i.value.trim()) return; go.disabled = true; try { await post({ action: 'note', id: t.id, text: i.value }); load(); } catch { go.disabled = false; } };
      li.append(f);
    }
    return li;
  }

  async function load() {
    let r, tickets;
    try {
      r = await fetch('api/bugs', { cache: 'no-store' });
      if (r.ok) ({ tickets } = await r.json());
    } catch { r = null; }
    // Offline or a server error: say so (the desk stays as it was if it's already showing).
    if (!r || r.status >= 500 || (r.ok && !Array.isArray(tickets))) { $('down').hidden = false; return; }
    $('down').hidden = true;
    if (!r.ok) { $('nope').hidden = false; $('desk').hidden = true; document.title = 'NOT FOUND · GOOD®'; return; }
    $('desk').hidden = false; $('nope').hidden = true;
    $('none').hidden = tickets.length > 0;
    $('list').replaceChildren(...tickets.map(ticket));
  }

  const form = $('form'), files = form.elements.files;
  files.onchange = () => $('picked').replaceChildren(...[...files.files].map((f) => el('span', '', `${f.name} · ${(f.size / 1048576).toFixed(1)} MB`)));
  form.onsubmit = async (e) => {
    e.preventDefault();
    const send = $('send'), msg = $('msg'), picked = [...files.files].slice(0, 6);
    for (const f of picked) {
      const big = f.type.startsWith('video') ? f.size > MAX_VIDEO : f.size > MAX_IMAGE * 3;
      if (big) { msg.textContent = `${f.name} IS TOO BIG (VIDEOS UP TO 60 MB).`; return; }
    }
    send.disabled = true; msg.textContent = 'SENDING…';
    try {
      const { id } = await post({ action: 'create', title: form.elements.title.value, page: form.elements.page.value, device: form.elements.device.value, body: form.elements.body.value });
      for (const [n, f0] of picked.entries()) {
        const f = await shrink(f0);
        if (f.size > (f.type.startsWith('video') ? MAX_VIDEO : MAX_IMAGE)) { msg.textContent = `${f.name} IS TOO BIG, SKIPPED.`; continue; }
        await upload(id, f, (i, total) => { msg.textContent = `UPLOADING ${n + 1} OF ${picked.length} · ${Math.round((i / total) * 100)}%`; });
      }
      form.reset(); $('picked').replaceChildren(); msg.textContent = 'SENT. THANK YOU.';
      load();
    } catch (err) {
      msg.textContent = err.code === 'slow_down' ? 'TOO MANY AT ONCE. WAIT A MINUTE.' : 'COULDN’T SEND IT. TRY AGAIN.';
    } finally { send.disabled = false; }
  };
  load();
})();
