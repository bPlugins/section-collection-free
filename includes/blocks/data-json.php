<?php
/**
 * JSON for a section's data-* attribute (data-attributes, …), read back in the browser with JSON.parse().
 *
 * esc_attr() leaves entities that are already in a text as they are, and the browser decodes them. For
 * most entities that is harmless, but a stored "&quot;" (e.g. the alt text of an inline image) becomes a
 * bare quote, the JSON is broken and visitors see an empty section. So only the "&" of entities that
 * stand for a quote, a backslash, a tab or a line break is written as \u0026. The output for every
 * other text stays exactly the same.
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! function_exists( 'bpsc_data_json' ) ) {
	/**
	 * @param mixed $value Value to encode. Still needs esc_attr() where it is printed.
	 * @return string JSON.
	 */
	function bpsc_data_json( $value ) {
		$json = (string) wp_json_encode( $value );
		return (string) preg_replace( '/&(?=(?:quot|#0*(?:9|10|13|34|92)|#x0*(?:9|a|d|22|5c));)/i', '\\u0026', $json );
	}
}
