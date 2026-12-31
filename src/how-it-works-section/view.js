import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import HowItWorksSection from './Components/Common/HowItWorksSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener( 'DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll( '.wp-block-bpsc-how-it-works-section' );

	blockEls.forEach( ( blockEl ) => {
		const attributes = JSON.parse( blockEl.dataset.attributes );

		createRoot( blockEl ).render(
			<>
				<Style attributes={ attributes } id={ cssId( blockEl.id ) } />
				<HowItWorksSection attributes={ attributes } />
			</>
		);

		blockEl?.removeAttribute( 'data-attributes' );
	} );
} );
