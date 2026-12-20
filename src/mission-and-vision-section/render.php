<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the Mission & Vision section for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'h2', 'text' => 'sectionHeader.title', 'if' => 'sectionHeader.status' ),
	array( 'tag' => 'p', 'text' => 'sectionHeader.description', 'if' => 'sectionHeader.status' ),
	array(
		'each'  => 'cardsData',
		'nodes' => array(
			array( 'tag' => 'h3', 'text' => 'title', 'if' => '!isClickAble' ),
			array( 'tag' => 'h3', 'text' => 'title', 'if' => array( 'isClickAble', '!url' ) ),
			array( 'tag' => 'a', 'url' => 'url', 'text' => 'title', 'tab' => '/options.isNewTab', 'if' => array( 'isClickAble', 'url' ) ),
			array( 'tag' => 'p', 'text' => 'description' ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>