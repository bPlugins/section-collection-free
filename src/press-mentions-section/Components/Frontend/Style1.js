// Style 1 — Light Quote Card Grid
// Responsive card grid of white cards. Oversized SVG quotation marks behind the pull-quote.
// Hover lifts card and adds accent-colour left border.
// Clean centred section header above.
import SectionHeader from '../Common/SectionHeader';
import LogoDisplay from '../Common/LogoDisplay';
import ArticleLink from '../Common/ArticleLink';
import BottomCta from '../Common/BottomCta';
import { quoteMarkIcon } from '../../utils/icons';
import { cssColor } from '../../../utils/cssSafe';

const Style1 = ( { attributes } ) => {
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

	return (
		<section className="bpsc-pm-section bpsc-pm-style-1">
			<div className="bpsc-pm-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-pm-header--${ headerAlign }` }
				/>

				<div className="bpsc-pm-grid">
					{ pressItems.map( ( item ) => (
						<article
							key={ item.id }
							className="bpsc-pm-card bpsc-pm-s1-card"
						>
							{ /* Decorative quotation mark */ }
							{ showQuote && (
								<div className="bpsc-pm-quote-mark" style={ { color: accent } } aria-hidden="true">
									{ quoteMarkIcon }
								</div>
							) }

							{ /* Pull-quote */ }
							{ showQuote && item.quote && (
								<blockquote className="bpsc-pm-blockquote">
									<p className="bpsc-pm-quote-text">{ item.quote }</p>
								</blockquote>
							) }

							{ /* Optional meta */ }
							{ showArticle && item.articleTitle && (
								<p className="bpsc-pm-article-title">{ item.articleTitle }</p>
							) }
							{ showJourn && item.journalist && (
								<p className="bpsc-pm-journalist">{ item.journalist }</p>
							) }

							{ /* Divider */ }
							<hr className="bpsc-pm-divider" />

							{ /* Logo + name + date row */ }
							<footer className="bpsc-pm-card-footer">
								<div className="bpsc-pm-logo-wrap">
									<LogoDisplay
										item={ item }
										accentColor={ cssColor( item.accentColor ) || accent }
										isGrayscale={ isGray }
									/>
								</div>
								<div className="bpsc-pm-meta">
									<cite className="bpsc-pm-pub-name">{ item.publicationName }</cite>
									{ showDate && item.publishDate && (
										<span className="bpsc-pm-date">{ item.publishDate }</span>
									) }
								</div>
								<ArticleLink
									item={ item }
									showArrow={ showArrow }
								/>
							</footer>
						</article>
					) ) }
				</div>

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style1;
