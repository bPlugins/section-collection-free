/**
 * Review Summary Section - front end: filter reviews by clicking a star bar,
 * and "Show more".
 *
 * Every review is printed by render.php, so the section works without this
 * file (the extra reviews stay hidden behind "Show more" only when it runs).
 * No dependencies.
 */
import './style.scss';

const readOpts = ( wrap ) => {
	try {
		return JSON.parse( wrap.getAttribute( 'data-bpsc-rs' ) || '{}' ) || {};
	} catch ( e ) {
		return {};
	}
};

const init = ( wrap ) => {
	if ( wrap.dataset.bpscRsReady ) {
		return;
	}
	wrap.dataset.bpscRsReady = '1';

	const opts = readOpts( wrap );
	const per = Math.max( 0, parseInt( opts.per, 10 ) || 0 );
	const list = wrap.querySelector( '.bpsc-rs-list' );
	if ( ! list ) {
		return;
	}
	const cards = Array.from( list.querySelectorAll( '.bpsc-rs-card' ) );
	const bars = Array.from( wrap.querySelectorAll( 'button.bpsc-rs-bar[data-star]' ) );
	const note = wrap.querySelector( '.bpsc-rs-filter-note' );
	const empty = wrap.querySelector( '.bpsc-rs-empty' );
	const foot = wrap.querySelector( '.bpsc-rs-foot' );
	const more = wrap.querySelector( '.bpsc-rs-more' );

	let filter = 0;
	let limit = per;

	const apply = () => {
		const matching = cards.filter( ( c ) => ! filter || parseInt( c.getAttribute( 'data-rating' ), 10 ) === filter );
		cards.forEach( ( c ) => {
			const i = matching.indexOf( c );
			c.hidden = -1 === i || ( per > 0 && i >= limit );
		} );
		if ( empty ) {
			empty.hidden = matching.length > 0;
		}
		if ( foot ) {
			foot.hidden = ! ( per > 0 && matching.length > limit );
		}
		bars.forEach( ( b ) => {
			const on = parseInt( b.getAttribute( 'data-star' ), 10 ) === filter;
			b.classList.toggle( 'is-active', on );
			b.setAttribute( 'aria-pressed', on ? 'true' : 'false' );
		} );

		if ( note ) {
			note.textContent = '';
			if ( filter ) {
				const text = document.createElement( 'span' );
				text.className = 'bpsc-rs-filter-text';
				text.textContent = String( opts.note || '' ).replace( '%s', filter );
				const reset = document.createElement( 'button' );
				reset.type = 'button';
				reset.className = 'bpsc-rs-reset';
				reset.textContent = opts.all || 'Show all';
				reset.addEventListener( 'click', () => {
					const bar = bars.find( ( b ) => parseInt( b.getAttribute( 'data-star' ), 10 ) === filter );
					filter = 0;
					limit = per;
					apply();
					if ( bar ) {
						bar.focus();
					}
				} );
				note.append( text, reset );
			}
		}
	};

	bars.forEach( ( b ) =>
		b.addEventListener( 'click', () => {
			const star = parseInt( b.getAttribute( 'data-star' ), 10 );
			filter = filter === star ? 0 : star;
			limit = per;
			apply();
		} )
	);

	if ( more ) {
		more.addEventListener( 'click', () => {
			const before = cards.filter( ( c ) => ! c.hidden );
			limit += per;
			apply();
			// Move focus to the first new review so keyboard and screen-reader users continue there.
			const next = cards.find( ( c ) => ! c.hidden && ! before.includes( c ) );
			if ( next ) {
				next.setAttribute( 'tabindex', '-1' );
				next.focus( { preventScroll: false } );
			}
		} );
	}
};

const boot = () => document.querySelectorAll( '.bpsc-rs-wrap' ).forEach( init );

if ( 'loading' === document.readyState ) {
	document.addEventListener( 'DOMContentLoaded', boot );
} else {
	boot();
}
