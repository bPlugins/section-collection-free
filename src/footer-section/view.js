import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import FooterSection from './Components/Common/FooterSection';
import { createBackToTopEngine } from './utils/backToTopEngine';
import { cssId } from '../utils/cssSafe';

document.addEventListener( 'DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll( '.wp-block-bpsc-footer-section' );

	blockEls.forEach( ( blockEl ) => {
		const attributes = JSON.parse( blockEl.dataset.attributes );

		createRoot( blockEl ).render(
			<>
				<Style attributes={ attributes } id={ cssId( blockEl.id ) } />
				<FooterSection attributes={ attributes } isEditor={ false } />
			</>
		);

		blockEl?.removeAttribute( 'data-attributes' );

		// The engine needs the rendered [data-back-to-top] button in the DOM;
		// createRoot().render() commits asynchronously, so wait a frame (with a
		// few retries) rather than assume it's already there — same pattern as
		// pro/page-flip-lookbook-section/view.js's `waitForBook()`.
		const waitForButton = ( tries = 0 ) => {
			if ( blockEl.querySelector( '[data-back-to-top]' ) ) {
				createBackToTopEngine( blockEl, {
					enableScrollVisibility: true,
					enableScrollJump: true,
					scrollThreshold: attributes?.backToTop?.scrollThreshold || 400,
				} );
			} else if ( tries < 30 ) {
				requestAnimationFrame( () => waitForButton( tries + 1 ) );
			}
		};
		requestAnimationFrame( () => waitForButton() );
	} );
} );
