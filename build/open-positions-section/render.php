<?php
/**
 * Open Positions Section — server-side render.
 *
 * Outputs a single wrapper div with data-attributes for the React
 * frontend to hydrate. No PHP-rendered HTML — React handles all output.
 *
 * Output is sanitised via wp_json_encode() + esc_attr().
 *
 * @package SectionCollection
 */

// Bail if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';

$id = wp_unique_id( 'bpscOpenPositionsSection-' );

// 2.1.3: plain-HTML copy of the Open Positions Section for crawlers (React replaces it on mount).
// Job cards: title (h3; h4 under the department headings of style 2; plain text in the style-4 table), description, chips, apply link.
$bpsc_ssr_apply = array(
	array( 'tag' => 'a', 'url' => 'applyUrl', 'text' => '/content.applyButtonLabel', 'tab' => 'applyNewTab', 'if' => array( '/elements.isApplyButton', 'applyUrl' ) ),
	array( 'tag' => 'a', 'url' => 'applyUrl', 'literal' => __( 'Apply Now', 'section-collection' ), 'tab' => 'applyNewTab', 'if' => array( '/elements.isApplyButton', 'applyUrl', '!/content.applyButtonLabel', '/themeStyle.theme=style-1|style-3' ) ),
	array( 'tag' => 'a', 'url' => 'applyUrl', 'literal' => __( 'Apply', 'section-collection' ), 'tab' => 'applyNewTab', 'if' => array( '/elements.isApplyButton', 'applyUrl', '!/content.applyButtonLabel', '/themeStyle.theme!=style-1|style-3' ) ),
);
$bpsc_ssr_chips = array(
	array( 'tag' => 'p', 'text' => 'department', 'if' => '/themeStyle.theme!=style-2' ),
	array( 'tag' => 'p', 'text' => 'location' ),
	array( 'tag' => 'p', 'text' => 'type' ),
);
$bpsc_ssr_header = array(
	array( 'tag' => 'p', 'text' => 'content.badgeText', 'if' => 'elements.isBadge' ),
	array( 'tag' => 'h2', 'text' => 'content.title', 'if' => 'elements.isTitle' ),
	array( 'tag' => 'p', 'text' => 'content.subtitle', 'if' => 'elements.isSubtitle' ),
);
$bpsc_ssr_benefits = array(
	'if'    => array( 'elements.isBenefits', 'content.showBenefits', 'themeStyle.theme!=style-4' ),
	'each'  => 'content.benefits',
	'nodes' => array(
		array( 'tag' => 'p', 'text' => 'label' ),
		array( 'tag' => 'p', 'text' => 'description' ),
	),
);
$bpsc_ssr_cta_primary   = array( 'tag' => 'a', 'url' => 'content.ctaUrl', 'text' => 'content.ctaLabel', 'tab' => 'content.ctaNewTab', 'if' => 'content.showCta' );
$bpsc_ssr_cta_secondary = array( 'tag' => 'a', 'url' => 'content.ctaSecondaryUrl', 'text' => 'content.ctaSecondaryLabel', 'tab' => 'content.ctaSecondaryNewTab', 'if' => 'elements.isSecondaryBtn' );
$bpsc_ssr_map           = array(
	array( 'nodes' => $bpsc_ssr_header ),
	$bpsc_ssr_benefits,
	// Style 5: the secondary button sits under the benefits (no showCta check there).
	array_merge( $bpsc_ssr_cta_secondary, array( 'if' => array( 'elements.isSecondaryBtn', 'themeStyle.theme=style-5' ) ) ),
	array(
		'if'    => 'themeStyle.theme!=style-2|style-4',
		'each'  => 'content.positions',
		'nodes' => array_merge( array( array( 'tag' => 'h3', 'text' => 'title' ), array( 'tag' => 'p', 'text' => 'description' ) ), $bpsc_ssr_chips, $bpsc_ssr_apply ),
	),
	array(
		'if'    => 'themeStyle.theme=style-2',
		'each'  => 'content.positions',
		'nodes' => array_merge( array( array( 'tag' => 'p', 'text' => 'department' ), array( 'tag' => 'h4', 'text' => 'title' ), array( 'tag' => 'p', 'text' => 'description' ) ), $bpsc_ssr_chips, $bpsc_ssr_apply ),
	),
	array(
		'if'    => 'themeStyle.theme=style-4',
		'each'  => 'content.positions',
		'nodes' => array_merge( array( array( 'tag' => 'p', 'text' => 'title' ), array( 'tag' => 'p', 'text' => 'description' ) ), $bpsc_ssr_chips, $bpsc_ssr_apply ),
	),
	array( 'tag' => 'p', 'text' => 'content.noPositionsText', 'if' => '!content.positions' ),
	array( 'tag' => 'p', 'literal' => __( 'No open positions right now — check back soon.', 'section-collection' ), 'if' => array( '!content.positions', '!content.noPositionsText' ) ),
	array_merge( $bpsc_ssr_cta_primary, array( 'if' => array( 'content.showCta', 'themeStyle.theme!=style-5' ) ) ),
	array_merge( $bpsc_ssr_cta_secondary, array( 'if' => array( 'content.showCta', 'elements.isSecondaryBtn', 'themeStyle.theme!=style-5' ) ) ),
	array_merge( $bpsc_ssr_cta_primary, array( 'if' => array( 'content.showCta', 'content.positions', 'themeStyle.theme=style-5' ) ) ),
);
?>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
	id="<?php echo esc_attr( $id ); ?>"
	data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"
><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
