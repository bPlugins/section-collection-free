import { __ } from '@wordpress/i18n';
import { TextControl, ToggleControl } from '@wordpress/components';
import { updateData } from '../../../../utils/functions';

const LegalItemSettings = ( { attributes, setAttributes, arrKey = 'legalLinks', index } ) => {
	const legalLinks = attributes[ arrKey ] || [];
	const item = legalLinks[ index ] || {};

	const update = ( field, val ) => setAttributes( { [ arrKey ]: updateData( legalLinks, val, index, field ) } );

	return (
		<div>
			<TextControl
				className="mt10"
				label={ __( 'Label', 'section-collection' ) }
				placeholder={ __( 'e.g. Privacy Policy', 'section-collection' ) }
				value={ item.label || '' }
				onChange={ ( v ) => update( 'label', v ) }
			/>
			<TextControl
				className="mt10"
				label={ __( 'URL', 'section-collection' ) }
				placeholder="https://…"
				value={ item.url || '' }
				onChange={ ( v ) => update( 'url', v ) }
			/>
			<ToggleControl
				className="mt10"
				label={ __( 'Open in new tab', 'section-collection' ) }
				checked={ !! item.newTab }
				onChange={ ( v ) => update( 'newTab', v ) }
			/>
		</div>
	);
};

export default LegalItemSettings;
