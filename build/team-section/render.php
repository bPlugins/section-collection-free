<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTeamSection-' );

// 2.0.15: Style 1's card shape was loaded from an outside image host (i.ibb.co) on every visit —
// the same picture now ships with the plugin, also for pages that already saved the old address.
if ( isset( $attributes['styles']['items']['cardBg']['shapeImage'] ) && 'https://i.ibb.co/LSL9C6r/shape-5.png' === $attributes['styles']['items']['cardBg']['shapeImage'] ) {
	$attributes['styles']['items']['cardBg']['shapeImage'] = BPSC_DIR_URL . 'assets/images/team-card-shape.png';
}

// 2.1.3: plain-HTML copy of the Team Section for crawlers (React replaces it on mount). Mirrors what each style shows.
$bpsc_ssr_map = array(
	array( 'tag' => 'p', 'text' => 'team.heading.subtitle', 'if' => 'styleSl!=styleTwo' ),
	array( 'tag' => 'h3', 'text' => 'team.heading.title', 'if' => 'styleSl=styleDefault' ),
	array( 'tag' => 'h2', 'text' => 'team.heading.title', 'if' => 'styleSl=styleOne' ),
	array( 'tag' => 'h2', 'text' => array( 'team.heading.highlightText', 'team.heading.titleText' ), 'if' => 'styleSl=styleTwo' ),
	array( 'tag' => 'p', 'text' => array( 'team.heading.descriptionLine1', 'team.heading.descriptionLine2' ), 'if' => 'styleSl=styleTwo' ),
	array(
		'each'  => 'team.items',
		'nodes' => array(
			// React treats an empty, "#" or bare "https://" profile link as no link.
			array( 'tag' => 'a', 'url' => 'portfoloLink', 'text' => 'name', 'tab' => 'isOpenNewTab', 'if' => 'portfoloLink!=https://|http://|https:/|http:/' ),
			array( 'tag' => 'p', 'text' => 'name', 'if' => array( 'portfoloLink=https://|http://|https:/|http:/', '/styleSl=styleDefault' ) ),
			array( 'tag' => 'h4', 'text' => 'name', 'if' => array( 'portfoloLink=https://|http://|https:/|http:/', '/styleSl=styleOne' ) ),
			array( 'tag' => 'h5', 'text' => 'name', 'if' => array( 'portfoloLink=https://|http://|https:/|http:/', '/styleSl=styleTwo' ) ),
			array( 'tag' => 'p', 'text' => 'role' ),
			array( 'tag' => 'p', 'text' => 'description', 'if' => '/styleSl=styleTwo' ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
