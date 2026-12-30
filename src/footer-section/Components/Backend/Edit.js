import { useEffect, useRef } from '@wordpress/element';
import { useBlockProps, RichText } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import FooterSection from '../Common/FooterSection';
import { createBackToTopEngine } from '../../utils/backToTopEngine';
import { getEditorDevice } from '../../../utils/editorDevice';

/**
 * The editor canvas stays interactive (see editor-interactivity-policy): the
 * back-to-top button is rendered and styled live, only its two behaviours
 * that would genuinely fight the block editor are turned off —
 * `enableScrollVisibility`/`enableScrollJump` — see backToTopEngine.js for why.
 * Footer/column/social/legal links never navigate on click here either (see
 * FooterParts.js), so clicking around the canvas can't leave the editor.
 */
const Edit = ( props ) => {
	const { attributes, setAttributes, clientId, device } = props;
	const rootRef = useRef( null );

	useEffect( () => {
		const el = rootRef.current;
		if ( ! el ) return undefined;

		const engine = createBackToTopEngine( el, {
			enableScrollVisibility: false,
			enableScrollJump: false,
		} );

		return () => engine.destroy();
	}, [] );

	return (
		<>
			<Settings { ...{ attributes, setAttributes, device } } />

			<div { ...useBlockProps( { ref: rootRef } ) }>
				<Style attributes={ attributes } id={ `block-${ clientId }` } />
				<FooterSection
					attributes={ attributes }
					isEditor={ true }
					renderHeading={ () => (
						<RichText
							tagName="h2"
							className="bpsc-footer-heading"
							value={ attributes.content?.heading }
							onChange={ ( v ) => setAttributes( { content: { ...attributes.content, heading: v } } ) }
							placeholder={ __( 'Add a heading…', 'section-collection' ) }
							allowedFormats={ [ 'core/bold', 'core/italic', 'core/link' ] }
						/>
					) }
					renderSubheading={ () => (
						<RichText
							tagName="p"
							className="bpsc-footer-subheading"
							value={ attributes.content?.subheading }
							onChange={ ( v ) => setAttributes( { content: { ...attributes.content, subheading: v } } ) }
							placeholder={ __( 'Add a sub-heading…', 'section-collection' ) }
							allowedFormats={ [ 'core/bold', 'core/italic', 'core/link' ] }
						/>
					) }
				/>
			</div>
		</>
	);
};

export default withSelect( ( select ) => {
	return {
		device: getEditorDevice( select ),
	};
} )( Edit );
