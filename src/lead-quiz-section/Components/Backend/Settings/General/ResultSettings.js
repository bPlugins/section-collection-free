import { __ } from '@wordpress/i18n';
import {
	SelectControl,
	TextareaControl,
	ToggleControl,
	__experimentalInputControl as InputControl,
} from '@wordpress/components';
import { ItemsPanel } from '../../../../../../../bpl-tools/Components';
import { resultIconOptions } from '../../../../utils/options';
import ConditionSettings from './ConditionSettings';

const ResultSettings = ( { value, onChange, index } ) => {
	const result = value?.[ index ] || {};
	const update = ( key, val ) =>
		onChange( value.map( ( it, i ) => ( i === index ? { ...it, [ key ]: val } : it ) ) );
	const setConditions = ( conditions ) =>
		onChange( value.map( ( it, i ) => ( i === index ? { ...it, conditions } : it ) ) );

	return (
		<>
			<InputControl
				label={ __( 'Result Label (internal name)', 'section-collection' ) }
				placeholder={ __( 'Starter', 'section-collection' ) }
				value={ result.label }
				onChange={ ( val ) => update( 'label', val ) }
			/>
			<InputControl
				className="mt10"
				label={ __( 'Result Heading', 'section-collection' ) }
				placeholder={ __( "You're a great fit forâ€¦", 'section-collection' ) }
				value={ result.heading }
				onChange={ ( val ) => update( 'heading', val ) }
			/>
			<TextareaControl
				className="mt5"
				label={ __( 'Result Description', 'section-collection' ) }
				placeholder={ __( 'Why this result fits the user.', 'section-collection' ) }
				value={ result.description }
				onChange={ ( val ) => update( 'description', val ) }
				rows={ 2 }
			/>
			<SelectControl
				className="mt10"
				label={ __( 'Icon', 'section-collection' ) }
				value={ result.icon }
				options={ resultIconOptions }
				onChange={ ( val ) => update( 'icon', val ) }
			/>
			<InputControl
				className="mt10"
				label={ __( 'CTA Button Label', 'section-collection' ) }
				placeholder={ __( 'Get Started', 'section-collection' ) }
				value={ result.ctaLabel }
				onChange={ ( val ) => update( 'ctaLabel', val ) }
			/>
			<InputControl
				className="mt5"
				label={ __( 'CTA URL', 'section-collection' ) }
				placeholder={ __( 'https://â€¦', 'section-collection' ) }
				value={ result.ctaUrl }
				onChange={ ( val ) => update( 'ctaUrl', val ) }
			/>
			<ToggleControl
				className="mt5"
				label={ __( 'Open CTA in new tab', 'section-collection' ) }
				checked={ result.ctaNewTab }
				onChange={ ( val ) => update( 'ctaNewTab', val ) }
			/>

			<p style={ { fontSize: '12px', fontWeight: 600, marginTop: '12px', marginBottom: '4px' } }>
				{ __( 'Match Conditions', 'section-collection' ) }
			</p>
			<p style={ { fontSize: '11px', color: '#6b7280', marginBottom: '8px' } }>
				{ __( 'Leave empty to use this result as the default fallback. Conditions use AND logic.', 'section-collection' ) }
			</p>
			<ItemsPanel
				design="all"
				value={ result.conditions || [] }
				onChange={ setConditions }
				newItem={ { questionId: '', value: '' } }
				itemLabel={ __( 'Condition', 'section-collection' ) }
				ItemSettings={ ConditionSettings }
			/>
		</>
	);
};

export default ResultSettings;
