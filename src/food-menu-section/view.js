import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import FoodMenuSection from './Components/Common/FoodMenuSection';

document.addEventListener( 'DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll( '.wp-block-bpsc-food-menu-section' );

	blockEls.forEach( ( blockEl ) => {
		const attributes = JSON.parse( blockEl.dataset.attributes );

		createRoot( blockEl ).render(
			<>
				<Style attributes={ attributes } id={ blockEl.id } />
				<FoodMenuSection attributes={ attributes } />
			</>
		);

		blockEl?.removeAttribute( 'data-attributes' );
	} );
} );
