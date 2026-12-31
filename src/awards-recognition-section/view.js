import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import AwardsRecognitionSection from './Components/Common/AwardsRecognitionSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener( 'DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll( '.wp-block-bpsc-awards-recognition-section' );

	blockEls.forEach( ( blockEl ) => {
		const attributes = JSON.parse( blockEl.dataset.attributes );

		createRoot( blockEl ).render(
			<>
				<Style attributes={ attributes } id={ cssId( blockEl.id ) } />
				<AwardsRecognitionSection attributes={ attributes } />
			</>
		);

		blockEl?.removeAttribute( 'data-attributes' );
	} );
} );
