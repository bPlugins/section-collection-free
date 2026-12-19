<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';
$id = wp_unique_id( 'bBlocksTestPurpose-' );

// 2.1.3: plain-HTML copy of the Orbiting Team for crawlers (React replaces it on mount).
// Each orbit is stored as { "one": [ members ] }, { "two": [ members ] }, and so on up to "ten" (the editor's orbit names).
$bpsc_ssr_map = array(
	array( 'tag' => 'p', 'text' => 'orbitTeam.tag', 'if' => 'options.showTag' ),
	array( 'tag' => 'h2', 'text' => 'orbitTeam.title', 'if' => 'options.showTitle' ),
	array( 'tag' => 'p', 'text' => 'orbitTeam.subTitle', 'if' => 'options.showSubTitle' ),
	array(
		'if'    => '!options.uploadImage',
		'nodes' => array(
			array( 'tag' => 'p', 'text' => 'orbitTeam.brankMark' ),
			array( 'tag' => 'p', 'text' => 'orbitTeam.brankTitle' ),
			array( 'tag' => 'p', 'text' => 'orbitTeam.brankEst' ),
		),
	),
	array(
		'each'  => 'teamMembers',
		'nodes' => array(
			array( 'each' => 'one', 'nodes' => array( array( 'tag' => 'a', 'url' => 'link', 'text' => 'name', 'tab' => '/options.linkOpen' ) ) ),
			array( 'each' => 'two', 'nodes' => array( array( 'tag' => 'a', 'url' => 'link', 'text' => 'name', 'tab' => '/options.linkOpen' ) ) ),
			array( 'each' => 'three', 'nodes' => array( array( 'tag' => 'a', 'url' => 'link', 'text' => 'name', 'tab' => '/options.linkOpen' ) ) ),
			array( 'each' => 'four', 'nodes' => array( array( 'tag' => 'a', 'url' => 'link', 'text' => 'name', 'tab' => '/options.linkOpen' ) ) ),
			array( 'each' => 'five', 'nodes' => array( array( 'tag' => 'a', 'url' => 'link', 'text' => 'name', 'tab' => '/options.linkOpen' ) ) ),
			array( 'each' => 'six', 'nodes' => array( array( 'tag' => 'a', 'url' => 'link', 'text' => 'name', 'tab' => '/options.linkOpen' ) ) ),
			array( 'each' => 'seven', 'nodes' => array( array( 'tag' => 'a', 'url' => 'link', 'text' => 'name', 'tab' => '/options.linkOpen' ) ) ),
			array( 'each' => 'eight', 'nodes' => array( array( 'tag' => 'a', 'url' => 'link', 'text' => 'name', 'tab' => '/options.linkOpen' ) ) ),
			array( 'each' => 'nine', 'nodes' => array( array( 'tag' => 'a', 'url' => 'link', 'text' => 'name', 'tab' => '/options.linkOpen' ) ) ),
			array( 'each' => 'ten', 'nodes' => array( array( 'tag' => 'a', 'url' => 'link', 'text' => 'name', 'tab' => '/options.linkOpen' ) ) ),
		),
	),
);
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>