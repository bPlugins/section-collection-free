// Style 1 — Light Card List with Department Filter Pills (SaaS default)
// White/light background. Benefits strip (4 columns). Department filter pills.
// Role cards stacked vertically: title left, chips left, "Apply Now" right.
// Hover lifts card. Highlighted roles get an accent border.
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import { renderIcon, arrowRightIcon, locationIcon, briefcaseIcon } from '../../utils/icons';
import { getDepartments } from '../../utils/functions';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style1 = ( { attributes } ) => {
	const { content, elements, accentColor } = attributes;
	const {
		badgeText,
		title,
		subtitle,
		showBenefits,
		benefits = [],
		positions = [],
		showCta,
		ctaLabel,
		ctaUrl,
		ctaNewTab,
		ctaSecondaryLabel,
		ctaSecondaryUrl,
		ctaSecondaryNewTab,
		noPositionsText,
		applyButtonLabel,
	} = content || {};
	const { isBadge, isTitle, isSubtitle, isBenefits, isDepartmentFilter, isApplyButton, isSecondaryBtn } = elements || {};
	const accent = cssColor( accentColor?.color ) || '#6366f1';

	const [ activeFilter, setActiveFilter ] = useState( 'All' );

	const departments = getDepartments( positions );
	const filtered = activeFilter === 'All'
		? positions
		: positions.filter( ( p ) => p.department === activeFilter );

	return (
		<section className="bpsc-ops-section bpsc-ops-style-1">
			<div className="bpsc-ops-container">

				{ /* Section header */ }
				<header className="bpsc-ops-header">
					{ isBadge && badgeText && (
						<div className="bpsc-ops-badge-wrap">
							<span className="bpsc-ops-badge">{ badgeText }</span>
						</div>
					) }
					{ isTitle && title && (
						<h2 className="bpsc-ops-title">{ title }</h2>
					) }
					{ isSubtitle && subtitle && (
						<p className="bpsc-ops-subtitle">{ subtitle }</p>
					) }
				</header>

				{ /* Benefits strip */ }
				{ isBenefits && showBenefits && benefits.length > 0 && (
					<div className="bpsc-ops-benefits-strip bpsc-ops-s1-benefits">
						{ benefits.map( ( benefit, idx ) => (
							<div key={ benefit.id || idx } className="bpsc-ops-benefit-card bpsc-ops-s1-benefit-card">
								{ benefit.icon && (
									<div className="bpsc-ops-benefit-icon-wrap" style={ { backgroundColor: `${ accent }1a` } }>
										<span className="bpsc-ops-benefit-icon" style={ { color: accent } } aria-hidden="true">
											{ renderIcon( benefit.icon ) }
										</span>
									</div>
								) }
								<div className="bpsc-ops-benefit-text">
									{ benefit.label && (
										<strong className="bpsc-ops-benefit-label">{ benefit.label }</strong>
									) }
									{ benefit.description && (
										<p className="bpsc-ops-benefit-desc">{ benefit.description }</p>
									) }
								</div>
							</div>
						) ) }
					</div>
				) }

				{ /* Department filter pills */ }
				{ isDepartmentFilter && departments.length > 0 && (
					<div
						className="bpsc-ops-filter-bar"
						role="group"
						aria-label={ __( 'Filter positions by department', 'section-collection' ) }
					>
						<button
							type="button"
							className={ `bpsc-ops-filter-pill${ activeFilter === 'All' ? ' is-active' : '' }` }
							onClick={ () => setActiveFilter( 'All' ) }
							aria-pressed={ activeFilter === 'All' }
						>
							{ __( 'All', 'section-collection' ) }
						</button>
						{ departments.map( ( dept ) => (
							<button
								key={ dept }
								type="button"
								className={ `bpsc-ops-filter-pill${ activeFilter === dept ? ' is-active' : '' }` }
								onClick={ () => setActiveFilter( dept ) }
								aria-pressed={ activeFilter === dept }
							>
								{ dept }
							</button>
						) ) }
					</div>
				) }

				{ /* Job list */ }
				{ filtered.length > 0 ? (
					<div className="bpsc-ops-list bpsc-ops-s1-list">
						{ filtered.map( ( pos, idx ) => (
							<div
								key={ pos.id || idx }
								className={ `bpsc-ops-card bpsc-ops-s1-card${ pos.isHighlighted ? ' is-highlighted' : '' }` }
							>
								{ pos.isHighlighted && (
									<span className="bpsc-ops-highlighted-badge">
										{ __( 'FEATURED', 'section-collection' ) }
									</span>
								) }

								<div className="bpsc-ops-s1-card-body">
									<div className="bpsc-ops-s1-card-left">
										<h3 className="bpsc-ops-job-title">{ pos.title }</h3>
										{ pos.description && (
											<p className="bpsc-ops-job-desc">{ pos.description }</p>
										) }
										<div className="bpsc-ops-chips">
											{ pos.department && (
												<span className="bpsc-ops-chip bpsc-ops-chip-dept">
													{ pos.department }
												</span>
											) }
											{ pos.location && (
												<span className="bpsc-ops-chip bpsc-ops-chip-location">
													<span className="bpsc-ops-chip-icon" aria-hidden="true">
														{ locationIcon }
													</span>
													{ pos.location }
												</span>
											) }
											{ pos.type && (
												<span className="bpsc-ops-chip bpsc-ops-chip-type">
													<span className="bpsc-ops-chip-icon" aria-hidden="true">
														{ briefcaseIcon }
													</span>
													{ pos.type }
												</span>
											) }
										</div>
									</div>

									{ isApplyButton && pos.applyUrl && (
										<div className="bpsc-ops-s1-card-right">
											<a
												href={ safeHref( pos.applyUrl ) }
												target={ pos.applyNewTab ? '_blank' : '_self' }
												rel={ pos.applyNewTab ? 'noopener noreferrer' : undefined }
												className="bpsc-ops-apply-btn"
											>
												{ applyButtonLabel || __( 'Apply Now', 'section-collection' ) }
												<span className="bpsc-ops-btn-icon" aria-hidden="true">
													{ arrowRightIcon }
												</span>
											</a>
										</div>
									) }
								</div>
							</div>
						) ) }
					</div>
				) : (
					<p className="bpsc-ops-no-positions">
						{ noPositionsText || __( 'No open positions right now — check back soon.', 'section-collection' ) }
					</p>
				) }

				{ /* CTA area */ }
				{ showCta && ( ctaLabel || ( isSecondaryBtn && ctaSecondaryLabel ) ) && (
					<div className="bpsc-ops-cta-wrap">
						{ ctaLabel && (
							<a
								href={ safeHref( ctaUrl || '#' ) }
								target={ ctaNewTab ? '_blank' : '_self' }
								rel={ ctaNewTab ? 'noopener noreferrer' : undefined }
								className="bpsc-ops-cta-btn bpsc-ops-cta-primary"
							>
								{ ctaLabel }
							</a>
						) }
						{ isSecondaryBtn && ctaSecondaryLabel && (
							<a
								href={ safeHref( ctaSecondaryUrl || '#' ) }
								target={ ctaSecondaryNewTab ? '_blank' : '_self' }
								rel={ ctaSecondaryNewTab ? 'noopener noreferrer' : undefined }
								className="bpsc-ops-cta-btn bpsc-ops-cta-secondary"
							>
								{ ctaSecondaryLabel }
							</a>
						) }
					</div>
				) }

			</div>
		</section>
	);
};

export default Style1;
