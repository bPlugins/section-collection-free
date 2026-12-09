import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl, TextControl, TextareaControl, ToggleControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { BButtonGroup, Device, Label } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { getCols } from '../../../../utils/vars';
import ImageItems from './ImageItems';
import {
	themeStyleOptions,
	layoutTypeOptions,
	ratioOptions,
	imageSizeOptions,
	sectionTagOptions,
	headingTagOptions,
	headAlignOptions,
	clickActionOptions,
	styleItems,
} from '../../../../utils/options';

/**
 * Apply a "Choose Style" preset. Overrides every visual attribute the preset
 * defines, ONE LEVEL DEEP: an object attribute like `layout` gets its `type`
 * / `columns` replaced but keeps any other keys (image size, max width…).
 * The author's images (`items`), text (`content`) and toggles (`elements`)
 * are never part of a preset, so switching styles never discards them.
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
	const { themeStyle, sectionTag, ariaLabel, items, layout, elements, content, lightbox } = attributes;

	const type = layout?.type || 'grid';
	const cols = getCols( layout );
	const colKey = { desktop: 'd', tablet: 't', mobile: 'm' }[ device ] || 'd';
	const updateContent = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );
	const updateElements = ( field, value ) => setAttributes( { elements: updateData( elements, value, field ) } );
	const updateLayout = ( field, value ) => setAttributes( { layout: updateData( layout, value, field ) } );
	const updateLightbox = ( field, value ) => setAttributes( { lightbox: updateData( lightbox, value, field ) } );

	const toggle = ( label, key, help ) => (
		<ToggleControl className="mt10" label={ label } help={ help } checked={ !! elements?.[ key ] } onChange={ ( v ) => updateElements( key, v ) } __nextHasNoMarginBottom />
	);

	return (
		<>
			<PanelBody className="bPlPanelBody" title={ __( 'Gallery Styles', 'section-collection' ) } initialOpen={ true }>
				<SelectControl
					label={ __( 'Choose Style', 'section-collection' ) }
					value={ themeStyle?.theme }
					options={ themeStyleOptions }
					onChange={ ( v ) => applyStyle( v, attributes, setAttributes ) }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Layout', 'section-collection' ) } initialOpen={ false }>
				<SelectControl label={ __( 'Layout', 'section-collection' ) } value={ type } options={ layoutTypeOptions } onChange={ ( v ) => updateLayout( 'type', v ) } />

				{ 'justified' !== type && (
					<>
						<PanelRow className="mt10 mb5">
							<Label className="mt0">{ __( 'Columns', 'section-collection' ) }</Label>
							<Device />
						</PanelRow>
						<RangeControl
							value={ cols[ colKey ] }
							onChange={ ( v ) => updateLayout( 'columns', updateData( layout?.columns || {}, v, device ) ) }
							min={ 'featured' === type && 'mobile' !== device ? 2 : 1 }
							max={ 'mobile' === device ? 4 : 6 }
						/>
					</>
				) }

				{ 'justified' === type && (
					<>
						<PanelRow className="mt10 mb5">
							<Label className="mt0">{ __( 'Row height (px)', 'section-collection' ) }</Label>
							<Device />
						</PanelRow>
						<RangeControl
							value={ layout?.rowHeight?.[ device ] ?? 260 }
							onChange={ ( v ) => updateLayout( 'rowHeight', updateData( layout?.rowHeight || {}, v, device ) ) }
							min={ 80 }
							max={ 500 }
						/>
					</>
				) }

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Gap between images', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl value={ layout?.gap?.[ device ] || '' } onChange={ ( v ) => updateLayout( 'gap', updateData( layout?.gap || {}, v, device ) ) } />

				{ [ 'grid', 'featured' ].includes( type ) && (
					<BButtonGroup label={ __( 'Image ratio', 'section-collection' ) } value={ layout?.ratio || '4/3' } options={ ratioOptions } onChange={ ( v ) => updateLayout( 'ratio', v ) } />
				) }
				{ [ 'masonry', 'justified' ].includes( type ) && (
					<p className="bpsc-gl-help">{ __( 'Masonry and Justified show every image uncropped, at its own shape.', 'section-collection' ) }</p>
				) }

				<SelectControl
					label={ __( 'Image size', 'section-collection' ) }
					value={ layout?.imageSize || 'large' }
					options={ imageSizeOptions }
					onChange={ ( v ) => updateLayout( 'imageSize', v ) }
					help={ __( 'The file loaded in the gallery. The lightbox always opens the full image.', 'section-collection' ) }
				/>

				<BButtonGroup label={ __( 'Header alignment', 'section-collection' ) } value={ layout?.headAlign || 'center' } options={ headAlignOptions } onChange={ ( v ) => updateLayout( 'headAlign', v ) } />

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Content max width', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl value={ layout?.contentMaxWidth?.[ device ] || '' } onChange={ ( v ) => updateLayout( 'contentMaxWidth', updateData( layout?.contentMaxWidth || {}, v, device ) ) } />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Images', 'section-collection' ) } initialOpen={ false }>
				<ImageItems items={ items } onChange={ ( v ) => setAttributes( { items: v } ) } clickAction={ content?.clickAction } />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Header', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show eyebrow', 'section-collection' ), 'isEyebrow' ) }
				<TextControl label={ __( 'Eyebrow text', 'section-collection' ) } value={ content?.eyebrow || '' } onChange={ ( v ) => updateContent( 'eyebrow', v ) } />
				{ toggle( __( 'Show heading', 'section-collection' ), 'isHeading' ) }
				<TextControl label={ __( 'Heading', 'section-collection' ) } value={ content?.heading || '' } onChange={ ( v ) => updateContent( 'heading', v ) } />
				<BButtonGroup label={ __( 'Heading tag', 'section-collection' ) } value={ content?.headingTag || 'h2' } options={ headingTagOptions } onChange={ ( v ) => updateContent( 'headingTag', v ) } />
				{ toggle( __( 'Show description', 'section-collection' ), 'isDesc' ) }
				<TextareaControl label={ __( 'Description', 'section-collection' ) } value={ content?.desc || '' } onChange={ ( v ) => updateContent( 'desc', v ) } rows={ 3 } />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Captions & Click', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show captions', 'section-collection' ), 'isCaption', __( 'Where captions appear is set in Style → Images.', 'section-collection' ) ) }
				<BButtonGroup
					label={ __( 'When an image is clicked', 'section-collection' ) }
					value={ content?.clickAction || 'lightbox' }
					options={ clickActionOptions }
					onChange={ ( v ) => updateContent( 'clickAction', v ) }
				/>
				{ 'lightbox' === ( content?.clickAction || 'lightbox' ) && (
					<>
						<ToggleControl
							label={ __( 'Captions in the lightbox', 'section-collection' ) }
							checked={ false !== lightbox?.isCaption }
							onChange={ ( v ) => updateLightbox( 'isCaption', v ) }
							__nextHasNoMarginBottom
						/>
						<ToggleControl
							label={ __( 'Image counter in the lightbox', 'section-collection' ) }
							help={ __( 'Visitors can use the arrow keys, swipe on phones and close with Esc.', 'section-collection' ) }
							checked={ false !== lightbox?.isCounter }
							onChange={ ( v ) => updateLightbox( 'isCounter', v ) }
							__nextHasNoMarginBottom
						/>
					</>
				) }
				{ 'link' === content?.clickAction && (
					<>
						<p className="bpsc-gl-help">{ __( 'Set each image\'s link in the Images panel. Images without a link are not clickable.', 'section-collection' ) }</p>
						<ToggleControl
							label={ __( 'Open links in a new tab', 'section-collection' ) }
							checked={ !! content?.linkNewTab }
							onChange={ ( v ) => updateContent( 'linkNewTab', v ) }
							__nextHasNoMarginBottom
						/>
					</>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Filter Tabs', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show filter tabs', 'section-collection' ), 'isFilter', __( 'One tab per category. Give your images a category in the Images panel.', 'section-collection' ) ) }
				{ elements?.isFilter && <TextControl label={ __( '"All" tab text', 'section-collection' ) } value={ content?.allLabel || '' } onChange={ ( v ) => updateContent( 'allLabel', v ) } /> }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Load More', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show a "Load more" button', 'section-collection' ), 'isLoadMore', __( 'Shows the first images and adds more with each click.', 'section-collection' ) ) }
				{ elements?.isLoadMore && (
					<>
						<RangeControl label={ __( 'Images per click', 'section-collection' ) } value={ content?.perPage ?? 6 } onChange={ ( v ) => updateContent( 'perPage', v ) } min={ 1 } max={ 30 } />
						<TextControl label={ __( 'Button text', 'section-collection' ) } value={ content?.loadMoreText || '' } onChange={ ( v ) => updateContent( 'loadMoreText', v ) } />
					</>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'More Options', 'section-collection' ) } initialOpen={ false }>
				<SelectControl label={ __( 'Section HTML tag', 'section-collection' ) } value={ sectionTag } options={ sectionTagOptions } onChange={ ( v ) => setAttributes( { sectionTag: v } ) } />
				<TextControl label={ __( 'Accessible label (aria-label)', 'section-collection' ) } value={ ariaLabel || '' } onChange={ ( v ) => setAttributes( { ariaLabel: v } ) } />
			</PanelBody>
		</>
	);
};

export default General;
