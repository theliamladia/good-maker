// The catalogue is organised by kind (one card each) and colour (picked
// under the cards). Each colour has one 64x64 PNG per body type, per sleeve:
// bodies = short-sleeve set, long = long-sleeve set; either may be left out,
// and within a set a body may be left out. Options a colour doesn't have are
// hidden from the Body / Sleeve controls while it's selected.
// Leave body areas transparent where skin should show; the head area is ignored
// (except for kinds with hat: true, whose hat layer replaces the player's).
// classic = 4px (Steve) arms, slim = 3px (Alex) arms.
// swatch = the colour dot shown in the colour picker. Twin colourways (two
// colours, e.g. Pepsi, GOOD® BLUE/COTTON) use two colours: the dot is split 50/50.
// New colours: also add them to js/colors.js (the COLORS® page).
// Brand rules: GOOD is always written GOOD®, colourway names included;
// colour names (e.g. the washes) are trademarked ™, not registered ®;
// colourway names are written in ALL CAPS.
// season = which GOOD® season a kind came out in (1 if left out). The latest
// season's kinds get a NEW tag and are what the CURRENT SEASON filter keeps.
// locked: true = preview only (served scrambled by /api/outfit, no download).
// line = which side of the GOOD® / BABY® toggle a kind shows under: 'good' (the
// default), 'baby' or 'both'. Shirts only: every pants kind shows under both,
// and switching lines keeps the pants and shoe you picked.
// Shirts: the legs of these files are ignored and replaced by the chosen pants
// (window.PANTS below). pants (optional) = pants colour id picked by default
// with this shirt, until the user chooses pants themselves.
window.OUTFITS = [
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2): COTTON with the new G on the chest in MAPLE LEAF.
    id: 'shirt-ii',
    name: 'SHIRT® II',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    colors: [
      {
        id: 'shirt-cotton-maple-leaf',
        pants: 'cargo-maple-leaf-fatigue',
        color: 'COTTON/MAPLE LEAF',
        swatch: ['#ffffff', '#c2452b'],
        bodies: { classic: 'outfits/good-shirt-cotton-maple-leaf-classic.png', slim: 'outfits/good-shirt-cotton-maple-leaf-slim.png' },
        long: { classic: 'outfits/good-shirt-cotton-maple-leaf-long-classic.png', slim: 'outfits/good-shirt-cotton-maple-leaf-long-slim.png' },
      },
      {
        id: 'shirt-ii-im-sowwy',
        color: "I'M SOWWY",
        palette: ['ROSE QUARTZ', 'SERENITY'],
        swatch: ['#f7cac9', '#92a8d1'],
        locked: true, // preview only: sealed in api/_locked, served scrambled by /api/outfit
        bodies: { classic: 'api/outfit?id=shirt-ii-im-sowwy-classic', slim: 'api/outfit?id=shirt-ii-im-sowwy-slim' },
        long: { classic: 'api/outfit?id=shirt-ii-im-sowwy-long-classic', slim: 'api/outfit?id=shirt-ii-im-sowwy-long-slim' },
      },
      {
        // made to celebrate GUD™: MAKER® shows a small banner when it's on (js/app.js)
        id: 'shirt-ii-gud',
        color: "GUD™/GOLDENROD™",
        swatch: ['#3a012a', '#daa520'],
        collab: { name: 'GUD™', href: '/gud' },
        bodies: { classic: 'outfits/collab/shirt-ii-gud-classic.png', slim: 'outfits/collab/shirt-ii-gud-slim.png' },
        long: { classic: 'outfits/collab/shirt-ii-gud-long-classic.png', slim: 'outfits/collab/shirt-ii-gud-long-slim.png' },
      },
      {
        // made to celebrate WANDERING®: MAKER® shows a small banner when it's on (js/app.js)
        id: 'shirt-ii-wandering',
        color: "BISON™/SADDLE™",
        swatch: ['#4a3326', '#a8743f'],
        collab: { name: 'WANDERING®', href: '/wandering' },
        bodies: { classic: 'outfits/collab/shirt-ii-wandering-classic.png', slim: 'outfits/collab/shirt-ii-wandering-slim.png' },
        long: { classic: 'outfits/collab/shirt-ii-wandering-long-classic.png', slim: 'outfits/collab/shirt-ii-wandering-long-slim.png' },
      },
      {
        // made to celebrate Q&G®: MAKER® shows a small banner when it's on (js/app.js)
        id: 'shirt-ii-qg',
        color: "ONYX™/GOOD® BLUE",
        swatch: ['#17171a', '#0000ff'],
        collab: { name: 'Q&G®', href: '/q' },
        bodies: { classic: 'outfits/collab/shirt-ii-qg-classic.png', slim: 'outfits/collab/shirt-ii-qg-slim.png' },
        long: { classic: 'outfits/collab/shirt-ii-qg-long-classic.png', slim: 'outfits/collab/shirt-ii-qg-long-slim.png' },
      },
      {"id": "c4-shirt-ii-im-weewy-sowwy", "color": "IM WEEWY SOWWY", "swatch": ["#92a8d1", "#f7cac9"], "locked": true, "drop": "crate4", "palette": ["SERENITY", "ROSE QUARTZ"], "bodies": {"classic": "api/outfit?id=c4-shirt-ii-im-weewy-sowwy-classic", "slim": "api/outfit?id=c4-shirt-ii-im-weewy-sowwy-slim"}, "long": {"classic": "api/outfit?id=c4-shirt-ii-im-weewy-sowwy-long-classic", "slim": "api/outfit?id=c4-shirt-ii-im-weewy-sowwy-long-slim"}},
      {"id": "c4-shirt-ii-forest-ruby", "color": "FOREST™/RUBY™", "swatch": ["#2f4a33", "#9e1030"], "locked": true, "drop": "crate4", "bodies": {"classic": "api/outfit?id=c4-shirt-ii-forest-ruby-classic", "slim": "api/outfit?id=c4-shirt-ii-forest-ruby-slim"}, "long": {"classic": "api/outfit?id=c4-shirt-ii-forest-ruby-long-classic", "slim": "api/outfit?id=c4-shirt-ii-forest-ruby-long-slim"}},
      {"id": "c4-shirt-ii-ruby-albatross", "color": "RUBY™/ALBATROSS™", "swatch": ["#9e1030", "#e4e6e8"], "locked": true, "drop": "crate4", "bodies": {"classic": "api/outfit?id=c4-shirt-ii-ruby-albatross-classic", "slim": "api/outfit?id=c4-shirt-ii-ruby-albatross-slim"}, "long": {"classic": "api/outfit?id=c4-shirt-ii-ruby-albatross-long-classic", "slim": "api/outfit?id=c4-shirt-ii-ruby-albatross-long-slim"}},
    ],
  },
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). Zip at the neck, the new G under it, contrast cuffs and hem.
    id: 'half-zip',
    name: 'HALF-ZIP®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    line: 'good',
    colors: [
      {
        id: 'half-zip-cinnamon-toast-fern',
        pants: 'cargo-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        long: { classic: 'outfits/att/half-zip-cinnamon-toast-fern-long-classic.png', slim: 'outfits/att/half-zip-cinnamon-toast-fern-long-slim.png' },
      },
      {
        id: 'half-zip-wash-day-trench',
        pants: 'cargo-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        long: { classic: 'outfits/att/half-zip-wash-day-trench-long-classic.png', slim: 'outfits/att/half-zip-wash-day-trench-long-slim.png' },
      },
      {
        id: 'half-zip-maple-leaf-fatigue',
        pants: 'cargo-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        long: { classic: 'outfits/att/half-zip-maple-leaf-fatigue-long-classic.png', slim: 'outfits/att/half-zip-maple-leaf-fatigue-long-slim.png' },
      },
    ],
  },
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). Hooped rugby shirt, COTTON collar and cuffs, the new G in COTTON.
    id: 'rugby',
    name: 'RUGBY®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    line: 'good',
    colors: [
      {
        id: 'rugby-cinnamon-toast-fern',
        pants: 'pleat-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        long: { classic: 'outfits/att/rugby-cinnamon-toast-fern-long-classic.png', slim: 'outfits/att/rugby-cinnamon-toast-fern-long-slim.png' },
      },
      {
        id: 'rugby-wash-day-trench',
        pants: 'pleat-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        long: { classic: 'outfits/att/rugby-wash-day-trench-long-classic.png', slim: 'outfits/att/rugby-wash-day-trench-long-slim.png' },
      },
      {
        id: 'rugby-maple-leaf-fatigue',
        pants: 'pleat-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        long: { classic: 'outfits/att/rugby-maple-leaf-fatigue-long-classic.png', slim: 'outfits/att/rugby-maple-leaf-fatigue-long-slim.png' },
      },
      {
        // Shown as THE AJ; the colours it's made of are in palette (TUXEDO hoops, SIDEWALK hoops, OATMILK trim).
        id: 'rugby-the-aj',
        color: 'THE AJ',
        palette: ['TUXEDO', 'SIDEWALK', 'OATMILK'],
        swatch: ['#1b1b1f', '#56565a'],
        long: { classic: 'outfits/rugby-the-aj-long-classic.png', slim: 'outfits/rugby-the-aj-long-slim.png' },
      },
      {"id": "c4-rugby-electric-tangerine-good-blue", "color": "ELECTRIC TANGERINE™/GOOD® BLUE", "swatch": ["#ff7a1a", "#0000ff"], "locked": true, "drop": "crate4", "long": {"classic": "api/outfit?id=c4-rugby-electric-tangerine-good-blue-classic", "slim": "api/outfit?id=c4-rugby-electric-tangerine-good-blue-slim"}},
      {"id": "c4-rugby-leather-after-hours", "color": "LEATHER™/AFTER HOURS™", "swatch": ["#6b3f26", "#14141b"], "locked": true, "drop": "crate4", "long": {"classic": "api/outfit?id=c4-rugby-leather-after-hours-classic", "slim": "api/outfit?id=c4-rugby-leather-after-hours-slim"}},
    ],
  },
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). Cardigan over a tee in the other colour, the new G set off on the right front panel.
    id: 'grandpa',
    name: 'GRANDPA®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    line: 'good',
    colors: [
      {
        id: 'grandpa-cinnamon-toast-fern',
        pants: 'cord-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        long: { classic: 'outfits/att/grandpa-cinnamon-toast-fern-long-classic.png', slim: 'outfits/att/grandpa-cinnamon-toast-fern-long-slim.png' },
      },
      {
        id: 'grandpa-wash-day-trench',
        pants: 'cord-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        long: { classic: 'outfits/att/grandpa-wash-day-trench-long-classic.png', slim: 'outfits/att/grandpa-wash-day-trench-long-slim.png' },
      },
      {
        id: 'grandpa-maple-leaf-fatigue',
        pants: 'cord-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        long: { classic: 'outfits/att/grandpa-maple-leaf-fatigue-long-classic.png', slim: 'outfits/att/grandpa-maple-leaf-fatigue-long-slim.png' },
      },
      {"id": "c4-grandpa-ecru-twill-good-blue", "color": "ECRU TWILL™/GOOD® BLUE", "swatch": ["#ddd2b8", "#0000ff"], "locked": true, "drop": "crate4", "long": {"classic": "api/outfit?id=c4-grandpa-ecru-twill-good-blue-classic", "slim": "api/outfit?id=c4-grandpa-ecru-twill-good-blue-slim"}},
    ],
  },
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). A knit shrug over a cropped tank; the new G on the tank.
    id: 'shrug',
    name: 'SHRUG®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    line: 'baby',
    cropped: true, // ends above the waist: no Tuck control
    colors: [
      {
        id: 'shrug-cinnamon-toast-fern',
        pants: 'knit-midi-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        long: { classic: 'outfits/att/shrug-cinnamon-toast-fern-long-classic.png', slim: 'outfits/att/shrug-cinnamon-toast-fern-long-slim.png' },
      },
      {
        id: 'shrug-wash-day-trench',
        pants: 'knit-midi-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        long: { classic: 'outfits/att/shrug-wash-day-trench-long-classic.png', slim: 'outfits/att/shrug-wash-day-trench-long-slim.png' },
      },
      {
        id: 'shrug-maple-leaf-fatigue',
        pants: 'knit-midi-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        long: { classic: 'outfits/att/shrug-maple-leaf-fatigue-long-classic.png', slim: 'outfits/att/shrug-maple-leaf-fatigue-long-slim.png' },
      },
    ],
  },
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). Cropped varsity jacket, COTTON body, the new G on the chest.
    id: 'varsity',
    name: 'VARSITY®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    line: 'baby',
    cropped: true, // ends above the waist: no Tuck control
    colors: [
      {
        id: 'varsity-cinnamon-toast-fern',
        pants: 'kilt-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        long: { classic: 'outfits/att/varsity-cinnamon-toast-fern-long-classic.png', slim: 'outfits/att/varsity-cinnamon-toast-fern-long-slim.png' },
      },
      {
        id: 'varsity-wash-day-trench',
        pants: 'kilt-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        long: { classic: 'outfits/att/varsity-wash-day-trench-long-classic.png', slim: 'outfits/att/varsity-wash-day-trench-long-slim.png' },
      },
      {
        id: 'varsity-maple-leaf-fatigue',
        pants: 'kilt-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        long: { classic: 'outfits/att/varsity-maple-leaf-fatigue-long-classic.png', slim: 'outfits/att/varsity-maple-leaf-fatigue-long-slim.png' },
      },
    ],
  },
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). Cropped wrap top crossing over the front; the new G small on the left.
    id: 'wrap',
    name: 'WRAP®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    line: 'baby',
    cropped: true, // ends above the waist: no Tuck control
    colors: [
      {
        id: 'wrap-cinnamon-toast-fern',
        pants: 'maxi-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        long: { classic: 'outfits/att/wrap-cinnamon-toast-fern-long-classic.png', slim: 'outfits/att/wrap-cinnamon-toast-fern-long-slim.png' },
      },
      {
        id: 'wrap-wash-day-trench',
        pants: 'maxi-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        long: { classic: 'outfits/att/wrap-wash-day-trench-long-classic.png', slim: 'outfits/att/wrap-wash-day-trench-long-slim.png' },
      },
      {
        id: 'wrap-maple-leaf-fatigue',
        pants: 'maxi-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        long: { classic: 'outfits/att/wrap-maple-leaf-fatigue-long-classic.png', slim: 'outfits/att/wrap-maple-leaf-fatigue-long-slim.png' },
      },
    ],
  },
  {
    id: 'shirt',
    name: 'SHIRT® I',
    colors: [
      {
        id: 'shirt-denim',
        color: 'COTTON/DENIM',
        swatch: ['#ffffff', '#57b3ea'],
        bodies: { classic: 'outfits/good-jean-classic.png', slim: 'outfits/good-jean-slim.png' },
        long: { classic: 'outfits/good-jean-long-classic.png', slim: 'outfits/good-jean-long-slim.png' },
      },
      {
        id: 'shirt-blaue',
        color: 'COTTON/BLAUE',
        swatch: ['#ffffff', '#2468ff'],
        bodies: { classic: 'outfits/good-jean-cotton-blaue-classic.png', slim: 'outfits/good-jean-cotton-blaue-slim.png' },
        long: { classic: 'outfits/good-jean-cotton-blaue-long-classic.png', slim: 'outfits/good-jean-cotton-blaue-long-slim.png' },
      },
      {
        id: 'shirt-im-sowwy',
        color: "I'M SOWWY",
        palette: ['ROSE QUARTZ', 'SERENITY'],
        swatch: ['#f7cac9', '#92a8d1'],
        locked: true, // preview only: sealed in api/_locked, served scrambled by /api/outfit
        bodies: { classic: 'api/outfit?id=shirt-im-sowwy-classic', slim: 'api/outfit?id=shirt-im-sowwy-slim' },
        long: { classic: 'api/outfit?id=shirt-im-sowwy-long-classic', slim: 'api/outfit?id=shirt-im-sowwy-long-slim' },
      },
    ],
  },
  {
    // The tee pulled up over the head: the hat layer is the shirt (neck hole
    // round the face), the body is cropped at the chest. hat: true = this
    // outfit's hat layer replaces the player's.
    id: 'croppie',
    name: 'CROPPIE® I',
    hat: true,
    colors: [
      {
        id: 'croppie-dust-pink',
        color: 'DUST PINK/TOMATO VINE',
        swatch: ['#c98aa0', '#3f7a55'],
        bodies: { classic: 'outfits/croppie-dust-pink-classic.png', slim: 'outfits/croppie-dust-pink-slim.png' },
      },
      {
        id: 'croppie-good-blue',
        color: 'GOOD® BLUE/COTTON',
        swatch: ['#0000ff', '#ffffff'],
        bodies: { classic: 'outfits/croppie-good-blue-classic.png', slim: 'outfits/croppie-good-blue-slim.png' },
      },
    ],
  },
  {
    // GOOD® CRATE Nº004 · IM WEEWY SOWWY (/xmas): the new G (SHIRT® II's). Preview-only until pulled
    // (the I'M SOWWY pair comes with the SOWWY set: both I'M SOWWY shirts' worth, see api/_account.js).
    id: 'croppie-ii',
    name: 'CROPPIE® II',
    hat: true,
    drop: 'crate4',
    locked: true,
    colors: [
      {"id": "c4-croppie-ii-forest-ruby", "color": "FOREST™/RUBY™", "swatch": ["#2f4a33", "#9e1030"], "locked": true, "drop": "crate4", "bodies": {"classic": "api/outfit?id=c4-croppie-ii-forest-ruby-classic", "slim": "api/outfit?id=c4-croppie-ii-forest-ruby-slim"}},
      {"id": "c4-croppie-ii-ruby-albatross", "color": "RUBY™/ALBATROSS™", "swatch": ["#9e1030", "#e4e6e8"], "locked": true, "drop": "crate4", "bodies": {"classic": "api/outfit?id=c4-croppie-ii-ruby-albatross-classic", "slim": "api/outfit?id=c4-croppie-ii-ruby-albatross-slim"}},
    ],
  },
  {
    // A CROPPIE® worn over a long-sleeve tee: the CROPPIE® (hat layer + outer
    // chest) over the tee (base layer torso and full sleeves). Two logos.
    id: 'doubbie',
    name: 'DOUBBIE® I',
    hat: true,
    colors: [
      {
        id: 'doubbie-good-blue',
        color: 'GOOD® BLUE/COTTON',
        swatch: ['#0000ff', '#ffffff'],
        long: { classic: 'outfits/doubbie-good-blue-classic.png', slim: 'outfits/doubbie-good-blue-slim.png' },
      },
      {
        id: 'doubbie-dust-pink',
        color: 'DUST PINK/TOMATO VINE',
        swatch: ['#c98aa0', '#3f7a55'],
        long: { classic: 'outfits/doubbie-dust-pink-classic.png', slim: 'outfits/doubbie-dust-pink-slim.png' },
      },
      {
        id: 'doubbie-double-blue',
        color: 'GOOD® BLUE/GOOD® BLUE',
        swatch: ['#0000ff', '#0000ff'],
        long: { classic: 'outfits/doubbie-double-blue-classic.png', slim: 'outfits/doubbie-double-blue-slim.png' },
      },
      {
        // AMONG THE TREES®: the SHIRT® II COTTON/MAPLE LEAF CROPPIE® over a MAUVE tee with a TOMATO VINE G.
        id: 'doubbie-cotton-mauve',
        color: 'COTTON/MAUVE',
        swatch: ['#ffffff', '#b48a9f'],
        long: { classic: 'outfits/doubbie-cotton-mauve-classic.png', slim: 'outfits/doubbie-cotton-mauve-slim.png' },
      },
      {"id": "c4-doubbie-merlot-rose-quartz", "color": "MERLOT™/ROSE QUARTZ™", "swatch": ["#6e1f2e", "#f7cac9"], "locked": true, "drop": "crate4", "long": {"classic": "api/outfit?id=c4-doubbie-merlot-rose-quartz-classic", "slim": "api/outfit?id=c4-doubbie-merlot-rose-quartz-slim"}},
    ],
  },
  {
    // GOOD® CRATE Nº004 · IM WEEWY SOWWY (/xmas): the new G (SHIRT® II's). Preview-only until pulled
    // (the I'M SOWWY pair comes with the SOWWY set: both I'M SOWWY shirts' worth, see api/_account.js).
    id: 'doubbie-ii',
    name: 'DOUBBIE® II',
    hat: true,
    drop: 'crate4',
    locked: true,
    colors: [
      {"id": "c4-doubbie-ii-forest-ruby", "color": "FOREST™/RUBY™", "swatch": ["#2f4a33", "#9e1030"], "locked": true, "drop": "crate4", "long": {"classic": "api/outfit?id=c4-doubbie-ii-forest-ruby-classic", "slim": "api/outfit?id=c4-doubbie-ii-forest-ruby-slim"}},
      {"id": "c4-doubbie-ii-ruby-albatross", "color": "RUBY™/ALBATROSS™", "swatch": ["#9e1030", "#e4e6e8"], "locked": true, "drop": "crate4", "long": {"classic": "api/outfit?id=c4-doubbie-ii-ruby-albatross-classic", "slim": "api/outfit?id=c4-doubbie-ii-ruby-albatross-slim"}},
      {"id": "c4-doubbie-ii-sowwy-weewy", "color": "I'M SOWWY™/IM WEEWY SOWWY™", "swatch": ["#f7cac9", "#92a8d1"], "locked": true, "drop": "crate4", "palette": ["ROSE QUARTZ", "SERENITY"], "long": {"classic": "api/outfit?id=c4-doubbie-ii-sowwy-weewy-classic", "slim": "api/outfit?id=c4-doubbie-ii-sowwy-weewy-slim"}},
      {"id": "c4-doubbie-ii-weewy-sowwy", "color": "IM WEEWY SOWWY™/I'M SOWWY™", "swatch": ["#92a8d1", "#f7cac9"], "locked": true, "drop": "crate4", "palette": ["SERENITY", "ROSE QUARTZ"], "long": {"classic": "api/outfit?id=c4-doubbie-ii-weewy-sowwy-classic", "slim": "api/outfit?id=c4-doubbie-ii-weewy-sowwy-slim"}},
    ],
  },
  {
    id: 'smiley',
    name: 'SMILEY®',
    colors: [
      {
        id: 'smiley-pumpkin-neon',
        color: 'PUMPKIN/NEON',
        swatch: ['#fda327', '#b5ff61'],
        long: {
          classic: 'outfits/smiley-hoodie-pumpkin-neon-long-classic.png',
          slim: 'outfits/smiley-hoodie-pumpkin-neon-long-slim.png',
        },
      },
      {
        id: 'smiley-good-blue',
        color: 'GOOD® BLUE/COTTON',
        swatch: ['#0000ff', '#ffffff'],
        long: { classic: 'outfits/smiley-good-blue-long-classic.png', slim: 'outfits/smiley-good-blue-long-slim.png' },
      },
      {
        id: 'smiley-safety-good-blue',
        color: 'SAFETY/GOOD® BLUE',
        swatch: ['#ff5a1f', '#0000ff'],
        long: {
          classic: 'outfits/smiley-safety-good-blue-long-classic.png',
          slim: 'outfits/smiley-safety-good-blue-long-slim.png',
        },
      },
    ],
  },
  {
    id: 'goodie',
    name: 'GOODIE®',
    // The base layer only colours the G cut out of the hoodie (SkinLib.baseUnderHoles).
    baseUnderHoles: true,
    colors: [
      {
        id: 'goodie-pepsi',
        color: 'PEPSI',
        swatch: ['#3730fe', '#ff141d'],
        long: { classic: 'outfits/goodie-pepsi-long-classic.png', slim: 'outfits/goodie-pepsi-long-slim.png' },
      },
      {
        id: 'goodie-good-blue',
        color: 'GOOD® BLUE/COTTON',
        swatch: ['#0000ff', '#ffffff'],
        long: { classic: 'outfits/goodie-good-blue-long-classic.png', slim: 'outfits/goodie-good-blue-long-slim.png' },
      },
      {
        id: 'goodie-oxblood-goldenrod',
        color: 'OXBLOOD/GOLDENROD',
        swatch: ['#713a40', '#e3a828'],
        long: {
          classic: 'outfits/goodie-oxblood-goldenrod-long-classic.png',
          slim: 'outfits/goodie-oxblood-goldenrod-long-slim.png',
        },
      },
      {
        id: 'goodie-sky-cotton',
        color: 'SKY/COTTON',
        swatch: ['#8fd0ff', '#ffffff'],
        long: { classic: 'outfits/goodie-sky-cotton-long-classic.png', slim: 'outfits/goodie-sky-cotton-long-slim.png' },
      },
      {
        // Preview only: served scrambled by /api/outfit from environment variables.
        id: 'goodie-black-chrome',
        color: 'AFTER HOURS/CHROME',
        swatch: ['#14141b', '#c9ced6'],
        locked: true,
        long: {
          classic: 'api/outfit?id=goodie-black-chrome-classic',
          slim: 'api/outfit?id=goodie-black-chrome-slim',
        },
      },
      {
        // Archived: preview only. PNGs aren't in this repo; /api/outfit serves
        // them scrambled from Vercel environment variables.
        id: 'goodie-im-sowwy',
        color: "I'M SOWWY",
        swatch: ['#f7cac9', '#92a8d1'],
        locked: true,
        long: {
          classic: 'api/outfit?id=goodie-im-sowwy-classic',
          slim: 'api/outfit?id=goodie-im-sowwy-slim',
        },
      },
      {"id": "c4-goodie-im-weewy-sowwy", "color": "IM WEEWY SOWWY", "swatch": ["#92a8d1", "#f7cac9"], "locked": true, "drop": "crate4", "palette": ["SERENITY", "ROSE QUARTZ"], "long": {"classic": "api/outfit?id=c4-goodie-im-weewy-sowwy-classic", "slim": "api/outfit?id=c4-goodie-im-weewy-sowwy-slim"}},
      {"id": "c4-goodie-forest-ruby", "color": "FOREST™/RUBY™", "swatch": ["#2f4a33", "#9e1030"], "locked": true, "drop": "crate4", "long": {"classic": "api/outfit?id=c4-goodie-forest-ruby-classic", "slim": "api/outfit?id=c4-goodie-forest-ruby-slim"}},
      {"id": "c4-goodie-ruby-albatross", "color": "RUBY™/ALBATROSS™", "swatch": ["#9e1030", "#e4e6e8"], "locked": true, "drop": "crate4", "long": {"classic": "api/outfit?id=c4-goodie-ruby-albatross-classic", "slim": "api/outfit?id=c4-goodie-ruby-albatross-slim"}},
    ],
  },
  {
    // All-over knit of the GOODIE® G: whole Gs only, zig-zagged on the body and
    // spiralling round the sleeves so none touch.
    id: 'gknit',
    name: 'G-KNIT®',
    colors: [
      {
        id: 'gknit-vanilla-bean-good-blue',
        color: 'VANILLA BEAN/GOOD® BLUE',
        swatch: ['#ece4d2', '#0000ff'],
        long: { classic: 'outfits/gknit-vanilla-bean-good-blue-long-classic.png', slim: 'outfits/gknit-vanilla-bean-good-blue-long-slim.png' },
      },
      {
        id: 'gknit-good-blue-cotton',
        color: 'GOOD® BLUE/COTTON',
        swatch: ['#0000ff', '#ffffff'],
        long: { classic: 'outfits/gknit-good-blue-cotton-long-classic.png', slim: 'outfits/gknit-good-blue-cotton-long-slim.png' },
      },
      {
        id: 'gknit-oxblood-goldenrod',
        color: 'OXBLOOD/GOLDENROD',
        swatch: ['#713a40', '#e3a828'],
        long: { classic: 'outfits/gknit-oxblood-goldenrod-long-classic.png', slim: 'outfits/gknit-oxblood-goldenrod-long-slim.png' },
      },
      {
        id: 'gknit-dust-pink-tomato-vine',
        color: 'DUST PINK/TOMATO VINE',
        swatch: ['#c98aa0', '#3f7a55'],
        long: { classic: 'outfits/gknit-dust-pink-tomato-vine-long-classic.png', slim: 'outfits/gknit-dust-pink-tomato-vine-long-slim.png' },
      },
    ],
  },
  {
    id: 'collar',
    name: 'COLLAR®',
    colors: [
      {
        id: 'collar-good-blue',
        color: 'GOOD® BLUE/COTTON',
        swatch: ['#0000ff', '#ffffff'],
        long: { classic: 'outfits/collar-good-blue-long-classic.png', slim: 'outfits/collar-good-blue-long-slim.png' },
      },
      {
        id: 'collar-cotton-denim',
        color: 'COTTON/DENIM',
        swatch: ['#ffffff', '#57b3ea'],
        long: { classic: 'outfits/collar-cotton-denim-long-classic.png', slim: 'outfits/collar-cotton-denim-long-slim.png' },
      },
      {
        id: 'collar-vanilla-bean-patent',
        color: 'VANILLA BEAN/PATENT',
        swatch: ['#ece4d2', '#283b62'],
        long: { classic: 'outfits/collar-vanilla-bean-patent-long-classic.png', slim: 'outfits/collar-vanilla-bean-patent-long-slim.png' },
      },
      {
        id: 'collar-sage-ecru-twill',
        color: 'SAGE/ECRU TWILL',
        swatch: ['#a7b59a', '#ddd2b8'],
        long: { classic: 'outfits/collar-sage-ecru-twill-long-classic.png', slim: 'outfits/collar-sage-ecru-twill-long-slim.png' },
      },
    ],
  },
  {
    // Workwear jacket over a COTTON tee: open collar, patch pockets, G stitched on the chest and back in the button colour.
    id: 'chore',
    name: 'CHORE COAT®',
    colors: [
      {
        id: 'chore-duck-canvas',
        color: 'DUCK CANVAS/COCOA',
        swatch: ['#b98f55', '#5a3a2a'],
        long: { classic: 'outfits/chore-duck-canvas-long-classic.png', slim: 'outfits/chore-duck-canvas-long-slim.png' },
      },
      {
        id: 'chore-black-rinse',
        color: 'INKWELL/GOLDENROD',
        swatch: ['#26272d', '#e3a828'],
        long: { classic: 'outfits/chore-black-rinse-long-classic.png', slim: 'outfits/chore-black-rinse-long-slim.png' },
      },
      {
        id: 'chore-ecru-twill',
        color: 'ECRU TWILL/COCOA',
        swatch: ['#ddd2b8', '#5a3a2a'],
        long: { classic: 'outfits/chore-ecru-twill-long-classic.png', slim: 'outfits/chore-ecru-twill-long-slim.png' },
      },
      {
        id: 'chore-fern',
        color: 'FERN/GOLDENROD',
        swatch: ['#4f6b45', '#e3a828'],
        long: { classic: 'outfits/chore-fern-long-classic.png', slim: 'outfits/chore-fern-long-slim.png' },
      },
    ],
  },
  {
    // Neon rain slicker, smooth and glossy, hood up (hat: true), G on the right sleeve and the back.
    id: 'slicker',
    name: 'SLICKER®',
    hat: true,
    colors: [
      {
        id: 'slicker-volt',
        color: 'VOLT/AFTER HOURS',
        swatch: ['#c8ff2e', '#14141b'],
        long: { classic: 'outfits/slicker-volt-long-classic.png', slim: 'outfits/slicker-volt-long-slim.png' },
      },
      {
        id: 'slicker-hot-flamingo',
        color: 'HOT FLAMINGO/AFTER HOURS',
        swatch: ['#ff4fb3', '#14141b'],
        long: { classic: 'outfits/slicker-hot-flamingo-long-classic.png', slim: 'outfits/slicker-hot-flamingo-long-slim.png' },
      },
      {
        id: 'slicker-electric-tangerine',
        color: 'ELECTRIC TANGERINE/AFTER HOURS',
        swatch: ['#ff7a1a', '#14141b'],
        long: { classic: 'outfits/slicker-electric-tangerine-long-classic.png', slim: 'outfits/slicker-electric-tangerine-long-slim.png' },
      },
      {
        id: 'slicker-ultraviolet',
        color: 'ULTRAVIOLET/COTTON',
        swatch: ['#8a3dff', '#ffffff'],
        long: { classic: 'outfits/slicker-ultraviolet-long-classic.png', slim: 'outfits/slicker-ultraviolet-long-slim.png' },
      },
    ],
  },
  {
    // Zip pile fleece: contrast zip, collar, chest pocket, hem and cuffs; G on the right sleeve.
    id: 'fleece',
    name: 'FLEECE®',
    colors: [
      {
        id: 'fleece-oatmilk-cocoa',
        color: 'OATMILK/COCOA',
        swatch: ['#e7dcc8', '#5a3a2a'],
        long: { classic: 'outfits/fleece-oatmilk-cocoa-long-classic.png', slim: 'outfits/fleece-oatmilk-cocoa-long-slim.png' },
      },
      {
        id: 'fleece-pebble-terracotta',
        color: 'PEBBLE/TERRACOTTA',
        swatch: ['#a9a59c', '#c7623f'],
        long: { classic: 'outfits/fleece-pebble-terracotta-long-classic.png', slim: 'outfits/fleece-pebble-terracotta-long-slim.png' },
      },
      {
        id: 'fleece-sage-forest',
        color: 'SAGE/FOREST',
        swatch: ['#a7b59a', '#2f4a33'],
        long: { classic: 'outfits/fleece-sage-forest-long-classic.png', slim: 'outfits/fleece-sage-forest-long-slim.png' },
      },
      {
        id: 'fleece-berry-peony',
        color: 'BERRY/PEONY',
        swatch: ['#8a2a4b', '#f2a7c0'],
        long: { classic: 'outfits/fleece-berry-peony-long-classic.png', slim: 'outfits/fleece-berry-peony-long-slim.png' },
      },
      {
        // Shown as THE EILEEN; made of OLIVE sherpa with TERRACOTTA zips (front and chest pocket).
        id: 'fleece-the-eileen',
        color: 'THE EILEEN',
        palette: ['OLIVE', 'TERRACOTTA'],
        swatch: ['#66603a', '#c7623f'],
        long: { classic: 'outfits/fleece-the-eileen-long-classic.png', slim: 'outfits/fleece-the-eileen-long-slim.png' },
      },
      {"id": "c4-fleece-marshmallow-cocoa", "color": "MARSHMALLOW™/COCOA™", "swatch": ["#f7f2ea", "#5a3a2a"], "locked": true, "drop": "crate4", "long": {"classic": "api/outfit?id=c4-fleece-marshmallow-cocoa-classic", "slim": "api/outfit?id=c4-fleece-marshmallow-cocoa-slim"}},
    ],
  },
  {
    // The CROPPIE® for BABY®: the tee pulled over the head and cropped at the chest, in BABY® pastels.
    id: 'croppie-baby',
    name: 'BABY CROPPIE®',
    line: 'baby',
    hat: true,
    cropped: true, // ends above the waist: no Tuck control
    colors: [
      {
        id: 'croppie-baby-strawberry-milk-tomato-vine',
        color: 'STRAWBERRY MILK/TOMATO VINE',
        swatch: ['#f6c6d4', '#3f7a55'],
        bodies: { classic: 'outfits/croppie-baby-strawberry-milk-tomato-vine-classic.png', slim: 'outfits/croppie-baby-strawberry-milk-tomato-vine-slim.png' },
      },
      {
        id: 'croppie-baby-creamsicle-good-blue',
        color: 'CREAMSICLE/GOOD® BLUE',
        swatch: ['#fcc9a2', '#0000ff'],
        bodies: { classic: 'outfits/croppie-baby-creamsicle-good-blue-classic.png', slim: 'outfits/croppie-baby-creamsicle-good-blue-slim.png' },
      },
      {
        id: 'croppie-baby-lilac-haze-cotton',
        color: 'LILAC HAZE/COTTON',
        swatch: ['#b9a3d9', '#ffffff'],
        bodies: { classic: 'outfits/croppie-baby-lilac-haze-cotton-classic.png', slim: 'outfits/croppie-baby-lilac-haze-cotton-slim.png' },
      },
      {
        id: 'croppie-baby-glacier-good-blue',
        color: 'GLACIER/GOOD® BLUE',
        swatch: ['#bcd9e6', '#0000ff'],
        bodies: { classic: 'outfits/croppie-baby-glacier-good-blue-classic.png', slim: 'outfits/croppie-baby-glacier-good-blue-slim.png' },
      },
    ],
  },
  {
    // A CROPPIE® over a cropped long-sleeve BABY TEE®: two Gs, midriff showing. Colourway = CROPPIE®/tee; each G is in the other colour.
    id: 'doubbie-baby',
    name: 'BABY DOUBBIE®',
    line: 'baby',
    hat: true,
    cropped: true, // ends above the waist: no Tuck control
    colors: [
      {
        id: 'doubbie-baby-strawberry-milk-marshmallow',
        color: 'STRAWBERRY MILK/MARSHMALLOW',
        swatch: ['#f6c6d4', '#f7f2ea'],
        long: { classic: 'outfits/doubbie-baby-strawberry-milk-marshmallow-classic.png', slim: 'outfits/doubbie-baby-strawberry-milk-marshmallow-slim.png' },
      },
      {
        id: 'doubbie-baby-sky-strawberry-milk',
        color: 'SKY/STRAWBERRY MILK',
        swatch: ['#8fd0ff', '#f6c6d4'],
        long: { classic: 'outfits/doubbie-baby-sky-strawberry-milk-classic.png', slim: 'outfits/doubbie-baby-sky-strawberry-milk-slim.png' },
      },
      {
        id: 'doubbie-baby-lilac-haze-glacier',
        color: 'LILAC HAZE/GLACIER',
        swatch: ['#b9a3d9', '#bcd9e6'],
        long: { classic: 'outfits/doubbie-baby-lilac-haze-glacier-classic.png', slim: 'outfits/doubbie-baby-lilac-haze-glacier-slim.png' },
      },
    ],
  },
  {
    // Quilted puffer cut at the ribs over a COTTON tee; GOOD® BLUE G on the chest.
    id: 'puffer-cropped',
    name: 'CROPPED PUFFER®',
    line: 'baby',
    colors: [
      {
        id: 'puffer-cropped-matcha',
        color: 'MATCHA/GOOD® BLUE',
        swatch: ['#9bb77a', '#0000ff'],
        long: { classic: 'outfits/puffer-cropped-matcha-long-classic.png', slim: 'outfits/puffer-cropped-matcha-long-slim.png' },
      },
      {
        id: 'puffer-cropped-lilac-haze',
        color: 'LILAC HAZE/GOOD® BLUE',
        swatch: ['#b9a3d9', '#0000ff'],
        long: { classic: 'outfits/puffer-cropped-lilac-haze-long-classic.png', slim: 'outfits/puffer-cropped-lilac-haze-long-slim.png' },
      },
      {
        id: 'puffer-cropped-butterscotch',
        color: 'BUTTERSCOTCH/GOOD® BLUE',
        swatch: ['#e0a24a', '#0000ff'],
        long: { classic: 'outfits/puffer-cropped-butterscotch-long-classic.png', slim: 'outfits/puffer-cropped-butterscotch-long-slim.png' },
      },
      {
        id: 'puffer-cropped-glacier',
        color: 'GLACIER/GOOD® BLUE',
        swatch: ['#bcd9e6', '#0000ff'],
        long: { classic: 'outfits/puffer-cropped-glacier-long-classic.png', slim: 'outfits/puffer-cropped-glacier-long-slim.png' },
      },
    ],
  },
  {
    // Cropped cardigan, pearl buttons, a G knitted into the outside of the left sleeve.
    id: 'cardie',
    line: 'baby',
    name: 'CARDIE®',
    cropped: true, // ends above the waist: no Tuck control
    colors: [
      {
        id: 'cardie-strawberry-milk',
        color: 'STRAWBERRY MILK/TOMATO VINE',
        swatch: ['#f6c6d4', '#3f7a55'],
        long: { classic: 'outfits/cardie-strawberry-milk-long-classic.png', slim: 'outfits/cardie-strawberry-milk-long-slim.png' },
        pants: 'watermelons-tomato-vine',
      },
      {
        id: 'cardie-creamsicle',
        color: 'CREAMSICLE/TOMATO VINE',
        swatch: ['#fcc9a2', '#3f7a55'],
        long: { classic: 'outfits/cardie-creamsicle-long-classic.png', slim: 'outfits/cardie-creamsicle-long-slim.png' },
        pants: 'watermelons-tomato-vine',
      },
      {
        id: 'cardie-marshmallow',
        color: 'MARSHMALLOW/TOMATO VINE',
        swatch: ['#f7f2ea', '#3f7a55'],
        long: { classic: 'outfits/cardie-marshmallow-long-classic.png', slim: 'outfits/cardie-marshmallow-long-slim.png' },
        pants: 'watermelons-tomato-vine',
      },
      {
        id: 'cardie-tweetie',
        color: 'TWEETIE/TOMATO VINE',
        swatch: ['#ffd92e', '#3f7a55'],
        long: { classic: 'outfits/cardie-tweetie-long-classic.png', slim: 'outfits/cardie-tweetie-long-slim.png' },
        pants: 'watermelons-tomato-vine',
      },
      {
        id: 'cardie-sky',
        color: 'SKY/TOMATO VINE',
        swatch: ['#8fd0ff', '#3f7a55'],
        long: { classic: 'outfits/cardie-sky-long-classic.png', slim: 'outfits/cardie-sky-long-slim.png' },
        pants: 'watermelons-tomato-vine',
      },
    ],
  },
  {
    // Fitted tee cropped above the waist; the midriff shows.
    id: 'baby-tee',
    line: 'baby',
    name: 'BABY TEE®',
    cropped: true, // ends above the waist: no Tuck control
    colors: [
      {
        id: 'baby-tee-good-blue-cotton',
        color: 'GOOD® BLUE/COTTON',
        swatch: ['#0000ff', '#ffffff'],
        bodies: { classic: 'outfits/baby-tee-good-blue-cotton-classic.png', slim: 'outfits/baby-tee-good-blue-cotton-slim.png' },
        long: { classic: 'outfits/baby-tee-good-blue-cotton-long-classic.png', slim: 'outfits/baby-tee-good-blue-cotton-long-slim.png' },
      },
      {
        id: 'baby-tee-cotton-good-blue',
        color: 'COTTON/GOOD® BLUE',
        swatch: ['#ffffff', '#0000ff'],
        bodies: { classic: 'outfits/baby-tee-cotton-good-blue-classic.png', slim: 'outfits/baby-tee-cotton-good-blue-slim.png' },
        long: { classic: 'outfits/baby-tee-cotton-good-blue-long-classic.png', slim: 'outfits/baby-tee-cotton-good-blue-long-slim.png' },
      },
      {
        id: 'baby-tee-sky-cotton',
        color: 'SKY/COTTON',
        swatch: ['#8fd0ff', '#ffffff'],
        bodies: { classic: 'outfits/baby-tee-sky-cotton-classic.png', slim: 'outfits/baby-tee-sky-cotton-slim.png' },
        long: { classic: 'outfits/baby-tee-sky-cotton-long-classic.png', slim: 'outfits/baby-tee-sky-cotton-long-slim.png' },
      },
      {
        id: 'baby-tee-dust-pink-tomato-vine',
        color: 'DUST PINK/TOMATO VINE',
        swatch: ['#c98aa0', '#3f7a55'],
        bodies: { classic: 'outfits/baby-tee-dust-pink-tomato-vine-classic.png', slim: 'outfits/baby-tee-dust-pink-tomato-vine-slim.png' },
        long: { classic: 'outfits/baby-tee-dust-pink-tomato-vine-long-classic.png', slim: 'outfits/baby-tee-dust-pink-tomato-vine-long-slim.png' },
      },
    ],
  },
  {
    // Tied at the neck, open back, cropped.
    id: 'halter',
    line: 'baby',
    name: 'HALTER®',
    cropped: true, // ends above the waist: no Tuck control
    colors: [
      {
        id: 'halter-sky-cotton',
        color: 'SKY/COTTON',
        swatch: ['#8fd0ff', '#ffffff'],
        bodies: { classic: 'outfits/halter-sky-cotton-classic.png', slim: 'outfits/halter-sky-cotton-slim.png' },
      },
      {
        id: 'halter-good-blue-cotton',
        color: 'GOOD® BLUE/COTTON',
        swatch: ['#0000ff', '#ffffff'],
        bodies: { classic: 'outfits/halter-good-blue-cotton-classic.png', slim: 'outfits/halter-good-blue-cotton-slim.png' },
      },
      {
        id: 'halter-neon-good-blue',
        color: 'NEON/GOOD® BLUE',
        swatch: ['#b5ff61', '#0000ff'],
        bodies: { classic: 'outfits/halter-neon-good-blue-classic.png', slim: 'outfits/halter-neon-good-blue-slim.png' },
      },
      {
        id: 'halter-black-chrome',
        color: 'AFTER HOURS/CHROME',
        swatch: ['#14141b', '#c9ced6'],
        bodies: { classic: 'outfits/halter-black-chrome-classic.png', slim: 'outfits/halter-black-chrome-slim.png' },
      },
    ],
  },
  {
    // Strapless, boned, laced up the front in the second colour.
    id: 'corset',
    line: 'baby',
    name: 'CORSET®',
    cropped: true, // ends above the waist: no Tuck control
    colors: [
      {
        id: 'corset-good-blue-cotton',
        color: 'GOOD® BLUE/COTTON',
        swatch: ['#0000ff', '#ffffff'],
        bodies: { classic: 'outfits/corset-good-blue-cotton-classic.png', slim: 'outfits/corset-good-blue-cotton-slim.png' },
      },
      {
        id: 'corset-black-chrome',
        color: 'AFTER HOURS/CHROME',
        swatch: ['#14141b', '#c9ced6'],
        bodies: { classic: 'outfits/corset-black-chrome-classic.png', slim: 'outfits/corset-black-chrome-slim.png' },
      },
      {
        id: 'corset-oxblood-goldenrod',
        color: 'OXBLOOD/GOLDENROD',
        swatch: ['#713a40', '#e3a828'],
        bodies: { classic: 'outfits/corset-oxblood-goldenrod-classic.png', slim: 'outfits/corset-oxblood-goldenrod-slim.png' },
      },
    ],
  },
  // RUNWAY®: the pieces from the RUNWAY® looks, each on its own. Preview only:
  // sealed in api/_locked and served scrambled by /api/outfit.
  {
    id: 'shirt-og',
    name: 'SHIRT® OG',
    locked: true,
    colors: [{
      id: 'shirt-og-vintage-cotton-denim', color: 'VINTAGE COTTON/DENIM', swatch: ['#d6d5cf', '#57b3ea'],
      bodies: { classic: 'api/outfit?id=shirt-og-classic', slim: 'api/outfit?id=shirt-og-slim' },
    }],
  },
  {
    id: 'runway-destroyed-longsleeve',
    name: 'RUNWAY® DESTROYED LONGSLEEVE',
    locked: true,
    colors: [{
      id: 'runway-destroyed-longsleeve-blaue-cotton', color: 'BLAUE/COTTON', swatch: ['#2468ff', '#ffffff'],
      long: { classic: 'api/outfit?id=runway-destroyed-longsleeve-classic', slim: 'api/outfit?id=runway-destroyed-longsleeve-slim' },
    }],
  },
  {
    id: 'runway-allover-g',
    name: 'RUNWAY® ALLOVER',
    locked: true,
    colors: [{
      id: 'runway-allover-g-cotton-glacier', color: 'COTTON/GLACIER', swatch: ['#ffffff', '#bcd9e6'],
      bodies: { classic: 'api/outfit?id=runway-allover-g-classic', slim: 'api/outfit?id=runway-allover-g-slim' },
    }],
  },
  // DEEP END® (the SpongeBob collab): also behind the pineapple on MAKER®.
  {
    id: 'deep-end-goodie',
    name: 'DEEP END® GOODIE®',
    drop: 'deep',
    baseUnderHoles: true,
    colors: [
      { id: 'deep-goodie-square', color: 'SPONGE/GOOD® BLUE', swatch: ['#ffe600', '#0000ff'], pants: 'deep-jean-trouser-brown', long: { classic: 'outfits/deep/goodie-square-classic.png', slim: 'outfits/deep/goodie-square-slim.png' } },
      { id: 'deep-goodie-star', color: 'STARFISH PINK/GOOD® BLUE', swatch: ['#e45fc6', '#0000ff'], pants: 'deep-jort-seafoam-green', long: { classic: 'outfits/deep/goodie-star-classic.png', slim: 'outfits/deep/goodie-star-slim.png' } },
      { id: 'deep-goodie-drop', color: 'TENTACLE TEAL/GOOD® BLUE', swatch: ['#1fc0ff', '#0000ff'], pants: 'deep-jean-deep-teal', long: { classic: 'outfits/deep/goodie-drop-classic.png', slim: 'outfits/deep/goodie-drop-slim.png' } },
      { id: 'deep-goodie-claw', color: 'CLAW RED/GOOD® BLUE', swatch: ['#ff1a10', '#0000ff'], pants: 'deep-jean-anchor-blue', long: { classic: 'outfits/deep/goodie-claw-classic.png', slim: 'outfits/deep/goodie-claw-slim.png' } },
    ],
  },
  {
    id: 'deep-end-shirt-krab',
    name: 'DEEP END® SHIRT® KRAB',
    drop: 'deep',
    colors: [
      { id: 'deep-shirt-krab', color: 'COTTON/KRAB RED', swatch: ['#ffffff', '#d7261e'], pants: 'jean-bootcut-springsteen', bodies: { classic: 'outfits/deep/shirt-krab-classic.png', slim: 'outfits/deep/shirt-krab-slim.png' } },
    ],
  },
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-chore',
    name: "CHORE®",
    season: 3,
    drop: 'crate2',
    locked: true,
    line: 'good',
    colors: [
      { id: "c2-chore-naples-paynes", color: "NAPLES YELLOW/PAYNE'S GREY", swatch: ["#f3d88a", "#4a5560"], bodies: {classic: "api/outfit?id=c2-chore-naples-paynes-classic", slim: "api/outfit?id=c2-chore-naples-paynes-slim"} },
      { id: "c2-chore-viridian-cobalt", color: "VIRIDIAN/COBALT VIOLET", swatch: ["#2e7d6b", "#9b4f96"], bodies: {classic: "api/outfit?id=c2-chore-viridian-cobalt-classic", slim: "api/outfit?id=c2-chore-viridian-cobalt-slim"} },
      { id: "c2-chore-alizarin-manganese", color: "ALIZARIN/MANGANESE BLUE", swatch: ["#a8203a", "#3fb0c4"], bodies: {classic: "api/outfit?id=c2-chore-alizarin-manganese-classic", slim: "api/outfit?id=c2-chore-alizarin-manganese-slim"} },
    ],
  },
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-trench',
    name: "TRENCH®",
    season: 3,
    drop: 'crate2',
    locked: true,
    line: 'good',
    colors: [
      { id: "c2-trench-naples-paynes", color: "NAPLES YELLOW/PAYNE'S GREY", swatch: ["#f3d88a", "#4a5560"], bodies: {classic: "api/outfit?id=c2-trench-naples-paynes-classic", slim: "api/outfit?id=c2-trench-naples-paynes-slim"} },
      { id: "c2-trench-viridian-cobalt", color: "VIRIDIAN/COBALT VIOLET", swatch: ["#2e7d6b", "#9b4f96"], bodies: {classic: "api/outfit?id=c2-trench-viridian-cobalt-classic", slim: "api/outfit?id=c2-trench-viridian-cobalt-slim"} },
      { id: "c2-trench-alizarin-manganese", color: "ALIZARIN/MANGANESE BLUE", swatch: ["#a8203a", "#3fb0c4"], bodies: {classic: "api/outfit?id=c2-trench-alizarin-manganese-classic", slim: "api/outfit?id=c2-trench-alizarin-manganese-slim"} },
    ],
  },
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-inside-out',
    name: "INSIDE OUT®",
    season: 3,
    drop: 'crate2',
    locked: true,
    line: 'good',
    colors: [
      { id: "c2-inside-out-naples-paynes", color: "NAPLES YELLOW/PAYNE'S GREY", swatch: ["#f3d88a", "#4a5560"], bodies: {classic: "api/outfit?id=c2-inside-out-naples-paynes-classic", slim: "api/outfit?id=c2-inside-out-naples-paynes-slim"} },
      { id: "c2-inside-out-viridian-cobalt", color: "VIRIDIAN/COBALT VIOLET", swatch: ["#2e7d6b", "#9b4f96"], bodies: {classic: "api/outfit?id=c2-inside-out-viridian-cobalt-classic", slim: "api/outfit?id=c2-inside-out-viridian-cobalt-slim"} },
      { id: "c2-inside-out-alizarin-manganese", color: "ALIZARIN/MANGANESE BLUE", swatch: ["#a8203a", "#3fb0c4"], bodies: {classic: "api/outfit?id=c2-inside-out-alizarin-manganese-classic", slim: "api/outfit?id=c2-inside-out-alizarin-manganese-slim"} },
    ],
  },
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-baby-hoodie',
    name: "BABY® BOYFRIEND HOODIE",
    season: 3,
    drop: 'crate2',
    locked: true,
    line: 'baby',
    colors: [
      { id: "c2-baby-hoodie-naples-paynes", color: "NAPLES YELLOW/PAYNE'S GREY", swatch: ["#f3d88a", "#4a5560"], bodies: {slim: "api/outfit?id=c2-baby-hoodie-naples-paynes-slim", classic: "api/outfit?id=c2-baby-hoodie-naples-paynes-classic"} },
      { id: "c2-baby-hoodie-viridian-cobalt", color: "VIRIDIAN/COBALT VIOLET", swatch: ["#2e7d6b", "#9b4f96"], bodies: {slim: "api/outfit?id=c2-baby-hoodie-viridian-cobalt-slim", classic: "api/outfit?id=c2-baby-hoodie-viridian-cobalt-classic"} },
      { id: "c2-baby-hoodie-alizarin-manganese", color: "ALIZARIN/MANGANESE BLUE", swatch: ["#a8203a", "#3fb0c4"], bodies: {slim: "api/outfit?id=c2-baby-hoodie-alizarin-manganese-slim", classic: "api/outfit?id=c2-baby-hoodie-alizarin-manganese-classic"} },
    ],
  },
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-baby-cozyknit',
    name: "BABY® COZYKNIT",
    season: 3,
    drop: 'crate2',
    locked: true,
    line: 'baby',
    colors: [
      { id: "c2-baby-cozyknit-naples-paynes", color: "NAPLES YELLOW/PAYNE'S GREY", swatch: ["#f3d88a", "#4a5560"], bodies: {slim: "api/outfit?id=c2-baby-cozyknit-naples-paynes-slim", classic: "api/outfit?id=c2-baby-cozyknit-naples-paynes-classic"} },
      { id: "c2-baby-cozyknit-viridian-cobalt", color: "VIRIDIAN/COBALT VIOLET", swatch: ["#2e7d6b", "#9b4f96"], bodies: {slim: "api/outfit?id=c2-baby-cozyknit-viridian-cobalt-slim", classic: "api/outfit?id=c2-baby-cozyknit-viridian-cobalt-classic"} },
      { id: "c2-baby-cozyknit-alizarin-manganese", color: "ALIZARIN/MANGANESE BLUE", swatch: ["#a8203a", "#3fb0c4"], bodies: {slim: "api/outfit?id=c2-baby-cozyknit-alizarin-manganese-slim", classic: "api/outfit?id=c2-baby-cozyknit-alizarin-manganese-classic"} },
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (TARMAC®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-lounge-hoodie',
    name: "LOUNGE HOODIE®",
    season: 4,
    drop: 'crate3',
    locked: true,
    line: 'good',
    hat: true,
    colors: [
      {"id": "c3-lounge-hoodie-lhr", "color": "LHR", "swatch": "#3a2560", "long": {"classic": "api/outfit?id=c3-lounge-hoodie-lhr-classic", "slim": "api/outfit?id=c3-lounge-hoodie-lhr-slim"}},
      {"id": "c3-lounge-hoodie-cdg", "color": "CDG", "swatch": "#8f8b85", "long": {"classic": "api/outfit?id=c3-lounge-hoodie-cdg-classic", "slim": "api/outfit?id=c3-lounge-hoodie-cdg-slim"}},
      {"id": "c3-lounge-hoodie-lax", "color": "LAX", "swatch": "#f1f0ea", "long": {"classic": "api/outfit?id=c3-lounge-hoodie-lax-classic", "slim": "api/outfit?id=c3-lounge-hoodie-lax-slim"}},
      {"id": "c3-lounge-hoodie-dxb", "color": "DXB", "swatch": "#c9b38c", "long": {"classic": "api/outfit?id=c3-lounge-hoodie-dxb-classic", "slim": "api/outfit?id=c3-lounge-hoodie-dxb-slim"}},
      {"id": "c3-lounge-hoodie-jfk", "color": "JFK/AMS", "swatch": ["#b3121f", "#ffd200"], "long": {"classic": "api/outfit?id=c3-lounge-hoodie-jfk-classic", "slim": "api/outfit?id=c3-lounge-hoodie-jfk-slim"}},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (TARMAC®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-transit-tee',
    name: "TRANSIT TEE",
    season: 4,
    drop: 'crate3',
    locked: true,
    line: 'good',
    colors: [
      {"id": "c3-transit-tee-lhr", "color": "LHR", "swatch": "#3a2560", "bodies": {"classic": "api/outfit?id=c3-transit-tee-lhr-classic", "slim": "api/outfit?id=c3-transit-tee-lhr-slim"}},
      {"id": "c3-transit-tee-cdg", "color": "CDG", "swatch": "#8f8b85", "bodies": {"classic": "api/outfit?id=c3-transit-tee-cdg-classic", "slim": "api/outfit?id=c3-transit-tee-cdg-slim"}},
      {"id": "c3-transit-tee-lax", "color": "LAX", "swatch": "#f1f0ea", "bodies": {"classic": "api/outfit?id=c3-transit-tee-lax-classic", "slim": "api/outfit?id=c3-transit-tee-lax-slim"}},
      {"id": "c3-transit-tee-dxb", "color": "DXB", "swatch": "#c9b38c", "bodies": {"classic": "api/outfit?id=c3-transit-tee-dxb-classic", "slim": "api/outfit?id=c3-transit-tee-dxb-slim"}},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (TARMAC®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-pillow-collar',
    name: "PILLOW COLLAR® JACKET",
    season: 4,
    drop: 'crate3',
    locked: true,
    line: 'good',
    hat: true,
    colors: [
      {"id": "c3-pillow-collar-lax", "color": "LAX", "swatch": ["#f1f0ea", "#3a2560"], "long": {"classic": "api/outfit?id=c3-pillow-collar-lax-classic", "slim": "api/outfit?id=c3-pillow-collar-lax-slim"}},
      {"id": "c3-pillow-collar-lhr", "color": "LHR", "swatch": "#3a2560", "long": {"classic": "api/outfit?id=c3-pillow-collar-lhr-classic", "slim": "api/outfit?id=c3-pillow-collar-lhr-slim"}},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (TARMAC®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-parka',
    name: "BOARDING PASS PARKA",
    season: 4,
    drop: 'crate3',
    locked: true,
    line: 'good',
    colors: [
      {"id": "c3-parka-cdg", "color": "CDG/AMS", "swatch": ["#8f8b85", "#ffd200"], "long": {"classic": "api/outfit?id=c3-parka-cdg-classic", "slim": "api/outfit?id=c3-parka-cdg-slim"}},
      {"id": "c3-parka-lhr", "color": "LHR", "swatch": "#3a2560", "long": {"classic": "api/outfit?id=c3-parka-lhr-classic", "slim": "api/outfit?id=c3-parka-lhr-slim"}},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (TARMAC®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-safety-card',
    name: "SAFETY CARD SHIRT",
    season: 4,
    drop: 'crate3',
    locked: true,
    line: 'good',
    colors: [
      {"id": "c3-safety-card-lax", "color": "LAX/LHR", "swatch": ["#f1f0ea", "#3a2560"], "bodies": {"classic": "api/outfit?id=c3-safety-card-lax-classic", "slim": "api/outfit?id=c3-safety-card-lax-slim"}},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-flight-jacket',
    name: "FLIGHT JACKET®",
    season: 4,
    drop: 'crate3',
    locked: true,
    line: 'good',
    colors: [
      {"id": "c3-flight-jacket-jet", "color": "JET/CONTRAIL", "swatch": ["#131416", "#eef0f2"], "long": {"classic": "api/outfit?id=c3-flight-jacket-jet-classic", "slim": "api/outfit?id=c3-flight-jacket-jet-slim"}},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-crew-tee',
    name: "CREW TEE",
    season: 4,
    drop: 'crate3',
    locked: true,
    line: 'good',
    colors: [
      {"id": "c3-crew-tee-contrail", "color": "CONTRAIL/GOOD® BLUE", "swatch": ["#eef0f2", "#0000ff"], "bodies": {"classic": "api/outfit?id=c3-crew-tee-contrail-classic", "slim": "api/outfit?id=c3-crew-tee-contrail-slim"}},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-pilot-shirt',
    name: "PILOT SHIRT®",
    season: 4,
    drop: 'crate3',
    locked: true,
    line: 'good',
    colors: [
      {"id": "c3-pilot-shirt-slate", "color": "SLATE/CONTRAIL", "swatch": ["#5e6873", "#eef0f2"], "long": {"classic": "api/outfit?id=c3-pilot-shirt-slate-classic", "slim": "api/outfit?id=c3-pilot-shirt-slate-slim"}},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-hangar-hoodie',
    name: "HANGAR HOODIE®",
    season: 4,
    drop: 'crate3',
    locked: true,
    line: 'good',
    hat: true,
    colors: [
      {"id": "c3-hangar-hoodie-contrail", "color": "CONTRAIL/GOOD® BLUE", "swatch": ["#eef0f2", "#0000ff"], "long": {"classic": "api/outfit?id=c3-hangar-hoodie-contrail-classic", "slim": "api/outfit?id=c3-hangar-hoodie-contrail-slim"}},
      {"id": "c3-hangar-hoodie-good-blue", "color": "GOOD® BLUE/CONTRAIL", "swatch": ["#0000ff", "#eef0f2"], "long": {"classic": "api/outfit?id=c3-hangar-hoodie-good-blue-classic", "slim": "api/outfit?id=c3-hangar-hoodie-good-blue-slim"}},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-mock-neck',
    name: "MOCK NECK®",
    season: 4,
    drop: 'crate3',
    locked: true,
    line: 'good',
    hat: true,
    colors: [
      {"id": "c3-mock-neck-jet", "color": "JET/CONTRAIL", "swatch": ["#131416", "#eef0f2"], "long": {"classic": "api/outfit?id=c3-mock-neck-jet-classic", "slim": "api/outfit?id=c3-mock-neck-jet-slim"}},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-sports-bra',
    name: "SPORTS BRA",
    season: 4,
    drop: 'crate3',
    locked: true,
    line: 'good',
    colors: [
      {"id": "c3-sports-bra-jet", "color": "JET", "swatch": "#131416", "bodies": {"classic": "api/outfit?id=c3-sports-bra-jet-classic", "slim": "api/outfit?id=c3-sports-bra-jet-slim"}},
      {"id": "c3-sports-bra-contrail", "color": "CONTRAIL", "swatch": "#eef0f2", "bodies": {"classic": "api/outfit?id=c3-sports-bra-contrail-classic", "slim": "api/outfit?id=c3-sports-bra-contrail-slim"}},
      {"id": "c3-sports-bra-slate", "color": "SLATE", "swatch": "#5e6873", "bodies": {"classic": "api/outfit?id=c3-sports-bra-slate-classic", "slim": "api/outfit?id=c3-sports-bra-slate-slim"}},
    ],
  },
];

// Pants: legs (both layers) plus anything on the torso that belongs to the
// pants (waistband, boxers). Shared by Classic and Slim.
// The pants files are drawn in one light denim; each wash below (but the first) recolours
// the denim (SkinLib.washPants) to its colour, lightest to darkest.
// shoes = one file per shoe (colour, or CHELSEA® in a colour) (picked with the Shoe control; it shows
// only the colours a kind has); a kind with a single src has no shoe choice.
// TOBACCO shoe files are the black-shoe files with the shoes (and belt) recoloured;
// SNEAK01 files are the black-shoe files with PLTSWT®'s sneaker (and sock) in place of the shoe;
// on the outer layer the jeans win, the sneaker only fills where they leave gaps.
// The first colour of the first kind is the default (AMONG THE TREES® first).
const WASHES = [
  { id: 'springsteen', color: 'SPRINGSTEEN™', swatch: '#37baf7' },    // the files' own denim, not recoloured
  { id: 'roadworn', color: 'ROADWORN™', wash: '#6285b0' },            // slightly darker
  { id: 'favorite-jeans', color: 'FAVORITE JEANS™', wash: '#86a6c4' }, // less indigo, more worn
  { id: 'the-jean', color: 'THE JEAN™', wash: '#3d5886' },            // neutral indigo
  { id: 'patent', color: 'PATENT™', wash: '#283b62' },                // darker
  { id: 'selvedge', color: 'SELVEDGE™', wash: '#161d3a' },            // raw / selvedge indigo
];
const washes = (kind) => WASHES.map((w) => ({ swatch: w.wash, ...w, id: `${kind}-${w.id}` }));

// DEEP END® bottoms come in every shoe the JEAN® does.
const deepShoes = (look) => Object.fromEntries(['black', 'brown', 'tobacco', 'sneak01', 'chelsea-tobacco', 'chelsea-tuxedo', 'chelsea-mahogany',
  'workboot-wheat', 'workboot-oxblood', 'workboot-tuxedo', 'duck-peyote', 'duck-inkwell-after-hours', 'duck-chocolate-cacao']
  .map((k) => [k, `outfits/deep/pants-${look}-${k}.png`]));

window.PANTS = [
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). Cargo pocket on each outer leg, contrast waistband.
    id: 'cargo',
    name: 'CARGO®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    colors: [
      {
        id: 'cargo-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        shoes: {
          black: 'outfits/pants/att/cargo-cinnamon-toast-fern-black.png',
          brown: 'outfits/pants/att/cargo-cinnamon-toast-fern-brown.png',
          tobacco: 'outfits/pants/att/cargo-cinnamon-toast-fern-tobacco.png',
          sneak01: 'outfits/pants/att/cargo-cinnamon-toast-fern-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/cargo-cinnamon-toast-fern-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/cargo-cinnamon-toast-fern-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/cargo-cinnamon-toast-fern-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/cargo-cinnamon-toast-fern-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/cargo-cinnamon-toast-fern-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/cargo-cinnamon-toast-fern-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/cargo-cinnamon-toast-fern-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/cargo-cinnamon-toast-fern-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/cargo-cinnamon-toast-fern-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'cargo-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        shoes: {
          black: 'outfits/pants/att/cargo-wash-day-trench-black.png',
          brown: 'outfits/pants/att/cargo-wash-day-trench-brown.png',
          tobacco: 'outfits/pants/att/cargo-wash-day-trench-tobacco.png',
          sneak01: 'outfits/pants/att/cargo-wash-day-trench-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/cargo-wash-day-trench-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/cargo-wash-day-trench-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/cargo-wash-day-trench-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/cargo-wash-day-trench-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/cargo-wash-day-trench-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/cargo-wash-day-trench-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/cargo-wash-day-trench-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/cargo-wash-day-trench-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/cargo-wash-day-trench-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'cargo-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        shoes: {
          black: 'outfits/pants/att/cargo-maple-leaf-fatigue-black.png',
          brown: 'outfits/pants/att/cargo-maple-leaf-fatigue-brown.png',
          tobacco: 'outfits/pants/att/cargo-maple-leaf-fatigue-tobacco.png',
          sneak01: 'outfits/pants/att/cargo-maple-leaf-fatigue-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/cargo-maple-leaf-fatigue-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/cargo-maple-leaf-fatigue-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/cargo-maple-leaf-fatigue-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/cargo-maple-leaf-fatigue-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/cargo-maple-leaf-fatigue-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/cargo-maple-leaf-fatigue-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/cargo-maple-leaf-fatigue-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/cargo-maple-leaf-fatigue-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/cargo-maple-leaf-fatigue-duck-chocolate-cacao.png',
        },
      },
    ],
  },
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). Pressed front pleat.
    id: 'pleat',
    name: 'PLEAT®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    colors: [
      {
        id: 'pleat-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        shoes: {
          black: 'outfits/pants/att/pleat-cinnamon-toast-fern-black.png',
          brown: 'outfits/pants/att/pleat-cinnamon-toast-fern-brown.png',
          tobacco: 'outfits/pants/att/pleat-cinnamon-toast-fern-tobacco.png',
          sneak01: 'outfits/pants/att/pleat-cinnamon-toast-fern-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/pleat-cinnamon-toast-fern-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/pleat-cinnamon-toast-fern-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/pleat-cinnamon-toast-fern-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/pleat-cinnamon-toast-fern-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/pleat-cinnamon-toast-fern-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/pleat-cinnamon-toast-fern-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/pleat-cinnamon-toast-fern-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/pleat-cinnamon-toast-fern-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/pleat-cinnamon-toast-fern-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'pleat-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        shoes: {
          black: 'outfits/pants/att/pleat-wash-day-trench-black.png',
          brown: 'outfits/pants/att/pleat-wash-day-trench-brown.png',
          tobacco: 'outfits/pants/att/pleat-wash-day-trench-tobacco.png',
          sneak01: 'outfits/pants/att/pleat-wash-day-trench-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/pleat-wash-day-trench-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/pleat-wash-day-trench-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/pleat-wash-day-trench-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/pleat-wash-day-trench-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/pleat-wash-day-trench-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/pleat-wash-day-trench-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/pleat-wash-day-trench-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/pleat-wash-day-trench-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/pleat-wash-day-trench-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'pleat-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        shoes: {
          black: 'outfits/pants/att/pleat-maple-leaf-fatigue-black.png',
          brown: 'outfits/pants/att/pleat-maple-leaf-fatigue-brown.png',
          tobacco: 'outfits/pants/att/pleat-maple-leaf-fatigue-tobacco.png',
          sneak01: 'outfits/pants/att/pleat-maple-leaf-fatigue-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/pleat-maple-leaf-fatigue-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/pleat-maple-leaf-fatigue-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/pleat-maple-leaf-fatigue-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/pleat-maple-leaf-fatigue-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/pleat-maple-leaf-fatigue-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/pleat-maple-leaf-fatigue-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/pleat-maple-leaf-fatigue-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/pleat-maple-leaf-fatigue-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/pleat-maple-leaf-fatigue-duck-chocolate-cacao.png',
        },
      },
    ],
  },
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). Wide-wale corduroy.
    id: 'cord',
    name: 'CORD®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    colors: [
      {
        id: 'cord-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        shoes: {
          black: 'outfits/pants/att/cord-cinnamon-toast-fern-black.png',
          brown: 'outfits/pants/att/cord-cinnamon-toast-fern-brown.png',
          tobacco: 'outfits/pants/att/cord-cinnamon-toast-fern-tobacco.png',
          sneak01: 'outfits/pants/att/cord-cinnamon-toast-fern-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/cord-cinnamon-toast-fern-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/cord-cinnamon-toast-fern-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/cord-cinnamon-toast-fern-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/cord-cinnamon-toast-fern-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/cord-cinnamon-toast-fern-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/cord-cinnamon-toast-fern-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/cord-cinnamon-toast-fern-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/cord-cinnamon-toast-fern-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/cord-cinnamon-toast-fern-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'cord-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        shoes: {
          black: 'outfits/pants/att/cord-wash-day-trench-black.png',
          brown: 'outfits/pants/att/cord-wash-day-trench-brown.png',
          tobacco: 'outfits/pants/att/cord-wash-day-trench-tobacco.png',
          sneak01: 'outfits/pants/att/cord-wash-day-trench-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/cord-wash-day-trench-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/cord-wash-day-trench-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/cord-wash-day-trench-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/cord-wash-day-trench-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/cord-wash-day-trench-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/cord-wash-day-trench-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/cord-wash-day-trench-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/cord-wash-day-trench-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/cord-wash-day-trench-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'cord-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        shoes: {
          black: 'outfits/pants/att/cord-maple-leaf-fatigue-black.png',
          brown: 'outfits/pants/att/cord-maple-leaf-fatigue-brown.png',
          tobacco: 'outfits/pants/att/cord-maple-leaf-fatigue-tobacco.png',
          sneak01: 'outfits/pants/att/cord-maple-leaf-fatigue-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/cord-maple-leaf-fatigue-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/cord-maple-leaf-fatigue-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/cord-maple-leaf-fatigue-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/cord-maple-leaf-fatigue-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/cord-maple-leaf-fatigue-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/cord-maple-leaf-fatigue-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/cord-maple-leaf-fatigue-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/cord-maple-leaf-fatigue-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/cord-maple-leaf-fatigue-duck-chocolate-cacao.png',
        },
      },
      {"id": "c4-cord-volt", "color": "VOLT™", "swatch": "#c8ff2e", "locked": true, "drop": "crate4", "shoes": {"black": "api/outfit?id=c4-cord-volt"}},
      {"id": "c4-cord-serenity", "color": "SERENITY™", "swatch": "#92a8d1", "locked": true, "drop": "crate4", "shoes": {"black": "api/outfit?id=c4-cord-serenity"}},
    ],
  },
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). Ribbed knit midi skirt.
    id: 'knit-midi',
    name: 'KNIT MIDI®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    noTuck: true, // a skirt: tops always tuck in
    colors: [
      {
        id: 'knit-midi-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        shoes: {
          black: 'outfits/pants/att/knit-midi-cinnamon-toast-fern-black.png',
          brown: 'outfits/pants/att/knit-midi-cinnamon-toast-fern-brown.png',
          tobacco: 'outfits/pants/att/knit-midi-cinnamon-toast-fern-tobacco.png',
          sneak01: 'outfits/pants/att/knit-midi-cinnamon-toast-fern-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/knit-midi-cinnamon-toast-fern-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/knit-midi-cinnamon-toast-fern-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/knit-midi-cinnamon-toast-fern-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/knit-midi-cinnamon-toast-fern-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/knit-midi-cinnamon-toast-fern-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/knit-midi-cinnamon-toast-fern-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/knit-midi-cinnamon-toast-fern-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/knit-midi-cinnamon-toast-fern-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/knit-midi-cinnamon-toast-fern-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'knit-midi-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        shoes: {
          black: 'outfits/pants/att/knit-midi-wash-day-trench-black.png',
          brown: 'outfits/pants/att/knit-midi-wash-day-trench-brown.png',
          tobacco: 'outfits/pants/att/knit-midi-wash-day-trench-tobacco.png',
          sneak01: 'outfits/pants/att/knit-midi-wash-day-trench-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/knit-midi-wash-day-trench-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/knit-midi-wash-day-trench-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/knit-midi-wash-day-trench-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/knit-midi-wash-day-trench-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/knit-midi-wash-day-trench-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/knit-midi-wash-day-trench-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/knit-midi-wash-day-trench-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/knit-midi-wash-day-trench-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/knit-midi-wash-day-trench-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'knit-midi-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        shoes: {
          black: 'outfits/pants/att/knit-midi-maple-leaf-fatigue-black.png',
          brown: 'outfits/pants/att/knit-midi-maple-leaf-fatigue-brown.png',
          tobacco: 'outfits/pants/att/knit-midi-maple-leaf-fatigue-tobacco.png',
          sneak01: 'outfits/pants/att/knit-midi-maple-leaf-fatigue-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/knit-midi-maple-leaf-fatigue-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/knit-midi-maple-leaf-fatigue-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/knit-midi-maple-leaf-fatigue-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/knit-midi-maple-leaf-fatigue-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/knit-midi-maple-leaf-fatigue-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/knit-midi-maple-leaf-fatigue-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/knit-midi-maple-leaf-fatigue-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/knit-midi-maple-leaf-fatigue-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/knit-midi-maple-leaf-fatigue-duck-chocolate-cacao.png',
        },
      },
    ],
  },
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). Tartan kilt with white knee socks.
    id: 'kilt',
    name: 'KILT®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    noTuck: true, // a skirt: tops always tuck in
    colors: [
      {
        id: 'kilt-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        shoes: {
          black: 'outfits/pants/att/kilt-cinnamon-toast-fern-black.png',
          brown: 'outfits/pants/att/kilt-cinnamon-toast-fern-brown.png',
          tobacco: 'outfits/pants/att/kilt-cinnamon-toast-fern-tobacco.png',
          sneak01: 'outfits/pants/att/kilt-cinnamon-toast-fern-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/kilt-cinnamon-toast-fern-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/kilt-cinnamon-toast-fern-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/kilt-cinnamon-toast-fern-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/kilt-cinnamon-toast-fern-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/kilt-cinnamon-toast-fern-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/kilt-cinnamon-toast-fern-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/kilt-cinnamon-toast-fern-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/kilt-cinnamon-toast-fern-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/kilt-cinnamon-toast-fern-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'kilt-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        shoes: {
          black: 'outfits/pants/att/kilt-wash-day-trench-black.png',
          brown: 'outfits/pants/att/kilt-wash-day-trench-brown.png',
          tobacco: 'outfits/pants/att/kilt-wash-day-trench-tobacco.png',
          sneak01: 'outfits/pants/att/kilt-wash-day-trench-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/kilt-wash-day-trench-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/kilt-wash-day-trench-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/kilt-wash-day-trench-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/kilt-wash-day-trench-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/kilt-wash-day-trench-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/kilt-wash-day-trench-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/kilt-wash-day-trench-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/kilt-wash-day-trench-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/kilt-wash-day-trench-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'kilt-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        shoes: {
          black: 'outfits/pants/att/kilt-maple-leaf-fatigue-black.png',
          brown: 'outfits/pants/att/kilt-maple-leaf-fatigue-brown.png',
          tobacco: 'outfits/pants/att/kilt-maple-leaf-fatigue-tobacco.png',
          sneak01: 'outfits/pants/att/kilt-maple-leaf-fatigue-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/kilt-maple-leaf-fatigue-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/kilt-maple-leaf-fatigue-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/kilt-maple-leaf-fatigue-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/kilt-maple-leaf-fatigue-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/kilt-maple-leaf-fatigue-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/kilt-maple-leaf-fatigue-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/kilt-maple-leaf-fatigue-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/kilt-maple-leaf-fatigue-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/kilt-maple-leaf-fatigue-duck-chocolate-cacao.png',
        },
      },
      {"id": "c4-kilt-albatross-cocoa", "color": "ALBATROSS™/COCOA™", "swatch": ["#e4e6e8", "#5a3a2a"], "locked": true, "drop": "crate4", "shoes": {"black": "api/outfit?id=c4-kilt-albatross-cocoa"}},
    ],
  },
  {
    // AMONG THE TREES® (GOOD® CAPSULE Nº2). Long skirt with a side slit.
    id: 'maxi',
    name: 'MAXI®',
    season: 2, // AMONG THE TREES®: NEW tag, and kept by the CURRENT SEASON filter
    noTuck: true, // a skirt: tops always tuck in
    colors: [
      {
        id: 'maxi-cinnamon-toast-fern',
        color: 'CINNAMON TOAST/FERN',
        swatch: ['#a65a2e', '#4f6b45'],
        shoes: {
          black: 'outfits/pants/att/maxi-cinnamon-toast-fern-black.png',
          brown: 'outfits/pants/att/maxi-cinnamon-toast-fern-brown.png',
          tobacco: 'outfits/pants/att/maxi-cinnamon-toast-fern-tobacco.png',
          sneak01: 'outfits/pants/att/maxi-cinnamon-toast-fern-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/maxi-cinnamon-toast-fern-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/maxi-cinnamon-toast-fern-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/maxi-cinnamon-toast-fern-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/maxi-cinnamon-toast-fern-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/maxi-cinnamon-toast-fern-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/maxi-cinnamon-toast-fern-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/maxi-cinnamon-toast-fern-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/maxi-cinnamon-toast-fern-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/maxi-cinnamon-toast-fern-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'maxi-wash-day-trench',
        color: 'WASH DAY/TRENCH',
        swatch: ['#8eaee6', '#c4b38a'],
        shoes: {
          black: 'outfits/pants/att/maxi-wash-day-trench-black.png',
          brown: 'outfits/pants/att/maxi-wash-day-trench-brown.png',
          tobacco: 'outfits/pants/att/maxi-wash-day-trench-tobacco.png',
          sneak01: 'outfits/pants/att/maxi-wash-day-trench-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/maxi-wash-day-trench-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/maxi-wash-day-trench-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/maxi-wash-day-trench-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/maxi-wash-day-trench-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/maxi-wash-day-trench-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/maxi-wash-day-trench-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/maxi-wash-day-trench-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/maxi-wash-day-trench-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/maxi-wash-day-trench-duck-chocolate-cacao.png',
        },
      },
      {
        id: 'maxi-maple-leaf-fatigue',
        color: 'MAPLE LEAF/FATIGUE',
        swatch: ['#c2452b', '#4a4f2f'],
        shoes: {
          black: 'outfits/pants/att/maxi-maple-leaf-fatigue-black.png',
          brown: 'outfits/pants/att/maxi-maple-leaf-fatigue-brown.png',
          tobacco: 'outfits/pants/att/maxi-maple-leaf-fatigue-tobacco.png',
          sneak01: 'outfits/pants/att/maxi-maple-leaf-fatigue-sneak01.png',
          'chelsea-tobacco': 'outfits/pants/att/maxi-maple-leaf-fatigue-chelsea-tobacco.png',
          'chelsea-tuxedo': 'outfits/pants/att/maxi-maple-leaf-fatigue-chelsea-tuxedo.png',
          'chelsea-mahogany': 'outfits/pants/att/maxi-maple-leaf-fatigue-chelsea-mahogany.png',
          'workboot-wheat': 'outfits/pants/att/maxi-maple-leaf-fatigue-workboot-wheat.png',
          'workboot-oxblood': 'outfits/pants/att/maxi-maple-leaf-fatigue-workboot-oxblood.png',
          'workboot-tuxedo': 'outfits/pants/att/maxi-maple-leaf-fatigue-workboot-tuxedo.png',
          'duck-peyote': 'outfits/pants/att/maxi-maple-leaf-fatigue-duck-peyote.png',
          'duck-inkwell-after-hours': 'outfits/pants/att/maxi-maple-leaf-fatigue-duck-inkwell-after-hours.png',
          'duck-chocolate-cacao': 'outfits/pants/att/maxi-maple-leaf-fatigue-duck-chocolate-cacao.png',
        },
      },
    ],
  },
  {
    id: 'springsteen',
    name: 'JEAN®',
    shoes: {
      black: 'outfits/pants/good-jean-black.png',
      brown: 'outfits/pants/good-jean-brown.png',
      tobacco: 'outfits/pants/good-jean-tobacco.png',
      sneak01: 'outfits/pants/good-jean-sneak01.png',
      'chelsea-tobacco': 'outfits/pants/good-jean-chelsea-tobacco.png',
      'chelsea-tuxedo': 'outfits/pants/good-jean-chelsea-tuxedo.png',
      'chelsea-mahogany': 'outfits/pants/good-jean-chelsea-mahogany.png',
      'workboot-wheat': 'outfits/pants/good-jean-workboot-wheat.png',
      'workboot-oxblood': 'outfits/pants/good-jean-workboot-oxblood.png',
      'workboot-tuxedo': 'outfits/pants/good-jean-workboot-tuxedo.png',
      'duck-peyote': 'outfits/pants/good-jean-duck-peyote.png',
      'duck-inkwell-after-hours': 'outfits/pants/good-jean-duck-inkwell-after-hours.png',
      'duck-chocolate-cacao': 'outfits/pants/good-jean-duck-chocolate-cacao.png',
    },
    colors: [...washes('springsteen'),
      {"id": "c4-jean-albatross", "color": "ALBATROSS™", "swatch": "#e4e6e8", "locked": true, "drop": "crate4", "shoes": {"black": "api/outfit?id=c4-jean-albatross"}},
    ],
  },
  {
    // Outer layer only at the hem, so the leg kicks out at the bottom.
    id: 'jean-bootcut',
    name: 'JEAN® BOOTCUT',
    shoes: {
      black: 'outfits/pants/good-jean-bootcut-black.png',
      brown: 'outfits/pants/good-jean-bootcut-brown.png',
      tobacco: 'outfits/pants/good-jean-bootcut-tobacco.png',
      sneak01: 'outfits/pants/good-jean-bootcut-sneak01.png',
      'chelsea-tobacco': 'outfits/pants/good-jean-bootcut-chelsea-tobacco.png',
      'chelsea-tuxedo': 'outfits/pants/good-jean-bootcut-chelsea-tuxedo.png',
      'chelsea-mahogany': 'outfits/pants/good-jean-bootcut-chelsea-mahogany.png',
      'workboot-wheat': 'outfits/pants/good-jean-bootcut-workboot-wheat.png',
      'workboot-oxblood': 'outfits/pants/good-jean-bootcut-workboot-oxblood.png',
      'workboot-tuxedo': 'outfits/pants/good-jean-bootcut-workboot-tuxedo.png',
      'duck-peyote': 'outfits/pants/good-jean-bootcut-duck-peyote.png',
      'duck-inkwell-after-hours': 'outfits/pants/good-jean-bootcut-duck-inkwell-after-hours.png',
      'duck-chocolate-cacao': 'outfits/pants/good-jean-bootcut-duck-chocolate-cacao.png',
    },
    colors: washes('jean-bootcut'),
  },
  {
    // Baggy jort: the jean cut above the knee, frayed hem, white crew socks.
    id: 'jort',
    name: 'JORT®',
    shoes: {
      black: 'outfits/pants/good-jort-black.png',
      brown: 'outfits/pants/good-jort-brown.png',
      tobacco: 'outfits/pants/good-jort-tobacco.png',
      sneak01: 'outfits/pants/good-jort-sneak01.png',
      'chelsea-tobacco': 'outfits/pants/good-jort-chelsea-tobacco.png',
      'chelsea-tuxedo': 'outfits/pants/good-jort-chelsea-tuxedo.png',
      'chelsea-mahogany': 'outfits/pants/good-jort-chelsea-mahogany.png',
      'workboot-wheat': 'outfits/pants/good-jort-workboot-wheat.png',
      'workboot-oxblood': 'outfits/pants/good-jort-workboot-oxblood.png',
      'workboot-tuxedo': 'outfits/pants/good-jort-workboot-tuxedo.png',
      'duck-peyote': 'outfits/pants/good-jort-duck-peyote.png',
      'duck-inkwell-after-hours': 'outfits/pants/good-jort-duck-inkwell-after-hours.png',
      'duck-chocolate-cacao': 'outfits/pants/good-jort-duck-chocolate-cacao.png',
    },
    colors: washes('jort'),
  },
  {
    // Pleated sweat: leg and waistband on the body, bunched hem on the outer
    // layer; SNEAK01 (white, GOOD® BLUE sole) is built into the outer layer.
    id: 'pltswt',
    name: 'PLTSWT®',
    shoes: { sneak01: 'outfits/pants/pltswt-heather-grey.png' },
    colors: [{ id: 'pltswt-heather-grey', color: 'FLECK', swatch: '#9a9ca3' }],
  },
  {
    // Shoes: TOBACCO (the only pair, so no Shoe control).
    id: 'mosaic',
    name: 'MOSAIC®',
    colors: [{ id: 'mosaic-gray-chrome', color: 'SIDEWALK/CHROME', swatch: ['#56565a', '#c9ced6'], src: 'outfits/pants/mosaic-gray-chrome.png' },
      {"id": "c4-mosaic-springsteen-ruby", "color": "SPRINGSTEEN™/RUBY™", "swatch": ["#37baf7", "#9e1030"], "locked": true, "drop": "crate4", "src": "api/outfit?id=c4-mosaic-springsteen-ruby"},
    ],
  },
  {
    id: 'springsteen-sagging',
    name: 'JEAN® SAGGING',
    shoes: {
      black: 'outfits/pants/good-jean-sagging.png',
      tobacco: 'outfits/pants/good-jean-sagging-tobacco.png',
      sneak01: 'outfits/pants/good-jean-sagging-sneak01.png',
      'chelsea-tobacco': 'outfits/pants/good-jean-sagging-chelsea-tobacco.png',
      'chelsea-tuxedo': 'outfits/pants/good-jean-sagging-chelsea-tuxedo.png',
      'chelsea-mahogany': 'outfits/pants/good-jean-sagging-chelsea-mahogany.png',
      'workboot-wheat': 'outfits/pants/good-jean-sagging-workboot-wheat.png',
      'workboot-oxblood': 'outfits/pants/good-jean-sagging-workboot-oxblood.png',
      'workboot-tuxedo': 'outfits/pants/good-jean-sagging-workboot-tuxedo.png',
      'duck-peyote': 'outfits/pants/good-jean-sagging-duck-peyote.png',
      'duck-inkwell-after-hours': 'outfits/pants/good-jean-sagging-duck-inkwell-after-hours.png',
      'duck-chocolate-cacao': 'outfits/pants/good-jean-sagging-duck-chocolate-cacao.png',
    },
    boxers: true, // Boxer control: blue (as drawn) or red tartan (SkinLib.tartanBoxers)
    colors: washes('springsteen-sagging'),
  },
  {
    // Pleated midi skirt: pleats on the outer layer of the legs, bare shins, shoes.
    id: 'watermelons',
    name: 'WATERMELONS®',
    noTuck: true, // a skirt: tops always tuck in
    shoes: {
      tobacco: 'outfits/pants/watermelons-tomato-vine-tobacco.png',
      black: 'outfits/pants/watermelons-tomato-vine-black.png',
      brown: 'outfits/pants/watermelons-tomato-vine-brown.png',
      sneak01: 'outfits/pants/watermelons-tomato-vine-sneak01.png',
      'chelsea-tobacco': 'outfits/pants/watermelons-tomato-vine-chelsea-tobacco.png',
      'chelsea-tuxedo': 'outfits/pants/watermelons-tomato-vine-chelsea-tuxedo.png',
      'chelsea-mahogany': 'outfits/pants/watermelons-tomato-vine-chelsea-mahogany.png',
      'workboot-wheat': 'outfits/pants/watermelons-tomato-vine-workboot-wheat.png',
      'workboot-oxblood': 'outfits/pants/watermelons-tomato-vine-workboot-oxblood.png',
      'workboot-tuxedo': 'outfits/pants/watermelons-tomato-vine-workboot-tuxedo.png',
      'duck-peyote': 'outfits/pants/watermelons-tomato-vine-duck-peyote.png',
      'duck-inkwell-after-hours': 'outfits/pants/watermelons-tomato-vine-duck-inkwell-after-hours.png',
      'duck-chocolate-cacao': 'outfits/pants/watermelons-tomato-vine-duck-chocolate-cacao.png',
    },
    colors: [{ id: 'watermelons-tomato-vine', color: 'TOMATO VINE', swatch: '#3f7a55' }],
  },
  // RUNWAY® bottoms (preview only, sealed like the tops). Shoes are drawn in.
  {
    id: 'jean-mosaic',
    name: 'JEAN® MOSAIC',
    locked: true,
    colors: [{ id: 'jean-mosaic-springsteen-good-blue', color: 'SPRINGSTEEN/GOOD® BLUE', swatch: ['#37baf7', '#0000ff'], src: 'api/outfit?id=jean-mosaic' }],
  },
  {
    id: 'runway-marshmallow-mosaic',
    name: 'RUNWAY® MARSHMALLOW MOSAIC',
    locked: true,
    colors: [{ id: 'runway-marshmallow-mosaic-marshmallow-blaue', color: 'MARSHMALLOW/BLAUE', swatch: ['#f7f2ea', '#2468ff'], src: 'api/outfit?id=runway-marshmallow-mosaic' }],
  },
  {
    id: 'runway-cross-jean',
    name: 'RUNWAY® CROSS JEAN',
    locked: true,
    colors: [{ id: 'runway-cross-jean-unique', color: 'UNIQUE', swatch: ['#0093d7', '#ffffff'], src: 'api/outfit?id=runway-cross-jean' }],
  },
  // DEEP END® bottoms, in every shoe (deepShoes below).
  {
    id: 'deep-end-jean',
    name: 'DEEP END® JEAN®',
    drop: 'deep',
    colors: [
      { id: 'deep-jean-trouser-brown', color: 'TROUSER BROWN', swatch: '#86341f', shoes: deepShoes('square') },
      { id: 'deep-jean-deep-teal', color: 'DEEP TEAL', swatch: '#0f7fa0', shoes: deepShoes('drop') },
      { id: 'deep-jean-anchor-blue', color: 'ANCHOR BLUE', swatch: '#4a40d8', shoes: deepShoes('claw') },
    ],
  },
  {
    id: 'deep-end-jort',
    name: 'DEEP END® JORT®',
    drop: 'deep',
    colors: [{ id: 'deep-jort-seafoam-green', color: 'SEAFOAM GREEN', swatch: '#3a9a0a', shoes: deepShoes('star') }],
  },
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-jean-splatter',
    name: "JEAN® SPLATTER",
    season: 3,
    drop: 'crate2',
    locked: true,
    colors: [
      { id: "c2-splatter-springsteen", color: "SPRINGSTEEN", swatch: "#37baf7", shoes: { black: "api/outfit?id=c2-splatter-springsteen-black", brown: "api/outfit?id=c2-splatter-springsteen-brown", tobacco: "api/outfit?id=c2-splatter-springsteen-tobacco", sneak01: "api/outfit?id=c2-splatter-springsteen-sneak01", "chelsea-tobacco": "api/outfit?id=c2-splatter-springsteen-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-splatter-springsteen-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-splatter-springsteen-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-splatter-springsteen-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-splatter-springsteen-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-splatter-springsteen-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-splatter-springsteen-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-splatter-springsteen-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-splatter-springsteen-duck-chocolate-cacao" } },
      { id: "c2-splatter-the-jean", color: "THE JEAN", swatch: "#3d5886", shoes: { black: "api/outfit?id=c2-splatter-the-jean-black", brown: "api/outfit?id=c2-splatter-the-jean-brown", tobacco: "api/outfit?id=c2-splatter-the-jean-tobacco", sneak01: "api/outfit?id=c2-splatter-the-jean-sneak01", "chelsea-tobacco": "api/outfit?id=c2-splatter-the-jean-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-splatter-the-jean-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-splatter-the-jean-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-splatter-the-jean-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-splatter-the-jean-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-splatter-the-jean-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-splatter-the-jean-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-splatter-the-jean-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-splatter-the-jean-duck-chocolate-cacao" } },
      { id: "c2-splatter-selvedge", color: "SELVEDGE", swatch: "#161d3a", shoes: { black: "api/outfit?id=c2-splatter-selvedge-black", brown: "api/outfit?id=c2-splatter-selvedge-brown", tobacco: "api/outfit?id=c2-splatter-selvedge-tobacco", sneak01: "api/outfit?id=c2-splatter-selvedge-sneak01", "chelsea-tobacco": "api/outfit?id=c2-splatter-selvedge-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-splatter-selvedge-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-splatter-selvedge-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-splatter-selvedge-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-splatter-selvedge-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-splatter-selvedge-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-splatter-selvedge-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-splatter-selvedge-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-splatter-selvedge-duck-chocolate-cacao" } },
    ],
  },
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-jean-ice',
    name: "JEAN® ICE",
    season: 3,
    drop: 'crate2',
    locked: true,
    colors: [
      { id: "c2-jean-ice", color: "ICE", swatch: "#cfe0ee", shoes: { black: "api/outfit?id=c2-jean-ice-black", brown: "api/outfit?id=c2-jean-ice-brown", tobacco: "api/outfit?id=c2-jean-ice-tobacco", sneak01: "api/outfit?id=c2-jean-ice-sneak01", "chelsea-tobacco": "api/outfit?id=c2-jean-ice-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-jean-ice-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-jean-ice-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-jean-ice-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-jean-ice-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-jean-ice-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-jean-ice-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-jean-ice-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-jean-ice-duck-chocolate-cacao" } },
    ],
  },
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-jean-bleached',
    name: "JEAN® BLEACHED",
    season: 3,
    drop: 'crate2',
    locked: true,
    colors: [
      { id: "c2-jean-bleached", color: "BLEACHED", swatch: "#a9c4de", shoes: { black: "api/outfit?id=c2-jean-bleached-black", brown: "api/outfit?id=c2-jean-bleached-brown", tobacco: "api/outfit?id=c2-jean-bleached-tobacco", sneak01: "api/outfit?id=c2-jean-bleached-sneak01", "chelsea-tobacco": "api/outfit?id=c2-jean-bleached-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-jean-bleached-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-jean-bleached-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-jean-bleached-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-jean-bleached-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-jean-bleached-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-jean-bleached-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-jean-bleached-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-jean-bleached-duck-chocolate-cacao" } },
    ],
  },
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-jeajean',
    name: "JEAJEAN®",
    boxers: true, // sagging: the boxer control (POOLSIDE™ blue or HIGHLAND™ tartan)
    boxersExact: true, // pre-washed denim: tartan only the boxers' own blues
    season: 3,
    drop: 'crate2',
    locked: true,
    colors: [
      { id: "c2-jeajean-springsteen-the-jean", color: "SPRINGSTEEN/THE JEAN", swatch: ["#37baf7", "#3d5886"], shoes: { black: "api/outfit?id=c2-jeajean-springsteen-the-jean-black", tobacco: "api/outfit?id=c2-jeajean-springsteen-the-jean-tobacco", sneak01: "api/outfit?id=c2-jeajean-springsteen-the-jean-sneak01", "chelsea-tobacco": "api/outfit?id=c2-jeajean-springsteen-the-jean-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-jeajean-springsteen-the-jean-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-jeajean-springsteen-the-jean-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-jeajean-springsteen-the-jean-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-jeajean-springsteen-the-jean-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-jeajean-springsteen-the-jean-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-jeajean-springsteen-the-jean-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-jeajean-springsteen-the-jean-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-jeajean-springsteen-the-jean-duck-chocolate-cacao" } },
      { id: "c2-jeajean-ice-selvedge", color: "ICE/SELVEDGE", swatch: ["#cfe0ee", "#161d3a"], shoes: { black: "api/outfit?id=c2-jeajean-ice-selvedge-black", tobacco: "api/outfit?id=c2-jeajean-ice-selvedge-tobacco", sneak01: "api/outfit?id=c2-jeajean-ice-selvedge-sneak01", "chelsea-tobacco": "api/outfit?id=c2-jeajean-ice-selvedge-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-jeajean-ice-selvedge-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-jeajean-ice-selvedge-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-jeajean-ice-selvedge-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-jeajean-ice-selvedge-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-jeajean-ice-selvedge-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-jeajean-ice-selvedge-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-jeajean-ice-selvedge-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-jeajean-ice-selvedge-duck-chocolate-cacao" } },
      { id: "c2-jeajean-springsteen-agate", color: "SPRINGSTEEN/AGATE", swatch: ["#37baf7", "#5b6577"], shoes: { black: "api/outfit?id=c2-jeajean-springsteen-agate-black", tobacco: "api/outfit?id=c2-jeajean-springsteen-agate-tobacco", sneak01: "api/outfit?id=c2-jeajean-springsteen-agate-sneak01", "chelsea-tobacco": "api/outfit?id=c2-jeajean-springsteen-agate-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-jeajean-springsteen-agate-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-jeajean-springsteen-agate-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-jeajean-springsteen-agate-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-jeajean-springsteen-agate-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-jeajean-springsteen-agate-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-jeajean-springsteen-agate-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-jeajean-springsteen-agate-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-jeajean-springsteen-agate-duck-chocolate-cacao" } },
      { id: "c2-jeajean-agate-springsteen", color: "AGATE/SPRINGSTEEN", swatch: ["#5b6577", "#37baf7"], shoes: { black: "api/outfit?id=c2-jeajean-agate-springsteen-black", tobacco: "api/outfit?id=c2-jeajean-agate-springsteen-tobacco", sneak01: "api/outfit?id=c2-jeajean-agate-springsteen-sneak01", "chelsea-tobacco": "api/outfit?id=c2-jeajean-agate-springsteen-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-jeajean-agate-springsteen-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-jeajean-agate-springsteen-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-jeajean-agate-springsteen-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-jeajean-agate-springsteen-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-jeajean-agate-springsteen-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-jeajean-agate-springsteen-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-jeajean-agate-springsteen-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-jeajean-agate-springsteen-duck-chocolate-cacao" } },
    ],
  },
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-jean-painter',
    name: "JEAN® PAINTER SPLATTER",
    season: 3,
    drop: 'crate2',
    locked: true,
    colors: [
      { id: "c2-jean-painter", color: "ART® IN MOTION", swatch: ["#f7f2ea", "#a8203a"], shoes: { black: "api/outfit?id=c2-jean-painter-black", brown: "api/outfit?id=c2-jean-painter-brown", tobacco: "api/outfit?id=c2-jean-painter-tobacco", sneak01: "api/outfit?id=c2-jean-painter-sneak01", "chelsea-tobacco": "api/outfit?id=c2-jean-painter-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-jean-painter-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-jean-painter-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-jean-painter-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-jean-painter-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-jean-painter-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-jean-painter-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-jean-painter-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-jean-painter-duck-chocolate-cacao" } },
    ],
  },
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-baby-tights',
    name: "BABY® TIGHTS",
    season: 3,
    drop: 'crate2',
    locked: true,
    colors: [
      { id: "c2-baby-tights-naples-paynes", color: "NAPLES YELLOW/PAYNE'S GREY", swatch: ["#f3d88a", "#4a5560"], shoes: { black: "api/outfit?id=c2-baby-tights-naples-paynes-black", brown: "api/outfit?id=c2-baby-tights-naples-paynes-brown", tobacco: "api/outfit?id=c2-baby-tights-naples-paynes-tobacco", sneak01: "api/outfit?id=c2-baby-tights-naples-paynes-sneak01", "chelsea-tobacco": "api/outfit?id=c2-baby-tights-naples-paynes-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-baby-tights-naples-paynes-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-baby-tights-naples-paynes-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-baby-tights-naples-paynes-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-baby-tights-naples-paynes-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-baby-tights-naples-paynes-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-baby-tights-naples-paynes-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-baby-tights-naples-paynes-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-baby-tights-naples-paynes-duck-chocolate-cacao" } },
      { id: "c2-baby-tights-viridian-cobalt", color: "VIRIDIAN/COBALT VIOLET", swatch: ["#2e7d6b", "#9b4f96"], shoes: { black: "api/outfit?id=c2-baby-tights-viridian-cobalt-black", brown: "api/outfit?id=c2-baby-tights-viridian-cobalt-brown", tobacco: "api/outfit?id=c2-baby-tights-viridian-cobalt-tobacco", sneak01: "api/outfit?id=c2-baby-tights-viridian-cobalt-sneak01", "chelsea-tobacco": "api/outfit?id=c2-baby-tights-viridian-cobalt-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-baby-tights-viridian-cobalt-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-baby-tights-viridian-cobalt-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-baby-tights-viridian-cobalt-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-baby-tights-viridian-cobalt-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-baby-tights-viridian-cobalt-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-baby-tights-viridian-cobalt-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-baby-tights-viridian-cobalt-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-baby-tights-viridian-cobalt-duck-chocolate-cacao" } },
      { id: "c2-baby-tights-alizarin-manganese", color: "ALIZARIN/MANGANESE BLUE", swatch: ["#a8203a", "#3fb0c4"], shoes: { black: "api/outfit?id=c2-baby-tights-alizarin-manganese-black", brown: "api/outfit?id=c2-baby-tights-alizarin-manganese-brown", tobacco: "api/outfit?id=c2-baby-tights-alizarin-manganese-tobacco", sneak01: "api/outfit?id=c2-baby-tights-alizarin-manganese-sneak01", "chelsea-tobacco": "api/outfit?id=c2-baby-tights-alizarin-manganese-chelsea-tobacco", "chelsea-tuxedo": "api/outfit?id=c2-baby-tights-alizarin-manganese-chelsea-tuxedo", "chelsea-mahogany": "api/outfit?id=c2-baby-tights-alizarin-manganese-chelsea-mahogany", "workboot-wheat": "api/outfit?id=c2-baby-tights-alizarin-manganese-workboot-wheat", "workboot-oxblood": "api/outfit?id=c2-baby-tights-alizarin-manganese-workboot-oxblood", "workboot-tuxedo": "api/outfit?id=c2-baby-tights-alizarin-manganese-workboot-tuxedo", "duck-peyote": "api/outfit?id=c2-baby-tights-alizarin-manganese-duck-peyote", "duck-inkwell-after-hours": "api/outfit?id=c2-baby-tights-alizarin-manganese-duck-inkwell-after-hours", "duck-chocolate-cacao": "api/outfit?id=c2-baby-tights-alizarin-manganese-duck-chocolate-cacao" } },
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (TARMAC®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-lounge-pant',
    name: "LOUNGE PANT",
    season: 4,
    drop: 'crate3',
    locked: true,
    colors: [
      {"id": "c3-lounge-pant-lhr", "color": "LHR", "swatch": "#3a2560", "src": "api/outfit?id=c3-lounge-pant-lhr"},
      {"id": "c3-lounge-pant-cdg", "color": "CDG", "swatch": "#8f8b85", "src": "api/outfit?id=c3-lounge-pant-cdg"},
      {"id": "c3-lounge-pant-lax", "color": "LAX", "swatch": "#f1f0ea", "src": "api/outfit?id=c3-lounge-pant-lax"},
      {"id": "c3-lounge-pant-dxb", "color": "DXB", "swatch": "#c9b38c", "src": "api/outfit?id=c3-lounge-pant-dxb"},
      {"id": "c3-lounge-pant-jfk", "color": "JFK/AMS", "swatch": ["#b3121f", "#ffd200"], "src": "api/outfit?id=c3-lounge-pant-jfk"},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (TARMAC®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-carry-on',
    name: "CARRY-ON TROUSER",
    season: 4,
    drop: 'crate3',
    locked: true,
    colors: [
      {"id": "c3-carry-on-lhr", "color": "LHR", "swatch": "#3a2560", "src": "api/outfit?id=c3-carry-on-lhr"},
      {"id": "c3-carry-on-dxb", "color": "DXB", "swatch": "#c9b38c", "src": "api/outfit?id=c3-carry-on-dxb"},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-flight-cargo',
    name: "FLIGHT CARGO",
    season: 4,
    drop: 'crate3',
    locked: true,
    colors: [
      {"id": "c3-flight-cargo-slate", "color": "SLATE", "swatch": "#5e6873", "src": "api/outfit?id=c3-flight-cargo-slate"},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-crew-trouser',
    name: "CREW TROUSER",
    season: 4,
    drop: 'crate3',
    locked: true,
    colors: [
      {"id": "c3-crew-trouser-jet", "color": "JET", "swatch": "#131416", "src": "api/outfit?id=c3-crew-trouser-jet"},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-tech-jogger',
    name: "TECH JOGGER",
    season: 4,
    drop: 'crate3',
    locked: true,
    colors: [
      {"id": "c3-tech-jogger-jet", "color": "JET/CONTRAIL", "swatch": ["#131416", "#eef0f2"], "src": "api/outfit?id=c3-tech-jogger-jet"},
      {"id": "c3-tech-jogger-good-blue", "color": "GOOD® BLUE/CONTRAIL", "swatch": ["#0000ff", "#eef0f2"], "src": "api/outfit?id=c3-tech-jogger-good-blue"},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-pilot-short',
    name: "PILOT SHORT",
    season: 4,
    drop: 'crate3',
    locked: true,
    colors: [
      {"id": "c3-pilot-short-slate", "color": "SLATE", "swatch": "#5e6873", "src": "api/outfit?id=c3-pilot-short-slate"},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-contrail-wide',
    name: "CONTRAIL WIDE TROUSER",
    season: 4,
    drop: 'crate3',
    locked: true,
    colors: [
      {"id": "c3-contrail-wide-contrail", "color": "CONTRAIL", "swatch": "#eef0f2", "src": "api/outfit?id=c3-contrail-wide-contrail"},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-yoga-pant',
    name: "YOGA PANT",
    season: 4,
    drop: 'crate3',
    locked: true,
    colors: [
      {"id": "c3-yoga-pant-jet", "color": "JET", "swatch": "#131416", "src": "api/outfit?id=c3-yoga-pant-jet"},
      {"id": "c3-yoga-pant-contrail", "color": "CONTRAIL", "swatch": "#eef0f2", "src": "api/outfit?id=c3-yoga-pant-contrail"},
      {"id": "c3-yoga-pant-slate", "color": "SLATE", "swatch": "#5e6873", "src": "api/outfit?id=c3-yoga-pant-slate"},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (DYNAMICS®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-wide-leg',
    name: "WIDE-LEG TROUSER",
    season: 4,
    drop: 'crate3',
    locked: true,
    colors: [
      {"id": "c3-wide-leg-jet", "color": "JET", "swatch": "#131416", "src": "api/outfit?id=c3-wide-leg-jet"},
      {"id": "c3-wide-leg-contrail", "color": "CONTRAIL", "swatch": "#eef0f2", "src": "api/outfit?id=c3-wide-leg-contrail"},
      {"id": "c3-wide-leg-slate", "color": "SLATE", "swatch": "#5e6873", "src": "api/outfit?id=c3-wide-leg-slate"},
    ],
  },
];

// ACCESSORIES: worn over any top and bottom (MAKER®'s ACCESSORY row). Same shape as PANTS (src).
window.ACCESSORIES = [
  {
    // GOOD® CRATE Nº002 · ART® IN MOTION: preview-only until pulled from the crate (/inmotion).
    id: 'c2-scarf',
    name: "SCARF®",
    season: 3,
    drop: 'crate2',
    locked: true,
    colors: [
      { id: "c2-scarf-im-sowwy", color: "I'M SOWWY", swatch: ["#f7cac9", "#92a8d1"], src: "api/outfit?id=c2-scarf-im-sowwy" },
      { id: "c2-scarf-splatter", color: "SPLATTER", swatch: ["#f7f2ea", "#a8203a"], src: "api/outfit?id=c2-scarf-splatter" },
      {"id": "c4-scarf-ruby-albatross", "color": "RUBY™/ALBATROSS™", "swatch": ["#9e1030", "#e4e6e8"], "locked": true, "drop": "crate4", "src": "api/outfit?id=c4-scarf-ruby-albatross"},
      {"id": "c4-scarf-forest-ruby", "color": "FOREST™/RUBY™", "swatch": ["#2f4a33", "#9e1030"], "locked": true, "drop": "crate4", "src": "api/outfit?id=c4-scarf-forest-ruby"},
      {"id": "c4-scarf-ruby", "color": "RUBY™", "swatch": "#9e1030", "locked": true, "drop": "crate4", "src": "api/outfit?id=c4-scarf-ruby"},
      {"id": "c4-scarf-albatross", "color": "ALBATROSS™", "swatch": "#e4e6e8", "locked": true, "drop": "crate4", "src": "api/outfit?id=c4-scarf-albatross"},
      {"id": "c4-scarf-night-hour", "color": "NIGHT HOUR™", "swatch": "#1c2340", "locked": true, "drop": "crate4", "src": "api/outfit?id=c4-scarf-night-hour"},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (TARMAC®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-eye-mask',
    name: "EYE MASK",
    season: 4,
    drop: 'crate3',
    locked: true,
    colors: [
      {"id": "c3-eye-mask-lhr", "color": "LHR", "swatch": "#3a2560", "src": "api/outfit?id=c3-eye-mask-lhr"},
      {"id": "c3-eye-mask-jfk", "color": "JFK", "swatch": "#b3121f", "src": "api/outfit?id=c3-eye-mask-jfk"},
    ],
  },
  {
    // GOOD® CRATE Nº003 · DYNAMICS® I (TARMAC®): preview-only until pulled from the crate (/dynamics).
    id: 'c3-travel-pillow',
    name: "TRAVEL PILLOW",
    season: 4,
    drop: 'crate3',
    locked: true,
    colors: [
      {"id": "c3-travel-pillow-dxb", "color": "DXB", "swatch": "#c9b38c", "src": "api/outfit?id=c3-travel-pillow-dxb"},
    ],
  },
];

// ---- EVERY BOTTOM, EVERY SHOE (generated by tools/studio/reshoe.py: don't edit by hand) ----
(() => {
  const EXTRA = {"cargo-cinnamon-toast-fern":{"marshmallow":"outfits/pants/shoes/cargo-cinnamon-toast-fern-marshmallow.png"},"cargo-wash-day-trench":{"marshmallow":"outfits/pants/shoes/cargo-wash-day-trench-marshmallow.png"},"cargo-maple-leaf-fatigue":{"marshmallow":"outfits/pants/shoes/cargo-maple-leaf-fatigue-marshmallow.png"},"pleat-cinnamon-toast-fern":{"marshmallow":"outfits/pants/shoes/pleat-cinnamon-toast-fern-marshmallow.png"},"pleat-wash-day-trench":{"marshmallow":"outfits/pants/shoes/pleat-wash-day-trench-marshmallow.png"},"pleat-maple-leaf-fatigue":{"marshmallow":"outfits/pants/shoes/pleat-maple-leaf-fatigue-marshmallow.png"},"cord-cinnamon-toast-fern":{"marshmallow":"outfits/pants/shoes/cord-cinnamon-toast-fern-marshmallow.png"},"cord-wash-day-trench":{"marshmallow":"outfits/pants/shoes/cord-wash-day-trench-marshmallow.png"},"cord-maple-leaf-fatigue":{"marshmallow":"outfits/pants/shoes/cord-maple-leaf-fatigue-marshmallow.png"},"c4-cord-volt":{"brown":"api/outfit?id=c4-cord-volt-brown","tobacco":"api/outfit?id=c4-cord-volt-tobacco","marshmallow":"api/outfit?id=c4-cord-volt-marshmallow","sneak01":"api/outfit?id=c4-cord-volt-sneak01","chelsea-tobacco":"api/outfit?id=c4-cord-volt-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c4-cord-volt-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c4-cord-volt-chelsea-mahogany","workboot-wheat":"api/outfit?id=c4-cord-volt-workboot-wheat","workboot-oxblood":"api/outfit?id=c4-cord-volt-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c4-cord-volt-workboot-tuxedo","duck-peyote":"api/outfit?id=c4-cord-volt-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c4-cord-volt-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c4-cord-volt-duck-chocolate-cacao"},"c4-cord-serenity":{"brown":"api/outfit?id=c4-cord-serenity-brown","tobacco":"api/outfit?id=c4-cord-serenity-tobacco","marshmallow":"api/outfit?id=c4-cord-serenity-marshmallow","sneak01":"api/outfit?id=c4-cord-serenity-sneak01","chelsea-tobacco":"api/outfit?id=c4-cord-serenity-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c4-cord-serenity-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c4-cord-serenity-chelsea-mahogany","workboot-wheat":"api/outfit?id=c4-cord-serenity-workboot-wheat","workboot-oxblood":"api/outfit?id=c4-cord-serenity-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c4-cord-serenity-workboot-tuxedo","duck-peyote":"api/outfit?id=c4-cord-serenity-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c4-cord-serenity-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c4-cord-serenity-duck-chocolate-cacao"},"knit-midi-cinnamon-toast-fern":{"marshmallow":"outfits/pants/shoes/knit-midi-cinnamon-toast-fern-marshmallow.png"},"knit-midi-wash-day-trench":{"marshmallow":"outfits/pants/shoes/knit-midi-wash-day-trench-marshmallow.png"},"knit-midi-maple-leaf-fatigue":{"marshmallow":"outfits/pants/shoes/knit-midi-maple-leaf-fatigue-marshmallow.png"},"kilt-cinnamon-toast-fern":{"marshmallow":"outfits/pants/shoes/kilt-cinnamon-toast-fern-marshmallow.png"},"kilt-wash-day-trench":{"marshmallow":"outfits/pants/shoes/kilt-wash-day-trench-marshmallow.png"},"kilt-maple-leaf-fatigue":{"marshmallow":"outfits/pants/shoes/kilt-maple-leaf-fatigue-marshmallow.png"},"c4-kilt-albatross-cocoa":{"brown":"api/outfit?id=c4-kilt-albatross-cocoa-brown","tobacco":"api/outfit?id=c4-kilt-albatross-cocoa-tobacco","marshmallow":"api/outfit?id=c4-kilt-albatross-cocoa-marshmallow","sneak01":"api/outfit?id=c4-kilt-albatross-cocoa-sneak01","chelsea-tobacco":"api/outfit?id=c4-kilt-albatross-cocoa-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c4-kilt-albatross-cocoa-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c4-kilt-albatross-cocoa-chelsea-mahogany","workboot-wheat":"api/outfit?id=c4-kilt-albatross-cocoa-workboot-wheat","workboot-oxblood":"api/outfit?id=c4-kilt-albatross-cocoa-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c4-kilt-albatross-cocoa-workboot-tuxedo","duck-peyote":"api/outfit?id=c4-kilt-albatross-cocoa-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c4-kilt-albatross-cocoa-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c4-kilt-albatross-cocoa-duck-chocolate-cacao"},"maxi-cinnamon-toast-fern":{"marshmallow":"outfits/pants/shoes/maxi-cinnamon-toast-fern-marshmallow.png"},"maxi-wash-day-trench":{"marshmallow":"outfits/pants/shoes/maxi-wash-day-trench-marshmallow.png"},"maxi-maple-leaf-fatigue":{"marshmallow":"outfits/pants/shoes/maxi-maple-leaf-fatigue-marshmallow.png"},"springsteen-springsteen":{"marshmallow":"outfits/pants/shoes/springsteen-springsteen-marshmallow.png"},"springsteen-roadworn":{"marshmallow":"outfits/pants/shoes/springsteen-roadworn-marshmallow.png"},"springsteen-favorite-jeans":{"marshmallow":"outfits/pants/shoes/springsteen-favorite-jeans-marshmallow.png"},"springsteen-the-jean":{"marshmallow":"outfits/pants/shoes/springsteen-the-jean-marshmallow.png"},"springsteen-patent":{"marshmallow":"outfits/pants/shoes/springsteen-patent-marshmallow.png"},"springsteen-selvedge":{"marshmallow":"outfits/pants/shoes/springsteen-selvedge-marshmallow.png"},"c4-jean-albatross":{"brown":"api/outfit?id=c4-jean-albatross-brown","tobacco":"api/outfit?id=c4-jean-albatross-tobacco","marshmallow":"api/outfit?id=c4-jean-albatross-marshmallow","sneak01":"api/outfit?id=c4-jean-albatross-sneak01","chelsea-tobacco":"api/outfit?id=c4-jean-albatross-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c4-jean-albatross-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c4-jean-albatross-chelsea-mahogany","workboot-wheat":"api/outfit?id=c4-jean-albatross-workboot-wheat","workboot-oxblood":"api/outfit?id=c4-jean-albatross-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c4-jean-albatross-workboot-tuxedo","duck-peyote":"api/outfit?id=c4-jean-albatross-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c4-jean-albatross-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c4-jean-albatross-duck-chocolate-cacao"},"jean-bootcut-springsteen":{"marshmallow":"outfits/pants/shoes/jean-bootcut-springsteen-marshmallow.png"},"jean-bootcut-roadworn":{"marshmallow":"outfits/pants/shoes/jean-bootcut-roadworn-marshmallow.png"},"jean-bootcut-favorite-jeans":{"marshmallow":"outfits/pants/shoes/jean-bootcut-favorite-jeans-marshmallow.png"},"jean-bootcut-the-jean":{"marshmallow":"outfits/pants/shoes/jean-bootcut-the-jean-marshmallow.png"},"jean-bootcut-patent":{"marshmallow":"outfits/pants/shoes/jean-bootcut-patent-marshmallow.png"},"jean-bootcut-selvedge":{"marshmallow":"outfits/pants/shoes/jean-bootcut-selvedge-marshmallow.png"},"jort-springsteen":{"marshmallow":"outfits/pants/shoes/jort-springsteen-marshmallow.png"},"jort-roadworn":{"marshmallow":"outfits/pants/shoes/jort-roadworn-marshmallow.png"},"jort-favorite-jeans":{"marshmallow":"outfits/pants/shoes/jort-favorite-jeans-marshmallow.png"},"jort-the-jean":{"marshmallow":"outfits/pants/shoes/jort-the-jean-marshmallow.png"},"jort-patent":{"marshmallow":"outfits/pants/shoes/jort-patent-marshmallow.png"},"jort-selvedge":{"marshmallow":"outfits/pants/shoes/jort-selvedge-marshmallow.png"},"pltswt-heather-grey":{"black":"outfits/pants/shoes/pltswt-heather-grey-black.png","brown":"outfits/pants/shoes/pltswt-heather-grey-brown.png","tobacco":"outfits/pants/shoes/pltswt-heather-grey-tobacco.png","marshmallow":"outfits/pants/shoes/pltswt-heather-grey-marshmallow.png","chelsea-tobacco":"outfits/pants/shoes/pltswt-heather-grey-chelsea-tobacco.png","chelsea-tuxedo":"outfits/pants/shoes/pltswt-heather-grey-chelsea-tuxedo.png","chelsea-mahogany":"outfits/pants/shoes/pltswt-heather-grey-chelsea-mahogany.png","workboot-wheat":"outfits/pants/shoes/pltswt-heather-grey-workboot-wheat.png","workboot-oxblood":"outfits/pants/shoes/pltswt-heather-grey-workboot-oxblood.png","workboot-tuxedo":"outfits/pants/shoes/pltswt-heather-grey-workboot-tuxedo.png","duck-peyote":"outfits/pants/shoes/pltswt-heather-grey-duck-peyote.png","duck-inkwell-after-hours":"outfits/pants/shoes/pltswt-heather-grey-duck-inkwell-after-hours.png","duck-chocolate-cacao":"outfits/pants/shoes/pltswt-heather-grey-duck-chocolate-cacao.png"},"mosaic-gray-chrome":{"black":"outfits/pants/shoes/mosaic-gray-chrome-black.png","brown":"outfits/pants/shoes/mosaic-gray-chrome-brown.png","tobacco":"outfits/pants/shoes/mosaic-gray-chrome-tobacco.png","marshmallow":"outfits/pants/shoes/mosaic-gray-chrome-marshmallow.png","sneak01":"outfits/pants/shoes/mosaic-gray-chrome-sneak01.png","chelsea-tobacco":"outfits/pants/shoes/mosaic-gray-chrome-chelsea-tobacco.png","chelsea-tuxedo":"outfits/pants/shoes/mosaic-gray-chrome-chelsea-tuxedo.png","chelsea-mahogany":"outfits/pants/shoes/mosaic-gray-chrome-chelsea-mahogany.png","workboot-wheat":"outfits/pants/shoes/mosaic-gray-chrome-workboot-wheat.png","workboot-oxblood":"outfits/pants/shoes/mosaic-gray-chrome-workboot-oxblood.png","workboot-tuxedo":"outfits/pants/shoes/mosaic-gray-chrome-workboot-tuxedo.png","duck-peyote":"outfits/pants/shoes/mosaic-gray-chrome-duck-peyote.png","duck-inkwell-after-hours":"outfits/pants/shoes/mosaic-gray-chrome-duck-inkwell-after-hours.png","duck-chocolate-cacao":"outfits/pants/shoes/mosaic-gray-chrome-duck-chocolate-cacao.png"},"c4-mosaic-springsteen-ruby":{"black":"api/outfit?id=c4-mosaic-springsteen-ruby-black","brown":"api/outfit?id=c4-mosaic-springsteen-ruby-brown","tobacco":"api/outfit?id=c4-mosaic-springsteen-ruby-tobacco","marshmallow":"api/outfit?id=c4-mosaic-springsteen-ruby-marshmallow","sneak01":"api/outfit?id=c4-mosaic-springsteen-ruby-sneak01","chelsea-tobacco":"api/outfit?id=c4-mosaic-springsteen-ruby-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c4-mosaic-springsteen-ruby-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c4-mosaic-springsteen-ruby-chelsea-mahogany","workboot-wheat":"api/outfit?id=c4-mosaic-springsteen-ruby-workboot-wheat","workboot-oxblood":"api/outfit?id=c4-mosaic-springsteen-ruby-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c4-mosaic-springsteen-ruby-workboot-tuxedo","duck-peyote":"api/outfit?id=c4-mosaic-springsteen-ruby-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c4-mosaic-springsteen-ruby-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c4-mosaic-springsteen-ruby-duck-chocolate-cacao"},"springsteen-sagging-springsteen":{"brown":"outfits/pants/shoes/springsteen-sagging-springsteen-brown.png","marshmallow":"outfits/pants/shoes/springsteen-sagging-springsteen-marshmallow.png"},"springsteen-sagging-roadworn":{"brown":"outfits/pants/shoes/springsteen-sagging-roadworn-brown.png","marshmallow":"outfits/pants/shoes/springsteen-sagging-roadworn-marshmallow.png"},"springsteen-sagging-favorite-jeans":{"brown":"outfits/pants/shoes/springsteen-sagging-favorite-jeans-brown.png","marshmallow":"outfits/pants/shoes/springsteen-sagging-favorite-jeans-marshmallow.png"},"springsteen-sagging-the-jean":{"brown":"outfits/pants/shoes/springsteen-sagging-the-jean-brown.png","marshmallow":"outfits/pants/shoes/springsteen-sagging-the-jean-marshmallow.png"},"springsteen-sagging-patent":{"brown":"outfits/pants/shoes/springsteen-sagging-patent-brown.png","marshmallow":"outfits/pants/shoes/springsteen-sagging-patent-marshmallow.png"},"springsteen-sagging-selvedge":{"brown":"outfits/pants/shoes/springsteen-sagging-selvedge-brown.png","marshmallow":"outfits/pants/shoes/springsteen-sagging-selvedge-marshmallow.png"},"watermelons-tomato-vine":{"marshmallow":"outfits/pants/shoes/watermelons-tomato-vine-marshmallow.png"},"jean-mosaic-springsteen-good-blue":{"black":"api/outfit?id=jean-mosaic","brown":"api/outfit?id=jean-mosaic-springsteen-good-blue-brown","tobacco":"api/outfit?id=jean-mosaic-springsteen-good-blue-tobacco","marshmallow":"api/outfit?id=jean-mosaic-springsteen-good-blue-marshmallow","sneak01":"api/outfit?id=jean-mosaic-springsteen-good-blue-sneak01","chelsea-tobacco":"api/outfit?id=jean-mosaic-springsteen-good-blue-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=jean-mosaic-springsteen-good-blue-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=jean-mosaic-springsteen-good-blue-chelsea-mahogany","workboot-wheat":"api/outfit?id=jean-mosaic-springsteen-good-blue-workboot-wheat","workboot-oxblood":"api/outfit?id=jean-mosaic-springsteen-good-blue-workboot-oxblood","workboot-tuxedo":"api/outfit?id=jean-mosaic-springsteen-good-blue-workboot-tuxedo","duck-peyote":"api/outfit?id=jean-mosaic-springsteen-good-blue-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=jean-mosaic-springsteen-good-blue-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=jean-mosaic-springsteen-good-blue-duck-chocolate-cacao"},"runway-marshmallow-mosaic-marshmallow-blaue":{"black":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-black","brown":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-brown","tobacco":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-tobacco","marshmallow":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-marshmallow","sneak01":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-sneak01","chelsea-tobacco":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-chelsea-mahogany","workboot-wheat":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-workboot-wheat","workboot-oxblood":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-workboot-oxblood","workboot-tuxedo":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-workboot-tuxedo","duck-peyote":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=runway-marshmallow-mosaic-marshmallow-blaue-duck-chocolate-cacao"},"runway-cross-jean-unique":{"black":"api/outfit?id=runway-cross-jean-unique-black","brown":"api/outfit?id=runway-cross-jean-unique-brown","tobacco":"api/outfit?id=runway-cross-jean-unique-tobacco","marshmallow":"api/outfit?id=runway-cross-jean-unique-marshmallow","sneak01":"api/outfit?id=runway-cross-jean-unique-sneak01","chelsea-tobacco":"api/outfit?id=runway-cross-jean-unique-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=runway-cross-jean-unique-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=runway-cross-jean-unique-chelsea-mahogany","workboot-wheat":"api/outfit?id=runway-cross-jean-unique-workboot-wheat","workboot-oxblood":"api/outfit?id=runway-cross-jean-unique-workboot-oxblood","workboot-tuxedo":"api/outfit?id=runway-cross-jean-unique-workboot-tuxedo","duck-peyote":"api/outfit?id=runway-cross-jean-unique-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=runway-cross-jean-unique-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=runway-cross-jean-unique-duck-chocolate-cacao"},"deep-jean-trouser-brown":{"marshmallow":"outfits/pants/shoes/deep-jean-trouser-brown-marshmallow.png"},"deep-jean-deep-teal":{"marshmallow":"outfits/pants/shoes/deep-jean-deep-teal-marshmallow.png"},"deep-jean-anchor-blue":{"marshmallow":"outfits/pants/shoes/deep-jean-anchor-blue-marshmallow.png"},"deep-jort-seafoam-green":{"marshmallow":"outfits/pants/shoes/deep-jort-seafoam-green-marshmallow.png"},"c2-splatter-springsteen":{"marshmallow":"api/outfit?id=c2-splatter-springsteen-marshmallow"},"c2-splatter-the-jean":{"marshmallow":"api/outfit?id=c2-splatter-the-jean-marshmallow"},"c2-splatter-selvedge":{"marshmallow":"api/outfit?id=c2-splatter-selvedge-marshmallow"},"c2-jean-ice":{"marshmallow":"api/outfit?id=c2-jean-ice-marshmallow"},"c2-jean-bleached":{"marshmallow":"api/outfit?id=c2-jean-bleached-marshmallow"},"c2-jeajean-springsteen-the-jean":{"brown":"api/outfit?id=c2-jeajean-springsteen-the-jean-brown","marshmallow":"api/outfit?id=c2-jeajean-springsteen-the-jean-marshmallow"},"c2-jeajean-ice-selvedge":{"brown":"api/outfit?id=c2-jeajean-ice-selvedge-brown","marshmallow":"api/outfit?id=c2-jeajean-ice-selvedge-marshmallow"},"c2-jeajean-springsteen-agate":{"brown":"api/outfit?id=c2-jeajean-springsteen-agate-brown","marshmallow":"api/outfit?id=c2-jeajean-springsteen-agate-marshmallow"},"c2-jeajean-agate-springsteen":{"brown":"api/outfit?id=c2-jeajean-agate-springsteen-brown","marshmallow":"api/outfit?id=c2-jeajean-agate-springsteen-marshmallow"},"c2-jean-painter":{"marshmallow":"api/outfit?id=c2-jean-painter-marshmallow"},"c2-baby-tights-naples-paynes":{"marshmallow":"api/outfit?id=c2-baby-tights-naples-paynes-marshmallow"},"c2-baby-tights-viridian-cobalt":{"marshmallow":"api/outfit?id=c2-baby-tights-viridian-cobalt-marshmallow"},"c2-baby-tights-alizarin-manganese":{"marshmallow":"api/outfit?id=c2-baby-tights-alizarin-manganese-marshmallow"},"c3-lounge-pant-lhr":{"black":"api/outfit?id=c3-lounge-pant-lhr-black","brown":"api/outfit?id=c3-lounge-pant-lhr-brown","tobacco":"api/outfit?id=c3-lounge-pant-lhr-tobacco","marshmallow":"api/outfit?id=c3-lounge-pant-lhr-marshmallow","sneak01":"api/outfit?id=c3-lounge-pant-lhr-sneak01","chelsea-tobacco":"api/outfit?id=c3-lounge-pant-lhr-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-lounge-pant-lhr-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-lounge-pant-lhr-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-lounge-pant-lhr-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-lounge-pant-lhr-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-lounge-pant-lhr-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-lounge-pant-lhr-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-lounge-pant-lhr-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-lounge-pant-lhr-duck-chocolate-cacao"},"c3-lounge-pant-cdg":{"black":"api/outfit?id=c3-lounge-pant-cdg-black","brown":"api/outfit?id=c3-lounge-pant-cdg-brown","tobacco":"api/outfit?id=c3-lounge-pant-cdg-tobacco","marshmallow":"api/outfit?id=c3-lounge-pant-cdg-marshmallow","sneak01":"api/outfit?id=c3-lounge-pant-cdg-sneak01","chelsea-tobacco":"api/outfit?id=c3-lounge-pant-cdg-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-lounge-pant-cdg-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-lounge-pant-cdg-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-lounge-pant-cdg-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-lounge-pant-cdg-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-lounge-pant-cdg-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-lounge-pant-cdg-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-lounge-pant-cdg-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-lounge-pant-cdg-duck-chocolate-cacao"},"c3-lounge-pant-lax":{"black":"api/outfit?id=c3-lounge-pant-lax-black","brown":"api/outfit?id=c3-lounge-pant-lax-brown","tobacco":"api/outfit?id=c3-lounge-pant-lax-tobacco","marshmallow":"api/outfit?id=c3-lounge-pant-lax-marshmallow","sneak01":"api/outfit?id=c3-lounge-pant-lax-sneak01","chelsea-tobacco":"api/outfit?id=c3-lounge-pant-lax-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-lounge-pant-lax-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-lounge-pant-lax-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-lounge-pant-lax-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-lounge-pant-lax-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-lounge-pant-lax-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-lounge-pant-lax-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-lounge-pant-lax-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-lounge-pant-lax-duck-chocolate-cacao"},"c3-lounge-pant-dxb":{"black":"api/outfit?id=c3-lounge-pant-dxb-black","brown":"api/outfit?id=c3-lounge-pant-dxb-brown","tobacco":"api/outfit?id=c3-lounge-pant-dxb-tobacco","marshmallow":"api/outfit?id=c3-lounge-pant-dxb-marshmallow","sneak01":"api/outfit?id=c3-lounge-pant-dxb-sneak01","chelsea-tobacco":"api/outfit?id=c3-lounge-pant-dxb-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-lounge-pant-dxb-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-lounge-pant-dxb-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-lounge-pant-dxb-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-lounge-pant-dxb-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-lounge-pant-dxb-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-lounge-pant-dxb-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-lounge-pant-dxb-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-lounge-pant-dxb-duck-chocolate-cacao"},"c3-lounge-pant-jfk":{"black":"api/outfit?id=c3-lounge-pant-jfk-black","brown":"api/outfit?id=c3-lounge-pant-jfk-brown","tobacco":"api/outfit?id=c3-lounge-pant-jfk-tobacco","marshmallow":"api/outfit?id=c3-lounge-pant-jfk-marshmallow","sneak01":"api/outfit?id=c3-lounge-pant-jfk-sneak01","chelsea-tobacco":"api/outfit?id=c3-lounge-pant-jfk-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-lounge-pant-jfk-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-lounge-pant-jfk-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-lounge-pant-jfk-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-lounge-pant-jfk-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-lounge-pant-jfk-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-lounge-pant-jfk-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-lounge-pant-jfk-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-lounge-pant-jfk-duck-chocolate-cacao"},"c3-carry-on-lhr":{"black":"api/outfit?id=c3-carry-on-lhr-black","brown":"api/outfit?id=c3-carry-on-lhr-brown","tobacco":"api/outfit?id=c3-carry-on-lhr-tobacco","marshmallow":"api/outfit?id=c3-carry-on-lhr-marshmallow","sneak01":"api/outfit?id=c3-carry-on-lhr-sneak01","chelsea-tobacco":"api/outfit?id=c3-carry-on-lhr-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-carry-on-lhr-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-carry-on-lhr-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-carry-on-lhr-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-carry-on-lhr-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-carry-on-lhr-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-carry-on-lhr-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-carry-on-lhr-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-carry-on-lhr-duck-chocolate-cacao"},"c3-carry-on-dxb":{"black":"api/outfit?id=c3-carry-on-dxb-black","brown":"api/outfit?id=c3-carry-on-dxb-brown","tobacco":"api/outfit?id=c3-carry-on-dxb-tobacco","marshmallow":"api/outfit?id=c3-carry-on-dxb-marshmallow","sneak01":"api/outfit?id=c3-carry-on-dxb-sneak01","chelsea-tobacco":"api/outfit?id=c3-carry-on-dxb-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-carry-on-dxb-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-carry-on-dxb-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-carry-on-dxb-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-carry-on-dxb-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-carry-on-dxb-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-carry-on-dxb-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-carry-on-dxb-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-carry-on-dxb-duck-chocolate-cacao"},"c3-flight-cargo-slate":{"black":"api/outfit?id=c3-flight-cargo-slate-black","brown":"api/outfit?id=c3-flight-cargo-slate-brown","tobacco":"api/outfit?id=c3-flight-cargo-slate-tobacco","marshmallow":"api/outfit?id=c3-flight-cargo-slate-marshmallow","sneak01":"api/outfit?id=c3-flight-cargo-slate-sneak01","chelsea-tobacco":"api/outfit?id=c3-flight-cargo-slate-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-flight-cargo-slate-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-flight-cargo-slate-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-flight-cargo-slate-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-flight-cargo-slate-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-flight-cargo-slate-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-flight-cargo-slate-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-flight-cargo-slate-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-flight-cargo-slate-duck-chocolate-cacao"},"c3-crew-trouser-jet":{"black":"api/outfit?id=c3-crew-trouser-jet-black","brown":"api/outfit?id=c3-crew-trouser-jet-brown","tobacco":"api/outfit?id=c3-crew-trouser-jet-tobacco","marshmallow":"api/outfit?id=c3-crew-trouser-jet-marshmallow","sneak01":"api/outfit?id=c3-crew-trouser-jet-sneak01","chelsea-tobacco":"api/outfit?id=c3-crew-trouser-jet-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-crew-trouser-jet-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-crew-trouser-jet-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-crew-trouser-jet-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-crew-trouser-jet-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-crew-trouser-jet-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-crew-trouser-jet-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-crew-trouser-jet-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-crew-trouser-jet-duck-chocolate-cacao"},"c3-tech-jogger-jet":{"black":"api/outfit?id=c3-tech-jogger-jet-black","brown":"api/outfit?id=c3-tech-jogger-jet-brown","tobacco":"api/outfit?id=c3-tech-jogger-jet-tobacco","marshmallow":"api/outfit?id=c3-tech-jogger-jet-marshmallow","sneak01":"api/outfit?id=c3-tech-jogger-jet-sneak01","chelsea-tobacco":"api/outfit?id=c3-tech-jogger-jet-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-tech-jogger-jet-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-tech-jogger-jet-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-tech-jogger-jet-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-tech-jogger-jet-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-tech-jogger-jet-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-tech-jogger-jet-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-tech-jogger-jet-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-tech-jogger-jet-duck-chocolate-cacao"},"c3-tech-jogger-good-blue":{"black":"api/outfit?id=c3-tech-jogger-good-blue-black","brown":"api/outfit?id=c3-tech-jogger-good-blue-brown","tobacco":"api/outfit?id=c3-tech-jogger-good-blue-tobacco","marshmallow":"api/outfit?id=c3-tech-jogger-good-blue-marshmallow","sneak01":"api/outfit?id=c3-tech-jogger-good-blue-sneak01","chelsea-tobacco":"api/outfit?id=c3-tech-jogger-good-blue-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-tech-jogger-good-blue-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-tech-jogger-good-blue-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-tech-jogger-good-blue-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-tech-jogger-good-blue-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-tech-jogger-good-blue-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-tech-jogger-good-blue-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-tech-jogger-good-blue-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-tech-jogger-good-blue-duck-chocolate-cacao"},"c3-pilot-short-slate":{"black":"api/outfit?id=c3-pilot-short-slate-black","brown":"api/outfit?id=c3-pilot-short-slate-brown","tobacco":"api/outfit?id=c3-pilot-short-slate-tobacco","marshmallow":"api/outfit?id=c3-pilot-short-slate-marshmallow","sneak01":"api/outfit?id=c3-pilot-short-slate-sneak01","chelsea-tobacco":"api/outfit?id=c3-pilot-short-slate-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-pilot-short-slate-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-pilot-short-slate-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-pilot-short-slate-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-pilot-short-slate-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-pilot-short-slate-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-pilot-short-slate-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-pilot-short-slate-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-pilot-short-slate-duck-chocolate-cacao"},"c3-contrail-wide-contrail":{"black":"api/outfit?id=c3-contrail-wide-contrail-black","brown":"api/outfit?id=c3-contrail-wide-contrail-brown","tobacco":"api/outfit?id=c3-contrail-wide-contrail-tobacco","marshmallow":"api/outfit?id=c3-contrail-wide-contrail-marshmallow","sneak01":"api/outfit?id=c3-contrail-wide-contrail-sneak01","chelsea-tobacco":"api/outfit?id=c3-contrail-wide-contrail-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-contrail-wide-contrail-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-contrail-wide-contrail-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-contrail-wide-contrail-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-contrail-wide-contrail-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-contrail-wide-contrail-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-contrail-wide-contrail-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-contrail-wide-contrail-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-contrail-wide-contrail-duck-chocolate-cacao"},"c3-yoga-pant-jet":{"black":"api/outfit?id=c3-yoga-pant-jet-black","brown":"api/outfit?id=c3-yoga-pant-jet-brown","tobacco":"api/outfit?id=c3-yoga-pant-jet-tobacco","marshmallow":"api/outfit?id=c3-yoga-pant-jet-marshmallow","sneak01":"api/outfit?id=c3-yoga-pant-jet-sneak01","chelsea-tobacco":"api/outfit?id=c3-yoga-pant-jet-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-yoga-pant-jet-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-yoga-pant-jet-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-yoga-pant-jet-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-yoga-pant-jet-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-yoga-pant-jet-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-yoga-pant-jet-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-yoga-pant-jet-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-yoga-pant-jet-duck-chocolate-cacao"},"c3-yoga-pant-contrail":{"black":"api/outfit?id=c3-yoga-pant-contrail-black","brown":"api/outfit?id=c3-yoga-pant-contrail-brown","tobacco":"api/outfit?id=c3-yoga-pant-contrail-tobacco","marshmallow":"api/outfit?id=c3-yoga-pant-contrail-marshmallow","sneak01":"api/outfit?id=c3-yoga-pant-contrail-sneak01","chelsea-tobacco":"api/outfit?id=c3-yoga-pant-contrail-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-yoga-pant-contrail-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-yoga-pant-contrail-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-yoga-pant-contrail-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-yoga-pant-contrail-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-yoga-pant-contrail-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-yoga-pant-contrail-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-yoga-pant-contrail-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-yoga-pant-contrail-duck-chocolate-cacao"},"c3-yoga-pant-slate":{"black":"api/outfit?id=c3-yoga-pant-slate-black","brown":"api/outfit?id=c3-yoga-pant-slate-brown","tobacco":"api/outfit?id=c3-yoga-pant-slate-tobacco","marshmallow":"api/outfit?id=c3-yoga-pant-slate-marshmallow","sneak01":"api/outfit?id=c3-yoga-pant-slate-sneak01","chelsea-tobacco":"api/outfit?id=c3-yoga-pant-slate-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-yoga-pant-slate-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-yoga-pant-slate-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-yoga-pant-slate-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-yoga-pant-slate-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-yoga-pant-slate-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-yoga-pant-slate-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-yoga-pant-slate-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-yoga-pant-slate-duck-chocolate-cacao"},"c3-wide-leg-jet":{"black":"api/outfit?id=c3-wide-leg-jet-black","brown":"api/outfit?id=c3-wide-leg-jet-brown","tobacco":"api/outfit?id=c3-wide-leg-jet-tobacco","marshmallow":"api/outfit?id=c3-wide-leg-jet-marshmallow","sneak01":"api/outfit?id=c3-wide-leg-jet-sneak01","chelsea-tobacco":"api/outfit?id=c3-wide-leg-jet-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-wide-leg-jet-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-wide-leg-jet-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-wide-leg-jet-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-wide-leg-jet-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-wide-leg-jet-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-wide-leg-jet-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-wide-leg-jet-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-wide-leg-jet-duck-chocolate-cacao"},"c3-wide-leg-contrail":{"black":"api/outfit?id=c3-wide-leg-contrail-black","brown":"api/outfit?id=c3-wide-leg-contrail-brown","tobacco":"api/outfit?id=c3-wide-leg-contrail-tobacco","marshmallow":"api/outfit?id=c3-wide-leg-contrail-marshmallow","sneak01":"api/outfit?id=c3-wide-leg-contrail-sneak01","chelsea-tobacco":"api/outfit?id=c3-wide-leg-contrail-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-wide-leg-contrail-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-wide-leg-contrail-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-wide-leg-contrail-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-wide-leg-contrail-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-wide-leg-contrail-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-wide-leg-contrail-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-wide-leg-contrail-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-wide-leg-contrail-duck-chocolate-cacao"},"c3-wide-leg-slate":{"black":"api/outfit?id=c3-wide-leg-slate-black","brown":"api/outfit?id=c3-wide-leg-slate-brown","tobacco":"api/outfit?id=c3-wide-leg-slate-tobacco","marshmallow":"api/outfit?id=c3-wide-leg-slate-marshmallow","sneak01":"api/outfit?id=c3-wide-leg-slate-sneak01","chelsea-tobacco":"api/outfit?id=c3-wide-leg-slate-chelsea-tobacco","chelsea-tuxedo":"api/outfit?id=c3-wide-leg-slate-chelsea-tuxedo","chelsea-mahogany":"api/outfit?id=c3-wide-leg-slate-chelsea-mahogany","workboot-wheat":"api/outfit?id=c3-wide-leg-slate-workboot-wheat","workboot-oxblood":"api/outfit?id=c3-wide-leg-slate-workboot-oxblood","workboot-tuxedo":"api/outfit?id=c3-wide-leg-slate-workboot-tuxedo","duck-peyote":"api/outfit?id=c3-wide-leg-slate-duck-peyote","duck-inkwell-after-hours":"api/outfit?id=c3-wide-leg-slate-duck-inkwell-after-hours","duck-chocolate-cacao":"api/outfit?id=c3-wide-leg-slate-duck-chocolate-cacao"}};
  for (const k of window.PANTS) for (const c of k.colors || [k]) {
    if (EXTRA[c.id]) c.shoes = { ...(c.shoes || k.shoes || {}), ...EXTRA[c.id] };
  }
})();
