import { adminUrl } from '../../../../../utils/adminUrl';
import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	RangeControl,
	SelectControl,
	TextControl,
	ToggleControl,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import { BButtonGroup, Device, ItemsPanel, InlineDetailMediaUpload, Label, BoxControl, Notice } from '../../../../../../../bpl-tools/Components';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	sectionTagOptions,
	panelPositionOptions,
	stackOnOptions,
	onSuccessOptions,
	buttonWidthOptions,
	buttonIconOptions,
	previewStateOptions,
	fieldList,
	styleItems,
} from '../../../../utils/options';
import FieldSettingsPanel from './FieldSettingsPanel';
import HourItemSettings from './HourItemSettings';
import SocialItemSettings from './SocialItemSettings';
import OptionItemSettings from './OptionItemSettings';

const NEW_HOUR = () => ( { id: genId( 'hour' ), day: __( 'Holiday', 'section-collection' ), time: __( 'Closed', 'section-collection' ) } );
const NEW_SOCIAL = () => ( { id: genId( 'social' ), network: 'x', url: '' } );
const NEW_OPTION = () => ( { id: genId( 'option' ), label: __( 'New choice', 'section-collection' ) } );

/**
 * Apply a "Choose Style" preset. Overrides every visual attribute the preset
 * defines, ONE LEVEL DEEP - an object attribute like `headingStyle` gets its
 * `color` replaced but keeps whatever `typo` the author configured. Copy,
 * fields and the submission settings (form, notify) are never touched, so
 * switching styles never discards the author's work.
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

const General = ( { attributes, setAttributes, previewState, setPreviewState, device } ) => {
	const {
		themeStyle,
		sectionTag,
		ariaLabel,
		layout,
		contentMaxWidth,
		elements,
		content,
		info,
		fields,
		form,
		notify,
		sectionMargin,
		sectionPadding,
	} = attributes;

	const theme = themeStyle?.theme;
	const isPanelStyle = [ 'style-1', 'style-3', 'style-4' ].includes( theme );

	const updateContent = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );
	const updateElements = ( field, value ) => setAttributes( { elements: updateData( elements, value, field ) } );
	const updateInfo = ( field, value ) => setAttributes( { info: updateData( info, value, field ) } );
	const updateLayout = ( field, value ) => setAttributes( { layout: updateData( layout, value, field ) } );
	const updateForm = ( field, value ) => setAttributes( { form: updateData( form, value, field ) } );
	const updateNotify = ( field, value ) => setAttributes( { notify: updateData( notify, value, field ) } );

	const text = ( label, value, onChange, extra = {} ) => (
		<TextControl className="mt10" label={ label } value={ value || '' } onChange={ onChange } { ...extra } />
	);
	const toggle = ( label, key ) => (
		<ToggleControl className="mt10" label={ label } checked={ !! elements?.[ key ] } onChange={ ( v ) => updateElements( key, v ) } __nextHasNoMarginBottom />
	);

	return (
		<>
			{ /* Styles first: Choose Style, HTML tag, then the section box model. */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Contact Styles', 'section-collection' ) } initialOpen={ true }>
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

				{ text( __( 'Accessible label (aria-label)', 'section-collection' ), ariaLabel, ( v ) => setAttributes( { ariaLabel: v } ) ) }
			</PanelBody>

			{ isPanelStyle && (
				<PanelBody className="bPlPanelBody" title={ __( 'Layout', 'section-collection' ) } initialOpen={ false }>
					<BButtonGroup
						label={ __( 'Info panel position', 'section-collection' ) }
						value={ layout?.panelPosition || 'left' }
						options={ panelPositionOptions }
						onChange={ ( v ) => updateLayout( 'panelPosition', v ) }
					/>
					<RangeControl
						className="mt10"
						label={ __( 'Info panel width (%)', 'section-collection' ) }
						value={ layout?.panelWidth || 40 }
						onChange={ ( v ) => updateLayout( 'panelWidth', v ) }
						min={ 25 }
						max={ 60 }
					/>
					<BButtonGroup
						style={ { marginTop: '15px' } }
						label={ __( 'Stack columns on', 'section-collection' ) }
						value={ layout?.stackOn || 'tablet' }
						options={ stackOnOptions }
						onChange={ ( v ) => updateLayout( 'stackOn', v ) }
					/>
				</PanelBody>
			) }

			{ /* Editor-only preview of every form state. */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Preview State', 'section-collection' ) } initialOpen={ false }>
				<BButtonGroup
					label={ __( 'Show the form as', 'section-collection' ) }
					value={ previewState }
					options={ previewStateOptions }
					onChange={ ( v ) => setPreviewState( v ) }
				/>
				<Notice className="mt10" status="info">
					{ __( 'Preview only. The form never submits in the editor - visit the front end to test it.', 'section-collection' ) }
				</Notice>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Elements', 'section-collection' ) } initialOpen={ false }>
				<ToggleControl label={ __( 'Show info panel / contact details', 'section-collection' ) } checked={ !! elements?.isInfoPanel } onChange={ ( v ) => updateElements( 'isInfoPanel', v ) } __nextHasNoMarginBottom />
				{ toggle( __( 'Show eyebrow', 'section-collection' ), 'isEyebrow' ) }
				{ toggle( __( 'Show heading', 'section-collection' ), 'isHeading' ) }
				{ toggle( __( 'Show text', 'section-collection' ), 'isText' ) }
				{ toggle( __( 'Show phone', 'section-collection' ), 'isPhone' ) }
				{ toggle( __( 'Show email', 'section-collection' ), 'isEmail' ) }
				{ toggle( __( 'Show address', 'section-collection' ), 'isAddress' ) }
				{ toggle( __( 'Show opening hours', 'section-collection' ), 'isHours' ) }
				{ toggle( __( 'Show social links', 'section-collection' ), 'isSocial' ) }
				{ toggle( __( 'Show form title', 'section-collection' ), 'isFormTitle' ) }
				{ toggle( __( 'Show fine print', 'section-collection' ), 'isFinePrint' ) }
			</PanelBody>

			{ /* Heading and text are typed directly on the canvas. */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Content', 'section-collection' ) } initialOpen={ false }>
				<TextControl label={ __( 'Eyebrow', 'section-collection' ) } value={ content?.eyebrow || '' } onChange={ ( v ) => updateContent( 'eyebrow', v ) } />
				{ text( __( 'Form title', 'section-collection' ), content?.formTitle, ( v ) => updateContent( 'formTitle', v ) ) }
				{ text( __( 'Button text', 'section-collection' ), content?.buttonText, ( v ) => updateContent( 'buttonText', v ) ) }
				{ text( __( 'Button text while sending', 'section-collection' ), content?.sendingText, ( v ) => updateContent( 'sendingText', v ) ) }
				{ text( __( 'Fine print', 'section-collection' ), content?.finePrint, ( v ) => updateContent( 'finePrint', v ) ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Contact Details', 'section-collection' ) } initialOpen={ false }>
				<TextControl label={ __( 'Phone label', 'section-collection' ) } value={ info?.phoneLabel || '' } onChange={ ( v ) => updateInfo( 'phoneLabel', v ) } />
				{ text( __( 'Phone number', 'section-collection' ), info?.phone, ( v ) => updateInfo( 'phone', v ) ) }
				{ text( __( 'Email label', 'section-collection' ), info?.emailLabel, ( v ) => updateInfo( 'emailLabel', v ) ) }
				{ text( __( 'Email address', 'section-collection' ), info?.email, ( v ) => updateInfo( 'email', v ), { type: 'email' } ) }
				{ text( __( 'Address label', 'section-collection' ), info?.addressLabel, ( v ) => updateInfo( 'addressLabel', v ) ) }
				{ text( __( 'Address', 'section-collection' ), info?.address, ( v ) => updateInfo( 'address', v ) ) }
				{ text( __( 'Opening hours label', 'section-collection' ), info?.hoursLabel, ( v ) => updateInfo( 'hoursLabel', v ) ) }
			</PanelBody>

			{ elements?.isHours && (
				<PanelBody className="bPlPanelBody" title={ __( 'Opening Hours', 'section-collection' ) } initialOpen={ false }>
					<ItemsPanel
						attributes={ attributes }
						setAttributes={ setAttributes }
						arrKey="hours"
						newItem={ NEW_HOUR() }
						ItemSettings={ HourItemSettings }
						itemLabel={ __( 'Hours row', 'section-collection' ) }
						design="sortable"
					/>
				</PanelBody>
			) }

			{ elements?.isSocial && (
				<PanelBody className="bPlPanelBody" title={ __( 'Social Links', 'section-collection' ) } initialOpen={ false }>
					<ItemsPanel
						attributes={ attributes }
						setAttributes={ setAttributes }
						arrKey="social"
						newItem={ NEW_SOCIAL() }
						ItemSettings={ SocialItemSettings }
						itemLabel={ __( 'Network', 'section-collection' ) }
						design="sortable"
					/>
				</PanelBody>
			) }

			{ /* One collapsible group per form field. */ }
			{ fieldList.map( ( f ) => (
				<PanelBody key={ f.key } className="bPlPanelBody" title={ f.title } initialOpen={ false }>
					<FieldSettingsPanel fieldKey={ f.key } fields={ fields } setAttributes={ setAttributes } alwaysOn={ !! f.alwaysOn } />
				</PanelBody>
			) ) }

			{ fields?.dropdown?.on && (
				<PanelBody className="bPlPanelBody" title={ __( 'Dropdown Choices', 'section-collection' ) } initialOpen={ false }>
					<ItemsPanel
						attributes={ attributes }
						setAttributes={ setAttributes }
						arrKey="dropdownOptions"
						newItem={ NEW_OPTION() }
						ItemSettings={ OptionItemSettings }
						itemLabel={ __( 'Choice', 'section-collection' ) }
						design="sortable"
					/>
				</PanelBody>
			) }

			<PanelBody className="bPlPanelBody" title={ __( 'After Submit', 'section-collection' ) } initialOpen={ false }>
				<BButtonGroup
					label={ __( 'When the message is sent', 'section-collection' ) }
					value={ form?.onSuccess || 'message' }
					options={ onSuccessOptions }
					onChange={ ( v ) => updateForm( 'onSuccess', v ) }
				/>
				{ 'redirect' === form?.onSuccess && (
					text( __( 'Redirect URL', 'section-collection' ), form?.redirectUrl, ( v ) => updateForm( 'redirectUrl', v ), { placeholder: 'https://…' } )
				) }
				{ 'redirect' !== form?.onSuccess && (
					<ToggleControl
						className="mt10"
						label={ __( 'Clear the form after sending', 'section-collection' ) }
						checked={ false !== form?.resetOnSuccess }
						onChange={ ( v ) => updateForm( 'resetOnSuccess', v ) }
						help={ __( 'On: the form is replaced by the thank-you message. Off: the form stays visible under it.', 'section-collection' ) }
						__nextHasNoMarginBottom
					/>
				) }
				<SelectControl
					className="mt10"
					label={ __( 'Button icon', 'section-collection' ) }
					value={ form?.buttonIcon }
					options={ buttonIconOptions }
					onChange={ ( v ) => updateForm( 'buttonIcon', v ) }
				/>
				<BButtonGroup
					style={ { marginTop: '15px' } }
					label={ __( 'Button width', 'section-collection' ) }
					value={ form?.buttonWidth || 'auto' }
					options={ buttonWidthOptions }
					onChange={ ( v ) => updateForm( 'buttonWidth', v ) }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Email Notification', 'section-collection' ) } initialOpen={ false }>
				<Notice status="info">
					{ __( 'Messages are always saved in Section Collection > Contact Messages.', 'section-collection' ) }{ ' ' }
					<a href={ adminUrl( 'admin.php?page=section-collection-submissions' ) } target="_blank" rel="noopener noreferrer">
						{ __( 'Open Contact Messages', 'section-collection' ) }
					</a>
				</Notice>
				<ToggleControl
					className="mt10"
					label={ __( 'Email me when a message arrives', 'section-collection' ) }
					checked={ !! notify?.enabled }
					onChange={ ( v ) => updateNotify( 'enabled', v ) }
					help={ __( 'The recipient is stored on the server and is never sent to visitors. Takes effect after the page is updated and viewed once.', 'section-collection' ) }
					__nextHasNoMarginBottom
				/>
				{ notify?.enabled && (
					<>
						<TextControl
							className="mt10"
							label={ __( 'Notification recipient', 'section-collection' ) }
							type="email"
							placeholder={ __( 'Site admin email', 'section-collection' ) }
							value={ notify?.recipient || '' }
							onChange={ ( v ) => updateNotify( 'recipient', v ) }
							help={ __( 'Leave empty to use the site admin email. Replying goes straight to the visitor.', 'section-collection' ) }
						/>
						<TextControl
							className="mt10"
							label={ __( 'Notification subject', 'section-collection' ) }
							value={ notify?.subject || '' }
							onChange={ ( v ) => updateNotify( 'subject', v ) }
							help={ __( 'Use {name}, {subject} and {site} as placeholders.', 'section-collection' ) }
						/>
					</>
				) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Messages', 'section-collection' ) } initialOpen={ false }>
				<TextControl label={ __( 'Success title', 'section-collection' ) } value={ content?.successTitle || '' } onChange={ ( v ) => updateContent( 'successTitle', v ) } />
				{ text( __( 'Success message', 'section-collection' ), content?.successMessage, ( v ) => updateContent( 'successMessage', v ) ) }
				{ text( __( 'Error message', 'section-collection' ), content?.errorMessage, ( v ) => updateContent( 'errorMessage', v ) ) }
				{ text( __( 'Too many attempts message', 'section-collection' ), content?.rateLimitMessage, ( v ) => updateContent( 'rateLimitMessage', v ) ) }
				{ text( __( 'Required field message', 'section-collection' ), content?.requiredMessage, ( v ) => updateContent( 'requiredMessage', v ) ) }
				{ text( __( 'Invalid email message', 'section-collection' ), content?.invalidEmailMessage, ( v ) => updateContent( 'invalidEmailMessage', v ) ) }
				{ text( __( 'Invalid phone message', 'section-collection' ), content?.invalidPhoneMessage, ( v ) => updateContent( 'invalidPhoneMessage', v ) ) }
				{ text( __( 'Too long message', 'section-collection' ), content?.tooLongMessage, ( v ) => updateContent( 'tooLongMessage', v ) ) }
				{ text( __( 'Choose an option message', 'section-collection' ), content?.choiceMessage, ( v ) => updateContent( 'choiceMessage', v ) ) }
				{ text( __( 'Consent required message', 'section-collection' ), content?.consentErrorMessage, ( v ) => updateContent( 'consentErrorMessage', v ) ) }
			</PanelBody>

			{ 'style-4' === theme && (
				<PanelBody className="bPlPanelBody" title={ __( 'Background Image (Style 4)', 'section-collection' ) } initialOpen={ false }>
					<InlineDetailMediaUpload
						label={ __( 'Image', 'section-collection' ) }
						value={ content?.image || {} }
						onChange={ ( v ) => updateContent( 'image', v || {} ) }
					/>
					<Notice className="mt10" status="info">
						{ __( 'Without an image a built-in illustration is shown. The image is decorative.', 'section-collection' ) }
					</Notice>
				</PanelBody>
			) }
		</>
	);
};

export default General;
