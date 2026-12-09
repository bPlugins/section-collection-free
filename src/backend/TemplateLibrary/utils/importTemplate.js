import { parse } from '@wordpress/blocks';
import { dispatch } from '@wordpress/data';

import { nonce } from './config';

/**
 * Localize a template's images (server side) and insert its blocks into the
 * editor. Shared by the Import button and the post-reload auto-resume.
 *
 * @param {string} originalContent Raw block markup from the template API.
 * @return {Promise<boolean>} Resolves true on a successful insert.
 */
export const importTemplate = ( originalContent ) =>
	new Promise( ( resolve, reject ) => {
		if ( ! originalContent ) {
			reject( new Error( 'Empty template' ) );
			return;
		}

		wp.ajax
			.post( 'bpsc_template_import', { _wpnonce: nonce, original_content: originalContent } )
			.done( ( res ) => {
				if ( ! res ) {
					reject( new Error( 'Empty response' ) );
					return;
				}

				const content = res
					.replaceAll( '\\"', '"' )
					.replaceAll( '\\\\u003cbr\\\\u003e', '<br/>' )
					.replaceAll( '\\\\u003cstrong\\\\u003e', '<strong>' )
					.replaceAll( '\\\\u003c/strong\\\\u003e', '</strong>' )
					.replaceAll( '\\\\u003cem\\\\u003e', '<em>' )
					.replaceAll( '\\\\u003c/em\\\\u003e', '</em>' );

				try {
					const blocks = parse( content );
					dispatch( 'core/block-editor' ).insertBlocks( blocks );
					resolve( true );
				} catch ( error ) {
					reject( error );
				}
			} )
			.fail( ( error ) => reject( error ) );
	} );

export default importTemplate;
