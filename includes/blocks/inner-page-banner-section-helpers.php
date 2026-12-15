<?php
/**
 * Inner Page Banner Section - helpers for src/inner-page-banner-section/render.php.
 *
 * Loaded once with require_once, so render.php needs no function_exists() wrappers (WP.org).
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Accept hex / rgb(a) / hsl(a) / named colours / theme palette variables
 * (var(--wp--preset--color--x), var(--ast-global-color-0)…) only.
 */
function bpsc_ipb_color( $value, $fallback = '' ) {
	$value = is_scalar( $value ) ? trim( (string) $value ) : '';
	if ( preg_match( '/^(#[0-9a-f]{3,8}|rgba?\(\s*[0-9.,%\s\/]+\)|hsla?\(\s*[0-9.,%\s\/a-z]+\)|var\(\s*--[a-z0-9_-]+\s*\)|[a-z]{3,20})$/i', $value ) ) {
		return $value;
	}
	return $fallback;
}

/** Length: number (px) or number + px/rem/em/%/vw/vh. */
function bpsc_ipb_len( $value, $fallback = '' ) {
	if ( is_int( $value ) || is_float( $value ) ) {
		return $value . 'px';
	}
	$value = is_scalar( $value ) ? trim( (string) $value ) : '';
	if ( preg_match( '/^-?\d+(\.\d+)?$/', $value ) ) {
		return $value . 'px';
	}
	if ( preg_match( '/^-?\d+(\.\d+)?(px|rem|em|%|vw|vh)$/', $value ) ) {
		return $value;
	}
	return $fallback;
}

/** Four-sided box value -> "t r b l". */
function bpsc_ipb_box( $box, $fallback = '0px' ) {
	$box = is_array( $box ) ? $box : [];
	$out = [];
	foreach ( [ 'top', 'right', 'bottom', 'left' ] as $side ) {
		$out[] = bpsc_ipb_len( isset( $box[ $side ] ) ? $box[ $side ] : '', '0px' );
	}
	unset( $fallback ); // Kept for signature compatibility; every side has its own 0px default.
	return implode( ' ', $out );
}

function bpsc_ipb_get( $arr, $key, $default = '' ) {
	return is_array( $arr ) && isset( $arr[ $key ] ) ? $arr[ $key ] : $default;
}

/** Typography -> responsive custom properties (font family is inherited from the theme). */
function bpsc_ipb_typo_vars( $prefix, $typo ) {
	$typo = is_array( $typo ) ? $typo : [];
	$vars = [];
	$size = isset( $typo['fontSize'] ) ? $typo['fontSize'] : [];
	if ( ! is_array( $size ) ) {
		$size = [ 'desktop' => $size ];
	}
	$d = bpsc_ipb_len( bpsc_ipb_get( $size, 'desktop' ) );
	$t = bpsc_ipb_len( bpsc_ipb_get( $size, 'tablet' ), $d );
	$m = bpsc_ipb_len( bpsc_ipb_get( $size, 'mobile' ), $t );
	if ( $d ) {
		$vars[ "--bpsc-ipb-{$prefix}-fs" ]   = $d;
		$vars[ "--bpsc-ipb-{$prefix}-fs-t" ] = $t;
		$vars[ "--bpsc-ipb-{$prefix}-fs-m" ] = $m;
	}
	$fw = isset( $typo['fontWeight'] ) ? (int) $typo['fontWeight'] : 0;
	if ( $fw >= 100 && $fw <= 900 ) {
		$vars[ "--bpsc-ipb-{$prefix}-fw" ] = (string) $fw;
	}
	$lh = isset( $typo['lineHeight'] ) ? trim( (string) $typo['lineHeight'] ) : '';
	if ( preg_match( '/^\d+(\.\d+)?(px|em|rem|%)?$/', $lh ) ) {
		$vars[ "--bpsc-ipb-{$prefix}-lh" ] = $lh;
	}
	$ls = isset( $typo['letterSpace'] ) ? trim( (string) $typo['letterSpace'] ) : '';
	if ( preg_match( '/^-?\d+(\.\d+)?(px|em|rem)?$/', $ls ) ) {
		$vars[ "--bpsc-ipb-{$prefix}-ls" ] = $ls;
	}
	// Font style / text transform / decoration from the Typography panel (whitelisted; transform defaults to none in CSS).
	$enums = [
		'fontStyle'      => [ 'st', [ 'normal', 'italic', 'oblique' ] ],
		'textTransform'  => [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ],
		'textDecoration' => [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ],
	];
	foreach ( $enums as $key => $def ) {
		if ( isset( $typo[ $key ] ) && in_array( $typo[ $key ], $def[1], true ) ) {
			$vars[ "--bpsc-ipb-{$prefix}-{$def[0]}" ] = $typo[ $key ];
		}
	}
	return $vars;
}

/** Gradient from the {from,to,angle} attribute shape. */
function bpsc_ipb_gradient( $g ) {
	$angle = max( 0, min( 360, (int) bpsc_ipb_get( $g, 'angle', 90 ) ) );
	$from  = bpsc_ipb_color( bpsc_ipb_get( $g, 'from' ), '#0F766E' );
	$to    = bpsc_ipb_color( bpsc_ipb_get( $g, 'to' ), '#17324D' );
	return "linear-gradient({$angle}deg, {$from} 0%, {$to} 100%)";
}

/** Image URL as a safe CSS url(). */
function bpsc_ipb_css_url( $url ) {
	$url = esc_url_raw( (string) $url, [ 'http', 'https' ] );
	if ( '' === $url ) {
		return '';
	}
	return 'url("' . str_replace( [ '"', '\\', ')', "\n", "\r" ], '', $url ) . '")';
}

/** Bundled sample image for the background. */
function bpsc_ipb_sample_url( $key ) {
	if ( ! in_array( $key, [ 'scene-1', 'scene-2' ], true ) ) {
		return '';
	}
	return BPSC_DIR_URL . 'assets/images/inner-page-banner/' . $key . '.svg';
}

function bpsc_ipb_button_vars( $prefix, $s ) {
	$s    = is_array( $s ) ? $s : [];
	$vars = [
		"--bpsc-ipb-{$prefix}-bg"     => bpsc_ipb_color( bpsc_ipb_get( $s, 'bg' ), 'transparent' ),
		"--bpsc-ipb-{$prefix}-color"  => bpsc_ipb_color( bpsc_ipb_get( $s, 'color' ), '#FFFFFF' ),
		"--bpsc-ipb-{$prefix}-hbg"    => bpsc_ipb_color( bpsc_ipb_get( $s, 'hoverBg' ), 'transparent' ),
		"--bpsc-ipb-{$prefix}-hcolor" => bpsc_ipb_color( bpsc_ipb_get( $s, 'hoverColor' ), '#FFFFFF' ),
		"--bpsc-ipb-{$prefix}-border" => bpsc_ipb_color( bpsc_ipb_get( $s, 'borderColor' ), 'transparent' ),
		"--bpsc-ipb-{$prefix}-radius" => max( 0, min( 60, (int) bpsc_ipb_get( $s, 'radius', 8 ) ) ) . 'px',
	];
	$pad = bpsc_ipb_get( $s, 'padding', [] );
	$vars[ "--bpsc-ipb-{$prefix}-pad" ]   = bpsc_ipb_box( bpsc_ipb_get( $pad, 'desktop' ) );
	$vars[ "--bpsc-ipb-{$prefix}-pad-t" ] = bpsc_ipb_box( bpsc_ipb_get( $pad, 'tablet', bpsc_ipb_get( $pad, 'desktop' ) ) );
	$vars[ "--bpsc-ipb-{$prefix}-pad-m" ] = bpsc_ipb_box( bpsc_ipb_get( $pad, 'mobile', bpsc_ipb_get( $pad, 'tablet', bpsc_ipb_get( $pad, 'desktop' ) ) ) );
	return array_merge( $vars, bpsc_ipb_typo_vars( $prefix, bpsc_ipb_get( $s, 'typo', [] ) ) );
}

/** One button: returns [ 'text' => , 'url' => , 'new' => ] or null. */
function bpsc_ipb_button( $content, $textKey, $urlKey ) {
	$text = isset( $content[ $textKey ] ) ? BPSCBreadcrumbs::plain( $content[ $textKey ] ) : '';
	$link = isset( $content[ $urlKey ] ) && is_array( $content[ $urlKey ] ) ? $content[ $urlKey ] : [];
	$raw  = isset( $link['url'] ) ? trim( (string) $link['url'] ) : '';
	$url  = '' !== $raw ? esc_url( $raw, [ 'http', 'https', 'mailto', 'tel' ] ) : '';
	if ( '' === $text ) {
		return null;
	}
	// A button switched on but without a link yet still shows (as "#") so it can be styled.
	if ( '' === $url ) {
		$url = '#';
	}
	return [ 'text' => $text, 'url' => $url, 'new' => ! empty( $link['opensInNewTab'] ) ];
}
