<?php
if ( !defined( 'ABSPATH' ) ) { exit; }

// `sc_` is this plugin's prefix; sc_fs() / $sc_fs / 'sc_fs_loaded' are the
// standard Freemius SDK accessor names and are part of the established public
// API (renaming them would break the integration and existing user code).
// phpcs:disable WordPress.NamingConventions.PrefixAllGlobals

if ( ! function_exists( 'sc_fs' ) ) {
	// Create a helper function for easy SDK access.
	function sc_fs() {
		global $sc_fs;

		if ( ! isset( $sc_fs ) ) {
			// Include Freemius SDK (lite — ships in the free wordpress.org build).
			require_once BPSC_DIR_PATH . 'vendor/freemius-lite/start.php';

			$sc_fs = bpsc_fs_lite_dynamic_init( array(
				'id'                  => '32173',
				'slug'                => 'section-collection',
				'__FILE__'            => BPSC_DIR_PATH . 'section-collection.php',
				'type'                => 'plugin',
				'public_key'          => 'pk_face61a1423f9128eaeb000f0b809',
				// The opt-in screen shows this bundled icon (no image from ps.w.org).
				'icon'                => BPSC_DIR_URL . 'assets/logo.svg',
				'is_premium'          => false,
				'premium_suffix'      => 'Pro',
				'has_premium_version' => true,
				'has_addons'          => true,
				'has_paid_plans'      => true,
				'is_org_compliant'    => true,
				'menu'                => array(
					'slug'       => 'section-collection',
					'first-path' => 'admin.php?page=section-collection',
					'support'    => false,
				),
			) );
		}

		return $sc_fs;
	}

	// Init Freemius.
	sc_fs();

	// Signal that SDK was initiated.
	do_action( 'sc_fs_loaded' );
}
