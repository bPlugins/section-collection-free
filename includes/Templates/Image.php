<?php
/**
 * Remote image importer for the Section Collection Template Library.
 *
 * Downloads any external images referenced by an imported template's markup
 * into the local Media Library and rewrites the URLs, so inserted templates
 * are fully self-hosted. Adapted from the bBlocks / Starter Templates importer.
 *
 * @package SectionCollection
 */

namespace SectionCollection\Inc\Templates;

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

class Image {
	private $already_imported_ids = array();

	private static $instance = null;

	public function __construct() {}

	/**
	 * Find every remote image in the markup, import each into the Media Library
	 * and replace the original URLs with the local ones.
	 *
	 * @param string $content Raw block markup.
	 * @return string Markup with localized image URLs.
	 */
	public function maybe_import_images( $content ) {
		// Extract all links.
		preg_match_all( '#\bhttps?://[^,\s()<>]+(?:\([\w\d]+\)|([^,[:punct:]\s]|/))#', $content, $match );

		$all_links = array_unique( $match[0] );

		// No links at all.
		if ( empty( $all_links ) ) {
			return $content;
		}

		$link_mapping = array();
		$image_links  = array();

		// Keep only real, full-size image links.
		foreach ( $all_links as $link ) {
			if ( $this->is_valid_image( $link ) ) {
				// Avoid *-150x, *-300x and *-1024x sized variants.
				if (
					false === strpos( $link, '-150x' ) &&
					false === strpos( $link, '-300x' ) &&
					false === strpos( $link, '-1024x' )
				) {
					$image_links[] = $link;
				}
			}
		}

		// Download images.
		if ( ! empty( $image_links ) ) {
			foreach ( $image_links as $image_url ) {
				$image = array(
					'url' => $image_url,
					'id'  => 0,
				);

				$downloaded_image = $this->import( $image );

				// Map old -> new.
				$link_mapping[ $image_url ] = $downloaded_image['url'];
			}
		}

		// Replace mapped links (both plain and slash-escaped variants).
		foreach ( $link_mapping as $old_url => $new_url ) {
			$old_url = (string) $old_url;
			$content = str_replace( $old_url, $new_url, $content );

			$old_url = str_replace( '/', '/\\', $old_url );
			$new_url = str_replace( '/', '/\\', $new_url );
			$content = str_replace( $old_url, $new_url, $content );
		}

		return $content;
	}

	/**
	 * Return an already-imported attachment for a URL, if we have one.
	 *
	 * @param array $attachment Attachment data ( url, id ).
	 * @return array { status: bool, attachment: array }
	 */
	private function get_saved_image( $attachment ) {
		global $wpdb;

		// 1. Already imported by this importer?
		$post_id = $wpdb->get_var( $wpdb->prepare( 'SELECT `post_id` FROM `' . $wpdb->postmeta . '` WHERE `meta_key` = \'_bpsc_template_image_hash\' AND `meta_value` = %s;', $this->get_hash_image( $attachment['url'] ) ) ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching

		// 2. Already present in the Media Library by filename?
		if ( empty( $post_id ) ) {
			$filename = basename( $attachment['url'] );
			$post_id  = $wpdb->get_var( $wpdb->prepare( "SELECT post_id FROM {$wpdb->postmeta} WHERE meta_key = '_wp_attached_file' AND meta_value LIKE %s", '%/' . $filename . '%' ) ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
		}

		if ( $post_id ) {
			$new_attachment               = array(
				'id'  => $post_id,
				'url' => wp_get_attachment_url( $post_id ),
			);
			$this->already_imported_ids[] = $post_id;

			return array(
				'status'     => true,
				'attachment' => $new_attachment,
			);
		}

		return array(
			'status'     => false,
			'attachment' => $attachment,
		);
	}

	/**
	 * Download and insert a remote image into the Media Library.
	 *
	 * @param array $attachment Attachment data ( url, id ).
	 * @return array Attachment data ( id, url ).
	 */
	public function import( $attachment ) {
		$saved_image = $this->get_saved_image( $attachment );

		if ( $saved_image['status'] ) {
			return $saved_image['attachment'];
		}

		$filename = basename( $attachment['url'] );

		$file_content = wp_remote_retrieve_body(
			wp_safe_remote_get(
				$attachment['url'],
				array( 'timeout' => '60' )
			)
		);

		// Empty response.
		if ( empty( $file_content ) ) {
			return $attachment;
		}

		$upload = wp_upload_bits( $filename, null, $file_content );

		$post = array(
			'post_title' => $filename,
			'guid'       => $upload['url'],
		);

		$info = wp_check_filetype( $upload['file'] );
		if ( $info ) {
			$post['post_mime_type'] = $info['type'];
		} else {
			return $attachment;
		}

		if ( ! function_exists( 'wp_generate_attachment_metadata' ) ) {
			require_once ABSPATH . 'wp-admin/includes/image.php';
		}

		$post_id = wp_insert_attachment( $post, $upload['file'] );
		wp_update_attachment_metadata(
			$post_id,
			wp_generate_attachment_metadata( $post_id, $upload['file'] )
		);
		update_post_meta( $post_id, '_bpsc_template_image_hash', $this->get_hash_image( $attachment['url'] ) );

		$new_attachment = array(
			'id'  => $post_id,
			'url' => $upload['url'],
		);

		$this->already_imported_ids[] = $post_id;

		return $new_attachment;
	}

	public function get_hash_image( $attachment_url ) {
		return sha1( $attachment_url );
	}

	public static function instance() {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	public function is_valid_image( $link = '' ) {
		return preg_match( '/^((https?:\/\/)|(www\.))([a-z0-9-].?)+(:[0-9]+)?\/[\w\-]+\.(jpg|png|gif|jpeg|webp)\/?$/i', $link );
	}
}

new Image();
