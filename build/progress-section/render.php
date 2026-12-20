<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the Progress Section for crawlers (React replaces it on mount).
// Interactive to-do widget: headings and the starting tasks only (counts are computed in the browser).
$bpsc_ssr_map = array(
	array( 'tag' => 'h2', 'text' => 'texts.statTitle', 'if' => 'options.isStatPanel' ),
	array( 'tag' => 'p', 'text' => 'texts.statSub', 'if' => 'options.isStatPanel' ),
	array( 'tag' => 'h2', 'text' => 'texts.taskTitle' ),
	array(
		'each'  => 'tasks',
		'nodes' => array( array( 'tag' => 'p', 'text' => 'text' ) ),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>