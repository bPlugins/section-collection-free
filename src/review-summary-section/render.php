<?php
/**
 * Review Summary Section - server-side render.
 *
 * The average, the star bars and every review are printed by PHP, so search
 * engines and visitors without JavaScript see them all. Visual values are
 * serialised as --bpsc-rs-* custom properties on the inner wrapper only (never
 * on the block root); every rule lives in style.scss. Filtering by stars and
 * "Show more" are progressive enhancements in view.js.
 *
 * The markup here and in Components/Common/ReviewSummary.js must stay identical.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once BPSC_DIR_PATH . 'includes/blocks/review-summary-section-helpers.php';

$bpsc_rs_a       = is_array( $attributes ) ? $attributes : [];
$bpsc_rs_theme   = bpsc_rs_get( bpsc_rs_get( $bpsc_rs_a, 'themeStyle', [] ), 'theme', 'style-1' );
$bpsc_rs_theme   = in_array( $bpsc_rs_theme, [ 'style-1', 'style-2', 'style-3', 'style-4', 'style-5' ], true ) ? $bpsc_rs_theme : 'style-1';
$bpsc_rs_layout  = bpsc_rs_get( $bpsc_rs_a, 'layout', [] );
$bpsc_rs_els     = bpsc_rs_get( $bpsc_rs_a, 'elements', [] );
$bpsc_rs_content = bpsc_rs_get( $bpsc_rs_a, 'content', [] );
$bpsc_rs_sum_raw = bpsc_rs_get( $bpsc_rs_a, 'summary', [] );
$bpsc_rs_on      = static function ( $key ) use ( $bpsc_rs_els ) {
	return ! empty( $bpsc_rs_els[ $key ] );
};
$bpsc_rs_text    = static function ( $key ) use ( $bpsc_rs_content ) {
	return bpsc_rs_plain( bpsc_rs_get( $bpsc_rs_content, $key, '' ) );
};

// Whitelists.
$bpsc_rs_tag    = bpsc_rs_get( $bpsc_rs_a, 'sectionTag', 'section' );
$bpsc_rs_tag    = in_array( $bpsc_rs_tag, [ 'section', 'div' ], true ) ? $bpsc_rs_tag : 'section';
$bpsc_rs_h      = bpsc_rs_get( $bpsc_rs_content, 'headingTag', 'h2' );
$bpsc_rs_h      = in_array( $bpsc_rs_h, [ 'h1', 'h2', 'h3' ], true ) ? $bpsc_rs_h : 'h2';
$bpsc_rs_title  = 'h' . min( 6, (int) substr( $bpsc_rs_h, 1 ) + 1 );
$bpsc_rs_type   = bpsc_rs_get( $bpsc_rs_layout, 'type', 'split' );
$bpsc_rs_type   = in_array( $bpsc_rs_type, [ 'split', 'stack', 'strip', 'dashboard' ], true ) ? $bpsc_rs_type : 'split';
$bpsc_rs_design = 'quote' === bpsc_rs_get( $bpsc_rs_layout, 'cardDesign', 'card' ) ? 'quote' : 'card';
$bpsc_rs_align  = 'left' === bpsc_rs_get( $bpsc_rs_layout, 'headAlign', 'center' ) ? 'left' : 'center';
$bpsc_rs_barval = bpsc_rs_get( $bpsc_rs_sum_raw, 'barValue', 'percent' );
$bpsc_rs_barval = in_array( $bpsc_rs_barval, [ 'percent', 'count', 'none' ], true ) ? $bpsc_rs_barval : 'percent';
$bpsc_rs_per    = bpsc_rs_int( bpsc_rs_get( $bpsc_rs_content, 'perPage', 6 ), 1, 60, 6 );

$bpsc_rs_stats = bpsc_rs_summary( $bpsc_rs_sum_raw );

// Reviews with a name or a text only.
$bpsc_rs_reviews = [];
if ( $bpsc_rs_on( 'isReviews' ) ) {
	foreach ( (array) bpsc_rs_get( $bpsc_rs_a, 'reviews', [] ) as $bpsc_rs_raw ) {
		$bpsc_rs_name = bpsc_rs_plain( bpsc_rs_get( $bpsc_rs_raw, 'name' ) );
		$bpsc_rs_body = bpsc_rs_plain( bpsc_rs_get( $bpsc_rs_raw, 'text' ) );
		if ( '' === $bpsc_rs_name && '' === $bpsc_rs_body ) {
			continue;
		}
		$bpsc_rs_avatar = bpsc_rs_get( $bpsc_rs_raw, 'avatar', [] );
		$bpsc_rs_reviews[] = [
			'name'     => $bpsc_rs_name,
			'text'     => $bpsc_rs_body,
			'meta'     => bpsc_rs_plain( bpsc_rs_get( $bpsc_rs_raw, 'meta' ) ),
			'date'     => bpsc_rs_plain( bpsc_rs_get( $bpsc_rs_raw, 'date' ) ),
			'title'    => bpsc_rs_plain( bpsc_rs_get( $bpsc_rs_raw, 'title' ) ),
			'source'   => bpsc_rs_plain( bpsc_rs_get( $bpsc_rs_raw, 'source' ) ),
			'verified' => ! empty( $bpsc_rs_raw['verified'] ),
			'rating'   => max( 1, min( 5, (int) round( bpsc_rs_num( bpsc_rs_get( $bpsc_rs_raw, 'rating', 5 ), 5 ) ) ) ),
			'id'       => (int) bpsc_rs_get( $bpsc_rs_avatar, 'id', 0 ),
			'url'      => bpsc_rs_url( bpsc_rs_get( $bpsc_rs_avatar, 'url', '' ) ),
		];
	}
}
$bpsc_rs_count      = count( $bpsc_rs_reviews );
$bpsc_rs_can_filter = $bpsc_rs_on( 'isFilter' ) && $bpsc_rs_count > 0;
$bpsc_rs_paged      = $bpsc_rs_on( 'isLoadMore' ) && $bpsc_rs_count > $bpsc_rs_per;

$bpsc_rs_aspects = [];
if ( $bpsc_rs_on( 'isAspects' ) ) {
	foreach ( (array) bpsc_rs_get( $bpsc_rs_a, 'aspects', [] ) as $bpsc_rs_raw ) {
		$bpsc_rs_label = bpsc_rs_plain( bpsc_rs_get( $bpsc_rs_raw, 'label' ) );
		if ( '' !== $bpsc_rs_label ) {
			$bpsc_rs_aspects[] = [
				'label' => $bpsc_rs_label,
				'score' => bpsc_rs_get( $bpsc_rs_raw, 'score', 0 ),
			];
		}
	}
}

$bpsc_rs_platforms = [];
if ( $bpsc_rs_on( 'isPlatforms' ) ) {
	foreach ( (array) bpsc_rs_get( $bpsc_rs_a, 'platforms', [] ) as $bpsc_rs_raw ) {
		$bpsc_rs_pname = bpsc_rs_plain( bpsc_rs_get( $bpsc_rs_raw, 'name' ) );
		if ( '' !== $bpsc_rs_pname ) {
			$bpsc_rs_platforms[] = [
				'name'  => $bpsc_rs_pname,
				'score' => bpsc_rs_get( $bpsc_rs_raw, 'score', 0 ),
				'count' => bpsc_rs_plain( bpsc_rs_get( $bpsc_rs_raw, 'count' ) ),
				'url'   => trim( (string) bpsc_rs_get( $bpsc_rs_raw, 'url', '' ) ),
			];
		}
	}
}

$bpsc_rs_btn_text  = $bpsc_rs_on( 'isButton' ) ? $bpsc_rs_text( 'btnText' ) : '';
$bpsc_rs_link_text = $bpsc_rs_on( 'isLink' ) ? $bpsc_rs_text( 'linkText' ) : '';

// Custom properties (twin of getVars() in utils/vars.js).
$bpsc_rs_vars = [];
$bpsc_rs_cols = bpsc_rs_get( $bpsc_rs_layout, 'columns', [] );
$bpsc_rs_cd   = bpsc_rs_int( bpsc_rs_get( $bpsc_rs_cols, 'desktop', '' ), 1, 4, 'split' === $bpsc_rs_type ? 2 : 3 );
$bpsc_rs_ct   = bpsc_rs_int( bpsc_rs_get( $bpsc_rs_cols, 'tablet', '' ), 1, 3, min( $bpsc_rs_cd, 2 ) );
$bpsc_rs_cm   = bpsc_rs_int( bpsc_rs_get( $bpsc_rs_cols, 'mobile', '' ), 1, 2, 1 );
$bpsc_rs_vars['--bpsc-rs-cols-d'] = (string) $bpsc_rs_cd;
$bpsc_rs_vars['--bpsc-rs-cols-t'] = (string) $bpsc_rs_ct;
$bpsc_rs_vars['--bpsc-rs-cols-m'] = (string) $bpsc_rs_cm;
foreach ( bpsc_rs_dim_vars( 'gap', bpsc_rs_get( $bpsc_rs_layout, 'gap', [] ), '20px' ) as $bpsc_rs_k => $bpsc_rs_v ) {
	$bpsc_rs_vars[ "--bpsc-rs-{$bpsc_rs_k}" ] = $bpsc_rs_v;
}
foreach ( bpsc_rs_dim_vars( 'maxw', bpsc_rs_get( $bpsc_rs_layout, 'contentMaxWidth', [] ), '1200px' ) as $bpsc_rs_k => $bpsc_rs_v ) {
	$bpsc_rs_vars[ "--bpsc-rs-{$bpsc_rs_k}" ] = $bpsc_rs_v;
}
foreach ( [ 'pad' => 'sectionPadding', 'margin' => 'sectionMargin' ] as $bpsc_rs_k => $bpsc_rs_attr ) {
	foreach ( bpsc_rs_box_vars( "--bpsc-rs-{$bpsc_rs_k}", bpsc_rs_get( $bpsc_rs_a, $bpsc_rs_attr, [] ) ) as $bpsc_rs_name => $bpsc_rs_v ) {
		$bpsc_rs_vars[ $bpsc_rs_name ] = $bpsc_rs_v;
	}
}
$bpsc_rs_vars['--bpsc-rs-accent'] = bpsc_rs_color( bpsc_rs_get( $bpsc_rs_a, 'accent' ) );

// Section background (bpl-tools Background control) is printed as a scoped rule, see the markup.
$bpsc_rs_wrap_id = wp_unique_id( 'bpsc-rs-' );
$bpsc_rs_bg_css  = bpsc_rs_background_css( bpsc_rs_get( $bpsc_rs_a, 'background', [] ) );

$bpsc_rs_text_styles = [
	'eb' => 'eyebrowStyle',
	'he' => 'headingStyle',
	'de' => 'descStyle',
	'sc' => 'scoreStyle',
	'nm' => 'nameStyle',
	'tx' => 'textStyle',
	'mt' => 'metaStyle',
];
foreach ( $bpsc_rs_text_styles as $bpsc_rs_k => $bpsc_rs_attr ) {
	$bpsc_rs_vars[ "--bpsc-rs-{$bpsc_rs_k}-color" ] = bpsc_rs_color( bpsc_rs_get( bpsc_rs_get( $bpsc_rs_a, $bpsc_rs_attr, [] ), 'color' ) );
}

$bpsc_rs_st = bpsc_rs_get( $bpsc_rs_a, 'starStyle', [] );
$bpsc_rs_br = bpsc_rs_get( $bpsc_rs_a, 'barStyle', [] );
$bpsc_rs_vars['--bpsc-rs-star']       = bpsc_rs_color( bpsc_rs_get( $bpsc_rs_st, 'color' ) );
$bpsc_rs_vars['--bpsc-rs-star-empty'] = bpsc_rs_color( bpsc_rs_get( $bpsc_rs_st, 'emptyColor' ) );
$bpsc_rs_vars['--bpsc-rs-bar']        = bpsc_rs_color( bpsc_rs_get( $bpsc_rs_br, 'color' ) );
$bpsc_rs_vars['--bpsc-rs-bar-track']  = bpsc_rs_color( bpsc_rs_get( $bpsc_rs_br, 'track' ) );
$bpsc_rs_vars['--bpsc-rs-bar-h']      = bpsc_rs_int( bpsc_rs_get( $bpsc_rs_br, 'height', 8 ), 2, 24, 8 ) . 'px';
$bpsc_rs_vars['--bpsc-rs-bar-r']      = bpsc_rs_int( bpsc_rs_get( $bpsc_rs_br, 'radius', 99 ), 0, 99, 99 ) . 'px';

foreach ( [ 'pn' => [ 'panel', 18 ], 'cd' => [ 'card', 16 ] ] as $bpsc_rs_k => $bpsc_rs_def ) {
	$bpsc_rs_box    = bpsc_rs_get( $bpsc_rs_a, $bpsc_rs_def[0], [] );
	$bpsc_rs_border = bpsc_rs_get( $bpsc_rs_box, 'border', [] );
	$bpsc_rs_bstyle = bpsc_rs_get( $bpsc_rs_border, 'style', 'solid' );
	$bpsc_rs_vars[ "--bpsc-rs-{$bpsc_rs_k}-bg" ]     = bpsc_rs_color( bpsc_rs_get( $bpsc_rs_box, 'bg' ) );
	$bpsc_rs_vars[ "--bpsc-rs-{$bpsc_rs_k}-radius" ] = bpsc_rs_int( bpsc_rs_get( $bpsc_rs_box, 'radius', $bpsc_rs_def[1] ), 0, 60, $bpsc_rs_def[1] ) . 'px';
	$bpsc_rs_vars[ "--bpsc-rs-{$bpsc_rs_k}-shadow" ] = bpsc_rs_shadow( bpsc_rs_get( $bpsc_rs_box, 'shadow', 'none' ) );
	$bpsc_rs_vars[ "--bpsc-rs-{$bpsc_rs_k}-bw" ]     = bpsc_rs_int( bpsc_rs_get( $bpsc_rs_border, 'width', 0 ), 0, 12, 0 ) . 'px';
	$bpsc_rs_vars[ "--bpsc-rs-{$bpsc_rs_k}-bs" ]     = in_array( $bpsc_rs_bstyle, [ 'solid', 'dashed', 'dotted' ], true ) ? $bpsc_rs_bstyle : 'solid';
	$bpsc_rs_vars[ "--bpsc-rs-{$bpsc_rs_k}-bc" ]     = bpsc_rs_color( bpsc_rs_get( $bpsc_rs_border, 'color' ) );
}

$bpsc_rs_bt = bpsc_rs_get( $bpsc_rs_a, 'buttonStyle', [] );
$bpsc_rs_vars['--bpsc-rs-bt-bg']     = bpsc_rs_color( bpsc_rs_get( $bpsc_rs_bt, 'bg' ) );
$bpsc_rs_vars['--bpsc-rs-bt-color']  = bpsc_rs_color( bpsc_rs_get( $bpsc_rs_bt, 'color' ) );
$bpsc_rs_vars['--bpsc-rs-bt-hbg']    = bpsc_rs_color( bpsc_rs_get( $bpsc_rs_bt, 'hoverBg' ) );
$bpsc_rs_vars['--bpsc-rs-bt-hcolor'] = bpsc_rs_color( bpsc_rs_get( $bpsc_rs_bt, 'hoverColor' ) );
$bpsc_rs_vars['--bpsc-rs-bt-radius'] = bpsc_rs_int( bpsc_rs_get( $bpsc_rs_bt, 'radius', 10 ), 0, 60, 10 ) . 'px';
foreach ( bpsc_rs_box_vars( '--bpsc-rs-bt-pad', bpsc_rs_get( $bpsc_rs_bt, 'padding', [] ) ) as $bpsc_rs_name => $bpsc_rs_v ) {
	$bpsc_rs_vars[ $bpsc_rs_name ] = $bpsc_rs_v;
}

foreach ( [ 'eb' => 'eyebrowStyle', 'he' => 'headingStyle', 'de' => 'descStyle', 'sc' => 'scoreStyle', 'nm' => 'nameStyle', 'tx' => 'textStyle', 'bt' => 'buttonStyle' ] as $bpsc_rs_k => $bpsc_rs_attr ) {
	$bpsc_rs_vars = array_merge( $bpsc_rs_vars, bpsc_rs_typo_vars( $bpsc_rs_k, bpsc_rs_get( bpsc_rs_get( $bpsc_rs_a, $bpsc_rs_attr, [] ), 'typo', [] ) ) );
}

$bpsc_rs_style = '';
foreach ( $bpsc_rs_vars as $bpsc_rs_name => $bpsc_rs_val ) {
	if ( '' !== $bpsc_rs_val && null !== $bpsc_rs_val ) {
		$bpsc_rs_style .= $bpsc_rs_name . ':' . $bpsc_rs_val . ';';
	}
}

// Wrapper classes.
$bpsc_rs_classes = [
	'bpsc-rs-wrap',
	'bpsc-rs-' . $bpsc_rs_theme,
	'bpsc-rs-layout-' . $bpsc_rs_type,
	'bpsc-rs-head-' . $bpsc_rs_align,
	'bpsc-rs-design-' . $bpsc_rs_design,
];
if ( ! empty( $bpsc_rs_layout['masonry'] ) ) {
	$bpsc_rs_classes[] = 'bpsc-rs-masonry';
}
if ( ! $bpsc_rs_count ) {
	$bpsc_rs_classes[] = 'bpsc-rs-no-reviews';
}
if ( $bpsc_rs_aspects ) {
	$bpsc_rs_classes[] = 'bpsc-rs-has-aspects';
}

// Options for view.js (filter + "Show more").
$bpsc_rs_opts = [
	'per'  => $bpsc_rs_on( 'isLoadMore' ) ? $bpsc_rs_per : 0,
	'note' => $bpsc_rs_text( 'filterNote' ),
	'all'  => '' !== $bpsc_rs_text( 'showAll' ) ? $bpsc_rs_text( 'showAll' ) : __( 'Show all', 'section-collection' ),
];

// aria-label is only valid on landmark elements, not on a plain div.
$bpsc_rs_aria = isset( $bpsc_rs_a['ariaLabel'] ) && 'div' !== $bpsc_rs_tag ? bpsc_rs_plain( $bpsc_rs_a['ariaLabel'] ) : '';

// Header text.
$bpsc_rs_eyebrow  = $bpsc_rs_on( 'isEyebrow' ) ? $bpsc_rs_text( 'eyebrow' ) : '';
$bpsc_rs_heading  = $bpsc_rs_on( 'isHeading' ) ? $bpsc_rs_text( 'heading' ) : '';
$bpsc_rs_desc     = $bpsc_rs_on( 'isDesc' ) ? bpsc_rs_desc_html( bpsc_rs_get( $bpsc_rs_content, 'desc' ) ) : '';
$bpsc_rs_has_head = '' !== $bpsc_rs_eyebrow || '' !== $bpsc_rs_heading || '' !== trim( wp_strip_all_tags( $bpsc_rs_desc ) );

$bpsc_rs_based     = $bpsc_rs_text( 'basedOn' );
$bpsc_rs_recommend = $bpsc_rs_on( 'isRecommend' ) ? $bpsc_rs_text( 'recommend' ) : '';
$bpsc_rs_more_text = $bpsc_rs_text( 'loadMoreText' );
if ( '' === $bpsc_rs_more_text ) {
	$bpsc_rs_more_text = __( 'Show more reviews', 'section-collection' );
}
$bpsc_rs_verified = $bpsc_rs_on( 'isVerified' ) ? $bpsc_rs_text( 'verifiedText' ) : '';
$bpsc_rs_list_id  = wp_unique_id( 'bpsc-rs-list-' );
$bpsc_rs_has_side = $bpsc_rs_platforms || '' !== $bpsc_rs_btn_text || '' !== $bpsc_rs_link_text;
$bpsc_rs_check    = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6 11-11-1.4-1.4z"/></svg>';
$bpsc_rs_svg_kses = [
	'svg'  => [
		'class'       => true,
		'viewbox'     => true,
		'aria-hidden' => true,
		'focusable'   => true,
	],
	'path' => [
		'd'         => true,
		'transform' => true,
	],
	'span' => [
		'class'      => true,
		'role'       => true,
		'aria-label' => true,
		'style'      => true,
	],
];
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>>
	<?php if ( '' !== $bpsc_rs_bg_css ) : ?>
		<style><?php echo '#' . esc_attr( $bpsc_rs_wrap_id ) . '{' . wp_strip_all_tags( $bpsc_rs_bg_css ) . '}'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- every value is validated in bpsc_rs_background_css(); tags stripped. ?></style>
	<?php endif; ?>
	<<?php echo esc_attr( $bpsc_rs_tag ); ?> id="<?php echo esc_attr( $bpsc_rs_wrap_id ); ?>" class="<?php echo esc_attr( implode( ' ', $bpsc_rs_classes ) ); ?>" style="<?php echo esc_attr( $bpsc_rs_style ); ?>" data-bpsc-rs="<?php echo esc_attr( wp_json_encode( $bpsc_rs_opts ) ); ?>"<?php echo '' !== $bpsc_rs_aria ? ' aria-label="' . esc_attr( $bpsc_rs_aria ) . '"' : ''; ?>>
		<div class="bpsc-rs-inner">
			<?php if ( $bpsc_rs_has_head ) : ?>
				<div class="bpsc-rs-head">
					<?php if ( '' !== $bpsc_rs_eyebrow ) : ?>
						<p class="bpsc-rs-eyebrow"><?php echo esc_html( $bpsc_rs_eyebrow ); ?></p>
					<?php endif; ?>
					<?php if ( '' !== $bpsc_rs_heading ) : ?>
						<<?php echo esc_attr( $bpsc_rs_h ); ?> class="bpsc-rs-heading"><?php echo esc_html( $bpsc_rs_heading ); ?></<?php echo esc_attr( $bpsc_rs_h ); ?>>
					<?php endif; ?>
					<?php if ( '' !== trim( wp_strip_all_tags( $bpsc_rs_desc ) ) ) : ?>
						<p class="bpsc-rs-desc"><?php echo wp_kses( $bpsc_rs_desc, bpsc_rs_desc_tags(), [ 'http', 'https', 'mailto', 'tel' ] ); ?></p>
					<?php endif; ?>
				</div>
			<?php endif; ?>

			<div class="bpsc-rs-body">
				<div class="bpsc-rs-summary">
					<div class="bpsc-rs-score-box">
						<p class="bpsc-rs-score"><span class="bpsc-rs-score-num"><?php echo esc_html( bpsc_rs_fmt_score( $bpsc_rs_stats['average'] ) ); ?></span><span class="bpsc-rs-score-max">/5</span></p>
						<?php echo wp_kses( bpsc_rs_stars( $bpsc_rs_stats['average'], 'bpsc-rs-stars-lg' ), $bpsc_rs_svg_kses ); ?>
						<?php if ( '' !== $bpsc_rs_based ) : ?>
							<p class="bpsc-rs-based"><?php echo esc_html( bpsc_rs_fill( $bpsc_rs_based, number_format_i18n( $bpsc_rs_stats['total'] ) ) ); ?></p>
						<?php endif; ?>
						<?php if ( '' !== $bpsc_rs_recommend ) : ?>
							<p class="bpsc-rs-recommend"><?php echo esc_html( bpsc_rs_fill( $bpsc_rs_recommend, bpsc_rs_int( bpsc_rs_get( $bpsc_rs_sum_raw, 'recommend', 0 ), 0, 100, 0 ) ) ); ?></p>
						<?php endif; ?>
					</div>

					<div class="bpsc-rs-bars"<?php echo $bpsc_rs_can_filter ? ' role="group" aria-label="' . esc_attr__( 'Filter reviews by rating', 'section-collection' ) . '"' : ''; ?>>
						<?php foreach ( $bpsc_rs_stats['stars'] as $bpsc_rs_s ) : ?>
							<?php if ( $bpsc_rs_can_filter ) : ?>
								<button type="button" class="bpsc-rs-bar" data-star="<?php echo esc_attr( $bpsc_rs_s['star'] ); ?>" aria-pressed="false" aria-controls="<?php echo esc_attr( $bpsc_rs_list_id ); ?>">
							<?php else : ?>
								<div class="bpsc-rs-bar">
							<?php endif; ?>
								<span class="bpsc-rs-bar-label"><?php echo esc_html( $bpsc_rs_s['star'] ); ?><?php echo wp_kses( bpsc_rs_star(), $bpsc_rs_svg_kses ); ?><span class="bpsc-rs-sr"><?php echo 1 === $bpsc_rs_s['star'] ? esc_html__( 'star', 'section-collection' ) : esc_html__( 'stars', 'section-collection' ); ?></span></span>
								<span class="bpsc-rs-bar-track" aria-hidden="true"><span class="bpsc-rs-bar-fill" style="width:<?php echo esc_attr( $bpsc_rs_s['percent'] ); ?>%"></span></span>
								<?php if ( 'none' !== $bpsc_rs_barval ) : ?>
									<span class="bpsc-rs-bar-value"><?php echo esc_html( 'count' === $bpsc_rs_barval ? number_format_i18n( $bpsc_rs_s['count'] ) : $bpsc_rs_s['percent'] . '%' ); ?></span>
								<?php endif; ?>
							<?php echo $bpsc_rs_can_filter ? '</button>' : '</div>'; ?>
						<?php endforeach; ?>
					</div>

					<?php if ( $bpsc_rs_aspects ) : ?>
						<ul class="bpsc-rs-aspects">
							<?php foreach ( $bpsc_rs_aspects as $bpsc_rs_as ) : ?>
								<li class="bpsc-rs-aspect">
									<span class="bpsc-rs-aspect-label"><?php echo esc_html( $bpsc_rs_as['label'] ); ?></span>
									<span class="bpsc-rs-aspect-track" aria-hidden="true"><span class="bpsc-rs-aspect-fill" style="width:<?php echo esc_attr( bpsc_rs_star_percent( $bpsc_rs_as['score'] ) ); ?>%"></span></span>
									<span class="bpsc-rs-aspect-score"><?php echo esc_html( bpsc_rs_fmt_score( $bpsc_rs_as['score'] ) ); ?></span>
								</li>
							<?php endforeach; ?>
						</ul>
					<?php endif; ?>

					<?php if ( $bpsc_rs_has_side ) : ?>
						<div class="bpsc-rs-side">
							<?php if ( $bpsc_rs_platforms ) : ?>
								<ul class="bpsc-rs-platforms">
									<?php foreach ( $bpsc_rs_platforms as $bpsc_rs_p ) : ?>
										<?php
										$bpsc_rs_p_inner = '<span class="bpsc-rs-platform-name">' . esc_html( $bpsc_rs_p['name'] ) . '</span>'
											. '<span class="bpsc-rs-platform-score">' . bpsc_rs_star() . esc_html( bpsc_rs_fmt_score( $bpsc_rs_p['score'] ) ) . '</span>'
											. ( '' !== $bpsc_rs_p['count'] ? '<span class="bpsc-rs-platform-count">' . esc_html( $bpsc_rs_p['count'] ) . '</span>' : '' );
										?>
										<li>
											<?php if ( '' !== $bpsc_rs_p['url'] ) : ?>
												<a class="bpsc-rs-platform" href="<?php echo esc_url( $bpsc_rs_p['url'] ); ?>" target="_blank" rel="noopener noreferrer"><?php echo wp_kses( $bpsc_rs_p_inner, $bpsc_rs_svg_kses ); ?></a>
											<?php else : ?>
												<span class="bpsc-rs-platform"><?php echo wp_kses( $bpsc_rs_p_inner, $bpsc_rs_svg_kses ); ?></span>
											<?php endif; ?>
										</li>
									<?php endforeach; ?>
								</ul>
							<?php endif; ?>
							<?php if ( '' !== $bpsc_rs_btn_text || '' !== $bpsc_rs_link_text ) : ?>
								<div class="bpsc-rs-actions">
									<?php if ( '' !== $bpsc_rs_btn_text ) : ?>
										<a class="bpsc-rs-btn" href="<?php echo esc_url( bpsc_rs_href( bpsc_rs_get( $bpsc_rs_content, 'btnUrl' ) ) ); ?>"<?php echo ! empty( $bpsc_rs_content['btnNewTab'] ) ? ' target="_blank" rel="noopener noreferrer"' : ''; ?>><?php echo esc_html( $bpsc_rs_btn_text ); ?></a>
									<?php endif; ?>
									<?php if ( '' !== $bpsc_rs_link_text ) : ?>
										<a class="bpsc-rs-link" href="<?php echo esc_url( bpsc_rs_href( bpsc_rs_get( $bpsc_rs_content, 'linkUrl' ) ) ); ?>"<?php echo ! empty( $bpsc_rs_content['linkNewTab'] ) ? ' target="_blank" rel="noopener noreferrer"' : ''; ?>><?php echo esc_html( $bpsc_rs_link_text ); ?></a>
									<?php endif; ?>
								</div>
							<?php endif; ?>
						</div>
					<?php endif; ?>
				</div>

				<?php if ( $bpsc_rs_count ) : ?>
					<div class="bpsc-rs-reviews">
						<?php if ( $bpsc_rs_can_filter ) : ?>
							<div class="bpsc-rs-filter-note" aria-live="polite"></div>
						<?php endif; ?>

						<div class="bpsc-rs-list" id="<?php echo esc_attr( $bpsc_rs_list_id ); ?>">
							<?php foreach ( $bpsc_rs_reviews as $bpsc_rs_i => $bpsc_rs_r ) : ?>
								<article class="bpsc-rs-card" data-rating="<?php echo esc_attr( $bpsc_rs_r['rating'] ); ?>"<?php echo $bpsc_rs_paged && $bpsc_rs_i >= $bpsc_rs_per ? ' hidden' : ''; ?>>
									<div class="bpsc-rs-card-top">
										<?php echo wp_kses( bpsc_rs_stars( $bpsc_rs_r['rating'], 'bpsc-rs-stars-sm' ), $bpsc_rs_svg_kses ); ?>
										<?php if ( $bpsc_rs_on( 'isDate' ) && '' !== $bpsc_rs_r['date'] ) : ?>
											<span class="bpsc-rs-date"><?php echo esc_html( $bpsc_rs_r['date'] ); ?></span>
										<?php endif; ?>
									</div>
									<?php if ( $bpsc_rs_on( 'isReviewTitle' ) && '' !== $bpsc_rs_r['title'] ) : ?>
										<<?php echo esc_attr( $bpsc_rs_title ); ?> class="bpsc-rs-title"><?php echo esc_html( $bpsc_rs_r['title'] ); ?></<?php echo esc_attr( $bpsc_rs_title ); ?>>
									<?php endif; ?>
									<?php if ( '' !== $bpsc_rs_r['text'] ) : ?>
										<p class="bpsc-rs-text"><?php echo esc_html( $bpsc_rs_r['text'] ); ?></p>
									<?php endif; ?>
									<div class="bpsc-rs-author">
										<?php if ( $bpsc_rs_on( 'isAvatar' ) ) : ?>
											<?php if ( $bpsc_rs_r['id'] > 0 && wp_attachment_is_image( $bpsc_rs_r['id'] ) ) : ?>
												<?php
												echo wp_get_attachment_image(
													$bpsc_rs_r['id'],
													'thumbnail',
													false,
													[
														'class'    => 'bpsc-rs-avatar',
														'alt'      => '',
														'loading'  => 'lazy',
														'decoding' => 'async',
													]
												);
												?>
											<?php elseif ( '' !== $bpsc_rs_r['url'] ) : ?>
												<img class="bpsc-rs-avatar" src="<?php echo esc_url( $bpsc_rs_r['url'] ); ?>" alt="" width="48" height="48" loading="lazy" decoding="async" />
											<?php else : ?>
												<span class="bpsc-rs-avatar bpsc-rs-initials" aria-hidden="true"><?php echo esc_html( bpsc_rs_initials( $bpsc_rs_r['name'] ) ); ?></span>
											<?php endif; ?>
										<?php endif; ?>
										<div class="bpsc-rs-who">
											<?php if ( '' !== $bpsc_rs_r['name'] ) : ?>
												<span class="bpsc-rs-name"><?php echo esc_html( $bpsc_rs_r['name'] ); ?></span>
											<?php endif; ?>
											<?php if ( '' !== $bpsc_rs_r['meta'] ) : ?>
												<span class="bpsc-rs-meta"><?php echo esc_html( $bpsc_rs_r['meta'] ); ?></span>
											<?php endif; ?>
										</div>
										<?php
										$bpsc_rs_show_ver = '' !== $bpsc_rs_verified && $bpsc_rs_r['verified'];
										$bpsc_rs_show_src = $bpsc_rs_on( 'isSource' ) && '' !== $bpsc_rs_r['source'];
										?>
										<?php if ( $bpsc_rs_show_ver || $bpsc_rs_show_src ) : ?>
											<div class="bpsc-rs-badges">
												<?php if ( $bpsc_rs_show_ver ) : ?>
													<span class="bpsc-rs-verified"><?php echo wp_kses( $bpsc_rs_check, $bpsc_rs_svg_kses ); ?><?php echo esc_html( $bpsc_rs_verified ); ?></span>
												<?php endif; ?>
												<?php if ( $bpsc_rs_show_src ) : ?>
													<span class="bpsc-rs-source"><?php echo esc_html( $bpsc_rs_r['source'] ); ?></span>
												<?php endif; ?>
											</div>
										<?php endif; ?>
									</div>
								</article>
							<?php endforeach; ?>
						</div>

						<?php if ( $bpsc_rs_can_filter ) : ?>
							<p class="bpsc-rs-empty" hidden><?php echo esc_html( $bpsc_rs_text( 'emptyText' ) ); ?></p>
						<?php endif; ?>

						<?php if ( $bpsc_rs_on( 'isLoadMore' ) ) : ?>
							<div class="bpsc-rs-foot"<?php echo $bpsc_rs_paged ? '' : ' hidden'; ?>>
								<button type="button" class="bpsc-rs-more" aria-controls="<?php echo esc_attr( $bpsc_rs_list_id ); ?>"><?php echo esc_html( $bpsc_rs_more_text ); ?></button>
							</div>
						<?php endif; ?>
					</div>
				<?php endif; ?>
			</div>
		</div>
	</<?php echo esc_attr( $bpsc_rs_tag ); ?>>
</div>
