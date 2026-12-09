import { __ } from '@wordpress/i18n';
import { TextControl } from '@wordpress/components';
import { updateData } from '../../../../utils/functions';

const OptionItemSettings = ( { attributes, setAttributes, arrKey = 'dropdownOptions', index } ) => {
	const items = attributes[ arrKey ] || [];
	const item = items[ index ] || {};

	return (
		<TextControl
			className="mt10"
			label={ __( 'Choice text', 'section-collection' ) }
			value={ item.label || '' }
			onChange={ ( v ) => setAttributes( { [ arrKey ]: updateData( items, v, index, 'label' ) } ) }
			help={ __( 'This text is what is saved with the message.', 'section-collection' ) }
		/>
	);
};

export default OptionItemSettings;
