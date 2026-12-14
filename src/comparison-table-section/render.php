<?php
/**
 * Comparison Table Section - server-side render.
 *
 * The whole comparison is a real <table> printed by PHP (column headers,
 * row headers, grouped rows), so search engines and screen readers get it
 * without JavaScript. Visual values are serialised as --bpsc-ct-* custom
 * properties on the inner wrapper only (never on the block root); every rule
 * lives in style.scss. view.js only adds edge shadows in the phone scroll mode.
 *
 * The markup here and in Components/Common/ComparisonTable.js must stay identical.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'bpsc_ct_color' ) ) {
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
	function bpsc_ct_desc_html( $value ) {
		return wp_kses(
			(string) $value,
			[
				'strong' => [],
				'b'      => [],
				'em'     => [],
				'i'      => [],
				'br'     => [],
				'span'   => [ 'class' => true ],
				'a'      => [ 'href' => true, 'target' => true, 'rel' => true ],
			],
			[ 'http', 'https', 'mailto', 'tel' ]
		);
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
			return '';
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
}

$bpsc_ct_a       = is_array( $attributes ) ? $attributes : [];
$bpsc_ct_theme   = bpsc_ct_get( bpsc_ct_get( $bpsc_ct_a, 'themeStyle', [] ), 'theme', 'style-1' );
$bpsc_ct_theme   = in_array( $bpsc_ct_theme, [ 'style-1', 'style-2', 'style-3', 'style-4', 'style-5' ], true ) ? $bpsc_ct_theme : 'style-1';
$bpsc_ct_layout  = bpsc_ct_get( $bpsc_ct_a, 'layout', [] );
$bpsc_ct_els     = bpsc_ct_get( $bpsc_ct_a, 'elements', [] );
$bpsc_ct_content = bpsc_ct_get( $bpsc_ct_a, 'content', [] );
$bpsc_ct_on      = static function ( $key ) use ( $bpsc_ct_els ) {
	return ! empty( $bpsc_ct_els[ $key ] );
};
$bpsc_ct_text    = static function ( $key ) use ( $bpsc_ct_content ) {
	return bpsc_ct_plain( bpsc_ct_get( $bpsc_ct_content, $key, '' ) );
};

// Whitelists.
$bpsc_ct_tag    = bpsc_ct_get( $bpsc_ct_a, 'sectionTag', 'section' );
$bpsc_ct_tag    = in_array( $bpsc_ct_tag, [ 'section', 'div' ], true ) ? $bpsc_ct_tag : 'section';
$bpsc_ct_h      = bpsc_ct_get( $bpsc_ct_content, 'headingTag', 'h2' );
$bpsc_ct_h      = in_array( $bpsc_ct_h, [ 'h1', 'h2', 'h3' ], true ) ? $bpsc_ct_h : 'h2';
$bpsc_ct_title  = 'h' . min( 6, (int) substr( $bpsc_ct_h, 1 ) + 1 );
$bpsc_ct_type   = 'cards' === bpsc_ct_get( $bpsc_ct_layout, 'type', 'table' ) ? 'cards' : 'table';
$bpsc_ct_mobile = 'scroll' === bpsc_ct_get( $bpsc_ct_layout, 'mobile', 'stack' ) ? 'scroll' : 'stack';
$bpsc_ct_icons  = 'plain' === bpsc_ct_get( $bpsc_ct_layout, 'icons', 'circle' ) ? 'plain' : 'circle';
$bpsc_ct_align  = 'left' === bpsc_ct_get( $bpsc_ct_layout, 'headAlign', 'center' ) ? 'left' : 'center';

// Columns with a name (or a logo when logos are on), at most five.
$bpsc_ct_columns = [];
foreach ( (array) bpsc_ct_get( $bpsc_ct_a, 'columns', [] ) as $bpsc_ct_raw ) {
	$bpsc_ct_name = bpsc_ct_plain( bpsc_ct_get( $bpsc_ct_raw, 'name', '' ) );
	$bpsc_ct_logo = $bpsc_ct_on( 'isLogo' ) ? bpsc_ct_url( bpsc_ct_get( bpsc_ct_get( $bpsc_ct_raw, 'logo', [] ), 'url', '' ) ) : '';
	if ( '' === $bpsc_ct_name && '' === $bpsc_ct_logo ) {
		continue;
	}
	$bpsc_ct_columns[] = [
		'id'        => (string) bpsc_ct_get( $bpsc_ct_raw, 'id', '' ),
		'name'      => $bpsc_ct_name,
		'logo'      => $bpsc_ct_logo,
		'badge'     => $bpsc_ct_on( 'isBadge' ) ? bpsc_ct_plain( bpsc_ct_get( $bpsc_ct_raw, 'badge', '' ) ) : '',
		'highlight' => ! empty( $bpsc_ct_raw['highlight'] ),
		'btnText'   => $bpsc_ct_on( 'isButtons' ) ? bpsc_ct_plain( bpsc_ct_get( $bpsc_ct_raw, 'btnText', '' ) ) : '',
		'btnUrl'    => trim( (string) bpsc_ct_get( $bpsc_ct_raw, 'btnUrl', '' ) ),
		'btnNewTab' => ! empty( $bpsc_ct_raw['btnNewTab'] ),
	];
	if ( count( $bpsc_ct_columns ) >= 5 ) {
		break;
	}
}
$bpsc_ct_any_hl  = false;
$bpsc_ct_has_btn = false;
foreach ( $bpsc_ct_columns as $bpsc_ct_col ) {
	$bpsc_ct_any_hl  = $bpsc_ct_any_hl || $bpsc_ct_col['highlight'];
	$bpsc_ct_has_btn = $bpsc_ct_has_btn || '' !== $bpsc_ct_col['btnText'];
}
$bpsc_ct_groups = bpsc_ct_groups( bpsc_ct_get( $bpsc_ct_a, 'rows', [] ) );
$bpsc_ct_note   = $bpsc_ct_on( 'isNote' ) ? $bpsc_ct_text( 'note' ) : '';

// Custom properties (twin of getVars() in utils/vars.js).
$bpsc_ct_vars = [
	'--bpsc-ct-n'   => (string) max( 1, count( $bpsc_ct_columns ) ),
	'--bpsc-ct-fcw' => bpsc_ct_int( bpsc_ct_get( $bpsc_ct_layout, 'firstColWidth', 34 ), 15, 60, 34 ) . '%',
];
foreach ( bpsc_ct_dim_vars( 'gap', bpsc_ct_get( $bpsc_ct_layout, 'gap', [] ), '20px' ) as $bpsc_ct_k => $bpsc_ct_v ) {
	$bpsc_ct_vars[ "--bpsc-ct-{$bpsc_ct_k}" ] = $bpsc_ct_v;
}
foreach ( bpsc_ct_dim_vars( 'maxw', bpsc_ct_get( $bpsc_ct_layout, 'contentMaxWidth', [] ), '1080px' ) as $bpsc_ct_k => $bpsc_ct_v ) {
	$bpsc_ct_vars[ "--bpsc-ct-{$bpsc_ct_k}" ] = $bpsc_ct_v;
}
foreach ( [ 'pad' => 'sectionPadding', 'margin' => 'sectionMargin' ] as $bpsc_ct_k => $bpsc_ct_attr ) {
	foreach ( bpsc_ct_box_vars( "--bpsc-ct-{$bpsc_ct_k}", bpsc_ct_get( $bpsc_ct_a, $bpsc_ct_attr, [] ) ) as $bpsc_ct_name => $bpsc_ct_v ) {
		$bpsc_ct_vars[ $bpsc_ct_name ] = $bpsc_ct_v;
	}
}
$bpsc_ct_vars['--bpsc-ct-accent'] = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_a, 'accent' ) );

// Section background (bpl-tools Background control) is printed as a scoped rule, see the markup.
$bpsc_ct_wrap_id = wp_unique_id( 'bpsc-ct-' );
$bpsc_ct_bg_css  = bpsc_ct_background_css( bpsc_ct_get( $bpsc_ct_a, 'background', [] ) );

$bpsc_ct_text_styles = [
	'eb' => 'eyebrowStyle',
	'he' => 'headingStyle',
	'de' => 'descStyle',
	'cn' => 'colNameStyle',
	'lb' => 'labelStyle',
	'ce' => 'cellStyle',
	'mt' => 'metaStyle',
];
foreach ( $bpsc_ct_text_styles as $bpsc_ct_k => $bpsc_ct_attr ) {
	$bpsc_ct_vars[ "--bpsc-ct-{$bpsc_ct_k}-color" ] = bpsc_ct_color( bpsc_ct_get( bpsc_ct_get( $bpsc_ct_a, $bpsc_ct_attr, [] ), 'color' ) );
}

$bpsc_ct_tb     = bpsc_ct_get( $bpsc_ct_a, 'tableStyle', [] );
$bpsc_ct_border = bpsc_ct_get( $bpsc_ct_tb, 'border', [] );
$bpsc_ct_bstyle = bpsc_ct_get( $bpsc_ct_border, 'style', 'solid' );
$bpsc_ct_vars['--bpsc-ct-tb-bg']        = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_tb, 'bg' ) );
$bpsc_ct_vars['--bpsc-ct-tb-head']      = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_tb, 'headBg' ) );
$bpsc_ct_vars['--bpsc-ct-tb-zebra']     = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_tb, 'zebraBg' ) );
$bpsc_ct_vars['--bpsc-ct-tb-line']      = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_tb, 'lineColor' ) );
$bpsc_ct_vars['--bpsc-ct-tb-radius']    = bpsc_ct_int( bpsc_ct_get( $bpsc_ct_tb, 'radius', 18 ), 0, 60, 18 ) . 'px';
$bpsc_ct_vars['--bpsc-ct-tb-shadow']    = bpsc_ct_shadow( bpsc_ct_get( $bpsc_ct_tb, 'shadow', 'none' ) );
$bpsc_ct_vars['--bpsc-ct-tb-bw']        = bpsc_ct_int( bpsc_ct_get( $bpsc_ct_border, 'width', 0 ), 0, 12, 0 ) . 'px';
$bpsc_ct_vars['--bpsc-ct-tb-bs']        = in_array( $bpsc_ct_bstyle, [ 'solid', 'dashed', 'dotted' ], true ) ? $bpsc_ct_bstyle : 'solid';
$bpsc_ct_vars['--bpsc-ct-tb-bc']        = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_border, 'color' ) );
$bpsc_ct_vars['--bpsc-ct-sticky-bg']    = bpsc_ct_sticky_bg( $bpsc_ct_a );

$bpsc_ct_hl = bpsc_ct_get( $bpsc_ct_a, 'highlightStyle', [] );
$bpsc_ct_vars['--bpsc-ct-hl-bg']        = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_hl, 'bg' ) );
$bpsc_ct_vars['--bpsc-ct-hl-bc']        = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_hl, 'border' ) );
$bpsc_ct_vars['--bpsc-ct-badge-bg']     = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_hl, 'badgeBg' ) );
$bpsc_ct_vars['--bpsc-ct-badge-color']  = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_hl, 'badgeColor' ) );

$bpsc_ct_ic = bpsc_ct_get( $bpsc_ct_a, 'iconStyle', [] );
foreach ( [ 'yes', 'no', 'partial' ] as $bpsc_ct_k ) {
	$bpsc_ct_vars[ "--bpsc-ct-{$bpsc_ct_k}" ] = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_ic, $bpsc_ct_k ) );
}

$bpsc_ct_bt = bpsc_ct_get( $bpsc_ct_a, 'buttonStyle', [] );
$bpsc_ct_vars['--bpsc-ct-bt-bg']     = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_bt, 'bg' ) );
$bpsc_ct_vars['--bpsc-ct-bt-color']  = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_bt, 'color' ) );
$bpsc_ct_vars['--bpsc-ct-bt-hbg']    = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_bt, 'hoverBg' ) );
$bpsc_ct_vars['--bpsc-ct-bt-hcolor'] = bpsc_ct_color( bpsc_ct_get( $bpsc_ct_bt, 'hoverColor' ) );
$bpsc_ct_vars['--bpsc-ct-bt-radius'] = bpsc_ct_int( bpsc_ct_get( $bpsc_ct_bt, 'radius', 10 ), 0, 60, 10 ) . 'px';
foreach ( bpsc_ct_box_vars( '--bpsc-ct-bt-pad', bpsc_ct_get( $bpsc_ct_bt, 'padding', [] ) ) as $bpsc_ct_name => $bpsc_ct_v ) {
	$bpsc_ct_vars[ $bpsc_ct_name ] = $bpsc_ct_v;
}

foreach ( [ 'eb' => 'eyebrowStyle', 'he' => 'headingStyle', 'de' => 'descStyle', 'cn' => 'colNameStyle', 'lb' => 'labelStyle', 'ce' => 'cellStyle', 'bt' => 'buttonStyle' ] as $bpsc_ct_k => $bpsc_ct_attr ) {
	$bpsc_ct_vars = array_merge( $bpsc_ct_vars, bpsc_ct_typo_vars( $bpsc_ct_k, bpsc_ct_get( bpsc_ct_get( $bpsc_ct_a, $bpsc_ct_attr, [] ), 'typo', [] ) ) );
}

$bpsc_ct_style = '';
foreach ( $bpsc_ct_vars as $bpsc_ct_name => $bpsc_ct_val ) {
	if ( '' !== $bpsc_ct_val && null !== $bpsc_ct_val ) {
		$bpsc_ct_style .= $bpsc_ct_name . ':' . $bpsc_ct_val . ';';
	}
}

// Wrapper classes.
$bpsc_ct_classes = [
	'bpsc-ct-wrap',
	'bpsc-ct-' . $bpsc_ct_theme,
	'bpsc-ct-layout-' . $bpsc_ct_type,
	'bpsc-ct-head-' . $bpsc_ct_align,
	'bpsc-ct-icons-' . $bpsc_ct_icons,
	'bpsc-ct-mobile-' . $bpsc_ct_mobile,
];
if ( ! empty( $bpsc_ct_layout['sticky'] ) ) {
	$bpsc_ct_classes[] = 'bpsc-ct-sticky';
}
if ( ! empty( $bpsc_ct_layout['zebra'] ) ) {
	$bpsc_ct_classes[] = 'bpsc-ct-zebra';
}

// aria-label is only valid on landmark elements, not on a plain div.
$bpsc_ct_aria = isset( $bpsc_ct_a['ariaLabel'] ) && 'div' !== $bpsc_ct_tag ? bpsc_ct_plain( $bpsc_ct_a['ariaLabel'] ) : '';

// Header text.
$bpsc_ct_eyebrow  = $bpsc_ct_on( 'isEyebrow' ) ? $bpsc_ct_text( 'eyebrow' ) : '';
$bpsc_ct_heading  = $bpsc_ct_on( 'isHeading' ) ? $bpsc_ct_text( 'heading' ) : '';
$bpsc_ct_desc     = $bpsc_ct_on( 'isDesc' ) ? bpsc_ct_desc_html( bpsc_ct_get( $bpsc_ct_content, 'desc' ) ) : '';
$bpsc_ct_has_head = '' !== $bpsc_ct_eyebrow || '' !== $bpsc_ct_heading || '' !== trim( wp_strip_all_tags( $bpsc_ct_desc ) );
$bpsc_ct_caption  = '' !== $bpsc_ct_heading ? $bpsc_ct_heading : __( 'Comparison', 'section-collection' );

$bpsc_ct_kses = [
	'span' => [
		'class'       => true,
		'aria-hidden' => true,
	],
	'svg'  => [
		'viewbox'   => true,
		'focusable' => true,
	],
	'path' => [ 'd' => true ],
];

/** Column badge + logo (twin of colHead() in ComparisonTable.js). */
$bpsc_ct_col_head = static function ( $col ) {
	$out = '';
	if ( '' !== $col['badge'] ) {
		$out .= '<span class="bpsc-ct-badge">' . esc_html( $col['badge'] ) . '</span>';
	}
	if ( '' !== $col['logo'] ) {
		$out .= '<img class="bpsc-ct-logo" src="' . esc_url( $col['logo'] ) . '" alt="" height="32" loading="lazy" decoding="async" />';
	}
	return $out;
};

/** Column button (twin of button() in ComparisonTable.js). */
$bpsc_ct_button = static function ( $col ) use ( $bpsc_ct_any_hl ) {
	if ( '' === $col['btnText'] ) {
		return '';
	}
	$class = 'bpsc-ct-btn' . ( $col['highlight'] || ! $bpsc_ct_any_hl ? ' is-primary' : '' );
	$href  = '' !== $col['btnUrl'] ? $col['btnUrl'] : '#';
	$extra = $col['btnNewTab'] ? ' target="_blank" rel="noopener noreferrer"' : '';
	return '<a class="' . esc_attr( $class ) . '" href="' . esc_url( $href ) . '"' . $extra . '>' . esc_html( $col['btnText'] ) . '</a>';
};

$bpsc_ct_hl_class = static function ( $col ) {
	return $col['highlight'] ? ' is-hl' : '';
};

$bpsc_ct_html_kses = [
	'span' => [ 'class' => true ],
	'img'  => [
		'class'    => true,
		'src'      => true,
		'alt'      => true,
		'height'   => true,
		'loading'  => true,
		'decoding' => true,
	],
	'a'    => [
		'class'  => true,
		'href'   => true,
		'target' => true,
		'rel'    => true,
	],
];
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>>
	<?php if ( '' !== $bpsc_ct_bg_css ) : ?>
		<style><?php echo '#' . esc_attr( $bpsc_ct_wrap_id ) . '{' . wp_strip_all_tags( $bpsc_ct_bg_css ) . '}'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- every value is validated in bpsc_ct_background_css(); tags stripped. ?></style>
	<?php endif; ?>
	<<?php echo esc_attr( $bpsc_ct_tag ); ?> id="<?php echo esc_attr( $bpsc_ct_wrap_id ); ?>" class="<?php echo esc_attr( implode( ' ', $bpsc_ct_classes ) ); ?>" style="<?php echo esc_attr( $bpsc_ct_style ); ?>"<?php echo '' !== $bpsc_ct_aria ? ' aria-label="' . esc_attr( $bpsc_ct_aria ) . '"' : ''; ?>>
		<div class="bpsc-ct-inner">
			<?php if ( $bpsc_ct_has_head ) : ?>
				<div class="bpsc-ct-head">
					<?php if ( '' !== $bpsc_ct_eyebrow ) : ?>
						<p class="bpsc-ct-eyebrow"><?php echo esc_html( $bpsc_ct_eyebrow ); ?></p>
					<?php endif; ?>
					<?php if ( '' !== $bpsc_ct_heading ) : ?>
						<<?php echo esc_attr( $bpsc_ct_h ); ?> class="bpsc-ct-heading"><?php echo esc_html( $bpsc_ct_heading ); ?></<?php echo esc_attr( $bpsc_ct_h ); ?>>
					<?php endif; ?>
					<?php if ( '' !== trim( wp_strip_all_tags( $bpsc_ct_desc ) ) ) : ?>
						<p class="bpsc-ct-desc"><?php echo $bpsc_ct_desc; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- filtered by wp_kses in bpsc_ct_desc_html(). ?></p>
					<?php endif; ?>
				</div>
			<?php endif; ?>

			<?php if ( $bpsc_ct_columns && 'table' === $bpsc_ct_type ) : ?>
				<div class="bpsc-ct-table-wrap"<?php echo 'scroll' === $bpsc_ct_mobile ? ' role="region" aria-label="' . esc_attr( $bpsc_ct_caption ) . '" tabindex="0"' : ''; ?>>
					<table class="bpsc-ct-table">
						<caption class="bpsc-ct-sr"><?php echo esc_html( $bpsc_ct_caption ); ?></caption>
						<thead>
							<tr>
								<th scope="col" class="bpsc-ct-corner"><span class="bpsc-ct-corner-label"><?php echo esc_html( $bpsc_ct_text( 'featureLabel' ) ); ?></span></th>
								<?php foreach ( $bpsc_ct_columns as $bpsc_ct_col ) : ?>
									<th scope="col" class="bpsc-ct-col<?php echo esc_attr( $bpsc_ct_hl_class( $bpsc_ct_col ) ); ?>">
										<span class="bpsc-ct-col-head"><?php echo wp_kses( $bpsc_ct_col_head( $bpsc_ct_col ), $bpsc_ct_html_kses ); ?><span class="bpsc-ct-col-name"><?php echo esc_html( $bpsc_ct_col['name'] ); ?></span></span>
									</th>
								<?php endforeach; ?>
							</tr>
						</thead>
						<?php foreach ( $bpsc_ct_groups as $bpsc_ct_group ) : ?>
							<tbody class="bpsc-ct-group">
								<?php if ( '' !== $bpsc_ct_group['label'] ) : ?>
									<tr class="bpsc-ct-group-row">
										<th scope="rowgroup" class="bpsc-ct-group-label"><?php echo esc_html( $bpsc_ct_group['label'] ); ?></th>
										<?php foreach ( $bpsc_ct_columns as $bpsc_ct_col ) : ?>
											<td class="bpsc-ct-group-cell<?php echo esc_attr( $bpsc_ct_hl_class( $bpsc_ct_col ) ); ?>"></td>
										<?php endforeach; ?>
									</tr>
								<?php endif; ?>
								<?php foreach ( $bpsc_ct_group['rows'] as $bpsc_ct_row ) : ?>
									<tr class="bpsc-ct-row">
										<th scope="row" class="bpsc-ct-label">
											<span class="bpsc-ct-label-text"><?php echo esc_html( $bpsc_ct_row['label'] ); ?></span>
											<?php if ( $bpsc_ct_on( 'isRowDesc' ) && '' !== $bpsc_ct_row['desc'] ) : ?>
												<span class="bpsc-ct-row-desc"><?php echo esc_html( $bpsc_ct_row['desc'] ); ?></span>
											<?php endif; ?>
										</th>
										<?php foreach ( $bpsc_ct_columns as $bpsc_ct_col ) : ?>
											<?php $bpsc_ct_cell = bpsc_ct_cell( $bpsc_ct_row, $bpsc_ct_col['id'] ); ?>
											<td class="bpsc-ct-cell is-<?php echo esc_attr( $bpsc_ct_cell['type'] . $bpsc_ct_hl_class( $bpsc_ct_col ) ); ?>" data-label="<?php echo esc_attr( $bpsc_ct_col['name'] ); ?>"><?php echo wp_kses( bpsc_ct_value( $bpsc_ct_cell, $bpsc_ct_content ), $bpsc_ct_kses ); ?></td>
										<?php endforeach; ?>
									</tr>
								<?php endforeach; ?>
							</tbody>
						<?php endforeach; ?>
						<?php if ( $bpsc_ct_has_btn ) : ?>
							<tfoot>
								<tr class="bpsc-ct-foot-row">
									<td class="bpsc-ct-corner"></td>
									<?php foreach ( $bpsc_ct_columns as $bpsc_ct_col ) : ?>
										<td class="bpsc-ct-foot<?php echo esc_attr( $bpsc_ct_hl_class( $bpsc_ct_col ) ); ?>"><?php echo wp_kses( $bpsc_ct_button( $bpsc_ct_col ), $bpsc_ct_html_kses ); ?></td>
									<?php endforeach; ?>
								</tr>
							</tfoot>
						<?php endif; ?>
					</table>
				</div>
			<?php endif; ?>

			<?php if ( $bpsc_ct_columns && 'cards' === $bpsc_ct_type ) : ?>
				<div class="bpsc-ct-cards">
					<?php foreach ( $bpsc_ct_columns as $bpsc_ct_col ) : ?>
						<div class="bpsc-ct-card<?php echo esc_attr( $bpsc_ct_hl_class( $bpsc_ct_col ) ); ?>">
							<div class="bpsc-ct-card-head">
								<?php echo wp_kses( $bpsc_ct_col_head( $bpsc_ct_col ), $bpsc_ct_html_kses ); ?>
								<<?php echo esc_attr( $bpsc_ct_title ); ?> class="bpsc-ct-col-name"><?php echo esc_html( $bpsc_ct_col['name'] ); ?></<?php echo esc_attr( $bpsc_ct_title ); ?>>
							</div>
							<?php foreach ( $bpsc_ct_groups as $bpsc_ct_group ) : ?>
								<div class="bpsc-ct-card-group">
									<?php if ( '' !== $bpsc_ct_group['label'] ) : ?>
										<p class="bpsc-ct-card-group-label"><?php echo esc_html( $bpsc_ct_group['label'] ); ?></p>
									<?php endif; ?>
									<ul class="bpsc-ct-card-list">
										<?php foreach ( $bpsc_ct_group['rows'] as $bpsc_ct_row ) : ?>
											<?php $bpsc_ct_cell = bpsc_ct_cell( $bpsc_ct_row, $bpsc_ct_col['id'] ); ?>
											<li class="bpsc-ct-card-row is-<?php echo esc_attr( $bpsc_ct_cell['type'] ); ?>">
												<span class="bpsc-ct-card-label"><?php echo esc_html( $bpsc_ct_row['label'] ); ?></span>
												<span class="bpsc-ct-card-value"><?php echo wp_kses( bpsc_ct_value( $bpsc_ct_cell, $bpsc_ct_content ), $bpsc_ct_kses ); ?></span>
											</li>
										<?php endforeach; ?>
									</ul>
								</div>
							<?php endforeach; ?>
							<?php if ( '' !== $bpsc_ct_col['btnText'] ) : ?>
								<div class="bpsc-ct-card-foot"><?php echo wp_kses( $bpsc_ct_button( $bpsc_ct_col ), $bpsc_ct_html_kses ); ?></div>
							<?php endif; ?>
						</div>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>

			<?php if ( '' !== $bpsc_ct_note ) : ?>
				<p class="bpsc-ct-note"><?php echo esc_html( $bpsc_ct_note ); ?></p>
			<?php endif; ?>
		</div>
	</<?php echo esc_attr( $bpsc_ct_tag ); ?>>
</div>
