import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import TabbedFeatureShowcaseSection from './Components/Common/TabbedFeatureShowcaseSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener( 'DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll( '.wp-block-bpsc-tabbed-feature-showcase-section' );

	blockEls.forEach( ( blockEl ) => {
		const attributes = JSON.parse( blockEl.dataset.attributes );

		createRoot( blockEl ).render(
			<>
				<Style attributes={ attributes } id={ cssId( blockEl.id ) } />
				<TabbedFeatureShowcaseSection attributes={ attributes } />
			</>
		);

		blockEl?.removeAttribute( 'data-attributes' );
	} );
} );
