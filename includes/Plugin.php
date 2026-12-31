<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

/**
 * The main plugin class: registers the blocks and loads the editor and front-end assets.
 * In its own file (not in section-collection.php) so it is declared only after the
 * main file's "another copy is already loaded" check: a class written straight into
 * that file is declared by PHP before the check runs ("Cannot declare class" when
 * Section Collection Pro is loaded first).
 */
class BPSCPlugin{
	function __construct(){
		add_action( 'init', [ $this, 'onInit' ] );
		add_filter( 'block_type_metadata', [ $this, 'versionBlockAssets' ] );
		add_filter( 'block_editor_settings_all', [ $this, 'addLeafletEditorIframeStyle' ] );
		add_action( 'enqueue_block_editor_assets', [ $this, 'enqueueAssets' ] );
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
			$blockJson = BPSC_DIR_PATH . "build/{$block}/block.json";

			if ( $disabled && file_exists( $blockJson ) ) {
				$meta = json_decode( (string) file_get_contents( $blockJson ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- reading a bundled local block.json.
				if ( isset( $meta['name'] ) && in_array( $meta['name'], $disabled, true ) ) {
					continue;
				}
			}

			register_block_type( BPSC_DIR_PATH . "build/".$block );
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

			// Before WordPress 6.5 the shared handle in build/index.asset.php is not read, so the editor
			// bundle was loaded again for every block. Name the handle enqueueAssets() uses instead.
			if ( isset( $metadata['editorScript'] ) && [ 'file:../index.js' ] === (array) $metadata['editorScript'] && ! is_wp_version_compatible( '6.5' ) ) {
				$metadata['editorScript'] = 'bpsc-script';
			}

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
		// Dependencies and version from the build (build/index.asset.php). Its 'handle' is bpsc-script,
		// the same handle every block.json editorScript resolves to, so the bundle loads once.
		$asset_file = BPSC_DIR_PATH . 'build/index.asset.php';
		$asset      = is_readable( $asset_file ) ? include $asset_file : [];
		$deps       = array_values( array_unique( array_merge( [ 'wp-blocks', 'wp-i18n' ], (array) ( $asset['dependencies'] ?? [] ) ) ) );
		$version    = $asset['version'] ?? BPSC_VERSION;
		wp_enqueue_style( 'bpsc-style', BPSC_DIR_URL . 'build/index.css', [], $version );
		wp_enqueue_script( 'bpsc-script', BPSC_DIR_URL . 'build/index.js', $deps, $version, true );
		wp_set_script_translations( 'bpsc-script', 'section-collection' );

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
			'window.bpscWc = ' . wp_json_encode( $woo ) . ';window.bpscDisabledBlocks = ' . wp_json_encode( $disabled ) . ';window.bpscAdminUrl = ' . wp_json_encode( esc_url_raw( admin_url() ) ) . ';window.bpscAssetsUrl = ' . wp_json_encode( esc_url_raw( BPSC_DIR_URL . 'assets/' ) ) . ';window.bpscIpbSite = ' . wp_json_encode( [ 'banner' => $site_info, 'headerSelector' => BPSCSiteBanner::default_selector(), 'titleSelector' => BPSCSiteBanner::default_title_selector(), 'canSet' => current_user_can( 'edit_theme_options' ) ] ) . ';',
			'after'
		);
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
					'bpsc-leaflet',
					BPSC_DIR_URL . 'assets/leaflet/leaflet.css',
					[],
					'1.9.4'
				);
			}
			if ( file_exists( $leaflet_js ) ) {
				wp_enqueue_script(
					'bpsc-leaflet',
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
