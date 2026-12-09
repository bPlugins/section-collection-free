import { __ } from '@wordpress/i18n';
import { SelectControl, TextControl, ToggleControl } from '@wordpress/components';
import { updateData } from '../../../../utils/functions';
import { socialPlatformOptions } from '../../../../utils/options';

const SocialItemSettings = ( { attributes, setAttributes, arrKey = 'social', index } ) => {
	const social = attributes[ arrKey ] || [];
	const item = social[ index ] || {};

	const update = ( field, val ) => setAttributes( { [ arrKey ]: updateData( social, val, index, field ) } );

	return (
		<div>
			<SelectControl
				label={ __( 'Platform', 'section-collection' ) }
				value={ item.platform }
				options={ socialPlatformOptions }
				onChange={ ( v ) => update( 'platform', v ) }
			/>
			<TextControl
				className="mt10"
				label={ __( 'Profile URL', 'section-collection' ) }
				placeholder="https://…"
				value={ item.url || '' }
				onChange={ ( v ) => update( 'url', v ) }
			/>
			<ToggleControl
				className="mt10"
				label={ __( 'Open in new tab', 'section-collection' ) }
				checked={ item.newTab !== false }
				onChange={ ( v ) => update( 'newTab', v ) }
			/>
		</div>
	);
};

export default SocialItemSettings;
