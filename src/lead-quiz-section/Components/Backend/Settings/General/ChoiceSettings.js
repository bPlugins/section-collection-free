import { __ } from '@wordpress/i18n';
import { __experimentalInputControl as InputControl } from '@wordpress/components';

const ChoiceSettings = ( { value, onChange, index } ) => {
	const choice = value?.[ index ] || {};
	const update = ( key, val ) =>
		onChange( value.map( ( it, i ) => ( i === index ? { ...it, [ key ]: val } : it ) ) );

	return (
		<>
			<InputControl
				label={ __( 'Label', 'section-collection' ) }
				placeholder={ __( 'Choice label', 'section-collection' ) }
				value={ choice.label }
				onChange={ ( val ) => update( 'label', val ) }
			/>
			<InputControl
				className="mt5"
				label={ __( 'Value (used in conditions)', 'section-collection' ) }
				placeholder={ __( 'choice-value', 'section-collection' ) }
				value={ choice.value }
				onChange={ ( val ) => update( 'value', val ) }
			/>
		</>
	);
};

export default ChoiceSettings;
