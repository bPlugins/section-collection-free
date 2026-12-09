import { useId, useRef, useState, useEffect } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { safeHref } from '../../../utils/security';
import { sanitizeHTML } from '../../../../../bpl-tools/utils/common';
import {
	buttonIcons,
	checkIcon,
	chevronIcon,
	clockIcon,
	errorIcon,
	mailIcon,
	phoneIcon,
	pinIcon,
	socialIcons,
	socialLabels,
	spinnerIcon,
} from '../../utils/icons';
import { isRichTextEmpty } from '../../utils/functions';
import { HONEYPOT_FIELD, useContactSubmit } from '../../utils/submit';
import { FIELD_ORDER, codeMessage, validateValues } from '../../utils/validate';
import { LIMITS } from '../../utils/options';

/**
 * Shared, presentational contact building blocks. Each Components/Frontend/
 * StyleN.js composes them differently so the five layouts stay genuinely
 * distinct while sharing one implementation of every element.
 *
 * `renderHeading` / `renderText` are render props supplied ONLY from Edit.js
 * (canvas <RichText>). This file never imports RichText, because it is also
 * bundled into the public view.js and importing `@wordpress/block-editor`
 * there would drag the whole editor onto the page.
 */

export const CfHeading = ( { content, elements, renderHeading, renderText } ) => {
	const { eyebrow, heading, text } = content;

	const headingNode = renderHeading
		? ( elements.isHeading ? renderHeading() : null )
		: ( elements.isHeading && ! isRichTextEmpty( heading ) && (
			<h2 className="bpsc-cf-heading" dangerouslySetInnerHTML={ { __html: sanitizeHTML( heading ) } } />
		) );
	const textNode = renderText
		? ( elements.isText ? renderText() : null )
		: ( elements.isText && ! isRichTextEmpty( text ) && (
			<p className="bpsc-cf-text" dangerouslySetInnerHTML={ { __html: sanitizeHTML( text ) } } />
		) );

	return (
		<div className="bpsc-cf-copy">
			{ elements.isEyebrow && eyebrow && <span className="bpsc-cf-eyebrow">{ eyebrow }</span> }
			{ headingNode }
			{ textNode }
		</div>
	);
};

const telHref = ( phone ) => `tel:${ String( phone ).replace( /[^0-9+]/g, '' ) }`;
const mailHref = ( email ) => `mailto:${ encodeURIComponent( String( email ).trim() ).replace( /%40/g, '@' ) }`;

const InfoItem = ( { icon, label, children } ) => (
	<li className="bpsc-cf-info-item">
		<span className="bpsc-cf-info-icon" aria-hidden="true">{ icon }</span>
		<div className="bpsc-cf-info-body">
			{ label && <span className="bpsc-cf-info-label">{ label }</span> }
			{ children }
		</div>
	</li>
);

export const InfoList = ( { info = {}, hours = [], elements, isEditor } ) => {
	const showPhone = elements.isPhone && info.phone;
	const showEmail = elements.isEmail && info.email;
	const showAddress = elements.isAddress && info.address;
	const showHours = elements.isHours && hours.length > 0;
	if ( ! showPhone && ! showEmail && ! showAddress && ! showHours ) return null;

	return (
		<ul className="bpsc-cf-info">
			{ showPhone && (
				<InfoItem icon={ phoneIcon } label={ info.phoneLabel }>
					<a className="bpsc-cf-info-value" href={ telHref( info.phone ) } tabIndex={ isEditor ? -1 : undefined } onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }>
						{ info.phone }
					</a>
				</InfoItem>
			) }
			{ showEmail && (
				<InfoItem icon={ mailIcon } label={ info.emailLabel }>
					<a className="bpsc-cf-info-value" href={ mailHref( info.email ) } tabIndex={ isEditor ? -1 : undefined } onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }>
						{ info.email }
					</a>
				</InfoItem>
			) }
			{ showAddress && (
				<InfoItem icon={ pinIcon } label={ info.addressLabel }>
					<span className="bpsc-cf-info-value">{ info.address }</span>
				</InfoItem>
			) }
			{ showHours && (
				<InfoItem icon={ clockIcon } label={ info.hoursLabel }>
					<ul className="bpsc-cf-hours">
						{ hours.map( ( h, i ) => (
							<li key={ h.id || i }>
								<span className="bpsc-cf-hours-day">{ h.day }</span>
								<span className="bpsc-cf-hours-time">{ h.time }</span>
							</li>
						) ) }
					</ul>
				</InfoItem>
			) }
		</ul>
	);
};

export const SocialLinks = ( { social = [], elements, isEditor } ) => {
	if ( ! elements.isSocial ) return null;
	// On the public page only networks with a URL are shown; the editor shows all of them.
	const items = social.filter( ( s ) => socialIcons[ s.network ] && ( isEditor || s.url ) );
	if ( ! items.length ) return null;

	return (
		<div className="bpsc-cf-links">
			{ items.map( ( s, i ) => {
				const label = socialLabels[ s.network ];
				return s.url && ! isEditor ? (
					<a
						key={ s.id || i }
						className="bpsc-cf-link"
						href={ safeHref( s.url ) }
						target="_blank"
						rel="noopener noreferrer"
						aria-label={ label }
					>
						{ socialIcons[ s.network ] }
					</a>
				) : (
					<span key={ s.id || i } className="bpsc-cf-link" role="img" aria-label={ label }>
						{ socialIcons[ s.network ] }
					</span>
				);
			} ) }
		</div>
	);
};

export const FormTitle = ( { content, elements } ) => {
	if ( ! elements.isFormTitle || ! content.formTitle ) return null;
	return <h3 className="bpsc-cf-form-title">{ content.formTitle }</h3>;
};

export const FinePrint = ( { content, elements } ) => {
	if ( ! elements.isFinePrint || ! content.finePrint ) return null;
	return <p className="bpsc-cf-fineprint">{ content.finePrint }</p>;
};

const ConsentLabel = ( { consent, isEditor } ) => {
	const parts = String( consent.text || '' ).split( '{privacy}' );
	const label = consent.privacyLabel || __( 'Privacy Policy', 'section-collection' );
	const link = consent.privacyUrl
		? (
			<a
				className="bpsc-cf-privacy-link"
				href={ safeHref( consent.privacyUrl ) }
				target="_blank"
				rel="noopener noreferrer"
				tabIndex={ isEditor ? -1 : 0 }
				onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }
			>
				{ label }
			</a>
		)
		: <span className="bpsc-cf-privacy-link">{ label }</span>;

	return (
		<>
			{ parts.map( ( part, i ) => (
				<span key={ i }>
					{ part }
					{ i < parts.length - 1 && link }
				</span>
			) ) }
		</>
	);
};

/** One row per field: label above the control, error underneath. Defined at module level so inputs never remount while typing. */
const FieldRow = ( { fieldKey, errKey, fields, errors, baseId, children } ) => {
	const cfg = fields?.[ fieldKey ] || {};
	const key = errKey || fieldKey;
	const error = errors[ key ];
	const id = `${ baseId }-${ key }`;
	return (
		<div className={ `bpsc-cf-field bpsc-cf-w-${ 'half' === cfg.width ? 'half' : 'full' } bpsc-cf-f-${ fieldKey }` }>
			<label className="bpsc-cf-label" htmlFor={ id }>
				{ cfg.label }
				{ cfg.required && <span className="bpsc-cf-req" aria-hidden="true"> *</span> }
			</label>
			{ children( {
				id,
				'aria-required': cfg.required ? 'true' : undefined,
				'aria-invalid': error ? 'true' : undefined,
				'aria-describedby': error ? `${ id }-err` : undefined,
			}, cfg ) }
			{ error && (
				<p className="bpsc-cf-error" id={ `${ id }-err` } role="alert">{ error }</p>
			) }
		</div>
	);
};

const EMPTY_VALUES = { name: '', email: '', phone: '', subject: '', choice: '', message: '', consent: false };

/**
 * The form. Posts JSON to the Section Collection endpoint. In the editor the
 * form is inert and the visible state is driven by `previewState`.
 */
export const ContactForm = ( { attributes, isEditor, previewState = 'idle' } ) => {
	const { content, fields, dropdownOptions = [], form, runtime } = attributes;
	const uid = useId();
	const ids = ( key ) => `${ uid }-${ key }`;

	const { status: liveStatus, message: liveMessage, serverErrors, submit, reset } = useContactSubmit( { runtime, content, form } );

	const [ values, setValues ] = useState( EMPTY_VALUES );
	const [ honeypot, setHoneypot ] = useState( '' );
	const [ errors, setErrors ] = useState( {} );

	const statusRef = useRef( null );
	const refs = useRef( {} );
	const lastStatus = useRef( 'idle' );

	const status = isEditor ? previewState : liveStatus;
	let message = liveMessage;
	if ( isEditor ) {
		message = 'success' === previewState ? content.successMessage : ( 'error' === previewState ? content.errorMessage : '' );
	}

	const focusFirst = ( errs ) => {
		const first = FIELD_ORDER.find( ( key ) => errs[ key ] );
		if ( first ) refs.current[ first ]?.focus();
	};

	// Server-side field errors (400) -> inline errors + focus the first one.
	useEffect( () => {
		if ( isEditor || ! Object.keys( serverErrors ).length ) return;
		setErrors( serverErrors );
		focusFirst( serverErrors );
	}, [ serverErrors, isEditor ] );

	// Focus management (front end only): success -> status region.
	useEffect( () => {
		if ( isEditor || lastStatus.current === liveStatus ) return;
		lastStatus.current = liveStatus;
		if ( 'success' === liveStatus ) {
			if ( false !== form?.resetOnSuccess ) {
				setValues( EMPTY_VALUES );
			}
			setErrors( {} );
			statusRef.current?.focus();
		}
	}, [ liveStatus, isEditor, form?.resetOnSuccess ] );

	const setValue = ( key, value ) => {
		setValues( ( v ) => ( { ...v, [ key ]: value } ) );
		if ( errors[ key ] ) {
			setErrors( ( e ) => {
				const next = { ...e };
				delete next[ key ];
				return next;
			} );
		}
	};

	const checkField = ( key ) => {
		const errs = validateValues( values, fields );
		setErrors( ( e ) => {
			const next = { ...e };
			if ( errs[ key ] ) next[ key ] = codeMessage( errs[ key ], content, key );
			else delete next[ key ];
			return next;
		} );
	};

	const onSubmit = ( e ) => {
		e.preventDefault();
		if ( isEditor ) return;

		const errs = validateValues( values, fields );
		if ( Object.keys( errs ).length ) {
			const messages = {};
			Object.keys( errs ).forEach( ( key ) => {
				messages[ key ] = codeMessage( errs[ key ], content, key );
			} );
			setErrors( messages );
			focusFirst( messages );
			return;
		}

		// Only the keys of enabled fields are sent.
		const body = { email: values.email.trim(), [ HONEYPOT_FIELD ]: honeypot };
		[ 'name', 'phone', 'subject', 'message' ].forEach( ( key ) => {
			if ( fields?.[ key ]?.on ) body[ key ] = values[ key ].trim();
		} );
		if ( fields?.dropdown?.on ) body.choice = values.choice;
		if ( fields?.consent?.on ) body.consent = values.consent ? 1 : 0;
		submit( body );
	};

	const isLoading = 'loading' === status;
	const BtnIcon = isLoading ? spinnerIcon : buttonIcons[ form?.buttonIcon ];
	const keepForm = false === form?.resetOnSuccess;

	const rowProps = { fields, errors, baseId: uid };

	const text = ( fieldKey, type, autoComplete, max ) => (
		<FieldRow { ...rowProps } key={ fieldKey } fieldKey={ fieldKey }>
			{ ( aria, cfg ) => (
				<input
					{ ...aria }
					ref={ ( el ) => { refs.current[ fieldKey ] = el; } }
					className="bpsc-cf-input"
					type={ type }
					name={ fieldKey }
					autoComplete={ autoComplete }
					maxLength={ max }
					placeholder={ cfg.placeholder }
					value={ values[ fieldKey ] }
					onChange={ ( e ) => setValue( fieldKey, e.target.value ) }
					onBlur={ () => values[ fieldKey ] && checkField( fieldKey ) }
				/>
			) }
		</FieldRow>
	);

	const options = ( dropdownOptions || [] ).filter( ( o ) => o && String( o.label || '' ).trim() );

	return (
		<div className={ `bpsc-cf-form-wrap bpsc-cf-state-${ status }${ keepForm ? ' bpsc-cf-keep' : '' }` }>
			<form className="bpsc-cf-form" noValidate onSubmit={ onSubmit }>
				<div className="bpsc-cf-fields">
					{ fields?.name?.on && text( 'name', 'text', 'name', LIMITS.name ) }
					{ text( 'email', 'email', 'email', LIMITS.email ) }
					{ fields?.phone?.on && text( 'phone', 'tel', 'tel', 30 ) }
					{ fields?.subject?.on && text( 'subject', 'text', 'off', LIMITS.subject ) }

					{ fields?.dropdown?.on && options.length > 0 && (
						<FieldRow { ...rowProps } fieldKey="dropdown" errKey="choice">
							{ ( aria, cfg ) => (
								<div className="bpsc-cf-select">
									<select
										{ ...aria }
										ref={ ( el ) => { refs.current.choice = el; } }
										className={ `bpsc-cf-input${ values.choice ? '' : ' bpsc-cf-is-empty' }` }
										name="choice"
										value={ values.choice }
										onChange={ ( e ) => setValue( 'choice', e.target.value ) }
									>
										<option value="">{ cfg.placeholder || __( 'Choose an option', 'section-collection' ) }</option>
										{ options.map( ( o, i ) => (
											<option key={ o.id || i } value={ String( o.label ).trim() }>{ String( o.label ).trim() }</option>
										) ) }
									</select>
									<span className="bpsc-cf-select-icon" aria-hidden="true">{ chevronIcon }</span>
								</div>
							) }
						</FieldRow>
					) }

					{ fields?.message?.on && (
						<FieldRow { ...rowProps } fieldKey="message">
							{ ( aria, cfg ) => (
								<textarea
									{ ...aria }
									ref={ ( el ) => { refs.current.message = el; } }
									className="bpsc-cf-input bpsc-cf-textarea"
									name="message"
									rows={ cfg.rows || 5 }
									maxLength={ LIMITS.message }
									placeholder={ cfg.placeholder }
									value={ values.message }
									onChange={ ( e ) => setValue( 'message', e.target.value ) }
									onBlur={ () => values.message && checkField( 'message' ) }
								/>
							) }
						</FieldRow>
					) }

					{ fields?.consent?.on && (
						<div className="bpsc-cf-field bpsc-cf-w-full bpsc-cf-f-consent">
							<div className="bpsc-cf-consent">
								<input
									id={ ids( 'consent' ) }
									ref={ ( el ) => { refs.current.consent = el; } }
									type="checkbox"
									name="consent"
									checked={ values.consent }
									aria-required={ fields.consent.required ? 'true' : undefined }
									aria-invalid={ errors.consent ? 'true' : undefined }
									aria-describedby={ errors.consent ? `${ ids( 'consent' ) }-err` : undefined }
									onChange={ ( e ) => setValue( 'consent', e.target.checked ) }
								/>
								<label htmlFor={ ids( 'consent' ) }>
									<ConsentLabel consent={ fields.consent } isEditor={ isEditor } />
								</label>
							</div>
							{ errors.consent && (
								<p className="bpsc-cf-error" id={ `${ ids( 'consent' ) }-err` } role="alert">{ errors.consent }</p>
							) }
						</div>
					) }

					<div className={ `bpsc-cf-actions bpsc-cf-w-full${ 'full' === form?.buttonWidth ? ' bpsc-cf-btn-full' : '' }` }>
						<button
							type="submit"
							className="bpsc-cf-btn"
							disabled={ isLoading }
							aria-busy={ isLoading ? 'true' : undefined }
							tabIndex={ isEditor ? -1 : undefined }
						>
							<span className="bpsc-cf-btn-text">{ isLoading ? ( content.sendingText || content.buttonText ) : content.buttonText }</span>
							{ BtnIcon && <span className="bpsc-cf-btn-icon" aria-hidden="true">{ BtnIcon }</span> }
						</button>
					</div>
				</div>

				<div className="bpsc-cf-extra" aria-hidden="true">
					<input
						type="text"
						name={ HONEYPOT_FIELD }
						tabIndex={ -1 }
						// Password managers ignore autocomplete="off" on fields they
						// recognise, and an autofilled trap silently drops a real message,
						// so use an unrecognisable name plus the managers' opt-out attributes.
						autoComplete="new-password"
						data-lpignore="true"
						data-1p-ignore="true"
						data-bwignore="true"
						data-form-type="other"
						value={ honeypot }
						onChange={ ( e ) => setHoneypot( e.target.value ) }
					/>
				</div>
			</form>

			<div
				ref={ statusRef }
				className={ `bpsc-cf-status bpsc-cf-status-${ status }` }
				role="status"
				aria-live="polite"
				tabIndex={ -1 }
			>
				{ 'success' === status && (
					<>
						<span className="bpsc-cf-status-icon" aria-hidden="true">{ checkIcon }</span>
						<div className="bpsc-cf-status-body">
							{ content.successTitle && <strong className="bpsc-cf-status-title">{ content.successTitle }</strong> }
							{ message && <span className="bpsc-cf-status-text">{ message }</span> }
							{ ! isEditor && ! keepForm && (
								<button type="button" className="bpsc-cf-again" onClick={ reset }>
									{ __( 'Send another message', 'section-collection' ) }
								</button>
							) }
						</div>
					</>
				) }
				{ 'error' === status && message && (
					<>
						<span className="bpsc-cf-status-icon" aria-hidden="true">{ errorIcon }</span>
						<div className="bpsc-cf-status-body">
							<span className="bpsc-cf-status-text">{ message }</span>
						</div>
					</>
				) }
			</div>
		</div>
	);
};
