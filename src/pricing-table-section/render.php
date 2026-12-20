<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the Pricing Table for crawlers (React replaces it on mount). Mirrors what each style shows.
$bpsc_ssr_map = array(
	array(
		'if'    => 'themeStyle.theme=style-1',
		'nodes' => array(
			array( 'tag' => 'h1', 'text' => 'MinimalPriceHeaderData.title' ),
			array( 'tag' => 'p', 'text' => 'MinimalPriceHeaderData.dec' ),
			array(
				'each'  => 'MinimalPriceCardData',
				'nodes' => array(
					array( 'tag' => 'p', 'text' => 'highlightText', 'if' => 'highlighted' ),
					array( 'tag' => 'h3', 'text' => 'name' ),
					array( 'tag' => 'p', 'text' => array( 'currency', 'price', 'period' ) ),
					array( 'tag' => 'p', 'text' => 'description' ),
					array( 'tag' => 'a', 'url' => 'buttonLink', 'text' => 'buttonText', 'tab' => 'buttonNewTab' ),
					array( 'each' => 'features', 'nodes' => array( array( 'tag' => 'p', 'text' => 'title' ) ) ),
				),
			),
		),
	),
	array(
		'if'    => 'themeStyle.theme=style-2',
		'nodes' => array(
			array(
				'each'  => 'MinimalPriceCardData',
				'nodes' => array(
					array( 'tag' => 'h2', 'text' => 'name' ),
					// The currency here is an icon (currencyTwo), so only the number and period are text.
					array( 'tag' => 'p', 'text' => array( 'price', 'period' ) ),
					array( 'tag' => 'p', 'text' => 'description' ),
					array( 'each' => 'features', 'nodes' => array( array( 'tag' => 'p', 'text' => 'title' ) ) ),
					array( 'tag' => 'a', 'url' => 'buttonLink', 'text' => 'buttonText', 'tab' => 'buttonNewTab' ),
				),
			),
			array( 'tag' => 'h3', 'text' => 'footerData.title' ),
			array( 'tag' => 'p', 'text' => 'footerData.des' ),
			array( 'tag' => 'a', 'url' => 'footerData.buttonLink', 'text' => 'footerData.buttonName', 'tab' => 'footerData.buttonNewTab' ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>