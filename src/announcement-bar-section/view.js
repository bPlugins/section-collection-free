import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import AnnouncementBarSection from './Components/Common/AnnouncementBarSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener( 'DOMContentLoaded', () => {
	const blockEls = document.querySelectorAll( '.wp-block-bpsc-announcement-bar-section' );

	blockEls.forEach( ( blockEl ) => {
		const attributes = JSON.parse( blockEl.dataset.attributes );

		// Build sessionStorage key — fall back to a content-hash to ensure uniqueness.
		const rawKey = attributes?.content?.dismissStorageKey || '';
		const storageKey = rawKey.trim()
			? rawKey.trim()
			: 'bpsc-ab-dismissed-' + blockEl.id;

		// If the user dismissed this bar in the current session, remove the DOM
		// element before React hydrates so there is no flash.
		if ( attributes?.elements?.isDismissBtn && sessionStorage.getItem( storageKey ) ) {
			blockEl.remove();
			return;
		}

		const handleDismiss = () => {
			sessionStorage.setItem( storageKey, '1' );
			blockEl.remove();
		};

		createRoot( blockEl ).render(
			<>
				<Style attributes={ attributes } id={ cssId( blockEl.id ) } />
				<AnnouncementBarSection
					attributes={ attributes }
					onDismiss={ handleDismiss }
				/>
			</>
		);

		blockEl?.removeAttribute( 'data-attributes' );
	} );
} );
