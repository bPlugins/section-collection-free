import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	SelectControl,
	TextControl,
	ToggleControl,
	RangeControl,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import { ItemsPanel, Device, Label, BoxControl, BButtonGroup, InlineDetailMediaUpload, Notice } from '../../../../../../../bpl-tools/Components';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	sectionTagOptions,
	menuAlignOptions,
	positionOptions,
	searchModeOptions,
	dropdownAnimationOptions,
	drawerPositionOptions,
	hamburgerOptions,
	topBarAlignOptions,
	styleItems,
} from '../../../../utils/options';
import SocialItemSettings from './SocialItemSettings';
import ContactItemSettings from './ContactItemSettings';
import MenuSourceSelect from './MenuSourceSelect';
import { TopItemSettings, newMenuItem } from './MenuItemSettings';

const NEW_SOCIAL = () => ( { id: genId( 'social' ), platform: 'twitter', url: '', newTab: true } );
const NEW_CONTACT = () => ( { id: genId( 'contact' ), type: 'phone', label: '', url: '' } );

/**
 * Apply a "Choose Style" preset. Overrides every visual attribute the preset
 * defines, ONE LEVEL DEEP, so an object like `brandNameStyle` gets its colour
 * replaced but keeps the typography the author configured. Content (menu
 * items, brand text, CTA text, contact, social) is never part of a preset, so
 * switching styles never discards the author's copy.
 */
function applyStyle( key, attributes, setAttributes ) {
	const preset = styleItems[ key ];
	if ( ! preset ) {
		setAttributes( { themeStyle: updateData( attributes.themeStyle, key, 'theme' ) } );
		return;
	}

	const isPlainObject = ( v ) => v && 'object' === typeof v && ! Array.isArray( v );
	const merged = {};
	Object.keys( preset ).forEach( ( attrKey ) => {
		const presetVal = preset[ attrKey ];
		const currentVal = attributes[ attrKey ];
		merged[ attrKey ] = isPlainObject( presetVal ) && isPlainObject( currentVal ) ? { ...currentVal, ...presetVal } : presetVal;
	} );

	setAttributes( { ...merged, themeStyle: { theme: key } } );
}

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle, sectionTag, ariaLabel, navAriaLabel, content, elements, menuSource, cta, ctaSecondary, search,
		topBar, behavior, drawer, compat, layout, contentMaxWidth, sectionMargin, sectionPadding, logoStyle,
	} = attributes;

	const updateContent = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );
	const updateElements = ( field, value ) => setAttributes( { elements: updateData( elements, value, field ) } );
	const set = ( attr, value, ...path ) => setAttributes( { [ attr ]: updateData( attributes[ attr ], value, ...path ) } );

	const PX = [ { value: 'px', label: 'px', default: 120 } ];
	const topBarSocial = !! elements.isTopBar && !! elements.isTopBarSocial;
	const isCustom = 'wordpress' !== menuSource?.type;
	const isTransparent = !! behavior?.transparent?.enabled;
	const isFixed = 'static' !== behavior?.position;

	return (
		<>
			{ /* ── Layout ─────────────────────────────────────────────── */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Layout', 'section-collection' ) } initialOpen={ true }>
				<SelectControl
					label={ __( 'Choose Style', 'section-collection' ) }
					value={ themeStyle?.theme }
					options={ themeStyleOptions }
					onChange={ ( v ) => applyStyle( v, attributes, setAttributes ) }
				/>
				<SelectControl
					className="mt10"
					label={ __( 'Section HTML tag', 'section-collection' ) }
					value={ sectionTag }
					options={ sectionTagOptions }
					onChange={ ( v ) => setAttributes( { sectionTag: v } ) }
					help={ __( 'Inside a template part or another header, the block automatically renders as a div so the page keeps a single banner landmark.', 'section-collection' ) }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Header height', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl value={ layout?.height?.[ device ] || '' } onChange={ ( v ) => set( 'layout', v, 'height', device ) } />

				<BButtonGroup
					className="mt10"
					label={ __( 'Menu alignment', 'section-collection' ) }
					value={ layout?.menuAlign }
					options={ menuAlignOptions }
					onChange={ ( v ) => set( 'layout', v, 'menuAlign' ) }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Space between menu items', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl value={ layout?.itemGap?.[ device ] || '' } onChange={ ( v ) => set( 'layout', v, 'itemGap', device ) } />

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Container width', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl value={ contentMaxWidth?.[ device ] || '' } onChange={ ( v ) => set( 'contentMaxWidth', v, device ) } />

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Section margin', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<BoxControl values={ sectionMargin?.[ device ] } onChange={ ( v ) => set( 'sectionMargin', v, device ) } />

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Section padding', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<BoxControl values={ sectionPadding?.[ device ] } onChange={ ( v ) => set( 'sectionPadding', v, device ) } />

				<TextControl
					className="mt10"
					label={ __( 'Menu aria-label', 'section-collection' ) }
					value={ navAriaLabel }
					onChange={ ( v ) => setAttributes( { navAriaLabel: v } ) }
				/>
				<TextControl
					className="mt10"
					label={ __( 'Accessible label (aria-label)', 'section-collection' ) }
					value={ ariaLabel }
					onChange={ ( v ) => setAttributes( { ariaLabel: v } ) }
				/>
				<ToggleControl
					className="mt10"
					label={ __( 'Skip to content link', 'section-collection' ) }
					checked={ !! elements.isSkipLink }
					onChange={ ( v ) => updateElements( 'isSkipLink', v ) }
					help={ __( 'A link that appears on keyboard focus and jumps past the menu. Hidden automatically when the page has no main area.', 'section-collection' ) }
				/>
				{ elements.isSkipLink && (
					<TextControl
						label={ __( 'Skip link text', 'section-collection' ) }
						value={ content.skipLinkLabel }
						onChange={ ( v ) => updateContent( 'skipLinkLabel', v ) }
					/>
				) }
			</PanelBody>

			{ /* ── Brand & Logo ───────────────────────────────────────── */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Brand & Logo', 'section-collection' ) } initialOpen={ false }>
				<ToggleControl label={ __( 'Show logo', 'section-collection' ) } checked={ elements.isLogo } onChange={ ( v ) => updateElements( 'isLogo', v ) } />
				{ elements.isLogo && (
					<>
						<InlineDetailMediaUpload
							className="mt10"
							label={ __( 'Logo image', 'section-collection' ) }
							value={ content.logo || {} }
							onChange={ ( v ) => updateContent( 'logo', v || {} ) }
						/>
						<InlineDetailMediaUpload
							className="mt10"
							label={ __( 'Logo after scroll (optional)', 'section-collection' ) }
							value={ content.logoScrolled || {} }
							onChange={ ( v ) => updateContent( 'logoScrolled', v || {} ) }
						/>
						<p className="bpsc-hm-help">{ __( 'Shown once the header is sticky / scrolled (and in the mobile drawer). Leave empty to keep the normal logo. Handy for a white logo over a hero and a dark one afterwards.', 'section-collection' ) }</p>
						<PanelRow className="mt10 mb5">
							<Label className="mt0">{ __( 'Logo width', 'section-collection' ) }</Label>
							<Device />
						</PanelRow>
						<UnitControl
							value={ logoStyle?.width?.[ device ] || '' }
							units={ PX }
							min={ 0 }
							placeholder={ __( 'Auto', 'section-collection' ) }
							onChange={ ( v ) => set( 'logoStyle', v, 'width', device ) }
						/>
						<PanelRow className="mt10 mb5">
							<Label className="mt0">{ __( 'Logo height', 'section-collection' ) }</Label>
							<Device />
						</PanelRow>
						<UnitControl
							value={ logoStyle?.height?.[ device ] || '' }
							units={ PX }
							min={ 0 }
							placeholder={ __( 'Auto', 'section-collection' ) }
							onChange={ ( v ) => set( 'logoStyle', v, 'height', device ) }
						/>
						<ToggleControl
							className="mt10"
							label={ __( 'Show the small logo mark when there is no image', 'section-collection' ) }
							checked={ !! elements.isLogoMark }
							onChange={ ( v ) => updateElements( 'isLogoMark', v ) }
						/>
						{ elements.isLogoMark && ! content.logo?.url && (
							<UnitControl
								className="mt10"
								label={ __( 'Logo mark size', 'section-collection' ) }
								value={ logoStyle?.markSize }
								units={ PX }
								onChange={ ( v ) => set( 'logoStyle', v, 'markSize' ) }
							/>
						) }
					</>
				) }
				<ToggleControl
					className="mt10"
					label={ __( 'Use site title and logo from WordPress when empty', 'section-collection' ) }
					checked={ !! content.useSiteIdentity }
					onChange={ ( v ) => updateContent( 'useSiteIdentity', v ) }
				/>
				<ToggleControl className="mt10" label={ __( 'Show brand name', 'section-collection' ) } checked={ elements.isBrandName } onChange={ ( v ) => updateElements( 'isBrandName', v ) } />
				{ elements.isBrandName && (
					<>
						<TextControl className="mt5" label={ __( 'Brand name', 'section-collection' ) } value={ content.brandName } onChange={ ( v ) => updateContent( 'brandName', v ) } />
						<ToggleControl className="mt10" label={ __( 'Show tagline', 'section-collection' ) } checked={ elements.isTagline } onChange={ ( v ) => updateElements( 'isTagline', v ) } />
						{ elements.isTagline && <TextControl className="mt5" label={ __( 'Tagline', 'section-collection' ) } value={ content.tagline } onChange={ ( v ) => updateContent( 'tagline', v ) } /> }
					</>
				) }
				<TextControl
					className="mt10"
					label={ __( 'Logo link (optional)', 'section-collection' ) }
					placeholder={ __( 'Defaults to the site home page', 'section-collection' ) }
					value={ content.logoUrl }
					onChange={ ( v ) => updateContent( 'logoUrl', v ) }
				/>
			</PanelBody>

			{ /* ── Menu ───────────────────────────────────────────────── */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Menu', 'section-collection' ) } initialOpen={ false }>
				<ToggleControl label={ __( 'Show menu', 'section-collection' ) } checked={ elements.isMenu } onChange={ ( v ) => updateElements( 'isMenu', v ) } />
				{ elements.isMenu && (
					<>
						<BButtonGroup
							className="mt10"
							label={ __( 'Menu source', 'section-collection' ) }
							value={ menuSource?.type || 'custom' }
							options={ [
								{ label: __( 'Custom links', 'section-collection' ), value: 'custom' },
								{ label: __( 'WordPress menu', 'section-collection' ), value: 'wordpress' },
							] }
							onChange={ ( v ) => set( 'menuSource', v, 'type' ) }
						/>
						{ isCustom ? (
							<>
								<Notice className="mt10" status="info">
									{ __( 'Items can have a dropdown (2 levels with fly-outs) or a mega panel with 2 to 4 columns. Switch to "WordPress menu" to keep one menu for header and footer.', 'section-collection' ) }
								</Notice>
								<ItemsPanel
									className="mt10"
									attributes={ attributes }
									setAttributes={ setAttributes }
									arrKey="menuItems"
									newItem={ newMenuItem() }
									ItemSettings={ TopItemSettings }
									itemLabel={ __( 'Menu item', 'section-collection' ) }
									title="label"
									design="sortable"
									minItem={ 0 }
								/>
							</>
						) : (
							<MenuSourceSelect menuId={ menuSource?.menuId } onChange={ ( v ) => set( 'menuSource', v, 'menuId' ) } />
						) }
					</>
				) }
			</PanelBody>

			{ /* ── Buttons ────────────────────────────────────────────── */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Buttons', 'section-collection' ) } initialOpen={ false }>
				<ToggleControl label={ __( 'Show primary button', 'section-collection' ) } checked={ elements.isCta } onChange={ ( v ) => updateElements( 'isCta', v ) } />
				{ elements.isCta && (
					<>
						<TextControl className="mt10" label={ __( 'Button text', 'section-collection' ) } value={ cta?.text } onChange={ ( v ) => set( 'cta', v, 'text' ) } />
						<TextControl className="mt10" label={ __( 'Button URL', 'section-collection' ) } placeholder="https://..." value={ cta?.url } onChange={ ( v ) => set( 'cta', v, 'url' ) } />
						<ToggleControl className="mt10" label={ __( 'Open in new tab', 'section-collection' ) } checked={ !! cta?.newTab } onChange={ ( v ) => set( 'cta', v, 'newTab' ) } />
					</>
				) }
				<ToggleControl className="mt15" label={ __( 'Show secondary button', 'section-collection' ) } checked={ elements.isCtaSecondary } onChange={ ( v ) => updateElements( 'isCtaSecondary', v ) } />
				{ elements.isCtaSecondary && (
					<>
						<TextControl className="mt10" label={ __( 'Secondary text', 'section-collection' ) } value={ ctaSecondary?.text } onChange={ ( v ) => set( 'ctaSecondary', v, 'text' ) } />
						<TextControl className="mt10" label={ __( 'Secondary URL', 'section-collection' ) } placeholder="https://..." value={ ctaSecondary?.url } onChange={ ( v ) => set( 'ctaSecondary', v, 'url' ) } />
						<ToggleControl className="mt10" label={ __( 'Open in new tab', 'section-collection' ) } checked={ !! ctaSecondary?.newTab } onChange={ ( v ) => set( 'ctaSecondary', v, 'newTab' ) } />
					</>
				) }
			</PanelBody>

			{ /* ── Search ─────────────────────────────────────────────── */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Search', 'section-collection' ) } initialOpen={ false }>
				<ToggleControl label={ __( 'Show search', 'section-collection' ) } checked={ elements.isSearch } onChange={ ( v ) => updateElements( 'isSearch', v ) } />
				{ elements.isSearch && (
					<>
						<SelectControl className="mt10" label={ __( 'Search style', 'section-collection' ) } value={ search?.mode } options={ searchModeOptions } onChange={ ( v ) => set( 'search', v, 'mode' ) } />
						<TextControl className="mt10" label={ __( 'Placeholder', 'section-collection' ) } value={ content.searchPlaceholder } onChange={ ( v ) => updateContent( 'searchPlaceholder', v ) } />
						<TextControl className="mt10" label={ __( 'Label (button and screen reader)', 'section-collection' ) } value={ content.searchLabel } onChange={ ( v ) => updateContent( 'searchLabel', v ) } />
						<TextControl
							className="mt10"
							label={ __( 'Limit to post type (optional)', 'section-collection' ) }
							placeholder="post"
							help={ __( 'Slug such as post, page or product. Leave empty to search everything.', 'section-collection' ) }
							value={ search?.postType }
							onChange={ ( v ) => set( 'search', v.replace( /[^a-z0-9_-]/gi, '' ), 'postType' ) }
						/>
					</>
				) }
			</PanelBody>

			{ /* ── Top bar ────────────────────────────────────────────── */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Top Bar', 'section-collection' ) } initialOpen={ false }>
				<ToggleControl label={ __( 'Show top bar', 'section-collection' ) } checked={ elements.isTopBar } onChange={ ( v ) => updateElements( 'isTopBar', v ) } />
				{ elements.isTopBar && (
					<>
						<SelectControl className="mt10" label={ __( 'Alignment', 'section-collection' ) } value={ topBar?.align } options={ topBarAlignOptions } onChange={ ( v ) => set( 'topBar', v, 'align' ) } />

						<ToggleControl className="mt10" label={ __( 'Show contact items', 'section-collection' ) } checked={ elements.isTopBarContact } onChange={ ( v ) => updateElements( 'isTopBarContact', v ) } />
						{ elements.isTopBarContact && (
							<ItemsPanel
								className="mt10"
								value={ topBar?.contact || [] }
								onChange={ ( v ) => set( 'topBar', v, 'contact' ) }
								newItem={ NEW_CONTACT() }
								ItemSettings={ ContactItemSettings }
								itemLabel={ __( 'Contact item', 'section-collection' ) }
								title="label"
								design="sortable"
								minItem={ 0 }
							/>
						) }

						<ToggleControl className="mt15" label={ __( 'Show social links', 'section-collection' ) } checked={ elements.isTopBarSocial } onChange={ ( v ) => updateElements( 'isTopBarSocial', v ) } />

						<ToggleControl className="mt15" label={ __( 'Show announcement', 'section-collection' ) } checked={ elements.isAnnouncement } onChange={ ( v ) => updateElements( 'isAnnouncement', v ) } />
						{ elements.isAnnouncement && (
							<>
								<TextControl className="mt10" label={ __( 'Text', 'section-collection' ) } value={ topBar?.announcement?.text } onChange={ ( v ) => set( 'topBar', v, 'announcement', 'text' ) } />
								<TextControl className="mt10" label={ __( 'Link text', 'section-collection' ) } value={ topBar?.announcement?.linkText } onChange={ ( v ) => set( 'topBar', v, 'announcement', 'linkText' ) } />
								<TextControl className="mt10" label={ __( 'Link URL', 'section-collection' ) } placeholder="https://..." value={ topBar?.announcement?.linkUrl } onChange={ ( v ) => set( 'topBar', v, 'announcement', 'linkUrl' ) } />
								<ToggleControl className="mt10" label={ __( 'Let visitors dismiss it', 'section-collection' ) } checked={ !! topBar?.announcement?.dismissible } onChange={ ( v ) => set( 'topBar', v, 'announcement', 'dismissible' ) } />
								<TextControl
									className="mt10"
									label={ __( 'Dismiss key', 'section-collection' ) }
									help={ __( 'Change it (v2, v3...) to show a dismissed announcement again.', 'section-collection' ) }
									value={ topBar?.announcement?.dismissKey }
									onChange={ ( v ) => set( 'topBar', v.replace( /[^a-z0-9_-]/gi, '' ), 'announcement', 'dismissKey' ) }
								/>
							</>
						) }
					</>
				) }
			</PanelBody>

			{ /* ── Social links (shared by top bar and drawer) ────────── */ }
			{ ( topBarSocial || elements.isDrawerSocial ) && (
			<PanelBody className="bPlPanelBody" title={ __( 'Social Links', 'section-collection' ) } initialOpen={ false }>
				<ToggleControl
					label={ __( 'Show social links on mobile', 'section-collection' ) }
					checked={ false !== elements.isSocialMobile }
					onChange={ ( v ) => updateElements( 'isSocialMobile', v ) }
					help={ __( 'On phones and tablets the links appear in the mobile drawer and, when the top bar is on, in the top bar (unless it shows an announcement).', 'section-collection' ) }
				/>
				<ItemsPanel
					className="mt10"
					attributes={ attributes }
					setAttributes={ setAttributes }
					arrKey="social"
					newItem={ NEW_SOCIAL() }
					ItemSettings={ SocialItemSettings }
					itemLabel={ __( 'Social link', 'section-collection' ) }
					design="sortable"
					minItem={ 0 }
				/>
			</PanelBody>
			) }

			{ /* ── Behavior ───────────────────────────────────────────── */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Behavior', 'section-collection' ) } initialOpen={ false }>
				<SelectControl
					label={ __( 'Position', 'section-collection' ) }
					value={ behavior?.position }
					options={ positionOptions }
					onChange={ ( v ) => set( 'behavior', v, 'position' ) }
					help={ __( 'Sticky and scroll effects run on the front end. Use the preview menu in the block toolbar to see each state here.', 'section-collection' ) }
				/>
				{ isFixed && (
					<>
						<UnitControl className="mt10" label={ __( 'Offset from top', 'section-collection' ) } value={ behavior?.offsetTop } onChange={ ( v ) => set( 'behavior', v, 'offsetTop' ) } />
						<RangeControl className="mt10" label={ __( 'Stacking order (z-index)', 'section-collection' ) } value={ behavior?.zIndex } min={ 1 } max={ 99999 } onChange={ ( v ) => set( 'behavior', v, 'zIndex' ) } />
						<ToggleControl
							className="mt10"
							label={ __( 'Shrink when scrolled', 'section-collection' ) }
							checked={ !! behavior?.shrink?.enabled }
							onChange={ ( v ) => set( 'behavior', v, 'shrink', 'enabled' ) }
						/>
						{ behavior?.shrink?.enabled && (
							<>
								<UnitControl className="mt10" label={ __( 'Shrunk height', 'section-collection' ) } value={ behavior?.shrink?.height } onChange={ ( v ) => set( 'behavior', v, 'shrink', 'height' ) } />
								<RangeControl
									className="mt10"
									label={ __( 'Logo scale when shrunk', 'section-collection' ) }
									value={ behavior?.shrink?.logoScale }
									min={ 0.6 }
									max={ 1 }
									step={ 0.01 }
									onChange={ ( v ) => set( 'behavior', v, 'shrink', 'logoScale' ) }
								/>
							</>
						) }
						<ToggleControl
							className="mt10"
							label={ __( 'Scroll padding for anchor links', 'section-collection' ) }
							checked={ false !== behavior?.scrollPaddingTop }
							onChange={ ( v ) => set( 'behavior', v, 'scrollPaddingTop' ) }
							help={ __( 'Keeps #anchor targets from hiding under the header.', 'section-collection' ) }
						/>
					</>
				) }

				<ToggleControl
					className="mt15"
					label={ __( 'Transparent over the hero', 'section-collection' ) }
					checked={ isTransparent }
					onChange={ ( v ) => set( 'behavior', v, 'transparent', 'enabled' ) }
					help={ __( 'The header floats on top of the next block and becomes solid after scrolling. Best as the first block on the page.', 'section-collection' ) }
				/>
				{ isTransparent && (
					<>
						<RangeControl
							className="mt10"
							label={ __( 'Turn solid after scrolling (px)', 'section-collection' ) }
							value={ behavior?.transparent?.scrollThreshold }
							min={ 1 }
							max={ 400 }
							onChange={ ( v ) => set( 'behavior', v, 'transparent', 'scrollThreshold' ) }
						/>
						<ToggleControl
							className="mt10"
							label={ __( 'Reserve space under the header', 'section-collection' ) }
							checked={ !! behavior?.transparent?.spacer }
							onChange={ ( v ) => set( 'behavior', v, 'transparent', 'spacer' ) }
							help={ __( 'Pushes the next block down so it is not covered.', 'section-collection' ) }
						/>
					</>
				) }

				<BButtonGroup
					className="mt15"
					label={ __( 'Open dropdowns on', 'section-collection' ) }
					value={ behavior?.openOn }
					options={ [
						{ label: __( 'Hover', 'section-collection' ), value: 'hover' },
						{ label: __( 'Click', 'section-collection' ), value: 'click' },
					] }
					onChange={ ( v ) => set( 'behavior', v, 'openOn' ) }
				/>
				{ 'hover' === behavior?.openOn && (
					<>
						<RangeControl
							className="mt10"
							label={ __( 'Hover delay before opening (ms)', 'section-collection' ) }
							value={ behavior?.hoverIntentMs ?? 130 }
							min={ 0 }
							max={ 500 }
							step={ 10 }
							onChange={ ( v ) => set( 'behavior', v, 'hoverIntentMs' ) }
						/>
						<RangeControl
							className="mt10"
							label={ __( 'Delay before closing (ms)', 'section-collection' ) }
							value={ behavior?.closeDelayMs ?? 280 }
							min={ 0 }
							max={ 800 }
							step={ 10 }
							onChange={ ( v ) => set( 'behavior', v, 'closeDelayMs' ) }
							help={ __( 'Lets the pointer travel diagonally into the panel without it closing.', 'section-collection' ) }
						/>
					</>
				) }
				<SelectControl className="mt10" label={ __( 'Dropdown animation', 'section-collection' ) } value={ behavior?.dropdownAnimation } options={ dropdownAnimationOptions } onChange={ ( v ) => set( 'behavior', v, 'dropdownAnimation' ) } />
				<ToggleControl
					className="mt10"
					label={ __( 'Highlight the section in view (scroll-spy)', 'section-collection' ) }
					checked={ !! behavior?.scrollSpy }
					onChange={ ( v ) => set( 'behavior', v, 'scrollSpy' ) }
					help={ __( 'For one-page sites with #anchor menu links. The current page is always highlighted automatically.', 'section-collection' ) }
				/>
			</PanelBody>

			{ /* ── Mobile menu ────────────────────────────────────────── */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Mobile Menu', 'section-collection' ) } initialOpen={ false }>
				<RangeControl
					label={ __( 'Switch to the mobile menu at (px)', 'section-collection' ) }
					value={ behavior?.mobileBreakpoint }
					min={ 480 }
					max={ 1400 }
					step={ 10 }
					onChange={ ( v ) => set( 'behavior', v, 'mobileBreakpoint' ) }
				/>
				<BButtonGroup className="mt10" label={ __( 'Drawer position', 'section-collection' ) } value={ drawer?.position } options={ drawerPositionOptions } onChange={ ( v ) => set( 'drawer', v, 'position' ) } />
				{ 'fullscreen' !== drawer?.position && (
					<UnitControl className="mt10" label={ __( 'Drawer width', 'section-collection' ) } value={ drawer?.width } onChange={ ( v ) => set( 'drawer', v, 'width' ) } />
				) }
				<SelectControl className="mt10" label={ __( 'Menu button', 'section-collection' ) } value={ drawer?.hamburger } options={ hamburgerOptions } onChange={ ( v ) => set( 'drawer', v, 'hamburger' ) } />
				<BButtonGroup
					className="mt10"
					label={ __( 'Sub menus', 'section-collection' ) }
					value={ drawer?.submenuMode }
					options={ [
						{ label: __( 'Accordion', 'section-collection' ), value: 'accordion' },
						{ label: __( 'Always open', 'section-collection' ), value: 'expanded' },
					] }
					onChange={ ( v ) => set( 'drawer', v, 'submenuMode' ) }
				/>
				<ToggleControl className="mt10" label={ __( 'Close when a link is tapped', 'section-collection' ) } checked={ false !== drawer?.closeOnLinkClick } onChange={ ( v ) => set( 'drawer', v, 'closeOnLinkClick' ) } />
				<ToggleControl className="mt10" label={ __( 'Close when the backdrop is tapped', 'section-collection' ) } checked={ false !== drawer?.closeOnBackdrop } onChange={ ( v ) => set( 'drawer', v, 'closeOnBackdrop' ) } />
				{ ( elements.isCta || elements.isCtaSecondary ) && <ToggleControl className="mt10" label={ __( 'Show buttons in the drawer', 'section-collection' ) } checked={ elements.isDrawerCta } onChange={ ( v ) => updateElements( 'isDrawerCta', v ) } /> }
				{ elements.isSearch && <ToggleControl className="mt10" label={ __( 'Show search in the drawer', 'section-collection' ) } checked={ elements.isDrawerSearch } onChange={ ( v ) => updateElements( 'isDrawerSearch', v ) } /> }
				<ToggleControl className="mt10" label={ __( 'Show contact items in the drawer', 'section-collection' ) } checked={ elements.isDrawerContact } onChange={ ( v ) => updateElements( 'isDrawerContact', v ) } />
				<ToggleControl className="mt10" label={ __( 'Show social links in the drawer', 'section-collection' ) } checked={ elements.isDrawerSocial } onChange={ ( v ) => updateElements( 'isDrawerSocial', v ) } />
				<TextControl className="mt10" label={ __( 'Menu button label', 'section-collection' ) } value={ content.menuToggleLabel } onChange={ ( v ) => updateContent( 'menuToggleLabel', v ) } />
				<TextControl className="mt10" label={ __( 'Close button label', 'section-collection' ) } value={ content.closeLabel } onChange={ ( v ) => updateContent( 'closeLabel', v ) } />
				<TextControl className="mt10" label={ __( 'Drawer heading (screen readers)', 'section-collection' ) } value={ content.drawerHeading } onChange={ ( v ) => updateContent( 'drawerHeading', v ) } />
			</PanelBody>

			{ /* ── Compatibility ──────────────────────────────────────── */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Compatibility', 'section-collection' ) } initialOpen={ false }>
				<ToggleControl
					label={ __( 'Hide my theme header', 'section-collection' ) }
					checked={ !! compat?.hideThemeHeader }
					onChange={ ( v ) => set( 'compat', v, 'hideThemeHeader' ) }
					help={ __( 'Classic themes print their own header, so you would see two. This hides it on pages that use this block, and it can never hide this header itself or the template part that contains it.', 'section-collection' ) }
				/>
				{ compat?.hideThemeHeader && (
					<TextControl
						className="mt10"
						label={ __( 'Theme header selector', 'section-collection' ) }
						help={ __( 'CSS selector(s) of the theme header, comma separated.', 'section-collection' ) }
						value={ compat?.themeHeaderSelector }
						onChange={ ( v ) => set( 'compat', v, 'themeHeaderSelector' ) }
					/>
				) }
			</PanelBody>
		</>
	);
};

export default General;
