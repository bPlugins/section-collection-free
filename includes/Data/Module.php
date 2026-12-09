<?php
/**
 * Base class for a Section Collection data module (newsletter, contact form...).
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'BPSCDataModule' ) ) {
	abstract class BPSCDataModule {
		/** Unique machine key, e.g. "newsletter". [a-z0-9_-] only. */
		abstract public function key();

		/** Human tab label. */
		abstract public function label();

		/**
		 * Admin menu label used when this is the only active module
		 * (e.g. "Newsletters"); with several active modules the menu falls
		 * back to the generic "Submissions".
		 */
		public function menuLabel() {
			return $this->label();
		}

		/**
		 * Block that collects this module's data (e.g. "bpsc/newsletter-section").
		 * When that block is switched off on the dashboard Blocks page the module
		 * is hidden from the admin and stops accepting new submissions; stored
		 * data is kept. Empty string = always active.
		 */
		public function block() {
			return '';
		}

		/** @return array<string,string> column key => label (UI table + CSV). */
		abstract public function columns();

		/** Message shown when the module has no entries. */
		public function emptyMessage() {
			return __( 'No submissions yet.', 'section-collection' );
		}

		/**
		 * Validate + sanitize raw public input.
		 *
		 * @param array $raw Raw request params.
		 * @return array|WP_Error array( 'email' => string, 'data' => array ) on success.
		 */
		abstract public function sanitize( array $raw );

		/**
		 * Display value for a column of a stored row (used by the UI and CSV).
		 *
		 * @param string $column Column key from columns().
		 * @param array  $row    Row with id, email, source_url, created_at, fields.
		 */
		public function cell( $column, array $row ) {
			switch ( $column ) {
				case 'email':
					return (string) $row['email'];
				case 'source':
					return (string) $row['source_url'];
				case 'date':
					return (string) $row['created_at'];
			}
			$value = isset( $row['fields'][ $column ] ) ? $row['fields'][ $column ] : '';
			return is_scalar( $value ) ? (string) $value : (string) wp_json_encode( $value );
		}

		/**
		 * Value of a column for the CSV export. Defaults to the display value;
		 * a module can return the full, untruncated text here.
		 *
		 * @param string $column Column key from columns().
		 * @param array  $row    Stored row.
		 */
		public function exportCell( $column, array $row ) {
			return $this->cell( $column, $row );
		}

		/**
		 * Ordered detail lines for the admin "View" modal. Empty = no View link.
		 *
		 * @param array $row Stored row.
		 * @return array<int,array{0:string,1:string,2:string}> [ label, value, type ], type = text|email|tel|url.
		 */
		public function details( array $row ) {
			return [];
		}

		/** Whether this submission already exists. Default: never a duplicate. */
		public function isDuplicate( array $clean ) {
			return false;
		}
	}
}
