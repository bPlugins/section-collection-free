import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import OpenPositionsSection from './Components/Common/OpenPositionsSection';

document.addEventListener( 'DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll( '.wp-block-bpsc-open-positions-section' );

	blockEls.forEach( ( blockEl ) => {
		const attributes = JSON.parse( blockEl.dataset.attributes );

		createRoot( blockEl ).render(
			<>
				<Style attributes={ attributes } id={ blockEl.id } />
				<OpenPositionsSection attributes={ attributes } />
			</>
		);

		blockEl?.removeAttribute( 'data-attributes' );
	} );
} );
