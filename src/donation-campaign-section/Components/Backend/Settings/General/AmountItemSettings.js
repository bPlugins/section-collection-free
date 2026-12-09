import { __ } from '@wordpress/i18n';
import { TextControl, ToggleControl } from '@wordpress/components';
import { updateData } from '../../../../utils/functions';

const AmountItemSettings = ( { attributes, setAttributes, arrKey = 'amounts', index } ) => {
	const items = attributes[ arrKey ] || [];
	const item = items[ index ] || {};

	const update = ( field, val ) => setAttributes( { [ arrKey ]: updateData( items, val, index, field ) } );

	return (
		<div>
			<TextControl
				className="mt10"
				type="number"
				min={ 1 }
				label={ __( 'Amount', 'section-collection' ) }
				value={ item.value ?? '' }
				onChange={ ( v ) => update( 'value', '' === v ? 0 : Math.max( 0, Number( v ) || 0 ) ) }
			/>
			<ToggleControl
				className="mt10"
				label={ __( 'Mark as most popular (pre-selected)', 'section-collection' ) }
				checked={ !! item.popular }
				onChange={ ( v ) => update( 'popular', v ) }
			/>
		</div>
	);
};

export default AmountItemSettings;
