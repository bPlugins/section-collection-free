<?php
/**
 * Blog Posts Section - server-side render.
 *
 * Posts are live site data, so the cards are printed by PHP (SEO, no layout
 * shift, no REST call per visitor). Visual values are serialised as
 * --bpsc-lp-* custom properties on the inner wrapper only (never on the block
 * root); every rule lives in style.scss.
 *
 * The markup here and in Components/Common/PostsGrid.js must stay identical.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'bpsc_lp_color' ) ) {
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
	function bpsc_lp_desc_html( $value ) {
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
}

$bpsc_lp_a       = is_array( $attributes ) ? $attributes : [];
$bpsc_lp_theme   = bpsc_lp_get( bpsc_lp_get( $bpsc_lp_a, 'themeStyle', [] ), 'theme', 'style-1' );
$bpsc_lp_theme   = in_array( $bpsc_lp_theme, [ 'style-1', 'style-2', 'style-3', 'style-4' ], true ) ? $bpsc_lp_theme : 'style-1';
$bpsc_lp_query   = bpsc_lp_get( $bpsc_lp_a, 'query', [] );
$bpsc_lp_layout  = bpsc_lp_get( $bpsc_lp_a, 'layout', [] );
$bpsc_lp_els     = bpsc_lp_get( $bpsc_lp_a, 'elements', [] );
$bpsc_lp_content = bpsc_lp_get( $bpsc_lp_a, 'content', [] );
$bpsc_lp_bg      = bpsc_lp_get( $bpsc_lp_a, 'background', [] );
$bpsc_lp_card    = bpsc_lp_get( $bpsc_lp_a, 'card', [] );
$bpsc_lp_on      = static function ( $key ) use ( $bpsc_lp_els ) {
	return ! empty( $bpsc_lp_els[ $key ] );
};

// Whitelists.
$bpsc_lp_tag = bpsc_lp_get( $bpsc_lp_a, 'sectionTag', 'section' );
$bpsc_lp_tag = in_array( $bpsc_lp_tag, [ 'section', 'div' ], true ) ? $bpsc_lp_tag : 'section';
$bpsc_lp_h   = bpsc_lp_get( $bpsc_lp_content, 'headingTag', 'h2' );
$bpsc_lp_h   = in_array( $bpsc_lp_h, [ 'h1', 'h2', 'h3' ], true ) ? $bpsc_lp_h : 'h2';
$bpsc_lp_t   = bpsc_lp_get( $bpsc_lp_content, 'titleTag', 'h3' );
$bpsc_lp_t   = in_array( $bpsc_lp_t, [ 'h2', 'h3', 'h4' ], true ) ? $bpsc_lp_t : 'h3';
$bpsc_lp_ratio = bpsc_lp_get( $bpsc_lp_layout, 'imageRatio', '16/10' );
$bpsc_lp_ratio = in_array( $bpsc_lp_ratio, [ '16/9', '16/10', '4/3', '3/2', '1/1' ], true ) ? $bpsc_lp_ratio : '16/10';
$bpsc_lp_size  = bpsc_lp_get( $bpsc_lp_layout, 'imageSize', 'medium_large' );
$bpsc_lp_size  = in_array( $bpsc_lp_size, [ 'medium', 'medium_large', 'large', 'full' ], true ) ? $bpsc_lp_size : 'medium_large';
$bpsc_lp_align = 'left' === bpsc_lp_get( $bpsc_lp_layout, 'headAlign', 'center' ) ? 'left' : 'center';
$bpsc_lp_orderby = bpsc_lp_get( $bpsc_lp_query, 'orderBy', 'date' );
$bpsc_lp_orderby = in_array( $bpsc_lp_orderby, [ 'date', 'modified', 'title', 'comment_count', 'rand' ], true ) ? $bpsc_lp_orderby : 'date';
$bpsc_lp_order   = 'asc' === bpsc_lp_get( $bpsc_lp_query, 'order', 'desc' ) ? 'ASC' : 'DESC';
$bpsc_lp_count   = bpsc_lp_int( bpsc_lp_get( $bpsc_lp_query, 'count', 6 ), 1, 24, 6 );
$bpsc_lp_words   = bpsc_lp_int( bpsc_lp_get( $bpsc_lp_content, 'excerptWords', 18 ), 5, 60, 18 );
$bpsc_lp_noimg   = 'hide' === bpsc_lp_get( $bpsc_lp_content, 'noImage', 'placeholder' ) ? 'hide' : 'placeholder';

// Query: published posts only, never password protected, never the post being viewed.
$bpsc_lp_args = [
	'post_type'           => 'post',
	'post_status'         => 'publish',
	'posts_per_page'      => $bpsc_lp_count,
	'orderby'             => $bpsc_lp_orderby,
	'order'               => $bpsc_lp_order,
	'ignore_sticky_posts' => true,
	'has_password'        => false,
	'no_found_rows'       => true,
];
if ( is_singular( 'post' ) ) {
	$bpsc_lp_args['post__not_in'] = [ (int) get_queried_object_id() ];
}
$bpsc_lp_q     = new WP_Query( $bpsc_lp_args );
$bpsc_lp_posts = $bpsc_lp_q->posts;

// Custom properties.
$bpsc_lp_vars = [];
$bpsc_lp_cols = bpsc_lp_get( $bpsc_lp_layout, 'columns', [] );
$bpsc_lp_cd   = bpsc_lp_int( bpsc_lp_get( $bpsc_lp_cols, 'desktop', 3 ), 1, 4, 3 );
$bpsc_lp_ct   = bpsc_lp_int( bpsc_lp_get( $bpsc_lp_cols, 'tablet', $bpsc_lp_cd ), 1, 4, $bpsc_lp_cd );
$bpsc_lp_cm   = bpsc_lp_int( bpsc_lp_get( $bpsc_lp_cols, 'mobile', $bpsc_lp_ct ), 1, 4, $bpsc_lp_ct );
$bpsc_lp_vars['--bpsc-lp-cols-d'] = (string) $bpsc_lp_cd;
$bpsc_lp_vars['--bpsc-lp-cols-t'] = (string) $bpsc_lp_ct;
$bpsc_lp_vars['--bpsc-lp-cols-m'] = (string) $bpsc_lp_cm;
foreach ( bpsc_lp_dim_vars( 'gap', bpsc_lp_get( $bpsc_lp_layout, 'gap', [] ), '28px' ) as $bpsc_lp_k => $bpsc_lp_v ) {
	$bpsc_lp_vars[ "--bpsc-lp-{$bpsc_lp_k}" ] = $bpsc_lp_v;
}
foreach ( bpsc_lp_dim_vars( 'maxw', bpsc_lp_get( $bpsc_lp_layout, 'contentMaxWidth', [] ), '1200px' ) as $bpsc_lp_k => $bpsc_lp_v ) {
	$bpsc_lp_vars[ "--bpsc-lp-{$bpsc_lp_k}" ] = $bpsc_lp_v;
}
foreach ( [ 'pad' => 'sectionPadding', 'margin' => 'sectionMargin' ] as $bpsc_lp_k => $bpsc_lp_attr ) {
	foreach ( bpsc_lp_box_vars( "--bpsc-lp-{$bpsc_lp_k}", bpsc_lp_get( $bpsc_lp_a, $bpsc_lp_attr, [] ) ) as $bpsc_lp_name => $bpsc_lp_v ) {
		$bpsc_lp_vars[ $bpsc_lp_name ] = $bpsc_lp_v;
	}
}
$bpsc_lp_vars['--bpsc-lp-ratio']  = $bpsc_lp_ratio;
$bpsc_lp_vars['--bpsc-lp-accent'] = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_a, 'accent' ), '#1F4E8C' );

if ( 'gradient' === bpsc_lp_get( $bpsc_lp_bg, 'type', 'color' ) ) {
	$bpsc_lp_vars['--bpsc-lp-bg'] = sprintf(
		'linear-gradient(%ddeg, %s 0%%, %s 100%%)',
		bpsc_lp_int( bpsc_lp_get( $bpsc_lp_bg, 'angle', 180 ), 0, 360, 180 ),
		bpsc_lp_color( bpsc_lp_get( $bpsc_lp_bg, 'from' ), '#FFFFFF' ),
		bpsc_lp_color( bpsc_lp_get( $bpsc_lp_bg, 'to' ), '#EEF4F3' )
	);
} else {
	$bpsc_lp_vars['--bpsc-lp-bg'] = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_bg, 'color' ), '#FFFFFF' );
}

$bpsc_lp_eb = bpsc_lp_get( $bpsc_lp_a, 'eyebrowStyle', [] );
$bpsc_lp_he = bpsc_lp_get( $bpsc_lp_a, 'headingStyle', [] );
$bpsc_lp_de = bpsc_lp_get( $bpsc_lp_a, 'descStyle', [] );
$bpsc_lp_ca = bpsc_lp_get( $bpsc_lp_a, 'categoryStyle', [] );
$bpsc_lp_ti = bpsc_lp_get( $bpsc_lp_a, 'titleStyle', [] );
$bpsc_lp_ex = bpsc_lp_get( $bpsc_lp_a, 'excerptStyle', [] );
$bpsc_lp_me = bpsc_lp_get( $bpsc_lp_a, 'metaStyle', [] );
$bpsc_lp_mo = bpsc_lp_get( $bpsc_lp_a, 'readMoreStyle', [] );
$bpsc_lp_bt = bpsc_lp_get( $bpsc_lp_a, 'buttonStyle', [] );

$bpsc_lp_vars['--bpsc-lp-eb-color'] = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_eb, 'color' ), '#1F4E8C' );
$bpsc_lp_vars['--bpsc-lp-he-color'] = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_he, 'color' ), '#14233A' );
$bpsc_lp_vars['--bpsc-lp-de-color'] = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_de, 'color' ), '#4B5A6B' );

$bpsc_lp_border = bpsc_lp_get( $bpsc_lp_card, 'border', [] );
$bpsc_lp_bstyle = bpsc_lp_get( $bpsc_lp_border, 'style', 'solid' );
$bpsc_lp_vars['--bpsc-lp-card-bg']      = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_card, 'bg' ), '#FFFFFF' );
$bpsc_lp_vars['--bpsc-lp-card-bw']      = bpsc_lp_int( bpsc_lp_get( $bpsc_lp_border, 'width', 0 ), 0, 12, 0 ) . 'px';
$bpsc_lp_vars['--bpsc-lp-card-bs']      = in_array( $bpsc_lp_bstyle, [ 'solid', 'dashed', 'dotted' ], true ) ? $bpsc_lp_bstyle : 'solid';
$bpsc_lp_vars['--bpsc-lp-card-bc']      = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_border, 'color' ), 'transparent' );
$bpsc_lp_vars['--bpsc-lp-card-radius']  = bpsc_lp_int( bpsc_lp_get( $bpsc_lp_card, 'radius', 14 ), 0, 60, 14 ) . 'px';
$bpsc_lp_vars['--bpsc-lp-card-imgr']    = bpsc_lp_int( bpsc_lp_get( $bpsc_lp_card, 'imageRadius', 0 ), 0, 60, 0 ) . 'px';
foreach ( bpsc_lp_box_vars( '--bpsc-lp-card-pad', bpsc_lp_get( $bpsc_lp_card, 'padding', [] ) ) as $bpsc_lp_name => $bpsc_lp_v ) {
	$bpsc_lp_vars[ $bpsc_lp_name ] = $bpsc_lp_v;
}
$bpsc_lp_vars['--bpsc-lp-card-shadow']  = bpsc_lp_shadow( bpsc_lp_get( $bpsc_lp_card, 'shadow', 'none' ) );
$bpsc_lp_vars['--bpsc-lp-card-hshadow'] = bpsc_lp_shadow( bpsc_lp_get( $bpsc_lp_card, 'hoverShadow', 'none' ) );

$bpsc_lp_vars['--bpsc-lp-ca-color']  = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_ca, 'color' ), '#1F4E8C' );
$bpsc_lp_vars['--bpsc-lp-ca-bg']     = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_ca, 'bg' ), 'transparent' );
$bpsc_lp_vars['--bpsc-lp-ca-radius'] = bpsc_lp_int( bpsc_lp_get( $bpsc_lp_ca, 'radius', 999 ), 0, 999, 999 ) . 'px';
$bpsc_lp_vars['--bpsc-lp-ti-color']  = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_ti, 'color' ), '#14233A' );
$bpsc_lp_vars['--bpsc-lp-ti-hover']  = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_ti, 'hoverColor' ), '#1F4E8C' );
$bpsc_lp_vars['--bpsc-lp-ex-color']  = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_ex, 'color' ), '#4B5A6B' );
$bpsc_lp_vars['--bpsc-lp-me-color']  = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_me, 'color' ), '#5F6B7A' );
$bpsc_lp_vars['--bpsc-lp-mo-color']  = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_mo, 'color' ), '#1F4E8C' );
$bpsc_lp_vars['--bpsc-lp-mo-hover']  = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_mo, 'hoverColor' ), '#173B6B' );

$bpsc_lp_vars['--bpsc-lp-bt-bg']     = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_bt, 'bg' ), '#1F4E8C' );
$bpsc_lp_vars['--bpsc-lp-bt-color']  = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_bt, 'color' ), '#FFFFFF' );
$bpsc_lp_vars['--bpsc-lp-bt-hbg']    = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_bt, 'hoverBg' ), '#173B6B' );
$bpsc_lp_vars['--bpsc-lp-bt-hcolor'] = bpsc_lp_color( bpsc_lp_get( $bpsc_lp_bt, 'hoverColor' ), '#FFFFFF' );
$bpsc_lp_vars['--bpsc-lp-bt-radius'] = bpsc_lp_int( bpsc_lp_get( $bpsc_lp_bt, 'radius', 10 ), 0, 60, 10 ) . 'px';
foreach ( bpsc_lp_box_vars( '--bpsc-lp-bt-pad', bpsc_lp_get( $bpsc_lp_bt, 'padding', [] ) ) as $bpsc_lp_name => $bpsc_lp_v ) {
	$bpsc_lp_vars[ $bpsc_lp_name ] = $bpsc_lp_v;
}

$bpsc_lp_vars = array_merge(
	$bpsc_lp_vars,
	bpsc_lp_typo_vars( 'eb', bpsc_lp_get( $bpsc_lp_eb, 'typo', [] ) ),
	bpsc_lp_typo_vars( 'he', bpsc_lp_get( $bpsc_lp_he, 'typo', [] ) ),
	bpsc_lp_typo_vars( 'de', bpsc_lp_get( $bpsc_lp_de, 'typo', [] ) ),
	bpsc_lp_typo_vars( 'ca', bpsc_lp_get( $bpsc_lp_ca, 'typo', [] ) ),
	bpsc_lp_typo_vars( 'ti', bpsc_lp_get( $bpsc_lp_ti, 'typo', [] ) ),
	bpsc_lp_typo_vars( 'ex', bpsc_lp_get( $bpsc_lp_ex, 'typo', [] ) ),
	bpsc_lp_typo_vars( 'me', bpsc_lp_get( $bpsc_lp_me, 'typo', [] ) ),
	bpsc_lp_typo_vars( 'mo', bpsc_lp_get( $bpsc_lp_mo, 'typo', [] ) ),
	bpsc_lp_typo_vars( 'bt', bpsc_lp_get( $bpsc_lp_bt, 'typo', [] ) )
);

$bpsc_lp_style = '';
foreach ( $bpsc_lp_vars as $bpsc_lp_name => $bpsc_lp_val ) {
	if ( '' !== $bpsc_lp_val && null !== $bpsc_lp_val ) {
		$bpsc_lp_style .= $bpsc_lp_name . ':' . $bpsc_lp_val . ';';
	}
}

// Wrapper classes.
$bpsc_lp_classes = [
	'bpsc-lp-wrap',
	'bpsc-lp-' . $bpsc_lp_theme,
	'bpsc-lp-head-' . $bpsc_lp_align,
];
if ( false !== bpsc_lp_get( $bpsc_lp_layout, 'equalHeight', true ) ) {
	$bpsc_lp_classes[] = 'bpsc-lp-equal';
}
if ( ! empty( $bpsc_lp_card['hoverLift'] ) ) {
	$bpsc_lp_classes[] = 'bpsc-lp-lift';
}
if ( ! empty( $bpsc_lp_card['imageZoom'] ) ) {
	$bpsc_lp_classes[] = 'bpsc-lp-zoom';
}

// aria-label is only valid on landmark elements, not on a plain div.
$bpsc_lp_aria = isset( $bpsc_lp_a['ariaLabel'] ) && 'div' !== $bpsc_lp_tag ? bpsc_lp_plain( $bpsc_lp_a['ariaLabel'] ) : '';

// Header text.
$bpsc_lp_eyebrow = $bpsc_lp_on( 'isEyebrow' ) ? bpsc_lp_plain( bpsc_lp_get( $bpsc_lp_content, 'eyebrow' ) ) : '';
$bpsc_lp_heading = $bpsc_lp_on( 'isHeading' ) ? bpsc_lp_plain( bpsc_lp_get( $bpsc_lp_content, 'heading' ) ) : '';
$bpsc_lp_desc    = $bpsc_lp_on( 'isDesc' ) ? bpsc_lp_desc_html( bpsc_lp_get( $bpsc_lp_content, 'desc' ) ) : '';
$bpsc_lp_has_head = '' !== $bpsc_lp_eyebrow || '' !== $bpsc_lp_heading || '' !== trim( wp_strip_all_tags( $bpsc_lp_desc ) );

// Footer button: empty URL = the posts page, then the home page.
$bpsc_lp_btn_text = bpsc_lp_plain( bpsc_lp_get( $bpsc_lp_content, 'buttonText' ) );
$bpsc_lp_btn_link = bpsc_lp_get( $bpsc_lp_content, 'buttonUrl', [] );
$bpsc_lp_btn_url  = is_array( $bpsc_lp_btn_link ) && ! empty( $bpsc_lp_btn_link['url'] ) ? esc_url( trim( (string) $bpsc_lp_btn_link['url'] ), [ 'http', 'https', 'mailto', 'tel' ] ) : '';
if ( '' === $bpsc_lp_btn_url ) {
	$bpsc_lp_posts_page = (int) get_option( 'page_for_posts' );
	$bpsc_lp_btn_url    = $bpsc_lp_posts_page ? (string) get_permalink( $bpsc_lp_posts_page ) : '';
	if ( '' === $bpsc_lp_btn_url ) {
		$bpsc_lp_btn_url = home_url( '/' );
	}
}
$bpsc_lp_btn_new  = is_array( $bpsc_lp_btn_link ) && ! empty( $bpsc_lp_btn_link['opensInNewTab'] );
$bpsc_lp_show_btn = $bpsc_lp_on( 'isButton' ) && '' !== $bpsc_lp_btn_text;

$bpsc_lp_date_format = bpsc_lp_plain( bpsc_lp_get( $bpsc_lp_content, 'dateFormat' ) );
if ( '' === $bpsc_lp_date_format ) {
	$bpsc_lp_date_format = get_option( 'date_format' );
}
$bpsc_lp_more_text = bpsc_lp_plain( bpsc_lp_get( $bpsc_lp_content, 'readMoreText' ) );
if ( '' === $bpsc_lp_more_text ) {
	$bpsc_lp_more_text = __( 'Read more', 'section-collection' );
}
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>>
	<<?php echo esc_attr( $bpsc_lp_tag ); ?> class="<?php echo esc_attr( implode( ' ', $bpsc_lp_classes ) ); ?>" style="<?php echo esc_attr( $bpsc_lp_style ); ?>"<?php echo '' !== $bpsc_lp_aria ? ' aria-label="' . esc_attr( $bpsc_lp_aria ) . '"' : ''; ?>>
		<div class="bpsc-lp-inner">
			<?php if ( $bpsc_lp_has_head ) : ?>
				<div class="bpsc-lp-head">
					<?php if ( '' !== $bpsc_lp_eyebrow ) : ?>
						<p class="bpsc-lp-eyebrow"><?php echo esc_html( $bpsc_lp_eyebrow ); ?></p>
					<?php endif; ?>
					<?php if ( '' !== $bpsc_lp_heading ) : ?>
						<<?php echo esc_attr( $bpsc_lp_h ); ?> class="bpsc-lp-heading"><?php echo esc_html( $bpsc_lp_heading ); ?></<?php echo esc_attr( $bpsc_lp_h ); ?>>
					<?php endif; ?>
					<?php if ( '' !== trim( wp_strip_all_tags( $bpsc_lp_desc ) ) ) : ?>
						<p class="bpsc-lp-desc"><?php echo $bpsc_lp_desc; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- sanitised with wp_kses above. ?></p>
					<?php endif; ?>
				</div>
			<?php endif; ?>

			<?php if ( ! $bpsc_lp_posts ) : ?>
				<p class="bpsc-lp-empty"><?php echo esc_html( bpsc_lp_plain( bpsc_lp_get( $bpsc_lp_content, 'emptyText', __( 'No posts yet.', 'section-collection' ) ) ) ); ?></p>
			<?php else : ?>
				<div class="bpsc-lp-grid">
					<?php foreach ( $bpsc_lp_posts as $bpsc_lp_post ) : ?>
						<?php
						$bpsc_lp_link    = get_permalink( $bpsc_lp_post );
						$bpsc_lp_name    = get_the_title( $bpsc_lp_post );
						$bpsc_lp_thumb   = $bpsc_lp_on( 'isImage' ) ? (int) get_post_thumbnail_id( $bpsc_lp_post ) : 0;
						$bpsc_lp_img     = $bpsc_lp_thumb ? wp_get_attachment_image(
							$bpsc_lp_thumb,
							$bpsc_lp_size,
							false,
							[
								'class'   => 'bpsc-lp-img',
								'loading' => 'lazy',
								'alt'     => '',
							]
						) : '';
						$bpsc_lp_has_media = $bpsc_lp_on( 'isImage' ) && ( '' !== $bpsc_lp_img || 'placeholder' === $bpsc_lp_noimg );

						$bpsc_lp_cat = null;
						if ( $bpsc_lp_on( 'isCategory' ) ) {
							$bpsc_lp_terms = get_the_category( $bpsc_lp_post->ID );
							if ( $bpsc_lp_terms && ! is_wp_error( $bpsc_lp_terms ) ) {
								$bpsc_lp_cat = $bpsc_lp_terms[0];
							}
						}

						$bpsc_lp_meta = [];
						if ( $bpsc_lp_on( 'isAuthor' ) ) {
							$bpsc_lp_author = get_the_author_meta( 'display_name', $bpsc_lp_post->post_author );
							if ( '' !== $bpsc_lp_author ) {
								/* translators: %s: author display name. */
								$bpsc_lp_meta[] = '<span class="bpsc-lp-author">' . esc_html( sprintf( __( 'By %s', 'section-collection' ), $bpsc_lp_author ) ) . '</span>';
							}
						}
						if ( $bpsc_lp_on( 'isDate' ) ) {
							$bpsc_lp_meta[] = '<time class="bpsc-lp-date" datetime="' . esc_attr( get_the_date( DATE_W3C, $bpsc_lp_post ) ) . '">' . esc_html( get_the_date( $bpsc_lp_date_format, $bpsc_lp_post ) ) . '</time>';
						}
						if ( $bpsc_lp_on( 'isReadTime' ) ) {
							$bpsc_lp_min = bpsc_lp_read_minutes( $bpsc_lp_post );
							/* translators: %d: reading time in minutes. */
							$bpsc_lp_meta[] = '<span class="bpsc-lp-read">' . esc_html( sprintf( _n( '%d min read', '%d min read', $bpsc_lp_min, 'section-collection' ), $bpsc_lp_min ) ) . '</span>';
						}
						if ( $bpsc_lp_on( 'isComments' ) ) {
							$bpsc_lp_num = (int) get_comments_number( $bpsc_lp_post );
							/* translators: %d: number of comments. */
							$bpsc_lp_meta[] = '<span class="bpsc-lp-comments">' . esc_html( sprintf( _n( '%d comment', '%d comments', $bpsc_lp_num, 'section-collection' ), $bpsc_lp_num ) ) . '</span>';
						}
						$bpsc_lp_excerpt = $bpsc_lp_on( 'isExcerpt' ) ? bpsc_lp_excerpt( $bpsc_lp_post, $bpsc_lp_words ) : '';
						?>
						<article class="bpsc-lp-card<?php echo $bpsc_lp_has_media ? '' : ' bpsc-lp-no-media'; ?>">
							<?php if ( $bpsc_lp_has_media ) : ?>
								<a class="bpsc-lp-media" href="<?php echo esc_url( $bpsc_lp_link ); ?>" tabindex="-1" aria-hidden="true">
									<?php if ( '' !== $bpsc_lp_img ) : ?>
										<?php echo $bpsc_lp_img; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- core wp_get_attachment_image() output. ?>
									<?php else : ?>
										<span class="bpsc-lp-ph"><?php echo esc_html( function_exists( 'mb_substr' ) ? mb_substr( trim( wp_strip_all_tags( $bpsc_lp_name ) ), 0, 1 ) : substr( trim( wp_strip_all_tags( $bpsc_lp_name ) ), 0, 1 ) ); ?></span>
									<?php endif; ?>
								</a>
							<?php endif; ?>
							<div class="bpsc-lp-body">
								<?php if ( $bpsc_lp_cat ) : ?>
									<div class="bpsc-lp-cats"><a class="bpsc-lp-cat" href="<?php echo esc_url( get_category_link( $bpsc_lp_cat ) ); ?>"><?php echo esc_html( $bpsc_lp_cat->name ); ?></a></div>
								<?php endif; ?>
								<?php if ( $bpsc_lp_on( 'isTitle' ) ) : ?>
									<<?php echo esc_attr( $bpsc_lp_t ); ?> class="bpsc-lp-title"><a href="<?php echo esc_url( $bpsc_lp_link ); ?>"><?php echo esc_html( wp_strip_all_tags( $bpsc_lp_name ) ); ?></a></<?php echo esc_attr( $bpsc_lp_t ); ?>>
								<?php endif; ?>
								<?php if ( '' !== $bpsc_lp_excerpt ) : ?>
									<p class="bpsc-lp-excerpt"><?php echo esc_html( $bpsc_lp_excerpt ); ?></p>
								<?php endif; ?>
								<?php if ( $bpsc_lp_meta ) : ?>
									<div class="bpsc-lp-meta">
										<?php
										$bpsc_lp_last = count( $bpsc_lp_meta ) - 1;
										foreach ( $bpsc_lp_meta as $bpsc_lp_i => $bpsc_lp_item ) {
											echo $bpsc_lp_item; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- each item is escaped where it is built above.
											if ( $bpsc_lp_i < $bpsc_lp_last ) {
												echo '<span class="bpsc-lp-sep" aria-hidden="true">·</span>';
											}
										}
										?>
									</div>
								<?php endif; ?>
								<?php if ( $bpsc_lp_on( 'isReadMore' ) ) : ?>
									<a class="bpsc-lp-more" href="<?php echo esc_url( $bpsc_lp_link ); ?>"><?php echo esc_html( $bpsc_lp_more_text ); ?><span class="screen-reader-text"><?php echo esc_html( ' ' . sprintf( /* translators: %s: post title. */ __( 'about %s', 'section-collection' ), wp_strip_all_tags( $bpsc_lp_name ) ) ); ?></span></a>
								<?php endif; ?>
							</div>
						</article>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>

			<?php if ( $bpsc_lp_show_btn ) : ?>
				<div class="bpsc-lp-foot">
					<a class="bpsc-lp-btn" href="<?php echo esc_url( $bpsc_lp_btn_url ); ?>"<?php echo $bpsc_lp_btn_new ? ' target="_blank" rel="noopener noreferrer"' : ''; ?>><?php echo esc_html( $bpsc_lp_btn_text ); ?></a>
				</div>
			<?php endif; ?>
		</div>
	</<?php echo esc_attr( $bpsc_lp_tag ); ?>>
</div>
<?php wp_reset_postdata(); ?>
