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
		iconStyle,
		eyebrowStyle,
		headingStyle,
		subheadingStyle,
		finePrintStyle,
		benefitStyle,
		proofStyle,
		inputStyle,
		buttonStyle,
		statusStyle,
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
	const typo = ( label, current, key ) => (
		<Typography label={ label } value={ current?.typo } onChange={ set( key, current )( 'typo' ) } />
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

			<PanelBody className="bPlPanelBody" title={ __( 'Card & Icon', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Card Background', 'section-collection' ), cardStyle, 'cardStyle', 'bg' ) }
				{ color( __( 'Card Border Color', 'section-collection' ), cardStyle, 'cardStyle', 'borderColor' ) }
				<RangeControl
					className="mt10"
					label={ __( 'Card Corner Radius (px)', 'section-collection' ) }
					value={ cardStyle?.radius }
					onChange={ set( 'cardStyle', cardStyle )( 'radius' ) }
					min={ 0 }
					max={ 60 }
				/>
				{ color( __( 'Icon Color', 'section-collection' ), iconStyle, 'iconStyle', 'color', 'mt10' ) }
				{ color( __( 'Icon Background', 'section-collection' ), iconStyle, 'iconStyle', 'bg' ) }
				<UnitControl
					className="mt10"
					label={ __( 'Icon Size', 'section-collection' ) }
					value={ iconStyle?.size }
					onChange={ set( 'iconStyle', iconStyle )( 'size' ) }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Heading & Text', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Eyebrow Color', 'section-collection' ), eyebrowStyle, 'eyebrowStyle', 'color' ) }
				{ typo( __( 'Eyebrow Typography', 'section-collection' ), eyebrowStyle, 'eyebrowStyle' ) }
				{ color( __( 'Heading Color', 'section-collection' ), headingStyle, 'headingStyle', 'color', 'mt10' ) }
				{ typo( __( 'Heading Typography', 'section-collection' ), headingStyle, 'headingStyle' ) }
				{ color( __( 'Sub-heading Color', 'section-collection' ), subheadingStyle, 'subheadingStyle', 'color', 'mt10' ) }
				{ typo( __( 'Sub-heading Typography', 'section-collection' ), subheadingStyle, 'subheadingStyle' ) }
				{ color( __( 'Fine Print Color', 'section-collection' ), finePrintStyle, 'finePrintStyle', 'color', 'mt10' ) }
				{ color( __( 'Privacy Link Color', 'section-collection' ), finePrintStyle, 'finePrintStyle', 'linkColor' ) }
				{ typo( __( 'Fine Print Typography', 'section-collection' ), finePrintStyle, 'finePrintStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Input Field', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), inputStyle, 'inputStyle', 'bg' ) }
				{ color( __( 'Text Color', 'section-collection' ), inputStyle, 'inputStyle', 'color' ) }
				{ color( __( 'Placeholder Color', 'section-collection' ), inputStyle, 'inputStyle', 'placeholderColor' ) }
				{ color( __( 'Border Color', 'section-collection' ), inputStyle, 'inputStyle', 'borderColor' ) }
				{ color( __( 'Focus Color', 'section-collection' ), inputStyle, 'inputStyle', 'focusColor' ) }
				<UnitControl
					className="mt10"
					label={ __( 'Border Width', 'section-collection' ) }
					value={ inputStyle?.borderWidth }
					onChange={ set( 'inputStyle', inputStyle )( 'borderWidth' ) }
				/>
				<UnitControl
					className="mt10"
					label={ __( 'Field & Button Height', 'section-collection' ) }
					value={ inputStyle?.height }
					onChange={ set( 'inputStyle', inputStyle )( 'height' ) }
				/>
				<RangeControl
					className="mt10"
					label={ __( 'Corner Radius (px)', 'section-collection' ) }
					value={ inputStyle?.radius }
					onChange={ set( 'inputStyle', inputStyle )( 'radius' ) }
					min={ 0 }
					max={ 60 }
				/>
				{ typo( __( 'Input Typography', 'section-collection' ), inputStyle, 'inputStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Button', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), buttonStyle, 'buttonStyle', 'bg' ) }
				{ color( __( 'Text Color', 'section-collection' ), buttonStyle, 'buttonStyle', 'color' ) }
				{ color( __( 'Hover Background', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverBg' ) }
				{ color( __( 'Hover Text Color', 'section-collection' ), buttonStyle, 'buttonStyle', 'hoverColor' ) }
				<RangeControl
					className="mt10"
					label={ __( 'Corner Radius (px)', 'section-collection' ) }
					value={ buttonStyle?.radius }
					onChange={ set( 'buttonStyle', buttonStyle )( 'radius' ) }
					min={ 0 }
					max={ 60 }
				/>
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
				{ color( __( 'Error Color', 'section-collection' ), statusStyle, 'statusStyle', 'error' ) }
				{ typo( __( 'Message Typography', 'section-collection' ), statusStyle, 'statusStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Benefits & Social Proof', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Benefit Text Color', 'section-collection' ), benefitStyle, 'benefitStyle', 'color' ) }
				{ color( __( 'Benefit Check Color', 'section-collection' ), benefitStyle, 'benefitStyle', 'iconColor' ) }
				{ typo( __( 'Benefit Typography', 'section-collection' ), benefitStyle, 'benefitStyle' ) }
				{ color( __( 'Proof Text Color', 'section-collection' ), proofStyle, 'proofStyle', 'color', 'mt10' ) }
				{ color( __( 'Avatar Ring Color', 'section-collection' ), proofStyle, 'proofStyle', 'ringColor' ) }
				{ typo( __( 'Proof Typography', 'section-collection' ), proofStyle, 'proofStyle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Image (Style 4)', 'section-collection' ) } initialOpen={ false }>
				<RangeControl
					label={ __( 'Image Corner Radius (px)', 'section-collection' ) }
					value={ imageStyle?.radius }
					onChange={ set( 'imageStyle', imageStyle )( 'radius' ) }
					min={ 0 }
					max={ 60 }
				/>
				<UnitControl
					className="mt10"
					label={ __( 'Image Min Height', 'section-collection' ) }
					value={ imageStyle?.minHeight }
					onChange={ set( 'imageStyle', imageStyle )( 'minHeight' ) }
				/>
			</PanelBody>
		</>
	);
};

export default Style;
