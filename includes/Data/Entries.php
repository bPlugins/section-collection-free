<?php
/**
 * Repository for the shared {prefix}bpsc_entries table.
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

class BPSCEntries {
	const DB_VERSION = '1.0';

	public static function table() {
		global $wpdb;
		return $wpdb->prefix . 'bpsc_entries';
	}

	/** Create / upgrade the table with dbDelta. */
	public static function install() {
		global $wpdb;
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';

		$table   = self::table();
		$collate = $wpdb->get_charset_collate();

		$sql = "CREATE TABLE {$table} (
			id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
			type varchar(50) NOT NULL DEFAULT '',
			email varchar(190) NOT NULL DEFAULT '',
			data longtext NULL,
			source_id bigint(20) unsigned NOT NULL DEFAULT 0,
			source_url varchar(2048) NOT NULL DEFAULT '',
			status varchar(20) NOT NULL DEFAULT 'new',
			created_at datetime NOT NULL DEFAULT '1000-01-01 00:00:00',
			PRIMARY KEY  (id),
			KEY type_created (type,created_at),
			KEY type_email (type,email)
		) {$collate};";

		dbDelta( $sql );
		update_option( 'bpsc_db_version', self::DB_VERSION );
	}

	/** Lazy upgrade: activation hooks don't fire on plugin updates. */
	/**
	 * Whether another installed plugin is Section Collection (free or Pro) besides the one
	 * being uninstalled now. WordPress runs this from do_action( "uninstall_{$file}" ).
	 */
	public static function other_copy_installed() {
		if ( ! function_exists( 'get_plugins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}
		$current = (string) preg_replace( '/^uninstall_/', '', (string) current_filter() );
		foreach ( array_keys( get_plugins() ) as $file ) {
			if ( $file !== $current && 'section-collection.php' === basename( $file ) ) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Plugin deletion cleanup. Drops stored submissions ONLY when the site
	 * owner opted in ("Delete all submissions when the plugin is deleted").
	 *
	 * Hooked on WordPress' `uninstall_{plugin}` action instead of an
	 * uninstall.php file: Freemius rejects packages that ship uninstall.php
	 * (it would bypass Freemius' own uninstall tracking), and the lite SDK in
	 * the free build has no `after_uninstall` hook. WordPress fires
	 * `uninstall_{plugin}` alongside whichever uninstall callback the SDK
	 * registered, so this runs in both the free and Pro builds.
	 */
	public static function uninstall() {
		// Always: the per-user "dismissed" flag left by the old BFCM 2026 campaign card (card removed in 2.1.0; plugin state, not user data).
		delete_metadata( 'user', 0, 'bpsc_promo_banner_dismissed_permanent', '', true );

		// Free and Pro share these entries and settings. While another Section Collection copy
		// (free or Pro, any folder) is still installed, keep them: deleting one copy must not
		// empty the other one's submissions.
		if ( self::other_copy_installed() ) {
			return;
		}
		if ( ! get_option( 'bpsc_delete_data_on_uninstall' ) ) {
			return;
		}
		global $wpdb;
		$table = self::table();
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.DirectDatabaseQuery, WordPress.DB.DirectDatabaseQuery.SchemaChange
		$wpdb->query( "DROP TABLE IF EXISTS {$table}" );
		delete_option( 'bpsc_db_version' );
		delete_option( 'bpsc_delete_data_on_uninstall' );
		delete_option( 'bpsc_newsletter_notify' );
		delete_option( 'bpsc_contact_forms' );
	}

	public static function maybeInstall() {
		if ( get_option( 'bpsc_db_version' ) !== self::DB_VERSION ) {
			self::install();
		}
	}

	/** @return int|false Insert id. */
	public static function insert( $type, $email, array $data, $source_id = 0, $source_url = '' ) {
		global $wpdb;
		self::maybeInstall();

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		$ok = $wpdb->insert(
			self::table(),
			[
				'type'       => $type,
				'email'      => strtolower( (string) $email ),
				'data'       => wp_json_encode( $data ),
				'source_id'  => absint( $source_id ),
				'source_url' => substr( (string) $source_url, 0, 2048 ),
				'status'     => 'new',
				'created_at' => gmdate( 'Y-m-d H:i:s' ),
			],
			[ '%s', '%s', '%s', '%d', '%s', '%s', '%s' ]
		);

		return $ok ? (int) $wpdb->insert_id : false;
	}

	public static function exists( $type, $email ) {
		global $wpdb;
		self::maybeInstall();
		$table = self::table();
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.DirectDatabaseQuery
		$id = $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$table} WHERE type = %s AND email = %s LIMIT 1", $type, strtolower( $email ) ) );
		return (bool) $id;
	}

	/** Build WHERE clause + args for type/search/status. */
	private static function where( $type, $search = '', $status = '' ) {
		global $wpdb;
		$where = 'WHERE type = %s';
		$args  = [ $type ];
		if ( '' !== $search ) {
			$like   = '%' . $wpdb->esc_like( $search ) . '%';
			$where .= ' AND (email LIKE %s OR data LIKE %s)';
			$args[] = $like;
			$args[] = $like;
		}
		if ( '' !== $status ) {
			$where .= ' AND status = %s';
			$args[] = $status;
		}
		return [ $where, $args ];
	}

	public static function count( $type, $search = '', $status = '' ) {
		global $wpdb;
		self::maybeInstall();
		$table                = self::table();
		list( $where, $args ) = self::where( $type, $search, $status );
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQL.NotPrepared, WordPress.DB.DirectDatabaseQuery
		return (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$table} {$where}", $args ) );
	}

	/** @return array[] rows (data decoded into `fields`). Newest first. */
	public static function query( $type, $search = '', $page = 1, $per_page = 20 ) {
		global $wpdb;
		self::maybeInstall();
		$table                = self::table();
		$per_page             = max( 1, min( 100, (int) $per_page ) );
		$offset               = ( max( 1, (int) $page ) - 1 ) * $per_page;
		list( $where, $args ) = self::where( $type, $search );
		$args[]               = $per_page;
		$args[]               = $offset;
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQL.NotPrepared, WordPress.DB.DirectDatabaseQuery
		$rows = $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$table} {$where} ORDER BY created_at DESC, id DESC LIMIT %d OFFSET %d", $args ), ARRAY_A );
		return self::decode( (array) $rows );
	}

	/** All rows for a type (CSV export). */
	public static function exportRows( $type, $search = '' ) {
		global $wpdb;
		self::maybeInstall();
		$table                = self::table();
		list( $where, $args ) = self::where( $type, $search );
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQL.NotPrepared, WordPress.DB.DirectDatabaseQuery
		$rows = $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$table} {$where} ORDER BY created_at DESC, id DESC", $args ), ARRAY_A );
		return self::decode( (array) $rows );
	}

	/** Rows (any type) matching an email, for the privacy tools. */
	public static function byEmail( $email, $page = 1, $per_page = 50 ) {
		global $wpdb;
		self::maybeInstall();
		$table  = self::table();
		$offset = ( max( 1, (int) $page ) - 1 ) * $per_page;
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.DirectDatabaseQuery
		$rows = $wpdb->get_results( $wpdb->prepare( "SELECT * FROM {$table} WHERE email = %s ORDER BY id ASC LIMIT %d OFFSET %d", strtolower( $email ), $per_page, $offset ), ARRAY_A );
		return self::decode( (array) $rows );
	}

	private static function decode( array $rows ) {
		foreach ( $rows as &$row ) {
			$fields        = json_decode( (string) $row['data'], true );
			$row['fields'] = is_array( $fields ) ? $fields : [];
			unset( $row['data'] );
		}
		return $rows;
	}

	private static function cleanIds( $ids ) {
		return array_values( array_filter( array_map( 'absint', (array) $ids ) ) );
	}

	/** Delete by ids, restricted to a type. @return int deleted rows. */
	public static function delete( $type, $ids ) {
		global $wpdb;
		$ids = self::cleanIds( $ids );
		if ( ! $ids ) {
			return 0;
		}
		$table = self::table();
		$in    = implode( ',', array_fill( 0, count( $ids ), '%d' ) );
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQL.NotPrepared, WordPress.DB.DirectDatabaseQuery
		return (int) $wpdb->query( $wpdb->prepare( "DELETE FROM {$table} WHERE type = %s AND id IN ({$in})", array_merge( [ $type ], $ids ) ) );
	}

	public static function deleteById( $id ) {
		global $wpdb;
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery
		return (bool) $wpdb->delete( self::table(), [ 'id' => absint( $id ) ], [ '%d' ] );
	}

	public static function setStatus( $type, $ids, $status ) {
		global $wpdb;
		$ids = self::cleanIds( $ids );
		if ( ! $ids || ! in_array( $status, [ 'new', 'read' ], true ) ) {
			return 0;
		}
		$table = self::table();
		$in    = implode( ',', array_fill( 0, count( $ids ), '%d' ) );
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQL.NotPrepared, WordPress.DB.DirectDatabaseQuery
		return (int) $wpdb->query( $wpdb->prepare( "UPDATE {$table} SET status = %s WHERE type = %s AND id IN ({$in})", array_merge( [ $status, $type ], $ids ) ) );
	}

	/** Count of unread entries across all types. */
	/**
	 * @param string[]|null $types Limit to these module keys (null = all).
	 */
	public static function unreadTotal( $types = null ) {
		global $wpdb;
		if ( get_option( 'bpsc_db_version' ) !== self::DB_VERSION ) {
			return 0;
		}
		$table = self::table();
		if ( null === $types ) {
			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.DirectDatabaseQuery
			return (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$table} WHERE status = %s", 'new' ) );
		}
		$types = array_values( array_filter( array_map( 'strval', (array) $types ) ) );
		if ( ! $types ) {
			return 0;
		}
		$in = implode( ', ', array_fill( 0, count( $types ), '%s' ) );
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare, WordPress.DB.DirectDatabaseQuery
		return (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$table} WHERE status = %s AND type IN ({$in})", array_merge( [ 'new' ], $types ) ) );
	}
}
