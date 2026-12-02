---
name: good-piece
description: The end-to-end workflow for one GOOD® item — any new piece, new colourway or recolour — from brief to sealed, wired and vaulted. Use it before anything wearable ships or is shown to the owner as done: it orders the steps of good-studio, good-seal and good-lessons, gives the recolour method, the QC checklist, the common mistakes and the pre-ship checklist.
---

# One piece, start to finish

Run the steps in order. Do not skip the render-and-look step: every bug in the Christmas crate
(GOOD® CRATE Nº004) was caught there, none by the scripts.

Setup for the session:
```bash
cd /home/user/good-maker
bash tools/studio/setup.sh <slug…>          # viewer bundle + member skins
export GOOD_LOCK_KEY=…                      # env var, or $(cat <scratchpad>/locked/GOOD_LOCK_KEY.txt) (good-seal); never the repo
PY=/usr/bin/python3                         # has Pillow. /usr/local/bin/python3 breaks in some dirs
W=tools/studio/work/<set>                   # gitignored: tex/ (working), base/ (new bases), final/ (seal ids)
```
Reference scripts (in the vault as `xmas`; `node tools/studio/vault.js open xmas` if `work/xmas/` is missing):
`work/xmas/recolor.py` (the fit), `chase-rares.py` (swap, round_g, scarf), `final.py` (variants + check),
`wire_outfits.py` (MAKER® wiring), `plan.json`. Their paths are hard-coded to `work/xmas/` (and
`wire_outfits.py` to `drop: 'crate4'`): copy them into `$W` and change the paths, never run them as-is
for a new set or they overwrite the Christmas work.

## 1. Brief
Write it down before touching a pixel (`$W/plan.json`):
- Piece and kind id in `js/outfits.js` (RUGBY® = `rugby`, JEAN® = `springsteen`, SCARF® = `c2-scarf`).
- Is it a **colourway** (same texture, new colours), a **new G/silhouette** (new kind), or a **new piece** (paint)?
- Each colour: name + hex from COLORS® (`js/colors.js`). Use the exact hex. I'M SOWWY = ROSE QUARTZ
  `#f7cac9` + SERENITY `#92a8d1`, not a brighter pink/sky. A colour that isn't there is a new colour:
  give it a ™ name and hex, and add it to `js/colors.js` in the same push.
- Which colour is the body, which the trim/G. First name = the body.
- **"Change the colours" means colours only.** Same stripes, same pattern, same style. Never redraw.
- Drop, tier, odds, seal id (`<prefix>-<kind>-<colourway>`, lowercase `a-z0-9-`, e.g. `c4-cord-volt`).

## 2. Pick the base texture
- Tops: the released `…-long-classic.png` (or `…-classic.png`) of the same kind, e.g.
  `outfits/att/rugby-cinnamon-toast-fern-long-classic.png`, `outfits/goodie-sky-cotton-long-classic.png`.
  Always start from **classic**; slim is made from it (step 4).
- Bottoms: the **black-shoe** file, e.g. `outfits/pants/att/cord-cinnamon-toast-fern-black.png`,
  `outfits/pants/good-jean-black.png`.
- Sealed base (earlier crate): unseal it into `$W/base/` first; never work from a render.
- Pick a base whose colours are far apart in hue and whose trims are clean. Two-colour base for a
  two-colour target.
- New G (SHIRT® II's): the old G with its top-left and bottom-left corners rounded. `round_g()` in
  `chase-rares.py` sets each corner pixel to the pixel on its left. That makes a **II** kind
  (DOUBBIE® II, CROPPIE® II). SHIRT® I is retired: SHIRT® II only.

## 3a. Recolour (fit a shade)
Method (`recolor()` in `work/xmas/recolor.py`): for each opaque pixel, find the source swatch it is a
brightness-scaled shade of (`k = p·s / s·s`, error = `|p − k·s|`), then write the target colour at the
same `k`. Shading, ribs and folds survive; only the hue moves.
```python
exec(open('tools/studio/work/xmas/recolor.py').read().split('blueish =')[0])   # functions only
OUT = '/home/user/good-maker/tools/studio/work/<set>/tex/'   # recolor() writes to OUT: default is work/xmas/tex/
os.makedirs(OUT, exist_ok=True)
C.update({'NEW NAME': '#rrggbb'})   # src paths are relative to the repo root; dst is a file name in OUT
recolor('outfits/att/rugby-cinnamon-toast-fern-long-classic.png', 'rugby-leather-after-hours.png',
        [('CINNAMON TOAST', 'LEATHER'), ('FERN', 'AFTER HOURS')])
```
What it skips, and must keep skipping:
- Near-black neutrals: `lum < 40 and sat < 9` (shoes, soles, outlines). Dark colours like GOOD® BLUE pass.
- Near-neutral pixels: `sat < 12` when the matched swatch is coloured (white socks, white trims, palms).
- Pixels that fit no swatch within `tol` (logos, buttons, skin).
- A same-to-same pair (`('COCOA','COCOA')`) pins that colour so it isn't pulled to the other swatch.

Switches:
- `neutral=True` only when a source swatch is itself neutral (COTTON/white garments: DOUBBIE®, GOODIE®).
  Then check shoes and socks by eye: they are neutral too.
- `sat_only=fn` to fence the garment (JEAN®: `blueish = lambda p: p[2] > p[0] + 25`, denim not shoes).
- `contrast=1.6–1.7` when a mid colour goes to a light one, or it comes out flat (JEAN® ALBATROSS™,
  GRANDPA® ECRU TWILL™: the placket vanished at 1.0).
- `tol` up (80) for a base with a wide shade range (denim).

Normalise to the element's own reference shade. A G or accent is often not the swatch: SHIRT® II's G
is SERENITY `(144,166,207)`, the trim is the sky. Fit it against the wrong one and it washes out or
goes muddy. Read the real pixel values first, then scale by `lum(p) / lum(ref)` for that element
(`swap(..., gref=(144,166,207))` in `chase-rares.py`).
```bash
$PY -c "from PIL import Image;im=Image.open('X.png').convert('RGBA');print(im.getpixel((22,23)))"
```
Flips (IM WEEWY SOWWY = I'M SOWWY reversed): map A→B and B→A in **one** pass (`swap()` splits by hue:
pink `r > b+20`, blue `b > r+60`). Two passes recolour the first result again.
Neutral two-tone pieces (MOSAIC®): split dark/light by brightness (`recolor_mosaic`), skip `sat > 30`.
Marks: restore the GOOD® BLUE tag after the pass if the fit moved it (GOODIE® hood tag: `(35,37),(36,37)` = `(0,0,255)`).

## 3b. Or paint (new piece)
Follow **good-studio** §0–1 (start from the line, one idea then remove, shade don't recolour, quiet
fabric, fit through layers, write the spec). `lib.py`: `paint`, `sd`, `coat`, `tee`, `legs`,
`flatten_top`, `lift_pants`, `neck`, `ng`, `seal_under`. Bottoms are painted over the JEAN® template
with the black shoe so `reshoe.py` can find the shoe.

## 4. Variants
| Piece | Files to make (seal ids) | In `js/outfits.js` |
|---|---|---|
| Top | `<id>-classic`, `<id>-slim` | `long: {classic, slim}` (or `bodies:` for a short/cropped top) |
| SHIRT® II | `<id>-classic/-slim` (short) **and** `<id>-long-classic/-long-slim` | `bodies:` + `long:` |
| Bottom | `<id>` (one file, black shoe baked in) | `shoes: {black: 'api/outfit?id=<id>'}` |
| Accessory (SCARF®) / own-shoe bottom (MOSAIC®) | `<id>` | `src:` |

Slim: `$PY tools/studio/toslim.py a.png` → `a-slim.png`. On `<id>-classic.png` the CLI writes
`<id>-classic-slim.png`, not the `<id>-slim.png` the seal id needs: use
`$PY -c "import sys; sys.path.insert(0,'tools/studio'); from toslim import slim; slim('$W/final/<id>-classic.png', '$W/final/<id>-slim.png')"`
(or rename).
Re-run it after every change to the classic file. `work/xmas/final.py` does copy + slim (named right)
+ check in one go (copy it into `$W` and change `HERE`/`PIECES` first).

## 5. Hood and collar seal
Anything on the head's outer layer rows 6–7 needs its underside filled: hat bottom face x 48–55,
y 0–7, about 0.85 of the main colour. `lib.neck()` does it; custom hoods go through
`lib.seal_under(im, colour)`. A recolour must also recolour the hood and its underside: open the
hat layer (x 32–63, y 0–15) and confirm the hood is still there and in the new colour.

## 6. Scripted checks
```bash
$PY tools/studio/check.py $W/final/*.png        # open hoods/collars; short sleeves painting the palm; grading colours
$PY tools/studio/scanbottoms.py                 # WAIST (template denim in the waistband), SEAM (legs' inner columns differ); --fix
$PY tools/studio/scantops.py                    # tops still carrying the JEAN® blue waistband; --fix
```
`scanbottoms`/`scantops` read the wired catalogue (`js/outfits.js`) and sealed files (need GOOD_LOCK_KEY),
so they only see your piece after steps 8–9: run them again then. `check.py` must print `check: ok`;
`scanbottoms` must print `0 of N bottoms need fixing`. `scantops` already lists older tops (57 on
1 Dec 2026): none of the lines may be your ids. `--fix` rewrites (and re-seals) every hit, not just
yours: run it only on purpose and restore the files that aren't yours.

## 7. Render and look (never skip)
Set file `tools/studio/work/<set>-shoot.json`, grey mannequin, front, legs straight:
```json
[{ "id": "rugby-leather", "skin": "mannequin-grey", "topFile": "work/<set>/final/<id>-classic.png",
   "pantsFile": "../../outfits/pants/good-jean-black.png",
   "pose": { "turn": 0, "ra": [0,0,5], "la": [0,0,-5], "rl": [0,0,0], "ll": [0,0,0] } }]
```
```bash
NODE_PATH=$(npm root -g) node tools/studio/render.js shoot <set>-shoot   # → work/out/<set>-shoot/<id>.png
NODE_PATH=$(npm root -g) node tools/studio/render.js ghost <set>-ghost   # garment alone
```
Ghost set entries are `{ "id", "f": "work/<set>/final/<id>-classic.png", "kind": "top"|"bottom"|"topback", "slim"? }`.
Paths in set files are relative to `tools/studio/`. Render front and back (`turn: 180`), classic and
slim (`"skin": "mannequin-grey-slim"` with the `-slim.png`), and next to the base it came from.
Read every PNG. A piece is shown worn only in a full outfit (good-lessons 20). QC checklist:
- [ ] **Palms / hands**: skin colour, not the shirt's.
- [ ] **Shoes and soles**: still black (or their own colour), not tinted.
- [ ] **Socks and white trims**: untouched unless the brief says so.
- [ ] **Trims, cuffs, hem, placket, collar, buttons**: visible, right colour, same contrast as the base.
- [ ] **G and tag**: right shade, readable, not washed out or muddy; GOOD® BLUE tag still GOOD® BLUE.
- [ ] **Hood / collar**: present, recoloured, sealed from below.
- [ ] **Layering**: no base-layer colour of the old colourway peeking under layer 2.
- [ ] **Waistband**: the bottom's own colour, no template denim band.
- [ ] **Legs seam**: no flicker or contrast line where the legs meet, front and back.
- [ ] **Not flat**: folds, ribs and fabric texture still read (raise `contrast` if not).
- [ ] **Style unchanged**: stripes, pattern and cut match the base pixel for pixel in position.
- [ ] **Colours exact**: sample the body and trim; the brightest garment pixel is the named hex (±2).
- [ ] **Slim**: arms 3px, nothing dropped (stripe, cuff, G column).

Then show the owner a white-ground sheet (**good-sheets**), one colourway per row. Apply feedback
exactly as said; re-run steps 3–7.

## 8. Seal
Unreleased textures and every render of them shown on a page (`c4-look-*`) are sealed. No PNG in git.
```bash
node tools/lock-seal.js <id>-classic $W/final/<id>-classic.png <id>-slim $W/final/<id>-slim.png …
```
→ `api/_locked/<id>.enc`. Pages draw them to canvas from `/api/outfit?id=` (**good-seal**).
`git status` must show only `.enc` files, never `tools/studio/work/` or a new PNG of the piece.

## 9. Wire into MAKER® (`js/outfits.js`)
- **A colourway joins its existing kind** as a locked colour, added last:
  `{ id, color, swatch, locked: true, drop: '<drop>', … }` (e.g. `drop: 'crate4'`). Never a duplicate card.
- **A new kind only for a new silhouette or G** (DOUBBIE® II, CROPPIE® II): placed after its sibling,
  `hat: true` if it has a hood, `drop`, `locked: true`.
- Names: colourway ALL CAPS, ™ per colour (`FOREST™/RUBY™`, `GOOD® BLUE` as is). `swatch` = the exact hexes,
  body first. `palette` names the COLORS® when the colourway has its own name.
- **Bottoms list their black shoe on the colour**: `shoes: { black: 'api/outfit?id=<id>' }`. Without it
  the colour inherits the kind-level `shoes` map (the JEAN® washes) and shows the wrong jean.
- Then give it every shoe:
  ```bash
  $PY tools/studio/reshoe.py            # seals every other shoe; rewrites the generated block at the end of outfits.js
  $PY tools/studio/reshoe.py --drops    # also, for GUD™/WANDERING® drop catalogues (good-lessons 2)
  ```
  `reshoe.py` re-seals every sealed bottom with a new IV and re-saves `outfits/pants/shoes/*.png`:
  same content, new bytes. Restore everything it touched that isn't yours:
  ```bash
  git status --short api/_locked outfits/pants/shoes        # anything modified (M) that isn't your new ids
  git checkout -- <those files>                             # keep only your new (??) .enc files and outfits.js
  ```
- Bump `?v=` for `js/outfits.js` on every page that loads it. Add the drop to MAKER®'s filters and
  source links in `js/app.js` if it is new (`LATEST_FIRST`, the drop filter, `FILTER_NAMES`).
- Open MAKER® locally (**good-dev-check**, real 3D viewer): the colour sits in its kind, locked, the
  SHOE row shows for bottoms, slim and classic both load, SHIRT® II offers short and long.

## 10. Crate tables and unlocks
- `api/_crate.js`: one row per pull in `ITEMS<n>`:
  `'<id>': { name, color, tier, pct, tex: '<seal id>' (tops: `-classic`), unlock: '<MAKER® colour id>' }`,
  plus `bottom: true` / `accessory: true` / `hem: true` (SHIRT®) / `chase: true`. `pct` sums to 100.
- A set reward is not a crate row: `SOWWY_SET { needAny, needAll, unlock }`, read by `api/_account.js`
  and `api/crate.js`. Unlock ids must match the colour ids in `js/outfits.js` exactly.
- Check: `node -e "const c=require('./api/_crate');console.log(c.ODDS4.reduce((a,[,p])=>a+p,0))"` → 100,
  and every `tex` has its `api/_locked/<tex>.enc`, every `unlock` exists in `js/outfits.js`.
- New drop: add it to `js/compose.js` (account/profile pages, good-lessons 10).
- Previews stay unlisted until the owner says ship. A preview (not a crate/drop piece) is never wired into
  MAKER®; and the MAKER® wiring, crate rows and seals stay local (uncommitted) until the owner says ship.

## 11. Vault
```bash
node tools/studio/vault.js seal <set> _sets     # → tools/studio/vault/<set>.enc + _sets.enc, same push as the work
```
Generators, `tex/`, `base/`, `final/`, `plan.json` and the render sets all go in. Renders (`out/`) don't.

## 12. Before "done"
Read **good-lessons** top to bottom. Then the pre-ship checklist below. Ship with **good-ship** only
when the owner says so.

## Common mistakes → fix
| Mistake | Fix |
|---|---|
| Recolour tints palms, shoes, socks or white trims | Keep the skips (`lum<40 & sat<9`, `sat<12`). Use `neutral=True` only for COTTON/white bases, or fence with `sat_only`. Render and look. |
| Flat recolour, no folds (JEAN® ALBATROSS™) | `contrast=1.6–1.7`; `tol=80` for denim. |
| Trim vanishes on a light target (GRANDPA® placket) | Raise `contrast`; check the trim's pixel values differ from the body after the pass. |
| Hood missing or still the old colour (DOUBBIE®) | Check the hat layer after the pass; map the hood's swatch too; `seal_under`; `check.py`. |
| G washed out or muddy (SHIRT® II) | The G is its own shade. Read its pixels, normalise to that reference (`gref`), not the trim swatch. |
| Colour "close to" the name | Use the COLORS® hex. Sample the result against it. New colour → add to `js/colors.js`. |
| Style or pattern changed on a colours-only request (RUGBY®) | Recolour the released texture. Never repaint. Diff the alpha and stripe positions against the base. |
| Flip done in two passes | One pass, both directions (`swap`). |
| Old G on a II piece / SHIRT® I revived | New G = corners rounded (`round_g`). SHIRT® I is retired. |
| Classic only, or SHIRT® II in one length | `toslim.py` for every top; SHIRT® II needs short + long, each classic + slim. Re-slim after every edit. |
| Bottom shows the wrong jean / no SHOE row | `shoes: { black: … }` on the colour, then `reshoe.py`. |
| Hundreds of changed `.enc` / shoe PNGs after `reshoe.py` | Same content, new IVs/bytes. `git checkout --` everything that isn't your new ids. |
| Blue band at the waist; flicker between the legs | `scanbottoms.py --fix`, `scantops.py --fix`. No accents on inner leg columns. |
| Open hood seen from below | Fill x 48–55, y 0–7 at ~0.85. `check.py` fails without it. |
| Short sleeve colours the hand | Clear the arm's bottom face. `check.py` catches it. |
| A piece uses a grading colour (#ffce28, #fefeff, #cd7f32) | Those three are reserved for the grading crosses. Shift the pixel one step. `check.py` catches it. |
| `ModuleNotFoundError: PIL` | `/usr/bin/python3`, not `/usr/local/bin/python3`. |
| Unreleased PNG on a page or in git | `tools/lock-seal.js`; draw to canvas. Renders too (`c4-look-*`). |
| Colourway added as a new MAKER® card | Join the existing kind, `locked: true`, `drop: '<drop>'`. New kind only for a new silhouette/G. |
| Work lost on container reset | `vault.js seal <set> _sets` in the same push. |
| "Done" said from the script output alone | Render on the mannequin and Read the PNG first. |

## Pre-ship checklist
- [ ] Brief written: kind, colours by exact COLORS® hex, body vs trim, colours-only or new.
- [ ] New colours added to `js/colors.js`.
- [ ] Base = released classic (tops) / black-shoe (bottoms) texture of the same kind.
- [ ] Pattern and silhouette identical to the base (unless the brief is a new piece).
- [ ] Tops: classic + slim. SHIRT® II: short and long. Bottoms: one black-shoe file.
- [ ] Hood/collar present, recoloured, sealed underneath.
- [ ] `check.py` ok; `scanbottoms.py` and `scantops.py` report 0.
- [ ] Rendered on the mannequin, front and back, classic and slim; every PNG looked at; QC list passed.
- [ ] Sampled colours match the named hexes.
- [ ] Every texture and page render sealed (`api/_locked/<id>.enc`); no PNG of it in git.
- [ ] Wired: joined its kind, `locked: true`, `drop`, names with ™, swatch hexes exact.
- [ ] Bottoms: `shoes.black` on the colour, `reshoe.py` run, unrelated re-encrypted files restored.
- [ ] Crate table: `tex` and `unlock` resolve, `pct` sums to 100; set rewards wired on both server files.
- [ ] `?v=` bumped; MAKER® checked locally with the real 3D viewer, desktop and phone.
- [ ] Work folder and `_sets` vaulted in the same push.
- [ ] good-lessons read. Owner has seen the sheet and said ship.
