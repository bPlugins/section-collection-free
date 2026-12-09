<?php
/**
 * Template Library backend for Section Collection.
 *
 * Proxies the hosted bPlugins template API, localizes template images on
 * import, and manages the bBlocks plugin dependency (status / install /
 * activate) the templates rely on to render.
 *
 * @package SectionCollection
 */

namespace SectionCollection\Inc\Templates;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once BPSC_DIR_PATH . 'includes/Templates/Image.php';

class Templates {
	/** Remote template API (the only scope it serves is `b-blocks`). */
	const API_BASE = 'https://templates.bplugins.com/wp-json/gutenberg-templates/v1';

	/** wp.org slug of the plugin whose blocks the templates are built from. */
	const BBLOCKS_SLUG = 'b-blocks';

	public function __construct() {
		add_action( 'wp_ajax_bpsc_templates_main', array( $this, 'templates_main' ) );
		add_action( 'wp_ajax_bpsc_templates', array( $this, 'templates' ) );
		add_action( 'wp_ajax_bpsc_template_import', array( $this, 'template_import' ) );

		// bBlocks dependency management.
		add_action( 'wp_ajax_bpsc_bblocks_status', array( $this, 'bblocks_status' ) );
		add_action( 'wp_ajax_bpsc_install_bblocks', array( $this, 'install_bblocks' ) );
		add_action( 'wp_ajax_bpsc_activate_bblocks', array( $this, 'activate_bblocks' ) );
	}

	/* --------------------------------------------------------------------- */
	/* Shared guards                                                          */
	/* --------------------------------------------------------------------- */

	/**
	 * Verify nonce + editing capability. Sends a JSON error and dies on failure.
	 */
	private function guard() {
		$nonce = sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ?? '' ) );

		if ( ! wp_verify_nonce( $nonce, 'wp_ajax' ) ) {
			wp_send_json_error( 'Invalid Request' );
		}

		if ( ! current_user_can( 'edit_posts' ) ) {
			wp_send_json_error( 'Unauthorized' );
		}
	}

	/* --------------------------------------------------------------------- */
	/* Template API proxies                                                   */
	/* --------------------------------------------------------------------- */

	/**
	 * Category taxonomy for the active type. Powers the sidebar filters.
	 *
	 * Cached in a 12h transient: the taxonomy is small and rarely changes, and
	 * the live remote call adds ~3s per open (and can time out on slow networks,
	 * leaving the sidebar empty). Caching makes categories appear instantly on
	 * every open after the first.
	 */
	public function templates_main() {
		$this->guard();

		$type       = 'patterns' === sanitize_text_field( wp_unslash( $_POST['type'] ?? '' ) ) ? 'patterns' : 'pages'; // phpcs:ignore WordPress.Security.NonceVerification.Missing -- nonce + capability verified in guard().
		$typeFilter = "{$type}-category";
		$cache_key  = "bpsc_tax_{$type}";

		$cached = get_transient( $cache_key );
		if ( false !== $cached ) {
			wp_send_json_success( $cached );
		}

		$response = wp_remote_get(
			self::API_BASE . "/taxonomy/taxonomies/plugin,type,{$typeFilter}",
			array( 'timeout' => 15 )
		);

		if ( is_wp_error( $response ) ) {
			wp_send_json_error( $response->get_error_message() );
		}

		$body = json_decode( wp_remote_retrieve_body( $response ) );

		// Only cache a genuine taxonomy payload — never an empty/error response.
		if ( is_object( $body ) && ! empty( $body->{$typeFilter} ) ) {
			set_transient( $cache_key, $body, 12 * HOUR_IN_SECONDS );
		}

		wp_send_json_success( $body );
	}

	/**
	 * Paginated, filtered template list. Powers the grid.
	 */
	public function templates() {
		$this->guard();

		// phpcs:disable WordPress.Security.NonceVerification.Missing -- nonce + capability verified in guard().
		$type       = sanitize_text_field( wp_unslash( $_POST['type'] ?? 'patterns' ) );
		$category   = sanitize_text_field( wp_unslash( $_POST['category'] ?? 'all' ) );
		$pageNumber = absint( wp_unslash( $_POST['pageNumber'] ?? 1 ) );
		$pageNumber = $pageNumber > 0 ? $pageNumber : 1;
		$start      = $pageNumber - 1;
		$search     = sanitize_text_field( wp_unslash( $_POST['search'] ?? '' ) );
		// phpcs:enable WordPress.Security.NonceVerification.Missing

		$typeFilter = 'patterns' === $type ? 'patterns' : 'pages';

		$query = http_build_query(
			array(
				'type'     => $typeFilter,
				'start'    => $start,
				'end'      => $pageNumber,
				'category' => $category,
				'keywords' => $search,
				'fields'   => 'ID,category,keywords,original_content,thumbnail,title,type,url',
			)
		);

		// Cache each distinct grid query for 6h — same slow remote proxy as the
		// taxonomy. Keeps paging/filtering snappy and resilient to remote hiccups.
		$cache_key = 'bpsc_tpl_' . md5( $query );
		$cached    = get_transient( $cache_key );
		if ( false !== $cached ) {
			wp_send_json_success( $cached );
		}

		$response = wp_remote_get( self::API_BASE . '/blocks?' . $query, array( 'timeout' => 15 ) );

		if ( is_wp_error( $response ) ) {
			wp_send_json_error( $response->get_error_message() );
		}

		$body = json_decode( wp_remote_retrieve_body( $response ) );

		// Only cache a real result set — never an empty/error response.
		if ( is_object( $body ) && ! empty( $body->patterns ) ) {
			set_transient( $cache_key, $body, 6 * HOUR_IN_SECONDS );
		}

		wp_send_json_success( $body );
	}

	/**
	 * Localize a template's images, then return the rewritten markup.
	 */
	public function template_import() {
		$this->guard();

		try {
			$data = Image::instance()->maybe_import_images( wp_unslash( $_POST['original_content'] ?? '' ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized, WordPress.Security.NonceVerification.Missing -- block markup is rewritten, not echoed; nonce + capability verified in guard().
			wp_send_json_success( $data );
		} catch ( \Throwable $th ) {
			wp_send_json_error( $th->getMessage() );
		}
	}

	/* --------------------------------------------------------------------- */
	/* bBlocks dependency                                                     */
	/* --------------------------------------------------------------------- */

	/**
	 * Resolve the installed bBlocks plugin file (e.g. `b-blocks/plugin.php`).
	 *
	 * @return string Plugin basename, or '' when not installed.
	 */
	public static function bblocks_file() {
		if ( ! function_exists( 'get_plugins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}

		foreach ( get_plugins() as $file => $data ) {
			if ( self::BBLOCKS_SLUG === dirname( $file ) ) {
				return $file;
			}
			if ( isset( $data['TextDomain'] ) && self::BBLOCKS_SLUG === $data['TextDomain'] ) {
				return $file;
			}
		}

		return '';
	}

	/**
	 * Snapshot of the bBlocks dependency for the editor UI.
	 *
	 * @return array
	 */
	public static function status_array() {
		if ( ! function_exists( 'is_plugin_active' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}

		$file = self::bblocks_file();

		return array(
			'installed'   => (bool) $file,
			'active'      => $file ? is_plugin_active( $file ) : false,
			'file'        => $file,
			'canInstall'  => current_user_can( 'install_plugins' ),
			'canActivate' => current_user_can( 'activate_plugins' ),
		);
	}

	public function bblocks_status() {
		$this->guard();
		wp_send_json_success( self::status_array() );
	}

	/**
	 * Install bBlocks from wordpress.org.
	 */
	public function install_bblocks() {
		$this->guard();

		if ( ! current_user_can( 'install_plugins' ) ) {
			wp_send_json_error( array( 'message' => __( 'You are not allowed to install plugins.', 'section-collection' ) ) );
		}

		// Already installed? Nothing to do.
		if ( self::bblocks_file() ) {
			wp_send_json_success( self::status_array() );
		}

		require_once ABSPATH . 'wp-admin/includes/file.php';
		require_once ABSPATH . 'wp-admin/includes/misc.php';
		require_once ABSPATH . 'wp-admin/includes/plugin.php';
		require_once ABSPATH . 'wp-admin/includes/plugin-install.php';
		require_once ABSPATH . 'wp-admin/includes/class-wp-upgrader.php';

		$api = plugins_api(
			'plugin_information',
			array(
				'slug'   => self::BBLOCKS_SLUG,
				'fields' => array( 'sections' => false ),
			)
		);

		if ( is_wp_error( $api ) ) {
			wp_send_json_error( array( 'message' => $api->get_error_message() ) );
		}

		$skin     = new \WP_Ajax_Upgrader_Skin();
		$upgrader = new \Plugin_Upgrader( $skin );
		$result   = $upgrader->install( $api->download_link );

		if ( is_wp_error( $result ) ) {
			wp_send_json_error( array( 'message' => $result->get_error_message() ) );
		}

		if ( is_wp_error( $skin->result ) ) {
			wp_send_json_error( array( 'message' => $skin->result->get_error_message() ) );
		}

		if ( true !== $result ) {
			$errors = $skin->get_errors();
			if ( is_wp_error( $errors ) && $errors->has_errors() ) {
				wp_send_json_error( array( 'message' => $errors->get_error_message() ) );
			}
		}

		wp_send_json_success( self::status_array() );
	}

	/**
	 * Activate the installed bBlocks plugin.
	 */
	public function activate_bblocks() {
		$this->guard();

		if ( ! current_user_can( 'activate_plugins' ) ) {
			wp_send_json_error( array( 'message' => __( 'You are not allowed to activate plugins.', 'section-collection' ) ) );
		}

		$file = self::bblocks_file();

		if ( ! $file ) {
			wp_send_json_error( array( 'message' => __( 'bBlocks is not installed.', 'section-collection' ) ) );
		}

		require_once ABSPATH . 'wp-admin/includes/plugin.php';

		$result = activate_plugin( $file );

		if ( is_wp_error( $result ) ) {
			wp_send_json_error( array( 'message' => $result->get_error_message() ) );
		}

		wp_send_json_success( self::status_array() );
	}
}

new Templates();
