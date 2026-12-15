import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl } from '@wordpress/components';
import { Background, BoxControl, ColorControl, Device, Label, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { borderStyleOptions, shadowOptions } from '../../../../utils/options';

const Style = ( { attributes, setAttributes, device } ) => {
	const { background, sectionPadding, sectionMargin, accent, layout, columns, eyebrowStyle, headingStyle, descStyle, tableStyle, highlightStyle, iconStyle, colNameStyle, labelStyle, cellStyle, metaStyle, buttonStyle, elements } = attributes;
	const isTable = 'cards' !== layout?.type;
	const hasHl = ( columns || [] ).some( ( c ) => c?.highlight );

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
	const setBorder = ( field ) => ( v ) => set( 'tableStyle', tableStyle )( 'border' )( updateData( tableStyle?.border, v, field ) );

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

			<PanelBody className="bPlPanelBody" title={ isTable ? __( 'Table', 'section-collection' ) : __( 'Cards', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), tableStyle, 'tableStyle', 'bg' ) }
				{ isTable && color( __( 'Column names background', 'section-collection' ), tableStyle, 'tableStyle', 'headBg' ) }
				{ isTable && layout?.zebra && color( __( 'Stripe color', 'section-collection' ), tableStyle, 'tableStyle', 'zebraBg' ) }
				{ color( __( 'Line color', 'section-collection' ), tableStyle, 'tableStyle', 'lineColor' ) }
				{ range( __( 'Corner radius (px)', 'section-collection' ), tableStyle, 'tableStyle', 'radius' ) }
				<SelectControl className="mt10" label={ __( 'Shadow', 'section-collection' ) } value={ tableStyle?.shadow || 'none' } options={ shadowOptions } onChange={ set( 'tableStyle', tableStyle )( 'shadow' ) } />
				<RangeControl className="mt10" label={ __( 'Border width (px)', 'section-collection' ) } value={ tableStyle?.border?.width ?? 0 } onChange={ setBorder( 'width' ) } min={ 0 } max={ 12 } />
				{ ( tableStyle?.border?.width ?? 0 ) > 0 && (
					<>
						<SelectControl className="mt10" label={ __( 'Border style', 'section-collection' ) } value={ tableStyle?.border?.style || 'solid' } options={ borderStyleOptions } onChange={ setBorder( 'style' ) } />
						<ColorControl className="mt10" label={ __( 'Border color', 'section-collection' ) } value={ tableStyle?.border?.color } onChange={ setBorder( 'color' ) } />
					</>
				) }
			</PanelBody>

			{ hasHl && (
				<PanelBody className="bPlPanelBody" title={ __( 'Highlighted Column', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Background', 'section-collection' ), highlightStyle, 'highlightStyle', 'bg' ) }
					{ color( __( 'Outline color', 'section-collection' ), highlightStyle, 'highlightStyle', 'border' ) }
					{ elements?.isBadge && color( __( 'Badge background', 'section-collection' ), highlightStyle, 'highlightStyle', 'badgeBg' ) }
					{ elements?.isBadge && color( __( 'Badge text color', 'section-collection' ), highlightStyle, 'highlightStyle', 'badgeColor' ) }
				</PanelBody>
			) }

			<PanelBody className="bPlPanelBody" title={ __( 'Icons', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Tick color', 'section-collection' ), iconStyle, 'iconStyle', 'yes' ) }
				{ color( __( 'Cross color', 'section-collection' ), iconStyle, 'iconStyle', 'no' ) }
				{ color( __( 'Dash (partly) color', 'section-collection' ), iconStyle, 'iconStyle', 'partial' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Column Names', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), colNameStyle, 'colNameStyle', 'color' ) }
				{ typo( __( 'Typography', 'section-collection' ), colNameStyle, 'colNameStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Feature Names', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), labelStyle, 'labelStyle', 'color' ) }
				{ typo( __( 'Typography', 'section-collection' ), labelStyle, 'labelStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Values', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Color', 'section-collection' ), cellStyle, 'cellStyle', 'color' ) }
				{ typo( __( 'Typography', 'section-collection' ), cellStyle, 'cellStyle' ) }
				{ color( __( 'Explanations, groups and note color', 'section-collection' ), metaStyle, 'metaStyle', 'color' ) }
			</PanelBody>

			{ elements?.isButtons && (
				<PanelBody className="bPlPanelBody" title={ __( 'Buttons', 'section-collection' ) } initialOpen={ false }>
					{ color( __( 'Background', 'section-collection' ), buttonStyle, 'buttonStyle', 'bg' ) }
					{ color( __( 'Text color', 'section-collection' ), buttonStyle, 'buttonStyle', 'color' ) }
					{ color( __( 'Hover background', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverBg' ) }
					{ color( __( 'Hover text color', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverColor' ) }
					<p className="bpsc-ct-help mt10">{ __( 'The other columns get an outline button in the same colour.', 'section-collection' ) }</p>
					{ range( __( 'Corner radius (px)', 'section-collection' ), buttonStyle, 'buttonStyle', 'radius' ) }
					{ spacing( __( 'Padding', 'section-collection' ), buttonStyle, 'buttonStyle', 'padding' ) }
					{ typo( __( 'Typography', 'section-collection' ), buttonStyle, 'buttonStyle' ) }
				</PanelBody>
			) }
		</>
	);
};

export default Style;
