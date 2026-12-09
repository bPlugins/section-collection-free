import { Fragment } from '@wordpress/element';
import { Spinner } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import { getVars, themeOf } from '../../utils/vars';
import { backgroundCSS } from '../../utils/background';

const noNav = ( e ) => e.preventDefault();

/** Button icons (twins of bpsc_pg_icon() in render.php). */
const ICON_CART = (
	<svg className="bpsc-pg-ico bpsc-pg-ico-cart" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
		<path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.76L19.6 8H6.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
		<circle cx="9" cy="19" r="1.5" fill="currentColor" />
		<circle cx="17" cy="19" r="1.5" fill="currentColor" />
	</svg>
);
const ICON_ARROW = (
	<svg className="bpsc-pg-ico bpsc-pg-ico-arrow" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
		<path d="M5 12h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

const COMPOSITION = { 'style-1': 'studio', 'style-2': 'editorial', 'style-3': 'overlay', 'style-5': 'market' };

/**
 * Card markup per style (the compositions differ, not only the colours).
 * Twin of bpsc_pg_assemble() in render.php: keep the order identical.
 */
const assemble = ( comp, p ) => {
	const headline = ( p.title || p.price ) && (
		<div className="bpsc-pg-headline">
			{ p.title }
			{ p.price }
		</div>
	);
	const meta = ( p.price || p.rating ) && (
		<div className="bpsc-pg-meta">
			{ p.price }
			{ p.rating }
		</div>
	);
	const media = ( ...inner ) => (
		<div className="bpsc-pg-figure">
			<div className="bpsc-pg-media">{ inner }</div>
		</div>
	);
	let lead = null;
	let figure = null;
	let body;
	let kind = comp;
	if ( ! p.hasMedia ) {
		kind = 'plain';
		lead = p.badges;
	}

	switch ( kind ) {
		case 'studio':
			figure = (
				<div className="bpsc-pg-figure">
					<div className="bpsc-pg-media">
						{ p.mediaLink }
						{ p.badges }
					</div>
					{ p.actions }
				</div>
			);
			body = [ p.cat, p.title, meta, p.excerpt ];
			break;
		case 'editorial':
			figure = media( p.mediaLink, p.badges, p.actions );
			body = [ p.cat, headline, p.rating, p.excerpt ];
			break;
		case 'overlay':
			figure = media( p.mediaLink, p.badges );
			body = [ p.cat, headline, p.rating, p.excerpt, p.actions ];
			break;
		case 'market':
			figure = media( p.mediaLink, p.badges, p.price );
			body = [ p.cat, p.title, p.rating, p.excerpt, p.actions ];
			break;
		default:
			if ( p.hasMedia ) figure = media( p.mediaLink, p.badges );
			body = [ p.cat, p.title, p.rating, p.excerpt, p.price, p.actions ];
	}

	return (
		<>
			{ lead }
			{ figure }
			<div className="bpsc-pg-body">{ body.map( ( part, i ) => part && <Fragment key={ i }>{ part }</Fragment> ) }</div>
		</>
	);
};

/**
 * React mirror of render.php. Keep the markup identical to the PHP output:
 * the class list, element order and attributes are the contract.
 *
 * The header text slots are render props so Edit.js can make them editable.
 * The section background (bpl-tools Background control) goes through
 * getBackgroundCSS() and is scoped to `id`, like the Gallery section.
 */
const ProductsGrid = ( { attributes, id, products, isLoading, error, notice, renderEyebrow, renderHeading, renderDesc } ) => {
	const { sectionTag, ariaLabel, elements, content, layout, card, badgeStyle } = attributes;

	const Tag = [ 'section', 'div' ].includes( sectionTag ) ? sectionTag : 'section';
	const theme = themeOf( attributes );
	const HeadingTag = [ 'h1', 'h2', 'h3' ].includes( content?.headingTag ) ? content.headingTag : 'h2';
	const TitleTag = [ 'h2', 'h3', 'h4' ].includes( content?.titleTag ) ? content.titleTag : 'h3';
	const noImage = 'hide' === content?.noImage ? 'hide' : 'placeholder';
	const ratings = false !== window.bpscWc?.ratings;

	const classes = [
		'bpsc-pg-wrap',
		`bpsc-pg-${ theme }`,
		`bpsc-pg-head-${ 'left' === layout?.headAlign ? 'left' : 'center' }`,
		`bpsc-pg-text-${ 'center' === layout?.cardAlign ? 'center' : 'left' }`,
	];
	if ( false !== layout?.equalHeight ) classes.push( 'bpsc-pg-equal' );
	if ( card?.hoverLift ) classes.push( 'bpsc-pg-lift' );
	if ( card?.imageZoom ) classes.push( 'bpsc-pg-zoom' );
	if ( 'right' === badgeStyle?.position ) classes.push( 'bpsc-pg-badges-right' );
	if ( attributes.buttonStyle?.fullWidth ) classes.push( 'bpsc-pg-btn-full' );

	const hasHead = ( elements?.isEyebrow && content?.eyebrow ) || ( elements?.isHeading && content?.heading ) || ( elements?.isDesc && content?.desc );
	const showFoot = elements?.isFootButton && content?.footButtonText;
	const saleText = content?.saleBadgeText || __( 'Sale', 'section-collection' );
	const oosText = content?.oosBadgeText || __( 'Out of stock', 'section-collection' );
	const emptyText = content?.emptyText || __( 'No products found.', 'section-collection' );

	let emptyMessage = emptyText;
	if ( 'categories' === notice ) emptyMessage = __( 'Choose one or more categories in the settings (General → Products).', 'section-collection' );
	if ( 'products' === notice ) emptyMessage = __( 'Pick products in the settings (General → Products).', 'section-collection' );

	return (
		<>
			<style>{ `#${ id }{${ backgroundCSS( attributes.background ) }}` }</style>
			<Tag id={ id } className={ classes.join( ' ' ) } style={ getVars( attributes ) } aria-label={ ( 'div' !== Tag && ariaLabel ) || undefined }>
				<div className="bpsc-pg-inner">
					{ hasHead && (
						<div className="bpsc-pg-head">
							{ elements?.isEyebrow && content?.eyebrow && renderEyebrow() }
							{ elements?.isHeading && content?.heading && renderHeading( HeadingTag ) }
							{ elements?.isDesc && content?.desc && renderDesc() }
						</div>
					) }

					{ isLoading && (
						<p className="bpsc-pg-empty bpsc-pg-loading">
							<Spinner />
						</p>
					) }

					{ ! isLoading && ! products.length && <p className="bpsc-pg-empty">{ emptyMessage }</p> }
					{ ! isLoading && error && <p className="bpsc-pg-editor-note">{ __( 'Could not load products. Check that WooCommerce is active and the Store API is reachable.', 'section-collection' ) }</p> }

					{ ! isLoading && products.length > 0 && (
						<div className="bpsc-pg-grid">
							{ products.map( ( p ) => {
								const hasMedia = elements?.isImage && ( p.img || 'placeholder' === noImage );
								const showSale = elements?.isSaleBadge && p.onSale;
								const showOos = elements?.isOosBadge && ! p.inStock;
								const percentText = 'percent' === content?.saleBadgeMode && p.percent > 0 ? `-${ p.percent }%` : saleText;
								const badges = ( showSale || showOos ) && (
									<div className="bpsc-pg-badges">
										{ showSale && <span className="bpsc-pg-badge bpsc-pg-badge-sale">{ percentText }</span> }
										{ showOos && <span className="bpsc-pg-badge bpsc-pg-badge-oos">{ oosText }</span> }
									</div>
								);
								const showRating = elements?.isRating && ratings && ( p.avg > 0 || content?.showEmptyRating );
								const btnClasses = [ 'bpsc-pg-btn', `product_type_${ p.type }` ];
								if ( p.purchasable ) btnClasses.push( 'add_to_cart_button' );
								if ( p.purchasable && 'simple' === p.type ) btnClasses.push( 'bpsc-pg-btn-cart' );
								const cardClasses = [ 'bpsc-pg-card' ];
								if ( p.onSale ) cardClasses.push( 'bpsc-pg-is-sale' );
								if ( ! p.inStock ) cardClasses.push( 'bpsc-pg-is-oos' );
								if ( ! hasMedia ) cardClasses.push( 'bpsc-pg-no-media' );

								return (
									<article key={ p.id } className={ cardClasses.join( ' ' ) }>
										{ assemble( COMPOSITION[ theme ] || 'plain', {
											hasMedia,
											mediaLink: hasMedia && (
												<a className="bpsc-pg-media-link" href={ p.link } tabIndex={ -1 } aria-hidden="true" onClick={ noNav }>
													{ p.img ? (
														<img className="bpsc-pg-img" src={ p.img.src } srcSet={ p.img.srcset || undefined } sizes={ p.img.sizes || undefined } alt={ p.img.alt || p.name } loading="lazy" />
													) : (
														<span className="bpsc-pg-ph">{ Array.from( p.name.trim() )[ 0 ] || '' }</span>
													) }
													{ p.img && elements?.isHoverImage && p.hoverImg && (
														<img className="bpsc-pg-img bpsc-pg-img-hover" src={ p.hoverImg.src } srcSet={ p.hoverImg.srcset || undefined } sizes={ p.hoverImg.sizes || undefined } alt="" loading="lazy" />
													) }
												</a>
											),
											badges,
											cat: elements?.isCategory && p.cat && (
												<div className="bpsc-pg-cats">
													<a className="bpsc-pg-cat" href={ p.cat.link } onClick={ noNav }>{ p.cat.name }</a>
												</div>
											),
											title: elements?.isTitle && (
												<TitleTag className="bpsc-pg-title">
													<a href={ p.link } onClick={ noNav }>{ p.name }</a>
												</TitleTag>
											),
											rating: showRating && (
												<div className="bpsc-pg-rating">
													<span className="bpsc-pg-stars" role="img" aria-label={ sprintf( /* translators: %s: average rating. */ __( 'Rated %s out of 5', 'section-collection' ), String( Math.round( p.avg * 100 ) / 100 ) ) }>
														<span className="bpsc-pg-stars-fill" style={ { width: `${ Math.min( 100, ( p.avg / 5 ) * 100 ) }%` } } />
													</span>
													{ p.reviews > 0 && <span className="bpsc-pg-rating-count">({ p.reviews })</span> }
												</div>
											),
											excerpt: elements?.isExcerpt && p.excerpt && <p className="bpsc-pg-excerpt">{ p.excerpt }</p>,
											price: elements?.isPrice && ( p.priceHtml ? (
												<div className="bpsc-pg-price" dangerouslySetInnerHTML={ { __html: p.priceHtml } } />
											) : (
												<div className="bpsc-pg-price">
													{ p.onSale ? (
														<>
															<del>{ p.priceRegular }</del> <ins>{ p.priceNow }</ins>
														</>
													) : (
														p.priceNow
													) }
												</div>
											) ),
											actions: elements?.isButton && (
												<div className="bpsc-pg-actions">
													<a className={ btnClasses.join( ' ' ) } href={ p.buttonUrl } aria-label={ p.buttonLabel || undefined } aria-disabled="true" rel="nofollow" onClick={ noNav }>
														<span className="bpsc-pg-btn-text">{ p.buttonText || __( 'Add to cart', 'section-collection' ) }</span>
														{ ICON_CART }
														{ ICON_ARROW }
													</a>
												</div>
											),
										} ) }
									</article>
								);
							} ) }
						</div>
					) }

					{ showFoot && (
						<div className="bpsc-pg-foot">
							<a className="bpsc-pg-more" href={ content?.footButtonUrl?.url || window.bpscWc?.shopUrl || '#' } onClick={ noNav }>
								{ content.footButtonText }
							</a>
						</div>
					) }

					{ elements?.isButton && ! isLoading && products.length > 0 && (
						<p className="bpsc-pg-editor-note">{ __( 'Preview only. Add to cart works on the live site.', 'section-collection' ) }</p>
					) }
				</div>
			</Tag>
		</>
	);
};

export default ProductsGrid;
