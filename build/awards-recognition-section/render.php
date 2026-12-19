<?php
/**
 * Awards & Recognition Section — server-side render.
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

$id = wp_unique_id( 'bpscAwardsRecognitionSection-' );

// 2.1.3: plain-HTML copy of the Awards & Recognition section for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'p', 'text' => 'content.badgeText', 'if' => 'elements.isBadge' ),
	array( 'tag' => 'h2', 'text' => 'content.title', 'if' => 'elements.isTitle' ),
	array( 'tag' => 'p', 'text' => 'content.subtitle', 'if' => 'elements.isSubtitle' ),
	// Stat strip: in the header (styles 1, 4, 5) or below the marquee (style 2); style 3 has none.
	array(
		'if'    => array( 'elements.isStatStrip', 'themeStyle.theme!=style-3' ),
		'each'  => 'stats',
		'nodes' => array( array( 'tag' => 'p', 'text' => array( 'value', 'label' ) ) ),
	),
	array( 'tag' => 'a', 'url' => 'content.ctaUrl', 'text' => 'content.ctaLabel', 'tab' => 'content.ctaNewTab', 'if' => array( 'elements.isCta', 'themeStyle.theme!=style-3' ) ),
	// Style 2: logo marquee shows the awarding body only.
	array(
		'if'    => 'themeStyle.theme=style-2',
		'each'  => 'awards',
		'nodes' => array( array( 'tag' => 'a', 'url' => 'linkUrl', 'text' => 'awardingBody', 'tab' => 'linkNewTab' ) ),
	),
	// Styles 1, 3, 4, 5: award cards.
	array(
		'if'    => 'themeStyle.theme!=style-2',
		'each'  => 'awards',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'year', 'if' => '/themeStyle.theme=style-5' ),
			array( 'tag' => 'h3', 'text' => 'awardName', 'if' => '!linkUrl' ),
			array( 'tag' => 'a', 'url' => 'linkUrl', 'text' => 'awardName', 'tab' => 'linkNewTab', 'if' => 'linkUrl' ),
			array( 'tag' => 'p', 'text' => 'awardingBody', 'if' => '/elements.isAwardingBody' ),
			array( 'tag' => 'p', 'text' => 'year', 'if' => array( '/elements.isYear', '/themeStyle.theme!=style-5' ) ),
			array( 'tag' => 'p', 'text' => 'description', 'if' => '/elements.isDescription' ),
		),
	),
	array( 'tag' => 'a', 'url' => 'content.ctaUrl', 'text' => 'content.ctaLabel', 'tab' => 'content.ctaNewTab', 'if' => array( 'elements.isCta', 'themeStyle.theme=style-3' ) ),
);
?>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
	id="<?php echo esc_attr( $id ); ?>"
	data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"
><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
