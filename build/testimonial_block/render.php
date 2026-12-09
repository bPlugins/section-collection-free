<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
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
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'></div>
