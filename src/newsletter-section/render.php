<?php
/**
 * Newsletter Section - server-side render.
 *
 * Emits the hydration node for view.js. The admin-notification settings
 * (recipient, subject) are registered server-side keyed by an opaque form id
 * and then REMOVED from the attributes, so they never reach the browser.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';

$bpsc_nl_id      = wp_unique_id( 'bpscNewsletterSection-' );
$bpsc_nl_attrs   = is_array( $attributes ) ? $attributes : [];
$bpsc_nl_notify  = isset( $bpsc_nl_attrs['notify'] ) && is_array( $bpsc_nl_attrs['notify'] ) ? $bpsc_nl_attrs['notify'] : [];
$bpsc_nl_form    = isset( $bpsc_nl_attrs['form'] ) && is_array( $bpsc_nl_attrs['form'] ) ? $bpsc_nl_attrs['form'] : [];
$bpsc_nl_mode    = isset( $bpsc_nl_form['mode'] ) && 'external' === $bpsc_nl_form['mode'] ? 'external' : 'store';
$bpsc_nl_post_id = isset( $block->context['postId'] ) ? (int) $block->context['postId'] : (int) get_the_ID();
$bpsc_nl_form_id = '';

// Position among the newsletter blocks of the same post in this request. A request-wide global,
// not a `static`: a static inside this render file was not shared between blocks, so every block
// on a page got position 1 (one shared id, and the last block's notification settings won).
if ( ! isset( $GLOBALS['bpsc_nl_positions'] ) || ! is_array( $GLOBALS['bpsc_nl_positions'] ) ) {
	$GLOBALS['bpsc_nl_positions'] = [];
}
$GLOBALS['bpsc_nl_positions'][ $bpsc_nl_post_id ] = ( isset( $GLOBALS['bpsc_nl_positions'][ $bpsc_nl_post_id ] ) ? (int) $GLOBALS['bpsc_nl_positions'][ $bpsc_nl_post_id ] : 0 ) + 1;
$bpsc_nl_position = $GLOBALS['bpsc_nl_positions'][ $bpsc_nl_post_id ];

// A REST render (the core block-renderer endpoint, edit_posts only) never stores form settings.
if ( 'store' === $bpsc_nl_mode && class_exists( 'BPSCNewsletterNotify' ) && ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
	$bpsc_nl_form_id = BPSCNewsletterNotify::formId( $bpsc_nl_post_id, $bpsc_nl_position );
	$bpsc_nl_enabled   = ! empty( $bpsc_nl_notify['enabled'] );
	$bpsc_nl_recipient = isset( $bpsc_nl_notify['recipient'] ) && BPSCNewsletterNotify::canUseRecipient( $bpsc_nl_post_id ) ? (string) $bpsc_nl_notify['recipient'] : '';
	$bpsc_nl_subject   = isset( $bpsc_nl_notify['subject'] ) ? (string) $bpsc_nl_notify['subject'] : '';
	// A form that is not part of this post (preview, Query Loop …) never changes this post's settings.
	if ( ! BPSCNewsletterNotify::isStored( $bpsc_nl_form_id, $bpsc_nl_enabled, $bpsc_nl_recipient, $bpsc_nl_subject ) && ! BPSCFormSource::ownsPost( $bpsc_nl_post_id, $block ) ) {
		$bpsc_nl_form_id = BPSCNewsletterNotify::guestFormId( BPSCFormSource::guestKey( $bpsc_nl_post_id ), $bpsc_nl_position );
		if ( ! BPSCNewsletterNotify::canUseRecipient( BPSCFormSource::recipientPost( $bpsc_nl_post_id ) ) ) {
			$bpsc_nl_recipient = '';
		}
	}
	BPSCNewsletterNotify::register( $bpsc_nl_form_id, $bpsc_nl_enabled, $bpsc_nl_recipient, $bpsc_nl_subject );
}

// Sanitize rich-text copy server-side: block attributes are not run through
// kses on save, and the front end renders heading/sub-heading as HTML.
$bpsc_nl_kses = [
	'strong' => [],
	'b'      => [],
	'em'     => [],
	'i'      => [],
	'br'     => [],
	'span'   => [ 'class' => true ],
	'a'      => [ 'href' => true, 'target' => true, 'rel' => true ],
];
foreach ( [ 'heading', 'subheading' ] as $bpsc_nl_key ) {
	if ( isset( $bpsc_nl_attrs['content'][ $bpsc_nl_key ] ) ) {
		$bpsc_nl_attrs['content'][ $bpsc_nl_key ] = wp_kses(
			(string) $bpsc_nl_attrs['content'][ $bpsc_nl_key ],
			$bpsc_nl_kses,
			[ 'http', 'https', 'mailto', 'tel' ]
		);
	}
}

// Never expose notification settings to the browser.
unset( $bpsc_nl_attrs['notify'] );

// External mode: only https action URLs are allowed.
if ( isset( $bpsc_nl_attrs['form']['externalAction'] ) ) {
	$bpsc_nl_action = esc_url_raw( (string) $bpsc_nl_attrs['form']['externalAction'], [ 'https' ] );
	$bpsc_nl_attrs['form']['externalAction'] = $bpsc_nl_action;
}

$bpsc_nl_attrs['runtime'] = [
	'endpoint' => esc_url_raw( rest_url( 'bpsc/v1/submit/newsletter' ) ),
	'formId'   => $bpsc_nl_form_id,
	'sourceId' => $bpsc_nl_post_id,
];

// 2.1.3: plain-HTML copy of the Newsletter for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'p', 'text' => 'content.eyebrow', 'if' => 'elements.isEyebrow' ),
	array( 'tag' => 'h2', 'text' => 'content.heading', 'if' => 'elements.isHeading' ),
	array( 'tag' => 'p', 'text' => 'content.subheading', 'if' => 'elements.isSubheading' ),
	array( 'each' => 'benefits', 'nodes' => array( array( 'tag' => 'p', 'text' => 'text' ) ), 'if' => array( 'elements.isBenefits', 'themeStyle.theme!=style-5' ) ),
	array( 'tag' => 'p', 'text' => 'content.proofText', 'if' => array( 'elements.isSocialProof', 'themeStyle.theme=style-2|style-5' ) ),
	array( 'tag' => 'p', 'text' => 'content.buttonText' ),
	array( 'tag' => 'a', 'url' => 'content.privacyUrl', 'text' => 'content.privacyLabel', 'if' => array( 'elements.isConsent', 'content.privacyUrl' ) ),
	array( 'tag' => 'p', 'text' => 'content.finePrint', 'if' => 'elements.isFinePrint' ),
	array( 'tag' => 'p', 'text' => 'content.proofText', 'if' => array( 'elements.isSocialProof', 'themeStyle.theme!=style-2|style-5' ) ),
);
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $bpsc_nl_id ); ?>' data-attributes='<?php echo esc_attr( bpsc_data_json( $bpsc_nl_attrs ) ); ?>'><?php bpsc_ssr_print( $bpsc_nl_attrs, $bpsc_ssr_map ); ?></div>
