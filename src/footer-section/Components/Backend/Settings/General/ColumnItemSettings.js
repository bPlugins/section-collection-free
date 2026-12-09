import { __ } from '@wordpress/i18n';
import { PanelBody, TextControl } from '@wordpress/components';
import { ItemsPanel } from '../../../../../../../bpl-tools/Components';
import { updateData, genId } from '../../../../utils/functions';
import LinkItemSettings from './LinkItemSettings';

const NEW_LINK = { id: '', label: '', url: '#', newTab: false };

/**
 * Outer repeater item — one footer column (heading + a nested, sortable list
 * of links). This is the one genuinely new piece of plumbing in this block:
 * `ItemsPanel` + `Sortable` composed ONE LEVEL DEEPER than anywhere else in
 * this codebase. The outer `ItemsPanel` (arrKey="columns", in General.js)
 * runs in `attributes`/`setAttributes` mode; the INNER `ItemsPanel` below runs
 * in `value`/`onChange` mode instead, scoped to just this column's `links`
 * array — both modes already exist in bpl-tools' ItemsPanel, just never used
 * together before.
 */
const ColumnItemSettings = ( { attributes, setAttributes, arrKey = 'columns', index } ) => {
	const columns = attributes[ arrKey ] || [];
	const column = columns[ index ] || {};
	const links = column.links || [];

	const updateColumn = ( field, value ) =>
		setAttributes( { [ arrKey ]: updateData( columns, value, index, field ) } );

	const updateLinks = ( newLinks ) => updateColumn( 'links', newLinks );

	return (
		<div>
			<TextControl
				className="mt10"
				label={ __( 'Column Heading', 'section-collection' ) }
				placeholder={ __( 'e.g. Product', 'section-collection' ) }
				value={ column.heading || '' }
				onChange={ ( v ) => updateColumn( 'heading', v ) }
			/>

			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Links', 'section-collection' ) }
				initialOpen={ true }
			>
				<ItemsPanel
					value={ links }
					onChange={ updateLinks }
					newItem={ { ...NEW_LINK, id: genId( 'link' ), label: __( 'New link', 'section-collection' ) } }
					ItemSettings={ LinkItemSettings }
					itemLabel={ __( 'Link', 'section-collection' ) }
					design="sortable"
				/>
			</PanelBody>
		</div>
	);
};

export default ColumnItemSettings;
