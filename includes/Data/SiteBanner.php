<?php
/**
 * Inner Page Banner - "Whole site" display.
 *
 * An Inner Page Banner set to "Show on: Whole site" is remembered when its
 * page is saved (option bpsc_ipb_site_banner = source post id + attributes)
 * and printed automatically under the theme header on every other page,
 * post, archive, search and 404 page. A page that has its own Inner Page
 * Banner keeps its own one. Only one whole-site banner exists at a time:
 * the most recently saved one wins.
 *
 * Placement:
 * - Block themes: right after the "header" template part (no JavaScript).
 * - Classic themes: printed at wp_body_open and moved after the theme header
 *   (CSS selector from the block's settings) as soon as the page is parsed.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'BPSCSiteBanner' ) ) {
	class BPSCSiteBanner {

		const OPTION = 'bpsc_ipb_site_banner';
		const BLOCK  = 'bpsc/inner-page-banner-section';
		const META   = '_bpsc_ipb_site';

		/** @var int Template-part nesting depth (print only after the outermost header part). */
		private static $depth = 0;

		/** @var bool Printed once per request. */
		private static $printed = false;

		public function __construct() {
			add_action( 'save_post', [ $this, 'remember' ], 20, 2 );
			add_action( 'trashed_post', [ $this, 'forget' ] );
			add_action( 'before_delete_post', [ $this, 'forget' ] );
			add_action( 'wp_enqueue_scripts', [ $this, 'enqueue' ] );
			add_filter( 'pre_render_block', [ $this, 'enter_part' ], 10, 2 );
			add_filter( 'render_block', [ $this, 'after_header_part' ], 10, 2 );
			add_action( 'wp_body_open', [ $this, 'classic_output' ], 20 );
		}

		/** Default HTML selector of a classic theme's header. */
		public static function default_selector() {
			return '#masthead, .site-header, #site-header, header#header, header[role="banner"], [itemtype*="WPHeader"], body > header';
		}

		/**
		 * Default CSS selectors of the page title a theme prints itself.
		 * Only h1 titles: post titles in archive lists are h2 and stay visible.
		 * Covers core block themes, Twenty Nineteen-Twenty One, Astra, GeneratePress,
		 * OceanWP, Kadence, Neve, Hello Elementor and Blocksy.
		 */
		public static function default_title_selector() {
			return 'h1.wp-block-post-title, h1.wp-block-query-title, .wp-block-query-title, h1.entry-title, h1.page-title, .page-header, .ast-archive-description, .entry-hero, .nv-page-title-wrap, .hero-section[data-type], .archive-header, .error404 :is(main, #main, .site-main, #content, #primary) h1:not(.bpsc-ipb-title)';
		}

		/**
		 * A <style> tag hiding the theme's own page title (printed once per request).
		 *
		 * @param array $display The block's `display` attribute.
		 * @return string
		 */
		public static function hide_title_css( $display ) {
			static $done = false;
			$display = is_array( $display ) ? $display : [];
			if ( $done || ( isset( $display['hideThemeTitle'] ) && ! $display['hideThemeTitle'] ) ) {
				return '';
			}
			$custom   = isset( $display['themeTitleSelector'] ) ? trim( wp_strip_all_tags( (string) $display['themeTitleSelector'] ) ) : '';
			$selector = self::default_title_selector() . ( '' !== $custom ? ', ' . $custom : '' ); // Custom selectors are added to the defaults.
			// A selector list only: no braces, at-rules or comments can break out of the rule.
			$selector = trim( preg_replace( '/[{}<>;@\/\\\\]|\*\//', '', $selector ) );
			if ( '' === $selector ) {
				return '';
			}
			$done = true;
			return '<style id="bpsc-ipb-hide-theme-title">' . $selector . '{display:none!important}</style>';
		}

		/**
		 * The saved whole-site banner, or null.
		 *
		 * @return array|null [ 'post_id' => int, 'attrs' => array ]
		 */
		public static function get() {
			$data = get_option( self::OPTION );
			if ( ! is_array( $data ) || empty( $data['post_id'] ) || ! isset( $data['attrs'] ) || ! is_array( $data['attrs'] ) ) {
				return null;
			}
			if ( 'publish' !== get_post_status( (int) $data['post_id'] ) ) {
				return null;
			}
			return $data;
		}

		/** First Inner Page Banner block (any depth) whose display scope is "site". */
		private static function find_site_block( $blocks ) {
			foreach ( (array) $blocks as $block ) {
				if ( self::BLOCK === ( $block['blockName'] ?? '' ) ) {
					$scope = $block['attrs']['display']['scope'] ?? 'page';
					if ( 'site' === $scope ) {
						return $block;
					}
				}
				if ( ! empty( $block['innerBlocks'] ) ) {
					$found = self::find_site_block( $block['innerBlocks'] );
					if ( $found ) {
						return $found;
					}
				}
			}
			return null;
		}

		/**
		 * On save: remember this post's whole-site banner, or forget it when this
		 * post was the source and no longer has one.
		 */
		public function remember( $post_id, $post ) {
			if ( wp_is_post_revision( $post_id ) || wp_is_post_autosave( $post_id ) || ! $post instanceof WP_Post ) {
				return;
			}
			if ( in_array( $post->post_type, [ 'wp_template', 'wp_template_part', 'wp_block', 'wp_navigation' ], true ) ) {
				return;
			}
			$current = get_option( self::OPTION );
			$is_src  = is_array( $current ) && (int) ( $current['post_id'] ?? 0 ) === (int) $post_id;
			$block   = ( 'publish' === $post->post_status && has_block( self::BLOCK, $post ) ) ? self::find_site_block( parse_blocks( $post->post_content ) ) : null;

			// A site-wide banner changes every page: only people who may change the site design can set it.
			$user = get_current_user_id() ? get_current_user_id() : (int) $post->post_author;
			if ( $block && ! user_can( $user, 'edit_theme_options' ) ) {
				$block = null;
			}

			if ( $block ) {
				update_post_meta( $post_id, self::META, time() );
				update_option(
					self::OPTION,
					[
						'post_id' => (int) $post_id,
						'attrs'   => (array) $block['attrs'],
					],
					true
				);
				return;
			}
			delete_post_meta( $post_id, self::META );
			if ( $is_src ) {
				self::fallback( (int) $post_id );
			}
		}

		/** The source post was trashed or deleted. */
		public function forget( $post_id ) {
			delete_post_meta( $post_id, self::META );
			$current = get_option( self::OPTION );
			if ( is_array( $current ) && (int) ( $current['post_id'] ?? 0 ) === (int) $post_id ) {
				self::fallback( (int) $post_id );
			}
		}

		/**
		 * The source stopped being whole-site: use the newest other published post
		 * that still claims it, or remove the site banner.
		 */
		private static function fallback( $exclude ) {
			$ids = get_posts(
				[
					'post_type'      => 'any',
					'post_status'    => 'publish',
					'meta_key'       => self::META, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key -- Runs only on save/trash of the source post.
					'orderby'        => 'meta_value_num',
					'order'          => 'DESC',
					'posts_per_page' => 5,
					'post__not_in'   => [ $exclude ],
					'fields'         => 'ids',
				]
			);
			foreach ( $ids as $id ) {
				$block = self::find_site_block( parse_blocks( (string) get_post_field( 'post_content', $id ) ) );
				if ( $block ) {
					update_option( self::OPTION, [ 'post_id' => (int) $id, 'attrs' => (array) $block['attrs'] ], true );
					return;
				}
				delete_post_meta( $id, self::META );
			}
			delete_option( self::OPTION );
		}

		/**
		 * Does this block list contain an Inner Page Banner? Follows synced
		 * patterns (core/block) and template parts, a few levels deep.
		 */
		public static function contains_banner( $blocks, $depth = 0 ) {
			if ( $depth > 4 ) {
				return false;
			}
			foreach ( (array) $blocks as $block ) {
				$name = $block['blockName'] ?? '';
				if ( self::BLOCK === $name ) {
					return true;
				}
				if ( 'core/block' === $name && ! empty( $block['attrs']['ref'] ) ) {
					$ref = get_post( (int) $block['attrs']['ref'] );
					if ( $ref && self::contains_banner( parse_blocks( $ref->post_content ), $depth + 1 ) ) {
						return true;
					}
				}
				if ( 'core/template-part' === $name && ! empty( $block['attrs']['slug'] ) && function_exists( 'get_block_template' ) ) {
					$theme = ! empty( $block['attrs']['theme'] ) ? $block['attrs']['theme'] : get_stylesheet();
					$part  = get_block_template( $theme . '//' . $block['attrs']['slug'], 'wp_template_part' );
					if ( $part && self::contains_banner( parse_blocks( (string) $part->content ), $depth + 1 ) ) {
						return true;
					}
				}
				if ( ! empty( $block['innerBlocks'] ) && self::contains_banner( $block['innerBlocks'], $depth ) ) {
					return true;
				}
			}
			return false;
		}

		/** Should the whole-site banner appear on the current front-end request? */
		public static function applies() {
			static $cache = null;
			if ( null !== $cache && did_action( 'wp_head' ) ) {
				return $cache;
			}
			$cache = self::compute_applies();
			return $cache;
		}

		/** Uncached check behind applies(). */
		private static function compute_applies() {
			if ( is_admin() || is_feed() || is_embed() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
				return false;
			}
			$data = self::get();
			if ( ! $data ) {
				return false;
			}
			$display = isset( $data['attrs']['display'] ) && is_array( $data['attrs']['display'] ) ? $data['attrs']['display'] : [];
			if ( is_front_page() && empty( $display['showOnFront'] ) ) {
				return false;
			}
			// A page with its own Inner Page Banner (including the source page) keeps its own.
			if ( is_singular() ) {
				$post = get_queried_object();
				if ( $post instanceof WP_Post && ( has_block( self::BLOCK, $post ) || ( ( has_block( 'core/block', $post ) || has_block( 'core/template-part', $post ) ) && self::contains_banner( parse_blocks( $post->post_content ) ) ) ) ) {
					return false;
				}
			}
			// The block theme's template (or one of its parts) already has a banner.
			global $_wp_current_template_content;
			if ( ! empty( $_wp_current_template_content ) && is_string( $_wp_current_template_content ) && self::contains_banner( parse_blocks( $_wp_current_template_content ) ) ) {
				return false;
			}
			/**
			 * Filter: show the whole-site Inner Page Banner on this request.
			 *
			 * @param bool  $show Default true.
			 * @param array $data Saved banner (post_id, attrs).
			 */
			return (bool) apply_filters( 'bpsc_ipb_site_banner_show', true, $data );
		}

		/** Rendered banner HTML (marks it printed). */
		private static function html() {
			if ( self::$printed || ! self::applies() ) {
				return '';
			}
			self::$printed = true;
			$data = self::get();
			$html = render_block(
				[
					'blockName'    => self::BLOCK,
					'attrs'        => $data['attrs'],
					'innerBlocks'  => [],
					'innerHTML'    => '',
					'innerContent' => [],
				]
			);
			// Outside the post content the "alignfull" class is meaningless, and some themes give
			// .alignfull large margins (Twenty Twenty: 5rem). Drop it from the root of this copy only.
			return (string) preg_replace_callback(
				'/^(\s*<[a-z]+[^>]*\bclass=")([^"]*)"/i',
				static function ( $m ) {
					return $m[1] . trim( preg_replace( '/(^|\s)alignfull(?=\s|$)/', ' ', $m[2] ) ) . '"';
				},
				$html,
				1
			);
		}

		/** Load the block stylesheet in <head> so the banner never flashes unstyled. */
		public function enqueue() {
			if ( ! self::applies() ) {
				return;
			}
			$type = WP_Block_Type_Registry::get_instance()->get_registered( self::BLOCK );
			if ( $type && ! empty( $type->style_handles ) ) {
				foreach ( $type->style_handles as $handle ) {
					wp_enqueue_style( $handle );
				}
			}
		}

		/** Track template-part nesting, so a part inside the header part does not get the banner. */
		public function enter_part( $pre, $block ) {
			if ( 'core/template-part' === ( $block['blockName'] ?? '' ) ) {
				++self::$depth;
			}
			return $pre;
		}

		/** Block themes: print right after the (outermost) header template part. */
		public function after_header_part( $content, $block ) {
			if ( 'core/template-part' !== ( $block['blockName'] ?? '' ) ) {
				return $content;
			}
			self::$depth = max( 0, self::$depth - 1 );
			if ( self::$printed || self::$depth > 0 ) {
				return $content;
			}
			$attrs = isset( $block['attrs'] ) ? $block['attrs'] : [];
			$is_header = ( isset( $attrs['area'] ) && 'header' === $attrs['area'] )
				|| ( isset( $attrs['slug'] ) && false !== strpos( (string) $attrs['slug'], 'header' ) )
				|| ( isset( $attrs['tagName'] ) && 'header' === $attrs['tagName'] );
			if ( ! $is_header ) {
				return $content;
			}
			$html = self::html();
			if ( '' === $html ) {
				return $content;
			}
			// Wrapper (not the block root) cancels the theme's block gap so the banner sits flush under the header.
			return $content . '<div class="bpsc-ipb-site" style="margin-block-start:0">' . $html . '</div>';
		}

		/** Classic themes: print at the top of <body>, then move it under the theme header. */
		public function classic_output() {
			if ( self::$printed || wp_is_block_theme() ) {
				return;
			}
			$html = self::html();
			if ( '' === $html ) {
				return;
			}
			$data     = self::get();
			$selector = isset( $data['attrs']['display']['headerSelector'] ) ? trim( wp_strip_all_tags( (string) $data['attrs']['display']['headerSelector'] ) ) : '';
			if ( '' === $selector ) {
				$selector = self::default_selector();
			}
			// Hidden until moved under the header, so it never jumps; shown in place if the header is not found or JS is off.
			echo '<div id="bpsc-ipb-site" class="bpsc-ipb-site" style="display:none">' . $html . '</div><noscript><style>#bpsc-ipb-site{display:block!important}</style></noscript>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- render_block() output of this plugin's own dynamic block (like the_content): every value is escaped late in src/inner-page-banner-section/render.php; it holds a style tag, SVG icons and JSON-LD that kses would strip.
			// Move it the moment the parser creates the header element (MutationObserver callbacks run before the
			// next paint), so the page never renders without it and nothing shifts. The parser then adds the rest
			// of the page after the banner. DOMContentLoaded is only the fallback (header not found: show in place).
			$script = '(function(){var b=document.getElementById("bpsc-ipb-site");if(!b){return;}var s=' . wp_json_encode( $selector ) . ',d=false,o=null;function m(){if(d){return true;}var h=null;try{h=document.querySelector(s);}catch(e){}if(!h){var l=document.getElementsByTagName("header");for(var i=0;i<l.length;i++){if(!l[i].closest("article,main,aside,footer,#bpsc-ipb-site")){h=l[i];break;}}}if(h&&h.parentNode&&!h.contains(b)){h.parentNode.insertBefore(b,h.nextSibling);b.style.display="";d=true;}return d;}if(m()){return;}if(window.MutationObserver){o=new MutationObserver(function(){if(m()){o.disconnect();}});o.observe(document.documentElement,{childList:true,subtree:true});}document.addEventListener("DOMContentLoaded",function(){if(o){o.disconnect();}if(!m()){b.style.display="";}});})();';
			wp_print_inline_script_tag( $script, [ 'id' => 'bpsc-ipb-site-js' ] );
		}
	}
}
