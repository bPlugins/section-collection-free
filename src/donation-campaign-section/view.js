import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import DonationSection from './Components/Common/DonationSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener( 'DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll( '.wp-block-bpsc-donation-campaign-section' );

	blockEls.forEach( ( blockEl ) => {
		const attributes = JSON.parse( blockEl.dataset.attributes );

		createRoot( blockEl ).render(
			<>
				<Style attributes={ attributes } id={ cssId( blockEl.id ) } />
				<DonationSection attributes={ attributes } isEditor={ false } />
			</>
		);

		blockEl?.removeAttribute( 'data-attributes' );
	} );
} );
