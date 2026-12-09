import { __ } from '@wordpress/i18n';
import { TextControl } from '@wordpress/components';
import { updateData } from '../../../../utils/functions';

const SupporterItemSettings = ( { attributes, setAttributes, arrKey = 'supporters', index } ) => {
	const items = attributes[ arrKey ] || [];
	const item = items[ index ] || {};

	const update = ( field, val ) => setAttributes( { [ arrKey ]: updateData( items, val, index, field ) } );

	return (
		<div>
			<TextControl
				className="mt10"
				label={ __( 'Name', 'section-collection' ) }
				value={ item.name || '' }
				onChange={ ( v ) => update( 'name', v ) }
			/>
			<TextControl
				className="mt10"
				type="number"
				min={ 0 }
				label={ __( 'Amount (0 hides it)', 'section-collection' ) }
				value={ item.amount ?? '' }
				onChange={ ( v ) => update( 'amount', '' === v ? 0 : Math.max( 0, Number( v ) || 0 ) ) }
			/>
			<TextControl
				className="mt10"
				label={ __( 'When (e.g. 2 hours ago)', 'section-collection' ) }
				value={ item.time || '' }
				onChange={ ( v ) => update( 'time', v ) }
			/>
		</div>
	);
};

export default SupporterItemSettings;
