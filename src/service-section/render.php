<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the Service section for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array(
		'each'  => 'cards',
		'nodes' => array(
			array( 'tag' => 'h3', 'text' => 'title' ),
			array( 'tag' => 'p', 'text' => 'description' ),
			array( 'tag' => 'a', 'url' => 'button.url', 'text' => 'button.title', 'tab' => '/options.isNewTab', 'if' => array( 'button.url', 'button.url!=#' ) ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>