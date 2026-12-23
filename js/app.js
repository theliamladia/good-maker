(() => {
  const $ = (id) => document.getElementById(id);
  const DEMO_SKIN = 'samples/spurdo.png';

  // Catalogue: each kind is a card; its colours are the actual variants.
  // A variant carries its kind's name and flags (locked, hat, ...) plus its own
  // colour, files and swatch. kind.current = the colour last picked for it.
  function catalogue(kinds) {
    return kinds.map((k) => {
      const kind = { id: k.id, name: k.name, line: k.line || 'good', season: k.season || 1, drop: k.drop, base: k.base };
      kind.colors = (k.colors || [k]).map((c) => ({
        locked: k.locked, baseUnderHoles: k.baseUnderHoles, hat: k.hat, shoes: k.shoes, boxers: k.boxers, boxersExact: k.boxersExact, src: k.src, cropped: k.cropped, noTuck: k.noTuck, ...c, name: k.name, kind,
      }));
      kind.current = kind.colors[0];
      return kind;
    });
  }
  const SHIRTS = catalogue(window.OUTFITS);
  // Preview-only pieces stay locked (no download) unless the signed-in account
  // owns them (see api/_account.js UNLOCKS, sent by api/me and applied by js/account.js).
  const isLocked = (o) => !!o.locked && !o.owned;
  const PANTS = catalogue(window.PANTS);
  // ACCESSORIES: worn over any top and bottom (window.ACCESSORIES; locked ones preview until owned).
  const ACCS = catalogue(window.ACCESSORIES || []);
  // The basics first, then everything else: the GOOD® essentials (season 1, nothing to unlock),
  // FALL® (AMONG THE TREES®), the crates newest first, then DEEP END®. Drops that arrive from the
  // server (GUD™, WANDERING®) and your own pieces (CORE®, PRIVATE) are added after these.
  const isBasic = (k) => (k.season || 1) === 1 && !k.drop && k.colors.some((c) => !c.locked);
  const rankOf = (k) => (isBasic(k) ? 0 : k.season === 2 && !k.drop ? 1 : k.drop === 'crate3' ? 2 : k.drop === 'crate2' ? 3 : !k.drop ? 4 : 5);
  // ALL: the latest collection first, then everything else A–Z (by name, ignoring ® ™ marks).
  // LATEST_FIRST is newest collection first; the first one that has pieces in the lists leads.
  const LATEST_FIRST = ['crate4', 'cozy', 'farther', 'friday', 'qg', 'crate3'];
  const plain = (k) => (k.name || '').replace(/[®™ⓤ]/g, '').trim();
  // ALL comes in three sections: NEW (that collection), THE BASICS, then everything else; each A–Z.
  let lead = null;
  const groupOf = (k) => (lead && FILTERS[lead](k) ? 0 : isBasic(k) ? 1 : 2);
  function sortLists() {
    const all = [...SHIRTS, ...PANTS, ...ACCS];
    lead = LATEST_FIRST.find((f) => FILTERS[f] && all.some(FILTERS[f])) || null;
    for (const list of [SHIRTS, PANTS, ACCS]) list.sort((a, b) => groupOf(a) - groupOf(b) || plain(a).localeCompare(plain(b), 'en', { numeric: true }) || rankOf(a) - rankOf(b));
  }
  const ALL_PANTS = PANTS.flatMap((k) => k.colors);
  // GOOD® / BABY®: kinds shown under the current line ('both' shows under either).
  // The filter dropdown by the SHIRT and PANTS labels (one value for both lists):
  // ALL, CURRENT SEASON (the latest season's kinds), GOOD® CRATE Nº001 (kinds
  // with a piece from the crate), FALL® (AMONG THE TREES®, season 2) and DEEP END®.
  const LATEST = Math.max(...[...SHIRTS, ...PANTS].map((k) => k.season));
  [...SHIRTS, ...PANTS].forEach((k) => { k.isNew = LATEST > 1 && k.season === LATEST; });
  // Mirrors the unlock ids in api/_crate.js.
  const CRATE1 = new Set(['goodie-im-sowwy', 'shirt-ii-im-sowwy', 'shirt-im-sowwy', 'goodie-black-chrome', 'runway-cross-jean',
    'runway-destroyed-longsleeve', 'shirt-og', 'runway-allover-g', 'jean-mosaic', 'runway-marshmallow-mosaic']);
  const FILTERS = {
    all: () => true,
    current: (k) => k.season === LATEST,
    basics: isBasic,
    crate1: (k) => CRATE1.has(k.id) || k.colors.some((c) => CRATE1.has(c.id)),
    crate2: (k) => k.drop === 'crate2',
    crate3: (k) => k.drop === 'crate3',
    crate4: (k) => k.drop === 'crate4' || k.colors.some((c) => String(c.id).startsWith('c4-')),
    fall: (k) => k.season === 2,
    deep: (k) => k.drop === 'deep',
    baby: (k) => k.line === 'baby',
  };
  // A crate's or drop's filter also says which colourways belong to it (.has): under that filter a
  // card shows and puts on one of them, and the colour row lists only them.
  const kindOf = (c) => c.kind || {};
  FILTERS.crate1.has = (c) => CRATE1.has(c.id) || CRATE1.has(kindOf(c).id);
  FILTERS.crate2.has = (c) => kindOf(c).drop === 'crate2' && !String(c.id).startsWith('c4-');
  FILTERS.crate3.has = (c) => kindOf(c).drop === 'crate3' && !String(c.id).startsWith('c4-');
  FILTERS.crate4.has = (c) => String(c.id).startsWith('c4-');
  FILTERS.deep.has = (c) => kindOf(c).drop === 'deep';
  // The names on the filter row (js/maker-ui.js); drops that arrive later add theirs (addDrop).
  const FILTER_NAMES = { all: 'ALL', basics: 'THE BASICS', fall: 'FALL®', current: 'THIS SEASON', crate4: 'CRATE Nº004', crate3: 'CRATE Nº003', crate2: 'CRATE Nº002', crate1: 'CRATE Nº001', deep: 'DEEP END®', baby: 'BABY®' };
  const filtersChanged = () => document.dispatchEvent(new CustomEvent('good:filters'));
  sortLists();
  // FREE TO WEAR: pieces you can't download yet drop out of the lists.
  // COLOR ▾: a colourway is in a colour family if one of its swatch colours is.
  const HUES = { black: ['BLACK', '#131416'], grey: ['GREY', '#9a9ca3'], white: ['WHITE', '#f7f2ea'], blue: ['BLUE', '#0000ff'], green: ['GREEN', '#2e7d4b'], yellow: ['YELLOW', '#ffd23f'],
    orange: ['ORANGE', '#e2672a'], red: ['RED', '#b3121f'], pink: ['PINK', '#f2a9c0'], purple: ['PURPLE', '#6b3fa0'], brown: ['BROWN', '#6e4631'] };
  function hueOf(hex) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    const h = !d ? 0 : 60 * (mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4);
    if (l < 0.13 || (d < 0.06 && l < 0.2)) return 'black';
    if (l > 0.86 && d < 0.14) return 'white';
    if (d < 0.075) return l > 0.82 ? 'white' : 'grey';
    if (h >= 170 && h < 255) return s < 0.2 ? 'grey' : 'blue';
    if (h >= 65 && h < 170) return 'green';
    if (h >= 255 && h < 300) return 'purple';
    if (h >= 300 && h < 345) return l > 0.6 ? 'pink' : h < 322 ? 'purple' : 'red';
    if (h < 15 || h >= 345) return l > 0.68 ? 'pink' : s < 0.35 ? 'brown' : 'red';
    if (h < 45) return l < 0.45 || s < 0.45 ? (l > 0.8 ? 'white' : 'brown') : l > 0.8 ? 'white' : h < 33 ? 'orange' : l < 0.55 ? 'brown' : 'yellow';
    return l < 0.35 ? 'green' : s < 0.35 ? 'brown' : 'yellow';
  }
  const huesOf = (c) => (c.hues ||= new Set([].concat(c.swatch || []).join(' ').match(/#[0-9a-f]{6}/gi)?.map(hueOf) || []));
  // What the filters leave: a test for one colourway (the filter's own, the colour, FREE TO WEAR), or
  // null when nothing narrows it.
  function pool() {
    const has = (FILTERS[state.filter] || {}).has, hue = state.hue, open = state.hideLocked;
    return has || hue || open ? (c) => (!has || has(c)) && (!hue || huesOf(c).has(hue)) && (!open || !isLocked(c)) : null;
  }
  const inSeason = (k) => (FILTERS[state.filter] || FILTERS.all)(k) && k.colors.some(pool() || (() => true));
  // Where a locked piece comes from, for the LOCKED note under the colours and on DOWNLOAD.
  const crateOf = (c) => (String(c.id).startsWith('hse-') ? { name: 'MARKET®', href: 'market#house', verb: 'BUY IT ON', sale: true }
    : /^c4-doubbie-ii-(sowwy-weewy|weewy-sowwy)$/.test(c.id) ? { name: 'THE SOWWY SET', href: 'xmas#set', verb: 'COMPLETE' }
    : String(c.id).startsWith('c4-') ? { name: 'GOOD® CRATE Nº004', href: 'xmas' }
    : c.kind && c.kind.drop === 'crate3' ? { name: 'GOOD® CRATE Nº003', href: 'dynamics#crateT' }
    : c.kind && c.kind.drop === 'crate2' ? { name: 'GOOD® CRATE Nº002', href: 'inmotion' }
    : CRATE1.has(c.id) || (c.kind && CRATE1.has(c.kind.id)) ? { name: 'GOOD® CRATE Nº001', href: 'crate' } : { name: 'A GOOD® CRATE', href: 'releases' });
  // The odds of pulling each crate piece (api/crate), for the LOCKED note: fetched once, after boot.
  const ODDS = new Map();
  let cratePrice = 5;
  const oddsOf = (c) => ODDS.get(c.id) ?? (c.kind && ODDS.get(c.kind.id));
  const fmtPct = (p) => `${p < 1 ? p.toFixed(1) : String(+p.toFixed(1)).replace(/\.0$/, '')}%`;
  setTimeout(() => Promise.all(['api/crate', 'api/crate?crate=2', 'api/crate?crate=3', 'api/crate?crate=4'].map((u) => fetch(u).then((r) => r.json()).catch(() => ({}))))
    .then((cs) => { for (const c of cs) for (const it of c.items || []) {
      if (typeof c.price === 'number') cratePrice = c.price;
      if (typeof it.pct === 'number') for (const id of [it.id].concat(it.unlock || [])) ODDS.set(id, it.pct);
    } try { drawOutfits(); if (document.body.classList.contains('look-locked')) render(); } catch {} }), 1500);
  const LOCK_TAG = '<span class="lock-tag mono"><i aria-hidden="true"></i>LOCKED</span>';   // a padlock and the word
  // ALL keeps its sections (sortLists); any other filter is plain A–Z.
  const az = (a, b) => plain(a).localeCompare(plain(b), 'en', { numeric: true });
  const listed = (list) => { const l = list.filter(inSeason); return state.filter === 'all' ? l : l.sort(az); };
  const lineShirts = () => listed(SHIRTS);
  // Under a drop's filter (addDrop) a card shows and puts on that drop's colourway of the piece
  // (FRIDAY PROGRAMME®'s JEAN® is OLIVE™ or KHAKI™, not SPRINGSTEEN™); elsewhere, the colour last picked.
  const inFilter = () => pool();
  // Under such a filter: the colour last picked if it belongs, else the first of the filter's you
  // own, else its first (never a colourway from outside the filter).
  const shownOf = (k) => {
    const has = inFilter();
    if (!has || has(k.current)) return k.current;
    const mine = k.colors.filter(has);
    return mine.find((c) => !isLocked(c)) || mine[0] || k.current;
  };

  // The look a newcomer lands on is free to download: the house default top (its first colour you
  // don't need to unlock) and its own pants pairing, or else the first free basic pants.
  const free = (c) => !!c && !isLocked(c);
  const houseTop = SHIRTS.find((k) => k.id === window.OUTFITS[0].id) || SHIRTS[0];
  const DEFAULT_TOP = houseTop.colors.find(free) || houseTop.current;
  houseTop.current = DEFAULT_TOP;
  const freePants = (o) => ALL_PANTS.find((p) => p.id === (o && o.pants) && free(p))
    || PANTS.filter(isBasic).flatMap((k) => k.colors).find(free) || ALL_PANTS.find(free) || PANTS[0].current;

  const state = {
    user: null,          // ImageData of the head source
    isDemo: true,
    line: 'good',        // GOOD® / BABY® toggle: which kinds are shown
    outfit: DEFAULT_TOP, // the house default, not the A–Z first (which can be a locked crate piece)
    body: 'classic',     // 'classic' | 'slim'
    sleeve: 'short',     // 'short' | 'long'
    hood: 'up',          // 'up' | 'down', for tops that come both ways (hoodDown)
    pants: freePants(DEFAULT_TOP), // the default top's pairing, never a locked piece
    filter: 'all',       // the filter dropdown on the shirt and pants lists (FILTERS)
    hideLocked: false,   // FREE TO WEAR: leave out pieces you can't download yet
    hue: '',             // COLOR ▾: one of HUES
    pantsPicked: false,  // once the user picks pants, shirts stop changing them
    noTop: false,        // the top was taken off (equipped squares by the model)
    noBottom: false,     // the bottom (pants) was taken off
    noShoes: false,      // the shoes were taken off (bare feet)
    shoe: 'black',       // pants with shoes: key of their shoes files
    boxer: 'blue',       // pants with boxers: 'blue' (POOLSIDE™, as drawn) | 'tartan' (HIGHLAND™)
    tucked: true,        // shirt tucked in (pants waistband shows) or hanging over it
    hair: 0,             // torso rows of the user's hair to keep (0 = off)
    hairGuess: 0,        // detected length, applied when the Slim body is chosen
    headwear: 'keep',    // 'keep' | 'auto' (remove hoods) | 'none' (no hat layer)
    erased: new Set(),   // "x,y" keys brushed away (hair on the jacket layer, hat pixels)
    hairKeys: new Set(), // hair pixels in the current render (erasable)
    merged: null,
    tone: [224, 172, 140],
    keepSkin: false,     // MY SKIN: bare skin keeps the player's own texture, not the tone
    keepSkinChosen: false, // MY SKIN set by the player (or their saved settings): skins don't override it
    bodyChosen: false,   // Classic/Slim set by the player (or their saved settings): skins don't override it
    resultUrl: null,
  };
  const cache = {};

  const loadImage = (src) => new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous'; // needed to read pixels from skin APIs
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load image.'));
    img.src = src;
  });

  const imageData = (img) => {
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0);
    return ctx.getImageData(0, 0, img.width, img.height);
  };

  const loadData = async (src) => (cache[src] ||= imageData(await loadImage(src)));

  // Preview-only outfits arrive XOR-scrambled (see api/outfit.js) and are
  // decoded straight to pixels: no image URL, <img> or PNG file is created.
  const lockedCache = {};
  async function loadLocked(src) {
    if (lockedCache[src]) return lockedCache[src];
    const res = await fetch(src, { cache: 'no-store' });
    if (!res.ok) {
      const { error } = await res.json().catch(() => ({}));
      throw new Error(
        error === 'not_configured' ? 'ISN\'T AVAILABLE RIGHT NOW.'
          : error ? `PREVIEW UNAVAILABLE (${error.toUpperCase()}).`
          : `PREVIEW UNAVAILABLE (HTTP ${res.status}).`
      );
    }
    const { k, d } = await res.json();
    const key = Uint8Array.from(atob(k), (c) => c.charCodeAt(0));
    const bytes = Uint8Array.from(atob(d), (c, i) => c.charCodeAt(0) ^ key[i % key.length]);
    const bmp = await createImageBitmap(new Blob([bytes]));
    const data = imageData(bmp);
    bmp.close();
    return (lockedCache[src] = data);
  }
  // Texture set for the chosen sleeve (falls back to short if there's no long version).
  // Sleeve lengths an outfit comes in, and the one in effect for it (the
  // user's choice if available, otherwise whatever the outfit has).
  const sleevesOf = (o) => ['short', 'long'].filter((k) => (k === 'long' ? o.long : o.bodies));
  const sleeveFor = (o, sleeve = state.sleeve) => (sleevesOf(o).includes(sleeve) ? sleeve : sleevesOf(o)[0]);
  // Hooded tops (hoodDown: a second set of bodies) are worn up or down; down drops the hat layer.
  const hoodDown = (o) => !!o.hoodDown && state.hood === 'down';
  const hatFor = (o) => !!o.hat && !hoodDown(o);
  const setFor = (o, sleeve = state.sleeve) => (hoodDown(o) ? o.hoodDown : sleeveFor(o, sleeve) === 'long' ? o.long : o.bodies);
  const loadOutfit = async (o, body, sleeve = state.sleeve) => {
    const src = setFor(o, sleeve)[body];
    const d = await (o.locked ? loadLocked(src) : loadData(src));
    return o.baseUnderHoles ? (cache[`${src}|holes`] ||= SkinLib.baseUnderHoles(d)) : d;
  };
  const EMPTY_OUTFIT = { width: 64, height: 64, data: new Uint8ClampedArray(64 * 64 * 4) };
  const bodiesOf = (o) => Object.keys(setFor(o));
  // Show only the options that exist; the grid shrinks to fit what's left.
  function showOnly(group, attr, available) {
    let n = 0;
    group.querySelectorAll('button').forEach((b) => {
      const ok = available.includes(b.dataset[attr]);
      b.hidden = !ok;
      if (ok) n++;
    });
    group.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
  }

  const toHex = (rgb) => '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('');
  const fromHex = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

  // ---------- 3D viewer ----------
  // skinview3d comes from the CDN without holding up the page (index.html preloads it): the
  // pieces, tabs and cards come up straight away, LOADING… holds the stage until it arrives,
  // and the skin on screen goes onto the model then.
  let viewer = null;
  const view = $('view3d');
  const SKINVIEW3D = 'https://cdn.jsdelivr.net/npm/skinview3d@3.1.0/bundles/skinview3d.bundle.js';
  const viewNote = (text) => { view.innerHTML = `<p class="micro mono center" style="padding-top:40%">${text}</p>`; };
  if (window.skinview3d) makeViewer();
  else {
    viewNote('LOADING…');
    const sv = document.createElement('script');
    sv.src = SKINVIEW3D;
    sv.onload = () => { if (!window.skinview3d) { viewNote('3D PREVIEW UNAVAILABLE'); return; } view.replaceChildren(); makeViewer(); if (waiting) showSkin(waiting.data, waiting.slim); };
    sv.onerror = () => viewNote('3D PREVIEW UNAVAILABLE');
    document.head.append(sv);
  }
  function makeViewer() {
    viewer = new skinview3d.SkinViewer({
      canvas: document.createElement('canvas'),
      width: view.clientWidth, height: view.clientHeight,
    });
    viewer.autoRotate = false;
    viewer.autoRotateSpeed = 0.6;
    viewer.animation = new skinview3d.IdleAnimation();
    viewer.zoom = 0.85;
    view.appendChild(viewer.canvas);
    viewer.canvas.addEventListener('contextmenu', (e) => { if (isLocked(state.outfit) || isLocked(state.pants)) e.preventDefault(); });
    new ResizeObserver(() => viewer.setSize(view.clientWidth, view.clientHeight)).observe(view);

    // POSTUP: leaning back against a wall, head turned to the side, left leg
    // forward. Held pose with a slight idle breath in the arms.
    const DEG = Math.PI / 180;
    const PostUp = () => new skinview3d.FunctionAnimation((player, progress) => {
      const t = progress * 2;
      const bob = Math.sin(progress * 1.6) * 0.35;   // gentle float
      player.rotation.x = -20 * DEG;            // lean back into the cloud
      player.position.y = bob;
      player.skin.head.rotation.set(18 * DEG, 0, 0);  // head level, facing the viewer
      player.skin.body.rotation.set(0, 0, 0);
      player.skin.leftLeg.rotation.set(-25 * DEG, 0, 0);  // left leg forward
      player.skin.rightLeg.rotation.set(0, 0, 0);
      player.skin.leftArm.rotation.set(0, 0, 0.03 * Math.cos(t) + 0.02 * Math.PI);
      player.skin.rightArm.rotation.set(0, 0, 0.03 * Math.cos(t + Math.PI) - 0.02 * Math.PI);
    });
    // SHYLY: turned a little away, head bowed and turned aside, arms straight down.
    const Shyly = () => new skinview3d.FunctionAnimation((player) => {
      player.rotation.set(0, -29 * DEG, 0);
      player.position.y = 0;
      player.skin.head.rotation.set(49 * DEG, -40 * DEG, 0);
      player.skin.body.rotation.set(0, 0, 0);
      player.skin.rightArm.rotation.set(0, 0, 0);
      player.skin.leftArm.rotation.set(0, 0, 0);
      player.skin.leftLeg.rotation.set(0, 0, 0);
      player.skin.rightLeg.rotation.set(0, 0, 0);
    });
    const ANIMS = {
      idle: () => new skinview3d.IdleAnimation(), walk: () => new skinview3d.WalkingAnimation(), postup: PostUp, shyly: Shyly,
    };
    // POSTUP's tree: a voxel tree in fall foliage that drops in behind the player to
    // lean on. Built from the viewer's own three.js classes (skinview3d bundles them).
    let tree = null, treeT = 0;
    function makeTree() {
      const ref = viewer.playerObject.skin.body.innerLayer;
      const Mesh = ref.constructor, Box = ref.geometry.constructor, Mat = ref.material.constructor;
      const root = new Mesh();
      const mats = {};
      const cube = (x, y, z, w, h, d, c) => {
        const m = new Mesh(new Box(w, h, d), mats[c] ||= new Mat({ color: c, roughness: 1, metalness: 0 }));
        m.position.set(x, y, z); root.add(m);
      };
      let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      // Trunk: bark columns with a darker seam, a root flare at the base.
      for (let y = -16; y < 20; y += 2) for (const [x, z] of [[-2, 0], [0, 0], [2, 0], [-2, -2], [0, -2], [2, -2], [-2, 2], [0, 2], [2, 2]]) {
        if (Math.abs(x) < 2 && Math.abs(z) < 2) continue;
        cube(x, y, z, 2, 2, 2, rnd() < 0.25 ? '#4a2f1c' : rnd() < 0.5 ? '#6b4428' : '#5a3a22');
      }
      for (const [x, z] of [[-4, 0], [4, 0], [0, -4], [0, 4]]) cube(x, -16, z, 2, 2, 2, '#4a2f1c');
      // Canopy: a lumpy blob of fall leaves.
      const LEAF = ['#c2452b', '#d0802c', '#e0a24a', '#a65a2e', '#c9562a', '#8a3a20', '#d9a03a'];
      for (let x = -18; x <= 18; x += 2) for (let y = 18; y <= 30; y += 2) for (let z = -12; z <= 12; z += 2) {
        const d = Math.hypot(x / 19, (y - 24) / 7, z / 13);
        if (d < 1 && rnd() > 0.12 * d * 3) cube(x, y, z, 2, 2, 2, LEAF[Math.floor(rnd() * LEAF.length)]);
      }
      // A few leaves on the ground.
      for (let i = 0; i < 14; i++) cube(-12 + rnd() * 24, -16.9, -10 + rnd() * 18, 2, 0.2, 2, LEAF[Math.floor(rnd() * LEAF.length)]);
      root.position.set(5, 0, -11);   // behind the player, a little to one side, who leans back into it
      return root;
    }
    function showTree(on) {
      if (on && !tree) { tree = makeTree(); viewer.scene.add(tree); treeT = performance.now(); dropTree(); viewer.zoom = 0.8; }
      if (!on && tree) { viewer.scene.remove(tree); tree = null; viewer.zoom = 0.85; }
    }
    // It falls in from above and settles with a small bounce.
    function dropTree() {
      if (!tree) return;
      const p = Math.min(1, (performance.now() - treeT) / 700);
      const bounce = p < 0.75 ? 1 - (p / 0.75) ** 2 : -Math.sin(((p - 0.75) / 0.25) * Math.PI) * 0.06;
      tree.position.y = bounce * 70;
      if (p < 1) requestAnimationFrame(dropTree); else tree.position.y = 0;
    }
    $('anim').onclick = (e) => {
      const btn = e.target.closest('[data-anim]');
      if (!btn) return;
      $('anim').querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', b === btn));
      const make = ANIMS[btn.dataset.anim];
      viewer.animation = make ? make() : null;
      viewer.playerObject.rotation.order = 'XYZ';
      showTree(btn.dataset.anim === 'postup');
    };
    if (document.body.classList.contains('modal-open')) viewer.renderPaused = true;
  }

  // ---------- Outfits ----------
  const fullName = (o) => (o.color ? `${o.name} ${o.color}` : o.name);
  // Cards show the name with the pictured colourway in small type underneath.
  const nameOnly = (o) => `<span class="outfit-name">${o.name}</span>`;

  // A grid of cards that reads across and scrolls down (shirts and pants). Rebuilding keeps
  // the scroll position; a new filter starts at the top (setFilter).
  function grid(listEl) {
    return (cards) => {
      const keep = listEl.scrollTop;
      settle(listEl, () => listEl.replaceChildren(...cards));
      listEl.scrollTop = keep;
    };
  }
  // The keyboard in a grid of pieces: Tab stops on it once (the piece that's on, else the first), the
  // arrows move through it, Home and End go to the ends. A redraw keeps your place.
  function settle(listEl, redraw) {
    const at = document.activeElement && listEl.contains(document.activeElement) ? document.activeElement.dataset.k : null;
    redraw();
    const all = [...listEl.querySelectorAll('.outfit')];
    const back = at && all.find((b) => b.dataset.k === at);
    const stop = back || all.find((b) => b.getAttribute('aria-pressed') === 'true') || all[0];
    for (const b of all) b.tabIndex = b === stop ? 0 : -1;
    if (back) back.focus({ preventScroll: true });
    if (listEl._keys) return;
    listEl._keys = true;
    listEl.addEventListener('keydown', (e) => {
      const list = [...listEl.querySelectorAll('.outfit')], i = list.indexOf(document.activeElement);
      if (i < 0 || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      let to = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: list.length - 1 }[e.key];
      if (to === undefined) {   // up or down a row: the nearest piece across, whatever the sections do
        const r = list[i].getBoundingClientRect(), down = e.key === 'ArrowDown';
        let best = Infinity;
        list.forEach((b, j) => {
          const q = b.getBoundingClientRect(), dy = down ? q.top - r.top : r.top - q.top;
          if (dy < 8) return;
          const d = dy * 10 + Math.abs(q.left - r.left); if (d < best) { best = d; to = j; }
        });
      }
      const next = list[to]; if (!next) return;
      list.forEach((b) => { b.tabIndex = b === next ? 0 : -1; });
      next.focus({ preventScroll: true }); next.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  }
  const fillShirts = grid($('outfits'));
  const fillPants = grid($('pants'));
  // In ALL, a quiet heading over each section: NEW · Q&G®, THE BASICS, EVERYTHING ELSE.
  function withHeads(kinds, cards) {
    if (!kinds.length) {
      const none = document.createElement('p'); none.className = 'mk-none'; none.textContent = 'Nothing here with these filters. ';
      const b = document.createElement('button'); b.type = 'button'; b.className = 'mono'; b.textContent = 'SHOW EVERYTHING';
      b.onclick = () => window.GoodApp.clearFilters(); none.append(b); return [none];
    }
    if (state.filter !== 'all') return cards;
    const names = [lead ? `NEW · ${FILTER_NAMES[lead] || ''}` : '', 'THE BASICS', 'EVERYTHING ELSE · A–Z'];
    const out = []; let at = -1;
    kinds.forEach((k, i) => {
      const g = groupOf(k);
      if (g !== at) { at = g; const h = document.createElement('p'); h.className = 'mk-head mono'; h.textContent = names[g]; out.push(h); }
      out.push(cards[i]);
    });
    return out;
  }

  const NEW_TAG = '<span class="new-tag mono" aria-label="New">NEW</span>';
  function card(selected, inner, onPick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'outfit';
    btn.setAttribute('aria-pressed', selected);
    btn.innerHTML = inner;
    btn.onclick = onPick;
    return btn;
  }

  // Pants texture: the kind's file (per shoe) recoloured to the wash, with
  // tartan boxers if picked.
  const pantsSrc = (p, shoe = state.shoe) => (p.shoes ? p.shoes[shoe] || Object.values(p.shoes)[0] : p.src);
  const tartan = (p, boxer = state.boxer) => !!p.boxers && boxer === 'tartan';
  const pantsKey = (p, shoe, boxer) => `${pantsSrc(p, shoe)}|${p.wash}|${tartan(p, boxer)}`;
  const washed = {};
  const loadPants = async (p, shoe = state.shoe, boxer = state.boxer) => {
    const key = pantsKey(p, shoe, boxer);
    if (washed[key]) return washed[key];
    // Tartan first: once washed, darker denim falls in the boxers' blue range.
    let d = await (p.locked ? loadLocked(pantsSrc(p, shoe)) : loadData(pantsSrc(p, shoe)));
    if (tartan(p, boxer)) d = SkinLib.tartanBoxers(d, !!p.boxersExact);
    return (washed[key] = SkinLib.washPants(d, p.wash));
  };

  // Pants thumbnails: the fronts of both legs (pants layer over base), side by side.
  const pantsThumbs = {};
  async function pantsThumb(p) {
    const key = pantsKey(p);
    if (pantsThumbs[key]) return pantsThumbs[key];
    return (pantsThumbs[key] = (await pantsCanvas(p)).toDataURL());
  }
  async function pantsCanvas(p) {
    const d = await loadPants(p);
    const c = document.createElement('canvas');
    c.width = 8; c.height = 12;
    const ctx = c.getContext('2d');
    const tmp = document.createElement('canvas');
    tmp.width = tmp.height = 64;
    tmp.getContext('2d').putImageData(d, 0, 0);
    for (const [sx, sy, dx] of [[4, 20, 0], [4, 36, 0], [20, 52, 4], [4, 52, 4]]) ctx.drawImage(tmp, sx, sy, 4, 12, dx, 0, 4, 12);
    return c;
  }
  // Preview-only pieces still get a thumbnail, but only as canvas pixels: never
  // a data URL or an <img> that could be saved.
  const lockedThumbs = {};
  function lockedThumb(o, isPants) {
    const key = isPants ? `p|${pantsSrc(o)}` : `s|${setFor(o)[bodiesOf(o).includes(state.body) ? state.body : bodiesOf(o)[0]]}`;
    return (lockedThumbs[key] ||= (async () => {
      if (isPants) return pantsCanvas(o);
      const body = bodiesOf(o).includes(state.body) ? state.body : bodiesOf(o)[0];
      return shirtCanvas(SkinLib.combineOutfit(await loadLocked(setFor(o)[body]), null), body === 'slim');
    })().catch(() => null));
  }
  async function paintLocked(el, o, isPants) {
    const src = await lockedThumb(o, isPants), cv = el.querySelector('canvas.lk');
    if (!src || !cv) return;
    cv.width = src.width; cv.height = src.height;
    const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(src, 0, 0);
  }
  const LOCKED_THUMB = '<canvas class="lk" aria-hidden="true"></canvas>';
  // Sealed previews are fetched only when their card comes near the screen (each one is
  // a server call); cards in a closed carousel or a hidden section wait until shown.
  const lazyJobs = new WeakMap();
  const lazyIO = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    lazyIO.unobserve(e.target);
    const job = lazyJobs.get(e.target); lazyJobs.delete(e.target); if (job) job();
  }), { rootMargin: '200px' }) : null;
  const whenSeen = (el, job) => { if (!lazyIO) { job(); return; } lazyJobs.set(el, job); lazyIO.observe(el); };

  // Top thumbnails: a "ghost mannequin" front view, like the pants cards.
  // Torso front with both sleeve fronts either side (outer layer over base),
  // no skin or legs. Slim tops have 3px arms, so their mannequin is narrower.
  const shirtThumbs = {};
  async function shirtThumb(src, slim) {
    const key = src + (slim ? '|slim' : '');
    if (shirtThumbs[key]) return shirtThumbs[key];
    return (shirtThumbs[key] = shirtCanvas(SkinLib.combineOutfit(await loadData(src), null), slim).toDataURL());
  }
  function shirtCanvas(d, slim) {
    const tex = document.createElement('canvas');
    tex.width = tex.height = 64;
    tex.getContext('2d').putImageData(new ImageData(d.data, 64, 64), 0, 0);
    const a = slim ? 3 : 4;
    const c = document.createElement('canvas');
    c.width = 8 + 2 * a; c.height = 12;
    const ctx = c.getContext('2d');
    // [source x, source y, width, destination x]: base first, then outer layer
    for (const [sx, sy, w, dx] of [
      [44, 20, a, 0], [44, 36, a, 0],         // right arm front (viewer's left)
      [20, 20, 8, a], [20, 36, 8, a],         // torso front
      [36, 52, a, a + 8], [52, 52, a, a + 8], // left arm front (viewer's right)
    ]) ctx.drawImage(tex, sx, sy, w, 12, dx, 0, w, 12);
    return c;
  }

  let drawId = 0;
  async function drawOutfits() {
    const id = ++drawId;
    // Cover art: a kind's GOOD® BLUE colourway if it has one, else its current colour.
    const own = !!(FILTERS[state.filter] || {}).has || !!state.hue, ok = pool() || (() => true);
    const cover = (k) => (own ? shownOf(k) : k.colors.find((c) => /^GOOD® BLUE/.test(c.color || '') && ok(c)) || shownOf(k));
    const shirts = lineShirts();
    const thumbs = await Promise.all(shirts.map((k) => {
      const o = cover(k);
      if (o.locked) return null;
      const body = setFor(o)[state.body] ? state.body : bodiesOf(o)[0];
      return shirtThumb(setFor(o)[body], body === 'slim');
    }));
    if (id !== drawId) return; // a newer redraw started
    fillShirts(withHeads(shirts, shirts.map((k, i) => { const o = shownOf(k), c = cover(k); const el = card(
      !state.noTop && o.kind === state.outfit.kind,
      c.locked
        ? `${k.colors.every(isLocked) ? LOCK_TAG : ''}${LOCKED_THUMB}${nameOnly(c)}`
        : `${k.isNew ? NEW_TAG : ''}<img class="ghost-thumb" src="${thumbs[i]}" alt="">${nameOnly(c)}`,
      () => selectOutfit(o)
    ); if (k.colors.every(isLocked)) el.classList.add('is-locked'); el.dataset.k = k.id; if (c.locked) whenSeen(el, () => paintLocked(el, c, false)); return el; })));
    drawColors($('shirtColors'), state.outfit, (c) => selectOutfit(c));
    if (state.noTop) $('shirtColors').hidden = true;
    drawPants();
  }

  // The filter row (js/maker-ui.js): one value for shirts, pants and accessories.
  function setFilter(v) {
    state.filter = FILTERS[v] ? v : 'all';
    $('outfits').scrollTop = 0; $('pants').scrollTop = 0;
    filtersChanged();
    drawOutfits();
  }

  // ---------- Shoe cards ----------
  // Shoes are kinds with colourways, like tops and bottoms. Each colour's id is
  // the key of its file in a bottom's shoes map (js/outfits.js).
  const SHOE_KINDS = [
    { id: 'loafer', name: 'LOAFER®', colors: [['black', 'TUXEDO™', '#1b1b1f'], ['brown', 'MAHOGANY™', '#5a1e14'], ['tobacco', 'TOBACCO™', '#b57a36'], ['marshmallow', 'MARSHMALLOW™', '#f7f2ea']] },
    { id: 'sneak01', name: 'SNEAK01', colors: [['sneak01', 'COTTON™/GOOD® BLUE', ['#f4f4f2', '#0000ff']]] },
    { id: 'chelsea', name: 'CHELSEA®', colors: [['chelsea-tobacco', 'TOBACCO™', '#b57a36'], ['chelsea-tuxedo', 'TUXEDO™', '#1b1b1f'], ['chelsea-mahogany', 'MAHOGANY™', '#5a1e14']] },
    { id: 'workboot', name: 'WORKBOOT®', colors: [['workboot-wheat', 'WHEAT™', '#c8913f'], ['workboot-oxblood', 'OXBLOOD™', '#713a40'], ['workboot-tuxedo', 'TUXEDO™', '#1b1b1f']] },
    { id: 'duck', name: 'DUCK BOOT®', colors: [['duck-peyote', 'PEYOTE™/PEYOTE™', ['#c4b294', '#e4d9c6']], ['duck-inkwell-after-hours', 'INKWELL™/AFTER HOURS™', ['#2f343c', '#16171d']], ['duck-chocolate-cacao', 'CHOCOLATE™/CACAO™', ['#6e4631', '#3b2527']]] },
  ].map((k) => ({ ...k, colors: k.colors.map(([id, color, swatch]) => ({ id, color, swatch })) }));
  const SHOE = Object.fromEntries(SHOE_KINDS.flatMap((k) => k.colors.map((c) => [c.id, { ...c, kindId: k.id, name: k.name }])));
  // The kinds a bottom comes in, cut down to its colours (same objects each time, for drawColors).
  const shoeKindsMemo = new Map();
  function shoeKindsFor(keys) {
    const memo = keys.join();
    if (!shoeKindsMemo.has(memo)) {
      shoeKindsMemo.set(memo, SHOE_KINDS.map((k) => {
        const kind = { id: k.id, name: k.name };
        kind.colors = k.colors.filter((c) => keys.includes(c.id)).map((c) => ({ ...c, name: k.name, kind }));
        return kind;
      }).filter((k) => k.colors.length));
    }
    return shoeKindsMemo.get(memo);
  }
  function pickShoe(key) {
    if (!state.noShoes && key === shoeKey()) return;
    state.noShoes = false; // any shoe puts shoes back on
    state.shoe = key;
    state.fadeNext = true;
    drawPants();
    render();
  }
  let shoesId = 0;
  async function drawShoes(keys, shoe) {
    const id = ++shoesId;
    const kinds = shoeKindsFor(keys);
    const thumbs = await Promise.all(kinds.map((k) => {
      const c = k.colors.find((x) => x.id === shoe) || k.colors[0];
      return shoeThumb(c.id);
    }));
    if (id !== shoesId) return;
    const cur = SHOE[shoe];
    $('shoeCards').replaceChildren(...kinds.map((k, i) => card(
      !state.noShoes && cur && cur.kindId === k.id,
      `<img class="shoe-thumb" src="${thumbs[i]}" alt="">${nameOnly(k)}`,
      () => {
        // Same colour in the new style if it has it (TOBACCO™ stays TOBACCO™), else its first.
        const same = cur && k.colors.find((c) => c.color === cur.color);
        pickShoe((same || k.colors[0]).id);
      }
    )));
    const sel = kinds.flatMap((k) => k.colors).find((c) => c.id === shoe);
    if (sel && !state.noShoes) drawColors($('shoeColors'), sel, (c) => pickShoe(c.id));
    else $('shoeColors').hidden = true;
  }

  let pantsDrawId = 0;
  async function drawPants() {
    const id = ++pantsDrawId;
    $('pantsSection').hidden = false;
    const pants = listed(PANTS);
    const thumbs = await Promise.all(pants.map((k) => (shownOf(k).locked ? null : pantsThumb(shownOf(k)))));
    if (id !== pantsDrawId) return; // a newer redraw started (e.g. the filter changed)
    fillPants(withHeads(pants, pants.map((k, i) => { const p = shownOf(k); const el = card(
      !state.noBottom && p.kind === state.pants.kind,
      p.locked
        ? `${p.kind.colors.every(isLocked) ? LOCK_TAG : ''}${LOCKED_THUMB}${nameOnly(p)}`
        : `${p.kind.isNew ? NEW_TAG : ''}<img class="pants-thumb" src="${thumbs[i]}" alt="">${nameOnly(p)}`,
      () => pickPants(p)
    ); if (p.kind.colors.every(isLocked)) el.classList.add('is-locked'); el.dataset.k = k.id; if (p.locked) whenSeen(el, () => paintLocked(el, p, true)); return el; })));
    drawColors($('pantsColors'), state.pants, pickPants);
    if (state.noBottom) $('pantsColors').hidden = true;
    // Only the shoes these pants come in; a missing pick shows the first pair.
    const shoes = Object.keys(state.pants.shoes || {});
    const shoe = shoes.includes(state.shoe) ? state.shoe : shoes[0];
    $('shoeSection').hidden = shoes.length < 2;
    drawShoes(shoes, shoe);
    $('boxerSection').hidden = !state.pants.boxers || state.noBottom;
    $('tuckSection').hidden = !canTuck();
    $('boxer').querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', b.dataset.boxer === state.boxer));
  }
  // ACCESSORY: NONE or one piece, as cards like the shirts and pants. The thumbnail is the
  // flat front (head over torso, both layers), drawn as canvas pixels only, since the
  // pieces are sealed.
  const accThumbs = {};
  function accThumb(c) {
    return (accThumbs[c.src] ||= (async () => {
      const d = /^api\//.test(c.src) ? await loadLocked(c.src) : await loadData(c.src);
      const tex = document.createElement('canvas'); tex.width = tex.height = 64;
      tex.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.data), 64, 64), 0, 0);
      // the head and the torso front; a piece that's only on the head (a helmet) gets a square thumb
      const body = Array.from({ length: 8 * 12 * 2 }, (_, i) => d.data[(((i < 96 ? 20 : 36) + Math.floor((i % 96) / 8)) * 64 + 20 + (i % 8)) * 4 + 3]).some((a) => a > 0);
      const cv = document.createElement('canvas'); cv.width = 8; cv.height = body ? 20 : 8;
      const x = cv.getContext('2d'); x.imageSmoothingEnabled = false;
      for (const [sx, sy, dy, h] of [[8, 8, 0, 8], [40, 8, 0, 8], [20, 20, 8, 12], [20, 36, 8, 12]]) if (body || dy === 0) x.drawImage(tex, sx, sy, 8, h, 0, dy, 8, h);
      return cv;
    })().catch(() => null));
  }
  function drawAccessories() {
    const box = $('accSection');
    if (!box) return;
    const list = box.querySelector('.acc-list');
    const none = card(!state.acc, '<span class="acc-none" aria-hidden="true">∅</span><span class="outfit-name">NONE</span>', () => { state.acc = null; drawAccessories(); render(); });
    const cards = ACCS.flatMap((k) => k.colors.filter((c) => !(state.hideLocked && isLocked(c)) && (!state.hue || huesOf(c).has(state.hue))).map((c) => {
      const el = card(state.acc === c, `${isLocked(c) ? LOCK_TAG : ''}${LOCKED_THUMB}<span class="outfit-name">${k.name} ${c.color}</span>`, () => { state.acc = c; drawAccessories(); render(); });
      if (isLocked(c)) el.classList.add('is-locked');
      el.dataset.k = c.id;
      whenSeen(el, () => accThumb(c).then((src) => {
        const cv = el.querySelector('canvas.lk'); if (!src || !cv) return;
        cv.width = src.width; cv.height = src.height;
        const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(src, 0, 0);
      }));
      return el;
    }));
    none.dataset.k = 'none';
    settle(list, () => list.replaceChildren(none, ...cards));
  }
  // Tuck: tucked shows the pants' waistband; untucked lets the shirt hang over it.
  // Cropped tops and skirts (noTuck) have nothing to tuck: always tucked, control hidden.
  const canTuck = () => !state.noTop && !state.noBottom && !state.outfit.cropped && !state.pants.noTuck;
  const drawTuck = () => $('tuck').querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', (b.dataset.tuck === 'in') === state.tucked));
  drawTuck();
  $('tuck').onclick = (e) => {
    const btn = e.target.closest('[data-tuck]');
    if (!btn || (btn.dataset.tuck === 'in') === state.tucked) return;
    state.tucked = btn.dataset.tuck === 'in';
    state.fadeNext = true;
    drawTuck();
    render();
  };
  for (const key of ['boxer']) {
    $(key).onclick = (e) => {
      const btn = e.target.closest(`[data-${key}]`);
      if (!btn) return;
      if (btn.dataset[key] === state[key]) return;
      state[key] = btn.dataset[key];
      state.fadeNext = true;
      drawPants();
      render();
    };
  }

  function pickPants(p) {
    state.fadeNext = true;
    p.kind.current = p;
    state.pants = p;
    state.pantsPicked = true;
    state.noBottom = false;
    state.noShoes = false;
    drawPants();
    render();
  }

  // Colour picker for the selected kind.
  function drawColors(el, selected, onPick) {
    // One row: a dot per colour (in catalogue order), then the picked colourway's
    // name. A kind with one colour shows just its name (nothing to choose).
    // Under a crate's or drop's filter, only its colourways (the shoe row isn't filtered).
    const has = el.id === 'shoeColors' ? null : inFilter();
    const all = selected.kind.colors, inF = has ? all.filter(has) : all;
    const colors = inF.length ? inF : all;
    el.hidden = false;
    if (el._kind !== selected.kind || el._n !== colors.length || el._f !== `${state.filter}|${state.hue}`) {   // (a colourway can join a kind later: addDrop)
      el._kind = selected.kind; el._n = colors.length; el._f = `${state.filter}|${state.hue}`;
      const dots = document.createElement('div');
      dots.className = 'sw-dots';
      dots.hidden = colors.length < 2;
      for (const c of colors) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'swatch-btn';
        b._color = c;
        // Twin colourways get a dot split 50/50 between their two colours.
        const sw = Array.isArray(c.swatch)
          ? `linear-gradient(90deg, ${c.swatch[0]} 50%, ${c.swatch[1]} 50%)`
          : c.swatch || '#ccc';
        const dot = document.createElement('span'); dot.className = 'dot'; dot.style.background = sw; b.append(dot);   // (sw can be any CSS background, quotes and all)
        b.setAttribute('aria-label', c.color);
        b.title = c.color;
        b.onclick = () => onPick(c);
        dots.appendChild(b);
      }
      const name = document.createElement('span');
      name.className = 'sw-label';
      name.setAttribute('aria-live', 'polite');
      el.replaceChildren(dots, name);
    }
    // Colourways you don't own yet: greyed with a lock, still there to try on.
    for (const b of el.querySelectorAll('.swatch-btn')) {
      b.setAttribute('aria-pressed', b._color === selected);
      b.classList.toggle('sw-locked', isLocked(b._color));
      b.setAttribute('aria-label', `${b._color.color}${isLocked(b._color) ? ', locked: try it on' : ''}`);
    }
    const label = el.querySelector('.sw-label');
    label.textContent = selected.color || '';
    if (isLocked(selected)) {
      const src = crateOf(selected), get = document.createElement('a');
      get.className = 'sw-get'; get.href = src.href; get.textContent = src.sale ? 'TODAY ON SAMPLE SALE · BUY IT ON MARKET® →' : src.verb === 'COMPLETE' ? 'LOCKED · COMPLETE THE SOWWY SET →' : `LOCKED · ${oddsOf(selected) ? `${fmtPct(oddsOf(selected))} IN` : 'IN'} ${src.name} · OPEN IT →`;
      label.append(document.createElement('br'), get);
    }
  }

  // ---------- Collab shirts ----------
  // A shirt made to celebrate a collaboration (colour.collab) shows a small tag on the stage
  // while it's on: a link to the collab's page, or COMING SOON before it's out.
  function drawCollab() {
    const c = !state.noTop && state.outfit.collab;
    const key = c ? `${c.name}|${c.href || ''}` : '';
    let el = $('collabTag');
    if (el && el.dataset.key === key) return;
    if (el) el.remove();
    if (!c) return;
    el = document.createElement(c.href ? 'a' : 'span');
    el.id = 'collabTag'; el.className = 'collab-tag mono'; el.dataset.key = key;
    if (c.href) el.href = c.href;
    el.textContent = c.href ? `MADE TO CELEBRATE ${c.name} →` : `${c.name} · COMING SOON`;
    $('view3d').append(el);
  }

  // ---------- Sleeve ----------
  function updateSleeveButtons() {
    const o = state.outfit;
    showOnly($('sleeve'), 'sleeve', sleevesOf(o));
    // A hooded top takes the slot: HOOD, up or down, instead of the sleeve.
    const hooded = !!o.hoodDown;
    $('sleeveTag').textContent = hooded ? 'HOOD' : 'SLEEVE';
    $('sleeve').style.display = hooded ? 'none' : ''; $('hood').style.display = hooded ? '' : 'none';   // (.segmented is a grid, so not [hidden])
    // Only one sleeve length? Nothing to choose, so hide the whole control.
    $('sleeveSection').hidden = (!hooded && sleevesOf(o).length < 2) || state.noTop;
    $('sleeve').querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', b.dataset.sleeve === sleeveFor(o)));
    $('hood').querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', b.dataset.hood === state.hood));
  }
  $('hood').onclick = (e) => {
    const btn = e.target.closest('[data-hood]');
    if (!btn) return;
    state.hood = btn.dataset.hood;
    updateSleeveButtons();
    setBody(state.body);
  };
  $('sleeve').onclick = (e) => {
    const btn = e.target.closest('[data-sleeve]');
    if (!btn) return;
    state.sleeve = btn.dataset.sleeve;
    updateSleeveButtons();
    setBody(state.body); // bodies can differ per sleeve; also redraws and renders
  };

  // GOOD® / BABY®: BABY® is now a filter on the row (FILTERS.baby); the old toggle stays hidden.
  const drawLine = () => {};

  function selectOutfit(o) {
    state.fadeNext = true;
    o.kind.current = o;
    state.outfit = o;
    state.noTop = false;
    if (!state.pantsPicked) {
      state.pants = ALL_PANTS.find((p) => p.id === o.pants) || freePants(null);
    }
    updateSleeveButtons();
    // (Preview-only is already shown on the download button; this line is for errors.)
    $('outfitHint').hidden = true;
    $('outfitHint').textContent = '';
    setBody(state.body); // re-checks the body is available for this outfit
  }

  // ---------- Body ----------
  // Slim (female) bodies keep the user's hair by default; Classic starts without it.
  function setBody(body, why) {
    const available = bodiesOf(state.outfit);
    if (!available.includes(body)) {
      body = available[0];
      why = `${fullName(state.outfit)} COMES IN ${body.toUpperCase()} ONLY`;
    }
    showOnly($('body'), 'body', available);
    // Hair resets to the detected length only for a new skin or a new body,
    // not when an outfit, colour or sleeve re-checks the body.
    if (body !== state.body || state.newSkin) setHair(body === 'slim' ? state.hairGuess : 0, false);
    state.newSkin = false;
    state.body = body;
    $('body').querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', b.dataset.body === body));
    $('bodyHint').textContent = why || `SAVES AS ${body === 'slim' ? 'SLIM / 3PX ARMS' : 'CLASSIC / 4PX ARMS'}`;
    drawOutfits();
    render();
  }
  $('body').onclick = (e) => {
    const btn = e.target.closest('[data-body]');
    if (btn) { state.bodyChosen = true; setBody(btn.dataset.body); }
  };

  // ---------- Hair ----------
  function setHair(rows, rerender = true) {
    state.hair = rows;
    $('hair').querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', +b.dataset.hair === rows));
    $('hairHint').textContent = rows
      ? 'KEEPS YOUR HAIR OVER THE OUTFIT'
      : state.hairGuess ? 'HAIR FOUND / TAP A LENGTH TO KEEP IT' : 'KEEPS YOUR HAIR OVER THE OUTFIT';
    updateEraseHint();
    if (rerender) render();
  }
  $('hair').onclick = (e) => {
    const btn = e.target.closest('[data-hair]');
    if (btn) setHair(+btn.dataset.hair);
  };

  // ---------- Headwear ----------
  const HEADWEAR_HINTS = {
    keep: 'KEEPS EVERYTHING ON YOUR HEAD LAYER',
    auto: 'REMOVES HOODS FROM YOUR OLD OUTFIT',
    none: 'REMOVES THE WHOLE HAT LAYER',
  };
  function setHeadwear(mode, rerender = true) {
    state.headwear = mode;
    $('headwear').querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', b.dataset.headwear === mode));
    $('headwearHint').textContent = HEADWEAR_HINTS[mode];
    if (rerender) render();
  }
  $('headwear').onclick = (e) => {
    const btn = e.target.closest('[data-headwear]');
    if (btn) setHeadwear(btn.dataset.headwear);
  };

  // ---------- Upload ----------
  function useSkin(data, name, isDemo) {
    state.user = SkinLib.foldOverlay(data); // outer-layer-only skins keep their face and arms
    state.userName = name;
    state.isDemo = isDemo;
    state.fromName = false; // set by the username form: only then can the look link carry the name
    resetErasers();
    $('uploadTitle').textContent = name;
    $('uploadSub').textContent = isDemo ? 'A DEMO SKIN. TAP TO USE YOURS' : 'TAP TO SWAP SKIN';
    drawFace();
    setTone(SkinLib.sampleSkinTone(data), false);
    state.hairGuess = SkinLib.estimateHairRows(data, state.tone);
    const slim = SkinLib.detectSlim(data);
    state.newSkin = true;
    // Skins drawn only on the outer layer (no base) only look like themselves with MY SKIN.
    if (!isDemo && !state.keepSkinChosen && state.user.folded > 300) setKeepSkin(true, false);
    if (state.bodyChosen) setBody(state.body);
    else setBody(slim ? 'slim' : 'classic', `DETECTED ${slim ? 'SLIM' : 'CLASSIC'} / YOU CAN SAVE AS ${slim ? 'CLASSIC' : 'SLIM'}`);
  }

  const showError = (msg) => {
    $('error').textContent = msg;
    $('error').hidden = !msg;
  };

  async function loadSkinFrom(src, name) {
    const data = imageData(await loadImage(src));
    if (data.width !== 64 || (data.height !== 64 && data.height !== 32)) {
      throw new Error(`SKIN MUST BE 64×64 OR 64×32 (GOT ${data.width}×${data.height}).`);
    }
    useSkin(data, name, false);
    rememberSkin(data, name, false);
  }

  async function handleFile(file) {
    showError('');
    if (!file) return;
    const url = URL.createObjectURL(file);
    try {
      await loadSkinFrom(url, file.name.replace(/\.png$/i, ''));
    } catch (e) {
      showError(e.message);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  // Your skin stays put: the last one you loaded is kept in this browser (never sent anywhere), so
  // coming back from another page or another day doesn't put the demo skin back on.
  const SKIN_KEY = 'good:skin';
  function rememberSkin(data, name, byName) {
    try {
      const c = document.createElement('canvas'); c.width = data.width; c.height = data.height;
      c.getContext('2d').putImageData(data, 0, 0);
      localStorage.setItem(SKIN_KEY, JSON.stringify({ png: c.toDataURL('image/png'), name: String(name).slice(0, 40), byName: !!byName }));
    } catch { /* private mode, or full */ }
  }
  async function lastSkin() {
    try {
      const s = JSON.parse(localStorage.getItem(SKIN_KEY) || 'null');
      if (!s || !/^data:image\/png;base64,/.test(s.png)) return false;
      useSkin(checkSkin(imageData(await loadImage(s.png))), s.name, false);
      state.fromName = !!s.byName;
      return true;
    } catch { return false; }
  }

  // Username -> skin.
  // 1. Our own /api/skin (Vercel function): asks Mojang directly, so it's
  //    always current (renamed players too) and same-origin (readable pixels).
  // 2. If that endpoint isn't available (e.g. local dev), fall back to a UUID
  //    lookup via playerdb.co + crafatar, then name-based services.
  async function fetchOwnApi(name) {
    const res = await fetch(`api/skin?name=${encodeURIComponent(name)}`);
    const type = res.headers.get('content-type') || '';
    if (res.ok && type.startsWith('image/')) return URL.createObjectURL(await res.blob());
    if (type.includes('application/json')) {
      const { error } = await res.json().catch(() => ({}));
      if (error === 'not_found') throw Object.assign(new Error(`NO PLAYER NAMED ${name.toUpperCase()}.`), { final: true });
      if (error === 'no_skin') throw Object.assign(new Error(`${name.toUpperCase()} USES A DEFAULT SKIN.`), { final: true });
    }
    return null; // endpoint missing or upstream error -> use fallbacks
  }

  async function fallbackSources(name) {
    const n = encodeURIComponent(name);
    const sources = [];
    try {
      const res = await fetch(`https://playerdb.co/api/player/minecraft/${n}`);
      const id = res.ok && (await res.json())?.data?.player?.raw_id;
      if (id) sources.push(`https://crafatar.com/skins/${id}`, `https://mc-heads.net/skin/${id}`);
    } catch { /* lookup failed; use name-based sources */ }
    sources.push(`https://mc-heads.net/skin/${n}`, `https://minotar.net/skin/${n}`);
    return sources;
  }

  // Username -> skin ImageData (throws with a user-facing message).
  async function skinForName(name) {
    let own = null;
    try {
      own = await fetchOwnApi(name);
      if (own) return checkSkin(imageData(await loadImage(own)));
    } catch (err) {
      if (err.final) throw err;
    } finally {
      if (own) URL.revokeObjectURL(own);
    }
    for (const src of await fallbackSources(name)) {
      try {
        return checkSkin(imageData(await loadImage(src)));
      } catch { /* try the next service */ }
    }
    throw new Error(`COULDN'T FETCH ${name.toUpperCase()}'S SKIN. TRY UPLOADING IT.`);
  }
  function checkSkin(data) {
    if (data.width !== 64 || (data.height !== 64 && data.height !== 32)) {
      throw new Error(`SKIN MUST BE 64×64 OR 64×32 (GOT ${data.width}×${data.height}).`);
    }
    return data;
  }

  $('userForm').onsubmit = async (e) => {
    e.preventDefault();
    const name = $('username').value.trim();
    if (!/^[A-Za-z0-9_]{3,16}$/.test(name)) return showError('ENTER A VALID MINECRAFT USERNAME.');
    showError('');
    $('userForm').classList.add('loading');
    try {
      const data = await skinForName(name);
      useSkin(data, name, false);
      rememberSkin(data, name, true);
      state.fromName = true;
      syncUrl();
    } catch (err) {
      showError(err.message);
    } finally {
      $('userForm').classList.remove('loading');
    }
  };

  function mannequinPng({ outfit, hat, slim }) {
    const white = [244, 244, 244];
    const m = SkinLib.mergeSkin(null, outfit, white, slim, 0, null, 'auto', false);
    // A blank white head: mergeSkin leaves the head to the player's skin, and there isn't one.
    for (const [x0, y0, step] of [[8, 0, 1], [16, 0, -3], [0, 8, -1], [8, 8, 0], [16, 8, -1], [24, 8, -1.5]]) {
      const c = SkinLib.shadeTone(white, step);
      for (let y = y0; y < y0 + 8; y++) for (let x = x0; x < x0 + 8; x++) {
        const i = (y * 64 + x) * 4;
        if (m.data[i + 3] === 0) { m.data[i] = c[0]; m.data[i + 1] = c[1]; m.data[i + 2] = c[2]; m.data[i + 3] = 255; }
      }
    }
    if (hat) for (let y = 0; y < 16; y++) { const i = (y * 64 + 32) * 4; m.data.set(outfit.data.subarray(i, i + 32 * 4), i); }
    const c = document.createElement('canvas'); c.width = c.height = 64;
    c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(m.data), 64, 64), 0, 0);
    return c.toDataURL('image/png');
  }

  // For js/runway.js: fetch a player's skin and read the current skin.
  window.GoodApp = {
    // The filter row (js/maker-ui.js): names, the one that's on, and the newest collection.
    filters: () => ({ names: { ...FILTER_NAMES }, on: state.filter, lead, hue: state.hue, open: state.hideLocked,
      hues: Object.entries(HUES).filter(([h]) => [...SHIRTS, ...PANTS].some((k) => k.colors.some((c) => huesOf(c).has(h)))).map(([id, [name, hex]]) => ({ id, name, hex })) }),
    setHue: (h) => { state.hue = HUES[h] ? h : ''; $('outfits').scrollTop = 0; $('pants').scrollTop = 0; drawAccessories(); setFilter(state.filter); },
    clearFilters: () => { state.hue = ''; state.hideLocked = false; drawAccessories(); setFilter('all'); },
    setFilter: (v) => setFilter(v),
    hideLocked: (on) => { state.hideLocked = !!on; drawAccessories(); setFilter(state.filter); },
    skinForName,
    current: () => ({ skin: state.user, name: state.userName, isDemo: state.isDemo }),
    // For js/account.js: the look on screen, putting a saved one on, and the home skin.
    currentLook: () => currentLook(false),
    // The look to save to the wardrobe: the recipe plus FINE TUNING (erased pixels, hair, hat layer, tone, MY SKIN).
    savedLook: () => ({ ...currentLook(false), ft: fineTune() }),
    // For the MINECRAFT STAND button: the finished PNG, only when it could be downloaded.
    // Just the clothes, on a plain white mannequin (no face, no hair, no player skin).
    standSkin: () => ($('download').disabled || !state.resultUrl || !state.stand ? null : {
      png: mannequinPng(state.stand), slim: state.stand.slim,
      name: [!state.noTop && fullName(state.outfit), !state.noBottom && fullName(state.pants)].filter(Boolean).join(' + '),
    }),
    applyLook: (L) => applyLook(L, false).then(() => render()),
    undo,
    useHomeSkin: (data, name) => { useSkin(data, name, false); render(); },
    loadSkinUrl: async (url) => checkSkin(imageData(await loadImage(url))),
    whenBooted: () => bootDone,
    // Owner-only pieces (from /api/outfit?private=1, only for the owner's session):
    // added to the lists with their own filter option, wearable and downloadable.
    // Pieces that arrive after boot: the owner's own (addPrivate) or a released drop like
    // GUD™ (addDrop). They join the lists with their own filter option.
    addPrivate: (cat) => {
      // Programs in the private catalogue get their own filter (CORE®, FRIDAY PROGRAM®, the owner's
      // alone until they ship); the rest is PRIVATE.
      const OWN = { core: 'CORE®' };
      const part = (keep) => Object.fromEntries(['tops', 'pants', 'accessories'].map((p) => [p, (cat[p] || []).filter(keep)]));
      for (const [drop, label] of Object.entries(OWN)) {
        const c = part((k) => k.drop === drop);
        if (c.tops.length || c.pants.length || c.accessories.length) addDrop(c, { filter: drop, label, extra: true });
      }
      addDrop(part((k) => !OWN[k.drop]), { filter: 'private', label: 'PRIVATE', extra: true });
    },
    addDrop: (cat, opts) => addDrop(cat, opts),
    unlock: (ids) => {
      let any = false;
      for (const k of [...SHIRTS, ...PANTS, ...ACCS]) for (const c of k.colors) if (c.locked && (ids.includes(k.id) || ids.includes(c.id))) { c.owned = true; any = true; }
      if (any) { drawAccessories(); drawOutfits(); render(); }
    },
    // Pop-ups freeze the page behind them (CSS animations + the 3D render loop).
    setModalOpen(open) {
      document.body.classList.toggle('modal-open', open);
      if (viewer) viewer.renderPaused = open;
    },
  };

  $('file').onchange = (e) => handleFile(e.target.files[0]);
  // Whole page is a drop target.
  const drop = $('drop');
  // Drags that start on the page (a card's thumbnail) aren't skins: ignore them.
  let innerDrag = false;
  document.addEventListener('dragstart', () => { innerDrag = true; });
  document.addEventListener('dragend', () => { innerDrag = false; });
  document.addEventListener('dragover', (e) => { e.preventDefault(); if (!innerDrag) drop.classList.add('over'); });
  document.addEventListener('dragleave', (e) => { if (!e.relatedTarget) drop.classList.remove('over'); });
  document.addEventListener('drop', (e) => {
    e.preventDefault();
    drop.classList.remove('over');
    if (innerDrag) { innerDrag = false; return; }
    handleFile(e.dataTransfer.files[0]);
  });

  // ---------- Skin tone ----------
  // Every tone (auto, picker, eyedropper) goes through the same shading rules;
  // the ramp previews the highlight -> shadow shades that will be used.
  function setTone(rgb, rerender = true) {
    state.tone = rgb;
    if (rerender) setKeepSkin(false, false); // picking a tone means using it
    const hex = toHex(rgb);
    $('tone').value = hex;
    $('swatch').style.background = hex;
    $('ramp').innerHTML = [1, 0, -1, -1.5, -2, -3]
      .map((s) => `<span style="background:${toHex(SkinLib.shadeTone(rgb, s))}"></span>`).join('');
    if (rerender) render();
  }
  $('tone').oninput = (e) => setTone(fromHex(e.target.value));
  // MY SKIN: keep the player's own skin texture on bare arms, legs and midriff.
  function setKeepSkin(on, rerender = true) {
    state.keepSkin = on;
    $('mySkin').setAttribute('aria-pressed', on);
    $('toneRow').classList.toggle('off', on);
    if (rerender) render();
  }
  $('mySkin').onclick = () => { state.keepSkinChosen = true; setKeepSkin(!state.keepSkin); };
  $('auto').onclick = () => state.user && setTone(SkinLib.sampleSkinTone(state.user));

  function drawFace() {
    const ctx = $('face').getContext('2d');
    ctx.clearRect(0, 0, 8, 8);
    ctx.putImageData(state.user, -8, -8, 8, 8, 8, 8);
  }
  $('face').onclick = (e) => {
    if (!state.user) return;
    e.preventDefault(); // don't open the file picker
    const r = e.target.getBoundingClientRect();
    const x = 8 + Math.floor(((e.clientX - r.left) / r.width) * 8);
    const y = 8 + Math.floor(((e.clientY - r.top) / r.height) * 8);
    const i = (y * state.user.width + x) * 4;
    if (state.user.data[i + 3] > 0) setTone([...state.user.data.slice(i, i + 3)]);
  };

  // ---------- 3D preview: crossfade between outfits/colours ----------
  // Picking another outfit or colour blends the old texture into the new one
  // over ~0.4s. Body changes (different arm model) and other edits switch
  // straight away.
  const fadeCanvas = document.createElement('canvas');
  fadeCanvas.width = fadeCanvas.height = 64;
  const fadeCtx = fadeCanvas.getContext('2d');
  let shown = null;     // { data, slim } currently on the model
  let waiting = null;   // the skin to put on once the viewer arrives
  let fadeRaf = 0;
  function showSkin(data, slim) {
    if (!viewer) { waiting = { data: new Uint8ClampedArray(data), slim }; return; }
    waiting = null;
    cancelAnimationFrame(fadeRaf);
    const from = shown;
    const to = { data: new Uint8ClampedArray(data), slim };
    shown = to;
    const model = { model: slim ? 'slim' : 'default' };
    const fade = state.fadeNext && from && from.slim === slim &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches;
    state.fadeNext = false;
    if (!fade) {
      fadeCtx.putImageData(new ImageData(to.data, 64, 64), 0, 0);
      viewer.loadSkin(fadeCanvas, model);
      return;
    }
    const DURATION = 400;
    const mix = new Uint8ClampedArray(to.data.length);
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / DURATION);
      const k = t * t * (3 - 2 * t); // smoothstep
      for (let i = 0; i < mix.length; i++) mix[i] = from.data[i] + (to.data[i] - from.data[i]) * k;
      fadeCtx.putImageData(new ImageData(mix, 64, 64), 0, 0);
      viewer.loadSkin(fadeCanvas, model);
      if (t < 1) fadeRaf = requestAnimationFrame(step);
    };
    fadeRaf = requestAnimationFrame(step);
  }

  // ---------- Render ----------
  let renderId = 0;
  let lastGood = null; // last outfit colour that loaded and rendered
  async function render() {
    const id = ++renderId;
    const o = state.outfit;
    const noTop = state.noTop;
    const locked = (!noTop && isLocked(o)) || (!state.noBottom && isLocked(state.pants)) || (!!state.acc && isLocked(state.acc));
    let outfit;
    try {
      outfit = noTop ? EMPTY_OUTFIT : await loadOutfit(o, state.body);
      let pants = null;
      if (!state.noBottom || !state.noShoes) {
        pants = await loadPants(state.pants);
      }
      {
        if (pants && state.noBottom) pants = shoePart(pants, true);         // just the shoes
        else if (pants && state.noShoes) pants = shoePart(pants, false);    // the pants, barefoot
      }
      outfit = SkinLib.combineOutfit(outfit, pants, state.tucked || !canTuck());
      var accImg = state.acc ? await loadLocked(state.acc.src).catch(() => null) : null;
    } catch (err) {
      if (id !== renderId) return;
      // Couldn't load this colour (e.g. a locked one that isn't set up yet).
      // Don't leave the card stuck on it: point the card back at a colour that
      // works and return to the last outfit that rendered, keeping the reason visible.
      const usable = o.kind.colors.find((c) => c !== o && !c.locked) || o.kind.colors.find((c) => c !== o);
      if (usable) o.kind.current = usable;
      const back = lastGood && lastGood !== o ? lastGood : usable || DEFAULT_TOP;
      selectOutfit(back);
      $('outfitHint').hidden = false;
      $('outfitHint').textContent = `${o.color || o.name} ${err.message}`;
      return;
    }
    if (id !== renderId) return; // a newer render started
    if (!noTop) lastGood = o;
    syncUrl();
    drawSlots();
    drawCollab();
    const slim = state.body === 'slim';
    const args = [state.tone, slim, state.hair, state.erased, state.headwear, state.keepSkin];
    const merged = SkinLib.mergeSkin(state.user, outfit, ...args);
    state.stand = { outfit, hat: !noTop && hatFor(o), slim };
    // Outfits that go over the head (CROPPIE®) replace the hat layer.
    if (!noTop && hatFor(o)) {
      for (let y = 0; y < 16; y++) {
        const i = (y * 64 + 32) * 4;
        merged.data.set(outfit.data.subarray(i, i + 32 * 4), i);
      }
    }
    // ACCESSORY (owner-only for now): laid over everything, outer layers only (the SCARF®).
    if (accImg) for (let i = 0; i < accImg.data.length; i += 4) if (accImg.data[i + 3]) merged.data.set(accImg.data.subarray(i, i + 4), i);
    // Eraser maps: for preview-only outfits, draw them without the outfit.
    state.merged = locked ? SkinLib.mergeSkin(state.user, EMPTY_OUTFIT, ...args) : merged;
    state.hairKeys = new Set(
      state.user ? SkinLib.extractHair(state.user, state.tone, state.hair).map((p) => p.x + ',' + p.y) : []
    );
    drawHairMap();

    const flat = $('flat');
    const texture = flat.closest('details');
    const dl = $('download');
    // The PNG can't carry the arm model, so tell people what to pick in Minecraft.
    $('downloadHint').innerHTML = locked ? '' : `SAVES AS <strong>${slim ? 'SLIM' : 'CLASSIC'}</strong>. CHOOSE THE ${slim ? 'SLIM (ALEX)' : 'CLASSIC (STEVE)'} MODEL WHEN YOU UPLOAD IT TO MINECRAFT.`;
    if (locked) {
      // Nothing downloadable: no texture view, no data URL, straight to 3D.
      flat.getContext('2d').clearRect(0, 0, 64, 64);
      texture.hidden = true;
      texture.open = false;
      state.resultUrl = null;
      dl.disabled = true;
      dl.firstChild.textContent = 'TRY-ON ONLY ';
      const accName = (c) => { const k = ACCS.find((k) => k.colors.includes(c)); return k ? `${k.name} ${c.color}` : fullName(c); };
      const piece = !noTop && isLocked(o) ? o : !state.noBottom && isLocked(state.pants) ? state.pants : state.acc;
      const which = piece === state.acc ? accName(piece) : fullName(piece), src = crateOf(piece);
      // One tap back to something you can download: a free colour of the same piece, else a free piece.
      state.swap = piece === state.acc ? { off: true }
        : piece === o ? { to: o.kind.colors.find(free) || DEFAULT_TOP, top: true }
        : { to: state.pants.kind.colors.find(free) || freePants(noTop ? null : o) };
      const swapText = state.swap.off ? 'TAKE IT OFF' : `SWAP FOR ${fullName(state.swap.to)}`;
      dl.title = src.sale ? `${which} is on today's SAMPLE SALE: try it on, then buy it on MARKET® to download it` : `${which} is locked: try it on, then pull it from ${src.name} to download it`;
      // LOCKED, then how to get it: where it comes from, the odds and the price; then the free way out.
      const odds = oddsOf(piece), crate = !src.verb;
      $('downloadHint').innerHTML = `<i class="lk-ic" aria-hidden="true"></i><strong>LOCKED</strong> · ${which}<span class="dl-why">. TRY IT ON HERE; TO DOWNLOAD IT, YOU NEED TO OWN IT</span>.`
        + `<span class="dl-or">${src.verb || 'PULL IT FROM'} <a href="${src.href}">${src.name}</a>${crate && odds ? ` · ${fmtPct(odds)} CHANCE` : ''}${crate ? ` · ${cratePrice} GOOD® COINS A CRATE` : ''}</span>`
        + `<button type="button" class="dl-swap mono" data-swap>${swapText} →</button>`;
      document.body.classList.add('look-locked');
      showSkin(withLeaves(merged.data, slim), slim);
      return;
    }
    document.body.classList.remove('look-locked');
    state.swap = null;
    texture.hidden = false;
    flat.getContext('2d').putImageData(new ImageData(merged.data, 64, 64), 0, 0);
    state.resultUrl = flat.toDataURL('image/png');
    const bare = state.noTop && state.noBottom;
    dl.disabled = state.isDemo || bare;
    dl.firstChild.textContent = bare ? 'PUT SOMETHING ON ' : 'DOWNLOAD SKIN ';
    dl.title = bare ? 'Equip clothes first before downloading' : state.isDemo ? 'Upload your skin first' : '';
    if (bare) $('downloadHint').textContent = 'EQUIP CLOTHES FIRST BEFORE DOWNLOADING.';
    else if (state.isDemo) $('downloadHint').textContent = 'THIS IS THE DEMO SKIN. ADD YOURS UNDER YOUR SKIN TO DOWNLOAD.';
    showSkin(withLeaves(merged.data, slim), slim);
  }

  // SWAP FOR … (the locked note under DOWNLOAD, and its copy on the phone sheet: js/mobile.js)
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-swap]') || !state.swap) return;
    const sw = state.swap;
    if (sw.off) { state.acc = null; drawAccessories(); render(); }
    else if (sw.top) selectOutfit(sw.to);
    else pickPants(sw.to);
  });

  // UNDO: under the model on a computer, on the stage on phones (js/mobile.js); Ctrl/⌘+Z too.
  {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip mk-undo'; b.id = 'undo'; b.textContent = '↶ UNDO'; b.disabled = true;
    b.setAttribute('aria-label', 'Undo the last change'); b.onclick = () => undo();
    $('anim').after(b);
    document.addEventListener('good:undo', (e) => { b.disabled = !e.detail; });
    addEventListener('keydown', (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.key.toLowerCase() !== 'z' || e.target.closest('input, textarea') || document.querySelector('.gu-modal, .wd-sheet:not([hidden]), .help-modal:not([hidden])')) return;
      e.preventDefault(); undo();
    });
  }

  // ---------- Eraser ----------
  // Pixel maps of the torso (Hair card) and head (Head card) as seen on the
  // model: overlay layer drawn over base, one map pixel = one skin pixel.
  // TORSO erases carried-over hair so the outfit shows through; HEAD erases
  // hat-layer pixels (hoods, hats). Each map has its own undo/reset.
  const MAPS = {
    torso: {
      x: 16, y: 20, w: 24, h: 12, ox: 0, oy: 16,
      dividers: { h: [], v: [4, 12, 16] },
      hint: () => (state.hair ? 'DRAG OVER HAIR TO ERASE IT.' : 'TURN HAIR ON TO EDIT IT HERE.'),
      erasable: (key) => state.hairKeys.has(key),
    },
    head: {
      x: 0, y: 0, w: 32, h: 16, ox: 32, oy: 0,
      dividers: { h: [8], v: [8, 16, 24] },
      hint: () => 'DRAG OVER HOOD OR HAT PIXELS.',
      erasable: (key) => {
        const [x, y] = key.split(',').map(Number);
        return state.merged && state.merged.data[(y * 64 + x) * 4 + 3] > 0;
      },
    },
  };
  for (const [name, m] of Object.entries(MAPS)) {
    m.name = name;
    m.canvas = document.querySelector(`.pixmap[data-map="${name}"]`);
    m.hintEl = document.querySelector(`[data-hint="${name}"]`);
    m.undoBtn = document.querySelector(`[data-undo="${name}"]`);
    m.resetBtn = document.querySelector(`[data-reset="${name}"]`);
    m.keys = new Set(); // erased keys owned by this map
    m.strokes = [];     // undo stack
    m.hover = null;
  }

  function updateEraseHint() {
    for (const m of Object.values(MAPS)) m.hintEl.textContent = m.hint();
  }
  function updateEraserButtons() {
    for (const m of Object.values(MAPS)) {
      m.undoBtn.disabled = !m.strokes.length;
      m.resetBtn.disabled = !m.keys.size;
    }
  }
  function resetErasers() {
    state.erased.clear();
    for (const m of Object.values(MAPS)) { m.keys.clear(); m.strokes = []; }
    updateEraserButtons();
  }

  function drawMap(m) {
    const src = state.merged;
    const cv = m.canvas;
    const ctx = cv.getContext('2d');
    const scale = cv.width / m.w;
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (!src) return;
    const px = (x, y) => src.data.slice((y * 64 + x) * 4, (y * 64 + x) * 4 + 4);
    for (let y = 0; y < m.h; y++) {
      for (let x = 0; x < m.w; x++) {
        const sx = m.x + x, sy = m.y + y;
        for (const c of [px(sx, sy), px(sx + m.ox, sy + m.oy)]) {
          if (!c[3]) continue;
          ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${c[3] / 255})`;
          ctx.fillRect(x * scale, y * scale, scale, scale);
        }
      }
    }
    ctx.fillStyle = 'rgba(11,21,38,0.35)';
    for (const x of m.dividers.v) ctx.fillRect(x * scale - 1, (m.dividers.h[0] || 0) * scale, 2, cv.height);
    for (const y of m.dividers.h) ctx.fillRect(0, y * scale - 1, cv.width, 2);
    if (m.hover) {
      ctx.strokeStyle = '#1a5cff';
      ctx.lineWidth = 2;
      ctx.strokeRect(m.hover[0] * scale + 1, m.hover[1] * scale + 1, scale - 2, scale - 2);
    }
  }
  const drawHairMap = () => Object.values(MAPS).forEach(drawMap);

  let stroke = null;
  let pending = false;
  function eraseAt(m, cell) {
    if (!cell) return;
    const key = `${m.x + cell[0] + m.ox},${m.y + cell[1] + m.oy}`;
    if (state.erased.has(key) || !m.erasable(key)) return;
    state.erased.add(key);
    m.keys.add(key);
    stroke.push(key);
    if (!pending) { // batch re-renders to one per frame while dragging
      pending = true;
      requestAnimationFrame(() => { pending = false; render(); });
    }
  }

  for (const m of Object.values(MAPS)) {
    const cv = m.canvas;
    const cellAt = (e) => {
      const r = cv.getBoundingClientRect();
      const x = Math.floor(((e.clientX - r.left) / r.width) * m.w);
      const y = Math.floor(((e.clientY - r.top) / r.height) * m.h);
      return x >= 0 && y >= 0 && x < m.w && y < m.h ? [x, y] : null;
    };
    cv.onpointerdown = (e) => {
      cv.setPointerCapture(e.pointerId);
      stroke = [];
      eraseAt(m, cellAt(e));
    };
    cv.onpointermove = (e) => {
      m.hover = cellAt(e);
      if (stroke) eraseAt(m, m.hover);
      else drawMap(m);
    };
    cv.onpointerup = cv.onpointercancel = () => {
      if (stroke && stroke.length) m.strokes.push(stroke);
      stroke = null;
      updateEraserButtons();
    };
    cv.onpointerleave = () => { m.hover = null; drawMap(m); };

    m.undoBtn.onclick = () => {
      const last = m.strokes.pop();
      if (last) last.forEach((k) => { state.erased.delete(k); m.keys.delete(k); });
      updateEraserButtons();
      render();
    };
    m.resetBtn.onclick = () => {
      m.keys.forEach((k) => state.erased.delete(k));
      m.keys.clear();
      m.strokes = [];
      updateEraserButtons();
      render();
    };
  }

  // ---------- Hair / Head swiper ----------
  // Two cards side by side in a scroll-snap strip: swipe on touch, or use the
  // tabs. The active tab follows the scroll position.
  const slides = $('slides');
  const tabs = [...document.querySelectorAll('#swiper [data-slide]')];
  const dots = [...document.querySelectorAll('.swiper-dots span')];
  const showSlide = (i) => slides.scrollTo({ left: i * slides.clientWidth });
  tabs.forEach((t) => { t.onclick = () => showSlide(+t.dataset.slide); });
  slides.addEventListener('scroll', () => {
    const i = Math.round(slides.scrollLeft / slides.clientWidth);
    tabs.forEach((t, j) => t.setAttribute('aria-selected', j === i));
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
  }, { passive: true });

  $('download').onclick = () => {
    if ((isLocked(state.outfit) && !state.noTop) || (isLocked(state.pants) && !state.noBottom) || !state.resultUrl || (state.noTop && state.noBottom)) return;
    const a = document.createElement('a');
    a.href = state.resultUrl;
    a.download = `${(state.userName || 'skin').replace(/[^A-Za-z0-9_-]/g, '')}GOOD.png`;
    a.click();
  };

  // ---------- Fig leaves ----------
  // With the bottom off, a fig leaf covers the groin; with the top off on the
  // Slim body, two small leaves cover the chest. Painted on the outer layer of
  // the 3D preview only; the downloaded PNG never has them.
  const LEAF = { G: [79, 138, 58], D: [47, 90, 36], V: [124, 179, 90] };
  const GROIN = [  // 8 wide: torso front rows 8-11, then the top two rows of the legs
    '...GG...',
    '.G.VV.G.',
    '.GGVDGG.',
    '..GVGG..',
    '..GVGD..',
    '...DD...',
  ];
  const CHEST = ['.G.', 'GVG', 'DG.'];   // one small leaf; mirrored for the other side
  // Preview only: the leaves go on a copy for the 3D model, never into the PNG.
  const withLeaves = (data, slim) => {
    if (!state.noTop && !state.noBottom) return data;
    const copy = new Uint8ClampedArray(data);
    figLeaves(copy, slim);
    return copy;
  };
  function figLeaves(px, slim) {
    const put = (x, y, ch) => {
      if (ch === '.') return;
      const i = (y * 64 + x) * 4;
      px.set([...LEAF[ch], 255], i);
    };
    if (state.noBottom) {
      GROIN.forEach((row, r) => [...row].forEach((ch, c) => {
        if (r < 4) put(20 + c, 44 + r, ch);                   // torso outer front, rows 8-11
        else if (c < 4) put(4 + c, 36 + (r - 4), ch);           // right leg outer front, rows 0-1
        else put(4 + (c - 4), 52 + (r - 4), ch);                // left leg outer front, rows 0-1
      }));
    }
    if (state.noTop && slim) {
      CHEST.forEach((row, r) => [...row].forEach((ch, c) => {
        put(20 + c, 36 + 2 + r, ch);                            // left of the chest
        put(20 + 7 - c, 36 + 2 + r, ch);                        // right, mirrored, a gap between
      }));
    }
  }

  // ---------- Shoes ----------
  // The shoes are drawn into the pants files: the bottom two rows of each leg
  // (both layers) and the soles. keep=true keeps only those; false removes them.
  const isShoe = (x, y) =>
    (y >= 30 && y <= 31 && x < 16) || (y >= 16 && y <= 19 && x >= 8 && x < 12) ||          // right leg base
    (y >= 46 && y <= 47 && x < 16) || (y >= 32 && y <= 35 && x >= 8 && x < 12) ||          // right leg outer
    (y >= 62 && y <= 63 && x >= 16 && x < 32) || (y >= 48 && y <= 51 && x >= 24 && x < 28) || // left leg base
    (y >= 62 && y <= 63 && x < 16) || (y >= 48 && y <= 51 && x >= 8 && x < 12);             // left leg outer
  // Boots (CHELSEA®, WORKBOOT®, DUCK BOOT®): the boot is the base layer from its
  // top row down (and the sole); the outer layer over it is the bottom's hem
  // draped on top, so it stays with the pants.
  const BOOT_TOP = { chelsea: 7, workboot: 6, duck: 6 };
  const bootTop = (shoe) => BOOT_TOP[(shoe || '').split('-')[0]];
  const isBoot = (t) => (x, y) =>
    (y >= 20 + t && y <= 31 && x < 16) || (y >= 16 && y <= 19 && x >= 8 && x < 12) ||          // right leg base
    (y >= 52 + t && y <= 63 && x >= 16 && x < 32) || (y >= 48 && y <= 51 && x >= 24 && x < 28);  // left leg base
  function shoePart(src, keep) {
    const t = bootTop(shoeKey());
    const test = t ? isBoot(t) : isShoe;
    const data = new Uint8ClampedArray(src.data);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      if (test(x, y) !== keep) data[(y * 64 + x) * 4 + 3] = 0;
    }
    return { width: 64, height: 64, data };
  }
  const SHOE_SWATCH = Object.fromEntries(Object.entries(SHOE).map(([k, c]) => [k, c.swatch]));
  const shoeKey = () => { const s = Object.keys(state.pants.shoes || {}); return s.includes(state.shoe) ? state.shoe : s[0]; };
  const shoeName = () => { const c = SHOE[shoeKey()]; return c ? `${c.name} ${c.color}` : 'SHOES'; };
  async function shoeThumb(key = shoeKey()) {
    const d = await loadPants(state.pants, key);
    const tex = document.createElement('canvas'); tex.width = tex.height = 64;
    tex.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.data), 64, 64), 0, 0);
    const c = document.createElement('canvas'); c.width = 8; c.height = 7;
    const ctx = c.getContext('2d');
    const t = bootTop(key);
    if (t) {
      // the boots alone (base layer, from the boot's top row down), no hem over them
      const h = 12 - t;
      for (const [sx, sy, dx] of [[4, 20 + t, 0], [20, 52 + t, 4]]) ctx.drawImage(tex, sx, sy, 4, h, dx, 7 - h, 4, h);
      return c.toDataURL();
    }
    // fronts of both feet, base then outer: rows 10-11 of each leg
    for (const [sx, sy, dx] of [[4, 30, 0], [4, 46, 0], [20, 62, 4], [4, 62, 4]]) ctx.drawImage(tex, sx, sy, 4, 2, dx, 5, 4, 2);
    return c.toDataURL();
  }

  // ---------- Equipped ----------
  // Squares by the model: what's on right now (piece + colour). Hover shows an
  // ×; clicking takes that piece off. Picking a card puts it back on.
  let slotsId = 0;
  const swatchBg = (c) => (Array.isArray(c.swatch) ? `linear-gradient(90deg, ${c.swatch[0]} 50%, ${c.swatch[1]} 50%)` : c.swatch || '#ccc');
  async function drawSlots() {
    const box = $('equipped');
    if (!box) return;
    const id = ++slotsId;
    const o = state.outfit, p = state.pants;
    const topBody = bodiesOf(o).includes(state.body) ? state.body : bodiesOf(o)[0];
    const slots = [
      { label: 'TOP', item: state.noTop ? null : o,
        thumb: () => (o.locked ? null : shirtThumb(setFor(o)[topBody], topBody === 'slim')),
        off: () => { state.noTop = true; } },
      { label: 'BOTTOM', item: state.noBottom ? null : p,
        thumb: () => (p.locked ? null : pantsThumb(p)),
        off: () => { state.noBottom = true; } },
      { label: 'SHOES', item: state.noShoes || !state.pants.shoes ? null : { name: shoeName(), swatch: SHOE_SWATCH[shoeKey()] || '#888' },
        thumb: () => shoeThumb(),
        off: () => { state.noShoes = true; } },
    ];
    const thumbs = await Promise.all(slots.map((s) => (s.item ? s.thumb() : null)));
    if (id !== slotsId) return;
    box.replaceChildren(...slots.map((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'eq-slot';
      if (!s.item) {
        b.classList.add('eq-empty');
        b.disabled = true;
        b.innerHTML = `<span class="eq-none mono">NO ${s.label}</span>`;
        b.setAttribute('aria-label', `No ${s.label.toLowerCase()} on`);
        return b;
      }
      const name = fullName(s.item);
      b.title = `${name}. Click to take it off.`;
      b.setAttribute('aria-label', `${name}. Take it off`);
      b.innerHTML = (thumbs[i] ? `<img src="${thumbs[i]}" alt="">` : s.item.locked ? LOCKED_THUMB : '<span class="eq-locked"></span>') + '<span class="eq-dot"></span><span class="eq-x" aria-hidden="true">×</span>';
      if (!thumbs[i] && s.item.locked) paintLocked(b, s.item, s.label === 'BOTTOM');
      b.querySelector('.eq-dot').style.background = swatchBg(s.item);
      b.onclick = () => {
        s.off();
        state.fadeNext = true;
        updateSleeveButtons();
        drawOutfits();
        render();
      };
      return b;
    }));
  }

  // ---------- Drops that arrive after boot ----------
  function addDrop({ tops = [], pants = [], accessories = [] } = {}, { filter, label, owned = true, extra = false } = {}) {
    if (!filter || FILTERS[filter]) return;
    const T = catalogue(tops), P = catalogue(pants), A = catalogue(accessories);
    for (const k of [...T, ...P, ...A]) for (const c of k.colors) { c.locked = true; c.owned = owned && c.owned !== false; if (extra) c.extra = true; }
    // A kind that's already listed (e.g. a private colourway of a WANDERING® piece) joins it as
    // more colours, extra ones last, whichever arrives first. A drop's kind can name the piece it's
    // a colourway of with base (FRIDAY PROGRAMME®'s JEAN® is springsteen; SAMPLE SALE's one-of-ones).
    const join = (list, kinds) => kinds.filter((k) => {
      const have = list.find((o) => o.id === k.id || (k.base && (o.id === k.base || o.base === k.base)) || o.base === k.id);
      if (!have) return true;
      for (const c of k.colors) { c.kind = have; have.colors.push(c); }
      have.colors.sort((a, b) => !!a.extra - !!b.extra);
      if (have.current.extra) have.current = have.colors[0];
      return false;
    });
    ALL_PANTS.push(...P.flatMap((k) => k.colors));
    SHIRTS.push(...join(SHIRTS, T)); PANTS.push(...join(PANTS, P)); ACCS.push(...join(ACCS, A));
    const ids = new Set([...T, ...P, ...A].flatMap((k) => k.colors.map((c) => c.id)));
    FILTERS[filter] = (k) => k.colors.some((c) => ids.has(c.id));
    FILTERS[filter].has = (c) => ids.has(c.id);   // (shownOf and the colour row: this drop's colourways)
    FILTER_NAMES[filter] = label;
    sortLists();
    filtersChanged();
    if (A.length) drawAccessories();
    // A link that asks for this drop (e.g. /gud's WEAR IT IN MAKER® → ./?filter=gud).
    if (BOOT_FILTER === filter) { setFilter(filter); return; }
    if (BOOT_WEAR.some((id) => ids.has(id))) { putOn(BOOT_WEAR); return; }
    // A link (e.g. a saved fit's OPEN) that names one of these pieces: put it on now.
    const L = BOOT_LOOK;
    if (L && (ids.has(L.top) || ids.has(L.bottom) || ids.has(L.acc))) { quiet = true; return applyLook(L, false).then(() => { render(); drawOutfits(); }); }
    drawOutfits();
  }

  // ---------- Look links ----------
  // A look is a recipe: shirt + pants colour ids and the options in effect
  // (?u=<name>&top=<id>&bottom=<id>&shoe=&sleeve=&body=&tuck=out&boxer=tartan).
  // The address bar follows the look, so any outfit can be copied and shared.
  let booted = false;
  const allTops = () => SHIRTS.flatMap((k) => k.colors);
  // (A link may name a piece rather than a colour: its first colour.)
  const topById = (id) => allTops().find((c) => c.id === id) || allTops().find((c) => c.kind && c.kind.id === id);
  const pantsById = (id) => ALL_PANTS.find((p) => p.id === id) || ALL_PANTS.find((p) => p.kind && p.kind.id === id);
  function currentLook(withName = true) {
    const o = state.outfit, p = state.pants;
    const L = {};
    if (withName && state.fromName && state.userName) L.u = state.userName;
    if (!state.noTop) L.top = o.id;
    if (!state.noBottom) L.bottom = p.id;
    const shoes = Object.keys(p.shoes || {});
    if (!state.noShoes && shoes.length > 1) L.shoe = shoes.includes(state.shoe) ? state.shoe : shoes[0];
    if (state.noShoes) L.feet = 'bare';
    if (!state.noTop && sleevesOf(o).length > 1) L.sleeve = sleeveFor(o);
    if (!state.noTop && hoodDown(o)) L.hood = 'down';
    if (bodiesOf(o).length > 1) L.body = state.body;
    if (canTuck() && !state.tucked) L.tuck = 'out';
    if (!state.noBottom && p.boxers && state.boxer === 'tartan') L.boxer = 'tartan';
    if (state.acc) L.acc = state.acc.id;
    return L;
  }
  // FINE TUNING, so a saved fit looks the way it was touched up. Erased pixels are a
  // 64×64 bitmap (512 bytes) in base64; tone only when it isn't the skin's own.
  function fineTune() {
    const ft = { hair: state.hair, hw: state.headwear, ks: !!state.keepSkin };
    if (state.user) {
      const auto = SkinLib.sampleSkinTone(state.user);
      if (state.tone.some((v, i) => v !== auto[i])) ft.tone = [...state.tone];
    }
    if (state.erased.size) {
      const bits = new Uint8Array(512);
      for (const k of state.erased) { const [x, y] = k.split(',').map(Number); const i = y * 64 + x; bits[i >> 3] |= 1 << (i & 7); }
      ft.e = btoa(String.fromCharCode(...bits));
    }
    return ft;
  }
  const lookUrl = (L) => `${location.origin}${location.pathname}?${new URLSearchParams(L)}`;
  // ---------- Undo ----------
  // Each change of outfit (piece, colour, sleeve, tuck, one taken off…) can be stepped back, up to 40.
  // Looks put on by the page itself (saved settings, links, drops arriving) aren't steps.
  const past = []; let lastLook = null, quiet = false;
  function noteLook() {
    if (!booted) return;
    const now = JSON.stringify(currentLook(false));
    if (lastLook && now !== lastLook && !quiet) { past.push(lastLook); if (past.length > 40) past.shift(); }
    lastLook = now; quiet = false;
    document.dispatchEvent(new CustomEvent('good:undo', { detail: past.length }));
  }
  function undo() {
    const L = past.pop(); if (!L) return;
    quiet = true; state.fadeNext = true; applyLook(JSON.parse(L), false);
  }
  function syncUrl() {
    if (booted) history.replaceState(null, '', lookUrl(currentLook()));
    noteLook();
    savePrefsSoon();
  }
  // ---------- Saved settings ----------
  // What's on (or nothing: a blank canvas), Classic/Slim and MY SKIN come back on the next
  // visit: kept in this browser, and on the account when signed in (js/account.js).
  const PREFS_KEY = 'good:prefs';
  function prefs() {
    const look = currentLook(false);
    delete look.body;
    return { look, body: state.body, keepSkin: state.keepSkin };
  }
  let prefsT;
  function savePrefsSoon() {
    if (!booted) return;
    clearTimeout(prefsT);
    prefsT = setTimeout(() => {
      const p = prefs();
      try { localStorage.setItem(PREFS_KEY, JSON.stringify(p)); } catch { /* private mode */ }
      if (window.GoodAccount) window.GoodAccount.savePrefs(p);
    }, 900);
  }
  function localPrefs() { try { return JSON.parse(localStorage.getItem(PREFS_KEY) || 'null'); } catch { return null; } }
  // withLook = false when the address bar already names a look (a shared link wins).
  async function applyPrefs(P, withLook) {
    if (!P) return;
    quiet = booted;
    if (withLook && P.look) await applyLook(P.look, false);
    if (typeof P.keepSkin === 'boolean') { state.keepSkinChosen = true; setKeepSkin(P.keepSkin, false); }
    if (['classic', 'slim'].includes(P.body)) { state.bodyChosen = true; setBody(P.body); }
    else render();
    if (BOOT_WEAR.length) putOn(BOOT_WEAR);   // over the settings that just came back
  }
  function lookFromUrl() {
    const q = new URLSearchParams(location.search);
    if (!q.get('top') && !q.get('bottom')) return null;
    return Object.fromEntries(['u', 'top', 'bottom', 'shoe', 'feet', 'sleeve', 'hood', 'body', 'tuck', 'boxer', 'acc'].filter((k) => q.get(k)).map((k) => [k, q.get(k)]));
  }
  // The address bar's look as the page opened (before syncUrl rewrites it), for owner
  // pieces that only arrive after boot (addPrivate).
  const BOOT_LOOK = lookFromUrl();
  // WEAR IT (?wear=<id>[,<id>]): that piece goes on over what you already have on, whether it's here at
  // boot or arrives with a drop. Ids are MAKER®'s (a colour, or a piece: its first colour).
  const BOOT_WEAR = (new URLSearchParams(location.search).get('wear') || '').split(',').filter((id) => /^[a-z0-9-]{2,64}$/.test(id)).slice(0, 3);
  function putOn(ids) {
    let any = false;
    const accs = ACCS.flatMap((k) => k.colors);
    for (const id of ids) {
      const top = topById(id), bottom = !top && pantsById(id), acc = !top && !bottom && (accs.find((c) => c.id === id) || accs.find((c) => c.kind.id === id));
      if (top) { top.kind.current = top; state.outfit = top; state.noTop = false; }
      if (bottom) { bottom.kind.current = bottom; state.pants = bottom; state.pantsPicked = true; state.noBottom = false; }
      if (acc) { state.acc = acc; drawAccessories(); }
      any = any || !!(top || bottom || acc);
    }
    if (any) { quiet = true; updateSleeveButtons(); setBody(state.body); }
  }
  const BOOT_FILTER = new URLSearchParams(location.search).get('filter');   // ?filter=gud from /gud
  // Put a look on. withSkin: also load the player named in it (shared links);
  // otherwise keep your own skin.
  async function applyLook(L, withSkin) {
    const top = topById(L.top), bottom = pantsById(L.bottom);
    if (['short', 'long'].includes(L.sleeve)) state.sleeve = L.sleeve;
    state.hood = L.hood === 'down' ? 'down' : 'up';
    if (L.shoe in SHOE_SWATCH) state.shoe = L.shoe;
    state.boxer = L.boxer === 'tartan' ? 'tartan' : 'blue';
    state.tucked = L.tuck !== 'out';
    drawTuck();
    if (bottom) { bottom.kind.current = bottom; state.pants = bottom; state.pantsPicked = true; }
    state.noTop = !top;
    state.noBottom = !bottom;
    state.noShoes = L.feet === 'bare';
    state.acc = ACCS.flatMap((k) => k.colors).find((c) => c.id === L.acc) || null;
    drawAccessories();
    if (top) {
      if (top.kind.line !== 'both' && top.kind.line !== state.line) { state.line = top.kind.line; drawLine(); }
      top.kind.current = top;
      state.outfit = top;
    }
    updateSleeveButtons();
    if (withSkin && /^[A-Za-z0-9_]{3,16}$/.test(L.u || '')) {
      $('username').value = L.u;
      $('userForm').classList.add('loading');
      try {
        useSkin(await skinForName(L.u), L.u, false);
        state.fromName = true;
      } catch (err) {
        showError(err.message);
      } finally {
        $('userForm').classList.remove('loading');
      }
    }
    setBody(['classic', 'slim'].includes(L.body) ? L.body : state.body);
  }

  // SAMPLE SALE (MARKET® one-of-ones): the pieces this account owns, to wear and download, and
  // today's shelf to try on (owned: false from the server: try-on only).
  fetch('api/crate?house=mine', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then(async (cat) => {
    if (!cat || !((cat.tops || []).length || (cat.pants || []).length)) return;
    await bootDone; addDrop(cat, { filter: 'house', label: 'SAMPLE SALE' });
  }).catch(() => {});

  // Drops (GUD™, WANDERING®): released pieces come from the server (sealed until the drop; api/_drop.js).
  for (const [q, filter, label] of [['gud=1', 'gud', 'GUD™'], ['drop=wandering', 'wandering', 'WANDERING®'], ['drop=qg', 'qg', 'Q&G®'], ['drop=friday', 'friday', 'FRIDAY PROGRAMME®'], ['drop=farther', 'farther', 'FARTHER®'], ['drop=cozy', 'cozy', 'COZY']]) {
    fetch(`api/outfit?${q}`, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then(async (cat) => {
      if (!cat) return;
      await bootDone; addDrop(cat, { filter, label });
    }).catch(() => {});
  }

  // The ACCESSORY row: at the foot of the shirt column, across from the shoes.
  if (ACCS.length && !$('accSection')) {
    const sec = document.createElement('div'); sec.id = 'accSection';
    sec.innerHTML = '<div class="section-tag mono">ACCESSORY</div><div class="acc-list outfits"></div>';   // the same grid as the shirts and pants
    ($('tuckSection').closest('.fit-col') || $('pantsSection').parentNode).append(sec);
    drawAccessories();
  }

  // ---------- Boot with the demo head ----------
  updateSleeveButtons();
  setHeadwear('keep', false);
  updateEraseHint();
  updateEraserButtons();
  setBody('classic');
  const linked = lookFromUrl();
  // The skin you used last in this browser, else the demo (a shared link's player wins over both).
  const bootDone = ((linked && linked.u) ? Promise.resolve(false) : lastSkin())
    .then((had) => (had ? null : loadData(DEMO_SKIN).then((d) => useSkin(d, 'Chinny', true)))).catch(() => render())
    .then(() => (linked ? applyLook(linked, true) : null))
    .then(() => applyPrefs(localPrefs(), !linked))
    .then(() => { if (BOOT_WEAR.length) putOn(BOOT_WEAR); })
    .finally(() => { booted = true; if (linked) syncUrl(); else noteLook(); }); // a plain visit keeps a clean address until something changes
  window.GoodApp.linked = !!(linked && linked.u);
  window.GoodApp.linkedLook = !!linked;
  window.GoodApp.applyPrefs = (P) => applyPrefs(P, !linked);
})();
