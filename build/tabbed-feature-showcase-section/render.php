<?php
/**
 * Tabbed Feature Showcase Section — server-side render.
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

$id = wp_unique_id( 'bpscTabbedFeatureShowcaseSection-' );

// 2.1.3: plain-HTML copy of the Tabbed Feature Showcase for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'p', 'text' => 'content.badgeText', 'if' => 'elements.isBadge' ),
	array( 'tag' => 'h2', 'text' => 'content.title', 'if' => 'elements.isTitle' ),
	array( 'tag' => 'p', 'text' => 'content.subtitle', 'if' => 'elements.isSubtitle' ),
	// Styles 1–4: tab buttons, then one panel per tab.
	array(
		'if'    => 'themeStyle.theme!=style-5',
		'nodes' => array(
			array( 'each' => 'tabs', 'nodes' => array( array( 'tag' => 'p', 'text' => array( 'tabLabel', 'badge' ) ) ) ),
			array(
				'each'  => 'tabs',
				'nodes' => array(
					array( 'tag' => 'p', 'text' => 'panelSubtitle' ),
					array( 'tag' => 'h3', 'text' => 'panelTitle' ),
					array( 'tag' => 'p', 'text' => 'panelDescription' ),
					array( 'each' => 'panelBullets', 'if' => '/elements.showBullets', 'nodes' => array( array( 'tag' => 'p', 'text' => 'text' ) ) ),
					array( 'tag' => 'a', 'url' => 'panelCtaUrl', 'text' => 'panelCtaLabel', 'tab' => 'panelCtaNewTab', 'if' => '/elements.showPanelLink' ),
				),
			),
		),
	),
	// Style 5: scroll steps (label + description + visual label) with the panel details.
	array(
		'if'    => 'themeStyle.theme=style-5',
		'each'  => 'tabs',
		'nodes' => array(
			array( 'tag' => 'h3', 'text' => 'tabLabel' ),
			array( 'tag' => 'p', 'text' => 'panelDescription' ),
			array( 'tag' => 'p', 'text' => 'panelTitle' ),
			array( 'each' => 'panelBullets', 'if' => '/elements.showBullets', 'nodes' => array( array( 'tag' => 'p', 'text' => 'text' ) ) ),
			array( 'tag' => 'a', 'url' => 'panelCtaUrl', 'text' => 'panelCtaLabel', 'tab' => 'panelCtaNewTab', 'if' => '/elements.showPanelLink' ),
		),
	),
	array( 'tag' => 'a', 'url' => 'bottomCta.btnOneUrl', 'text' => 'bottomCta.btnOneLabel', 'tab' => 'bottomCta.btnOneNewTab', 'if' => 'elements.isBottomCta' ),
	array( 'tag' => 'a', 'url' => 'bottomCta.btnTwoUrl', 'text' => 'bottomCta.btnTwoLabel', 'tab' => 'bottomCta.btnTwoNewTab', 'if' => 'elements.isBottomCta' ),
);
?>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
	id="<?php echo esc_attr( $id ); ?>"
	data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"
><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
