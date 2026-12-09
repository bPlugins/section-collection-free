import { __ } from '@wordpress/i18n';
import { TextControl } from '@wordpress/components';
import { updateData } from '../../../../utils/functions';

const BenefitItemSettings = ( { attributes, setAttributes, arrKey = 'benefits', index } ) => {
	const items = attributes[ arrKey ] || [];
	const item = items[ index ] || {};

	return (
		<TextControl
			className="mt10"
			label={ __( 'Benefit text', 'section-collection' ) }
			value={ item.text || '' }
			onChange={ ( v ) => setAttributes( { [ arrKey ]: updateData( items, v, index, 'text' ) } ) }
		/>
	);
};

export default BenefitItemSettings;
