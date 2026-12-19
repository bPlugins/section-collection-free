<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bpscStorytellingSection-' );

// 2.1.3: plain-HTML copy of the Storytelling section for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array(
		'if'    => 'heading.status',
		'nodes' => array(
			array( 'tag' => 'h2', 'text' => 'heading.title' ),
			array( 'tag' => 'p', 'text' => 'heading.description' ),
		),
	),
	array(
		'each'  => 'storyData',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'chapter' ),
			array( 'tag' => 'h3', 'text' => 'title' ),
			array( 'tag' => 'p', 'text' => 'description' ),
			array( 'tag' => 'p', 'text' => 'quote' ),
			array( 'tag' => 'p', 'text' => 'overlay' ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>