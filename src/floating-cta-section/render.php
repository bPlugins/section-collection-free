<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bpscFloatingCTASection-' );

// 2.1.3: plain-HTML copy of the Floating CTA for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'h3', 'text' => array( 'data.dealTitle', 'data.discountText' ) ),
	array( 'tag' => 'p', 'text' => 'data.description' ),
	array( 'tag' => 'a', 'url' => 'data.buttonLink', 'text' => 'data.buttonText' ),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>