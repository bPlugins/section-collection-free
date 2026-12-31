<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bpscFeatureOverviewSection-' );

// 2.1.3: plain-HTML copy of the Feature Overview Section for crawlers (React replaces it on mount).
// The middle column is inner blocks: their rendered HTML ($content) is added as text, headings and links.
$bpsc_ssr_map = array(
	array( 'html' => $content ),
	array( 'tag' => 'h3', 'text' => 'featureItem.rightConts.title' ),
	array(
		'each'  => 'featureItem.rightConts.features',
		'nodes' => array( array( 'tag' => 'p', 'text' => '' ) ),
	),
	array( 'tag' => 'a', 'url' => 'featureItem.rightConts.btn.url', 'text' => 'featureItem.rightConts.btn.title', 'tab' => 'options.isNewTab', 'if' => 'featureItem.rightConts.btn.url' ),
);
?>
<div 
<?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> 
id='<?php echo esc_attr( $id ); ?>' 
data-attributes='<?php echo esc_attr( bpsc_data_json( $attributes ) ); ?>'
data-content='<?php echo esc_attr( wp_json_encode( $content, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>'
>
<?php
// 2.1.4: marks this wrapper as printed by the plugin (see innerContentOf() in src/utils/security.js).
?><bpsc-inner hidden></bpsc-inner><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>