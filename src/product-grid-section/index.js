import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps } from '@wordpress/block-editor';
import { Notice } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { blockIcon } from './utils/icons';

// window.bpscWc is set in section-collection.php (enqueueAssets) before this bundle runs.
const wooActive = !! window.bpscWc?.active;

/**
 * Shown instead of the editor when WooCommerce is not active. The block stays
 * registered (same attributes, dynamic block with no saved markup), so a page
 * that already uses it keeps its settings untouched and works again as soon as
 * WooCommerce is re-activated. Nothing is printed on the front end meanwhile.
 */
const NeedsWooCommerce = () => (
	<div { ...useBlockProps() }>
		<Notice status="warning" isDismissible={ false }>
			{ __( 'Product Grid needs WooCommerce. Activate WooCommerce to show your products.', 'section-collection' ) }
		</Notice>
	</div>
);

registerBlockType(
	{
		...metadata,
		// Hidden from the inserter while WooCommerce is inactive; existing blocks stay editable-as-notice.
		supports: { ...metadata.supports, inserter: wooActive },
	},
	{
		icon: blockIcon,
		edit: wooActive ? Edit : NeedsWooCommerce,
	}
);
