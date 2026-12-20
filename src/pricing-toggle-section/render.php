<?php
/**
 * Pricing Toggle Section — server-side render.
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

$id = wp_unique_id( 'bpscPricingToggleSection-' );

// 2.1.3: plain-HTML copy of the Pricing Toggle Section for crawlers (React replaces it on mount).
// Prices follow the default billing period (annual unless set to monthly). Features: included ones only.
$bpsc_ssr_map = array(
	array( 'tag' => 'p', 'text' => 'content.badgeText', 'if' => 'elements.isBadge' ),
	array( 'tag' => 'h2', 'text' => 'content.title', 'if' => 'elements.isTitle' ),
	array( 'tag' => 'p', 'text' => 'content.subtitle', 'if' => 'elements.isSubtitle' ),
	array( 'tag' => 'p', 'text' => 'content.annualSavingsBadge', 'if' => array( 'elements.isToggle', 'elements.isSavingsBadge', 'content.showSavingsBadge', 'content.defaultBilling!=monthly' ) ),
	array( 'tag' => 'p', 'text' => 'content.annualSavingsBadge', 'if' => array( 'elements.isToggle', 'elements.isSavingsBadge', 'content.showSavingsBadge', 'content.defaultBilling=monthly', 'themeStyle.theme=style-4' ) ),
	array(
		'each'  => 'content.plans',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'highlightLabel', 'if' => 'highlighted' ),
			array( 'tag' => 'h3', 'text' => 'name' ),
			array( 'tag' => 'p', 'text' => 'description' ),
			array( 'tag' => 'p', 'text' => array( 'currency', 'priceAnnual', 'periodAnnual' ), 'if' => '/content.defaultBilling!=monthly' ),
			array( 'tag' => 'p', 'text' => array( 'currency', 'priceMonthly', 'periodMonthly' ), 'if' => '/content.defaultBilling=monthly' ),
			array(
				'each'  => 'features',
				'nodes' => array( array( 'tag' => 'p', 'text' => 'text', 'if' => 'included' ) ),
			),
			array( 'tag' => 'a', 'url' => 'ctaUrl', 'text' => 'ctaLabel', 'tab' => 'ctaNewTab' ),
		),
	),
	array(
		'if'    => array( 'themeStyle.theme=style-5', 'elements.isFaq', 'content.faqItems' ),
		'nodes' => array(
			array( 'tag' => 'h3', 'text' => 'content.faqTitle' ),
			array(
				'each'  => 'content.faqItems',
				'nodes' => array( array( 'tag' => 'p', 'text' => 'question' ), array( 'tag' => 'p', 'text' => 'answer' ) ),
			),
		),
	),
);
?>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
	id="<?php echo esc_attr( $id ); ?>"
	data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"
><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
