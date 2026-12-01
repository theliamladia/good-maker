// Every page must load a shared script or stylesheet with the same ?v=, or browsers mix a fresh
// copy on one page with a stale one on another after a deploy.
//   node tools/dev/versions.js        (exits 1 and lists the mixed ones)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const pages = [...fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')),
  ...fs.readdirSync(path.join(ROOT, 'study')).filter((f) => f.endsWith('.html')).map((f) => 'study/' + f)];
const seen = new Map();   // asset → Map(version → [pages])
for (const p of pages) {
  const html = fs.readFileSync(path.join(ROOT, p), 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/?(?!https?:|\/\/)[^"?#]+\.(?:css|js))(?:\?v=([^"&]+))?"/g)) {
    const asset = m[1].replace(/^\.?\//, ''), v = m[2] || '(none)';
    if (!seen.has(asset)) seen.set(asset, new Map());
    const byV = seen.get(asset);
    if (!byV.has(v)) byV.set(v, []);
    byV.get(v).push(p);
  }
}
let bad = 0;
for (const [asset, byV] of seen) {
  const pagesUsing = [...byV.values()].flat().length;
  if (byV.size > 1 || (pagesUsing > 1 && byV.has('(none)'))) {
    bad++;
    console.log(asset);
    for (const [v, ps] of byV) console.log(`  v=${v}: ${ps.join(', ')}`);
  }
}
if (bad) { console.log(`\n${bad} shared asset(s) with mixed or missing ?v=`); process.exit(1); }
console.log(`ok: ${seen.size} assets, one version each`);
