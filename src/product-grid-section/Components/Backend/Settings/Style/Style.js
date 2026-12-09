import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl, ToggleControl } from '@wordpress/components';
import { BButtonGroup, Background, BoxControl, ColorControl, Device, Label, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { badgePositionOptions, borderStyleOptions, shadowOptions } from '../../../../utils/options';

/**
 * Style tab. A panel is only shown while the element it styles is switched on
 * (General → Card Elements / Header / Footer Button).
 */
const Style = ( { attributes, setAttributes, device } ) => {
	const { background, sectionPadding, sectionMargin, accent, elements, eyebrowStyle, headingStyle, descStyle, card, mediaStyle, badgeStyle, categoryStyle, titleStyle, ratingStyle, priceStyle, excerptStyle, buttonStyle, footButtonStyle } = attributes;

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

	const setCard = set( 'card', card );
	const setBorder = ( field ) => ( v ) => setCard( 'border' )( updateData( card?.border, v, field ) );

	/** Shared controls of the Add to cart and footer buttons. */
	const buttonPanel = ( current, key, withFullWidth ) => (
		<>
			{ color( __( 'Background', 'section-collection' ), current, key, 'bg' ) }
			{ color( __( 'Text color', 'section-collection' ), current, key, 'color' ) }
			{ color( __( 'Hover background', 'section-collection' ), current, key, 'hoverBg' ) }
			{ color( __( 'Hover text color', 'section-collection' ), current, key, 'hoverColor' ) }
			{ range( __( 'Border width (px)', 'section-collection' ), current, key, 'borderWidth', 8 ) }
			{ color( __( 'Border color', 'section-collection' ), current, key, 'borderColor' ) }
			{ color( __( 'Hover border color', 'section-collection' ), current, key, 'hoverBorderColor' ) }
			{ range( __( 'Corner radius (px)', 'section-collection' ), current, key, 'radius' ) }
			{ withFullWidth && (
				<ToggleControl
					className="mt10"
					label={ __( 'Full width button', 'section-collection' ) }
					checked={ !! current?.fullWidth }
					onChange={ set( key, current )( 'fullWidth' ) }
					__nextHasNoMarginBottom
				/>
			) }
			{ spacing( __( 'Padding', 'section-collection' ), current, key, 'padding' ) }
			{ typo( __( 'Typography', 'section-collection' ), current, key ) }
		</>
	);

	const hasBadge = elements?.isSaleBadge || elements?.isOosBadge;

	return (
		<>
			<PanelBody className="bPlPanelBody" title={ __( 'Section', 'section-collection' ) } initialOpen={ true }>
				<Background label={ __( 'Background', 'section-collection' ) } value={ background } onChange={ ( v ) => setAttributes( { background: v } ) } />
				{ spacing( __( 'Section padding', 'section-collection' ), sectionPadding, 'sectionPadding' ) }
				{ spacing( __( 'Section margin', 'section-collection' ), sectionMargin, 'sectionMargin' ) }
				<ColorControl className="mt10" label={ __( 'Accent color', 'section-collection' ) } value={ accent } onChange={ ( v ) => setAttributes( { accent: v } ) } />
			</PanelBody>

			{ elements?.isEyebrow && (
				<PanelBody className="bPlPanelBody" title={ __( 'Eyebrow', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Color', 'section-collection' ), eyebrowStyle, 'eyebrowStyle', 'color' ) }
					{ typo( __( 'Typography', 'section-collection' ), eyebrowStyle, 'eyebrowStyle' ) }
				</PanelBody>
			) }

			{ elements?.isHeading && (
				<PanelBody className="bPlPanelBody" title={ __( 'Heading', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Color', 'section-collection' ), headingStyle, 'headingStyle', 'color' ) }
					{ typo( __( 'Typography', 'section-collection' ), headingStyle, 'headingStyle' ) }
				</PanelBody>
			) }

			{ elements?.isDesc && (
				<PanelBody className="bPlPanelBody" title={ __( 'Description', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Color', 'section-collection' ), descStyle, 'descStyle', 'color' ) }
					{ typo( __( 'Typography', 'section-collection' ), descStyle, 'descStyle' ) }
				</PanelBody>
			) }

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
				<ColorControl className="mt10" label={ __( 'Border color', 'section-collection' ) } value={ card?.border?.color } onChange={ setBorder( 'color' ) } />
				{ color( __( 'Hover border color', 'section-collection' ), card, 'card', 'hoverBorderColor' ) }
				{ range( __( 'Corner radius (px)', 'section-collection' ), card, 'card', 'radius' ) }
				{ spacing( __( 'Card padding', 'section-collection' ), card, 'card', 'padding' ) }
				{ spacing( __( 'Content padding', 'section-collection' ), card, 'card', 'bodyPadding' ) }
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
				{ elements?.isImage && (
					<ToggleControl
						className="mt10"
						label={ __( 'Zoom image on hover', 'section-collection' ) }
						help={ __( 'Turned off for visitors who prefer reduced motion.', 'section-collection' ) }
						checked={ !! card?.imageZoom }
						onChange={ setCard( 'imageZoom' ) }
						__nextHasNoMarginBottom
					/>
				) }
			</PanelBody>

			{ elements?.isImage && (
				<PanelBody className="bPlPanelBody" title={ __( 'Image', 'section-collection' ) } initialOpen={ false }>
					{ range( __( 'Corner radius (px)', 'section-collection' ), mediaStyle, 'mediaStyle', 'radius' ) }
					{ color( __( 'Background behind the image', 'section-collection' ), mediaStyle, 'mediaStyle', 'bg' ) }
				</PanelBody>
			) }

			{ hasBadge && (
				<PanelBody className="bPlPanelBody" title={ __( 'Badges', 'section-collection' ) } initialOpen={ false }>
					{ elements?.isImage && (
						<BButtonGroup
							label={ __( 'Badge position', 'section-collection' ) }
							value={ badgeStyle?.position || 'left' }
							options={ badgePositionOptions }
							onChange={ set( 'badgeStyle', badgeStyle )( 'position' ) }
						/>
					) }
					{ elements?.isSaleBadge && (
						<>
							{ color( __( 'Sale text color', 'section-collection' ), badgeStyle, 'badgeStyle', 'saleColor' ) }
							{ color( __( 'Sale background', 'section-collection' ), badgeStyle, 'badgeStyle', 'saleBg' ) }
						</>
					) }
					{ elements?.isOosBadge && (
						<>
							{ color( __( 'Out-of-stock text color', 'section-collection' ), badgeStyle, 'badgeStyle', 'oosColor' ) }
							{ color( __( 'Out-of-stock background', 'section-collection' ), badgeStyle, 'badgeStyle', 'oosBg' ) }
						</>
					) }
					{ range( __( 'Corner radius (px)', 'section-collection' ), badgeStyle, 'badgeStyle', 'radius', 40 ) }
					{ typo( __( 'Typography', 'section-collection' ), badgeStyle, 'badgeStyle' ) }
				</PanelBody>
			) }

			{ elements?.isCategory && (
				<PanelBody className="bPlPanelBody" title={ __( 'Category', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Text color', 'section-collection' ), categoryStyle, 'categoryStyle', 'color' ) }
					{ typo( __( 'Typography', 'section-collection' ), categoryStyle, 'categoryStyle' ) }
				</PanelBody>
			) }

			{ elements?.isTitle && (
				<PanelBody className="bPlPanelBody" title={ __( 'Product title', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Color', 'section-collection' ), titleStyle, 'titleStyle', 'color' ) }
					{ color( __( 'Hover color', 'section-collection' ), titleStyle, 'titleStyle', 'hoverColor' ) }
					{ typo( __( 'Typography', 'section-collection' ), titleStyle, 'titleStyle' ) }
				</PanelBody>
			) }

			{ elements?.isRating && (
				<PanelBody className="bPlPanelBody" title={ __( 'Star rating', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Star color', 'section-collection' ), ratingStyle, 'ratingStyle', 'color' ) }
					{ color( __( 'Empty star color', 'section-collection' ), ratingStyle, 'ratingStyle', 'emptyColor' ) }
					{ color( __( 'Review count color', 'section-collection' ), ratingStyle, 'ratingStyle', 'countColor' ) }
				</PanelBody>
			) }

			{ elements?.isPrice && (
				<PanelBody className="bPlPanelBody" title={ __( 'Price', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Price color', 'section-collection' ), priceStyle, 'priceStyle', 'color' ) }
					{ color( __( 'Sale price color', 'section-collection' ), priceStyle, 'priceStyle', 'saleColor' ) }
					{ typo( __( 'Typography', 'section-collection' ), priceStyle, 'priceStyle' ) }
				</PanelBody>
			) }

			{ elements?.isExcerpt && (
				<PanelBody className="bPlPanelBody" title={ __( 'Short description', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Color', 'section-collection' ), excerptStyle, 'excerptStyle', 'color' ) }
					{ typo( __( 'Typography', 'section-collection' ), excerptStyle, 'excerptStyle' ) }
				</PanelBody>
			) }

			{ elements?.isButton && (
				<PanelBody className="bPlPanelBody" title={ __( 'Add to cart button', 'section-collection' ) } initialOpen={ false }>
					{ buttonPanel( buttonStyle, 'buttonStyle', true ) }
				</PanelBody>
			) }

			{ elements?.isFootButton && (
				<PanelBody className="bPlPanelBody" title={ __( 'Footer button', 'section-collection' ) } initialOpen={ false }>
					{ buttonPanel( footButtonStyle, 'footButtonStyle', false ) }
				</PanelBody>
			) }
		</>
	);
};

export default Style;
