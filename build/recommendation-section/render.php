<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bpscRecommendationSection-' );

// 2.1.3: plain-HTML copy of the Recommendation for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'h2', 'text' => 'sectionHeading.title', 'if' => 'sectionHeading.status' ),
	array( 'tag' => 'p', 'text' => 'sectionHeading.description', 'if' => 'sectionHeading.status' ),
	array(
		'each'  => 'data',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'category' ),
			array( 'tag' => 'h3', 'text' => 'title' ),
			array( 'tag' => 'p', 'text' => 'description' ),
			array( 'tag' => 'p', 'text' => 'rating' ),
			array( 'tag' => 'a', 'url' => 'btn.link', 'text' => 'btn.text', 'tab' => '/options.isNewTab' ),
			array( 'tag' => 'a', 'url' => 'btn.link', 'literal' => __( 'View', 'section-collection' ), 'tab' => '/options.isNewTab', 'if' => '!btn.text' ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>