<?php
/**
 * Personal data exporter / eraser for stored submissions (matched by email).
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'BPSCPrivacy' ) ) {
	class BPSCPrivacy {
		const PER_PAGE = 50;

		public function __construct() {
			add_filter( 'wp_privacy_personal_data_exporters', [ $this, 'registerExporter' ] );
			add_filter( 'wp_privacy_personal_data_erasers', [ $this, 'registerEraser' ] );
		}

		public function registerExporter( $exporters ) {
			$exporters['section-collection'] = [
				'exporter_friendly_name' => __( 'Section Collection submissions', 'section-collection' ),
				'callback'               => [ $this, 'export' ],
			];
			return $exporters;
		}

		public function registerEraser( $erasers ) {
			$erasers['section-collection'] = [
				'eraser_friendly_name' => __( 'Section Collection submissions', 'section-collection' ),
				'callback'             => [ $this, 'erase' ],
			];
			return $erasers;
		}

		public function export( $email, $page = 1 ) {
			$rows   = BPSCEntries::byEmail( $email, $page, self::PER_PAGE );
			$export = [];

			foreach ( $rows as $row ) {
				$module = BPSCDataRegistry::get( $row['type'] );
				$items  = [
					[ 'name' => __( 'Type', 'section-collection' ), 'value' => $module ? $module->label() : $row['type'] ],
					[ 'name' => __( 'Email', 'section-collection' ), 'value' => $row['email'] ],
				];
				foreach ( $row['fields'] as $k => $v ) {
					$items[] = [ 'name' => ucfirst( (string) $k ), 'value' => is_scalar( $v ) ? (string) $v : wp_json_encode( $v ) ];
				}
				$items[] = [ 'name' => __( 'Source page', 'section-collection' ), 'value' => $row['source_url'] ];
				$items[] = [ 'name' => __( 'Date (GMT)', 'section-collection' ), 'value' => $row['created_at'] ];

				$export[] = [
					'group_id'          => 'bpsc-submissions',
					'group_label'       => __( 'Form submissions', 'section-collection' ),
					'group_description' => __( 'Data submitted through Section Collection forms.', 'section-collection' ),
					'item_id'           => 'bpsc-entry-' . (int) $row['id'],
					'data'              => $items,
				];
			}

			return [ 'data' => $export, 'done' => count( $rows ) < self::PER_PAGE ];
		}

		public function erase( $email, $page = 1 ) {
			// Always fetch page 1: erased rows disappear, so the next batch shifts up.
			$rows    = BPSCEntries::byEmail( $email, 1, self::PER_PAGE );
			$removed = false;

			foreach ( $rows as $row ) {
				if ( BPSCEntries::deleteById( $row['id'] ) ) {
					$removed = true;
				}
			}

			return [
				'items_removed'  => $removed,
				'items_retained' => false,
				'messages'       => [],
				'done'           => count( $rows ) < self::PER_PAGE,
			];
		}
	}
}
