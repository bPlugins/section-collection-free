<?php
/**
 * Decides which stored settings a rendered Contact Form / Newsletter block may write.
 *
 * Form settings (recipient, fields) are stored per page. A block does not always belong to the
 * page it is rendered for: inside a Query Loop WordPress renders it once for every listed post.
 * Without a check, a Contributor's draft with a Query Loop could, on preview, replace the
 * settings of a published page's form and send its messages to another address.
 *
 * So a page's own form id is used only when this very form is in the page's content, in the
 * active template or in a widget. Any other render (preview, loop, page builder) gets an id of
 * its own: the form works, and no other form's settings are touched.
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

class BPSCFormSource {
	const MAX_DEPTH = 6;

	/** The block settings that end up in the stored form settings, per block. */
	const KEYS = [
		'bpsc/contact-form-section' => [ 'notify', 'fields', 'dropdownOptions' ],
		'bpsc/newsletter-section'   => [ 'notify', 'form' ],
	];

	/** Id of the single post being viewed, 0 on archives, widgets screens, cron … */
	private static function viewedPost() {
		return is_singular() ? (int) get_queried_object_id() : 0;
	}

	/**
	 * Whether the rendered block may use (and update) the settings of the post it renders for.
	 *
	 * @param int           $post_id Post the block renders in (0 = none).
	 * @param WP_Block|null $block   The rendered block.
	 * @return bool
	 */
	public static function ownsPost( $post_id, $block ) {
		if ( is_preview() ) {
			return false;
		}
		$name   = isset( $block->name ) ? (string) $block->name : '';
		$parsed = isset( $block->parsed_block['attrs'] ) && is_array( $block->parsed_block['attrs'] ) ? $block->parsed_block['attrs'] : [];
		if ( ! isset( self::KEYS[ $name ] ) ) {
			return false;
		}
		$wanted = self::signature( $name, $parsed );

		$post = $post_id ? get_post( (int) $post_id ) : null;
		if ( $post && self::contains( (string) $post->post_content, $name, $wanted ) ) {
			return true;
		}

		// The block template being shown (set by WordPress for block templates only).
		$template = isset( $GLOBALS['_wp_current_template_content'] ) && is_string( $GLOBALS['_wp_current_template_content'] ) ? $GLOBALS['_wp_current_template_content'] : '';
		if ( self::contains( $template, $name, $wanted ) ) {
			return true;
		}

		foreach ( (array) get_option( 'widget_block', [] ) as $widget ) {
			if ( is_array( $widget ) && isset( $widget['content'] ) && self::contains( (string) $widget['content'], $name, $wanted ) ) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Key for a form that does not belong to the post it renders for: the page being viewed plus
	 * that post, kept apart from every page's own form id.
	 *
	 * @param int $post_id Post the block renders in.
	 * @return string
	 */
	public static function guestKey( $post_id ) {
		return ( is_preview() ? 'preview' : 'guest' ) . '-' . self::viewedPost() . '-' . (int) $post_id;
	}

	/** The post whose status decides if a custom recipient is allowed: the page being viewed. */
	public static function recipientPost( $post_id ) {
		$viewed = self::viewedPost();
		return $viewed ? $viewed : (int) $post_id;
	}

	private static function signature( $name, array $attrs ) {
		return (string) wp_json_encode( array_intersect_key( $attrs, array_flip( self::KEYS[ $name ] ) ) );
	}

	private static function contains( $content, $name, $wanted ) {
		// Cheap test first: parse only content that can hold the form (directly or by reference).
		if ( '' === $content || ( false === strpos( $content, '<!-- wp:' . $name ) && ! preg_match( '/<!-- wp:(block|pattern|template-part) /', $content ) ) ) {
			return false;
		}
		return self::inBlocks( parse_blocks( $content ), $name, $wanted, 0 );
	}

	private static function inBlocks( array $blocks, $name, $wanted, $depth ) {
		foreach ( $blocks as $item ) {
			$attrs = isset( $item['attrs'] ) && is_array( $item['attrs'] ) ? $item['attrs'] : [];
			if ( $name === $item['blockName'] && self::signature( $name, $attrs ) === $wanted ) {
				return true;
			}
			if ( ! empty( $item['innerBlocks'] ) && self::inBlocks( $item['innerBlocks'], $name, $wanted, $depth ) ) {
				return true;
			}
			if ( $depth < self::MAX_DEPTH ) {
				$linked = self::linkedContent( (string) $item['blockName'], $attrs );
				if ( '' !== $linked && self::inBlocks( parse_blocks( $linked ), $name, $wanted, $depth + 1 ) ) {
					return true;
				}
			}
		}
		return false;
	}

	/** Content of a synced pattern, a registered pattern or a template part. */
	private static function linkedContent( $block_name, array $attrs ) {
		if ( 'core/block' === $block_name && ! empty( $attrs['ref'] ) ) {
			$post = get_post( (int) $attrs['ref'] );
			return $post && 'wp_block' === $post->post_type ? (string) $post->post_content : '';
		}
		if ( 'core/pattern' === $block_name && ! empty( $attrs['slug'] ) ) {
			$pattern = WP_Block_Patterns_Registry::get_instance()->get_registered( (string) $attrs['slug'] );
			return is_array( $pattern ) && isset( $pattern['content'] ) ? (string) $pattern['content'] : '';
		}
		if ( 'core/template-part' === $block_name && ! empty( $attrs['slug'] ) ) {
			$theme = ! empty( $attrs['theme'] ) ? (string) $attrs['theme'] : get_stylesheet();
			$part  = get_block_template( $theme . '//' . $attrs['slug'], 'wp_template_part' );
			return $part && isset( $part->content ) ? (string) $part->content : '';
		}
		return '';
	}
}
