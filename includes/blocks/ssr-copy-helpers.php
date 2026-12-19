<?php
/**
 * Plain-HTML copy of a React-drawn section, for search engines and crawlers.
 *
 * Most sections print only `<div data-attributes>` and React draws them in the browser.
 * Crawlers and checkers that read the HTML without running JavaScript (search engines,
 * AI shopping/readiness checks, link checkers) then see an empty block. 2.1.2 fixed the
 * Footer by printing its text and links as plain HTML inside the block; 2.1.3 does the
 * same for every React-drawn section through this helper.
 *
 * The copy sits inside the block wrapper, so React's createRoot().render() replaces it
 * when it mounts and visitors see the section exactly as before. It is visually hidden
 * (not display:none), so there is no flash and no layout shift. Nothing is stored:
 * existing pages get the copy without being saved again.
 *
 * Each render.php passes a small map of what the visitor sees. A map is a list of nodes:
 *
 *   Text:  array( 'tag' => 'h2', 'text' => 'content.title' )
 *          tag is h1–h6 or p (use h1 only where React prints an h1); 'text' may be a list of paths, joined with a space.
 *          'literal' => 'Text' prints fixed text instead of a path.
 *          'join' => '' joins several text paths without the space (e.g. prefix + number + suffix).
 *   Link:  array( 'tag' => 'a', 'url' => 'button.link', 'text' => 'button.text', 'tab' => 'button.newTab' )
 *          '#', empty and unsafe (javascript:, data:) links print the text only, as <p>.
 *          'tab' may also be true. A link without text is skipped.
 *   List:  array( 'each' => 'items', 'nodes' => array( …nodes for one item… ) )
 *          Inside a list, paths are read from the item; start a path with '/' to read
 *          from the block's attributes. Prints <ul><li>…</li></ul>.
 *   Group: array( 'nodes' => array( … ) ) — only to share one 'if'.
 *   HTML:  array( 'html' => $content ) — already-rendered HTML (inner blocks). Only headings,
 *          paragraphs, lists, links and bold/italic are kept; images, media and scripts go.
 *
 * Every node may have 'if' => 'path' (or a list, all must pass):
 *   'path'          the value is truthy        '!path'          it is empty / false
 *   'path=a|b'      it equals a or b           'path!=a|b'      it equals neither
 *
 * Paths use dots: 'faqs.faqItems.general' or 'items.0.title'.
 *
 * @package section-collection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'bpsc_ssr_copy' ) ) {

	/**
	 * Read a dot path from an array.
	 *
	 * @param array  $root Block attributes.
	 * @param mixed  $item Current list item (or the attributes at the top level).
	 * @param string $path Dot path; a leading '/' reads from $root.
	 * @return mixed|null
	 */
	function bpsc_ssr_get( $root, $item, $path ) {
		$path = (string) $path;
		$data = $item;
		if ( '' !== $path && '/' === $path[0] ) {
			$data = $root;
			$path = substr( $path, 1 );
		}
		if ( '' === $path ) {
			return $data;
		}
		foreach ( explode( '.', $path ) as $key ) {
			if ( is_array( $data ) && array_key_exists( $key, $data ) ) {
				$data = $data[ $key ];
			} else {
				return null;
			}
		}
		return $data;
	}

	/**
	 * Whether a node's 'if' condition(s) pass.
	 *
	 * @param array $root  Block attributes.
	 * @param mixed $item  Current item.
	 * @param mixed $conds One condition string or a list of them.
	 * @return bool
	 */
	function bpsc_ssr_if( $root, $item, $conds ) {
		foreach ( (array) $conds as $cond ) {
			$cond = trim( (string) $cond );
			if ( '' === $cond ) {
				continue;
			}
			if ( preg_match( '/^(.+?)(!=|=)(.*)$/', $cond, $m ) ) {
				$value   = bpsc_ssr_get( $root, $item, $m[1] );
				$value   = is_bool( $value ) ? ( $value ? 'true' : 'false' ) : ( is_scalar( $value ) ? (string) $value : '' );
				$matches = in_array( $value, explode( '|', $m[3] ), true );
				if ( ( '=' === $m[2] ) !== $matches ) {
					return false;
				}
				continue;
			}
			$negate = '!' === $cond[0];
			$value  = bpsc_ssr_get( $root, $item, $negate ? substr( $cond, 1 ) : $cond );
			$truthy = ! empty( $value ) && 'false' !== $value;
			if ( $negate === $truthy ) {
				return false;
			}
		}
		return true;
	}

	/**
	 * A cleaned text value: inline tags kept (links, bold, italic, line breaks), the rest removed.
	 *
	 * @param mixed $value Raw attribute value.
	 * @return string Safe HTML, or '' when there is no visible text.
	 */
	function bpsc_ssr_text( $value ) {
		if ( is_bool( $value ) || ( ! is_string( $value ) && ! is_numeric( $value ) ) ) {
			return '';
		}
		$value = (string) $value;
		// Drop whole <script>/<style>/<svg> elements first, so their contents don't turn into text.
		$value = preg_replace( '#<(script|style|svg)\b[^>]*>.*?</\1>#is', '', $value );
		$value = wp_kses(
			$value,
			array(
				'a'      => array(
					'href'   => true,
					'target' => true,
					'rel'    => true,
				),
				'strong' => array(),
				'b'      => array(),
				'em'     => array(),
				'i'      => array(),
				'br'     => array(),
			),
			array( 'http', 'https', 'mailto', 'tel', 'sms', 'ftp', 'ftps' )
		);
		$value = trim( $value );
		if ( '' === trim( html_entity_decode( wp_strip_all_tags( $value ), ENT_QUOTES, 'UTF-8' ) ) ) {
			return '';
		}
		return $value;
	}

	/**
	 * A safe link address, or '' for empty, '#' and unsafe values.
	 *
	 * @param mixed $url Raw URL.
	 * @return string
	 */
	function bpsc_ssr_url( $url ) {
		if ( ! is_string( $url ) ) {
			return '';
		}
		$url = trim( preg_replace( '/[\x00-\x1F\x7F\x{200B}-\x{200D}\x{FEFF}]/u', '', $url ) );
		if ( '' === $url || '#' === $url[0] ) {
			return '';
		}
		return esc_url( $url, array( 'http', 'https', 'mailto', 'tel', 'sms', 'ftp', 'ftps' ) );
	}

	/**
	 * Build the HTML of a list of nodes.
	 *
	 * @param array $root  Block attributes.
	 * @param mixed $item  Current item.
	 * @param array $nodes Map nodes.
	 * @param int   $depth Nesting guard.
	 * @return string
	 */
	function bpsc_ssr_nodes( $root, $item, $nodes, $depth = 0 ) {
		if ( $depth > 6 || ! is_array( $nodes ) ) {
			return '';
		}
		$html = '';
		foreach ( $nodes as $node ) {
			if ( ! is_array( $node ) || ( isset( $node['if'] ) && ! bpsc_ssr_if( $root, $item, $node['if'] ) ) ) {
				continue;
			}

			// Rendered HTML (inner blocks).
			if ( isset( $node['html'] ) ) {
				$markup = is_string( $node['html'] ) ? preg_replace( '#<(script|style|svg|noscript|template|iframe|video|audio)\b[^>]*>.*?</\1>#is', '', $node['html'] ) : '';
				$markup = trim( wp_kses( (string) $markup, bpsc_ssr_allowed_html(), array( 'http', 'https', 'mailto', 'tel', 'sms', 'ftp', 'ftps' ) ) );
				if ( '' !== trim( html_entity_decode( wp_strip_all_tags( $markup ), ENT_QUOTES, 'UTF-8' ) ) ) {
					$html .= $markup;
				}
				continue;
			}

			// List.
			if ( isset( $node['each'] ) ) {
				$list = bpsc_ssr_get( $root, $item, $node['each'] );
				$lis  = '';
				if ( is_array( $list ) ) {
					foreach ( $list as $entry ) {
						$inner = bpsc_ssr_nodes( $root, $entry, $node['nodes'] ?? array(), $depth + 1 );
						if ( '' !== $inner ) {
							$lis .= '<li>' . $inner . '</li>';
						}
					}
				}
				if ( '' !== $lis ) {
					$html .= '<ul>' . $lis . '</ul>';
				}
				continue;
			}

			// Group.
			if ( ! isset( $node['tag'] ) ) {
				$html .= bpsc_ssr_nodes( $root, $item, $node['nodes'] ?? array(), $depth + 1 );
				continue;
			}

			// Text of a text or link node.
			if ( isset( $node['literal'] ) ) {
				$text = bpsc_ssr_text( $node['literal'] );
			} else {
				$texts = array();
				foreach ( (array) ( $node['text'] ?? array() ) as $path ) {
					$piece = bpsc_ssr_text( bpsc_ssr_get( $root, $item, $path ) );
					if ( '' !== $piece ) {
						$texts[] = $piece;
					}
				}
				$text = implode( isset( $node['join'] ) ? (string) $node['join'] : ' ', $texts );
			}
			if ( '' === $text ) {
				continue;
			}

			$tag = strtolower( (string) $node['tag'] );
			if ( 'a' === $tag ) {
				$href = bpsc_ssr_url( bpsc_ssr_get( $root, $item, $node['url'] ?? '' ) );
				if ( '' === $href ) {
					$html .= '<p>' . $text . '</p>';
					continue;
				}
				$tab = $node['tab'] ?? false;
				$tab = is_string( $tab ) ? bpsc_ssr_if( $root, $item, $tab ) : ! empty( $tab );
				// A link inside link text is not allowed in HTML: keep only its words.
				$html .= sprintf(
					'<p><a href="%1$s"%2$s>%3$s</a></p>',
					$href,
					$tab ? ' target="_blank" rel="noopener noreferrer"' : '',
					wp_kses( $text, array( 'strong' => array(), 'b' => array(), 'em' => array(), 'i' => array(), 'br' => array() ) )
				);
				continue;
			}
			if ( ! in_array( $tag, array( 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p' ), true ) ) {
				$tag = 'p';
			}
			$html .= '<' . $tag . '>' . $text . '</' . $tag . '>';
		}
		return $html;
	}

	/**
	 * Tags the copy may hold.
	 *
	 * @return array
	 */
	function bpsc_ssr_allowed_html() {
		return array(
			'h1'     => array(),
			'h2'     => array(),
			'h3'     => array(),
			'h4'     => array(),
			'h5'     => array(),
			'h6'     => array(),
			'p'      => array(),
			'ul'     => array(),
			'li'     => array(),
			'a'      => array(
				'href'   => true,
				'target' => true,
				'rel'    => true,
			),
			'strong' => array(),
			'b'      => array(),
			'em'     => array(),
			'i'      => array(),
			'br'     => array(),
		);
	}

	/**
	 * Print the hidden plain-HTML copy of a section. Call it inside the block wrapper div:
	 *
	 *   <div <?php echo get_block_wrapper_attributes(); ?> data-attributes='…'><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
	 *
	 * @param array $attributes Block attributes.
	 * @param array $nodes      Map of what the visitor sees (see the top of this file).
	 */
	function bpsc_ssr_print( $attributes, $nodes ) {
		$attributes = is_array( $attributes ) ? $attributes : array();
		$inner      = bpsc_ssr_nodes( $attributes, $attributes, $nodes );
		if ( '' === $inner ) {
			return;
		}
		// Visually hidden but readable (the same rule as the Footer's copy). Inline, so no
		// stylesheet has to load before it; React removes the whole copy when it mounts.
		$style = 'position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;border:0!important';
		echo '<div class="bpsc-ssr" style="' . esc_attr( $style ) . '">';
		echo wp_kses( $inner, bpsc_ssr_allowed_html(), array( 'http', 'https', 'mailto', 'tel', 'sms', 'ftp', 'ftps' ) );
		echo '</div>';
	}
}
