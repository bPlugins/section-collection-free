import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl, ToggleControl } from '@wordpress/components';
import { BButtonGroup, BoxControl, ColorControl, Device, Label, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { bgTypeOptions, borderStyleOptions, shadowOptions } from '../../../../utils/options';

const Style = ( { attributes, setAttributes, device } ) => {
	const { background, sectionPadding, sectionMargin, accent, eyebrowStyle, headingStyle, descStyle, card, categoryStyle, titleStyle, excerptStyle, metaStyle, readMoreStyle, buttonStyle } = attributes;

	// One-line helpers.
	const set = ( key, current ) => ( field ) => ( v ) => setAttributes( { [ key ]: updateData( current, v, field ) } );
	const color = ( label, current, key, field ) => (
		<ColorControl className="mt10" label={ label } value={ current?.[ field ] } onChange={ set( key, current )( field ) } />
	);
	const typo = ( label, current, key ) => (
		<Typography label={ label } value={ current?.typo } onChange={ set( key, current )( 'typo' ) } isFamily={ false } />
	);
	const range = ( label, current, key, field, max = 60, min = 0 ) => (
		<RangeControl className="mt10" label={ label } value={ current?.[ field ] } onChange={ set( key, current )( field ) } min={ min } max={ max } />
	);
	// Responsive box: `field` is the key holding {desktop,tablet,mobile} (omit it when `current` itself is that object).
	const spacing = ( label, current, key, field ) => (
		<>
			<PanelRow className="mt10 mb5">
				<Label className="mt0">{ label }</Label>
				<Device />
			</PanelRow>
			<BoxControl
				values={ field ? current?.[ field ]?.[ device ] : current?.[ device ] }
				onChange={ ( v ) => setAttributes( { [ key ]: field ? updateData( current, updateData( current?.[ field ], v, device ), field ) : updateData( current, v, device ) } ) }
			/>
		</>
	);

	const bgType = background?.type || 'color';
	const setBg = set( 'background', background );
	const setCard = set( 'card', card );
	const setBorder = ( field ) => ( v ) => setCard( 'border' )( updateData( card?.border, v, field ) );

	return (
		<>
			<PanelBody className="bPlPanelBody" title={ __( 'Section', 'section-collection' ) } initialOpen={ true }>
				<BButtonGroup
					label={ __( 'Background type', 'section-collection' ) }
					value={ bgType }
					options={ bgTypeOptions }
					onChange={ setBg( 'type' ) }
				/>
				{ 'color' === bgType && color( __( 'Background color', 'section-collection' ), background, 'background', 'color' ) }
				{ 'gradient' === bgType && (
					<>
						{ color( __( 'Gradient start', 'section-collection' ), background, 'background', 'from' ) }
						{ color( __( 'Gradient end', 'section-collection' ), background, 'background', 'to' ) }
						{ range( __( 'Angle (deg)', 'section-collection' ), background, 'background', 'angle', 360 ) }
					</>
				) }
				{ spacing( __( 'Section padding', 'section-collection' ), sectionPadding, 'sectionPadding' ) }
				{ spacing( __( 'Section margin', 'section-collection' ), sectionMargin, 'sectionMargin' ) }
				<ColorControl className="mt10" label={ __( 'Accent color', 'section-collection' ) } value={ accent } onChange={ ( v ) => setAttributes( { accent: v } ) } />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Eyebrow', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), eyebrowStyle, 'eyebrowStyle', 'color' ) }
				{ typo( __( 'Typography', 'section-collection' ), eyebrowStyle, 'eyebrowStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Heading', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), headingStyle, 'headingStyle', 'color' ) }
				{ typo( __( 'Typography', 'section-collection' ), headingStyle, 'headingStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Description', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), descStyle, 'descStyle', 'color' ) }
				{ typo( __( 'Typography', 'section-collection' ), descStyle, 'descStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Card', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), card, 'card', 'bg' ) }
				<RangeControl
					className="mt10"
					label={ __( 'Border width (px)', 'section-collection' ) }
					value={ card?.border?.width ?? 0 }
					onChange={ setBorder( 'width' ) }
					min={ 0 }
					max={ 12 }
				/>
				<SelectControl
					className="mt10"
					label={ __( 'Border style', 'section-collection' ) }
					value={ card?.border?.style || 'solid' }
					options={ borderStyleOptions }
					onChange={ setBorder( 'style' ) }
				/>
				<ColorControl
					className="mt10"
					label={ __( 'Border color', 'section-collection' ) }
					value={ card?.border?.color }
					onChange={ setBorder( 'color' ) }
				/>
				{ range( __( 'Corner radius (px)', 'section-collection' ), card, 'card', 'radius' ) }
				{ range( __( 'Image corner radius (px)', 'section-collection' ), card, 'card', 'imageRadius' ) }
				{ spacing( __( 'Content padding', 'section-collection' ), card, 'card', 'padding' ) }
				<SelectControl
					className="mt10"
					label={ __( 'Shadow', 'section-collection' ) }
					value={ card?.shadow || 'none' }
					options={ shadowOptions }
					onChange={ setCard( 'shadow' ) }
				/>
				<SelectControl
					className="mt10"
					label={ __( 'Hover shadow', 'section-collection' ) }
					value={ card?.hoverShadow || 'none' }
					options={ shadowOptions }
					onChange={ setCard( 'hoverShadow' ) }
				/>
				<ToggleControl
					className="mt10"
					label={ __( 'Lift card on hover', 'section-collection' ) }
					checked={ !! card?.hoverLift }
					onChange={ setCard( 'hoverLift' ) }
					__nextHasNoMarginBottom
				/>
				<ToggleControl
					className="mt10"
					label={ __( 'Zoom image on hover', 'section-collection' ) }
					help={ __( 'Turned off for visitors who prefer reduced motion.', 'section-collection' ) }
					checked={ !! card?.imageZoom }
					onChange={ setCard( 'imageZoom' ) }
					__nextHasNoMarginBottom
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Category', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Text color', 'section-collection' ), categoryStyle, 'categoryStyle', 'color' ) }
				{ color( __( 'Background', 'section-collection' ), categoryStyle, 'categoryStyle', 'bg' ) }
				{ range( __( 'Corner radius (px)', 'section-collection' ), categoryStyle, 'categoryStyle', 'radius', 40 ) }
				{ typo( __( 'Typography', 'section-collection' ), categoryStyle, 'categoryStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Post title', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), titleStyle, 'titleStyle', 'color' ) }
				{ color( __( 'Hover color', 'section-collection' ), titleStyle, 'titleStyle', 'hoverColor' ) }
				{ typo( __( 'Typography', 'section-collection' ), titleStyle, 'titleStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Excerpt', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), excerptStyle, 'excerptStyle', 'color' ) }
				{ typo( __( 'Typography', 'section-collection' ), excerptStyle, 'excerptStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Meta', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), metaStyle, 'metaStyle', 'color' ) }
				{ typo( __( 'Typography', 'section-collection' ), metaStyle, 'metaStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Read more link', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), readMoreStyle, 'readMoreStyle', 'color' ) }
				{ color( __( 'Hover color', 'section-collection' ), readMoreStyle, 'readMoreStyle', 'hoverColor' ) }
				{ typo( __( 'Typography', 'section-collection' ), readMoreStyle, 'readMoreStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Button', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), buttonStyle, 'buttonStyle', 'bg' ) }
				{ color( __( 'Text color', 'section-collection' ), buttonStyle, 'buttonStyle', 'color' ) }
				{ color( __( 'Hover background', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverBg' ) }
				{ color( __( 'Hover text color', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverColor' ) }
				{ range( __( 'Corner radius (px)', 'section-collection' ), buttonStyle, 'buttonStyle', 'radius' ) }
				{ spacing( __( 'Padding', 'section-collection' ), buttonStyle, 'buttonStyle', 'padding' ) }
				{ typo( __( 'Typography', 'section-collection' ), buttonStyle, 'buttonStyle' ) }
			</PanelBody>
		</>
	);
};

export default Style;
