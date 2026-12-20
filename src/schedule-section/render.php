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
	// Events. With "Past events: hide" the past ones are left out (see $bpsc_ssr_attrs below);
	// otherwise all are listed (React splits upcoming / past by the visitor's clock).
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
// Same rule as splitEvents() in utils/functions.js: an event without a valid date counts as upcoming.
// Dates are saved without a time zone, so PHP reads them in the site's time zone.
$bpsc_ssr_attrs = $attributes;
if ( 'hide' === ( $attributes['pastEventsMode'] ?? 'archive' ) && ! empty( $attributes['events'] ) && is_array( $attributes['events'] ) ) {
	$bpsc_now                 = time();
	$bpsc_ssr_attrs['events'] = array_values(
		array_filter(
			$attributes['events'],
			static function ( $event ) use ( $bpsc_now ) {
				$when = is_array( $event ) && is_string( $event['datetime'] ?? null ) ? date_create( $event['datetime'], wp_timezone() ) : false;
				return ! $when || $when->getTimestamp() >= $bpsc_now;
			}
		)
	);
}
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?> id="<?php echo esc_attr( $id ); ?>" data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"><?php bpsc_ssr_print( $bpsc_ssr_attrs, $bpsc_ssr_map ); ?></div>
