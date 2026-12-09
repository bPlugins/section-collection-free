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

if ( ! class_exists( 'BPSCDashboard' ) ) {
	class BPSCDashboard {
		public function __construct() {
			add_action( 'init', [ $this, 'registerSettings' ] );
			add_action( 'admin_menu', [ $this, 'adminMenu' ] );
			add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );

			add_action( 'wp_ajax_bpscDisabledBlocks', [ $this, 'bpscDisabledBlocks' ] );
			add_action( 'wp_ajax_bpsc_get_active_plugins', [ $this, 'getActivePlugins' ] );
			add_action( 'wp_ajax_bpsc_get_popular_plugins', [ $this, 'getPopularPlugins' ] );
			add_action( 'wp_ajax_bpsc_activated_block', [ $this, 'activatedPlugin' ] );
			add_action( 'admin_notices', [ $this, 'displayActivationNotice' ] );
		}

		/** REST setting that exposes the AJAX nonce to the dashboard (useWPOptionQuery('bpscUtils')). */
		public function registerSettings() {
			register_setting( 'bpscUtils', 'bpscUtils', [
				'show_in_rest'      => [
					'name'   => 'bpscUtils',
					'schema' => [ 'type' => 'string' ],
				],
				'type'              => 'string',
				'default'           => wp_json_encode( [ 'nonce' => wp_create_nonce( 'wp_ajax' ) ] ),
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
				__( 'Section Collection', 'section-collection' ),
				__( 'Section Collection', 'section-collection' ),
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
				__( 'Dashboard', 'section-collection' ),
				__( 'Dashboard', 'section-collection' ),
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

			wp_enqueue_style(
				'bpsc-dashboard-style',
				BPSC_DIR_URL . 'build/admin-dashboard.css',
				[ 'wp-components', 'wp-edit-blocks', 'wp-block-editor' ],
				BPSC_VERSION
			);

			wp_enqueue_script(
				'bpsc-dashboard-script',
				BPSC_DIR_URL . 'build/admin-dashboard.js',
				[ 'react', 'react-dom', 'wp-api', 'wp-util', 'wp-data', 'wp-components', 'wp-i18n', 'lodash', 'wp-media-utils', 'wp-core-data', 'wp-api-request', 'wp-element', 'wp-edit-post', 'wp-block-editor' ],
				BPSC_VERSION,
				true
			);

			wp_set_script_translations( 'bpsc-dashboard-script', 'section-collection', BPSC_DIR_PATH . 'languages' );

			wp_localize_script( 'bpsc-dashboard-script', 'pluginAction', [
				'ajaxUrl' => admin_url( 'admin-ajax.php' ),
			] );
		}

		public function dashboardPage() {
			?>
			<div id='sectionCollectionDashboard' data-info='<?php echo esc_attr( wp_json_encode( [
				'version'            => BPSC_PLUGIN_VERSION,
				'nonce'              => wp_create_nonce( 'wp_ajax' ),
				'dirUrl'             => BPSC_DIR_URL,
			] ) ); ?>'></div>
		<?php }

		/** Persist the set of disabled section blocks (array of block names). */
		public function bpscDisabledBlocks() {
			$nonce = sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ?? '' ) );

			if ( ! wp_verify_nonce( $nonce, 'wp_ajax' ) ) {
				wp_send_json_error( 'Invalid Request' );
			}
			if ( ! current_user_can( 'manage_options' ) ) {
				wp_send_json_error( 'Unauthorized' );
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

		public function getActivePlugins() {
			if ( ! isset( $_GET['nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_GET['nonce'] ) ), 'wp_ajax' ) ) {
				wp_send_json_error( [ 'message' => 'Invalid nonce or request.' ], 400 );
			}
			if ( ! current_user_can( 'manage_options' ) ) {
				wp_send_json_error( [ 'message' => 'Insufficient permissions.' ], 403 );
			}
			if ( ! function_exists( 'get_plugins' ) ) {
				include_once ABSPATH . 'wp-admin/includes/plugin.php';
			}
			wp_send_json_success( array_keys( get_plugins() ) );
		}

		public function getPopularPlugins() {
			if ( ! isset( $_POST['_wpnonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ), 'wp_ajax' ) ) {
				wp_send_json_error( [ 'message' => 'Invalid nonce or request.' ], 400 );
			}
			if ( ! current_user_can( 'manage_options' ) ) {
				wp_send_json_error( [ 'message' => 'Insufficient permissions.' ], 403 );
			}
			if ( ! function_exists( 'plugins_api' ) ) {
				require_once ABSPATH . 'wp-admin/includes/plugin-install.php';
			}
			$plugins = plugins_api( 'query_plugins', [ 'author' => 'bplugins', 'per_page' => 100 ] );
			wp_send_json_success( is_wp_error( $plugins ) ? [] : $plugins->plugins );
		}

		public function activatedPlugin() {
			if ( ! isset( $_GET['nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_GET['nonce'] ) ), 'wp_ajax' ) ) {
				wp_send_json_error( [ 'message' => 'Invalid nonce or request.' ], 400 );
			}
			if ( ! current_user_can( 'install_plugins' ) ) {
				wp_send_json_error( [ 'message' => 'Insufficient permissions.' ], 403 );
			}

			$plugin_name = sanitize_text_field( wp_unslash( $_GET['plugin_name'] ?? '' ) );
			if ( '' === $plugin_name ) {
				wp_send_json_error( [ 'message' => 'Missing plugin name.' ] );
			}

			include_once ABSPATH . 'wp-admin/includes/class-wp-upgrader.php';
			include_once ABSPATH . 'wp-admin/includes/plugin-install.php';

			$api = plugins_api( 'plugin_information', [ 'slug' => $plugin_name, 'fields' => [ 'sections' => false ] ] );
			if ( is_wp_error( $api ) ) {
				wp_send_json_error( [ 'message' => 'Failed to fetch plugin information.' ] );
			}

			ob_start();
			$upgrader = new Plugin_Upgrader();
			$result   = $upgrader->install( $api->download_link );
			ob_end_clean();

			if ( $result ) {
				set_transient( 'bpsc_show_activation_notice', "{$plugin_name}/{$plugin_name}.php", 60 );
				wp_send_json_success( [ 'message' => 'Plugin installed successfully.', 'redirectUrl' => admin_url( 'plugins.php?plugin_status=all' ) ] );
			}
			wp_send_json_error( [ 'message' => 'Plugin installation failed.' ] );
		}

		public function displayActivationNotice() {
			$plugin_slug = get_transient( 'bpsc_show_activation_notice' );
			if ( ! $plugin_slug ) {
				return;
			}
			delete_transient( 'bpsc_show_activation_notice' );

			$name           = ucwords( str_replace( '-', ' ', explode( '/', $plugin_slug )[0] ) );
			$activation_url = wp_nonce_url(
				admin_url( 'plugins.php?action=activate&plugin=' . $plugin_slug ),
				'activate-plugin_' . $plugin_slug
			);
			?>
			<div class="notice notice-success is-dismissible">
				<p><?php echo esc_html( $name . ' ' . __( 'plugin was successfully installed.', 'section-collection' ) ); ?></p>
				<p><a href="<?php echo esc_url( $activation_url ); ?>" class="button button-primary"><?php esc_html_e( 'Activate Plugin', 'section-collection' ); ?></a></p>
			</div>
			<?php
		}
	}

	new BPSCDashboard();
}
