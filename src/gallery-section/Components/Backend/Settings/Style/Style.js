import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl } from '@wordpress/components';
import { Background, BoxControl, ColorControl, Device, Label, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { borderStyleOptions, shadowOptions, captionModeOptions, hoverEffectOptions } from '../../../../utils/options';

const Style = ( { attributes, setAttributes, device } ) => {
	const { background, sectionPadding, sectionMargin, accent, eyebrowStyle, headingStyle, descStyle, item, captionStyle, filterStyle, buttonStyle, lightbox, elements, content } = attributes;

	// One-line helpers.
	const set = ( key, current ) => ( field ) => ( v ) => setAttributes( { [ key ]: updateData( current, v, field ) } );
	const color = ( label, current, key, field ) => <ColorControl className="mt10" label={ label } value={ current?.[ field ] } onChange={ set( key, current )( field ) } />;
	const typo = ( label, current, key ) => <Typography label={ label } value={ current?.typo } onChange={ set( key, current )( 'typo' ) } isFamily={ false } />;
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

	const setItem = set( 'item', item );
	const setBorder = ( field ) => ( v ) => setItem( 'border' )( updateData( item?.border, v, field ) );
	const capMode = item?.captionMode || 'hover';

	return (
		<>
			<PanelBody className="bPlPanelBody" title={ __( 'Section', 'section-collection' ) } initialOpen={ true }>
				<Background label={ __( 'Background', 'section-collection' ) } value={ background } onChange={ ( v ) => setAttributes( { background: v } ) } />
				{ spacing( __( 'Section padding', 'section-collection' ), sectionPadding, 'sectionPadding' ) }
				{ spacing( __( 'Section margin', 'section-collection' ), sectionMargin, 'sectionMargin' ) }
				<ColorControl
					className="mt10"
					label={ __( 'Accent color', 'section-collection' ) }
					value={ accent }
					onChange={ ( v ) => setAttributes( { accent: v } ) }
				/>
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

			<PanelBody className="bPlPanelBody" title={ __( 'Images', 'section-collection' ) } initialOpen={ false }>
				{ range( __( 'Corner radius (px)', 'section-collection' ), item, 'item', 'radius' ) }
				<SelectControl className="mt10" label={ __( 'Hover effect', 'section-collection' ) } value={ item?.hoverEffect || 'zoom' } options={ hoverEffectOptions } onChange={ setItem( 'hoverEffect' ) } />
				<SelectControl className="mt10" label={ __( 'Shadow', 'section-collection' ) } value={ item?.shadow || 'none' } options={ shadowOptions } onChange={ setItem( 'shadow' ) } />
				<RangeControl className="mt10" label={ __( 'Border width (px)', 'section-collection' ) } value={ item?.border?.width ?? 0 } onChange={ setBorder( 'width' ) } min={ 0 } max={ 12 } />
				{ ( item?.border?.width ?? 0 ) > 0 && (
					<>
						<SelectControl className="mt10" label={ __( 'Border style', 'section-collection' ) } value={ item?.border?.style || 'solid' } options={ borderStyleOptions } onChange={ setBorder( 'style' ) } />
						<ColorControl className="mt10" label={ __( 'Border color', 'section-collection' ) } value={ item?.border?.color } onChange={ setBorder( 'color' ) } />
					</>
				) }
				<RangeControl
					className="mt10"
					label={ __( 'Photo frame (px)', 'section-collection' ) }
					help={ __( 'A paper-like frame around each picture. 0 = no frame.', 'section-collection' ) }
					value={ item?.frame ?? 0 }
					onChange={ setItem( 'frame' ) }
					min={ 0 }
					max={ 40 }
				/>
				{ ( item?.frame ?? 0 ) > 0 && color( __( 'Frame color', 'section-collection' ), item, 'item', 'frameBg' ) }
			</PanelBody>

			{ elements?.isCaption && (
			<PanelBody className="bPlPanelBody" title={ __( 'Captions', 'section-collection' ) } initialOpen={ false }>
				<SelectControl label={ __( 'Caption position', 'section-collection' ) } value={ capMode } options={ captionModeOptions } onChange={ setItem( 'captionMode' ) } />
				{ 'below' !== capMode && (
					<>
						{ color( __( 'Text color', 'section-collection' ), captionStyle, 'captionStyle', 'color' ) }
						<ColorControl className="mt10" label={ __( 'Shade behind the text', 'section-collection' ) } value={ item?.overlay } onChange={ setItem( 'overlay' ) } />
					</>
				) }
				{ 'below' === capMode && color( __( 'Text color', 'section-collection' ), captionStyle, 'captionStyle', 'belowColor' ) }
				{ typo( __( 'Typography', 'section-collection' ), captionStyle, 'captionStyle' ) }
			</PanelBody>
			) }

			{ elements?.isFilter && (
			<PanelBody className="bPlPanelBody" title={ __( 'Filter Tabs', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Text color', 'section-collection' ), filterStyle, 'filterStyle', 'color' ) }
				{ color( __( 'Background', 'section-collection' ), filterStyle, 'filterStyle', 'bg' ) }
				{ color( __( 'Active text color', 'section-collection' ), filterStyle, 'filterStyle', 'activeColor' ) }
				{ color( __( 'Active background', 'section-collection' ), filterStyle, 'filterStyle', 'activeBg' ) }
				{ range( __( 'Corner radius (px)', 'section-collection' ), filterStyle, 'filterStyle', 'radius', 40 ) }
				{ typo( __( 'Typography', 'section-collection' ), filterStyle, 'filterStyle' ) }
			</PanelBody>
			) }

			{ elements?.isLoadMore && (
			<PanelBody className="bPlPanelBody" title={ __( 'Load More Button', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), buttonStyle, 'buttonStyle', 'bg' ) }
				{ color( __( 'Text color', 'section-collection' ), buttonStyle, 'buttonStyle', 'color' ) }
				{ color( __( 'Hover background', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverBg' ) }
				{ color( __( 'Hover text color', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverColor' ) }
				{ range( __( 'Corner radius (px)', 'section-collection' ), buttonStyle, 'buttonStyle', 'radius' ) }
				{ spacing( __( 'Padding', 'section-collection' ), buttonStyle, 'buttonStyle', 'padding' ) }
				{ typo( __( 'Typography', 'section-collection' ), buttonStyle, 'buttonStyle' ) }
			</PanelBody>
			) }

			{ 'lightbox' === ( content?.clickAction || 'lightbox' ) && (
				<PanelBody className="bPlPanelBody" title={ __( 'Lightbox', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Backdrop color', 'section-collection' ), lightbox, 'lightbox', 'bg' ) }
				</PanelBody>
			) }
		</>
	);
};

export default Style;
