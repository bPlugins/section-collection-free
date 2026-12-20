<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.0.15: Style 3's star icons were loaded from an outside image host (i.ibb.co.com) on every visit —
// the same icons now ship with the plugin, also for pages that already saved the old addresses.
$bpsc_ticker_images = array(
	'https://i.ibb.co.com/HLkNSmB7/icon-star-1.webp' => 'icon-star-1.webp',
	'https://i.ibb.co.com/dsXQ0tzv/icon-star-2.webp' => 'icon-star-2.webp',
	'https://i.ibb.co.com/F4XwJ3c3/icon-star-3.webp' => 'icon-star-3.webp',
	'https://i.ibb.co.com/Xf0wpS9H/icon-star-4.webp' => 'icon-star-4.webp',
	'https://i.ibb.co.com/1twXJ44h/icon-star-5.webp' => 'icon-star-5.webp',
	'https://i.ibb.co.com/whnrNxVR/icon-star-6.webp' => 'icon-star-6.webp',
);
array_walk_recursive(
	$attributes,
	function ( &$value ) use ( $bpsc_ticker_images ) {
		if ( is_string( $value ) && isset( $bpsc_ticker_images[ $value ] ) ) {
			$value = BPSC_DIR_URL . 'assets/images/ticker/' . $bpsc_ticker_images[ $value ];
		}
	}
);

// 2.1.3: plain-HTML copy of the Ticker for crawlers (React replaces it on mount). Every style shows the same words, once each here.
$bpsc_ssr_map = array(
	array(
		'each'  => 'trickers',
		'nodes' => array(
			array( 'tag' => 'a', 'url' => 'link', 'text' => 'name', 'tab' => '/options.newTab' ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
