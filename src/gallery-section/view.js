/**
 * Gallery Section - front end: filter tabs, "Load more" and the lightbox.
 *
 * The gallery itself is printed by render.php and works without this file
 * (links open the full image). No dependencies; the lightbox is built only
 * when a visitor opens it.
 */
import './style.scss';
import { fillVars } from './utils/fill';

const ICONS = {
	close: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',
	prev: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7"/></svg>',
	next: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg>',
};

const readOpts = ( wrap ) => {
	try {
		return JSON.parse( wrap.getAttribute( 'data-bpsc-gl' ) || '{}' ) || {};
	} catch ( e ) {
		return {};
	}
};

const format = ( tpl, a, b ) => String( tpl || '%1$s / %2$s' ).replace( '%1$s', a ).replace( '%2$s', b );

/* ------------------------------------------------------------------ */
/* Lightbox (one per page, shared by every gallery)                    */
/* ------------------------------------------------------------------ */

const lightbox = {
	el: null,
	links: [],
	index: 0,
	opts: {},
	opener: null,

	build() {
		const el = document.createElement( 'div' );
		el.className = 'bpsc-gl-lb';
		el.setAttribute( 'role', 'dialog' );
		el.setAttribute( 'aria-modal', 'true' );
		el.hidden = true;
		el.innerHTML =
			'<div class="bpsc-gl-lb-stage"><img class="bpsc-gl-lb-img" alt="" decoding="async"></div>' +
			'<div class="bpsc-gl-lb-bar"><p class="bpsc-gl-lb-cap"></p><span class="bpsc-gl-lb-count" aria-live="polite"></span></div>' +
			`<button type="button" class="bpsc-gl-lb-btn bpsc-gl-lb-prev">${ ICONS.prev }</button>` +
			`<button type="button" class="bpsc-gl-lb-btn bpsc-gl-lb-next">${ ICONS.next }</button>` +
			`<button type="button" class="bpsc-gl-lb-btn bpsc-gl-lb-close">${ ICONS.close }</button>`;
		document.body.appendChild( el );

		this.el = el;
		this.img = el.querySelector( '.bpsc-gl-lb-img' );
		this.cap = el.querySelector( '.bpsc-gl-lb-cap' );
		this.count = el.querySelector( '.bpsc-gl-lb-count' );
		this.prevBtn = el.querySelector( '.bpsc-gl-lb-prev' );
		this.nextBtn = el.querySelector( '.bpsc-gl-lb-next' );
		this.closeBtn = el.querySelector( '.bpsc-gl-lb-close' );

		this.prevBtn.addEventListener( 'click', () => this.go( -1 ) );
		this.nextBtn.addEventListener( 'click', () => this.go( 1 ) );
		this.closeBtn.addEventListener( 'click', () => this.close() );

		// A click on the dark backdrop (not the picture or a button) closes.
		el.addEventListener( 'click', ( e ) => {
			if ( e.target === el || e.target.classList.contains( 'bpsc-gl-lb-stage' ) ) {
				this.close();
			}
		} );

		el.addEventListener( 'keydown', ( e ) => this.onKey( e ) );

		// Swipe left / right on touch screens.
		let startX = null;
		let startY = null;
		const stage = el.querySelector( '.bpsc-gl-lb-stage' );
		stage.addEventListener( 'pointerdown', ( e ) => {
			startX = e.clientX;
			startY = e.clientY;
		} );
		stage.addEventListener( 'pointerup', ( e ) => {
			if ( null === startX ) {
				return;
			}
			const dx = e.clientX - startX;
			const dy = e.clientY - startY;
			startX = null;
			if ( Math.abs( dx ) > 45 && Math.abs( dx ) > Math.abs( dy ) ) {
				this.go( dx < 0 ? 1 : -1 );
			}
		} );

		this.img.addEventListener( 'load', () => this.img.classList.remove( 'is-loading' ) );
	},

	open( links, index, opts, opener ) {
		if ( ! this.el ) {
			this.build();
		}
		this.links = links;
		this.opts = opts || {};
		this.opener = opener || null;

		const l = this.opts.labels || {};
		this.el.setAttribute( 'aria-label', l.viewer || 'Image viewer' );
		this.prevBtn.setAttribute( 'aria-label', l.prev || 'Previous image' );
		this.nextBtn.setAttribute( 'aria-label', l.next || 'Next image' );
		this.closeBtn.setAttribute( 'aria-label', l.close || 'Close' );
		this.prevBtn.hidden = this.nextBtn.hidden = links.length < 2;
		this.count.hidden = ! this.opts.count || links.length < 2;

		// The gallery's own backdrop colour.
		const wrap = opener && opener.closest( '.bpsc-gl-wrap' );
		const bg = wrap ? getComputedStyle( wrap ).getPropertyValue( '--bpsc-gl-lb-bg' ).trim() : '';
		this.el.style.setProperty( '--bpsc-gl-lb-bg', bg || 'rgba(12, 14, 18, 0.94)' );

		this.show( index );
		this.el.hidden = false;
		document.documentElement.classList.add( 'bpsc-gl-lock' );
		// Next frame so the fade-in transition runs.
		window.requestAnimationFrame( () => this.el.classList.add( 'is-open' ) );
		this.closeBtn.focus( { preventScroll: true } );
	},

	show( index ) {
		const n = this.links.length;
		this.index = ( index + n ) % n;
		const link = this.links[ this.index ];
		const thumb = link.querySelector( 'img' );

		this.img.classList.add( 'is-loading' );
		this.img.removeAttribute( 'srcset' );
		const srcset = link.getAttribute( 'data-srcset' );
		if ( srcset ) {
			this.img.setAttribute( 'sizes', '100vw' );
			this.img.setAttribute( 'srcset', srcset );
		}
		this.img.src = link.getAttribute( 'href' );
		this.img.alt = thumb ? thumb.getAttribute( 'alt' ) || '' : '';
		if ( this.img.complete ) {
			this.img.classList.remove( 'is-loading' );
		}

		const caption = this.opts.cap ? link.getAttribute( 'data-caption' ) || '' : '';
		this.cap.textContent = caption;
		this.cap.hidden = '' === caption;
		this.count.textContent = format( ( this.opts.labels || {} ).of, this.index + 1, n );

		// Warm the cache for the neighbours.
		[ 1, -1 ].forEach( ( step ) => {
			const near = this.links[ ( this.index + step + n ) % n ];
			if ( near && near !== link ) {
				const pre = new window.Image();
				if ( near.getAttribute( 'data-srcset' ) ) {
					pre.sizes = '100vw';
					pre.srcset = near.getAttribute( 'data-srcset' );
				}
				pre.src = near.getAttribute( 'href' );
			}
		} );
	},

	go( step ) {
		if ( this.links.length > 1 ) {
			this.show( this.index + step );
		}
	},

	close() {
		if ( ! this.el || this.el.hidden ) {
			return;
		}
		this.el.classList.remove( 'is-open' );
		this.el.hidden = true;
		this.img.removeAttribute( 'src' );
		this.img.removeAttribute( 'srcset' );
		document.documentElement.classList.remove( 'bpsc-gl-lock' );
		if ( this.opener && document.contains( this.opener ) ) {
			this.opener.focus( { preventScroll: true } );
		}
	},

	onKey( e ) {
		if ( 'Escape' === e.key ) {
			e.preventDefault();
			this.close();
		} else if ( 'ArrowRight' === e.key ) {
			e.preventDefault();
			this.go( 1 );
		} else if ( 'ArrowLeft' === e.key ) {
			e.preventDefault();
			this.go( -1 );
		} else if ( 'Tab' === e.key ) {
			// Keep keyboard focus inside the dialog.
			const focusable = [ this.prevBtn, this.nextBtn, this.closeBtn ].filter( ( b ) => ! b.hidden );
			const first = focusable[ 0 ];
			const last = focusable[ focusable.length - 1 ];
			if ( e.shiftKey && ( document.activeElement === first || ! this.el.contains( document.activeElement ) ) ) {
				e.preventDefault();
				last.focus();
			} else if ( ! e.shiftKey && document.activeElement === last ) {
				e.preventDefault();
				first.focus();
			}
		}
	},
};

/* ------------------------------------------------------------------ */
/* One gallery: filter + load more + lightbox triggers                  */
/* ------------------------------------------------------------------ */

const initGallery = ( wrap ) => {
	if ( wrap.bpscGlReady ) {
		return;
	}
	wrap.bpscGlReady = true;

	const opts = readOpts( wrap );
	const grid = wrap.querySelector( '.bpsc-gl-grid' );
	if ( ! grid ) {
		return;
	}
	const items = Array.from( grid.querySelectorAll( '.bpsc-gl-item' ) );
	const filters = Array.from( wrap.querySelectorAll( '.bpsc-gl-filter' ) );
	const moreBtn = wrap.querySelector( '.bpsc-gl-more' );
	const per = parseInt( opts.per, 10 ) || 0;

	let current = '*';
	let limit = per || Infinity;

	// Featured layout: columns per device + image ratio, read from the section's own settings.
	const isFeatured = wrap.classList.contains( 'bpsc-gl-layout-featured' );
	const cssVar = ( name, fb ) => getComputedStyle( wrap ).getPropertyValue( name ).trim() || fb;
	const featuredCols = isFeatured ? { d: parseInt( cssVar( '--bpsc-gl-cols-d', '4' ), 10 ), t: parseInt( cssVar( '--bpsc-gl-cols-t', '3' ), 10 ), m: parseInt( cssVar( '--bpsc-gl-cols-m', '2' ), 10 ) } : null;
	const featuredRatio = isFeatured ? cssVar( '--bpsc-gl-ratio', '4/3' ) : '';

	const matches = ( item ) => '*' === current || ( item.getAttribute( 'data-cats' ) || '' ).split( ' ' ).includes( current );

	const apply = () => {
		const matching = items.filter( matches );
		items.forEach( ( item ) => {
			item.hidden = true;
			item.classList.remove( 'bpsc-gl-lead' );
		} );
		matching.forEach( ( item, i ) => {
			item.hidden = i >= limit;
		} );
		// Featured layout: the first visible image is the big one.
		if ( matching[ 0 ] ) {
			matching[ 0 ].classList.add( 'bpsc-gl-lead' );
		}
		if ( isFeatured ) {
			const visible = matching.filter( ( item ) => ! item.hidden );
			items.forEach( ( item ) => item.classList.remove( 'bpsc-gl-fill' ) );
			const last = visible[ visible.length - 1 ];
			if ( last && visible.length > 1 ) {
				last.classList.add( 'bpsc-gl-fill' );
				const vars = fillVars( visible.length, featuredCols, featuredRatio );
				Object.keys( vars ).forEach( ( k ) => last.style.setProperty( k, vars[ k ] ) );
			}
		}
		if ( moreBtn ) {
			moreBtn.closest( '.bpsc-gl-foot' ).hidden = matching.length <= limit;
		}
	};

	filters.forEach( ( btn ) => {
		btn.addEventListener( 'click', () => {
			current = btn.getAttribute( 'data-filter' ) || '*';
			limit = per || Infinity;
			filters.forEach( ( b ) => {
				const on = b === btn;
				b.classList.toggle( 'is-active', on );
				b.setAttribute( 'aria-pressed', on ? 'true' : 'false' );
			} );
			apply();
		} );
	} );

	if ( moreBtn ) {
		moreBtn.addEventListener( 'click', () => {
			const before = items.filter( ( item ) => ! item.hidden ).length;
			limit += per;
			apply();
			// Move keyboard focus to the first new image so keyboard users continue from there.
			const firstNew = items.filter( ( item ) => ! item.hidden )[ before ];
			const target = firstNew && firstNew.querySelector( 'a.bpsc-gl-link' );
			if ( target ) {
				target.focus( { preventScroll: true } );
			}
		} );
	}

	if ( opts.lb ) {
		grid.addEventListener( 'click', ( e ) => {
			const link = e.target.closest( 'a.bpsc-gl-link' );
			if ( ! link || ! grid.contains( link ) || e.metaKey || e.ctrlKey || e.shiftKey || 1 === e.button ) {
				return;
			}
			e.preventDefault();
			// Only the images the visitor can see (current filter, loaded pages).
			const links = items.filter( ( item ) => ! item.hidden ).map( ( item ) => item.querySelector( 'a.bpsc-gl-link' ) ).filter( Boolean );
			lightbox.open( links, Math.max( 0, links.indexOf( link ) ), opts, link );
		} );
	}
};

const initAll = () => document.querySelectorAll( '.wp-block-bpsc-gallery-section .bpsc-gl-wrap' ).forEach( initGallery );

if ( 'loading' === document.readyState ) {
	document.addEventListener( 'DOMContentLoaded', initAll );
} else {
	initAll();
}
