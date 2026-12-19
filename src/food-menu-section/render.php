<?php
/**
 * Food Menu Section — server-side render.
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

$id = wp_unique_id( 'bpscFoodMenuSection-' );

// 2.1.3: plain-HTML copy of the Food Menu for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'p', 'text' => 'content.badgeText', 'if' => 'elements.isBadge' ),
	array( 'tag' => 'h2', 'text' => 'content.title', 'if' => 'elements.isTitle' ),
	array( 'tag' => 'p', 'text' => 'content.subtitle', 'if' => 'elements.isSubtitle' ),
	// Every style lists all menu items (name, price, description).
	array(
		'each'  => 'menuItems',
		'nodes' => array(
			array( 'tag' => 'h3', 'text' => 'name', 'if' => '!linkUrl' ),
			array( 'tag' => 'a', 'url' => 'linkUrl', 'text' => 'name', 'tab' => 'linkNewTab', 'if' => 'linkUrl' ),
			array( 'tag' => 'p', 'text' => array( '/currency.symbol', 'price' ), 'if' => array( 'price', '/currency.position!=suffix' ) ),
			array( 'tag' => 'p', 'text' => array( 'price', '/currency.symbol' ), 'if' => array( 'price', '/currency.position=suffix' ) ),
			array( 'tag' => 'p', 'text' => array( '/currency.symbol', 'oldPrice' ), 'if' => array( 'price', 'oldPrice', '/elements.isOldPrice', '/currency.position!=suffix' ) ),
			array( 'tag' => 'p', 'text' => array( 'oldPrice', '/currency.symbol' ), 'if' => array( 'price', 'oldPrice', '/elements.isOldPrice', '/currency.position=suffix' ) ),
			array( 'tag' => 'p', 'text' => 'description' ),
		),
	),
	array( 'tag' => 'a', 'url' => 'bottomCta.btnOneUrl', 'text' => 'bottomCta.btnOneLabel', 'tab' => 'bottomCta.btnOneNewTab', 'if' => 'elements.isCta' ),
	array( 'tag' => 'a', 'url' => 'bottomCta.btnTwoUrl', 'text' => 'bottomCta.btnTwoLabel', 'tab' => 'bottomCta.btnTwoNewTab', 'if' => 'elements.isCta' ),
);
?>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
	id="<?php echo esc_attr( $id ); ?>"
	data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"
><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
