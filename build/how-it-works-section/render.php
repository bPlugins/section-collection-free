<?php
/**
 * How It Works Section — server-side render.
 *
 * Outputs a single wrapper div with data-attributes for the React
 * frontend to hydrate. No PHP-rendered HTML — React handles all output.
 *
 * Output is sanitised via wp_json_encode() + esc_attr().
 *
 * @package SectionCollection
 */

// Bail if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';

$id = wp_unique_id( 'bpscHowItWorksSection-' );

// 2.1.3: plain-HTML copy of the How It Works section for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'p', 'text' => 'content.badgeText', 'if' => 'elements.isBadge' ),
	array( 'tag' => 'h2', 'text' => 'content.title', 'if' => 'elements.isTitle' ),
	array( 'tag' => 'p', 'text' => 'content.subtitle', 'if' => 'elements.isSubtitle' ),
	array(
		'each'  => 'content.steps',
		'nodes' => array(
			array( 'tag' => 'h3', 'text' => 'title' ),
			array( 'tag' => 'p', 'text' => 'description' ),
			// Style 4 shows no step links.
			array( 'tag' => 'a', 'url' => 'linkUrl', 'text' => 'linkLabel', 'if' => array( 'linkUrl', '/themeStyle.theme!=style-4' ) ),
		),
	),
	array( 'tag' => 'a', 'url' => 'content.ctaUrl', 'text' => 'content.ctaLabel', 'tab' => 'content.ctaNewTab', 'if' => 'content.showCta' ),
	array( 'tag' => 'a', 'url' => 'content.ctaSecondaryUrl', 'text' => 'content.ctaSecondaryLabel', 'tab' => 'content.ctaSecondaryNewTab', 'if' => array( 'content.showCta', 'elements.isSecondaryBtn' ) ),
);
?>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
	id="<?php echo esc_attr( $id ); ?>"
	data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"
><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
