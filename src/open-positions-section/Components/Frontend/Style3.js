// Style 3 — Dark Glassmorphism (self-contained dark preset)
// Dark navy (#0f172a) background. Frosted-glass role cards with backdrop-filter blur.
// Neon indigo/violet accent on chips, Apply button, and filter pills.
// Gradient text on the title. Benefit icons use neon accent.
// Self-contained — suppresses external colour settings.
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import { renderIcon, arrowRightIcon, locationIcon, briefcaseIcon } from '../../utils/icons';
import { getDepartments } from '../../utils/functions';
import { safeHref } from '../../../utils/security';

const Style3 = ( { attributes } ) => {
	const { content, elements } = attributes;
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

	const [ activeFilter, setActiveFilter ] = useState( 'All' );
	const departments = getDepartments( positions );
	const filtered = activeFilter === 'All'
		? positions
		: positions.filter( ( p ) => p.department === activeFilter );

	return (
		<section className="bpsc-ops-section bpsc-ops-style-3">
			<div className="bpsc-ops-container bpsc-ops-s3-container">

				{ /* Ambient glow */ }
				<div className="bpsc-ops-s3-glow" aria-hidden="true" />

				{ /* Section header */ }
				<header className="bpsc-ops-header bpsc-ops-s3-header">
					{ isBadge && badgeText && (
						<div className="bpsc-ops-badge-wrap">
							<span className="bpsc-ops-badge bpsc-ops-s3-badge">{ badgeText }</span>
						</div>
					) }
					{ isTitle && title && (
						<h2 className="bpsc-ops-title bpsc-ops-s3-title">{ title }</h2>
					) }
					{ isSubtitle && subtitle && (
						<p className="bpsc-ops-subtitle bpsc-ops-s3-subtitle">{ subtitle }</p>
					) }
				</header>

				{ /* Benefits strip (dark) */ }
				{ isBenefits && showBenefits && benefits.length > 0 && (
					<div className="bpsc-ops-benefits-strip bpsc-ops-s3-benefits">
						{ benefits.map( ( benefit, idx ) => (
							<div key={ benefit.id || idx } className="bpsc-ops-benefit-card bpsc-ops-s3-benefit-card">
								{ benefit.icon && (
									<div className="bpsc-ops-benefit-icon-wrap bpsc-ops-s3-benefit-icon-wrap">
										<span className="bpsc-ops-benefit-icon bpsc-ops-s3-benefit-icon" aria-hidden="true">
											{ renderIcon( benefit.icon ) }
										</span>
									</div>
								) }
								<div className="bpsc-ops-benefit-text">
									{ benefit.label && (
										<strong className="bpsc-ops-benefit-label bpsc-ops-s3-benefit-label">{ benefit.label }</strong>
									) }
									{ benefit.description && (
										<p className="bpsc-ops-benefit-desc bpsc-ops-s3-benefit-desc">{ benefit.description }</p>
									) }
								</div>
							</div>
						) ) }
					</div>
				) }

				{ /* Filter pills (dark) */ }
				{ isDepartmentFilter && departments.length > 0 && (
					<div
						className="bpsc-ops-filter-bar bpsc-ops-s3-filter-bar"
						role="group"
						aria-label={ __( 'Filter positions by department', 'section-collection' ) }
					>
						<button
							type="button"
							className={ `bpsc-ops-filter-pill bpsc-ops-s3-filter-pill${ activeFilter === 'All' ? ' is-active' : '' }` }
							onClick={ () => setActiveFilter( 'All' ) }
							aria-pressed={ activeFilter === 'All' }
						>
							{ __( 'All', 'section-collection' ) }
						</button>
						{ departments.map( ( dept ) => (
							<button
								key={ dept }
								type="button"
								className={ `bpsc-ops-filter-pill bpsc-ops-s3-filter-pill${ activeFilter === dept ? ' is-active' : '' }` }
								onClick={ () => setActiveFilter( dept ) }
								aria-pressed={ activeFilter === dept }
							>
								{ dept }
							</button>
						) ) }
					</div>
				) }

				{ /* Job list (dark frosted cards) */ }
				{ filtered.length > 0 ? (
					<div className="bpsc-ops-list bpsc-ops-s3-list">
						{ filtered.map( ( pos, idx ) => (
							<div
								key={ pos.id || idx }
								className={ `bpsc-ops-card bpsc-ops-s3-card${ pos.isHighlighted ? ' is-highlighted bpsc-ops-s3-highlighted' : '' }` }
							>
								{ pos.isHighlighted && (
									<span className="bpsc-ops-highlighted-badge bpsc-ops-s3-featured-badge">
										{ __( 'FEATURED', 'section-collection' ) }
									</span>
								) }

								<div className="bpsc-ops-s3-card-body">
									<div className="bpsc-ops-s3-card-left">
										<h3 className="bpsc-ops-job-title bpsc-ops-s3-job-title">{ pos.title }</h3>
										{ pos.description && (
											<p className="bpsc-ops-job-desc bpsc-ops-s3-job-desc">{ pos.description }</p>
										) }
										<div className="bpsc-ops-chips">
											{ pos.department && (
												<span className="bpsc-ops-chip bpsc-ops-s3-chip-dept">
													{ pos.department }
												</span>
											) }
											{ pos.location && (
												<span className="bpsc-ops-chip bpsc-ops-s3-chip-location">
													<span className="bpsc-ops-chip-icon" aria-hidden="true">
														{ locationIcon }
													</span>
													{ pos.location }
												</span>
											) }
											{ pos.type && (
												<span className="bpsc-ops-chip bpsc-ops-s3-chip-type">
													<span className="bpsc-ops-chip-icon" aria-hidden="true">
														{ briefcaseIcon }
													</span>
													{ pos.type }
												</span>
											) }
										</div>
									</div>
									{ isApplyButton && pos.applyUrl && (
										<div className="bpsc-ops-s3-card-right">
											<a
												href={ safeHref( pos.applyUrl ) }
												target={ pos.applyNewTab ? '_blank' : '_self' }
												rel={ pos.applyNewTab ? 'noopener noreferrer' : undefined }
												className="bpsc-ops-apply-btn bpsc-ops-s3-apply-btn"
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
					<p className="bpsc-ops-no-positions bpsc-ops-s3-no-positions">
						{ noPositionsText || __( 'No open positions right now — check back soon.', 'section-collection' ) }
					</p>
				) }

				{ /* CTA area (dark) */ }
				{ showCta && ( ctaLabel || ( isSecondaryBtn && ctaSecondaryLabel ) ) && (
					<div className="bpsc-ops-cta-wrap">
						{ ctaLabel && (
							<a
								href={ safeHref( ctaUrl || '#' ) }
								target={ ctaNewTab ? '_blank' : '_self' }
								rel={ ctaNewTab ? 'noopener noreferrer' : undefined }
								className="bpsc-ops-cta-btn bpsc-ops-s3-cta-primary"
							>
								{ ctaLabel }
							</a>
						) }
						{ isSecondaryBtn && ctaSecondaryLabel && (
							<a
								href={ safeHref( ctaSecondaryUrl || '#' ) }
								target={ ctaSecondaryNewTab ? '_blank' : '_self' }
								rel={ ctaSecondaryNewTab ? 'noopener noreferrer' : undefined }
								className="bpsc-ops-cta-btn bpsc-ops-s3-cta-secondary"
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

export default Style3;
