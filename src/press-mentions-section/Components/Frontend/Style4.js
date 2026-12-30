// Style 4 — Editorial Magazine Strip
// Full-width pale background; horizontal marquee of minimal cards.
// No box shadow — just a top accent-colour rule, large serif-feeling quote,
// italicised publication name below. Arrow link appears on hover.
// Marquee: pause on hover, respect prefers-reduced-motion.
// Container: aria-label="Press mentions" for accessibility.
import { __ } from '@wordpress/i18n';
import SectionHeader from '../Common/SectionHeader';
import LogoDisplay from '../Common/LogoDisplay';
import ArticleLink from '../Common/ArticleLink';
import BottomCta from '../Common/BottomCta';
import { cssColor } from '../../../utils/cssSafe';

const Style4 = ( { attributes } ) => {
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

	// Duplicate items for seamless loop
	const loopItems = pressItems.length > 0
		? [ ...pressItems, ...pressItems, ...pressItems ]
		: [];

	return (
		<section className="bpsc-pm-section bpsc-pm-style-4">
			<div className="bpsc-pm-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-pm-header--${ headerAlign }` }
				/>
			</div>

			{ /* Marquee — full-width, outside container for edge-to-edge */ }
			<div
				className="bpsc-pm-s4-marquee-wrap"
				aria-label={ __( 'Press mentions', 'section-collection' ) }
				role="region"
			>
				<div
					className="bpsc-pm-s4-track"
					onMouseEnter={ ( e ) => {
						e.currentTarget.style.animationPlayState = 'paused';
					} }
					onMouseLeave={ ( e ) => {
						e.currentTarget.style.animationPlayState = 'running';
					} }
				>
					{ loopItems.map( ( item, idx ) => {
						const itemAccent = cssColor( item.accentColor ) || accent;
						return (
							<article
								key={ `${ item.id }-${ idx }` }
								className="bpsc-pm-s4-card"
								aria-hidden={ idx >= pressItems.length ? 'true' : undefined }
								style={ { '--bpsc-pm-item-accent': itemAccent } }
							>
								{ /* Top accent rule */ }
								<div className="bpsc-pm-s4-top-rule" style={ { backgroundColor: itemAccent } } aria-hidden="true" />

								{ /* Logo */ }
								<div className="bpsc-pm-logo-wrap bpsc-pm-s4-logo-wrap">
									<LogoDisplay
										item={ item }
										accentColor={ itemAccent }
										isGrayscale={ isGray }
									/>
								</div>

								{ /* Pull-quote — large serif-feeling */ }
								{ showQuote && item.quote && (
									<blockquote className="bpsc-pm-blockquote">
										<p className="bpsc-pm-quote-text bpsc-pm-s4-quote-text">
											&ldquo;{ item.quote }&rdquo;
										</p>
									</blockquote>
								) }

								{ showArticle && item.articleTitle && (
									<p className="bpsc-pm-article-title bpsc-pm-s4-article-title">{ item.articleTitle }</p>
								) }

								<footer className="bpsc-pm-s4-footer">
									<cite className="bpsc-pm-pub-name bpsc-pm-s4-pub-name">
										{ item.publicationName }
									</cite>
									{ showDate && item.publishDate && (
										<span className="bpsc-pm-date">{ item.publishDate }</span>
									) }
									{ showJourn && item.journalist && (
										<span className="bpsc-pm-journalist">{ item.journalist }</span>
									) }
									<ArticleLink
										item={ item }
										showArrow={ showArrow }
										extraClass="bpsc-pm-s4-link"
									/>
								</footer>
							</article>
						);
					} ) }
				</div>
			</div>

			<div className="bpsc-pm-container">
				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style4;
