<?php
/**
 * Breadcrumb trail + page title builder for the Inner Page Banner section.
 *
 * Block-agnostic: it only reads the main WordPress query (and an optional post
 * id for singular views) and returns plain arrays, so it can be reused or
 * tested without the block.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'BPSCBreadcrumbs' ) ) {

	class BPSCBreadcrumbs {

		/** Maximum ancestors followed for any hierarchy (guards against loops). */
		const MAX_DEPTH = 8;

		/** @var array The last trail before "Max items" collapsed it (structured data uses the full trail). */
		private static $last_full = [];

		/**
		 * Plain-text label: tags stripped, entities decoded.
		 *
		 * @param mixed $value Raw value.
		 * @return string
		 */
		public static function plain( $value ) {
			if ( ! is_scalar( $value ) ) {
				return '';
			}
			return trim( html_entity_decode( wp_strip_all_tags( (string) $value ), ENT_QUOTES, 'UTF-8' ) );
		}

		/**
		 * Id of the post the banner describes. Inside a block theme template the
		 * block context carries it; elsewhere (classic theme, widget area) fall
		 * back to the queried object.
		 *
		 * @param int $context_id Id from block context (0 when absent).
		 * @return int
		 */
		public static function subject_id( $context_id = 0 ) {
			// Posts page first: here the block context postId is the first post of the loop, not the page.
			if ( is_home() && ! is_front_page() ) {
				return (int) get_option( 'page_for_posts' );
			}
			if ( is_singular() ) {
				if ( $context_id > 0 ) {
					return (int) $context_id;
				}
				return (int) get_queried_object_id();
			}
			return 0;
		}

		/**
		 * The title for the current view.
		 *
		 * @param array $content    The block `content` attribute.
		 * @param int   $context_id Post id from block context.
		 * @return string Plain text (escape at output).
		 */
		public static function current_title( $content, $context_id = 0 ) {
			$content = is_array( $content ) ? $content : [];
			$custom  = isset( $content['customTitle'] ) ? self::plain( $content['customTitle'] ) : '';
			$source  = isset( $content['titleSource'] ) ? (string) $content['titleSource'] : 'post';

			if ( 'custom' === $source ) {
				return $custom;
			}

			$title = '';

			if ( is_404() ) {
				$title = isset( $content['label404'] ) ? self::plain( $content['label404'] ) : '';
				if ( '' === $title ) {
					$title = __( 'Page not found', 'section-collection' );
				}
			} elseif ( is_search() ) {
				$format = isset( $content['labelSearch'] ) ? self::plain( $content['labelSearch'] ) : '';
				if ( '' === $format || false === strpos( $format, '%s' ) ) {
					/* translators: %s: the visitor's search term. */
					$format = __( 'Search results for %s', 'section-collection' );
				}
				// Keep only the first %s as a placeholder; every other % is literal.
				$parts  = explode( '%s', $format, 2 );
				$title  = str_replace( '%s', '', $parts[0] ) . '“' . self::plain( get_search_query() ) . '”' . ( isset( $parts[1] ) ? str_replace( '%s', '', $parts[1] ) : '' );
			} elseif ( is_home() && ! is_front_page() ) {
				$page = self::subject_id( $context_id );
				$title = $page ? self::plain( get_the_title( $page ) ) : '';
				if ( '' === $title ) {
					$title = isset( $content['labelBlog'] ) ? self::plain( $content['labelBlog'] ) : '';
				}
				if ( '' === $title ) {
					$title = __( 'Blog', 'section-collection' );
				}
			} elseif ( is_front_page() && is_home() ) {
				$title = isset( $content['labelBlog'] ) ? self::plain( $content['labelBlog'] ) : '';
				if ( '' === $title ) {
					$title = __( 'Blog', 'section-collection' );
				}
			} elseif ( is_singular() ) {
				$title = self::plain( get_the_title( self::subject_id( $context_id ) ) );
			} elseif ( is_category() || is_tag() || is_tax() ) {
				$title = self::plain( single_term_title( '', false ) );
			} elseif ( is_post_type_archive() ) {
				$title = self::plain( post_type_archive_title( '', false ) );
			} elseif ( is_author() ) {
				$title = self::plain( get_the_author_meta( 'display_name', (int) get_queried_object_id() ) );
			} elseif ( is_date() ) {
				$title = self::date_label();
			} elseif ( is_archive() ) {
				$title = self::plain( preg_replace( '/^[^:]+:\s*/', '', (string) get_the_archive_title() ) );
			}

			return '' !== $title ? $title : $custom;
		}

		/**
		 * Year / month / day parts of the current date archive, from the query
		 * vars (never the global $post, which may be unset or stale).
		 *
		 * @return int[] [ year, month, day ]
		 */
		private static function date_parts() {
			$year  = (int) get_query_var( 'year' );
			$month = (int) get_query_var( 'monthnum' );
			$day   = (int) get_query_var( 'day' );
			$m     = preg_replace( '/\D/', '', (string) get_query_var( 'm' ) );
			if ( ! $year && strlen( $m ) >= 4 ) {
				$year  = (int) substr( $m, 0, 4 );
				$month = strlen( $m ) >= 6 ? (int) substr( $m, 4, 2 ) : 0;
				$day   = strlen( $m ) >= 8 ? (int) substr( $m, 6, 2 ) : 0;
			}
			return [ $year, $month, $day ];
		}

		/**
		 * Label of the current date archive: "28 November 2026", "November 2026" or "2026".
		 *
		 * @return string
		 */
		private static function date_label() {
			list( $year, $month, $day ) = self::date_parts();
			if ( ! $year ) {
				return '';
			}
			if ( $month && $day ) {
				return self::plain( date_i18n( get_option( 'date_format' ), mktime( 0, 0, 0, $month, $day, $year ) ) );
			}
			if ( $month ) {
				return self::plain( date_i18n( 'F Y', mktime( 0, 0, 0, $month, 1, $year ) ) );
			}
			return (string) $year;
		}

		/**
		 * Plain-text description for the "excerpt" source.
		 *
		 * @param int $context_id Post id from block context.
		 * @return string
		 */
		public static function current_excerpt( $context_id = 0 ) {
			if ( is_category() || is_tag() || is_tax() ) {
				return self::plain( term_description() );
			}
			if ( is_post_type_archive() ) {
				return self::plain( get_the_post_type_description() );
			}
			$id = self::subject_id( $context_id );
			if ( $id && ! post_password_required( $id ) ) {
				return self::plain( get_the_excerpt( $id ) );
			}
			return '';
		}

		/**
		 * Build the breadcrumb trail.
		 *
		 * @param array $opts       The block `breadcrumb` attribute.
		 * @param array $content    The block `content` attribute (404 / search labels).
		 * @param int   $context_id Post id from block context.
		 * @return array<int, array{label:string,url:string}> Last item has an empty url.
		 */
		public static function trail( $opts, $content = [], $context_id = 0 ) {
			$opts    = is_array( $opts ) ? $opts : [];
			$content = is_array( $content ) ? $content : [];
			$show_home    = ! isset( $opts['showHome'] ) || ! empty( $opts['showHome'] );
			$show_current = ! isset( $opts['showCurrent'] ) || ! empty( $opts['showCurrent'] );
			$hide_front   = ! isset( $opts['hideOnFrontPage'] ) || ! empty( $opts['hideOnFrontPage'] );
			$show_blog    = ! isset( $opts['showBlogPage'] ) || ! empty( $opts['showBlogPage'] );
			$max_items    = isset( $opts['maxItems'] ) ? max( 0, (int) $opts['maxItems'] ) : 0;
			$home_label   = isset( $opts['homeLabel'] ) ? self::plain( $opts['homeLabel'] ) : '';
			if ( '' === $home_label ) {
				$home_label = __( 'Home', 'section-collection' );
			}

			if ( is_front_page() ) {
				if ( $hide_front ) {
					return [];
				}
				return [ [ 'label' => $home_label, 'url' => '' ] ];
			}

			$items   = [];
			$blog_id = (int) get_option( 'page_for_posts' );

			if ( is_404() ) {
				$items[] = [ 'label' => self::current_title( array_merge( $content, [ 'titleSource' => 'post' ] ), 0 ), 'url' => '' ];
			} elseif ( is_search() ) {
				$items[] = [ 'label' => self::current_title( array_merge( $content, [ 'titleSource' => 'post' ] ), 0 ), 'url' => '' ];
			} elseif ( is_home() ) {
				$items[] = [ 'label' => self::current_title( array_merge( $content, [ 'titleSource' => 'post' ] ), $context_id ), 'url' => '' ];
			} elseif ( is_singular() ) {
				$id   = self::subject_id( $context_id );
				$post = $id ? get_post( $id ) : null;
				if ( $post ) {
					$items = self::singular_items( $post, $show_blog && $blog_id > 0, $blog_id );
				}
			} elseif ( is_category() || is_tag() || is_tax() ) {
				$term = get_queried_object();
				if ( $term instanceof WP_Term ) {
					$taxonomy = get_taxonomy( $term->taxonomy );
					$types    = $taxonomy ? (array) $taxonomy->object_type : [];
					if ( $show_blog && $blog_id > 0 && in_array( 'post', $types, true ) ) {
						$items[] = [ 'label' => self::plain( get_the_title( $blog_id ) ), 'url' => get_permalink( $blog_id ) ];
					}
					$items = array_merge( $items, self::term_chain( $term, false ) );
					$items[] = [ 'label' => self::plain( $term->name ), 'url' => '' ];
				}
			} elseif ( is_post_type_archive() ) {
				$items[] = [ 'label' => self::plain( post_type_archive_title( '', false ) ), 'url' => '' ];
			} elseif ( is_author() ) {
				$items[] = [ 'label' => self::plain( get_the_author_meta( 'display_name', (int) get_queried_object_id() ) ), 'url' => '' ];
			} elseif ( is_date() ) {
				list( $year, $month, $day ) = self::date_parts();
				if ( $year && $month ) {
					$items[] = [ 'label' => (string) $year, 'url' => get_year_link( $year ) ];
				}
				if ( $year && $month && $day ) {
					$items[] = [ 'label' => self::plain( date_i18n( 'F', mktime( 0, 0, 0, $month, 1, $year ) ) ), 'url' => get_month_link( $year, $month ) ];
				}
				$items[] = [ 'label' => self::date_label(), 'url' => '' ];
			} else {
				$items[] = [ 'label' => self::plain( preg_replace( '/^[^:]+:\s*/', '', (string) get_the_archive_title() ) ), 'url' => '' ];
			}

			// Mark the last item as the current page.
			if ( $items ) {
				$last = count( $items ) - 1;
				$items[ $last ]['url'] = '';
			}

			if ( $show_home ) {
				array_unshift( $items, [ 'label' => $home_label, 'url' => home_url( '/' ) ] );
			}

			if ( ! $show_current && $items ) {
				array_pop( $items );
				// A lone remaining link (e.g. just "Home") is not a useful trail.
				if ( count( $items ) < 2 ) {
					$items = [];
				}
			}

			$items = array_values(
				array_filter(
					$items,
					static function ( $item ) {
						return '' !== $item['label'];
					}
				)
			);

			self::$last_full = $items;

			// Collapse a long trail: first item, an ellipsis, then the last N-2.
			if ( $max_items >= 3 && count( $items ) > $max_items ) {
				$keep  = $max_items - 2;
				$items = array_merge(
					[ $items[0], [ 'label' => '…', 'url' => '' , 'ellipsis' => true ] ],
					array_slice( $items, -$keep )
				);
			}

			/**
			 * Filter the Inner Page Banner breadcrumb trail.
			 *
			 * @param array $items   List of [ 'label' => string, 'url' => string ].
			 * @param array $context Context: queried object id.
			 */
			$items = apply_filters( 'bpsc_ipb_trail', $items, [ 'queried_id' => (int) get_queried_object_id() ] );

			return is_array( $items ) ? array_values( $items ) : [];
		}

		/**
		 * Ancestor items for a singular view, ending with the post itself.
		 */
		private static function singular_items( $post, $with_blog, $blog_id ) {
			$items = [];
			$type  = get_post_type_object( $post->post_type );

			if ( 'attachment' === $post->post_type && $post->post_parent ) {
				$parent = get_post( $post->post_parent );
				if ( $parent ) {
					$items = self::singular_items( $parent, $with_blog, $blog_id );
					$items[ count( $items ) - 1 ]['url'] = get_permalink( $parent );
				}
				$items[] = [ 'label' => self::plain( get_the_title( $post ) ), 'url' => '' ];
				return $items;
			}

			if ( 'post' === $post->post_type ) {
				if ( $with_blog ) {
					$items[] = [ 'label' => self::plain( get_the_title( $blog_id ) ), 'url' => get_permalink( $blog_id ) ];
				}
				$term = self::primary_term( $post, 'category' );
				if ( $term ) {
					$items = array_merge( $items, self::term_chain( $term, true ) );
				}
			} elseif ( 'page' !== $post->post_type && $type ) {
				if ( ! empty( $type->has_archive ) ) {
					$link = get_post_type_archive_link( $post->post_type );
					if ( $link ) {
						$items[] = [ 'label' => self::plain( $type->labels->name ), 'url' => $link ];
					}
				}
				if ( ! $type->hierarchical ) {
					// First public hierarchical taxonomy that has terms (covers product_cat etc.).
					foreach ( get_object_taxonomies( $post->post_type, 'objects' ) as $tax ) {
						if ( ! $tax->public || ! $tax->hierarchical ) {
							continue;
						}
						$term = self::primary_term( $post, $tax->name );
						if ( $term ) {
							$items = array_merge( $items, self::term_chain( $term, true ) );
							break;
						}
					}
				}
			}

			if ( is_post_type_hierarchical( $post->post_type ) ) {
				$ancestors = array_reverse( array_slice( get_post_ancestors( $post ), 0, self::MAX_DEPTH ) );
				foreach ( $ancestors as $ancestor_id ) {
					if ( 'publish' !== get_post_status( $ancestor_id ) ) {
						continue;
					}
					$items[] = [ 'label' => self::plain( get_the_title( $ancestor_id ) ), 'url' => get_permalink( $ancestor_id ) ];
				}
			}

			$items[] = [ 'label' => self::plain( get_the_title( $post ) ), 'url' => '' ];
			return $items;
		}

		/**
		 * The term whose chain is shown for a post: Yoast / Rank Math primary,
		 * else the term with the deepest ancestry (lowest id breaks ties).
		 */
		private static function primary_term( $post, $taxonomy ) {
			$terms = get_the_terms( $post, $taxonomy );
			if ( empty( $terms ) || is_wp_error( $terms ) ) {
				return null;
			}

			$primary_id = 0;
			if ( 'category' === $taxonomy ) {
				$primary_id = (int) get_post_meta( $post->ID, '_yoast_wpseo_primary_category', true );
				if ( ! $primary_id ) {
					$primary_id = (int) get_post_meta( $post->ID, 'rank_math_primary_category', true );
				}
			}

			$best       = null;
			$best_depth = -1;
			foreach ( $terms as $term ) {
				if ( $primary_id && (int) $term->term_id === $primary_id ) {
					$best = $term;
					break;
				}
				$depth = count( get_ancestors( $term->term_id, $term->taxonomy, 'taxonomy' ) );
				if ( $depth > $best_depth || ( $depth === $best_depth && $best && $term->term_id < $best->term_id ) ) {
					$best       = $term;
					$best_depth = $depth;
				}
			}

			/**
			 * Filter the term used for a post's breadcrumb trail.
			 *
			 * @param WP_Term|null $best     Chosen term.
			 * @param WP_Post      $post     The post.
			 * @param string       $taxonomy Taxonomy name.
			 */
			return apply_filters( 'bpsc_ipb_primary_term', $best, $post, $taxonomy );
		}

		/**
		 * Ancestor terms (root first). When $include_self is true the term itself
		 * is appended as a link.
		 */
		private static function term_chain( $term, $include_self ) {
			$items = [];
			$ids   = array_reverse( array_slice( get_ancestors( $term->term_id, $term->taxonomy, 'taxonomy' ), 0, self::MAX_DEPTH ) );
			foreach ( $ids as $term_id ) {
				$ancestor = get_term( $term_id, $term->taxonomy );
				$link     = $ancestor && ! is_wp_error( $ancestor ) ? get_term_link( $ancestor ) : '';
				if ( $ancestor && ! is_wp_error( $ancestor ) && is_string( $link ) ) {
					$items[] = [ 'label' => self::plain( $ancestor->name ), 'url' => $link ];
				}
			}
			if ( $include_self ) {
				$link = get_term_link( $term );
				if ( is_string( $link ) ) {
					$items[] = [ 'label' => self::plain( $term->name ), 'url' => $link ];
				}
			}
			return $items;
		}

		/**
		 * BreadcrumbList JSON-LD for a trail, or '' when it should not be printed.
		 * Prints at most once per request and only for trails with 2+ items.
		 *
		 * @param array $trail Trail from ::trail().
		 * @return string A complete <script> tag (already safe) or ''.
		 */
		public static function schema( $trail ) {
			static $printed = false;
			// Use the full trail when "Max items" collapsed the visible one.
			if ( is_array( $trail ) && array_filter( $trail, static function ( $i ) { return ! empty( $i['ellipsis'] ); } ) && count( self::$last_full ) >= 2 ) {
				$trail = self::$last_full;
			}
			if ( $printed || ! is_array( $trail ) || count( $trail ) < 2 ) {
				return '';
			}
			// SEO plugins already print BreadcrumbList data: avoid duplicates by default.
			$seo_plugin = defined( 'WPSEO_VERSION' ) || class_exists( 'RankMath' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' );
			/**
			 * Return false to stop the block printing BreadcrumbList data (for
			 * example when an SEO plugin already prints it).
			 *
			 * @param bool  $output Whether to print.
			 * @param array $trail  The trail.
			 */
			if ( ! apply_filters( 'bpsc_ipb_output_schema', ! $seo_plugin, $trail ) ) {
				return '';
			}

			$list = [];
			foreach ( $trail as $i => $item ) {
				if ( ! empty( $item['ellipsis'] ) ) {
					continue;
				}
				$entry = [
					'@type'    => 'ListItem',
					'position' => count( $list ) + 1,
					'name'     => $item['label'],
				];
				if ( ! empty( $item['url'] ) ) {
					$entry['item'] = esc_url_raw( $item['url'] );
				}
				$list[] = $entry;
			}

			$json = wp_json_encode(
				[
					'@context'        => 'https://schema.org',
					'@type'           => 'BreadcrumbList',
					'itemListElement' => $list,
				],
				JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP
			);
			if ( ! $json ) {
				return '';
			}

			$printed = true;
			return '<script type="application/ld+json">' . $json . '</script>';
		}
	}
}
