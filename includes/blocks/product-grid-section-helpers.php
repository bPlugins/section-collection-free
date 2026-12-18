<?php
/**
 * Product Grid Section - helpers for src/product-grid-section/render.php.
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
function bpsc_pg_color( $value, $fallback = '' ) {
	$value = is_scalar( $value ) ? trim( (string) $value ) : '';
	if ( preg_match( '/^(#[0-9a-f]{3,8}|rgba?\(\s*[0-9.,%\s\/]+\)|hsla?\(\s*[0-9.,%\s\/a-z]+\)|var\(\s*--[a-z0-9_-]+\s*\)|[a-z]{3,20})$/i', $value ) ) {
		return $value;
	}
	return $fallback;
}

/** Length: number (px) or number + px/rem/em/%/vw/vh. */
function bpsc_pg_len( $value, $fallback = '' ) {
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
function bpsc_pg_box( $box ) {
	$box = is_array( $box ) ? $box : [];
	$out = [];
	foreach ( [ 'top', 'right', 'bottom', 'left' ] as $side ) {
		$out[] = bpsc_pg_len( isset( $box[ $side ] ) ? $box[ $side ] : '', '0px' );
	}
	return implode( ' ', $out );
}

function bpsc_pg_get( $arr, $key, $default = '' ) {
	return is_array( $arr ) && isset( $arr[ $key ] ) ? $arr[ $key ] : $default;
}

function bpsc_pg_int( $value, $min, $max, $fallback ) {
	return is_numeric( $value ) ? max( $min, min( $max, (int) $value ) ) : $fallback;
}

/** Plain text from a stored string (rich-text entities decoded, tags removed). */
function bpsc_pg_plain( $value ) {
	$value = is_scalar( $value ) ? (string) $value : '';
	return trim( html_entity_decode( wp_strip_all_tags( $value ), ENT_QUOTES, 'UTF-8' ) );
}

/** Shadow key -> CSS (twin of SHADOWS in utils/options.js). */
function bpsc_pg_shadow( $key ) {
	$map = [
		'none'   => 'none',
		'sm'     => '0 1px 3px rgba(16, 24, 40, 0.08), 0 1px 2px rgba(16, 24, 40, 0.05)',
		'md'     => '0 10px 26px rgba(16, 24, 40, 0.12)',
		'lg'     => '0 16px 38px rgba(16, 24, 40, 0.24)',
		'hard'   => '6px 6px 0 var(--bpsc-pg-card-bc, #2b2118)',
		'hardLg' => '9px 9px 0 var(--bpsc-pg-card-bc, #2b2118)',
	];
	return isset( $map[ $key ] ) ? $map[ $key ] : 'none';
}

/** Typography -> responsive custom properties (font family is inherited from the theme). */
function bpsc_pg_typo_vars( $prefix, $typo ) {
	$typo = is_array( $typo ) ? $typo : [];
	$vars = [];
	$size = isset( $typo['fontSize'] ) ? $typo['fontSize'] : [];
	if ( ! is_array( $size ) ) {
		$size = [ 'desktop' => $size ];
	}
	$d = bpsc_pg_len( bpsc_pg_get( $size, 'desktop' ) );
	$t = bpsc_pg_len( bpsc_pg_get( $size, 'tablet' ), $d );
	$m = bpsc_pg_len( bpsc_pg_get( $size, 'mobile' ), $t );
	if ( $d ) {
		$vars[ "--bpsc-pg-{$prefix}-fs" ]   = $d;
		$vars[ "--bpsc-pg-{$prefix}-fs-t" ] = $t;
		$vars[ "--bpsc-pg-{$prefix}-fs-m" ] = $m;
	}
	$fw = isset( $typo['fontWeight'] ) ? (int) $typo['fontWeight'] : 0;
	if ( $fw >= 100 && $fw <= 900 ) {
		$vars[ "--bpsc-pg-{$prefix}-fw" ] = (string) $fw;
	}
	$lh = isset( $typo['lineHeight'] ) ? trim( (string) $typo['lineHeight'] ) : '';
	if ( preg_match( '/^\d+(\.\d+)?(px|em|rem|%)?$/', $lh ) ) {
		$vars[ "--bpsc-pg-{$prefix}-lh" ] = $lh;
	}
	$ls = isset( $typo['letterSpace'] ) ? trim( (string) $typo['letterSpace'] ) : '';
	if ( preg_match( '/^-?\d+(\.\d+)?(px|em|rem)?$/', $ls ) ) {
		$vars[ "--bpsc-pg-{$prefix}-ls" ] = $ls;
	}
	$enums = [
		'fontStyle'      => [ 'st', [ 'normal', 'italic', 'oblique' ] ],
		'textTransform'  => [ 'tt', [ 'none', 'capitalize', 'uppercase', 'lowercase' ] ],
		'textDecoration' => [ 'td', [ 'underline', 'overline', 'line-through', 'none' ] ],
	];
	foreach ( $enums as $key => $def ) {
		if ( isset( $typo[ $key ] ) && in_array( $typo[ $key ], $def[1], true ) ) {
			$vars[ "--bpsc-pg-{$prefix}-{$def[0]}" ] = $typo[ $key ];
		}
	}
	return $vars;
}

/** Responsive box -> three custom properties (name, -t, -m). */
function bpsc_pg_box_vars( $name, $responsive ) {
	$d = bpsc_pg_get( $responsive, 'desktop', [] );
	$t = bpsc_pg_get( $responsive, 'tablet', $d );
	$m = bpsc_pg_get( $responsive, 'mobile', $t );
	return [
		$name       => bpsc_pg_box( $d ),
		"{$name}-t" => bpsc_pg_box( $t ),
		"{$name}-m" => bpsc_pg_box( $m ),
	];
}

/** Responsive length -> three custom properties (-d, -t, -m). */
function bpsc_pg_dim_vars( $name, $responsive, $fallback ) {
	$d = bpsc_pg_len( bpsc_pg_get( $responsive, 'desktop' ), $fallback );
	$t = bpsc_pg_len( bpsc_pg_get( $responsive, 'tablet' ), $d );
	$m = bpsc_pg_len( bpsc_pg_get( $responsive, 'mobile' ), $t );
	return [
		"{$name}-d" => $d,
		"{$name}-t" => $t,
		"{$name}-m" => $m,
	];
}

/** Optional rich-text description: limited inline HTML only. */
function bpsc_pg_desc_tags() {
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

/** Optional rich-text description, filtered with bpsc_pg_desc_tags(). */
function bpsc_pg_desc_html( $value ) {
	return wp_kses( (string) $value, bpsc_pg_desc_tags(), [ 'http', 'https', 'mailto', 'tel' ] );
}

/**
 * Section background from the bpl-tools Background control. PHP twin of
 * bpl-tools getBackgroundCSS() (+ the cover / centre defaults of
 * utils/background.js), with every value validated.
 */
function bpsc_pg_background_css( $bg ) {
	$bg   = is_array( $bg ) ? $bg : [];
	$type = bpsc_pg_get( $bg, 'type', 'solid' );

	if ( 'gradient' === $type ) {
		$gradient = trim( (string) bpsc_pg_get( $bg, 'gradient', '' ) );
		if ( preg_match( '/^(repeating-)?(linear|radial|conic)-gradient\([a-z0-9#%.,()\s-]+\)$/i', $gradient ) ) {
			return 'background:' . $gradient . ';';
		}
		// A gradient with a photo in it (e.g. a dark overlay on a picture), checked url by url.
		$with_images = bpsc_gradient_with_images( $gradient );
		return '' !== $with_images ? 'background:' . $with_images . ';' : '';
	}

	if ( 'image' === $type ) {
		$image = bpsc_pg_get( $bg, 'image', [] );
		$url   = esc_url_raw( (string) bpsc_pg_get( $image, 'url', '' ), [ 'http', 'https' ] );
		if ( '' === $url ) {
			return '';
		}
		$pick = static function ( $value, $allowed, $fallback ) {
			return in_array( $value, $allowed, true ) ? $value : $fallback;
		};
		// AlignmentMatrixControl values: "top left" … "bottom right".
		$position = (string) bpsc_pg_get( $bg, 'position', 'center center' );
		$position = preg_match( '/^(top|center|bottom) (left|center|right)$/', $position ) ? $position : 'center center';
		$css      = "background:url('" . str_replace( [ "'", '"', '(', ')' ], '', $url ) . "');";
		$overlay  = bpsc_pg_color( bpsc_pg_get( $bg, 'overlayColor' ) );
		if ( '' !== $overlay ) {
			$css .= 'background-color:' . $overlay . ';';
		}
		$css   .= 'background-position:' . $position . ';';
		$css   .= 'background-size:' . $pick( bpsc_pg_get( $bg, 'size', '' ), [ 'cover', 'contain', 'auto' ], 'cover' ) . ';';
		$css   .= 'background-repeat:' . $pick( bpsc_pg_get( $bg, 'repeat', '' ), [ 'no-repeat', 'repeat', 'repeat-x', 'repeat-y' ], 'no-repeat' ) . ';';
		$attach = $pick( bpsc_pg_get( $bg, 'attachment', '' ), [ 'initial', 'scroll', 'fixed', 'local' ], '' );
		if ( '' !== $attach ) {
			$css .= 'background-attachment:' . $attach . ';';
		}
		return $css . 'background-blend-mode:overlay;';
	}

	$color = bpsc_pg_color( bpsc_pg_get( $bg, 'color' ) );
	return '' !== $color ? 'background:' . $color . ';' : '';
}

/**
 * Query the products to show (WooCommerce data store, never a hand-built WP_Query).
 *
 * Ordering that wc_get_products() does not expose (popularity, rating, price,
 * random, picked order, menu order) and the "hide out of stock" rule are added
 * through WooCommerce's documented extension filter, attached just for this
 * call and removed right after so no other product query is affected.
 *
 * @param array $query  The `query` block attribute.
 * @param int   $count  Number of products (already clamped).
 * @return WC_Product[]
 */
function bpsc_pg_get_products( $query, $count ) {
	$sources = [ 'latest', 'featured', 'on_sale', 'best_selling', 'top_rated', 'category', 'hand_picked' ];
	$source  = bpsc_pg_get( $query, 'source', 'latest' );
	$source  = in_array( $source, $sources, true ) ? $source : 'latest';
	$orderby = bpsc_pg_get( $query, 'orderBy', 'date' );
	$orderby = in_array( $orderby, [ 'date', 'title', 'price', 'popularity', 'rating', 'menu_order', 'rand' ], true ) ? $orderby : 'date';
	$order   = 'asc' === bpsc_pg_get( $query, 'order', 'desc' ) ? 'ASC' : 'DESC';

	$args = [
		'status'     => 'publish',
		'limit'      => $count,
		'return'     => 'objects',
		'paginate'   => false,
		'visibility' => 'catalog',
	];

	// A related-products grid must never list the product it sits on.
	if ( is_singular( 'product' ) ) {
		$args['exclude'] = [ (int) get_queried_object_id() ];
	}

	$sort = [ 'by' => $orderby, 'dir' => $order ];

	switch ( $source ) {
		case 'featured':
			$args['featured'] = true;
			break;
		case 'on_sale':
			// The 0 makes an empty sale list return nothing instead of everything.
			$args['include'] = array_merge( [ 0 ], array_map( 'absint', wc_get_product_ids_on_sale() ) );
			break;
		case 'best_selling':
			$sort = [ 'by' => 'popularity', 'dir' => 'DESC' ];
			break;
		case 'top_rated':
			$sort = [ 'by' => 'rating', 'dir' => 'DESC', 'rated_only' => true ];
			break;
		case 'category':
			$slugs = [];
			foreach ( (array) bpsc_pg_get( $query, 'categories', [] ) as $term_id ) {
				$term = get_term( absint( $term_id ), 'product_cat' );
				if ( $term && ! is_wp_error( $term ) ) {
					$slugs[] = $term->slug;
				}
			}
			if ( ! $slugs ) {
				return [];
			}
			$args['category'] = $slugs;
			break;
		case 'hand_picked':
			$ids = array_slice( array_values( array_unique( array_filter( array_map( 'absint', (array) bpsc_pg_get( $query, 'productIds', [] ) ) ) ) ), 0, 24 );
			if ( ! $ids ) {
				return [];
			}
			$args['include'] = $ids;
			$args['limit']   = count( $ids );
			$sort            = [ 'by' => 'picked', 'dir' => 'ASC' ];
			break;
	}

	$hide_oos = 'yes' === get_option( 'woocommerce_hide_out_of_stock_items' );

	$filter = static function ( $wp_query_args ) use ( $sort, $hide_oos ) {
		switch ( $sort['by'] ) {
			case 'picked':
				$wp_query_args['orderby'] = 'post__in';
				unset( $wp_query_args['order'] );
				break;
			case 'title':
				$wp_query_args['orderby'] = [ 'title' => $sort['dir'], 'date' => 'DESC', 'ID' => 'DESC' ];
				break;
			case 'menu_order':
				$wp_query_args['orderby'] = [ 'menu_order' => 'ASC', 'title' => 'ASC' ];
				break;
			case 'rand':
				$wp_query_args['orderby'] = 'rand';
				break;
			case 'popularity':
			case 'rating':
			case 'price':
				$wp_query_args['meta_key'] = [ // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key -- sorting needs the meta key; this runs for at most 24 products.
					'popularity' => 'total_sales',
					'rating'     => '_wc_average_rating',
					'price'      => '_price',
				][ $sort['by'] ];
				$wp_query_args['orderby'] = [ 'meta_value_num' => $sort['dir'], 'date' => 'DESC', 'ID' => 'DESC' ];
				break;
			default:
				$wp_query_args['orderby'] = [ 'date' => $sort['dir'], 'ID' => $sort['dir'] ];
		}
		if ( 'picked' !== $sort['by'] && 'rand' !== $sort['by'] ) {
			$wp_query_args['order'] = $sort['dir'];
		}

		if ( ! empty( $sort['rated_only'] ) ) {
			$wp_query_args['meta_query'][] = [ // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query -- only rated products qualify for "Top rated".
				'key'     => '_wc_average_rating',
				'value'   => 0,
				'compare' => '>',
				'type'    => 'DECIMAL(10,2)',
			];
		}

		// WooCommerce's own mechanism for "Hide out of stock items" (keeps on-backorder products).
		if ( $hide_oos ) {
			$wp_query_args['tax_query'][] = [ // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query -- same rule WooCommerce applies on its shop pages.
				'taxonomy' => 'product_visibility',
				'field'    => 'name',
				'terms'    => 'outofstock',
				'operator' => 'NOT IN',
			];
		}
		return $wp_query_args;
	};

	add_filter( 'woocommerce_product_data_store_cpt_get_products_query', $filter, 20 );
	try {
		$products = wc_get_products( $args );
	} catch ( \Throwable $e ) {
		$products = [];
	}
	remove_filter( 'woocommerce_product_data_store_cpt_get_products_query', $filter, 20 );

	return is_array( $products ) ? array_values( array_filter( $products, static function ( $p ) {
		return $p instanceof WC_Product;
	} ) ) : [];
}

/** First product category that is not the default "Uncategorized" one. */
function bpsc_pg_first_category( $product ) {
	$terms = get_the_terms( $product->get_id(), 'product_cat' );
	if ( ! $terms || is_wp_error( $terms ) ) {
		return null;
	}
	$default = (int) get_option( 'default_product_cat', 0 );
	foreach ( $terms as $term ) {
		if ( (int) $term->term_id !== $default ) {
			return $term;
		}
	}
	return null;
}

/** Sale badge label: "-25%" for simple / external products (percent mode), else the text. */
function bpsc_pg_sale_label( $product, $mode, $text ) {
	if ( 'percent' === $mode && in_array( $product->get_type(), [ 'simple', 'external' ], true ) ) {
		$regular = (float) $product->get_regular_price();
		$current = (float) $product->get_price();
		if ( $regular > 0 && $current < $regular ) {
			return '-' . round( ( ( $regular - $current ) / $regular ) * 100 ) . '%';
		}
	}
	return $text;
}
/** Inline SVG icons of the buttons (twins of ICON_CART / ICON_ARROW in Components/Common/ProductsGrid.js). */
function bpsc_pg_icon( $name ) {
	if ( 'cart' === $name ) {
		return '<svg class="bpsc-pg-ico bpsc-pg-ico-cart" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.76L19.6 8H6.1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="19" r="1.5" fill="currentColor"/><circle cx="17" cy="19" r="1.5" fill="currentColor"/></svg>';
	}
	return '<svg class="bpsc-pg-ico bpsc-pg-ico-arrow" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

/**
 * Card markup per style (the compositions differ, not only the colours).
 * Every part is already escaped HTML. Twin: renderCard() in ProductsGrid.js.
 *
 * @param string $comp  plain | studio | editorial | overlay | market.
 * @param array  $p     Parts: media_link, badges, cat, title, rating, excerpt, price, actions, has_media.
 * @return string
 */
function bpsc_pg_assemble( $comp, $p ) {
	$headline = ( '' !== $p['title'] || '' !== $p['price'] ) ? '<div class="bpsc-pg-headline">' . $p['title'] . $p['price'] . '</div>' : '';
	$meta     = ( '' !== $p['price'] || '' !== $p['rating'] ) ? '<div class="bpsc-pg-meta">' . $p['price'] . $p['rating'] . '</div>' : '';
	$figure   = '';
	$body     = '';
	$lead     = '';

	if ( ! $p['has_media'] ) {
		$comp = 'plain';
		$lead = $p['badges'];
	}

	switch ( $comp ) {
		case 'studio':
			$figure = '<div class="bpsc-pg-figure"><div class="bpsc-pg-media">' . $p['media_link'] . $p['badges'] . '</div>' . $p['actions'] . '</div>';
			$body   = $p['cat'] . $p['title'] . $meta . $p['excerpt'];
			break;
		case 'editorial':
			$figure = '<div class="bpsc-pg-figure"><div class="bpsc-pg-media">' . $p['media_link'] . $p['badges'] . $p['actions'] . '</div></div>';
			$body   = $p['cat'] . $headline . $p['rating'] . $p['excerpt'];
			break;
		case 'overlay':
			$figure = '<div class="bpsc-pg-figure"><div class="bpsc-pg-media">' . $p['media_link'] . $p['badges'] . '</div></div>';
			$body   = $p['cat'] . $headline . $p['rating'] . $p['excerpt'] . $p['actions'];
			break;
		case 'market':
			$figure = '<div class="bpsc-pg-figure"><div class="bpsc-pg-media">' . $p['media_link'] . $p['badges'] . $p['price'] . '</div></div>';
			$body   = $p['cat'] . $p['title'] . $p['rating'] . $p['excerpt'] . $p['actions'];
			break;
		default:
			if ( $p['has_media'] ) {
				$figure = '<div class="bpsc-pg-figure"><div class="bpsc-pg-media">' . $p['media_link'] . $p['badges'] . '</div></div>';
			}
			$body = $p['cat'] . $p['title'] . $p['rating'] . $p['excerpt'] . $p['price'] . $p['actions'];
	}

	return $lead . $figure . '<div class="bpsc-pg-body">' . $body . '</div>';
}
