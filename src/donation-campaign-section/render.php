<?php
/**
 * Donation Campaign Section - server-side render.
 *
 * Emits the hydration node for view.js. The block takes no payments and stores
 * nothing: every URL and rich-text field is sanitized here before it reaches
 * the browser, and the front end only links to the URL the author set.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$bpsc_dc_id    = wp_unique_id( 'bpscDonationCampaignSection-' );
$bpsc_dc_attrs = is_array( $attributes ) ? $attributes : [];
$bpsc_dc_proto = [ 'http', 'https', 'mailto', 'tel' ];

if ( ! isset( $bpsc_dc_attrs['content'] ) || ! is_array( $bpsc_dc_attrs['content'] ) ) {
	$bpsc_dc_attrs['content'] = [];
}

// Rich-text copy: block attributes are not run through kses on save.
$bpsc_dc_kses = [
	'strong' => [],
	'b'      => [],
	'em'     => [],
	'i'      => [],
	'br'     => [],
	'span'   => [ 'class' => true ],
	'a'      => [ 'href' => true, 'target' => true, 'rel' => true ],
];
foreach ( [ 'heading', 'description' ] as $bpsc_dc_key ) {
	if ( isset( $bpsc_dc_attrs['content'][ $bpsc_dc_key ] ) ) {
		$bpsc_dc_attrs['content'][ $bpsc_dc_key ] = wp_kses( (string) $bpsc_dc_attrs['content'][ $bpsc_dc_key ], $bpsc_dc_kses, $bpsc_dc_proto );
	}
}

// Links: only safe schemes ('#' and relative links are kept by esc_url_raw).
foreach ( [ 'donateUrl', 'secondaryUrl' ] as $bpsc_dc_key ) {
	if ( isset( $bpsc_dc_attrs['content'][ $bpsc_dc_key ] ) ) {
		$bpsc_dc_url = esc_url_raw( (string) $bpsc_dc_attrs['content'][ $bpsc_dc_key ], $bpsc_dc_proto );
		$bpsc_dc_attrs['content'][ $bpsc_dc_key ] = '' !== $bpsc_dc_url ? $bpsc_dc_url : '#';
	}
}

// URL template: must start with {url}, an http(s) address, or a relative path.
if ( isset( $bpsc_dc_attrs['content']['urlTemplate'] ) ) {
	$bpsc_dc_tpl = trim( sanitize_text_field( (string) $bpsc_dc_attrs['content']['urlTemplate'] ) );
	if ( '' !== $bpsc_dc_tpl && ! preg_match( '#^(\{url\}|https?://|/|\#|\?)#i', $bpsc_dc_tpl ) ) {
		$bpsc_dc_tpl = '';
	}
	$bpsc_dc_attrs['content']['urlTemplate'] = $bpsc_dc_tpl;
}

// Image URL.
if ( isset( $bpsc_dc_attrs['content']['image']['url'] ) ) {
	$bpsc_dc_attrs['content']['image']['url'] = esc_url_raw( (string) $bpsc_dc_attrs['content']['image']['url'], [ 'http', 'https' ] );
}

// Campaign numbers are plain non-negative numbers.
foreach ( [ 'raised', 'goal', 'donors', 'daysLeft' ] as $bpsc_dc_key ) {
	if ( isset( $bpsc_dc_attrs['content'][ $bpsc_dc_key ] ) ) {
		$bpsc_dc_attrs['content'][ $bpsc_dc_key ] = max( 0, (float) $bpsc_dc_attrs['content'][ $bpsc_dc_key ] );
	}
}
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $bpsc_dc_id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $bpsc_dc_attrs ) ); ?>'></div>
