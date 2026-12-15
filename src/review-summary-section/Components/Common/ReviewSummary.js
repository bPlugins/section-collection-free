import { __, sprintf } from '@wordpress/i18n';
import { getVars } from '../../utils/vars';
import { THEMES, LAYOUTS } from '../../utils/options';
import { backgroundCSS } from '../../utils/background';
import { STAR_PATH, CHECK_PATH } from '../../utils/icons';
import { STARS, getSummary, reviewRating, fmtScore, fmtNumber, fill, starPercent, avatarUrl, initials } from '../../utils/stats';

/** Five stars in one SVG (PHP twin: bpsc_rs_star_row()). */
const StarRow = () => (
	<svg viewBox="0 0 120 24" aria-hidden="true" focusable="false">
		{ [ 0, 24, 48, 72, 96 ].map( ( x ) => (
			<path key={ x } d={ STAR_PATH } transform={ x ? `translate(${ x } 0)` : undefined } />
		) ) }
	</svg>
);

/** Empty row underneath, filled row on top clipped to the score. */
export const Stars = ( { value, className = '' } ) => (
	<span
		className={ `bpsc-rs-stars${ className ? ` ${ className }` : '' }` }
		role="img"
		// translators: %s: a rating such as 4.8.
		aria-label={ sprintf( __( 'Rated %s out of 5', 'section-collection' ), fmtScore( value ) ) }
	>
		<span className="bpsc-rs-stars-bg">
			<StarRow />
		</span>
		<span className="bpsc-rs-stars-fg" style={ { width: `${ starPercent( value ) }%` } }>
			<StarRow />
		</span>
	</span>
);

const Star = () => (
	<svg className="bpsc-rs-star" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
		<path d={ STAR_PATH } />
	</svg>
);

/**
 * React mirror of render.php. Keep the markup identical to the PHP output:
 * the class list, element order and attributes are the contract.
 *
 * Editor extras (never on the front end): the header text slots are render
 * props so Edit.js can make them editable; `filter` / `onFilter` and `limit` /
 * `onLoadMore` make the star bars and "Show more" work in the preview.
 */
const ReviewSummary = ( { attributes, id, filter = 0, onFilter, limit, onLoadMore, renderEyebrow, renderHeading, renderDesc } ) => {
	const { themeStyle, sectionTag, ariaLabel, elements: el = {}, content: c = {}, summary, layout, aspects, platforms, reviews } = attributes;

	const Tag = [ 'section', 'div' ].includes( sectionTag ) ? sectionTag : 'section';
	const theme = THEMES.includes( themeStyle?.theme ) ? themeStyle.theme : 'style-1';
	const type = LAYOUTS.includes( layout?.type ) ? layout.type : 'split';
	const HeadingTag = [ 'h1', 'h2', 'h3' ].includes( c.headingTag ) ? c.headingTag : 'h2';
	const TitleTag = `h${ Math.min( 6, parseInt( HeadingTag.slice( 1 ), 10 ) + 1 ) }`;
	const design = 'quote' === layout?.cardDesign ? 'quote' : 'card';
	const barValue = [ 'percent', 'count', 'none' ].includes( summary?.barValue ) ? summary.barValue : 'percent';
	const per = Math.max( 1, Math.min( 60, parseInt( c.perPage, 10 ) || 6 ) );

	const stats = getSummary( summary );
	const list = el.isReviews ? ( reviews || [] ).map( ( r, index ) => ( { r, index, rating: reviewRating( r?.rating ) } ) ).filter( ( { r } ) => String( r?.text || '' ).trim() || String( r?.name || '' ).trim() ) : [];
	const canFilter = !! el.isFilter && list.length > 0;
	const active = canFilter && STARS.includes( filter ) ? filter : 0;
	const matching = list.filter( ( { rating } ) => ! active || rating === active );
	const pageSize = limit || per;
	const paged = !! el.isLoadMore && matching.length > pageSize;

	const aspectList = el.isAspects ? ( aspects || [] ).filter( ( a ) => String( a?.label || '' ).trim() ) : [];
	const platformList = el.isPlatforms ? ( platforms || [] ).filter( ( p ) => String( p?.name || '' ).trim() ) : [];
	const hasButton = el.isButton && String( c.btnText || '' ).trim();
	const hasLink = el.isLink && String( c.linkText || '' ).trim();

	const classes = [ 'bpsc-rs-wrap', `bpsc-rs-${ theme }`, `bpsc-rs-layout-${ type }`, `bpsc-rs-head-${ 'left' === layout?.headAlign ? 'left' : 'center' }`, `bpsc-rs-design-${ design }` ];
	if ( layout?.masonry ) classes.push( 'bpsc-rs-masonry' );
	if ( ! list.length ) classes.push( 'bpsc-rs-no-reviews' );
	if ( aspectList.length ) classes.push( 'bpsc-rs-has-aspects' );

	const hasHead = ( el.isEyebrow && c.eyebrow ) || ( el.isHeading && c.heading ) || ( el.isDesc && c.desc );

	const barInner = ( s ) => (
		<>
			<span className="bpsc-rs-bar-label">
				{ s.star }
				<Star />
				<span className="bpsc-rs-sr">{ 1 === s.star ? __( 'star', 'section-collection' ) : __( 'stars', 'section-collection' ) }</span>
			</span>
			<span className="bpsc-rs-bar-track" aria-hidden="true">
				<span className="bpsc-rs-bar-fill" style={ { width: `${ s.percent }%` } } />
			</span>
			{ 'none' !== barValue && <span className="bpsc-rs-bar-value">{ 'count' === barValue ? fmtNumber( s.count ) : `${ s.percent }%` }</span> }
		</>
	);

	const link = ( url, newTab ) => ( {
		href: url || '#',
		...( newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {} ),
		onClick: ( e ) => e.preventDefault(),
	} );

	return (
		<>
			<style>{ `#${ id }{${ backgroundCSS( attributes.background ) }}` }</style>
			<Tag id={ id } className={ classes.join( ' ' ) } style={ getVars( attributes ) } aria-label={ ( 'div' !== Tag && ariaLabel ) || undefined }>
				<div className="bpsc-rs-inner">
					{ hasHead && (
						<div className="bpsc-rs-head">
							{ el.isEyebrow && c.eyebrow && renderEyebrow() }
							{ el.isHeading && c.heading && renderHeading( HeadingTag ) }
							{ el.isDesc && c.desc && renderDesc() }
						</div>
					) }

					<div className="bpsc-rs-body">
						<div className="bpsc-rs-summary">
							<div className="bpsc-rs-score-box">
								<p className="bpsc-rs-score">
									<span className="bpsc-rs-score-num">{ fmtScore( stats.average ) }</span>
									<span className="bpsc-rs-score-max">/5</span>
								</p>
								<Stars value={ stats.average } className="bpsc-rs-stars-lg" />
								{ c.basedOn && <p className="bpsc-rs-based">{ fill( c.basedOn, fmtNumber( stats.total ) ) }</p> }
								{ el.isRecommend && c.recommend && <p className="bpsc-rs-recommend">{ fill( c.recommend, Math.max( 0, Math.min( 100, parseInt( summary?.recommend, 10 ) || 0 ) ) ) }</p> }
							</div>

							{ canFilter ? (
								<div className="bpsc-rs-bars" role="group" aria-label={ __( 'Filter reviews by rating', 'section-collection' ) }>
									{ stats.stars.map( ( s ) => (
										<button key={ s.star } type="button" className={ `bpsc-rs-bar${ active === s.star ? ' is-active' : '' }` } data-star={ s.star } aria-pressed={ active === s.star ? 'true' : 'false' } onClick={ () => onFilter && onFilter( active === s.star ? 0 : s.star ) }>
											{ barInner( s ) }
										</button>
									) ) }
								</div>
							) : (
								<div className="bpsc-rs-bars">
									{ stats.stars.map( ( s ) => (
										<div key={ s.star } className="bpsc-rs-bar">
											{ barInner( s ) }
										</div>
									) ) }
								</div>
							) }

							{ aspectList.length > 0 && (
								<ul className="bpsc-rs-aspects">
									{ aspectList.map( ( a, i ) => (
										<li key={ i } className="bpsc-rs-aspect">
											<span className="bpsc-rs-aspect-label">{ a.label }</span>
											<span className="bpsc-rs-aspect-track" aria-hidden="true">
												<span className="bpsc-rs-aspect-fill" style={ { width: `${ starPercent( a.score ) }%` } } />
											</span>
											<span className="bpsc-rs-aspect-score">{ fmtScore( a.score ) }</span>
										</li>
									) ) }
								</ul>
							) }

							{ ( platformList.length > 0 || hasButton || hasLink ) && (
								<div className="bpsc-rs-side">
									{ platformList.length > 0 && (
										<ul className="bpsc-rs-platforms">
											{ platformList.map( ( p, i ) => {
												const inner = (
													<>
														<span className="bpsc-rs-platform-name">{ p.name }</span>
														<span className="bpsc-rs-platform-score">
															<Star />
															{ fmtScore( p.score ) }
														</span>
														{ p.count && <span className="bpsc-rs-platform-count">{ p.count }</span> }
													</>
												);
												return (
													<li key={ i }>
														{ p.url ? (
															<a className="bpsc-rs-platform" { ...link( p.url, true ) }>
																{ inner }
															</a>
														) : (
															<span className="bpsc-rs-platform">{ inner }</span>
														) }
													</li>
												);
											} ) }
										</ul>
									) }
									{ ( hasButton || hasLink ) && (
										<div className="bpsc-rs-actions">
											{ hasButton && (
												<a className="bpsc-rs-btn" { ...link( c.btnUrl, c.btnNewTab ) }>
													{ c.btnText }
												</a>
											) }
											{ hasLink && (
												<a className="bpsc-rs-link" { ...link( c.linkUrl, c.linkNewTab ) }>
													{ c.linkText }
												</a>
											) }
										</div>
									) }
								</div>
							) }
						</div>

						{ list.length > 0 && (
							<div className="bpsc-rs-reviews">
								{ canFilter && (
									<div className="bpsc-rs-filter-note" aria-live="polite">
										{ active > 0 && (
											<>
												<span className="bpsc-rs-filter-text">{ fill( c.filterNote, active ) }</span>
												<button type="button" className="bpsc-rs-reset" onClick={ () => onFilter && onFilter( 0 ) }>
													{ c.showAll || __( 'Show all', 'section-collection' ) }
												</button>
											</>
										) }
									</div>
								) }

								<div className="bpsc-rs-list">
									{ matching.map( ( { r, index, rating }, i ) => {
										const src = el.isAvatar ? avatarUrl( r ) : '';
										return (
											<article key={ index } className="bpsc-rs-card" data-rating={ rating } hidden={ paged && i >= pageSize ? true : undefined }>
												<div className="bpsc-rs-card-top">
													<Stars value={ rating } className="bpsc-rs-stars-sm" />
													{ el.isDate && r.date && <span className="bpsc-rs-date">{ r.date }</span> }
												</div>
												{ el.isReviewTitle && r.title && <TitleTag className="bpsc-rs-title">{ r.title }</TitleTag> }
												{ r.text && <p className="bpsc-rs-text">{ r.text }</p> }
												<div className="bpsc-rs-author">
													{ el.isAvatar &&
														( src ? (
															<img className="bpsc-rs-avatar" src={ src } alt="" width="48" height="48" loading="lazy" decoding="async" />
														) : (
															<span className="bpsc-rs-avatar bpsc-rs-initials" aria-hidden="true">
																{ initials( r.name ) }
															</span>
														) ) }
													<div className="bpsc-rs-who">
														{ r.name && <span className="bpsc-rs-name">{ r.name }</span> }
														{ r.meta && <span className="bpsc-rs-meta">{ r.meta }</span> }
													</div>
													{ ( ( el.isVerified && r.verified && c.verifiedText ) || ( el.isSource && r.source ) ) && (
														<div className="bpsc-rs-badges">
															{ el.isVerified && r.verified && c.verifiedText && (
																<span className="bpsc-rs-verified">
																	<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
																		<path d={ CHECK_PATH } />
																	</svg>
																	{ c.verifiedText }
																</span>
															) }
															{ el.isSource && r.source && <span className="bpsc-rs-source">{ r.source }</span> }
														</div>
													) }
												</div>
											</article>
										);
									} ) }
								</div>

								{ canFilter && (
									<p className="bpsc-rs-empty" hidden={ matching.length ? true : undefined }>
										{ c.emptyText }
									</p>
								) }

								{ el.isLoadMore && (
									<div className="bpsc-rs-foot" hidden={ paged ? undefined : true }>
										<button type="button" className="bpsc-rs-more" onClick={ () => onLoadMore && onLoadMore() }>
											{ c.loadMoreText || __( 'Show more reviews', 'section-collection' ) }
										</button>
									</div>
								) }
							</div>
						) }
					</div>
				</div>
			</Tag>
		</>
	);
};

export default ReviewSummary;

