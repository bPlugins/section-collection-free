import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl, ToggleControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { BButtonGroup, BoxControl, ColorControl, Device, InlineDetailMediaUpload, Label, Notice, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { bgTypeOptions, overlayTypeOptions, sampleOptions, bgPositionOptions, bgSizeOptions } from '../../../../utils/options';

const Style = ( { attributes, setAttributes, device } ) => {
	const { themeStyle, elements, background, overlay, borderBottom, sectionRadius, accent, eyebrowStyle, titleStyle, descStyle, crumbStyle, btnOneStyle, btnTwoStyle, shapesStyle } = attributes;
	const theme = themeStyle?.theme;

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

	const bgType = background?.type || 'color';
	const setBg = set( 'background', background );
	const setOv = set( 'overlay', overlay );

	const buttonPanel = ( title, current, key, show ) =>
		show && (
			<PanelBody className="bPlPanelBody" title={ title } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), current, key, 'bg' ) }
				{ color( __( 'Text color', 'section-collection' ), current, key, 'color' ) }
				{ color( __( 'Hover background', 'section-collection' ), current, key, 'hoverBg' ) }
				{ color( __( 'Hover text color', 'section-collection' ), current, key, 'hoverColor' ) }
				{ color( __( 'Border color', 'section-collection' ), current, key, 'borderColor' ) }
				{ range( __( 'Corner radius (px)', 'section-collection' ), current, key, 'radius' ) }
				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Padding', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<BoxControl
					values={ current?.padding?.[ device ] }
					onChange={ ( v ) => setAttributes( { [ key ]: updateData( current, updateData( current?.padding, v, device ), 'padding' ) } ) }
				/>
				{ typo( __( 'Typography', 'section-collection' ), current, key ) }
			</PanelBody>
		);

	return (
		<>
			<PanelBody className="bPlPanelBody" title={ __( 'Background', 'section-collection' ) } initialOpen={ true }>
				<BButtonGroup
					label={ __( 'Type', 'section-collection' ) }
					value={ bgType }
					options={ bgTypeOptions }
					onChange={ ( v ) => setBg( 'type' )( v ) }
				/>

				{ 'color' === bgType && color( __( 'Background color', 'section-collection' ), background, 'background', 'color' ) }

				{ 'gradient' === bgType && (
					<>
						{ color( __( 'Gradient start', 'section-collection' ), background, 'background', 'from' ) }
						{ color( __( 'Gradient end', 'section-collection' ), background, 'background', 'to' ) }
						{ range( __( 'Angle (deg)', 'section-collection' ), background, 'background', 'angle', 360 ) }
					</>
				) }

				{ 'image' === bgType && (
					<>
						{ color( __( 'Fallback color', 'section-collection' ), background, 'background', 'color' ) }
						<InlineDetailMediaUpload
							className="mt10"
							label={ __( 'Image', 'section-collection' ) }
							value={ background?.image || {} }
							onChange={ ( v ) => setBg( 'image' )( v || {} ) }
						/>
						<SelectControl
							className="mt10"
							label={ __( 'Demo image (used when no image is chosen)', 'section-collection' ) }
							value={ background?.sample || 'none' }
							options={ sampleOptions }
							onChange={ ( v ) => setBg( 'sample' )( v ) }
						/>
						<ToggleControl
							className="mt10"
							label={ __( "Use the page's featured image", 'section-collection' ) }
							help={ __( 'Falls back to the image above when a page has no featured image.', 'section-collection' ) }
							checked={ !! background?.useFeatured }
							onChange={ ( v ) => setBg( 'useFeatured' )( v ) }
							__nextHasNoMarginBottom
						/>
						<SelectControl
							className="mt10"
							label={ __( 'Position', 'section-collection' ) }
							value={ background?.position || 'center center' }
							options={ bgPositionOptions }
							onChange={ ( v ) => setBg( 'position' )( v ) }
						/>
						<SelectControl
							className="mt10"
							label={ __( 'Size', 'section-collection' ) }
							value={ background?.size || 'cover' }
							options={ bgSizeOptions }
							onChange={ ( v ) => setBg( 'size' )( v ) }
						/>
						<ToggleControl
							className="mt10"
							label={ __( 'Parallax (fixed) background', 'section-collection' ) }
							help={ __( 'Desktop computers only (mouse or trackpad). Turned off on phones, tablets and for visitors who prefer reduced motion.', 'section-collection' ) }
							checked={ !! background?.parallax }
							onChange={ ( v ) => setBg( 'parallax' )( v ) }
							__nextHasNoMarginBottom
						/>
					</>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Overlay', 'section-collection' ) } initialOpen={ false }>
				<ToggleControl
					label={ __( 'Show overlay', 'section-collection' ) }
					checked={ !! overlay?.on }
					onChange={ ( v ) => setOv( 'on' )( v ) }
					__nextHasNoMarginBottom
				/>
				{ overlay?.on && (
					<>
						<BButtonGroup
							label={ __( 'Type', 'section-collection' ) }
							value={ overlay?.type || 'solid' }
							options={ overlayTypeOptions }
							onChange={ ( v ) => setOv( 'type' )( v ) }
						/>
						{ 'gradient' === overlay?.type ? (
							<>
								{ color( __( 'Gradient start', 'section-collection' ), overlay, 'overlay', 'from' ) }
								{ color( __( 'Gradient end', 'section-collection' ), overlay, 'overlay', 'to' ) }
								{ range( __( 'Angle (deg)', 'section-collection' ), overlay, 'overlay', 'angle', 360 ) }
								<ToggleControl
									className="mt10"
									label={ __( 'Even overlay on phones', 'section-collection' ) }
									help={ __( 'On phones the text spans the full width. This uses the gradient start colour everywhere so all text stays readable.', 'section-collection' ) }
									checked={ false !== overlay?.evenOnMobile }
									onChange={ ( v ) => setOv( 'evenOnMobile' )( v ) }
									__nextHasNoMarginBottom
								/>
							</>
						) : (
							color( __( 'Overlay color', 'section-collection' ), overlay, 'overlay', 'color' )
						) }
						{ range( __( 'Opacity (%)', 'section-collection' ), overlay, 'overlay', 'opacity', 100 ) }
						<Notice className="mt10" status="info">
							{ __( 'Keep the overlay strong enough that the text stays readable over bright photos.', 'section-collection' ) }
						</Notice>
					</>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Border & Accent', 'section-collection' ) } initialOpen={ false }>
				<ColorControl label={ __( 'Accent color', 'section-collection' ) } value={ accent } onChange={ ( v ) => setAttributes( { accent: v } ) } />
				<UnitControl
					className="mt10"
					label={ __( 'Bottom border width', 'section-collection' ) }
					value={ borderBottom?.width || '0px' }
					onChange={ set( 'borderBottom', borderBottom )( 'width' ) }
				/>
				{ color( __( 'Bottom border color', 'section-collection' ), borderBottom, 'borderBottom', 'color' ) }
				<RangeControl
					className="mt10"
					label={ __( 'Corner radius (px)', 'section-collection' ) }
					value={ sectionRadius }
					onChange={ ( v ) => setAttributes( { sectionRadius: v } ) }
					min={ 0 }
					max={ 60 }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Eyebrow', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), eyebrowStyle, 'eyebrowStyle', 'color' ) }
				{ typo( __( 'Typography', 'section-collection' ), eyebrowStyle, 'eyebrowStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Title', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), titleStyle, 'titleStyle', 'color' ) }
				{ typo( __( 'Typography', 'section-collection' ), titleStyle, 'titleStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Description', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), descStyle, 'descStyle', 'color' ) }
				<UnitControl
					className="mt10"
					label={ __( 'Max width', 'section-collection' ) }
					value={ descStyle?.maxWidth || '640px' }
					onChange={ set( 'descStyle', descStyle )( 'maxWidth' ) }
				/>
				{ typo( __( 'Typography', 'section-collection' ), descStyle, 'descStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Breadcrumb', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Text color', 'section-collection' ), crumbStyle, 'crumbStyle', 'color' ) }
				{ color( __( 'Link color', 'section-collection' ), crumbStyle, 'crumbStyle', 'linkColor' ) }
				{ color( __( 'Link hover color', 'section-collection' ), crumbStyle, 'crumbStyle', 'hoverColor' ) }
				{ color( __( 'Current page color', 'section-collection' ), crumbStyle, 'crumbStyle', 'currentColor' ) }
				{ color( __( 'Separator color', 'section-collection' ), crumbStyle, 'crumbStyle', 'sepColor' ) }
				{ range( __( 'Item gap (px)', 'section-collection' ), crumbStyle, 'crumbStyle', 'gap', 24 ) }
				<ToggleControl
					className="mt10"
					label={ __( 'Pill chip background', 'section-collection' ) }
					checked={ !! crumbStyle?.chipOn }
					onChange={ set( 'crumbStyle', crumbStyle )( 'chipOn' ) }
					__nextHasNoMarginBottom
				/>
				{ crumbStyle?.chipOn && color( __( 'Chip background', 'section-collection' ), crumbStyle, 'crumbStyle', 'chipBg' ) }
				{ typo( __( 'Typography', 'section-collection' ), crumbStyle, 'crumbStyle' ) }
			</PanelBody>

			{ buttonPanel( __( 'Button One', 'section-collection' ), btnOneStyle, 'btnOneStyle', elements?.isBtnOne ) }
			{ buttonPanel( __( 'Button Two', 'section-collection' ), btnTwoStyle, 'btnTwoStyle', elements?.isBtnTwo ) }

			{ ( elements?.isShapes || 'style-4' === theme ) && (
				<PanelBody className="bPlPanelBody" title={ __( 'Shapes', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Shape color', 'section-collection' ), shapesStyle, 'shapesStyle', 'color' ) }
					{ color( __( 'Accent dot color', 'section-collection' ), shapesStyle, 'shapesStyle', 'accent' ) }
				</PanelBody>
			) }
		</>
	);
};

export default Style;
