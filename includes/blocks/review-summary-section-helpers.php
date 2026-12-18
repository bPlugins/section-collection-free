<?php
/**
 * Review Summary Section - helpers for src/review-summary-section/render.php.
 *
 * Loaded once with require_once, so render.php needs no function_exists() wrappers (WP.org).
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once __DIR__ . '/background-helpers.php';

/** Accept hex / rgb(a) / hsl(a) / named colours / theme palette variables only. */
function bpsc_rs_color( $value, $fallback = '' ) {
	$value = is_scalar( $value ) ? trim( (string) $value ) : '';
	if ( preg_match( '/^(#[0-9a-f]{3,8}|rgba?\(\s*[0-9.,%\s\/]+\)|hsla?\(\s*[0-9.,%\s\/a-z]+\)|var\(\s*--[a-z0-9_-]+\s*\)|[a-z]{3,20})$/i', $value ) ) {
		return $value;
	}
	return $fallback;
}

/** Length: number (px) or number + px/rem/em/%/vw/vh. */
function bpsc_rs_len( $value, $fallback = '' ) {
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
function bpsc_rs_box( $box ) {
	$box = is_array( $box ) ? $box : [];
	$out = [];
	foreach ( [ 'top', 'right', 'bottom', 'left' ] as $side ) {
		$out[] = bpsc_rs_len( isset( $box[ $side ] ) ? $box[ $side ] : '', '0px' );
	}
	return implode( ' ', $out );
}

function bpsc_rs_get( $arr, $key, $default = '' ) {
	return is_array( $arr ) && isset( $arr[ $key ] ) ? $arr[ $key ] : $default;
}

function bpsc_rs_int( $value, $min, $max, $fallback ) {
	return is_numeric( $value ) ? max( $min, min( $max, (int) $value ) ) : $fallback;
}

/** Plain text from a stored string (rich-text entities decoded, tags removed). */
function bpsc_rs_plain( $value ) {
	$value = is_scalar( $value ) ? (string) $value : '';
	return trim( html_entity_decode( wp_strip_all_tags( $value ), ENT_QUOTES, 'UTF-8' ) );
}

/** Shadow key -> CSS (twin of SHADOWS in utils/options.js). */
function bpsc_rs_shadow( $key ) {
	$map = [
		'none' => 'none',
		'sm'   => '0 1px 3px rgba(16, 24, 40, 0.08), 0 1px 2px rgba(16, 24, 40, 0.05)',
		'md'   => '0 12px 30px rgba(16, 24, 40, 0.10)',
		'lg'   => '0 20px 44px rgba(16, 24, 40, 0.22)',
	];
	return isset( $map[ $key ] ) ? $map[ $key ] : 'none';
}

/** Typography -> responsive custom properties (font family is inherited from the theme). */
function bpsc_rs_typo_vars( $prefix, $typo ) {
	$typo = is_array( $typo ) ? $typo : [];
	$vars = [];
	$size = isset( $typo['fontSize'] ) ? $typo['fontSize'] : [];
	if ( ! is_array( $size ) ) {
		$size = [ 'desktop' => $size ];
	}
	$d = bpsc_rs_len( bpsc_rs_get( $size, 'desktop' ) );
	$t = bpsc_rs_len( bpsc_rs_get( $size, 'tablet' ), $d );
	$m = bpsc_rs_len( bpsc_rs_get( $size, 'mobile' ), $t );
	if ( $d ) {
		$vars[ "--bpsc-rs-{$prefix}-fs" ]   = $d;
		$vars[ "--bpsc-rs-{$prefix}-fs-t" ] = $t;
		$vars[ "--bpsc-rs-{$prefix}-fs-m" ] = $m;
	}
	$fw = isset( $typo['fontWeight'] ) ? (int) $typo['fontWeight'] : 0;
	if ( $fw >= 100 && $fw <= 900 ) {
		$vars[ "--bpsc-rs-{$prefix}-fw" ] = (string) $fw;
	}
	$lh = isset( $typo['lineHeight'] ) ? trim( (string) $typo['lineHeight'] ) : '';
	if ( preg_match( '/^\d+(\.\d+)?(px|em|rem|%)?$/', $lh ) ) {
		$vars[ "--bpsc-rs-{$prefix}-lh" ] = $lh;
	}
	$ls = isset( $typo['letterSpace'] ) ? trim( (string) $typo['letterSpace'] ) : '';
	if ( preg_match( '/^-?\d+(\.\d+)?(px|em|rem)?$/', $ls ) ) {
		$vars[ "--bpsc-rs-{$prefix}-ls" ] = $ls;
	}
	$enums = [
		'fontStyle'      => [ 'st', [ 'normal', 'italic', 'oblique' ] ],
		'textTransform'  => [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ],
		'textDecoration' => [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ],
	];
	foreach ( $enums as $key => $def ) {
		if ( isset( $typo[ $key ] ) && in_array( $typo[ $key ], $def[1], true ) ) {
			$vars[ "--bpsc-rs-{$prefix}-{$def[0]}" ] = $typo[ $key ];
		}
	}
	return $vars;
}

/** Responsive box -> three custom properties (desktop, -t, -m). */
function bpsc_rs_box_vars( $name, $responsive ) {
	$d = bpsc_rs_get( $responsive, 'desktop', [] );
	$t = bpsc_rs_get( $responsive, 'tablet', $d );
	$m = bpsc_rs_get( $responsive, 'mobile', $t );
	return [
		$name       => bpsc_rs_box( $d ),
		"{$name}-t" => bpsc_rs_box( $t ),
		"{$name}-m" => bpsc_rs_box( $m ),
	];
}

/** Responsive length -> three custom properties (-d, -t, -m). */
function bpsc_rs_dim_vars( $name, $responsive, $fallback ) {
	$d = bpsc_rs_len( bpsc_rs_get( $responsive, 'desktop' ), $fallback );
	$t = bpsc_rs_len( bpsc_rs_get( $responsive, 'tablet' ), $d );
	$m = bpsc_rs_len( bpsc_rs_get( $responsive, 'mobile' ), $t );
	return [
		"{$name}-d" => $d,
		"{$name}-t" => $t,
		"{$name}-m" => $m,
	];
}

/** Optional rich-text description: limited inline HTML only. */
function bpsc_rs_desc_tags() {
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

/** Optional rich-text description, filtered with bpsc_rs_desc_tags(). */
function bpsc_rs_desc_html( $value ) {
	return wp_kses( (string) $value, bpsc_rs_desc_tags(), [ 'http', 'https', 'mailto', 'tel' ] );
}

/**
 * Section background from the bpl-tools Background control. PHP twin of
 * bpl-tools getBackgroundCSS() (+ the cover / centre defaults of
 * utils/background.js), with every value validated.
 */
function bpsc_rs_background_css( $bg ) {
	$bg   = is_array( $bg ) ? $bg : [];
	$type = bpsc_rs_get( $bg, 'type', 'solid' );

	if ( 'gradient' === $type ) {
		$gradient = trim( (string) bpsc_rs_get( $bg, 'gradient', '' ) );
		if ( preg_match( '/^(repeating-)?(linear|radial|conic)-gradient\([a-z0-9#%.,()\s-]+\)$/i', $gradient ) ) {
			return 'background:' . $gradient . ';';
		}
		// A gradient with a photo in it (e.g. a dark overlay on a picture), checked url by url.
		$with_images = bpsc_gradient_with_images( $gradient );
		return '' !== $with_images ? 'background:' . $with_images . ';' : '';
	}

	if ( 'image' === $type ) {
		$image = bpsc_rs_get( $bg, 'image', [] );
		$url   = bpsc_rs_url( bpsc_rs_get( $image, 'url', '' ) );
		if ( '' === $url ) {
			return '';
		}
		$pick = static function ( $value, $allowed, $fallback ) {
			return in_array( $value, $allowed, true ) ? $value : $fallback;
		};
		// AlignmentMatrixControl values: "top left" … "bottom right".
		$position = (string) bpsc_rs_get( $bg, 'position', 'center center' );
		$position = preg_match( '/^(top|center|bottom) (left|center|right)$/', $position ) ? $position : 'center center';
		$css      = "background:url('" . str_replace( [ "'", '"', '(', ')' ], '', $url ) . "');";
		$overlay   = bpsc_rs_color( bpsc_rs_get( $bg, 'overlayColor' ) );
		if ( '' !== $overlay ) {
			$css .= 'background-color:' . $overlay . ';';
		}
		$css .= 'background-position:' . $position . ';';
		$css .= 'background-size:' . $pick( bpsc_rs_get( $bg, 'size', '' ), [ 'cover', 'contain', 'auto' ], 'cover' ) . ';';
		$css .= 'background-repeat:' . $pick( bpsc_rs_get( $bg, 'repeat', '' ), [ 'no-repeat', 'repeat', 'repeat-x', 'repeat-y' ], 'no-repeat' ) . ';';
		$attach = $pick( bpsc_rs_get( $bg, 'attachment', '' ), [ 'initial', 'scroll', 'fixed', 'local' ], '' );
		if ( '' !== $attach ) {
			$css .= 'background-attachment:' . $attach . ';';
		}
		return $css . 'background-blend-mode:overlay;';
	}

	$color = bpsc_rs_color( bpsc_rs_get( $bg, 'color' ) );
	return '' !== $color ? 'background:' . $color . ';' : '';
}


/** A number, or the fallback. */
function bpsc_rs_num( $value, $fallback = 0 ) {
	return is_numeric( $value ) ? (float) $value : $fallback;
}

/** 0–5, one decimal (twin of score5() in utils/stats.js). */
function bpsc_rs_score5( $value ) {
	return max( 0, min( 5, round( bpsc_rs_num( $value, 0 ) * 10 ) / 10 ) );
}

/** "4.7" (always one decimal, the site's decimal point). */
function bpsc_rs_fmt_score( $value ) {
	return number_format_i18n( bpsc_rs_score5( $value ), 1 );
}

/** Width of the filled star layer, 0–100 (twin of starPercent()). */
function bpsc_rs_star_percent( $value ) {
	return round( bpsc_rs_score5( $value ) / 5 * 1000 ) / 10;
}

/** Replace the first %s in an author's text (twin of fill()). */
function bpsc_rs_fill( $tpl, $value ) {
	$tpl = (string) $tpl;
	$pos = strpos( $tpl, '%s' );
	return false === $pos ? $tpl : substr_replace( $tpl, (string) $value, $pos, 2 );
}

/**
 * Average, total and the per-star counts / percentages (twin of
 * getSummary() in utils/stats.js).
 */
function bpsc_rs_summary( $summary ) {
	$counts = bpsc_rs_get( $summary, 'counts', [] );
	$stars  = [];
	$sum    = 0;
	$points = 0;
	foreach ( [ 5, 4, 3, 2, 1 ] as $star ) {
		$count   = max( 0, (int) round( bpsc_rs_num( bpsc_rs_get( $counts, 's' . $star, 0 ), 0 ) ) );
		$stars[] = [
			'star'  => $star,
			'count' => $count,
		];
		$sum    += $count;
		$points += $star * $count;
	}
	foreach ( $stars as &$bpsc_rs_s ) {
		$bpsc_rs_s['percent'] = $sum ? (int) round( $bpsc_rs_s['count'] / $sum * 100 ) : 0;
	}
	unset( $bpsc_rs_s );

	if ( 'manual' === bpsc_rs_get( $summary, 'mode', 'auto' ) ) {
		$average = bpsc_rs_score5( bpsc_rs_get( $summary, 'average', 0 ) );
		$total   = max( 0, (int) round( bpsc_rs_num( bpsc_rs_get( $summary, 'total', 0 ), 0 ) ) );
	} else {
		$total   = $sum;
		$average = $sum ? bpsc_rs_score5( $points / $sum ) : 0;
	}
	return [
		'average' => $average,
		'total'   => $total,
		'stars'   => $stars,
	];
}

/** Five stars in one SVG (twin of StarRow in ReviewSummary.js). Static markup only. */
function bpsc_rs_star_row() {
	$path = 'M12 2.6l2.85 5.95 6.55.85-4.8 4.55 1.2 6.5L12 17.3l-5.8 3.15 1.2-6.5-4.8-4.55 6.55-.85z';
	$out  = '<svg viewBox="0 0 120 24" aria-hidden="true" focusable="false">';
	foreach ( [ 0, 24, 48, 72, 96 ] as $x ) {
		$out .= '<path d="' . $path . '"' . ( $x ? ' transform="translate(' . $x . ' 0)"' : '' ) . '/>';
	}
	return $out . '</svg>';
}

/** One star icon. */
function bpsc_rs_star() {
	return '<svg class="bpsc-rs-star" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.6l2.85 5.95 6.55.85-4.8 4.55 1.2 6.5L12 17.3l-5.8 3.15 1.2-6.5-4.8-4.55 6.55-.85z"/></svg>';
}

/** Star rating (empty row + filled row clipped to the score), escaped. */
function bpsc_rs_stars( $value, $class ) {
	/* translators: %s: a rating such as 4.8. */
	$label = sprintf( __( 'Rated %s out of 5', 'section-collection' ), bpsc_rs_fmt_score( $value ) );
	return '<span class="bpsc-rs-stars ' . esc_attr( $class ) . '" role="img" aria-label="' . esc_attr( $label ) . '">'
		. '<span class="bpsc-rs-stars-bg">' . bpsc_rs_star_row() . '</span>'
		. '<span class="bpsc-rs-stars-fg" style="width:' . esc_attr( bpsc_rs_star_percent( $value ) ) . '%">' . bpsc_rs_star_row() . '</span>'
		. '</span>';
}

/** Image URL with the "bpsc-asset:" token resolved, or ''. */
function bpsc_rs_url( $value ) {
	$value = trim( (string) $value );
	if ( 0 === strpos( $value, 'bpsc-asset:' ) ) {
		$value = BPSC_DIR_URL . 'assets/' . substr( $value, strlen( 'bpsc-asset:' ) );
	}
	return esc_url_raw( $value, [ 'http', 'https' ] );
}

/** Link target: "#" when empty (twin of link() in ReviewSummary.js). */
function bpsc_rs_href( $value ) {
	$value = trim( (string) $value );
	return '' === $value ? '#' : $value;
}

/** "Maya Rodrigues" -> "MR" (twin of initials()). */
function bpsc_rs_initials( $name ) {
	$out = '';
	foreach ( array_slice( preg_split( '/\s+/u', trim( (string) $name ), -1, PREG_SPLIT_NO_EMPTY ), 0, 2 ) as $word ) {
		$out .= function_exists( 'mb_substr' ) ? mb_strtoupper( mb_substr( $word, 0, 1 ) ) : strtoupper( substr( $word, 0, 1 ) );
	}
	return '' !== $out ? $out : '?';
}
