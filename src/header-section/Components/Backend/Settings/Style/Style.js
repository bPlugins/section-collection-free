import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl, TextControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { Background, BoxControl, ColorControl, Device, Label, ShadowControl, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { indicatorOptions } from '../../../../utils/options';

const Style = ( { attributes, setAttributes, device } ) => {
	const { background, borderBottom, barBlur, sectionRadius, sectionShadow, elements, behavior } = attributes;
	const isFixed = 'static' !== behavior?.position;

	// Small helpers (plain functions that RETURN JSX, so controls are not remounted on every render).
	const set = ( attr, value, ...path ) => setAttributes( { [ attr ]: updateData( attributes[ attr ], value, ...path ) } );
	const color = ( label, attr, key, cls = '' ) => (
		<ColorControl className={ cls } label={ label } value={ attributes[ attr ]?.[ key ] } onChange={ ( v ) => set( attr, v, key ) } />
	);
	const unit = ( label, attr, key ) => (
		<UnitControl className="mt10" label={ label } value={ attributes[ attr ]?.[ key ] } onChange={ ( v ) => set( attr, v, key ) } />
	);
	// Background object with a fallback to the old plain colour field (pages saved before the object existed).
	const bgField = ( label, attr, colorAttr, colorKey, withImage = false ) => (
		<Background
			className="mt10"
			label={ label }
			isImage={ withImage }
			value={ attributes[ attr ]?.type ? attributes[ attr ] : { type: 'solid', color: attributes[ colorAttr ]?.[ colorKey ] || '' } }
			onChange={ ( v ) => setAttributes( { [ attr ]: v } ) }
		/>
	);
	const typo = ( label, attr ) => <Typography label={ label } value={ attributes[ attr ]?.typo } onChange={ ( v ) => set( attr, v, 'typo' ) } />;
	const padding = ( label, attr ) => (
		<>
			<PanelRow className="mt10 mb5">
				<Label className="mt0">{ label }</Label>
				<Device />
			</PanelRow>
			<BoxControl values={ attributes[ attr ]?.padding?.[ device ] } onChange={ ( v ) => set( attr, v, 'padding', device ) } />
		</>
	);

	return (
		<>
			{ /* ── Bar ──────────────────────────────────────────────── */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Bar', 'section-collection' ) } initialOpen={ true }>
				<Background label={ __( 'Background', 'section-collection' ) } value={ background } onChange={ ( v ) => setAttributes( { background: v } ) } />
				<UnitControl className="mt10" label={ __( 'Frosted blur', 'section-collection' ) } value={ barBlur } onChange={ ( v ) => setAttributes( { barBlur: v } ) } />
				<UnitControl className="mt10" label={ __( 'Bottom border width', 'section-collection' ) } value={ borderBottom?.width } onChange={ ( v ) => set( 'borderBottom', v, 'width' ) } />
				{ color( __( 'Border color', 'section-collection' ), 'borderBottom', 'color', 'mt10' ) }
				<RangeControl
					className="mt10"
					label={ __( 'Corner radius (px)', 'section-collection' ) }
					value={ sectionRadius }
					onChange={ ( v ) => setAttributes( { sectionRadius: v } ) }
					min={ 0 }
					max={ 999 }
				/>
				<ShadowControl className="mt10" label={ __( 'Shadow', 'section-collection' ) } value={ sectionShadow } onChange={ ( v ) => setAttributes( { sectionShadow: v } ) } />
			</PanelBody>

			{ /* ── Sticky and transparent states ────────────────────── */ }
			{ ( isFixed || behavior?.transparent?.enabled ) && (
			<PanelBody className="bPlPanelBody" title={ __( 'Sticky State (after scrolling)', 'section-collection' ) } initialOpen={ false }>
				{ bgField( __( 'Background', 'section-collection' ), 'stickyBackground', 'stickyStyle', 'bg', true ) }
				{ unit( __( 'Frosted blur', 'section-collection' ), 'stickyStyle', 'blur' ) }
				{ color( __( 'Border color', 'section-collection' ), 'stickyStyle', 'borderColor', 'mt10' ) }
				<TextControl
					className="mt10"
					label={ __( 'Shadow (CSS box-shadow)', 'section-collection' ) }
					value={ attributes.stickyStyle?.shadow }
					onChange={ ( v ) => set( 'stickyStyle', v, 'shadow' ) }
				/>
			</PanelBody>
			) }

			{ behavior?.transparent?.enabled && (
			<PanelBody className="bPlPanelBody" title={ __( 'Transparent State (over the hero)', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Text color', 'section-collection' ), 'transparentStyle', 'textColor' ) }
				{ color( __( 'Hover / active color', 'section-collection' ), 'transparentStyle', 'hoverColor' ) }
				{ color( __( 'Border color', 'section-collection' ), 'transparentStyle', 'borderColor' ) }
				{ color( __( 'Button background', 'section-collection' ), 'transparentStyle', 'ctaBg' ) }
				{ color( __( 'Button text', 'section-collection' ), 'transparentStyle', 'ctaText' ) }
			</PanelBody>
			) }

			{ /* ── Brand ────────────────────────────────────────────── */ }
			{ elements.isBrandName && (
			<PanelBody className="bPlPanelBody" title={ __( 'Brand', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Brand name color', 'section-collection' ), 'brandNameStyle', 'color' ) }
				{ typo( __( 'Brand name typography', 'section-collection' ), 'brandNameStyle' ) }
				{ elements.isTagline && color( __( 'Tagline color', 'section-collection' ), 'taglineStyle', 'color', 'mt10' ) }
				{ elements.isTagline && typo( __( 'Tagline typography', 'section-collection' ), 'taglineStyle' ) }
			</PanelBody>
			) }

			{ /* ── Menu links ───────────────────────────────────────── */ }
			{ elements.isMenu && (
			<PanelBody className="bPlPanelBody" title={ __( 'Menu Links', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Link color', 'section-collection' ), 'menuLinkStyle', 'color' ) }
				{ color( __( 'Hover color', 'section-collection' ), 'menuLinkStyle', 'hoverColor' ) }
				{ color( __( 'Active page color', 'section-collection' ), 'menuLinkStyle', 'activeColor' ) }
				{ color( __( 'Hover background', 'section-collection' ), 'menuLinkStyle', 'hoverBg' ) }
				{ color( __( 'Active background', 'section-collection' ), 'menuLinkStyle', 'activeBg' ) }
				<SelectControl
					className="mt10"
					label={ __( 'Active indicator', 'section-collection' ) }
					value={ attributes.menuLinkStyle?.indicator }
					options={ indicatorOptions }
					onChange={ ( v ) => set( 'menuLinkStyle', v, 'indicator' ) }
				/>
				{ color( __( 'Indicator color', 'section-collection' ), 'menuLinkStyle', 'indicatorColor', 'mt10' ) }
				{ unit( __( 'Indicator thickness', 'section-collection' ), 'menuLinkStyle', 'indicatorThickness' ) }
				{ unit( __( 'Link corner radius', 'section-collection' ), 'menuLinkStyle', 'borderRadius' ) }
				{ padding( __( 'Link padding', 'section-collection' ), 'menuLinkStyle' ) }
				{ typo( __( 'Link typography', 'section-collection' ), 'menuLinkStyle' ) }
			</PanelBody>
			) }

			{ /* ── Dropdown and mega ────────────────────────────────── */ }
			{ elements.isMenu && (
			<PanelBody className="bPlPanelBody" title={ __( 'Dropdown & Mega Panel', 'section-collection' ) } initialOpen={ false }>
				{ bgField( __( 'Background', 'section-collection' ), 'submenuBackground', 'submenuStyle', 'bg' ) }
				{ color( __( 'Border color', 'section-collection' ), 'submenuStyle', 'borderColor' ) }
				{ unit( __( 'Dropdown min width', 'section-collection' ), 'submenuStyle', 'width' ) }
				{ unit( __( 'Corner radius', 'section-collection' ), 'submenuStyle', 'borderRadius' ) }
				<TextControl
					className="mt10"
					label={ __( 'Shadow (CSS box-shadow)', 'section-collection' ) }
					value={ attributes.submenuStyle?.shadow }
					onChange={ ( v ) => set( 'submenuStyle', v, 'shadow' ) }
				/>
				{ color( __( 'Item color', 'section-collection' ), 'submenuStyle', 'itemColor', 'mt10' ) }
				{ color( __( 'Item hover color', 'section-collection' ), 'submenuStyle', 'itemHoverColor' ) }
				{ color( __( 'Item hover background', 'section-collection' ), 'submenuStyle', 'itemHoverBg' ) }
				{ color( __( 'Description color', 'section-collection' ), 'submenuStyle', 'descColor' ) }
				{ color( __( 'Column heading color', 'section-collection' ), 'submenuStyle', 'headingColor' ) }
				{ color( __( 'Badge background', 'section-collection' ), 'submenuStyle', 'badgeBg' ) }
				{ color( __( 'Badge text', 'section-collection' ), 'submenuStyle', 'badgeText' ) }
				{ color( __( 'Featured card background', 'section-collection' ), 'submenuStyle', 'featuredBg' ) }
				{ color( __( 'Featured card text', 'section-collection' ), 'submenuStyle', 'featuredText' ) }
				{ typo( __( 'Item typography', 'section-collection' ), 'submenuStyle' ) }
			</PanelBody>
			) }

			{ /* ── Buttons ──────────────────────────────────────────── */ }
			{ elements.isCta && (
			<PanelBody className="bPlPanelBody" title={ __( 'Primary Button', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), 'ctaStyle', 'backgroundColor' ) }
				{ color( __( 'Text color', 'section-collection' ), 'ctaStyle', 'textColor' ) }
				{ color( __( 'Hover background', 'section-collection' ), 'ctaStyle', 'hoverBackgroundColor' ) }
				{ color( __( 'Hover text color', 'section-collection' ), 'ctaStyle', 'hoverTextColor' ) }
				{ color( __( 'Border color', 'section-collection' ), 'ctaStyle', 'borderColor' ) }
				{ unit( __( 'Corner radius', 'section-collection' ), 'ctaStyle', 'borderRadius' ) }
				{ padding( __( 'Padding', 'section-collection' ), 'ctaStyle' ) }
				{ typo( __( 'Typography', 'section-collection' ), 'ctaStyle' ) }
			</PanelBody>
			) }

			{ elements.isCtaSecondary && (
			<PanelBody className="bPlPanelBody" title={ __( 'Secondary Button', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Background', 'section-collection' ), 'ctaSecondaryStyle', 'backgroundColor' ) }
				{ color( __( 'Text color', 'section-collection' ), 'ctaSecondaryStyle', 'textColor' ) }
				{ color( __( 'Hover background', 'section-collection' ), 'ctaSecondaryStyle', 'hoverBackgroundColor' ) }
				{ color( __( 'Hover text color', 'section-collection' ), 'ctaSecondaryStyle', 'hoverTextColor' ) }
				{ color( __( 'Border color', 'section-collection' ), 'ctaSecondaryStyle', 'borderColor' ) }
				{ unit( __( 'Corner radius', 'section-collection' ), 'ctaSecondaryStyle', 'borderRadius' ) }
				{ padding( __( 'Padding', 'section-collection' ), 'ctaSecondaryStyle' ) }
				{ typo( __( 'Typography', 'section-collection' ), 'ctaSecondaryStyle' ) }
			</PanelBody>
			) }

			{ /* ── Search ───────────────────────────────────────────── */ }
			{ elements.isSearch && (
			<PanelBody className="bPlPanelBody" title={ __( 'Search', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Icon color', 'section-collection' ), 'searchStyle', 'iconColor' ) }
				{ color( __( 'Icon hover color', 'section-collection' ), 'searchStyle', 'hoverIconColor' ) }
				{ color( __( 'Icon background', 'section-collection' ), 'searchStyle', 'iconBg' ) }
				{ color( __( 'Icon hover background', 'section-collection' ), 'searchStyle', 'hoverIconBg' ) }
				{ unit( __( 'Icon size', 'section-collection' ), 'searchStyle', 'size' ) }
				{ color( __( 'Panel background', 'section-collection' ), 'searchStyle', 'panelBg', 'mt10' ) }
				{ color( __( 'Field background', 'section-collection' ), 'searchStyle', 'inputBg' ) }
				{ color( __( 'Field text color', 'section-collection' ), 'searchStyle', 'inputColor' ) }
				{ color( __( 'Field border color', 'section-collection' ), 'searchStyle', 'inputBorder' ) }
				{ color( __( 'Field focus border color', 'section-collection' ), 'searchStyle', 'focusBorder' ) }
			</PanelBody>
			) }

			{ /* ── Mobile ───────────────────────────────────────────── */ }
			{ elements.isMenu && (
			<PanelBody className="bPlPanelBody" title={ __( 'Mobile Menu', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Menu button icon color', 'section-collection' ), 'hamburgerStyle', 'color' ) }
				{ color( __( 'Menu button background', 'section-collection' ), 'hamburgerStyle', 'bg' ) }
				{ color( __( 'Menu button hover background', 'section-collection' ), 'hamburgerStyle', 'hoverBg' ) }
				{ unit( __( 'Menu button size', 'section-collection' ), 'hamburgerStyle', 'size' ) }
				{ unit( __( 'Menu button corner radius', 'section-collection' ), 'hamburgerStyle', 'borderRadius' ) }
				{ bgField( __( 'Drawer background', 'section-collection' ), 'drawerBackground', 'drawerStyle', 'bg' ) }
				{ color( __( 'Drawer text color', 'section-collection' ), 'drawerStyle', 'textColor' ) }
				{ color( __( 'Drawer dimmed text', 'section-collection' ), 'drawerStyle', 'dimColor' ) }
				{ color( __( 'Drawer dividers', 'section-collection' ), 'drawerStyle', 'dividerColor' ) }
				{ color( __( 'Backdrop color', 'section-collection' ), 'drawerStyle', 'scrim' ) }
				{ color( __( 'Close button background', 'section-collection' ), 'drawerStyle', 'closeBg' ) }
				{ color( __( 'Close button icon', 'section-collection' ), 'drawerStyle', 'closeColor' ) }
				<RangeControl
					className="mt10"
					label={ __( 'Drawer corner radius (px)', 'section-collection' ) }
					value={ attributes.drawerStyle?.radius }
					min={ 0 }
					max={ 48 }
					onChange={ ( v ) => set( 'drawerStyle', v, 'radius' ) }
				/>
			</PanelBody>
			) }

			{ /* ── Top bar ──────────────────────────────────────────── */ }
			{ elements.isTopBar && (
			<PanelBody className="bPlPanelBody" title={ __( 'Top Bar', 'section-collection' ) } initialOpen={ false }>
				{ bgField( __( 'Background', 'section-collection' ), 'topBarBackground', 'topBarStyle', 'bg' ) }
				{ color( __( 'Text color', 'section-collection' ), 'topBarStyle', 'textColor' ) }
				{ color( __( 'Dimmed text color', 'section-collection' ), 'topBarStyle', 'dimColor' ) }
				{ color( __( 'Icon / accent color', 'section-collection' ), 'topBarStyle', 'iconColor' ) }
				{ color( __( 'Hover color', 'section-collection' ), 'topBarStyle', 'hoverColor' ) }
				{ color( __( 'Divider color', 'section-collection' ), 'topBarStyle', 'borderColor' ) }
				{ unit( __( 'Social icon size', 'section-collection' ), 'topBarStyle', 'socialSize' ) }
				{ typo( __( 'Typography', 'section-collection' ), 'topBarStyle' ) }
			</PanelBody>
			) }

			{ /* ── Focus ────────────────────────────────────────────── */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Keyboard Focus Ring', 'section-collection' ) } initialOpen={ false }>
				{ color( __( 'Ring color', 'section-collection' ), 'focusStyle', 'ringColor' ) }
				{ unit( __( 'Ring width', 'section-collection' ), 'focusStyle', 'ringWidth' ) }
				{ unit( __( 'Ring offset', 'section-collection' ), 'focusStyle', 'ringOffset' ) }
			</PanelBody>
		</>
	);
};

export default Style;
