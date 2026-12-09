<?php
/**
 * Inner Page Banner Section - server-side render.
 *
 * The whole block is rendered by PHP (no React hydration): the page title is
 * the page's heading and the breadcrumb is navigation, so both must exist in
 * the server HTML and follow the queried page, not the block attributes.
 * Visual values are serialised as --bpsc-ipb-* custom properties on the inner
 * wrapper only (never on the block root); all rules live in style.scss.
 *
 * The markup here and in Components/Common/Banner.js must stay identical.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'bpsc_ipb_color' ) ) {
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
}

$bpsc_ipb_a        = is_array( $attributes ) ? $attributes : [];
$bpsc_ipb_theme    = bpsc_ipb_get( bpsc_ipb_get( $bpsc_ipb_a, 'themeStyle', [] ), 'theme', 'style-1' );
$bpsc_ipb_theme    = in_array( $bpsc_ipb_theme, [ 'style-1', 'style-2', 'style-3', 'style-4', 'style-5' ], true ) ? $bpsc_ipb_theme : 'style-1';
$bpsc_ipb_els      = bpsc_ipb_get( $bpsc_ipb_a, 'elements', [] );
$bpsc_ipb_content  = bpsc_ipb_get( $bpsc_ipb_a, 'content', [] );
$bpsc_ipb_crumbcfg = bpsc_ipb_get( $bpsc_ipb_a, 'breadcrumb', [] );
$bpsc_ipb_layout   = bpsc_ipb_get( $bpsc_ipb_a, 'layout', [] );
$bpsc_ipb_bg       = bpsc_ipb_get( $bpsc_ipb_a, 'background', [] );
$bpsc_ipb_ov       = bpsc_ipb_get( $bpsc_ipb_a, 'overlay', [] );
$bpsc_ipb_on       = static function ( $key ) use ( $bpsc_ipb_els ) {
	return ! empty( $bpsc_ipb_els[ $key ] );
};
$bpsc_ipb_ctx_id   = isset( $block->context['postId'] ) ? (int) $block->context['postId'] : 0;

// Tag + heading tag whitelists.
$bpsc_ipb_tag = bpsc_ipb_get( $bpsc_ipb_a, 'sectionTag', 'section' );
$bpsc_ipb_tag = in_array( $bpsc_ipb_tag, [ 'section', 'div', 'header' ], true ) ? $bpsc_ipb_tag : 'section';
$bpsc_ipb_h   = bpsc_ipb_get( $bpsc_ipb_content, 'titleTag', 'h1' );
$bpsc_ipb_h   = in_array( $bpsc_ipb_h, [ 'h1', 'h2', 'h3', 'div' ], true ) ? $bpsc_ipb_h : 'h1';

// Layout modifiers.
$bpsc_ipb_align  = 'left' === bpsc_ipb_get( $bpsc_ipb_layout, 'align', 'center' ) ? 'left' : 'center';
$bpsc_ipb_valign = bpsc_ipb_get( $bpsc_ipb_layout, 'vAlign', 'middle' );
$bpsc_ipb_valign = in_array( $bpsc_ipb_valign, [ 'top', 'middle', 'bottom' ], true ) ? $bpsc_ipb_valign : 'middle';
$bpsc_ipb_pos    = bpsc_ipb_get( $bpsc_ipb_crumbcfg, 'position', 'below' );
$bpsc_ipb_pos    = in_array( $bpsc_ipb_pos, [ 'above', 'below', 'split' ], true ) ? $bpsc_ipb_pos : 'below';

// Background image: featured image (when "use featured image" is on) > custom upload > bundled sample.
$bpsc_ipb_img = '';
if ( 'image' === bpsc_ipb_get( $bpsc_ipb_bg, 'type', 'color' ) ) {
	$bpsc_ipb_img = (string) bpsc_ipb_get( bpsc_ipb_get( $bpsc_ipb_bg, 'image', [] ), 'url', '' );
	if ( ! empty( $bpsc_ipb_bg['useFeatured'] ) ) {
		$bpsc_ipb_feat_id = BPSCBreadcrumbs::subject_id( $bpsc_ipb_ctx_id );
		$bpsc_ipb_feat    = $bpsc_ipb_feat_id ? get_the_post_thumbnail_url( $bpsc_ipb_feat_id, 'full' ) : '';
		if ( $bpsc_ipb_feat ) {
			$bpsc_ipb_img = $bpsc_ipb_feat;
		}
	}
	if ( '' === $bpsc_ipb_img ) {
		$bpsc_ipb_img = bpsc_ipb_sample_url( (string) bpsc_ipb_get( $bpsc_ipb_bg, 'sample', '' ) );
	}
}
$bpsc_ipb_img_css = bpsc_ipb_css_url( $bpsc_ipb_img );

// Custom properties.
$bpsc_ipb_vars = [];
$bpsc_ipb_dims = [
	'minh'   => bpsc_ipb_get( $bpsc_ipb_layout, 'minHeight', [] ),
	'maxw'   => bpsc_ipb_get( $bpsc_ipb_a, 'contentMaxWidth', [] ),
];
foreach ( $bpsc_ipb_dims as $bpsc_ipb_key => $bpsc_ipb_dim ) {
	$bpsc_ipb_d = bpsc_ipb_len( bpsc_ipb_get( $bpsc_ipb_dim, 'desktop' ), 'minh' === $bpsc_ipb_key ? '0px' : '100%' );
	$bpsc_ipb_t = bpsc_ipb_len( bpsc_ipb_get( $bpsc_ipb_dim, 'tablet' ), $bpsc_ipb_d );
	$bpsc_ipb_m = bpsc_ipb_len( bpsc_ipb_get( $bpsc_ipb_dim, 'mobile' ), $bpsc_ipb_t );
	$bpsc_ipb_vars[ "--bpsc-ipb-{$bpsc_ipb_key}" ]   = $bpsc_ipb_d;
	$bpsc_ipb_vars[ "--bpsc-ipb-{$bpsc_ipb_key}-t" ] = $bpsc_ipb_t;
	$bpsc_ipb_vars[ "--bpsc-ipb-{$bpsc_ipb_key}-m" ] = $bpsc_ipb_m;
}
foreach ( [ 'pad' => 'sectionPadding', 'margin' => 'sectionMargin' ] as $bpsc_ipb_key => $bpsc_ipb_attr ) {
	$bpsc_ipb_box = bpsc_ipb_get( $bpsc_ipb_a, $bpsc_ipb_attr, [] );
	$bpsc_ipb_d   = bpsc_ipb_get( $bpsc_ipb_box, 'desktop', [] );
	$bpsc_ipb_t   = bpsc_ipb_get( $bpsc_ipb_box, 'tablet', $bpsc_ipb_d );
	$bpsc_ipb_m   = bpsc_ipb_get( $bpsc_ipb_box, 'mobile', $bpsc_ipb_t );
	$bpsc_ipb_vars[ "--bpsc-ipb-{$bpsc_ipb_key}" ]   = bpsc_ipb_box( $bpsc_ipb_d );
	$bpsc_ipb_vars[ "--bpsc-ipb-{$bpsc_ipb_key}-t" ] = bpsc_ipb_box( $bpsc_ipb_t );
	$bpsc_ipb_vars[ "--bpsc-ipb-{$bpsc_ipb_key}-m" ] = bpsc_ipb_box( $bpsc_ipb_m );
}
$bpsc_ipb_vars['--bpsc-ipb-radius'] = max( 0, min( 80, (int) bpsc_ipb_get( $bpsc_ipb_a, 'sectionRadius', 0 ) ) ) . 'px';
$bpsc_ipb_vars['--bpsc-ipb-gap']    = max( 0, min( 80, (int) bpsc_ipb_get( $bpsc_ipb_layout, 'contentGap', 14 ) ) ) . 'px';
$bpsc_ipb_vars['--bpsc-ipb-accent'] = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_a, 'accent' ), '#F2B23A' );

$bpsc_ipb_bgtype = bpsc_ipb_get( $bpsc_ipb_bg, 'type', 'color' );
$bpsc_ipb_vars['--bpsc-ipb-bg-color'] = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_bg, 'color' ), '#17324D' );
if ( 'gradient' === $bpsc_ipb_bgtype ) {
	$bpsc_ipb_vars['--bpsc-ipb-bg-image'] = bpsc_ipb_gradient( $bpsc_ipb_bg );
} elseif ( $bpsc_ipb_img_css ) {
	$bpsc_ipb_vars['--bpsc-ipb-bg-image'] = $bpsc_ipb_img_css;
}
$bpsc_ipb_pos_bg = preg_replace( '/[^a-z0-9% ]/i', '', (string) bpsc_ipb_get( $bpsc_ipb_bg, 'position', 'center center' ) );
$bpsc_ipb_vars['--bpsc-ipb-bg-pos']    = $bpsc_ipb_pos_bg ? $bpsc_ipb_pos_bg : 'center center';
$bpsc_ipb_size = bpsc_ipb_get( $bpsc_ipb_bg, 'size', 'cover' );
$bpsc_ipb_vars['--bpsc-ipb-bg-size']   = in_array( $bpsc_ipb_size, [ 'cover', 'contain', 'auto' ], true ) ? $bpsc_ipb_size : 'cover';
$bpsc_ipb_rep = bpsc_ipb_get( $bpsc_ipb_bg, 'repeat', 'no-repeat' );
$bpsc_ipb_vars['--bpsc-ipb-bg-repeat'] = in_array( $bpsc_ipb_rep, [ 'no-repeat', 'repeat', 'repeat-x', 'repeat-y' ], true ) ? $bpsc_ipb_rep : 'no-repeat';

if ( ! empty( $bpsc_ipb_ov['on'] ) ) {
	$bpsc_ipb_vars['--bpsc-ipb-ov'] = 'gradient' === bpsc_ipb_get( $bpsc_ipb_ov, 'type', 'solid' )
		? bpsc_ipb_gradient( $bpsc_ipb_ov )
		: bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_ov, 'color' ), '#0F2A43' );
	$bpsc_ipb_vars['--bpsc-ipb-ov-op'] = (string) ( max( 0, min( 100, (int) bpsc_ipb_get( $bpsc_ipb_ov, 'opacity', 60 ) ) ) / 100 );
	// Phones: the text spans the full width, so a side gradient would leave part of it over the bright side of the photo.
	if ( 'gradient' === bpsc_ipb_get( $bpsc_ipb_ov, 'type', 'solid' ) && false !== bpsc_ipb_get( $bpsc_ipb_ov, 'evenOnMobile', true ) ) {
		$bpsc_ipb_vars['--bpsc-ipb-ov-m'] = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_ov, 'from' ), '#0F2A43' );
	}
}

$bpsc_ipb_border = bpsc_ipb_get( $bpsc_ipb_a, 'borderBottom', [] );
$bpsc_ipb_vars['--bpsc-ipb-border-w'] = bpsc_ipb_len( bpsc_ipb_get( $bpsc_ipb_border, 'width' ), '0px' );
$bpsc_ipb_vars['--bpsc-ipb-border-c'] = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_border, 'color' ), 'transparent' );

$bpsc_ipb_eb = bpsc_ipb_get( $bpsc_ipb_a, 'eyebrowStyle', [] );
$bpsc_ipb_ti = bpsc_ipb_get( $bpsc_ipb_a, 'titleStyle', [] );
$bpsc_ipb_de = bpsc_ipb_get( $bpsc_ipb_a, 'descStyle', [] );
$bpsc_ipb_cr = bpsc_ipb_get( $bpsc_ipb_a, 'crumbStyle', [] );
$bpsc_ipb_vars['--bpsc-ipb-eb-color'] = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_eb, 'color' ), '#F2B23A' );
$bpsc_ipb_vars['--bpsc-ipb-ti-color'] = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_ti, 'color' ), '#FFFFFF' );
$bpsc_ipb_vars['--bpsc-ipb-de-color'] = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_de, 'color' ), '#E6ECF2' );
$bpsc_ipb_vars['--bpsc-ipb-de-maxw']  = bpsc_ipb_len( bpsc_ipb_get( $bpsc_ipb_de, 'maxWidth' ), '640px' );
$bpsc_ipb_vars['--bpsc-ipb-cr-color']   = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_cr, 'color' ), '#E6ECF2' );
$bpsc_ipb_vars['--bpsc-ipb-cr-link']    = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_cr, 'linkColor' ), '#FFFFFF' );
$bpsc_ipb_vars['--bpsc-ipb-cr-hover']   = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_cr, 'hoverColor' ), '#F2B23A' );
$bpsc_ipb_vars['--bpsc-ipb-cr-current'] = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_cr, 'currentColor' ), '#F2B23A' );
$bpsc_ipb_vars['--bpsc-ipb-cr-sep']     = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_cr, 'sepColor' ), '#9FB3C6' );
$bpsc_ipb_vars['--bpsc-ipb-cr-chip']    = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_cr, 'chipBg' ), 'rgba(255,255,255,0.12)' );
$bpsc_ipb_vars['--bpsc-ipb-cr-gap']     = max( 0, min( 40, (int) bpsc_ipb_get( $bpsc_ipb_cr, 'gap', 8 ) ) ) . 'px';
$bpsc_ipb_vars = array_merge(
	$bpsc_ipb_vars,
	bpsc_ipb_typo_vars( 'eb', bpsc_ipb_get( $bpsc_ipb_eb, 'typo', [] ) ),
	bpsc_ipb_typo_vars( 'ti', bpsc_ipb_get( $bpsc_ipb_ti, 'typo', [] ) ),
	bpsc_ipb_typo_vars( 'de', bpsc_ipb_get( $bpsc_ipb_de, 'typo', [] ) ),
	bpsc_ipb_typo_vars( 'cr', bpsc_ipb_get( $bpsc_ipb_cr, 'typo', [] ) ),
	bpsc_ipb_button_vars( 'b1', bpsc_ipb_get( $bpsc_ipb_a, 'btnOneStyle', [] ) ),
	bpsc_ipb_button_vars( 'b2', bpsc_ipb_get( $bpsc_ipb_a, 'btnTwoStyle', [] ) )
);
$bpsc_ipb_shape = bpsc_ipb_get( $bpsc_ipb_a, 'shapesStyle', [] );
$bpsc_ipb_vars['--bpsc-ipb-sh-color']  = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_shape, 'color' ), 'rgba(255,255,255,0.10)' );
$bpsc_ipb_vars['--bpsc-ipb-sh-accent'] = bpsc_ipb_color( bpsc_ipb_get( $bpsc_ipb_shape, 'accent' ), '#F2B23A' );

$bpsc_ipb_style = '';
foreach ( $bpsc_ipb_vars as $bpsc_ipb_name => $bpsc_ipb_val ) {
	if ( '' !== $bpsc_ipb_val && null !== $bpsc_ipb_val ) {
		$bpsc_ipb_style .= $bpsc_ipb_name . ':' . $bpsc_ipb_val . ';';
	}
}

// Wrapper classes.
$bpsc_ipb_classes = [
	'bpsc-ipb-wrap',
	'bpsc-ipb-' . $bpsc_ipb_theme,
	'bpsc-ipb-align-' . $bpsc_ipb_align,
	'bpsc-ipb-valign-' . $bpsc_ipb_valign,
	'bpsc-ipb-crumbs-' . $bpsc_ipb_pos,
];
if ( 'image' === $bpsc_ipb_bgtype && ! empty( $bpsc_ipb_bg['parallax'] ) ) {
	$bpsc_ipb_classes[] = 'bpsc-ipb-parallax';
}
if ( $bpsc_ipb_img_css ) {
	$bpsc_ipb_classes[] = 'bpsc-ipb-has-image';
}
if ( ! empty( $bpsc_ipb_cr['chipOn'] ) ) {
	$bpsc_ipb_classes[] = 'bpsc-ipb-chip';
}

// aria-label is only valid on landmark elements, not on a plain div.
$bpsc_ipb_aria = isset( $bpsc_ipb_a['ariaLabel'] ) && 'div' !== $bpsc_ipb_tag ? BPSCBreadcrumbs::plain( $bpsc_ipb_a['ariaLabel'] ) : '';

// Text.
$bpsc_ipb_eyebrow = isset( $bpsc_ipb_content['eyebrow'] ) ? BPSCBreadcrumbs::plain( $bpsc_ipb_content['eyebrow'] ) : '';
$bpsc_ipb_title   = $bpsc_ipb_on( 'isTitle' ) ? BPSCBreadcrumbs::current_title( $bpsc_ipb_content, $bpsc_ipb_ctx_id ) : '';
$bpsc_ipb_desc    = '';
if ( $bpsc_ipb_on( 'isDescription' ) ) {
	if ( 'excerpt' === bpsc_ipb_get( $bpsc_ipb_content, 'descriptionSource', 'custom' ) ) {
		$bpsc_ipb_desc = esc_html( BPSCBreadcrumbs::current_excerpt( $bpsc_ipb_ctx_id ) );
	} else {
		$bpsc_ipb_desc = wp_kses(
			(string) bpsc_ipb_get( $bpsc_ipb_content, 'description', '' ),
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
}

// Breadcrumb.
$bpsc_ipb_trail = [];
if ( $bpsc_ipb_on( 'isBreadcrumb' ) ) {
	$bpsc_ipb_trail = BPSCBreadcrumbs::trail( $bpsc_ipb_crumbcfg, $bpsc_ipb_content, $bpsc_ipb_ctx_id );
}
$bpsc_ipb_seps = [ 'chevron' => '›', 'slash' => '/', 'arrow' => '→', 'dot' => '•', 'pipe' => '|' ];
$bpsc_ipb_sep_key = bpsc_ipb_get( $bpsc_ipb_crumbcfg, 'separator', 'chevron' );
if ( 'custom' === $bpsc_ipb_sep_key ) {
	$bpsc_ipb_sep = mb_substr( BPSCBreadcrumbs::plain( bpsc_ipb_get( $bpsc_ipb_crumbcfg, 'customSeparator', '/' ) ), 0, 3 );
} else {
	$bpsc_ipb_sep = isset( $bpsc_ipb_seps[ $bpsc_ipb_sep_key ] ) ? $bpsc_ipb_seps[ $bpsc_ipb_sep_key ] : '›';
}
$bpsc_ipb_nav_label = BPSCBreadcrumbs::plain( bpsc_ipb_get( $bpsc_ipb_crumbcfg, 'ariaLabel', 'Breadcrumb' ) );
if ( '' === $bpsc_ipb_nav_label || 'Breadcrumb' === $bpsc_ipb_nav_label ) {
	$bpsc_ipb_nav_label = __( 'Breadcrumb', 'section-collection' );
}

$bpsc_ipb_btn1 = $bpsc_ipb_on( 'isBtnOne' ) ? bpsc_ipb_button( $bpsc_ipb_content, 'btnOneText', 'btnOneUrl' ) : null;
$bpsc_ipb_btn2 = $bpsc_ipb_on( 'isBtnTwo' ) ? bpsc_ipb_button( $bpsc_ipb_content, 'btnTwoText', 'btnTwoUrl' ) : null;
$bpsc_ipb_last = count( $bpsc_ipb_trail ) - 1;
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>>
	<<?php echo esc_attr( $bpsc_ipb_tag ); ?> class="<?php echo esc_attr( implode( ' ', $bpsc_ipb_classes ) ); ?>" style="<?php echo esc_attr( $bpsc_ipb_style ); ?>"<?php echo '' !== $bpsc_ipb_aria ? ' aria-label="' . esc_attr( $bpsc_ipb_aria ) . '"' : ''; ?>>
		<div class="bpsc-ipb-bg" aria-hidden="true"></div>
		<?php if ( ! empty( $bpsc_ipb_ov['on'] ) ) : ?>
			<div class="bpsc-ipb-overlay" aria-hidden="true"></div>
		<?php endif; ?>
		<?php if ( $bpsc_ipb_on( 'isShapes' ) ) : ?>
			<div class="bpsc-ipb-shapes" aria-hidden="true">
				<span class="bpsc-ipb-shape bpsc-ipb-shape-1"></span>
				<span class="bpsc-ipb-shape bpsc-ipb-shape-2"></span>
				<span class="bpsc-ipb-shape bpsc-ipb-shape-3"></span>
				<span class="bpsc-ipb-shape bpsc-ipb-shape-4"></span>
			</div>
		<?php endif; ?>
		<div class="bpsc-ipb-inner">
			<div class="bpsc-ipb-row">
				<?php if ( $bpsc_ipb_trail ) : ?>
					<nav class="bpsc-ipb-crumbs" aria-label="<?php echo esc_attr( $bpsc_ipb_nav_label ); ?>">
						<ol class="bpsc-ipb-crumbs-list">
							<?php foreach ( $bpsc_ipb_trail as $bpsc_ipb_i => $bpsc_ipb_item ) : ?>
								<?php
								$bpsc_ipb_is_last    = $bpsc_ipb_i === $bpsc_ipb_last;
								$bpsc_ipb_is_current = $bpsc_ipb_is_last && empty( $bpsc_ipb_item['url'] );
								?>
								<li class="bpsc-ipb-crumb<?php echo $bpsc_ipb_is_current ? ' bpsc-ipb-crumb-current' : ''; ?>">
									<?php if ( $bpsc_ipb_is_current ) : ?>
										<span aria-current="page"><?php echo esc_html( $bpsc_ipb_item['label'] ); ?></span>
									<?php elseif ( ! empty( $bpsc_ipb_item['url'] ) ) : ?>
										<a class="bpsc-ipb-crumb-link" href="<?php echo esc_url( $bpsc_ipb_item['url'] ); ?>"><?php echo esc_html( $bpsc_ipb_item['label'] ); ?></a>
									<?php else : ?>
										<span><?php echo esc_html( $bpsc_ipb_item['label'] ); ?></span>
									<?php endif; ?>
									<?php if ( ! $bpsc_ipb_is_last ) : ?>
										<span class="bpsc-ipb-sep" aria-hidden="true"><?php echo esc_html( $bpsc_ipb_sep ); ?></span>
									<?php endif; ?>
								</li>
							<?php endforeach; ?>
						</ol>
					</nav>
					<?php
					if ( ! empty( $bpsc_ipb_crumbcfg['schema'] ) ) {
						echo BPSCBreadcrumbs::schema( $bpsc_ipb_trail ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- JSON built with wp_json_encode and JSON_HEX_TAG.
					}
					?>
				<?php endif; ?>
				<div class="bpsc-ipb-copy">
					<?php if ( $bpsc_ipb_on( 'isEyebrow' ) && '' !== $bpsc_ipb_eyebrow ) : ?>
						<p class="bpsc-ipb-eyebrow"><?php echo esc_html( $bpsc_ipb_eyebrow ); ?></p>
					<?php endif; ?>
					<?php if ( '' !== $bpsc_ipb_title ) : ?>
						<<?php echo esc_attr( $bpsc_ipb_h ); ?> class="bpsc-ipb-title"><?php echo esc_html( $bpsc_ipb_title ); ?></<?php echo esc_attr( $bpsc_ipb_h ); ?>>
					<?php endif; ?>
					<?php if ( '' !== $bpsc_ipb_desc ) : ?>
						<p class="bpsc-ipb-desc"><?php echo $bpsc_ipb_desc; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- sanitised with wp_kses / esc_html above. ?></p>
					<?php endif; ?>
					<?php if ( $bpsc_ipb_btn1 || $bpsc_ipb_btn2 ) : ?>
						<div class="bpsc-ipb-actions">
							<?php if ( $bpsc_ipb_btn1 ) : ?>
								<a class="bpsc-ipb-btn bpsc-ipb-btn-1" href="<?php echo esc_url( $bpsc_ipb_btn1['url'] ); ?>"<?php echo $bpsc_ipb_btn1['new'] ? ' target="_blank" rel="noopener noreferrer"' : ''; ?>><?php echo esc_html( $bpsc_ipb_btn1['text'] ); ?></a>
							<?php endif; ?>
							<?php if ( $bpsc_ipb_btn2 ) : ?>
								<a class="bpsc-ipb-btn bpsc-ipb-btn-2" href="<?php echo esc_url( $bpsc_ipb_btn2['url'] ); ?>"<?php echo $bpsc_ipb_btn2['new'] ? ' target="_blank" rel="noopener noreferrer"' : ''; ?>><?php echo esc_html( $bpsc_ipb_btn2['text'] ); ?></a>
							<?php endif; ?>
						</div>
					<?php endif; ?>
				</div>
			</div>
		</div>
	</<?php echo esc_attr( $bpsc_ipb_tag ); ?>>
</div>
<?php
// Hide the theme's own page title while this banner is on the page (front end only; the editor uses Banner.js).
echo BPSCSiteBanner::hide_title_css( bpsc_ipb_get( $bpsc_ipb_a, 'display', [] ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Selector list sanitised in hide_title_css().
