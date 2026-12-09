# Master audit checklist for bPlugins wordpress.org plugins

Use this to check any bPlugins free plugin before an SVN upload or a re-review. It combines:
- the closure-notice issue sheet ("All Issues" tab, rows shown as **Sheet #N**);
- the four wordpress.org rule pages (shown as **G#N** for the Detailed Plugin Guidelines):
  - [Detailed Plugin Guidelines](https://developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/)
  - [Block Specific Plugin Guidelines](https://developer.wordpress.org/plugins/wordpress-org/block-specific-plugin-guidelines/)
  - [Community Code of Conduct](https://make.wordpress.org/handbook/community-code-of-conduct/)
  - [Forum Guidelines](https://wordpress.org/support/guidelines/)
- what we learned fixing Alert Box Block 2.2.0 (December 2026). Its `WPORG-AUDIT.md` shows every fix in detail.

## How to use it

1. **Audit the zip.** Build the release zip and audit what's inside it, not the repo. Unzip it to an empty folder and run the checks there, plus the source checks.
2. **Record each item:** ✔️ fine, ❌ problem (with file and line), or ➖ not relevant.
3. **Copy this file** to the plugin as `WPORG-AUDIT.md` and fill it in. Make sure the zip script leaves out `*.md`.
4. **Note where each fix goes:** fix it in the plugin when the code is the plugin's own. Fix it in 🧰 **bpl-tools** or 🔌 **freemius-lite** when it comes from there. Both libraries are shared by every plugin, so note the follow-up for the team.

In the commands, `$Z` is the unzipped plugin folder and `$SLUG` is the plugin slug. They use bash (Git Bash on Windows).

---

## 1. Trialware and Pro code (🔴 closes the plugin)

**G#5, G#9; Sheet #11, #15, #16**

| Check | How | Problem if |
|---|---|---|
| No locked features | `grep -rniE "isPremium\|is_premium\|can_use_premium\|license\|licence\|upgrade to pro\|labelPro\|bplProIdentifier\|PremiumOverlay" $Z --include=*.php --include=*.js` | Anything in free that is disabled, greyed out, blurred or overlaid until you pay |
| No Pro code shipped | Look for Pro block folders, Pro themes, licence activation, the full Freemius SDK (`freemius/`) | Code that only runs with a licence |
| No `isPremium` branches | `grep -c isPremium $Z/build/*.js` | More than 0. Even code that never runs counts. |
| No Pro-lock CSS | `grep -lE "labelPro\|bplProIdentifier\|bPlProBadge\|bPlNotice\.premium" $Z/build/*.css` | Any match |
| No artificial limits | Count limits ("max 3 items", "5 alerts in free") | A limit that is lifted by paying |
| Pro previews are honest | Read the editor and dashboard texts | Pro items look like choices you can pick but are locked. Allowed: a separate "More in Pro" gallery that says Pro is a **separate plugin** and never changes the block. |

**Fix pattern:** move Pro code into the separate Pro plugin. Make the zip script refuse Pro or licence code (`bin/plugin-zip.js`). Strip shared Pro bits at build time if they come from bpl-tools (`build-tools/strip-premium-loader.js`, `StripSelectors` in `webpack.config.js`).

## 2. Source code available (🔴)

**G#4; Sheet #5**

- [ ] The zip includes `src/`, `package.json`, `package-lock.json` and `webpack.config.js`, **or** the readme links a **public** repository.
- [ ] The readme has a `== Source code ==` section with build steps (`npm ci`, `npm run build`).
- [ ] If `src/` imports `../bpl-tools`, the readme links the public `bPlugins/bpl-tools` repo, **pinned to a commit**.
- [ ] **Clean-room test:** in an empty folder, put the unzipped plugin and bpl-tools (at the pinned commit) side by side, run `npm ci && npm run build`, and compare `build/` with the shipped one. It should be byte-identical.
- [ ] No obfuscated or packed code. Minified code is fine if the source ships.

## 3. External requests and tracking (🔴)

**G#6, G#7, G#8; Sheet #3, #6, #10, #12, #27, #35, #54**

| Check | How | Problem if |
|---|---|---|
| No remote images or assets | `grep -ohE "https?://[a-z0-9.-]+" $Z/build/*.js $Z/build/*.css $Z/includes/*.php \| sort \| uniq -c` | Images, JS or CSS from bplugins.com, templates.bplugins.com, ps.w.org, img.freemius.com or a CDN. Bundle them. |
| No CDN scripts or CSS | Same, look for jsdelivr, unpkg, cdnjs, googleapis (except fonts) | Any. Only fonts may come from a CDN. |
| Google Fonts `@import` in admin CSS | `grep -l "fonts.googleapis.com" $Z/build/*.css` | Present. Strip it (`StripRemoteFontImports`). Fonts the user picks for front-end use are fine if documented. |
| Opt-in and usage data | Look for freemius-lite, `fs-lite.php`, `wp_remote_post` | Data sent before the user clearly agrees |
| Every service documented | Compare the URL list with readme `== External services ==` | A service missing. Each entry needs what is sent, when, and links to the terms and privacy policy. |
| No iframes of remote admin pages | `grep -l iframe $Z/build/*.js` | Remote pages (demo sites, settings) framed inside wp-admin. Prefer a link that opens in a new tab. |
| No updates or installs from our servers | `grep -rn "upgrader\|plugins_api\|download_url" $Z` | Installing Pro or add-ons from anywhere but wordpress.org |

## 4. Admin experience (🟠)

**G#11; Sheet #40, #45, #32**

- [ ] **Notices:** no site-wide notices that can't be dismissed. Promos only on the plugin's own screens, for admins, and dismissible.
- [ ] **Notice hiding:** the dashboard CSS must not hide other notices. Check: `grep -oE "\.notice[^{]*\{[^}]*display:\s*none" $Z/build/*.css`. Comes from bpl-tools `Admin/style.scss`; strip it (`HIDE_NOTICES_SELECTOR`).
- [ ] **Assets:** admin JS and CSS load only on the plugin's screens. Look for `admin_enqueue_scripts` without a `$hook` or screen check. freemius-lite's `admin-notice.js` loads everywhere.
- [ ] **Redirects:** no redirect after activation when several plugins are activated at once (`activate-multi`, `$_POST['checked']`), network-wide, over AJAX or WP-CLI, or on update. Use a transient, then `wp_safe_redirect` on `admin_init`, once.
- [ ] **No nags:** no panel or popup that reopens itself after the user closed it.
- [ ] **Menu position:** no `menu_position` that collides with core (2, 4, 5, 10, 15, 20, 25, 59, 60, 65, 70, 75, 80, 99). The safest choice is to leave it out.
- [ ] **No deactivating other plugins**, except Freemius's own free/Pro swap.
- [ ] **Plugins-page links:** fine if few and contextual. No fake "update" or warning styling.

## 5. Security (🟠)

**Sheet #31, #36, #41, #46, #47, #48**

| Check | How |
|---|---|
| ABSPATH guard in **every** PHP file, including `build/*.asset.php`, `index.php` and SDK files | `for f in $(find $Z -name "*.php"); do head -30 $f \| grep -q "defined( *'ABSPATH'" \|\| echo $f; done` (fix generated files with `GuardAssetPhp`) |
| AJAX: nonce **and** capability | Every `wp_ajax_*` handler has `check_ajax_referer()` **and** `current_user_can()` |
| REST routes have a real `permission_callback` | `grep -rn "register_rest_route" -A5 $Z` (no `__return_true` for writes) |
| Input sanitized, output escaped | Plugin Check, plus read `$_GET`, `$_POST` and `$_REQUEST` uses |
| Style values in `<style>` validated | Block `Style.js` values (colours, sizes, fonts) are checked before going into CSS. No `; { } < @ url(` can get through. bpl-tools `getCSS.js` and `sanitizeCSSValue()` are not safe enough. |
| Shortcodes check the post | Post type, `publish` status, password, and no self-inclusion loop |
| No direct core file loading | `grep -rn "require.*wp-admin\|wp-load.php" $Z` |
| No `WP_PLUGIN_DIR` or `WP_PLUGIN_URL` | `grep -rn "WP_PLUGIN_DIR\|WP_PLUGIN_URL" $Z` (Sheet #21) |

## 6. Blocks and post types (🟠)

**Sheet #59; Block guidelines**

- [ ] No `template_lock => 'all'` on the plugin's post types, so users can add other blocks.
- [ ] `block.json` is valid: `name` (own namespace, not `core`), `title`, `editorScript`, and `style` or `editorStyle`.
- [ ] **Block Directory:** a plugin with admin menus, settings, a post type or upsells does **not** qualify. In that case the readme must not say "install from the block editor".

## 7. Internationalisation (🟠)

**Sheet #22, #30**

- [ ] The text domain equals the slug in every PHP call and in the plugin header.
- [ ] Every JS `__()`, `_x()`, `_n()` and `_nx()` has the domain. Check: `grep -oE "\.__\)\(\"[^\"]*\"\)" $Z/build/*.js | head` must be empty. bpl-tools has no domain; add it with `build-tools/add-text-domain-loader.js`.
- [ ] `wp_set_script_translations()` for each script that has strings.

## 8. Libraries and licences (🟠)

**G#1, G#13; Sheet #8, #34**

- [ ] Everything is GPL-compatible. No GSAP (old licence), Fancybox (commercial) or similar.
- [ ] Nothing bundled that WordPress ships: jQuery, React, lodash, moment, PHPMailer. Check `build/*.asset.php` lists `react`, `wp-*` as dependencies, and `grep -lE "react\.production|lodash\.com|jquery" $Z/build/*.js` is empty.
- [ ] Bundled libraries are up to date (Font Awesome is the latest 6.x, ships woff2 only and keeps the class names).

## 9. Readme and headers (🟠)

**G#12, G#15, G#17; Sheet #23, #50, #55**

- [ ] `Requires at least` and `Requires PHP` are the same in `plugin.php` and `readme.txt`, and true (lint with that PHP version).
- [ ] `Version` = `Stable tag` = the top changelog entry. `Tested up to` is the current WordPress major version.
- [ ] At most 5 tags, no repeated words, no competitor names.
- [ ] Every readme link returns 200. No URL shorteners, no hidden affiliate links.
- [ ] `== External services ==` is complete (see 3).
- [ ] The name and slug don't start with another brand (G#17).
- [ ] The Pro section says it's a separate plugin and links straight to bplugins.com.

## 10. Front end

**G#10**

- [ ] No "Powered by" or credit links on the public site unless the user turns them on (off by default).
- [ ] Nothing loads from a remote server on the front end, except a font the user picked (documented).

---

## Tools to run

| Step | Command / place | Pass when |
|---|---|---|
| Release zip | `npm run zip` (zip script checks: no Pro code, no secrets, ABSPATH, no remote images, text domain, no `isPremium`) | All checks pass |
| Plugin Check | Install the zip on a clean test site, then `wp plugin check $SLUG --include-experimental` | 0 errors. Read every warning. |
| Debug activation | Set `WP_DEBUG` and `WP_DEBUG_LOG` to true, activate, use every screen | `debug.log` is empty (Sheet #51) |
| Clean-room rebuild | See 2 | `build/` is byte-identical |
| Browser | Dashboard, editor, front end; DevTools Network tab | No requests to undocumented hosts, no broken images, no JS errors |

## Never ship

- `.env`, `freemius-config*.json`, `gulpfile.js`, hidden files, `node_modules`, `*.md`, licence keys or passwords.
- The full Freemius SDK in the free plugin. If freemius-lite is shipped, it needs the fixes from Alert Box Block items 2b, 3, 9 and 13.

## Team rules (not code, but they count)

- **G# preamble:**
  - Keep the wordpress.org account email current, with no auto-replies.
  - Never put removed code back (G#2, G#9). That can close **every** bPlugins plugin.
- **G#14:** one tested release per SVN commit, with a clear message.
- **Forum Guidelines:**
  - Pro support goes to bplugins.com/support, not the wordpress.org forum.
  - Never ask for wp-admin logins in the forum.
  - No promotion in replies.
  - One account per person.
  - No paying for or pressuring reviews.
- **Code of Conduct:** polite, factual emails to the review team. Never publish private emails or anyone's personal details.

## After the fix

1. Commit to git.
2. SVN: copy the unzipped files to `trunk/`, run `svn cp trunk tags/X.Y.Z`, and commit once.
3. **Reply** to the closure email in the same thread, keeping the subject. List only the problems they named and what changed. Keep it short and send one reply.
