import { __, sprintf } from '@wordpress/i18n';
import { createContext, useContext } from '@wordpress/element';
import { SelectControl, TextControl, TextareaControl, ToggleControl } from '@wordpress/components';
import { BButtonGroup, InlineDetailMediaUpload, ItemsPanel } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { cellTypeOptions, rowTypeOptions } from '../../../../utils/options';

export const EMPTY_COLUMN = { id: '', name: '', logo: { id: 0, url: '' }, badge: '', highlight: false, btnText: '', btnUrl: '', btnNewTab: false };
export const EMPTY_ROW = { type: 'row', label: '', desc: '', cells: {} };

/**
 * ItemsPanel only hands `value / onChange / index` to the item settings, so the
 * row editor reads the current columns and toggles from this context.
 */
export const CtContext = createContext( { columns: [], elements: {} } );

/** Settings of one column (stable component: an inline arrow would remount the fields on every keystroke). */
const ColumnSettings = ( { value, onChange, index } ) => {
	const { elements } = useContext( CtContext );
	const item = value?.[ index ];
	if ( ! item ) {
		return null;
	}
	const update = ( field, v ) => onChange( updateData( value, v, index, field ) );

	return (
		<div className="bpsc-ct-item-settings">
			<TextControl label={ __( 'Name', 'section-collection' ) } value={ item.name || '' } onChange={ ( v ) => update( 'name', v ) } />
			{ elements?.isLogo && (
				<InlineDetailMediaUpload
					label={ __( 'Logo', 'section-collection' ) }
					placeholder={ __( 'Logo URL…', 'section-collection' ) }
					value={ { id: item.logo?.id || null, url: item.logo?.url || '' } }
					onChange={ ( media ) => update( 'logo', { id: media?.id || 0, url: media?.url || '' } ) }
				/>
			) }
			<ToggleControl
				label={ __( 'Highlight this column', 'section-collection' ) }
				help={ __( 'Usually your own product. Its button is the filled one.', 'section-collection' ) }
				checked={ !! item.highlight }
				onChange={ ( v ) => update( 'highlight', v ) }
				__nextHasNoMarginBottom
			/>
			{ elements?.isBadge && <TextControl label={ __( 'Badge', 'section-collection' ) } help={ __( 'For example "Best value". Leave empty for no badge.', 'section-collection' ) } value={ item.badge || '' } onChange={ ( v ) => update( 'badge', v ) } /> }
			{ elements?.isButtons && (
				<>
					<TextControl label={ __( 'Button text', 'section-collection' ) } help={ __( 'Leave empty for no button.', 'section-collection' ) } value={ item.btnText || '' } onChange={ ( v ) => update( 'btnText', v ) } />
					{ item.btnText && (
						<>
							<TextControl label={ __( 'Button link', 'section-collection' ) } type="url" placeholder="https://" value={ item.btnUrl || '' } onChange={ ( v ) => update( 'btnUrl', v ) } />
							<ToggleControl label={ __( 'Open in a new tab', 'section-collection' ) } checked={ !! item.btnNewTab } onChange={ ( v ) => update( 'btnNewTab', v ) } __nextHasNoMarginBottom />
						</>
					) }
				</>
			) }
		</div>
	);
};

/** Settings of one row: label, description and one value per column. */
const RowSettings = ( { value, onChange, index } ) => {
	const { columns, elements } = useContext( CtContext );
	const item = value?.[ index ];
	if ( ! item ) {
		return null;
	}
	const update = ( field, v ) => onChange( updateData( value, v, index, field ) );
	const updateCell = ( colId, field, v ) => update( 'cells', updateData( item.cells || {}, { type: 'empty', text: '', ...( item.cells?.[ colId ] || {} ), [ field ]: v }, colId ) );
	const isGroup = 'group' === item.type;

	return (
		<div className="bpsc-ct-item-settings">
			<BButtonGroup label={ __( 'Type', 'section-collection' ) } value={ isGroup ? 'group' : 'row' } options={ rowTypeOptions } onChange={ ( v ) => update( 'type', v ) } />
			<TextControl label={ isGroup ? __( 'Group heading', 'section-collection' ) : __( 'Feature', 'section-collection' ) } value={ item.label || '' } onChange={ ( v ) => update( 'label', v ) } />
			{ ! isGroup && elements?.isRowDesc && <TextareaControl label={ __( 'Short explanation', 'section-collection' ) } value={ item.desc || '' } onChange={ ( v ) => update( 'desc', v ) } rows={ 2 } /> }
			{ ! isGroup &&
				columns.map( ( col, i ) => {
					const cell = item.cells?.[ col.id ] || {};
					const type = cell.type || 'empty';
					return (
						<div key={ col.id } className="bpsc-ct-cell-settings">
							<SelectControl
								// translators: %d: column number.
								label={ col.name || sprintf( __( 'Column %d', 'section-collection' ), i + 1 ) }
								value={ type }
								options={ cellTypeOptions }
								onChange={ ( v ) => updateCell( col.id, 'type', v ) }
							/>
							{ 'empty' !== type && (
								<TextControl
									label={ 'text' === type ? __( 'Text', 'section-collection' ) : __( 'Extra text (optional)', 'section-collection' ) }
									value={ cell.text || '' }
									onChange={ ( v ) => updateCell( col.id, 'text', v ) }
								/>
							) }
						</div>
					);
				} ) }
		</div>
	);
};

export const ColumnItems = ( { items, onChange } ) => (
	<div className="bpsc-ct-items">
		<ItemsPanel value={ items || [] } onChange={ onChange } ItemSettings={ ColumnSettings } newItem={ EMPTY_COLUMN } itemLabel={ __( 'Column', 'section-collection' ) } design="sortable" minItem={ 1 } />
	</div>
);

export const RowItems = ( { items, onChange } ) => (
	<div className="bpsc-ct-items">
		<ItemsPanel value={ items || [] } onChange={ onChange } ItemSettings={ RowSettings } newItem={ EMPTY_ROW } itemLabel={ __( 'Row', 'section-collection' ) } design="sortable" minItem={ 0 } />
	</div>
);
