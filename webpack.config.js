const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const ESLintPlugin = require("eslint-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");
const path = require("path");

const plugins = defaultConfig.plugins.filter((p) => {
  if (
    Object.values(p).length === 2 &&
    Object.values(p)?.[1]["filename"] &&
    Object.values(p)?.[1]["filename"] === "[name]-rtl.css"
  ) {
    return false;
  }
  return true;
});

// wordpress.org: no Pro-lock styling in the free plugin. The shared bpl-tools
// stylesheet carries rules for the "Pro" label next to locked controls and the
// premium notice; this plugin never renders those classes, so their selectors
// are dropped from the built CSS (a rule left with no selector is removed).
// Same approach as Alert Box Block, until bpl-tools itself changes.
const PRO_LOCK_SELECTOR = /\.(labelPro|bplProIdentifier|bPlProBadge)\b|\.bPlNotice\.premium\b/;
// wordpress.org: the dashboard must not hide other plugins' or core admin
// notices. bpl-tools/Admin/style.scss hides every .notice (and the Freemius
// ones) on any page that loads the dashboard CSS. Only these exact, unscoped
// selectors go; notice styling scoped inside the dashboard stays.
const HIDE_NOTICES_SELECTOR = /^(\.notice|\.fs-notice|\.fs-has-title|\.fs_notice_board|div\.fs-notice\.(promotion|success|updated))$/;
const STRIP_SELECTOR = (sel) => PRO_LOCK_SELECTOR.test(sel) || HIDE_NOTICES_SELECTOR.test(sel.trim());
// wordpress.org: the admin screens load no fonts from Google that the user
// never chose. bpl-tools/Admin/style.scss starts with an @import of Lato and
// Roboto from fonts.googleapis.com; drop remote @imports from the admin CSS
// (admin-*.css) so the dashboard uses the system fonts in its font stacks
// (same as Alert Box and Parallax). Block stylesheets are not touched here.
const REMOTE_IMPORT = /^(url\()?\s*['"]?(https?:)?\/\//i;
const isAdminCss = (name) => /(^|\/)admin-[^/]*\.css$/.test(name);
class StripProLockCSS {
  apply(compiler) {
    const { Compilation, sources } = compiler.webpack;
    const postcss = require("postcss");
    compiler.hooks.thisCompilation.tap("StripProLockCSS", (compilation) => {
      compilation.hooks.processAssets.tap(
        { name: "StripProLockCSS", stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1 },
        (assets) => {
          for (const name of Object.keys(assets)) {
            if (!name.endsWith(".css")) continue;
            const css = assets[name].source().toString();
            if (!PRO_LOCK_SELECTOR.test(css) && !/notice/.test(css) && !(isAdminCss(name) && /@import/.test(css))) continue;
            const root = postcss.parse(css);
            let changed = false;
            if (isAdminCss(name)) {
              root.walkAtRules("import", (at) => {
                if (REMOTE_IMPORT.test(at.params.trim())) {
                  at.remove();
                  changed = true;
                }
              });
            }
            root.walkRules((rule) => {
              const keep = rule.selectors.filter((sel) => !STRIP_SELECTOR(sel));
              if (keep.length === rule.selectors.length) return;
              changed = true;
              if (!keep.length) rule.remove();
              else rule.selectors = keep;
            });
            if (!changed) continue;
            root.walkAtRules((at) => {
              if (at.nodes && !at.nodes.length) at.remove();
            });
            compilation.updateAsset(name, new sources.RawSource(root.toString()));
          }
        }
      );
    });
  }
}

// WPORG-AUDIT item 14: wp-scripts writes build/**/*.asset.php with no ABSPATH
// guard, so a direct request to one runs PHP outside WordPress. Add the guard
// to every *.asset.php after the files exist (they are emitted at the ANALYSE
// stage, so this runs at REPORT, later). Same as Alert Box.
const ABSPATH_GUARD = "if ( ! defined( 'ABSPATH' ) ) { exit; }";
class GuardAssetPhp {
  apply(compiler) {
    const { Compilation, sources } = compiler.webpack;
    compiler.hooks.thisCompilation.tap("GuardAssetPhp", (compilation) => {
      compilation.hooks.processAssets.tap(
        { name: "GuardAssetPhp", stage: Compilation.PROCESS_ASSETS_STAGE_REPORT },
        (assets) => {
          for (const name of Object.keys(assets)) {
            if (!name.endsWith(".asset.php")) continue;
            const php = assets[name].source().toString();
            if (php.startsWith("<?php") && !php.includes("ABSPATH")) {
              compilation.updateAsset(name, new sources.RawSource(php.replace(/^<\?php\s*/, `<?php ${ABSPATH_GUARD} `)));
            }
          }
        }
      );
    });
  }
}

module.exports = {
  ...defaultConfig,
  // Let webpack tree-shake UNUSED bpl-tools COMPONENTS out of each bundle. The
  // shared library has no `sideEffects` field, so webpack otherwise keeps every
  // component (e.g. the heavy Ace-based CustomCodeEditor) even in bundles that
  // never use it — the Pro editor bundle was carrying ~1.5MB of Ace for nothing.
  // Marking the Components JS side-effect-free drops unused exports; `.scss`
  // imports keep their default side-effect treatment, so styles aren't stripped.
  // IMPORTANT: scope this to `Components/` ONLY. Other bpl-tools modules are
  // imported purely for their side effects (e.g. `Admin/lib/fs` registers
  // window.FS.Checkout for the Freemius buy/upgrade buttons) — marking those
  // side-effect-free makes webpack drop them and breaks the checkout.
  module: {
    ...defaultConfig.module,
    rules: [
      ...defaultConfig.module.rules,
      // Mark ONLY the Components barrel (index.js) side-effect-free. That lets
      // webpack drop its unused re-exports — e.g. the Ace-based CustomCodeEditor,
      // ~1.5MB — from bundles that don't use it. Scoping it to the barrel (not
      // every component file) means USED components keep their own `import
      // './X.scss'` styles. The barrel's own `import './style.scss'` (the shared
      // .bPlTabPanel / .bPlPanelBody inspector styles) is re-added explicitly in
      // the entry file (src/index.js) so it's never dropped.
      { test: /[\\/]bpl-tools[\\/]Components[\\/]index\.js$/, sideEffects: false },
      // Files inside ../bpl-tools take their npm packages from THIS plugin's
      // node_modules only — never from a bpl-tools/node_modules folder. A clean
      // checkout of bpl-tools (no node_modules) then builds exactly like a dev
      // machine where bpl-tools happens to have its own install (readme "Source
      // code"). bpl-tools uses immer 11 while our own src uses immer 10, so its
      // `immer` points at the pinned copy installed as `immer-bpl`.
      {
        include: path.resolve(__dirname, "../bpl-tools"),
        resolve: {
          modules: [path.resolve(__dirname, "node_modules")],
          alias: { immer$: "immer-bpl" },
        },
      },
      // Emit bpl-tools' icon sets as JS OBJECT LITERALS rather than webpack's
      // default JSON.parse("…one huge string…"). A string literal is a single
      // token the minifier cannot wrap, which produced one unbreakable 1.7 MB
      // line and failed wordpress.org's 90,000-token-per-line review limit.
      // As an object literal, terser's max_line_len below can break it up.
      {
        // `.` rather than a separator class: webpack resolves with backslashes
        // on Windows and forward slashes elsewhere.
        test: /IconLibrary.+icons.+\.json$/,
        type: "javascript/auto",
        loader: path.resolve(__dirname, "bin/json-object-loader.js"),
      },
      // wordpress.org: every translatable string needs this plugin's text domain.
      // bpl-tools (and a few of our own files) call __() without one; add
      // 'section-collection' before Babel compiles the file
      // (build-tools/add-text-domain-loader.js, same as Alert Box Block).
      // Calls that already pass a domain are left exactly as they are.
      {
        test: /\.jsx?$/,
        enforce: "pre",
        include: [path.resolve(__dirname, "../bpl-tools"), path.resolve(__dirname, "src")],
        exclude: /node_modules/,
        use: {
          loader: path.resolve(__dirname, "build-tools/add-text-domain-loader.js"),
          options: { domain: "section-collection" },
        },
      },
      // wordpress.org: no premium/licence branches in this plugin. The bpl-tools
      // dashboard components (and the dashboard/Template Library code that
      // feeds them) branch on an `isPremium` flag that is always false here;
      // the loader makes it a constant so the minifier drops those branches
      // (build-tools/strip-premium-loader.js, same as Alert Box Block).
      // bpl-tools/Advanced is left alone: there `isPremium` is only a feature
      // switch, and the Ticker block turns it on for everyone.
      {
        test: /\.jsx?$/,
        enforce: "pre",
        include: [
          path.resolve(__dirname, "../bpl-tools"),
          path.resolve(__dirname, "src/admin"),
          path.resolve(__dirname, "src/backend"),
        ],
        exclude: [/node_modules/, path.resolve(__dirname, "../bpl-tools/Advanced")],
        use: { loader: path.resolve(__dirname, "build-tools/strip-premium-loader.js") },
      },
    ],
  },
  entry: {
    ...defaultConfig.entry(),
    advanced: "../bpl-tools/Advanced/style.js",
    "admin-dashboard": "./src/admin/dashboard.js",
    "admin-submissions": "./src/admin/Submissions/index.js",
    "template-library": "./src/backend/template-library.js",
    // Lead Quiz is a FREE section with its own self-contained editor bundle
    // (kept out of the shared `index` bundle so its quiz-engine code only loads
    // on pages that use it). Builds to build/lead-quiz-section/.
    "lead-quiz-section/index": "./src/lead-quiz-section/index.js",
  },
  plugins: [...plugins, new ESLintPlugin(), new StripProLockCSS(), new GuardAssetPhp()],
  // DO NOT add a global splitChunks maxSize here to satisfy the wordpress.org
  // automated review (it caps a JS source LINE at 90,000 tokens). It was tried:
  // wp-scripts sets cacheGroups.default = false, so a global maxSize splits the
  // ENTRY chunk itself and webpack renames the pieces — build/index.js and
  // build/index.css stop being emitted at all. section-collection.php enqueues
  // those exact paths, so every free block silently fails to load.
  optimization: {
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          // 90,000 tokens is roughly 270 KB of minified JS; cap well below it.
          format: { max_line_len: 120000 },
        },
      }),
    ],
  },
};
