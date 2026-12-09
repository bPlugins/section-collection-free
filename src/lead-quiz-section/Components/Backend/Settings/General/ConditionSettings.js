import { __ } from '@wordpress/i18n';
import { __experimentalInputControl as InputControl } from '@wordpress/components';

const ConditionSettings = ( { value, onChange, index } ) => {
	const cond = value?.[ index ] || {};
	const update = ( key, val ) =>
		onChange( value.map( ( it, i ) => ( i === index ? { ...it, [ key ]: val } : it ) ) );

	return (
		<>
			<InputControl
				label={ __( 'Question ID', 'section-collection' ) }
				placeholder={ __( 'q1', 'section-collection' ) }
				value={ cond.questionId }
				onChange={ ( val ) => update( 'questionId', val ) }
			/>
			<InputControl
				className="mt5"
				label={ __( 'Choice Value', 'section-collection' ) }
				placeholder={ __( 'solo', 'section-collection' ) }
				value={ cond.value }
				onChange={ ( val ) => update( 'value', val ) }
			/>
		</>
	);
};

export default ConditionSettings;
