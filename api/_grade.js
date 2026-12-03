// UBIQUITY®: GOOD® grading (not a route; used by api/crate.js, api/me.js and api/profile.js).
// Any crate piece in your inventory can be sent in once, for 10 GOOD® COINS. The grade (1–10) is
// rolled here when it's sent, from a cryptographic RNG, and kept on that copy for life, but nobody
// sees it (not even the page) until the 24 hours at the atelier are up. A graded copy keeps its
// grade when it's sold on MARKET®. The ranks: PRESTIGE™ (10), STERLING™ (9), PATINA™ (8 and below).
const crypto = require('crypto');
const { redis } = require('./_redis');

const COST = 10;
const HOURS = 24;
// Odds of each grade, in percent (they add up to 100).
const ODDS = [[10, 2], [9, 10], [8, 28], [7, 25], [6, 17], [5, 10], [4, 5], [3, 2], [2, 0.7], [1, 0.3]];
const rankOf = (g) => (g >= 10 ? 'prestige' : g === 9 ? 'sterling' : 'patina');

function roll() {
  const total = ODDS.reduce((a, [, p]) => a + Math.round(p * 100), 0);
  let r = crypto.randomInt(0, total);
  for (const [g, p] of ODDS) { r -= Math.round(p * 100); if (r < 0) return g; }
  return ODDS[ODDS.length - 1][0];
}

// The crate piece behind an inventory entry, if it's one that can be worn (and so graded).
function crateItem(item) {
  const { ITEMS, ITEMS2, ITEMS3, ITEMS4 } = require('./_crate');
  const it = ITEMS[item] || ITEMS2[item] || ITEMS3[item] || ITEMS4[item];
  return it && it.unlock ? it : null;
}

// What anyone may see of an entry's grade: nothing while it's at the atelier.
function view(entry, now = Date.now()) {
  const out = { ...entry };
  if (entry.ready && Date.parse(entry.ready) > now) { delete out.grade; delete out.cert; out.atelier = true; }
  if (out.grade) out.rank = rankOf(out.grade);
  if (!entry.grade && crateItem(entry.item)) out.gradable = true;
  return out;
}
const isGraded = (entry, now = Date.now()) => !!entry.grade && !(entry.ready && Date.parse(entry.ready) > now);

// The graded copies you own, by MAKER® colour id: { 'goodie-black-chrome': [{ grade, rank, serial, cert }] }, best first.
function forMaker(inv, now = Date.now()) {
  const out = {};
  for (const e of inv) {
    if (!isGraded(e, now)) continue;
    const it = crateItem(e.item);
    if (!it) continue;
    for (const id of [].concat(it.unlock)) (out[id] ||= []).push({ grade: e.grade, rank: rankOf(e.grade), serial: e.serial, cert: e.cert });
  }
  for (const k of Object.keys(out)) out[k].sort((a, b) => b.grade - a.grade);
  return out;
}

// POST /api/crate { action: 'grade', entry } -> { ok, coins, entry: { ...view } }
async function send(me, body, res, { lockUser, unlockUser, saveUser }) {
  if (!(await lockUser(me.uid))) { res.status(409).json({ error: 'busy' }); return; }
  try {
    const user = JSON.parse((await redis('GET', `user:${me.uid}`)) || 'null');
    if (!user) { res.status(401).json({ error: 'signed_out' }); return; }
    const key = `user:${me.uid}:inv`;
    const raws = (await redis('LRANGE', key, 0, -1)) || [];
    const i = raws.findIndex((r) => JSON.parse(r).id === body.entry);
    if (i < 0) { res.status(404).json({ error: 'not_found' }); return; }
    const entry = JSON.parse(raws[i]);
    if (!crateItem(entry.item)) { res.status(400).json({ error: 'not_gradable' }); return; }
    if (entry.grade) { res.status(400).json({ error: 'already_graded' }); return; }
    if ((user.coins || 0) < COST) { res.status(402).json({ error: 'coins', coins: user.coins || 0, price: COST }); return; }
    const now = Date.now();
    const n = await redis('INCR', 'grade:cert');
    const graded = { ...entry, grade: roll(), cert: `G-${String(n).padStart(5, '0')}`, sent: new Date(now).toISOString(), ready: new Date(now + HOURS * 3600e3).toISOString() };
    // Swap the entry in place, and only if it's still exactly what we read.
    if ((await redis('LINDEX', key, i)) !== raws[i]) { res.status(409).json({ error: 'busy' }); return; }
    await redis('LSET', key, i, JSON.stringify(graded));
    user.coins = (user.coins || 0) - COST;
    await saveUser(user);
    res.status(200).json({ ok: true, coins: user.coins, entry: view(graded, now) });
  } finally { await unlockUser(me.uid); }
}

module.exports = { COST, HOURS, ODDS, rankOf, crateItem, view, isGraded, forMaker, send };
