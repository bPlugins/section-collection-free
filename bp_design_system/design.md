# bPlugins Design System

The visual system behind the bPlugins office and merch kit — 10 wall graphics in
[`wallpaper/`](../wallpaper/) and 140+ designs across 28 categories in
[`material_design/`](../material_design/). Everything is built from the real logo vectors
(`wp-content/uploads/2025/05/logo-2-dark.svg`) and the brand palette defined in the
b-technologies theme (`theme.json`).

Live preview of the whole kit (shareable): the **bPlugins Brand Kit** artifact —
https://claude.ai/code/artifact/f2c49073-e271-412b-a938-abd045b5dbe9

**For Figma:** drag [`design_system.svg`](design_system.svg) onto a Figma canvas — it's a
one-page style-guide sheet (logos, palette, gradients, tints, type, motifs) that imports as
fully editable vectors. Figma's native `.fig` format is proprietary and can't be authored
outside Figma, but every asset in this kit is SVG and imports the same way.

---

## 1. Logo

Source of truth: the paths in `logo-2-dark.svg` (viewBox `0 0 200 40`). The mark is the
first 2 paths (puzzle piece, blue body + orange accent); the wordmark "bPlugins" is the
remaining 9. Ready-to-use variants live in [`material_design/logo/`](../material_design/logo/):

| File | Wordmark | Mark | Use on |
|---|---|---|---|
| `logo-primary.svg` | `#101828` dark | full color | white / light backgrounds |
| `logo-reverse.svg` | `#FFFFFF` | full color | navy / dark backgrounds |
| `logo-mono-white.svg` | `#FFFFFF` | monochrome white | gradients, photos, busy grounds |

**The monochrome rule.** Never render both puzzle pieces the same solid color — they fuse
into a blob and the logo's geometry disappears. One-color contexts use: **body piece solid,
accent piece at 50% opacity** (`fill-opacity="0.5"`), letting the ground show through.
On brand-blue grounds a second option works: **body white, accent piece stays orange**
(used on the floor mat and card split-panels). For frosted glass, 50% = lighter frost
density — needs printed frost film, not cut vinyl.

## 2. Color

### Core palette (from theme.json)

| Token | Hex | Role |
|---|---|---|
| Brand blue | `#146EF5` | primary accent, links, icon chips |
| Accent orange | `#FF7A00` | secondary accent, elastic bands, price pills |
| Navy | `#070127` | the dark ground of the kit |
| Dev dark | `#101828` | code-themed pieces (matches wordmark color) |
| Slate | `#485781` | body/secondary text on light |
| Light slate | `#8FA3D0` | secondary text on navy |
| Ghost blue | `#F6F9FF` / `#EFF4FE` | light grounds / tint chips |
| Hairline | `#DCE4F5` | borders, rules, keylines on light |

### Gradient presets (from the theme's own gradients)

| Name | Stops | Used for |
|---|---|---|
| Blue | `#18D4FD → #0040E3` | gradient blocks |
| Orange | `#FFB460 → #E47B00` | gradient blocks |
| Violet | `#A997F7 → #856BFE` | gradient blocks |
| Green | `#34E074 → #0B8E41` | gradient blocks |
| Pink | `#FC8CAD → #F64C7F` | gradient blocks (sparingly) |
| **Spectrum** | `#146EF5 → #856BFE → #FF7A00` | the signature accent: thin bars, base strips, edge trims, ribbon dividers, photo rings |

The spectrum gradient is the kit's signature — it appears as a *thin* element (bars,
strips, pinstripes), or as a full-bleed ground only on deliberately loud pieces
(card 05 back, notebook 05).

### Pastel tints (light/"soft" variants)

`#E3EEFE` (blue) · `#FFF1E3` / `#FFF3E6` (orange) · `#EFEAFE` / `#F1EDFE` (violet) ·
`#E7F8EE` / `#E9F9EF` (green) · `#FEEBF1` / `#FEEFF4` (pink). Used for confetti, icon
chips, and the light welcome-post variants. Text on tints is always navy/slate.

### Accent coding

Rooms and awards are color-coded consistently:
door signs — Blocks/blue, Player/orange, Cube/violet, Braces/green, Note/pink;
awards — Best Idea/orange, Bug Hunter/green, Top Shipper/blue, Customer Hero/pink,
Team Player/violet.

## 3. Typography

| Context | Stack | Notes |
|---|---|---|
| Artwork (SVG) display & labels | `Helvetica Neue, Helvetica, Arial, sans-serif` | weights 500–700; uppercase labels get letter-spacing (roughly 0.15–0.3 em) |
| Code motifs | `Menlo, Consolas, monospace` | braces, PHP lines, `while ( alive )` |
| Web (Brand Kit page) | Sora (headings) + Figtree (body) via Google Fonts | web only, not in artwork |

**Print rule:** the logo is pure outlined paths and needs no fonts. Every other text
element (taglines, hashtags, names, code lines) is live `<text>` — ask the print vendor to
**convert text to outlines** before production.

## 4. Motifs

- **The six icons** — puzzle mark, 2×2 block grid, `{ }` braces, play button, iso cube,
  audio note. Stroke-based, consistent weight, never emoji. They ARE the product line
  (blocks, players, 3D). Used in: the icon-field pattern, door signs, glass decals,
  poster 05, floor mat 04.
- **Icon-field pattern** — the six icons scattered at 12–16% opacity on `#F6F9FF`, tile
  2100×2100, `patternTransform="rotate(-5) scale(…)"`. The kit's quiet texture.
- **Gradient blocks** — rounded squares (`rx ≈ 0.24 × size`), gradient fills, rotated
  ±6–14°, scattered as "building blocks" confetti. Muted opacity for calm pieces.
- **Step-and-repeat** — lockup / mark / `#bplugins` in offset rows (photozone wall,
  mug/tumbler/bottle wraps, lanyards, glass decal 03).
- **Big mark** — the mark enormous, cropped off an edge (or split across a drinkware seam
  so it rejoins when wrapped).
- **Think. Build. Ship.** — the motto; the mark serves as the period after SHIP.
  Long form: `while ( alive ) { think(); build(); ship(); }` syntax-highlighted
  (keywords `#856BFE`, identifiers `#18D4FD`, `ship()` `#FF7A00`, punctuation white).
- **Crest system** — medallion + dotted ring, laurel branches (pointed almond leaves in
  paired Vs along a bezier stem, tapering; NOT ellipses), notched ribbon, mark crown.
  Reused for the award profile frames.

## 5. Design families

The same named look repeats across mediums so any category feels like one brand:

| Family | Look |
|---|---|
| Classic / Classic White | white ground, lockup, small spectrum bar |
| Navy | `#070127` ground, reverse lockup, gradient-block accents, spectrum trim |
| Icon Field | the motif pattern + white logo pill |
| Step & Repeat | the repeating lockup/mark/hashtag grid |
| Big Mark | giant cropped mark |
| Gradient | full spectrum ground + monochrome white logo |
| Watermark | faint giant mark (4–6% opacity) behind content |
| Navy Band | vertical navy edge band with the mark + spectrum hairline |
| Split Panel | brand-blue panel (white+orange mark) beside navy/white panel |
| Think Build Ship | the motto set in heavy caps |
| Building Blocks | headline + drifting gradient blocks |
| Gradient Horizon | spectrum as a dusk glow rising from the bottom |
| Dev / Braces | `{ b }` and code lines on dev-dark |
| Light / Tint | pastel tints, navy text (soft variants) |

## 6. Production rules

- **Units:** print SVGs declare true physical size (`width="126in"` etc.). Wall/large
  pieces use 100 units/inch; cards, badges, notebooks use 1000 units/inch; A-sizes use
  10 units/mm; digital pieces are plain px.
- **Placeholders:** sample person = "Abu Hayat Polash / WordPress Developer", initials
  "AH", `hello@bplugins.com`, `+880 1712 345 678`, `ID 0042`. All plain `<text>` — swap
  per person/order.
- **Preview layers:** garment/bag/cap artwork prints on transparency; the colored ground
  is a labeled layer to delete before production (`id="shirt-preview"`, `"bag-preview"`,
  `"cap-preview"`).
- **Platform safe zones:** LinkedIn (1584×396) and X (1500×500) — avatar overlaps
  bottom-left; Facebook (820×312) — phones crop to the center; Zoom/Meet (1920×1080) —
  keep the CENTER clear for the person; roll-ups (33×80in) — bottom 8in for the cassette;
  desktop wallpapers — left edge (icons) and bottom (dock) stay quiet.
- **Material limits:** embroidery (caps) = flat colors only, no gradients; frosted vinyl =
  white shapes (50% = printed frost film); carpet mats = bold flat color, no fine detail;
  drinkware wraps put logo zones at 25% / 75% of the wrap width.
- **Bleed:** none included anywhere — ask each vendor's spec and add before ordering.
- **PNG exports** included where platforms need raster uploads: gumroad, virtual_background,
  wallpaper_desktop, linkedin_banner, x_banner, facebook_cover, crest, profile_frame
  (frames are transparent PNGs).

## 7. File inventory

| Folder | Contents | Size |
|---|---|---|
| `wallpaper/` | 10 office walls | 10.5 × 8.5 ft |
| `material_design/logo/` | 3 logo variants | vector |
| `material_design/business_card/` | 5 designs, front + back | 3.5 × 2 in |
| `material_design/envelope/` | 5 | #10, 9.5 × 4.125 in |
| `material_design/letterhead/` | 5 (matches envelopes) | A4 |
| `material_design/notebook/` | 5 covers + 2 notepad sheets | A5 |
| `material_design/id_badge/` | 5 badges + 2 lanyards | CR80 / 36 × 0.75 in |
| `material_design/door_sign/` | 5-room sign system | 10 × 4 in |
| `material_design/glass_decal/` | 5 frost bands (+ previews) | 12 × 36 in, tileable |
| `material_design/floormat/` | 5 | 3 × 5 ft |
| `material_design/rollup_banner/` | 5 | 33 × 80 in |
| `material_design/poster/` | 5-piece series | A2 |
| `material_design/sticker/` | 5 die-cuts + kiss-cut sheet (+ previews) | 2–4.5 in / US Letter |
| `material_design/tshirt/` | 5 prints + mockups | 12 × 16 in |
| `material_design/swag_bag/` | 5 tote prints | 10 × 12 in |
| `material_design/cap/` | 5 panels + mockups | 4 × 2.5 in |
| `material_design/mug/` | 5 wraps + mockups | 9 × 3.75 in |
| `material_design/tumbler/` | 5 wraps + mockups | 9.3 × 8.2 in |
| `material_design/water_bottle/` | 5 wraps + mockups | 8.5 × 5 in |
| `material_design/keychain/` | 5 charms + mockups | ~2 in |
| `material_design/crest/` | 5 award crests (+ PNGs) | 4 × 4 in |
| `material_design/profile_frame/` | 5 photo rings (+ transparent PNGs, previews) | 1200 px |
| `material_design/social_welcome/` | 10 welcome posts (5 dark, 5 light) | 1080 × 1080 |
| `material_design/linkedin_banner/` | 5 (+ PNGs) | 1584 × 396 |
| `material_design/x_banner/` | 5 (+ PNGs) | 1500 × 500 |
| `material_design/facebook_cover/` | 5 (+ PNGs) | 820 × 312 |
| `material_design/virtual_background/` | 5 (+ PNGs) | 1920 × 1080 |
| `material_design/wallpaper_desktop/` | 5 (+ PNGs) | 2560 × 1440 |
| `material_design/gumroad/` | 2 banners (+ PNGs) | 1280 × 720 / 2010 × 594 |

## 8. Extending the system

Every category is generated by a Python script in
[`design_system/generators/`](generators/). Each script extracts the logo paths from the
source SVG, defines the shared gradients/helpers, and writes the SVGs — so a new variant is
usually a few lines in the relevant `generate_*.py`. Conventions when adding anything:

1. Pick an existing **family** (section 5) before inventing a new look.
2. Reuse the shared gradient ids (`gBlue`, `gOrange`, `gViolet`, `gGreen`, `gBrand`).
3. Apply the **monochrome rule** wherever the logo lands on a single color.
4. Use literal `·` characters, not `&middot;` — HTML entities break plain SVG.
5. Render and eyeball before shipping (headless Chrome screenshots — see any generator's
   verification pattern).
6. `generators/build_preview.py` rebuilds the Brand Kit preview page (output path is set
   at the top of the script); republish it so the shared link stays current.

Still open (never produced): pens, mouse pads, hoodies, phone wallpapers, email
signature, slide template.
