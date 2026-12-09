import { __ } from '@wordpress/i18n';
import { TextControl } from '@wordpress/components';
import { InlineDetailMediaUpload } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';

const AvatarItemSettings = ( { attributes, setAttributes, arrKey = 'avatars', index } ) => {
	const items = attributes[ arrKey ] || [];
	const item = items[ index ] || {};

	const update = ( field, val ) => setAttributes( { [ arrKey ]: updateData( items, val, index, field ) } );

	return (
		<div>
			<TextControl
				className="mt10"
				label={ __( 'Name (initial shown when no image)', 'section-collection' ) }
				value={ item.name || '' }
				onChange={ ( v ) => update( 'name', v ) }
			/>
			<InlineDetailMediaUpload
				className="mt10"
				label={ __( 'Avatar image (optional)', 'section-collection' ) }
				value={ item.image || {} }
				onChange={ ( v ) => update( 'image', v || {} ) }
			/>
		</div>
	);
};

export default AvatarItemSettings;
