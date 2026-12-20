<?php
if ( !defined( 'ABSPATH' ) ) { exit; }

// 2.1.3: the SDK accessor is bpsc_fs() / $bpsc_fs (plugin prefix bpsc_). The old
// 'sc_fs_loaded' action still fires, through do_action_deprecated(), for any code that used it.

if ( ! function_exists( 'bpsc_fs' ) ) {
	// Create a helper function for easy SDK access.
	function bpsc_fs() {
		global $bpsc_fs;

		if ( ! isset( $bpsc_fs ) ) {
			// Include Freemius SDK (lite — ships in the free wordpress.org build).
			require_once BPSC_DIR_PATH . 'vendor/freemius-lite/start.php';

			$bpsc_fs = bpsc_fs_lite_dynamic_init( array(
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

		return $bpsc_fs;
	}

	// Init Freemius.
	bpsc_fs();

	// Signal that SDK was initiated.
	do_action( 'bpsc_fs_loaded' );
	do_action_deprecated( 'sc_fs_loaded', array(), '2.1.3', 'bpsc_fs_loaded' );
}
