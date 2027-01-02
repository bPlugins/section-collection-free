const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const ESLintPlugin = require("eslint-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");
const path = require("path");
const webpack = require("webpack");

// The shared library (bpl-tools, next to this plugin), only in the version named in package.json.
const LIBRARY = require("./build-tools/check-library")(__dirname);
// Our copies of bpl-tools panels (Ticker > Advanced) get the same fixes as the library's own.
const ADVANCED_COPY = path.resolve(__dirname, "src/utils/bpl/advanced");

// WP.org REM-1: every import of bpl-tools/utils/getCSS.js (ours and bpl-tools' own) gets
// src/utils/safeGetCSS.js instead, which never makes a Google Fonts link for a generic family
// such as "sans-serif". bpl-tools is not edited; only safeGetCSS.js itself imports the original.
const SAFE_GET_CSS = path.resolve(__dirname, "src/utils/safeGetCSS.js");
const safeGetCSS = new webpack.NormalModuleReplacementPlugin(
  /bpl-tools[\\/]utils[\\/]getCSS\.js$/,
  (resource) => {
    const issuer = (resource.contextInfo && resource.contextInfo.issuer) || "";
    if (path.resolve(issuer).toLowerCase() === SAFE_GET_CSS.toLowerCase() || !resource.createData || !resource.createData.resource) {
      return;
    }
    const d = resource.createData;
    const orig = d.resource;
    // webpack identifies a module by its request strings, so swap those too (keeps any loaders in front).
    ["request", "userRequest"].forEach((k) => {
      if (typeof d[k] === "string") d[k] = d[k].split(orig).join(SAFE_GET_CSS);
    });
    d.resource = SAFE_GET_CSS;
    d.context = path.dirname(SAFE_GET_CSS);
  }
);

// WP.org SEC-4: the bpl-tools SolidBackground colour control prints the saved value raw
// into a <style> in the inspector. Every import of it gets src/utils/bpl/SolidBackground.js,
// a copy that cleans the value first (bpl-tools is not edited; only the copy imports the
// original's style.css).
const SAFE_SOLID_BG = path.resolve(__dirname, "src/utils/bpl/SolidBackground.js");
const safeSolidBackground = new webpack.NormalModuleReplacementPlugin(
  /bpl-tools[\\/]Components[\\/]SolidBackground[\\/]SolidBackground(\.js)?$/,
  (resource) => {
    if (!resource.createData || !resource.createData.resource) return;
    const d = resource.createData;
    const orig = d.resource;
    if (path.resolve(orig).toLowerCase() === SAFE_SOLID_BG.toLowerCase()) return;
    ["request", "userRequest"].forEach((k) => {
      if (typeof d[k] === "string") d[k] = d[k].split(orig).join(SAFE_SOLID_BG);
    });
    d.resource = SAFE_SOLID_BG;
    d.context = path.dirname(SAFE_SOLID_BG);
  }
);

// bpl-tools 2.x turns Google Fonts OFF unless the plugin turns them on, separately in every bundle.
// Put src/utils/googleFontsOn.js at the START of every entry (editor bundles, each block's view script,
// and any bundle added later), so a Google font the user picked keeps loading as it did up to 2.1.0.
// Same as section-collection-pro.
const GOOGLE_FONTS_ON = "./src/utils/googleFontsOn.js";
const withGoogleFonts = (entries) =>
  Object.fromEntries(
    Object.entries(entries).map(([name, value]) => {
      if (typeof value === "string") return [name, [GOOGLE_FONTS_ON, value]];
      if (Array.isArray(value)) return [name, [GOOGLE_FONTS_ON, ...value]];
      if (value && value.import) {
        const imp = Array.isArray(value.import) ? value.import : [value.import];
        return [name, { ...value, import: [GOOGLE_FONTS_ON, ...imp] }];
      }
      return [name, value];
    })
  );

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

// wordpress.org: no Pro-lock styling in the free plugin. bpl-tools 2.3.0 keeps
// .labelPro and the Pro badges inside ProControls (not used here), but its
// Components/Notice/style.scss still carries .bPlNotice.premium. This plugin
// never renders that class, so its selectors are dropped from the built CSS
// (a rule left with no selector is removed). The notice-hiding and Google
// Fonts @import parts this step used to have were removed: bpl-tools 2.0.1+
// no longer ships either. Remove this step once bpl-tools drops the rule.
// 2.1.3 (WP.org TRL-4): also bpl-tools' unused Pro plan / sale styles (.fcPlanPro, .bPlInspectorInfo .onSale).
const PRO_LOCK_SELECTOR = /\.(labelPro|bplProIdentifier|bPlProBadge|blockProBadge|bpscProActive|bpscProPrice|fcPlanPro|onSale|bPlInspectorInfo|bp3dWelcomePlan|bPlDashboardProAds)\b|\.bPlNotice\.premium\b|\.isUnlocked\b|#apbDashboard\b/;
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
            if (!PRO_LOCK_SELECTOR.test(css)) continue;
            const root = postcss.parse(css);
            root.walkRules((rule) => {
              const keep = rule.selectors.filter((sel) => !PRO_LOCK_SELECTOR.test(sel));
              if (keep.length === rule.selectors.length) return;
              if (!keep.length) rule.remove();
              else rule.selectors = keep;
            });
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

// WP.org STD-7 / LIB-4 (2.1.3): bpl-tools ships some editor CSS with global names, and some
// rules for screens this plugin never shows. bpl-tools is not edited; the built CSS is
// adjusted here instead:
// • dropped: block-icon recolouring (svg.bPlBlockIcon, affects every plugin's icons), the
//   editor-canvas width override, and rules for classes nothing in this plugin renders
//   (date picker, rate-us, licence pricing, dashboard demo gallery / buttons, video player);
// • scoped to the editor's own panels (inspector, popovers, modals): the spacing utilities
//   (.mt10, .gap5 …), .active, .panel-custom-*, and the icon-button dashicon rule;
// • full-width alignment only for this plugin's own blocks (data-type = their block names).
const BLOCK_NAMESPACES = [...new Set(
  require("fs").readdirSync(path.resolve(__dirname, "src"), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => path.resolve(__dirname, "src", d.name, "block.json"))
    .filter((f) => require("fs").existsSync(f))
    .map((f) => (JSON.parse(require("fs").readFileSync(f, "utf8")).name || "").split("/")[0])
    .filter(Boolean)
)];
// Full names of this plugin's blocks, for src/utils/inspectorMarker.js (BPSC_BLOCK_NAMES).
const BLOCK_NAMES = require("fs").readdirSync(path.resolve(__dirname, "src"), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => path.resolve(__dirname, "src", d.name, "block.json"))
  .filter((f) => require("fs").existsSync(f))
  .map((f) => JSON.parse(require("fs").readFileSync(f, "utf8")).name)
  .filter(Boolean);
const blockNames = new webpack.DefinePlugin({ BPSC_BLOCK_NAMES: JSON.stringify(BLOCK_NAMES) });
const OWN_BLOCKS = BLOCK_NAMESPACES.map((ns) => `[data-type^="${ns}/"]`).join(", ");
const LIB_DROP = /svg\.bPlBlockIcon|^\.edit-post-visual-editor \.editor-styles-wrapper$|\.(CalendarDay|DayPickerNavigation|rateUs|pricingLicense|bPlDashboardButtons|bPlDashboardContainer|bPlDashboardDemosGallery|bPlVideoPlayer|pricingMultiPlanFeatures|pricingLoadingSpinner|pricingFeatureCheck|bPlDashboardPricingLoading|bPlDashboardFeatureCompareLoading|fcSpinner)/;
// 2.1.4 (LIB-4): bpl-tools classes that nothing in this plugin prints, checked against every built .js and .php
// file. The icon library's names (.bPlIconLibrary…) are made at run time, so they stay.
const LIB_EDITOR_DROP = /\.(gap(0|3|5|10|15|20|35)|mt(3|30|35)|mb(3|15|20|30|35)|m[lr]\d+|flex[3-6]|bPlNowEditing|bPlAutoTab|bPlToolbar|helpTooltip|helpItem|bPlMediaPlaceholder|bPlUrlInput|bplMediaAreaErrorMessage|bPlColorPopover|bplAdvRangeColor|bPlGap(0|3|5|10|15|20|35)|bPlMT(0|3|30|35)|bPlMB(0|3|20|30|35)|bPlM[LR]\d+|panel-custom-tab|custom-single-tab|css-(wdf2ti-Wrapper|19yq0mf-BeforeIconWrapper|5p7d2w-ThumbWrapper))(?![\w-])/;
const LIB_SCOPE = /^(\.(m[tblr]|gap)\d+\b|\.active\b|\.panel-custom-|\.components-button\.has-icon \.dashicon)/;
// Only while one of this plugin's blocks is selected: src/utils/inspectorMarker.js then puts the class
// bpsc-block-selected on <body>. :where() keeps the specificity of the original rule.
const EDITOR_UI = ":where(body.bpsc-block-selected) :where(.block-editor-block-inspector, .components-popover, .components-modal__frame)";
// 2.1.4 (STD-7): the shared .bPl… / .bpl… classes of bpl-tools in the two editor stylesheets, so they do not
// style the blocks of other plugins that use the same library. They count while one of this plugin's blocks
// is selected (inspector, pop-ups, dialogs) and always inside its blocks (canvas, inserter preview).
// The dashboard and front-end stylesheets load only on this plugin's own screens / blocks. .bpl-sc-… is ours.
const LIB_EDITOR_FILES = /^(index|lead-quiz-section[\\/]index)\.css$/;
const LIB_CLASS = /\.(bPl|bpl(?!-sc))/;
const LIB_SELECTED = `:where(body.bpsc-block-selected, ${OWN_BLOCKS})`;
// bpl-tools keyframes with generic names get this plugin's prefix (with their uses in the same file).
const LIB_KEYFRAMES = { open: "bpsc-open", toastSlideInUp: "bpsc-toastSlideInUp", bPlToastSlideInUp: "bpsc-bPlToastSlideInUp", bPlIconLibraryOpen: "bpsc-bPlIconLibraryOpen", bPlDeviceControlReveal: "bpsc-bPlDeviceControlReveal", bPlLoadingSpin: "bpsc-bPlLoadingSpin" };
// Keyframes of dropped (unused) bpl-tools rules.
const LIB_DROP_KEYFRAMES = /^(bplPricingSpin|bplFeatureCompareSpin)$/;
const LIB_FULL_ALIGN = /^(\.wp-block|\.block-editor-block-list__block)\[data-align=["']?full["']?\]$/;
// 2.1.4 (STD-7): the Swiper library's own rules (.swiper…) count only inside the two blocks that use it, so they
// do not restyle a slider of the theme or another plugin on the same page. :where() keeps the specificity. Its
// :root defaults become fallbacks where they are used (a site's own --swiper-… value still wins), its :host rule
// (web component, not used here) goes, and its font and keyframes get this plugin's prefix.
const SWIPER_BLOCKS = ":where(.wp-block-bpsc-slider-section, .wp-block-b-blocks-testimonials-pro)";
const SWIPER_ROOT = { "--swiper-theme-color": "#007aff", "--swiper-navigation-size": "44px" };
const scopeSwiper = (root) => {
  let changed = false;
  root.walkRules((rule) => {
    if (rule.parent && rule.parent.type === "atrule" && /keyframes/i.test(rule.parent.name)) return;
    if (rule.selector === ":host") { rule.remove(); changed = true; return; }
    if (rule.selector === ":root") {
      rule.walkDecls((d) => {
        if (!(d.prop in SWIPER_ROOT)) return;
        if (d.value !== SWIPER_ROOT[d.prop]) throw new Error(`Swiper default ${d.prop} is now ${d.value}: update SWIPER_ROOT`);
        d.remove();
        changed = true;
      });
      if (!rule.nodes.length) rule.remove();
      return;
    }
    const next = rule.selectors.map((s) => (/^(button)?\.swiper(?![a-z])/.test(s.trim()) ? `${SWIPER_BLOCKS} ${s.trim()}` : s));
    if (next.join() !== rule.selectors.join()) { rule.selectors = next; changed = true; }
  });
  root.walkAtRules(/keyframes$/i, (at) => {
    if (at.params.trim() === "swiper-preloader-spin") { at.params = "bpsc-swiper-preloader-spin"; changed = true; }
  });
  root.walkDecls((d) => {
    const v = d.value
      .replace(/var\((--swiper-(?:theme-color|navigation-size))\)/g, (m, k) => `var(${k},${SWIPER_ROOT[k]})`)
      .replace(/(^|[\s,"'])swiper-icons(?=$|[\s,"'])/g, (m, pre) => (/^font(-family)?$/i.test(d.prop) ? `${pre}bpsc-swiper-icons` : m))
      .replace(/(^|[\s,])swiper-preloader-spin(?=$|[\s,])/g, (m, pre) => (/^(-webkit-)?animation(-name)?$/i.test(d.prop) ? `${pre}bpsc-swiper-preloader-spin` : m));
    if (v !== d.value) { d.value = v; changed = true; }
  });
  return changed;
};
class ScopeLibraryCSS {
  apply(compiler) {
    const { Compilation, sources } = compiler.webpack;
    const postcss = require("postcss");
    compiler.hooks.thisCompilation.tap("ScopeLibraryCSS", (compilation) => {
      compilation.hooks.processAssets.tap(
        { name: "ScopeLibraryCSS", stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 2 },
        (assets) => {
          for (const name of Object.keys(assets)) {
            if (!name.endsWith(".css")) continue;
            const root = postcss.parse(assets[name].source().toString());
            let changed = false;
            root.walkRules((rule) => {
              if (rule.parent && rule.parent.type === "atrule" && /keyframes/i.test(rule.parent.name)) return;
              const next = [];
              for (const sel of rule.selectors) {
                const s = sel.trim();
                if (LIB_DROP.test(s) || (LIB_EDITOR_FILES.test(name) && LIB_EDITOR_DROP.test(s))) { changed = true; continue; }
                if (LIB_FULL_ALIGN.test(s)) { next.push(`${s}:where(${OWN_BLOCKS})`); changed = true; continue; }
                if (LIB_EDITOR_FILES.test(name) && LIB_CLASS.test(s)) { next.push(`${LIB_SELECTED} ${s}`); changed = true; continue; }
                if (LIB_SCOPE.test(s)) { next.push(`${EDITOR_UI} ${s}`); changed = true; continue; }
                next.push(sel);
              }
              if (!next.length) rule.remove();
              else rule.selectors = next;
            });
            root.walkAtRules((at) => {
              if (/keyframes$/i.test(at.name) && LIB_DROP_KEYFRAMES.test(at.params.trim())) { at.remove(); changed = true; return; }
              if (/keyframes$/i.test(at.name) && LIB_KEYFRAMES[at.params.trim()]) { at.params = LIB_KEYFRAMES[at.params.trim()]; changed = true; }
            });
            root.walkDecls(/^(-webkit-)?animation(-name)?$/i, (decl) => {
              const v = decl.value.replace(/(^|[\s,])(open|toastSlideInUp|bPlToastSlideInUp|bPlIconLibraryOpen|bPlDeviceControlReveal|bPlLoadingSpin)(?=$|[\s,])/g, (m, pre, k) => pre + LIB_KEYFRAMES[k]);
              if (v !== decl.value) { decl.value = v; changed = true; }
            });
            if (scopeSwiper(root)) changed = true;
            root.walkAtRules((at) => { if (at.nodes && !at.nodes.length) at.remove(); });
            if (changed) compilation.updateAsset(name, new sources.RawSource(root.toString()));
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
            let php = assets[name].source().toString();
            const before = php;
            if (php.startsWith("<?php") && !php.includes("ABSPATH")) {
              php = php.replace(/^<\?php\s*/, `<?php ${ABSPATH_GUARD} `);
            }
            // build/index.js is every block.json's editorScript ("file:../index.js"). Without a shared
            // handle WordPress registers it once per block and the editor prints it ~60 times; with
            // 'handle' all blocks (and section-collection.php) use the one bpsc-script handle.
            if (name === "index.asset.php" && !php.includes("'handle'")) {
              php = php.replace("return array(", "return array('handle' => 'bpsc-script', ");
            }
            if (php !== before) compilation.updateAsset(name, new sources.RawSource(php));
          }
        }
      );
    });
  }
}

module.exports = {
  ...defaultConfig,
  // Never bundle a copy of React's JSX runtime (Plugin Check error
  // "inlines react/jsx-runtime"): send it to wp.element instead. See the shim.
  resolve: {
    ...defaultConfig.resolve,
    alias: {
      ...( defaultConfig.resolve && defaultConfig.resolve.alias ),
      "react/jsx-runtime$": path.resolve(__dirname, "build-tools/jsx-runtime-shim.js"),
      "react/jsx-dev-runtime$": path.resolve(__dirname, "build-tools/jsx-runtime-shim.js"),
    },
  },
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
      // code"). bpl-tools and our own src both use immer 11.2.26; bpl-tools gets its
      // own pinned copy, installed as `immer-bpl`.
      {
        include: LIBRARY,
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
      // 2.1.4 (STD-4): the section, plan and feature names of the dashboard can be translated.
      {
        test: /[\\/]src[\\/]admin[\\/]Dashboard[\\/]utils[\\/](proBlocks|product)\.json$/,
        type: "javascript/auto",
        loader: path.resolve(__dirname, "build-tools/translate-json-loader.js"),
      },
      // wordpress.org: every translatable string needs this plugin's text domain.
      // bpl-tools (and a few of our own files) call __() without one; add
      // 'section-collection' before Babel compiles the file
      // (build-tools/add-text-domain-loader.js, same as Alert Box Block).
      // Calls that already pass a domain are left exactly as they are.
      {
        test: /\.jsx?$/,
        enforce: "pre",
        include: [LIBRARY, path.resolve(__dirname, "src")],
        exclude: /node_modules/,
        use: {
          loader: path.resolve(__dirname, "build-tools/add-text-domain-loader.js"),
          options: { domain: "section-collection" },
        },
      },
      // 2.1.4 (STD-4): plain labels of bpl-tools controls can be translated.
      {
        test: /\.jsx?$/,
        enforce: "pre",
        include: [path.resolve(LIBRARY, "Components"), ADVANCED_COPY],
        exclude: /node_modules/,
        use: { loader: path.resolve(__dirname, "build-tools/translate-labels-loader.js"), options: { domain: "section-collection" } },
      },
      // 2.1.4 (STD-3): bpl-tools panels also open on WordPress 6.3 / 6.4 and in Appearance > Widgets.
      {
        test: /\.jsx?$/,
        enforce: "pre",
        include: [LIBRARY, ADVANCED_COPY],
        exclude: /node_modules/,
        loader: path.resolve(__dirname, "build-tools/editor-compat-loader.js"),
      },
      // wordpress.org: no premium/licence branches in this plugin. The bpl-tools
      // dashboard components (and the dashboard code that
      // feeds them) branch on an `isPremium` flag that is always false here;
      // the loader makes it a constant so the minifier drops those branches
      // (build-tools/strip-premium-loader.js, same as Alert Box Block).
      // In bpl-tools/Advanced `isPremium` is only a feature switch, and the Ticker
      // block has every feature for everyone: there it becomes a constant true
      // (2.1.4, TRL-4), so the panels stay and the switch is gone.
      {
        test: /\.jsx?$/,
        enforce: "pre",
        include: path.resolve(LIBRARY, "Advanced"),
        exclude: /node_modules/,
        use: { loader: path.resolve(__dirname, "build-tools/strip-premium-loader.js"), options: { value: true } },
      },
      {
        test: /\.jsx?$/,
        enforce: "pre",
        include: [
          LIBRARY,
          path.resolve(__dirname, "src/admin"),
          path.resolve(__dirname, "src/backend"),
        ],
        exclude: [/node_modules/, path.resolve(LIBRARY, "Advanced")],
        use: { loader: path.resolve(__dirname, "build-tools/strip-premium-loader.js") },
      },
    ],
  },
  entry: withGoogleFonts({
    ...defaultConfig.entry(),
    "admin-dashboard": "./src/admin/dashboard.js",
    "admin-submissions": "./src/admin/Submissions/index.js",
    // Lead Quiz is a FREE section with its own self-contained editor bundle
    // (kept out of the shared `index` bundle so its quiz-engine code only loads
    // on pages that use it). Builds to build/lead-quiz-section/.
    "lead-quiz-section/index": "./src/lead-quiz-section/index.js",
  }),
  plugins: [...plugins, safeGetCSS, safeSolidBackground, blockNames, new ESLintPlugin(), new StripProLockCSS(), new ScopeLibraryCSS(), new GuardAssetPhp()],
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
