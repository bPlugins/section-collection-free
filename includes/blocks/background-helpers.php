<?php
/**
 * Shared background helper for the server-rendered sections (Comparison Table,
 * Gallery, Product Grid, Review Summary).
 *
 * @package section-collection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Loaded once with require_once. No function_exists() wrapper (WordPress.org): Section Collection
// and Section Collection Pro never load together (each stops when BPSC_PLUGIN_VERSION is defined).
/**
 * A gradient background value with image url()s, cleaned, or '' when it can't be kept.
 *
 * PHP twin of cleanGradientWithImages() in src/utils/safeGetCSS.js, so the editor and the
 * published page show the same background, for example a dark overlay on a photo:
 *   linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,.5)), url(https://…/photo.jpg) center / cover no-repeat
 * Each url() is checked on its own (http, https or relative only; quotes, brackets and
 * backslashes removed). Everything else may only hold the characters a gradient, a position
 * or a size needs, so it can't end the declaration or load anything else.
 *
 * @param string $gradient Gradient value from the Background control.
 * @return string
 */
function bpsc_gradient_with_images( $gradient ) {
	$gradient = trim( (string) $gradient );
	if ( '' === $gradient || ! preg_match( '/url\s*\(/i', $gradient ) ) {
		return '';
	}

	$urls   = [];
	$masked = preg_replace_callback(
		'/url\(\s*([\'"]?)([^\'"()]*)\1\s*\)/i',
		static function ( $m ) use ( &$urls ) {
			$url = esc_url_raw( trim( $m[2] ), [ 'http', 'https' ] );
			$url = preg_replace( '/[\'"()\\\\\s<>;{}]/', '', (string) $url );
			if ( '' === $url ) {
				return 'none';
			}
			$urls[] = $url;
			return 'bpscimg' . ( count( $urls ) - 1 ) . 'x';
		},
		$gradient
	);

	// A url() that could not be read (for example javascript:alert(1)), or anything outside
	// the allowed characters, drops the whole value.
	if ( ! is_string( $masked ) || ! preg_match( '/^[a-z0-9#%.,()\s\/-]+$/i', $masked ) || ! preg_match( '/gradient\(/i', $masked ) ) {
		return '';
	}
	if ( preg_match( '/(?:url|image|image-set|cross-fade|element|expression|paint)\s*\(/i', $masked ) ) {
		return '';
	}

	return preg_replace_callback(
		'/bpscimg(\d+)x/',
		static function ( $m ) use ( $urls ) {
			return isset( $urls[ (int) $m[1] ] ) ? "url('" . $urls[ (int) $m[1] ] . "')" : 'none';
		},
		$masked
	);
}
