import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	SelectControl,
	TextControl,
	ToggleControl,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import { BtnGroup, Device, ItemsPanel, InlineDetailMediaUpload, Label, BoxControl, Notice } from '../../../../../../../bpl-tools/Components';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	sectionTagOptions,
	alignmentOptions,
	meterTypeOptions,
	currencyPositionOptions,
	styleItems,
} from '../../../../utils/options';
import AmountItemSettings from './AmountItemSettings';
import SupporterItemSettings from './SupporterItemSettings';

const NEW_AMOUNT = () => ( { id: genId( 'amount' ), value: 75, popular: false } );
const NEW_SUPPORTER = () => ( { id: genId( 'supporter' ), name: __( 'Name', 'section-collection' ), amount: 20, time: __( 'Just now', 'section-collection' ) } );

const isPlainObject = ( v ) => v && 'object' === typeof v && ! Array.isArray( v );

/** Recursive merge: preset values win, anything the preset leaves out is kept. */
const deepMerge = ( current, preset ) => {
	if ( ! isPlainObject( preset ) || ! isPlainObject( current ) ) return preset;
	const out = { ...current };
	Object.keys( preset ).forEach( ( k ) => {
		out[ k ] = deepMerge( current[ k ], preset[ k ] );
	} );
	return out;
};

/**
 * Apply a "Choose Style" preset. Overrides every visual attribute the preset
 * defines. Copy (content, amounts, supporters) is never touched, so switching
 * styles never discards the author's work, and typography the author chose
 * (font family, weight) survives because the merge is recursive.
 */
function applyStyle( key, attributes, setAttributes ) {
	const preset = styleItems[ key ];
	if ( ! preset ) {
		setAttributes( { themeStyle: updateData( attributes.themeStyle, key, 'theme' ) } );
		return;
	}

	const merged = {};
	Object.keys( preset ).forEach( ( attrKey ) => {
		merged[ attrKey ] = deepMerge( attributes[ attrKey ], preset[ attrKey ] );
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
		meter,
		alignment,
		contentMaxWidth,
		sectionMargin,
		sectionPadding,
	} = attributes;

	const theme = themeStyle?.theme;

	const updateContent = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );
	const updateElements = ( field, value ) => setAttributes( { elements: updateData( elements, value, field ) } );
	const updateMeter = ( field, value ) => setAttributes( { meter: updateData( meter, value, field ) } );
	const setNumber = ( field ) => ( v ) => updateContent( field, '' === v ? 0 : Math.max( 0, Number( v ) || 0 ) );

	const text = ( label, field, extra = {} ) => (
		<TextControl
			className="mt10"
			label={ label }
			value={ content?.[ field ] ?? '' }
			onChange={ ( v ) => updateContent( field, v ) }
			{ ...extra }
		/>
	);
	const toggle = ( label, field ) => (
		<ToggleControl
			className="mt10"
			label={ label }
			checked={ !! elements?.[ field ] }
			onChange={ ( v ) => updateElements( field, v ) }
		/>
	);

	return (
		<>
			<PanelBody className="bPlPanelBody" title={ __( 'Donation Styles', 'section-collection' ) } initialOpen={ true }>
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

				<PanelRow className="mt10 mb5">
					<Label className="mt0">{ __( 'Text alignment', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<BtnGroup
					value={ alignment?.[ device ] || 'left' }
					options={ alignmentOptions }
					onChange={ ( v ) => setAttributes( { alignment: updateData( alignment, v, device ) } ) }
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

			<PanelBody className="bPlPanelBody" title={ __( 'Campaign Progress', 'section-collection' ) } initialOpen={ false }>
				<Notice status="info">
					{ __( 'Numbers are entered by hand - nothing is tracked or collected by this block.', 'section-collection' ) }
				</Notice>
				<TextControl
					className="mt10"
					type="number"
					min={ 0 }
					label={ __( 'Amount raised', 'section-collection' ) }
					value={ content?.raised ?? '' }
					onChange={ setNumber( 'raised' ) }
				/>
				<TextControl
					className="mt10"
					type="number"
					min={ 0 }
					label={ __( 'Goal', 'section-collection' ) }
					value={ content?.goal ?? '' }
					onChange={ setNumber( 'goal' ) }
				/>
				<TextControl
					className="mt10"
					type="number"
					min={ 0 }
					label={ __( 'Number of donors', 'section-collection' ) }
					value={ content?.donors ?? '' }
					onChange={ setNumber( 'donors' ) }
				/>
				<TextControl
					className="mt10"
					type="number"
					min={ 0 }
					label={ __( 'Days left', 'section-collection' ) }
					value={ content?.daysLeft ?? '' }
					onChange={ setNumber( 'daysLeft' ) }
				/>
				{ text( __( 'Currency symbol', 'section-collection' ), 'currency' ) }
				<SelectControl
					className="mt10"
					label={ __( 'Currency position', 'section-collection' ) }
					value={ content?.currencyPosition }
					options={ currencyPositionOptions }
					onChange={ ( v ) => updateContent( 'currencyPosition', v ) }
				/>
				<SelectControl
					className="mt10"
					label={ __( 'Goal meter', 'section-collection' ) }
					value={ meter?.type }
					options={ meterTypeOptions }
					onChange={ ( v ) => updateMeter( 'type', v ) }
				/>
				<ToggleControl
					className="mt10"
					label={ __( 'Animate meter and count-up when scrolled into view', 'section-collection' ) }
					checked={ false !== meter?.animate }
					onChange={ ( v ) => updateMeter( 'animate', v ) }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Donate Button & Link', 'section-collection' ) } initialOpen={ false }>
				<Notice status="info">
					{ __( 'This block never takes payments. The button links to the page you set below (PayPal, Stripe, GoFundMe, Ko-fi, a donation plugin page...).', 'section-collection' ) }
				</Notice>
				{ text( __( 'Button text', 'section-collection' ), 'buttonText' ) }
				{ text( __( 'Donation page URL', 'section-collection' ), 'donateUrl', { placeholder: 'https://…' } ) }
				{ text( __( 'URL template', 'section-collection' ), 'urlTemplate', {
					help: __( 'Optional. {url} is the page above, {amount} the chosen amount and {frequency} is once or monthly. Leave empty for a plain link.', 'section-collection' ),
				} ) }
				<ToggleControl
					className="mt10"
					label={ __( 'Open in a new tab', 'section-collection' ) }
					checked={ !! content?.newTab }
					onChange={ ( v ) => updateContent( 'newTab', v ) }
				/>
				{ elements?.isSecondaryButton && (
					<>
						{ text( __( 'Secondary button text', 'section-collection' ), 'secondaryText' ) }
						{ text( __( 'Secondary button URL', 'section-collection' ), 'secondaryUrl', { placeholder: 'https://…' } ) }
					</>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Labels & Text', 'section-collection' ) } initialOpen={ false }>
				{ text( __( 'Eyebrow', 'section-collection' ), 'eyebrow' ) }
				{ text( __( 'Raised label', 'section-collection' ), 'raisedLabel' ) }
				{ text( __( 'Goal label', 'section-collection' ), 'goalLabel' ) }
				{ text( __( 'Donors label', 'section-collection' ), 'donorsLabel' ) }
				{ text( __( 'Days left label', 'section-collection' ), 'daysLabel' ) }
				{ text( __( 'Percent funded label', 'section-collection' ), 'percentLabel' ) }
				{ text( __( 'Goal reached message', 'section-collection' ), 'goalReachedText' ) }
				{ text( __( 'Amounts label', 'section-collection' ), 'amountsLabel' ) }
				{ text( __( 'One-time label', 'section-collection' ), 'onceLabel' ) }
				{ text( __( 'Monthly label', 'section-collection' ), 'monthlyLabel' ) }
				{ text( __( 'Custom amount placeholder', 'section-collection' ), 'customPlaceholder' ) }
				{ text( __( 'Fine print', 'section-collection' ), 'finePrint' ) }
				{ text( __( 'Supporters title', 'section-collection' ), 'supportersTitle' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Elements', 'section-collection' ) } initialOpen={ false }>
				{ toggle( __( 'Show eyebrow', 'section-collection' ), 'isEyebrow' ) }
				{ toggle( __( 'Show heading', 'section-collection' ), 'isHeading' ) }
				{ toggle( __( 'Show description', 'section-collection' ), 'isDescription' ) }
				{ toggle( __( 'Show image (Style 1)', 'section-collection' ), 'isImage' ) }
				{ toggle( __( 'Show goal meter', 'section-collection' ), 'isMeter' ) }
				{ toggle( __( 'Show stats row', 'section-collection' ), 'isStats' ) }
				{ elements?.isStats && (
					<>
						{ toggle( __( 'Show donors', 'section-collection' ), 'isDonors' ) }
						{ toggle( __( 'Show days left', 'section-collection' ), 'isDaysLeft' ) }
						{ toggle( __( 'Show percent funded', 'section-collection' ), 'isPercent' ) }
					</>
				) }
				{ toggle( __( 'Show preset amounts', 'section-collection' ), 'isAmounts' ) }
				{ toggle( __( 'Show custom amount field', 'section-collection' ), 'isCustomAmount' ) }
				{ toggle( __( 'Show one-time / monthly toggle', 'section-collection' ), 'isFrequencyToggle' ) }
				{ toggle( __( 'Show secondary button', 'section-collection' ), 'isSecondaryButton' ) }
				{ toggle( __( 'Show fine print', 'section-collection' ), 'isFinePrint' ) }
				{ toggle( __( 'Show recent supporters', 'section-collection' ), 'isSupporters' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Preset Amounts', 'section-collection' ) } initialOpen={ false }>
				<ItemsPanel
					attributes={ attributes }
					setAttributes={ setAttributes }
					arrKey="amounts"
					newItem={ NEW_AMOUNT() }
					ItemSettings={ AmountItemSettings }
					itemLabel={ __( 'Amount', 'section-collection' ) }
					design="sortable"
				/>
			</PanelBody>

			{ elements?.isSupporters && (
				<PanelBody className="bPlPanelBody" title={ __( 'Recent Supporters', 'section-collection' ) } initialOpen={ false }>
					<ItemsPanel
						attributes={ attributes }
						setAttributes={ setAttributes }
						arrKey="supporters"
						newItem={ NEW_SUPPORTER() }
						ItemSettings={ SupporterItemSettings }
						itemLabel={ __( 'Supporter', 'section-collection' ) }
						design="sortable"
					/>
				</PanelBody>
			) }

			{ elements?.isImage && (
				<PanelBody className="bPlPanelBody" title={ __( 'Image', 'section-collection' ) } initialOpen={ false }>
					<InlineDetailMediaUpload
						label={ __( 'Image', 'section-collection' ) }
						value={ content?.image || {} }
						onChange={ ( v ) => updateContent( 'image', v || {} ) }
					/>
					<TextControl
						className="mt10"
						label={ __( 'Alt text', 'section-collection' ) }
						value={ content?.image?.alt || '' }
						onChange={ ( v ) => updateContent( 'image', { ...( content?.image || {} ), alt: v } ) }
					/>
				</PanelBody>
			) }
		</>
	);
};

export default General;
