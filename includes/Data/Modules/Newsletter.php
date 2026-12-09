<?php
/**
 * Newsletter subscribers data module.
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'BPSCNewsletterModule' ) ) {
	class BPSCNewsletterModule extends BPSCDataModule {
		public function key() {
			return 'newsletter';
		}

		public function label() {
			return __( 'Newsletter Subscribers', 'section-collection' );
		}

		public function menuLabel() {
			return __( 'Newsletters', 'section-collection' );
		}

		public function block() {
			return 'bpsc/newsletter-section';
		}

		public function columns() {
			return [
				'email'   => __( 'Email', 'section-collection' ),
				'name'    => __( 'Name', 'section-collection' ),
				'consent' => __( 'Consent', 'section-collection' ),
				'source'  => __( 'Source', 'section-collection' ),
				'date'    => __( 'Date', 'section-collection' ),
			];
		}

		public function emptyMessage() {
			return __( 'No subscribers yet. Add the Newsletter section to a page to start collecting emails.', 'section-collection' );
		}

		public function cell( $column, array $row ) {
			if ( 'consent' === $column ) {
				return ! empty( $row['fields']['consent'] ) ? __( 'Yes', 'section-collection' ) : __( 'No', 'section-collection' );
			}
			return parent::cell( $column, $row );
		}

		public function sanitize( array $raw ) {
			$email = isset( $raw['email'] ) && is_scalar( $raw['email'] ) ? sanitize_email( (string) $raw['email'] ) : '';
			if ( '' === $email || ! is_email( $email ) || strlen( $email ) > 190 ) {
				return new WP_Error( 'bpsc_invalid_email', __( 'Please enter a valid email address.', 'section-collection' ), [ 'status' => 400 ] );
			}

			$name    = isset( $raw['name'] ) && is_scalar( $raw['name'] ) ? sanitize_text_field( (string) $raw['name'] ) : '';
			$consent = isset( $raw['consent'] ) && is_scalar( $raw['consent'] ) && ! in_array( (string) $raw['consent'], [ '', '0', 'false' ], true );

			// Identifies the block instance the form came from (see the block's render.php).
			$form_id = isset( $raw['form_id'] ) && is_scalar( $raw['form_id'] ) ? substr( strtolower( preg_replace( '/[^a-z0-9]/i', '', (string) $raw['form_id'] ) ), 0, 32 ) : '';

			$data = [
				'name'    => mb_substr( $name, 0, 120 ),
				'consent' => $consent ? 1 : 0,
			];
			if ( '' !== $form_id ) {
				$data['form_id'] = $form_id;
			}

			return [
				'email' => strtolower( $email ),
				'data'  => $data,
			];
		}

		public function isDuplicate( array $clean ) {
			return BPSCEntries::exists( $this->key(), $clean['email'] );
		}
	}
}
