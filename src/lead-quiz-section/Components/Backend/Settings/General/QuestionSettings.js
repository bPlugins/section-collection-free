import { __ } from '@wordpress/i18n';
import { SelectControl, TextareaControl } from '@wordpress/components';
import { ItemsPanel } from '../../../../../../../bpl-tools/Components';
import { inputTypeOptions } from '../../../../utils/options';
import { genId } from '../../../../utils/functions';
import ChoiceSettings from './ChoiceSettings';

const QuestionSettings = ( { value, onChange, index } ) => {
	const question = value?.[ index ] || {};
	const update = ( key, val ) =>
		onChange( value.map( ( it, i ) => ( i === index ? { ...it, [ key ]: val } : it ) ) );
	const setChoices = ( choices ) =>
		onChange( value.map( ( it, i ) => ( i === index ? { ...it, choices } : it ) ) );

	return (
		<>
			<TextareaControl
				label={ __( 'Question Text', 'section-collection' ) }
				placeholder={ __( 'What describes you best?', 'section-collection' ) }
				value={ question.question }
				onChange={ ( val ) => update( 'question', val ) }
				rows={ 2 }
			/>
			<SelectControl
				className="mt10"
				label={ __( 'Input Type', 'section-collection' ) }
				value={ question.inputType }
				options={ inputTypeOptions }
				onChange={ ( val ) => update( 'inputType', val ) }
			/>

			<p style={ { fontSize: '12px', fontWeight: 600, marginTop: '12px', marginBottom: '6px' } }>
				{ __( 'Answer Choices', 'section-collection' ) }
			</p>
			<ItemsPanel
				design="all"
				value={ question.choices || [] }
				onChange={ setChoices }
				newItem={ {
					id: genId( 'c' ),
					label: __( 'New Choice', 'section-collection' ),
					value: genId( 'val' ),
				} }
				itemLabel={ __( 'Choice', 'section-collection' ) }
				ItemSettings={ ChoiceSettings }
				title="label"
			/>
		</>
	);
};

export default QuestionSettings;
