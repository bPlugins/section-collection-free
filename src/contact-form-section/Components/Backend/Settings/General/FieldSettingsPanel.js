import { __ } from '@wordpress/i18n';
import { TextControl, ToggleControl, RangeControl } from '@wordpress/components';
import { BButtonGroup } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { widthOptions } from '../../../../utils/options';

/**
 * The per-field group (on / required / label / placeholder / width), reused for
 * every field. `alwaysOn` hides the toggle for the email field (always collected).
 */
const FieldSettingsPanel = ( { fieldKey, fields, setAttributes, alwaysOn = false } ) => {
	const field = fields?.[ fieldKey ] || {};
	const update = ( prop, value ) => setAttributes( { fields: updateData( fields, value, fieldKey, prop ) } );
	const isConsent = 'consent' === fieldKey;
	const isMessage = 'message' === fieldKey;
	const isDropdown = 'dropdown' === fieldKey;

	return (
		<>
			{ ! alwaysOn && (
				<ToggleControl
					label={ __( 'Show this field', 'section-collection' ) }
					checked={ !! field.on }
					onChange={ ( v ) => update( 'on', v ) }
					__nextHasNoMarginBottom
				/>
			) }

			{ ( alwaysOn || field.on ) && (
				<>
					{ ! alwaysOn && (
						<ToggleControl
							className="mt10"
							label={ __( 'Required', 'section-collection' ) }
							checked={ !! field.required }
							onChange={ ( v ) => update( 'required', v ) }
							__nextHasNoMarginBottom
						/>
					) }

					{ ! isConsent && (
						<>
							<TextControl
								className="mt10"
								label={ __( 'Label', 'section-collection' ) }
								value={ field.label || '' }
								onChange={ ( v ) => update( 'label', v ) }
							/>
							<TextControl
								className="mt10"
								label={ isDropdown ? __( 'Empty option text', 'section-collection' ) : __( 'Placeholder', 'section-collection' ) }
								value={ field.placeholder || '' }
								onChange={ ( v ) => update( 'placeholder', v ) }
							/>
						</>
					) }

					{ isConsent && (
						<>
							<TextControl
								className="mt10"
								label={ __( 'Consent text', 'section-collection' ) }
								value={ field.text || '' }
								onChange={ ( v ) => update( 'text', v ) }
								help={ __( 'Use {privacy} where the privacy link should appear.', 'section-collection' ) }
							/>
							<TextControl
								className="mt10"
								label={ __( 'Privacy link label', 'section-collection' ) }
								value={ field.privacyLabel || '' }
								onChange={ ( v ) => update( 'privacyLabel', v ) }
							/>
							<TextControl
								className="mt10"
								label={ __( 'Privacy page URL', 'section-collection' ) }
								placeholder="https://…"
								value={ field.privacyUrl || '' }
								onChange={ ( v ) => update( 'privacyUrl', v ) }
							/>
						</>
					) }

					{ isMessage && (
						<RangeControl
							className="mt10"
							label={ __( 'Message rows', 'section-collection' ) }
							value={ field.rows || 5 }
							onChange={ ( v ) => update( 'rows', v ) }
							min={ 2 }
							max={ 12 }
						/>
					) }

					{ ! isConsent && ! isMessage && (
						<BButtonGroup
							className="mt10"
							label={ __( 'Width', 'section-collection' ) }
							value={ field.width || 'half' }
							options={ widthOptions }
							onChange={ ( v ) => update( 'width', v ) }
						/>
					) }
				</>
			) }
		</>
	);
};

export default FieldSettingsPanel;
