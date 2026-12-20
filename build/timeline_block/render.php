<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the Timeline for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array(
		'if'    => 'selectedTheme=theme1',
		'nodes' => array(
			array( 'tag' => 'h4', 'text' => 'timeline.header' ),
			array( 'tag' => 'a', 'url' => 'timeline.button.link', 'text' => 'timeline.button.title', 'tab' => 'options.button.isNewTab', 'if' => 'options.button.status' ),
			array(
				'each'  => 'timeline.leftContent.cards',
				'nodes' => array(
					array( 'tag' => 'h4', 'text' => 'title' ),
					array( 'tag' => 'p', 'text' => 'description' ),
				),
			),
		),
	),
	array(
		'if'    => 'selectedTheme!=theme1',
		'nodes' => array(
			array( 'tag' => 'h2', 'text' => 'timeline.header' ),
			array( 'tag' => 'p', 'text' => 'timeline.description' ),
		),
	),
	array(
		'each'  => 'timeline.timelines',
		'nodes' => array(
			array( 'tag' => 'h6', 'text' => 'title' ),
			array( 'tag' => 'p', 'text' => 'description' ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>