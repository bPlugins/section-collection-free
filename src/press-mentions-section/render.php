<?php
/**
 * Press / Media Mentions Section — server-side render.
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

$id = wp_unique_id( 'bpscPressMentionsSection-' );

// 2.1.3: plain-HTML copy of the Press Mentions section for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'p', 'text' => 'content.badgeText', 'if' => 'elements.isBadge' ),
	array( 'tag' => 'h2', 'text' => 'content.title', 'if' => 'elements.isTitle' ),
	array( 'tag' => 'p', 'text' => 'content.subtitle', 'if' => 'elements.isSubtitle' ),
	// Styles 1, 3, 4 show every item in full; style 5 only the spotlight item.
	array(
		'each'  => 'pressItems',
		'nodes' => array(
			array(
				'if'    => array( '/themeStyle.theme!=style-2', '/themeStyle.theme!=style-5' ),
				'nodes' => array(
					array( 'tag' => 'p', 'text' => 'quote', 'if' => '/elements.isQuote' ),
					array( 'tag' => 'p', 'text' => 'articleTitle', 'if' => '/elements.isArticleTitle' ),
					array( 'tag' => 'p', 'text' => 'journalist', 'if' => '/elements.isJournalist' ),
					array( 'tag' => 'p', 'text' => 'publicationName' ),
					array( 'tag' => 'p', 'text' => 'publishDate', 'if' => '/elements.isDate' ),
				),
			),
			array(
				'if'    => array( '/themeStyle.theme=style-5', 'isSpotlight' ),
				'nodes' => array(
					array( 'tag' => 'p', 'text' => 'publicationName' ),
					array( 'tag' => 'p', 'text' => 'quote', 'if' => '/elements.isQuote' ),
					array( 'tag' => 'p', 'text' => 'articleTitle', 'if' => '/elements.isArticleTitle' ),
					array( 'tag' => 'p', 'text' => 'journalist', 'if' => '/elements.isJournalist' ),
					array( 'tag' => 'p', 'text' => 'publishDate', 'if' => '/elements.isDate' ),
				),
			),
			// Style 2 (quotes open on click) and style 5's logo strip: publication name only.
			array( 'tag' => 'p', 'text' => 'publicationName', 'if' => '/themeStyle.theme=style-2' ),
			array( 'tag' => 'p', 'text' => 'publicationName', 'if' => array( '/themeStyle.theme=style-5', '!isSpotlight' ) ),
			array(
				'if'    => array( 'link', '/themeStyle.theme!=style-2' ),
				'nodes' => array(
					array( 'tag' => 'a', 'url' => 'link', 'text' => 'linkLabel', 'tab' => 'linkNewTab', 'if' => array( 'linkLabel', '/themeStyle.theme!=style-5' ) ),
					array( 'tag' => 'a', 'url' => 'link', 'literal' => __( 'Read the article', 'section-collection' ), 'tab' => 'linkNewTab', 'if' => array( '!linkLabel', '/themeStyle.theme!=style-5' ) ),
					array( 'tag' => 'a', 'url' => 'link', 'text' => 'linkLabel', 'tab' => 'linkNewTab', 'if' => array( 'linkLabel', '/themeStyle.theme=style-5', 'isSpotlight' ) ),
					array( 'tag' => 'a', 'url' => 'link', 'literal' => __( 'Read the article', 'section-collection' ), 'tab' => 'linkNewTab', 'if' => array( '!linkLabel', '/themeStyle.theme=style-5', 'isSpotlight' ) ),
				),
			),
		),
	),
	array( 'tag' => 'a', 'url' => 'bottomCta.btnOneUrl', 'text' => 'bottomCta.btnOneLabel', 'tab' => 'bottomCta.btnOneNewTab', 'if' => 'elements.isCta' ),
);
?>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
	id="<?php echo esc_attr( $id ); ?>"
	data-attributes="<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>"
><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
