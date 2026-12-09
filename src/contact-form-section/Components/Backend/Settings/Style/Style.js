import { __ } from '@wordpress/i18n';
import { PanelBody, RangeControl, Flex, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { Background, BButtonGroup, BoxControl, ColorControl, Device, Label, ShadowControl, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { inputVariantOptions } from '../../../../utils/options';

const Style = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		background,
		sectionRadius,
		sectionShadow,
		cardStyle,
		panelStyle,
		eyebrowStyle,
		headingStyle,
		textStyle,
		formTitleStyle,
		finePrintStyle,
		infoItemStyle,
		socialStyle,
		labelStyle,
		inputStyle,
		buttonStyle,
		statusStyle,
		imageStyle,
	} = attributes;

	const theme = themeStyle?.theme;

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
	const range = ( label, current, key, field, max = 60 ) => (
		<RangeControl
			className="mt10"
			label={ label }
			value={ current?.[ field ] }
			onChange={ set( key, current )( field ) }
			min={ 0 }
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

			<PanelBody className="bPlPanelBody" title={ __( 'Form Card', 'section-collection' ) } initialOpen={ false }>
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
					values={ cardStyle?.padding?.[ device ] }
					onChange={ ( v ) => setAttributes( { cardStyle: updateData( cardStyle, v, 'padding', device ) } ) }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Info Panel', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Panel Background', 'section-collection' ), panelStyle, 'panelStyle', 'bg' ) }
				{ color( __( 'Panel Border Color', 'section-collection' ), panelStyle, 'panelStyle', 'borderColor' ) }
				{ range( __( 'Panel Corner Radius (px)', 'section-collection' ), panelStyle, 'panelStyle', 'radius' ) }
				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Panel Padding', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ panelStyle?.padding?.[ device ] }
					onChange={ ( v ) => setAttributes( { panelStyle: updateData( panelStyle, v, 'padding', device ) } ) }
				/>
				{ 'style-4' === theme && color( __( 'Image Overlay Color', 'section-collection' ), imageStyle, 'imageStyle', 'overlay', 'mt10' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Heading & Text', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Eyebrow Color', 'section-collection' ), eyebrowStyle, 'eyebrowStyle', 'color' ) }
				{ typo( __( 'Eyebrow Typography', 'section-collection' ), eyebrowStyle, 'eyebrowStyle' ) }
				{ color( __( 'Heading Color', 'section-collection' ), headingStyle, 'headingStyle', 'color', 'mt10' ) }
				{ typo( __( 'Heading Typography', 'section-collection' ), headingStyle, 'headingStyle' ) }
				{ color( __( 'Text Color', 'section-collection' ), textStyle, 'textStyle', 'color', 'mt10' ) }
				{ typo( __( 'Text Typography', 'section-collection' ), textStyle, 'textStyle' ) }
				{ color( __( 'Form Title Color', 'section-collection' ), formTitleStyle, 'formTitleStyle', 'color', 'mt10' ) }
				{ typo( __( 'Form Title Typography', 'section-collection' ), formTitleStyle, 'formTitleStyle' ) }
				{ color( __( 'Fine Print Color', 'section-collection' ), finePrintStyle, 'finePrintStyle', 'color', 'mt10' ) }
				{ color( __( 'Privacy Link Color', 'section-collection' ), finePrintStyle, 'finePrintStyle', 'linkColor' ) }
				{ typo( __( 'Fine Print Typography', 'section-collection' ), finePrintStyle, 'finePrintStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Contact Details', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Icon Color', 'section-collection' ), infoItemStyle, 'infoItemStyle', 'iconColor' ) }
				{ color( __( 'Icon Background', 'section-collection' ), infoItemStyle, 'infoItemStyle', 'iconBg' ) }
				{ unit( __( 'Icon Size', 'section-collection' ), infoItemStyle, 'infoItemStyle', 'iconSize' ) }
				{ color( __( 'Label Color', 'section-collection' ), infoItemStyle, 'infoItemStyle', 'labelColor', 'mt10' ) }
				{ typo( __( 'Label Typography', 'section-collection' ), infoItemStyle, 'infoItemStyle', 'labelTypo' ) }
				{ color( __( 'Value Color', 'section-collection' ), infoItemStyle, 'infoItemStyle', 'valueColor', 'mt10' ) }
				{ typo( __( 'Value Typography', 'section-collection' ), infoItemStyle, 'infoItemStyle', 'valueTypo' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Social Links', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Icon Color', 'section-collection' ), socialStyle, 'socialStyle', 'color' ) }
				{ color( __( 'Background', 'section-collection' ), socialStyle, 'socialStyle', 'bg' ) }
				{ color( __( 'Hover Icon Color', 'section-collection' ), socialStyle, 'socialStyle', 'hoverColor' ) }
				{ color( __( 'Hover Background', 'section-collection' ), socialStyle, 'socialStyle', 'hoverBg' ) }
				{ unit( __( 'Size', 'section-collection' ), socialStyle, 'socialStyle', 'size' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Field Labels', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Label Color', 'section-collection' ), labelStyle, 'labelStyle', 'color' ) }
				{ typo( __( 'Label Typography', 'section-collection' ), labelStyle, 'labelStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Input Fields', 'section-collection' ) } initialOpen={ false }>
				<BButtonGroup
					label={ __( 'Input look', 'section-collection' ) }
					value={ inputStyle?.variant || 'box' }
					options={ inputVariantOptions }
					onChange={ set( 'inputStyle', inputStyle )( 'variant' ) }
				/>
				{ color( __( 'Background', 'section-collection' ), inputStyle, 'inputStyle', 'bg', 'mt10' ) }
				{ color( __( 'Text Color', 'section-collection' ), inputStyle, 'inputStyle', 'color' ) }
				{ color( __( 'Placeholder Color', 'section-collection' ), inputStyle, 'inputStyle', 'placeholderColor' ) }
				{ color( __( 'Border Color', 'section-collection' ), inputStyle, 'inputStyle', 'borderColor' ) }
				{ color( __( 'Focus Color', 'section-collection' ), inputStyle, 'inputStyle', 'focusColor' ) }
				{ unit( __( 'Border Width', 'section-collection' ), inputStyle, 'inputStyle', 'borderWidth' ) }
				{ unit( __( 'Field Height', 'section-collection' ), inputStyle, 'inputStyle', 'height' ) }
				{ unit( __( 'Gap Between Fields', 'section-collection' ), inputStyle, 'inputStyle', 'gap' ) }
				{ range( __( 'Corner Radius (px)', 'section-collection' ), inputStyle, 'inputStyle', 'radius' ) }
				{ typo( __( 'Input Typography', 'section-collection' ), inputStyle, 'inputStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Button', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), buttonStyle, 'buttonStyle', 'bg' ) }
				{ color( __( 'Text Color', 'section-collection' ), buttonStyle, 'buttonStyle', 'color' ) }
				{ color( __( 'Hover Background', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverBg' ) }
				{ color( __( 'Hover Text Color', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverColor' ) }
				{ range( __( 'Corner Radius (px)', 'section-collection' ), buttonStyle, 'buttonStyle', 'radius' ) }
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

			<PanelBody className="bPlPanelBody" title={ __( 'Messages', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Success Color', 'section-collection' ), statusStyle, 'statusStyle', 'success' ) }
				{ color( __( 'Success Background', 'section-collection' ), statusStyle, 'statusStyle', 'successBg' ) }
				{ color( __( 'Error Color', 'section-collection' ), statusStyle, 'statusStyle', 'error' ) }
				{ typo( __( 'Message Typography', 'section-collection' ), statusStyle, 'statusStyle' ) }
			</PanelBody>
		</>
	);
};

export default Style;
