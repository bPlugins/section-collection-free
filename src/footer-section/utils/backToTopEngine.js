/**
 * Back-to-top interaction engine — shared by the editor's Edit.js and the
 * front-end view.js so the behaviour is defined once and only its CAPABILITY
 * FLAGS differ between the two contexts (see editor-interactivity-policy).
 *
 * Front end: the button is hidden until the visitor scrolls past
 * `scrollThreshold`, then a click smooth-scrolls to the top.
 *
 * Editor canvas: `enableScrollVisibility` and `enableScrollJump` are both
 * false — the button stays permanently visible (so it can be seen and styled
 * while building the page) and a click is inert. Listening to `window.scroll`
 * for visibility, and actually jumping the scroll position, would both fight
 * the block editor's own canvas scrolling.
 *
 * @param {HTMLElement} rootEl Section root element to search within.
 * @param {Object}      options
 * @param {boolean}     [options.enableScrollVisibility=true] Show/hide the button based on scroll position.
 * @param {boolean}     [options.enableScrollJump=true]       Actually smooth-scroll to top on click.
 * @param {number}      [options.scrollThreshold=400]         Pixels scrolled before the button appears.
 * @return {{ destroy: Function }}
 */
export function createBackToTopEngine( rootEl, options = {} ) {
	const {
		enableScrollVisibility = true,
		enableScrollJump = true,
		scrollThreshold = 400,
	} = options;

	const btn = rootEl?.querySelector( '[data-back-to-top]' );
	if ( ! btn ) {
		return { destroy() {} };
	}

	const prefersReducedMotion = () =>
		'undefined' !== typeof window &&
		window.matchMedia &&
		window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	const onScroll = () => {
		if ( window.scrollY > scrollThreshold ) {
			btn.classList.add( 'is-visible' );
		} else {
			btn.classList.remove( 'is-visible' );
		}
	};

	const onClick = ( e ) => {
		e.preventDefault();
		if ( ! enableScrollJump ) return;
		window.scrollTo( { top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' } );
	};

	if ( enableScrollVisibility ) {
		window.addEventListener( 'scroll', onScroll, { passive: true } );
		onScroll();
	} else {
		// Editor canvas: always visible so the builder can see/style it.
		btn.classList.add( 'is-visible' );
	}

	btn.addEventListener( 'click', onClick );

	return {
		destroy() {
			window.removeEventListener( 'scroll', onScroll );
			btn.removeEventListener( 'click', onClick );
		},
	};
}
