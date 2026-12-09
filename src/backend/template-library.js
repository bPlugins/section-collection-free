import { subscribe } from '@wordpress/data';
import domReady from '@wordpress/dom-ready';
import { createRoot } from 'react-dom/client';

import TemplateLibrary from './TemplateLibrary/TemplateLibrary';
import importTemplate from './TemplateLibrary/utils/importTemplate';
import { getPendingImport, clearPendingImport } from './TemplateLibrary/utils/pendingImport';
import { initialBBlocks } from './TemplateLibrary/utils/config';

// Toolbar selectors across editor variants (post, site, widgets).
const TOOLBAR_SELECTORS = [
	'.edit-post-header-toolbar',
	'.edit-site-header-edit-mode__start',
	'.editor-header__toolbar',
];

const findToolbar = () => {
	for ( const sel of TOOLBAR_SELECTORS ) {
		const el = document.querySelector( sel );
		if ( el ) {
			return el;
		}
	}
	return null;
};

const mountButton = () => {
	const wrap = document.createElement( 'div' );
	wrap.classList.add( 'scTemplateLibraryWrap' );
	createRoot( wrap ).render( <TemplateLibrary /> );

	// The toolbar unmounts/remounts on editor state changes; keep re-attaching.
	subscribe( () => {
		setTimeout( () => {
			const toolbar = findToolbar();
			if ( toolbar && ! toolbar.querySelector( '.scTemplateLibraryWrap' ) ) {
				toolbar.appendChild( wrap );
			}
		}, 1 );
	} );
};

// After an install/activate reload, finish the import the user started.
const resumePendingImport = () => {
	const pending = getPendingImport();
	if ( ! pending || ! pending.original_content ) {
		return;
	}

	// Only resume once bBlocks is actually active (its blocks are registered).
	if ( ! initialBBlocks.active ) {
		return;
	}

	clearPendingImport();

	// Give the editor a moment to finish booting its block registry, then insert.
	const unsubscribe = subscribe( () => {
		const store = window.wp?.data?.select?.( 'core/block-editor' );
		if ( ! store ) {
			return;
		}
		unsubscribe();
		setTimeout( () => {
			importTemplate( pending.original_content ).catch( () => {} );
		}, 600 );
	} );
};

domReady( () => {
	mountButton();
	resumePendingImport();
} );
