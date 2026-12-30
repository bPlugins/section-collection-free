// Style 5 — Culture-Forward Split Hero
// Two-column layout: left column has badge, title, subtitle, and 2×2 benefit cards.
// Right column has a vertically stacked role card list with a "See all openings" CTA.
// Ideal for a homepage or About page — functions as a culture pitch + job listing.
import { __ } from '@wordpress/i18n';
import { renderIcon, arrowRightIcon, locationIcon, briefcaseIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style5 = ( { attributes } ) => {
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
	const { isBadge, isTitle, isSubtitle, isBenefits, isApplyButton, isSecondaryBtn } = elements || {};
	const accent = cssColor( accentColor?.color ) || '#6366f1';

	return (
		<section className="bpsc-ops-section bpsc-ops-style-5">
			<div className="bpsc-ops-container bpsc-ops-s5-container">

				<div className="bpsc-ops-s5-split">

					{ /* Left column — culture pitch */ }
					<div className="bpsc-ops-s5-left">
						{ isBadge && badgeText && (
							<div className="bpsc-ops-badge-wrap">
								<span className="bpsc-ops-badge">{ badgeText }</span>
							</div>
						) }
						{ isTitle && title && (
							<h2 className="bpsc-ops-title bpsc-ops-s5-title">{ title }</h2>
						) }
						{ isSubtitle && subtitle && (
							<p className="bpsc-ops-subtitle bpsc-ops-s5-subtitle">{ subtitle }</p>
						) }

						{ /* 2×2 benefit cards */ }
						{ isBenefits && showBenefits && benefits.length > 0 && (
							<div className="bpsc-ops-s5-benefits-grid">
								{ benefits.slice( 0, 4 ).map( ( benefit, idx ) => (
									<div
										key={ benefit.id || idx }
										className="bpsc-ops-benefit-card bpsc-ops-s5-benefit-card"
									>
										{ benefit.icon && (
											<div
												className="bpsc-ops-benefit-icon-wrap"
												style={ { backgroundColor: `${ accent }1a` } }
											>
												<span
													className="bpsc-ops-benefit-icon"
													style={ { color: accent } }
													aria-hidden="true"
												>
													{ renderIcon( benefit.icon ) }
												</span>
											</div>
										) }
										{ benefit.label && (
											<strong className="bpsc-ops-benefit-label">{ benefit.label }</strong>
										) }
										{ benefit.description && (
											<p className="bpsc-ops-benefit-desc">{ benefit.description }</p>
										) }
									</div>
								) ) }
							</div>
						) }

						{ /* Secondary CTA below benefits */ }
						{ isSecondaryBtn && ctaSecondaryLabel && (
							<div className="bpsc-ops-s5-secondary-cta">
								<a
									href={ safeHref( ctaSecondaryUrl || '#' ) }
									target={ ctaSecondaryNewTab ? '_blank' : '_self' }
									rel={ ctaSecondaryNewTab ? 'noopener noreferrer' : undefined }
									className="bpsc-ops-cta-btn bpsc-ops-cta-secondary"
								>
									{ ctaSecondaryLabel }
								</a>
							</div>
						) }
					</div>

					{ /* Right column — job list */ }
					<div className="bpsc-ops-s5-right">
						{ positions.length > 0 ? (
							<div className="bpsc-ops-s5-list">
								{ positions.map( ( pos, idx ) => (
									<div
										key={ pos.id || idx }
										className={ `bpsc-ops-card bpsc-ops-s5-card${ pos.isHighlighted ? ' is-highlighted' : '' }` }
									>
										{ pos.isHighlighted && (
											<span className="bpsc-ops-highlighted-badge">
												{ __( 'FEATURED', 'section-collection' ) }
											</span>
										) }
										<h3 className="bpsc-ops-job-title bpsc-ops-s5-job-title">{ pos.title }</h3>
										{ pos.description && (
											<p className="bpsc-ops-job-desc bpsc-ops-s5-job-desc">{ pos.description }</p>
										) }
										<div className="bpsc-ops-s5-card-footer">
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
											{ isApplyButton && pos.applyUrl && (
												<a
													href={ safeHref( pos.applyUrl ) }
													target={ pos.applyNewTab ? '_blank' : '_self' }
													rel={ pos.applyNewTab ? 'noopener noreferrer' : undefined }
													className="bpsc-ops-apply-btn bpsc-ops-s5-apply-btn"
												>
													{ applyButtonLabel || __( 'Apply', 'section-collection' ) }
													<span className="bpsc-ops-btn-icon" aria-hidden="true">
														{ arrowRightIcon }
													</span>
												</a>
											) }
										</div>
									</div>
								) ) }

								{ /* View all openings */ }
								{ showCta && ctaLabel && (
									<div className="bpsc-ops-s5-view-all">
										<a
											href={ safeHref( ctaUrl || '#' ) }
											target={ ctaNewTab ? '_blank' : '_self' }
											rel={ ctaNewTab ? 'noopener noreferrer' : undefined }
											className="bpsc-ops-cta-btn bpsc-ops-cta-primary"
										>
											{ ctaLabel }
											<span className="bpsc-ops-btn-icon" aria-hidden="true">
												{ arrowRightIcon }
											</span>
										</a>
									</div>
								) }
							</div>
						) : (
							<p className="bpsc-ops-no-positions">
								{ noPositionsText || __( 'No open positions right now — check back soon.', 'section-collection' ) }
							</p>
						) }
					</div>

				</div>
			</div>
		</section>
	);
};

export default Style5;
