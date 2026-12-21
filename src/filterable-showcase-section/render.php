<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bpscFilterableShowcaseSection-' );

// 2.1.3: plain-HTML copy of the Filterable Showcase for crawlers (React replaces it on mount). Every project card (the "All" view).
$bpsc_ssr_map = array(
	array(
		'if'    => 'sectionHeading.status',
		'nodes' => array(
			array( 'tag' => 'h2', 'text' => 'sectionHeading.title' ),
			array( 'tag' => 'p', 'text' => 'sectionHeading.description' ),
		),
	),
	array(
		'each'  => 'data',
		'nodes' => array(
			array( 'tag' => 'a', 'url' => 'btn.link', 'text' => 'btn.text', 'tab' => '/options.isNewTab', 'if' => 'btn.text' ),
			array( 'tag' => 'a', 'url' => 'btn.link', 'literal' => __( 'View', 'section-collection' ), 'tab' => '/options.isNewTab', 'if' => '!btn.text' ),
			array( 'tag' => 'h3', 'text' => 'title' ),
			array( 'tag' => 'p', 'text' => 'description' ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>