import { __ } from '@wordpress/i18n';
import { safeHref, cleanHtml } from '../../../utils/security';
import { socialIcons, backToTopIcons } from '../../utils/icons';
import { isRichTextEmpty, formatCopyright } from '../../utils/functions';

/**
 * Shared, presentational footer building blocks. Composed differently by each
 * Components/Frontend/StyleN.js to keep the five layouts genuinely distinct
 * while sharing one implementation of every element (so a colour/behaviour fix
 * only has to happen once).
 *
 * Every interactive bit here (link navigation) respects `isEditor`: in the
 * editor canvas, clicking a footer link must not navigate away from the page
 * being edited (see editor-interactivity-policy) — everything else about the
 * link (its text, styling) stays live so the layout is still fully visible.
 */

export const FooterBrand = ( { content, elements, className = '' } ) => {
	const { logo, brandName, tagline } = content;
	const hasLogo = elements.isLogo && logo?.url;
	const hasName = elements.isBrandName && brandName;
	const hasTagline = elements.isTagline && tagline;

	if ( ! hasLogo && ! hasName && ! hasTagline ) return null;

	return (
		<div className={ `bpsc-footer-brand ${ className }` }>
			{ hasLogo && (
				<div className="bpsc-footer-logo">
					<img src={ logo.url } alt={ logo.alt || brandName || '' } />
				</div>
			) }
			{ ! hasLogo && hasName && (
				<span className="bpsc-footer-brand-name">{ brandName }</span>
			) }
			{ hasLogo && hasName && (
				<span className="bpsc-footer-brand-name bpsc-footer-brand-name-with-logo">{ brandName }</span>
			) }
			{ hasTagline && <p className="bpsc-footer-tagline">{ tagline }</p> }
		</div>
	);
};

/**
 * The optional rich-text heading + sub-heading strip and its CTA button.
 *
 * `renderHeading` / `renderSubheading` are render props supplied ONLY from
 * Edit.js (they return a canvas <RichText>). This shared component never
 * imports RichText itself — it is also used by the front-end view.js bundle,
 * and importing `@wordpress/block-editor` there would drag the whole block
 * editor into the public page (see section-settings-panel-conventions memory).
 */
export const FooterHeadingCta = ( { content, elements, cta, isEditor, renderHeading, renderSubheading } ) => {
	const { heading, subheading } = content;

	const headingNode = renderHeading
		? ( elements.isHeading ? renderHeading() : null )
		: ( elements.isHeading && ! isRichTextEmpty( heading ) && (
			<h2 className="bpsc-footer-heading" dangerouslySetInnerHTML={ { __html: cleanHtml( heading ) } } />
		) );
	const subheadingNode = renderSubheading
		? ( elements.isSubheading ? renderSubheading() : null )
		: ( elements.isSubheading && ! isRichTextEmpty( subheading ) && (
			<p className="bpsc-footer-subheading" dangerouslySetInnerHTML={ { __html: cleanHtml( subheading ) } } />
		) );

	const showCta = elements.isCta && cta?.text;

	if ( ! headingNode && ! subheadingNode && ! showCta ) return null;

	return (
		<div className="bpsc-footer-heading-wrap">
			{ headingNode }
			{ subheadingNode }
			{ showCta && (
				<a
					className="bpsc-footer-cta-btn"
					href={ safeHref( cta.url ) }
					target={ cta.newTab ? '_blank' : undefined }
					rel={ cta.newTab ? 'noopener noreferrer' : undefined }
					tabIndex={ isEditor ? -1 : 0 }
					onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }
				>
					{ cta.text }
				</a>
			) }
		</div>
	);
};

export const FooterColumns = ( { columns = [], isEditor, flatten = false } ) => {
	if ( ! columns.length ) return null;

	if ( flatten ) {
		const links = columns.flatMap( ( c ) => c.links || [] );
		if ( ! links.length ) return null;

		return (
			<ul className="bpsc-footer-links-flat">
				{ links.map( ( link, i ) => (
					<li key={ link.id || i }>
						<a
							className="bpsc-footer-link"
							href={ safeHref( link.url ) }
							target={ link.newTab ? '_blank' : undefined }
							rel={ link.newTab ? 'noopener noreferrer' : undefined }
							tabIndex={ isEditor ? -1 : 0 }
							onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }
						>
							{ link.label }
						</a>
					</li>
				) ) }
			</ul>
		);
	}

	return (
		<div className="bpsc-footer-columns">
			{ columns.map( ( column, ci ) => (
				<div className="bpsc-footer-column" key={ column.id || ci }>
					{ column.heading && (
						<h3 className="bpsc-footer-column-heading">{ column.heading }</h3>
					) }
					{ !! ( column.links || [] ).length && (
						<ul className="bpsc-footer-links">
							{ column.links.map( ( link, li ) => (
								<li key={ link.id || li }>
									<a
										className="bpsc-footer-link"
										href={ safeHref( link.url ) }
										target={ link.newTab ? '_blank' : undefined }
										rel={ link.newTab ? 'noopener noreferrer' : undefined }
										tabIndex={ isEditor ? -1 : 0 }
										onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }
									>
										{ link.label }
									</a>
								</li>
							) ) }
						</ul>
					) }
				</div>
			) ) }
		</div>
	);
};

export const FooterSocialRow = ( { social = [], isEditor, className = '' } ) => {
	if ( ! social.length ) return null;

	const activeLinks = isEditor ? social : social.filter( ( s ) => s.url );
	if ( ! activeLinks.length ) return null;

	return (
		<div className={ `bpsc-footer-social-row ${ className }` }>
			{ activeLinks.map( ( item, i ) => {
				const IconSvg = socialIcons[ item.platform ] || null;
				return (
					<a
						key={ item.id || i }
						className="bpsc-footer-social-btn"
						href={ safeHref( item.url ) }
						target={ item.newTab !== false ? '_blank' : undefined }
						rel={ item.newTab !== false ? 'noopener noreferrer' : undefined }
						aria-label={ item.platform }
						tabIndex={ isEditor ? -1 : 0 }
						onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }
					>
						{ IconSvg }
					</a>
				);
			} ) }
		</div>
	);
};

export const FooterLegalRow = ( { legalLinks = [], isEditor } ) => {
	if ( ! legalLinks.length ) return null;

	return (
		<ul className="bpsc-footer-legal-row">
			{ legalLinks.map( ( link, i ) => (
				<li key={ link.id || i }>
					<a
						className="bpsc-footer-legal-link"
						href={ safeHref( link.url ) }
						target={ link.newTab ? '_blank' : undefined }
						rel={ link.newTab ? 'noopener noreferrer' : undefined }
						tabIndex={ isEditor ? -1 : 0 }
						onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }
					>
						{ link.label }
					</a>
				</li>
			) ) }
		</ul>
	);
};

export const FooterBottomBar = ( { content, elements, legalLinks, isEditor } ) => {
	const copyright = formatCopyright( content?.copyrightText, elements.isAutoYear );

	if ( ! copyright && ! ( elements.isLegalLinks && legalLinks?.length ) ) return null;

	return (
		<div className="bpsc-footer-bottom-bar">
			{ copyright && <span className="bpsc-footer-copyright">{ copyright }</span> }
			{ elements.isLegalLinks && <FooterLegalRow legalLinks={ legalLinks } isEditor={ isEditor } /> }
		</div>
	);
};

/**
 * Back-to-top button. Its show/hide-on-scroll behaviour and the actual jump
 * are wired up by `utils/backToTopEngine.js` (shared by Edit.js and view.js),
 * NOT here — this component only renders the markup. In the editor canvas the
 * engine is mounted with both capabilities off: the button stays permanently
 * visible (so it can be seen/styled while editing) and a click does nothing,
 * because an actual scroll-to-top jump on the editor canvas would fight the
 * editor's own scrolling. The click handler below only ever preventDefault()s
 * the default `href="#"` jump; the real scroll happens in the engine.
 */
export const FooterBackToTop = ( { backToTop, isEditor } ) => {
	const IconSvg = backToTopIcons[ backToTop?.icon ] || backToTopIcons.arrow;
	const positionClass = 'left' === backToTop?.position ? 'bpsc-footer-back-to-top--left' : 'bpsc-footer-back-to-top--right';

	return (
		<button
			type="button"
			className={ `bpsc-footer-back-to-top ${ positionClass } ${ isEditor ? 'is-visible' : '' }` }
			data-back-to-top
			aria-label={ __( 'Back to top', 'section-collection' ) }
			tabIndex={ isEditor ? -1 : 0 }
		>
			{ IconSvg }
		</button>
	);
};
