<?php
/**
 * Gallery Section - server-side render.
 *
 * Images are printed by PHP so Media Library pictures get WordPress' own
 * srcset / sizes / lazy-loading and width + height (no layout shift). Visual
 * values are serialised as --bpsc-gl-* custom properties on the inner wrapper
 * only (never on the block root); every rule lives in style.scss. The lightbox,
 * filter tabs and "Load more" are progressive enhancements in view.js.
 *
 * The markup here and in Components/Common/Gallery.js must stay identical.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'bpsc_gl_color' ) ) {
	/** Accept hex / rgb(a) / hsl(a) / named colours / theme palette variables only. */
	function bpsc_gl_color( $value, $fallback = '' ) {
		$value = is_scalar( $value ) ? trim( (string) $value ) : '';
		if ( preg_match( '/^(#[0-9a-f]{3,8}|rgba?\(\s*[0-9.,%\s\/]+\)|hsla?\(\s*[0-9.,%\s\/a-z]+\)|var\(\s*--[a-z0-9_-]+\s*\)|[a-z]{3,20})$/i', $value ) ) {
			return $value;
		}
		return $fallback;
	}

	/** Length: number (px) or number + px/rem/em/%/vw/vh. */
	function bpsc_gl_len( $value, $fallback = '' ) {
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
	function bpsc_gl_box( $box ) {
		$box = is_array( $box ) ? $box : [];
		$out = [];
		foreach ( [ 'top', 'right', 'bottom', 'left' ] as $side ) {
			$out[] = bpsc_gl_len( isset( $box[ $side ] ) ? $box[ $side ] : '', '0px' );
		}
		return implode( ' ', $out );
	}

	function bpsc_gl_get( $arr, $key, $default = '' ) {
		return is_array( $arr ) && isset( $arr[ $key ] ) ? $arr[ $key ] : $default;
	}

	function bpsc_gl_int( $value, $min, $max, $fallback ) {
		return is_numeric( $value ) ? max( $min, min( $max, (int) $value ) ) : $fallback;
	}

	/** Plain text from a stored string (rich-text entities decoded, tags removed). */
	function bpsc_gl_plain( $value ) {
		$value = is_scalar( $value ) ? (string) $value : '';
		return trim( html_entity_decode( wp_strip_all_tags( $value ), ENT_QUOTES, 'UTF-8' ) );
	}

	/** Shadow key -> CSS (twin of SHADOWS in utils/options.js). */
	function bpsc_gl_shadow( $key ) {
		$map = [
			'none' => 'none',
			'sm'   => '0 1px 3px rgba(16, 24, 40, 0.08), 0 1px 2px rgba(16, 24, 40, 0.05)',
			'md'   => '0 10px 26px rgba(16, 24, 40, 0.14)',
			'lg'   => '0 18px 40px rgba(16, 24, 40, 0.28)',
		];
		return isset( $map[ $key ] ) ? $map[ $key ] : 'none';
	}

	/** Width / height ratio, 0.25–4 (fallback 4:3). Twin of itemRatio() in utils/items.js. */
	function bpsc_gl_ratio( $w, $h ) {
		$w = (float) $w;
		$h = (float) $h;
		if ( $w > 0 && $h > 0 ) {
			return max( 0.25, min( 4, $w / $h ) );
		}
		return 4 / 3;
	}

	/** Typography -> responsive custom properties (font family is inherited from the theme). */
	function bpsc_gl_typo_vars( $prefix, $typo ) {
		$typo = is_array( $typo ) ? $typo : [];
		$vars = [];
		$size = isset( $typo['fontSize'] ) ? $typo['fontSize'] : [];
		if ( ! is_array( $size ) ) {
			$size = [ 'desktop' => $size ];
		}
		$d = bpsc_gl_len( bpsc_gl_get( $size, 'desktop' ) );
		$t = bpsc_gl_len( bpsc_gl_get( $size, 'tablet' ), $d );
		$m = bpsc_gl_len( bpsc_gl_get( $size, 'mobile' ), $t );
		if ( $d ) {
			$vars[ "--bpsc-gl-{$prefix}-fs" ]   = $d;
			$vars[ "--bpsc-gl-{$prefix}-fs-t" ] = $t;
			$vars[ "--bpsc-gl-{$prefix}-fs-m" ] = $m;
		}
		$fw = isset( $typo['fontWeight'] ) ? (int) $typo['fontWeight'] : 0;
		if ( $fw >= 100 && $fw <= 900 ) {
			$vars[ "--bpsc-gl-{$prefix}-fw" ] = (string) $fw;
		}
		$lh = isset( $typo['lineHeight'] ) ? trim( (string) $typo['lineHeight'] ) : '';
		if ( preg_match( '/^\d+(\.\d+)?(px|em|rem|%)?$/', $lh ) ) {
			$vars[ "--bpsc-gl-{$prefix}-lh" ] = $lh;
		}
		$ls = isset( $typo['letterSpace'] ) ? trim( (string) $typo['letterSpace'] ) : '';
		if ( preg_match( '/^-?\d+(\.\d+)?(px|em|rem)?$/', $ls ) ) {
			$vars[ "--bpsc-gl-{$prefix}-ls" ] = $ls;
		}
		$enums = [
			'fontStyle'      => [ 'st', [ 'normal', 'italic', 'oblique' ] ],
			'textTransform'  => [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ],
			'textDecoration' => [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ],
		];
		foreach ( $enums as $key => $def ) {
			if ( isset( $typo[ $key ] ) && in_array( $typo[ $key ], $def[1], true ) ) {
				$vars[ "--bpsc-gl-{$prefix}-{$def[0]}" ] = $typo[ $key ];
			}
		}
		return $vars;
	}

	/** Responsive box -> three custom properties (desktop, -t, -m). */
	function bpsc_gl_box_vars( $name, $responsive ) {
		$d = bpsc_gl_get( $responsive, 'desktop', [] );
		$t = bpsc_gl_get( $responsive, 'tablet', $d );
		$m = bpsc_gl_get( $responsive, 'mobile', $t );
		return [
			$name       => bpsc_gl_box( $d ),
			"{$name}-t" => bpsc_gl_box( $t ),
			"{$name}-m" => bpsc_gl_box( $m ),
		];
	}

	/** Responsive length -> three custom properties (-d, -t, -m). */
	function bpsc_gl_dim_vars( $name, $responsive, $fallback ) {
		$d = bpsc_gl_len( bpsc_gl_get( $responsive, 'desktop' ), $fallback );
		$t = bpsc_gl_len( bpsc_gl_get( $responsive, 'tablet' ), $d );
		$m = bpsc_gl_len( bpsc_gl_get( $responsive, 'mobile' ), $t );
		return [
			"{$name}-d" => $d,
			"{$name}-t" => $t,
			"{$name}-m" => $m,
		];
	}

	/** Optional rich-text description: limited inline HTML only. */
	function bpsc_gl_desc_html( $value ) {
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
	 * Featured layout: columns + aspect ratio for the LAST visible image, so it
	 * stretches over the empty cells the big 2×2 image leaves. Twin of
	 * fillVars() in utils/fill.js.
	 */
	function bpsc_gl_fill_vars( $n, $cols, $ratio ) {
		$parts = array_map( 'floatval', explode( '/', $ratio ) );
		$a     = isset( $parts[0] ) && $parts[0] > 0 ? $parts[0] : 4;
		$b     = isset( $parts[1] ) && $parts[1] > 0 ? $parts[1] : 3;
		$vars  = [];
		foreach ( [ 'd' => false, 't' => false, 'm' => true ] as $key => $mobile ) {
			$c    = (int) $cols[ $key ];
			$span = 1;
			$rows = 1;
			$solo = false;
			if ( 2 === $n && ! $mobile && $c > 2 ) {
				// Only one image next to the big one: it takes the whole space beside it.
				$span = $c - 2;
				$rows = 2;
			} elseif ( $n >= 2 && $c >= 2 ) {
				$rest = $n - 1;
				$ok   = true;
				if ( ! $mobile ) {
					$beside = 2 * ( $c - 2 );
					$ok     = $rest > $beside;
					$rest  -= $beside;
				}
				$rem = $ok ? $rest % $c : 0;
				if ( $rem ) {
					$span = $c - $rem + 1;
					$solo = $span === $c;
				}
			}
			$vars[ "--bpsc-gl-fs-{$key}" ]  = (string) $span;
			$vars[ "--bpsc-gl-fr-{$key}" ]  = (string) $rows;
			$vars[ "--bpsc-gl-far-{$key}" ] = 1 === $span && 1 === $rows ? "{$a}/{$b}" : ( $rows > 1 ? ( $span * $a ) . '/' . ( $rows * $b ) : ( $solo ? ( $span * $a ) . "/{$b}" : 'auto' ) );
		}
		return $vars;
	}

	/**
	 * Section background from the bpl-tools Background control. PHP twin of
	 * bpl-tools getBackgroundCSS() (+ the cover / centre defaults of
	 * utils/background.js), with every value validated.
	 */
	function bpsc_gl_background_css( $bg ) {
		$bg   = is_array( $bg ) ? $bg : [];
		$type = bpsc_gl_get( $bg, 'type', 'solid' );

		if ( 'gradient' === $type ) {
			$gradient = trim( (string) bpsc_gl_get( $bg, 'gradient', '' ) );
			if ( preg_match( '/^(repeating-)?(linear|radial|conic)-gradient\([a-z0-9#%.,()\s-]+\)$/i', $gradient ) ) {
				return 'background:' . $gradient . ';';
			}
			return '';
		}

		if ( 'image' === $type ) {
			$image = bpsc_gl_get( $bg, 'image', [] );
			$url   = esc_url_raw( (string) bpsc_gl_get( $image, 'url', '' ), [ 'http', 'https' ] );
			if ( '' === $url ) {
				return '';
			}
			$pick = static function ( $value, $allowed, $fallback ) {
				return in_array( $value, $allowed, true ) ? $value : $fallback;
			};
			// AlignmentMatrixControl values: "top left" … "bottom right".
			$position = (string) bpsc_gl_get( $bg, 'position', 'center center' );
			$position = preg_match( '/^(top|center|bottom) (left|center|right)$/', $position ) ? $position : 'center center';
			$css      = "background:url('" . str_replace( [ "'", '"', '(', ')' ], '', $url ) . "');";
			$overlay   = bpsc_gl_color( bpsc_gl_get( $bg, 'overlayColor' ) );
			if ( '' !== $overlay ) {
				$css .= 'background-color:' . $overlay . ';';
			}
			$css .= 'background-position:' . $position . ';';
			$css .= 'background-size:' . $pick( bpsc_gl_get( $bg, 'size', '' ), [ 'cover', 'contain', 'auto' ], 'cover' ) . ';';
			$css .= 'background-repeat:' . $pick( bpsc_gl_get( $bg, 'repeat', '' ), [ 'no-repeat', 'repeat', 'repeat-x', 'repeat-y' ], 'no-repeat' ) . ';';
			$attach = $pick( bpsc_gl_get( $bg, 'attachment', '' ), [ 'initial', 'scroll', 'fixed', 'local' ], '' );
			if ( '' !== $attach ) {
				$css .= 'background-attachment:' . $attach . ';';
			}
			return $css . 'background-blend-mode:overlay;';
		}

		$color = bpsc_gl_color( bpsc_gl_get( $bg, 'color' ) );
		return '' !== $color ? 'background:' . $color . ';' : '';
	}

	/** "Nature, Travel" -> [ slug => label ] (unique, in order). */
	function bpsc_gl_cats( $value ) {
		$out = [];
		foreach ( explode( ',', bpsc_gl_plain( $value ) ) as $label ) {
			$label = trim( $label );
			$slug  = sanitize_title( $label );
			if ( '' !== $slug && ! isset( $out[ $slug ] ) ) {
				$out[ $slug ] = $label;
			}
		}
		return $out;
	}

	/**
	 * One gallery item -> everything the markup needs, or null when it has no
	 * usable image. Media Library images are rebuilt from the attachment (so a
	 * moved / regenerated image keeps working); images by URL use the size
	 * measured in the editor.
	 */
	function bpsc_gl_prepare_item( $item, $size ) {
		$item    = is_array( $item ) ? $item : [];
		$id      = (int) bpsc_gl_get( $item, 'id', 0 );
		$alt     = bpsc_gl_plain( bpsc_gl_get( $item, 'alt' ) );
		$caption = bpsc_gl_plain( bpsc_gl_get( $item, 'caption' ) );

		if ( $id > 0 && wp_attachment_is_image( $id ) ) {
			$full = wp_get_attachment_image_src( $id, 'full' );
			if ( $full ) {
				$attrs = [
					'class'    => 'bpsc-gl-img',
					'decoding' => 'async',
				];
				// Alt text: the gallery's own, else the Media Library's, else the caption.
				if ( '' === $alt ) {
					$alt = bpsc_gl_plain( get_post_meta( $id, '_wp_attachment_image_alt', true ) );
				}
				if ( '' === $alt ) {
					$alt = $caption;
				}
				$attrs['alt'] = $alt;
				return [
					'img'     => wp_get_attachment_image( $id, $size, false, $attrs ),
					'full'    => $full[0],
					'srcset'  => (string) wp_get_attachment_image_srcset( $id, 'full' ),
					'ratio'   => bpsc_gl_ratio( $full[1], $full[2] ),
					'alt'     => $alt,
					'caption' => $caption,
				];
			}
		}

		// Image by URL (the default photos or a pasted link); escaped again on output.
		$url = esc_url_raw( trim( (string) bpsc_gl_get( $item, 'url', '' ) ), [ 'http', 'https' ] );
		if ( '' === $url ) {
			return null;
		}
		if ( '' === $alt ) {
			$alt = $caption;
		}
		$w = bpsc_gl_int( bpsc_gl_get( $item, 'width', 0 ), 0, 20000, 0 );
		$h = bpsc_gl_int( bpsc_gl_get( $item, 'height', 0 ), 0, 20000, 0 );
		// No loading attribute: WordPress' content filter (wp_filter_content_tags) gives the
		// first big images of the page fetchpriority / eager loading (good LCP) and the rest
		// loading="lazy", the same way it treats its own images.
		$img = sprintf(
			'<img class="bpsc-gl-img" src="%1$s" alt="%2$s"%3$s decoding="async" />',
			esc_url( $url ),
			esc_attr( $alt ),
			$w && $h ? sprintf( ' width="%d" height="%d"', $w, $h ) : ''
		);
		return [
			'img'     => $img,
			'full'    => $url,
			'srcset'  => '',
			'ratio'   => bpsc_gl_ratio( $w, $h ),
			'alt'     => $alt,
			'caption' => $caption,
		];
	}
}

$bpsc_gl_a       = is_array( $attributes ) ? $attributes : [];
$bpsc_gl_themes  = [ 'style-1', 'style-2', 'style-3', 'style-4', 'style-5' ];
$bpsc_gl_theme   = bpsc_gl_get( bpsc_gl_get( $bpsc_gl_a, 'themeStyle', [] ), 'theme', 'style-1' );
$bpsc_gl_theme   = in_array( $bpsc_gl_theme, $bpsc_gl_themes, true ) ? $bpsc_gl_theme : 'style-1';
$bpsc_gl_layout  = bpsc_gl_get( $bpsc_gl_a, 'layout', [] );
$bpsc_gl_els     = bpsc_gl_get( $bpsc_gl_a, 'elements', [] );
$bpsc_gl_content = bpsc_gl_get( $bpsc_gl_a, 'content', [] );
$bpsc_gl_bg      = bpsc_gl_get( $bpsc_gl_a, 'background', [] );
$bpsc_gl_item    = bpsc_gl_get( $bpsc_gl_a, 'item', [] );
$bpsc_gl_lb      = bpsc_gl_get( $bpsc_gl_a, 'lightbox', [] );
$bpsc_gl_on      = static function ( $key ) use ( $bpsc_gl_els ) {
	return ! empty( $bpsc_gl_els[ $key ] );
};

// Whitelists.
$bpsc_gl_tag = bpsc_gl_get( $bpsc_gl_a, 'sectionTag', 'section' );
$bpsc_gl_tag = in_array( $bpsc_gl_tag, [ 'section', 'div' ], true ) ? $bpsc_gl_tag : 'section';
$bpsc_gl_h   = bpsc_gl_get( $bpsc_gl_content, 'headingTag', 'h2' );
$bpsc_gl_h   = in_array( $bpsc_gl_h, [ 'h1', 'h2', 'h3' ], true ) ? $bpsc_gl_h : 'h2';
$bpsc_gl_type = bpsc_gl_get( $bpsc_gl_layout, 'type', 'grid' );
$bpsc_gl_type = in_array( $bpsc_gl_type, [ 'grid', 'masonry', 'justified', 'featured' ], true ) ? $bpsc_gl_type : 'grid';
$bpsc_gl_ratio = bpsc_gl_get( $bpsc_gl_layout, 'ratio', '4/3' );
$bpsc_gl_ratio = in_array( $bpsc_gl_ratio, [ '1/1', '4/3', '3/2', '16/9', '3/4' ], true ) ? $bpsc_gl_ratio : '4/3';
$bpsc_gl_size  = bpsc_gl_get( $bpsc_gl_layout, 'imageSize', 'large' );
$bpsc_gl_size  = in_array( $bpsc_gl_size, [ 'medium', 'medium_large', 'large', 'full' ], true ) ? $bpsc_gl_size : 'large';
$bpsc_gl_align = 'left' === bpsc_gl_get( $bpsc_gl_layout, 'headAlign', 'center' ) ? 'left' : 'center';
$bpsc_gl_click = bpsc_gl_get( $bpsc_gl_content, 'clickAction', 'lightbox' );
$bpsc_gl_click = in_array( $bpsc_gl_click, [ 'lightbox', 'link', 'none' ], true ) ? $bpsc_gl_click : 'lightbox';
$bpsc_gl_capmode = bpsc_gl_get( $bpsc_gl_item, 'captionMode', 'hover' );
$bpsc_gl_capmode = in_array( $bpsc_gl_capmode, [ 'hover', 'overlay', 'below' ], true ) ? $bpsc_gl_capmode : 'hover';
$bpsc_gl_fx    = bpsc_gl_get( $bpsc_gl_item, 'hoverEffect', 'zoom' );
$bpsc_gl_fx    = in_array( $bpsc_gl_fx, [ 'zoom', 'lift', 'gray', 'none' ], true ) ? $bpsc_gl_fx : 'zoom';
$bpsc_gl_per   = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_content, 'perPage', 6 ), 1, 60, 6 );
$bpsc_gl_new   = ! empty( $bpsc_gl_content['linkNewTab'] );
$bpsc_gl_frame = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_item, 'frame', 0 ), 0, 40, 0 );

// Items with a usable image only.
$bpsc_gl_items = [];
foreach ( (array) bpsc_gl_get( $bpsc_gl_a, 'items', [] ) as $bpsc_gl_raw ) {
	$bpsc_gl_prep = bpsc_gl_prepare_item( $bpsc_gl_raw, $bpsc_gl_size );
	if ( $bpsc_gl_prep ) {
		$bpsc_gl_prep['cats'] = bpsc_gl_cats( bpsc_gl_get( $bpsc_gl_raw, 'category', '' ) );
		$bpsc_gl_link         = trim( (string) bpsc_gl_get( $bpsc_gl_raw, 'link', '' ) );
		$bpsc_gl_prep['link'] = '' !== $bpsc_gl_link ? esc_url( $bpsc_gl_link, [ 'http', 'https', 'mailto', 'tel' ] ) : '';
		$bpsc_gl_items[]      = $bpsc_gl_prep;
	}
}
$bpsc_gl_count = count( $bpsc_gl_items );

// Filter tabs: every category, in the order it first appears.
$bpsc_gl_all_cats = [];
foreach ( $bpsc_gl_items as $bpsc_gl_it ) {
	$bpsc_gl_all_cats += $bpsc_gl_it['cats'];
}
$bpsc_gl_show_filter = $bpsc_gl_on( 'isFilter' ) && count( $bpsc_gl_all_cats ) > 0;
$bpsc_gl_paged       = $bpsc_gl_on( 'isLoadMore' ) && $bpsc_gl_count > $bpsc_gl_per;

// Custom properties.
$bpsc_gl_vars = [];
$bpsc_gl_cols = bpsc_gl_get( $bpsc_gl_layout, 'columns', [] );
$bpsc_gl_min  = 'featured' === $bpsc_gl_type ? 2 : 1;
$bpsc_gl_cd   = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_cols, 'desktop', 4 ), $bpsc_gl_min, 6, 4 );
$bpsc_gl_ct   = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_cols, 'tablet', min( $bpsc_gl_cd, 3 ) ), $bpsc_gl_min, 6, min( $bpsc_gl_cd, 3 ) );
$bpsc_gl_cm   = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_cols, 'mobile', 2 ), 1, 4, 2 );
$bpsc_gl_vars['--bpsc-gl-cols-d'] = (string) $bpsc_gl_cd;
$bpsc_gl_vars['--bpsc-gl-cols-t'] = (string) $bpsc_gl_ct;
$bpsc_gl_vars['--bpsc-gl-cols-m'] = (string) $bpsc_gl_cm;
foreach ( bpsc_gl_dim_vars( 'gap', bpsc_gl_get( $bpsc_gl_layout, 'gap', [] ), '16px' ) as $bpsc_gl_k => $bpsc_gl_v ) {
	$bpsc_gl_vars[ "--bpsc-gl-{$bpsc_gl_k}" ] = $bpsc_gl_v;
}
foreach ( bpsc_gl_dim_vars( 'maxw', bpsc_gl_get( $bpsc_gl_layout, 'contentMaxWidth', [] ), '1200px' ) as $bpsc_gl_k => $bpsc_gl_v ) {
	$bpsc_gl_vars[ "--bpsc-gl-{$bpsc_gl_k}" ] = $bpsc_gl_v;
}
$bpsc_gl_rh  = bpsc_gl_get( $bpsc_gl_layout, 'rowHeight', [] );
$bpsc_gl_rhd = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_rh, 'desktop', 260 ), 80, 600, 260 );
$bpsc_gl_rht = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_rh, 'tablet', $bpsc_gl_rhd ), 60, 600, $bpsc_gl_rhd );
$bpsc_gl_rhm = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_rh, 'mobile', $bpsc_gl_rht ), 60, 600, $bpsc_gl_rht );
$bpsc_gl_vars['--bpsc-gl-rh-d'] = $bpsc_gl_rhd . 'px';
$bpsc_gl_vars['--bpsc-gl-rh-t'] = $bpsc_gl_rht . 'px';
$bpsc_gl_vars['--bpsc-gl-rh-m'] = $bpsc_gl_rhm . 'px';
foreach ( [ 'pad' => 'sectionPadding', 'margin' => 'sectionMargin' ] as $bpsc_gl_k => $bpsc_gl_attr ) {
	foreach ( bpsc_gl_box_vars( "--bpsc-gl-{$bpsc_gl_k}", bpsc_gl_get( $bpsc_gl_a, $bpsc_gl_attr, [] ) ) as $bpsc_gl_name => $bpsc_gl_v ) {
		$bpsc_gl_vars[ $bpsc_gl_name ] = $bpsc_gl_v;
	}
}
$bpsc_gl_vars['--bpsc-gl-ratio']  = $bpsc_gl_ratio;
$bpsc_gl_vars['--bpsc-gl-accent'] = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_a, 'accent' ), '#1F4E8C' );

// Section background (bpl-tools Background control) is printed as a scoped rule, see the markup.
$bpsc_gl_wrap_id = wp_unique_id( 'bpsc-gl-' );
$bpsc_gl_bg_css  = bpsc_gl_background_css( $bpsc_gl_bg );

$bpsc_gl_eb = bpsc_gl_get( $bpsc_gl_a, 'eyebrowStyle', [] );
$bpsc_gl_he = bpsc_gl_get( $bpsc_gl_a, 'headingStyle', [] );
$bpsc_gl_de = bpsc_gl_get( $bpsc_gl_a, 'descStyle', [] );
$bpsc_gl_cs = bpsc_gl_get( $bpsc_gl_a, 'captionStyle', [] );
$bpsc_gl_fs = bpsc_gl_get( $bpsc_gl_a, 'filterStyle', [] );
$bpsc_gl_bt = bpsc_gl_get( $bpsc_gl_a, 'buttonStyle', [] );

$bpsc_gl_vars['--bpsc-gl-eb-color'] = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_eb, 'color' ), '#1F4E8C' );
$bpsc_gl_vars['--bpsc-gl-he-color'] = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_he, 'color' ), '#14233A' );
$bpsc_gl_vars['--bpsc-gl-de-color'] = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_de, 'color' ), '#4B5A6B' );

$bpsc_gl_border = bpsc_gl_get( $bpsc_gl_item, 'border', [] );
$bpsc_gl_bstyle = bpsc_gl_get( $bpsc_gl_border, 'style', 'solid' );
$bpsc_gl_vars['--bpsc-gl-radius']   = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_item, 'radius', 12 ), 0, 60, 12 ) . 'px';
$bpsc_gl_vars['--bpsc-gl-overlay']  = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_item, 'overlay' ), 'rgba(15, 23, 42, 0.6)' );
$bpsc_gl_vars['--bpsc-gl-shadow']   = bpsc_gl_shadow( bpsc_gl_get( $bpsc_gl_item, 'shadow', 'none' ) );
$bpsc_gl_vars['--bpsc-gl-bw']       = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_border, 'width', 0 ), 0, 12, 0 ) . 'px';
$bpsc_gl_vars['--bpsc-gl-bs']       = in_array( $bpsc_gl_bstyle, [ 'solid', 'dashed', 'dotted' ], true ) ? $bpsc_gl_bstyle : 'solid';
$bpsc_gl_vars['--bpsc-gl-bc']       = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_border, 'color' ), 'transparent' );
$bpsc_gl_vars['--bpsc-gl-frame']    = $bpsc_gl_frame . 'px';
$bpsc_gl_vars['--bpsc-gl-frame-bg'] = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_item, 'frameBg' ), '#FFFFFF' );

$bpsc_gl_vars['--bpsc-gl-cap-color'] = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_cs, 'color' ), '#FFFFFF' );
$bpsc_gl_vars['--bpsc-gl-cap-below'] = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_cs, 'belowColor' ), '#14233A' );

$bpsc_gl_vars['--bpsc-gl-fi-color']  = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_fs, 'color' ), '#4B5A6B' );
$bpsc_gl_vars['--bpsc-gl-fi-bg']     = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_fs, 'bg' ), 'transparent' );
$bpsc_gl_vars['--bpsc-gl-fi-acolor'] = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_fs, 'activeColor' ), '#FFFFFF' );
$bpsc_gl_vars['--bpsc-gl-fi-abg']    = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_fs, 'activeBg' ), '#1F4E8C' );
$bpsc_gl_vars['--bpsc-gl-fi-radius'] = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_fs, 'radius', 999 ), 0, 999, 999 ) . 'px';

$bpsc_gl_vars['--bpsc-gl-bt-bg']     = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_bt, 'bg' ), '#1F4E8C' );
$bpsc_gl_vars['--bpsc-gl-bt-color']  = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_bt, 'color' ), '#FFFFFF' );
$bpsc_gl_vars['--bpsc-gl-bt-hbg']    = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_bt, 'hoverBg' ), '#173B6B' );
$bpsc_gl_vars['--bpsc-gl-bt-hcolor'] = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_bt, 'hoverColor' ), '#FFFFFF' );
$bpsc_gl_vars['--bpsc-gl-bt-radius'] = bpsc_gl_int( bpsc_gl_get( $bpsc_gl_bt, 'radius', 10 ), 0, 60, 10 ) . 'px';
foreach ( bpsc_gl_box_vars( '--bpsc-gl-bt-pad', bpsc_gl_get( $bpsc_gl_bt, 'padding', [] ) ) as $bpsc_gl_name => $bpsc_gl_v ) {
	$bpsc_gl_vars[ $bpsc_gl_name ] = $bpsc_gl_v;
}

$bpsc_gl_vars['--bpsc-gl-lb-bg'] = bpsc_gl_color( bpsc_gl_get( $bpsc_gl_lb, 'bg' ), 'rgba(12, 14, 18, 0.94)' );

$bpsc_gl_vars = array_merge(
	$bpsc_gl_vars,
	bpsc_gl_typo_vars( 'eb', bpsc_gl_get( $bpsc_gl_eb, 'typo', [] ) ),
	bpsc_gl_typo_vars( 'he', bpsc_gl_get( $bpsc_gl_he, 'typo', [] ) ),
	bpsc_gl_typo_vars( 'de', bpsc_gl_get( $bpsc_gl_de, 'typo', [] ) ),
	bpsc_gl_typo_vars( 'cap', bpsc_gl_get( $bpsc_gl_cs, 'typo', [] ) ),
	bpsc_gl_typo_vars( 'fi', bpsc_gl_get( $bpsc_gl_fs, 'typo', [] ) ),
	bpsc_gl_typo_vars( 'bt', bpsc_gl_get( $bpsc_gl_bt, 'typo', [] ) )
);

$bpsc_gl_style = '';
foreach ( $bpsc_gl_vars as $bpsc_gl_name => $bpsc_gl_val ) {
	if ( '' !== $bpsc_gl_val && null !== $bpsc_gl_val ) {
		$bpsc_gl_style .= $bpsc_gl_name . ':' . $bpsc_gl_val . ';';
	}
}

// Wrapper classes.
$bpsc_gl_classes = [
	'bpsc-gl-wrap',
	'bpsc-gl-' . $bpsc_gl_theme,
	'bpsc-gl-layout-' . $bpsc_gl_type,
	'bpsc-gl-head-' . $bpsc_gl_align,
	'bpsc-gl-cap-' . $bpsc_gl_capmode,
	'bpsc-gl-fx-' . $bpsc_gl_fx,
];
if ( $bpsc_gl_frame > 0 ) {
	$bpsc_gl_classes[] = 'bpsc-gl-framed';
}
if ( 'none' !== $bpsc_gl_click ) {
	$bpsc_gl_classes[] = 'bpsc-gl-clickable';
}

// Options for view.js (lightbox, filter, load more) and its translated labels.
$bpsc_gl_opts = [
	'lb'     => 'lightbox' === $bpsc_gl_click,
	'cap'    => false !== bpsc_gl_get( $bpsc_gl_lb, 'isCaption', true ),
	'count'  => false !== bpsc_gl_get( $bpsc_gl_lb, 'isCounter', true ),
	'per'    => $bpsc_gl_on( 'isLoadMore' ) ? $bpsc_gl_per : 0,
	'labels' => [
		'viewer' => __( 'Image viewer', 'section-collection' ),
		'close'  => __( 'Close', 'section-collection' ),
		'prev'   => __( 'Previous image', 'section-collection' ),
		'next'   => __( 'Next image', 'section-collection' ),
		/* translators: 1: current image number, 2: number of images. */
		'of'     => __( '%1$s of %2$s', 'section-collection' ),
	],
];

// aria-label is only valid on landmark elements, not on a plain div.
$bpsc_gl_aria = isset( $bpsc_gl_a['ariaLabel'] ) && 'div' !== $bpsc_gl_tag ? bpsc_gl_plain( $bpsc_gl_a['ariaLabel'] ) : '';

// Header text.
$bpsc_gl_eyebrow  = $bpsc_gl_on( 'isEyebrow' ) ? bpsc_gl_plain( bpsc_gl_get( $bpsc_gl_content, 'eyebrow' ) ) : '';
$bpsc_gl_heading  = $bpsc_gl_on( 'isHeading' ) ? bpsc_gl_plain( bpsc_gl_get( $bpsc_gl_content, 'heading' ) ) : '';
$bpsc_gl_desc     = $bpsc_gl_on( 'isDesc' ) ? bpsc_gl_desc_html( bpsc_gl_get( $bpsc_gl_content, 'desc' ) ) : '';
$bpsc_gl_has_head = '' !== $bpsc_gl_eyebrow || '' !== $bpsc_gl_heading || '' !== trim( wp_strip_all_tags( $bpsc_gl_desc ) );

$bpsc_gl_all_label = bpsc_gl_plain( bpsc_gl_get( $bpsc_gl_content, 'allLabel' ) );
if ( '' === $bpsc_gl_all_label ) {
	$bpsc_gl_all_label = __( 'All', 'section-collection' );
}
$bpsc_gl_more_text = bpsc_gl_plain( bpsc_gl_get( $bpsc_gl_content, 'loadMoreText' ) );
if ( '' === $bpsc_gl_more_text ) {
	$bpsc_gl_more_text = __( 'Load more', 'section-collection' );
}
$bpsc_gl_grid_id = wp_unique_id( 'bpsc-gl-grid-' );

// Featured layout: the last visible image fills the row.
$bpsc_gl_shown     = $bpsc_gl_paged ? $bpsc_gl_per : $bpsc_gl_count;
$bpsc_gl_fill_attr = '';
if ( 'featured' === $bpsc_gl_type && $bpsc_gl_shown > 1 ) {
	foreach ( bpsc_gl_fill_vars( $bpsc_gl_shown, [ 'd' => $bpsc_gl_cd, 't' => $bpsc_gl_ct, 'm' => $bpsc_gl_cm ], $bpsc_gl_ratio ) as $bpsc_gl_name => $bpsc_gl_v ) {
		$bpsc_gl_fill_attr .= $bpsc_gl_name . ':' . $bpsc_gl_v . ';';
	}
}
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>>
	<?php if ( '' !== $bpsc_gl_bg_css ) : ?>
		<style><?php echo '#' . esc_attr( $bpsc_gl_wrap_id ) . '{' . wp_strip_all_tags( $bpsc_gl_bg_css ) . '}'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- every value is validated in bpsc_gl_background_css(); tags stripped. ?></style>
	<?php endif; ?>
	<<?php echo esc_attr( $bpsc_gl_tag ); ?> id="<?php echo esc_attr( $bpsc_gl_wrap_id ); ?>" class="<?php echo esc_attr( implode( ' ', $bpsc_gl_classes ) ); ?>" style="<?php echo esc_attr( $bpsc_gl_style ); ?>" data-bpsc-gl="<?php echo esc_attr( wp_json_encode( $bpsc_gl_opts ) ); ?>"<?php echo '' !== $bpsc_gl_aria ? ' aria-label="' . esc_attr( $bpsc_gl_aria ) . '"' : ''; ?>>
		<div class="bpsc-gl-inner">
			<?php if ( $bpsc_gl_has_head ) : ?>
				<div class="bpsc-gl-head">
					<?php if ( '' !== $bpsc_gl_eyebrow ) : ?>
						<p class="bpsc-gl-eyebrow"><?php echo esc_html( $bpsc_gl_eyebrow ); ?></p>
					<?php endif; ?>
					<?php if ( '' !== $bpsc_gl_heading ) : ?>
						<<?php echo esc_attr( $bpsc_gl_h ); ?> class="bpsc-gl-heading"><?php echo esc_html( $bpsc_gl_heading ); ?></<?php echo esc_attr( $bpsc_gl_h ); ?>>
					<?php endif; ?>
					<?php if ( '' !== trim( wp_strip_all_tags( $bpsc_gl_desc ) ) ) : ?>
						<p class="bpsc-gl-desc"><?php echo $bpsc_gl_desc; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- sanitised with wp_kses above. ?></p>
					<?php endif; ?>
				</div>
			<?php endif; ?>

			<?php if ( $bpsc_gl_show_filter ) : ?>
				<div class="bpsc-gl-filters" role="group" aria-label="<?php esc_attr_e( 'Filter images', 'section-collection' ); ?>">
					<button type="button" class="bpsc-gl-filter is-active" data-filter="*" aria-pressed="true"><?php echo esc_html( $bpsc_gl_all_label ); ?></button>
					<?php foreach ( $bpsc_gl_all_cats as $bpsc_gl_slug => $bpsc_gl_label ) : ?>
						<button type="button" class="bpsc-gl-filter" data-filter="<?php echo esc_attr( $bpsc_gl_slug ); ?>" aria-pressed="false"><?php echo esc_html( $bpsc_gl_label ); ?></button>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>

			<?php if ( ! $bpsc_gl_count ) : ?>
				<p class="bpsc-gl-empty"><?php esc_html_e( 'No images yet.', 'section-collection' ); ?></p>
			<?php else : ?>
				<div class="bpsc-gl-grid" id="<?php echo esc_attr( $bpsc_gl_grid_id ); ?>">
					<?php foreach ( $bpsc_gl_items as $bpsc_gl_i => $bpsc_gl_it ) : ?>
						<?php
						$bpsc_gl_is_fill      = '' !== $bpsc_gl_fill_attr && $bpsc_gl_i === $bpsc_gl_shown - 1;
						$bpsc_gl_item_classes = 'bpsc-gl-item' . ( 0 === $bpsc_gl_i ? ' bpsc-gl-lead' : '' ) . ( $bpsc_gl_is_fill ? ' bpsc-gl-fill' : '' );
						$bpsc_gl_show_cap     = $bpsc_gl_on( 'isCaption' ) && '' !== $bpsc_gl_it['caption'];
						$bpsc_gl_media        = '<span class="bpsc-gl-media">' . $bpsc_gl_it['img'] . '</span>';
						?>
						<figure class="<?php echo esc_attr( $bpsc_gl_item_classes ); ?>" data-cats="<?php echo esc_attr( implode( ' ', array_keys( $bpsc_gl_it['cats'] ) ) ); ?>" style="--r:<?php echo esc_attr( round( $bpsc_gl_it['ratio'], 4 ) . ';' . ( $bpsc_gl_is_fill ? $bpsc_gl_fill_attr : '' ) ); ?>"<?php echo $bpsc_gl_paged && $bpsc_gl_i >= $bpsc_gl_per ? ' hidden' : ''; ?>>
							<?php if ( 'lightbox' === $bpsc_gl_click ) : ?>
								<a class="bpsc-gl-link" href="<?php echo esc_url( $bpsc_gl_it['full'] ); ?>" aria-haspopup="dialog"<?php echo '' !== $bpsc_gl_it['srcset'] ? ' data-srcset="' . esc_attr( $bpsc_gl_it['srcset'] ) . '"' : ''; ?> data-caption="<?php echo esc_attr( $bpsc_gl_it['caption'] ); ?>">
									<?php echo $bpsc_gl_media; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- core wp_get_attachment_image() output or an img built with escaped values. ?>
								</a>
							<?php elseif ( 'link' === $bpsc_gl_click && '' !== $bpsc_gl_it['link'] ) : ?>
								<a class="bpsc-gl-link" href="<?php echo esc_url( $bpsc_gl_it['link'] ); ?>"<?php echo $bpsc_gl_new ? ' target="_blank" rel="noopener noreferrer"' : ''; ?>>
									<?php echo $bpsc_gl_media; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- see above. ?>
								</a>
							<?php else : ?>
								<div class="bpsc-gl-link">
									<?php echo $bpsc_gl_media; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- see above. ?>
								</div>
							<?php endif; ?>
							<?php if ( $bpsc_gl_show_cap ) : ?>
								<figcaption class="bpsc-gl-cap"><span class="bpsc-gl-cap-text"><?php echo esc_html( $bpsc_gl_it['caption'] ); ?></span></figcaption>
							<?php endif; ?>
						</figure>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>

			<?php if ( $bpsc_gl_paged ) : ?>
				<div class="bpsc-gl-foot">
					<button type="button" class="bpsc-gl-more" aria-controls="<?php echo esc_attr( $bpsc_gl_grid_id ); ?>"><?php echo esc_html( $bpsc_gl_more_text ); ?></button>
				</div>
			<?php endif; ?>
		</div>
	</<?php echo esc_attr( $bpsc_gl_tag ); ?>>
</div>
