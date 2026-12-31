<?php
/**
 * Section Collection — admin dashboard (top-level menu + React SPA).
 *
 * Ported from the bBlocks dashboard. Registers a top-level "Section Collection"
 * menu that mounts the dashboard built from src/admin/dashboard.js.
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

class BPSCDashboard {
	public function __construct() {
		add_action( 'init', [ $this, 'registerSettings' ] );
		add_action( 'admin_menu', [ $this, 'adminMenu' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );

		add_action( 'wp_ajax_bpscDisabledBlocks', [ $this, 'bpscDisabledBlocks' ] );
	}

	/** REST setting that exposes the AJAX nonce to the dashboard (useWPOptionQuery('bpscUtils')). */
	public function registerSettings() {
		register_setting( 'bpscUtils', 'bpscUtils', [
			'show_in_rest'      => [
				'name'   => 'bpscUtils',
				'schema' => [ 'type' => 'string' ],
			],
			'type'              => 'string',
			'default'           => wp_json_encode( [ 'nonce' => wp_create_nonce( 'bpsc_ajax' ) ] ),
			'sanitize_callback' => 'sanitize_text_field',
		] );
	}

	public function adminMenu() {
		$menuIcon = "data:image/svg+xml;base64," . base64_encode(
			"<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='#fff'>
				<rect x='3' y='3' width='18' height='5' rx='1.5'/>
				<rect x='3' y='9.5' width='11.5' height='11.5' rx='1.5' opacity='0.9'/>
				<rect x='16' y='9.5' width='5' height='5' rx='1.5' opacity='0.6'/>
				<rect x='16' y='16' width='5' height='5' rx='1.5' opacity='0.6'/>
			</svg>"
		);

		add_menu_page(
			esc_html__( 'Section Collection', 'section-collection' ),
			esc_html__( 'Section Collection', 'section-collection' ),
			'manage_options',
			'section-collection',
			'',
			$menuIcon,
			// Not 20 (core's "Pages"): a decimal string in the free space above
			// Appearance, so no core or other plugin menu is pushed aside.
			'58.7'
		);

		add_submenu_page(
			'section-collection',
			esc_html__( 'Dashboard', 'section-collection' ),
			esc_html__( 'Dashboard', 'section-collection' ),
			'manage_options',
			'section-collection',
			[ $this, 'dashboardPage' ]
		);
	}

	public function adminEnqueueScripts( $hook ) {
		// Dashboard only — the Submissions submenu has its own bundle.
		if ( 'toplevel_page_section-collection' !== $hook ) {
			return;
		}

		wp_enqueue_media();

		// Dependencies and version from the build's asset file (like the Submissions screen),
		// plus the globals the dashboard reads at run time (media library, REST helpers).
		$asset_file = BPSC_DIR_PATH . 'build/admin-dashboard.asset.php';
		$asset      = file_exists( $asset_file ) ? include $asset_file : [];
		$deps       = array_values( array_unique( array_merge(
			isset( $asset['dependencies'] ) && is_array( $asset['dependencies'] ) ? $asset['dependencies'] : [],
			[ 'react', 'react-dom', 'wp-api', 'wp-util', 'wp-data', 'wp-components', 'wp-i18n', 'lodash', 'wp-media-utils', 'wp-core-data', 'wp-api-request', 'wp-element', 'wp-edit-post', 'wp-block-editor' ]
		) ) );
		$version    = isset( $asset['version'] ) ? (string) $asset['version'] : BPSC_VERSION;

		wp_enqueue_style(
			'bpsc-dashboard-style',
			BPSC_DIR_URL . 'build/admin-dashboard.css',
			[ 'wp-components', 'wp-edit-blocks', 'wp-block-editor' ],
			$version
		);

		wp_enqueue_script(
			'bpsc-dashboard-script',
			BPSC_DIR_URL . 'build/admin-dashboard.js',
			$deps,
			$version,
			true
		);

		wp_set_script_translations( 'bpsc-dashboard-script', 'section-collection' );
	}

	public function dashboardPage() {
		?>
		<div id='sectionCollectionDashboard' data-info='<?php echo esc_attr( wp_json_encode( [
			'version'            => BPSC_PLUGIN_VERSION,
			'nonce'              => wp_create_nonce( 'bpsc_ajax' ),
			'dirUrl'             => BPSC_DIR_URL,
			'newPageUrl'         => admin_url( 'post-new.php?post_type=page' ),
			'adminUrl'           => self_admin_url(),
		] ) ); ?>'></div>
	<?php }

	/** Persist the set of disabled section blocks (array of block names). */
	public function bpscDisabledBlocks() {
		$nonce = sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ?? '' ) );

		if ( ! wp_verify_nonce( $nonce, 'bpsc_ajax' ) ) {
			wp_send_json_error( __( 'Invalid Request', 'section-collection' ) );
		}
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( __( 'Unauthorized', 'section-collection' ) );
		}

		$raw     = isset( $_POST['data'] ) ? wp_unslash( $_POST['data'] ) : null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- sanitized below after json_decode
		$data    = is_string( $raw ) ? json_decode( $raw, true ) : null;
		$db_data = get_option( 'bpscDisabledBlocks', [] );

		if ( ! isset( $data ) && $db_data ) {
			wp_send_json_success( $db_data );
		}

		$data = is_array( $data ) ? array_values( array_map( 'sanitize_text_field', $data ) ) : [];

		update_option( 'bpscDisabledBlocks', $data );
		wp_send_json_success( $data );
	}
}

new BPSCDashboard();
