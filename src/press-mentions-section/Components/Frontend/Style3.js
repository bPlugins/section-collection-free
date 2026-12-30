// Style 3 — Dark Glassmorphism Cards
// Self-contained dark navy preset (#0b1120).
// Each card is a frosted-glass panel (backdrop-filter: blur 14px).
// Neon accent quotation mark, gradient-text publication name, white quote text.
// Subtle radial glow behind the grid. Section background panel suppressed in Style.js.
import SectionHeader from '../Common/SectionHeader';
import LogoDisplay from '../Common/LogoDisplay';
import ArticleLink from '../Common/ArticleLink';
import BottomCta from '../Common/BottomCta';
import { quoteMarkIcon } from '../../utils/icons';
import { cssColor } from '../../../utils/cssSafe';

const Style3 = ( { attributes } ) => {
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

	return (
		<section className="bpsc-pm-section bpsc-pm-style-3">
			{ /* Radial glow decoration */ }
			<div className="bpsc-pm-s3-glow" aria-hidden="true" style={ { background: `radial-gradient(ellipse 60% 40% at 50% 50%, color-mix(in srgb, ${ accent } 18%, transparent), transparent)` } } />

			<div className="bpsc-pm-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-pm-header--${ headerAlign } bpsc-pm-header--dark` }
				/>

				<div className="bpsc-pm-grid">
					{ pressItems.map( ( item ) => {
						const itemAccent = cssColor( item.accentColor ) || accent;
						return (
							<article
								key={ item.id }
								className="bpsc-pm-card bpsc-pm-s3-card"
								style={ { '--bpsc-pm-item-accent': itemAccent } }
							>
								{ /* Neon quotation mark */ }
								{ showQuote && (
									<div
										className="bpsc-pm-quote-mark bpsc-pm-s3-quote-mark"
										style={ { color: itemAccent, filter: `drop-shadow(0 0 6px color-mix(in srgb, ${ itemAccent } 50%, transparent))` } }
										aria-hidden="true"
									>
										{ quoteMarkIcon }
									</div>
								) }

								{ /* Pull-quote */ }
								{ showQuote && item.quote && (
									<blockquote className="bpsc-pm-blockquote">
										<p className="bpsc-pm-quote-text bpsc-pm-s3-quote-text">{ item.quote }</p>
									</blockquote>
								) }

								{ showArticle && item.articleTitle && (
									<p className="bpsc-pm-article-title bpsc-pm-s3-article-title">{ item.articleTitle }</p>
								) }
								{ showJourn && item.journalist && (
									<p className="bpsc-pm-journalist bpsc-pm-s3-journalist">{ item.journalist }</p>
								) }

								<hr className="bpsc-pm-divider bpsc-pm-s3-divider" />

								<footer className="bpsc-pm-card-footer">
									<div className="bpsc-pm-logo-wrap bpsc-pm-s3-logo-wrap">
										<LogoDisplay
											item={ item }
											accentColor={ itemAccent }
											isGrayscale={ false }
										/>
									</div>
									<div className="bpsc-pm-meta">
										<cite
											className="bpsc-pm-pub-name bpsc-pm-s3-pub-name"
											style={ { background: `linear-gradient(135deg, ${ itemAccent }, color-mix(in srgb, ${ itemAccent } 60%, #ffffff))`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } }
										>
											{ item.publicationName }
										</cite>
										{ showDate && item.publishDate && (
											<span className="bpsc-pm-date bpsc-pm-s3-date">{ item.publishDate }</span>
										) }
									</div>
									<ArticleLink
										item={ item }
										showArrow={ showArrow }
										extraClass="bpsc-pm-s3-link"
									/>
								</footer>
							</article>
						);
					} ) }
				</div>

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style3;
