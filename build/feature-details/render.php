<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the Feature Details section for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'h4', 'text' => 'featureDetails.heading' ),
	array( 'tag' => 'p', 'text' => 'featureDetails.description' ),
	array( 'tag' => 'a', 'url' => 'featureDetails.button.link', 'text' => 'featureDetails.button.text', 'tab' => 'featureDetails.button.isOpenNewTab', 'if' => array( 'featureDetails.isButtonExist', 'featureDetails.button.link', 'featureDetails.button.link!=#' ) ),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>