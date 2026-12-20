<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the Info List for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array(
		'if'    => 'layout.theme=theme-1',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'heading.subTitle.text', 'if' => 'heading.subTitle.showSubTitle' ),
			array( 'tag' => 'h3', 'text' => 'heading.title.text', 'if' => 'heading.title.showTitle' ),
			array( 'each' => 'features', 'nodes' => array( array( 'tag' => 'h6', 'text' => 'title' ), array( 'tag' => 'p', 'text' => 'description' ) ) ),
		),
	),
	array(
		'if'    => 'layout.theme=theme-2',
		'each'  => 'features',
		'nodes' => array( array( 'tag' => 'p', 'text' => 'title' ), array( 'tag' => 'p', 'text' => 'description' ) ),
	),
	array(
		'if'    => 'layout.theme=theme-3|theme-4',
		'each'  => 'features',
		'nodes' => array(
			array( 'tag' => 'h6', 'text' => 'title', 'if' => 'link=|#' ),
			array( 'tag' => 'a', 'url' => 'link', 'text' => 'title', 'tab' => 'buttonNewTab', 'if' => 'link!=|#' ),
			array( 'tag' => 'p', 'text' => 'description' ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>