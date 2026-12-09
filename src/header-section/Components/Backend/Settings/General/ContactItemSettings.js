import { __ } from '@wordpress/i18n';
import { SelectControl, TextControl } from '@wordpress/components';
import { updateData } from '../../../../utils/functions';
import { contactTypeOptions } from '../../../../utils/options';

/**
 * One top-bar contact item (phone / email / address / hours). Rendered by an
 * ItemsPanel in `value` / `onChange` mode because the list lives inside the
 * `topBar` object attribute.
 */
const ContactItemSettings = ( { value, onChange, index } ) => {
	const list = value || [];
	const item = list[ index ] || {};
	const update = ( field, val ) => onChange( updateData( list, val, index, field ) );

	return (
		<div>
			<SelectControl className="mt10" label={ __( 'Type', 'section-collection' ) } value={ item.type } options={ contactTypeOptions } onChange={ ( v ) => update( 'type', v ) } />
			<TextControl className="mt10" label={ __( 'Text', 'section-collection' ) } value={ item.label || '' } onChange={ ( v ) => update( 'label', v ) } />
			<TextControl
				className="mt10"
				label={ __( 'Link (optional)', 'section-collection' ) }
				placeholder="tel:+1555... / mailto:..."
				help={ __( 'Phone and email links are created from the text when this is empty.', 'section-collection' ) }
				value={ item.url || '' }
				onChange={ ( v ) => update( 'url', v ) }
			/>
		</div>
	);
};

export default ContactItemSettings;
