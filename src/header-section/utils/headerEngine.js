/**
 * Header interaction engine (vanilla JS) — front end only.
 *
 * React renders the markup once (view.js); this engine then owns every piece of
 * state by toggling classes / ARIA attributes on that markup, so React never
 * fights it. The editor does NOT run the engine (links stay inert and the
 * author previews each state from the toolbar instead — see Edit.js).
 *
 * Covers: disclosure dropdowns + mega panels (hover-intent, keyboard, Escape,
 * focus-out, outside click, viewport clamping), search panel, mobile drawer
 * (focus trap, inert background, scroll lock, focus return), sticky / shrink /
 * smart-hide / transparent-over-hero without layout shift, scroll-spy, skip link
 * target and reduced-motion handling.
 *
 * @param {HTMLElement} blockEl Block wrapper (the React root).
 * @param {Object}      options { behavior, drawer }
 * @return {{ destroy: Function }}
 */
export function createHeaderEngine( blockEl, options = {} ) {
	const header = blockEl?.querySelector( '[data-bpsc-header]' );
	if ( ! header ) return { destroy() {} };

	const behavior = options.behavior || {};
	const drawerOpts = options.drawer || {};
	const doc = document;
	const docEl = doc.documentElement;
	const cleanups = [];
	const on = ( target, ev, fn, opts ) => {
		target.addEventListener( ev, fn, opts );
		cleanups.push( () => target.removeEventListener( ev, fn, opts ) );
	};
	const qa = ( sel, root = header ) => Array.from( root.querySelectorAll( sel ) );

	const bp = Number( behavior.mobileBreakpoint ) || 1024;
	const mqMobile = window.matchMedia( `(max-width: ${ bp }px)` );
	const mqReduce = window.matchMedia( '(prefers-reduced-motion: reduce)' );
	const mqHover = window.matchMedia( '(hover: hover) and (pointer: fine)' );
	const reduced = () => mqReduce.matches;

	let searchOpen = false;
	let drawerOpen = false;

	const menuRoot = header.querySelector( '.bpsc-header-menu' );
	const searchBtn = header.querySelector( '[data-bph-search-toggle]' );
	const searchPanel = header.querySelector( '[data-bph-search-panel]' );
	const hamburger = header.querySelector( '[data-bph-hamburger]' );
	const drawerRoot = header.querySelector( '[data-bph-drawer-root]' );
	const dialog = header.querySelector( '[data-bph-drawer]' );
	const closeBtn = header.querySelector( '[data-bph-close]' );

	const syncOpenState = () => {
		const anyMenu = !! header.querySelector( '.bpsc-header-menu li.is-open' );
		header.classList.toggle( 'has-open', anyMenu || searchOpen || drawerOpen );
	};

	/* ── Dropdowns / mega panels ─────────────────────────────────────── */

	const clampPanel = ( li ) => {
		const panel = li.querySelector( ':scope > .bpsc-header-panel' );
		if ( ! panel ) return;
		panel.style.marginLeft = '';
		li.classList.remove( 'is-flipped' );
		const vw = docEl.clientWidth;
		const r = panel.getBoundingClientRect();
		const nested = !! li.parentElement.closest( '.bpsc-header-panel' );
		if ( r.right > vw - 8 ) {
			if ( nested ) li.classList.add( 'is-flipped' );
			else if ( ! li.classList.contains( 'is-mega-wide' ) ) panel.style.marginLeft = `${ Math.round( vw - 8 - r.right ) }px`;
		}
	};

	const setOpen = ( li, open ) => {
		li.classList.toggle( 'is-open', open );
		const toggle = li.querySelector( ':scope > [data-bph-toggle]' );
		if ( toggle ) toggle.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
		if ( open ) clampPanel( li );
		else delete li.dataset.byHover;
		syncOpenState();
	};

	const openItem = ( li, byHover = false ) => {
		qa( '.bpsc-header-menu li.is-open' ).forEach( ( o ) => {
			if ( o !== li && ! o.contains( li ) && ! li.contains( o ) ) setOpen( o, false );
		} );
		if ( searchOpen ) setSearch( false );
		setOpen( li, true );
		if ( byHover ) li.dataset.byHover = '1';
	};

	const closeMenus = () => qa( '.bpsc-header-menu li.is-open' ).forEach( ( li ) => setOpen( li, false ) );

	const focusables = ( root ) =>
		Array.from( root.querySelectorAll( 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])' ) ).filter(
			( el ) => 'hidden' !== window.getComputedStyle( el ).visibility && el.getClientRects().length
		);

	const hoverMode = () => 'hover' === behavior.openOn && mqHover.matches && ! mqMobile.matches;
	const intent = Math.max( 0, Number( behavior.hoverIntentMs ?? 130 ) );
	const graceMs = Math.max( 0, Number( behavior.closeDelayMs ?? 280 ) );

	if ( menuRoot ) {
		qa( 'li.has-sub', menuRoot ).forEach( ( li ) => {
			let openT;
			let closeT;
			on( li, 'pointerenter', ( e ) => {
				if ( 'mouse' !== e.pointerType || ! hoverMode() ) return;
				clearTimeout( closeT );
				if ( li.classList.contains( 'is-open' ) ) return;
				// Switching from one open item to another swaps instantly; a first open waits for hover intent.
				const swapping = !! header.querySelector( '.bpsc-header-menu li.is-open' );
				openT = setTimeout( () => openItem( li, true ), swapping ? 0 : li.parentElement === menuRoot ? intent : 60 );
			} );
			on( li, 'pointerleave', ( e ) => {
				if ( 'mouse' !== e.pointerType ) return;
				clearTimeout( openT );
				if ( ! li.dataset.byHover ) return;
				closeT = setTimeout( () => setOpen( li, false ), graceMs );
			} );
		} );
	}

	on( header, 'click', ( e ) => {
		const toggle = e.target.closest( '[data-bph-toggle]' );
		if ( toggle && menuRoot?.contains( toggle ) ) {
			e.preventDefault();
			const li = toggle.closest( 'li' );
			if ( li.classList.contains( 'is-open' ) && ! li.dataset.byHover ) setOpen( li, false );
			else {
				delete li.dataset.byHover;
				openItem( li );
			}
			return;
		}
		// A real link clicked inside a panel (e.g. in-page anchor): close the panel.
		const link = e.target.closest( '.bpsc-header-panel a[href]' );
		if ( link ) closeMenus();
	} );

	// Keyboard-only focus ring: a pointer press hides it, the next key press brings it back.
	on( header, 'pointerdown', () => header.classList.add( 'is-pointer' ) );

	on( header, 'keydown', ( e ) => {
		const { key } = e;
		if ( ! [ 'Shift', 'Control', 'Alt', 'Meta' ].includes( key ) ) header.classList.remove( 'is-pointer' );
		const target = e.target;

		if ( 'Escape' === key ) {
			if ( drawerOpen ) {
				e.preventDefault();
				closeDrawer( true );
				return;
			}
			if ( searchOpen ) {
				e.preventDefault();
				setSearch( false, true );
				return;
			}
			const open = qa( '.bpsc-header-menu li.is-open' );
			if ( open.length ) {
				e.preventDefault();
				const li = open[ open.length - 1 ];
				const t = li.querySelector( ':scope > [data-bph-toggle]' );
				setOpen( li, false );
				if ( t && li.contains( target ) ) t.focus();
			}
			return;
		}

		if ( drawerOpen && 'Tab' === key && dialog ) {
			const list = focusables( dialog );
			if ( ! list.length ) return;
			const first = list[ 0 ];
			const last = list[ list.length - 1 ];
			if ( ! dialog.contains( doc.activeElement ) ) {
				e.preventDefault();
				first.focus();
			} else if ( e.shiftKey && doc.activeElement === first ) {
				e.preventDefault();
				last.focus();
			} else if ( ! e.shiftKey && doc.activeElement === last ) {
				e.preventDefault();
				first.focus();
			}
			return;
		}

		if ( ! menuRoot || drawerOpen ) return;

		const toggle = target.closest?.( '[data-bph-toggle]' );
		const panel = target.closest?.( '.bpsc-header-panel' );

		if ( toggle && menuRoot.contains( toggle ) && ( 'ArrowDown' === key || ( 'ArrowRight' === key && toggle.closest( '.bpsc-header-panel' ) ) ) ) {
			e.preventDefault();
			const li = toggle.closest( 'li' );
			openItem( li );
			const p = li.querySelector( ':scope > .bpsc-header-panel' );
			const first = p ? focusables( p )[ 0 ] : null;
			if ( first ) requestAnimationFrame( () => first.focus() );
			return;
		}

		if ( panel && menuRoot.contains( panel ) ) {
			const own = panel.closest( 'li.has-sub' );
			const list = focusables( panel ).filter( ( el ) => el.closest( '.bpsc-header-panel' ) === panel );
			const i = list.indexOf( target );
			if ( 'ArrowDown' === key || 'ArrowUp' === key ) {
				e.preventDefault();
				if ( ! list.length ) return;
				const n = 'ArrowDown' === key ? ( i + 1 ) % list.length : ( i - 1 + list.length ) % list.length;
				list[ n ].focus();
			} else if ( 'Home' === key ) {
				e.preventDefault();
				list[ 0 ]?.focus();
			} else if ( 'End' === key ) {
				e.preventDefault();
				list[ list.length - 1 ]?.focus();
			} else if ( 'ArrowLeft' === key && own && own.parentElement.closest( '.bpsc-header-panel' ) ) {
				e.preventDefault();
				const t = own.querySelector( ':scope > [data-bph-toggle]' );
				setOpen( own, false );
				t?.focus();
			}
		}
	} );

	// Leaving an open item with the keyboard closes it. Focus alone never opens one.
	on( header, 'focusout', ( e ) => {
		const next = e.relatedTarget;
		if ( ! next ) return;
		qa( '.bpsc-header-menu li.is-open' ).forEach( ( li ) => {
			if ( ! li.contains( next ) ) setOpen( li, false );
		} );
		if ( searchOpen && searchPanel && searchBtn && ! searchPanel.contains( next ) && next !== searchBtn && ! header.querySelector( '[data-bph-search-wrap]' )?.contains( next ) ) {
			setSearch( false );
		}
	} );

	on( doc, 'click', ( e ) => {
		if ( header.contains( e.target ) ) return;
		closeMenus();
		if ( searchOpen ) setSearch( false );
	} );

	/* ── Search ──────────────────────────────────────────────────────── */

	function setSearch( open, restoreFocus = false ) {
		searchOpen = open;
		header.classList.toggle( 'is-search-open', open );
		searchBtn?.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
		if ( open ) {
			closeMenus();
			const input = searchPanel?.querySelector( 'input[type="search"]' );
			if ( input ) requestAnimationFrame( () => input.focus( { preventScroll: true } ) );
		} else if ( restoreFocus ) {
			searchBtn?.focus();
		}
		syncOpenState();
	}

	if ( searchBtn ) {
		on( searchBtn, 'click', () => setSearch( ! searchOpen ) );
	}

	/* ── Mobile drawer ───────────────────────────────────────────────── */

	let lastFocus = null;
	let inerted = [];
	let prevOverflow = '';
	let prevPad = '';

	const applyInert = () => {
		inerted = [];
		let node = drawerRoot;
		while ( node && node !== doc.body && node.parentElement ) {
			Array.from( node.parentElement.children ).forEach( ( sib ) => {
				if ( sib !== node && ! [ 'SCRIPT', 'STYLE', 'LINK', 'NOSCRIPT' ].includes( sib.tagName ) && ! sib.hasAttribute( 'inert' ) ) {
					sib.setAttribute( 'inert', '' );
					inerted.push( sib );
				}
			} );
			node = node.parentElement;
		}
	};
	const clearInert = () => {
		inerted.forEach( ( el ) => el.removeAttribute( 'inert' ) );
		inerted = [];
	};

	function openDrawer() {
		if ( drawerOpen || ! dialog || ! mqMobile.matches ) return;
		closeMenus();
		if ( searchOpen ) setSearch( false );
		lastFocus = doc.activeElement;
		drawerOpen = true;
		const sbw = window.innerWidth - docEl.clientWidth;
		prevOverflow = docEl.style.overflow;
		prevPad = docEl.style.paddingRight;
		docEl.style.overflow = 'hidden';
		if ( sbw > 0 ) {
			docEl.style.paddingRight = `${ sbw }px`;
			header.style.setProperty( '--bph-sbw', `${ sbw }px` );
		}
		header.classList.add( 'is-drawer-open' );
		hamburger?.setAttribute( 'aria-expanded', 'true' );
		applyInert();
		syncOpenState();
		requestAnimationFrame( () => closeBtn?.focus( { preventScroll: true } ) );
	}

	function closeDrawer( restore = true ) {
		if ( ! drawerOpen ) return;
		drawerOpen = false;
		docEl.style.overflow = prevOverflow;
		docEl.style.paddingRight = prevPad;
		header.style.removeProperty( '--bph-sbw' );
		header.classList.remove( 'is-drawer-open' );
		hamburger?.setAttribute( 'aria-expanded', 'false' );
		clearInert();
		syncOpenState();
		const back = lastFocus && doc.contains( lastFocus ) ? lastFocus : hamburger;
		if ( restore && back ) back.focus( { preventScroll: true } );
	}

	if ( hamburger && dialog ) {
		on( hamburger, 'click', () => ( drawerOpen ? closeDrawer() : openDrawer() ) );
		if ( closeBtn ) on( closeBtn, 'click', () => closeDrawer() );
		const scrim = header.querySelector( '[data-bph-scrim]' );
		if ( scrim && false !== drawerOpts.closeOnBackdrop ) on( scrim, 'click', () => closeDrawer() );

		on( dialog, 'click', ( e ) => {
			const acc = e.target.closest( '[data-bph-acc-toggle]' );
			if ( acc ) {
				e.preventDefault();
				const li = acc.closest( 'li' );
				const open = ! li.classList.contains( 'is-open' );
				if ( open ) {
					Array.from( li.parentElement.children ).forEach( ( sib ) => {
						if ( sib !== li && sib.classList.contains( 'is-open' ) ) {
							sib.classList.remove( 'is-open' );
							sib.querySelector( ':scope > [data-bph-acc-toggle]' )?.setAttribute( 'aria-expanded', 'false' );
						}
					} );
				}
				li.classList.toggle( 'is-open', open );
				acc.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
				return;
			}
			if ( false !== drawerOpts.closeOnLinkClick && e.target.closest( 'a[href]' ) ) closeDrawer( true );
		} );

		on( window, 'popstate', () => closeDrawer( false ) );
		on( window, 'hashchange', () => closeDrawer( false ) );
		const onMq = () => {
			if ( ! mqMobile.matches ) closeDrawer( false );
		};
		mqMobile.addEventListener( 'change', onMq );
		cleanups.push( () => mqMobile.removeEventListener( 'change', onMq ) );
	}

	/* ── Skip link ───────────────────────────────────────────────────── */

	const skip = header.querySelector( '[data-bph-skip]' );
	if ( skip ) {
		const main = doc.querySelector( 'main, [role="main"], #main, #content' );
		if ( ! main ) {
			skip.remove();
		} else {
			if ( ! main.id ) main.id = 'bpsc-main-content';
			skip.setAttribute( 'href', `#${ main.id }` );
			on( skip, 'click', () => {
				if ( ! main.hasAttribute( 'tabindex' ) ) main.setAttribute( 'tabindex', '-1' );
				main.focus();
			} );
		}
	}

	/* ── Scroll modes: sticky / shrink / smart hide / transparent ────── */

	const position = behavior.position || 'static';
	const fixedMode = 'sticky' === position || 'smart' === position;
	const transparent = !! behavior.transparent?.enabled;
	const shrink = !! behavior.shrink?.enabled && fixedMode;
	let stuck = false;
	let heldHeight = 0;
	let io;
	let ro;
	let sentinel;
	let prevScrollPad = '';

	const outerHeight = () => {
		const cs = window.getComputedStyle( header );
		return header.getBoundingClientRect().height + ( parseFloat( cs.marginTop ) || 0 ) + ( parseFloat( cs.marginBottom ) || 0 );
	};

	const publishHeight = () => {
		docEl.style.setProperty( '--bpsc-header-h', `${ Math.round( outerHeight() ) }px` );
	};

	const hold = () => {
		if ( ! fixedMode && ! transparent ) return;
		if ( ! stuck || ! heldHeight ) heldHeight = outerHeight();
		const h = transparent && ! behavior.transparent?.spacer ? 0 : heldHeight;
		blockEl.style.minHeight = `${ Math.round( h ) }px`;
	};

	const setStuck = ( v ) => {
		stuck = v;
		header.classList.toggle( 'is-stuck', v );
		header.classList.toggle( 'is-shrunk', v && shrink );
		if ( ! v ) header.classList.remove( 'is-hidden' );
	};

	const fixedBroken = () => {
		for ( let n = blockEl.parentElement; n && n !== docEl; n = n.parentElement ) {
			const cs = window.getComputedStyle( n );
			if ( 'none' !== cs.transform || 'none' !== cs.filter || 'none' !== cs.perspective || /transform|filter/.test( cs.willChange ) || /paint|layout|strict|content/.test( cs.contain ) ) return true;
		}
		return false;
	};

	if ( fixedMode || transparent || shrink ) {
		if ( fixedMode ) {
			if ( fixedBroken() ) {
				// Position: fixed would be trapped by a transformed ancestor — fall back to sticky on the block wrapper.
				blockEl.style.position = 'sticky';
				blockEl.style.top = `calc(var(--wp-admin--admin-bar--height, 0px) + ${ behavior.offsetTop || '0px' })`;
				blockEl.style.zIndex = String( behavior.zIndex || 999 );
			} else {
				header.classList.add( 'is-fixed' );
			}
		}
		hold();

		if ( 'IntersectionObserver' in window ) {
			const threshold = transparent ? Math.max( 1, Number( behavior.transparent?.scrollThreshold ) || 24 ) : 8;
			sentinel = doc.createElement( 'div' );
			sentinel.setAttribute( 'aria-hidden', 'true' );
			sentinel.style.cssText = `position:absolute;top:0;left:0;width:1px;height:${ threshold }px;pointer-events:none;visibility:hidden;`;
			doc.body.appendChild( sentinel );
			io = new IntersectionObserver( ( entries ) => {
				const out = ! entries[ entries.length - 1 ].isIntersecting;
				if ( out !== stuck ) {
					setStuck( out );
					if ( ! out ) hold();
				}
			} );
			io.observe( sentinel );
		}

		if ( 'ResizeObserver' in window ) {
			ro = new ResizeObserver( () => {
				publishHeight();
				if ( ! stuck ) hold();
			} );
			ro.observe( header );
		}
		on( window, 'resize', () => {
			if ( stuck ) {
				// Device bracket may have changed — measure the unshrunk height once.
				const was = stuck;
				header.classList.add( 'is-measuring' );
				header.classList.remove( 'is-shrunk', 'is-stuck' );
				heldHeight = outerHeight();
				header.classList.toggle( 'is-stuck', was );
				header.classList.toggle( 'is-shrunk', was && shrink );
				header.classList.remove( 'is-measuring' );
			}
			hold();
		} );
		publishHeight();

		if ( fixedMode && false !== behavior.scrollPaddingTop ) {
			prevScrollPad = docEl.style.scrollPaddingTop;
			docEl.style.scrollPaddingTop = 'calc(var(--wp-admin--admin-bar--height, 0px) + var(--bpsc-header-h, 0px) + 8px)';
		}
	}

	if ( 'smart' === position ) {
		let lastY = window.scrollY;
		let ticking = false;
		const check = () => {
			ticking = false;
			if ( reduced() ) {
				header.classList.remove( 'is-hidden' );
				return;
			}
			const y = window.scrollY;
			const dy = y - lastY;
			if ( Math.abs( dy ) < 6 ) return;
			if ( dy > 0 && y > Math.max( heldHeight, 80 ) + 80 && ! header.classList.contains( 'has-open' ) && ! header.matches( ':hover' ) && ! header.contains( doc.activeElement ) ) {
				header.classList.add( 'is-hidden' );
			} else if ( dy < 0 ) {
				header.classList.remove( 'is-hidden' );
			}
			lastY = y;
		};
		on( window, 'scroll', () => {
			if ( ! ticking ) {
				ticking = true;
				requestAnimationFrame( check );
			}
		}, { passive: true } );
		on( header, 'focusin', () => header.classList.remove( 'is-hidden' ) );
	}

	/* ── Scroll-spy (hash links), only when no URL match exists ──────── */

	let spyIo;
	if ( behavior.scrollSpy && 'IntersectionObserver' in window && ! header.querySelector( '[aria-current="page"]' ) ) {
		const map = new Map();
		qa( 'a[href*="#"]' ).forEach( ( a ) => {
			try {
				const u = new URL( a.href, window.location.href );
				if ( u.hash.length > 1 && u.pathname === window.location.pathname ) {
					const t = doc.getElementById( decodeURIComponent( u.hash.slice( 1 ) ) );
					if ( t ) {
						if ( ! map.has( t ) ) map.set( t, [] );
						map.get( t ).push( a );
					}
				}
			} catch ( e ) { /* ignore malformed href */ }
		} );
		if ( map.size ) {
			spyIo = new IntersectionObserver( ( entries ) => {
				entries.forEach( ( en ) => {
					if ( ! en.isIntersecting ) return;
					qa( '[aria-current="location"]' ).forEach( ( a ) => {
						a.removeAttribute( 'aria-current' );
						a.classList.remove( 'is-current' );
					} );
					( map.get( en.target ) || [] ).forEach( ( a ) => {
						a.setAttribute( 'aria-current', 'location' );
						a.classList.add( 'is-current' );
					} );
				} );
			}, { rootMargin: '-45% 0px -50% 0px' } );
			map.forEach( ( _, t ) => spyIo.observe( t ) );
		}
	}

	/* ── Reduced motion ──────────────────────────────────────────────── */

	const syncMotion = () => {
		header.classList.toggle( 'is-reduced-motion', reduced() );
		if ( reduced() ) header.classList.remove( 'is-hidden' );
	};
	syncMotion();
	mqReduce.addEventListener( 'change', syncMotion );
	cleanups.push( () => mqReduce.removeEventListener( 'change', syncMotion ) );

	header.classList.add( 'is-ready' );

	return {
		destroy() {
			closeDrawer( false );
			cleanups.forEach( ( fn ) => fn() );
			io?.disconnect();
			ro?.disconnect();
			spyIo?.disconnect();
			sentinel?.remove();
			docEl.style.scrollPaddingTop = prevScrollPad;
			docEl.style.removeProperty( '--bpsc-header-h' );
		},
	};
}
