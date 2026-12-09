import { useId, useRef, useState, useEffect } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { safeHref } from '../../../utils/security';
import { buttonIcons, checkIcon, errorIcon, mailIcon, spinnerIcon } from '../../utils/icons';
import { avatarColor, isRichTextEmpty } from '../../utils/functions';
import { sanitizeHTML } from '../../../../../bpl-tools/utils/common';
import { EMAIL_RE, HONEYPOT_FIELD, useSubscribe } from '../../utils/submit';

/**
 * Shared, presentational newsletter building blocks. Each Components/Frontend/
 * StyleN.js composes them differently so the five layouts stay genuinely
 * distinct while sharing one implementation of every element.
 *
 * `renderHeading` / `renderSubheading` are render props supplied ONLY from
 * Edit.js (canvas <RichText>). This file never imports RichText, because it is
 * also bundled into the public view.js and importing `@wordpress/block-editor`
 * there would drag the whole editor onto the page.
 */

export const NlIcon = ( { elements } ) => {
	if ( ! elements.isIcon ) return null;
	return (
		<span className="bpsc-nl-icon" aria-hidden="true">
			{ mailIcon }
		</span>
	);
};

export const NlHeading = ( { content, elements, renderHeading, renderSubheading } ) => {
	const { eyebrow, heading, subheading } = content;

	const headingNode = renderHeading
		? ( elements.isHeading ? renderHeading() : null )
		: ( elements.isHeading && ! isRichTextEmpty( heading ) && (
			<h2 className="bpsc-nl-heading" dangerouslySetInnerHTML={ { __html: sanitizeHTML( heading ) } } />
		) );
	const subheadingNode = renderSubheading
		? ( elements.isSubheading ? renderSubheading() : null )
		: ( elements.isSubheading && ! isRichTextEmpty( subheading ) && (
			<p className="bpsc-nl-subheading" dangerouslySetInnerHTML={ { __html: sanitizeHTML( subheading ) } } />
		) );

	return (
		<>
			{ elements.isEyebrow && eyebrow && <span className="bpsc-nl-eyebrow">{ eyebrow }</span> }
			{ headingNode }
			{ subheadingNode }
		</>
	);
};

export const BenefitList = ( { benefits = [], elements } ) => {
	if ( ! elements.isBenefits || ! benefits.length ) return null;
	return (
		<ul className="bpsc-nl-benefits">
			{ benefits.map( ( b, i ) => (
				<li key={ b.id || i }>
					<span className="bpsc-nl-benefit-icon" aria-hidden="true">{ checkIcon }</span>
					<span>{ b.text }</span>
				</li>
			) ) }
		</ul>
	);
};

export const SocialProof = ( { avatars = [], content, elements } ) => {
	if ( ! elements.isSocialProof ) return null;
	if ( ! avatars.length && ! content.proofText ) return null;
	return (
		<div className="bpsc-nl-proof">
			{ !! avatars.length && (
				<div className="bpsc-nl-avatars" aria-hidden="true">
					{ avatars.map( ( a, i ) => (
						<span
							className="bpsc-nl-avatar"
							key={ a.id || i }
							style={ a.image?.url ? undefined : { backgroundColor: avatarColor( a.name, i ) } }
						>
							{ a.image?.url
								? <img src={ a.image.url } alt="" />
								: String( a.name || '?' ).charAt( 0 ).toUpperCase() }
						</span>
					) ) }
				</div>
			) }
			{ content.proofText && <span className="bpsc-nl-proof-text">{ content.proofText }</span> }
		</div>
	);
};

export const NlImage = ( { content, elements } ) => {
	if ( ! elements.isImage ) return null;
	const image = content.image;
	return (
		<div className="bpsc-nl-image">
			{ image?.url
				? <img src={ image.url } alt={ image.alt || '' } loading="lazy" />
				: <div className="bpsc-nl-image-placeholder" aria-hidden="true">{ mailIcon }</div> }
		</div>
	);
};

const ConsentLabel = ( { content, isEditor } ) => {
	const parts = String( content.consentText || '' ).split( '{privacy}' );
	const label = content.privacyLabel || __( 'Privacy Policy', 'section-collection' );
	const link = content.privacyUrl
		? (
			<a
				className="bpsc-nl-privacy-link"
				href={ safeHref( content.privacyUrl ) }
				target="_blank"
				rel="noopener noreferrer"
				tabIndex={ isEditor ? -1 : 0 }
				onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }
			>
				{ label }
			</a>
		)
		: <span className="bpsc-nl-privacy-link">{ label }</span>;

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

/**
 * The form. `store` mode posts JSON to the Section Collection endpoint;
 * `external` mode is a plain browser form POST to the provider's action URL
 * (nothing is stored in WordPress). In the editor the form is inert and the
 * visible state is driven by `previewState`.
 */
export const SubscribeForm = ( { attributes, isEditor, previewState = 'idle' } ) => {
	const { content, elements, form, runtime } = attributes;
	const uid = useId();
	const emailId = `${ uid }-email`;
	const nameId = `${ uid }-name`;
	const consentId = `${ uid }-consent`;
	const statusId = `${ uid }-status`;

	const isExternal = 'external' === form?.mode;
	const { status: liveStatus, message: liveMessage, submit, fail } = useSubscribe( { runtime, content, form } );

	const [ email, setEmail ] = useState( '' );
	const [ name, setName ] = useState( '' );
	const [ consent, setConsent ] = useState( false );
	const [ honeypot, setHoneypot ] = useState( '' );

	const emailRef = useRef( null );
	const consentRef = useRef( null );
	const statusRef = useRef( null );
	const lastStatus = useRef( 'idle' );
	const failField = useRef( 'email' ); // which field a validation failure belongs to

	const status = isEditor ? previewState : liveStatus;
	let message = liveMessage;
	if ( isEditor ) {
		message = 'success' === previewState ? content.successMessage : ( 'error' === previewState ? content.errorMessage : '' );
	}

	// Focus management (front end only): success -> status region, error -> the email field.
	useEffect( () => {
		if ( isEditor || lastStatus.current === liveStatus ) return;
		lastStatus.current = liveStatus;
		if ( 'success' === liveStatus ) {
			setEmail( '' );
			setName( '' );
			setConsent( false );
			statusRef.current?.focus();
		} else if ( 'error' === liveStatus ) {
			const target = 'consent' === failField.current ? consentRef.current : emailRef.current;
			failField.current = 'email';
			target?.focus();
		}
	}, [ liveStatus, isEditor ] );

	const action = isExternal && form.externalAction && /^https:\/\//i.test( form.externalAction ) ? form.externalAction : undefined;

	const onSubmit = ( e ) => {
		if ( isEditor ) {
			e.preventDefault();
			return;
		}

		if ( ! EMAIL_RE.test( email.trim() ) ) {
			e.preventDefault();
			failField.current = 'email';
			fail( content.invalidEmailMessage );
			emailRef.current?.focus();
			return;
		}
		if ( elements.isConsent && ! consent ) {
			e.preventDefault();
			failField.current = 'consent';
			fail( content.consentErrorMessage );
			consentRef.current?.focus();
			return;
		}
		if ( isExternal ) {
			if ( ! action ) {
				// No valid https action URL configured: never post to the current page.
				e.preventDefault();
				fail( content.errorMessage );
			}
			// Otherwise let the browser post the form to the provider.
			return;
		}

		e.preventDefault();
		submit( { email: email.trim(), name: name.trim(), consent, honeypot } );
	};

	const emailName = isExternal ? ( form.externalEmailField || 'EMAIL' ) : 'email';
	const nameName = isExternal ? ( form.externalNameField || 'FNAME' ) : 'name';
	const isLoading = 'loading' === status;
	const BtnIcon = isLoading ? spinnerIcon : buttonIcons[ form?.buttonIcon ];
	const layout = 'stacked' === form?.layout ? 'stacked' : 'inline';

	return (
		<div className={ `bpsc-nl-form-wrap bpsc-nl-state-${ status }` }>
			<form
				className={ `bpsc-nl-form bpsc-nl-layout-${ layout }` }
				method={ isExternal ? 'post' : undefined }
				action={ isEditor ? undefined : action }
				target={ isExternal && form.externalNewTab ? '_blank' : undefined }
				rel={ isExternal && form.externalNewTab ? 'noopener noreferrer' : undefined }
				noValidate
				onSubmit={ onSubmit }
			>
				<div className="bpsc-nl-fields">
					{ elements.isNameField && (
						<div className="bpsc-nl-field">
							<label className="bpsc-nl-sr-only" htmlFor={ nameId }>{ __( 'Name', 'section-collection' ) }</label>
							<input
								id={ nameId }
								className="bpsc-nl-input"
								type="text"
								name={ nameName }
								autoComplete="name"
								placeholder={ content.namePlaceholder }
								value={ name }
								onChange={ ( e ) => setName( e.target.value ) }
							/>
						</div>
					) }
					<div className="bpsc-nl-row">
						<div className="bpsc-nl-field bpsc-nl-field-email">
							<label className="bpsc-nl-sr-only" htmlFor={ emailId }>{ __( 'Email address', 'section-collection' ) }</label>
							<input
								id={ emailId }
								ref={ emailRef }
								className="bpsc-nl-input"
								type="email"
								name={ emailName }
								autoComplete="email"
								required
								placeholder={ content.placeholder }
								aria-invalid={ 'error' === status ? 'true' : undefined }
								aria-describedby={ statusId }
								value={ email }
								onChange={ ( e ) => setEmail( e.target.value ) }
							/>
						</div>
						<button
							type="submit"
							className="bpsc-nl-btn"
							disabled={ isLoading }
							aria-busy={ isLoading ? 'true' : undefined }
							tabIndex={ isEditor ? -1 : undefined }
						>
							<span className="bpsc-nl-btn-text">{ content.buttonText }</span>
							{ BtnIcon && <span className="bpsc-nl-btn-icon" aria-hidden="true">{ BtnIcon }</span> }
						</button>
					</div>

					{ elements.isConsent && (
						<div className="bpsc-nl-consent">
							<input
								id={ consentId }
								ref={ consentRef }
								type="checkbox"
								name={ isExternal ? 'consent' : undefined }
								checked={ consent }
								required
								onChange={ ( e ) => setConsent( e.target.checked ) }
							/>
							<label htmlFor={ consentId }>
								<ConsentLabel content={ content } isEditor={ isEditor } />
							</label>
						</div>
					) }
				</div>

				{ ! isExternal && (
					<div className="bpsc-nl-hp" aria-hidden="true">
						<input
							type="text"
							name={ HONEYPOT_FIELD }
							tabIndex={ -1 }
							// Browsers and password managers ignore autocomplete="off" on
							// fields they recognise, and an autofilled trap silently drops
							// a real signup — so use an unrecognisable name plus the
							// managers' own opt-out attributes.
							autoComplete="new-password"
							data-lpignore="true"
							data-1p-ignore="true"
							data-bwignore="true"
							data-form-type="other"
							value={ honeypot }
							onChange={ ( e ) => setHoneypot( e.target.value ) }
						/>
					</div>
				) }
			</form>

			<div
				id={ statusId }
				ref={ statusRef }
				className={ `bpsc-nl-status bpsc-nl-status-${ status }` }
				role="status"
				aria-live="polite"
				tabIndex={ -1 }
			>
				{ message && ( 'success' === status || 'error' === status ) && (
					<>
						<span className="bpsc-nl-status-icon" aria-hidden="true">{ 'success' === status ? checkIcon : errorIcon }</span>
						<span className="bpsc-nl-status-text">{ message }</span>
					</>
				) }
			</div>
		</div>
	);
};

export const FinePrint = ( { content, elements } ) => {
	if ( ! elements.isFinePrint || ! content.finePrint ) return null;
	return <p className="bpsc-nl-fineprint">{ content.finePrint }</p>;
};
