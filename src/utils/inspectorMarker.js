/**
 * Puts the class `bpsc-block-selected` on <body> while one of this plugin's
 * blocks is selected.
 *
 * The shared bpl-tools stylesheet names its classes .bPl… (panels, pop-ups, icon
 * library) and has generic helpers (.mt10, .gap10, .active, .panel-custom-…).
 * The build (ScopeLibraryCSS in webpack.config.js) limits them to this class, or
 * to the inside of this plugin's own blocks, so they never change the settings,
 * popovers or dialogs of other plugins' blocks.
 *
 * BPSC_BLOCK_NAMES is filled in at build time from src/<block>/block.json.
 */
import { addFilter } from '@wordpress/hooks';
import { createHigherOrderComponent } from '@wordpress/compose';
import { useLayoutEffect } from '@wordpress/element';

/* global BPSC_BLOCK_NAMES */
const OWN = new Set( BPSC_BLOCK_NAMES );
const CLASS = 'bpsc-block-selected';

// Two blocks can both be "selected" for a moment while the selection moves.
let selected = 0;

const SelectedClass = () => {
	useLayoutEffect( () => {
		selected++;
		document.body.classList.add( CLASS );
		return () => {
			selected--;
			if ( ! selected ) {
				document.body.classList.remove( CLASS );
			}
		};
	}, [] );
	return null;
};

const withSelectedClass = createHigherOrderComponent(
	( BlockEdit ) => ( props ) => {
		if ( ! OWN.has( props.name ) || ! props.isSelected ) {
			return <BlockEdit { ...props } />;
		}
		return (
			<>
				<BlockEdit { ...props } />
				<SelectedClass />
			</>
		);
	},
	'withBpscSelectedClass'
);

addFilter( 'editor.BlockEdit', 'bpsc/inspector-marker', withSelectedClass );
