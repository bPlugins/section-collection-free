import { useState, useCallback, useRef } from '@wordpress/element';
import { safeHref } from '../../utils/security';
import { codeMessage } from './validate';

/** Honeypot field name - must match BPSCRestController::HONEYPOT_FIELD. */
export const HONEYPOT_FIELD = 'bpsc_hp_token';

/**
 * Contact submit state machine: idle -> loading -> success | error, plus
 * per-field errors from the server.
 *
 * Nothing here ever sees the notification recipient: the server only sends an
 * opaque `formId` in `runtime`.
 *
 * @param {Object} args
 * @param {Object} args.runtime { endpoint, formId, sourceId } from render.php.
 * @param {Object} args.content Messages.
 * @param {Object} args.form    Form settings (onSuccess, redirectUrl).
 */
export const useContactSubmit = ( { runtime, content, form } ) => {
	const [ status, setStatus ] = useState( 'idle' );
	const [ message, setMessage ] = useState( '' );
	const [ serverErrors, setServerErrors ] = useState( {} );
	const pending = useRef( false );

	const submit = useCallback(
		async ( values ) => {
			if ( pending.current ) return false;

			if ( ! runtime?.endpoint || ! runtime?.formId ) {
				setStatus( 'error' );
				setMessage( content?.errorMessage );
				return false;
			}

			pending.current = true;
			setStatus( 'loading' );
			setMessage( '' );
			setServerErrors( {} );

			let ok = false;
			try {
				const response = await window.fetch( runtime.endpoint, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify( {
						...values,
						form_id: runtime.formId,
						source_id: runtime.sourceId || 0,
						source_url: window.location.href,
					} ),
				} );

				if ( response.ok ) {
					ok = true;
					setStatus( 'success' );
					setMessage( content?.successMessage );

					const target = 'redirect' === form?.onSuccess && form?.redirectUrl ? safeHref( form.redirectUrl, '' ) : '';
					if ( target && /^(https?:\/\/|\/)/i.test( target ) ) {
						window.location.assign( target );
					}
				} else if ( 429 === response.status ) {
					setStatus( 'error' );
					setMessage( content?.rateLimitMessage );
				} else if ( 400 === response.status ) {
					let body = {};
					try {
						body = await response.json();
					} catch ( e ) {
						body = {};
					}
					const fields = body?.data?.fields;
					if ( fields && 'object' === typeof fields ) {
						const mapped = {};
						Object.keys( fields ).forEach( ( key ) => {
							mapped[ key ] = codeMessage( fields[ key ], content, key );
						} );
						setServerErrors( mapped );
						setStatus( 'error' );
						setMessage( '' );
					} else {
						setStatus( 'error' );
						setMessage( content?.errorMessage );
					}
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
			return ok;
		},
		[ runtime, content, form ]
	);

	const reset = useCallback( () => {
		setStatus( 'idle' );
		setMessage( '' );
		setServerErrors( {} );
	}, [] );

	return { status, message, serverErrors, submit, reset };
};
