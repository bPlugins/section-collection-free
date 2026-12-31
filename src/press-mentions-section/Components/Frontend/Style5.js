// Style 5 — Featured Spotlight + Compact Logos
// One item flagged as isSpotlight occupies the full top row as a large two-column hero card.
// Logo left at 160px width, large pull-quote right, article title + date + link below.
// Remaining items render as a compact 4–5 column logo-only strip (grayscale, tooltip on hover).
import { __ } from '@wordpress/i18n';
import SectionHeader from '../Common/SectionHeader';
import LogoDisplay from '../Common/LogoDisplay';
import ArticleLink from '../Common/ArticleLink';
import BottomCta from '../Common/BottomCta';
import { quoteMarkIcon } from '../../utils/icons';
import { cssColor } from '../../../utils/cssSafe';

const Style5 = ( { attributes } ) => {
	const {
		pressItems = [],
		elements,
		accentColor,
		content,
	} = attributes;

	const accent      = cssColor( accentColor?.color ) || '#6366f1';
	const headerAlign = content?.headerAlign || 'center';
	const showQuote   = elements?.isQuote !== false;
	const showDate    = elements?.isDate;
	const showArticle = elements?.isArticleTitle;
	const showJourn   = elements?.isJournalist;
	const showArrow   = elements?.isLinkArrow !== false;
	const isGray      = elements?.isLogoGrayscale !== false;

	// Spotlight item — first flagged item, or first item as fallback
	const spotlightItem = pressItems.find( ( item ) => item.isSpotlight ) || pressItems[ 0 ];
	const compactItems  = pressItems.filter( ( item ) => item !== spotlightItem );

	if ( ! spotlightItem ) {
		return (
			<section className="bpsc-pm-section bpsc-pm-style-5">
				<div className="bpsc-pm-container">
					<SectionHeader attributes={ attributes } extraClass={ `bpsc-pm-header--${ headerAlign }` } />
					<p style={ { textAlign: 'center', color: '#64748b' } }>
						{ __( 'Add press items to get started.', 'section-collection' ) }
					</p>
				</div>
			</section>
		);
	}

	const spotAccent = cssColor( spotlightItem.accentColor ) || accent;

	return (
		<section className="bpsc-pm-section bpsc-pm-style-5">
			<div className="bpsc-pm-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-pm-header--${ headerAlign }` }
				/>

				{ /* Spotlight / Hero card */ }
				<article className="bpsc-pm-s5-hero bpsc-pm-card">
					{ /* Left: Logo column */ }
					<div className="bpsc-pm-s5-hero-logo" style={ { borderColor: `color-mix(in srgb, ${ spotAccent } 20%, transparent)` } }>
						<LogoDisplay
							item={ spotlightItem }
							accentColor={ spotAccent }
							isGrayscale={ false }
							extraClass="bpsc-pm-s5-logo-img"
						/>
						<cite className="bpsc-pm-pub-name bpsc-pm-s5-pub-name" style={ { color: spotAccent } }>
							{ spotlightItem.publicationName }
						</cite>
					</div>

					{ /* Right: Quote + meta */ }
					<div className="bpsc-pm-s5-hero-content">
						{ showQuote && (
							<div
								className="bpsc-pm-quote-mark bpsc-pm-s5-quote-mark"
								style={ { color: spotAccent } }
								aria-hidden="true"
							>
								{ quoteMarkIcon }
							</div>
						) }
						{ showQuote && spotlightItem.quote && (
							<blockquote className="bpsc-pm-blockquote bpsc-pm-s5-blockquote">
								<p className="bpsc-pm-quote-text bpsc-pm-s5-quote-text">
									{ spotlightItem.quote }
								</p>
							</blockquote>
						) }
						{ showArticle && spotlightItem.articleTitle && (
							<p className="bpsc-pm-article-title bpsc-pm-s5-article-title">
								{ spotlightItem.articleTitle }
							</p>
						) }
						<footer className="bpsc-pm-s5-hero-footer">
							{ showJourn && spotlightItem.journalist && (
								<span className="bpsc-pm-journalist">{ spotlightItem.journalist }</span>
							) }
							{ showDate && spotlightItem.publishDate && (
								<span className="bpsc-pm-date">{ spotlightItem.publishDate }</span>
							) }
							<ArticleLink
								item={ spotlightItem }
								showArrow={ showArrow }
								extraClass="bpsc-pm-s5-link"
							/>
						</footer>
					</div>
				</article>

				{ /* Compact logo strip */ }
				{ compactItems.length > 0 && (
					<div className="bpsc-pm-s5-logo-strip" role="list">
						{ compactItems.map( ( item ) => (
							<div
								key={ item.id }
								className="bpsc-pm-s5-logo-item"
								role="listitem"
								title={ item.quote ? `"${ item.quote }" — ${ item.publicationName }` : item.publicationName }
							>
								<LogoDisplay
									item={ item }
									accentColor={ cssColor( item.accentColor ) || accent }
									isGrayscale={ isGray }
									extraClass="bpsc-pm-s5-strip-logo"
								/>
								<span className="bpsc-pm-s5-strip-name">{ item.publicationName }</span>
							</div>
						) ) }
					</div>
				) }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style5;
