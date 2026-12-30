// Style 5 — Chronological Timeline
// Left-aligned vertical line, year-node circles on the line.
// Awards auto-sorted descending by year.
// Optional "Featured" flag elevates entry with accent-coloured border.
import { __ } from '@wordpress/i18n';
import SectionHeader from '../Common/SectionHeader';
import { BadgePlaceholder } from '../Common/AwardCard';
import { safeHref } from '../../utils/functions';
import { externalLinkIcon, featuredIcon } from '../../utils/icons';
import { cssColor } from '../../../utils/cssSafe';

/**
 * Group awards by year (sorted descending).
 */
const groupByYear = ( awards ) => {
	const sorted = [ ...awards ].sort( ( a, b ) => {
		return ( parseInt( b.year, 10 ) || 0 ) - ( parseInt( a.year, 10 ) || 0 );
	} );

	const groups = [];
	const seenYears = new Set();

	sorted.forEach( ( award ) => {
		const yr = award.year || __( 'Unknown', 'section-collection' );
		if ( ! seenYears.has( yr ) ) {
			seenYears.add( yr );
			groups.push( { year: yr, awards: [] } );
		}
		groups[ groups.length - 1 ].awards.push( award );
	} );

	return groups;
};

/**
 * Single timeline entry card.
 */
const TimelineCard = ( { item, elements = {} } ) => {
	const {
		badgeImage,
		awardName,
		awardingBody,
		description,
		linkUrl,
		linkNewTab,
		accentColor,
		isFeatured,
	} = item;

	const { isAwardingBody, isDescription } = elements;

	const featuredStyle = isFeatured && accentColor
		? { borderColor: accentColor, boxShadow: `0 0 0 2px color-mix(in srgb, ${ cssColor( accentColor ) } 20%, transparent)` }
		: {};

	const cardInner = (
		<>
			{ isFeatured && (
				<span className="bpsc-ars-featured-flag bpsc-ars-s5-featured-flag" aria-label={ __( 'Featured award', 'section-collection' ) }>
					<span className="bpsc-ars-featured-icon" aria-hidden="true">{ featuredIcon }</span>
					{ __( 'FEATURED', 'section-collection' ) }
				</span>
			) }

			<div className="bpsc-ars-s5-card-inner">
				<div className="bpsc-ars-s5-badge-col">
					{ badgeImage ? (
						<img
							src={ badgeImage }
							alt={ awardingBody || awardName }
							className="bpsc-ars-s5-badge-img"
							loading="lazy"
						/>
					) : (
						<BadgePlaceholder awardingBody={ awardingBody } accentColor={ accentColor || '#4f46e5' } />
					) }
				</div>

				<div className="bpsc-ars-s5-text-col">
					{ awardName && (
						<h3 className="bpsc-ars-award-name bpsc-ars-s5-award-name">{ awardName }</h3>
					) }
					{ isAwardingBody && awardingBody && (
						<span className="bpsc-ars-awarding-body bpsc-ars-s5-awarding-body">{ awardingBody }</span>
					) }
					{ isDescription && description && (
						<p className="bpsc-ars-description bpsc-ars-s5-description">{ description }</p>
					) }
				</div>

				{ linkUrl && (
					<span className="bpsc-ars-card-link-icon bpsc-ars-s5-link-icon" aria-hidden="true">
						{ externalLinkIcon }
					</span>
				) }
			</div>
		</>
	);

	if ( linkUrl ) {
		return (
			<a
				href={ safeHref( linkUrl ) }
				className={ `bpsc-ars-s5-card ${ isFeatured ? 'is-featured' : '' }` }
				style={ featuredStyle }
				target={ linkNewTab ? '_blank' : '_self' }
				rel={ linkNewTab ? 'noopener noreferrer' : undefined }
				aria-label={ awardName ? `${ awardName }${ awardingBody ? ` — ${ awardingBody }` : '' }` : undefined }
			>
				{ cardInner }
			</a>
		);
	}

	return (
		<div
			className={ `bpsc-ars-s5-card ${ isFeatured ? 'is-featured' : '' }` }
			style={ featuredStyle }
		>
			{ cardInner }
		</div>
	);
};

const Style5 = ( { attributes } ) => {
	const { awards = [], elements } = attributes;

	if ( awards.length === 0 ) {
		return (
			<section className="bpsc-ars-section bpsc-ars-style-5">
				<div className="bpsc-ars-container">
					<SectionHeader attributes={ attributes } extraClass="bpsc-ars-header--center" />
					<p className="bpsc-ars-empty">{ __( 'Add awards to display the timeline.', 'section-collection' ) }</p>
				</div>
			</section>
		);
	}

	const yearGroups = groupByYear( awards );

	return (
		<section className="bpsc-ars-section bpsc-ars-style-5">
			<div className="bpsc-ars-container">
				<SectionHeader attributes={ attributes } extraClass="bpsc-ars-header--center" />

				<div className="bpsc-ars-s5-timeline" aria-label={ __( 'Awards timeline', 'section-collection' ) }>
					{ yearGroups.map( ( group ) => (
						<div key={ group.year } className="bpsc-ars-s5-year-group">
							{ /* Year node on the timeline line */ }
							<div className="bpsc-ars-s5-year-node" aria-label={ `${ __( 'Year', 'section-collection' ) } ${ group.year }` }>
								<div className="bpsc-ars-s5-year-dot" aria-hidden="true" />
								<span className="bpsc-ars-s5-year-label">{ group.year }</span>
							</div>

							{ /* Award cards for this year */ }
							<div className="bpsc-ars-s5-year-cards">
								{ group.awards.map( ( item ) => (
									<TimelineCard
										key={ item.id }
										item={ item }
										elements={ elements }
									/>
								) ) }
							</div>
						</div>
					) ) }
				</div>
			</div>
		</section>
	);
};

export default Style5;
