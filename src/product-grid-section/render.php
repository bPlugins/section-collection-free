<?php
/**
 * Product Grid Section - server-side render (WooCommerce).
 *
 * Products are live store data (price, stock and sale state change all the
 * time), so the cards are printed by PHP: they are in the page HTML for search
 * engines, cause no layout shift and need no REST call per visitor. Visual
 * values are serialised as --bpsc-pg-* custom properties on the inner wrapper
 * only (never on the block root); every rule lives in style.scss.
 *
 * The markup here and in Components/Common/ProductsGrid.js must stay identical.
 *
 * When WooCommerce is not active this file prints nothing and calls no
 * WooCommerce function (the block stays registered so saved pages keep their
 * settings; see section-collection.php).
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// WooCommerce inactive (or simulated inactive by the bpsc_woocommerce_active filter): print nothing.
if ( ! function_exists( 'wc_get_products' ) || ! class_exists( 'WooCommerce' ) || ! apply_filters( 'bpsc_woocommerce_active', true ) ) {
	return;
}

require_once BPSC_DIR_PATH . 'includes/blocks/product-grid-section-helpers.php';

$bpsc_pg_a       = is_array( $attributes ) ? $attributes : [];
$bpsc_pg_theme   = bpsc_pg_get( bpsc_pg_get( $bpsc_pg_a, 'themeStyle', [] ), 'theme', 'style-1' );
$bpsc_pg_theme   = in_array( $bpsc_pg_theme, [ 'style-1', 'style-2', 'style-3', 'style-4', 'style-5' ], true ) ? $bpsc_pg_theme : 'style-1';
$bpsc_pg_query   = bpsc_pg_get( $bpsc_pg_a, 'query', [] );
$bpsc_pg_layout  = bpsc_pg_get( $bpsc_pg_a, 'layout', [] );
$bpsc_pg_els     = bpsc_pg_get( $bpsc_pg_a, 'elements', [] );
$bpsc_pg_content = bpsc_pg_get( $bpsc_pg_a, 'content', [] );
$bpsc_pg_bg      = bpsc_pg_get( $bpsc_pg_a, 'background', [] );
$bpsc_pg_card    = bpsc_pg_get( $bpsc_pg_a, 'card', [] );
$bpsc_pg_on      = static function ( $key ) use ( $bpsc_pg_els ) {
	return ! empty( $bpsc_pg_els[ $key ] );
};

// Whitelists.
$bpsc_pg_tag = bpsc_pg_get( $bpsc_pg_a, 'sectionTag', 'section' );
$bpsc_pg_tag = in_array( $bpsc_pg_tag, [ 'section', 'div' ], true ) ? $bpsc_pg_tag : 'section';
$bpsc_pg_h   = bpsc_pg_get( $bpsc_pg_content, 'headingTag', 'h2' );
$bpsc_pg_h   = in_array( $bpsc_pg_h, [ 'h1', 'h2', 'h3' ], true ) ? $bpsc_pg_h : 'h2';
$bpsc_pg_t   = bpsc_pg_get( $bpsc_pg_content, 'titleTag', 'h3' );
$bpsc_pg_t   = in_array( $bpsc_pg_t, [ 'h2', 'h3', 'h4' ], true ) ? $bpsc_pg_t : 'h3';
$bpsc_pg_ratio = bpsc_pg_get( $bpsc_pg_layout, 'imageRatio', '1/1' );
$bpsc_pg_ratio = in_array( $bpsc_pg_ratio, [ '1/1', '4/5', '3/4', '4/3', '16/10' ], true ) ? $bpsc_pg_ratio : '1/1';
$bpsc_pg_fit   = 'contain' === bpsc_pg_get( $bpsc_pg_layout, 'imageFit', 'cover' ) ? 'contain' : 'cover';
$bpsc_pg_size  = bpsc_pg_get( $bpsc_pg_layout, 'imageSize', 'medium_large' );
$bpsc_pg_size  = in_array( $bpsc_pg_size, [ 'woocommerce_thumbnail', 'medium', 'medium_large', 'large', 'full' ], true ) ? $bpsc_pg_size : 'medium_large';
$bpsc_pg_align = 'left' === bpsc_pg_get( $bpsc_pg_layout, 'headAlign', 'center' ) ? 'left' : 'center';
$bpsc_pg_talign = 'center' === bpsc_pg_get( $bpsc_pg_layout, 'cardAlign', 'left' ) ? 'center' : 'left';
$bpsc_pg_count = bpsc_pg_int( bpsc_pg_get( $bpsc_pg_query, 'count', 8 ), 1, 24, 8 );
$bpsc_pg_words = bpsc_pg_int( bpsc_pg_get( $bpsc_pg_content, 'excerptWords', 15 ), 5, 40, 15 );
$bpsc_pg_noimg = 'hide' === bpsc_pg_get( $bpsc_pg_content, 'noImage', 'placeholder' ) ? 'hide' : 'placeholder';
$bpsc_pg_mode  = 'percent' === bpsc_pg_get( $bpsc_pg_content, 'saleBadgeMode', 'text' ) ? 'percent' : 'text';

$bpsc_pg_sale_text = bpsc_pg_plain( bpsc_pg_get( $bpsc_pg_content, 'saleBadgeText' ) );
if ( '' === $bpsc_pg_sale_text ) {
	$bpsc_pg_sale_text = __( 'Sale', 'section-collection' );
}
$bpsc_pg_oos_text = bpsc_pg_plain( bpsc_pg_get( $bpsc_pg_content, 'oosBadgeText' ) );
if ( '' === $bpsc_pg_oos_text ) {
	$bpsc_pg_oos_text = __( 'Out of stock', 'section-collection' );
}

$bpsc_pg_products = bpsc_pg_get_products( $bpsc_pg_query, $bpsc_pg_count );

// Custom properties.
$bpsc_pg_vars = [];
$bpsc_pg_cols = bpsc_pg_get( $bpsc_pg_layout, 'columns', [] );
$bpsc_pg_cd   = bpsc_pg_int( bpsc_pg_get( $bpsc_pg_cols, 'desktop', 4 ), 1, 5, 4 );
$bpsc_pg_ct   = bpsc_pg_int( bpsc_pg_get( $bpsc_pg_cols, 'tablet', $bpsc_pg_cd ), 1, 5, $bpsc_pg_cd );
$bpsc_pg_cm   = bpsc_pg_int( bpsc_pg_get( $bpsc_pg_cols, 'mobile', $bpsc_pg_ct ), 1, 5, $bpsc_pg_ct );
$bpsc_pg_vars['--bpsc-pg-cols-d'] = (string) $bpsc_pg_cd;
$bpsc_pg_vars['--bpsc-pg-cols-t'] = (string) $bpsc_pg_ct;
$bpsc_pg_vars['--bpsc-pg-cols-m'] = (string) $bpsc_pg_cm;
foreach ( bpsc_pg_dim_vars( 'gap', bpsc_pg_get( $bpsc_pg_layout, 'gap', [] ), '24px' ) as $bpsc_pg_k => $bpsc_pg_v ) {
	$bpsc_pg_vars[ "--bpsc-pg-{$bpsc_pg_k}" ] = $bpsc_pg_v;
}
foreach ( bpsc_pg_dim_vars( 'maxw', bpsc_pg_get( $bpsc_pg_layout, 'contentMaxWidth', [] ), '1200px' ) as $bpsc_pg_k => $bpsc_pg_v ) {
	$bpsc_pg_vars[ "--bpsc-pg-{$bpsc_pg_k}" ] = $bpsc_pg_v;
}
foreach ( [ 'pad' => 'sectionPadding', 'margin' => 'sectionMargin' ] as $bpsc_pg_k => $bpsc_pg_attr ) {
	foreach ( bpsc_pg_box_vars( "--bpsc-pg-{$bpsc_pg_k}", bpsc_pg_get( $bpsc_pg_a, $bpsc_pg_attr, [] ) ) as $bpsc_pg_name => $bpsc_pg_v ) {
		$bpsc_pg_vars[ $bpsc_pg_name ] = $bpsc_pg_v;
	}
}
$bpsc_pg_vars['--bpsc-pg-ratio']  = $bpsc_pg_ratio;
$bpsc_pg_vars['--bpsc-pg-fit']    = $bpsc_pg_fit;
$bpsc_pg_vars['--bpsc-pg-accent'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_a, 'accent' ), '#1F4E8C' );

// Section background (bpl-tools Background control) is printed as a scoped rule, see the markup.
$bpsc_pg_wrap_id = wp_unique_id( 'bpsc-pg-' );
$bpsc_pg_bg_css  = bpsc_pg_background_css( $bpsc_pg_bg );

$bpsc_pg_eb = bpsc_pg_get( $bpsc_pg_a, 'eyebrowStyle', [] );
$bpsc_pg_he = bpsc_pg_get( $bpsc_pg_a, 'headingStyle', [] );
$bpsc_pg_de = bpsc_pg_get( $bpsc_pg_a, 'descStyle', [] );
$bpsc_pg_md = bpsc_pg_get( $bpsc_pg_a, 'mediaStyle', [] );
$bpsc_pg_bd = bpsc_pg_get( $bpsc_pg_a, 'badgeStyle', [] );
$bpsc_pg_ca = bpsc_pg_get( $bpsc_pg_a, 'categoryStyle', [] );
$bpsc_pg_ti = bpsc_pg_get( $bpsc_pg_a, 'titleStyle', [] );
$bpsc_pg_rt = bpsc_pg_get( $bpsc_pg_a, 'ratingStyle', [] );
$bpsc_pg_pr = bpsc_pg_get( $bpsc_pg_a, 'priceStyle', [] );
$bpsc_pg_ex = bpsc_pg_get( $bpsc_pg_a, 'excerptStyle', [] );
$bpsc_pg_bt = bpsc_pg_get( $bpsc_pg_a, 'buttonStyle', [] );
$bpsc_pg_fb = bpsc_pg_get( $bpsc_pg_a, 'footButtonStyle', [] );

$bpsc_pg_vars['--bpsc-pg-eb-color'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_eb, 'color' ), '#1F4E8C' );
$bpsc_pg_vars['--bpsc-pg-he-color'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_he, 'color' ), '#14233A' );
$bpsc_pg_vars['--bpsc-pg-de-color'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_de, 'color' ), '#4B5A6B' );

$bpsc_pg_border = bpsc_pg_get( $bpsc_pg_card, 'border', [] );
$bpsc_pg_bstyle = bpsc_pg_get( $bpsc_pg_border, 'style', 'solid' );
$bpsc_pg_vars['--bpsc-pg-card-bg']     = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_card, 'bg' ), '#FFFFFF' );
$bpsc_pg_vars['--bpsc-pg-card-bw']     = bpsc_pg_int( bpsc_pg_get( $bpsc_pg_border, 'width', 0 ), 0, 12, 0 ) . 'px';
$bpsc_pg_vars['--bpsc-pg-card-bs']     = in_array( $bpsc_pg_bstyle, [ 'solid', 'dashed', 'dotted' ], true ) ? $bpsc_pg_bstyle : 'solid';
$bpsc_pg_vars['--bpsc-pg-card-bc']     = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_border, 'color' ), 'transparent' );
$bpsc_pg_vars['--bpsc-pg-card-hbc']    = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_card, 'hoverBorderColor' ), '' );
$bpsc_pg_vars['--bpsc-pg-card-radius'] = bpsc_pg_int( bpsc_pg_get( $bpsc_pg_card, 'radius', 12 ), 0, 60, 12 ) . 'px';
foreach ( [ 'card-pad' => 'padding', 'card-bpad' => 'bodyPadding' ] as $bpsc_pg_k => $bpsc_pg_attr ) {
	foreach ( bpsc_pg_box_vars( "--bpsc-pg-{$bpsc_pg_k}", bpsc_pg_get( $bpsc_pg_card, $bpsc_pg_attr, [] ) ) as $bpsc_pg_name => $bpsc_pg_v ) {
		$bpsc_pg_vars[ $bpsc_pg_name ] = $bpsc_pg_v;
	}
}
$bpsc_pg_vars['--bpsc-pg-card-shadow']  = bpsc_pg_shadow( bpsc_pg_get( $bpsc_pg_card, 'shadow', 'none' ) );
$bpsc_pg_vars['--bpsc-pg-card-hshadow'] = bpsc_pg_shadow( bpsc_pg_get( $bpsc_pg_card, 'hoverShadow', 'none' ) );

$bpsc_pg_vars['--bpsc-pg-media-radius'] = bpsc_pg_int( bpsc_pg_get( $bpsc_pg_md, 'radius', 0 ), 0, 60, 0 ) . 'px';
$bpsc_pg_vars['--bpsc-pg-media-bg']     = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_md, 'bg' ), '' );

$bpsc_pg_vars['--bpsc-pg-sale-color']   = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_bd, 'saleColor' ), '#FFFFFF' );
$bpsc_pg_vars['--bpsc-pg-sale-bg']      = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_bd, 'saleBg' ), '#1F4E8C' );
$bpsc_pg_vars['--bpsc-pg-oos-color']    = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_bd, 'oosColor' ), '#FFFFFF' );
$bpsc_pg_vars['--bpsc-pg-oos-bg']       = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_bd, 'oosBg' ), '#3A3F47' );
$bpsc_pg_vars['--bpsc-pg-badge-radius'] = bpsc_pg_int( bpsc_pg_get( $bpsc_pg_bd, 'radius', 999 ), 0, 999, 999 ) . 'px';

$bpsc_pg_vars['--bpsc-pg-ca-color'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_ca, 'color' ), '#1F4E8C' );
$bpsc_pg_vars['--bpsc-pg-ti-color'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_ti, 'color' ), '#14233A' );
$bpsc_pg_vars['--bpsc-pg-ti-hover'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_ti, 'hoverColor' ), '#1F4E8C' );
$bpsc_pg_vars['--bpsc-pg-rt-color'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_rt, 'color' ), '#1F4E8C' );
$bpsc_pg_vars['--bpsc-pg-rt-empty'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_rt, 'emptyColor' ), '#D9D5CC' );
$bpsc_pg_vars['--bpsc-pg-rt-count'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_rt, 'countColor' ), '#5F6B7A' );
$bpsc_pg_vars['--bpsc-pg-pr-color'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_pr, 'color' ), '#14233A' );
$bpsc_pg_vars['--bpsc-pg-pr-sale']  = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_pr, 'saleColor' ), '#1F4E8C' );
$bpsc_pg_vars['--bpsc-pg-ex-color'] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_ex, 'color' ), '#4B5A6B' );

foreach ( [ 'bt' => $bpsc_pg_bt, 'fb' => $bpsc_pg_fb ] as $bpsc_pg_k => $bpsc_pg_b ) {
	$bpsc_pg_vars[ "--bpsc-pg-{$bpsc_pg_k}-bg" ]     = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_b, 'bg' ), '#1F4E8C' );
	$bpsc_pg_vars[ "--bpsc-pg-{$bpsc_pg_k}-color" ]  = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_b, 'color' ), '#FFFFFF' );
	$bpsc_pg_vars[ "--bpsc-pg-{$bpsc_pg_k}-hbg" ]    = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_b, 'hoverBg' ), '#173B6B' );
	$bpsc_pg_vars[ "--bpsc-pg-{$bpsc_pg_k}-hcolor" ] = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_b, 'hoverColor' ), '#FFFFFF' );
	$bpsc_pg_vars[ "--bpsc-pg-{$bpsc_pg_k}-bw" ]     = bpsc_pg_int( bpsc_pg_get( $bpsc_pg_b, 'borderWidth', 0 ), 0, 8, 0 ) . 'px';
	$bpsc_pg_vars[ "--bpsc-pg-{$bpsc_pg_k}-bc" ]     = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_b, 'borderColor' ), 'transparent' );
	$bpsc_pg_vars[ "--bpsc-pg-{$bpsc_pg_k}-hbc" ]    = bpsc_pg_color( bpsc_pg_get( $bpsc_pg_b, 'hoverBorderColor' ), 'transparent' );
	$bpsc_pg_vars[ "--bpsc-pg-{$bpsc_pg_k}-radius" ] = bpsc_pg_int( bpsc_pg_get( $bpsc_pg_b, 'radius', 8 ), 0, 60, 8 ) . 'px';
	foreach ( bpsc_pg_box_vars( "--bpsc-pg-{$bpsc_pg_k}-pad", bpsc_pg_get( $bpsc_pg_b, 'padding', [] ) ) as $bpsc_pg_name => $bpsc_pg_v ) {
		$bpsc_pg_vars[ $bpsc_pg_name ] = $bpsc_pg_v;
	}
}

$bpsc_pg_vars = array_merge(
	$bpsc_pg_vars,
	bpsc_pg_typo_vars( 'eb', bpsc_pg_get( $bpsc_pg_eb, 'typo', [] ) ),
	bpsc_pg_typo_vars( 'he', bpsc_pg_get( $bpsc_pg_he, 'typo', [] ) ),
	bpsc_pg_typo_vars( 'de', bpsc_pg_get( $bpsc_pg_de, 'typo', [] ) ),
	bpsc_pg_typo_vars( 'bd', bpsc_pg_get( $bpsc_pg_bd, 'typo', [] ) ),
	bpsc_pg_typo_vars( 'ca', bpsc_pg_get( $bpsc_pg_ca, 'typo', [] ) ),
	bpsc_pg_typo_vars( 'ti', bpsc_pg_get( $bpsc_pg_ti, 'typo', [] ) ),
	bpsc_pg_typo_vars( 'pr', bpsc_pg_get( $bpsc_pg_pr, 'typo', [] ) ),
	bpsc_pg_typo_vars( 'ex', bpsc_pg_get( $bpsc_pg_ex, 'typo', [] ) ),
	bpsc_pg_typo_vars( 'bt', bpsc_pg_get( $bpsc_pg_bt, 'typo', [] ) ),
	bpsc_pg_typo_vars( 'fb', bpsc_pg_get( $bpsc_pg_fb, 'typo', [] ) )
);

$bpsc_pg_style = '';
foreach ( $bpsc_pg_vars as $bpsc_pg_name => $bpsc_pg_val ) {
	if ( '' !== $bpsc_pg_val && null !== $bpsc_pg_val ) {
		$bpsc_pg_style .= $bpsc_pg_name . ':' . $bpsc_pg_val . ';';
	}
}

// Wrapper classes.
$bpsc_pg_classes = [
	'bpsc-pg-wrap',
	'bpsc-pg-' . $bpsc_pg_theme,
	'bpsc-pg-head-' . $bpsc_pg_align,
	'bpsc-pg-text-' . $bpsc_pg_talign,
];
if ( false !== bpsc_pg_get( $bpsc_pg_layout, 'equalHeight', true ) ) {
	$bpsc_pg_classes[] = 'bpsc-pg-equal';
}
if ( ! empty( $bpsc_pg_card['hoverLift'] ) ) {
	$bpsc_pg_classes[] = 'bpsc-pg-lift';
}
if ( ! empty( $bpsc_pg_card['imageZoom'] ) ) {
	$bpsc_pg_classes[] = 'bpsc-pg-zoom';
}
if ( 'right' === bpsc_pg_get( $bpsc_pg_bd, 'position', 'left' ) ) {
	$bpsc_pg_classes[] = 'bpsc-pg-badges-right';
}
if ( ! empty( $bpsc_pg_bt['fullWidth'] ) ) {
	$bpsc_pg_classes[] = 'bpsc-pg-btn-full';
}

// aria-label is only valid on landmark elements, not on a plain div.
$bpsc_pg_aria = isset( $bpsc_pg_a['ariaLabel'] ) && 'div' !== $bpsc_pg_tag ? bpsc_pg_plain( $bpsc_pg_a['ariaLabel'] ) : '';

// Header text.
$bpsc_pg_eyebrow  = $bpsc_pg_on( 'isEyebrow' ) ? bpsc_pg_plain( bpsc_pg_get( $bpsc_pg_content, 'eyebrow' ) ) : '';
$bpsc_pg_heading  = $bpsc_pg_on( 'isHeading' ) ? bpsc_pg_plain( bpsc_pg_get( $bpsc_pg_content, 'heading' ) ) : '';
$bpsc_pg_desc     = $bpsc_pg_on( 'isDesc' ) ? bpsc_pg_desc_html( bpsc_pg_get( $bpsc_pg_content, 'desc' ) ) : '';
$bpsc_pg_has_head = '' !== $bpsc_pg_eyebrow || '' !== $bpsc_pg_heading || '' !== trim( wp_strip_all_tags( $bpsc_pg_desc ) );

// Footer button: empty URL = the shop page.
$bpsc_pg_foot_text = bpsc_pg_plain( bpsc_pg_get( $bpsc_pg_content, 'footButtonText' ) );
$bpsc_pg_foot_link = bpsc_pg_get( $bpsc_pg_content, 'footButtonUrl', [] );
$bpsc_pg_foot_url  = is_array( $bpsc_pg_foot_link ) && ! empty( $bpsc_pg_foot_link['url'] ) ? esc_url( trim( (string) $bpsc_pg_foot_link['url'] ), [ 'http', 'https', 'mailto', 'tel' ] ) : '';
if ( '' === $bpsc_pg_foot_url && function_exists( 'wc_get_page_permalink' ) ) {
	$bpsc_pg_foot_url = (string) wc_get_page_permalink( 'shop' );
}
if ( '' === $bpsc_pg_foot_url ) {
	$bpsc_pg_foot_url = home_url( '/' );
}
$bpsc_pg_foot_new  = is_array( $bpsc_pg_foot_link ) && ! empty( $bpsc_pg_foot_link['opensInNewTab'] );
$bpsc_pg_show_foot = $bpsc_pg_on( 'isFootButton' ) && '' !== $bpsc_pg_foot_text;

$bpsc_pg_ratings_on = function_exists( 'wc_review_ratings_enabled' ) ? wc_review_ratings_enabled() : true;
$bpsc_pg_ajax_opt   = 'yes' === get_option( 'woocommerce_enable_ajax_add_to_cart' );
$bpsc_pg_need_ajax  = false;
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>>
	<?php if ( '' !== $bpsc_pg_bg_css ) : ?>
		<style><?php echo '#' . esc_attr( $bpsc_pg_wrap_id ) . '{' . wp_strip_all_tags( $bpsc_pg_bg_css ) . '}'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- every value is validated in bpsc_pg_background_css(); tags stripped. ?></style>
	<?php endif; ?>
	<<?php echo esc_attr( $bpsc_pg_tag ); ?> id="<?php echo esc_attr( $bpsc_pg_wrap_id ); ?>" class="<?php echo esc_attr( implode( ' ', $bpsc_pg_classes ) ); ?>" style="<?php echo esc_attr( $bpsc_pg_style ); ?>"<?php echo '' !== $bpsc_pg_aria ? ' aria-label="' . esc_attr( $bpsc_pg_aria ) . '"' : ''; ?>>
		<div class="bpsc-pg-inner">
			<?php if ( $bpsc_pg_has_head ) : ?>
				<div class="bpsc-pg-head">
					<?php if ( '' !== $bpsc_pg_eyebrow ) : ?>
						<p class="bpsc-pg-eyebrow"><?php echo esc_html( $bpsc_pg_eyebrow ); ?></p>
					<?php endif; ?>
					<?php if ( '' !== $bpsc_pg_heading ) : ?>
						<<?php echo esc_attr( $bpsc_pg_h ); ?> class="bpsc-pg-heading"><?php echo esc_html( $bpsc_pg_heading ); ?></<?php echo esc_attr( $bpsc_pg_h ); ?>>
					<?php endif; ?>
					<?php if ( '' !== trim( wp_strip_all_tags( $bpsc_pg_desc ) ) ) : ?>
						<p class="bpsc-pg-desc"><?php echo wp_kses( $bpsc_pg_desc, bpsc_pg_desc_tags(), [ 'http', 'https', 'mailto', 'tel' ] ); ?></p>
					<?php endif; ?>
				</div>
			<?php endif; ?>

			<?php if ( ! $bpsc_pg_products ) : ?>
				<p class="bpsc-pg-empty"><?php echo esc_html( bpsc_pg_plain( bpsc_pg_get( $bpsc_pg_content, 'emptyText', __( 'No products found.', 'section-collection' ) ) ) ); ?></p>
			<?php else : ?>
				<div class="bpsc-pg-grid">
					<?php foreach ( $bpsc_pg_products as $bpsc_pg_product ) : ?>
						<?php
						$bpsc_pg_id    = $bpsc_pg_product->get_id();
						$bpsc_pg_link  = $bpsc_pg_product->get_permalink();
						$bpsc_pg_name  = wp_strip_all_tags( $bpsc_pg_product->get_name() );
						$bpsc_pg_thumb = $bpsc_pg_on( 'isImage' ) ? (int) $bpsc_pg_product->get_image_id() : 0;
						$bpsc_pg_img   = $bpsc_pg_thumb ? wp_get_attachment_image(
							$bpsc_pg_thumb,
							$bpsc_pg_size,
							false,
							[
								'class'   => 'bpsc-pg-img',
								'loading' => 'lazy',
								'alt'     => $bpsc_pg_name,
							]
						) : '';
						$bpsc_pg_hover = '';
						if ( '' !== $bpsc_pg_img && $bpsc_pg_on( 'isHoverImage' ) ) {
							foreach ( $bpsc_pg_product->get_gallery_image_ids() as $bpsc_pg_gid ) {
								if ( (int) $bpsc_pg_gid !== $bpsc_pg_thumb ) {
									$bpsc_pg_hover = wp_get_attachment_image(
										(int) $bpsc_pg_gid,
										$bpsc_pg_size,
										false,
										[
											'class'   => 'bpsc-pg-img bpsc-pg-img-hover',
											'loading' => 'lazy',
											'alt'     => '',
										]
									);
									break;
								}
							}
						}
						$bpsc_pg_has_media = $bpsc_pg_on( 'isImage' ) && ( '' !== $bpsc_pg_img || 'placeholder' === $bpsc_pg_noimg );

						$bpsc_pg_on_sale  = $bpsc_pg_product->is_on_sale();
						$bpsc_pg_in_stock = $bpsc_pg_product->is_in_stock();
						$bpsc_pg_show_sale = $bpsc_pg_on( 'isSaleBadge' ) && $bpsc_pg_on_sale;
						$bpsc_pg_show_oos  = $bpsc_pg_on( 'isOosBadge' ) && ! $bpsc_pg_in_stock;

						$bpsc_pg_cat = $bpsc_pg_on( 'isCategory' ) ? bpsc_pg_first_category( $bpsc_pg_product ) : null;
						$bpsc_pg_cat_link = $bpsc_pg_cat ? get_term_link( $bpsc_pg_cat ) : '';

						$bpsc_pg_avg = (float) $bpsc_pg_product->get_average_rating();
						$bpsc_pg_show_rating = $bpsc_pg_on( 'isRating' ) && $bpsc_pg_ratings_on && ( $bpsc_pg_avg > 0 || ! empty( $bpsc_pg_content['showEmptyRating'] ) );

						$bpsc_pg_excerpt = '';
						// The description of a password-protected product is shown only after the password was given.
						if ( $bpsc_pg_on( 'isExcerpt' ) && ! post_password_required( $bpsc_pg_product->get_id() ) ) {
							$bpsc_pg_excerpt = wp_trim_words( wp_strip_all_tags( strip_shortcodes( $bpsc_pg_product->get_short_description() ) ), $bpsc_pg_words, '…' );
						}

						// Add to cart: same data as woocommerce_template_loop_add_to_cart(), own markup (no theme hooks, see build notes).
						$bpsc_pg_btn = null;
						if ( $bpsc_pg_on( 'isButton' ) ) {
							$bpsc_pg_purchasable = $bpsc_pg_product->is_purchasable() && $bpsc_pg_in_stock;
							$bpsc_pg_btn         = apply_filters(
								'woocommerce_loop_add_to_cart_args',
								[
									'quantity'   => 1,
									'class'      => implode(
										' ',
										array_filter(
											[
												'bpsc-pg-btn',
												'product_type_' . $bpsc_pg_product->get_type(),
												$bpsc_pg_purchasable ? 'add_to_cart_button' : '',
												( $bpsc_pg_purchasable && 'simple' === $bpsc_pg_product->get_type() ) ? 'bpsc-pg-btn-cart' : '',
												( $bpsc_pg_purchasable && $bpsc_pg_product->supports( 'ajax_add_to_cart' ) && $bpsc_pg_ajax_opt ) ? 'ajax_add_to_cart' : '',
											]
										)
									),
									'attributes' => [
										'data-product_id'  => $bpsc_pg_id,
										'data-product_sku' => $bpsc_pg_product->get_sku(),
										'aria-label'       => $bpsc_pg_product->add_to_cart_description(),
										'rel'              => 'nofollow',
									],
								],
								$bpsc_pg_product
							);
							if ( false !== strpos( (string) $bpsc_pg_btn['class'], 'ajax_add_to_cart' ) ) {
								$bpsc_pg_need_ajax = true;
							}
						}

						$bpsc_pg_card_class = 'bpsc-pg-card' . ( $bpsc_pg_on_sale ? ' bpsc-pg-is-sale' : '' ) . ( $bpsc_pg_in_stock ? '' : ' bpsc-pg-is-oos' ) . ( $bpsc_pg_has_media ? '' : ' bpsc-pg-no-media' );

						// Parts (escaped HTML), assembled per style by bpsc_pg_assemble().
						$bpsc_pg_parts = [
							'has_media'  => $bpsc_pg_has_media,
							'media_link' => '',
							'badges'     => '',
							'cat'        => '',
							'title'      => '',
							'rating'     => '',
							'excerpt'    => '',
							'price'      => '',
							'actions'    => '',
						];
						if ( $bpsc_pg_has_media ) {
							$bpsc_pg_parts['media_link'] = '<a class="bpsc-pg-media-link" href="' . esc_url( $bpsc_pg_link ) . '" tabindex="-1" aria-hidden="true">'
								. ( '' !== $bpsc_pg_img ? $bpsc_pg_img . $bpsc_pg_hover : '<span class="bpsc-pg-ph">' . esc_html( function_exists( 'mb_substr' ) ? mb_substr( trim( $bpsc_pg_name ), 0, 1 ) : substr( trim( $bpsc_pg_name ), 0, 1 ) ) . '</span>' )
								. '</a>';
						}
						if ( $bpsc_pg_show_sale || $bpsc_pg_show_oos ) {
							$bpsc_pg_parts['badges'] = '<div class="bpsc-pg-badges">'
								. ( $bpsc_pg_show_sale ? '<span class="bpsc-pg-badge bpsc-pg-badge-sale">' . esc_html( bpsc_pg_sale_label( $bpsc_pg_product, $bpsc_pg_mode, $bpsc_pg_sale_text ) ) . '</span>' : '' )
								. ( $bpsc_pg_show_oos ? '<span class="bpsc-pg-badge bpsc-pg-badge-oos">' . esc_html( $bpsc_pg_oos_text ) . '</span>' : '' )
								. '</div>';
						}
						if ( $bpsc_pg_cat && ! is_wp_error( $bpsc_pg_cat_link ) ) {
							$bpsc_pg_parts['cat'] = '<div class="bpsc-pg-cats"><a class="bpsc-pg-cat" href="' . esc_url( $bpsc_pg_cat_link ) . '">' . esc_html( $bpsc_pg_cat->name ) . '</a></div>';
						}
						if ( $bpsc_pg_on( 'isTitle' ) ) {
							$bpsc_pg_parts['title'] = '<' . $bpsc_pg_t . ' class="bpsc-pg-title"><a href="' . esc_url( $bpsc_pg_link ) . '">' . esc_html( $bpsc_pg_name ) . '</a></' . $bpsc_pg_t . '>';
						}
						if ( $bpsc_pg_show_rating ) {
							$bpsc_pg_reviews = (int) $bpsc_pg_product->get_review_count();
							/* translators: %s: average rating. */
							$bpsc_pg_rate_label     = sprintf( __( 'Rated %s out of 5', 'section-collection' ), (string) round( $bpsc_pg_avg, 2 ) );
							$bpsc_pg_parts['rating'] = '<div class="bpsc-pg-rating"><span class="bpsc-pg-stars" role="img" aria-label="' . esc_attr( $bpsc_pg_rate_label ) . '"><span class="bpsc-pg-stars-fill" style="width:' . esc_attr( (string) min( 100, ( $bpsc_pg_avg / 5 ) * 100 ) ) . '%"></span></span>'
								. ( $bpsc_pg_reviews > 0 ? '<span class="bpsc-pg-rating-count">(' . esc_html( (string) $bpsc_pg_reviews ) . ')</span>' : '' ) . '</div>';
						}
						if ( '' !== $bpsc_pg_excerpt ) {
							$bpsc_pg_parts['excerpt'] = '<p class="bpsc-pg-excerpt">' . esc_html( $bpsc_pg_excerpt ) . '</p>';
						}
						if ( $bpsc_pg_on( 'isPrice' ) && '' !== $bpsc_pg_product->get_price_html() ) {
							$bpsc_pg_parts['price'] = '<div class="bpsc-pg-price">' . wp_kses_post( $bpsc_pg_product->get_price_html() ) . '</div>';
						}
						if ( $bpsc_pg_btn ) {
							$bpsc_pg_attr_html = '';
							foreach ( (array) $bpsc_pg_btn['attributes'] as $bpsc_pg_an => $bpsc_pg_av ) {
								if ( '' !== (string) $bpsc_pg_av ) {
									$bpsc_pg_attr_html .= ' ' . esc_attr( $bpsc_pg_an ) . '="' . esc_attr( (string) $bpsc_pg_av ) . '"';
								}
							}
							$bpsc_pg_parts['actions'] = '<div class="bpsc-pg-actions"><a href="' . esc_url( $bpsc_pg_product->add_to_cart_url() ) . '" data-quantity="' . esc_attr( (string) $bpsc_pg_btn['quantity'] ) . '" class="' . esc_attr( $bpsc_pg_btn['class'] ) . '"' . $bpsc_pg_attr_html . '><span class="bpsc-pg-btn-text">' . esc_html( $bpsc_pg_product->add_to_cart_text() ) . '</span>' . bpsc_pg_icon( 'cart' ) . bpsc_pg_icon( 'arrow' ) . '</a></div>';
						}
						$bpsc_pg_comp = [ 'style-1' => 'studio', 'style-2' => 'editorial', 'style-3' => 'overlay', 'style-5' => 'market' ];
						$bpsc_pg_comp = isset( $bpsc_pg_comp[ $bpsc_pg_theme ] ) ? $bpsc_pg_comp[ $bpsc_pg_theme ] : 'plain';
						?>
						<article class="<?php echo esc_attr( $bpsc_pg_card_class ); ?>"><?php echo bpsc_pg_assemble( $bpsc_pg_comp, $bpsc_pg_parts ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- every part is escaped where it is built above. ?></article>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>

			<?php if ( $bpsc_pg_show_foot ) : ?>
				<div class="bpsc-pg-foot">
					<a class="bpsc-pg-more" href="<?php echo esc_url( $bpsc_pg_foot_url ); ?>"<?php echo $bpsc_pg_foot_new ? ' target="_blank" rel="noopener noreferrer"' : ''; ?>><?php echo esc_html( $bpsc_pg_foot_text ); ?></a>
				</div>
			<?php endif; ?>
		</div>
	</<?php echo esc_attr( $bpsc_pg_tag ); ?>>
</div>
<?php
// WooCommerce's AJAX add to cart script (button loading / added states, "View cart" link, mini-cart refresh).
if ( $bpsc_pg_need_ajax ) {
	if ( ! wp_script_is( 'wc-add-to-cart', 'registered' ) && class_exists( 'WC_Frontend_Scripts' ) ) {
		WC_Frontend_Scripts::load_scripts();
	}
	wp_enqueue_script( 'wc-add-to-cart' );
	if ( wp_script_is( 'wc-cart-fragments', 'registered' ) ) {
		wp_enqueue_script( 'wc-cart-fragments' );
	}
}
