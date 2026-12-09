<?php
/**
 * Contact messages data module.
 *
 * Validation is driven ONLY by the server-trusted form configuration that the
 * Contact Form block's render.php registers (see BPSCContactNotify). Whatever
 * field list the browser claims is ignored.
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'BPSCContactModule' ) ) {
	class BPSCContactModule extends BPSCDataModule {
		const MAX_EMAIL   = 190;
		const MAX_NAME    = 120;
		const MAX_SUBJECT = 200;
		const MAX_MESSAGE = 5000;

		public function key() {
			return 'contact';
		}

		public function label() {
			return __( 'Contact Messages', 'section-collection' );
		}

		public function menuLabel() {
			return __( 'Contact Messages', 'section-collection' );
		}

		public function block() {
			return 'bpsc/contact-form-section';
		}

		public function columns() {
			return [
				'name'    => __( 'Name', 'section-collection' ),
				'email'   => __( 'Email', 'section-collection' ),
				'subject' => __( 'Subject', 'section-collection' ),
				'message' => __( 'Message', 'section-collection' ),
				'source'  => __( 'Page', 'section-collection' ),
				'date'    => __( 'Date', 'section-collection' ),
			];
		}

		public function emptyMessage() {
			return __( 'No messages yet. Add the Contact Form section to a page to start receiving messages.', 'section-collection' );
		}

		public function cell( $column, array $row ) {
			$fields = isset( $row['fields'] ) && is_array( $row['fields'] ) ? $row['fields'] : [];

			if ( 'message' === $column ) {
				$text = isset( $fields['message'] ) && is_scalar( $fields['message'] ) ? (string) $fields['message'] : '';
				$text = trim( preg_replace( '/\s+/u', ' ', $text ) );
				// mb_substr / mb_strlen are polyfilled by WordPress; mb_strimwidth is not.
				return mb_strlen( $text ) > 90 ? rtrim( mb_substr( $text, 0, 89 ) ) . '…' : $text;
			}

			if ( 'subject' === $column ) {
				$subject = isset( $fields['subject'] ) && is_scalar( $fields['subject'] ) ? (string) $fields['subject'] : '';
				if ( '' === $subject && isset( $fields['choice'] ) && is_scalar( $fields['choice'] ) ) {
					$subject = (string) $fields['choice'];
				}
				return $subject;
			}

			return parent::cell( $column, $row );
		}

		/** CSV gets the whole message, not the one-line preview. */
		public function exportCell( $column, array $row ) {
			if ( 'message' === $column ) {
				$fields = isset( $row['fields'] ) && is_array( $row['fields'] ) ? $row['fields'] : [];
				return isset( $fields['message'] ) && is_scalar( $fields['message'] ) ? (string) $fields['message'] : '';
			}
			return parent::exportCell( $column, $row );
		}

		public function details( array $row ) {
			$f     = isset( $row['fields'] ) && is_array( $row['fields'] ) ? $row['fields'] : [];
			$get   = function ( $key ) use ( $f ) {
				return isset( $f[ $key ] ) && is_scalar( $f[ $key ] ) ? trim( (string) $f[ $key ] ) : '';
			};
			$lines = [];
			$add   = function ( $label, $value, $type = 'text' ) use ( &$lines ) {
				if ( '' !== $value ) {
					$lines[] = [ $label, $value, $type ];
				}
			};

			$add( __( 'Name', 'section-collection' ), $get( 'name' ) );
			$add( __( 'Email', 'section-collection' ), (string) $row['email'], 'email' );
			$add( __( 'Phone', 'section-collection' ), $get( 'phone' ), 'tel' );
			$add( __( 'Subject', 'section-collection' ), $get( 'subject' ) );
			$choice_label = $get( 'choice_label' );
			$add( '' !== $choice_label ? $choice_label : __( 'Topic', 'section-collection' ), $get( 'choice' ) );
			$add( __( 'Message', 'section-collection' ), $get( 'message' ) );
			if ( isset( $f['consent'] ) ) {
				$add( __( 'Consent', 'section-collection' ), ! empty( $f['consent'] ) ? __( 'Yes', 'section-collection' ) : __( 'No', 'section-collection' ) );
			}
			$add( __( 'Page', 'section-collection' ), (string) $row['source_url'], 'url' );
			$add( __( 'Date', 'section-collection' ), (string) $row['created_at'] );

			return $lines;
		}

		/** Two identical messages are legitimate. */
		public function isDuplicate( array $clean ) {
			return false;
		}

		public function sanitize( array $raw ) {
			$form_id = isset( $raw['form_id'] ) && is_scalar( $raw['form_id'] ) ? substr( strtolower( preg_replace( '/[^a-z0-9]/i', '', (string) $raw['form_id'] ) ), 0, 32 ) : '';
			$cfg     = '' !== $form_id && class_exists( 'BPSCContactNotify' ) ? BPSCContactNotify::config( $form_id ) : null;
			if ( ! is_array( $cfg ) ) {
				return new WP_Error( 'bpsc_form_unavailable', __( 'This form is currently unavailable.', 'section-collection' ), [ 'status' => 400 ] );
			}

			$str    = function ( $key ) use ( $raw ) {
				return isset( $raw[ $key ] ) && is_scalar( $raw[ $key ] ) ? (string) $raw[ $key ] : '';
			};
			$on     = function ( $key ) use ( $cfg ) {
				return ! empty( $cfg[ $key ]['on'] );
			};
			$req    = function ( $key ) use ( $cfg ) {
				return ! empty( $cfg[ $key ]['required'] );
			};
			$errors = [];
			$data   = [];

			// Email: always collected and always required.
			$email = sanitize_email( $str( 'email' ) );
			if ( '' === $email || ! is_email( $email ) || strlen( $email ) > self::MAX_EMAIL ) {
				$errors['email'] = '' === trim( $str( 'email' ) ) ? 'required' : 'invalid';
			}

			if ( $on( 'name' ) ) {
				$name = trim( sanitize_text_field( $str( 'name' ) ) );
				if ( '' === $name ) {
					if ( $req( 'name' ) ) {
						$errors['name'] = 'required';
					}
				} elseif ( mb_strlen( $name ) > self::MAX_NAME ) {
					$errors['name'] = 'too_long';
				} else {
					$data['name'] = $name;
				}
			}

			if ( $on( 'phone' ) ) {
				$phone = trim( preg_replace( '/[^0-9+\-().\s]/', '', $str( 'phone' ) ) );
				$len   = strlen( $phone );
				if ( '' === $phone ) {
					if ( $req( 'phone' ) ) {
						$errors['phone'] = 'required';
					}
				} elseif ( $len < 5 || $len > 30 ) {
					$errors['phone'] = 'invalid';
				} else {
					$data['phone'] = $phone;
				}
			}

			if ( $on( 'subject' ) ) {
				$subject = trim( sanitize_text_field( $str( 'subject' ) ) );
				if ( '' === $subject ) {
					if ( $req( 'subject' ) ) {
						$errors['subject'] = 'required';
					}
				} elseif ( mb_strlen( $subject ) > self::MAX_SUBJECT ) {
					$errors['subject'] = 'too_long';
				} else {
					$data['subject'] = $subject;
				}
			}

			if ( $on( 'dropdown' ) ) {
				$choice  = trim( sanitize_text_field( $str( 'choice' ) ) );
				$options = isset( $cfg['dropdown']['options'] ) && is_array( $cfg['dropdown']['options'] ) ? $cfg['dropdown']['options'] : [];
				if ( '' === $choice ) {
					if ( $req( 'dropdown' ) ) {
						$errors['choice'] = 'required';
					}
				} elseif ( ! in_array( $choice, $options, true ) ) {
					$errors['choice'] = 'choice';
				} else {
					$data['choice'] = $choice;
					if ( ! empty( $cfg['dropdown']['label'] ) ) {
						$data['choice_label'] = (string) $cfg['dropdown']['label'];
					}
				}
			}

			if ( $on( 'message' ) ) {
				$message = sanitize_textarea_field( $str( 'message' ) );
				$message = trim( preg_replace( '/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', str_replace( "\r\n", "\n", $message ) ) );
				if ( '' === $message ) {
					if ( $req( 'message' ) ) {
						$errors['message'] = 'required';
					}
				} elseif ( mb_strlen( $message ) > self::MAX_MESSAGE ) {
					$errors['message'] = 'too_long';
				} else {
					$data['message'] = $message;
				}
			}

			if ( $on( 'consent' ) ) {
				$consent = isset( $raw['consent'] ) && is_scalar( $raw['consent'] ) && ! in_array( (string) $raw['consent'], [ '', '0', 'false' ], true );
				if ( ! $consent && $req( 'consent' ) ) {
					$errors['consent'] = 'required';
				}
				$data['consent'] = $consent ? 1 : 0;
			}

			if ( $errors ) {
				return new WP_Error(
					'bpsc_invalid_fields',
					__( 'Please check the highlighted fields.', 'section-collection' ),
					[
						'status' => 400,
						'fields' => $errors,
					]
				);
			}

			$data['form_id'] = $form_id;

			return [
				'email' => strtolower( $email ),
				'data'  => $data,
			];
		}
	}
}
