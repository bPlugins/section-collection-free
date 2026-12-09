import { __ } from '@wordpress/i18n';
import { TextControl } from '@wordpress/components';
import { updateData } from '../../../../utils/functions';

const HourItemSettings = ( { attributes, setAttributes, arrKey = 'hours', index } ) => {
	const items = attributes[ arrKey ] || [];
	const item = items[ index ] || {};
	const update = ( field, val ) => setAttributes( { [ arrKey ]: updateData( items, val, index, field ) } );

	return (
		<div>
			<TextControl
				className="mt10"
				label={ __( 'Days', 'section-collection' ) }
				value={ item.day || '' }
				onChange={ ( v ) => update( 'day', v ) }
			/>
			<TextControl
				className="mt10"
				label={ __( 'Hours', 'section-collection' ) }
				value={ item.time || '' }
				onChange={ ( v ) => update( 'time', v ) }
			/>
		</div>
	);
};

export default HourItemSettings;
