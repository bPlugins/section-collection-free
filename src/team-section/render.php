<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
$id = wp_unique_id( 'bBlocksTeamSection-' );

// 2.0.15: Style 1's card shape was loaded from an outside image host (i.ibb.co) on every visit —
// the same picture now ships with the plugin, also for pages that already saved the old address.
if ( isset( $attributes['styles']['items']['cardBg']['shapeImage'] ) && 'https://i.ibb.co/LSL9C6r/shape-5.png' === $attributes['styles']['items']['cardBg']['shapeImage'] ) {
	$attributes['styles']['items']['cardBg']['shapeImage'] = BPSC_DIR_URL . 'assets/images/team-card-shape.png';
}
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'></div>
