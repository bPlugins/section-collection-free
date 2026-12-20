<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.0.15: the card glow picture was loaded from an outside image host (i.ibb.co) on every visit —
// the same picture now ships with the plugin, also for pages that already saved the old address.
array_walk_recursive(
	$attributes,
	function ( &$value ) {
		if ( 'https://i.ibb.co/SXDhwKyN/Screenshot-2025-03-03-154800.png' === $value ) {
			$value = BPSC_DIR_URL . 'assets/images/testimonials/card-glow.png';
		}
	}
);

// 2.1.3: plain-HTML copy of the Testimonials for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array(
		'if'    => array( 'selectedTheme=theme1|theme2|theme3', 'layout.sectionHeader.status' ),
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'layout.badge.text' ),
			array( 'tag' => 'h3', 'text' => 'layout.sectionHeader.title' ),
			array( 'tag' => 'p', 'text' => 'layout.sectionHeader.subtitle' ),
		),
	),
	array(
		'if'    => 'selectedTheme=theme1|theme2|theme3',
		'each'  => 'testimonials',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'name' ),
			array( 'tag' => 'p', 'text' => 'designation' ),
			array( 'tag' => 'p', 'text' => 'content' ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
