import { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { BlockPreview } from '@wordpress/block-editor';
import { parse } from '@wordpress/blocks';
import { Spinner } from '@wordpress/components';

import ImportButton from './ImportButton';
import { lockIcon } from '../utils/icons';

const isProItem = ( item ) => Array.isArray( item.category ) && item.category.includes( 'pro' );

const Templates = ( { type, templates, templatesLoading, mainLoading, access = 'all', bblocks, setShow } ) => {
	// Free/Pro is a client-side filter so it can combine with any category.
	// `pro` = explicitly tagged pro; `free` = everything else.
	const visible = ( templates || [] ).filter( ( item ) => {
		if ( 'pro' === access ) {
			return isProItem( item );
		}
		if ( 'free' === access ) {
			return ! isProItem( item );
		}
		return true;
	} );

	// Delay the "loading" state a touch so fast responses don't flash a spinner.
	const [ showSpinner, setShowSpinner ] = useState( false );
	useEffect( () => {
		let t;
		if ( templatesLoading ) {
			t = setTimeout( () => setShowSpinner( true ), 400 );
		} else {
			setShowSpinner( false );
		}
		return () => clearTimeout( t );
	}, [ templatesLoading ] );

	if ( ! visible.length ) {
		// Distinguish "nothing loaded" from "access filter hid this page".
		const filteredOut = ! templatesLoading && templates?.length && 'all' !== access;

		return (
			<div className="scTLGridState">
				{ mainLoading || showSpinner ? (
					<Spinner />
				) : (
					<p className="scTLEmpty">
						{ filteredOut
							? ( 'pro' === access
								? __( 'No Pro templates on this page. Try “Load More”.', 'section-collection' )
								: __( 'No Free templates on this page. Try “Load More”.', 'section-collection' ) )
							: __( 'No templates found.', 'section-collection' ) }
					</p>
				) }
			</div>
		);
	}

	return (
		<div className={ `scTLGrid ${ type === 'pages' ? 'isPages' : '' }` }>
			{ visible.map( ( item, index ) => {
				const { original_content: originalContent, thumbnail, title } = item;
				const isPro = isProItem( item );

				return (
					<article className="scTLCard" key={ item.ID || index }>
						<div className="scTLCardPreview">
							{ thumbnail ? (
								<img src={ thumbnail } alt={ title } loading="lazy" />
							) : (
								<div className="scTLBlockPreview">
									<BlockPreview blocks={ parse( originalContent || '' ) } viewportWidth={ 1400 } />
								</div>
							) }

							{ isPro && (
								<span className="scTLProBadge">{ lockIcon } { __( 'Pro', 'section-collection' ) }</span>
							) }

							<div className="scTLCardOverlay">
								<ImportButton item={ item } bblocks={ bblocks } setShow={ setShow } />
							</div>
						</div>

						{ title && <h4 className="scTLCardTitle" dangerouslySetInnerHTML={ { __html: title } } /> }
					</article>
				);
			} ) }
		</div>
	);
};

export default Templates;
