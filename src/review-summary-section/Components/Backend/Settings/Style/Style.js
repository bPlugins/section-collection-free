import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl } from '@wordpress/components';
import { Background, BoxControl, ColorControl, Device, Label, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { borderStyleOptions, shadowOptions } from '../../../../utils/options';

const Style = ( { attributes, setAttributes, device } ) => {
	const { background, sectionPadding, sectionMargin, accent, eyebrowStyle, headingStyle, descStyle, scoreStyle, starStyle, barStyle, panel, card, nameStyle, textStyle, metaStyle, buttonStyle, elements } = attributes;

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
	// Background, radius, border and shadow of the summary panel / the review cards.
	const boxStyle = ( current, key ) => {
		const setBorder = ( field ) => ( v ) => set( key, current )( 'border' )( updateData( current?.border, v, field ) );
		return (
			<>
				{ color( __( 'Background', 'section-collection' ), current, key, 'bg' ) }
				{ range( __( 'Corner radius (px)', 'section-collection' ), current, key, 'radius' ) }
				<SelectControl className="mt10" label={ __( 'Shadow', 'section-collection' ) } value={ current?.shadow || 'none' } options={ shadowOptions } onChange={ set( key, current )( 'shadow' ) } />
				<RangeControl className="mt10" label={ __( 'Border width (px)', 'section-collection' ) } value={ current?.border?.width ?? 0 } onChange={ setBorder( 'width' ) } min={ 0 } max={ 12 } />
				{ ( current?.border?.width ?? 0 ) > 0 && (
					<>
						<SelectControl className="mt10" label={ __( 'Border style', 'section-collection' ) } value={ current?.border?.style || 'solid' } options={ borderStyleOptions } onChange={ setBorder( 'style' ) } />
						<ColorControl className="mt10" label={ __( 'Border color', 'section-collection' ) } value={ current?.border?.color } onChange={ setBorder( 'color' ) } />
					</>
				) }
			</>
		);
	};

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

			<PanelBody className="bPlPanelBody" title={ __( 'Summary Panel', 'section-collection' ) } initialOpen={ false }>
				{ boxStyle( panel, 'panel' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Average Score', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), scoreStyle, 'scoreStyle', 'color' ) }
				{ typo( __( 'Typography', 'section-collection' ), scoreStyle, 'scoreStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Stars & Bars', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Star color', 'section-collection' ), starStyle, 'starStyle', 'color' ) }
				{ color( __( 'Empty star color', 'section-collection' ), starStyle, 'starStyle', 'emptyColor' ) }
				{ color( __( 'Bar color', 'section-collection' ), barStyle, 'barStyle', 'color' ) }
				{ color( __( 'Bar track color', 'section-collection' ), barStyle, 'barStyle', 'track' ) }
				{ range( __( 'Bar height (px)', 'section-collection' ), barStyle, 'barStyle', 'height', 24, 2 ) }
				{ range( __( 'Bar corner radius (px)', 'section-collection' ), barStyle, 'barStyle', 'radius', 99 ) }
			</PanelBody>

			{ elements?.isReviews && (
				<>
					<PanelBody className="bPlPanelBody" title={ __( 'Review Cards', 'section-collection' ) } initialOpen={ false }>
						{ boxStyle( card, 'card' ) }
					</PanelBody>

					<PanelBody className="bPlPanelBody" title={ __( 'Review Text', 'section-collection' ) } initialOpen={ false }>
						{ color( __( 'Name color', 'section-collection' ), nameStyle, 'nameStyle', 'color' ) }
						{ typo( __( 'Name typography', 'section-collection' ), nameStyle, 'nameStyle' ) }
						{ color( __( 'Text color', 'section-collection' ), textStyle, 'textStyle', 'color' ) }
						{ typo( __( 'Text typography', 'section-collection' ), textStyle, 'textStyle' ) }
						{ color( __( 'Role, date and small text color', 'section-collection' ), metaStyle, 'metaStyle', 'color' ) }
					</PanelBody>
				</>
			) }

			{ ( elements?.isButton || ( elements?.isReviews && elements?.isLoadMore ) ) && (
				<PanelBody className="bPlPanelBody" title={ __( 'Buttons', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Background', 'section-collection' ), buttonStyle, 'buttonStyle', 'bg' ) }
					{ color( __( 'Text color', 'section-collection' ), buttonStyle, 'buttonStyle', 'color' ) }
					{ color( __( 'Hover background', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverBg' ) }
					{ color( __( 'Hover text color', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverColor' ) }
					{ range( __( 'Corner radius (px)', 'section-collection' ), buttonStyle, 'buttonStyle', 'radius' ) }
					{ spacing( __( 'Padding', 'section-collection' ), buttonStyle, 'buttonStyle', 'padding' ) }
					{ typo( __( 'Typography', 'section-collection' ), buttonStyle, 'buttonStyle' ) }
				</PanelBody>
			) }
		</>
	);
};

export default Style;
