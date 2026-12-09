<?php
/**
 * Section Collection — "Submissions" admin page (submenu + React app).
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'BPSCSubmissions' ) ) {
	class BPSCSubmissions {
		const SLUG = 'section-collection-submissions';

		/** @var string|false Page hook suffix. */
		private $hook = false;

		/** @var string Menu / page title ("Newsletters" or "Submissions"). */
		private $title = '';

		public function __construct() {
			add_action( 'admin_menu', [ $this, 'adminMenu' ], 20 );
			add_action( 'admin_init', [ 'BPSCEntries', 'maybeInstall' ] );
			add_action( 'admin_enqueue_scripts', [ $this, 'enqueue' ] );
		}

		public function adminMenu() {
			// Only modules whose block is switched on; none → no menu at all.
			$active = BPSCDataRegistry::active();
			if ( ! $active ) {
				return;
			}

			// One active module names the page after itself ("Newsletters");
			// several share the generic "Submissions" page, one tab each.
			$title  = 1 === count( $active ) ? reset( $active )->menuLabel() : __( 'Submissions', 'section-collection' );
			$this->title = $title;
			$unread = BPSCEntries::unreadTotal( array_keys( $active ) );
			$label  = $title;
			if ( $unread > 0 ) {
				$label .= ' <span class="awaiting-mod">' . esc_html( number_format_i18n( $unread ) ) . '</span>';
			}

			$this->hook = add_submenu_page(
				'section-collection',
				$title,
				$label,
				'manage_options',
				self::SLUG,
				[ $this, 'page' ]
			);
		}

		public function enqueue( $hook ) {
			if ( ! $this->hook || $hook !== $this->hook ) {
				return;
			}

			$asset_file = BPSC_DIR_PATH . 'build/admin-submissions.asset.php';
			$asset      = file_exists( $asset_file ) ? require $asset_file : [ 'dependencies' => [], 'version' => BPSC_VERSION ];

			wp_enqueue_style( 'bpsc-submissions-style', BPSC_DIR_URL . 'build/admin-submissions.css', [ 'wp-components' ], $asset['version'] );
			wp_enqueue_script( 'bpsc-submissions-script', BPSC_DIR_URL . 'build/admin-submissions.js', $asset['dependencies'], $asset['version'], true );
			wp_set_script_translations( 'bpsc-submissions-script', 'section-collection' );
		}

		public function page() {
			if ( ! current_user_can( 'manage_options' ) ) {
				return;
			}
			echo '<div id="bpscSubmissions" data-title="' . esc_attr( $this->title ) . '" data-logo="' . esc_url( BPSC_DIR_URL . 'assets/logo.svg' ) . '"></div>';
		}
	}

	new BPSCSubmissions();
}
