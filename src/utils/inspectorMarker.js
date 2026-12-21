/**
 * Puts an empty, hidden `.bpsc-inspector-marker` in the block inspector while
 * one of this plugin's blocks is selected.
 *
 * The shared bpl-tools stylesheet has generic helper classes (.mt10, .gap10,
 * .active, .panel-custom-…). The build (ScopeLibraryCSS in webpack.config.js)
 * limits them to `body:has(.bpsc-inspector-marker)`, so they never change the
 * inspector, popovers or dialogs of other plugins' blocks.
 *
 * BPSC_BLOCK_NAMES is filled in at build time from src/<block>/block.json.
 */
import { addFilter } from '@wordpress/hooks';
import { createHigherOrderComponent } from '@wordpress/compose';
import { InspectorControls } from '@wordpress/block-editor';

/* global BPSC_BLOCK_NAMES */
const OWN = new Set( BPSC_BLOCK_NAMES );

const withInspectorMarker = createHigherOrderComponent(
	( BlockEdit ) => ( props ) => {
		if ( ! OWN.has( props.name ) || ! props.isSelected ) {
			return <BlockEdit { ...props } />;
		}
		return (
			<>
				<BlockEdit { ...props } />
				<InspectorControls>
					<span className="bpsc-inspector-marker" hidden />
				</InspectorControls>
			</>
		);
	},
	'withBpscInspectorMarker'
);

addFilter( 'editor.BlockEdit', 'bpsc/inspector-marker', withInspectorMarker );
