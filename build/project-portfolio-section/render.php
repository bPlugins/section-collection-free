<?php
/**
 * Project Portfolio Section — server-side render.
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

$id = wp_unique_id( 'bpscProjectPortfolioSection-' );

// 2.1.3: plain-HTML copy of the Project Portfolio Section for crawlers (React replaces it on mount).
// Toggles default to on (React checks "!== false"). Style 5: featured projects (the hero) first with h2, the rest h3.
$bpsc_ssr_project = function ( $bpsc_ssr_title ) {
	return array(
		array( 'tag' => 'p', 'text' => 'category' ),
		array( 'tag' => 'p', 'text' => 'client', 'if' => '/elements.isClient!=false' ),
		array( 'tag' => 'p', 'text' => 'year', 'if' => '/elements.isYear!=false' ),
		$bpsc_ssr_title,
		array( 'tag' => 'p', 'text' => 'tags', 'if' => '/elements.isTags!=false' ),
		array( 'tag' => 'p', 'text' => 'description', 'if' => array( '/elements.isDescription!=false', '/themeStyle.theme!=style-2' ) ),
		array( 'tag' => 'a', 'url' => 'projectUrl', 'text' => 'projectUrlLabel', 'tab' => 'projectUrlNewTab', 'if' => array( '/elements.isProjectLink!=false', 'projectUrl' ) ),
		array( 'tag' => 'a', 'url' => 'projectUrl', 'literal' => __( 'View Project', 'section-collection' ), 'tab' => 'projectUrlNewTab', 'if' => array( '/elements.isProjectLink!=false', 'projectUrl', '!projectUrlLabel' ) ),
		array( 'tag' => 'a', 'url' => 'caseStudyUrl', 'text' => 'caseStudyUrlLabel', 'tab' => 'caseStudyUrlNewTab', 'if' => array( '/elements.isCaseStudyLink!=false', 'caseStudyUrl' ) ),
		array( 'tag' => 'a', 'url' => 'caseStudyUrl', 'literal' => __( 'Read Case Study', 'section-collection' ), 'tab' => 'caseStudyUrlNewTab', 'if' => array( '/elements.isCaseStudyLink!=false', 'caseStudyUrl', '!caseStudyUrlLabel', '/themeStyle.theme!=style-2|style-3' ) ),
		array( 'tag' => 'a', 'url' => 'caseStudyUrl', 'literal' => __( 'Case Study', 'section-collection' ), 'tab' => 'caseStudyUrlNewTab', 'if' => array( '/elements.isCaseStudyLink!=false', 'caseStudyUrl', '!caseStudyUrlLabel', '/themeStyle.theme=style-2|style-3' ) ),
	);
};
$bpsc_ssr_map     = array(
	array( 'tag' => 'p', 'text' => 'content.badgeText', 'if' => 'elements.isBadge!=false' ),
	array( 'tag' => 'h2', 'text' => 'content.title', 'if' => 'elements.isTitle!=false' ),
	array( 'tag' => 'p', 'text' => 'content.subtitle', 'if' => 'elements.isSubtitle!=false' ),
	array(
		'if'    => 'themeStyle.theme!=style-5',
		'each'  => 'projects',
		'nodes' => $bpsc_ssr_project( array( 'tag' => 'h3', 'text' => 'title' ) ),
	),
	array(
		'if'    => 'themeStyle.theme=style-5',
		'each'  => 'projects',
		'nodes' => array(
			array(
				'if'    => 'isFeatured',
				'nodes' => $bpsc_ssr_project( array( 'tag' => 'h2', 'text' => 'title' ) ),
			),
		),
	),
	array(
		'if'    => 'themeStyle.theme=style-5',
		'each'  => 'projects',
		'nodes' => array(
			array(
				'if'    => '!isFeatured',
				'nodes' => $bpsc_ssr_project( array( 'tag' => 'h3', 'text' => 'title' ) ),
			),
		),
	),
	array(
		'if'    => 'elements.isCta',
		'nodes' => array(
			array( 'tag' => 'a', 'url' => 'bottomCta.btnOneUrl', 'text' => 'bottomCta.btnOneLabel', 'tab' => 'bottomCta.btnOneNewTab' ),
			array( 'tag' => 'a', 'url' => 'bottomCta.btnTwoUrl', 'text' => 'bottomCta.btnTwoLabel', 'tab' => 'bottomCta.btnTwoNewTab' ),
		),
	),
);
?>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
	id="<?php echo esc_attr( $id ); ?>"
	data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"
><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
