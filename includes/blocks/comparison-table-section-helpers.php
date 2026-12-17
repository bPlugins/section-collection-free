<?php
/**
 * Comparison Table Section - helpers for src/comparison-table-section/render.php.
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
function bpsc_ct_color( $value, $fallback = '' ) {
	$value = is_scalar( $value ) ? trim( (string) $value ) : '';
	if ( preg_match( '/^(#[0-9a-f]{3,8}|rgba?\(\s*[0-9.,%\s\/]+\)|hsla?\(\s*[0-9.,%\s\/a-z]+\)|var\(\s*--[a-z0-9_-]+\s*\)|[a-z]{3,20})$/i', $value ) ) {
		return $value;
	}
	return $fallback;
}

/** Length: number (px) or number + px/rem/em/%/vw/vh. */
function bpsc_ct_len( $value, $fallback = '' ) {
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
function bpsc_ct_box( $box ) {
	$box = is_array( $box ) ? $box : [];
	$out = [];
	foreach ( [ 'top', 'right', 'bottom', 'left' ] as $side ) {
		$out[] = bpsc_ct_len( isset( $box[ $side ] ) ? $box[ $side ] : '', '0px' );
	}
	return implode( ' ', $out );
}

function bpsc_ct_get( $arr, $key, $default = '' ) {
	return is_array( $arr ) && isset( $arr[ $key ] ) ? $arr[ $key ] : $default;
}

function bpsc_ct_int( $value, $min, $max, $fallback ) {
	return is_numeric( $value ) ? max( $min, min( $max, (int) $value ) ) : $fallback;
}

/** Plain text from a stored string (rich-text entities decoded, tags removed). */
function bpsc_ct_plain( $value ) {
	$value = is_scalar( $value ) ? (string) $value : '';
	return trim( html_entity_decode( wp_strip_all_tags( $value ), ENT_QUOTES, 'UTF-8' ) );
}

/** Shadow key -> CSS (twin of SHADOWS in utils/options.js). */
function bpsc_ct_shadow( $key ) {
	$map = [
		'none' => 'none',
		'sm'   => '0 1px 3px rgba(16, 24, 40, 0.08), 0 1px 2px rgba(16, 24, 40, 0.05)',
		'md'   => '0 12px 30px rgba(16, 24, 40, 0.10)',
		'lg'   => '0 20px 44px rgba(16, 24, 40, 0.22)',
	];
	return isset( $map[ $key ] ) ? $map[ $key ] : 'none';
}

/** Typography -> responsive custom properties (font family is inherited from the theme). */
function bpsc_ct_typo_vars( $prefix, $typo ) {
	$typo = is_array( $typo ) ? $typo : [];
	$vars = [];
	$size = isset( $typo['fontSize'] ) ? $typo['fontSize'] : [];
	if ( ! is_array( $size ) ) {
		$size = [ 'desktop' => $size ];
	}
	$d = bpsc_ct_len( bpsc_ct_get( $size, 'desktop' ) );
	$t = bpsc_ct_len( bpsc_ct_get( $size, 'tablet' ), $d );
	$m = bpsc_ct_len( bpsc_ct_get( $size, 'mobile' ), $t );
	if ( $d ) {
		$vars[ "--bpsc-ct-{$prefix}-fs" ]   = $d;
		$vars[ "--bpsc-ct-{$prefix}-fs-t" ] = $t;
		$vars[ "--bpsc-ct-{$prefix}-fs-m" ] = $m;
	}
	$fw = isset( $typo['fontWeight'] ) ? (int) $typo['fontWeight'] : 0;
	if ( $fw >= 100 && $fw <= 900 ) {
		$vars[ "--bpsc-ct-{$prefix}-fw" ] = (string) $fw;
	}
	$lh = isset( $typo['lineHeight'] ) ? trim( (string) $typo['lineHeight'] ) : '';
	if ( preg_match( '/^\d+(\.\d+)?(px|em|rem|%)?$/', $lh ) ) {
		$vars[ "--bpsc-ct-{$prefix}-lh" ] = $lh;
	}
	$ls = isset( $typo['letterSpace'] ) ? trim( (string) $typo['letterSpace'] ) : '';
	if ( preg_match( '/^-?\d+(\.\d+)?(px|em|rem)?$/', $ls ) ) {
		$vars[ "--bpsc-ct-{$prefix}-ls" ] = $ls;
	}
	$enums = [
		'fontStyle'      => [ 'st', [ 'normal', 'italic', 'oblique' ] ],
		'textTransform'  => [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ],
		'textDecoration' => [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ],
	];
	foreach ( $enums as $key => $def ) {
		if ( isset( $typo[ $key ] ) && in_array( $typo[ $key ], $def[1], true ) ) {
			$vars[ "--bpsc-ct-{$prefix}-{$def[0]}" ] = $typo[ $key ];
		}
	}
	return $vars;
}

/** Responsive box -> three custom properties (desktop, -t, -m). */
function bpsc_ct_box_vars( $name, $responsive ) {
	$d = bpsc_ct_get( $responsive, 'desktop', [] );
	$t = bpsc_ct_get( $responsive, 'tablet', $d );
	$m = bpsc_ct_get( $responsive, 'mobile', $t );
	return [
		$name       => bpsc_ct_box( $d ),
		"{$name}-t" => bpsc_ct_box( $t ),
		"{$name}-m" => bpsc_ct_box( $m ),
	];
}

/** Responsive length -> three custom properties (-d, -t, -m). */
function bpsc_ct_dim_vars( $name, $responsive, $fallback ) {
	$d = bpsc_ct_len( bpsc_ct_get( $responsive, 'desktop' ), $fallback );
	$t = bpsc_ct_len( bpsc_ct_get( $responsive, 'tablet' ), $d );
	$m = bpsc_ct_len( bpsc_ct_get( $responsive, 'mobile' ), $t );
	return [
		"{$name}-d" => $d,
		"{$name}-t" => $t,
		"{$name}-m" => $m,
	];
}

/** Optional rich-text description: limited inline HTML only. */
function bpsc_ct_desc_tags() {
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

/** Optional rich-text description, filtered with bpsc_ct_desc_tags(). */
function bpsc_ct_desc_html( $value ) {
	return wp_kses( (string) $value, bpsc_ct_desc_tags(), [ 'http', 'https', 'mailto', 'tel' ] );
}

/**
 * Section background from the bpl-tools Background control. PHP twin of
 * bpl-tools getBackgroundCSS() (+ the cover / centre defaults of
 * utils/background.js), with every value validated.
 */
function bpsc_ct_background_css( $bg ) {
	$bg   = is_array( $bg ) ? $bg : [];
	$type = bpsc_ct_get( $bg, 'type', 'solid' );

	if ( 'gradient' === $type ) {
		$gradient = trim( (string) bpsc_ct_get( $bg, 'gradient', '' ) );
		if ( preg_match( '/^(repeating-)?(linear|radial|conic)-gradient\([a-z0-9#%.,()\s-]+\)$/i', $gradient ) ) {
			return 'background:' . $gradient . ';';
		}
		// A gradient with a photo in it (e.g. a dark overlay on a picture), checked url by url.
		$with_images = bpsc_gradient_with_images( $gradient );
		return '' !== $with_images ? 'background:' . $with_images . ';' : '';
	}

	if ( 'image' === $type ) {
		$image = bpsc_ct_get( $bg, 'image', [] );
		$url   = bpsc_ct_url( bpsc_ct_get( $image, 'url', '' ) );
		if ( '' === $url ) {
			return '';
		}
		$pick = static function ( $value, $allowed, $fallback ) {
			return in_array( $value, $allowed, true ) ? $value : $fallback;
		};
		// AlignmentMatrixControl values: "top left" … "bottom right".
		$position = (string) bpsc_ct_get( $bg, 'position', 'center center' );
		$position = preg_match( '/^(top|center|bottom) (left|center|right)$/', $position ) ? $position : 'center center';
		$css      = "background:url('" . str_replace( [ "'", '"', '(', ')' ], '', $url ) . "');";
		$overlay   = bpsc_ct_color( bpsc_ct_get( $bg, 'overlayColor' ) );
		if ( '' !== $overlay ) {
			$css .= 'background-color:' . $overlay . ';';
		}
		$css .= 'background-position:' . $position . ';';
		$css .= 'background-size:' . $pick( bpsc_ct_get( $bg, 'size', '' ), [ 'cover', 'contain', 'auto' ], 'cover' ) . ';';
		$css .= 'background-repeat:' . $pick( bpsc_ct_get( $bg, 'repeat', '' ), [ 'no-repeat', 'repeat', 'repeat-x', 'repeat-y' ], 'no-repeat' ) . ';';
		$attach = $pick( bpsc_ct_get( $bg, 'attachment', '' ), [ 'initial', 'scroll', 'fixed', 'local' ], '' );
		if ( '' !== $attach ) {
			$css .= 'background-attachment:' . $attach . ';';
		}
		return $css . 'background-blend-mode:overlay;';
	}

	$color = bpsc_ct_color( bpsc_ct_get( $bg, 'color' ) );
	return '' !== $color ? 'background:' . $color . ';' : '';
}

/** Image URL with the "bpsc-asset:" token resolved, or ''. */
function bpsc_ct_url( $value ) {
	$value = trim( (string) $value );
	if ( 0 === strpos( $value, 'bpsc-asset:' ) ) {
		$value = BPSC_DIR_URL . 'assets/' . substr( $value, strlen( 'bpsc-asset:' ) );
	}
	return esc_url_raw( $value, [ 'http', 'https' ] );
}

/** One cell -> [ type, text ] with a whitelisted type (twin of getCell() in utils/model.js). */
function bpsc_ct_cell( $row, $col_id ) {
	$cells = bpsc_ct_get( $row, 'cells', [] );
	$raw   = bpsc_ct_get( $cells, $col_id, [] );
	$text  = bpsc_ct_plain( bpsc_ct_get( $raw, 'text', '' ) );
	$type  = bpsc_ct_get( $raw, 'type', 'empty' );
	$type  = in_array( $type, [ 'yes', 'no', 'partial', 'text', 'empty' ], true ) ? $type : 'empty';
	if ( 'text' === $type && '' === $text ) {
		$type = 'empty';
	}
	return [
		'type' => $type,
		'text' => $text,
	];
}

/** Rows grouped under their "Group heading" rows (twin of getGroups()). */
function bpsc_ct_groups( $rows ) {
	$groups  = [];
	$current = [
		'label' => '',
		'rows'  => [],
	];
	foreach ( (array) $rows as $row ) {
		$label = bpsc_ct_plain( bpsc_ct_get( $row, 'label', '' ) );
		if ( '' === $label ) {
			continue;
		}
		if ( 'group' === bpsc_ct_get( $row, 'type', 'row' ) ) {
			if ( $current['rows'] ) {
				$groups[] = $current;
			}
			$current = [
				'label' => $label,
				'rows'  => [],
			];
			continue;
		}
		$current['rows'][] = [
			'label' => $label,
			'desc'  => bpsc_ct_plain( bpsc_ct_get( $row, 'desc', '' ) ),
			'cells' => bpsc_ct_get( $row, 'cells', [] ),
		];
	}
	if ( $current['rows'] ) {
		$groups[] = $current;
	}
	return $groups;
}

/** Words a screen reader hears for an icon (twin of srText() in ComparisonTable.js). */
function bpsc_ct_sr_text( $type, $content ) {
	$map = [
		'yes'     => [ 'yesText', __( 'Included', 'section-collection' ) ],
		'no'      => [ 'noText', __( 'Not included', 'section-collection' ) ],
		'partial' => [ 'partialText', __( 'Partly', 'section-collection' ) ],
	];
	$def  = isset( $map[ $type ] ) ? $map[ $type ] : $map['partial'];
	$text = bpsc_ct_plain( bpsc_ct_get( $content, $def[0], '' ) );
	return '' !== $text ? $text : $def[1];
}

/** One cell value, escaped (twin of Value in ComparisonTable.js). */
function bpsc_ct_value( $cell, $content ) {
	$paths = [
		'yes'     => 'M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6 11-11-1.4-1.4z',
		'no'      => 'M18.3 7.1 16.9 5.7 12 10.6 7.1 5.7 5.7 7.1l4.9 4.9-4.9 4.9 1.4 1.4 4.9-4.9 4.9 4.9 1.4-1.4-4.9-4.9z',
		'partial' => 'M6 11h12v2H6z',
	];
	if ( 'empty' === $cell['type'] ) {
		return '';
	}
	if ( 'text' === $cell['type'] ) {
		return '<span class="bpsc-ct-val is-text"><span class="bpsc-ct-val-text">' . esc_html( $cell['text'] ) . '</span></span>';
	}
	$out  = '<span class="bpsc-ct-val is-' . esc_attr( $cell['type'] ) . '">';
	$out .= '<span class="bpsc-ct-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="' . esc_attr( $paths[ $cell['type'] ] ) . '"/></svg></span>';
	$out .= '<span class="bpsc-ct-sr">' . esc_html( bpsc_ct_sr_text( $cell['type'], $content ) ) . '</span>';
	if ( '' !== $cell['text'] ) {
		$out .= '<span class="bpsc-ct-val-text">' . esc_html( $cell['text'] ) . '</span>';
	}
	return $out . '</span>';
}

/** Opaque colour for the sticky header cells (twin of stickyBg() in utils/vars.js). */
function bpsc_ct_sticky_bg( $a ) {
	$solid   = static function ( $value ) {
		$c = bpsc_ct_color( $value );
		return '' !== $c && 'transparent' !== strtolower( $c ) ? $c : '';
	};
	$table   = bpsc_ct_get( $a, 'tableStyle', [] );
	$bg      = bpsc_ct_get( $a, 'background', [] );
	$section = 'solid' === bpsc_ct_get( $bg, 'type', 'solid' ) ? $solid( bpsc_ct_get( $bg, 'color', '' ) ) : '';
	foreach ( [ $solid( bpsc_ct_get( $table, 'headBg', '' ) ), $solid( bpsc_ct_get( $table, 'bg', '' ) ), $section ] as $c ) {
		if ( '' !== $c ) {
			return $c;
		}
	}
	return '#ffffff';
}
