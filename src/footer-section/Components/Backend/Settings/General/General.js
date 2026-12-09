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
import { ItemsPanel, Device, Label, BoxControl, InlineDetailMediaUpload } from '../../../../../../../bpl-tools/Components';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	sectionTagOptions,
	backToTopIconOptions,
	backToTopPositionOptions,
	styleItems,
} from '../../../../utils/options';
import ColumnItemSettings from './ColumnItemSettings';
import SocialItemSettings from './SocialItemSettings';
import LegalItemSettings from './LegalItemSettings';

const NEW_COLUMN = () => ( { id: genId( 'col' ), heading: __( 'NEW COLUMN', 'section-collection' ), links: [ { id: genId( 'link' ), label: __( 'New link', 'section-collection' ), url: '#', newTab: false } ] } );
const NEW_SOCIAL = () => ( { id: genId( 'social' ), platform: 'twitter', url: '', newTab: true } );
const NEW_LEGAL = () => ( { id: genId( 'legal' ), label: __( 'New link', 'section-collection' ), url: '#', newTab: false } );

/**
 * Apply a "Choose Style" preset. Overrides every visual attribute the preset
 * defines, ONE LEVEL DEEP — an object attribute like `brandNameStyle` gets its
 * `color` replaced but keeps whatever `typo` the author already configured,
 * rather than a flat `setAttributes( preset )` wiping it back to nothing.
 * Content (columns, social, legalLinks, content text) is left untouched so
 * switching styles never discards the author's copy.
 */
function applyStyle( key, attributes, setAttributes ) {
	const preset = styleItems[ key ];
	if ( ! preset ) {
		setAttributes( { themeStyle: updateData( attributes.themeStyle, key, 'theme' ) } );
		return;
	}

	const merged = {};
	Object.keys( preset ).forEach( ( attrKey ) => {
		const presetVal = preset[ attrKey ];
		const currentVal = attributes[ attrKey ];
		const isPlainObject = ( v ) => v && 'object' === typeof v && ! Array.isArray( v );

		merged[ attrKey ] = isPlainObject( presetVal ) && isPlainObject( currentVal )
			? { ...currentVal, ...presetVal }
			: presetVal;
	} );

	setAttributes( { ...merged, themeStyle: { theme: key } } );
}

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		sectionTag,
		ariaLabel,
		content,
		elements,
		contentMaxWidth,
		sectionMargin,
		sectionPadding,
		cta,
		backToTop,
	} = attributes;

	const { logo, brandName, tagline, copyrightText } = content;

	const updateContent = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );
	const updateElements = ( field, value ) => setAttributes( { elements: updateData( elements, value, field ) } );

	return (
		<>
			{ /* ── Layout — Choose Style + HTML tag, then the heading show/hide
			     pair (the heading/sub-heading TEXT itself is rich text, typed
			     directly on the canvas — see Edit.js), then the settings that
			     define the section's box model. Kept as ONE panel at the top per
			     the section-settings-panel-conventions. ────────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Layout', 'section-collection' ) }
				initialOpen={ true }
			>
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
				/>

				<ToggleControl
					className="mt10"
					label={ __( 'Show CTA heading (style 3 & 4)', 'section-collection' ) }
					checked={ elements.isHeading }
					onChange={ ( v ) => updateElements( 'isHeading', v ) }
					help={ __( 'The heading/sub-heading text is typed directly on the canvas below.', 'section-collection' ) }
				/>
				<ToggleControl
					className="mt10"
					label={ __( 'Show sub-heading', 'section-collection' ) }
					checked={ elements.isSubheading }
					onChange={ ( v ) => updateElements( 'isSubheading', v ) }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Container width', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ contentMaxWidth?.[ device ] || '' }
					onChange={ ( v ) => setAttributes( { contentMaxWidth: updateData( contentMaxWidth, v, device ) } ) }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Section margin', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<BoxControl
					values={ sectionMargin?.[ device ] }
					onChange={ ( v ) => setAttributes( { sectionMargin: updateData( sectionMargin, v, device ) } ) }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Section padding', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<BoxControl
					values={ sectionPadding?.[ device ] }
					onChange={ ( v ) => setAttributes( { sectionPadding: updateData( sectionPadding, v, device ) } ) }
				/>

				<TextControl
					className="mt10"
					label={ __( 'Accessible label (aria-label)', 'section-collection' ) }
					value={ ariaLabel }
					onChange={ ( v ) => setAttributes( { ariaLabel: v } ) }
				/>
			</PanelBody>

			{ /* ── Brand & Logo ──────────────────────────────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Brand & Logo', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Logo', 'section-collection' ) }
					checked={ elements.isLogo }
					onChange={ ( v ) => updateElements( 'isLogo', v ) }
				/>
				{ elements.isLogo && (
					<InlineDetailMediaUpload
						className="mt10"
						label={ __( 'Logo image', 'section-collection' ) }
						value={ logo || {} }
						onChange={ ( v ) => updateContent( 'logo', v || {} ) }
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Brand Name', 'section-collection' ) }
					checked={ elements.isBrandName }
					onChange={ ( v ) => updateElements( 'isBrandName', v ) }
				/>
				{ elements.isBrandName && (
					<TextControl
						className="mt5"
						label={ __( 'Brand Name', 'section-collection' ) }
						value={ brandName }
						onChange={ ( v ) => updateContent( 'brandName', v ) }
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Tagline', 'section-collection' ) }
					checked={ elements.isTagline }
					onChange={ ( v ) => updateElements( 'isTagline', v ) }
				/>
				{ elements.isTagline && (
					<TextControl
						className="mt5"
						label={ __( 'Tagline', 'section-collection' ) }
						value={ tagline }
						onChange={ ( v ) => updateContent( 'tagline', v ) }
					/>
				) }
			</PanelBody>

			{ /* ── Footer CTA (the button inside the heading strip) ─────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Footer CTA', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show CTA Button', 'section-collection' ) }
					checked={ elements.isCta }
					onChange={ ( v ) => updateElements( 'isCta', v ) }
				/>
				{ elements.isCta && (
					<>
						<TextControl
							className="mt10"
							label={ __( 'Button Text', 'section-collection' ) }
							value={ cta?.text }
							onChange={ ( v ) => setAttributes( { cta: updateData( cta, v, 'text' ) } ) }
						/>
						<TextControl
							className="mt10"
							label={ __( 'Button URL', 'section-collection' ) }
							placeholder="https://…"
							value={ cta?.url }
							onChange={ ( v ) => setAttributes( { cta: updateData( cta, v, 'url' ) } ) }
						/>
						<ToggleControl
							className="mt10"
							label={ __( 'Open in new tab', 'section-collection' ) }
							checked={ !! cta?.newTab }
							onChange={ ( v ) => setAttributes( { cta: updateData( cta, v, 'newTab' ) } ) }
						/>
					</>
				) }
			</PanelBody>

			{ /* ── Columns & Links (the nested repeater) ─────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Columns & Links', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Columns', 'section-collection' ) }
					checked={ elements.isColumns }
					onChange={ ( v ) => updateElements( 'isColumns', v ) }
				/>
				{ elements.isColumns && (
					<ItemsPanel
						className="mt10"
						attributes={ attributes }
						setAttributes={ setAttributes }
						arrKey="columns"
						newItem={ NEW_COLUMN() }
						ItemSettings={ ColumnItemSettings }
						itemLabel={ __( 'Column', 'section-collection' ) }
						design="sortable"
					/>
				) }
			</PanelBody>

			{ /* ── Social Links ───────────────────────────────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Social Links', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Social Links', 'section-collection' ) }
					checked={ elements.isSocial }
					onChange={ ( v ) => updateElements( 'isSocial', v ) }
				/>
				{ elements.isSocial && (
					<ItemsPanel
						className="mt10"
						attributes={ attributes }
						setAttributes={ setAttributes }
						arrKey="social"
						newItem={ NEW_SOCIAL() }
						ItemSettings={ SocialItemSettings }
						itemLabel={ __( 'Social Link', 'section-collection' ) }
						design="sortable"
					/>
				) }
			</PanelBody>

			{ /* ── Legal Links (bottom bar) ───────────────────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Legal Links', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Legal Links', 'section-collection' ) }
					checked={ elements.isLegalLinks }
					onChange={ ( v ) => updateElements( 'isLegalLinks', v ) }
				/>
				{ elements.isLegalLinks && (
					<ItemsPanel
						className="mt10"
						attributes={ attributes }
						setAttributes={ setAttributes }
						arrKey="legalLinks"
						newItem={ NEW_LEGAL() }
						ItemSettings={ LegalItemSettings }
						itemLabel={ __( 'Legal Link', 'section-collection' ) }
						design="sortable"
					/>
				) }
			</PanelBody>

			{ /* ── Back to Top (behaviour — colours live in the Style tab) ─ */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Back to Top', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Back to Top Button', 'section-collection' ) }
					checked={ elements.isBackToTop }
					onChange={ ( v ) => updateElements( 'isBackToTop', v ) }
				/>
				{ elements.isBackToTop && (
					<>
						<SelectControl
							className="mt10"
							label={ __( 'Icon', 'section-collection' ) }
							value={ backToTop?.icon }
							options={ backToTopIconOptions }
							onChange={ ( v ) => setAttributes( { backToTop: updateData( backToTop, v, 'icon' ) } ) }
						/>
						<SelectControl
							className="mt10"
							label={ __( 'Position', 'section-collection' ) }
							value={ backToTop?.position }
							options={ backToTopPositionOptions }
							onChange={ ( v ) => setAttributes( { backToTop: updateData( backToTop, v, 'position' ) } ) }
						/>
						<RangeControl
							className="mt10"
							label={ __( 'Show after scrolling (px)', 'section-collection' ) }
							value={ backToTop?.scrollThreshold }
							onChange={ ( v ) => setAttributes( { backToTop: updateData( backToTop, v, 'scrollThreshold' ) } ) }
							min={ 100 }
							max={ 2000 }
							step={ 50 }
							help={ __( 'Front end only — the button always stays visible while editing so it can be seen and styled.', 'section-collection' ) }
						/>
					</>
				) }
			</PanelBody>

			{ /* ── Bottom Bar ─────────────────────────────────────────────── */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Bottom Bar', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Bottom Bar', 'section-collection' ) }
					checked={ elements.isBottomBar }
					onChange={ ( v ) => updateElements( 'isBottomBar', v ) }
				/>
				{ elements.isBottomBar && (
					<>
						<TextControl
							className="mt10"
							label={ __( 'Copyright Text', 'section-collection' ) }
							help={ __( 'Use {year} anywhere you want the current year inserted.', 'section-collection' ) }
							value={ copyrightText }
							onChange={ ( v ) => updateContent( 'copyrightText', v ) }
						/>
						<ToggleControl
							className="mt10"
							label={ __( 'Auto-update {year}', 'section-collection' ) }
							checked={ elements.isAutoYear }
							onChange={ ( v ) => updateElements( 'isAutoYear', v ) }
						/>
					</>
				) }
			</PanelBody>
		</>
	);
};

export default General;
