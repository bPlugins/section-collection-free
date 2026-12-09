import { __ } from '@wordpress/i18n';
import { SelectControl, TextControl } from '@wordpress/components';
import { updateData } from '../../../../utils/functions';
import { socialNetworkOptions } from '../../../../utils/options';

const SocialItemSettings = ( { attributes, setAttributes, arrKey = 'social', index } ) => {
	const items = attributes[ arrKey ] || [];
	const item = items[ index ] || {};
	const update = ( field, val ) => setAttributes( { [ arrKey ]: updateData( items, val, index, field ) } );

	return (
		<div>
			<SelectControl
				className="mt10"
				label={ __( 'Network', 'section-collection' ) }
				value={ item.network || 'facebook' }
				options={ socialNetworkOptions }
				onChange={ ( v ) => update( 'network', v ) }
			/>
			<TextControl
				className="mt10"
				label={ __( 'Profile URL', 'section-collection' ) }
				placeholder="https://…"
				value={ item.url || '' }
				onChange={ ( v ) => update( 'url', v ) }
				help={ __( 'Networks without a URL are hidden on the published page.', 'section-collection' ) }
			/>
		</div>
	);
};

export default SocialItemSettings;
