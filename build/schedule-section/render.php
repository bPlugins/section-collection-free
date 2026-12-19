<?php
if ( !defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';

$id = wp_unique_id( 'bpscScheduleSection-' );

// 2.1.3: plain-HTML copy of the Schedule for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array(
		'if'    => 'header.show',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'header.badge', 'if' => 'header.showBadge' ),
			array( 'tag' => 'h1', 'text' => 'header.title', 'if' => 'header.titleTag=h1' ),
			array( 'tag' => 'h2', 'text' => 'header.title', 'if' => 'header.titleTag!=h1|h3|h4|h5|h6|div|p' ),
			array( 'tag' => 'h3', 'text' => 'header.title', 'if' => 'header.titleTag=h3' ),
			array( 'tag' => 'h4', 'text' => 'header.title', 'if' => 'header.titleTag=h4' ),
			array( 'tag' => 'h5', 'text' => 'header.title', 'if' => 'header.titleTag=h5' ),
			array( 'tag' => 'h6', 'text' => 'header.title', 'if' => 'header.titleTag=h6' ),
			array( 'tag' => 'p', 'text' => 'header.title', 'if' => 'header.titleTag=div|p' ),
			array( 'tag' => 'p', 'text' => 'header.description' ),
		),
	),
	// All events (React splits upcoming / past by the visitor's clock, which PHP can't mirror).
	array(
		'each'  => 'events',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'category', 'if' => 'showCategory' ),
			array( 'tag' => 'h3', 'text' => 'title' ),
			array( 'tag' => 'p', 'text' => 'datetime' ),
			array( 'tag' => 'p', 'text' => 'location' ),
			array( 'tag' => 'p', 'text' => 'description' ),
			array( 'tag' => 'a', 'url' => 'buttonLink', 'text' => 'buttonText', 'tab' => 'buttonTarget=_blank', 'if' => '/button.show' ),
		),
	),
);
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?> id="<?php echo esc_attr( $id ); ?>" data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
