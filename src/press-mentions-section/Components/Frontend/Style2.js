// Style 2 — Logo Strip + Expandable Quotes
// Compact single-row of grayscale logos. Click a logo to expand its quote panel
// below the strip via React useState. Full ARIA disclosure pattern:
//   - each logo is a <button> with aria-expanded + aria-controls
//   - quote panel has id="bpsc-pm-panel-{id}" + hidden={!isOpen}
// Keyboard accessible — button is natively focusable.
import { useState } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import LogoDisplay from '../Common/LogoDisplay';
import ArticleLink from '../Common/ArticleLink';
import BottomCta from '../Common/BottomCta';
import { quoteMarkIcon } from '../../utils/icons';
import { cssColor } from '../../../utils/cssSafe';

const Style2 = ( { attributes } ) => {
	const {
		pressItems = [],
		elements,
		layout,
		accentColor,
		content,
	} = attributes;

	const accent          = cssColor( accentColor?.color ) || '#6366f1';
	const headerAlign     = content?.headerAlign || 'center';
	const showQuote       = elements?.isQuote !== false;
	const showDate        = elements?.isDate;
	const showArticle     = elements?.isArticleTitle;
	const showJourn       = elements?.isJournalist;
	const showArrow       = elements?.isLinkArrow !== false;
	const isGray          = elements?.isLogoGrayscale !== false;
	const oneAtATime      = layout?.expandOneAtATime !== false;

	const [ openId, setOpenId ] = useState( null );

	const handleLogoClick = ( itemId ) => {
		if ( oneAtATime ) {
			setOpenId( ( prev ) => ( prev === itemId ? null : itemId ) );
		} else {
			setOpenId( ( prev ) => ( prev === itemId ? null : itemId ) );
		}
	};

	return (
		<section className="bpsc-pm-section bpsc-pm-style-2">
			<div className="bpsc-pm-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-pm-header--${ headerAlign }` }
				/>

				{ /* Logo strip */ }
				<div className="bpsc-pm-s2-logo-strip" role="list">
					{ pressItems.map( ( item ) => {
						const panelId = `bpsc-pm-panel-${ item.id }`;
						const isOpen  = openId === item.id;

						return (
							<div key={ item.id } className="bpsc-pm-s2-logo-item" role="listitem">
								<button
									type="button"
									className={ `bpsc-pm-s2-logo-btn ${ isOpen ? 'bpsc-pm-s2-logo-btn--active' : '' }` }
									aria-expanded={ isOpen ? 'true' : 'false' }
									aria-controls={ panelId }
									onClick={ () => handleLogoClick( item.id ) }
									style={ isOpen ? { borderColor: cssColor( item.accentColor ) || accent } : {} }
									title={ item.publicationName }
								>
									<LogoDisplay
										item={ item }
										accentColor={ cssColor( item.accentColor ) || accent }
										isGrayscale={ isGray && ! isOpen }
									/>
									<span className="bpsc-pm-s2-pub-label">
										{ item.publicationName }
									</span>
								</button>
							</div>
						);
					} ) }
				</div>

				{ /* Expandable quote panels */ }
				{ pressItems.map( ( item ) => {
					const panelId = `bpsc-pm-panel-${ item.id }`;
					const isOpen  = openId === item.id;

					return (
						<div
							key={ item.id }
							id={ panelId }
							className="bpsc-pm-s2-panel"
							hidden={ ! isOpen }
							aria-live="polite"
						>
							{ isOpen && (
								<div className="bpsc-pm-s2-panel-inner">
									{ showQuote && (
										<div
											className="bpsc-pm-quote-mark"
											style={ { color: cssColor( item.accentColor ) || accent } }
											aria-hidden="true"
										>
											{ quoteMarkIcon }
										</div>
									) }
									{ showQuote && item.quote && (
										<blockquote className="bpsc-pm-blockquote bpsc-pm-s2-blockquote">
											<p className="bpsc-pm-quote-text">{ item.quote }</p>
										</blockquote>
									) }
									{ showArticle && item.articleTitle && (
										<p className="bpsc-pm-article-title">{ item.articleTitle }</p>
									) }
									{ showJourn && item.journalist && (
										<p className="bpsc-pm-journalist">{ item.journalist }</p>
									) }
									<footer className="bpsc-pm-s2-panel-footer">
										<cite className="bpsc-pm-pub-name">
											{ item.publicationName }
										</cite>
										{ showDate && item.publishDate && (
											<span className="bpsc-pm-date">{ item.publishDate }</span>
										) }
										<ArticleLink
											item={ item }
											showArrow={ showArrow }
										/>
									</footer>
								</div>
							) }
						</div>
					);
				} ) }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style2;
