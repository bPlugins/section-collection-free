<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bpscResourceDownloadSection-' );

// 2.1.3: plain-HTML copy of the Resource Download Section for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'h2', 'text' => 'sectionHeading.title', 'if' => 'sectionHeading.status' ),
	array( 'tag' => 'p', 'text' => 'sectionHeading.description', 'if' => 'sectionHeading.status' ),
	array(
		'each'  => 'resourcesData',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => '/tagText', 'if' => 'featured' ),
			array( 'tag' => 'h3', 'text' => 'title' ),
			array( 'tag' => 'p', 'text' => 'description' ),
			array( 'tag' => 'p', 'text' => array( 'type', 'size' ) ),
			array( 'tag' => 'a', 'url' => 'file', 'literal' => __( 'Download', 'section-collection' ), 'tab' => true ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>