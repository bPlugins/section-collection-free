<?php
/**
 * REST API for stored submissions (namespace bpsc/v1).
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'BPSCRestController' ) ) {
	class BPSCRestController {
		const NS             = 'bpsc/v1';
		const RATE_LIMIT     = 5;
		const RATE_WINDOW    = 600; // seconds.
		const HONEYPOT_FIELD = 'bpsc_hp_token';

		public function __construct() {
			add_action( 'rest_api_init', [ $this, 'registerRoutes' ] );
		}

		public function registerRoutes() {
			$admin  = [ $this, 'canManage' ];
			$module = '(?P<module>[a-z0-9_-]+)';

			// Order matters: static paths first so they win over the {module} pattern.
			register_rest_route( self::NS, '/submissions/modules', [
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => [ $this, 'listModules' ],
				'permission_callback' => $admin,
			] );

			register_rest_route( self::NS, '/submissions-settings', [
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'getSettings' ],
					'permission_callback' => $admin,
				],
				[
					'methods'             => WP_REST_Server::CREATABLE,
					'callback'            => [ $this, 'saveSettings' ],
					'permission_callback' => $admin,
				],
			] );

			register_rest_route( self::NS, "/submissions/{$module}/status", [
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => [ $this, 'setStatus' ],
				'permission_callback' => $admin,
			] );

			register_rest_route( self::NS, "/submissions/{$module}/export", [
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => [ $this, 'exportCsv' ],
				'permission_callback' => $admin,
			] );

			register_rest_route( self::NS, "/submissions/{$module}", [
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'listEntries' ],
					'permission_callback' => $admin,
				],
				[
					'methods'             => WP_REST_Server::DELETABLE,
					'callback'            => [ $this, 'deleteEntries' ],
					'permission_callback' => $admin,
				],
			] );

			register_rest_route( self::NS, "/submit/{$module}", [
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => [ $this, 'submit' ],
				'permission_callback' => '__return_true',
			] );
		}

		public function canManage() {
			return current_user_can( 'manage_options' );
		}

		/** @return BPSCDataModule|WP_Error */
		private function module( WP_REST_Request $request ) {
			$module = BPSCDataRegistry::get( (string) $request['module'] );
			if ( ! $module ) {
				return new WP_Error( 'bpsc_unknown_module', __( 'Unknown submission type.', 'section-collection' ), [ 'status' => 404 ] );
			}
			return $module;
		}

		public function listModules() {
			$out = [];
			foreach ( BPSCDataRegistry::active() as $module ) {
				$columns = [];
				foreach ( $module->columns() as $key => $label ) {
					$columns[] = [ 'key' => $key, 'label' => $label ];
				}
				$out[] = [
					'key'          => $module->key(),
					'label'        => $module->label(),
					'columns'      => $columns,
					'emptyMessage' => $module->emptyMessage(),
					'count'        => BPSCEntries::count( $module->key() ),
					'unread'       => BPSCEntries::count( $module->key(), '', 'new' ),
				];
			}
			return rest_ensure_response( $out );
		}

		public function listEntries( WP_REST_Request $request ) {
			$module = $this->module( $request );
			if ( is_wp_error( $module ) ) {
				return $module;
			}

			$search   = sanitize_text_field( (string) $request->get_param( 'search' ) );
			$page     = max( 1, (int) $request->get_param( 'page' ) );
			$per_page = (int) $request->get_param( 'per_page' );
			$per_page = $per_page > 0 ? min( 100, $per_page ) : 20;
			$key      = $module->key();

			$total = BPSCEntries::count( $key, $search );
			$rows  = BPSCEntries::query( $key, $search, $page, $per_page );

			$items = [];
			foreach ( $rows as $row ) {
				$cells = [];
				foreach ( array_keys( $module->columns() ) as $col ) {
					$cells[ $col ] = $module->cell( $col, $row );
				}
				$items[] = [
					'id'     => (int) $row['id'],
					'status' => $row['status'],
					'cells'   => $cells,
					'details' => $module->details( $row ),
				];
			}

			return rest_ensure_response( [
				'items'      => $items,
				'total'      => $total,
				'page'       => $page,
				'per_page'   => $per_page,
				'total_pages' => (int) ceil( $total / $per_page ),
			] );
		}

		public function deleteEntries( WP_REST_Request $request ) {
			$module = $this->module( $request );
			if ( is_wp_error( $module ) ) {
				return $module;
			}
			$params  = $request->get_json_params();
			$ids     = isset( $params['ids'] ) ? $params['ids'] : $request->get_param( 'ids' );
			$deleted = BPSCEntries::delete( $module->key(), (array) $ids );
			return rest_ensure_response( [ 'deleted' => $deleted ] );
		}

		public function setStatus( WP_REST_Request $request ) {
			$module = $this->module( $request );
			if ( is_wp_error( $module ) ) {
				return $module;
			}
			$params = $request->get_json_params();
			$params = is_array( $params ) ? $params : $request->get_params();
			$status = isset( $params['status'] ) ? sanitize_key( (string) $params['status'] ) : '';
			if ( ! in_array( $status, [ 'new', 'read' ], true ) ) {
				return new WP_Error( 'bpsc_invalid_status', __( 'Invalid status.', 'section-collection' ), [ 'status' => 400 ] );
			}
			$ids = isset( $params['ids'] ) ? (array) $params['ids'] : [];
			return rest_ensure_response( [ 'updated' => BPSCEntries::setStatus( $module->key(), $ids, $status ) ] );
		}

		public function exportCsv( WP_REST_Request $request ) {
			$module = $this->module( $request );
			if ( is_wp_error( $module ) ) {
				return $module;
			}

			$columns = $module->columns();
			$rows    = BPSCEntries::exportRows( $module->key(), sanitize_text_field( (string) $request->get_param( 'search' ) ) );

			$fh = fopen( 'php://temp', 'r+' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_fopen
			fputcsv( $fh, array_values( $columns ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_fputcsv
			foreach ( $rows as $row ) {
				$line = [];
				foreach ( array_keys( $columns ) as $col ) {
					$line[] = self::csvSafe( $module->exportCell( $col, $row ) );
				}
				fputcsv( $fh, $line ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_fputcsv
			}
			rewind( $fh );
			$csv = "\xEF\xBB\xBF" . stream_get_contents( $fh );
			fclose( $fh ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_fclose

			$filename = sanitize_file_name( 'bpsc-' . $module->key() . '-' . gmdate( 'Y-m-d' ) . '.csv' );

			// Serve raw CSV instead of JSON.
			add_filter( 'rest_pre_serve_request', function () use ( $csv, $filename ) {
				header( 'Content-Type: text/csv; charset=utf-8' );
				header( 'Content-Disposition: attachment; filename="' . $filename . '"' );
				header( 'X-Content-Type-Options: nosniff' );
				echo $csv; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- CSV file download.
				return true;
			} );

			return new WP_REST_Response( null, 200 );
		}

		/** Neutralise spreadsheet formula injection. */
		public static function csvSafe( $value ) {
			$value = (string) $value;
			if ( '' !== $value && in_array( $value[0], [ '=', '+', '-', '@', "\t", "\r" ], true ) ) {
				return "'" . $value;
			}
			return $value;
		}

		public function getSettings() {
			return rest_ensure_response( [ 'deleteOnUninstall' => (bool) get_option( 'bpsc_delete_data_on_uninstall', false ) ] );
		}

		public function saveSettings( WP_REST_Request $request ) {
			$params = $request->get_json_params();
			$params = is_array( $params ) ? $params : $request->get_params();
			$value  = ! empty( $params['deleteOnUninstall'] ) && 'false' !== $params['deleteOnUninstall'];
			update_option( 'bpsc_delete_data_on_uninstall', $value ? 1 : 0, false );
			return rest_ensure_response( [ 'deleteOnUninstall' => $value ] );
		}

		/** PUBLIC endpoint: store a submission for a module. */
		public function submit( WP_REST_Request $request ) {
			$module = $this->module( $request );
			if ( is_wp_error( $module ) ) {
				return $module;
			}

			// Its block is switched off on the dashboard Blocks page: no new data.
			if ( ! BPSCDataRegistry::isActive( $module->key() ) ) {
				return new WP_Error( 'bpsc_module_disabled', __( 'This form is currently unavailable.', 'section-collection' ), [ 'status' => 403 ] );
			}

			$raw = $request->get_json_params();
			$raw = is_array( $raw ) ? $raw : $request->get_params();

			$ok = rest_ensure_response( [ 'success' => true, 'message' => __( 'Thank you!', 'section-collection' ) ] );

			// Honeypot: bots fill hidden fields. Pretend success, store nothing.
			if ( ! empty( $raw[ self::HONEYPOT_FIELD ] ) ) {
				return $ok;
			}

			if ( $this->rateLimited( $module->key(), $request ) ) {
				return new WP_Error( 'bpsc_rate_limited', __( 'Too many attempts. Please try again later.', 'section-collection' ), [ 'status' => 429 ] );
			}

			$clean = $module->sanitize( $raw );
			if ( is_wp_error( $clean ) ) {
				return $clean;
			}

			// Duplicates look like success so the response never reveals whether an email exists.
			if ( $module->isDuplicate( $clean ) ) {
				return $ok;
			}

			$source_id  = isset( $raw['source_id'] ) ? absint( $raw['source_id'] ) : 0;
			$source_url = $this->sourceUrl( $source_id, isset( $raw['source_url'] ) ? $raw['source_url'] : '' );

			$id = BPSCEntries::insert( $module->key(), $clean['email'], $clean['data'], $source_id, $source_url );
			if ( ! $id ) {
				return new WP_Error( 'bpsc_store_failed', __( 'Could not save your submission. Please try again.', 'section-collection' ), [ 'status' => 500 ] );
			}

			/**
			 * Fires after a submission is stored.
			 *
			 * @param string $module_key Module key.
			 * @param int    $entry_id   New entry id.
			 * @param array  $fields     array( 'email' => ..., 'data' => array(...), 'source_id' => int, 'source_url' => string ).
			 */
			do_action( 'bpsc_entry_created', $module->key(), $id, [
				'email'      => $clean['email'],
				'data'       => $clean['data'],
				'source_id'  => $source_id,
				'source_url' => $source_url,
			] );

			return $ok;
		}

		/**
		 * Resolve a trustworthy source URL. Prefer the permalink of a published
		 * post; otherwise keep the client-supplied URL only if it points at this
		 * site's own host, so a spoofed foreign URL is never stored.
		 */
		private function sourceUrl( $source_id, $client_url ) {
			if ( $source_id && 'publish' === get_post_status( $source_id ) ) {
				$permalink = get_permalink( $source_id );
				if ( $permalink ) {
					return esc_url_raw( $permalink );
				}
			}

			if ( ! is_string( $client_url ) || '' === $client_url ) {
				return '';
			}

			$client_url = esc_url_raw( $client_url );
			$host       = wp_parse_url( $client_url, PHP_URL_HOST );
			$site_host  = wp_parse_url( home_url(), PHP_URL_HOST );
			if ( ! $host || ! $site_host || strtolower( $host ) !== strtolower( $site_host ) ) {
				return '';
			}
			return $client_url;
		}

		/**
		 * Per-client limiter. The IP is only ever used inside a hashed, expiring
		 * transient key. REMOTE_ADDR is the default; sites behind a CDN or reverse
		 * proxy can supply the real client IP through the `bpsc_client_ip` filter.
		 */
		private function rateLimited( $module_key, $request = null ) {
			$ip = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';

			/**
			 * Filters the client IP used for rate limiting. X-Forwarded-For is never
			 * trusted unless a site owner opts in through this filter.
			 *
			 * @param string               $ip      Client IP (REMOTE_ADDR by default).
			 * @param WP_REST_Request|null $request The current request.
			 */
			$ip  = (string) apply_filters( 'bpsc_client_ip', $ip, $request );
			$key = 'bpsc_rl_' . substr( wp_hash( $ip . '|' . $module_key ), 0, 32 );

			$count = (int) get_transient( $key );
			if ( $count >= self::RATE_LIMIT ) {
				return true;
			}
			set_transient( $key, $count + 1, self::RATE_WINDOW );
			return false;
		}
	}
}
