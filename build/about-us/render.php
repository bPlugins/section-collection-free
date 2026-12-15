<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
$id = wp_unique_id( 'bBlocksAboutUs-' );

// Pictures that were replaced, matched by the end of the saved address so it works on any site URL:
// - Style 4's "mission" pictures first pointed at another site (pixellyo.com, gone; bundled in 2.0.15). They came
//   from a commercial HTML template, so 2.1.1 replaces them with our own drawings.
// - 2.1.1: the presets' mountain background was an Unsplash+ photo (paid licence, can't ship).
$bpsc_about_replaced = array(
	'assets/img/mission-img-1.png'                                        => 'assets/images/defaults/about-mission-art-1.webp',
	'assets/img/mission-img-2.png'                                        => 'assets/images/defaults/about-mission-art-2.webp',
	'assets/img/mission-img-3.png'                                        => 'assets/images/defaults/about-mission-art-3.webp',
	'assets/img/mission-img-4.png'                                        => 'assets/images/defaults/about-mission-art-4.webp',
	'assets/images/defaults/mission-img-1-33e0a47a-3.webp'                => 'assets/images/defaults/about-mission-art-1.webp',
	'assets/images/defaults/mission-img-2-f0fd6777-3.webp'                => 'assets/images/defaults/about-mission-art-2.webp',
	'assets/images/defaults/mission-img-3-bde6cb09-3.webp'                => 'assets/images/defaults/about-mission-art-3.webp',
	'assets/images/defaults/mission-img-4-203a62d4-3.webp'                => 'assets/images/defaults/about-mission-art-4.webp',
	'assets/images/defaults/unsplash-premium-photo-1672116453118-59.webp' => 'assets/images/defaults/unsplash-photo-1501785888041-af3ef285b4.webp',
);
array_walk_recursive(
	$attributes,
	function ( &$value ) use ( $bpsc_about_replaced ) {
		if ( ! is_string( $value ) ) {
			return;
		}
		foreach ( $bpsc_about_replaced as $bpsc_old => $bpsc_new ) {
			$bpsc_len = strlen( $bpsc_old );
			if ( strlen( $value ) >= $bpsc_len && substr( $value, -$bpsc_len ) === $bpsc_old ) {
				$value = BPSC_DIR_URL . $bpsc_new;
				return;
			}
		}
	}
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'></div>
