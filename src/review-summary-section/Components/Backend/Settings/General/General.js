import { __, sprintf } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl, TextControl, TextareaControl, ToggleControl, __experimentalNumberControl as NumberControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { BButtonGroup, Device, Label } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { getCols } from '../../../../utils/vars';
import { getSummary, fmtScore, fmtNumber, STARS } from '../../../../utils/stats';
import { ReviewItems, AspectItems, PlatformItems } from './Items';
import {
	themeStyleOptions,
	layoutTypeOptions,
	cardDesignOptions,
	sectionTagOptions,
	headingTagOptions,
	headAlignOptions,
	summaryModeOptions,
	barValueOptions,
	styleItems,
} from '../../../../utils/options';

/**
 * Apply a "Choose Style" preset, ONE LEVEL DEEP: an object attribute like
 * `layout` gets the preset's keys and keeps its other keys (max width…).
 * Reviews, aspects, platforms, numbers, text and toggles are never part of a
 * preset, so switching styles never discards them.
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
	const { themeStyle, sectionTag, ariaLabel, layout, elements, content, summary, reviews, aspects, platforms } = attributes;

	const cols = getCols( layout );
	const colKey = { desktop: 'd', tablet: 't', mobile: 'm' }[ device ] || 'd';
	const stats = getSummary( summary );
	const isManual = 'manual' === summary?.mode;

	const updateContent = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );
	const updateElements = ( field, value ) => setAttributes( { elements: updateData( elements, value, field ) } );
	const updateLayout = ( field, value ) => setAttributes( { layout: updateData( layout, value, field ) } );
	const updateSummary = ( field, value ) => setAttributes( { summary: updateData( summary, value, field ) } );

	// translators: %s is shown to the author as is; it marks where the plugin puts the number.
	const helpTotal = __( '%s is replaced by the number of reviews. Leave empty to hide.', 'section-collection' );
	// translators: %s is shown to the author as is; it marks where the plugin puts the number.
	const helpRecommend = __( '%s is replaced by the percentage.', 'section-collection' );
	// translators: %s is shown to the author as is; it marks where the plugin puts the number.
	const helpFilter = __( '%s is replaced by the number of stars.', 'section-collection' );

	const toggle = ( label, key, help ) => (
		<ToggleControl className="mt10" label={ label } help={ help } checked={ !! elements?.[ key ] } onChange={ ( v ) => updateElements( key, v ) } __nextHasNoMarginBottom />
	);
	const text = ( label, field, help ) => <TextControl label={ label } help={ help } value={ content?.[ field ] || '' } onChange={ ( v ) => updateContent( field, v ) } />;
	const linkFields = ( prefix ) => (
		<>
			<TextControl label={ __( 'Link', 'section-collection' ) } type="url" placeholder="https://" value={ content?.[ `${ prefix }Url` ] || '' } onChange={ ( v ) => updateContent( `${ prefix }Url`, v ) } />
			<ToggleControl label={ __( 'Open in a new tab', 'section-collection' ) } checked={ !! content?.[ `${ prefix }NewTab` ] } onChange={ ( v ) => updateContent( `${ prefix }NewTab`, v ) } __nextHasNoMarginBottom />
		</>
	);

	return (
		<>
			<PanelBody className="bPlPanelBody" title={ __( 'Review Styles', 'section-collection' ) } initialOpen={ true }>
				<SelectControl label={ __( 'Choose Style', 'section-collection' ) } value={ themeStyle?.theme } options={ themeStyleOptions } onChange={ ( v ) => applyStyle( v, attributes, setAttributes ) } />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Layout', 'section-collection' ) } initialOpen={ false }>
				<SelectControl label={ __( 'Layout', 'section-collection' ) } value={ layout?.type || 'split' } options={ layoutTypeOptions } onChange={ ( v ) => updateLayout( 'type', v ) } />

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Review columns', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<RangeControl value={ cols[ colKey ] } onChange={ ( v ) => updateLayout( 'columns', updateData( layout?.columns || {}, v, device ) ) } min={ 1 } max={ { desktop: 4, tablet: 3, mobile: 2 }[ device ] || 4 } />

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Gap between reviews', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl value={ layout?.gap?.[ device ] || '' } onChange={ ( v ) => updateLayout( 'gap', updateData( layout?.gap || {}, v, device ) ) } />

				<ToggleControl
					label={ __( 'Masonry (cards keep their own height)', 'section-collection' ) }
					checked={ !! layout?.masonry }
					onChange={ ( v ) => updateLayout( 'masonry', v ) }
					__nextHasNoMarginBottom
				/>
				<BButtonGroup label={ __( 'Review design', 'section-collection' ) } value={ layout?.cardDesign || 'card' } options={ cardDesignOptions } onChange={ ( v ) => updateLayout( 'cardDesign', v ) } />
				<BButtonGroup label={ __( 'Header alignment', 'section-collection' ) } value={ layout?.headAlign || 'center' } options={ headAlignOptions } onChange={ ( v ) => updateLayout( 'headAlign', v ) } />

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Content max width', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl value={ layout?.contentMaxWidth?.[ device ] || '' } onChange={ ( v ) => updateLayout( 'contentMaxWidth', updateData( layout?.contentMaxWidth || {}, v, device ) ) } />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Header', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show eyebrow', 'section-collection' ), 'isEyebrow' ) }
				{ elements?.isEyebrow && text( __( 'Eyebrow text', 'section-collection' ), 'eyebrow' ) }
				{ toggle( __( 'Show heading', 'section-collection' ), 'isHeading' ) }
				{ elements?.isHeading && (
					<>
						{ text( __( 'Heading', 'section-collection' ), 'heading' ) }
						<BButtonGroup label={ __( 'Heading tag', 'section-collection' ) } value={ content?.headingTag || 'h2' } options={ headingTagOptions } onChange={ ( v ) => updateContent( 'headingTag', v ) } />
					</>
				) }
				{ toggle( __( 'Show description', 'section-collection' ), 'isDesc' ) }
				{ elements?.isDesc && <TextareaControl label={ __( 'Description', 'section-collection' ) } value={ content?.desc || '' } onChange={ ( v ) => updateContent( 'desc', v ) } rows={ 3 } /> }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Rating Summary', 'section-collection' ) } initialOpen={ false }>
				<BButtonGroup label={ __( 'Average and total', 'section-collection' ) } value={ summary?.mode || 'auto' } options={ summaryModeOptions } onChange={ ( v ) => updateSummary( 'mode', v ) } />
				<p className="bpsc-rs-help">
					{ isManual
						? __( 'Type the average and the total yourself. The bars still use the numbers of reviews below.', 'section-collection' )
						: sprintf(
							// translators: 1: average rating, 2: number of reviews.
							__( 'Worked out from the numbers below: %1$s out of 5 from %2$s reviews.', 'section-collection' ),
							fmtScore( stats.average ),
							fmtNumber( stats.total )
						) }
				</p>
				{ STARS.map( ( star ) => (
					<NumberControl
						key={ star }
						className="mt10"
						// translators: %d: a number of stars from 1 to 5.
						label={ sprintf( __( 'Number of %d-star reviews', 'section-collection' ), star ) }
						value={ summary?.counts?.[ `s${ star }` ] ?? 0 }
						min={ 0 }
						onChange={ ( v ) => updateSummary( 'counts', updateData( summary?.counts || {}, Math.max( 0, parseInt( v, 10 ) || 0 ), `s${ star }` ) ) }
					/>
				) ) }
				{ isManual && (
					<>
						<RangeControl label={ __( 'Average rating', 'section-collection' ) } value={ summary?.average ?? 0 } onChange={ ( v ) => updateSummary( 'average', v ) } min={ 0 } max={ 5 } step={ 0.1 } />
						<NumberControl label={ __( 'Total reviews', 'section-collection' ) } value={ summary?.total ?? 0 } min={ 0 } onChange={ ( v ) => updateSummary( 'total', Math.max( 0, parseInt( v, 10 ) || 0 ) ) } />
					</>
				) }
				<SelectControl label={ __( 'Beside each bar', 'section-collection' ) } value={ summary?.barValue || 'percent' } options={ barValueOptions } onChange={ ( v ) => updateSummary( 'barValue', v ) } />
				{ text( __( 'Total text', 'section-collection' ), 'basedOn', helpTotal ) }
				{ toggle( __( 'Show "recommend" line', 'section-collection' ), 'isRecommend' ) }
				{ elements?.isRecommend && (
					<>
						<RangeControl label={ __( 'Recommend (%)', 'section-collection' ) } value={ summary?.recommend ?? 0 } onChange={ ( v ) => updateSummary( 'recommend', v ) } min={ 0 } max={ 100 } />
						{ text( __( 'Recommend text', 'section-collection' ), 'recommend', helpRecommend ) }
					</>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Rating by Aspect', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show rating by aspect', 'section-collection' ), 'isAspects', __( 'Scores for things like quality, service or value.', 'section-collection' ) ) }
				{ elements?.isAspects && <AspectItems items={ aspects } onChange={ ( v ) => setAttributes( { aspects: v } ) } /> }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Review Platforms', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show platform badges', 'section-collection' ), 'isPlatforms', __( 'Your score on Google, Trustpilot and other sites.', 'section-collection' ) ) }
				{ elements?.isPlatforms && <PlatformItems items={ platforms } onChange={ ( v ) => setAttributes( { platforms: v } ) } /> }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Reviews', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show review cards', 'section-collection' ), 'isReviews' ) }
				{ elements?.isReviews && (
					<>
						<ReviewItems items={ reviews } onChange={ ( v ) => setAttributes( { reviews: v } ) } />
						{ toggle( __( 'Show photos', 'section-collection' ), 'isAvatar', __( 'Reviews without a photo show the initials.', 'section-collection' ) ) }
						{ toggle( __( 'Show dates', 'section-collection' ), 'isDate' ) }
						{ toggle( __( 'Show review titles', 'section-collection' ), 'isReviewTitle' ) }
						{ toggle( __( 'Show "Verified" badge', 'section-collection' ), 'isVerified' ) }
						{ elements?.isVerified && text( __( 'Badge text', 'section-collection' ), 'verifiedText' ) }
						{ toggle( __( 'Show source', 'section-collection' ), 'isSource' ) }
					</>
				) }
			</PanelBody>

			{ elements?.isReviews && (
				<PanelBody className="bPlPanelBody" title={ __( 'Filter & Load More', 'section-collection' ) } initialOpen={ false }>
					{ toggle( __( 'Filter by clicking a star bar', 'section-collection' ), 'isFilter', __( 'Visitors click a bar to read only those reviews. Click it again to see all.', 'section-collection' ) ) }
					{ elements?.isFilter && (
						<>
							{ text( __( 'Filter text', 'section-collection' ), 'filterNote', helpFilter ) }
							{ text( __( '"Show all" button text', 'section-collection' ), 'showAll' ) }
							{ text( __( 'Text when no review matches', 'section-collection' ), 'emptyText' ) }
						</>
					) }
					{ toggle( __( 'Show a "Show more" button', 'section-collection' ), 'isLoadMore', __( 'Shows the first reviews and adds more with each click.', 'section-collection' ) ) }
					{ elements?.isLoadMore && (
						<>
							<RangeControl label={ __( 'Reviews per click', 'section-collection' ) } value={ content?.perPage ?? 6 } onChange={ ( v ) => updateContent( 'perPage', v ) } min={ 1 } max={ 30 } />
							{ text( __( 'Button text', 'section-collection' ), 'loadMoreText' ) }
						</>
					) }
				</PanelBody>
			) }

			<PanelBody className="bPlPanelBody" title={ __( 'Buttons', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show button', 'section-collection' ), 'isButton' ) }
				{ elements?.isButton && (
					<>
						{ text( __( 'Button text', 'section-collection' ), 'btnText' ) }
						{ linkFields( 'btn' ) }
					</>
				) }
				{ toggle( __( 'Show text link', 'section-collection' ), 'isLink' ) }
				{ elements?.isLink && (
					<>
						{ text( __( 'Link text', 'section-collection' ), 'linkText' ) }
						{ linkFields( 'link' ) }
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
