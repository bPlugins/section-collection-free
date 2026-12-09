import { __ } from '@wordpress/i18n';
import { starIcon, starOutlineIcon, verifiedIcon, quoteIcon } from '../../utils/icons';

/**
 * Renders 0–5 filled stars.
 * aria-label conveys the rating to screen readers.
 */
const StarRow = ( { rating, extraClass = '' } ) => {
	const safeRating = Math.min( 5, Math.max( 0, Math.round( rating || 0 ) ) );
	const label = safeRating > 0
		/* translators: %d: numeric star rating out of 5 */
		? `${ safeRating } ${ __( 'out of 5 stars', 'section-collection' ) }`
		: __( 'No rating', 'section-collection' );

	return (
		<div
			className={ `bpsc-spw-stars ${ extraClass }` }
			aria-label={ label }
			role="img"
		>
			{ [ 1, 2, 3, 4, 5 ].map( ( n ) => (
				<span key={ n } className={ `bpsc-spw-star ${ n <= safeRating ? 'is-filled' : 'is-empty' }` } aria-hidden="true">
					{ n <= safeRating ? starIcon : starOutlineIcon }
				</span>
			) ) }
		</div>
	);
};

/**
 * Avatar placeholder — shows first letter of author name on a coloured background.
 */
const AvatarPlaceholder = ( { name, imageUrl, extraClass = '' } ) => {
	const initial = ( name || 'A' ).charAt( 0 ).toUpperCase();
	if ( imageUrl ) {
		return (
			<img
				className={ `bpsc-spw-avatar ${ extraClass }` }
				src={ imageUrl }
				alt={ name || __( 'Reviewer', 'section-collection' ) }
				loading="lazy"
				width="40"
				height="40"
			/>
		);
	}
	return (
		<div className={ `bpsc-spw-avatar bpsc-spw-avatar-placeholder ${ extraClass }` } aria-hidden="true">
			{ initial }
		</div>
	);
};

/**
 * Platform chip label.
 */
const PlatformChip = ( { label, platform } ) => {
	if ( ! label ) return null;
	return (
		<span className={ `bpsc-spw-chip bpsc-spw-chip--${ platform || 'custom' }` }>
			{ label }
		</span>
	);
};

/**
 * Renders a single testimonial/rating card based on cardType.
 * cardType: 'quote' | 'rating'
 */
const TestimonialCard = ( { item, layout, extraClass = '' } ) => {
	const {
		cardType = 'quote',
		quote,
		authorName,
		authorRole,
		authorCompany,
		authorImage,
		starRating,
		platform,
		platformLabel,
		isVerified,
	} = item || {};

	const showStars    = layout?.showStarRating !== false;
	const showChip     = layout?.showPlatformChip !== false;
	const showAvatar   = layout?.showAuthorImage !== false;
	const showVerified = layout?.showVerifiedBadge !== false;

	const isRating = cardType === 'rating';

	return (
		<article className={ `bpsc-spw-card bpsc-spw-card--${ cardType } ${ extraClass }` }>
			{ /* Stars row — top of card */ }
			{ showStars && starRating > 0 && (
				<StarRow rating={ starRating } extraClass="bpsc-spw-stars--top" />
			) }

			{ /* Quote text */ }
			{ quote && (
				<div className="bpsc-spw-quote-wrap">
					{ ! isRating && (
						<span className="bpsc-spw-quote-icon" aria-hidden="true">
							{ quoteIcon }
						</span>
					) }
					<p className="bpsc-spw-quote">{ quote }</p>
				</div>
			) }

			{ /* Author row */ }
			<footer className="bpsc-spw-author">
				{ showAvatar && (
					<AvatarPlaceholder
						name={ authorName }
						imageUrl={ authorImage }
					/>
				) }
				<div className="bpsc-spw-author-info">
					<div className="bpsc-spw-author-name-row">
						<span className="bpsc-spw-author-name">{ authorName }</span>
						{ showVerified && isVerified && (
							<span
								className="bpsc-spw-verified"
								title={ __( 'Verified reviewer', 'section-collection' ) }
								aria-label={ __( 'Verified reviewer', 'section-collection' ) }
							>
								{ verifiedIcon }
							</span>
						) }
					</div>
					{ ( authorRole || authorCompany ) && (
						<span className="bpsc-spw-author-role">
							{ [ authorRole, authorCompany ].filter( Boolean ).join( ', ' ) }
						</span>
					) }
				</div>
				{ showChip && platformLabel && (
					<PlatformChip label={ platformLabel } platform={ platform } />
				) }
			</footer>
		</article>
	);
};

export { StarRow, AvatarPlaceholder, PlatformChip };
export default TestimonialCard;
