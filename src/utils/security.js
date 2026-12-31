/**
 * Shared output-sanitising helpers.
 *
 * Every section renders its saved attributes through React in the BROWSER — the
 * 58 dynamic blocks' render.php only emit a hydration `<div data-attributes>` and
 * view.js draws the rest — so sanitising here covers the editor AND the public
 * front end from one place.
 *
 * Both helpers are deliberately PERMISSIVE about anything legitimate: existing
 * posts already contain icons and links saved by real users, and those must keep
 * rendering exactly as before. They only remove what can execute script.
 */

/** URL schemes a link may use. Anything else is replaced with '#'. */
const ALLOWED_SCHEMES = [ 'http', 'https', 'mailto', 'tel', 'sms', 'ftp', 'ftps' ];

/**
 * Sanitise a user-supplied URL before it reaches an `href`.
 *
 * Tabs/newlines/carriage returns are stripped BEFORE the scheme test: browsers
 * ignore them inside a URL, so `java&#9;script:` would otherwise slip past a
 * naive prefix check and still execute. Relative, root-relative and same-page
 * anchors are always allowed, so ordinary links are untouched.
 *
 * @param {string} url      Raw attribute value.
 * @param {string} fallback Returned when the value is empty or unsafe.
 * @return {string} A URL that is safe to place in an href.
 */
export const safeHref = ( url, fallback = '#' ) => {
	if ( ! url ) return fallback;

	// Strip control characters and the zero-width / BOM code points browsers
	// ignore inside a URL — written as char codes so no invisible bytes end up
	// in this source file.
	const trimmed = String( url )
		.split( '' )
		.filter( ( ch ) => {
			const c = ch.charCodeAt( 0 );
			return ! ( c < 32 || 127 === c || ( c >= 0x200b && c <= 0x200d ) || 0xfeff === c );
		} )
		.join( '' )
		.trim();
	if ( '' === trimmed ) return fallback;

	// Relative / root-relative / query / same-page anchor — no scheme to abuse.
	if ( /^(\/|\.|#|\?)/.test( trimmed ) ) return trimmed;

	const scheme = trimmed.match( /^([a-zA-Z][a-zA-Z0-9+.-]*):/ );
	// No scheme at all (e.g. "example.com/page") — treat as relative.
	if ( ! scheme ) return trimmed;

	return ALLOWED_SCHEMES.includes( scheme[ 1 ].toLowerCase() ) ? trimmed : fallback;
};

// Tags a "heading tag" or "section tag" setting may use. The settings offer some of these; none can
// run a script or change the page's styles (`script`, `style`, … can).
const SAFE_TAGS = [ 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div', 'span', 'section', 'article', 'aside', 'header', 'footer', 'main', 'nav' ];

/**
 * A tag name saved in a block setting, checked before it is used as an element.
 *
 * @param {string} tag      Saved tag name.
 * @param {string} fallback Used when it is empty or not in the list.
 * @return {string} A tag name that is safe to render.
 */
export const safeTag = ( tag, fallback = 'div' ) => ( SAFE_TAGS.includes( tag ) ? tag : fallback );

// ─── Icon markup ──────────────────────────────────────────────────────────
// Icons come from the bpl-tools icon picker (inline <svg>) or, for a few older
// blocks, a small snippet of HTML. The allowlists below cover everything those
// sources emit — the Bootstrap, Font Awesome and Lucide sets are all plain
// path/shape SVG — so real icons survive untouched.

const ALLOWED_ICON_TAGS = new Set( [
	'svg', 'g', 'defs', 'symbol', 'use', 'title', 'desc',
	'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon',
	'text', 'tspan', 'textpath',
	'lineargradient', 'radialgradient', 'stop', 'clippath', 'mask', 'pattern',
	'filter', 'fegaussianblur', 'feoffset', 'feblend', 'femerge', 'femergenode',
	'fecolormatrix', 'fecomposite', 'feflood',
	// a handful of blocks store simple markup rather than an <svg>
	'i', 'span', 'b', 'strong', 'em', 'small', 'br', 'div', 'p', 'img',
] );

// Attributes that cannot carry script. Everything else (notably every `on*`
// handler) is dropped. Presentation attributes are kept so icons keep their
// exact appearance.
const ALLOWED_ICON_ATTRS = new Set( [
	'viewbox', 'xmlns', 'xmlns:xlink', 'version', 'width', 'height', 'class', 'id',
	'fill', 'fill-rule', 'fill-opacity', 'clip-rule', 'clip-path',
	'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-opacity',
	'stroke-dasharray', 'stroke-dashoffset', 'stroke-miterlimit',
	'd', 'points', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry',
	'transform', 'transform-origin', 'opacity', 'offset', 'stop-color', 'stop-opacity',
	'gradientunits', 'gradienttransform', 'patternunits', 'maskunits', 'clippathunits',
	'preserveaspectratio', 'aria-hidden', 'aria-label', 'role', 'focusable',
	'style', 'font-size', 'font-family', 'font-weight', 'text-anchor', 'dominant-baseline',
	'mix-blend-mode', 'vector-effect', 'paint-order', 'shape-rendering',
	'alt', 'src', 'title', 'data-name', 'xml:space',
] );

/** `style="…"` values that try to execute script or pull in remote content. */
const UNSAFE_STYLE = /(expression|javascript:|vbscript:|@import|behaviou?r\s*:|-moz-binding|url\s*\(\s*['"]?\s*(javascript|data):)/i;

/**
 * Sanitise icon markup before it is passed to dangerouslySetInnerHTML.
 *
 * A contributor or author can save arbitrary markup into an icon attribute; when
 * an editor or administrator later opens that post, unsanitised markup would run
 * under the site's wp-admin origin. This strips anything executable while leaving
 * genuine icon SVG byte-for-byte intact.
 *
 * Falls back to returning an empty string if no DOM is available (SSR), rather
 * than passing the raw value through.
 *
 * @param {string} html Raw icon markup from a block attribute.
 * @return {string} Markup that is safe to inject.
 */
export const safeIcon = ( html ) => {
	if ( ! html ) return '';
	const raw = String( html );

	// No DOM (server-side render / unit test) — never emit unchecked markup.
	if ( 'undefined' === typeof window || ! window.DOMParser ) return '';

	let doc;
	try {
		doc = new window.DOMParser().parseFromString( `<div>${ raw }</div>`, 'text/html' );
	} catch ( e ) {
		return '';
	}

	const root = doc.body.firstChild;
	if ( ! root ) return '';

	// Walk a static list: we mutate the tree as we go.
	const nodes = Array.from( root.querySelectorAll( '*' ) );
	for ( const node of nodes ) {
		const tag = node.tagName.toLowerCase();

		if ( ! ALLOWED_ICON_TAGS.has( tag ) ) {
			node.remove();
			continue;
		}

		for ( const attr of Array.from( node.attributes ) ) {
			const name = attr.name.toLowerCase();

			// Every event handler, and anything not explicitly allowed.
			if ( name.startsWith( 'on' ) || ! ALLOWED_ICON_ATTRS.has( name ) ) {
				node.removeAttribute( attr.name );
				continue;
			}
			// href/src/xlink:href are not in the allowlist except `src` on <img>;
			// still guard the ones that are, plus inline style payloads.
			if ( 'src' === name && '#' === safeHref( attr.value ) ) {
				node.removeAttribute( attr.name );
			}
			if ( 'style' === name && UNSAFE_STYLE.test( attr.value ) ) {
				node.removeAttribute( attr.name );
			}
		}
	}

	return root.innerHTML;
};

// ─── Text markup ──────────────────────────────────────────────────────────
// Texts written in the editor can hold every format WordPress offers (inline images,
// highlights, language, footnotes …) and older posts may hold simple HTML, so this list is
// wider than clean() in RichTextLite.js. SVG, MathML and anything not listed is left out.

const ALLOWED_TEXT_TAGS = new Set( [
	'a', 'abbr', 'b', 'bdi', 'bdo', 'big', 'blockquote', 'br', 'cite', 'code', 'del', 'dfn', 'div', 'em',
	'figcaption', 'figure', 'font', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'img', 'ins', 'kbd', 'li',
	'mark', 'ol', 'p', 'picture', 'pre', 'q', 's', 'samp', 'small', 'span', 'strike', 'strong', 'sub', 'sup', 'time',
	'tt', 'u', 'ul', 'var', 'wbr',
] );
const ALLOWED_TEXT_ATTRS = new Set( [
	'href', 'target', 'rel', 'class', 'id', 'style', 'title', 'lang', 'dir', 'role', 'align', 'color', 'face', 'size', 'cite', 'datetime', 'start', 'type', 'value',
	'src', 'srcset', 'sizes', 'alt', 'width', 'height', 'loading', 'decoding', 'download', 'hreflang',
] );
// Removed together with what is inside them; other unknown tags only lose the tag.
const REMOVED_WITH_CONTENT = new Set( [ 'script', 'style', 'template', 'noscript', 'iframe', 'object', 'embed', 'textarea', 'title', 'xmp', 'noembed', 'noframes', 'plaintext', 'select' ] );
const XHTML = 'http://www.w3.org/1999/xhtml';

/**
 * Clean text markup before it is passed to dangerouslySetInnerHTML: formatting, links and
 * pictures stay as they were saved, everything that can run a script is removed.
 *
 * @param {string} html Saved text.
 * @return {string} Markup that is safe to inject.
 */
export const cleanHtml = ( html ) => {
	if ( null === html || undefined === html ) return '';
	const raw = String( html );
	if ( ! /[<&]/.test( raw ) ) return raw;
	if ( 'undefined' === typeof window || ! window.DOMParser ) return '';

	const root = new window.DOMParser().parseFromString( raw, 'text/html' ).body;
	for ( const node of Array.from( root.querySelectorAll( '*' ) ) ) {
		const tag = node.tagName.toLowerCase();
		if ( XHTML !== node.namespaceURI || REMOVED_WITH_CONTENT.has( tag ) ) {
			node.remove();
			continue;
		}
		if ( ! ALLOWED_TEXT_TAGS.has( tag ) ) {
			node.replaceWith( ...node.childNodes );
			continue;
		}
		for ( const attr of Array.from( node.attributes ) ) {
			const name = attr.name.toLowerCase();
			const isData = /^(data|aria)-(?!wp-)[a-z0-9_.-]+$/.test( name );
			const isUrl = 'href' === name || 'cite' === name;
			if (
				( ! isData && ! ALLOWED_TEXT_ATTRS.has( name ) ) ||
				( isUrl && '' !== attr.value.trim() && '#' === safeHref( attr.value ) && '#' !== attr.value.trim() ) ||
				( 'style' === name && UNSAFE_STYLE.test( attr.value ) )
			) {
				node.removeAttribute( attr.name );
			}
		}
	}
	return root.innerHTML;
};

// Removed from inner blocks that this plugin did not print itself.
const REMOVED_INNER = 'script,style,template,noscript,math,object,embed,applet,base,meta,link,xmp,noembed,noframes,plaintext,frame,frameset,portal';

/**
 * Inner blocks of a section, as shown on the page.
 *
 * WordPress has already checked the inner blocks that render.php prints into `data-content`, and
 * render.php marks its wrapper with an empty <bpsc-inner> element.
 * WordPress removes unknown elements from what a contributor saves, so a wrapper without that mark was written by
 * hand (or comes from a page cached before 2.1.4): everything that can run a script is removed there.
 *
 * @param {HTMLElement} el Wrapper of the section, before React renders into it.
 * @return {string} Markup that is safe to inject.
 */
export const innerContentOf = ( el ) => {
	const html = String( JSON.parse( el.dataset.content ) ?? '' );
	if ( Array.from( el.children ).some( ( c ) => 'BPSC-INNER' === c.tagName ) ) {
		return html;
	}

	const root = new window.DOMParser().parseFromString( html, 'text/html' ).body;
	root.querySelectorAll( REMOVED_INNER ).forEach( ( node ) => node.remove() );
	root.querySelectorAll( 'svg' ).forEach( ( node ) => {
		const box = root.ownerDocument.createElement( 'span' );
		box.innerHTML = safeIcon( node.outerHTML );
		node.replaceWith( ...box.childNodes );
	} );
	root.querySelectorAll( '*' ).forEach( ( node ) => {
		for ( const attr of Array.from( node.attributes ) ) {
			const name = attr.name.toLowerCase();
			const value = attr.value.trim();
			const isUrl = [ 'href', 'src', 'action', 'formaction', 'poster', 'data', 'cite', 'background', 'xlink:href' ].includes( name );
			if (
				name.startsWith( 'on' ) ||
				'srcdoc' === name ||
				( isUrl && '' !== value && '#' !== value && '#' === safeHref( value ) && ! ( 'IMG' === node.tagName && /^data:image\//i.test( value ) ) ) ||
				( 'style' === name && UNSAFE_STYLE.test( value ) )
			) {
				node.removeAttribute( attr.name );
			}
		}
	} );
	return root.innerHTML;
};
