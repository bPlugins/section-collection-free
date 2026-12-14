<?php
/**
 * Plugin Name: Section Collection
 * Description: A versatile section collection plugin featuring essential UI blocks to craft impactful, engaging, and user-centric web pages.
 * Version: 2.1.0
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: section-collection
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

/*
 * Two copies of Section Collection active (for example this one and another
 * build in a second folder) → bail before redeclaring anything, so there is no
 * "cannot redeclare" fatal, and deactivate this copy so the other one stays.
 */
if ( defined( 'BPSC_PLUGIN_VERSION' ) ) {
	$bpsc_dup_file = __FILE__;
	add_action( 'admin_init', function () use ( $bpsc_dup_file ) {
		if ( ! function_exists( 'deactivate_plugins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}
		deactivate_plugins( plugin_basename( $bpsc_dup_file ) );
	} );
	return;
}

// Constant
$bpsc_host     = isset( $_SERVER['HTTP_HOST'] ) ? sanitize_text_field( wp_unslash( $_SERVER['HTTP_HOST'] ) ) : '';
$bpsc_is_local = $bpsc_host && ( preg_match( '/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/', $bpsc_host ) || preg_match( '/\.(local|test)(:\d+)?$/', $bpsc_host ) );
// Real plugin version (for display). BPSC_VERSION is the asset cache-bust
// token — it becomes time() locally so dev builds always reload.
define( 'BPSC_PLUGIN_VERSION', '2.1.0' );
define( 'BPSC_VERSION', $bpsc_is_local ? (string) time() : BPSC_PLUGIN_VERSION );
define( 'BPSC_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'BPSC_DIR_PATH', plugin_dir_path( __FILE__ ) );

// Freemius lite SDK (opt-in usage data only, no licensing). Defines sc_fs().
if ( ! function_exists( 'sc_fs' ) ) {
	require_once BPSC_DIR_PATH . 'includes/fs-lite.php';

	// Remove the Freemius "Add-Ons" item (admin.php?page=section-collection-addons)
	// from the Section Collection sidebar. Freemius still registers the page even
	// when its visibility filter returns false (and re-shows it whenever you're on
	// that page), so we drop the menu link after Freemius builds the menu — it hooks
	// admin_menu at WP_FS__LOWEST_PRIORITY (999999999) — and redirect direct hits.
	// The redirect must happen here, not on admin_init: WordPress checks page access
	// (wp-admin/includes/menu.php) right after admin_menu and before admin_init, so a
	// removed page would die with "Sorry, you are not allowed to access this page."
	add_action( 'admin_menu', function () {
		remove_submenu_page( 'section-collection', 'section-collection-addons' );
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only menu gate, no state change.
		if ( isset( $_GET['page'] ) && 'section-collection-addons' === sanitize_text_field( wp_unslash( $_GET['page'] ) ) ) {
			wp_safe_redirect( admin_url( 'admin.php?page=section-collection' ) );
			exit;
		}
	}, PHP_INT_MAX );
}

// sc_can_use_pro / sc_can_use_section (and their filters) were public API in
// earlier versions; site code may call them or hook `add_filter( 'sc_can_use_pro', … )`,
// so they stay defined. This plugin has no paid features: the answer is false.
// phpcs:disable WordPress.NamingConventions.PrefixAllGlobals
if ( ! function_exists( 'sc_can_use_pro' ) ) {
	/**
	 * Kept for backward compatibility. False unless a filter says otherwise.
	 *
	 * @return bool
	 */
	function sc_can_use_pro() {
		return (bool) apply_filters( 'sc_can_use_pro', false );
	}
}

if ( ! function_exists( 'sc_can_use_section' ) ) {
	/**
	 * Kept for backward compatibility. False unless a filter says otherwise.
	 *
	 * @param int|string $addon_id Passed to the filter.
	 * @return bool
	 */
	function sc_can_use_section( $addon_id = 0 ) {
		return (bool) apply_filters( 'sc_can_use_section', false, $addon_id );
	}
}
// phpcs:enable WordPress.NamingConventions.PrefixAllGlobals

// Admin dashboard (top-level menu + React SPA).
require_once BPSC_DIR_PATH . 'includes/Dashboard.php';

// Data foundation: shared entries table, module registry, REST API, privacy
// tools and the Submissions admin page.
require_once BPSC_DIR_PATH . 'includes/Data/Entries.php';
// Opt-in data cleanup on plugin deletion (no uninstall.php — see BPSCEntries::uninstall()).
add_action( 'uninstall_' . plugin_basename( __FILE__ ), [ 'BPSCEntries', 'uninstall' ] );
// WordPress only fires `uninstall_{plugin}` when the plugin has an uninstall
// callback on record. Register ours once, and ONLY if none exists, so a
// callback registered by the Freemius SDK is never overwritten.
add_action(
	'admin_init',
	function () {
		$bpsc_basename  = plugin_basename( BPSC_DIR_PATH . 'section-collection.php' );
		$bpsc_callbacks = (array) get_option( 'uninstall_plugins', [] );
		if ( empty( $bpsc_callbacks[ $bpsc_basename ] ) ) {
			register_uninstall_hook( BPSC_DIR_PATH . 'section-collection.php', [ 'BPSCEntries', 'uninstall' ] );
		}
	}
);
require_once BPSC_DIR_PATH . 'includes/Data/Module.php';
require_once BPSC_DIR_PATH . 'includes/Data/Modules/Newsletter.php';
require_once BPSC_DIR_PATH . 'includes/Data/Modules/Contact.php';
require_once BPSC_DIR_PATH . 'includes/Data/Registry.php';
require_once BPSC_DIR_PATH . 'includes/Data/RestController.php';
require_once BPSC_DIR_PATH . 'includes/Data/Privacy.php';
require_once BPSC_DIR_PATH . 'includes/Data/NewsletterNotify.php';
require_once BPSC_DIR_PATH . 'includes/Data/ContactNotify.php';
require_once BPSC_DIR_PATH . 'includes/Data/Breadcrumbs.php';
require_once BPSC_DIR_PATH . 'includes/Data/SiteBanner.php';
require_once BPSC_DIR_PATH . 'includes/Submissions.php';
new BPSCRestController();
new BPSCPrivacy();
new BPSCNewsletterNotify();
new BPSCContactNotify();
new BPSCSiteBanner();
register_activation_hook( __FILE__, [ 'BPSCEntries', 'install' ] );

// Template Library (editor toolbar browser + bBlocks dependency manager).
require_once BPSC_DIR_PATH . 'includes/Templates/Templates.php';

if( !class_exists( 'BPSCPlugin' ) ){
	class BPSCPlugin{
		function __construct(){
			add_action( 'init', [ $this, 'onInit' ] );
			add_filter( 'block_type_metadata', [ $this, 'versionBlockAssets' ] );
			add_filter( 'block_editor_settings_all', [ $this, 'addLeafletEditorIframeStyle' ] );
			add_action( 'enqueue_block_editor_assets', [ $this, 'enqueueAssets' ] );
			add_action( 'wp_enqueue_scripts', [ $this, 'enqueueScripts' ] );
			add_action( 'wp_enqueue_scripts', [ $this, 'enqueueLeaflet' ] );
			add_action( 'enqueue_block_editor_assets', [ $this, 'enqueueLeaflet' ] );
			add_filter( 'block_categories_all', [$this, 'registerCategories'] );
		}

		function onInit(){
			// Local copies of the default fonts used by About Us, Team, FAQ, Call to Action, Info List and
			// Pricing Table (no Google Fonts request for a font nobody chose). Those blocks list this handle
			// in their block.json "style", so it only loads where they are used. WPORG-AUDIT item 20.
			wp_register_style( 'bpsc-local-fonts', BPSC_DIR_URL . 'assets/fonts/local-fonts.css', [], BPSC_VERSION );

			$blocks =['testimonial_block', 'timeline_block', 'ticker', 'about-us', 'team-section', 'faq', 'call-to-actions', 'info-list-block', 'hero-section', 'pricing-table-section', 'feature-details', 'info-grid', 'feature-overview-section', 'modern-faq-section', "money-back-guarantee-card", "flip-box-section", "service-section", "counter-section", "fancy-image-box-section", "floating-image-section", "brand-sponsor-section", "slider-section", "mission-and-vision-section", "masonry-image-carousel", "multi-tab-timeline-section", "image-comparison-section", "video-showcase-section", "chart-section", "progress-section", "storytelling-section", "recommendation-section", "filterable-showcase-section", "carousel-testimonial-section", "resource-download-section","snippet-copy-section", "floating-cta-section", "orbiting-team-section", "map-section", "schedule-section", "how-it-works-section", "open-positions-section", "pricing-toggle-section", "social-proof-wall-section", "awards-recognition-section", "tabbed-feature-showcase-section", "food-menu-section", "roi-calculator-section", "press-mentions-section", "project-portfolio-section", "lead-quiz-section", "announcement-bar-section", "footer-section", "header-section", "newsletter-section", "donation-campaign-section", "contact-form-section", "inner-page-banner-section", "latest-posts-section", "gallery-section", "product-grid-section", "review-summary-section", "comparison-table-section"];
			// Sections turned off from the dashboard Blocks page are skipped.
			$disabled = (array) get_option( 'bpscDisabledBlocks', [] );

			foreach ( $blocks as $block ) {
				$blockJson = __DIR__ . "/build/{$block}/block.json";

				if ( $disabled && file_exists( $blockJson ) ) {
					$meta = json_decode( (string) file_get_contents( $blockJson ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- reading a bundled local block.json.
					if ( isset( $meta['name'] ) && in_array( $meta['name'], $disabled, true ) ) {
						continue;
					}
				}

				register_block_type( __DIR__ . "/build/".$block );
			}
		}
		/**
		 * Block CSS is enqueued as view.css?ver=<block.json "version">, and that version never changed
		 * between releases (1.0.0), so browsers and CDNs (Cloudflare caches for a year) kept serving the
		 * old file after an update and CSS fixes stayed hidden. Give every block of THIS plugin (recognised by where its block.json lives) the plugin version instead, so each release gets
		 * new asset URLs. Block scripts already carry a content hash from their .asset.php files.
		 *
		 * @param array $metadata Block metadata from block.json.
		 * @return array
		 */
		function versionBlockAssets( $metadata ) {
			if ( ! empty( $metadata['file'] ) && 0 === strpos( wp_normalize_path( $metadata['file'] ), wp_normalize_path( BPSC_DIR_PATH ) ) ) {
				$metadata['version'] = BPSC_VERSION;

				// Default and example pictures ship in assets/ and are written in block.json as
				// "bpsc-asset:<path>" (see src/utils/assets.js); turn them into real URLs.
				foreach ( [ 'attributes', 'example' ] as $key ) {
					if ( ! empty( $metadata[ $key ] ) && is_array( $metadata[ $key ] ) ) {
						array_walk_recursive( $metadata[ $key ], [ $this, 'resolveAssetToken' ] );
					}
				}

				// Product Grid needs WooCommerce: while it is inactive the block stays registered
				// (so pages that use it keep their settings) but is hidden from the inserter.
				if ( isset( $metadata['name'] ) && 'bpsc/product-grid-section' === $metadata['name'] && ! $this->isWooActive() ) {
					$metadata['supports']             = isset( $metadata['supports'] ) && is_array( $metadata['supports'] ) ? $metadata['supports'] : [];
					$metadata['supports']['inserter'] = false;
				}
			}
			return $metadata;
		}

		/**
		 * Replace the "bpsc-asset:" token in a string with the plugin's assets/ URL.
		 *
		 * @param mixed $value Value to update (by reference).
		 */
		public function resolveAssetToken( &$value ) {
			if ( is_string( $value ) && false !== strpos( $value, 'bpsc-asset:' ) ) {
				$value = str_replace( 'bpsc-asset:', BPSC_DIR_URL . 'assets/', $value );
			}
		}

		/**
		 * Whether WooCommerce is loaded. Only valid from `init` on: plugins load alphabetically, so
		 * Section Collection is included BEFORE WooCommerce and checking at include time would be false.
		 * Filterable (`bpsc_woocommerce_active`) so tests can simulate an inactive store.
		 *
		 * @return bool
		 */
		function isWooActive() {
			return (bool) apply_filters( 'bpsc_woocommerce_active', class_exists( 'WooCommerce' ) && function_exists( 'wc_get_products' ) );
		}

		function enqueueAssets(){
			wp_enqueue_style( 'bndl-style', BPSC_DIR_URL . 'build/index.css', [], BPSC_VERSION );
			wp_enqueue_script( 'bndl-script', BPSC_DIR_URL . 'build/index.js', ['wp-blocks', 'wp-i18n'], BPSC_VERSION, true );
			wp_set_script_translations( 'bndl-script', 'section-collection', BPSC_DIR_PATH . 'languages' );

			// Expose the disabled-blocks list to the editor. Every block bundle
			// (build/index.js) registers all of its blocks client-side, so the server-side register_block_type skip
			// alone doesn't hide a disabled block in the editor — the bundles read
			// this global and unregister the disabled ones. Attached to wp-blocks
			// (a dependency of the bundle) so it's set before it runs.
			$disabled = array_values( (array) get_option( 'bpscDisabledBlocks', [] ) );
			// Inner Page Banner: which page currently holds the "Whole site" banner.
			$site_banner = BPSCSiteBanner::get();
			$site_info   = $site_banner ? [
				'id'    => (int) $site_banner['post_id'],
				'title' => wp_strip_all_tags( get_the_title( (int) $site_banner['post_id'] ) ),
			] : null;
			// Product Grid (WooCommerce): the editor bundle registers the block as a "needs WooCommerce"
			// stub unless active is true, and the preview reads the store settings below.
			$woo = [ 'active' => false ];
			if ( $this->isWooActive() ) {
				$woo = [
					'active'         => true,
					'hideOutOfStock' => 'yes' === get_option( 'woocommerce_hide_out_of_stock_items' ),
					'ajaxAdd'        => 'yes' === get_option( 'woocommerce_enable_ajax_add_to_cart' ),
					'ratings'        => function_exists( 'wc_review_ratings_enabled' ) ? (bool) wc_review_ratings_enabled() : true,
					'shopUrl'        => function_exists( 'wc_get_page_permalink' ) ? esc_url_raw( wc_get_page_permalink( 'shop' ) ) : '',
				];
			}
			wp_add_inline_script(
				'wp-blocks',
				'window.bpscWc = ' . wp_json_encode( $woo ) . ';window.bpscDisabledBlocks = ' . wp_json_encode( $disabled ) . ';window.bpscAssetsUrl = ' . wp_json_encode( esc_url_raw( BPSC_DIR_URL . 'assets/' ) ) . ';window.bpscIpbSite = ' . wp_json_encode( [ 'banner' => $site_info, 'headerSelector' => BPSCSiteBanner::default_selector(), 'titleSelector' => BPSCSiteBanner::default_title_selector(), 'canSet' => current_user_can( 'edit_theme_options' ) ] ) . ';',
				'after'
			);

			$this->enqueueTemplateLibrary();
		}

		// Template Library: editor toolbar browser + bBlocks dependency manager.
		function enqueueTemplateLibrary(){
			$bblocks = \SectionCollection\Inc\Templates\Templates::status_array();

			// When bBlocks is active it renders its own Template Library button.
			// Don't load ours too — that would show a duplicate button. (Our
			// library exists mainly to bootstrap bBlocks when it's missing.)
			if ( ! empty( $bblocks['active'] ) ) {
				return;
			}

			$asset_file = BPSC_DIR_PATH . 'build/template-library.asset.php';
			$asset      = file_exists( $asset_file ) ? require $asset_file : [ 'dependencies' => [], 'version' => BPSC_VERSION ];

			// wp.ajax (imperative AJAX) is a global, not an import, so webpack
			// won't list wp-util/jquery — add the runtime globals explicitly.
			$deps = array_values( array_unique( array_merge(
				$asset['dependencies'],
				[ 'wp-util', 'wp-data', 'wp-dom-ready', 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-i18n', 'jquery' ]
			) ) );

			wp_enqueue_script( 'bpsc-template-library', BPSC_DIR_URL . 'build/template-library.js', $deps, $asset['version'], false );
			wp_set_script_translations( 'bpsc-template-library', 'section-collection', BPSC_DIR_PATH . 'languages' );

			if ( file_exists( BPSC_DIR_PATH . 'build/template-library.css' ) ) {
				wp_enqueue_style( 'bpsc-template-library', BPSC_DIR_URL . 'build/template-library.css', [], $asset['version'] );
			}

			wp_localize_script( 'bpsc-template-library', 'scTemplateLibrary', [
				'nonce'      => wp_create_nonce( 'wp_ajax' ),
				'ajaxUrl'    => admin_url( 'admin-ajax.php' ),
				'pricingUrl' => admin_url( 'admin.php?page=section-collection#/pricing' ),
				'logo'       => BPSC_DIR_URL . 'assets/logo.svg',
				'bblocks'    => $bblocks,
			] );
		}

		function enqueueScripts(){
			wp_enqueue_script( 'bndl-advanced-script', BPSC_DIR_URL . 'build/advanced.js', [], BPSC_VERSION, true );
		}

		function registerCategories( $categories ){
			return array_merge( [ [
				'slug'	=> 'section-collection',
				'title'	=> __( 'Section Collection', 'section-collection' ),
			] ], $categories );
		} 
		function enqueueLeaflet() {
			// is_admin() covers the block editor. On the frontend we also check
			// the full template (FSE template parts / synced patterns), since
			// has_block() on post content alone can miss blocks placed there.
			$has_map = is_admin() || has_block( 'bpsc/map-section' );

			if ( ! $has_map && function_exists( 'wp_is_block_theme' ) && wp_is_block_theme() ) {
				global $_wp_current_template_content;
				if ( ! empty( $_wp_current_template_content ) && has_block( 'bpsc/map-section', $_wp_current_template_content ) ) {
					$has_map = true;
				}
			}

			if ( $has_map ) {
				$leaflet_js  = BPSC_DIR_PATH . 'assets/leaflet/leaflet.js';
				$leaflet_css = BPSC_DIR_PATH . 'assets/leaflet/leaflet.css';

				if ( file_exists( $leaflet_css ) ) {
					wp_enqueue_style(
						'leaflet',
						BPSC_DIR_URL . 'assets/leaflet/leaflet.css',
						[],
						'1.9.4'
					);
				}
				if ( file_exists( $leaflet_js ) ) {
					wp_enqueue_script(
						'leaflet',
						BPSC_DIR_URL . 'assets/leaflet/leaflet.js',
						[],
						'1.9.4',
						true
					);
				}
			}
		}

		/**
		 * The modern block editor renders the canvas inside an iframe with its own
		 * document. Styles enqueued via enqueue_block_editor_assets land in the
		 * OUTER page, not the iframe, so Leaflet's CSS never reaches the map and
		 * tiles render unstyled/scattered in the editor. Injecting the bundled
		 * Leaflet CSS through the editor settings 'styles' array places it inside
		 * the iframe canvas, which is where the block (and therefore the map)
		 * actually renders.
		 */
		function addLeafletEditorIframeStyle( $settings ) {
			$leaflet_css_path = BPSC_DIR_PATH . 'assets/leaflet/leaflet.css';
			if ( ! isset( $settings['styles'] ) || ! is_array( $settings['styles'] ) ) {
				$settings['styles'] = [];
			}
			if ( file_exists( $leaflet_css_path ) ) {
				$settings['styles'][] = [
					'css' => file_get_contents( $leaflet_css_path ), // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Reading a bundled local CSS file.
				];
			}
			return $settings;
		}
	}

	
	new BPSCPlugin();
}

