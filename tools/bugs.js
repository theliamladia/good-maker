// GOOD® BUGS from the command line, for the Friday review (see .claude/skills/good-bugs/SKILL.md).
// Requests are signed with GOOD_LOCK_KEY (HMAC over a timestamp; the key never leaves this machine).
//
//   node tools/bugs.js list [STATUS]            tickets (all, or one status), newest first
//   node tools/bugs.js show <id> [dir]          one ticket in full; downloads its files into dir
//   node tools/bugs.js status <id> <STATUS> ["solution"]   SUBMITTED | REVIEWED | IMPLEMENTED | WONT_FIX
//   node tools/bugs.js note <id> "text"          add a note (shows as GOOD® on the page)
//
// BUGS_URL overrides the site (default https://good.leems.me), e.g. http://localhost:8798 for the dev server.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = (process.env.BUGS_URL || 'https://good.leems.me').replace(/\/$/, '');
const KEY = process.env.GOOD_LOCK_KEY;
if (!KEY) { console.error('GOOD_LOCK_KEY is not set in this environment.'); process.exit(1); }

const sign = (method) => { const ts = String(Date.now()); return { 'x-good-ts': ts, 'x-good-sig': crypto.createHmac('sha256', Buffer.from(KEY, 'base64')).update(`${ts}|${method}|bugs`).digest('hex') }; };
async function api(method, query = '', body) {
  const r = await fetch(`${BASE}/api/bugs${query}`, { method, headers: { ...sign(method), ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
  if (!r.ok) throw new Error(`${method} /api/bugs${query}: ${r.status} ${await r.text()}`);
  return r;
}
const day = (iso) => (iso || '').slice(0, 10);
const ext = (type) => ({ 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' }[type] || 'bin');

(async () => {
  const [cmd, a, b, c] = process.argv.slice(2);
  if (cmd === 'list') {
    const { tickets } = await (await api('GET')).json();
    const rows = tickets.filter((t) => !a || t.status === a.toUpperCase());
    if (!rows.length) { console.log(a ? `No ${a.toUpperCase()} tickets.` : 'No tickets.'); return; }
    for (const t of rows) console.log(`${t.id}  ${t.status.padEnd(11)}  ${day(t.created)}  ${t.by}  ${t.title}  [${t.page || '?'} · ${t.device || '?'} · ${t.media.length} file(s)]`);
    return;
  }
  if (cmd === 'show') {
    const { tickets } = await (await api('GET')).json();
    const t = tickets.find((x) => x.id === a);
    if (!t) { console.error('No ticket', a); process.exit(1); }
    console.log(`${t.title}\n${t.status} · by ${t.by} · ${t.created}\nPAGE: ${t.page}\nDEVICE: ${t.device}\n\n${t.body}\n`);
    for (const n of t.notes || []) console.log(`NOTE (${n.by}, ${day(n.at)}): ${n.text}`);
    if (t.solution) console.log(`\nSOLUTION: ${t.solution}`);
    const dir = b || path.join(process.env.TMPDIR || '/tmp', 'good-bugs', t.id);
    if (t.media.length) fs.mkdirSync(dir, { recursive: true });
    for (const m of t.media) {
      if (!m.done) { console.log(`FILE ${m.name}: upload never finished, skipped`); continue; }
      const parts = [];
      for (let i = 0; i < m.total; i++) parts.push(Buffer.from(await (await api('GET', `?media=${m.mid}&i=${i}`)).arrayBuffer()));
      const f = path.join(dir, `${m.mid}.${ext(m.type)}`);
      fs.writeFileSync(f, Buffer.concat(parts));
      console.log(`FILE ${m.name} (${m.type}, ${Math.round(m.size / 1024)} KB): ${f}`);
    }
    return;
  }
  if (cmd === 'status') {
    await api('POST', '', { action: 'status', id: a, status: String(b || '').toUpperCase(), ...(c !== undefined ? { solution: c } : {}) });
    console.log(`${a} -> ${String(b).toUpperCase()}`);
    return;
  }
  if (cmd === 'note') { await api('POST', '', { action: 'note', id: a, text: b }); console.log('noted'); return; }
  console.log('usage: node tools/bugs.js list [STATUS] | show <id> [dir] | status <id> <STATUS> ["solution"] | note <id> "text"');
})().catch((e) => { console.error(e.message); process.exit(1); });
