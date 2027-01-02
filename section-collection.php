<?php
/**
 * Plugin Name: Section Collection
 * Description: A versatile section collection plugin featuring essential UI blocks to craft impactful, engaging, and user-centric web pages.
 * Version: 2.1.5
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * Requires at least: 6.3
 * Requires PHP: 7.1
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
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
	// Deleting this plugin while the other copy is active: WordPress calls the
	// uninstall callback the opt-in SDK stored at deactivation
	// (BPSC_FSActivate::uninstall_hook). Load the SDK classes so that callback
	// exists (it does nothing here) instead of a fatal "class not found". Only class
	// definitions load: nothing is started or hooked.
	// class_exists: only skips a second copy of this bundled SDK.
	if ( ! class_exists( 'BPSC_FSActivate', false ) ) {
		require_once __DIR__ . '/vendor/freemius-lite/require.php';
	}
	return;
}

// Constant
// BPSC_PLUGIN_VERSION is the real plugin version; BPSC_VERSION is the asset version (the same value).
define( 'BPSC_PLUGIN_VERSION', '2.1.5' );
define( 'BPSC_VERSION', BPSC_PLUGIN_VERSION );
define( 'BPSC_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'BPSC_DIR_PATH', plugin_dir_path( __FILE__ ) );

// Freemius lite SDK (opt-in usage data only, no licensing). Defines bpsc_fs().
if ( ! function_exists( 'bpsc_fs' ) ) {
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

// 2.1.3: pages saved with the old stock default pictures show their CC0 replacements.
require_once BPSC_DIR_PATH . 'includes/ReplacedAssets.php';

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
require_once BPSC_DIR_PATH . 'includes/blocks/data-json.php';
require_once BPSC_DIR_PATH . 'includes/Data/FormSource.php';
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
require_once BPSC_DIR_PATH . 'includes/Plugin.php';
new BPSCPlugin();
