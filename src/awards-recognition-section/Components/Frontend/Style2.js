// Style 2 — Horizontal Marquee Strip
// Pure CSS @keyframes marquee — pause on hover — prefers-reduced-motion respected.
// Badge images scale to a uniform height (56px).
// Above the strip: centered heading + subtitle.
// Below: optional stat chips (40+ awards, 12 certifications).
import { __ } from '@wordpress/i18n';
import SectionHeader from '../Common/SectionHeader';
import { BadgePlaceholder } from '../Common/AwardCard';
import { safeHref } from '../../utils/functions';

/**
 * Single marquee badge item.
 */
const MarqueeBadge = ( { item } ) => {
	const { badgeImage, awardName, awardingBody, accentColor, linkUrl, linkNewTab } = item;

	const inner = (
		<>
			{ badgeImage ? (
				<img
					src={ badgeImage }
					alt={ awardingBody || awardName }
					className="bpsc-ars-s2-badge-img"
					loading="lazy"
				/>
			) : (
				<>
					<BadgePlaceholder awardingBody={ awardingBody } accentColor={ accentColor || '#4f46e5' } />
					{ awardingBody && <span className="bpsc-ars-s2-badge-label">{ awardingBody }</span> }
				</>
			) }
		</>
	);

	if ( linkUrl ) {
		return (
			<a
				href={ safeHref( linkUrl ) }
				className="bpsc-ars-s2-badge-item"
				target={ linkNewTab ? '_blank' : '_self' }
				rel={ linkNewTab ? 'noopener noreferrer' : undefined }
				aria-label={ awardName ? `${ awardName }${ awardingBody ? ` — ${ awardingBody }` : '' }` : undefined }
			>
				{ inner }
			</a>
		);
	}

	return <div className="bpsc-ars-s2-badge-item">{ inner }</div>;
};

const Style2 = ( { attributes } ) => {
	const { awards = [], stats = [], elements } = attributes;

	// Duplicate awards for seamless infinite loop (triple for safety).
	const loopItems = awards.length > 0
		? [ ...awards, ...awards, ...awards ]
		: [];

	return (
		<section className="bpsc-ars-section bpsc-ars-style-2">
			<div className="bpsc-ars-container">
				<SectionHeader attributes={ attributes } extraClass="bpsc-ars-header--center" hideStats />
			</div>

			{ /* Marquee — full-width, outside container for edge-to-edge */ }
			{ loopItems.length > 0 && (
				<div
					className="bpsc-ars-s2-marquee-wrap"
					aria-label={ __( 'Award badges', 'section-collection' ) }
					role="region"
				>
					{ /* Gradient fade masks */ }
					<div className="bpsc-ars-s2-fade bpsc-ars-s2-fade--left" aria-hidden="true" />
					<div className="bpsc-ars-s2-fade bpsc-ars-s2-fade--right" aria-hidden="true" />

					<div className="bpsc-ars-s2-row" aria-hidden="true">
						<div className="bpsc-ars-s2-track">
							{ loopItems.map( ( item, idx ) => (
								<MarqueeBadge key={ `${ item.id }-${ idx }` } item={ item } />
							) ) }
						</div>
					</div>
				</div>
			) }

			{ /* Stat strip below marquee (optional) */ }
			{ elements?.isStatStrip && stats.length > 0 && (
				<div className="bpsc-ars-container">
					<div
						className="bpsc-ars-stats bpsc-ars-s2-stats"
						aria-label={ __( 'Award statistics', 'section-collection' ) }
					>
						{ stats.map( ( stat, idx ) => (
							<div key={ stat.id || idx } className="bpsc-ars-stat-item">
								{ idx > 0 && <div className="bpsc-ars-stat-sep" aria-hidden="true" /> }
								<span className="bpsc-ars-stat-value">{ stat.value }</span>
								<span className="bpsc-ars-stat-label">{ stat.label }</span>
							</div>
						) ) }
					</div>
				</div>
			) }
		</section>
	);
};

export default Style2;
