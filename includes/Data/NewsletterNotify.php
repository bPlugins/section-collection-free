<?php
/**
 * Optional admin email notification for new newsletter subscribers.
 *
 * The recipient and subject are configured in the Newsletter block, but they
 * are NEVER sent to the browser. The block's render.php registers them here,
 * keyed by an opaque form id; the browser only ever sends that form id back
 * with the subscription, and the listener below looks the settings up.
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

class BPSCNewsletterNotify {
	const OPTION   = 'bpsc_newsletter_notify';
	const MAX_AGE  = 15552000; // 180 days: forms not rendered for this long are pruned.
	const REFRESH  = 86400;    // Re-stamp an unchanged form at most once a day.

	public function __construct() {
		add_action( 'bpsc_entry_created', [ $this, 'onEntryCreated' ], 10, 3 );
	}

	/**
	 * Opaque, stable id for a block instance: the page it sits on plus its
	 * position among the newsletter blocks of that request. It does not depend
	 * on the notification settings, so editing the recipient updates the same
	 * record instead of leaving the old recipient behind.
	 */
	public static function formId( $post_id, $position ) {
		return substr( md5( (int) $post_id . '|' . (int) $position . '|' . wp_salt( 'auth' ) ), 0, 20 );
	}

	/** Id of a form that does not belong to the post it renders for (see BPSCFormSource). */
	public static function guestFormId( $key, $position ) {
		return substr( md5( 'newsletter|' . $key . '|' . (int) $position . '|' . wp_salt( 'auth' ) ), 0, 20 );
	}

	/** Whether exactly these settings are already stored for the form (off = nothing stored). */
	public static function isStored( $form_id, $enabled, $recipient, $subject ) {
		$map = get_option( self::OPTION, [] );
		$old = is_array( $map ) && isset( $map[ $form_id ] ) && is_array( $map[ $form_id ] ) ? $map[ $form_id ] : null;
		if ( ! $enabled || ! $old ) {
			return ! $enabled && ! $old;
		}
		return isset( $old['recipient'], $old['subject'] )
			&& ( is_email( $recipient ) ? sanitize_email( $recipient ) : '' ) === $old['recipient']
			&& self::singleLine( $subject ) === $old['subject'];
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
	 * Store (or drop) the notification settings for a form. Called from the
	 * block's render.php; writes only when something changed.
	 *
	 * @param string $form_id Opaque form id.
	 * @param bool   $enabled Whether the owner turned notifications on.
	 * @param string $recipient Recipient (empty = site admin).
	 * @param string $subject Subject line.
	 */
	public static function register( $form_id, $enabled, $recipient, $subject ) {
		$form_id = self::cleanId( $form_id );
		if ( '' === $form_id ) {
			return;
		}

		$map = get_option( self::OPTION, [] );
		$map = is_array( $map ) ? $map : [];
		$now = time();

		if ( ! $enabled ) {
			if ( isset( $map[ $form_id ] ) ) {
				unset( $map[ $form_id ] );
				update_option( self::OPTION, $map, false );
			}
			return;
		}

		$entry = [
			'recipient' => is_email( $recipient ) ? sanitize_email( $recipient ) : '',
			'subject'   => self::singleLine( $subject ),
		];

		if ( isset( $map[ $form_id ] ) && is_array( $map[ $form_id ] ) ) {
			$old     = $map[ $form_id ];
			$changed = ( isset( $old['recipient'] ) ? $old['recipient'] : null ) !== $entry['recipient']
				|| ( isset( $old['subject'] ) ? $old['subject'] : null ) !== $entry['subject'];
			if ( ! $changed && isset( $old['ts'] ) && ( $now - (int) $old['ts'] ) < self::REFRESH ) {
				return;
			}
		}

		$entry['ts']       = $now;
		$map[ $form_id ]   = $entry;

		foreach ( $map as $id => $row ) {
			if ( ! isset( $row['ts'] ) || ( $now - (int) $row['ts'] ) > self::MAX_AGE ) {
				unset( $map[ $id ] );
			}
		}

		update_option( self::OPTION, $map, false );
	}

	/**
	 * Send the notification. Never throws and never affects the subscription.
	 *
	 * @param string $module_key Module key.
	 * @param int    $entry_id   Entry id.
	 * @param array  $fields     Entry fields (email, data, source_id, source_url).
	 */
	public function onEntryCreated( $module_key, $entry_id, $fields ) {
		if ( 'newsletter' !== $module_key || ! is_array( $fields ) || empty( $fields['data']['form_id'] ) ) {
			return;
		}

		try {
			$form_id = self::cleanId( $fields['data']['form_id'] );
			$map     = get_option( self::OPTION, [] );
			if ( '' === $form_id || ! is_array( $map ) || empty( $map[ $form_id ] ) || ! is_array( $map[ $form_id ] ) ) {
				return;
			}

			$settings  = $map[ $form_id ];
			$recipient = ! empty( $settings['recipient'] ) && is_email( $settings['recipient'] ) ? $settings['recipient'] : get_option( 'admin_email' );
			if ( ! is_email( $recipient ) ) {
				return;
			}

			$site    = wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES );
			$subject = ! empty( $settings['subject'] ) ? $settings['subject'] : __( 'New newsletter subscriber', 'section-collection' );
			$subject = self::singleLine( str_replace( '{site}', $site, $subject ) );

			$lines   = [];
			/* translators: %s: subscriber email address. */
			$lines[] = sprintf( __( 'New newsletter subscriber: %s', 'section-collection' ), self::singleLine( $fields['email'] ) );
			if ( ! empty( $fields['data']['name'] ) ) {
				/* translators: %s: subscriber name. */
				$lines[] = sprintf( __( 'Name: %s', 'section-collection' ), self::singleLine( $fields['data']['name'] ) );
			}
			if ( ! empty( $fields['source_url'] ) ) {
				/* translators: %s: page URL. */
				$lines[] = sprintf( __( 'Page: %s', 'section-collection' ), esc_url_raw( $fields['source_url'] ) );
			}
			$lines[] = '';
			/* translators: %s: admin URL of the Submissions page. */
			$lines[] = sprintf( __( 'View all subscribers: %s', 'section-collection' ), admin_url( 'admin.php?page=section-collection-submissions' ) );

			wp_mail( $recipient, $subject, implode( "\n", $lines ) );
		} catch ( \Throwable $e ) { // phpcs:ignore Generic.CodeAnalysis.EmptyStatement.DetectedCatch
			// Notification failure must never make the subscription fail.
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
