/**
 * Comparison Table Section - front end.
 *
 * The whole table is printed by render.php and works without this file. On
 * phones in "Scroll sideways" mode it adds soft edge shadows that show there
 * is more to scroll. No dependencies.
 */
import './style.scss';

const init = ( scroller ) => {
	if ( scroller.dataset.bpscCtReady ) {
		return;
	}
	scroller.dataset.bpscCtReady = '1';

	const update = () => {
		const max = scroller.scrollWidth - scroller.clientWidth;
		// scrollLeft is negative in right-to-left pages.
		const pos = Math.abs( scroller.scrollLeft );
		scroller.classList.toggle( 'bpsc-ct-more-start', max > 1 && pos > 1 );
		scroller.classList.toggle( 'bpsc-ct-more-end', max > 1 && pos < max - 1 );
	};

	scroller.addEventListener( 'scroll', update, { passive: true } );
	if ( 'ResizeObserver' in window ) {
		new window.ResizeObserver( update ).observe( scroller );
	} else {
		window.addEventListener( 'resize', update );
	}
	update();
};

const boot = () => document.querySelectorAll( '.bpsc-ct-mobile-scroll .bpsc-ct-table-wrap' ).forEach( init );

if ( 'loading' === document.readyState ) {
	document.addEventListener( 'DOMContentLoaded', boot );
} else {
	boot();
}
