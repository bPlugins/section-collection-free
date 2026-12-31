import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import NewsletterSection from './Components/Common/NewsletterSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener( 'DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll( '.wp-block-bpsc-newsletter-section' );

	blockEls.forEach( ( blockEl ) => {
		const attributes = JSON.parse( blockEl.dataset.attributes );

		createRoot( blockEl ).render(
			<>
				<Style attributes={ attributes } id={ cssId( blockEl.id ) } />
				<NewsletterSection attributes={ attributes } isEditor={ false } />
			</>
		);

		blockEl?.removeAttribute( 'data-attributes' );
	} );
} );
