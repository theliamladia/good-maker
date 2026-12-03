// Vercel serverless function: the GOOD® CRATE.
//   GET  /api/crate?crate=2             -> GOOD® CRATE Nº002 (ART® IN MOTION): { price, refund, open, items: [... pulled] }
//   POST /api/crate { action: 'open', crate: 2 } -> the same, rolled from Nº002
//   GET  /api/crate?crate=3 · POST { action: 'open', crate: 3 } -> GOOD® CRATE Nº003 (DYNAMICS® I), the same way
//   GET  /api/crate?crate=4 · POST { action: 'open', crate: 4 } -> GOOD® CRATE Nº004 (IM WEEWY SOWWY): open (and opensAt)
//        say whether it can be opened yet; the response to a pull may carry bonus: [...] (the SOWWY set, api/_crate.js)
//   GET  /api/crate                     -> { price, refund, goldOdds, items: [{ id, name, color, tier, pct, pulled }] }
//   POST /api/crate { action: 'open' }  -> { roll: { id, item, serial, gold, dup }, coins }
//   POST /api/crate { action: 'reset' } -> owner only: clears the owner's own pulls (testing; serials are never reused)
//   GET  /api/crate?market=1           -> MARKET®: { listings: [{ lid, item, serial, price, seller, at, mine }], sales: [...], trades: [...yours] }
//   POST /api/crate { action: 'list', entry, price } | { action: 'unlist', lid } | { action: 'buy', lid }
//   GET  /api/crate?crate=house         -> HOUSE® (api/_house.js): { open, shelf: [4 pieces], items: [every piece shown so far] }
//   GET  /api/crate?house=mine          -> the HOUSE® pieces you own and today's shelf (to try on), as a MAKER® catalogue { tops, pants }
//   POST /api/crate { action: 'house', hid } -> buy that HOUSE® piece (one of one); another takes its place
//   GET  /api/crate?casino=1 · POST { action: 'casino', game, move, ... } -> GOOD® CASINO (api/_casino.js)
//   POST /api/crate { action: 'grade', entry } -> UBIQUITY®: send that copy to be graded (10 GOOD® COINS, 24 hours; api/_grade.js)
// Signed in only. Opening costs 5 GOOD® COINS; the roll happens here, never on
// the page. Every roll is serialized per item (GD-001, GD-002, ...) and added to
// the account's inventory (user:<uid>:inv). A piece you already had refunds 2.
// Owning at least one serialized copy unlocks that piece in MAKER®.
const crypto = require('crypto');
const { redis, configured, overLimit, parseBody } = require('./_redis');
const { currentUser, saveUser, isOwner, slugOf } = require('./_account');
const { ITEMS, ODDS, GOLD_ODDS, PRICE, REFUND, table, ITEMS2, ODDS2, table2, ITEMS3, ODDS3, table3, OPEN4, ITEMS4, ODDS4, table4, SOWWY_SET } = require('./_crate');
// GOOD® CRATE Nº004 opens at OPEN4 (CRATE4_EARLY=1 opens it early on the local dev server only).
const open4 = () => Date.now() >= OPEN4 || (process.env.CRATE4_EARLY === '1' && !process.env.VERCEL);
const ACH = require('./_achievements');
const HOUSE = require('./_house');
const CASINO = require('./_casino');
const GRADE = require('./_grade');

// Weighted pick in hundredths of a percent, from a cryptographic RNG.
function pick(odds) {
  const total = odds.reduce((a, [, p]) => a + Math.round(p * 100), 0);
  let r = crypto.randomInt(0, total);
  for (const [id, p] of odds) { r -= Math.round(p * 100); if (r < 0) return id; }
  return odds[odds.length - 1][0];
}
// The SOWWY set: the pull that completes it (an I'M SOWWY SHIRT® from Nº001 + the IM WEEWY SOWWY SHIRT® II)
// says so once. The DOUBBIE® IIs themselves unlock through api/_account.js (unlocksFor), from what's owned.
async function sowwySet(uid) {
  const owned = new Set((await redis('SMEMBERS', `user:${uid}:owned`)) || []);
  const done = SOWWY_SET.needAny.some((i) => owned.has(i)) && SOWWY_SET.needAll.every((i) => owned.has(i));
  if (!done || !(await redis('SET', `user:${uid}:set:sowwy`, 1, 'NX'))) return null;
  return SOWWY_SET.unlock.map((id) => ({ id, name: 'DOUBBIE® II', color: id.endsWith('sowwy-weewy') ? "I'M SOWWY/IM WEEWY SOWWY" : "IM WEEWY SOWWY/I'M SOWWY" }));
}
const serialOf = (n) => `GD-${String(n).padStart(3, '0')}`;

// MARKET®: spare copies listed for GOOD® COINS. Listing moves the copy out of the seller's
// inventory into the market (hash market: lid -> { lid, uid, seller, entry, price, at });
// buying moves it, serial and all, into the buyer's inventory and the coins to the seller.
// Any copy can be listed; listing your last copy locks that piece again in MAKER® until it
// sells or comes back (unlist). Every crate's pieces trade; the owner's GD-999 set never does.
const MARKET_MAX_PRICE = 9999, MARKET_MAX_LISTINGS = 20;
async function marketRows() {
  const flat = (await redis('HGETALL', 'market')) || [];
  const rows = [];
  for (let i = 0; i < flat.length; i += 2) { try { rows.push(JSON.parse(flat[i + 1])); } catch {} }
  return rows.sort((a, b) => b.at.localeCompare(a.at));
}
// Hold an account's coin lock (the same one opening a crate uses), so coins can't be spent twice.
const lockUser = async (uid) => !!(await redis('SET', `crate:lock:${uid}`, 1, 'EX', 10, 'NX'));
const unlockUser = (uid) => redis('DEL', `crate:lock:${uid}`);
// MY TRADES: each account's own market history (newest first, last 200).
async function logTrade(uid, row) {
  await redis('LPUSH', `user:${uid}:trades`, JSON.stringify({ ...row, at: row.at || new Date().toISOString() }));
  await redis('LTRIM', `user:${uid}:trades`, 0, 199);
}
async function market(me, body, res) {
  const action = body.action;
  if (action === 'list') {
    const price = Math.floor(+body.price);
    if (!(price >= 1 && price <= MARKET_MAX_PRICE)) { res.status(400).json({ error: 'price' }); return; }
    if (!(await lockUser(me.uid))) { res.status(409).json({ error: 'busy' }); return; }
    try {
      const mine = (await marketRows()).filter((l) => l.uid === me.uid);
      if (mine.length >= MARKET_MAX_LISTINGS) { res.status(400).json({ error: 'too_many' }); return; }
      const raws = (await redis('LRANGE', `user:${me.uid}:inv`, 0, -1)) || [];
      const raw = raws.find((r) => JSON.parse(r).id === body.entry);
      if (!raw) { res.status(404).json({ error: 'not_found' }); return; }
      const entry = JSON.parse(raw);
      if (entry.serial === 'GD-999') { res.status(400).json({ error: 'not_tradable' }); return; }
      if (entry.ready && Date.parse(entry.ready) > Date.now()) { res.status(400).json({ error: 'at_atelier' }); return; }   // UBIQUITY®: back first
      if (!(await redis('LREM', `user:${me.uid}:inv`, 1, raw))) { res.status(409).json({ error: 'busy' }); return; }
      // That was the last copy: the piece is no longer owned (locked in MAKER® again).
      if (raws.filter((r) => JSON.parse(r).item === entry.item).length < 2) await redis('SREM', `user:${me.uid}:owned`, entry.item);
      const listing = { lid: crypto.randomBytes(8).toString('base64url'), uid: me.uid, seller: me.name || 'GOOD®', entry, price, at: new Date().toISOString() };
      await redis('HSET', 'market', listing.lid, JSON.stringify(listing));
      await logTrade(me.uid, { type: 'list', item: entry.item, serial: entry.serial, price, at: listing.at });
      res.status(200).json({ ok: true, lid: listing.lid }); return;
    } finally { await unlockUser(me.uid); }
  }
  const raw = await redis('HGET', 'market', String(body.lid || ''));
  if (!raw) { res.status(410).json({ error: 'gone' }); return; }
  const listing = JSON.parse(raw);
  if (action === 'unlist') {
    if (listing.uid !== me.uid && !isOwner(me)) { res.status(403).json({ error: 'not_yours' }); return; }
    if (!(await redis('HDEL', 'market', listing.lid))) { res.status(410).json({ error: 'gone' }); return; }
    await redis('LPUSH', `user:${listing.uid}:inv`, JSON.stringify(listing.entry));
    await redis('SADD', `user:${listing.uid}:owned`, listing.entry.item);
    await logTrade(listing.uid, { type: 'unlist', item: listing.entry.item, serial: listing.entry.serial, price: listing.price });
    res.status(200).json({ ok: true }); return;
  }
  if (action !== 'buy') { res.status(400).json({ error: 'action' }); return; }
  if (listing.uid === me.uid) { res.status(400).json({ error: 'own_listing' }); return; }
  if (!(await lockUser(me.uid))) { res.status(409).json({ error: 'busy' }); return; }
  if (!(await lockUser(listing.uid))) { await unlockUser(me.uid); res.status(409).json({ error: 'busy' }); return; }
  try {
    const buyer = JSON.parse((await redis('GET', `user:${me.uid}`)) || 'null');
    if (!buyer) { res.status(401).json({ error: 'signed_out' }); return; }
    if ((buyer.coins || 0) < listing.price) { res.status(402).json({ error: 'coins', coins: buyer.coins || 0 }); return; }
    // Claim the listing first: only one buyer can ever remove it.
    if (!(await redis('HDEL', 'market', listing.lid))) { res.status(410).json({ error: 'gone' }); return; }
    buyer.coins = (buyer.coins || 0) - listing.price;
    await saveUser(buyer);
    const seller = JSON.parse((await redis('GET', `user:${listing.uid}`)) || 'null');
    if (seller) { seller.coins = (seller.coins || 0) + listing.price; await saveUser(seller); }
    const at = new Date().toISOString();
    await redis('LPUSH', `user:${buyer.uid}:inv`, JSON.stringify({ ...listing.entry, bought: at }));
    await redis('SADD', `user:${buyer.uid}:owned`, listing.entry.item);
    await redis('LPUSH', 'market:sales', JSON.stringify({ item: listing.entry.item, serial: listing.entry.serial, ...(listing.entry.grade ? { grade: listing.entry.grade } : {}), price: listing.price, at }));
    await redis('LTRIM', 'market:sales', 0, 99);
    const t = { item: listing.entry.item, serial: listing.entry.serial, price: listing.price, at };
    await logTrade(buyer.uid, { ...t, type: 'buy', with: listing.seller, withSlug: slugOf(listing.seller), balance: buyer.coins });
    await logTrade(listing.uid, { ...t, type: 'sell', with: buyer.name || 'GOOD®', withSlug: buyer.name ? slugOf(buyer.name) : undefined, balance: seller ? seller.coins : undefined });
    res.status(200).json({ ok: true, coins: buyer.coins, entry: listing.entry });
  } finally { await unlockUser(me.uid); await unlockUser(listing.uid); }
}

// One-time repair: no two copies of a piece may share a serial. The earliest
// pull keeps it; later ones move to the next free number. Every counter then
// sits at the highest serial held, so new pulls can't reuse one.
async function dedupeSerials() {
  if (!(await redis('SET', 'fix:serials-dedupe-1', 1, 'NX'))) return;
  const keys = [];
  let cursor = '0';
  do { const [next, batch] = await redis('SCAN', cursor, 'MATCH', 'user:*:inv', 'COUNT', 200); cursor = String(next); keys.push(...batch); } while (cursor !== '0');
  const byItem = {};
  for (const k of keys) for (const r of (await redis('LRANGE', k, 0, -1)) || []) {
    const e = JSON.parse(r);
    if (e.serial === 'GD-999') continue;
    (byItem[e.item] ||= []).push({ k, e });
  }
  for (const [item, list] of Object.entries(byItem)) {
    let top = Math.max(0, ...list.map(({ e }) => +e.serial.slice(3)));
    const seen = new Set();
    for (const { k, e } of list.sort((a, b) => a.e.at.localeCompare(b.e.at))) {
      if (!seen.has(e.serial)) { seen.add(e.serial); continue; }
      const serial = serialOf(++top);
      const cur = (await redis('LRANGE', k, 0, -1)) || [];
      const i = cur.findIndex((r) => JSON.parse(r).id === e.id);
      if (i >= 0) await redis('LSET', k, i, JSON.stringify({ ...e, serial }));
      seen.add(serial);
    }
    const n = +(await redis('GET', `crate:serial:${item}`)) || 0;
    if (n < top) await redis('SET', `crate:serial:${item}`, top);
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  // Owner only: who owns which serials (account names, never emails).
  if (req.method === 'GET' && req.query && req.query.ledger) {
    try {
      const me = configured() && await currentUser(req);
      if (!isOwner(me)) { res.status(403).json({ error: 'owner_only' }); return; }
      await dedupeSerials();
      const keys = [];
      let cursor = '0';
      do { const [next, batch] = await redis('SCAN', cursor, 'MATCH', 'user:*:inv', 'COUNT', 200); cursor = String(next); keys.push(...batch); } while (cursor !== '0');
      // One-time fix (owner request): CHINNY's JEAN® MOSAIC is GD-001, not GD-002.
      if (await redis('SET', 'fix:jean-mosaic-chinny-gd001', 1, 'NX')) {
        const taken = [];
        for (const k of keys) for (const r of (await redis('LRANGE', k, 0, -1)) || []) { const e = JSON.parse(r); if (e.item === 'jean-mosaic' && e.serial !== 'GD-999') taken.push(e.serial); }
        for (const k of keys) {
          const u = JSON.parse((await redis('GET', `user:${k.split(':')[1]}`)) || '{}');
          if (String(u.name || '').toUpperCase() !== 'CHINNY' || taken.includes('GD-001')) continue;
          for (const r of (await redis('LRANGE', k, 0, -1)) || []) {
            const e = JSON.parse(r);
            if (e.item === 'jean-mosaic' && e.serial === 'GD-002') { await redis('LSET', k, ((await redis('LRANGE', k, 0, -1)) || []).indexOf(r), JSON.stringify({ ...e, serial: 'GD-001' })); taken.splice(taken.indexOf('GD-002'), 1, 'GD-001'); }
          }
        }
        // The next JEAN® MOSAIC continues after the highest serial still held.
        const top = Math.max(0, ...taken.map((t) => +t.slice(3)));
        await redis('SET', 'crate:serial:jean-mosaic', top);
      }
      const rows = [];
      for (const k of keys) {
        const uid = k.split(':')[1];
        const u = JSON.parse((await redis('GET', `user:${uid}`)) || '{}');
        const inv = ((await redis('LRANGE', k, 0, -1)) || []).map((r) => JSON.parse(r)).filter((e) => e.serial !== 'GD-999');
        for (const e of inv) rows.push({ name: u.name || '(deleted)', item: e.item, serial: e.serial, at: e.at });
      }
      rows.sort((a, b) => a.item.localeCompare(b.item) || a.serial.localeCompare(b.serial));
      res.status(200).json({ rows }); return;
    } catch { res.status(502).json({ error: 'storage' }); return; }
  }
  // GOOD® CASINO: your balance, any hand in progress and your last games.
  if (req.method === 'GET' && req.query && req.query.casino) {
    try {
      const me = configured() ? await currentUser(req) : null;
      await CASINO.state(req, res, me); return;
    } catch { res.status(502).json({ error: 'storage' }); return; }
  }
  // MARKET®: what's for sale (seller names only, never account ids) and the latest sales.
  if (req.method === 'GET' && req.query && req.query.market) {
    try {
      if (!configured()) { res.status(200).json({ listings: [], sales: [] }); return; }
      const me = await currentUser(req).catch(() => null);
      const rows = await marketRows();
      // Each seller's current name, profile and whether they have a home skin (for the avatar).
      const who = {};
      for (const uid of new Set(rows.map((l) => l.uid))) {
        const u = JSON.parse((await redis('GET', `user:${uid}`)) || '{}');
        who[uid] = { name: u.name, slug: slugOf(u.name), skin: !!(await redis('EXISTS', `user:${uid}:skin`)) };
      }
      const listings = rows.map((l) => ({ lid: l.lid, item: l.entry.item, serial: l.entry.serial, ...(GRADE.isGraded(l.entry) ? { grade: l.entry.grade, rank: GRADE.rankOf(l.entry.grade), cert: l.entry.cert } : {}), price: l.price, seller: (who[l.uid] && who[l.uid].name) || l.seller, sellerSlug: who[l.uid] && who[l.uid].slug, sellerSkin: !!(who[l.uid] && who[l.uid].skin), at: l.at, mine: !!me && l.uid === me.uid }));
      // The last 100 sales feed the tape, the floor/last/change columns and 24H volume.
      const sales = ((await redis('LRANGE', 'market:sales', 0, 99)) || []).map((r) => JSON.parse(r));
      const trades = me ? ((await redis('LRANGE', `user:${me.uid}:trades`, 0, 199)) || []).map((r) => JSON.parse(r)) : [];
      // Whether each person you traded with has a home skin (for the avatar).
      const skins = {};
      for (const s of new Set(trades.map((t) => t.withSlug).filter(Boolean))) {
        const uid = await redis('GET', `profile:${s}`);
        skins[s] = !!uid && !!(await redis('EXISTS', `user:${uid}:skin`));
      }
      for (const t of trades) t.withSkin = !!skins[t.withSlug];
      res.status(200).json({ listings, sales, trades }); return;
    } catch { res.status(502).json({ error: 'storage' }); return; }
  }
  // HOUSE®: the shelf and every piece shown so far. Until it ships, only the owner sees it.
  if (req.method === 'GET' && req.query && (req.query.crate === 'house' || req.query.house)) {
    try {
      const me = configured() ? await currentUser(req).catch(() => null) : null;
      if (req.query.house === 'mine') { res.status(200).json(configured() ? await HOUSE.wardrobe(me && me.uid) : { tops: [], pants: [] }); return; }
      if (!configured() || (!HOUSE.OPEN && !isOwner(me))) { res.status(200).json({ open: false, shelf: [], items: [] }); return; }
      const shelf = await HOUSE.shelf();
      res.status(200).json({ open: true, shelf, items: await HOUSE.shown() }); return;
    } catch { res.status(502).json({ error: 'storage' }); return; }
  }
  // GOOD® CRATE Nº002 (ART® IN MOTION, /inmotion) and Nº003 (DYNAMICS® I, /dynamics): the pieces, odds and copies pulled.
  const LATER = { 2: [ITEMS2, table2], 3: [ITEMS3, table3], 4: [ITEMS4, table4] };
  const later = req.query && Object.hasOwn(LATER, String(req.query.crate)) ? LATER[String(req.query.crate)] : null;
  if (req.method === 'GET' && later) {
    let pulled = {};
    try {
      if (configured()) { const ids = Object.keys(later[0]); const n = await redis('MGET', ...ids.map((id) => `crate:serial:${id}`)); pulled = Object.fromEntries(ids.map((id, i) => [id, +(n && n[i]) || 0])); }
    } catch { pulled = {}; }
    const four = later[0] === ITEMS4;
    res.status(200).json({ price: PRICE, refund: REFUND, open: four ? open4() : true, ...(four ? { opensAt: new Date(OPEN4).toISOString(), set: SOWWY_SET } : {}), items: later[1]().map((it) => ({ ...it, pulled: pulled[it.id] })) });
    return;
  }
  if (req.method === 'GET') {
    // pulled = how many serialized copies of each piece exist (the serial counters; the owner's GD-999 set isn't counted).
    let pulled = {};
    try {
      if (configured()) { const ids = Object.keys(ITEMS); const n = await redis('MGET', ...ids.map((id) => `crate:serial:${id}`)); pulled = Object.fromEntries(ids.map((id, i) => [id, +(n && n[i]) || 0])); }
    } catch { pulled = {}; }
    res.status(200).json({ price: PRICE, refund: REFUND, goldOdds: GOLD_ODDS, items: table().map((it) => ({ ...it, pulled: pulled[it.id] })) });
    return;
  }
  if (req.method !== 'POST') { res.status(405).json({ error: 'method' }); return; }
  if (!configured()) { res.status(503).json({ error: 'not_configured' }); return; }
  try {
    const me = await currentUser(req);
    if (!me && !CASINO.OPEN && parseBody(req).action === 'casino') { res.status(404).json({ error: 'gone' }); return; }
    if (!me) { res.status(401).json({ error: 'signed_out' }); return; }
    const body = parseBody(req), action = body.action;
    const two = String(body.crate) === '2';   // GOOD® CRATE Nº002
    const three = String(body.crate) === '3'; // GOOD® CRATE Nº003
    const four = String(body.crate) === '4';  // GOOD® CRATE Nº004
    if (action === 'reset' && isOwner(me)) {
      // Keeps the owner's GD-999 set and clears the owner's other pulls. Serial
      // counters are never rewound: other accounts still hold those numbers.
      const keep = ((await redis('LRANGE', `user:${me.uid}:inv`, 0, -1)) || []).filter((r) => JSON.parse(r).serial === 'GD-999');
      await redis('DEL', `user:${me.uid}:inv`, `user:${me.uid}:owned`);
      for (const r of keep.reverse()) { await redis('LPUSH', `user:${me.uid}:inv`, r); await redis('SADD', `user:${me.uid}:owned`, JSON.parse(r).item); }
      // Test pulls don't keep crate achievements either.
      for (const f of ['weewy-sowwy', 'en-plein-air']) if ((await redis('GET', `ach:${f}:first`)) === me.uid) await redis('DEL', `ach:${f}:first`);
      for (const a of ['weewy-sowwy', 'im-sowwy', 'scarfin-it-down', 'en-plein-air', 'creatif', 'frequent-flyer']) { await redis('SREM', `user:${me.uid}:ach`, a); await redis('SREM', `ach:${a}`, me.uid); }
      res.status(200).json({ ok: true }); return;
    }
    if (action === 'house') {
      if (!HOUSE.OPEN && !isOwner(me)) { res.status(404).json({ error: 'gone' }); return; }
      if (await overLimit(req, `market:${me.uid}`, 60)) { res.status(429).json({ error: 'slow_down' }); return; }
      if (!(await lockUser(me.uid))) { res.status(409).json({ error: 'busy' }); return; }
      try {
        const user = JSON.parse((await redis('GET', `user:${me.uid}`)) || 'null');
        if (!user) { res.status(401).json({ error: 'signed_out' }); return; }
        const r = await HOUSE.buy(user, String(body.hid || ''), saveUser);
        if (r.error) { res.status(r.error === 'coins' ? 402 : 409).json(r); return; }
        await logTrade(user.uid, { type: 'buy', item: r.entry.item, serial: r.entry.serial, price: r.item.price, with: 'GOOD® SAMPLE SALE', balance: r.coins });
        res.status(200).json({ ok: true, ...r }); return;
      } finally { await unlockUser(me.uid); }
    }
    if (['list', 'unlist', 'buy'].includes(action)) {
      if (await overLimit(req, `market:${me.uid}`, 60)) { res.status(429).json({ error: 'slow_down' }); return; }
      await market(me, body, res); return;
    }
    if (action === 'casino') { await CASINO.play(req, res, me, body, { lockUser, unlockUser }); return; }
    // UBIQUITY®: send a crate piece to the atelier to be graded (api/_grade.js).
    if (action === 'grade') {
      if (await overLimit(req, `grade:${me.uid}`, 30)) { res.status(429).json({ error: 'slow_down' }); return; }
      await GRADE.send(me, body, res, { lockUser, unlockUser, saveUser }); return;
    }
    if (action !== 'open') { res.status(400).json({ error: 'action' }); return; }
    if (four && !open4()) { res.status(403).json({ error: 'not_open', opensAt: new Date(OPEN4).toISOString() }); return; }
    await dedupeSerials();
    if (await overLimit(req, `crate:${me.uid}`, 20)) { res.status(429).json({ error: 'slow_down' }); return; }
    // One open at a time per account, so coins can't be spent twice.
    const lock = `crate:lock:${me.uid}`;
    if (!(await redis('SET', lock, 1, 'EX', 10, 'NX'))) { res.status(409).json({ error: 'busy' }); return; }
    try {
      const raw = await redis('GET', `user:${me.uid}`);
      const user = raw ? JSON.parse(raw) : null;
      if (!user) { res.status(401).json({ error: 'signed_out' }); return; }
      if ((user.coins || 0) < PRICE) { res.status(402).json({ error: 'coins', coins: user.coins || 0, price: PRICE }); return; }
      let id = pick(four ? ODDS4 : three ? ODDS3 : two ? ODDS2 : ODDS);
      const gold = !two && !three && !four && id === 'GOLD';
      if (gold) id = pick(GOLD_ODDS);
      const n = await redis('INCR', `crate:serial:${id}`);
      const fresh = await redis('SADD', `user:${user.uid}:owned`, id);
      const dup = !fresh;
      const entry = { id: crypto.randomBytes(6).toString('base64url'), item: id, serial: serialOf(n), at: new Date().toISOString() };
      await redis('LPUSH', `user:${user.uid}:inv`, JSON.stringify(entry));
      user.coins = (user.coins || 0) - PRICE + (dup ? REFUND : 0);
      await saveUser(user);
      const achievements = await ACH.onPull(user.uid, id);
      const it = (four ? ITEMS4 : three ? ITEMS3 : two ? ITEMS2 : ITEMS)[id];
      const bonus = await sowwySet(user.uid);
      res.status(200).json({ roll: { ...entry, name: it.name, color: it.color, tier: it.tier, gold, dup, refund: dup ? REFUND : 0 }, coins: user.coins, achievements, ...(bonus ? { bonus } : {}) });
    } finally {
      await redis('DEL', lock);
    }
  } catch (err) {
    res.status(502).json({ error: 'storage' });
  }
};
