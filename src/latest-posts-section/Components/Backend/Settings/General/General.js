import { adminUrl } from '../../../../../utils/adminUrl';
import { __ } from '@wordpress/i18n';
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
import { BButtonGroup, Device, Label } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import PostItems from '../../Manage/PostItems';
import {
	themeStyleOptions,
	sectionTagOptions,
	headingTagOptions,
	titleTagOptions,
	orderByOptions,
	imageRatioOptions,
	imageSizeOptions,
	headAlignOptions,
	noImageOptions,
	styleItems,
} from '../../../../utils/options';

/**
 * Apply a "Choose Style" preset. Overrides every visual attribute the preset
 * defines, ONE LEVEL DEEP: an object attribute like `titleStyle` gets its
 * `color` / `typo` replaced but keeps any other keys. The author's text
 * (`content`) and query (`query`) are never part of a preset, so switching
 * styles never discards them.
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

const General = ( { attributes, setAttributes, device, manage } ) => {
	const { themeStyle, sectionTag, ariaLabel, query, layout, elements, content } = attributes;

	const theme = themeStyle?.theme;
	const updateContent = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );
	const updateElements = ( field, value ) => setAttributes( { elements: updateData( elements, value, field ) } );
	const updateLayout = ( field, value ) => setAttributes( { layout: updateData( layout, value, field ) } );
	const updateQuery = ( field, value ) => setAttributes( { query: updateData( query, value, field ) } );

	const toggle = ( label, key ) => (
		<ToggleControl
			className="mt10"
			label={ label }
			checked={ !! elements?.[ key ] }
			onChange={ ( v ) => updateElements( key, v ) }
			__nextHasNoMarginBottom
		/>
	);

	const isTitleSort = 'title' === query?.orderBy;
	const orderOptions = isTitleSort
		? [
			{ label: __( 'A to Z', 'section-collection' ), value: 'asc' },
			{ label: __( 'Z to A', 'section-collection' ), value: 'desc' },
		]
		: [
			{ label: __( 'Newest first', 'section-collection' ), value: 'desc' },
			{ label: __( 'Oldest first', 'section-collection' ), value: 'asc' },
		];

	const btnLink = content?.buttonUrl || {};

	return (
		<>
			<PanelBody className="bPlPanelBody" title={ __( 'Blog Posts Styles', 'section-collection' ) } initialOpen={ true }>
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
					value={ layout?.columns?.[ device ] ?? 3 }
					onChange={ ( v ) => updateLayout( 'columns', updateData( layout?.columns, v, device ) ) }
					min={ 1 }
					max={ 4 }
				/>

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Gap between cards', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ layout?.gap?.[ device ] || '' }
					onChange={ ( v ) => updateLayout( 'gap', updateData( layout?.gap, v, device ) ) }
				/>

				<BButtonGroup
					label={ __( 'Image ratio', 'section-collection' ) }
					value={ layout?.imageRatio || '16/10' }
					options={ imageRatioOptions }
					onChange={ ( v ) => updateLayout( 'imageRatio', v ) }
				/>
				<SelectControl
					className="mt10"
					label={ __( 'Image size', 'section-collection' ) }
					value={ layout?.imageSize || 'medium_large' }
					options={ imageSizeOptions }
					onChange={ ( v ) => updateLayout( 'imageSize', v ) }
				/>
				<BButtonGroup
					label={ __( 'Header alignment', 'section-collection' ) }
					value={ layout?.headAlign || 'center' }
					options={ headAlignOptions }
					onChange={ ( v ) => updateLayout( 'headAlign', v ) }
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
					help={ __( 'Keeps the author, date and read more link at the bottom of every card.', 'section-collection' ) }
					checked={ false !== layout?.equalHeight }
					onChange={ ( v ) => updateLayout( 'equalHeight', v ) }
					__nextHasNoMarginBottom
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Query', 'section-collection' ) } initialOpen={ false }>
				<RangeControl
					label={ __( 'Number of posts', 'section-collection' ) }
					value={ query?.count ?? 6 }
					onChange={ ( v ) => updateQuery( 'count', v ) }
					min={ 1 }
					max={ 24 }
				/>
				<SelectControl
					className="mt10"
					label={ __( 'Order by', 'section-collection' ) }
					value={ query?.orderBy || 'date' }
					options={ orderByOptions }
					onChange={ ( v ) => updateQuery( 'orderBy', v ) }
					help={ [ 'comment_count', 'rand' ].includes( query?.orderBy ) ? __( 'The editor preview shows the newest posts. Your site uses this order.', 'section-collection' ) : '' }
				/>
				{ 'rand' !== query?.orderBy && (
					<BButtonGroup
						label={ __( 'Order', 'section-collection' ) }
						value={ query?.order || 'desc' }
						options={ orderOptions }
						onChange={ ( v ) => updateQuery( 'order', v ) }
					/>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Manage Posts', 'section-collection' ) } initialOpen={ false }>
				<p className="bpsc-lp-manage-help">
					{ __( 'The posts shown in this section. Changes are saved to your posts straight away: Save updates a post, the copy icon duplicates it as a draft, and × moves it to the Trash.', 'section-collection' ) }
				</p>
				{ manage?.isLoading ? <Spinner /> : <PostItems posts={ manage?.posts || [] } manage={ manage } /> }
				<p className="bpsc-lp-manage-links">
					<a href={ adminUrl( 'edit.php' ) } target="_blank" rel="noopener noreferrer">
						{ __( 'All posts', 'section-collection' ) }
					</a>
					{ ' · ' }
					<a href={ adminUrl( 'edit.php?post_status=trash&post_type=post' ) } target="_blank" rel="noopener noreferrer">
						{ __( 'Trash', 'section-collection' ) }
					</a>
				</p>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Header', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show eyebrow', 'section-collection' ), 'isEyebrow' ) }
				<TextControl
					className="mt10"
					label={ __( 'Eyebrow text', 'section-collection' ) }
					value={ content?.eyebrow || '' }
					onChange={ ( v ) => updateContent( 'eyebrow', v ) }
				/>
				{ toggle( __( 'Show heading', 'section-collection' ), 'isHeading' ) }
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
				{ toggle( __( 'Show description', 'section-collection' ), 'isDesc' ) }
				<TextareaControl
					className="mt10"
					label={ __( 'Description', 'section-collection' ) }
					value={ content?.desc || '' }
					onChange={ ( v ) => updateContent( 'desc', v ) }
					rows={ 3 }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Card Elements', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show image', 'section-collection' ), 'isImage' ) }
				{ elements?.isImage && (
					<BButtonGroup
						label={ __( 'Posts without an image', 'section-collection' ) }
						value={ content?.noImage || 'placeholder' }
						options={ noImageOptions }
						onChange={ ( v ) => updateContent( 'noImage', v ) }
					/>
				) }
				{ toggle( __( 'Show category', 'section-collection' ), 'isCategory' ) }
				{ toggle( __( 'Show title', 'section-collection' ), 'isTitle' ) }
				<BButtonGroup
					label={ __( 'Title tag', 'section-collection' ) }
					value={ content?.titleTag || 'h3' }
					options={ titleTagOptions }
					onChange={ ( v ) => updateContent( 'titleTag', v ) }
				/>
				{ toggle( __( 'Show excerpt', 'section-collection' ), 'isExcerpt' ) }
				{ elements?.isExcerpt && (
					<RangeControl
						className="mt10"
						label={ __( 'Excerpt length (words)', 'section-collection' ) }
						value={ content?.excerptWords ?? 18 }
						onChange={ ( v ) => updateContent( 'excerptWords', v ) }
						min={ 5 }
						max={ 60 }
					/>
				) }
				{ toggle( __( 'Show author', 'section-collection' ), 'isAuthor' ) }
				{ toggle( __( 'Show date', 'section-collection' ), 'isDate' ) }
				{ elements?.isDate && (
					<TextControl
						className="mt10"
						label={ __( 'Date format', 'section-collection' ) }
						value={ content?.dateFormat || '' }
						onChange={ ( v ) => updateContent( 'dateFormat', v ) }
						help={ __( 'Empty = site setting. Example: M j, Y', 'section-collection' ) }
					/>
				) }
				{ toggle( __( 'Show reading time', 'section-collection' ), 'isReadTime' ) }
				{ toggle( __( 'Show comment count', 'section-collection' ), 'isComments' ) }
				{ toggle( __( 'Show read more link', 'section-collection' ), 'isReadMore' ) }
				{ elements?.isReadMore && (
					<TextControl
						className="mt10"
						label={ __( 'Read more text', 'section-collection' ) }
						value={ content?.readMoreText || '' }
						onChange={ ( v ) => updateContent( 'readMoreText', v ) }
					/>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Button', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show button below the posts', 'section-collection' ), 'isButton' ) }
				<TextControl
					className="mt10"
					label={ __( 'Button text', 'section-collection' ) }
					value={ content?.buttonText || '' }
					onChange={ ( v ) => updateContent( 'buttonText', v ) }
				/>
				<TextControl
					className="mt10"
					label={ __( 'Button link', 'section-collection' ) }
					type="url"
					value={ btnLink.url || '' }
					onChange={ ( v ) => updateContent( 'buttonUrl', { ...btnLink, url: v } ) }
					placeholder="https://"
					help={ __( 'Empty = your blog page.', 'section-collection' ) }
				/>
				<ToggleControl
					className="mt10"
					label={ __( 'Open in a new tab', 'section-collection' ) }
					checked={ !! btnLink.opensInNewTab }
					onChange={ ( v ) => updateContent( 'buttonUrl', { ...btnLink, opensInNewTab: v } ) }
					__nextHasNoMarginBottom
				/>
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
					label={ __( 'Text when there are no posts', 'section-collection' ) }
					value={ content?.emptyText || '' }
					onChange={ ( v ) => updateContent( 'emptyText', v ) }
				/>
			</PanelBody>
		</>
	);
};

export default General;
