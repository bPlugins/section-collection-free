# Building a release zip

One command does everything (same flow as Parallax Section and Alert Box):

```
npm run zip
```

It stops at the first failure, so a zip in `manual-deployment/` always passed every step:

1. **Version check** (`bin/check-version.js`): the plugin header, `BPSC_PLUGIN_VERSION`, readme `Stable tag`, a readme changelog entry and the newest dashboard changelog entry (`src/admin/Dashboard/utils/changeLog.js`) all show the same version. Also on its own: `npm run check-version`.
2. **JS lint**: `eslint src` (warnings are allowed, errors stop).
3. **PHP syntax**: `php -l` on every shipped PHP file (uses `$PHP_BIN`, `php` on PATH, or the newest PHP from Local).
4. **Clean build**: `build/` is deleted, then `npm run build`.
5. **Build check**: every block in `section-collection.php` is built; no remote `@import` in CSS; no pictures from a bPlugins server; no Pro-lock CSS; admin notices not hidden; every string has the text domain; every `*.asset.php` has the ABSPATH guard.
6. **Zip**: `bin/plugin-zip.sh` (allowlist copy plus secret, remote media and CDN checks) writes `manual-deployment/section-collection.zip`.

`npm run pluginzip` still makes only the zip, without the checks or a new build.

## Building by hand

Before zipping for WordPress.org, run:

```
npm install
npm run bundle:leaflet   # downloads Leaflet 1.9.4 into assets/leaflet/ (REQUIRED for the Map block)
npm run build            # also runs bundle:leaflet automatically
```

`npm run bundle:leaflet` fetches the real `leaflet.js` (and marker images) into
`assets/leaflet/`. The `leaflet.css` is already committed. The Map Section block
enqueues Leaflet ONLY from `assets/leaflet/` — never from a remote CDN — to satisfy
the WordPress.org "no offloading" rule.

If `assets/leaflet/leaflet.js` is missing, the plugin will simply skip enqueuing it
(no fatal error), but the Map block will not render until the file is present.

## freemius-lite is a private, scoped copy

`vendor/freemius-lite` is scoped to this plugin: its classes, start function, constants, save action (`bpsc_fs_init`), script handles and JS form handler carry the prefix `bpsc` / `BPSC_`. Every bPlugins plugin ships freemius-lite, and with shared names PHP and WordPress used only the first copy loaded (often an older one from another plugin), and the shared `fs_init` action saved this plugin's opt-in answer under another plugin.

When you update the SDK, copy in the new, unscoped SDK, then run:

    node bin/scope-fs-lite.js vendor/freemius-lite bpsc section-collection

`includes/fs-lite.php` calls `bpsc_fs_lite_dynamic_init()`. The script stops with an error if a new SDK version changed something it expects, and refuses to run twice. It also fixes the uninstall callback: older copies stored `['FSActivate', '_uninstall_plugin']`, a non-static method, which ends in a fatal error when an opted-in site deletes the plugin. The scoped copy stores `['BPSC_FSActivate', 'uninstall_hook']` and repairs the old entry on the next admin page load.
