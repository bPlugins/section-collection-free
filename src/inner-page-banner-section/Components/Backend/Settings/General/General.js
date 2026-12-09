import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	RangeControl,
	SelectControl,
	TextControl,
	TextareaControl,
	ToggleControl,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import { BButtonGroup, BoxControl, Device, Label, Notice } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import {
	themeStyleOptions,
	sectionTagOptions,
	titleSourceOptions,
	titleTagOptions,
	descSourceOptions,
	crumbPositionOptions,
	separatorOptions,
	alignOptions,
	vAlignOptions,
	styleItems,
} from '../../../../utils/options';
import { useSelect } from '@wordpress/data';
import BreadcrumbSettings from './BreadcrumbSettings';
import DisplaySettings from './DisplaySettings';
import ButtonSettings from './ButtonSettings';

/**
 * Apply a "Choose Style" preset. Overrides every visual attribute the preset
 * defines, ONE LEVEL DEEP: an object attribute like `titleStyle` gets its
 * `color` / `typo` replaced but keeps any other keys. The author's text
 * (`content`) is never part of a preset, so switching styles never discards it.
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
		elements,
		content,
		layout,
		contentMaxWidth,
		sectionMargin,
		sectionPadding,
	} = attributes;

	const theme = themeStyle?.theme;
	const isTemplate = useSelect( ( select ) => [ 'wp_template', 'wp_template_part' ].includes( select( 'core/editor' )?.getCurrentPostType?.() ), [] );

	const updateContent = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );
	const updateElements = ( field, value ) => setAttributes( { elements: updateData( elements, value, field ) } );
	const updateLayout = ( field, value ) => setAttributes( { layout: updateData( layout, value, field ) } );

	const toggle = ( label, key ) => (
		<ToggleControl
			className="mt10"
			label={ label }
			checked={ !! elements?.[ key ] }
			onChange={ ( v ) => updateElements( key, v ) }
			__nextHasNoMarginBottom
		/>
	);

	return (
		<>
			<PanelBody className="bPlPanelBody" title={ __( 'Banner Styles', 'section-collection' ) } initialOpen={ true }>
				<SelectControl
					label={ __( 'Choose Style', 'section-collection' ) }
					value={ theme }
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
				<TextControl
					className="mt10"
					label={ __( 'Accessible label (aria-label)', 'section-collection' ) }
					value={ ariaLabel || '' }
					onChange={ ( v ) => setAttributes( { ariaLabel: v } ) }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Layout', 'section-collection' ) } initialOpen={ false }>
				<BButtonGroup
					label={ __( 'Alignment', 'section-collection' ) }
					value={ layout?.align || 'center' }
					options={ alignOptions }
					onChange={ ( v ) => updateLayout( 'align', v ) }
				/>
				{ 'split' === attributes.breadcrumb?.position && elements?.isBreadcrumb && (
					<Notice className="mt10" status="info">
						{ __( 'Breadcrumb position "Split" places the title left and the breadcrumb right, so alignment has no effect. Choose "Above" or "Below" in the Breadcrumb panel to center.', 'section-collection' ) }
					</Notice>
				) }
				<BButtonGroup
					label={ __( 'Vertical alignment', 'section-collection' ) }
					value={ layout?.vAlign || 'middle' }
					options={ vAlignOptions }
					onChange={ ( v ) => updateLayout( 'vAlign', v ) }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Minimum height', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ layout?.minHeight?.[ device ] || '' }
					onChange={ ( v ) => updateLayout( 'minHeight', updateData( layout?.minHeight, v, device ) ) }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Content max width', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ contentMaxWidth?.[ device ] || '' }
					onChange={ ( v ) => setAttributes( { contentMaxWidth: updateData( contentMaxWidth, v, device ) } ) }
				/>

				<RangeControl
					className="mt10"
					label={ __( 'Content gap (px)', 'section-collection' ) }
					value={ layout?.contentGap ?? 14 }
					onChange={ ( v ) => updateLayout( 'contentGap', v ) }
					min={ 0 }
					max={ 60 }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Section padding', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<BoxControl
					values={ sectionPadding?.[ device ] }
					onChange={ ( v ) => setAttributes( { sectionPadding: updateData( sectionPadding, v, device ) } ) }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Section margin', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<BoxControl
					values={ sectionMargin?.[ device ] }
					onChange={ ( v ) => setAttributes( { sectionMargin: updateData( sectionMargin, v, device ) } ) }
				/>

				{ 'style-4' === theme && toggle( __( 'Decorative shapes', 'section-collection' ), 'isShapes' ) }
			</PanelBody>

			<DisplaySettings { ...{ attributes, setAttributes } } />

			<PanelBody className="bPlPanelBody" title={ __( 'Title', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show title', 'section-collection' ), 'isTitle' ) }
				<BButtonGroup
					label={ __( 'Title source', 'section-collection' ) }
					value={ content?.titleSource || 'post' }
					options={ titleSourceOptions }
					onChange={ ( v ) => updateContent( 'titleSource', v ) }
				/>
				{ 'post' === ( content?.titleSource || 'post' ) ? (
					<Notice className="mt10" status="info">
						{ __( 'Shows the title of the page, post, category or search being viewed. Edit it in the post title field.', 'section-collection' ) }
					</Notice>
				) : null }
				<TextControl
					className="mt10"
					label={ 'custom' === content?.titleSource ? __( 'Custom title', 'section-collection' ) : __( 'Fallback title', 'section-collection' ) }
					value={ content?.customTitle || '' }
					onChange={ ( v ) => updateContent( 'customTitle', v ) }
				/>
				<BButtonGroup
					label={ __( 'Heading tag', 'section-collection' ) }
					value={ content?.titleTag || 'h1' }
					options={ titleTagOptions }
					onChange={ ( v ) => updateContent( 'titleTag', v ) }
				/>
				<Notice className="mt10" status="info">
					{ __( 'If your theme already prints the page title, hide the theme title or choose H2 so the page has only one H1.', 'section-collection' ) }
				</Notice>
				{ /* These titles only matter where the banner can appear on 404, search and blog pages: whole-site mode or a Site Editor template. */ }
				{ ( 'site' === attributes.display?.scope || isTemplate ) && (
					<>
						<TextControl
							className="mt10"
							label={ __( '404 page title', 'section-collection' ) }
							value={ content?.label404 || '' }
							onChange={ ( v ) => updateContent( 'label404', v ) }
						/>
						<TextControl
							className="mt10"
							label={ __( 'Search results title (%s = search term)', 'section-collection' ) }
							value={ content?.labelSearch || '' }
							onChange={ ( v ) => updateContent( 'labelSearch', v ) }
						/>
						<TextControl
							className="mt10"
							label={ __( 'Blog page title (when no posts page is set)', 'section-collection' ) }
							value={ content?.labelBlog || '' }
							onChange={ ( v ) => updateContent( 'labelBlog', v ) }
						/>
					</>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Eyebrow & Description', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show eyebrow', 'section-collection' ), 'isEyebrow' ) }
				<TextControl
					className="mt10"
					label={ __( 'Eyebrow text', 'section-collection' ) }
					value={ content?.eyebrow || '' }
					onChange={ ( v ) => updateContent( 'eyebrow', v ) }
				/>
				{ toggle( __( 'Show description', 'section-collection' ), 'isDescription' ) }
				<BButtonGroup
					label={ __( 'Description source', 'section-collection' ) }
					value={ content?.descriptionSource || 'custom' }
					options={ descSourceOptions }
					onChange={ ( v ) => updateContent( 'descriptionSource', v ) }
				/>
				{ 'excerpt' !== content?.descriptionSource && (
					<TextareaControl
						className="mt10"
						label={ __( 'Description', 'section-collection' ) }
						value={ content?.description || '' }
						onChange={ ( v ) => updateContent( 'description', v ) }
						rows={ 3 }
					/>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Breadcrumb', 'section-collection' ) } initialOpen={ false }>
				<BreadcrumbSettings
					{ ...{ attributes, setAttributes } }
					toggle={ toggle }
					positionOptions={ crumbPositionOptions }
					separatorOptions={ separatorOptions }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Buttons', 'section-collection' ) } initialOpen={ false }>
				<ButtonSettings { ...{ attributes, setAttributes, toggle } } />
			</PanelBody>

		</>
	);
};

export default General;
