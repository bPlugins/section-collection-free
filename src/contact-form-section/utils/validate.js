import { LIMITS } from './options';

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Translate a server / client error code into the block's own editable message. */
export const codeMessage = ( code, content = {}, key = '' ) => {
	switch ( code ) {
		case 'required':
			return 'consent' === key ? content.consentErrorMessage : content.requiredMessage;
		case 'invalid':
			return 'phone' === key ? content.invalidPhoneMessage : content.invalidEmailMessage;
		case 'too_long':
			return content.tooLongMessage;
		case 'choice':
			return content.choiceMessage;
		default:
			return content.errorMessage;
	}
};

/**
 * Client-side mirror of the server rules. UX only - the server re-validates
 * everything against its own stored configuration.
 *
 * @param {Object} values  { name, email, phone, subject, choice, message, consent }
 * @param {Object} fields  The `fields` attribute.
 * @return {Object} field key -> error code ('required' | 'invalid' | 'too_long').
 */
export const validateValues = ( values, fields ) => {
	const errors = {};
	const text = ( key ) => String( values[ key ] || '' ).trim();
	const on = ( key ) => !! fields?.[ key ]?.on;
	const req = ( key ) => !! fields?.[ key ]?.required;

	const email = text( 'email' );
	if ( ! email ) {
		errors.email = 'required';
	} else if ( ! EMAIL_RE.test( email ) || email.length > LIMITS.email ) {
		errors.email = 'invalid';
	}

	[ 'name', 'subject', 'message' ].forEach( ( key ) => {
		if ( ! on( key ) ) return;
		const value = text( key );
		if ( ! value ) {
			if ( req( key ) ) errors[ key ] = 'required';
		} else if ( value.length > LIMITS[ key ] ) {
			errors[ key ] = 'too_long';
		}
	} );

	if ( on( 'phone' ) ) {
		const phone = text( 'phone' );
		const len = phone.replace( /[^0-9+\-().\s]/g, '' ).trim().length;
		if ( ! phone ) {
			if ( req( 'phone' ) ) errors.phone = 'required';
		} else if ( len < 5 || len > 30 ) {
			errors.phone = 'invalid';
		}
	}

	if ( on( 'dropdown' ) && req( 'dropdown' ) && ! text( 'choice' ) ) {
		errors.choice = 'required';
	}

	if ( on( 'consent' ) && req( 'consent' ) && ! values.consent ) {
		errors.consent = 'required';
	}

	return errors;
};

/** Order the fields appear in, used to focus the first invalid one. */
export const FIELD_ORDER = [ 'name', 'email', 'phone', 'subject', 'choice', 'message', 'consent' ];
