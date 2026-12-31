<?php
/**
 * Server-trusted configuration and admin email notification for the Contact
 * Form block.
 *
 * The block's render.php registers the field configuration (which fields are
 * on / required, the dropdown choices) and the notification settings (recipient,
 * subject) here, keyed by an opaque form id. Submissions are validated ONLY
 * against this stored configuration, and the recipient never reaches the
 * browser: the browser only sends the form id back.
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

class BPSCContactNotify {
	const OPTION  = 'bpsc_contact_forms';
	const MAX_AGE = 15552000; // 180 days: forms not rendered for this long are pruned.
	const REFRESH = 86400;    // Re-stamp an unchanged form at most once a day.

	public function __construct() {
		add_action( 'bpsc_entry_created', [ $this, 'onEntryCreated' ], 10, 3 );
	}

	/** Opaque, stable id: the page plus the block's position among contact blocks of the request. */
	public static function formId( $post_id, $position ) {
		return substr( md5( 'contact|' . (int) $post_id . '|' . (int) $position . '|' . wp_salt( 'auth' ) ), 0, 20 );
	}

	/** Id of a form that does not belong to the post it renders for (see BPSCFormSource). */
	public static function guestFormId( $key, $position ) {
		return substr( md5( 'contact|' . $key . '|' . (int) $position . '|' . wp_salt( 'auth' ) ), 0, 20 );
	}

	/** Whether exactly these settings are already stored for the form. */
	public static function isStored( $form_id, array $config ) {
		$old = self::config( $form_id );
		if ( ! is_array( $old ) ) {
			return false;
		}
		unset( $old['ts'] );
		return self::normalise( $config ) === $old;
	}

	/**
	 * Normalise raw block settings into the stored shape.
	 *
	 * @param array $config Raw config from render.php.
	 * @return array
	 */
	private static function normalise( array $config ) {
		$flag = function ( $group, $key ) use ( $config ) {
			return ! empty( $config[ $group ][ $key ] );
		};

		$options = [];
		if ( ! empty( $config['dropdown']['options'] ) && is_array( $config['dropdown']['options'] ) ) {
			foreach ( $config['dropdown']['options'] as $option ) {
				$option = trim( sanitize_text_field( is_scalar( $option ) ? (string) $option : '' ) );
				if ( '' !== $option ) {
					$options[] = mb_substr( $option, 0, 80 );
				}
				if ( count( $options ) >= 20 ) {
					break;
				}
			}
		}

		$recipient = isset( $config['notify']['recipient'] ) && is_scalar( $config['notify']['recipient'] ) ? (string) $config['notify']['recipient'] : '';
		$subject   = isset( $config['notify']['subject'] ) ? $config['notify']['subject'] : '';
		$label     = isset( $config['dropdown']['label'] ) ? $config['dropdown']['label'] : '';

		return [
			'name'     => [ 'on' => $flag( 'name', 'on' ), 'required' => $flag( 'name', 'required' ) ],
			'phone'    => [ 'on' => $flag( 'phone', 'on' ), 'required' => $flag( 'phone', 'required' ) ],
			'subject'  => [ 'on' => $flag( 'subject', 'on' ), 'required' => $flag( 'subject', 'required' ) ],
			'message'  => [ 'on' => $flag( 'message', 'on' ), 'required' => $flag( 'message', 'required' ) ],
			'consent'  => [ 'on' => $flag( 'consent', 'on' ), 'required' => $flag( 'consent', 'required' ) ],
			'dropdown' => [
				'on'       => $flag( 'dropdown', 'on' ) && count( $options ) > 0,
				'required' => $flag( 'dropdown', 'required' ),
				'label'    => mb_substr( self::singleLine( $label ), 0, 80 ),
				'options'  => $options,
			],
			'notify'   => [
				'enabled'   => $flag( 'notify', 'enabled' ),
				'recipient' => is_email( $recipient ) ? sanitize_email( $recipient ) : '',
				'subject'   => mb_substr( self::singleLine( $subject ), 0, 200 ),
			],
		];
	}

	/**
	 * Whether a block on this post may send notifications to its own custom recipient.
	 * Only a published (or private) post qualifies: only users who may publish can put a post
	 * there, so a draft or a preview by e.g. a Contributor can never point the mail elsewhere;
	 * it falls back to the site admin. Non-post contexts (site templates, widgets) are kept.
	 *
	 * @param int $post_id Post the block renders in (0 = none).
	 * @return bool
	 */
	public static function canUseRecipient( $post_id ) {
		$post = $post_id ? get_post( (int) $post_id ) : null;
		if ( ! $post ) {
			// No post: a front-end template or widget render. Never a REST render: the core
			// block-renderer endpoint needs only edit_posts, so a Contributor could pick the recipient.
			return ! ( defined( 'REST_REQUEST' ) && REST_REQUEST );
		}
		if ( in_array( $post->post_type, [ 'wp_template', 'wp_template_part' ], true ) ) {
			return true;
		}
		return in_array( $post->post_status, [ 'publish', 'private' ], true );
	}

	/**
	 * Store the configuration for a form. Called from render.php; writes only
	 * when something changed (or once a day to keep the record alive).
	 *
	 * @param string $form_id Opaque form id.
	 * @param array  $config  Raw config (see normalise()).
	 */
	public static function register( $form_id, array $config ) {
		$form_id = self::cleanId( $form_id );
		if ( '' === $form_id ) {
			return;
		}

		$map = get_option( self::OPTION, [] );
		$map = is_array( $map ) ? $map : [];
		$now = time();

		$entry = self::normalise( $config );

		if ( isset( $map[ $form_id ] ) && is_array( $map[ $form_id ] ) ) {
			$old = $map[ $form_id ];
			$ts  = isset( $old['ts'] ) ? (int) $old['ts'] : 0;
			unset( $old['ts'] );
			if ( $old === $entry && ( $now - $ts ) < self::REFRESH ) {
				return;
			}
		}

		$entry['ts']     = $now;
		$map[ $form_id ] = $entry;

		foreach ( $map as $id => $row ) {
			if ( ! is_array( $row ) || ! isset( $row['ts'] ) || ( $now - (int) $row['ts'] ) > self::MAX_AGE ) {
				unset( $map[ $id ] );
			}
		}

		update_option( self::OPTION, $map, false );
	}

	/** @return array|null Stored config for a form id, or null when unknown. */
	public static function config( $form_id ) {
		$form_id = self::cleanId( $form_id );
		if ( '' === $form_id ) {
			return null;
		}
		$map = get_option( self::OPTION, [] );
		return is_array( $map ) && isset( $map[ $form_id ] ) && is_array( $map[ $form_id ] ) ? $map[ $form_id ] : null;
	}

	/**
	 * Email the site owner. Never throws and never affects the stored message.
	 *
	 * @param string $module_key Module key.
	 * @param int    $entry_id   Entry id.
	 * @param array  $fields     Entry fields (email, data, source_id, source_url).
	 */
	public function onEntryCreated( $module_key, $entry_id, $fields ) {
		if ( 'contact' !== $module_key || ! is_array( $fields ) || empty( $fields['data']['form_id'] ) ) {
			return;
		}

		try {
			$cfg = self::config( $fields['data']['form_id'] );
			if ( ! is_array( $cfg ) || empty( $cfg['notify']['enabled'] ) ) {
				return;
			}

			$notify    = $cfg['notify'];
			$recipient = ! empty( $notify['recipient'] ) && is_email( $notify['recipient'] ) ? $notify['recipient'] : get_option( 'admin_email' );
			if ( ! is_email( $recipient ) ) {
				return;
			}

			$data    = $fields['data'];
			$name    = isset( $data['name'] ) ? self::singleLine( $data['name'] ) : '';
			$visitor = isset( $fields['email'] ) ? sanitize_email( (string) $fields['email'] ) : '';
			$site    = wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES );

			$subject = ! empty( $notify['subject'] ) ? $notify['subject'] : __( 'New message from {name}', 'section-collection' );
			$subject = str_replace(
				[ '{name}', '{subject}', '{site}' ],
				[
					'' !== $name ? $name : $visitor,
					isset( $data['subject'] ) ? self::singleLine( $data['subject'] ) : '',
					self::singleLine( $site ),
				],
				$subject
			);
			$subject = self::singleLine( $subject );

			$lines = [];
			if ( '' !== $name ) {
				/* translators: %s: visitor name. */
				$lines[] = sprintf( __( 'Name: %s', 'section-collection' ), $name );
			}
			/* translators: %s: visitor email address. */
			$lines[] = sprintf( __( 'Email: %s', 'section-collection' ), self::singleLine( $fields['email'] ) );
			if ( ! empty( $data['phone'] ) ) {
				/* translators: %s: visitor phone number. */
				$lines[] = sprintf( __( 'Phone: %s', 'section-collection' ), self::singleLine( $data['phone'] ) );
			}
			if ( ! empty( $data['subject'] ) ) {
				/* translators: %s: message subject. */
				$lines[] = sprintf( __( 'Subject: %s', 'section-collection' ), self::singleLine( $data['subject'] ) );
			}
			if ( ! empty( $data['choice'] ) ) {
				$label   = ! empty( $data['choice_label'] ) ? self::singleLine( $data['choice_label'] ) : __( 'Topic', 'section-collection' );
				$lines[] = $label . ': ' . self::singleLine( $data['choice'] );
			}
			if ( ! empty( $data['message'] ) ) {
				$lines[] = '';
				$lines[] = __( 'Message:', 'section-collection' );
				$lines[] = wp_strip_all_tags( (string) $data['message'] );
			}
			if ( ! empty( $fields['source_url'] ) ) {
				$lines[] = '';
				/* translators: %s: page URL. */
				$lines[] = sprintf( __( 'Page: %s', 'section-collection' ), esc_url_raw( $fields['source_url'] ) );
			}
			$lines[] = '';
			/* translators: %s: admin URL of the Submissions page. */
			$lines[] = sprintf( __( 'View all messages: %s', 'section-collection' ), admin_url( 'admin.php?page=section-collection-submissions' ) );

			$headers = [ 'Content-Type: text/plain; charset=UTF-8' ];
			if ( '' !== $visitor && is_email( $visitor ) ) {
				$clean_name = trim( str_replace( [ '"', '<', '>', ',', ';', "\r", "\n" ], '', $name ) );
				$headers[]  = 'Reply-To: ' . ( '' !== $clean_name ? '"' . $clean_name . '" <' . $visitor . '>' : $visitor );
			}

			wp_mail( $recipient, $subject, implode( "\n", $lines ), $headers );
		} catch ( \Throwable $e ) { // phpcs:ignore Generic.CodeAnalysis.EmptyStatement.DetectedCatch
			// Notification failure must never make the submission fail.
			return;
		}
	}

	private static function cleanId( $id ) {
		return is_scalar( $id ) ? substr( strtolower( preg_replace( '/[^a-z0-9]/i', '', (string) $id ) ), 0, 32 ) : '';
	}

	/** Strip CR/LF (header injection) and control characters. */
	private static function singleLine( $value ) {
		$value = is_scalar( $value ) ? (string) $value : '';
		$value = preg_replace( '/[\r\n\t\x00-\x1F\x7F]+/', ' ', $value );
		return trim( wp_strip_all_tags( $value ) );
	}
}
