import { __ } from '@wordpress/i18n';
import {
	SelectControl,
	TextareaControl,
	__experimentalInputControl as InputControl,
} from '@wordpress/components';
import { MediaArea } from '../../../../../../../bpl-tools/Components/MediaControl/MediaControl';
import { iconOptions } from '../../../../utils/options';

const StepSettings = ( { value, onChange, index } ) => {
	const step = value?.[ index ] || {};
	const update = ( key, val ) =>
		onChange( value.map( ( it, i ) => ( i === index ? { ...it, [ key ]: val } : it ) ) );
	const updateImage = ( key, val ) =>
		onChange(
			value.map( ( it, i ) =>
				i === index
					? { ...it, image: { ...( it.image || { url: '', alt: '' } ), [ key ]: val } }
					: it
			)
		);

	return (
		<>
			<InputControl
				label={ __( 'Step Number / Label', 'section-collection' ) }
				placeholder={ __( '01', 'section-collection' ) }
				value={ step.number }
				onChange={ ( val ) => update( 'number', val ) }
			/>
			<p style={ { fontSize: '11px', color: '#6b7280', marginTop: '4px', marginBottom: '10px' } }>
				{ __( 'Displayed inside the badge. Use a number ("01") or a custom label ("Alpha").', 'section-collection' ) }
			</p>

			<SelectControl
				label={ __( 'Icon', 'section-collection' ) }
				value={ step.icon }
				options={ iconOptions }
				onChange={ ( val ) => update( 'icon', val ) }
			/>

			<InputControl
				className="mt10"
				label={ __( 'Step Title', 'section-collection' ) }
				placeholder={ __( 'Step title', 'section-collection' ) }
				value={ step.title }
				onChange={ ( val ) => update( 'title', val ) }
			/>

			<TextareaControl
				className="mt5"
				label={ __( 'Step Description', 'section-collection' ) }
				placeholder={ __( '1–2 sentences describing this step.', 'section-collection' ) }
				value={ step.description }
				onChange={ ( val ) => update( 'description', val ) }
				rows={ 3 }
			/>

			<p style={ { fontSize: '11px', color: '#6b7280', marginTop: '10px', marginBottom: '6px' } }>
				{ __( 'Step Image / Screenshot (optional)', 'section-collection' ) }
			</p>
			<MediaArea
				label={ __( 'Step Image', 'section-collection' ) }
				value={ step.image?.url }
				onChange={ ( val ) => updateImage( 'url', val?.url || '' ) }
			/>
			{ step.image?.url && (
				<InputControl
					className="mt5"
					label={ __( 'Image Alt Text', 'section-collection' ) }
					placeholder={ __( 'Describe this image', 'section-collection' ) }
					value={ step.image?.alt }
					onChange={ ( val ) => updateImage( 'alt', val ) }
				/>
			) }

			<InputControl
				className="mt10"
				label={ __( 'Link URL (optional)', 'section-collection' ) }
				placeholder={ __( 'https://…', 'section-collection' ) }
				value={ step.linkUrl }
				onChange={ ( val ) => update( 'linkUrl', val ) }
			/>
			{ step.linkUrl && (
				<InputControl
					className="mt5"
					label={ __( 'Link Label', 'section-collection' ) }
					placeholder={ __( 'Learn more', 'section-collection' ) }
					value={ step.linkLabel }
					onChange={ ( val ) => update( 'linkLabel', val ) }
				/>
			) }
		</>
	);
};

export default StepSettings;
