<?php
if ( ! defined( 'ABSPATH' ) ) exit;
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bpsc_section_collection_block-' );

// 2.1.3: plain-HTML copy of the Hero for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'h2', 'text' => 'content.title', 'if' => 'elements.isTitle' ),
	array( 'tag' => 'p', 'text' => 'content.subTitle', 'if' => array( 'elements.isSubTitle', 'template.style!=style2' ) ),
	array( 'tag' => 'a', 'url' => 'content.btnOneUrl.url', 'text' => 'content.btnOneText', 'tab' => 'content.btnOneUrl.opensInNewTab', 'if' => 'elements.isBtnOne' ),
	array( 'tag' => 'a', 'url' => 'content.btnTwoUrl.url', 'text' => 'content.btnTwoText', 'tab' => 'content.btnTwoUrl.opensInNewTab', 'if' => array( 'elements.isBtnTwo', 'template.style=style2|style3' ) ),
);
?>
<div 
    <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> 
    id="<?php echo esc_attr( $id ); ?>" 
    data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
