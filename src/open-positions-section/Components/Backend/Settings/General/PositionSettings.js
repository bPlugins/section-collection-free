import { __ } from '@wordpress/i18n';
import {
	SelectControl,
	ToggleControl,
	TextareaControl,
	__experimentalInputControl as InputControl,
} from '@wordpress/components';
import { employmentTypeOptions } from '../../../../utils/options';

const PositionSettings = ( { value, onChange, index } ) => {
	const pos = value?.[ index ] || {};
	const update = ( key, val ) =>
		onChange( value.map( ( it, i ) => ( i === index ? { ...it, [ key ]: val } : it ) ) );

	return (
		<>
			<InputControl
				label={ __( 'Job Title', 'section-collection' ) }
				placeholder={ __( 'Senior Frontend Engineer', 'section-collection' ) }
				value={ pos.title }
				onChange={ ( val ) => update( 'title', val ) }
			/>
			<InputControl
				className="mt10"
				label={ __( 'Department', 'section-collection' ) }
				placeholder={ __( 'Engineering', 'section-collection' ) }
				value={ pos.department }
				onChange={ ( val ) => update( 'department', val ) }
			/>
			<p style={ { fontSize: '11px', color: '#6b7280', marginTop: '4px', marginBottom: '8px' } }>
				{ __( 'Used for department filter pills. Positions with the same department name are grouped.', 'section-collection' ) }
			</p>
			<InputControl
				label={ __( 'Location', 'section-collection' ) }
				placeholder={ __( 'Remote', 'section-collection' ) }
				value={ pos.location }
				onChange={ ( val ) => update( 'location', val ) }
			/>
			<SelectControl
				className="mt10"
				label={ __( 'Employment Type', 'section-collection' ) }
				value={ pos.type }
				options={ employmentTypeOptions }
				onChange={ ( val ) => update( 'type', val ) }
			/>
			<TextareaControl
				className="mt10"
				label={ __( 'Short Description (optional)', 'section-collection' ) }
				placeholder={ __( '1–2 sentences describing the role.', 'section-collection' ) }
				value={ pos.description }
				onChange={ ( val ) => update( 'description', val ) }
				rows={ 2 }
			/>
			<InputControl
				className="mt10"
				label={ __( 'Apply URL', 'section-collection' ) }
				placeholder={ __( 'https://…', 'section-collection' ) }
				value={ pos.applyUrl }
				onChange={ ( val ) => update( 'applyUrl', val ) }
			/>
			<ToggleControl
				className="mt5"
				label={ __( 'Open apply link in new tab', 'section-collection' ) }
				checked={ pos.applyNewTab }
				onChange={ ( val ) => update( 'applyNewTab', val ) }
			/>
			<ToggleControl
				className="mt5"
				label={ __( 'Featured / Highlighted', 'section-collection' ) }
				checked={ pos.isHighlighted }
				onChange={ ( val ) => update( 'isHighlighted', val ) }
			/>
			<p style={ { fontSize: '11px', color: '#6b7280', marginTop: '4px', marginBottom: '8px' } }>
				{ __( 'Highlighted positions get an accent-coloured border and a "Featured" badge.', 'section-collection' ) }
			</p>
		</>
	);
};

export default PositionSettings;
