import { adminUrl } from '../../../../../utils/adminUrl';
import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	SelectControl,
	TextControl,
	TextareaControl,
	ToggleControl,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import { BtnGroup, Device, ItemsPanel, InlineDetailMediaUpload, Label, BoxControl, Notice } from '../../../../../../../bpl-tools/Components';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	sectionTagOptions,
	modeOptions,
	formLayoutOptions,
	buttonIconOptions,
	alignmentOptions,
	previewStateOptions,
	styleItems,
} from '../../../../utils/options';
import BenefitItemSettings from './BenefitItemSettings';
import AvatarItemSettings from './AvatarItemSettings';

const NEW_BENEFIT = () => ( { id: genId( 'benefit' ), text: __( 'New benefit', 'section-collection' ) } );
const NEW_AVATAR = () => ( { id: genId( 'avatar' ), name: __( 'Name', 'section-collection' ), image: { id: null, url: '', alt: '' } } );

/**
 * Apply a "Choose Style" preset. Overrides every visual attribute the preset
 * defines, ONE LEVEL DEEP - an object attribute like `headingStyle` gets its
 * `color` replaced but keeps whatever `typo` the author configured. Copy
 * (content, benefits, avatars) and the submission settings (mode, notify) are
 * never touched, so switching styles never discards the author's work.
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

const General = ( { attributes, setAttributes, device, previewState, setPreviewState } ) => {
	const {
		themeStyle,
		sectionTag,
		ariaLabel,
		content,
		elements,
		form,
		notify,
		alignment,
		contentMaxWidth,
		sectionMargin,
		sectionPadding,
	} = attributes;

	const isExternal = 'external' === form?.mode;
	const theme = themeStyle?.theme;

	const updateContent = ( field, value ) => setAttributes( { content: updateData( content, value, field ) } );
	const updateElements = ( field, value ) => setAttributes( { elements: updateData( elements, value, field ) } );
	const updateForm = ( field, value ) => setAttributes( { form: updateData( form, value, field ) } );
	const updateNotify = ( field, value ) => setAttributes( { notify: updateData( notify, value, field ) } );

	const externalUrl = form?.externalAction || '';
	const externalInvalid = externalUrl && ! /^https:\/\//i.test( externalUrl );

	return (
		<>
			{ /* Layout: Choose Style, HTML tag, then the section box model. */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Newsletter Styles', 'section-collection' ) } initialOpen={ true }>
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
					value={ alignment?.[ device ] || 'center' }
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

			{ /* Editor-only preview of every form state. */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Preview State', 'section-collection' ) } initialOpen={ false }>
				<Label className="mb5">{ __( 'Show the form as', 'section-collection' ) }</Label>
				<BtnGroup
					value={ previewState }
					options={ previewStateOptions }
					onChange={ ( v ) => setPreviewState( v ) }
				/>
				<Notice className="mt10" status="info">
					{ __( 'Preview only. The form never submits in the editor - visit the front end to test it.', 'section-collection' ) }
				</Notice>
			</PanelBody>

			{ /* Copy. Heading and sub-heading are typed directly on the canvas. */ }
			<PanelBody className="bPlPanelBody" title={ __( 'Content', 'section-collection' ) } initialOpen={ false }>
				<TextControl
					label={ __( 'Eyebrow', 'section-collection' ) }
					value={ content?.eyebrow }
					onChange={ ( v ) => updateContent( 'eyebrow', v ) }
				/>
				<TextControl
					className="mt10"
					label={ __( 'Email placeholder', 'section-collection' ) }
					value={ content?.placeholder }
					onChange={ ( v ) => updateContent( 'placeholder', v ) }
				/>
				<TextControl
					className="mt10"
					label={ __( 'Name placeholder', 'section-collection' ) }
					value={ content?.namePlaceholder }
					onChange={ ( v ) => updateContent( 'namePlaceholder', v ) }
				/>
				<TextControl
					className="mt10"
					label={ __( 'Button text', 'section-collection' ) }
					value={ content?.buttonText }
					onChange={ ( v ) => updateContent( 'buttonText', v ) }
				/>
				<TextControl
					className="mt10"
					label={ __( 'Fine print', 'section-collection' ) }
					value={ content?.finePrint }
					onChange={ ( v ) => updateContent( 'finePrint', v ) }
				/>
				<TextControl
					className="mt10"
					label={ __( 'Success message', 'section-collection' ) }
					value={ content?.successMessage }
					onChange={ ( v ) => updateContent( 'successMessage', v ) }
				/>
				<TextControl
					className="mt10"
					label={ __( 'Error message', 'section-collection' ) }
					value={ content?.errorMessage }
					onChange={ ( v ) => updateContent( 'errorMessage', v ) }
				/>
				<TextControl
					className="mt10"
					label={ __( 'Invalid email message', 'section-collection' ) }
					value={ content?.invalidEmailMessage }
					onChange={ ( v ) => updateContent( 'invalidEmailMessage', v ) }
				/>
				<TextControl
					className="mt10"
					label={ __( 'Too many attempts message', 'section-collection' ) }
					value={ content?.rateLimitMessage }
					onChange={ ( v ) => updateContent( 'rateLimitMessage', v ) }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Elements', 'section-collection' ) } initialOpen={ false }>
				<ToggleControl label={ __( 'Show icon', 'section-collection' ) } checked={ !! elements?.isIcon } onChange={ ( v ) => updateElements( 'isIcon', v ) } />
				<ToggleControl className="mt10" label={ __( 'Show eyebrow', 'section-collection' ) } checked={ !! elements?.isEyebrow } onChange={ ( v ) => updateElements( 'isEyebrow', v ) } />
				<ToggleControl className="mt10" label={ __( 'Show heading', 'section-collection' ) } checked={ !! elements?.isHeading } onChange={ ( v ) => updateElements( 'isHeading', v ) } />
				<ToggleControl className="mt10" label={ __( 'Show sub-heading', 'section-collection' ) } checked={ !! elements?.isSubheading } onChange={ ( v ) => updateElements( 'isSubheading', v ) } />
				<ToggleControl className="mt10" label={ __( 'Show name field', 'section-collection' ) } checked={ !! elements?.isNameField } onChange={ ( v ) => updateElements( 'isNameField', v ) } />
				<ToggleControl className="mt10" label={ __( 'Show consent checkbox', 'section-collection' ) } checked={ !! elements?.isConsent } onChange={ ( v ) => updateElements( 'isConsent', v ) } />
				<ToggleControl className="mt10" label={ __( 'Show fine print', 'section-collection' ) } checked={ !! elements?.isFinePrint } onChange={ ( v ) => updateElements( 'isFinePrint', v ) } />
				<ToggleControl className="mt10" label={ __( 'Show benefits list', 'section-collection' ) } checked={ !! elements?.isBenefits } onChange={ ( v ) => updateElements( 'isBenefits', v ) } />
				<ToggleControl className="mt10" label={ __( 'Show social proof', 'section-collection' ) } checked={ !! elements?.isSocialProof } onChange={ ( v ) => updateElements( 'isSocialProof', v ) } />
				<ToggleControl
					className="mt10"
					label={ __( 'Show image (Style 4)', 'section-collection' ) }
					checked={ !! elements?.isImage }
					onChange={ ( v ) => updateElements( 'isImage', v ) }
				/>
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Form & Submission', 'section-collection' ) } initialOpen={ false }>
				<SelectControl
					label={ __( 'When someone subscribes', 'section-collection' ) }
					value={ form?.mode }
					options={ modeOptions }
					onChange={ ( v ) => updateForm( 'mode', v ) }
				/>

				{ ! isExternal && (
					<>
						<Notice className="mt10" status="info">
							{ __( 'Subscribers are saved in Section Collection > Newsletters.', 'section-collection' ) }{ ' ' }
							<a href={ adminUrl( 'admin.php?page=section-collection-submissions' ) } target="_blank" rel="noopener noreferrer">
								{ __( 'Open Newsletters', 'section-collection' ) }
							</a>
						</Notice>

						<ToggleControl
							className="mt10"
							label={ __( 'Email me when someone subscribes', 'section-collection' ) }
							checked={ !! notify?.enabled }
							onChange={ ( v ) => updateNotify( 'enabled', v ) }
							help={ __( 'The recipient is stored on the server and is never sent to visitors. Takes effect after the page is updated and viewed once.', 'section-collection' ) }
						/>
						{ notify?.enabled && (
							<>
								<TextControl
									className="mt10"
									label={ __( 'Notification recipient', 'section-collection' ) }
									type="email"
									placeholder={ __( 'Site admin email', 'section-collection' ) }
									value={ notify?.recipient }
									onChange={ ( v ) => updateNotify( 'recipient', v ) }
									help={ __( 'Leave empty to use the site admin email.', 'section-collection' ) }
								/>
								<TextControl
									className="mt10"
									label={ __( 'Notification subject', 'section-collection' ) }
									value={ notify?.subject }
									onChange={ ( v ) => updateNotify( 'subject', v ) }
									help={ __( 'Use {site} for the site name.', 'section-collection' ) }
								/>
							</>
						) }

						<TextControl
							className="mt10"
							label={ __( 'Redirect after success (optional)', 'section-collection' ) }
							placeholder="https://…"
							value={ form?.redirectUrl }
							onChange={ ( v ) => updateForm( 'redirectUrl', v ) }
						/>
					</>
				) }

				{ isExternal && (
					<>
						<Notice className="mt10" status="warning">
							{ __( 'Nothing is stored in WordPress in this mode. The visitor is sent straight to your email provider.', 'section-collection' ) }
						</Notice>
						<TextareaControl
							className="mt10"
							label={ __( 'Form action URL (https)', 'section-collection' ) }
							placeholder="https://example.us1.list-manage.com/subscribe/post?u=…&id=…"
							rows={ 3 }
							value={ externalUrl }
							onChange={ ( v ) => updateForm( 'externalAction', v.trim() ) }
							help={ externalInvalid
								? __( 'Only https:// URLs are accepted. This form will not submit until a valid URL is set.', 'section-collection' )
								: __( 'Copy the action URL from your Mailchimp, ConvertKit, Brevo or MailerLite embedded form.', 'section-collection' ) }
						/>
						<TextControl
							className="mt10"
							label={ __( 'Email field name', 'section-collection' ) }
							value={ form?.externalEmailField }
							onChange={ ( v ) => updateForm( 'externalEmailField', v ) }
						/>
						<TextControl
							className="mt10"
							label={ __( 'Name field name', 'section-collection' ) }
							value={ form?.externalNameField }
							onChange={ ( v ) => updateForm( 'externalNameField', v ) }
						/>
						<ToggleControl
							className="mt10"
							label={ __( 'Open provider page in a new tab', 'section-collection' ) }
							checked={ !! form?.externalNewTab }
							onChange={ ( v ) => updateForm( 'externalNewTab', v ) }
						/>
					</>
				) }

				<SelectControl
					className="mt10"
					label={ __( 'Form layout', 'section-collection' ) }
					value={ form?.layout }
					options={ formLayoutOptions }
					onChange={ ( v ) => updateForm( 'layout', v ) }
				/>
				<SelectControl
					className="mt10"
					label={ __( 'Button icon', 'section-collection' ) }
					value={ form?.buttonIcon }
					options={ buttonIconOptions }
					onChange={ ( v ) => updateForm( 'buttonIcon', v ) }
				/>
			</PanelBody>

			{ elements?.isConsent && (
				<PanelBody className="bPlPanelBody" title={ __( 'Consent & Privacy', 'section-collection' ) } initialOpen={ false }>
					<TextControl
						label={ __( 'Consent text', 'section-collection' ) }
						value={ content?.consentText }
						onChange={ ( v ) => updateContent( 'consentText', v ) }
						help={ __( 'Use {privacy} where the privacy link should appear.', 'section-collection' ) }
					/>
					<TextControl
						className="mt10"
						label={ __( 'Privacy link label', 'section-collection' ) }
						value={ content?.privacyLabel }
						onChange={ ( v ) => updateContent( 'privacyLabel', v ) }
					/>
					<TextControl
						className="mt10"
						label={ __( 'Privacy page URL', 'section-collection' ) }
						placeholder="https://…"
						value={ content?.privacyUrl }
						onChange={ ( v ) => updateContent( 'privacyUrl', v ) }
					/>
					<TextControl
						className="mt10"
						label={ __( 'Consent required message', 'section-collection' ) }
						value={ content?.consentErrorMessage }
						onChange={ ( v ) => updateContent( 'consentErrorMessage', v ) }
					/>
				</PanelBody>
			) }

			{ elements?.isBenefits && (
				<PanelBody className="bPlPanelBody" title={ __( 'Benefits', 'section-collection' ) } initialOpen={ false }>
					<ItemsPanel
						attributes={ attributes }
						setAttributes={ setAttributes }
						arrKey="benefits"
						newItem={ NEW_BENEFIT() }
						ItemSettings={ BenefitItemSettings }
						itemLabel={ __( 'Benefit', 'section-collection' ) }
						design="sortable"
					/>
				</PanelBody>
			) }

			{ elements?.isSocialProof && (
				<PanelBody className="bPlPanelBody" title={ __( 'Social Proof', 'section-collection' ) } initialOpen={ false }>
					<TextControl
						label={ __( 'Proof text', 'section-collection' ) }
						value={ content?.proofText }
						onChange={ ( v ) => updateContent( 'proofText', v ) }
					/>
					<ItemsPanel
						className="mt10"
						attributes={ attributes }
						setAttributes={ setAttributes }
						arrKey="avatars"
						newItem={ NEW_AVATAR() }
						ItemSettings={ AvatarItemSettings }
						itemLabel={ __( 'Avatar', 'section-collection' ) }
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
