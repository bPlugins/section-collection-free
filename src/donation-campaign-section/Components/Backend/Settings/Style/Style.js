import { __ } from '@wordpress/i18n';
import { PanelBody, RangeControl, Flex, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { Background, BoxControl, ColorControl, Device, Label, ShadowControl, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';

const Style = ( { attributes, setAttributes, device } ) => {
	const {
		background,
		sectionRadius,
		sectionShadow,
		cardStyle,
		cardPadding,
		eyebrowStyle,
		headingStyle,
		descriptionStyle,
		raisedStyle,
		statsStyle,
		meterStyle,
		chipStyle,
		toggleStyle,
		inputStyle,
		buttonStyle,
		secondaryStyle,
		supporterStyle,
		finePrintStyle,
		imageStyle,
	} = attributes;

	// Tiny helpers so every control reads as one line.
	const set = ( key, current ) => ( field ) => ( v ) => setAttributes( { [ key ]: updateData( current, v, field ) } );
	const color = ( label, current, key, field, cls ) => (
		<ColorControl
			className={ cls }
			label={ label }
			value={ current?.[ field ] }
			onChange={ set( key, current )( field ) }
		/>
	);
	const typo = ( label, current, key, field = 'typo' ) => (
		<Typography label={ label } value={ current?.[ field ] } onChange={ set( key, current )( field ) } />
	);
	const range = ( label, current, key, field, max = 60, min = 0 ) => (
		<RangeControl
			className="mt10"
			label={ label }
			value={ current?.[ field ] }
			onChange={ set( key, current )( field ) }
			min={ min }
			max={ max }
		/>
	);
	const unit = ( label, current, key, field ) => (
		<UnitControl
			className="mt10"
			label={ label }
			value={ current?.[ field ] }
			onChange={ set( key, current )( field ) }
		/>
	);

	return (
		<>
			<PanelBody className="bPlPanelBody" title={ __( 'Section', 'section-collection' ) } initialOpen={ true }>
				<Background
					label={ __( 'Background', 'section-collection' ) }
					value={ background }
					onChange={ ( v ) => setAttributes( { background: v } ) }
				/>
				<RangeControl
					className="mt10"
					label={ __( 'Corner Radius (px)', 'section-collection' ) }
					value={ sectionRadius }
					onChange={ ( v ) => setAttributes( { sectionRadius: v } ) }
					min={ 0 }
					max={ 60 }
				/>
				<ShadowControl
					className="mt10"
					label={ __( 'Shadow', 'section-collection' ) }
					value={ sectionShadow }
					onChange={ ( v ) => setAttributes( { sectionShadow: v } ) }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Campaign Card', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Card Background', 'section-collection' ), cardStyle, 'cardStyle', 'bg' ) }
				{ color( __( 'Card Border Color', 'section-collection' ), cardStyle, 'cardStyle', 'borderColor' ) }
				{ range( __( 'Card Corner Radius (px)', 'section-collection' ), cardStyle, 'cardStyle', 'radius' ) }
				<ShadowControl
					className="mt10"
					label={ __( 'Card Shadow', 'section-collection' ) }
					value={ cardStyle?.shadow }
					onChange={ set( 'cardStyle', cardStyle )( 'shadow' ) }
				/>
				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Card Padding', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ cardPadding?.[ device ] }
					onChange={ ( v ) => setAttributes( { cardPadding: updateData( cardPadding, v, device ) } ) }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Heading & Text', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Eyebrow Color', 'section-collection' ), eyebrowStyle, 'eyebrowStyle', 'color' ) }
				{ typo( __( 'Eyebrow Typography', 'section-collection' ), eyebrowStyle, 'eyebrowStyle' ) }
				{ color( __( 'Heading Color', 'section-collection' ), headingStyle, 'headingStyle', 'color', 'mt10' ) }
				{ typo( __( 'Heading Typography', 'section-collection' ), headingStyle, 'headingStyle' ) }
				{ color( __( 'Description Color', 'section-collection' ), descriptionStyle, 'descriptionStyle', 'color', 'mt10' ) }
				{ typo( __( 'Description Typography', 'section-collection' ), descriptionStyle, 'descriptionStyle' ) }
				{ color( __( 'Fine Print Color', 'section-collection' ), finePrintStyle, 'finePrintStyle', 'color', 'mt10' ) }
				{ typo( __( 'Fine Print Typography', 'section-collection' ), finePrintStyle, 'finePrintStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Goal Meter', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Raised Amount Color', 'section-collection' ), raisedStyle, 'raisedStyle', 'color' ) }
				{ typo( __( 'Raised Amount Typography', 'section-collection' ), raisedStyle, 'raisedStyle' ) }
				{ color( __( 'Fill Color', 'section-collection' ), meterStyle, 'meterStyle', 'fill', 'mt10' ) }
				{ color( __( 'Fill End Color (gradient)', 'section-collection' ), meterStyle, 'meterStyle', 'fillEnd' ) }
				{ color( __( 'Track Color', 'section-collection' ), meterStyle, 'meterStyle', 'track' ) }
				{ color( __( 'Meter Text Color', 'section-collection' ), meterStyle, 'meterStyle', 'textColor' ) }
				{ unit( __( 'Bar Height', 'section-collection' ), meterStyle, 'meterStyle', 'height' ) }
				{ unit( __( 'Ring Size', 'section-collection' ), meterStyle, 'meterStyle', 'ringSize' ) }
				{ range( __( 'Ring Thickness', 'section-collection' ), meterStyle, 'meterStyle', 'ringThickness', 24, 2 ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Stats Row', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Value Color', 'section-collection' ), statsStyle, 'statsStyle', 'valueColor' ) }
				{ typo( __( 'Value Typography', 'section-collection' ), statsStyle, 'statsStyle', 'valueTypo' ) }
				{ color( __( 'Label Color', 'section-collection' ), statsStyle, 'statsStyle', 'labelColor', 'mt10' ) }
				{ typo( __( 'Label Typography', 'section-collection' ), statsStyle, 'statsStyle', 'labelTypo' ) }
				{ color( __( 'Divider Color', 'section-collection' ), statsStyle, 'statsStyle', 'dividerColor', 'mt10' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Amount Chips', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), chipStyle, 'chipStyle', 'bg' ) }
				{ color( __( 'Text Color', 'section-collection' ), chipStyle, 'chipStyle', 'color' ) }
				{ color( __( 'Border Color', 'section-collection' ), chipStyle, 'chipStyle', 'borderColor' ) }
				{ color( __( 'Selected Background', 'section-collection' ), chipStyle, 'chipStyle', 'activeBg' ) }
				{ color( __( 'Selected Text Color', 'section-collection' ), chipStyle, 'chipStyle', 'activeColor' ) }
				{ color( __( 'Selected Border Color', 'section-collection' ), chipStyle, 'chipStyle', 'activeBorderColor' ) }
				{ color( __( 'Popular Badge Background', 'section-collection' ), chipStyle, 'chipStyle', 'popularBg' ) }
				{ color( __( 'Popular Badge Color', 'section-collection' ), chipStyle, 'chipStyle', 'popularColor' ) }
				{ range( __( 'Corner Radius (px)', 'section-collection' ), chipStyle, 'chipStyle', 'radius' ) }
				{ typo( __( 'Chip Typography', 'section-collection' ), chipStyle, 'chipStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Frequency Toggle & Custom Amount', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Toggle Background', 'section-collection' ), toggleStyle, 'toggleStyle', 'bg' ) }
				{ color( __( 'Toggle Text Color', 'section-collection' ), toggleStyle, 'toggleStyle', 'color' ) }
				{ color( __( 'Active Background', 'section-collection' ), toggleStyle, 'toggleStyle', 'activeBg' ) }
				{ color( __( 'Active Text Color', 'section-collection' ), toggleStyle, 'toggleStyle', 'activeColor' ) }
				{ typo( __( 'Toggle Typography', 'section-collection' ), toggleStyle, 'toggleStyle' ) }
				{ color( __( 'Input Background', 'section-collection' ), inputStyle, 'inputStyle', 'bg', 'mt10' ) }
				{ color( __( 'Input Text Color', 'section-collection' ), inputStyle, 'inputStyle', 'color' ) }
				{ color( __( 'Placeholder Color', 'section-collection' ), inputStyle, 'inputStyle', 'placeholderColor' ) }
				{ color( __( 'Input Border Color', 'section-collection' ), inputStyle, 'inputStyle', 'borderColor' ) }
				{ color( __( 'Input Focus Color', 'section-collection' ), inputStyle, 'inputStyle', 'focusColor' ) }
				{ range( __( 'Input Corner Radius (px)', 'section-collection' ), inputStyle, 'inputStyle', 'radius' ) }
				{ typo( __( 'Input Typography', 'section-collection' ), inputStyle, 'inputStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Donate Button', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), buttonStyle, 'buttonStyle', 'bg' ) }
				{ color( __( 'Text Color', 'section-collection' ), buttonStyle, 'buttonStyle', 'color' ) }
				{ color( __( 'Hover Background', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverBg' ) }
				{ color( __( 'Hover Text Color', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverColor' ) }
				{ range( __( 'Corner Radius (px)', 'section-collection' ), buttonStyle, 'buttonStyle', 'radius' ) }
				{ unit( __( 'Button Height', 'section-collection' ), buttonStyle, 'buttonStyle', 'height' ) }
				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Padding', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ buttonStyle?.padding?.[ device ] }
					onChange={ ( v ) => setAttributes( { buttonStyle: updateData( buttonStyle, v, 'padding', device ) } ) }
				/>
				<ShadowControl
					className="mt10"
					label={ __( 'Shadow', 'section-collection' ) }
					value={ buttonStyle?.shadow }
					onChange={ set( 'buttonStyle', buttonStyle )( 'shadow' ) }
				/>
				{ typo( __( 'Button Typography', 'section-collection' ), buttonStyle, 'buttonStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Secondary Button', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Text Color', 'section-collection' ), secondaryStyle, 'secondaryStyle', 'color' ) }
				{ color( __( 'Border Color', 'section-collection' ), secondaryStyle, 'secondaryStyle', 'borderColor' ) }
				{ color( __( 'Hover Background', 'section-collection' ), secondaryStyle, 'secondaryStyle', 'hoverBg' ) }
				{ range( __( 'Corner Radius (px)', 'section-collection' ), secondaryStyle, 'secondaryStyle', 'radius' ) }
				{ typo( __( 'Typography', 'section-collection' ), secondaryStyle, 'secondaryStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Recent Supporters', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Title Color', 'section-collection' ), supporterStyle, 'supporterStyle', 'titleColor' ) }
				{ color( __( 'Name & Amount Color', 'section-collection' ), supporterStyle, 'supporterStyle', 'nameColor' ) }
				{ color( __( 'Time Color', 'section-collection' ), supporterStyle, 'supporterStyle', 'metaColor' ) }
				{ color( __( 'Divider Color', 'section-collection' ), supporterStyle, 'supporterStyle', 'dividerColor' ) }
				{ typo( __( 'Typography', 'section-collection' ), supporterStyle, 'supporterStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Image (Style 1)', 'section-collection' ) } initialOpen={ false }>
				{ range( __( 'Image Corner Radius (px)', 'section-collection' ), imageStyle, 'imageStyle', 'radius' ) }
				{ unit( __( 'Image Min Height', 'section-collection' ), imageStyle, 'imageStyle', 'minHeight' ) }
			</PanelBody>
		</>
	);
};

export default Style;
