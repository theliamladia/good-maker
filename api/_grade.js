// UBIQUITY® (GOOD® grading, 3 to 23 December 2026) has closed. Not a route; used by api/me.js.
// If a copy was ever sent in, its 10 GOOD® COINS go back the next time its owner visits and the
// copy is an ordinary crate piece again. Safe to run on every visit: it only acts on a copy that
// still carries a grade, and it takes the grade off before the coins go back.
const { redis } = require('./_redis');

const COST = 10;
const plain = ({ grade, cert, sent, ready, ...entry }) => entry;

async function close(user, saveUser) {
  const key = `user:${user.uid}:inv`, lock = `crate:lock:${user.uid}`;
  const sentIn = (r) => !!JSON.parse(r).grade;
  if (!((await redis('LRANGE', key, 0, -1)) || []).some(sentIn)) return;
  if (!(await redis('SET', lock, 1, 'EX', 10, 'NX'))) return;   // busy (a crate or a sale): next visit
  try {
    const raws = (await redis('LRANGE', key, 0, -1)) || [];
    let back = 0;
    for (let i = 0; i < raws.length; i++) {
      if (!sentIn(raws[i])) continue;
      await redis('LSET', key, i, JSON.stringify(plain(JSON.parse(raws[i]))));
      back += COST;
    }
    if (!back) return;
    const now = JSON.parse((await redis('GET', `user:${user.uid}`)) || 'null');
    if (!now) return;
    now.coins = (now.coins || 0) + back;
    await saveUser(now);
    user.coins = now.coins;
  } finally { await redis('DEL', lock); }
}

module.exports = { plain, close };
