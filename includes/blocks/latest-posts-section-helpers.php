<?php
/**
 * Blog Posts Section - helpers for src/latest-posts-section/render.php.
 *
 * Loaded once with require_once, so render.php needs no function_exists() wrappers (WP.org).
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Accept hex / rgb(a) / hsl(a) / named colours / theme palette variables only. */
function bpsc_lp_color( $value, $fallback = '' ) {
	$value = is_scalar( $value ) ? trim( (string) $value ) : '';
	if ( preg_match( '/^(#[0-9a-f]{3,8}|rgba?\(\s*[0-9.,%\s\/]+\)|hsla?\(\s*[0-9.,%\s\/a-z]+\)|var\(\s*--[a-z0-9_-]+\s*\)|[a-z]{3,20})$/i', $value ) ) {
		return $value;
	}
	return $fallback;
}

/** Length: number (px) or number + px/rem/em/%/vw/vh. */
function bpsc_lp_len( $value, $fallback = '' ) {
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
function bpsc_lp_box( $box ) {
	$box = is_array( $box ) ? $box : [];
	$out = [];
	foreach ( [ 'top', 'right', 'bottom', 'left' ] as $side ) {
		$out[] = bpsc_lp_len( isset( $box[ $side ] ) ? $box[ $side ] : '', '0px' );
	}
	return implode( ' ', $out );
}

function bpsc_lp_get( $arr, $key, $default = '' ) {
	return is_array( $arr ) && isset( $arr[ $key ] ) ? $arr[ $key ] : $default;
}

function bpsc_lp_int( $value, $min, $max, $fallback ) {
	return is_numeric( $value ) ? max( $min, min( $max, (int) $value ) ) : $fallback;
}

/** Plain text from a stored string (rich-text entities decoded, tags removed). */
function bpsc_lp_plain( $value ) {
	$value = is_scalar( $value ) ? (string) $value : '';
	return trim( html_entity_decode( wp_strip_all_tags( $value ), ENT_QUOTES, 'UTF-8' ) );
}

/** Shadow key -> CSS (twin of SHADOWS in utils/options.js). */
function bpsc_lp_shadow( $key ) {
	$map = [
		'none' => 'none',
		'sm'   => '0 1px 3px rgba(16, 24, 40, 0.08), 0 1px 2px rgba(16, 24, 40, 0.05)',
		'md'   => '0 10px 26px rgba(16, 24, 40, 0.12)',
		'lg'   => '0 16px 38px rgba(16, 24, 40, 0.24)',
	];
	return isset( $map[ $key ] ) ? $map[ $key ] : 'none';
}

/** Typography -> responsive custom properties (font family is inherited from the theme). */
function bpsc_lp_typo_vars( $prefix, $typo ) {
	$typo = is_array( $typo ) ? $typo : [];
	$vars = [];
	$size = isset( $typo['fontSize'] ) ? $typo['fontSize'] : [];
	if ( ! is_array( $size ) ) {
		$size = [ 'desktop' => $size ];
	}
	$d = bpsc_lp_len( bpsc_lp_get( $size, 'desktop' ) );
	$t = bpsc_lp_len( bpsc_lp_get( $size, 'tablet' ), $d );
	$m = bpsc_lp_len( bpsc_lp_get( $size, 'mobile' ), $t );
	if ( $d ) {
		$vars[ "--bpsc-lp-{$prefix}-fs" ]   = $d;
		$vars[ "--bpsc-lp-{$prefix}-fs-t" ] = $t;
		$vars[ "--bpsc-lp-{$prefix}-fs-m" ] = $m;
	}
	$fw = isset( $typo['fontWeight'] ) ? (int) $typo['fontWeight'] : 0;
	if ( $fw >= 100 && $fw <= 900 ) {
		$vars[ "--bpsc-lp-{$prefix}-fw" ] = (string) $fw;
	}
	$lh = isset( $typo['lineHeight'] ) ? trim( (string) $typo['lineHeight'] ) : '';
	if ( preg_match( '/^\d+(\.\d+)?(px|em|rem|%)?$/', $lh ) ) {
		$vars[ "--bpsc-lp-{$prefix}-lh" ] = $lh;
	}
	$ls = isset( $typo['letterSpace'] ) ? trim( (string) $typo['letterSpace'] ) : '';
	if ( preg_match( '/^-?\d+(\.\d+)?(px|em|rem)?$/', $ls ) ) {
		$vars[ "--bpsc-lp-{$prefix}-ls" ] = $ls;
	}
	$enums = [
		'fontStyle'      => [ 'st', [ 'normal', 'italic', 'oblique' ] ],
		'textTransform'  => [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ],
		'textDecoration' => [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ],
	];
	foreach ( $enums as $key => $def ) {
		if ( isset( $typo[ $key ] ) && in_array( $typo[ $key ], $def[1], true ) ) {
			$vars[ "--bpsc-lp-{$prefix}-{$def[0]}" ] = $typo[ $key ];
		}
	}
	return $vars;
}

/** Responsive box -> three custom properties (desktop, -t, -m). */
function bpsc_lp_box_vars( $name, $responsive ) {
	$d = bpsc_lp_get( $responsive, 'desktop', [] );
	$t = bpsc_lp_get( $responsive, 'tablet', $d );
	$m = bpsc_lp_get( $responsive, 'mobile', $t );
	return [
		$name          => bpsc_lp_box( $d ),
		"{$name}-t"    => bpsc_lp_box( $t ),
		"{$name}-m"    => bpsc_lp_box( $m ),
	];
}

/** Responsive length -> three custom properties (-d, -t, -m). */
function bpsc_lp_dim_vars( $name, $responsive, $fallback ) {
	$d = bpsc_lp_len( bpsc_lp_get( $responsive, 'desktop' ), $fallback );
	$t = bpsc_lp_len( bpsc_lp_get( $responsive, 'tablet' ), $d );
	$m = bpsc_lp_len( bpsc_lp_get( $responsive, 'mobile' ), $t );
	return [
		"{$name}-d" => $d,
		"{$name}-t" => $t,
		"{$name}-m" => $m,
	];
}

/** Trimmed plain-text excerpt for a post. */
function bpsc_lp_excerpt( $post, $words ) {
	$source = has_excerpt( $post ) ? $post->post_excerpt : $post->post_content;
	$text   = wp_strip_all_tags( strip_shortcodes( $source ) );
	return wp_trim_words( $text, $words, '…' );
}

/** Reading time in minutes (200 words per minute, minimum 1). */
function bpsc_lp_read_minutes( $post ) {
	$text = wp_strip_all_tags( strip_shortcodes( $post->post_content ) );
	return max( 1, (int) ceil( str_word_count( $text ) / 200 ) );
}

/** Optional rich-text description: limited inline HTML only. */
function bpsc_lp_desc_tags() {
	return [
		'strong' => [],
		'b'      => [],
		'em'     => [],
		'i'      => [],
		'br'     => [],
		'span'   => [ 'class' => true ],
		'a'      => [ 'href' => true, 'target' => true, 'rel' => true ],
	];
}

/** Optional rich-text description, filtered with bpsc_lp_desc_tags(). */
function bpsc_lp_desc_html( $value ) {
	return wp_kses( (string) $value, bpsc_lp_desc_tags(), [ 'http', 'https', 'mailto', 'tel' ] );
}
