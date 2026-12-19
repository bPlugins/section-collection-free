<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the FAQ for crawlers (React replaces it on mount). Mirrors what each style shows.
$bpsc_ssr_map = array(
	array( 'tag' => 'a', 'url' => 'faqs.buttonLink', 'text' => 'faqs.buttonText', 'tab' => 'options.isLinkTarget', 'if' => array( 'options.isShowButton', 'options.selectedTheme!=theme2' ) ),
	array( 'tag' => 'h2', 'text' => 'faqs.title' ),
	array( 'tag' => 'p', 'text' => 'faqs.description', 'if' => 'options.selectedTheme!=theme1' ),
	array( 'tag' => 'a', 'url' => 'faqs.buttonLink', 'text' => 'faqs.buttonText', 'tab' => 'options.isLinkTarget', 'if' => array( 'options.isShowButton', 'options.selectedTheme=theme2' ) ),
	array(
		'if'    => 'options.selectedTheme=theme1',
		'nodes' => array(
			array( 'tag' => 'h3', 'text' => 'faqs.faqItems.titleOne' ),
			array( 'each' => 'faqs.faqItems.general', 'nodes' => array( array( 'tag' => 'h4', 'text' => 'question' ), array( 'tag' => 'p', 'text' => 'answer' ) ) ),
			array( 'tag' => 'h3', 'text' => 'faqs.faqItems.titleTwo' ),
			array( 'each' => 'faqs.faqItems.generalTwo', 'nodes' => array( array( 'tag' => 'h4', 'text' => 'question' ), array( 'tag' => 'p', 'text' => 'answer' ) ) ),
			array( 'tag' => 'h3', 'text' => 'faqs.faqItems.titleThree' ),
			array( 'each' => 'faqs.faqItems.support', 'nodes' => array( array( 'tag' => 'h4', 'text' => 'question' ), array( 'tag' => 'p', 'text' => 'answer' ) ) ),
		),
	),
	array(
		'if'    => 'options.selectedTheme!=theme1',
		'each'  => 'faqItems',
		'nodes' => array( array( 'tag' => 'h3', 'text' => 'question' ), array( 'tag' => 'p', 'text' => 'answer' ) ),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
