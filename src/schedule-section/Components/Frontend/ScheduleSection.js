import { safeTag } from '../../../utils/security';
import { __ } from '@wordpress/i18n';
import EventCard from '../Common/EventCard';
import { sortEventsByDate, splitEvents } from '../../utils/functions';

const ScheduleSection = ( { attributes } ) => {
	const {
		header,
		events,
		viewMode,
		sortOrder,
		pastEventsMode,
		archiveLabel,
		archiveOpen,
		eventBox,
		button,
	} = attributes;
	const TitleTag = safeTag( header?.titleTag, 'h2' );

	let upcoming = events || [];
	let past = [];

	if ( pastEventsMode === 'hide' || pastEventsMode === 'archive' ) {
		const split = splitEvents( events );
		upcoming = split.upcoming;
		past = split.past;
	}

	upcoming = sortEventsByDate( upcoming, sortOrder );
	past = sortEventsByDate( past, 'desc' ); // archive always newest-first

	return (
		<div className="bpscSsSection" data-view={ viewMode || 'cards' }>
			<div className="bpscSsWrapper">
				{ header?.show && (
					<div
						className="bpscSsHeader"
						data-align={ header?.alignment || 'center' }
					>
						{ header?.showBadge && header?.badge && (
							<div className="bpscSsBadge">{ header.badge }</div>
						) }
						{ header?.title && (
							<TitleTag className="bpscSsTitle">
								{ header.title }
							</TitleTag>
						) }
						{ header?.description && (
							<div className="bpscSsDescription">
								{ header.description }
							</div>
						) }
					</div>
				) }

				{ upcoming.length > 0 ? (
					<div className="bpscSsGrid">
						{ upcoming.map( ( e, i ) => (
							<EventCard
								key={ i }
								event={ e }
								eventBox={ eventBox }
								button={ button }
							/>
						) ) }
					</div>
				) : (
					<div className="bpscSsEmpty">{ __( 'No upcoming events', 'section-collection' ) }</div>
				) }

				{ pastEventsMode === 'archive' && past.length > 0 && (
					<details className="bpscSsArchive" open={ !! archiveOpen }>
						<summary>
							{ archiveLabel || __( 'Past Events', 'section-collection' ) } ({ past.length })
						</summary>
						<div className="bpscSsGrid">
							{ past.map( ( e, i ) => (
								<EventCard
									key={ i }
									event={ e }
									eventBox={ eventBox }
									button={ button }
									isPast={ true }
								/>
							) ) }
						</div>
					</details>
				) }
			</div>
		</div>
	);
};

export default ScheduleSection;
