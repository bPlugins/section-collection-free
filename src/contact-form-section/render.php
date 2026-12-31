<?php
/**
 * Contact Form Section - server-side render.
 *
 * Emits the hydration node for view.js. The field configuration (which fields
 * are on / required, the dropdown choices) and the notification settings
 * (recipient, subject) are registered server-side keyed by an opaque form id and
 * the recipient is then REMOVED from the attributes, so it never reaches the
 * browser. Submissions are validated against the stored configuration only.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';

$bpsc_cf_id      = wp_unique_id( 'bpscContactForm-' );
$bpsc_cf_attrs   = is_array( $attributes ) ? $attributes : [];
$bpsc_cf_fields  = isset( $bpsc_cf_attrs['fields'] ) && is_array( $bpsc_cf_attrs['fields'] ) ? $bpsc_cf_attrs['fields'] : [];
$bpsc_cf_notify  = isset( $bpsc_cf_attrs['notify'] ) && is_array( $bpsc_cf_attrs['notify'] ) ? $bpsc_cf_attrs['notify'] : [];
$bpsc_cf_post_id = isset( $block->context['postId'] ) ? (int) $block->context['postId'] : (int) get_the_ID();
$bpsc_cf_form_id = '';

// Position of this form among the contact forms of the same post in this request. A request-wide
// global, not a `static`: this file is included from a render closure, where a static variable is
// not reliably shared between blocks (every form on a page got position 1 and the same form id).
if ( ! isset( $GLOBALS['bpsc_cf_positions'] ) || ! is_array( $GLOBALS['bpsc_cf_positions'] ) ) {
	$GLOBALS['bpsc_cf_positions'] = [];
}
$GLOBALS['bpsc_cf_positions'][ $bpsc_cf_post_id ] = ( isset( $GLOBALS['bpsc_cf_positions'][ $bpsc_cf_post_id ] ) ? (int) $GLOBALS['bpsc_cf_positions'][ $bpsc_cf_post_id ] : 0 ) + 1;
$bpsc_cf_position = $GLOBALS['bpsc_cf_positions'][ $bpsc_cf_post_id ];

// A REST render (the core block-renderer endpoint, edit_posts only) never stores form settings.
if ( class_exists( 'BPSCContactNotify' ) && ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
	// Server-trusted configuration: the only thing submissions are validated against.
	$bpsc_cf_config = [];
	foreach ( [ 'name', 'phone', 'subject', 'dropdown', 'message', 'consent' ] as $bpsc_cf_key ) {
		$bpsc_cf_field                   = isset( $bpsc_cf_fields[ $bpsc_cf_key ] ) && is_array( $bpsc_cf_fields[ $bpsc_cf_key ] ) ? $bpsc_cf_fields[ $bpsc_cf_key ] : [];
		$bpsc_cf_config[ $bpsc_cf_key ] = [
			'on'       => ! empty( $bpsc_cf_field['on'] ),
			'required' => ! empty( $bpsc_cf_field['required'] ),
		];
	}

	$bpsc_cf_options = [];
	if ( isset( $bpsc_cf_attrs['dropdownOptions'] ) && is_array( $bpsc_cf_attrs['dropdownOptions'] ) ) {
		foreach ( $bpsc_cf_attrs['dropdownOptions'] as $bpsc_cf_option ) {
			if ( is_array( $bpsc_cf_option ) && isset( $bpsc_cf_option['label'] ) && is_scalar( $bpsc_cf_option['label'] ) ) {
				$bpsc_cf_options[] = (string) $bpsc_cf_option['label'];
			}
		}
	}
	$bpsc_cf_config['dropdown']['options'] = $bpsc_cf_options;
	$bpsc_cf_config['dropdown']['label']   = isset( $bpsc_cf_fields['dropdown']['label'] ) ? (string) $bpsc_cf_fields['dropdown']['label'] : '';
	$bpsc_cf_config['notify']              = [
		'enabled'   => ! empty( $bpsc_cf_notify['enabled'] ),
		'recipient' => isset( $bpsc_cf_notify['recipient'] ) && BPSCContactNotify::canUseRecipient( $bpsc_cf_post_id ) ? (string) $bpsc_cf_notify['recipient'] : '',
		'subject'   => isset( $bpsc_cf_notify['subject'] ) ? (string) $bpsc_cf_notify['subject'] : '',
	];

	$bpsc_cf_form_id = BPSCContactNotify::formId( $bpsc_cf_post_id, $bpsc_cf_position );
	// A form that is not part of this post (preview, Query Loop …) never changes this post's settings.
	if ( ! BPSCContactNotify::isStored( $bpsc_cf_form_id, $bpsc_cf_config ) && ! BPSCFormSource::ownsPost( $bpsc_cf_post_id, $block ) ) {
		$bpsc_cf_form_id = BPSCContactNotify::guestFormId( BPSCFormSource::guestKey( $bpsc_cf_post_id ), $bpsc_cf_position );
		if ( ! BPSCContactNotify::canUseRecipient( BPSCFormSource::recipientPost( $bpsc_cf_post_id ) ) ) {
			$bpsc_cf_config['notify']['recipient'] = '';
		}
	}
	BPSCContactNotify::register( $bpsc_cf_form_id, $bpsc_cf_config );
}

// Sanitize rich-text copy server-side: block attributes are not run through
// kses on save, and the front end renders heading/text as HTML.
$bpsc_cf_kses = [
	'strong' => [],
	'b'      => [],
	'em'     => [],
	'i'      => [],
	'br'     => [],
	'span'   => [ 'class' => true ],
	'a'      => [ 'href' => true, 'target' => true, 'rel' => true ],
];
foreach ( [ 'heading', 'text' ] as $bpsc_cf_key ) {
	if ( isset( $bpsc_cf_attrs['content'][ $bpsc_cf_key ] ) ) {
		$bpsc_cf_attrs['content'][ $bpsc_cf_key ] = wp_kses(
			(string) $bpsc_cf_attrs['content'][ $bpsc_cf_key ],
			$bpsc_cf_kses,
			[ 'http', 'https', 'mailto', 'tel' ]
		);
	}
}

// Never expose notification settings to the browser.
unset( $bpsc_cf_attrs['notify'] );

// Dropdown choices reach the browser as labels only (value == label).
if ( isset( $bpsc_cf_attrs['dropdownOptions'] ) && is_array( $bpsc_cf_attrs['dropdownOptions'] ) ) {
	$bpsc_cf_clean_options = [];
	foreach ( $bpsc_cf_attrs['dropdownOptions'] as $bpsc_cf_i => $bpsc_cf_option ) {
		if ( is_array( $bpsc_cf_option ) && isset( $bpsc_cf_option['label'] ) && is_scalar( $bpsc_cf_option['label'] ) ) {
			$bpsc_cf_clean_options[] = [
				'id'    => isset( $bpsc_cf_option['id'] ) && is_scalar( $bpsc_cf_option['id'] ) ? (string) $bpsc_cf_option['id'] : 'd' . $bpsc_cf_i,
				'label' => (string) $bpsc_cf_option['label'],
			];
		}
	}
	$bpsc_cf_attrs['dropdownOptions'] = $bpsc_cf_clean_options;
}

// URLs: http(s) only (mailto/tel are built client-side from the info fields).
if ( isset( $bpsc_cf_attrs['form']['redirectUrl'] ) ) {
	$bpsc_cf_attrs['form']['redirectUrl'] = esc_url_raw( (string) $bpsc_cf_attrs['form']['redirectUrl'], [ 'http', 'https' ] );
}
if ( isset( $bpsc_cf_attrs['fields']['consent']['privacyUrl'] ) ) {
	$bpsc_cf_attrs['fields']['consent']['privacyUrl'] = esc_url_raw( (string) $bpsc_cf_attrs['fields']['consent']['privacyUrl'], [ 'http', 'https' ] );
}
if ( isset( $bpsc_cf_attrs['social'] ) && is_array( $bpsc_cf_attrs['social'] ) ) {
	foreach ( $bpsc_cf_attrs['social'] as $bpsc_cf_i => $bpsc_cf_item ) {
		if ( ! is_array( $bpsc_cf_item ) ) {
			unset( $bpsc_cf_attrs['social'][ $bpsc_cf_i ] );
			continue;
		}
		$bpsc_cf_attrs['social'][ $bpsc_cf_i ]['url']     = isset( $bpsc_cf_item['url'] ) ? esc_url_raw( (string) $bpsc_cf_item['url'], [ 'http', 'https' ] ) : '';
		$bpsc_cf_attrs['social'][ $bpsc_cf_i ]['network'] = isset( $bpsc_cf_item['network'] ) ? sanitize_key( (string) $bpsc_cf_item['network'] ) : '';
	}
	$bpsc_cf_attrs['social'] = array_values( $bpsc_cf_attrs['social'] );
}
if ( isset( $bpsc_cf_attrs['content']['image']['url'] ) ) {
	$bpsc_cf_attrs['content']['image']['url'] = esc_url_raw( (string) $bpsc_cf_attrs['content']['image']['url'], [ 'http', 'https' ] );
}

$bpsc_cf_attrs['runtime'] = [
	'endpoint' => esc_url_raw( rest_url( 'bpsc/v1/submit/contact' ) ),
	'formId'   => $bpsc_cf_form_id,
	'sourceId' => $bpsc_cf_post_id,
];

// 2.1.3: plain-HTML copy of the Contact Form Section for crawlers (React replaces it on mount).
// Printed from the cleaned $bpsc_cf_attrs. Styles 1/3/4: info panel (heading + contact details) then the form;
// styles 2/5: heading, form, then the contact details. Form: title, field labels and the button text only.
$bpsc_ssr_heading = array(
	array( 'tag' => 'p', 'text' => 'content.eyebrow', 'if' => 'elements.isEyebrow' ),
	array( 'tag' => 'h2', 'text' => 'content.heading', 'if' => 'elements.isHeading' ),
	array( 'tag' => 'p', 'text' => 'content.text', 'if' => 'elements.isText' ),
);
$bpsc_ssr_info    = array(
	array( 'tag' => 'p', 'text' => array( 'info.phoneLabel', 'info.phone' ), 'if' => array( 'elements.isPhone', 'info.phone' ) ),
	array( 'tag' => 'p', 'text' => array( 'info.emailLabel', 'info.email' ), 'if' => array( 'elements.isEmail', 'info.email' ) ),
	array( 'tag' => 'p', 'text' => array( 'info.addressLabel', 'info.address' ), 'if' => array( 'elements.isAddress', 'info.address' ) ),
	array( 'tag' => 'p', 'text' => 'info.hoursLabel', 'if' => array( 'elements.isHours', 'hours' ) ),
	array(
		'if'    => 'elements.isHours',
		'each'  => 'hours',
		'nodes' => array( array( 'tag' => 'p', 'text' => array( 'day', 'time' ) ) ),
	),
);
$bpsc_ssr_form    = array(
	array( 'tag' => 'h3', 'text' => 'content.formTitle', 'if' => 'elements.isFormTitle' ),
	array( 'tag' => 'p', 'text' => 'fields.name.label', 'if' => 'fields.name.on' ),
	array( 'tag' => 'p', 'text' => 'fields.email.label' ),
	array( 'tag' => 'p', 'text' => 'fields.phone.label', 'if' => 'fields.phone.on' ),
	array( 'tag' => 'p', 'text' => 'fields.subject.label', 'if' => 'fields.subject.on' ),
	array( 'tag' => 'p', 'text' => 'fields.dropdown.label', 'if' => array( 'fields.dropdown.on', 'dropdownOptions' ) ),
	array( 'tag' => 'p', 'text' => 'fields.message.label', 'if' => 'fields.message.on' ),
	array( 'tag' => 'p', 'text' => 'content.buttonText' ),
	array( 'tag' => 'p', 'text' => 'content.finePrint', 'if' => 'elements.isFinePrint' ),
);
$bpsc_ssr_map     = array(
	array(
		'if'    => 'themeStyle.theme!=style-2|style-5',
		'nodes' => array(
			array(
				'if'    => 'elements.isInfoPanel',
				'nodes' => array_merge( $bpsc_ssr_heading, $bpsc_ssr_info ),
			),
			array( 'nodes' => $bpsc_ssr_form ),
		),
	),
	array(
		'if'    => 'themeStyle.theme=style-2|style-5',
		'nodes' => array(
			array( 'nodes' => $bpsc_ssr_heading ),
			array( 'nodes' => $bpsc_ssr_form ),
			array(
				'if'    => 'elements.isInfoPanel',
				'nodes' => $bpsc_ssr_info,
			),
		),
	),
);
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $bpsc_cf_id ); ?>' data-attributes='<?php echo esc_attr( bpsc_data_json( $bpsc_cf_attrs ) ); ?>'><?php bpsc_ssr_print( $bpsc_cf_attrs, $bpsc_ssr_map ); ?></div>
