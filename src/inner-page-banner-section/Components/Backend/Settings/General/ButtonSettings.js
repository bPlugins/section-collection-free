import { __ } from '@wordpress/i18n';
import { TextControl, ToggleControl } from '@wordpress/components';
import { Label } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';

const ButtonSettings = ( { attributes, setAttributes, toggle } ) => {
	const { content } = attributes;
	const update = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );

	const group = ( n, flag, textKey, urlKey ) => {
		const link = content?.[ urlKey ] || {};
		return (
			<>
				<Label className="mt20">{ n }</Label>
				{ toggle( __( 'Show button', 'section-collection' ), flag ) }
				<TextControl
					className="mt10"
					label={ __( 'Button text', 'section-collection' ) }
					value={ content?.[ textKey ] || '' }
					onChange={ ( v ) => update( textKey, v ) }
				/>
				<TextControl
					className="mt10"
					label={ __( 'Button link', 'section-collection' ) }
					type="url"
					value={ link.url || '' }
					onChange={ ( v ) => update( urlKey, { ...link, url: v } ) }
					placeholder="https://"
					help={ link.url ? '' : __( 'No link yet: the button points to "#" until you add one.', 'section-collection' ) }
				/>
				<ToggleControl
					className="mt10"
					label={ __( 'Open in a new tab', 'section-collection' ) }
					checked={ !! link.opensInNewTab }
					onChange={ ( v ) => update( urlKey, { ...link, opensInNewTab: v } ) }
					__nextHasNoMarginBottom
				/>
			</>
		);
	};

	return (
		<>
			{ group( __( 'Button one', 'section-collection' ), 'isBtnOne', 'btnOneText', 'btnOneUrl' ) }
			{ group( __( 'Button two', 'section-collection' ), 'isBtnTwo', 'btnTwoText', 'btnTwoUrl' ) }
		</>
	);
};

export default ButtonSettings;
