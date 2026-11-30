// Vercel serverless function: GOOD® BUGS, a private ticket desk for testers and the owner.
// Nobody else can see that it exists: every request from anyone else gets a 404.
//
// Tickets move SUBMITTED -> REVIEWED (the owner said yes) -> IMPLEMENTED (with the solution), or WONT_FIX.
// Testers file tickets and add notes on the page (/bugs). The owner never has to open it: each Friday a
// scheduled Claude session reads the tickets with tools/bugs.js, signed with GOOD_LOCK_KEY (an HMAC over
// a timestamp, so the key itself never travels), and moves them along.
//
//   GET  /api/bugs                                  -> { tickets: [...] }           (tester, owner or signed)
//   GET  /api/bugs?media=<mid>&i=<n>                -> one raw chunk of a file      (same)
//   POST /api/bugs { action: 'create', title, page, device, body }          -> { id }
//   POST /api/bugs { action: 'note', id, text }                             -> { ok }
//   POST /api/bugs { action: 'media', id, mid, i, total, type, name, size, data(base64) }   (chunked upload)
//   POST /api/bugs { action: 'status', id, status, solution }                (owner or signed only)
//
// Storage (Upstash Redis): bugs:ids (list, newest first), bug:<id> (JSON), bugmedia:<mid> (JSON meta),
// bugmedia:<mid>:<i> (base64 chunk). Files are split into 512 KB chunks because Vercel functions take at
// most 4.5 MB per request and response. A closed ticket's files expire 60 days after it closes.
const crypto = require('crypto');
const { redis, configured, overLimit, parseBody } = require('./_redis');
const { currentUser, isOwner } = require('./_account');

// Testers: the profile slugs (as in /profiles/<slug>) allowed in besides the owner. Add a slug to let someone in.
const TESTERS = ['mova', 'mova_tv'];
const STATUSES = ['SUBMITTED', 'REVIEWED', 'IMPLEMENTED', 'WONT_FIX'];
const CHUNK = 512 * 1024;
const MAX_IMAGE = 15 * 1024 * 1024, MAX_VIDEO = 60 * 1024 * 1024, MAX_FILES = 6;
const KEEP_CLOSED = 60 * 86400;
const ID = /^[A-Za-z0-9_-]{8,24}$/;

const clean = (s, max, multiline) => String(s || '')
  .replace(multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, '')
  .replace(/\n{4,}/g, '\n\n\n').trim().slice(0, max);
const newId = () => crypto.randomBytes(9).toString('base64url');

// Signed requests from tools/bugs.js: x-good-ts (ms) + x-good-sig = HMAC-SHA256(GOOD_LOCK_KEY, ts + method + path).
function signed(req) {
  const key = process.env.GOOD_LOCK_KEY, ts = String(req.headers['x-good-ts'] || ''), sig = String(req.headers['x-good-sig'] || '');
  if (!key || !/^\d{13}$/.test(ts) || !/^[a-f0-9]{64}$/.test(sig) || Math.abs(Date.now() - Number(ts)) > 5 * 60 * 1000) return false;
  const want = crypto.createHmac('sha256', Buffer.from(key, 'base64')).update(`${ts}|${req.method}|bugs`).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(want), Buffer.from(sig));
}
// Who is asking: 'owner', 'signed', a tester's slug, or null (null always gets a 404).
async function who(req) {
  if (signed(req)) return 'signed';
  const user = await currentUser(req);
  if (!user) return null;
  if (isOwner(user)) return 'owner';
  for (const slug of TESTERS) if ((await redis('GET', `profile:${slug}`)) === user.uid) return { slug, user };
  return null;
}
const nameOf = (w) => (w === 'owner' ? 'LEEMS' : w === 'signed' ? 'GOOD®' : w.user.name);

async function getTicket(id) { const raw = ID.test(id) ? await redis('GET', `bug:${id}`) : null; return raw ? JSON.parse(raw) : null; }
const putTicket = (t) => redis('SET', `bug:${t.id}`, JSON.stringify(t));

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (!configured()) { res.status(404).json({ error: 'not_found' }); return; }
  try {
    const w = await who(req);
    if (!w) { res.status(404).json({ error: 'not_found' }); return; }

    if (req.method === 'GET') {
      const q = req.query || {};
      if (q.media) {   // one chunk of a file, as raw bytes
        const mid = String(q.media), i = Number(q.i) || 0;
        const meta = ID.test(mid) ? await redis('GET', `bugmedia:${mid}`) : null;
        if (!meta) { res.status(404).json({ error: 'not_found' }); return; }
        const m = JSON.parse(meta);
        if (i < 0 || i >= m.total) { res.status(400).json({ error: 'chunk' }); return; }
        const b64 = await redis('GET', `bugmedia:${mid}:${i}`);
        if (!b64) { res.status(410).json({ error: 'gone' }); return; }
        res.setHeader('Content-Type', 'application/octet-stream');
        res.status(200).send(Buffer.from(b64, 'base64'));
        return;
      }
      const ids = (await redis('LRANGE', 'bugs:ids', 0, 199)) || [];
      const tickets = [];
      for (const id of ids) {
        const t = await getTicket(id); if (!t) continue;
        t.media = [];
        for (const mid of t.mids || []) { const raw = await redis('GET', `bugmedia:${mid}`); if (raw) t.media.push(JSON.parse(raw)); }
        delete t.mids; tickets.push(t);
      }
      res.status(200).json({ tickets, you: typeof w === 'string' ? w : 'tester' });
      return;
    }

    if (req.method !== 'POST') { res.status(405).json({ error: 'method' }); return; }
    const body = parseBody(req);
    if (await overLimit(req, 'bugs', 120)) { res.status(429).json({ error: 'slow_down' }); return; }

    if (body.action === 'create') {
      const t = {
        id: newId(), title: clean(body.title, 120), page: clean(body.page, 120), device: clean(body.device, 60),
        body: clean(body.body, 4000, true), status: 'SUBMITTED', by: nameOf(w), created: new Date().toISOString(),
        notes: [], solution: '', mids: [],
      };
      if (!t.title || !t.body) { res.status(400).json({ error: 'empty' }); return; }
      t.updated = t.created;
      await putTicket(t); await redis('LPUSH', 'bugs:ids', t.id);
      res.status(200).json({ id: t.id });
      return;
    }

    const t = await getTicket(String(body.id || ''));
    if (!t) { res.status(404).json({ error: 'not_found' }); return; }

    if (body.action === 'note') {
      const text = clean(body.text, 2000, true);
      if (!text) { res.status(400).json({ error: 'empty' }); return; }
      t.notes.push({ by: nameOf(w), text, at: new Date().toISOString() }); t.updated = new Date().toISOString();
      await putTicket(t);
      res.status(200).json({ ok: true });
      return;
    }

    if (body.action === 'media') {
      const type = String(body.type || ''), i = Number(body.i), total = Number(body.total), size = Number(body.size);
      const video = /^video\/(mp4|webm|quicktime)$/.test(type), image = /^image\/(png|jpeg|webp|gif)$/.test(type);
      if (!(video || image) || !Number.isInteger(i) || !Number.isInteger(total) || i < 0 || i >= total || total < 1
        || size > (video ? MAX_VIDEO : MAX_IMAGE) || total !== Math.ceil(size / CHUNK)) { res.status(400).json({ error: 'file' }); return; }
      const data = String(body.data || '');
      if (!/^[A-Za-z0-9+/=]+$/.test(data) || Buffer.from(data, 'base64').length > CHUNK) { res.status(400).json({ error: 'chunk' }); return; }
      let mid = String(body.mid || '');
      if (i === 0) {
        if ((t.mids || []).length >= MAX_FILES) { res.status(400).json({ error: 'too_many' }); return; }
        mid = newId();
        await redis('SET', `bugmedia:${mid}`, JSON.stringify({ mid, type, name: clean(body.name, 80), size, total, done: false, at: new Date().toISOString() }));
        t.mids = [...(t.mids || []), mid]; t.updated = new Date().toISOString(); await putTicket(t);
      } else if (!ID.test(mid) || !(t.mids || []).includes(mid)) { res.status(400).json({ error: 'mid' }); return; }
      await redis('SET', `bugmedia:${mid}:${i}`, data);
      if (i === total - 1) {
        const m = JSON.parse(await redis('GET', `bugmedia:${mid}`)); m.done = true;
        await redis('SET', `bugmedia:${mid}`, JSON.stringify(m));
      }
      res.status(200).json({ mid });
      return;
    }

    if (body.action === 'status') {
      if (w !== 'owner' && w !== 'signed') { res.status(403).json({ error: 'owner_only' }); return; }
      const status = String(body.status || '');
      if (!STATUSES.includes(status)) { res.status(400).json({ error: 'status' }); return; }
      t.status = status; t.updated = new Date().toISOString();
      if (typeof body.solution === 'string') t.solution = clean(body.solution, 4000, true);
      t.history = [...(t.history || []), { status, at: t.updated }];
      await putTicket(t);
      if (status === 'IMPLEMENTED' || status === 'WONT_FIX') {   // closed: its files go after 60 days
        for (const mid of t.mids || []) {
          const raw = await redis('GET', `bugmedia:${mid}`); if (!raw) continue;
          const m = JSON.parse(raw);
          await redis('EXPIRE', `bugmedia:${mid}`, KEEP_CLOSED);
          for (let i = 0; i < m.total; i++) await redis('EXPIRE', `bugmedia:${mid}:${i}`, KEEP_CLOSED);
        }
      }
      res.status(200).json({ ok: true });
      return;
    }

    res.status(400).json({ error: 'action' });
  } catch (e) {
    res.status(500).json({ error: 'server' });
  }
};
