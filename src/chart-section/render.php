<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the Chart for crawlers (React replaces it on mount): the data panel, or the labels and values the chart draws.
$bpsc_ssr_map = array(
	array( 'tag' => 'h4', 'text' => 'styles.dataPanel.title', 'if' => 'options.isDataPanel' ),
	array( 'tag' => 'h4', 'literal' => __( 'Data', 'section-collection' ), 'if' => array( 'options.isDataPanel', '!styles.dataPanel.title' ) ),
	array(
		'each'  => 'chartData',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => array( 'label', 'value' ), 'if' => '/options.isDataPanel' ),
			array( 'tag' => 'p', 'text' => array( 'label', 'value' ), 'if' => array( '!/options.isDataPanel', '/options.chartType!=pie|radar' ) ),
			// Pie and radar charts draw only the labels.
			array( 'tag' => 'p', 'text' => 'label', 'if' => array( '!/options.isDataPanel', '/options.chartType=pie|radar' ) ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>