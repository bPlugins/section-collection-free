/**
 * Masonry Image Carousel — front end.
 *
 * The saved markup holds each row's images twice and the CSS slides the track by 50% in a loop.
 * 2.0.15 fixes (markup unchanged, so saved blocks keep working):
 * - when one set of images was narrower than the row, the end of the row went empty during every loop:
 *   the set is now repeated until it covers the row;
 * - the loop jumped by half a gap each round (the gap after the last image was missing);
 * - lazy-loaded images that start outside the row loaded late and made the loop jump;
 * - rows keep their desktop height on phones (now 80% on tablets, 60% on phones);
 * - the speed stays the same however many images a row has.
 */
import './style.scss';

const durationFor = ( speed ) => {
	const s = Math.min( 10, Math.max( 1, parseInt( speed, 10 ) || 5 ) );
	// speed 1 = 60s, speed 10 = 15s for one set of images
	return 60 - ( ( s - 1 ) * 45 ) / 9;
};

const scaleFor = ( w ) => {
	if ( w < 600 ) return 0.6;
	if ( w < 1024 ) return 0.8;
	return 1;
};

function setup( carousel ) {
	const base = durationFor( carousel.getAttribute( 'data-scroll-speed' ) );
	const pauseOnHover = carousel.getAttribute( 'data-pause-on-hover' ) === 'true';
	const rows = [ ...carousel.querySelectorAll( '.telex-masonry-row' ) ];
	const reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	carousel.querySelectorAll( 'img[loading="lazy"]' ).forEach( ( img ) => {
		img.loading = 'eager';
	} );

	rows.forEach( ( row ) => {
		const track = row.querySelector( '.telex-masonry-track' );
		if ( ! track ) return;
		const items = [ ...track.children ];
		row._micOriginals = items.slice( 0, Math.ceil( items.length / 2 ) );
		row._micHeight = parseFloat( row.style.height ) || row.getBoundingClientRect().height || 200;
	} );

	const layout = () => {
		const scale = scaleFor( window.innerWidth );
		rows.forEach( ( row ) => {
			const track = row.querySelector( '.telex-masonry-track' );
			if ( ! track || ! row._micOriginals?.length ) return;
			row.style.height = `${ Math.round( row._micHeight * scale ) }px`;

			track.querySelectorAll( '[data-mic-clone]' ).forEach( ( n ) => n.remove() );
			const gap = parseFloat( getComputedStyle( track ).columnGap ) || 0;
			// the gap after the last image, so half the track is exactly one loop
			track.style.paddingRight = `${ gap }px`;
			if ( reduce ) return;

			const setW = row._micOriginals.reduce( ( w, n ) => w + n.getBoundingClientRect().width, 0 ) + gap * row._micOriginals.length;
			if ( setW < 1 ) return;
			const rowW = row.getBoundingClientRect().width;
			const sets = Math.max( 1, Math.ceil( rowW / setW ) );
			// the saved markup already holds 2 sets; add more pairs until half the track covers the row
			for ( let i = 1; i < sets; i++ ) {
				for ( let copy = 0; copy < 2; copy++ ) {
					row._micOriginals.forEach( ( n ) => {
						const c = n.cloneNode( true );
						c.setAttribute( 'aria-hidden', 'true' );
						c.setAttribute( 'data-mic-clone', '' );
						c.querySelector( 'img' )?.setAttribute( 'alt', '' );
						track.appendChild( c );
					} );
				}
			}
			track.style.animationDuration = `${ base * sets * scale }s`;
		} );
	};

	let t;
	const relayout = () => {
		clearTimeout( t );
		t = setTimeout( layout, 120 );
	};
	layout();
	carousel.querySelectorAll( 'img' ).forEach( ( img ) => {
		if ( ! img.complete ) img.addEventListener( 'load', relayout, { once: true } );
	} );
	window.addEventListener( 'load', relayout );
	let lastW = window.innerWidth;
	window.addEventListener( 'resize', () => {
		if ( window.innerWidth === lastW ) return; // phones fire resize when the address bar hides
		lastW = window.innerWidth;
		relayout();
	} );

	if ( pauseOnHover ) {
		const setState = ( s ) => carousel.querySelectorAll( '.telex-masonry-track' ).forEach( ( tr ) => {
			tr.style.animationPlayState = s;
		} );
		carousel.addEventListener( 'mouseenter', () => setState( 'paused' ) );
		carousel.addEventListener( 'mouseleave', () => setState( 'running' ) );
	}
}

document.addEventListener( 'DOMContentLoaded', () => {
	document.querySelectorAll( '.telex-masonry-carousel' ).forEach( setup );
} );
