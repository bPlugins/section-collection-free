import { __ } from '@wordpress/i18n';
import { PanelBody, RangeControl, Flex, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { Background, BoxControl, ColorControl, Device, Label, ShadowControl, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';

const Style = ( { attributes, setAttributes, device } ) => {
	const {
		background,
		sectionRadius,
		sectionShadow,
		logoStyle,
		brandNameStyle,
		taglineStyle,
		headingStyle,
		subheadingStyle,
		ctaStyle,
		columnHeadingStyle,
		linkStyle,
		socialIconStyle,
		legalLinkStyle,
		bottomBarStyle,
		backToTopStyle,
	} = attributes;

	return (
		<>
			{ /* ── Section — background/radius/shadow live on the full-width
			     band, never the constrained container. ────────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section', 'section-collection' ) }
				initialOpen={ true }
			>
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

			{ /* ── Brand ──────────────────────────────────────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Brand', 'section-collection' ) }
				initialOpen={ false }
			>
				<UnitControl
					label={ __( 'Logo max width', 'section-collection' ) }
					value={ logoStyle?.maxWidth }
					onChange={ ( v ) => setAttributes( { logoStyle: updateData( logoStyle, v, 'maxWidth' ) } ) }
				/>
				<UnitControl
					className="mt10"
					label={ __( 'Logo max height', 'section-collection' ) }
					value={ logoStyle?.maxHeight }
					onChange={ ( v ) => setAttributes( { logoStyle: updateData( logoStyle, v, 'maxHeight' ) } ) }
				/>

				<ColorControl
					className="mt10"
					label={ __( 'Brand Name Color', 'section-collection' ) }
					value={ brandNameStyle?.color }
					onChange={ ( v ) => setAttributes( { brandNameStyle: updateData( brandNameStyle, v, 'color' ) } ) }
				/>
				<Typography
					label={ __( 'Brand Name Typography', 'section-collection' ) }
					value={ brandNameStyle?.typo }
					onChange={ ( v ) => setAttributes( { brandNameStyle: updateData( brandNameStyle, v, 'typo' ) } ) }
				/>

				<ColorControl
					className="mt10"
					label={ __( 'Tagline Color', 'section-collection' ) }
					value={ taglineStyle?.color }
					onChange={ ( v ) => setAttributes( { taglineStyle: updateData( taglineStyle, v, 'color' ) } ) }
				/>
				<Typography
					label={ __( 'Tagline Typography', 'section-collection' ) }
					value={ taglineStyle?.typo }
					onChange={ ( v ) => setAttributes( { taglineStyle: updateData( taglineStyle, v, 'typo' ) } ) }
				/>
			</PanelBody>

			{ /* ── Heading / CTA (styles 3 & 4) ──────────────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Heading & CTA', 'section-collection' ) }
				initialOpen={ false }
			>
				<ColorControl
					label={ __( 'Heading Color', 'section-collection' ) }
					value={ headingStyle?.color }
					onChange={ ( v ) => setAttributes( { headingStyle: updateData( headingStyle, v, 'color' ) } ) }
				/>
				<Typography
					label={ __( 'Heading Typography', 'section-collection' ) }
					value={ headingStyle?.typo }
					onChange={ ( v ) => setAttributes( { headingStyle: updateData( headingStyle, v, 'typo' ) } ) }
				/>

				<ColorControl
					className="mt10"
					label={ __( 'Sub-heading Color', 'section-collection' ) }
					value={ subheadingStyle?.color }
					onChange={ ( v ) => setAttributes( { subheadingStyle: updateData( subheadingStyle, v, 'color' ) } ) }
				/>
				<Typography
					label={ __( 'Sub-heading Typography', 'section-collection' ) }
					value={ subheadingStyle?.typo }
					onChange={ ( v ) => setAttributes( { subheadingStyle: updateData( subheadingStyle, v, 'typo' ) } ) }
				/>

				<ColorControl
					className="mt10"
					label={ __( 'CTA Background', 'section-collection' ) }
					value={ ctaStyle?.backgroundColor }
					onChange={ ( v ) => setAttributes( { ctaStyle: updateData( ctaStyle, v, 'backgroundColor' ) } ) }
				/>
				<ColorControl
					label={ __( 'CTA Text Color', 'section-collection' ) }
					value={ ctaStyle?.textColor }
					onChange={ ( v ) => setAttributes( { ctaStyle: updateData( ctaStyle, v, 'textColor' ) } ) }
				/>
				<ColorControl
					label={ __( 'CTA Hover Background', 'section-collection' ) }
					value={ ctaStyle?.hoverBackgroundColor }
					onChange={ ( v ) => setAttributes( { ctaStyle: updateData( ctaStyle, v, 'hoverBackgroundColor' ) } ) }
				/>
				<ColorControl
					label={ __( 'CTA Hover Text Color', 'section-collection' ) }
					value={ ctaStyle?.hoverTextColor }
					onChange={ ( v ) => setAttributes( { ctaStyle: updateData( ctaStyle, v, 'hoverTextColor' ) } ) }
				/>
				<Typography
					label={ __( 'CTA Typography', 'section-collection' ) }
					value={ ctaStyle?.typo }
					onChange={ ( v ) => setAttributes( { ctaStyle: updateData( ctaStyle, v, 'typo' ) } ) }
				/>
				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'CTA Padding', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ ctaStyle?.padding?.[ device ] }
					onChange={ ( v ) => setAttributes( { ctaStyle: updateData( ctaStyle, v, 'padding', device ) } ) }
				/>
			</PanelBody>

			{ /* ── Columns & Links ────────────────────────────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Columns & Links', 'section-collection' ) }
				initialOpen={ false }
			>
				<ColorControl
					label={ __( 'Column Heading Color', 'section-collection' ) }
					value={ columnHeadingStyle?.color }
					onChange={ ( v ) => setAttributes( { columnHeadingStyle: updateData( columnHeadingStyle, v, 'color' ) } ) }
				/>
				<Typography
					label={ __( 'Column Heading Typography', 'section-collection' ) }
					value={ columnHeadingStyle?.typo }
					onChange={ ( v ) => setAttributes( { columnHeadingStyle: updateData( columnHeadingStyle, v, 'typo' ) } ) }
				/>

				<ColorControl
					className="mt10"
					label={ __( 'Link Color', 'section-collection' ) }
					value={ linkStyle?.color }
					onChange={ ( v ) => setAttributes( { linkStyle: updateData( linkStyle, v, 'color' ) } ) }
				/>
				<ColorControl
					label={ __( 'Link Hover Color', 'section-collection' ) }
					value={ linkStyle?.hoverColor }
					onChange={ ( v ) => setAttributes( { linkStyle: updateData( linkStyle, v, 'hoverColor' ) } ) }
				/>
				<Typography
					label={ __( 'Link Typography', 'section-collection' ) }
					value={ linkStyle?.typo }
					onChange={ ( v ) => setAttributes( { linkStyle: updateData( linkStyle, v, 'typo' ) } ) }
				/>
			</PanelBody>

			{ /* ── Social Icons ───────────────────────────────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Social Icons', 'section-collection' ) }
				initialOpen={ false }
			>
				<ColorControl
					label={ __( 'Icon Color', 'section-collection' ) }
					value={ socialIconStyle?.color }
					onChange={ ( v ) => setAttributes( { socialIconStyle: updateData( socialIconStyle, v, 'color' ) } ) }
				/>
				<ColorControl
					label={ __( 'Icon Background', 'section-collection' ) }
					value={ socialIconStyle?.bg }
					onChange={ ( v ) => setAttributes( { socialIconStyle: updateData( socialIconStyle, v, 'bg' ) } ) }
				/>
				<ColorControl
					label={ __( 'Icon Hover Color', 'section-collection' ) }
					value={ socialIconStyle?.hoverColor }
					onChange={ ( v ) => setAttributes( { socialIconStyle: updateData( socialIconStyle, v, 'hoverColor' ) } ) }
				/>
				<ColorControl
					label={ __( 'Icon Hover Background', 'section-collection' ) }
					value={ socialIconStyle?.hoverBg }
					onChange={ ( v ) => setAttributes( { socialIconStyle: updateData( socialIconStyle, v, 'hoverBg' ) } ) }
				/>
				<UnitControl
					className="mt10"
					label={ __( 'Icon Size', 'section-collection' ) }
					value={ socialIconStyle?.size }
					onChange={ ( v ) => setAttributes( { socialIconStyle: updateData( socialIconStyle, v, 'size' ) } ) }
				/>
			</PanelBody>

			{ /* ── Navigation — every visible chrome element the visitor can
			     click: legal links, the bottom-bar divider/copyright text, and
			     the back-to-top button. Grouped per section-settings-panel-
			     conventions. ─────────────────────────────────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Navigation', 'section-collection' ) }
				initialOpen={ false }
			>
				<ColorControl
					label={ __( 'Legal Link Color', 'section-collection' ) }
					value={ legalLinkStyle?.color }
					onChange={ ( v ) => setAttributes( { legalLinkStyle: updateData( legalLinkStyle, v, 'color' ) } ) }
				/>
				<ColorControl
					label={ __( 'Legal Link Hover Color', 'section-collection' ) }
					value={ legalLinkStyle?.hoverColor }
					onChange={ ( v ) => setAttributes( { legalLinkStyle: updateData( legalLinkStyle, v, 'hoverColor' ) } ) }
				/>
				<Typography
					label={ __( 'Legal Link Typography', 'section-collection' ) }
					value={ legalLinkStyle?.typo }
					onChange={ ( v ) => setAttributes( { legalLinkStyle: updateData( legalLinkStyle, v, 'typo' ) } ) }
				/>

				<ColorControl
					className="mt10"
					label={ __( 'Bottom Bar Background', 'section-collection' ) }
					value={ bottomBarStyle?.bg }
					onChange={ ( v ) => setAttributes( { bottomBarStyle: updateData( bottomBarStyle, v, 'bg' ) } ) }
				/>
				<ColorControl
					label={ __( 'Copyright Text Color', 'section-collection' ) }
					value={ bottomBarStyle?.textColor }
					onChange={ ( v ) => setAttributes( { bottomBarStyle: updateData( bottomBarStyle, v, 'textColor' ) } ) }
				/>
				<ColorControl
					label={ __( 'Bottom Bar Divider Color', 'section-collection' ) }
					value={ bottomBarStyle?.borderColor }
					onChange={ ( v ) => setAttributes( { bottomBarStyle: updateData( bottomBarStyle, v, 'borderColor' ) } ) }
				/>
				<Typography
					label={ __( 'Copyright Typography', 'section-collection' ) }
					value={ bottomBarStyle?.typo }
					onChange={ ( v ) => setAttributes( { bottomBarStyle: updateData( bottomBarStyle, v, 'typo' ) } ) }
				/>

				<ColorControl
					className="mt10"
					label={ __( 'Back to Top Background', 'section-collection' ) }
					value={ backToTopStyle?.bg }
					onChange={ ( v ) => setAttributes( { backToTopStyle: updateData( backToTopStyle, v, 'bg' ) } ) }
				/>
				<ColorControl
					label={ __( 'Back to Top Hover Background', 'section-collection' ) }
					value={ backToTopStyle?.hoverBg }
					onChange={ ( v ) => setAttributes( { backToTopStyle: updateData( backToTopStyle, v, 'hoverBg' ) } ) }
				/>
				<ColorControl
					label={ __( 'Back to Top Icon Color', 'section-collection' ) }
					value={ backToTopStyle?.iconColor }
					onChange={ ( v ) => setAttributes( { backToTopStyle: updateData( backToTopStyle, v, 'iconColor' ) } ) }
				/>
				<ColorControl
					label={ __( 'Back to Top Hover Icon Color', 'section-collection' ) }
					value={ backToTopStyle?.hoverIconColor }
					onChange={ ( v ) => setAttributes( { backToTopStyle: updateData( backToTopStyle, v, 'hoverIconColor' ) } ) }
				/>
				<UnitControl
					className="mt10"
					label={ __( 'Back to Top Size', 'section-collection' ) }
					value={ backToTopStyle?.size }
					onChange={ ( v ) => setAttributes( { backToTopStyle: updateData( backToTopStyle, v, 'size' ) } ) }
				/>
			</PanelBody>
		</>
	);
};

export default Style;
