<?php
/**
 * Gallery Section - helpers for src/gallery-section/render.php.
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
function bpsc_gl_desc_tags() {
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

/** Optional rich-text description, filtered with bpsc_gl_desc_tags(). */
function bpsc_gl_desc_html( $value ) {
	return wp_kses( (string) $value, bpsc_gl_desc_tags(), [ 'http', 'https', 'mailto', 'tel' ] );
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
		// A gradient with a photo in it (e.g. a dark overlay on a picture), checked url by url.
		$with_images = bpsc_gradient_with_images( $gradient );
		return '' !== $with_images ? 'background:' . $with_images . ';' : '';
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
