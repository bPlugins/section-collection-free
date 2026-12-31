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

require_once BPSC_DIR_PATH . 'includes/blocks/gallery-section-helpers.php';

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
$bpsc_gl_img_tags = [
	'img'  => [
		'src'           => true,
		'srcset'        => true,
		'sizes'         => true,
		'alt'           => true,
		'class'         => true,
		'width'         => true,
		'height'        => true,
		'loading'       => true,
		'decoding'      => true,
		'fetchpriority' => true,
		'title'         => true,
	],
	'span' => [ 'class' => true ],
];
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
	<<?php echo esc_attr( $bpsc_gl_tag ); ?> id="<?php echo esc_attr( $bpsc_gl_wrap_id ); ?>" class="<?php echo esc_attr( implode( ' ', $bpsc_gl_classes ) ); ?>" style="<?php echo esc_attr( $bpsc_gl_style ); ?>" data-bpsc-gl="<?php echo esc_attr( bpsc_data_json( $bpsc_gl_opts ) ); ?>"<?php echo '' !== $bpsc_gl_aria ? ' aria-label="' . esc_attr( $bpsc_gl_aria ) . '"' : ''; ?>>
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
						<p class="bpsc-gl-desc"><?php echo wp_kses( $bpsc_gl_desc, bpsc_gl_desc_tags(), [ 'http', 'https', 'mailto', 'tel' ] ); ?></p>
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
						<figure class="<?php echo esc_attr( $bpsc_gl_item_classes ); ?>" data-cats="<?php echo esc_attr( implode( ' ', array_keys( $bpsc_gl_it['cats'] ) ) ); ?>" style="--bpsc-gl-r:<?php echo esc_attr( round( $bpsc_gl_it['ratio'], 4 ) . ';' . ( $bpsc_gl_is_fill ? $bpsc_gl_fill_attr : '' ) ); ?>"<?php echo $bpsc_gl_paged && $bpsc_gl_i >= $bpsc_gl_per ? ' hidden' : ''; ?>>
							<?php if ( 'lightbox' === $bpsc_gl_click ) : ?>
								<a class="bpsc-gl-link" href="<?php echo esc_url( $bpsc_gl_it['full'] ); ?>" aria-haspopup="dialog"<?php echo '' !== $bpsc_gl_it['srcset'] ? ' data-srcset="' . esc_attr( $bpsc_gl_it['srcset'] ) . '"' : ''; ?> data-caption="<?php echo esc_attr( $bpsc_gl_it['caption'] ); ?>">
									<?php echo wp_kses( $bpsc_gl_media, $bpsc_gl_img_tags ); ?>
								</a>
							<?php elseif ( 'link' === $bpsc_gl_click && '' !== $bpsc_gl_it['link'] ) : ?>
								<a class="bpsc-gl-link" href="<?php echo esc_url( $bpsc_gl_it['link'] ); ?>"<?php echo $bpsc_gl_new ? ' target="_blank" rel="noopener noreferrer"' : ''; ?>>
									<?php echo wp_kses( $bpsc_gl_media, $bpsc_gl_img_tags ); ?>
								</a>
							<?php else : ?>
								<div class="bpsc-gl-link">
									<?php echo wp_kses( $bpsc_gl_media, $bpsc_gl_img_tags ); ?>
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
