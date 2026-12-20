<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the Slider for crawlers (React replaces it on mount). Every slide's text and button.
$bpsc_ssr_map = array(
	array(
		'each'  => 'slides',
		'nodes' => array(
			array( 'tag' => 'h2', 'text' => 'heading' ),
			array( 'tag' => 'p', 'text' => 'content' ),
			array( 'tag' => 'a', 'url' => 'button.url', 'text' => 'button.title', 'tab' => '/options.isNewTab', 'if' => 'button.status' ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>