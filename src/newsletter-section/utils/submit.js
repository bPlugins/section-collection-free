import { useState, useCallback, useRef } from '@wordpress/element';
import { safeHref } from '../../utils/security';

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Honeypot field name - must match BPSCRestController::HONEYPOT_FIELD. */
export const HONEYPOT_FIELD = 'bpsc_hp_token';

/**
 * Subscribe state machine: idle -> loading -> success | error.
 *
 * Only used in "store" mode; external mode is a plain browser form POST.
 * Nothing here ever sees the admin-notification recipient: the server sends
 * only an opaque `formId` in `runtime`.
 *
 * @param {Object} args
 * @param {Object} args.runtime { endpoint, formId, sourceId } from render.php.
 * @param {Object} args.content Messages.
 * @param {Object} args.form    Form settings (redirectUrl).
 */
export const useSubscribe = ( { runtime, content, form } ) => {
	const [ status, setStatus ] = useState( 'idle' );
	const [ message, setMessage ] = useState( '' );
	const pending = useRef( false );

	const submit = useCallback(
		async ( { email, name, consent, honeypot } ) => {
			if ( pending.current ) return;

			if ( ! EMAIL_RE.test( email || '' ) ) {
				setStatus( 'error' );
				setMessage( content?.invalidEmailMessage );
				return;
			}

			if ( ! runtime?.endpoint ) {
				setStatus( 'error' );
				setMessage( content?.errorMessage );
				return;
			}

			pending.current = true;
			setStatus( 'loading' );
			setMessage( '' );

			try {
				const response = await window.fetch( runtime.endpoint, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify( {
						email,
						name: name || '',
						consent: consent ? 1 : 0,
						[ HONEYPOT_FIELD ]: honeypot || '',
						form_id: runtime.formId || '',
						source_id: runtime.sourceId || 0,
						source_url: window.location.href,
					} ),
				} );

				if ( response.ok ) {
					setStatus( 'success' );
					setMessage( content?.successMessage );

					const target = form?.redirectUrl ? safeHref( form.redirectUrl, '' ) : '';
					if ( target && /^(https?:\/\/|\/)/i.test( target ) ) {
						window.setTimeout( () => window.location.assign( target ), 900 );
					}
				} else if ( 429 === response.status ) {
					setStatus( 'error' );
					setMessage( content?.rateLimitMessage );
				} else if ( 400 === response.status ) {
					setStatus( 'error' );
					setMessage( content?.invalidEmailMessage );
				} else {
					setStatus( 'error' );
					setMessage( content?.errorMessage );
				}
			} catch ( e ) {
				setStatus( 'error' );
				setMessage( content?.errorMessage );
			} finally {
				pending.current = false;
			}
		},
		[ runtime, content, form ]
	);

	const fail = useCallback( ( text ) => {
		setStatus( 'error' );
		setMessage( text );
	}, [] );

	return { status, message, submit, fail };
};
