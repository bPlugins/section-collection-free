import { __ } from '@wordpress/i18n';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import {
	PanelBody,
	PanelRow,
	Spinner,
	RangeControl,
	SelectControl,
	TextControl,
	TextareaControl,
	ToggleControl,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import { BButtonGroup, Device, Label, MultiSelectControl } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { toText } from '../../../../utils/products';
import ProductPicker from './ProductPicker';
import {
	themeStyleOptions,
	sectionTagOptions,
	headingTagOptions,
	titleTagOptions,
	sourceOptions,
	orderByOptions,
	imageRatioOptions,
	imageFitOptions,
	imageSizeOptions,
	alignOptions,
	noImageOptions,
	badgeModeOptions,
	styleItems,
} from '../../../../utils/options';

/**
 * Apply a "Choose Style" preset. Overrides every visual attribute the preset
 * defines, ONE LEVEL DEEP: an object attribute like `titleStyle` gets its
 * `color` / `typo` replaced but keeps any other keys. The author's text
 * (`content`), query (`query`) and element toggles are never part of a preset,
 * so switching styles never discards them.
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

/** Direction labels that make sense for the chosen sort. */
const orderOptionsFor = ( orderBy ) => {
	switch ( orderBy ) {
		case 'title':
			return [
				{ label: __( 'A to Z', 'section-collection' ), value: 'asc' },
				{ label: __( 'Z to A', 'section-collection' ), value: 'desc' },
			];
		case 'price':
			return [
				{ label: __( 'Low to high', 'section-collection' ), value: 'asc' },
				{ label: __( 'High to low', 'section-collection' ), value: 'desc' },
			];
		case 'date':
			return [
				{ label: __( 'Newest first', 'section-collection' ), value: 'desc' },
				{ label: __( 'Oldest first', 'section-collection' ), value: 'asc' },
			];
		default:
			return [
				{ label: __( 'High to low', 'section-collection' ), value: 'desc' },
				{ label: __( 'Low to high', 'section-collection' ), value: 'asc' },
			];
	}
};

const General = ( { attributes, setAttributes, device } ) => {
	const { themeStyle, sectionTag, ariaLabel, query, layout, elements, content } = attributes;

	const theme = themeStyle?.theme;
	const updateContent = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );
	const updateElements = ( field, value ) => setAttributes( { elements: updateData( elements, value, field ) } );
	const updateLayout = ( field, value ) => setAttributes( { layout: updateData( layout, value, field ) } );
	const updateQuery = ( field, value ) => setAttributes( { query: updateData( query, value, field ) } );

	const toggle = ( label, key, help ) => (
		<ToggleControl
			className="mt10"
			label={ label }
			help={ help }
			checked={ !! elements?.[ key ] }
			onChange={ ( v ) => updateElements( key, v ) }
			__nextHasNoMarginBottom
		/>
	);

	const source = query?.source || 'latest';
	const fixedOrder = [ 'best_selling', 'top_rated', 'hand_picked' ].includes( source );

	// Product categories (WooCommerce exposes product_cat in the REST API).
	const categories = useSelect(
		( select ) => select( coreStore ).getEntityRecords( 'taxonomy', 'product_cat', { per_page: 100, hide_empty: false } ),
		[]
	);
	const catOptions = ( categories || [] ).map( ( c ) => ( { value: String( c.id ), label: `${ toText( c.name ) } (${ c.count })` } ) );
	const pickedCats = ( query?.categories || [] ).map( String ).filter( ( v ) => catOptions.some( ( o ) => o.value === v ) );

	const btnLink = content?.footButtonUrl || {};

	return (
		<>
			<PanelBody className="bPlPanelBody" title={ __( 'Product Grid Styles', 'section-collection' ) } initialOpen={ true }>
				<SelectControl
					label={ __( 'Choose Style', 'section-collection' ) }
					value={ theme }
					options={ themeStyleOptions }
					onChange={ ( v ) => applyStyle( v, attributes, setAttributes ) }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Layout', 'section-collection' ) } initialOpen={ false }>
				<PanelRow className="mb5">
					<Label className="mt0">{ __( 'Columns', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<RangeControl
					value={ layout?.columns?.[ device ] ?? 4 }
					onChange={ ( v ) => updateLayout( 'columns', updateData( layout?.columns, v, device ) ) }
					min={ 1 }
					max={ 5 }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Gap between cards', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ layout?.gap?.[ device ] || '' }
					onChange={ ( v ) => updateLayout( 'gap', updateData( layout?.gap, v, device ) ) }
				/>

				{ elements?.isImage && (
					<>
						<SelectControl
							className="mt10"
							label={ __( 'Image ratio', 'section-collection' ) }
							value={ layout?.imageRatio || '1/1' }
							options={ imageRatioOptions }
							onChange={ ( v ) => updateLayout( 'imageRatio', v ) }
						/>
						<BButtonGroup
							label={ __( 'Image fit', 'section-collection' ) }
							value={ layout?.imageFit || 'cover' }
							options={ imageFitOptions }
							onChange={ ( v ) => updateLayout( 'imageFit', v ) }
						/>
						<SelectControl
							className="mt10"
							label={ __( 'Image size', 'section-collection' ) }
							value={ layout?.imageSize || 'medium_large' }
							options={ imageSizeOptions }
							onChange={ ( v ) => updateLayout( 'imageSize', v ) }
						/>
					</>
				) }
				<BButtonGroup
					label={ __( 'Header alignment', 'section-collection' ) }
					value={ layout?.headAlign || 'center' }
					options={ alignOptions }
					onChange={ ( v ) => updateLayout( 'headAlign', v ) }
				/>
				<BButtonGroup
					label={ __( 'Card text alignment', 'section-collection' ) }
					value={ layout?.cardAlign || 'left' }
					options={ alignOptions }
					onChange={ ( v ) => updateLayout( 'cardAlign', v ) }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Content max width', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ layout?.contentMaxWidth?.[ device ] || '' }
					onChange={ ( v ) => updateLayout( 'contentMaxWidth', updateData( layout?.contentMaxWidth, v, device ) ) }
				/>

				<ToggleControl
					className="mt10"
					label={ __( 'Equal height cards', 'section-collection' ) }
					help={ __( 'Keeps the price and button at the bottom of every card.', 'section-collection' ) }
					checked={ false !== layout?.equalHeight }
					onChange={ ( v ) => updateLayout( 'equalHeight', v ) }
					__nextHasNoMarginBottom
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Products', 'section-collection' ) } initialOpen={ false }>
				<SelectControl
					label={ __( 'Show', 'section-collection' ) }
					value={ source }
					options={ sourceOptions }
					onChange={ ( v ) => updateQuery( 'source', v ) }
				/>

				{ 'category' === source && (
					<div className="mt10">
						<Label className="mt0">{ __( 'Categories', 'section-collection' ) }</Label>
						{ null === categories || undefined === categories ? (
							<Spinner />
						) : (
							<MultiSelectControl
								value={ pickedCats }
								options={ catOptions }
								limit={ 50 }
								onChange={ ( v ) => updateQuery( 'categories', v.map( Number ) ) }
							/>
						) }
					</div>
				) }

				{ 'hand_picked' === source && (
					<div className="mt10">
						<ProductPicker value={ query?.productIds || [] } onChange={ ( v ) => updateQuery( 'productIds', v ) } />
					</div>
				) }

				{ 'hand_picked' !== source && (
					<RangeControl
						className="mt10"
						label={ __( 'Number of products', 'section-collection' ) }
						value={ query?.count ?? 8 }
						onChange={ ( v ) => updateQuery( 'count', v ) }
						min={ 1 }
						max={ 24 }
					/>
				) }

				{ ! fixedOrder && (
					<>
						<SelectControl
							className="mt10"
							label={ __( 'Order by', 'section-collection' ) }
							value={ query?.orderBy || 'date' }
							options={ orderByOptions }
							onChange={ ( v ) => updateQuery( 'orderBy', v ) }
							help={ 'rand' === query?.orderBy ? __( 'Random order is previewed here. The order changes on each page view of your site.', 'section-collection' ) : '' }
						/>
						{ 'rand' !== query?.orderBy && (
							<BButtonGroup
								label={ __( 'Order', 'section-collection' ) }
								value={ query?.order || 'desc' }
								options={ orderOptionsFor( query?.orderBy ) }
								onChange={ ( v ) => updateQuery( 'order', v ) }
							/>
						) }
					</>
				) }

				<p className="bpsc-pg-help mt10">
					{ __( 'Out-of-stock and hidden products follow your WooCommerce settings.', 'section-collection' ) }
				</p>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Header', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show eyebrow', 'section-collection' ), 'isEyebrow' ) }
				{ elements?.isEyebrow && (
					<TextControl
						className="mt10"
						label={ __( 'Eyebrow text', 'section-collection' ) }
						value={ content?.eyebrow || '' }
						onChange={ ( v ) => updateContent( 'eyebrow', v ) }
					/>
				) }
				{ toggle( __( 'Show heading', 'section-collection' ), 'isHeading' ) }
				{ elements?.isHeading && (
					<>
						<TextControl
							className="mt10"
							label={ __( 'Heading', 'section-collection' ) }
							value={ content?.heading || '' }
							onChange={ ( v ) => updateContent( 'heading', v ) }
						/>
						<BButtonGroup
							label={ __( 'Heading tag', 'section-collection' ) }
							value={ content?.headingTag || 'h2' }
							options={ headingTagOptions }
							onChange={ ( v ) => updateContent( 'headingTag', v ) }
						/>
					</>
				) }
				{ toggle( __( 'Show description', 'section-collection' ), 'isDesc' ) }
				{ elements?.isDesc && (
					<TextareaControl
						className="mt10"
						label={ __( 'Description', 'section-collection' ) }
						value={ content?.desc || '' }
						onChange={ ( v ) => updateContent( 'desc', v ) }
						rows={ 3 }
					/>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Card Elements', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show image', 'section-collection' ), 'isImage' ) }
				{ elements?.isImage && (
					<>
						{ toggle( __( 'Swap to the second image on hover', 'section-collection' ), 'isHoverImage', __( 'Uses the first gallery image of the product.', 'section-collection' ) ) }
						<BButtonGroup
							label={ __( 'Products without an image', 'section-collection' ) }
							value={ content?.noImage || 'placeholder' }
							options={ noImageOptions }
							onChange={ ( v ) => updateContent( 'noImage', v ) }
						/>
					</>
				) }
				{ toggle( __( 'Show sale badge', 'section-collection' ), 'isSaleBadge' ) }
				{ elements?.isSaleBadge && (
					<>
						<BButtonGroup
							label={ __( 'Sale badge shows', 'section-collection' ) }
							value={ content?.saleBadgeMode || 'text' }
							options={ badgeModeOptions }
							onChange={ ( v ) => updateContent( 'saleBadgeMode', v ) }
						/>
						<TextControl
							className="mt10"
							label={ __( 'Sale badge text', 'section-collection' ) }
							value={ content?.saleBadgeText || '' }
							onChange={ ( v ) => updateContent( 'saleBadgeText', v ) }
							help={ 'percent' === content?.saleBadgeMode ? __( 'Percent is shown for simple and external products. Variable and grouped products show this text.', 'section-collection' ) : '' }
						/>
					</>
				) }
				{ toggle( __( 'Show out-of-stock badge', 'section-collection' ), 'isOosBadge' ) }
				{ elements?.isOosBadge && (
					<TextControl
						className="mt10"
						label={ __( 'Out-of-stock badge text', 'section-collection' ) }
						value={ content?.oosBadgeText || '' }
						onChange={ ( v ) => updateContent( 'oosBadgeText', v ) }
					/>
				) }
				{ toggle( __( 'Show category', 'section-collection' ), 'isCategory' ) }
				{ toggle( __( 'Show title', 'section-collection' ), 'isTitle' ) }
				{ elements?.isTitle && (
					<BButtonGroup
						label={ __( 'Title tag', 'section-collection' ) }
						value={ content?.titleTag || 'h3' }
						options={ titleTagOptions }
						onChange={ ( v ) => updateContent( 'titleTag', v ) }
					/>
				) }
				{ toggle( __( 'Show star rating', 'section-collection' ), 'isRating' ) }
				{ elements?.isRating && (
					<ToggleControl
						className="mt10"
						label={ __( 'Show empty stars for unrated products', 'section-collection' ) }
						checked={ !! content?.showEmptyRating }
						onChange={ ( v ) => updateContent( 'showEmptyRating', v ) }
						__nextHasNoMarginBottom
					/>
				) }
				{ toggle( __( 'Show price', 'section-collection' ), 'isPrice' ) }
				{ toggle( __( 'Show short description', 'section-collection' ), 'isExcerpt' ) }
				{ elements?.isExcerpt && (
					<RangeControl
						className="mt10"
						label={ __( 'Description length (words)', 'section-collection' ) }
						value={ content?.excerptWords ?? 15 }
						onChange={ ( v ) => updateContent( 'excerptWords', v ) }
						min={ 5 }
						max={ 40 }
					/>
				) }
				{ toggle( __( 'Show Add to cart button', 'section-collection' ), 'isButton' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Footer Button', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show button below the products', 'section-collection' ), 'isFootButton' ) }
				{ elements?.isFootButton && (
					<>
						<TextControl
							className="mt10"
							label={ __( 'Button text', 'section-collection' ) }
							value={ content?.footButtonText || '' }
							onChange={ ( v ) => updateContent( 'footButtonText', v ) }
						/>
						<TextControl
							className="mt10"
							label={ __( 'Button link', 'section-collection' ) }
							type="url"
							value={ btnLink.url || '' }
							onChange={ ( v ) => updateContent( 'footButtonUrl', { ...btnLink, url: v } ) }
							placeholder="https://"
							help={ __( 'Empty = your shop page.', 'section-collection' ) }
						/>
						<ToggleControl
							className="mt10"
							label={ __( 'Open in a new tab', 'section-collection' ) }
							checked={ !! btnLink.opensInNewTab }
							onChange={ ( v ) => updateContent( 'footButtonUrl', { ...btnLink, opensInNewTab: v } ) }
							__nextHasNoMarginBottom
						/>
					</>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'More Options', 'section-collection' ) } initialOpen={ false }>
				<SelectControl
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
				<TextControl
					className="mt10"
					label={ __( 'Text when there are no products', 'section-collection' ) }
					value={ content?.emptyText || '' }
					onChange={ ( v ) => updateContent( 'emptyText', v ) }
				/>
				<p className="bpsc-pg-help mt10">
					{ __( 'Add to cart works on the live site only. The editor shows a preview.', 'section-collection' ) }
				</p>
			</PanelBody>
		</>
	);
};

export default General;
