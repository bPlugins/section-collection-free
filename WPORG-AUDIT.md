# Section Collection (free 2.0.19): audit against the master checklist

**Date:** 7 December 2026
**Checklist:** `WPORG-MARSET-AUDIT.md`. The **Sheet #N** numbers are rows in the closure-notice issue sheet; **G#N** are rules in the Detailed Plugin Guidelines.
**Scope:** the free plugin exactly as wordpress.org serves it today: `downloads.wordpress.org/plugin/section-collection.zip`, version 2.0.19, 13 MB unpacked. Freemius generates this free build from our premium zip. Where a fix belongs in the source, the item says where.
**Reference:** Alert Box Block 2.2.0 had most of these problems and fixed them (`alert-box-block/WPORG-AUDIT.md`). Each item below names the matching Alert Box fix where one exists.
**Pro:** these fixes apply only to the free plugin. `section-collection-pro` is hosted on our own site, not wordpress.org, so the fixes are not copied there (decided 8 December 2026).

## Where each fix goes

| Label | Meaning |
|---|---|
| ✅ **Here** | Fixable in this repo |
| 🧰 **bpl-tools** | Comes from the shared `bpl-tools` library. Fix it there; a temporary build step here is possible, as Alert Box did. |
| 🔌 **freemius-lite** | Comes from the shared `vendor/freemius-lite` SDK. Alert Box already has a fixed copy. |

---

## Summary

| # | Problem | Risk | Where | Checklist | Alert Box fix |
|---|---|---|---|---|---|
| 1 | Source code not available | 🔴 High | ✔️ **Done** (7 Dec, not released yet) | §2 · Sheet #5 · G#4 | #1 |
| 2 | Licence and Pro-unlock code ships in the free plugin | 🔴 High | ✔️ **Done** (7 Dec, not released yet): Pro moved to `section-collection-pro` | §1 · Sheet #11, #15, #16 · G#5 | #6, #7 |
| 3 | Default and preset images load from other servers (20 blocks, 145 preset images) | 🔴 High | ✔️ **Done** (7 Dec, not released yet) | §3, §10 · Sheet #3, #27 · G#8 | #2a |
| 4 | Hidden unpkg CDN fallback for Leaflet | 🔴 High | ✔️ **Done** (7 Dec, not released yet) | §3 · Sheet #6 · G#8 | – |
| 5 | No `== External services ==` section; 9 services undocumented | 🔴 High | ✔️ **Done** (7 Dec, not released yet) | §3, §9 · Sheet #10, #12, #54 · G#7 | – |
| 6 | Old freemius-lite: opt-in redirect after bulk activation, ps.w.org icon, script on every admin page | 🔴 High | ✔️ **Done** (7 Dec, not released yet): Parallax 2.6.0 copy | §3, §4, §5 · Sheet #27, #45, #41 | #2b, #3, #9, #13 |
| 7 | Admin menu position 20 (same as core "Pages") | 🟠 Medium | ✔️ **Done** (7 Dec, not released yet) | §4 · Sheet #40 | #5 |
| 8 | Dashboard CSS hides every admin notice | 🟠 Medium | ✔️ **Done** (7 Dec, not released yet) with a build step; 🧰 bpl-tools follow-up | §4 · Sheet #45 | #8 |
| 9 | Pro-lock CSS (`.labelPro`, `.bPlNotice.premium`) in the editor CSS | 🟠 Medium | ✔️ **Done** with fix 2 (temporary build step); 🧰 bpl-tools follow-up | §1 · Sheet #15 | #6 |
| 10 | Remote pages framed in wp-admin (51 demo iframes + YouTube) | 🟠 Medium | ✔️ **Done** (7 Dec, not released yet) | §3 · Sheet #35 | – |
| 11 | Google Fonts `@import` in the dashboard CSS | 🟠 Medium | ✔️ **Done** (7 Dec, not released yet) with a build step; 🧰 bpl-tools follow-up | §3 · Sheet #6 | – |
| 12 | Style values go into `<style>` without checking (52 of 60 blocks) | 🟠 Medium | ✔️ **Done** (7 Dec, not released yet) with a shared `cssSafe.js`; 🧰 bpl-tools follow-up | §5 · Sheet #47 | #11 |
| 13 | 694 JS strings without a text domain; editor and dashboard scripts have no translations | 🟠 Medium | ✔️ **Done** (7 Dec, not released yet) with a build step; 🧰 bpl-tools follow-up | §7 · Sheet #30 | #12 |
| 14 | No ABSPATH guard in 66 generated `*.asset.php` files | 🟠 Medium | ✔️ **Done** (8 Dec, not released yet) with a build step | §5 · Sheet #41 | #13 |
| 15 | Red "Get Pro Now and Save 45%" link on the Plugins page | 🟠 Medium | ✔️ **Done** (8 Dec, not released yet) with the BFCM cleanup | §4 · Sheet #45 | – |
| 16 | Readme claims Block Directory install; tags repeat "block" | 🟠 Medium | ✔️ **Done** (8 Dec, not released yet) | §6, §9 · G#12 | – |
| 17 | Unused, outdated libraries shipped (jQuery Validation 1.12.0 from 2014, Plyr) | 🟠 Medium | ✔️ **Done** (8 Dec, not released yet) | §8 · Sheet #34 | #14 |
| 18 | 15 blocks use namespaces that aren't ours (8 in `b-blocks/`, the bBlocks plugin's) | 🟡 Low | ⚠️ Keep (renaming breaks saved pages); document | §6 · Block guidelines | – |
| 19 | Preset buttons link to third-party sites (tastewp.com, wp-gb.com, unminify2.com) | 🟡 Low | ✔️ **Done** (8 Dec, not released yet): presets and `block.json` defaults | §10 · G#10 | – |
| 20 | Google Fonts loaded by default in six blocks (found during fix 5) | 🟠 Medium | ✔️ **Done** (8 Dec, not released yet): fonts bundled locally | §3 · G#7 | – |
| 21 | 167 JS strings use a wrong text domain (`textdomain`, `b-block`, `b-pricing-table` …) (found during fix 13) | 🟡 Low | ✔️ **Done** (8 Dec, not released yet; approved by the user) | §7 | – |

**Count:** 19 items: 6 🔴, 11 🟠, 2 🟡. Items 1–6 are the ones that close plugins. Items 8, 9, 11, 12 and 13 come from bpl-tools; Alert Box already built temporary fixes for them that can be copied.

---

## 🔴 High risk

### 1. Source code not available
- **Problem:**
  - The zip has no `src/`, `package.json`, `package-lock.json` or `webpack.config.js`; `bin/plugin-zip.sh` excludes them on purpose.
  - The readme has no `== Source code ==` section.
  - The GitHub repo `bPlugins/section-collection` is **private**.
  - The shipped JS is about 12 MB of minified webpack output with no way to rebuild it.
  - This matches the sheet's wording word for word (Sheet #5).
- **Extra catch:**
  - `src/` imports `../bpl-tools`, so the source alone can't be built.
  - `npm run build` also runs `bin/bundle-leaflet.js`, so `bin/` is needed as well.
- **Fix (as Alert Box #1):**
  - Ship `src/`, `bin/bundle-leaflet.js`, `bin/json-object-loader.js`, `package.json`, `package-lock.json` and `webpack.config.js`.
  - Add a `== Source code ==` section with the build steps and the public `bPlugins/bpl-tools` repo pinned to a commit.
  - Run the clean-room rebuild check from §2 (byte-identical `build/`).
  - Make sure nothing Pro-only in `src/pro/` reaches the free zip. Freemius strips `@fs_premium_only` paths; confirm `src/pro` is on that list too.
- **Files:** `bin/plugin-zip.sh`, `readme.txt`, `section-collection.php` (`@fs_premium_only` header), `webpack.config.js`
- **What was done (7 December 2026):**
  - **Zip script (`bin/plugin-zip.sh`):**
    - It now uses an **allowlist**. Only the plugin file, readme, `assets`, `build`, `includes`, `languages`, `public`, `vendor`, `src`, `bin/bundle-leaflet.js`, `bin/json-object-loader.js`, `package.json`, `package-lock.json` and `webpack.config.js` ship.
    - The old exclude list would have shipped the untracked 13 MB `bp_design_system/` folder, plus `demo-images/` and `email-marketing/`.
    - `*.md`, `*.map` and hidden files are dropped inside the shipped folders too.
    - The script fails if a `freemius-config*`, `gulpfile.js`, `.env*`, `node_modules` or a Freemius secret key (`sk_…`) gets in, or if the source files are missing.
  - **Free source builds without `src/pro`:** the free dashboard imported the icons of 15 Pro blocks straight from `src/pro/…/utils/icons.js`, which Freemius strips, so the free source didn't build.
    - Each icon now lives in `src/utils/proBlockIcons/<slug>.js`.
    - The Pro block's `icons.js` re-exports it, so the Pro build is byte-identical.
    - `webpack.config.js` adds the `pro/index` entry only when `src/pro/index.js` exists.
  - **bpl-tools without its own `node_modules`:** the 2.0.19 build took some packages from the local `bpl-tools/node_modules`, which a clean checkout doesn't have.
    - A webpack rule now resolves packages for files inside `../bpl-tools` from this plugin's `node_modules` only.
    - The packages it needs were added at the exact versions the 2.0.19 build used: `@dnd-kit/core` 6.3.1, `sortable` 10.0.0, `utilities` 3.2.2, `modifiers` 9.0.0, `react-ace` 15.0.0, `ace-builds` 1.45.2.
    - bpl-tools uses immer 11 while our own code uses immer 10, so bpl-tools' `immer` points at `immer-bpl` (an npm alias for immer 11.2.14).
    - Two packages bpl-tools lists but never bundles were left out: `react-sortable-hoc` (its peer range stops at React 17) and `select-pure`.
  - **`package.json`:**
    - The ESLint config moved here from `.eslintrc.js`. Hidden files never ship, and webpack runs ESLint during the build.
    - The licence is now `GPL-3.0-or-later` (was `ISC`); author bPlugins; a real description.
  - **Readme:** new `== Source code ==` section with the bpl-tools link pinned to commit `4f63ee38fec0034621560829b70966cdf3fb2592` and the build steps (`npm ci`, `npm run build`).
- **Verified:**
  - **The build output didn't change:**
    - The new local build is byte-identical to the 2.0.19 build for every file except `index.js` and `admin-dashboard.js`.
    - `index.js` differs only in one internal module number; its content is the same.
    - `admin-dashboard.js` is 7 KB smaller because it no longer carries the unused Pro icons that came along with each `blockIcon`.
    - `build/pro` is byte-identical.
  - **Clean room:**
    - The new zip, with the `@fs_premium_only` paths removed as Freemius does, was placed next to a fresh `git clone` of public bpl-tools at the pinned commit.
    - `npm ci` and `npm run build`, with the old `build/` deleted first, gave 327 of 327 files byte-identical to the shipped `build/`, with 0 build errors.
  - **Smoke test** (temporary admin user, deleted afterwards): the dashboard Home, Blocks, Pro Sections and Pricing pages load with no JS errors, and the Pro icons render. The editor registers all 60 free blocks; FAQ, Gallery, Lead Quiz and About Us insert as valid blocks with no errors.
  - The zip is 7.5 MB with Pro; the free build Freemius makes from it is smaller.
- **Still to do:** release it. Bump the version, add the changelog in `readme.txt` and in `src/admin/Dashboard/utils/changeLog.js`. Since item 2 the free zip from `bin/plugin-zip.sh` goes to wordpress.org SVN directly (no Freemius stripping). Plugin Check (§ "Not run yet") should then pass the hidden-files check too.
- **For bpl-tools (team), the same as Alert Box:** commit a `package-lock.json` and fix the ERESOLVE conflict, so the library can be installed on its own.
- **Update (8 December 2026, user request to shrink the zip):** `package-lock.json` (803 KB, about 200 KB in the zip) no longer ships. `src`, `package.json`, `webpack.config.js` and the helpers in `bin` and `build-tools` still do, which meets the source rule; the readme now says `npm install` instead of `npm ci`. A rebuild may pick newer package versions than the release used, so it is no longer guaranteed byte-identical. Also removed: three default images that were the same photo saved twice (references pointed to the remaining copy).

### 2. Licence and Pro-unlock code ships in the free plugin
- **Problem:** the free build contains code that only runs with a licence or a purchase:
  - **Purchase checks:** `section-collection.php` lines 107–180, `sc_can_use_pro()` and `sc_can_use_section()`. They check for an all-access licence and for individually bought Freemius add-ons (`get_addon_instance`, `get_account_addons`).
  - **Licence data in the dashboard:** `includes/Dashboard.php` lines 101–150 pass `isPremium`, `canUsePro`, `hasPro`, `licenseActiveNonce` and `proAccess` (owned add-ons) to the dashboard. `getProAccess()` reads the add-ons the site has bought.
  - **Licence screen:** `build/admin-dashboard.js` contains a full licence activation screen ("License key", "Activate License", "Change your license key", "License verified"). It also has a Pro Blocks grid that marks cards `isUnlocked` once an add-on is bought.
  - **`isPremium` branches:** `admin-dashboard.js` 16, `index.js` 5, `template-library.js` 4. The checklist says any count above 0 is a problem, even code that never runs.
  - **Template Library:** `section-collection.php` line 405 passes `isPremium` to it.
- **Why it matters:** the sheet flags licence activation and Pro branches in free builds (Sheet #11, #15, #16). G#5 says free plugins must not contain code that is locked behind payment.
- **Fix:**
  - Move `sc_can_use_section()`, `getProAccess()`, the licence nonce and the Activation page into Pro-only files, marked `@fs_premium_only` or under `includes/pro/`. In free, `sc_can_use_pro()` can simply return `apply_filters( 'sc_can_use_pro', false )`; keep the filter name, because user code depends on it.
  - Build the dashboard's Activation page and Pro unlock logic into a Pro-only bundle (for example `build/pro/admin.js`) so they are not in the free `admin-dashboard.js`.
  - Strip `isPremium` from the shared bpl-tools code at build time, as Alert Box did with `strip-premium-loader.js`.
  - Keep a separate "More in Pro" gallery only if it says Pro is a **separate plugin** and never changes free blocks.
- **Files:** `section-collection.php`, `includes/Dashboard.php`, `src/admin/…` (Activation, Pro Blocks), `webpack.config.js`
- **What was done (7 December 2026), the Alert Box model:**
  - **Two repositories now:**
    - `section-collection` (this one) is the **free plugin only**. It goes to wordpress.org SVN as is; nothing in it is stripped by Freemius any more.
    - `../section-collection-pro` is a full copy of the plugin before this change (git history, all Pro code, `vendor/freemius`, `freemius-config.json`). It is the premium build that is deployed to Freemius, same product id 32173. Its remote is still the free repo, renamed to `free-origin`; it needs its own GitHub repo, like `alert-box-block-pro`.
  - **Removed from the free repo:** `src/pro` (298 files), `build/pro` (113), `includes/pro/pro-blocks.php`, `includes/fs.php`, `includes/LicenseActivation.php` and `vendor/freemius` (the full SDK, 200 files). The `@fs_premium_only` / `@fs_free_only` header is gone.
  - **`section-collection.php`:**
    - `sc_can_use_pro()` and `sc_can_use_section()` stay defined, because site code may call them, but only return `apply_filters( …, false )`. No licence or add-on checks.
    - Freemius lite is loaded directly; there is no full-SDK branch and no `BPSC_HAS_PRO`.
    - The "two copies active" guard no longer looks for `vendor/freemius`; a second copy simply deactivates itself.
    - The Template Library no longer gets `isPremium`.
  - **`includes/Dashboard.php`:** `isPremium`, `canUsePro`, `hasPro`, `licenseActiveNonce`, `proAccess` and `getProAccess()` are gone. The dashboard gets only version, nonce and folder URL.
  - **Dashboard JS:**
    - No Activation route, nav item or import; no `isPremium`/`hasPro`/`canUsePro` branches; no "Pro Plan / Free Plan" badge; no Pro Blocks category on the Blocks page.
    - The Pro Sections page is now a plain catalog: "available in Section Collection Pro, a separate plugin", a checkout button and Live Demo links. No unlocked/owned state. `proBlocks.json` keeps only name, title, description and demo; the "Unlocks … after license activation" sentence is gone from 19 descriptions.
    - Template Library: no `isPremium`; Pro templates just show a "Pro" label (they are bBlocks templates).
    - The unused `premiumBlocks` / `isBlockEnabled` (`vgbpipecheck`) and the unused `BControlPro` wrapper `renderComponentControl` were deleted from `src/Components/Common/utils/functions.js`.
  - **Build steps (`webpack.config.js`):**
    - `build-tools/strip-premium-loader.js` (copied from Alert Box) turns `isPremium` into `false` in bpl-tools, `src/admin` and `src/backend`. `bpl-tools/Advanced` is left out on purpose: there `isPremium` is only a feature switch, and the Ticker block passes `true` so free users keep motion, transform and mask. Leaving it in would take those features away.
    - `StripProLockCSS` drops `.labelPro`, `.bplProIdentifier`, `.bPlProBadge` and `.bPlNotice.premium` selectors from the built CSS (item 9).
    - The `pro/index` entry is gone. The zip script ships `build-tools/strip-premium-loader.js` with the source.
  - **BFCM code** (`Deal.php`, `BFCMCamping.php`) no longer calls `sc_fs()->can_use_premium_code()`. The whole sale code goes after the campaign anyway.
- **Verified:**
  - **Built files:** `admin-dashboard.js` and `template-library.js` have 0 `isPremium`, `canUsePro`, `hasPro`, Activation or "Pro Plan". The remaining "licenses" hits are the checkout seat counts on the Pricing and Black Friday pages. `index.js` keeps 5 `isPremium` from `bpl-tools/Advanced` (see above). No CSS file has a Pro-lock selector.
  - **PHP:** every file passes `php -l`; no `sc_fs()->`, `can_use_premium_code` or `get_account_addons` left.
  - **Clean room:** new zip + fresh bpl-tools clone at the pinned commit → `npm ci` + `npm run build` = 327 of 327 files byte-identical, 0 errors.
  - **Smoke test** (temporary admin, deleted): dashboard Home, Sections (60), Pro Sections and Pricing load with no JS errors; the editor registers all 60 free blocks and inserted blocks are valid.
  - **Pro copy:** `npm ci` + `npm run build` in `section-collection-pro` gives a `build/` byte-identical to its previous build (all 23 Pro build folders).
- **Still to do:**
  - Create the Pro GitHub repo and push `section-collection-pro` to it.
  - Release flow: free → wordpress.org SVN (like Alert Box's RELEASE.md); Pro → Freemius from `section-collection-pro`. WordPress.org fixes are not copied to Pro (see the note at the top).
  - Users who installed the Freemius-made free build from wordpress.org get the new free build as a normal update; Pro users keep getting Pro from Freemius.
- **For bpl-tools (team):** ship the dashboard components without `isPremium` branches for free plugins, so the loader can go.

### 3. Default and preset images load from other servers
- **Problem:** inserting a block shows pictures from servers we don't control, on the front end too.
  - **20 of 61 blocks** have remote default images in `block.json` or `render.php`:
    - templates.bplugins.com: 16 blocks
    - i.ibb.co: 4
    - images.pexels.com: 5
    - i.pravatar.cc, images.unsplash.com, i.imgur.com, picsum.photos: 1 each
  - The 20 blocks are: about-us, call-to-actions, fancy-image-box, feature-details, feature-overview, filterable-showcase, flip-box, floating-image, gallery, hero, image-comparison, info-grid, info-list, slider, storytelling, team, testimonial, ticker, timeline and video-showcase.
  - The style presets in `build/index.js` add **145 more remote image URLs**. They include placebeard.it, plus.unsplash.com and pixellyo.com.
  - `build/about-us/render.php` lines 5–10 rewrite old pixellyo.com images to templates.bplugins.com, so they are still remote.
  - In the dashboard, the pricing logo is `https://ps.w.org/section-collection/assets/icon-128x128.png` (`admin-dashboard.js`).
  - Plugin Check reported this before (`pluginproblem.md`, `OffloadedContent` errors).
- **Why it matters:** offloading images is disallowed (G#8; Sheet #3, #27). It's also a privacy and reliability problem: the pixellyo images already broke once (2.0.15).
- **Fix (as Alert Box #2a):**
  - Bundle every default and preset picture in the plugin, re-encoded as WebP at about twice the display size, and point `block.json`, `render.php` and the presets at `BPSC_DIR_URL`. For JS, use `window.bpscAssetsUrl`, which already exists.
  - Bundle the dashboard logo too.
  - Make the zip script fail when JS, CSS or PHP loads an image from a remote host.
  - Watch the size: the zip is about 3.2 MB today. Expect about 1–3 MB more; keep one copy per image.
- **Files:** `src/blocks/*/block.json`, `src/blocks/*/render.php`, the preset files in `src/`, `src/admin/…` (pricing logo), `assets/images/`, `bin/plugin-zip.sh`
- **What was done (7 December 2026):**
  - **165 remote addresses found** in `src/` (more than the first count: avatars, picsum and Unsplash links have no file extension). Hosts: templates.bplugins.com 56, i.pravatar.cc 28, images.pexels.com 23, i.ibb.co(.com) 26, picsum.photos 12, Unsplash 10, pixellyo.com 5, hub.liquid-themes.com 2, i.imgur.com, placebeard.it and ps.w.org 1 each. Plus one default **video** (`flower.mp4`, Video Showcase) on templates.bplugins.com.
  - **Bundled:** 148 pictures in `assets/images/defaults/`, WebP, quality 60, longest side at most 800 px for wide pictures and 600 px for portrait/square ones (13.7 MB of originals → 1.8 MB). Same picture = one file. The video is re-encoded to 854×480 without its silent audio track, 105 KB (was 1.1 MB) in `assets/videos/flower.mp4`. The 2.0.15 copies (ticker stars, team card shape, testimonial glow) are reused, not duplicated.
  - **Gone or broken at the source, replaced:** the About Us "Style One" preview thumbnail (i.ibb.co returns 503) was recreated from a screenshot of that style. Two Team photos that were already broken (pixellyo.com 404, placebeard.it dead) now use team photos from the same set.
  - **How the URLs are built** (`src/utils/assets.js`):
    - JS presets call `assetUrl( 'images/defaults/…' )`, based on `window.bpscAssetsUrl` (already printed by PHP in the editor).
    - `block.json` defaults/examples and the JSON style presets (`theme.json`) hold `bpsc-asset:images/defaults/…`. PHP resolves it in `versionBlockAssets()` (`block_type_metadata`); the editor resolves it in a `blocks.registerBlockType` filter and with `resolveAssets()` where a `theme.json` is imported. The token is replaced inside longer strings too, because some presets store block markup as a JSON string.
    - Every affected block except Masonry renders with `render.php`, so new defaults don't invalidate saved blocks. Masonry's remote pictures were only in its inserter `example` (its default is an empty list), so no deprecation was needed.
  - `about-us/render.php`: the 2.0.15 fix for pages that saved the dead pixellyo.com pictures now points at the bundled copies instead of templates.bplugins.com.
  - **Dashboard pricing logo:** `assets/logo.svg` instead of ps.w.org.
  - **Zip guard:** `bin/plugin-zip.sh` fails if `build/`, `includes/` or the main file contains a remote picture or video address. Allowed: `render.php` lines that turn an old saved address into the bundled copy (`'old' => local` / `=== $value`), since pages saved before may still hold those addresses.
  - Not changed on purpose: pages that **already saved** a preset keep the address they saved (that is the site's own content). Only the 2.0.15 migration lists stay as they were.
- **Verified:**
  - Built files: no remote picture/video address left except the `render.php` migration keys; every `assetUrl`/`bpsc-asset:` path exists in `assets/` and every bundled file is used.
  - **Browser** (temporary admin and draft, both deleted): all 26 affected blocks inserted in the editor (all valid), saved, then opened on the front end. 211 picture/video requests: **0 to another server, 0 broken**, 0 JS errors; 98 different bundled files used. Video Showcase shows its bundled poster.
  - **Style presets:** every toolbar style of About Us (4), CTA (3), FAQ (3), Info List (4), Pricing Table (2), Team (3), Testimonials (3) and Ticker (3) applied: 0 remote or broken requests, and no remote address or unresolved token left in the block's attributes.
  - **Clean room:** new zip + the pinned bpl-tools → `npm ci` + `npm run build` = 327 of 327 files byte-identical, 0 errors.
- **Cost:** the zip grows from 4.9 MB to 6.7 MB (pictures 1.8 MB, video 0.1 MB). The rest of the zip is code: build/index.js 0.8 MB compressed (about 0.2 MB of it is the Ace code editor from bpl-tools), the bpl-tools icon packs 0.75 MB, src/ 1.4 MB (source required by wordpress.org), package-lock.json 0.2 MB (keeps the clean-room build byte-identical).
- **Still to do:** Remove templates.bplugins.com from the External services list only for pictures; the Template Library still uses it (item 5).

### 4. Hidden unpkg CDN fallback for Leaflet
- **Problem:**
  - `section-collection.php` lines 457–517 load Leaflet from `https://unpkg.com/leaflet@1.9.4/` when the bundled copy is missing: a `<script>` printed in the footer, and an `@import` into the editor iframe.
  - The code comments say the URL is kept out of `wp_enqueue_*` so the check won't see it ("so no asset is offloaded by the plugin").
  - Leaflet is bundled in `assets/leaflet/`, so the fallback never runs in a normal install.
- **Why it matters:**
  - CDN scripts are disallowed (G#8, Sheet #6).
  - Code written to get past the checker reads as bad faith to a reviewer and can cause trouble for every bPlugins plugin.
- **Fix:** delete `printLeafletFallback()` and the `@import` fallback. If the bundled file is missing, the Map block should show a short message, not load a CDN.
- **Files:** `section-collection.php`, `bin/plugin-zip.sh`
- **What was done (7 December 2026):**
  - Deleted `printLeafletFallback()` (the footer `<script>` that loaded unpkg), the `$has_local` check that hooked it, and the `@import url('https://unpkg.com/…')` branch in `addLeafletEditorIframeStyle()`. Leaflet now loads only from `assets/leaflet/`.
  - No message was added for a missing Leaflet: the bundled copy always ships, so it can only be missing on a broken install, and in the editor a check could flash before Leaflet loads. The Map block then just stays empty, with no error.
  - **Zip guard:** `bin/plugin-zip.sh` fails if `build/`, `includes/`, `public/` or the main file contains `unpkg.com` or `cdn.jsdelivr.net`. (`cdnjs` appears once in `build/index.js`, inside the bundled Ace editor's HTML snippet text; it never loads, so it isn't checked.)
- **Verified:**
  - `php -l` clean; zip builds with the new guard.
  - **Browser** (temporary admin and drafts, all deleted): Map Section inserted, saved and opened. Editor 14 map tiles and front end 12 tiles loaded, Leaflet from `assets/leaflet/` only, 0 JS errors.
  - With `assets/leaflet/` hidden for the test: **0 CDN requests**, 0 JS errors, map area empty. Folder restored afterwards.

### 5. No `== External services ==` section; 9 services undocumented
- **Problem:** the readme has a Privacy section about form data, but nothing about the outside services the plugin contacts:

  | Service | What it does | Where |
  |---|---|---|
  | templates.bplugins.com | Template Library: lists templates and imports their images into the media library | `includes/Templates/Templates.php:22`, `includes/Templates/Image.php:140` |
  | api.bplugins.com | Dashboard pricing and sale data; freemius-lite opt-in data | `build/admin-dashboard.js`, `vendor/freemius-lite/inc/Base/Freemius_Lite.php:7`, `FSActivate.php:6` |
  | wp.freemius.com | freemius-lite opt-in form | `FSActivate.php:7` |
  | api.wordpress.org | Dashboard lists other bPlugins plugins (also `plugins_api` in `Dashboard.php:207`) | `build/admin-dashboard.js` |
  | sectionswp.com | Live demos framed in the dashboard (see 10) | `build/admin-dashboard.js` |
  | YouTube (youtube-nocookie.com) | Dashboard walkthrough video; Video Showcase block | `build/admin-dashboard.js`, `build/video-showcase-section/view.js` |
  | Vimeo | Video Showcase block | `build/index.js`, `build/video-showcase-section/view.js` |
  | OpenStreetMap, ArcGIS, OpenTopoMap tiles | Map block | `build/map-section/view.js` |
  | Google Fonts | Fonts the user picks in typography controls (front end) | 50+ `view.js` files |

- **Why it matters:** every service needs what is sent, when, and links to its terms and privacy policy (G#7; Sheet #10, #12, #54).
- **Fix:** add `== External services ==` with one entry per service, including the terms and privacy links. Removing a service (for example the dashboard price fetch, the iframes or the ps.w.org logo) also removes its entry.
- **Files:** `readme.txt`
- **What was done (7 December 2026):**
  - Re-scanned the current code (after fixes 2–4) instead of trusting the list above. Changes since the audit: no more remote pictures (fix 3) or unpkg (fix 4); the `public/` Plyr and jQuery Validation files mention cdn.plyr.io, YouTube, Vimeo and ad servers, but nothing loads them (item 17), so they are not services.
  - **New finding, confirmed in the browser:** six blocks load Google Fonts **by default**, before anyone picks a font. Call to Action, FAQ, Info List and Pricing Table have `Manrope`/`Archivo` as block.json defaults; About Us and Team have a hard-coded `@import` of Plus Jakarta Sans / Inter / Open Sans in their stylesheet. Test: those four blocks inserted with defaults → the front end requested fonts.googleapis.com and fonts.gstatic.com. Logged as item 20.
  - Added `== External services ==` to `readme.txt` (before Privacy), one entry per service with what is sent, when, and terms/privacy links: Google Fonts (incl. the six default-font blocks and the dashboard), map tiles (OpenStreetMap, Esri, OpenTopoMap), YouTube and Vimeo (Video Showcase, loaded on click; dashboard video), newsletter providers (External provider mode), Template Library (templates.bplugins.com: category, search words, page; image download on import; WordPress adds the site address), bPlugins product API, usage-data opt-in (api.bplugins.com, wp.freemius.com, ps.w.org icon), Freemius checkout, WordPress.org, sectionswp.com demos (frame loads only after a card is clicked).
  - Wording follows Parallax Section's readme, so the bPlugins entries read the same in every plugin.
- **Verified:** every entry traced to code: `includes/Templates/Templates.php`, `includes/Templates/Image.php`, `includes/Dashboard.php` (`plugins_api`), `vendor/freemius-lite/inc/Base/{Freemius_Lite,FSActivate}.php` (fields sent, tracking only after opt-in), `src/map-section/utils/options.js`, `src/video-showcase-section/…/VideoShowcaseSection.js` (iframe only while the popup is open), `src/admin/Components/Welcome.js` (video on click), bpl-tools `Admin/Demos` (iframe on card click), `includes/GetCSS.php` + `build/*/view.css` (fonts). Gravatar requests seen in the test come from WordPress core (admin bar), not the plugin.
- **Keep in sync:** when items 6, 10, 11 or 20 remove a service (ps.w.org icon, framed demos, dashboard fonts, default fonts), update its entry.

### 6. Old freemius-lite copy (the bugs Alert Box already fixed)
- **Problem:** `vendor/freemius-lite` is the old, unfixed SDK. Compared with Alert Box's fixed copy, 8 files differ and the `assets/` folder is missing.
  - **Redirect after activation (🔴, Sheet #45):** `FSActivate.php:251–259`. On the first admin page after activation, `admin_head` prints a JavaScript redirect to the opt-in page, even after a bulk activation, a network activation or an update.
  - **Remote icon (🔴, Sheet #27):** `build/opt-in-form.js` loads the plugin icon from `ps.w.org`.
  - **Script everywhere (🟠):** `FSActivate.php:300` enqueues `admin-notice.js` on **every** admin page. It also prints an empty notice placeholder on every admin page.
  - **No ABSPATH (🟠, Sheet #41):** 7 SDK files: `start.php`, `index.php`, the 3 `inc/Base/*.php` and 2 `build/*.asset.php`.
- **Fix:** copy Alert Box's fixed `vendor/freemius-lite`, including `assets/connect.svg`, and pass the plugin's own icon (`assets/logo.svg`) in `includes/fs-lite.php` as `'icon'`. Then test a single activation, a bulk activation, skip and opt-in. Alternatively pause freemius-lite in the free build, as Alert Box 2.2.0 did.
- **Files:** `vendor/freemius-lite/`, `includes/fs-lite.php`
- **What was done (7 December 2026):**
  - Replaced `vendor/freemius-lite` with Parallax Section 2.6.0's copy (the same as Alert Box's, plus a translatable Opt In/Opt Out label). The one plugin-specific line, that label's text domain, now says `section-collection`. The stray `inc/.DS_Store` is gone.
  - `includes/fs-lite.php` passes `'icon' => BPSC_DIR_URL . 'assets/logo.svg'`, so the opt-in screen shows the bundled logo instead of loading one from ps.w.org.
  - The zip script's remote-media check now covers `vendor/` too.
- **Verified** (local site; temporary admin; other plugins taken off the active list for the test by editing the option directly, then restored exactly; opt-in data backed up and restored; a temporary empty plugin for the bulk test, deleted afterwards):
  - `php -l` clean on all SDK files; all 9 SDK PHP files have an ABSPATH guard.
  - **Single activation:** lands on `admin.php?page=section-collection-opt-in` once; the next admin page loads normally (no second redirect).
  - **Bulk activation** (two plugins): stays on the Plugins page, and the next page doesn't redirect either.
  - **Other admin pages** (`edit.php`): no SDK script, no empty notice placeholder.
  - Opt-in screen: icons from `assets/logo.svg` and the SDK's `assets/connect.svg`; no ps.w.org request; Skip / Allow & Continue shown; 0 JS errors. Allow & Continue was **not** clicked (it would send this site's details to bPlugins and Freemius).
  - The zip builds with the extended check.
- **Found while testing, not changed (same in Parallax and Alert Box):**
  - **Skip isn't remembered.** The Skip button is a plain link to the dashboard; it never calls the SDK's save handler, so "skipped" is not stored. After a Skip, every later *single* activation by an admin shows the opt-in screen once more. Not a loop, and never on bulk/network/WP-CLI activation. Fix (in all three plugins): store a "shown once" flag when the redirect happens, and check it in `has_answered_opt_in()`.
  - **Shared names (fixed 7 December 2026, in Section Collection, Parallax Section and Alert Box):** every bPlugins plugin shipped freemius-lite with the same class, function, constant, AJAX action and script names, and the first copy loaded served every plugin. On this site Advance Custom HTML's old copy ran for Section Collection. Worse, the shared `fs_init` save action saved one plugin's opt-in answer under another; reproduced: a save sent from Section Collection's opt-in screen landed under `advance-custom-html`.
    - **Fix:** `bin/scope-fs-lite.js` (same script in all three plugins) renames everything shared with a plugin prefix (`bpsc` / `BPSC_` here; `psb` in Parallax, `alertboxblock` in Alert Box, where the SDK stays paused): classes, `fs_lite_dynamic_init`, `FS_LITE_*` constants, the `fs_init` action (PHP and compiled JS), the `bsdk-*` script/style handles, and the JS form handler. `includes/fs-lite.php` calls `bpsc_fs_lite_dynamic_init()`. Re-run on every SDK update (see `BUILD-RELEASE.md`).
    - **Also fixed, uninstall:** older copies stored `['FSActivate', '_uninstall_plugin']`, a non-static method, so deleting the plugin on an opted-in site ended in a fatal error (reproduced: "non-static method FSActivate::_uninstall_plugin() cannot be called statically"). The scoped copy stores `[BPSC_FSActivate, 'uninstall_hook']` (static, forwards to the instance) and replaces the old entry on the next admin page load; Section Collection's own `BPSCEntries::uninstall` entry is never touched.
    - **Verified** with Advance Custom HTML (old SDK, loads first), Print Page, Parallax and Section Collection all active: each scoped plugin runs its own classes and has its own save action (`wp_ajax_bpsc_fs_init` → `BPSC_FSActivate` only); Section Collection's single activation opens its own opt-in screen with its own scripts and icon; its save lands under `section-collection` only; Parallax's opt-in screen renders its own form; no SDK script from the scoped copies on `edit.php`; no ps.w.org or unpkg request; 0 JS errors. Uninstall: the new callback runs cleanly; a planted old entry was repaired on one admin load. All options restored afterwards. Section Collection and Parallax zips build.
    - **Still open:** Advance Custom HTML and Print Page still ship the old, unscoped SDK. They still share `fs_init` with each other (both register it here) until they get the scoped copy too.

---

## 🟠 Medium risk

### 7. Admin menu position 20
- **Problem:** `includes/Dashboard.php:57` uses `add_menu_page( …, 20 )`, which is core's "Pages" position (Sheet #40).
- **Fix:** leave the position out (the menu then goes at the bottom), or use an unused decimal such as `'58.7'`.
- **What was done (7 December 2026):** `includes/Dashboard.php` now passes `'58.7'`: a decimal string in the free space between Comments and the separator above Appearance, so the menu stays with the content menus and no longer collides with Pages.
- **Verified:** `php -l` clean; the admin menu built on the local site (with WooCommerce, Alert Box, Parallax and Print Page active) lists Section Collection last in the content group, directly above the separator and Appearance; Pages is untouched.

### 8. Dashboard CSS hides every admin notice
- **Problem:** `build/admin-dashboard.css` contains `.fs-notice, .fs_notice_board, .notice, … { display:none !important }`. On our dashboard this hides notices from WordPress and other plugins too. It comes from bpl-tools `Admin/style.scss` (Sheet #45).
- **Fix:** strip the rule at build time, as Alert Box did (`HIDE_NOTICES_SELECTOR`). Hide only our own Freemius notices if needed.
- **What was done (7 December 2026):** `webpack.config.js`: the existing `StripProLockCSS` build step (fix 2) now also drops the exact, unscoped selectors `.notice`, `.fs-notice`, `.fs-has-title`, `.fs_notice_board`, `div.fs-notice.promotion|success|updated` (`HIDE_NOTICES_SELECTOR`, same as Alert Box). Notice styling scoped inside the dashboard is kept. The step now rewrites a CSS file only when it actually removed something.
- **Verified:** build clean; compared with the previous build, only `admin-dashboard.css` (−278 bytes: exactly that one rule) and its `.asset.php` hash changed. Browser (temporary admin + a temporary must-use plugin printing a sample notice, both deleted): the notice is visible at the top of the Dashboard, Blocks and Pricing screens, layout intact, 0 JS errors. Zip builds.
- **Still to do:** fix it in bpl-tools `Admin/style.scss` so the build step can go.

### 9. Pro-lock CSS in the editor
- **Problem:** `build/index.css` has `.labelPro` and `.bPlNotice.premium` rules from bpl-tools. The rules aren't used by the free JS, but the checklist treats any match as a problem (Sheet #15).
- **Fix:** strip them at build time (`StripSelectors` in `webpack.config.js`, as Alert Box #6).
- **Done (7 December 2026, with item 2):** `StripProLockCSS` in `webpack.config.js` removes these selectors; no built CSS file contains them now.

### 10. Remote pages framed in wp-admin
- **Problem:**
  - The dashboard shows 51 live demos by putting `https://sectionswp.com/demo/…` in an `<iframe>` (`build/admin-dashboard.js`, `type:"iframe"`).
  - It also embeds a YouTube walkthrough in an iframe.
  - The checklist says to prefer a link that opens in a new tab over framing remote pages in wp-admin.
- **Fix:** turn "View demo" into a link with `target="_blank" rel="noopener"`. Replace the video iframe with a thumbnail (`assets/welcome-video.jpg` is already bundled) that opens YouTube in a new tab.
- **Files:** `src/admin/…` (demo modal, video modal), `src/admin/Dashboard/utils/blocks.js`
- **What was done (7 December 2026):**
  - **Demos page:** new `src/admin/Dashboard/Pages/Demos/Demos.js`, a copy of bpl-tools `Admin/Demos` (bpl-tools not edited) with the same search, category chips and card look, but every card is an `<a target="_blank" rel="noopener noreferrer">` to the demo on sectionswp.com. No modal, no `<iframe>`. `Dashboard.js` routes `#/demos` to it. Strings now use the `section-collection` text domain; the `dangerouslySetInnerHTML` icon branch was dropped (no category has an icon). The unused `type: 'iframe'` was removed from the 51 demo entries in `utils/data.js`.
  - **Welcome video:** the play button on the banner (`assets/welcome-video.jpg`) is now a link that opens the YouTube video in a new tab. The YouTube `<iframe>` modal and its embed-URL helper are gone; the modal remains only for a bundled video file (not used today).
  - `readme.txt` External services: the YouTube and sectionswp.com entries now say they are links that open in a new tab.
- **Verified:** build clean; `build/admin-dashboard.js` has no `youtube-nocookie` and no framed demos. The only `iframe` left in it is the Freemius checkout overlay, opened by a Buy button (documented in External services). Browser (temporary admin, deleted): Demos page shows 51 cards, all new-tab links to `https://sectionswp.com/…`; search "pricing" gives 3, a category chip filters (9 in Features & Services), clicking a card opens a new tab; 0 iframes on the page, 0 requests from frames, 0 JS errors; Welcome play button = link to `https://youtu.be/…` in a new tab. Screenshots match the previous look.

### 11. Google Fonts `@import` in the dashboard CSS
- **Problem:** `build/admin-dashboard.css` starts with `@import url(https://fonts.googleapis.com/css2?family=Lato…)`, which loads a Google font in wp-admin without the user choosing it.
- **Fix:** strip it at build time (`StripRemoteFontImports`), or bundle Lato as woff2. Fonts the user picks for the front end are fine once documented (see 5).
- **What was done (7 December 2026):** `webpack.config.js`: the `StripProLockCSS` build step now also removes remote `@import`s from the admin CSS (`admin-*.css` only), like Alert Box and Parallax. The dashboard falls back to the system fonts in its own font stacks (`Lato, sans-serif`, `Roboto, sans-serif`). Block stylesheets are not touched (their Google Fonts are item 20). The Google Fonts entry in `readme.txt` no longer lists the dashboard.
- **Verified:** build clean; compared with the previous build only `admin-dashboard.css` (and its hash file) changed, and no `fonts.googleapis` is left in any admin CSS. Browser (temporary admin, deleted): Welcome, Pricing and Black Friday pages make 0 Google Fonts requests, 0 JS errors; layout unchanged, headings render in the system sans-serif.
- **Still to do:** remove the `@import` in bpl-tools `Admin/style.scss` / `ModernAdmin/style.scss`.

### 12. Style values go into `<style>` without checking
- **Problem:**
  - 52 of 60 block `view.js` files build a `<style>` element from block attributes: colours, sizes, borders, shadows, typography and the Google font family. They use the bpl-tools CSS helpers, which don't validate values.
  - A contributor could close the rule and add any CSS (Sheet #47).
  - The newest sections (Gallery, Product Grid) already validate their values in PHP (for example `bpsc_gl_background_css()`).
  - `includes/GetCSS.php` doesn't validate either. It's unused (nothing calls it) and can be deleted.
- **Fix:**
  - Copy Alert Box's `cssSafe.js` approach: drop any value containing `{ } < > ; @`, comments, `url(`, `expression(` or `javascript:`; allow fixed lists for alignment; letters, digits, spaces and hyphens for font names.
  - Apply it in each block's `Style.js`, or once in a shared helper the blocks import.
  - Long term, fix `bpl-tools/utils/getCSS.js` for every plugin.
- **Files:** `src/blocks/*/Components/Common/Style.js` (or equivalent), `includes/GetCSS.php` (delete)
- **What was done (7 December 2026):**
  - New `src/utils/cssSafe.js` (Alert Box approach): every string in the attributes is checked, deep through objects and arrays. A value containing `{ } < > ;  @`, a comment, `url(`, `expression(`, `image-set(` or `javascript:` is dropped (the default style applies), never half-repaired. Numbers must be finite. Font family/category allow letters, digits, spaces, `_` and `-` only (they also go into the Google Fonts URL); font variants must look like `400`, `700italic`, `regular`.
  - All 52 `Style.js` files now start with `const attributes = cssAttributes( rawAttributes );`, so CSS is built only from cleaned values. Icons, text and other content still come from the original attributes.
  - `includes/GetCSS.php` deleted (nothing loaded or called it).
- **Verified:**
  - Build clean. Unit check: `red;} body{display:none`, `url(javascript:…)`, `Inter</style><script>`, `700;}`, `a /* x */` and `b@import` are all dropped; `#ff0000`, `rgba(0,0,0,.5)`, `12px`, `Open Sans`, `400italic` pass.
  - Browser (temporary admin, deleted): the `<style>` output of all 60 blocks, default plus every preset (85 captures), compared old build vs new build with block IDs normalised. 83 identical; the only change is Ticker's Google Fonts URL, `family=+sans-serif` → `family=sans-serif` (a stray leading space is now trimmed, which fixes that URL).
- **Still to do:** fix `bpl-tools/utils/getCSS.js` for every plugin.

### 13. JS strings without a text domain
- **Problem:**
  - `build/index.js` has 458 and `build/admin-dashboard.js` has 236 `__()` calls with no domain ("Palette", "Custom", "Global Colors" …), mostly from bpl-tools.
  - `wp_set_script_translations()` runs only for the Template Library and Submissions scripts. The editor bundle (`bndl-script`) and the dashboard script get no translations (Sheet #30).
- **Fix:**
  - Add the domain with a build step (`build-tools/add-text-domain-loader.js`, as Alert Box #12).
  - Call `wp_set_script_translations( 'bndl-script', 'section-collection', … )` and the same for `bpsc-dashboard-script`.
- **Files:** `webpack.config.js`, `section-collection.php`, `includes/Dashboard.php`
- **What was done (7 December 2026):**
  - `build-tools/add-text-domain-loader.js` (copied from Alert Box) runs before Babel on `../bpl-tools` and `src`: `__()`, `_x()`, `_n()`, `_nx()` imported from `@wordpress/i18n` get `'section-collection'` when they have no domain. Calls that already pass a domain are left exactly as they are (memory rule: existing strings/domains untouched).
  - `section-collection.php`: `bndl-script` (build/index.js) now depends on `wp-i18n` and calls `wp_set_script_translations( 'bndl-script', 'section-collection', BPSC_DIR_PATH . 'languages' )`.
  - `includes/Dashboard.php`: the same for `bpsc-dashboard-script`.
  - Block `editorScript`/`viewScript` files registered from `block.json` already get translations from WordPress (all 60 have `textdomain: section-collection`).
- **Verified:**
  - Build clean. `__()` calls with no domain: `index.js` 463 → 0, `admin-dashboard.js` 194 → 0, `lead-quiz-section/index.js` 139 → 0, `testimonial_block/view.js` 27 → 0, `timeline_block/view.js` 9 → 0; every other bundle was already 0.
  - Browser (temporary admin, deleted): editor loads with 0 JS errors, all 60 blocks register; Ticker, Call to Action, Gallery, Lead Quiz, Testimonials, Timeline and FAQ insert, render and show their settings. The `bndl-script-js-translations` tag is printed. Dashboard loads with 0 errors (its translations tag appears once a translation file for that script exists).
- **Still to do:**
  - `languages/section-collection.pot` is from 2024 (14 strings). Regenerate with `npm run i18n` where WP-CLI is installed (not on this machine); translate.wordpress.org builds its own template anyway.
  - Wrong domains found on the way: item 21.
  - bpl-tools should take the domain from the plugin.

### 14. No ABSPATH guard in generated files
- **Problem:** all 66 `build/**/*.asset.php` files have no guard. All hand-written PHP files (render.php, includes/) have one, which is good (Sheet #41).
- **Fix:** a post-build step that adds `if ( ! defined( 'ABSPATH' ) ) { exit; }` (`GuardAssetPhp`, as Alert Box #13). The SDK files are covered by 6.
- **File:** `webpack.config.js`
- **What was done (8 December 2026):** added the `GuardAssetPhp` webpack plugin (copied from Alert Box). After the build writes the files, it puts `if ( ! defined( 'ABSPATH' ) ) { exit; }` right after `<?php` in every `*.asset.php` that has no guard yet.
- **Verified:** build clean; 66 of 66 `build/**/*.asset.php` guarded; all pass `php -l`; loaded inside WordPress they return the same dependencies and version; run directly they output nothing.

### 15. Red Black Friday link on the Plugins page
- **Problem:** `section-collection.php:196–213` adds "Get Pro Now and Save 45% in this BFCM!" to the plugin's action links, styled `color:#dc2626; font-weight:700`. The checklist forbids warning-style links (Sheet #45).
- **Side note:** the wordpress.org 2.0.19 zip still uses coupon **BFCM45**, which ended on 5 December. Git commit `fa0c294` switched to BFCM2026, but that build isn't on wordpress.org.
- **Fix:** the sale ends today (7 December). Remove the link with the planned BFCM cleanup. For future sales, use a plain link with no colour.
- **What was done (8 December 2026, version 2.1.0):** the whole BFCM 2026 campaign is removed: `includes/Deal.php` (sale page + submenu), `includes/BFCMCamping.php` (dashboard card), the `plugin_action_links_` filter and both `require_once` lines in `section-collection.php`, the card call and the `Deal::SLUG` check in `includes/Dashboard.php`, and the `DealPage` mount + `dealPageInfo()` in `src/admin`. The uninstall cleanup of the card's old "dismissed" user meta stays.
- **Verified:** Plugins page row shows only Opt In / Deactivate / Check this plugin; the menu has only Dashboard and Submissions; the dashboard shows no offer card; no `DealPage` code in `build/admin-dashboard.js`; 0 JS errors.
- **Still to do:** the same cleanup in the sibling plugins (Parallax, Advanced Custom HTML, Print Page, Alert Box).

### 16. Readme: Block Directory claim and tags
- **Problems:**
  - The Installation section starts with "From Gutenberg Editor: Search For Section Collection", which is the Block Directory install path. A plugin with admin menus, a dashboard and upsells doesn't qualify for the Block Directory (§6), so the readme must not say this.
  - The tags `gutenberg blocks` and `block patterns` repeat the word "block" (§9).
  - "50+ ready-made" sections is out of date: 60 free blocks are registered.
- **Fix:** remove the "From Gutenberg Editor" steps, use five distinct tags, and update the number (the site uses "70+" for free and Pro; "60+" fits the free plugin).
- **File:** `readme.txt`
- **What was done (8 December 2026):**
  - Installation: "From Gutenberg Editor" replaced by "From your WordPress dashboard" (Plugins > Add New Plugin, search, Install Now, Activate, then add a section from the Section Collection category in the editor).
  - Tags: `gutenberg, sections, templates, landing page, page builder` (five, no repeated word).
  - Short description: "50+" → "60+", and "— no coding." → ", no code." because it was 151 characters (wordpress.org cuts at 150); now 146.

### 17. Unused, outdated libraries shipped
- **Problem:** nothing references `public/js/custom-mc-validate.js` (jQuery Validation 1.12.0, from 2014), `public/js/plyr.js` or `public/css/plyr.css`. They're dead weight, and the validation plugin is 12 years old (Sheet #34).
- **Fix:** delete `public/js` and `public/css`, or exclude them in the zip script.
- **What was done (8 December 2026):** deleted the whole `public/` folder (it held only these three files, 178 KB) and removed `public` from the file list and the CDN check in `bin/plugin-zip.sh`.
- **Verified:** no PHP, `src`, `build` or zip-script reference to `public/`, `plyr` or `custom-mc-validate` before deleting; the zip builds and contains none of the three files.

---

## 🟡 Low risk

### 18. Block namespaces that aren't ours
- **Problem:** the block guidelines expect a plugin's own namespace.
  - 8 blocks use `b-blocks/` (about-us, call-to-actions, faq-blocks, info-list, team-section, testimonials-pro, ticker-plugins, timeline-wpblock). That's the namespace of bPlugins' separate **bBlocks** plugin.
  - 7 use one-off namespaces: `feature-details/`, `feature-overview/`, `info-grid/`, `scfbs/`, `scmfaqs/` (2), `bpptst/`.
  - The other 45 use `bpsc/`.
- **Why we keep them:** renaming a block breaks every page that already uses it. The team rule is "never change block.json name".
- **What to do:** keep the names. If a reviewer asks, explain that they are legacy names from 2023 and that changing them would break existing sites. All new blocks use `bpsc/`. Test with bBlocks active to confirm the two plugins never register the same name.

### 19. Preset buttons link to third-party sites
- **Problem:** some style presets in `build/index.js` fill button links with `https://tastewp.com/`, `https://wp-gb.com/` and `https://www.unminify2.com/`. If a user publishes a preset without editing it, the live site links to those sites (G#10: no credit or affiliate-looking links on the front end by default).
- **Fix:** use `#` as the default link in presets.
- **What was done (8 December 2026):** 20 preset and "new card" button links now use `#`:
  - Info List presets (`src/info-list-block/utils/functions.js`): unminify2.com, tastewp.com, wp-gb.com, 2 × wordpress.github.io, bplugins.com (7 links).
  - Call to Action presets (`.../Settings/theme.json`): unminify2.com, unsplash.com, bplugins.com (3).
  - Pricing Table presets (`src/pricing-table-section/utils/functions.js`, 8) and its "add card" templates (`.../Settings/General/General.js`, 2): bplugins.com. Our own site counts too: an unedited preset would add a link to bplugins.com on the user's site (G#10).
  - These only apply when a user picks a preset or adds a card, so existing pages don't change.
- **Verified:** `theme.json` still valid JSON; build clean; none of the outside domains left in `build/index.js` except the `block.json` defaults below; Info List, Call to Action and Pricing Table insert, render and show their settings with 0 JS errors.
- **block.json defaults (approved by the user, 8 December 2026):** changed to `#` as well (6 links). Before, they linked to bplugins.com: Pricing Table (`buttonLink` of 4 cards + the contact box: `/`, `/products/`, `/services/`, `/pricing/` ×2) and Feature Overview (`btn.url` = `/products/3d-viewer/`). Both blocks are dynamic, so changing the default to `#` won't break saved blocks, but pages whose buttons were never edited would then link to `#` instead of bplugins.com (memory rule: existing attributes are not changed without asking). Copy the preset fix to `section-collection-pro`.

---

### 21. JS strings with a wrong text domain
- **Problem (found during fix 13, 7 December 2026):** 167 `__()` calls in our own `src` pass a domain that isn't the plugin's, so they can never be translated:
  - `'textdomain'` (placeholder left from the block template): 128 calls in 31 sections (mostly `utils/options.js` and `Settings.js`).
  - `'b-block'`: 24 (Testimonials, Ticker, Timeline). `'b-pricing-table'`: 8 (Pricing Table). `'feature-details'`: 3. `'section-styles'`: 3 (Image Comparison). `'my-plugin'`: 1 (Call to Action).
- **Fix:** switch only the domain to `'section-collection'`, keep every string's text exactly (same approach as the approved `b-blocks` → `section-collection` pass on 21 Nov). Needs the user's OK first (rule: existing strings/domains are not changed without asking). No block names, classes or attributes are touched.
- **Files:** `src/*/utils/options.js`, `src/*/Components/Backend/Settings/**` (31 sections)
- **What was done (8 December 2026, approved by the user):** all 167 calls in 59 files now pass `'section-collection'`. Only the domain argument changed: the diff, with domains normalised, is otherwise empty, and every match is inside a translation call.
- **Verified:** build clean; no wrong domains left in `src` or `build/index.js`; Testimonials, Timeline, Ticker, About Us, Team, Call to Action, Pricing Table, Feature Details and Multi-Tab Timeline insert, render and show their settings with 0 JS errors.

---

### 20. Google Fonts loaded by default in six blocks
- **Problem (found during fix 5, 7 December 2026):** visitors' browsers contact Google on pages with these blocks even though nobody chose a Google font:
  - Typography defaults in `block.json`: Call to Action, Info List (Manrope), FAQ (Manrope, Archivo), Pricing Table (Archivo). Rendered through `getTypoCSS` as `@import url(https://fonts.googleapis.com/…)`.
  - Hard-coded `@import` in `src/about-us/style.scss` (Plus Jakarta Sans) and `src/team-section/style.scss` (Plus Jakarta Sans, Inter, Open Sans); these also load in the editor for every post, because block styles load there.
- **Why it matters:** documented now (item 5), so it isn't a rule break, but reviewers and GDPR-minded users dislike fonts from Google that the user never chose, and the hard-coded imports can't be turned off.
- **Fix options:**
  - Bundle these fonts as local WOFF2 (latin subset; roughly 20–60 KB per family, variable fonts more) and point the six blocks at them. Keeps today's look; costs zip size.
  - Or switch the defaults to the theme font. Smallest, but existing blocks that never changed the font would change look (defaults aren't saved in the post), so it would need a migration.
- **Files:** the six `block.json` / `style.scss` files; possibly `includes/GetCSS.php` (bpl-tools copy)
- **What was done (8 December 2026, option 1: bundle locally):**
  - `assets/fonts/`: Manrope, Archivo, Plus Jakarta Sans and Open Sans as Latin-subset variable-weight WOFF2 (about 135 KB together), `local-fonts.css` with their `@font-face` rules, and `OFL.txt` (all four are SIL OFL 1.1). Inter was imported by Team but never used, so it was dropped.
  - `section-collection.php` `onInit()`: registers `local-fonts.css` as the style handle `bpsc-local-fonts`.
  - The six `block.json` files: `"style": [ "file:./view.css", "bpsc-local-fonts" ]`, so the font CSS loads only where these blocks are used (front end and editor), and a font file only downloads when a section uses it.
  - `src/about-us/style.scss`, `src/team-section/style.scss`: Google `@import` lines removed.
  - `src/utils/localFonts.js` (new): `getTypoCSS` wrapper that drops the bpl-tools Google `@import` for the four local fonts. The six blocks' `Style.js` import it instead of the bpl-tools one. Any other Google font a user picks still loads from Google (documented).
  - `readme.txt` External services: Google Fonts only when the user chooses one; default fonts are included. Changelog updated.
- **Verified:** build clean; visitor view of a page with all six blocks (default settings): 0 requests to fonts.googleapis.com / fonts.gstatic.com, `plus-jakarta-sans.woff2` and `archivo.woff2` load from the plugin, text renders in Manrope, Archivo and Plus Jakarta Sans, 0 JS errors (Twenty Twenty-Five supplies its own Manrope, which the browser used; our files return 200 `font/woff2`). Editor: the six blocks insert, render and show their settings with 0 JS errors. Test page and temporary admin deleted.
- **Still to do:** bpl-tools could offer local fonts itself.


## Checklist results

| § | Area | Result |
|---|---|---|
| 1 | Trialware and Pro code | ❌ 2, 9 · ✔️ no artificial limits found · ✔️ Pro block folders and the full Freemius SDK are stripped (no `includes/pro`, `build/pro` or `vendor/freemius`) |
| 2 | Source code | ❌ 1 |
| 3 | External requests | ✔️ 3, 4, 5, 6, 10, 11, 20 fixed · ✔️ no updates or installs from our servers (bBlocks and other plugins install from wordpress.org via `plugins_api`) |
| 4 | Admin experience | ✔️ 6, 7, 8, 15 fixed (BFCM card, sale page and link removed in 2.1.0) · ✔️ dashboard assets load only on our screens (`Dashboard.php:72`) · ✔️ only the Freemius free/Pro swap deactivates a plugin |
| 5 | Security | ✔️ 12 fixed · ✔️ 14 fixed · ✔️ all 11 AJAX handlers check a nonce **and** a capability · ✔️ REST admin routes use `manage_options`; the public `/submit/{module}` route is a visitor form with a hashed-IP rate limit (acceptable; keep it documented) · ✔️ no shortcodes · ✔️ no `wp-load.php`, `WP_PLUGIN_DIR` or `WP_PLUGIN_URL` |
| 6 | Blocks and post types | ✔️ 16 fixed · 🟡 18 · ✔️ no `template_lock` · ✔️ all 60 `block.json` files have `textdomain: section-collection` |
| 7 | Internationalisation | ✔️ 13 and 21 fixed · ✔️ PHP text domain is `section-collection` everywhere (119 calls) |
| 8 | Libraries and licences | ✔️ 17 fixed · ✔️ no GSAP or Fancybox code in the build (GSAP is only mentioned in Pro card text) · ✔️ React, lodash and jQuery come from WordPress (`index.asset.php`) · ✔️ Font Awesome Free 6.7.2 (latest 6.x) · ✔️ Leaflet 1.9.4 (BSD) and Swiper are GPL-compatible |
| 9 | Readme and headers | ✔️ 1, 5, 16 fixed · ✔️ Version = Stable tag = 2.1.0 · ✔️ Tested up to 7.1 (latest is 7.1.5) · ✔️ Requires PHP 7.1 in both files; no 7.2+ syntax found · ✔️ 147 readme links: all 200 except gnu.org and buymeacoffee.com, which block automated requests (they work in a browser) · ✔️ no URL shorteners (the `bit.ly` hits are inside the bundled Immer library's error messages, not links) |
| 10 | Front end | ✔️ 3 fixed · ✔️ 19 fixed · ✔️ no "Powered by" credits |
| – | Never ship | ✔️ no `.env`, `freemius-config*.json`, `gulpfile.js`, hidden files, `node_modules`, `*.md` or source maps in the zip |

**Not run yet:** Plugin Check on a clean site, the debug-log activation test, and a DevTools network pass. Run them after fixing 1–6. The old Plugin Check report (`pluginproblem.md`, June 2026) shows the same remote-content errors as item 3.

## Suggested order

1. **6** (copy the fixed SDK), **4** (delete the CDN fallback), **15** (BFCM cleanup, due now anyway), **7**, **17**: small, quick wins.
2. **2** (move licence code to Pro) and **1** (ship the source with build steps).
3. **3** (bundle images). This is the biggest job, then **5** (External services, written last so it lists only what's left).
4. bpl-tools items **8, 9, 11, 12, 13** and **14**: copy Alert Box's build steps.
5. **10, 16, 19**, then the "Not run yet" checks, then the SVN upload (one release, one commit).
