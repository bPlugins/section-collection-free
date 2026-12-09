import { __ } from '@wordpress/i18n';
import {
	SelectControl,
	TextareaControl,
	__experimentalInputControl as InputControl,
} from '@wordpress/components';
import { iconOptions } from '../../../../utils/options';

const BenefitSettings = ( { value, onChange, index } ) => {
	const benefit = value?.[ index ] || {};
	const update = ( key, val ) =>
		onChange( value.map( ( it, i ) => ( i === index ? { ...it, [ key ]: val } : it ) ) );

	return (
		<>
			<SelectControl
				label={ __( 'Icon', 'section-collection' ) }
				value={ benefit.icon }
				options={ iconOptions }
				onChange={ ( val ) => update( 'icon', val ) }
			/>
			<InputControl
				className="mt10"
				label={ __( 'Label', 'section-collection' ) }
				placeholder={ __( 'Remote-First', 'section-collection' ) }
				value={ benefit.label }
				onChange={ ( val ) => update( 'label', val ) }
			/>
			<TextareaControl
				className="mt5"
				label={ __( 'Description', 'section-collection' ) }
				placeholder={ __( 'One short sentence describing this benefit.', 'section-collection' ) }
				value={ benefit.description }
				onChange={ ( val ) => update( 'description', val ) }
				rows={ 2 }
			/>
		</>
	);
};

export default BenefitSettings;
