<?php
/**
 * ROI / Savings Calculator Section — server-side render.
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

$id = wp_unique_id( 'bpscRoiCalculatorSection-' );

// 2.1.3: plain-HTML copy of the ROI Calculator for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array(
		'if'    => 'themeStyle.theme!=style-5',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'content.badgeText', 'if' => 'elements.isBadge' ),
			array( 'tag' => 'h2', 'text' => 'content.title', 'if' => 'elements.isTitle' ),
			array( 'tag' => 'p', 'text' => 'content.subtitle', 'if' => 'elements.isSubtitle' ),
		),
	),
	array(
		'each'  => 'inputs',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'label' ),
			array( 'tag' => 'p', 'text' => 'helperText', 'if' => array( '/elements.isHelperText!=false', '/themeStyle.theme!=style-5' ) ),
		),
	),
	array(
		'if'    => 'themeStyle.theme!=style-4|style-5',
		'nodes' => array(
			array( 'tag' => 'h3', 'text' => 'content.resultsHeading', 'if' => 'elements.isResultsHeading!=false' ),
			array( 'each' => 'outputs', 'nodes' => array( array( 'tag' => 'p', 'text' => 'label' ), array( 'tag' => 'p', 'text' => 'description' ) ) ),
			array( 'tag' => 'a', 'url' => 'content.btnOneUrl', 'text' => 'content.btnOneLabel', 'tab' => 'content.btnOneNewTab', 'if' => 'elements.isBtnOne' ),
			array( 'tag' => 'a', 'url' => 'content.btnTwoUrl', 'text' => 'content.btnTwoLabel', 'tab' => 'content.btnTwoNewTab', 'if' => 'elements.isBtnTwo' ),
			array( 'tag' => 'p', 'text' => 'content.disclaimerText', 'if' => 'elements.isDisclaimer' ),
		),
	),
	array(
		'if'    => 'themeStyle.theme=style-5',
		'nodes' => array(
			array( 'each' => 'outputs', 'nodes' => array( array( 'tag' => 'p', 'text' => 'label', 'if' => 'emphasis=hero' ) ) ),
			array( 'tag' => 'p', 'text' => 'content.trustText', 'if' => 'elements.isTrustText' ),
		),
	),
);
?>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
	id="<?php echo esc_attr( $id ); ?>"
	data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"
><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
