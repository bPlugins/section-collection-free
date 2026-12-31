import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import HeaderSection from './Components/Common/HeaderSection';
import { createHeaderEngine } from './utils/headerEngine';
import { cssId } from '../utils/cssSafe';

document.addEventListener( 'DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll( '.wp-block-bpsc-header-section' );

	blockEls.forEach( ( blockEl ) => {
		if ( ! blockEl.dataset.attributes ) return;
		const attributes = JSON.parse( blockEl.dataset.attributes );
		const runtime = attributes._runtime || {};

		// A header inside another header / banner would be a second landmark: use a div.
		const forceDiv = !! blockEl.parentElement?.closest( 'header, [role="banner"]' );

		createRoot( blockEl ).render(
			<>
				<Style attributes={ attributes } id={ cssId( blockEl.id ) } />
				<HeaderSection attributes={ attributes } isEditor={ false } runtime={ runtime } forceDiv={ forceDiv } />
			</>
		);

		blockEl.removeAttribute( 'data-attributes' );

		// createRoot().render() commits asynchronously: wait for the header element
		// (a few frames at most) before attaching the engine.
		const waitForHeader = ( tries = 0 ) => {
			if ( blockEl.querySelector( '[data-bpsc-header]' ) ) {
				// The server's first-paint background is only needed until the header itself has rendered.
				blockEl.style.backgroundColor = 'transparent';
				createHeaderEngine( blockEl, { behavior: attributes.behavior, drawer: attributes.drawer } );
			} else if ( tries < 40 ) {
				requestAnimationFrame( () => waitForHeader( tries + 1 ) );
			}
		};
		requestAnimationFrame( () => waitForHeader() );
	} );
} );
