import { __ } from '@wordpress/i18n';
import { safeHref } from '../../../utils/security';

/**
 * Stat strip — compact stat chips with value + label.
 */
const StatStrip = ( { stats = [], extraClass = '' } ) => {
	if ( ! stats.length ) return null;

	return (
		<div className={ `bpsc-ars-stats ${ extraClass }` } aria-label={ __( 'Award statistics', 'section-collection' ) }>
			{ stats.map( ( stat, idx ) => (
				<div key={ stat.id || idx } className="bpsc-ars-stat-item">
					{ idx > 0 && <div className="bpsc-ars-stat-sep" aria-hidden="true" /> }
					<span className="bpsc-ars-stat-value">{ stat.value }</span>
					<span className="bpsc-ars-stat-label">{ stat.label }</span>
				</div>
			) ) }
		</div>
	);
};

/**
 * Shared section header (badge, title, subtitle, stats, CTA).
 */
// hideStats: style 2 shows its stat strip below the marquee instead.
const SectionHeader = ( { attributes, extraClass = '', hideStats = false } ) => {
	const { content, elements, stats = [] } = attributes;
	const {
		badgeText,
		title,
		subtitle,
		ctaLabel,
		ctaUrl,
		ctaNewTab,
	} = content || {};

	const {
		isBadge,
		isTitle,
		isSubtitle,
		isCta,
		isStatStrip,
	} = elements || {};

	return (
		<header className={ `bpsc-ars-header ${ extraClass }` }>
			{ isBadge && badgeText && (
				<div className="bpsc-ars-badge-wrap">
					<span className="bpsc-ars-badge">{ badgeText }</span>
				</div>
			) }
			{ isTitle && title && (
				<h2 className="bpsc-ars-title">{ title }</h2>
			) }
			{ isSubtitle && subtitle && (
				<p className="bpsc-ars-subtitle">{ subtitle }</p>
			) }

			{ ! hideStats && isStatStrip && stats.length > 0 && (
				<StatStrip stats={ stats } />
			) }

			{ isCta && ctaLabel && (
				<div className="bpsc-ars-cta-wrap">
					<a
						href={ safeHref( ctaUrl || '#' ) }
						className="bpsc-ars-cta"
						target={ ctaNewTab ? '_blank' : '_self' }
						rel={ ctaNewTab ? 'noopener noreferrer' : undefined }
					>
						{ ctaLabel }
					</a>
				</div>
			) }
		</header>
	);
};

export { StatStrip };
export default SectionHeader;
