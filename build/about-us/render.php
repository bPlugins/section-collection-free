<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
$id = wp_unique_id( 'bBlocksAboutUs-' );

// 2.0.15: Style 4's pictures pointed at another site (pixellyo.com) where they no longer exist, so the page showed
// broken images — pages that saved those addresses now get the same pictures, bundled with the plugin.
$bpsc_about_images = array(
	'https://pixellyo.com/nextai/html/assets/img/mission-img-1.png' => BPSC_DIR_URL . 'assets/images/defaults/mission-img-1-33e0a47a-3.webp',
	'https://pixellyo.com/nextai/html/assets/img/mission-img-2.png' => BPSC_DIR_URL . 'assets/images/defaults/mission-img-2-f0fd6777-3.webp',
	'https://pixellyo.com/nextai/html/assets/img/mission-img-3.png' => BPSC_DIR_URL . 'assets/images/defaults/mission-img-3-bde6cb09-3.webp',
	'https://pixellyo.com/nextai/html/assets/img/mission-img-4.png' => BPSC_DIR_URL . 'assets/images/defaults/mission-img-4-203a62d4-3.webp',
);
array_walk_recursive(
	$attributes,
	function ( &$value ) use ( $bpsc_about_images ) {
		if ( is_string( $value ) && isset( $bpsc_about_images[ $value ] ) ) {
			$value = $bpsc_about_images[ $value ];
		}
	}
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'></div>
