import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import MapSection from './Components/Frontend/MapSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener( 'DOMContentLoaded', () => {
	const els = document.querySelectorAll( '.wp-block-bpsc-map-section' );
	els.forEach( ( el ) => {
		const attributes = JSON.parse( el.dataset.attributes );

		createRoot( el ).render(
			<>
				<Style attributes={ attributes } id={ cssId( el.id ) } />
				<MapSection attributes={ attributes } blockId={ el.id } />
			</>
		);

		el?.removeAttribute( 'data-attributes' );
	} );
} );
