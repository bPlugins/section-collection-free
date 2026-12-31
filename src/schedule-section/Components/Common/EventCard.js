import { __ } from '@wordpress/i18n';
import { formatClock, formatEventDate } from '../../utils/functions';
import { clockIcon, pinIcon, videoIcon } from '../../utils/icons';
import { safeHref, safeIcon } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const EventCard = ( { event, eventBox, button, isPast = false } ) => {
	const date = formatEventDate( event?.datetime );
	const isVirtual = event?.locationType === 'virtual';
	const accent = cssColor( event?.accentColor ) || '#4f46e5';

	const inlineAccentStyle = {
		'--bpscSsAccent': accent,
	};

	const renderTime = () => {
		if ( ! date.time && ! event?.endTime && ! date.full ) {
			return null;
		}
		const timeStr = event?.endTime
			? `${ date.time } – ${ formatClock( event.endTime ) }`
			: date.time;

		let combined;
		if ( date.full && timeStr ) {
			combined = `${ date.full } · ${ timeStr }`;
		} else if ( date.full ) {
			combined = date.full;
		} else {
			combined = timeStr;
		}

		if ( ! combined ) {
			return null;
		}
		return (
			<div className="bpscSsTime">
				<span dangerouslySetInnerHTML={ { __html: safeIcon( clockIcon )} } />
				<span>{ combined }</span>
			</div>
		);
	};

	const renderLocation = () => {
		if ( ! event?.location ) {
			return null;
		}
		const looksLikeUrl =
			isVirtual && /^https?:\/\//i.test( event.location );
		return (
			<div className="bpscSsLocation">
				<span
					dangerouslySetInnerHTML={ {
						__html: safeIcon( isVirtual ? videoIcon : pinIcon ),
					} }
				/>
				{ looksLikeUrl ? (
					<a
						href={ safeHref( event.location ) }
						target="_blank"
						rel="noopener noreferrer"
					>
						{ event.location }
					</a>
				) : (
					<span>{ event.location }</span>
				) }
			</div>
		);
	};

	const buttonIcon = button?.icon || '';
	const iconPosition = button?.iconPosition || 'after';
	const showButton = button?.show && event?.buttonText;

	const showFeatured = !! event?.featured;
	const showCategory = event?.showCategory && event?.category;

	return (
		<div
			className="bpscSsEvent"
			data-featured={ showFeatured ? 'true' : 'false' }
			data-past={ isPast ? 'true' : 'false' }
			style={ inlineAccentStyle }
		>
			{ /* Date pill — its own grid area on the left */ }
			<div className="bpscSsDatePill">
				<div className="bpscSsDay">{ date.day }</div>
				<div className="bpscSsMonth">{ date.month?.toUpperCase() }</div>
			</div>

			{ /* Top row: featured + category badges */ }
			{ ( showFeatured || showCategory ) && (
				<div className="bpscSsTopRow">
					<div className="bpscSsBadges">
						{ showFeatured && (
							<span className="bpscSsFeatured">
								{ eventBox?.featuredBadgeText || __( 'FEATURED', 'section-collection' ) }
							</span>
						) }
						{ showCategory && (
							<span className="bpscSsCategory">
								{ event.category }
							</span>
						) }
					</div>
				</div>
			) }

			{ /* Content */ }
			<div className="bpscSsContent">
				{ /* List view hides the top row and shows the badges here (they were missing there) */ }
				{ ( showFeatured || showCategory ) && (
					<div className="bpscSsListBadges">
						{ showFeatured && (
							<span className="bpscSsFeatured">
								{ eventBox?.featuredBadgeText || __( 'FEATURED', 'section-collection' ) }
							</span>
						) }
						{ showCategory && (
							<span className="bpscSsCategory">
								{ event.category }
							</span>
						) }
					</div>
				) }
				{ event?.title && (
					<h3 className="bpscSsEventTitle">{ event.title }</h3>
				) }

				<div className="bpscSsMeta">
					{ renderTime() }
					{ renderLocation() }
				</div>

				{ event?.description && (
					<p className="bpscSsEventDescription">
						{ event.description }
					</p>
				) }
			</div>

			{ /* Button */ }
			{ showButton && (
				<a
					className="bpscSsEventButton"
					href={ safeHref( event?.buttonLink || '#' ) }
					target={ event?.buttonTarget || '_self' }
					rel={
						event?.buttonTarget === '_blank'
							? 'noopener noreferrer'
							: ''
					}
				>
					{ buttonIcon && iconPosition === 'before' && (
						<span
							className="bpscSsEventButtonIcon"
							dangerouslySetInnerHTML={ { __html: safeIcon( buttonIcon )} }
						/>
					) }
					<span className="bpscSsEventButtonText">
						{ event.buttonText }
					</span>
					{ buttonIcon && iconPosition === 'after' && (
						<span
							className="bpscSsEventButtonIcon"
							dangerouslySetInnerHTML={ { __html: safeIcon( buttonIcon )} }
						/>
					) }
				</a>
			) }
		</div>
	);
};

export default EventCard;
