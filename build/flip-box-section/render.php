<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the Flip Box for crawlers (React replaces it on mount). Front and back of every box.
$bpsc_ssr_map = array(
	array(
		'each'  => 'boxes',
		'nodes' => array(
			array( 'tag' => 'h3', 'text' => 'title' ),
			array( 'tag' => 'p', 'text' => 'description' ),
			array( 'tag' => 'p', 'text' => 'backText' ),
			// React shows the button only with a title and a real link.
			array( 'tag' => 'a', 'url' => 'button.link', 'text' => 'button.title', 'tab' => '/options.isNewTab', 'if' => array( 'button.link', 'button.link!=#' ) ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>