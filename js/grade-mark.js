// UBIQUITY®: the grade's cross, painted onto a piece's 64×64 texture. Used by the slabs
// (js/gooditems.js) and by MAKER® when you wear a graded copy, so both put it in the same place.
//   Tops: at the front hem, on the left, a 3×3 cross; on a crop (the top stops short of the
//   waist) a shorter one, the bar on the last row with one pixel above it.
//   Trousers: just under the waistband on the outside of the right leg.
//   SCARF®, EYE MASK: the short cross at the front, on the left; TRAVEL PILLOW: on the side.
// It goes on the garment's own (first) layer, flush with the fabric, and on the outer layer too
// where that covers the same spot, so it is never hidden and never floats off the hem.
// The three colours are reserved: no GOOD® piece uses them (tools/studio/check.py fails one that does).
window.GoodMark = (() => {
  const COLORS = { prestige: [0xff, 0xce, 0x28], sterling: [0xfe, 0xfe, 0xff], patina: [0xcd, 0x7f, 0x32] };
  const NAMES = { prestige: 'PRESTIGE™', sterling: 'STERLING™', patina: 'PATINA™' };
  const rankOf = (g) => (g >= 10 ? 'prestige' : g === 9 ? 'sterling' : 'patina');
  const FULL = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]];
  const SHORT = [[1, 0], [0, 1], [1, 1], [2, 1]];
  const ACC = [[/scarf/, 21, 36], [/eye-mask/, 40, 9], [/travel-pillow/, 35, 14]];

  // img: { width: 64, data } (ImageData-like). Returns a new ImageData-like object.
  function texture(img, part, rank, id = '') {
    const c = COLORS[rank]; if (!c || !img || img.width !== 64) return img;
    const d = new Uint8ClampedArray(img.data), at = (x, y) => (y * 64 + x) * 4;
    const on = (x, y) => d[at(x, y) + 3] > 0;
    const set = (x, y) => { const i = at(x, y); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; };
    // A face's base pixel (bx, by) and the outer layer over it (ox, oy): first layer, and the outer where it covers.
    const paint = (bx, by, ox, oy) => { const b = on(bx, by), o = on(ox, oy); if (b || o) set(bx, by); if (o) set(ox, oy); };
    if (part === 'acc') {
      const a = ACC.find(([re]) => re.test(id)); if (!a) return img;
      for (const [dx, dy] of SHORT) set(a[1] + dx, a[2] + dy);
    } else if (part === 'bottom') {
      for (const [dx, dy] of FULL) paint(4 + dx, 21 + dy, 4 + dx, 37 + dy);   // one row under the waistband
    } else {
      let low = -1;
      for (let r = 0; r < 12; r++) for (let x = 20; x < 28; x++) if (on(x, 20 + r) || on(x, 36 + r)) low = r;
      if (low < 2) return img;
      const crop = low < 11, shape = crop ? SHORT : FULL, x0 = crop ? 20 : 21, r0 = low - (crop ? 1 : 2);
      for (const [dx, dy] of shape) paint(x0 + dx, 20 + r0 + dy, x0 + dx, 36 + r0 + dy);
    }
    return typeof ImageData === 'function' ? new ImageData(d, 64, 64) : { width: 64, height: 64, data: d };
  }
  // MAKER®: a top's cross, painted after the top and the trousers are combined (outfit), on the
  // lowest rows of the top that still show (a tucked tee's hem is under the waistband; a hoodie's
  // outer layer hangs over it). shirt: the top on its own.
  function onOutfit(outfit, shirt, rank) {
    const c = COLORS[rank]; if (!c || !outfit || !shirt || shirt.width !== 64) return outfit;
    const d = new Uint8ClampedArray(outfit.data), s = shirt.data, at = (x, y) => (y * 64 + x) * 4;
    const same = (x, y) => { const i = at(x, y); return s[i + 3] > 0 && d[i] === s[i] && d[i + 1] === s[i + 1] && d[i + 2] === s[i + 2] && d[i + 3] === s[i + 3]; };
    const has = (x, y) => s[at(x, y) + 3] > 0;
    let low = -1;
    for (let r = 0; r < 12; r++) for (let x = 20; x < 28; x++) if (has(x, 20 + r) || has(x, 36 + r)) low = r;
    if (low < 2) return outfit;
    const crop = low < 11, shape = crop ? SHORT : FULL, x0 = crop ? 20 : 21, h = crop ? 1 : 2;
    // Walk up from the hem to the first row where the top shows across the cross's width.
    const shows = (r) => [0, 1, 2].every((dx) => same(x0 + dx, 20 + r) || same(x0 + dx, 36 + r));
    let r1 = low; while (r1 - h >= 0 && !shows(r1)) r1--;
    if (r1 - h < 0) return outfit;
    const set = (x, y) => { const i = at(x, y); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; };
    for (const [dx, dy] of shape) {
      const x = x0 + dx, r = r1 - h + dy;
      if (has(x, 20 + r) || has(x, 36 + r)) set(x, 20 + r);
      if (d[at(x, 36 + r) + 3] > 0) set(x, 36 + r);
    }
    return typeof ImageData === 'function' ? new ImageData(d, 64, 64) : { width: 64, height: 64, data: d };
  }
  return { COLORS, NAMES, rankOf, texture, onOutfit, css: (rank) => `rgb(${(COLORS[rank] || [0, 0, 0]).join(',')})` };
})();
